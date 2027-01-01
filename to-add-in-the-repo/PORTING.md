# Porting `to-add-in-the-repo/` into the question bank

Follow this when the user says **"port kor"** while naming this folder (its name or its path), or
"to-add-in-the-repo er data port kor", "to-add-in-the-repo port kor", "port the to-add-in-the-repo data", or anything
similar. Read the repo `CLAUDE.md` first: its MAIN PRINCIPLE and Rules 1–4 override anything here.

The folder may hold two kinds of question, and each goes to its own pair of folders:

| Kind of question | Questions only | Answers (with explanation / model answer) |
|---|---|---|
| **Previous-year** (asked in a real exam) | `2. All-previous-year-question/` | `1. All-previous-year-answer/` |
| **Practice** (model test, book or coaching exercise, suggestion, current affairs, made-up set) | `4. Practice-question-only/` | `3. Practice-answer-only/` |

Step 3b decides which kind a question is.

Reserved files in this folder (never ported, never deleted): `README.md`, `PORTING.md`, `check_bank.py`.
Everything else in the folder (images, screenshots, `.md`, `.txt` notes) is input. What is still in an input file is
what is still to be ported: a finished question is deleted from it, and an empty file is deleted (step 10).

---

## 0. Baseline (before touching anything)

```bash
python3 to-add-in-the-repo/check_bank.py > "$SCRATCH/check_before.txt"     # counts, TOC, sort, twins, count files
cd live-it-mcq-website && python3 bank.py > "$SCRATCH/bank_before.txt" \
  && python3 -c "import bank; print('written', len(bank.load_written()))" >> "$SCRATCH/bank_before.txt"; cd ..
git status --short          # note files other sessions are editing; do not touch them
```
`check_bank.py` already reports ~100 old problems (mostly question lines that differ in small ways between an
answer file and its question-only twin). They are not yours to fix. The port must not **add** a problem.

## 1. Read every input file

- Open every image with the Read tool (it shows the picture). Open `.md` / `.txt` normally.
- A note file (e.g. `exam.txt`, `notes.md`) next to images may give the exam name/date — apply it to the images it names.
- For each page write down: the exam (organisation, post, date, exam taker), the question number, the exact
  question text, the options (MCQ), and any printed answer.
- Book pages (e.g. "OPTIMAL IT JOB SOLUTION", Compact IT, Bitbox) print the exam header once at the top of a
  set; it applies to every question until the next header, across pages. Order the pages by the printed page number.
- A page with no exam name or date is not automatically lost: step 3b decides whether it is a practice question.
  A page that looks like a real exam paper but does not say which exam → **do not guess**. Leave that file in the
  folder, add nothing from it, and list it in the final report so the user can add a note.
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

## 3b. Previous-year or practice?

