<!-- TOC START -->
**Table of Contents** — 1 subtopics · 6 questions

MCQ **practice questions** for **Programming Languages** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Language Classification & Translators (6)](#language-classification--translators-6)

<!-- TOC END -->

---

## Language Classification & Translators (6)

1. **Which of the following is called low level languages?** *[nipu bhai mcq 718]*  
   (a) machine language  
   (b) assembly language  
   (c) both a and b  
   (d) none of them

   answer: c — both a and b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) both a and b.** Machine language and assembly language are both *low level languages*, because both are written for one particular processor and work very close to the hardware.

   A **low level language** is a language that is close to what the CPU understands. It gives little or no *abstraction* (hiding of hardware details).

   - **Machine language** is the lowest level. Every instruction is a pattern of 0s and 1s (binary). The CPU runs it directly, with no translation.
   - **Assembly language** is one step higher. It uses short words called *mnemonics*, such as `MOV`, `ADD` and `SUB`, in place of binary codes. A program called an **assembler** turns it into machine code. Each assembly instruction usually maps to one machine instruction.

   Since both depend on the CPU's own instruction set and registers, both are low level.

   Why the other options are wrong:

   - **(a) machine language** alone is incomplete; assembly is also low level.
   - **(b) assembly language** alone is incomplete; machine language is also low level.
   - **(d) none of them** is wrong because both are low level.

   **Remember for the exam**

   | Point | Machine language | Assembly language | High level language |
   |---|---|---|---|
   | Form | 0s and 1s | Mnemonics (MOV, ADD) | English-like (C, Java) |
   | Translator | None needed | Assembler | Compiler / Interpreter |
   | Machine dependent? | Yes | Yes | No (portable) |
   | Speed | Fastest | Very fast | Slower |
   | Ease for humans | Hardest | Hard | Easiest |

   - Machine language = **first generation (1GL)**, assembly = **second generation (2GL)**, high level = **third generation (3GL)**.
   - The only language a computer understands directly is machine language.

   </blockquote>
   </details>

2. **Which of the following is machine independence program?** *[nipu bhai mcq 718]*  
   (a) high level language  
   (b) low level language  
   (c) assembly language  
   (d) machine language

   answer: a — high level language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) high level language.** A high level language program does not depend on one type of machine, so the same source code can run on different computers after it is translated for each one.

   **Machine independence** (also called *portability*) means a program is not tied to one CPU or one hardware design. High level languages such as C, Java and Python use English-like statements (`if`, `while`, `print`). They do not name the CPU's registers or binary codes. A **compiler** or **interpreter** for each machine takes care of those hardware details. So you write the program once, and you only need a translator for the new machine. Small changes may sometimes be needed, but the program is largely portable.

   Why the other options are wrong:

   - **(b) low level language** is written for a specific processor, so it is machine dependent.
   - **(c) assembly language** uses the instruction set and registers of one CPU family; code for an Intel chip will not run on an ARM chip.
   - **(d) machine language** is the binary code of one particular CPU, so it is the most machine dependent of all.

   **Remember for the exam**

   - High level language: machine **independent**, portable, easy to read, needs a compiler or interpreter, runs slower.
   - Low level language (machine + assembly): machine **dependent**, not portable, hard to write, runs faster and uses less memory.
   - Java goes one step further: it compiles to *bytecode* that runs on any machine with a JVM — "write once, run anywhere".
   - Translators: assembler (assembly to machine code), compiler (whole program at once), interpreter (one line at a time).

   </blockquote>
   </details>

3. **FORTRAN is** *[nipu bhai mcq 713]*  
   (a) File Translation  
   (b) Format Translation  
   (c) Formula Translation  
   (d) Floppy Translation

   answer: c — Formula Translation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Formula Translation.** The name FORTRAN comes from **FORmula TRANslation**, because the language was made to turn mathematical formulas into computer programs.

   FORTRAN was created at **IBM** by a team led by **John Backus**. Work began in 1954 and the first compiler came out in **1957**, for the IBM 704 computer. It is known as the **first widely used high level language**. Before it, scientists had to write programs in assembly language. FORTRAN let them write formulas in a form close to normal algebra, and its compiler turned them into fast machine code. It is still used today for scientific and engineering work, such as weather forecasting.

   Why the other options are wrong:

   - **(a) File Translation**, **(b) Format Translation** and **(d) Floppy Translation** are made-up expansions. None is the real meaning of the name.

   **Remember for the exam**

   | Language | Full form | Main use |
   |---|---|---|
   | FORTRAN | Formula Translation | Science and engineering |
   | COBOL | Common Business Oriented Language | Business data processing |
   | BASIC | Beginner's All-purpose Symbolic Instruction Code | Teaching beginners |
   | LISP | List Processing | Artificial intelligence |
   | ALGOL | Algorithmic Language | Algorithm description |
   | SQL | Structured Query Language | Databases |

   - John Backus also co-created **BNF (Backus-Naur Form)**, a notation for writing the grammar of a language.

   </blockquote>
   </details>

