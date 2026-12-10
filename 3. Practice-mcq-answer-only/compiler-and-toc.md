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

5. **How many tokens are contained in the following FORRTAN statement:** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   IF(NUMB EQ MAX) GOTO 500

   (a) 8  
   (b) 10  
   (c) 22  
   (d) 24

   answer: a — 8  
   explanation: A token is one indivisible lexical unit. Splitting the statement gives exactly 8 tokens: IF, (, NUMB, EQ, MAX, ), GOTO, 500. A token is not a character — the 24 characters of the statement collapse into these 8 units, and the blank spaces are thrown away by the scanner.

6. **Lexical analysis is also known as:** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Parsing  
   (b) Scanning  
   (c) Syntax analysis  
   (d) Semantic analysis

   answer: b — Scanning  
   explanation: Lexical analysis is the first phase of a compiler. It scans the source code character by character, groups them into tokens (like keywords, identifiers, constants, operators), and passes them to the syntax analyzer.

7. **The output of lexical analysis is:** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Intermediate code  
   (b) Tokens  
   (c) Syntax tree  
   (d) Machine code

   answer: b — Tokens  
   explanation: The lexical analyzer converts the input program into a sequence of tokens. These tokens are then used by the parser in the next phase.

8. **Which of the following is NOT a function of a lexical analyzer?** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Removing white spaces and comments  
   (b) Generating tokens  
   (c) Building parse tree  
   (d) Interfacing with symbol table

   answer: c — Building parse tree  
   explanation: Parse tree construction is done in the syntax analysis phase, not lexical analysis. The lexical analyzer only generates tokens and manages symbol tables.

9. **In analyzing the compilation of PL/I program, the term "Machine independent optimization" is associated with** *[nipu bhai mcq 610], [nipu bhai mcq 624], [nipu bhai mcq 611]*  
   (a) Recognition of basic syntactic construction through reductions.  
   (b) Recognition of basic elements and creation of uniform symbols.  
   (c) Creation of more optimal matrix  
   (d) Use of macro processor to produce more optimal assembly code

   answer: c — Creation of more optimal matrix  
   explanation: The code optimization phase [i.e. machine independent optimization] attempts to improve the intermediate code, so that faster-running machine code will result. Hence, it is associated with the creation of more optimal matrix.

10. **In analyzing the compilation of PL/I program the description "resolving symbolic address (lables) and generating machine language" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Assembly and output  
   (b) Code generation  
   (c) Storage assignment  
   (d) Syntax analysis

   answer: a — Assembly and output  
   explanation: The final phase of the compiler is the generation of target code, consisting of relocatable machine code or assembly code. Intermediate instruction are each translated into a sequence of machine instructions that perform the same task. A crucial aspect is the assignment of variables to registers.

11. **In analyzing the compilation of PL/I program the description "creation of more optimal matrix" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Assembly and output  
   (b) code generation  
   (c) Syntax analysis  
   (d) Machine independent optimization

   answer: c — Syntax analysis  
   explanation: In analysing the compilation of PL/I program the description "creation of more optimal matrix" is associated with machine independent optimization.

12. **Resolution is externally defined symbols is performed by** *[nipu bhai mcq 611], [nipu bhai mcq 625]*  
   (a) Linker  
   (b) Loader  
   (c) Compiler  
   (d) Assembler

   answer: a — Linker  
   explanation: Resolution is generally done during linking. Hence, linker does this.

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
   explanation: Simple two-pass assembler: 1. Allocates space for the literals. 2. Computers the total length of program (syntax analysis).

14. **A compiler is** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) A program that places programs into memory and prepares them for execution.  
   (b) A program that automates the translation of assembly language into machine language.  
   (c) Program that accepts a program written in a high level language and produces an object program.  
   (d) A program that appears to execute a source program as if it were machine language.

   answer: c — Program that accepts a program written in a high level language and produces an object program.  
   explanation: A compiler is a software program that accepts a program written in a high level language and generate object code.

