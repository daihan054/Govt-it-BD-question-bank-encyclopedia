# v4: the new presentation layer (`/v4/...`)

Same data, logic, progress store, sync and security as v3; only the screens are new. Plan: `v4-plan-draft1.md` plus the coordinator addendum. v4 is the main site since the cut-over (2026-12-29): every path outside `/v4` opens its `/v4` page (ARCHITECTURE.md 14).

## How it loads (bundle budget)

- `src/app/v4/index.tsx` and `src/app/v4/[...path].tsx` are the only route files. Each does `lazy(() => import('@/features/v4/App'))`, so **everything under `src/features/v4/` is one lazy chunk**, loaded on the first `/v4` visit.
- Never import a `features/v4` module from outside `features/v4` (and never from `_layout.tsx`): it would pull v4 code into `__common`.
- Metro moves any module that two lazy chunks share into `__common`, which every page loads (400 KB gzip budget, `npm run test:perf`). Importing a v3 module that today only one v3 route chunk uses (for example a hook you extract) moves it into `__common`. Check `test:perf` after such an import; if it goes over, load that piece with `lazy()`/`import()` inside v4 or keep the hook inside the v3 component's own module. Headroom at the foundation commit: about 1.6 KB.
- `src/lib/v4paths.ts` (builders, `matchV4`, `crumbsOf4`, `tabOf`) is v4-only. The navigation seams that shared code uses (`homePath`, `examPath`, `wexamPath`, `resultPath`, `wresultPath`, `historyPath`, all `(mode, ...)`) live in `src/lib/uiMode.ts` and are re-exported by `v4paths.ts`. Use them with `getMode()` in shared code; the v3 branch returns the old strings byte for byte.
- The root layout sets `getMode()` to `'v4'` on `/v4` paths, hides the v3 top bar and path bar there, and still renders the settings drawer and the dialog host. `cancelExit(kind, 'v4', ...)` returns the `/v4` twin of the v3 answer.

## Adding a screen

1. Your area's `index.ts` (`mcq`, `exam`, `written`, `wexam`, `home`, `library`, `account`) exports `screens: ScreenMap`. Replace the `placeholder(...)` entry for your key with a `ScreenDef`:

```ts
import type { ScreenMap } from '../shell/types';
import { CareSubjects } from './CareSubjects';

export const screens: ScreenMap = {
  'mcq.care.subjects': { Screen: CareSubjects, width: 'grid' },
};
```

2. `ScreenDef`: `Screen` (gets `{ params, path }`), `title?` (string or `(params) => string`, only when the breadcrumbs give none), `width?` (`'read'` 1120 px default, `'grid'` 1280 px, `'doc'` 900 px for one long running text, `'full'`), `scroll?` (`'own'` when the screen scrolls itself: `ListPage`/FlashList, or a focus route with `ExamFrame`).
3. Keys and params come from `matchV4` (`src/lib/v4paths.ts`, `V4Key`, `V4Params`):

