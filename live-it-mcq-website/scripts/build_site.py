#!/usr/bin/env python3
"""Build the online (GitHub Pages) copy of the EXAM site.

    python live-it-mcq-website/scripts/build_site.py [out_dir]      (default: _site)

There is no server online, so everything serve.py answers at run time is written out as files here:
  data/bank.json            MCQ questions, no explanations  (was GET /api/bank)
  data/explanations/<topic>.json  MCQ explanations by topic, loaded when one is opened
  data/written.json         written questions, no answers  (was GET /api/written)
  data/answers/<topic>.json written model answers by topic (was GET /api/written/<id>)
  data/exams.json           hand-reviewed saved exams      (was part of GET /api/state)
  data/handnotes.json       hand-note/ study notes, grouped (was GET /api/handnotes)
  data/suggestions.json     Suggestion/ job suggestion packs (was GET /api/suggestions)
  data/viva.json            viva-experience/ write-ups      (was GET /api/viva)
  repo/<path>               the question images             (was GET /repo/<path>)
Progress is kept in the browser (and in Firebase after Google sign-in), see app.js and cloud.js.
"""
import json, re, shutil, sys
from pathlib import Path
from urllib.parse import unquote

HERE = Path(__file__).resolve().parent.parent          # live-it-mcq-website/
sys.path.insert(0, str(HERE))
import bank, notes, serve  # noqa: E402

OUT = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()
FILES = ["app.js", "app.css", "cloud.js", "firebase-config.js", "info-panel.md"]


def dump(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    relative = text.replace("](/repo/", "](repo/").replace('"/repo/', '"repo/')  # site lives under /<repo-name>/
    path.write_text(relative, encoding="utf-8")
    return text


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    questions = bank.load()
    written = bank.load_written()
    explanations, slim = {}, []
    for q in questions:                  # explanations are 3/4 of the bank: load them per topic, when opened
        q = dict(q)
        text = q.pop("explanation", "")
        if text:
            explanations.setdefault(q["topic"], {})[q["id"]] = text
            q["hasExpl"] = 1
        slim.append(q)
    used = dump(OUT / "data" / "bank.json", slim)
    for topic, texts in explanations.items():
        used += dump(OUT / "data" / "explanations" / (topic + ".json"), texts)
    used += dump(OUT / "data" / "written.json", [{k: v for k, v in w.items() if k != "answer"} for w in written])
    topics = {}
    for w in written:
        topics.setdefault(w["topic"], {})[w["id"]] = w["answer"]
    for topic, answers in topics.items():
        used += dump(OUT / "data" / "answers" / (topic + ".json"), answers)
    dump(OUT / "data" / "exams.json", serve.saved_exams())
    handnotes = notes.load_handnotes()
    suggestions = notes.load_suggestions()
    viva = notes.load_viva()
    used += dump(OUT / "data" / "handnotes.json", handnotes)
    used += dump(OUT / "data" / "suggestions.json", suggestions)
    used += dump(OUT / "data" / "viva.json", viva)

    images = 0
    for src in sorted(set(re.findall(r"/repo/([^\"'()\s]+)", used))):
        rel = unquote(src)
        target = (bank.REPO / rel).resolve()
        if bank.REPO in target.parents and target.suffix.lower() in serve.IMAGES and target.is_file():
            dest = OUT / "repo" / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(target, dest)
            images += 1

    for name in FILES:
        if (HERE / name).is_file():
            shutil.copy2(HERE / name, OUT / name)
    shutil.copytree(HERE / "vendor", OUT / "vendor")
    html = (HERE / "index.html").read_text(encoding="utf-8")
    html = html.replace('<script src="app.js"></script>',
                        '<script>window.STATIC_SITE = true;</script>\n'
                        '<script src="firebase-config.js"></script>\n'
                        '<script src="app.js"></script>\n'
                        '<script type="module" src="cloud.js"></script>')
    (OUT / "index.html").write_text(html, encoding="utf-8")
    (OUT / ".nojekyll").write_text("")
    note_docs = sum(len(g["docs"]) for g in handnotes)
    sugg_docs = sum(len(j["docs"]) for j in suggestions)
    print("%d MCQ, %d written, %d hand-note, %d suggestion, %d viva, %d images -> %s" %
          (len(questions), len(written), note_docs, sugg_docs, len(viva["items"]), images, OUT))


if __name__ == "__main__":
    main()
