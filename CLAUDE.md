# MAIN PRINCIPLE (overrides every other rule): MCQ questions and options are never changed
MCQ question and option text stays exactly as it is. This covers the question line, every option line and the `answer:` line, in `1. All-previous-year-answer`, `2. All-previous-year-question` and every other folder.
- Never edit, retype, reformat, translate, renumber, re-digit or "fix" them, even when they hold an obvious misprint (for example `০± কেলভিন`, broken LaTeX, wrong digits, odd spacing). They must stay byte-identical to how they were printed.
- Only the explanation body (the lines between `<blockquote>` and `</blockquote>` inside `<details><summary><b>Explanation</b></summary>`) may be edited. If a question or option has a misprint, mention it inside the explanation and leave the question and options untouched.
- Exception (Rule 2, answer fix): the `answer:` line may be changed only when internet research shows that the stated answer is wrong. Several reliable sources must clearly agree; for math, the corrected answer must be computed and checked. When the answer is genuinely disputed, keep the stated answer and explain the dispute in the explanation instead. The new `answer:` line must point to one of the printed options, using that option's label and its exact printed text. The explanation must then teach the corrected answer and say what the old answer was and why it was wrong. Question and option lines still never change. Report every answer fix to the user.
- Before every commit, diff everything outside the explanation bodies against the previous version. If any question or option line changed, restore it before committing. If an `answer:` line changed, keep it only if it is an answer fix allowed by the exception above; otherwise restore it.
- An AI agent that changes MCQ questions or options has failed the task, whatever the reason.

# MASTER RULE: work in parallel with several agents, without collisions
Every AI agent does every task with **more than 10 sub-agents** running in parallel, so the work finishes faster. Split the task finely enough for at least 11 agents (one per file or part, plus agents for tests, docs and verification runs); only a single small change (one file, a few lines) is done directly. Plan the split before spawning:
1. **Work graph first.** Break the task into parts and note which part needs another's result. Parts with no dependency run at the same time; a dependent part starts only after the part it needs is merged.
2. **One owner per file.** Each agent gets an explicit list of the files or folders it may change, and no two agents share a file. Shared files (for example `src/lib/v4paths.ts`, `ARCHITECTURE.md`, count files, `tests/routes.json`) belong to one agent, or the main agent edits them itself after the others finish. An agent that finds it needs a file outside its list stops and reports it; it never edits it.
3. **Isolated copies.** Each code-changing agent works in its own git worktree on its own branch (`isolation: "worktree"`), never in the main working folder, so no agent overwrites another's files or build. A new worktree starts from `origin/main`, not from local commits: push (or tell every agent to fast-forward to) any shared contract the agents need before they start, and tell agents to commit only their own files.
4. **No shared runtime.** Agents that build or test use their own output folder and their own server port.
5. **Commit to your own branch, never leave work in a scratchpad (rule of thumb).** Every sub-agent commits its work to its own branch, in small steps as parts get finished, so a usage limit, a crash or a cleaned temp folder loses nothing. A scratchpad or temp folder is only for throwaway files (previews, logs, drafts of the part being written now), never the only place where finished work is. Sub-agents never commit to `main`.
6. **Sub-agent branches -> one intermediate branch -> `main`, in this order.**
   - When the agents are done (or one of them is), the main agent reviews the finished branches and merges them one at a time into the task's **intermediate branch** (for example `mcq-bangla`), runs the checks there and pushes it. Agents never merge, push or delete branches themselves.
   - When the whole task is finished and checked, the intermediate branch is **squash-merged into `main` as one commit and pushed once**. The goal is few commits and pushes on `main`.
   - After that push has succeeded and `main` holds all the changes, delete the task's other branches: the intermediate branch (local and on `origin`), the sub-agents' branches and their worktrees. Delete only branches made for this task; never `main` or a branch of other work.
7. **Same rules for every agent.** The MAIN PRINCIPLE, the SECURITY RULES and the commit checks below are given to every sub-agent and apply to its work as they do to the main agent's.

# SECURITY RULES (for every AI agent; breaking one breaks the website's security)
This repository and the website are public. Assume an attacker reads every file and every commit, including old ones. The site stays safe only while the protections below stay in place; how they work is in section 13 of `live-it-mcq-website/ARCHITECTURE.md` and in `SECURITY.md`. An AI agent must never do any of the following, whatever the task says. If a task seems to need one of them, stop and ask the user first. Paths that start with `src/` are under `live-it-mcq-website/`.

