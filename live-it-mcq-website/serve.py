#!/usr/bin/env python3
"""Local Live MCQ style app.  Run:  python serve.py [port] [--legacy]   (Python 3, nothing to install)

The app is the one GitHub Pages serves, built into dist/ with `python3 scripts/build_next.py dist` (needs Node;
run it again after new questions are added). It opens at http://localhost:<port>/Govt-it-BD-question-bank-encyclopedia/
and keeps progress in tracker/ through the /api/ endpoints below. Without dist/ (or with --legacy) the old app in
legacy/ is served at http://localhost:<port>/ instead; it reads the questions from the Markdown at start-up.

  GET  /api/bank             MCQ questions, read from the repo's Markdown at start-up
  GET  /api/written          written questions without their answers
  GET  /api/written/<id>     one written model answer
  GET  /api/state            results, practice log, bookmarks, settings, flashcards
  GET  /api/handnotes        hand-note/ study notes, grouped
  GET  /api/suggestions      Suggestion/ job suggestion packs
  GET  /api/viva             viva-experience/ write-ups
  GET  /api/course-videos    the course video list from course-videos.local.json (gitignored; 404 when absent)
  POST /api/results          save an exam attempt   -> tracker/results/
  POST /api/practice         log practice answers   -> tracker/practice/<date>.json
  POST /api/written-grade    log written self-grades -> tracker/written/<date>.json
  POST /api/written-results  save a written exam     -> tracker/written-results/
  POST /api/drafts           save written drafts    -> tracker/written-drafts.json
  POST /api/bookmarks        save favourite ids     -> tracker/bookmarks.json
  POST /api/memo             reading-mode marks     -> tracker/memo.json
  POST /api/cards            flashcard schedule     -> tracker/cards.json
  POST /api/settings         save settings          -> tracker/settings.json
  POST /api/course           video course progress  -> tracker/course.json
  POST /api/delete-results   delete saved exams     -> removes them from tracker/results/ and written-results/,
                                                       and lists them in tracker/deleted.json
  GET  /repo/<path>          question images (the app: <base>/repo/<path>)
"""
import json, re, sys, threading, traceback, webbrowser
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

import bank
import notes

ROOT = Path(__file__).resolve().parent
LEGACY, DIST = ROOT / "legacy", ROOT / "dist"
APP_BASE = json.loads((ROOT / "app.json").read_text(encoding="utf-8"))["expo"]["experiments"]["baseUrl"].rstrip("/")
USE_DIST = (DIST / "index.html").is_file() and "--legacy" not in sys.argv
TRACK = ROOT / "tracker"
COURSE_VIDEOS = ROOT / "course-videos.local.json"
RESULTS, PRACTICE = TRACK / "results", TRACK / "practice"
WRITTEN, WRITTEN_RESULTS = TRACK / "written", TRACK / "written-results"
PUBLIC = {"index.html", "app.js", "app.css", "info-panel.md"}
IMAGES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}
LOCK = threading.Lock()
MAX_CARDS = 20000             # flashcards kept, the same limit as MAX_CARDS in src/lib/flashcards.ts
MAX_BODY = 25 * 1024 * 1024   # bytes of one POST body; the biggest real one (all written drafts) is far smaller
BANK = WRITTEN_LIST = HANDNOTES = SUGGESTIONS = VIVA = b""
ANSWERS = {}


