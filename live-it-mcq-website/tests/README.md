# Acceptance tests (headless Chrome)

These tests open the built site (`scripts/build_next.py`) in headless Chrome at `/Govt-it-BD-question-bank-encyclopedia/`. They use `puppeteer-core` (a devDependency) with the Chrome that is already installed.

The first version of the site (`legacy/`) is no longer published. The checks that compare the two run only when a build of it is served too: set `LEGACY_DIR` to a `scripts/build_site.py` build and the test server serves it at `/Govt-it-BD-question-bank-encyclopedia/__legacy/`. CI does not set it.

| Script | File | What it checks | Fails CI |
|---|---|---|---|
| `npm run test:smoke` | `smoke.mjs` | **core** (`--core`): the root shows the v3 home in the shell (top bar, Bengali font, the MCQ and written tiles `v3-mcq-care` and `v3-w-care`) with no page errors or failed requests; the bar has only the v3 links (no "Classic site" link, no v3 badge); `/v3` goes to `/`, a removed feature (`/routine`) goes home, Profile and Exam History stay; a deep link (`/v3/mcq/care/c-programming`) survives a reload; an old `#/topic/...` link becomes its v3 path; a missing path stays in the app and shows its "This page doesn't exist" screen, and so do links of the time the site lived under `/next/`. Course lock: signed out there is no Course tab and no course tile, and `/course/3` shows the lock card (`course-lock`) on the same path with no player, sidebar, lesson title or video iframe; the `none` (with its request button) and `requested` fakes show their cards and keep the tab; with the `granted` fake `/course/3` plays the class from the fake's Drive id (one Drive iframe, no YouTube frame or script) with the "mark it done yourself" note; the `admin` fake gets the Admin tab. With `LEGACY_DIR`: the old app loads and every route in `routes.json` renders on it without errors. **routes** (`--routes`): every entry of `routes.json`, both directly (`/<path>`) and, unless `direct: false`, through an old link (`/#/<path>`). Groups A to D are the paths of the old app: a classic path that v3 dropped must end on its v3 page or on home (`final`). Group F is the v3 site itself (`/v3/...`, the weakness analyzers, the written exam runner without a running exam). A route passes when it renders a non-empty screen that is not the "no such page" screen, ends on the expected path, and has no page errors or failed requests to the site. | yes |
| `npm run test:compat` | `compat.mjs` | Progress saved by the first version is read as it is: with its `localStorage['livemcq-state-v1']` snapshots from `src/state/fixtures/` seeded, loading the v3 home, Exam History, Profile, MCQ and written Subject Care, both weakness analyzers and one redirected classic path (`/subjects`) leaves the key byte for byte unchanged, with no page errors. A running MCQ and written exam in the old format (`livemcq-running`, `livemcq-written-running`) are offered on the home page (`v3-running`, `v3-wrunning`) and kept while the site is browsed. With `LEGACY_DIR`, also: the old app leaves the key unchanged, its results page shows the same history before and after the site ran, and a save made by the old app survives the site loading. | yes |
| `npm run test:perf` | `perf.mjs` | Speed budget from section 9.3 of `ARCHITECTURE.md`. The JS that `index.html` loads must stay under 400 KB gzip. It also reports, without failing: the time until the v3 home has rendered (top bar and the `v3-mcq-care` tile) with 4x CPU slowdown on slow 4G (Lighthouse mobile: 1.6 Mbps, 562 ms RTT) and on fast 4G (9 Mbps, 165 ms), with the old app's numbers for comparison when `LEGACY_DIR` is set, and the layout shift (CLS) caused by images on pages that have them: `dev/components`, two written reading pages with circuit diagrams and an MCQ reading page (`--cls=path1,path2` picks other pages; a page that redirects or does not exist is reported as a warning, not measured). | JS budget only |
| `npm run test:dialogs` | `dialogs.mjs` | The in-app dialog (`src/state/dialog.ts`, `ConfirmSheet`) in place of the browser's `confirm` / `alert`: deleting an exam on Exam History (role `alertdialog`, accessible name and description, first focus on Cancel for a dangerous action, Tab cycling, Esc and backdrop cancel, focus back on the button), a progress import (a bad file is reported, a file that deletes results asks first), the phone bottom sheet (full-width buttons at least 44 px high); never a native dialog, no page errors. | no |
| `npm run test:v3-mcq` | `v3-mcq.mjs` | MCQ Subject Care: subject and subtopic tiles and links, "Take an exam with these" opens the count dialog, the exam keeps its subtopic scope and time (n x the per-question time), submit and the result's retake card, the retake loop up to the green tick on the subtopic tile, Cancel in the in-app dialog goes back to the subtopic and drops the running exam; reading mode (answers shown, options not pickable, practice tags, explanations), job solutions and their exam button; `/subjects` redirects to `/v3/mcq/care`. | no |
| `npm run test:v3-written` | `v3-written.mjs` | Written Subject Care: the subtopic list, cover box, ticks and % badges, the count dialog (n x 2 min) and the start of a written exam on `/v3/written/exam` (the running exam saved with its ids and minutes); reading mode with exam and practice tags under the question-source setting (both, previous only, practice only), answers collapsed until opened; written job solutions; `/written` goes to `/v3/written`. | no |
| `npm run test:v3-wexam` | `v3-wexam.mjs` | The written exam runner (`/v3/written/exam`), with the model replaced by `window.__LIVEMCQ_AI_FAKE__` (honoured only on test hosts) and no request allowed to reach Google: the paper phase with the timer in the exam header and a photo slot per question, photos kept in IndexedDB over a reload, the upload phase without a timer, AI marking one question at a time (one call per question with a photo), the model answer and full feedback, AI text shown only as plain text, own marks overriding the AI's, the saved written result, and no photo or running state left afterwards; the daily quota stops the queue and offers to mark later, an unreadable page is flagged. | no |
| `npm run test:v3-weak` | `v3-weak.mjs` | The Weakness Analyzers `/v3/weak/mcq` and `/v3/weak/written`, from seeded Subject Care exams: rows, counts and sorting, "Not enough data yet", the retake buttons (a written retake starts a written exam), the empty state and the phone layout. | no |
| `npm run test:v3-memo-mcq` | `v3-memo-mcq.mjs` | MCQ reading-mode "memorized" switch (mark, unmark, reload, the "Not memorized yet" filter, phone fit), the reading tree ticks subtopic -> subject -> Reading mode tile, and the Subject Care tree up to the hub tile, from seeded marks and results. | no |
| `npm run test:ai` | `ai.mjs` | AI marking of a written answer, with the model replaced by `window.__LIVEMCQ_AI_FAKE__`. Any request to `*.googleapis.com` or reCAPTCHA fails the test. It covers the consent, the upload (one JPEG page with a long edge of at most 2000 px, from `fixtures/khata.jpg`), the six feedback parts, the reply's `<img>` / `<script>` / `<a>` strings rendered as plain text with no such elements, the red ink drawn as an SVG over the image that was sent, a typed draft sent as `transcript`, a busy model (automatic retries, then a countdown), Google's per-day quota error (not retried), a disabled config and a signed-out user. The written exam flow is in `v3-wexam.mjs`. | yes |
| `npm run test:parity` | `parity.mjs` | Needs `LEGACY_DIR`. Takes screenshots of each route on the old app (`#/route`) and the site (`/route`) at 390 and 1200 px, light and dark, with the same seeded `localStorage`, and works out the share of pixels that differ. Writes `report.html` and `report.json` with old / new / diff images. Fonts differ on purpose, and the classic screens now redirect to v3, so this test only reports. | no |
| `npm run test:server` | `server.mjs` | Only starts the test server (see below), for running suites against it by hand. | |
| `npm run test:e2e` | | smoke (core and routes) + compat + perf | |

