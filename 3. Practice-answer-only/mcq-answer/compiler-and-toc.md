<!-- TOC START -->
**Table of Contents** — 2 subtopics · 90 questions

MCQ **practice questions** for **Compiler & Theory of Computation** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Compiler Design (74)](#compiler-design-74)
- [Automata & Formal Languages (16)](#automata--formal-languages-16)

<!-- TOC END -->

---

## Compiler Design (74)

1. **Abstract syntax tree is an input to which phase of compiler?** *[nipu bhai mcq 127]*  
   (a) Lexical Analysis  
   (b) Syntax Analysis  
   (c) Semantic Analysis  
   (d) Intermediate code generation

   answer: c — Semantic Analysis  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Semantic Analysis.** The syntax analyser (parser) builds the abstract syntax tree (AST), and the very next phase, semantic analysis, takes that tree as its input.

   An **abstract syntax tree** is a compact tree that shows the structure of a program. Each inner node is an operator or a statement, and its children are the parts it works on. It is "abstract" because it drops grammar details such as brackets and semicolons that a full parse tree keeps.

   The compiler works as a pipeline. Each phase eats the output of the phase before it:

   ![Phases of a compiler: source code goes through lexical analysis, syntax analysis, semantic analysis, intermediate code generation, code optimization and code generation, with the symbol table and error handler connected to every phase](images/compiler-and-toc-phases-of-compiler.webp)
   *Figure: Phases of a compiler. Source: GeeksforGeeks.*

   The semantic analyser walks over the AST and checks *meaning*: are the types compatible, is every variable declared before use, does a function get the right number of arguments. It then passes an *annotated* syntax tree on to intermediate code generation.

   **Why the other options are wrong:**
   - (a) Lexical analysis is the first phase. Its input is raw source characters, not a tree.
   - (b) Syntax analysis *produces* the tree. The tree is its output, not its input.
   - (d) Intermediate code generation works on the tree only after semantic analysis has checked and annotated it.

   **Remember for the exam:**

   | Phase | Input | Output |
   |---|---|---|
   | Lexical analysis | source characters | stream of tokens |
   | Syntax analysis | tokens | parse tree / syntax tree |
   | Semantic analysis | syntax tree (AST) | annotated syntax tree |
   | Intermediate code gen. | annotated tree | intermediate code (e.g. three-address code) |
   | Code optimization | intermediate code | better intermediate code |
   | Code generation | optimized code | target machine / assembly code |

   - The **symbol table** is shared by all phases.
   - Type checking is done in semantic analysis.

   </blockquote>
   </details>

2. **Which compiler phase converts source code into tokens?** *[nipu bhai mcq clouditorg exam]*  
   (a) Semantic analysis  
   (b) Code generation  
   (c) Lexical analysis  
   (d) Syntax analysis

   answer: c — Lexical analysis  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Lexical analysis.** The lexical analyser, also called the *scanner*, reads the source code character by character and groups the characters into tokens.

   A **token** is the smallest unit that has meaning in a language, such as a keyword (`while`), an identifier (`count`), a number (`10`), an operator (`+`) or a punctuation mark (`;`). The actual characters that make up one token are called a **lexeme**. The rule that describes which lexemes belong to a token is called a **pattern**, usually written as a regular expression.

   ![Lexical analyzer takes the source line while (i > 0) i = i - 2; and outputs the token stream while, (, i, >, 0, ), i, =, and so on, plus error messages](images/compiler-and-toc-lexical-analysis-tokens.jpg)
   *Figure: The lexical analyzer turns source text into a stream of tokens. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Semantic analysis checks meaning (types, declarations). It works on a tree, not on raw characters.
   - (b) Code generation is the last phase. It produces machine or assembly code.
   - (d) Syntax analysis takes tokens as *input* and builds a parse tree. It does not create tokens.

   **Remember for the exam:**
   - Lexical analysis is the **first** phase of a compiler.
   - Other names: **scanner**, **lexer**, tokenizer.
   - It removes white space and comments.
   - It enters identifiers into the **symbol table**.
   - Tools: **LEX / Flex** generate lexical analysers; **YACC / Bison** generate parsers.
   - Lexical analysers are built from **regular expressions** and recognised with a **finite automaton (DFA)**.

   </blockquote>
   </details>

3. **The output of the syntax analysis phase is:** *[nipu bhai mcq clouditorg exam]*  
   (a) Symbol table only  
   (b) Parse tree  
   (c) Machine code  
   (d) Token stream

   answer: b — Parse tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Parse tree.** The syntax analyser (parser) takes the token stream and arranges it into a parse tree (also called a syntax tree) that follows the grammar of the language.

   **Syntax analysis** is the second phase of a compiler. It checks whether the tokens appear in an order that the grammar allows. The grammar is usually a **context-free grammar (CFG)**, which is a set of rules like `expr -> expr + term`. If the order is legal, the parser builds a tree. The root is the start symbol, the inner nodes are grammar rules (non-terminals), and the leaves are the tokens. If the order is illegal, the parser reports a syntax error.

   For example, for `a = b + c * d`, the tree puts `*` lower than `+`, because multiplication must be done first.

   **Why the other options are wrong:**
   - (a) The symbol table is a shared data structure used by every phase. It is not the output of syntax analysis.
   - (c) Machine code is produced by the last phase, code generation.
   - (d) A token stream is the output of lexical analysis. It is the *input* of syntax analysis.

   **Remember for the exam:**
   - Lexical analysis -> tokens; syntax analysis -> parse tree; semantic analysis -> annotated tree.
   - **Parse tree** keeps every grammar detail. **Abstract syntax tree (AST)** is a cleaner, shorter version without extra symbols.
   - Parsers are of two kinds:
     - **Top-down**: recursive descent, LL(1).
     - **Bottom-up**: shift-reduce, LR(0), SLR, LALR, CLR.
   - YACC produces an **LALR** parser.

   </blockquote>
   </details>

4. **A missing semicolon in a C program is detected during:** *[nipu bhai mcq clouditorg exam]*  
   (a) Code optimization  
   (b) Syntax analysis  
   (c) Linking  
   (d) Lexical analysis

   answer: b — Syntax analysis  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Syntax analysis.** A missing semicolon breaks a grammar rule of C, and grammar errors are caught by the syntax analyser (parser).

   The **lexical analyser** only checks that each word is a valid token. Without the `;`, every remaining token is still a valid token, so the scanner finds nothing wrong. The **parser** then checks the order of tokens against the grammar. C's grammar says a statement like `x = 5` must end with `;`. When the parser sees the next token where a `;` was expected, it reports an error such as `expected ';' before ...`.

   ```c
   int x = 5      /* missing ; */
   printf("%d", x);
   ```

   **Why the other options are wrong:**
   - (a) Code optimization only improves code that is already correct. It never looks for grammar errors.
   - (c) Linking happens after compilation. It joins object files and libraries, and finds errors like "undefined reference".
   - (d) Lexical analysis only finds bad tokens, for example an illegal character like `@` or an unterminated string.

   **Remember for the exam — which phase finds which error:**

   | Error | Detected in |
   |---|---|
   | Illegal character, badly formed number, unclosed string | Lexical analysis |
   | Missing `;`, unbalanced brackets, wrong statement order | Syntax analysis |
   | Type mismatch, undeclared variable, wrong number of arguments | Semantic analysis |
   | Undefined function / missing library | Linking |
   | Division by zero, null pointer access | Run time |

   </blockquote>
   </details>

5. **How many tokens are contained in the following FORRTAN statement:** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   IF(NUMB EQ MAX) GOTO 500

   (a) 8  
   (b) 10  
   (c) 22  
   (d) 24

   answer: a — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 8.** The statement splits into 8 tokens: `IF`, `(`, `NUMB`, `.EQ.`, `MAX`, `)`, `GOTO`, `500`.

   A **token** is the smallest meaningful unit that the lexical analyser produces. It is *not* a single character. A whole word such as `NUMB` is one token, and so is a whole number such as `500`. Blank spaces only separate tokens; the scanner throws them away and they are never counted.

   In FORTRAN the comparison "equal to" is written `.EQ.` (the dots are part of the operator). The book printed it as `EQ` without the dots, but it is still one operator token.

   - Step 1: `IF` — keyword -> 1
   - Step 2: `(` — punctuation -> 2
   - Step 3: `NUMB` — identifier -> 3
   - Step 4: `.EQ.` — relational operator -> 4
   - Step 5: `MAX` — identifier -> 5
   - Step 6: `)` — punctuation -> 6
   - Step 7: `GOTO` — keyword -> 7
   - Step 8: `500` — statement label (constant) -> 8

   **Why the other options are wrong:**
   - (b) 10 would come from wrongly counting the two dots of `.EQ.` as separate tokens.
   - (c) 22 and (d) 24 are close to the number of *characters*, not tokens. Characters are grouped into tokens, so this count is far too high.

   **Remember for the exam — counting tokens:**
   - Keywords, identifiers, constants, operators, and each bracket / comma / semicolon are **one token each**.
   - A whole string literal like `"a = %d"` is **one** token.
   - White space and comments are **not** tokens.
   - Classic GATE item: `printf("i = %d, &i = %x", i, &i);` has **10** tokens.
   - In old FORTRAN, blanks were ignored even inside names, so `DO 10 I = 1.25` is an assignment to the variable `DO10I` — the scanner needs lookahead to tell it apart from a `DO` loop.

   </blockquote>
   </details>

6. **Lexical analysis is also known as:** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Parsing  
   (b) Scanning  
   (c) Syntax analysis  
   (d) Semantic analysis

   answer: b — Scanning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Scanning.** Lexical analysis is also called scanning, because the lexical analyser *scans* the source text from left to right, one character at a time, to cut it into tokens.

   The program that does this job is called a **scanner** or **lexer**. It is the first phase of the compiler. While scanning, it skips white space and comments, groups the remaining characters into **tokens** (keywords, identifiers, numbers, operators, punctuation), and hands them to the parser one by one, usually when the parser asks for the next token.

   **Why the other options are wrong:**
   - (a) Parsing is another name for **syntax analysis**, the second phase.
   - (c) Syntax analysis checks grammar and builds the parse tree. It is a different phase.
   - (d) Semantic analysis is the third phase. It checks meaning, such as type compatibility.

   **Remember for the exam — other names in a compiler:**

   | Phase | Also called |
   |---|---|
   | Lexical analysis | Scanning, lexing, tokenizing |
   | Syntax analysis | Parsing, hierarchical analysis |
   | Semantic analysis | Type checking (main job) |
   | Code generation | Synthesis (back end) |

   - The **front end** (analysis part) = lexical, syntax, semantic analysis and intermediate code generation.
   - The **back end** (synthesis part) = code optimization and code generation.
   - **LEX** builds scanners; **YACC** builds parsers.

   </blockquote>
   </details>

7. **The output of lexical analysis is:** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Intermediate code  
   (b) Tokens  
   (c) Syntax tree  
   (d) Machine code

   answer: b — Tokens  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Tokens.** The lexical analyser reads raw characters and outputs a sequence of tokens, which the parser then uses.

   A **token** is a pair: a *token name* (its category, such as `id`, `number`, `keyword`, `operator`) and an optional *attribute value* (for an identifier, a pointer to its entry in the symbol table). For `count = count + 1;` the scanner outputs: `id(count)`, `=`, `id(count)`, `+`, `number(1)`, `;`.

   **Why the other options are wrong:**
   - (a) Intermediate code (for example three-address code) is produced later, in the intermediate code generation phase.
   - (c) The syntax tree is the output of syntax analysis, not lexical analysis.
   - (d) Machine code is the output of the last phase, code generation.

   **Remember for the exam:**
   - **Token** = category (keyword, identifier, constant, operator, special symbol).
   - **Lexeme** = the actual characters, e.g. `count`.
   - **Pattern** = the rule (regular expression) that says which lexemes form a token, e.g. `letter (letter | digit)*` for identifiers.
   - Lexical analysis -> tokens -> syntax analysis -> parse tree -> semantic analysis -> annotated tree.
   - Regular expressions describe tokens; a **finite automaton** recognises them.

   </blockquote>
   </details>

8. **Which of the following is NOT a function of a lexical analyzer?** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Removing white spaces and comments  
   (b) Generating tokens  
   (c) Building parse tree  
   (d) Interfacing with symbol table

   answer: c — Building parse tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Building parse tree.** Building the parse tree is the job of the syntax analyser (parser), not the lexical analyser.

   The **lexical analyser** works only at the level of words. It does not understand how words combine into statements. Its jobs are:
   - read source characters and group them into **tokens**;
   - remove **white space** (blanks, tabs, newlines) and **comments**;
   - put identifiers into the **symbol table**, or look them up there;
   - keep track of line numbers so that error messages can point to the right line;
   - report lexical errors such as an illegal character.

   The **parser** takes those tokens, checks them against the grammar and builds the **parse tree**.

   **Why the other options are wrong (they ARE lexical jobs):**
   - (a) Removing white space and comments is done by the scanner, so the parser never sees them.
   - (b) Generating tokens is the main job of the scanner.
   - (d) The scanner interacts with the symbol table, entering new identifiers it finds.

   **Remember for the exam:**
   - Lexical analyser = **scanner**; it is the only phase that reads the source text directly.
   - It works together with the parser: the parser calls `getNextToken()` and the scanner returns one token.
   - Lexical errors: illegal character, unterminated string, too-long identifier.
   - The scanner is built from regular expressions (for example with **LEX**), and the parser from a context-free grammar (for example with **YACC**).

   </blockquote>
   </details>

9. **In analyzing the compilation of PL/I program, the term "Machine independent optimization" is associated with** *[nipu bhai mcq 610], [nipu bhai mcq 624], [nipu bhai mcq 611]*  
   (a) Recognition of basic syntactic construction through reductions.  
   (b) Recognition of basic elements and creation of uniform symbols.  
   (c) Creation of more optimal matrix  
   (d) Use of macro processor to produce more optimal assembly code

   answer: c — Creation of more optimal matrix  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Creation of more optimal matrix.** In the classic PL/I compiler model, machine-independent optimization takes the *matrix* (the compiler's intermediate code) and produces a better, smaller matrix.

   This question comes from the general model of a compiler in Donovan's *Systems Programming*, which uses a PL/I compiler as its example. In that model the intermediate code is stored in a table called the **matrix**. Each row of the matrix is one simple operation, like `+ A B` or `= T1 X`, much like three-address code.

   **Machine-independent optimization** improves this matrix without thinking about the target hardware. It removes repeated sub-expressions, folds constants (`2*3` becomes `6`) and moves unchanged statements out of loops. The output is a "more optimal matrix", which later turns into faster machine code.

   **Why the other options are wrong:**
   - (a) Recognising syntactic constructs through reductions is the **syntax analysis** phase.
   - (b) Recognising basic elements and creating uniform symbols is the **lexical analysis** phase.
   - (d) Using a macro processor to produce better assembly code is the **code generation** phase.

   **Remember for the exam — Donovan's PL/I compiler phases:**

   | Phase | Job |
   |---|---|
   | Lexical analysis | Recognise basic elements, create uniform symbols |
   | Syntax analysis | Recognise basic syntactic constructs through reductions |
   | Interpretation | Define exact meaning, create the matrix and tables |
   | Machine-independent optimization | Create a more optimal matrix |
   | Storage assignment | Assign storage to identifiers and literals |
   | Code generation | Use a macro processor to produce assembly code |
   | Assembly and output | Resolve symbolic addresses (labels), generate machine language |

   </blockquote>
   </details>

10. **In analyzing the compilation of PL/I program the description "resolving symbolic address (lables) and generating machine language" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Assembly and output  
   (b) Code generation  
   (c) Storage assignment  
   (d) Syntax analysis

   answer: a — Assembly and output  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Assembly and output.** In the classic PL/I compiler model, the last phase, *assembly and output*, replaces symbolic addresses (labels) with real addresses and writes out the machine language.

   This model comes from Donovan's *Systems Programming*. Before this final phase, the code generator has produced code in an assembly-like form. That code still uses **labels**, which are names for places in the program such as `LOOP1`. A label is only a symbolic address. The CPU cannot use names, so somebody must work out the actual address of each label and put it into the instructions.

   That is exactly what the **assembly and output** phase does. It resolves every label to a numeric address, translates each instruction into binary machine code, and writes the final object deck (the object program).

   **Why the other options are wrong:**
   - (b) Code generation turns the optimized matrix into assembly-like code using a macro processor. The labels are still symbolic after it.
   - (c) Storage assignment decides where each identifier and literal will be stored. It does not create machine language.
   - (d) Syntax analysis only checks the grammar and recognises constructs.

   **Remember for the exam — PL/I compiler phases, in order:**
   - Lexical analysis -> creation of uniform symbols.
   - Syntax analysis -> recognition of constructs through reductions.
   - Interpretation -> creation of the matrix.
   - Machine-independent optimization -> creation of a more optimal matrix.
   - Storage assignment -> memory for identifiers and literals.
   - Code generation -> macro processor produces assembly code.
   - Assembly and output -> resolve symbolic addresses (labels), generate machine language.

   </blockquote>
   </details>

11. **In analyzing the compilation of PL/I program the description "creation of more optimal matrix" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Assembly and output  
   (b) code generation  
   (c) Syntax analysis  
   (d) Machine independent optimization

   answer: d — Machine independent optimization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Machine independent optimization.** In the classic PL/I compiler model, the machine-independent optimization phase takes the matrix (the intermediate code) and creates a more optimal matrix.

   In Donovan's *Systems Programming*, a PL/I compiler stores its intermediate code in a table called the **matrix**. Each row holds one simple operation, like three-address code. The **machine-independent optimization** phase improves this matrix without caring about the target CPU. Typical improvements are:
   - **common sub-expression elimination** — compute `A*B` once instead of twice;
   - **constant folding** — replace `2*3` with `6` at compile time;
   - **moving loop-invariant code** — take statements that never change out of a loop.

   The result is a smaller, faster matrix — a "more optimal matrix".

   **Why the other options are wrong:**
   - (a) Assembly and output resolves labels and writes machine language. It comes at the very end.
   - (b) Code generation turns the matrix into assembly-like code with a macro processor.
   - (c) Syntax analysis recognises grammar constructs through reductions. It runs before any matrix exists, so it cannot optimize one.

   **Remember for the exam — phase -> description:**

   | Description | Phase |
   |---|---|
   | Recognition of basic elements, creation of uniform symbols | Lexical analysis |
   | Recognition of basic syntactic constructs through reductions | Syntax analysis |
   | Creation of matrix and tables | Interpretation |
   | Creation of more optimal matrix | Machine-independent optimization |
   | Use of macro processor to produce more optimal assembly code | Code generation |
   | Resolving symbolic addresses (labels), generating machine language | Assembly and output |

   </blockquote>
   </details>

12. **Resolution is externally defined symbols is performed by** *[nipu bhai mcq 611], [nipu bhai mcq 625]*  
   (a) Linker  
   (b) Loader  
   (c) Compiler  
   (d) Assembler

   answer: a — Linker  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Linker.** Resolving externally defined symbols — finding where a name used in one file is actually defined in another file or library — is the main job of the linker.

   When you compile a program made of several files, each file becomes a separate **object file**. If `main.c` calls `printf()` or a function `sum()` written in `math.c`, the compiler cannot know their addresses. It leaves an **external reference**, a note saying "this symbol is defined somewhere else".

   The **linker** collects all the object files and libraries. For every external reference it finds the one matching definition (this is **symbol resolution**). It then fixes all addresses so they fit the final layout (this is **relocation**), and produces one executable file. If no definition is found, it reports "undefined reference".

   **Why the other options are wrong:**
   - (b) The loader copies the finished executable into main memory and starts it. Symbol resolution is normally already done by then (except in special linking loaders).
   - (c) The compiler handles only one source file at a time, so it cannot see symbols defined in other files.
   - (d) The assembler converts assembly into object code and resolves symbols *inside* its own file, not external ones.

   **Remember for the exam:**

   | Tool | Main job |
   |---|---|
   | Preprocessor | Expands macros, `#include` |
   | Compiler | High-level code -> assembly / object code |
   | Assembler | Assembly -> machine (object) code |
   | Linker | Joins object files, resolves external symbols, relocation |
   | Loader | Places the program in memory, starts execution |

   - Static linking happens before running; dynamic linking (`.dll`, `.so`) happens at load time or run time.

   </blockquote>
   </details>

13. **A simple two-pass assembler does which of the following in the first pass?** *[nipu bhai mcq 611], [nipu bhai mcq 625]*  
   1. It allocates space for the literals.
   2. It computes the total length of the program.
   3. It builds the symbol table for the symbols and their values.
   4. It generates code for all the load and stores register instruction.

   (a) 1 only  
   (b) 1 and 2  
   (c) 1, 2 and 3  
   (d) 4 only

   answer: c — 1, 2 and 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1, 2 and 3.** In the first pass, a two-pass assembler only *collects information*: it gives space to literals, works out the length of the program and builds the symbol table. Code is generated in the second pass.

   An **assembler** converts assembly language into machine code. A program may use a label before it is defined (a **forward reference**), for example `JMP END` near the top while `END` is defined at the bottom. A two-pass assembler solves this by reading the program twice.

   ![Two-pass assembler: the assembly program goes through Pass 1, which produces intermediate code, then Pass 2 produces the target program; both passes use the symbol table](images/compiler-and-toc-two-pass-assembler-working.png)
   *Figure: Working of a two-pass assembler. Source: GeeksforGeeks.*

   **Pass 1** uses a **location counter (LC)**, a counter that holds the address of the current instruction:
   - every label is stored in the **symbol table** with its LC value (statement 3);
   - literals such as `='5'` are put in the **literal table** and given space, usually at `LTORG` or `END` (statement 1);
   - when `END` is reached, the final LC value gives the **total length of the program** (statement 2).

   **Pass 2** reads the program again, looks up every symbol and writes the actual machine code.

   **Why the other options are wrong:**
   - (a) and (b) leave out statement 3, but building the symbol table is the main purpose of pass 1.
   - (d) Statement 4 is wrong: generating code for load/store instructions needs the addresses of all symbols, which are known only after pass 1. So it happens in pass 2.

   **Remember for the exam:**
   - Pass 1: define symbols and literals, assign addresses, compute program length, handle some directives (`START`, `ORG`, `EQU`, `LTORG`).
   - Pass 2: generate object code, handle remaining directives, write the object program and assembly listing.
   - Tables used: **MOT** (machine opcode table), **POT** (pseudo-opcode table), **symbol table**, **literal table**.
   - A one-pass assembler handles forward references by **back-patching**.

   </blockquote>
   </details>

14. **A compiler is** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) A program that places programs into memory and prepares them for execution.  
   (b) A program that automates the translation of assembly language into machine language.  
   (c) Program that accepts a program written in a high level language and produces an object program.  
   (d) A program that appears to execute a source program as if it were machine language.

   answer: c — Program that accepts a program written in a high level language and produces an object program.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A program that accepts a program written in a high level language and produces an object program.** A compiler translates the whole high-level source program into an equivalent object (machine-level) program in one go.

   A **high-level language** is a language close to human language, such as C, Java or Pascal. The computer cannot run it directly. A **compiler** reads the entire source program, checks it for errors and translates it into an **object program**, which is code in machine language (or close to it). The object program can then be linked and run many times without compiling again.

   **Why the other options are wrong:**
   - (a) Placing programs into memory and preparing them for execution is the job of a **loader**.
   - (b) Translating assembly language into machine language is the job of an **assembler**.
   - (d) A program that runs the source program directly, statement by statement, as if it were machine language, is an **interpreter**.

   **Remember for the exam:**

   | Translator | Input | Output / work |
   |---|---|---|
   | Compiler | Whole high-level program | Object program (translated once) |
   | Interpreter | High-level program, one statement at a time | Executes directly, no object file |
   | Assembler | Assembly language | Machine code |
   | Loader | Executable file | Places it in memory and starts it |
   | Linker | Several object files | One executable |

   - Compiler errors are shown together after the whole program is scanned; an interpreter stops at the first error.
   - Compiled programs usually run faster than interpreted ones.

   </blockquote>
   </details>

15. **A programming language is to be designed to run on a machine that does not have a big memory. The language should** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Prefer a 2 pass compiler to a 1 pass compiler  
   (b) Prefer an interpreter to a compiler  
   (c) Not support recursion  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Each of the three choices helps a language run on a machine with very little memory.

   **Why each option saves memory:**
   - (a) **2-pass compiler over 1-pass compiler.** A *pass* is one complete reading of the source program. In a multi-pass compiler, the compiler's work is split into parts, and only the code for the current pass must be in memory at one time. A 1-pass compiler must hold all its phases in memory together. So splitting into passes lets a big compiler fit into a small memory.
   - (b) **Interpreter over compiler.** An *interpreter* reads and runs the program one statement at a time. It never needs to keep a full translated object program in memory. Early small computers (for example the 4 KB machines that ran Tiny BASIC) used interpreters for this reason.
   - (c) **No recursion.** *Recursion* means a function calls itself. Every call needs a new activation record on the run-time stack, so deep recursion can use a lot of memory. Without recursion, every variable can be given a fixed (static) address at compile time and no stack growth is needed. Early FORTRAN worked this way.

   Since all three choices reduce memory needs, "All of the above" is the answer.

   **Remember for the exam:**
   - **1-pass compiler**: faster to compile, but needs more memory at once.
   - **Multi-pass compiler**: slower, but needs less memory and allows better optimization.
   - **Interpreter**: little memory, slow execution, good for debugging.
   - **Static allocation** (no recursion, sizes known at compile time) — used by old FORTRAN.
   - **Stack allocation** is required to support recursion.
   - **Heap allocation** is used for dynamic data (`malloc`, `new`).

   </blockquote>
   </details>

16. **Pass 1** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Assign address to all statements in the program  
   (b) Save the values assigned to all labels for use in pass 2  
   (c) Perform some processing of assemble directives  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** In a two-pass assembler, pass 1 assigns addresses to all statements, saves the value of every label for pass 2, and does part of the processing of assembler directives.

   The main goal of **pass 1** is to *define symbols*. It uses a **location counter (LC)**, a counter that starts at the program's starting address and grows by the size of each instruction or data item.
   - (a) **Assign addresses to all statements** — each statement gets the current LC value.
   - (b) **Save the values of labels** — whenever a label is defined, its name and LC value are stored in the **symbol table** (SYMTAB) so that pass 2 can look them up.
   - (c) **Process some assembler directives** — directives are instructions to the assembler, not to the CPU. Those that change addresses, such as `START`, `ORG`, `RESW`, `RESB`, `EQU` and `LTORG`, must be handled in pass 1 so the LC stays correct.

   Because (a), (b) and (c) are all pass 1 jobs, "All of the above" is correct.

   **Remember for the exam:**

   | Pass 1 (define symbols) | Pass 2 (assemble and output) |
   |---|---|
   | Assign addresses using LC | Translate opcodes into machine code |
   | Build symbol table and literal table | Look up symbol addresses |
   | Process address-related directives | Generate data for `BYTE` / `WORD` / literals |
   | Find program length | Process remaining directives |
   | Write intermediate file | Write object program and assembly listing |

   - Forward references are the reason two passes are needed.

   </blockquote>
   </details>

17. **Pass 2** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Assemble instruction and generate data  
   (b) Perform processing of assembler directions not done during passi  
   (c) Write the object program and the assembly listing  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** In a two-pass assembler, pass 2 assembles the instructions and generates data, handles the directives that pass 1 left, and writes the object program and the assembly listing.

   After **pass 1**, every symbol already has an address in the **symbol table**. **Pass 2** reads the program (or the intermediate file) again and does the real translation:
   - (a) **Assemble instructions and generate data** — each mnemonic like `LDA` is turned into its numeric opcode using the opcode table, and each operand symbol is replaced by its address from the symbol table. Constants defined with `BYTE` or `WORD` are converted into their binary values.
   - (b) **Process directives not done in pass 1** — for example `BASE`, `USING` or `DROP`, which affect how addresses are encoded but not the LC.
   - (c) **Write the object program and assembly listing** — the object program goes to the loader; the listing is a printed report that shows source lines next to their machine code and addresses.

   All three are pass 2 jobs, so "All of the above" is correct.

   **Remember for the exam:**
   - **Pass 1 = define symbols**; **Pass 2 = assemble instructions and write output**.
   - Pass 2 needs the symbol table built in pass 1, so it can handle forward references.
   - Tables: **MOT/OPTAB** (machine opcodes), **POT** (pseudo-ops), **SYMTAB**, **LITTAB**.
   - Object program records (SIC): **H** (header), **T** (text), **M** (modification), **E** (end).
   - A one-pass assembler uses **back-patching** instead of a second pass.

   </blockquote>
   </details>

18. **The task of the lexical analysis phase is** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) To parse the source program into the basic elements or tokens of the language  
   (b) To build a literal table and an identifier table  
   (c) To build a uniform symbol table  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** In the general model of a compiler (Donovan's *Systems Programming*), the lexical phase cuts the source into tokens, builds the literal and identifier tables, and builds the uniform symbol table.

   The **lexical analysis** phase is the first phase. In this textbook model it does three linked jobs:
   - (a) **Parse the source into tokens** — it separates the program into its basic elements: keywords, identifiers, literals (constants) and operators.
   - (b) **Build the literal table and identifier table** — every constant it meets (like `3.14`) goes into the **literal table**, and every variable or label name goes into the **identifier table**, each only once.
   - (c) **Build the uniform symbol table** — this is the output token list. Each token is stored in one *uniform* format: which table it belongs to (terminal, identifier or literal) and its index in that table. Later phases read this table instead of the raw text.

   Since all three are lexical jobs, "All of the above" is correct.

   **Remember for the exam — databases in the general model of a compiler:**

   | Database | Created by / holds |
   |---|---|
   | Source code | The input program |
   | Terminal table | **Permanent** table of keywords, operators, punctuation |
   | Literal table | Constants, built by the lexical phase |
   | Identifier table | Variable and label names, built by the lexical phase |
   | Uniform symbol table | Token list, built by the lexical phase |
   | Reductions | Permanent table of syntax rules (syntax phase) |
   | Matrix | Intermediate code (interpretation phase) |
   | Code productions | Permanent table used by code generation |

   </blockquote>
   </details>

19. **Which is a permanent database in the general model of compiler?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Literal table  
   (b) Identifier table  
   (c) Terminal table  
   (d) Source code

   answer: c — Terminal table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Terminal table.** In the general model of a compiler, the terminal table is a *permanent* database: it is part of the compiler itself and has one entry for each terminal symbol of the language.

   A **terminal symbol** is a basic symbol of the language that the programmer types and the grammar cannot break down further, such as keywords (`IF`, `DO`), arithmetic operators (`+`, `*`) and punctuation (`(`, `;`). These symbols are the same for every program written in that language. So the **terminal table** is built once, when the compiler is written, and it never changes while compiling.

   The other tables are **temporary**. They are created fresh for each source program and thrown away after it is compiled.

   **Why the other options are wrong:**
   - (a) The literal table holds the constants of *this* program. It is built by the lexical phase each time, so it is not permanent.
   - (b) The identifier table holds the variable names of *this* program. It is also built each time.
   - (d) Source code is the input, which changes for every compilation.

   **Remember for the exam (Donovan's general model):**
   - **Permanent databases**: terminal table, reductions (syntax rules), code productions.
   - **Created during compilation**: uniform symbol table, identifier table, literal table, matrix, temporary storage, assembly code.
   - The lexical phase builds the uniform symbol table, identifier table and literal table.
   - The **matrix** is the intermediate form produced by the interpretation phase.

   </blockquote>
   </details>

20. **The output of lexical analyser is** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) A set of regular expressions  
   (b) Syntax tree  
   (c) Set of tokens  
   (d) Strings of characters

   answer: c — Set of tokens  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Set of tokens.** The lexical analyser reads the program's characters and outputs a sequence of tokens for the parser.

   A **token** is one meaningful unit of the language: a keyword, identifier, constant, operator or punctuation mark. For the line `sum = a + 10;` the lexical analyser produces the tokens `sum`, `=`, `a`, `+`, `10`, `;`. Spaces and comments are dropped. The parser (syntax analyser) then reads these tokens one by one.

   **Why the other options are wrong:**
   - (a) Regular expressions are used to *describe* tokens when the lexical analyser is designed. They are not its output.
   - (b) The syntax tree is the output of the next phase, syntax analysis.
   - (d) A string of characters is the *input* to the lexical analyser, not its output.

   **Remember for the exam:**
   - Input of lexical analysis = source characters; output = **tokens**.
   - Tokens are defined by **regular expressions** and recognised by a **finite automaton (DFA)**.
   - **Lexeme** = actual text (`sum`); **token** = its category (`identifier`); **pattern** = the rule.
   - Lexical analysis can't check brackets are balanced — that needs a context-free grammar, so the parser does it.
   - Tool: **LEX** takes regular expressions and produces a C lexical analyser (`lex.yy.c`).

   </blockquote>
   </details>

21. **A compiler which allows only the modified section of the source code to be recompiled is called as** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Incremental compiler  
   (b) Re-configurable compiler  
   (c) Dynamic compiler  
   (d) Subjective compiler

   answer: a — Incremental compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Incremental compiler.** An incremental compiler recompiles only the parts of the source code that were changed, and reuses the old compiled code for everything else.

   In a large program, a programmer often edits just one function and then compiles again. An ordinary compiler would translate the whole program from scratch, which wastes time. An **incremental compiler** keeps track of what each part depends on. When one part changes, it recompiles only that part (and anything that depends on it), then joins it with the unchanged compiled parts. This makes the edit-compile-test cycle much faster. Modern IDEs such as Eclipse use incremental compilation for Java.

   **Why the other options are wrong:**
   - (b) "Re-configurable compiler" is not a standard compiler type for this idea.
   - (c) A dynamic compiler (also called a JIT, just-in-time compiler) compiles code *while the program runs*. It is about timing, not about recompiling only changed parts.
   - (d) "Subjective compiler" is not a real compiler type.

   **Remember for the exam — types of compilers:**

   | Type | Key idea |
   |---|---|
   | Single-pass | Reads the source once |
   | Multi-pass | Reads the source several times |
   | Cross compiler | Runs on machine A, makes code for machine B |
   | Incremental | Recompiles only modified parts |
   | Just-in-time (JIT) | Compiles at run time (Java JVM, .NET CLR) |
   | Source-to-source (transpiler) | One high-level language to another |
   | Bootstrap / self-hosting | A compiler written in its own language |

   </blockquote>
   </details>

22. **Which of the following system software resides in main memory always?** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Text editor  
   (b) Assembler  
   (c) Linker  
   (d) All of these

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options. The right answer is the *Loader*.** Text editors, assemblers and linkers are loaded only when needed, so "All of these" is wrong. The original exam question (GATE 1998) had "Loader" as option (d), and the loader is the system software that stays in main memory.

   A **loader** is the part of the operating system that copies a program from disk into main memory and starts it. Every time *any* program is run — including the text editor, assembler or linker themselves — the loader is needed. That is why, in a resident operating system, the loader is kept **permanently in memory**. Some modern systems with virtual memory may page parts of it out, but for exams the loader is the standard answer.

   **Why the printed options are wrong:**
   - (a) A text editor is an ordinary program. It is loaded only while you are editing a file.
   - (b) An assembler is loaded only when assembly code must be translated.
   - (c) A linker is loaded only when object files must be joined into an executable.
   - (d) "All of these" is wrong because none of (a), (b) and (c) stays in memory all the time.

   **Remember for the exam:**
   - Always in memory: the **loader** and the **kernel** of the operating system (the resident monitor).
   - A **bootstrap loader** is stored in ROM and loads the operating system when the computer starts.
   - Loader jobs: **allocation** (find memory), **linking** (in a linking loader), **relocation** (fix addresses), **loading** (copy code into memory).
   - An **absolute loader** loads code at a fixed address; a **relocating loader** can load it anywhere.

   </blockquote>
   </details>

23. **Pick the machine independent phase(s) of the compiler** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Syntax analysis  
   (b) Lexical analysis  
   (c) Intermediate code generation  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Lexical analysis, syntax analysis and intermediate code generation do not depend on the target machine, so all three are machine-independent phases.

   A phase is **machine independent** when its work depends only on the source language, not on the CPU that will run the program. These phases form the **front end** of the compiler:
   - **Lexical analysis** splits the text into tokens using the source language's rules.
   - **Syntax analysis** checks the grammar of the source language.
   - **Intermediate code generation** produces a simple, CPU-neutral code such as three-address code (`t1 = b * c`). This is the whole point of intermediate code: the same front end can be reused for many machines.

   The **back end** — target code generation and machine-dependent optimization — must know the target CPU's registers and instruction set, so it is machine dependent.

   **Why the other options are not enough on their own:**
   - (a), (b) and (c) are each correct, but each lists only one of the machine-independent phases. Since all three are machine independent, (d) is the complete answer.

   **Remember for the exam:**

   | Machine independent (front end) | Machine dependent (back end) |
   |---|---|
   | Lexical analysis | Target code generation |
   | Syntax analysis | Machine-dependent optimization (register allocation, peephole) |
   | Semantic analysis | Instruction selection |
   | Intermediate code generation | |
   | Machine-independent optimization | |

   - Front end = **analysis** part; back end = **synthesis** part.
   - With an intermediate code, *m* languages and *n* machines need only *m* front ends + *n* back ends, not *m* × *n* compilers.

   </blockquote>
   </details>

24. **Which of the following is used for grouping of characters into tokens?** *[nipu bhai mcq 614], [nipu bhai mcq 626], [nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Parser  
   (b) Code optimization  
   (c) Code generator  
   (d) Scanner

   answer: d — Scanner  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Scanner.** The scanner, which is another name for the lexical analyser, groups the characters of the source program into tokens.

   The **scanner** reads the program from left to right, one character at a time. It joins characters that belong together: `c`, `o`, `u`, `n`, `t` become the identifier `count`; `1`, `0`, `0` become the number `100`; `<` and `=` become the operator `<=`. Each group is one **token**. It also throws away blanks and comments. The scanner usually uses the **longest match** rule (maximal munch): it keeps adding characters as long as they can still form a valid token.

   **Why the other options are wrong:**
   - (a) The parser receives tokens that are already grouped. It groups *tokens* into grammar structures (a parse tree), not characters into tokens.
   - (b) Code optimization improves the intermediate code. It never sees raw characters.
   - (c) The code generator produces machine code from the optimized intermediate code.

   **Remember for the exam:**
   - Scanner = lexical analyser = lexer = tokenizer.
   - Parser = syntax analyser.
   - Scanner groups **characters -> tokens**; parser groups **tokens -> parse tree**.
   - Scanner generator: **LEX / Flex**; parser generator: **YACC / Bison**.
   - The scanner may need one character of **lookahead**, e.g. to decide between `<` and `<=`.

   </blockquote>
   </details>

25. **An ideal compiler should** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Be small in size  
   (b) Produce object code that is smaller in size and executes faster  
   (c) Take less time for compiling  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** An ideal compiler is small, compiles quickly, and produces object code that is small and runs fast.

   Think about what users want from a compiler:
   - (a) **Small in size** — a small compiler needs less memory and disk space, so it can run even on modest machines.
   - (b) **Small and fast object code** — the *object code* is the machine code the compiler produces. Smaller code uses less memory; faster code makes the final program run quicker. This is the job of the **code optimization** phase.
   - (c) **Short compile time** — programmers compile again and again while developing, so a fast compiler saves a lot of time.

   All three are desirable, so "All of the above" is correct. In practice there is a **trade-off**: heavy optimization makes better object code but increases compile time. Real compilers let you choose, for example `gcc -O0` (fast compile) versus `gcc -O3` (fast program).

   **Remember for the exam — qualities of a good compiler:**
   - Produces **correct** code (the most important quality).
   - Gives clear **error messages** and recovers from errors to find more of them.
   - Produces efficient object code (small and fast).
   - Compiles quickly and uses little memory.
   - Is **portable** and easy to maintain.
   - Optimization must never change the meaning of the program.

   </blockquote>
   </details>

26. **Cross-compiler is a compiler** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) That generates object code for its host. machine  
   (b) Which is written in a language that is the same as the source language.  
   (c) Which is written in a language that is different from the source language.  
   (d) That runs on one machine and produces object code for another machine.

   answer: d — That runs on one machine and produces object code for another machine.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) That runs on one machine and produces object code for another machine.** A cross compiler runs on a *host* machine but generates code for a different *target* machine.

   Normally a compiler makes code for the same machine it runs on; this is called a **native compiler**. A **cross compiler** breaks that link. For example, you can run a compiler on a Windows laptop with an x86 CPU and produce a program for an ARM-based microcontroller or a phone. This is very useful when the target is too small or too limited to run a compiler itself.

   ![Cross compiler operation: the source code and cross compiler are on the host machine, and the output is a target-compatible binary that runs on a separate target machine](images/compiler-and-toc-cross-compiler-working.png)
   *Figure: Working of a cross compiler. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Generating code for its own host machine describes a **native** compiler.
   - (b) A compiler written in the same language it compiles is a **self-hosting** (bootstrapped) compiler.
   - (c) The language a compiler is written in has nothing to do with being "cross"; almost every compiler fits this description.

   **Remember for the exam:**
   - A compiler is described by three languages: **source**, **target**, and **implementation** language. This is drawn as a **T-diagram**.
   - **Native compiler**: host = target.
   - **Cross compiler**: host ≠ target; used for **embedded systems** and microcontrollers.
   - **Bootstrapping**: writing a compiler in the language it compiles, starting from a small version.
   - A **cross assembler** does the same job for assembly language.

   </blockquote>
   </details>

27. **The output of a lexical analyzer is** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) Machine code  
   (b) Intermediate code  
   (c) A stream of tokens  
   (d) A parse tree

   answer: c — A stream of tokens  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A stream of tokens.** The lexical analyser turns the source program's characters into a stream of tokens, which becomes the input of the syntax analyser.

   It is called a *stream* because the tokens are produced one after another, in the same order as they appear in the program. In most compilers the scanner does not produce all tokens at once; the parser asks for the next token each time it needs one. For `if (x > 5)` the stream is: `if`, `(`, `x`, `>`, `5`, `)`.

   **Why the other options are wrong:**
   - (a) Machine code is the output of the final phase, code generation.
   - (b) Intermediate code (like three-address code) is produced after semantic analysis.
   - (d) The parse tree is the output of syntax analysis, the second phase.

   **Remember for the exam:**
   - Lexical analysis: characters -> **tokens**.
   - Syntax analysis: tokens -> **parse tree**.
   - Semantic analysis: parse tree -> **annotated tree**.
   - Intermediate code generation -> **three-address code**.
   - Code optimization -> **better intermediate code**.
   - Code generation -> **target (machine / assembly) code**.
   - The token is usually passed as a pair `<token-name, attribute>`, e.g. `<id, 1>`, where `1` points to the symbol table entry.

   </blockquote>
   </details>

