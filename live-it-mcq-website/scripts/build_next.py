#!/usr/bin/env python3
"""Build the site (the Expo app) into <site_dir>, the folder GitHub Pages publishes.

    python live-it-mcq-website/scripts/build_next.py _site

1. scripts/build_next_data.py writes the data into public/data, which the export copies to <site>/data/.
2. `expo export` writes the app into <site>.
3. Every question image the data references is copied from the repo to <site>/repo/<path>, and the KaTeX
   stylesheet's font URLs are pointed at the exported font files (fix_katex_fonts).
   Then the build fails if a class video id (Google Drive, or YouTube from before) is anywhere in the site: the ids are
   given at run time only to users with course access (src/features/course/access.ts).
4. GitHub Pages has no rewrites and serves one 404.html for the whole site, and the app uses real paths
   (/topic/...), so 404.html is a copy of the app's index.html. Old #/... links are turned into paths by the app
   itself; a path the app does not have (such as the old /next/...) shows its "এই পাতাটা নেই" page.
   Before that copy, the Content-Security-Policy (CSP below) is put into index.html as a <meta> tag, because
   GitHub Pages cannot send headers. A new external source (script, iframe, image host, API) must be added to CSP.
"""
import hashlib, html, os, re, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE / "scripts"))
SITE = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()

CSP = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "https://apis.google.com",
                   "https://www.google.com/recaptcha/", "https://www.gstatic.com/recaptcha/"],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "https://*.googleusercontent.com"],
    "font-src": ["'self'"],
    "media-src": ["'self'"],
    "connect-src": ["'self'", "https://identitytoolkit.googleapis.com", "https://securetoken.googleapis.com",
                    "https://firestore.googleapis.com", "https://www.googleapis.com",
                    "https://firebasevertexai.googleapis.com", "https://content-firebaseappcheck.googleapis.com",
                    "https://www.google.com/recaptcha/"],
    "frame-src": ["https://{auth_domain}", "https://drive.google.com",
                  "https://www.google.com/recaptcha/", "https://recaptcha.google.com/recaptcha/"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
}


def copy_images(data, site):
    """Copy every repo image the data in `data` references to <site>/repo/<path>; returns the paths copied."""
    import bank
    from build_next_data import REPO_REF, repo_image
    refs = set()
    for p in data.rglob("*.json"):
        refs |= set(REPO_REF.findall(p.read_text(encoding="utf-8")))
    copied = []
    for rel in sorted({r for r in map(repo_image, refs) if r}):
        dest = site / "repo" / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(bank.REPO / rel, dest)
        copied.append(rel)
    return copied


def csp_policy():
    """The CSP as one header value: {auth_domain} is the Firebase authDomain.
    The class videos play from Google Drive (frame-src); a VIDEO_BASE folder on another host, set in the
    course video list (Firestore), needs its origin added to media-src here by hand."""
    config = (HERE / "src" / "state" / "sync" / "firebaseConfig.ts").read_text(encoding="utf-8")
    auth_domain = re.search(r"authDomain:\s*'([^']+)'", config).group(1)
    parts = []
    for name, sources in CSP.items():
        values = [v.format(auth_domain=auth_domain) for v in sources]
        parts.append(" ".join([name] + [v for v in values if v]))
    return "; ".join(parts)


VIDEO_ID_PATTERNS = [
    re.compile(r"drive\.google\.com/file/d/[A-Za-z0-9_-]{20,}"),
    re.compile(r"(?:youtube\.com/(?:embed/|watch\?v=)|youtu\.be/)[A-Za-z0-9_-]{11}"),
    re.compile(r"[\"'`]1[A-Za-z0-9_-]{32}[\"'`]"),
]


OLD_ID_HASHES = HERE / "scripts" / "old-video-ids.sha256"
ID_TOKEN = re.compile(r"[A-Za-z0-9_-]{11,64}")


def old_id_hashes():
    """SHA-256 hashes of the class video ids the old app (legacy/) used to carry; the ids themselves are not kept."""
    return {line.strip() for line in OLD_ID_HASHES.read_text(encoding="utf-8").splitlines() if line.strip()}


def old_ids_in(text, hashes):
    """The first characters of every token in text that is one of the old ids (by its hash)."""
    return sorted({t[:4] + "..." for t in ID_TOKEN.findall(text)
                   if (len(t) == 11 or len(t) >= 25) and hashlib.sha256(t.encode()).hexdigest() in hashes})


