# Learn: how LiveMCQ works (app.livemcq.com)

Hands-on notes from navigating the LiveMCQ web app end to end (logged-in account),
including a look at the network/API layer. This is the reference we use to decide
what to copy, what to skip, and what to do better for our Govt-IT clone in `live-it-mcq-website/`.

> All MCQ content in our repo stays byte-identical (see repo `CLAUDE.md`). Nothing
> here is copied from LiveMCQ's question bank — we only study their **product design**.

---

## 1. Who / what it is
- Product: **LiveMCQ** web app at `https://app.livemcq.com/app` (also Android/Desktop apps).
- Company: **CrackTech Ltd.** (footer in profile menu).
- Audience: Bangladeshi competitive-exam aspirants (BCS, bank, NTRCA/teacher, grade 9–20, nurse, bar council, IBA, etc.).
- The web app is a **Beta**: a first-run modal lists features that are **Desktop-app only**
  (offline video/audio download, Provisional Result, *Show All Answer*, *Show All Explanation*,
  Offline Section, Multiplayer Quiz Game).

## 2. Shell & navigation
- Single-page app. Left **sidebar**: Home, Saved/Bookmarks, Calendar/Routine, Search, Award/Merit.
- Top bar: dark-mode toggle, notifications bell, profile avatar.
- Home is three bands: **Exam Section**, **Study Section**, **Premium Section**, plus a
  **"Today's Activities"** summary (Total Live Exams / Remaining / Total Marks / Duration).

### Profile menu
Performance · Referral Program · Contact Support · FAQs · Terms & Conditions · About Us ·
Our Advisors · Our Platforms · Dark Mode · Settings · Logout.
**No single global "subscription/premium" purchase** here → premium is **per-course / per-content** (see §9).

## 3. Exam hierarchy
`Home → Exam category → Sub-category → Batch → Exam`

- **Exam categories**: Free weekly model test, 52nd BCS, Newcomers' BCS, Preli+Written combined,
  Subject Care, **Job Solution**, Bank recruitment, Teacher/NTRCA, Grade 9–20, Bar Council/BJS,
  Nurse/Midwifery, 51st Special BCS, IBA faculty-based.
- A category (e.g. **Job Solution**) opens a **sub-category grid**: BCS Job Solution [10th–51st],
  Bank, Private Bank, Primary (Revision), NTRCA (Revision), Job Solution [9th–13th grade],
  Job Solution [14th–20th grade], Other (Revision).
- A **sub-category/batch** page has: **Follow** button, upcoming/live **exam cards**, and a per-batch
  toolset: **Routine, Result, Archive, Favorite, Syllabus, Merit List, Wrong & Unanswered**
  (+ "Practice Quiz" on some cards).
- **Exam card** fields: date, OMR badge, title, Total marks, Duration, "Show More", Study materials (N).

## 4. Live exam flow (the core)
1. **Confirm dialog** — "Do you want to take the exam now?" shows Q count + time.
2. **Exam interface**:
   - Top bar: **"All Questions"** (a *Filter By* popup: All / Answered / Unanswered),
     **Submit**, a **subject filter** ("সকল বিষয়"), a **count-down timer**, an **"X of 80" answered counter**.
   - Questions render **vertically** (all on one scroll), options labelled **ক / খ / গ / ঘ**.
   - Selecting an option fills it blue and bumps the counter. A floating down-arrow jumps ahead.
   - **No going back after submit**; during the exam the warning says you can only leave by submitting.
3. **Submit confirm** → **"Rate This Exam"** (5 stars + optional feedback).
4. **Completion screen**: "Exam submitted". For **live** exams the **result is delayed** —
   it shows a **result-publish time** ("by 11am tomorrow") and the **next exam date**. (Instant results
   come from Archive/Quiz Master, not live exams.)

## 5. Review view — "প্রশ্ন দেখুন" / Archive
Each question has a button row:
- **উত্তর (Answer)** → highlights the correct option **green**.
- **Clock → "Question Analytics"**: a pie of **Total responders / Correct / Wrong / Didn't answer** (crowd stats).
- **ব্যাখ্যা (Explanation)** → a **modal** with rich content: text, **images/scans**, bullet points, **sources**.
- **Heart** → add to **Favorites** (Central Favorite).
- **Play (▶)** → **text-to-speech** of the question; a bottom audio player (prev / pause / next);
  **"Play All"** reads every question in sequence.
- Top: subject filter + "Play All".

## 6. Compass™ (personalised analytics / adaptive practice)
- **Dashboard**: overall readiness % per track (e.g. BCS), **"View Heat Map"** (topic mastery heatmap),
  **Smart Practice™** (General + **Weak Topics** adaptive sets).
- **Leaderboard**: tabs **Champion / Growth / Ibn Battuta / Engagement**, category dropdown + time range
  (Last 7 Days), ranked by **Readiness %** with medals + verified badges; your own row pinned.
- **More**: Target Settings, FAQ, Exit. (Marked "numbers still improving".)

