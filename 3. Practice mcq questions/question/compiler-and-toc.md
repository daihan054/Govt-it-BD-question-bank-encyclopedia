<!-- TOC START -->
**Table of Contents** — 2 subtopics · 90 questions

MCQ **practice questions** for **Compiler & Theory of Computation** — questions and options only. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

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

2. **Which compiler phase converts source code into tokens?** *[nipu bhai mcq clouditorg exam]*  
   (a) Semantic analysis  
   (b) Code generation  
   (c) Lexical analysis  
   (d) Syntax analysis

3. **The output of the syntax analysis phase is:** *[nipu bhai mcq clouditorg exam]*  
   (a) Symbol table only  
   (b) Parse tree  
   (c) Machine code  
   (d) Token stream

4. **A missing semicolon in a C program is detected during:** *[nipu bhai mcq clouditorg exam]*  
   (a) Code optimization  
   (b) Syntax analysis  
   (c) Linking  
   (d) Lexical analysis

5. **How many tokens are contained in the following FORRTAN statement:** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   IF(NUMB EQ MAX) GOTO 500

   (a) 8  
   (b) 10  
   (c) 22  
   (d) 24

6. **Lexical analysis is also known as:** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Parsing  
   (b) Scanning  
   (c) Syntax analysis  
   (d) Semantic analysis

7. **The output of lexical analysis is:** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Intermediate code  
   (b) Tokens  
   (c) Syntax tree  
   (d) Machine code

8. **Which of the following is NOT a function of a lexical analyzer?** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Removing white spaces and comments  
   (b) Generating tokens  
   (c) Building parse tree  
   (d) Interfacing with symbol table

9. **In analyzing the compilation of PL/I program, the term "Machine independent optimization" is associated with** *[nipu bhai mcq 610], [nipu bhai mcq 624], [nipu bhai mcq 611]*  
   (a) Recognition of basic syntactic construction through reductions.  
   (b) Recognition of basic elements and creation of uniform symbols.  
   (c) Creation of more optimal matrix  
   (d) Use of macro processor to produce more optimal assembly code

10. **In analyzing the compilation of PL/I program the description "resolving symbolic address (lables) and generating machine language" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Assembly and output  
   (b) Code generation  
   (c) Storage assignment  
   (d) Syntax analysis

11. **In analyzing the compilation of PL/I program the description "creation of more optimal matrix" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Assembly and output  
   (b) code generation  
   (c) Syntax analysis  
   (d) Machine independent optimization

12. **Resolution is externally defined symbols is performed by** *[nipu bhai mcq 611], [nipu bhai mcq 625]*  
   (a) Linker  
   (b) Loader  
   (c) Compiler  
   (d) Assembler

13. **A simple two-pass assembler does which of the following in the first pass?** *[nipu bhai mcq 611], [nipu bhai mcq 625]*  
   1. It allocates space for the literals.
   2. It computes the total length of the program.
   3. It builds the symbol table for the symbols and their values.
   4. It generates code for all the load and stores register instruction.

   (a) 1 only  
   (b) 1 and 2  
   (c) 1, 2 and 3  
   (d) 4 only

14. **A compiler is** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) A program that places programs into memory and prepares them for execution.  
   (b) A program that automates the translation of assembly language into machine language.  
   (c) Program that accepts a program written in a high level language and produces an object program.  
   (d) A program that appears to execute a source program as if it were machine language.

15. **A programming language is to be designed to run on a machine that does not have a big memory. The language should** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Prefer a 2 pass compiler to a 1 pass compiler  
   (b) Prefer an interpreter to a compiler  
   (c) Not support recursion  
   (d) All of the above

16. **Pass 1** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Assign address to all statements in the program  
   (b) Save the values assigned to all labels for use in pass 2  
   (c) Perform some processing of assemble directives  
   (d) All of the above

17. **Pass 2** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Assemble instruction and generate data  
   (b) Perform processing of assembler directions not done during passi  
   (c) Write the object program and the assembly listing  
   (d) All of the above