28. **Which of the following strings of PASCAL language (When compiled) can definitely be said to be tokens without looking at the next input character?** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) =  
   (b) Case  
   (c) End  
   (d) Both (b) and (c)

   answer: a — =  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) =.** In Pascal, no longer token starts with `=`, so once the scanner reads `=` it already knows the token is complete. For `case` and `end` it must look at the next character first.

   A lexical analyser follows the **longest match** rule: it keeps reading characters as long as they can still form a longer valid token. So, after reading some characters, it can only stop if *no* longer token could begin with them.

   - After reading `=`: Pascal has the tokens `=`, `<=`, `>=`, `<>` and `:=`, but **none of them starts with `=`** (Pascal has no `==` or `=>`). So `=` is surely a complete token. No lookahead is needed.
   - After reading `case`: the next character might be a letter or a digit, as in `cases` or `case1`, which are valid **identifiers**. Only when the next character is a blank or a symbol does the scanner know the token is the keyword `case`.
   - After reading `end`: the same problem — `ending` or `end2` are valid identifiers.

   **Why the other options are wrong:**
   - (b) `case` needs one character of lookahead, because it can be the start of an identifier.
   - (c) `end` needs lookahead for the same reason.
   - (d) Both (b) and (c) need lookahead, so this choice is wrong.

   **Remember for the exam:**
   - The GATE CSE 1995 version asks about `begin`, `program` and `<>`: the answer is **only `<>`**, for the same reason.
   - `<` needs lookahead (could be `<=` or `<>`); `:` needs lookahead (could be `:=`); `.` needs lookahead (could be `..`).
   - Keywords that look like identifiers always need lookahead.
   - The extra characters read and then pushed back are handled with an **input buffer** and a **lookahead pointer**.

   </blockquote>
   </details>