| Key | Path | Params |
|---|---|---|
| `home` | `/v4` | |
| `mcq.hub` / `written.hub` | `/v4/mcq`, `/v4/written` | |
| `{mcq,written}.{care,read}.subjects` | `/v4/mcq/care` | |
| `{mcq,written}.{care,read}.subject` | `/v4/mcq/care/<topic>` | `topic` |
| `{mcq,written}.{care,read}.sub` | `/v4/mcq/care/<topic>/<sub>` | `topic`, `sub` (MCQ: `''` = all; written: `''` = others, `*` = whole subject) |
| `{mcq,written}.jobs` | `/v4/mcq/jobs?sort=old\|added&cat=<JobCat>&year=<yyyy\|none>&by=<exam taker>` | `sort` (`new` default); `cat`, `year` and `by` are read by `jobs/useJobFilters.ts` |
| `{mcq,written}.job` | `/v4/mcq/job/<name>` | `name` (may hold `/`) |
| `exam.run` (focus) | `/v4/exam` | |
| `exam.result` / `wexam.result` | `/v4/result/<file>`, `/v4/wresult/<file>` | `file` |
| `exam.history` | `/v4/results` | |
| `wexam.run` (focus) | `/v4/written/exam` | |
| `account.search` / `profile` / `admin` | `/v4/search`, `/v4/profile`, `/v4/admin` | |
| `account.weak` | `/v4/weak/mcq\|written` | `kind` |
| `account.course` | `/v4/course[/<n>]` | `n` |
| `library.home` | `/v4/library`, `/v4/study` | |
| `library.handnotes` / `hnGroup` / `handnote` | `/v4/handnotes`, `/v4/hn/<group>[/<id>]` | `group`, `id` |
| `library.suggestions` / `suggestion` | `/v4/suggestions` (`/v4/sg`), `/v4/sg/<id>` | `id` |
| `library.viva` / `vivaDoc` | `/v4/viva` (`/v4/vv`), `/v4/vv/<id>` | `id` |
| `flash.home` / `flash.review` | `/v4/flashcards`, `/v4/flashcards/review[/<topic>]` | `topic` (review of one subject) |
| `dev.kit` | `/v4/dev/kit` | (foundation's gallery) |

Unknown `/v4/...` paths show the v4 not-found screen ("This page doesn't exist").

4. Build every link with the `v4paths.ts` builders (`v4McqCare(topic, sub)`, `v4WCare`, `v4McqRead`, `v4WRead`, `v4McqJobs(sort)`, `v4McqJob(name)`, `v4Result(file)`, `v4Hn(group, id)`, `v4Sg`, `v4Vv`, `v4Course(n)`, `v4FlashReview(topic)`, `V4_*` constants) or `toV4(v3Path)`. Never hand-build a path with a name in it.

## Custom Exam (`custom/`)

- Pages: `McqCustom` (`/v4/mcq/custom`, key `mcq.custom`, root `v4-cx-mcq`) and `WCustom` (`/v4/written/custom`, key `written.custom`, root `v4-cx-written`), registered in `custom/index.ts`. Reached from the hub row `hub-custom` and the side-nav items `v4-nav-mcq-custom` / `v4-nav-w-custom`.
- Parts: `SubjectPicker` (step 1: `cx-search`, `cx-all`, `cx-clear`, `cx-subj-<topic>` checkboxes with `aria-checked` true / false / mixed, `cx-expand-<topic>`, `cx-sub-<topic>-<i>`), `CountPicker` (step 2: `cx-preset-<n>`, `cx-minus`, `cx-count`, `cx-plus`, `cx-split-mixed` / `cx-split-equal`, MCQ `cx-prefer`), `SummaryBar` (step 3: `cx-summary`, `cx-start`). Hooks: `useCustomSubjects(kind)`, `useCustomDraft(kind)`, `useMcqPools` / `useWrittenPools`. Every string is in `custom/copy.ts` (`CX`).
- Contract: `src/lib/customExam.ts` (pure, tested in `customExam.test.ts`): `CustomPick`, `CustomDraft`, `CUSTOM_PRESETS`, `CUSTOM_MAX`, `CUSTOM_DEFAULT`, `clampCount`, `allocate`, `pickCustom`, `inPicks`, `customTitle`, `cleanDraft`. Change a signature only together with all its users.
- The draft (picks, count, spread, prefer) lives in `localStorage` under `livemcq-custom-mcq` / `livemcq-custom-written`, this device only, read back through `cleanDraft`.
- Start: MCQ `startExam({ id: 'custom', ... })` -> `/v4/exam`; written `startWritten({ id: 'w-custom', ... })` -> `/v4/written/exam`. Results and history treat them like any other exam.
- Suite: `tests/v4-custom.mjs` (`npm run test:v4-custom`).

## Rating (`rating/`)

The user's rating, rank and points. The rules, formulas and rank thresholds are in `src/lib/rating.ts` and ARCHITECTURE.md 8.1. The rating is worked out from the saved results and the memorized marks and stored nowhere: never save, sync or copy a rating number, read it from `useRating()`.

Marking a question memorized pays 1 point, at most 20 a day (`MEMO_DAY`) and 100 between two rated exams (`MEMO_BETWEEN`). A question already answered correctly in an exam pays nothing, and unmarking takes the point back. Marks do not count for the streak or as a rated exam.

Import from `../rating`:

| Export | Props / result | Shown in | testIDs |
|---|---|---|---|
| `useRating()` | `Rating` or `null` until the progress has loaded: `rating`, `max`, `rank`, `maxRank`, `next`, `progress`, `exams`, `started` (a rated exam or a paying mark exists), `memo` (`points`, `today`, `left`, `limit`: `'day'`, `'exam'` or `null`), `streak`, `today`, `entries` (exams only, oldest first), `steps` (`RatingStep[]`: rated exams and days of marks, oldest first), `byFile` (by result file), `known` | | |
| `useMyName()` | the Profile name, else the Google name | | |
| `RatingHero` | none | Home, beside Exam History under the greeting (`rating-greeting`, drawn by `Home`): rating, next rank, streak, last change (an exam or marks), today's points from memorizing | `rating-hero`, `rating-value`, `rating-next`, `rating-streak`, `rating-memo` |
| `ExamRatingChip` | `questions`, `topics` (number of subjects), `written?`, `ids` (question ids, for the fresh share) | the running MCQ and written exam | `exam-rating` |
| `RatingChange` | `file` (the result's file name) | the MCQ and written result; a new rank is celebrated once, right after the exam (kept in memory, not stored) | `rating-change`, `rating-delta`, `rating-promoted`, `rating-why` |
| `RatingGraph` | `steps` (pass `rating.steps`), `height?`, `testID?` | Exam History | `rating-graph` |
| `RankLadder` | none | Profile: every rank with its threshold | `rank-ladder`, `rank-row-<key>` |
| `RankIcon` | `rank` (key), `size?` (20), `testID?` | beside a rank or name, such as the left pane's rank line (`acct-rank`) | `rank-icon` |
| `RankText` | `rank` (key), the `T` props except `tone` | any name, rank title or rating number | |
| `rankColor(key, alpha?)` | the CSS colour from `--rank-<key>` (`src/global.css`) | strokes, fills, tints | |
| `signed(n)` | `+12`, `−5`, `±0` | points, such as those in an Exam History row (`hist-delta`) | |

- Put a rank colour on text only over `bg`, `card`, `soft` or `raised`, where it passes AA; never show a rank by colour alone.
- Before anything has counted (`started === false`) show an invitation, not zeros. With marks but no exam the rating is shown, so do not test `exams` for this. An entry with `rated: false` did not count.
- Motion is short and off under `prefers-reduced-motion`; decorative SVG is `aria-hidden`.
- Exam History is the first item of the left pane (`v4-nav-history`) and the top left card on Home (`v4-home-history-card`).
- Suite: `tests/v4-rating.mjs` (`npm run test:v4-rating`).

## Flashcards (`flash/`)

- Pages: `FlashHome` (`/v4/flashcards`, key `flash.home`, root `flash-home`) and `FlashReview` (`/v4/flashcards/review[/<topic>]`, key `flash.review`, root `flash-review`), registered in `flash/index.ts`. Crumbs: MCQ hub > Flashcards > Review; tab MCQ. A subject's name comes from `tn(topic)` (`src/lib/bn.ts`).
- Data: `useDeck()` (`src/features/flash/useDeck.ts`) gives `cards` (`null` while `ids.json` loads), `counts`, `week` (7 days, 0 = today), `topics`, `today`, `failed` / `retry`, `queue(topic?)`, `answer(card, right)`, `hide(card)`, `restore(card)`. It follows the question source setting and drops ids the bank no longer has. The schedule is `src/lib/flashcards.ts` (ARCHITECTURE.md 14, Flashcards); the only write is `saveCard` through those actions.
- Review session: snapshot `queue(topic)` at the start and show the first `SESSION_SIZE` (20); never re-derive the queue from the live deck after an answer. Call `answer()` once per showing; a wrong card comes back `AGAIN_GAP` (3) cards later through `requeue`. Continue takes a fresh snapshot. Keyboard on desktop: 1-9 or a-i pick an option, Enter or Space = Next, H = hide.
- testIDs start with `flash-` (overview: `flash-due`, `flash-start`, `flash-stat-*`, `flash-forecast[-<i>]`, `flash-topic-<topic>`, `flash-empty`, `flash-caught-up`, `flash-hidden`, `flash-restore-<id>`, `flash-how`; review: `flash-progress`, the question `flash-q` with options `flash-q-opt<i>`, `flash-verdict`, `flash-next-due`, `flash-next`, `flash-hide`, `flash-explain`, `flash-done`, `flash-done-right`, `flash-done-wrong`, `flash-continue`, `flash-back`, `flash-none`). Outside the area: `home-flash` / `home-flash-start` on Home, `v4-nav-flash` and `v4-nav-flash-badge` (due count, not drawn at 0) in the side navigation, `mcq-hub-flash` on the MCQ hub, `result-flash` / `result-flash-review` on an MCQ result with wrong answers.
- Suite: `tests/v4-flash.mjs`.

## Layout rules

- Every page except Home (its H1 is the greeting) starts with `PageHeader` (`shell/PageHeader.tsx`): `title` (the only H1), optional `chip` (`<SourceChip kind="mcq" />` on MCQ pages, `kind="written"` on written pages), `actions`, `overline`. It draws the breadcrumb line (`crumbsOf4`) under the H1; it is not a fixed bar.
- The shell gives the page scroll container, gutter (16 px phone / 24 px desktop) and width. Do not wrap your screen in v3 `Page`. `v4.css` caps running text in a `.md` (paragraphs, lists, quotes) at 860 px; tables, code and images use the full card.
- Phone and tablet (< 1024 px): 52 px top bar (Up = parent crumb, title, Search, ⋯ with theme / settings / account) and the 56 px bottom tabs (hidden on focus routes and while a text field has focus). Desktop: the 248 px side navigation (Exam History first, then Home and the groups; section ticks, account and rank, theme, settings).
- Focus routes (`exam.run`, `wexam.run`) get no shell chrome: draw `ExamFrame` (`shell/ExamFrame.tsx`) and set `scroll: 'own'`. Fixed bars: 52 top + 64 bottom on phones; desktop has a sticky 300 px right panel in a frame of up to 1280 px, and the question column fills the space beside it.
- Every pressable is at least 44×44 px (kit components already are). Inline links in running text are exempt only inside Markdown (`.md`) or an element with `data-inline`.
- Text only through `T` / `Title`; secondary text uses `tone="sub"` (passes AA); never v3 `mut` for small text.
- Lists: `ListRow` inside `ListGroup` (whole row tappable, 56 px). State: `StatusBadge` everywhere (none / partial % / done ✓), from the existing tick hooks; no hard-coded counts.
- Loading: kit skeletons; a failed query: `ErrorState onRetry={query.refetch}` (not an empty state).
- Feedback after an action: `toast('Deleted')`.
- Dialogs: keep `ask()` / `tell()` (`src/state/dialog.ts`); never `window.confirm`.
- Strings: your area's own `copy.ts`; kit and shell strings are in `kit/copy.ts` (English, the v3 words).
- No `dangerouslySetInnerHTML`, no new npm package, no edits to security files (see repo `CLAUDE.md`). Markdown goes through `components/Markdown` (or `features/content/LongMarkdown`); `v4.css` sets its reading type (17/1.8, 18 on desktop).

## Kit (`src/features/v4/kit`, import from `../kit`)

| Component | Props |
|---|---|
| `T` | `v` (`caption label body read titleS title h1 display`), `tone` (`ink sub blue ok no warn white inverse`), `b`, `className`, Text props |
| `Title` | `level` 1 (page, only via `PageHeader`) / 2 (section) / 3 (card) |
| `Btn` | `variant` (`primary secondary ghost danger`), `size` (`md` 44 / `lg` 52), `icon`, `href`, `full`, `disabled`, `onPress`, `testID` |
| `IconBtn` | `icon`, `label` (required), `onPress` or `href`, `tone`, `selected`, `testID` (44×44) |
| `Icon` | `name` (`ICONS`), `size`, `tone`, `filled`, `strokeWidth` |
| `Card` | `tone` (`card ok warn no soft`), `pad`, View props |
| `Section` | `title`, `action`, `testID` |
| `ListRow` | `title`, `meta`, `href` or `onPress`, `status` (`{done, progress}`), `right`, `icon`, `chevron`, `label`, `testID` |
| `ListGroup` | children rows, hairlines between |
| `StatusBadge` | `done`, `progress` (0..1), `size` (`sm md`), `showPct`, `testID`; aria-label "Done" / "45 % done" / "Not started"; `statusLabel`, `statusPct` |
| `Meter` | `value` (0..1), `label`, `valueText`, `tone` (`blue ok no warn`), `testID` (role progressbar) |
| `Segmented` | `options` (`{value, label, testID}`), `value`, `onChange`, `label`, `full`, `testID` (radiogroup) |
| `SearchField` | `value`, `onChangeText`, `label`, `placeholder`, `onSubmit`, `testID` (default `find`), clear button `<testID>-clear` |
| `Pager` | `page` (1-based), `pages`, `onPage`; ids `prev`, `next`, `pageno` |
| `Chip` / `Tag` / `SourceChip` | `Chip`: `label`, `tone`, `selected`, `onPress` / `href`; `Tag`: `label`, `tone` (not pressable); `SourceChip`: `kind` (`mcq` / `written`), opens settings |
| `Disclosure` | `title`, `open`/`onToggle` or `defaultOpen`, `right`, `lazy`, `testID` (`<id>-head`, `<id>-body`) |
| `Sheet` | `visible`, `onClose`, `title`, `testID` (shared `Modal`: bottom sheet under 600 px) |
| `CountSheet` | `visible`, `onClose`, `title`, `total`, `initial`, `timeLabel(n)` (use `timeText` from `features/v3/CountDialog`), `note`, `onConfirm(n)`; ids `v4-count-{all,some,n,minus,plus,q<N>,time,cancel,ok}` |
| `StickyActionBar` | children (sticky at the page bottom on phones) |
| `EmptyState` / `ErrorState` | `title`, `note`, `action` / `onRetry` |
| `SkeletonRows`, `SkeletonPage`, `SkeletonCard`, `SkeletonText`, `Skeleton` | loading placeholders |
| `toast(text, tone?)`, `ToastHost` | the shell already renders `ToastHost` |
| `MemoToggle` | `id`, `testID` (default `memo`), `full`, `quiet`; role switch, writes `memo` through `toggleMemo`; its toast says the point earned or taken back, the limit that is met, or a new rank (`quiet`: no toast) |
| `McqQuestion` | `n`, `question`, `options`, `mode` (`practice exam read review`), `selected`, `answer`, `chosen`, `reveal`, `answerText`, `onSelect`, `topicLabel`, `tags`, `conflict`, `starred`/`onToggleStar`, `imageSizes`, `after`, `footer`, `testID` (options `<id>-opt<i>` with `data-state` none/sel/right/wrong; read mode options are not pressable); on desktop short options stand in two columns |
| `WrittenQuestion` | `n`, `question`, `tags`, `answer` (node, in a disclosure), `answerLabel`, `open`/`onToggle`, `starred`/`onToggleStar`, `footer`, children, `testID` |
| tokens | `useLayout()` (`phone tablet desktop`), `useDesktop()`, `BP`, `BAR`, `WIDTH`, `SPACE`, `ELEV`, `TYPE` |

Shell parts for screens: `PageHeader`, `Crumbs4`, `useCrumbs4`, `ExamFrame` (`title`, `timer {text, low}`, `onCancel`, `answered`, `total`, `onOpenNav`, `onSubmit`, `submitLabel`, `side`; ids `exam-head`, `cancel`, `timer`, `count`, `submit`), `TimerPill`, `NavGrid` (`total`, `answered(i)`, `current`, `onJump`; ids `qnav-<i>`), `NavSheet`, `useShell()` (theme, settings, account, course / admin).

`/v4/dev/kit` shows every component live.

## Tests

- `tests/v4-kit.mjs`: `PHONE`, `DESKTOP`, `openV4(page, path)`, `noHScroll`, `tapTargets(page, root?)`, `chrome` (bar heights), `timerInView`, `focusRing`, `contrast(page, selectors)`, `isDarkUi`, `h1Count`, `bundleMarks`, `dataJson(file)`, `issues`, `has`, `textOf`, `pathOf`. Use with `harness.mjs` (`launch`, `newPage({ seed, course, ...PHONE })`, `reporter`, `noNativeDialogs`, `dialogOk`).
- Every suite: phone 390 and desktop 1280, no sideways scroll, tap targets, one H1, title, dark pass, no console errors or failed requests; expected counts from the built `data/*.json`.
- `tests/v4-width.mjs` (`npm run test:v4-width`): at several desktop widths the content fills the area and nothing overflows its card.
- `tests/v4-rating.mjs` (`npm run test:v4-rating`): the rating on every screen that shows it; its part `memo` covers the points from memorizing.
- `tests/v4-flash.mjs`: Flashcards, its overview and review session, and the Home card, side navigation badge, MCQ hub row and result banner.
- Scripts exist for `test:v4-shell`, `-mcq`, `-exam`, `-written`, `-wexam`, `-home`, `-library`, `-account`, `-a11y`, `-parity` (create your `tests/v4-<area>.mjs`). Your port: see the plan (8801–8807).
- `tests/v4-shell.mjs` (foundation) and the `V4` group of `tests/routes.json` cover the shell; `smoke --routes` opens every V4 route too. Phase 1 agents do not edit `routes.json`, `package.json`, `harness.mjs` or `_layout.tsx`.
