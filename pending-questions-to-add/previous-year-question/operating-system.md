<!-- TOC START -->
**Table of Contents** — 4 subtopics · 10 questions

MCQ **previous-year questions** for **Operating System**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Process Management & Scheduling (5)](#process-management--scheduling-5)
- [Virtual Memory & Paging (3)](#virtual-memory--paging-3)
- [OS Concepts & Multiprogramming (1)](#os-concepts--multiprogramming-1)
- [Process Synchronization (1)](#process-synchronization-1)

<!-- TOC END -->

---

## Process Management & Scheduling (5)

1. **------ is a non-preemptive algorithm.** *[49th Special BCS nipu bhai mcq 551]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Shortest Remaining Time  
   (d) None of the above

   answer: a — FCFS  
   explanation: FCFS is non-preemptive: once a process gets the CPU it keeps it until its burst is over. Round Robin preempts at the end of each quantum and Shortest Remaining Time preempts whenever a shorter job arrives.

2. **Which scheduling algorithm gives minimum average waiting time** *[Officer (IT) 2026 nipu bhai mcq 551]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  
   explanation: Shortest Job First gives the minimum average waiting time, because running the short jobs first keeps the queue behind them from piling up. FCFS suffers the convoy effect and Round Robin adds switching overhead.

3. **Which one of these is NOT shared by the same process's threads?** *[Officer (IT) 2026 nipu bhai mcq 552]*  
   (a) Address Space  
   (b) Stack  
   (c) Message Queue  
   (d) File Descriptor Table

   answer: b — Stack  
   explanation: Threads of the same process share address space, files, etc., but each thread has its own stack.

4. **Which of the following scheduling algorithm is non preemptive?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 552]*  
   (a) Shortest Job First  
   (b) FCFS  
   (c) Round Robin  
   (d) Priority Scheduling

   answer: b — FCFS  
   explanation: First-Come, First-Served (FCFS) is non-preemptive — once a process starts execution, it runs until completion. Shortest Job First (SJF) → can be non-preemptive or preemptive (Shortest Remaining Time First), but in exams, unless specified, they often mean preemptive or both. Round Robin → preemptive (uses time quantum). Priority Scheduling → can also be preemptive or non-preemptive depending on design, but generally taken as preemptive unless stated otherwise.

5. **Which of the following is not the state of a process in Process Control Block (PCB)?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 555]*  
   (a) Old  
   (b) New  
   (c) Waiting  
   (d) Running

   answer: a — Old  
   explanation: 'Old' is not a process state. The real states recorded in the PCB are new, ready, running, waiting and terminated.

## Virtual Memory & Paging (3)

1. **________ uses disk space as an extension of RAM.** *[49th Special BCS nipu bhai mcq 569]*  
   (a) Caching  
   (b) Virtual memory  
   (c) Spooling  
   (d) Buffer

   answer: b — Virtual memory  
   explanation: Virtual memory uses disk space as an extension of RAM: pages not currently needed are kept in a swap area on disk, so a program larger than physical memory can still run.

2. **A page fault occurs when:** *[49th Special BCS nipu bhai mcq 570]*  
   (a) deadlock happens  
   (b) segmentation starts  
   (c) page is found in memory  
   (d) page is not found in memory

   answer: d — page is not found in memory  
   explanation: A page fault occurs when the page the process referenced is not present in physical memory, so the OS must fetch it from disk.

3. **What is the relationship between paging and virtual memory?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 570]*  
   (a) Virtual memory came before paging  
   (b) When pages are created in disks, it is called a virtual memory  
   (c) Virtual memory can never be implemented without paging  
   (d) Both have the same concepts

   answer: b — When pages are created in disks, it is called a virtual memory  
   explanation: Virtual memory is the concept of using disk space to extend RAM. - Paging is a technique used to implement virtual memory by dividing memory into fixed-size blocks (pages). - When those pages are stored on disk instead of RAM, that portion of disk is part of virtual memory.

## OS Concepts & Multiprogramming (1)


1. **Which of the following is the most secure practice for protecting a computer system?** *[Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Share passwords with colleagues.  
   (b) Disable antivirus software.  
   (c) Regularly update the operating system.  
   (d) Use the same password for every account.

   answer: c — Regularly update the operating system.  
   explanation: Keeping the operating system updated closes the known holes attackers rely on, so it is the sound practice. Sharing passwords, disabling antivirus and reusing one password are all dangerous.

## Process Synchronization (1)

1. **If a process is executing in its critical section, then no other processes can be executing in their critical section. What is the condition called?** *[Officer (IT) 2026 nipu bhai mcq 564]*  
   (a) mutual exclusion  
   (b) race condition  
   (c) critical condition  
   (d) synchronous condition

   answer: a — mutual exclusion  
   explanation: Allowing only one process inside its critical section at a time is mutual exclusion. A race condition is the bug that appears when mutual exclusion is missing.
