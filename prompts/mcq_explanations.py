"""Rewrite the MCQ explanations of the bank without touching anything else (prompts/mcq-prompt.md, section 2.7).

  python prompts/mcq_explanations.py split <work>                      one file per question under <work>/in
  python prompts/mcq_explanations.py check <work> [set/topic [a-b]]    what is missing or breaks a rule
  python prompts/mcq_explanations.py status <work>                     finished / all per topic
  python prompts/mcq_explanations.py merge <work>                      put the checked explanations into the bank
  python prompts/mcq_explanations.py commit <work> <branch> <set/topic> <a-b>
                                                                       the same for one range, as a commit on that branch (made
                                                                       from the present branch when new); the working folder, the
                                                                       git index and every other branch stay as they are

<set> is prev (1. All-previous-year-answer) or prac (3. Practice-answer-only). A question is found again by the hash of its
own text, so a bank file that changed in the meantime is still merged safely.
"""
import hashlib
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SETS = {"prev": ROOT / "1. All-previous-year-answer" / "mcq-answers", "prac": ROOT / "3. Practice-answer-only" / "mcq-answer"}
BLOCK = re.compile(r"(<summary><b>Explanation</b></summary>[ \t]*\n[ \t]*<blockquote>[ \t]*\n)(.*?)(\n[ \t]*</blockquote>)", re.S)
H_ANSWER, H_BASIC = "**সঠিক উত্তর:", "**আগে বেসিকটা বুঝি**"
H_SOLVE = ("**এবার প্রশ্নটা সমাধান করি**", "**মনে রাখার সহজ উপায়**")
H_WRONG, H_REMEMBER = "**বাকি অপশনগুলো কেন ভুল**", "**পরীক্ষার জন্য মনে রাখুন**"
NOT_IT = {"bangla", "gk", "math", "english"}
# technical terms that must stay in English letters
SPELLED = ("অ্যারে", "পয়েন্টার", "ফাংশন", "প্রোটোকল", "ডেটাবেজ", "ডাটাবেজ", "ডাটাবেস", "নেটওয়ার্ক", "সার্ভার", "ভেরিয়েবল", "মেমোরি", "মেমরি",
           "প্রসেসর", "রেজিস্টার", "রাউটার", "কম্পাইলার", "অ্যালগরিদম", "ক্লাস", "অবজেক্ট", "কুয়েরি", "ট্রানজেকশন", "ভোল্টেজ", "রেজিস্ট্যান্স")
OPTION = re.compile(r"^[ \t]*\(?([a-eA-Eক-ঙi-vI-V]{1,3})[).]\s", re.M)


def nfc(s):
    return unicodedata.normalize("NFC", s)


def read(path):
    raw = path.read_bytes().decode("utf-8")
    return raw.replace("\r\n", "\n"), "\r\n" in raw


def blocks(text):
    """(question text, match) for each Explanation; the question text runs from the previous </details> or heading."""
    end = 0
    for m in BLOCK.finditer(text):
        head = text[end:m.start()].replace("</blockquote>", "").replace("</details>", "")
        head = re.sub(r"<details>\s*$", "", head).strip("\n")
        yield head, m
        end = m.end()


def key(head):
    """the question itself: a new heading or count above it does not change the key"""
    body = re.sub(r"^#{1,6} .*$", "", head, flags=re.M)
    return hashlib.sha1(re.sub(r"\s+", " ", body).strip().encode()).hexdigest()[:16]


def dedent(body):
    return "\n".join(l[3:] if l.startswith("   ") else l.lstrip() if not l.strip() else l for l in body.split("\n")).strip("\n")


def split(work):
    total = 0
    for name, folder in SETS.items():
        for f in sorted(folder.glob("*.md")):
            text, _ = read(f)
            out = work / "in" / name / f.stem
            out.mkdir(parents=True, exist_ok=True)
            n = 0
            for n, (head, m) in enumerate(blocks(text), 1):
                (out / ("%04d.md" % n)).write_text("%s\n\n<!-- key %s : the present explanation follows -->\n\n%s\n" % (dedent(head), key(head), dedent(m[2])),
                                                  encoding="utf-8", newline="\n")
            total += n
            print("%-6s %-45s %4d" % (name, f.stem, n))
    print("total", total)


