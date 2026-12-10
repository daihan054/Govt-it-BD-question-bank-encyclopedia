# How to write an answer in `1. All-previous-year-answer/written-answers/`

Read this file **before** writing or editing any answer in `1. All-previous-year-answer/written-answers/`. It is the full specification.

---

## MASTER RULE — the three steps

**This rule outranks everything else here. No answer is written any other way.**

For **every single question**, in this exact order:

1. **Search.** Search the question on the internet and identify the best, most relevant, and reliable articles or documentation that explain the topic. Read the relevant sources fully enough to understand the concept. Do not rely on just one article when multiple useful sources are available.
2. **Learn.** Read, compare, and understand the material first. Build a clear understanding of the topic from the selected sources. Do not start writing while still searching.
3. **Write.** Write the answer in **very easy English**, entirely in your own words. A **first-year university student must understand it on one read.** Use short sentences, common words, and explain every technical term the first time it appears.

### Non-negotiables

- **Never write from memory.** Even when the answer is obvious or already known, search the internet and read relevant sources first. Knowing the topic is not permission to skip step 1.
- **Never copy source text.** Read it, understand it, and then explain the concept freshly in simple English.
- **Never depend on a single website.** Explore multiple relevant sources when available and select the best explanations.
- **Do not follow any website's writing style.** The goal is to learn the concept from reliable sources and explain it naturally in your own simple teaching style.
- **An answer written without this flow is not acceptable work** and must be rewritten from step 1.

### Which sources to read

| Question is in | Source |
|---|---|
| `gk.md`, `bangla.md`, `english.md`, `math.md` — the only non-IT files | Web search using reliable and relevant sources |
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

### For web-searched answers

- Verify the information before writing. Never paste a search result.
- Prefer multiple independent sources when they add value.
- Use at least two independent sources for contested or date-sensitive facts.
- If sources conflict and nothing is reliable, write the best-supported answer and add a short bracketed note explaining the uncertainty. Do not invent a confident fact.
- State the reference date for time-sensitive answers ("as of 2026").
- **No source or citation line in the answer body** — these files carry none. Research and verification happen during preparation, not in the output.

---

## The boundary rule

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

---

## Length and depth

| Question type | Target |
|---|---|
| Conceptual / explain / describe (IT) | 250–450 words |
| Compare / differentiate | 200–350 words + a comparison table |
| Code / query / algorithm | code + line-by-line walk-through + sample input and output + 1–2 variations + pitfalls |
| Numerical / math | full step-by-step solution + the formula + why each step |
| GK / one-line factual | 60–120 words — answer first, then context |
| Bangla literature / grammar | 150–300 words, in Bangla |

These are targets, not quotas. **Never pad to hit a number.** Easy language is not the same as a short answer: the words stay simple, the content stays detailed and exam-ready.

---

## Language

- **IT → very easy English.** The test: could a first-year university student read this once and understand it? Short active sentences, common words, every technical term explained on first use, no sentence that needs re-reading. Keep the existing note *"(Answered in English, as required for IT topics.)"* on Bangla-worded IT questions.
- **Bangla-worded non-IT → Bangla**, equally simple.
- Teacher's handnote voice, not robotic. Write as if explaining to one student sitting beside you.

---

## Shape of an answer

Follow the house style already in these files — plain prose, `` `backticks` `` on key terms, bare lead-in lines as mini-headings, tables, fenced code. Do not invent a new heavy template.

```markdown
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

---

## Images and diagrams

**Every conceptual, architectural, or process answer must try to explain the concept visually with a real diagram image** (or an ASCII diagram when the structure is question-specific). Do **not** skip adding a diagram just because an image is not already saved locally — find and download a relevant, accurate diagram whenever needed.

**No ```mermaid blocks anywhere in these files.** Mermaid does not render in many readers and PDF exports.

