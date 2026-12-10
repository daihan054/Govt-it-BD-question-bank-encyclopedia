<!-- TOC START -->
**Table of Contents** — 7 subtopics · 144 questions

- [Process Management & Scheduling (43)](#process-management--scheduling-43)
  - [Process States & Scheduling (39)](#process-states--scheduling-39)
  - [Digital Logic Circuits (1)](#digital-logic-circuits-1)
  - [Virtual Memory & Paging (1)](#virtual-memory--paging-1)
  - [File System Mounting (1)](#file-system-mounting-1)
  - [OS Kernel Concept (1)](#os-kernel-concept-1)
- [OS Concepts & Multiprogramming (27)](#os-concepts--multiprogramming-27)
- [Virtual Memory & Paging (25)](#virtual-memory--paging-25)
- [Linux Commands & Administration (19)](#linux-commands--administration-19)
  - [Linux/UNIX Commands & Administration (16)](#linuxunix-commands--administration-16)
  - [Windows Networking Utilities (2)](#windows-networking-utilities-2)
  - [Database Roles & Privileges (1)](#database-roles--privileges-1)
- [Deadlock (14)](#deadlock-14)
- [File Systems & Disk Management (12)](#file-systems--disk-management-12)
- [Process Synchronization (4)](#process-synchronization-4)

<!-- TOC END -->

---

## Process Management & Scheduling (43)

### Process States & Scheduling (39)

1. **Which technique helps prevent starvation in priority scheduling?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Thrashing  
   B) Spooling  
   C) Aging  
   D) Swapping

   answer: C — Aging  
   explanation: Aging gradually increases the priority of a process the longer it waits.

2. **Which CPU scheduling algorithm may Cause starvation of low-priority processes?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) First-Come, First-Served (FCFS)  
   (b) Round Robin  
   (c) Shortest Remaining Time First with aging  
   (d) Priority Scheduling

   answer: d — Priority Scheduling  
   explanation: In Priority Scheduling, the CPU is assigned to the process with the highest priority. High-priority processes may continuously execute before low-priority processes. As a result, low-priority processes may wait indefinitely. This is called starvation (Indefinite Blocking). Priority Scheduling can cause starvation. Aging is used to prevent starvation by gradually increasing the priority of waiting processes.

3. **Which of the following is private to each thread within a process?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Heap  
   (b) Global variables  
   (c) Code segment  
   (d) Stack

   answer: d — Stack  
   explanation: Threads of one process share the code segment, the heap and the global data, but each thread gets its own stack, because every thread runs its own chain of function calls and needs its own local variables and return addresses (it also has its own registers and program counter).

4. **Processes P1, P2 and P3 arrive at time 0 with burst times 6, 8, and 3 ms and run in FCFS order. The average waiting time is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) 14/3 ms  
   (b) 23/3 ms  
   (c) 17/3 ms  
   (d) 20/3 ms

   answer: d — 20/3 ms  
   explanation: In FCFS, processes execute in arrival order. | Process | Burst Time | Waiting Time | |---|---|---| | P1 | 6 ms | 0 ms | | P2 | 8 ms | 6 ms | | P3 | 3 ms | 14 ms | Average waiting time =( 0+6+14)/3 = 20/3

5. **Which CPU scheduling algorithm gives each process a fixed time quantum in turn?** *[nipu bhai mcq clouditorg exam], [Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) First-Come First-Served  
   (b) Shortest Job First  
   (c) Priority scheduling  
   (d) Round Robin

   answer: d — Round Robin
   explanation: Round Robin is defined by a time quantum. Each process runs for at most one quantum and then goes to the back of the ready queue.

6. **Which scheduling algorithm always executes a fixed time slice?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority Scheduling

   answer: b — Round Robin  
   explanation: The \*\*Round Robin (RR)\*\* scheduling algorithm always executes a fixed time slice, known as a time quantum or time slice.

7. **Which scheduling algorithm may cause starvation?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Round Robin  
   (b) FCFS  
   (c) Priority  
   (d) Multilevel Queue

   answer: c — Priority  
   explanation: Priority Scheduling and Shortest Job First (SJF) (including Shortest Remaining Time First) are the main CPU scheduling algorithms that may cause starvation.

8. **Which scheduling algorithm gives minimum average waiting time** *[Officer (IT) 2026 nipu bhai mcq 551], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  
   explanation: Shortest Job First gives the minimum average waiting time, because running the short jobs first keeps the queue behind them from piling up. FCFS suffers the convoy effect and Round Robin adds switching overhead.

9. **Which one of these is NOT shared by the same process's threads?** *[Officer (IT) 2026 nipu bhai mcq 552], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) Address Space  
   (b) Stack  
   (c) Message Queue  
   (d) File Descriptor Table

   answer: b — Stack  
   explanation: Threads of the same process share address space, files, etc., but each thread has its own stack.

10. **Which of the following is an appropriate description of throughput in a computer system?** *[Senior Officer (IT) 2025 nipu bhai mcq 582], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) The time required to complete one process.  
   (b) The number of processes completed in a unit of time.  
   (c) The total CPU time spent per process.  
   (d) The ratio of busy to idle CPU time.

   answer: b — The number of processes completed in a unit of time.  
   explanation: Throughput is the number of processes completed per unit of time. Time for one process is turnaround time, not throughput.

11. **A real-time OS performs pre-emptive priority scheduling for tasks A and B, with A having higher priority. Which of the following is the action that the OS takes?** *[Senior Officer (IT) 2025 nipu bhai mcq 581], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) When A is launched during B's execution, B is put into a ready state and A executes.  
   (b) When A is launched during B's execution, B is put into a waiting state and A executes  
   (c) When B is launched during A's execution, A is put into a ready state and B executes.  
   (d) When B is launched during A's execution, A is put into a waiting state and B executes,

   answer: a — When A is launched during B's execution, B is put into a ready state and A executes.  
   explanation: With pre-emptive priority scheduling and A the higher priority, launching A while B is running pre-empts B at once and A runs to completion first.

12. **In a First-Come-First-Serve (FCFS) scheduling algorithm, which of the following is the correct combination of waiting times (in ms) for four processes P1–P4 having arrival and burst times as given?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) 0, 2, 4, 5  
   (b) 0, 4, 6, 14  
   (c) 0, 6, 8, 9  
   (d) 0, 8, 10, 11

   answer: a — 0, 2, 4, 5  
   explanation: In FCFS the processes run in order of arrival, each to completion.

   - Start time of a process = the later of its arrival time and the finish time of the previous process.
   - **Waiting time = start time − arrival time** (equivalently, turnaround time − burst time).

   The first process always starts at once, so its waiting time is 0. Applying this to the table given in the exam gives the book's answer **0, 2, 4, 5**.

13. **Process control block includes:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Process ID  
   (b) Process state  
   (c) program counter  
   (d) all of the above

   answer: d — all of the above  
   explanation: Process control block includes: \*\*Process ID (PID):\*\* A unique number to identify the specific process. \*\*Process State:\*\* The current phase, such as new, ready, running, waiting, or terminated. \*\*Program Counter:\*\* The address of the next instruction the process needs to run. \*\*CPU Registers:\*\* Saved data like accumulators and stack pointers used during execution. \*\*Scheduling Info:\*\* Process priority levels and pointers to scheduling queues. \*\*Memory Management:\*\* Details like page tables or memory limits. \*\*I/O Status:\*\* A list of open files and assigned input/output devices. \*\*Accounting Data:\*\* CPU time used and time limits.

14. **A zombie process in Unix is:** *[49th Special BCS nipu bhai mcq 580], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) a process whose parent has not acknowledged its exit status  
   (b) a process waiting for I/O  
   (c) a process stuck in deadlock  
   (d) a process in an infinite loop

   answer: a — a process whose parent has not acknowledged its exit status  
   explanation: A zombie is a process that has finished but whose parent has not yet collected its exit status with wait(), so the entry stays in the process table holding only that status.

15. **A process needs I/O operations, it switches to _____** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Ready  
   (b) Running  
   (c) Waiting (Blocked)  
   (d) Terminated

   answer: c — Waiting (Blocked)  
   explanation: A process that issues an I/O request gives up the CPU and waits in the blocked state until the transfer finishes.

16. **Consider the following processes (all arriving at time 0) with their burst times and priorities. Using non-preemptive priority scheduling (lower number = higher priority), what is the average turnaround time (TAT)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*
   | Process | Burst Time (BT) | Priority |
   |---|---|---|
   | P1 | 10 | 3 |
   | P2 | 1 | 1 |
   | P3 | 2 | 4 |
   | P4 | 1 | 5 |
   | P5 | 5 | 2 |

   (a) 10  
   (b) 8.6  
   (c) 12  
   (d) 9.2

   answer: c — 12  
   explanation: Run the processes in priority order P2 (1) → P5 (2) → P1 (3) → P3 (4) → P4 (5):

   | Process | Burst | Completion time | TAT = Completion − 0 |
   |---|---|---|---|
   | P2 | 1 | 1 | 1 |
   | P5 | 5 | 6 | 6 |
   | P1 | 10 | 16 | 16 |
   | P3 | 2 | 18 | 18 |
   | P4 | 1 | 19 | 19 |

   Total TAT = 1 + 6 + 16 + 18 + 19 = 60, so average TAT = 60 / 5 = **12**.

17. **Which of the following scheduling algorithm is non preemptive?** *[NPCBL Executive Trainee (Software) 2023 compact it 37 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 552], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) Shortest Job First  
   (b) FCFS  
   (c) Rounf Robin  
   (d) Priority Scheduling

   answer: b — FCFS  
   explanation: First Come First Served runs each job to completion without interruption, so it is non-preemptive.

18. **Time during which a job is processed by the Computer is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) Delay time  
   (খ) Real time  
   (গ) Execution time  
   (ঘ) Process time

   answer: গ — Execution time  
   explanation: Execution (burst) time is the time the CPU actually spends processing the job.

19. **In Unix operating system, which system call is used for creating a new process?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Exec()  
   b) Create Process ()  
   c) Fork ()  
   d) None of them

   answer: c — Fork ()  
   explanation: fork() duplicates the calling process, and exec() then replaces the child's image with a new program.

20. **Which of the following Process scheduling algorithm is highly improbable to be implemented?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 938]*  
   (a) FCFS Scheduling  
   (b) Priority Scheduling  
   (c) Shortest Job First Scheduling  
   (d) None of the above

   answer: c — Shortest Job First Scheduling  
   explanation: SJF needs to know each process's burst time in advance, which is impossible in practice, so it can only be approximated.

