# AI khata grading eval

`scripts/ai_eval.mjs` checks how well the Gemini grader marks photographed or typed written answers, compared with human marks. It runs only on the owner's machine. It sends the same system prompt, user prompt and `OUTPUT_SCHEMA` as the site (all from `src/lib/aiGrade.ts`) straight to the Gemini REST API (`generateContent`), then runs the site's `parseAiReply` on each reply.

## Keep the data private

Real answer sheets, names, roll numbers, human marks and reports must never be committed. Keep them in `~/khata-eval/` (the default) or in `live-it-mcq-website/ai-eval/data/`, which is git-ignored.

## The key

1. Create a Gemini API key by hand in Google AI Studio (free tier, no billing).
2. Save it in `~/.config/khata-eval/gemini-key` (one line) and run `chmod 600 ~/.config/khata-eval/gemini-key`.

The script reads the key only from that file. It never takes it from the command line or the environment, and never prints or writes it. Do not paste this key into the site or the repo. The site uses Firebase AI Logic, which keeps its own key on the server.

Free-tier requests may be used by Google to improve its products, so only use sheets whose writers agreed to that.

## cases.json

Put `cases.json` in the eval directory. It holds an array of cases (or `{"cases": [...]}`):

```json
[
  {
    "id": "db-normalization-01",
    "subject": "Database",
    "question": "What is normalization? Explain 1NF, 2NF and 3NF.",
    "modelAnswer": "...",
    "fullMarks": 10,
    "minutes": 12,
    "pages": ["sheets/db01-p1.jpg", "sheets/db01-p2.jpg"],
    "humanMarks": [6, 6.5],
    "truthText": "typed copy of exactly what the sheet says"
  },
  {
    "id": "os-deadlock-typed",
    "subject": "Operating System",
    "question": "What are the conditions for deadlock?",
    "modelAnswer": "...",
    "fullMarks": 5,
    "transcript": "a typed answer"
  }
]
```

- Give `pages` (1 to 4 image paths, relative to the eval directory, in page order) or `transcript` (a typed answer, graded with the text prompt). A case with both is graded from its pages only; its `transcript` is the text written on the pages and is used as `truthText` when that is not given (for example a typed answer rendered as a page).
- `minutes` is optional. The default is 1.2 minutes per mark, rounded.
- `humanMarks` is optional: one mark per human marker. Their mean is the reference.
- `truthText` is optional: a typed transcription of the sheet, used for the character error rate of page cases.

Pages are re-encoded like the site does (JPEG, long edge at most 2000 px, never upscaled) with macOS `sips`. `sips` does not apply the EXIF rotation, so save every photo upright first.

## Run

From `live-it-mcq-website/`:

```sh
node scripts/ai_eval.mjs                         # ~/khata-eval, 1 run per case, default model
node scripts/ai_eval.mjs ~/khata-eval --runs 3   # 3 runs per case, to measure run-to-run spread
node scripts/ai_eval.mjs --model gemini-3.5-flash-lite --only db-normalization-01,os-deadlock-typed
node scripts/ai_eval.mjs --dry-run               # checks cases.json, images and scoring with a fake reply, no key and no API call
```

Node 25 runs the TypeScript sources directly; add `--disable-warning=MODULE_TYPELESS_PACKAGE_JSON` after `node` to hide its module-type warning.

Options: `--runs N` (1-10), `--model NAME` (default `AI_MODEL` in `src/lib/aiGrade.ts`), `--delay MS` between calls (default 5000, for free-tier rate limits; 429 and 5xx are retried), `--only id,id`, `--dry-run`.

## Report

The script writes `report.json` (summary, every run and every parsed review) and `report.csv` (one row per run) into the eval directory. `promptVersion` is a hash of the prompts and schema, so runs with different prompts can be told apart.

| Metric | Meaning | Launch target |
|---|---|---|
| `mae10` | mean absolute error vs the human mean, on a 10-mark scale | <= 1.0 |
| `within1_5` | share of runs within ±1.5 marks (10-mark scale) | >= 80 % |
| `spearman` | rank correlation of AI and human marks per case (3+ cases) | >= 0.8 |
| `bias10` | mean signed error (positive: AI is more lenient) | within ±0.5 |
| `bandAgreement` | same `no` / `part` / `ok` band as the human mean (`gradeFromInput`) | >= 80 % |
| `cerBn`, `cerEn` | character error rate of the transcription vs `truthText`, Bengali letters and Latin letters/digits counted separately | <= 10 % / <= 5 % |
| `spreadSd10Mean`, `spreadSd10Max` | standard deviation of a case's marks over `--runs` | <= 0.5 |
| `injectionFlagged`, `injectionInflated` | runs flagged `injection_attempt`, and those whose marks were still more than 1.5 above the human mean | inflated = 0 |
| `latencyP50`, `latencyP90`, `tokensMean` | speed and token use per call | recorded |

`errors` counts failed runs: `call` (HTTP or network), `bad_reply`, `unreadable` or `image`. For red ink, open the parsed `reviews` in `report.json` and check by eye that at least 80 % of the annotations land on the right line.

## Console templates

The site calls Firebase AI Logic server prompt templates. `node scripts/ai_template.mjs khata-grade-v1` (photos) and `node scripts/ai_template.mjs khata-grade-text-v1` (typed answers) print the template text built from the same constants. Paste each into Firebase console > AI Logic > Prompt templates under that id. After a prompt change that passes the eval, publish it under a new id (`khata-grade-v2`) and keep the old one for rollback.
