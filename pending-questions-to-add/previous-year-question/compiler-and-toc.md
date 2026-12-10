<!-- TOC START -->
**Table of Contents** — 2 subtopics · 15 questions

MCQ **previous-year questions** for **Compiler & Theory of Computation**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Automata & Formal Languages (8)](#automata--formal-languages-8)
- [Compiler Design (7)](#compiler-design-7)

<!-- TOC END -->

---

## Automata & Formal Languages (8)

1. **Pushdown Automata (PDA) is equivalent in power to:** *[49th Special BCS nipu bhai mcq 688], [49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Regular expressions  
   (b) Context-free grammars  
   (c) Context-sensitive grammars  
   (d) Turing machines

   answer: b — Context-free grammars  
   explanation: PDA recognizes Context-Free Languages (CFL). Regular expressions are weaker than PDA. Turing machines are more powerful.

2. **Which one is true for a DFA?** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) DFA can have ε-transitions  
   (b) DFA accepts all context-free languages  
   (c) DFA accepts regular languages  
   (d) DFA can have multiple transitions for the same input from a state

   answer: c — DFA accepts regular languages  
   explanation: DFA (Deterministic Finite Automata) accepts regular languages. DFA cannot use empty string transitions and can be only one possible transition to a unique next state. DFA unable to accepts all context-free languages.

3. **Which of the following matches <variable> defined below in BNF?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 871]*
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

4. **The complement of a regular set is —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) CFG  
   (b) regular  
   (c) CSG  
   (d) None of these

   answer: b — regular  
   explanation: Regular languages are **closed under complement**. Build a DFA for the language and swap its final and non-final states; the new DFA accepts exactly the complement. So the complement of a regular set is also regular.

5. **How many derivation steps are required to get 'aab' from the grammar A → aA | a | b?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894]*  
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

6. **Which of the following operations is eligible in a Push Down Automaton?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 908]*  
   (a) Delete  
   (b) Push  
   (c) Insert  
   (d) None of these

   answer: b — Push  
   explanation: A Pushdown Automaton (PDA) is a finite automaton with a stack. Its stack operations are **push** (add a symbol on top) and **pop** (remove the top symbol). "Insert" and "delete" at arbitrary positions are not allowed on a stack, so Push is the eligible operation.

7. **Which of the following is the regular expression to represent all the binary strings with odd parity?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   (a) `0*(10*1)*1`  
   (b) `0*(10*1)*10*`  
   (c) `(0*10*1)*0*10*`  
   (d) `(0*10*)*1(0*10*)*`

   answer: c — `(0*10*1)*0*10*`  
   explanation: Odd parity means the string has an **odd number of 1s**.

   In (c), each `(0*10*1)` block contains exactly two 1s with any 0s before and between them, and the final `0*10*` contains exactly one more 1 with any 0s around it. So the total count of 1s is 2k + 1 (odd), and every placement of 0s is allowed. For example `1101` = `(11)` + `(01)`.

   - (a) cannot produce strings that end in 0, such as `10`.
   - (b) does not allow 0s between two pairs of 1s, so it misses `1101`.
   - (d) accepts strings with an even number of 1s, such as `11` = `(1)` + `1`.

8. **Which one of the following regular expressions represents the set of all binary strings with an even number of 0's?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   (a) ((0+1)*1(0+1)*1)*10*  
   (b) (0*10*10*)*0*1  
   (c) 1*+(1*01*0)*1*  
   (d) None

   answer: c — 1*+(1*01*0)*1*  
   explanation: The book marks (d), but option (c) is correct.

   - **(c)** Each block 1*01*0 contains exactly two 0's, and the trailing 1* adds only 1's, so (1*01*0)*1* gives every string with an even number of 0's (cut any such string after every second 0). The extra "1* +" adds nothing new. Example: 001 = block "00" then "1".
   - **(a)** Every string must contain a 1 (from the final 10*), so it cannot give "00"; it also gives "10", which has one 0.
   - **(b)** Every string ends in 1, so it cannot give "00"; it also gives "01", which has one 0.

## Compiler Design (7)