21. **Which one of the following statements is true with respect to Printer Daemon process?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 930]*  
   (a) The printer daemon of Operating System runs in kernel mode.  
   (b) Jobs in the printer daemon queue cannot be removed once inserted.  
   (c) Printer daemon application runs only when it is printing.  
   (d) Printer daemon runs as a service in Operating System

   answer: d — Printer daemon runs as a service in Operating System  
   explanation: A daemon is a background service that stays running, waiting for print jobs; it runs in user mode, not the kernel.

22. **A job which is schedule to run periodically at fixed times or intervals is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 99 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 924]*  
   (a) Batch Job  
   (b) Cron job  
   (c) Shell Script  
   (d) None of the above

   answer: b — Cron job  
   explanation: The cron daemon runs commands automatically at the dates and intervals listed in the crontab.

23. **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Share the same address space  
   b) Simultaneous access to multiple application  
   c) Low cost communication  
   d) Difficulty in managing concurrency

   answer: d — Difficulty in managing concurrency  
   explanation: Threads share one address space, so race conditions and deadlocks are easy to introduce and hard to debug.

24. **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   (a) Share the same address space  
   (b) Low cost communication  
   (c) Simultaneous access to multiple applications  
   (d) Difficulty in managing concurrency

   answer: d — Difficulty in managing concurrency  
   explanation: Threads of one process share the same address space, so they can communicate cheaply and let a program do several things at once - these are **advantages** of multithreading.

   The **disadvantage** is that many threads touching the same shared data at the same time can cause race conditions and deadlocks. Writing, testing and debugging such code is hard, so **managing concurrency is difficult**.

25. **The time needs from the process arrival to the completion of that process is called** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) Waiting time  
   b) Response time  
   c) Turnaround time  
   d) Throughput

   answer: c — Turnaround time  
   explanation: Turnaround time is completion time minus arrival time — the whole time the process spends in the system.

26. **Which is not the state of a process in an Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) New  
   b) Sleep  
   c) Terminated  
   d) Ready

   answer: b — Sleep  
   explanation: The standard states are new, ready, running, waiting/blocked and terminated; "sleep" is not one of them.

27. **A common representation of process scheduling is -** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Static diagram  
   (b) Scheduling queues  
   (c) Queuing diagram  
   (d) Process control block

   answer: c — Queuing diagram  
   explanation: A queueing diagram shows the ready queue, device queues and how processes move between them.

28. **The scheduling queue is generally stored as-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) A liner array  
   (b) A stack  
   (c) A linked list  
   (d) A tree

   answer: c — A linked list  
   explanation: A linked list lets processes be inserted and removed anywhere without shifting, which suits a scheduling queue.

29. **To execute a program, an OS creates a number of ________, each one for, running a different program.** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) Processors  
   (b) Threads  
   (c) Virtual processors  
   (d) Kernel

   answer: c — Virtual processors  
   explanation: Multiprogramming gives each running program the illusion of having its own processor, which the OS multiplexes onto the real CPU. 

30. **The maximum number of processes that can be in ready state in computer system with n CPU's is—** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013], [nipu bhai mcq clouditorg exam]*  
   A) n  
   B) \text{n}^2  
   C) 2n  
   D) independent of n

   answer: D — independent of n  
   explanation: Ready simply means waiting for a CPU, so any number of processes can queue there regardless of how many CPUs exist.

31. **In UNIX, processes that have finished execution but have not yet had their status collected are known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*  
   A) Sleeping processes  
   B) Stopped processes  
   C) Zombie processes  
   D) Orphan processes

   answer: C — Zombie processes  
   explanation: A zombie has finished but its entry stays in the process table until the parent calls wait() to collect the exit status.

32. **Which of the following process scheduling algorithm may lead to starvation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*  
   A) FIFO  
   B) Round Robin  
   C) Shortest Job Next  
   D) None of these

   answer: C — Shortest Job Next  
   explanation: A steady supply of short jobs can keep a long job waiting forever, which is starvation.

33. **What is long term scheduling?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   A) It selects which process has to be brought into the ready queue  
   B) It selects which process has to be executed next and allocates CPU  
   C) It selects which process to remove from memory by swapping  
   D) It selects which process needs to be killed next

   answer: A — It selects which process has to be brought into the ready queue  
   explanation: The long-term (job) scheduler controls the degree of multiprogramming by admitting jobs from disk into memory.

