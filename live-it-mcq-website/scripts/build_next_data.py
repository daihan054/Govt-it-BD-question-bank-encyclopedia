#!/usr/bin/env python3
"""Build the data of the new (Expo) site into live-it-mcq-website/public/data/ (or the folder given).

    python live-it-mcq-website/scripts/build_next_data.py [out_dir]

The Markdown stays the source and bank.py / notes.py / serve.py do the parsing, exactly as for the old
site (build_site.py); only the split is different, so each screen loads just what it shows:
  index.json                 topics, subtopics and counts, written topics, note / suggestion / viva lists, saved exams
  ids.json                   every MCQ id with its topic and source, every written id with its topic, in bank order
  mcq/<topic>.json           that topic's MCQs, no explanations (hasExpl: 1 when there is one)
  explanations/<topic>.json  {id: explanation}
  written/<topic>.json       that topic's written questions, no answers
  answers/<topic>.json       {id: model answer}
  search.json                text of every MCQ and written question for the search screen (search_text: Markdown
                             escapes, \\text{} and image paths taken out)
  jobs.json                  exam names with the ids of their MCQs and of their written questions (job solutions)
  pool.json                  {topic: {sub: [[previous ids], [practice ids]]}}: the gradable MCQs of each subtopic,
                             which must all be answered in exams before the subtopic gets its tick
  handnotes/<id>.json, suggestions/<id>.json, viva/<id>.json   one document / suggestion pack / write-up each
  exams.json                 hand-reviewed saved exams
  images.json                {repo-relative path: [width, height]} of every image the data shows
  info-panel.md              the info panel text
Image paths stay /repo/... as bank.py writes them; the images themselves are served by the old site.
"""
import json, re, shutil, struct, subprocess, sys
from pathlib import Path
from urllib.parse import unquote

HERE = Path(__file__).resolve().parent.parent          # live-it-mcq-website/
sys.path.insert(0, str(HERE))
import bank, notes, serve  # noqa: E402

OUT = Path(sys.argv[1] if len(sys.argv) > 1 else HERE / "public" / "data").resolve()
SOURCES = ["previous", "practice"]
BN_TS = HERE / "src" / "lib" / "bn.ts"


def _bn_tables(text):
    """GENERAL and NAMES of src/lib/bn.ts, the one table of subject names that the app and the data share."""
    general = re.search(r"export const GENERAL = \[([^\]]*)\]", text)
    names = re.search(r"export const NAMES\b[^{]*\{(.*?)\n\};", text, re.S)
    if not general or not names:
        sys.exit("build_next_data: cannot read GENERAL / NAMES from %s" % BN_TS)
    pairs = re.findall(r"(?:'([^']+)'|([a-z][\w-]*))\s*:\s*'([^']*)'", names.group(1))
    return re.findall(r"'([^']+)'", general.group(1)), {a or b: v for a, b, v in pairs}


GENERAL, NAMES = _bn_tables(BN_TS.read_text(encoding="utf-8"))


def topic_name(topic):
    """The name the app shows for a topic, as tn() in src/lib/bn.ts: its NAMES entry, else the title-cased slug."""
    return NAMES.get(topic) or " ".join(w[:1].upper() + w[1:] for w in topic.split("-") if w)


REPO_REF = re.compile(r"/repo/([^\"'()\s]+)")
JOB_NOISE = re.compile(r"\s+(?:habib collection\b.*|debug it|bscs\s*\d+)\s*$", re.I)
NOT_EXAM = re.compile(r"practice set|current affairs", re.I)
EXAM_SPLIT = re.compile(r"(?<=\d{4}),\s+(?=[A-Za-z])")
TAG_ANY = re.compile(r"\*\[(.+)\]\*")
COMMIT_MARK = "\x01commit "
KEY_WORDS = {"limited": "", "ltd": "", "plc": "", "and": "", "banks": "bank", "tech": "technical"}
SHORT_FORMS = [(re.compile(r"^so it\b", re.I), "combined bank senior officer it"),
               (re.compile(r"(?<!\()\bame\b(?!\))", re.I), "assistant maintenance engineer")]
KEY_ORGS = [(re.compile(r"\binvestment corporation (?:of )?bangladesh\b"), "icb")] + SHORT_FORMS


SEARCH_IMAGE = re.compile(r"!\[([^\]]*)\]\([^)]*\)")
SEARCH_TEX = re.compile(r"\\(?:text|mathrm|textbf|mathbf|textit)\{([^{}]*)\}")
SEARCH_ESCAPE = re.compile(r"\\([\\`*_{}\[\]()#+\-.!|<>~])")


