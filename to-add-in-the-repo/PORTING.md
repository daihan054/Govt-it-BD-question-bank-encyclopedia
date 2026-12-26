# Porting `to-add-in-the-repo/` into the question bank

Follow this when the user says **"to-add-in-the-repo er data port kor"**, "to-add-in-the-repo port kor",
"port the to-add-in-the-repo data", or anything similar. Read the repo `CLAUDE.md` first: its MAIN PRINCIPLE and
Rules 1–4 override anything here.

Reserved files in this folder (never ported, never deleted): `README.md`, `PORTING.md`, `check_bank.py`.
Everything else in the folder (images, screenshots, `.md`, `.txt` notes) is input.

---

## 0. Baseline (before touching anything)

```bash
python3 to-add-in-the-repo/check_bank.py > "$SCRATCH/check_before.txt"     # counts, TOC, sort, twins, count files
cd live-it-mcq-website && python3 bank.py > "$SCRATCH/bank_before.txt" \
  && python3 -c "import bank; print('written', len(bank.load_written()))" >> "$SCRATCH/bank_before.txt"; cd ..
git status --short          # note files other sessions are editing; do not touch them
```
`check_bank.py` already reports ~96 old problems (mostly question lines that differ in small ways between an
answer file and its question-only twin). They are not yours to fix. The port must not **add** a problem.

## 1. Read every input file

- Open every image with the Read tool (it shows the picture). Open `.md` / `.txt` normally.
- A note file (e.g. `exam.txt`, `notes.md`) next to images may give the exam name/date — apply it to the images it names.
- For each page write down: the exam (organisation, post, date, exam taker), the question number, the exact
  question text, the options (MCQ), and any printed answer.
- Book pages (e.g. "OPTIMAL IT JOB SOLUTION", Compact IT, Bitbox) print the exam header once at the top of a
  set; it applies to every question until the next header, across pages. Order the pages by the printed page number.
- **No exam name or date on the page and no note file → do not guess.** Leave that file in the folder, add
  nothing from it, and list it in the final report so the user can add a note.
- Printed answers/explanations are only a hint, never text to copy. Book answers are often wrong
  (e.g. K-Means listed as supervised); the answer you write comes from research (step 6).

## 2. Extract each question verbatim

- Copy the question exactly as printed: same words, spelling mistakes, spacing, numbering inside the question
  (`(a)`, `(i)`), Bengali text, digits. Never fix a misprint — mention it in the explanation/answer instead.
- Drop only the question's own serial number (the bank numbers it) and the marks column (`5`, `5+5=10`).
- Code goes in a fenced block. A figure that is part of the question (circuit, graph, ERD, table image) must be
  cropped from the photo and saved (see step 7) — never replaced with a text description.
- Write Bengali questions in Bengali; keep `[ ... ]` bilingual brackets if the source has them.

## 3. MCQ or written?

- **MCQ** = the question has a set of options to choose from (A/B/C/D, a/b/c/d, ক/খ/গ/ঘ), or the source says MCQ/preliminary.
- **Written** = no options: "write", "define", "explain", "difference", "draw", "find", programs, SQL,
  math with working, essay, letter, translation, short answer, fill-in-the-blank without options.
- A paper section titled "Written"/"লিখিত" or with marks like `5`, `10` per question is written.
- If unsure, report it instead of guessing.

## 4. Pick the file and the section

Files are the same 20+ subjects in all four places:

| Kind | Answer file (full) | Question-only twin |
|---|---|---|
| MCQ | `1. All-previous-year-answer/mcq-answers/<topic>.md` | `2. All-previous-year-question/mcq/<topic>.md` |
| Written | `1. All-previous-year-answer/written-answers/<topic>.md` | `2. All-previous-year-question/written/<topic>.md` |

- Choose `<topic>` by subject, not by where the source put it (a C output question goes to `c-programming.md`,
  blockchain to `computer-fundamental.md`, cyber attacks/2FA/cryptography to `computer-network-security.md`,
  A*/search/logic/ML to `ai-and-ml.md`, general Bangla/English/GK/math to `bangla.md`/`english.md`/`gk.md`/`math.md`).
- Then pick the **existing** section. List them with `grep -n '^#' <file>`; read 2–3 questions in the candidate
  sections and take the one whose questions are most like the new one. Prefer the most specific leaf
  (e.g. `## Two-Factor / Multi-Factor Authentication` over the parent `# Authentication & Access Control`).
- A new section is justified only when no existing section fits at all. Name it in the file's style
  (`Topic Name (Detail)`), add it in both files, the TOC and the count files. Tell the user.

Heading levels (the website parser `live-it-mcq-website/bank.py` depends on them):

| File | Top section | Sub-section | Question line |
|---|---|---|---|
| mcq-answers / mcq | `## Name (N)` | `### Name (N)` | `N. **text** *[tag]*` at column 0 |
| written-answers | `# Name (N)` | `## Name (N)` | `## N. text *[tag]*` under a `#` with no subs, else `### N. text *[tag]*` |
| written (question twin) | **mirror the file's current style**: 8 files use the heading style above, 16 use the MCQ list style (`## Name (N)` / `### Name (N)` / `N. **text** *[tag]*`). Check with `grep -cE '^#{2,3} +[0-9]+\. ' file`. |

## 5. Duplicate check (always, before adding)

Search both kinds of file for the question's key words, not the whole sentence:
```bash
grep -rniE 'two.factor|2FA' "1. All-previous-year-answer" "3. Practice-answer-only" | cut -c1-200
```
- **Same question** = same question text and, for MCQ, every option identical (code blocks too), ignoring only
  spacing and `**`. Then do **not** add it again: append the new tag to the existing question's tag in **both**
  files, as `*[old tag], [new tag]*`, and leave its number and text alone. Report it as "merged".
