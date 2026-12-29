"""Reads the read-only reference material of this repo: hand-note, Suggestion, viva-experience.

These are whole Markdown documents (not question/answer pairs like bank.py / the written-answer
files), so they are kept here as a separate, much simpler loader. Run `python notes.py` to print
how many documents of each kind were read.
"""
import hashlib
import re
from pathlib import Path
from urllib.parse import quote

from bank import REPO, fix_images

ASSET = re.compile(r"(?<!!)\[([^\]]*)\]\(\s*<?([^)>]+?)>?\s*\)")   # plain [text](path) link, not an image
CODE = re.compile(r"(^```.*?^```[^\n]*$|^~~~.*?^~~~[^\n]*$|`+[^`\n]*?`+)", re.M | re.S)   # fenced block or inline code
ASSET_EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".pdf"}


def doc_id(*parts):
    return hashlib.sha1("|".join(parts).encode("utf-8")).hexdigest()[:12]


def fix_asset_links(text, folder):
    """Like bank.fix_images, but for plain (non-image) links to a local file, e.g. a scanned page."""
    def repl(m):
        src = m.group(2)
        if re.match(r"^(https?:|#|mailto:)", src):
            return m.group(0)
        path = (folder / src).resolve()
        try:
            rel = path.relative_to(REPO).as_posix()
        except ValueError:
            return m.group(1)
        return "[%s](/repo/%s)" % (m.group(1), quote(rel))
    parts = CODE.split(text)
    return "".join(part if i % 2 else ASSET.sub(repl, part) for i, part in enumerate(parts))


def title_of(text, fallback):
    for line in text.split("\n"):
        line = line.strip()
        if line.startswith("#"):
            return line.lstrip("#").strip() or fallback
    return fallback


def prettify(name):
    return re.sub(r"\s+", " ", name.replace("-", " ").replace("_", " ")).strip().title()


def read_doc(path):
    return fix_asset_links(fix_images(path.read_text(encoding="utf-8-sig"), path.parent), path.parent)


# ---------------------------------------------------------------- hand-note ----

HAND_NOTE = REPO / "hand-note"


def load_handnotes():
    """Hand-written study notes. Grouped: per-topic notes, the Petrobangla short-note set, focus writing."""
    groups = []

    topic_docs = []
    for path in sorted(HAND_NOTE.glob("*.md")):
        text = read_doc(path)
        topic_docs.append({"id": doc_id("hn", "topic", path.stem), "topic": path.stem,
                            "title": title_of(text, path.stem), "body": text})
    if topic_docs:
        groups.append({"id": "topic", "title": "Topic hand notes", "docs": topic_docs})

    petro_dir = HAND_NOTE / "Petrobangla-short-suggestion-hand-note"
    if petro_dir.is_dir():
        intro_path = petro_dir / "README.md"
        intro = read_doc(intro_path) if intro_path.is_file() else ""
        petro_docs = []
        for path in sorted(petro_dir.glob("*.md")):
            if path.name == "README.md":
                continue
            text = read_doc(path)
            petro_docs.append({"id": doc_id("hn", "petro", path.stem), "topic": path.stem,
                                "title": title_of(text, prettify(path.stem)), "body": text})
        if petro_docs:
            groups.append({"id": "petrobangla", "title": "Petrobangla short hand notes",
                            "intro": intro, "docs": petro_docs})

    focus_dir = HAND_NOTE / "recent-focus-writing"
    if focus_dir.is_dir():
        focus_docs = []
        for path in sorted(focus_dir.glob("*.md")):
            text = read_doc(path)
            focus_docs.append({"id": doc_id("hn", "focus", path.stem), "topic": path.stem,
                                "title": title_of(text, prettify(path.stem)), "body": text})
        if focus_docs:
            groups.append({"id": "focus", "title": "Recent focus writing", "docs": focus_docs})

    return groups


# ---------------------------------------------------------------- Suggestion ----

SUGGESTION = REPO / "Suggestion"


def load_suggestions():
    """Job-specific suggestion packs: one folder per job, with 1+ md files and sometimes scan images."""
    jobs = []
    for job_dir in sorted(p for p in SUGGESTION.iterdir() if p.is_dir()):
        docs = []
        for path in sorted(job_dir.glob("*.md")):
            text = read_doc(path)
            docs.append({"id": doc_id("sg", job_dir.name, path.stem), "title": title_of(text, prettify(path.stem)),
                         "body": text})
        images = []
        for path in sorted(job_dir.glob("*")):
            if path.suffix.lower() in ASSET_EXT and path.suffix.lower() != ".pdf":
                images.append("/repo/" + quote(path.relative_to(REPO).as_posix()))
        if docs or images:
            jobs.append({"id": doc_id("sg", "job", job_dir.name), "title": job_dir.name, "docs": docs, "images": images})
    return jobs


# ---------------------------------------------------------------- viva-experience ----

VIVA = REPO / "viva-experience"


def load_viva():
    """One short write-up per interview. README.md (if present) is the section's intro blurb."""
    intro_path = VIVA / "README.md"
    intro = read_doc(intro_path) if intro_path.is_file() else ""
    items = []
    for path in sorted(VIVA.glob("*.md")):
        if path.name == "README.md":
            continue
        text = read_doc(path)
        items.append({"id": doc_id("vv", path.stem), "title": title_of(text, prettify(path.stem)), "body": text})
    return {"intro": intro, "items": items}


if __name__ == "__main__":
    hn = load_handnotes()
    print("hand-note groups:", len(hn), "docs:", sum(len(g["docs"]) for g in hn))
    sg = load_suggestions()
    print("suggestion jobs:", len(sg), "docs:", sum(len(j["docs"]) for j in sg), "images:", sum(len(j["images"]) for j in sg))
    vv = load_viva()
    print("viva write-ups:", len(vv["items"]))
