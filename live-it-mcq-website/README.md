# Live IT Written & MCQ Test (local)

A Live MCQ style study site that runs on your own PC. Questions are read straight from this repo's Markdown.

## Run (Windows)
1. Install Python 3 once (tick "Add python.exe to PATH").
2. Double-click `start-exam.bat`. The browser opens `http://localhost:8000`.
3. Keep the black window open while studying; close it to stop.

## Run (Mac)
1. Python 3 is usually there already. If not, install it from python.org or run `xcode-select --install`.
2. Double-click `start-exam.command` in Finder. Terminal opens and the browser opens `http://localhost:8000`.
3. Keep the Terminal window open while studying; close it or press Ctrl+C to stop.

If macOS says the file "cannot be opened because it is from an unidentified developer" (this happens when the
repo was downloaded as a ZIP), right-click `start-exam.command` → Open → Open, once. Or run in Terminal:
`xattr -d com.apple.quarantine start-exam.command`. If it says you do not have permission, run
`chmod +x start-exam.command` in the `EXAM` folder.

Linux, or from any terminal: `python3 serve.py`. Nothing else to install, and it works offline.

After `git pull`, restart the app to load new or corrected questions.

## MCQ
- Daily IT test and General test (the same paper all day), full model tests, custom exam, saved exams
- Timer, negative marking, auto-submit; a refresh does not lose answers
- Topic / subtopic practice, job solution by exam name, search, favourites
- Wrong and skipped questions come back after 1 day, then 3, 7 and 21 days
- **Quiz Master** — build a quiz from chosen subjects/subtopics with a live question count, by type
  (all / unseen / wrong+skipped / favourites) and your own negative marking
- In-exam question navigator + All/Answered/Unanswered filter; **audio read-aloud** (browser voice)
- **ব্যাখ্যা** opens in a focused pop-up (tap an image to zoom); each reviewed question shows your own history
- **Compass** — a readiness % and a topic heat map (green = strong, red = weak), from your own answers
- **Awards** — daily streak and badges; **তথ্য প্যানেল** — current-affairs notes you keep in `info-panel.md`

## Written
3,527 previous-year written questions, each with a model answer. A written answer cannot be auto-marked, so
the app makes you attempt it first and then grade yourself honestly — that grade is what schedules the revision.

- **Practice** — one question at a time: read it, jot your points (or write on paper), reveal the model answer,
  then pick পারিনি / আংশিক / ভালো পেরেছি. পারিনি returns in 1 day, আংশিক in 3, ভালো in 7 then 21, then it is done.
- **Written exam** — daily (5 questions, 45 min), half (8 / 90 min), full (10 / 3 h, 2 of them general).
  The paper has a timer and a print button; you write on paper, then mark each answer against the model one.
  The result gives the score, the topic breakdown and every grade.
- **Reading mode** — question and answer together, like a book.
- **Priority** — inside a topic the subtopics are sorted by how many questions came from them, so the top ones
  are what the examiners actually ask. "বারবার আসা প্রশ্ন" lists the questions that appeared in more than one exam.
- Drafts you type are kept in `tracker/written-drafts.json`.

There is no merit list: this is a single-user app.

## Online (GitHub Pages)
Live site: **https://daihan054.github.io/Govt-it-question-bank-last-16-years-compact-it/**

The same site also runs online, without Python: `.github/workflows/exam-site.yml` runs
`scripts/build_site.py` on every push to `main`. That script writes the questions out as `data/*.json`
(what `serve.py` answers at run time) and publishes the site on GitHub Pages. New or corrected questions
appear online a minute or two after the push.

- One-time setup: make the repo public, then Settings → Pages → Source: **GitHub Actions**.
- Online, progress is kept in the browser (localStorage). Settings → **Progress export / import** moves it
  between the local app, browsers and devices.
- **Google sign-in** (optional): create a Firebase project, enable Authentication → Google, create a
  Firestore database, paste `firestore.rules` into its Rules, add `<your-name>.github.io` under
  Authentication → Settings → Authorized domains, and put the web app's config into `firebase-config.js`.
  Signed-in users get their progress saved to their own account (`cloud.js`).
- Try the online build on your PC: `python scripts/build_site.py _site`, then serve `_site` with any static server.

## Your data
Everything is saved under `tracker/` (`results/`, `practice/`, `written/`, `written-results/`,
`written-drafts.json`, `bookmarks.json`, `settings.json`).
Commit and push it to keep progress across PCs. An unfinished exam is kept only in the browser.

## Files
| Path | What |
|---|---|
| `serve.py` | local server |
| `scripts/build_site.py` | builds the online (GitHub Pages) copy |
| `cloud.js`, `firebase-config.js`, `firestore.rules` | Google sign-in and cloud progress for the online copy |
| `bank.py` | reads the MCQ and written questions (`python bank.py` prints the counts) |
| `index.html`, `app.js`, `app.css` | the site |
| `vendor/` | marked and KaTeX (MIT), for Markdown and math |
| `exams/`, `configs/`, `scripts/build_exam.py` | hand-reviewed saved exams |

MCQ questions are read from `1. All-previous-year-answer/mcq-answers/` (previous year) and
`3. Practice-answer-only/mcq-answer/` (practice) — the folders that carry the answers; Settings can leave the
practice ones out of exams. Written questions come from `1. All-previous-year-answer/written-answers/`,
`2. All-previous-year-question/written/` (previous year) and `3. Practice-answer-only/written-answer/` (practice).

Question-only mirrors for human reading (no answers, not read by the site) live in
`4. Practice-question-only/mcq-question/` and `4. Practice-question-only/written-question/`.

Questions without options are shown for reading only. Questions whose two copies disagree on the answer are marked
with a warning and left out of exams.