34. **Multi-Threaded programs are-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) Lesser prone to deadlocks  
   B) more prone to deadlocks  
   C) not at all prone to deadlock  
   D) always results in deadlocks

   answer: B — more prone to deadlocks  
   explanation: Threads share resources and take locks, so circular waits between them are easy to create.

35. **Which of the following is not the state of a process in process Control Block (PCB)?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 555], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Old  
   B) New  
   C) waiting  
   D) Running

   answer: A — Old  
   explanation: The states recorded in a PCB are new, ready, running, waiting and terminated — there is no "old" state.

36. **The interval from the time of submission of a process to the time of completion is termed is ________.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Waiting time  
   B) processing time  
   C) turnaround time  
   D) throughput

   answer: C — turnaround time  
   explanation: Turnaround time is the total elapsed time from submission to completion.

37. **------ is a non-preemptive algorithm.** *[49th Special BCS nipu bhai mcq 551], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Shortest Remaining Time  
   (d) None of the above

   answer: a — FCFS  
   explanation: FCFS is non-preemptive: once a process gets the CPU it keeps it until its burst is over. Round Robin preempts at the end of each quantum and Shortest Remaining Time preempts whenever a shorter job arrives.

38. **Hyper-threading:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) creates multiple physical cores  
   (b) Allows a single physical core to execute multiple threads simultaneously  
   (c) reduces cache size  
   (d) Only applied to GPU

   answer: b — Allows a single physical core to execute multiple threads simultaneously  
   explanation: Hyper-threading is a technology (introduced by Intel) that allows one physical CPU core to behave like two logical cores. The processor can run multiple threads at the same time. It improves CPU utilization because when one thread is waiting (e.g., memory access), another thread can use the core. \*\*Example\*\* If a CPU has: 4 physical cores, Hyper-threading enabled Then the operating system may see 8 logical processors (threads).

39. **Assuming P1, P2, P3 have burst time (ms) 6, 8, 3 respectively, which statement is true about SJF?** *[49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Waiting time of P1 is 3 ms  
   (b) Turnaround time of P3 is 9 ms  
   (c) Waiting time of P2 is 6 ms  
   (d) Turnaround time of P1 is 8 ms

   answer: a — Waiting time of P1 is 3 ms  
   explanation: | Process | Burst Time | Completion Time | TAT | Waiting Time | Response Time | |---|---|---|---|---|---| | P1 | 6 | 9 | 9 | 3 | 3 | | P2 | 8 | 17 | 17 | 9 | 9 | | P3 | 3 | 3 | 3 | 0 | 0 | In SJF, lowest burst time will count first. | P3 | P1 | P2 | |---|---|---| | 0 | 3 | 17 | Turn Around Time = Completion time - Arrival Time Waiting Time = Turn Around Time - Burst Time Response Time = The first time process CPU - Arrival Time Here, Completion Time and Turn Around Time are the same, because arrival time is not given. So, Waiting time of P1: 9 - 6 = 3.

### Digital Logic Circuits (1)

1. **A jet Aircraft employs a system for monitoring the rpm, pressure and temperature values of its engines using sensors that operate as follows:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)]*  
   RPM sensor (R) output = 0 only when \text{speed} < 4800\text{rpm}  
   Pressure sensor (P) output = 0 only when \text{pressure} < 220\text{ psi}  
   Temperature sensor (T) output = 0 only when \text{temperature} < 200^{\circ}\text{F}  
   Following figure shows the logic circuit that controls a cockpit warning light for certain combinations of engine conditions. Assume that a HIGH at the output W activates the warning light. What engine condition will give a warning to the pilot?
   ```
   Temp    T
   sensor -----\
   \  +---\
   --|   \
   Pressure       |    )--- W  *
   sensor -- P     |   /       Warning
   |  +- | --/        light
   RPM    +-)| \
   sensor ---+-)|  )o--
   R   | /
   ```
   a) Temperature (T) is > 200^{\circ}\text{F} and pressure (P) > 220\text{ psi}  
   b) Temperature (T) is > 200^{\circ}\text{F} and speed (R) < 4800\text{ rpm}  
   c) Option (a) and (b)  
   d) d) None of the above

   answer: c — Option (a) and (b)  
   explanation: The circuit gives W = T·(P + R̄), so the light comes on when the temperature is high and either the pressure is high or the speed is low.

### Virtual Memory & Paging (1)

1. **When there is a large logical address space, the best way of paging would be ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) Not to page  
   B) a two-level paging algorithm  
   C) not all prone to deadlock  
   D) all of the above

   answer: B — a two-level paging algorithm  
   explanation: A single page table for a huge address space would be enormous, so it is itself paged into a two-level (or deeper) structure.

### File System Mounting (1)

1. **What is the mounting of file system?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) creating of a file system  
   B) deleting a file system  
   C) attaching portion of the file system into a directory structure  
   D) removing portion of the file system into a directory structure

   answer: C — attaching portion of the file system into a directory structure  
   explanation: Mounting grafts a file system onto a directory (the mount point) so its contents become reachable from the main tree.

### OS Kernel Concept (1)

1. **The main program in an operating system is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) kernel  
   B) file manager  
   C) Directory  
   D) NOS

   answer: A — kernel  
   explanation: The kernel is the core of the OS, managing memory, processes, devices and system calls.

## OS Concepts & Multiprogramming (27)

1. **Which Windows Server feature manages users and computers through centralized policies?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Group Policy  
   B) Disk Cleanup  
   C) Windows Defender  
   D) Task Scheduler

   answer: A — Group Policy  
   explanation: Group Policy centrally applies configuration and security settings to users and computers, commonly in an Active Directory domain.

2. **Which Windows command scans and repairs corrupted system files using cached copies?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) chkdsk /f  
   B) sfc /scannow  
   C) ipconfig /flushdns  
   D) diskpart

   answer: B — sfc /scannow  
   explanation: System File Checker scans protected Windows system files and repairs corrupted files where possible.

3. **Which Windows startup mode loads the operating system with minimal drivers and services for troubleshooting?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Hibernate Mode  
   B) Safe Mode  
   C) Sleep Mode  
   D) Audit Mode

   answer: B — Safe Mode  
   explanation: Safe Mode starts Windows with a limited set of drivers and services.

4. **Which of the following is responsible for managing processes, memory, and hardware resources?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Web browser  
   (b) Operating system  
   (c) Text editor  
   (d) Compiler only

   answer: b — Operating system  
   explanation: The operating system is the software that manages processes, allocates memory and controls the hardware, giving every other program a safe, shared way to use the machine.

5. **Which one is the example of open-source operating system?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Windows 11  
    খ) Mozilla Firefox  
    গ) iOS  
    ঘ) Linux

    answer: ঘ — Linux  
    explanation: `Linux` একটি জনপ্রিয় open-source অপারেটিং সিস্টেম। Windows 11 ও iOS হলো proprietary OS এবং Mozilla Firefox একটি ওয়েব ব্রাউজার।

6. **A computer operator in an organization has accidentally deleted an important document. How can the document be recovered?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) By formatting the hard disk  
   (b) By restoring from the Recycle Bin or backup copy  
   (c) By installing a new operating system  
   (d) By deleting temporary files

   answer: b — By restoring from the Recycle Bin or backup copy  
   explanation: A file deleted by mistake in Windows normally goes to the Recycle Bin, so it can be restored from there (or from a backup). Formatting the disk or reinstalling the system would destroy the file instead of recovering it.