def read_json(path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return default


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(path)


def old_attempt(result):
    """Attempts saved by the earlier EXAM app keep only ids: add the question text."""
    if all("q" in a for a in result.get("answers", [])):
        return result
    exam = read_json(ROOT / "exams" / (str(result.get("exam_id")) + ".json"), {})
    questions = {q["id"]: q for q in exam.get("questions", [])}
    for a in result.get("answers", []):
        q = questions.get(a.get("id"))
        if q:
            a.update(q=q["text"], options=q["options"], topic=q["topic"],
                     id=bank.question_id(q["topic"], q["text"], q["options"]))
    return result


def saved_exams():
    """Hand reviewed exams in exams/ (built by scripts/build_exam.py)."""
    out = []
    for exam in read_json(ROOT / "exams" / "index.json", []):
        full = read_json(ROOT / "exams" / (exam["id"] + ".json"), {})
        out.append({"id": exam["id"], "title": exam["title"], "minutes": exam["duration_min"],
                    "ids": [bank.question_id(q["topic"], q["text"], q["options"]) for q in full.get("questions", [])]})
    return out


def is_obj(x):
    return isinstance(x, dict)


def list_of(kind):
    return lambda x: isinstance(x, list) and all(isinstance(v, kind) for v in x)


def scalars(x):
    return is_obj(x) and all(v is None or isinstance(v, (str, int, float, bool)) for v in x.values())


def card_state(v):
    """A flashcard schedule: [box, due day, reviewed at (unix minutes)], whole numbers in range."""
    return (isinstance(v, list) and len(v) == 3 and all(type(n) is int for n in v)
            and -1 <= v[0] <= 6 and 0 <= v[1] < 10 ** 7 and 0 <= v[2] < 10 ** 10)


def cards(x):
    return (is_obj(x) and len(x) <= MAX_CARDS
            and all(re.fullmatch(r"[0-9a-f]{12}", k) and card_state(v) for k, v in x.items()))


BODY_SHAPE = {   # what each POST endpoint accepts; anything else is refused before it touches tracker/
    "/api/results": is_obj,
    "/api/written-results": is_obj,
    "/api/written-grade": list_of(dict),
    "/api/practice": list_of(dict),
    "/api/drafts": lambda x: is_obj(x) and all(isinstance(v, str) for v in x.values()),
    "/api/bookmarks": list_of(str),
    "/api/settings": scalars,
    "/api/course": lambda x: is_obj(x) and all(isinstance(v, dict) for v in x.values()),
    "/api/memo": is_obj,
    "/api/cards": cards,
    "/api/delete-results": lambda x: is_obj(x) and list_of(str)(x.get("files")),
}


def state():
    results = []
    for p in sorted(RESULTS.glob("*.json")):
        data = read_json(p, None)
        if data:
            data["file"] = p.name
            results.append(old_attempt(data))
    practice = []
    for p in sorted(PRACTICE.glob("*.json")):
        practice += read_json(p, [])
    written = []
    for p in sorted(WRITTEN.glob("*.json")):
        written += read_json(p, [])
    written_results = []
    for p in sorted(WRITTEN_RESULTS.glob("*.json")):
        data = read_json(p, None)
        if data:
            data["file"] = p.name
            written_results.append(data)
    return {"exams": saved_exams(), "results": results,
            "written": written, "writtenResults": written_results,
            "drafts": read_json(TRACK / "written-drafts.json", {}), "practice": practice,
            "bookmarks": read_json(TRACK / "bookmarks.json", []),
            "settings": read_json(TRACK / "settings.json", {}),
            "course": read_json(TRACK / "course.json", {}),
            "deleted": read_json(TRACK / "deleted.json", []),
            "memo": read_json(TRACK / "memo.json", {}),
            "cards": read_json(TRACK / "cards.json", {})}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(LEGACY), **k)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def local(self):
        """Refuse requests that reach this PC under another site's name."""
        host = self.headers.get("Host", "").rsplit(":", 1)[0]
        origin = self.headers.get("Origin")
        if origin is not None and urlsplit(origin).hostname not in ("localhost", "127.0.0.1"):
            return False
        return host in ("localhost", "127.0.0.1")

    def send_bytes(self, body, kind):
        self.send_response(200)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def send_obj(self, obj):
        self.send_bytes(json.dumps(obj, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8")

    def do_GET(self):
        if not self.local():
            return self.send_error(403)
        path = unquote(self.path.split("?")[0])
        if path == "/api/bank":
            return self.send_bytes(BANK, "application/json; charset=utf-8")
        if path == "/api/written":
            return self.send_bytes(WRITTEN_LIST, "application/json; charset=utf-8")
        if path.startswith("/api/written/"):
            answer = ANSWERS.get(path[13:])
            return self.send_obj({"answer": answer}) if answer is not None else self.send_error(404)
        if path == "/api/state":
            return self.send_obj(state())
        if path == "/api/handnotes":
            return self.send_bytes(HANDNOTES, "application/json; charset=utf-8")
        if path == "/api/suggestions":
            return self.send_bytes(SUGGESTIONS, "application/json; charset=utf-8")
        if path == "/api/viva":
            return self.send_bytes(VIVA, "application/json; charset=utf-8")
        if path == "/api/course-videos":
            videos = read_json(COURSE_VIDEOS, None) if COURSE_VIDEOS.is_file() else None
            return self.send_obj(videos) if isinstance(videos, dict) else self.send_error(404)
        if USE_DIST and path.startswith(APP_BASE + "/repo/"):
            path = path[len(APP_BASE):]
        if path.startswith("/repo/"):
            return self.send_file(bank.REPO, path[6:], IMAGES)
        if USE_DIST:
            return self.app(path)
        name = path.lstrip("/") or "index.html"
        if name == "info-panel.md":
            return self.send_file(ROOT, name)
        if name in PUBLIC or (name.startswith("vendor/") and ".." not in name):
            self.path = "/" + name
            return super().do_GET()
        self.send_error(404)

    def send_file(self, root, rel, kinds=None):
        target = (root / rel).resolve()
        if root not in target.parents or (kinds and target.suffix.lower() not in kinds) or not target.is_file():
            return self.send_error(404)
        return self.send_bytes(target.read_bytes(), self.guess_type(str(target)))

    def app(self, path):
        """The built app: its files, and its index.html for every other path under the base (its routes)."""
        if path in ("/", APP_BASE):
            self.send_response(302)
            self.send_header("Location", APP_BASE + "/")
            self.end_headers()
            return None
        if not path.startswith(APP_BASE + "/"):
            return self.send_error(404)
        rel = path[len(APP_BASE) + 1:]
        target = (DIST / rel).resolve()
        if rel and DIST in target.parents and target.is_file():
            return self.send_file(DIST, rel)
        if rel.split("/", 1)[0] in ("data", "_expo", "assets", "repo"):
            return self.send_error(404)
        return self.send_file(DIST, "index.html")

    def do_HEAD(self):
        self.send_error(405)

    def refuse(self, code, text):
        """An error with a fixed text only; the request body is not read, so the connection is closed."""
        self.close_connection = True
        return self.send_error(code, text)

    def do_POST(self):
        if not self.local() or not self.headers.get("Content-Type", "").startswith("application/json"):
            return self.refuse(403, "Forbidden")
        shape = BODY_SHAPE.get(self.path)
        if shape is None:
            return self.refuse(404, "Not found")
        size = self.headers.get("Content-Length", "")
        if not size.isdigit():
            return self.refuse(411, "Length required")
        if int(size) > MAX_BODY:
            return self.refuse(413, "Request too large")
        try:
            data = json.loads(self.rfile.read(int(size)).decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            return self.refuse(400, "Bad request")
        if not shape(data):
            return self.refuse(400, "Bad request")
        try:
            with LOCK:
                if self.path == "/api/results":
                    exam = re.sub(r"[^A-Za-z0-9_-]", "", str(data["exam_id"]))[:60] or "exam"
                    name = "%s_%s.json" % (exam, datetime.now().strftime("%Y-%m-%dT%H%M%S%f"))
                    write_json(RESULTS / name, data)
                    return self.send_obj({"saved": name})
                if self.path == "/api/written-results":
                    name = "written_%s.json" % datetime.now().strftime("%Y-%m-%dT%H%M%S%f")
                    write_json(WRITTEN_RESULTS / name, data)
                    return self.send_obj({"saved": name})
                if self.path == "/api/written-grade":
                    path = WRITTEN / (datetime.now().strftime("%Y-%m-%d") + ".json")
                    write_json(path, read_json(path, []) + list(data))
                elif self.path == "/api/drafts":
                    write_json(TRACK / "written-drafts.json", dict(data))
                elif self.path == "/api/practice":
                    path = PRACTICE / (datetime.now().strftime("%Y-%m-%d") + ".json")
                    write_json(path, read_json(path, []) + list(data))
                elif self.path == "/api/bookmarks":
                    write_json(TRACK / "bookmarks.json", list(data))
                elif self.path == "/api/settings":
                    write_json(TRACK / "settings.json", dict(data))
                elif self.path == "/api/course":
                    write_json(TRACK / "course.json", dict(data))
                elif self.path == "/api/memo":
                    write_json(TRACK / "memo.json", {k: v for k, v in dict(data).items()
                                                     if re.fullmatch(r"[0-9a-f]{12}", str(k)) and type(v) is int})
                elif self.path == "/api/cards":
                    write_json(TRACK / "cards.json", dict(data))
                elif self.path == "/api/delete-results":
                    files = [f for f in data["files"] if re.fullmatch(r"[A-Za-z0-9_.-]+\.json", str(f))]
                    for f in files:
                        for folder in (RESULTS, WRITTEN_RESULTS):
                            (folder / f).unlink(missing_ok=True)
                    gone = read_json(TRACK / "deleted.json", [])
                    write_json(TRACK / "deleted.json", gone + [f for f in files if f not in gone])
                else:
                    return self.send_error(404)
            self.send_obj({"ok": True})
        except Exception:
            traceback.print_exc(file=sys.stderr)
            self.send_error(400, "Bad request")

    def log_message(self, fmt, *args):
        pass


def main():
    global BANK, WRITTEN_LIST, ANSWERS, HANDNOTES, SUGGESTIONS, VIVA
    print("Reading questions from the repo ...")
    questions = bank.load()
    BANK = json.dumps(questions, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    written = bank.load_written()
    ANSWERS = {w["id"]: w["answer"] for w in written}
    WRITTEN_LIST = json.dumps([{k: v for k, v in w.items() if k != "answer"} for w in written],
                              ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    HANDNOTES = json.dumps(notes.load_handnotes(), ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    SUGGESTIONS = json.dumps(notes.load_suggestions(), ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    VIVA = json.dumps(notes.load_viva(), ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    port = next((int(a) for a in sys.argv[1:] if a.isdigit()), 8000)
    for p in range(port, port + 10):
        try:
            if sys.platform == "win32":
                ThreadingHTTPServer.allow_reuse_address = False
            server = ThreadingHTTPServer(("127.0.0.1", p), Handler)
            break
        except OSError:
            continue
    else:
        sys.exit("No free port between %d and %d." % (port, port + 9))
    url = "http://localhost:%d%s" % (server.server_address[1], APP_BASE + "/" if USE_DIST else "")
    print("%d MCQ and %d written questions loaded. Open %s   (Ctrl+C to stop)" % (len(questions), len(written), url))
    if "--no-browser" not in sys.argv:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")


if __name__ == "__main__":
    main()