18. **The task of the lexical analysis phase is** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) To parse the source program into the basic elements or tokens of the language  
   (b) To build a literal table and an identifier table  
   (c) To build a uniform symbol table  
   (d) All of the above

19. **Which is a permanent database in the general model of compiler?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Literal table  
   (b) Identifier table  
   (c) Terminal table  
   (d) Source code

20. **The output of lexical analyser is** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) A set of regular expressions  
   (b) Syntax tree  
   (c) Set of tokens  
   (d) Strings of characters

21. **A compiler which allows only the modified section of the source code to be recompiled is called as** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Incremental compiler  
   (b) Re-configurable compiler  
   (c) Dynamic compiler  
   (d) Subjective compiler

22. **Which of the following system software resides in main memory always?** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Text editor  
   (b) Assembler  
   (c) Linker  
   (d) All of these

23. **Pick the machine independent phase(s) of the compiler** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Syntax analysis  
   (b) Lexical analysis  
   (c) Intermediate code generation  
   (d) All of the above

24. **Which of the following is used for grouping of characters into tokens?** *[nipu bhai mcq 614], [nipu bhai mcq 626], [nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Parser  
   (b) Code optimization  
   (c) Code generator  
   (d) Scanner

25. **An ideal compiler should** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Be small in size  
   (b) Produce object code that is smaller in size and executes faster  
   (c) Take less time for compiling  
   (d) All of the above

26. **Cross-compiler is a compiler** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) That generates object code for its host. machine  
   (b) Which is written in a language that is the same as the source language.  
   (c) Which is written in a language that is different from the source language.  
   (d) That runs on one machine and produces object code for another machine.

27. **The output of a lexical analyzer is** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) Machine code  
   (b) Intermediate code  
   (c) A stream of tokens  
   (d) A parse tree

28. **Which of the following strings of PASCAL language (When compiled) can definitely be said to be tokens without looking at the next input character?** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) =  
   (b) Case  
   (c) End  
   (d) Both (b) and (c)

29. **For which of the following reasons, a compiler is preferable to an interpreter?** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) It can generate stand-alone programs that often take less time for execution.  
   (b) It is much helpful in the initial stages of program development.  
   (c) Debugging can be faster and easier.  
   (d) If one changes a statement, only that statement needs recompilation.

30. **The cost of developing a compiler** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) Is proportional to the complexity of the source language.  
   (b) is proportional to the complexity of the architecture of the target machine.  
   (c) is proportional to the flexibility of the available instruction set.  
   (d) All of the above

31. **An optimizing compiler** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) Is optimized to occupy less space  
   (b) is optimized to take less time for execution  
   (c) Optimized the code  
   (d) None of the above

32. **In a compiler the module that checks every character of the source text is called** *[nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) The code generator  
   (b) The code optimizer  
   (c) The lexical analyzer  
   (d) The syntax analyzer

33. **Type checking is normally done during** *[nipu bhai mcq 619], [nipu bhai mcq 621], [nipu bhai mcq 630], [nipu bhai mcq 632]*  
   (a) Lexical analysis  
   (b) Syntax analysis  
   (c) Syntax directed translation  
   (d) Code optimization

34. **The parser which works from top to bottom by constructing a parse tree is:** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Bottom-up parser  
   (b) Top-down parser  
   (c) Shift-reduce parser  
   (d) Operator precedence parser

35. **Which parsing technique uses a stack and reduces input to start symbol?** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Top-down parsing  
   (b) Recursive descent parsing  
   (c) Bottom-up parsing  
   (d) Predictive parsing

36. **Which is not true about syntax and semantic parts of a computer language** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Syntax is generally checked by the programmer.  
   (b) Semantics is the responsibility of the programmer.  
   (c) Semantics is checked mechanically by a computer.  
   (d) Both (b) and (c) above

