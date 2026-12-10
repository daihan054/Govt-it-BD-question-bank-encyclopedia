# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Language rule

Always respond to the user in বাংলা (Bangla) in the chat thread. Keep code, file names, commands and quoted question text in their original language.

## What this repo is

A question bank for Bangladeshi government / bank IT job exams, built from the last 16 years of papers.

```
written/                  22 topic files — written exam questions
  suggestion/
    written-question-count.md      count report for written/
mcq/                      24 topic files — MCQ exam questions
  suggestion/
    mcq-question-count.md          count report for mcq/
3. Practice-mcq-answer-only/     practice MCQs — NOT from any real exam — 21 topic files, + answer + explanation
4. Practice-mcq-question-only/   the same practice MCQs — 21 topic files, question + options only
Suggestion/               exam-specific suggestion sheets
prompts/                  the original task prompts
```

`2. All-previous-year-question/` and `1. All-previous-year-answer/` hold **previous-year questions only**. Practice questions — the ones RULE 1c classifies as non-exam — live in `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/` at the repo root and nowhere else.

Every topic file (`written/*.md`, `mcq/*.md`) has the same shape:

```
<!-- TOC START -->
**Table of Contents** — 33 subtopics · 453 questions

| # | Subtopic | Questions |
|---|---|---|
| 1 | [Subnetting & IP Addressing](#subnetting--ip-addressing-97) | 97 |
| 2 | [OSI & TCP/IP Reference Model](#osi--tcpip-reference-model-44) | 44 |

<!-- TOC END -->

---

## Subnetting & IP Addressing (97)

1. **Question text** **(Exam Name: Date) [compact it 123]**

2. **Another question** **(Exam Name: Date) [compact it 124]**

## OSI & TCP/IP Reference Model (44)
...
```

---

# RULE 0 — Writing answers in `1. All-previous-year-answer/written-answers/`

**Before writing or editing ANY answer in `1. All-previous-year-answer/written-answers/`,
read `prompts/written-answer-prompt.md` first.** That file is the full
specification and it is not optional.

Its master rule, in short — for **every single question**:

1. **Search** the question on the internet and read **all** the GeeksforGeeks docs covering it.
2. **Learn** the material before writing anything.
3. **Write** in **very easy English**, in your own words, so a **first-year university
   student understands it on one read**.

- Never write from memory, even when the topic is familiar. Never copy GfG text.
- Using a GfG image, or writing in a GfG-like tone, is **not** the same as reading GfG.
- **Non-IT means exactly four files** — `gk.md`, `bangla.md`, `english.md`, `math.md` —
  researched by web search. Every question in the other 20 files comes from GeeksforGeeks.
- **If an IT question is not on GeeksforGeeks either, read the best article available
  on the internet** and write from that. Search GfG first, always.
- The answer must stay inside the question's boundary — more depth on the asked
  thing, never more topics.
- **No ```mermaid in these files.** Generic concept → a downloaded GfG image in
  `written-answers/images/`; question-specific structure → a markdown table or an
  ASCII figure.

`prompts/written-answer-prompt.md` carries the rest: length targets, the answer
format, the image rules, the hard invariants that protect RULE 1, and the
verification checklist to run before committing.

---

# RULE 1 — Counts must always stay in sync

**This is the rule that breaks most easily. Whenever a question is added, removed, or merged, four things must be updated together in the same commit.**

| # | What | Where |
|---|---|---|
| 1 | Count beside the subtopic heading | `## Subtopic (N)` in the topic file — `# Subtopic (N)` in `written-answers/`, see **RULE 1f** |
| 2 | Count in the TOC row | `| 3 | [Subtopic](#anchor) | N |` |
| 3 | **The TOC anchor link** | the anchor ends with the count, so it changes too |
| 4 | Count report | `written/suggestion/written-question-count.md` or `mcq/suggestion/mcq-question-count.md` |

**This applies to newly created topic files too.** A new `written/*.md` or `mcq/*.md` is never just a bare list of questions — from its very first commit it must already have:

