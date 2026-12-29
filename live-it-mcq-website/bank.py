"""Reads the MCQ Markdown files of this repo into a list of question dicts.

Run  python bank.py  to print how many questions were read.
"""
import hashlib, re
from pathlib import Path
from urllib.parse import quote

REPO = Path(__file__).resolve().parent.parent
SOURCES = [("previous", REPO / "1. All-previous-year-answer" / "mcq-answers"),
           ("practice", REPO / "3. Practice-answer-only" / "mcq-answer")]

START = re.compile(r"^\d+\.\s+(.*)$")
TAG = re.compile(r"\s*\*\[(.+)\]\*\s*$")
ANSWER = re.compile(r"^\s*\**answer\**\s*:\s*\**\s*(.*)$", re.I)
EXPL = re.compile(r"^\s*\**explanation\**\s*:\s?(.*)$", re.I)
OPTION = re.compile(r"^\s*(?:[-*]\s+)?(?:\(([A-Ea-eকখগঘঙ])\)|([A-Ea-eকখগঘঙ])[).])(?:\s+(.*))?$")
GROUPS = ["abcde", "কখগঘঙ"]
IMAGE = re.compile(r"!\[([^\]]*)\]\(\s*<?([^)>]+?)>?\s*\)")


def norm(text):
    return re.sub(r"[\W_]+", "", text.lower())


# Book references inside a question's text were renamed; ids are hashed with the old names so saved progress keeps matching.
OLD_NAMES = [(re.compile(r"\bNPU PreliAna\b"), "nipu bhai mcq"), (re.compile(r"\bCMPCT\b"), "compact it"),
             (re.compile(r"\bBTBX\b"), "bitbox it book")]


def id_text(text):
    for new, old in OLD_NAMES:
        text = new.sub(old, text)
    return norm(text)


def question_id(topic, text, options):
    images = "".join(IMAGE.findall(text) and [m[1] for m in IMAGE.findall(text)] or [])
    key = "|".join([topic, id_text(text), images] + sorted(id_text(o) or o.strip() for o in options))
    return hashlib.sha1(key.encode("utf-8")).hexdigest()[:12]


def position(letter):
    for group in GROUPS:
        if letter.lower() in group:
            return group.index(letter.lower())
    return None


def strip_indent(line):
    return line[3:] if line.startswith("   ") else line.lstrip() if line.startswith(" ") else line


def clean(lines):
    # trailing double space = Markdown line break; the web page keeps newlines itself
    return "\n".join(l.rstrip() for l in lines).strip("\n").strip()


def fix_images(text, folder):
    def repl(m):
        src = m.group(2)
        if re.match(r"^(https?:|data:)", src):
            return m.group(0)
        path = (folder / src).resolve()
        try:
            rel = path.relative_to(REPO).as_posix()
        except ValueError:
            return m.group(1)
        return "![%s](/repo/%s)" % (m.group(1), quote(rel))
    return IMAGE.sub(repl, text)


def split_options(lines):
    """Return (question_lines, options). The options are the last a), b), c)... run."""
    fence, starts = False, []
    for i, line in enumerate(lines):
        if line.lstrip().startswith("```"):
            fence = not fence
            continue
        if fence:
            continue
        m = OPTION.match(line)
        if m:
            starts.append((i, position(m.group(1) or m.group(2)), m.group(3) or ""))
    first = next((k for k in range(len(starts) - 1, -1, -1) if starts[k][1] == 0), None)
    if first is None:
        return lines, []
    run = [starts[first]]
    for item in starts[first + 1:]:
        if item[1] == len(run):
            run.append(item)
    if len(run) < 2:
        return lines, []
    options = []
    for k, (i, _, head) in enumerate(run):
        end = run[k + 1][0] if k + 1 < len(run) else len(lines)
        options.append(clean([head] + [strip_indent(l) for l in lines[i + 1:end]]))
    return lines[:run[0][0]], options


def exam_names(tag):
    """Real exam names inside a source tag ('' for book / coaching practice tags)."""
    names = []
    for part in re.split(r"\]\*?\s*,\s*\*?\[", tag):
        if part.strip().lower().startswith(("npu preliana", "nipu bhai mcq", "coaching exam")):
            continue
        name = re.split(r"\bNPU PreliAna\b|\bCMPCT\b|\bBTBX\b|\bnipu bhai\b|\bcompact it\b|\bbitbox\b|\(ET\b", part, flags=re.I)[0]
        name = re.sub(r"\s+", " ", name).strip(" ,;-")
        if name and name not in names:
            names.append(name)
    return names