37. **Operator-precedence parsing method is a parsing method. Which of the following statement is false about it?** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   1. It is bottom-up parsing method.
   2. It must contains e-production.
   3. It doesn't contains two adjacent nonterminal symbols.

   (a) 1 only  
   (b) 2 only  
   (c) 3 only  
   (d) 1 and 3 only

38. **If conversion from one type to another type is done automatically by the compiler then, it is called** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   (a) Implicit conversion  
   (b) Coercions  
   (c) Both (a) and (b)  
   (d) None of these

39. **Which of the following statements is true?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) SLR parser is more powerful than LALR.  
   (b) LALR parser is more powerful than Canonical LR parser.  
   (c) Canonical LR parser is more powerful than LALR parser.  
   (d) The parsers SLR, Canonical CR, and LALR have the same power.

40. **Aparer with the valid prefix property is and ageous because** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) It detects error as soon as possible  
   (b) It detects errors as and when they occur  
   (c) It limits the amount of erroneous output next to the next phase.  
   (d) All of the above

41. **A shift-reduce parser carnes out the actions specified within braces immediately after reducing, with the corresponding rule of the grammar.** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   S → xxW{print "1"}
   S → print "2"]
   W → Sz[print "3"]
   What is the translation of "xxxxyzz"?

   (a) 11231  
   (b) 11233  
   (c) 23131  
   (d) 23321

42. **Consider the following C fragment:** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   for (int x = 0; x<= n ;x++)
   Which type of error detected by the compiler or the above code?

   (a) Lexical error  
   (b) Syntactic error  
   (c) Semantic error  
   (d) Logical error

43. **Recursive decent parsing belongs to the class of** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Predictive parsing  
   (b) Top-down parsing  
   (d) None of the above

44. **The bottom-up parsing method is also called** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Recursive descent parsing  
   (b) Shiftreduce parsing  
   (c) Predictive parsing  
   (d) None of the above

45. **The top-down parsing method is also called** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Recursive descent parsing  
   (b) Shift reduce parsing  
   (c) Operator precedence parsing  
   (d) None of the above

46. **The parsing technique that avoids backtracking is** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Top-down parsing  
   (c) Predictive parsing  
   (d) Recursive-descent parsing

47. **A ________ is a string of characters which form a syntactic unit.** *[nipu bhai mcq 633]*  
   (a) Lexeme  
   (b) Lex  
   (c) Lexeme & Lex  
   (d) None of the mentioned

48. **Which parsing method constructs the parse tree from the root towards the leaves?** *[nipu bhai mcq 634]*  
   (a) Bottom-up parsing  
   (b) Top-down parsing  
   (c) Shift-reduce parsing  
   (d) Operator-precedence parsing

49. **A computer program that converts an entire program into machine language is called a/an** *[nipu bhai mcq 716]*  
   (a) inte[unclear]eter  
   (b) simulator  
   (c) compiler  
   (d) commander

50. **A computer program that translates one program instructions at a time into machine language is called a/an** *[nipu bhai mcq 717]*  
   (a) interpreter  
   (b) CPU  
   (c) compiler  
   (d) simulator

51. **C programs are converted into machine language with the help of ______.** *[nipu bhai mcq 719]*  
   (a) An Editor  
   (b) A compiler  
   (c) An operating system  
   (d) None of the above

52. **A lexical analyzer uses which of the following techniques to recognize tokens?** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Context-free grammar  
   (b) Deterministic finite automata (DFA)  
   (c) Pushdown automata  
   (d) Context-sensitive grammar

53. **Consider the left-recursive grammar:** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   S → Aa | b
   A → Ac | bd
   When the left recursion is removed, the grammar will become equivalent to the grammar.

   (a) S → BA′, A → c | da  
   (b) S → Aa | b, A → ad | bd | CA  
   (c) S → Aa | b, A → Ac | Aad | bd  
   (d) S → Aa | b, A → bdA′, A → cA′ | e

54. **Left factoring is the process of factoring out the common** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Prefixed of alternates.  
   (b) Suffixes of alternates  
   (c) Predictive parsing  
   (d) None of the above