15. **A programming language is to be designed to run on a machine that does not have a big memory. The language should** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Prefer a 2 pass compiler to a 1 pass compiler  
   (b) Prefer an interpreter to a compiler  
   (c) Not support recursion  
   (d) All of the above

   answer: d — All of the above  
   explanation: Since the programming language is to be designed to run on a machine that does not have a big memory. Therefore pass-2 (multiphase), which uses less space is preferred also instead of using a compiler we use an interpreter, which scans the program line by line hence uses less memory at compiler time for each instance. Also it does not support recursion.

16. **Pass 1** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Assign address to all statements in the program  
   (b) Save the values assigned to all labels for use in pass 2  
   (c) Perform some processing of assemble directives  
   (d) All of the above

   answer: d — All of the above  
   explanation: Pass-1 contain working of lexical analysis, syntax analysis, semantic analysis and intermediate code generation. So, assigning of address to all statements in the program, save the value assigned to all labels for use in Pass-2 and perform some processing of assemble directories are done in Pass-1.

17. **Pass 2** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Assemble instruction and generate data  
   (b) Perform processing of assembler directions not done during passi  
   (c) Write the object program and the assembly listing  
   (d) All of the above

   answer: d — All of the above  
   explanation: Pass-2 contains machine independent, code generation and machine-dependent. So, assembling instructions and generating data, perform processing of assembler directions not done during Pass-1 and writing the object program and assembly listing are done in Pass-2.

18. **The task of the lexical analysis phase is** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) To parse the source program into the basic elements or tokens of the language  
   (b) To build a literal table and an identifier table  
   (c) To build a uniform symbol table  
   (d) All of the above

   answer: d — All of the above  
   explanation: The task of lexical analysis phase is: 1. To general tokens. 2. To build literal and identifier table.

19. **Which is a permanent database in the general model of compiler?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Literal table  
   (b) Identifier table  
   (c) Terminal table  
   (d) Source code

   answer: c — Terminal table  
   explanation: Terminal table is a permanent database in the general model of compiler.

20. **The output of lexical analyser is** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) A set of regular expressions  
   (b) Syntax tree  
   (c) Set of tokens  
   (d) Strings of characters

   answer: c — Set of tokens  
   explanation: The output of lexical analyser is to generate set of tokens.

21. **A compiler which allows only the modified section of the source code to be recompiled is called as** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Incremental compiler  
   (b) Re-configurable compiler  
   (c) Dynamic compiler  
   (d) Subjective compiler

   answer: a — Incremental compiler  
   explanation: An incremental compiler is a kind of incremental computation applied to the field of compilation. An ordinary compiler build all program modules whereas an incremental compiler recompiles only those portions of a program that have been modified.

22. **Which of the following system software resides in main memory always?** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Text editor  
   (b) Assembler  
   (c) Linker  
   (d) All of these

   answer: d — All of these  
   explanation: Text editor, assembler, linker and loader are system software that resides into main memory always.

23. **Pick the machine independent phase(s) of the compiler** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Syntax analysis  
   (b) Lexical analysis  
   (c) Intermediate code generation  
   (d) All of the above

   answer: d — All of the above  
   explanation: Machine independent phases of compiler (i) Lexical analysis (ii) Syntax analysis (iii) Intermediate code generation

24. **Which of the following is used for grouping of characters into tokens?** *[nipu bhai mcq 614], [nipu bhai mcq 626], [nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Parser  
   (b) Code optimization  
   (c) Code generator  
   (d) Scanner

   answer: d — Scanner  
   explanation: Scanner is used for grouping of characters into tokens (it is same as lexical analyzer).

25. **An ideal compiler should** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Be small in size  
   (b) Produce object code that is smaller in size and executes faster  
   (c) Take less time for compiling  
   (d) All of the above

   answer: d — All of the above  
   explanation: An ideal compiler should be small in size, take less time for compiling and produce object code that is smaller in size and executes faster.

26. **Cross-compiler is a compiler** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) That generates object code for its host. machine  
   (b) Which is written in a language that is the same as the source language.  
   (c) Which is written in a language that is different from the source language.  
   (d) That runs on one machine and produces object code for another machine.

   answer: d — That runs on one machine and produces object code for another machine.  
   explanation: A cross compiler is a compiler capable of creating executable code for a platform other than the one on which the compiler is running. It is necessary to compile for multiple platforms from one machine.

