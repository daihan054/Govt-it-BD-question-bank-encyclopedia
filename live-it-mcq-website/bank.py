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
MCQ_START = re.compile(r"^\d+(?:\.\d+)*\.\s+(.*)$")         # "8." and the sub-numbered "8.1."
TAG = re.compile(r"\s*\*\[(.+)\]\*\s*$")
ANSWER = re.compile(r"^\s*\**answer\**\s*:\s*\**\s*(.*)$", re.I)
EXPL = re.compile(r"^\s*\**explanation\**\s*:\s?(.*)$", re.I)
OPTION = re.compile(r"^\s*(?:[-*]\s+)?(?:\(([A-Ea-eকখগঘঙ])\)|([A-Ea-eকখগঘঙ])[).])(?:\s+(.*))?$")
# misprinted labels the strict OPTION misses: "c)128", "(d)Machine", "(b)-functional", "গ ৬.৪৫"
LOOSE_OPTION = re.compile(r"^\s*(?:[-*]\s+)?(?:\(([A-Ea-eকখগঘঙ])\)|([A-Ea-eকখগঘঙ])[).]|([কখগঘঙ])(?=\s))\s*[-–]?\s*(\S.*)$")
# misprints read only for what is shown, the id keeps the reading above: "a HTTP" (Latin letter, no bracket), "((খ) 92"
SHOWN_OPTION = re.compile(r"^\s*(?:[-*]\s+)?\(*(?:\(([A-Ea-eকখগঘঙ])\)|([A-Ea-eকখগঘঙ])[).]|([A-Ea-eকখগঘঙ])(?=\s))\s*[-–]?\s*(\S.*)$")
LEAK = re.compile(r"\n[ \t]*\*\*(?:Ans(?:wer)?|উত্তর)\s*[:ঃ]\s*[^\n*]+\*\*[ \t]*$")
MULTI = re.compile(r"^\(?[A-Ea-eকখগঘঙ]\)?\s*,\s*\(?[A-Ea-eকখগঘঙ](?![^\s).,:—–\-])")
LIST_ONE = re.compile(r"^\s*\**\s*List[- ]?I\s*\**\s*$", re.I)
LIST_TWO = re.compile(r"^\s*\**\s*List[- ]?II\s*\**\s*$", re.I)
GROUPS = ["abcde", "কখগঘঙ"]
IMAGE = re.compile(r"!\[([^\]]*)\]\(\s*<?([^)>]+?)>?\s*\)")


def norm(text):
    return re.sub(r"[\W_]+", "", text.lower())


