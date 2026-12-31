# Written answers: the prompt file

This is the one prompt file for written questions and written answers. It replaces these older files in `prompts/`: `written-answer-prompt.md`, `written prompt.txt`, `rewrite-prompt.md`, `missing-question-prompt.txt`, `handover-prompts.md`, `coaching-class-question-search-prompt.md`, `suggestion-bb-ad-ict.txt`, `Not common.txt`, the four progress logs (`elaborate-written-answers-progress.md`, `embed-images-progress.md`, `mermaid-replacement-progress.md`, `theory-clustering-progress.md`) and the auto-resume files (`auto resume prompt.txt`, `auto-resume.ps1`, `schedule-resume.ps1`, `.gitignore`).

`to-add-in-the-repo/PORTING.md` points here for the written-answer rules: Section 1 is that spec.

**Precedence.** The repo's `CLAUDE.md` wins over this file wherever they differ, above all on the MAIN PRINCIPLE (MCQ question and option text never changes), the security rules, and the "Commit and push" rules (which branch, how large a commit on `main`, and commit trailers). The commit lines in this file are kept as they were written for the earlier runs; check them against the current `CLAUDE.md` before you commit. Older passes refer to `CLAUDE.md` rules by old numbers (RULE 1b, RULE 1f, RULE 2); those numbers belong to an earlier version of `CLAUDE.md`.

---

## Contents