7. **If a process fails, most operating system write the error information to a ----** *[Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) new file  
   (b) another running file  
   (c) log file  
   (d) database

   answer: c — log file  
   explanation: When a process fails, the OS writes the error details to a log file, so the failure can be examined afterwards.

8. **Spooling is generally used for:** *[49th Special BCS nipu bhai mcq 580], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) CPU scheduling  
   (b) deadlock detection  
   (c) printer management  
   (d) memory allocation

   answer: c — printer management  
   explanation: Spooling holds jobs in a disk queue so a slow device can take them one at a time, which is exactly how printer management works.

9. **The ______ system may manage a high degree of interaction between processes and is very useful for high speed and real-time processing.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) strongly coupled and loosely cohesive  
   (b) loosely coupled and strongly cohesive  
   (c) loosely coupled and loosely cohesive  
   (d) strongly coupled and strongly cohesive

   answer: d — strongly coupled and strongly cohesive  
   explanation: Tightly coupled processors share memory and a clock, so they exchange data quickly, which suits high-speed and real-time work.

10. **Which one is an embedded operating system?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) UNIX  
   (খ) MS windows XP  
   (গ) Windows CE  
   (ঘ) Windows NET

   answer: গ — Windows CE  
   explanation: Windows CE is Microsoft's compact OS built for embedded and handheld devices.

11. **Which initial program is called at the starting of a computer?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*  
   a. Computer Startup Loader  
   b. Operating System Details  
   c. Bootstrap Loader  
   d. Hardware System Details

   answer: c — Bootstrap Loader  
   explanation: At power-on the bootstrap loader in ROM runs first, tests the hardware and loads the operating system into memory.

12. **What is the mean of the Booting in the system?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*  
   a. Restarting computer  
   b. Install the program  
   c. To scan  
   d. To turn off

   answer: a — Restarting computer  
   explanation: Booting is the start-up process that loads the operating system, and rebooting restarts it.

13. **What is LINUX?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*  
   ক. Operating System  
   খ. Application Program  
   গ. Antivirus software  
   ঘ. Firewall

   answer: ক — Operating System  
   explanation: Linux is an open-source operating system kernel and the systems built around it.

14. **In a computer, folder opening is denied by which of the following names?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*  
   A) con  
   B) com  
   C) mak  
   D) make

   answer: A — con  
   explanation: CON is a reserved MS-DOS device name (console), so Windows will not allow a file or folder to be called that.

15. **Which of the following contains configuration information of a window?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*  
   A) .exe  
   B) .ini  
   C) .dill  
   D) .chm

   answer: B — .ini  
   explanation: An .ini file is a plain-text initialisation file holding configuration settings.

16. **Where is the Boot strapping program stored?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) ROM  
   B) Hard disk  
   C) CD  
   D) RAM

   answer: A — ROM  
   explanation: The bootstrap program must be available the instant power comes on, so it lives in non-volatile ROM/firmware.

17. **Which one of the first 64-bit operating system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   A) Windows Vista  
   B) Mac  
   C) Linux  
   D) Windows XP

   answer: C — Linux  
   explanation: Linux ran on 64-bit DEC Alpha hardware in 1995, years before the 64-bit versions of Windows and Mac OS.

18. **Which one is the first 64-bit operating system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) Windows Vista  
   (b) Mac  
   (c) Worm  
   (d) Spyware

   answer: b — Mac  
   explanation: Among the options, **Mac** (Mac OS X, which added 64-bit support in 10.4 Tiger, 2005) came before Windows Vista (2007). Worm and Spyware are malware, not operating systems.

19. **Who preside the interface between a process and the OS?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Kernel  
   (b) System calls  
   (c) Command  
   (d) Graphical user

   answer: b — System calls  
   explanation: System calls are the controlled entry points a process uses to request services from the kernel.

20. **Which O/S is recommended for real time system?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) Windows  
   B) Unix  
   C) Oracle  
   D) None of this

   answer: B — Unix  
   explanation: UNIX gives fine control over scheduling and priorities, so real-time variants of it are used for time-critical systems.

21. **Which OS is recommended for a real-time system?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 583]*  
   (a) Windows  
   (b) Unix  
   (c) Oracle  
   (d) µC/OS

   answer: d — µC/OS  
   explanation: The book marks (a), but desktop Windows is a general-purpose OS, not a real-time OS. **µC/OS** (MicroC/OS) is a real-time operating system kernel made for embedded systems, where tasks must finish within strict time limits. Other real-time OSs are VxWorks, RTLinux and Windows CE (an embedded version, not ordinary Windows). Oracle is a database, not an OS.

22. **Generally what type of server OS is chosen, where security concern is a great issue?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Windows XP  
   B) Windows Server 2000  
   C) DOS V  
   D) UNIX

   answer: D — UNIX  
   explanation: UNIX has a mature permission model, strong user separation and a long security track record for servers.

23. **The command password issued without an argument with change the password of –** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Root user  
   B) Current user  
   C) User with lowest user id  
   D) User with lowest group id

   answer: B — Current user  
   explanation: passwd with no argument changes the password of the user who runs it; only root can name another user.

24. **Which one loads first when you boot up your Computer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   A) BIOS  
   B) Operating System  
   C) Keyboard driver  
   D) None of them

   answer: A — BIOS  
   explanation: The BIOS firmware runs first, performs POST and then loads the operating system.

25. **Which OS is recommended for real time systems?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   A) Windows  
   B) Unix  
   C) Oracle  
   D) None of them

   answer: D — None of them  
   explanation: Real-time systems need a **real-time operating system (RTOS)** that guarantees a response within a fixed time, such as VxWorks, QNX, FreeRTOS or RTLinux. Ordinary Windows and Unix are general-purpose OSs, and Oracle is a database. So the answer is **None of them**.

26. **Multiprogramming systems ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Are easier to develop than single programming system  
   b. Execute each job faster  
   c. Execute more jobs in the same time  
   d. Are used only on large mainframe computers.

   answer: c — Execute more jobs in the same time  
   explanation: While one job waits for I/O the CPU switches to another, so overall throughput rises even though no single job runs faster.

27. **OS System Calls performs the following basic operations on files:** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Read, Write, Delete  
   (b) Write, Print, Reposition  
   (c) Delete, Truncate, Sort data  
   (d) Modify, update, sort data

   answer: a — Read, Write, Delete  
   explanation: OS system calls for file management enable user programs to interact with storage, performing essential operations via kernel mode. The basic operations include creating, deleting, opening, closing, reading, writing, and renaming files.

## Virtual Memory & Paging (25)

1. **Which memory allocation strategy selects the smallest free block that fits a request?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) First Fit  
   B) Worst Fit  
   C) Best Fit  
   D) Next Fit

   answer: C — Best Fit  
   explanation: Best Fit selects the smallest available block that is large enough for the request.

2. **Which page replacement algorithm can exhibit Belady's anomaly?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) LRU  
   (b) Optimal  
   (c) FIFO  
   (d) LFU

   answer: c — FIFO  
   explanation: Belady's Anomaly is a phenomenon in which increasing the number of page frames results in an increase in the number of page faults instead of decreasing them. The page replacement policy that sometime leads to more page faults when the size of the memory is increased is FIFO. FIFO suffers from Belady’s Anomaly. Stack algorithms like LRU and Optimal do not suffer from this anomaly.