27. **The output of a lexical analyzer is** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) Machine code  
   (b) Intermediate code  
   (c) A stream of tokens  
   (d) A parse tree

   answer: c — A stream of tokens  
   explanation: Lexical analysis outputs the group of related elements known as token, which is inputted to the syntax analysis phase.

28. **Which of the following strings of PASCAL language (When compiled) can definitely be said to be tokens without looking at the next input character?** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) =  
   (b) Case  
   (c) End  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)  
   explanation: In case of '=', compiler has to check the next input character because there is a token for and there is a different token for '='. Hence in case of '=', next input character need to be considered. But the tokens like 'case' and 'end are the input characters that will be considered as tokens without looking at next input characters

29. **For which of the following reasons, a compiler is preferable to an interpreter?** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) It can generate stand-alone programs that often take less time for execution.  
   (b) It is much helpful in the initial stages of program development.  
   (c) Debugging can be faster and easier.  
   (d) If one changes a statement, only that statement needs recompilation.

   answer: a — It can generate stand-alone programs that often take less time for execution.  
   explanation: Compiler compile program for one time and then that program can run on any machine without compilation. So often take less-time for execution.

30. **The cost of developing a compiler** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) Is proportional to the complexity of the source language.  
   (b) is proportional to the complexity of the architecture of the target machine.  
   (c) is proportional to the flexibility of the available instruction set.  
   (d) All of the above

   answer: d — All of the above  
   explanation: All three factors push the cost up. A richer, more complex source language needs a bigger grammar and more semantic checks; a complex target architecture makes code generation harder; and the more flexible the target instruction set, the more choices the code generator and optimizer must weigh to pick good instructions. So the answer is “All of the above”.

31. **An optimizing compiler** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) Is optimized to occupy less space  
   (b) is optimized to take less time for execution  
   (c) Optimized the code  
   (d) None of the above

   answer: c — Optimized the code  
   explanation: An optimizing compiler optimize the code.

32. **In a compiler the module that checks every character of the source text is called** *[nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) The code generator  
   (b) The code optimizer  
   (c) The lexical analyzer  
   (d) The syntax analyzer

   answer: c — The lexical analyzer  
   explanation: Lexical analysis is a phase of compiler in which a sequence of characters get converted into a group of tokens. A program or function which performs lexical analysis is called a lexical analyzer. So lexical analyzer checks every character of the source text.

33. **Type checking is normally done during** *[nipu bhai mcq 619], [nipu bhai mcq 621], [nipu bhai mcq 630], [nipu bhai mcq 632]*  
   (a) Lexical analysis  
   (b) Syntax analysis  
   (c) Syntax directed translation  
   (d) Code optimization

   answer: c — Syntax directed translation  
   explanation: Type checking verifies that a type of a construct matches that expected by its context.

34. **The parser which works from top to bottom by constructing a parse tree is:** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Bottom-up parser  
   (b) Top-down parser  
   (c) Shift-reduce parser  
   (d) Operator precedence parser

   answer: b — Top-down parser  
   explanation: Top-down parsers start from the root (start symbol) and try to derive the input string by applying productions. Example: Recursive Descent Parser, LL(1) Parser.

35. **Which parsing technique uses a stack and reduces input to start symbol?** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Top-down parsing  
   (b) Recursive descent parsing  
   (c) Bottom-up parsing  
   (d) Predictive parsing

   answer: c — Bottom-up parsing  
   explanation: Bottom-up parsers (like Shift-Reduce Parsers, LR Parsers) start from the input string (leaves) and work towards the start symbol (root).

36. **Which is not true about syntax and semantic parts of a computer language** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Syntax is generally checked by the programmer.  
   (b) Semantics is the responsibility of the programmer.  
   (c) Semantics is checked mechanically by a computer.  
   (d) Both (b) and (c) above

   answer: d — Both (b) and (c) above  
   explanation: Syntax analysis checks for the syntax of the source program while the semantic analysis, deals with checking of semantic (meaning) of the source program output by syntax analysis phase and input to semantic analysis phase. Note: The syntax checking is responsibility of the programmer while semantic analysis is checked at the runtime.

