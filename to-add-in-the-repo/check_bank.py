#!/usr/bin/env python3
"""Check that the question bank's counts, TOCs, sort order and numbering agree.

    python3 to-add-in-the-repo/check_bank.py            report every problem
    python3 to-add-in-the-repo/check_bank.py --summary  only the per-file question totals

Checks, for every topic md file in
  1. All-previous-year-answer/mcq-answers      2. All-previous-year-question/mcq
  1. All-previous-year-answer/written-answers  2. All-previous-year-question/written
  3. Practice-answer-only/mcq-answer          4. Practice-question-only/mcq-question
  3. Practice-answer-only/written-answer      4. Practice-question-only/written-question
- each section heading's "(N)" equals the questions really under it. In an MCQ answer file that is what
  live-it-mcq-website/bank.py reads, so a question pasted after another one's options (an unnumbered bold line
  or an "8.1." line) counts too; in its question-only twin such a question (often an indented, nested item)
  counts when the answer twin's section holds it, and a nested repeat the answer file lacks is left out
- the TOC block lists the same headings, in the same order, with working anchors,
  and its "X subtopics · Y questions" line is right
- sections (and the sections inside each section) are sorted by count, highest first
- question numbers inside each section run 1, 2, 3 ... with no gap or repeat
- the answer file and its question-only twin have the same headings and the same question lines
- both mcq-question-count.md / written-question-count.md tables match the files (previous-year only;
  practice questions have no count files)
Exit code 0 = clean, 1 = problems found. Run it before and after a port: the port must not add problems.
"""
import collections, re, sys, unicodedata
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
MCQ = (REPO / "1. All-previous-year-answer" / "mcq-answers", REPO / "2. All-previous-year-question" / "mcq")
WRITTEN = (REPO / "1. All-previous-year-answer" / "written-answers", REPO / "2. All-previous-year-question" / "written")
PRACTICE_MCQ = (REPO / "3. Practice-answer-only" / "mcq-answer", REPO / "4. Practice-question-only" / "mcq-question")
PRACTICE_WRITTEN = (REPO / "3. Practice-answer-only" / "written-answer", REPO / "4. Practice-question-only" / "written-question")
GENERAL = {"gk", "english", "bangla", "math"}
HEADED_Q = re.compile(r"^#{2,3}\s+\d+\.\s")
# a line that may start a question pasted in without a plain "N." number: "8.1.", a bold line, a nested "  17."
EXTRA_Q = re.compile(r"^\d+(?:\.\d+)+\.\s|^\*\*[^*\s]|^\s+\d+(?:\.\d+)*\.\s+\S")
# ... or a tagged line right after a full a)-d) option run, as bank.py's stray_starts() reads it
OPTION = re.compile(r"^\s*(?:[-*]\s+)?(?:\(([A-Ea-eকখগঘঙ])\)|([A-Ea-eকখগঘঙ])[).])(?:\s+(.*))?$")
TAGGED = re.compile(r"\*\[.+\]\*\s*$")
COUNT = re.compile(r"^(.*?)\s*\((\d+)\)\s*$")


def slug(text):
    out = []
    for ch in text.lower():
        cat = unicodedata.category(ch)
        if ch in " -" or cat[0] in "LMN" or cat == "Pc":
            out.append("-" if ch == " " else ch)
    return "".join(out)


def parse(path, kind):
    """Return (sections, questions, toc). A section is
    [level, name, count, line, children, numbers, heading text, questions counted, pasted-question candidates]."""
    lines = path.read_text(encoding="utf-8-sig").split("\n")
    if kind == "written" and not any(HEADED_Q.match(l) for l in lines):
        kind = "mcq"
    q_re = re.compile(r"^\d+\.\s") if kind == "mcq" else HEADED_Q
    top_level = "## " if kind == "mcq" else "# "
    sub_level = "### " if kind == "mcq" else "## "
    sections, questions, toc, fence, in_toc, top, cur = [], [], [], False, False, None, None
    seen = set()
    for n, line in enumerate(lines, 1):
        if line.startswith("<!-- TOC START"):
            in_toc = True
            continue
        if line.startswith("<!-- TOC END"):
            in_toc = False
            continue
        if in_toc:
            m = re.match(r"^(\s*)- \[(.*)\]\(#(.*)\)\s*$", line)
            if m:
                toc.append((len(m.group(1)) > 0, m.group(2), m.group(3)))
            elif line.startswith("**Table of Contents**"):
                toc.append(("header", line, None))
            continue
        if line.lstrip().startswith("```"):
            fence = not fence
        if fence and not line.startswith("```"):
            continue
        if line.startswith("```"):
            continue
        if q_re.match(line):
            num = int(re.match(r"^#*\s*(\d+)\.", line).group(1))
            target = cur or top
            if target is None:
                questions.append((n, num, line, None))
                continue
            target[5].append(num)
            questions.append((n, num, line, target))
            seen = set()
            continue
        if kind == "mcq" and (cur or top) is not None:
            m = OPTION.match(line)
            if EXTRA_Q.match(line) or not m and len(seen) >= 4 and TAGGED.search(line):
                (cur or top)[8].append(n)
                seen = set()
            elif m:
                label = (m.group(1) or m.group(2)).lower()
                seen.add("abcde".find(label) if label in "abcde" else "কখগঘঙ".find(label))
        for prefix, level in ((top_level, 1), (sub_level, 2)):
            if line.startswith(prefix):
                text = line[len(prefix):].strip()
                m = COUNT.match(text)
                sec = [level, m.group(1) if m else text, int(m.group(2)) if m else None, n, [], [], text, None, []]
                if level == 1:
                    top, cur = sec, None
                    sections.append(sec)
                elif top is not None:
                    cur = sec
                    top[4].append(sec)
                break
    return sections, questions, toc


