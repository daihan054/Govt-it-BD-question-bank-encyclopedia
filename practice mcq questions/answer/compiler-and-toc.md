<!-- TOC START -->
**Table of Contents** — 1 subtopics · 4 questions

MCQ **practice questions** for **Compiler & Theory of Computation** — with answers and explanations. These came from no real exam, so they are kept out of `all-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Compiler Design (4)](#compiler-design-4)

<!-- TOC END -->

---

## Compiler Design (4)

1. **Abstract syntax tree is an input to which phase of compiler?** *[nipu bhai mcq 127]*  
   (a) Lexical Analysis  
   (b) Syntax Analysis  
   (c) Semantic Analysis  
   (d) Intermediate code generation

   answer: c — Semantic Analysis
   explanation: The syntax analyser builds the abstract syntax tree, and the semantic analyser takes it as input to check types and meaning.

2. **Which compiler phase converts source code into tokens?** *[nipu bhai mcq clouditorg exam]*  
   (a) Semantic analysis  
   (b) Code generation  
   (c) Lexical analysis  
   (d) Syntax analysis

   answer: c — Lexical analysis
   explanation: The lexical analyzer (scanner) groups characters into tokens.

3. **The output of the syntax analysis phase is:** *[nipu bhai mcq clouditorg exam]*  
   (a) Symbol table only  
   (b) Parse tree  
   (c) Machine code  
   (d) Token stream

   answer: b — Parse tree
   explanation: The parser builds a parse (syntax) tree from the tokens.

4. **A missing semicolon in a C program is detected during:** *[nipu bhai mcq clouditorg exam]*  
   (a) Code optimization  
   (b) Syntax analysis  
   (c) Linking  
   (d) Lexical analysis

   answer: b — Syntax analysis
   explanation: Violations of grammar rules are reported by the syntax analyzer.