37. **Operator-precedence parsing method is a parsing method. Which of the following statement is false about it?** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   1. It is bottom-up parsing method.
   2. It must contains e-production.
   3. It doesn't contains two adjacent nonterminal symbols.

   (a) 1 only  
   (b) 2 only  
   (c) 3 only  
   (d) 1 and 3 only

   answer: b — 2 only  
   explanation: Rules of operator precedence grammar is given as: 1. It must not contain any null-production.

38. **If conversion from one type to another type is done automatically by the compiler then, it is called** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   (a) Implicit conversion  
   (b) Coercions  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  
   explanation: If compiler automatically converts one type of from to another type then it is called implicit conversion or coercions, else if not done automatically, then it is called explicit conversion.

39. **Which of the following statements is true?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) SLR parser is more powerful than LALR.  
   (b) LALR parser is more powerful than Canonical LR parser.  
   (c) Canonical LR parser is more powerful than LALR parser.  
   (d) The parsers SLR, Canonical CR, and LALR have the same power.

   answer: c — Canonical LR parser is more powerful than LALR parser.  
   explanation: The canonical LR parser is the most powerful parser that can recognize more grammars than other parsers.

40. **Aparer with the valid prefix property is and ageous because** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) It detects error as soon as possible  
   (b) It detects errors as and when they occur  
   (c) It limits the amount of erroneous output next to the next phase.  
   (d) All of the above

   answer: c — It limits the amount of erroneous output next to the next phase.  
   explanation: A parser with valid prefix property limits the amount of erroneous output passed to the next phase.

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
   explanation: S → xx W{print "1"} S → y{print "2"] W→ Sz{print "3"]

42. **Consider the following C fragment:** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   for (int x = 0; x<= n ;x++)
   Which type of error detected by the compiler or the above code?

   (a) Lexical error  
   (b) Syntactic error  
   (c) Semantic error  
   (d) Logical error

   answer: b — Syntactic error  
   explanation: Although the statement (fro) (int x = 0; → syntax error (x < = n); x++) → logical error Has both syntax and logical error But, it will result in syntax error.

43. **Recursive decent parsing belongs to the class of** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Predictive parsing  
   (b) Top-down parsing  
   (d) None of the above

   answer: b — Top-down parsing  
   explanation: ![Parsing types](images/compiler-p623-q81-parsing-types.jpg)

44. **The bottom-up parsing method is also called** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Recursive descent parsing  
   (b) Shiftreduce parsing  
   (c) Predictive parsing  
   (d) None of the above

   answer: b — Shiftreduce parsing  
   explanation: The bottom up parsing method is also called shift reduce parsing.

45. **The top-down parsing method is also called** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Recursive descent parsing  
   (b) Shift reduce parsing  
   (c) Operator precedence parsing  
   (d) None of the above

   answer: a — Recursive descent parsing  
   explanation: The top-down parsing method is also called as recursive descent parsing.

46. **The parsing technique that avoids backtracking is** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Top-down parsing  
   (c) Predictive parsing  
   (d) Recursive-descent parsing

   answer: a — Top-down parsing  
   explanation: The predictive parser i.e. LL(1) parser are avoid back tracking.

47. **A ________ is a string of characters which form a syntactic unit.** *[nipu bhai mcq 633]*  
   (a) Lexeme  
   (b) Lex  
   (c) Lexeme & Lex  
   (d) None of the mentioned

   answer: a — Lexeme  
   explanation: A lexeme is the actual string of characters in the source program that forms one syntactic unit, for example the characters c-o-u-n-t or 3-1-4. The scanner reads a lexeme and reports it as a token (the token is the category, the lexeme is the concrete text). Lex is a tool used to generate scanners, not a piece of the source text.

48. **Which parsing method constructs the parse tree from the root towards the leaves?** *[nipu bhai mcq 634]*  
   (a) Bottom-up parsing  
   (b) Top-down parsing  
   (c) Shift-reduce parsing  
   (d) Operator-precedence parsing

   answer: b — Top-down parsing  
   explanation: Top-down parsing starts at the start symbol (the root of the parse tree) and expands productions downward until it reaches the terminals at the leaves — recursive descent and LL(1) parsing work this way. Bottom-up methods such as shift-reduce and operator-precedence parsing do the opposite: they begin with the input tokens at the leaves and reduce upward to the root.

