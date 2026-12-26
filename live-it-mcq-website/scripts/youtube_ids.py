#!/usr/bin/env python3
"""Fill YT_IDS in src/features/course/lessons.ts and legacy/app.js (kept equal for the parity tests) from the course's YouTube playlist.

    python3 live-it-mcq-website/scripts/youtube_ids.py <playlist link or id>

Each video's title must start with "class <N>" (the upload keeps the file name, e.g. "class 3. C Programming-1").
The class number picks the course class; a video that cannot be embedded is left out, so that class keeps
playing from Google Drive. Classes already in YT_IDS stay unless the playlist has a new id for them.
"""
import json, re, sys, urllib.parse, urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
APP = HERE / "legacy" / "app.js"
NEXT = HERE / "src" / "features" / "course" / "lessons.ts"
APP_IDS = r"const YT_IDS = (\{[^}]*\});"
NEXT_IDS = r"export const YT_IDS: Record<number, string> = (\{[^}]*\});"
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 Chrome/131 Safari/537.36",
      "Accept-Language": "en"}


def get(url, data=None):
    req = urllib.request.Request(url, data=data, headers=dict(UA, **({"Content-Type": "application/json"} if data else {})))
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8")


def walk(x, out, cont):
    if isinstance(x, dict):
        lock = x.get("lockupViewModel")
        if lock and lock.get("contentType") == "LOCKUP_CONTENT_TYPE_VIDEO":
            title = lock.get("metadata", {}).get("lockupMetadataViewModel", {}).get("title", {}).get("content", "")
            out.append((lock["contentId"], title))
        old = x.get("playlistVideoRenderer")
        if old:
            t = old.get("title", {})
            out.append((old["videoId"], t.get("simpleText") or "".join(r["text"] for r in t.get("runs", []))))
        token = x.get("continuationCommand", {}).get("token")
        if token:
            cont.append(token)
        for v in x.values():
            walk(v, out, cont)
    elif isinstance(x, list):
        for v in x:
            walk(v, out, cont)


def playlist(list_id):
    html = get("https://www.youtube.com/playlist?list=" + list_id)
    data = json.loads(re.search(r"var ytInitialData = (\{.*?\});</script>", html, re.S).group(1))
    key = re.search(r'"INNERTUBE_API_KEY":"([^"]+)"', html).group(1)
    version = re.search(r'"INNERTUBE_CLIENT_VERSION":"([^"]+)"', html).group(1)
    hidden = re.search(r'"text":\{"simpleText":"(\d+ unavailable videos? (?:is|are) hidden)"', html)
    videos, seen = [], set()
    while data:
        out, cont = [], []
        walk(data, out, cont)
        videos += [v for v in out if v[0] not in seen and not seen.add(v[0])]
        data = None
        if cont:
            body = json.dumps({"context": {"client": {"clientName": "WEB", "clientVersion": version}},
                               "continuation": cont[-1]}).encode()
            data = json.loads(get("https://www.youtube.com/youtubei/v1/browse?key=" + key, body))
    return videos, hidden.group(1) if hidden else ""


def embeddable(video_id):
    url = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote("https://www.youtube.com/watch?v=" + video_id)
    try:
        get(url)
        return True
    except Exception:
        return False


def write_ids(path, pattern, ids):
    text = path.read_text(encoding="utf-8")
    m = re.search(pattern, text)
    if not m:
        sys.exit(f"YT_IDS not found in {path}")
    new = "{ " + ", ".join(f"{k}: '{ids[k]}'" for k in sorted(ids)) + " }" if ids else "{}"
    path.write_text(text[:m.start(1)] + new + text[m.end(1):], encoding="utf-8")


def main():
    if len(sys.argv) == 2 and sys.argv[1] in ("-h", "--help"):
        print(__doc__)
        return
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    arg = sys.argv[1]
    list_id = urllib.parse.parse_qs(urllib.parse.urlparse(arg).query).get("list", [arg])[0]
    videos, hidden = playlist(list_id)
    text = APP.read_text(encoding="utf-8")
    m = re.search(APP_IDS, text)
    ids = {int(k): v for k, v in re.findall(r"(\d+):\s*'([^']+)'", m.group(1))}
    lessons = {int(v): t for v, t in re.findall(r'\{ v: (\d+), video: "([^"]*)"', text)}
    for vid, title in videos:
        n = re.match(r"\s*class\s*(\d+)", title, re.I)
        if not n or int(n.group(1)) not in lessons:
            print(f"skipped (no class number that the course has): {title} [{vid}]")
            continue
        n = int(n.group(1))
        if not embeddable(vid):
            print(f"skipped (cannot be embedded: private, or embedding is off): class {n} {title} [{vid}]")
            continue
        ids[n] = vid
        print(f"class {n:>2}: {lessons[n]:<35} <- {title} [{vid}]")
    write_ids(APP, APP_IDS, ids)
    write_ids(NEXT, NEXT_IDS, ids)
    print(f"{len(ids)} of {len(lessons)} classes now play from YouTube." + (f" The playlist says: {hidden}." if hidden else ""))


if __name__ == "__main__":
    main()
