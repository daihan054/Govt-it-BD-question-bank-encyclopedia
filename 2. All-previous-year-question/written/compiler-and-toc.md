<!-- TOC START -->
**Table of Contents** — 6 subtopics · 36 questions

- [Regular Expressions & Finite Automata (11)](#regular-expressions--finite-automata-11)
- [Compiler vs Interpreter (10)](#compiler-vs-interpreter-10)
- [Lexical Analysis & Compiler Phases (7)](#lexical-analysis--compiler-phases-7)
- [Grammar & Ambiguity (6)](#grammar--ambiguity-6)
- [Linker & Loader (1)](#linker--loader-1)
- [Compiler Design & Theory of Computation (1)](#compiler-design--theory-of-computation-1)

<!-- TOC END -->

---

## Regular Expressions & Finite Automata (11)

1. **Which one of the following regular expressions represents the language: The set of all binary strings having two consecutive 0's and two consecutive 1's? Explain why?** *[BITAC Assistant Programmer 27.10.2023 CMPCT 561 (ET: BUTEX)]*

2. **Which one of the following regular expressions represents the language: the set of all binary strings having two consecutive 0s and two consecutive 1s?** *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 448 (ET: BUET)]*
   a. (0+1)^*0011(0+1)^* + (0+1)^*1100(0+1)^*
   b. (0+1)^*(00(0+1)^*11 + 11(0+1)^*00)(0+1)^*
   c. (0+1)^*00(0+1)^* + (0+1)^*11(0+1)^*
   d. 00(0+1)^*11 + 11(0+1)^*00

3. **Design a DFA to accept floating-point numbers of the form +/- n or +/- n.m, where n and m are decimal integers (non-empty strings over the digits \{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}).** *[EGCB Assistant Engineer (CSE) 2022 CMPCT 717 (ET: BUET)]*

4. **Draw the state diagram of deterministic Finite Automata (DFA), which accepts set of all strings over \{0, 1\} which interpreted as binary number is divisible by 4.** *[RAKUB Programmer (PO) 12.10.2021 CMPCT 851 (ET: N/A)]*

5. **State diagram of DFA using binary strings having 0 with multiple of 3 on input \{0,1\}. Also showing regular expression.** *[6 Banks & Financial Institutions Assistant Programmer 2021 CMPCT 836-837 (ET: N/A)], [Janata Bank Assistant System Administrator 2021 CMPCT 938 (ET: N/A)]*

6. **Design a finite automaton for an elevator. The elevator can be at one of two floors: Ground or First. There is one button that controls the elevator, and it has two values: Up or Down. Also, there are two lights in the elevator that indicate the current floor: Red for Ground and Green for First.** *[SGFL Assistant General Engineer 2021 CMPCT 937 (ET: BUET)]*

7. **What are the components of finite automation model? Difference between DFA and NFA.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 CMPCT 1103-1104 (ET: AUST)]*

8. **Give regular expressions that generate, The language {w|w contains at least two a's, or exactly two b's}.** *[Janata Bank Assistant System Administrator 2021 (ET: N/A)]*

9. **Design a DFA for 4 digit decimal number first digit must be odd.** *[EGCB Assistant Engineer (ICT) 2022 (ET: BUET)]*

10. **Construct a DFA of the following language. (W⊂ (a, b)* | every a in W is followed by at least two b's}** *[Combined Bank Senior Officer (IT) 31.01.2022]*

11. **5. (b) Draw transition system for a*(ba*)*. (6 marks)** *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

## Compiler vs Interpreter (10)

1. **What are a compiler, an interpreter, and an assembler? Explain their functions and differences.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

2. **What are Compilers and Interpreters? Briefly describe their role and differences. Write some key points on the advantages and disadvantages of Open Source Software.** *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*

3. **b) Write down the difference between Interpreter and Compiler?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1036 (ET: BUET)], [BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 672 (ET: N/A)], [CAAB Assistant Programmer (AP) 2022 CMPCT 725 (ET: N/A)], [PGCB Sub-Assistant Engineer (CSE) 30.09.2021 CMPCT 865 (ET: BUET)], [Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)], [BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 678 (ET: N/A)]*

4. **(a) Difference between interpreter and compiler. Write down the phases of a compiler.** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 488 (ET: N/A)]*

5. **Define an Interpreted language.** *[Titas Gas Assistant Engineer (CSE) 2021 CMPCT 823 (ET: BUET)]*

6. **Difference between compiler and interpreter with example?** *[Bangladesh Competition Commission Programmer 2019 CMPCT 1059 (ET: DU)]*

7. **Compiler and Interpreter-এর মধ্যে পার্থক্য লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1080 (ET: N/A)], [15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

8. **Difference between Interpreter and Compiler.** *[Palli Sanchay Bank Assistant Database Administrator 2018 CMPCT 1169 (ET: N/A)]*

9. **1 (d) What is Just in Time (JIT) compiler? How does it support machine independent programming? 4** *[46th BCS Computer Science (971) (ET: BPSC)]*

10. **৫ (ক) অনুবাদক সফটওয়্যার কী? এর প্রকারভেদ আলোচনা করুন** *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## Lexical Analysis & Compiler Phases (7)

1. **(a) How does a compiler handle comments in source code?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 483 (ET: N/A)]*

2. **What is the total number of tokens that will be generated by the logical analyzer for the C statement given below? You can disigned the spaces:** *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 447 (ET: BUET)]*
   Power=bpdb*(nuclear+coal+hydro)

3. **Why we optimize algorithm when it runs in compile time?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 858 (ET: N/A)]*

4. **Explain Semantic Error in a context of Compiler.** *[SGFL Assistant General Engineer 2021 CMPCT 935 (ET: BUET)]*

5. **(খ) Parsing কী? Top-down parsing and bottom-up parsing সম্পর্কে লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1070 (ET: N/A)]*

6. **5 (d) Compare and Contrast among lexical analysis, syntax analysis and semantic analysis.4** *[46th BCS Computer Science (971) (ET: BPSC)]*

7. **6(a) What are the steps of operation of a compiler? Describe the tasks of each of the steps.** *[47th BCS Computer Science (971) (ET: BPSC)]*

## Grammar & Ambiguity (6)

1. Consider the grammar: E -> E + E | E * E | id. Show that the grammar is ambiguous for the string: id + id * id. [SO IT 25-07-2026]

2. **6.15 Consider the grammar: E \to E + E \mid E * E \mid id. Show that the grammar is ambiguous for the string: id + id * id.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

3. **Draw a derivation tree for the string “bab” from the CFG given by- S \to bSb \mid a \mid b** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 CMPCT 877-878 (ET: BUET)]*

4. **How CFG to represent a palindrome number?** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 858 (ET: N/A)]*

5. **Context free Grammar: (like as....)** *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 864 (ET: BUET)]*

6. **7.b. Write the language of the CFG:** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 (ET: BUET)]*

   S→aSa | bSb|a|b|Ɛ

## Linker & Loader (1)

1. **(b) What are the tasks of linker and loader? Describe briefly using examples.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 479 (ET: N/A)]*

## Compiler Design & Theory of Computation (1)

1. **Write difference between compiler and interpreter.** *[ICB Asset Management Company Ltd. Assistant Programmer 01.01.2024 BTBX 317 (ET: FBS, DU)]*
