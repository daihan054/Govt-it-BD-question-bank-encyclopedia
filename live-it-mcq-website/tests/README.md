# Acceptance tests (headless Chrome)

These tests open the built site (`scripts/build_next.py`) in headless Chrome at `/Govt-it-BD-question-bank-encyclopedia/`. They use `puppeteer-core` (a devDependency) with the Chrome that is already installed.

v4 is the main site: every page lives under `/v4/...`. The root `/`, every `/v3/...` path and every classic path (old bookmarks, `#/...` links through `legacyHash`) are replaced by their `/v4` page (`toV4(v3Redirect(path) ?? path)` in `src/app/_layout.tsx`); a removed feature goes to the v4 home. The v3 suites (`v3-*.mjs`) were retired: the v4 suites below cover the same screens.

The first version of the site (`legacy/`) is no longer published. The checks that compare with it run only when a build of it is served too: set `LEGACY_DIR` to a `scripts/build_site.py` build and the test server serves it at `/Govt-it-BD-question-bank-encyclopedia/__legacy/`. CI does not set it.

Every suite picks its content pages, job names, documents and seeded question ids from the built data (`SITE_DIR/data/*.json`, through `liveMcq`, `liveWritten`, `liveJob`, `liveDoc`, `livePath`, `liveRoute` and `liveId` in `harness.mjs`, or `dataJson` in `v4-kit.mjs`), so a pure content change in the md folders (a renamed subtopic, a reworded question, a new job) cannot fail them.

## CI suites

