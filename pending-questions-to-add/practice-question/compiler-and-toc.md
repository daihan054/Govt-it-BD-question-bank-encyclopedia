<!-- TOC START -->
**Table of Contents** — 3 subtopics · 80 questions

MCQ **practice questions** for **Compiler & Theory of Computation**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Compiler Design (57)](#compiler-design-57)
- [Automata & Formal Languages (18)](#automata--formal-languages-18)
- [General (5)](#general-5)

<!-- TOC END -->

---

## Compiler Design (57)

1. **Lexical analysis is also known as:** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Parsing  
   (b) Scanning  
   (c) Syntax analysis  
   (d) Semantic analysis

   answer: b — Scanning  
   explanation: Lexical analysis is the first phase of a compiler. It scans the source code character by character, groups them into tokens (like keywords, identifiers, constants, operators), and passes them to the syntax analyzer.

2. **The output of lexical analysis is:** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Intermediate code  
   (b) Tokens  
   (c) Syntax tree  
   (d) Machine code

   answer: b — Tokens  
   explanation: The lexical analyzer converts the input program into a sequence of tokens. These tokens are then used by the parser in the next phase.

3. **Which of the following is NOT a function of a lexical analyzer?** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Removing white spaces and comments  
   (b) Generating tokens  
   (c) Building parse tree  
   (d) Interfacing with symbol table

   answer: c — Building parse tree  
   explanation: Parse tree construction is done in the syntax analysis phase, not lexical analysis. The lexical analyzer only generates tokens and manages symbol tables.

4. **In analyzing the compilation of PL/I program, the term "Machine independent optimization" is associated with** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Recognition of basic syntactic construction through reductions.  
   (b) Recognition of basic elements and creation of uniform symbols.  
   (c) Creation of more optimal matrix  
   (d) Use of macro processor to produce more optimal assembly code

   answer: c — Creation of more optimal matrix  
   explanation: The code optimization phase [i.e. machine independent optimization] attempts to improve the intermediate code, so that faster-running machine code will result. Hence, it is associated with the creation of more optimal matrix.

5. **In analyzing the compilation of PL/I program the description "resolving symbolic address (lables) and generating machine language" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Assembly and output  
   (b) Code generation  
   (c) Storage assignment  
   (d) Syntax analysis

   answer: a — Assembly and output  
   explanation: The final phase of the compiler is the generation of target code, consisting of relocatable machine code or assembly code. Intermediate instruction are each translated into a sequence of machine instructions that perform the same task. A crucial aspect is the assignment of variables to registers.

6. **In analyzing the compilation of PL/I program the description "creation of more optimal matrix" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Assembly and output  
   (b) code generation  
   (c) Syntax analysis  
   (d) Machine independent optimization

   answer: c — Syntax analysis  
   explanation: In analysing the compilation of PL/I program the description "creation of more optimal matrix" is associated with machine independent optimization.

7. **In analyzing the compilation of PL/I program, the term "lexical analysis" is associated with** *[nipu bhai mcq 611], [nipu bhai mcq 624]*  
   (a) Recognition of basic syntactic constructs through reductions.  
   (b) Recognition of basic elements and creation of uniform symbols.  
   (c) Creation of more optimal matrix.  
   (d) Use of macro processor to produce more optimal assembly code.

   answer: b — Recognition of basic elements and creation of uniform symbols.  
   explanation: The main task of lexical analyser is to read the input characters and producers as output a sequence of tokens that the parser uses for syntax analysis.

8. **Resolution is externally defined symbols is performed by** *[nipu bhai mcq 611], [nipu bhai mcq 625]*  
   (a) Linker  
   (b) Loader  
   (c) Compiler  
   (d) Assembler

   answer: a — Linker  
   explanation: Resolution is generally done during linking. Hence, linker does this.

9. **A simple two-pass assembler does which of the following in the first pass?** *[nipu bhai mcq 611], [nipu bhai mcq 625]*  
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

10. **A compiler is** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) A program that places programs into memory and prepares them for execution.  
   (b) A program that automates the translation of assembly language into machine language.  
   (c) Program that accepts a program written in a high level language and produces an object program.  
   (d) A program that appears to execute a source program as if it were machine language.

   answer: c — Program that accepts a program written in a high level language and produces an object program.  
   explanation: A compiler is a software program that accepts a program written in a high level language and generate object code.

11. **A loader is** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) A program that place programs into memory and prepares them for execution.  
   (b) A program that automates the translations of assembly language into machine language.  
   (c) A program that accepts a program written in a high level language and produces an object program.  
   (d) A program that appears to execute a source program as if it were machine language.

   answer: a — A program that place programs into memory and prepares them for execution.  
   explanation: A loader is a program that place programs into memory and prepare them for execution.

12. **A programming language is to be designed to run on a machine that does not have a big memory. The language should** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Prefer a 2 pass compiler to a 1 pass compiler  
   (b) Prefer an interpreter to a compiler  
   (c) Not support recursion  
   (d) All of the above

   answer: d — All of the above  
   explanation: Since the programming language is to be designed to run on a machine that does not have a big memory. Therefore pass-2 (multiphase), which uses less space is preferred also instead of using a compiler we use an interpreter, which scans the program line by line hence uses less memory at compiler time for each instance. Also it does not support recursion.

13. **Pass 1** *[nipu bhai mcq 612], [nipu bhai mcq 625]*  
   (a) Assign address to all statements in the program  
   (b) Save the values assigned to all labels for use in pass 2  
   (c) Perform some processing of assemble directives  
   (d) All of the above

   answer: d — All of the above  
   explanation: Pass-1 contain working of lexical analysis, syntax analysis, semantic analysis and intermediate code generation. So, assigning of address to all statements in the program, save the value assigned to all labels for use in Pass-2 and perform some processing of assemble directories are done in Pass-1.

14. **Pass 2** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Assemble instruction and generate data  
   (b) Perform processing of assembler directions not done during passi  
   (c) Write the object program and the assembly listing  
   (d) All of the above

   answer: d — All of the above  
   explanation: Pass-2 contains machine independent, code generation and machine-dependent. So, assembling instructions and generating data, perform processing of assembler directions not done during Pass-1 and writing the object program and assembly listing are done in Pass-2.

15. **The task of the lexical analysis phase is** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) To parse the source program into the basic elements or tokens of the language  
   (b) To build a literal table and an identifier table  
   (c) To build a uniform symbol table  
   (d) All of the above

   answer: d — All of the above  
   explanation: The task of lexical analysis phase is: 1. To general tokens. 2. To build literal and identifier table.