- the `<!-- TOC START -->` … `<!-- TOC END -->` block at the very top, followed by `---`,
- a count in every heading (`## Subtopic (N)`),
- sections ordered by count, descending,
- its subtopics reflected in the matching `suggestion/*-question-count.md` report.

The simplest way to get this right is to write the raw sections first and then run the reference implementation below on the folder — it builds the TOC, adds the counts and sorts the file for you.

Two consequences that are easy to miss:

- **The count is part of the heading, so it is part of the anchor.** `## Stack (44)` → `#stack-44`. Add one question and the anchor becomes `#stack-45`. The TOC link **must** be regenerated or it silently 404s.
- **Sections are sorted by count, descending.** Adding questions can move a section above another, so the whole file may need reordering — content order and TOC order must always match.

The safest approach is to never hand-edit counts. Add the questions first, then regenerate the whole file mechanically with the algorithm below, then regenerate the count report.

## How a question is counted

A line is a question if, **outside a fenced code block**, it matches `^\d+\.\s`. Lines inside ``` fences never count, even if they look numbered.

**`1. All-previous-year-answer/written-answers/` is the one exception.** There a question is a
**heading**, not a list item — `## 7. <question text> *[tag]*`, or `### 7. …` when the
question sits under a `## Theory (M)` heading (see **RULE 1f**). So in that folder:

| Folder | A question line is | Counting regex |
|---|---|---|
| `written-answers/` | a heading | `^#{2,3}\s+\d+\.\s` |
| the other three | a list item | `^\d+\.\s` |

In `written-answers/` a bare `^\d+\.\s` at column 0 is **ordinary numbered-list text inside an
answer** and must never be counted. Decide the mode per file — if the file contains any
`^#{2,3}\s+\d+\.\s` line, count only those — so one script handles all four folders.
The `\d+\.\s` part of that regex is what makes the mode test safe: a `##` or `###` heading
whose text does **not** start with a number is a theory heading (or, in the other three
folders, a subtopic), never a question.

## Heading and anchor rules

- Heading format is `## <Name> (<count>)` — `# <Name> (<count>)` in `written-answers/`, per **RULE 1f**. The level never affects the anchor.
- When recomputing, strip an existing **bare-number** suffix first — regex `\s*\(\d+\)$`. Only a pure number is stripped, so real headings like `(Supervised vs Unsupervised)` or `(Cables & Wiring)` survive. This makes regeneration idempotent.
- The anchor is GitHub's slug of the **full heading including the count**: lowercase; keep Unicode letters, digits and combining marks (Bengali `া ি ্ ং` must survive), keep `-` and `_`; drop all other punctuation (`& ' ( ) + , . / ’`); turn each space into `-`. Note that dropping `&` between two spaces yields a double hyphen: `A & B` → `a--b`.

## Sort rule

Sections are ordered by question count, **descending**. Ties keep their existing relative order (use a stable sort). The TOC lists sections in that same order, numbered 1..n.

**Descending order must be re-established every time a question is added.** Adding a question to a subtopic can push its count above the subtopic sitting above it — when that happens the two sections swap: the subtopic that just grew moves up, and the one it overtook moves down. The section's whole body moves with its heading.

Worked example — a question is added to *Stack*, taking it from 44 to 45, while *Linked List* above it has 44:

```
before                       after
## Tree (60)                 ## Tree (60)
## Linked List (44)          ## Stack (45)      ← moved up
## Stack (44)                ## Linked List (44) ← moved down
## Hashing (12)              ## Hashing (12)
```

Then the TOC must be rebuilt too — the row order changes, the `#stack-44` anchor becomes `#stack-45`, and the `| # |` numbering shifts. Never fix only the count and leave the position: a file where counts are not in descending order is broken, and so is one where TOC order and content order disagree.

## Reference implementation

Run from the repo root, once per folder (`written`, then `mcq`). It is idempotent — running it when nothing changed produces no diff.

````python
# -*- coding: utf-8 -*-
import io, os, re, sys, unicodedata
NUM   = re.compile(r"^\d+\.\s")                # question as a list item
QHEAD = re.compile(r"^#{2,3}\s+\d+\.\s")        # question as a heading (written-answers)
CNT   = re.compile(r"\s*\(\d+\)$")
START, END = "<!-- TOC START -->", "<!-- TOC END -->"