- Same question with different options/option order, or different wording = a **new** entry.
- Also check the batch itself for repeats.
- An identical question in `3. Practice-answer-only/` is not a duplicate: still add the previous-year
  question (it is a real exam). The website merges the two into one card, so `practice read` drops by one.

## 6. Answer and explanation (CLAUDE.md Rule 2 / 2.1)

Research every answer on the web first (WebSearch/WebFetch, at least two reliable sources for anything
non-trivial; official docs/university/well-known tutorial sites for IT). Never write from memory, never copy text.

**MCQ** (answer file only), exactly this shape, 3-space indent:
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
- Keep the option labels exactly as printed (`A)`, `(a)`, `ক)`...); two trailing spaces end the question and
  option lines. The `answer:` letter must point to a printed option.
- If the printed answer is wrong, the `answer:` line gets the researched one; say in the explanation what the
  source said and why it is wrong. Report it.
- `gk.md`, `math.md`, `bangla.md` explanations are in Bengali; all others in very easy English.
- Question twin gets the question + options only (no answer, no details block).

**Written** (answer file only): follow `prompts/written-answer-prompt.md` (search → learn → write; easy
English for IT, Bengali for Bengali non-IT questions; stay inside what is asked; tables, a real diagram image
reused from `written-answers/images/` or `hand-note/images/` or an ASCII figure in a fence; `Points to note`).
Shape:
```
## 7. Question text *[Exam tag]*

Answer: one or two sentences that answer exactly what was asked.

...body at column 0...
```
**Parser traps** (each silently adds or loses a question on the website):
- Never start an answer line at column 0 with `1. `, `2. `… — `bank.py` reads it as a new question. Use `-`
  bullets, or put the numbered steps inside a fenced block.
- Never write a `##`/`###` heading inside an answer.
- Close every code fence at the indentation it was opened.
- The `*[tag]*` must be the last thing on the question line.

## 7. Exam tag

Format: `*[<Organisation (Short)> <Post> <DD.MM.YYYY> (ET: <exam taker or N/A>)]*`, e.g.
`*[Bangladesh Hi-Tech Park Authority (BHTPA) Assistant Programmer 01.10.2019 (ET: BUET)]*`.
- Date as `DD.MM.YYYY` (the site reads `dd.mm.yyyy`, `dd-mm-yyyy`, `dd/mm/yy`); only a year if that is all
  the source gives. Copy organisation and post as printed.
- Do not add a new book/page reference (`OPTIMAL 406`): `bank.py` only strips the known ones
  (`CMPCT`, `BTBX`, `NPU PreliAna`) from exam names, so a new one would create a fake exam on the site.
- Images for a question: save as `<topic>-<short-description>.<ext>` in both `images/` folders of that kind
  (`mcq-answers/images` + `mcq/images`, or `written-answers/images` + `written/images`) and link them
  in both files.

## 8. Insert, count, sort

- Append the question at the **end** of its section, numbered `last number + 1`. Never renumber existing
  questions (CLAUDE.md: question lines are never changed).
- Insert it in the answer file and the question-only twin, in the same section.
- Add 1 to the section's `(N)`, to its parent's `(N)`, to the matching TOC lines (text **and** anchor, e.g.
  `[Cryptography (32)](#cryptography-32)`), and to the TOC header `X subtopics · Y questions`.
- Rule 4: if a section now has a higher count than the section above it, move the whole section (and its TOC
  line) up so sections stay sorted by count, highest first; ties keep their current order. Same for
  sub-sections inside a section.
- Rule 3: update both count files of that kind — `1. …/mcq-answers/suggestion/mcq-question-count.md` and
  `2. …/mcq/suggestion/mcq-question-count.md`, or the two `written-question-count.md` — the sub-row, the
  category's bold total row, the "IT questions"/"General Questions" total, and the overall total in the intro
  sentences; keep rows sorted by count.

## 9. Verify

```bash
python3 to-add-in-the-repo/check_bank.py > "$SCRATCH/check_after.txt"
diff "$SCRATCH/check_before.txt" "$SCRATCH/check_after.txt"     # only the last line (problem count) may differ, and never upward
cd live-it-mcq-website && python3 bank.py; python3 -c "import bank; print('written', len(bank.load_written()))"; cd ..
python3 live-it-mcq-website/scripts/build_site.py "$SCRATCH/_site"    # must finish and print the totals
git diff -U0 | grep -E '^-' | grep -vE '^---'     # removed lines: only counts/TOC lines and tags of merged questions
```
- MCQ: `previous read` grows by exactly the number of new MCQs (merged ones add nothing; `practice read`
  drops by one for each new MCQ identical to a practice one). Written: `written` grows by the number of new
  written questions. Any other change = a parser trap from step 6; fix it.
- Check one new question in `$SCRATCH/_site/data/written.json` or `bank.json`: right topic, sub-section, tag,
  `exams` = the exam name, options and `answer` index (MCQ).
- Diff every existing question/option/`answer:` line against `HEAD`: none may change (except a tag append
  for a merged duplicate, or an allowed answer fix).

## 10. Report, then ask

Report to the user (chat language per their global rules):
- every question added: kind (MCQ/written), file, section, number, exam tag;
- merged duplicates (which existing question got which tag);
- new sections, answer fixes, answers that could not be verified;
- files skipped and why (no exam name/date, unreadable, not a question);
- the check/bank counts before → after.

Then **ask before committing**. After the user approves:
- delete each fully ported input file from this folder (`git rm` if tracked, otherwise move it to the macOS
  Trash); files that were skipped stay here;
- commit using the repo's usual style (`git log -5` for the current format) and push only if asked.
