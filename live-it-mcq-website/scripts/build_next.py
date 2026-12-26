#!/usr/bin/env python3
"""Build the site (the Expo app) into <site_dir>, the folder GitHub Pages publishes.

    python live-it-mcq-website/scripts/build_next.py _site

1. scripts/build_next_data.py writes the data into public/data, which the export copies to <site>/data/.
2. `expo export` writes the app into <site>.
3. Every question image the data references is copied from the repo to <site>/repo/<path>.
4. GitHub Pages has no rewrites and serves one 404.html for the whole site, and the app uses real paths
   (/topic/...), so 404.html is a copy of the app's index.html. Old #/... links are turned into paths by the app
   itself; a path the app does not have (such as the old /next/...) shows its "এই পাতাটা নেই" page.
"""
import shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE / "scripts"))
SITE = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()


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
    shutil.copy2(SITE / "index.html", SITE / "404.html")
    (SITE / ".nojekyll").write_text("")
    print("site -> %s (%d images)" % (SITE, len(images)))


if __name__ == "__main__":
    main()