def real(sec):
    own = len(sec[5]) if sec[7] is None else sec[7]
    return own + sum(real(c) for c in sec[4])


def walk(sections):
    """(key, section) for every section; the key is (top name, sub name or "") as bank.py names them."""
    for sec in sections:
        yield (sec[1], ""), sec
        for c in sec[4]:
            yield (sec[1], c[1]), c


def load_bank():
    try:
        sys.path.insert(0, str(REPO / "live-it-mcq-website"))
        import bank
        return bank
    except ImportError:
        return None
    finally:
        sys.path.pop(0)


BANK = load_bank()


def count_answer_file(path, sections, say):
    """Count each section of an MCQ answer file the way bank.py reads it."""
    if BANK is None:
        return
    read = collections.Counter((q["sub"], q["theory"]) for q in BANK.parse_file(path, ""))
    for key, sec in walk(sections):
        n = read.get(key, 0)
        if n < len(sec[5]):
            say("bank.py reads only %d of the %d numbered questions in '%s'" % (n, len(sec[5]), sec[1]))
        sec[7] = max(n, len(sec[5]))


def count_twin_file(sections, twin):
    """In a question-only file, a pasted-in question counts when its answer twin's section reads one there too."""
    want = {key: sec for key, sec in walk(twin)}
    for key, sec in walk(sections):
        other = want.get(key)
        if other is not None and other[7] is not None:
            sec[7] = len(sec[5]) + min(len(sec[8]), max(0, other[7] - len(other[5])))


def check_file(path, kind, problems, twin=None):
    sections, questions, toc = parse(path, kind)
    rel = path.relative_to(REPO).as_posix()
    say = lambda msg: problems.append("%s: %s" % (rel, msg))
    if path.parent in (MCQ[0], PRACTICE_MCQ[0]):
        count_answer_file(path, sections, say)
    elif twin is not None:
        count_twin_file(sections, twin)
    for _, num, line, owner in questions:
        if owner is None:
            say("question %d sits above the first section heading" % num)
    flat = []
    for sec in sections:
        flat.append((False, sec))
        flat += [(True, c) for c in sec[4]]
    for _, sec in flat:
        if sec[2] is None:
            say("heading '%s' has no (N) count" % sec[6])
        elif sec[2] != real(sec):
            say("heading '%s' says %d, really %d" % (sec[1], sec[2], real(sec)))
        if sec[5] and sec[5] != list(range(1, len(sec[5]) + 1)):
            say("numbering in '%s' is not 1..%d" % (sec[1], len(sec[5])))
        if sec[4] and sec[5]:
            say("'%s' has both loose questions and sub-sections" % sec[1])
    for group in [sections] + [s[4] for s in sections]:
        counts = [real(s) for s in group]
        if counts != sorted(counts, reverse=True):
            say("sections not sorted by count: %s" % ", ".join("%s (%d)" % (s[1], real(s)) for s in group))
    if toc:
        header = [t for t in toc if t[0] == "header"]
        entries = [t for t in toc if t[0] != "header"]
        want = [(nested, sec[6]) for nested, sec in flat]
        got = [(nested, text) for nested, text, _ in entries]
        if want != got:
            for i, (a, b) in enumerate(zip(want + [None] * len(got), got + [None] * len(want))):
                if a != b:
                    say("TOC entry %d is %r, heading order says %r" % (i + 1, b, a))
                    break
        valid = set()
        seen = {}
        for _, sec in flat:
            base = slug(sec[6])
            k = seen.get(base, 0)
            valid.add(base if k == 0 else "%s-%d" % (base, k))
            seen[base] = k + 1
        for _, text, anchor in entries:
            if anchor not in valid:
                say("TOC anchor #%s does not match any heading" % anchor)
        total = sum(real(s) for s in sections)
        if header:
            m = re.search(r"(\d+) subtopics? · (\d+) questions?", header[0][1])
            if not m or (int(m.group(1)), int(m.group(2))) != (len(sections), total):
                say("TOC header '%s' should say %d subtopics · %d questions" % (header[0][1], len(sections), total))
    elif sections:
        say("no TOC block")
    return sections, questions


