# Plan: a better-than-LiveMCQ site for Govt IT job prep

Goal: take the existing local app in `live-it-mcq-website/` and make it match **and beat** LiveMCQ
(see `learn-live-mcq-clone.md`) — tuned for **Govt IT / BCS IT** preparation, driven by
**our own** repo question bank. Offline, single-user, no DRM, no backend bills.

> Hard rule (repo `CLAUDE.md`): MCQ question/option/answer text is never changed. All
> work here is **app/UX code**, never the question data.

---

## 0. Where we already are (current `live-it-mcq-website/` app)
A complete local SPA (`index.html` + `app.js` + `app.css`, `serve.py` Python server, `bank.py`
Markdown reader). It already clones most of LiveMCQ's core and adds things LiveMCQ web lacks:

| LiveMCQ feature | Status in our app |
|---|---|
| Timed MCQ exam, negative marking, auto-submit, resume-after-refresh | ✅ Have |
| Daily test (same paper all day) + full model tests | ✅ Have (`daily`, `general`, `bbad`, `mixed`) |
| Curated/"saved" exams | ✅ Have (`exams/`, `configs/`, `scripts/build_exam.py`) |
| Custom exam (pick topics) | ✅ Have (topic checkboxes) — **upgrade to Quiz Master** |
| Topic/subtopic practice | ✅ Have (`#/subjects`, `#/topic`) |
| Job solution by exam name | ✅ Have (`#/jobs`) |
| Search questions | ✅ Have (`#/search`) |
| Favourites | ✅ Have (bookmark stars) |
| Result + topic breakdown + progress | ✅ Have (`#/results`) |
| Explanation on review | ✅ Have (inline `answerBlock`) — **upgrade to modal** |
| Wrong/Unanswered revisit | ✅ **Better** — real spaced repetition (1/3/7/21 days) |
| Written model answers | ✅ **Better** — attempt→reveal→self-grade, reading mode, written exams |
| Routine/study plan to exam date | ✅ **Better** — auto plan weighted by topic frequency |
| Question **Analytics** (crowd %) | ❌ Missing → add **personal** analytics |
| **Audio** read-aloud / Play-All | ❌ Missing → add (TTS) |
| In-exam **filter + navigator** | ❌ Missing → add |
| **Compass** readiness + **heat map** | ⚠️ Partial (weak-topic table) → add visual heatmap/readiness |
| Merit list | ➖ N/A single-user → optional personal-best/percentile |
| Video/PDF/Audio libraries, multiplayer, DRM | ➖ Out of scope |

Bank size (via `bank.py`): ~4,125 previous-year + ~3,361 practice MCQ, ~3,527 written.
Every MCQ carries `topic`, `sub` (subtopic), `source`, `exams[]`, `answer`, `explanation`.

## 1. Product vision ("better for IT job")
1. **Quiz Master, subtopic-accurate** — our killer upgrade. Because every question is
   `topic`+`sub` tagged, we can offer a LiveMCQ-style **topic→subtopic tree with live counts**,
   plus filters LiveMCQ can't (unseen-only, wrong/skipped-only, favourites-only) — all offline.
2. **Study like a learner, not just test** — keep the spaced-repetition + written self-grading
   that already beats LiveMCQ web; surface them better.
3. **Readiness you can see** — a Compass-style **topic heat map** + overall readiness %, from
   *your own* history (no crowd needed).
4. **Frictionless review** — answer/explanation **modal**, **audio** read-aloud, and your
   **personal per-question history** ("seen 3×, correct 2×, last ✗").
5. **Exam-hall realism** — in-exam **question navigator** + **All/Answered/Unanswered** filter.

## 2. Non-goals (deliberately skipped)
- Their backend, accounts, payments, DRM/anti-tamper, crowd analytics, server merit lists.
- Video/PDF/audio content libraries (we have none, and they are the paid part).
- Multiplayer. (Could be a far-future LAN add-on.)

---

## 3. Roadmap

### Phase 1 — implemented in this change (client-side only, no server/data changes)
1. **Quiz Master** (`#/quiz`): replaces the plain Custom screen.
   - Pick subjects, drill to **subtopics**, each row shows its **available-question count**;
     a live **"Selected / Available"** total updates as you tick.
   - **Question type**: All · Unseen first · Wrong & skipped only · Favourites only.
   - **Source**: all vs previous-year-only. Configurable **count**, **minutes**, **negative mark**.
   - Builds a normal exam (reuses the existing exam engine).
2. **Audio read-aloud (TTS)**: a 🔊 button on practice/review question cards using the browser
   `SpeechSynthesis` API (Bangla voice when available), plus **Play All** in practice/review.
   Degrades silently where no voice exists.
3. **Personal question analytics** in review: a chip under each reviewed question —
   "আপনি: seen N× · correct M× · last ✓/✗" — computed from your own results/practice log.
4. **In-exam navigator + filter**: a compact numbered grid (answered vs blank), click to jump,
   and **All / Answered / Unanswered** filtering.

These are additive; nothing existing is removed, no `serve.py`/`bank.py`/data touched.

### Phase 2 — ✅ implemented
- ✅ **Explanation as a focused modal** — review now shows the correct answer + personal chip inline and a
  **"📖 ব্যাখ্যা দেখুন"** button that opens the full explanation in a modal; **image lightbox** (click any
  explanation/question image to zoom), Esc/overlay to close.
- ✅ **Readiness dashboard + topic heat map** (`#/compass`): overall accuracy %, bank-coverage %, due-count;
  a colour-scaled **topic heat map** (red→amber→green by your accuracy, grey = untouched), weakest-5 shortcut;
  click a cell to practise that topic.
- ➖ **Personal best / percentile** — deferred (single-user; Awards streaks/milestones cover the motivation gap).

### Phase 3 — ✅ implemented (except multiplayer)
- ✅ **Dynamic Info Panel** (`#/info`): renders a user-maintained `info-panel.md` as collapsible sections
  (Bangladesh / International / recently-changed / IT), plus an auto **"recently-added exams"** list from the bank.
  Per repo Rule 2, facts are user-maintained from verified sources, not auto-written.
- ✅ **Award Mania**-style **streaks + badges** (`#/awards`) from local history (day-streak, active days, exams,
  1000-question, best-score, topics-mastered, written) with progress bars.
- ➖ Optional LAN multiplayer quiz — out of scope (needs a networked server).

## 4. Acceptance for Phase 1
- `node --check app.js` passes; `python3 bank.py` still prints the same counts.
- App still boots against `serve.py`; existing routes unaffected.
- New `#/quiz` builds a valid exam from selected subtopics; counts match the bank.
- No change to any file under the previous-year / practice question folders.
