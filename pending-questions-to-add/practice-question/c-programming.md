<!-- TOC START -->
**Table of Contents** — 3 subtopics · 5 questions

MCQ **practice questions** for **C Programming**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Storage Classes & Scope (2)](#storage-classes--scope-2)
- [Pointers & Memory Allocation (2)](#pointers--memory-allocation-2)
- [Control Statements & Loops (1)](#control-statements--loops-1)

<!-- TOC END -->

---

## Storage Classes & Scope (2)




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

## Pointers & Memory Allocation (2)


1. **The number of tokens in the following C statement** *[nipu bhai mcq 618]*  
   printf("%d, &i = %x", i,&i);

   (a) 3  
   (b) 26  
   (c) 10  
   (d) 21

   answer: c — 10  
   explanation: Number of tokens in C statement is 10 Printf("%d, & /=%x i, & i)

2. **The number of tokens in the following C statement** *[nipu bhai mcq 619], [nipu bhai mcq 629], [nipu bhai mcq 630]*  
   printf("i = %d, &i= %x", i, &i); is

   (a) 3  
   (b) 26  
   (c) 10  
   (d) 21

   answer: c — 10  
   explanation: Inside the printf(" ") the part between ("–") count as '1'

## Control Statements & Loops (1)


1. **How many tokens are contained in the following FORRTAN statement:** *[nipu bhai mcq 615], [nipu bhai mcq 627]*  
   IF(NUMB EQ MAX) GOTO 500

   (a) 8  
   (b) 10  
   (c) 22  
   (d) 24

   answer: a — 8  
   explanation: A token is one indivisible lexical unit. Splitting the statement gives exactly 8 tokens: IF, (, NUMB, EQ, MAX, ), GOTO, 500. A token is not a character — the 24 characters of the statement collapse into these 8 units, and the blank spaces are thrown away by the scanner.