def search_text(text):
    """What the search screen matches a question by: its text as it reads, so 'COUNT(*)', '<body>' or '4000 bytes' find
    'COUNT(\\*)', '\\<body>' and '4000\\text{ bytes}'; an image counts by its alt text, not its /repo/ path."""
    return SEARCH_ESCAPE.sub(r"\1", SEARCH_TEX.sub(r"\1", SEARCH_IMAGE.sub(r"\1", text)))


def dump(rel, obj):
    path = OUT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    path.write_text(text, encoding="utf-8")
    return text


# ---------------------------------------------------------------- image sizes ----

def _jpeg_orientation(app1):
    if not app1.startswith(b"Exif\0\0"):
        return 1
    t = app1[6:]
    if len(t) < 8 or t[:2] not in (b"II", b"MM"):
        return 1
    e = "<" if t[:2] == b"II" else ">"
    try:
        ifd = struct.unpack(e + "I", t[4:8])[0]
        for k in range(struct.unpack(e + "H", t[ifd:ifd + 2])[0]):
            at = ifd + 2 + 12 * k
            if struct.unpack(e + "H", t[at:at + 2])[0] == 0x0112:
                return struct.unpack(e + "H", t[at + 8:at + 10])[0]
    except struct.error:
        pass
    return 1


def _jpeg(data):
    i, orientation = 2, 1
    while i + 4 <= len(data):
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xD8, 0x01) or 0xD0 <= marker <= 0xD7 or marker == 0xFF:
            i += 1 if marker == 0xFF else 2
            continue
        length = struct.unpack(">H", data[i + 2:i + 4])[0]
        if marker == 0xE1:
            orientation = _jpeg_orientation(data[i + 4:i + 2 + length])
        if 0xC0 <= marker <= 0xCF and marker not in (0xC4, 0xC8, 0xCC):
            h, w = struct.unpack(">HH", data[i + 5:i + 9])
            return (h, w) if orientation in (5, 6, 7, 8) else (w, h)
        i += 2 + length
    return None


def _svg_length(value):
    m = re.fullmatch(r"\s*([\d.]+)\s*(px)?\s*", value or "")
    return float(m.group(1)) if m else None


def _svg(data):
    head = data[:4096].decode("utf-8", "ignore")
    m = re.search(r"<svg\b[^>]*>", head, re.S)
    if not m:
        return None
    tag = m.group(0)
    attr = lambda name: (re.search(r'\s%s\s*=\s*["\']([^"\']*)["\']' % name, tag) or [None, None])[1]
    w, h = _svg_length(attr("width")), _svg_length(attr("height"))
    if w and h:
        return round(w), round(h)
    box = attr("viewBox")
    if box:
        parts = [float(x) for x in re.split(r"[\s,]+", box.strip()) if x]
        if len(parts) == 4 and parts[2] > 0 and parts[3] > 0:
            return round(parts[2]), round(parts[3])
    return None