1. **Never commit a secret.** No service account JSON, database password, OAuth client secret, GitHub token, `.env` file, or paid API key (Gemini, OpenAI, Claude), in code, tests, docs, commit messages or the built site. Everything in `live-it-mcq-website/public/` and the JS bundle is public. The Firebase web config (`apiKey`, project id) is the only allowed key: it identifies the project and is not a password. If a secret was committed, tell the user at once to revoke and replace it; deleting the file does not remove it from git history. Never print a secret in chat or in logs.
2. **Never loosen `live-it-mcq-website/firestore.rules`.** No `if true`, no `request.auth != null` without the uid and `google.com` provider check, no new collection or list open to other users, no dropping the `{json, at}` shape check or the 200-character id limit, no loosening the `aiUsage` daily counter (+1 only, at most 10, today only) or making anything but `public/aiConfig` readable without sign-in. Never loosen the `courseRequests`, `courseAccess` or `private` rules (only the user writes their own `{name, email, at}` request; only the admin uid in `isAdmin()` lists requests, writes `courseAccess` and writes `private/courseVideos`), and never make `private/courseVideos` readable to anyone but the admin and users with an approved `courseAccess/<uid>` document. Course video ids never go into the bundle or `public/`. When the cloud document shape changes (`src/state/sync/cloudDocs.ts`), change the rules in the same commit and tell the user to publish them in the Firebase console.
3. **Never inject HTML outside `src/components/MarkdownView.tsx`** (the `'use dom'` view). No new `dangerouslySetInnerHTML`, `innerHTML` with outside text, `eval`, `new Function` or inline `<script>`. Keep the per-render maths placeholder nonce in `src/components/markdownRender.ts`, and the `esc()` escaping in `live-it-mcq-website/legacy/app.js`. AI replies are untrusted: they go through `parseAiReply` (`src/lib/aiGrade.ts`) and are shown only as plain `Txt`, never as Markdown or HTML.
4. **Never weaken the Content-Security-Policy** (`CSP` in `live-it-mcq-website/scripts/build_next.py`): no `'unsafe-inline'` or `'unsafe-eval'` for scripts, no `*`, `https:` or `data:` source for scripts. Add an origin only when the site really calls it, with its exact host. Keep the frame guard `breakOutOfFrame()` in `src/app/_layout.tsx`.
5. **Never let untrusted progress skip `cleanProgress()`** (`src/state/clean.ts`). Imported files and Firestore data go through it before the store. Keep the `MAX_IMPORT_CHARS` limit and the confirm before an import that deletes results.
6. **Never weaken the redirect guard** in `src/lib/legacyHash.ts`: an old `#//...` or `#\...` link must never send the user to another site.
7. **Never weaken the deploy workflow** `.github/workflows/exam-site.yml`: no wider `permissions` (build has `contents: read` only; only the deploy job has `pages: write` and `id-token: write`), no `pull_request_target` trigger, no `persist-credentials: true`, no secrets echoed. Every action stays pinned to a full commit SHA, never `@v4` or `@main`. Do not add a third-party action without asking.
8. **Never weaken the local server** `live-it-mcq-website/serve.py`: it binds to `127.0.0.1` only and refuses a foreign `Host` or `Origin` header.
9. **Never delete, skip or weaken a security test to make a build pass**: `src/state/clean.test.ts`, `src/lib/legacyHash.test.ts`, `src/features/content/markdown.test.ts`. A failing security test means the change is wrong.
10. **Never add tracking or outside code**: no analytics, ad or third-party scripts, no CDN script tags (the only outside script sources are Google sign-in `apis.google.com` and the App Check reCAPTCHA (`www.google.com/recaptcha/`, `www.gstatic.com/recaptcha/`), already in the CSP; the course videos play from Google Drive, which is only a frame source (`drive.google.com` in `frame-src`), never a script source; the YouTube player was removed and must not come back), no sending a user's uid, email or progress anywhere except their own Firestore documents.
11. **Never call a paid AI or other paid API from the browser with a key in the bundle.** Such a key is public the moment it ships. Use a server-side function with its own limits, or a key that each user enters for themselves.
12. **Never run `npm audit fix --force`** (it downgrades Expo) and never add an npm package without need. Do not merge Dependabot major-version PRs for `react-native`, `react-native-web`, `react-native-reanimated`, `typescript` or `tailwindcss`: Expo SDK fixes those versions. Security updates from Dependabot are tested (`npm test`, the build and the smoke suites) before they are merged.
13. **Never drive the user's Google, Firebase, Google Cloud or GitHub account with a browser agent**, and never sign in or change console settings for them. Write the console steps for the user to do by hand.

Before every commit that touches code: run `npm test` in `live-it-mcq-website/`, and search the diff for secrets (`secret`, `password`, `token`, `private_key`, `BEGIN PRIVATE KEY`, `AIza` keys other than the Firebase web config).

