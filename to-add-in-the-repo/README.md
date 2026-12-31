# to-add-in-the-repo

Drop new questions here, then tell Claude: **"to-add-in-the-repo port kor"** (or "port kor" with this
folder's path).

Claude reads every file, pulls out each question exactly as printed, and decides two things: MCQ or written,
and previous-year (asked in a real exam) or practice (model test, book/coaching exercise, suggestion, current
affairs). Then it adds the question to the right subject file and subtopic:

| | Questions only | Answers |
|---|---|---|
| Previous-year | `2. All-previous-year-question/` | `1. All-previous-year-answer/` |
| Practice | `4. Practice-question-only/` | `3. Practice-answer-only/` |

Every question gets its exam tag (previous-year) or source tag (practice), a researched answer and an
explanation, written by the rules in the matching file of `prompts/`.
The step-by-step procedure is in [`PORTING.md`](PORTING.md).

## What to put here

- Photos or screenshots of question papers or book pages (`.jpg`, `.jpeg`, `.png`, `.webp`, `.heic`).
- `.md` or `.txt` files with typed questions.
- **Say what each file is when the page does not show it.** A previous-year question needs its exam name
  and date; a practice question needs its source (for example "Model Test 3, Bitbox"). If the page does not show them (an exam header like
  "BHTPA Assistant Programmer, Exam Taker: BUET, Exam Date: 01.10.2019"), add a small note file next to the
  images, for example `exam.txt`:

  ```
  925921410_...jpeg, 936888584_...jpeg: Combined Bank Officer (IT) 01.01.2025 (ET: BIBM)
  model-test-3.md: practice — Model Test 3 (Bitbox)
  ```

  Questions that look like a real exam paper but whose exam cannot be identified are not added; Claude lists
  them in the report instead.
- Several pages of one paper or one book chapter can go in together; file names do not matter.

## After a port

Claude reports what was added and asks before committing. Once you approve, Claude commits and pushes to
`main`, and the website rebuilds itself from the question folders: the new questions are live a few minutes
later. A question that was ported is deleted from its file here, and a file with no question left is deleted (it is in
git history if it was committed, or in the macOS Trash otherwise). Questions that could not be ported stay here, with the
reason, until you add the missing information.

`README.md`, `PORTING.md` and `check_bank.py` are the folder's own files and always stay.
