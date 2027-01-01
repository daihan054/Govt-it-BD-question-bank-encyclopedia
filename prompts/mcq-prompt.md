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

**Task:** write the explanation under each existing answer, in Bangla, starting from the basics.

**Goal:** a reader who has never studied the topic reads the explanation once, understands the idea, and can then
answer any similar MCQ. The usual mistake is to write for someone who already knows: "C stores arrays in row-major
order, so the flat position is 0 × 6 + 2 × 2 + 1 = 5" is correct and useless to a reader who does not know that in
`int data[2][3][2]` the first number is the blocks, the second the rows and the third the columns. Say that first.

### 2.1 Language

- Every explanation, in every file, is in **Bangla**. Write the way a friendly teacher talks to a first-year student:
  short sentences, one idea in each.
- **Technical terms stay in English, in English letters**: array, block, row, column, pointer, primary key, subnet
  mask, normalization, voltage. Never translate them (no "সারি", "স্তম্ভ", "প্রাথমিক চাবি") and never spell them in
  Bangla letters (no "অ্যারে", "পয়েন্টার"). Names, commands and code stay in English too.
- The first time a term appears, say in a few plain Bangla words what it is: "`primary key` মানে এমন একটি column, যার
  মান প্রতিটি row-তে আলাদা"।
- Code, formulas and values taken from the question keep their digits and spelling. In `gk.md`, `bangla.md` and
  `math.md` prose, Bangla digits are fine.
- Grammar (`english.md`): the explanation is in Bangla, the example sentences stay in English with their meaning in
  Bangla.

### 2.2 Structure (keep this order and these headings)

1. **`**সঠিক উত্তর: (x) ...।**`** and one simple sentence that says why. No formula and no unexplained term here.
2. **`**আগে বেসিকটা বুঝি**`**: what the thing in the question *is*, before anything is solved. Take the question's own
   code, table or numbers apart piece by piece and say what each piece means. Use a list, a small table or a picture.
   Skip nothing because it is "known".
3. **`**এবার প্রশ্নটা সমাধান করি**`**: go from the basics to the answer in small steps (`ধাপ ১`, `ধাপ ২` ...), with the
   question's own values. One step does one thing. A formula comes only after the reader has seen by hand or in the
   picture why it is true. For a fact question (a year, a name, a definition) this part is the story that makes the
   fact easy to remember, and the heading may be `**মনে রাখার সহজ উপায়**`.
4. **`**বাকি অপশনগুলো কেন ভুল**`**: every other option, one line each: what it really is, or which mistake leads to it.
5. **`**পরীক্ষার জন্য মনে রাখুন**`**: 3 to 6 short bullets with the facts, formulas and shortcuts that similar MCQs ask.

A one-fact question needs a short basics part (two to four sentences); a trace, a calculation or a concept needs a full
one. Do not pad: every sentence teaches something the reader needs.

### 2.3 Pictures and tables

- Show, do not only tell. Whenever the idea has a shape (memory layout, array, tree, graph, stack, table join, circuit,
  network, timeline, process states, layers), the reader must *see* it: a small Markdown table when a table is enough,
  otherwise a drawn figure. A question whose code is traced gets a trace table (one row per step).
- Draw the figure yourself as an **SVG** with the question's own values, the answer highlighted, a colour per idea and
  few words. Keep an existing picture when it is right and helps; drop it when it only repeats the text or shows
  something else.
- File: `images/<topic>-<what>.svg` in the answer folder. A plain `<svg xmlns=... width=... height=... viewBox=...>` with
  a white background `<rect>`, text of 16 px or more in `font-family="Arial, 'Noto Sans Bengali', sans-serif"`, nothing
  outside the viewBox, no text over a line or over other text, no script, no link, no outside font or image. It is read
  on a phone, so keep it at most 900 wide and simple.
- In the text: `![what the picture shows, in words](images/<topic>-<what>.svg)` and under it one line in italics that
  says what to look at.

### 2.4 Correctness

- The question, the options and the `answer:` line are never touched (MAIN PRINCIPLE).
- When rewriting an existing explanation, keep its checked facts and carry over everything a similar question could ask.
  Rule 2 holds here too: look the subject up on the web first, as in Section 1, confirm the answer and the facts, and
  only then write. One search may serve several questions on the same idea.
- Work every calculation out again and trace every program by hand (run it when a compiler is at hand); the numbers in
  the text, the table and the picture must agree.
- If the stated answer looks wrong, do not change it in this pass: report it, and Section 1 decides.
- If a question or option has a misprint, say so in the explanation. Never copy text from a source.

### 2.5 Exact shape

3-space indent; two trailing spaces end the question and option lines. Only the lines between `<blockquote>` and
`</blockquote>` may be edited. The question file in `2. All-previous-year-question/mcq/` gets the question and options
only, never an answer or an explanation block.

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

   **আগে বেসিকটা বুঝি**

   ...

   **এবার প্রশ্নটা সমাধান করি**

   ...

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ...

   **পরীক্ষার জন্য মনে রাখুন**

   - ...

   </blockquote>
   </details>