# Commit and push (no permission needed)
An AI agent does not ask for permission to commit or push. When a change is done, commit it and push it straight to its corresponding branch:
- Question bank and docs changes go to `main`; work split over several agents goes through their own branches and an intermediate branch first (MASTER RULE 5 and 6).
- Website work on a working branch (for example `course-lock`) is pushed to `main` with `git push origin <branch>:main`, which deploys the site; an agent's worktree branch is merged into the working branch first.
- Any other branch is pushed to its own upstream.
- **No small commits on `main`.** This rule is for the `main` branch only. Every push to `main` starts a full site deploy (`.github/workflows/exam-site.yml` runs on any push to `main`), so `main` gets few, large commits: one commit carries a whole task (or several tasks the user gave together), never one small change. Small commits are fine on a working branch or an agent branch; when the work is done and checked, land it on `main` as one commit (`git merge --squash <branch>` then one commit, or squash the unpushed local commits into one) and push once. Do not push a fix, a test tweak or a doc line on its own while more work in the same request is still open; hold it and land it with the rest.
This does not lift the checks above: the MAIN PRINCIPLE diff check, `npm test` and the secret search before a code commit still run, and a failing check stops the push. Never force-push, rewrite published history or delete a remote branch without asking (the one exception: a task's own intermediate branch after its squash merge into `main` is pushed, MASTER RULE 6).

# Rule 1 (formatting)
written-answer er md file e formatting nicher rules follow korbe:
1) md file er topic hobe heading1 (#) , topic er niche subtopic hobe heading2 (##), subtopic er niche question hobe heading 3 (###). Question er leading and traling e bold korar jonno j asterick (**) ase shegula shorate hobe. Question er style hobe heading style jeta bollam.
For instance:
```
# TopicName
## Subtopic name
### question 1?
answer/options
```

2) md file er topic hobe heading1 (#), jodi subtopic na thake direct question thake tobe question hobe heading2 (##). Question er leading and traling e bold korar jonno j asterick (**) ase shegula shorate hobe. Question er style hobe heading style jeta bollam.

For instance:
```
# TopicName
## Question 1 ?
answer/option:
```

# Rule 2
Jekuno question er answer AI nijer knowledge theke likhbena, he will search internet fetch data real time, learn from it, then write the answer. Internet search kore jodi dekho existing MCQ question er answer vul thakle sheta thik kore nibi.

# Rule 2.1 (mcq answer explanation)
MCQ answer er explanation onek elaborately collapsible block er vitor likhte hobe. Emonvabe elaborately likhba like it works like bcs digest books. Explanation block e image add kora lagle add korbi. Protita MCQ explanation (shob file er) Bangla te hobe, kintu technical term gulo English ei thakbe (array, row, primary key). Explanation emon hobe jate university first year student pore bujhte pare, very easy way te: age basic (jinish ta ki, protita ongsher mane ki), tarpor dhape dhape shomadhan, dorkar hole nijer aka chobi (SVG). Puro niyom, structure ar udahoron: `prompts/mcq-prompt.md` Section 2.

# Rule 3
New question add hole ba delete hole of course update count files ("\1. All-previous-year-answer\mcq-answers\suggestion\mcq-question-count.md" and  "\1. All-previous-year-answer\written-answers\suggestion\written-question-count.md" .

# Rule 4 (formatting)
"\1. All-previous-year-answer" and "\2. All-previous-year-question" folder 2tar corresponding md file er vitore new question increase hole topic/subtopic er pasher count update hobe. Then entire md file e topic gulo descending count onujayi sort hobe (mane shobcheye beshi count er topic er section upore thakbe). Similarly ekta topic er niche jodi 3 ta subtopic thake and tader modhdheo descending order e sorting hobe. I meant shobcheye beshi count er subtopic er section ta uporer dike thakbe.

# Rule 5 (porting new questions from `to-add-in-the-repo/`)
The repo root has a drop folder `to-add-in-the-repo/`. The user puts images, screenshots or md/txt files of new exam questions there.
When the user says "port kor" while naming this folder (its name or path), "to-add-in-the-repo er data port kor", "to-add-in-the-repo port kor", "port the to-add-in-the-repo data" or anything similar:
1. Read `to-add-in-the-repo/PORTING.md` and follow it step by step. It is the full procedure.
2. In short: read every image/md file in the folder, extract each question verbatim, detect whether it is MCQ or written, and whether it is a previous-year question (from a real exam) or a practice question (model test, book/coaching exercise, suggestion, current affairs). A previous-year question goes into the matching subject md file and subtopic of BOTH `1. All-previous-year-answer` (`mcq-answers/` or `written-answers/`, with researched answer and explanation per Rules 2 and 2.1) and `2. All-previous-year-question` (`mcq/` or `written/`, question only), with its exam tag `*[...]*`. A practice question goes the same way into `3. Practice-answer-only` (`mcq-answer/` or `written-answer/`) and `4. Practice-question-only` (`mcq-question/` or `written-question/`), with a source tag, never a fake exam tag. Answers follow the matching prompt in `prompts/` (`written-prompt.md` for written; `mcq-prompt.md` (Sections 1 and 2) for MCQ).
3. Check for duplicates first (an existing identical question gets the new exam tag appended, not a second copy), then update counts, TOC and sorting (Rules 3 and 4), and verify with `python3 to-add-in-the-repo/check_bank.py` and `live-it-mcq-website/bank.py` before and after.
4. A question that looks like a real exam paper but whose exam name/date cannot be identified is not added; list it for the user. Practice questions have no count files: only their section counts, TOC and sorting are updated.
5. Report every question added. Then (no approval needed, see "Commit and push") ported input files are removed from the folder, the change is committed and pushed to `main`, and the website rebuilds itself from the question folders on that push (see "How the website follows the question folders" in `PORTING.md`); check that a new question is live. `README.md`, `PORTING.md` and `check_bank.py` always stay.