29. **For which of the following reasons, a compiler is preferable to an interpreter?** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) It can generate stand-alone programs that often take less time for execution.  
   (b) It is much helpful in the initial stages of program development.  
   (c) Debugging can be faster and easier.  
   (d) If one changes a statement, only that statement needs recompilation.

   answer: a — It can generate stand-alone programs that often take less time for execution.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It can generate stand-alone programs that often take less time for execution.** A compiler translates the program once into machine code, and that machine code then runs on its own, usually much faster than interpreted code.

   A **compiler** turns the whole source program into an executable file. After that, the program can run again and again without the compiler and without translating it again — this is what **stand-alone** means. Because the CPU runs machine code directly, and the compiler had time to optimize it, the program usually runs faster.

   An **interpreter** reads and runs the program one statement at a time. It must translate each statement every time it runs, even inside a loop, so execution is slower. But it is good for development, because it stops at the exact line with an error.

   **Why the other options are wrong:**
   - (b) Being helpful in the early stages of development is an advantage of an **interpreter**, which gives quick feedback.
   - (c) Faster and easier debugging is also an interpreter advantage, since it stops at the line with the error.
   - (d) Recompiling only the changed statement describes an interpreter (or an incremental compiler), not a normal compiler.

   **Remember for the exam:**

   | Compiler | Interpreter |
   |---|---|
   | Translates the whole program at once | Translates and runs one statement at a time |
   | Produces an object / executable file | No object file |
   | Faster execution | Slower execution |
   | Errors shown after the whole program is checked | Stops at the first error |
   | Uses more memory for object code | Uses less memory |
   | C, C++ | Python, BASIC (classic), Ruby |

   - Java uses both: the compiler makes bytecode, and the JVM interprets it or JIT-compiles it.

   </blockquote>
   </details>

30. **The cost of developing a compiler** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) Is proportional to the complexity of the source language.  
   (b) is proportional to the complexity of the architecture of the target machine.  
   (c) is proportional to the flexibility of the available instruction set.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** The cost of building a compiler grows with the complexity of the source language, the complexity of the target machine, and the flexibility of the target instruction set.

   A compiler sits between two things: the **source language** it reads and the **target machine** it writes code for. Both sides add work.
   - (a) **Complex source language** — more features (classes, generics, exceptions, overloading) mean a bigger grammar, more type rules and more semantic checks. That makes the front end bigger and more costly.
   - (b) **Complex target architecture** — many addressing modes, pipelines, special registers or memory rules make the code generator harder to write correctly.
   - (c) **Flexible instruction set** — when the same task can be done with many different instruction sequences, the code generator and optimizer must compare more choices to pick the best one. This is especially true for CISC machines.

   All three factors raise the cost, so "All of the above" is correct.

   **Remember for the exam:**
   - **Front end** cost depends on the source language; **back end** cost depends on the target machine.
   - Using an **intermediate code** lets one front end be shared by many back ends, reducing total cost.
   - **Compiler-construction tools** cut development cost:
     - **LEX / Flex** — scanner generator.
     - **YACC / Bison** — parser generator.
     - Syntax-directed translation engines and automatic code generators.
   - A **retargetable compiler** (e.g. GCC, LLVM) can produce code for many target machines by changing only the back end.

   </blockquote>
   </details>

31. **An optimizing compiler** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) Is optimized to occupy less space  
   (b) is optimized to take less time for execution  
   (c) Optimized the code  
   (d) None of the above

   answer: c — Optimized the code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Optimized the code.** An *optimizing compiler* is a compiler that improves (optimizes) the code it produces, while keeping the program's meaning exactly the same.

   *Code optimization* is a compiler phase that runs after intermediate code generation. It rewrites the code so that the final program is better in some way. "Better" can mean faster, smaller, or using less power. The compiler can aim at speed, at size, or at a balance of both, so the general and always-true description is simply that it optimizes the code.

   **Why the other options are wrong:**
   - (a) Less space is only one possible goal. Many optimizations (such as loop unrolling) make the code bigger to make it faster.
   - (b) Less execution time is also only one possible goal. A compiler set for size may give up some speed.
   - (d) Option (c) is correct, so "None of the above" is wrong.

   **Remember for the exam:**
   - Optimization must never change the output of the program.
   - Machine-independent optimizations: constant folding (`3*4` becomes `12`), common subexpression elimination, dead code elimination, loop-invariant code motion.
   - Machine-dependent optimizations: register allocation, peephole optimization, instruction scheduling.
   - Strength reduction replaces a costly operation with a cheaper one, for example `x*2` becomes `x+x` or `x<<1`.
   - In GCC, `-O1`, `-O2`, `-O3` optimize for speed and `-Os` optimizes for size.

   </blockquote>
   </details>

32. **In a compiler the module that checks every character of the source text is called** *[nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) The code generator  
   (b) The code optimizer  
   (c) The lexical analyzer  
   (d) The syntax analyzer

   answer: c — The lexical analyzer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The lexical analyzer.** The lexical analyzer is the first phase of the compiler, and it is the only phase that reads the source program character by character.

   The *lexical analyzer* (also called the *scanner*) reads the raw characters of the source file from left to right. It groups them into meaningful words called *tokens*, such as keywords, identifiers, numbers and operators. It also throws away spaces, tabs, newlines and comments. Every later phase works on tokens, not on single characters, so the scanner is the module that looks at every character of the source text.

   ![The lexical analyzer reads the source line while ( i > 0 ) i = i - 2; and outputs a stream of tokens, reporting error messages on the side](images/compiler-and-toc-lexical-analysis-tokens.jpg)
   *Figure: The lexical analyzer turns source characters into a token stream. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) The code generator is the last phase. It produces target (machine or assembly) code from intermediate code.
   - (b) The code optimizer improves intermediate code. It never sees the source characters.
   - (d) The syntax analyzer (parser) works on the tokens given by the scanner, not on characters.

   **Remember for the exam:**

   | Phase | Input | Output |
   |---|---|---|
   | Lexical analysis | characters | tokens |
   | Syntax analysis | tokens | parse tree |
   | Semantic analysis | parse tree | annotated tree (type checked) |
   | Intermediate code gen. | annotated tree | three-address code |
   | Code optimization | intermediate code | better intermediate code |
   | Code generation | intermediate code | target code |

   - The scanner also enters identifiers into the *symbol table*.
   - Tools: LEX / Flex generate scanners; YACC / Bison generate parsers.

   </blockquote>
   </details>

33. **Type checking is normally done during** *[nipu bhai mcq 619], [nipu bhai mcq 621], [nipu bhai mcq 630], [nipu bhai mcq 632]*  
   (a) Lexical analysis  
   (b) Syntax analysis  
   (c) Syntax directed translation  
   (d) Code optimization

   answer: c — Syntax directed translation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Syntax directed translation.** Type checking is a semantic check, and compilers usually perform it through *syntax directed translation* (SDT), by attaching type rules to the grammar productions.

   *Type checking* makes sure that every operation gets operands of the right type. For example, it catches adding a number to an array or calling a function with the wrong kind of argument. This check belongs to the *semantic analysis* phase. In practice, semantic analysis is written as syntax directed translation: each grammar rule carries an action (a *semantic rule*) that computes attributes such as `type`. For example, for `E -> E1 + E2` the rule can say "if both `E1.type` and `E2.type` are `int`, then `E.type = int`, otherwise report a type error". These actions run while the parse tree is built or walked, so type checking happens during SDT.

   ![Phases of a compiler: lexical, syntax and semantic analysis, intermediate code generation, code optimization and code generation, all connected to the symbol table and error handler](images/compiler-and-toc-phases-of-compiler.webp)
   *Figure: Phases of a compiler. Type checking lives in semantic analysis. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Lexical analysis only forms tokens. It knows nothing about types of expressions.
   - (b) Syntax analysis only checks the grammatical structure (for example, balanced brackets), not whether types match.
   - (d) Code optimization comes much later and assumes the program is already type-correct.

   **Remember for the exam:**
   - Static type checking happens at compile time (C, Java). Dynamic type checking happens at run time (Python).
   - *Coercion* = automatic (implicit) type conversion done by the compiler.
   - A *strongly typed* language guarantees that no type error happens at run time.
   - An SDT whose attributes are only synthesized is *S-attributed*; one that may also use inherited attributes from the left is *L-attributed*.

   </blockquote>
   </details>

34. **The parser which works from top to bottom by constructing a parse tree is:** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Bottom-up parser  
   (b) Top-down parser  
   (c) Shift-reduce parser  
   (d) Operator precedence parser

   answer: b — Top-down parser  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Top-down parser.** A top-down parser starts at the root of the parse tree (the start symbol) and grows the tree downward until the leaves match the input.

   A *parser* checks whether a string of tokens can be produced by the grammar, and it builds a *parse tree* to show how. A top-down parser begins with the start symbol at the root. At each step it picks a production and expands the leftmost non-terminal, which is why it follows a *leftmost derivation*. It stops when the leaves spell out the input string. Recursive descent parsers and LL(1) parsers are the common top-down parsers.

   **Why the other options are wrong:**
   - (a) A bottom-up parser works in the opposite direction: from the leaves (input tokens) up to the root.
   - (c) A shift-reduce parser is a kind of bottom-up parser. It reduces the input to the start symbol.
   - (d) An operator precedence parser is also a bottom-up (shift-reduce) parser for operator grammars.

   **Remember for the exam:**

   | Point | Top-down | Bottom-up |
   |---|---|---|
   | Builds tree | root to leaves | leaves to root |
   | Derivation | leftmost | rightmost in reverse |
   | Main step | expand (predict) | shift and reduce |
   | Examples | recursive descent, LL(1) | LR(0), SLR, LALR, CLR, operator precedence |
   | Grammar limits | no left recursion; left-factored for LL(1) | handles a larger class of grammars |

   </blockquote>
   </details>

35. **Which parsing technique uses a stack and reduces input to start symbol?** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Top-down parsing  
   (b) Recursive descent parsing  
   (c) Bottom-up parsing  
   (d) Predictive parsing

   answer: c — Bottom-up parsing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Bottom-up parsing.** Bottom-up parsing pushes input symbols onto a stack and keeps *reducing* them until only the start symbol is left.

   A *bottom-up parser* starts from the input tokens (the leaves of the parse tree) and builds upward to the root. It uses a stack and two main moves. *Shift* moves the next input token onto the stack. *Reduce* replaces a group of symbols on top of the stack that matches the right side of a production (this group is called a *handle*) with the left-side non-terminal. When the stack holds only the start symbol and the input is finished, the parser *accepts*. Because of these two moves, bottom-up parsing is also called *shift-reduce parsing*.

   ![Shift-reduce parsing table for grammar S -> S + S | S * S | id on input id + id + id, showing stack, input buffer and the shift or reduce action at each step](images/compiler-and-toc-shift-reduce-parsing-steps.png)
   *Figure: Stack, input and action at each step of a shift-reduce parse of id+id+id. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Top-down parsing expands the start symbol downward. It does not reduce the input to the start symbol.
   - (b) Recursive descent parsing is a top-down method made of recursive procedures.
   - (d) Predictive parsing (LL(1)) is a top-down method that uses a parsing table and lookahead.

   **Remember for the exam:**
   - Four actions of a shift-reduce parser: shift, reduce, accept, error.
   - Two possible conflicts: shift/reduce conflict and reduce/reduce conflict.
   - Bottom-up parsing traces a rightmost derivation in reverse.
   - Bottom-up parsers: operator precedence, LR(0), SLR(1), LALR(1), CLR(1).

   </blockquote>
   </details>