16. **Which is a permanent database in the general model of compiler?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Literal table  
   (b) Identifier table  
   (c) Terminal table  
   (d) Source code

   answer: c — Terminal table  
   explanation: Terminal table is a permanent database in the general model of compiler.

17. **The output of lexical analyser is** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) A set of regular expressions  
   (b) Syntax tree  
   (c) Set of tokens  
   (d) Strings of characters

   answer: c — Set of tokens  
   explanation: The output of lexical analyser is to generate set of tokens.

18. **A compiler which allows only the modified section of the source code to be recompiled is called as** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Incremental compiler  
   (b) Re-configurable compiler  
   (c) Dynamic compiler  
   (d) Subjective compiler

   answer: a — Incremental compiler  
   explanation: An incremental compiler is a kind of incremental computation applied to the field of compilation. An ordinary compiler build all program modules whereas an incremental compiler recompiles only those portions of a program that have been modified.

19. **Which of the following system software resides in main memory always?** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Text editor  
   (b) Assembler  
   (c) Linker  
   (d) All of these

   answer: d — All of these  
   explanation: Text editor, assembler, linker and loader are system software that resides into main memory always.

20. **Pick the machine independent phase(s) of the compiler** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Syntax analysis  
   (b) Lexical analysis  
   (c) Intermediate code generation  
   (d) All of the above

   answer: d — All of the above  
   explanation: Machine independent phases of compiler (i) Lexical analysis (ii) Syntax analysis (iii) Intermediate code generation

21. **Which of the following is used for grouping of characters into tokens?** *[nipu bhai mcq 614], [nipu bhai mcq 626]*  
   (a) Parser  
   (b) Code optimization  
   (c) Code generator  
   (d) Scanner

   answer: d — Scanner  
   explanation: Scanner is used for grouping of characters into tokens (it is same as lexical analyzer).

