# -*- coding: utf-8 -*-
import difflib, io, os, re, sys, unicodedata
NUM = re.compile(r"^(\d+)\.\s")
CNT = re.compile(r"\s*\(\d+\)$")
TAG = re.compile(r"\*\[(.+?)\]\*")
START, END = "<!-- TOC START -->", "<!-- TOC END -->"
PY, PR = "Previous Year Questions", "Practice Questions"

# ---- exam date from a tag part: (year, month, day); 0 = unknown ----
MON={m:i+1 for i,m in enumerate("jan feb mar apr may jun jul aug sep oct nov dec".split())}
CLEAN=[r"compact it\s*[\w]+",r"nipu bhai mcq\s*\d+",r"bitbox it book\s*\d+",r"book\s*\d+",r"Post:\s*\d+",r"Total:[^\]]*",r"MCQ:\s*\d+",r"Written:\s*\d+",r"bscs\s*\d+",r"page\s*\d+",r"q\d+"]
def Y(y):
    y=int(y); return y if 1990<=y<=2035 else None
def part_date(p):
    s=p
    for c in CLEAN: s=re.sub(c," ",s,flags=re.I)
    best=None
    for m in re.finditer(r"(?<!\d)(\d{1,2})[./-](\d{1,2})[./-](\d{4})(?!\d)",s):
        d,mo,y=int(m.group(1)),int(m.group(2)),Y(m.group(3))
        if y and 1<=mo<=12 and 1<=d<=31: return (y,mo,d)
    for m in re.finditer(r"(?<!\d)(\d{4})[./-](\d{1,2})[./-](\d{1,2})(?!\d)",s):
        y,mo,d=Y(m.group(1)),int(m.group(2)),int(m.group(3))
        if y and 1<=mo<=12 and 1<=d<=31: return (y,mo,d)
    for m in re.finditer(r"(?<!\d)(\d{1,2})(?:st|nd|rd|th)?[\s-]+([A-Za-z]{3,9})[,.]?[\s-]+(\d{4})(?!\d)",s):
        mo=MON.get(m.group(2)[:3].lower()); y=Y(m.group(3))
        if mo and y: return (y,mo,int(m.group(1)))
    for m in re.finditer(r"([A-Za-z]{3,9})[\s-]+(\d{1,2})(?:st|nd|rd|th)?,?[\s-]+(\d{4})(?!\d)",s):
        mo=MON.get(m.group(1)[:3].lower()); y=Y(m.group(3))
        if mo and y and 1<=int(m.group(2))<=31: return (y,mo,int(m.group(2)))
    for m in re.finditer(r"([A-Za-z]{3,9})[,.]?[\s-]+(\d{4})(?!\d)",s):
        mo=MON.get(m.group(1)[:3].lower()); y=Y(m.group(2))
        if mo and y and m.group(1).lower()[:3] in MON and m.group(1).lower() in ("jan","feb","mar","apr","may","jun","jul","aug","sep","sept","oct","nov","dec","january","february","march","april","june","july","august","september","october","november","december"):
            return (y,mo,0)
    for m in re.finditer(r"(?<![\d.])(\d{1,2})[./-](\d{1,2})[./-](\d{2})(?![\d.])",s):
        d_,mo,y=int(m.group(1)),int(m.group(2)),2000+int(m.group(3))
        if 1<=mo<=12 and 1<=d_<=31: return (y,mo,d_)
    ys=[Y(m.group(1)) for m in re.finditer(r"(?<!\d)(\d{4})(?!\d)",s)]
    ys=[y for y in ys if y]
    if ys: return (max(ys),0,0)
    m=re.search(r"(?<![\d.])(\d{2})-(\d{2})(?!\d)",s)  # nothing
    return None

REF = {}   # answer files: question text -> date taken from the question-only file

def qkey(line):
    t = NUM.sub("", line, count=1)
    t = re.sub(r"\*\[.*", "", t)
    return re.sub(r"[\W_]", "", t)[:60]