def image_size(path):
    """(width, height) as a browser shows the image, or None. PNG, JPEG, GIF, WebP, SVG; no packages."""
    data = path.read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", data[16:24])
    if data[:6] in (b"GIF87a", b"GIF89a"):
        return struct.unpack("<HH", data[6:10])
    if data[:2] == b"\xff\xd8":
        return _jpeg(data)
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        kind = data[12:16]
        if kind == b"VP8 ":
            w, h = struct.unpack("<HH", data[26:30])
            return w & 0x3FFF, h & 0x3FFF
        if kind == b"VP8L":
            b = int.from_bytes(data[21:25], "little")
            return (b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1
        if kind == b"VP8X":
            return int.from_bytes(data[24:27], "little") + 1, int.from_bytes(data[27:30], "little") + 1
        return None
    if path.suffix.lower() == ".svg":
        return _svg(data)
    return None


def repo_image(ref):
    """Repo-relative path of a /repo/... reference if it is an image file in the repo, else None."""
    rel = unquote(ref.split("#", 1)[0].split("?", 1)[0])
    target = (bank.REPO / rel).resolve()
    if bank.REPO in target.parents and target.suffix.lower() in serve.IMAGES and target.is_file():
        return rel
    return None


# ---------------------------------------------------------------- jobs ----

def job_name(name):
    """An exam name without the source note some tags carry ('... habib collection 13', '... debug it', '... bscs 02',
    '[See ...]* *[')."""
    return JOB_NOISE.sub("", name.rsplit("[", 1)[-1]).strip(" ,;-")


def exam_names(raw):
    """The exams one tag names: a tag can list two ('ICB Assistant Programmer 2017, HBFC & KB Assistant Programmer 2018'),
    and a tag that is not an exam (a practice set, a current-affairs prediction) names none."""
    return [n for n in (x.strip(" ,;-") for x in EXAM_SPLIT.split(job_name(raw))) if n and not NOT_EXAM.search(n)]


def _drop_initials(m):
    words = re.findall(r"[A-Za-z]+", m.group(1))
    short = m.group(2)
    return m.group(1) if "".join(w[0] for w in words[-len(short):]).upper() == short.upper() else m.group(0)


def job_key(name):
    """Names that differ only in case, spaces, punctuation, date separators, 'Ltd.'/'Limited'/'PLC', '&'/'and',
    'Bank'/'Banks', 'Tech.'/'Technical', an initials note like 'Assistant Programmer (AP)', 'ICB' spelled out or the
    short forms 'SO IT' (Combined Bank Senior Officer (IT)) and 'AME' (Assistant Maintenance Engineer) are one exam."""
    s = re.sub(r"((?:[A-Za-z]+[\s-]+)+)\(\s*([A-Za-z]{2,6})\s*\)", _drop_initials, name).casefold()
    for pat, short in KEY_ORGS:
        s = pat.sub(short, s)
    return "".join(KEY_WORDS.get(w, w) for w in re.findall(r"[^\W_]+", s))


def _untidy(name):
    """How many slips a spelling has: ';' or ':', '-' after ')' or before the year, dates written with '-' or '/', and a
    short form ('SO IT', 'AME') where the post can be spelled out."""
    return (len(re.findall(r"[;:]|\)-|\s-\s*\d{4}\b", name)) + len(re.findall(r"\b\d{1,2}[-/]\d{1,2}[-/]\d{2,4}\b", name))
            + sum(bool(pat.search(name)) for pat, _ in SHORT_FORMS)
            + (0 if re.search(r"\([^)]*\)", name) or not re.search(r"\b[A-Z]{2,4}\b \d", name) else 1))


# the bank's question folders, today's numbered ones and the names they had before (renamed on 2026-12-10)
BANK_PATHS = [":(glob)%s/**/*.md" % d for d in (
    "[0-9]*", "mcq", "mcq-answers", "written", "written-answers", "all-questions", "all-previous-year-answer",
    "all-previous-year-question", "practice mcq questions")]


def exams_added():
    """job_key -> unix time of the first commit that added a question tagged with that exam, read from the git history
    of the bank folders, under their old names too ({} when there is no history, e.g. a shallow checkout or a copy
    without .git)."""
    try:
        shallow = subprocess.run(["git", "rev-parse", "--is-shallow-repository"], cwd=HERE.parent,
                                 capture_output=True, text=True, check=True).stdout.strip() == "true"
        if shallow:
            return {}
        git = subprocess.Popen(
            ["git", "log", "--reverse", "--no-renames", "--unified=0", "-p", "--format=" + COMMIT_MARK + "%ct", "--"]
            + BANK_PATHS, cwd=HERE.parent, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, encoding="utf-8",
            errors="replace")
    except (OSError, subprocess.CalledProcessError):
        return {}
    added, when = {}, None
    with git:
        for line in git.stdout:
            if line.startswith(COMMIT_MARK):
                when = int(line[len(COMMIT_MARK):])
            elif when is not None and line.startswith("+") and "[" in line and not line.startswith("+++"):
                for tag in TAG_ANY.findall(line) + bank.bare_tags(line.rstrip("\n"))[1]:
                    for raw in bank.exam_names(tag):
                        for name in exam_names(raw):
                            added.setdefault(job_key(name), when)
    if git.returncode:
        return {}
    return added


ET = re.compile(r"\(ET\s*:\s*([^)]*)\)", re.I)
TAG_SPLIT = re.compile(r"\]\*?\s*,\s*\*?\[")
ET_SHORT = [(re.compile(r"\bDU\b"), "DU")]                       # "FBS, DU", "DU CSE"
EXAM_BODIES = ("BUET", "DU", "BIBM", "MIST", "AUST", "IBA", "KUET", "RUET", "BUTEX")    # stay themselves, also for their own jobs
ET_AT_END = re.compile(r"\((%s)\)\s*$" % "|".join(EXAM_BODIES))    # "... 21-08-2026 (BUET)"
OWN_EXAM = {"JOCL": "jamuna oil", "FRCB": "financial reporting council"}    # employers whose name is not spelled that way


def exam_takers():
    """job_key -> who took the exam, read from the "(ET: BUET)" notes of the question tags in every bank folder. The
    note "N/A" says nothing. When a tag of the exam names two takers, the one named most often wins."""
    seen = {}
    for path in sorted(bank.REPO.glob("[1-4]. *-*/*/*.md")):
        for line in path.read_text(encoding="utf-8-sig").split("\n"):
            for group in TAG_ANY.findall(line):
                for tag in TAG_SPLIT.split(group):
                    m = ET.search(tag)
                    et = m.group(1).strip() if m else ""
                    if et and et.upper() != "N/A":
                        for raw in bank.exam_names(tag):
                            for name in exam_names(raw):
                                n = seen.setdefault(job_key(name), {})
                                n[et] = n.get(et, 0) + 1
    return {k: max(n, key=lambda e: (n[e], e)) for k, n in seen.items()}


def exam_taker(name, noted=""):
    """The taker shown for an exam: a short name, 'self' when the employer takes it itself, '' when it is not known.
    BPSC, BCS and NTRCA exams are taken by the body their name says, whatever the note is."""
    if re.search(r"\bNTRCA\b", name):
        return "NTRCA"
    if re.search(r"\bBPSC\b|\bBCS\b", name):
        return "BPSC"
    m = ET_AT_END.search(name)
    et = noted or (m.group(1) if m else "")
    if not et:
        return ""
    if et in EXAM_BODIES:
        return et
    if re.search(r"(?<!\w)%s(?!\w)" % re.escape(et), re.sub(r"\([^)]*\)\s*$", "", name), re.I) or OWN_EXAM.get(et, "\0") in name.lower():
        return "self"
    return next((short for rx, short in ET_SHORT if rx.search(et)), et)


def build_jobs(questions, written, added=None, takers=None):
    """jobs.json: one row per exam, rows in first-seen order (MCQ bank order, then written order). Tags whose job_key
    match share a row, named by its tidiest spelling (then the most used one); the other spellings are kept in 'aka'
    so an old /job/<name> link still opens the row."""
    rows, used = {}, {}
    for kind, items in (("ids", questions), ("w", written)):
        for it in items:
            for raw in it["exams"]:
                for name in exam_names(raw):
                    row = rows.setdefault(job_key(name), {"ids": [], "w": [], "names": []})
                    if name not in row["names"]:
                        row["names"].append(name)
                    used[name] = used.get(name, 0) + 1
                    if it["id"] not in row[kind]:
                        row[kind].append(it["id"])
    out = []
    for row in rows.values():
        names = row.pop("names")
        name = min(names, key=lambda n: (_untidy(n), -used[n], names.index(n)))
        aka = [n for n in names if n != name]
        when = (added or {}).get(job_key(name))
        et = exam_taker(name, (takers or {}).get(job_key(name), ""))
        out.append({"name": name, **row, **({"aka": aka} if aka else {}), **({"added": when} if when else {}), **({"et": et} if et else {})})
    return out


# ---------------------------------------------------------------- counts ----

def mcq_topics(questions):
    """Topics and subtopics in bank order with per-source counts and first positions (see src/data/README.md)."""
    topics = {}
    for at, q in enumerate(questions):
        t = topics.setdefault(q["topic"], {"topic": q["topic"], "name": topic_name(q["topic"]),
                                           "general": q["topic"] in GENERAL, "subs": {}})
        s = t["subs"].setdefault(q["sub"], {"sub": q["sub"], "n": [0, 0], "g": [0, 0], "e": [0, 0], "at": [-1, -1]})
        k = SOURCES.index(q["source"])
        s["n"][k] += 1
        if q["answer"] is not None and len(q["options"]) > 1:
            s["g"][k] += 1
            if not q.get("conflict"):
                s["e"][k] += 1
        if s["at"][k] < 0:
            s["at"][k] = at
    return [dict(t, subs=list(t["subs"].values())) for t in topics.values()]


def written_topics(written):
    topics = {}
    for q in written:
        t = topics.setdefault(q["topic"], {"topic": q["topic"], "name": topic_name(q["topic"]),
                                           "general": q["topic"] in GENERAL, "n": 0, "subs": {}})
        t["n"] += 1
        t["subs"][q["sub"]] = t["subs"].get(q["sub"], 0) + 1
    return [dict(t, subs=[{"sub": s, "n": n} for s, n in t["subs"].items()]) for t in topics.values()]


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    questions = bank.load()
    written = bank.load_written()
    handnotes = notes.load_handnotes()
    suggestions = notes.load_suggestions()
    viva = notes.load_viva()
    exams = serve.saved_exams()
    used = []

    order, by_topic, explanations = [], {}, {}
    for q in questions:
        run = [q["topic"], q["source"]]
        if not order or order[-1] != run:
            order.append(run)
        q = dict(q)
        text = q.pop("explanation", "")
        if text:
            explanations.setdefault(q["topic"], {})[q["id"]] = text
            q["hasExpl"] = 1
        by_topic.setdefault(q["topic"], []).append(q)
    for topic, items in by_topic.items():
        used.append(dump("mcq/%s.json" % topic, items))
    for topic, texts in explanations.items():
        used.append(dump("explanations/%s.json" % topic, texts))

    w_topic, answers = {}, {}
    for w in written:
        w_topic.setdefault(w["topic"], []).append({k: v for k, v in w.items() if k != "answer"})
        answers.setdefault(w["topic"], {})[w["id"]] = w["answer"]
    for topic, items in w_topic.items():
        used.append(dump("written/%s.json" % topic, items))
    for topic, texts in answers.items():
        used.append(dump("answers/%s.json" % topic, texts))

    names = list(dict.fromkeys([q["topic"] for q in questions] + [w["topic"] for w in written]))
    at = {t: i for i, t in enumerate(names)}
    dump("ids.json", {"topics": names,
                      "mcq": [[q["id"], at[q["topic"]], SOURCES.index(q["source"])] for q in questions],
                      "written": [[w["id"], at[w["topic"]]] for w in written]})
    dump("search.json", {"mcq": [[q["id"], q["topic"], q["source"], search_text(q["q"] + " " + " ".join(q["options"]))]
                                 for q in questions],
                         "written": [[w["id"], w["topic"], search_text(w["q"])] for w in written]})
    dump("jobs.json", build_jobs(questions, written, exams_added(), exam_takers()))
    pool = {}
    for q in questions:
        if q["answer"] is not None and len(q["options"]) > 1:
            pair = pool.setdefault(q["topic"], {}).setdefault(q["sub"], [[], []])
            pair[SOURCES.index(q["source"])].append(q["id"])
    dump("pool.json", pool)
    dump("exams.json", exams)

    for g in handnotes:
        for d in g["docs"]:
            used.append(dump("handnotes/%s.json" % d["id"], dict(d, group=g["id"])))
    for j in suggestions:
        used.append(dump("suggestions/%s.json" % j["id"], j))
    for v in viva["items"]:
        used.append(dump("viva/%s.json" % v["id"], v))

    index = {
        "sources": SOURCES,
        "mcq": {"count": len(questions), "order": order, "topics": mcq_topics(questions)},
        "written": {"count": len(written), "repeat": sum(w["asked"] > 1 for w in written),
                    "topics": written_topics(written)},
        "exams": exams,
        "handnotes": [dict({k: v for k, v in g.items() if k != "docs"},
                           docs=[{"id": d["id"], "topic": d["topic"], "title": d["title"]} for d in g["docs"]])
                      for g in handnotes],
        "suggestions": [{"id": j["id"], "title": j["title"], "docCount": len(j["docs"]), "imageCount": len(j["images"])}
                        for j in suggestions],
        "viva": {"intro": viva["intro"], "items": [{"id": v["id"], "title": v["title"]} for v in viva["items"]]},
    }
    used.append(dump("index.json", index))

    sizes, missing = {}, []
    for ref in sorted(set(REPO_REF.findall("\n".join(used)))):
        rel = repo_image(ref)
        if rel is None or rel in sizes:
            continue
        size = image_size(bank.REPO / rel)
        if size:
            sizes[rel] = [int(size[0]), int(size[1])]
        else:
            missing.append(rel)
    dump("images.json", sizes)
    if (HERE / "info-panel.md").is_file():
        shutil.copy2(HERE / "info-panel.md", OUT / "info-panel.md")

    total = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file())
    print("%d MCQ (%d topics), %d written, %d hand-note, %d suggestion, %d viva, %d image sizes%s, %.1f MB -> %s" %
          (len(questions), len(by_topic), len(written), sum(len(g["docs"]) for g in handnotes), sum(len(j["docs"]) for j in suggestions),
           len(viva["items"]), len(sizes), (", %d without size: %s" % (len(missing), ", ".join(missing))) if missing else "",
           total / 1e6, OUT))


if __name__ == "__main__":
    main()
