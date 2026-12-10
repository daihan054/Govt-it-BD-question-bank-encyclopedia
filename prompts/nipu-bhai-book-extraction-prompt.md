# Nipu bhai book → MCQ bank (photo extraction workflow)

How to turn photos of the "Cloud IT: Preliminary Analysis" (Nipu bhai) book pages into questions in the
MCQ bank. Follow this exactly; the user reviews a standalone `.md` first and only then asks for the repo work.

## The two phases

1. **Extract** the page photos into one standalone `.md` file and send it to the user for review.
2. **Place** the reviewed questions into the bank, only after the user says ok (e.g. "ok repo er kaj kor").

Never skip the review step. Never touch the repo during phase 1.

## Phase 1 — extraction file

- File name = page range of the photos: `274-279.md`, `319-345.md`.
- Transcribe every MCQ **verbatim** (typos, odd spacing, `Tuples+95`, a missing `)` are kept as printed).
  Skip pure theory pages, but say which pages were skipped.
- Numbering is continuous `1..N` in the file even when the book restarts at 1 (e.g. a unit exercise then a
  new chapter). Tell the user the mapping.
- Entry format:

  ```
  12. Question title (Exam name-2019) [nipu bhai mcq 315]

  A. (a) option text

  B. (b) option text

  C. (c) option text

  D. (d) option text

  Ans: b

  Explanation: text printed in the book (omit the line if the book has none)
  ```

  - Tag is `[nipu bhai mcq <PAGE>]`, where PAGE is the page the **question** is printed on.
  - If the book prints an exam name, put it in `( … )` right after the title; it becomes
    `*[Exam nipu bhai mcq PAGE]*` in the bank. Two exam tags → `(A, B)`.
  - Answers are **only** the printed ones. Never correct an answer yourself; if a printed answer looks
    wrong, keep it and tell the user in the reply.
  - Explanations: take them from the `Exp:` under the question or from the book's solutions section
    (match by question number). Do not write your own. Questions with no printed explanation get none.
  - Code goes in fenced blocks (```` ```c ````, ```` ```java ````, ```` ```cpp ````).
  - Questions with no options (output-only, e.g. "Output: 22") are kept; the printed answer text is the answer.
  - Join a question that continues across two pages into one entry.
- Check the printed answers against the solutions section before sending (all letters must match).
- Send the file with `SendUserFile`.
- In the reply list anything the user should double-check: doubtful printed answers, unreadable words,
  duplicates inside the batch, near-duplicates with different option order.

## Images (important rule)

**If a question contains an image — a circuit, logic diagram, K-map, ERD, flow chart, table that is a
picture, any figure — crop that image out of the page photo and put it in the question. Never replace it
with a text description.**

How:

1. Open the page photo (apply EXIF rotation first; many photos are sideways) and find the figure's box.
2. Crop only the figure, with a small margin, and verify the crop by viewing it. The question text next to
   it must not be in the crop; labels inside the figure must be readable. Redo the crop if not.
3. Save as `.jpg` named `<topic>-p<page>-q<question>-<short-description>.jpg`
   (e.g. `database-p336-q44-erd-person-qualification-exam.jpg`).
4. **Phase 1 (review file):** put the crops in an `images/` folder next to the `.md`, link them from the
   question as `![alt](images/<name>.jpg)` and send the images together with the file so the user can
   check the crops.
5. **Phase 2 (repo):** copy the image into **both** `images/` folders —
   `1. All-previous-year-answer/mcq-answers/images/` and `2. All-previous-year-question/mcq/images/` — and place the
   link in both topic files, indented under the question:

   ```
   20. **Consider the following ERD:** *[nipu bhai mcq 336]*  
      ![descriptive alt text](images/database-p336-q44-erd-person-qualification-exam.jpg)

      Which of the following relations will not hold?
      (a) …
   ```

6. If an image-dependent question is placed without its figure (because the photo was unusable), say so
   in the reply so the user can resend that page.

## Phase 2 — placing in the bank

Do this only after the user's ok. Read `CLAUDE.md` and the other files here first (`mcq prompt.txt`
has the original categorisation rules).

1. **Category/subtopic:** each question goes to the right topic file under both
   `1. All-previous-year-answer/mcq-answers/<topic>.md` (with answers) and
   `2. All-previous-year-question/mcq/<topic>.md` (same question, no answer/explanation).
   Choose the topic by subject (a C output question goes to `c-programming.md` even if it was in an OOP
   chapter). Put it under the matching existing `##` subtopic (and `###` if the section has them); create
   a new subtopic only when nothing fits.
2. **Entry format** in the bank:

   ```
   N. **title** *[tag]*  
      (a) option  
      (b) option  
      (c) option  
      (d) option

      answer: x — option text  
      explanation: book text
   ```

   Options in the question folder stay, `answer:`/`explanation:` lines are answer folder only.
   Escape `*`, `~`, `<` as in existing entries.
3. **Dedupe:** merge only if the title **and every option** are identical. A merged question gets the new
   tag appended: `*[old tag], [new tag]*`. Same question with options in a different order is a separate entry.
   If the existing entry has no explanation and the book has one, add it.
4. **Numbering / order:** new question = last number of that subsection + 1. Sections are sorted by question count,
   highest first (stable); subsections the same way.
5. **Counts must stay in sync (RULE 1):** heading `(N)` counts, the TOC at the top of the file (anchors are the
   GitHub slug of the heading *including* its count), and both
   `…/suggestion/mcq-question-count.md` files (category rows, sub-rows, "IT questions" total, overall total —
   keep the table sorted by count).
6. **Verify before committing:** no old line lost (compare against `HEAD`), question count = old + added,
   heading counts match the actual entries, no triple blank lines, every `images/…` link resolves.
7. **Commit / push:**
   - `git config user.name daihan054`, `user.email abdullah.daihan@gmail.com`, `commit.gpgsign false`
     (so GitHub shows the user's avatar and not "Unverified").
   - Commit message: first line is the **page range** (e.g. `319-345`), second paragraph is
     `Committed by Daihan`. No mention of Claude / AI anywhere in the commit or the files.
   - `git push origin main`.
   - Reply with what went where: counts per topic file, new subtopics, merged duplicates.

## Reply rules

Keep the chat reply short and concrete: how many questions, which pages were skipped, what to double-check,
and (after phase 2) the commit hash and per-file counts.
