# Hand-note prompt

This one file covers all work on the subject hand-notes `hand-note/<subject>.md` (25 subject files: ai-and-ml, algorithm, bangla, c-programming, cloud-computing, compiler-and-toc, computer-fundamental, computer-network-security, computer-networks, data-structure, database, dld, electrical-and-electronics, english, gk, image-processing, math, mechanical-engineering, microprocessor-and-computer-architecture, ms-office, oop, operating-system, programming-languages, software-engineering, web-technology).

Out of scope: `hand-note/recent-focus-writing/` (see the focus-writing prompt) and `hand-note/Petrobangla-short-suggestion-hand-note/` (a separate set, not built by this prompt).

The root `CLAUDE.md` always wins over this file (MAIN PRINCIPLE, MASTER RULE for parallel agents, SECURITY RULES, "Commit and push"). A hand-note run only READS the question bank; it never changes a question, option, `answer:` line, heading or count there.

## Contents

1. [Section 1: Writing a hand-note (one chapter, worker spec)](#section-1-writing-a-hand-note-one-chapter-worker-spec)
2. [Section 2: Elaboration pass (multi-agent, resumable)](#section-2-elaboration-pass-multi-agent-resumable)
3. [Section 3: Past runs and status](#section-3-past-runs-and-status)

---

## Section 1: Writing a hand-note (one chapter, worker spec)

### 1.1 Task

Set `SUBJECT = <chapter>` (for example `ai-and-ml`). Treat `1. All-previous-year-answer/written-answers/<SUBJECT>.md` and `1. All-previous-year-answer/mcq-answers/<SUBJECT>.md` together as one "chapter" and build one hand-note from them: `hand-note/<SUBJECT>.md`.

- `hand-note/computer-networks.md` is the REFERENCE. Read it first; copy its format, depth and style exactly. Never edit anything in it.
- Touch no other file. Nothing in `1. All-previous-year-answer/written-answers/` or `1. All-previous-year-answer/mcq-answers/` changes (no question, answer, heading or count); those files are only READ.
- Some chapters have only one source file (no mcq file for `image-processing`, no written file for `mechanical-engineering`). Then the missing side's counts are all 0.

### 1.2 Chapter-specific note (write one per chapter before starting)

Each run gets a short chapter note that warns about that chapter's traps and seeds the topic list. Example, the note used for `ai-and-ml`:

- The mcq file has almost only genuine AI/ML concept questions (~18). The written file's "Artificial Intelligence & Machine Learning" section, however, holds many stray questions (cybersecurity, math/aptitude, essay/composition, database, GK, modulation and so on). Do not trust the section name: look at every question yourself; if it is not genuine AI/ML, DROP it (Rule 3).
- The written file's other sections (for example Expert Systems, Neural Networks, Search) are unified in when they are real AI/ML topics.
- Example topics: Supervised/Unsupervised/Reinforcement Learning, Regression, Classification, Overfitting/Underfitting, Neural Networks, Expert Systems, AI Search, Evaluation Metrics, Clustering, NLP/Computer Vision. Build the real list from the files.
- Group B: ML/AI topics that have not appeared in questions yet but may (for example Decision Tree, SVM, K-Means, Gradient Descent, Bias-Variance, CNN/RNN, Generative AI/LLM). Decide yourself from the question pattern.

Other chapter decisions already taken are listed in Section 3.4; reuse them.

### 1.3 Goal

After reading the note, a student must be able to answer ANY question on that topic, even one from a new angle. So no short teasers: every topic's details are long, self-contained and exam-ready.

### 1.4 Rule 1: Source (IT chapters; the most important rule)

IT chapter = every chapter except math, english, bangla and gk (mechanical-engineering, image-processing and ms-office ARE IT/GfG chapters).

- For every topic, fetch the REAL geeksforgeeks.org page: find the URL with WebSearch (`allowed_domains ["geeksforgeeks.org"]`), then read the main article with WebFetch. In the WebFetch prompt write: "Reproduce as completely as possible, all sections, formulas, tables, worked examples, advantages/disadvantages". Otherwise only a shortcut summary comes back.
- Read 1-4 GfG pages per topic. If GfG lacks the topic or covers it thinly, fall back to the top internet search results.
- Never write from your own knowledge in place of GfG. If a page fetch is blocked (permission denied), do NOT try again and do not use any workaround; use the search summary or another page for that topic, and state clearly in the note and in the final reply which page was not fetched.
- An exam-relevant fact that GfG does not have, written by you, gets "(not from GfG)" in that paragraph.
- Do not copy word for word; write in your own words.

### 1.5 Rule 2: Depth and language

- Each topic covers ~70% of the GfG article: definition, how it works (step by step), types, table, formula, worked example, advantages, disadvantages, comparison table, common exam facts. No word limit; ~400-1000 words per topic is normal in the first pass (the elaboration pass in Section 2 raises this).
- Language: first-year university student level, but VERY EASY English. Short sentences, one idea per sentence, plain definition first, then the technical term. No heavy academic words.
- Prefer bullets and tables; no walls of text.
- Diagram: every topic gets one small mermaid diagram (5-8 nodes, English labels) plus a 1-2 line explanation. If mermaid does not fit, use a markdown table or a ``` ASCII diagram. Never link an image. All mermaid must follow the MERMAID SAFETY rules in Section 2.6.
- Inside a topic, sub-headings use only `###` (never `##`; `##` is only for the topic heading, otherwise the parser breaks).
- Every topic ends with a source line: `*Source (GfG): page-names — URL*`

### 1.6 Non-IT chapters (math, english, bangla, gk)

- No GfG fetch and no GfG source line. Write from your own knowledge. Source line: `*Source: own knowledge (not GfG)*` (the existing files use `*Source: own knowledge*` or `*Source: own knowledge (<short description>)*`; keep the style already in the file).
- Every other rule (topic unify, stray drop, counts, Group A/B, format, script build, verify, question list as the exact first line) is the same as for IT chapters.
- Depth: every topic has enough detail to answer any angle of a question: rule, formula, shortcut, worked example, table, exception, common trap. Simple language.
- Language of the prose:
  - `gk.md` and `bangla.md`: ENTIRELY Bengali prose (every sentence, table text, diagram label and new section heading). Only proper nouns and standard abbreviations (GDP, SDG and the like) stay in English. (This replaces the older rule "GK in English with Bengali terms where needed"; gk was redone in Bengali on 2026-09-22.)
  - `math.md`: English, with Bengali terms where needed.
  - `english.md`: English.
- If you are not sure of a fact (date, name, number, statistic; GK carries the most risk), write "(verify)" after it. Never invent a fact. When you are sure, do not add "(verify)".
- Math: every topic has formula + step-by-step solved example + shortcut/trick + common mistake.
- Bangla: topics such as grammar rules, literature (author, book, year), the language movement; each with rule, examples, exceptions.
- GK: topics such as Bangladesh affairs, international affairs, science and technology; each with a key-facts table and a timeline or list. For facts that age or change (records, office holders) write "as of <year>" + "(verify)".
- Diagram is optional here: table, timeline or mermaid, whichever helps.
- Group B (future topics) exists here too: topics likely to come, judged from the question pattern.

### 1.7 Rule 3: Topic unify (the tricky step)

The written and mcq files were clustered separately (by their own "Rule 1b"), so their granularity does not match.

- Do not reuse the files' heading structure. Build a REAL, clean, non-redundant list of subject topics (for example "Stack", "Queue", "Hashing" ...).
- Check every question in an "Off-topic / Misplaced" bucket one by one: if it really belongs to a topic of this subject, merge it into that topic.
- Questions that are truly outside the subject (English/GK/Math/another subject's code, output-of-program from another language, ML metrics and similar strays) are DROPPED and counted in no topic. List the dropped questions in the final reply.
- Do not trust a written section's name; it can be wrong (for example a NAT question in a "Network Services" section, an ICMP question in an "Applications" section). Read every question and assign the topic yourself. One question = one topic, no duplicates.
- Check: MCQ_total + Written_total = source total − excluded.

### 1.8 Rule 4: Counts and groups

Every topic carries `(mcq_count, written_count)`.

- GROUP A, "TOPIC which has previous year questions": topics with mcq + written >= 1, sorted by combined count DESCENDING (stable on ties). The TOC uses the same order.
- GROUP B, "TOPIC which may come in future exam": 10-12 topics of this subject that have had no or almost no questions yet but are likely to come, judged from the question pattern (most likely first). Each gets 1-2 lines on "why it may come in exams". Every B topic is `(0, 0)` and has no question list. B details also come from GfG, at the same depth.

### 1.9 Rule 5: Output format (exact)

```
# <Subject Name> — Hand Note

Source: `1. All-previous-year-answer/written-answers/<subject>.md` and `1. All-previous-year-answer/mcq-answers/<subject>.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Topic (mcq, written)](#anchor)
...

# TOPIC which may come in future exam

1. [Topic](#anchor-of-"Topic (0, 0)")
...

## <Topic> (<mcq>, <written>)
<topic details body>
*Source (GfG): page-names — URL*
**Previous MCQ questions:**
- <the question exactly as written, its first line, with its exam tag, plain text, no hyperlink>
**Previous Written questions:**
- ...

## <Group B Topic> (0, 0)
<topic details body, no question lists>
```

- The TOC is at the top of the file. Group A in the TOC is in combined (mcq + written) DESCENDING order (most questions first; ties stable). The sections in the file follow the same order as the TOC.
- The question lists come at the END of the topic, after the source line.
- Anchor = the GitHub slug of the full heading including `(m, w)` (lowercase; drop punctuation other than hyphens and spaces; each space becomes `-`; so `Subnetting, CIDR & VLSM (22, 83)` becomes `#subnetting-cidr--vlsm-22-83`).

### 1.10 Rule 6: How to build it (use scripts, not hand editing)

1. Parse both files with a Python script: a line matching `^\d+\.\s` (not inside a fenced code block) is a question. Save each question's section/theory, first line and id. Check the section heading counts against your parsed counts.
2. For vague/misc questions, read the full body and then decide the topic; keep the assignment in a script or dict (`id -> topic`). Check that every id is assigned (a missing id is an error).
3. Write the topic details in a separate text file (`@@key|Title` format), then let a build script generate the TOC, the sections and the question lists automatically. Never hand-edit a count.
4. On Windows: if `print` raises `UnicodeEncodeError`, write UTF-8 to a file and read it with the Read tool (or set `PYTHONIOENCODING=utf-8`); if a big python heredoc breaks in bash, create the script file with the Write tool.
5. Keep temp/scratch files in the session scratchpad directory (in a folder named after the chapter), never in the repo.

### 1.11 Verify (by script, before commit)

- In every topic, bullet count == the heading's `(mcq, written)`.
- Group A combined counts are descending; every Group B topic is `(0, 0)`.
- Sum(mcq) + Sum(written) == source total − excluded; no real question was dropped.
- No excluded/stray question appears in the hand-note.
- Every topic has a mermaid diagram (IT chapters) and a source line; `##` headings are used only for topics.
- Every TOC anchor matches a real heading.

### 1.12 Commit and push

Follow the root `CLAUDE.md` ("Commit and push", MASTER RULE):

- In a single-chapter run, commit only `hand-note/<chapter>.md` (no untracked file from `prompts/`, nothing else). Commit message title: `hand-note/<chapter>.md`. No AI reference and no Co-Authored-By or other attribution line in the commit.
- `main` gets one large commit per task, not one per chapter: work on a working or agent branch and land the finished, checked task on `main` as one squashed commit, then push once.
- In a multi-agent run, workers do NOT commit to `main` and do NOT push; each worker works in its own worktree and branch and commits only its own file; only the orchestrator merges and pushes, once, after ALL chapters are written.
- Still in force: no AI reference and no co-author line in any commit (the owner's standing rule). The old fixed "Committed by ..." body line is no longer needed.

### 1.13 Final reply (tell the truth)

- Number of topics (A, B), MCQ and Written totals, how many strays were dropped (and which).
- Which GfG pages were not fetched or were blocked, and which topics used a search summary instead.
- Where "(not from GfG)" facts are.
- Every judgement call (a question whose topic assignment is doubtful).

---

## Section 2: Elaboration pass (multi-agent, resumable)

This pass takes existing hand-notes and makes every `## Topic` section much more elaborate. It runs as several worker agents (one or more files each) plus one orchestrator. Earlier workers may already have finished some topics, so a worker always resumes from its tracker.

### 2.1 Goal

Elaborate every `## Topic` section of `hand-note/*.md` so that reading only the note is enough to answer ANY question on that topic in any IT/govt job exam (written + MCQ, any exam taker: BUET, DU, BIBM, IBA, AUST, MIST and others). Language: GeeksforGeeks style, VERY EASY English, understandable by a first-year university student (except the language rules for non-IT files in 2.4).

### 2.2 Read first, then resume

1. This section (the worker spec) and the root `CLAUDE.md`.
2. Your tracker(s) for your file(s) (see 2.8). Skip every topic listed as `done`; start at the first topic number not listed. If the topic right after the last `done` looks half-elaborated, redo it fully. A file whose tracker lists every topic is finished; move to your next file.
3. Before writing a topic, read its own `**Previous MCQ questions:**` and `**Previous Written questions:**` lists.

### 2.3 What stays unchanged (strict)

- The `## Topic (m, w)` heading, the TOC, the topic order and the counts.
- The `**Previous MCQ questions:**` / `**Previous Written questions:**` lists, exactly.
- Existing correct content is never deleted; only expand, fix or reorganize it.
- Keep the existing mermaid diagram (improve it if needed; fix it if it breaks the MERMAID SAFETY rules).
- Keep the source line; add new URLs to that line.

### 2.4 Research and language

- IT files (every file except math, english, bangla, gk; mechanical-engineering, image-processing and ms-office included): for every topic actually fetch geeksforgeeks.org pages: WebSearch with `allowed_domains ["geeksforgeeks.org"]`, then WebFetch with the prompt "Reproduce as completely as possible, all sections, formulas, tables, worked examples, code, advantages/disadvantages". 1-4 pages; if GfG lacks the topic, use the top web results. If WebSearch/WebFetch are deferred, load them with ToolSearch `select:WebSearch,WebFetch`.
- Never write from memory instead of fetching. On a fetch failure, do not retry endlessly and use no workaround; note it in the tracker line. A fact not from GfG is marked "(not from GfG)".
- Non-IT files (math, english, bangla, gk): no GfG; keep the existing source line style (`*Source: own knowledge ...*`). Mark an unsure fact "(verify)"; a time-changing fact gets "as of <year>" + "(verify)" (GK especially). Never invent facts. Math: every topic has formula + 3-4 step-by-step solved examples + shortcut + common mistake.
- Language per file: `gk.md` and `bangla.md` ENTIRELY in Bengali prose (every sentence, table text, diagram label and new section heading; only proper nouns and standard abbreviations such as GDP/SDG stay English). `math.md` in English (Bengali terms where needed). `english.md` in English.
- Security topics are defensive and educational: explain attacks conceptually, focus on detection and prevention, never give working exploit payloads.

### 2.5 Depth: what "elaborate" means

Target ~1200-2000 words per topic (more for big Group A topics; at least 2x the current word count). Include each of these that fits the topic:

1. Definition (simple first, then the technical term) + why it exists / a real-life analogy.
2. How it works: numbered, step by step.
3. Types / variants: each with 2-4 lines + an example.
4. Formula(s) with every symbol explained + at least 2 fully worked numeric examples (for calculation topics: 3-4 examples in DIFFERENT question styles seen in the previous-question list).
5. Code / command / query / circuit where relevant (C, Java, SQL, Linux, pseudocode) with a line-by-line explanation and the expected output.
6. Comparison table(s) with close concepts (X vs Y, an exam favourite).
7. Advantages / disadvantages / applications.
8. `### Common exam traps & quick MCQ facts`: 8-15 one-line facts (numbers, full forms, defaults, "which is not ..." style).
9. `### How to answer the previous questions`: after reading the topic's question lists, give a 1-4 line answer/approach for every DISTINCT question PATTERN (not every duplicate). The answer to each previous question must be findable in the note's content; if it is not, expand the content.

Format rules:

- Sub-headings only `###` / `####` (never `##` inside a topic).
- Mermaid / table / ASCII diagram; never an image link. Every code fence is closed.
- Bullets and tables over walls of text. Short sentences.

### 2.6 MERMAID SAFETY (GitHub's "Unable to render rich display" error comes from here)

- Node ids are only ASCII letters/digits (`A`, `n1`, `step2`); never use `end`, `graph`, `style`, `class` or `subgraph` as an id.
- Every label is in double quotes: `A["Stack (LIFO)"]`, `B{"x > 0?"}`, edge label `-->|"yes"|`. If a label needs `"` inside, write `#quot;`. A label containing `[ ] { } ( ) | < > ; # &` must be quoted.
- One statement per line; never join lines with `;`. Bengali labels are quoted too.
- Flowcharts use `flowchart TD` / `flowchart LR`; for `sequenceDiagram` / `stateDiagram-v2` follow that diagram's syntax (a participant name with spaces: `participant A as "..."`).
- When in doubt, drop the mermaid and use a markdown table or a ``` ASCII diagram.

### 2.7 Mechanics

- Write the topic's new body (everything between the `## ` heading and `**Previous MCQ questions:**`, including the source line, no `## ` inside) with the Write tool into the session scratchpad, in a folder named after the agent: `<scratchpad>/<agent name>/<file>__<n>.md`.
- Splice it in with a splice script: `python splice_topic.py hand-note/<file>.md <topic#> <body file>` (topic # = 1-based order of the `## ` headings). It replaces from the heading's next line up to `**Previous MCQ questions:**` (or the next `## ` if the topic has no list). Counts and TOC never change.
- Verify after every 3-6 topics: `python verify_handnote.py hand-note/<file>.md`. It must check: heading set unchanged, TOC anchors resolve, question-list lines unchanged (as a multiset), no `## ` added, fences balanced.
- The two helper scripts used to live in `prompts/handnote-prompts/` and are no longer in the repo; recreate them in the scratchpad from the description above (never commit them).
- On Windows (Git Bash): use forward-slash paths and set `PYTHONIOENCODING=utf-8` before python.

### 2.8 Progress tracking

- One tracker per hand-note file, edited only by that file's worker: one line per finished topic, `done <topic#> <heading>`; on a fetch failure `done <topic#> <heading> | NOTE: <which page was not fetched>`. Header line: `# <file> — <N> topics. One line per finished topic: done <topic#> <heading>`.
- One overall tracker (table: Agent | File | Topics | Status), edited only by the orchestrator.
- Trackers used to live in `prompts/handnote-prompts/elaborate-progress/<file>.txt` and `prompts/handnote-prompts/elaborate-progress.md`. `prompts/` now holds only the four prompt files, so keep trackers for a new run in the scratchpad (or the worker's own worktree) and summarize the result into Section 3 of this file when the run is done.

### 2.9 Commit, push and collisions

- Follow the root `CLAUDE.md` MASTER RULE: every worker works in its own git worktree and branch (`isolation: "worktree"`), owns only its own hand-note file(s) and tracker(s), and commits only those paths, with a pathspec: `git commit -m "hand-note/<file>.md" -- hand-note/<file>.md <tracker>` (no AI reference and no co-author line). Commit after each verified 3-6 topic batch.
- Workers never merge, push or delete branches. The orchestrator reviews and merges each finished branch one at a time, runs the checks, then lands the whole task on `main` as ONE squashed commit and pushes once.
- On an `index.lock` error, wait 20-40 seconds and retry (up to 5 times). On a push reject (orchestrator), `git pull --rebase`, then push. Never `--force`, `reset --hard` or `checkout --`, and never touch another agent's file.
- Do not edit the overall tracker (workers), another hand-note file, or any other file in `prompts/`.
- Superseded: earlier runs had every worker commit straight to `main` with a fixed "Committed by ..." body line and `git push` after each batch. The current `CLAUDE.md` replaces that; the no-AI-reference rule still holds.

### 2.10 Final reply (worker)

Do ALL remaining topics of all your files. Report: per file, topics done/total; commits made; GfG pages not fetched; facts left "(verify)"; problems.

---

## Section 3: Past runs and status

### 3.1 Summary (as of 2026-12-31)

- First pass (Section 1): all 25 subject hand-notes exist. 17 subjects were logged in the old queue tracker; 8 (ai-and-ml, algorithm, bangla, cloud-computing, compiler-and-toc, computer-fundamental, computer-network-security, computer-networks) were built without a queue log (computer-networks is the reference file).
- Elaboration pass (Section 2): every per-file tracker lists every topic as `done`, so all 25 files are elaborated. The old overall tracker still said "pending" for every file because the orchestrator never updated it; treat the per-file trackers as the truth.
- Later additions not covered by the elaboration trackers: topics marked "(for BTCL AM syllabus)", 8 in computer-networks, 1 each in electrical-and-electronics, gk and programming-languages. They were added after the elaboration run; check them before claiming a file is fully elaborated.
- The old queue mechanism (one worker-spec `.txt` per subject in `prompts/handnote-prompts/`, deleted after its hand-note was pushed) and the files `hand-note-multi-agent-prompt.md`, `splice_topic.py`, `verify_handnote.py` no longer exist.

### 3.2 Status per subject

"First pass" = questions used / source total and excluded strays (from the old queue log). "A / B" and "MCQ / Written" = current counts in the hand-note file. "Elab." = topics marked done in the elaboration tracker / topics in that tracker.

| Subject | First pass | A / B | MCQ / Written | Elab. | Notes |
|---|---|---|---|---|---|
| ai-and-ml | done (not logged) | 16 / 12 | 18 / 48 | 28/28 | |
| algorithm | done (not logged) | 23 / 11 | 70 / 140 | 34/34 | |
| bangla | done (not logged) | 24 / 11 | 303 / 131 | 35/35 | Bengali prose |
| c-programming | done, 404/413 (9 excl.) | 12 / 10 | 141 / 356 | 22/22 | |
| cloud-computing | done (not logged) | 11 / 10 | 20 / 38 | 21/21 | |
| compiler-and-toc | done (not logged) | 9 / 10 | 6 / 26 | 19/19 | |
| computer-fundamental | done (not logged) | 22 / 10 | 147 / 155 | 32/32 | |
| computer-network-security | done (not logged) | 17 / 10 | 69 / 191 | 27/27 | |
| computer-networks | done (reference) | 44 / 21 | 309 / 524 | 57/57 | +8 BTCL topics not in tracker |
| data-structure | done, 193/197 (4 excl.) | 8 / 10 | 93 / 100 | 18/18 | |
| database | done, 529/531 (2 excl.) | 17 / 10 | 223 / 306 | 27/27 | |
| dld | done, 231/236 (5 excl.) | 7 / 10 | 77 / 154 | 17/17 | |
| electrical-and-electronics | done, 151/155 (4 excl.) | 12 / 11 | 112 / 39 | 22/22 | +1 BTCL topic not in tracker |
| english | done, 396/399 (3 excl.) | 16 / 10 | 283 / 113 | 26/26 | |
| gk | done, 660/769 (109 excl.) | 7 / 11 | 446 / 214 | 17/17 | Redone in Bengali 2026-09-22; +1 BTCL topic not in tracker |
| image-processing | done, 7/7 (0 excl.) | 5 / 12 | 0 / 7 | 17/17 | No mcq source file |
| math | done, 258/283 (25 excl.) | 26 / 12 | 161 / 97 | 38/38 | |
| mechanical-engineering | done, 36/38 (2 excl.) | 7 / 10 | 36 / 0 | 17/17 | No written source file |
| microprocessor-and-computer-architecture | done, 218/221 (3 excl.) | 17 / 10 | 82 / 136 | 27/27 | |
| ms-office | done, 20/24 (4 excl.) | 5 / 11 | 19 / 1 | 16/16 | |
| oop | done, 225/228 (3 excl.) | 10 / 11 | 100 / 125 | 21/21 | |
| operating-system | done, 278/283 (5 excl.) | 11 / 10 | 73 / 205 | 21/21 | |
| programming-languages | done, 31/37 (6 excl.) | 4 / 12 | 24 / 7 | 15/15 | +1 BTCL topic not in tracker |
| software-engineering | done, 203/203 (0 excl.) | 15 / 11 | 46 / 157 | 26/26 | |
| web-technology | done, 127/128 (1 excl.) | 8 / 10 | 49 / 78 | 18/18 | |

Strays excluded in the first pass (reuse these decisions on a rebuild):

- c-programming: PHP/DB, Java, OOP, BST DSA, JS, subnet mask, GK, RL.
- data-structure: 2 OOP-content questions misfiled under written's "Tree Data Structures"; an HTML question and an OS multiprocessing question in MCQ's "Off-topic/Misplaced".
- database: data logger/call-center, RFID.
- dld: sentence correction, business scenario, tree traversal, BST insertion x2.
- electrical-and-electronics: memory hierarchy calculation, 3x Mechanical Engineering.
- english: Victory Day date, RAM full form, SQL SELECT clause (all in MCQ's "Off-topic/Misplaced").
- gk: 109 excluded.
- math: 6 CS/DSA/OS, 4 Computer Architecture, 3 Networking, 3 Security/Web/MS-Office, 2 GK, 1 SE testing, 1 DB metadata, 1 SE cohesion, 1 Physics, 1 Bangla, 2 memory-order.
- mechanical-engineering: first-search-engine trivia, a Bangla language-movement quote (both in MCQ's "Off-topic/Misplaced").
- microprocessor-and-computer-architecture: USB 3.0 speed trivia, i7-9700K core/thread trivia, semiconductor chip-manufacturing trivia (all in MCQ's "Off-topic/Misplaced").
- ms-office: Linux/Unix commands, system-software classification trivia, English romantic-poet question, English spelling question (all in MCQ's "MS Office & Shortcuts" bucket).
- oop: 2 ratio/pass-fail aptitude questions, an English essay "Objectives of Education" (written's "Math & Aptitude Problems" / "General English Essay").
- operating-system: 3 microprocessor questions (microcontroller vs microprocessor, GHz comparison, 32 vs 64-bit + i3/i5/i7) in written's "Hardware & Microprocessor Comparisons"; a software-engineering-challenges question; a digital-logic jet-aircraft warning-light circuit in MCQ's "Process Management & Scheduling".
- programming-languages: informed vs uninformed AI search, SDG count/definition x2, RSA, English grammar correction, LRU page-replacement calculation.
- web-technology: a Bangla-English translation exercise about banking capacity development.
- software-engineering: none (every question belonged).

### 3.3 Pages that failed or do not exist on GfG (do not retry; reuse the fallback)

- ai-and-ml: the first NLP GfG URL returned 404; used `nlp/introduction-to-natural-language-processing-nlp`.
- cloud-computing: no GfG colocation page (colocation facts marked not from GfG); cloud-security-architecture page not fetched (URL kept in Source).
- compiler-and-toc: left factoring from the GfG search summary only.
- computer-fundamental: GfG PoW vs PoS page 404; GfG has only an e-governance page (Bangladesh ICT facts from web and the bank's own answers); no GfG Industry 4.0 page; no GfG physical-ergonomics page.
- computer-network-security: GfG DDoS page (`denial-of-service-ddos-attack`) 404; no GfG page for Bangladesh cyber law / CII (top web results used); no GfG ISO 27001 clause/Annex A page.
- computer-networks: wpa3-vs-wpa2 and QoS multimedia pages via search summary only; edge computing not from GfG (search returned patents); no GfG page for Zigbee/LoRa (marked not from GfG / verify).
- data-structure: classification-of-data-structure page 404.
- electrical-and-electronics: many topics have facts marked not from GfG (induction motor slip/EMF, LED vs laser, MOSFET equations, LTI/transmission line/Maxwell/dB, thermal/nuclear/combined-cycle, colour code/piezo/magnetic materials, MCCB/harmonic restraint/surge, DAC/R-2R/flash/SAR, skin effect, PIR/hysteresis/MQ, shock thresholds/earthing/colour codes, lead-acid/BMS, DC motor speed control, Qc formula, filter formulas, Colpitts/crystal, three-phase power/two-wattmeter/star-delta, shunt/multiplier, solar sizing and Bangladesh facts (verify), UPS topologies). GfG search often returned patents for DAC, RC filter, battery and UPS.
- image-processing: GfG ideal/Gaussian low-pass pages not fetched (formulas marked not from GfG).
- mechanical-engineering: no GfG pages for casting/cupola/cast iron, lathe/drilling/planer (404), machine design (gears, bearings, springs), mechatronics (used Industrial Robots and Mobile Robots pages), gas/resistance welding, SPC/Six Sigma/PDCA, psychrometrics/COP; IC engine and power-plant extras marked not from GfG.
- microprocessor-and-computer-architecture: no GfG NVMe/M.2/AHCI page (marked not from GfG).
- operating-system: `thrashing-in-operating-system` 404; used the techniques-to-handle-thrashing search summary.
- web-technology: GfG URL page and localStorage-vs-sessionStorage page 404.

### 3.4 Standards and decisions to reuse

- Errors found in GfG were corrected, not copied: a power-factor example (0.999 corrected to 0.54) and a Hartley oscillator example (1.146 MHz corrected to 421 Hz) in electrical-and-electronics.
- data-structure: the "Stack vs Queue" and "Array vs Linked List" comparison sub-themes were merged into the Stack and Linked List topics.
- Topic counts per file are fixed by the first pass; the elaboration pass and later edits never change headings, counts, TOC or topic order.
- Group B size used in practice: 10-12 topics per file (computer-networks has 21 including the BTCL additions).
- The original elaboration split (10 agents): A1 computer-networks; A2 algorithm, data-structure; A3 database, operating-system; A4 c-programming, oop, programming-languages; A5 computer-network-security, web-technology, cloud-computing; A6 microprocessor-and-computer-architecture, dld, electrical-and-electronics; A7 software-engineering, ai-and-ml; A8 computer-fundamental, ms-office, compiler-and-toc; A9 math, english; A10 bangla, gk, image-processing, mechanical-engineering. Under the current MASTER RULE a new run uses more than 10 agents (for example one per file).
