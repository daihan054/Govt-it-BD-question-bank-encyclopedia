# Govt IT Live MCQ (local)

A Live MCQ style study site that runs on your own PC. Questions are read straight from this repo's Markdown.

## Run (Windows)
1. Install Python 3 once (tick "Add python.exe to PATH").
2. Double-click `start-exam.bat`. The browser opens `http://localhost:8000`.
3. Keep the black window open while studying; close it to stop.

Mac/Linux: `start-exam.command` or `python3 serve.py`. Nothing else to install, and it works offline.

After `git pull`, restart the app to load new or corrected questions.

## What is inside
- Daily IT test and General test (the same paper all day), full model tests, custom exam, saved exams
- Timer, negative marking, auto-submit; a refresh does not lose answers
- Topic / subtopic practice, job solution by exam name, search, favourites
- Wrong and skipped questions come back after 1 day, then 3, 7 and 21 days
- Routine up to your exam date, results and topic accuracy

There is no merit list: this is a single-user app.

## Your data
Everything is saved under `tracker/` (`results/`, `practice/`, `bookmarks.json`, `settings.json`).
Commit and push it to keep progress across PCs. An unfinished exam is kept only in the browser.

## Files
| Path | What |
|---|---|
| `serve.py` | local server |
| `bank.py` | reads the questions (`python bank.py` prints the counts) |
| `index.html`, `app.js`, `app.css` | the site |
| `vendor/` | marked and KaTeX (MIT), for Markdown and math |
| `exams/`, `configs/`, `scripts/build_exam.py` | hand-reviewed saved exams |

Questions without options are shown for reading only. Questions whose two copies disagree on the answer are marked
with a warning and left out of exams.