3. **A computer system uses a 32-bit virtual address and a page size 4 KB. How many bits are required for the page offset?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) 10 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

   answer: b — 12 bits  
   explanation: Page offset bits = log₂ (Page size in bytes) = 4 × 1024 = 4096 = 2¹² Page offset = 12 bits

4. **Virtual memory allows:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Faster Internet access  
   (b) Execution of programs larger than physical RAM  
   (c) Permanent storage of files  
   (d) Elimination of secondary storage

   answer: b — Execution of programs larger than physical RAM  
   explanation: Virtual memory keeps only the pages a program is actually using in RAM and leaves the rest on disk, so a program bigger than the physical memory can still run. It does not speed up the Internet, store files permanently or remove the need for a disk — in fact it depends on the disk.

5. **There are minor and major page faults in an Operating System (OS). Which of the fault following is an appropriate action of the OS when a major page.** *[Senior Officer (IT) 2025 nipu bhai mcq 581], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Asking the user to input the instruction corresponding to the page  
   (b) Looking for a page in CPU cache  
   (c) Looking for a page in virtual memory on the hard disk  
   (d) Looking for the missed block corresponding to the page

   answer: c — Looking for a page in virtual memory on the hard disk  
   explanation: A major page fault requires retrieving the page from secondary storage.

6. **Which of the following correctly describes thrashing in virtual memory"** *[Senior Officer (IT) 2025 nipu bhai mcq 582], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) Fragmentation of files on disk  
   (b) Paging activity so frequent that CPU utilization drops  
   (c) Buffer overflow caused by memory leak  
   (d) Cache misses in pipeline execution

   answer: b — Paging activity so frequent that CPU utilization drops  
   explanation: Thrashing is paging so frequent that the CPU spends more time fetching pages than running instructions, so utilisation collapses while the disk stays busy.

7. **Thrashing occurs when:** *[49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) too many processes wait for I/O  
   (b) CPU is under-utilized  
   (c) processes spend more time swapping pages than executing instructions  
   (d) Memory is fragmented

   answer: c — processes spend more time swapping pages than executing instructions  
   explanation: Thrashing happens when processes spend more time swapping pages in and out than doing useful work, because each has too few frames to hold its working set.

8. **To keep track of how many frames have been allocated, how many are there, and how many are available, operating system maintain a—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894]*  
   (a) Memory table  
   (b) Page table  
   (c) mapping table  
   (d) frame table

   answer: d — frame table  
   explanation: The frame table has one entry per physical frame, showing whether it is free and which page occupies it.

9. **Which of the following page replacement algorithms suffers from Belady’s anomaly?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) FIFO  
   b) LRU  
   c) Optimal Page Replacement  
   d) Both LRU and FIFO

   answer: a — FIFO  
   explanation: Belady's anomaly is when more frames cause more page faults, and FIFO suffers from it; LRU and Optimal are stack algorithms and do not.

10. **A CPU generates 32-bit virtual addresses. The page size is 4 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 128 page table entries and is 4-way set associative. The minimum size of the TLB tag is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) 11 bits  
   (b) 13 bits  
   (c) 15 bits  
   (d) 20 bits

   answer: c — 15 bits  
   explanation: A 4 KB page needs 12 offset bits, leaving a 20-bit page number; 128 entries 4-way gives 32 sets = 5 index bits, so the tag is 20 - 5 = 15 bits.

11. **Logical Memory is broken into blocks of the same size called-** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Frames  
   b) Pages  
   c) raids  
   d) Blocks

   answer: b — Pages  
   explanation: Logical (virtual) memory is divided into pages, and physical memory into equal-sized frames.

12. **What is the relationship between Paging and Virtual memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 570], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) Virtual memory came before Paging  
   (খ) When pages are created in disks, it is called a virtual memory  
   (গ) Virtual memory can never be implemented without paging  
   (ঘ) Both have the same concepts

   answer: খ — When pages are created in disks, it is called a virtual memory  
   explanation: Virtual memory is the concept of using disk space to extend RAM. - Paging is a technique used to implement virtual memory by dividing memory into fixed-size blocks (pages). - When those pages are stored on disk instead of RAM, that portion of disk is part of virtual memory.

13. **Consider a virtual memory system with FIFO page replacement policy. For an arbitrary page access pattern, increasing the number of page frames in main memory will–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Always decrease the number of page faults  
   b) Always increase the number of page faults  
   c) Sometimes increase the number of page faults  
   d) Never affect the number of page faults

   answer: c — Sometimes increase the number of page faults  
   explanation: FIFO exhibits Belady's anomaly, so for some reference strings adding frames actually raises the fault count.

14. **Applying the LRU page replacement to the reference string 1 2 4 5 2 1 2 4. The main memory can accommodate pages and it already has pages and 2. Pape I came in before page 2 How many page faults will court?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) 3  
   b) 4  
   c) 5  
   d) 6

   answer: b — 4  
   explanation: With 3 frames already holding 1 and 2, the string faults on 4, 5, 1 and 4 under LRU — four faults in all.

15. **Consider a virtual memory system where three pages are allocated for real memory. If the page replacement algorithm used is FIFO, how many page replacements take place for the access sequence: 1, 3, 2, 1, 4, 5, 2, 3, 4, 5?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*  
   a. 2  
   b. 3  
   c. 4  
   d. 6

   answer: b — 3  
   explanation: The first three references fill the empty frames without replacing anything; after that only 4, 5 and 3 evict a page, so three replacements occur.

16. **Virtual memory located on:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) RAM  
   b) CPU  
   c) Flash drive  
   d) Hard drive

   answer: d — Hard drive  
   explanation: Virtual memory extends RAM using a swap file or partition on the disk.

17. **Virtually memory হিসেবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 570]*  
   A) Cache  
   B) CPU Register  
   C) CD-ROM  
   D) Hard disk

   answer: D — Hard disk  
   explanation: Pages that do not fit in RAM are kept in the swap area on the hard disk.

18. **Memory management scheme by which a computer stores and retrieves data from secondary storage for use in main memory is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Paging  
   B) Scheduling  
   C) Batch processing  
   D) Virtual storage

   answer: A — Paging  
   explanation: **Paging** splits memory into fixed-size pages; pages are stored in secondary storage (disk) and brought into main memory frames when needed. Scheduling decides which process runs on the CPU, and batch processing is a way of running jobs, not a memory scheme.

19. **Swap space exists in ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   A) CPU  
   B) random memory  
   C) primary memory  
   D) secondary memory

   answer: D — secondary memory  
   explanation: Swap space is a file or partition on the disk, which is secondary storage.

20. **A page fault occurs ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. When the page is not in the memory  
   b. When the page is in the memory  
   c. When the process inters into the blocked state  
   d. When the process is in the ready state

   answer: a — When the page is not in the memory  
   explanation: A page fault is the trap raised when the referenced page is not resident, so the OS must fetch it from disk.

21. **____ replaces the page that has not been used for the longest time:** *[49th Special BCS nipu bhai mcq 572], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) MRU  
   (b) LRU  
   (c) FIFO  
   (d) LIFO

   answer: b — LRU  
   explanation: LRU (Least Recently Used) evicts the page that has gone unreferenced for the longest time, on the assumption that what has not been used lately will not be needed soon.

22. **________ uses disk space as an extension of RAM.** *[49th Special BCS nipu bhai mcq 569], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) Caching  
   (b) Virtual memory  
   (c) Spooling  
   (d) Buffer

   answer: b — Virtual memory  
   explanation: Virtual memory uses disk space as an extension of RAM: pages not currently needed are kept in a swap area on disk, so a program larger than physical memory can still run.

