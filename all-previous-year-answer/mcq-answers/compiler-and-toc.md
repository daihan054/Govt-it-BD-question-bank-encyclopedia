<!-- TOC START -->
**Table of Contents** — 2 subtopics · 16 questions

- [Automata & Formal Languages (13)](#automata--formal-languages-13)
- [Compiler Design (3)](#compiler-design-3)

<!-- TOC END -->

---

## Automata & Formal Languages (13)

1. **Which one is an example of non-turing machine type of language?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Python  
    খ) Java  
    গ) SQL  
    ঘ) C++

    answer: গ — SQL  
    explanation: স্ট্যান্ডার্ড `SQL` একটি declarative query language এবং এটি Turing-complete নয় (non-Turing machine type), যেখানে Python, Java ও C++ হলো Turing-complete সাধারণ প্রোগ্রামিং ভাষা।

2. **Which of the following matches <variable> defined below in BNF?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 871]*
   ```
   <number> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
   <letter> ::= A | B | C | D | E | F
   <letter-and-number> ::= <letter> | <number> | _
   <variable> ::= <letter> | <variable> <letter-and-number>
   ```

   (a) _B39  
   (b) 246  
   (c) 3E5  
   (d) F5_3

   answer: d — F5_3  
   explanation: Read the rules:

   - `<letter-and-number>` is one letter (A–F), one digit (0–9) or the underscore `_`.
   - `<variable>` is either a single `<letter>`, or an existing `<variable>` followed by one more `<letter-and-number>`.

   So a variable must **start with a letter (A–F)**, and after that it may contain letters, digits or `_`.

   - `_B39` starts with `_` → invalid.
   - `246` starts with a digit → invalid.
   - `3E5` starts with a digit → invalid.
   - `F5_3`: F (letter), then 5, `_`, 3 → **valid**.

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

5. **Complement of a regular set is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) CFG  
   (b) regular  
   (c) CSG  
   (d) None of these

   answer: b — regular  
   explanation: Regular languages are closed under complement — swap accepting and non-accepting states of the DFA and it still recognises a regular set.

6. **How many derivation steps are required to get 'aab' from the grammar A → aA | a | b?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: b — 3  
   explanation: Each use of a production rule is one step:

   - Step 1: A ⇒ aA (use A → aA)
   - Step 2: aA ⇒ aaA (use A → aA again)
   - Step 3: aaA ⇒ aab (use A → b)

   So 3 steps are needed to derive "aab".

7. **Which of the following operations is eligible in a Push Down Automaton?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 908]*  
   (a) Delete  
   (b) Push  
   (c) Insert  
   (d) None of these

   answer: b — Push  
   explanation: A Pushdown Automaton (PDA) is a finite automaton with a stack. Its stack operations are **push** (add a symbol on top) and **pop** (remove the top symbol). "Insert" and "delete" at arbitrary positions are not allowed on a stack, so Push is the eligible operation.

8. **Which of the following is the regular expression to represent all the binary strings with odd number of 1's?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   a. 0*(10*1)*11  
   b. 0*(10*1)*10*  
   c. (0*10*1)*0*10*  
   d. (0*10*)*1(0*10*)*

   answer: c — (0*10*1)*0*10*  
   explanation: (c) is the only printed option that is exactly the odd-parity language: each (0*10*1) block supplies TWO 1s with zeros free to sit anywhere around them, and the final 0*10* supplies the ONE extra 1, giving 2k+1 ones. Some keys print (b) 0*(10*1)*10*, but that expression allows no zeros between consecutive 1-pairs and therefore REJECTS 1101, 10101, 11001 and 11010 — verified by exhaustive check over every binary string up to length 14. <!-- corrected: key was b -->

9. **Which of the following regular expressions represents the set of all the binary strings with an odd number of 1's?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. 0*+(10*1) *10*  
   b. (0*+(10*1) *)10*n  
   c. 0*+10*1*10*  
   d. (0*+10) *1*10*

   answer: a — 0*+(10*1) *10*  
   explanation: (a) is the intended key. Note that the string as typeset, 0*(10*1)*10*, is NOT the odd-parity language: (10*1)* allows no zeros BETWEEN consecutive pairs, so it rejects 1101, 10101, 11001 and 11010. It is a typographic rendering of (0+10*1)*10*, which is correct. Correct forms: (0+10*1)*10* = 0*(10*10*)*10* = (0*10*1)*0*10* = 0*1(0*10*1)*0*.

