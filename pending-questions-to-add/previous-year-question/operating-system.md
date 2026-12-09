<!-- TOC START -->
**Table of Contents** — 6 subtopics · 33 questions

MCQ **previous-year questions** for **Operating System**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Process Management & Scheduling (14)](#process-management--scheduling-14)
- [Virtual Memory & Paging (9)](#virtual-memory--paging-9)
- [Process Synchronization (4)](#process-synchronization-4)
- [Linux/UNIX Commands & Administration (3)](#linuxunix-commands--administration-3)
- [OS Concepts & Multiprogramming (2)](#os-concepts--multiprogramming-2)
- [Deadlock (1)](#deadlock-1)

<!-- TOC END -->

---

## Process Management & Scheduling (14)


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

6. **Spooling is generally used for:** *[49th Special BCS nipu bhai mcq 580]*  
   (a) CPU scheduling  
   (b) deadlock detection  
   (c) printer management  
   (d) memory allocation

   answer: c — printer management  
   explanation: Spooling holds jobs in a disk queue so a slow device can take them one at a time, which is exactly how printer management works.

7. **A zombie process in Unix is:** *[49th Special BCS nipu bhai mcq 580]*  
   (a) a process whose parent has not acknowledged its exit status  
   (b) a process waiting for I/O  
   (c) a process stuck in deadlock  
   (d) a process in an infinite loop

   answer: a — a process whose parent has not acknowledged its exit status  
   explanation: A zombie is a process that has finished but whose parent has not yet collected its exit status with wait(), so the entry stays in the process table holding only that status.

8. **Which one of these is NOT shared by the same process's threads?** *[Officer (IT) 2026 nipu bhai mcq 581]*  
   (a) Address Space  
   (b) Stack  
   (c) Message Queue  
   (d) File Descriptor Table

   answer: b — Stack  
   explanation: Threads of the same process share address space, files, etc., but each thread has its own stack.

9. **Which scheduling algorithm gives minimum average waiting time** *[Officer (IT) 2026 nipu bhai mcq 581]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  
   explanation: Shortest Job First gives the minimum average waiting time, because finishing the short bursts first keeps everyone behind them waiting less.

10. **A real-time OS performs pre-emptive priority scheduling for tasks A and B, with A having higher priority. Which of the following is the action that the OS takes?** *[Senior Officer (IT) 2025 nipu bhai mcq 581]*  
   (a) When A is launched during B's execution, B is put into a ready state and A executes.  
   (b) When A is launched during B's execution, B is put into a waiting state and A executes  
   (c) When B is launched during A's execution, A is put into a ready state and B executes.  
   (d) When B is launched during A's execution, A is put into a waiting state and B executes,

   answer: a — When A is launched during B's execution, B is put into a ready state and A executes.  
   explanation: With pre-emptive priority scheduling and A the higher priority, launching A while B is running pre-empts B at once and A runs to completion first.

11. **________ is a non-preemptive algorithm.** *[49th Special BCS nipu bhai mcq 582]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Shortest Remaining Time  
   (d) None of the above

   answer: a — FCFS  
   explanation: FCFS is non-preemptive - a process keeps the CPU until its burst ends. Round Robin and Shortest Remaining Time both pre-empt.

12. **Spooling is generally used for:** *[49th Special BCS nipu bhai mcq 582]*  
   (a) CPU scheduling  
   (b) deadlock detection  
   (c) printer management  
   (d) memory allocation

   answer: c — printer management  
   explanation: Spooling queues jobs on disk so a slow device can consume them in turn, which is how printing is managed.

13. **A zombie process in Unix is:** *[49th Special BCS nipu bhai mcq 582]*  
   (a) a process whose parent has not acknowledged its exit status  
   (b) a process waiting for I/O  
   (c) a process stuck in deadlock  
   (d) a process in an infinite loop

   answer: a — a process whose parent has not acknowledged its exit status  
   explanation: A zombie process has finished executing but its parent has not yet acknowledged it with wait(), so its exit status still occupies a process table slot.

14. **In UNIX, processes that have finished execution but have not yet had their status collected are known as-** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583]*  
   (a) Sleeping processes  
   (b) Stopped processes  
   (c) Zombie processes  
   (d) Orphan processes

   answer: c — Zombie processes  
   explanation: In UNIX a process that has finished but whose exit status has not been collected is a zombie process.

## Virtual Memory & Paging (9)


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

4. **There are minor and major page faults in an Operating System (OS). Which of the fault following is an appropriate action of the OS when a major page.** *[Senior Officer (IT) 2025 nipu bhai mcq 581]*  
   (a) Asking the user to input the instruction corresponding to the page  
   (b) Looking for a page in CPU cache  
   (c) Looking for a page in virtual memory on the hard disk  
   (d) Looking for the missed block corresponding to the page

   answer: c — Looking for a page in virtual memory on the hard disk  
   explanation: A major page fault requires retrieving the page from secondary storage.

5. **Which of the following correctly describes thrashing in virtual memory"** *[Senior Officer (IT) 2025 nipu bhai mcq 582]*  
   (a) Fragmentation of files on disk  
   (b) Paging activity so frequent that CPU utilization drops  
   (c) Buffer overflow caused by memory leak  
   (d) Cache misses in pipeline execution

   answer: b — Paging activity so frequent that CPU utilization drops  
   explanation: Thrashing is paging so frequent that the CPU spends more time fetching pages than running instructions, so utilisation collapses while the disk stays busy.

6. **Thrashing occurs when:** *[49th Special BCS nipu bhai mcq 582]*  
   (a) too many processes wait for I/O  
   (b) CPU is under-utilized  
   (c) processes spend more time swapping pages than executing instructions  
   (d) Memory is fragmented

   answer: c — processes spend more time swapping pages than executing instructions  
   explanation: Thrashing happens when processes spend more time swapping pages in and out than doing useful work, because each has too few frames to hold its working set.

7. **________ uses disk space as an extension of RAM.** *[49th Special BCS nipu bhai mcq 582]*  
   (a) Caching  
   (b) Virtual memory  
   (c) Spooling  
   (d) Buffer

   answer: b — Virtual memory  
   explanation: Virtual memory uses disk space as an extension of RAM, keeping pages that are not needed right now in a swap area.

8. **A page fault occurs when:** *[49th Special BCS nipu bhai mcq 582]*  
   (a) deadlock happens  
   (b) segmentation starts  
   (c) page is found in memory  
   (d) page is not found in memory

   answer: d — page is not found in memory  
   explanation: A page fault occurs when the referenced page is not present in physical memory, so the OS must bring it in from disk.

9. **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 583]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

   answer: d — Fewer page faults occur  
   explanation: More RAM means more page frames per process, so the working set fits and fewer page faults occur. RAM is not faster just because it is larger.

## Process Synchronization (4)


1. **If a process is executing in its critical section, then no other processes can be executing in their critical section. What is the condition called?** *[Officer (IT) 2026 nipu bhai mcq 564]*  
   (a) mutual exclusion  
   (b) race condition  
   (c) critical condition  
   (d) synchronous condition

   answer: a — mutual exclusion  
   explanation: Allowing only one process inside its critical section at a time is mutual exclusion. A race condition is the bug that appears when mutual exclusion is missing.

2. **If a process is executing in its critical section, then no other processes can be executing in their critical section. What is the condition called?** *[Officer (IT) 2026 nipu bhai mcq 581]*  
   (a) mutual exclusion  
   (b) race condition  
   (c) critical condition  
   (d) synchronous condition

   answer: a — mutual exclusion  
   explanation: Allowing only one process inside its critical section at a time is mutual exclusion; a race condition is what happens when that guarantee is missing.

3. **A counting semaphore was initialized to 10. Then 6 wait operations and 4 signal operations were completed on this semaphore. The resulting value of the semaphore is** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 583]*  
   (a) 0  
   (b) 10  
   (c) 8  
   (d) 12

   answer: c — 8  
   explanation: A counting semaphore starting at 10 after 6 waits and 4 signals holds 10 - 6 + 4 = 8.

4. **A critical section is a program segment—** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 583]*  
   (a) which should run in a certain specified amount of time  
   (b) which avoids deadlocks  
   (c) where shared resources are accessed  
   (d) which must be enclosed by a pair of semaphore (wait and signal) operations

   answer: c — where shared resources are accessed  
   explanation: A critical section is the part of a program where shared resources are accessed, which is why only one process may be inside it at a time.

## Linux/UNIX Commands & Administration (3)

1. **Which command in Linux is used to change the permissions of a file?** *[Officer (IT) 2026 nipu bhai mcq 582]*  
   (a) chown  
   (b) chmod  
   (c) chgrp  
   (d) umask

   answer: b — chmod  
   explanation: chmod changes a file's permission bits. chown changes the owner, chgrp the group, and umask only sets the default for newly created files.

2. **In UNIX. the login prompt can be changed by changing the content of the file -** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583]*  
   (a) getydefs  
   (b) contrab  
   (c) initab  
   (d) init

   answer: b — contrab  
   explanation: The book keys the login prompt change to 'contrab'. Note the file that really carries the prompt is /etc/gettydefs (option a), with crontab being the scheduler table, so this key is worth re-checking.

3. **Which O/S is recommended for real time system?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 583]*  
   (a) Windows  
   (b) Unix  
   (c) Oracle  
   (d) LINUX

   answer: d — LINUX  
   explanation: The book's key here is LINUX; with the RTLinux and PREEMPT_RT patches Linux is widely used for real-time systems, while general-purpose Windows is not.

## OS Concepts & Multiprogramming (2)



1. **Which of the following is the most secure practice for protecting a computer system?** *[Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Share passwords with colleagues.  
   (b) Disable antivirus software.  
   (c) Regularly update the operating system.  
   (d) Use the same password for every account.

   answer: c — Regularly update the operating system.  
   explanation: Keeping the operating system updated closes the known holes attackers rely on, so it is the sound practice. Sharing passwords, disabling antivirus and reusing one password are all dangerous.

2. **If a process fails, most operating system write the error information to a ----** *[Officer (IT) 2026 nipu bhai mcq 581]*  
   (a) new file  
   (b) another running file  
   (c) log file  
   (d) database

   answer: c — log file  
   explanation: When a process fails, the OS writes the error details to a log file, so the failure can be examined afterwards.

## Deadlock (1)

1. **A system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. Which one of the following values of N could lead to a deadlock?** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 583]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: d — 4  
   explanation: With 6 identical resources and each process able to request at most 2, deadlock is impossible as long as the number of processes is small enough that one can always be satisfied; the book's key puts the maximum safe N at 4.