def plain(body):
    """the text without code, maths, pictures and links"""
    s = re.sub(r"```.*?```", " ", body, flags=re.S)
    s = re.sub(r"`[^`\n]*`", " ", s)
    s = re.sub(r"\$\$.*?\$\$", " ", s, flags=re.S)
    s = re.sub(r"\$[^$\n]+\$", " ", s)
    return re.sub(r"!?\[([^\]]*)\]\([^)]*\)", " ", s)


def bad_bold(line):
    """a ** that Markdown would show as two stars: a closing one after punctuation and before a letter, or the reverse"""
    line = re.sub(r"`[^`]*`", "x", line)
    is_letter = lambda c: bool(c) and unicodedata.category(c)[0] in "LMN"
    is_punct = lambda c: bool(c) and unicodedata.category(c)[0] in "PS"
    at = [m.start() for m in re.finditer(r"\*\*", line)]
    if len(at) % 2:
        return "odd number of **"
    for i, p in enumerate(at):
        before, after = line[p - 1:p], line[p + 2:p + 3]
        if i % 2 == 0 and (not after.strip() or is_punct(after) and is_letter(before)):
            return "** does not open: " + line[max(0, p - 12):p + 14]
        if i % 2 and (not before.strip() or is_punct(before) and is_letter(after)):
            return "** does not close: " + line[max(0, p - 12):p + 14]
    return None


def svg_problem(path):
    try:
        root = ET.fromstring(path.read_text(encoding="utf-8"))
    except (ET.ParseError, UnicodeDecodeError) as e:
        return "not valid SVG: %s" % e
    if root.tag != "{http://www.w3.org/2000/svg}svg" or not all(root.get(k) for k in ("viewBox", "width", "height")):
        return "needs xmlns, width, height and viewBox"
    for el in root.iter():
        tag = str(el.tag).split("}")[-1].lower()
        if tag in ("script", "foreignobject", "image", "a", "style", "iframe", "animate", "set") or any(
                k.lower().split("}")[-1].startswith("on") or k.lower().endswith("href") and not v.startswith("#") for k, v in el.attrib.items()):
            return "<%s> or its attributes are not allowed" % tag
    return "larger than 40 KB" if path.stat().st_size > 40_000 else None


def problems(work, name, topic, source, body):
    out, body = [], nfc(body)
    head = source.split("<!-- key ")[0]
    lines = body.strip().split("\n")
    if not nfc(lines[0]).startswith(nfc(H_ANSWER)):
        out.append("the first line must start with " + H_ANSWER)
    ans = ([None] + list(re.finditer(r"^\s*\**answer\**\s*:\s*\(?([A-Za-zক-হ]{1,3})\)?\s*(?:[—–\-.):]|$)", head, re.M | re.I)))[-1]  # the last one: sub-questions have answer lines too
    if ans and not re.search(r"\(\s*%s\s*\)" % re.escape(ans[1]), lines[0], re.I):
        out.append("the first line does not name the option (%s)" % ans[1])
    wanted = [(H_BASIC,), H_SOLVE] + ([(H_WRONG,)] if len(OPTION.findall(head)) >= 2 else []) + [(H_REMEMBER,)]
    stripped, at = [l.strip() for l in lines], 0
    for group in wanted:
        hit = [i for i, l in enumerate(stripped) if l in [nfc(h) for h in group] and i >= at]
        if not hit:
            out.append("heading missing or out of order: " + " / ".join(group))
        else:
            at = hit[0]
    text = plain(body)
    bn, la = len(re.findall(r"[ঀ-৿]", text)), len(re.findall(r"[A-Za-z]", text))
    if bn < 150 or bn < (0.35 if topic == "english" else 0.45) * (bn + la):
        out.append("not in Bangla: %d Bangla and %d Latin letters" % (bn, la))
    if topic not in NOT_IT:
        said = [w for w in SPELLED if nfc(w) in text]
        if said:
            out.append("write these terms in English letters: " + ", ".join(said))
    code = False
    for l in lines:
        if l.lstrip().startswith("```"):
            code = not code
            continue
        if code:
            continue
        if re.match(r"\s*[0-9০-৯]+[.)]\s", l):
            out.append("a line starts with a number and a dot (the bank reads it as a question): " + l[:40])
        if re.match(r"\s*#{1,6} ", l) or re.match(r"\s*(answer|explanation)\s*:", l, re.I):
            out.append("line not allowed: " + l[:40])
        b = bad_bold(l)
        if b:
            out.append(b)
    if code:
        out.append("a ``` block is not closed")
    outside = re.sub(r"`[^`\n]*`", " ", re.sub(r"```.*?```", " ", body, flags=re.S))
    tags = {t.lower() for t in re.findall(r"</?([A-Za-z]\w*)[^>\n]*>", re.sub(r"\$[^$]*\$", " ", outside))} - {"br", "sub", "sup"}
    if tags:
        out.append("HTML or an unescaped < in the text, use `code`: " + ", ".join(sorted(tags)))
    if re.sub(r"\\\$", "", outside).count("$") % 2:
        out.append("odd number of $ (write \\$ for a dollar sign)")
    for src in re.findall(r"!\[[^\]]*\]\(([^)\s]+)[^)]*\)", body):
        new, old = work / "img" / name / Path(src).name, SETS[name] / src
        if not src.startswith("images/") or not (new.is_file() or old.is_file()):
            out.append("no such picture: " + src)
        elif new.is_file():
            if new.suffix != ".svg":
                out.append("a new picture must be an SVG: " + src)
            else:
                if old.is_file() and old.read_bytes().replace(b"\r\n", b"\n") != new.read_bytes().replace(b"\r\n", b"\n") and not (work / "merged").exists():
                    out.append("a different picture of this name is in the bank already, choose another name: " + src)
                p = svg_problem(new)
                if p:
                    out.append("%s: %s" % (src, p))
    return out