def exam_date(name):
    """Sortable yyyy-mm-dd taken from an exam name ('' if it has none)."""
    m = re.search(r"(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4}|\d{2})\b", name)
    if m:
        d, mo, y = int(m.group(1)), int(m.group(2)), int(m.group(3))
        return "%04d-%02d-%02d" % (y + 2000 if y < 100 else y, mo, d)
    m = re.findall(r"\b(20\d\d)\b", name)
    return m[-1] + "-00-00" if m else ""


def parse_file(path, source):
    topic, folder = path.stem, path.parent
    questions, current, fence, sub, theory = [], None, False, "", ""

    def flush():
        if not current:
            return
        first, body = current["first"], current["body"]
        tag = ""
        m = TAG.search(first)
        if m:
            tag, first = m.group(1), first[:m.start()]
        first = first.strip()
        if first.startswith("**"):
            first = first[2:].replace("**", "", 1) if first.count("**") % 2 == 0 else first[2:]
        # the <details><summary><b>Explanation</b></summary><blockquote> … </blockquote></details> block is set apart
        # first, so an "Answer: …" line inside it is never taken for the question's answer line
        inside, details = False, None
        for i, line in enumerate(body):
            if line.lstrip().startswith("```"):
                inside = not inside
            elif not inside and line.strip() == "<details>":
                details, body = body[i:], body[:i]
                break
        inside, answer_at = False, None
        for i, line in enumerate(body):
            if line.lstrip().startswith("```"):
                inside = not inside
            elif not inside and ANSWER.match(line):
                answer_at = i
                break
        if answer_at is None:
            if details is None:
                return
            answer_at = len(body)             # no answer: line; the answer is written in the question ("**Ans:** …")
        question_lines, options = split_options(body[:answer_at])
        text = clean([first] + [strip_indent(l) for l in question_lines])
        answer_text = ANSWER.match(body[answer_at]).group(1).strip().rstrip("*").strip() if answer_at < len(body) else ""
        rest = body[answer_at + 1:]
        explanation = []
        for i, line in enumerate(rest):
            m = EXPL.match(line)
            if m:
                explanation = [m.group(1)] + [strip_indent(l) for l in rest[i + 1:]]
                break
        if not explanation and details:
            start = next((j for j, l in enumerate(details) if l.strip() == "<blockquote>"), None)
            if start is not None:
                end = next((j for j in range(start + 1, len(details)) if details[j].strip() == "</blockquote>"), len(details))
                explanation = [strip_indent(l) for l in details[start + 1:end]]
        while explanation and explanation[-1].strip() in ("", "---"):
            explanation.pop()
        answer = None
        am = re.match(r"^\(?([A-Ea-eকখগঘঙ])(?![^\s).,:—–\-])", answer_text)
        if am and options:
            pos = position(am.group(1))
            if pos is not None and pos < len(options) and not re.search(r"none of the (printed|given)", answer_text, re.I):
                answer = pos
        if not options:                      # answer written inside the question: hide it
            m = re.search(r"\n?\s*\**(?:\bAns(?:wer)?\b|উত্তর)\**\s*[:ঃ]\**", text)
            if m:
                ans = text[m.end():].strip(" *\n")
                if not explanation:
                    explanation = [ans]
                answer_text = answer_text or ans
                text = text[:m.start()].rstrip(" *\n")
        names = exam_names(tag)
        questions.append({
            "id": question_id(topic, text, options), "topic": topic, "source": source,
            "sub": current["sub"], "theory": current["theory"],
            "q": fix_images(text, folder), "options": [fix_images(o, folder) for o in options],
            "answer": answer, "answerText": answer_text,
            "explanation": fix_images(clean(explanation), folder),
            "tag": tag, "exams": names,
        })

    for line in path.read_text(encoding="utf-8-sig").split("\n"):
        if line.startswith("```"):
            fence = not fence
        if not fence:
            if line.startswith("## "):
                flush(); current = None
                sub, theory = re.sub(r"\s*\(\d+\)$", "", line[3:].strip()), ""
                continue
            if line.startswith("### "):
                flush(); current = None
                theory = re.sub(r"\s*\(\d+\)$", "", line[4:].strip())
                continue
            m = START.match(line)
            if m:
                flush()
                current = {"first": m.group(1), "body": [], "sub": sub, "theory": theory}
                fence = fence or m.group(1).count("```") % 2 == 1
                continue
        if current is not None:
            current["body"].append(line)
    flush()
    return questions