36. **Which is not true about syntax and semantic parts of a computer language** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Syntax is generally checked by the programmer.  
   (b) Semantics is the responsibility of the programmer.  
   (c) Semantics is checked mechanically by a computer.  
   (d) Both (b) and (c) above

   answer: a — Syntax is generally checked by the programmer.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Syntax is generally checked by the programmer.** This statement is false, because syntax is checked mechanically by the compiler (the parser), not by the programmer.

   *Syntax* is the set of rules about the form of a program: which words, symbols and orders are allowed. *Semantics* is the meaning of the program: what it actually does when it runs. Syntax rules are precise, so a computer checks them automatically. The parser reports errors such as a missing `;` or an unbalanced bracket. Meaning is different. A program can be perfectly legal and still compute the wrong thing (for example, using `+` where you meant `-`). A compiler checks only a small part of the meaning (such as type rules); whether the program does the right job is the programmer's responsibility.

   **Looking at each statement:**
   - (a) "Syntax is checked by the programmer": **false**. The compiler checks syntax.
   - (b) "Semantics is the responsibility of the programmer": **true**. Logic and meaning must be ensured by the programmer.
   - (c) "Semantics is checked mechanically by a computer": mostly **false**. Only static rules like types are checked; real meaning is not.
   - (d) "Both (b) and (c)": wrong, because (b) is a true statement.

   Option (c) is also largely untrue, so the intended original option was probably "Both (a) and (c)". Among the printed options, (a) is the clearly false one.

   **Remember for the exam:**

   | Error kind | Example | Caught by |
   |---|---|---|
   | Lexical | illegal character like `@` in C code | scanner |
   | Syntax | missing `;`, unbalanced `(` | parser |
   | Semantic | type mismatch, undeclared variable | semantic analyzer |
   | Logical | wrong formula, `<` instead of `<=` | only testing by the programmer |

   </blockquote>
   </details>

37. **Operator-precedence parsing method is a parsing method. Which of the following statement is false about it?** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   1. It is bottom-up parsing method.
   2. It must contains e-production.
   3. It doesn't contains two adjacent nonterminal symbols.

   (a) 1 only  
   (b) 2 only  
   (c) 3 only  
   (d) 1 and 3 only

   answer: b — 2 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2 only.** An operator precedence grammar must **not** contain any epsilon (empty) production, so statement 2 ("it must contain an e-production") is false.

   *Operator precedence parsing* is a simple bottom-up (shift-reduce) method used for expressions. It decides when to shift and when to reduce by comparing the precedence of two neighbouring terminals (operators), using the relations `<·` (yields precedence), `=·` (same precedence) and `·>` (takes precedence). It only works on an *operator grammar*, which has two rules:
   - No production has an empty right side (no epsilon-production).
   - No right side has two non-terminals next to each other, such as `E -> E A E` with `E A` adjacent.

   **Checking each statement:**
   - Statement 1, "It is a bottom-up parsing method": true. It is a shift-reduce parser.
   - Statement 2, "It must contain an e-production": false. Epsilon-productions are forbidden.
   - Statement 3, "It doesn't contain two adjacent non-terminals": true. This is a defining rule.

   So only statement 2 is false.

   **Why the other options are wrong:**
   - (a) Statement 1 is true.
   - (c) Statement 3 is true.
   - (d) Statements 1 and 3 are both true.

   **Remember for the exam:**
   - Operator precedence parsing can work even with some ambiguous grammars, such as `E -> E + E | E * E | id`, because the precedence table resolves the ambiguity.
   - The precedence relation table can be shrunk into *precedence functions* `f` and `g`.
   - It is the weakest bottom-up method; LR parsers handle many more grammars.
   - Handling unary minus is hard for it, because the same symbol `-` has two precedences.

   </blockquote>
   </details>

38. **If conversion from one type to another type is done automatically by the compiler then, it is called** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   (a) Implicit conversion  
   (b) Coercions  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** A type conversion that the compiler does automatically is called an *implicit conversion*, and another name for it is *coercion*.

   Sometimes an expression mixes two types, such as `int` and `float`. The compiler must convert one of them so that both operands have the same type. If the compiler inserts this conversion by itself, without the programmer writing anything, it is an implicit conversion, also called a coercion. If the programmer writes the conversion in the code, it is an *explicit conversion* (a *cast*).

   ```c
   int   i = 5;
   float f = i + 2.5;    /* i is coerced to float automatically: implicit */
   int   k = (int) 7.9;  /* the programmer asks for it: explicit cast, k = 7 */
   ```

   **Why the other options are wrong:**
   - (a) Implicit conversion is correct, but it is not the only correct name, so (a) alone is incomplete.
   - (b) Coercion is correct too, but it is also incomplete on its own.
   - (d) Since (a) and (b) are both right, "None of these" is wrong.

   **Remember for the exam:**
   - Implicit conversion = coercion = done by the compiler. Explicit conversion = cast = written by the programmer.
   - *Widening* (for example `int` to `double`) is safe and usually implicit. *Narrowing* (`double` to `int`) can lose data and usually needs a cast.
   - In C, in mixed arithmetic the smaller type is promoted to the larger one: `char`/`short` to `int`, then `int` to `long` to `float` to `double`.
   - Coercions are inserted by the type checker during semantic analysis.

   </blockquote>
   </details>

39. **Which of the following statements is true?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) SLR parser is more powerful than LALR.  
   (b) LALR parser is more powerful than Canonical LR parser.  
   (c) Canonical LR parser is more powerful than LALR parser.  
   (d) The parsers SLR, Canonical CR, and LALR have the same power.

   answer: c — Canonical LR parser is more powerful than LALR parser.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Canonical LR parser is more powerful than LALR parser.** Canonical LR (CLR or LR(1)) can parse every grammar that LALR can parse, plus some more, so it is the more powerful one.

   All LR parsers are bottom-up shift-reduce parsers driven by a table. They differ in how much *lookahead* information (knowledge of the next input symbol) they keep in each state:
   - **SLR(1)** builds LR(0) item sets and uses FOLLOW sets to decide reductions. This is coarse, so it often gets conflicts.
   - **CLR(1)** builds LR(1) items, each carrying its own exact lookahead symbol. This is the most precise, but it creates many states.
   - **LALR(1)** takes the CLR(1) states and merges states that have the same core (same items, different lookaheads). This makes the table as small as SLR's, but merging can create new reduce/reduce conflicts. So LALR is a little weaker than CLR.

   **Why the other options are wrong:**
   - (a) SLR is weaker than LALR, not stronger.
   - (b) LALR is weaker than (or equal to) CLR, never stronger.
   - (d) The three parsers do not have the same power. Some grammars are LALR but not SLR, and some are CLR but not LALR.

   **Remember for the exam:**

   | Parser | Power | Table size |
   |---|---|---|
   | LR(0) | weakest | small |
   | SLR(1) | more than LR(0) | same states as LR(0) |
   | LALR(1) | more than SLR | same number of states as SLR |
   | CLR(1) | most powerful | largest |

   - Power order: LR(0) < SLR(1) < LALR(1) < CLR(1).
   - YACC and Bison generate LALR(1) parsers.
   - Merging states in LALR can cause reduce/reduce conflicts, but never a new shift/reduce conflict.

   </blockquote>
   </details>

40. **Aparer with the valid prefix property is and ageous because** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) It detects error as soon as possible  
   (b) It detects errors as and when they occur  
   (c) It limits the amount of erroneous output next to the next phase.  
   (d) All of the above

   answer: c — It limits the amount of erroneous output next to the next phase.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) It limits the amount of erroneous output passed to the next phase.** A parser with the *valid prefix property* stops at the first bad token, so very little wrong output reaches the later phases of the compiler.

   A *prefix* is the beginning part of the input. A prefix is *valid* (or *viable*) if some correct program could start with it. A parser has the valid prefix property when it reports an error as soon as the input read so far can no longer be the start of any correct program. LL(1) and LR(1) parsers have this property. Because the parser never accepts a bad prefix, it does not pass broken parse trees or wrong intermediate code to semantic analysis and code generation. That is the advantage textbooks highlight: the amount of erroneous output sent to the next phase is kept small. It also means the error is reported very close to where it really is.

   **Why the other options are wrong:**
   - (a) Early detection is a side effect of the property, but the standard answer key marks the "limits erroneous output" option as the reason it is advantageous.
   - (b) "Detects errors as and when they occur" is vague. Any parser detects an error at some point, so this does not describe the special benefit.
   - (d) Because (b) is not a real advantage of this property, "All of the above" is not accepted.

   **Remember for the exam:**
   - *Viable prefix*: a prefix of a right-sentential form that can appear on the stack of a shift-reduce parser. The stack of an LR parser always holds a viable prefix.
   - LL(1) and LR(1) parsers detect a syntax error at the earliest possible token.
   - Error recovery strategies: panic mode, phrase level, error productions, global correction.
   - *Panic mode* skips input tokens until a synchronizing token such as `;` or `}`.

   </blockquote>
   </details>

41. **A shift-reduce parser carnes out the actions specified within braces immediately after reducing, with the corresponding rule of the grammar.** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   S → xxW{print "1"}
   S → print "2"]
   W → Sz[print "3"]
   What is the translation of "xxxxyzz"?

   (a) 11231  
   (b) 11233  
   (c) 23131  
   (d) 23321

   answer: c — 23131  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 23131.** A shift-reduce parser reduces the innermost part first, so the actions print in the order 2, 3, 1, 3, 1.

   The grammar (the second rule is printed badly; it should be `S -> y`) is:

   ```text
   S -> x x W   { print "1" }
   S -> y       { print "2" }
   W -> S z     { print "3" }
   ```

   A *shift-reduce parser* is bottom-up. It runs an action only when it *reduces* by that rule, and the deepest (innermost) rule is reduced first. Let us trace the input `x x x x y z z`.

   - Step 1: Shift `x`, `x`, `x`, `x`, `y`. Stack: `x x x x y`.
   - Step 2: `y` matches `S -> y`. Reduce, print **2**. Stack: `x x x x S`.
   - Step 3: Shift `z`. Stack: `x x x x S z`. Reduce by `W -> S z`, print **3**. Stack: `x x x x W`.
   - Step 4: Top is `x x W`. Reduce by `S -> x x W`, print **1**. Stack: `x x S`.
   - Step 5: Shift `z`. Stack: `x x S z`. Reduce by `W -> S z`, print **3**. Stack: `x x W`.
   - Step 6: Reduce by `S -> x x W`, print **1**. Stack: `S`. Input finished, accept.

   Output: `2 3 1 3 1` = **23131**.

   **Why the other options are wrong:**
   - (a) 11231 prints "1" first, but `S -> xxW` cannot be reduced until the inner `W` exists.
   - (b) 11233 has the same mistake and ends with "33", which does not match the nesting.
   - (d) 23321 would need both `W` reductions before any `S -> xxW`, which is impossible because the second `z` comes after the first `S -> xxW` reduction.

   **Remember for the exam:**
   - In a bottom-up translation, actions fire in the order of reductions, which is a rightmost derivation in reverse. The innermost rule prints first.
   - Actions written at the end of a production are called *postfix* SDT; they are perfect for bottom-up parsers.
   - This question is from GATE CS 1995.

   </blockquote>
   </details>

42. **Consider the following C fragment:** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   for (int x = 0; x<= n ;x++)
   Which type of error detected by the compiler or the above code?

   (a) Lexical error  
   (b) Syntactic error  
   (c) Semantic error  
   (d) Logical error

   answer: b — Syntactic error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Syntactic error.** The faults in this kind of `for` statement are faults in the grammar of the statement, so the parser (syntax analyzer) reports them, not the scanner.

   The book's version of this question had typos: `fro (int x = 0; x < = n; x++)`. Look at what each phase sees:
   - **Lexical analysis** turns characters into tokens. `fro` is a perfectly legal identifier, and `<` and `=` are legal tokens on their own. So there is **no lexical error**.
   - **Syntax analysis** checks how tokens are arranged. `fro(...)` looks like a function call, but a declaration `int x = 0` and semicolons are not allowed inside call arguments. Also `< =` (with a space) is two tokens, `<` then `=`, and an expression like `x < = n` breaks the grammar. Even the printed line alone is not a complete statement, because a `for` header needs a loop body after it. All of these are **syntax errors**.

   ```c
   fro (int x = 0; x < = n; x++)   /* parser error: bad call / bad expression */
   for (int x = 0; x <= n; x++) { /* correct form with a body */ }
   ```

   **Why the other options are wrong:**
   - (a) Lexical error: every character group forms a valid token, so the scanner is happy.
   - (c) Semantic error: semantic checks (types, declarations) run only after the statement parses, and it does not.
   - (d) Logical error: compilers do not detect logical errors at all; such a loop may simply run one extra time (`<=` instead of `<`), which only testing reveals.

   **Remember for the exam:**
   - Misspelled keyword (`fro`, `whlie`) = an identifier, so not a lexical error. A lexical error is an illegal character (`@`, `$` in C) or a badly formed token like an unterminated string.
   - In GATE 2005, `fro (I = 0, I < N, I++);` gives **no** compile error at all: it is a call to a function `fro` with three arguments.
   - Missing `;`, extra `)`, `< =` with a space: syntax errors.

   </blockquote>
   </details>

43. **Recursive decent parsing belongs to the class of** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Predictive parsing  
   (b) Top-down parsing  
   (d) None of the above

   answer: b — Top-down parsing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Top-down parsing.** A recursive descent parser builds the parse tree from the root (start symbol) down to the leaves, so it belongs to the class of top-down parsers.

   A *recursive descent parser* is written as a set of procedures, one for each non-terminal of the grammar. The procedure for `E`, for example, reads tokens and calls the procedures for the symbols on the right side of `E`'s production. Because these procedures call each other (and often themselves), the method is "recursive". It starts from the start symbol and expands downward, which is exactly top-down parsing. In its general form, it may try one production, fail, and go back to try another; this is called *backtracking*.

   ![Classification of parsers: top-down parsers split into recursive descent and LL(1); bottom-up parsers split into LR parsers (LR(0), SLR(1), LALR(1), CLR(1)) and operator precedence parser](images/compiler-and-toc-classification-of-parsers.jpg)
   *Figure: Classification of parsers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Predictive parsing is a special, backtracking-free *kind* of recursive descent, not the class that contains it. A general recursive descent parser may backtrack, so it is not always predictive.
   - (d) Since (b) is correct, "None of the above" is wrong.

   **Remember for the exam:**
   - Recursive descent with backtracking = brute force parser.
   - Recursive descent without backtracking = *predictive* parser; the table-driven, non-recursive version is the LL(1) parser.
   - Top-down parsers cannot handle *left recursion* (`A -> A a`): the procedure for `A` would call itself forever.
   - Predictive parsers also need a *left-factored* grammar, so one token of lookahead is enough to choose a production.

   </blockquote>
   </details>

44. **The bottom-up parsing method is also called** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Recursive descent parsing  
   (b) Shiftreduce parsing  
   (c) Predictive parsing  
   (d) None of the above

   answer: b — Shiftreduce parsing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Shift-reduce parsing.** Bottom-up parsing is also called shift-reduce parsing, because its only two working moves are to *shift* a token onto a stack and to *reduce* a handle on the stack.

   A bottom-up parser reads the input from left to right and builds the parse tree from the leaves up to the root. It keeps a stack. *Shift* pushes the next input token onto the stack. *Reduce* finds a *handle* on top of the stack (a substring that matches the right side of a production) and replaces it with the non-terminal on the left side. The parser repeats this until the stack holds only the start symbol, then it accepts. Every bottom-up parser, from operator precedence to CLR(1), works with these moves, so the whole family is named shift-reduce parsing.

   **Why the other options are wrong:**
   - (a) Recursive descent parsing is a top-down method.
   - (c) Predictive parsing (LL(1)) is a top-down method without backtracking.
   - (d) Since (b) is correct, "None of the above" is wrong.

   **Remember for the exam:**
   - Actions of a shift-reduce parser: shift, reduce, accept, error.
   - Conflicts: shift/reduce (cannot decide to shift or reduce) and reduce/reduce (two productions could be used).
   - Bottom-up parsing produces a rightmost derivation in reverse.
   - Finding and replacing handles step by step is called *handle pruning*.
   - LR = Left-to-right scan, Rightmost derivation in reverse.

   </blockquote>
   </details>

45. **The top-down parsing method is also called** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Recursive descent parsing  
   (b) Shift reduce parsing  
   (c) Operator precedence parsing  
   (d) None of the above

   answer: a — Recursive descent parsing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Recursive descent parsing.** The best-known way to do top-down parsing is recursive descent, so textbooks and exam keys treat it as the other name for top-down parsing.

   *Top-down parsing* starts with the start symbol and expands it step by step, following a leftmost derivation, until the input string appears. The classic way to code this is *recursive descent*: write one procedure for every non-terminal. Each procedure looks at the next tokens and calls the procedures for the symbols on the right side of a production. The procedures "descend" from the root of the parse tree to the leaves, and they call each other recursively. Strictly speaking, recursive descent is one form of top-down parsing (LL(1) table-driven parsing is another), but in MCQs "top-down" and "recursive descent" are paired.

   **Why the other options are wrong:**
   - (b) Shift-reduce parsing is the other name for **bottom-up** parsing.
   - (c) Operator precedence parsing is a bottom-up (shift-reduce) method for operator grammars.
   - (d) Since (a) is the standard answer, "None of the above" is wrong.

   **Remember for the exam:**

   | Name pair | Meaning |
   |---|---|
   | Top-down = recursive descent | expand from root, leftmost derivation |
   | Bottom-up = shift-reduce | reduce to root, rightmost derivation in reverse |
   | Predictive parser = LL(1) | top-down, no backtracking |
   | LR parser | bottom-up, most powerful practical method |

   - LL(1): first L = scan Left to right, second L = Leftmost derivation, (1) = one lookahead token.
   - Top-down parsers need the grammar free of left recursion.

   </blockquote>
   </details>