The v3 site is the main site: `/` renders the v3 home and every classic path is sent to its v3 page or to home by `v3Redirect` (`src/lib/v3paths.ts`); `/exam`, `/result/*`, `/wresult/*`, `/results`, `/search`, `/course*`, `/admin` and `/profile` stay as they are. During a running exam (`/exam`, `/v3/written/exam`) the top bar `[data-testid="top"]` is not rendered; the exam header `exam-head` with the timer (`timer`) is pinned to the top instead, and `openNew` in `harness.mjs` waits for either.

## Running locally

```
cd live-it-mcq-website
python3 scripts/build_next.py /tmp/site
export SITE_DIR=/tmp/site
python3 scripts/build_site.py /tmp/legacy-site           # optional: the old app, for the comparisons
export LEGACY_DIR=/tmp/legacy-site
npm run test:smoke -- --core
npm run test:smoke -- --routes --group=A          # or --route=topic,topic-sub
npm run test:compat
npm run test:perf
npm run test:dialogs
npm run test:v3-mcq
npm run test:v3-written
npm run test:v3-wexam
npm run test:v3-weak
npm run test:v3-memo-mcq
npm run test:ai
npm run test:parity -- --out=/tmp/parity --group=A --widths=390 --themes=light
```

- `SITE_DIR` is the built site, the folder that is served as `/Govt-it-BD-question-bank-encyclopedia/` (default: `_site` at the repo root, which is where CI builds it).
- `LEGACY_DIR` (optional) is a build of the old app, served as `/Govt-it-BD-question-bank-encyclopedia/__legacy/`.
- `PORT` (default 8775). Give each suite run in parallel its own port. Each test starts `server.mjs` itself unless something already answers on that port, so `npm run test:server` in a second terminal is optional.
- `CHROME_PATH` overrides the Chrome binary. By default the tests use Google Chrome on macOS, and on Linux the first of `google-chrome`, `google-chrome-stable`, `chromium` or `chromium-browser` found on the `PATH`.
- `PARITY_OUT` or `--out=` sets where the parity report goes (default `tests/out/parity/`, which git ignores).