- **Previous-year** = the source names a real recruitment exam: organisation and post with a date or year
  (an exam header, a `*[...]*` tag, a note file, a question-paper photo with the board's header), or the
  user's note says it is a previous-year question.
- **Practice** = the source says or shows it is not a real exam: "Model Test", "Practice", "Exercise",
  "Suggestion", "Mock", "Self test", a coaching/book chapter exercise with no exam header, current-affairs
  questions written for preparation, or the user's note says practice.
- A note file can set it for its files, e.g. `notes.txt`: `page1.jpg, page2.jpg: practice — Model Test 3 (Bitbox)`.
- A book page that prints an exam header above a question ("Combined Bank SO (IT) 2024") is previous-year even
  inside a practice book; the book's own exercises after it are practice.
- Still unsure → report it and add nothing from it; never file a practice question as previous-year
  (that would put a fake exam on the website).

## 4. Pick the file and the section

Files are the same 20+ subjects in all four places:

| Kind | Answer file (full) | Question-only twin |
|---|---|---|
| MCQ, previous-year | `1. All-previous-year-answer/mcq-answers/<topic>.md` | `2. All-previous-year-question/mcq/<topic>.md` |
| Written, previous-year | `1. All-previous-year-answer/written-answers/<topic>.md` | `2. All-previous-year-question/written/<topic>.md` |
| MCQ, practice | `3. Practice-answer-only/mcq-answer/<topic>.md` | `4. Practice-question-only/mcq-question/<topic>.md` |
| Written, practice | `3. Practice-answer-only/written-answer/<topic>.md` | `4. Practice-question-only/written-question/<topic>.md` |

- Practice files use the same headings, question lines, answer shape and TOC as the previous-year files of the
  same kind, plus a one-line intro under the TOC header that says they are practice questions (copy it from an
  existing practice file and change the subject name).
- If the practice topic file does not exist yet (only `computer-network-security.md` exists for written
  practice), create the pair: TOC block, intro line, `---`, then the section. Copy the layout of an existing
  practice file of the same kind.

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
- For a **practice** question, search `1. All-previous-year-answer/` too. If the same question is already
  there as a previous-year question, do not add a practice copy (the real exam one already covers it); report
  it as "already a previous-year question". If it is already in `3. Practice-answer-only/`, append the new
  source to its tag in both practice files (merge), as above.

## 6. Answer and explanation (CLAUDE.md Rule 2 / 2.1)

Before writing answers, read the matching prompt in `prompts/` and follow its writing rules (for practice
questions exactly as for previous-year ones):

| Kind | Read first |
|---|---|
| Written | `prompts/written-prompt.md`, Section 1 (the full spec for a written answer) |
| MCQ | `prompts/mcq-prompt.md`, Section 1 (how to check an answer is right) and Section 2 (how deep and in what style the explanation goes) |

Take only their rules for checking and writing an answer. Ignore their loops over whole folders, old Windows
paths, multi-agent and commit/push instructions: this procedure decides those. Where a prompt and this file
disagree on format, `CLAUDE.md` wins, then this file.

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

   **সঠিক উত্তর: (c) ...।** এক বাক্যে কারণ।

   **আগে বেসিকটা বুঝি** ... **এবার প্রশ্নটা সমাধান করি** ... **বাকি অপশনগুলো কেন ভুল** ... **পরীক্ষার জন্য মনে রাখুন**
   (each heading on its own line; full shape and worked example in `prompts/mcq-prompt.md` Section 2)

   </blockquote>
   </details>
```
- Keep the option labels exactly as printed (`A)`, `(a)`, `ক)`...); two trailing spaces end the question and
  option lines. The `answer:` letter must point to a printed option.
- If the printed answer is wrong, the `answer:` line gets the researched one; say in the explanation what the
  source said and why it is wrong. Report it.
- Every explanation is in Bangla with the technical terms in English, starts from the basics and has the headings and
  figures of `prompts/mcq-prompt.md` Section 2 (its worked example shows the level).
- Question twin gets the question + options only (no answer, no details block).

**Written** (answer file only): follow `prompts/written-prompt.md` Section 1 (search → learn → write; easy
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

**Practice questions** get a source tag instead of an exam tag: where the question came from, in the style
of the existing practice files, e.g. `*[Model Test: BB AD (ICT) Exam Two]*`, `*[current affairs: Dec 2026
Bangladesh bank cyberattack alerts]*`, `*[Bitbox practice set 4]*`. Never give a practice question an
organisation + post + date tag that looks like a real exam. If the practice set is a named model test, a
section named after it (`Model Test: <name>`) is fine, like the existing ones.

**Previous-year questions**, format: `*[<Organisation (Short)> <Post> <DD.MM.YYYY> (ET: <exam taker or N/A>)]*`, e.g.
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
- Practice files have no count files: for a practice question update only the section counts, the TOC and
  the sort order in its two practice files.
- Rule 3 (previous-year only): update both count files of that kind — `1. …/mcq-answers/suggestion/mcq-question-count.md` and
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
- Practice MCQ: `practice read` grows by exactly the number of new practice MCQs (merged ones add nothing).
  Practice written: the `written` total grows by the number of new practice written questions (the site
  reads `3. Practice-answer-only/written-answer/` together with the previous-year written files).
- MCQ: `previous read` grows by exactly the number of new MCQs (merged ones add nothing; `practice read`
  drops by one for each new MCQ identical to a practice one). Written: `written` grows by the number of new
  written questions. Any other change = a parser trap from step 6; fix it.
- Check one new question in `$SCRATCH/_site/data/written.json` or `bank.json`: right topic, sub-section, tag,
  `exams` = the exam name, options and `answer` index (MCQ).
- Diff every existing question/option/`answer:` line against `HEAD`: none may change (except a tag append
  for a merged duplicate, or an allowed answer fix).

## 10. Report, then ask

Report to the user (chat language per their global rules):
- every question added: previous-year or practice, kind (MCQ/written), file, section, number, exam/source tag;
- merged duplicates (which existing question got which tag);
- new sections, answer fixes, answers that could not be verified;
- files skipped and why (no exam name/date, unreadable, not a question);
- the check/bank counts before → after.

Then **ask before committing**. The user's approval of the port is also approval to publish it. After the
user approves:
- clear the input, question by question: a question whose porting is finished (added as new, or merged into one
  already in the bank) is deleted from its input file. A skipped question stays there with a short reason. When no
  question is left in a file, delete the whole file, and its images with it. An image or page file is deleted when
  every question on it is finished. Use `git rm` if the file is tracked, otherwise move it to the macOS Trash;
- delete from the input only after step 9 has passed, and in the same commit that adds the questions, so a stopped
  port never loses one;
- run the checks of step 9 once more, then `npm test` in `live-it-mcq-website/`;
- commit using the repo's usual style (`git log -5` for the current format) and push to `main`
  (`git push origin HEAD:main`; if the current branch is not main, push it to main the same way);
- the "EXAM site (GitHub Pages)" workflow rebuilds the website from the four question folders on every push to
  `main`, so the new questions are live a few minutes later. Watch the run, then open one new question on the
  live site and report that it is there.

## How the website follows the question folders

The website has no database of its own for questions: every deploy reads the Markdown again
(`live-it-mcq-website/bank.py`, called by `scripts/build_next.py`).

| Folder | What the site takes from it |
|---|---|
| `1. All-previous-year-answer/mcq-answers/` | previous-year MCQs with answers and explanations |
| `1. All-previous-year-answer/written-answers/` | previous-year written questions with model answers |
| `2. All-previous-year-question/written/` | extra exam tags for written questions that are also in the answer files |
| `3. Practice-answer-only/mcq-answer/` | practice MCQs |
| `3. Practice-answer-only/written-answer/` | practice written questions |
| `2. …/mcq/`, `4. Practice-question-only/` | nothing: they are question-only copies for reading and printing |

So any change in these folders (a port, a hand edit, a fixed answer) reaches the site with the next push to
`main`. A question that exists only in a question-only folder, without an answer, does not appear on the site;
that is why a port always writes the answer file too.