46. **The parsing technique that avoids backtracking is** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Top-down parsing  
   (c) Predictive parsing  
   (d) Recursive-descent parsing

   answer: c — Predictive parsing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Predictive parsing.** A predictive parser looks at the next input token and *predicts* exactly which production to use, so it never has to undo a choice. That is, it avoids backtracking.

   *Backtracking* means the parser tries one production, finds it does not match the input, goes back, and tries another production. This wastes time and can even take exponential time. A *predictive parser* removes the guessing. It uses one token of *lookahead* (the next input symbol) and the FIRST and FOLLOW sets of the grammar to fill a parsing table. For each pair (non-terminal, next token) the table gives at most one production. The table-driven form is the LL(1) parser. For this to work, the grammar must have no left recursion and must be left-factored.

   **Why the other options are wrong:**
   - (a) Top-down parsing is the general class. Its brute-force form *does* use backtracking, so top-down parsing as a whole does not avoid it.
   - (d) Recursive-descent parsing, in its general form, may backtrack. Only its special form (predictive recursive descent) avoids it.

   **Remember for the exam:**
   - Predictive parser = recursive descent **without** backtracking. Its non-recursive, table-driven version = LL(1) parser.
   - LL(1) table entries come from FIRST and FOLLOW sets. If any cell gets two productions, the grammar is not LL(1).
   - Before LL(1): remove left recursion (`A -> A a | b` becomes `A -> b A'`, `A' -> a A' | e`) and left-factor common prefixes.
   - An ambiguous grammar can never be LL(1).

   </blockquote>
   </details>

47. **A ________ is a string of characters which form a syntactic unit.** *[nipu bhai mcq 633]*  
   (a) Lexeme  
   (b) Lex  
   (c) Lexeme & Lex  
   (d) None of the mentioned

   answer: a — Lexeme  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Lexeme.** A *lexeme* is the actual sequence of characters in the source program that forms one syntactic unit, such as `count`, `=`, or `3.14`.

   When the lexical analyzer (scanner) reads source code, it cuts the character stream into pieces. Each piece is a lexeme. The scanner then classifies each lexeme into a *token*, which is the category or name of that kind of unit (identifier, number, operator, keyword). The rule that says which strings belong to a token is the *pattern*, usually written as a regular expression. For example, in `sum = sum + 10;` the lexemes are `sum`, `=`, `sum`, `+`, `10` and `;`. The lexeme `sum` belongs to the token `id`, and `10` belongs to the token `num`.

   **Why the other options are wrong:**
   - (b) *Lex* is a software tool that generates lexical analyzers from regular-expression rules. It is not a piece of source text.
   - (c) Lex is wrong, so "Lexeme & Lex" is also wrong.
   - (d) Since (a) is correct, "None of the mentioned" is wrong.

   **Remember for the exam:**

   | Term | Meaning | Example |
   |---|---|---|
   | Lexeme | actual text in the source | `count`, `10`, `<=` |
   | Token | category the lexeme belongs to | `id`, `num`, `relop` |
   | Pattern | rule describing the token's lexemes | `letter (letter \| digit)*` |

   - Comments and white space are lexemes that the scanner discards; they produce no token.
   - Counting tokens: `printf("%d", x);` has 7 tokens: `printf`, `(`, `"%d"`, `,`, `x`, `)`, `;`.

   </blockquote>
   </details>

48. **Which parsing method constructs the parse tree from the root towards the leaves?** *[nipu bhai mcq 634]*  
   (a) Bottom-up parsing  
   (b) Top-down parsing  
   (c) Shift-reduce parsing  
   (d) Operator-precedence parsing

   answer: b — Top-down parsing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Top-down parsing.** Top-down parsing starts at the root of the parse tree (the start symbol) and works down towards the leaves (the input tokens).

   A *parse tree* shows how a string is derived from a grammar. Its root is the start symbol, its inner nodes are non-terminals, and its leaves are terminals (tokens). A top-down parser creates the root first. Then it repeatedly expands the leftmost non-terminal by choosing a production, adding children below it. It continues until the leaves match the input from left to right. This follows a *leftmost derivation*. Recursive descent and LL(1) parsers work this way.

   **Why the other options are wrong:**
   - (a) Bottom-up parsing builds the tree from the leaves towards the root, the opposite direction.
   - (c) Shift-reduce parsing is the same as bottom-up parsing: it reduces leaves upward.
   - (d) Operator-precedence parsing is a bottom-up, shift-reduce method.

   **Remember for the exam:**
   - Top-down: root to leaves, leftmost derivation, *expand* (predict) step.
   - Bottom-up: leaves to root, rightmost derivation in reverse, *reduce* step.
   - Top-down problems: left recursion (infinite loop) and common prefixes (need left factoring), and possible backtracking.
   - Bottom-up parsers (LR family) accept a larger class of grammars than top-down LL parsers.

   </blockquote>
   </details>

49. **A computer program that converts an entire program into machine language is called a/an** *[nipu bhai mcq 716]*  
   (a) inte[unclear]eter  
   (b) simulator  
   (c) compiler  
   (d) commander

   answer: c — compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) compiler.** A *compiler* translates the **entire** high-level program into machine language (object code) in one go, before the program runs.

   A *translator* is a program that changes code from one language into another. A compiler reads the whole source program, checks it through all its phases (lexical, syntax and semantic analysis, optimization, code generation), and then writes a complete machine-code version. It reports all the errors it finds after reading the whole program. Once compiled, the machine code can run many times without the compiler.

   **Why the other options are wrong:**
   - (a) An *interpreter* translates and runs the program one statement at a time. It never produces a full machine-code file.
   - (b) A *simulator* imitates the behaviour of another machine or system; it is not a language translator.
   - (d) "Commander" is not a type of language translator.

   **Remember for the exam:**

   | Translator | Translates | Speed of running | Error report |
   |---|---|---|---|
   | Compiler | whole program at once | fast | all errors after full scan |
   | Interpreter | line by line | slower | stops at first error |
   | Assembler | assembly language to machine code | - | - |

   - Compiled languages: C, C++. Interpreted: Python, JavaScript (traditionally). Java uses both: compiled to bytecode, then the JVM interprets or JIT-compiles it.
   - Other system programs: *linker* joins object files; *loader* puts the program into memory for running.

   </blockquote>
   </details>

50. **A computer program that translates one program instructions at a time into machine language is called a/an** *[nipu bhai mcq 717]*  
   (a) interpreter  
   (b) CPU  
   (c) compiler  
   (d) simulator

   answer: a — interpreter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) interpreter.** An *interpreter* translates one statement (instruction) at a time into machine actions and runs it immediately, before moving to the next statement.

   An interpreter does not create a complete machine-code file. It reads a line, translates it, executes it, then reads the next line. If it meets an error, it stops at that line and reports it. This makes interpreters good for learning and debugging, because you see the result of each statement at once. The cost is speed: every time the program runs, each line must be translated again.

   **Why the other options are wrong:**
   - (b) The *CPU* executes machine instructions; it does not translate a program written in another language.
   - (c) A *compiler* translates the whole program at once, not one instruction at a time.
   - (d) A *simulator* imitates another system; it is not a language translator.

   **Remember for the exam:**

   | Point | Compiler | Interpreter |
   |---|---|---|
   | Unit translated | whole program | one statement at a time |
   | Object code file | yes | no |
   | Execution speed | faster | slower |
   | Error reporting | all errors together after compiling | stops at the first error |
   | Memory | more (object code stored) | less |
   | Examples | C, C++ | Python, BASIC, JavaScript (traditionally) |

   </blockquote>
   </details>

51. **C programs are converted into machine language with the help of ______.** *[nipu bhai mcq 719]*  
   (a) An Editor  
   (b) A compiler  
   (c) An operating system  
   (d) None of the above

   answer: b — A compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A compiler.** A C program is high-level source code, and a *compiler* is the program that translates it into machine language.

   When you build a C program, several system programs take part. The *preprocessor* handles lines starting with `#` (such as `#include` and `#define`). The *compiler* translates the C code into assembly code. The *assembler* turns assembly into machine-code *object files* (`.o` / `.obj`). The *linker* joins object files and library code into one executable. In everyday language, all of this is called "compiling", and the compiler is the tool that performs the main translation from C to machine language.

   ![Stages of building a C program: source file to preprocessor (.i file), compiler (.s assembly file), assembler (.o object file) and linker (executable)](images/c-programming-compilation-process-stages.png)
   *Figure: Stages from C source code to an executable. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) An *editor* is used only to type and save the source code. It does not translate anything.
   - (c) The *operating system* manages hardware and runs programs, but it does not translate C into machine code.
   - (d) Since (b) is correct, "None of the above" is wrong.

   **Remember for the exam:**
   - File extensions in GCC: `.c` (source), `.i` (preprocessed), `.s` (assembly), `.o` (object), `a.out` or `.exe` (executable).
   - `gcc -E` stops after preprocessing, `gcc -S` after compiling, `gcc -c` after assembling.
   - The *loader* (part of the OS) loads the executable into memory to run it.

   </blockquote>
   </details>

52. **A lexical analyzer uses which of the following techniques to recognize tokens?** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Context-free grammar  
   (b) Deterministic finite automata (DFA)  
   (c) Pushdown automata  
   (d) Context-sensitive grammar

   answer: b — Deterministic finite automata (DFA)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Deterministic finite automata (DFA).** Tokens are described by regular expressions, and a lexical analyzer recognizes them by running a DFA built from those regular expressions.

   The patterns of tokens are simple. For example, an identifier is "a letter followed by letters or digits", which is the regular expression `letter (letter | digit)*`. Such patterns form *regular languages*. Every regular language can be recognized by a *finite automaton*, a machine with a fixed number of states and no extra memory. Scanner generators like Lex convert the regular expressions into an NFA, then into a DFA. A *DFA* (deterministic finite automaton) has exactly one next state for each input character, so the scanner can read each character once and decide quickly. Each accepting state of the DFA marks one kind of token.

   **Why the other options are wrong:**
   - (a) Context-free grammars describe the structure of statements and expressions. They are used by the parser (syntax analysis), not the scanner.
   - (c) Pushdown automata recognize context-free languages. They are the model behind the parser.
   - (d) Context-sensitive grammars are more powerful than needed and are not used for scanning.

   **Remember for the exam:**

   | Compiler phase | Formal tool | Machine |
   |---|---|---|
   | Lexical analysis | regular expressions / regular grammar | finite automaton (DFA) |
   | Syntax analysis | context-free grammar | pushdown automaton |
   | Semantic analysis | attribute grammar / SDT | - |

   - Conversion path used by Lex: regular expression -> NFA (Thompson's construction) -> DFA (subset construction) -> minimized DFA.
   - The scanner follows the *longest match* rule: `<=` is read as one token, not `<` and `=`.

   </blockquote>
   </details>

53. **Consider the left-recursive grammar:** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   S → Aa | b
   A → Ac | bd
   When the left recursion is removed, the grammar will become equivalent to the grammar.

   (a) S → BA′, A → c | da  
   (b) S → Aa | b, A → ad | bd | CA  
   (c) S → Aa | b, A → Ac | Aad | bd  
   (d) S → Aa | b, A → bdA′, A → cA′ | e

   answer: d — S → Aa | b, A → bdA′, A → cA′ | e  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) S -> Aa | b, A -> bdA', A' -> cA' | e.** Removing the left recursion from `A -> Ac | bd` gives `A -> bdA'` and `A' -> cA' | e`, while the `S` rules stay the same. (In the printed option, the second `A` should be `A'`, and `e` means epsilon, the empty string.)

   A production is *left recursive* when a non-terminal appears as the first symbol of its own right side, like `A -> Ac`. A top-down parser would call `A` again and again without reading any input, so it loops forever. The standard fix rewrites

   ```text
   A -> A alpha | beta
   ```

   as

   ```text
   A  -> beta A'
   A' -> alpha A' | e
   ```

   Here `alpha = c` and `beta = bd`. So:

   ```text
   S  -> A a | b        (no left recursion, unchanged)
   A  -> b d A'
   A' -> c A' | e
   ```

   Both grammars generate `A = bd c c ... c` (bd followed by zero or more c's), so the language is the same.

   **Why the other options are wrong:**
   - (a) Changes the language: `S -> BA'` uses an undefined `B`, and `A -> c | da` is unrelated to the original rules.
   - (b) Adds new strings (`ad`, `CA`) that the original grammar never generates.
   - (c) Still contains `A -> Ac`, so the left recursion is not removed (and `Aad` adds new strings).

   **Remember for the exam:**
   - Left recursion: problem for top-down (LL) parsers; LR parsers handle it fine.
   - Left recursion removal adds a new non-terminal and an epsilon production.
   - Left factoring is a different step: it pulls out common *prefixes*, e.g. `A -> ab | ac` becomes `A -> aA'`, `A' -> b | c`.

   </blockquote>
   </details>

54. **Left factoring is the process of factoring out the common** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Prefixed of alternates.  
   (b) Suffixes of alternates  
   (c) Predictive parsing  
   (d) None of the above

   answer: a — Prefixed of alternates.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Prefixes of alternates.** Left factoring takes the common *beginning part* (prefix) shared by two or more alternatives of a production and writes it only once. ("Prefixed" in the option is a misprint of "Prefixes".)

   *Alternates* are the different right sides of the same non-terminal, separated by `|`. If two alternates start the same way, a predictive (top-down) parser cannot decide which one to choose by looking at the next token. This is a kind of *non-determinism*. Left factoring delays the choice until enough input has been seen:

   ```text
   Before:  A  -> a b1 | a b2
   After:   A  -> a A'
            A' -> b1 | b2
   ```

   Example: `S -> if E then S else S | if E then S` becomes `S -> if E then S S'` and `S' -> else S | e`.

   **Why the other options are wrong:**
   - (b) Suffixes (common endings) do not cause a choice problem for a left-to-right parser, so they are not factored.
   - (c) Predictive parsing is the parser that *needs* left factoring; it is not what gets factored.
   - (d) Option (a) is correct, so "None of the above" is wrong.

   **Remember for the exam:**

   | Transformation | Removes | Example |
   |---|---|---|
   | Left factoring | common prefixes (non-determinism) | `A -> ab \| ac` to `A -> aA'`, `A' -> b \| c` |
   | Left recursion removal | `A -> A alpha` (infinite loop) | `A -> Aa \| b` to `A -> bA'`, `A' -> aA' \| e` |

   - Both are needed before building an LL(1) (predictive) parser.
   - Neither transformation makes an ambiguous grammar unambiguous.

   </blockquote>
   </details>

55. **Which of the following derivations does a top- down parser use while parsing as input string? The input is assumed to be scanned in left to right order** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   (a) Left most derivation  
   (b) Left most derivation traced out in reverse  
   (c) Right most derivation  
   (d) Right most derivation traced out in reverse

   answer: a — Left most derivation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Left most derivation.** A top-down parser that scans the input from left to right always expands the leftmost non-terminal first, so it traces a leftmost derivation.

   A *derivation* is a sequence of steps that turns the start symbol into the input string by applying productions. In a *leftmost derivation*, every step replaces the leftmost non-terminal. A top-down parser builds the tree from the root and must match input tokens from the left, so it naturally expands the leftmost non-terminal first. That is why the LL parser's name has two L's: **L**eft-to-right scan and **L**eftmost derivation.

   Example with `E -> E + T | T`, `T -> id`, input `id + id`:

   ```text
   E => E + T => T + T => id + T => id + id
   ```

   At each step the leftmost non-terminal is replaced.

   **Why the other options are wrong:**
   - (b) "Leftmost derivation traced out in reverse" is not what any standard parser does.
   - (c) A rightmost derivation expands the rightmost non-terminal first; top-down parsers do not do this.
   - (d) "Rightmost derivation in reverse" is what **bottom-up** (LR / shift-reduce) parsers produce.

   **Remember for the exam:**

   | Parser | Scan | Derivation |
   |---|---|---|
   | LL(k) - top-down | left to right | leftmost |
   | LR(k) - bottom-up | left to right | rightmost in reverse |

   - For an unambiguous grammar, every string has exactly one leftmost and exactly one rightmost derivation.
   - If a string has two different leftmost derivations, the grammar is *ambiguous*.

   </blockquote>
   </details>

56. **Which of the following parsers is the most powerful?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) Operator-precedence  
   (b) Canonical LR  
   (c) LALR  
   (d) SLR

   answer: b — Canonical LR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Canonical LR.** Canonical LR, also called CLR(1) or LR(1), accepts the largest class of grammars among these parsers, so it is the most powerful.

   All four options are bottom-up parsers, but they keep different amounts of information. An *operator precedence* parser only compares the precedence of neighbouring operators, so it works for a small set of *operator grammars*. The LR family uses *items* (productions with a dot showing how much has been seen) and *lookahead* (the next input symbol). SLR(1) uses rough lookahead from FOLLOW sets. CLR(1) stores an exact lookahead symbol in each item, so it avoids most false conflicts. LALR(1) merges CLR(1) states with the same core to save space, and loses a little power.

   **Why the other options are wrong:**
   - (a) Operator precedence is the weakest; it only handles operator grammars (no epsilon rules, no adjacent non-terminals).
   - (c) LALR is weaker than CLR because merging states can create reduce/reduce conflicts.
   - (d) SLR is weaker than both LALR and CLR because FOLLOW sets are too coarse.

   **Remember for the exam:**
   - Power order: Operator precedence < LR(0) < SLR(1) < LALR(1) < CLR(1).
   - Also LL(1) is weaker than LALR(1): every LL(1) grammar is LALR(1) (and LR(1)), but not the reverse.
   - Number of states: LR(0) = SLR = LALR, and CLR has the most.
   - Most practical: LALR(1), used by YACC and Bison, because of its smaller table.

   </blockquote>
   </details>