## 7. Per-batch tools
- **Routine** (schedule), **Result**, **Archive** (past exams: search / Go-to-date / Filter by;
  each card → "View questions" or "Take exam"; status badge like *Unchecked*).
- **Syllabus** (per-batch text; often empty), **Merit List** (cumulative ranking table:
  Position / Name / Marks, searchable), **Favorite**, **Wrong & Unanswered**.

## 8. Study & Premium sections
- **Study**: Compass, **Video Section** (2,585 videos / 3,186 hrs; Home/Videos/Categories/Playlists;
  ratings; **"Premium"** badges), PDF Section, সংশোধনী পোস্ট (correction posts), Audio Section,
  Study Group, Book Store, **Vocabulary Booster Pro** (FREE badge), **Award Mania** (gamified awards).
- **Premium**: Smart Search, **Dynamic Info Panel** (live/updating current-affairs GK:
  Bangladesh / International / Recently-changed, with a refresh timestamp), Topic Guru,
  Job Solution (topic-based), Central Job Solution, Job Solution (authority/faculty), Wrong & Unanswered,
  Central Archive, Central Favorite, Central Results, তথ্যকল্লোল (info bank), **Quiz Master**.

### Quiz Master (most clonable feature)
A self-practice **quiz generator**:
- **Regular**: pick Category (multi-select subjects) · Question type (All Questions / …) · **Number of
  questions** (stepper) · **Duration** (editable) · **Negative mark** (editable, e.g. −0.5) · Start / Reset.
- **Custom**: **+ Add subject** opens a **topic tree** — Subject → era/section → subtopic, each node showing
  **subtopic count** + **total questions** and a **Select** / drill-down (`>`); it keeps a live
  **"Selected topics / Available questions"** count. Instant quiz, instant result.
- Topic taxonomy example: Bangla Literature = 39 subtopics / 11,853 Q; Bangla Grammar = 64 / 18,754;
  English Literature = 78 / 7,661. (Subject → section → subtopic → questions, counts at every level.)

## 9. Premium / monetisation model
- No global subscription toggle in-app; **premium is per-course and per-content**:
  video lectures carry **Premium** badges; course batches are **enrolled/"Followed"**.
- **Desktop app** unlocks power features (offline downloads, Show-All-Answer/Explanation,
  Provisional Result, Offline Section, Multiplayer Quiz).
- **Free on web**: taking exams, per-question Answer/Explanation/Analytics in archive, Quiz Master,
  Vocabulary Booster Pro.

## 10. Platform / API / tech (network layer)
Captured from Chrome network inspection while navigating:
- **Frontend**: SPA served from `app.livemcq.com/app`.
- **REST API** base `https://app.livemcq.com/api/`. Endpoints seen:
  - `GET /api/live-exam-session` — exam list/session.
  - `GET /api/video-master/categories?platform=1&page_size=20`
  - `GET /api/video-master/videos?platform=1&page_size=10&sort=1` (+ `&cursor=<uuid>` **cursor pagination**).
  - `POST /api/security/report` — client **anti-tamper telemetry** (see below).
  - Common params: `platform=1` (web), `page_size`, `sort`, `cursor` (UUID).
  - Auth is **token-based** (an unauthenticated same-origin `fetch` to `/api/...` fails) — not plain cookies.
- **Assets**: `assets.livemcq.com/media/uploads/...` and S3
  `elasticbeanstalk-ap-southeast-1-…s3.amazonaws.com/livemcq-files/...` → backend runs on
  **AWS Elastic Beanstalk, ap-southeast-1 (Singapore)**.
- **Analytics**: Microsoft **Clarity** (`j.clarity.ms/collect`) + **Google Analytics / Ads**
  (`G-YCDPFWHEMP`, `G-S41209C0DK`, `ga-audiences`).

### Anti-tamper / content protection (important)
Opening **Smart Search** after any script/DevTools interaction showed:
> "An external script or extension has modified the page, so questions are hidden. Close the extension and reload."
with a **Reload** button, and a `POST /api/security/report`. So LiveMCQ actively **detects extensions /
injected scripts / DevTools and blocks question rendering** to protect its paid content. (This is why their
questions can't be scraped casually — and a reason our clone's edge is that **we own our question bank**.)

---

## 11. One-line takeaways for our clone
- The valuable, reproducible core = **exam engine + review (answer/explanation/analytics/audio/favorite) +
  Quiz-Master-style topic/subtopic builder + per-batch tools (routine/result/merit/archive) + a
  Compass-style readiness/heatmap dashboard**.
- We **skip** what needs their backend/crowd/content: video/PDF/audio libraries, live crowd analytics,
  multiplayer, DRM, server merit lists.
- Our advantages: **we own the data** (no DRM needed, fully offline), **single-user** lets us do
  **spaced-repetition + self-grading written** (which LiveMCQ web doesn't), and we can make the
  Quiz-Master **subtopic-accurate** because our bank is topic/subtopic-tagged.
