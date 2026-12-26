#!/usr/bin/env python3
"""Build the new (Expo) site into <site_dir>/next, next to the old site that build_site.py writes.

    python live-it-mcq-website/scripts/build_site.py _site
    python live-it-mcq-website/scripts/build_next.py _site

The data (scripts/build_next_data.py) is built into public/data first, so the export copies it to <site>/next/data/.
GitHub Pages serves one 404.html for the whole site, and the new app uses real paths
(/next/topic/...), so the root 404.html is the new app's index.html with a guard:
a missing path under /next/ starts the new app, any other missing path goes to the old home page.
"""
import json, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
SITE = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()
BASE = json.loads((HERE / "app.json").read_text())["expo"]["experiments"]["baseUrl"].rstrip("/")
ROOT = BASE.rsplit("/", 1)[0]

GUARD = ("<script>(function(){var p=location.pathname;"
         "if(p!==%s&&p.indexOf(%s)!==0)location.replace(%s);})();</script>"
         % (json.dumps(BASE), json.dumps(BASE + "/"), json.dumps(ROOT + "/")))


def main():
    out = SITE / BASE.rsplit("/", 1)[1]
    subprocess.run([sys.executable, str(HERE / "scripts" / "build_next_data.py"), str(HERE / "public" / "data")], check=True)
    subprocess.run(["npx", "expo", "export", "-p", "web", "--output-dir", str(out)], cwd=HERE, check=True)
    html = (out / "index.html").read_text(encoding="utf-8")
    (SITE / "404.html").write_text(html.replace("<head>", "<head>" + GUARD, 1), encoding="utf-8")
    print("new site -> %s, 404.html -> %s" % (out, SITE / "404.html"))


if __name__ == "__main__":
    main()