57. **Handle pruning is the technique used to obtain** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) Canonical derivation sequence  
   (b) Canonical reduction sequence  
   (c) Both (a) and (b) above  
   (d) None of the above

   answer: b — Canonical reduction sequence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Canonical reduction sequence.** Handle pruning repeatedly replaces the handle with its left-side non-terminal, which gives the rightmost derivation in reverse; this reverse sequence of reductions is called the canonical reduction sequence.

   A *rightmost derivation* is also called a *canonical derivation*. A bottom-up parser does not derive forward; it goes backward. At each step it finds the *handle*: the substring of the current sentential form that matches the right side of a production and whose reduction is one step back along the rightmost derivation. Replacing the handle with the production's left side is called *pruning* the handle (it cuts the handle's leaves off the parse tree). Doing this again and again, from the input string up to the start symbol, produces the sequence of reductions in canonical (rightmost) order, the *canonical reduction sequence*.

   Example with `E -> E + E | id`, input `id + id`:

   ```text
   id + id  ->  E + id  ->  E + E  ->  E
   ```

   Each arrow replaces one handle. Read backward, it is the rightmost derivation `E => E + E => E + id => id + id`.

   **Why the other options are wrong:**
   - (a) A canonical derivation goes forward from the start symbol; handle pruning goes backward (reductions), so it does not directly give a derivation sequence.
   - (c) Since (a) is wrong, "Both" is wrong.
   - (d) Since (b) is correct, "None of the above" is wrong.

   **Remember for the exam:**
   - Handle pruning is the basis of all bottom-up (shift-reduce) parsing.
   - In a shift-reduce parser, the handle always appears on the top of the stack.
   - Canonical derivation = rightmost derivation.

   </blockquote>
   </details>

58. **Islands for** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Left to right  
   (b) Left to right reduction  
   (c) Right to left  
   (d) Left to right and right most derivation in reverse

   answer: d — Left to right and right most derivation in reverse  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Left to right and right most derivation in reverse.** In "LR", the **L** means the input is scanned **L**eft to right, and the **R** means the parser builds a **R**ightmost derivation in reverse. (The question text "Islands for" is a misprint of "LR stands for".)

   An *LR parser* is a bottom-up parser. It reads the input once from left to right. It does not expand from the start symbol; it reduces from the input upward. If you write down the reductions it makes and read them backward, you get a *rightmost derivation* (a derivation that always expands the rightmost non-terminal). So the parser traces a rightmost derivation in reverse. The number in brackets, as in LR(1), is the count of lookahead symbols the parser looks at before deciding.

   **Why the other options are wrong:**
   - (a) "Left to right" explains only the L, not the R.
   - (b) "Left to right reduction" is not the standard meaning of R.
   - (c) "Right to left" is wrong: LR parsers scan the input left to right.

   **Remember for the exam:**

   | Name | Meaning |
   |---|---|
   | LL(1) | Left-to-right scan, Leftmost derivation, 1 lookahead |
   | LR(1) | Left-to-right scan, Rightmost derivation in reverse, 1 lookahead |
   | SLR | Simple LR |
   | LALR | Look-Ahead LR |
   | CLR | Canonical LR |

   - LR(0) uses no lookahead to decide reductions.
   - LR parsers are the most powerful deterministic (no backtracking) parsers in practical use.

   </blockquote>
   </details>

59. **Which of the following pairs is the most powerful?** *[nipu bhai mcq 633]*  
   (a) SLR, LALR  
   (b) Canonical LR ,LALR  
   (c) SLR canonical LR  
   (d) LALR canonical LR

   answer: c — SLR canonical LR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) SLR, Canonical LR.** This is the answer given by the standard question banks. The pair spans the full LR family, from SLR (the simplest LR parser) to Canonical LR (the most powerful LR parser).

   The three practical LR parsers differ in power, meaning how many grammars each can parse without conflicts:
   - **SLR(1)** (Simple LR) uses LR(0) items plus FOLLOW sets. It is the easiest to build, but it accepts the fewest grammars.
   - **LALR(1)** (Look-Ahead LR) merges CLR states with the same core. It is in the middle.
   - **CLR(1)** (Canonical LR) keeps an exact lookahead in every item. It accepts the most grammars, but its table is the largest.

   The wording "the most powerful pair" is unusual. Because Canonical LR is the strongest single parser, keys pick a pair that contains it, and the expected pair is SLR with Canonical LR. Option (b), Canonical LR with LALR, holds the two strongest parsers, so the question is ambiguous; follow the standard key (c) in the exam.

   **Why the other options are wrong (per the key):**
   - (a) SLR and LALR: neither is Canonical LR, the most powerful parser.
   - (b) Canonical LR and LALR: not the keyed answer, although it contains the two strongest parsers.
   - (d) LALR and Canonical LR: same pair as (b), written in a different order.

   **Remember for the exam:**
   - Power: LR(0) < SLR(1) < LALR(1) < CLR(1).
   - Table size (states): LR(0) = SLR = LALR < CLR.
   - Every SLR grammar is LALR, and every LALR grammar is CLR, but not the reverse.

   </blockquote>
   </details>

60. **Which file is a sequence of bytes organized into blocks understandable by the system's linker?** *[nipu bhai mcq 578]*  
   (a) object file  
   (b) source file  
   (c) executable file  
   (d) text file

   answer: a — object file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) object file.** An *object file* is the compiler's (assembler's) output: machine code arranged into blocks, called *sections*, that the linker knows how to read and combine.

   When a C file is compiled, the result is not yet a runnable program. It is an object file (`.o` on Linux, `.obj` on Windows). Inside, the bytes are organized into blocks: machine instructions (the text section), initialized data (data section), space for uninitialized data (bss section), a symbol table listing the functions and variables it defines or needs, and relocation information. The *linker* reads these blocks from many object files and libraries, fixes the addresses, and joins them into one executable file.

   ![Stages of building a C program: source file to preprocessor (.i file), compiler (.s assembly file), assembler (.o object file) and linker (executable)](images/c-programming-compilation-process-stages.png)
   *Figure: The assembler produces the object (.o) file that the linker turns into an executable. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) A *source file* holds human-readable program text (for example `.c`). The linker cannot use it directly.
   - (c) An *executable file* is the linker's output, ready for the loader to run. It is not an input block file for the linker.
   - (d) A *text file* is any plain readable file; it is not organized into linker blocks.

   **Remember for the exam:**
   - Common object file formats: ELF (Linux), COFF / PE (Windows), Mach-O (macOS).
   - Sections: `.text` (code), `.data` (initialized globals), `.bss` (uninitialized globals), symbol table, relocation entries.
   - *Static linking* copies library code into the executable; *dynamic linking* links shared libraries (`.so`, `.dll`) at load or run time.
   - *Loader*: places the executable in memory and starts it.

   </blockquote>
   </details>

61. **Which of the following class of statement usually produces no executable code when compiled?** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Declaration statements  
   (b) Assignment statements  
   (c) Input and output statements  
   (d) Structural statements

   answer: a — Declaration statements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Declaration statements.** A declaration only tells the compiler about a name (its type, size and scope). The compiler records this in the symbol table, so no machine instruction is produced for it.

   **Why it is right**

   A *declaration* such as `int count;` or `float rate;` gives information to the compiler. The compiler stores the name, its type and its memory offset in the *symbol table* (the compiler's dictionary of names). It may also reserve space. But there is nothing for the CPU to *do* at run time, so no executable instruction is generated. Statements that perform work, such as `x = y + 1;` or `printf(...)`, do turn into instructions.

   **Why the other options are wrong**

   - (b) An assignment changes a value at run time, so it becomes load, compute and store instructions.
   - (c) Input and output statements become calls to library routines or system calls, which are executable code.
   - (d) Structural (control) statements such as `if`, `while` and `for` become compare and jump instructions.

   **Remember for the exam**

   | Statement kind | Generates code? | What the compiler does |
   |---|---|---|
   | Declaration (`int a;`) | No | Adds an entry to the symbol table, plans storage |
   | Assignment (`a = b + c;`) | Yes | Load, add, store |
   | I/O (`scanf`, `printf`) | Yes | Call to a library routine |
   | Control (`if`, `while`) | Yes | Compare and (conditional) jump |

   - The symbol table is built mainly during lexical and syntax analysis and is used by every later phase.
   - This question was asked in ISRO CS 2008; the key there is *declaration*.

   </blockquote>
   </details>

62. **A garbage is** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) Unallocated storage  
   (b) Allocated storage with all access paths to it destroyed  
   (c) Allocated storage  
   (d) Uninitialized storage

   answer: b — Allocated storage with all access paths to it destroyed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Allocated storage with all access paths to it destroyed.** *Garbage* is memory that is still marked as in use, but no pointer or variable can reach it any more.

   **Why it is right**

   When a program asks for memory at run time (with `malloc` in C or `new` in Java), it gets a block on the *heap* (the area for dynamic memory) and keeps its address in a pointer. If that pointer is overwritten, or goes out of scope, and no other pointer holds the address, the block is still allocated but the program can never use or free it again. Such unreachable memory is called garbage.

   ```c
   int *p = malloc(sizeof(int));
   p = malloc(sizeof(int));   /* first block now has no access path: garbage */
   ```

   **Why the other options are wrong**

   - (a) Unallocated storage is free memory. It is available, not garbage.
   - (c) Allocated storage that is still reachable is in normal use.
   - (d) Uninitialized storage only has an unknown value. It can still be reached and used.

   **Remember for the exam**

   - **Garbage**: allocated + unreachable. **Dangling reference (pointer)**: reachable pointer that points to memory already freed. These two are opposites.
   - **Memory leak**: garbage that is never reclaimed, so free memory keeps shrinking.
   - **Garbage collection**: automatic reclaiming of garbage (Java, Python, C#). C and C++ need manual `free`/`delete`.
   - Common collectors: reference counting, mark-and-sweep, copying, generational.

   </blockquote>
   </details>

63. **In some programming languages, an identifier is permitted to be a letter followed by any number of further letters or digits. Given that** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   D = {1, 2, 3, 4, 5, 6, 7, 8, 9, 0}
   and, L = {a, A, b, B, c, C... z, Z}
   Which of the following expressions below defines an identifier?

   (a) (L∪D)\*  
   (b) L(L ∪ D)\*  
   (c) (L.D)\*  
   (d) L.(L.D)\*

   answer: b — L(L ∪ D)\*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) L(L ∪ D)\*.** An identifier must start with exactly one letter, and after that it may have any number (zero or more) of letters or digits.

   **Why it is right**

   Read the regular expression piece by piece:

   - `L` means "one letter".
   - `L ∪ D` means "one symbol that is a letter or a digit" (∪ is union, i.e. choice).
   - `( )*` is the *Kleene star*: repeat zero or more times.

   So `L(L ∪ D)*` describes strings like `a`, `x1`, `Total`, `b2c3`. It rejects `9abc` (starts with a digit) and the empty string.

   **Why the other options are wrong**

   - (a) `(L ∪ D)*` allows a digit at the start (`9x`) and even the empty string.
   - (c) `(L.D)*` means pairs "letter then digit" repeated, like `a1b2`. It rejects `abc` and also accepts the empty string.
   - (d) `L.(L.D)*` forces strict letter-digit pairs after the first letter, so `ab` is rejected.

   **Remember for the exam**

   - `+` and `∪` and `|` all mean *union* (choice) in regular expressions.
   - `*` = zero or more; `+` (superscript) = one or more. So `L(L ∪ D)*` is the same as letters/digits strings of length at least 1 that start with a letter.
   - Number pattern often asked: `digit+` for an integer, `digit+ (. digit+)?` for a simple real number.
   - These patterns are used by the *lexical analyzer* (scanner) to recognise tokens.

   </blockquote>
   </details>

64. **Consider the following statements:** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   S₁ : The set of string described by a rule is called pattern associated with the token.
   S₂ : A lexeme is a sequence of character in the source program that is matched by pattern for a token.
   Which of the above statements is/are true?

   (a) Both S, and S. are true  
   (b) S, is true S, is false  
   (c) S is true S, is false  
   (d) Both S. and S. are false

   answer: a — Both S, and S. are true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Both S₁ and S₂ are true.** Both sentences are the textbook definitions of *pattern* and *lexeme* used in lexical analysis.

   **Why it is right**

   The *lexical analyzer* (scanner) reads source characters and groups them into tokens. Three words describe this:

   - **Token**: the category name, such as `id`, `number` or `relop`.
   - **Pattern**: the rule that describes the set of strings that belong to a token. For `id`, the pattern is "a letter followed by letters or digits". So S₁ ("the set of strings is described by a rule called a pattern associated with the token") is true.
   - **Lexeme**: the actual character sequence in the program that matches a pattern, such as `count` or `x1`. So S₂ is also true.

   Example: in `int a = 10;` the lexeme `a` matches the pattern of token `id`, and the lexeme `10` matches the pattern of token `number`.

   **Why the other options are wrong**

   - (b), (c) Each says one statement is false, but both match the standard definitions (Aho, Sethi, Ullman).
   - (d) Says both are false, which is clearly wrong.

   The old key said the set of strings is called a *grammar*; that is incorrect. A grammar describes the syntax of the whole language, not one token.

   **Remember for the exam**

   | Term | Meaning | Example |
   |---|---|---|
   | Token | Category / class | `id`, `num`, `if` |
   | Pattern | Rule (usually a regular expression) | `letter(letter\|digit)*` |
   | Lexeme | Actual matched text | `count`, `42` |

   - `int a = 10;` has 5 tokens.
   - Tokens are described by regular expressions and recognised by finite automata.
   - Whitespace and comments are removed by the lexical analyzer and are not tokens.

   </blockquote>
   </details>

65. **Given the following expression grammar:** *[nipu bhai mcq 618], [nipu bhai mcq 630]*  
   E → E*F | F + E | F
   F → F F | d
   Which of the following is true?

   (a) \*has higher precedence than +  
   (b) – has higher precedence than\*  
   (c) + and -have same precedence  
   (d) + has higher precedence than\*

   answer: b — – has higher precedence than\*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) – has higher precedence than \*.** In the original grammar `E → E*F | F+E | F` and `F → F–F | id`, the minus operator sits in the lowest (deepest) rule, so it is grouped first.

   **Why it is right**

   In an expression grammar, *precedence* (which operator binds first) is shown by how deep the rule is:

   - Operators in rules near the start symbol are applied last (low precedence).
   - Operators in rules closer to the leaves are applied first (high precedence).

   Here `*` and `+` both appear in the rule for `E`, the top level. The `–` operator appears only in the rule for `F`, the lower level. So in a parse tree, every `–` sub-tree is always built below `*` and `+`. For `3*4–5`, the tree groups `4–5` first and then multiplies: `3*(4–5)`. That means `–` has higher precedence than `*`.

   **Why the other options are wrong**

   - (a) `*` is at the same level as `+`, not above it, and both are below `–` in precedence.
   - (c) `+` is at the top level and `–` at the lower level, so their precedence is different.
   - (d) `+` and `*` are at the same level, so neither is higher than the other.

   **Remember for the exam**

   - Lower in the grammar = higher precedence.
   - Left recursion (`E → E*F`) gives *left associativity*; right recursion (`E → F+E`) gives *right associativity*. So here `*` is left-associative and `+` is right-associative.
   - `F → F–F` is both left and right recursive, so it is ambiguous for `–` alone.
   - This is GATE CS 2000 (also ISRO 2015); the key is "– has higher precedence than \*".

   </blockquote>
   </details>

66. **In some programming languages an identifier is permitted to be a letter followed by any number of letters or digits. If L and D denotes the sets of letters and digits respectively. Which of the following expression defines an identifier?** *[nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) (L + D)+  
   (b) L(L + D)\*  
   (c) (L.D)\*  
   (d) L(L.D)\*

   answer: b — L(L + D)\*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) L(L + D)\*.** An identifier is one letter followed by zero or more letters or digits; here `+` means "or" (union).

   **Why it is right**

   In regular expressions the symbol `+` between two sets, written `L + D`, means *union*: one symbol that is either a letter or a digit. The `*` (Kleene star) means repeat zero or more times. So:

   - `L` gives the first letter (compulsory).
   - `(L + D)*` gives the rest: any mix of letters and digits, possibly empty.

   So `a`, `sum`, `x25` are accepted; `5x` and the empty string are rejected.

   **Why the other options are wrong**

   - (a) `(L + D)+` means one or more letters or digits in any order, so `5x` (starts with a digit) would be accepted.
   - (c) `(L.D)*` means repeated "letter digit" pairs, such as `a1b2`. It also accepts the empty string and rejects `abc`.
   - (d) `L(L.D)*` forces letter-digit pairs after the first letter, so `ab` or `abc` would be rejected.

   **Remember for the exam**

   | Notation | Meaning |
   |---|---|
   | `r + s` or `r \| s` | union (r or s) |
   | `rs` or `r.s` | concatenation (r then s) |
   | `r*` | zero or more r |
   | `r+` (superscript) | one or more r, same as `rr*` |
   | `r?` | zero or one r |

   - Identifier: `letter(letter | digit)*`. Unsigned integer: `digit digit*` = `digit+`.

   </blockquote>
   </details>

67. **Which of the following grammar is LR(1)?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) A → a Aa, A → bAb, A → a, A → a  
   (b) A → a Aa, A → aAb, A → c  
   (c) A → A + A, A → a  
   (d) Both (a) and (b)

   answer: b — A → a Aa, A → aAb, A → c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A → aAa, A → aAb, A → c.** Only grammar (b) can be parsed left to right with one symbol of lookahead and no conflicts. Grammar (a) needs to guess the middle of the string, and grammar (c) is ambiguous.

   **Why it is right**

   An *LR(1) grammar* is one that a bottom-up LR parser can handle with 1 lookahead symbol, with no *shift-reduce* or *reduce-reduce conflict* (a state where the parser cannot decide what to do).

   Grammar (b) generates strings like `c`, `aca`, `acb`, `aacab`. The parser shifts all leading `a`s, then sees `c`. At `c` it can reduce `A → c` at once, because `c` marks the middle. After that, each `a` or `b` closes one `aA_` and is reduced. There is never a choice, so there are no conflicts (it is even LR(0)).

   **Why the other options are wrong**

   - (a) As printed, `A → aAa | bAb | a` generates odd-length palindromes with `a` in the middle. When the parser reads an `a`, it cannot tell if this `a` is the middle (reduce `A → a`) or a left `a` of `aAa` (shift). The middle can be anywhere, so no fixed lookahead helps. Even the usual version `A → aAb | bAb | a | b` has a shift-reduce conflict on `b`. So (a) is not LR(1).
   - (c) `A → A + A | a` is ambiguous: `a+a+a` has two parse trees. An ambiguous grammar is never LR(k).
   - (d) Wrong, because (a) is not LR(1).

   **Remember for the exam**

   - Every LR(k) grammar is unambiguous; an ambiguous grammar is not LR(k) for any k.
   - Power order: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1) = LR(1).
   - Palindrome-type languages (need to guess the centre) are not deterministic, so not LR(k).
   - Languages accepted by a deterministic PDA are exactly the LR(1) languages.

   </blockquote>
   </details>