4. **Which of the following is not a programming language?** *[nipu bhai mcq 717]*  
   (a) basic  
   (b) FORTRAN  
   (c) LASER  
   (d) PASCAL

   answer: c — LASER  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) LASER.** LASER is not a programming language. It is a short form of **Light Amplification by Stimulated Emission of Radiation**, a device that makes a narrow, strong beam of light.

   A **programming language** is a set of words and rules used to write instructions for a computer. BASIC, FORTRAN and PASCAL all fit this definition. A laser is a piece of hardware technology. Computers use it inside **laser printers** and optical drives (CD/DVD), which is why it can sound "computer-like", but you cannot write a program in it.

   Why the other options are wrong:

   - **(a) BASIC** (Beginner's All-purpose Symbolic Instruction Code) is a simple language made in 1964 for teaching beginners.
   - **(b) FORTRAN** (Formula Translation) is the first widely used high level language, made for science and engineering.
   - **(d) PASCAL** is a structured language made by **Niklaus Wirth** around 1970, named after the mathematician Blaise Pascal, and was popular for teaching.

   **Remember for the exam**

   - Common trick options that are **not** programming languages: LASER, MODEM, LAN and operating systems such as UNIX.
   - HTML is a *markup* language, not a programming language, because it only describes the structure of a web page.
   - Language creators often asked: FORTRAN – John Backus; C – Dennis Ritchie; C++ – Bjarne Stroustrup; Java – James Gosling; Pascal – Niklaus Wirth; Python – Guido van Rossum.

   </blockquote>
   </details>

5. **A complier is a translating program which** *[nipu bhai mcq 718]*  
   (a) translates instruction of a high language into machine language  
   (b) translates entire source program into machine language program  
   (c) it is not involved in program's execution  
   (d) all of them

   answer: d — all of them  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of them.** A compiler translates a high level program into machine language, it translates the whole program in one go, and once that is done the compiler is not needed to run the program — so all three statements are true.

   A **compiler** is a *language translator*: a program that changes code from one language to another. It reads the full **source code** (the program you wrote in a high level language such as C) and produces **object code** (the same program in machine language). This output is saved as a file, for example an `.exe` file. You can run that file many times without translating it again, so the compiler plays no part while the program runs.

   ![Block diagram showing source code in a high level language going into a compiler, which outputs object code in machine language](images/programming-languages-compiler-source-to-object-code.png)
   *Figure: A compiler turns source code into object code. Source: GeeksforGeeks.*

   Why each statement is true:

   - **(a)** True — its job is to change high level instructions into machine language.
   - **(b)** True — it reads the *entire* source program as a whole, not line by line.
   - **(c)** True — the translated object program runs on its own; the compiler is not involved in execution.

   **Remember for the exam**

   | Point | Compiler | Interpreter | Assembler |
   |---|---|---|---|
   | Input | High level language | High level language | Assembly language |
   | Works on | Whole program at once | One line at a time | Whole program |
   | Object code saved? | Yes | No | Yes |
   | Execution speed | Fast | Slow | Fast |
   | Errors shown | All together, after compiling | One at a time, stops at first | After assembling |
   | Examples | C, C++ | Python, Perl, Ruby | MASM, NASM |

   - A compiler needs more memory (it stores object code); an interpreter is easier for debugging.

   </blockquote>
   </details>

6. **Which is the limitation of high level language?** *[nipu bhai mcq 719]*  
   (a) lower efficiency  
   (b) machine dependence  
   (c) machine level coding  
   (d) none of them

   answer: a — lower efficiency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) lower efficiency.** A high level language program usually runs slower and uses more memory than the same program written in a low level language, so lower efficiency is its main limitation.

   A **high level language** (C, Java, Python) is easy for people to read and write. But the computer cannot run it directly. It must first be changed into machine code by a **compiler** or an **interpreter**. The machine code that a translator produces is usually not as tight as code a skilled programmer writes by hand in assembly. The language also hides the hardware, so the programmer has less direct control over the CPU and memory. The result: a bit slower execution and more memory use. That is what "lower efficiency" means.

   Why the other options are wrong:

   - **(b) machine dependence** is a limitation of *low level* languages. High level languages are machine independent (portable).
   - **(c) machine level coding** describes low level programming, where you write in binary or mnemonics. High level languages avoid this.
   - **(d) none of them** is wrong because lower efficiency is a real limitation.

   **Remember for the exam**

   | | High level language | Low level language |
   |---|---|---|
   | Advantages | Easy to learn, read and debug; portable; faster to develop | Fast execution; less memory; direct hardware control |
   | Limitations | Lower efficiency (slower, more memory); needs a translator; less hardware control | Machine dependent; hard to write and debug; slow to develop |

   - High level code is called *problem oriented*; low level code is called *machine oriented*.
   - System software like device drivers and boot code often uses assembly when speed and control matter most.

   </blockquote>
   </details>