| Script | File | What it checks | Fails CI |
|---|---|---|---|
| `npm test` | `src/**/*.test.ts` | The unit tests of the pure logic (state, lib, features), including the security tests `clean.test.ts`, `legacyHash.test.ts` and `markdown.test.ts`. | yes |
| `npm run test:smoke` | `smoke.mjs` | **core** (`--core`): the root opens the v4 home in its shell (side navigation with the v4 sections, the MCQ and written sections, Bengali font) with no page errors or failed requests; `/v3`, `/routine`, `/v3/mcq`, `/subjects` and `/study` go to their `/v4` page, `/profile` opens the v4 profile with the Google sign-in button; the MCQ hub lists its five sections; the path line above a subtopic page (18 px chevrons, every step a link, Home goes home); job solutions newest first and `?sort=old`; `/results` opens Exam History; the Library (home rows, `/study`, the three lists, one document of each, hand-note subtopic pages, in-app document links); a deep link survives a reload; an old `#/...` link becomes its v4 path; a missing path stays in the app and says so, and so do links of the time the site lived under `/next/`; the frame guard (nothing renders inside another site's frame). Course lock: signed out there is no Course tab or tile, and `/course/3` shows the lock card on its `/v4` page with no player, sidebar, lesson title or video frame; the `none` and `requested` fakes show their cards; with the `granted` fake the class plays from the fake's Drive id (Drive only, no YouTube frame or script) with the "mark it done yourself" note; the `admin` fake gets the Admin link. With `LEGACY_DIR`: the old app loads and every route in `routes.json` renders on it without errors. **routes** (`--routes`): every entry of `routes.json`, both directly (`/<path>`) and, unless `direct: false`, through an old link (`/#/<path>`). A route passes when it renders a non-empty screen that is not the "no such page" screen, ends on its expected path (`final`, else its own path), and has no page errors or failed requests to the site. | yes |
| `npm run test:compat` | `compat.mjs` | Progress saved by the first version is read as it is: with its `localStorage['livemcq-state-v1']` snapshots from `src/state/fixtures/` seeded, loading the v4 home, Exam History, Profile, MCQ and written Subject Care, both weakness analyzers and two redirected old paths (`/subjects`, `/v3/mcq/care`) leaves the key byte for byte unchanged, with no page errors. A running MCQ and written exam in the old format (`livemcq-running`, `livemcq-written-running`) are offered on the v4 home (`v4-home-running`, `v4-home-wrunning`) and kept while the site is browsed. With `LEGACY_DIR`, also: the old app leaves the key unchanged, its results page shows the same history before and after the site ran, and a save made by the old app survives the site loading. | yes |
| `npm run test:perf` | `perf.mjs` | Speed budget from section 9.3 of `ARCHITECTURE.md`. The JS that `index.html` loads must stay under the `JS_BUDGET` gzip (400 KB). It also reports, without failing: the time until the v4 home has rendered (the `v4-shell` and the `v4-home-mcq-care` row) with 4x CPU slowdown on slow 4G (Lighthouse mobile: 1.6 Mbps, 562 ms RTT) and on fast 4G (9 Mbps, 165 ms), with the old app's numbers for comparison when `LEGACY_DIR` is set, and the layout shift (CLS) caused by images on reading pages that show images in their first 20 questions: two written pages with circuit diagrams and an MCQ page. A named page that is gone (`livePath`) or no longer shows an image is swapped for another reading page with an image from the built data, with a warning; `--cls=path1,path2` picks other pages (a page that redirects or does not exist is reported as a warning, not measured). | JS budget only |
| `npm run test:ai` | `ai.mjs` | AI marking of a written answer, with the model replaced by `window.__LIVEMCQ_AI_FAKE__` (honoured only on test hosts). Any request to `*.googleapis.com` or reCAPTCHA fails the test. It covers the consent, the upload (one JPEG page with a long edge of at most 2000 px, from `fixtures/khata.jpg`), the six feedback parts, the reply's `<img>` / `<script>` / `<a>` strings rendered as plain text with no such elements, the red ink drawn as an SVG over the image that was sent, a typed draft sent as `transcript`, a busy model (automatic retries, then a countdown), Google's per-day quota error (not retried), a disabled config, a signed-out user, and that the AI code stays out of the JS every page loads. The written exam runner's own flow is in `v4-wexam.mjs`. | yes |
| `npm run test:v4-shell` | `v4-shell.mjs` | The v4 shell: the phone top bar and bottom tabs, the desktop side navigation, every route of the `V4` group of `routes.json` (one H1, a title, no sideways scroll, 44 px targets), crumbs and Up, the not-found screen, skip link and focus ring, AA contrast, dark mode, the theme / settings / account controls, course and admin visibility, the kit gallery, the cut-over (a v3 path and the root open their v4 page), and that the v4 code stays out of the first bundle. | yes |

## Suites run by hand

Run the suites of a screen before a change to it is merged. Each takes `SITE_DIR` and `PORT`; the expected numbers come from the built data and the seeded state, never from the app.

| Script | File | What it checks |
|---|---|---|
| `npm run test:dialogs` | `dialogs.mjs` | The in-app dialog (`src/state/dialog.ts`, `ConfirmSheet`) in place of the browser's `confirm` / `alert`, on the v4 pages: deleting an exam on `/v4/results` (desktop: role `alertdialog` with `aria-modal`, accessible name and description, first focus on Cancel for a dangerous action, Tab cycling, Esc and backdrop cancel, focus back on the Delete button, Enter on the focused button), cancelling a running exam on `/v4/exam` ("Keep going" keeps it, "Cancel exam" drops it), a progress import from the settings drawer (a bad file is reported, a file that deletes results asks first), and on a phone the Delete in a row's ⋯ sheet: the dialog is a full-width bottom sheet with full-width buttons at least 44 px high and the press ripple; never a native dialog, no page errors. |
| `npm run test:v4-home` | `v4-home.mjs` | The v4 home: the greeting with the rank, Exam History first with the last exams, the rating card, Continue cards for running exams, the MCQ and Written sections with their ticks (following the question-source setting), the Library tiles, Search and the course row. |
| `npm run test:v4-m1` | `v4-m1.mjs` | MCQ hub and Subject Care: subjects, subtopics, the practice page, the count sheet, the exam from a subtopic and the tick loop up to the green ✓, the exam-history delete; the question-source setting. |
| `npm run test:v4-m2` | `v4-m2.mjs` | MCQ Reading mode: lists, answers, tags, explanations, pager, the Memorized switch and its filter, the tree ticks; the question-source setting. |
| `npm run test:v4-x1` | `v4-x1.mjs` | The MCQ exam runner `/v4/exam`: phone and desktop frames, select and clear, navigator, Cancel back to the exam's scope, Submit, auto-submit, no running exam. |
| `npm run test:v4-x2` | `v4-x2.mjs` | The MCQ result `/v4/result/<file>` and Exam History `/v4/results`: scores, filters, review cards, the retry, weak topics, Delete; the question-source setting. |
| `npm run test:v4-w1` | `v4-w1.mjs` | Written hub and Subject Care: subjects, subtopics, the question list (draft, answer, self-grade, star, pager), the count sheet and the exam start; the Written source setting. |
| `npm run test:v4-w2` | `v4-w2.mjs` | Written Reading mode: lists, model answers, the Memorized switch and filter, pages of 20, the tree ticks; the Written source setting. |
| `npm run test:v4-wexam` | `v4-wexam.mjs` | The written exam runner `/v4/written/exam` and its result `/v4/wresult/<file>` with the AI fake (no request reaches Google): paper with the timer, photos kept in IndexedDB over a reload, the photo step, AI marking one question at a time, AI text as plain text, own marks, the daily quota "mark later", unreadable pages, cancel, the next-exam card. |
| `npm run test:v4-jobs` | `v4-jobs.mjs` | MCQ and written Job Solutions: lists with their sorts, text search, category, year and exam-taker filters (counts, URL, Back, empty state), the job pages, the exam from a job, old names; the question-source settings. |
| `npm run test:v4-custom` | `v4-custom.mjs` | Custom Exam (`/v4/mcq/custom`, `/v4/written/custom`): the form, its count cap, spread and draft, Start, and Cancel back to the form; the question-source settings. |
| `npm run test:v4-a1` | `v4-a1.mjs` | Search `/v4/search` and the Weakness Analyzers `/v4/weak/mcq` and `/v4/weak/written`: rows, numbers, "Not enough data yet", Show and Retake, the empty state; the question-source settings. |
| `npm run test:v4-a2` | `v4-a2.mjs` | The Me tab `/v4/profile`, the course with its lock `/v4/course[/<n>]` and the admin page; the question-source settings. |
| `npm run test:v4-library` | `v4-library.mjs` | The Library: hub, hand notes, suggestions and viva lists and their documents; the old library paths go to their v4 twins. |
| `npm run test:v4-rating` | `v4-rating.mjs` | The rating system (`src/lib/rating.ts`, ARCHITECTURE.md 8.1): the greeting and hero on Home, the rank line in the left pane, the running exam's rating chip, the change card on a result, the points and graph in Exam History and the ranks on Profile; Exam History first in the left pane and top left on Home. The part `memo` (`--only=memo`) covers the points from memorizing: marks made in Reading mode, the toast, the daily limit and the limit between two exams, and unmarking. |
| | `v4-flash.mjs` | Flashcards (`/v4/flashcards`, `/v4/flashcards/review[/<topic>]`) with a seeded exam history: the overview (due count, stats, 7-day forecast, subject rows, hidden cards), a review session up to its end screen, and the Home card, side navigation badge, MCQ hub row and result banner. Run `SITE_DIR=<dir> PORT=<port> node tests/v4-flash.mjs`. |
| `npm run test:v4-width` | `v4-width.mjs` | Desktop layout at window widths 1024, 1280, 1525 and 1920: on every main v4 page the content fills the area beside the navigation, nothing sticks out of its card and nothing scrolls sideways. `--page=result,home` runs some pages. |
| `npm run test:v4-a11y` | `v4-a11y.mjs` | An accessibility walk of every v4 screen (the `V4` routes of `routes.json` and the v4 twins of the deeper routes), phone and desktop, light and dark: one H1, no sideways scroll, 44 px targets, focus ring, AA contrast, names on icon-only controls, no console errors. |
| `npm run test:v4-parity` | `v4-parity.mjs` | The v4 pages against the data and the seeded state: counts, ticks, memorized tallies, job order, search counts, weak rows, results and course progress, each worked out independently from the built data; P0 opens every v4 page a route of `routes.json` lands on. `--row=P21,P27` runs some rows, `--phone` uses the phone viewport. |
| `npm run test:v4-source` | `v4-source.mjs` | The question-source setting across the whole site: for `previous`, `practice` and `both` (MCQ and Written), Subject Care, Reading mode, an exam from a subtopic, Custom Exam, Job Solutions, Search, the Weakness Analyzer and the Home ticks list, count and draw only questions of that source. |
| `npm run test:v4-src-search` | `v4-src-search.mjs` | Search follows the source settings: MCQ hits, counts, the scope line and the exam follow `questionSource`; written hits follow `wQuestionSource`, else `questionSource`. |
| `npm run test:v4-src-paths` | `v4-src-paths.mjs` | Subtopic row links whose names hold `(...)` or `! ' * :` keep a form Expo Router reads, so opening the href directly lands on the subtopic (`SRC_TOPIC=<slug>` checks another subject). |
| `npm run test:v4-src-katex` | `v4-src-katex.mjs` | KaTeX fonts in the built site: every `url()` in the exported CSS resolves to a file, and the pages with maths render KaTeX with its fonts loaded and no failed request. |
| `npm run test:bank` | `test_bank.py` | The question parser (`bank.py`): question starts and numbering, pasted questions, misprinted or missing option labels, hidden printed answers, match-the-lists, repeats merging their exam tags, tag headings, practice file titles, and question ids that stay the same (progress is keyed by them). Also `python3 -m unittest live-it-mcq-website/tests/test_bank.py` from the repository. |
| | `test_serve.py` | The local server's POST guard (`serve.py`): well-formed bodies are saved; bodies of the wrong shape, too large or without a length, and requests from another site are refused with a generic error. Run `python3 -m unittest live-it-mcq-website/tests/test_serve.py` from the repository. |
| `npm run test:parity` | `parity.mjs` | Needs `LEGACY_DIR`. Takes screenshots of each route on the old app (`#/route`) and the site (`/route`, which lands on its v4 page) at 390 and 1200 px, light and dark, with the same seeded `localStorage`, and works out the share of pixels that differ. Writes `report.html` and `report.json` with old / new / diff images. v4 is a new design, so this only reports; the numbers are checked by `v4-parity.mjs`. |
| `npm run test:server` | `server.mjs` | Only starts the test server (see below), for running suites against it by hand. |
| `npm run test:e2e` | | smoke (core and routes) + compat + perf |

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
npm run test:ai
npm run test:v4-shell
npm run test:dialogs
npm run test:v4-source                            # and the other v4 suites of the screens you changed
npm run test:bank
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
- `harness.mjs`: launching Chrome, pages that collect page errors and failed requests, `localStorage` seeding (`snapshot`, `snapshot-nodelete`, `running`, `wrunning`, `dark`), the live-data helpers (`siteData`, `liveMcq`, `liveWritten`, `liveJob`, `liveDoc`, `livePath`, `liveRoute`, `liveId`), course access through `window.__LIVEMCQ_COURSE_FAKE__` (`newPage(browser, { course: 'granted' })`, also `none`, `requested`, `admin`; a `{VIDEO_BASE, DRIVE}` list of dummy Drive ids only, honoured only on test hosts), opening a route on the site or the old app and waiting until its screen settles (the v4 shell or, on a running exam, the exam header), the in-app dialog helpers (`dialogText`, `dialogOk`, `dialogCancel`, `noNativeDialogs`), and the PASS / FAIL report.
- `v4-kit.mjs`: shared helpers of the v4 suites: the `PHONE` (390x844) and `DESKTOP` (1280x860) viewports, `openV4`, `dataJson`, `pathOf`, and the checks every v4 screen gets (no sideways scroll, 44 px tap targets, focus ring, AA contrast, one H1, the v4 code kept out of the first bundle).
- `routes.json`: one entry per route: `name`, `group` (A MCQ, B written, C content, D account: the paths of the old app; F the `/v3` paths; V4 the `/v4` pages, which `v4-shell.mjs` and `v4-a11y.mjs` walk), `path` (the path, which is also the old hash after `#/`), `seed`, and optionally `course` (a `COURSE_FAKE` of `harness.mjs`: `granted`, `none` or `requested`), `final` (the `/v4` page the app ends on after a redirect), `direct: false` (reachable only through an old link) and `parity: false` (left out of the screenshot comparison). To add a route, add one entry here.
- `fixtures/khata.jpg`: a generated ruled page with typed-looking text (no real person's handwriting), 2400 x 3200 px so the upload is resized, for `ai.mjs` and `v4-wexam.mjs`.
- `fixtures/running.json`: a running MCQ exam and a running written exam, in the old site's format (`startedAt` is set to the time of seeding).

## CI

`.github/workflows/exam-site.yml` runs `npm test`, builds the site into `_site`, checks its data against the bank (`scripts/check_next_data.py`), starts `server.mjs` on it, and then runs `npm run test:smoke -- --core`, `npm run test:compat`, `npm run test:perf`, `npm run test:ai`, `npm run test:v4-shell` and `npm run test:smoke -- --routes`. The other suites are run by hand before a change to their screens is merged. If any CI step fails, the build job fails and nothing is deployed.

Chrome is already installed on GitHub's `ubuntu-latest` runners. On Linux the tests start it with `--no-sandbox`.
