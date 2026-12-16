# MAIN PRINCIPLE (overrides every other rule): MCQ questions and options are never changed
MCQ question and option text stays exactly as it is. This covers the question line, every option line and the `answer:` line, in `1. All-previous-year-answer`, `2. All-previous-year-question` and every other folder.
- Never edit, retype, reformat, translate, renumber, re-digit or "fix" them, even when they hold an obvious misprint (for example `০± কেলভিন`, broken LaTeX, wrong digits, odd spacing). They must stay byte-identical to how they were printed.
- Only the explanation body (the lines between `<blockquote>` and `</blockquote>` inside `<details><summary><b>Explanation</b></summary>`) may be edited. If a question or option has a misprint, mention it inside the explanation and leave the question and options untouched.
- Exception (Rule 2, answer fix): the `answer:` line may be changed only when internet research shows that the stated answer is wrong. Several reliable sources must clearly agree; for math, the corrected answer must be computed and checked. When the answer is genuinely disputed, keep the stated answer and explain the dispute in the explanation instead. The new `answer:` line must point to one of the printed options, using that option's label and its exact printed text. The explanation must then teach the corrected answer and say what the old answer was and why it was wrong. Question and option lines still never change. Report every answer fix to the user.
- Before every commit, diff everything outside the explanation bodies against the previous version. If any question or option line changed, restore it before committing. If an `answer:` line changed, keep it only if it is an answer fix allowed by the exception above; otherwise restore it.
- An AI agent that changes MCQ questions or options has failed the task, whatever the reason.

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
MCQ answer er explanation onek elaborately collapsible block er vitor likhte hobe. Emonvabe elaborately likhba like it works like bcs digest books. Explanation block e image add kora lagle add korbi. Gk.md , math.md , bangla.md er explanation bangla tei hobe. Explanation emon hobe jate university first year student pore bujhte pare, very easy way te.

# Rule 3
New question add hole ba delete hole of course update count files ("\1. All-previous-year-answer\mcq-answers\suggestion\mcq-question-count.md" and  "\1. All-previous-year-answer\written-answers\suggestion\written-question-count.md" .

# Rule 4 (formatting)
"\1. All-previous-year-answer" and "\2. All-previous-year-question" folder 2tar corresponding md file er vitore new question increase hole topic/subtopic er pasher count update hobe. Then entire md file e topic gulo descending count onujayi sort hobe (mane shobcheye beshi count er topic er section upore thakbe). Similarly ekta topic er niche jodi 3 ta subtopic thake and tader modhdheo descending order e sorting hobe. I meant shobcheye beshi count er subtopic er section ta uporer dike thakbe.
