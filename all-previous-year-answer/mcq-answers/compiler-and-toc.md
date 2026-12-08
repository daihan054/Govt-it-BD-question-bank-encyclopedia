<!-- TOC START -->
**Table of Contents** — 2 subtopics · 11 questions

- [Automata & Formal Languages (7)](#automata--formal-languages-7)
  - [Previous Year Questions (7)](#previous-year-questions-7)
- [Compiler Design (4)](#compiler-design-4)
  - [Practice Questions (4)](#practice-questions-4)

<!-- TOC END -->

---

## Automata & Formal Languages (7)

### Previous Year Questions (7)

1. **Which one is an example of non-turing machine type of language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Python  
    খ) Java  
    গ) SQL  
    ঘ) C++

    answer: গ — SQL  
    explanation: স্ট্যান্ডার্ড `SQL` একটি declarative query language এবং এটি Turing-complete নয় (non-Turing machine type), যেখানে Python, Java ও C++ হলো Turing-complete সাধারণ প্রোগ্রামিং ভাষা।

2. **Complement of a regular set is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) CFG  
   (b) regular  
   (c) CSG  
   (d) None of these

   answer: b — regular  
   explanation: Regular languages are closed under complement — swap accepting and non-accepting states of the DFA and it still recognises a regular set.

3. **Number of steps required to get 'aab' from A→ aA|a|b—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: b — 3  
   explanation: The derivation is A ⇒ aA ⇒ aaA ⇒ aab, which is three steps.

4. **Which of the operation is eligible in Push Down Automate?** *[Combined Bank Officer (IT) 04.10.2024 compact it 16 (ET: BIBM)]*  
   (a) Delete  
   (b) Pushod  
   (c) Insert  
   (d) None of these

   answer: b — Pushod  
   explanation: A pushdown automaton works on a stack, so the legal operations are push and pop; the garbled option "Pushod" stands for push.

5. **Which of the following is the regular expression to represent all the binary strings with odd number of 1's?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
   a. 0*(10*1)*11  
   b. 0*(10*1)*10*  
   c. (0*10*1)*0*10*  
   d. (0*10*)*1(0*10*)*

   answer: c — (0*10*1)*0*10*  
   explanation: (c) is the only printed option that is exactly the odd-parity language: each (0*10*1) block supplies TWO 1s with zeros free to sit anywhere around them, and the final 0*10* supplies the ONE extra 1, giving 2k+1 ones. Some keys print (b) 0*(10*1)*10*, but that expression allows no zeros between consecutive 1-pairs and therefore REJECTS 1101, 10101, 11001 and 11010 — verified by exhaustive check over every binary string up to length 14. <!-- corrected: key was b -->

6. **Which of the following regular expressions represents the set of all the binary strings with an odd number of 1's?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. 0*+(10*1) *10*  
   b. (0*+(10*1) *)10*n  
   c. 0*+10*1*10*  
   d. (0*+10) *1*10*

   answer: a — 0*+(10*1) *10*  
   explanation: (a) is the intended key. Note that the string as typeset, 0*(10*1)*10*, is NOT the odd-parity language: (10*1)* allows no zeros BETWEEN consecutive pairs, so it rejects 1101, 10101, 11001 and 11010. It is a typographic rendering of (0+10*1)*10*, which is correct. Correct forms: (0+10*1)*10* = 0*(10*10*)*10* = (0*10*1)*0*10* = 0*1(0*10*1)*0*.

7. **Which one of the following regular expressions represents the set of all binary strings with an odd number of 1's?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*  
   a) ((0+1)*1(0+1)*1)*10*  
   b) (0*10*10*)*0*1  
   c) 1*+(1*01*0)*1*  
   d) None

   answer: d — None  
   explanation: Option (a) cannot produce 0100, (b) forces the string to end in 1 so it misses 10, and (c) includes 1* which allows an even number of 1s.

## Compiler Design (4)

### Practice Questions (4)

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