# Book references inside a question's text were renamed; ids are hashed with the old names so saved progress keeps matching.
OLD_NAMES = [(re.compile(r"\bNPU PreliAna\b"), "\x6e\x69\x70\x75 bhai mcq"), (re.compile(r"\bCMPCT\b"), "compact it"),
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


def split_options(lines, loose=None):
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
        return loose_options(lines, 0, loose) or (lines, [])
    run = [starts[first]]
    for item in starts[first + 1:]:
        if item[1] == len(run):
            run.append(item)
    if len(run) < 2:
        return loose_options(lines, 0, loose) or (lines, [])
    misprinted = loose_options(lines, len(run), loose)
    if misprinted:
        return misprinted
    options = []
    for k, (i, _, head) in enumerate(run):
        end = run[k + 1][0] if k + 1 < len(run) else len(lines)
        options.append(clean([head] + [strip_indent(l) for l in lines[i + 1:end]]))
    return lines[:run[0][0]], options


def loose_options(lines, found, pattern=None):
    """Options whose labels were misprinted ("c)128", "a b b d", "গ ৬.৪৫"), read one line per option.

    Used only when it finds more options than the strict reading did: the last block of 4 or 5 option-like lines in a
    row (blank lines between them allowed), labelled a, b, then each label at most one off its place, so a letter in
    the answer: line still names the option at that place."""
    fence, marks = False, []
    for i, line in enumerate(lines):
        if line.lstrip().startswith("```"):
            fence = not fence
            continue
        m = None if fence else (pattern or LOOSE_OPTION).match(line)
        if m:
            marks.append((i, position(m.group(1) or m.group(2) or m.group(3)), m.group(4)))
    blocks, block = [], []
    for item in marks:
        if block and not all(not l.strip() for l in lines[block[-1][0] + 1:item[0]]):
            blocks.append(block)
            block = []
        block.append(item)
    if block:
        blocks.append(block)
    if not blocks:
        return None
    block = blocks[-1]
    if not 4 <= len(block) <= 5 or len(block) <= found or [p for _, p, _ in block[:2]] != [0, 1]:
        return None
    if any(abs(p - k) > 1 or (k and p < block[k - 1][1]) for k, (_, p, _) in enumerate(block)):
        return None
    tail = [l for l in lines[block[-1][0] + 1:] if l.strip()]
    if any(not LEAK.match("\n" + l.strip()) for l in tail):
        return None
    options = [clean([head]) for _, _, head in block]
    if tail:
        options[-1] = clean([block[-1][2]] + [strip_indent(l) for l in lines[block[-1][0] + 1:]])
    return lines[:block[0][0]], options


def exam_names(tag):
    """Real exam names inside a source tag ('' for book / coaching practice tags)."""
    names = []
    for part in re.split(r"\]\*?\s*,\s*\*?\[", tag):
        if part.strip().lower().startswith(("npu preliana", "\x6e\x69\x70\x75 bhai mcq", "coaching exam")):
            continue
        name = re.split(r"\bNPU PreliAna\b|\bCMPCT\b|\bBTBX\b|\b\x6e\x69\x70\x75 bhai\b|\bcompact it\b|\bbitbox\b|\(ET\b", part, flags=re.I)[0]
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


def right_option(answer_text, options):
    """Index of the option the answer: line names, None when it names none, several or none of the printed ones."""
    am = re.match(r"^\(?([A-Ea-eকখগঘঙ])(?![^\s).,:—–\-])", answer_text)
    if not am or not options or MULTI.match(answer_text):    # "c, d": more than one right option; not graded
        return None
    pos = position(am.group(1))
    if pos is not None and pos < len(options) and not re.search(r"none of the (printed|given)", answer_text, re.I):
        return pos
    return None


def outside_fence(lines):
    """(index, line) of every line outside a ``` fence; the fence lines themselves are left out."""
    fence = False
    for i, line in enumerate(lines):
        if line.lstrip().startswith("```"):
            fence = not fence
            continue
        if not fence:
            yield i, line


def closing(lines):
    """(index of the answer: line, index of the </details> that closes the first Explanation), None when missing."""
    answer = opened = None
    for i, line in outside_fence(lines):
        if opened is None:
            if line.strip() == "<details>":
                opened = i
            elif answer is None and ANSWER.match(line):
                answer = i
        elif line.strip() == "</details>":
            return answer, i
    return answer, None


def stray_starts(body):
    """Where another question was pasted into a numbered question's block without a number of its own: a bold line at
    column 0, or a tagged line right after a full a)-d) option run that has no answer: line yet."""
    starts, seen, answered = [], set(), False
    for i, line in outside_fence(body):
        if line.startswith("**") and line.strip("* \t"):
            starts.append(i)
            seen, answered = set(), False
            continue
        if ANSWER.match(line) or line.strip() == "<details>":
            answered = True
        m = OPTION.match(line)
        if m:
            seen.add(position(m.group(1) or m.group(2)))
        elif not answered and {0, 1, 2, 3} <= seen and TAG.search(line):
            starts.append(i)
            seen, answered = set(), False
    return starts


UNANSWERED = []                       # pasted-in questions left out because the md gives them no answer: line


def split_strays(path, first, body):
    """The (first line, body) blocks a numbered question's block holds: the question itself, then each pasted-in
    question that has its own answer: line. When the numbered question's own answer: line and Explanation come after
    the pasted-in ones, they are given back to it; a pasted-in question with no answer: line is left out."""
    starts = stray_starts(body)
    if not starts:
        return [(first, body)]
    bounds = starts + [len(body)]
    host = list(body[:starts[0]])
    strays = [[body[a], list(body[a + 1:b])] for a, b in zip(bounds, bounds[1:])]
    closed = any(ANSWER.match(l) or EXPL.match(l) or l.strip() == "<details>" for _, l in outside_fence(host))
    if not closed:
        ends = [closing(s[1]) for s in strays]
        tails = [s[1][end + 1:] for s, (ans, end) in zip(strays, ends) if ans is not None and end is not None]
        if any(ANSWER.match(l) for t in tails for _, l in outside_fence(t)):
            for s, (ans, end) in zip(strays, ends):
                if ans is not None and end is not None:
                    host.extend(s[1][end + 1:])
                    del s[1][end + 1:]
        else:
            ans = ends[0][0]
            if ans is None:
                return [(first, body)]
            UNANSWERED.append((path.name, strays[0][0].strip()))
            host.extend(strays[0][1][ans:])
            strays = strays[1:]
    out = [[first, host]]
    for s in strays:
        if closing(s[1])[0] is not None:
            out.append(s)
        else:
            out[-1][1].extend([s[0]] + s[1])
    return [tuple(b) for b in out]


def parse_file(path, source):
    topic, folder = path.stem, path.parent
    questions, current, fence, sub, theory = [], None, False, "", ""

    def flush():
        if not current:
            return
        for first, body in split_strays(path, current["first"], current["body"]):
            q = read_block(first, body)
            if q:
                questions.append(q)

    def read_block(first, body):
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
        answer = right_option(answer_text, options)
        hidden = False
        if not options:                      # answer written inside the question: hide it
            m = re.search(r"\n?\s*\**(?:\bAns(?:wer)?\b|উত্তর)\**\s*[:ঃ]\**", text)
            if m:
                ans = text[m.end():].strip(" *\n")
                if not explanation:
                    explanation = [ans]
                answer_text = answer_text or ans
                text = text[:m.start()].rstrip(" *\n")
                hidden = True
        qid = question_id(topic, text, options)
        # what is shown may differ from what the id is hashed from, so saved progress keeps its id
        if options and any(LIST_ONE.match(l) for l in question_lines) and any(
                LIST_TWO.match(l) for l in options[-1].split("\n")):
            # "match List-I with List-II": the A.-D. list items are not the options (those are the code rows)
            text = clean([first] + [strip_indent(l) for l in body[:answer_at]])
            options, answer = [], None
        elif not options and not hidden and answer_text:
            shown_lines, shown = split_options(body[:answer_at], SHOWN_OPTION)
            if shown:
                text, options = clean([first] + [strip_indent(l) for l in shown_lines]), shown
                answer = right_option(answer_text, options)
        if options:
            options = options[:-1] + [LEAK.sub("", options[-1])]   # "**Ans: c**" printed under the options
        if not tag:                           # the exam tag sits on a later line of the question ("8.1. **Consider…**")
            lines = text.split("\n")
            for k, line in outside_fence(lines):
                m = TAG.search(line)
                if m:
                    tag, lines[k] = m.group(1), line[:m.start()]
                    text = clean(lines)
                    break
        names = exam_names(tag)
        return {
            "id": qid, "topic": topic, "source": source,
            "sub": current["sub"], "theory": current["theory"],
            "q": fix_images(text, folder), "options": [fix_images(o, folder) for o in options],
            "answer": answer, "answerText": answer_text,
            "explanation": fix_images(clean(explanation), folder),
            "tag": tag, "exams": names,
        }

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
            m = MCQ_START.match(line)
            if m:
                flush()
                current = {"first": m.group(1), "body": [], "sub": sub, "theory": theory}
                fence = fence or m.group(1).count("```") % 2 == 1
                continue
        if current is not None:
            current["body"].append(line)
    flush()
    return questions


OPERATORS = re.compile(r"[=!<>]=|&&|\|\||<<|>>")


def tag_parts(tag):
    return [t.strip() for t in re.split(r"\]\*?\s*,\s*\*?\[", tag) if t.strip()]


def load():
    """All questions; the same question asked in several exams is listed once."""
    by_id = {}
    for source, folder in SOURCES:
        for path in sorted(folder.glob("*.md")):
            for q in parse_file(path, source):
                first = by_id.get(q["id"])
                if first is not None and OPERATORS.findall(first["q"]) != OPERATORS.findall(q["q"]):
                    # norm() drops symbols, so "a == b" and "a != b" hash alike: the later one gets its own id
                    q["id"] = hashlib.sha1(("%s|%s|%s" % (q["id"], q["q"], "|".join(q["options"]))).encode("utf-8")).hexdigest()[:12]
                first = by_id.setdefault(q["id"], q)
                if first is q:
                    continue
                first["exams"] = first["exams"] + [e for e in q["exams"] if e not in first["exams"]]
                known = tag_parts(first["tag"])
                extra = [t for i, t in enumerate(tag_parts(q["tag"])) if t not in known and t not in tag_parts(q["tag"])[:i]]
                if extra:
                    first["tag"] = "], [".join(([first["tag"]] if first["tag"] else []) + extra)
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
OLD_ANSWER_MARK = re.compile(r"^\s*\**\s*(?:উত্তর|Answer|Ans)\b[^:]{0,40}:", re.I)   # ids are hashed with it
ANSWER_MARK = re.compile(r"^\s*\**\s*(?:উত্তর|Answer|Ans)\b(?!\s+the\s+following\b)[^:]{0,40}:", re.I)
END_TAG = re.compile(r"\s*(?<!\*)\*\[((?:(?!\]\*).)+)\]\*(?!\*)\s*$")   # *[…]* at a line's end, not **[…]**


EXAM_LIKE = re.compile(r"\(ET:|CMPCT|BTBX|NPU PreliAna|\b(?:19|20)\d\d\b")


def end_tags(line, exams_only=False):
    """(line without the tags at its end, the tags): '… *[A]* *[B]*' and '… *[A]*, *[B]*' give ['A', 'B'].
    With exams_only, a *[…]* that names no exam (a hint list under an essay question) is left in the line."""
    tags = []
    while True:
        m = END_TAG.search(line)
        if not m or exams_only and not EXAM_LIKE.search(m.group(1)):
            return line, tags
        tags.insert(0, m.group(1))
        line = line[:m.start()]
        if line.rstrip(" ,").endswith("]*"):
            line = line.rstrip(" ,")


# an exam named in plain brackets, without the *…* of a tag: "… [SO IT 25-07-2026]", "Scenario: [BSCCPL AME 21-08-2026 (BUET)] …"
BARE_TAG = re.compile(r"(?<![*\w\]])\[([^\[\]*]*?\b\d{1,2}[.\-/]\d{1,2}[.\-/]\d{4}\b[^\[\]*]*)\](?![(\[*])")


def bare_tags(line):
    """(line without the bracketed exam names at its end, every bracketed exam name in it). Only a dated name that
    exam_names() keeps counts, so a link, a note or a book reference ("[BTBX 92]") is left alone."""
    tags = [t.strip() for t in BARE_TAG.findall(line) if exam_names(t)]
    while tags:
        m = re.search(BARE_TAG.pattern + r"\s*$", line)
        if not m or not exam_names(m.group(1)):
            break
        line = line[:m.start()].rstrip()
    return line, tags


def answer_split(body, mark):
    inside = False
    for i, line in enumerate(body):
        if line.lstrip().startswith("```"):
            inside = not inside
        elif not inside and mark.match(line):
            return i
    return None
HEADING_Q = re.compile(r"^(#{2,3})\s+\d+\.\s+(.*)$")


def parse_written_file(path):
    topic, folder = path.stem, path.parent
    out, current, fence, sub, theory = [], None, False, "", ""
    headed = False

    def flush():
        if not current:
            return
        first, body = current["first"], current["body"]

        def bold(first):
            first = first.strip()
            if first.startswith("**"):
                first = first[2:].replace("**", "", 1) if first.count("**") % 2 == 0 else first[2:]
            return first

        def heading(mark):
            split_at = answer_split(body, mark)
            head = list(body if split_at is None else body[:split_at])
            while head and not head[-1].strip():
                head.pop()
            return head, [] if split_at is None else body[split_at:]

        # the id is hashed from the question as it was first read (tag cut from the first line only, the old answer
        # marker), so saved progress keeps matching; what is shown is read with the fixes below
        m = TAG.search(first)
        old_head, _ = heading(OLD_ANSWER_MARK)
        old_question = clean([bold(first[:m.start()] if m else first)] + [strip_indent(l) for l in old_head])
        first, tags = end_tags(first)
        first, bare = bare_tags(first)
        tags = bare + [t for t in tags if t not in bare]
        head, tail = heading(ANSWER_MARK)
        fence = False
        for i, line in enumerate(head):
            if line.lstrip().startswith("```"):
                fence = not fence
            elif not fence:
                head[i], more = end_tags(line, exams_only=True)
                head[i], bare = bare_tags(head[i])
                tags += [t for t in bare + more if t not in tags]
        question = clean([bold(first)] + [strip_indent(l) for l in head])
        answer = clean([strip_indent(l) for l in tail])
        tag = "], [".join(tags)
        if m and exam_names(m.group(1)) == exam_names(tag):
            tag = m.group(1)                  # same exams: the tag is kept as it was written
        names = exam_names(tag)
        out.append({
            "id": hashlib.sha1(("w|" + topic + "|" + id_text(old_question)).encode("utf-8")).hexdigest()[:12],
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
                sub, theory = re.sub(r"\s*\(\d+\)$", "", line[2:].strip()), ""
                headed = norm(sub) != norm(topic)     # "# Topic name" is the file's title: its "##" are the subtopics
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