1. [Writing a written answer](#1-writing-a-written-answer) (the full specification)
2. [Task: sort new questions from a folder of md files into the question bank](#2-task-sort-new-questions-from-a-folder-of-md-files-into-the-question-bank)
3. [Task: complete rewrite pass in easy English](#3-task-complete-rewrite-pass-in-easy-english)
4. [Task: find and fill missing answers](#4-task-find-and-fill-missing-answers)
5. [Task: trimming QA pass (handover prompt)](#5-task-trimming-qa-pass-handover-prompt)
6. [Task: coaching hand-note topic search](#6-task-coaching-hand-note-topic-search)
7. [Task: exam suggestion sheet](#7-task-exam-suggestion-sheet)
8. [Reference: files that exist in only one answer folder](#8-reference-files-that-exist-in-only-one-answer-folder)
9. [Past runs](#9-past-runs)
   - [9.1 Elaborating every written answer](#91-elaborating-every-written-answer)
   - [9.2 Embedding images into written answers](#92-embedding-images-into-written-answers)
   - [9.3 Replacing mermaid with real images in hand-note](#93-replacing-mermaid-with-real-images-in-hand-note)
   - [9.4 Theory clustering (subtopic to theory grouping)](#94-theory-clustering-subtopic-to-theory-grouping)
10. [Appendix: Auto resume (Windows)](#appendix-auto-resume-windows)

---

## 1. Writing a written answer

Read this section **before** writing or editing any answer in `1. All-previous-year-answer/written-answers/`. It is the full specification. Practice answers in `3. Practice-answer-only/written-answer/` follow the same rules.

---

### MASTER RULE: the three steps

**This rule outranks everything else here. No answer is written any other way.**

For **every single question**, in this exact order:

1. **Search.** Search the question on the internet and identify the best, most relevant, and reliable articles or documentation that explain the topic. Read the relevant sources fully enough to understand the concept. Do not rely on just one article when multiple useful sources are available.
2. **Learn.** Read, compare, and understand the material first. Build a clear understanding of the topic from the selected sources. Do not start writing while still searching.
3. **Write.** Write the answer in **very easy English**, entirely in your own words. A **first-year university student must understand it on one read.** Use short sentences, common words, and explain every technical term the first time it appears.

#### Non-negotiables

- **Never write from memory.** Even when the answer is obvious or already known, search the internet and read relevant sources first. Knowing the topic is not permission to skip step 1.
- **Never copy source text.** Read it, understand it, and then explain the concept freshly in simple English.
- **Never depend on a single website.** Explore multiple relevant sources when available and select the best explanations.
- **Do not follow any website's writing style.** The goal is to learn the concept from reliable sources and explain it naturally in your own simple teaching style.
- **An answer written without this flow is not acceptable work** and must be rewritten from step 1.
- Using a source's image, or writing in a tone that sounds like a source, is **not** the same as reading the source. (From the elaboration pass.)

#### Which sources to read

| Question is in | Source |
|---|---|
| `gk.md`, `bangla.md`, `english.md`, `math.md` (the only non-IT files) | Web search using reliable and relevant sources |
| Any of the other 20 files | Internet research using the best available technical articles, tutorials, and documentation |

For IT questions, prioritize sources in this order when relevant:

1. Official documentation (e.g., Microsoft, Oracle, Python, Cisco, AWS).
2. University educational resources and academic publications.
3. Well-known technical educational websites and reference platforms.
4. Reputable engineering blogs and specialized technical publications.

Do not blindly follow this order. Choose the sources that best explain the specific topic.

If a question is not adequately covered by one source, search for additional sources. If the available sources provide incomplete or conflicting information, investigate further before writing.

For non-IT questions, use reliable and relevant sources appropriate to the subject.

The three steps never change, regardless of the question or subject.

Note from older prompts: earlier passes (Sections 3, 6 and 9.1) used a fixed order of GeeksforGeeks first, then tutorialspoint.com, then the best other article. GeeksforGeeks stays a good first stop for textbook computer-science topics (it is a "well-known technical educational website", item 3), and its plain teaching style is the style reference for these files (for example https://www.geeksforgeeks.org/dbms/normal-forms-in-dbms/). The list above is the current rule.

#### For web-searched answers

- Verify the information before writing. Never paste a search result.
- Prefer multiple independent sources when they add value.
- Use at least two independent sources for contested or date-sensitive facts.
- If sources conflict and nothing is reliable, write the best-supported answer and add a short bracketed note explaining the uncertainty. Do not invent a confident fact.
- State the reference date for time-sensitive answers ("as of 2026").
- **No source or citation line in the answer body**: these files carry none. Research and verification happen during preparation, not in the output.

---

### Who reads the answer (role and audience)

You are writing the model answer for a government IT written exam. The reader is an examiner: a senior engineer, but not a specialist in every subtopic, who spends about 60 seconds on each answer.

The answer **earns marks** when:

- the definition is correct and clear;
- the right technical keywords are there (the examiner looks for them);
- the answer is structured (bullets or steps);
- a diagram is correct and labelled;
- maths shows every step, not just the final answer.

The answer **loses marks** when:

- it is vague or muddled;
- it uses wrong terminology;
- it is one unstructured paragraph (a wall of text);
- maths skips steps;
- it is needlessly long or goes outside the question.

Write the way a good candidate would write with a pen in the exam hall in about 10 minutes: clean, point by point.

**Do not write:**

- an introduction ("This is an important topic in computer science...");
- a restatement of the question;
- fillers such as "In conclusion" or "To sum up";
- anything about yourself ("As an expert...").
- Simple does not mean long. The answer must be both simple and to the point.

---

### The boundary rule

> The answer must not cross the question's boundary. It stays inside what the question actually asks.

Before writing, restate the question's **ask verbs and nouns**, and answer only those.

| Question says | Answer contains | Answer must NOT contain |
|---|---|---|
| "Define X" | definition, how it works, one example | X's history, rivals, a full taxonomy |
| "Difference between A and B" | a comparison table + why it matters | two separate tutorials on A and B |
| "Write an SQL query to…" | the query, explained line by line | a general SQL tutorial |
| "(ক) … (খ) …" multi-part | **every** part, clearly separated | one part answered, another skipped |

Elaboration means **more depth on the asked thing**, never **more topics**.

Missing a sub-part is as wrong as overshooting.

Example (from the rewrite pass): if the question asks only for "the role of the validation set", do not add a comparison of training and test sets. No extra section, no extra mnemonic, no extra related topic that the question did not ask for.

---

### Length and depth

| Question type | Target |
|---|---|
| Conceptual / explain / describe (IT) | 250–450 words |
| Compare / differentiate | 200–350 words + a comparison table |
| Code / query / algorithm | code + line-by-line walk-through + sample input and output + 1–2 variations + pitfalls |
| Numerical / math | full step-by-step solution + the formula + why each step |
| GK / one-line factual | 60–120 words: answer first, then context |
| Bangla literature / grammar | 150–300 words, in Bangla |

These are targets, not quotas. **Never pad to hit a number.** Easy language is not the same as a short answer: the words stay simple, the content stays detailed and exam-ready.

Exam page budget (used by the trimming pass, Section 5): in the real exam a student has about 5 minutes and at most one A4 page (minus margins) to handwrite one written answer; sometimes two medium answers share a page, sometimes one long answer fills a page, never more. For that pass a single-concept answer's prose (from `Answer:` to the next question, not counting fenced code, diagrams and tables) was held to about 200–350 words with a hard cap of about 380 words; a genuine multi-part question (several distinct sub-asks under one number) may run about 450–600 words; "Focus Writing" (essay / রচনা) and "Letter & Application Writing" / "পত্র লিখন" sections get a two-page budget of about 780 words. Diagrams, tables and code are cheaper to handwrite than the same content in prose, so they are never cut to save words.

Older rewrite-pass targets, kept for reference: a one-line factual answer 1–3 lines; an ordinary 10-mark theory answer 250–350 words; a diagram question = the diagram plus 3–5 lines of explanation. Keep the answer short enough to be finished by hand in the exam hall.

---

### Language

- **IT → very easy English.** The test: could a first-year university student read this once and understand it? Short active sentences, common words, every technical term explained on first use, no sentence that needs re-reading. Keep the existing note *"(Answered in English, as required for IT topics.)"* on Bangla-worded IT questions.
- **Bangla-worded non-IT → Bangla**, equally simple.
- Teacher's handnote voice, not robotic. Write as if explaining to one student sitting beside you.
- An answer in an IT file is always in English, even when the question is in Bangla. No Banglish anywhere.

#### Writing style details (from the rewrite pass and the older written prompt)

- Short sentences. One idea per sentence, about 10–20 words per sentence.
- Plain words: use (not utilise), make (not construct), need (not require), get (not obtain), show (not demonstrate), help (not facilitate), find (not ascertain), so (not therefore / hence), but (not however).
- Use "we" and "you". No formal academic tone.
- Put the definition first, in one simple line. Then explain it with "In simple words:" or "Simple example:".
- More bullets and tables, fewer long paragraphs. Use a table when the question asks for a comparison ("difference between X and Y") or when a list has to be compared; otherwise use bullets.
- Give a concrete example under an "Example" lead-in.
- Technical keywords (pointer, deadlock, normalization, subnet, pivot) stay in English. The examiner looks for them; never drop them.
- Avoid long, complex sentences joined with semicolons, and phrases such as "It is worth noting that", "Points that distinguish", "The threat that...".
- Put IP addresses, ports and code in backticks: `192.168.1.5:50000`.
- Maths, subnetting, scheduling, K-map, CRC and cache questions: step by step. First the FORMULA, then put in the numbers, and at the end a separate "Final answer:" line. Check every number by running it in Python before committing.

---

### Shape of an answer

Follow the house style already in these files: plain prose, `` `backticks` `` on key terms, bare lead-in lines as mini-headings, tables, fenced code. Do not invent a new heavy template.

```markdown
### 7. <question text, unchanged> *[tag, unchanged]*

Answer: <1-2 sentences answering exactly what was asked>

<simple explanation - short sentences, everyday words>

![<full descriptive sentence of what the diagram shows>](images/<name>.<ext>)

*<teaching caption>.*

| Point | A | B |
|---|---|---|

Example
<worked example with real numbers and real output>

Points to note
- <exam-ready bullet>
- <common mistake students make>
```

The question heading is `## 7. …` when it sits directly under a `# Subtopic (N)`, and `### 7. …` when it sits under a `## Theory (M)`.

Everything in the answer starts at **column 0**. The old 3-space indent existed only to keep the body inside the list item `1. `, and the question is a heading now.

No bold inside the answer body, and the `Answer:` label is never bold. A sub-heading inside an answer is a plain lead-in line, for example `(a) Address limitation`. If the question has options, the answer comes after the options; if it has a code block, the answer comes after the code.

Old format, for reference only (used before the questions became headings; do not use it now): the question was a bold numbered list item, `1. **Question text** *[exam tag]*`, and its answer body was indented 3 spaces for questions 1–9 and 4 spaces for questions 10 and above, with bullets written as `-` and never as `1.` at the start of a line.

#### Proven answer patterns (from the elaboration pass, Section 9.1)

- **Program answers:** the logic in plain words → the code → a **dry-run table** → sample input and output → complexity → common pitfalls and variations.
- **Sorting and searching:** the rule in plain words → the algorithm → a dry-run table → the complexity with its **derivation** (not just the final `O(...)`) → "Points to note" with the common exam mistake. Mistakes worth flagging: swaps versus comparisons in bubble sort; `2^n ≥ required` versus `2^n − 2`; an already sorted array is quick sort's **worst** case and insertion sort's **best**; `O(V + E)` assumes an adjacency list; binary search needs random access, so it cannot be used on a linked list.
- **Subnetting / CIDR:** bits to borrow from `2^n >= required`, the mask in binary and decimal, the **block-size shortcut** (`256 - interesting mask octet`), the boundary check, a full table of network / first / last / broadcast, an arithmetic check, and the common trap for that question type. VLSM answers also explain *why* the largest requirement is allocated first.
- **Base conversion:** the integer part pads on the **left**, the fractional part pads on the **right** when regrouping bits; check the result independently (for example multiply the decimal fraction by 16).
- **K-map:** list only the groups the final expression uses; a redundant group teaches a non-minimal cover.
- **DFA / automata:** give both an ASCII state diagram **and** a transition table; the examiner marks the table.
- **Maths:** formula + why each step + a check of the result + pitfalls.
- **Focus writing and essays:** full essays with verified figures and their dates; keep to any word limit the question states.

---

### Images and diagrams

**Every conceptual, architectural, or process answer must try to explain the concept visually with a real diagram image** (or an ASCII diagram when the structure is question-specific). Do **not** skip adding a diagram just because an image is not already saved locally: find and download a relevant, accurate diagram whenever needed.

**No ```mermaid blocks anywhere in these files.** Mermaid does not render in many readers and PDF exports.

- **Generic concept diagram** (TCP/IP layers, CIA triad, perceptron, B-tree, Agentic AI, Cloud Storage, etc.) → use a real image (reuse if already saved locally in `written-answers/images/` or `hand-note/images/`, otherwise find a suitable diagram from a reliable source).
- **Question-specific structure** (an ER diagram of *that exam question's* schema, a class diagram for *that* problem) → **no stock image can show it.** Use a markdown table or an ASCII figure inside a plain fence. These files already contain hundreds of ASCII diagrams; that is native house style, not a compromise. K-maps, logic gates, timing diagrams and subnet tables are drawn as markdown tables or ASCII art.
- **Never** leave a mermaid block, and **never** embed a wrong-but-available image just to remove one.
- Every label in a diagram is in English. No Bangla labels.
- A per-question calculation (a subnet split, a Gantt chart, a page-fault trace, a K-map simplification, a base conversion, a circuit calculation, a cache-address calculation) gets no stock image: its working is the answer.

Older rule, superseded: the rewrite pass (Section 3) said "no image links; draw the diagram yourself in mermaid or ASCII". All mermaid has since been removed (Section 9.1), so that rule no longer applies.

#### Where images come from

1. If a matching verified diagram already exists in `1. All-previous-year-answer/written-answers/images/` or `hand-note/images/`, reuse/copy it into `1. All-previous-year-answer/written-answers/images/`.
2. Otherwise, find a relevant and accurate diagram from a reliable source, download it, name it `<concept>.<ext>`, confirm it is a real image file, and save it to `1. All-previous-year-answer/written-answers/images/`.
3. Reference it as a **local relative path**: `images/<name>.<ext>`. **No `https://` image sources**: hotlinked images break when the source moves.
4. Format: long descriptive alt text (a full sentence describing what the diagram shows, not "diagram"), blank line, italic caption describing the diagram, at column 0 like the rest of the answer body.
5. **Open every downloaded image and look at it before using it.** File names and captions lie. Past passes caught an animated GIF with a blank first frame, an icon gallery that had lost the layer mapping, a figure from the wrong topic, a "coupling" image that was not about coupling, a terminal screenshot instead of a diagram, and a decorative banner with no content. A wrong download is deleted, not used.

---

### Edge cases

- A question that is content-free or incomplete (the figure is missing, the code is missing, or it reads "প্রশ্ন সংগ্রহ করা সম্ভব হয়নি") and was skipped before stays skipped, unless a usable answer is possible: then say in the first line of the answer what is missing, and work a standard example so the method is still learnable. Never silently invent the missing data.
- If the question text has a misprint (for example an IP address whose first octet was swallowed as the list number), do not touch the question line. Say so in the answer and answer every reasonable reading.
- If a question sits under the wrong subtopic (a misplaced question), do not move it. Open the answer by saying which subject it really belongs to, then answer it.
- If you are not 100% sure of an answer, put `<!-- verify -->` at the end of the line, and resolve it later with fresh sources.
- Never change the question line, the exam tag, or the question's own code block, options or table. Only the answer body is replaced.
- A Bengali numeral at the start of a line counts as `\d` for Python's regex, so a line inside an answer that starts with `১.` is counted as a question. Do not start an answer line with a Bengali or English number followed by `. ` at column 0 under the old list format; under the heading format, never start a line with `#`, `##` or `###` followed by a number.

---

### Hard invariants: what must never change

These protect `CLAUDE.md` RULE 1. Counts stay in sync **by not touching anything that counts.**

1. **Question headings stay byte-identical.** A question here is a heading, not a bold list item: `## 7. <text> *[tag]*`, or `### 7. …` under a `## Theory (M)` (see `CLAUDE.md` **RULE 1f**). The `#`s, the number, the text and the tag are all untouched; only the answer body changes. There is no `**` on a question heading; do not add one back.
2. **Never create a `## <n>.` or `### <n>.` heading inside an answer.** That is exactly the question-counting regex (`^#{2,3}\s+\d+\.\s`): one such line silently inflates every count in the file. A plain numbered list at column 0 inside an answer is fine now; it is no longer counted.
3. **Close every code fence at the same indentation it was opened at.** An indented fence closed at column 0 corrupts the fence state and silently changes the counted question total. This has already happened once and was caught only by the verifier.
4. **No subtopic or theory heading changes.** `# Subtopic (N)`, `## Theory (M)`, their counts, their order and the TOC block are untouched. Elaboration changes no count, so the TOC needs no regeneration. A heading's level is not part of its GitHub anchor slug, so the TOC links stay valid whatever level the heading sits at.
5. **Do not "fix" pre-existing cosmetic defects** while rewriting: ~90 question headings still lack a trailing `*[tag]*`, and 95 differ in wording from their counterpart in `2. All-previous-year-question/written/`. Touching them breaks byte-identity. List them for a separate cleanup commit instead.
6. **Preserve the `Answer:` label as-is**: plain `Answer:`, never `**Answer:**`. The answer body now starts at **column 0**, because the question is a heading and no longer a list item the body had to sit inside. A few questions use `Solution` or `উত্তর:`; leave those forms alone.
7. **The flat vs nested split is correct.** All 24 files use the **bullet** TOC; there is no table TOC in this folder. `c-programming`, `cloud-computing`, `compiler-and-toc`, `english`, `image-processing` and `ms-office` have no `## Theory (M)` heading at all, so their TOC is a flat list of subtopic bullets; the other 18 carry nested theory bullets. Do not convert either way.

---

### Verification before committing

**Do NOT run the `CLAUDE.md` reference TOC script on these answer files.** It emits a flat `| # | Subtopic | Questions |` table and only understands `##` headings, and in this folder a `##` line is a theory or a question heading, never a subtopic, because the subtopic itself is `#`. These files use the RULE 1b **nested bullet TOC** with `##` sub-topics, so running it would destroy the TOC. It also counts a bare `^\d+\.\s` line, which in this folder is ordinary list text inside an answer, not a question.

Check all of the following instead:

- question headings byte-identical to the baseline commit (`git show <base>:<path>`)
- question count unchanged
- zero ```mermaid
- every `images/...` path resolves to a real local file; no `https://` image sources
- no `^#{2,3}\s+\d+\.\s` heading inside any answer body
- code fences balanced (count indented fences too)
- `# Subtopic (N)` / `## Theory (M)` counts equal the real counted questions, counted as `^#{2,3}\s+\d+\.\s` headings
- every TOC anchor resolves to a real heading slug
- TOC order == body order, and top-level counts descending
- answer bodies have no bold
- every number in a maths answer has been checked by running it in Python

Also run `python3 to-add-in-the-repo/check_bank.py` and `live-it-mcq-website/bank.py` before and after, as `PORTING.md` asks.

---

### Commits (`CLAUDE.md` RULE 2, as written for the earlier passes)

One commit per chapter file, pushed as soon as that file passes verification.

```bash
git add 1. All-previous-year-answer/written-answers/<chapter>.md \
        1. All-previous-year-answer/written-answers/images/
git commit -m "<chapter>.md" -m "Committed by Daihan"
git push
```

**No Claude or AI reference anywhere**: no `Co-Authored-By`, no "Generated with Claude Code". This repo rule overrides any default attribution trailer.

Commit only when verification passed. A file that fails is fixed first: never committed broken, and never skipped silently.

(See the precedence note at the top: today's `CLAUDE.md` "Commit and push" section decides the branch, the commit size on `main` and the trailers.)

---

## 2. Task: sort new questions from a folder of md files into the question bank

Source: `written prompt.txt`. This is the older way of adding new questions to the question folders. New questions dropped into `to-add-in-the-repo/` are now ported with `to-add-in-the-repo/PORTING.md` (`CLAUDE.md` Rule 5). The Windows paths below are from the machine the task first ran on; today the question folders are `2. All-previous-year-question/mcq/` and `2. All-previous-year-question/written/`, and headings follow `CLAUDE.md` Rule 1.

Prompt (translated to English):

> I will now point you to a folder that holds only md files ("E:\Govt job\written-mcq-new-questions"). This folder holds both MCQ and written questions. Your task: pick one md file from the folder, extract all of its questions, then follow the process below. When the process for one md file is finished, delete that file from the machine. "Delete" does not mean a permanent delete: the file must go to the Recycle Bin. In this session you always have permission to move a file to the Recycle Bin; do not ask for permission each time. Keep the process going until all files are done.
>
> processDaihan: "If the question is an MCQ, put it into one of the md files inside this path ("E:\Govt job\last 16 years question\all-questions\mcq"); if it is a written question, put it into one of the md files inside this path ("E:\Govt job\last 16 years question\all-questions\written"). You categorize the questions, create md files by category, then put each question into its matching md file. In that md file, also write which subcategory of that category the question falls under. For instance: I give you 3 questions and all 3 are from C programming, so you write all 3 into `c-programming.md`. Inside `c-programming.md` there can be subcategories: say one question is about pointers, another about recursion, another about dynamic programming. Each question is appended under its matching subcategory. Mark the subcategory name as a `##` heading. If an md file for the question's category already exists, do not create a new md file: append the question at the end of its matching subcategory inside the existing file. So your main job is to categorize the questions, then subcategorize them. Keep every question intact; the exam tag and the page number stay. When one subsection holds several questions, number them 1, 2, 3; a new question's number is (last_number + 1). If the same question already exists, do not insert it again; just append the new question's tag in square brackets at the end of that repeated question. A question merges only if both its title and every option (including code blocks) are identical. Otherwise it becomes a separate numbered entry. When the work is done, git commit and push. Write "Committed by Daihan" in the commit; there must be no reference to Claude."
>
> So the loop is:
>
> ```
> while writtenFolderFileCount > 0 {
> 0) start selecting from the question part 1, then part 2, .... And do on.
> 1) select a file from the folder
> 2) extract all the questions
> 3) now run the processDaihan. The commit message is the doc file's name.
> 4) after processDaihan finished, move the docx file to recycle bin.
> 5) continue from step 0 until all the files done from that folder.
> 6) Follow claude.md to update the count properly.
> }
> ```
>
> Here is the file path: "E:\Govt job\written-mcq-new-questions". Take the md files one by one from here.

---

## 3. Task: complete rewrite pass in easy English

Source: `rewrite-prompt.md` (translated to English). This pass was run on the written answers before the elaboration pass (Section 9.1). Its writing rules are merged into Section 1. Where it conflicts with Section 1 (answer format, mermaid diagrams, source order, length), Section 1 wins; those parts are marked below. The rest can be pasted and run as it is.

### TASK

Do a COMPLETE REWRITE of every IT answer in the `1. All-previous-year-answer/written-answers/` folder, in very simple English.

THIS IS THE MOST IMPORTANT PART:

- This is NOT just making the language simpler. It is a COMPLETE REWRITE.
- For every question, FIRST read the sources (this prompt said geeksforgeeks.org), LEARN from them, then write the answer NEW from what you learned.
- Do not just look at the old answer and change its words. Forget the old answer; learn from the sources and write it new.
- Decision order as this prompt wrote it (Section 1's source rule is the current one):
  - On GeeksforGeeks? → learn from there and write.
  - Not on GfG, or not good there? → learn from tutorialspoint.com and write.
  - On neither? → write from your own knowledge. (Superseded: Section 1 forbids writing from memory; search for the best other source instead.)
- Structure, the kind of explanation, examples, table layout: all like GfG. But the writing is in your own words, never a copy.

### CURRENT STATE (when this prompt was written)

- `1. All-previous-year-answer/written-answers/` had 22 md files, 239 subtopics, 2,673 questions. Of these, 2,614 answers were written and 59 were skipped as content-free.
- `1. All-previous-year-answer/written-answers/REWRITE-PROGRESS.md` held a checklist of 206 IT subtopics.
- ai-and-ml.md: 11/11 sections already rewritten, committed and pushed.
- 195 IT sections were left.

(Today the folder has 24 files; check the real state before running.)

### SCOPE: which files

ONLY the IT files (18):
ai-and-ml, algorithm, c-programming, cloud-computing, compiler-and-toc, computer-fundamental, computer-network-security, computer-networks, data-structure, database, dld, electrical-and-electronics, image-processing, microprocessor-and-computer-architecture, oop, operating-system, software-engineering, web-technology

SKIP (general files, 4): math.md, gk.md, english.md, bangla.md

### THE LOOP

```
subtopicCompleted = 0
while (subtopicCompleted <= 239) {
    if (subTopic is general)  { skip it }
    else {
        startRewritingTheAnswerInEasyEnglish(onCompletion: {
            commitAndPush();
            subtopicCompleted += 1;
        })
    }
}
```

- When one `##` subtopic is finished, commit and push AT ONCE. Do not batch.
- Do not wait for my command. Keep running continuously until all 239 are done.

### ROLE / AUDIENCE, WRITING STYLE, QUESTION BOUNDARY

These are in Section 1 ("Who reads the answer", "Writing style details", "The boundary rule"). Follow them as written there. Two extras from this prompt: copying source text word for word is not allowed; you may follow a source's structure, table layout and standard examples. Copyright was not a concern for this prompt because the material is personal study material, not a published book; Section 1's "never copy source text" still holds.

### DIAGRAM (superseded in part)

- If GeeksforGeeks has a relevant diagram, bring that in too.
- This prompt said: give no image link; draw it yourself with mermaid or ASCII so it renders in markdown; mermaid types flowchart/graph, erDiagram, sequenceDiagram, stateDiagram-v2, classDiagram, gantt; where mermaid does not fit (K-map, logic gate, timing diagram, subnet table) use a markdown table or ASCII art. **Superseded:** today there is no mermaid anywhere; follow "Images and diagrams" in Section 1.
- Every label in a diagram is in English. No Bangla labels.

### ANSWER FORMAT (superseded)

This prompt kept the old list format: `1. **Question text** *[exam tag]*`, then the answer indented 3 spaces for questions 1–9 and 4 spaces for 10 and above; only the question bold, no bold anywhere in the answer (not even "Answer:"); plain-text sub-headings such as `(a) Address limitation`; backticks on IP, port and code; bullets with `-`, never `1.` `2.` at the start of a line; for an MCQ, the answer after the options; for a code block, after the code. **Today** questions are headings and answers start at column 0: follow "Shape of an answer" in Section 1. Length and table rules are merged into Section 1.

### LANGUAGE

- Answers in IT files are ALWAYS in English, even when the question is in Bangla.
- NO BANGLISH anywhere. Only English.
- Skip the general files (math, gk, english, bangla); do not touch them.

### EDGE CASES

- A content-free or incomplete question (no figure, no code, "প্রশ্ন সংগ্রহ করা সম্ভব হয়নি") that was skipped before stays skipped.
- If you are not 100% sure of an answer, put `<!-- verify -->` at the end of the line.
- Never change the question line, the exam tag, or the question's own code block, options or table. Only the "Answer:" block is replaced.

### VERIFY: before every commit

- Heading count == real question count
- Every answer's indent is right (3 for Q1–9, 4 for Q10+) (old format; today: answers at column 0, see Section 1)
- No bold in any answer
- Code fences balanced
- Maths numbers checked by running Python

### COMMIT

- One `##` subtopic finished → one commit + push.
- Commit message: `"<file name> — <section name>"`
- Commit body: `"Committed by Daihan"`
- NO reference to Claude or AI.
- Every commit updates REWRITE-PROGRESS.md.

```bash
git commit -m "database.md — Normalization" -m "Committed by Daihan"
git push
```

### REPORT

When each file is finished, report:

- how many sections were rewritten
- how many are left
- how many are marked `<!-- verify -->`

---

## 4. Task: find and fill missing answers

Source: `missing-question-prompt.txt` (translated to English). `~\all-questions\written` is the old name of today's `2. All-previous-year-question/written/`; "written-answers" is `1. All-previous-year-answer/written-answers/`; "answer-prompt" is Section 1 of this file.

> In the md files of our "written-answers" folder, this has happened: a subtopic is in the TOC, but its questions have no answers. For example, the "ER Diagram & Database Design" subtopic of "written-answers/database.md" is in the TOC, but not one of its questions has an answer. So your job: take each md file of the "written-answers" folder, take its TOC, and check whether every question of that TOC has an answer (the corresponding md file in the `~\all-questions\written` folder holds every question). If a question has no answer, answer it. Check every md file of the written-answers folder this way. I wrote the loop below to make your work easier.
>
> Loop over "~\all-questions\written": take a subtopic, then in the same md file of the answers folder, look at the same subtopic and find which question answers are missing.
>
> ```
> loop:
> questionsMdFileArray[]
> for(i=0; i<questionsMdFileArray.count; i++ ) {
>   subtopicArray = questionsMdFileArray[i]
>    for(j = 0; j< subtopicArray ; j++) {
>       questionsArray[] = subtopicArray [j]
>        for(k =0; k< questionsArray ; k++ ) {
>            step 1: search the same md file in "written-answers" folder
>            step 2: search the same subtopic in that md file
>            step 3: search the questionsArray[k] under that subtopic in "written-answers" folder
>            step 4: write answer of that question by following "answer-prompt"
>        }
>    }
> }
> ```
>
> I wrote the loop so you understand what I mean.

---

## 5. Task: trimming QA pass (handover prompt)

Source: `handover-prompts.md`. The handover itself, kept so it can be pasted and run. Two things have changed since it was written: the question format is now headings (`## 7.` / `### 7.`, answer at column 0), so the script's `^\d+\.\s+\*\*` question pattern and the "bold question-text lines" check below must be adapted to `^#{2,3}\s+\d+\.\s`; and mermaid blocks no longer exist in these files. The page-budget rules are also summarised in Section 1 under "Length and depth".

### Handover prompt: `1. All-previous-year-answer/written-answers` trimming pass

Paste everything below this line into a fresh Claude Code session. This runs on a **different machine** than the one that did the trimming, so the repo path is different too: use `~` below, not an absolute Mac path.

---

Repo: `~/Govt-it-question-bank-last-16-years-compact-it` (git, main branch)

#### Background

This is a Bangladeshi govt/bank IT exam question bank. In a real exam, a student gets ~5 minutes and at most one A4 page (minus margins) to handwrite each written-answer: sometimes 2 medium answers share a page, sometimes 1 long answer fills a page, never more. A prior session audited `1. All-previous-year-answer/written-answers/*.md` (3,422 questions across 24 files) and found many answers were far longer than what's realistically handwritable, then ran a multi-agent trimming pass.

**That trimming work is DONE and already COMMITTED + PUSHED** to `main` as commit `6f3d484dade0198df0a96b6940f3e4b68b0dbe54` ("1. All-previous-year-answer/written-answers: trim over-long answers to fit exam page/time constraints"). **Run `git pull` first thing** to get it onto this machine. Your job is a **QA pass + safety audit + one follow-up commit** for anything your QA pass changes: not a fresh trimming job, and not expected to be the only commit for this whole effort (the trimming itself is already committed as `6f3d484`; yours will be a second, smaller commit on top, only if you actually change something). Read the status below carefully before doing anything.

#### Reference commits: study these before starting

Two commit hashes matter for this task, and it's worth actually looking at both before you touch anything, so you internalize the exact editing pattern already used rather than reinventing it:

- **`4478647ea92fc578bf5db44007b90bc6135c49cf`**: the baseline, i.e. the state of `1. All-previous-year-answer/written-answers/` right before any trimming happened. This is what "safety audit" step 3 below diffs against.
- **`6f3d484dade0198df0a96b6940f3e4b68b0dbe54`**: the trimming commit itself, applied on top of that baseline.

Run `git show 6f3d484dade0198df0a96b6940f3e4b68b0dbe54 -- 1. All-previous-year-answer/written-answers/oop.md` (or any of the other 19 files) to see real before/after examples of the pattern: prose sentences and redundant bullet points removed or condensed, while every table, mermaid block, ASCII diagram, and code fence is left byte-for-byte untouched. That diff IS the pattern: match its style and scope in your own QA-pass edits (step 2 below), don't introduce a different editing style.

#### What was actually done (so you know exactly where things stand)

**24 total files in `1. All-previous-year-answer/written-answers/`. 4 were never touched because they never needed it**: their answers were already naturally short (well under the 380-word cap) from the original audit: `english.md` (avg 73 words), `math.md` (avg 83), `gk.md` (avg 26), `ms-office.md` (avg 318, only 1 question). Nothing to do with these 4 files.

**The other 20 files were all trimmed** by 6 parallel agents (one review pass each, no cross-checking between them). Partway through, a bug was found and fixed in the counting tool (it wasn't recognizing this repo's 3-4-space-indented code fences, so it was miscounting diagrams/tables/code as "prose" and inflating word counts): every agent's final numbers below already reflect the corrected tool. Total: roughly 700+ over-long answers were identified across these 20 files; the large majority were trimmed to a realistic exam length.

**6 files are now fully clean (0 answers remaining over 380 words), nothing left to do on these:** `software-engineering.md`, `electrical-and-electronics.md`, `bangla.md`, `computer-fundamental.md`, `programming-languages.md`, `ai-and-ml.md`.

**14 files still have some answers over 380 words.** In every case, the agent that handled that file *reviewed each one individually* and left it on purpose, judging it a genuine multi-part/composite question (several distinct sub-asks bundled under one number) that legitimately needs more space, not bloated prose. **Nobody double-checked these judgment calls against each other: that's your QA job.** Exact locations (file → subtopic/theme → word count of each remaining answer):

- **computer-networks.md: 13 remaining (the most of any file, give this extra scrutiny):** Routing Protocols & Route Configuration (497, 394, 386w) · Networking Fundamentals & Terminology (438, 421w) · Application Layer Protocols & Troubleshooting/DNS,DHCP,HTTPS (487, 391w) · Physical Layer & Transmission Media (428, 402w) · OSI & TCP/IP Reference Model > TCP/IP Model (408w) · Transport Layer TCP & UDP (381w) · Network Address Translation NAT & PAT (480w) · Error Detection & Data Communication/CRC,Throughput (482w)
- **microprocessor-and-computer-architecture.md: 10 remaining:** RAID Architecture & Storage (452, 437w) · Microprocessor vs Microcontroller (524w) · Bit-Width & Speed Comparisons (532w) · Memory Hierarchy & Storage (448w) · Cache Memory (459w) · Secondary Storage HDD vs SSD (430w) · Instruction Pipelining & Hazards (580w, the largest single one, a 5-part mega-question) · Assembly Language & Addressing Modes (400w) · Multi-Core & Multi-Threading (397w)
- **data-structure.md: 5 remaining:** Tree (428, 427, 391w) · Stack vs Queue/LIFO vs FIFO Comparison (387w) · Hashing & Hash Tables (438w)
- **database.md: 4 remaining:** Transaction Management & ACID Properties (474, 429, 381w) · Normalization Concepts 1NF/2NF/3NF/BCNF (462w)
- **dld.md: 2 remaining:** both in Logic Families TTL vs CMOS (516, 510w)
- **computer-network-security.md: 2 remaining:** Cryptography (408w) · Cryptography & Network Security Scenarios (478w)
- **oop.md: 1 remaining:** OOP Concepts (Inheritance & Polymorphism) (405w)
- **web-technology.md: 1 remaining:** HTML & Web Fundamentals (389w)
- **operating-system.md: 1 remaining:** CPU Scheduling Algorithms (415w)
- **c-programming.md: 1 remaining:** Operators, Data Types & Language Concepts (393w)
- **image-processing.md: 1 remaining:** Morphological Operations (426w)
- **algorithm.md: 1 remaining:** Greedy Algorithms/Fractional Knapsack (389w)
- **cloud-computing.md: 1 remaining:** Cloud Service Models (389w)
- **compiler-and-toc.md: 1 remaining:** Linker & Loader (392w)

That's ~44 answers total across 14 files needing your review. Everything else in all 20 files (the other 650+ originally-flagged answers) has already been trimmed and should not need further action, but your safety audit (step 3 below) should still cover all 20 files, not just these 14, since that's a structural/content-loss check, not a word-count check.

#### Rules used throughout (apply the same standard in your QA pass)

- Target ~200-350 words for a single-concept answer's text (from "Answer:" to the next numbered question, excluding fenced code/diagrams): that's the ~380-word hard cap for fitting one A4 page.
- A genuine multi-part/composite question (several distinct sub-asks bundled under one number, e.g. "Explain X; also explain Y; what is Z") may run ~450-600 words since it must cover multiple sub-answers, but should still be trimmed if bloated well past that.
- "## Focus Writing" (essay/রচনা) sections and "Letter & Application Writing"/"পত্র লিখন" sections get a 2-page (~780 word) budget instead: already confirmed fine, don't touch them.
- NEVER delete or shrink a mermaid diagram, ASCII diagram, code fence, or markdown table: those are cheaper to handwrite than equivalent prose, so they're always kept; only the surrounding prose gets trimmed.
- NEVER touch: question text, the exam citation bracket `*[Exam Name Date CMPCT 123]*`, question numbers, any `##` / `###` heading, the TOC, or any file outside `1. All-previous-year-answer/written-answers/`.
- NEVER invent new technical facts or change the actual correct answer/conclusion: only compress existing correct content. If unsure whether a cut is safe, leave it.
- Bengali text: never retype from memory; only delete/keep existing verbatim blocks, or copy byte-exact from context already in the file.

#### Tool: recreate this script (e.g. at /tmp/list_long_answers.py) and use it throughout

````python
# -*- coding: utf-8 -*-
"""
list_long_answers.py <1. All-previous-year-answer/written-answers/file.md> [threshold=380]
Lists every question whose ANSWER text (from the "Answer:" marker to the end of that numbered
block, excluding fenced code/diagram content) exceeds the word-count threshold, skipping
anything under a "Focus Writing"/"Letter & Application Writing"/"পত্র লিখন" heading (2-page
budget, already fine). Prints: line_number  word_count  question_snippet
"""
import io, re, sys

NUM = re.compile(r"^\d+\.\s")
WORD = re.compile(r"\S+")
ANSWER_MARK = re.compile(r"^\s*(\*\*)?Answer:?(\*\*)?", re.IGNORECASE)
QTEXT = re.compile(r"^\d+\.\s+\*\*(.*?)\*\*")

path = sys.argv[1]
threshold = int(sys.argv[2]) if len(sys.argv) > 2 else 380

lines = io.open(path, encoding="utf-8").read().split("\n")
if lines and lines[0].strip() == "<!-- TOC START -->":
    e = lines.index("<!-- TOC END -->") + 1
    while e < len(lines) and lines[e].strip() in ("", "---"):
        e += 1
    lines = lines[e:]
offset = len(io.open(path, encoding="utf-8").read().split("\n")) - len(lines)

cur = None
cur_start = None
cur_h2 = ""
fence = False
blocks = []
for i, l in enumerate(lines):
    if l.strip().startswith("```"):   # IMPORTANT: strip() first — fences in this repo are
        fence = not fence              # indented 3-4 spaces under numbered answers, not at
        if cur is not None:            # column 0. Missing the strip() here was a real bug
            cur.append(l)              # found mid-pass that inflated word counts by miscounting
        continue                       # indented code/diagram/table content as "prose".
    if not fence and l.startswith("## "):
        cur_h2 = l
        continue
    if not fence and NUM.match(l):
        if cur is not None:
            blocks.append((cur_h2, cur_start, cur))
        cur = [l]
        cur_start = i
        continue
    if cur is not None:
        cur.append(l)
if cur is not None:
    blocks.append((cur_h2, cur_start, cur))

def word_count(block_lines):
    n = 0
    fence = False
    started = False
    for l in block_lines:
        if l.strip().startswith("```"):
            fence = not fence
            continue
        if ANSWER_MARK.match(l):
            started = True
        if started and not fence:
            n += len(WORD.findall(l))
    return n

results = []
TWO_PAGE_HEADINGS = ("focus writing", "letter & application writing", "letter writing", "potro likhon", "পত্র লিখন")
for h2, start_idx, b in blocks:
    h2l = h2.lower()
    if any(k in h2l or k in h2 for k in TWO_PAGE_HEADINGS):
        continue
    wc = word_count(b)
    if wc > threshold:
        m = QTEXT.match(b[0])
        q = m.group(1) if m else b[0]
        results.append((start_idx + offset + 1, wc, q[:80]))

results.sort(key=lambda r: -r[1])
print("%d answers over %d words in %s" % (len(results), threshold, path))
for line_no, wc, q in results:
    print("  line %5d  %4d words  %s" % (line_no, wc, q))
````

#### Your tasks, in order

1. `git pull` to get commit `6f3d484` onto this machine. Then run `git log -1` and `git show --stat 6f3d484` to confirm it's there and touched exactly the 20 files listed above under "what was done" (all under `1. All-previous-year-answer/written-answers/`), nothing else.

2. **QA pass: use multiple agents in parallel to go faster**, the same way the original trimming pass was done: split the 14 files with remaining flagged answers into a few disjoint groups (e.g. by rough answer-count balance: `computer-networks.md` (13) and `microprocessor-and-computer-architecture.md` (10) are the biggest, so each probably deserves its own agent; group the smaller ones together) and run one background agent per group, all at once, each editing only its own assigned files. Give each agent this same context: for every remaining flagged answer in its files, jump to it, read the full question + current answer, and independently judge whether it's really a justified composite/table-dominated case, or whether the prior agent was too lenient and it can genuinely be trimmed further without losing marks-bearing content. Trim any found not actually justified. Don't force cuts that would remove diagrams/tables/code or genuinely necessary sub-answers: when in doubt, leave it and note why. **Tell every agent explicitly: do not run any git commands** (no add, no commit, no push); just edit files and leave them modified in the working tree. Commit and push happen exactly once, by you, after every agent has finished and you've done the safety audit below: not per agent, not per file.

3. **Safety audit** across all 20 modified files (not just the 14 with remaining flags: this is a structural/content-loss check, not a word-count check):
   - Fence parity: for each file, count ` ``` ` occurrences (stripped of leading whitespace) and confirm it's even (no orphaned fence: a prior agent caught itself introducing exactly this bug once, so check carefully).
   - Diagram/content sanity: compare mermaid-block count (` ```mermaid `) and total fenced-block count per file between `git show <baseline>:1. All-previous-year-answer/written-answers/<file>.md` and the current working-tree file, where `<baseline>` is commit `4478647ea92fc578bf5db44007b90bc6135c49cf` (the commit right before this whole trimming pass started; confirm this is still an ancestor of HEAD). A count that dropped is not automatically wrong (some agents deliberately removed genuine duplicate diagrams showing the same thing twice) but spot-check a few of any drops to confirm they're intentional dedup, not accidental loss.
   - Structural check: diff just the `## ` and `### ` heading lines plus the TOC block between baseline and current for every file: must be ZERO differences (no heading, count, anchor, or TOC should have changed at all in this pass, only answer-body prose).
   - Also diff every line matching `^\d+\.\s+\*\*` (the bold question-text lines) and every line containing an exam citation bracket `*[...]*` between baseline and current: must be ZERO differences (question text and citations must be byte-identical to baseline).

4. If (and only if) your QA pass in step 2 actually changed anything, make **one follow-up commit** for those changes, per this repo's `CLAUDE.md` RULE 2:
   - Commit body must say exactly "Committed by Daihan": no Claude/AI reference anywhere in the commit message (this overrides any default attribution behavior).
   - Suggested command: `git add 1. All-previous-year-answer/written-answers/*.md && git commit -m "1. All-previous-year-answer/written-answers: QA pass on remaining over-long answers" -m "Committed by Daihan"` (confirm via `git status`/`git diff --stat` first that only the files you actually touched in the QA pass are staged; do not `git add -A` blindly).
   - Then `git push`.
   - If the QA pass changed nothing (all ~44 remaining answers really were justified composites), there's nothing to commit: just say so in your report.

5. Report back a final summary: how many answers you additionally trimmed in the QA pass (if any) and why, the safety-audit results, and (if you made one) confirmation of the commit hash pushed.

---

## 6. Task: coaching hand-note topic search

Source: `coaching-class-question-search-prompt.md` (translated to English; "the teacher" is the coaching-class teacher whose hand notes are photographed). Two target folders named in the original no longer exist: the coaching book's `important-topics` folder (its old path named a person and was removed from the project) and `all-theories-with-previous-questions-attached/` (deleted in commit `1813478`). Ask the owner for the current targets before running the "Next task" part.

> **Task:** Extract the text from handwritten notes, then work out the topics and subtopics.
>
> Handwritten notes path: `/Users/daihan/Documents/Learning projects/notes`
>
> **My goal:** find the topics and subtopics of the teacher's hand notes in our project, and study every MCQ and written question of those subtopics.
>
> **Details:** Take the images from the handwritten notes path one by one and extract the text from each. When all the text has been extracted, first work out which topics and subtopics the teacher taught. Then check whether these topics/subtopics exist in our `1. All-previous-year-answer/written-answers` and `1. All-previous-year-answer/mcq-answers` folders; where they do, give me the list of those topics/subtopics. Then, if the teacher taught any subtopic/topic that is not in these two folders, give me that list too.
>
> **Output format:** the output is written in বাংলা (Bengali), headings included. Three sections:
>
> ```
> ## What the teacher taught
> <Topic>:
>   1. <subtopic>
>
> ## What the teacher taught that is also in "1. All-previous-year-answer/written-answers" and "1. All-previous-year-answer/mcq-answers"
> <topic>:
>   1. <subtopic>
>
> ## Topics the teacher taught that are in neither folder
> <topic>:
>   1. <subtopic>
> ```
>
> **Next task:** After giving the output above as text in the chat, add the topics and subtopics from the "taught by the teacher and also in `1. All-previous-year-answer/written-answers` and `1. All-previous-year-answer/mcq-answers`" list to the md file in the coaching book's `important-topics` folder (we already did some of them). Skip anything already there. Then add the "taught by the teacher but in neither folder" topics as theory to the corresponding md file in the folder `~/Govt-it-question-bank-last-16-years-compact-it/all-theories-with-previous-questions-attached`. The theory must be in very easy language, so that it reads like my own hand note, not robotic; the style is the GeeksforGeeks easy-English style; a university first-year student must understand it easily; draw the necessary diagrams if needed.
>
> At the end of this task, git commit and push automatically.

---

## 7. Task: exam suggestion sheet

Source: `suggestion-bb-ad-ict.txt` (translated to English). The repo-root `mcq` and `written` folders it names are today's `2. All-previous-year-question/mcq/` and `2. All-previous-year-question/written/`. To reuse the prompt for another exam, change the exam name, the date, the target folder and the two file names; existing sheets live under `Suggestion/` (one folder per exam).

> Analyse every question in the mcq folder (`/Users/daihan/Documents/Learning projects/Govt-it-question-bank-last-16-years-compact-it/mcq`) and the written folder (`/Users/daihan/Documents/Learning projects/Govt-it-question-bank-last-16-years-compact-it/written`), and analyse the attached doc. The Bangladesh Bank AD (ICT) 2026 exam is one month away: build a suggestion for this exam. The suggestion goes in this folder (`/Users/daihan/Documents/Learning projects/Govt-it-question-bank-last-16-years-compact-it/Suggestion/BB AD(ICT) 2026 suggestion`): the MCQ suggestion in `mcq-bb-ad-ict-suggestion.md` and the written suggestion in `written-bb-ad-ict-suggestion.md`.
>
> Point to be noted: Bangladesh Bank used to publish separate circulars for Assistant Programmer and Assistant Maintenance Engineer. Now these 2 posts are merged and named AD (ICT), Assistant Director ICT.

---

## 8. Reference: files that exist in only one answer folder

Source: `Not common.txt`. Checked again against the repo: still true.

Between `1. All-previous-year-answer/written-answers/` and `1. All-previous-year-answer/mcq-answers/`, only one file in each folder has no counterpart:

- only in `written-answers/`: `image-processing.md`
- only in `mcq-answers/`: `mechanical-engineering.md`

---

## 9. Past runs

Condensed from the four progress logs. Each pass is finished; what follows is what was done, the standards a future run must reuse, and anything left open.

### 9.1 Elaborating every written answer

Source: `elaborate-written-answers-progress.md`. Baseline commit `238df65`.

**What was done.** Every answer in `1. All-previous-year-answer/written-answers/` (24 files, 3,500 questions) was elaborated under the MASTER RULE (search, learn, write), and all 259 mermaid blocks were removed: 58 became downloaded diagrams, 201 became ASCII figures or markdown tables. Median answer length rose sharply (for example database.md 132 → 365 words, operating-system.md 119 → 406, gk.md 17 → 140, math.md 78 → 273, english.md 104 → 372); the count of thin answers (under 150 words) went to zero in every IT file except two answers whose question text was never captured. Files that were already deep (data-structure, dld, electrical-and-electronics, image-processing, microprocessor, oop, web-technology, cloud-computing, compiler-and-toc, ms-office) got a top-up pass: mermaid removal and gap filling only.

**Standards to reuse** (now part of Section 1): the three-step MASTER RULE; the generic-vs-specific diagram rule; the program, sorting, subnetting, base-conversion, K-map, DFA and maths answer patterns; flag missing figures, misprints and misplaced questions inside the answer instead of touching the question line; give a date for every fact that moves; one commit per file, progress file updated in the same commit.

**Corrections made to wrong answers** (examples of what a pass should catch):
- operating-system.md, CPU Scheduling Q3 (round robin, quantum 2): wrong Gantt chart; corrected to CT 11/10/6.
- dld.md, Number Systems & Codes Q3: `(651.124)₈` to hex had the fraction `.2A8`; correct is `.2A` (pad the fraction on the right).
- dld.md, K-map Q21: listed four groups while the final expression used three; regrouped to a minimal cover.
- c-programming.md, Output Tracing & Control Flow Q4, Q5, Q14: only one of two or three code fragments was answered; all fragments answered.
- bangla.md: three সারমর্ম answers were written against a duplicated stanza instead of the real poem (দারিদ্র্য, হে মহাজীবন); fixed. 28 line-initial Bengali numerals replaced because they inflated counts.
- computer-networks.md, Transport Layer Q21: unreadable OSI/TCP-IP ASCII figure redrawn.
- gk.md: facts updated (LDC graduation deferred to 2029, the 2026 World Cup result, Ancelotti to Brazil, Lutfur Rahman); bangla.md: current opposition updated to the February 2026 parliament.

**Flags recorded in the answers** (question lines untouched): computer-fundamental.md Q71–74 print IPs with the first octet missing (both readings answered); `ACNS` could not be confirmed as a standard acronym; ai-and-ml.md "Machine Learning Concepts" Q4 has no captured question text; software-engineering.md "Software Design Principles" Q2 and "Software Cost Estimation" Q1 lost their tables (answers state the assumed data); algorithm.md BFS/DFS and Kruskal questions lost their figures; math.md: an impossible HCF 12 / LCM 15 pair, a set identity in Q5 missing a bar, four missing-figure questions, an underdetermined boat Q1; two data-structure.md questions are misplaced under the Tree heading; computer-network-security.md date-sensitive answers (number of CII organisations, the meaning of "CTC", the name of the 2026 cyber law) state their date and what to recheck.

**Bugs the verifier caught** (keep running the checks): a fence opened with 3 spaces but closed at column 0 in ai-and-ml.md dropped the count from 70 to 38; a replace whose end marker matched its own start marker overwrote a ` ```sql ` fence; one body spliced into two sections swapped the NoSQL Q1 and JDBC Q2 answers; a splice tool treated `#include` at column 0 inside a code fence as a heading. Section tools must be fence-aware.

**Left open:**
- `CLAUDE.md` once required syncing to `all-theories-with-previous-questions-attached/`, which was deleted in commit `1813478`; strike any remaining reference to it.
- Cosmetic defects in question lines (7 missing `**` in computer-networks.md, about 90 missing `*[tag]*`, nested `**` in some database.md questions) were left alone because touching them breaks byte-identity; they need their own cleanup commit.
- Done since: the `compiler-and-toc.md` count desync (its one question lacked its `1. ` prefix in `2. All-previous-year-question/written/`) was fixed in its own commit; the written folder then counted 3,500 questions.

Dropped from the log: the per-file lists of every GeeksforGeeks page that was read, and the wave-by-wave narrative. They were a record, not instructions.

### 9.2 Embedding images into written answers

Source: `embed-images-progress.md`. Baseline commit `238df65`.

**The task as given:** "Add an image to every written answer that needs one. Read the answer, fetch a relevant image from the internet, then embed it. The loop is the same as before: md file → work → commit → push → update progress → next md file."

**What was done.** All 24 files: image references in `written-answers/` went from 136 (in 7 files) to about 900, and image files from 75 to 310. Every reference is a local relative path; no remote image sources. Most images were copied from `hand-note/images/` (331 verified diagrams there); the rest were downloaded fresh and checked.

| File | Q | Images before → after |
|---|---:|---|
| computer-networks.md | 565 | 0 → 110 |
| computer-network-security.md | 205 | 14 → 109 |
| software-engineering.md | 158 | 42 → 106 |
| algorithm.md | 146 | 0 → 66 |
| database.md | 312 | 34 → 66 |
| data-structure.md | 103 | 0 → 57 |
| operating-system.md | 217 | 18 → 54 |
| microprocessor-and-computer-architecture.md | 141 | 0 → 52 |
| ai-and-ml.md | 70 | 17 → 49 |
| oop.md | 131 | 0 → 45 |
| dld.md | 158 | 0 → 37 |
| computer-fundamental.md | 208 | 4 → 31 |
| web-technology.md | 79 | 0 → 28 |
| cloud-computing.md | 39 | 6 → 27 |
| c-programming.md | 303 | 0 → 22 |
| compiler-and-toc.md | 26 | 1 → 17 |
| electrical-and-electronics.md | 41 | 0 → 12 |
| programming-languages.md | 13 | 0 → 8 |
| image-processing.md | 7 | 0 → 5 |
| math.md | 100 | 0 → 4 |
| gk.md | 221 | 0 → 2 |
| ms-office.md, english.md, bangla.md | 1, 116, 140 | 0 → 0 (none needed) |

**Decisions to reuse:**
- Only generic concept diagrams get an image. Per-question working stays as text, table or ASCII: subnetting calculations, expression conversions, numeric traversals, K-map and Boolean simplifications, base conversions, sorting traces, complexity derivations, CPU-cycle and cache-address maths, circuit analysis, Gantt charts, page-fault traces, Banker's algorithm, function-point calculations, "draw the class diagram / DFD for X", SQL query writing, coding exercises and output tracing.
- c-programming.md was deliberately restrained: 280 of 303 questions are code or output traces, where the code is the answer.
- math.md gets only the Venn diagram of union and intersection; gk.md only the electromagnetic spectrum and the transistor (a photo of a person or place is neither a teaching diagram nor safe to redistribute); english.md, bangla.md and ms-office.md get none, because language work and a four-formula Excel answer have no mechanism to draw.
- image-processing.md: the Butterworth filter and Canny questions stayed text, because no faithful figure was found.
- Wrong downloads were caught and deleted (a coupling/cohesion asset, a terminal-screenshot "SQL injection", a disjoint-sets Venn); two speculative copies that fit no answer were deleted rather than forced in.
- Question numbering restarts inside each theory heading, so any script that keys answers by number must key by (theory heading, number); the first computer-network-security.md pass missed 13 blocks because of this.
- Helper scripts used (they lived in a scratchpad and must be recreated if needed): `gfg.sh` (list full-size image URLs on a GeeksforGeeks page), `dl.sh` (download with a referer and delete anything that is not really an image), `insert_img.py` (insert a block after a unique anchor line), `verify_answers.py <baseline> <file>` (the full invariant check, including every `images/…` path resolving).

Nothing left.

### 9.3 Replacing mermaid with real images in hand-note

Source: `mermaid-replacement-progress.md`. This pass was on `hand-note/`, not on the written answers, but its method is the same one the written answers use.

**The task as given:** read every `.md` under `hand-note/`; for each ` ```mermaid ` block, understand the surrounding note, find the real diagram for it on the internet (GeeksforGeeks first, otherwise the best source), download it into `hand-note/images/`, and replace the block with a relative-path image plus a teaching caption and a source credit. Draw mermaid **only** when no suitable image exists anywhere. `hand-note/Petrobangla-short-suggestion-hand-note/` is an extract of the main topics, so many of its blocks are duplicates: reuse the image already downloaded.

**What was done.** 857 mermaid blocks → 0 across 19 hand-note files; 331 image files in `hand-note/images/` (largest: computer-networks.md 80, algorithm.md 41, software-engineering.md 31).

**Method per diagram (reuse it):**
1. Read the mermaid and the note around it; decide what it teaches.
2. Each `##` section ends with `*Source (GfG): <url>*`: fetch that page and list its image URLs. If GfG lacks it, search wider.
3. `curl -sSL -A "Mozilla/5.0" -o hand-note/images/<name> <url>`
4. Open the downloaded file with the Read tool and look at it before using it (this caught an animated OSI GIF with a blank first frame, a device icon gallery without the OSI-layer mapping, a transport-layer multiplexing figure in an FDM/TDM/WDM section, an FTP two-box tree weaker than the mermaid, a `coup-coh.png` that was not about coupling, and a decorative UI/UX banner).
5. Write a caption that keeps every fact the mermaid carried (ports, numbers, order) plus what the image adds, and credit the source.
6. Apply the change with a script that refuses unless exactly one block matches (`replace_mermaid.py`), so a wrong match is reported instead of guessed.
7. Commit per batch, push, then regenerate the progress file.

**Deliberately left as mermaid:** in hand-note computer-networks.md, the network-troubleshooting decision flowchart (cable → ipconfig → ping loopback → gateway → 8.8.8.8 → DNS) and the 16-step LTE attach ladder: both are note-specific, and a generic image would contradict the text. (Hand-note rules belong to the hand-note prompt file; check there before changing these.)

Nothing left.

### 9.4 Theory clustering (subtopic to theory grouping)

Source: `theory-clustering-progress.md`. Finished 2026-09-17.

**What was done.** Mixed subtopics were split into themed groups (today's `## Theory (M)` level under `# Subtopic (N)`), first in `2. All-previous-year-question/written/`, then the identical grouping replayed onto `1. All-previous-year-answer/written-answers/`; then a fresh analysis for `2. All-previous-year-question/mcq/`, replayed onto `1. All-previous-year-answer/mcq-answers/` file by file. All four folders are done. Subtopics with one theme were left flat ("no split"). The exact question-to-theme assignment is now encoded in the committed files, so a replay reads it from the question folder instead of from a plan.

**Method (reuse it for any regrouping):**
- Extract each question block by exact byte slice from the source; never retype Bengali or long text. Copy Bengali theme names byte-exact from the file (Unicode normalisation drifts when retyped).
- Keep any preamble text that sits between a subtopic heading and its first question (for example a "Best Tutorial" line) and re-insert it right after the heading. Losing it was a real bug, caught only by the content check.
- After every file: check that the multiset of question blocks is identical to `git show HEAD:<path>`, rebuild the TOC, check every TOC anchor resolves, then commit and push.
- For an audit, the "before" baseline is the commit right before the task's own first commit, not whatever was HEAD when the conversation began. Using a too-early baseline once made a real, earlier-written MCQ answer (mcq-answers/dld.md Q3, "digital circuit shown in the figure") look new; it was wrongly deleted and then restored. The 70-file audit against the right baseline (`e02aea6`) came out clean.
- Parallel agents sharing one git index caused two commit races. Use a separate worktree per agent, or serialise commits (today's `CLAUDE.md` master rule requires worktrees).

**Files with no split anywhere:** written: c-programming, cloud-computing, compiler-and-toc, english, image-processing, ms-office. MCQ: programming-languages, software-engineering, ai-and-ml, compiler-and-toc, cloud-computing.

**Grouping decisions, written questions** (subtopic → themes, with counts at the time):

| File | Subtopic split → themes |
|---|---|
| ai-and-ml | AI & ML (23) → Cybersecurity & Information Security 6, Machine Learning Concepts 4, Mathematics & Aptitude 3, Writing & Composition 3, Software Engineering & Programming Concepts 2, Algorithms & Problem Solving 2, Database Concepts 1, General Knowledge & Trivia 1, Digital Communication & Modulation 1 |
| algorithm | Searching & Graph Algorithms (6) → Graph Algorithms (MST) 1, Searching Algorithms 1, Number Theory Programs (Prime Numbers) 2, General Knowledge 1, Binary Search Tree Construction 1 |
| bangla | বাংলা ব্যাকরণ ও সাহিত্য (61) → বাংলা ব্যাকরণ (Bangla Grammar) 49, বাংলা সাহিত্য (Bangla Literature) 12; Focus Writing (41) → Essay & Composition Writing 29, General Knowledge (Bangladesh Facts) 8, Reading Comprehension (Bangla Passage) 2, Translation 2 |
| computer-fundamental | Computer Fundamentals & Acronyms (114) → Computer Fundamentals & Acronyms 80, Bangla Language 8, English Language 11, Mathematics & Aptitude 7, General Knowledge (Bangladesh & World) 8 |
| computer-network-security | Social Engineering & Cyber Attacks (32) → Network & Infrastructure Attacks 19, Social Engineering Attacks (Phishing & Pharming) 4, Cyber Attack Overview & Classification 9; Authentication & Access Control (16) → Two-Factor / Multi-Factor Authentication 8, Digital Signatures & Certificates 6, Other (LDAP, Password Protection) 2; Cryptography & Network Security (14) → Core 5, Operating System Questions (Misplaced) 2, Software Release Security Practices 1, GK / English Essay Questions (Off-topic) 6 |
| computer-networks | Subnetting & IP Addressing (119) → Subnetting & CIDR Calculations 80, IP Address Classes & Public/Private Ranges 28, IP Addressing Fundamentals & Special Addresses 11; OSI & TCP/IP Reference Model (57) → OSI Model 29, TCP/IP Model 12, OSI vs TCP/IP Comparison 7, Networking Protocols & PDU Concepts 4, Off-topic 5; Networking Devices (24) → Devices 19, Network Topology 1, Off-topic 4; Physical Layer & Transmission Media (21) → main 15, Off-topic 6; Multiplexing & Bandwidth (19) → main 18, Off-topic Math 1; Routing Protocols (19) → main 18, Off-topic Math 1; NAT (17) → NAT & PAT 13, Off-topic 4 |
| data-structure | Stack (20) → Stack Operations & Expression Conversion 15, Stack vs Queue / LIFO vs FIFO 5; Linked List (15) → Fundamentals & Operations 9, Array vs Linked List 6 |
| database | SQL Queries (95) → SQL Query Writing Practice 82, SQL Output Analysis & Query Tracing 8, Views, DDL & Relational Algebra Concepts 5; DBMS Architecture & Features (26) → DBMS Fundamentals & Advantages 13, DBA Roles & Responsibilities 6, DBMS Architecture 4, Table vs View & Materialized View 3; Normalization & Database Design (23) → Normalization Concepts 22, Off-topic (duplicate ER-diagram question) 1 |
| dld | Logic Gates & Universal Gates (34) → Universal Gates Proofs & Implementation 22, Basic Logic Gates & Digital Fundamentals 12; K-Map (24) → K-Map Simplification 21, Off-topic 3; Combinational Circuits (23) → Adders & Custom Combinational Logic 11, Multiplexers, Decoders & Displays 12; Sequential Circuits (17) → Latch vs Flip-Flop 7, Counters & Clock Circuits 7, Combinational vs Sequential 3 |
| electrical-and-electronics | Electrical Circuits & Protection Devices (13) → Circuit Analysis & Theorems 4, Protection Devices 2, AC-DC Conversion & Transformers 3, Power Systems & Frequency 3, Battery vs Capacitor 1 |
| gk | Bangladesh Affairs (114) → Liberation War & Bangabandhu History 39, Geography & Natural Resources 15, Constitution, Politics & Governance 12, Economy, Banking & Institutions 12, Energy & Power 6, ICT & Digital Bangladesh 9, Sports 2, Culture, Literature & Awards 10, Current Affairs & Misc 9; International Affairs (70) → International Organizations & Abbreviations 20, World Geography 11, Global Economy & Development 13, Current Conflicts & Geopolitics 8, Sports 7, History, Civilization & Personalities 11 |
| math | Arithmetic & Algebra (17) → Word Problems 7, Algebraic Identities (x + 1/x) 4, Surds & Logarithms 3, Number Series 2, Magic Square 1; Set Theory & Discrete Math (13) → Set Theory 7, Propositional & Predicate Logic 6; Basic Arithmetic & Average (11) → Averages 4, Number Theory 6, Number Series 1; Ratio, Proportion & Mixtures (4) → main 3, Time & Work 1; Probability & Statistics (4) → Probability 3, Statistics 1; Discrete Math & Recurrence (3) → Recurrence Relations 1, Mathematical Induction 2 |
| microprocessor-and-computer-architecture | Microprocessor Architecture & Functions (36) → Definition & Functions 4, Microprocessor vs Microcontroller 5, CPU, ALU & Control Unit 5, Registers & Flag Register 6, Bus Architecture 4, GPU 3, Bit-Width & Speed Comparisons 3, 8086/8088 Architecture 2, I/O & Peripheral Interfacing 3, Cache Memory 1 |
| oop | Java Programming & Methods (18) → Java/C# Coding Exercises 11, Java Platform Concepts (JVM/JDK/JRE/GC) 7; OOP Concepts (11) → OOP Concepts 5, Basic Programming (Loops & Series) 3, Math & Aptitude 2, General English Essay 1 |
| operating-system | OS Concepts & Process Management (7) → Process States & Multithreading 3, Hardware & Microprocessor Comparisons 3, Software Engineering Challenges 1 |
| programming-languages | Core Programming Languages (7) → Leap Year 1, AI Search Algorithms 1, SDG 2, RSA & Cryptography 1, English Grammar Correction 1, OS Page Replacement (LRU) 1 |
| software-engineering | Software Project Management & Organization (9) → Project Management & Team Leadership 7, Version Control & Maintenance 2; Software Design Principles (5) → Design Principles 4, UI Design Mistakes 1 |
| web-technology | HTML & Web Fundamentals (32) → HTML & Web Fundamentals 30, Web Services (SOAP vs REST) 1, General English Translation 1 |

**Grouping decisions, MCQ questions:**

| File | Subtopic split → themes |
|---|---|
| algorithm | Sorting Algorithms (20) → main 19, Off-topic (Data Compression) 1; Algorithm Design Paradigms (9) → Paradigms 5, Fundamentals & Definition 4 |
| bangla | বাংলা ব্যাকরণ (167) → সন্ধি ও বিচ্ছেদ 13, সমাস 15, কারক ও বিভক্তি 11, শব্দ গঠন, শ্রেণি ও উৎস 39, শব্দার্থ, সমার্থক ও বিপরীত শব্দ 29, বানান ও শুদ্ধিকরণ 16, বাক্য ও বাক্যতত্ত্ব 17, ধ্বনিতত্ত্ব ও ভাষার মৌলিক উপাদান 17, Off-topic 10 |
| c-programming | Arrays & Functions (15) → main 14, Off-topic 1; Programming Concepts (8) → Programming & OOP Concepts 4, Off-topic 4 |
| computer-fundamental | Hardware Components & Peripherals (69) → main 47, Off-topic 22 |
| computer-network-security | Cyber Attacks & Threats (20) → main 16, Security Devices & Firewalls 4; Cyber Ethics & Cyber Law (6) → main 4, Off-topic 2; Security Principles (CIA Triad) (5) → main 4, Off-topic 1 |
| computer-networks | Networking Fundamentals & Terminology (75) → Core Networking Concepts & Protocols 56, Network Types & Topology 9, Off-topic 10 |
| data-structure | Data Structure Basics (25) → Core 24, Off-topic 1; Data Structures & Algorithms (12) → Core 11, Off-topic 1 |
| database | SQL Commands & Queries (52) → Command & Query Writing 35, Output Analysis & Tracing 9, Off-topic 8; DBMS Concepts & Architecture (34) → Concepts, Architecture & Administration 25, File Processing & Data Organization 6, Off-topic 3; Transaction Management & ACID (14) → ACID & Transaction Control 13, Off-topic 1; Keys in DBMS (11) → Keys, Constraints & Uniqueness 9, Off-topic 2; Relational Model & Terminology (8) → Fundamentals 7, Off-topic 1; Database Fundamentals & SQL (7) → SQL Query Writing Tasks 5, Off-topic 2. The 40-question "Model Test: BB AD (ICT) Exam Two — Database Management" block stays one unit by design. |
| dld | Logic Gates & Universal Gates (16) → Core 15, Off-topic 1; Digital Logic & Number Systems (6) → Core 4, Off-topic 2 |
| electrical-and-electronics | Circuits & Components (83) → Power Systems, Transformers, Machines & Protection 23, Transistors, Op-Amps & Amplifiers 18, Circuit Analysis & Network Theorems 17, Semiconductor Devices & Diodes 11, Passive Components & Materials 10, Signals & Waveforms (Misplaced) 3, Off-topic 1; Power Systems & Generation (18) → main 15, Off-topic (Mechanical Engineering) 3 |
| english | English Grammar (168) → Prepositions 27, Sentence Correction, Transformation & Structure 24, Tenses, Verb Forms & Conditionals 23, Idioms, Phrasal Verbs & Vocabulary Usage 22, Parts of Speech & Sentence Elements 19, Articles & Determiners 13, Number, Plural & Gender 12, Active & Passive Voice 11, Narration 9, Word Formation 5, Off-topic 3 |
| gk | Everyday Science (194) → Everyday Science (Physics, Chemistry, Biology & Astronomy) 81, Off-topic CS & IT 71, Off-topic Bangla 13, Off-topic GK & Current Affairs 12, Off-topic Maths 10, Off-topic English 7; Bangladesh Affairs (171) → main 169, Off-topic 2; International Affairs (119) → main 112, Off-topic 7 |
| math | Algebra (48) → Core Algebra & Equations 42, Off-topic CS/OS/Security 6; Percentage, Profit & Loss (25) → main 22, Off-topic 3; Analytical Reasoning (10) → Puzzles 4, Off-topic Computer Architecture & Testing 6; Time & Work (9) → Rate Problems 4, Off-topic Networking & GK 5; Basic Arithmetic (3) → main 2, Off-topic Bangla Vocabulary 1. "Speed, Time & Distance (4)" was left unsplit although mostly mislabelled: that is a labelling problem for a later pass. |
| mechanical-engineering | Thermodynamics & Heat Transfer (10) → main 8, Off-topic 2 |
| microprocessor-and-computer-architecture | CPU & Registers (35) → CPU Architecture, ALU & Registers 22, Bus Architecture & Interfaces 8, Processor Generations & RISC vs CISC 5; Memory Hierarchy (28) → main 26, Off-topic 2; Secondary Storage (13) → main 12, Off-topic 1 |
| ms-office | MS Office & Shortcuts (4) → General Computer & OS Knowledge 2, English Language & Literature 2 |
| oop | Polymorphism & Overloading (16) → main 13, Destructors 2, Abstract Classes 1 |
| operating-system | Process Management & Scheduling (24) → Process States & Scheduling 20, Digital Logic Circuits 1, Virtual Memory & Paging 1, File System Mounting 1, OS Kernel Concept 1; Linux Commands & Administration (9) → Linux/UNIX Commands 7, Database Roles & Privileges 1, Windows Networking Utilities 1 |
| web-technology | Web Services & APIs (6) → REST APIs & Message Formats 5, Web Application Security 1; Full Stack & Web Servers (5) → Web Servers & CMS 3, Cisco Telephony/Server Platforms 2 |

**Left open:** one commit from that night (computer-fundamental.md in `2. All-previous-year-question/mcq/`) carries a `Co-Authored-By` trailer, against the commit rule of the time; fixing it would mean rewriting published history, so it was left for the owner to decide. The old Folder 5 (`all-theories-with-previous-questions-attached/`) sync check no longer applies: that folder was deleted.

Dropped from the log: the per-question number lists for each theme (the grouping is in the committed files) and the "plan ready, not applied" status notes, which were overtaken when every folder was finished.

---

## Appendix: Auto resume (Windows)

Source: `auto resume prompt.txt` (translated to English), `auto-resume.ps1`, `schedule-resume.ps1`, `.gitignore`. This set-up kept a long task running across Claude session and rate limits on the Windows machine. It was written for the hand-note mermaid replacement (Section 9.3), which is finished; to reuse it for another long task, change the "is the job finished?" check, the progress folder (`hand-note`), the prompt text, `$Repo` and `$Session` in the scripts.

### What is installed

A RECURRING task in Windows Task Scheduler:

```
task name : ClaudeAutoResume
interval  : every 30 minutes, for up to 365 days
runs      : prompts\auto-resume.ps1
log       : prompts\auto-resume.log
```

It lives on disk and Windows runs it by itself, so it keeps firing even when Claude stops, VSCode is closed, or the PC is rebooted.

ALGORITHM (every 30 minutes):

```
if the work is finished (0 mermaid left)
    -> the task unregisters itself and never runs again

else if work has MOVED within the last 25 minutes
    -> a session is still running; DO NOTHING, try again in 30 min

else if Claude says "session limit / rate limit"
    -> DO NOTHING, try again in 30 min

else (it was limited before, and the session has now reset)
    -> AUTO RESUME from where it stopped
```

So if it hits the limit 10 times, it restarts by itself 10 times. A mistake in reading the reset time does not matter: it just tries again.

### The bugs that were caught: do not repeat them

**BUG 1 (the original problem):** the resume was scheduled with CronCreate. But CronCreate's own docs say: "Jobs live only in this Claude session - nothing is written to disk, and the job is gone when Claude exits." The `durable` flag: "Has no effect." So the job lives in Claude's MEMORY, not on disk. When the session limit hits, the session dies, so the job dies too: exactly the event it was built for destroys it. That is why Task Scheduler is used, not CronCreate.

**BUG 2 (wasted 9 hours on the night of 14–15 Oct):** the "already running" check was written as: if any claude.exe process is alive → skip. But the user's VSCode session keeps its claude.exe alive even while it sits IDLE. So from 23:38 to 08:38, 19 ticks in a row logged "ALREADY RUNNING (pid 16668)" and skipped, and the work stopped completely.

LESSON: a live process ≠ work in progress.

Now "actively running" is measured by PROGRESS: whichever is newer of the last commit and the last file written in `hand-note/`. If nothing moves for 25 minutes, the work counts as STALLED, and it resumes even if an idle claude.exe is around.

**BUG 3 (small, but the guard would never fire):** git's `%ct` is a UTC epoch, but in PowerShell 5.1 `Get-Date -UFormat %s` is not reliably UTC: with the +06 offset every commit looked 6 hours old. Now `[DateTimeOffset]::UtcNow.ToUnixTimeSeconds()` is used.

**BUG 4 (caught while testing):** with quotes inside `powershell -Command "..."` in a scheduled task, the task RUNS but FAILS silently (LastResult: 1). So always use `-File`, never `-Command`.

### Tested, not assumed

- Does the scheduler really fire: a probe task was due to fire at 22:07:34, and it fired at exactly 22:07:34 and wrote the log.
- Does the whole thing really work: on 14 Oct at 22:38 the task started Claude by itself and finished dld.md (491 → 447 mermaid).
- After the fix, the decision logic was dry-run and compared:

  ```
  old logic -> SKIP (claude.exe exists)   <-- the 9-hour bug
  new logic -> RESUME (489 min stalled)   <-- correct
  ```

### Commands

Check that it is installed:

```powershell
Get-ScheduledTask -TaskName ClaudeAutoResume
Get-ScheduledTaskInfo -TaskName ClaudeAutoResume      # NextRunTime
```

Read the log (every decision is written there):

```powershell
Get-Content "prompts\auto-resume.log" -Tail 30
```

Run it once now (without waiting):

```powershell
Start-ScheduledTask -TaskName ClaudeAutoResume
```

Install again / change the interval:

```powershell
powershell -ExecutionPolicy Bypass -File prompts\schedule-resume.ps1
powershell -ExecutionPolicy Bypass -File prompts\schedule-resume.ps1 -EveryMinutes 15
```

Stop it:

```powershell
powershell -ExecutionPolicy Bypass -File prompts\schedule-resume.ps1 -Remove
```

### What Claude does (inside the session)

0. If a tool result says "session limit" or "rate limit", there is no need to schedule anything now: ClaudeAutoResume is already installed. Just update the progress file, commit and push.
1. In a long task, after every finished file:
   - run `prompts\mermaid-replacement-progress.py`
   - commit and push (CLAUDE.md RULE 2 as it was then: body "Committed by Daihan", no AI/Claude reference; check today's `CLAUDE.md` commit rules).

   This does two things: no work is lost, and the poll sees the commit time and knows a session is still running, so two Claudes never run at the same time.
2. `prompts\mermaid-replacement-progress.md` is the single source of truth. Do not rely on anything you remember: that file is regenerated from the repo.

### Files to ignore

The old `prompts/.gitignore` kept the lock file and the log out of git:

```
.auto-resume.lock
auto-resume.log
```

### `auto-resume.ps1` (verbatim)

````powershell
# auto-resume.ps1 - one tick of the 30-minute auto-resume poll.
#
# WHY A POLL AND NOT A ONE-SHOT TIMER
# CronCreate jobs live in Claude's memory only - its own docs say "nothing is
# written to disk, and the job is gone when Claude exits", and the `durable` flag
# "has no effect". They also fire only while the REPL is idle. A session limit
# usually ends the session, so the cron job is destroyed before its fire time.
# That is why auto-resume kept being missed. The Windows Task Scheduler runs this
# script instead: it is on disk, owned by the OS, and survives Claude exiting,
# VSCode closing and a reboot.
#
# Polling beats a single alarm set to the reset time, because it does not depend
# on parsing that time correctly. Every 30 minutes it simply tries again:
#
#   every 30 minutes:
#       if the work is finished              -> unregister the task, stop for good
#       else if work MOVED in the last 25 min-> a session is actively running,
#                                               do nothing, retry in 30 min
#       else if claude says it is LIMITED    -> do nothing, retry in 30 min
#       else (it was limited and the session has since reset)
#                                            -> AUTO RESUME where it paused
#
# "Actively running" is measured as PROGRESS (last commit / last file write),
# never as "a claude.exe exists" - see the note at step 2a for why that
# distinction cost 9 hours.
#
# So ten limits in a row means ten automatic restarts, with nothing to get wrong.
#
# Run by: the "ClaudeAutoResume" scheduled task (see schedule-resume.ps1)

$ErrorActionPreference = 'Continue'

$Repo     = 'E:\Govt job\Daihan GOVT Job\last 16 years question'
$Log      = Join-Path $Repo 'prompts\auto-resume.log'
$Lock     = Join-Path $Repo 'prompts\.auto-resume.lock'
$Session  = '75e8be6a-fad9-4127-b2aa-1861a05de913'
$TaskName = 'ClaudeAutoResume'

function Log($m) {
    $line = "[{0}] {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $m
    Add-Content -Path $Log -Value $line -Encoding utf8
}

# --- 1. don't let two ticks overlap (a real run can take longer than 30 min) ---
if (Test-Path $Lock) {
    $age = (Get-Date) - (Get-Item $Lock).LastWriteTime
    if ($age.TotalHours -lt 6) { Log "skip - a run started $([int]$age.TotalMinutes) min ago is still going"; exit 0 }
    Log 'stale lock older than 6h - taking over'
}
New-Item -Path $Lock -ItemType File -Force | Out-Null

try {
    # --- 2. is the job already finished? then stop polling for good -----------
    $left = (Select-String -Path (Join-Path $Repo 'hand-note\*.md'),(Join-Path $Repo 'hand-note\*\*.md') `
                           -Pattern '^```mermaid' -ErrorAction SilentlyContinue | Measure-Object).Count
    Log "mermaid blocks left: $left"
    if ($left -eq 0) {
        Log 'TASK COMPLETE - unregistering the scheduled task, no more polling'
        Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
        exit 0
    }

    # --- 2a. is work ACTIVELY PROGRESSING? then do nothing this tick ----------
    #
    # BUG THIS REPLACES (cost 9 hours on 14-15 Oct): the test used to be simply
    # "does a claude.exe process exist?". But the user's interactive VSCode
    # session leaves a claude.exe alive while it sits IDLE waiting for input, so
    # 19 consecutive ticks logged "ALREADY RUNNING (pid 16668)" and skipped all
    # night. A live process does NOT mean work is happening.
    #
    # So measure PROGRESS, not liveness: the most recent of the last commit and
    # the last write anywhere under hand-note/. If nothing has moved for
    # $StallMins, the work is stalled - even if an idle claude.exe is sitting
    # there - and we resume.
    $StallMins = 25

    Push-Location $Repo
    $lastCommit = & git log -1 --format=%ct 2>$null
    Pop-Location

    # git's %ct is a UTC epoch. Get-Date -UFormat %s is NOT reliably UTC on
    # PowerShell 5.1, which read ~6 h (the +06 offset) too old. DateTimeOffset
    # is unambiguous.
    $nowEpoch  = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
    $commitMin = if ($lastCommit) { ($nowEpoch - [int64]$lastCommit) / 60 } else { [double]::MaxValue }

    # Uncommitted work counts as progress too, so look at file timestamps.
    $lastWrite = Get-ChildItem (Join-Path $Repo 'hand-note') -Recurse -File -ErrorAction SilentlyContinue |
                 Sort-Object LastWriteTime -Descending | Select-Object -First 1
    $writeMin  = if ($lastWrite) { ((Get-Date) - $lastWrite.LastWriteTime).TotalMinutes } else { [double]::MaxValue }

    $idleMin   = [Math]::Min($commitMin, $writeMin)
    $running   = @(Get-Process -Name 'claude' -ErrorAction SilentlyContinue)

    Log ("progress check: last commit {0:N0} min, last file write {1:N0} min, claude processes {2}" -f `
         $commitMin, $writeMin, $running.Count)

    if ($idleMin -lt $StallMins) {
        Log ("skip - work moved {0:N0} min ago, a session is ACTIVELY RUNNING - retry in 30 min" -f $idleMin)
        exit 0
    }
    Log ("STALLED - nothing has changed for {0:N0} min, so resuming (any live claude.exe is idle)" -f $idleMin)

    # --- 3. locate the bundled claude.exe (folder name changes on update) -----
    $exe = Get-ChildItem (Join-Path $env:USERPROFILE '.vscode\extensions') -Directory -ErrorAction SilentlyContinue |
           Where-Object { $_.Name -like 'anthropic.claude-code-*' } |
           Sort-Object Name -Descending |
           ForEach-Object { Join-Path $_.FullName 'resources\native-binary\claude.exe' } |
           Where-Object { Test-Path $_ } | Select-Object -First 1
    if (-not $exe) { Log 'FAILED: no claude.exe found'; exit 1 }

    $prompt = @'
Continue the mermaid-replacement task. Do not ask any questions.

Read prompts/mermaid-replacement-progress.md first - it is regenerated from the
repo itself, so trust it over any recollection. Then carry on with the file it
names under "Where to pick up": replace every ```mermaid block with a real
downloaded image (open it with the Read tool to verify it before using it), or,
where no suitable image exists anywhere, with a markdown table or ASCII diagram.
Commit per file with
  git commit -m "<file>.md" -m "Committed by Daihan"
- no AI or Claude reference anywhere, per CLAUDE.md RULE 2 - then push and rerun
prompts/mermaid-replacement-progress.py. Keep going until nothing is left.
'@

    # --- 4. try it -----------------------------------------------------------
    Log "tick: launching $exe"
    Push-Location $Repo
    $out = & $exe --resume $Session -p $prompt --dangerously-skip-permissions 2>&1 | Out-String
    if ($LASTEXITCODE -ne 0 -or $out -match 'No conversation found|Invalid session') {
        Log 'resume by session id failed - falling back to --continue'
        $out = & $exe --continue -p $prompt --dangerously-skip-permissions 2>&1 | Out-String
    }
    Pop-Location

    # --- 5. limited, or did it actually work? --------------------------------
    if ($out -match '(?i)(session limit|rate limit|usage limit|limit reached|resets? (at|in))') {
        Log 'STILL LIMITED - doing nothing, the next tick retries in 30 minutes'
    } else {
        $after = (Select-String -Path (Join-Path $Repo 'hand-note\*.md'),(Join-Path $Repo 'hand-note\*\*.md') `
                                -Pattern '^```mermaid' -ErrorAction SilentlyContinue | Measure-Object).Count
        Log "RESUMED - mermaid blocks $left -> $after"
    }
    Add-Content -Path $Log -Value ($out.Trim() -split "`n" | Select-Object -Last 25) -Encoding utf8
}
catch { Log "ERROR: $_" }
finally { Remove-Item $Lock -Force -ErrorAction SilentlyContinue }
````

### `schedule-resume.ps1` (verbatim)

````powershell
# schedule-resume.ps1 - install the 30-minute auto-resume poll.
#
# Registers a RECURRING Windows scheduled task that runs auto-resume.ps1 every
# 30 minutes, forever, until the work is finished (at which point auto-resume.ps1
# unregisters the task itself).
#
#   every 30 minutes {
#       hit Claude in the background
#       if Claude says the session is limited -> do nothing, retry in 30 minutes
#       else                                  -> resume the task where it paused
#   }
#
# The task lives on disk in the OS scheduler, so it keeps firing even when Claude
# has exited, VSCode is closed, or the machine has been rebooted - which is the
# whole reason CronCreate could not do this job.
#
# Install (run once):
#   powershell -ExecutionPolicy Bypass -File prompts\schedule-resume.ps1
# Remove:
#   powershell -ExecutionPolicy Bypass -File prompts\schedule-resume.ps1 -Remove

param(
    [switch]$Remove,
    [int]$EveryMinutes = 30,
    [string]$TaskName = 'ClaudeAutoResume'
)

$ErrorActionPreference = 'Stop'

$Repo   = 'E:\Govt job\Daihan GOVT Job\last 16 years question'
$Script = Join-Path $Repo 'prompts\auto-resume.ps1'

if ($Remove) {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
    Write-Output "REMOVED task '$TaskName'."
    exit 0
}

if (-not (Test-Path $Script)) { Write-Error "missing $Script"; exit 1 }

Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue

# -File (not -Command) so no quoting of the inner script can break the run.
$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Script`"" `
    -WorkingDirectory $Repo

# First tick one full interval from now (so it never collides with a session that
# is working right this moment), then every $EveryMinutes for a year.
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes($EveryMinutes) `
    -RepetitionInterval (New-TimeSpan -Minutes $EveryMinutes) `
    -RepetitionDuration (New-TimeSpan -Days 365)

# -StartWhenAvailable catches up if the PC was asleep at a tick;
# -MultipleInstances IgnoreNew never lets two ticks run at once.
$settings = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew `
    -ExecutionTimeLimit (New-TimeSpan -Hours 11)

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger `
    -Settings $settings `
    -Description 'Every 30 min: resume the hand-note mermaid replacement unless the session is still limited.' | Out-Null

$t = Get-ScheduledTask -TaskName $TaskName
$i = Get-ScheduledTaskInfo -TaskName $TaskName
Write-Output ("INSTALLED  task={0}  state={1}  every={2}min  nextRun={3}" -f $TaskName, $t.State, $EveryMinutes, $i.NextRunTime)
Write-Output ("log: {0}" -f (Join-Path $Repo 'prompts\auto-resume.log'))
````