10. **Which one of the following regular expressions represents the set of all binary strings with an odd number of 1's?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*  
   a) ((0+1)*1(0+1)*1)*10*  
   b) (0*10*10*)*0*1  
   c) 1*+(1*01*0)*1*  
   d) None

   answer: d — None  
   explanation: Option (a) cannot produce 0100, (b) forces the string to end in 1 so it misses 10, and (c) includes 1* which allows an even number of 1s.

11. **Which one of the following regular expressions represents the set of all binary strings with an even number of 0's?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   (a) ((0+1)*1(0+1)*1)*10*  
   (b) (0*10*10*)*0*1  
   (c) 1*+(1*01*0)*1*  
   (d) None

   answer: c — 1*+(1*01*0)*1*  
   explanation: The book marks (d), but option (c) is correct.

   - **(c)** Each block 1*01*0 contains exactly two 0's, and the trailing 1* adds only 1's, so (1*01*0)*1* gives every string with an even number of 0's (cut any such string after every second 0). The extra "1* +" adds nothing new. Example: 001 = block "00" then "1".
   - **(a)** Every string must contain a 1 (from the final 10*), so it cannot give "00"; it also gives "10", which has one 0.
   - **(b)** Every string ends in 1, so it cannot give "00"; it also gives "01", which has one 0.

12. **Pushdown Automata (PDA) is equivalent in power to:** *[49th Special BCS nipu bhai mcq 688], [49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Regular expressions  
   (b) Context-free grammars  
   (c) Context-sensitive grammars  
   (d) Turing machines

   answer: b — Context-free grammars  
   explanation: PDA recognizes Context-Free Languages (CFL). Regular expressions are weaker than PDA. Turing machines are more powerful.

13. **Which one is true for a DFA?** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) DFA can have ε-transitions  
   (b) DFA accepts all context-free languages  
   (c) DFA accepts regular languages  
   (d) DFA can have multiple transitions for the same input from a state

   answer: c — DFA accepts regular languages  
   explanation: DFA (Deterministic Finite Automata) accepts regular languages. DFA cannot use empty string transitions and can be only one possible transition to a unique next state. DFA unable to accepts all context-free languages.

## Compiler Design (3)

1. **What output will be generated by the compiler after lexical and syntax analysis, respectively?** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) Tokens and a parse tree  
   (b) A parse tree and tokens  
   (c) A syntax tree and intermediate codes  
   (d) Tokens and error messages

   answer: a — Tokens and a parse tree  
   explanation: Lexical Analysis: Converts the source code into tokens (keywords, identifiers, operators, numbers, etc.). Syntax Analysis: Uses those tokens to check grammar rules and builds a parse tree representing the structure of the program. Lexical Analysis → Token → Syntax Analysis → Parse Tree

2. **Which phase in the compiler design performs data type checking?** *[49th Special BCS (Computer Science) nipu bhai mcq 836], [nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) Lexical analysis  
   (b) Syntax analysis  
   (c) Semantic analysis  
   (d) Code generation

   answer: c — Semantic analysis  
   explanation: Semantic Analysis: The compiler checks the code for semantic errors, ensuring that variables are declared before use, types are compatible, and other language specific rules are followed. \*\*Lexical Analysis:\*\* Breaks source code into tokens. Example: int a = 5; → tokens: int, a, =, 5. \*\*Syntax Analysis:\*\* Checks grammar structure of the program. \*\*Example:\*\* Ensures if (x \> 5) follows correct syntax. \*\*Semantic Analysis (Correct):\*\* Checks meaning and data types of variables. \*\*Example:\*\* Error if int a = "hello";. \*\*Code Generation:\*\* Converts program into machine/assembly code. \*\*Example:\*\* a = b + c → assembly instructions.

3. **Which optimization technique is not used for eliminating redundant codes?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Dead code elimination  
   (b) Partial redundancy elimination  
   (c) Common subexpression elimination  
   (d) Constant folding

   answer: d — Constant folding  
   explanation: The primary optimization techniques used for eliminating redundant codes are Common Sub-expression Elimination (CSE), Dead Code Elimination, and Peephole Optimization. These techniques identify and remove repeated calculations, unused code, or redundant memory operations to improve program efficiency.