The browser reaches the server as `http://livemcq.test:<port>` (mapped to 127.0.0.1 inside Chrome). On `localhost` the app first asks `/api/state` to find `serve.py`, but a normal host name makes it behave as it does on GitHub Pages.

## Files

- `server.mjs`: a static server that behaves like GitHub Pages: it serves `SITE_DIR` under `/Govt-it-BD-question-bank-encyclopedia/` (and `LEGACY_DIR` under its `__legacy/`), redirects a folder path without a trailing slash to the slash form, serves `x.html` for `x`, answers a missing path with the site's `404.html` and status 404, and gzips text files.
- `harness.mjs`: launching Chrome, pages that collect page errors and failed requests, `localStorage` seeding (`snapshot`, `snapshot-nodelete`, `running`, `wrunning`, `dark`), course access through `window.__LIVEMCQ_COURSE_FAKE__` (`newPage(browser, { course: 'granted' })`, also `none`, `requested`, `admin`; a `{VIDEO_BASE, DRIVE}` list of dummy Drive ids only, honoured only on test hosts), opening a route on the site or the old app and waiting until its screen settles (the top bar or, on a running exam, the exam header), the in-app dialog helpers (`dialogText`, `dialogOk`, `dialogCancel`, `noNativeDialogs`), and the PASS / FAIL report.
- `routes.json`: one entry per route: `name`, `group` (A MCQ, B written, C content, D account, F the v3 site), `path` (the path, which is also the old hash after `#/`), `seed`, and optionally `course` (a `COURSE_FAKE` of `harness.mjs`: `granted`, `none` or `requested`), `final` (where the app ends up after a redirect), `direct: false` (reachable only through an old link) and `parity: false` (left out of the screenshot comparison). To add a route, add one entry here.
- `fixtures/khata.jpg`: a generated ruled page with typed-looking text (no real person's handwriting), 2400 x 3200 px so the upload is resized, for `ai.mjs`.
- `fixtures/running.json`: a running MCQ exam and a running written exam, in the old site's format (`startedAt` is set to the time of seeding).

## CI

`.github/workflows/exam-site.yml` builds the site into `_site`, starts `server.mjs` on it, and then runs `npm run test:smoke -- --core`, `npm run test:compat`, `npm run test:perf`, `npm run test:ai` and `npm run test:smoke -- --routes`. The dialogs and v3 suites are run by hand before a change to those screens is merged. If any of them fails, the build job fails and nothing is deployed.

Chrome is already installed on GitHub's `ubuntu-latest` runners. On Linux the tests start it with `--no-sandbox`.
