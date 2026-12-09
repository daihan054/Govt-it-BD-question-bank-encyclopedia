<!-- TOC START -->
**Table of Contents** — 7 subtopics · 17 questions

MCQ **practice questions** for **C Programming**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Storage Classes & Scope (5)](#storage-classes--scope-5)
- [Pointers & Memory Allocation (4)](#pointers--memory-allocation-4)
- [Output Tracing (3)](#output-tracing-3)
- [Arrays & Functions (2)](#arrays--functions-2)
- [Control Statements & Loops (1)](#control-statements--loops-1)
- [Data Types & Variables (1)](#data-types--variables-1)
- [Programming Concepts (1)](#programming-concepts-1)

<!-- TOC END -->

---

## Storage Classes & Scope (5)


1. **On which chip is the BIOS program permanently stored?** *[nipu bhai mcq 543]*  
   (a) RAM  
   (b) ROM  
   (c) SIMBA  
   (d) None of these

   answer: b — ROM  
   explanation: BIOS program is permanently stored on ROM(Read only Memory) because it is non-volatile and the OS needs to be on the comuter every time its switched on.

2. **What is the size of limit register?** *[nipu bhai mcq 574]*  
   (a) 8 bits  
   (b) 16 bits  
   (c) 32 bits  
   (d) 64 bits

   answer: b — 16 bits  
   explanation: Size of limit register is no. of bits to identify size of primary memory minus no. of bits to identify the size of one entry in the process table. That is 24-8= 16 bits.

3. **EEPROM stands for** *[nipu bhai mcq 714]*  
   (a) Electrically Erasable Programmable Read Only Memory  
   (b) Easily Erasable Programmable Real Only Memory  
   (c) Electronic Erasable Programmable Read Only Memory  
   (d) none of them

   answer: a — Electrically Erasable Programmable Read Only Memory  
   explanation: EEPROM stands for electrically erasable programmable read-only memory and is a type of non-volatile memory used in computers, integrated in microcontrollers for smart cards and remote keyless systems, and other electronic devices to store relatively small amounts of data but allowing individual bytes to be erased and reprogrammed.

4. **Which of the following memories must be refreshed many times per second?** *[nipu bhai mcq 717]*  
   (a) static RAM  
   (b) dynamic RAM  
   (c) EPROM  
   (d) ROM

   answer: b — dynamic RAM  
   explanation: Dynamic RAM stores each bit as a charge in a tiny capacitor, and that charge leaks away, so a refresh circuit must rewrite every cell thousands of times a second. Static RAM uses flip-flops and needs no refresh, while ROM and EPROM hold their contents without power.

5. **Which one is not a reserve keyword in C Language?** *[nipu bhai mcq 725]*  
   (a) auto  
   (b) main  
   (c) case  
   (d) register

   answer: b — main  
   explanation: `main` is not a reserved keyword in C — it is just the name the runtime looks for to start the program, and you could legally use it as an identifier. `auto`, `case` and `register` are all C keywords.

## Pointers & Memory Allocation (4)


1. **The number of tokens in the following C statement** *[nipu bhai mcq 618], [nipu bhai mcq 619], [nipu bhai mcq 629], [nipu bhai mcq 630]*  
   printf("%d, &i = %x", i,&i);

   (a) 3  
   (b) 26  
   (c) 10  
   (d) 21

   answer: c — 10  
   explanation: Number of tokens in C statement is 10 Printf("%d, & /=%x i, & i)

2. **The ________ memory allocation function modifies the previous allocated space.** *[nipu bhai mcq 721]*  
   (a) calloc  
   (b) free  
   (c) malloc  
   (d) realloc

   answer: d — realloc  
   explanation: `realloc()` changes the size of a block that was already allocated by `malloc()` or `calloc()`, keeping the existing data and returning a pointer to the resized block. `free()` releases memory, and malloc/calloc allocate fresh blocks.

3. **A pointer is** *[nipu bhai mcq 725]*  
   (a) A keyword used to create variables  
   (b) A variable that stores address of an instruction  
   (c) A variable that stores address of other variable  
   (d) All of the above

   answer: c — A variable that stores address of other variable  
   explanation: A pointer is a variable whose value is the memory address of another variable. Through that address the pointer can read or change the variable it points to, which is how C handles arrays, strings and dynamic memory.

4. **Specify the 2 library functions to dynamically allocate memory?** *[nipu bhai mcq 726]*  
   (a) malloc() and memalloc()  
   (b) malloc() and memalloc()  
   (c) malloc() and calloc()  
   (d) memalloc() and faralloc()

   answer: c — malloc() and calloc()  
   explanation: The two standard library functions for dynamic allocation are `malloc()`, which gives one uninitialised block, and `calloc()`, which gives a zero-filled block for a number of items. `memalloc()` and `faralloc()` are not standard C functions.

## Output Tracing (3)

1. **The statement printf(“%c”, 100); will print?** *[nipu bhai mcq 719]*  
   (a) prints 100  
   (b) print garbage  
   (c) prints ASCII equivalent of 100  
   (d) None of the above

   answer: c — prints ASCII equivalent of 100  
   explanation: `%c` tells printf to treat the value as a character code, so 100 is printed as the character whose ASCII code is 100 — the letter d. The number itself is not printed.

2. **What will be the output of the following statements ?** *[nipu bhai mcq 720]*  
   ```c
   int a = 5, b = 2, c = 10, i = a>b
   void main()
   { printf(“hello”); main(); }
   ```

   (a) 1  
   (b) 2  
   (c) infinite number of times  
   (d) none of these

   answer: c — infinite number of times  
   explanation: `main()` calls itself at the end of its own body, and there is no condition to stop it, so the recursion never ends and “hello” is printed again and again — an infinite number of times — until the stack overflows.

3. **What will be the output of the following program ?** *[nipu bhai mcq 721]*  
   ```c
   #include
   void main()
   {
   int a = 36, b = 9;
   printf(“%d”, a >> a / b-2);
   }
   ```

   (a) 9  
   (b) 7  
   (c) 5  
   (d) none of these

   answer: a — 9  
   explanation: `>>` has lower precedence than `/` and `-`, so `a >> a / b - 2` means `a >> ((a / b) - 2)`. With a = 36 and b = 9 that is 36 >> (4 − 2) = 36 >> 2 = 9, since shifting right by 2 divides by 4.

## Arrays & Functions (2)

1. **Which of the following function is more appropriate for reading in a multi-word string?** *[nipu bhai mcq 725]*  
   (a) printf()  
   (b) scanf()  
   (c) gets()  
   (d) puts()

   answer: c — gets()  
   explanation: gets(); collects a string of characters terminated by a new line from the standard input stream stdin

2. **Out of fgets() and gets() which function is safe to use?** *[nipu bhai mcq 726]*  
   (a) gets()  
   (b) fgets()  
   (c) ==  
   (d) None of the above

   answer: b — fgets()  
   explanation: Because, In fgets() we can specify the size of the buffer into which the string supplied will be stored.

## Control Statements & Loops (1)


1. **How many tokens are contained in the following FORRTAN statement:** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   IF(NUMB EQ MAX) GOTO 500

   (a) 8  
   (b) 10  
   (c) 22  
   (d) 24

   answer: a — 8  
   explanation: A token is one indivisible lexical unit. Splitting the statement gives exactly 8 tokens: IF, (, NUMB, EQ, MAX, ), GOTO, 500. A token is not a character — the 24 characters of the statement collapse into these 8 units, and the blank spaces are thrown away by the scanner.

## Data Types & Variables (1)

1. **If the two strings are identical, then strcmp() function returns** *[nipu bhai mcq 725]*  
   (a) -1  
   (b) 1  
   (c) 0  
   (d) Yes

   answer: c — 0  
   explanation: Declaration: strcmp(const char \\*s1, const char\\*s2); The strcmp return an int value that is if s1 < s2 returns a value < 0 if s1 == s2 returns 0 if s1 > s2 returns a value > 0

## Programming Concepts (1)

1. **Which of the following operations can be performed on the file "NOTES.TXT" using the below code?** *[nipu bhai mcq 726]*  
   ```c
   FILE *fp;
   fp = fopen("NOTES.TXT", "r+");
   ```

   (a) Reading  
   (b) Writing  
   (c) Appending  
   (d) Read and Write

   answer: d — Read and Write  
   explanation: r+ Open an existing file for update (reading and writing).
