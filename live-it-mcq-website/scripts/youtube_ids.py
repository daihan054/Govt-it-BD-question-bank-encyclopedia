#!/usr/bin/env python3
"""Print the YT_IDS of the course video list from the course's YouTube playlist, as JSON.

    python3 live-it-mcq-website/scripts/youtube_ids.py <playlist link or id> > /some/folder/outside/the/repo/yt_ids.json

The video ids are not in the code: they are kept in the course video list (Firestore private/courseVideos), which
only approved users can read; the site owner saves it from the admin page. This script writes no file in the repo;
it prints {"YT_IDS": {"<class>": "<id>", ...}} on stdout (the progress lines go to stderr) for the admin page.
Never commit its output.

Each video's title must start with "class <N>" (the upload keeps the file name, e.g. "class 3. C Programming-1").
The class number picks the course class; a video that cannot be embedded is left out, so that class keeps
playing from Google Drive.
"""
import json, re, sys, urllib.parse, urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
LESSONS = HERE / "src" / "features" / "course" / "lessons.ts"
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


def say(line):
    print(line, file=sys.stderr)


def main():
    if len(sys.argv) == 2 and sys.argv[1] in ("-h", "--help"):
        print(__doc__)
        return
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    arg = sys.argv[1]
    list_id = urllib.parse.parse_qs(urllib.parse.urlparse(arg).query).get("list", [arg])[0]
    videos, hidden = playlist(list_id)
    ids = {}
    lessons = {int(v): t for v, t in re.findall(r'\{ v: (\d+), video: "([^"]*)"', LESSONS.read_text(encoding="utf-8"))}
    for vid, title in videos:
        n = re.match(r"\s*class\s*(\d+)", title, re.I)
        if not n or int(n.group(1)) not in lessons:
            say(f"skipped (no class number that the course has): {title} [{vid}]")
            continue
        n = int(n.group(1))
        if not embeddable(vid):
            say(f"skipped (cannot be embedded: private, or embedding is off): class {n} {title} [{vid}]")
            continue
        ids[n] = vid
        say(f"class {n:>2}: {lessons[n]:<35} <- {title} [{vid}]")
    say(f"{len(ids)} of {len(lessons)} classes have a YouTube id." + (f" The playlist says: {hidden}." if hidden else ""))
    print(json.dumps({"YT_IDS": {str(k): ids[k] for k in sorted(ids)}}, indent=1))


if __name__ == "__main__":
    main()