49. **A computer program that converts an entire program into machine language is called a/an** *[nipu bhai mcq 716]*  
   (a) inte[unclear]eter  
   (b) simulator  
   (c) compiler  
   (d) commander

   answer: c — compiler  
   explanation: A Compiler is a computer program that translates code written in a high level language to a lower level language, object/machine code.

50. **A computer program that translates one program instructions at a time into machine language is called a/an** *[nipu bhai mcq 717]*  
   (a) interpreter  
   (b) CPU  
   (c) compiler  
   (d) simulator

   answer: a — interpreter  
   explanation: An interpreter translates and executes the source program one statement at a time, so an error stops it at that line. A compiler is different: it translates the whole program into machine code first and only then runs it.

51. **C programs are converted into machine language with the help of ______.** *[nipu bhai mcq 719]*  
   (a) An Editor  
   (b) A compiler  
   (c) An operating system  
   (d) None of the above

   answer: b — A compiler  
   explanation: The following are the phases through which our program passes before being transformed into an executable form: ▪ Preprocessor ▪ Compiler ▪ Assembler ▪ Linker

52. **A lexical analyzer uses which of the following techniques to recognize tokens?** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Context-free grammar  
   (b) Deterministic finite automata (DFA)  
   (c) Pushdown automata  
   (d) Context-sensitive grammar

   answer: b — Deterministic finite automata (DFA)  
   explanation: Lexical analyzers typically use regular expressions to define tokens, which can be implemented using Finite Automata (NFA/DFA).

53. **Consider the left-recursive grammar:** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   S → Aa | b
   A → Ac | bd
   When the left recursion is removed, the grammar will become equivalent to the grammar.

   (a) S → BA′, A → c | da  
   (b) S → Aa | b, A → ad | bd | CA  
   (c) S → Aa | b, A → Ac | Aad | bd  
   (d) S → Aa | b, A → bdA′, A → cA′ | e

   answer: d — S → Aa | b, A → bdA′, A → cA′ | e  
   explanation: S → Aa | b A → Ac | bd Here, A → Ac has left recursion removing it we have A → bd A′ A′ → cA′ So, the resultant grammar is S → Aa | b S → bd A′ A′ → cA′ | ∈

54. **Left factoring is the process of factoring out the common** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Prefixed of alternates.  
   (b) Suffixes of alternates  
   (c) Predictive parsing  
   (d) None of the above

   answer: d — None of the above  
   explanation: Left factoring is the process of removing the non- determinism from the grammar by factoring out the common prefixes of the alternates.

55. **Which of the following derivations does a top- down parser use while parsing as input string? The input is assumed to be scanned in left to right order** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   (a) Left most derivation  
   (b) Left most derivation traced out in reverse  
   (c) Right most derivation  
   (d) Right most derivation traced out in reverse

   answer: a — Left most derivation  
   explanation: Top down parser uses left to right, left most derivation.

56. **Which of the following parsers is the most powerful?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) Operator-precedence  
   (b) Canonical LR  
   (c) LALR  
   (d) SLR

   answer: b — Canonical LR  
   explanation: CLR > LALR > SLR

57. **Handle pruning is the technique used to obtain** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) Canonical derivation sequence  
   (b) Canonical reduction sequence  
   (c) Both (a) and (b) above  
   (d) None of the above

   answer: b — Canonical reduction sequence  
   explanation: A handle of a right sentential from t is a production aa-Band a position of t where the string may be found and replaced by a to produce the previous right serial from a right most derivation of Y.

58. **Islands for** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Left to right  
   (b) Left to right reduction  
   (c) Right to left  
   (d) Left to right and right most derivation in reverse

   answer: d — Left to right and right most derivation in reverse  
   explanation: LR stands for bottom to up parsing L → Left to right R → Right most derivation in reverse