def qdate(block):
    """Sort key. Question files: (date, 0). Answer files: the date and position the
    same question has in the question-only file, so both files keep one order."""
    if not REF:
        return (_qdate(block), 0)
    full = re.sub(r"[\W_]", "", NUM.sub("", block[0], count=1))
    same = REF.get(("full", full))    # duplicates are taken in file order
    ref = (same.pop(0) if len(same) > 1 else same[0]) if same else REF.get(("title", qkey(block[0])))
    if not ref:   # wording differs between the two files: take the closest question line
        best = max(REF["lines"], key=lambda e: difflib.SequenceMatcher(None, e[0][:200], full[:200]).ratio())
        if difflib.SequenceMatcher(None, best[0][:200], full[:200]).ratio() >= 0.4: ref = best[1]
    if ref:
        return (ref[0], -ref[1])
    return (_qdate(block), -10 ** 9)

def _qdate(block):
    """Most recent exam date among the previous-year parts of the block's tag."""
    for l in block:
        m = TAG.search(l)
        if m:
            ds = [part_date(p) for t in TAG.findall(l) for p in t.split("], [")
                  if not p.strip().startswith("nipu bhai mcq")]
            ds = [x for x in ds if x]
            return max(ds) if ds else (0, 0, 0)
    # no *[tag]*: some written questions carry a plain [source] on the first line
    ds = [part_date(x) for x in re.findall(r"\[([^\[\]]+)\]", block[0])]
    ds = [x for x in ds if x]
    return max(ds) if ds else (0, 0, 0)
STATS = {}

def slug(t):
    o = []
    for ch in t.strip().lower():
        if ch == " ": o.append("-")
        elif ch in "-_": o.append(ch)
        elif unicodedata.category(ch)[0] in ("L", "N", "M"): o.append(ch)
    return "".join(o)

def is_practice(qline):
    tags = TAG.findall(qline)
    if not tags: return None
    parts = [p for t in tags for p in t.split("], [")]
    return all(p.strip().startswith("nipu bhai mcq") for p in parts)

def parse(lines):
    """-> list of ## sections: [name, pre, subs] ; subs: list of [name, body] or None-leaf"""
    secs, fence = [], False
    cur2 = cur3 = None
    for l in lines:
        if l.lstrip().startswith("```"):
            fence = not fence
        if not fence and l.startswith("## "):
            cur2 = {"name": CNT.sub("", l[3:].strip()), "body": [], "subs": []}; cur3 = None
            secs.append(cur2); continue
        if not fence and l.startswith("### ") and cur2 is not None:
            cur3 = {"name": CNT.sub("", l[4:].strip()), "body": []}
            cur2["subs"].append(cur3); continue
        if cur2 is None: continue
        (cur3 or cur2)["body"].append(l)
    return secs

def strip_old_split(body):
    # idempotency: remove previously inserted group headings (#### or ### at leaf level handled by caller)
    return body

def blocks(body):
    pre, bl, fence = [], [], False
    for l in body:
        if l.lstrip().startswith("```"):
            fence = not fence
            (bl[-1] if bl else pre).append(l); continue
        if not fence and NUM.match(l):
            bl.append([l]); continue
        (bl[-1] if bl else pre).append(l)
    return pre, bl

def trim(ls):
    ls = list(ls)
    while ls and ls[-1].strip() == "": ls.pop()
    while ls and ls[0].strip() == "": ls.pop(0)
    return ls

def renum(b, n):
    return [NUM.sub("%d. " % n, b[0], count=1)] + b[1:]

def leaf(body, level, fname, where):
    pre, bl = blocks(body)
    py, pr = [], []
    for b in bl:
        p = None
        for l in b:
            if TAG.search(l): p = is_practice(l); break
        if p is None:
            STATS.setdefault("untagged", []).append((fname, where, b[0][:80]))
        (pr if p else py).append(b)
    # previous-year questions: most recent exam first; same date keeps its order;
    # undated questions go last
    py = sorted(py, key=qdate, reverse=True)
    out = trim(pre)
    if out: out.append("")
    groups = []
    for name, g in ((PY, py), (PR, pr)):
        if not g: continue
        out.append("%s %s (%d)" % ("#" * level, name, len(g))); out.append("")
        groups.append((name, len(g)))
        for i, b in enumerate(g, 1):
            out.extend(trim(renum(b, i))); out.append("")
    STATS["py"] = STATS.get("py", 0) + len(py); STATS["pr"] = STATS.get("pr", 0) + len(pr)
    return out, groups, len(bl)

class Slugger:
    def __init__(self): self.seen = {}
    def __call__(self, text):
        base = slug(text); s = base
        while s in self.seen:
            self.seen[base] += 1; s = "%s-%d" % (base, self.seen[base])
        self.seen[s] = 0
        if base not in self.seen: self.seen[base] = 0
        return s