def slug(t):
    o = []
    for ch in t.strip().lower():
        if ch == " ": o.append("-")
        elif ch in "-_": o.append(ch)
        elif unicodedata.category(ch)[0] in ("L", "N", "M"): o.append(ch)
    return "".join(o)

def process(path):
    lines = io.open(path, encoding="utf-8").read().split("\n")
    num = QHEAD if any(QHEAD.match(l) for l in lines) else NUM   # see "How a question is counted"
    if lines and lines[0].strip() == START:              # drop old TOC
        e = lines.index(END) + 1
        while e < len(lines) and lines[e].strip() in ("", "---"): e += 1
        lines = lines[e:]
    secs, cur, fence = [], None, False                   # split into sections
    for l in lines:
        if l.startswith("```"):
            fence = not fence
            if cur: cur[1].append(l)
            continue
        if not fence and l.startswith("## "):
            cur = [CNT.sub("", l[3:].strip()), [], 0]; secs.append(cur); continue
        if cur is None: continue
        cur[1].append(l)
        if not fence and num.match(l): cur[2] += 1
    if not secs: return
    secs.sort(key=lambda s: -s[2])                       # stable, descending
    total = sum(s[2] for s in secs)
    out = [START,
           "**Table of Contents** — %d subtopics · %d questions" % (len(secs), total),
           "", "| # | Subtopic | Questions |", "|---|---|---|"]
    for i, s in enumerate(secs, 1):
        out.append("| %d | [%s](#%s) | %d |" % (i, s[0], slug("%s (%d)" % (s[0], s[2])), s[2]))
    out += ["", END, "", "---", ""]
    for s in secs:
        body = s[1]
        while body and body[-1].strip() == "": body.pop()
        out.append("## %s (%d)" % (s[0], s[2]))
        out.extend(body); out.append("")
    io.open(path, "w", encoding="utf-8").write("\n".join(out).rstrip("\n") + "\n")

for fn in sorted(os.listdir(sys.argv[1])):
    if fn.endswith(".md"): process(os.path.join(sys.argv[1], fn))
````

**Never run this script on `1. All-previous-year-answer/written-answers/`.** It understands only the
`## Subtopic (N)` layout of the other three folders: it splits sections on `## `, which in
`written-answers/` is a theory or a question heading and not a subtopic (the subtopic there is `#`,
per **RULE 1f**), and it writes the flat `| # | Subtopic | Questions |` table, while those files use
RULE 1b's nested bullet TOC — so it would shred both the section structure and the TOC. The same
warning is in `prompts/written-answer-prompt.md`.

## Regenerating the count report

The count reports list every category and subcategory with its count, sorted descending, split into **IT questions** and **General Questions**. `gk.md`, `bangla.md`, `english.md` and `math.md` are the General files; everything else is IT. Keep the existing table format and update the three totals in the header.

There are four, one per topic folder, each in that folder's `suggestion/`:

| Report | Counts the questions in |
|---|---|
| `2. All-previous-year-question/mcq/suggestion/mcq-question-count.md` | `2. All-previous-year-question/mcq/` |
| `1. All-previous-year-answer/mcq-answers/suggestion/mcq-question-count.md` | `1. All-previous-year-answer/mcq-answers/` |
| `2. All-previous-year-question/written/suggestion/written-question-count.md` | `2. All-previous-year-question/written/` |
| `1. All-previous-year-answer/written-answers/suggestion/written-question-count.md` | `1. All-previous-year-answer/written-answers/` |

### These four reports count PREVIOUS-YEAR QUESTIONS ONLY

**Every count in all four reports excludes practice questions.** They are the input to frequency analysis — "which topics really come up in this exam" — so a question that came from no real exam must not be in them. Counting practice questions inflates topic frequency and makes every suggestion sheet derived from the bank lie.