55. **Which of the following derivations does a top- down parser use while parsing as input string? The input is assumed to be scanned in left to right order** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   (a) Left most derivation  
   (b) Left most derivation traced out in reverse  
   (c) Right most derivation  
   (d) Right most derivation traced out in reverse

56. **Which of the following parsers is the most powerful?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) Operator-precedence  
   (b) Canonical LR  
   (c) LALR  
   (d) SLR

57. **Handle pruning is the technique used to obtain** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) Canonical derivation sequence  
   (b) Canonical reduction sequence  
   (c) Both (a) and (b) above  
   (d) None of the above

58. **Islands for** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Left to right  
   (b) Left to right reduction  
   (c) Right to left  
   (d) Left to right and right most derivation in reverse

59. **Which of the following pairs is the most powerful?** *[nipu bhai mcq 633]*  
   (a) SLR, LALR  
   (b) Canonical LR ,LALR  
   (c) SLR canonical LR  
   (d) LALR canonical LR

60. **Which file is a sequence of bytes organized into blocks understandable by the system's linker?** *[nipu bhai mcq 578]*  
   (a) object file  
   (b) source file  
   (c) executable file  
   (d) text file

61. **Which of the following class of statement usually produces no executable code when compiled?** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Declaration statements  
   (b) Assignment statements  
   (c) Input and output statements  
   (d) Structural statements

62. **A garbage is** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) Unallocated storage  
   (b) Allocated storage with all access paths to it destroyed  
   (c) Allocated storage  
   (d) Uninitialized storage

63. **In some programming languages, an identifier is permitted to be a letter followed by any number of further letters or digits. Given that** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   D = {1, 2, 3, 4, 5, 6, 7, 8, 9, 0}
   and, L = {a, A, b, B, c, C... z, Z}
   Which of the following expressions below defines an identifier?

   (a) (L∪D)\*  
   (b) L(L ∪ D)\*  
   (c) (L.D)\*  
   (d) L.(L.D)\*

64. **Consider the following statements:** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   S₁ : The set of string described by a rule is called pattern associated with the token.
   S₂ : A lexeme is a sequence of character in the source program that is matched by pattern for a token.
   Which of the above statements is/are true?

   (a) Both S, and S. are true  
   (b) S, is true S, is false  
   (c) S is true S, is false  
   (d) Both S. and S. are false

65. **Given the following expression grammar:** *[nipu bhai mcq 618], [nipu bhai mcq 630]*  
   E → E*F | F + E | F
   F → F F | d
   Which of the following is true?

   (a) \*has higher precedence than +  
   (b) – has higher precedence than\*  
   (c) + and -have same precedence  
   (d) + has higher precedence than\*

66. **In some programming languages an identifier is permitted to be a letter followed by any number of letters or digits. If L and D denotes the sets of letters and digits respectively. Which of the following expression defines an identifier?** *[nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) (L + D)+  
   (b) L(L + D)\*  
   (c) (L.D)\*  
   (d) L(L.D)\*

67. **Which of the following grammar is LR(1)?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) A → a Aa, A → bAb, A → a, A → a  
   (b) A → a Aa, A → aAb, A → c  
   (c) A → A + A, A → a  
   (d) Both (a) and (b)

68. **The value of k, in LR(K) cannot be** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) 0  
   (b) 1  
   (c) 2  
   (d) None of these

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

70. **Which of the following symbols table implementation is based on the property of locality of reference?** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) Hash table  
   (b) Search tree  
   (c) Self-organizing list  
   (d) Linear list

71. **Consider a syntax directed translation scheme. If the value of an attribute of a node is a function of the attributes of its children, then the attribute is called a** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Canonical attribute  
   (b) Synthesized attribute  
   (c) Inherited attribute  
   (d) None of the above

72. **Which table is a permanent data bases that has an entry for each terminal symbol?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Terminal table  
   (b) Literal table  
   (c) Identifier table  
   (d) Reductions

73. **Which of the following are language processors?** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Assembler  
   (b) compilers  
   (c) Interpreters  
   (d) All of these