```

### 2.6 A worked example

The question: `int data[2][3][2]={0,1,2,3,4,5,6,7,8,9,10,11}; int i=0, j=2, k=1; printf("%d\n", data[i][j][k]);`
with the options 0, 5, 6, 11. This is the level and tone every explanation should have:

````
**সঠিক উত্তর: (b) 5।** `data[0][2][1]` মানে প্রথম block-এর শেষ row-এর দ্বিতীয় column, আর সেই ঘরে আছে 5।

**আগে বেসিকটা বুঝি**

`int data[2][3][2]` একটি 3D array। তিনটি সংখ্যা বাম থেকে ডানে তিনটি জিনিস বলে:

- প্রথম `2` = মোট 2টি **block** (প্রতিটি block আসলে একটি 2D array, মানে একটি ছোট table)
- দ্বিতীয় `3` = প্রতিটি block-এ 3টি **row**
- তৃতীয় `2` = প্রতিটি row-তে 2টি **column**

তাই মোট ঘর = 2 × 3 × 2 = 12টি, আর `{0,1,2,...,11}`-এ ঠিক 12টি মান দেওয়া আছে।

মানগুলো কোন ঘরে কোনটা বসে? C আগে একটি row ভরে, তারপর পরের row-তে যায়। একটি block-এর সব row ভরে গেলে পরের block শুরু হয়। এই নিয়মের নাম **row-major order**। তাই ঘরগুলো এমন হয়:

![int data[2][3][2] কে দুটি block হিসেবে আঁকা; block 0-এর row 2, column 1 ঘরে 5](images/c-programming-3d-array-2x3x2-blocks.svg)
*সবুজ ঘরটি দেখুন: block 0, row 2, column 1।*

মনে রাখুন, C-তে গোনা শুরু হয় **0** থেকে। তাই প্রথম block হলো block 0, আর তৃতীয় row হলো row 2।

**এবার প্রশ্নটা সমাধান করি**

- ধাপ ১: `i=0, j=2, k=1`, তাই `data[i][j][k]` মানে `data[0][2][1]`।
- ধাপ ২: `[0]` = block 0। এর তিনটি row হলো `{0,1}`, `{2,3}`, `{4,5}`।
- ধাপ ৩: `[2]` = row 2, অর্থাৎ `{4,5}`।
- ধাপ ৪: `[1]` = column 1, অর্থাৎ দ্বিতীয় মান **5**। এটাই output।

**ছবি না এঁকে হিসাব করার উপায়:** `data[0][2][1]`-এর আগে কতগুলো ঘর পার হতে হয়, সেটা গুনুন। একটি block-এ 3 × 2 = 6টি ঘর, একটি row-তে 2টি ঘর।

$$\text{position} = 0 \times 6 + 2 \times 2 + 1 = 5$$

এখানে মানগুলো 0 থেকে পরপর সাজানো, তাই 5 নম্বর position-এর মানও 5।

**বাকি অপশনগুলো কেন ভুল**

- (a) 0 আছে `data[0][0][0]`-এ, একদম প্রথম ঘরে।
- (c) 6 আছে `data[1][0][0]`-এ। block 0 শেষ হওয়ার পর block 1-এর প্রথম ঘর এটি।
- (d) 11 আছে `data[1][2][1]`-এ, একদম শেষ ঘরে। `i`-এর মান 1 হলে এটি উত্তর হতো।

**পরীক্ষার জন্য মনে রাখুন**

- `a[X][Y][Z]`: X টি block, প্রতি block-এ Y টি row, প্রতি row-তে Z টি column। মোট element = X × Y × Z।
- `a[i][j][k]`-এর position = i × (Y × Z) + j × Z + k। 2D `a[R][C]`-তে `a[i][j]`-এর position = i × C + j।
- Address = base address + position × একটি element-এর size।
- Array declare করার সময় মান দেওয়া থাকলে শুধু **প্রথম** সংখ্যাটি খালি রাখা যায়: `int a[][3][2] = {...};`
- C ও C++ row-major order মানে, Fortran ও MATLAB column-major order মানে।
````

### 2.7 Running it over the whole bank

Files: every topic file in `1. All-previous-year-answer/mcq-answers/` and `3. Practice-answer-only/mcq-answer/`.
Many agents work at the same time, and none of them edits a bank file. `prompts/mcq_explanations.py` cuts the bank into
one small file per question and puts the finished explanations back, so nothing outside a `<blockquote>` can change:

1. `python prompts/mcq_explanations.py split <work folder>` writes `<work folder>/in/<set>/<topic>/<number>.md` for every
   question (`prev` or `prac`; the question, options, answer and present explanation).
2. An agent gets a range of numbers of one topic. For each it writes only the new explanation body, without indent, to
   `<work folder>/out/<set>/<topic>/<number>.md`, and its SVG files to `<work folder>/img/<set>/`.
3. `python prompts/mcq_explanations.py check <work folder> [<set>/<topic> [from-to]]` lists what is missing or breaks a
   rule above. An agent runs it on its range and fixes everything before it reports.
4. After every 10 or so finished questions, and at the end, the agent runs `python prompts/mcq_explanations.py commit
   <work folder> mcq/<topic>-<from> <set>/<topic> <from>-<to>`: it commits the clean explanations of the range and their
   pictures to the agent's own branch without a checkout (`CLAUDE.md` MASTER RULE 5). The main agent merges these
   branches into the intermediate branch, and that one into `main` as a single commit (MASTER RULE 6).
5. Without agents, `python prompts/mcq_explanations.py merge <work folder>` puts every checked explanation into its place, copies the
   pictures it uses, and proves that everything outside the explanations is byte-identical.

A finished `out` file is never redone, so the work can stop at any time (a session limit, for example) and go on from
there. Then run the checks of `to-add-in-the-repo/PORTING.md`, commit and push.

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