def each(work, only=None, span=None):
    for name in SETS:
        for topic in sorted((work / "in" / name).iterdir()):
            if only and only != "%s/%s" % (name, topic.name):
                continue
            for q in sorted(topic.glob("*.md")):
                if not span or span[0] <= int(q.stem) <= span[1]:
                    yield name, topic.name, q, work / "out" / name / topic.name / q.name


def check(work, only=None, span=None):
    bad = done = n = 0
    for name, topic, q, o in each(work, only, span):
        n += 1
        found = ["missing"] if not o.is_file() else problems(work, name, topic, q.read_text(encoding="utf-8"), o.read_text(encoding="utf-8"))
        done += not found
        if found and (only or found != ["missing"]):
            bad += 1
            print("%s/%s/%s: %s" % (name, topic, q.stem, " | ".join(found)))
    print("%d of %d finished and clean" % (done, n))
    return bad


def status(work):
    count = {}
    for name, topic, q, o in each(work):
        c = count.setdefault("%s/%s" % (name, topic), [0, 0, []])
        c[1] += 1
        if o.is_file():
            c[0] += 1
        else:
            c[2].append(int(q.stem))
    for k, (d, n, left) in count.items():
        print("%-50s %4d / %4d  %s" % (k, d, n, "" if not left else "from %d" % left[0]))
    print("total %d / %d" % (sum(c[0] for c in count.values()), sum(c[1] for c in count.values())))


def put_in(work, name, topic, text, span=None):
    """(text with the checked explanations of the topic in place, how many, their new pictures)"""
    new, pics = {}, set()
    for _, _, q, o in each(work, "%s/%s" % (name, topic), span):
        if o.is_file():
            source, body = q.read_text(encoding="utf-8"), o.read_text(encoding="utf-8")
            found = problems(work, name, topic, source, body)
            if found:
                print("skipped %s/%s/%s: %s" % (name, topic, q.stem, " | ".join(found)))
            else:
                new.setdefault(re.search(r"<!-- key (\w+)", source)[1], []).append(body.strip("\n"))
    parts, end, n = [], 0, 0
    for head, m in list(blocks(text)):
        bodies = new.get(key(head))
        if not bodies:
            continue
        # the same question twice in a file: its explanations are used in order
        body = bodies.pop(0) if len(bodies) > 1 else bodies[0]
        indent = re.search(r"([ \t]*)<blockquote>[ \t]*\n$", m[1])[1]
        parts += [text[end:m.start(2)], "\n" + "\n".join(indent + l.rstrip() if l.strip() else "" for l in body.split("\n")) + "\n"]
        end, n = m.end(2), n + 1
        pics |= {src for src in re.findall(r"!\[[^\]]*\]\((images/[^)\s]+)", body) if (work / "img" / name / Path(src).name).is_file()}
    result = "".join(parts) + text[end:]
    empty = lambda t: BLOCK.sub(lambda m: m[1] + m[3], t)
    if empty(result) != empty(text) or len(BLOCK.findall(result)) != len(BLOCK.findall(text)):
        sys.exit("%s/%s: something outside the explanations would change; nothing written" % (name, topic))
    return result, n, sorted(pics)


