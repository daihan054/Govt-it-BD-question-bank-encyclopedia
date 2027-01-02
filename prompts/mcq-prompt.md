# MCQ prompt: checking answers, writing explanations, adding MCQs, mock exams

One file for every MCQ task in this repo. Read `CLAUDE.md` at the repo root first. Its rules win over this file
where they disagree, and `to-add-in-the-repo/PORTING.md` decides the procedure when porting new questions.

**MAIN PRINCIPLE (from `CLAUDE.md`, applies to every section below):** MCQ question text, option text and the
`answer:` line are never edited, retyped, reformatted, translated, renumbered or "fixed", even when they hold an
obvious misprint. Only the explanation body may be edited. The single exception is an `answer:` line that web
research proves wrong (`CLAUDE.md` Rule 2 exception). A misprint in a question or option is mentioned inside the
explanation, never corrected in the question or option.

## Contents

1. [Checking an MCQ answer](#1-checking-an-mcq-answer)
2. [Writing the MCQ explanation](#2-writing-the-mcq-explanation)
3. [Adding new MCQs from docx or md files](#3-adding-new-mcqs-from-docx-or-md-files)
4. [Extracting MCQs from photos of a book](#4-extracting-mcqs-from-photos-of-a-book)
5. [The MCQ mock exam website](#5-the-mcq-mock-exam-website)

---

## 1. Checking an MCQ answer

**Task:** check whether the existing answers are wrong.

**Details:** the folder `1. All-previous-year-answer/mcq-answers/` holds the previous-year questions. (The original
prompt gave the old Windows path `"E:\Govt job\Daihan GOVT Job\last 16 years question\1. All-previous-year-answer\mcq-answers"`;
in this repo it is `1. All-previous-year-answer/mcq-answers/`.) Many questions have, or may have, a wrong answer.
Your job is to read every question, read its options, work out yourself what the correct answer is, and then look
at the existing answer. If your analysis does not match the existing answer, update the `answer:` line and the
explanation. Do this as a continuous loop until every file is finished.

How to decide that an answer is wrong (`CLAUDE.md` Rule 2 and its MAIN PRINCIPLE exception):

- Never answer from your own knowledge. Search the internet in real time, fetch the data, learn from it, then
  decide. For non-IT questions, search Google and also ask Gemini what the answer is.
- Change the `answer:` line only when several reliable sources clearly agree that the stated answer is wrong.
  For maths, compute the corrected answer and check it.
- When the answer is genuinely disputed, keep the stated answer and explain the dispute in the explanation.
- The new `answer:` line must point to one of the printed options, with that option's label and its exact
  printed text. The question line and the option lines never change.
- The explanation must then teach the corrected answer and say what the old answer was and why it was wrong.
- Report every answer fix to the user.

**Agents:** the original prompt says: "Do not run multiple agents for this task, one agent does it alone; multiple
agents make mistakes." `CLAUDE.md` (MASTER RULE, newer) now requires parallel sub-agents with one owner per file.
Reconcile the two this way: each file is owned by exactly one agent, and that agent works through its file's
questions one at a time, in order, never in parallel inside one file.

**The algorithm** (explained in programming terms; follow it):

```
index = 0

const fileNameArray = [
  "ai-and-ml.md",
  "algorithm.md",
  "bangla.md",
  "c-programming.md",
  "cloud-computing.md",
  "compiler-and-toc.md",
  "computer-fundamental.md",
  "computer-network-security.md",
  "computer-networks.md",
  "data-structure.md",
  "database.md",
  "dld.md",
  "electrical-and-electronics.md",
  "english.md",
  "gk.md",
  "math.md",
  "mechanical-engineering.md",
  "microprocessor-and-computer-architecture.md",
  "ms-office.md",
  "oop.md",
  "operating-system.md",
  "programming-languages.md",
  "software-engineering.md",
  "web-technology.md"
]

while index < fileNameArray.count {
  algo:
    1) pick one file at a time.
    2) currentFile = fileNameArray[index]
    3) solutionVerify(fileName: currentFile)
    4) index += 1
}

func solutionVerify(fileName: String) {
  algo:
    questionsWithOptionsWithExistingAnswerArray[] = [all the questions with options and answers]

    j = 0

    while (j < questionsWithOptionsWithExistingAnswerArray.count) {
      1) Pick one question at a time. so pick questionAndOptionAndANswer = questionsWithOptionsWithExistingAnswerArray[j]
      2) read each question, options of this file, analysis by yourself what will be the answer. Then check the existing answer of the question, if mismatch then update the answer and explanation both.
      3) j += 1
    }
}
```

The file list is the set of topic files when the prompt was written. Check `1. All-previous-year-answer/mcq-answers/`
for any topic file added since and include it.

**When the session limit runs out:** if the session limit is reached during this long-running task and the system
says it will reset at xx:yy, resume automatically at xx:yy+1. For example, if the task pauses because the session
limit was reached and the system says it resets after 4 hours at 09:30 pm, start the task again at 09:31 pm without
waiting for the user's command.

Before committing, run the `CLAUDE.md` diff check: diff everything outside the explanation bodies against the
previous version. Any changed question or option line is restored. A changed `answer:` line stays only if it is
an answer fix allowed above.

---

## 2. Writing the MCQ explanation

**Task:** write the explanation under each existing answer elaborately.

**Goal (from the original prompt):** after reading an explanation, the reader can easily answer any MCQ of this
type when it appears in an exam. The explanation must carry enough related information that the related MCQs are
covered as well.

**Length and style.** The original prompt asked for a single, not-too-long paragraph. `CLAUDE.md` Rule 2.1 (newer)
replaces that: the explanation is written very elaborately, inside the collapsible block, the way a BCS digest book
explains an answer, and in a very easy way that a first-year university student can follow. Concretely:

- Start with `**Correct answer: (x) ...**` and a one-line reason.
- Then teach: why the right option is right, why each other option is wrong, and the related facts that a
  similar question could ask, as a table or "Remember for the exam" bullets.
- Add an image when the explanation needs one (`images/<topic>-<what>.png`, in the answer folder's `images/`).
- **Language rule:** `bangla.md`, `gk.md`, and `math.md` (in both previous-year and practice folders) are written in **Bengali** (simple, beginner-friendly, basics-first). `english.md` and all other files (IT/CS topics) are written in **very basic English** (like a GeeksforGeeks article for beginners: short sentences, everyday words, basics-first).
- Research first, as in Section 1 (Rule 2): never write from memory and never copy text.
- If a question or option has a misprint, say so inside the explanation; never touch the question or option.

**Exact shape** (3-space indent; two trailing spaces end the question and option lines):

```
7. **Question text** *[Exam tag]*  
   (a) option  
   (b) option  
   (c) option  
   (d) option

   answer: c — exact printed text of option c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ...** one-line reason.

   Elaborate BCS-digest-style teaching: why it is right, why each other option is wrong, a table or
   "Remember for the exam" bullets covering related facts. Images allowed (images/<topic>-<what>.png).

   </blockquote>
   </details>
```

Only the lines between `<blockquote>` and `</blockquote>` may be edited when improving an existing explanation.
The question file in `2. All-previous-year-question/mcq/` gets the question and options only, never an answer or
an explanation block.

**Running it over the whole bank.** It is a continuous loop that goes on until every file is finished. Use the
same `fileNameArray` and outer loop as Section 1; only the inner step changes:

```
func solutionVerify(fileName: String) {
  algo:
    questionsWithOptionsWithExistingAnswerArray[] = [all the questions with options and answers]

    j = 0

    while (j < questionsWithOptionsWithExistingAnswerArray.count) {
      1) Pick one question at a time. so pick questionAndOptionAndANswer = questionsWithOptionsWithExistingAnswerArray[j]
      2) read the existing answer, explanation. Elaborate the existing explanation in one paragraph so that, by reading it i can answer similar type of mcq question in exam, if it appears.
      3) j += 1
    }
}
```

(Step 2 still says "one paragraph", as originally written; the length rule above, from Rule 2.1, wins.)

- **Agents:** the original prompt says only one agent runs and it works sequentially. Reconcile with the
  `CLAUDE.md` MASTER RULE as in Section 1: one owner per file, questions in order inside the file.
- **Saving and committing:** write every change to disk at once, so that each change shows up in `git status`
  right away. Commit and push only at the very end.
- **When the session limit runs out:** as in Section 1, resume automatically at reset time + 1 minute without
  waiting for the user. In addition, check every 30 minutes whether the session limit has been crossed; if it
  has, note when it resets and restart the task at that reset time from exactly where it paused.

---

## 3. Adding new MCQs from docx or md files

This is the original workflow for filling the bank from a folder of `.docx` files of govt IT exam MCQs. For new
questions dropped into `to-add-in-the-repo/`, follow `to-add-in-the-repo/PORTING.md` instead (`CLAUDE.md` Rule 5);
the categorisation and dedupe rules below still apply there.

**Setup (as originally given).** All work for this task went into the project's MCQ folder, originally
`'/Users/daihan/Documents/Learning projects/Govt-it-question-bank-last-16-years-compact-it/mcq'` (today the MCQ
files live in `1. All-previous-year-answer/mcq-answers/` and `2. All-previous-year-question/mcq/`). The user points
to a folder that contains only `.docx` files with govt IT exam MCQs; the folder given was
`'/Users/daihan/Documents/Learning projects/mcq'`. Take one `.docx` file at a time from it, extract all its
questions and run the process below. When one `.docx` file is finished, delete it from the Mac, but not
permanently: move it to the Trash (Recycle Bin) so it can be recovered. Moving to Trash is always permitted in this
session, so do not ask for permission each time. Keep going until all files are done.

**The flow:**

0. Start with the most recent questions. Each file name begins with its year, so pick 2026 first, then 2025, then
   2024, then 2023, and so on.
1. Select a file from the folder.
2. Extract all the questions.
3. Run the categorisation process below. The commit message is the docx file's name.
4. When the process is finished, move the docx file to the Trash.
5. Continue from step 1 until every file in the folder is done.

**The categorisation process:**

- Categorise each question, keep one md file per category, and put the question into its category's md file.
  Inside that file, place it under the subcategory (subtopic) it belongs to.
  Example: three questions that are all C programming go into `c-programming.md`. Inside `c-programming.md` there
  can be subcategories: say one question is about pointers, one about recursion and one about dynamic
  programming. Each question is appended under its own subcategory.
- Subcategory names are `##` headings.
- If an md file for the category already exists, do not create a new one: append the question at the end of
  its subcategory in the existing file. The main job is categorising and subcategorising the questions.
- Keep every question intact. Do not alter any text of the question, its exam tag or its page number.
- Several questions in one subsection are numbered 1, 2, 3, ...; a new question's number is `last_number + 1`.
- If the same question already exists, do not insert it again: append the new question tag, in square brackets,
  at the end of the repeated question's tag.
- A question merges only if both its title and every option (including code blocks) are identical. Otherwise it
  becomes a separate numbered entry.
- Then follow the current `CLAUDE.md` rules for the rest: answer and explanation (Sections 1 and 2 of this file),
  counts (Rule 3), heading counts and descending sort of topics and subtopics (Rule 4), heading format (Rule 1).
- When the work is done, commit and push (see "Commit rules from the older prompts" at the end of this file).

---

## 4. Extracting MCQs from photos of a book

How to turn photos of a coaching book's pages into questions in the MCQ bank. Follow this exactly: the user first
reviews a standalone `.md` file, and only then asks for the repo work.

### The two phases

1. **Extract** the page photos into one standalone `.md` file and send it to the user for review.
2. **Place** the reviewed questions into the bank, only after the user says ok (for example "ok repo er kaj kor",
   meaning "ok, do the repo work").

Never skip the review step. Never touch the repo during phase 1.

### Phase 1: the extraction file

- File name = the page range of the photos: `274-279.md`, `319-345.md`.
- Transcribe every MCQ **verbatim** (typos, odd spacing, `Tuples+95`, a missing `)` are kept as printed).
  Skip pure theory pages, but say which pages were skipped.
- Numbering is continuous `1..N` in the file even when the book restarts at 1 (for example a unit exercise
  followed by a new chapter). Tell the user the mapping.
- Entry format:

  ```
  12. Question title (Exam name-2019) [NPU PreliAna 315]

  A. (a) option text

  B. (b) option text

  C. (c) option text

  D. (d) option text

  Ans: b

  Explanation: text printed in the book (omit the line if the book has none)
  ```

  - The tag is `[NPU PreliAna <PAGE>]` (the existing source tag of this book in the bank; `bank.py` strips it from
    exam names), where PAGE is the page the **question** is printed on.
  - If the book prints an exam name, put it in `( … )` right after the title; in the bank it becomes
    `*[Exam NPU PreliAna PAGE]*`. Two exam tags: `(A, B)`.
  - Answers are **only** the printed ones. Never correct an answer yourself in this phase; if a printed answer
    looks wrong, keep it and tell the user in the reply.
  - Explanations: take them from the `Exp:` under the question or from the book's solutions section (match by
    question number). Do not write your own here. Questions with no printed explanation get none in this file.
  - Code goes in fenced blocks (```` ```c ````, ```` ```java ````, ```` ```cpp ````).
  - Questions with no options (output-only, for example "Output: 22") are kept; the printed answer text is the
    answer.
  - A question that continues across two pages is joined into one entry.
- Check the printed answers against the solutions section before sending (all letters must match).
- Send the file with `SendUserFile`.
- In the reply, list anything the user should double-check: doubtful printed answers, unreadable words,
  duplicates inside the batch, near-duplicates with a different option order.

### Images (important rule)

**If a question contains an image (a circuit, logic diagram, K-map, ERD, flow chart, a table that is a picture,
any figure), crop that image out of the page photo and put it in the question. Never replace it with a text
description.**

How:

1. Open the page photo (apply EXIF rotation first; many photos are sideways) and find the figure's box.
2. Crop only the figure, with a small margin, and verify the crop by viewing it. The question text next to it
   must not be in the crop; labels inside the figure must be readable. Redo the crop if not.
3. Save it as `.jpg` named `<topic>-p<page>-q<question>-<short-description>.jpg`
   (for example `database-p336-q44-erd-person-qualification-exam.jpg`).
4. **Phase 1 (review file):** put the crops in an `images/` folder next to the `.md`, link them from the question
   as `![alt](images/<name>.jpg)`, and send the images together with the file so the user can check the crops.
5. **Phase 2 (repo):** copy the image into **both** `images/` folders,
   `1. All-previous-year-answer/mcq-answers/images/` and `2. All-previous-year-question/mcq/images/`, and place the
   link in both topic files, indented under the question:

   ```
   20. **Consider the following ERD:** *[NPU PreliAna 336]*  
      ![descriptive alt text](images/database-p336-q44-erd-person-qualification-exam.jpg)

      Which of the following relations will not hold?
      (a) …
   ```

6. If an image-dependent question is placed without its figure (because the photo was unusable), say so in the
   reply so the user can resend that page.

### Phase 2: placing in the bank

Do this only after the user's ok. Read `CLAUDE.md` first, and Section 3 of this file (the original categorisation
rules).

1. **Category/subtopic:** each question goes to the right topic file in both
   `1. All-previous-year-answer/mcq-answers/<topic>.md` (with answer and explanation) and
   `2. All-previous-year-question/mcq/<topic>.md` (same question, no answer or explanation).
   Choose the topic by subject (a C output question goes to `c-programming.md` even if it was in an OOP chapter).
   Put it under the matching existing `##` subtopic (and `###` if the section has them); create a new subtopic only
   when nothing fits.
2. **Entry format** in the bank: the shape in Section 2 (question and option lines exactly as printed, `answer:`
   line, then the collapsible Explanation block). The original prompt used a plain `explanation: book text` line;
   the collapsible block of `CLAUDE.md` Rule 2.1 replaces it. Put the book's explanation inside the block and
   elaborate it per Section 2. Once in the bank, the answer is also checked per Section 1 (Rule 2): if the printed
   answer is proven wrong, fix the `answer:` line as allowed there and report it.

   ```
   N. **title** *[tag]*  
      (a) option  
      (b) option  
      (c) option  
      (d) option

      answer: x — option text  

      <details>
      <summary><b>Explanation</b></summary>
      <blockquote>

      book text, elaborated per Section 2

      </blockquote>
      </details>
   ```

   Options also go into the question folder; the `answer:` line and the Explanation block go into the answer
   folder only. Escape `*`, `~`, `<` as in existing entries.
3. **Dedupe:** merge only if the title **and every option** are identical. A merged question gets the new tag
   appended: `*[old tag], [new tag]*`. The same question with options in a different order is a separate entry.
   If the existing entry has no explanation and the book has one, add it.
4. **Numbering / order:** a new question = last number of that subsection + 1. Sections are sorted by question
   count, highest first (stable); subsections the same way (`CLAUDE.md` Rule 4).
5. **Counts must stay in sync (`CLAUDE.md` Rule 3; called "RULE 1" in the original prompt):** heading `(N)` counts,
   the TOC at the top of the file (anchors are the GitHub slug of the heading *including* its count), and both
   `…/suggestion/mcq-question-count.md` files (category rows, sub-rows, the "IT questions" total, the overall total;
   keep the table sorted by count).
6. **Verify before committing:** no old line lost (compare against `HEAD`), question count = old + added, heading
   counts match the actual entries, no triple blank lines, every `images/…` link resolves. Also run the
   `CLAUDE.md` MAIN PRINCIPLE diff check.
7. **Commit / push:** the commit message's first line is the **page range** (for example `319-345`). See "Commit
   rules from the older prompts" below for the rest. Reply with what went where: counts per topic file, new
   subtopics, merged duplicates.

### Reply rules

Keep the chat reply short and concrete: how many questions, which pages were skipped, what to double-check, and
(after phase 2) the commit hash and the per-file counts.

---

## 5. The MCQ mock exam website

How the MCQ mock exam and tracker worked, and how to make a new exam. Read this fully before touching
`live-it-mcq-website/`, and read `CLAUDE.md` (commit and security rules) first.

**Status note.** These notes describe the first version of the site. The site has since been rebuilt as an Expo
app (`src/`, `app.json`, `package.json`); the first version is kept in `live-it-mcq-website/legacy/`, and
`exam.html`, `common.js` and `configs/` no longer exist. `live-it-mcq-website/ARCHITECTURE.md` explains the
current site: start there before changing or debugging it. `scripts/build_exam.py`, `exams/` and
`tracker/results/` still exist, so the exam-making steps below still describe how `build_exam.py` works.

The owner writes in Banglish (Bangla in English letters). The original note said to reply the same way; the
owner's newer global instruction (reply in Bengali script) wins.

### 5.1 What exists

`live-it-mcq-website/` is a small self-contained web app. The user pulls the repo on a PC, runs `python serve.py`,
takes an exam in the browser, and every attempt is saved as a JSON file in the repo, so progress is tracked across
exams and machines through git.

```
live-it-mcq-website/
  serve.py                 local server (Python 3 stdlib only). Serves the folder + API:
                             GET  /api/results -> all attempts      POST /api/results -> saves one attempt
  index.html               dashboard: exam list, score trend, topic accuracy, most-missed questions, attempts
  exam.html                the quiz engine (timer, palette, mark for review, auto-submit, result + review)
  common.js                shared helpers/CSS (markdown-lite rendering of question text)
  exams/<id>.json          one exam: questions + options + answer index + explanation.  exams/index.json = list
  tracker/results/*.json   one file per attempt (the "exam tracker"). Committed to git.
  configs/<id>.json        the recipe an exam was built from (quotas, seed, pinned/excluded ids)
  scripts/build_exam.py    builds exams/<id>.json from 1. All-previous-year-answer/mcq-answers/*.md
```

Why a server: a browser page cannot write files into the repo. `serve.py` receives the result and writes
`tracker/results/<exam_id>_<timestamp>.json`. Fallback if Python or the server is missing: the result page has a
"Download result" button; the user puts the file into `tracker/results/` by hand.

Everything was static HTML/JS + Python stdlib. Do not add frameworks, build steps, CDNs or a database to that
version. Do not change the exam JSON or result JSON schema without updating `exam.html`, `index.html` and old
results. (The current Expo app has its own build; see `ARCHITECTURE.md`, and the `CLAUDE.md` SECURITY RULES
still forbid CDN scripts and outside code.)

### 5.2 Data formats

Exam (`exams/<id>.json`): `{id, title, post, duration_min, marks:{correct, wrong}, sections:[{id,name,count}], total,
questions:[{n, id, section, topic, subtopic, text, options[4], answer(0-3), explanation, source}]}`.
`id` = sha1 of `topic|normalised text`. It is stable, and the tracker joins attempts to questions by it.
`text` may contain ``` code fences and `inline code`; options are plain/inline text.

Result (`tracker/results/*.json`): `{exam_id, exam_title, started_at, submitted_at, time_used_sec, time_limit_sec,
auto_submitted, score, max_score, correct, wrong, skipped, accuracy, sections{}, topics{}, answers:[{id, n, topic,
subtopic, section, chosen, correct_idx, status, time_sec, marked}]}`. Never edit or delete the user's real results.

### 5.3 Making a new exam (the task the user will ask for)

Typical request: "make an exam for <post>, <N> questions, <minutes>, topics X/Y/Z". Steps:

1. **Get the syllabus/pattern.** Look in `Suggestion/<exam>/` (syllabus image, `mcq-*-suggestion.md` with topic
   stars and past-exam evidence). Read the notice: sections, marks per section, negative marking, time. If the
   pattern is not in the repo, ask the user; do not invent it.
2. **Write `live-it-mcq-website/configs/<new-id>.json`** (copy an existing one):
   `id, title, post, duration_min, marks{correct,wrong}, seed, sections[{id,name,quota{<mcq-answers file stem>: count}}]`.
   Quota keys are file names in `1. All-previous-year-answer/mcq-answers/` without `.md` (for example `database`,
   `computer-networks`, `gk`, `math`). The sum of a section's quotas = its question count. Allocate ICT counts by
   the suggestion file's star ratings and the question counts in
   `1. All-previous-year-answer/mcq-answers/suggestion/mcq-question-count.md`. Use a new `seed`.
   Optional keys: `exclude_ids`, `pinned_ids`, `allow_reuse` (default false).
3. **Build:** `cd EXAM && python scripts/build_exam.py configs/<new-id>.json` (`EXAM` = the website folder,
   `live-it-mcq-website/`). This
   - parses the bank (only questions with exactly 4 labelled options and a letter answer),
   - drops questions that mention figures/images/diagrams/LaTeX or sit in "Off-topic / Misplaced" subtopics,
   - drops questions already used in any other `exams/*.json` (so every exam is fresh) and duplicates by text,
   - samples per topic, weighted towards Bangladesh Bank / DU-set / recent (2022+) questions and spread over
     subtopics,
   - writes `exams/<id>.json` and refreshes `exams/index.json`.
4. **Review EVERY question yourself (mandatory).** The bank has wrong answers, garbled OCR and context-dependent
   questions. Print the exam compactly (n, topic, text, options with the answer marked, explanation) and check
   each one: solve the maths/code/trace yourself and confirm facts. Reject
   - answers that are wrong or arguable, or where several options are correct,
   - questions that need missing context ("the tree above", "the figure", match-the-list tables, incomplete text),
   - garbled/merged questions, leftover OCR notes in the explanation,
   - subject-misplaced items (an English grammar or OS question inside the GK/Math pool, etc.),
   - near-duplicates of the same concept inside one exam.
   Put rejected ids in `exclude_ids` and the approved ones in `pinned_ids` of the config, then rebuild. Sampling is
   prefix-stable (hash-based) and pinned questions stay put, so a rebuild only replaces the rejected ones. Review
   just the replacements, and repeat until nothing is rejected. Note: `exclude_ids` and `pinned_ids` use the ids
   printed in the JSON.
5. **Smoke-test** the app: start `python serve.py 8765` and drive it with Playwright (already installed in the
   cloud container: `require('playwright')`): open `/`, start the exam, answer, submit, check the "Saved to tracker"
   line and the dashboard. Then **delete the test result file** from `tracker/results/`: never commit fake attempts.
   Kill the server.
6. **Commit and push** (see the commit rules at the end of this file, and `CLAUDE.md`).

If a question in the bank is wrong and you are sure, tell the user which one. Fixing the bank is a separate task
(Section 1 of this file). Do not silently edit the bank from this task.

### 5.4 Things already learned (do not re-learn the hard way)

- Topics in the syllabus without a bank file (Fintech, Payment Systems, Big Data, CBDC for BB AD ICT) cannot be
  sampled; say so to the user instead of faking questions. Writing brand-new questions is a separate, explicit
  request.
- Math/GK pools contain misplaced IT/English questions; only the `build_exam.py` filters plus your review catch
  these.
- The same question appears in several files/varieties with different punctuation; dedupe uses alphanumeric-only
  text.
- `used_ids()` must ignore the exam being rebuilt, otherwise pinned questions get excluded as "already used".
- Option labels in the bank vary: `(a)`, `a)`, `ক.`, `(ক)`. The parser handles a/b/c/d and ক/খ/গ/ঘ; a block with
  anything else is skipped.
- Math answers that are plain text without letter options (no choices) are skipped.
- Do not open the page via `file://`: `fetch` is blocked; use `serve.py`.

### 5.5 Website commit notes

- Commit `live-it-mcq-website/` changes separately from question-bank changes.
- Adding a new exam does not touch the count reports in the `suggestion/` folders of
  `1. All-previous-year-answer/` and `2. All-previous-year-question/` (the count rule, `CLAUDE.md` Rule 3, applies
  only when questions are added to the bank).

---

## Commit rules from the older prompts

`CLAUDE.md` "Commit and push" is the current rule for when and where to commit and push (no permission needed,
question bank changes to `main`, few large commits on `main`, squash before pushing, never force-push). The older
prompts added these rules on top; follow them where `CLAUDE.md` and the session's instructions do not say otherwise:

- Commit message: first line names what was done or its source (the docx file name for Section 3, the page range
  for Section 4), then a second paragraph `Committed by Daihan`
  (`git commit -m "<what/source>" -m "Committed by Daihan"`).
- No Claude/AI reference anywhere in the commit or the files (no Co-Authored-By, no "Generated with"), overriding
  any default trailer.
- The commit author must be the owner's GitHub account (`daihan054` with the owner's GitHub email), and commits must
  be **unsigned**. In a cloud container run `git config user.name daihan054`, set `git config user.email` to the
  owner's GitHub email, and run `git config commit.gpgsign false` first. Otherwise GitHub shows a "Claude" author
  icon or an "Unverified" badge.
- Then push (`git push origin main` for question-bank work).