This is the one place where the report's count deliberately **disagrees** with the subtopic heading in the topic file. The heading counts every question in the section, practice included, because RULE 1's anchors depend on it. The report counts only the previous-year ones. Both are correct; they answer different questions. Never "fix" one to match the other.

**Update all four reports whenever a previous-year question is added, removed or merged** — in the same commit, exactly as RULE 1 requires for the headings and the TOC. A practice question never reaches these folders at all, so it can never change these numbers — it goes to `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/`.

Classify with **RULE 1c**, which is a prefix test on each part of the `*[source]*` tag. Split the tag on `], [` and test each part; a part is **not** from a real exam when it starts with:

| Prefix | What it is |
|---|---|
| `nipu bhai mcq` | a book practice question |
| `Coaching Exam` | a coaching centre's model test, e.g. clouditbd's `Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two` |

A question counts as previous-year unless **every** part of its tag starts with one of those. So `*[Senior Officer (IT) 2025 nipu bhai mcq 154], [nipu bhai mcq 155]*` **is** previous-year — the book merely reprinted a real past paper — while `*[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two], [nipu bhai mcq clouditorg exam]*` is not.

A question with **no tag at all** is counted as previous-year, because nothing marks it as practice. Report how many there are in the header so they get tagged. Keep that note accurate; if it reaches zero, drop it.

Current counts, re-derived with the RULE 1c prefix test:

| Folder | Question lines | Previous-year | Practice | Untagged |
|---|---|---|---|---|
| `2. All-previous-year-question/mcq/` | 4,476 | **4,476** | 0 | 15 |
| `1. All-previous-year-answer/mcq-answers/` | 4,476 | **4,476** | 0 | 15 |
| `2. All-previous-year-question/written/` | 3,540 | **3,540** | 0 | 101 |
| `1. All-previous-year-answer/written-answers/` | 3,540 | **3,540** | 0 | 88 |
| `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/` (per file) | 3,368 | 0 | 3,368 | 0 |

So for these four folders the report's total now **equals** the sum of the subtopic headings. Keep running the RULE 1c prefix test anyway — it is what catches a practice question that was filed in the wrong folder.

When a new practice marker appears in the bank, add its prefix to the table above in the same commit that introduces it — otherwise it is silently counted as a real exam.

## Verify before committing

- Every TOC anchor resolves to a real heading slug in the same file.
- Heading counts, TOC counts and actual counted questions all agree.
- Section order is descending and matches TOC order.
- The count report's total equals the **previous-year** questions in the folder, not every question in it — so it is *expected* to be lower than the sum of the headings. Re-derive it with the RULE 1c prefix test; never copy the headings' total into the report.
- No content was lost — compare the multiset of non-blank lines before and after any reordering.

---

# RULE 1b — Theory clustering within subtopics

`2. All-previous-year-question/written/*.md`, `1. All-previous-year-answer/written-answers/*.md`, `2. All-previous-year-question/mcq/*.md` and `1. All-previous-year-answer/mcq-answers/*.md` additionally group the questions **inside** each `## Subtopic (N)` section by underlying theory/topic, using `### Theory (M)` sub-headings — e.g. inside `## OSI & TCP/IP Reference Model (57)`, the OSI-model questions live under `### OSI Model (30)` and the TCP/IP questions under `### TCP/IP Model (27)`.

**In `1. All-previous-year-answer/written-answers/` every level in this rule sits one `#` higher** —
the subtopic is `# Subtopic (N)` and the theory is `## Theory (M)`, per **RULE 1f**. Only the level
differs: the count in the heading, the count encoded in the anchor, the descending sort and the
nested bullet TOC are all identical, and the anchors themselves are unchanged, because a GitHub slug
is built from the heading text and does not depend on the heading level. Read every `###`/`##` below
as one level higher when the file is in that folder.