def merge(work):
    total = 0
    for name, folder in SETS.items():
        for f in sorted(folder.glob("*.md")):
            text, crlf = read(f)
            result, n, pics = put_in(work, name, f.stem, text)
            if not n:
                continue
            for src in pics:
                shutil.copyfile(work / "img" / name / Path(src).name, folder / src)
            f.write_bytes((result.replace("\n", "\r\n") if crlf else result).encode("utf-8"))
            total += n
            print("%-6s %-45s %4d explanations" % (name, f.stem, n))
    (work / "merged").touch()
    print("total", total)


def git(*args, data=None, index=None):
    env = dict(os.environ, GIT_INDEX_FILE=str(index)) if index else None
    r = subprocess.run(["git", "-C", str(ROOT), *args], input=data, capture_output=True, env=env)
    if r.returncode:
        sys.exit("git %s: %s" % (args[0], r.stderr.decode("utf-8", "replace").strip()))
    return r.stdout


def commit(work, branch, only, span):
    """built from git objects with an index of its own, so many agents can commit at the same time without a checkout"""
    if not branch.startswith("mcq/"):
        sys.exit("the branch of an agent is called mcq/<topic>-<from>")
    name, topic = only.split("/")
    ref = "refs/heads/" + branch
    known = subprocess.run(["git", "-C", str(ROOT), "rev-parse", "-q", "--verify", ref], capture_output=True).stdout.decode().strip()
    parent = known or git("rev-parse", "HEAD").decode().strip()
    folder = SETS[name].relative_to(ROOT).as_posix()
    path = "%s/%s.md" % (folder, topic)
    raw = git("cat-file", "blob", "%s:%s" % (parent, path)).decode("utf-8")
    result, n, pics = put_in(work, name, topic, raw.replace("\r\n", "\n"), span)
    files = {path: (result.replace("\n", "\r\n") if "\r\n" in raw else result).encode("utf-8")}
    for src in pics:
        files["%s/%s" % (folder, src)] = (work / "img" / name / Path(src).name).read_bytes().replace(b"\r\n", b"\n")
    with tempfile.TemporaryDirectory() as tmp:
        index = Path(tmp) / "index"
        git("read-tree", parent, index=index)
        for p, data in files.items():
            blob = git("hash-object", "-w", "--stdin", data=data).decode().strip()
            git("update-index", "--add", "--cacheinfo", "100644,%s,%s" % (blob, p), index=index)
        tree = git("write-tree", index=index).decode().strip()
    if tree == git("rev-parse", parent + "^{tree}").decode().strip():
        print("%s: nothing new to commit" % branch)
        return
    message = "MCQ explanations in Bangla: %s %d-%d (%d ready)\n" % (only, span[0], span[1], n)
    new = git("commit-tree", tree, "-p", parent, data=message.encode()).decode().strip()
    git("update-ref", ref, new, known or "0" * 40)
    print("%s: %s, %d explanations of %s %d-%d, %d pictures" % (branch, new[:8], n, only, span[0], span[1], len(pics)))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 3 or sys.argv[1] not in ("split", "check", "status", "merge", "commit") or (sys.argv[1] == "commit" and len(sys.argv) != 6):
        sys.exit(__doc__)
    where = Path(sys.argv[2])
    if sys.argv[1] == "check":
        rng = tuple(int(x) for x in sys.argv[4].split("-")) if len(sys.argv) > 4 else None
        sys.exit(1 if check(where, sys.argv[3] if len(sys.argv) > 3 else None, rng) else 0)
    if sys.argv[1] == "commit":
        commit(where, sys.argv[3], sys.argv[4], tuple(int(x) for x in sys.argv[5].split("-")))
        sys.exit()
    {"split": split, "status": status, "merge": merge}[sys.argv[1]](where)