- **Generic concept diagram** (TCP/IP layers, CIA triad, perceptron, B-tree, Agentic AI, Cloud Storage, etc.) → use a real image (reuse if already saved locally in `written-answers/images/` or `hand-note/images/`, otherwise find a suitable diagram from a reliable source).
- **Question-specific structure** (an ER diagram of *that exam question's* schema, a class diagram for *that* problem) → **no stock image can show it.** Use a markdown table or an ASCII figure inside a plain fence. These files already contain hundreds of ASCII diagrams; that is native house style, not a compromise.
- **Never** leave a mermaid block, and **never** embed a wrong-but-available image just to remove one.

### Where images come from

1. If a matching verified diagram already exists in `1. All-previous-year-answer/written-answers/images/` or `hand-note/images/`, reuse/copy it into `1. All-previous-year-answer/written-answers/images/`.
2. Otherwise, find a relevant and accurate diagram from a reliable source, download it, name it `<concept>.<ext>`, confirm it is a real image file, and save it to `1. All-previous-year-answer/written-answers/images/`.
3. Reference it as a **local relative path**: `images/<name>.<ext>`. **No `https://` image sources** — hotlinked images break when the source moves.
4. Format: long descriptive alt text (a full sentence describing what the diagram shows, not "diagram"), blank line, italic caption describing the diagram, indented to match the answer body.

---

## Hard invariants — what must never change

These protect `CLAUDE.md` RULE 1. Counts stay in sync **by not touching anything that counts.**

1. **Question lines stay byte-identical.** Text, `**bold**`, exam tag, `compact it NNN`, `(ET: …)`. Only the answer body changes.
2. **Never create a line matching `^\d+\.\s` at column 0 inside an answer.** That is exactly the question-counting regex — one such line silently inflates every count in the file. Numbered lists inside answers must be **indented ≥ 3 spaces** or use `-` bullets.
3. **Close every code fence at the same indentation it was opened at.** An indented fence closed at column 0 corrupts the fence state and silently changes the counted question total. This has already happened once and was caught only by the verifier.
4. **No heading changes.** `## Subtopic (N)`, `### Sub-topic (M)`, their counts, their order and the TOC block are untouched. Elaboration changes no count, so the TOC needs no regeneration.
5. **Do not "fix" pre-existing cosmetic defects** while rewriting — 7 question lines in `computer-networks.md` lack a leading `**`, ~90 lack a trailing `*[tag]*`, some `database.md` questions have nested-`**` corruption. Touching them breaks byte-identity. List them for a separate cleanup commit instead.
6. **Preserve the `Answer:` label as-is** — plain `Answer:`, never `**Answer:**`. Indentation is genuinely mixed across the files (0, 3 and 4 spaces); **match whatever that question already uses**, do not normalise. A few questions use `Solution` or `উত্তর:` — leave those forms alone.
7. **The flat vs nested split is correct.** `c-programming`, `cloud-computing`, `compiler-and-toc`, `english`, `image-processing` and `ms-office` use a table TOC with no `###`; the other 18 use a nested bullet TOC. Do not convert either way.

---

## Verification before committing

**Do NOT run the `CLAUDE.md` reference TOC script on these answer files.** It emits a flat `| # | Subtopic | Questions |` table and only understands `##` headings. These files use the RULE 1b **nested bullet TOC** with `###` sub-topics, so running it would destroy the TOC.

Check all of the following instead:

- question lines byte-identical to the baseline commit (`git show <base>:<path>`)
- question count unchanged
- zero ```mermaid
- every `images/...` path resolves to a real local file; no `https://` image sources
- no `^\d+\.\s` line at column 0 inside any answer body
- code fences balanced (count indented fences too)
- `##` / `###` heading counts equal the real counted questions
- every TOC anchor resolves to a real heading slug
- TOC order == body order, and top-level counts descending

---

## Commits — `CLAUDE.md` RULE 2

One commit per chapter file, pushed as soon as that file passes verification.

```bash
git add 1. All-previous-year-answer/written-answers/<chapter>.md \
        1. All-previous-year-answer/written-answers/images/
git commit -m "<chapter>.md" -m "Committed by Daihan"
git push
```

**No Claude or AI reference anywhere** — no `Co-Authored-By`, no "Generated with Claude Code". This repo rule overrides any default attribution trailer.

Commit only when verification passed. A file that fails is fixed first — never committed broken, and never skipped silently.