22. **An ideal compiler should** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Be small in size  
   (b) Produce object code that is smaller in size and executes faster  
   (c) Take less time for compiling  
   (d) All of the above

   answer: d — All of the above  
   explanation: An ideal compiler should be small in size, take less time for compiling and produce object code that is smaller in size and executes faster.

23. **Cross-compiler is a compiler** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) That generates object code for its host. machine  
   (b) Which is written in a language that is the same as the source language.  
   (c) Which is written in a language that is different from the source language.  
   (d) That runs on one machine and produces object code for another machine.

   answer: d — That runs on one machine and produces object code for another machine.  
   explanation: A cross compiler is a compiler capable of creating executable code for a platform other than the one on which the compiler is running. It is necessary to compile for multiple platforms from one machine.

24. **Which of following is used for grouping of characters into tokens (in a compiler)** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Parser  
   (b) Code optimizer  
   (c) Code generator  
   (d) Scanner

   answer: d — Scanner  
   explanation: The scanner, also called the lexical analyser, is the compiler's first phase. It reads the source program one character at a time and groups the characters into meaningful units called tokens (keywords, identifiers, constants, operators, punctuation). The parser works one level above and takes those tokens, not raw characters; the code optimizer and code generator come much later in the pipeline.

25. **Access time of the symbols table will by logarithmic, if it is implemented by** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) Linear list  
   (b) Search tree  
   (c) Hash table  
   (d) Self-organizing list

   answer: b — Search tree  
   explanation: Access time of the symbol table is logarithmic, if it is implemented by search tree.

26. **Hamming distance is** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) A theoretical way of measuring errors  
   (b) A technique for assigning codes to a se items known to occur with a given probab  
   (c) A technique for optimizing the intermediate code.  
   (d) None of the above

   answer: a — A theoretical way of measuring errors  
   explanation: Hamming distance is a theoretical way for determining errors. It is used for the detection of syntactic error in the syntax analysis phase.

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

34. **Parsing is a part of which phase of the compiler?** *[nipu bhai mcq 619], [nipu bhai mcq 630]*  
   (a) Lexical analysis  
   (b) Syntax analysis  
   (c) Semantic analysis  
   (d) Code generation

   answer: b — Syntax analysis  
   explanation: Parsing is done in the syntax analysis phase, where tokens (from lexical analysis) are analyzed according to the grammar rules to form a parse tree.

35. **The parser which works from top to bottom by constructing a parse tree is:** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Bottom-up parser  
   (b) Top-down parser  
   (c) Shift-reduce parser  
   (d) Operator precedence parser

   answer: b — Top-down parser  
   explanation: Top-down parsers start from the root (start symbol) and try to derive the input string by applying productions. Example: Recursive Descent Parser, LL(1) Parser.

36. **Which parsing technique uses a stack and reduces input to start symbol?** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Top-down parsing  
   (b) Recursive descent parsing  
   (c) Bottom-up parsing  
   (d) Predictive parsing

   answer: c — Bottom-up parsing  
   explanation: Bottom-up parsers (like Shift-Reduce Parsers, LR Parsers) start from the input string (leaves) and work towards the start symbol (root).

37. **Which is not true about syntax and semantic parts of a computer language** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Syntax is generally checked by the programmer.  
   (b) Semantics is the responsibility of the programmer.  
   (c) Semantics is checked mechanically by a computer.  
   (d) Both (b) and (c) above

   answer: d — Both (b) and (c) above  
   explanation: Syntax analysis checks for the syntax of the source program while the semantic analysis, deals with checking of semantic (meaning) of the source program output by syntax analysis phase and input to semantic analysis phase. Note: The syntax checking is responsibility of the programmer while semantic analysis is checked at the runtime.

38. **Operator-precedence parsing method is a parsing method. Which of the following statement is false about it?** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   1. It is bottom-up parsing method.
   2. It must contains e-production.
   3. It doesn't contains two adjacent nonterminal symbols.

   (a) 1 only  
   (b) 2 only  
   (c) 3 only  
   (d) 1 and 3 only

   answer: b — 2 only  
   explanation: Rules of operator precedence grammar is given as: 1. It must not contain any null-production.