- **Only split a subtopic that actually mixes more than one distinct theme.** A subtopic whose questions are already one coherent theme is left flat — no `###` heading is added just to restate the subtopic's own name.
- **A question belongs to exactly one theory — never duplicated.** If a question's content genuinely spans more than one theme, put it under whichever single theory fits best; do not split one question or list it twice.
- **Question numbering restarts at 1 inside each `### Theory`**, the same way it restarts at 1 inside each `## Subtopic`.
- **Count sync applies to `### Theory (M)` exactly like `## Subtopic (N)`**: the heading count, the TOC's nested count, and the anchor (which encodes the count) must all stay in sync — same mechanics as RULE 1, one heading level down.
- **Theories within a subtopic are sorted by count, descending** (stable ties), same as subtopics within a file.
- **No question or answer text is altered or lost** by this reorganization — only re-grouped and renumbered. Tables, mermaid blocks and code fences must still render correctly after the move.
- **TOC format becomes a nested bullet list** (a flat markdown table cannot express the subtopic → theory hierarchy):

  ```
  <!-- TOC START -->
  **Table of Contents** — 12 subtopics · 66 questions

  - [Artificial Intelligence & Machine Learning (23)](#artificial-intelligence--machine-learning-23)
    - [Cybersecurity & Information Security (6)](#cybersecurity--information-security-6)
    - [Machine Learning Concepts (3)](#machine-learning-concepts-3)
  - [Artificial Intelligence & Expert Systems (8)](#artificial-intelligence--expert-systems-8)

  <!-- TOC END -->
  ```

  A subtopic with no split is just its own bullet, with no nested lines beneath it.
- The written/ questions-only file and its 1. All-previous-year-answer/written-answers/ counterpart (same for mcq/ and 1. All-previous-year-answer/mcq-answers/) use the **identical** theory grouping and order, since they cover the same questions.
- `all-theories-with-previous-questions-attached/` is a **separate, unrelated structure** (deep theory notes, not a reorganization of the question bank) — it is kept in sync with the *content* of 1. All-previous-year-answer/written-answers or 1. All-previous-year-answer/mcq-answers when that content changes, but it does not follow this subtopic→theory clustering.

---

# RULE 1c — Question provenance: what counts as a previous-year question

The MCQ bank holds two kinds of question, and **the tag is the only thing that tells them apart** — never the folder, never the file. Any frequency or "which exam asked what" analysis must classify every question with the rule below *before* counting anything.

The tag sits on the question line as `*[source]*`. A merged duplicate carries both tags: `*[source A], [source B]*`. Split on `], [` and classify **each part**.

| Class | How to recognise the part | Previous-year? |
|---|---|---|
| Real past paper, original bank | the part starts with neither prefix below | **yes** |
| Real past paper, transcribed from the Nipu bhai book | the part has an exam name **before** `nipu bhai mcq` — e.g. `Combined Bank Senior Officer (IT) 2025 nipu bhai mcq 42` | **yes** |
| Book practice question (never came in an exam) | the part **starts with** `nipu bhai mcq` — e.g. `nipu bhai mcq 164` | **no** |
| Coaching centre model test (never came in an exam) | the part **starts with** `Coaching Exam` — e.g. `Coaching Exam: Bangladesh Bank Assistant Director (ICT) Exam Two` | **no** |

A question is previous-year if **any** of its parts is.

So this is a **prefix test, not a substring test**. `"nipu bhai mcq" in part` is wrong — it also catches the 1,100 real past-paper questions the book supplied. Use `part.strip().lower().startswith(("nipu bhai mcq", "coaching exam"))` to exclude the non-exam questions only.

**Match the tag with a non-greedy regex**: `\*\[(.+?)\]\*`. `\*\[([^\]]+)\]\*` silently misses every merged tag, because in `*[A], [B]*` the first `]` is followed by `,` and not `*` — that one mistake misclassified 616 questions.

Current split of the 7,844 MCQ questions, now that the two kinds live in different folders:

| Class | Questions | Lives in |
|---|---|---|
| previous-year, original bank | 3,361 | `2. All-previous-year-question/mcq/` |
| previous-year, from the book | 1,100 | `2. All-previous-year-question/mcq/` |
| no tag yet — tag it when you touch it, counted as previous-year | 15 | `2. All-previous-year-question/mcq/` |
| **previous-year total** | **4,476** | **`2. All-previous-year-question/mcq/`** |
| book practice only | 3,208 | `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/` |
| coaching centre model test only | 106 | `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/` |
| both a book tag and a coaching-centre tag | 54 | `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/` |
| **practice total** | **3,368** | **`3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/`** |

