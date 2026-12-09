<!-- TOC START -->
**Table of Contents** — 1 subtopics · 5 questions

MCQ **practice questions** for **Compiler & Theory of Computation**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [General (5)](#general-5)

<!-- TOC END -->

---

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