def process(path):
    txt = io.open(path, encoding="utf-8").read()
    lines = txt.split("\n")
    if lines and lines[0].strip() == START:
        e = lines.index(END) + 1
        while e < len(lines) and lines[e].strip() in ("", "---"): e += 1
        lines = lines[e:]
    # idempotency: drop old group headings
    lines = [l for l in lines if not re.match(r"^#{3,4} (%s|%s) \(\d+\)$" % (PY, PR), l)]
    secs = parse(lines)
    fname = os.path.basename(path)
    body_out, toc_items = [], []   # toc_items: (level, text)
    total = 0
    def cnt(body):
        return blocks(body)[1].__len__()
    for s in secs:
        s["subs"].sort(key=lambda t: -cnt(t["body"]))
        s["n"] = cnt(s["body"]) + sum(cnt(t["body"]) for t in s["subs"])
    secs.sort(key=lambda s: -s["n"])
    for s in secs:
        if s["subs"]:
            pre = trim(s["body"])
            subs_out, n2 = [], 0
            subitems = []
            for t in s["subs"]:
                o, groups, n = leaf(t["body"], 4, fname, s["name"] + " / " + t["name"])
                n2 += n
                subitems.append((t["name"], n, o, groups))
            preitems = []
            if any(NUM.match(l) for l in pre):
                o, groups, n = leaf(s["body"], 3, fname, s["name"] + " / (before theories)")
                n2 += n; pre = o; preitems = groups
                STATS.setdefault("prequestions", []).append((fname, s["name"], n))
            head = "%s (%d)" % (s["name"], n2)
            body_out.append("## " + head); toc_items.append((0, head))
            for gname, gn in preitems: toc_items.append((1, "%s (%d)" % (gname, gn)))
            if pre: body_out.append(""); body_out.extend(pre)
            body_out.append("")
            for name, n, o, groups in subitems:
                h3 = "%s (%d)" % (name, n)
                body_out.append("### " + h3); body_out.append(""); toc_items.append((1, h3))
                for gname, gn in groups: toc_items.append((2, "%s (%d)" % (gname, gn)))
                body_out.extend(o)
            total += n2
        else:
            o, groups, n = leaf(s["body"], 3, fname, s["name"])
            head = "%s (%d)" % (s["name"], n)
            body_out.append("## " + head); body_out.append(""); toc_items.append((0, head))
            for gname, gn in groups: toc_items.append((1, "%s (%d)" % (gname, gn)))
            body_out.extend(o)
            total += n
    sl = Slugger()
    toc = [START, "**Table of Contents** — %d subtopics · %d questions" % (len(secs), total), ""]
    for lvl, text in toc_items:
        toc.append("%s- [%s](#%s)" % ("  " * lvl, text, sl(text)))
    toc += ["", END, "", "---", ""]
    out = "\n".join(toc + body_out)
    out = re.sub(r"\n{3,}", "\n\n", out).rstrip("\n") + "\n"
    io.open(path, "w", encoding="utf-8").write(out)
    return total

if __name__ == "__main__":
    PAIR = {"mcq-answers": "all-previous-year-question/mcq",
            "written-answers": "all-previous-year-question/written"}
    for d in sys.argv[1:]:
        for fn in sorted(os.listdir(d)):
            if fn.endswith(".md"):
                REF.clear()
                q = PAIR.get(os.path.basename(os.path.normpath(d)))
                if q and os.path.exists(os.path.join(q, fn)):
                    seen = {}
                    qb = blocks(io.open(os.path.join(q, fn), encoding="utf-8").read().split("\n"))[1]
                    for i, b in enumerate(qb):
                        full = re.sub(r"[\W_]", "", NUM.sub("", b[0], count=1))
                        REF.setdefault(("full", full), []).append((_qdate(b), i))
                        REF.setdefault("lines", []).append((full, (_qdate(b), i)))
                        seen.setdefault(qkey(b[0]), []).append((_qdate(b), i))
                    for k, v in seen.items():       # title-only match only when unambiguous
                        if len(v) == 1: REF[("title", k)] = v[0]
                t = process(os.path.join(d, fn))
                print(d.split("/")[-1], fn, t)
    print("py", STATS.get("py"), "pr", STATS.get("pr"))
    for u in STATS.get("untagged", []): print("UNTAGGED", u)
    for u in STATS.get("prequestions", []): print("PRE", u)