23. **A page fault occurs when:** *[49th Special BCS nipu bhai mcq 570], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) deadlock happens  
   (b) segmentation starts  
   (c) page is found in memory  
   (d) page is not found in memory

   answer: d — page is not found in memory  
   explanation: A page fault occurs when the page the process referenced is not present in physical memory, so the OS must fetch it from disk.

24. **Thrashing in memory management occurs when:** *[49th Special BCS (Computer Science) nipu bhai mcq 826]*  
   (a) Page size is too small  
   (b) CPU utilization is very high  
   (c) The system spends more time swapping pages than executing processes  
   (d) Page table is too large

   answer: c — The system spends more time swapping pages than executing processes  
   explanation: When RAM is small size but large program run than CPU data sends disk and return RAM this processing is called Thrashing. Thrashing occurs when the OS spends more time swapping pages between memory and disk than executing processes. This leads to frequent page faults, low CPU utilization, and poor performance. \*\*Causes:\*\* High multiprogramming – Too many processes are loaded into memory. Insufficient frames – Each process gets fewer frames than it needs. Frequent page replacement – High page faults cause continuous swapping. /\\\* Thrashing happens when the operating system spends more time swapping pages between RAM and disk instead of executing processes. \*\*Simple example:\*\* Imagine our computer has 4 GB of RAM, but we are running many programs that need 8 GB of memory. The OS continuously moves pages between RAM and the hard disk to make space for different programs. \*\*As a result:\*\* ▪ CPU spends less time executing programs. ▪ Disk activity becomes very high. ▪ The computer becomes extremely slow. This condition is called Thrashing.

25. **In virtual memory, TLB is used to:** *[49th Special BCS (Computer Science) nipu bhai mcq 827]*  
   (a) store instructions  
   (b) control data transfers  
   (c) handle cache misses  
   (d) translate virtual address to physical address quickly

   answer: d — translate virtual address to physical address quickly  
   explanation: TLB stands for Translation Lookaside Buffer. It is a small, fast cache that stores recently used mappings of: Virtual address → Physical address \*\*Purpose:\*\* Speeds up address translation in Virtual Memory systems. Prevents the CPU from repeatedly accessing the slower page table.

## Linux Commands & Administration (19)

### Linux/UNIX Commands & Administration (16)

1. **Which Linux command displays running processes in real time?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) mkdir  
   B) top  
   C) pwd  
   D) chmod

   answer: B — top  
   explanation: top provides a live, updating view of processes and system resource usage.

2. **Which Linux command modifies file permissions?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) chown  
   B) chmod  
   C) passwd  
   D) grep

   answer: B — chmod  
   explanation: chmod changes read, write, and execute permissions.

3. **Which Linux command displays free and used disk space on mounted filesystems in human-readable format?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) df -h  
   B) du -p  
   C) ls -l  
   D) free -m

   answer: A — df -h  
   explanation: df -h displays filesystem disk usage using readable units such as MB and GB.

4. **Which log file commonly stores authentication-related events on Debian-based Linux systems?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) /etc/passwd  
   B) /var/log/auth.log  
   C) /etc/hostname  
   D) /boot/grub/grub.cfg

   answer: B — /var/log/auth.log  
   explanation: Debian-based systems commonly record authentication and authorization events in /var/log/auth.log.

5. **Where are system and kernel log files primarily stored in Linux?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) /etc/log  
   B) /var/log  
   C) /usr/bin/log  
   D) /opt/sys

   answer: B — /var/log  
   explanation: The /var/log directory contains many system and service log files; some distributions also use the systemd journal.

6. **Which Linux command can identify filesystem and block-device information for a partition?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) blkid  
   B) whoami  
   C) hostname  
   D) echo

   answer: A — blkid  
   explanation: blkid displays block-device attributes such as UUID and filesystem type.

7. **What permissions does chmod 640 assign?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Owner rwx, group r, others none  
   B) Owner rw, group r, others none  
   C) Owner r, group rw, others r  
   D) Owner rwx, group rw, others rw

   answer: B — Owner rw, group r, others none  
   explanation: 6 = rw-, 4 = r--, and 0 = ---.

8. **In Linux system administration, which file contains the local host-to-IP address static mappings?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) /etc/resolv.conf  
   (b) /etc/hosts  
   (c) /etc/network/interfaces  
   (d) /etc/nsswitch.conf

   answer: b — /etc/hosts  
   explanation: /etc/hosts → file stores static mappings between IP addresses and hostnames on a Linux system. The system checks this file before querying any external DNS server. /etc/resolv.conf → Lists the IP addresses of the DNS servers your system uses to look up external domains. /etc/network/interfaces — Configures network interfaces on systems that use this file. /etc/nsswitch.conf — Defines the order in which the system checks sources for information, such as hostname resolution.

9. **Which command in Linux is used to change the permissions of a file?** *[Officer (IT) 2026 nipu bhai mcq 582], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) chown  
   (b) chmod  
   (c) chgrp  
   (d) umask

   answer: b — chmod  
   explanation: chmod changes a file's permission bits. chown changes the owner, chgrp the group, and umask only sets the default for newly created files.

10. **What is the maximum size of a file allowed in Linux with the following data Block Size = 4KB, inode data pointer size = 4 byte?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*  
   (a) 1 TB  
   (b) Less than 4TB  
   (c) 2TB+2GB+2MB+64KB  
   (d) More than 4 TB

   answer: d — More than 4 TB  
   explanation: 4 KB blocks with 4-byte pointers give 1024 pointers per block, so 12 direct + single + double + triple indirect reaches about 4 TB plus 4 GB, 4 MB and 48 KB.

11. **User passwords in Linux are stored as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)], [Senior Officer (IT) 2021 nipu bhai mcq 583], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 924]*  
   (a) Direct text data  
   (b) Encrypted using some sort of hashing function  
   (c) Encrypted using mono-alphabetic cipher  
   (d) Encrypted using homophonic substitution cipher

   answer: b — Encrypted using some sort of hashing function  
   explanation: Linux stores a salted one-way hash in /etc/shadow, so the original password cannot be recovered from it.

12. **Which of the following Linux command has incorrect syntax?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 936]*  
   (a) cat sample.txt | grep -v a | sort - r  
   (b) chown:group3 File 1  
   (c) chmoda+rx viewer.sh  
   (d) None of the above

   answer: c — chmoda+rx viewer.sh  
   explanation: The command name and its mode argument must be separated, so it should read chmod a+rx viewer.sh. 

13. **Which UNIX/Linux command is used to make all files and sub-directories in the directory "progs" executable by all users?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 938]*  
   (a) chmod -R a+x progs  
   (b) chmod -R 222 progs  
   (c) chmod -X a+x progs  
   (d) chmod -X 222 progs

   answer: a — chmod -R a+x progs  
   explanation: -R applies the change recursively through the directory, and a+x adds execute permission for all users.

14. **What command is used to remove files UNIX?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) dm  
   B) rm  
   C) delete  
   D) erase

   answer: B — rm  
   explanation: rm removes files, and rm -r removes directories with their contents.

15. **In UNIX, the login prompt can be changed by changing the content of the file-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*  
   A) gettydefs  
   B) contrab  
   C) inittab  
   D) init

   answer: A — gettydefs  
   explanation: /etc/gettydefs holds the terminal line settings and the login prompt string that getty displays.