74. **The disadvantage of "compile and go" loading schemes** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) A portion of memory is wasted because the core occupied by the assembler is unavailable to the object program  
   (b) It is necessary to retranslate the user's program deck every time it is run.  
   (c) It is difficult to handle multiple segments, especially if the source programs are in different language and to produce orderly modular programs  
   (d) All of the above

## Automata & Formal Languages (16)

1. **Context-free Grammar (CFG) can be recognized by** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Finite State automata  
   (b) 2-way linear bounded automata  
   (c) Push down automata  
   (d) Both (b) and (c) above

2. **Which of the following statements is false?** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) A sentence of a grammar should be derivable from the start state.  
   (b) A sentence of a grammar should be frontie of a derivation tree, in which the root node has the start state as the label.  
   (c) A sentence of a grammar is a sentential from without any terminals.  
   (d) Two different grammars may generate the same language

3. **A given grammar is said to be ambiguous if** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   (a) Two or more productions have the same non- terminal on the left hand side.  
   (b) A derivation tree has more than one associated sentence.  
   (c) There is a sentence with more than one derivation tree corresponding to it.  
   (d) Brackets are not present in the grammar.

4. **Maximum number of states of a DFA converted from an NFA with n states is?** *[nipu bhai mcq 633]*  
   (a) n  
   (b) n²  
   (c) 2n  
   (d) None of the mentioned

5. **A language accepted by Deterministic Push down automata is closed under which of the following?** *[nipu bhai mcq 633]*  
   (a) Complement  
   (b) Union  
   (c) All of the mentioned  
   (d) None of the mentioned

6. **The maximum number of transition which can be performed over a state in a DFA?** *[nipu bhai mcq 633]*  
   Σ= {a, b, c}

   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

7. **Mealy and Moore machine can be categorized as:** *[nipu bhai mcq 633]*  
   (a) Inducers  
   (b) Transducers  
   (c) Turing Machines  
   (d) Linearly Bounder Automata

8. **Grammar that produce more than one Parse tree for same sentence is ________** *[nipu bhai mcq 633]*  
   (a) Ambiguous  
   (b) Unambiguous  
   (c) Complementation  
   (d) Concatenation Intersection

9. **Automaton accepting the regular expression of any number of a's is ________** *[nipu bhai mcq 634]*  
   (a) a\*  
   (b) ab\*  
   (c) (a/(b)\*  
   (d) a\*b\*c

10. **Which of the following is the most general phase structured grammar?** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Regular  
   (b) Context free  
   (c) Context sensitive  
   (d) None of the above

11. **Which of the following grammars are not phase-structured?** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Regular  
   (b) Context free grammars  
   (c) Context sensitive  
   (d) None of the above

12. **A language L is defined by L = {xⁿyⁿ | n ≥ 1}** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   Which of the following definitions generates the same language as L?

   (a) E → xEy|xy  
   (b) (xy) | (xxyy)  
   (c) x⁺ y⁺  
   (d) All of these

13. **If w is a string of terminals and A, B are the non-terminals, then which of the following are right-linear grammars?** *[nipu bhai mcq 617], [nipu bhai mcq 629]*  
   (a) A → Bw  
   (b) A → Bw|w  
   (c) A → wB|w  
   (d) None of these

14. **The grammar E → E + E** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   E → E*E|a. is

   (a) Ambiguous  
   (b) Unambiguous  
   (c) Depends on the given sentence  
   (d) None of the above

15. **A grammar will be meaningless** *[nipu bhai mcq 621], [nipu bhai mcq 632]*  
   (a) If terminal set and non-terminal set are not disjoint.  
   (b) If the left handside of a production has a single terminal.  
   (c) If the left handside of a production has no non-terminal.  
   (d) All of the above

16. **In regular expressions, the operator '\*' stands for?** *[nipu bhai mcq 633]*  
   (a) Concatenation  
   (b) Selection  
   (c) Iteration  
   (d) Addition
