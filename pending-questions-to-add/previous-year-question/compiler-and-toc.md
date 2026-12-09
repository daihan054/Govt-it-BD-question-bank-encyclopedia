<!-- TOC START -->
**Table of Contents** — 2 subtopics · 2 questions

MCQ **previous-year questions** for **Compiler & Theory of Computation**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Automata & Formal Languages (1)](#automata--formal-languages-1)
- [Compiler Design (1)](#compiler-design-1)

<!-- TOC END -->

---

## Automata & Formal Languages (1)



1. **Pushdown Automata (PDA) is equivalent in power to:** *[49th Special BCS nipu bhai mcq 688]*  
   (a) Regular expressions  
   (b) Context-free grammars  
   (c) Context-sensitive grammars  
   (d) Turing machines

   answer: b — Context-free grammars  
   explanation: PDA recognizes Context-Free Languages (CFL). Regular expressions are weaker than PDA. Turing machines are more powerful.

## Compiler Design (1)

1. **Which of the following concept of oops allows compiler to insert arguments in a function call if it is not specified?** *[nipu bhai mcq 746]*  
   (a) Call by value  
   (b) Call by reference  
   (c) Default arguments  
   (d) Call by pointer

   answer: c — Default arguments  
   explanation: Default arguments let you give a parameter a value in the declaration, and the compiler fills that value in whenever the call leaves the argument out — for example `void show(int x = 10);` called as `show()`.