39. **If conversion from one type to another type is done automatically by the compiler then, it is called** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   (a) Implicit conversion  
   (b) Coercions  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  
   explanation: If compiler automatically converts one type of from to another type then it is called implicit conversion or coercions, else if not done automatically, then it is called explicit conversion.

40. **Which of the following statements is true?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) SLR parser is more powerful than LALR.  
   (b) LALR parser is more powerful than Canonical LR parser.  
   (c) Canonical LR parser is more powerful than LALR parser.  
   (d) The parsers SLR, Canonical CR, and LALR have the same power.

   answer: c — Canonical LR parser is more powerful than LALR parser.  
   explanation: The canonical LR parser is the most powerful parser that can recognize more grammars than other parsers.

41. **Aparer with the valid prefix property is and ageous because** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) It detects error as soon as possible  
   (b) It detects errors as and when they occur  
   (c) It limits the amount of erroneous output next to the next phase.  
   (d) All of the above

   answer: c — It limits the amount of erroneous output next to the next phase.  
   explanation: A parser with valid prefix property limits the amount of erroneous output passed to the next phase.

42. **A shift-reduce parser carnes out the actions specified within braces immediately after reducing, with the corresponding rule of the grammar.** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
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

43. **Consider the following C fragment:** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   for (int x = 0; x<= n ;x++)
   Which type of error detected by the compiler or the above code?

   (a) Lexical error  
   (b) Syntactic error  
   (c) Semantic error  
   (d) Logical error

   answer: b — Syntactic error  
   explanation: Although the statement (fro) (int x = 0; → syntax error (x < = n); x++) → logical error Has both syntax and logical error But, it will result in syntax error.

44. **Recursive decent parsing belongs to the class of** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Predictive parsing  
   (b) Top-down parsing  
   (d) None of the above

   answer: b — Top-down parsing  
   explanation: ![Parsing types](images/compiler-p623-q81-parsing-types.jpg)

45. **The bottom-up parsing method is also called** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Recursive descent parsing  
   (b) Shiftreduce parsing  
   (c) Predictive parsing  
   (d) None of the above

   answer: b — Shiftreduce parsing  
   explanation: The bottom up parsing method is also called shift reduce parsing.

46. **The top-down parsing method is also called** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Recursive descent parsing  
   (b) Shift reduce parsing  
   (c) Operator precedence parsing  
   (d) None of the above

   answer: a — Recursive descent parsing  
   explanation: The top-down parsing method is also called as recursive descent parsing.

47. **The parsing technique that avoids backtracking is** *[nipu bhai mcq 623], [nipu bhai mcq 633]*  
   (a) Top-down parsing  
   (c) Predictive parsing  
   (d) Recursive-descent parsing

   answer: a — Top-down parsing  
   explanation: The predictive parser i.e. LL(1) parser are avoid back tracking.

48. **A ________ is a string of characters which form a syntactic unit.** *[nipu bhai mcq 633]*  
   (a) Lexeme  
   (b) Lex  
   (c) Lexeme & Lex  
   (d) None of the mentioned

   answer: a — Lexeme  
   explanation: A lexeme is the actual string of characters in the source program that forms one syntactic unit, for example the characters c-o-u-n-t or 3-1-4. The scanner reads a lexeme and reports it as a token (the token is the category, the lexeme is the concrete text). Lex is a tool used to generate scanners, not a piece of the source text.

49. **Which parsing method constructs the parse tree from the root towards the leaves?** *[nipu bhai mcq 634]*  
   (a) Bottom-up parsing  
   (b) Top-down parsing  
   (c) Shift-reduce parsing  
   (d) Operator-precedence parsing

   answer: b — Top-down parsing  
   explanation: Top-down parsing starts at the start symbol (the root of the parse tree) and expands productions downward until it reaches the terminals at the leaves — recursive descent and LL(1) parsing work this way. Bottom-up methods such as shift-reduce and operator-precedence parsing do the opposite: they begin with the input tokens at the leaves and reduce upward to the root.