def load():
    """All questions; the same question asked in several exams is listed once."""
    by_id = {}
    for source, folder in SOURCES:
        for path in sorted(folder.glob("*.md")):
            for q in parse_file(path, source):
                first = by_id.setdefault(q["id"], q)
                if first is q:
                    continue
                first["exams"] = first["exams"] + [e for e in q["exams"] if e not in first["exams"]]
                right = lambda x: None if x["answer"] is None else norm(x["options"][x["answer"]])
                if right(first) and right(q) and right(first) != right(q):
                    first["conflict"] = True
    return list(by_id.values())


if __name__ == "__main__":
    qs = load()
    for source, _ in SOURCES:
        part = [q for q in qs if q["source"] == source]
        print(source, "read:", len(part), " gradable:", sum(q["answer"] is not None for q in part),
              " 4 options:", sum(len(q["options"]) == 4 for q in part))


# ---------------------------------------------------------------- written ----
WRITTEN = [("answer", REPO / "1. All-previous-year-answer" / "written-answers"),
           ("question", REPO / "2. All-previous-year-question" / "written"),
           ("practice", REPO / "3. Practice-answer-only" / "written-answer")]
ANSWER_MARK = re.compile(r"^\s*\**\s*(?:উত্তর|Answer|Ans)\b[^:]{0,40}:", re.I)
HEADING_Q = re.compile(r"^(#{2,3})\s+\d+\.\s+(.*)$")


def parse_written_file(path):
    topic, folder = path.stem, path.parent
    out, current, fence, sub, theory = [], None, False, "", ""
    headed = False

    def flush():
        if not current:
            return
        first, body = current["first"], current["body"]
        tag = ""
        m = TAG.search(first)
        if m:
            tag, first = m.group(1), first[:m.start()]
        first = first.strip()
        if first.startswith("**"):
            first = first[2:].replace("**", "", 1) if first.count("**") % 2 == 0 else first[2:]
        inside, split_at = False, None
        for i, line in enumerate(body):
            if line.lstrip().startswith("```"):
                inside = not inside
            elif not inside and ANSWER_MARK.match(line):
                split_at = i
                break
        head = body if split_at is None else body[:split_at]
        tail = [] if split_at is None else body[split_at:]
        while head and not head[-1].strip():
            head.pop()
        question = clean([first] + [strip_indent(l) for l in head])
        answer = clean([strip_indent(l) for l in tail])
        names = exam_names(tag)
        out.append({
            "id": hashlib.sha1(("w|" + topic + "|" + id_text(question)).encode("utf-8")).hexdigest()[:12],
            "topic": topic, "sub": current["sub"], "theory": current["theory"],
            "q": fix_images(question, folder), "answer": fix_images(answer, folder),
            "tag": tag, "exams": names, "asked": len(names),
        })

    for line in path.read_text(encoding="utf-8-sig").split("\n"):
        if line.startswith("```"):
            fence = not fence
        if not fence:
            m = HEADING_Q.match(line)
            if m:
                flush()
                if len(m.group(1)) == 2:
                    theory = ""
                current = {"first": m.group(2), "body": [], "sub": sub, "theory": theory}
                fence = m.group(2).count("```") % 2 == 1
                continue
            if line.startswith("# "):
                flush(); current = None
                headed = True
                sub, theory = re.sub(r"\s*\(\d+\)$", "", line[2:].strip()), ""
                continue
            if line.startswith("## ") and headed:
                flush(); current = None
                theory = re.sub(r"\s*\(\d+\)$", "", line[3:].strip())
                continue
            if line.startswith("## "):
                flush(); current = None
                sub, theory = re.sub(r"\s*\(\d+\)$", "", line[3:].strip()), ""
                continue
            if line.startswith("### "):
                flush(); current = None
                theory = re.sub(r"\s*\(\d+\)$", "", line[4:].strip())
                continue
            m = START.match(line)
            if m:
                flush()
                current = {"first": m.group(1), "body": [], "sub": sub, "theory": theory}
                fence = fence or m.group(1).count("```") % 2 == 1
                continue
        if current is not None:
            current["body"].append(line)
    flush()
    return out


def load_written():
    """Written questions with their model answers; repeats merged, most-asked first."""
    by_id = {}
    for kind, folder in WRITTEN:
        for path in sorted(folder.glob("*.md")):
            for q in parse_written_file(path):
                first = by_id.get(q["id"])
                if first is None:
                    if kind == "answer" or q["answer"]:
                        if kind == "practice":
                            q["source"] = "practice"
                        by_id[q["id"]] = q
                    continue
                first["exams"] = first["exams"] + [e for e in q["exams"] if e not in first["exams"]]
                first["asked"] = len(first["exams"])
                if len(q["answer"]) > len(first["answer"]):
                    first["answer"] = q["answer"]
    return sorted(by_id.values(), key=lambda q: -q["asked"])