68. **The value of k, in LR(K) cannot be** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) 0  
   (b) 1  
   (c) 2  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** In LR(k), `k` is the number of lookahead symbols, and it can be 0, 1, 2 or any other non-negative integer.

   **Why it is right**

   An *LR(k) parser* reads input **L**eft to right, builds a **R**ightmost derivation in reverse, and peeks at **k** symbols ahead (*lookahead*) to decide whether to shift or reduce.

   - `k = 0`: the LR(0) parser decides without looking ahead. It is real and is taught first.
   - `k = 1`: SLR(1), LALR(1) and CLR(1) parsers all use one lookahead symbol. These are the most used.
   - `k = 2` or more: allowed in theory. Any LR(k) language also has an LR(1) grammar, so larger k is rarely needed in practice.

   So none of 0, 1, 2 is impossible.

   ![Classification of parsers into top-down (recursive descent, LL(1)) and bottom-up (LR parsers LR(0), SLR(1), LALR(1), CLR(1), and operator precedence parser)](images/compiler-and-toc-classification-of-parsers.jpg)
   *Figure: Classification of parsers. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) 0 is possible: LR(0) parsing exists.
   - (b) 1 is possible: SLR(1), LALR(1), CLR(1).
   - (c) 2 is possible: LR(2) grammars are valid, just uncommon.

   **Remember for the exam**

   | Parser | Lookahead | Power |
   |---|---|---|
   | LR(0) | 0 | weakest |
   | SLR(1) | 1 (uses FOLLOW sets) | more |
   | LALR(1) | 1 (merged CLR states) | more; used by YACC/Bison |
   | CLR(1) / LR(1) | 1 (full lookahead) | strongest, most states |

   - LL(k) = top-down, leftmost derivation; LR(k) = bottom-up, reverse rightmost derivation.
   - LALR has the same number of states as SLR/LR(0).

   </blockquote>
   </details>

69. **Consider the following left-associative operators, in decreasing order of precedence:** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   – subtraction (highest precedence)
   * multiplication
   $ exponentiation (lowest precedence)
   What is the result of the following expression?
   3 – 2 * 4 $ 2 $ 3

   (a) – 61  
   (b) 64  
   (c) 512  
   (d) 4096

   answer: d — 4096  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4096.** With the given rules, the lowest-precedence operator `$` is applied last, and all operators group from the left.

   **Why it is right**

   *Precedence* decides which operator is applied first. *Left associativity* means that when the same operator appears twice, the left one is applied first. Here the order is: `–` first, then `*`, then `$` last.

   Expression: `3 – 2 * 4 $ 2 $ 3`

   - Step 1: Do `–` first (highest): `3 – 2 = 1`. Now: `1 * 4 $ 2 $ 3`.
   - Step 2: Do `*` next: `1 * 4 = 4`. Now: `4 $ 2 $ 3`.
   - Step 3: `$` is left-associative, so the left `$` first: `4 $ 2 = 4² = 16`. Now: `16 $ 3`.
   - Step 4: `16 $ 3 = 16³ = 4096`.

   Fully bracketed: `(((3 – 2) * 4) $ 2) $ 3 = 4096`.

   **Why the other options are wrong**

   - (a) –61 is negative, but under the given rules `3 – 2` is done first and gives 1, and the rest only multiplies and raises powers, so the result cannot be negative.
   - (b) 64 = `4 $ 3` (that is 4³). It skips the `$ 2` step.
   - (c) 512 = 8³. It comes from a wrong grouping, not from the given precedence and associativity.

   **Remember for the exam**

   - Higher precedence = done first. Left-associative: `a op b op c = (a op b) op c`. Right-associative: `a op (b op c)`.
   - Usual real-world rule: exponentiation is right-associative, so `2^3^2 = 2^9 = 512`. These questions often redefine the rules, so always follow the rules given.

   </blockquote>
   </details>

70. **Which of the following symbols table implementation is based on the property of locality of reference?** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) Hash table  
   (b) Search tree  
   (c) Self-organizing list  
   (d) Linear list

   answer: c — Self-organizing list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Self-organizing list.** A self-organizing list moves recently or often used names to the front, so it takes advantage of *locality of reference*.

   **Why it is right**

   *Locality of reference* means a program tends to use the same names again and again within a short time. In a loop, for example, the variables `i`, `n` and `sum` are looked up many times.

   A *symbol table* is the compiler's table of names (identifiers) with their type, scope and address. If it is stored as a *self-organizing list*, each time a name is found it is moved to (or towards) the head of the list. The next lookup for the same name then finds it almost at once. So the structure is built around locality of reference.

   **Why the other options are wrong**

   - (a) A hash table finds any name in about O(1) time by computing a hash. It does not depend on recent use.
   - (b) A search tree (BST) keeps names in sorted order; lookup is O(log n) on average, not based on recent use.
   - (d) A plain linear list keeps a fixed order and scans from the start, O(n), whether a name was used recently or not.

   **Remember for the exam**

   | Symbol table structure | Search time (average) | Note |
   |---|---|---|
   | Linear list | O(n) | simplest, slow |
   | Self-organizing list | close to O(1) for frequent names | uses locality of reference |
   | Search tree (BST) | O(log n) | keeps names sorted |
   | Hash table | O(1) | most common in real compilers |

   - Reordering rules: *move-to-front*, *transpose* (swap with the one before), *count* (order by access frequency).

   </blockquote>
   </details>

71. **Consider a syntax directed translation scheme. If the value of an attribute of a node is a function of the attributes of its children, then the attribute is called a** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Canonical attribute  
   (b) Synthesized attribute  
   (c) Inherited attribute  
   (d) None of the above

   answer: b — Synthesized attribute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Synthesized attribute.** An attribute whose value at a node is computed from the attributes of that node's children is called a *synthesized attribute*; information flows up the parse tree.

   **Why it is right**

   In *syntax-directed translation* (SDT), each grammar symbol carries *attributes* (values such as `val`, `type`), and each production has *semantic rules* to compute them. There are two kinds:

   - **Synthesized attribute**: computed from the children (and the node itself). Example: for `E → E1 + T`, the rule `E.val = E1.val + T.val` gives the parent its value from its children. Values move **bottom-up**.
   - **Inherited attribute**: computed from the parent and/or siblings. Example: in `D → T L`, `L.type = T.type` passes the type sideways/downward. Values move **top-down**.

   The question describes the first case, so the answer is synthesized.

   **Why the other options are wrong**

   - (a) "Canonical attribute" is not a standard term in SDT. "Canonical" is used for canonical LR items, not attributes.
   - (c) An inherited attribute comes from the parent or siblings, not the children.
   - (d) Wrong, because (b) is correct.

   **Remember for the exam**

   | | S-attributed SDT | L-attributed SDT |
   |---|---|---|
   | Attributes used | only synthesized | synthesized + inherited (from parent or left siblings only) |
   | Evaluation | bottom-up | depth-first, left to right |
   | Fits parser | LR (bottom-up) | LL / recursive descent (top-down) |
   | Action position | end of production | anywhere in production |

   - Every S-attributed SDT is also L-attributed.
   - Terminals have only synthesized attributes (their values come from the lexical analyzer).

   </blockquote>
   </details>

72. **Which table is a permanent data bases that has an entry for each terminal symbol?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Terminal table  
   (b) Literal table  
   (c) Identifier table  
   (d) Reductions

   answer: a — Terminal table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Terminal table.** In the classic general model of a compiler, the *terminal table* is a permanent database with one entry for every terminal symbol of the language.

   **Why it is right**

   In this model (from systems-programming textbooks such as Donovan), the compiler keeps several databases:

   - **Terminal table**: lists every terminal symbol of the language — keywords (`if`, `while`), operators (`+`, `=`), and punctuation (`;`, `(`). It is fixed for the language, so it is *permanent*; it does not change from one source program to another.
   - **Identifier table**: names used in this particular program (variables, labels). It is built during compilation, so it is temporary.
   - **Literal table**: constants used in the program (`10`, `3.14`, `'A'`). Also built per program.
   - **Uniform symbol table**: the token stream produced by lexical analysis; each entry points into one of the tables above.

   **Why the other options are wrong**

   - (b) The literal table holds the constants of the current program. It is built during compilation, so it is not permanent.
   - (c) The identifier table holds the program's own names. It is also built per program.
   - (d) Reductions are the rules (productions) used by the syntax phase, not a table of terminal symbols.

   **Remember for the exam**

   - Permanent databases: terminal table, reductions (syntax rules).
   - Databases created per program: identifier table, literal table, uniform symbol table, matrix (intermediate form), code.
   - The lexical phase creates the uniform symbol table and fills the identifier and literal tables.

   </blockquote>
   </details>

73. **Which of the following are language processors?** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Assembler  
   (b) compilers  
   (c) Interpreters  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** Assemblers, compilers and interpreters are all *language processors*: system programs that translate a program written in one language into a form the machine can run.

   **Why it is right**

   A computer only runs machine code (0s and 1s). Programs are written in assembly or high-level languages, so we need software to translate them. Any such translator is called a *language processor*. There are three main kinds:

   - **Assembler**: translates assembly language (mnemonics like `MOV`, `ADD`) into machine code.
   - **Compiler**: translates a whole high-level program (C, C++) into machine code or object code in one go, and then reports all errors together.
   - **Interpreter**: translates and runs a high-level program one statement at a time (Python, early BASIC), and stops at the first error.

   All three take a source program and process it into something executable, so all three are language processors.

   **Why the other options are wrong**

   - (a) Assembler alone is incomplete. It is a language processor, but so are the other two.
   - (b) Compiler alone is incomplete for the same reason.
   - (c) Interpreter alone is incomplete for the same reason.

   **Remember for the exam**

   | | Assembler | Compiler | Interpreter |
   |---|---|---|---|
   | Input | Assembly language | High-level, whole program | High-level, line by line |
   | Object code produced? | Yes | Yes | No |
   | Speed of running | Fast | Fast | Slower |
   | Error report | After assembly | After whole program | At the first error |

   - Related tools (not translators of a language): *linker* (joins object files), *loader* (puts the program into memory).

   </blockquote>
   </details>

74. **The disadvantage of "compile and go" loading schemes** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) A portion of memory is wasted because the core occupied by the assembler is unavailable to the object program  
   (b) It is necessary to retranslate the user's program deck every time it is run.  
   (c) It is difficult to handle multiple segments, especially if the source programs are in different language and to produce orderly modular programs  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A "compile and go" loader has all three listed drawbacks: memory is wasted, the program must be translated every time, and multiple segments in different languages are hard to handle.

   **Why it is right**

   In a *compile-and-go* (also called *assemble-and-go*) loading scheme, the translator (compiler or assembler) puts the machine code directly into memory and then jumps to it at once. No object file is saved on disk. This is simple, but it has three classic disadvantages (listed in Donovan's *Systems Programming* and summarised on Wikipedia):

   - **Memory waste**: the translator stays in memory while the user program runs, so that part of memory cannot be used by the program. That is option (a).
   - **Retranslation every run**: because no object code is saved, the source program (once a deck of punched cards) has to be translated again each time it runs. That is option (b).
   - **Poor support for multiple segments**: it is hard to join separately written modules, especially in different languages, into one orderly program. That is option (c).

   **Why the other options are wrong**

   - (a), (b), (c) Each one is a true disadvantage, but picking only one leaves out the other two. Since all three are correct, "All of the above" is the best answer.

   **Remember for the exam**

   | Loader scheme | Key idea |
   |---|---|
   | Compile-and-go | translator places code in memory and runs it; no object file |
   | General loader | object files saved; loader loads them |
   | Absolute loader | programmer/assembler fixes addresses; loader just copies |
   | Relocating loader | adjusts addresses at load time (e.g. BSS loader) |
   | Direct-linking loader | links and relocates multiple segments |

   - Four loader functions: allocation, linking, relocation, loading.

   </blockquote>
   </details>

## Automata & Formal Languages (16)

1. **Context-free Grammar (CFG) can be recognized by** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Finite State automata  
   (b) 2-way linear bounded automata  
   (c) Push down automata  
   (d) Both (b) and (c) above

   answer: d — Both (b) and (c) above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (b) and (c) above.** A context-free language can be recognised by a pushdown automaton, and also by any more powerful machine, such as a linear bounded automaton.

   **Why it is right**

   A *context-free grammar* (CFG) generates a *context-free language* (CFL).

   - A **pushdown automaton (PDA)** is a finite automaton plus a stack (last-in, first-out memory). The stack lets it count and match, as in `aⁿbⁿ` or balanced brackets. Non-deterministic PDAs accept exactly the context-free languages.
   - A **linear bounded automaton (LBA)** is a Turing machine whose tape is limited to the length of the input. It accepts the context-sensitive languages. Every context-free language is also context-sensitive, so an LBA can recognise it too. A higher machine can always do what a lower one can.

   So both (b) and (c) are correct.

   **Why the other options are wrong**

   - (a) A finite automaton has no stack, only a fixed number of states. It cannot count without limit, so it cannot recognise languages like `aⁿbⁿ`. It handles only regular languages.
   - (b) alone and (c) alone are each true but incomplete, because both machines work.

   **Remember for the exam**

   | Grammar (Chomsky type) | Language | Machine |
   |---|---|---|
   | Type 3: Regular | Regular | Finite automaton (DFA/NFA) |
   | Type 2: Context-free | CFL | Pushdown automaton |
   | Type 1: Context-sensitive | CSL | Linear bounded automaton |
   | Type 0: Unrestricted | Recursively enumerable | Turing machine |

   - NPDA is more powerful than DPDA; DFA and NFA are equally powerful.

   </blockquote>
   </details>

2. **Which of the following statements is false?** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) A sentence of a grammar should be derivable from the start state.  
   (b) A sentence of a grammar should be frontie of a derivation tree, in which the root node has the start state as the label.  
   (c) A sentence of a grammar is a sentential from without any terminals.  
   (d) Two different grammars may generate the same language

   answer: c — A sentence of a grammar is a sentential from without any terminals.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) is the false statement.** A sentence of a grammar is a sentential form with **no non-terminals** (only terminals), not one "without any terminals".

   **Why it is right**

   Some key words:

   - A *sentential form* is any string (of terminals and/or non-terminals) that can be derived from the start symbol. Example: with `S → aSb | ab`, the strings `S`, `aSb`, `aaSbb` are sentential forms.
   - A *sentence* is a sentential form that contains only terminals, so no more rules can be applied. Example: `ab`, `aabb`.

   Statement (c) reverses this. It says a sentence has no terminals, which is wrong. So (c) is the false statement the question asks for.

   **Why the other options are wrong (they are true statements)**

   - (a) True. Every sentence must be derivable from the start symbol.
   - (b) True. The *yield* (frontier) of a complete derivation tree whose root is the start symbol is a sentence; reading its leaves left to right gives the string.
   - (d) True. Two different grammars can generate the same language, e.g. `S → aS | a` and `S → Sa | a` both generate `a⁺`.

   **Remember for the exam**

   - Sentence ⊆ sentential forms. Language L(G) = set of all sentences of G.
   - Left-sentential form: from a leftmost derivation; right-sentential form: from a rightmost derivation.
   - Two grammars that generate the same language are called *equivalent*. Checking equivalence of two CFGs is undecidable.

   </blockquote>
   </details>

3. **A given grammar is said to be ambiguous if** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   (a) Two or more productions have the same non- terminal on the left hand side.  
   (b) A derivation tree has more than one associated sentence.  
   (c) There is a sentence with more than one derivation tree corresponding to it.  
   (d) Brackets are not present in the grammar.

   answer: c — There is a sentence with more than one derivation tree corresponding to it.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) There is a sentence with more than one derivation tree corresponding to it.** That is the definition of an *ambiguous grammar*.

   **Why it is right**

   A *derivation tree* (parse tree) shows how a string is built from the start symbol using the rules. A grammar is *ambiguous* if at least one string in its language has two or more different parse trees. Equivalently, the string has two different leftmost (or two different rightmost) derivations.

   Example: with `E → E + E | E * E | id`, the string `id + id * id` can be grouped as `id + (id * id)` or as `(id + id) * id`, giving two parse trees. So the grammar is ambiguous.

   **Why the other options are wrong**

   - (a) Many unambiguous grammars have several rules with the same left side (`S → aS | b`). That alone does not create ambiguity.
   - (b) A derivation tree always gives exactly one string (its yield), so this situation cannot happen.
   - (d) Missing brackets do not decide ambiguity. A grammar can be unambiguous without brackets if precedence is built into its rules.

   **Remember for the exam**

   - Ambiguous ⇔ some string has >1 parse tree ⇔ >1 leftmost derivation ⇔ >1 rightmost derivation.
   - Checking whether a CFG is ambiguous is *undecidable*.
   - A language is *inherently ambiguous* if every grammar for it is ambiguous, e.g. `{aⁿbⁿcᵐdᵐ} ∪ {aⁿbᵐcᵐdⁿ}`.
   - Ambiguity is removed by adding precedence and associativity levels (E → E+T | T, T → T*F | F, F → id).
   - No ambiguous grammar is LL(1) or LR(k).

   </blockquote>
   </details>

4. **Maximum number of states of a DFA converted from an NFA with n states is?** *[nipu bhai mcq 633]*  
   (a) n  
   (b) n²  
   (c) 2n  
   (d) None of the mentioned

   answer: c — 2n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c), read as 2ⁿ.** When an NFA with n states is converted to a DFA, each DFA state stands for a *set* of NFA states, and there are at most 2ⁿ such sets.

   **Why it is right**

   The conversion is called *subset construction*. The DFA keeps track of all the NFA states the machine could be in at the same time. So each DFA state is a subset of the n NFA states.

   A set with n elements has 2ⁿ subsets (each NFA state is either in the subset or not: 2 × 2 × … × 2, n times). So the DFA has at most 2ⁿ states. In practice, only the reachable subsets are built, so the real number is often much smaller. For example, a 3-state NFA can produce only 3 or 4 reachable DFA states, though the limit is 2³ = 8.

   The option is printed as "2n" because the superscript was lost; the intended value is 2ⁿ.

   **Why the other options are wrong**

   - (a) n is only a lower possibility (when the NFA is already deterministic), not the maximum.
   - (b) n² is far too small for the worst case. Some NFAs (e.g. "the n-th symbol from the end is 1") really need about 2ⁿ DFA states.
   - (d) Wrong, because 2ⁿ is listed.

   **Remember for the exam**

   - NFA and DFA are *equally powerful*: both accept exactly the regular languages.
   - NFA → DFA: worst case 2ⁿ states (the empty set may be one of them, used as a dead state).
   - An ε-NFA is first handled with ε-closure, then subset construction.
   - DFA minimization (merging equivalent states) gives a unique smallest DFA.

   </blockquote>
   </details>