50. **A computer program that converts an entire program into machine language is called a/an** *[nipu bhai mcq 716]*  
   (a) inte[unclear]eter  
   (b) simulator  
   (c) compiler  
   (d) commander

   answer: c — compiler  
   explanation: A Compiler is a computer program that translates code written in a high level language to a lower level language, object/machine code.

51. **A computer program that translates one program instructions at a time into machine language is called a/an** *[nipu bhai mcq 717]*  
   (a) interpreter  
   (b) CPU  
   (c) compiler  
   (d) simulator

   answer: a — interpreter  
   explanation: An interpreter translates and executes the source program one statement at a time, so an error stops it at that line. A compiler is different: it translates the whole program into machine code first and only then runs it.

52. **C programs are converted into machine language with the help of ______.** *[nipu bhai mcq 719]*  
   (a) An Editor  
   (b) A compiler  
   (c) An operating system  
   (d) None of the above

   answer: b — A compiler  
   explanation: The following are the phases through which our program passes before being transformed into an executable form: ▪ Preprocessor ▪ Compiler ▪ Assembler ▪ Linker

53. **Find the output of the following program. void main() { int i=01289; printf("%d", i); }** *[nipu bhai mcq 720]*  
   (a) 0289  
   (b) Syntax error  
   (c) 713  
   (d) 0713

   answer: b — Syntax error  
   explanation: The prefix 0 in an integer value indicates octal value. In octal value use of 8 and 9 is not allowed and hence the error.

54. **What is C Tokens?** *[nipu bhai mcq 721]*  
   (a) The smallest individual units of c program  
   (b) The basic element recognized by the compiler  
   (c) The largest individual units of program  
   (d) a & b Both

   answer: d — a & b Both  
   explanation: Tokens are the smallest individual units of a C program — keywords, identifiers, constants, strings, operators and punctuation — and they are exactly the elements the compiler recognises while scanning the source. Both descriptions say the same thing, so the answer is both.

55. **What will happen if in a C program you assign a value to an array element whose subscript exceeds the size of array?** *[nipu bhai mcq 722]*  
   (a) The element will be set to 0.  
   (b) The compiler would report an error.  
   (c) The program may crash if some important data gets overwritten.  
   (d) The array size would appropriately grow.

   answer: c — The program may crash if some important data gets overwritten.  
   explanation: If the index of the array size is exceeded, the program will crash. Hence "option c" is the correct answer. But the modern compilers will take care of this kind of errors. \*\*Example:\*\* Run the below program, it will crash in Windows (TurboC Compiler)

56. **What is the output?** *[nipu bhai mcq 724]*  
   ```c
   void main()
   {
   int a=10,b=20;
   char x=1,y=0;
   if(a,b,x,y)
   {
   printf(“EXAM”);
   }
   }
   ```

   (a) XAM is printed  
   (b) exam is printed  
   (c) Compiler Error  
   (d) Nothing is printed

   answer: d — Nothing is printed  
   explanation: main() ```c main() { struct { int i; }xyz; (\*xyz)->i=10; printf(“%d”,xyz.i); } ```

57. **Which of the following concept of oops allows compiler to insert arguments in a function call if it is not specified?** *[nipu bhai mcq 746]*  
   (a) Call by value  
   (b) Call by reference  
   (c) Default arguments  
   (d) Call by pointer

   answer: c — Default arguments  
   explanation: Default arguments let you give a parameter a value in the declaration, and the compiler fills that value in whenever the call leaves the argument out — for example `void show(int x = 10);` called as `show()`.

## Automata & Formal Languages (18)

1. **A lexical analyzer uses which of the following techniques to recognize tokens?** *[nipu bhai mcq 610], [nipu bhai mcq 624]*  
   (a) Context-free grammar  
   (b) Deterministic finite automata (DFA)  
   (c) Pushdown automata  
   (d) Context-sensitive grammar

   answer: b — Deterministic finite automata (DFA)  
   explanation: Lexical analyzers typically use regular expressions to define tokens, which can be implemented using Finite Automata (NFA/DFA).

