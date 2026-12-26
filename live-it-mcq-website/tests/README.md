# Acceptance tests (headless Chrome)

These tests open the built site in headless Chrome: the old site at `/Govt-it-BD-question-bank-encyclopedia/` and the new one at `/Govt-it-BD-question-bank-encyclopedia/next/`. They use `puppeteer-core` (a devDependency) with the Chrome that is already installed.

| Script | File | What it checks | Fails CI |
|---|---|---|---|
| `npm run test:smoke` | `smoke.mjs` | **core** (`--core`): the old site loads at the root, every route in `routes.json` renders on the old site without errors, `/next/` shows the shell (top bar, home, Bengali font) with no page errors or failed requests, a `/next/` deep link survives a reload, `/next/#/topic/...` becomes `/next/topic/...`, a missing path under `/next/` stays in the new app, and any other missing path lands on the old home. **routes** (`--routes`): every route of the old `app.js` `route()` opened on the new site, both directly (`/next/<path>`) and through an old link (`/next/#/<path>`). A route passes when it renders a non-empty screen that is not the "not ported yet" page, ends on the expected path, and has no page errors or failed requests to the site. A `WARN` line means the old page's `h1` was not found on the new screen. | core: yes. routes: not yet (see CI) |
| `npm run test:compat` | `compat.mjs` | Both sites share `localStorage['livemcq-state-v1']`. With the old-site snapshots from `src/state/fixtures/` seeded, loading either site leaves the key byte for byte unchanged; the old results page shows the same history before and after the new site ran; a save made by the old site survives the new site loading; the running MCQ and written exams (`livemcq-running`, `livemcq-written-running`) are kept. | yes |
| `npm run test:perf` | `perf.mjs` | Speed budget from section 9 of `website-plan.md`. The JS that `/next/index.html` loads must stay under 400 KB gzip. It also reports, without failing: the home page's first render with 4× CPU slowdown on slow 4G (Lighthouse mobile: 1.6 Mbps, 562 ms RTT) and on fast 4G (9 Mbps, 165 ms), with the old site's numbers for comparison, and the layout shift (CLS) caused by images on pages that have them (`--cls=path1,path2` picks the pages). | JS budget only |
| `npm run test:parity` | `parity.mjs` | Takes screenshots of each route on the old site (`#/route`) and the new one (`/next/route`) at 390 and 1200 px, light and dark, with the same seeded `localStorage`, and works out the share of pixels that differ. Writes `report.html` and `report.json` with old / new / diff images. Fonts differ on purpose, so this test only reports. | no |
| `npm run test:e2e` | | smoke (core and routes) + compat + perf | after the switch |

## Running locally

```
cd live-it-mcq-website
python3 scripts/build_site.py /tmp/site/Govt-it-BD-question-bank-encyclopedia
python3 scripts/build_next.py /tmp/site/Govt-it-BD-question-bank-encyclopedia
export SITE_DIR=/tmp/site/Govt-it-BD-question-bank-encyclopedia
npm run test:smoke -- --core
npm run test:smoke -- --routes --group=A          # or --route=topic,topic-sub
npm run test:compat
npm run test:perf
npm run test:parity -- --out=/tmp/parity --group=A --widths=390 --themes=light
```

- `SITE_DIR` is the built site, the folder that is served as `/Govt-it-BD-question-bank-encyclopedia/` (default: `_site` at the repo root, which is where CI builds it).
- `PORT` (default 8775). Each test starts `server.mjs` itself unless something already answers on that port, so `npm run test:server` in a second terminal is optional.
- `CHROME_PATH` overrides the Chrome binary. By default the tests use Google Chrome on macOS, and on Linux the first of `google-chrome`, `google-chrome-stable`, `chromium` or `chromium-browser` found on the `PATH`.
- `PARITY_OUT` or `--out=` sets where the parity report goes (default `tests/out/parity/`, which git ignores).

The browser reaches the server as `http://livemcq.test:<port>` (mapped to 127.0.0.1 inside Chrome). On `localhost` the new app first asks `/api/state` to find `serve.py`, but a normal host name makes it behave as it does on GitHub Pages.

## Files

- `server.mjs`: a static server that behaves like GitHub Pages: it serves `SITE_DIR` under `/Govt-it-BD-question-bank-encyclopedia/`, redirects a folder path without a trailing slash to the slash form, serves `x.html` for `x`, answers a missing path with the site's `404.html` and status 404, and gzips text files.
- `harness.mjs`: launching Chrome, pages that collect page errors and failed requests, `localStorage` seeding (`snapshot`, `snapshot-nodelete`, `running`, `wrunning`, `dark`), opening a route on either site and waiting until its screen settles, and the PASS / FAIL report.
- `routes.json`: one entry per route: `name`, `group` (A MCQ, B written, C content, D account; see section 7 of the plan), `path` (the new path under `/next/`, which is also the old hash after `#/`), `seed`, and optionally `final` (where the app ends up after a redirect), `direct: false` (reachable only through an old link) and `parity: false` (left out of the screenshot comparison). To add a route, add one entry here.
- `fixtures/running.json`: a running MCQ exam and a running written exam, in the old site's format (`startedAt` is set to the time of seeding).

## CI

`.github/workflows/exam-site.yml` builds both sites into `_site`, starts `server.mjs` on it, and then runs:

1. `npm run test:smoke -- --core`, `npm run test:compat` and `npm run test:perf`. If any of them fails, the build job fails and nothing is deployed.
2. `npm run test:smoke -- --routes` with `continue-on-error: true`. Routes that groups A to D have not ported yet fail here, and the log ends with the failing routes listed by group. Before the switch (phase 4), remove `continue-on-error` and run `npm run test:e2e` in place of both steps.

Chrome is already installed on GitHub's `ubuntu-latest` runners. On Linux the tests start it with `--no-sandbox`.
