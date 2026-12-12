<!-- TOC START -->
**Table of Contents** — 6 subtopics · 243 questions

MCQ **practice questions** for **Operating System** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Process Management & Scheduling (65)](#process-management--scheduling-65)
- [Virtual Memory & Paging (59)](#virtual-memory--paging-59)
- [OS Concepts & Multiprogramming (55)](#os-concepts--multiprogramming-55)
- [Deadlock (35)](#deadlock-35)
- [File Systems & Disk Management (21)](#file-systems--disk-management-21)
- [Process Synchronization (8)](#process-synchronization-8)

<!-- TOC END -->

---

## Process Management & Scheduling (65)

1. **Which of the following is a static (as opposed to a dynamic) entity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Task  
   (b) Program  
   (c) Process  
   (d) Thread

   answer: b — Program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Program.** A program is a *passive* (static) entity: just a file of instructions stored on disk. It does nothing until it is loaded and run.

   When the OS loads a program into memory and starts running it, the running copy is called a **process**. A process is an *active* (dynamic) entity: it has a program counter, CPU registers, a stack, a heap and a state (ready, running, waiting) that keeps changing. One program can give many processes; for example, opening the same browser twice creates two processes from one program file.

   - **(a) Task** – "task" is another name for a running job or process, so it is dynamic.
   - **(c) Process** – a program in execution; its state changes all the time.
   - **(d) Thread** – the smallest unit of execution inside a process; it runs, so it is dynamic.

   **Remember for the exam**

   | Term | Static or dynamic? | Key point |
   |---|---|---|
   | Program | Static (passive) | Instructions on disk |
   | Process | Dynamic (active) | Program in execution, has a PCB |
   | Thread | Dynamic | Lightweight process, shares code/data/files |
   | Task / Job | Dynamic | Older names for a process |

   - A process in memory has four parts: **text (code), data, heap, stack**.
   - Every process is described by a **Process Control Block (PCB)**.

   </blockquote>
   </details>

2. **If a time quantum used in round-robin preemptive CPU scheduling is allowed to grow too large, the algorithm degenerates to:** *[nipu bhai mcq clouditorg exam]*  
   (a) Shortest-Job-First (SJF)  
   (b) Shortest-Time-Remaining (STR)  
   (c) Job Exclusion (JBE)  
   (d) First-Come-First-Served (FCFS)

   answer: d — First-Come-First-Served (FCFS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) First-Come-First-Served (FCFS).** If the time quantum is larger than every CPU burst, no process is ever preempted, so processes simply run to completion in arrival order. That is exactly FCFS.

   **Round Robin (RR)** gives each process in the ready queue a fixed slice of CPU time called the *time quantum*. When the quantum ends, the process is moved to the back of the queue. If the quantum is huge, every process finishes its whole burst inside its first slice. The timer never interrupts anyone, and the queue order (arrival order) decides who runs next. So RR "degenerates" into FCFS.

   - **(a) SJF** – picks the job with the smallest burst; RR never looks at burst length.
   - **(b) Shortest-Time-Remaining** – the preemptive version of SJF; again RR ignores remaining time.
   - **(c) Job Exclusion** – not a real scheduling algorithm.

   **Remember for the exam**

   | Quantum size | Effect on RR |
   |---|---|
   | Very large (≥ longest burst) | Behaves like **FCFS** |
   | Very small | Too many **context switches**, high overhead (called *processor sharing*) |
   | Good rule | About 80% of CPU bursts should be shorter than the quantum |

   - RR is **preemptive** and designed for **time-sharing** systems.
   - RR has **no starvation**; every process gets a turn.
   - RR gives good **response time** but often higher average turnaround time than SJF.

   </blockquote>
   </details>

3. **A process that has all the resources it needs and is waiting only to be assigned the CPU is in which state?** *[nipu bhai mcq clouditorg exam]*  
   (a) New  
   (b) Waiting  
   (c) Terminated  
   (d) Ready

   answer: d — Ready  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Ready.** A ready process is loaded in main memory and has every resource it needs. The only thing missing is the CPU, so it waits in the *ready queue* for the scheduler to pick it.

   A process moves through several **states** during its life. Look at the five-state model below. *Admit* takes a new process to Ready. *Dispatch* gives it the CPU (Running). A *time-out* sends it back to Ready. If it must wait for an event such as I/O, it goes to Blocked (Waiting), and when the event happens it returns to Ready, not straight to Running.

   ![Five-state process model showing New, Ready, Running, Blocked and Exit states with admit, dispatch, time-out, event wait, event occurs and release transitions](images/operating-system-five-state-process-model.webp)
   *Figure: Five-state process model. Source: GeeksforGeeks.*

   - **(a) New** – the process is still being created; its PCB is being set up.
   - **(b) Waiting** – the process is waiting for an event (like I/O), not for the CPU.
   - **(c) Terminated** – the process has finished; it will never need the CPU again.

   **Remember for the exam**
   - Ready → Running happens by **dispatch** (done by the short-term scheduler + dispatcher).
   - Running → Ready happens on **time-out / preemption**.
   - Running → Waiting happens on an **I/O request or event wait**.
   - Waiting → Ready happens when **I/O completes**.
   - Extra states in the seven-state model: **Suspended Ready** and **Suspended Blocked** (process swapped out to disk).

   </blockquote>
   </details>

4. **A running process moves to the Waiting state when it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Requests an I/O operation or waits for an event  
   (b) Is admitted into the system  
   (c) Is selected by the scheduler dispatch  
   (d) Finishes its execution

   answer: a — Requests an I/O operation or waits for an event  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Requests an I/O operation or waits for an event.** A running process that cannot continue until something outside the CPU happens (disk read, keyboard input, a signal) gives up the CPU and goes to the Waiting (Blocked) state.

   Keeping the CPU idle while one process waits for a slow device would waste time. So the OS moves the waiting process to the **Waiting state** and puts it on a *device queue*. The scheduler then gives the CPU to another ready process. When the I/O finishes, the waiting process goes back to **Ready**, not straight to Running.

   - **(b) Is admitted into the system** – this is New → Ready.
   - **(c) Is selected by the scheduler dispatch** – this is Ready → Running.
   - **(d) Finishes its execution** – this is Running → Terminated (exit).

   **Remember for the exam**

   | Transition | Cause |
   |---|---|
   | New → Ready | Admitted by long-term scheduler |
   | Ready → Running | Dispatched by short-term scheduler |
   | Running → Ready | Time quantum expires / higher-priority process arrives (preemption) |
   | Running → Waiting | I/O request or event wait |
   | Waiting → Ready | I/O or event completes |
   | Running → Terminated | Process exits |

   - A Waiting process can **never** go directly to Running.

   </blockquote>
   </details>

5. **Information such as process ID, process state, priority and program counter is stored in the:** *[nipu bhai mcq clouditorg exam]*  
   (a) Page table  
   (b) File Allocation Table  
   (c) Process Control Block (PCB)  
   (d) Frame table

   answer: c — Process Control Block (PCB)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Process Control Block (PCB).** The OS keeps one PCB for every process, and that PCB stores everything the OS needs to manage the process: its ID, state, priority, program counter and more.

   A **PCB** (also called a *Task Control Block*) is a data structure inside the kernel. When the CPU switches from one process to another, the OS saves the old process's registers and program counter into its PCB and loads the new process's values from its PCB. All PCBs are linked from the **process table**, which is indexed by process ID (PID).

   ![Process Control Block fields: process state, process ID, program counter, CPU registers, memory information, process scheduling information, accounting information](images/operating-system-pcb-fields.webp)
   *Figure: Main fields of a Process Control Block. Source: GeeksforGeeks.*

   - **(a) Page table** – maps a process's virtual pages to physical frames (memory management), not process details.
   - **(b) File Allocation Table (FAT)** – records which disk clusters belong to which file.
   - **(d) Frame table** – records which physical memory frames are free or used.

   **Remember for the exam** – a PCB typically holds:
   - **Process ID (PID)** and parent ID
   - **Process state** (new, ready, running, waiting, terminated)
   - **Program counter** – address of the next instruction
   - **CPU registers** – saved during a context switch
   - **CPU-scheduling info** – priority, queue pointers
   - **Memory-management info** – base/limit registers, page table pointer
   - **Accounting info** – CPU time used, time limits
   - **I/O status info** – list of open files and devices

   </blockquote>
   </details>

6. **Which statement is TRUE when comparing threads with processes?** *[nipu bhai mcq clouditorg exam]*  
   (a) Threads take more time to create than processes  
   (b) Threads of the same process share code, data and files  
   (c) Context switching between threads is slower than between processes  
   (d) Threads are heavyweight while processes are lightweight

   answer: b — Threads of the same process share code, data and files  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Threads of the same process share code, data and files.** All threads of a process live in the same address space, so they share its code section, data section and open files. Each thread keeps only its own registers, program counter and stack.

   A **thread** is the smallest unit of execution inside a process. It is called a *lightweight process* because creating one does not need a new address space. Since threads share memory, they talk to each other easily, and switching between them is cheap; the OS does not need to change memory maps.

   ![Single-threaded vs multi-threaded process: code, data and files are shared while each thread has its own registers, stack and counter](images/operating-system-single-vs-multi-threaded-process.png)
   *Figure: Single-threaded and multi-threaded process. Source: GeeksforGeeks.*

   - **(a)** Wrong – threads take **less** time to create than processes.
   - **(c)** Wrong – thread context switching is **faster** than process context switching.
   - **(d)** Wrong – it is the reverse: threads are lightweight, processes are heavyweight.

   **Remember for the exam**

   | Feature | Process | Thread |
   |---|---|---|
   | Weight | Heavyweight | Lightweight |
   | Creation / termination | Slow | Fast |
   | Context switch | Slow | Fast |
   | Memory | Own address space | Shares the process's address space |
   | Private to each | Everything | Registers, PC, stack (in a TCB) |
   | If one blocks | Others unaffected | User-level threads: whole process may block |

   - **User-level threads** are managed by a library; **kernel-level threads** are managed by the OS.

   </blockquote>
   </details>

7. **In UNIX, a child process that has terminated but whose exit status has not yet been read by its parent is called a(n):** *[nipu bhai mcq clouditorg exam]*  
   (a) Orphan process  
   (b) Daemon process  
   (c) Zombie process  
   (d) Sleeping process

   answer: c — Zombie process  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Zombie process.** A zombie (also called a *defunct* process) has finished running, but its entry still sits in the process table because the parent has not yet read its exit status.

   In UNIX, when a child process ends, the kernel frees its memory but keeps a small entry in the process table holding the child's exit status. The parent reads that status by calling `wait()` or `waitpid()`. Only then is the entry removed. Until that moment the child is a *zombie*: dead, but not yet fully gone. Too many zombies can fill the process table, so the system cannot create new processes.

   - **(a) Orphan process** – a process that is still running but whose **parent has already ended**. It is adopted by `init` (PID 1).
   - **(b) Daemon process** – a background service process with no controlling terminal (e.g. `sshd`, `crond`).
   - **(d) Sleeping process** – a live process that is waiting for an event or a timer.

   **Remember for the exam**

   | Process type | Is it running? | Key point |
   |---|---|---|
   | Zombie | No, finished | Parent did not call `wait()` yet; shown as `Z` / `<defunct>` in `ps` |
   | Orphan | Yes | Parent died first; adopted by `init` / `systemd` |
   | Daemon | Yes, in background | Usually a deliberately orphaned service |

   - `fork()` creates a child; `exit()` ends it; `wait()` reaps it.
   - A zombie cannot be killed with `kill -9`; you must make the parent call `wait()` or end the parent.

   </blockquote>
   </details>

8. **After the short-term scheduler selects a process, which module actually gives that process control of the CPU?** *[nipu bhai mcq clouditorg exam]*  
   (a) Dispatcher  
   (b) Loader  
   (c) Spooler  
   (d) Linker

   answer: a — Dispatcher  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Dispatcher.** The short-term scheduler only *chooses* the next process. The dispatcher is the module that actually *gives* that process the CPU.

   The **dispatcher** does three jobs: it performs the **context switch** (saves the old process's state and loads the new one), it switches the CPU to **user mode**, and it **jumps** to the correct place in the new program so it continues where it stopped. Because it runs on every process switch, it must be very fast. The time it takes to stop one process and start another is called **dispatch latency**.

   - **(b) Loader** – copies an executable program from disk into memory before it runs.
   - **(c) Spooler** – puts jobs (like print jobs) in a queue on disk so a slow device can take them one by one.
   - **(d) Linker** – joins object files and libraries into one executable file.

   **Remember for the exam**

   | Scheduler | Also called | Job |
   |---|---|---|
   | Long-term | Job scheduler | Picks jobs from disk into memory; controls the *degree of multiprogramming* |
   | Short-term | CPU scheduler | Picks which ready process runs next; runs most often |
   | Medium-term | Swapper | Swaps processes out of / into memory |

   - Scheduler = **decision maker**; dispatcher = **action taker**.

   </blockquote>
   </details>

9. **Which scheduling criterion is defined as the number of processes completed per unit time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Turnaround time  
   (b) Response time  
   (c) Throughput  
   (d) Waiting time

   answer: c — Throughput  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Throughput.** Throughput is the number of processes that finish their work in one unit of time, for example 10 processes per second.

   CPU-scheduling algorithms are compared using a few standard measures called *scheduling criteria*. Throughput is a system-wide measure: it tells how much work the whole system gets done. The other common criteria are measured for each process. A good scheduler tries to **maximise** CPU utilisation and throughput and **minimise** turnaround, waiting and response time.

   - **(a) Turnaround time** – total time from a process's arrival to its completion.
   - **(b) Response time** – time from arrival until the process gets the CPU for the first time.
   - **(d) Waiting time** – total time a process spends waiting in the ready queue.

   **Remember for the exam**

   | Criterion | Formula / meaning | Goal |
   |---|---|---|
   | CPU utilisation | % of time CPU is busy | Maximise |
   | Throughput | Processes completed per unit time | Maximise |
   | Turnaround time (TAT) | Completion time − Arrival time | Minimise |
   | Waiting time (WT) | TAT − Burst time | Minimise |
   | Response time | First run time − Arrival time | Minimise |

   - **SJF** gives the minimum average waiting time.
   - **Round Robin** gives good response time for interactive users.

   </blockquote>
   </details>

10. **If the time quantum of round-robin scheduling becomes very large, the algorithm degenerates into** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) First-Come-First-Served (FCFS)  
   (b) Priority scheduling  
   (c) Shortest Job First  
   (d) Shortest Time Remaining

   answer: a — First-Come-First-Served (FCFS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) First-Come-First-Served (FCFS).** When the time quantum is larger than every CPU burst, no process is ever interrupted, so each one runs to completion in the order it arrived. That is FCFS.

   In **Round Robin (RR)**, every ready process gets the CPU for a fixed *time quantum*, then goes to the back of the ready queue. The quantum is what makes RR preemptive. If the quantum becomes very large, the timer never fires before a process finishes. The only thing that decides the order is the queue order, which is arrival order. So RR behaves exactly like FCFS.

   - **(b) Priority scheduling** – chooses by priority number; RR does not use priorities.
   - **(c) Shortest Job First** – chooses the shortest burst; RR never compares burst lengths.
   - **(d) Shortest Time Remaining** – preemptive SJF; again needs burst knowledge that RR does not use.

   **Remember for the exam**

   | Algorithm | Preemptive? | Starvation? | Key point |
   |---|---|---|---|
   | FCFS | No | No | Convoy effect |
   | SJF | No | Yes | Minimum average waiting time |
   | SRTF | Yes | Yes | Preemptive SJF |
   | Priority | Either | Yes (fixed by *aging*) | Smaller number often = higher priority |
   | Round Robin | Yes | No | Time quantum; large quantum → FCFS |

   </blockquote>
   </details>

11. **Four processes arrive at time 0 with CPU bursts 6, 8, 7 and 3. The average waiting time under SJF is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 7  
   (b) 6  
   (c) 9  
   (d) 8

   answer: a — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 7.** SJF runs the shortest burst first, so the order is 3, 6, 7, 8. The waiting times are 0, 3, 9, 16 and their average is 28 / 4 = 7.

   **Shortest Job First (SJF)** always picks the ready process with the smallest CPU burst. All four processes arrive at time 0, so we simply sort the bursts.

   Let the processes be P1 = 6, P2 = 8, P3 = 7, P4 = 3.

   | Order | Process | Burst | Start | Finish | Waiting time |
   |---|---|---|---|---|---|
   | 1st | P4 | 3 | 0 | 3 | 0 |
   | 2nd | P1 | 6 | 3 | 9 | 3 |
   | 3rd | P3 | 7 | 9 | 16 | 9 |
   | 4th | P2 | 8 | 16 | 24 | 16 |

   Step 1: Total waiting time = 0 + 3 + 9 + 16 = 28.
   Step 2: Average waiting time = 28 / 4 = **7**.

   - **(b) 6, (c) 9, (d) 8** – none of these match the calculation. (For comparison, FCFS in the given order 6, 8, 7, 3 gives waits 0, 6, 14, 21, average 10.25.)

   **Remember for the exam**
   - Waiting time = Start time − Arrival time (non-preemptive), or Turnaround time − Burst time.
   - Turnaround time = Completion time − Arrival time. Here: 3, 9, 16, 24 → average 13.
   - SJF is **optimal**: it gives the **minimum average waiting time** for a given set of processes.
   - SJF can cause **starvation** of long jobs, and the real burst length is hard to know in advance (it is predicted with *exponential averaging*).

   </blockquote>
   </details>

12. **What is turn around time (rounding to the nearest hundredth) for process 'B'?** *[nipu bhai mcq 557]*  
   (a) 7  
   (b) 11  
   (c) 15  
   (d) None of the above

   answer: b — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 11.** Process B finishes at 12.0001 and arrived at 1.0001, so its turnaround time is 12.0001 − 1.0001 = 11.00.

   The table for this question is not printed in the entry. It comes from a well-known quiz set that uses this process table with **preemptive priority scheduling**, where a **larger** priority number means a **higher** priority:

   | Process | Arrival | Burst | Priority |
   |---|---|---|---|
   | A | 0.0000 | 4 | 3 |
   | B | 1.0001 | 3 | 4 |
   | C | 2.0001 | 3 | 6 |
   | D | 3.0001 | 5 | 5 |

   *Preemptive* means a newly arrived process with a higher priority takes the CPU away from the running one at once.

   Step 1: A runs 0 → 1.0001. B arrives with priority 4 > 3, so B takes over.
   Step 2: B runs 1.0001 → 2.0001 (2 units left). C arrives with priority 6, so C takes over.
   Step 3: C runs 2.0001 → 5.0001 and finishes. D (priority 5) arrived at 3.0001 but could not beat C.
   Step 4: D runs 5.0001 → 10.0001 and finishes.
   Step 5: B runs its last 2 units, 10.0001 → **12.0001**.
   Step 6: A runs its last 2.9999 units, 12.0001 → 15.

   Turnaround time of B = Completion − Arrival = 12.0001 − 1.0001 = **11.00**.

   - **(a) 7** and **(c) 15** – do not match the Gantt chart above (15 is A's completion time).
   - **(d) None of the above** – wrong, because 11 is listed.

   **Remember for the exam**
   - Turnaround time = Completion time − Arrival time.
   - Waiting time = Turnaround time − Burst time (B: 11 − 3 = 8).
   - Priority scheduling can cause **starvation**; the fix is **aging** (slowly raising the priority of waiting processes).

   </blockquote>
   </details>

13. **What is the average turn around time (rounding to the nearest hundredth)** *[nipu bhai mcq 557]*  
   (a) 9  
   (b) 9.50  
   (c) 10.5  
   (d) None of the above

   answer: a — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 9.** The four turnaround times are 15, 11, 3 and 7. They add up to 36, and 36 / 4 = 9.00.

   This question uses the same process table as the previous one (it is not printed in the entry): A (arrival 0.0000, burst 4, priority 3), B (1.0001, 3, 4), C (2.0001, 3, 6), D (3.0001, 5, 5), scheduled by **preemptive priority** where a larger number means higher priority.

   Gantt chart: A 0–1.0001 → B 1.0001–2.0001 → C 2.0001–5.0001 → D 5.0001–10.0001 → B 10.0001–12.0001 → A 12.0001–15.

   | Process | Arrival | Completion | Turnaround (C − A) |
   |---|---|---|---|
   | A | 0.0000 | 15 | 15.00 |
   | B | 1.0001 | 12.0001 | 11.00 |
   | C | 2.0001 | 5.0001 | 3.00 |
   | D | 3.0001 | 10.0001 | 7.00 |

   Step 1: Sum = 15 + 11 + 3 + 7 = 36.
   Step 2: Average = 36 / 4 = **9.00**.

   - **(b) 9.50** and **(c) 10.5** – do not match the calculation.
   - **(d) None of the above** – wrong, because 9 is listed.

   **Remember for the exam**
   - Average turnaround time = (sum of all turnaround times) / number of processes.
   - Average waiting time = average TAT − average burst. Here: 9 − 15/4 = 9 − 3.75 = 5.25.
   - The odd arrival times like 1.0001 are used only so that no two events happen at exactly the same moment, which removes tie-breaking doubts.

   </blockquote>
   </details>

14. **Mutual exclusion problem occurs** *[nipu bhai mcq 561]*  
   (a) Between two disjoint processes that do not interact.  
   (b) Among processes that share resources.  
   (c) Among processes that do not use the same resource.  
   (d) None of the above

   answer: b — Among processes that share resources.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Among processes that share resources.** Mutual exclusion is needed only when two or more processes use the same resource (shared data, a printer, a file) and could otherwise use it at the same time and corrupt it.

   **Mutual exclusion** means that when one process is inside its *critical section* (the part of code that touches the shared resource), no other process may enter its own critical section for that resource. Without this rule, a **race condition** can happen: the final result depends on the exact order in which the processes run. For example, two processes both adding 1 to a shared counter can lose one update.

   - **(a)** Wrong – disjoint processes that never interact never conflict, so there is nothing to protect.
   - **(c)** Wrong – if they use different resources, there is no sharing and no conflict.
   - **(d)** Wrong – option (b) is correct.

   **Remember for the exam** – a correct critical-section solution must satisfy:
   - **Mutual exclusion** – only one process in the critical section at a time.
   - **Progress** – if nobody is inside, a waiting process must be allowed in without endless delay.
   - **Bounded waiting** – a limit on how many times others can enter before a waiting process gets its turn.
   - Tools: **semaphores**, **mutex locks**, **monitors**, Peterson's solution, `test-and-set` instruction.
   - Mutual exclusion is also one of the **four Coffman conditions for deadlock** (with hold-and-wait, no preemption, circular wait).

   </blockquote>
   </details>

15. **The main function of shared memory is to** *[nipu bhai mcq 572]*  
   (a) Use primary memory efficiently  
   (b) Do intra process communication  
   (c) Do inter process communication  
   (d) None of these

   answer: c — Do inter process communication  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Do inter process communication.** Shared memory is a block of memory that two or more processes can all read and write, so they can pass data to each other through it.

   Normally the OS keeps every process in its own address space, so one process cannot touch another's memory. **Inter-process communication (IPC)** is the set of methods that lets separate processes exchange data. With **shared memory**, the processes ask the OS to map one common region into all their address spaces. After that, writing to the region is ordinary memory access with no system call, so it is the **fastest** IPC method. The processes must still synchronise (for example with semaphores) so they do not write at the same time.

   - **(a)** Wrong – saving memory is a side effect at most; the main purpose is communication.
   - **(b)** Wrong – "intra-process" means inside one process; threads in one process already share memory and need no special mechanism.
   - **(d)** Wrong – option (c) is correct.

   **Remember for the exam**

   | IPC model | How data moves | Speed | Kernel involvement |
   |---|---|---|---|
   | Shared memory | Processes read/write a common region | Fastest | Only to set up the region |
   | Message passing | `send()` / `receive()` through the kernel | Slower | Every message |

   - Other IPC methods: **pipes**, named pipes (FIFOs), **message queues**, **sockets**, **signals**.
   - Message passing is easier for distributed systems; shared memory needs synchronisation by the programmer.

   </blockquote>
   </details>

16. **CPU-bound process spends more time in:** *[nipu bhai mcq 586]*  
   (a) I/O  
   (b) Memory  
   (c) CPU  
   (d) Disk

   answer: c — CPU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) CPU.** A CPU-bound process spends most of its time doing calculations, so it uses long CPU bursts and asks for I/O only rarely.

   Every process alternates between **CPU bursts** (computing) and **I/O bursts** (waiting for a device). A **CPU-bound** process, such as a video encoder or a scientific simulation, has a few long CPU bursts. An **I/O-bound** process, such as a text editor or a web server, has many short CPU bursts and spends most of its time waiting for I/O. The long-term scheduler should admit a good *mix* of both kinds so that the CPU and the devices both stay busy.

   - **(a) I/O** – that describes an I/O-bound process.
   - **(b) Memory** – memory is used by every process; it does not define the CPU-bound type.
   - **(d) Disk** – disk time is I/O time, the opposite of CPU-bound.

   **Remember for the exam**

   | Type | Burst pattern | Example |
   |---|---|---|
   | CPU-bound | Few, long CPU bursts | Compiling, number crunching |
   | I/O-bound | Many, short CPU bursts | Editors, database queries |

   - If all processes are I/O-bound, the ready queue is almost empty and the CPU sits idle.
   - If all are CPU-bound, device queues are empty and devices sit idle.
   - FCFS with one CPU-bound job and many I/O-bound jobs causes the **convoy effect**.

   </blockquote>
   </details>

17. **The bounded buffer problem is also known as ________** *[nipu bhai mcq 589]*  
   (a) Readers–Writers problem  
   (b) Dining–Philosophers problem  
   (c) Producer–Consumer problem  
   (d) None of the mentioned

   answer: c — Producer–Consumer problem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Producer–Consumer problem.** The bounded buffer problem and the producer–consumer problem are the same classic synchronisation problem.

   In this problem, a **producer** process puts items into a shared buffer and a **consumer** process takes them out. The buffer is *bounded*: it has a fixed number of slots, say n. So the producer must wait when the buffer is full, and the consumer must wait when it is empty. Both must also avoid changing the buffer at the same moment. The standard solution uses three **semaphores** (integer variables changed only by `wait()` and `signal()`):

   - `mutex = 1` – gives mutual exclusion on the buffer.
   - `empty = n` – counts empty slots; the producer waits on it.
   - `full = 0` – counts filled slots; the consumer waits on it.

   Why the others are wrong:
   - **(a) Readers–Writers** – many readers may read shared data together, but a writer needs it alone.
   - **(b) Dining Philosophers** – five philosophers share five chopsticks; it shows deadlock and starvation.
   - **(d) None of the mentioned** – wrong because (c) is correct.

   **Remember for the exam**

   | Classic problem | What it models |
   |---|---|
   | Bounded buffer / Producer–Consumer | Fixed-size shared buffer, full/empty waiting |
   | Readers–Writers | Shared database, many readers or one writer |
   | Dining Philosophers | Many processes needing several shared resources; deadlock |
   | Sleeping Barber | Waiting room with limited chairs |

   </blockquote>
   </details>

18. **Which of the following system calls does not return control to the calling point, on termination?** *[nipu bhai mcq 590]*  
   (a) fork  
   (b) exec  
   (c) ioctl  
   (d) longjmp

   answer: b — exec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) exec.** A successful `exec` replaces the calling process's whole memory image (code, data, stack) with a new program, so there is no old code left to return to.

   The `exec` family (`execl`, `execv`, `execvp` and others) loads a new program into the *current* process. The PID stays the same, but everything else is replaced and the new program starts from its `main()`. Therefore the lines written after a successful `exec` call never run. `exec` returns only if it **fails** (for example, the file does not exist), and then it returns −1.

   ```c
   execl("/bin/ls", "ls", NULL);
   printf("This line runs only if execl failed\n");
   ```

   - **(a) fork** – returns, in fact *twice*: the child's PID to the parent and 0 to the child.
   - **(c) ioctl** – a device-control system call; it does its job and returns to the caller.
   - **(d) longjmp** – it jumps back to an earlier `setjmp` point, but it is a C library function, not a system call, so it does not fit the question.

   **Remember for the exam**

   | Call | Returns? | Purpose |
   |---|---|---|
   | `fork()` | Twice (parent and child) | Create a new process (copy of the parent) |
   | `exec()` | Only on error | Replace process image with a new program |
   | `wait()` | Yes, when a child ends | Parent collects child's exit status |
   | `exit()` | Never | Terminate the calling process |

   - The usual way to run a new program in UNIX is **fork + exec**.

   </blockquote>
   </details>

19. **Concurrent processes are processes that** *[nipu bhai mcq 545], [nipu bhai mcq 590]*  
   (a) Do not overlap in time  
   (b) Overlap in time  
   (c) Are executed by a processor at the same time  
   (d) None of the above

   answer: b — Overlap in time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Overlap in time.** Two processes are *concurrent* when their lifetimes overlap: one starts before the other has finished, even if they never run at the very same instant.

   On a single CPU, the OS runs one process for a short time, then switches to another, then back. Each process is "in progress" during the same time period, so they **overlap in time**, but at any single instant only one is actually executing. This is called **interleaving**. On a multiprocessor, concurrent processes may also run at exactly the same time; that special case is called **parallelism**. So concurrency is about overlapping lifetimes, not necessarily simultaneous execution.

   - **(a) Do not overlap in time** – this describes *sequential* (serial) execution.
   - **(c) Are executed by a processor at the same time** – one processor executes only one process at a given instant; this wording describes parallelism, which is narrower than concurrency.
   - **(d) None of the above** – wrong because (b) is correct.

   **Remember for the exam**

   | Term | Meaning | Needs multiple CPUs? |
   |---|---|---|
   | Sequential | One after another, no overlap | No |
   | Concurrent | Lifetimes overlap; may interleave | No |
   | Parallel | Truly run at the same instant | Yes |

   - Concurrent processes that share data need **synchronisation** to avoid race conditions.
   - *Multiprogramming* gives concurrency on one CPU by keeping several jobs in memory.

   </blockquote>
   </details>

20. **Context switching involves:** *[nipu bhai mcq 585]*  
   (a) Changing files  
   (b) Kernel to user switch  
   (c) Saving/restoring CPU state  
   (d) Ending processes

   answer: c — Saving/restoring CPU state  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Saving/restoring CPU state.** A context switch saves the CPU state (registers, program counter and so on) of the running process into its PCB, then loads the saved state of the next process from that process's PCB.

   The **context** of a process is everything the CPU needs to continue it later: the program counter, CPU registers, stack pointer and memory-management information. When an interrupt or system call makes the OS switch processes, it stores P0's context in PCB0 and reloads P1's context from PCB1. Later the reverse happens, and P0 continues exactly where it stopped. During the switch the CPU does no useful user work, so context switching is pure **overhead**.

   ![Context switch between process P0 and P1: on an interrupt or system call the OS saves state into PCB0 and reloads state from PCB1, and later the reverse](images/operating-system-context-switch-save-restore-pcb.webp)
   *Figure: Context switching saves and reloads state through PCBs. Source: GeeksforGeeks.*

   - **(a) Changing files** – no files are changed; only CPU state is swapped.
   - **(b) Kernel to user switch** – that is a *mode switch*, which happens on every system call even without changing process.
   - **(d) Ending processes** – terminating a process is a different event.

   **Remember for the exam**
   - Context switch time is overhead; it depends on hardware support (e.g. multiple register sets).
   - Switching between **threads** of the same process is faster than between processes (no address-space change).
   - The **dispatcher** performs the context switch.
   - Triggers: timer interrupt (quantum over), I/O request, I/O completion interrupt, higher-priority process arriving, system call.

   </blockquote>
   </details>

21. **Which causes context switching?** *[nipu bhai mcq 586]*  
   (a) File creation  
   (b) I/O completion  
   (c) CPU burst ends  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Any event that hands control to the OS and changes who should run can lead to a context switch, and all three listed events can do that.

   A **context switch** happens when the OS stops one process and starts another. The OS gets the chance to switch whenever it regains control through an interrupt or a system call:

   - **(a) File creation** – creating a file is a *system call*. The kernel may need to read and write the disk, so the process can block and the OS switches to another process meanwhile.
   - **(b) I/O completion** – the device raises an *interrupt*. The waiting process moves back to the ready queue; if it has higher priority than the running one (in preemptive scheduling), the OS switches to it.
   - **(c) CPU burst ends** – the running process either finishes its burst and asks for I/O, or uses up its time quantum. Either way the scheduler picks another process.

   Because each option can cause a switch, the book's answer is (d). Strictly speaking, a quick file creation that does not block may return without a switch, so options (a) and (b) are "can cause" rather than "always cause".

   **Remember for the exam**
   - Main triggers of context switching: **timer interrupt** (quantum expired), **I/O request / blocking system call**, **I/O completion interrupt**, **arrival of a higher-priority process**, **process termination**.
   - A **mode switch** (user ↔ kernel) is not the same as a context switch; it can happen without changing the running process.
   - Context switch time is pure overhead.

   </blockquote>
   </details>

22. **I/O-bound process spends more time in:** *[nipu bhai mcq 586]*  
   (a) CPU  
   (b) I/O  
   (c) RAM  
   (d) Cache

   answer: b — I/O  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) I/O.** An I/O-bound process spends most of its life waiting for input/output devices such as disks, keyboards or networks, and uses the CPU only in short bursts.

   Every process alternates between **CPU bursts** (computing) and **I/O bursts** (waiting for a device). An **I/O-bound** process has many short CPU bursts with long I/O waits between them. Examples are a text editor that waits for keystrokes, or a program that copies files. Because it uses the CPU for only a moment each time, giving it the CPU quickly makes the system feel responsive.

   - **(a) CPU** – that is a CPU-bound process.
   - **(c) RAM** – all processes use RAM; it does not define I/O-bound.
   - **(d) Cache** – cache is part of the memory hierarchy, not a place where a process "spends time" waiting.

   **Remember for the exam**

   | Type | Bursts | Typical example | Scheduler note |
   |---|---|---|---|
   | I/O-bound | Many short CPU bursts | Editor, file copy, web server | Usually given higher priority |
   | CPU-bound | Few long CPU bursts | Compiler, simulation | Can cause convoy effect under FCFS |

   - The **long-term scheduler** tries to admit a balanced mix of both types.
   - I/O-bound processes spend most time in the **waiting (blocked)** state and in **device queues**.

   </blockquote>
   </details>

23. **Suppose that a process is in 'BLOCKED' state waiting for some I/O service. When the service is completed, it goes to the** *[nipu bhai mcq 545]*  
   (a) RUNNING state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

   answer: b — READY state  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) READY state.** When the I/O a blocked process was waiting for is finished, the process becomes able to run again, so it moves to the Ready state and joins the ready queue. It does not go straight to Running.

   A **blocked** (waiting) process cannot use the CPU until its event happens. When the device finishes, it sends an *interrupt*. The OS then marks the process as ready and puts it in the **ready queue**. The CPU may be busy with another process, so the blocked process must wait its turn like every other ready process. The scheduler later dispatches it to Running.

   - **(a) RUNNING state** – a process can reach Running only from Ready, by being dispatched.
   - **(c) SUSPENDED state** – a process is suspended only when it is swapped out of main memory, not when I/O completes.
   - **(d) TERMINATED state** – the process is not finished; it still has work to do after the I/O.

   **Remember for the exam**

   | From | To | Event |
   |---|---|---|
   | Running | Blocked | I/O request or event wait |
   | Blocked | Ready | I/O or event completes |
   | Blocked | Suspended Blocked | Swapped out to disk |
   | Suspended Blocked | Suspended Ready | Event completes while on disk |
   | Suspended Ready | Ready | Swapped back into memory |

   - There is **no** Blocked → Running transition in any standard state model.

   </blockquote>
   </details>

24. **The processes that are residing in main memory and are ready and waiting to execute are kept on a list called ________** *[nipu bhai mcq 584]*  
   (a) job queue  
   (b) ready queue  
   (c) execution queue  
   (d) process queue

   answer: b — ready queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ready queue.** The ready queue holds all processes that are in main memory, ready to run, and only waiting for the CPU.

   The OS keeps processes on several **scheduling queues**. The short-term (CPU) scheduler always picks the next process from the **ready queue** and gives it the CPU. The ready queue is usually a linked list of PCBs: a header points to the first and last PCB, and each PCB points to the next one.

   ![Ready queue holding processes P1, P2, P3 which the scheduler picks from to run on the CPU](images/operating-system-ready-queue-scheduler-cpu.webp)
   *Figure: Ready queue, scheduler and CPU. Source: GeeksforGeeks.*

   - **(a) job queue** – holds **all** processes in the system, including those still on disk.
   - **(c) execution queue** – not a standard OS queue name.
   - **(d) process queue** – a general phrase, not the specific name used for ready processes.

   **Remember for the exam**

   | Queue | Contains |
   |---|---|
   | Job queue | All processes in the system |
   | Ready queue | Processes in main memory, ready and waiting for the CPU |
   | Device (I/O) queue | Processes waiting for a particular I/O device; one per device |

   - The **short-term scheduler** picks from the ready queue.
   - The **long-term scheduler** moves jobs from the job pool on disk into memory (into the ready queue).
   - A process moves among these queues many times in its life (shown in a *queueing diagram*).

   </blockquote>
   </details>

25. **Ready queue contains:** *[nipu bhai mcq 585]*  
   (a) Blocked processes  
   (b) Terminated processes  
   (c) I/O-bound processes  
   (d) Ready-to-run processes

   answer: d — Ready-to-run processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Ready-to-run processes.** The ready queue holds processes that are in main memory and have everything they need except the CPU.

   When a process is admitted, or when its I/O finishes, or when its time slice ends, the OS puts its PCB into the **ready queue**. The CPU scheduler picks one process from this queue each time the CPU becomes free. Processes waiting for something else, such as a disk read, are not in the ready queue; they sit in a device queue instead.

   - **(a) Blocked processes** – they wait in **device (I/O) queues**, not in the ready queue.
   - **(b) Terminated processes** – they are finished and are removed from all scheduling queues.
   - **(c) I/O-bound processes** – this describes a *kind* of process, not a queue. An I/O-bound process is in the ready queue only when it is ready; most of the time it is waiting in a device queue.

   **Remember for the exam**
   - **Ready queue** → ready processes, waiting for the CPU.
   - **Device queue** → blocked processes, waiting for a device.
   - **Job queue** → every process in the system.
   - The ready queue is usually stored as a **linked list of PCBs**.
   - The number of processes in the ready queue is not limited by the number of CPUs; it depends on memory and queue size.

   </blockquote>
   </details>

26. **Bounded capacity and Unbounded capacity queues are referred to as ________** *[nipu bhai mcq 590]*  
   (a) Programmed buffering  
   (b) Automatic buffering  
   (c) User defined buffering  
   (d) No buffering

   answer: b — Automatic buffering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Automatic buffering.** In message passing, a link with a bounded or unbounded queue stores messages for the receiver automatically, so these two cases are called *automatic buffering*. The zero-capacity case is called *no buffering*.

   In **message passing**, processes talk by `send()` and `receive()`. Messages that are sent but not yet received wait in a temporary queue attached to the link. Standard textbooks (Silberschatz) describe three ways to build that queue:

   - **Zero capacity** – the queue holds no messages. The sender must block until the receiver takes the message (a *rendezvous*). This is "no buffering".
   - **Bounded capacity** – the queue has a finite length n. The sender blocks only when the queue is full.
   - **Unbounded capacity** – the queue length is (in theory) infinite, so the sender never blocks.

   The last two are grouped as **automatic buffering**, because the system stores messages for you.

   - **(a) Programmed buffering** – not a standard term for these queues.
   - **(c) User defined buffering** – not the textbook term; the buffering here is provided by the system.
   - **(d) No buffering** – that name belongs to the **zero-capacity** case only.

   **Remember for the exam**

   | Capacity | Sender blocks? | Name |
   |---|---|---|
   | Zero | Always, until received | No buffering (rendezvous) |
   | Bounded (n) | Only when queue is full | Automatic buffering |
   | Unbounded | Never | Automatic buffering |

   - Message passing can also be **blocking (synchronous)** or **non-blocking (asynchronous)** for both send and receive.

   </blockquote>
   </details>

27. **If a system contains n processors and n processes then what will be maximum and minimum processes in running state respectively.** *[nipu bhai mcq 554]*  
   (a) n, n  
   (b) n, 0  
   (c) n², 0  
   (d) n², n²

   answer: b — n, 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n, 0.** Each processor can run only one process at a time, so at most n processes can be running. At the other extreme, all n processes could be ready or blocked at the same moment, so the minimum is 0.

   A process is in the **Running** state only while a CPU is actually executing its instructions. One CPU executes one process at a time. With n processors and n processes:

   - **Maximum running = n** – every processor runs one process.
   - **Minimum running = 0** – for example, all n processes are blocked waiting for I/O, so no processor has a process in the running state (the CPUs sit idle).

   Why the others are wrong:
   - **(a) n, n** – the minimum cannot be forced to n; processes may block.
   - **(c) n², 0** and **(d) n², n²** – n processors can never run n² processes at once, and there are only n processes anyway.

   **Remember for the exam**

   | State | Minimum | Maximum (n CPUs, m processes) |
   |---|---|---|
   | Running | 0 | min(n, m) |
   | Ready | 0 | m (limited by ready-queue size, not CPUs) |
   | Blocked | 0 | m |

   - On a **single CPU**, at most **one** process can be running at any instant.
   - The number of ready or blocked processes does **not** depend on the number of CPUs.

   </blockquote>
   </details>

28. **PCB stands for:** *[nipu bhai mcq 584]*  
   (a) Process Control Block  
   (b) Program Control Block  
   (c) Process Communication Block  
   (d) Printed Circuit Board

   answer: a — Process Control Block  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Process Control Block.** PCB stands for Process Control Block, the kernel data structure that stores all the information the OS needs about one process.

   The OS creates a PCB when a process is created and deletes it when the process ends. The PCB is how the OS "knows" a process. During a **context switch**, the CPU state of the old process is saved into its PCB and the state of the new process is loaded from its PCB. All PCBs are reachable from the **process table**, and scheduling queues (ready queue, device queues) are lists of PCBs.

   - **(b) Program Control Block** – wrong word; a program is static, the PCB describes a running *process*.
   - **(c) Process Communication Block** – not a real OS term.
   - **(d) Printed Circuit Board** – this is a hardware PCB (electronics), not the OS meaning.

   **Remember for the exam** – contents of a PCB:
   - Process ID (PID), process state, priority
   - Program counter and CPU registers
   - Memory-management info (base/limit registers, page tables)
   - Accounting info (CPU time used)
   - I/O status info (open files, allocated devices)
   - Other names: **Task Control Block (TCB)** or **process descriptor**. In Linux it is `struct task_struct`.
   - For threads, each thread has a **Thread Control Block** holding its own registers, PC and stack pointer.

   </blockquote>
   </details>

29. **A process is:** *[nipu bhai mcq 584]*  
   (a) An instance of a program in execution  
   (b) A set of instructions stored on disk  
   (c) The same as a thread  
   (d) A type of computer virus

   answer: a — An instance of a program in execution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) An instance of a program in execution.** A process is a program that has been loaded into memory and is being run, together with its current activity.

   A **program** is just a file of instructions on disk; it is passive. When it starts running, the OS creates a **process**, which is active. A process includes the program code plus its current activity: the **program counter** (next instruction), **CPU registers**, and its own memory, which is divided into **text** (code), **data** (global variables), **heap** (dynamically allocated memory) and **stack** (function calls and local variables). The OS tracks each process with a Process Control Block (PCB).

   - **(b) A set of instructions stored on disk** – that is a *program*, not a process.
   - **(c) The same as a thread** – a thread is a smaller unit of execution *inside* a process; one process can have many threads.
   - **(d) A type of computer virus** – unrelated; a virus is malicious software.

   **Remember for the exam**

   | Memory section | Holds | Grows? |
   |---|---|---|
   | Text | Program code | Fixed |
   | Data | Global and static variables | Fixed |
   | Heap | `malloc` / `new` memory | Grows upward |
   | Stack | Function calls, local variables | Grows downward |

   - One program can create **many processes** (e.g. two browser windows).
   - Process states: **New, Ready, Running, Waiting, Terminated**.

   </blockquote>
   </details>

30. **Match List-I with List-II select the correct answer using the codes given below the lists:** *[nipu bhai mcq 578]*  
   | List-I | List-II |
   |---|---|
   | A. Disk scheduling | 1. Round robin |
   | B. Batch processing | 2. SCAN |
   | C. Time sharing | 3. LIFO |
   | D. Interrupt processing | 4. FIFO |
   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | 3 | 4 | 2 | 1 |
   | (b) | 4 | 3 | 2 | 1 |
   | (c) | 2 | 4 | 1 | 3 |
   | (d) | 2 | 1 | 4 | 3 |

   answer: c — 2 4 1 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A-2, B-4, C-1, D-3.** Disk scheduling uses SCAN, batch processing uses FIFO, time sharing uses Round Robin, and interrupt processing follows LIFO. This is GATE CS 1997, and the accepted answer is (c).

   Matching each item:

   - **A. Disk scheduling → 2. SCAN.** SCAN is a disk-scheduling algorithm: the disk arm moves from one end of the disk to the other, serving requests on the way, like an elevator.
   - **B. Batch processing → 4. FIFO.** Batch jobs are run one after another in the order they were submitted (first in, first out), which never starves a job.
   - **C. Time sharing → 1. Round robin.** Time-sharing systems give each user a small time slice in turn, which is exactly Round Robin.
   - **D. Interrupt processing → 3. LIFO.** When a new (higher-priority) interrupt arrives while one is being handled, the current handler's state is pushed on a stack, the new one is served first, and then the older one resumes. The most recent interrupt is finished first: last in, first out.

   Why the other codes are wrong:
   - **(a) 3-4-2-1** – matches disk scheduling with LIFO and time sharing with SCAN; both wrong.
   - **(b) 4-3-2-1** – matches disk scheduling with FIFO and batch with LIFO; wrong.
   - **(d) 2-1-4-3** – swaps batch (Round Robin) and time sharing (FIFO); wrong.

   **Remember for the exam**

   | Disk scheduling algorithm | Idea |
   |---|---|
   | FCFS | Serve requests in arrival order |
   | SSTF | Nearest request first; may starve far requests |
   | SCAN (elevator) | Sweep to one end, then reverse |
   | C-SCAN | Sweep one way, jump back to start |
   | LOOK / C-LOOK | Like SCAN / C-SCAN but turn at the last request |

   </blockquote>
   </details>

31. **Processes can communicate with each other using ____ and ____.** *[nipu bhai mcq 580]*  
   (a) Shared Memory and Message Passing  
   (b) Shared Memory and Data controller  
   (c) DMA and DMA controller  
   (d) Devices drivers and other peripherals

   answer: a — Shared Memory and Message Passing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Shared Memory and Message Passing.** These are the two basic models of *inter-process communication (IPC)*, the ways separate processes exchange data.

   Every process normally has its own private memory, so one process cannot simply read another's variables. The OS gives two ways around this:

   - **Shared memory:** the kernel sets up one memory region that both processes attach to. Process A writes into it and process B reads from it directly. It is very fast, because after setup the kernel is not involved. But the two processes must *synchronize* (for example with a semaphore) so they do not write at the same time.
   - **Message passing:** processes send and receive messages through the kernel using calls like `send()` and `receive()`. Nothing is shared directly, so it is simpler and safer, but every message costs a system call, so it is slower.

   ![Shared memory IPC: process A writes into a shared memory region and process B reads from the same region](images/operating-system-ipc-shared-memory.webp)
   *Figure: Shared memory model. Source: GeeksforGeeks.*

   ![Message passing IPC: process A sends a message to the kernel and the kernel delivers it to process B](images/operating-system-ipc-message-passing.webp)
   *Figure: Message passing model. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (b) "Data controller" is not an IPC mechanism.
   - (c) DMA (Direct Memory Access) moves data between I/O devices and memory without the CPU. It is not for process-to-process talk.
   - (d) Device drivers let the OS control hardware; they are not IPC methods.

   **Remember for the exam:**

   | Point | Shared memory | Message passing |
   |---|---|---|
   | Speed | Faster | Slower (kernel call each time) |
   | Kernel involvement | Only at setup | Every message |
   | Synchronization | Programmer must handle | Built in |
   | Best for | Large data, same machine | Small data, distributed systems |

   - Message passing is implemented with **pipes, message queues and sockets**.
   - Processes that share data are called *cooperating processes*; independent processes do not need IPC.

   </blockquote>
   </details>

32. **In preemptive scheduling:** *[nipu bhai mcq 585]*  
   (a) CPU is never taken  
   (b) Jobs run till completion  
   (c) CPU can be taken any time  
   (d) None

   answer: c — CPU can be taken any time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) CPU can be taken any time.** In *preemptive scheduling* the operating system can take the CPU away from a running process before it finishes.

   The *scheduler* is the part of the OS that decides which process uses the CPU. In preemptive scheduling, the scheduler can interrupt the running process when, for example, its time slice ends or a more important (higher-priority) or shorter process arrives. The interrupted process is not killed; it goes back to the **ready queue** and continues later from where it stopped. This keeps the system responsive, because no single process can hold the CPU for too long.

   In *non-preemptive* scheduling, once a process gets the CPU it keeps it until it finishes or blocks itself (for example, waiting for I/O).

   **Why the other options are wrong:**

   - (a) "CPU is never taken" describes non-preemptive scheduling, the opposite idea.
   - (b) "Jobs run till completion" is again non-preemptive behaviour (like FCFS).
   - (d) Wrong, because (c) is correct.

   **Remember for the exam:**

   | Algorithm | Preemptive? |
   |---|---|
   | FCFS | No |
   | SJF | No (its preemptive form is SRTF) |
   | SRTF (Shortest Remaining Time First) | Yes |
   | Round Robin | Yes |
   | Priority | Can be either |

   - Preemption causes more **context switches** (saving one process's state and loading another's), which adds overhead.
   - Time-sharing and real-time systems need preemptive scheduling.

   </blockquote>
   </details>

33. **Thread is:** *[nipu bhai mcq 585]*  
   (a) Process  
   (b) Lightweight process  
   (c) File pointer  
   (d) Interrupt

   answer: b — Lightweight process  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Lightweight process.** A *thread* is the smallest unit of execution inside a process, and it is called a lightweight process because it needs far fewer resources than a full process.

   A *process* is a program in execution with its own memory, open files and other resources. A thread lives inside a process. All threads of one process **share** the code, the data (global variables) and open files. Each thread keeps only a few private things: its own **program counter** (the next instruction), its **registers** and its **stack**. Because so little is private, creating a thread or switching between threads is much cheaper than doing the same with processes. That is why it is "light".

   **Why the other options are wrong:**

   - (a) A thread is a part of a process, not a full process with its own memory space.
   - (c) A file pointer marks a position inside an open file; it has nothing to do with execution.
   - (d) An interrupt is a signal to the CPU that an event needs attention; it is not a thread.

   **Remember for the exam:**

   - Threads share: **code, data, files, heap**.
   - Each thread has its own: **program counter, registers, stack, thread ID**.
   - Two types: **user-level threads** (managed by a library, fast to switch, kernel does not know about them) and **kernel-level threads** (managed by the OS, slower to switch but one blocking thread does not block the others).
   - Thread context switch is faster than process context switch.
   - Using many threads in one process is called **multithreading**.

   </blockquote>
   </details>

34. **Consider three CPU-intensive processes which required 10, 20 and 30 time units and arrives at times 0, 2 and 6 respectively. How many context switches are needed if the operating system implements a shortest remaining time first scheduling algorithm? Do not count the context switch at time 0 and at the end.** *[nipu bhai mcq 558]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2.** Under Shortest Remaining Time First, P1 is never preempted, so the CPU switches only twice: P1 to P2, and P2 to P3.

   *Shortest Remaining Time First (SRTF)* is the preemptive form of SJF. Whenever a new process arrives, the scheduler compares the remaining time of the running process with the burst time of the new one and runs whichever is smaller. A *context switch* means saving the state of one process and loading another onto the CPU.

   **Step-by-step trace** (P1 = 10 at t=0, P2 = 20 at t=2, P3 = 30 at t=6):

   - Step 1: t = 0, only P1 is present. P1 starts (this switch is not counted).
   - Step 2: t = 2, P2 arrives needing 20. P1 has 10 - 2 = 8 left. 8 < 20, so P1 continues.
   - Step 3: t = 6, P3 arrives needing 30. P1 has 4 left. 4 is smallest, so P1 continues.
   - Step 4: t = 10, P1 finishes. P2 (20) is shorter than P3 (30), so switch to P2. **Switch 1.**
   - Step 5: t = 30, P2 finishes. Switch to P3. **Switch 2.**
   - Step 6: t = 60, P3 finishes (end switch is not counted).

   | Time | 0-10 | 10-30 | 30-60 |
   |---|---|---|---|
   | Process | P1 | P2 | P3 |

   **Why the other options are wrong:**

   - (a) 1 forgets the second switch from P2 to P3.
   - (c) 3 would be correct only if the switch at time 0 were also counted (an ISRO 2017 variant of this question does that).
   - (d) 4 assumes extra preemptions that never happen, because the running process always has the shortest remaining time here.

   **Remember for the exam:**

   - SRTF checks for preemption only when a new process **arrives** or the running one finishes.
   - SRTF gives the **minimum average waiting time** but can **starve** long processes.
   - This is a GATE CS 2011 question; read carefully whether the first and last switches are counted.

   </blockquote>
   </details>

35. **What is a medium-term scheduler?** *[nipu bhai mcq 589]*  
   (a) It selects which process has to be brought into the ready queue  
   (b) It selects which process has to be executed next and allocates CPU  
   (c) It selects which process to remove from memory by swapping  
   (d) None of the mentioned

   answer: c — It selects which process to remove from memory by swapping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) It selects which process to remove from memory by swapping.** The medium-term scheduler handles *swapping*: it moves a process out of main memory to disk, and later brings it back.

   When RAM becomes too full, or too many processes are waiting, the OS can temporarily **swap out** a process: its memory image is copied to the disk and the process is marked *suspended*. This frees memory for other processes. Later, the medium-term scheduler **swaps it back in** so it can continue. In this way it reduces the *degree of multiprogramming* (the number of processes in memory) when needed.

   ![Seven-state process model showing Suspended Ready and Suspended Blocked states in secondary memory, with Suspend and Activate transitions](images/operating-system-seven-state-process-model.webp)
   *Figure: Suspend and activate transitions done by swapping. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) Choosing which process to bring into the ready queue (from the job pool) is the job of the **long-term scheduler**.
   - (b) Choosing which ready process runs next on the CPU is the job of the **short-term scheduler**.
   - (d) Wrong, because (c) is correct.

   **Remember for the exam:**

   | Scheduler | Also called | Job | Speed |
   |---|---|---|---|
   | Long-term | Job scheduler | Loads jobs into memory; controls degree of multiprogramming | Slowest, runs rarely |
   | Short-term | CPU scheduler | Picks the next ready process for the CPU | Fastest, runs very often |
   | Medium-term | Swapper | Swaps processes out and in | In between |

   - The **dispatcher** is the module that actually gives the CPU to the process chosen by the short-term scheduler.
   - Time-sharing systems often have no long-term scheduler but do use a medium-term scheduler.

   </blockquote>
   </details>

36. **In a time-sharing operating system, when the time slot given to a process is completed, the process goes from the RUNNING state to the** *[nipu bhai mcq 545]*  
   (a) BLOCKED state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

   answer: b — READY state  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) READY state.** When its time slice ends, the process is not finished and is not waiting for anything; it simply lost the CPU, so it goes back to the ready queue.

   In a *time-sharing* system each process gets a small fixed slice of CPU time called a *time quantum*. A hardware timer interrupts the CPU when the quantum runs out. The OS then saves the process's state and puts it at the end of the **ready queue**. It is still able to run; it is just waiting for its next turn. This transition is called **time-out** (or preemption).

   ![Five-state process model: New to Ready (admit), Ready to Running (dispatch), Running to Ready (time-out), Running to Blocked (event wait), Blocked to Ready (event occurs), Running to Exit (release)](images/operating-system-five-state-process-model.webp)
   *Figure: Five-state process model. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) BLOCKED (waiting) is entered only when the process itself asks for I/O or waits for an event.
   - (c) SUSPENDED means the process was swapped out of main memory to disk; a time-out does not do that.
   - (d) TERMINATED is reached only when the process finishes or is killed.

   **Remember for the exam:**

   | Transition | Cause |
   |---|---|
   | New to Ready | Admitted by the long-term scheduler |
   | Ready to Running | Dispatched by the dispatcher |
   | Running to Ready | Time quantum expires or a higher-priority process preempts |
   | Running to Blocked | I/O request or wait for an event |
   | Blocked to Ready | I/O completes or the event occurs |
   | Running to Terminated | Process finishes or is killed |

   - A blocked process can **never** go directly to Running; it must go to Ready first.

   </blockquote>
   </details>

37. **Starvation occurs when:** *[nipu bhai mcq 585]*  
   (a) Process runs forever  
   (b) No CPU is assigned  
   (c) Process waits indefinitely  
   (d) CPU is overloaded

   answer: c — Process waits indefinitely  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Process waits indefinitely.** *Starvation* means a ready process keeps waiting for the CPU (or another resource) for an unbounded time, because the scheduler keeps choosing other processes.

   The starving process is not stuck because of an error. It is ready to run, but the scheduling rule always favours someone else. For example, in **priority scheduling**, if high-priority processes keep arriving, a low-priority process may never be picked. In **SJF**, if short jobs keep arriving, a long job may wait forever. Starvation is also called *indefinite blocking*.

   The standard fix is **aging**: the OS slowly raises the priority of a process the longer it waits, so eventually it becomes the highest priority and gets the CPU.

   **Why the other options are wrong:**

   - (a) A process that runs forever is an infinite loop problem, not starvation (the starving process is the one that does not run).
   - (b) "No CPU is assigned" is too vague; at any moment many ready processes have no CPU, which is normal. Starvation is about waiting *without limit*.
   - (d) An overloaded CPU may make everything slow, but slowness for all is not starvation.

   **Remember for the exam:**

   | Algorithm | Can cause starvation? |
   |---|---|
   | FCFS | No |
   | Round Robin | No |
   | SJF / SRTF | Yes (long jobs) |
   | Priority | Yes (low-priority jobs) |
   | Multilevel Queue | Yes (lower queues) |

   - **Starvation vs deadlock:** in starvation, other processes still make progress; in deadlock, a group of processes all wait for each other and **none** can proceed.
   - Cure for starvation: **aging**.

   </blockquote>
   </details>

38. **Which of the following best defines the term 'process' in the context of an operating system?** *[nipu bhai mcq 588]*  
   (a) A program in execution  
   (b) A program in memory  
   (c) A request for system resources  
   (d) An instance of the OS kernel

   answer: a — A program in execution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A program in execution.** A *process* is a program that is currently running, together with everything the OS needs to run it.

   A *program* is a passive file on disk, such as `notepad.exe`; it just contains instructions. When you run it, the OS loads it into memory and creates a process. The process is an **active** thing: it has a **program counter** (pointing to the next instruction), CPU register values, a stack, a heap, data and open files. One program can give rise to many processes; opening two Notepad windows creates two separate processes from the same program.

   **Why the other options are wrong:**

   - (b) A program just sitting in memory is not necessarily executing; the key word is *execution*, with its current state.
   - (c) A request for system resources is a *system call*, not a process.
   - (d) The kernel is the core of the OS; a process is not an instance of it.

   **Remember for the exam:**

   - Program = **passive** entity; process = **active** entity.
   - Memory layout of a process: **text (code), data, heap, stack**.
   - Every process is described by a **Process Control Block (PCB)**.
   - Process states: **New, Ready, Running, Waiting (Blocked), Terminated**.
   - A **thread** is a lightweight unit of execution inside a process.
   - A new process is created in UNIX with the `fork()` system call.

   </blockquote>
   </details>

39. **Round robin scheduling falls under the category of ___** *[nipu bhai mcq 552]*  
   (a) Non-preemptive scheduling  
   (b) Preemptive scheduling  
   (c) All of the mentioned  
   (d) None of the mentioned

   answer: b — Preemptive scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Preemptive scheduling.** Round Robin takes the CPU away from a process as soon as its time quantum ends, even if the process is not finished. Taking the CPU away is exactly what *preemptive* means.

   In *Round Robin (RR)*, every ready process gets a small fixed slice of CPU time called the *time quantum* (for example 10 ms). A timer interrupt fires when the quantum ends. If the process still has work left, the OS moves it to the **back of the ready queue** and gives the CPU to the next process. So the scheduler does not wait for the process to finish or block.

   **Why the other options are wrong:**

   - (a) Non-preemptive scheduling lets a process keep the CPU until it finishes or blocks. RR does not allow that.
   - (c) An algorithm is either preemptive or not in its basic form; RR is only preemptive.
   - (d) Wrong, because (b) is correct.

   **Remember for the exam:**

   - RR = **FCFS + preemption by time quantum**.
   - If the quantum is **very large**, RR behaves like **FCFS**.
   - If the quantum is **very small**, there are too many context switches, so overhead becomes high.
   - Rule of thumb: about 80% of CPU bursts should be shorter than the quantum.
   - RR is **starvation-free** and is the best choice for **time-sharing** systems.
   - Its ready queue is a **circular (FIFO) queue**.
   - RR usually has a higher average turnaround time than SJF, but much better **response time**.

   </blockquote>
   </details>

40. **Consider the 3 processes, P1, P2 and P3 shown in the table.** *[nipu bhai mcq 552]*  
   | Process | Arrival time | Time Unit |
   |---|---|---|
   | P1 | 0 | 5 |
   | P2 | 1 | 7 |
   | P3 | 3 | 4 |
   The completion order of the 3 processes under the policies FCFS and RR2 (round robin scheduling with CPU quantum of 2 time units) are

   (a) FCFS: P1, P2, P3 / RR2: P1, P2, P3  
   (b) FCFS: P1, P3, P2 / RR2: P1, P3, P2  
   (c) FCFS: P1, P2, P3 / RR2: P1, P3, P2  
   (d) FCFS: P1, P3, P2 / RR2: P1, P2, P3

   answer: c — FCFS: P1, P2, P3 / RR2: P1, P3, P2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) FCFS: P1, P2, P3 / RR2: P1, P3, P2.** FCFS simply finishes jobs in arrival order, while Round Robin with quantum 2 lets the short P3 finish before the long P2.

   **FCFS** (First Come First Served) runs each process to completion in arrival order:

   | Time | 0-5 | 5-12 | 12-16 |
   |---|---|---|---|
   | Process | P1 | P2 | P3 |

   Completion order: **P1, P2, P3**.

   **RR2** (Round Robin, quantum = 2). A preempted process goes to the back of the ready queue; a process that arrives at the same moment is added before it.

   - Step 1: t=0-2, P1 runs (3 left). P2 arrived at 1. Queue: P2, P1.
   - Step 2: t=2-4, P2 runs (5 left). P3 arrived at 3. Queue: P1, P3, P2.
   - Step 3: t=4-6, P1 runs (1 left). Queue: P3, P2, P1.
   - Step 4: t=6-8, P3 runs (2 left). Queue: P2, P1, P3.
   - Step 5: t=8-10, P2 runs (3 left). Queue: P1, P3, P2.
   - Step 6: t=10-11, P1 runs and **finishes at 11**.
   - Step 7: t=11-13, P3 runs and **finishes at 13**.
   - Step 8: t=13-16, P2 runs and **finishes at 16**.

   Completion order: **P1, P3, P2**.

   **Why the other options are wrong:**

   - (a) RR2 order P1, P2, P3 is wrong; P3 finishes before P2.
   - (b) FCFS order P1, P3, P2 is wrong; FCFS never reorders by length.
   - (d) Both orders are swapped.

   **Remember for the exam:**

   - This is GATE CS 2012. In RR problems, keep a written queue after every slice.
   - Tie rule: a newly arriving process enters the queue **before** the process just preempted at the same instant.
   - Turnaround time = completion time - arrival time; waiting time = turnaround time - burst time.

   </blockquote>
   </details>

41. **What is PCB (Process control block)?** *[nipu bhai mcq 554]*  
   (a) A PCB just contains the information of terminated processes  
   (b) A PCB just contains information about new processes  
   (c) A PCB contains the information of processes that are in waiting for the state  
   (d) A PCB contains information about the process, i.e. registers

   answer: d — A PCB contains information about the process, i.e. registers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A PCB contains information about the process, i.e. registers.** The *Process Control Block (PCB)* is the data structure in which the OS stores everything about one process, including its saved CPU register values.

   Every process, whatever its state (new, ready, running, waiting), has its own PCB, created when the process is created and removed when it ends. When the OS performs a *context switch*, it saves the running process's register values and program counter into that process's PCB, and loads the next process's values from its PCB. That is how a process can stop and later continue exactly where it left off.

   ![Fields of a process control block: process state, process ID, program counter, CPU registers, memory information, scheduling information, accounting information](images/operating-system-pcb-fields.webp)
   *Figure: Main fields of a PCB. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) A terminated process's PCB is deleted; PCBs are mainly for live processes.
   - (b) PCBs are not only for new processes; every process has one through its whole life.
   - (c) Waiting processes have PCBs, but so do ready and running ones, so "just waiting" is wrong.

   **Remember for the exam:**

   - PCB is also called the **task control block**.
   - Main fields: **process state, PID, program counter, CPU registers, memory-management info (page tables), scheduling info (priority), accounting info, I/O status (open files)**.
   - PCBs are kept in **main memory (RAM)**, in the kernel's protected area.
   - The OS keeps all PCBs in a **process table**.
   - Context switching = save state into old PCB + load state from new PCB.

   </blockquote>
   </details>

42. **Process Control Block (PCB) of all running process reside in which of the following?** *[nipu bhai mcq 554]*  
   (a) RAM  
   (b) Hard disk  
   (c) Cache  
   (d) None of these

   answer: a — RAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) RAM.** PCBs are kept in main memory (RAM), inside the kernel's protected area, because the OS needs to read and update them very quickly.

   The *Process Control Block (PCB)* stores the state of a process: process ID, state, program counter, saved registers, scheduling and memory information. The scheduler and the dispatcher look at PCBs on every context switch, which can happen hundreds of times per second. Such frequent access is only practical if the PCBs stay in main memory. They live in **kernel space**, so ordinary user programs cannot read or change them. The OS links them together in a **process table** and in queues such as the ready queue.

   **Why the other options are wrong:**

   - (b) The hard disk is far too slow for data that is read on every context switch. (A swapped-out process's memory image may go to disk, but the OS still keeps its control information in memory.)
   - (c) Cache is a small hardware-managed buffer; the OS does not "store" PCBs there. Parts of a PCB may be copied into cache temporarily, but their home is RAM.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam:**

   - PCB location: **main memory, kernel space**.
   - Collection of all PCBs: **process table**.
   - Ready queue and device queues are usually **linked lists of PCBs**.
   - PCB is created at process creation and deleted at termination.
   - Saving and loading PCBs is the overhead of a **context switch**.

   </blockquote>
   </details>

43. **Starvation can be avoided by which of the following statements:** *[nipu bhai mcq 555]*  
   1. By using shortest job first resource allocation policy.
   2. By using first-come, first serve resource allocation policy.

   (a) 1 only  
   (b) 2 only  
   (c) 1 and 2 only  
   (d) None of the above

   answer: b — 2 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2 only.** First-Come First-Served avoids starvation because every process is served in arrival order, so each one is sure to reach the front of the queue. Shortest Job First does not avoid it.

   *Starvation* means a ready process waits for an unlimited time because the scheduler keeps choosing other processes.

   - **FCFS:** the ready queue is a plain FIFO line. A new process always joins at the back, so it can never jump ahead of a waiting one. Every process waits only for the finite jobs ahead of it, so it surely runs. Starvation is impossible. FCFS can still give long waits (the *convoy effect*), but long is not the same as unlimited.
   - **SJF:** always picks the shortest job. If short jobs keep arriving, a long job keeps getting pushed back and may never run. So statement 1 is false.

   **Why the other options are wrong:**

   - (a) Statement 1 is false: SJF *causes* starvation of long jobs.
   - (c) Includes the false statement 1.
   - (d) Statement 2 is true, so "none" is wrong.

   **Remember for the exam:**

   | Algorithm | Starvation possible? | Reason |
   |---|---|---|
   | FCFS | No | Strict arrival order |
   | Round Robin | No | Everyone gets a turn every cycle |
   | SJF / SRTF | Yes | Long jobs keep being overtaken |
   | Priority | Yes | Low-priority jobs keep being overtaken |
   | Multilevel Queue | Yes | Lower queues may never be served |
   | Multilevel Feedback Queue | Avoidable | Uses aging to move jobs up |

   - The general cure for starvation is **aging** (raising the priority of a process the longer it waits).

   </blockquote>
   </details>

44. **Suppose a system contains n processes and system uses the round robin algorithm for CPU scheduling then which data structure is best suited ready queue of the processes.** *[nipu bhai mcq 555]*  
   (a) Stack  
   (b) Queue  
   (c) Circular queue  
   (d) Tree

   answer: c — Circular queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Circular queue.** In Round Robin the scheduler goes through the ready processes one after another and, after the last one, comes back to the first, which is exactly how a circular queue works.

   In *Round Robin (RR)*, each process gets a fixed *time quantum*. The scheduler takes the process at the front of the ready queue and runs it for one quantum. If it finishes, it leaves. If not, it is put at the **tail** of the same queue. So the processes keep going round and round in the same order. A *circular queue* is a FIFO queue whose last position connects back to the first, so it supports this "take from front, put back at rear" cycle efficiently without shifting elements.

   ![Round Robin flowchart: select a process from the ready queue, run it for one time quantum, if not finished send it back to the ready queue, otherwise terminate](images/operating-system-round-robin-flowchart.webp)
   *Figure: How Round Robin cycles processes through the ready queue. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) A stack is LIFO (last in, first out); the newest process would always run first, which is unfair and not RR.
   - (b) A simple linear queue is FIFO, but it does not reuse freed front positions; the circular queue is the best fit for the repeating cycle.
   - (d) A tree is a non-linear, hierarchical structure, used for things like priority (heap) or CFS (red-black tree), not RR.

   **Remember for the exam:**

   | Scheduling | Suitable ready-queue structure |
   |---|---|
   | FCFS | FIFO queue |
   | Round Robin | Circular queue |
   | Priority / SJF | Priority queue (heap) |
   | Linux CFS | Red-black tree |

   - RR is **preemptive** and **starvation-free**, and it is designed for **time-sharing** systems.

   </blockquote>
   </details>

45. **If a system contains CPU bound processes then which of the following scheduling algorithm produces maximum efficiency of the CPU.** *[nipu bhai mcq 555]*  
   (a) FIFO  
   (b) Round robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) SJF.** Shortest Job First finishes the largest number of jobs in a given time, so it gives the maximum *throughput*, which is how this question measures CPU efficiency.

   A *CPU-bound* process spends most of its time computing and rarely waits for I/O, so it has long CPU bursts. *Throughput* is the number of processes completed per unit time. SJF always runs the job with the smallest CPU burst first. Short jobs leave the system quickly, so more jobs are completed early and the average waiting time is the smallest possible. SJF is proven optimal for average waiting time.

   Note: if "efficiency" were read as lowest switching overhead, FCFS (FIFO) would also be a defensible pick, because it never preempts. The book's key and the throughput reasoning point to SJF.

   **Why the other options are wrong:**

   - (a) FIFO/FCFS suffers from the **convoy effect**: one long CPU-bound job makes all others wait, raising average waiting time.
   - (b) Round Robin adds many **context switches** (each one is pure overhead), which wastes CPU time for long CPU-bound jobs.
   - (d) Priority scheduling optimises importance, not throughput, and can starve low-priority jobs.

   **Remember for the exam:**

   | Goal | Best algorithm |
   |---|---|
   | Minimum average waiting time | SJF (non-preemptive) / SRTF (preemptive) |
   | Maximum throughput | SJF |
   | Best response time, time-sharing | Round Robin |
   | Simplest, least overhead | FCFS |
   | Important jobs first | Priority |

   - SJF needs the next CPU burst length in advance, so in practice it is **predicted** (exponential averaging).
   - SJF can **starve** long jobs.

   </blockquote>
   </details>

46. **The time interval between the time of submission of a process to the time of completion of at process is known as which of the following?** *[nipu bhai mcq 555]*  
   (a) Waiting time  
   (b) Response time  
   (c) Turn around time  
   (d) None of these

   answer: c — Turn around time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Turn around time.** *Turnaround time* is the total time from when a process is submitted until it is completed.

   Turnaround time counts everything the process goes through: waiting in the ready queue, running on the CPU, and doing I/O. It is computed as:

   $$\text{Turnaround time} = \text{Completion time} - \text{Arrival time}$$

   For example, if a process arrives at 2 ms and finishes at 12 ms, its turnaround time is 10 ms. A good scheduling algorithm tries to keep the average turnaround time small.

   **Why the other options are wrong:**

   - (a) *Waiting time* counts only the time spent waiting in the ready queue: turnaround time minus burst time.
   - (b) *Response time* is the time from submission until the process **first** gets the CPU (its first response), not until it finishes.
   - (d) Wrong, because (c) is correct.

   **Remember for the exam:**

   | Term | Formula / meaning | Goal |
   |---|---|---|
   | Turnaround time (TAT) | Completion time - Arrival time | Minimise |
   | Waiting time (WT) | TAT - Burst time | Minimise |
   | Response time (RT) | First CPU time - Arrival time | Minimise |
   | Throughput | Processes completed / unit time | Maximise |
   | CPU utilisation | Busy time / total time | Maximise |

   - Burst time (BT) is the CPU time a process needs.
   - For a non-preemptive algorithm, response time = waiting time.

   </blockquote>
   </details>

47. **The jobs are assumed to have arrived at time 0 and in the order p, q, r, s, t. Calculate the departure time for job p if scheduling is round- robin with time slice of 1.** *[nipu bhai mcq 556]*  
   | Job ID | CPU Burst Time |
   |---|---|
   | p | 4 |
   | q | 1 |
   | r | 8 |
   | s | 1 |
   | t | 2 |

   (a) 16  
   (b) 10  
   (c) 11  
   (d) 12

   answer: c — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 11.** With a time slice of 1, job p gets one unit every round, and its fourth (last) unit ends at time 11.

   In *Round Robin (RR)*, the ready processes take turns in a fixed order, each running for one *time slice* (here 1 unit). A finished job leaves the queue; an unfinished one goes to the back. The *departure time* (completion time) is the moment a job finishes.

   Bursts: p = 4, q = 1, r = 8, s = 1, t = 2. All arrive at 0 in the order p, q, r, s, t.

   | Time slot | 0-1 | 1-2 | 2-3 | 3-4 | 4-5 | 5-6 | 6-7 | 7-8 | 8-9 | 9-10 | 10-11 |
   |---|---|---|---|---|---|---|---|---|---|---|---|
   | Job | p | q | r | s | t | p | r | t | p | r | p |
   | Left after slot | p=3 | q done | r=7 | s done | t=1 | p=2 | r=6 | t done | p=1 | r=5 | **p done** |

   - Round 1 (0-5): p, q, r, s, t. q and s finish (at 2 and 4).
   - Round 2 (5-8): p, r, t. t finishes at 8.
   - Round 3 (8-10): p, r.
   - Step: 10-11 p runs its last unit, so **p departs at 11**. r then runs alone until 16.

   **Why the other options are wrong:**

   - (a) 16 is the departure time of r, the last job.
   - (b) 10 is one unit early; at t=10 p still has 1 unit left.
   - (d) 12 is one unit late; it would be the answer only if p's turn came after r again.

   **Remember for the exam:**

   - Write the queue after every slice; this avoids most RR mistakes.
   - Completion times here: q = 2, s = 4, t = 8, p = 11, r = 16.
   - Turnaround time of p = 11 - 0 = 11; waiting time of p = 11 - 4 = 7.

   </blockquote>
   </details>

48. **Below process arrive in the order P1, P2, P3 and are served in FCFS order. The average turn around and average waiting time is______ time is______** *[nipu bhai mcq 556]*  
   | Process | CPU Burst time | Arrival Time |
   |---|---|---|
   | P1 | 5 | 0 |
   | P2 | 3 | 1 |
   | P3 | 4 | 2 |
   | P4 | 1 | 3 |

   (a) 4.5 millisec, 6.25 millisec  
   (b) 3.5 millisec, 4.75 millisec  
   (c) 8 millisec, 4.75 millisec  
   (d) 4.75 millisec, 8 millisec

   answer: c — 8 millisec, 4.75 millisec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8 millisec, 4.75 millisec.** Average turnaround time is 32/4 = 8 ms and average waiting time is 19/4 = 4.75 ms.

   In *FCFS* (First Come First Served) the CPU runs processes in arrival order, each to completion. The question mentions three processes, but the table has four (P1 to P4), so all four are used.

   Gantt chart:

   | Time | 0-5 | 5-8 | 8-12 | 12-13 |
   |---|---|---|---|---|
   | Process | P1 | P2 | P3 | P4 |

   Formulas: turnaround time (TAT) = completion time (CT) - arrival time (AT); waiting time (WT) = TAT - burst time (BT).

   | Process | AT | BT | CT | TAT | WT |
   |---|---|---|---|---|---|
   | P1 | 0 | 5 | 5 | 5 | 0 |
   | P2 | 1 | 3 | 8 | 7 | 4 |
   | P3 | 2 | 4 | 12 | 10 | 6 |
   | P4 | 3 | 1 | 13 | 10 | 9 |

   - Average TAT = (5 + 7 + 10 + 10) / 4 = 32 / 4 = **8 ms**
   - Average WT = (0 + 4 + 6 + 9) / 4 = 19 / 4 = **4.75 ms**

   The question asks for "average turnaround and average waiting time" in that order, so the pair is (8, 4.75).

   **Why the other options are wrong:**

   - (a) and (b) do not match either computed value.
   - (d) has the two right numbers in the wrong order (waiting first, then turnaround).

   **Remember for the exam:**

   - FCFS is **non-preemptive**, so for it response time = waiting time.
   - FCFS suffers from the **convoy effect**: here tiny P4 (1 ms) waits 9 ms behind longer jobs. SJF would reduce the average waiting time.
   - Always check that the average uses the number of processes in the table.

   </blockquote>
   </details>

49. **Consider the following performance table for FCFS scheduling For this batch of processes, the throughout with be------** *[nipu bhai mcq 557]*  
   | Position in batch | Job arrival time (AI) | Job completion time (Ci) |
   |---|---|---|
   | 1 | 3 | 8 |
   | 2 | 8 | 10 |
   | 3 | 10 | 16 |
   | 4 | 12 | 18 |
   | 5 | 15 | 29 |

   (a) 0.184  
   (b) 0.192  
   (c) 0.269  
   (d) 0.238

   answer: b — 0.192  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 0.192.** Throughput = jobs completed / time taken = 5 / (29 - 3) = 5 / 26 ≈ 0.192 jobs per time unit.

   *Throughput* measures how much work the system finishes per unit of time: the number of processes completed divided by the length of the time interval in which they were processed.

   Step 1: Count the jobs. The batch has **5** jobs, and all of them complete.

   Step 2: Find the time interval. The batch starts when the first job arrives, at time **3**, and ends when the last job completes, at time **29**. So the interval is 29 - 3 = **26** time units.

   Step 3: Divide.

   $$\text{Throughput} = \frac{5}{26} \approx 0.1923$$

   **Why the other options are wrong:**

   - (a) 0.184, (c) 0.269 and (d) 0.238 do not come from 5 jobs over the batch interval. (For example, measuring from time 0 would give 5/29 ≈ 0.172, which is not offered either.)

   **Remember for the exam:**

   | Metric | Formula |
   |---|---|
   | Throughput | Number of jobs completed / total time |
   | Turnaround time | Completion time - Arrival time |
   | Waiting time | Turnaround time - Burst time |
   | CPU utilisation | CPU busy time / total time |

   - Throughput should be **maximised**; the time metrics should be **minimised**.
   - With the same table you can also find turnaround times: 5, 2, 6, 6, 14 (average 33/5 = 6.6).

   </blockquote>
   </details>

50. **Consider we have four processes P1, P2, P3 and P4 and consider the following table. Consider the a < b < c < d where a, b, c and d is the execution time of P1, P2, P3 and P4 respectively** *[nipu bhai mcq 557]*  
   | Process | Execution time |
   |---|---|
   | P1 | a |
   | P2 | b |
   | P3 | c |
   | P4 | d |
   What is the average turn around time when shortest job first CPU scheduling algorithm is used?

   (a) (3a + 4b+c+d)/4  
   (b) (4a+3b+2c+ d)/4  
   (c) (a+2b+3c+4d)/4  
   (d) None of these

   answer: b — (4a+3b+2c+ d)/4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (4a + 3b + 2c + d)/4.** SJF runs the jobs in order a, b, c, d; the shortest job's time is added into all four completion times, so it gets weight 4.

   *Shortest Job First (SJF)* always runs the process with the smallest execution time first. Since a < b < c < d and all processes arrive at time 0, the order is P1, P2, P3, P4.

   | Time | 0 to a | a to a+b | a+b to a+b+c | a+b+c to a+b+c+d |
   |---|---|---|---|---|
   | Process | P1 | P2 | P3 | P4 |

   Because arrival time is 0, turnaround time = completion time:

   - P1: a
   - P2: a + b
   - P3: a + b + c
   - P4: a + b + c + d

   Sum = 4a + 3b + 2c + d, so

   $$\text{Average TAT} = \frac{4a + 3b + 2c + d}{4}$$

   **Why the other options are wrong:**

   - (a) The weights 3, 4, 1, 1 do not come from any valid order.
   - (c) (a + 2b + 3c + 4d)/4 is what you get if the **longest** job runs first (the reverse order), which gives the worst average.
   - (d) Wrong, because (b) is correct.

   **Remember for the exam:**

   - Running shortest jobs first puts the **largest weight on the smallest time**, which is exactly why SJF gives the **minimum average waiting and turnaround time**.
   - Average waiting time here = (0 + a + (a+b) + (a+b+c))/4 = (3a + 2b + c)/4.
   - SJF is optimal but needs burst times in advance and can **starve** long jobs.

   </blockquote>
   </details>

51. **Which of the following Statement is TRUE for Shortest-Job-First Scheduling** *[nipu bhai mcq 558]*  
   1. The SJF algorithm is a special case of the general priority-scheduling algorithm
   2. It can be implemented at the level of short-term CPU scheduling
   3. A non-preemptive SJF algorithm will allow the currently running process to finish its CPU burst
   4. A preemptive SJF algorithm will preempt the currently executing process

   (a) 1, 2, 4  
   (b) 1, 2, 3  
   (c) 1, 3, 4  
   (d) 1, 2, 3, 4

   answer: c — 1, 3, 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1, 3, 4.** Statement 2 is false: the standard textbook (Silberschatz) says SJF *cannot* be implemented exactly at the level of short-term CPU scheduling, because the length of the next CPU burst is not known in advance.

   Checking each statement:

   - **Statement 1 – true.** SJF is a special case of *priority scheduling*, where the priority is the inverse of the (predicted) next CPU burst: the shorter the burst, the higher the priority.
   - **Statement 2 – false.** The *short-term scheduler* picks the next process for the CPU many times per second. At that moment it has no way to know exactly how long the next CPU burst will be. So pure SJF is used mainly in **long-term (job) scheduling** in batch systems, where the user states a time limit. For short-term scheduling, the OS can only **approximate** SJF by predicting the next burst from past bursts (exponential averaging).
   - **Statement 3 – true.** Non-preemptive SJF lets the running process finish its current CPU burst, even if a shorter job arrives.
   - **Statement 4 – true.** Preemptive SJF preempts the running process when a new job with a shorter burst arrives. This form is called **Shortest Remaining Time First (SRTF)**.

   **Why the other options are wrong:**

   - (a) and (b) include the false statement 2 and each leave out a true statement.
   - (d) includes the false statement 2.

   **Remember for the exam:**

   | Point | SJF |
   |---|---|
   | Optimal for | Minimum average waiting time |
   | Preemptive form | SRTF |
   | Special case of | Priority scheduling |
   | Main problem | Burst length unknown; must be predicted |
   | Prediction formula | $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$ |
   | Risk | Starvation of long jobs |

   </blockquote>
   </details>

52. **Match List-I and List-II and select correct answer using codes given below:** *[nipu bhai mcq 558]*  
   | List-I | List-II |
   |---|---|
   | A. Fork | 1. Inter process communication |
   | B. Context switch | 2. Process creation |
   | C. Degree of multiprogramming | 3. Dispatcher |
   | D. Message passing | 4. Long term scheduler |
   | | A | B | C | D |
   |---|---|---|---|---|
   | a) | 2 | 1 | 4 | 3 |
   | b) | 1 | 4 | 3 | 2 |
   | c) | 1 | 4 | 2 | 3 |
   | d) | 2 | 3 | 4 | 1 |

   answer: d — 2 3 4 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A-2, B-3, C-4, D-1.** Fork creates a process, the dispatcher does the context switch, the long-term scheduler controls the degree of multiprogramming, and message passing is a form of inter-process communication.

   - **A. Fork → 2. Process creation.** `fork()` is the UNIX system call that creates a new *child process*, an almost exact copy of the calling *parent process*.
   - **B. Context switch → 3. Dispatcher.** A *context switch* saves the state of the running process into its PCB and loads the state of the next process. The *dispatcher* is the OS module that does this, then switches to user mode and jumps to the right instruction of the new process.
   - **C. Degree of multiprogramming → 4. Long term scheduler.** The *degree of multiprogramming* is the number of processes in main memory. The long-term (job) scheduler decides how many jobs to admit into memory, so it controls this number.
   - **D. Message passing → 1. Inter process communication.** Message passing (`send`/`receive` through the kernel) is one of the two IPC models; the other is shared memory.

   **Why the other options are wrong:**

   - (a) Matches context switch with IPC and message passing with the dispatcher, both wrong.
   - (b) Says fork is IPC and context switch is the long-term scheduler, both wrong.
   - (c) Says fork is IPC and degree of multiprogramming is process creation, both wrong.

   **Remember for the exam:**

   | Term | Linked with |
   |---|---|
   | `fork()` | Creates child process (returns 0 in child, child's PID in parent) |
   | `exec()` | Replaces the process image with a new program |
   | Dispatcher latency | Time to stop one process and start another |
   | Long-term scheduler | Degree of multiprogramming |
   | Medium-term scheduler | Swapping |
   | Short-term scheduler | Picks next process for CPU |
   | IPC models | Shared memory, message passing |

   </blockquote>
   </details>

53. **A thread** *[nipu bhai mcq 560]*  
   (a) is a light weight process where the context switching is low  
   (b) is light weight process where the context a switching is high  
   (c) is used to speed up paging  
   (d) None of the above

   answer: a — is a light weight process where the context switching is low  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) is a light weight process where the context switching is low.** Threads of the same process share most of their resources, so switching between them saves and loads very little, which makes the context-switch cost **low**, not high.

   A *thread* is the smallest unit of execution inside a process. All threads of one process share the **code, data and open files**. Each thread keeps only its own **program counter, registers and stack**. A *context switch* means saving the state of the running unit and loading the state of the next one. Between two threads of the same process, the memory map (page tables) does not change, so the OS only swaps a small amount of state. That is why a thread is called a *lightweight process*: it is cheap to create and cheap to switch.

   ![Single-threaded process with one set of registers, stack and counter versus multi-threaded process where threads share code, data and files but each has its own registers, stack and counter](images/operating-system-single-vs-multi-threaded-process.png)
   *Figure: Single-threaded vs multi-threaded process. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (b) Says the context switching is **high**; that contradicts the very reason threads are called lightweight. (The book's key gave this option, which is a mistake.)
   - (c) Threads have nothing to do with speeding up paging; paging is a memory-management technique.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam:**

   | Point | Process | Thread |
   |---|---|---|
   | Weight | Heavyweight | Lightweight |
   | Memory | Own address space | Shares the process's address space |
   | Creation time | More | Less |
   | Context switch | Slower | Faster |
   | Communication | Needs IPC | Through shared memory directly |

   - Thread context switch is cheaper still for **user-level threads** (no kernel involvement) than for **kernel-level threads**.

   </blockquote>
   </details>

54. **Which scheduling algorithm may lead to starvation?** *[nipu bhai mcq 584]*  
   (a) FCFS  
   (b) SJF  
   (c) Round Robin  
   (d) Multilevel Queue

   answer: b — SJF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SJF.** Shortest Job First can starve a long process, because new short processes may keep arriving and always get the CPU first.

   *Starvation* means a ready process waits for an unlimited time because the scheduler keeps choosing others. In *SJF*, the scheduler always picks the process with the smallest CPU burst. Imagine one long job (100 ms) waiting while short jobs (2 ms each) keep arriving. Every time the CPU becomes free, a short job is chosen, so the long job may wait forever.

   Note: a Multilevel Queue can also starve the processes in its low-priority queues, but SJF is the classic textbook example this question expects.

   **Why the other options are wrong:**

   - (a) FCFS serves processes strictly in arrival order, so every process eventually reaches the front. No starvation.
   - (c) Round Robin gives every ready process one time quantum per cycle, so each waits at most (n - 1) × quantum. No starvation.
   - (d) Multilevel Queue can starve lower queues, but it is not the standard answer; SJF is the one always listed.

   **Remember for the exam:**

   | Algorithm | Starvation? | Who starves |
   |---|---|---|
   | FCFS | No | – |
   | Round Robin | No | – |
   | SJF / SRTF | Yes | Long jobs |
   | Priority | Yes | Low-priority jobs |
   | Multilevel Queue | Yes | Jobs in lower queues |
   | Multilevel Feedback Queue | Can be prevented | Uses aging |

   - Solution to starvation: **aging** – slowly increase the priority of a process the longer it waits.
   - Starvation is different from **deadlock**: in starvation others still make progress; in deadlock none of the involved processes can proceed.

   </blockquote>
   </details>

55. **The primary difference between a process and a thread is:** *[nipu bhai mcq 584]*  
   (a) A thread is a part of a process  
   (b) A process is less resource-intensive  
   (c) Threads do not share resources  
   (d) All of the above

   answer: a — A thread is a part of a process  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A thread is a part of a process.** A process is a running program with its own resources, and a thread is a single flow of execution that lives inside a process.

   Every process has at least one thread. A process can create several threads, and all of them **share** the process's memory (code, data, heap) and its open files. Each thread has only a few private things: its own program counter, registers and stack. So the thread is a part of the process, not an independent unit with its own resources.

   **Why the other options are wrong:**

   - (b) It is the opposite: a **process** is *more* resource-intensive, because it needs its own address space, PCB and resources. Threads are the lightweight ones.
   - (c) Threads of the same process **do** share resources (code, data, files). Separate processes are the ones that do not share.
   - (d) "All of the above" is wrong because (b) and (c) are false.

   **Remember for the exam:**

   | Point | Process | Thread |
   |---|---|---|
   | Definition | Program in execution | Unit of execution inside a process |
   | Memory | Separate address space | Shares the process's address space |
   | Resource use | High (heavyweight) | Low (lightweight) |
   | Creation / switch | Slower | Faster |
   | Communication | Needs IPC (pipes, shared memory) | Directly through shared data |
   | Protection | Isolated from other processes | No protection between threads |
   | Control block | PCB | TCB (Thread Control Block) |

   - A crash in one thread can bring down the whole process; a crash in one process usually does not affect others.

   </blockquote>
   </details>

56. **Best for time-sharing systems:** *[nipu bhai mcq 585]*  
   (a) FCFS  
   (b) SJF  
   (c) Round Robin  
   (d) Priority

   answer: c — Round Robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Round Robin.** Round Robin was designed for *time-sharing* systems: it gives each process a small fixed slice of CPU time in turn, so every user gets a quick response.

   A *time-sharing* (multitasking) system lets many users or programs use the computer at the same time, and each one should feel that the machine responds immediately. Round Robin achieves this by giving each ready process a *time quantum* (for example 10–100 ms). When the quantum ends, the process is preempted and moved to the back of the ready queue. With n processes, no process waits more than (n - 1) × quantum before its next turn, so the **response time** is short and fair for everyone.

   **Why the other options are wrong:**

   - (a) FCFS is non-preemptive. One long job can hold the CPU and freeze everyone else (convoy effect), which is bad for interactive users.
   - (b) SJF needs burst lengths in advance and can starve long jobs. It suits batch systems.
   - (d) Priority scheduling serves important jobs first and can starve low-priority ones; it is not fair sharing.

   **Remember for the exam:**

   | System type | Best-suited scheduling |
   |---|---|
   | Time-sharing / interactive | Round Robin |
   | Batch | FCFS, SJF |
   | Real-time | Priority (preemptive), EDF, Rate Monotonic |
   | Mixed foreground/background | Multilevel Queue |

   - RR is preemptive and starvation-free.
   - A quantum that is too small causes too many context switches; one that is too large turns RR into FCFS.

   </blockquote>
   </details>

57. **Not a CPU scheduling algorithm:** *[nipu bhai mcq 585]*  
   (a) FCFS  
   (b) SJF  
   (c) LIFO  
   (d) Round Robin

   answer: c — LIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) LIFO.** LIFO (Last In, First Out) is the rule of a *stack*, not a standard CPU scheduling algorithm.

   A *CPU scheduling algorithm* decides which ready process gets the CPU next. If the OS used LIFO, the most recently arrived process would always run first. Processes that arrived earlier would keep getting pushed down and could wait forever, which is unfair and causes starvation. So operating systems do not use it for CPU scheduling. LIFO appears in data structures (stack), function-call handling and inventory accounting.

   **Why the other options are wrong:**

   - (a) FCFS (First Come First Served) is a real, non-preemptive scheduling algorithm.
   - (b) SJF (Shortest Job First) is a real scheduling algorithm that minimises average waiting time.
   - (d) Round Robin is a real, preemptive algorithm used in time-sharing systems.

   **Remember for the exam:**

   Standard CPU scheduling algorithms:

   - **FCFS** – first come, first served; non-preemptive.
   - **SJF** – shortest burst first; non-preemptive.
   - **SRTF** – shortest remaining time first; preemptive SJF.
   - **Priority** – highest priority first; either form.
   - **Round Robin** – fixed time quantum; preemptive.
   - **Multilevel Queue** and **Multilevel Feedback Queue**.
   - **LJF / LRTF** – longest job first / longest remaining time first (rarely used, but they do exist in textbooks).

   Other "FIFO/LRU/Optimal" names belong to **page replacement**, and "SCAN/C-SCAN/SSTF" belong to **disk scheduling** – do not mix them up.

   </blockquote>
   </details>

58. **Starvation-free algorithm:** *[nipu bhai mcq 585]*  
   (a) SJF  
   (b) FCFS  
   (c) Priority  
   (d) Multilevel

   answer: b — FCFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) FCFS.** First-Come First-Served is starvation-free: processes are served strictly in arrival order, so every process eventually reaches the front of the queue.

   *Starvation* means a ready process waits for an unlimited time because the scheduler keeps choosing others. In FCFS, a new process always joins the **back** of the ready queue and nobody can jump ahead of it. A process only waits for the finite number of jobs already in front of it, so its wait is always limited. Its wait may be long (the *convoy effect*, when a long job delays short ones), but it is never unlimited.

   **Why the other options are wrong:**

   - (a) SJF can starve long jobs if short jobs keep arriving.
   - (c) Priority scheduling can starve low-priority processes if higher-priority ones keep arriving (unless aging is used).
   - (d) Multilevel queue scheduling can starve processes in lower-priority queues.

   **Remember for the exam:**

   | Algorithm | Starvation-free? |
   |---|---|
   | FCFS | Yes |
   | Round Robin | Yes |
   | SJF / SRTF | No |
   | Priority | No (fixed by aging) |
   | Multilevel Queue | No |
   | Multilevel Feedback Queue | Yes, if aging is used |

   - **Aging** = gradually raising the priority of a process that has waited long; it removes starvation from priority-based schemes.
   - FCFS weakness: **convoy effect** and high average waiting time; RR weakness: context-switch overhead.

   </blockquote>
   </details>

59. **Dispatcher is responsible for:** *[nipu bhai mcq 585]*  
   (a) CPU allocation  
   (b) Disk scheduling  
   (c) Memory allocation  
   (d) Process creation

   answer: a — CPU allocation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) CPU allocation.** The *dispatcher* is the OS module that actually hands the CPU to the process chosen by the short-term scheduler.

   The *short-term (CPU) scheduler* only **decides** which ready process should run next. The dispatcher then **does** the work of giving it the CPU. Its jobs are:

   - performing the **context switch** (save the old process's state in its PCB, load the new one's state),
   - switching the CPU from kernel mode to **user mode**,
   - **jumping** to the correct instruction in the new process so it continues where it stopped.

   The time the dispatcher takes to stop one process and start another is called **dispatch latency**. It should be as small as possible because it runs on every context switch.

   **Why the other options are wrong:**

   - (b) Disk scheduling (FCFS, SSTF, SCAN, C-SCAN) is done by the I/O subsystem / disk driver, not the dispatcher.
   - (c) Memory allocation is the job of the memory manager.
   - (d) Process creation is done by system calls like `fork()`, and admission of new jobs by the long-term scheduler.

   **Remember for the exam:**

   | Module | Role |
   |---|---|
   | Long-term scheduler | Admits jobs into memory; controls degree of multiprogramming |
   | Short-term scheduler | Selects the next process for the CPU |
   | Medium-term scheduler | Swaps processes out/in |
   | Dispatcher | Gives CPU to the selected process (context switch, user mode, jump) |

   - Scheduler = **decides**; dispatcher = **executes the decision**.

   </blockquote>
   </details>

60. **Which of the following is a major disadvantage of the round-robin scheduling algorithm?** *[nipu bhai mcq 587]*  
   (a) Process starvation  
   (b) High CPU utilization  
   (c) High turnaround time for processes  
   (d) None of the above

   answer: c — High turnaround time for processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) High turnaround time for processes.** Round Robin keeps interrupting every process to give others a turn, so each process takes longer to finish overall; its average turnaround time is usually higher than SJF's.

   In *Round Robin (RR)*, each process runs for one *time quantum*, then goes to the back of the ready queue. A long job is cut into many small pieces, with other processes running in between, so its completion is delayed. Even short jobs finish later than they would under SJF. On top of that, every switch is a *context switch*, which is pure overhead (no useful work), and this extra time also adds to turnaround. A small quantum makes both effects worse.

   **Why the other options are wrong:**

   - (a) RR does **not** cause starvation: every ready process gets a turn in each cycle, so its wait is bounded.
   - (b) High CPU utilisation is a **good** thing, not a disadvantage.
   - (d) Wrong, because (c) is correct.

   **Remember for the exam:**

   | Round Robin | Detail |
   |---|---|
   | Type | Preemptive |
   | Advantage | Fair, starvation-free, good response time |
   | Disadvantages | Higher average turnaround and waiting time than SJF; context-switch overhead |
   | Quantum too small | Too many context switches |
   | Quantum too large | Behaves like FCFS |
   | Best for | Time-sharing systems |

   - Performance of RR depends heavily on the size of the time quantum.
   - RR does not consider priority or burst length; every process is treated the same.

   </blockquote>
   </details>

61. **Which of the following scheduling algorithms is used in real-time systems?** *[nipu bhai mcq 588]*  
   (a) Round Robin  
   (b) Priority Scheduling  
   (c) FCFS  
   (d) SJF

   answer: b — Priority Scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Priority Scheduling.** A real-time system must finish urgent tasks before their deadlines, so its scheduler always runs the most urgent (highest-priority) task first and lets it preempt less urgent work.

   A *real-time system* is a system where a late answer is a wrong answer, for example an airbag controller or a pacemaker. *Preemptive priority scheduling* gives every task a priority number and, whenever a higher-priority task becomes ready, takes the CPU away from the running lower-priority task. The famous real-time algorithms are both priority based:

   - **Rate Monotonic (RM):** static priority; the task with the shortest period gets the highest priority.
   - **Earliest Deadline First (EDF):** dynamic priority; the task whose deadline is nearest gets the highest priority.

   **Why the other options are wrong**

   - **(a) Round Robin:** gives every process an equal time slice in turn. It is fair, but it ignores deadlines, so an urgent task may wait behind others. It suits time-sharing systems.
   - **(c) FCFS:** runs jobs in arrival order and is non-preemptive. A long job can block an urgent one (convoy effect).
   - **(d) SJF:** picks the shortest job, not the most urgent one, and needs burst times in advance.

   **Remember for the exam**

   | System type | Typical scheduling |
   |---|---|
   | Batch | FCFS, SJF |
   | Time-sharing / interactive | Round Robin |
   | Real-time | Preemptive priority (RM, EDF) |

   - *Hard real-time*: missing a deadline is a failure (missile control). *Soft real-time*: missing a deadline only lowers quality (video streaming).
   - RM is the best **static**-priority method; EDF is the best **dynamic**-priority method and can use up to 100% of the CPU.
   - Problem of priority scheduling: **starvation** of low-priority processes; cure: **aging** (slowly raising the priority of a waiting process).

   </blockquote>
   </details>

62. **Which of the following is a feature of the "multilevel queue scheduling" algorithm?** *[nipu bhai mcq 588]*  
   (a) All processes are given equal priority  
   (b) Processes are divided into multiple queues based on priority  
   (c) Every process is executed in a round-robin fashion  
   (d) Processes are scheduled based on their CPU burst time

   answer: b — Processes are divided into multiple queues based on priority  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Processes are divided into multiple queues based on priority.** In multilevel queue (MLQ) scheduling, the ready queue is split into several separate queues, and each process is placed in one of them by its priority or type.

   The *ready queue* is the list of processes waiting for the CPU. MLQ splits it into classes such as **system processes**, **interactive processes** and **batch processes**. Key points:

   - A process is assigned to one queue when it enters the system and **stays in that queue** (it cannot move).
   - Each queue can use **its own algorithm**, e.g. Round Robin for interactive jobs and FCFS for batch jobs.
   - Between queues, the CPU is shared either by **fixed priority** (a lower queue runs only when all higher queues are empty) or by **time slicing** (e.g. 80% to the foreground queue, 20% to the background queue).

   ![Multilevel queue scheduling: system processes in queue 1 (high priority), interactive processes in queue 2, batch processes in queue 3 (low priority)](images/operating-system-multilevel-queue-scheduling.webp)
   *Figure: Multilevel queue scheduling with three priority queues. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) All processes are given equal priority:** the whole point of MLQ is that queues have different priorities.
   - **(c) Every process is executed in round-robin fashion:** RR may be used inside one queue, but other queues can use FCFS, SJF and so on.
   - **(d) Scheduled based on CPU burst time:** that describes SJF / SRTF, not MLQ.

   **Remember for the exam**

   | Feature | Multilevel Queue (MLQ) | Multilevel Feedback Queue (MLFQ) |
   |---|---|---|
   | Can a process move between queues? | No | Yes |
   | Starvation of low queues | Possible | Reduced by aging / moving up |
   | Flexibility | Low | High |
   | Complexity | Simpler | Most complex general algorithm |

   - In MLFQ a process that uses too much CPU is moved **down**; a process that waits too long is moved **up** (aging).

   </blockquote>
   </details>

63. **Which is NOT a valid process state?** *[nipu bhai mcq 590]*  
   (a) New  
   (b) Ready  
   (c) Suspended  
   (d) Compiling

   answer: d — Compiling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Compiling.** Compiling is a job that a program (the compiler) does; it is not one of the states an operating system uses to track a process.

   A *process* is a program in execution. During its life the OS moves it through a fixed set of *states*. The common five-state model has **New, Ready, Running, Waiting (Blocked)** and **Terminated (Exit)**. When main memory is full, the OS may swap a process out to disk; this adds two more states, **Suspended Ready** and **Suspended Blocked**, giving the seven-state model.

   ![Seven-state process model showing New, Ready, Running, Blocked, Exit, Suspended Ready and Suspended Blocked with their transitions](images/operating-system-seven-state-process-model.webp)
   *Figure: Seven-state process model. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) New:** the process is being created; a valid state.
   - **(b) Ready:** the process is in memory and waiting only for the CPU; a valid state.
   - **(c) Suspended:** a valid state in the seven-state model; the process has been swapped out to secondary storage.

   **Remember for the exam**

   | Transition | Cause |
   |---|---|
   | New → Ready | Admitted by the long-term scheduler |
   | Ready → Running | Dispatched by the short-term (CPU) scheduler |
   | Running → Ready | Time slice over or preempted (interrupt) |
   | Running → Waiting | Process asks for I/O or waits for an event |
   | Waiting → Ready | I/O or event completed |
   | Running → Terminated | Process finishes or is killed |
   | Ready/Blocked ↔ Suspended | Swapped out/in by the medium-term scheduler |

   - A process can go to **Running only from Ready**.
   - The OS keeps each process's state in its **PCB** (Process Control Block).

   </blockquote>
   </details>

64. **Consider four processes P1, P2, P3, and P4 arriving at time t = 0 in the order P1, P2, P3, P4 . Their CPU burst times are given as follows:** *[nipu bhai mcq 763]*  
   | Process | Burst Time (ms) |
   |---|---|
   | P1 | 6 |
   | P2 | 2 |
   | P3 | 8 |
   | P4 | 3 |
   Using the First-Come, First-Served (FCFS) scheduling algorithm, what is the average waiting time for these processes?

   (a) 5.25ms  
   (b) 6.00ms  
   (c) 7.00ms  
   (d) 8.50ms

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options. The average waiting time is 7.5 ms.** In FCFS the processes simply run in arrival order (P1, P2, P3, P4), and the waits add up to 30 ms for 4 processes.

   *FCFS (First-Come, First-Served)* is a non-preemptive scheduling algorithm: the CPU is given to processes in the order they arrive, and a running process keeps the CPU until it finishes. *Waiting time* is the time a process spends in the ready queue: Waiting Time = Turnaround Time − Burst Time. Since every process arrives at t = 0, waiting time here is just the start time.

   Step 1: Draw the Gantt chart.

   | P1 | P2 | P3 | P4 |
   |---|---|---|---|
   | 0 – 6 | 6 – 8 | 8 – 16 | 16 – 19 |

   Step 2: Waiting time of each process.

   - P1 = 0 ms
   - P2 = 6 ms
   - P3 = 8 ms
   - P4 = 16 ms

   Step 3: Average waiting time = (0 + 6 + 8 + 16) / 4 = 30 / 4 = **7.5 ms**.

   **Why the printed options are wrong**

   - **(a) 5.25 ms, (b) 6.00 ms, (d) 8.50 ms:** none matches the computed value.
   - **(c) 7.00 ms:** the old key, but 30 / 4 is 7.5, not 7.0. The book's own working also reached 7.5 ms.

   **Remember for the exam**

   - Completion times: P1 = 6, P2 = 8, P3 = 16, P4 = 19, so average **turnaround time** = 49 / 4 = **12.25 ms**.
   - With SJF (order P2, P4, P1, P3) the waits are 0, 2, 5, 11, so average waiting time = 18 / 4 = **4.5 ms**. SJF gives the minimum average waiting time.
   - FCFS suffers from the **convoy effect**: short jobs wait behind a long job.
   - Turnaround Time = Completion Time − Arrival Time; Response Time = First CPU time − Arrival Time.

   </blockquote>
   </details>

65. **Which system call creates the new process in Linux?** *[nipu bhai mcq 580]*  
   (a) Create  
   (b) Fork  
   (c) Exec  
   (d) Vfork

   answer: b — Fork  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Fork.** In Linux and other UNIX systems, the `fork()` system call creates a new process (the *child*) that is an almost exact copy of the calling process (the *parent*).

   A *system call* is the way a program asks the operating system kernel to do work for it. After `fork()`, both parent and child continue from the next instruction. They tell themselves apart by the return value:

   ```c
   pid_t pid = fork();
   if (pid < 0)      { /* fork failed */ }
   else if (pid == 0){ /* child runs here */ }
   else              { /* parent runs here; pid = child's PID */ }
   ```

   **Why the other options are wrong**

   - **(a) Create:** there is no `create` system call for processes in Linux (`creat()` creates a *file*).
   - **(c) Exec:** `exec()` does **not** create a new process; it replaces the current process's program with a new program, keeping the same PID.
   - **(d) Vfork:** `vfork()` is a special variant that also makes a child but shares the parent's memory and suspends the parent until the child calls `exec()` or `_exit()`. The standard, general answer is `fork()`.

   **Remember for the exam**

   | Call | What it does |
   |---|---|
   | `fork()` | Creates a child process (copy of parent) |
   | `exec()` family | Loads a new program into the current process |
   | `wait()` | Parent waits for a child to finish |
   | `exit()` | Ends the calling process |
   | `getpid()` / `getppid()` | Returns own PID / parent's PID |

   - A program that calls `fork()` **n** times in a row creates **2^n − 1** new processes (2^n processes in total).
   - A child whose parent has not called `wait()` after it ends is a **zombie**; a child whose parent died first is an **orphan** (adopted by `init`/`systemd`).
   - Windows uses `CreateProcess()` instead of `fork()`.

   </blockquote>
   </details>

## Virtual Memory & Paging (59)

1. **Thrashing in an operating system refers to:** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) CPU overheating  
   (b) Excessive paging that degrades performance  
   (c) A deadlock between processes  
   (d) A virus attack

   answer: b — Excessive paging that degrades performance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Excessive paging that degrades performance.** Thrashing happens when the system spends more time moving pages between RAM and disk than running the actual programs.

   In *virtual memory*, a process's pages can sit on disk and are loaded into RAM when needed. A *page fault* occurs when a needed page is not in RAM. If processes do not have enough *frames* (RAM blocks) to hold the pages they are actively using, they fault again and again. The CPU sits idle while the disk works, CPU utilization falls, the OS thinks the CPU is free and admits even more processes, and the problem gets worse.

   ![Graph of CPU utilization versus degree of multiprogramming: utilization rises to an optimal peak, then falls sharply in the thrashing region](images/operating-system-thrashing-cpu-utilization.webp)
   *Figure: CPU utilization drops after a point as multiprogramming increases, which is thrashing. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) CPU overheating:** a hardware heat problem, not a memory-management term.
   - **(c) A deadlock between processes:** deadlock is processes waiting for each other's resources forever; in thrashing the system is busy, just with paging.
   - **(d) A virus attack:** malware, unrelated.

   **Remember for the exam**

   - **Cause:** too high a *degree of multiprogramming* (too many processes in memory), so each gets too few frames.
   - **Sign:** very high page-fault rate + very low CPU utilization + very busy disk.
   - **Cures:**
     - **Working-set model:** give each process enough frames for the set of pages it used recently (its *working set*). If total demand > available frames, suspend a process.
     - **Page-Fault Frequency (PFF):** set upper and lower limits on each process's fault rate; add frames above the upper limit, take frames away below the lower limit.
     - Reduce multiprogramming, add more RAM, use local page replacement.
   - Thrashing is explained by the **locality of reference** principle.

   </blockquote>
   </details>

2. **Which memory management technique divides memory into fixed-size blocks?** *[nipu bhai mcq clouditorg exam]*  
   (a) Segmentation  
   (b) Paging  
   (c) Overlaying  
   (d) Swapping only

   answer: b — Paging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Paging.** Paging splits a process's logical memory into fixed-size blocks called *pages* and physical memory into blocks of the same size called *frames*.

   Because every page and every frame has the same size, any page can be loaded into any free frame. The process no longer needs one continuous piece of RAM. This removes **external fragmentation** (free memory broken into small unusable holes). A *page table* records which frame holds each page.

   **Why the other options are wrong**

   - **(a) Segmentation:** divides a program into **variable-size** logical parts (code, data, stack, functions), so it can still cause external fragmentation.
   - **(c) Overlaying:** keeps only the part of a program needed right now in memory and loads the next part over it; it does not divide memory into fixed blocks.
   - **(d) Swapping only:** moves a whole process between RAM and disk; it is not a way of dividing memory.

   **Remember for the exam**

   | Point | Paging | Segmentation |
   |---|---|---|
   | Block size | Fixed (pages/frames) | Variable (segments) |
   | Fragmentation | Internal only | External only |
   | Mapping table | Page table | Segment table (base, limit) |
   | User's view | Invisible to programmer | Matches programmer's view |

   - Page size is always a power of 2 (e.g. 4 KB).
   - Logical address in paging = page number (p) + page offset (d).
   - Internal fragmentation in paging is at most one page minus one byte, on the last page of a process.

   </blockquote>
   </details>

3. **The address generated by the CPU, which is mapped to a physical address at run time, is also known as a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Absolute address  
   (b) Virtual address  
   (c) Frame address  
   (d) Symbolic address

   answer: b — Virtual address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Virtual address.** The address the CPU produces is called a *logical address*; when it is mapped to a physical address at run time it is usually called a *virtual address*.

   A program never sees real RAM locations. The CPU works with logical addresses that start from 0 for each process. While the program runs, a hardware unit called the *MMU* (Memory Management Unit) turns each logical address into a *physical address*, the real location in RAM. This run-time mapping is called *execution-time binding*, and under it the terms logical address and virtual address mean the same thing.

   **Why the other options are wrong**

   - **(a) Absolute address:** a fixed, real memory address (the kind produced by compile-time binding); it is not translated at run time.
   - **(c) Frame address:** refers to a frame in physical memory, which is the result of translation, not what the CPU generates.
   - **(d) Symbolic address:** a name in source code, such as a variable name `count`; the compiler turns it into a relocatable address.

   **Remember for the exam**

   | Term | Who sees/makes it |
   |---|---|
   | Symbolic address | Programmer (source code) |
   | Relocatable address | Compiler output, e.g. "14 bytes from the start" |
   | Logical / virtual address | Generated by the CPU |
   | Physical address | Seen by the memory unit (real RAM location) |

   - Set of all logical addresses = **logical address space**; set of all physical addresses = **physical address space**.
   - The user program can never see physical addresses directly.

   </blockquote>
   </details>

4. **Which hardware unit translates virtual addresses into physical addresses while a program is running?** *[nipu bhai mcq clouditorg exam]*  
   (a) Memory Management Unit (MMU)  
   (b) Arithmetic Logic Unit (ALU)  
   (c) DMA controller  
   (d) Program counter

   answer: a — Memory Management Unit (MMU)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Memory Management Unit (MMU).** The MMU is the hardware device that converts every virtual (logical) address made by the CPU into a physical RAM address while the program runs.

   In the simplest scheme the MMU holds a *relocation register* (base register). It adds this value to each logical address. For example, if the relocation register holds 14000, logical address 346 becomes physical address 14346. With paging, the MMU instead uses the *page table* and a small fast cache of it called the *TLB* to find the right frame.

   ![CPU sends logical address 346 to the MMU, which adds relocation register value 14000 and sends physical address 14346 to memory](images/operating-system-mmu-logical-to-physical.webp)
   *Figure: The MMU uses a relocation register to map a logical address to a physical address. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) ALU:** the Arithmetic Logic Unit does arithmetic and logic operations on data, not address translation.
   - **(c) DMA controller:** moves blocks of data between I/O devices and memory without the CPU; it does not translate addresses for programs.
   - **(d) Program counter:** a register that holds the address of the next instruction; it does not map addresses.

   **Remember for the exam**

   - MMU sits between the **CPU and main memory**.
   - MMU also does **memory protection**: a *limit register* checks that the logical address is smaller than the process size; otherwise a trap (addressing error) occurs.
   - The **TLB** (Translation Lookaside Buffer) is a cache inside the MMU that stores recent page-to-frame translations.
   - Translation at run time = **execution-time binding**; it lets the OS move a process in memory.

   </blockquote>
   </details>

5. **In paging, physical memory is divided into fixed-size blocks called ______, and logical memory is divided into blocks of the same size called ______.** *[nipu bhai mcq clouditorg exam]*  
   (a) pages, frames  
   (b) segments, pages  
   (c) sectors, tracks  
   (d) frames, pages

   answer: d — frames, pages  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) frames, pages.** In paging, physical memory (RAM) is cut into fixed-size blocks called **frames**, and a process's logical memory is cut into blocks of the same size called **pages**.

   The order in the question matters: the first blank is about *physical* memory (frames) and the second is about *logical* memory (pages). The CPU's logical address is split into a page number *p* and an offset *d*. The page table turns *p* into a frame number *f*, and the physical address is *f* followed by the same offset *d*.

   ![Paging: CPU logical address split into page number p and offset d; the page table maps page 3 to frame 2 in physical memory](images/operating-system-paging-pages-to-frames.webp)
   *Figure: A page of logical memory is placed in a frame of physical memory through the page table. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) pages, frames:** the right words but in the wrong order (pages are logical, frames are physical).
   - **(b) segments, pages:** segments are variable-size units used by segmentation, not paging.
   - **(c) sectors, tracks:** these describe the surface of a hard disk, not memory.

   **Remember for the exam**

   - Page size = frame size, always a power of 2.
   - Number of pages = logical address space / page size; number of frames = physical memory size / frame size.
   - Offset bits = log2(page size); e.g. 4 KB page → 12 offset bits.
   - Paging removes **external** fragmentation but can leave **internal** fragmentation in the last page.
   - Backing store (disk) is divided into blocks of the same size as frames.

   </blockquote>
   </details>

6. **In demand paging, the lazy swapper brings a page into memory:** *[nipu bhai mcq clouditorg exam]*  
   (a) Only when that page is actually needed  
   (b) All pages of the process at once, before execution  
   (c) Only pages that were modified  
   (d) In random order at fixed intervals

   answer: a — Only when that page is actually needed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Only when that page is actually needed.** A lazy swapper never brings a page into memory unless the running program actually asks for it.

   *Demand paging* is the virtual-memory method where a process starts with few or no pages in RAM. When the CPU touches a page that is not in memory, a *page fault* occurs and the OS loads just that page. The part of the OS that does this is called a *pager* (old name: *lazy swapper*). "Lazy" means it does no work in advance. A swapper deals with whole processes, while a pager deals with single pages, so "pager" is the more correct term.

   How a page fault is served:

   - The OS checks that the reference is valid (if not, the process is stopped).
   - It finds a free frame (or frees one using a page-replacement algorithm).
   - It reads the page from disk into the frame.
   - It updates the page table (valid bit = 1) and restarts the instruction.

   **Why the other options are wrong**

   - **(b) All pages at once, before execution:** that is ordinary swapping of the whole process, the opposite of lazy loading.
   - **(c) Only pages that were modified:** modification (the *dirty bit*) decides whether a page must be written back to disk when evicted, not when it is loaded.
   - **(d) In random order at fixed intervals:** pages are loaded in response to page faults, not by a timer.

   **Remember for the exam**

   - **Pure demand paging:** start with zero pages in memory; the very first instruction causes a fault.
   - **Valid–invalid bit** in each page-table entry tells whether the page is in memory.
   - Effective access time = (1 − p) × memory access + p × page-fault service time, where p is the page-fault rate.
   - Demand paging works well because of **locality of reference**.

   </blockquote>
   </details>

7. **Which page replacement algorithm replaces the page that has not been used for the longest period of time?** *[nipu bhai mcq clouditorg exam]*  
   (a) FIFO  
   (b) LRU  
   (c) Optimal  
   (d) MFU

   answer: b — LRU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) LRU.** Least Recently Used replaces the page whose last use is furthest in the past, that is, the page that has not been used for the longest time.

   A *page replacement algorithm* decides which page to remove from RAM when a new page must come in and all frames are full. LRU looks **backward** in time. Its idea is that a page not used for a long time is probably not needed soon. LRU usually gives close to the best result, and it never suffers from Belady's anomaly, but it needs hardware help (counters or a stack) to track the time of last use.

   ![LRU page replacement with 4 frames on reference string 7,0,1,2,0,3,0,4,2,3,0,3,2,3 giving 6 page faults](images/operating-system-lru-page-replacement.jpg)
   *Figure: LRU page replacement example with 4 frames. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) FIFO:** replaces the page that was **loaded** earliest, even if it was used a moment ago.
   - **(c) Optimal:** replaces the page that will not be used for the longest time **in the future**; it looks forward, not backward.
   - **(d) MFU (Most Frequently Used):** replaces the page with the **highest** use count.

   **Remember for the exam**

   | Algorithm | Replaces | Belady's anomaly? |
   |---|---|---|
   | FIFO | Oldest loaded page | Yes |
   | Optimal (OPT/MIN) | Page used farthest in future | No |
   | LRU | Page unused for longest time (past) | No |

   - LRU and Optimal are **stack algorithms**, so they are free from Belady's anomaly.
   - **LFU** removes the page with the smallest use count; **MFU** removes the page with the largest use count.
   - **Second-chance (Clock)** algorithm is a cheap approximation of LRU using a reference bit.

   </blockquote>
   </details>

8. **Why is the Optimal page replacement algorithm considered the best?** *[nipu bhai mcq clouditorg exam]*  
   (a) It is easiest to implement  
   (b) It uses past information  
   (c) It replaces the page that will not be used for the longest time in future  
   (d) It uses queue

   answer: c — It replaces the page that will not be used for the longest time in future  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) It replaces the page that will not be used for the longest time in future.** By throwing out the page needed farthest in the future, the Optimal algorithm causes the fewest possible page faults for any reference string.

   The Optimal algorithm (also called **OPT** or **MIN**, proposed by Belady) looks **ahead** at the future page requests. When a frame is needed, it removes the page whose next use is the latest (or which is never used again). No other algorithm can produce fewer page faults with the same number of frames. The catch is that a real OS cannot know future requests, so Optimal cannot be built in practice. It is used as a **benchmark** to judge other algorithms.

   **Why the other options are wrong**

   - **(a) Easiest to implement:** it is actually impossible to implement exactly, because it needs future knowledge. FIFO is the easiest.
   - **(b) Uses past information:** that is LRU. Optimal uses **future** information.
   - **(d) Uses a queue:** FIFO uses a queue.

   **Remember for the exam**

   - Optimal = lowest page-fault rate of all algorithms; never shows **Belady's anomaly**.
   - LRU is the practical algorithm closest to Optimal (Optimal looks forward, LRU looks backward).
   - Example: for 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2 with 3 frames, Optimal gives 7 faults, LRU gives 9 and FIFO gives 10.
   - Optimal is mainly used in comparison studies and exam calculations.

   </blockquote>
   </details>

9. **Which is a disadvantage of FIFO page replacement?** *[nipu bhai mcq clouditorg exam]*  
   (a) Uses future knowledge  
   (b) Suffers from Belady's Anomaly  
   (c) Always gives optimal result  
   (d) Requires stack implementation

   answer: b — Suffers from Belady's Anomaly  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Suffers from Belady's Anomaly.** With FIFO page replacement, giving a process **more** frames can sometimes cause **more** page faults; this odd result is called Belady's anomaly.

   *FIFO (First In, First Out)* keeps the pages in a queue in the order they were loaded and always removes the oldest one. It is simple, but it ignores how often or how recently a page is used. So it may throw out a page that is used all the time. Because of this, the set of pages held with n frames is not always a part of the set held with n + 1 frames, and the fault count can rise when frames are added.

   Classic example: reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 gives **9 faults with 3 frames** but **10 faults with 4 frames** under FIFO.

   **Why the other options are wrong**

   - **(a) Uses future knowledge:** only the Optimal algorithm uses future knowledge.
   - **(c) Always gives optimal result:** FIFO often performs poorly; only the Optimal algorithm gives the minimum faults.
   - **(d) Requires stack implementation:** LRU can be built with a stack. FIFO uses a simple queue.

   **Remember for the exam**

   - **Suffer from Belady's anomaly:** FIFO, Second-chance (Clock), Random replacement.
   - **Never suffer:** Optimal and LRU, because they are *stack algorithms* (pages in memory with n frames are always a subset of those with n + 1 frames).
   - Belady's anomaly was found by **László Bélády** in 1969.
   - FIFO advantage: easy to understand and to program; low overhead.

   </blockquote>
   </details>

10. **Paging divides memory into** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Variable-size blocks  
   (b) Fixed-size blocks  
   (c) Files  
   (d) Only two parts

   answer: b — Fixed-size blocks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Fixed-size blocks.** Paging cuts logical memory into fixed-size *pages* and physical memory into *frames* of exactly the same size.

   Since all blocks are the same size, any page fits into any free frame. The OS only needs a *page table* to remember which frame holds which page. This means a process does not need one continuous region of RAM, and **external fragmentation** disappears. The cost is a little **internal fragmentation**: the last page of a process may be only partly used.

   **Why the other options are wrong**

   - **(a) Variable-size blocks:** that is segmentation (or variable partitioning), where each segment has its own length.
   - **(c) Files:** files are a storage (file-system) concept, not a memory-management unit.
   - **(d) Only two parts:** paging can create any number of pages; the number is not limited to two.

   **Remember for the exam**

   - Paging → fixed size, internal fragmentation, page table, invisible to the programmer.
   - Segmentation → variable size, external fragmentation, segment table (base + limit), matches the programmer's view.
   - Segmented paging combines both: each segment is itself divided into pages.
   - Page size is a power of 2, so splitting an address into page number and offset is just splitting its bits.

   </blockquote>
   </details>

11. **The reference string 7,0,1,2,0,3,0,4,2,3,0,3,2 is processed with 3 frames using LRU. The number of page faults is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 9  
   (b) 12  
   (c) 8  
   (d) 10

   answer: a — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 9.** Simulating LRU with 3 frames on the string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2 gives 9 page faults and 4 hits.

   *LRU (Least Recently Used)* replaces the page whose last use is furthest in the past. A *page fault* (F) happens when the requested page is not already in a frame. For each fault with full frames, look back to find which resident page was used longest ago.

   | Ref | Frames after | Result | Page removed (LRU) |
   |---|---|---|---|
   | 7 | 7 | F | – |
   | 0 | 7, 0 | F | – |
   | 1 | 7, 0, 1 | F | – |
   | 2 | 0, 1, 2 | F | 7 |
   | 0 | 0, 1, 2 | Hit | – |
   | 3 | 0, 2, 3 | F | 1 |
   | 0 | 0, 2, 3 | Hit | – |
   | 4 | 0, 3, 4 | F | 2 |
   | 2 | 0, 4, 2 | F | 3 |
   | 3 | 4, 2, 3 | F | 0 |
   | 0 | 2, 3, 0 | F | 4 |
   | 3 | 2, 3, 0 | Hit | – |
   | 2 | 2, 3, 0 | Hit | – |

   Counting the F marks: 7, 0, 1, 2, 3, 4, 2, 3, 0 = **9 page faults**.

   **Why the other options are wrong**

   - **(b) 12, (c) 8, (d) 10:** none matches the simulation. 10 is the FIFO count for this string, a common mix-up.

   **Remember for the exam**

   | Algorithm (3 frames, same string) | Page faults |
   |---|---|
   | Optimal | 7 |
   | LRU | 9 |
   | FIFO | 10 |

   - The first k distinct pages always cause k *compulsory* faults (here 3).
   - Hit ratio = hits / total references = 4 / 13 here.
   - Optimal ≤ LRU in faults for any string; LRU and Optimal never show Belady's anomaly.

   </blockquote>
   </details>

12. **TLB access 10 ns, memory access 80 ns, TLB hit ratio 90%. The effective memory access time is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 98 ns  
   (b) 81 ns  
   (c) 170 ns  
   (d) 90 ns

   answer: a — 98 ns  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 98 ns.** A TLB hit costs one TLB lookup plus one memory access (90 ns); a TLB miss costs the TLB lookup plus two memory accesses (170 ns); weighting them by 90% and 10% gives 98 ns.

   The *TLB (Translation Lookaside Buffer)* is a small, very fast cache that stores recent page-number → frame-number translations. The *hit ratio* is the fraction of lookups found in the TLB.

   - **TLB hit:** frame number found in the TLB → one memory access for the data.
   - **TLB miss:** read the page table in main memory (one access) → then read the data (second access).

   ![Paging with TLB: the CPU checks the TLB first; on a hit the frame number comes from the TLB, on a miss it comes from the page table in memory](images/operating-system-page-table-with-tlb.webp)
   *Figure: Address translation with a TLB, showing the hit and miss paths. Source: GeeksforGeeks.*

   **Calculation** (h = 0.9, TLB time c = 10 ns, memory time m = 80 ns)

   $EMAT = h(c + m) + (1 - h)(c + 2m)$

   Step 1: Hit time = 10 + 80 = 90 ns.

   Step 2: Miss time = 10 + 80 + 80 = 170 ns.

   Step 3: EMAT = 0.9 × 90 + 0.1 × 170 = 81 + 17 = **98 ns**.

   **Why the other options are wrong**

   - **(b) 81 ns:** only the hit part (0.9 × 90); the miss part is missing.
   - **(c) 170 ns:** the time of a single TLB miss, not the average.
   - **(d) 90 ns:** the time of a single TLB hit, not the average.

   **Remember for the exam**

   - Without a TLB, every access needs 2 memory reads (page table + data) = 2m.
   - If the question says TLB and memory are searched in parallel, the TLB time on a miss is not added.
   - Higher hit ratio → EMAT moves closer to c + m.
   - With a k-level page table, a miss costs c + (k + 1)m.

   </blockquote>
   </details>

13. **32-bit virtual addresses, 8 KB pages, 4-byte page table entries, single-level page table. The page table size is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 4 MB  
   (b) 2 MB  
   (c) 512 KB  
   (d) 1 MB

   answer: b — 2 MB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2 MB.** The page table needs one entry per virtual page: 2^32 / 2^13 = 2^19 entries, and 2^19 × 4 bytes = 2^21 bytes = 2 MB.

   A *single-level page table* holds one *page table entry (PTE)* for every page in the virtual address space. Each PTE stores a frame number plus control bits (valid, dirty and so on). So:

   Page table size = (number of pages) × (size of one PTE).

   **Calculation**

   Step 1: Virtual address space = 2^32 bytes (32-bit address).

   Step 2: Page size = 8 KB = 2^13 bytes, so offset = 13 bits and page number = 32 − 13 = 19 bits.

   Step 3: Number of pages = 2^32 / 2^13 = 2^19 = 524,288 entries.

   Step 4: Page table size = 2^19 × 4 bytes = 2^21 bytes = **2 MB**.

   **Why the other options are wrong**

   - **(a) 4 MB:** this is the answer for a 4 KB page (2^20 entries × 4 B); here the page is 8 KB.
   - **(c) 512 KB:** this is 2^19 bytes, i.e. the number of entries taken as bytes; it forgets that each entry is 4 bytes.
   - **(d) 1 MB:** this would need 2-byte entries (2^19 × 2 B), but the entries are 4 bytes.

   **Remember for the exam**

   - Offset bits = log2(page size); page-number bits = address bits − offset bits.
   - Doubling the page size halves the number of pages and so halves the page table, but increases internal fragmentation.
   - Large page tables are reduced with **multilevel (hierarchical) paging**, **hashed page tables** or **inverted page tables** (one entry per physical frame).
   - 2^10 = 1 K, 2^20 = 1 M, 2^30 = 1 G.

   </blockquote>
   </details>

14. **The first-fit. best-fit and the worst-fit algorithm can be used for** *[nipu bhai mcq 571]*  
   (a) Contiguous allocation of memory  
   (b) Linked allocation of memory  
   (c) Indexed allocation of memory  
   (d) All of the above

   answer: a — Contiguous allocation of memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Contiguous allocation of memory.** First-fit, best-fit and worst-fit are rules for choosing a free hole when each process must get one continuous block of memory.

   In *contiguous memory allocation* (variable or dynamic partitioning), every process gets a single unbroken region of RAM. Over time, free memory becomes a list of *holes* of different sizes. When a new process arrives, the OS must pick a hole that is big enough:

   - **First fit:** take the first hole that is large enough. Fastest.
   - **Best fit:** search all holes and take the smallest hole that fits. Leaves the smallest leftover.
   - **Worst fit:** search all holes and take the largest hole. Leaves the largest leftover, hoping it is still useful.
   - **Next fit:** like first fit, but start searching from where the last search stopped.

   **Why the other options are wrong**

   - **(b) Linked allocation** and **(c) Indexed allocation:** these are file-allocation methods on disk, where a file's blocks can be scattered anywhere, so no hole needs to be chosen.
   - **(d) All of the above:** wrong, because (b) and (c) do not use these algorithms.

   **Remember for the exam**

   | Point | Result |
   |---|---|
   | Fastest | First fit (also next fit) |
   | Best memory use (usually) | First fit and best fit |
   | Smallest leftover hole | Best fit |
   | Largest leftover hole | Worst fit |
   | Main problem of all three | External fragmentation |

   - External fragmentation is fixed by **compaction** (moving processes together) or avoided by **paging**.
   - Fixed partitioning causes **internal** fragmentation; variable partitioning causes **external** fragmentation.

   </blockquote>
   </details>

15. **____ Address is an actual location in main memory whereas ____ address is a reference to a memory location.** *[nipu bhai mcq 554]*  
   (a) Absolute address and physical address  
   (b) Physical address and virtual address  
   (c) Virtual address and logical address  
   (d) None

   answer: b — Physical address and virtual address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Physical address and virtual address.** A physical address is the real location of a byte in main memory, while a virtual (logical) address is only a reference that the program uses and that must be translated.

   The CPU generates *virtual addresses*; each process sees its own address space starting at 0. The *MMU* (Memory Management Unit) translates each virtual address into a *physical address* in RAM while the program runs. Because of this translation, two processes can both use virtual address 1000 but reach different physical locations.

   **Why the other options are wrong**

   - **(a) Absolute address and physical address:** both terms mean a real memory location, so the second blank would not be "a reference".
   - **(c) Virtual address and logical address:** both are references; neither is the actual location, so the first blank fails.
   - **(d) None:** wrong, because (b) fits both blanks.

   **Remember for the exam**

   | Logical / virtual address | Physical address |
   |---|---|
   | Generated by the CPU | Computed by the MMU |
   | Visible to the user program | Not visible to the user program |
   | Forms the logical address space | Forms the physical address space |
   | Does not exist physically | Real location in RAM |

   - Logical and physical addresses are **the same** with compile-time and load-time binding; they **differ** with execution-time binding.

   </blockquote>
   </details>

16. **Which of the following binding methods generated identical logical and physical addresses?** *[nipu bhai mcq 574]*  
   1. Compile time
   2. Load time
   3. Execution time

   (a) 1 and 2 only  
   (b) 1 and 3 only  
   (c) 2 and 3 only  
   (d) 3 only

   answer: a — 1 and 2 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1 and 2 only.** Compile-time and load-time binding produce identical logical and physical addresses; only execution-time binding makes them different.

   *Address binding* means fixing the final memory address of a program's instructions and data. It can happen at three times:

   - **Compile time:** if the program's memory location is known in advance, the compiler writes *absolute code*. The address the program uses is already the real address. If the location changes, the program must be recompiled.
   - **Load time:** the compiler writes *relocatable code* and the loader fixes the real addresses when it loads the program. After loading, the addresses are again real addresses.
   - **Execution (run) time:** binding is delayed until the program runs, so the process can move in memory. The CPU's logical (virtual) address is translated to a different physical address by the *MMU* on every access.

   **Why the other options are wrong**

   - **(b) 1 and 3 only** and **(d) 3 only:** both include execution-time binding, which is exactly the case where logical and physical addresses differ.
   - **(c) 2 and 3 only:** leaves out compile-time binding (which gives identical addresses) and includes execution time (which does not).

   **Remember for the exam**

   | Binding time | Done by | Logical = physical? | Process can move? |
   |---|---|---|---|
   | Compile time | Compiler (absolute code) | Yes | No (recompile) |
   | Load time | Loader (relocatable code) | Yes | No (reload) |
   | Execution time | MMU hardware | No | Yes |

   - Most modern operating systems use **execution-time binding**; it needs hardware support (MMU, relocation register).

   </blockquote>
   </details>

17. **A system contains 16 MB of primary memory and fixed partitions, all of the size 65536 bytes What is the minimum number of bits needed in an entry in the process table to record all of the partitions.** *[nipu bhai mcq 574]*  
   (a) 8 bits  
   (b) 16 bits  
   (c) 32 bits  
   (d) 64 bits

   answer: a — 8 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 8 bits.** 16 MB divided into 64 KB partitions gives 2^24 / 2^16 = 2^8 = 256 partitions, and 8 bits are enough to number 256 partitions.

   In *fixed partitioning*, main memory is cut in advance into partitions of a set size. The *process table* (the OS's list of processes) must store which partition a process is in. The number of bits needed for this is log2(number of partitions).

   **Calculation**

   Step 1: Memory size = 16 MB = 2^4 × 2^20 = 2^24 bytes.

   Step 2: Partition size = 65536 bytes = 2^16 bytes (64 KB).

   Step 3: Number of partitions = 2^24 / 2^16 = 2^8 = 256.

   Step 4: Bits needed = log2(256) = **8 bits** (values 0 to 255).

   **Why the other options are wrong**

   - **(b) 16 bits:** this is the number of bits for an address **inside** one partition (offset 0 to 65535), not for the partition number.
   - **(c) 32 bits** and **(d) 64 bits:** far more than needed; 8 bits already cover all 256 partitions.

   **Remember for the exam**

   - Bits to identify N items = log2(N) (round up if N is not a power of 2).
   - In this system, the limit register needs 16 bits and a full physical address needs 24 bits (8 for partition + 16 for offset).
   - Fixed partitioning suffers from **internal fragmentation** (unused space inside a partition) and limits the degree of multiprogramming to the number of partitions.

   </blockquote>
   </details>

18. **Consider an address of 16 bit, with 4 bit as segment number, then maximum possible segment size is** *[nipu bhai mcq 575]*  
   (a) 16  
   (b) 65536  
   (c) 4096  
   (d) 12

   answer: c — 4096  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4096.** Of the 16 address bits, 4 select the segment, so the remaining 12 bits form the offset, and 2^12 = 4096 is the largest possible segment size.

   In *segmentation*, a logical address has two parts: a *segment number (s)* and an *offset (d)* inside that segment. The segment table stores each segment's *base* (start address) and *limit* (length). The offset must be smaller than the limit. Since the offset field has a fixed number of bits, it decides the maximum size a segment can ever have.

   ![Segmentation address translation: logical address split into segment number s and offset d; s indexes the segment table, d is checked against the limit and added to the base address](images/operating-system-segmentation-address-translation.webp)
   *Figure: Segmentation hardware, showing the s and d fields of a logical address. Source: GeeksforGeeks.*

   **Calculation**

   Step 1: Offset bits = 16 − 4 = 12.

   Step 2: Maximum segment size = 2^12 = **4096** addressable units.

   **Why the other options are wrong**

   - **(a) 16:** this is 2^4, the **number of segments**, not the size of one segment.
   - **(b) 65536:** this is 2^16, the whole address space, not one segment.
   - **(d) 12:** this is the number of offset **bits**, not the size.

   **Remember for the exam**

   - Maximum number of segments = 2^(segment bits); maximum segment size = 2^(offset bits).
   - Physical address = base + offset, but only if offset < limit; otherwise a trap (segmentation fault).
   - Segmentation has variable-size segments, so it causes **external** fragmentation but no internal fragmentation.

   </blockquote>
   </details>

19. **Consider the 23 bit logical address specified as** *[nipu bhai mcq 576]*  
   | Segment | Page | Words |
   |---|---|---|
   | 5 bits | 9 bits | 9 bits- |
   The size of the largest segment is

   (a) 64 K words  
   (b) 128 K words  
   (c) 256 K words  
   (d) 512K words

   answer: c — 256 K words  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 256 K words.** The segment number takes 5 of the 23 bits, so the page and word fields together (9 + 9 = 18 bits) address one segment, and 2^18 words = 256 K words.

   This is *segmented paging*: the logical address is split into a segment number, a page number inside that segment, and a word offset inside that page. One segment can hold at most 2^9 = 512 pages, and each page holds 2^9 = 512 words. So the largest segment is 512 × 512 words.

   **Calculation**

   Step 1: Bits inside one segment = page bits + word bits = 9 + 9 = 18 (equivalently 23 − 5 = 18).

   Step 2: Largest segment = 2^18 words = 2^8 × 2^10 words = 256 × 1 K = **256 K words**.

   **Why the other options are wrong**

   - **(a) 64 K words:** that is 2^16, which would need only 16 bits inside the segment.
   - **(b) 128 K words:** that is 2^17, one bit short.
   - **(d) 512 K words:** that is 2^19, one bit too many.

   **Remember for the exam**

   - Number of segments = 2^5 = 32; pages per segment = 2^9 = 512; page size = 2^9 = 512 words.
   - Whole logical address space = 2^23 words = 8 M words.
   - In segmented paging each segment has its own page table, which removes external fragmentation of segments.
   - Quick powers: 2^16 = 64 K, 2^17 = 128 K, 2^18 = 256 K, 2^19 = 512 K, 2^20 = 1 M.

   </blockquote>
   </details>

20. **LRU stands for:** *[nipu bhai mcq 587]*  
   (a) Least Recently Used  
   (b) Least Repeated Use  
   (c) Last Reused  
   (d) Least Referenced Unit

   answer: a — Least Recently Used  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Least Recently Used.** LRU is a page replacement algorithm that removes the page which has not been used for the longest time.

   When RAM is full and a new page must be loaded, the OS must pick a *victim* page to remove. LRU uses the recent past to guess the future: a page not used for a long time is probably not needed soon. It performs close to the Optimal algorithm and does not suffer from Belady's anomaly. It needs extra hardware or bookkeeping (counters, a stack, or reference bits) to know when each page was last used.

   **Why the other options are wrong**

   - **(b) Least Repeated Use, (c) Last Reused, (d) Least Referenced Unit:** these are made-up expansions; none is a standard OS term.

   **Remember for the exam**

   | Short form | Full form |
   |---|---|
   | FIFO | First In, First Out |
   | LRU | Least Recently Used |
   | MRU | Most Recently Used |
   | LFU | Least Frequently Used |
   | MFU | Most Frequently Used |
   | OPT / MIN | Optimal page replacement |
   | TLB | Translation Lookaside Buffer |
   | MMU | Memory Management Unit |

   - LRU can be implemented with a **counter** (time of last use) per page or a **stack** of page numbers; the Clock (second-chance) algorithm approximates it.
   - LRU is also widely used for cache replacement.

   </blockquote>
   </details>

21. **A FIFO replacement algorithm associates with each page the** *[nipu bhai mcq 570]*  
   (a) time it was brought into memory  
   (b) size of the page in memory  
   (c) page after and before it  
   (d) all of the mentioned

   answer: a — time it was brought into memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) time it was brought into memory.** FIFO needs to know which page entered memory first, so it links each page with its loading time (or simply keeps pages in a queue in loading order).

   *FIFO (First In, First Out)* page replacement removes the page that has been in memory the longest. In practice the OS keeps a FIFO queue: a newly loaded page goes to the tail, and the victim is always taken from the head. FIFO does not care how often or how recently a page is used, only when it arrived.

   ![FIFO page replacement with 3 frames on reference string 1,3,0,3,5,6,3 giving 6 page faults](images/operating-system-fifo-page-replacement.jpg)
   *Figure: FIFO page replacement example with 3 frames. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) size of the page in memory:** all pages have the same fixed size, so size cannot help choose a victim.
   - **(c) page after and before it:** FIFO does not track neighbouring pages; that wording describes a linked list, not the replacement rule.
   - **(d) all of the mentioned:** wrong because (b) and (c) are wrong.

   **Remember for the exam**

   - FIFO tracks **arrival time**; LRU tracks **time of last use**; LFU tracks **use count**; Optimal looks at **future use**.
   - FIFO is the simplest to implement but may remove a heavily used page.
   - FIFO suffers from **Belady's anomaly** (more frames can give more faults).
   - Second-chance (Clock) improves FIFO by giving a page with reference bit = 1 another chance.

   </blockquote>
   </details>

22. **If there are 32 segments, each of size 1 K bytes, then the logical address should have** *[nipu bhai mcq 572]*  
   (a) 13 bits  
   (b) 14 bits  
   (c) 15 bits  
   (d) 16 bits

   answer: c — 15 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 15 bits.** 5 bits are needed to choose one of 32 segments and 10 bits to choose one of the 1024 bytes inside a 1 KB segment, so the logical address needs 5 + 10 = 15 bits.

   In *segmentation*, a logical address = *segment number* + *offset* inside the segment. Each field must be just wide enough to count all its possible values. The bits needed to count N values = log2(N).

   **Calculation**

   Step 1: Segment number bits = log2(32) = 5 (since 2^5 = 32).

   Step 2: Offset bits = log2(1 K) = log2(1024) = 10 (since 2^10 = 1024).

   Step 3: Total logical address = 5 + 10 = **15 bits**.

   Check: 2^15 = 32,768 bytes = 32 × 1 KB, the full logical space.

   **Why the other options are wrong**

   - **(a) 13 bits:** addresses only 8 KB, not 32 KB.
   - **(b) 14 bits:** addresses only 16 KB, half of what is needed.
   - **(d) 16 bits:** addresses 64 KB, one bit more than needed.

   **Remember for the exam**

   - Logical address bits = log2(number of segments) + log2(maximum segment size).
   - Same idea for paging: logical address bits = page-number bits + offset bits.
   - Physical address = base (from the segment table) + offset, if offset < limit.
   - 2^10 = 1 K, 2^5 = 32, 2^15 = 32 K.

   </blockquote>
   </details>

23. **Consider a system with 80% hit ratio, 50 ns time search the associative registers, 750 ns to access memory. Find the effective access time.** *[nipu bhai mcq 575]*  
   (a) 640 ns  
   (b) 950 ns  
   (c) 310 ns  
   (d) 800 ns

   answer: b — 950 ns  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 950 ns.** A hit costs 50 + 750 = 800 ns, a miss costs 50 + 750 + 750 = 1550 ns, and 0.8 × 800 + 0.2 × 1550 = 640 + 310 = 950 ns.

   The *associative registers* here are the *TLB* (Translation Lookaside Buffer), a small fast memory that stores recent page-to-frame translations. The *hit ratio* is the share of lookups found there.

   - On a **hit**, the frame number comes from the TLB, so only **one** memory access is needed for the data.
   - On a **miss**, the OS must first read the page table in main memory (one access) and then read the data (second access).

   **Calculation** (h = 0.8, TLB search = 50 ns, memory = 750 ns)

   $EAT = h(T_{tlb} + T_m) + (1 - h)(T_{tlb} + 2T_m)$

   Step 1: Hit time = 50 + 750 = 800 ns.

   Step 2: Miss time = 50 + 2 × 750 = 1550 ns.

   Step 3: EAT = 0.8 × 800 + 0.2 × 1550 = 640 + 310 = **950 ns**.

   **Why the other options are wrong**

   - **(a) 640 ns:** only the hit part of the sum (0.8 × 800).
   - **(c) 310 ns:** only the miss part of the sum (0.2 × 1550).
   - **(d) 800 ns:** the time of a single TLB hit, not the average.

   **Remember for the exam**

   - Without associative registers, every access costs 2 × 750 = 1500 ns, so the TLB saves a lot.
   - With a 100% hit ratio, EAT = TLB time + one memory access.
   - If the TLB and memory are searched in parallel, do not add the TLB time on a miss.
   - Higher hit ratio → lower EAT.

   </blockquote>
   </details>

24. **In pages memory, the page hit ratio is unity. The time required to access a page in primary memory is 20 ns, then the average time required to access page is** *[nipu bhai mcq 577]*  
   (a) 14 ns  
   (b) 20 ns  
   (c) 6 ns  
   (d) 10 ns

   answer: b — 20 ns  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 20 ns.** A hit ratio of unity (1, i.e. 100%) means every page access is a hit, so the average access time is exactly the primary-memory access time, 20 ns.

   The *hit ratio* is the fraction of accesses where the page is already in primary memory. The average (effective) access time mixes the hit time and the miss time:

   $T_{avg} = h \times T_{hit} + (1 - h) \times T_{miss}$

   With h = 1, the miss term becomes 0:

   $T_{avg} = 1 \times 20 + 0 \times T_{miss} = 20$ ns.

   **Why the other options are wrong**

   - **(a) 14 ns, (c) 6 ns, (d) 10 ns:** all are less than 20 ns. The average time can never be faster than the memory itself when every access goes to that memory.

   **Remember for the exam**

   - Hit ratio = hits / total accesses; miss ratio = 1 − hit ratio.
   - h = 1 → average time = hit time; h = 0 → average time = miss time.
   - For demand paging: EAT = (1 − p) × memory time + p × page-fault service time, where p is the page-fault rate.
   - Even a tiny page-fault rate makes EAT much larger, because a page fault (disk access) takes milliseconds while memory takes nanoseconds.

   </blockquote>
   </details>

25. **The minimum number of page frames that must be allocated to a running process in a virtual memory environment is determined by ____________** *[nipu bhai mcq 586]*  
   (a) the instruction set architecture  
   (b) page size  
   (c) physical memory size  
   (d) number of processes in memory

   answer: a — the instruction set architecture  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) the instruction set architecture.** The minimum number of frames a process must get equals the largest number of pages one machine instruction can touch, and that depends on the instruction set.

   A page fault can occur in the middle of an instruction. After the fault is handled, the instruction is restarted from the beginning. If the instruction needs several pages at once (the page holding the instruction itself plus pages for each memory operand), all of them must be in memory together. Otherwise the instruction would keep faulting and never finish. So the CPU's instruction format and addressing modes, that is, its *instruction set architecture (ISA)*, fix the floor. Example: the IBM 370 move-character instruction can span two pages for the instruction and two each for the source and destination, needing up to 6 frames.

   **Why the other options are wrong**

   - **(b) page size:** changes how much each frame holds, not how many pages a single instruction can reach.
   - **(c) physical memory size:** decides the **maximum** frames available, not the minimum each process needs.
   - **(d) number of processes in memory:** affects how frames are shared (degree of multiprogramming), not the lowest safe number.

   **Remember for the exam**

   - **Minimum** frames per process → set by the **architecture (ISA)**.
   - **Maximum** frames per process → set by the **available physical memory**.
   - Frame allocation schemes: **equal allocation** (m frames / n processes each) and **proportional allocation** (by process size).
   - **Global replacement** can take a frame from any process; **local replacement** only from the process's own frames.
   - Giving a process fewer frames than it actively needs leads to **thrashing**.

   </blockquote>
   </details>

26. **Example 1: Determine the page faults when FIFO is applied to the following string with 3 frames 2, 4, 3, 1, 5, 3, 2, 5, 3, 1, 4, 2** *[nipu bhai mcq 569]*  
   ![FIFO page fault table](images/os-p569-q85-fifo-page-fault-table.jpg)

   (a) 10  
   (b) 12  
   (c) 9  
   (d) 7

   answer: a — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 10.** FIFO (First In, First Out) always throws out the page that came into memory first. With 3 frames, this string gives 10 page faults and only 2 hits.

   A *page fault* happens when the CPU asks for a page that is not in any frame. A *hit* happens when the page is already there. FIFO keeps the pages in a queue: a new page joins the back, and on a fault with full frames, the page at the front (the oldest) is removed.

   Step-by-step trace (frames shown oldest first):

   | Ref | Frames after | Result |
   |---|---|---|
   | 2 | 2 | Fault |
   | 4 | 2, 4 | Fault |
   | 3 | 2, 4, 3 | Fault |
   | 1 | 4, 3, 1 (2 out) | Fault |
   | 5 | 3, 1, 5 (4 out) | Fault |
   | 3 | 3, 1, 5 | Hit |
   | 2 | 1, 5, 2 (3 out) | Fault |
   | 5 | 1, 5, 2 | Hit |
   | 3 | 5, 2, 3 (1 out) | Fault |
   | 1 | 2, 3, 1 (5 out) | Fault |
   | 4 | 3, 1, 4 (2 out) | Fault |
   | 2 | 1, 4, 2 (3 out) | Fault |

   Faults = 12 references − 2 hits = **10**.

   Why the other options are wrong:
   - (b) 12 would mean no hits at all, but references 3 and 5 hit.
   - (c) 9 and (d) 7 are too low; they skip faults that the trace clearly shows.

   **Remember for the exam**
   - Page faults = total references − hits. Always count the first loads (cold misses) as faults.
   - FIFO: remove the oldest page. It can show **Belady's anomaly**.
   - LRU: remove the page not used for the longest time in the past.
   - Optimal: remove the page that will not be used for the longest time in the future; gives the fewest faults.
   - Hit ratio = hits / total references (here 2/12).

   </blockquote>
   </details>

27. **Virtual memory is** *[nipu bhai mcq 570]*  
   (a) An extremely large main memory  
   (b) An extremely large secondary memory  
   (c) An illusion of an extremely large memory  
   (d) A type of memory used in super computers

   answer: c — An illusion of an extremely large memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) An illusion of an extremely large memory.** Virtual memory is a technique that makes each program feel it has a very large main memory, even though the real RAM is small.

   *Virtual memory* works by keeping only the needed parts of a program in RAM. The rest stays on the hard disk (in a *swap area*). Each program uses *virtual addresses*. A hardware unit called the *MMU* (Memory Management Unit) turns these into real *physical addresses* using a *page table*. When a needed page is not in RAM, the OS brings it in from the disk. So the large memory is not real hardware; it is an illusion built from RAM + disk.

   ![Virtual memory pages mapped through a memory map to physical memory frames, with the rest kept on disk](images/operating-system-virtual-memory-overview.webp)
   *Figure: Virtual pages are mapped to physical frames or kept on disk. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) Main memory (RAM) does not become larger; its size is fixed.
   - (b) Secondary memory is just the disk; virtual memory uses part of it, but it is not "a large secondary memory".
   - (d) It is not a special memory chip for supercomputers; almost every modern OS uses it.

   **Remember for the exam**
   - Main benefit: a program can be **larger than physical memory**; more programs can run together.
   - Usually done with **demand paging**: load a page only when it is needed.
   - Missing page → **page fault** → OS loads it from disk.
   - Too many page faults → **thrashing**.
   - Drawback: disk is slow, so heavy use of virtual memory slows the system.

   </blockquote>
   </details>

28. **Page fault occurs when** *[nipu bhai mcq 570], [nipu bhai mcq 585]*  
   (a) The page is corrupted by application software  
   (b) The page is in main memory  
   (c) The page is not in main memory  
   (d) The tries to divide a number by 0

   answer: c — The page is not in main memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The page is not in main memory.** A page fault is raised when a program uses a page that is valid but is not loaded in RAM at that moment.

   In *paging*, a program is split into equal blocks called *pages*, and RAM is split into blocks of the same size called *frames*. The page table has a *valid–invalid bit* for each page. When the CPU uses a page whose bit says "not in memory", the hardware traps to the operating system. This trap is the *page fault*. The OS then:
   - finds the page on disk,
   - finds a free frame (or frees one using a page replacement algorithm),
   - loads the page, updates the page table,
   - restarts the instruction that caused the fault.

   Why the other options are wrong:
   - (a) A corrupted page is a different error, not a page fault.
   - (b) If the page is already in main memory, it is a *page hit*, not a fault.
   - (d) Dividing by zero causes an arithmetic exception, not a page fault.

   **Remember for the exam**
   - Page found in RAM = **hit**; not found = **miss / page fault**.
   - Page fault is handled by the **OS**, not by the user program.
   - Effective access time = $(1-p) \times m + p \times s$, where $p$ = page fault rate, $m$ = memory access time, $s$ = page fault service time.
   - Very frequent page faults → **thrashing**.
   - With demand paging, the first use of every page is always a fault.

   </blockquote>
   </details>

29. **Which of the following page replacement algorithms suffers from Belady's Anomaly?** *[nipu bhai mcq 570], [nipu bhai mcq 571]*  
   (a) Optimal replacement  
   (b) LRU  
   (c) FIFO  
   (d) Both optimal replacement and FIFO

   answer: c — FIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) FIFO.** Belady's anomaly means that giving a process *more* frames can produce *more* page faults. FIFO can show this, but Optimal and LRU never do.

   Normally, more frames should mean fewer page faults. FIFO breaks this rule for some reference strings because it removes the oldest page, even if that page is still useful. The classic example is the string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5: FIFO gives **9 faults with 3 frames** but **10 faults with 4 frames**.

   ![Graph of number of page faults versus number of frames for FIFO, where faults rise from 9 at 3 frames to 10 at 4 frames](images/operating-system-beladys-anomaly-fifo-graph.webp)
   *Figure: FIFO page faults go up when frames increase from 3 to 4 (Belady's anomaly). Source: GeeksforGeeks.*

   Optimal and LRU are *stack algorithms*. In a stack algorithm, the set of pages kept with n frames is always a subset of the pages kept with n+1 frames. So adding a frame can never add a fault.

   Why the other options are wrong:
   - (a) Optimal is a stack algorithm; it never shows the anomaly.
   - (b) LRU is also a stack algorithm.
   - (d) Optimal does not suffer, so "both" is wrong.

   **Remember for the exam**

   | Algorithm | Belady's anomaly? |
   |---|---|
   | FIFO | Yes |
   | Second Chance / Clock | Yes (possible) |
   | Random | Yes (possible) |
   | LRU | No (stack algorithm) |
   | Optimal | No (stack algorithm) |

   - Classic string: 1 2 3 4 1 2 5 1 2 3 4 5 → FIFO: 3 frames = 9 faults, 4 frames = 10 faults.

   </blockquote>
   </details>

30. **The page replacement policy that sometimes leads to more page faults when the size of the memory is increased is** *[nipu bhai mcq 571]*  
   (a) FIFO  
   (b) LRU  
   (c) No such policy exists  
   (d) None of the above

   answer: a — FIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) FIFO.** The situation where more memory (more frames) leads to more page faults is called *Belady's anomaly*, and FIFO is the policy that shows it.

   *FIFO* (First In, First Out) replaces the page that has been in memory the longest. It does not look at how often or how recently a page is used. Because of this, the set of pages kept with 4 frames is not always a superset of the pages kept with 3 frames. For some reference strings, this makes the fault count go up when frames are added. Example: string 1 2 3 4 1 2 5 1 2 3 4 5 gives 9 faults with 3 frames but 10 faults with 4 frames.

   Why the other options are wrong:
   - (b) LRU (Least Recently Used) is a *stack algorithm*; more frames never increase its faults.
   - (c) Such a policy does exist (FIFO), so this is false.
   - (d) Since (a) is correct, "none of the above" is wrong.

   **Remember for the exam**
   - Belady's anomaly: more frames → more page faults (unexpected).
   - Found in: **FIFO**, Second Chance (Clock), Random.
   - Never in: **LRU, Optimal** (and other stack algorithms).
   - Stack property: pages in memory with n frames ⊆ pages in memory with n+1 frames.
   - Not every string shows the anomaly under FIFO; only some do.

   </blockquote>
   </details>

31. **Overlay is** *[nipu bhai mcq 571]*  
   (a) A part of an operating system  
   (b) A specific memory location  
   (c) A single contiguous memory that was used in the olden days for running large programsby swapping  
   (d) Overloading the system with many user fie

   answer: c — A single contiguous memory that was used in the olden days for running large programsby swapping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A single contiguous memory that was used in the olden days for running large programs by swapping.** Overlaying is an old technique that lets a program larger than memory run by keeping only the needed part in one memory area and swapping other parts into the same area when required.

   Before virtual memory existed, a program had to fit in main memory. With *overlays*, the programmer splits the program into parts that are not needed at the same time. A small fixed part (such as common routines) always stays in memory. The other parts take turns using the same memory region: when one part finishes, the next part is loaded over it ("overlaid"). The overlay plan is made by the **programmer**, not by the OS.

   ![Overlay example: without overlay the program needs 140K, with overlay Funct1 and Funct2 share the same 50K region so only 90K is needed](images/operating-system-overlays-two-pass-assembler.webp)
   *Figure: Two functions share one memory region using overlays. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) Overlays are planned in the user program, not a part of the OS.
   - (b) It is a method, not one fixed memory address.
   - (d) It has nothing to do with overloading the system with user files.

   **Remember for the exam**
   - Purpose: run a program **bigger than main memory**.
   - Managed by the **programmer** (overlay driver), no special OS support needed.
   - Classic example: two-pass assembler — Pass 1 and Pass 2 share the same area; symbol table and common routines stay loaded.
   - Replaced in modern systems by **virtual memory**, which does the same job automatically.

   </blockquote>
   </details>

32. **Fragmentation is** *[nipu bhai mcq 571]*  
   (a) Dividing the secondary memory into equalsized fragments  
   (b) Dividing the main memory into equal-sizefragments  
   (c) Fragments of memory words used in a page  
   (d) Fragments of memory words unused in a page

   answer: d — Fragments of memory words unused in a page  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Fragments of memory words unused in a page.** Fragmentation means memory that is wasted because it cannot be used. In paging, the unused words left inside a page are exactly such waste.

   *Fragmentation* happens when free memory exists but is broken into pieces that are too small or are locked inside an allocated block, so it cannot be given to a process. There are two kinds:
   - *Internal fragmentation*: a process gets a block bigger than it needs, and the extra space inside the block is wasted. Example: page size is 4 KB and a process needs 9 KB. It gets 3 pages (12 KB), so 3 KB in the last page is unused.
   - *External fragmentation*: the total free memory is enough, but it is scattered in small holes that are not next to each other.

   Option (d) describes internal fragmentation in paging, so it is the only option that describes fragmentation itself.

   Why the other options are wrong:
   - (a) Dividing the disk into equal blocks is just how storage is organized, not fragmentation.
   - (b) Dividing main memory into equal-size parts describes **paging** (frames) or fixed partitioning, not fragmentation.
   - (c) Memory words that are *used* are not wasted, so they are not fragmentation.

   **Remember for the exam**

   | Scheme | Internal frag.? | External frag.? |
   |---|---|---|
   | Fixed partitioning | Yes | Possible |
   | Variable partitioning | No | Yes |
   | Paging | Yes (last page) | No |
   | Segmentation | No | Yes |

   - Cure for external fragmentation: **compaction** or paging.
   - Average internal waste in paging ≈ half a page per process.

   </blockquote>
   </details>

33. **In partitioned memory allocation scheme, the** *[nipu bhai mcq 572]*  
   (a) Best fit algorithm is always better than the first fit algorithm.  
   (b) First fit algorithm is always better than the best fit algorithm.  
   (c) Superiority of the first fit and best-fit algorithms depend on the sequence of memory requests.  
   (d) None of these

   answer: c — Superiority of the first fit and best-fit algorithms depend on the sequence of memory requests.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Superiority of the first fit and best-fit algorithms depend on the sequence of memory requests.** Neither algorithm wins every time; which one is better depends on the order and sizes of the requests.

   In *partitioned (variable) allocation*, free memory is a list of *holes*. When a process arrives, the OS picks a hole:
   - *First fit*: take the first hole that is big enough. It is fast because it stops searching early.
   - *Best fit*: search the whole list and take the smallest hole that is big enough. It leaves the smallest leftover piece.

   Best fit sounds better, but it creates many tiny leftover holes that are often useless. A known example: holes 150K, 150K, 350K and requests 300K, 25K, 125K, 50K. First fit can place all four requests, but best fit fails on the last 50K request. With a different request order, best fit can win instead. So the result depends on the request sequence.

   Why the other options are wrong:
   - (a) Best fit is not always better; the example above shows it failing.
   - (b) First fit is not always better either; other sequences favour best fit.
   - (d) Option (c) is a correct statement, so "none of these" is wrong.

   **Remember for the exam**

   | Algorithm | Picks | Key point |
   |---|---|---|
   | First fit | first big-enough hole | fastest, simple |
   | Next fit | first fit, but starts from last position | spreads allocations |
   | Best fit | smallest big-enough hole | leaves tiny useless holes |
   | Worst fit | largest hole | leftover hole stays usable |

   - All of them suffer from **external fragmentation**.

   </blockquote>
   </details>

34. **In a paged segmented scheme of memory management, the segment table itself must have a page table because** *[nipu bhai mcq 572]*  
   (a) The segment table is often too large to fit inone page  
   (b) Each segment is spread over a number of pages  
   (c) Segment tables point to page tables and notto the physical location of the segment  
   (d) The processor's description base register points to a page table

   answer: a — The segment table is often too large to fit inone page  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The segment table is often too large to fit in one page.** When the segment table grows bigger than one page, it cannot be kept as one contiguous block, so the segment table itself is split into pages and needs its own page table.

   In *segmentation*, a program is divided into variable-size logical parts called *segments* (code, data, stack, and so on). A *segment table* stores the base and limit of each segment. If a process has a very large number of segments, the segment table becomes large too. A large table that must sit in one contiguous block brings back the same problem paging was made to solve (finding a big free contiguous area). So the system pages the segment table: it is broken into page-size pieces, and a page table is used to find each piece. This question appears as GATE CSE 1995.

   Why the other options are wrong:
   - (b) "Each segment is spread over many pages" explains why each *segment* needs a page table (segmented paging), not why the *segment table itself* needs one.
   - (c) Segment entries pointing to page tables is the normal design of paged segments; it does not force the segment table to be paged.
   - (d) The base register points to the segment table; this is not a reason to page it.

   **Remember for the exam**
   - **Segmented paging**: each segment is divided into pages; every segment has its own page table.
   - **Paged segmentation**: the segment table itself is paged because it is too large.
   - Combining both removes external fragmentation of segmentation while keeping the logical view.
   - Logical address in segmentation + paging: (segment no., page no., offset).
   - Intel x86 (protected mode) combined segmentation with paging.

   </blockquote>
   </details>

35. **Locality of reference implies that the page reference being made by a process** *[nipu bhai mcq 573]*  
   (a) Will always be to the page used in the previous page reference.  
   (b) Is likely to be one of the pages used in the last few page references.  
   (c) Will always be one of the pages existing in memory.  
   (d) Will always leads to a page fault.

   answer: b — Is likely to be one of the pages used in the last few page references.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Is likely to be one of the pages used in the last few page references.** Locality of reference says a program tends to keep using the same small set of pages for a while, so the next reference is very likely to be a recently used page.

   *Locality of reference* is the habit of programs to access a small part of their memory at any one time. It has two forms:
   - *Temporal locality*: a location used recently will probably be used again soon (for example, a loop variable).
   - *Spatial locality*: locations near a recently used location will probably be used soon (for example, the next array element).

   The key word is **likely**. Locality is a strong tendency, not a guarantee. It is the reason paging, caching and the LRU algorithm work well.

   Why the other options are wrong:
   - (a) "Always to the previous page" is too strong; programs move between pages.
   - (c) Locality does not promise the page is in memory; page faults still happen.
   - (d) Locality actually *reduces* page faults; it does not always cause one.

   **Remember for the exam**
   - Temporal locality → reason for **LRU** replacement and keeping recent data in cache.
   - Spatial locality → reason for loading a whole **page or cache block** at once.
   - **Working set**: the set of pages used in the last Δ references; it is built on locality.
   - If the frames given are smaller than the working set (locality), the process **thrashes**.
   - Loops and arrays show strong locality; random jumps (like linked lists spread in memory) show weak locality.

   </blockquote>
   </details>

36. **Dirty bit for a page in a page table** *[nipu bhai mcq 573]*  
   (a) Helps avoid unnecessary writes on a pagingdevice  
   (b) Helps maintain LRU information  
   (c) Allows only read on a page  
   (d) None of these

   answer: a — Helps avoid unnecessary writes on a pagingdevice  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Helps avoid unnecessary writes on a paging device.** The dirty bit tells the OS whether a page was changed after it was loaded. If it was not changed, the page can be thrown away without writing it back to disk.

   Each page table entry has some extra bits. The *dirty bit* (also called the *modify bit*) is set to 1 by hardware whenever the CPU writes to that page. When the OS must remove a page from RAM (page replacement):
   - Dirty bit = 0: the copy on disk is still correct, so the OS simply reuses the frame. No disk write is needed.
   - Dirty bit = 1: the page was changed, so it must be written back to the disk (the *paging device* or swap area) first.

   This saves a lot of slow disk I/O and makes page fault handling faster. This question appears as GATE CSE 1997.

   Why the other options are wrong:
   - (b) LRU information comes from the *reference (use) bit* or counters, not the dirty bit.
   - (c) Read-only access is controlled by the *protection bits*.
   - (d) Option (a) is correct.

   **Remember for the exam**

   | Bit in page table entry | Purpose |
   |---|---|
   | Valid / invalid (present) | Is the page in RAM? |
   | Dirty / modify | Was the page written? Write back only if set |
   | Reference / use | Was the page used recently? (LRU, Clock) |
   | Protection | Read / write / execute rights |
   | Caching disabled | Do not cache this page (used for device memory) |

   </blockquote>
   </details>

37. **Suppose that a certain computer will paged virtual memory has 4 KB pages, a 32-bit byte- addressable virtual address space and, 30 bit byte-addressable physical address space. The system manages an inverted page table. Where each entry includes the page number plus 12 overhead bits. How big is the basic inverted page table including page number and overhead bits?** *[nipu bhai mcq 573]*  
   (a) 2^10 B  
   (b) 2^20 B  
   (c) 2^30 B  
   (d) 2^32 B

   answer: b — 2^20 B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2^20 B.** An inverted page table has one entry per physical frame. There are 2^18 frames and each entry is 32 bits (4 bytes), so the table is 2^18 × 4 = 2^20 bytes.

   An *inverted page table* turns the normal idea around. A normal page table has one entry for every *virtual page* of a process. An inverted page table has one entry for every *physical frame* in RAM, shared by all processes. So its size depends on the physical memory, not on the virtual address space.

   ![Inverted page table: the page number and process id from the virtual address are searched in a table with one row per physical frame; the matching row index i gives the frame](images/operating-system-inverted-page-table-working.png)
   *Figure: Working of an inverted page table. Source: GeeksforGeeks.*

   Step-by-step:
   - Page size = 4 KB = 2^12 B → offset = 12 bits.
   - Virtual address = 32 bits → page number = 32 − 12 = **20 bits**.
   - Physical memory = 2^30 B → frames = 2^30 / 2^12 = **2^18**.
   - Entry size = page number + overhead = 20 + 12 = 32 bits = **4 B**.
   - Table size = 2^18 × 4 B = 2^18 × 2^2 = **2^20 B (1 MB)**.

   Why the other options are wrong:
   - (a) 2^10 B ignores the number of frames.
   - (c) 2^30 B is the size of the whole physical memory.
   - (d) 2^32 B is the size of the whole virtual address space.

   **Remember for the exam**
   - Inverted table entries = number of **frames**; normal table entries = number of **pages**.
   - One inverted table for the **whole system**; each entry stores (process id, page number) + control bits.
   - Saves memory, but lookup needs a **search**, so hashing and a TLB are used.
   - Sharing pages is harder, since each frame has only one entry.

   </blockquote>
   </details>

38. **Which of the following statements is true?** *[nipu bhai mcq 574]*  
   (a) Segmentation is faster then paging  
   (b) Paging is faster then segmentation.  
   (c) Paging and segmentation both having equal speed  
   (d) None of these

   answer: b — Paging is faster then segmentation.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Paging is faster than segmentation.** Standard comparisons (for example, GeeksforGeeks' paging vs segmentation table) list paging as faster, because fixed-size pages make address translation and memory allocation simple.

   *Paging* divides memory into equal, fixed-size blocks (pages and frames). Translation only needs to split the address into page number and offset, look up the frame, and join the frame number with the offset. Any free frame can hold any page, so allocation is quick.

   *Segmentation* divides memory into variable-size logical parts (segments). For every access, the hardware must check the offset against the segment's *limit* and then add it to the *base*. The OS must also search for a free hole big enough for each segment, and it must deal with external fragmentation (sometimes by slow *compaction*). This extra work makes it slower.

   Why the other options are wrong:
   - (a) Segmentation is not faster; it needs a limit check, an addition and hole searching.
   - (c) The two do not have equal speed, as explained above.
   - (d) Option (b) is the accepted statement.

   **Remember for the exam**

   | Point | Paging | Segmentation |
   |---|---|---|
   | Block size | Fixed (pages) | Variable (segments) |
   | Size decided by | Hardware | Programmer / compiler |
   | Visible to user? | No | Yes |
   | Fragmentation | Internal | External |
   | Speed | Faster | Slower |
   | Address | page no. + offset | segment no. + offset |

   </blockquote>
   </details>

39. **Consider a paging system with 16 MB of physical memory, 256 pages of logical address space and a page size of 1 KB.** *[nipu bhai mcq 574]*  
   How many bits are in logical address space

   (a) 8 bits  
   (b) 12 bits  
   (c) 18 bits  
   (d) 16 bits

   answer: c — 18 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 18 bits.** The logical address space is 256 pages × 1 KB = 2^8 × 2^10 = 2^18 bytes, so 18 bits are needed to address every byte.

   A *logical (virtual) address* is the address a program uses. In paging it has two parts: a *page number* and an *offset* inside the page. The number of bits needed is log₂ of the size of the logical address space.

   Step-by-step:
   - Number of pages = 256 = 2^8 → page number needs **8 bits**.
   - Page size = 1 KB = 2^10 bytes → offset needs **10 bits**.
   - Logical address = 8 + 10 = **18 bits** (space = 2^18 bytes = 256 KB).

   The physical memory size (16 MB) is not used for the logical address. It is used for the physical address: 16 MB = 2^24, so a physical address has 24 bits (14-bit frame number + 10-bit offset).

   Why the other options are wrong:
   - (a) 8 bits is only the page number part.
   - (b) 12 bits matches no part of this system.
   - (d) 16 bits would mean only 64 KB of logical space.

   **Remember for the exam**
   - Logical address bits = log₂(number of pages) + log₂(page size).
   - Physical address bits = log₂(physical memory size) = frame bits + offset bits.
   - Page size = frame size, so the **offset bits are the same** in both addresses.
   - Number of frames = physical memory / frame size (here 2^24 / 2^10 = 2^14 frames).

   </blockquote>
   </details>

40. **A page frame needed how many memory space?** *[nipu bhai mcq 575]*  
   (a) 1 KB  
   (b) 2 KB  
   (c) 16 KB  
   (d) 3 KB

   answer: a — 1 KB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1 KB.** This question follows the previous one, where the page size is 1 KB. A page frame is always the same size as a page, so each frame needs 1 KB of memory.

   In *paging*, the logical memory of a process is cut into *pages*, and physical memory (RAM) is cut into *frames*. A page is loaded into a frame, so the two must be exactly the same size. That is why the offset part of the logical address and the physical address has the same number of bits.

   In the previous question: physical memory = 16 MB, 256 logical pages, page size = 1 KB. So:
   - Frame size = page size = **1 KB** (2^10 bytes, 10-bit offset).
   - Number of frames = 16 MB / 1 KB = 2^24 / 2^10 = 2^14 frames.

   Why the other options are wrong:
   - (b) 2 KB, (c) 16 KB and (d) 3 KB do not match the given page size of 1 KB. Also, 3 KB is not a power of 2, and page sizes are always powers of 2.

   **Remember for the exam**
   - **Frame size = page size**, always.
   - Page sizes are powers of 2 (common: 4 KB), so splitting an address into page number and offset is easy.
   - Number of frames = physical memory / page size.
   - Number of pages = logical memory / page size.
   - Bigger pages → smaller page table but more internal fragmentation.

   </blockquote>
   </details>

41. **In a simple paging system with 2^24 bytes of physical memory, 256 pages of logical address space, and a page size of 2^10 bytes, how many bits are in logical address.** *[nipu bhai mcq 575]*  
   (a) 4  
   (b) 14  
   (c) 10  
   (d) 18

   answer: d — 18  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 18.** The logical address space is 256 pages × 2^10 bytes = 2^8 × 2^10 = 2^18 bytes, so the logical address has 18 bits.

   In *paging*, a logical address = *page number* + *offset*. The page number picks one of the pages, and the offset picks a byte inside that page.

   Step-by-step:
   - Pages = 256 = 2^8 → page number = **8 bits**.
   - Page size = 2^10 bytes → offset = **10 bits**.
   - Logical address = 8 + 10 = **18 bits**.

   The physical memory size (2^24 bytes) only decides the physical address: 24 bits = 14-bit frame number + 10-bit offset.

   Why the other options are wrong:
   - (a) 4 bits is far too small for 256 pages.
   - (b) 14 bits is the frame number in the *physical* address (2^24 / 2^10 = 2^14 frames).
   - (c) 10 bits is only the offset.

   **Remember for the exam**
   - Logical address bits = log₂(pages) + log₂(page size).
   - Physical address bits = log₂(physical memory).
   - Offset bits are the same in both, because page size = frame size.
   - Page table entries = number of pages (here 256); each entry holds a frame number (here 14 bits).

   </blockquote>
   </details>

42. **Assume a machine with 64 MB physical memory and 32 bits virtual address space. If the page size is 4 KB, what is the approximate size of the page table?** *[nipu bhai mcq 575]*  
   (a) 16 MB  
   (b) 1 MB  
   (c) 24 MB  
   (d) 2 MB

   answer: d — 2 MB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2 MB.** The page table has 2^20 entries, and each entry needs a 14-bit frame number (about 2 bytes). So the size is about 2^20 × 2 B = 2 MB.

   A *page table* has one entry for every page of the virtual address space. Each entry must store the *frame number* where that page sits in physical memory.

   Step-by-step:
   - Page size = 4 KB = 2^12 bytes.
   - Virtual space = 2^32 bytes → pages = 2^32 / 2^12 = **2^20 entries**.
   - Physical memory = 64 MB = 2^26 bytes → frames = 2^26 / 2^12 = 2^14 → frame number = **14 bits**.
   - Exact size = 2^20 × 14 bits = 2^20 × 1.75 bytes ≈ 1.75 MB.
   - Real entries are stored in whole bytes, so 14 bits → 2 bytes → 2^20 × 2 B = **2 MB**. That is why the answer is "approximately 2 MB".

   Why the other options are wrong:
   - (a) 16 MB would need 16 bytes per entry.
   - (b) 1 MB would need only 8 bits per entry, but 14 bits are needed.
   - (c) 24 MB has no basis in these numbers.

   **Remember for the exam**
   - Page table size = number of pages × entry size.
   - Number of pages = virtual space / page size.
   - Entry size ≥ frame number bits = log₂(physical memory / page size), plus any control bits.
   - Large page tables are reduced with **multi-level paging**, **hashed** or **inverted** page tables.

   </blockquote>
   </details>

43. **On a system using simple segmentation, following is the segment table:** *[nipu bhai mcq 576]*  
   | Segment | Base | Length |
   |---|---|---|
   | 0 | 330 | 124 |
   | 1 | 876 | 211 |
   | 2 | 111 | 99 |
   | 3 | 498 | 302 |
   Complete the physical address for the logical address 3.222

   (a) 720  
   (b) 498  
   (c) 302  
   (d) 800

   answer: a — 720  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 720.** Logical address 3.222 means segment 3, offset 222. Segment 3 has base 498 and length 302. Since 222 < 302, the address is valid, and the physical address = 498 + 222 = 720.

   In *segmentation*, a logical address has two parts: (*segment number*, *offset*). The *segment table* gives, for each segment, its *base* (start address in physical memory) and its *limit* or length (its size). The hardware does two things:
   - Check: offset < limit. If not, it raises a trap (*segmentation fault*).
   - Add: physical address = base + offset.

   ![Segmentation: logical segments, a segment table with base address and limit for each segment, and where each segment sits in physical memory](images/operating-system-segmentation-segment-table.jpg)
   *Figure: A segment table maps each segment to a base address in physical memory. Source: GeeksforGeeks.*

   Step-by-step for 3.222:
   - Segment 3 → base = 498, length = 302.
   - Offset 222 < 302 → valid.
   - Physical address = 498 + 222 = **720**.

   Why the other options are wrong:
   - (b) 498 is only the base; the offset was not added.
   - (c) 302 is the segment length, not an address.
   - (d) 800 = 498 + 302, the end of the segment, not the byte asked for.

   **Remember for the exam**
   - Physical address = base + offset, **only if** offset < limit.
   - Offset ≥ limit → trap (addressing error). Example here: 0.430 is invalid because 430 > 124.
   - Segment table registers: **STBR** (base of table) and **STLR** (number of segments).
   - Segmentation gives external fragmentation, but no internal fragmentation.

   </blockquote>
   </details>

44. **Consider virtual address space of 32 bits and page size is of 4 KB. Consider RAM of 128 KB. Then what will be ratio of page table and inverted page table size if each entry in both is of 4 B?** *[nipu bhai mcq 576]*  
   (a) 2^15:1  
   (b) 2^20:1  
   (c) 2^10:1  
   (d) None of these

   answer: a — 2^15:1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2^15 : 1.** The normal page table has 2^20 entries (one per virtual page), while the inverted page table has only 2^5 entries (one per frame). With the same entry size, the ratio is 2^20 : 2^5 = 2^15 : 1.

   A normal *page table* has one entry for each *page* of the virtual address space. An *inverted page table* has one entry for each *frame* of physical memory. When physical memory is small and the virtual space is huge, the inverted table is much smaller.

   Step-by-step:
   - Page size = 4 KB = 2^12 bytes.
   - Virtual space = 2^32 bytes → pages = 2^32 / 2^12 = 2^20.
   - Page table size = 2^20 × 4 B.
   - RAM = 128 KB = 2^17 bytes → frames = 2^17 / 2^12 = 2^5 = 32.
   - Inverted page table size = 2^5 × 4 B.
   - Ratio = (2^20 × 4) / (2^5 × 4) = **2^15 : 1**.

   Why the other options are wrong:
   - (b) 2^20 : 1 would mean the inverted table had just one entry.
   - (c) 2^10 : 1 uses the wrong number of pages or frames.
   - (d) Option (a) is correct, so "none of these" is wrong.

   **Remember for the exam**
   - Normal page table entries = virtual space / page size (one table **per process**).
   - Inverted page table entries = physical memory / page size (one table **for the whole system**).
   - Inverted table saves space but needs a search; hashing and a TLB speed it up.
   - When entry sizes are equal, the ratio is simply pages : frames.

   </blockquote>
   </details>

45. **On s system using paging and segmentation, the virtual address space consists of up to 8 segments where each segment can be upto 2^29 bytes long. The hard ware pages each segment into 256 bytes pages. How many bits in the virtual address specify the page number?** *[nipu bhai mcq 576]*  
   (a) 32  
   (b) 3  
   (c) 8  
   (d) 21

   answer: d — 21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 21.** Each segment can be 2^29 bytes, and each page is 256 = 2^8 bytes, so one segment has 2^29 / 2^8 = 2^21 pages. Picking one of 2^21 pages needs 21 bits.

   This system uses *segmentation with paging*: the virtual address is first split into a *segment number*, and each segment is then divided into fixed-size *pages*. So the virtual address has three fields: segment number, page number (inside the segment), and offset (inside the page).

   Step-by-step:
   - Up to 8 segments = 2^3 → segment number = **3 bits**.
   - Segment size up to 2^29 bytes → address inside a segment = 29 bits.
   - Page size = 256 = 2^8 bytes → offset = **8 bits**.
   - Page number = 29 − 8 = **21 bits**.
   - Whole virtual address = 3 + 21 + 8 = **32 bits**.

   This is a GATE CSE question, and its four parts ask for exactly these values: 3, 21, 8 and 32.

   Why the other options are wrong:
   - (a) 32 is the whole virtual address.
   - (b) 3 is the segment number field.
   - (c) 8 is the offset inside a page.

   **Remember for the exam**
   - Segmented paging address = | segment no. | page no. | offset |.
   - Segment bits = log₂(number of segments).
   - Page bits = log₂(segment size / page size).
   - Offset bits = log₂(page size).
   - Each segment has its **own page table**; the segment table entry points to it.

   </blockquote>
   </details>

46. **Match List-I with List-II select the correct answer using the codes given below the lists:** *[nipu bhai mcq 577], [nipu bhai mcq 555]*  
   | List-I | List-II |
   |---|---|
   | A. Next fit | 1. The memory is divided into a number of small size memory and required number of memories are allocated to the needed segment. |
   | B. Buddly system | 2. When process and holes are kept on a list sorted by address then, this algorithm is faster. |
   | C. Best fit | 3. It chooses the hole from the list, from the place where it left off last time while searching hole. |
   | D. First fit | 4. When process and holes are kept on a list sorted on size then this algorithm is faster. |
   | | 5. We choose the hole into which needed segment will fit. |
   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | 2 | 5 | 1 | 4 |
   | (b) | 3 | 2 | 4 | 1 |
   | (c) | 2 | 1 | 4 | 5 |
   | (d) | 3 | 1 | 4 | 2 |

   answer: d — 3 1 4 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A-3, B-1, C-4, D-2.** Next fit continues from where it stopped last time, the buddy system splits memory into small blocks, best fit is fastest when holes are sorted by size, and first fit is fastest when holes are sorted by address.

   These are ways to choose a free *hole* (free memory block) for a new request:
   - **A. Next fit → 3.** It works like first fit, but it does not restart from the beginning. It continues searching from the place where it left off last time.
   - **B. Buddy system → 1.** Memory is split again and again into halves (power-of-2 blocks) until a block just big enough is found; the needed number of small blocks is given to the request. When two neighbouring halves ("buddies") are both free, they join back together.
   - **C. Best fit → 4.** Best fit wants the smallest hole that fits. If holes are kept sorted by size, the first hole that fits is already the best one, so it becomes fast.
   - **D. First fit → 2.** First fit takes the first hole that fits. Keeping the list sorted by address makes it fast and also makes it easy to merge neighbouring holes.

   ![Buddy system allocation in a 1024K memory: blocks are split into halves (512, 256, 128, 64) to serve requests A, B, C, D and merged back when they are freed](images/operating-system-buddy-system-allocation.webp)
   *Figure: Splitting and merging blocks in the buddy system. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) Next fit is not "sorted by address" (2), and best fit is not the buddy idea (1).
   - (b) Buddy system is not about lists sorted by address (2).
   - (c) Next fit (A) must be 3, not 2.

   **Remember for the exam**
   - Buddy system: block sizes are **powers of 2**; fast split and merge; causes **internal fragmentation** (an 18 KB request gets a 32 KB block).
   - First fit: fastest in general. Best fit: smallest leftover holes. Worst fit: largest leftover hole.
   - Variable partitioning methods suffer from **external fragmentation**.

   </blockquote>
   </details>

47. **Thrashing** *[nipu bhai mcq 579]*  
   (a) Reduces page I/O  
   (b) Decreases the degree of multiprogramming  
   (c) Implies excessive page I/O  
   (d) Improves the system performance

   answer: c — Implies excessive page I/O  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Implies excessive page I/O.** Thrashing is the state where the system spends most of its time moving pages between RAM and disk instead of doing useful work.

   When too many processes are in memory, each one gets too few *frames*. A process then keeps needing pages that are not in RAM, so *page faults* happen again and again. The disk becomes busy with page reads and writes (page I/O), while the CPU sits idle waiting. The OS sees low CPU use and may load even more processes, which makes things worse. This question appears as GATE CSE 1997.

   ![Graph of CPU utilization versus degree of multiprogramming: utilization rises to an optimal point and then falls sharply in the thrashing region](images/operating-system-thrashing-cpu-utilization.webp)
   *Figure: After the optimal point, adding more processes causes thrashing and CPU utilization drops. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) Thrashing *increases* page I/O; it does not reduce it.
   - (b) Thrashing happens because multiprogramming is too *high*. Decreasing multiprogramming is the cure, not what thrashing does.
   - (d) Thrashing makes performance very poor, not better.

   **Remember for the exam**
   - Cause: **high degree of multiprogramming** / too few frames per process.
   - Symptom: very high page fault rate, **low CPU utilization**, busy disk.
   - Solutions: **working set model**, **page fault frequency (PFF)** control, local page replacement, suspending some processes, adding RAM.
   - If the frames given < the process's locality (working set) → thrashing.

   </blockquote>
   </details>

48. **On a system the average process size be 128 KB and each page entry requires 8 bytes then what will be the optimal page size.** *[nipu bhai mcq 579]*  
   (a) 1024 bytes  
   (b) 1448 bytes  
   (c) 512 bytes  
   (d) 2048 bytes

   answer: b — 1448 bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1448 bytes.** The page size that gives the least overhead is $p = \sqrt{2se}$. With s = 128 KB and e = 8 bytes, $p = \sqrt{2 \times 2^{17} \times 2^3} = \sqrt{2^{21}} = 2^{10}\sqrt{2} \approx 1448$ bytes.

   Choosing a page size is a trade-off between two kinds of waste:
   - *Page table overhead*: smaller pages mean more pages, so a bigger page table. A process of size s needs s/p entries of e bytes each = $se/p$ bytes.
   - *Internal fragmentation*: the last page is, on average, half empty = $p/2$ bytes wasted.

   Total overhead = $\frac{se}{p} + \frac{p}{2}$. Setting its derivative to zero gives $\frac{se}{p^2} = \frac{1}{2}$, so $p = \sqrt{2se}$.

   Step-by-step:
   - s = 128 KB = 2^17 bytes, e = 8 = 2^3 bytes.
   - 2se = 2 × 2^17 × 2^3 = 2^21.
   - p = √(2^21) = 2^10.5 = 1024 × 1.414 ≈ **1448 bytes**.

   Why the other options are wrong:
   - (a) 1024 bytes = 2^10, which drops the √2 factor.
   - (c) 512 bytes and (d) 2048 bytes are not the minimum of the overhead formula.

   **Remember for the exam**
   - Optimal page size $p = \sqrt{2se}$ (s = average process size, e = page table entry size).
   - Small pages: less internal fragmentation, bigger page table, more page faults.
   - Large pages: smaller page table, faster disk transfer, more internal fragmentation.
   - Average internal fragmentation per process = half a page.

   </blockquote>
   </details>

49. **Thrashing is caused by:** *[nipu bhai mcq 586]*  
   (a) Too many processes  
   (b) Low CPU usage  
   (c) Excessive paging  
   (d) No deadlock

   answer: a — Too many processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Too many processes.** Thrashing is *caused* by a very high degree of multiprogramming: so many processes are in memory that none of them gets enough frames. "Excessive paging" is what thrashing *is*, not what causes it.

   *Thrashing* is the state where the OS spends more time swapping pages between RAM and disk than running processes. It starts like this:
   - Too many processes are loaded, so each gets only a few *frames*.
   - Each process keeps faulting, because its active pages (its *working set*) do not fit.
   - The CPU waits for the disk, so CPU utilization falls.
   - The OS sees low CPU use and loads even more processes, which makes it worse.

   GeeksforGeeks lists the causes as a high degree of multiprogramming, lack of frames, and the page replacement policy. Note: some question sets mark (c) "Excessive paging" as the answer, but that describes the symptom (the definition of thrashing), so (a) is the better choice for "caused by".

   Why the other options are wrong:
   - (b) Low CPU usage is a *result* of thrashing, not its cause.
   - (c) Excessive paging is the thrashing itself (the symptom), not the root cause.
   - (d) Deadlock has nothing to do with thrashing.

   **Remember for the exam**
   - Cause: **high degree of multiprogramming** / not enough frames per process.
   - Symptom: **high page fault rate**, high disk I/O, **low CPU utilization**.
   - Fix: **working set model**, **page fault frequency** control, reduce multiprogramming, add RAM.
   - Local page replacement limits thrashing to one process; global replacement can spread it.

   </blockquote>
   </details>

50. **Paging eliminates:** *[nipu bhai mcq 586]*  
   (a) Internal fragmentation  
   (b) External fragmentation  
   (c) Both  
   (d) Neither

   answer: b — External fragmentation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) External fragmentation.** In paging, memory is split into equal frames, and any free frame can hold any page, so scattered free holes are never a problem. But the last page of a process may be partly empty, so internal fragmentation still exists.

   *External fragmentation* means there is enough free memory in total, but it is broken into small, separate holes, so a large request cannot be met. *Internal fragmentation* means space is wasted *inside* an allocated block.

   Paging divides a process into fixed-size *pages* and RAM into same-size *frames*. Pages do not need to be next to each other in RAM. So even if free frames are spread all over memory, they can all be used. This removes external fragmentation. However, if a process needs 9 KB and pages are 4 KB, it gets 3 pages (12 KB); the 3 KB left in the last page is internal fragmentation.

   Why the other options are wrong:
   - (a) Paging *causes* internal fragmentation in the last page; it does not remove it.
   - (c) It does not remove both, because internal fragmentation remains.
   - (d) It clearly removes external fragmentation.

   **Remember for the exam**

   | Technique | Internal | External |
   |---|---|---|
   | Fixed partitioning | Yes | Possible |
   | Variable partitioning | No | Yes |
   | Paging | Yes | No |
   | Segmentation | No | Yes |
   | Segmented paging | Yes (small) | No |

   - **Compaction** is another way to solve external fragmentation, but it is slow.

   </blockquote>
   </details>

51. **Segmentation allows:** *[nipu bhai mcq 587]*  
   (a) Variable-size memory allocation  
   (b) Fixed-size allocation  
   (c) Equal division  
   (d) Paging

   answer: a — Variable-size memory allocation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Variable-size memory allocation.** Segmentation divides a program into logical parts (segments) of different sizes, and each segment gets exactly as much memory as it needs.

   In *segmentation*, the program is seen the way the programmer sees it: as a set of logical units such as the main code, functions, global data, the stack and the heap. Each unit is a *segment*, and segments have different lengths. A logical address is (segment number, offset). The *segment table* stores the *base* (start address) and *limit* (length) of each segment.

   Because each segment gets exactly its size, there is no internal fragmentation. But the free memory between segments can become scattered, which causes external fragmentation.

   Why the other options are wrong:
   - (b) Fixed-size allocation is what *paging* does (equal pages and frames).
   - (c) "Equal division" again describes paging or fixed partitioning.
   - (d) Paging is a different technique; segmentation does not mean paging.

   **Remember for the exam**
   - Segmentation: variable size, **visible to the user**, follows the program's logical structure.
   - Paging: fixed size, **invisible to the user**, decided by hardware.
   - Segmentation → **external** fragmentation; paging → **internal** fragmentation.
   - Address check: offset must be < limit, otherwise a trap (segmentation fault).
   - Segments make **sharing and protection** easy (for example, a read-only code segment).

   </blockquote>
   </details>

52. **Optimal page replacement needs:** *[nipu bhai mcq 587]*  
   (a) Future knowledge  
   (b) Past reference  
   (c) Stack  
   (d) None

   answer: a — Future knowledge  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Future knowledge.** The Optimal algorithm replaces the page that will not be used for the longest time in the future, so it must know the future page references.

   *Page replacement* chooses which page to remove from RAM when a page fault occurs and no frame is free. The *Optimal* algorithm (also called OPT or MIN, from Belady) looks ahead in the reference string and removes the page whose next use is farthest away (or never). This gives the lowest possible number of page faults.

   But an operating system cannot know which pages a program will use later. So Optimal cannot be built in a real system. It is used as a *benchmark*: other algorithms are judged by how close they come to it.

   Why the other options are wrong:
   - (b) Past references are used by **LRU**, not Optimal.
   - (c) A stack is one way to *implement LRU*; Optimal does not need a stack.
   - (d) Option (a) is correct.

   **Remember for the exam**

   | Algorithm | Looks at | Practical? | Belady's anomaly |
   |---|---|---|---|
   | FIFO | arrival order | Yes | Yes |
   | Optimal | future use | No (benchmark) | No |
   | LRU | past use | Yes (costly) | No |
   | Clock / Second Chance | reference bit | Yes | Possible |

   - Optimal gives the **minimum** page faults for any string and frame count.

   </blockquote>
   </details>

53. **Which of the following is an advantage of using virtual memory?** *[nipu bhai mcq 587]*  
   (a) Faster process execution  
   (b) Greater program size than physical memory  
   (c) Avoids fragmentation  
   (d) Reduces CPU time

   answer: b — Greater program size than physical memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Greater program size than physical memory.** Virtual memory lets a program run even when it is larger than the RAM, because only the parts in use need to be in RAM; the rest stays on disk.

   *Virtual memory* gives each process a large *virtual address space*. The OS, with help from the *MMU*, maps virtual pages to physical frames. Pages that are not needed right now are kept on the disk (swap space) and brought in only on demand (*demand paging*). So a program does not need to fit completely in RAM, and more programs can be kept in memory at the same time (higher degree of multiprogramming).

   Why the other options are wrong:
   - (a) Virtual memory does not make a process run faster. Page faults need slow disk access, so it can make execution slower.
   - (c) It does not avoid fragmentation completely; paging still has internal fragmentation.
   - (d) It does not reduce CPU time; handling page faults adds OS overhead.

   **Remember for the exam**
   - Advantages: programs **larger than RAM**, more processes in memory, process isolation, less I/O to load a program.
   - Disadvantages: slower (disk access), extra hardware/OS complexity, risk of **thrashing**.
   - Implemented by **demand paging** or demand segmentation.
   - Missing page → **page fault** → OS loads it from disk.

   </blockquote>
   </details>

54. **Which page replacement algorithm suffers from Belady's anomaly?** *[nipu bhai mcq 587]*  
   (a) FIFO  
   (b) LRU  
   (c) Optimal  
   (d) LFU

   answer: a — FIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) FIFO.** With FIFO, giving a process more frames can sometimes increase the number of page faults. This strange effect is called Belady's anomaly.

   *FIFO* (First In, First Out) removes the page that entered memory first, whether or not it is still being used. Because it ignores usage, the pages it keeps with n+1 frames are not always a superset of the pages it keeps with n frames. Classic example: the string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 gives **9 faults with 3 frames** but **10 faults with 4 frames**.

   Why the other options are wrong:
   - (b) LRU is a *stack algorithm*: more frames never cause more faults.
   - (c) Optimal is also a stack algorithm and gives the fewest faults possible.
   - (d) LFU (Least Frequently Used) is generally listed among the algorithms that do not show the anomaly; FIFO is the standard answer.

   **Remember for the exam**
   - Belady's anomaly: **more frames → more page faults**.
   - Shown by **FIFO** (also possible in Second Chance / Clock and Random).
   - Not shown by **LRU** and **Optimal** (stack algorithms).
   - Stack property: pages in memory with n frames ⊆ pages in memory with n+1 frames.

   </blockquote>
   </details>

55. **Which of the following is NOT a page replacement algorithm?** *[nipu bhai mcq 587]*  
   (a) FIFO  
   (b) LRU  
   (c) Clock  
   (d) Round Robin

   answer: d — Round Robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Round Robin.** Round Robin is a *CPU scheduling* algorithm. It decides which process gets the CPU next; it does not decide which page to remove from memory.

   A *page replacement algorithm* picks a page to remove from RAM when a page fault occurs and all frames are full. FIFO, LRU and Clock are all page replacement algorithms. *Round Robin* instead gives each ready process a fixed time slice called a *time quantum*, and moves to the next process when the slice ends.

   Why the other options are wrong:
   - (a) FIFO removes the oldest page in memory — a page replacement algorithm.
   - (b) LRU removes the page not used for the longest time — a page replacement algorithm.
   - (c) Clock (Second Chance) uses a reference bit and a circular pointer to give recently used pages a second chance — a page replacement algorithm.

   **Remember for the exam**

   | Page replacement | CPU scheduling |
   |---|---|
   | FIFO | FCFS |
   | Optimal (OPT) | SJF / SRTF |
   | LRU | Priority |
   | Clock / Second Chance | Round Robin |
   | LFU / MFU / NRU | Multilevel queue |

   - FIFO appears in both lists (as FIFO for pages and FCFS for CPU), but Round Robin is only for CPU scheduling.
   - Round Robin is preemptive and is used in time-sharing systems.

   </blockquote>
   </details>

56. **Which of the following is NOT a form of memory management?** *[nipu bhai mcq 588]*  
   (a) Segmentation  
   (b) Paging  
   (c) Swapping  
   (d) Preemption

   answer: d — Preemption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Preemption.** Preemption is a CPU scheduling idea, not a way of managing memory.

   **Memory management** is the part of the OS that decides which process gets which part of main memory (RAM), keeps track of free and used memory, and moves data between RAM and disk when needed. Segmentation, paging and swapping are all tools for this job. **Preemption** means the OS takes the CPU away from a running process before it finishes (for example, when its time slice ends or a higher-priority process arrives). That is about *who uses the CPU*, not *where data sits in memory*.

   **Why the other options are wrong:**
   - (a) Segmentation splits a program into variable-size logical parts (code, data, stack) and places them in memory — a memory management technique.
   - (b) Paging splits a process into fixed-size *pages* and memory into same-size *frames* — a memory management technique.
   - (c) Swapping moves a whole process out of RAM to disk and back — also memory management.

   **Remember for the exam:**

   | Term | Belongs to |
   |---|---|
   | Paging, segmentation, swapping, demand paging | Memory management |
   | Contiguous allocation (fixed / variable partition) | Memory management |
   | Preemption, time quantum, context switch | CPU scheduling |
   | Round Robin, SRTF, preemptive priority | Preemptive scheduling algorithms |
   | FCFS, non-preemptive SJF | Non-preemptive scheduling algorithms |

   - Paging causes *internal* fragmentation; segmentation causes *external* fragmentation.

   </blockquote>
   </details>

57. **Which of the following are valid memory management techniques?** *[nipu bhai mcq 588]*  
   (a) Contiguous memory allocation  
   (b) Paging  
   (c) Segmentation  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Contiguous allocation, paging and segmentation are all standard memory management techniques.

   Memory management techniques are divided into two families:

   - **Contiguous allocation** — each process gets one single, unbroken block of memory. It can use *fixed partitions* (memory is cut into set-size pieces in advance) or *variable partitions* (each piece is made exactly the size the process needs).
   - **Non-contiguous allocation** — a process can be spread over many separate places in memory. **Paging** cuts the process into fixed-size pages that go into same-size frames. **Segmentation** cuts it into variable-size logical parts such as code, data and stack.

   Since each of (a), (b) and (c) is a real technique, the full answer is "All of the above".

   **Why the single options are incomplete:**
   - (a), (b) and (c) are each correct on their own, but picking only one ignores the other two valid techniques.

   **Remember for the exam:**

   | Technique | Block size | Problem it suffers |
   |---|---|---|
   | Fixed partition | Fixed | Internal fragmentation |
   | Variable partition | Varies | External fragmentation |
   | Paging | Fixed (page = frame) | Internal fragmentation (last page only) |
   | Segmentation | Variable | External fragmentation |
   | Segmented paging | Both | Reduces both |

   - **Compaction** fixes external fragmentation by sliding used blocks together.
   - Placement strategies for variable partitions: first fit, best fit, worst fit (first fit is usually fastest).

   </blockquote>
   </details>

58. **Which of the following is/are advantages of virtual memory ?** *[nipu bhai mcq 751]*  
   (a) Faster access to memory on an average.  
   (b) Processes can be given protected address spaces.  
   (c) Programs larger than the physical memory size can be run  
   (d) All

   answer: c — Programs larger than the physical memory size can be run  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Programs larger than the physical memory size can be run.** This is the classic, defining advantage of virtual memory.

   **Virtual memory** is a technique where the OS uses part of the disk as if it were extra RAM. A program is split into pages, and only the pages it is using right now are kept in RAM. The rest stay on disk until they are needed. Because of this, a program can be bigger than the real (physical) memory and still run. Each process also gets its own private *virtual address space*, so one process cannot read or damage another's memory — that is why option (b) is also a true benefit.

   ![Virtual memory: pages of a process mapped partly to RAM and partly to disk](images/operating-system-virtual-memory-overview.webp)
   *Figure: Virtual memory keeps active pages in RAM and the rest on disk. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Faster access — false. Address translation adds work, and every **page fault** (a needed page is not in RAM) means a slow disk read, so average access becomes *slower*.
   - (b) Protected address spaces — this is also a real advantage, but the question expects the single best-known benefit, (c).
   - (d) All — wrong because (a) is false.

   **Remember for the exam:**
   - Virtual memory is usually built with **demand paging** (load a page only when it is first used).
   - Too many page faults → **thrashing** (CPU spends its time swapping, not working).
   - Effective access time = $(1-p) \times m + p \times s$, where $p$ = page fault rate, $m$ = memory access time, $s$ = page fault service time.
   - The hardware that translates virtual to physical addresses is the **MMU** (Memory Management Unit).
   - In GATE CS 1999 the answer to the same idea was "protected address spaces **and** larger programs".

   </blockquote>
   </details>

59. **Which algorithm replaces the page that has not been used for the longest time?** *[nipu bhai mcq 764]*  
   (a) FIFO  
   (b) LRU  
   (c) FCFS  
   (d) Round Robin

   answer: b — LRU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) LRU.** LRU (Least Recently Used) removes the page whose last use is furthest in the past.

   When a page fault happens and all frames (slots in RAM) are full, the OS must throw one page out. This choice is made by a **page replacement algorithm**. LRU looks back in time: it keeps track of when each page was last used and replaces the one that has gone unused for the longest time. The idea is that a page not used for a long time is unlikely to be needed soon.

   ![LRU page replacement example with 4 frames, showing hits and misses for each reference](images/operating-system-lru-page-replacement.jpg)
   *Figure: LRU page replacement step by step. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) FIFO replaces the page that was *loaded* earliest (oldest arrival), not the one used least recently.
   - (c) FCFS is a CPU scheduling algorithm, not a page replacement algorithm.
   - (d) Round Robin is also a CPU scheduling algorithm (time slices).

   **Remember for the exam:**

   | Algorithm | Replaces the page that… | Belady's anomaly? |
   |---|---|---|
   | FIFO | came into memory first | Yes |
   | Optimal (OPT) | will not be used for the longest time in the **future** | No |
   | LRU | has not been used for the longest time in the **past** | No |
   | MRU | was used most recently | Possible |
   | LFU | has been used the fewest times | — |

   - **Belady's anomaly**: more frames give *more* page faults — seen in FIFO.
   - Optimal gives the fewest faults but cannot be built, because the future is unknown; it is used as a benchmark.
   - LRU and Optimal are **stack algorithms**, so they never show Belady's anomaly.

   </blockquote>
   </details>

## OS Concepts & Multiprogramming (55)

1. **Which of the following services is not an operating system service?** *[nipu bhai mcq clouditorg exam]*  
   (a) User interface  
   (b) Program execution  
   (c) System calls  
   (d) Error detection

   answer: c — System calls  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) System calls.** A system call is not a service by itself; it is the *doorway* a program uses to ask the OS for a service.

   An **operating system service** is a job the OS does for users and programs. The standard list (Silberschatz) is: user interface, program execution, I/O operations, file-system manipulation, communication, error detection, resource allocation, accounting, and protection and security. A **system call** is the programming interface to these services — for example, a program calls `read()` to get the *I/O* and *file* services. So system calls are the *means* of getting a service, not one of the services.

   **Why the other options are wrong:**
   - (a) User interface — the OS gives a CLI (command line), GUI or batch interface. This is the first service in the textbook list.
   - (b) Program execution — the OS loads a program into memory, runs it and ends it.
   - (d) Error detection — the OS watches for hardware and software errors (memory error, power failure, divide by zero) and takes action.

   **Remember for the exam:**
   - Services that help the **user**: user interface, program execution, I/O operations, file-system manipulation, communication, error detection.
   - Services that keep the **system efficient**: resource allocation, accounting (who used how much), protection and security.
   - System call types: process control (`fork`, `exit`), file management (`open`, `read`), device management, information maintenance (`getpid`, `time`), communication (`pipe`), protection (`chmod`).
   - A system call switches the CPU from **user mode** to **kernel mode**.

   </blockquote>
   </details>

2. **Which of the following best describes an operating system?** *[nipu bhai mcq clouditorg exam]*  
   (a) A program that translates source code into machine code  
   (b) Software that acts as an interface between the user and the computer hardware  
   (c) A hardware chip that stores the BIOS  
   (d) An application used only for managing files

   answer: b — Software that acts as an interface between the user and the computer hardware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Software that acts as an interface between the user and the computer hardware.** That is the standard textbook definition of an operating system.

   An **operating system (OS)** is system software that sits between you (and your applications) and the hardware. It manages the CPU, memory, disks and other devices, and it gives programs a simple, safe way to use them. Without an OS, every program would need to talk to the hardware directly. Examples: Windows, Linux, macOS, Android.

   **Why the other options are wrong:**
   - (a) Translating source code into machine code is the job of a **compiler** (or interpreter), not the OS.
   - (c) The BIOS is firmware stored on a ROM/flash **chip**. The OS is software loaded from disk, not a hardware chip.
   - (d) The OS does manage files, but that is only one of its many jobs; it is not "only" a file manager and it is not an application.

   **Remember for the exam:**
   - OS = **resource manager** + **control program** + **interface** between user and hardware.
   - The OS is **system software**; MS Word or a browser is **application software**.
   - Main functions: process management, memory management, file management, device (I/O) management, security, user interface.
   - **Kernel** = core of the OS; **shell** = command interpreter between user and kernel.
   - First OS for PCs from Microsoft: MS-DOS; Linux kernel was created by Linus Torvalds (1991).

   </blockquote>
   </details>

3. **When a computer is powered on, the bootstrap program that starts it is usually stored in:** *[nipu bhai mcq clouditorg exam]*  
   (a) RAM  
   (b) Cache memory  
   (c) The swap area of the hard disk  
   (d) ROM or EEPROM (firmware)

   answer: d — ROM or EEPROM (firmware)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ROM or EEPROM (firmware).** The bootstrap program must still be there after power is switched off, so it lives in non-volatile memory.

   When you turn a computer on, RAM is empty. Something must already be stored in the machine to start everything. That something is the **bootstrap program** (bootstrap loader). It is kept in **ROM** (Read-Only Memory) or **EEPROM** (Electrically Erasable Programmable ROM). Both are **non-volatile** — they keep their contents without power. Software stored this way inside hardware is called **firmware**. The bootstrap program runs self-tests, finds the boot device, and loads the OS kernel from disk into RAM.

   **Why the other options are wrong:**
   - (a) RAM is **volatile** — it loses everything when power goes off, so it cannot hold the start-up code.
   - (b) Cache memory is also volatile and is empty at power-on.
   - (c) The swap area on the disk holds pages moved out of RAM by virtual memory; the CPU cannot run code from disk directly at power-on.

   **Remember for the exam:**
   - Boot order: power on → **BIOS/UEFI** firmware → **POST** (Power-On Self-Test) → find boot device → **MBR** / boot loader (e.g. GRUB) → load **kernel** into RAM.
   - **POST** checks CPU, RAM and devices; errors are shown as beep codes.
   - **MBR** (Master Boot Record) is the first sector (512 bytes) of the disk.
   - **Cold boot** = starting from power-off; **warm boot** = restart without cutting power.
   - ROM, PROM, EPROM, EEPROM, flash = non-volatile; RAM, cache, registers = volatile.

   </blockquote>
   </details>

4. **Which part of the operating system is loaded into memory first during booting and stays there for the whole session?** *[nipu bhai mcq clouditorg exam]*  
   (a) Kernel  
   (b) Shell  
   (c) Terminal  
   (d) Text editor

   answer: a — Kernel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Kernel.** The kernel is the first part of the OS loaded during booting, and it stays in main memory until the computer shuts down.

   The **kernel** is the core of the operating system. After the boot loader brings it into RAM, it takes control and stays **resident** (always in memory) for the whole session. It must stay there because every program needs it all the time: it schedules processes, manages memory, talks to devices through drivers and handles system calls. Other programs come and go, but the kernel never leaves.

   ![The kernel sits between applications and the hardware (CPU, memory, devices)](images/operating-system-kernel-between-apps-and-hardware.webp)
   *Figure: The kernel connects applications to the hardware. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) The shell is a user program (command interpreter) that starts after the kernel, and it can be closed or replaced.
   - (c) A terminal is just a window or device for typing commands; it is not loaded first.
   - (d) A text editor is an ordinary application.

   **Remember for the exam:**
   - Kernel runs in **kernel mode** (privileged); applications run in **user mode**.
   - Kernel functions: process management, memory management, device management, file system, system calls, inter-process communication (IPC).
   - Kernel types: **monolithic** (Linux), **microkernel** (MINIX, QNX), **hybrid** (Windows NT, macOS XNU), exokernel, nanokernel.
   - In Linux the kernel file is usually `vmlinuz`; the first user process is `init`/`systemd` (PID 1).

   </blockquote>
   </details>

5. **A user program asks the operating system for a service, such as reading a file, through a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Bootstrap loader  
   (b) Page table  
   (c) System call  
   (d) Device controller

   answer: c — System call  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) System call.** A system call is how a running program asks the operating system to do something for it, such as reading a file.

   User programs run in **user mode**, where they are not allowed to touch hardware directly. When a program needs a protected job done — open a file, read from disk, create a process, send data on the network — it makes a **system call**. The CPU then switches to **kernel mode**, the kernel does the work safely, and control returns to the program with the result. In C, functions like `open()`, `read()` and `fork()` are wrappers around system calls.

   **Why the other options are wrong:**
   - (a) The bootstrap loader only runs at start-up to load the kernel; programs never use it to request services.
   - (b) A page table maps a process's virtual pages to physical frames; it is a memory data structure, not a request mechanism.
   - (d) A device controller is a hardware circuit that runs one type of device (for example, a disk controller); programs reach it only through the OS.

   **Remember for the exam:**

   | System call type | Examples (UNIX) |
   |---|---|
   | Process control | `fork()`, `exec()`, `exit()`, `wait()` |
   | File management | `open()`, `read()`, `write()`, `close()` |
   | Device management | `ioctl()`, `read()`, `write()` |
   | Information maintenance | `getpid()`, `alarm()`, `sleep()` |
   | Communication | `pipe()`, `shmget()`, `mmap()` |
   | Protection | `chmod()`, `umask()`, `chown()` |

   - A system call is triggered by a **software interrupt / trap** instruction.
   - **API** (e.g. POSIX, Win32) is the library layer programmers call; it makes the system call underneath.

   </blockquote>
   </details>

6. **In which type of kernel are most operating system services run in a separate address space from the core kernel?** *[nipu bhai mcq clouditorg exam]*  
   (a) Monolithic kernel  
   (b) Microkernel  
   (c) Batch kernel  
   (d) Spooling kernel

   answer: b — Microkernel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Microkernel.** A microkernel keeps only the bare minimum inside the kernel and runs most OS services as separate programs in user space.

   A **microkernel** contains only the most basic functions: low-level memory management, CPU scheduling and **IPC** (inter-process communication, i.e. message passing). Everything else — device drivers, file systems, network stacks — runs as separate *server* processes, each in its **own address space** in user mode. These parts talk to each other by sending messages through the kernel. A **monolithic kernel**, in contrast, puts all OS services together in one big program that runs in a single kernel address space.

   ![Microkernel with services in user space compared with monolithic kernel with all services in kernel space](images/operating-system-microkernel-vs-monolithic-kernel.webp)
   *Figure: Microkernel vs monolithic kernel. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A monolithic kernel runs all services in *one* kernel address space — the opposite of the question.
   - (c) "Batch kernel" is not a kernel type; batch is a type of operating system.
   - (d) "Spooling kernel" is not a kernel type; spooling is an I/O technique.

   **Remember for the exam:**

   | Point | Monolithic | Microkernel |
   |---|---|---|
   | Services run in | Kernel space | User space (separate address spaces) |
   | Speed | Faster (direct calls) | Slower (message passing) |
   | Size | Large | Small |
   | One service crashes | Whole system may crash | Usually only that service fails |
   | Examples | Linux, MS-DOS, older UNIX | MINIX, QNX, Mach, L4 |

   - **Hybrid kernel** mixes both: Windows NT/10, macOS (XNU).

   </blockquote>
   </details>

7. **The program that reads and interprets the commands typed by a user is called the:** *[nipu bhai mcq clouditorg exam]*  
   (a) Shell  
   (b) Kernel  
   (c) Loader  
   (d) Linker

   answer: a — Shell  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Shell.** The shell is the command interpreter: it reads what the user types and gets the kernel to carry it out.

   The **shell** is the outer layer of the OS that the user talks to. When you type a command such as `ls` or `dir`, the shell reads it, checks it, and then asks the kernel (through system calls) to run the right program. Then it shows you the result and waits for the next command. It is called a "shell" because it wraps around the kernel. A shell can be text-based (CLI) or graphical (GUI, like Windows Explorer).

   **Why the other options are wrong:**
   - (b) The kernel is the core that manages hardware; it does not read typed commands directly from the user.
   - (c) A loader places an executable program into memory so it can run.
   - (d) A linker joins compiled object files and libraries into one executable file.

   **Remember for the exam:**
   - Order of layers: **User → Shell → Kernel → Hardware**.
   - Common UNIX/Linux shells: Bourne shell (`sh`), **Bash** (Bourne Again Shell, default in most Linux), C shell (`csh`), Korn shell (`ksh`), Z shell (`zsh`).
   - Windows command interpreters: `cmd.exe` (Command Prompt), PowerShell; in MS-DOS it was `COMMAND.COM`.
   - A **shell script** is a file of shell commands run together.
   - Program build chain: **compiler → assembler → linker → loader**.

   </blockquote>
   </details>

8. **In a batch operating system:** *[nipu bhai mcq clouditorg exam]*  
   (a) Users interact with the computer directly through a terminal  
   (b) Every task must respond within a strict time limit  
   (c) Users prepare jobs offline and submit them to an operator, with no direct interaction  
   (d) Processors in different machines share the workload

   answer: c — Users prepare jobs offline and submit them to an operator, with no direct interaction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Users prepare jobs offline and submit them to an operator, with no direct interaction.** This is exactly how a batch operating system works.

   In a **batch operating system**, users do not sit at the computer. Each user prepares a *job* (program + data + control instructions) offline — in the early days on punch cards — and hands it to a computer **operator**. The operator groups jobs with similar needs into **batches** and feeds them to the machine. The OS then runs the jobs one after another, automatically. The user gets the output later and cannot interact with the job while it runs.

   ![Batch OS: users give jobs to an operator, who groups them into batches that the OS runs one by one](images/operating-system-batch-os-jobs.png)
   *Figure: Jobs are collected by an operator and run in batches. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Direct interaction through a terminal describes a **time-sharing / interactive** system.
   - (b) A strict time limit for every task describes a **real-time** OS.
   - (d) Sharing work among processors in different machines describes a **distributed** OS.

   **Remember for the exam:**

   | OS type | Key idea | Example use |
   |---|---|---|
   | Batch | Jobs grouped, no user interaction | Payroll, bank statements, billing |
   | Time-sharing | CPU time slices, many interactive users | UNIX multi-user systems |
   | Real-time | Fixed deadline response | Missile control, air traffic control |
   | Distributed | Many independent computers act as one | LOCUS, Amoeba |
   | Network | A server shares files/printers on a LAN | Windows Server, Novell NetWare |

   - Main drawback of batch: CPU sits **idle during I/O** and turnaround time is long.

   </blockquote>
   </details>

9. **Which type of operating system suits military and space systems, where input must be processed within a very short, fixed time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Batch OS  
   (b) Time-sharing OS  
   (c) Network OS  
   (d) Real-time OS

   answer: d — Real-time OS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Real-time OS.** A real-time OS is built to respond to input within a very short, guaranteed time — vital in military and space systems.

   A **real-time operating system (RTOS)** is judged not only on giving the right result but on giving it **on time**. Every task has a **deadline**. In a missile guidance system, a satellite or a spacecraft, a late answer can be as bad as a wrong one. So an RTOS uses fast, predictable scheduling (usually priority-based and preemptive) and keeps its response time small and fixed.

   **Why the other options are wrong:**
   - (a) Batch OS runs jobs one after another with no fixed response time; output can come hours later.
   - (b) Time-sharing OS gives each user a fair slice of CPU time to feel interactive, but it does not *guarantee* a deadline.
   - (c) Network OS manages shared files, printers and users on a network; timing guarantees are not its purpose.

   **Remember for the exam:**

   | Type | Deadline miss means… | Examples |
   |---|---|---|
   | **Hard real-time** | System failure — never allowed | Missile control, airbag, pacemaker, aircraft control |
   | **Soft real-time** | Lower quality, but still usable | Video streaming, online games, multimedia |
   | **Firm real-time** | Late result is useless, but rare misses are tolerated | Some manufacturing/financial systems |

   - Hard real-time systems usually **avoid virtual memory** because page faults make timing unpredictable.
   - Popular RTOS names: VxWorks, QNX, FreeRTOS, RTLinux.

   </blockquote>
   </details>

10. **Which statement about a 64-bit operating system is correct?** *[nipu bhai mcq clouditorg exam]*  
   (a) It can run only on a 32-bit processor  
   (b) It can address far more RAM than a 32-bit operating system  
   (c) It processes only 32 bits of data at a time  
   (d) It cannot run any 64-bit applications

   answer: b — It can address far more RAM than a 32-bit operating system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It can address far more RAM than a 32-bit operating system.** A 64-bit address can name vastly more memory locations than a 32-bit one.

   The "bit" size of an OS tells how wide its memory addresses and registers are. A **32-bit** address can name $2^{32}$ bytes = **4 GB**, so a 32-bit OS cannot use more than about 4 GB of RAM (in practice Windows showed around 3–3.5 GB usable). A **64-bit** address can name $2^{64}$ bytes = **16 exabytes** in theory, which is billions of GB. Real 64-bit systems limit this further, but they easily handle 16 GB, 64 GB or more.

   **Why the other options are wrong:**
   - (a) A 64-bit OS needs a **64-bit processor**; it cannot run on a 32-bit CPU. (The reverse — a 32-bit OS on a 64-bit CPU — is possible.)
   - (c) A 64-bit OS works on **64 bits** of data at a time, not 32.
   - (d) Running 64-bit applications is exactly what a 64-bit OS is for; most can also run 32-bit applications.

   **Remember for the exam:**

   | | 32-bit | 64-bit |
   |---|---|---|
   | Max addressable memory | $2^{32}$ = 4 GB | $2^{64}$ = 16 EB (theoretical) |
   | Runs 32-bit apps | Yes | Yes (usually) |
   | Runs 64-bit apps | No | Yes |
   | Needs CPU | 32 or 64-bit | 64-bit only |

   - Windows naming: 32-bit is often written **x86**; 64-bit is **x64** or **AMD64**.
   - Unit chain: KB → MB → GB → TB → PB → EB (each step × 1024).

   </blockquote>
   </details>

11. **The main advantage of multiprogramming is that it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Keeps the CPU busy by always having a job to run, increasing CPU utilization  
   (b) Allows only one program in memory at a time  
   (c) Removes the need for an operating system  
   (d) Requires at least two processors

   answer: a — Keeps the CPU busy by always having a job to run, increasing CPU utilization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Keeps the CPU busy by always having a job to run, increasing CPU utilization.** That is the whole reason multiprogramming exists.

   In **multiprogramming**, the OS keeps several jobs in main memory at the same time. The CPU runs one job. When that job has to wait — for example, for a disk read or keyboard input — the CPU does not sit idle. The OS immediately switches it to another job that is ready. Because there is almost always some job ready to run, the CPU stays busy, and **CPU utilization** (the share of time the CPU does useful work) goes up.

   ![Multiprogramming: memory holds the operating system and several jobs in separate partitions](images/operating-system-multiprogramming-os.webp)
   *Figure: Several jobs share main memory in a multiprogramming system. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Only one program in memory is a **uniprogramming** system — the opposite idea.
   - (c) Multiprogramming is a feature *of* the OS; it cannot remove the need for one.
   - (d) Multiprogramming works on a single CPU; needing two or more CPUs is **multiprocessing**.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Multiprogramming | Many jobs in memory, one CPU, switch on I/O wait → better CPU use |
   | Multitasking / Time-sharing | Multiprogramming + time slices → fast response for interactive users |
   | Multiprocessing | Two or more CPUs working together |
   | Multithreading | Several threads inside one process |

   - **Degree of multiprogramming** = number of processes in memory; it is controlled by the **long-term scheduler**.

   </blockquote>
   </details>

12. **The ability of a computer system to use two or more CPUs at the same time is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Multiprogramming  
   (b) Multithreading  
   (c) Batch processing  
   (d) Multiprocessing

   answer: d — Multiprocessing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Multiprocessing.** Using two or more CPUs at the same time is called multiprocessing.

   A **multiprocessing** system has two or more processors (CPUs or cores) that share the same main memory and devices. Different processes can then run truly at the same moment, one on each CPU. This gives **more throughput** (more work done per second) and **better reliability** — if one CPU fails, the others can carry on (called *graceful degradation*).

   ![Multiprocessing: three CPUs, each with its own registers and cache, sharing one main memory](images/operating-system-multiprocessing-os.webp)
   *Figure: Several CPUs share one memory in a multiprocessing system. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Multiprogramming keeps several programs in memory but can work with only **one** CPU, switching between them.
   - (b) Multithreading splits one process into several threads; it does not need more than one CPU.
   - (c) Batch processing runs grouped jobs one after another without user interaction.

   **Remember for the exam:**
   - **Symmetric multiprocessing (SMP)**: every CPU is equal and runs the OS and user jobs.
   - **Asymmetric multiprocessing (AMP)**: one master CPU controls, the others do assigned work (master–slave).
   - **Tightly coupled** = CPUs share memory (multiprocessor / parallel system); **loosely coupled** = each has its own memory (distributed system).
   - A multi-core chip (dual-core, quad-core) is multiprocessing on one chip.
   - Multiprocessing = true **parallelism**; multiprogramming on one CPU = only **concurrency** (interleaving).

   </blockquote>
   </details>

13. **Initial program needed for computer start-up is** *[nipu bhai mcq clouditorg exam]*  
   (a) Firmware  
   (b) BIOS  
   (c) Bootstrap program  
   (d) Kernel

   answer: c — Bootstrap program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Bootstrap program.** The initial program that runs when the computer is switched on is called the bootstrap program (bootstrap loader).

   At power-on, RAM is empty, so the CPU starts executing a small program kept in non-volatile memory. This **bootstrap program** tests the hardware, initialises the CPU registers and device controllers, finds the operating system on the disk, and loads the **kernel** into memory. Its name comes from the phrase "pulling yourself up by your bootstraps" — a small program that starts the bigger one.

   **Why the other options are wrong:**
   - (a) **Firmware** is the *type of storage* (software held in ROM/EEPROM) where the bootstrap program lives — it is where the program sits, not the name of the program.
   - (b) **BIOS** is the firmware package on PCs that *contains* the bootstrap routine (plus POST and setup). It is a correct real-world example, but the general textbook term for "the initial program" is the bootstrap program.
   - (d) The **kernel** is what the bootstrap program loads; it does not run first.

   **Remember for the exam:**
   - Bootstrap program is stored in **ROM / EEPROM** (firmware) because it must survive power-off.
   - On PCs: **BIOS** (old) or **UEFI** (new) → POST → boot loader (e.g. GRUB, Windows Boot Manager) → kernel.
   - **POST** = Power-On Self-Test.
   - The boot sector of a disk is the **MBR** (Master Boot Record) or a **GPT** partition with UEFI.
   - The term "booting" itself comes from *bootstrapping*.

   </blockquote>
   </details>

14. **Identify one of the following which need not be part of operating system?** *[nipu bhai mcq 551]*  
   (a) CPU scheduling  
   (b) Page replacement  
   (c) Demand paging and virtual memory  
   (d) Compiler

   answer: d — Compiler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Compiler.** A compiler is an application program that translates code; the OS does not need it to work.

   The **operating system** must do certain jobs to run the computer at all: schedule the CPU, manage memory, handle files and devices. A **compiler** is a separate program that translates source code written in a high-level language (like C) into machine code. It is language-specific and is needed only by programmers, so it is **system software / a utility**, not a part of the OS. Many computers (phones, ATMs, embedded devices) run an OS with no compiler installed at all.

   **Why the other options are wrong:**
   - (a) **CPU scheduling** decides which process gets the CPU next — a core OS job.
   - (b) **Page replacement** chooses which page to evict from RAM on a page fault — part of OS memory management.
   - (c) **Demand paging and virtual memory** load pages only when needed — also part of OS memory management.

   **Remember for the exam:**
   - Parts of the OS: kernel, process manager, memory manager, file system, device drivers, I/O manager, shell.
   - **Not** part of the OS: compiler, interpreter, assembler, text editor, word processor, database.
   - Language translators: **compiler** (whole program at once, e.g. C), **interpreter** (line by line, e.g. Python), **assembler** (assembly → machine code).
   - System software = OS + utilities + translators + drivers; application software = programs for end users.

   </blockquote>
   </details>

15. **Which of the following is a service not supported by the operating system?** *[nipu bhai mcq 571]*  
   (a) Protection  
   (b) Accounting  
   (c) Compilation  
   (d) I/O operation

   answer: c — Compilation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Compilation.** Compiling source code is done by a compiler program, not by the operating system.

   An **operating system service** is something the OS provides to every program and user, such as running programs, doing I/O, protecting resources and keeping usage records. **Compilation** is different: it turns a program in a high-level language into machine code, and the rules depend on the language (C, Java, Pascal…). So it is done by a language-specific **compiler**, which is a separate program that itself uses OS services.

   **Why the other options are wrong:**
   - (a) **Protection** — the OS controls which process or user may access which files, memory and devices. It is an OS service.
   - (b) **Accounting** — the OS records how much CPU time, memory and disk each user or process uses (for billing or statistics). It is an OS service.
   - (d) **I/O operation** — user programs cannot drive devices directly, so the OS performs I/O for them. It is an OS service.

   **Remember for the exam:**
   - Textbook OS services: user interface, program execution, **I/O operations**, file-system manipulation, communication, error detection, resource allocation, **accounting**, **protection and security**.
   - Programs reach these services through **system calls**.
   - Things the OS does **not** do: compile code, edit documents, run a DBMS query engine — these are separate software.
   - Compiler converts the **whole** program at once; interpreter converts **line by line**.

   </blockquote>
   </details>

16. **Memory protection is normally done by the** *[nipu bhai mcq 572]*  
   (a) Processor and the associated hardware  
   (b) Operating system  
   (c) Compiler  
   (d) User program

   answer: a — Processor and the associated hardware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Processor and the associated hardware.** Every single memory access is checked by hardware, because software would be far too slow to check each one.

   **Memory protection** stops a process from reading or writing memory that does not belong to it. The usual method uses two registers: a **base register** (where the process's memory starts) and a **limit register** (how big it is). On *every* memory access, the CPU's hardware — the **MMU** (Memory Management Unit) — checks that the address lies between base and base + limit. If not, the hardware raises a **trap** (an error interrupt) and the OS ends or warns the process. The OS only *sets up* the registers or page tables, using privileged instructions; the actual checking is done by the processor and its hardware. That is why standard MCQ keys give "processor and associated hardware".

   **Why the other options are wrong:**
   - (b) Operating system — the OS loads the base/limit values and handles the trap, but it cannot inspect every memory access itself; the hardware does that.
   - (c) Compiler — it works before the program runs and has no control over memory at run time.
   - (d) User program — a user program is the thing being restricted, so it cannot be trusted to protect memory.

   **Remember for the exam:**
   - Base and limit registers can be loaded only in **kernel mode** (privileged instructions).
   - With paging, each page-table entry has **protection bits** (read / write / execute) and a **valid–invalid bit**.
   - Illegal access → **trap** → OS gets control (e.g. "segmentation fault").
   - **MMU** translates logical addresses to physical addresses at run time.
   - **MPU** (Memory Protection Unit) is a simpler protection-only unit used in small embedded CPUs.

   </blockquote>
   </details>

17. **Kernel is:** *[nipu bhai mcq 585]*  
   (a) Shell  
   (b) Utility  
   (c) Core of OS  
   (d) Compiler

   answer: c — Core of OS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Core of OS.** The kernel is the central, most important part of the operating system.

   The **kernel** is the part of the OS that sits directly on top of the hardware. It is loaded into memory first during booting and stays there the whole time. It runs in **kernel mode** (full privilege) and does the basic jobs: process management (creating and scheduling processes), memory management, device management through drivers, file management, and handling **system calls** from programs. Everything else in the OS is built around it — which is why it is called the *kernel*, the "core" or "seed".

   **Why the other options are wrong:**
   - (a) The **shell** is the outer layer that takes user commands and passes them to the kernel; it is not the kernel.
   - (b) A **utility** is a helper program (disk cleanup, antivirus, file compression); it is not the core.
   - (d) A **compiler** translates source code to machine code; it is not even part of the OS.

   **Remember for the exam:**

   | Layer | Role |
   |---|---|
   | User / Applications | Use the computer |
   | Shell | Command interpreter (Bash, `cmd.exe`) |
   | Kernel | Core: manages CPU, memory, devices, files |
   | Hardware | CPU, RAM, disk, I/O devices |

   - Kernel types: **monolithic** (Linux), **microkernel** (MINIX, QNX), **hybrid** (Windows NT, macOS).
   - Linux is technically only a **kernel**, written by Linus Torvalds in 1991; a full system is called a *distribution* (Ubuntu, Fedora).
   - Switching from user mode to kernel mode happens on a **system call, interrupt or trap**.

   </blockquote>
   </details>

18. **Which of the following are real-time systems?** *[nipu bhai mcq 544], [nipu bhai mcq 590]*  
   1. An on-line railway reservation system
   2. A process control system
   3. Aircraft control system
   4. Payroll processing system

   (a) 1 and 2  
   (b) 3 and 4  
   (c) 2 and 3  
   (d) 1, 2, 3 and 4

   answer: c — 2 and 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2 and 3.** A process control system and an aircraft control system must react within strict time limits, so they are real-time systems.

   A **real-time system** is one where the result must come within a fixed **deadline**; a late answer counts as a failure. Check each item:

   - **Statement 1 — On-line railway reservation**: it should be quick, but a delay of a few seconds harms no one. It is an *on-line interactive* (transaction) system, not a real-time one.
   - **Statement 2 — Process control system**: controls machines in a factory or chemical plant (temperature, pressure, valves). It must react at once, or the process can go out of control → **real-time**.
   - **Statement 3 — Aircraft control system**: flight control must respond in milliseconds for safety → **hard real-time**.
   - **Statement 4 — Payroll processing**: done once a month in bulk; no deadline in seconds → a **batch** job.

   So only 2 and 3 are real-time.

   **Why the other options are wrong:**
   - (a) 1 and 2 — includes railway reservation, which is interactive, not real-time.
   - (b) 3 and 4 — includes payroll, which is batch.
   - (d) All four — includes both non-real-time systems.

   **Remember for the exam:**
   - **Hard real-time**: missing a deadline is a disaster — missile guidance, aircraft control, airbag, pacemaker, nuclear plant control.
   - **Soft real-time**: an occasional miss only lowers quality — video streaming, online games, audio playback.
   - **Batch** examples: payroll, billing, bank statements, mailing labels.
   - **On-line / interactive** examples: railway or airline reservation, ATM, online banking.

   </blockquote>
   </details>

19. **Which of the following operations need not to be privileged?** *[nipu bhai mcq 551]*  
   (a) Read the clock  
   (b) Access IO device  
   (c) Clear the memory  
   (d) None of these

   answer: a — Read the clock  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Read the clock.** Reading the clock cannot harm the system or other users, so it does not need to be a privileged instruction.

   A **privileged instruction** is one the CPU allows only in **kernel mode** (when the OS is running). If a user program tries it in **user mode**, the hardware traps to the OS. An instruction is made privileged when misusing it could crash the system, break protection, or affect other users. Simply *reading* the current time only gives information; it changes nothing, so any program may do it.

   **Why the other options are wrong:**
   - (b) **Access I/O device** — if every program could drive devices directly, they could read each other's data or jam the device, so I/O instructions are privileged.
   - (c) **Clear the memory** — wiping memory could destroy the OS or other processes' data, so it must be privileged.
   - (d) None of these — wrong, because (a) does not need to be privileged.

   **Remember for the exam:**

   | Privileged (kernel mode only) | Non-privileged (user mode allowed) |
   |---|---|
   | Set the timer / clock | Read the clock |
   | Turn interrupts on/off | Generate a trap (system call) |
   | Direct I/O access | Normal arithmetic and logic |
   | Clear / manage memory, load base-limit registers | Read the processor status |
   | Switch from user mode to kernel mode | Fetch an instruction |
   | Context switch, change page tables | Move or compare data in registers |

   - The **mode bit** in hardware tells the current mode: 0 = kernel, 1 = user (Silberschatz convention).
   - Going from user to kernel mode happens only through a **trap, interrupt or system call**.

   </blockquote>
   </details>

20. **Which of the following applications are well suited for batch processing?** *[nipu bhai mcq 553]*  
   1. Process control
   2. Video game control
   3. Preparing pay bills of employees
   4. Preparing mailing addresses

   (a) 2 and 3 only  
   (b) 3 and 4 only  
   (c) 1, 2 and 4 only  
   (d) All of the above

   answer: b — 3 and 4 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3 and 4 only.** Preparing pay bills and mailing addresses are large, repeated jobs with no need for an instant reply — perfect for batch processing.

   **Batch processing** means collecting many similar records or jobs and processing them together later, without any user interacting while they run. It suits work that is high-volume, repetitive and not urgent.

   - **Statement 1 — Process control**: a factory machine needs an immediate reaction → **real-time**, not batch.
   - **Statement 2 — Video game control**: the player expects instant response to every key press → **interactive / real-time**, not batch.
   - **Statement 3 — Pay bills of employees**: all salaries are calculated together once a month → **batch**.
   - **Statement 4 — Mailing addresses**: thousands of address labels are printed in one run → **batch**.

   **Why the other options are wrong:**
   - (a) 2 and 3 — video game control is interactive.
   - (c) 1, 2 and 4 — process control and games need real-time response.
   - (d) All — includes the two real-time items.

   **Remember for the exam:**
   - Typical batch jobs: payroll, utility/electricity billing, bank statements, end-of-day transaction processing, exam result processing, mailing labels.
   - Batch system features: no user interaction, jobs grouped by an operator, long **turnaround time**, CPU idle during I/O.
   - Real-time jobs: process control, aircraft control, missile systems, robotics.
   - Interactive / time-sharing jobs: games, text editing, online reservation.

   </blockquote>
   </details>

21. **A system with multiple CPU's is called** *[nipu bhai mcq 553]*  
   (a) Time sharing system  
   (b) Desktop system  
   (c) Client-server system  
   (d) Parallel system

   answer: d — Parallel system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Parallel system.** A computer with two or more CPUs that work together is called a parallel system (also a multiprocessor or tightly coupled system).

   In a **parallel system**, several CPUs sit in the same machine and share the same main memory, clock and devices. Because more than one CPU is available, several tasks — or several parts of one task — can run at exactly the same moment. This gives three gains: **more throughput** (more work per second), **economy of scale** (CPUs share memory, power and disks), and **higher reliability** (if one CPU fails, the others keep going).

   **Why the other options are wrong:**
   - (a) A **time sharing system** shares one CPU among many interactive users by giving each a small time slice; it says nothing about having many CPUs.
   - (b) A **desktop system** is a single-user personal computer; it may have one CPU.
   - (c) A **client-server system** is about how computers on a network divide work (clients ask, servers answer), not about CPUs inside one machine.

   **Remember for the exam:**

   | System | CPUs | Memory | Coupling |
   |---|---|---|---|
   | Parallel / multiprocessor | Many, in one machine | Shared | Tightly coupled |
   | Distributed | Many, in separate machines | Each has its own | Loosely coupled |
   | Clustered | Many machines linked closely, shared storage | Separate | Loosely coupled |

   - Multiprocessor types: **symmetric (SMP)** — all CPUs equal; **asymmetric** — one master CPU controls the others.
   - **Graceful degradation**: the system keeps working (slower) when a part fails; **fault tolerant** systems keep working with no slowdown.

   </blockquote>
   </details>

22. **Which of the following features will characterize an OS as multi programmed OS?** *[nipu bhai mcq 580]*  
   1. More than one program may be loaded into main memory at the same time.
   2. If a program waits for certain event, another program is immediately scheduled.
   3. If the execution of a program terminates, another program is immediately scheduled.

   (a) Only  
   (b) (1) and (2) only  
   (c) (1) and (3) only  
   (d) (1), (2) and (3) only

   answer: b — (1) and (2) only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (1) and (2) only.** Several programs in memory plus switching to another program when one waits are what make an OS multiprogrammed. Feature (3) does not.

   **Multiprogramming** means keeping more than one program in main memory so the CPU always has work to do. Check each feature:

   - **Feature 1 — more than one program loaded in memory at the same time**: this is the basic, defining feature. Without it there is nothing to switch to.
   - **Feature 2 — when a program waits for an event (such as I/O), another program is scheduled at once**: this is what actually keeps the CPU busy and raises CPU utilization. A single-program system cannot do it, so it marks multiprogramming.
   - **Feature 3 — when a program finishes, another program is scheduled at once**: every OS does this, even a simple one-job-at-a-time **batch** system that loads the next job after the current one ends. Because uniprogrammed systems do it too, it does not *characterise* multiprogramming.

   This is GATE CS 2002 Question 2.21, and the accepted answer is "1 and 2".

   **Why the other options are wrong:**
   - (a) "(1) only" — keeping programs in memory is needed, but if the CPU still waits idle during I/O, you lose the purpose of multiprogramming.
   - (c) (1) and (3) — feature 3 is common to all systems and misses feature 2.
   - (d) (1), (2) and (3) — includes feature 3, which is not a distinguishing feature.

   **Remember for the exam:**
   - Multiprogramming goal: **maximise CPU utilization**.
   - Time-sharing (multitasking) goal: **minimise response time** using time slices.
   - **Degree of multiprogramming** = number of processes in memory; controlled by the **long-term (job) scheduler**.
   - Too high a degree of multiprogramming with virtual memory → **thrashing**.

   </blockquote>
   </details>

23. **Which of the following is a feature of a distributed system?** *[nipu bhai mcq 588]*  
   (a) Single control of all resources  
   (b) Processes share memory space  
   (c) Multiple independent systems coordinate together  
   (d) All of the above

   answer: c — Multiple independent systems coordinate together  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Multiple independent systems coordinate together.** A distributed system is a group of separate computers that work together over a network and look like one system to the user.

   In a **distributed system**, each computer (called a *node* or *site*) has its **own CPU, own memory and own clock**. The nodes are connected by a network and cooperate by **sending messages** to each other. Users can use files, printers and processing power on other machines as if they were local. Because there are many independent machines, the system has no single point of control and can keep working if one node fails.

   **Why the other options are wrong:**
   - (a) Single control of all resources — a distributed system has *decentralised* control; one central controller describes a centralised system.
   - (b) Processes share memory space — nodes do **not** share memory; they communicate by message passing. Shared memory describes a tightly coupled multiprocessor.
   - (d) All of the above — wrong, because (a) and (b) are false.

   **Remember for the exam:**
   - Distributed = **loosely coupled** (separate memory, message passing); multiprocessor/parallel = **tightly coupled** (shared memory).
   - Advantages: resource sharing, faster computation (load sharing), **reliability** (one node fails, others continue), **scalability**, communication.
   - Disadvantages: network dependency, security risks, complex software, hard to debug.
   - Examples of distributed OS: LOCUS, Amoeba, MICROS; examples of distributed systems: the Internet, cloud services, Google search cluster.
   - **Network OS** (e.g. Windows Server) — users know which machine they are using; **distributed OS** — the machines appear as one.

   </blockquote>
   </details>

24. **An operating system's primary function includes which of the following?** *[nipu bhai mcq 584]*  
   (a) Providing user interface  
   (b) Managing hardware resources  
   (c) Keeps track of each byte in main memory (RAM)  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Giving a user interface, managing hardware, and tracking every byte of main memory are all functions of an operating system.

   The OS is the manager of the whole computer. Its main functions are:

   - **User interface** — it gives a CLI (command line) or GUI (windows, icons, mouse) so people can use the computer. → option (a)
   - **Hardware / resource management** — it controls the CPU, memory, disks and I/O devices through device drivers and shares them fairly among programs. → option (b)
   - **Memory management** — it keeps track of which part of RAM is used by which process and which part is free, down to each byte, and allocates/frees memory as needed. → option (c)

   Since all three are real OS functions, "All of the above" is correct.

   **Why the single options are incomplete:**
   - (a), (b) and (c) are each correct, but choosing one alone leaves out the other two true functions.

   **Remember for the exam:**

   | OS function | What it does |
   |---|---|
   | Process management | Create, schedule, terminate processes; synchronization; IPC |
   | Memory management | Track and allocate RAM; paging, virtual memory |
   | File management | Create, delete, organise files and directories; permissions |
   | Device (I/O) management | Control devices through drivers; buffering, spooling |
   | Security and protection | Passwords, access control, memory protection |
   | User interface | CLI or GUI |
   | Error detection | Detect and handle hardware/software errors |
   | Accounting | Record resource usage per user |

   </blockquote>
   </details>

25. **Which of the following is an example of a SPOOLED device?** *[nipu bhai mcq 545]*  
   (a) The terminal used to enter the input data for a program being executed.  
   (b) The secondary memory device in a virtual memory system.  
   (c) A line printer used to print the output of a no. of Jobs.  
   (d) One tries to divide a number by 0

   answer: c — A line printer used to print the output of a no. of Jobs.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A line printer used to print the output of a number of jobs.** A shared printer is the classic example of a spooled device.

   **SPOOL** stands for **Simultaneous Peripheral Operations On-Line**. A slow device like a printer can serve only one job at a time, but many programs may want to print at once. So the OS writes each job's output first to a **spool** — a queue area on the disk. The programs finish quickly and carry on with other work. A separate process then sends the spooled jobs to the printer one by one, usually in **FIFO** (first in, first out) order. This lets the CPU work on one job while the printer is busy with another job's output.

   ![Spooling uses a spool area on secondary storage between CPU and I/O devices, compared with buffering in RAM](images/operating-system-spooling-vs-buffering.png)
   *Figure: Spooling vs buffering. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A terminal used for typing input is an interactive device; the user works with it directly, so it is not spooled.
   - (b) The secondary memory in a virtual memory system is the **swap/backing store** for pages, not a spooled device.
   - (d) Dividing a number by zero is an **error / trap**, not a device at all.

   **Remember for the exam:**

   | Point | Spooling | Buffering |
   |---|---|---|
   | Overlaps | I/O of one job with execution of **another** job | I/O of a job with execution of the **same** job |
   | Storage used | Disk (large) | Small area of RAM |
   | Typical example | Printer queue, batch job input | Video streaming, keyboard buffer |

   - A spooled device is a **dedicated device made to look shared** (a virtual device).
   - Spooling was first used with card readers and line printers in batch systems.

   </blockquote>
   </details>

26. **What is an operating system?** *[nipu bhai mcq 542]*  
   (a) interface between the hardware and application programs  
   (b) collection of programs that manages hardware resources  
   (c) system service provider to the application programs  
   (d) all of the mentioned

   answer: d — all of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the mentioned.** An operating system is an interface between hardware and programs, a set of programs that manages hardware, and a provider of services to applications — all at once.

   An **operating system (OS)** can be described in three ways, and each one is true:

   - **Interface** — it sits between the hardware and the application programs, so programs do not need to know the details of each device. → option (a)
   - **Resource manager** — it is a collection of programs that controls and shares the CPU, memory, disks and I/O devices among all programs. → option (b)
   - **Service provider** — it gives programs ready-made services (file handling, I/O, memory allocation, communication) through **system calls**. → option (c)

   **Why the single options are incomplete:**
   - (a), (b) and (c) each describe only one view of the OS; the full definition includes all three.

   **Remember for the exam:**
   - The OS is also called a **control program** (it controls the running of user programs) and a **resource allocator**.
   - Two goals of an OS: **convenience** for the user and **efficient** use of hardware.
   - Components of a computer system: hardware → OS → application programs → users.
   - Popular OS: Windows, Linux, macOS, UNIX (desktop/server); Android, iOS (mobile).
   - The OS is the first software loaded at boot (after the bootstrap program) and the one program always running is the **kernel**.

   </blockquote>
   </details>

27. **How many types of the operating system are there?** *[nipu bhai mcq 542]*  
   (a) 3  
   (b) 8  
   (c) 7  
   (d) 6

   answer: c — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 7.** The commonly quoted list has seven types: Batch, Multitasking (Time-sharing), Multiprocessing, Real-time, Distributed, Network and Mobile OS.

   An *operating system (OS)* is the software that manages the hardware and lets you run programs. OS "types" are not a fixed law of nature; books group them in different ways. The MCQ answer key behind this question counts seven groups, putting multiprogramming and multitasking together. GeeksforGeeks lists multiprogramming as its own heading, which gives eight, and some short notes list only five. In the exam, pick **7** when it is offered, because that is the standard key for this exact question.

   **Why the other options are wrong:**
   - (a) 3 is far too few; even the shortest lists name five types.
   - (b) 8 appears only when multiprogramming is counted separately; it is not the keyed answer.
   - (d) 6 drops one of the standard groups (usually mobile OS).

   **Remember for the exam:**

   | Type | Key idea | Example |
   |---|---|---|
   | Batch | Jobs grouped and run with no user interaction | IBM OS/360 |
   | Multitasking / Time-sharing | CPU time is sliced between users or tasks | UNIX |
   | Multiprocessing | Two or more CPUs work in parallel | Linux on multicore |
   | Real-time | Must meet strict deadlines | VxWorks, QNX |
   | Distributed | Many computers look like one system | Amoeba, Plan 9 |
   | Network | Server shares files and printers over a LAN | Novell NetWare, Windows Server |
   | Mobile | Runs phones and tablets | Android, iOS |

   </blockquote>
   </details>

28. **Which of the following is the feature of the operating system?** *[nipu bhai mcq 542]*  
   (a) Error detection aids  
   (b) Control over system performance  
   (c) Job Accounting, Coordination between other software and users  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Error detection, control over system performance, job accounting and coordination between software and users are all standard features of an operating system.

   Think of the OS as the manager of the whole computer. Besides running programs, it watches the machine and keeps records:
   - **Error detection aids** — the OS checks for hardware faults, memory errors and illegal instructions, and reports or handles them.
   - **Control over system performance** — it records delays between a request and the response, so the system can be tuned.
   - **Job accounting** — it keeps track of how much CPU time, memory and other resources each user or job uses.
   - **Coordination between software and users** — it links compilers, interpreters, assemblers and other software to the users who need them.

   **Why the other options are wrong:** (a), (b) and (c) are each correct on their own, so choosing only one of them would be incomplete.

   **Remember for the exam — the classic OS functions:**
   - Process management (create, schedule, end processes)
   - Memory management (allocate and free RAM)
   - File management (create, read, delete files and folders)
   - Device / I/O management (drivers, buffering, spooling)
   - Security and protection (passwords, access rights)
   - Job accounting, error detection, performance control
   - User interface (CLI or GUI)

   </blockquote>
   </details>

29. **The software that contains the core components of the operating system is called** *[nipu bhai mcq 543]*  
   (a) Controller  
   (b) Root  
   (c) Kernel  
   (d) None of the above

   answer: c — Kernel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Kernel.** The kernel is the core part of the operating system; it holds the most basic services such as process, memory and device management.

   The kernel is the first part of the OS loaded at boot, and it stays in main memory (RAM) the whole time the computer is on. It runs in *kernel mode* (a privileged CPU mode with full access to hardware). Normal programs run in *user mode* and must ask the kernel for help through *system calls*. The other parts of the OS — the shell, utilities, GUI — are built on top of the kernel.

   **Why the other options are wrong:**
   - (a) Controller is a hardware part that drives a device (for example a disk controller), not the core of the OS.
   - (b) Root is the top folder of a file system, or the admin user in UNIX/Linux.
   - (d) None of the above is wrong because "kernel" is the exact term.

   **Remember for the exam:**

   | Kernel type | Idea | Example |
   |---|---|---|
   | Monolithic | All OS services run inside the kernel; fast | Linux, classic UNIX |
   | Microkernel | Only the bare minimum in kernel; rest in user space; more reliable | Minix 3, Mach, QNX |
   | Hybrid | Mix of both | Windows NT family, macOS (XNU) |
   | Exokernel | Kernel only protects; apps manage hardware directly | MIT Exokernel |

   - The **shell** is the outer layer that takes user commands and passes them to the kernel.

   </blockquote>
   </details>

30. **When a computer is switched on, where is the operating system loaded?** *[nipu bhai mcq 543]*  
   (a) BIOS  
   (b) ROM  
   (c) POST  
   (d) RAM

   answer: d — RAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) RAM.** At start-up the OS is copied from the disk (secondary storage) into RAM (main memory), because the CPU can run only the code that is in main memory.

   When you press the power button, the CPU first runs firmware stored in ROM. This firmware is the *BIOS* (Basic Input/Output System) or its modern form *UEFI*. It runs a self-test, finds a boot device and starts the *bootstrap loader*. The loader reads the OS kernel from the hard disk or SSD and places it in RAM. From then on the OS runs from RAM.

   **Why the other options are wrong:**
   - (a) BIOS is a small firmware program, not a place where the OS is stored or loaded.
   - (b) ROM holds the BIOS and the bootstrap code, but it is read-only and too small for the whole OS.
   - (c) POST (Power-On Self-Test) is a hardware check done by BIOS; it is a step, not a memory.

   **Remember for the exam — boot order:**
   - Power on → BIOS/UEFI starts from ROM
   - POST checks CPU, RAM, keyboard and disks
   - BIOS finds the boot device (boot order) and reads the MBR / boot sector
   - Bootstrap loader loads the kernel from disk into RAM
   - Kernel starts, then the login screen or shell appears
   - **Cold boot** = start from power off; **warm boot** = restart without switching power off (e.g. Ctrl+Alt+Del)

   </blockquote>
   </details>

31. **The Operating System is responsible for** *[nipu bhai mcq 543]*  
   (a) controlling peripheral devices such as monitor, printers, disk drives  
   (b) providing an interface that allows users to choose programs to run/manipulate files  
   (c) manage users' files on disk  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Controlling devices, giving the user an interface to run programs and handle files, and managing files on disk are all jobs of the OS.

   The operating system sits between the user and the hardware. Each option is one of its standard duties:
   - **(a) Device management** — the OS controls the monitor, printer and disk drives through small programs called *device drivers*.
   - **(b) User interface** — the OS gives a command line (CLI) or a graphical interface (GUI) so the user can start programs and work with files.
   - **(c) File management** — the OS keeps track of where every file is stored on the disk, and creates, reads, renames and deletes files and folders.

   **Why choosing one option is wrong:** each of (a), (b) and (c) is true, so picking just one leaves out the others.

   **Remember for the exam:**
   - Main OS jobs: process, memory, file, device (I/O), security, user interface.
   - **Spooling** (Simultaneous Peripheral Operations On-Line) lets the OS queue print jobs on disk so the slow printer does not block the CPU.
   - A **device driver** is the translator between the OS and one particular device.
   - The OS acts as a **resource manager** (shares CPU, memory, devices) and as an **extended machine** (hides hardware details behind simple calls).

   </blockquote>
   </details>

32. **Which of the following operating system does not interact with the computer directly, in fact in this operating system each user prepares his job in an offline device and submits it to the computer?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: a — Batch Operating system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Batch Operating System.** In a batch OS, users never talk to the computer directly; they prepare jobs offline and hand them to an operator, who runs them in groups called *batches*.

   In early computers, a user wrote a program and its data on punched cards or magnetic tape. This is called preparing a job "offline", because it is done away from the computer. The user gave the cards to the computer *operator*. The operator collected jobs with similar needs (for example, all FORTRAN jobs) into one batch and fed the batch to the machine. The OS then ran the jobs one after another with no user input. The output came back later as a printout.

   ![Users give their jobs to an operator, who groups them into Batch 1 and Batch 2 and feeds them one batch at a time to the OS, which produces output](images/operating-system-batch-os-jobs.png)
   *Figure: Batch operating system — jobs are grouped by an operator and run without user interaction. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Multitasking OS lets the user interact with several running programs at once.
   - (c) Time-sharing OS is interactive; many users at terminals get quick responses.
   - (d) Distributed OS joins many computers so they act like one; users interact with it normally.

   **Remember for the exam:**
   - Batch OS: no interaction, long turnaround time, CPU often idle during I/O, hard to debug.
   - Example: IBM OS/360; payroll and bank statement processing.
   - Batch → multiprogramming (keep several jobs in memory) → time-sharing (add interaction with time slices).

   </blockquote>
   </details>

33. **____ Operating system is a technique that enables many people, located at various terminals, to use a particular computer system at the same time?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: c — Time-sharing Operating System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Time-sharing Operating System.** A time-sharing OS lets many users at different terminals use one computer at the same time by giving each user a small slice of CPU time in turn.

   The CPU can run only one instruction stream at a time on one core. A time-sharing OS gives each user, or each task, a short *time slice* (also called a *time quantum*), for example a few milliseconds. When the slice ends, the OS switches to the next user. The switching is so fast that every user feels the computer is working only for them. Time-sharing is the logical extension of multiprogramming: multiprogramming keeps the CPU busy, and time-sharing adds fast response for interactive users.

   ![Browser, Excel and VLC processes all pass through the operating system, which shares one CPU among them](images/operating-system-multitasking-processes-share-cpu.webp)
   *Figure: Multitasking / time-sharing — several processes share one CPU through the OS. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Batch OS has no user interaction and no terminals.
   - (b) Multitasking OS runs many tasks, usually for one user on one machine; the "many users at many terminals" idea is time-sharing.
   - (d) Distributed OS uses many separate computers, not many users on one computer.

   **Remember for the exam:**
   - Time-sharing = multitasking + multiple interactive users.
   - Main goal: **minimum response time** (batch/multiprogramming aim at maximum CPU use).
   - CPU scheduling used: **Round Robin**.
   - Examples: UNIX, Multics.

   </blockquote>
   </details>

34. **Which of the following Operating systems use multiple central processors to serve multiple real-time applications and multiple users?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: d — Distributed Operating System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Distributed Operating System.** A distributed OS uses many separate CPUs (often in different machines) linked by a network to serve many real-time applications and many users, while looking like one single system.

   In a distributed system, each computer (called a *node* or *site*) has its own processor and memory. The nodes talk to each other over a communication network. The distributed OS hides this from the user: files, printers and computing power on any node can be used as if they were local. Because work is spread over many processors, the system is faster, and if one node fails the others keep running. Such systems are called *loosely coupled*, because the processors do not share memory or a clock.

   ![Several nodes, each with CPU, memory and sometimes a disk, connected through a central communication network](images/operating-system-distributed-os.webp)
   *Figure: Architecture of a distributed OS — independent nodes linked by a network. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Batch OS runs jobs one batch at a time on a single machine, with no users interacting.
   - (b) Multitasking OS switches between tasks on one machine.
   - (c) Time-sharing OS shares one computer's CPU among many users; it does not need many processors.

   **Remember for the exam:**
   - Distributed = loosely coupled (own memory per node); Multiprocessor = tightly coupled (shared memory and bus).
   - Advantages: resource sharing, speed-up, reliability, easy expansion.
   - Examples: Amoeba, Plan 9, LOCUS.

   </blockquote>
   </details>

35. **____ is the heart of an operating system?** *[nipu bhai mcq 544]*  
   (a) Software  
   (b) Programs  
   (c) CPU  
   (d) Kernel

   answer: d — Kernel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Kernel.** The kernel is called the heart of the operating system because it controls everything else: CPU time, memory, devices and files.

   The kernel sits in the middle. Above it are applications such as a browser or a word processor. Below it is hardware: the CPU, memory and devices. Applications cannot touch hardware directly. They ask the kernel through *system calls*, and the kernel does the work in *kernel mode* (the privileged mode). The kernel is loaded first at boot and stays in RAM until shutdown.

   ![Applications on top talk to the kernel in the middle, which talks to CPU, memory and devices at the bottom](images/operating-system-kernel-between-apps-and-hardware.webp)
   *Figure: The kernel connects applications with the CPU, memory and devices. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Software is a general word for all programs, including the OS itself.
   - (b) Programs are what the OS runs; they are not its core.
   - (c) CPU is hardware — the "brain" of the computer, not part of the OS.

   **Remember for the exam:**
   - CPU = brain of the **computer**; kernel = heart/core of the **OS**.
   - **Shell** = outer layer that reads user commands and passes them to the kernel (e.g. bash).
   - Kernel jobs: process scheduling, memory management, device drivers, file system, system calls, interrupt handling.
   - Linux is a monolithic kernel; Minix and QNX are microkernels; Windows NT and macOS are hybrid.

   </blockquote>
   </details>

36. **In a multiprogramming environment** *[nipu bhai mcq 545]*  
   (a) The processor executes more than process at a time one  
   (b) The programs are developed by more then one person  
   (c) More than one process resides in the memory  
   (d) A single user can execute many programs at the same time

   answer: c — More than one process resides in the memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) More than one process resides in the memory.** Multiprogramming means the OS keeps several programs in main memory at the same time, so the CPU always has another job to run when the current one waits.

   A program often has to wait for slow input/output (I/O), such as reading a disk. In a single-program system the CPU sits idle during this wait. In multiprogramming, several jobs are loaded into memory together. When the running job waits for I/O, the OS switches the CPU to another job that is ready. So the CPU stays busy. On a single CPU, still only **one** process runs at any instant; the others are waiting in memory.

   ![Main memory divided into partitions holding Job 1, Job 2, Job 3 and the operating system](images/operating-system-multiprogramming-os.webp)
   *Figure: Multiprogramming — several jobs share main memory with the OS. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A single processor cannot execute more than one process at the same instant; that would be multiprocessing.
   - (b) Who wrote the programs has nothing to do with multiprogramming.
   - (d) This describes multitasking from one user's point of view, not the defining feature of multiprogramming.

   **Remember for the exam:**
   - Goal of multiprogramming: **maximize CPU utilization**.
   - **Degree of multiprogramming** = number of processes in memory; controlled by the long-term scheduler.
   - Multitasking/time-sharing = multiprogramming + time slices for quick response.
   - Multiprocessing = more than one CPU, true parallel execution.

   </blockquote>
   </details>

37. **Distributed systems should** *[nipu bhai mcq 553]*  
   (a) Meet prescribed time constraints  
   (b) Aim better resource sharing  
   (c) Aim better system utilization  
   (d) Aim low system overhead

   answer: b — Aim better resource sharing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Aim better resource sharing.** The main reason to build a distributed system is to let users on one computer use the resources — files, printers, data, CPU power — of other computers on the network.

   A *distributed system* is a group of independent computers joined by a network that appears to its users as one computer. Each machine keeps its own CPU and memory. Because the machines are linked, a user at one site can open a file stored at another site, print on a remote printer, or send heavy work to a faster machine. This sharing of resources is the first and most important goal; speed-up and reliability come from it.

   **Why the other options are wrong:**
   - (a) Meeting prescribed time constraints (deadlines) is the goal of a **real-time** system.
   - (c) Better system utilization (keeping the CPU busy) is the classic goal of **multiprogramming**.
   - (d) Low system overhead is not a goal a distributed system can promise; network messages actually add overhead.

   **Remember for the exam — four reasons for distributed systems (Silberschatz):**
   - **Resource sharing** — use remote files, printers and databases.
   - **Computation speed-up** — split a job across many sites.
   - **Reliability** — if one site fails, others keep working.
   - **Communication** — users at different sites exchange data and mail.
   - Distributed = loosely coupled; examples: Amoeba, Plan 9, LOCUS.

   </blockquote>
   </details>

38. **Which of the following is not a function of operating system?** *[nipu bhai mcq 553]*  
   (a) Process management  
   (b) Device management  
   (c) Network management  
   (d) Power management

   answer: c — Network management  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Network management.** In the classic list of OS functions, network management is not included; it is usually done by separate network software and tools, while process, device and power management are standard OS jobs.

   Textbooks list the core functions of an operating system as process management, memory management, file management, device (I/O) management, security and protection. Modern OSs also do **power management** — they put the screen and disk to sleep, slow down the CPU when idle and handle hibernate/sleep modes. *Network management* means monitoring and configuring routers, switches and links across a whole network (for example with SNMP tools). That job belongs to network management software, not to the operating system itself.

   Note: a modern OS does contain networking code (the TCP/IP stack), so some sources treat networking as an OS service. For this MCQ the standard key is network management.

   **Why the other options are wrong:**
   - (a) Process management — creating, scheduling and ending processes — is a core OS function.
   - (b) Device management — controlling I/O devices through drivers — is a core OS function.
   - (d) Power management — sleep, hibernate, CPU frequency control — is handled by the OS (for example through ACPI).

   **Remember for the exam:**
   - Core OS functions: process, memory, file, device, security, user interface.
   - Not OS functions (usual MCQ keys): virus protection (antivirus), network management, compiling programs (compiler), database management (DBMS).

   </blockquote>
   </details>

39. **When more than one processes are running concurrently on a system** *[nipu bhai mcq 553]*  
   (a) Batched system  
   (b) Real-time system  
   (c) Multi programming system  
   (d) Multiprocessing system

   answer: c — Multi programming system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Multi programming system.** When more than one process runs concurrently — that is, several processes are in memory and the CPU switches among them — the system is a multiprogramming system.

   *Concurrent* means "in overlapping time", not "at the exact same instant". In a multiprogramming system, several processes are loaded in main memory. The CPU runs one of them. When that process waits for I/O, the OS gives the CPU to another ready process. Over a period of time all of them make progress, so they are running concurrently, even on a single CPU. This keeps the CPU busy and increases *throughput* (jobs finished per unit time).

   **Why the other options are wrong:**
   - (a) A batched system runs jobs one after another in a batch; early batch systems ran just one job at a time.
   - (b) A real-time system is defined by strict deadlines, not by running many processes together.
   - (d) A multiprocessing system uses two or more CPUs for true **parallel** execution; the question only says "concurrently", which a single CPU can already do.

   **Remember for the exam:**

   | Term | CPUs | Key idea |
   |---|---|---|
   | Multiprogramming | 1 | Many jobs in memory, CPU switches on I/O wait |
   | Multitasking / Time-sharing | 1 | Many tasks share CPU in time slices |
   | Multiprocessing | 2 or more | True parallel execution |
   | Multithreading | 1 or more | Many threads inside one process |

   - Concurrency = dealing with many tasks at once; parallelism = doing many tasks at the same instant.

   </blockquote>
   </details>

40. **Consider the following statements:** *[nipu bhai mcq 554]*  
   S1: The OS is designed to maximize the resource utilization.
   S2: The control program manages the system programs.
   Which of the above statements is/are true?

   (a) S1 is true S2 is false  
   (b) S2 is true and S1 is false  
   (c) Both S1 and S2 are true.  
   (d) Both S1 and S2 are false

   answer: a — S1 is true S2 is false  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) S1 is true, S2 is false.** An OS is designed to make the best use of resources, but a *control program* manages the execution of **user** programs, not the system programs.

   - **S1 is true.** One main goal of an operating system — especially on large shared machines such as mainframes — is to keep the CPU, memory and I/O devices as busy and fairly shared as possible. This is called maximizing *resource utilization*. The OS is often described as a **resource allocator**.
   - **S2 is false.** In Silberschatz's textbook, the OS is also a **control program**: it controls the execution of *user programs* to prevent errors and improper use of the computer, and it controls I/O devices. It does not "manage the system programs". System programs (compilers, editors, shells) are separate utilities that run on top of the OS.

   **Why the other options are wrong:**
   - (b) It reverses the truth: S1 is the true one.
   - (c) S2 is not true, so "both true" fails.
   - (d) S1 is true, so "both false" fails.

   **Remember for the exam — two views of an OS:**
   - **Resource allocator** — decides who gets CPU, memory, files and devices.
   - **Control program** — supervises user programs and I/O devices to stop errors and misuse.
   - Goals: convenience (user view) and efficiency/resource utilization (system view).
   - **System programs** = utilities shipped with the OS (file manager, compiler, shell), not part of the kernel.

   </blockquote>
   </details>

41. **Kernel is** *[nipu bhai mcq 560]*  
   (a) Considered as the critical part of the operating system.  
   (b) The software which monitors the operating system.  
   (c) The set of primitive functions upon which the rest of operating system functions are built up.  
   (d) None of the above

   answer: c — The set of primitive functions upon which the rest of operating system functions are built up.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The set of primitive functions upon which the rest of operating system functions are built up.** The kernel provides the most basic services; every other part of the OS is built on top of them.

   A *primitive* function is a very basic operation that cannot be broken down further, such as creating a process, switching between processes, allocating a block of memory or sending a message. The kernel offers exactly these basic operations. Higher-level OS parts — the file system interface, the shell, utilities and the GUI — call these primitives to do their own work. That is why the kernel is described as the foundation, or the "core", of the OS.

   **Why the other options are wrong:**
   - (a) "Critical part" sounds right, but it is vague; the standard textbook definition is option (c). In this MCQ, (c) is the keyed answer.
   - (b) The kernel does not monitor the OS; it *is* the core of the OS.
   - (d) None of the above fails because (c) is a correct definition.

   **Remember for the exam:**
   - Kernel runs in kernel (supervisor/privileged) mode; user programs run in user mode.
   - User programs reach the kernel through **system calls**.
   - Kernel stays resident in RAM from boot to shutdown.
   - **Microkernel** keeps only the minimum primitives (IPC, basic scheduling, memory) in the kernel; **monolithic** kernel puts all services inside.

   </blockquote>
   </details>

42. **Supervisor call** *[nipu bhai mcq 560]*  
   (a) is a call made by the supervisor of the system.  
   (b) is a call with control functions.  
   (c) are privileged calls that are used to perform resource management functions, which are controlled by the operating system.  
   (d) as a call made by someone working in root directory.

   answer: c — are privileged calls that are used to perform resource management functions, which are controlled by the operating system.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Privileged calls that are used to perform resource management functions, which are controlled by the operating system.** A supervisor call is the way a user program asks the OS (the "supervisor") to do a privileged job for it.

   The CPU has two modes. In *user mode* a program cannot touch hardware or other programs' memory. In *supervisor mode* (also called kernel or privileged mode) the OS can do anything. When a program needs a protected service — open a file, get memory, start I/O — it executes a special instruction. On IBM mainframes this instruction is literally named **SVC (Supervisor Call)**. It switches the CPU into supervisor mode and jumps to the OS code. The OS does the resource management work and then returns to the program in user mode. Today this is usually called a *system call*, *trap* or *software interrupt*.

   **Why the other options are wrong:**
   - (a) "Supervisor" here means the OS supervisor program, not a human supervisor.
   - (b) "A call with control functions" is too vague and does not say it is privileged.
   - (d) The root directory has nothing to do with supervisor calls.

   **Remember for the exam:**
   - Supervisor call = system call = trap = software interrupt.
   - Mode bit: **0 = kernel mode, 1 = user mode** (Silberschatz).
   - Privileged instructions (I/O, set timer, disable interrupts, change mode bit to kernel) run only in kernel mode.
   - Switching from user to kernel mode happens on a system call, an interrupt or an exception.

   </blockquote>
   </details>

43. **By using the specific system call, we can ____________** *[nipu bhai mcq 578]*  
   (a) open the file  
   (b) read the file  
   (c) write into the file  
   (d) all of the mentioned

   answer: d — all of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the mentioned.** Opening, reading and writing a file are each done through system calls — for example `open()`, `read()` and `write()` in UNIX/Linux.

   A *system call* is the doorway a program uses to ask the kernel for a service it cannot do itself. Files live on the disk, and only the OS may control the disk. So when a program wants to use a file, it must go through system calls:

   ```c
   int fd = open("data.txt", O_RDWR);
   char buf[100];
   read(fd, buf, 100);
   write(fd, "hello", 5);
   close(fd);
   ```

   Each line above enters the kernel, which checks permissions, talks to the disk and returns the result.

   **Why the other options are wrong:** (a), (b) and (c) are each correct on their own, so picking just one would be incomplete.

   **Remember for the exam — types of system calls:**

   | Type | Examples (UNIX) |
   |---|---|
   | Process control | `fork()`, `exec()`, `exit()`, `wait()` |
   | File management | `open()`, `read()`, `write()`, `close()` |
   | Device management | `ioctl()`, `read()`, `write()` |
   | Information maintenance | `getpid()`, `alarm()`, `sleep()` |
   | Communication | `pipe()`, `shmget()`, `mmap()` |
   | Protection | `chmod()`, `umask()`, `chown()` |

   - Programs usually call system calls through an **API** (POSIX, Win32) rather than directly.

   </blockquote>
   </details>

44. **In a multiprocessing system, processes:** *[nipu bhai mcq 584]*  
   (a) Are executed one at a time  
   (b) Can share resources efficiently  
   (c) Are executed in parallel  
   (d) Must communicate using inter-process communication (IPC)

   answer: c — Are executed in parallel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Are executed in parallel.** A multiprocessing system has two or more CPUs (or cores), so several processes truly run at the same instant — one on each processor.

   *Multiprocessing* means using more than one processor inside one computer. The processors usually share the same main memory, bus and clock, so the system is called *tightly coupled*. Because each CPU can run its own process, two or more processes really execute together. This is *parallel execution*, unlike a single CPU that only switches quickly between processes.

   **Why the other options are wrong:**
   - (a) "Executed one at a time" describes a single-CPU system, the opposite of multiprocessing.
   - (b) Processes in a multiprocessing system can share resources, but that is not its defining feature; any multiprogramming system can share resources too.
   - (d) Processes do not *have* to use IPC (inter-process communication); they use it only when they need to exchange data.

   **Remember for the exam:**

   | Type | Meaning |
   |---|---|
   | Symmetric multiprocessing (SMP) | Every CPU is equal and runs the OS; most modern systems |
   | Asymmetric multiprocessing (AMP) | One master CPU controls slave CPUs |
   | Tightly coupled | CPUs share memory — multiprocessor system |
   | Loosely coupled | Each CPU has its own memory — distributed system |

   - Advantages: higher throughput, reliability (*graceful degradation* when one CPU fails), economy of scale.

   </blockquote>
   </details>

45. **System with strict deadlines:** *[nipu bhai mcq 585]*  
   (a) Batch  
   (b) Time-sharing  
   (c) Real-time  
   (d) Multiprogramming

   answer: c — Real-time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Real-time.** A real-time operating system must finish each task within a fixed time limit (deadline); a late answer counts as a wrong answer.

   In a *real-time system* the correctness of a result depends not only on the value but also on **when** it is produced. Examples are airbag controllers, pacemakers, missile guidance and industrial robots. If the airbag opens one second late, the result is useless even though it opened. So a real-time OS is built to give a guaranteed, predictable response time.

   **Why the other options are wrong:**
   - (a) Batch systems run jobs with no time guarantee; output may come hours later.
   - (b) Time-sharing systems aim for *fast* response for users, but they do not promise strict deadlines.
   - (d) Multiprogramming aims at high CPU utilization, not at meeting deadlines.

   **Remember for the exam:**

   | Kind | Missing a deadline | Examples |
   |---|---|---|
   | Hard real-time | System failure; never allowed | Airbag, pacemaker, flight control |
   | Soft real-time | Quality drops but system survives | Video streaming, online games, VoIP |
   | Firm real-time | Late result is thrown away, rare misses tolerated | Some multimedia and trading systems |

   - RTOS examples: VxWorks, QNX, RTLinux, FreeRTOS.
   - RTOS scheduling: priority-based preemptive, Rate Monotonic, Earliest Deadline First (EDF).

   </blockquote>
   </details>

46. **Which is true about the operating system kernel?** *[nipu bhai mcq 588]*  
   (a) It runs in user mode  
   (b) It is the central control program of the system  
   (c) It does not interact with hardware  
   (d) It executes only non-essential tasks

   answer: b — It is the central control program of the system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It is the central control program of the system.** The kernel is the core of the OS; it controls processes, memory, devices and files, and it talks directly to the hardware.

   When the computer boots, the kernel is loaded into RAM first and stays there. Every other program depends on it. User programs ask the kernel for services through system calls. The kernel runs in *kernel mode* (privileged mode), where it is allowed to execute special instructions and access all memory and devices.

   **Why the other options are wrong:**
   - (a) The kernel runs in **kernel mode**, not user mode. User mode is for ordinary applications.
   - (c) Talking to hardware is exactly the kernel's job — it drives the CPU, memory and devices through drivers.
   - (d) The kernel does the most **essential** tasks (scheduling, memory, interrupts), not non-essential ones.

   **Remember for the exam:**
   - Kernel = core/heart of the OS; shell = interface between user and kernel.
   - Kernel functions: process management, memory management, device management, file system, interrupt handling, system calls.
   - Kernel types: monolithic (Linux), microkernel (Minix, QNX), hybrid (Windows NT, macOS).
   - A crash in kernel mode can bring down the whole system (e.g. Windows "blue screen", Linux "kernel panic").

   </blockquote>
   </details>

47. **Which of the following is NOT a valid OS resource?** *[nipu bhai mcq 588]*  
   (a) CPU time  
   (b) Printer  
   (c) Network bandwidth  
   (d) Web browser

   answer: d — Web browser  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Web browser.** A web browser is an application program that the OS runs; it is not a resource that the OS manages and shares.

   A *resource* is anything a process needs and that the OS hands out, tracks and takes back. Resources can be hardware (CPU time, memory, disk, printer, network bandwidth) or software objects (files, semaphores, locks). The OS decides which process gets which resource and for how long. A web browser (Chrome, Firefox) is just one more process — it is a *consumer* of resources, asking the OS for CPU time, memory and network bandwidth.

   **Why the other options are wrong:**
   - (a) CPU time is the main resource the OS shares, using CPU scheduling.
   - (b) A printer is an I/O device the OS manages through a driver and a print spooler.
   - (c) Network bandwidth is shared among processes by the OS's networking subsystem.

   **Remember for the exam:**
   - OS as a **resource manager**: CPU, memory, I/O devices, files, network.
   - **Preemptable** resources can be taken back safely (CPU, memory).
   - **Non-preemptable** resources cannot be taken back without harm (printer in use, tape drive) — these cause deadlocks.
   - Applications (browser, MS Word, games) are **application software**; the OS is **system software**.

   </blockquote>
   </details>

48. **The processes of starting or restarting a computer system by loading instructions from a secondary storage device into the completer memory is called** *[nipu bhai mcq 714]*  
   (a) duping  
   (b) booting  
   (c) padding  
   (d) all of them

   answer: b — booting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) booting.** Booting is the process of starting or restarting a computer by loading the operating system from secondary storage (hard disk or SSD) into main memory (RAM).

   When the power comes on, RAM is empty. The CPU starts running a small program stored in ROM — the BIOS or UEFI firmware. It checks the hardware (POST), finds the boot device and runs the *bootstrap loader*. The loader reads the kernel from the disk into RAM and hands control to it. The kernel then starts the system services and the login screen. The word comes from "pulling yourself up by your own bootstraps", because the computer starts itself with a tiny program.

   ![Booting flow: System Startup BIOS, then MBR bootloader, GRUB, kernel init, INIT, and finally run level](images/operating-system-booting-process.png)
   *Figure: Steps of the booting process (Linux example). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) "Duping" is not a computer term for starting a system.
   - (c) Padding means adding extra bits or bytes to fill space (for example in data structures or encryption).
   - (d) "All of them" fails because only booting is correct.

   **Remember for the exam:**
   - **Cold (hard) boot** — start from power off; runs full POST.
   - **Warm (soft) boot** — restart without cutting power (Restart, Ctrl+Alt+Del); skips some checks.
   - **MBR** (Master Boot Record) = first sector of the disk, 512 bytes; holds the first-stage boot loader.
   - Common boot loaders: GRUB (Linux), Windows Boot Manager (bootmgr), NTLDR (older Windows).

   </blockquote>
   </details>

49. **Time sharing provides** *[nipu bhai mcq 554]*  
   (a) Disk management  
   (b) File system management  
   (c) Concurrent execution  
   (d) All of the above

   answer: c — Concurrent execution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Concurrent execution.** Time-sharing lets many users' programs make progress at the same time by switching the CPU among them very quickly; this is concurrent execution.

   In a *time-sharing* system each process gets a short slice of CPU time (a *time quantum*). When the slice ends, the OS saves the process's state (a *context switch*) and gives the CPU to the next process. Since every slice is only a few milliseconds, all users see their programs running "at once". On a single CPU this is an illusion of parallelism, which is exactly what *concurrent execution* means — tasks progress in overlapping time.

   **Why the other options are wrong:**
   - (a) Disk management is a general OS function; it exists in batch systems too and is not what time-sharing adds.
   - (b) File system management is also a general OS function, not a feature of time-sharing.
   - (d) "All of the above" fails because (a) and (b) are not provided *by* time-sharing.

   **Remember for the exam:**
   - Time-sharing = logical extension of multiprogramming, with time slices and user interaction.
   - Goal: **minimize response time** (multiprogramming goal: maximize CPU utilization).
   - Scheduling used: **Round Robin**.
   - Too small a quantum → too many context switches; too large → behaves like FCFS.
   - First well-known time-sharing systems: CTSS and Multics; UNIX followed.

   </blockquote>
   </details>

50. **Which of the following is not a network operating system?** *[nipu bhai mcq 544]*  
   (a) Mac OS X  
   (b) Novell Netware  
   (c) BSD  
   (d) Oracle

   answer: d — Oracle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Oracle.** Oracle is a database management system (DBMS), not an operating system of any kind, so it cannot be a network operating system.

   A *network operating system (NOS)* is an OS made to manage a network: it lets a server share files, printers and applications with client computers, and it handles user accounts and security across the network. Novell NetWare is the classic example; UNIX-like systems such as BSD and Mac OS X also include full networking and server features, so MCQ keys treat them as network-capable OSs.

   **Why the other options are wrong:**
   - (a) Mac OS X is a UNIX-based OS with built-in file sharing and server features (Mac OS X Server), so it can act as a NOS.
   - (b) Novell NetWare is the textbook example of a network operating system.
   - (c) BSD (Berkeley Software Distribution) is a UNIX variant famous for its networking; the TCP/IP sockets API came from BSD.

   **Remember for the exam:**
   - NOS examples: Novell NetWare, Windows Server (Windows NT Server), UNIX, Linux, Mac OS X Server, Artisoft LANtastic.
   - **Peer-to-peer NOS** — every computer is equal (e.g. LANtastic, Windows workgroup).
   - **Client/server NOS** — a central server controls resources (NetWare, Windows Server).
   - NOS vs distributed OS: in a NOS users know the machines are separate; a distributed OS hides that and looks like one computer.
   - Oracle, MySQL, SQL Server = DBMS (application software).

   </blockquote>
   </details>

51. **Which of the following are single-user operating system?** *[nipu bhai mcq 544]*  
   (a) DOS  
   (b) Unix  
   (c) Linux  
   (d) Windows

   answer: a — DOS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) DOS.** MS-DOS is a single-user, single-tasking operating system: one person uses it, and it runs one program at a time.

   A *single-user* OS lets only one user work on the computer at a time and has no system of separate user accounts. MS-DOS (Microsoft Disk Operating System), released in 1981, was a simple command-line OS for the IBM PC. It had no user logins and ran only one program at a time, so it is the standard example of a single-user, single-task OS.

   **Why the other options are wrong:**
   - (b) UNIX was designed from the start as a multi-user, multitasking OS; many users can log in at once from terminals.
   - (c) Linux follows UNIX and is also multi-user and multitasking.
   - (d) Desktop Windows is usually called a single-user **multitasking** OS, and Windows NT/Server versions support many users; in this MCQ the clear single-user answer is DOS.

   **Remember for the exam:**

   | OS | Users | Tasks |
   |---|---|---|
   | MS-DOS | Single | Single |
   | Windows (desktop) | Single (one at a time) | Multi |
   | UNIX / Linux | Multi | Multi |
   | Windows Server | Multi | Multi |

   - MS-DOS is command-line (CLI); command interpreter is `COMMAND.COM`.
   - Palm OS and early Mac OS are also single-user examples.

   </blockquote>
   </details>

52. **Which one of the following is not a real time operating system?** *[nipu bhai mcq 583]*  
   (a) VxWorks  
   (b) Windows CE  
   (c) RTLinux  
   (d) Palm OS

   answer: d — Palm OS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Palm OS.** Palm OS was a general-purpose OS for handheld PDAs (personal digital assistants); it was not built to guarantee deadlines, so it is not a real-time OS.

   A *real-time operating system (RTOS)* promises that tasks will finish within fixed time limits. It uses priority-based preemptive scheduling and has small, predictable delays. Palm OS ran address books, calendars and notes on Palm handhelds. It was simple and single-threaded for applications and gave no timing guarantees.

   **Why the other options are wrong:**
   - (a) VxWorks, from Wind River, is one of the most widely used RTOSs; it runs in Mars rovers, aircraft and network equipment.
   - (b) Windows CE (later Windows Embedded Compact) was designed as a hard real-time OS for embedded devices, with deterministic interrupt handling.
   - (c) RTLinux is a hard real-time extension of Linux that runs Linux itself as a low-priority task under a small real-time kernel.

   **Remember for the exam:**
   - Well-known RTOSs: VxWorks, QNX, RTLinux, FreeRTOS, Windows CE, LynxOS, RTX, Symbian (soft).
   - Not RTOS: Palm OS, MS-DOS, desktop Windows, standard Linux (without real-time patches).
   - **Hard RTOS** — missing a deadline is failure; **soft RTOS** — a late result lowers quality but is tolerated.
   - Key RTOS properties: determinism, low interrupt latency, priority-based preemptive scheduling.

   </blockquote>
   </details>

53. **Which of the following is not a type of operating system?** *[nipu bhai mcq 584]*  
   (a) Batch Operating System  
   (b) Real-time Operating System  
   (c) Sequential Operating System  
   (d) Distributed Operating System

   answer: c — Sequential Operating System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Sequential Operating System.** There is no recognised category called "Sequential Operating System"; batch, real-time and distributed are all standard OS types.

   Textbooks group operating systems by how they run jobs and serve users. Batch, multiprogramming, time-sharing, multiprocessing, real-time, distributed, network and mobile OSs are the usual names. Every program runs its own instructions sequentially, but "sequential OS" is not a type name in any standard source — it is the made-up option in this MCQ.

   **Why the other options are wrong:**
   - (a) Batch OS is a real type: jobs are grouped and run without user interaction.
   - (b) Real-time OS is a real type: it must meet strict deadlines.
   - (d) Distributed OS is a real type: many networked computers act as one system.

   **Remember for the exam:**

   | Type | Key feature | Example |
   |---|---|---|
   | Batch | No interaction, jobs in batches | IBM OS/360 |
   | Time-sharing | CPU time slices, many users | UNIX |
   | Real-time | Strict deadlines | VxWorks, QNX, RTLinux |
   | Distributed | Many computers look like one | Amoeba, Plan 9 |
   | Network | Server shares files and printers | Novell NetWare, Windows Server |
   | Single-user single-task | One user, one program | MS-DOS |
   | Multiprocessing | Two or more CPUs | Linux on multicore |
   | Mobile | Phones and tablets | Android, iOS |

   </blockquote>
   </details>

54. **What is a bootstrap program?** *[nipu bhai mcq 544]*  
   (a) It is the first code that is executed when the computer system is started  
   (b) It is the program that helps in restarting the system  
   (c) It is just a simple program like we have other programs in a system  
   (d) None

   answer: a — It is the first code that is executed when the computer system is started  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It is the first code that is executed when the computer system is started.** The bootstrap program is the small start-up program that runs at power-on, sets up the hardware and loads the OS kernel into memory.

   When a computer is switched on, main memory (RAM) is empty, so the CPU cannot run the OS yet. It begins at a fixed address in non-volatile memory (ROM, EEPROM or flash, also called *firmware*). The code at that address is the *bootstrap program*. It initializes the CPU registers, device controllers and memory, then finds the OS kernel on the disk, loads it into RAM and jumps to it. After that, the kernel takes over.

   **Why the other options are wrong:**
   - (b) It runs at every start, not only for restarts, and "helping restart" does not describe its job of loading the OS.
   - (c) It is not an ordinary program; it lives in firmware and runs before any OS exists.
   - (d) None fails because (a) is the correct definition.

   **Remember for the exam:**
   - Bootstrap program is stored in **ROM / EEPROM (firmware)**, not in RAM or on disk.
   - It is also called the **bootstrap loader** or **boot loader**.
   - Two-stage booting: a tiny loader in ROM reads a larger boot program from the disk's **boot block / MBR**, which then loads the kernel.
   - Examples of later-stage boot loaders: GRUB (Linux), Windows Boot Manager.

   </blockquote>
   </details>

55. **Bootstrap loader is always stored in** *[nipu bhai mcq 573]*  
   (a) Cache  
   (b) ROM  
   (c) RAM  
   (d) Disk

   answer: b — ROM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ROM.** The bootstrap loader is kept in ROM (read-only, non-volatile memory) so that it is always there when the power comes on.

   RAM is *volatile*: it loses everything when the power is switched off. At power-on, RAM is empty, so the first program the CPU runs cannot be stored there. ROM keeps its contents without power, so the bootstrap loader is placed in ROM (in modern PCs, in flash/EEPROM firmware together with BIOS or UEFI). The CPU jumps to the ROM address at start-up, runs the loader, and the loader copies the OS from the disk into RAM.

   **Why the other options are wrong:**
   - (a) Cache is small, fast, volatile memory near the CPU; it is empty at power-on.
   - (c) RAM is volatile; the loader *puts* the OS into RAM but cannot live there itself.
   - (d) The disk holds the OS and the second-stage boot loader (in the MBR/boot block), but the first loader the CPU runs must be in ROM, because the CPU cannot read a disk without a program to do it.

   **Remember for the exam:**
   - ROM types: PROM (write once), EPROM (erase with UV light), EEPROM (erase electrically), Flash (block-wise EEPROM).
   - BIOS and bootstrap code are called **firmware** — software stored in ROM.
   - Boot order: ROM bootstrap → POST → boot sector/MBR → kernel loaded into RAM.

   </blockquote>
   </details>

## Deadlock (35)

1. **Which of the following is NOT a necessary condition for deadlock?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Hold and wait  
   (b) Mutual exclusion  
   (c) Circular wait  
   (d) Preemption

   answer: d — Preemption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Preemption.** The four necessary conditions for deadlock are mutual exclusion, hold and wait, **no** preemption and circular wait; "preemption" itself is the opposite of a deadlock condition.

   A *deadlock* is a situation where a set of processes wait forever, because each one holds a resource that another one needs. Coffman (1971) showed that a deadlock can happen only if all four conditions hold together:
   - **Mutual exclusion** — at least one resource can be used by only one process at a time.
   - **Hold and wait** — a process holds one resource while waiting for another.
   - **No preemption** — a resource cannot be taken away by force; the holder must release it.
   - **Circular wait** — a closed chain of processes, each waiting for a resource held by the next.

   If resources **can** be preempted (taken away), the OS can break the wait, so preemption actually helps prevent deadlock.

   ![Processes P1 to P4 and resources R1 to R4 linked in a closed cycle, each process waiting for a resource held by the next](images/operating-system-deadlock-circular-wait.png)
   *Figure: Circular wait — P1 waits for P2, P2 for P3, P3 for P4 and P4 for P1. Source: GeeksforGeeks.*

   **Why the other options are wrong:** (a) hold and wait, (b) mutual exclusion and (c) circular wait are all true necessary conditions.

   **Remember for the exam:**
   - Break any one condition → deadlock **prevention**.
   - **Avoidance**: Banker's algorithm (Dijkstra), keeps the system in a safe state.
   - **Detection**: wait-for graph cycle (single instance resources).
   - **Ignore** it: Ostrich algorithm (used by UNIX and Windows).

   </blockquote>
   </details>

2. **Which of the following is NOT one of the four necessary conditions for a deadlock?** *[nipu bhai mcq clouditorg exam]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Preemption  
   (d) Circular wait

   answer: c — Preemption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Preemption.** The four necessary conditions are mutual exclusion, hold and wait, **no** preemption and circular wait. "Preemption" is the opposite of a deadlock condition.

   A *deadlock* is a state where a set of processes are all blocked, and each one is waiting for a resource that another one in the set is holding. Deadlock can happen only when all four Coffman conditions are true at the same time. *Preemption* means the operating system (OS) can forcibly take a resource away from a process. If the OS can do that, it can break the waiting chain, so preemption actually helps to remove deadlock.

   ![Process P1 holds R1 and waits for R2 while Process P2 holds R2 and waits for R1, so both wait forever](images/operating-system-deadlock-two-processes.webp)
   *Figure: Two processes in a deadlock. Source: GeeksforGeeks.*

   - **(a) Mutual exclusion** – a real condition: a resource can be used by only one process at a time.
   - **(b) Hold and wait** – a real condition: a process holds one resource while waiting for another.
   - **(d) Circular wait** – a real condition: processes wait for each other in a closed chain.

   **Remember for the exam**

   | Condition | Meaning | How prevention breaks it |
   |---|---|---|
   | Mutual exclusion | Resource is non-sharable | Make it sharable (often impossible, e.g. printer) |
   | Hold and wait | Hold some, wait for more | Request all resources at the start, or release all before a new request |
   | No preemption | Resource cannot be taken away | Allow the OS to preempt resources |
   | Circular wait | Closed chain of waiting | Number resources; request only in increasing order |

   - All four must hold together; break any one and deadlock cannot happen.
   - These are also called the **Coffman conditions** (1971).

   </blockquote>
   </details>

3. **Banker's algorithm is used for:** *[nipu bhai mcq clouditorg exam]*  
   (a) Deadlock avoidance  
   (b) Page replacement  
   (c) Disk scheduling  
   (d) CPU scheduling

   answer: a — Deadlock avoidance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Deadlock avoidance.** The Banker's algorithm grants a resource request only if the system stays in a *safe state* after the grant.

   The Banker's algorithm was designed by Edsger Dijkstra. It works like a careful bank manager who never lends money if, afterwards, the bank could fail to serve all its customers. Each process first declares the maximum number of resources it may need. On every request, the OS pretends to grant it and runs a *safety algorithm*. If a *safe sequence* still exists (an order in which every process can finish), the request is granted. Otherwise the process must wait. Because the system never enters an unsafe state, deadlock is *avoided*.

   - **(b) Page replacement** – handled by FIFO, LRU, Optimal and similar algorithms, not Banker's.
   - **(c) Disk scheduling** – handled by FCFS, SSTF, SCAN, C-SCAN, LOOK.
   - **(d) CPU scheduling** – handled by FCFS, SJF, Round Robin, Priority.

   **Remember for the exam**

   - Banker's data structures: **Available**, **Max**, **Allocation**, **Need**, where Need = Max − Allocation.
   - It has two parts: the *safety algorithm* and the *resource-request algorithm*.
   - It works with multiple instances of each resource type.
   - Drawbacks: maximum need must be known in advance, and the number of processes and resources must be fixed.
   - Avoidance = decide at run time using safe states; Prevention = remove one of the four conditions by design.

   </blockquote>
   </details>

4. **Requiring every process to request resources in a fixed, increasing order of resource types prevents which deadlock condition?** *[nipu bhai mcq clouditorg exam]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

   answer: d — Circular wait  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Circular wait.** If every process must request resource types in one fixed increasing order, a closed loop of waiting processes can never form.

   *Circular wait* means there is a chain P1 → P2 → ... → Pn → P1, where each process waits for a resource held by the next one. To prevent it, the OS gives every resource type a unique number, for example Tape = 1, Disk = 2, Printer = 3. A process holding resource number 2 may ask only for numbers greater than 2. So arrows in the wait chain always point "upward" in number. A chain that only goes upward can never come back to its start, so the cycle is impossible.

   ![Resource allocation graph where P1, P2, P3 and P4 each hold one resource and wait for the next, forming a cycle](images/operating-system-deadlock-circular-wait.png)
   *Figure: A circular wait among four processes. Source: GeeksforGeeks.*

   - **(a) Mutual exclusion** – ordering does not make a resource sharable.
   - **(b) Hold and wait** – processes can still hold one resource and request another, only in order.
   - **(c) No preemption** – ordering does not let the OS take resources away.

   **Remember for the exam**

   - Resource ordering is the most practical and most commonly used prevention method.
   - "Request all resources at once" or "release all before requesting" breaks **hold and wait**.
   - "Take resources away" breaks **no preemption**.
   - "Spool everything" (e.g. printer spooling) attacks **mutual exclusion**.
   - "Order resources numerically" breaks **circular wait**.

   </blockquote>
   </details>

5. **The resource allocation graph is not applicable to a resource allocation system ________** *[nipu bhai mcq 589]*  
   (a) with multiple instances of each resource type  
   (b) with a single instance of each resource type  
   (c) single & multiple instances of each resource type  
   (d) none of the mentioned

   answer: a — with multiple instances of each resource type  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) with multiple instances of each resource type.** The basic resource allocation graph (RAG) cycle test works only when each resource type has one instance. With multiple instances, a cycle does not prove deadlock.

   A *resource allocation graph* shows processes as circles and resources as boxes. A dot inside a box is one *instance* (copy) of that resource. An arrow from a process to a resource is a *request edge*. An arrow from a resource to a process is an *assignment edge*. With single instances, a cycle in the graph means deadlock for sure. With multiple instances, a cycle may exist while some process can still finish and free its resources. Then the cycle breaks and there is no deadlock. So for multiple instances we need a matrix method such as the Banker's-style detection algorithm.

   ![RAG with two-instance resources R1 and R2 that has a cycle P1-R1-P3-R2-P1 but no deadlock because P2 and P4 can finish](images/operating-system-rag-cycle-no-deadlock.webp)
   *Figure: A cycle with multiple instances but no deadlock. Source: GeeksforGeeks.*

   - **(b) single instance** – this is exactly where the RAG cycle test works.
   - **(c) single & multiple** – wrong, because it does work for single instances.
   - **(d) none of the mentioned** – wrong, (a) is correct.

   **Remember for the exam**

   | Graph situation | Single instance | Multiple instances |
   |---|---|---|
   | No cycle | No deadlock | No deadlock |
   | Cycle present | Deadlock (sufficient) | Deadlock possible (necessary, not sufficient) |

   - A *wait-for graph* (RAG with resource nodes removed) is used for deadlock detection with single instances.
   - A *claim edge* (dashed line) is used in the RAG avoidance algorithm.

   </blockquote>
   </details>

6. **Referring to below system state diagram how many resources are available?** *[nipu bhai mcq 564]*  
   ![Resource allocation graph](images/os-p564-q74-resource-allocation-graph.jpg)
   1. One instance of resource R1.
   2. Two instance of resource R2.

   (a) Only 1  
   (b) Only 2  
   (c) Both 1 and 2  
   (d) Neither 1 nor 2

   answer: b — Only 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer (as per the book key): (b) Only 2.** The figure for this question is missing, so the answer follows the source key: in the given graph, the instances of R2 are counted as free.

   In a *resource allocation graph* (RAG), each box is a resource type and each dot inside it is one *instance* (copy). An arrow from a resource dot to a process is an *assignment edge*: that instance is in use. An arrow from a process to a box is a *request edge*: the process is waiting. To find how many instances are **available**, use this rule:

   `Available instances of a resource = total dots in its box − assignment edges leaving it`

   Request edges do not reduce availability, because a request is only a wish, not an allocation. Statement 1 says one instance of R1 is free; the source key treats R1's single instance as allocated, so statement 1 is false. Statement 2 says R2's two instances are free, which the key accepts.

   - **(a) Only 1** – R1 is counted as allocated in the source graph.
   - **(c) Both 1 and 2** – fails because statement 1 is false.
   - **(d) Neither 1 nor 2** – fails because the key accepts statement 2.

   **Remember for the exam**

   - Circle = process, box = resource type, dot = instance.
   - Process → resource = request edge; resource → process = assignment edge.
   - Available = total instances − allocated instances.
   - Single instance + cycle = deadlock; multiple instances + cycle = maybe deadlock.

   </blockquote>
   </details>

7. **An operating system implements a policy that requires a process to release all resources before making a request for another resource.** *[nipu bhai mcq 566]*  
   (a) Both starvation and deadlock can occur  
   (b) Starvation can occur but deadlock cannot occur  
   (c) Starvation cannot occur but deadlock can occur  
   (d) Neither starvation nor deadlock can occur

   answer: b — Starvation can occur but deadlock cannot occur  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Starvation can occur but deadlock cannot occur.** Releasing everything before a new request breaks the *hold and wait* condition, so deadlock is impossible, but a process may keep losing the resources it needs and starve.

   *Hold and wait* means a process holds at least one resource while waiting for another. Under this policy a process never holds anything while it asks for more, so this condition can never be true. Since all four conditions are needed for deadlock, deadlock cannot happen. However, *starvation* (waiting for an indefinitely long time) is still possible. Suppose a process needs a popular resource together with the ones it just gave up. Each time it releases and asks again, other processes may grab those resources first. It can keep losing the race forever. This is a GATE CS 2008 question, and its official answer is (B).

   - **(a) Both can occur** – deadlock cannot occur because hold and wait is broken.
   - **(c) Starvation cannot occur but deadlock can** – the opposite of the truth.
   - **(d) Neither can occur** – wrong, because starvation is still possible.

   **Remember for the exam**

   - Both hold-and-wait prevention methods (request all at the start, or release all before requesting) can cause **starvation** and **poor resource utilization**.
   - Every deadlocked process is starving, but a starving process is not necessarily deadlocked.
   - **Aging** (slowly raising the priority of a waiting process) is the usual cure for starvation.

   </blockquote>
   </details>

8. **Banker's Algorithm works only if:** *[nipu bhai mcq 563]*  
   (a) Resources are unlimited  
   (b) Maximum resource need is known  
   (c) CPU scheduling is preemptive  
   (d) Paging is used

   answer: b — Maximum resource need is known  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Maximum resource need is known.** The Banker's algorithm can judge whether a state is safe only if each process declares, in advance, the maximum number of each resource it may ever need.

   The algorithm keeps four tables. **Max** holds each process's declared maximum demand. **Allocation** holds what it has now. **Need** = Max − Allocation, which is what it may still ask for. **Available** is what is free. The safety check asks: "Can I find an order in which each process gets its full remaining Need and finishes?" Without the Max values, Need cannot be computed, so the check is impossible. That is why prior knowledge of maximum need is the key requirement.

   - **(a) Resources are unlimited** – if resources were unlimited, there would be no deadlock to avoid. The algorithm assumes a fixed, limited number.
   - **(c) CPU scheduling is preemptive** – the algorithm does not depend on the CPU scheduling type.
   - **(d) Paging is used** – paging is a memory technique and has nothing to do with Banker's.

   **Remember for the exam**

   - Banker's needs: a fixed number of processes, a fixed number of resources, and known maximum claims.
   - A process must return all its resources in finite time.
   - Time complexity of the safety algorithm is about $O(m \times n^2)$ for m resource types and n processes.
   - It is an **avoidance** method, proposed by **Dijkstra**.

   </blockquote>
   </details>

9. **Banker's Algorithm is used for:** *[nipu bhai mcq 563]*  
   (a) Deadlock prevention  
   (b) Deadlock detection  
   (c) Deadlock avoidance  
   (d) Deadlock recovery

   answer: c — Deadlock avoidance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Deadlock avoidance.** Before granting any request, the Banker's algorithm checks whether the system would still be in a safe state, and makes the process wait if not.

   *Deadlock avoidance* means the OS looks ahead at run time and refuses any allocation that could lead to deadlock. The Banker's algorithm does exactly this. It tentatively grants the request, then runs the *safety algorithm* to look for a *safe sequence*. If one exists, the grant stays. If not, the grant is rolled back. So the system never even enters an unsafe state.

   - **(a) Deadlock prevention** – prevention removes one of the four conditions by design (e.g. resource ordering). Banker's does not remove any condition.
   - **(b) Deadlock detection** – detection lets deadlock happen and finds it later. A Banker's-like matrix algorithm is used for detection, but the Banker's algorithm itself is for avoidance.
   - **(d) Deadlock recovery** – recovery kills processes or preempts resources after deadlock has happened.

   **Remember for the exam**

   | Strategy | When it acts | Example |
   |---|---|---|
   | Prevention | Before, by design | Resource ordering, request-all-at-once |
   | Avoidance | At each request | Banker's algorithm, RAG with claim edges |
   | Detection & recovery | After deadlock | Wait-for graph, kill process, preempt |
   | Ignorance | Never | Ostrich algorithm (UNIX, Windows) |

   </blockquote>
   </details>

10. **Which condition indicates a safe state?** *[nipu bhai mcq 563]*  
   (a) All resources are free  
   (b) Deadlock exists  
   (c) Safe sequence exists  
   (d) Starvation occurs

   answer: c — Safe sequence exists  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Safe sequence exists.** A system is in a *safe state* when there is at least one order of processes in which each one can get all it still needs, finish, and release its resources.

   A *safe sequence* is an order like <P2, P1, P3>. P2's remaining need must fit in the currently free resources. When P2 finishes, it returns its resources, so P1's need must then fit, and so on until every process finishes. If such an order exists, the state is safe, and the OS can always avoid deadlock by following it. Note that a state can be safe even if few resources are free, as long as some process can finish first.

   - **(a) All resources are free** – that is one safe case, but not the definition. Many safe states have most resources allocated.
   - **(b) Deadlock exists** – a deadlocked state is always unsafe.
   - **(d) Starvation occurs** – starvation is about indefinite waiting and does not define safety.

   **Remember for the exam**

   - Safe state → no deadlock is possible if the OS follows the safe sequence.
   - Unsafe state → deadlock *may* occur, but not necessarily.
   - Deadlocked states are a subset of unsafe states.
   - There can be more than one safe sequence for the same state.
   - The Banker's *safety algorithm* finds a safe sequence.

   </blockquote>
   </details>

11. **Necessary conditions for deadlock are** *[nipu bhai mcq 564]*  
   (a) Non-preemption and circular wait  
   (b) Mutual exclusion and partial allocation  
   (c) Both (a) and (b)  
   (d) None of the above

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** The four necessary conditions are mutual exclusion, hold and wait (also called *partial allocation*), no preemption (non-preemption) and circular wait. Option (a) names two of them and option (b) names the other two.

   Some textbooks use different names for the same conditions. *Partial allocation* means a process has been given only part of what it needs and is waiting for the rest while holding that part. This is just another name for *hold and wait*. *Non-preemption* is the same as *no preemption*: a resource cannot be taken away from a process; it must be released voluntarily. So (a) + (b) together give the full list of four conditions, and all four must hold at the same time for deadlock.

   - **(a) alone** – lists only two of the four conditions.
   - **(b) alone** – lists only the other two.
   - **(d) None of the above** – wrong, because (c) is correct.

   **Remember for the exam**

   | Standard name | Other names used in MCQs |
   |---|---|
   | Mutual exclusion | Exclusive control, non-sharable resource |
   | Hold and wait | Partial allocation, wait-for condition |
   | No preemption | Non-preemption |
   | Circular wait | Circular chain, cycle |

   - All four are **necessary**; together they are **sufficient** only when each resource has a single instance.

   </blockquote>
   </details>

12. **Which of the following statements is not true?** *[nipu bhai mcq 564]*  
   (a) Deadlock can never occur if resources canbe shared by competing processes.  
   (b) Deadlock can never occur if resources must be requested in the same order by processes.  
   (c) The Banker's algorithm for avoiding deadlock requires knowing resource requirements in advance  
   (d) If the resource allocation graph depicts a cycle then deadlock has certainly occured.

   answer: d — If the resource allocation graph depicts a cycle then deadlock has certainly occured.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) If the resource allocation graph depicts a cycle then deadlock has certainly occurred.** This statement is false, because when a resource type has several instances, a cycle may exist without any deadlock.

   In a *resource allocation graph* (RAG), a cycle is always *necessary* for deadlock. It is also *sufficient* only when every resource type has exactly one instance. If a resource has two or more instances, a process outside the cycle may finish and release an instance. The waiting process inside the cycle then gets it, and the cycle disappears. So "a cycle means deadlock for certain" is not true in general.

   ![RAG with a cycle through P1, R1, P3 and R2, where P2 and P4 can finish and free instances, so no deadlock](images/operating-system-rag-cycle-no-deadlock.webp)
   *Figure: A cycle with multi-instance resources but no deadlock. Source: GeeksforGeeks.*

   The other three statements are true:
   - **(a)** If resources can be shared, *mutual exclusion* fails, so deadlock cannot occur.
   - **(b)** If all processes request resources in the same fixed order, *circular wait* cannot form, so deadlock cannot occur.
   - **(c)** The Banker's algorithm needs each process's maximum resource need in advance.

   **Remember for the exam**

   - No cycle → no deadlock (always).
   - Cycle + single instance per resource → deadlock.
   - Cycle + multiple instances → deadlock possible, check with the detection algorithm.
   - Breaking any one of the four conditions is enough to prevent deadlock.

   </blockquote>
   </details>

13. **A process must be holding at least one resource and waiting to acquire additional resources that are currently being held by other processes. This condition for deadlock is known as ________.** *[nipu bhai mcq 564]*  
   (a) Mutual Exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

   answer: b — Hold and wait  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Hold and wait.** A process that holds at least one resource while waiting for more resources held by others is in the *hold and wait* condition.

   This is one of the four necessary conditions of deadlock. The process is not willing to give up what it already has, yet it cannot continue until it gets more. If other processes behave the same way, they can end up waiting for each other forever.

   ![Process P1 holds resource R1 and at the same time waits for resource R2](images/operating-system-hold-and-wait.webp)
   *Figure: Hold and wait condition. Source: GeeksforGeeks.*

   - **(a) Mutual Exclusion** – means a resource can be used by only one process at a time.
   - **(c) No preemption** – means a resource cannot be taken away; the holder must release it.
   - **(d) Circular wait** – means a closed chain of processes, each waiting for the next.

   **Remember for the exam**

   - Hold and wait is also called **partial allocation**.
   - To prevent it: (i) a process requests all its resources before it starts, or (ii) a process may request only when it holds nothing.
   - Both methods cause **low resource utilization** and possible **starvation**.

   </blockquote>
   </details>

14. **Which of the following resources can cause deadlock?** *[nipu bhai mcq 564]*  
   (a) files  
   (b) printers  
   (c) shared programs  
   (d) all of the above

   answer: b — printers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) printers.** A printer is a *non-sharable* resource: only one process can use it at a time, so processes may hold it and wait for each other, which can lead to deadlock.

   Deadlock needs *mutual exclusion*: the resource must be usable by only one process at a time. A printer is the classic example because two jobs cannot print on the same page at the same time. Read-only files and shared (reentrant) programs can be used by many processes at once, so nobody has to wait for them, and they cannot cause deadlock. This MCQ comes from a standard question whose option (a) is "read-only files". The book prints only "files"; a file opened for exclusive writing could in theory be locked, but the expected answer is still printers.

   - **(a) files** – read-only files are sharable, so they do not cause deadlock.
   - **(c) shared programs** – reentrant code is sharable among processes.
   - **(d) all of the above** – wrong, because (a) and (c) are sharable.

   **Remember for the exam**

   | Sharable (no deadlock) | Non-sharable (can deadlock) |
   |---|---|
   | Read-only files | Printers |
   | Reentrant / shared code | Tape drives |
   | | Files opened for writing, locks, semaphores |

   - **Spooling** a printer makes it act sharable, which attacks mutual exclusion.

   </blockquote>
   </details>

15. **Minimum number of processes required for deadlock is** *[nipu bhai mcq 565]*  
   (a) 0  
   (b) 1  
   (c) 2  
   (d) None of these

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** Deadlock needs a *circular wait*: at least two processes, each holding a resource the other needs.

   The smallest deadlock looks like this: P1 holds R1 and waits for R2, while P2 holds R2 and waits for R1. Neither can move. With only one process there is nobody else to hold the resource it waits for, so the textbook answer is 2. (In real code a single thread can block itself, for example by locking the same non-recursive lock twice, but exam answers treat that as a programming bug, not a classic deadlock.)

   - **(a) 0** – with no process, nothing can wait.
   - **(b) 1** – one process cannot form a cycle of waiting with itself in the standard model.
   - **(d) None of these** – wrong, because 2 is correct.

   **Remember for the exam**

   - Minimum processes for deadlock = **2**; minimum resources for deadlock = **2** (in the single-instance model).
   - Classic resource-count formula: with n processes each needing at most k units of one resource, deadlock is impossible if total units $\ge n(k-1)+1$.
   - Example: 3 processes each needing 2 units → minimum $3(2-1)+1 = 4$ units guarantees no deadlock.

   </blockquote>
   </details>

16. **Dijkstra's banking algorithm in an operating system performs** *[nipu bhai mcq 565]*  
   (a) Deadlock avoidance  
   (b) Deadlock recovery  
   (c) Mutual exclusion  
   (d) Context switching

   answer: a — Deadlock avoidance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Deadlock avoidance.** Dijkstra's Banker's algorithm allocates resources only if the system will stay in a safe state, so deadlock never gets a chance to form.

   Edsger Dijkstra named it after a banker who lends money only when he is sure he can still satisfy every customer's maximum loan. In the OS, each process declares its maximum need. On each request, the algorithm pretends to grant it and checks whether a *safe sequence* still exists. If yes, it grants; if no, the process waits. This run-time check is called *deadlock avoidance*.

   - **(b) Deadlock recovery** – recovery acts after deadlock by killing processes or preempting resources.
   - **(c) Mutual exclusion** – this is a synchronization property solved by semaphores, mutexes, Peterson's or Dekker's algorithm.
   - **(d) Context switching** – this is saving one process's state and loading another's; unrelated.

   **Remember for the exam**

   - Dijkstra also gave: **semaphores**, the **Dining Philosophers** problem, and the **shortest path** algorithm.
   - Banker's = avoidance; resource ordering = prevention; wait-for graph = detection.
   - Banker's needs prior knowledge of **maximum claims**.

   </blockquote>
   </details>

17. **To avoid deadlock ________.** *[nipu bhai mcq 565]*  
   (a) There must be a fixed number of resources to allocate  
   (b) Resource allocation must be done only once  
   (c) All deadlocked processes must be aborted  
   (d) The inversion technique can be used

   answer: a — There must be a fixed number of resources to allocate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) There must be a fixed number of resources to allocate.** Deadlock avoidance (for example, the Banker's algorithm) can decide whether a state is safe only when the total number of each resource is fixed and known.

   *Deadlock avoidance* means the OS checks every request at run time and grants it only if the system stays in a *safe state*. To compute safety, the OS adds up what is free (Available) and compares it with what each process still needs (Need). If resources could appear or vanish at any moment, these numbers would not be reliable and the check would be meaningless. That is why avoidance assumes a fixed number of resources, a fixed number of processes, and known maximum claims.

   - **(b) Allocation must be done only once** – that is the "request everything at the start" *prevention* idea, not avoidance.
   - **(c) All deadlocked processes must be aborted** – that is *recovery*, which happens after deadlock.
   - **(d) Inversion technique** – this is not a deadlock avoidance method (priority inversion is a scheduling problem).

   **Remember for the exam**

   - Avoidance needs: fixed resources, fixed processes, maximum need known in advance.
   - Avoidance is less restrictive than prevention, so resource utilization is better.
   - Avoidance tools: Banker's algorithm (multiple instances), RAG with *claim edges* (single instance).

   </blockquote>
   </details>

18. **Which of the following approach is used to recover a process from deadlock?** *[nipu bhai mcq 565]*  
   (a) Preempt resources  
   (b) Terminate one or more processes involved in the deadlock  
   (c) Inform the system operator, and allow him/her to take a manual intervention  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Resource preemption, process termination and manual handling by the operator are all accepted ways to recover from deadlock.

   Once a detection algorithm finds a deadlock, the system must break it. There are two automatic ways. *Process termination* kills either all deadlocked processes or one at a time until the cycle breaks. *Resource preemption* takes resources away from some processes and gives them to others; the victim is *rolled back* to a safe point and restarted later. The simplest way is to tell the system operator and let a human decide what to kill or restart.

   - **(a)**, **(b)** and **(c)** are each correct on their own, so choosing just one of them is incomplete.

   **Remember for the exam**

   - Terminating **all** deadlocked processes is quick but wastes a lot of work.
   - Terminating **one at a time** is cheaper in work lost but needs the detection algorithm to run again after each kill.
   - Resource preemption issues: **selecting a victim** (minimum cost), **rollback** (total or partial), and **starvation** (the same process may be chosen every time; fix by counting rollbacks in the cost).
   - Recovery comes after **detection**; it is not prevention or avoidance.

   </blockquote>
   </details>

19. **Suppose we have a system in which processes is in hold and wait condition then which of the following approach prevent the deadlock.** *[nipu bhai mcq 565]*  
   (a) Request all resources initially  
   (b) Spool everything  
   (c) Take resources away  
   (d) Order resources numerically

   answer: a — Request all resources initially  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Request all resources initially.** If a process must get every resource it needs before it starts, it never holds some while waiting for others, so the *hold and wait* condition is broken.

   *Hold and wait* means a process keeps the resources it has and waits for more. There are two standard ways to stop it. First, a process asks for all its resources at the beginning and starts only after getting all of them. Second, a process may request new resources only when it is holding none. Option (a) is the first method.

   - **(b) Spool everything** – spooling makes a device like a printer act sharable; it attacks *mutual exclusion*.
   - **(c) Take resources away** – this attacks *no preemption*.
   - **(d) Order resources numerically** – this attacks *circular wait*.

   **Remember for the exam**

   | Condition attacked | Prevention approach |
   |---|---|
   | Mutual exclusion | Spool everything / make resources sharable |
   | Hold and wait | Request all resources initially |
   | No preemption | Take resources away |
   | Circular wait | Order resources numerically |

   - This four-row table (from Tanenbaum) is asked very often in MCQs.

   </blockquote>
   </details>

20. **An operating system makes use of Banker's algorithm to allocate 12 printers. Printers will be allocated to a process requesting them only if there are enough available printers to allow it to run to completion.** *[nipu bhai mcq 565]*  
   User 1 using 7 printers and will need at most a total of 10 printers.
   User 2 is using 1 printer and will need at most 4 printers. User 3 is using 2 printers and will need at most 4 printers. Each user is currently requesting 1 more printer. Which of the following is true?

   (a) The operating system will grant a printer to User 1 only.  
   (b) The operating system will grant a printer to User 2 only.  
   (c) The operating system will grant a printer to User 3 only.  
   (d) The operating system will not grant any more printers until some are relinquished.

   answer: c — The operating system will grant a printer to User 3 only.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The operating system will grant a printer to User 3 only.** Only User 3's request leaves the system in a safe state.

   **Step 1: Find what is free.** Total = 12. Allocated = 7 + 1 + 2 = 10. Available = 12 − 10 = **2**.

   **Step 2: Find each user's remaining need (Need = Max − Allocated).**

   | User | Allocated | Max | Need |
   |---|---|---|---|
   | User 1 | 7 | 10 | 3 |
   | User 2 | 1 | 4 | 3 |
   | User 3 | 2 | 4 | 2 |

   **Step 3: Test each request of 1 printer.** After any grant, Available becomes 1.

   - Grant to User 1 → User 1 needs 2, User 2 needs 3, User 3 needs 2. With 1 free, nobody can finish → **unsafe**, refused.
   - Grant to User 2 → User 1 needs 3, User 2 needs 2, User 3 needs 2. With 1 free, nobody can finish → **unsafe**, refused.
   - Grant to User 3 → User 3 needs only 1, so it finishes and releases 3 printers → Available = 4. User 1 (needs 3) finishes → Available = 11. User 2 (needs 3) finishes. Safe sequence: User 3 → User 1 → User 2 → **safe**, granted.

   So only User 3 gets a printer.

   - **(a)** and **(b)** lead to unsafe states, as shown.
   - **(d)** is wrong, because User 3's request can be granted safely.

   **Remember for the exam**

   - Need = Max − Allocation; Available = Total − sum of Allocation.
   - A request is granted only if the state after granting is safe.
   - Look for a process whose Need ≤ Available, let it finish, add back its Allocation, repeat.

   </blockquote>
   </details>

21. **A state is safe if the system can allocate resources to each process (up to its maximum) in some order and still avoid deadlock, which of the following is/are true** *[nipu bhai mcq 566]*  
   1. Deadlocked state is unsafe.
   2. Unsafe state may lead to a deadlock situation.
   3. Unsafe state must lead to a deadlock situation.
   4. Deadlock state is a subset of unsafe state.

   (a) 1, 2 and 3  
   (b) 1 and 2 only  
   (c) 1, 3 and 4  
   (d) 1, 2 and 4

   answer: d — 1, 2 and 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1, 2 and 4.** Every deadlocked state is unsafe, an unsafe state *may* lead to deadlock, and deadlocked states form a subset of unsafe states. Statement 3 is false.

   A *safe state* is one where at least one *safe sequence* exists, so the OS can let every process finish. An *unsafe state* has no such guarantee. Whether deadlock actually happens then depends on what the processes request next. For example, a process might release resources early or finish without asking for its full maximum, and deadlock never comes. So unsafe means "deadlock is possible", not "deadlock is certain".

   Think of three nested regions: the whole state space is split into safe and unsafe states, and the deadlocked states sit inside the unsafe region.

   - **Statement 1** – true: a deadlocked state has no safe sequence, so it is unsafe.
   - **Statement 2** – true: an unsafe state may lead to deadlock.
   - **Statement 3** – false: "must" is too strong.
   - **Statement 4** – true: deadlock ⊂ unsafe.

   So (a) and (c) are wrong because they include statement 3, and (b) misses statement 4.

   **Remember for the exam**

   | State | Deadlock? |
   |---|---|
   | Safe | Never (if OS follows the safe sequence) |
   | Unsafe | Possible, not certain |
   | Deadlocked | Yes, and it is always unsafe |

   - The Banker's algorithm keeps the system **only** in safe states.

   </blockquote>
   </details>

22. **Which of the following is NOT true of deadlock prevention and deadlock avoidance schemes?** *[nipu bhai mcq 566]*  
   (a) In deadlock prevention, the request y resulting resources is always granted if the state is safe.  
   (b) In deadlock avoidance, the request for resources is always granted if the resulting state is safe.  
   (c) Deadlock avoidance is less restrictive than deadlock prevention.  
   (d) Deadlock avoidance requires knowledge of resource requirements a priori

   answer: a — In deadlock prevention, the request y resulting resources is always granted if the state is safe.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) In deadlock prevention, the request for resources is always granted if the resulting state is safe.** This is false. Prevention does not check safe states at all; it simply blocks any request that breaks its design rule.

   *Deadlock prevention* makes one of the four necessary conditions impossible by design. For example, with resource ordering, a request for a lower-numbered resource is refused even if granting it would be perfectly safe. *Deadlock avoidance* instead checks each request at run time: if the resulting state is safe, it is granted. So the "always granted if safe" behaviour belongs to avoidance, not prevention.

   - **(b)** True: avoidance grants a request whenever the resulting state is safe.
   - **(c)** True: avoidance is less restrictive than prevention, because it refuses only unsafe requests.
   - **(d)** True: avoidance needs to know maximum resource requirements in advance (a priori).

   **Remember for the exam**

   | Point | Prevention | Avoidance |
   |---|---|---|
   | Idea | Break a necessary condition | Stay in safe states |
   | Checks safe state? | No | Yes |
   | Advance info needed | No | Maximum claims |
   | Restrictiveness | More restrictive | Less restrictive |
   | Example | Resource ordering | Banker's algorithm |

   </blockquote>
   </details>

23. **When all the low priority processes got blocked, while the high priority processes execute then this situation is termed as ____.** *[nipu bhai mcq 580]*  
   (a) Deadlock  
   (b) Starvation  
   (c) Inversion  
   (d) Aging

   answer: b — Starvation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Starvation.** When low-priority processes wait for a very long (possibly infinite) time because high-priority processes keep getting the CPU or resources, the situation is called *starvation*.

   *Starvation* (also called *indefinite blocking*) happens mainly with priority scheduling and with SJF/SRTF. As long as higher-priority work keeps arriving, the scheduler always picks it, and the low-priority process never runs. Unlike deadlock, the system is still making progress; only some processes are left out.

   - **(a) Deadlock** – in deadlock, processes wait for each other in a cycle and nobody makes progress.
   - **(c) Inversion** – *priority inversion* is when a high-priority process waits for a low-priority process that holds a lock it needs.
   - **(d) Aging** – aging is the **solution** to starvation: the priority of a waiting process is slowly increased over time.

   **Remember for the exam**

   - Starvation-prone algorithms: Priority scheduling, SJF, SRTF.
   - Starvation-free: FCFS and Round Robin.
   - Cure for starvation: **aging**.
   - Cure for priority inversion: **priority inheritance** (used to fix the Mars Pathfinder bug).

   </blockquote>
   </details>

24. **Every starvation is a deadlock?** *[nipu bhai mcq 580]*  
   (a) Strongly agree  
   (b) Strongly disagree  
   (c) Not necessary  
   (d) Not possible

   answer: c — Not necessary  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Not necessary.** Every deadlock causes starvation, but a starving process is not necessarily deadlocked.

   *Starvation* means a process waits for a very long or unbounded time, while the rest of the system keeps working. For example, a low-priority process may never get the CPU because high-priority processes keep arriving. Nothing is stuck in a cycle; the scheduler is just unfair to it. *Deadlock* is a stronger situation: a group of processes each hold a resource and wait for one held by another, so none of them can ever move. Deadlocked processes are starving too, but the reverse is not true.

   - **(a) Strongly agree** – wrong; starvation can happen without any circular wait.
   - **(b) Strongly disagree** – too strong, because a starving process *can* be part of a deadlock in some cases.
   - **(d) Not possible** – wrong; a deadlocked process is in fact a starving one.

   **Remember for the exam**

   | Point | Deadlock | Starvation |
   |---|---|---|
   | Progress of system | Stuck processes make none | Others make progress |
   | Cause | Four Coffman conditions | Unfair scheduling / priorities |
   | Cure | Prevention, avoidance, detection | Aging |
   | Relation | Deadlock ⇒ starvation | Starvation ⇏ deadlock |

   - *Livelock*: processes keep changing state but still make no progress.

   </blockquote>
   </details>

25. **Which of the following scenarios best demonstrates a deadlock?** *[nipu bhai mcq 586]*  
   (a) Two or more processes are waiting indefinitely for an event that can only be caused by one of the waiting processes  
   (b) A process waiting for a resource that's never released  
   (c) A thread that is executing a non-terminating loop  
   (d) All of the above

   answer: a — Two or more processes are waiting indefinitely for an event that can only be caused by one of the waiting processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Two or more processes are waiting indefinitely for an event that can only be caused by one of the waiting processes.** This is the textbook definition of deadlock.

   The key idea is that the waiting is *mutual*. Each process in the group is waiting for something (a resource release or a signal) that only another process **in the same group** can provide. Since all of them are waiting, nobody provides it, and they wait forever. Example: P1 holds R1 and waits for R2, while P2 holds R2 and waits for R1.

   - **(b) A process waiting for a resource that is never released** – one process waiting alone is starvation or a bug; it is not necessarily a cycle of waiting processes.
   - **(c) A thread in a non-terminating loop** – this is an infinite loop. The thread is running, not blocked.
   - **(d) All of the above** – wrong, because (b) and (c) do not describe deadlock.

   **Remember for the exam**

   - Deadlock = a set of **blocked** processes, each waiting for an event that only another process in the set can cause.
   - Infinite loop = busy, not blocked; livelock = active but no progress; starvation = waiting while others progress.
   - Deadlock needs all four Coffman conditions at the same time.

   </blockquote>
   </details>

26. **Deadlock occurs when:** *[nipu bhai mcq 586]*  
   (a) Process waits forever  
   (b) Resources are not shared  
   (c) Processes hold and wait  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** This loosely worded question lists features that are all present in a deadlock: processes wait forever, the resources involved are not sharable, and processes hold resources while waiting for more.

   Look at what each option means:
   - *Process waits forever* – a deadlocked process stays blocked permanently.
   - *Resources are not shared* – this is the **mutual exclusion** condition: a resource can be used by only one process at a time.
   - *Processes hold and wait* – this is the **hold and wait** condition.

   Each one describes a part of deadlock, and the book key picks "All of the above". Strictly speaking, none of them alone is enough: deadlock occurs only when **all four** conditions (mutual exclusion, hold and wait, no preemption, circular wait) hold at the same time. Waiting forever alone could also be starvation.

   - **(a)**, **(b)** or **(c)** alone – each gives only one feature of deadlock, so it is incomplete.

   **Remember for the exam**

   - Definition: a set of processes is deadlocked when each one waits for an event that only another process in the set can cause.
   - Necessary conditions: mutual exclusion, hold and wait, no preemption, circular wait.
   - Missing any one condition → no deadlock.

   </blockquote>
   </details>

27. **Not a deadlock condition:** *[nipu bhai mcq 586]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Preemption  
   (d) Circular wait

   answer: c — Preemption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Preemption.** The deadlock condition is **no** preemption. Plain "preemption" means resources can be taken away, which works against deadlock.

   *No preemption* means a resource can be released only by the process holding it, after it finishes using it. If the OS is allowed to *preempt* (forcibly take) a resource, it can give the resource to a waiting process, which breaks the waiting chain. That is why allowing preemption is one of the deadlock prevention methods, not a cause of deadlock.

   - **(a) Mutual exclusion** – a real deadlock condition (non-sharable resource).
   - **(b) Hold and wait** – a real deadlock condition (hold some, wait for more).
   - **(d) Circular wait** – a real deadlock condition (closed chain of waiting).

   **Remember for the exam**

   - The four conditions: **M**utual exclusion, **H**old and wait, **N**o preemption, **C**ircular wait (memory trick: "MHNC").
   - Preemption works well for resources whose state is easy to save, such as CPU registers and memory; it is hard for printers or tape drives.
   - If a process cannot get a resource, one prevention rule makes it release everything it holds (implicit preemption).

   </blockquote>
   </details>

28. **In which of the following cases is deadlock least likely to occur?** *[nipu bhai mcq 586]*  
   (a) If the system has low memory  
   (b) If the system is not using preemptive scheduling  
   (c) If the system uses resource allocation graphs  
   (d) If processes hold resources and wait for others

   answer: c — If the system uses resource allocation graphs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) If the system uses resource allocation graphs.** Among the choices, only the RAG is a deadlock-handling tool; the other three options describe conditions that make deadlock more likely.

   A *resource allocation graph* (RAG) shows which process holds which resource and which process is waiting for which resource. The OS can use it to *detect* a cycle and, with *claim edges*, to *avoid* granting a request that would create a cycle. A RAG by itself does not stop deadlock; it helps the OS see and handle it, which is why the answer says "least likely".

   - **(a) Low memory** – scarce resources make processes compete and wait more, so deadlock is more likely.
   - **(b) Not using preemptive scheduling** – *no preemption* is one of the four conditions, so this makes deadlock more likely. (Strictly, CPU scheduling and resource preemption are different things, but the option points to no preemption.)
   - **(d) Hold and wait** – this is itself a deadlock condition.

   **Remember for the exam**

   - RAG + single instance: cycle ⇒ deadlock.
   - RAG + claim edges (dashed): used for deadlock **avoidance** with single instances.
   - Wait-for graph (RAG without resource nodes): used for deadlock **detection** with single instances.
   - Banker's algorithm: avoidance with multiple instances.

   </blockquote>
   </details>

29. **Acyclic graph is used in:** *[nipu bhai mcq 587]*  
   (a) File structure  
   (b) Deadlock  
   (c) Directory structure  
   (d) CPU scheduling

   answer: c — Directory structure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Directory structure.** The *acyclic-graph directory* is a standard file-system directory structure that lets a file or subdirectory be shared by several directories without ever forming a cycle.

   A *tree* directory gives every file exactly one parent. An *acyclic-graph directory* relaxes this: the same file or subdirectory can appear in two or more directories through *links* (in UNIX, hard links or symbolic links). "Acyclic" means there are no cycles, so a directory can never become its own descendant. This makes sharing easy, for example two users working on one project folder, while searching and deleting stay manageable.

   ![Acyclic graph directory where file F2 is shared by D11 and D12, and subdirectory Sd1 is shared by D12 and D13](images/operating-system-acyclic-graph-directory.png)
   *Figure: Acyclic-graph directory structure. Source: GeeksforGeeks.*

   - **(a) File structure** – the internal layout of a file (byte sequence, records) is not called an acyclic graph.
   - **(b) Deadlock** – deadlock uses a resource allocation graph or wait-for graph, and there a cycle is what matters. A graph with no cycle means no deadlock, but the named structure "acyclic graph" is the directory one, so the book key (b) is not the standard answer.
   - **(d) CPU scheduling** – uses queues and Gantt charts, not acyclic graphs.

   **Remember for the exam**

   | Directory structure | Key point |
   |---|---|
   | Single-level | All files in one directory; name clashes |
   | Two-level | Separate directory per user |
   | Tree | Hierarchy, one parent per file |
   | Acyclic graph | Sharing through links, no cycles |
   | General graph | Cycles allowed; needs garbage collection |

   - Deleting in an acyclic graph needs a *reference count* to avoid dangling links.

   </blockquote>
   </details>

30. **Which of the following is NOT part of the deadlock prevention strategy?** *[nipu bhai mcq 588]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

   answer: a — Mutual exclusion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Mutual exclusion.** Deadlock prevention can practically attack hold and wait, no preemption and circular wait, but it generally cannot remove mutual exclusion, because some resources (like a printer) are non-sharable by nature.

   *Deadlock prevention* means designing the system so that at least one of the four necessary conditions can never hold. For *mutual exclusion*, we would have to make every resource sharable. Read-only files can be shared, but a printer, a tape drive or a lock cannot be used by two processes at once. So textbooks say mutual exclusion "must hold" for non-sharable resources, and prevention focuses on the other three conditions. The question is loosely worded; the book key (d) is wrong because breaking circular wait by resource ordering is the most popular prevention method.

   - **(b) Hold and wait** – prevented by requesting all resources at once, or releasing all before a new request.
   - **(c) No preemption** – prevented by allowing the OS to take resources away.
   - **(d) Circular wait** – prevented by numbering resources and requesting them in increasing order.

   **Remember for the exam**

   - Mutual exclusion: usually **cannot** be prevented (only partly, e.g. spooling a printer).
   - Hold and wait: request all at start / release all before requesting.
   - No preemption: preempt resources whose state is easy to save (CPU, memory).
   - Circular wait: total ordering of resource types; the most practical method.

   </blockquote>
   </details>

31. **Deadlock prevention technique:** *[nipu bhai mcq 590]*  
   (a) Banker's Algorithm  
   (b) Round Robin  
   (c) SJF  
   (d) None

   answer: d — None  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None.** The Banker's algorithm is a deadlock **avoidance** technique, not a prevention technique, and Round Robin and SJF are CPU scheduling algorithms. So none of the listed options is a deadlock prevention technique.

   *Prevention* removes one of the four necessary conditions by design: for example, numbering resources so circular wait cannot form, or making a process request all its resources at the start. It never needs to look at safe or unsafe states. *Avoidance* lets all four conditions exist but checks every request at run time and grants it only if the system stays in a safe state. The Banker's algorithm does exactly this run-time safety check, so it is avoidance. The book key picks (a), and its own note admits that Banker's is avoidance, so (d) is the strictly correct choice.

   ![Four ways of deadlock handling: prevention, avoidance, detection and recovery, and ignorance](images/operating-system-deadlock-handling-methods.webp)
   *Figure: Deadlock handling methods. Source: GeeksforGeeks.*

   - **(a) Banker's Algorithm** – avoidance, not prevention.
   - **(b) Round Robin** – CPU scheduling with a time quantum.
   - **(c) SJF** – CPU scheduling that runs the shortest job first.

   **Remember for the exam**

   | Method | Example technique |
   |---|---|
   | Prevention | Resource ordering, request all resources initially, allow preemption |
   | Avoidance | Banker's algorithm, RAG with claim edges |
   | Detection | Wait-for graph, detection algorithm (Banker's-like matrices) |
   | Recovery | Kill process, preempt resources, rollback |
   | Ignorance | Ostrich algorithm |

   </blockquote>
   </details>

32. **With a single resource, deadlock occurs** *[nipu bhai mcq 753]*  
   (a) if there are more than two processes competing for that resource  
   (b) if there are only two processes competing for that resource  
   (c) if there is a single process competing for that resource  
   (d) none of these

   answer: d — none of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) none of these.** A deadlock needs at least two resources, because each process must *hold* one resource while *waiting* for another. With only one resource, no circular wait can form.

   A *deadlock* is a situation where a group of processes wait for each other forever. It can happen only when all four *Coffman conditions* are true at the same time: mutual exclusion, hold and wait, no preemption and circular wait.

   With a single resource, one process gets it and all others simply wait in a queue. The process that holds it is not waiting for anything else, so it finishes and releases the resource. Then the next process gets it. *Hold and wait* and *circular wait* can never happen, so there is no deadlock, no matter how many processes compete.

   **Why the other options are wrong:**
   - (a) More than two processes only makes the queue longer. They wait, but they are not deadlocked.
   - (b) Two processes also just take turns. A cycle needs a second resource.
   - (c) A single process can never deadlock with itself over one resource.

   **Remember for the exam:**

   | Condition | Meaning |
   |---|---|
   | Mutual exclusion | A resource can be used by only one process at a time |
   | Hold and wait | A process holds one resource and waits for another |
   | No preemption | A resource cannot be taken away by force |
   | Circular wait | P1 waits for P2, P2 waits for P3, ... Pn waits for P1 |

   - All four must hold together; break any one and deadlock is impossible.
   - Waiting for a busy resource is *blocking*, not deadlock.
   - In a resource-allocation graph with single-instance resources, a cycle means deadlock.

   </blockquote>
   </details>

33. **A state is safe if the system can allocate resources to each process (up to its maximum) in some order and still avoid deadlock. Then** *[nipu bhai mcq 753]*  
   (a) deadlocked state is unsafe  
   (b) unsafe state may lead to a deadlock situation  
   (c) deadlocked state is a subset of unsafe state  
   (d) all of these

   answer: d — all of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of these.** Every deadlocked state is unsafe, an unsafe state may (but need not) lead to deadlock, and so the set of deadlocked states sits inside the set of unsafe states.

   A *safe state* is a state where the OS can find at least one *safe sequence*: an order of processes in which each one can get its maximum need from the free resources plus the resources released by the processes before it. If such an order exists, every process can finish, so a safe state never has a deadlock.

   An *unsafe state* is any state that is not safe. In an unsafe state the OS can no longer promise that every process will finish. A deadlock may happen, but it is not certain, because processes may release resources early or never ask for their full maximum.

   Think of three nested regions: all states contain the unsafe states, and the unsafe states contain the deadlocked states. That is why all three statements are true:
   - (a) A deadlocked state is unsafe — true, because in a deadlock no process can finish.
   - (b) An unsafe state *may* lead to deadlock — true, it is a risk, not a certainty.
   - (c) Deadlocked states are a subset of unsafe states — true, by the two facts above.

   **Remember for the exam:**
   - Safe state ⇒ no deadlock.
   - Unsafe state ⇒ deadlock is *possible*, not guaranteed.
   - Deadlock ⇒ the state is unsafe.
   - *Deadlock avoidance* (e.g. the *Banker's algorithm*, by Dijkstra) grants a request only if the system stays in a safe state.
   - Banker's algorithm needs each process's *maximum* need in advance and uses the matrices Available, Max, Allocation and Need (Need = Max − Allocation).
   - Prevention breaks one Coffman condition; avoidance checks safety; detection and recovery lets deadlock happen and then fixes it.

   </blockquote>
   </details>

34. **'m' processes share 'n' resources of the same type. The maximum need of each process doesn't exceed 'n' and the sum all the their maximum needs is always less than m + n. In this set up** *[nipu bhai mcq 754]*  
   (a) deadlock can never occur  
   (b) deadlock may occur  
   (c) deadlock has to occur  
   (d) none of these

   answer: a — deadlock can never occur  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) deadlock can never occur.** If the sum of all maximum needs is less than m + n, the processes can never hold all n resources while each still waits for one more.

   Let the processes have maximum needs $S_1, S_2, \dots, S_m$, and let there be n identical resource units.

   Step 1: In the worst case for deadlock, every process holds one unit less than its maximum and waits for one more unit. Together they then hold $\sum (S_i - 1) = \sum S_i - m$ units.

   Step 2: A deadlock happens only if these held units use up all the resources, that is $\sum S_i - m \ge n$, or $\sum S_i \ge m + n$.

   Step 3: The question says $\sum S_i < m + n$. So $\sum S_i - m < n$. At least one unit is always free. Some waiting process gets it, reaches its maximum, finishes and releases all its units. The others then continue. So deadlock can never occur.

   **Why the other options are wrong:**
   - (b) "May occur" would need $\sum S_i \ge m + n$, which the condition rules out.
   - (c) "Has to occur" is never true for this kind of condition.
   - (d) There is a correct option, (a).

   **Remember for the exam:**
   - Deadlock-free condition: $\sum (S_i - 1) < n$, i.e. $\sum S_i < m + n$.
   - When every process needs the same maximum k: deadlock-free if $m(k - 1) + 1 \le n$.
   - Minimum resources to guarantee no deadlock = $\sum (S_i - 1) + 1$.
   - Maximum resources with which deadlock is still possible = $\sum (S_i - 1)$.

   </blockquote>
   </details>

35. **A system has 3 processes sharing 4 resources. If each process needs a maximum of 2 units, then** *[nipu bhai mcq 754]*  
   (a) deadlock can never occur  
   (b) deadlock may occur  
   (c) deadlock has to occur  
   (d) none of these

   answer: a — deadlock can never occur  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) deadlock can never occur.** Even in the worst case, at least one process can always get its second unit, finish, and free its resources.

   Use the "everyone holds one less than the maximum" trick.

   Step 1: Each of the 3 processes needs at most 2 units. In the worst case each one holds $2 - 1 = 1$ unit and waits for one more.

   Step 2: That uses $3 \times 1 = 3$ units. The system has 4 units, so 1 unit is still free.

   Step 3: Give the free unit to any waiting process. It now has 2 units, finishes, and releases both. The other two processes then get what they need. So no deadlock is possible.

   Formula: deadlock-free if $m(k - 1) + 1 \le R$. Here $3(2 - 1) + 1 = 4 \le 4$. True.

   **Why the other options are wrong:**
   - (b) Deadlock would be possible only with 3 or fewer units.
   - (c) A deadlock is never forced here; there is always a spare unit.
   - (d) Option (a) is correct.

   **Remember for the exam:**

   | Processes (m) | Max need each (k) | Min units for no deadlock = m(k−1)+1 |
   |---|---|---|
   | 3 | 2 | 4 |
   | 3 | 3 | 7 |
   | 4 | 2 | 5 |
   | 5 | 3 | 11 |

   - With R units and each process needing k, the *largest* number of processes that is still deadlock-free is $\lfloor (R - 1)/(k - 1) \rfloor$.
   - With n processes each needing k, the *largest* R at which deadlock is still possible is $n(k - 1)$.

   </blockquote>
   </details>

## File Systems & Disk Management (21)

1. **The time taken by a disk's read/write head to move to the required track is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Latency time  
   (b) Seek time  
   (c) Transfer time  
   (d) Rotational delay

   answer: b — Seek time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Seek time.** Seek time is the time the disk arm takes to move the read/write head to the track (cylinder) that holds the data.

   A hard disk has spinning platters. Each platter surface is divided into circles called *tracks*, and each track into *sectors*. To read a sector, the disk does three things in order:
   - It moves the head to the right track. This is the **seek time**. It is usually the largest part of the access time, so disk scheduling algorithms try to reduce it.
   - It waits for the right sector to rotate under the head. This is the **rotational latency** (rotational delay).
   - It reads or writes the data as it passes under the head. This is the **transfer time**.

   ![Disk access time made of seek time, rotational latency and transfer time; disk response time also includes queuing delay](images/operating-system-disk-access-time.png)
   *Figure: Disk access time and disk response time. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Latency time is the wait for the sector to rotate under the head, not head movement.
   - (c) Transfer time is the time to actually read or write the bits.
   - (d) Rotational delay is another name for rotational latency.

   **Remember for the exam:**
   - Disk access time = seek time + rotational latency + transfer time.
   - Disk response time = queuing delay + disk access time.
   - Average rotational latency = half of one rotation. At 7200 RPM, one rotation is $60/7200$ s ≈ 8.33 ms, so average latency ≈ 4.17 ms.
   - Transfer time = data size ÷ transfer rate.
   - FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK are disk scheduling algorithms that aim to cut total seek time.

   </blockquote>
   </details>

2. **FAT stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) File Allocation Tree  
   (b) File Allocation Table  
   (c) File Allocation Graph  
   (d) All of the above

   answer: b — File Allocation Table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) File Allocation Table.** FAT is a file system named after its main data structure, a table that records which disk clusters belong to which file.

   The disk is divided into small units called *clusters*. The FAT has one entry per cluster. Each entry holds the number of the next cluster of the same file, or a special mark for "end of file" or "free". So a file is a *linked list* of clusters, and the links are kept in the table instead of inside the data blocks. This is a form of *linked allocation*.

   **Why the other options are wrong:**
   - (a) and (c) "Tree" and "Graph" are not part of the name.
   - (d) Only one option is correct.

   **Remember for the exam:**

   | Version | Cluster address size | Max file size | Typical use |
   |---|---|---|---|
   | FAT12 | 12 bits | small | Floppy disks |
   | FAT16 | 16 bits | 2 GB (4 GB with 64 KB clusters) | Old MS-DOS drives |
   | FAT32 | 28 bits used | 4 GB − 1 byte | USB drives, memory cards |
   | exFAT | 32 bits | Very large (16 EB in theory) | Large flash drives, SDXC |

   - FAT was made by Microsoft for MS-DOS.
   - NTFS = New Technology File System (Windows NT and later).

   </blockquote>
   </details>

3. **Maximum size supported by FAT (as given)** *[nipu bhai mcq clouditorg exam]*  
   (a) 8GB  
   (b) 4GB  
   (c) 4TB  
   (d) None of the above

   answer: b — 4GB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4GB.** In FAT32, the largest single file is 4 GB minus 1 byte, because the file size is stored in a 32-bit field.

   FAT32 stores each file's size in its directory entry as a 32-bit number. The largest value a 32-bit number can hold is $2^{32} - 1 = 4{,}294{,}967{,}295$ bytes, which is just under 4 GB. So you cannot copy a 5 GB movie or a large ISO file onto a FAT32 pen drive, even if the drive has free space.

   The question is a little vague: it says "maximum size" but does not say whether it means a file or the whole volume (partition). The given key, 4 GB, matches the *file* limit, which is the fact most often asked.

   **Why the other options are wrong:**
   - (a) 8 GB is not a FAT limit.
   - (c) 4 TB is not a FAT32 limit either; the usual FAT32 volume limit is 2 TB (with 512-byte sectors).
   - (d) Option (b) matches the standard FAT32 file-size limit.

   **Remember for the exam:**

   | File system | Max file size | Max volume size (common figure) |
   |---|---|---|
   | FAT16 | 2 GB | 2 GB (4 GB with 64 KB clusters) |
   | FAT32 | 4 GB − 1 byte | 2 TB |
   | NTFS | 16 TB (with 4 KB clusters, classic Windows) | 256 TB (with 64 KB clusters) |
   | exFAT | 16 EB (theory) | 128 PB |

   - Windows' own format tool creates FAT32 volumes only up to 32 GB, though larger ones can be mounted.
   - Move to NTFS or exFAT when you need files larger than 4 GB.

   </blockquote>
   </details>

4. **NTFS refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) New Technology File System  
   (b) New Tree File System  
   (c) New Table type File System  
   (d) Both A and C

   answer: a — New Technology File System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) New Technology File System.** NTFS is the standard file system of Windows, first released with Windows NT 3.1 in 1993.

   NTFS replaced FAT on Windows systems. Its heart is the *Master File Table* (MFT), a database that has one record for every file and folder on the volume. NTFS adds features that FAT does not have:
   - *Journaling*: it logs changes first, so the disk can be repaired quickly after a crash or power cut.
   - *Security*: file and folder permissions through Access Control Lists (ACLs).
   - *Compression* and *encryption* (EFS) of individual files.
   - *Disk quotas*, hard links and very large file and volume sizes.

   **Why the other options are wrong:**
   - (b) and (c) "Tree" and "Table type" are not part of the name.
   - (d) Only (a) is the correct expansion.

   **Remember for the exam:**

   | Short form | Full form | Used by |
   |---|---|---|
   | FAT | File Allocation Table | MS-DOS, old Windows, USB drives |
   | NTFS | New Technology File System | Windows NT/2000/XP/7/10/11 |
   | exFAT | Extended File Allocation Table | Large flash drives, SD cards |
   | ext4 | Fourth Extended File System | Linux |
   | HFS+ / APFS | Hierarchical File System Plus / Apple File System | macOS |
   | ReFS | Resilient File System | Windows Server |

   </blockquote>
   </details>

5. **Maximum size supported by NTFS (as per provided key)** *[nipu bhai mcq clouditorg exam]*  
   (a) 4GB  
   (b) 16TB  
   (c) 64TB  
   (d) 8TB

   answer: b — 16TB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 16TB.** With the default 4 KB cluster size, classic NTFS (as in Windows XP/7) supports files and volumes up to about 16 TB.

   NTFS addresses the disk in *clusters* (groups of sectors). The maximum size depends on how many clusters NTFS can count and how big each cluster is. With 4 KB clusters and about $2^{32}$ clusters, the limit is $2^{32} \times 4\text{ KB} = 16$ TB. Bigger clusters raise the limit: with 64 KB clusters the volume can reach 256 TB, and newer Windows versions with very large clusters go into petabytes.

   The question does not say whether it means a file or a volume, and the answer depends on the Windows version, so it is a little loose. The figure exams expect for "NTFS maximum size" is 16 TB.

   **Why the other options are wrong:**
   - (a) 4 GB is the FAT32 maximum *file* size, not NTFS.
   - (c) 64 TB is not a standard NTFS limit.
   - (d) 8 TB is not a standard NTFS limit either.

   **Remember for the exam:**

   | Cluster size (NTFS) | Largest volume / file |
   |---|---|
   | 4 KB (default) | 16 TB |
   | 8 KB | 32 TB |
   | 16 KB | 64 TB |
   | 32 KB | 128 TB |
   | 64 KB | 256 TB |

   - FAT32: max file 4 GB, max volume about 2 TB.
   - NTFS supports journaling, permissions (ACLs), compression, encryption and quotas; FAT32 does not.

   </blockquote>
   </details>

6. **The disk head is at 50. Requests: 82, 170, 43, 140, 24, 16, 190. The total head movement using SSTF is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 310  
   (b) 208  
   (c) 264  
   (d) 190

   answer: b — 208  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 208.** SSTF always moves the head to the pending request that is nearest to its current position.

   *SSTF (Shortest Seek Time First)* is a disk scheduling algorithm. At each step it looks at all waiting requests and picks the one with the smallest distance from the head. This keeps every single move short.

   Head starts at 50. Requests: 82, 170, 43, 140, 24, 16, 190.

   | Step | From | Nearest request | Distance |
   |---|---|---|---|
   | 1 | 50 | 43 (82 is 32 away) | 7 |
   | 2 | 43 | 24 (82 is 39 away) | 19 |
   | 3 | 24 | 16 | 8 |
   | 4 | 16 | 82 | 66 |
   | 5 | 82 | 140 | 58 |
   | 6 | 140 | 170 | 30 |
   | 7 | 170 | 190 | 20 |

   Total = 7 + 19 + 8 + 66 + 58 + 30 + 20 = **208**.

   ![SSTF head movement starting at 50 and serving 43, 24, 16, 82, 140, 170, 190 in order](images/operating-system-sstf-disk-scheduling.jpg)
   *Figure: SSTF head movement for the same request queue. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 310, (c) 264 and (d) 190 do not match any correct SSTF trace for this queue. (FCFS on the same queue gives 642.)

   **Remember for the exam:**

   | Algorithm | How it picks the next request | Starvation? |
   |---|---|---|
   | FCFS | In arrival order | No |
   | SSTF | Nearest to the head | Yes, far requests can wait forever |
   | SCAN (elevator) | Sweeps to the end of the disk, then reverses | No |
   | C-SCAN | Sweeps one way, jumps back to the start | No, more uniform wait |
   | LOOK / C-LOOK | Like SCAN / C-SCAN but turn at the last request | No |

   - SSTF is like Shortest Job First for disks: low average seek time, but not optimal and can starve requests.

   </blockquote>
   </details>

7. **What is the advantage of caching in remote file access?** *[nipu bhai mcq 590]*  
   (a) Reduced network traffic by retaining recently accessed disk blocks  
   (b) Faster network access  
   (c) Copies of data creates backup automatically  
   (d) None of the mentioned

   answer: a — Reduced network traffic by retaining recently accessed disk blocks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Reduced network traffic by retaining recently accessed disk blocks.** The client keeps a local copy of recently used blocks, so repeated reads do not travel over the network.

   In a *distributed file system* (like NFS or AFS), files live on a remote server. Without caching, every read sends a request across the network to the server. With *caching*, the client keeps the disk blocks it used recently in its own memory or local disk. If the same block is needed again, it is served locally. This means:
   - Less network traffic.
   - Less load on the server.
   - Faster response for the user.

   The main problem caching creates is *cache consistency*: making sure the cached copy still matches the master copy on the server.

   **Why the other options are wrong:**
   - (b) Caching does not make the network itself faster; it just avoids using the network.
   - (c) A cache is a temporary copy, not a backup; it can be thrown away at any time.
   - (d) Option (a) is correct.

   **Remember for the exam:**

   | Cache update policy | Meaning |
   |---|---|
   | Write-through | Every write goes to the server at once; safe but slow |
   | Delayed write (write-back) | Writes are collected and sent later; fast but data can be lost in a crash |
   | Write-on-close | Changes are sent when the file is closed (used in AFS) |

   - Consistency check approaches: *client-initiated* (client asks the server if its copy is valid) and *server-initiated* (server tells clients when data changes).
   - Cache location: main memory (fast) or local disk (larger, survives a reboot).

   </blockquote>
   </details>

8. **Suppose that the head of a moving head disk with 192 tracks, numbered 0 to 191, is currently serving a request at track 80 and has just finished at track 62. The queue of the request is kept in the FIFO order: 119, 58, 114, 28, 111, 55, 103, 30, 75. What is the total number of tracks traversed by head movements needed to satisfy these request for the Elevator disk-scheduling algorithms?** *[nipu bhai mcq 579]*  
   (a) 143  
   (b) 130  
   (c) 177  
   (d) 547

   answer: b — 130  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 130.** The head is moving upward (62 → 80), so the elevator algorithm serves all higher requests first, then reverses and serves the lower ones: (119 − 80) + (119 − 28) = 39 + 91 = 130.

   The *elevator algorithm* moves the disk arm in one direction and serves every request on the way, like a lift going up and stopping at each floor. When nothing is left in that direction it reverses.

   Step 1: Find the direction. The head just finished 62 and is now at 80, so it is going **up** (toward 191).

   Step 2: Sort the queue (119, 58, 114, 28, 111, 55, 103, 30, 75).
   - Above 80: 103, 111, 114, 119.
   - Below 80: 75, 58, 55, 30, 28.

   Step 3: Serve in order 80 → 103 → 111 → 114 → 119, then reverse: 119 → 75 → 58 → 55 → 30 → 28.

   Step 4: Head movement = (119 − 80) + (119 − 28) = 39 + 91 = **130**.

   If the arm went all the way to track 191 before reversing (strict SCAN), the total would be (191 − 80) + (191 − 28) = 274, which is not an option. So this question uses the elevator that reverses at the last request (LOOK style).

   ![LOOK disk scheduling: the head moves up serving requests, turns at the last request and moves down](images/operating-system-look-disk-scheduling.jpg)
   *Figure: LOOK (elevator) head movement on a different example queue. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 143 is the SSTF total: 80→75→58→55→30→28→103→111→114→119 = 5+17+3+25+2+75+8+3+5.
   - (c) 177 is the C-LOOK total: 39 up, jump 119→28 = 91, then 28→75 = 47.
   - (d) 547 is the FCFS total, serving the queue in the given order.

   **Remember for the exam:**
   - The previous track tells you the direction of movement.
   - SCAN = elevator, goes to the disk end; LOOK goes only to the last request.
   - C-SCAN and C-LOOK serve in one direction only and jump back.

   </blockquote>
   </details>

9. **Which of the following is a hierarchical file organization?** *[nipu bhai mcq 590]*  
   (a) Single-level directory  
   (b) Two-level directory  
   (c) Tree-structured directory  
   (d) None of the above

   answer: c — Tree-structured directory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Tree-structured directory.** A tree-structured directory lets directories contain subdirectories to any depth, which forms a hierarchy (a tree) with one root.

   A *directory* is a special file that keeps a list of files and their details. Operating systems organise directories in a few ways:
   - **Single-level**: all files of all users sit in one directory. Names must be unique.
   - **Two-level**: each user gets a separate directory (User File Directory) under a Master File Directory. Only two levels.
   - **Tree-structured**: any directory can hold files and more directories. There is one *root*, and every file has a unique *path* such as `/home/rana/notes.txt`. This is the hierarchical design used by Windows, Linux and macOS.

   ![Tree-structured directory: a root directory with user directories, each holding files and subdirectories](images/operating-system-tree-structured-directory.png)
   *Figure: Tree-structured (hierarchical) directory. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Single-level is flat: one directory only, no hierarchy.
   - (b) Two-level has exactly two fixed levels; users cannot create subdirectories.
   - (d) Option (c) is correct.

   **Remember for the exam:**

   | Structure | Key point |
   |---|---|
   | Single-level | Simple; naming conflicts; no grouping |
   | Two-level | Separate user directories; no subdirectories |
   | Tree-structured | Hierarchy, absolute and relative paths; no sharing of a file between directories |
   | Acyclic graph | Allows sharing through links; no cycles |
   | General graph | Allows cycles; needs garbage collection to delete files safely |

   - *Absolute path* starts from the root; *relative path* starts from the current working directory.

   </blockquote>
   </details>

10. **Disk requests come to a disk driver for cylinders 98, 183, 37, 122, 14, 124, 65, 67 in that order at a time when the disk drive is reading from cylinder 53. The total seek time, if the disk arm scheduling algorithm is shortest seek time first, is** *[nipu bhai mcq 579]*  
   (a) 236  
   (b) 331  
   (c) 299  
   (d) None of the above

   answer: a — 236  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 236.** Shortest Seek Time First always serves the request nearest to the current head position; the order is 53 → 65 → 67 → 37 → 14 → 98 → 122 → 124 → 183.

   *SSTF (Shortest Seek Time First)* is a disk scheduling algorithm. At every step it compares the distance from the head to each waiting request and goes to the closest one. Here "seek time" is measured as the number of cylinders the head moves.

   | From | To | Why (nearest) | Distance |
   |---|---|---|---|
   | 53 | 65 | 65 is 12 away, 37 is 16 away | 12 |
   | 65 | 67 | | 2 |
   | 67 | 37 | 37 is 30 away, 98 is 31 away | 30 |
   | 37 | 14 | | 23 |
   | 14 | 98 | | 84 |
   | 98 | 122 | | 24 |
   | 122 | 124 | | 2 |
   | 124 | 183 | | 59 |

   Total = 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = **236 cylinders**.

   **Why the other options are wrong:**
   - (b) 331 and (c) 299 do not come from a correct SSTF trace. (FCFS on this queue gives 640.)
   - (d) Option (a) is correct.

   **Remember for the exam:**
   - This is the classic Silberschatz queue (98, 183, 37, 122, 14, 124, 65, 67; head 53):

   | Algorithm | Total head movement |
   |---|---|
   | FCFS | 640 |
   | SSTF | 236 |
   | SCAN (toward 0, disk 0–199) | 236 |
   | LOOK (toward 0) | 208 |

   - Watch the close call at step 3: from 67, 37 is 30 away and 98 is 31 away, so SSTF goes to 37.
   - SSTF can cause starvation of far-away requests.

   </blockquote>
   </details>

11. **In SSTF, the next request is:** *[nipu bhai mcq 587]*  
   (a) Closest to current  
   (b) Farthest  
   (c) Random  
   (d) FCFS

   answer: a — Closest to current  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Closest to current.** SSTF picks the pending request that is closest to the current head position, so each seek is as short as possible.

   *SSTF (Shortest Seek Time First)* is a disk scheduling algorithm. The disk keeps a queue of track requests. After each request is served, SSTF measures the distance from the head to every waiting request and goes to the nearest one. Because seek time grows with distance, choosing the nearest request gives a short seek each time and a low average seek time overall.

   The weakness is *starvation*: if new requests keep arriving near the head, a request far away can wait for a very long time.

   **Why the other options are wrong:**
   - (b) Choosing the farthest request would make seeks longer, the opposite of SSTF's goal.
   - (c) Random selection is not SSTF.
   - (d) FCFS serves requests in arrival order, without looking at distance.

   **Remember for the exam:**
   - SSTF is similar to *SJF* (Shortest Job First) in CPU scheduling: good average, but can starve.
   - SSTF is not always optimal; it is greedy.
   - SCAN (elevator) and C-SCAN avoid starvation by sweeping across the disk.
   - LOOK and C-LOOK are SCAN and C-SCAN that turn back at the last request instead of the disk edge.
   - FCFS is the fairest and has no starvation, but usually has the largest total head movement.

   </blockquote>
   </details>

12. **The cylinder skew problem is concern with which of the following** *[nipu bhai mcq 579]*  
   (a) Semaphore  
   (b) Thrashing  
   (c) Interleaving  
   (d) Deadlock

   answer: c — Interleaving  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Interleaving.** Cylinder skew is a way of laying out sector numbers on the disk, just like interleaving, so that the head does not miss the next sector and lose a full rotation.

   When the disk reads a long file, it finishes the last sector of one cylinder and must move the head to the next cylinder. This short move (a track-to-track seek) takes time, and meanwhile the platter keeps spinning. If sector 0 of the new cylinder started at the same angle, it would already have passed under the head, and the disk would wait almost a full rotation.

   *Cylinder skew* fixes this by shifting (offsetting) the position of sector 0 on each cylinder a little, so that it arrives under the head just after the seek ends. *Interleaving* is the related idea of numbering sectors with gaps (for example 0, 3, 6, ...) so that a slow controller has time to process one sector before the next one arrives. Both are sector-layout techniques that fight rotational delay, which is why the question links them.

   **Why the other options are wrong:**
   - (a) A semaphore is a process synchronization tool, not a disk layout issue.
   - (b) Thrashing is heavy paging in virtual memory.
   - (d) Deadlock is processes waiting on each other forever.

   **Remember for the exam:**
   - *Head skew*: offset used when switching from one surface (head) to the next within the same cylinder.
   - *Cylinder skew*: offset used when moving to the next cylinder.
   - *Interleave factor* 1:1 means no interleaving; 1:2 means one sector is skipped between logical sectors.
   - All three reduce wasted rotational latency.

   </blockquote>
   </details>

13. **FCFS disk scheduling leads to:** *[nipu bhai mcq 587]*  
   (a) Fast access  
   (b) Starvation  
   (c) Long wait times  
   (d) Best throughput

   answer: c — Long wait times  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Long wait times.** FCFS serves disk requests strictly in arrival order, without looking at where they are, so the head swings back and forth and requests wait a long time.

   *FCFS (First-Come, First-Served)* is the simplest disk scheduling algorithm. The request that arrived first is served first. It is fair and easy to build, but it ignores the head position. If requests alternate between the inner and outer tracks, the arm makes long, wasteful seeks. This raises the total head movement and the average waiting (response) time.

   **Why the other options are wrong:**
   - (a) FCFS does not give fast access; it usually has the largest total seek distance.
   - (b) FCFS has **no** starvation: every request is served in turn. Starvation is a problem of SSTF.
   - (d) Throughput is poor because much time is spent seeking.

   **Remember for the exam:**

   | Algorithm | Seek performance | Starvation | Note |
   |---|---|---|---|
   | FCFS | Poor | No | Fair, simple |
   | SSTF | Good | Yes | Greedy, nearest first |
   | SCAN | Good | No | Elevator, goes to disk end |
   | C-SCAN | Good | No | Most uniform waiting time |
   | LOOK | Better than SCAN | No | Turns at last request |
   | C-LOOK | Better than C-SCAN | No | One direction, turns at last request |

   - On a lightly loaded disk (queue nearly empty), all algorithms behave like FCFS.

   </blockquote>
   </details>

14. **------is a unique tag, usually a number , identifies the file within the file system.** *[nipu bhai mcq 577]*  
   (a) File identifier  
   (b) File name  
   (c) File type  
   (d) None of these

   answer: a — File identifier  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) File identifier.** The identifier is a unique tag, usually a number, that the file system uses internally to tell one file from every other file.

   A file has several *attributes* (properties) kept in its directory entry or its control block. The name is for people; the identifier is for the system. Two files in different folders can have the same name, but their identifiers are always different. In Unix-like systems this identifier is the *inode number*; in NTFS it is the file's record number in the Master File Table.

   **Why the other options are wrong:**
   - (b) The file name is the human-readable name; it is not guaranteed to be unique across the file system.
   - (c) The file type (e.g. `.txt`, `.exe`) tells what kind of data the file holds; many files share a type.
   - (d) Option (a) is correct.

   **Remember for the exam (standard file attributes):**

   | Attribute | Meaning |
   |---|---|
   | Name | Human-readable name |
   | Identifier | Unique tag (number) inside the file system |
   | Type | Kind of file, for systems that support types |
   | Location | Pointer to the device and the place of the file on it |
   | Size | Current size (and sometimes max size) |
   | Protection | Who can read, write, execute |
   | Time, date, user ID | Creation, last modification, last use |

   - All these attributes together are the file's *metadata*.
   - Directory entries map a name to the identifier (e.g. name → inode number).

   </blockquote>
   </details>

15. **To create a file** *[nipu bhai mcq 578]*  
   (a) Allocate the space in file system  
   (b) Make an entry for new file in directory  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** To create a file the OS must first find free space for it in the file system, and then add an entry for the new file in a directory.

   Creating a file is a basic file operation done by a *system call* (such as `creat()` or `open()` with the create flag in Unix). It takes two steps:
   - **Allocate space**: the file system finds free space (or at least sets up the structures, like an inode, to hold it).
   - **Make a directory entry**: it adds a record to the directory that holds the new file's name and points to its attributes and location. Without this entry, nobody could find the file by name.

   Both steps are needed, so (c) is right.

   **Why the other options are wrong:**
   - (a) Space alone is not enough; the file would have no name in any directory.
   - (b) A directory entry alone would point to nothing.
   - (d) Option (c) is correct.

   **Remember for the exam (basic file operations):**

   | Operation | What the OS does |
   |---|---|
   | Create | Find space, add directory entry |
   | Write | Find the file, write at the *write pointer* |
   | Read | Find the file, read at the *read pointer* |
   | Reposition (seek) | Move the current-file-position pointer |
   | Delete | Remove the directory entry, free the space |
   | Truncate | Keep attributes, delete the contents |

   - `open()` puts the file into the *open-file table* so later calls avoid searching the directory again; `close()` removes it.

   </blockquote>
   </details>

16. **The data block of a very large file in the Unix file system are allocated using** *[nipu bhai mcq 579]*  
   (a) Contiguous allocation  
   (b) Linked allocation  
   (c) Indexed allocation  
   (d) An extension of indexed allocation

   answer: d — An extension of indexed allocation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) An extension of indexed allocation.** Unix keeps the block addresses of a file in its inode, using direct pointers plus single, double and triple indirect pointers. This multi-level index is an extended form of indexed allocation.

   In *indexed allocation*, each file has an *index block* that lists the addresses of all its data blocks. A single index block can hold only a limited number of addresses, so very large files need more. Unix solves this with a *combined (multi-level) scheme* inside the *inode* (index node):
   - About 12 **direct** pointers point straight to data blocks (fast for small files).
   - One **single indirect** pointer points to a block full of data-block addresses.
   - One **double indirect** pointer points to a block of single indirect blocks.
   - One **triple indirect** pointer adds one more level for very large files.

   ![Inode structure with attributes, direct block pointers, and single, double and triple indirect pointers](images/operating-system-inode-structure.webp)
   *Figure: Unix inode with direct and indirect block pointers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Contiguous allocation needs one continuous run of blocks and suffers external fragmentation; Unix does not use it.
   - (b) Linked allocation chains blocks with pointers (FAT style); random access is slow.
   - (c) Plain single-level indexed allocation cannot address very large files; Unix uses the multi-level extension.

   **Remember for the exam:**
   - Max file size = (direct + $k$ + $k^2$ + $k^3$) × block size, where $k$ = block size ÷ pointer size.
   - Example: 4 KB blocks, 4-byte pointers ⇒ $k = 1024$ pointers per block.
   - Inode holds metadata (owner, permissions, size, times, link count) but **not** the file name; the name lives in the directory entry.
   - Indexed allocation gives direct (random) access and no external fragmentation.

   </blockquote>
   </details>

17. **What is the reference count field in the Inode?** *[nipu bhai mcq 580]*  
   (a) It counts the number of processes currently executing in the inode.  
   (b) It counts the number of hard links presently pointing at a particular inode.  
   (c) It count the size of memory required by the inode.  
   (d) None of the above

   answer: b — It counts the number of hard links presently pointing at a particular inode.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It counts the number of hard links presently pointing at a particular inode.** The inode's link (reference) count tells how many directory entries (names) point to the same file; the file's data is freed only when this count drops to zero.

   An *inode* is the Unix structure that stores a file's metadata and block pointers. The file's *name* is not inside the inode; it lives in a directory entry that points to the inode number. A *hard link* is just one more directory entry pointing to the same inode, so one file can have several names.

   The inode keeps a counter of these names:
   - `ln file1 file2` creates a hard link and adds 1 to the count.
   - `rm file2` removes a name and subtracts 1.
   - When the count becomes 0 (and no process has the file open), the OS frees the inode and its data blocks.

   You can see it as the second column of `ls -l`, or in the `st_nlink` field returned by `stat()`.

   Note: in Bach's book on the Unix kernel, the *in-memory* copy of an inode also has a separate "reference count" of active opens. The on-disk count asked here is the hard-link count.

   **Why the other options are wrong:**
   - (a) Processes do not "execute in" an inode; open files are tracked in the file table, not by this field.
   - (c) Memory size is not stored in this field; the file size is a different inode field.
   - (d) Option (b) is correct.

   **Remember for the exam:**

   | | Hard link | Soft (symbolic) link |
   |---|---|---|
   | Points to | The same inode | A path name |
   | Own inode? | No | Yes |
   | Raises link count? | Yes | No |
   | Works across file systems? | No | Yes |
   | Works if target deleted? | Yes, data stays | No, becomes dangling |

   - A new directory starts with link count 2 (its name and its own `.` entry).

   </blockquote>
   </details>

18. **File system manages:** *[nipu bhai mcq 587]*  
   (a) Memory  
   (b) I/O  
   (c) Files and directories  
   (d) CPU

   answer: c — Files and directories  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Files and directories.** The file system is the part of the OS that stores, names, organises and protects files and directories on storage devices.

   A *file system* decides how data is laid out on a disk, SSD or pen drive and how users find it again. Its jobs include:
   - Naming files and keeping them in directories (folders).
   - Allocating disk blocks to files and tracking free space.
   - Storing file attributes (size, owner, permissions, times).
   - Controlling access and protecting data.
   - Providing operations such as create, open, read, write, delete.

   **Why the other options are wrong:**
   - (a) Memory is managed by the *memory manager* (paging, segmentation, virtual memory).
   - (b) I/O devices are managed by the *I/O subsystem* and device drivers.
   - (d) The CPU is managed by the *process scheduler*.

   **Remember for the exam (OS managers):**

   | OS component | Manages |
   |---|---|
   | Process manager / scheduler | Processes, CPU time |
   | Memory manager | Main memory, virtual memory |
   | File system | Files, directories, disk space |
   | I/O subsystem / device drivers | Devices and their I/O |
   | Security / protection | Access rights |

   - Common file systems: FAT32, exFAT, NTFS (Windows), ext4 (Linux), APFS (macOS).
   - File allocation methods: contiguous, linked, indexed.

   </blockquote>
   </details>

19. **Which is NOT a file allocation method?** *[nipu bhai mcq 587]*  
   (a) Contiguous  
   (b) Linked  
   (c) Indexed  
   (d) Graph

   answer: d — Graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Graph.** The three standard file allocation methods are contiguous, linked and indexed. "Graph" is not an allocation method.

   A *file allocation method* decides which disk blocks a file uses and how the OS finds them.
   - **Contiguous**: the file occupies one continuous run of blocks. The directory stores only the start block and length. Reading is fast (sequential and direct access), but it suffers *external fragmentation* and files are hard to grow.
   - **Linked**: each block holds a pointer to the next block, like a linked list. No external fragmentation, but direct access is slow and a broken pointer loses the rest of the file. FAT is a variant that keeps the pointers in a table.
   - **Indexed**: all block addresses of a file are kept in one *index block*. It supports direct access with no external fragmentation, but the index block costs extra space. Unix inodes use a multi-level form of it.

   **Why the other options are wrong:**
   - (a), (b), (c) Contiguous, linked and indexed are all real allocation methods, so they are not the answer.

   **Remember for the exam:**

   | Method | Direct access | External fragmentation | Example |
   |---|---|---|---|
   | Contiguous | Yes, fast | Yes | CD-ROM (ISO 9660) |
   | Linked | No (sequential only) | No | FAT (table variant) |
   | Indexed | Yes | No | Unix inode |

   - "Graph" is a *directory* structure (acyclic graph, general graph), not an allocation method.

   </blockquote>
   </details>

20. **What is a file system?** *[nipu bhai mcq 589]*  
   (a) A method to store data in RAM  
   (b) A way to organize and store files on storage devices  
   (c) A program to execute files  
   (d) A type of CPU register

   answer: b — A way to organize and store files on storage devices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A way to organize and store files on storage devices.** A file system is the method and set of data structures an OS uses to store, name, find and manage files on a disk, SSD or other storage.

   Raw storage is just a long row of blocks. Without a file system, data would be one big mass with no names and no way to know where one file ends and another begins. The file system adds structure:
   - It splits the storage into blocks and keeps track of which are free.
   - It gives files names and groups them into directories.
   - It records attributes (size, owner, permissions, timestamps) as *metadata*.
   - It provides operations such as create, read, write and delete.

   **Why the other options are wrong:**
   - (a) RAM is managed by the memory manager; file systems work mainly on persistent storage.
   - (c) Running programs is the job of the loader and the process manager, not the file system.
   - (d) A CPU register is a tiny storage cell inside the processor, unrelated to file systems.

   **Remember for the exam:**

   | File system | Full form | Max file size | Main use |
   |---|---|---|---|
   | FAT32 | File Allocation Table 32 | 4 GB | USB drives, memory cards |
   | exFAT | Extended FAT | Very large | Large flash drives, SDXC |
   | NTFS | New Technology File System | 16 TB (classic) | Windows |
   | ext4 | Fourth Extended File System | 16 TB | Linux |
   | APFS | Apple File System | Very large | macOS, iOS |

   - *Journaling* (NTFS, ext3, ext4) logs changes so the file system recovers fast after a crash; FAT32 and ext2 have no journal.

   </blockquote>
   </details>

21. **Which file system attribute stores the file type, size, and timestamps?** *[nipu bhai mcq 590]*  
   (a) File name  
   (b) File content  
   (c) File metadata  
   (d) File handle

   answer: c — File metadata  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) File metadata.** Metadata is "data about data": the information that describes a file, such as its type, size, owner, permissions and timestamps, kept separately from the file's actual contents.

   Every file has two parts:
   - The **content**: the real data, such as the text of a document or the pixels of a photo.
   - The **metadata**: details about the file that the OS needs to manage it — type, size, location of its blocks, owner, permissions, and the times it was created, modified and last accessed.

   In Unix-like systems most metadata is stored in the file's *inode*; in Windows NTFS it is stored in the file's record in the *Master File Table* (MFT). Commands like `ls -l` or `stat` (Linux) and the Properties window (Windows) show it.

   **Why the other options are wrong:**
   - (a) The file name is only one attribute; it is used to find the file, not to store size and timestamps.
   - (b) The file content is the data itself, not information about it.
   - (d) A file handle (file descriptor) is a temporary number a program gets when it opens a file.

   **Remember for the exam:**
   - Unix keeps three timestamps: *atime* (last access), *mtime* (last content change), *ctime* (last inode/metadata change).
   - The inode stores metadata and block pointers, but **not** the file name; the name is in the directory entry.
   - Common file attributes: name, identifier, type, location, size, protection, time/date/user ID.

   </blockquote>
   </details>

## Process Synchronization (8)

1. **Critical region is** *[nipu bhai mcq 560]*  
   (a) A part of the operating system which is not allowed to be accessed by any process.  
   (b) A set of instructions that access common shared resource which exclude one another in time.  
   (c) The portion of the main memory which can be accessed only by one process at a time.  
   (d) None of these

   answer: b — A set of instructions that access common shared resource which exclude one another in time.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A set of instructions that access common shared resource which exclude one another in time.** A critical region (critical section) is the part of a program that uses shared data, and only one process may run it at a time.

   When two or more processes share a variable, file or device, their code that touches that shared thing is called the *critical region* or *critical section*. If two processes run it at the same time, their steps can interleave and corrupt the data. This bug is called a *race condition*. So the OS or the program must make the critical regions *mutually exclusive in time*: while one process is inside, others must wait.

   The term also names a high-level language construct proposed by Brinch Hansen (`region v do S`), where the compiler guarantees that S runs with exclusive access to the shared variable v.

   **Why the other options are wrong:**
   - (a) It is not a forbidden part of the OS; processes do enter it, just one at a time.
   - (c) It is a piece of *code*, not a region of main memory.
   - (d) Option (b) is correct.

   **Remember for the exam (requirements of a critical-section solution):**

   | Requirement | Meaning |
   |---|---|
   | Mutual exclusion | At most one process in the critical section at a time |
   | Progress | If none is inside, a waiting process must be allowed in without endless delay |
   | Bounded waiting | A limit on how many times others can enter before a waiting process gets its turn |

   - Code structure: entry section → critical section → exit section → remainder section.
   - Tools: Peterson's algorithm, test-and-set, semaphores, mutex locks, monitors.

   </blockquote>
   </details>

2. **----is a high level abstraction over semaphore.** *[nipu bhai mcq 560]*  
   (a) Shared memory  
   (b) Message passing  
   (c) Monitor  
   (d) Mutual exclusion

   answer: c — Monitor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Monitor.** A monitor is a high-level synchronization construct that hides the low-level wait and signal operations of semaphores inside a safe, structured package.

   Semaphores work, but they are easy to misuse. Swapping a `wait()` and a `signal()`, or forgetting one, can cause a deadlock or break mutual exclusion, and such bugs are hard to find. A *monitor* (proposed by Hoare and Brinch Hansen) fixes this:
   - It groups the shared data and the procedures that use it into one module, like a class.
   - Only one process can be active inside the monitor at a time. The compiler adds the locking, so the programmer does not write it by hand.
   - For waiting inside the monitor it offers *condition variables* with operations `x.wait()` and `x.signal()`.

   Monitors can be implemented using semaphores, which is why they are called an abstraction over them. Java's `synchronized` methods and `wait()`/`notify()` are a monitor in practice.

   **Why the other options are wrong:**
   - (a) Shared memory is an inter-process communication (IPC) method, not a synchronization abstraction.
   - (b) Message passing is another IPC method.
   - (d) Mutual exclusion is a *requirement* (a goal), not a tool built over semaphores.

   **Remember for the exam:**
   - Semaphore: integer with atomic `wait()` (P) and `signal()` (V) — low level.
   - Mutex lock: binary lock with `acquire()` and `release()`.
   - Monitor: high level; mutual exclusion is automatic; uses condition variables.
   - If no process is waiting, `x.signal()` on a monitor condition has no effect, unlike semaphore `signal()`, which always increments the value.

   </blockquote>
   </details>

3. **At a particular time, the value of a counting semaphore is 10. It will become 7 after** *[nipu bhai mcq 560]*  
   1. 3 V operations
   2. 3P operations
   3. 5 V operations and 2 P operations.
   4. 13 P operations and 10 V operations

   (a) 1 and 2  
   (b) 2 and 3  
   (c) 2 and 4  
   (d) 4 only

   answer: c — 2 and 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2 and 4.** A P (wait) operation subtracts 1 from a counting semaphore and a V (signal) operation adds 1, so we need a net change of −3.

   A *counting semaphore* is an integer that counts available units of a resource.
   - **P** (from Dutch *proberen*, "to test") = `wait()` = value − 1.
   - **V** (from *verhogen*, "to increase") = `signal()` = value + 1.

   Start at 10 and check each choice:

   | Choice | Change | New value |
   |---|---|---|
   | 3 V operations | +3 | 13 |
   | 3 P operations | −3 | **7** |
   | 5 V and 2 P | +5 − 2 = +3 | 13 |
   | 13 P and 10 V | −13 + 10 = −3 | **7** |

   So the second and fourth choices give 7. (In choice 4 the value may go negative for a while; a negative value simply means that many processes are blocked. The final value is still 7.)

   **Why the other options are wrong:**
   - (a) The first choice (3 V) raises the value to 13.
   - (b) The third choice (5 V, 2 P) also gives 13.
   - (d) The second choice also gives 7, so "4 only" is incomplete.

   **Remember for the exam:**
   - Final value = initial value − (number of P) + (number of V).
   - A negative value −k means k processes are waiting on the semaphore.
   - A *binary semaphore* takes only 0 or 1 and works like a mutex lock.
   - Counting semaphores control access to a resource with several identical instances.

   </blockquote>
   </details>

4. **Semaphores are used to solve the problem of** *[nipu bhai mcq 561]*  
   1. Race condition
   2. Process synchronization
   3. Mutual exclusion

   (a) 1 and 2  
   (b) 2 and 3  
   (c) All of the above  
   (d) None of the above

   answer: c — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) All of the above.** Semaphores are a synchronization tool, and they are used to enforce mutual exclusion, which in turn prevents race conditions.

   A *semaphore* is an integer variable that is changed only by two atomic operations: `wait()` (P), which decreases it and blocks the caller if no unit is free, and `signal()` (V), which increases it and wakes a waiting process.

   How it solves each problem:
   - **Mutual exclusion**: a binary semaphore `mutex = 1` placed around a critical section (`wait(mutex)` ... `signal(mutex)`) lets only one process in at a time.
   - **Race condition**: a race condition happens when the result depends on the order in which processes touch shared data. Because the semaphore keeps the critical section exclusive, the race cannot happen.
   - **Process synchronization**: semaphores also enforce ordering, e.g. "statement S2 in P2 must run only after S1 in P1" by using a semaphore set to 0 that P1 signals after S1.

   So all three are valid uses. (Used wrongly, semaphores can still allow races or deadlock, but the question asks what they are *used for*.)

   **Why the other options are wrong:**
   - (a) and (b) each leave out a problem that semaphores do solve.
   - (d) Semaphores clearly solve these problems.

   **Remember for the exam:**
   - Semaphores were introduced by **Dijkstra** (1965).
   - Classic problems solved with semaphores: producer–consumer (bounded buffer), readers–writers, dining philosophers, sleeping barber.
   - Busy-waiting semaphores are called *spinlocks*.
   - Wrong order of `wait()` calls can cause **deadlock**; semaphores do not prevent deadlock by themselves.

   </blockquote>
   </details>

5. **Peterson's algorithm is the solution of which of the following problem.** *[nipu bhai mcq 561]*  
   (a) Deadlock  
   (b) Mutual exclusion  
   (c) Trashing  
   (d) Paging

   answer: b — Mutual exclusion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Mutual exclusion.** Peterson's algorithm is a software solution to the critical-section problem for two processes; it guarantees that only one of them is in its critical section at a time.

   Peterson's algorithm (Gary L. Peterson, 1981) uses two shared variables:
   - `flag[2]`: `flag[i] = true` means process i wants to enter.
   - `turn`: whose turn it is to go first when both want in.

   ```c
   flag[i] = true;
   turn = j;
   while (flag[j] && turn == j)
       ;
   /* critical section */
   flag[i] = false;
   ```

   Process i says "I want to enter" but politely gives the turn to j. It waits only if j also wants in and it is j's turn. Because `turn` can hold only one value, both processes can never pass the `while` loop together. This gives mutual exclusion, and it also satisfies *progress* and *bounded waiting*.

   **Why the other options are wrong:**
   - (a) Deadlock is handled by prevention, avoidance (Banker's algorithm) or detection, not by Peterson's algorithm.
   - (c) Thrashing (spelled "trashing" in the question) is a virtual-memory problem with too much paging.
   - (d) Paging is a memory-management scheme.

   **Remember for the exam:**
   - Peterson's algorithm: two processes only, pure software, uses busy waiting (wastes CPU).
   - It meets all three requirements: mutual exclusion, progress, bounded waiting.
   - Dekker's algorithm was the first correct software solution for two processes.
   - Bakery algorithm (Lamport) solves it for n processes.
   - On modern CPUs, instruction reordering can break it without memory barriers.

   </blockquote>
   </details>

6. **Semaphore is used for:** *[nipu bhai mcq 585]*  
   (a) Memory management  
   (b) Process synchronization  
   (c) Paging  
   (d) File handling

   answer: b — Process synchronization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Process synchronization.** A semaphore is a tool that makes processes take turns when they use a shared resource, so it is used for process synchronization.

   A *semaphore* is a simple integer variable that the operating system protects. Programs can change it only through two *atomic* operations (an atomic operation runs completely, with no interruption in the middle):

   - **wait(S)**, also called **P** or *down*: decreases S by 1. If no unit of the resource is free, the process is blocked (put to sleep) until one is.
   - **signal(S)**, also called **V** or *up*: increases S by 1 and wakes one waiting process, if any.

   A process calls `wait(S)` before it enters its *critical section* (the code that touches shared data) and `signal(S)` when it leaves. So only the allowed number of processes can be inside at once. This stops a *race condition*, where the final result depends on which process happens to run first.

   ![Four states of two processes P1 and P2 sharing a binary semaphore S: P1 enters the critical section and sets S to 0, P2 must wait, then P1 exits and sets S to 1 so P2 can enter](images/operating-system-semaphore-p1-p2-critical-section-states.webp)
   *Figure: A binary semaphore letting P1 and P2 enter the critical section one at a time. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **(a) Memory management** is done with paging, segmentation and the MMU, not semaphores.
   - **(c) Paging** is a memory-management scheme that splits memory into fixed-size pages and frames.
   - **(d) File handling** is the job of the file system (open, read, write, close).

   **Remember for the exam:**

   | Point | Fact |
   |---|---|
   | Inventor | Edsger W. Dijkstra (1965) |
   | Operations | wait / P / down and signal / V / up |
   | Binary semaphore | value only 0 or 1; used for mutual exclusion (like a lock) |
   | Counting semaphore | value 0 to n; controls n copies of a resource (e.g. 3 printers) |
   | Mutex vs semaphore | a mutex has an owner (only the locker can unlock); a semaphore has no owner |
   | Misuse | wrong order of wait() calls can cause deadlock |
   | Classic problems | producer-consumer, readers-writers, dining philosophers |

   </blockquote>
   </details>

7. **Critical section is used to:** *[nipu bhai mcq 586]*  
   (a) Access memory  
   (b) Handle interrupts  
   (c) Avoid race conditions  
   (d) Increase speed

   answer: c — Avoid race conditions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Avoid race conditions.** The critical section is the part of a program that uses shared data. Letting only one process run it at a time is how we avoid race conditions.

   A *race condition* happens when two or more processes read and change the same shared data at the same time, and the final result depends on the exact order in which they run. For example, two processes both read `count = 5`, both add 1, and both write back 6, so one update is lost.

   To prevent this, the code that touches the shared data is marked as the *critical section*. Each process follows a fixed pattern:

   - **Entry section:** ask for permission to enter (for example, lock a mutex or call `wait()` on a semaphore).
   - **Critical section:** use the shared resource.
   - **Exit section:** give the permission back (unlock or `signal()`).
   - **Remainder section:** the rest of the code.

   ![Block diagram of a process loop: entry section, then critical section, then exit section, then remainder section](images/operating-system-critical-section-entry-exit-block-diagram.webp)
   *Figure: The structure of a process around its critical section. Source: GeeksforGeeks.*

   Strictly speaking, the critical section is a piece of code, and it is the rule "only one process inside at a time" that avoids the race condition. Among the given options, (c) is the only one that matches.

   **Why the other options are wrong:**

   - **(a) Access memory:** any instruction can access memory; that is not the purpose of a critical section.
   - **(b) Handle interrupts:** that is done by interrupt service routines.
   - **(d) Increase speed:** a critical section makes others wait, so if anything it slows things down a little.

   **Remember for the exam:** a correct critical-section solution must satisfy three conditions:

   | Condition | Meaning |
   |---|---|
   | Mutual exclusion | at most one process is inside the critical section |
   | Progress | if the section is free, choosing the next process cannot be postponed forever |
   | Bounded waiting | there is a limit on how many times others can enter before a waiting process gets its turn (no starvation) |

   - Software solutions: Peterson's algorithm (2 processes), Dekker's algorithm, Bakery algorithm (n processes).
   - Hardware solutions: Test-and-Set, Compare-and-Swap, disabling interrupts.
   - OS tools: mutex locks, semaphores, monitors.

   </blockquote>
   </details>

8. **In operating systems, a semaphore is:** *[nipu bhai mcq 588]*  
   (a) A type of malware  
   (b) A signal mechanism  
   (c) A low-level programming language  
   (d) An I/O device driver

   answer: b — A signal mechanism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A signal mechanism.** A semaphore is a synchronization tool: processes use it to signal each other about when a shared resource is free.

   A *semaphore* is an integer variable shared by processes. It can be changed only by two atomic (uninterruptible) operations:

   - **wait(S)** (also P or down): decreases S. If the resource is not available, the calling process is blocked and put in a waiting queue.
   - **signal(S)** (also V or up): increases S and wakes one waiting process.

   So the semaphore works like a signal light: one process "signals" that it has finished with a resource, and a waiting process is allowed to go. This is why it is described as a *signalling mechanism*. Its main jobs are mutual exclusion (only one process in the critical section) and ordering (making process B wait until process A has finished a step).

   ```c
   wait(S);      /* entry: take permission */
   /* critical section: use shared data */
   signal(S);    /* exit: give permission back */
   ```

   **Why the other options are wrong:**

   - **(a) A type of malware:** malware is harmful software such as a virus or worm; a semaphore is a normal OS feature.
   - **(c) A low-level programming language:** low-level languages are machine code and assembly language.
   - **(d) An I/O device driver:** a device driver is software that lets the OS control a hardware device.

   **Remember for the exam:**

   - Proposed by **Edsger Dijkstra**; P and V come from Dutch words (*proberen* = to test, *verhogen* = to increase).
   - **Binary semaphore:** value 0 or 1, used like a lock. **Counting semaphore:** value 0 to n, for n copies of a resource.
   - A **mutex** is a locking mechanism with an owner; a **semaphore** is a signalling mechanism with no owner, so any process can call signal.
   - Busy-waiting semaphores are called **spinlocks**.
   - Bad use of semaphores can cause **deadlock**, **starvation** and **priority inversion**.

   </blockquote>
   </details>