5. **A language accepted by Deterministic Push down automata is closed under which of the following?** *[nipu bhai mcq 633]*  
   (a) Complement  
   (b) Union  
   (c) All of the mentioned  
   (d) None of the mentioned

   answer: a — Complement  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Complement.** Languages accepted by a deterministic pushdown automaton (DPDA) are closed under complement, but not under union.

   **Why it is right**

   A *deterministic context-free language* (DCFL) is one accepted by a DPDA, a pushdown automaton that has at most one move in every situation. *Closed under an operation* means: applying the operation to languages of the class always gives a language in the same class.

   - **Complement**: because a DPDA has exactly one way to run on each input, we can (after some technical fixes so it always reads the whole input) swap its accepting and non-accepting states. That machine accepts the complement. So DCFLs are closed under complement.
   - **Union**: `{aⁱbʲcᵏ : i = j}` and `{aⁱbʲcᵏ : j = k}` are both DCFLs, but their union needs a guess about which condition to check, so it is not deterministic. So DCFLs are not closed under union.

   **Why the other options are wrong**

   - (b) Union is not a closure property of DCFLs (example above).
   - (c) "All of the mentioned" includes union, so it is wrong.
   - (d) Wrong, because complement holds.

   **Remember for the exam**

   | Operation | Regular | CFL | DCFL |
   |---|---|---|---|
   | Union | Yes | Yes | No |
   | Intersection | Yes | No | No |
   | Complement | Yes | No | Yes |
   | Concatenation | Yes | Yes | No |
   | Kleene star | Yes | Yes | No |
   | ∩ with regular | Yes | Yes | Yes |

   - DCFLs are exactly the languages of LR(1) grammars; every DCFL is unambiguous.

   </blockquote>
   </details>

6. **The maximum number of transition which can be performed over a state in a DFA?** *[nipu bhai mcq 633]*  
   Σ= {a, b, c}

   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.** In a DFA, every state has exactly one transition for each input symbol, so with Σ = {a, b, c} each state has exactly 3 outgoing transitions.

   **Why it is right**

   A *DFA* (deterministic finite automaton) has a transition function δ : Q × Σ → Q. For every state and every input symbol, there is **exactly one** next state. So the number of transitions leaving one state equals the number of symbols in the alphabet. Here |Σ| = 3, so each state has 3 transitions (one on `a`, one on `b`, one on `c`). A DFA with n states therefore has n × |Σ| transitions in total.

   **Why the other options are wrong**

   - (a), (b) 1 or 2 would leave some symbols without a move, which a complete DFA does not allow.
   - (d) 4 would mean two moves on the same symbol, which makes the machine non-deterministic.

   **Remember for the exam**

   - DFA: exactly one move per (state, symbol); no ε-moves.
   - NFA: zero, one or many moves per (state, symbol); ε-moves allowed (ε-NFA).
   - Total transitions in a DFA = |Q| × |Σ|.
   - A *dead (trap) state* is added to make a partial DFA complete.
   - A DFA is a 5-tuple (Q, Σ, δ, q₀, F).

   </blockquote>
   </details>

7. **Mealy and Moore machine can be categorized as:** *[nipu bhai mcq 633]*  
   (a) Inducers  
   (b) Transducers  
   (c) Turing Machines  
   (d) Linearly Bounder Automata

   answer: b — Transducers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Transducers.** Mealy and Moore machines are finite automata that produce an output string for an input string, so they are called *transducers*.

   **Why it is right**

   A normal DFA only says "accept" or "reject". A *transducer* is a machine that converts (transduces) an input into an output. Mealy and Moore machines are *finite state machines with output*:

   - **Moore machine**: the output depends only on the current state. Each state is labelled with an output.
   - **Mealy machine**: the output depends on the current state **and** the current input. Each transition is labelled `input/output`, as in the figure below.

   ![Mealy machine state diagram with states q0, q1, q2 and transitions labelled input/output such as 0/0, 1/0, 1/1, 0/1](images/compiler-and-toc-mealy-machine-diagram.jpg)
   *Figure: A Mealy machine; each edge shows input/output. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) "Inducers" is not a class of automata.
   - (c) Turing machines have an unlimited tape and are far more powerful; Mealy and Moore have only finite states.
   - (d) Linear bounded automata are restricted Turing machines, not finite machines with output.

   **Remember for the exam**

   | | Moore | Mealy |
   |---|---|---|
   | Output depends on | present state only | present state + input |
   | Output function λ | Q → O | Q × Σ → O |
   | Output length for n inputs | n + 1 | n |
   | States needed | usually more | usually fewer |

   - Both are 6-tuples (Q, Σ, O, δ, λ, q₀), and they are equivalent: each can be converted to the other.
   - Neither has final (accepting) states.

   </blockquote>
   </details>

8. **Grammar that produce more than one Parse tree for same sentence is ________** *[nipu bhai mcq 633]*  
   (a) Ambiguous  
   (b) Unambiguous  
   (c) Complementation  
   (d) Concatenation Intersection

   answer: a — Ambiguous  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Ambiguous.** A grammar that gives more than one parse tree for the same sentence is called an *ambiguous grammar*.

   **Why it is right**

   A *parse tree* shows how a string is derived from the start symbol. If one string can be derived in two structurally different ways, it has two parse trees, and the grammar does not give the string a single clear meaning. That is ambiguity. Example: `S → S + S | a` gives two parse trees for `a + a + a`: `(a + a) + a` and `a + (a + a)`.

   **Why the other options are wrong**

   - (b) An unambiguous grammar gives exactly one parse tree for every sentence.
   - (c) Complementation is an operation on languages (all strings not in L), not a property of grammars.
   - (d) Concatenation and intersection are also operations on languages.

   **Remember for the exam**

   - More than one parse tree = more than one leftmost derivation = more than one rightmost derivation.
   - Deciding whether any CFG is ambiguous is undecidable.
   - Ambiguous grammars cannot be LL(1) or LR(k); parsers like YACC resolve them using precedence rules.
   - Classic ambiguous examples: `E → E+E | E*E | id` and the *dangling else* (`S → if C then S | if C then S else S`).

   </blockquote>
   </details>

9. **Automaton accepting the regular expression of any number of a's is ________** *[nipu bhai mcq 634]*  
   (a) a\*  
   (b) ab\*  
   (c) (a/(b)\*  
   (d) a\*b\*c

   answer: a — a\*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) a\*.** The Kleene star `a*` means "zero or more a's", which is exactly "any number of a's".

   **Why it is right**

   The *Kleene star* (`*`) repeats the expression before it zero or more times. So `a*` = {ε, a, aa, aaa, …}, where ε is the empty string. A finite automaton for it needs just one state that is both the start and a final state, with a self-loop on `a`.

   **Why the other options are wrong**

   - (b) `ab*` means one `a` followed by any number of `b`s (`a`, `ab`, `abb`), so it does not allow `aa`.
   - (c) `(a|b)*` allows any mix of a's and b's, such as `b` or `abba`, which is more than "only a's".
   - (d) `a*b*c` must end with a `c`, so `aaa` is not accepted.

   **Remember for the exam**

   | Expression | Meaning |
   |---|---|
   | `a*` | zero or more a (includes ε) |
   | `a+` | one or more a = `aa*` |
   | `(a\|b)*` | any string over {a, b} |
   | `a*b*` | some a's, then some b's |
   | `(aa)*` | even number of a's |

   </blockquote>
   </details>

10. **Which of the following is the most general phase structured grammar?** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Regular  
   (b) Context free  
   (c) Context sensitive  
   (d) None of the above

   answer: c — Context sensitive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Context sensitive.** Among the three grammar types listed, context-sensitive is the most general (least restricted), so it is the expected answer.

   **Why it is right**

   The *Chomsky hierarchy* arranges grammars from most restricted to most general. A *phrase-structure grammar* is any grammar with rules of the form α → β.

   - **Regular (Type 3)**: rules like `A → aB` or `A → a`. Most restricted.
   - **Context-free (Type 2)**: one non-terminal on the left, anything on the right.
   - **Context-sensitive (Type 1)**: α → β with |α| ≤ |β|; the rule for a non-terminal may depend on its neighbours (its *context*).
   - **Unrestricted (Type 0)**: any α → β. This is the truly most general class.

   Each class contains the ones below it, so among regular, context-free and context-sensitive, context-sensitive is the most general.

   ![Chomsky hierarchy shown as nested circles: Type-3 regular inside Type-2 context-free inside Type-1 context-sensitive inside Type-0 unrestricted](images/compiler-and-toc-chomsky-hierarchy.webp)
   *Figure: Chomsky hierarchy. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Regular grammars are the most restricted type.
   - (b) Context-free grammars are less general than context-sensitive ones.
   - (d) Strictly, Type 0 is the most general, so "None of the above" could be argued; but the standard key picks context-sensitive as the most general among the listed grammars.

   **Remember for the exam**

   | Type | Grammar | Machine |
   |---|---|---|
   | 0 | Unrestricted | Turing machine |
   | 1 | Context-sensitive | Linear bounded automaton |
   | 2 | Context-free | Pushdown automaton |
   | 3 | Regular | Finite automaton |

   - Regular ⊂ CFL ⊂ CSL ⊂ Recursively enumerable.

   </blockquote>
   </details>

11. **Which of the following grammars are not phase-structured?** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Regular  
   (b) Context free grammars  
   (c) Context sensitive  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** Regular, context-free and context-sensitive grammars are all special kinds of phrase-structure grammars, so none of them is "not phrase-structured".

   **Why it is right**

   A *phrase-structure grammar* is the most general kind of grammar (Chomsky Type 0). Its rules have the form α → β, where α contains at least one non-terminal and β is any string of terminals and non-terminals (possibly empty).

   Every other grammar type is made by putting extra limits on this form:

   - Context-sensitive (Type 1): α → β with |α| ≤ |β|.
   - Context-free (Type 2): α must be a single non-terminal.
   - Regular (Type 3): `A → aB` or `A → a`.

   Since each of these rules still has the shape α → β, each grammar is still a phrase-structure grammar. So none of the listed grammars is outside the class.

   **Why the other options are wrong**

   - (a) Regular grammars are phrase-structured (Type 3 is a restricted Type 0).
   - (b) Context-free grammars are phrase-structured (Type 2).
   - (c) Context-sensitive grammars are phrase-structured (Type 1).

   **Remember for the exam**

   - Type 0 = phrase-structure = unrestricted grammar; generates recursively enumerable languages; machine: Turing machine.
   - Every Type n grammar is also a Type (n – 1) grammar, ignoring ε-rule details.
   - A grammar is a 4-tuple G = (V, T, P, S): variables, terminals, productions, start symbol.

   </blockquote>
   </details>

12. **A language L is defined by L = {xⁿyⁿ | n ≥ 1}** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   Which of the following definitions generates the same language as L?

   (a) E → xEy|xy  
   (b) (xy) | (xxyy)  
   (c) x⁺ y⁺  
   (d) All of these

   answer: a — E → xEy|xy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) E → xEy | xy.** This grammar always adds one `x` and one `y` together, so it produces exactly the strings xⁿyⁿ with n ≥ 1.

   **Why it is right**

   L = {xⁿyⁿ | n ≥ 1} = {xy, xxyy, xxxyyy, …}: some x's followed by the **same number** of y's, at least one each.

   Derivations with `E → xEy | xy`:

   - `E ⇒ xy` (n = 1)
   - `E ⇒ xEy ⇒ xxyy` (n = 2)
   - `E ⇒ xEy ⇒ xxEyy ⇒ xxxyyy` (n = 3)

   Each use of `E → xEy` adds one x on the left and one y on the right, so the counts stay equal. The rule `E → xy` ends the derivation, so n is at least 1.

   **Why the other options are wrong**

   - (b) `(xy) | (xxyy)` gives only two strings, n = 1 and n = 2. L is infinite.
   - (c) `x⁺y⁺` allows unequal counts like `xxy` or `xyyy`, which are not in L.
   - (d) Wrong, because (b) and (c) are wrong.

   **Remember for the exam**

   - xⁿyⁿ is the classic **context-free but not regular** language. A finite automaton cannot count without limit; proof uses the pumping lemma.
   - Recognised by a pushdown automaton: push for each x, pop for each y.
   - xⁿyⁿzⁿ is **not** context-free (it is context-sensitive).
   - For n ≥ 0, the grammar becomes `E → xEy | ε`.

   </blockquote>
   </details>

13. **If w is a string of terminals and A, B are the non-terminals, then which of the following are right-linear grammars?** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) A → Bw  
   (b) A → Bw|w  
   (c) A → wB|w  
   (d) None of these

   answer: c — A → wB|w  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A → wB | w.** In a *right-linear grammar*, each rule's right side is a string of terminals optionally followed by **one** non-terminal at the right end.

   **Why it is right**

   A *linear grammar* has at most one non-terminal on the right side of each rule. Its position decides the name:

   - **Right-linear**: `A → wB` or `A → w` (non-terminal at the right end).
   - **Left-linear**: `A → Bw` or `A → w` (non-terminal at the left end).

   Here w is a string of terminals and A, B are non-terminals. Option (c) has exactly the right-linear form.

   **Why the other options are wrong**

   - (a) `A → Bw` has the non-terminal on the left, so it is left-linear.
   - (b) `A → Bw | w` is the full left-linear form.
   - (d) Wrong, because (c) is right-linear.

   **Remember for the exam**

   - Right-linear and left-linear grammars both generate exactly the **regular languages** (Type 3).
   - Mixing right-linear and left-linear rules in one grammar can give a non-regular language.
   - Right-linear grammar ↔ finite automaton: rule `A → aB` is a transition from state A to state B on `a`; `A → a` goes to a final state.
   - A regular grammar is a right-linear or left-linear grammar.

   </blockquote>
   </details>

14. **The grammar E → E + E** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   E → E*E|a. is

   (a) Ambiguous  
   (b) Unambiguous  
   (c) Depends on the given sentence  
   (d) None of the above

   answer: a — Ambiguous  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Ambiguous.** The grammar `E → E + E | E * E | a` gives two different parse trees for a string like `a + a * a`, so it is ambiguous.

   **Why it is right**

   A grammar is *ambiguous* if some string has more than one parse tree. Take `a + a * a`:

   - Tree 1: first use `E → E + E`, then expand the right `E` with `E → E * E`. This means `a + (a * a)`.
   - Tree 2: first use `E → E * E`, then expand the left `E` with `E → E + E`. This means `(a + a) * a`.

   ![Two different parse trees for the expression E + E * E: one with + at the root and * below it, the other with * at the root and + below it](images/compiler-and-toc-ambiguous-grammar-two-parse-trees.jpg)
   *Figure: Two parse trees for the same expression show that the grammar is ambiguous. Source: GeeksforGeeks.*

   The grammar has no rule that says `*` binds tighter than `+`, and no rule for associativity, so both trees are allowed. One string with two trees is enough to call the grammar ambiguous.

   **Why the other options are wrong**

   - (b) Unambiguous would need exactly one tree for every string, which fails for `a + a * a`.
   - (c) Ambiguity is a property of the whole grammar, not of one sentence. One bad string makes the grammar ambiguous.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**

   - Unambiguous version: `E → E + T | T`, `T → T * F | F`, `F → a`. Lower level = higher precedence; left recursion = left associativity.
   - Even `a + a + a` has two trees in the original grammar (associativity problem).
   - Ambiguity of a general CFG is undecidable.

   </blockquote>
   </details>

15. **A grammar will be meaningless** *[nipu bhai mcq 621], [nipu bhai mcq 632]*  
   (a) If terminal set and non-terminal set are not disjoint.  
   (b) If the left handside of a production has a single terminal.  
   (c) If the left handside of a production has no non-terminal.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Each of the three conditions breaks the basic definition of a grammar, so a grammar with any of them has no clear meaning.

   **Why it is right**

   A grammar is G = (V, T, P, S): non-terminals V, terminals T, productions P and start symbol S. Two basic rules must hold:

   - **V and T must be disjoint** (no common symbol). A non-terminal is something that can still be replaced; a terminal is final and never replaced. If one symbol were both, we could not tell whether a string is finished or not. So (a) makes the grammar meaningless.
   - **The left side of every production must contain at least one non-terminal.** Productions describe how to replace non-terminals. A rule with only a terminal on the left (b), or with no non-terminal at all on the left (c), tries to rewrite a terminal, which goes against the definition of a terminal.

   Since all three describe broken grammars, the answer is "All of the above".

   **Why the other options are wrong**

   - (a), (b), (c) Each is a correct reason on its own, but choosing one leaves out the other two true reasons.

   **Remember for the exam**

   - V ∩ T = ∅ always.
   - Terminals appear only on the right-hand side of rules (as final symbols); non-terminals can appear on both sides.
   - Context-free: left side is exactly **one** non-terminal. Context-sensitive/unrestricted: left side is a string with at least one non-terminal.
   - The start symbol S belongs to V.

   </blockquote>
   </details>

16. **In regular expressions, the operator '\*' stands for?** *[nipu bhai mcq 633]*  
   (a) Concatenation  
   (b) Selection  
   (c) Iteration  
   (d) Addition

   answer: c — Iteration  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Iteration.** In a regular expression, `*` is the *Kleene star*: `a*` means "repeat `a` zero or more times", which is iteration (repetition).

   **Why it is right**

   Regular expressions have three basic operations:

   - **Union (selection/choice)**: `a | b` (or `a + b`) means `a` or `b`.
   - **Concatenation**: `ab` means `a` followed by `b`. No symbol is written; the two parts are placed side by side.
   - **Kleene star (iteration)**: `a*` = {ε, a, aa, aaa, …}, where ε is the empty string.

   So the `*` operator stands for iteration (also called *closure*).

   **Why the other options are wrong**

   - (a) Concatenation is written by placing expressions next to each other, not with `*`.
   - (b) Selection (choice) is written with `|` or `+`.
   - (d) There is no "addition" operation in regular expressions; `+` there means union, or (as a superscript) one-or-more.

   **Remember for the exam**

   - Precedence of regular-expression operators: `*` (highest) > concatenation > `|` (lowest). So `ab*` = `a(b*)`, and `a|bc` = `a|(bc)`.
   - `a⁺` = `aa*` (positive closure, one or more).
   - `∅* = ε` and `ε* = ε`.
   - Regular languages are closed under union, concatenation and star.

   </blockquote>
   </details>