Three consequences that are easy to get wrong:

- **`Suggestion/` statistics and all four count reports must exclude the non-exam questions.** They are ~39% of the MCQ questions and came from no exam, so counting them inflates topic frequency and makes a suggestion sheet lie. See **Regenerating the count report** under RULE 1.
- **The folder is now a consequence of the tag, not a substitute for it.** Classify with the tag, then file the question: a previous-year question goes to `2. All-previous-year-question/mcq/` + `1. All-previous-year-answer/mcq-answers/`, a practice question to `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/` (both files — question-only and with-answer). Never classify by which folder a question happens to sit in; that is how a mis-filed question survives.
- **Dedupe still has to look across both folders.** 1,360 questions are already merged, and some of those merges proved that a book question and a bank past-paper question were the same question. Now that they sit apart, a new question must be checked against `2. All-previous-year-question/mcq/` *and* `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/`. When a practice question turns out to be a real past paper, it moves into the bank with both tags, exactly as the book-sourced past papers did.

Tags are spelled out in full, never as acronyms — see **RULE 1d**.

---

# RULE 1d — MASTER RULE: exam name tags are written in full, never as acronyms

**Every source tag on every question, in `2. All-previous-year-question/` and `1. All-previous-year-answer/`, written and MCQ alike, spells the post name out in full. Never write the acronym.**

Write `Assistant Maintenance Engineer`, never `AME`. This is not a style preference — an acronym splits one exam into two buckets, and then every "which exam asked what" count is wrong. The same exam was already written five different ways (`Ofc IT-2026`, `Officer(IT)-2026`, `SO IT-2026`, `SO-IT-2026`, `Com. Bank(Ofc. IT)-2026`) before this rule existed.

## Tag shape

```
*[<Organisation> <Post> (<Discipline>) <Year or dd.mm.yyyy> <source reference>]*
```

- The year is **four digits** — `2025`, never `25`.
- Capitalisation is Title Case: `49th Special BCS`, not `49th special BCS` / `49 Special BCS` / `49th BCS Special`.
- `(IT)`, `(ICT)`, `(IT/ICT)`, `(CSE)`, `(Software)` stay as they are — they are disciplines, not posts.
- An acronym **in parentheses straight after its own full form** is a gloss, not a violation: `BREB Assistant Programmer (AP) 21.02.2025` and `Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021` are both correct. Keep them.
- `(ET: <taker>)` is the exam-taker marker, not a post — leave it alone. So is `Senior Officer (AHE)`, which is that exam's established name in this bank.
- `<source reference>` is the provenance marker the bank already uses: `compact it <n> (ET: <taker>)` or `nipu bhai mcq <page>`. Do not drop it.

## Post names — always expand

| Never write | Always write |
|---|---|
| SO | Senior Officer |
| O / Ofc / Ofc. / Off / OFF | Officer |
| AP | Assistant Programmer |
| AME | Assistant Maintenance Engineer |
| ANE | Assistant Network Engineer |
| AE | Assistant Engineer |
| TW | Technical Writer |
| SAE | Sub-Assistant Engineer |
| AHE | Assistant Hardware Engineer |
| AHME | Assistant Hardware Maintenance Engineer |
| AD | Assistant Director |
| SAD | Sub-Assistant Director |
| ADA / ADBA | Assistant Database Administrator |
| ASE | Assistant System Engineer |
| ET | Executive Trainee |
| AM | Assistant Manager |
| JAM | Junior Assistant Manager |
| AJE | Assistant Junior Engineer |
| AGM | Assistant General Manager |
| AEC | Assistant Enforcement Coordinator |
| DEO | Data Entry Operator |

## Organisation names — always expand

| Never write | Always write |
|---|---|
| BB | Bangladesh Bank |
| SBL | Sonali Bank Ltd. |
| JBL | Janata Bank Ltd. |
| SBL&JBL / SBL,JBL | Sonali & Janata Bank Ltd. |
| PKB | Probashi Kallyan Bank |
| Com. / Com / Combined | Combined Bank |
| HBFC | House Building Finance Corporation |
| KB | Karmasangsthan Bank |