2. **Context-free Grammar (CFG) can be recognized by** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Finite State automata  
   (b) 2-way linear bounded automata  
   (c) Push down automata  
   (d) Both (b) and (c) above

   answer: d — Both (b) and (c) above  
   explanation: Any higher power machine can recognize its lower class language CFGS can be recognized by push-down automata or a 2-way LBA or higher.

3. **Context-Sensitive Grammar (CSG) can be recognized by** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) Finite State automata  
   (b) 2-way linear bounded automata  
   (c) Push down automata  
   (d) None of the above

   answer: b — 2-way linear bounded automata  
   explanation: Any higher machine can recognize its lower class languages. CSG can be recognized by 2-way linear bounded automata.

4. **Which of the following statements is false?** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   (a) A sentence of a grammar should be derivable from the start state.  
   (b) A sentence of a grammar should be frontie of a derivation tree, in which the root node has the start state as the label.  
   (c) A sentence of a grammar is a sentential from without any terminals.  
   (d) Two different grammars may generate the same language

   answer: c — A sentence of a grammar is a sentential from without any terminals.  
   explanation: A sentence is the yield of the sentencial form generated by the grammar. It must terminate to a terminal. Hence, aBcd, aB, Da are not sentence But, abcde, abbc are sentence

5. **Consider the left-recursive grammar:** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   S → Aa | b
   A → Ac | bd
   When the left recursion is removed, the grammar will become equivalent to the grammar.

   (a) S → BA′, A → c | da  
   (b) S → Aa | b, A → ad | bd | CA  
   (c) S → Aa | b, A → Ac | Aad | bd  
   (d) S → Aa | b, A → bdA′, A → cA′ | e

   answer: d — S → Aa | b, A → bdA′, A → cA′ | e  
   explanation: S → Aa | b A → Ac | bd Here, A → Ac has left recursion removing it we have A → bd A′ A′ → cA′ So, the resultant grammar is S → Aa | b S → bd A′ A′ → cA′ | ∈

6. **A given grammar is said to be ambiguous if** *[nipu bhai mcq 618], [nipu bhai mcq 629]*  
   (a) Two or more productions have the same non- terminal on the left hand side.  
   (b) A derivation tree has more than one associated sentence.  
   (c) There is a sentence with more than one derivation tree corresponding to it.  
   (d) Brackets are not present in the grammar.

   answer: c — There is a sentence with more than one derivation tree corresponding to it.  
   explanation: A given grammar is ambiguous if there exists. "string" with more than one derivation tree corresponding to it.

7. **Left factoring is the process of factoring out the common** *[nipu bhai mcq 620], [nipu bhai mcq 630]*  
   (a) Prefixed of alternates.  
   (b) Suffixes of alternates  
   (c) Predictive parsing  
   (d) None of the above

   answer: d — None of the above  
   explanation: Left factoring is the process of removing the non- determinism from the grammar by factoring out the common prefixes of the alternates.

8. **Which of the following derivations does a top- down parser use while parsing as input string? The input is assumed to be scanned in left to right order** *[nipu bhai mcq 620], [nipu bhai mcq 631]*  
   (a) Left most derivation  
   (b) Left most derivation traced out in reverse  
   (c) Right most derivation  
   (d) Right most derivation traced out in reverse

   answer: a — Left most derivation  
   explanation: Top down parser uses left to right, left most derivation.

9. **Which of the following parsers is the most powerful?** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) Operator-precedence  
   (b) Canonical LR  
   (c) LALR  
   (d) SLR

   answer: b — Canonical LR  
   explanation: CLR > LALR > SLR

10. **Handle pruning is the technique used to obtain** *[nipu bhai mcq 621], [nipu bhai mcq 631]*  
   (a) Canonical derivation sequence  
   (b) Canonical reduction sequence  
   (c) Both (a) and (b) above  
   (d) None of the above

   answer: b — Canonical reduction sequence  
   explanation: A handle of a right sentential from t is a production aa-Band a position of t where the string may be found and replaced by a to produce the previous right serial from a right most derivation of Y.

11. **Islands for** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Left to right  
   (b) Left to right reduction  
   (c) Right to left  
   (d) Left to right and right most derivation in reverse

   answer: d — Left to right and right most derivation in reverse  
   explanation: LR stands for bottom to up parsing L → Left to right R → Right most derivation in reverse

