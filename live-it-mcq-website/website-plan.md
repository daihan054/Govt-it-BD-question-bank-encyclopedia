# Website plan: same UI, bcs-console's technology

**Status: done.** All five phases are finished. The new site is live at the root, `/next/` is gone (a `/next/...` link shows the app's "এই পাতাটা নেই" page), and the first version is kept in `legacy/` for one release. The rest of this document is the plan as it was written; where it says "new site" or `/next/`, read "the site" and the root.

## 1. Goal

Rebuild the EXAM Live MCQ site in `live-it-mcq-website/` with the technology behind
[bcs-console](https://github.com/SangbitDas/bcs-console) ([live](https://bcs-console.vercel.app/)), so that it feels as smooth as that site, while:

- the UI stays as it is today: same screens, same layout, same colours, same Bengali text, same features;
- the site stays on GitHub Pages at `https://daihan054.github.io/Govt-it-BD-question-bank-encyclopedia/`, built and deployed by GitHub Actions on every push to `main` (no Vercel);
- the question bank stays in the repo's Markdown files, which remain the only source of truth;
- no user loses progress: results, practice, written grades, drafts, favourites, settings, class progress and deleted-exam records all carry over;
- all work happens on `main`, with no long-lived branch. While it is being built, the new site is published next to the old one at `https://daihan054.github.io/Govt-it-BD-question-bank-encyclopedia/next/`, and the old site stays live at the root. When everything is approved, the new site moves to the root and `/next/` is removed (section 8).

bcs-console is GPLv3. We copy its **choices** (libraries, patterns), never its code, styles or assets.

## 2. What we have today

| Part | Today |
|---|---|
| App | `app.js` (about 1760 lines of vanilla JS), `app.css` (142 lines), `index.html`; hash routes (`#/topic/...`), full re-render of `<main>` on every route |
| Data build | Python: `bank.py`, `notes.py`, `scripts/build_site.py`, `scripts/build_exam.py` read the Markdown and write `data/*.json` |
| Data size | `bank.json` 3.6 MB (MCQs without explanations), `data/explanations/<topic>.json` loaded when opened, `handnotes.json` 11 MB, `answers/` 8.4 MB, `written.json` 1.4 MB, `suggestions.json` 752 KB, 39 MB of images |
| User data | `localStorage` key `livemcq-state-v1` (`results, practice, written, writtenResults, drafts, bookmarks, settings, course, deleted`); Google sign-in with Firebase Auth, progress in Firestore under `users/<uid>/` (`cloud.js`, `firestore.rules`) |
| Merge rules | `mergeProgress`, `mergeCourse` (furthest watched time, `done` sticks), `deleted` tombstones (union) |
| Rendering | `marked` + KaTeX from `vendor/`, YouTube IFrame API for classes, Google Drive for the rest |
| Local mode | `serve.py` (+ `start-exam.command` / `.bat`): same app served from disk, progress written to `tracker/` files through `/api/...` |
| Deploy | `.github/workflows/exam-site.yml`: Python build into `_site`, `upload-pages-artifact`, `deploy-pages` |
| Tests | headless Chrome (puppeteer-core) scripts kept outside the repo: course/YouTube progress, ticks and deletes, explanations (21 + 9 checks) |

### Why it does not feel smooth

1. Every route rebuilds the whole page from an HTML string, so lists flash and scroll position is lost.
2. Long lists (a topic's "সব প্রশ্ন", search results, exam history) are rendered in full: hundreds of cards at once.
3. Big JSON files are fetched whole before anything shows (`handnotes.json` 11 MB).
4. Images load at full size with no placeholder, so the page jumps.
5. No transitions: options, modals and progress bars change instantly.
6. Fonts fall back to whatever the system has (Segoe UI / Nirmala UI), so Bengali text looks different on each device.

## 3. Target technology

| Need | bcs-console uses | We use | Notes |
|---|---|---|---|
| Framework | Expo SDK + React Native for Web + React 19 + TypeScript | same | web only at first; Android later is possible from the same code |
| Routing | expo-router | expo-router | file-based routes, real URLs instead of `#/` |
| Styling | NativeWind (Tailwind) | NativeWind | our colours from `app.css`, not theirs (section 5) |
| Server data | TanStack Query | TanStack Query | caches each topic's JSON, no re-fetch on back navigation |
| Client state | Zustand + persist | Zustand + persist | replaces `STATE` + `Store`; same `localStorage` key and shape |
| Long lists | FlashList | FlashList | virtualised question lists, search, history |
| Animation | Reanimated + Gesture Handler | same | option press, answer reveal, modal sheet, progress bars, tick badge |
| Images | expo-image | expo-image | lazy, fixed size from build-time width/height, fade-in |
| Fonts | expo-font, Noto Sans Bengali | same | self-hosted, preloaded, same look on every device |
| Maths | KaTeX | KaTeX | inside a DOM component (`'use dom'`) together with `marked` |
| Splash | expo-splash-screen | same | shown until fonts and the topic index are ready |
| Backend | Supabase | **Firebase (kept), behind an adapter** | decision D1 below |
| Hosting | Vercel | **GitHub Pages** | `expo export -p web`, deployed by our workflow |

## 4. Decisions

**D1. Keep Firebase or move to Supabase?** Recommendation: **keep Firebase for the launch.**
- Every signed-in user's progress already lives in Firestore in a shape the new app can read unchanged, so nobody has to migrate anything.
- Supabase's gains (SQL, leaderboards, analytics across users) are not features we have today; the smoothness comes from the front end, not the database.
- All storage goes through one `SyncProvider` interface (`load()`, `save(patch)`, `deleteResults(files)`, `onAuthChange()`), so Supabase can be added later as a second provider. If we do, the migration runs in the user's own browser: after Google sign-in, read `users/<uid>` from Firestore, merge, write to Supabase, mark `migrated`. No admin key is ever needed.

**D2. Keep the local mode (`serve.py`)?** Recommendation: **yes.** A `LocalServerProvider` talks to the same `/api/...` endpoints, and `serve.py` serves the built `dist/` instead of `index.html` + `app.js`. `start-exam.command` / `.bat` build `dist/` once if Node is installed, and otherwise download the latest build from GitHub Pages.

**D3. URLs.** Use real paths (`/topic/c-programming/Pointers`) with expo-router's `web.output: "single"`. GitHub Pages has no rewrites, so a `404.html` that loads the app serves every deep link, the usual way to host a single-page app there. The root layout reads an old `#/...` hash and replaces it with the new path, so bookmarks and shared links keep working.
- While building: `experiments.baseUrl` is `/Govt-it-BD-question-bank-encyclopedia/next`. GitHub Pages uses one `404.html` for the whole site, so the root `404.html` is the new app's `index.html` plus a two-line guard: a path under `/next/` starts the new app, and any other missing path goes to the old site's home page.
- After the switch: `experiments.baseUrl` is `/Govt-it-BD-question-bank-encyclopedia`, and a `/next/...` link redirects to the same path without `next/`.

**D4. Folder layout.** The new app lives in `live-it-mcq-website/` next to the old one until the switch:

```
live-it-mcq-website/
  package.json, app.json, tailwind.config.js, tsconfig.json, babel.config.js, metro.config.js
  src/app/            expo-router routes (one file per screen)
  src/components/     Tile, Card, QuestionCard, OptionButton, Modal, Band, Pill, Tick, ProgressBar, Markdown (DOM), YouTubePlayer (DOM)
  src/state/          Zustand store, merge rules, SyncProvider + Firebase / LocalServer providers
  src/data/           typed loaders (TanStack Query) for the JSON chunks
  src/lib/            pure helpers ported from app.js (scoring, ticks, scopes, Bengali digits, dates)
  public/             fonts, vendor CSS; the Python build writes data/ here (images come from the old site until the switch)
  scripts/            Python data build (kept), youtube_ids.py (writes src/lib/youtube.ts)
  tests/              headless Chrome acceptance tests (moved into the repo)
  legacy/             app.js, app.css, index.html after the switch, kept for one release
```

## 5. Keeping the UI exactly as it is

1. **Tokens.** Every CSS variable in `app.css` becomes a Tailwind colour with a dark variant: `bg #f4f6fb / #11141c`, `card #fff / #1a1f2b`, `ink #1c2434 / #e6e9f2`, `mut #6b7488 / #9aa3b8`, `line #dde2ee / #2e3547`, `blue #2336b8 / #6f83ff`, `soft #eef1ff / #232a45`, `ok #14804a / #4cd08a`, `okbg`, `no`, `nobg`, `warn`. Radii (8, 12, 99), paddings and the 980 px content width carry over as they are.
2. **Components.** Each repeated piece of markup in `app.js` (`.top`, `.band`, `.grid` + `.tile`, `.card`, `.q`, `.qhead`, `.opt`, `.pill`, `.star`, `.t` tables, `.modal`, `.citem`, `.scopehist`, the `✓` badge) becomes one component with the same look.
3. **Text.** All Bengali strings are copied from `app.js` as they are, into `src/lib/strings.ts`.
4. **Check.** For every route, a script takes a screenshot of the old site and of the new one at 390 px and 1200 px width, light and dark, and reports the pixel difference. A screen is done when the difference is only font smoothing and the new animations.

Smoothness is added on top, without changing the design: a short fade/slide between screens, a press effect on options and tiles, an animated answer reveal and progress bars, a bottom-sheet modal on phones, skeleton placeholders while a topic loads, and scroll position kept on back navigation.

## 6. Data pipeline

The Markdown stays the source. The Python build keeps doing the parsing (no change to `bank.py` / `notes.py` rules) but writes smaller pieces into `public/data/`:

| File | Content | Loaded |
|---|---|---|
| `index.json` | topics, subtopics, counts, exam list, written topics, notes list, course list | at start (small) |
| `mcq/<topic>.json` | that topic's MCQs, no explanations | when a topic, exam or search needs it |
| `explanations/<topic>.json` | explanations of that topic | when one is opened (already done) |
| `search.json` | id + plain text of every question and option | on the search screen only |
| `written/<topic>.json`, `answers/<topic>.json` | written questions and their answers | per topic |
| `handnotes/<id>.json` | one hand note (splits today's 11 MB file) | per note |
| `suggestions/<id>.json`, `viva/<id>.json` | one sheet each | per sheet |
| `images.json` | width and height of every image | at start, so images never make the page jump |

The workflow builds this first, then runs `expo export`, so the JSON and images go into `dist/` with the app.

## 7. Screens to port

All current routes, grouped the way they will be split between agents:

- **MCQ (group A):** `/` home, `subjects`, `topic/:topic/:sub?`, practice and exam runner, `result/:file`, `results` (history, deletes), `custom`, `quiz`, `search`, `wrong`, `favorites`, `exam/:id`, `compass`, `awards`.
- **Written (group B):** `written`, `wsubjects`, `w/:topic`, `wread`, `wrunning`, `wgrade`, `wresult`, `wcustom`, `wdue`, `wweak`, `wrepeat`, `wnew`.
- **Content (group C):** `course/:n` (YouTube + Drive player, watch progress), `routine`, `handnotes`, `hn/:id`, `suggestions`, `sg/:id`, `viva`, `vv/:id`, `jobs`, `job/:id`, `info`.
- **Account (group D):** `profile` (Google sign-in, export / import, settings, dark mode), sync status.

Behaviour that must stay identical, because saved data depends on it: result file names, `res.scope = {topic, sub}` and the legacy title match, `examSubs` / ticks / `topicDone`, scoring and negative marking, `mergeProgress`, `mergeCourse`, `deleted` tombstones, the `ytRecord` save on pause / tab hide, the `LIVEMCQ` hooks used by the cloud layer.

## 8. Build and deploy (GitHub Pages)

`.github/workflows/exam-site.yml` keeps its trigger (push to `main`), permissions and deploy job. Every push to `main` publishes both sites, with no manual step and no extra branch.

**While the new site is being built (phases 0 to 3):**

1. `actions/checkout@v4`
2. `actions/setup-python@v5` (3.12), then `python live-it-mcq-website/scripts/build_site.py _site`: the old site, unchanged, at the root
3. the new data build writes the per-topic JSON (section 6) into `live-it-mcq-website/public/data/`. Images are not copied twice: the new app loads them from the old site's `repo/...` paths at the root.
4. `actions/setup-node@v4` (Node 22, npm cache on `live-it-mcq-website/package-lock.json`), then `npm ci`
5. `npx expo export -p web --output-dir ../_site/next`, then write the root `404.html` (D3)
6. a test step: serve `_site`, run the old suite against `/` and the new acceptance tests against `/next/`; the deploy stops if one fails
7. `actions/upload-pages-artifact@v3` with `_site`; the deploy job is unchanged

A new question pushed to `main` shows up on both sites, because both are built from the same Markdown.

**At the switch (phase 4):** step 2 stops building the old app, step 5 exports to `_site` itself, the images move under the new app, and the redirect from `/next/...` is added. That change is one commit on `main`; reverting it brings the old site back.

## 9. Tests (acceptance)

The existing headless Chrome checks move into `tests/` and must pass on the new build before the switch:

- course: YouTube vs Drive player, progress saved every 30 s and on pause / tab hide, resume after reload, merge from another device, end of video marks the class done, sidebar percentage;
- ticks: a subtopic's tick only once every one of its questions was answered in its subject exams, "বাকি N টি দিয়ে পরীক্ষা দিন" on the list and on the result, chapter and "সব প্রশ্ন" ticks, tick stays while one exam is left, deletes per row and per subtopic;
- explanations: open, code and tables render, no HTML left, only the opened topic's file is fetched;
- data: question and answer counts equal the Python build's counts; every image path resolves;
- old links: every `#/...` route redirects to its new path;
- old data: a `localStorage` snapshot from the current site loads with nothing lost;
- visual: screenshot comparison per section 5;
- speed budget (mobile, throttled 4G): first screen under 2 s, JavaScript under 400 KB gzipped, no layout shift from images.

## 10. What you have to do by hand

With D1 = keep Firebase: **nothing**, apart from reviewing and saying "commit push". The Google sign-in already allows `daihan054.github.io`.

Only if we later move to Supabase: create a Supabase project, turn on Google sign-in there (needs a Google Cloud OAuth client), and run `supabase login` on your Mac. The public `anon` key may go in the repo; the `service_role` key must never be pasted into chat or committed.

Only if you want an Android app later: an Expo account (`eas login`).

## 11. Phases

| Phase | Work | Who | Done when |
|---|---|---|---|
| 0. Scaffold | Expo app, expo-router with the `/next` base URL, NativeWind with our tokens, fonts, splash, root layout with the top bar and hash redirect, the workflow from section 8 building it into `_site/next/` | 1 agent | an empty shell is live at `.../next/` and the old site still works at the root |
| 1. Foundations | TypeScript types for every JSON file, new data build (section 6), Zustand store with the same key and shape, merge rules ported with unit tests, `SyncProvider` interface, shared components (section 5) | 1 agent | old `localStorage` snapshot loads; components match screenshots |
| 2. Screens | groups A, B, C, D from section 7, plus E: tests and CI from section 9 | 5 agents in parallel | each group's screens pass their tests and visual check |
| 3. Join | join the agents' work into `main`, full test run, speed budget, fix gaps | 1 agent + review | every test in section 9 passes |
| 4. Switch | the switch steps from section 8: the new build goes to the root, `/next/` redirects there, the old files move to `legacy/`, `serve.py` and `README.md` are updated | 1 agent, after your OK | the root passes every test; old `#/...` and `/next/...` links work |

## 12. Can this be split across several agents?

Yes, but not from the start.

- **Phases 0 and 1 must be done by one agent, in order.** They fix the folder layout, the data types, the store shape and the shared components. If several agents start before these exist, each invents its own version and the merge fails.
- **Phase 2 splits well into 5 agents**: A (MCQ), B (written), C (content and course), D (account and sync), E (tests and CI). They touch different route files and only read the shared foundations. Each works in its own local git worktree, so they do not overwrite each other's files. The worktrees are joined into `main` on this Mac and only `main` is pushed, so no extra branch ever appears on GitHub.
- **Phase 3 is one agent again**, which joins the work and fixes what the others could not see.

Rough effect: phase 2 is about 70 % of the work, so running it in parallel cuts the total time to roughly half, at the cost of more tokens (each agent has to read the foundations and the part of `app.js` it ports). A multi-agent workflow runs only when you ask for one, for example with the words "use a workflow".