An organisation whose acronym **is** its own official name keeps the acronym, because spelling it out helps nobody and the bank's existing tags already use it: `BPSC`, `BREB`, `BTCL`, `BTRC`, `BCC`, `BCIC`, `BDCCL`, `NPCBL`, `PGCB`, `BPDB`, `DESCO`, `DPDC`, `EGCB`, `NESCO`, `RPGCL`, `BCPCL`, `NSI`, `ICB`, `BCS`, `RAKUB`, `NTRCA`, `CAAB`, `BSCCPL`, `APSCL`.

## Before you write a new tag

Check the tag against the names already in the bank and **reuse the existing spelling** rather than inventing a second one:

```bash
grep -rhoE '\*\[[^]]+\]\*' 2. All-previous-year-question/mcq/*.md | sort -u | grep -i '<post or org>'
```

If the source printed a post you cannot identify with certainty, expand only as far as you are sure and tell the user in your reply — never guess a post name into a tag.

## Still unconfirmed

The book printed these with the post missing, garbled or ambiguous, so they were expanded only as far as was certain and need the user's confirmation: `Janata Bank Ltd. AEO (IT) 2015`, `SBI 2008`, `Bangladesh Bank (IT) 2016`, `Combined Bank (IT/ICT) 2018`, `NACTAR AI (ICT) 2020`, `NPCBL (Software) 2023`, `JU CSE Admission 2016`.

---

# RULE 1e — Practice questions live in their own folder, never inside the bank

`2. All-previous-year-question/{mcq,written}/*.md` and `1. All-previous-year-answer/{mcq-answers,written-answers}/*.md` contain **previous-year questions only**. Everything RULE 1c classifies as non-exam lives at the repo root:

```
4. Practice-mcq-question-only/<topic>.md    3,368 questions in 21 topic files — question + options only
3. Practice-mcq-answer-only/<topic>.md      3,368 questions in 21 topic files — + answer + explanation
```

**One file per topic, not one big file**, and the file names are the bank's own topic names — `database.md`, `dld.md`, `oop.md` … — so `4. Practice-mcq-question-only/database.md` is the practice counterpart of `2. All-previous-year-question/mcq/database.md`. A topic file exists only if that topic actually has practice questions, which is why there are 21 and not 24 (electrical-and-electronics, mechanical-engineering and ms-office have none).

Each practice topic file has exactly the shape of a bank topic file: a `<!-- TOC START -->` block, then `## Subtopic (N)` sections sorted by count descending — same counts-in-the-heading, same anchors, same rules as RULE 1 and RULE 1b. `4. Practice-mcq-question-only/<topic>.md` and `3. Practice-mcq-answer-only/<topic>.md` hold the same questions in the same order; only the answer and explanation differ, so a change to one is a change to both.

**There are no `Previous Year Questions` / `Practice Questions` group headings any more.** They used to split every leaf section in four; 382 of them in each MCQ folder and 361 in each written folder were removed when the practice questions moved out, because a folder that holds only one kind needs no heading to say so. A leaf section is now just its numbered questions, directly under its `## Subtopic (N)` or `### Theory (M)` (one level higher — `#` and `##` — in `1. All-previous-year-answer/written-answers/`, per **RULE 1f**). `EXAM/scripts/split_previous_year_and_practice.py` was deleted with them — do not resurrect it; it would put the headings back.

Rules that survive the change:

- **Questions inside a leaf are sorted by exam date, descending (most recent on top).** The date is the latest date among the question's tag parts (`dd.mm.yyyy`, `dd-mm-yyyy`, `yyyy-mm-dd`, `Mon yyyy`, or year only). Equal dates keep their existing order; a question whose tag carries no date goes to the bottom. The answer file follows the same order as its question-file counterpart.
- Numbering restarts at 1 inside each leaf section.
- Practice questions keep their existing order inside `3. Practice-mcq-answer-only/` and `4. Practice-mcq-question-only/` — they carry no exam date to sort by.