12. **Maximum number of states of a DFA converted from an NFA with n states is?** *[nipu bhai mcq 633]*  
   (a) n  
   (b) n²  
   (c) 2n  
   (d) None of the mentioned

   answer: c — 2n  
   explanation: Take the NFA with states {qo,q1}, alphabet Σ={a}, initial state q0, transitions δ(q0,(a)=q0, δ(q0,(a)=q1 and final state q1. It generates the same language as the DFA with the same set of states and alphabet, but transitions δ(q0,(a)=q1 and δ(q1,(a)=q1.

13. **A language accepted by Deterministic Push down automata is closed under which of the following?** *[nipu bhai mcq 633]*  
   (a) Complement  
   (b) Union  
   (c) All of the mentioned  
   (d) None of the mentioned

   answer: a — Complement  
   explanation: Deterministic Context free languages(one accepted by PDA by final state), are drastically different from the context free languages. For example they are closed under complementation and not union.

14. **The maximum number of transition which can be performed over a state in a DFA?** *[nipu bhai mcq 633]*  
   Σ= {a, b, c}

   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: The maximum number of transitions which a DFA allows for a language is the number of elements the transitions constitute.

15. **Mealy and Moore machine can be categorized as:** *[nipu bhai mcq 633]*  
   (a) Inducers  
   (b) Transducers  
   (c) Turing Machines  
   (d) Linearly Bounder Automata

   answer: b — Transducers  
   explanation: They are collectively known as Transducers.

16. **Which of the following pairs is the most powerful?** *[nipu bhai mcq 633]*  
   (a) SLR, LALR  
   (b) Canonical LR ,LALR  
   (c) SLR canonical LR  
   (d) LALR canonical LR

   answer: c — SLR canonical LR  
   explanation: parser algorithm is simple.

17. **Grammar that produce more than one Parse tree for same sentence is ________** *[nipu bhai mcq 633]*  
   (a) Ambiguous  
   (b) Unambiguous  
   (c) Complementation  
   (d) Concatenation Intersection

   answer: a — Ambiguous  
   explanation: An ambiguous grammar is one for which there is more than one parse tree for a single sentence.

18. **Automaton accepting the regular expression of any number of a's is ________** *[nipu bhai mcq 634]*  
   (a) a\*  
   (b) ab\*  
   (c) (a/(b)\*  
   (d) a\*b\*c

   answer: a — a\*  
   explanation: It gives any number of a's.

## General (5)

1. **Identify one of the following which need not be part of operating system?** *[nipu bhai mcq 551]*  
   (a) CPU scheduling  
   (b) Page replacement  
   (c) Demand paging and virtual memory  
   (d) Compiler

   answer: d — Compiler  
   explanation: Compiler is not the part of OS. It is a software program that transforms a program written in high level language to low level language.

2. **Which of the following is a service not supported by the operating system?** *[nipu bhai mcq 571]*  
   (a) Protection  
   (b) Accounting  
   (c) Compilation  
   (d) I/O operation

   answer: c — Compilation  
   explanation: Code compilation is being done by compiler and not by operating system, since it is language specific.

3. **Memory protection is normally done by the** *[nipu bhai mcq 572]*  
   (a) Processor and the associated hardware  
   (b) Operating system  
   (c) Compiler  
   (d) User program

   answer: b — Operating system  
   explanation: Memory protection is enforced by the operating system, which loads the base and limit (or page table) for each process so a process cannot touch memory outside its own space. The hardware only checks what the OS set up.

4. **Which file is a sequence of bytes organized into blocks understandable by the system's linker?** *[nipu bhai mcq 578]*  
   (a) object file  
   (b) source file  
   (c) executable file  
   (d) text file

   answer: a — object file  
   explanation: An object file is a sequence of bytes organised into blocks that the system's linker understands; it is what the compiler produces before linking.

5. **Kernel is:** *[nipu bhai mcq 585]*  
   (a) Shell  
   (b) Utility  
   (c) Core of OS  
   (d) Compiler

   answer: c — Core of OS  
   explanation: The kernel is the core part of the operating system responsible for managing hardware, memory, processes, and system resources.