1. **Which of the following is responsible for managing processes, memory, and hardware resources?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Web browser  
   (b) Operating system  
   (c) Text editor  
   (d) Compiler only

   answer: b — Operating system  
   explanation: The operating system is the software that manages processes, allocates memory and controls the hardware, giving every other program a safe, shared way to use the machine.

2. **Which command is used for a single-line comment in Java?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) / Comment \\\*/  
   (b) // Comment  
   (c) \<!- Comment -->  
   (d) # Comment

   answer: b — // Comment  
   explanation: In Java, a single-line comment starts with double slash (//). The compiler ignores all text after // on that line. ## 49ᵗʰ Special BCS-2025 — Computer Science (971) — Total Marks: 100 (Only IT)

3. **In C, to retain the values of variables between function calls, we should use:** *[49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) auto  
   (b) extern  
   (c) static  
   (d) register

   answer: c — static  
   explanation: A static variable inside a function keeps its value between function calls. Static variables (declared with static inside a function or variable name) are initialized only once and keep their last value after the function exits. In C, they store in the Data Segment, not the Stack or Heap. Where data segment stores data parmenently and stack or heap store data temporarily. If you do not explicitly assign a starting value, the C compiler automatically initializes a static variable to 0. \*\*Example:\*\* ```c void count() { static int x = 0; x + +; printf("%d", x); } ``` If count() is called multiple times, x does not reset to 0. Other options: auto – default local variable extern – refers to global variable defined elsewhere register – suggests storing variable in CPU register | Storage Class | Stored In | Default Value | Access Scope | How Long It Lives (Lifetime) | |---|---|---|---|---| | auto | RAM Stack | Garbage(random) | Local to function | Destroyed when function ends | | extern | Data Segment | 0 | Global (All project files) | Lives until program terminates | | register | CPU Register | Garbage(random) | Local to function | Destroyed when function ends | | static | Data Segment | 0 | Local to function or current file | Lives until program terminates |

4. **What output will be generated by the compiler after lexical and syntax analysis, respectively?** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) Tokens and a parse tree  
   (b) A parse tree and tokens  
   (c) A syntax tree and intermediate codes  
   (d) Tokens and error messages

   answer: a — Tokens and a parse tree  
   explanation: Lexical Analysis: Converts the source code into tokens (keywords, identifiers, operators, numbers, etc.). Syntax Analysis: Uses those tokens to check grammar rules and builds a parse tree representing the structure of the program. Lexical Analysis → Token → Syntax Analysis → Parse Tree

5. **Which phase in the compiler design performs data type checking?** *[49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) Lexical analysis  
   (b) Syntax analysis  
   (c) Semantic analysis  
   (d) Code generation

   answer: c — Semantic analysis  
   explanation: Semantic Analysis: The compiler checks the code for semantic errors, ensuring that variables are declared before use, types are compatible, and other language specific rules are followed. \*\*Lexical Analysis:\*\* Breaks source code into tokens. Example: int a = 5; → tokens: int, a, =, 5. \*\*Syntax Analysis:\*\* Checks grammar structure of the program. \*\*Example:\*\* Ensures if (x \> 5) follows correct syntax. \*\*Semantic Analysis (Correct):\*\* Checks meaning and data types of variables. \*\*Example:\*\* Error if int a = "hello";. \*\*Code Generation:\*\* Converts program into machine/assembly code. \*\*Example:\*\* a = b + c → assembly instructions.

6. **Context switching occurs in:** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) Compiler  
   (b) Memory  
   (c) CPU  
   (d) I/O device

   answer: c — CPU  
   explanation: A context switch happens when the CPU switches from executing one process or thread to another. During this process, the CPU: 1. Saves the current process state (registers, program counter, etc.).

7. **Which of the following symbol table implementations is best suited if access time is to be minimum?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) Linear list  
   (b) Linked list  
   (c) Hash table  
   (d) Self-organizing list

   answer: c — Hash table  
   explanation: All of these structures can implement a compiler's symbol table, but they trade off insertion and lookup time differently.

   - A **hash table** gives O(1) average lookup time with a good hash function, no matter how many names are stored, so it gives the minimum access time.
   - Linear lists and linked lists need O(n) search; a self-organizing list only helps for frequently used names.
   - The hash table's worst case (all keys colliding) is O(n), but this is rare with a good hash function.