**Adding a new question** — classify it with RULE 1c *first*, then file it:

| It is | Put it in | Then |
|---|---|---|
| a previous-year question | `2. All-previous-year-question/<kind>/<topic>.md` **and** the matching answer file, in the right leaf, at the position its exam date gives | renumber, fix the heading counts, rebuild the TOC, update all four count reports |
| a practice question | `4. Practice-mcq-question-only/<topic>.md` **and** `3. Practice-mcq-answer-only/<topic>.md` | renumber, fix the heading counts, rebuild the TOC — the count reports do **not** change |

Never put a practice question into `all-previous-year-*`, and never put a previous-year question into `3. Practice-mcq-answer-only/` or `4. Practice-mcq-question-only/`. The tag decides, not convenience.

---

# RULE 1f — In `written-answers/` a question is a heading, not a bold list item

Only `1. All-previous-year-answer/written-answers/*.md` follows this rule. The other
three folders keep the bold list-item form.

An answer there runs for hundreds of lines, so a question written as `1. **text**` was lost
inside it — nothing in the page outline told you where one question ended and the next
began. The question is therefore a real heading, and the whole file is shifted up one
level so the subtopic starts at `#`:

```
# Logic Gates & Universal Gates (34)           <- subtopic

## Universal Gates (NAND & NOR) Proofs (22)    <- theory, RULE 1b

### 1. Draw the schematic for XOR using only NAND gates. *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

Answer: XOR is 1 only when the two inputs differ.
...
```

- **The heading level is one below whatever the question sits under** — `##` under a
  `# Subtopic (N)`, `###` under a `## Theory (M)`. Never the same level as its own
  parent, or the page outline would show a question as a sibling of the group it is in.
- **A question heading and a theory heading can therefore both be `##`.** In a file with no
  RULE 1b split the question sits directly under the subtopic at `##`, the level a theory
  would occupy elsewhere, so the level alone cannot tell them apart — **the text does**: a
  question heading's text starts with `<digits>. `, a theory heading's never does. That is
  the test a script must use.
- **The heading level does not change the anchors.** GitHub builds a slug from the heading
  text only, so `# Stack (45)` and `## Stack (45)` slug identically to `#stack-45`. Shifting
  every heading up one level left every TOC link valid, and not one was touched.
- **The `**` bold is gone.** `## 7. What is paging?` — a heading is already prominent, so
  bolding it again only adds noise. The `*[tag]*` stays exactly as it was.
- **The question text, the number and the tag are otherwise untouched** — same words, same
  spelling, same tag, so RULE 1c still classifies it and the question still matches its
  counterpart in `2. All-previous-year-question/written/`.
- **The answer body sits at column 0.** It used to be indented 3-4 spaces to stay inside
  the list item `1. `; with the list gone that indent would have turned every block at
  4 spaces into a code block, so the body was dedented by exactly the item's content
  width. Relative nesting inside the answer is unchanged.
- **A numbered list at column 0 inside an answer is now legal** — it is no longer
  ambiguous with a question line, because a question is a heading. Counting therefore
  ignores it; see **How a question is counted** under RULE 1.
- **Never write a `## <n>.` or `### <n>.` heading inside an answer.** That is the one
  thing that now breaks the count, exactly as a column-0 `1. ` used to.
- Question headings are **not** listed in the TOC — it stays at subtopic and theory level,
  as RULE 1b describes. GitHub's own page outline is what makes the questions navigable.

---

# RULE 2 — Commits

- Commit body must say **`Committed by Daihan`**.
- **No Claude or AI reference anywhere** — no `Co-Authored-By: Claude`, no "Generated with Claude Code". This overrides the default commit trailer.
- Commit `written/` changes and `mcq/` changes as **separate commits** when a task touches both.
- Push after committing.

```bash
git commit -m "<source file name>" -m "Committed by Daihan"
```

---

# Notes

- Bengali headings need NFC normalization when matched against existing files.
- The exam suggestion sheets in `Suggestion/` are derived from this bank; if the bank changes substantially, their statistics go stale.