59. **Which of the following pairs is the most powerful?** *[nipu bhai mcq 633]*  
   (a) SLR, LALR  
   (b) Canonical LR ,LALR  
   (c) SLR canonical LR  
   (d) LALR canonical LR

   answer: c — SLR canonical LR  
   explanation: parser algorithm is simple.

60. **Which file is a sequence of bytes organized into blocks understandable by the system's linker?** *[nipu bhai mcq 578]*  
   (a) object file  
   (b) source file  
   (c) executable file  
   (d) text file

   answer: a — object file  
   explanation: An object file is a sequence of bytes organised into blocks that the system's linker understands; it is what the compiler produces before linking.

61. **Which of the following class of statement usually produces no executable code when compiled?** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Declaration statements  
   (b) Assignment statements  
   (c) Input and output statements  
   (d) Structural statements

   answer: d — Structural statements  
   explanation: Structured statements usually produces no executable code when compiled.

62. **A garbage is** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) Unallocated storage  
   (b) Allocated storage with all access paths to it destroyed  
   (c) Allocated storage  
   (d) Uninitialized storage

   answer: b — Allocated storage with all access paths to it destroyed  
   explanation: A garbage is allocated storage with all access path to it destroyed i.e. memory which was previously assigned to is now not available for used.

63. **In some programming languages, an identifier is permitted to be a letter followed by any number of further letters or digits. Given that** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   D = {1, 2, 3, 4, 5, 6, 7, 8, 9, 0}
   and, L = {a, A, b, B, c, C... z, Z}
   Which of the following expressions below defines an identifier?

   (a) (L∪D)\*  
   (b) L(L ∪ D)\*  
   (c) (L.D)\*  
   (d) L.(L.D)\*

   answer: b — L(L ∪ D)\*  
   explanation: Since, the necessary condition for an identifier is that it must starts with letter. After that any number of letter and digits can Occur. Hence, the correct expression is ⇒ L(L ∪ D)\*

64. **Consider the following statements:** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   S₁ : The set of string described by a rule is called pattern associated with the token.
   S₂ : A lexeme is a sequence of character in the source program that is matched by pattern for a token.
   Which of the above statements is/are true?

   (a) Both S, and S. are true  
   (b) S, is true S, is false  
   (c) S is true S, is false  
   (d) Both S. and S. are false

   answer: c — S is true S, is false  
   explanation: The set of string described by a rule is called grammar. A lexeme is a sequence of character in the source program that is matched by pattern or a token.

65. **Given the following expression grammar:** *[nipu bhai mcq 618], [nipu bhai mcq 630]*  
   E → E*F | F + E | F
   F → F F | d
   Which of the following is true?

   (a) \*has higher precedence than +  
   (b) – has higher precedence than\*  
   (c) + and -have same precedence  
   (d) + has higher precedence than\*

   answer: b — – has higher precedence than\*  
   explanation: E → E \* F|F + E|F F → F – F|id The operator at the bottom of the grammar reduction has the higher priority than the top level. Here, | | | |---|---| | id | Decreasing priority | | – | ↓ | | \*,+ | |

66. **In some programming languages an identifier is permitted to be a letter followed by any number of letters or digits. If L and D denotes the sets of letters and digits respectively. Which of the following expression defines an identifier?** *[nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) (L + D)+  
   (b) L(L + D)\*  
   (c) (L.D)\*  
   (d) L(L.D)\*

   answer: b — L(L + D)\*  
   explanation: L: Set of letters D: Set of digits Identifier letter (letter or digit)\* Identifier L(L + D)\*

67. **Which of the following grammar is LR(1)?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) A → a Aa, A → bAb, A → a, A → a  
   (b) A → a Aa, A → aAb, A → c  
   (c) A → A + A, A → a  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  
   explanation: If we create LL(1) items, we will find out that (a) and (b) both are LR(1).

68. **The value of k, in LR(K) cannot be** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) 0  
   (b) 1  
   (c) 2  
   (d) None of these

   answer: d — None of these  
   explanation: The value of kin LR(K) represents the number of look ahead symbols needed for recognization of the language symbols generated by the given grammar. It can be 0, 1, 2 or more.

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
   explanation: 3 – 2\*4 $ 2 $ 3 = (((3 – 2)\*4) $ 2) $ 3 = ((14) $ 2) $ 3 = (4 $ 2) $ 3 = 16³ =4096