def check_no_video_ids(site):
    """Fail the build when a class video id got into the site: they are given only to approved users, at run time."""
    hashes = old_id_hashes()
    hits = []
    for p in sorted(site.rglob("*")):
        if not p.is_file() or p.suffix not in (".js", ".html", ".json", ".css", ".map", ".txt"):
            continue
        text = p.read_text(encoding="utf-8", errors="replace")
        rel = p.relative_to(site)
        hits += ["%s: %s" % (rel, m.group(0)[:12] + "...") for r in VIDEO_ID_PATTERNS for m in [r.search(text)] if m]
        hits += ["%s: an old class video id (%s)" % (rel, i) for i in old_ids_in(text, hashes)]
    if hits:
        sys.exit("class video ids found in the built site (they must come only from the course access check):\n  " + "\n  ".join(hits))


KATEX_FONT_SRC = re.compile(r"src:\s*(url\(\s*[\"']?fonts/(KaTeX_[A-Za-z0-9-]+)\.(?:woff2|woff|ttf)[\"']?\s*\)[^;}]*)")
CSS_URL = re.compile(r"url\(\s*[\"']?([^\"')]+)[\"']?\s*\)")


def fix_katex_fonts(site):
    """Point the @font-face rules of the exported KaTeX CSS (_expo/static/css/katex.min-*.css) at the font files.
    KaTeX's CSS refers to fonts/<name>.woff2|woff|ttf next to itself, but the export puts the fonts the app requires
    (src/components/katexFonts.ts) under assets/node_modules/katex/dist/fonts/<name>.<hash>.woff2, so every page with
    maths asked for _expo/static/css/fonts/... and got a 404. Each src becomes that one woff2 (every browser the site
    supports reads woff2), the same URL katexFonts.ts loads, so a font is fetched once. A font the export did not
    write is copied from node_modules/katex next to the CSS. Same origin, so the CSP font-src 'self' covers it.
    The build fails if any url() in the KaTeX CSS still points at a file that is not in the site."""
    css_dir = site / "_expo" / "static" / "css"
    sheets = sorted(css_dir.glob("katex*.css"))
    if not sheets:
        sys.exit("no KaTeX stylesheet in %s: the maths would have no fonts" % css_dir)
    built = {}
    for p in (site / "assets").rglob("KaTeX_*.woff2"):
        built.setdefault(p.name.split(".")[0], p)
    katex_fonts = HERE / "node_modules" / "katex" / "dist" / "fonts"
    for sheet in sheets:
        def one(m, sheet=sheet):
            name = m.group(2)
            font = built.get(name)
            if font is None:
                src = katex_fonts / (name + ".woff2")
                if not src.is_file():
                    sys.exit("KaTeX font %s is neither in the export nor in %s" % (name, katex_fonts))
                font = css_dir / "fonts" / src.name
                font.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, font)
            rel = Path(os.path.relpath(font, sheet.parent)).as_posix()
            return 'src:url("%s")format("woff2")' % rel
        text = sheet.read_text(encoding="utf-8")
        text, n = KATEX_FONT_SRC.subn(one, text)
        if not n:
            sys.exit("no KaTeX @font-face src in %s: cannot point it at the built fonts" % sheet.name)
        missing = sorted({u for u in CSS_URL.findall(text) if not u.startswith("data:")
                          and not (sheet.parent / u.split("#")[0].split("?")[0]).resolve().is_file()})
        if missing:
            sys.exit("%s refers to files that are not in the site:\n  %s" % (sheet.name, "\n  ".join(missing)))
        sheet.write_text(text, encoding="utf-8")


def add_csp(index):
    """Put the CSP <meta> right after <meta charset> in the exported index.html, before anything it governs."""
    page = index.read_text(encoding="utf-8")
    tag = '<meta http-equiv="Content-Security-Policy" content="%s" />' % html.escape(csp_policy(), quote=False)
    page, n = re.subn(r"(<meta charset=[^>]*>)", lambda m: m.group(1) + "\n    " + tag, page, count=1)
    if n != 1:
        sys.exit("no <meta charset> in %s: cannot add the Content-Security-Policy" % index)
    index.write_text(page, encoding="utf-8")


def main():
    holds_sources = SITE in HERE.parents or SITE == HERE or (HERE in SITE.parents and SITE != HERE / "dist")
    if holds_sources or (SITE / ".git").exists():
        sys.exit("refusing to replace %s: give an output folder such as _site" % SITE)
    data = HERE / "public" / "data"
    subprocess.run([sys.executable, str(HERE / "scripts" / "build_next_data.py"), str(data)], check=True)
    if SITE.exists():
        shutil.rmtree(SITE)
    subprocess.run(["npx", "expo", "export", "-p", "web", "--output-dir", str(SITE)], cwd=HERE, check=True)
    images = copy_images(data, SITE)
    fix_katex_fonts(SITE)
    check_no_video_ids(SITE)
    add_csp(SITE / "index.html")
    shutil.copy2(SITE / "index.html", SITE / "404.html")
    (SITE / ".nojekyll").write_text("")
    print("site -> %s (%d images)" % (SITE, len(images)))


if __name__ == "__main__":
    main()
