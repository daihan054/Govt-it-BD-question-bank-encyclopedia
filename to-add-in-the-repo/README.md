# to-add-in-the-repo

Drop new exam questions here, then tell Claude: **"to-add-in-the-repo er data port kor"**.

Claude reads every file, pulls out each question exactly as printed, decides whether it is MCQ or written,
and adds it to the right subject file and subtopic in both `1. All-previous-year-answer/` and
`2. All-previous-year-question/`, with its exam tag, a researched answer and an explanation.
The step-by-step procedure is in [`PORTING.md`](PORTING.md).

## What to put here

- Photos or screenshots of question papers or book pages (`.jpg`, `.jpeg`, `.png`, `.webp`, `.heic`).
- `.md` or `.txt` files with typed questions.
- **The exam name and date must be known.** If the page does not show them (an exam header like
  "BHTPA Assistant Programmer, Exam Taker: BUET, Exam Date: 01.10.2019"), add a small note file next to the
  images, for example `exam.txt`:

  ```
  925921410_...jpeg, 936888584_...jpeg: Combined Bank Officer (IT) 01.01.2025 (ET: BIBM)
  ```

  Questions whose exam cannot be identified are not added; Claude lists them in the report instead.
- Several pages of one paper or one book chapter can go in together; file names do not matter.

## After a port

Claude reports what was added and asks before committing. Once you approve, each file that was fully
ported is removed from this folder (it is already in git history if it was committed, or in the macOS
Trash otherwise). Files that could not be ported stay here until you add the missing information.

`README.md`, `PORTING.md` and `check_bank.py` are the folder's own files and always stay.