70. **Which of the following symbols table implementation is based on the property of locality of reference?** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) Hash table  
   (b) Search tree  
   (c) Self-organizing list  
   (d) Linear list

   answer: c — Self-organizing list  
   explanation: A self-organizing list is a list that reorders its element based on some self-organizing heuristic to improve average access time. It takes nearly constant time for element access in the best case.

71. **Consider a syntax directed translation scheme. If the value of an attribute of a node is a function of the attributes of its children, then the attribute is called a** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Canonical attribute  
   (b) Synthesized attribute  
   (c) Inherited attribute  
   (d) None of the above

   answer: a — Canonical attribute  
   explanation: A synthesized attribute is an attribute of the non- terminal on the left-hand-side of a production. These attributes represent information that is being passed yp by the parse tree.

72. **Which table is a permanent data bases that has an entry for each terminal symbol?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Terminal table  
   (b) Literal table  
   (c) Identifier table  
   (d) Reductions

   answer: a — Terminal table  
   explanation: Terminal table is permanent database that has an entry for each terminal symbol.

73. **Which of the following are language processors?** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Assembler  
   (b) compilers  
   (c) Interpreters  
   (d) All of these

   answer: a — Assembler  
   explanation: Assembler is a language processor to process assembly language.

74. **The disadvantage of "compile and go" loading schemes** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) A portion of memory is wasted because the core occupied by the assembler is unavailable to the object program  
   (b) It is necessary to retranslate the user's program deck every time it is run.  
   (c) It is difficult to handle multiple segments, especially if the source programs are in different language and to produce orderly modular programs  
   (d) All of the above

   answer: b — It is necessary to retranslate the user's program deck every time it is run.  
   explanation: Compile and go systems is a programming language processor in which the compilation, assembly or link steps are not separated from program execution. The intermediate forms the program are generally kept in primary memory and not saved to the file system.

## Automata & Formal Languages (16)

1. **Context-free Grammar (CFG) can be recognized by** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Finite State automata  
   (b) 2-way linear bounded automata  
   (c) Push down automata  
   (d) Both (b) and (c) above

   answer: d — Both (b) and (c) above  
   explanation: Any higher power machine can recognize its lower class language CFGS can be recognized by push-down automata or a 2-way LBA or higher.

2. **Which of the following statements is false?** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) A sentence of a grammar should be derivable from the start state.  
   (b) A sentence of a grammar should be frontie of a derivation tree, in which the root node has the start state as the label.  
   (c) A sentence of a grammar is a sentential from without any terminals.  
   (d) Two different grammars may generate the same language

   answer: c — A sentence of a grammar is a sentential from without any terminals.  
   explanation: A sentence is the yield of the sentencial form generated by the grammar. It must terminate to a terminal. Hence, aBcd, aB, Da are not sentence But, abcde, abbc are sentence

3. **A given grammar is said to be ambiguous if** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   (a) Two or more productions have the same non- terminal on the left hand side.  
   (b) A derivation tree has more than one associated sentence.  
   (c) There is a sentence with more than one derivation tree corresponding to it.  
   (d) Brackets are not present in the grammar.

   answer: c — There is a sentence with more than one derivation tree corresponding to it.  
   explanation: A given grammar is ambiguous if there exists. "string" with more than one derivation tree corresponding to it.