16. **Which of the following UNIX commands allows scheduling a program to be executed at specifies time?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [nipu bhai mcq 583]*  
   A) nice  
   B) cron  
   C) date and time  
   D) schedule

   answer: B — cron  
   explanation: The cron daemon runs jobs at the times listed in crontab.

### Windows Networking Utilities (2)

1. **Which utility command on a Windows operating system displays the current NetBIOS over TCP/IP statistics and table?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) netsh  
   (b) nbtstat  
   (c) pathping  
   (d) route print

   answer: b — nbtstat  
   explanation: The nbtstat command displays NetBIOS over TCP/IP (NetBT) statistics and NetBIOS name tables on Windows. ▪ netsh — Configures and displays network settings. ▪ nbtstat — Displays NetBIOS statistics and name tables. ▪ pathping — Analyzes network latency and packet loss along a route. ▪ route print — Displays the IP routing table.

2. **You need to determine whether IP information has been assigned to your Windows NT. Which utility should you use?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) NBTSTAT  
   B) NETSTAT  
   C) IPCONFIG  
   D) WINTPCFG

   answer: C — IPCONFIG  
   explanation: ipconfig displays the IP address, subnet mask and default gateway assigned to each interface.

### Database Roles & Privileges (1)

1. **USER150, USER153 can do certain tasks and USER151, USER152 can also do certain tasks as depicted in the picture. For this reason, two ________ have been created.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*
   ```
   CREATE                    SELECT                   INSERT
   TABLE                   ON Orders                 ON Orders
   |                         |                         |
   +------------+------------+------------+------------+
   |                         |
   Account MGR              Inventory MGR
   |                         |
   +---------+---------+     +---------+---------+
   |                   |     |                   |
   USER150             USER151 USER152             USER153
   ```
   a) Roles  
   b) Privileges  
   c) Functions  
   d) Stord Procedures

   answer: a — Roles  
   explanation: A role bundles a set of privileges and is granted to several users at once, which is exactly the grouping shown.

## Deadlock (14)

1. **Which condition is necessary for deadlock?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Preemption  
   B) Resource sharing  
   C) Circular wait  
   D) CPU utilization

   answer: C — Circular wait  
   explanation: Circular wait is one of the four necessary deadlock conditions, along with mutual exclusion, hold and wait, and no preemption.

2. **Which of the following is NOT one of the four necessary conditions for deadlock?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Circular wait  
   (d) Preemption is allowed

   answer: d — Preemption is allowed  
   explanation: Option (d) Preemption is allowed is not one of the four necessary conditions for deadlock. The four necessary conditions for a deadlock to occur are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.

3. **Requiring a process to request execution begins prevents which once before all its resources deadlock condition" -** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Mutual Exclusion  
   (b) No preemption  
   (c) Hold and wait  
   (d) Circular wait

   answer: c — Hold and wait  
   explanation: Requesting all resources at once prevents Hold and Wait.

4. **A deadlock avoidance algorithm dynamically examines ____ to ensure that a circular wait condition can never exist.** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Operating system  
   (b) Resource allocation  
   (c) System storage state  
   (d) CPU resources

   answer: b — Resource allocation  
   explanation: A deadlock avoidance algorithm dynamically examines the \*\*resource-allocation state\*\* to ensure that a circular wait condition can never exist.

5. **_____ algorithm is the most prominent method to avoid deadlock.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Banker's  
   (b) Elevator  
   (c) Karin's  
   (d) None of the above

   answer: a — Banker's  
   explanation: Banker's Algorithm is a \*\*deadlock avoidance algorithm\*\* used in Operating Systems. It checks whether granting a resource request will leave the system in a \*\*safe state\*\*. If the system remains safe, the resource is allocated; otherwise, the request is delayed.

6. **A system has 4 processes and 3 resources. To avoid deadlock, the maximum number of processes that can be simultaneously executed is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 3  
   (b) 2  
   (c) 1  
   (d) 4

   answer: a — 3  
   explanation: With 3 resource instances and each process needing 2 of them, running all 4 processes could leave every one holding one unit and waiting — a deadlock. Keeping it to 3 simultaneous processes guarantees at least one of them can get both units and finish, so the system stays safe.

7. **A system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. Which one of the following values of N could lead to a deadlock?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: N = 6 — none of the printed options  
   explanation: Deadlock is impossible while R ≥ N(max-1)+1, so 6 ≥ N+1 means N up to 5 is always safe; only 6 processes each holding one resource and needing one more can deadlock. Every printed option (1, 2, 3, 4) is ≤ 5, so none of them can deadlock — verified.

8. **Which one of the following is the deadlock avoidance algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) banker’s algorithm  
   b) round-robin algorithm  
   c) Elevator algorithm  
   d) karn’s algorithm

   answer: a — banker's algorithm  
   explanation: The banker's algorithm grants a request only if the resulting state is still safe, which avoids deadlock rather than merely detecting it.

9. **Which of the following is not a deadlock handling strategy?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Deadlock prevention  
   b) Timeout  
   c) Deadlock detection and recovery  
   d) Deadlock annihilation

   answer: d — Deadlock annihilation  
   explanation: The real strategies are prevention, avoidance, detection and recovery, and ignoring the problem; "annihilation" is not one of them.

10. **A system has 12 magnetic tape drives and 3 processes: PO, PI, and P2. Process PO requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives. The current allocation tape drives of processes P0, PI and P2 is 5, 2, 2, respectively. Which of the following sequence is a safe sequence?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) P0, PI, P2  
   b) P1, P2, P0  
   c) P2, P0, P1  
   d) P1, P0, P2

   answer: d — P1, P0, P2  
   explanation: 3 drives are free; P1 needs 2 and finishes releasing 4 (7 free... 5 available), then P0 needs 5 and finishes releasing 10, leaving enough for P2's 7.

11. **A computer system has 6 type drives and each process may need 3 type drives. What is the maximum number of processes than is guaranteed to be deadlock free?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   a) 4  
   b) 3  
   c) 2  
   d) None  

   answer: c — 2  
   explanation: Deadlock is impossible while 6 ≥ N(3-1)+1, so 2N ≤ 5 and N can be at most 2.

12. **Consider the following table named “Course”-**  
    | Course Title | Content |  
    |---|---|  
    | Web Programming | Python, CSS, JS |  
    **What is the main problem/anomalies in the Course table?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
   a) Attribute name is not correct  
   b) Table is larger  
   c) Attribute has multiple value  
   d) It has functional dependency

   answer: c — Attribute has multiple value
   explanation: The Content attribute holds multiple values, breaking 1NF.

13. **The request and release of resources are-** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) Command line  
   (b) Interrupts statements  
   (c) System calls  
   (d) Special program

   answer: c — System calls  
   explanation: A process asks the kernel for a resource and gives it back through system calls, the controlled interface into the OS.

14. **Consider 3 processes (P1, P2, P3) and 2 resources (R1, R2). If P1 holds R1 & requests R2, P2 holds R2 & requests R1, what is the minimum number of additional resource units of R1 or R2 needed to avoid deadlock assuming no preemption?** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) 0 unit  
   (b) 1 unit of R1 or 1 unit of R2  
   (c) 2 units (1 of R1 & 1 of R2)  
   (d) Not enough information

   answer: b — 1 unit of R1 or 1 unit of R2  
   explanation: P1 holds R1, requests R2 P2 holds R2, requests R1 This creates a circular wait, which is a deadlock. To avoid deadlock: Add just one more unit of either R1 or R2. Example: If 1 extra R1 is added, P2 can get R1 → finish → release resources → P1 can proceed. Similarly, if 1 extra R2 is added, P1 can get R2 → finish → release resources → P2 can proceed.