def same(line):
    """A question's first line without heading marks, bold marks and spacing (twin files differ only in those)."""
    return re.sub(r"\s+", " ", re.sub(r"^#*\s*", "", line).replace("**", "")).strip()


def check_pair(ans, que, kind, problems):
    a_secs, a_qs = check_file(ans, kind, problems)
    q_secs, q_qs = check_file(que, kind, problems, a_secs) if que.exists() else ([], [])
    rel = ans.relative_to(REPO).as_posix()
    if not que.exists():
        problems.append("%s: question-only twin %s is missing" % (rel, que.relative_to(REPO).as_posix()))
        return a_secs
    a_heads = [(s[6], [c[6] for c in s[4]]) for s in a_secs]
    q_heads = [(s[6], [c[6] for c in s[4]]) for s in q_secs]
    if a_heads != q_heads:
        problems.append("%s: section headings differ from its question-only twin" % rel)
    a_lines = [same(l) for _, _, l, _ in a_qs]
    q_lines = [same(l) for _, _, l, _ in q_qs]
    if len(a_lines) != len(q_lines):
        problems.append("%s: %d questions, its question-only twin has %d" % (rel, len(a_lines), len(q_lines)))
    for i, (x, y) in enumerate(zip(a_lines, q_lines)):
        if x != y:
            problems.append("%s: question differs from twin:\n    answer  : %s\n    question: %s" % (rel, x[:150], y[:150]))
            if len(a_lines) != len(q_lines):
                break
    return a_secs


def count_table(path):
    rows, cat, total = {}, None, None
    for line in path.read_text(encoding="utf-8").split("\n"):
        m = re.match(r"^\| \*\*(.+)\*\* \| \*\*— all subcategories —\*\* \| \*\*(\d+)\*\* \|$", line)
        if m:
            cat = m.group(1)
            rows[cat] = {"_total": int(m.group(2)), "_order": []}
            continue
        m = re.match(r"^\| \| (.+) \| (\d+) \|$", line)
        if m and cat:
            rows[cat][m.group(1)] = int(m.group(2))
            rows[cat]["_order"].append(m.group(1))
        m = re.search(r"Total \*\*(\d+)\*\* previous-year", line)
        if m:
            total = int(m.group(1))
    return rows, total


def check_counts(folder, per_file, name, problems):
    path = folder / "suggestion" / name
    if not path.exists():
        problems.append("%s missing" % path.relative_to(REPO).as_posix())
        return
    rows, total = count_table(path)
    rel = path.relative_to(REPO).as_posix()
    want_total = sum(sum(real(s) for s in secs) for secs in per_file.values())
    if total != want_total:
        problems.append("%s: overall total says %s, files hold %d" % (rel, total, want_total))
    by_total = {}
    for stem, secs in per_file.items():
        file_total = sum(real(s) for s in secs)
        subs = {s[1]: real(s) for s in secs}
        match = [c for c, r in rows.items() if {k: v for k, v in r.items() if not k.startswith("_")} == subs]
        if not match:
            near = max(rows, key=lambda c: len(set(rows[c]) & set(subs)), default=None)
            problems.append("%s: rows for %s.md do not match the file (closest category: %s; file has %s)" %
                            (rel, stem, near, ", ".join("%s %d" % kv for kv in subs.items())))
        elif rows[match[0]]["_total"] != file_total:
            problems.append("%s: category %s total says %d, file holds %d" % (rel, match[0], rows[match[0]]["_total"], file_total))
    for cat, r in rows.items():
        order = [r[k] for k in r["_order"]]
        if order != sorted(order, reverse=True):
            problems.append("%s: rows under %s are not sorted by count" % (rel, cat))


def main():
    problems, summary = [], []
    for label, kind, (ans_dir, que_dir), count_name in (("mcq", "mcq", MCQ, "mcq-question-count.md"),
                                                         ("written", "written", WRITTEN, "written-question-count.md"),
                                                         ("mcq-p", "mcq", PRACTICE_MCQ, None),
                                                         ("written-p", "written", PRACTICE_WRITTEN, None)):
        per_file = {}
        for ans in sorted(ans_dir.glob("*.md")):
            secs = check_pair(ans, que_dir / ans.name, kind, problems)
            per_file[ans.stem] = secs
            summary.append("%-9s %-45s %5d" % (label, ans.name, sum(real(s) for s in secs)))
        for que in sorted(que_dir.glob("*.md")):
            if not (ans_dir / que.name).exists():
                problems.append("%s has no answer twin" % que.relative_to(REPO).as_posix())
        if count_name:
            check_counts(ans_dir, per_file, count_name, problems)
            check_counts(que_dir, per_file, count_name, problems)
    if "--summary" in sys.argv:
        print("\n".join(summary))
        return 0
    print("\n".join(problems) if problems else "clean")
    print("%d problem(s)" % len(problems))
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