4. **Maximum number of states of a DFA converted from an NFA with n states is?** *[nipu bhai mcq 633]*  
   (a) n  
   (b) n²  
   (c) 2n  
   (d) None of the mentioned

   answer: c — 2n  
   explanation: Take the NFA with states {qo,q1}, alphabet Σ={a}, initial state q0, transitions δ(q0,(a)=q0, δ(q0,(a)=q1 and final state q1. It generates the same language as the DFA with the same set of states and alphabet, but transitions δ(q0,(a)=q1 and δ(q1,(a)=q1.

5. **A language accepted by Deterministic Push down automata is closed under which of the following?** *[nipu bhai mcq 633]*  
   (a) Complement  
   (b) Union  
   (c) All of the mentioned  
   (d) None of the mentioned

   answer: a — Complement  
   explanation: Deterministic Context free languages(one accepted by PDA by final state), are drastically different from the context free languages. For example they are closed under complementation and not union.

6. **The maximum number of transition which can be performed over a state in a DFA?** *[nipu bhai mcq 633]*  
   Σ= {a, b, c}

   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: The maximum number of transitions which a DFA allows for a language is the number of elements the transitions constitute.

7. **Mealy and Moore machine can be categorized as:** *[nipu bhai mcq 633]*  
   (a) Inducers  
   (b) Transducers  
   (c) Turing Machines  
   (d) Linearly Bounder Automata

   answer: b — Transducers  
   explanation: They are collectively known as Transducers.

8. **Grammar that produce more than one Parse tree for same sentence is ________** *[nipu bhai mcq 633]*  
   (a) Ambiguous  
   (b) Unambiguous  
   (c) Complementation  
   (d) Concatenation Intersection

   answer: a — Ambiguous  
   explanation: An ambiguous grammar is one for which there is more than one parse tree for a single sentence.

9. **Automaton accepting the regular expression of any number of a's is ________** *[nipu bhai mcq 634]*  
   (a) a\*  
   (b) ab\*  
   (c) (a/(b)\*  
   (d) a\*b\*c

   answer: a — a\*  
   explanation: It gives any number of a's.

10. **Which of the following is the most general phase structured grammar?** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Regular  
   (b) Context free  
   (c) Context sensitive  
   (d) None of the above

   answer: c — Context sensitive  
   explanation: Type grammar can be represented as S → A where, S ∈ V⁺ A ∈ (V∪T)\* It is the most general phase structured grammar.

11. **Which of the following grammars are not phase-structured?** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Regular  
   (b) Context free grammars  
   (c) Context sensitive  
   (d) None of the above

   answer: d — None of the above  
   explanation: Phase structure grammar has form such that every production of from d→ B, where d→ is non-empty set of terminals non-terminals and B is set of terminals/non-terminals with empty string. So, regular, CFL, CSL are phase structured grammars.

12. **A language L is defined by L = {xⁿyⁿ | n ≥ 1}** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   Which of the following definitions generates the same language as L?

   (a) E → xEy|xy  
   (b) (xy) | (xxyy)  
   (c) x⁺ y⁺  
   (d) All of these

   answer: a — E → xEy|xy  
   explanation: L = {xⁿ yⁿ | n ≥ 1} Only option (a) correctly checks for the number of x equals to number of y with a minimum of r = y = 1.

13. **If w is a string of terminals and A, B are the non-terminals, then which of the following are right-linear grammars?** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) A → Bw  
   (b) A → Bw|w  
   (c) A → wB|w  
   (d) None of these

   answer: c — A → wB|w  
   explanation: A right linear grammar is of the type S → aA|a S ∈ V a ∈ T A ∈ V Hence, Sand A are single variables.

14. **The grammar E → E + E** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   E → E*E|a. is

   (a) Ambiguous  
   (b) Unambiguous  
   (c) Depends on the given sentence  
   (d) None of the above

   answer: a — Ambiguous  
   explanation: a \* a + a Since, two parse trees are possible. Hence, grammar is ambiguous.

15. **A grammar will be meaningless** *[nipu bhai mcq 621], [nipu bhai mcq 632]*  
   (a) If terminal set and non-terminal set are not disjoint.  
   (b) If the left handside of a production has a single terminal.  
   (c) If the left handside of a production has no non-terminal.  
   (d) All of the above

   answer: d — All of the above  
   explanation: If terminal set and the non-terminal set both are disjoint, then there will no meaning of grammar because another could be produced out of that grammar.

16. **In regular expressions, the operator '\*' stands for?** *[nipu bhai mcq 633]*  
   (a) Concatenation  
   (b) Selection  
   (c) Iteration  
   (d) Addition

   answer: c — Iteration  
   explanation: In a regular expression the star is the Kleene closure operator: a\* means “repeat a zero or more times”, so it stands for iteration. Concatenation is written by placing two expressions side by side (ab), and selection (choice) is written with | or +, not with \*.