## File Systems & Disk Management (12)

1. **Which data structure is most suitable for representing a hierarchical file system?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Hash table

   answer: c — Tree  
   explanation: A Tree is the most suitable data structure for representing a hierarchical file system because it organizes data in a parent-child relationship. For example, a file system contains: ▪ Root directory: The top-level directory. ▪ Directories (folders): Can contain subdirectories and files. ▪ Files: Stored inside directories.

2. **Which type of backup can preserve a point-in-time view of a system or data?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) Differential Backup  
   (b) Snapshot  
   (c) Incremental Backup  
   (d) Full Backup

   answer: b — Snapshot  
   explanation: \*\*A snapshot copy or record the state of a system, virtual machine, storage volume or data.\*\* It captures and preserves the exact state and data of a system at a specific \*\*point in time.\*\* It allows the system or data to be viewed or restored to a particular state, depending on the snapshot technology. Snapshot is captures a point-in-time state where backup create a recoverable copy of data.

3. **Among different types of backup methods, which of the following describes incremental backup? In the first backup, all files are backed up and the information indicating file updates is reset.** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) All files are backed up regardless of update information, and that information is left unchanged  
   (b) All files are backed up regardless of update information, and that information is reset  
   (c) Only files marked as updated are backed up, and the update information is left unchanged  
   (d) Only files marked as updated are backed up, and the update information is reset

   answer: d — Only files marked as updated are backed up, and the update information is reset  
   explanation: Incremental backup means:

   - Only files that changed since the last backup are saved.
   - After the backup, the update (archive) flag is reset, so the next incremental backup picks up only newer changes.

   Option (c) — back up updated files but leave the flag unchanged — is a **differential** backup. Options (a) and (b) back up everything, which is a full backup.

4. **A system has two IDE hard drives that are each divided into primary and extended partitions, which drive letter is assigned to the primary partition of the second drive?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) C  
   (b) D  
   (c) E  
   (d) F

   answer: b — D  
   explanation: DOS-style lettering gives every primary partition a letter first, so the first drive's primary is C and the second drive's primary is D; the extended partitions follow as E and F.

5. **Which of the following is not a true statement?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Deleted files can be found in recycle bin  
   b) Deleted files in recycle bin can be restored  
   c) Disk space can be increased by sending files into recycle bin  
   d) There may have multiple recycle bin

   answer: c — Disk space can be increased by sending files into recycle bin  
   explanation: The Recycle Bin only moves files; the space is freed when the bin is emptied.

6. **A Unix-style i-node has 10 direct pointers and one single, one double, and one triple indirect pointer. Disk block size is 1 Kbyte, the disk block address is 32 bits, and 48-bit integers are used. What is the maximum possible file size?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 937]*  
   (a) $2^{24}$ bytes  
   (b) $2^{32}$ bytes  
   (c) $2^{34}$ bytes  
   (d) $2^{48}$ bytes

   answer: c — $2^{34}$ bytes  
   explanation:

   - Block size = 1 KB = $2^{10}$ bytes; a disk block address is 32 bits = 4 bytes.
   - Pointers per block = 1024 / 4 = 256 = $2^8$.
   - Blocks reachable = 10 (direct) + $2^8$ (single) + $2^{16}$ (double) + $2^{24}$ (triple) ≈ $2^{24}$ blocks.
   - Maximum file size ≈ $2^{24} \times 2^{10}$ = **$2^{34}$ bytes** (16 GB).

   The 48-bit integers only tell us that file sizes and offsets are stored in 48 bits, which is large enough to hold $2^{34}$, so they do not limit the size further.

7. **In Windows, creating a folder with which of the following names is denied?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) con  
   (b) com  
   (c) mak  
   (d) make

   answer: a — con  
   explanation: Windows does not allow a file or folder named **con**, because CON is a reserved device name (the console). Other reserved names are PRN, AUX, NUL, COM1–COM9 and LPT1–LPT9. Plain "com", "mak" and "make" are allowed.

8. **Which of the following files contains the configuration information of a Windows program?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   (a) .exe  
   (b) .ini  
   (c) .dll  
   (d) .chm

   answer: b — .ini  
   explanation: An **.ini** (initialization) file is a plain-text file holding configuration settings of Windows and its programs, in `[section]` and `key=value` form. .exe is an executable, .dll is a shared code library, and .chm is a compiled HTML help file.

9. **In a computer, folder operation is defined by which of the following names?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) can  
   (b) com  
   (c) mark  
   (d) maks

   answer: c — mark  
   explanation: The book marks (c) "mark". The question and options are garbled in the source, so the original wording cannot be recovered with certainty; the answer follows the book.

10. **Which of the following files contains configuration information in Windows?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   (a) .exe  
   (b) .ini  
   (c) .dll  
   (d) .ehn

   answer: b — .ini  
   explanation: An **.ini** (initialization) file stores configuration settings for Windows and its programs as plain text. An .exe file is a program and a .dll is a library of code shared by programs.

11. **Which of the following file name extension suggests that the file is backup of another file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. TXT  
   b. COM  
   c. BAS  
   d. BAK

   answer: d — BAK  
   explanation: A .BAK file is the saved backup copy of another file.

12. **"INI" extension refers usually what kind of file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Image file  
   b. System file  
   c. Hypertext file  
   d. Image Color Matching Profile file

   answer: b — System file  
   explanation: .INI files hold initialisation and configuration settings for Windows and its applications.

## Process Synchronization (4)

1. **If a process is executing in its critical section, then no other processes can be executing in their critical section. What is the condition called?** *[Officer (IT) 2026 nipu bhai mcq 564], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) mutual exclusion  
   (b) race condition  
   (c) critical condition  
   (d) synchronous condition

   answer: a — mutual exclusion  
   explanation: Allowing only one process inside its critical section at a time is mutual exclusion. A race condition is the bug that appears when mutual exclusion is missing.

2. **A counting semaphore was initialized to 10. Then 6 wait operations and 4 signal operations were completed on this semaphore. The resulting value of the semaphore is___** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894]*  
   (a) 0  
   (b) 10  
   (c) 8  
   (d) 12

   answer: c — 8  
   explanation: Each wait decrements and each signal increments, so 10 - 6 + 4 = 8.

3. **A critical section is a program segment-** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) which should run in a certain specified amount of time  
   (b) which avoids deadlocks  
   (c) where shared resources are accessed  
   (d) which must be enclosed by a pair of semaphore (wait and signal) operations

   answer: c — where shared resources are accessed  
   explanation: The critical section is the part of a program that touches shared data, and only one process may be inside it at a time.

4. **Which criterion is not mandatory for a solution of a critical section problem?** *[49th Special BCS (Computer Science) nipu bhai mcq 828]*  
   (a) Mutual exclusion  
   (b) Bounded waiting  
   (c) Circular waiting  
   (d) Progress

   answer: c — Circular waiting  
   explanation: The Critical Section Problem in operating systems has three required conditions: 1\. Mutual Exclusion – Only one process can enter the critical section at a time. 2\. Progress – If no process is in the critical section, selection of the next process cannot be postponed indefinitely. 3\. Bounded Waiting – A process will not wait forever to enter the critical section. Circular waiting is actually a deadlock condition, not a requirement of the critical section solution.
