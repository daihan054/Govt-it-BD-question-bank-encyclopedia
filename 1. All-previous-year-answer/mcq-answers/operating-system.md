<!-- TOC START -->
**Table of Contents** — 7 subtopics · 153 questions

- [Process Management & Scheduling (47)](#process-management--scheduling-47)
  - [Process States & Scheduling (43)](#process-states--scheduling-43)
  - [Digital Logic Circuits (1)](#digital-logic-circuits-1)
  - [Virtual Memory & Paging (1)](#virtual-memory--paging-1)
  - [File System Mounting (1)](#file-system-mounting-1)
  - [OS Kernel Concept (1)](#os-kernel-concept-1)
- [OS Concepts & Multiprogramming (29)](#os-concepts--multiprogramming-29)
- [Virtual Memory & Paging (25)](#virtual-memory--paging-25)
- [Linux Commands & Administration (21)](#linux-commands--administration-21)
  - [Linux/UNIX Commands & Administration (18)](#linuxunix-commands--administration-18)
  - [Windows Networking Utilities (2)](#windows-networking-utilities-2)
  - [Database Roles & Privileges (1)](#database-roles--privileges-1)
- [Deadlock (14)](#deadlock-14)
- [File Systems & Disk Management (13)](#file-systems--disk-management-13)
- [Process Synchronization (4)](#process-synchronization-4)

<!-- TOC END -->

---

## Process Management & Scheduling (47)

### Process States & Scheduling (43)

1. **Which technique helps prevent starvation in priority scheduling?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Thrashing  
   B) Spooling  
   C) Aging  
   D) Swapping

   answer: C — Aging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Aging.** Aging slowly raises the priority of a process the longer it waits, so even a low-priority process finally gets the CPU.

   In priority scheduling the CPU always goes to the process with the highest priority. If high-priority processes keep arriving, a low-priority process may wait forever. This endless waiting is called **starvation** (or *indefinite blocking*). **Aging** fixes it: the OS adds a little priority to a waiting process at fixed intervals (for example, one level every 15 minutes). After enough waiting, its priority becomes high enough to run.

   Why the other options are wrong:
   - **A) Thrashing** – the system spends more time swapping pages in and out than doing real work. It is a memory problem, not a cure for starvation.
   - **B) Spooling** – putting jobs (like print jobs) on disk in a queue so a slow device can take them one by one.
   - **D) Swapping** – moving a whole process between main memory and disk to free memory.

   **Remember for the exam**

   | Problem | Cause | Fix |
   |---|---|---|
   | Starvation | Priority / SJF / SRTF keep skipping a process | Aging |
   | Convoy effect | FCFS: one long job holds up short jobs | Use SJF or RR |
   | Thrashing | Too many page faults | Working-set model, fewer processes |
   | Deadlock | Processes wait for each other in a cycle | Prevention, avoidance (Banker's), detection |

   </blockquote>
   </details>

2. **Which CPU scheduling algorithm may Cause starvation of low-priority processes?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) First-Come, First-Served (FCFS)  
   (b) Round Robin  
   (c) Shortest Remaining Time First with aging  
   (d) Priority Scheduling

   answer: d — Priority Scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Priority Scheduling.** It always picks the highest-priority process, so a low-priority process can be skipped again and again and may never run.

   **Starvation** means a ready process waits for the CPU forever, even though it is not deadlocked. In priority scheduling, if a steady stream of high-priority processes keeps arriving, the scheduler never reaches the low-priority one. The usual cure is **aging**: the longer a process waits, the higher its priority becomes, until it finally gets the CPU.

   Why the other options are wrong:
   - **(a) FCFS** – serves processes strictly in arrival order. Every process eventually reaches the front, so no starvation (only long waits due to the *convoy effect*).
   - **(b) Round Robin** – every process gets one time slice in turn, so everyone runs regularly.
   - **(c) SRTF with aging** – plain SRTF can starve long jobs, but the option says *with aging*, and aging is exactly what removes starvation.

   **Remember for the exam**

   | Algorithm | Preemptive? | Can starve? |
   |---|---|---|
   | FCFS | No | No |
   | SJF | No | Yes (long jobs) |
   | SRTF | Yes | Yes (long jobs) |
   | Priority | Either | Yes (low priority) |
   | Round Robin | Yes | No |
   | Multilevel Queue (fixed priority) | Yes | Yes (lower queues) |

   </blockquote>
   </details>

3. **Which of the following is private to each thread within a process?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Heap  
   (b) Global variables  
   (c) Code segment  
   (d) Stack

   answer: d — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Stack.** Each thread has its own stack, because each thread runs its own chain of function calls.

   A **thread** is the smallest unit of execution inside a process. All threads of one process live in the same address space, so they **share** the code segment, the global (data) variables, the heap and open files. But every thread is doing its own work at its own point in the program. So each thread must keep **privately**:
   - its own **stack** – local variables, function parameters and return addresses,
   - its own **registers**,
   - its own **program counter** (the address of the next instruction).

   ![Single-threaded process with one stack, one register set and one program counter, next to a multi-threaded process where code, data and files are shared but each thread has its own registers, stack and counter](images/operating-system-single-vs-multi-threaded-process.png)
   *Figure: Single-threaded vs multi-threaded process. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Heap** – memory from `malloc`/`new` belongs to the process; any thread holding the pointer can use it.
   - **(b) Global variables** – stored in the shared data segment, visible to all threads.
   - **(c) Code segment** – all threads run the same program code.

   **Remember for the exam**

   | Shared by all threads | Private to each thread |
   |---|---|
   | Code (text) | Stack |
   | Data / global variables | Registers |
   | Heap | Program counter |
   | Open files, signals | Thread ID, thread state |

   </blockquote>
   </details>

4. **Processes P1, P2 and P3 arrive at time 0 with burst times 6, 8, and 3 ms and run in FCFS order. The average waiting time is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) 14/3 ms  
   (b) 23/3 ms  
   (c) 17/3 ms  
   (d) 20/3 ms

   answer: d — 20/3 ms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 20/3 ms.** In FCFS the processes run in the order P1, P2, P3, and their waiting times are 0, 6 and 14 ms.

   **FCFS** (First-Come, First-Served) runs each process to the end, in arrival order. All three arrive at time 0, so each one waits for the total burst time of the processes before it. **Waiting time** = time spent in the ready queue before getting the CPU = start time − arrival time.

   Gantt chart:

   ```text
   | P1      | P2        | P3  |
   0         6           14    17
   ```

   | Process | Burst | Start | Finish | Waiting = Start − 0 |
   |---|---|---|---|---|
   | P1 | 6 | 0 | 6 | 0 |
   | P2 | 8 | 6 | 14 | 6 |
   | P3 | 3 | 14 | 17 | 14 |

   Average waiting time = (0 + 6 + 14) / 3 = **20/3 ≈ 6.67 ms**.

   Why the other options are wrong:
   - **(a) 14/3** – would need the waiting times to add up to 14.
   - **(b) 23/3** and **(c) 17/3** – do not match any order of these bursts in FCFS. (17 is the total finish time, not a waiting sum.)

   **Remember for the exam**
   - Turnaround time (TAT) = completion − arrival. Here TATs are 6, 14, 17, so average TAT = 37/3.
   - Waiting time = TAT − burst.
   - If the order were P3, P1, P2 (SJF), waits would be 0, 3, 9 → average 4 ms. SJF gives the minimum average waiting time.
   - A long job in front of short ones in FCFS causes the **convoy effect**.

   </blockquote>
   </details>

5. **Which CPU scheduling algorithm gives each process a fixed time quantum in turn?** *[nipu bhai mcq clouditorg exam], [Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) First-Come First-Served  
   (b) Shortest Job First  
   (c) Priority scheduling  
   (d) Round Robin

   answer: d — Round Robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Round Robin.** Round Robin gives every process a fixed piece of CPU time, called a *time quantum*, one after another in a circle.

   In **Round Robin (RR)** the ready queue is treated as a circular queue. The scheduler takes the first process and lets it run for at most one quantum (for example, 2 ms or 10 ms). If the process finishes earlier, it leaves. If not, a timer interrupt stops it (it is *preempted*) and it goes to the back of the ready queue. Then the next process gets its turn. RR was designed for **time-sharing** systems, where every user should get a quick response.

   ![Round Robin flowchart: pick a process from the ready queue, run it for one time quantum, and send it back to the ready queue if it has not finished](images/operating-system-round-robin-flowchart.webp)
   *Figure: Round Robin scheduling flow. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) FCFS** – runs each process to completion; no time slice.
   - **(b) Shortest Job First** – picks the process with the smallest burst time, not by turns.
   - **(c) Priority scheduling** – picks the process with the highest priority.

   **Remember for the exam**
   - RR is **preemptive** and **starvation-free**.
   - Very large quantum → RR behaves like **FCFS**.
   - Very small quantum → too many **context switches** (high overhead).
   - A good rule: about 80% of CPU bursts should be shorter than the quantum.
   - With n processes and quantum q, no process waits more than (n − 1) × q for its next turn.

   </blockquote>
   </details>

6. **Which scheduling algorithm always executes a fixed time slice?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority Scheduling

   answer: b — Round Robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Round Robin.** Round Robin lets each process run for one fixed time slice (the *time quantum*) and then moves on to the next process.

   **Round Robin (RR)** keeps the ready processes in a circular queue. A timer is set to the quantum. When the timer fires, the running process is stopped (preempted) and put at the tail of the queue, and the next process at the head gets the CPU. A process that needs less than one quantum simply finishes and leaves early. Because everyone gets a turn in a fixed cycle, RR is fair and is the basis of time-sharing systems.

   Why the other options are wrong:
   - **(a) FCFS** – a process keeps the CPU until it finishes; there is no time slice.
   - **(c) SJF** – chooses the job with the shortest burst; it does not slice time.
   - **(d) Priority Scheduling** – chooses by priority; a high-priority job may run as long as it needs.

   **Remember for the exam**

   | Algorithm | Picks next by | Preemptive? |
   |---|---|---|
   | FCFS | Arrival order | No |
   | SJF | Shortest burst | No |
   | SRTF | Shortest remaining time | Yes |
   | Priority | Highest priority | Either |
   | Round Robin | Turn + time quantum | Yes |

   - RR with a huge quantum = FCFS.
   - RR with a tiny quantum = too many context switches.

   </blockquote>
   </details>

7. **Which scheduling algorithm may cause starvation?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Round Robin  
   (b) FCFS  
   (c) Priority  
   (d) Multilevel Queue

   answer: c — Priority  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Priority.** Priority scheduling always serves the highest-priority process first, so low-priority processes may wait forever. This is the textbook example of starvation.

   **Starvation** happens when a process is ready to run but the scheduler keeps choosing other processes, so it never gets the CPU. In priority scheduling a constant flow of high-priority processes can keep a low-priority one waiting indefinitely. The standard cure is **aging**, which slowly raises the priority of a process the longer it waits.

   Why the other options are wrong (or weaker):
   - **(a) Round Robin** – every process gets a time slice in turn, so it cannot starve.
   - **(b) FCFS** – every process reaches the front of the queue in arrival order.
   - **(d) Multilevel Queue** – with *fixed* priority between queues, lower queues can starve too. But it starves because it is built on priority between queues, so the standard expected answer is **Priority**. (This option is a weaker second choice.)

   **Remember for the exam**
   - Algorithms that can starve: **Priority, SJF, SRTF, Multilevel Queue**.
   - Starvation-free: **FCFS, Round Robin**.
   - Fix for starvation: **Aging**.
   - Multilevel *Feedback* Queue can move a long-waiting process to a higher queue, which works like aging.

   </blockquote>
   </details>

8. **Which scheduling algorithm gives minimum average waiting time** *[Officer (IT) 2026 nipu bhai mcq 551], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) SJF.** Shortest Job First gives the minimum average waiting time for a given set of processes.

   **SJF** always picks the process with the smallest **burst time** (the CPU time it needs). Running short jobs first means fewer processes are kept waiting behind a long job. It can be proved that, if all burst times are known, moving a short job ahead of a long one always lowers the total waiting time. So SJF is **optimal** for average waiting time. Its preemptive form, **SRTF** (Shortest Remaining Time First), is optimal when processes arrive at different times.

   Why the other options are wrong:
   - **(a) FCFS** – a long job at the front makes all short jobs wait (the *convoy effect*).
   - **(b) Round Robin** – fair and responsive, but jobs are cut into slices, so average waiting time is usually higher.
   - **(d) Priority** – order depends on priority, not job length, so waiting time is not minimised.

   **Remember for the exam**
   - SJF = minimum average waiting time, but it needs burst times **in advance**, which the OS cannot know exactly. It predicts them with exponential averaging: $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$.
   - SJF and SRTF can **starve** long jobs.
   - RR gives the best **response time** in time-sharing systems.
   - FCFS is the simplest and is non-preemptive.

   </blockquote>
   </details>

9. **Which one of these is NOT shared by the same process's threads?** *[Officer (IT) 2026 nipu bhai mcq 552], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) Address Space  
   (b) Stack  
   (c) Message Queue  
   (d) File Descriptor Table

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Stack.** Every thread has its own stack; the other three items belong to the whole process and are shared.

   A **thread** is a path of execution inside a process. All threads of one process run in the same **address space** (the set of memory addresses the process can use), so they automatically share code, global data, the heap and OS resources such as open files and message queues. Each thread, however, calls its own functions in its own order. It therefore needs a private **stack** to hold its local variables and return addresses, plus its own registers and program counter.

   Why the other options are wrong:
   - **(a) Address Space** – the whole point of threads is that they share one address space.
   - **(c) Message Queue** – an OS resource owned by the process; every thread can use it.
   - **(d) File Descriptor Table** – open files belong to the process, so a file opened by one thread can be read by another.

   **Remember for the exam**
   - Private per thread: **stack, registers, program counter, thread ID, state**.
   - Shared: **code, data, heap, files, signals, address space**.
   - Creating and switching threads is cheaper than processes because the address space is not copied.
   - Threads are often called **lightweight processes (LWP)**.

   </blockquote>
   </details>

10. **Which of the following is an appropriate description of throughput in a computer system?** *[Senior Officer (IT) 2025 nipu bhai mcq 582], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) The time required to complete one process.  
   (b) The number of processes completed in a unit of time.  
   (c) The total CPU time spent per process.  
   (d) The ratio of busy to idle CPU time.

   answer: b — The number of processes completed in a unit of time.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The number of processes completed in a unit of time.** Throughput measures how much work the system finishes per second (or per hour).

   **Throughput** is a CPU-scheduling performance measure. If a system finishes 10 processes in 1 second, its throughput is 10 processes per second. Higher throughput means the system gets more work done. It depends on how long the processes are: with long jobs it may be one per hour, with short jobs many per second.

   Why the other options are wrong:
   - **(a) Time required to complete one process** – this is **turnaround time** (completion time − arrival time).
   - **(c) Total CPU time spent per process** – this is the **burst time** (or execution/service time).
   - **(d) Ratio of busy to idle CPU time** – this is close to **CPU utilization** (percentage of time the CPU is busy).

   **Remember for the exam**

   | Criterion | Meaning | Goal |
   |---|---|---|
   | CPU utilization | % of time CPU is busy | Maximise |
   | Throughput | Processes finished per unit time | Maximise |
   | Turnaround time | Completion − Arrival | Minimise |
   | Waiting time | Turnaround − Burst | Minimise |
   | Response time | First CPU time − Arrival | Minimise |

   </blockquote>
   </details>

11. **A real-time OS performs pre-emptive priority scheduling for tasks A and B, with A having higher priority. Which of the following is the action that the OS takes?** *[Senior Officer (IT) 2025 nipu bhai mcq 581], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) When A is launched during B's execution, B is put into a ready state and A executes.  
   (b) When A is launched during B's execution, B is put into a waiting state and A executes  
   (c) When B is launched during A's execution, A is put into a ready state and B executes.  
   (d) When B is launched during A's execution, A is put into a waiting state and B executes,

   answer: a — When A is launched during B's execution, B is put into a ready state and A executes.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) When A is launched during B's execution, B is put into a ready state and A executes.** In preemptive priority scheduling, a newly arrived higher-priority task takes the CPU at once, and the interrupted task goes back to the ready state.

   **Preemptive** means the OS can take the CPU away from a running task. In **priority scheduling** the CPU always goes to the highest-priority ready task. Here A has higher priority than B. If A arrives while B is running, the scheduler stops B and gives the CPU to A. B has not asked for I/O or any event; it is still able to run, so it moves to the **ready** state (the ready queue), not the waiting state. When A finishes or blocks, B continues.

   ![Five-state process model: New to Ready (admit), Ready to Running (dispatch), Running to Ready (time-out), Running to Blocked (event wait), Blocked to Ready (event occurs), Running to Exit (release)](images/operating-system-five-state-process-model.webp)
   *Figure: Five-state process model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b)** – B goes to *ready*, not *waiting*. The waiting (blocked) state is only for a process that waits for an event such as I/O.
   - **(c)** and **(d)** – B has lower priority, so launching B while A runs does **not** preempt A. B just waits in the ready queue.

   **Remember for the exam**
   - Running → Ready: preemption (higher-priority arrival or time quantum over).
   - Running → Waiting: process requests I/O or waits for an event.
   - Waiting → Ready: the I/O or event completes.
   - Real-time OSes (RTOS) mostly use **preemptive priority** scheduling so urgent tasks run immediately.

   </blockquote>
   </details>

12. **In a First-Come-First-Serve (FCFS) scheduling algorithm, which of the following is the correct combination of waiting times (in ms) for four processes P1–P4 having arrival and burst times as given?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) 0, 2, 4, 5  
   (b) 0, 4, 6, 14  
   (c) 0, 6, 8, 9  
   (d) 0, 8, 10, 11

   answer: a — 0, 2, 4, 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0, 2, 4, 5** (the book's key). The arrival/burst table from the original exam is missing in this entry, so the numbers cannot be rechecked here; the method below is how the waiting times are found.

   In **FCFS** (First-Come, First-Served) the processes run in order of arrival, each one to completion. For every process:

   - **Start time** = the later of (its arrival time) and (the finish time of the previous process).
   - **Finish time** = start time + burst time.
   - **Waiting time** = start time − arrival time (the same as turnaround time − burst time).

   The first process starts as soon as it arrives, so its waiting time is always **0**. That is why every option begins with 0. Later processes wait only for the part of the earlier bursts that runs after they arrive. Small waits like 2, 4, 5 mean the processes arrived spread out over time, not all at time 0.

   Example of the method (not the exam data): arrivals 0, 1, 2, 3 and bursts 3, 3, 2, 1 give starts 0, 3, 6, 8, so waits are 0, 2, 4, 5.

   Why the other options cannot be judged here: options (b), (c) and (d) would match a different arrival/burst table; without the original table only the book's key can be reported.

   **Remember for the exam**
   - FCFS is **non-preemptive** and uses a simple FIFO queue.
   - A long first job causes the **convoy effect** (high average waiting time).
   - Turnaround time = completion − arrival; waiting time = turnaround − burst.
   - FCFS never causes starvation.

   </blockquote>
   </details>

13. **Process control block includes:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Process ID  
   (b) Process state  
   (c) program counter  
   (d) all of the above

   answer: d — all of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the above.** The Process Control Block stores the process ID, the process state, the program counter and much more.

   A **Process Control Block (PCB)** is a data structure that the OS keeps for every process. It is the process's "identity card". When the OS stops one process and starts another (a **context switch**), it saves the old process's details in its PCB and later reloads them, so the process can continue exactly where it stopped. The OS keeps all PCBs in the **process table**.

   ![Process Control Block fields: process state, process ID, program counter, CPU registers, memory information, scheduling information and accounting information](images/operating-system-pcb-fields.webp)
   *Figure: Fields of a Process Control Block. Source: GeeksforGeeks.*

   Main fields of a PCB:
   - **Process ID (PID)** – a unique number for the process.
   - **Process state** – new, ready, running, waiting or terminated.
   - **Program counter** – address of the next instruction to run.
   - **CPU registers** – saved register values.
   - **Scheduling information** – priority, pointers to scheduling queues.
   - **Memory information** – page table or base/limit registers.
   - **Accounting information** – CPU time used, time limits.
   - **I/O status** – open files and allocated devices.

   Why the single options are incomplete: (a), (b) and (c) are each only one of the fields; the PCB holds all of them, so (d) is right.

   **Remember for the exam**
   - PCB is also called the **task control block**.
   - PCBs are kept in kernel memory, in the **process table**.
   - Context switch = save state into the old PCB + load state from the new PCB. It is pure overhead.

   </blockquote>
   </details>

14. **A zombie process in Unix is:** *[49th Special BCS nipu bhai mcq 580], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) a process whose parent has not acknowledged its exit status  
   (b) a process waiting for I/O  
   (c) a process stuck in deadlock  
   (d) a process in an infinite loop

   answer: a — a process whose parent has not acknowledged its exit status  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) a process whose parent has not acknowledged its exit status.** A zombie has finished running, but its entry stays in the process table until the parent reads its exit status.

   When a child process ends (by calling `exit()`), Unix does not delete it completely at once. It keeps a small entry in the **process table** that holds the child's PID and **exit status** (the value it returned). The parent is expected to collect that status with `wait()` or `waitpid()`. Until it does, the dead child is a **zombie** (state `Z` in `ps`, shown as `<defunct>`). It uses no CPU or memory, only a process-table slot. Once the parent calls `wait()`, the entry is removed ("reaped").

   Why the other options are wrong:
   - **(b) waiting for I/O** – that is a normal **blocked/waiting** process, still alive.
   - **(c) stuck in deadlock** – a deadlocked process is alive but waiting forever for a resource.
   - **(d) infinite loop** – such a process is alive and using CPU; a zombie has already terminated.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Zombie | Child finished, parent has not called `wait()` |
   | Orphan | Parent finished first while child still runs; `init`/`systemd` (PID 1) adopts it |
   | Reaping | Parent reads exit status with `wait()`, entry removed |

   - Too many zombies can fill the process table, so no new process can be created.
   - Prevent zombies by calling `wait()`, handling `SIGCHLD`, or ignoring `SIGCHLD`.

   </blockquote>
   </details>

15. **A process needs I/O operations, it switches to _____** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Ready  
   (b) Running  
   (c) Waiting (Blocked)  
   (d) Terminated

   answer: c — Waiting (Blocked)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Waiting (Blocked).** A running process that asks for I/O cannot continue until the I/O finishes, so the OS moves it to the waiting (blocked) state and gives the CPU to another process.

   A process moves between states during its life. When it is **running** and needs data from a disk, keyboard or network, the I/O device is much slower than the CPU. Instead of letting the CPU sit idle, the OS puts the process into the **waiting** (also called **blocked**) state and runs another ready process. When the I/O completes, the device sends an interrupt and the process moves to **ready**. It goes back to **running** only when the scheduler picks it again.

   ![Five-state process model: New to Ready (admit), Ready to Running (dispatch), Running to Ready (time-out), Running to Blocked (event wait), Blocked to Ready (event occurs), Running to Exit (release)](images/operating-system-five-state-process-model.webp)
   *Figure: Five-state process model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Ready** – a ready process has everything it needs except the CPU. A process waiting for I/O is not ready.
   - **(b) Running** – it cannot keep running, because it needs the I/O result first.
   - **(d) Terminated** – the process has not finished; it will continue after the I/O.

   **Remember for the exam**
   - New → Ready: admitted by the long-term scheduler.
   - Ready → Running: dispatched by the short-term (CPU) scheduler.
   - Running → Ready: interrupt or time quantum over.
   - Running → Waiting: I/O request or event wait.
   - Waiting → Ready: I/O or event completed (never directly to Running).
   - Running → Terminated: process finishes.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 12.** Running the processes in priority order P2 → P5 → P1 → P3 → P4 gives turnaround times 1, 6, 16, 18 and 19, whose average is 60 / 5 = 12.

   In **non-preemptive priority scheduling** the CPU goes to the ready process with the highest priority (here a lower number means higher priority), and that process runs until it finishes. All processes arrive at time 0, so we just sort them by priority. **Turnaround time (TAT)** = completion time − arrival time = completion time here.

   Gantt chart:

   ```text
   | P2 | P5    | P1         | P3 | P4 |
   0    1       6            16   18   19
   ```

   | Process | Priority | Burst | Completion | TAT |
   |---|---|---|---|---|
   | P2 | 1 | 1 | 1 | 1 |
   | P5 | 2 | 5 | 6 | 6 |
   | P1 | 3 | 10 | 16 | 16 |
   | P3 | 4 | 2 | 18 | 18 |
   | P4 | 5 | 1 | 19 | 19 |

   Total TAT = 1 + 6 + 16 + 18 + 19 = 60 → average TAT = **12**.

   Why the other options are wrong:
   - **(a) 10**, **(b) 8.6** and **(d) 9.2** – none of them matches the correct calculation. Do not confuse TAT with the average **waiting time**, which is (0 + 1 + 6 + 16 + 18) / 5 = 41 / 5 = 8.2.

   **Remember for the exam**
   - Waiting time = TAT − burst. Here average waiting time = 8.2.
   - Total of all bursts = 19 = finish time of the last process (no idle time).
   - Priority scheduling can starve low-priority processes; fix with **aging**.

   </blockquote>
   </details>

17. **c) CPU Scheduling কি? ২টি CPU Scheduling algorithm এর নাম লিখুন।** *[Titas Gas Sub-Assistant Engineer 24.05.2024 compact it 449 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** CPU scheduling is the job of the operating system that decides which process in the ready queue gets the CPU next. Two CPU scheduling algorithms are **First Come First Served (FCFS)** and **Round Robin (RR)**.

   A **process** is a program in execution. Many processes may be ready to run, but one CPU core can run only one at a time. The ready processes wait in the **ready queue**, and the **CPU scheduler** (short-term scheduler) picks one of them. The **dispatcher** then gives the CPU to that process. Good scheduling keeps the CPU busy and keeps waiting time and response time low.

   ![Processes P1, P2, P3 wait in the ready queue; the scheduler picks one and the CPU runs P1](images/operating-system-ready-queue-scheduler-cpu.webp)
   *Figure: The scheduler picks a process from the ready queue for the CPU. Source: GeeksforGeeks.*

   The two algorithms:

   - **FCFS** – the process that arrives first runs first, until it finishes (non-preemptive). Simple, but a long job can make short jobs wait (the *convoy effect*).
   - **Round Robin** – each process gets a fixed small time slice (*time quantum*); when it runs out, the process goes to the back of the queue (preemptive). Good for time-sharing systems.

   **Remember for the exam**

   | Algorithm | Preemptive? | Starvation? | Key point |
   |---|---|---|---|
   | FCFS | No | No | Convoy effect |
   | SJF | No | Yes | Minimum average waiting time |
   | SRTF | Yes | Yes | Preemptive SJF |
   | Priority | Either | Yes (fix: aging) | Highest priority first |
   | Round Robin | Yes | No | Time quantum; fair |
   | Multilevel queue | Either | Possible | Separate queues by process type |

   - Criteria: CPU utilisation, throughput, turnaround time, waiting time, response time.

   </blockquote>
   </details>

18. **Which scheduling algorithm may cause starvation? [ কোন শিডিউলিং অ্যালগরিদমে স্টারভেশন (Starvation) হতে পারে? ]** *[Combined Bank Assistant Programmer 15.02.2024 bitbox it book 350 (ET: ANZA)]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Priority Scheduling  
   (d) FIFO

   answer: c — Priority Scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Priority Scheduling.** In priority scheduling the CPU always goes to the highest-priority process. If high-priority processes keep arriving, a low-priority process may wait forever — this is called *starvation*.

   **What starvation is:** *starvation* (also called *indefinite blocking*) happens when a ready process never gets the CPU because others are always chosen ahead of it. It is most likely on a busy system.

   **The fix — aging:** *aging* slowly raises the priority of a process the longer it waits. In time even the lowest-priority process becomes the highest and gets to run. For example, raise a waiting process's priority by 1 every 15 minutes.

   **Why the other options are wrong:**

   - (a) FCFS (First Come, First Served) — processes run strictly in arrival order, so every process eventually reaches the front. No starvation (though short jobs may wait long behind a long one — the *convoy effect*).
   - (b) Round Robin — every process gets a fixed time slice (*time quantum*) in turn, so no one is left out.
   - (d) FIFO — another name for FCFS; no starvation.

   **Remember for the exam:**

   | Algorithm | Preemptive? | Starvation possible? | Key point |
   |---|---|---|---|
   | FCFS / FIFO | No | No | Convoy effect |
   | SJF | No | Yes (long jobs) | Minimum average waiting time |
   | SRTF | Yes | Yes (long jobs) | Preemptive SJF |
   | Priority | Either | **Yes** | Fixed by **aging** |
   | Round Robin | Yes | No | Time quantum; good for time-sharing |
   | Multilevel Queue | Yes | Yes | Fixed queues by type |
   | Multilevel Feedback Queue | Yes | Reduced | Processes move between queues |

   </blockquote>
   </details>

19. **Which of the following scheduling algorithm is non preemptive?** *[NPCBL Executive Trainee (Software) 2023 compact it 37 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 552], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) Shortest Job First  
   (b) FCFS  
   (c) Rounf Robin  
   (d) Priority Scheduling

   answer: b — FCFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) FCFS.** First-Come, First-Served is always non-preemptive: once a process gets the CPU, it keeps it until it finishes or blocks for I/O.

   **Non-preemptive** scheduling never forcibly takes the CPU away from a running process. **Preemptive** scheduling can stop a running process (for example, when a time slice ends or a more important process arrives). FCFS simply serves processes in arrival order and never interrupts them, so it is the purely non-preemptive algorithm in this list.

   Why the other options are weaker or wrong:
   - **(a) Shortest Job First** – the basic SJF is also non-preemptive, but SJF has a preemptive form (SRTF), so it is not *always* non-preemptive. This makes the question a little ambiguous; the standard key is FCFS.
   - **(c) Round Robin** – always preemptive; a process is stopped when its time quantum ends.
   - **(d) Priority Scheduling** – can be preemptive or non-preemptive.

   **Remember for the exam**

   | Algorithm | Preemptive? |
   |---|---|
   | FCFS | Always non-preemptive |
   | SJF | Non-preemptive (preemptive version = SRTF) |
   | SRTF | Preemptive |
   | Priority | Both versions exist |
   | Round Robin | Always preemptive |
   | Multilevel Feedback Queue | Preemptive |

   </blockquote>
   </details>

20. **Time during which a job is processed by the Computer is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) Delay time  
   (খ) Real time  
   (গ) Execution time  
   (ঘ) Process time

   answer: গ — Execution time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Execution time.** Execution time (also called run time or CPU/service time) is the time during which the computer is actually processing the job.

   When a job is in the computer, it spends time in different ways: waiting in queues, waiting for I/O, and actually being processed by the CPU. Only the last part is the **execution time**. In CPU scheduling this is called the **burst time**. It is different from compile time (when the program is translated) and from elapsed (wall-clock) time, which also includes waiting.

   Why the other options are wrong:
   - **(ক) Delay time** – time a job is held up or waiting, not processed.
   - **(খ) Real time** – describes systems that must respond within a strict deadline, or wall-clock time; it is not the processing time of a job.
   - **(ঘ) Process time** – not a standard term for this; the accepted term in textbooks and exam keys is execution time.

   **Remember for the exam**
   - Burst time / execution time: CPU time a process needs.
   - Waiting time: time in the ready queue.
   - Turnaround time: completion − arrival (execution + waiting + I/O time).
   - Response time: arrival → first time on the CPU.
   - Elapsed (wall-clock) time = user time + system time + time spent not running.

   </blockquote>
   </details>

21. **In Unix operating system, which system call is used for creating a new process?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Exec()  
   b) Create Process ()  
   c) Fork ()  
   d) None of them

   answer: c — Fork ()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Fork ().** In Unix, `fork()` is the system call that creates a new process.

   A **system call** is the way a program asks the OS kernel to do something for it. `fork()` makes a copy of the calling process. The original is the **parent** and the copy is the **child**. Both continue from the next line after `fork()`. The return value tells them apart:
   - **0** in the child,
   - **the child's PID** (a positive number) in the parent,
   - **−1** if creation failed.

   ```c
   pid_t pid = fork();
   if (pid == 0)      printf("child\n");
   else if (pid > 0)  printf("parent\n");
   ```

   Why the other options are wrong:
   - **a) Exec()** – does not create a process. It *replaces* the current process's program with a new one, keeping the same PID. It is usually called by the child after `fork()`.
   - **b) Create Process ()** – `CreateProcess()` is the **Windows** API, not Unix.
   - **d) None of them** – wrong, since `fork()` is correct.

   **Remember for the exam**
   - n `fork()` calls in a row → 2^n processes in total (2^n − 1 children).
   - `wait()` makes the parent wait for the child; it prevents **zombies**.
   - `exit()` ends a process; `getpid()` / `getppid()` return own / parent PID.
   - `vfork()` creates a child that shares the parent's memory until it calls `exec()`.

   </blockquote>
   </details>

22. **Which of the following Process scheduling algorithm is highly improbable to be implemented?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 938]*  
   (a) FCFS Scheduling  
   (b) Priority Scheduling  
   (c) Shortest Job First Scheduling  
   (d) None of the above

   answer: c — Shortest Job First Scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Shortest Job First Scheduling.** SJF needs to know how long each process will use the CPU *before* it runs, and the OS cannot know this exactly, so true SJF cannot really be implemented.

   **SJF** picks the process with the smallest next **CPU burst** (the length of time it will use the CPU). It is optimal: it gives the minimum average waiting time. But the length of the next burst is in the future. The OS can only **guess** it from past behaviour, usually with *exponential averaging*: $\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$, where $t_n$ is the last real burst and $\tau_n$ the last guess. So in practice SJF is only approximated. It is mainly used as a yardstick to compare other algorithms, and in long-term (batch) scheduling, where users give a time limit.

   Why the other options are wrong:
   - **(a) FCFS** – easy to build with a FIFO queue.
   - **(b) Priority Scheduling** – easy; the OS just stores a priority number for each process.
   - **(d) None of the above** – wrong because SJF is the impractical one.

   **Remember for the exam**
   - SJF = optimal average waiting time, but **burst time unknown in advance**.
   - Preemptive SJF = **SRTF** (Shortest Remaining Time First).
   - SJF and SRTF can **starve** long jobs.
   - Prediction formula: exponential averaging with $0 \le \alpha \le 1$ (often 0.5).

   </blockquote>
   </details>

23. **Which one of the following statements is true with respect to Printer Daemon process?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 930]*  
   (a) The printer daemon of Operating System runs in kernel mode.  
   (b) Jobs in the printer daemon queue cannot be removed once inserted.  
   (c) Printer daemon application runs only when it is printing.  
   (d) Printer daemon runs as a service in Operating System

   answer: d — Printer daemon runs as a service in Operating System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Printer daemon runs as a service in Operating System.** A daemon is a background service process, and the printer daemon (for example, `lpd` or `cupsd`) keeps running in the background waiting for print jobs.

   A **daemon** is a program that runs in the background, without a user sitting at it, and provides a service to other programs. In Unix/Linux daemon names usually end in **d**: `lpd` (line printer daemon), `cupsd`, `crond`, `sshd`, `httpd`. The printer daemon takes print jobs, keeps them in a **spool** (a queue on disk), and sends them to the printer one by one.

   Why the other options are wrong:
   - **(a) runs in kernel mode** – daemons are ordinary user-level processes. They run in **user mode** and use system calls to talk to the kernel.
   - **(b) jobs cannot be removed** – jobs can be cancelled from the queue, for example with `lprm` or `cancel`.
   - **(c) runs only when printing** – it starts at boot and keeps running, waiting for new jobs, even when nothing is printing.

   **Remember for the exam**
   - Daemon = background service process (Windows calls them **services**).
   - **Spooling** (Simultaneous Peripheral Operations On-Line) puts jobs for a slow device into a disk queue; the print spooler is the classic example.
   - `crond` runs scheduled jobs, `sshd` serves SSH logins, `httpd` serves web pages.
   - A daemon has no controlling terminal and is often a child of `init`/`systemd`.

   </blockquote>
   </details>

24. **A job which is schedule to run periodically at fixed times or intervals is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 99 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 924]*  
   (a) Batch Job  
   (b) Cron job  
   (c) Shell Script  
   (d) None of the above

   answer: b — Cron job  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Cron job.** A cron job is a command that the `cron` daemon runs automatically at fixed times, dates or intervals.

   **cron** is a background service (daemon) in Unix/Linux. Each user can keep a **crontab** (cron table) file, edited with `crontab -e`. Every line in it has five time fields followed by the command:

   ```text
   MIN HOUR DAY-OF-MONTH MONTH DAY-OF-WEEK  COMMAND
   30  2    *            *     *            /home/user/backup.sh
   ```

   The example runs a backup script every day at 02:30. The cron daemon checks the crontab files every minute and runs any job whose time matches.

   Why the other options are wrong:
   - **(a) Batch job** – a group of jobs run together without user interaction, but not necessarily at repeating fixed times. (In Unix the `batch` command runs a job when system load is low.)
   - **(c) Shell Script** – just a file of shell commands; it runs only when someone or something starts it.
   - **(d) None of the above** – wrong, since cron job is correct.

   **Remember for the exam**
   - `crontab -e` edit, `crontab -l` list, `crontab -r` remove.
   - Field ranges: minute 0–59, hour 0–23, day 1–31, month 1–12, weekday 0–7 (0 and 7 = Sunday).
   - `*` means "every"; `*/5` in the minute field means "every 5 minutes".
   - `at` runs a job **once** at a given time; cron runs it **repeatedly**.
   - Windows equivalent: **Task Scheduler**.

   </blockquote>
   </details>

25. **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Share the same address space  
   b) Simultaneous access to multiple application  
   c) Low cost communication  
   d) Difficulty in managing concurrency

   answer: d — Difficulty in managing concurrency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Difficulty in managing concurrency.** When many threads share the same data, keeping them from interfering with each other is hard, so concurrency is the main disadvantage of multithreading.

   **Multithreading** means one process runs several threads at the same time. The threads share the process's memory (the same **address space**). This brings big benefits, but the sharing is also the danger. If two threads update the same variable at the same time, the result can depend on timing; this bug is a **race condition**. To stop it, programmers use locks, mutexes and semaphores. Wrong use of locks can cause **deadlock** (threads wait for each other forever). Such bugs appear only sometimes, so they are very hard to test and debug.

   Why the other options are wrong (they are advantages):
   - **a) Share the same address space** – lets threads use the same data without copying; this is *resource sharing*, a benefit.
   - **b) Simultaneous access to multiple application** – doing several tasks at once keeps the program responsive; a benefit.
   - **c) Low cost communication** – threads talk through shared memory without costly system calls; a benefit (*economy*).

   **Remember for the exam**

   | Benefits of multithreading | Problems of multithreading |
   |---|---|
   | Responsiveness | Race conditions |
   | Resource sharing | Deadlock |
   | Economy (cheap to create and switch) | Hard to test and debug |
   | Uses multi-core CPUs (scalability) | One bad thread can crash the whole process |

   </blockquote>
   </details>

26. **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 987]*  
   (a) Share the same address space  
   (b) Low cost communication  
   (c) Simultaneous access to multiple applications  
   (d) Difficulty in managing concurrency

   answer: d — Difficulty in managing concurrency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Difficulty in managing concurrency.** When many threads share the same data, keeping them from interfering with each other is hard, so concurrency is the main disadvantage of multithreading.

   **Multithreading** means one process runs several threads at the same time. The threads share the process's memory (the same **address space**). This brings big benefits, but the sharing is also the danger. If two threads update the same variable at the same time, the result can depend on timing; this bug is a **race condition**. To stop it, programmers use locks, mutexes and semaphores. Wrong use of locks can cause **deadlock** (threads wait for each other forever). Such bugs appear only sometimes, so they are very hard to test and debug.

   Why the other options are wrong (they are advantages):
   - **(a) Share the same address space** – lets threads use the same data without copying; this is *resource sharing*, a benefit.
   - **(b) Low cost communication** – threads talk through shared memory without costly system calls; a benefit (*economy*).
   - **(c) Simultaneous access to multiple applications** – doing several tasks at once keeps the program responsive; a benefit.

   **Remember for the exam**

   | Benefits of multithreading | Problems of multithreading |
   |---|---|
   | Responsiveness | Race conditions |
   | Resource sharing | Deadlock |
   | Economy (cheap to create and switch) | Hard to test and debug |
   | Uses multi-core CPUs (scalability) | One bad thread can crash the whole process |

   </blockquote>
   </details>

27. **The time needs from the process arrival to the completion of that process is called** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) Waiting time  
   b) Response time  
   c) Turnaround time  
   d) Throughput

   answer: c — Turnaround time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Turnaround time.** Turnaround time is the total time from when a process arrives until it completes.

   **Turnaround time (TAT)** = completion time − arrival time. It includes everything the process goes through: waiting in the ready queue, running on the CPU, and waiting for I/O. For example, if a process arrives at 2 ms and finishes at 15 ms, its turnaround time is 13 ms. Scheduling algorithms try to keep the average turnaround time low.

   Why the other options are wrong:
   - **a) Waiting time** – only the time spent waiting in the ready queue (TAT − burst time).
   - **b) Response time** – the time from arrival until the process gets the CPU for the **first** time. It matters in interactive systems.
   - **d) Throughput** – the number of processes completed per unit of time, not the time of one process.

   **Remember for the exam**

   | Term | Formula |
   |---|---|
   | Turnaround time | Completion − Arrival |
   | Waiting time | Turnaround − Burst |
   | Response time | First run − Arrival |
   | Throughput | Processes done ÷ time |

   - For FCFS and non-preemptive algorithms, response time = waiting time.
   - SJF minimises average waiting (and turnaround) time.

   </blockquote>
   </details>

28. **Which is not the state of a process in an Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) New  
   b) Sleep  
   c) Terminated  
   d) Ready

   answer: b — Sleep  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Sleep.** The standard process states are New, Ready, Running, Waiting (Blocked) and Terminated. "Sleep" is not one of the standard state names.

   A **process** is a program in execution. In the classic **five-state model**, it moves through:
   - **New** – being created.
   - **Ready** – loaded in memory, waiting for the CPU.
   - **Running** – its instructions are being executed.
   - **Waiting / Blocked** – waiting for I/O or some event.
   - **Terminated (Exit)** – finished.

   ![Five-state process model: New to Ready (admit), Ready to Running (dispatch), Running to Ready (time-out), Running to Blocked (event wait), Blocked to Ready (event occurs), Running to Exit (release)](images/operating-system-five-state-process-model.webp)
   *Figure: Five-state process model. Source: GeeksforGeeks.*

   Why the other options are wrong: **a) New**, **c) Terminated** and **d) Ready** are all standard states in the five-state model.

   Note: Linux tools such as `ps` describe a blocked process as "sleeping" (`S` or `D`), but that is just Linux's name for the waiting state. In textbook terms the state is called waiting/blocked, so "Sleep" is the expected answer.

   **Remember for the exam**
   - Seven-state model adds **Suspend Ready** and **Suspend Blocked** (process swapped out to disk).
   - Only one process per CPU can be **Running** at a time.
   - The **PCB** stores the current state of each process.
   - Long-term scheduler: New → Ready. Short-term scheduler: Ready → Running. Medium-term scheduler: suspend/resume (swapping).

   </blockquote>
   </details>

29. **A common representation of process scheduling is -** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Static diagram  
   (b) Scheduling queues  
   (c) Queuing diagram  
   (d) Process control block

   answer: c — Queuing diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Queuing diagram.** Operating-system textbooks (Silberschatz/Galvin) state that a common way to show process scheduling is a *queueing diagram*.

   A **queueing diagram** draws each queue as a rectangle and each resource (CPU, I/O device) as a circle. Arrows show how processes move. A new process enters the **ready queue**, waits there until the CPU is given to it (dispatch), and then may:
   - issue an I/O request and go to an **I/O (device) queue**,
   - create a child process and wait for it,
   - be removed by an interrupt or time-slice expiry and go back to the ready queue.

   So the diagram shows the whole flow of processes between queues and resources at a glance.

   Why the other options are wrong:
   - **(a) Static diagram** – not an OS term for scheduling.
   - **(b) Scheduling queues** – these are the *things* drawn in the diagram (job queue, ready queue, device queues), not the representation itself.
   - **(d) Process control block** – the data structure that stores one process's information; it does not represent scheduling flow.

   **Remember for the exam**
   - **Job queue** – all processes in the system.
   - **Ready queue** – processes in main memory, ready to run.
   - **Device queue** – processes waiting for a particular I/O device.
   - Queues are usually stored as **linked lists of PCBs**.
   - Long-term, short-term and medium-term schedulers move processes between these queues.

   </blockquote>
   </details>

30. **The scheduling queue is generally stored as-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) A liner array  
   (b) A stack  
   (c) A linked list  
   (d) A tree

   answer: c — A linked list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A linked list.** A scheduling queue such as the ready queue is generally stored as a linked list of PCBs.

   Each process is represented by a **PCB** (Process Control Block). The queue has a **header** that points to the first and last PCB, and each PCB has a pointer field to the next PCB in the queue. Processes join and leave queues all the time, and the scheduler may take a process from the middle (for example, by priority). A **linked list** allows inserting and removing a PCB just by changing pointers, with no shifting of data and no fixed size limit.

   Why the other options are wrong:
   - **(a) A linear array** – has a fixed size, and removing an element from the middle needs shifting other elements.
   - **(b) A stack** – works last-in, first-out, which would let the newest process run first and starve older ones.
   - **(d) A tree** – possible for special schedulers (Linux CFS uses a red-black tree), but it is not the *general* textbook answer.

   **Remember for the exam**
   - Ready queue = linked list of PCBs with head and tail pointers.
   - FCFS ready queue = a FIFO queue.
   - Priority queues can be built with a heap or sorted list.
   - Linux's Completely Fair Scheduler (CFS) uses a **red-black tree** ordered by virtual runtime.

   </blockquote>
   </details>

31. **To execute a program, an OS creates a number of ________, each one for, running a different program.** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) Processors  
   (b) Threads  
   (c) Virtual processors  
   (d) Kernel

   answer: c — Virtual processors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Virtual processors.** To run several programs, the OS creates a number of *virtual processors*, one for each program, and shares the single real CPU among them.

   A real computer may have only one CPU, yet many programs seem to run at the same time. The OS does this by giving each running program its own **virtual processor** – in practice a **process**. Each process has its own program counter, registers and memory, so it behaves as if it owns a whole CPU. The OS keeps these virtual processors in a **process table** and switches the real CPU between them very quickly (a **context switch**). This idea is called **CPU virtualization** or *time sharing*. This sentence comes from Tanenbaum & van Steen's *Distributed Systems* chapter on processes.

   Why the other options are wrong:
   - **(a) Processors** – the OS cannot create real hardware processors; it can only share the ones that exist.
   - **(b) Threads** – a thread runs inside a process; the OS creates a process (virtual processor) to run a program, and threads are a finer split inside it.
   - **(d) Kernel** – there is only one kernel, the core of the OS; it is not created per program.

   **Remember for the exam**
   - Process = virtual processor = program in execution.
   - Concurrency transparency: processes sharing a CPU do not notice each other.
   - Context switching between processes is costly (save/restore registers, change memory maps); threads make it cheaper.

   </blockquote>
   </details>

32. **The maximum number of processes that can be in ready state in computer system with n CPU's is—** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013], [nipu bhai mcq clouditorg exam]*  
   A) n  
   B) \text{n}^2  
   C) 2n  
   D) independent of n

   answer: D — independent of n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) independent of n.** The number of CPUs limits how many processes can be *running*, not how many can be *ready*.

   A process in the **ready** state is in main memory and has everything it needs except the CPU. It waits in the **ready queue**. With n CPUs, at most **n** processes can be in the **running** state at the same moment (one per CPU). But the ready queue can hold any number of waiting processes; its length depends on how many processes exist and on memory, not on n. This is GATE CS 2015 (Set 3), and its accepted answer is "independent of n".

   Why the other options are wrong:
   - **A) n** – this is the maximum number of **running** processes, not ready ones.
   - **B) n²** and **C) 2n** – no rule ties the ready queue size to these values.

   **Remember for the exam**

   | State | Maximum with n CPUs |
   |---|---|
   | Running | n |
   | Ready | Independent of n (any number) |
   | Waiting / Blocked | Independent of n |

   - Minimum number of running processes can be 0 (all CPUs idle).
   - The number of processes in memory is the **degree of multiprogramming**, controlled by the long-term scheduler.

   </blockquote>
   </details>

33. **In UNIX, processes that have finished execution but have not yet had their status collected are known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*  
   A) Sleeping processes  
   B) Stopped processes  
   C) Zombie processes  
   D) Orphan processes

   answer: C — Zombie processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Zombie processes.** A zombie is a process that has finished running, but its entry still sits in the process table because its parent has not yet read its exit status.

   When a child process ends, UNIX keeps a small record of it: its process ID (PID) and its *exit status* (the value that tells how it ended). The parent collects this record by calling `wait()` or `waitpid()`. Until the parent does that, the dead child is a "zombie" — it uses no CPU and no memory for code, but it still holds a slot in the process table. In `ps` output it shows the state `Z` and the word `<defunct>`. If many zombies pile up, the system can run out of PIDs.

   Why the other options are wrong:
   - **A) Sleeping processes** are alive. They are waiting for an event, such as I/O, and will run again.
   - **B) Stopped processes** are alive but paused, for example by `SIGSTOP` or Ctrl+Z.
   - **D) Orphan processes** are still running, but their parent has already died. The `init` process (PID 1) adopts them.

   **Remember for the exam**

   | Term | Is it still running? | What happens to it |
   |---|---|---|
   | Zombie | No, finished | Removed when the parent calls `wait()` |
   | Orphan | Yes | Adopted by `init` / `systemd` (PID 1) |
   | Daemon | Yes, in background | Service process with no terminal |

   - A zombie cannot be killed with `kill -9`, because it is already dead. Kill or fix the parent instead.
   - If the parent of a zombie dies, `init` adopts the zombie and reaps it.

   </blockquote>
   </details>

34. **Which of the following process scheduling algorithm may lead to starvation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1017]*  
   A) FIFO  
   B) Round Robin  
   C) Shortest Job Next  
   D) None of these

   answer: C — Shortest Job Next  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Shortest Job Next.** Shortest Job Next (SJN, also called Shortest Job First, SJF) always picks the shortest waiting job, so a long job can keep waiting forever if short jobs keep arriving.

   *Starvation* means a ready process waits for the CPU for an unbounded time because the scheduler keeps choosing other processes. In SJN, the choice is based only on burst time (the CPU time a job needs). Imagine one 50 ms job in the queue. Every few milliseconds a new 2 ms job arrives. Each time the CPU becomes free, the scheduler picks a 2 ms job, and the 50 ms job never gets its turn. The standard fix is *aging*: the longer a process waits, the higher its priority becomes, so it is eventually chosen.

   Why the other options are wrong:
   - **A) FIFO** (First In First Out, same as FCFS) serves jobs strictly in arrival order. Every job reaches the front of the queue sooner or later, so no job starves. It can cause the *convoy effect* (short jobs stuck behind a long one), which is slow but not starvation.
   - **B) Round Robin** gives every process a fixed time slice in turn, so every process gets the CPU regularly.
   - **D) None of these** is wrong because SJN can starve.

   **Remember for the exam**

   | Algorithm | Preemptive? | Starvation possible? |
   |---|---|---|
   | FCFS / FIFO | No | No |
   | SJF / SJN | No | Yes |
   | SRTF (preemptive SJF) | Yes | Yes |
   | Priority | Either | Yes (fixed by aging) |
   | Round Robin | Yes | No |

   - SJF gives the minimum average waiting time, but it needs the burst time in advance.

   </blockquote>
   </details>

35. **What is long term scheduling?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   A) It selects which process has to be brought into the ready queue  
   B) It selects which process has to be executed next and allocates CPU  
   C) It selects which process to remove from memory by swapping  
   D) It selects which process needs to be killed next

   answer: A — It selects which process has to be brought into the ready queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) It selects which process has to be brought into the ready queue.** The long-term scheduler, also called the *job scheduler*, decides which new jobs are admitted from disk into main memory, where they join the ready queue.

   An operating system uses three schedulers. The long-term scheduler works at the entry gate. It picks jobs from the *job pool* (programs waiting on disk) and loads them into memory. Because it decides how many processes are in memory at once, it controls the *degree of multiprogramming*. It runs rarely (seconds or minutes apart), so it can take time to choose a good mix of CPU-bound jobs (mostly computing) and I/O-bound jobs (mostly waiting for input/output).

   ![Tree diagram showing the three types of schedulers: long-term (job scheduler), short-term (CPU scheduler) and medium-term (swapping)](images/operating-system-three-types-of-schedulers.webp)
   *Figure: The three types of process schedulers. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **B)** Choosing the next process to run and giving it the CPU is the job of the **short-term (CPU) scheduler**.
   - **C)** Removing a process from memory by swapping is done by the **medium-term scheduler**.
   - **D)** No scheduler's job is to pick processes to kill.

   **Remember for the exam**

   | Scheduler | Other name | Moves process | Speed |
   |---|---|---|---|
   | Long-term | Job scheduler | Job pool (disk) → ready queue | Slowest, runs rarely |
   | Short-term | CPU scheduler | Ready queue → CPU | Fastest, runs every few ms |
   | Medium-term | Swapper | Memory ↔ disk (swap out/in) | In between |

   - Long-term scheduler controls the degree of multiprogramming; the medium-term scheduler can reduce it by swapping out.
   - The *dispatcher* is the module that actually hands the CPU to the process picked by the short-term scheduler.

   </blockquote>
   </details>

36. **Multi-Threaded programs are-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 315]*  
   A) Lesser prone to deadlocks  
   B) more prone to deadlocks  
   C) not at all prone to deadlock  
   D) always results in deadlocks

   answer: B — more prone to deadlocks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) more prone to deadlocks.** Threads of one program share the same resources and use locks to protect them, so it is easy for two threads to wait for each other forever.

   A *thread* is a small unit of execution inside a process. All threads of a process share its code, data and open files, but each thread has its own registers, stack and program counter. Because they share data, threads must use *locks* (mutexes) or semaphores so that only one thread changes shared data at a time. A *deadlock* happens when, for example, Thread 1 holds lock A and waits for lock B, while Thread 2 holds lock B and waits for lock A. Neither can continue. A single-threaded program has no other thread to wait for inside itself, so this risk mostly appears in multi-threaded programs.

   ![Single-threaded process versus multi-threaded process: threads share code, data and files but each has its own registers, stack and counter](images/operating-system-single-vs-multi-threaded-process.png)
   *Figure: Threads share the process's code, data and files. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) Lesser prone** — the opposite is true; more threads and more locks mean more chances of circular waiting.
   - **C) Not at all prone** — false; deadlock is a classic multithreading bug.
   - **D) Always results in deadlocks** — false; careful lock ordering prevents it, and most multi-threaded programs run fine.

   **Remember for the exam**
   - Four conditions must all hold for deadlock (Coffman conditions): **mutual exclusion, hold and wait, no preemption, circular wait**.
   - Common prevention: always take locks in the same fixed order (breaks circular wait).
   - Other multithreading problems: *race condition* (result depends on timing) and *starvation*.
   - Threads are cheaper to create and switch than processes because they share memory.

   </blockquote>
   </details>

37. **Which of the following is not the state of a process in process Control Block (PCB)?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 555], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Old  
   B) New  
   C) waiting  
   D) Running

   answer: A — Old  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Old.** "Old" is not a process state. The states a PCB can record are New, Ready, Running, Waiting (Blocked) and Terminated.

   A *Process Control Block* (PCB) is the data structure the operating system keeps for every process. It stores the process ID, the current process state, the program counter, CPU registers, scheduling information (such as priority), memory information (such as page tables) and the list of open files. The *process state* field tells where the process is in its life cycle. A process is created (New), waits for the CPU (Ready), runs on the CPU (Running), may wait for I/O or an event (Waiting/Blocked), and finally finishes (Terminated/Exit).

   ![Five-state process model: New to Ready (admit), Ready to Running (dispatch), Running to Ready (time-out), Running to Blocked (event wait), Blocked to Ready (event occurs), Running to Exit (release)](images/operating-system-five-state-process-model.webp)
   *Figure: The five-state process model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **B) New** — a real state: the process is being created.
   - **C) Waiting** — a real state: the process waits for I/O or an event.
   - **D) Running** — a real state: its instructions are being executed on the CPU.

   **Remember for the exam**
   - Ready → Running is done by the **dispatcher**; Running → Ready happens on a **time-out/interrupt**.
   - A process cannot go directly from Waiting to Running; it must go back to Ready first.
   - Seven-state model adds **Ready Suspended** and **Blocked Suspended** (process swapped out to disk).
   - The PCB is saved and reloaded during a **context switch**.

   </blockquote>
   </details>

38. **The interval from the time of submission of a process to the time of completion is termed is ________.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Waiting time  
   B) processing time  
   C) turnaround time  
   D) throughput

   answer: C — turnaround time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) turnaround time.** Turnaround time is the total time from when a process is submitted (arrives) until it completes.

   In CPU scheduling, we measure how well an algorithm performs with a few standard times. *Turnaround time* (TAT) covers the whole stay of a process in the system: time waiting in the ready queue, time running on the CPU and time doing I/O. Its formula is **TAT = Completion Time − Arrival Time**. A good scheduling algorithm tries to keep the average turnaround time low.

   Why the other options are wrong:
   - **A) Waiting time** is only the time spent waiting in the ready queue: **WT = TAT − Burst Time**.
   - **B) Processing time** (burst time) is only the time the process actually uses the CPU.
   - **D) Throughput** is not a time interval; it is the number of processes completed per unit of time.

   **Remember for the exam**

   | Measure | Formula / meaning |
   |---|---|
   | Turnaround time | Completion − Arrival |
   | Waiting time | Turnaround − Burst |
   | Response time | First time on CPU − Arrival |
   | Throughput | Jobs finished per unit time |
   | CPU utilization | % of time the CPU is busy |

   - Scheduling aims: maximise CPU utilization and throughput; minimise turnaround, waiting and response time.
   - Response time matters most in interactive (time-sharing) systems.

   </blockquote>
   </details>

39. **------ is a non-preemptive algorithm.** *[49th Special BCS nipu bhai mcq 551], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Shortest Remaining Time  
   (d) None of the above

   answer: a — FCFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) FCFS.** First Come First Served is non-preemptive: once a process gets the CPU, it keeps it until its CPU burst is finished.

   A *non-preemptive* algorithm never takes the CPU away from a running process. The process leaves the CPU only when it finishes or when it blocks for I/O. A *preemptive* algorithm can stop a running process in the middle and give the CPU to another one. FCFS simply serves processes in the order they arrive, like a queue at a ticket counter, and it never interrupts anyone.

   Why the other options are wrong:
   - **(b) Round Robin** is preemptive. Each process runs for one *time quantum* (a fixed time slice) and is then sent to the back of the ready queue.
   - **(c) Shortest Remaining Time** (SRTF) is the preemptive version of SJF. If a new process arrives with a shorter remaining time, the running one is stopped.
   - **(d) None of the above** is wrong because FCFS is non-preemptive.

   **Remember for the exam**

   | Algorithm | Preemptive? | Key point |
   |---|---|---|
   | FCFS | No | Simple; convoy effect |
   | SJF | No | Minimum average waiting time |
   | SRTF | Yes | Preemptive SJF |
   | Round Robin | Yes | Time quantum; good for time-sharing |
   | Priority | Both versions exist | Starvation; fixed by aging |
   | Multilevel queue | Usually yes | Separate queues for process types |

   - RR with a very large quantum behaves like FCFS.

   </blockquote>
   </details>

40. **Hyper-threading:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) creates multiple physical cores  
   (b) Allows a single physical core to execute multiple threads simultaneously  
   (c) reduces cache size  
   (d) Only applied to GPU

   answer: b — Allows a single physical core to execute multiple threads simultaneously  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Allows a single physical core to execute multiple threads simultaneously.** Hyper-Threading makes one physical core appear as two *logical processors*, so the core can work on two threads at the same time.

   Hyper-Threading is Intel's name for *simultaneous multithreading* (SMT). A *physical core* is a real processing unit on the chip. With Hyper-Threading, each core keeps two sets of architectural state (registers, program counter), but the two threads share the core's execution units and caches. When one thread stalls — for example while waiting for data from memory — the other thread uses the idle execution units. This raises CPU utilization. The gain is modest, not double, because the threads share the same hardware: Intel claimed up to about 30%, and some programs gain nothing.

   Example: a CPU with 4 physical cores and Hyper-Threading shows 8 logical processors to the operating system.

   Why the other options are wrong:
   - **(a)** It does not create physical cores; it only creates *logical* processors on the same core.
   - **(c)** It does not reduce cache size; both threads share the existing cache.
   - **(d)** It is a CPU feature (first used in Intel Xeon and Pentium 4, 2002), not a GPU-only technique.

   **Remember for the exam**
   - Hyper-Threading = Intel's SMT; AMD uses the general name SMT.
   - Logical processors = physical cores × 2 (with HT on).
   - *Multi-core* means several real cores; *Hyper-Threading* means more threads per core.
   - Threads on one core share execution units, cache and bus.

   </blockquote>
   </details>

41. **Assuming P1, P2, P3 have burst time (ms) 6, 8, 3 respectively, which statement is true about SJF?** *[49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Waiting time of P1 is 3 ms  
   (b) Turnaround time of P3 is 9 ms  
   (c) Waiting time of P2 is 6 ms  
   (d) Turnaround time of P1 is 8 ms

   answer: a — Waiting time of P1 is 3 ms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Waiting time of P1 is 3 ms.** Under SJF the order is P3 → P1 → P2, so P1 starts at 3 ms and waits exactly 3 ms.

   *Shortest Job First* (SJF) runs the process with the smallest *burst time* (CPU time needed) first. No arrival times are given, so we assume all three arrive at time 0. Then:
   - Completion Time (CT) = the time the process finishes.
   - Turnaround Time (TAT) = CT − Arrival Time = CT (arrival is 0).
   - Waiting Time (WT) = TAT − Burst Time.

   Step 1: Sort by burst time: P3 (3), P1 (6), P2 (8).

   Step 2: Gantt chart:

   | P3 | P1 | P2 |
   |---|---|---|
   | 0 → 3 | 3 → 9 | 9 → 17 |

   Step 3: Table:

   | Process | Burst | CT | TAT | WT |
   |---|---|---|---|---|
   | P1 | 6 | 9 | 9 | 3 |
   | P2 | 8 | 17 | 17 | 9 |
   | P3 | 3 | 3 | 3 | 0 |

   Average WT = (3 + 9 + 0) / 3 = 4 ms. Average TAT = (9 + 17 + 3) / 3 ≈ 9.67 ms.

   Why the other options are wrong:
   - **(b)** TAT of P3 is 3 ms, not 9 ms (9 is P1's TAT).
   - **(c)** WT of P2 is 9 ms, not 6 ms.
   - **(d)** TAT of P1 is 9 ms, not 8 ms.

   **Remember for the exam**
   - When all arrive at 0, a process's waiting time = sum of the bursts that run before it.
   - SJF gives the minimum average waiting time of all algorithms.
   - For comparison, FCFS (P1, P2, P3) here gives WT = 0, 6, 14 → average 6.67 ms.
   - SJF can starve long jobs; its preemptive form is SRTF.

   </blockquote>
   </details>

42. **What can be done to avoid starvation?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Aging  
   B. Spooling  
   C. Paging  
   D. Thrashing

   answer: A — Aging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Aging.** Aging slowly raises the priority of a process the longer it waits in the ready queue, so even the lowest-priority process finally reaches the top and gets the CPU.

   **Starvation** (also called *indefinite blocking*) happens when a ready process waits forever because the scheduler keeps choosing other processes. It is common in **priority scheduling** and in **SJF/SRTF** (shortest job first), where a steady flow of high-priority or short jobs keeps pushing one process to the back. Think of a queue at a bank where VIP customers always go first: a normal customer might never be served.

   **Aging** is the cure. The OS adds a little priority to a waiting process at fixed intervals. A textbook example (Silberschatz): priorities run from 0 (highest) to 127, and a waiting process gains 1 level every 15 minutes. Even a process at 127 reaches 0 in about 32 hours and runs. Note: starvation is not deadlock. In starvation the process *could* run; it just never gets picked.

   Why the other options are wrong:
   - **B) Spooling** – Simultaneous Peripheral Operations On-Line. Jobs for a slow device (like a printer) are queued on disk so the CPU does not wait. It is about I/O, not starvation.
   - **C) Paging** – a memory management method that splits a process into fixed-size pages and memory into frames of the same size. It removes external fragmentation.
   - **D) Thrashing** – a problem, not a cure: the system spends more time swapping pages in and out than doing real work, because too many processes are fighting for too few frames.

   **Remember for the exam**

   | Problem | Typical cause | Fix |
   |---|---|---|
   | Starvation | Priority, SJF, SRTF keep skipping a process | Aging |
   | Convoy effect | FCFS: one long job holds up many short jobs | SJF or Round Robin |
   | Thrashing | Too many page faults, high degree of multiprogramming | Working-set model, page-fault frequency, fewer processes |
   | Deadlock | Processes wait for each other in a circle | Prevention, avoidance (Banker's algorithm), detection and recovery |
   | Priority inversion | Low-priority task holds a lock a high-priority task needs | Priority inheritance protocol |

   - Algorithms that can cause starvation: Priority (preemptive and non-preemptive), SJF, SRTF, multilevel queue.
   - Algorithms that do not cause starvation: FCFS, Round Robin.
   - MLFQ (multilevel feedback queue) uses aging by moving long-waiting processes to a higher queue.
   - In process synchronization, a solution must satisfy mutual exclusion, progress and **bounded waiting**; bounded waiting is the rule that prevents starvation.

   </blockquote>
   </details>

43. **Which one is a non-preemptive scheduling algorithm?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Round Robin (RR)  
   B. First-Come, First-Served (FCFS)  
   C. Shortest Remaining Time First (SRTF)  
   D. Multilevel Feedback Queue (MLFQ)

   answer: B — First-Come, First-Served (FCFS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) First-Come, First-Served (FCFS).** In FCFS, once a process gets the CPU it keeps it until it finishes or blocks for I/O; nobody can take the CPU away, so it is non-preemptive.

   **CPU scheduling** decides which ready process gets the CPU next. There are two styles:
   - **Preemptive**: the OS can force a running process off the CPU, for example when its time slice ends or a more important process arrives. Like a teacher who says "time's up, next student".
   - **Non-preemptive** (cooperative): a running process gives up the CPU only by itself, when it ends or waits for I/O. Like a single bank teller who serves each customer fully before calling the next.

   FCFS works like a simple queue (FIFO): the process that arrives first runs first. It is the easiest algorithm, but it suffers from the **convoy effect**: one long job at the front makes many short jobs wait behind it, so the average waiting time becomes high.

   Why the other options are wrong:
   - **A) Round Robin (RR)** – each process gets a small fixed time slice (time quantum). When the slice ends, the process is preempted and goes to the back of the queue. Preemptive, designed for time-sharing systems.
   - **C) Shortest Remaining Time First (SRTF)** – the preemptive version of SJF. If a new process arrives with less remaining time than the running one, the running one is preempted.
   - **D) Multilevel Feedback Queue (MLFQ)** – several queues of different priority; a process that uses its full time slice is moved down, a waiting one may be moved up. It preempts processes, so it is preemptive.

   **Remember for the exam**

   | Algorithm | Preemptive? | Starvation? | Key fact |
   |---|---|---|---|
   | FCFS | No | No | Convoy effect, simplest |
   | SJF | No (basic form) | Yes | Minimum average waiting time (optimal) |
   | SRTF | Yes | Yes | Preemptive SJF |
   | Priority | Either | Yes | Cure starvation with aging |
   | Round Robin | Yes | No | Time quantum; very large quantum → behaves like FCFS |
   | Multilevel Queue | Usually yes | Yes | Fixed queues, no movement between them |
   | MLFQ | Yes | Can be avoided (aging/priority boost) | Processes move between queues |

   - Non-preemptive algorithms: FCFS, SJF, non-preemptive priority, HRRN (Highest Response Ratio Next).
   - HRRN response ratio = (waiting time + burst time) / burst time; it avoids starvation.
   - Turnaround time = completion time − arrival time; waiting time = turnaround time − burst time; response time = first time on CPU − arrival time.
   - The **dispatcher** gives the CPU to the process chosen by the short-term scheduler; the time it takes is **dispatch latency**.
   - Too small an RR quantum → too many context switches (overhead); too large → FCFS.

   </blockquote>
   </details>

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

   answer: c — Option  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Option (a) and (b).** The warning circuit gives $W = T \cdot (P + \overline{R})$, so the light turns on when the temperature is high **and** either the pressure is high **or** the speed is low.

   First, read what each sensor output means. Each sensor gives 0 only when its value is below the limit, so:
   - T = 1 means temperature > 200°F (too hot).
   - P = 1 means pressure > 220 psi (too high).
   - R = 0 means speed < 4800 rpm (too slow), so $\overline{R}$ = 1 means "speed is low".

   The circuit in this classic textbook problem (Tocci, *Digital Systems*) combines the signals with AND-OR logic. The R signal is inverted, then ORed with P, and the result is ANDed with T. A HIGH output (W = 1) turns the warning light on.

   Step 1: W = 1 needs T = 1 (temperature above 200°F).

   Step 2: It also needs $P + \overline{R} = 1$, i.e. P = 1 **or** R = 0.

   So two engine conditions trigger the warning:
   - Temperature > 200°F **and** pressure > 220 psi → option (a).
   - Temperature > 200°F **and** speed < 4800 rpm → option (b).

   Both are correct, so the answer is (c).

   Why the other options are wrong:
   - **a)** and **b)** are each only half of the answer; each one alone ignores the other case.
   - **d)** is wrong because both (a) and (b) give a warning.

   **Remember for the exam**
   - Expand the expression: $W = TP + T\overline{R}$ (sum of products).
   - A sensor that outputs 0 "below the limit" outputs 1 "above the limit"; for a "too low" condition you need the inverted signal.
   - With T = 0 (normal temperature), the light never turns on, no matter what P and R are.

   </blockquote>
   </details>

### Virtual Memory & Paging (1)

1. **When there is a large logical address space, the best way of paging would be ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) Not to page  
   B) a two-level paging algorithm  
   C) not all prone to deadlock  
   D) all of the above

   answer: B — a two-level paging algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) a two-level paging algorithm.** With a large logical address space, a single page table becomes huge, so the page table itself is paged — this is two-level (hierarchical) paging.

   *Paging* splits a process's logical memory into fixed-size *pages* and physical memory into same-size *frames*. A *page table* maps each page number to a frame number. Example: a 32-bit address space with 4 KB pages has $2^{32} / 2^{12} = 2^{20}$ (about one million) pages. With 4-byte entries, the page table needs 4 MB for **every** process, and it must be stored in one contiguous block. That is wasteful. In two-level paging, the logical address is split into an outer page number, an inner page number and an offset. The small *outer page table* points to many smaller *inner page tables*. Only the inner tables that are actually in use need to be in memory.

   ![Multilevel paging: a first-level page table points to second-level page tables, which point to last-level page tables](images/operating-system-multilevel-page-table-hierarchy.webp)
   *Figure: In multilevel paging, each level points to page tables of the next level. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) Not to page** — without paging you return to contiguous allocation and external fragmentation; it does not solve the problem.
   - **C)** "not all prone to deadlock" is unrelated text (it seems copied from another question) and has nothing to do with paging.
   - **D) All of the above** — wrong because A and C are wrong.

   **Remember for the exam**
   - Ways to handle a big page table: **hierarchical (multilevel) paging, hashed page table, inverted page table**.
   - Each extra level adds one more memory access per translation; a **TLB** hides most of this cost.
   - Inverted page table: one entry per physical frame, not per page.
   - Number of pages = logical address space / page size.

   </blockquote>
   </details>

### File System Mounting (1)

1. **What is the mounting of file system?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) creating of a file system  
   B) deleting a file system  
   C) attaching portion of the file system into a directory structure  
   D) removing portion of the file system into a directory structure

   answer: C — attaching portion of the file system into a directory structure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) attaching portion of the file system into a directory structure.** Mounting attaches a file system (for example, a disk partition or USB drive) to a directory, so its files become reachable through that directory.

   A file system must be *mounted* before its files can be used. The operating system takes the new file system and joins it to an existing directory in the main directory tree. That directory is called the *mount point*. Example in Linux: `mount /dev/sdb1 /mnt/usb` makes the files on the USB drive appear under `/mnt/usb`. In Windows, mounting usually gives the device a drive letter such as `E:`. While a file system is mounted on a directory, the old contents of that directory are hidden until it is unmounted.

   Why the other options are wrong:
   - **A) Creating a file system** is called *formatting* (in Linux, `mkfs`), not mounting.
   - **B) Deleting a file system** is not mounting; it destroys data.
   - **D) Removing** a file system from the directory tree is *unmounting* (`umount`), the opposite of mounting.

   **Remember for the exam**
   - Mount point = the directory where the file system is attached; it is usually an empty directory.
   - `mount` attaches, `umount` detaches (note: no "n" in `umount`).
   - `/etc/fstab` lists file systems to mount automatically at boot.
   - In Linux there is one single directory tree starting at `/`; every disk is mounted somewhere inside it.

   </blockquote>
   </details>

### OS Kernel Concept (1)

1. **The main program in an operating system is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) kernel  
   B) file manager  
   C) Directory  
   D) NOS

   answer: A — kernel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) kernel.** The kernel is the core, central program of an operating system. It is loaded first at boot and stays in memory the whole time.

   The kernel sits between application programs and the hardware. It manages the CPU (process scheduling), memory (allocation and virtual memory), devices (through device drivers) and files. Programs ask the kernel for these services through *system calls*. The kernel runs in a protected mode called *kernel mode*, while normal programs run in *user mode*. Because it controls everything, it is called the "heart" of the operating system.

   ![The kernel sits between applications and the hardware: CPU, memory and devices](images/operating-system-kernel-between-apps-and-hardware.webp)
   *Figure: The kernel connects applications to the CPU, memory and devices. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **B) File manager** is only one part of the OS (or a separate utility) that handles files.
   - **C) Directory** is a folder that holds files; it is not a program.
   - **D) NOS** (Network Operating System) is a type of operating system, not its main program.

   **Remember for the exam**

   | Kernel type | Key point | Example |
   |---|---|---|
   | Monolithic | All services in kernel space; fast | Linux, Unix |
   | Microkernel | Only essentials in kernel; services in user space | Minix, QNX |
   | Hybrid | Mix of both | Windows NT, macOS (XNU) |

   - The **shell** is the interface between the user and the kernel.
   - System call = the way a program requests a kernel service.

   </blockquote>
   </details>

## OS Concepts & Multiprogramming (29)

1. **Which Windows Server feature manages users and computers through centralized policies?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Group Policy  
   B) Disk Cleanup  
   C) Windows Defender  
   D) Task Scheduler

   answer: A — Group Policy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Group Policy.** Group Policy lets an administrator set rules once and apply them centrally to many users and computers in a Windows domain.

   In a Windows Server network, user accounts and computers are stored in *Active Directory* (AD), Microsoft's directory service. Group Policy uses *Group Policy Objects* (GPOs) — bundles of settings — that are linked to sites, domains or organizational units in AD. Every computer in that scope downloads and applies the settings. Examples: force strong passwords, lock the screen after 10 minutes, block USB drives, map network drives or install software. Windows refreshes policy roughly every 90 minutes, and an admin can force it with `gpupdate /force`.

   Why the other options are wrong:
   - **B) Disk Cleanup** only deletes temporary and unneeded files on one computer.
   - **C) Windows Defender** is anti-malware protection, not a central policy tool (though Group Policy can configure it).
   - **D) Task Scheduler** runs programs at set times on one computer.

   **Remember for the exam**
   - GPO = Group Policy Object; GPMC = Group Policy Management Console.
   - `gpedit.msc` = Local Group Policy Editor (single PC; not in Home editions).
   - `gpupdate /force` = apply policy now; `gpresult /r` = show applied policies.
   - GPO apply order: **Local → Site → Domain → OU (LSDOU)**; the last applied wins.

   </blockquote>
   </details>

2. **Which Windows command scans and repairs corrupted system files using cached copies?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) chkdsk /f  
   B) sfc /scannow  
   C) ipconfig /flushdns  
   D) diskpart

   answer: B — sfc /scannow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) sfc /scannow.** System File Checker (`sfc`) scans all protected Windows system files and replaces damaged or missing ones with a correct cached copy.

   When Windows behaves strangely or crashes because a system file was damaged, you open Command Prompt as Administrator and run `sfc /scannow`. The tool checks every protected system file. If a file is corrupted, it copies a good version from a cached store kept by Windows. On Windows 10/11, Microsoft recommends running `DISM /Online /Cleanup-Image /RestoreHealth` first, because DISM repairs that store (it can download files from Windows Update) so that SFC has good copies to use.

   Why the other options are wrong:
   - **A) chkdsk /f** checks the *disk and file system* for errors (bad clusters, broken directory entries), not Windows system files.
   - **C) ipconfig /flushdns** clears the DNS resolver cache; it is a networking command.
   - **D) diskpart** manages disks and partitions (create, delete, format).

   **Remember for the exam**

   | Command | Purpose |
   |---|---|
   | `sfc /scannow` | Repair Windows system files |
   | `DISM /RestoreHealth` | Repair the Windows image used by SFC |
   | `chkdsk /f` (`/r`) | Fix file system errors (and find bad sectors) |
   | `ipconfig /all`, `/release`, `/renew` | View and renew IP settings |
   | `diskpart` | Partition management |

   </blockquote>
   </details>

3. **Which Windows startup mode loads the operating system with minimal drivers and services for troubleshooting?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Hibernate Mode  
   B) Safe Mode  
   C) Sleep Mode  
   D) Audit Mode

   answer: B — Safe Mode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Safe Mode.** Safe Mode starts Windows with only the basic drivers and services, which makes it easy to find and fix problems.

   If a bad driver, a new program or malware makes Windows crash at start-up, Safe Mode helps because it loads only the essential parts: basic display, keyboard, mouse and storage drivers. Most start-up programs and extra services do not run. If the problem disappears in Safe Mode, the cause is probably a driver or program that Windows normally loads, so you can uninstall or roll it back. Variants are *Safe Mode with Networking* (adds network drivers) and *Safe Mode with Command Prompt*. On Windows 7 and older you press **F8** during boot; on Windows 10/11 you hold **Shift** and click Restart, then go to Troubleshoot → Startup Settings.

   Why the other options are wrong:
   - **A) Hibernate Mode** saves RAM contents to disk and powers off; it is a power-saving state.
   - **C) Sleep Mode** keeps RAM powered in a low-power state for quick resume.
   - **D) Audit Mode** is used by manufacturers to customise a Windows image before delivery.

   **Remember for the exam**
   - Sleep = data stays in RAM (needs a little power); Hibernate = data saved to disk (`hiberfil.sys`, no power).
   - `msconfig` → Boot tab → "Safe boot" also starts Safe Mode.
   - Safe Mode is used for driver problems, malware removal and system restore.

   </blockquote>
   </details>

4. **Which of the following is responsible for managing processes, memory, and hardware resources?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Web browser  
   (b) Operating system  
   (c) Text editor  
   (d) Compiler only

   answer: b — Operating system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Operating system.** The operating system (OS) is the system software that manages processes, memory and hardware for all other programs.

   An *operating system* is the layer between the user's programs and the computer hardware. Its main jobs are: *process management* (creating, scheduling and ending programs), *memory management* (giving RAM to programs and taking it back), *file management*, *device management* (using drivers to control printers, disks and so on) and *security*. Without an OS, each program would have to control the hardware itself.

   Why the other options are wrong:
   - **(a) Web browser** is an application program for viewing web pages.
   - **(c) Text editor** is an application for writing text.
   - **(d) Compiler** translates source code into machine code; it does not manage resources.

   **Remember for the exam**
   - OS is called a **resource manager** and a **resource allocator**.
   - Examples: Windows, Linux, macOS, Android, iOS.
   - Core of the OS = **kernel**; user interface to it = **shell** (CLI or GUI).
   - OS types: batch, time-sharing, real-time, distributed, network, embedded.

   </blockquote>
   </details>

5. **Which one is the example of open-source operating system?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Windows 11  
    খ) Mozilla Firefox  
    গ) iOS  
    ঘ) Linux

   answer: ঘ — Linux  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: the fourth option, Linux.** Linux is an open-source operating system: its source code is free for anyone to read, change and share.

   *Open-source* software is released under a licence that lets users see and modify the source code. Linux was started by Linus Torvalds in 1991 and is released under the GNU General Public License (GPL). Many distributions are built on it, such as Ubuntu, Fedora, Debian and Red Hat. Android also uses the Linux kernel.

   Why the other options are wrong:
   - **Windows 11** is a *proprietary* (closed-source) operating system owned by Microsoft.
   - **Mozilla Firefox** is open-source, but it is a **web browser**, not an operating system.
   - **iOS** is Apple's proprietary operating system for iPhones.

   **Remember for the exam**

   | Open-source OS | Proprietary OS |
   |---|---|
   | Linux (Ubuntu, Fedora, Debian) | Windows |
   | FreeBSD, OpenBSD | macOS, iOS |
   | Android (AOSP base) | Solaris (Oracle) |

   - Linux kernel creator: **Linus Torvalds (1991)**; licence: **GPL**.
   - Linux mascot: the penguin **Tux**.
   - Other open-source software: Firefox, LibreOffice, Apache, MySQL.

   </blockquote>
   </details>

6. **A computer operator in an organization has accidentally deleted an important document. How can the document be recovered?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) By formatting the hard disk  
   (b) By restoring from the Recycle Bin or backup copy  
   (c) By installing a new operating system  
   (d) By deleting temporary files

   answer: b — By restoring from the Recycle Bin or backup copy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) By restoring from the Recycle Bin or backup copy.** A file deleted in Windows normally goes to the Recycle Bin first, and it can be put back from there or copied back from a backup.

   When you delete a file from a local hard disk in Windows (with the Delete key), the file is not destroyed. It is moved to the *Recycle Bin*, a special folder that holds deleted items. You open the Recycle Bin, right-click the file and choose **Restore**, and it goes back to its original folder. If the file was deleted with **Shift + Delete**, or the Recycle Bin was emptied, you need a *backup* — a copy stored elsewhere (external disk, server or cloud) — or file-recovery software.

   Why the other options are wrong:
   - **(a) Formatting** erases the whole disk and makes recovery much harder.
   - **(c) Installing a new OS** can overwrite the space where the deleted file still lies.
   - **(d) Deleting temporary files** does nothing to bring the document back.

   **Remember for the exam**
   - **Shift + Delete** deletes permanently, skipping the Recycle Bin.
   - Files deleted from USB drives or network shares usually do not go to the Recycle Bin.
   - macOS calls it **Trash**.
   - Regular backups (3-2-1 rule: 3 copies, 2 media, 1 off-site) are the safest protection.

   </blockquote>
   </details>

7. **If a process fails, most operating system write the error information to a ----** *[Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) new file  
   (b) another running file  
   (c) log file  
   (d) database

   answer: c — log file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) log file.** When a process fails, the operating system writes the error information to a log file so that the problem can be studied later.

   A *log file* is a file where the system keeps a time-stamped record of events, such as errors, warnings and start-ups. If a process ends abnormally, the OS writes an error message to such a log. It may also write a *core dump* (a copy of the process's memory at the moment of failure) for a debugger. Administrators and programmers read these logs to find out why the failure happened.

   Why the other options are wrong:
   - **(a) A new file** — the OS does not create a random new file for each error; it appends to standard log files.
   - **(b) Another running file** — writing into another program's file would damage it.
   - **(d) Database** — not the standard place; logs are plain files.

   **Remember for the exam**
   - Linux logs live in `/var/log` (for example `/var/log/syslog`, `/var/log/messages`); `journalctl` reads systemd logs.
   - Windows uses the **Event Viewer** (`eventvwr.msc`) with Application, System and Security logs.
   - **Core dump** = memory image of a crashed process; **crash dump** = memory image when the whole OS crashes.

   </blockquote>
   </details>

8. **Which OS concept allows multiple processes to run simultaneously? [ কোন OS concept একাধিক process একসাথে চলার অনুমতি দেয়?]** *[Combined Bank Senior Officer (IT) 17.10.2025 bitbox it book 219]*  
   (a) Multithreading  
   (b) Multiprocessing  
   (c) Multilevel Queue  
   (d) Time slicing

   answer: b — Multiprocessing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Multiprocessing.** Multiprocessing uses two or more CPUs (or cores), so several processes really run at the same instant, one on each processor.

   A *process* is a program that is running, with its own memory space. In a *multiprocessing* system the computer has more than one processor. The operating system gives different processes to different processors, so they execute **simultaneously** (true parallelism), not just by taking turns. This raises the amount of work done per second (throughput) and keeps the system working if one processor fails.

   **Why the other options are wrong**
   - **(a) Multithreading:** splits **one** process into several *threads* (light-weight units that share the process's memory). It is about many threads inside one process, not many processes.
   - **(c) Multilevel Queue:** a CPU *scheduling* method that puts processes into separate ready queues (for example system, interactive, batch). It decides order; it does not add processors.
   - **(d) Time slicing:** gives each process a small time slot on one CPU in turn (used by Round Robin). The processes only *appear* to run together; this is concurrency, not simultaneous execution.

   **Remember for the exam**

   | Term | Key idea |
   |---|---|
   | Multiprogramming | Several programs in memory; CPU switches when one waits for I/O |
   | Multitasking | Time sharing; fast switching gives the illusion of parallel work |
   | Multithreading | Many threads in one process, sharing memory |
   | Multiprocessing | Many CPUs; processes run truly in parallel |

   - Symmetric multiprocessing (SMP): every CPU is equal and runs the OS. Asymmetric: one master CPU controls the others.
   - Creating a process is costly; creating a thread is cheap.

   </blockquote>
   </details>

9. **Spooling is generally used for:** *[49th Special BCS nipu bhai mcq 580], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) CPU scheduling  
   (b) deadlock detection  
   (c) printer management  
   (d) memory allocation

   answer: c — printer management  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) printer management.** Spooling stores print jobs on disk in a queue, and the printer takes them one by one, so programs do not have to wait for the slow printer.

   *SPOOL* stands for **Simultaneous Peripheral Operations On-Line**. The CPU is very fast but devices like printers are slow. With spooling, when a program prints, its output is written quickly to a *spool* — a queue on the disk — and the program carries on with other work. A background program called the *spooler* sends the jobs to the printer in order. So many users can "print" at the same time, while the printer handles one job at a time. Spooling overlaps the I/O of one job with the computation of other jobs.

   ![Spooling versus buffering: in spooling, input and output devices exchange data with the CPU through a spool on secondary storage; in buffering, a small area of RAM is used](images/operating-system-spooling-vs-buffering.png)
   *Figure: Spooling uses the disk as a large buffer; buffering uses a small area of RAM. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) CPU scheduling** is done by the short-term scheduler, not spooling.
   - **(b) Deadlock detection** uses resource-allocation graphs and algorithms.
   - **(d) Memory allocation** is handled by the memory manager.

   **Remember for the exam**

   | Spooling | Buffering |
   |---|---|
   | Uses disk (secondary storage) | Uses a small area of RAM |
   | Overlaps I/O of one job with computation of another | Overlaps I/O and computation of the same job |
   | Many jobs can wait in the queue | Holds data for one job |

   - Classic example: print spooler; another example: batch job input from card readers.

   </blockquote>
   </details>

10. **Multi Programming (Or Multi-tasking) enables more than a single process to apparently execute simultaneously. How is this achieved on a uniprocessor?** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 bitbox it book 383 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** On a single CPU, multiprogramming is achieved by **time-sharing the CPU with fast context switching**. The OS runs one process for a short time, then saves its state and switches to another, so quickly that all of them appear to run at the same time.

   A uniprocessor can execute only one instruction stream at any instant, so the "simultaneous" running is only apparent (this is called **concurrency**, not true **parallelism**). It works like this:

   - Several processes are kept in memory, waiting in the **ready queue**.
   - The **CPU scheduler** picks one process and the **dispatcher** gives it the CPU.
   - The process runs until its **time slice** (quantum) ends, signalled by a **timer interrupt**, or until it **blocks** for I/O (e.g. waiting for the disk or keyboard).
   - The OS then performs a **context switch**: it saves the current process's registers, program counter and other state in its **PCB** (*Process Control Block*), and loads the saved state of the next process.
   - This repeats every few milliseconds. Since the CPU switches so fast, the user sees all programs making progress together.

   A big gain comes from overlapping CPU work with I/O: while one process waits for slow I/O, another uses the CPU, so the CPU is rarely idle.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Multiprogramming | Several programs in memory; CPU switches when one waits for I/O |
   | Multitasking / time-sharing | CPU switches on a timer too, giving quick response to users |
   | Multiprocessing | More than one CPU; true parallel execution |
   | Context switch | Saving one process's state and loading another's; pure overhead |
   | PCB | Stores process ID, state, program counter, registers |
   | Concurrency vs parallelism | Interleaved on one CPU vs at the same time on many CPUs |

   </blockquote>
   </details>

11. **The ______ system may manage a high degree of interaction between processes and is very useful for high speed and real-time processing.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) strongly coupled and loosely cohesive  
   (b) loosely coupled and strongly cohesive  
   (c) loosely coupled and loosely cohesive  
   (d) strongly coupled and strongly cohesive

   answer: d — strongly coupled and strongly cohesive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) strongly coupled and strongly cohesive.** A *strongly (tightly) coupled* multiprocessor system shares memory and a common clock, so its processes can interact a lot and very fast, which suits high-speed and real-time work.

   In a *tightly coupled* (strongly coupled) system, several processors share one main memory and are connected by a high-speed bus. Processes on different processors can exchange data simply by reading and writing shared memory, so the degree of interaction is high and communication is quick. This makes such systems useful for high-speed and real-time processing. In a *loosely coupled* system (a distributed system), each processor has its own memory and they talk by sending messages over a network, which is slower; it suits jobs that need little interaction. "Cohesive" here means the system works as one closely bound unit, which also fits a tightly coupled design.

   ![Multiprocessing: several CPUs, each with registers and cache, connected to one shared memory](images/operating-system-multiprocessing-os.webp)
   *Figure: In a multiprocessor system, all CPUs share one memory. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a)** "loosely cohesive" goes against a system built to act as one tightly integrated unit.
   - **(b)** and **(c)** are "loosely coupled", which is the opposite: low interaction, message passing, slower.

   **Remember for the exam**

   | Tightly coupled | Loosely coupled |
   |---|---|
   | Shared memory | Each node has its own memory |
   | Shared clock, one OS | Separate clocks, often separate OS copies |
   | High interaction, fast | Low interaction, message passing |
   | Multiprocessor | Distributed system / multicomputer |
   | Suits real-time, high-speed tasks | Suits jobs with little interaction |

   </blockquote>
   </details>

12. **Which one is an embedded operating system?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) UNIX  
   (খ) MS windows XP  
   (গ) Windows CE  
   (ঘ) Windows NET

   answer: গ — Windows CE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: the third option, Windows CE.** Windows CE is Microsoft's compact operating system built for embedded and handheld devices.

   An *embedded operating system* is a small OS that runs inside a device built for one special job, such as a handheld scanner, car navigation unit, ATM or industrial controller. It must use little memory and often must respond in real time. Windows CE (first released in 1996, later renamed Windows Embedded Compact) was designed for exactly this. It ran on Pocket PCs and Windows Mobile phones, and it is a *real-time operating system* (RTOS) with its own small kernel, separate from the Windows NT kernel.

   Why the other options are wrong:
   - **UNIX** is a general-purpose, multi-user OS for servers and workstations.
   - **MS Windows XP** is a desktop OS for personal computers.
   - **Windows NET** (Windows .NET Server, later Windows Server 2003) is a server OS, not an embedded one.

   **Remember for the exam**
   - Other embedded / real-time OS: **VxWorks, QNX, FreeRTOS, Embedded Linux, Symbian**.
   - Windows CE → Windows Mobile → Windows Phone 7 (CE-based).
   - Hard real-time = deadlines must never be missed (e.g., airbag); soft real-time = an occasional miss is tolerated (e.g., video streaming).

   </blockquote>
   </details>

13. **Which initial program is called at the starting of a computer?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*  
   a. Computer Startup Loader  
   b. Operating System Details  
   c. Bootstrap Loader  
   d. Hardware System Details

   answer: c — Bootstrap Loader  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Bootstrap Loader.** The bootstrap loader is the first small program that runs when a computer is switched on; it loads the operating system into memory.

   When the power comes on, RAM is empty, so the CPU starts executing code stored in non-volatile *firmware* (ROM/flash), such as the BIOS or UEFI. This code first runs the *POST* (Power-On Self-Test) to check the hardware. Then the *bootstrap loader* finds the boot device and loads the boot loader from it (for example from the Master Boot Record), which in turn loads the OS kernel into RAM and hands control to it. The name comes from "pulling yourself up by your bootstraps": a tiny program starts a much bigger one.

   ![Booting process: System startup BIOS, then MBR bootloader, GRUB, kernel init, INIT, run level](images/operating-system-booting-process.png)
   *Figure: The stages of the booting process (Linux example). Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **a. Computer Startup Loader** is not a standard term.
   - **b. Operating System Details** is information, not a program that runs at start-up.
   - **d. Hardware System Details** is also just information; hardware checking is done by POST.

   **Remember for the exam**
   - Boot sequence: **Power on → BIOS/UEFI → POST → bootstrap loader → boot loader (GRUB, Windows Boot Manager) → kernel → init/systemd**.
   - Bootstrap program is stored in **ROM/EEPROM (firmware)**.
   - **Cold boot** = starting from power-off; **warm boot** = restart without cutting power (Ctrl+Alt+Del).
   - MBR is the first sector (512 bytes) of the disk.

   </blockquote>
   </details>

14. **What is the mean of the Booting in the system?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*  
   a. Restarting computer  
   b. Install the program  
   c. To scan  
   d. To turn off

   answer: a — Restarting computer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Restarting computer.** Booting means starting (or restarting) a computer so that the operating system is loaded into memory and made ready to use. Among the given options, only "restarting computer" describes this.

   *Booting* is the start-up process of a computer. When you turn on or restart a machine, firmware runs a self-test, the bootstrap loader finds the operating system on the disk and loads it into RAM, and then the OS takes control. Strictly, starting a computer from power-off is a *cold boot*, and restarting a running computer is a *warm boot* or *reboot*. Both are booting, so "restarting computer" is the best match here.

   Why the other options are wrong:
   - **b. Install the program** is installation, not booting.
   - **c. To scan** means checking for viruses or reading a document; it is not booting.
   - **d. To turn off** is shutting down, the opposite of booting.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Cold boot (hard boot) | Start from power-off |
   | Warm boot (soft boot) | Restart without turning power off (Ctrl+Alt+Del / Restart) |
   | POST | Power-On Self-Test of hardware |
   | Bootstrap loader | First program that loads the OS |
   | Dual boot | Choice of two OS at start-up |

   </blockquote>
   </details>

15. **What is LINUX?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*  
   ক. Operating System  
   খ. Application Program  
   গ. Antivirus software  
   ঘ. Firewall

   answer: ক — Operating System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: the first option, Operating System.** Linux is an open-source, Unix-like operating system.

   An *operating system* is the main system software that manages the computer's hardware and runs other programs. Strictly, "Linux" is the name of the *kernel* (the core of the OS) written by Linus Torvalds in 1991. Complete systems built around this kernel, with tools and a desktop, are called *Linux distributions* — for example Ubuntu, Fedora, Debian, Linux Mint and Red Hat Enterprise Linux. Linux is free, open-source (GPL licence) and multi-user, and it runs on most web servers, supercomputers and, through Android, on most smartphones.

   Why the other options are wrong:
   - **Application Program** — an application (like MS Word or a browser) runs *on* an OS; Linux is the OS itself.
   - **Antivirus software** — antivirus programs (e.g. ClamAV) can run on Linux, but Linux is not one.
   - **Firewall** — Linux has firewall tools (`iptables`, `nftables`), but Linux itself is an OS.

   **Remember for the exam**
   - Creator: **Linus Torvalds, 1991**; mascot: **Tux** the penguin.
   - Licence: **GNU GPL**; Linux is **Unix-like**, not Unix.
   - Default shell in most distributions: **bash**.
   - Android is based on the Linux kernel.

   </blockquote>
   </details>

16. **In a computer, folder opening is denied by which of the following names?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*  
   A) con  
   B) com  
   C) mak  
   D) make

   answer: A — con  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) con.** `CON` is a reserved device name in Windows (it means the *console*: keyboard and screen), so a file or folder cannot be created or opened with that name.

   Since MS-DOS, Windows has kept some names for devices. When a program uses one of these names, Windows treats it as the device, not as a file. So if you try to create or open a folder named `con`, Windows refuses (it says the name is invalid or reserved). Microsoft's file-naming rules list these reserved names: **CON, PRN, AUX, NUL, COM1–COM9 and LPT1–LPT9**. The rule also covers the same names with an extension, such as `con.txt`, and it ignores upper or lower case.

   Why the other options are wrong:
   - **B) com** — only `COM1` to `COM9` (serial ports) are reserved; plain `com` is allowed.
   - **C) mak** — an ordinary name; `.mak` is just a makefile extension.
   - **D) make** — an ordinary name (also a build tool on Linux), allowed as a folder name.

   **Remember for the exam**

   | Reserved name | Device |
   |---|---|
   | CON | Console (keyboard/screen) |
   | PRN | Printer |
   | AUX | Auxiliary device |
   | NUL | Null device (discards data) |
   | COM1–COM9 | Serial ports |
   | LPT1–LPT9 | Parallel (printer) ports |

   - Characters not allowed in Windows file names: `\ / : * ? " < > |`.

   </blockquote>
   </details>

17. **Which of the following contains configuration information of a window?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*  
   A) .exe  
   B) .ini  
   C) .dill  
   D) .chm

   answer: B — .ini  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) .ini.** An `.ini` (initialization) file is a plain-text file that stores configuration settings for Windows and for programs.

   An INI file is organised into *sections* written in square brackets, and each section holds `key = value` pairs. A program reads its INI file when it starts, to learn its settings. Older Windows versions kept system settings in `win.ini` and `system.ini`; today Windows still uses `desktop.ini` to store how a folder looks (its icon, for example). Newer Windows versions keep most settings in the *Registry* instead.

   ```ini
   ; display settings
   [window]
   width = 800
   title = Main Editor
   ```

   Why the other options are wrong:
   - **A) .exe** is an executable program file, not a settings file.
   - **C) .dill** is not a real Windows extension (it is probably a misprint of `.dll`, Dynamic Link Library — a library of shared code, not configuration).
   - **D) .chm** is a Compiled HTML Help file used for help documents.

   **Remember for the exam**
   - `.ini` → configuration; `.sys` → system/driver file; `.dll` → shared library; `.bat` → batch script; `.log` → log file; `.tmp` → temporary file.
   - Comments in INI files start with `;`.
   - Modern Windows stores most configuration in the **Registry** (edited with `regedit`).

   </blockquote>
   </details>

18. **Where is the Boot strapping program stored?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) ROM  
   B) Hard disk  
   C) CD  
   D) RAM

   answer: A — ROM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) ROM.** The bootstrap program is stored in ROM (firmware), because it must already be there the moment the power is switched on.

   *ROM* (Read-Only Memory) is *non-volatile*: it keeps its contents without power. *RAM* is *volatile*: it is empty when the computer starts. So the first instructions the CPU runs must come from ROM (today usually flash memory/EEPROM holding the BIOS or UEFI firmware). This bootstrap code tests the hardware, finds the boot device and loads the operating system from the disk into RAM.

   Why the other options are wrong:
   - **B) Hard disk** stores the operating system and the second-stage boot loader (in the MBR or EFI partition), but the CPU cannot read the disk until the ROM code has started it.
   - **C) CD** is only an optional boot device; the code that reads it is itself in ROM.
   - **D) RAM** is empty at power-on, so the bootstrap program cannot be stored there.

   **Remember for the exam**
   - Firmware = software stored in ROM/flash (BIOS, UEFI).
   - ROM types: **PROM** (program once), **EPROM** (erase with UV light), **EEPROM** (erase electrically; flash is a kind of EEPROM).
   - After the bootstrap program, the **kernel** is loaded into RAM.
   - **MBR** = first 512-byte sector of the boot disk; holds the boot loader and partition table.

   </blockquote>
   </details>

19. **Which one of the first 64-bit operating system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   A) Windows Vista  
   B) Mac  
   C) Linux  
   D) Windows XP

   answer: C — Linux  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Linux.** Of the four options, Linux was the first to run as a 64-bit operating system: it was ported to DEC's 64-bit Alpha processor in the mid-1990s (1994–1995).

   A *64-bit operating system* uses 64-bit registers and memory addresses, so it can address far more than the 4 GB limit of 32-bit systems. Linus Torvalds started porting Linux to the 64-bit DEC Alpha chip in 1994, and it ran there by 1995. Microsoft's first 64-bit desktop Windows came much later. Note that 64-bit Unix systems existed even before Linux (Cray UNICOS in 1985, DEC OSF/1 for Alpha in 1993), but none of them is among the options.

   Why the other options are wrong:
   - **A) Windows Vista** (2007) came with 64-bit editions, but after Windows XP's.
   - **B) Mac** — Mac OS X gained partial 64-bit support in 10.4 Tiger (2005) and became fully 64-bit later.
   - **D) Windows XP** — Windows XP 64-Bit Edition (for Intel Itanium) was released in 2001 and XP Professional x64 Edition in 2005, both well after 64-bit Linux.

   **Remember for the exam**
   - 32-bit OS can address at most $2^{32}$ bytes = 4 GB of RAM.
   - First 64-bit Windows: **Windows XP 64-Bit Edition (2001, Itanium)**.
   - 64-bit x86 architecture is called **x86-64 / AMD64** (designed by AMD, 2003).

   </blockquote>
   </details>

20. **Which one is the first 64-bit operating system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) Windows Vista  
   (b) Mac  
   (c) Worm  
   (d) Spyware

   answer: b — Mac  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Mac.** Of the four options only Windows Vista and Mac are operating systems, and Apple's Mac OS X added 64-bit support before Windows Vista was released.

   A **64-bit operating system** is an OS that can use a 64-bit processor fully. It can run 64-bit programs and address far more than 4 GB of RAM. Apple's Power Mac G5 (2003) was the first 64-bit personal computer, and Mac OS X Panther and Tiger (2003–2005) added 64-bit support step by step. Windows Vista arrived only in 2007. Note that, strictly speaking, neither option is the very first 64-bit OS: Cray's UNICOS (a 64-bit Unix, mid-1980s) and DEC's OSF/1 for the Alpha chip (1993) came much earlier. Exams that ask this question expect "Mac" from the given list.

   **Why the other options are wrong**
   - (a) Windows Vista — came in 2007, after 64-bit Mac OS X and even after Windows XP x64 (2005).
   - (c) Worm — a self-copying malware program, not an OS.
   - (d) Spyware — malware that secretly collects user data, not an OS.

   **Remember for the exam**

   | OS / system | 64-bit milestone |
   |---|---|
   | Cray UNICOS | about 1985, early 64-bit Unix |
   | DEC OSF/1 (Digital UNIX) | 1993, on 64-bit Alpha |
   | Windows XP Professional x64 | 2005 |
   | Mac OS X Tiger | 2005, 64-bit command-line apps |
   | Windows Vista | 2007, first mainstream desktop Windows sold in 32- and 64-bit |
   | Mac OS X Snow Leopard | 2009, first fully 64-bit Mac OS |

   - A 32-bit OS can address at most $2^{32}$ bytes = 4 GB of memory.
   - Worm, virus, trojan, spyware and ransomware are all types of **malware**.

   </blockquote>
   </details>

21. **Who preside the interface between a process and the OS?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Kernel  
   (b) System calls  
   (c) Command  
   (d) Graphical user

   answer: b — System calls  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) System calls.** A *system call* is the programming interface through which a running process asks the operating system to do something for it.

   A **process** is a program in execution. It runs in **user mode**, where it cannot touch hardware directly. When it needs a service — read a file, create a new process, get memory, send data over the network — it makes a system call. The CPU then switches to **kernel mode**, the kernel does the job safely, and control returns to the process. So system calls are the gate between a process and the OS. In C programs we usually call library functions such as `printf()` or `fopen()`, and these library functions make the real system calls (`write()`, `open()`) for us.

   **Why the other options are wrong**
   - (a) Kernel — the kernel is the core of the OS itself, the thing being called, not the interface to it.
   - (c) Command — commands are typed by a user into a shell (the user's interface), not used by a process.
   - (d) Graphical user (interface) — a GUI is the interface between a *user* and the OS, not between a *process* and the OS.

   **Remember for the exam**

   | Type of system call | Unix examples |
   |---|---|
   | Process control | `fork()`, `exec()`, `exit()`, `wait()` |
   | File management | `open()`, `read()`, `write()`, `close()` |
   | Device management | `ioctl()`, `read()`, `write()` |
   | Information maintenance | `getpid()`, `alarm()`, `sleep()` |
   | Communication | `pipe()`, `shmget()`, `mmap()` |

   - User ↔ OS interface: **shell / GUI**. Process ↔ OS interface: **system call**.
   - A system call causes a switch from user mode to kernel mode (a *mode switch*).

   </blockquote>
   </details>

22. **Which O/S is recommended for real time system?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) Windows  
   B) Unix  
   C) Oracle  
   D) None of this

   answer: D — None of this  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) None of this.** A real-time system needs a **real-time operating system (RTOS)**, and none of the printed options is one.

   A **real-time system** is a system where the answer must come within a fixed time limit called a *deadline*. Examples are airbag controllers, pacemakers, robot arms and air-traffic control. An RTOS is built for this: it has *predictable* (deterministic) scheduling, very low interrupt delay and priority-based preemption, so it can promise that a task finishes before its deadline. Ordinary Windows and Unix are **general-purpose, time-sharing** OSs. They try to be fair and fast on average, but they do not promise any deadline, so they are not recommended for real-time work.

   **Why the other options are wrong**
   - A) Windows — a general-purpose desktop/server OS with no timing guarantee.
   - B) Unix — a time-sharing OS; it shares the CPU fairly among users but gives no deadline guarantee. Only special real-time variants (like RTLinux or LynxOS) are real-time, not plain Unix.
   - C) Oracle — a database management system, not an operating system at all.

   **Remember for the exam**

   | Type | Deadline miss means | Example use |
   |---|---|---|
   | Hard real-time | system failure, can be dangerous | airbag, pacemaker, missile control |
   | Firm real-time | result becomes useless | some trading systems |
   | Soft real-time | only lower quality | video streaming, online games |

   - Examples of RTOS: **VxWorks, QNX, FreeRTOS, µC/OS (MicroC/OS), RTLinux, Windows CE**.
   - Key RTOS terms: deadline, determinism, low latency, priority-based preemptive scheduling.

   </blockquote>
   </details>

23. **Which OS is recommended for a real-time system?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 583]*  
   (a) Windows  
   (b) Unix  
   (c) Oracle  
   (d) µC/OS

   answer: d — µC/OS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) µC/OS.** µC/OS (MicroC/OS) is a **real-time operating system (RTOS)** kernel made for small embedded devices, so it is the right choice for a real-time system.

   A **real-time system** must give its output within a strict time limit called a *deadline*. An RTOS makes this possible with *deterministic* behaviour: a task with higher priority always preempts a lower one, and the time to react to an interrupt is small and known in advance. µC/OS is a small, priority-based, preemptive kernel written in C. It runs on microcontrollers inside things like medical devices, cars and industrial machines, where missing a deadline is not allowed. Some book answer keys print (a), but that is a mistake — ordinary Windows is a general-purpose OS.

   **Why the other options are wrong**
   - (a) Windows — a general-purpose OS; it gives good average speed but no deadline guarantee. (Only the separate embedded product Windows CE has real-time features.)
   - (b) Unix — a time-sharing OS designed for fairness among users, not for deadlines.
   - (c) Oracle — a database management system, not an OS.

   **Remember for the exam**
   - Common RTOS names: **µC/OS, VxWorks, QNX, FreeRTOS, RTLinux, LynxOS, Windows CE**.
   - Hard real-time: a missed deadline is a failure (airbag, pacemaker). Soft real-time: a missed deadline only lowers quality (video streaming).
   - RTOS scheduling is usually **priority-based and preemptive**; Rate Monotonic and Earliest Deadline First (EDF) are classic real-time scheduling algorithms.
   - General-purpose OS goal = high throughput and fairness; RTOS goal = predictability and meeting deadlines.

   </blockquote>
   </details>

24. **Generally what type of server OS is chosen, where security concern is a great issue?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Windows XP  
   B) Windows Server 2000  
   C) DOS V  
   D) UNIX

   answer: D — UNIX  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) UNIX.** When security is the main concern, a UNIX (or Unix-like) server OS is generally chosen because security is built into its design.

   UNIX was a **multi-user** system from the start. Every user has a user ID, and every file has an owner, a group and **read / write / execute permissions** for owner, group and others. Normal users cannot change system files; only the **root** (superuser) account can. Server programs usually run under their own limited accounts, so if one is attacked, the damage stays small. Malware that infects an ordinary user account cannot easily reach the whole system. This strong separation, plus decades of use on servers, is why UNIX is the usual answer when security matters.

   **Why the other options are wrong**
   - A) Windows XP — a desktop OS, not a server OS, and long out of support.
   - B) Windows Server 2000 — an old server OS with a weaker security record compared with UNIX.
   - C) DOS — a single-user, single-tasking OS with no file permissions or user accounts at all.

   **Remember for the exam**
   - UNIX file permission string: `rwxr-xr--` = owner (rwx), group (r-x), others (r--).
   - Numeric form: r = 4, w = 2, x = 1, so `chmod 754 file` gives `rwxr-xr--`.
   - `root` has user ID 0 and can override all permissions.
   - Passwords are stored in hashed form in `/etc/shadow`, readable only by root; `/etc/passwd` holds account information.
   - Unix-like server OSs: Linux, FreeBSD, Solaris, AIX, HP-UX.

   </blockquote>
   </details>

25. **The command password issued without an argument with change the password of –** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Root user  
   B) Current user  
   C) User with lowest user id  
   D) User with lowest group id

   answer: B — Current user  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Current user.** The command (`passwd`) run with no user name changes the password of the user who is logged in and running it.

   In Linux/Unix the `passwd` command changes an account's password. Its user-name argument is optional. If you leave it out, `passwd` works on *your own* account: it asks for your current password, then asks for the new password twice and checks that it is strong enough. Only the **superuser (root)** may give another user's name, as in `passwd alice`, and root does not need to know the old password. So a normal user can only ever change their own password.

   **Why the other options are wrong**
   - A) Root user — root's password changes only if root runs `passwd` (or names root explicitly); an ordinary user cannot change it.
   - C) User with lowest user ID — that is root (UID 0); `passwd` never picks an account by ID number.
   - D) User with lowest group ID — group IDs are not used to choose the account at all.

   **Remember for the exam**

   | Command | Effect |
   |---|---|
   | `passwd` | change your own password |
   | `passwd username` | change another user's password (root only) |
   | `passwd -l username` | lock the account |
   | `passwd -d username` | delete the password |
   | `passwd -e username` | force a change at next login |

   - `/etc/passwd` stores account information; `/etc/shadow` stores the hashed passwords and is readable only by root.
   - Root (superuser) always has UID 0.

   </blockquote>
   </details>

26. **Which one loads first when you boot up your Computer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   A) BIOS  
   B) Operating System  
   C) Keyboard driver  
   D) None of them

   answer: A — BIOS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) BIOS.** When you switch on a computer, the BIOS is the first program that runs; it checks the hardware and then starts loading the operating system.

   **BIOS** (Basic Input/Output System) is *firmware* — software stored permanently on a chip on the motherboard (ROM or flash), so it is available the moment power comes on. The boot steps are:

   - Step 1: the CPU starts running BIOS (or its modern replacement, UEFI) code.
   - Step 2: BIOS runs **POST** (Power-On Self-Test) to check the CPU, RAM, keyboard and disks. A problem gives an error message or beep codes.
   - Step 3: BIOS finds a bootable device and reads its first sector, the **MBR** (Master Boot Record), which holds the **boot loader** (e.g. GRUB, Windows Boot Manager).
   - Step 4: the boot loader loads the OS **kernel** into RAM, and the kernel starts the rest of the system.

   ![Booting process flow: System startup BIOS, then MBR boot loader, then GRUB, then kernel init, then INIT, then run level](images/operating-system-booting-process.png)
   *Figure: Steps of the booting process, starting with BIOS. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - B) Operating System — loaded later by the boot loader, after BIOS has finished.
   - C) Keyboard driver — a driver is part of the OS, so it loads after the OS kernel.
   - D) None of them — wrong, because BIOS does load first.

   **Remember for the exam**
   - **Bootstrap loader / boot loader**: the small program that loads the OS. GRUB and LILO are Linux boot loaders.
   - **Cold boot**: starting from power-off (full POST). **Warm boot**: restart without power-off (e.g. Ctrl+Alt+Del).
   - BIOS settings are kept in **CMOS** memory, powered by a small battery.
   - MBR is the first sector (512 bytes) of the disk; UEFI systems use **GPT** instead.

   </blockquote>
   </details>

27. **Which OS is recommended for real time systems?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   A) Windows  
   B) Unix  
   C) Oracle  
   D) None of them

   answer: D — None of them  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) None of them.** A real-time system needs a dedicated **real-time operating system (RTOS)**, and Windows, Unix and Oracle are not RTOSs.

   A **real-time system** must finish each task before a fixed time limit called a *deadline* — for example an airbag controller, a heart pacemaker or a factory robot. An RTOS guarantees this with *deterministic* (predictable) timing: priority-based preemptive scheduling, very small and known interrupt delay, and little background work. General-purpose OSs like Windows and Unix aim for good *average* speed and fairness among many users. They can pause a task for an unknown time (for example during paging or disk activity), so they cannot promise deadlines. That is why none of the printed options is recommended.

   **Why the other options are wrong**
   - A) Windows — a general-purpose desktop OS with no deadline guarantee.
   - B) Unix — a time-sharing OS; only special real-time variants (RTLinux, LynxOS) are suitable, not plain Unix.
   - C) Oracle — a database management system, not an operating system.

   **Remember for the exam**

   | | General-purpose OS | Real-time OS |
   |---|---|---|
   | Main goal | throughput, fairness | meet every deadline |
   | Timing | varies | predictable (deterministic) |
   | Scheduling | time-sharing, fair | priority-based preemptive |
   | Examples | Windows, Linux, macOS | VxWorks, QNX, FreeRTOS, µC/OS, RTLinux |

   - Hard real-time: a missed deadline is a failure. Soft real-time: a missed deadline only lowers quality.

   </blockquote>
   </details>

28. **Multiprogramming systems ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Are easier to develop than single programming system  
   b. Execute each job faster  
   c. Execute more jobs in the same time  
   d. Are used only on large mainframe computers.

   answer: c — Execute more jobs in the same time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Execute more jobs in the same time.** Multiprogramming keeps the CPU busy by switching to another job whenever the current one waits for I/O, so more jobs finish in a given time.

   In **multiprogramming**, several programs (jobs) are kept in main memory at the same time. When the running job has to wait for input/output — for example reading from a disk — the CPU does not sit idle. The OS switches the CPU to another job that is ready. When the I/O finishes, the first job can continue later. Because the CPU is almost never idle, **CPU utilization** goes up and **throughput** (jobs completed per unit time) goes up. But each single job does not run faster; it may even take a little longer because it shares the CPU.

   ![Multiprogramming: Job 1, Job 2, Job 3 and the operating system each in its own memory partition](images/operating-system-multiprogramming-os.webp)
   *Figure: In multiprogramming several jobs sit in memory partitions together with the OS. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Easier to develop — no; they need scheduling, memory management and protection, so they are harder to build.
   - (b) Execute each job faster — no; a single job does not speed up, only the total work done increases.
   - (d) Used only on large mainframes — no; every modern PC and phone OS uses multiprogramming.

   **Remember for the exam**

   | Term | Main idea |
   |---|---|
   | Multiprogramming | many jobs in memory, CPU switches when a job waits for I/O; goal: CPU utilization |
   | Multitasking / time-sharing | CPU switches by time slice; goal: quick response to users |
   | Multiprocessing | two or more CPUs work in parallel |
   | Multithreading | many threads inside one process |

   - Degree of multiprogramming = number of processes in memory; if it is too high, **thrashing** can occur.

   </blockquote>
   </details>

29. **OS System Calls performs the following basic operations on files:** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Read, Write, Delete  
   (b) Write, Print, Reposition  
   (c) Delete, Truncate, Sort data  
   (d) Modify, update, sort data

   answer: a — Read, Write, Delete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Read, Write, Delete.** Reading, writing and deleting are basic file operations that a program performs through OS system calls.

   A **system call** is a request from a program to the operating system kernel. Programs cannot touch the disk directly, so for every file action they ask the OS. The classic textbook list of basic file operations is: **create, open, read, write, reposition (seek), delete, truncate and close**. Read copies data from a file into memory, write copies data from memory into a file, and delete removes the file and frees its disk space. All three appear in that list, so option (a) is fully correct.

   **Why the other options are wrong**
   - (b) Write, Print, Reposition — write and reposition are file operations, but *print* is a device/application job, not a basic file system call.
   - (c) Delete, Truncate, Sort data — sorting is done by application programs, not by a file system call.
   - (d) Modify, update, sort data — these are application-level actions on data, not OS file operations.

   **Remember for the exam**

   | Operation | What it does | Unix call |
   |---|---|---|
   | Create | make a new empty file | `creat()` / `open()` with `O_CREAT` |
   | Open / Close | start / end use of a file | `open()`, `close()` |
   | Read | copy data from file to memory | `read()` |
   | Write | copy data from memory to file | `write()` |
   | Reposition (seek) | move the file pointer | `lseek()` |
   | Delete | remove the file | `unlink()` |
   | Truncate | erase contents, keep attributes | `truncate()` |

   - The OS keeps an **open-file table** with the file pointer, open count and access rights of every open file.

   </blockquote>
   </details>

## Virtual Memory & Paging (25)

1. **Which memory allocation strategy selects the smallest free block that fits a request?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) First Fit  
   B) Worst Fit  
   C) Best Fit  
   D) Next Fit

   answer: C — Best Fit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Best Fit.** Best Fit searches all free memory blocks and picks the *smallest* block that is still big enough for the request.

   When processes are loaded into memory, the free spaces between them are called **holes**. The OS needs a rule to choose a hole for each new request. In **Best Fit**, the OS checks every hole and chooses the one that leaves the smallest leftover piece. This wastes the least space for that request. The downside is that it must scan the whole list (slower), and it leaves many tiny holes that are too small to use — a form of **external fragmentation**.

   Example: free holes of 100 KB, 500 KB, 200 KB, 300 KB; request = 212 KB.
   - First Fit → 500 KB (the first hole that fits)
   - Best Fit → 300 KB (the smallest hole that fits)
   - Worst Fit → 500 KB (the largest hole)

   **Why the other options are wrong**
   - A) First Fit — takes the *first* hole that is big enough, not the smallest.
   - B) Worst Fit — takes the *largest* hole.
   - D) Next Fit — like First Fit, but starts searching from where the last allocation ended.

   **Remember for the exam**

   | Strategy | Picks | Note |
   |---|---|---|
   | First Fit | first hole that fits | fastest |
   | Next Fit | first fit, starting after the last allocation | spreads allocations |
   | Best Fit | smallest hole that fits | least leftover, but tiny useless holes |
   | Worst Fit | largest hole | leaves big leftover; usually worst |

   - First Fit and Best Fit are generally better than Worst Fit in both speed and memory use.
   - External fragmentation is fixed by **compaction** or avoided by **paging**.

   </blockquote>
   </details>

2. **Which page replacement algorithm can exhibit Belady's anomaly?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) LRU  
   (b) Optimal  
   (c) FIFO  
   (d) LFU

   answer: c — FIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) FIFO.** FIFO page replacement can show Belady's anomaly, where giving a process *more* frames causes *more* page faults.

   A **page fault** happens when a program needs a page that is not in RAM. **Page replacement** decides which page in RAM to throw out when RAM is full. **FIFO** (First In, First Out) always removes the page that came in earliest, even if it is still being used a lot. Normally more frames mean fewer faults, but with FIFO this is not always true. The classic example is the reference string `1 2 3 4 1 2 5 1 2 3 4 5`: FIFO gives **9 faults with 3 frames** but **10 faults with 4 frames**. This strange result is **Belady's anomaly**.

   **Why the other options are wrong**
   - (a) LRU — a *stack algorithm*: the pages kept with n frames are always a subset of those kept with n+1 frames, so more frames never hurt.
   - (b) Optimal — also a stack algorithm, so it never shows the anomaly.
   - (d) LFU — counts how often each page is used; it is also listed among the algorithms free from the anomaly.

   **Remember for the exam**

   | Algorithm | Replaces | Belady's anomaly? |
   |---|---|---|
   | FIFO | oldest page in memory | **Yes** |
   | Second Chance (Clock) | oldest page whose reference bit is 0 | Yes (can show it) |
   | Random | any page | Yes (can show it) |
   | LRU | page unused for the longest time | No |
   | Optimal (OPT) | page not needed for the longest time in future | No |

   - Optimal gives the fewest faults but needs future knowledge, so it is used only as a benchmark.
   - Belady's anomaly happens only for *some* reference strings, not all.

   </blockquote>
   </details>

3. **A computer system uses a 32-bit virtual address and a page size 4 KB. How many bits are required for the page offset?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) 10 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

   answer: b — 12 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 12 bits.** The page offset must be able to point to every byte inside one page, so offset bits = $\log_2(\text{page size})$ = $\log_2(4096)$ = 12.

   In **paging**, a virtual (logical) address is split into two parts: the **page number** (which page) and the **page offset** (which byte inside that page). The size of the page alone decides how many offset bits are needed.

   - Step 1: page size = 4 KB = 4 × 1024 = 4096 bytes.
   - Step 2: 4096 = $2^{12}$, so 12 bits are needed to number the bytes 0 to 4095.
   - Step 3: page offset = **12 bits**.
   - Step 4 (extra): page number bits = 32 − 12 = 20, so there are $2^{20}$ (about 1 million) pages.

   ![Paging address translation: logical address split into page number p and offset d, page table maps p to frame f, physical address is f plus d](images/operating-system-paging-pages-to-frames.webp)
   *Figure: The page number goes through the page table; the offset d is copied unchanged into the physical address. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) 10 bits — that is for a 1 KB ($2^{10}$) page.
   - (c) 16 bits — that is for a 64 KB ($2^{16}$) page.
   - (d) 20 bits — that is the *page number* part (32 − 12), not the offset.

   **Remember for the exam**
   - Offset bits = $\log_2$(page size); page number bits = address bits − offset bits.
   - Number of pages = $2^{\text{page number bits}}$; page table size = number of pages × size of one entry.
   - Example: 32-bit address, 4 KB page, 4-byte entry → $2^{20}$ × 4 B = 4 MB page table.
   - The frame size always equals the page size, so the offset is the same in the logical and physical address.

   </blockquote>
   </details>

4. **Virtual memory allows:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Faster Internet access  
   (b) Execution of programs larger than physical RAM  
   (c) Permanent storage of files  
   (d) Elimination of secondary storage

   answer: b — Execution of programs larger than physical RAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Execution of programs larger than physical RAM.** Virtual memory keeps only the needed parts of a program in RAM and the rest on disk, so a program bigger than RAM can still run.

   **Virtual memory** is a technique that gives each process the illusion of a large, continuous memory, even though the real RAM is smaller. The program's memory is divided into pages. Only the pages being used right now are loaded into RAM; the others stay in a **swap area** on the hard disk or SSD. When the program needs a page that is not in RAM, a **page fault** occurs and the OS brings that page in from disk (this is called **demand paging**). The **MMU** (memory management unit) translates the program's virtual addresses into real physical addresses.

   ![Virtual memory: pages of virtual memory mapped through a memory map to physical memory frames or to the disk](images/operating-system-virtual-memory-overview.webp)
   *Figure: Some virtual pages are mapped to RAM frames, others are kept on disk. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Faster Internet access — virtual memory has nothing to do with networking.
   - (c) Permanent storage of files — that is the job of the file system on disk; virtual memory holds temporary process data.
   - (d) Elimination of secondary storage — the opposite: virtual memory *depends on* the disk.

   **Remember for the exam**
   - Benefits: programs larger than RAM, more programs in memory at once (higher multiprogramming), each process gets its own protected address space.
   - Drawback: disk is far slower than RAM, so too many page faults cause **thrashing**.
   - Implemented by **demand paging** (most common) or **demand segmentation**.
   - Swap space = page file (`pagefile.sys` in Windows, swap partition/file in Linux).

   </blockquote>
   </details>

5. **There are minor and major page faults in an Operating System (OS). Which of the fault following is an appropriate action of the OS when a major page.** *[Senior Officer (IT) 2025 nipu bhai mcq 581], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Asking the user to input the instruction corresponding to the page  
   (b) Looking for a page in CPU cache  
   (c) Looking for a page in virtual memory on the hard disk  
   (d) Looking for the missed block corresponding to the page

   answer: c — Looking for a page in virtual memory on the hard disk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Looking for a page in virtual memory on the hard disk.** A major page fault means the page is not in RAM at all, so the OS must read it from the backing store (swap area) on the disk.

   A **page fault** is a trap (interrupt) raised by the hardware when a program uses a page that is not currently mapped in RAM. There are two kinds:
   - **Minor (soft) page fault** — the page is already somewhere in RAM (for example, another process loaded the same shared library), but it is not yet mapped for this process. The OS only updates the page table; no disk access is needed.
   - **Major (hard) page fault** — the page is not in RAM. The OS finds a free frame (or evicts a page, writing it back first if it was modified), reads the page from the disk, updates the page table and restarts the instruction. Because disk access is slow, major faults are expensive.

   **Why the other options are wrong**
   - (a) Asking the user — page faults are handled fully by the OS; the user never sees them.
   - (b) Looking in the CPU cache — a cache miss is a hardware event handled without the OS, and the page is not in RAM, so it cannot be in the cache either.
   - (d) Looking for the missed block — this describes handling a cache miss, not a page fault.

   **Remember for the exam**

   | Fault type | Page location | OS action |
   |---|---|---|
   | Minor (soft) | already in RAM | just update page table |
   | Major (hard) | on disk | read page from disk into a frame |
   | Invalid | address not in process space | send segmentation fault (SIGSEGV) |

   - The **valid–invalid bit** in the page table tells whether a page is in memory.
   - Effective access time = $(1-p) \times$ memory time + $p \times$ page-fault service time, where p is the page fault rate.

   </blockquote>
   </details>

6. **Which of the following correctly describes thrashing in virtual memory"** *[Senior Officer (IT) 2025 nipu bhai mcq 582], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) Fragmentation of files on disk  
   (b) Paging activity so frequent that CPU utilization drops  
   (c) Buffer overflow caused by memory leak  
   (d) Cache misses in pipeline execution

   answer: b — Paging activity so frequent that CPU utilization drops  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Paging activity so frequent that CPU utilization drops.** Thrashing is the state where the system spends most of its time moving pages between RAM and disk instead of running programs.

   Each process needs a certain set of pages to run smoothly, called its **working set** (the pages it is using right now). If too many processes are loaded and each gets too few frames, a process faults, the OS steals a frame from another process, that process then faults, and so on. The disk is busy all the time, but the CPU waits, so **CPU utilization falls sharply**. Worse, the OS may see the idle CPU and admit even more processes, which makes the problem bigger.

   ![Graph of CPU utilization versus degree of multiprogramming: rises to an optimal point and then falls in the thrashing region](images/operating-system-thrashing-cpu-utilization.webp)
   *Figure: CPU utilization rises with more processes until a peak, then collapses when thrashing starts. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Fragmentation of files on disk — that is disk fragmentation, not a virtual memory problem.
   - (c) Buffer overflow from a memory leak — a programming bug, unrelated to paging.
   - (d) Cache misses in pipeline execution — a CPU hardware issue, not page swapping.

   **Remember for the exam**
   - Cause: degree of multiprogramming too high / too few frames per process.
   - If total working-set demand D > available frames m → thrashing.
   - Fixes: **working set model**, **page fault frequency (PFF)** control, reduce the degree of multiprogramming (suspend some processes), add more RAM.
   - Thrashing is explained by the **locality of reference** principle.

   </blockquote>
   </details>

7. **Thrashing occurs when:** *[49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) too many processes wait for I/O  
   (b) CPU is under-utilized  
   (c) processes spend more time swapping pages than executing instructions  
   (d) Memory is fragmented

   answer: c — processes spend more time swapping pages than executing instructions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) processes spend more time swapping pages than executing instructions.** That is the exact meaning of thrashing.

   In virtual memory, pages move between RAM and disk on demand. Every process has a **working set** — the group of pages it is actively using. If the OS gives a process fewer frames than its working set needs, the process faults again and again: it brings a page in, throws out a page it will need soon, then faults on that page. When many processes do this together, the disk is always busy with paging, and very little real work gets done. This is **thrashing**. It usually happens when the **degree of multiprogramming** (number of processes in memory) is too high.

   **Why the other options are wrong**
   - (a) Too many processes wait for I/O — normal I/O waiting is not thrashing; thrashing is specifically about *page* swapping.
   - (b) CPU is under-utilized — this is a *result* (symptom) of thrashing, not its definition; low CPU use can have many other causes.
   - (d) Memory is fragmented — fragmentation means unusable small holes in memory, a different problem.

   **Remember for the exam**

   | Point | Fact |
   |---|---|
   | Symptom | very high page fault rate, low CPU utilization, busy disk |
   | Cause | too many processes, too few frames each |
   | Condition | sum of working sets D > total frames m |
   | Cures | working set model, page fault frequency (PFF), lower multiprogramming, more RAM |
   | Related principle | locality of reference |

   - Local page replacement (a process replaces only its own pages) limits thrashing to that one process.

   </blockquote>
   </details>

8. **To keep track of how many frames have been allocated, how many are there, and how many are available, operating system maintain a—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 500 (ET: ANZA)]*  
   (a) Memory table  
   (b) Page table  
   (c) mapping table  
   (d) frame table

   answer: d — frame table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) frame table.** The OS keeps a *frame table* to know which physical frames are allocated, which are free, and how many frames there are in total.

   In paging, physical memory (RAM) is cut into fixed-size blocks called **frames**. The OS must always know the state of each frame so it can give free frames to processes and take them back. For this it keeps a **frame table**: it has **one entry per physical frame**, and each entry says whether the frame is free or allocated and, if allocated, which page of which process is in it. Silberschatz's *Operating System Concepts* describes the frame table as exactly this structure. During page replacement the OS updates both the frame table and the page tables of the processes involved.

   **Why the other options are wrong**
   - (a) Memory table — not a standard term for this structure.
   - (b) Page table — there is one page table *per process*; it maps that process's pages to frames, but it does not show which frames are free system-wide.
   - (c) Mapping table — a general name, not the specific structure that tracks frames.

   **Remember for the exam**

   | Structure | One per | Maps / stores |
   |---|---|---|
   | Page table | process | page number → frame number |
   | Frame table | system (one for all RAM) | frame → free or (process, page) |
   | Inverted page table | system | one entry per frame: (process ID, page) |
   | TLB | CPU (hardware cache) | recently used page → frame entries |

   - The OS also keeps a **free-frame list** to find free frames quickly.
   - The page table base is held in the **PTBR** (page-table base register).

   </blockquote>
   </details>

9. **Which of the following page replacement algorithms suffers from Belady’s anomaly?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) FIFO  
   b) LRU  
   c) Optimal Page Replacement  
   d) Both LRU and FIFO

   answer: a — FIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) FIFO.** Only FIFO can show Belady's anomaly here; LRU and Optimal are *stack algorithms* and never do.

   **Belady's anomaly** is the surprising case where giving a process more page frames increases its number of page faults. It happens with **FIFO** (First In, First Out), which always evicts the page that has been in memory the longest, whether or not it is still being used. With the reference string `1 2 3 4 1 2 5 1 2 3 4 5`:

   | Frames | FIFO page faults |
   |---|---|
   | 3 | 9 |
   | 4 | 10 |

   More frames gave more faults — that is the anomaly.

   **Why the other options are wrong**
   - b) LRU — a stack algorithm: the pages in memory with n frames are always a subset of the pages with n+1 frames, so adding frames can never add faults. (On the same string LRU gives 10 faults with 3 frames and 8 with 4.)
   - c) Optimal — also a stack algorithm, so it is free from the anomaly.
   - d) Both LRU and FIFO — wrong because LRU does not suffer from it.

   **Remember for the exam**
   - Suffer from Belady's anomaly: **FIFO**, Second Chance (Clock), Random.
   - Never suffer: **LRU, Optimal, LFU** (stack algorithms).
   - Optimal gives the minimum possible faults but needs knowledge of future references.
   - LRU is usually implemented with counters/timestamps or a stack, or approximated with a reference bit.

   </blockquote>
   </details>

10. **A CPU generates 32-bit virtual addresses. The page size is 4 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 128 page table entries and is 4-way set associative. The minimum size of the TLB tag is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) 11 bits  
   (b) 13 bits  
   (c) 15 bits  
   (d) 20 bits

   answer: c — 15 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 15 bits.** The page number is 20 bits; 5 of them pick the TLB set, so the remaining 15 bits must be stored as the tag. This is GATE CS 2006, and its official answer is 15 bits.

   A **TLB** (Translation Look-aside Buffer) is a small, fast hardware cache that stores recent *page number → frame number* translations, so the CPU does not have to read the page table in RAM every time. A **4-way set-associative** TLB is split into *sets*; each set holds 4 entries. Part of the page number chooses the set (the **index**), and the rest is stored and compared (the **tag**).

   - Step 1: page size = 4 KB = $2^{12}$ bytes → offset = 12 bits.
   - Step 2: virtual page number (VPN) = 32 − 12 = **20 bits**.
   - Step 3: number of sets = 128 entries ÷ 4 ways = 32 = $2^5$ → index = **5 bits**.
   - Step 4: tag = VPN bits − index bits = 20 − 5 = **15 bits**.

   ![Paging with TLB: CPU logical address p and d, TLB lookup gives frame on a hit, page table lookup on a miss](images/operating-system-page-table-with-tlb.webp)
   *Figure: Address translation with a TLB: on a TLB hit the frame number comes straight from the TLB; on a miss the page table is read. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) 11 bits — would need 9 index bits (512 sets), which does not match 128 entries / 4 ways.
   - (b) 13 bits — would need 7 index bits, i.e. a direct-mapped TLB with 128 sets.
   - (d) 20 bits — that is the tag of a *fully associative* TLB, where there is no index.

   **Remember for the exam**
   - Sets = entries ÷ associativity; index bits = $\log_2$(sets); tag = VPN bits − index bits.
   - Fully associative → 0 index bits; direct-mapped → sets = entries.
   - Effective access time with TLB = hit ratio × (TLB time + memory time) + miss ratio × (TLB time + 2 × memory time).

   </blockquote>
   </details>

11. **Logical Memory is broken into blocks of the same size called-** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Frames  
   b) Pages  
   c) raids  
   d) Blocks

   answer: b — Pages  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Pages.** In paging, *logical* memory is divided into equal-sized blocks called **pages**, and *physical* memory is divided into blocks of the same size called **frames**.

   **Logical memory** (also called virtual memory) is the memory as the program sees it — addresses from 0 up to the program's size. **Physical memory** is the real RAM. Paging cuts both into blocks of the same size, such as 4 KB. Any page can be placed into any free frame, so a program does not need one continuous piece of RAM. A **page table** records which frame holds each page. Because every block has the same size, there is no *external fragmentation*; the only waste is a little unused space in a process's last page (*internal fragmentation*).

   **Why the other options are wrong**
   - a) Frames — frames are the blocks of *physical* memory, not logical memory.
   - c) raids — RAID is a way of combining several disks for speed or safety; it has nothing to do with memory division.
   - d) Blocks — a general word, mostly used for disk storage units; the specific term for logical memory blocks is pages.

   **Remember for the exam**

   | Logical side | Physical side |
   |---|---|
   | Page | Frame |
   | Page number (p) | Frame number (f) |
   | Page offset (d) | same offset (d) |
   | Page size | = frame size |

   - Page table: one per process, maps page → frame.
   - Paging removes external fragmentation but can cause internal fragmentation.
   - Segmentation divides memory into *variable-size* segments (code, data, stack) and can cause external fragmentation.

   </blockquote>
   </details>

12. **What is the relationship between Paging and Virtual memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 570], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) Virtual memory came before Paging  
   (খ) When pages are created in disks, it is called a virtual memory  
   (গ) Virtual memory can never be implemented without paging  
   (ঘ) Both have the same concepts

   answer: খ — When pages are created in disks, it is called a virtual memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) When pages are created in disks, it is called a virtual memory.** Paging is the usual way to *build* virtual memory: pages that do not fit in RAM are kept on the disk, and that disk area together with RAM forms virtual memory.

   **Virtual memory** is the *idea* of giving a program more memory than the real RAM, by using disk space as an extension of RAM. **Paging** is a *technique* that divides memory into fixed-size pages (logical side) and frames (physical side). When paging is combined with a disk-based swap area — pages are loaded into RAM only when needed and the rest stay on disk — we get **demand-paged virtual memory**. So the two are related as *concept* (virtual memory) and *a way to implement it* (paging). The wording of option (খ) is loose, but it is the only statement that matches this relationship.

   **Why the other options are wrong**
   - (ক) Virtual memory came before paging — no; virtual memory was first built *using* paging (the Atlas computer, about 1962), so paging did not come later.
   - (গ) Virtual memory can never be implemented without paging — false; it can also be implemented with **segmentation** (demand segmentation).
   - (ঘ) Both have the same concepts — no; paging can be used without virtual memory (all pages kept in RAM), and virtual memory can use segmentation instead of paging.

   **Remember for the exam**

   | | Paging | Virtual memory |
   |---|---|---|
   | What it is | memory-management technique | concept / illusion of large memory |
   | Unit | fixed-size page and frame | pages or segments |
   | Needs a disk? | no | yes (swap space) |
   | Main benefit | no external fragmentation | programs larger than RAM |

   - Ways to implement virtual memory: **demand paging** (most common) and **demand segmentation**.
   - Swap space / page file lives on secondary storage (hard disk / SSD).

   </blockquote>
   </details>

13. **Consider a virtual memory system with FIFO page replacement policy. For an arbitrary page access pattern, increasing the number of page frames in main memory will–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Always decrease the number of page faults  
   b) Always increase the number of page faults  
   c) Sometimes increase the number of page faults  
   d) Never affect the number of page faults

   answer: c — Sometimes increase the number of page faults  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Sometimes increase the number of page faults.** Because of *Belady's anomaly*, adding frames under FIFO usually lowers the faults but, for some reference strings, raises them.

   **FIFO** (First In, First Out) page replacement removes the page that entered memory first, without checking whether it is still in use. Normally more frames mean more pages fit in RAM, so faults go down. But FIFO is not a *stack algorithm* — the set of pages it keeps with n+1 frames is not always a superset of the set it keeps with n frames. So for certain reference strings, more frames cause more faults. This is **Belady's anomaly**. Example string `1 2 3 4 1 2 5 1 2 3 4 5`: 3 frames → 9 faults, 4 frames → 10 faults. For most other strings, more frames still help, so the right word is "sometimes".

   ![Graph of FIFO page faults against number of frames, with the fault count rising from 9 at 3 frames to 10 at 4 frames](images/operating-system-beladys-anomaly-fifo-graph.webp)
   *Figure: Belady's anomaly under FIFO: faults go up when frames increase from 3 to 4. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - a) Always decrease — not always; Belady's anomaly is a counter-example.
   - b) Always increase — no; for most strings, more frames reduce faults.
   - d) Never affect — wrong; the number of frames clearly changes the fault count.

   **Remember for the exam**
   - FIFO, Second Chance and Random can show Belady's anomaly.
   - LRU, Optimal and LFU are stack algorithms and never show it.
   - Belady's anomaly depends on the reference string: it shows up only for some strings, never for all.

   </blockquote>
   </details>

14. **Applying the LRU page replacement to the reference string 1 2 4 5 2 1 2 4. The main memory can accommodate pages and it already has pages and 2. Pape I came in before page 2 How many page faults will court?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) 3  
   b) 4  
   c) 5  
   d) 6

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) 4.** Tracing LRU with 3 frames that already hold pages 1 and 2 gives page faults on 4, 5, 1 and 4 — four faults.

   **LRU** (Least Recently Used) replaces the page that has not been used for the longest time. A **page fault** occurs when the requested page is not in memory. Memory holds 3 pages; at the start it has 1 and 2, with 1 loaded before 2 (so 1 is the least recently used).

   | Ref | Frames after (oldest use → newest use) | Result | Evicted |
   |---|---|---|---|
   | 1 | 2, 1 | hit | — |
   | 2 | 1, 2 | hit | — |
   | 4 | 1, 2, 4 | **fault** | — (free frame) |
   | 5 | 2, 4, 5 | **fault** | 1 |
   | 2 | 4, 5, 2 | hit | — |
   | 1 | 5, 2, 1 | **fault** | 4 |
   | 2 | 5, 1, 2 | hit | — |
   | 4 | 1, 2, 4 | **fault** | 5 |

   Total page faults = **4** (on 4, 5, 1, 4). The trace was also checked with a small Python simulation.

   **Why the other options are wrong**
   - a) 3 — misses one fault, usually by forgetting that 4 must be loaded again at the end.
   - c) 5 — counts the first 1 or 2 as faults, but they are already in memory.
   - d) 6 — wrongly treats memory as empty at the start.

   **Remember for the exam**
   - LRU looks at the *past* (least recently used); Optimal looks at the *future* (not needed for the longest time); FIFO looks at *arrival time*.
   - LRU and Optimal never suffer from Belady's anomaly; FIFO can.
   - A hit updates the page's "last used" time in LRU but does **not** change its position in FIFO.

   </blockquote>
   </details>

15. **Consider a virtual memory system where three pages are allocated for real memory. If the page replacement algorithm used is FIFO, how many page replacements take place for the access sequence: 1, 3, 2, 1, 4, 5, 2, 3, 4, 5?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*  
   a. 2  
   b. 3  
   c. 4  
   d. 6

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. 3.** FIFO with 3 frames gives 6 page faults, but the first 3 only fill empty frames; a *replacement* happens only for 4, 5 and 3, so there are 3 page replacements.

   **FIFO** (First In, First Out) evicts the page that entered memory earliest. A **page fault** means the page is not in memory. A **page replacement** means a page fault where memory is already full, so an old page must be thrown out. When memory is still empty, a fault just fills a free frame — it is not a replacement.

   | Ref | Frames after (oldest first) | Result | Replaced |
   |---|---|---|---|
   | 1 | 1 | fault | — |
   | 3 | 1, 3 | fault | — |
   | 2 | 1, 3, 2 | fault | — |
   | 1 | 1, 3, 2 | hit | — |
   | 4 | 3, 2, 4 | fault | **1** |
   | 5 | 2, 4, 5 | fault | **3** |
   | 2 | 2, 4, 5 | hit | — |
   | 3 | 4, 5, 3 | fault | **2** |
   | 4 | 4, 5, 3 | hit | — |
   | 5 | 4, 5, 3 | hit | — |

   Page faults = 6; page replacements = 6 − 3 = **3**. (Checked with a short Python simulation.)

   **Why the other options are wrong**
   - a. 2 — misses one eviction (usually the eviction of page 2 when 3 comes back).
   - c. 4 — no trace of this string gives 4 evictions.
   - d. 6 — that is the number of *page faults*, not replacements; it counts the 3 initial loads too.

   **Remember for the exam**
   - Page replacements = page faults − number of frames (when all frames start empty and every frame gets filled).
   - In FIFO a hit does not change the order; in LRU a hit makes the page "most recent".
   - FIFO can suffer from Belady's anomaly; LRU and Optimal cannot.

   </blockquote>
   </details>

16. **Virtual memory located on:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) RAM  
   b) CPU  
   c) Flash drive  
   d) Hard drive

   answer: d — Hard drive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Hard drive.** Virtual memory uses a reserved area of the hard drive — a *swap file* or *swap partition* — as an extension of RAM.

   **Virtual memory** lets the computer act as if it has more RAM than it really has. The OS keeps the currently used pages of each program in RAM and moves the less-used pages to a special area on secondary storage. In Windows this area is a file called `pagefile.sys`; in Linux it is a **swap partition** or **swap file**. When a moved-out page is needed again, a page fault occurs and the OS copies it back from the disk into RAM. So the "extra" memory physically sits on the hard drive (or SSD).

   **Why the other options are wrong**
   - a) RAM — RAM is the *real* (physical) memory; virtual memory is the extra space beyond it.
   - b) CPU — the CPU holds only registers and caches; it translates addresses (through the MMU) but does not store virtual memory.
   - c) Flash drive — a removable USB drive is not used as normal virtual memory (Windows ReadyBoost only used it as a cache).

   **Remember for the exam**
   - Swap space / page file is on **secondary storage** (hard disk / SSD).
   - Moving pages between RAM and disk is called **paging** (or swapping whole processes: **swapping**).
   - Too much paging → **thrashing**.
   - The MMU (memory management unit) translates virtual addresses into physical addresses.

   </blockquote>
   </details>

17. **Virtually memory হিসেবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 570]*  
   A) Cache  
   B) CPU Register  
   C) CD-ROM  
   D) Hard disk

   answer: D — Hard disk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Hard disk.** Along with RAM, virtual memory uses space on the hard disk (the *swap area* or *page file*).

   **Virtual memory** is a method that makes the computer behave as if it has more main memory than the real RAM. RAM is limited, so the OS keeps only the pages that programs are using right now in RAM. The other pages are stored in a reserved part of the **hard disk** — called **swap space** in Linux and the **page file** (`pagefile.sys`) in Windows. When a program needs a page that is on the disk, a **page fault** happens and the OS loads that page into RAM, possibly sending another page back to the disk. So virtual memory = RAM + part of the hard disk.

   **Why the other options are wrong**
   - A) Cache — cache is a tiny, very fast memory between the CPU and RAM; it speeds up RAM, it does not extend it.
   - B) CPU Register — registers hold only a few values that the CPU is working on at this moment.
   - C) CD-ROM — read-only optical media; the OS cannot write pages to it.

   **Remember for the exam**
   - Memory hierarchy (fastest → slowest): registers → cache → RAM → hard disk/SSD.
   - Virtual memory uses the slowest level (disk) to make the RAM level look bigger.
   - Linux: swap partition / swap file. Windows: `pagefile.sys`.
   - Too much swapping causes **thrashing**.

   </blockquote>
   </details>

18. **Memory management scheme by which a computer stores and retrieves data from secondary storage for use in main memory is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Paging  
   B) Scheduling  
   C) Batch processing  
   D) Virtual storage

   answer: A — Paging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Paging.** Paging is the memory-management scheme by which a computer stores and retrieves data from secondary storage for use in main memory — the question's wording is the standard definition of paging.

   In **paging**, memory is divided into fixed-size blocks: **pages** on the program (logical) side and **frames** of the same size in RAM. The OS keeps pages that are not needed right now on the disk and brings them into free frames in RAM when the program uses them. A **page table** records where each page is. Because pages are all the same size, any page can go into any free frame, so a program does not need one continuous piece of RAM. This avoids external fragmentation and, combined with disk storage, makes virtual memory possible.

   **Why the other options are wrong**
   - B) Scheduling — decides which process gets the CPU next; it does not move data between disk and RAM.
   - C) Batch processing — a way of running jobs in groups without user interaction, not a memory scheme.
   - D) Virtual storage — another name for *virtual memory*, the overall concept; paging is the specific scheme that moves the data, so paging is the expected answer.

   **Remember for the exam**
   - Paging: fixed-size pages and frames, no external fragmentation, some internal fragmentation.
   - Segmentation: variable-size segments (code, data, stack), can cause external fragmentation.
   - **Demand paging**: a page is loaded only when it is first used (lazy loading).
   - **Swapping** moves a whole process between RAM and disk; paging moves single pages.

   </blockquote>
   </details>

19. **Swap space exists in ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   A) CPU  
   B) random memory  
   C) primary memory  
   D) secondary memory

   answer: D — secondary memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) secondary memory.** Swap space is a reserved area on the hard disk or SSD, which is secondary memory.

   **Swap space** is disk space that the OS uses as an overflow area for RAM. When RAM is full, the OS moves pages (or whole processes) that are not being used right now from RAM into swap space, freeing RAM for active work. When those pages are needed again, they are copied back into RAM. In Linux, swap space can be a dedicated **swap partition** or a **swap file**; in Windows it is the **page file** (`pagefile.sys`). Because it lives on the disk, it is much larger than RAM but also much slower.

   **Why the other options are wrong**
   - A) CPU — the CPU contains only registers and cache, no swap area.
   - B) random memory — "random access memory" (RAM) is the memory that swap space *backs up*, not where it lives.
   - C) primary memory — primary memory is RAM; swap space exists precisely because primary memory is not enough.

   **Remember for the exam**
   - Primary memory: RAM, cache (volatile, fast). Secondary memory: HDD, SSD (non-volatile, slow, large).
   - **Swapping** = moving a whole process between RAM and disk; **paging** = moving single pages.
   - Linux commands: `swapon`, `swapoff`, `free -h` (shows swap use).
   - Heavy swap use with low CPU utilization is a sign of **thrashing**.

   </blockquote>
   </details>

20. **A page fault occurs ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. When the page is not in the memory  
   b. When the page is in the memory  
   c. When the process inters into the blocked state  
   d. When the process is in the ready state

   answer: a — When the page is not in the memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. When the page is not in the memory.** A page fault is raised when a program uses a page that is not currently loaded in main memory (RAM).

   In virtual memory with **demand paging**, a program's pages are loaded into RAM only when they are needed. Each page table entry has a **valid–invalid bit** that tells whether the page is in RAM. When the CPU uses an address whose page is marked invalid (not in memory), the hardware raises a trap called a **page fault**. The OS then:
   - Step 1: checks that the address is legal (otherwise the process is stopped with a segmentation fault);
   - Step 2: finds a free frame, or chooses a victim page with a page replacement algorithm;
   - Step 3: reads the needed page from the disk into that frame;
   - Step 4: updates the page table and restarts the instruction that caused the fault.

   **Why the other options are wrong**
   - b. When the page is in the memory — that is a normal access (a page *hit*), no fault.
   - c. When the process enters the blocked state — blocking is a *result* of a page fault (the process waits for disk I/O), not its cause.
   - d. When the process is in the ready state — a ready process is only waiting for the CPU; it is not even running, so it cannot fault.

   **Remember for the exam**
   - Page fault = page not in memory; page hit = page in memory.
   - Page fault rate p: effective access time = $(1-p) \times$ memory time + $p \times$ page fault service time.
   - Very high page-fault rate → **thrashing**.
   - Minor fault: page already in RAM, just not mapped; major fault: page must be read from disk.

   </blockquote>
   </details>

21. **____ replaces the page that has not been used for the longest time:** *[49th Special BCS nipu bhai mcq 572], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) MRU  
   (b) LRU  
   (c) FIFO  
   (d) LIFO

   answer: b — LRU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) LRU.** LRU (Least Recently Used) throws out the page that has gone unused for the longest time.

   **Why it is right:** When a page fault happens and every frame is full, the OS must pick a *victim* page to remove. LRU looks backwards in time. It keeps track of when each page was last used and removes the one whose last use is oldest. The idea is *locality of reference*: a page that has not been touched for a long time is probably not needed soon. LRU usually gives close to the best (Optimal) result, and it never suffers from Belady's anomaly.

   ![LRU page replacement with 4 frames on the reference string 7,0,1,2,0,3,0,4,2,3,0,3,2,3, showing each hit and miss and 6 page faults in total](images/operating-system-lru-page-replacement.jpg)
   *Figure: LRU page replacement with 4 frames. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) MRU** (Most Recently Used) removes the page used *most* recently, the opposite idea.
   - **(c) FIFO** removes the page that was *loaded* first (the oldest arrival), even if it was used a moment ago.
   - **(d) LIFO** removes the page loaded last; it is not a standard page replacement policy.

   **Remember for the exam:**

   | Algorithm | Removes the page that... | Belady's anomaly? |
   |---|---|---|
   | FIFO | came into memory first | Yes, possible |
   | Optimal (OPT) | will not be used for the longest time in the future | No (best, but needs the future, so it is a benchmark only) |
   | LRU | has not been used for the longest time in the past | No |
   | MRU | was used most recently | Possible |
   | LFU | has been used the fewest times | - |

   - LRU can be built with a counter (timestamp) per page or with a stack of page numbers.

   </blockquote>
   </details>

22. **________ uses disk space as an extension of RAM.** *[49th Special BCS nipu bhai mcq 569], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) Caching  
   (b) Virtual memory  
   (c) Spooling  
   (d) Buffer

   answer: b — Virtual memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Virtual memory.** Virtual memory uses part of the disk as if it were extra RAM.

   **Why it is right:** RAM is small and costly, but programs can be big. With virtual memory, the OS keeps only the needed parts (pages) of a program in RAM. The rest stay in a reserved disk area called *swap space* (Linux) or the *page file* (Windows). When a page that is on disk is needed, the OS brings it into RAM, and may move an unused page out. This moving in and out is called *swapping* or *paging*. So the program can be larger than physical memory, and more programs can stay in memory at once.

   ![Virtual memory pages mapped through a memory map to physical memory frames, with some pages kept on the disk](images/operating-system-virtual-memory-overview.webp)
   *Figure: Virtual memory pages map to RAM frames or to the disk. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Caching** keeps copies of often-used data in a *faster* memory (for example, CPU cache), not on a slower disk.
   - **(c) Spooling** puts jobs for a slow device (like a printer) into a disk queue; it does not extend RAM.
   - **(d) Buffer** is a temporary memory area that holds data while it moves between two devices.

   **Remember for the exam:**
   - Virtual memory is usually built with **demand paging**: a page is loaded only when it is first used.
   - Referring to a page that is not in RAM causes a **page fault**.
   - Too much swapping, with little real work done, is called **thrashing**.
   - The hardware unit that turns a virtual address into a physical address is the **MMU**; the **TLB** caches recent translations.
   - Effective access time with page faults: $EAT = (1-p) \times m + p \times s$, where $p$ is the page fault rate, $m$ the memory access time and $s$ the fault service time.

   </blockquote>
   </details>

23. **A page fault occurs when:** *[49th Special BCS nipu bhai mcq 570], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) deadlock happens  
   (b) segmentation starts  
   (c) page is found in memory  
   (d) page is not found in memory

   answer: d — page is not found in memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) page is not found in memory.** A page fault happens when a program uses a page that is not in physical memory (RAM) right now.

   **Why it is right:** In virtual memory, each page table entry has a *valid/present bit*. If the bit says the page is not in RAM, the MMU (Memory Management Unit) raises a trap called a page fault. The OS then:
   - checks that the address is legal (if not, the process gets a segmentation fault and is stopped),
   - finds the page on disk,
   - finds a free frame, or removes a victim page using a page replacement algorithm,
   - reads the page into the frame and updates the page table,
   - restarts the instruction that caused the fault.

   **Why the other options are wrong:**
   - **(a) deadlock happens** - deadlock is processes waiting for each other's resources; it has nothing to do with a missing page.
   - **(b) segmentation starts** - segmentation is a memory scheme, not an event that causes a fault.
   - **(c) page is found in memory** - that is a *page hit*; no fault occurs.

   **Remember for the exam:**
   - **Minor (soft) fault**: page is already in RAM but not mapped; fixed quickly.
   - **Major (hard) fault**: page must be read from disk; slow.
   - **Invalid fault**: illegal address; the process is usually terminated.
   - **Page hit** = page found in RAM; **page fault rate** = faults / total references.
   - Many page faults in a short time lead to **thrashing**.
   - With **pure demand paging**, the very first reference to every page is a fault.

   </blockquote>
   </details>

24. **Thrashing in memory management occurs when:** *[49th Special BCS (Computer Science) nipu bhai mcq 826]*  
   (a) Page size is too small  
   (b) CPU utilization is very high  
   (c) The system spends more time swapping pages than executing processes  
   (d) Page table is too large

   answer: c — The system spends more time swapping pages than executing processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The system spends more time swapping pages than executing processes.** That is the definition of thrashing.

   **Why it is right:** Each process needs a certain set of pages to run smoothly. If too many processes are in memory, each one gets too few frames. It then keeps causing page faults. The OS keeps moving pages between RAM and disk, the disk is always busy, and the CPU mostly waits. CPU use falls. The OS may think the CPU is idle and admit even more processes, which makes it worse.

   ![Graph of CPU utilization against degree of multiprogramming: utilization rises to an optimal point and then drops sharply in the thrashing region](images/operating-system-thrashing-cpu-utilization.webp)
   *Figure: Thrashing begins when the degree of multiprogramming goes past the optimal point. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Page size is too small** - this changes page table size and fragmentation, but it is not what thrashing means.
   - **(b) CPU utilization is very high** - in thrashing it is the opposite: CPU use becomes very **low**.
   - **(d) Page table is too large** - a large page table wastes memory, but that is not thrashing.

   **Remember for the exam:**
   - **Causes:** high degree of multiprogramming, too few frames per process, global page replacement that steals frames.
   - **Signs:** very high page fault rate, very high disk activity, very low CPU utilization.
   - **Fixes:**
     - **Working Set Model** - give each process the pages it used in the last Δ references; if total demand is larger than the frames, suspend a process.
     - **Page Fault Frequency (PFF)** - if a process faults too often, give it more frames; if too rarely, take frames away.
     - Lower the degree of multiprogramming or add more RAM.
   - Thrashing is explained by the **locality of reference** idea: a process needs its whole current locality in memory.

   </blockquote>
   </details>

25. **In virtual memory, TLB is used to:** *[49th Special BCS (Computer Science) nipu bhai mcq 827]*  
   (a) store instructions  
   (b) control data transfers  
   (c) handle cache misses  
   (d) translate virtual address to physical address quickly

   answer: d — translate virtual address to physical address quickly  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) translate virtual address to physical address quickly.** The TLB is a small, fast cache of recent page-to-frame translations.

   **Why it is right:** TLB stands for *Translation Lookaside Buffer*. With paging, every memory access first needs the page table, which lives in main memory. That means two memory accesses for one piece of data. The TLB is a small associative (searched-all-at-once) cache inside the MMU. It keeps the most recently used page table entries (page number -> frame number).
   - **TLB hit:** the frame number is found at once, so only one memory access is needed.
   - **TLB miss:** the CPU reads the page table in memory, gets the frame number, and stores it in the TLB for next time.

   ![Address translation with a TLB: the page number is checked in the TLB; on a hit the frame number is used directly, on a miss the page table in memory is read](images/operating-system-page-table-with-tlb.webp)
   *Figure: Paging with a TLB, showing TLB hit and TLB miss paths. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) store instructions** - instructions are kept in memory and the instruction cache, not in the TLB.
   - **(b) control data transfers** - that is the job of the DMA controller or I/O controller.
   - **(c) handle cache misses** - cache misses are handled by the cache controller; the TLB only caches address translations.

   **Remember for the exam:**
   - Effective memory access time: $EMAT = h(c + m) + (1-h)(c + 2m)$, where $h$ = TLB hit ratio, $c$ = TLB time, $m$ = memory time.
   - A higher hit ratio means faster access.
   - The TLB is part of the **MMU**, and it is usually flushed (or tagged with an ASID) on a context switch.
   - A TLB miss is **not** a page fault: the page may still be in RAM.

   </blockquote>
   </details>

## Linux Commands & Administration (21)

### Linux/UNIX Commands & Administration (18)

1. **Which Linux command displays running processes in real time?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) mkdir  
   B) top  
   C) pwd  
   D) chmod

   answer: B — top  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) top.** `top` shows the running processes and system load in real time, and refreshes the screen every few seconds.

   **Why it is right:** `top` is a live monitor. At the top it shows uptime, load average, number of tasks, CPU use and memory use. Below that it lists processes (PID, user, %CPU, %MEM, command), sorted by CPU use. You can act on processes from inside it, for example press `k` to kill a process or `r` to change its priority (renice). Press `q` to quit.

   **Why the other options are wrong:**
   - **A) mkdir** creates a new directory.
   - **C) pwd** prints the current working directory.
   - **D) chmod** changes file permissions.

   **Remember for the exam:**

   | Command | What it shows |
   |---|---|
   | `top` | live, refreshing view of processes |
   | `htop` | colourful, interactive version of top |
   | `ps` / `ps aux` | one-time snapshot of processes |
   | `kill PID` | sends a signal (default SIGTERM) to stop a process |
   | `nice` / `renice` | starts / changes a process priority |
   | `free -h` | RAM and swap usage |
   | `uptime` | how long the system is up, and load average |

   </blockquote>
   </details>

2. **Which Linux command modifies file permissions?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) chown  
   B) chmod  
   C) passwd  
   D) grep

   answer: B — chmod  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) chmod.** `chmod` (change mode) changes the read, write and execute permissions of a file or directory.

   **Why it is right:** Every Linux file has three permission sets: for the **owner (u)**, the **group (g)** and **others (o)**. Each set has read (r = 4), write (w = 2) and execute (x = 1). `chmod` changes these, either with numbers (`chmod 755 file`) or with symbols (`chmod u+x file`).

   **Why the other options are wrong:**
   - **A) chown** changes the *owner* (and optionally the group) of a file, not its permissions.
   - **C) passwd** changes a user's password.
   - **D) grep** searches text for a pattern.

   **Remember for the exam:**
   - `chmod 755 f` gives `rwxr-xr-x`; `chmod 644 f` gives `rw-r--r--`; `chmod 777 f` gives everyone everything.
   - Symbolic form: `u`, `g`, `o`, `a` (all) with `+` (add), `-` (remove), `=` (set exactly), e.g. `chmod a+x script.sh`.
   - `chmod -R` applies the change to a directory and everything inside it.
   - `chgrp` changes only the group; `umask` sets the default permissions for new files.
   - `ls -l` shows the current permissions.

   </blockquote>
   </details>

3. **Which Linux command displays free and used disk space on mounted filesystems in human-readable format?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) df -h  
   B) du -p  
   C) ls -l  
   D) free -m

   answer: A — df -h  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) df -h.** `df` (disk free) reports total, used and free space of every mounted filesystem, and `-h` prints the sizes in human-readable units such as M and G.

   **Why it is right:** Without options, `df` prints sizes in 1 KB blocks, which are hard to read. The `-h` (human-readable) option turns them into KB, MB, GB. Each line shows the filesystem, its size, used space, available space, use % and where it is mounted.

   **Why the other options are wrong:**
   - **B) du -p** - `du` (disk usage) shows how much space files and *directories* use, not free space of a filesystem; and `-p` is not a normal `du` option.
   - **C) ls -l** lists files with permissions, owner, size and date.
   - **D) free -m** shows **RAM** and swap usage in MB, not disk space.

   **Remember for the exam:**

   | Command | Shows |
   |---|---|
   | `df -h` | free/used space per mounted filesystem |
   | `df -T` / `df -Th` | also the filesystem type |
   | `du -sh dir` | total size of one directory |
   | `free -h` / `free -m` | RAM and swap usage |
   | `lsblk` | block devices and partitions as a tree |
   | `mount` | mounted filesystems |

   </blockquote>
   </details>

4. **Which log file commonly stores authentication-related events on Debian-based Linux systems?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) /etc/passwd  
   B) /var/log/auth.log  
   C) /etc/hostname  
   D) /boot/grub/grub.cfg

   answer: B — /var/log/auth.log  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) /var/log/auth.log.** On Debian and Ubuntu, authentication events such as logins, `sudo` use and SSH attempts are written to `/var/log/auth.log`.

   **Why it is right:** Linux keeps its log files under `/var/log`. The system logger (rsyslog) sends messages of the *auth/authpriv* type to `auth.log` on Debian-based systems. Admins read it to find failed logins, brute-force SSH attacks and `sudo` use, for example with `grep "Failed password" /var/log/auth.log`.

   **Why the other options are wrong:**
   - **A) /etc/passwd** lists user accounts (name, UID, GID, home directory, shell). It is not a log, and it does not hold real password hashes.
   - **C) /etc/hostname** holds only the computer's name.
   - **D) /boot/grub/grub.cfg** is the GRUB bootloader configuration.

   **Remember for the exam:**

   | File | Holds |
   |---|---|
   | `/var/log/auth.log` | authentication logs (Debian/Ubuntu) |
   | `/var/log/secure` | authentication logs (RHEL/CentOS/Fedora) |
   | `/var/log/syslog` | general system messages (Debian) |
   | `/var/log/messages` | general system messages (RHEL) |
   | `/var/log/kern.log` | kernel messages |
   | `/var/log/journal` | systemd journal (binary, read with `journalctl`) |
   | `/etc/shadow` | password hashes |

   </blockquote>
   </details>

5. **Where are system and kernel log files primarily stored in Linux?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) /etc/log  
   B) /var/log  
   C) /usr/bin/log  
   D) /opt/sys

   answer: B — /var/log  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) /var/log.** Linux keeps system, kernel and service log files in the `/var/log` directory.

   **Why it is right:** `/var` means "variable data": files that change while the system runs. Logs grow all the time, so they live in `/var/log`. Examples are `syslog` or `messages` (general messages), `kern.log` (kernel), `auth.log` or `secure` (logins), `dmesg` (boot-time kernel messages). On systemd systems the binary journal is in `/var/log/journal` and is read with `journalctl`. Old logs are rotated by `logrotate` and get names like `syslog.1` or `syslog.2.gz`.

   **Why the other options are wrong:**
   - **A) /etc/log** - `/etc` holds configuration files; there is no standard `/etc/log` directory.
   - **C) /usr/bin/log** - `/usr/bin` holds user programs (binaries), not logs.
   - **D) /opt/sys** - `/opt` holds optional third-party software.

   **Remember for the exam:**

   | Directory | Contains |
   |---|---|
   | `/etc` | system configuration files |
   | `/var` | changing data: logs, mail, spool, cache |
   | `/bin`, `/usr/bin` | user commands |
   | `/sbin` | system admin commands |
   | `/boot` | kernel and bootloader files |
   | `/home` | users' home directories |
   | `/tmp` | temporary files |
   | `/dev` | device files |
   | `/proc` | virtual files with process and kernel info |

   </blockquote>
   </details>

6. **Which Linux command can identify filesystem and block-device information for a partition?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) blkid  
   B) whoami  
   C) hostname  
   D) echo

   answer: A — blkid  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) blkid.** `blkid` prints the attributes of block devices (disks and partitions), such as the filesystem **UUID**, filesystem **TYPE** and **LABEL**.

   **Why it is right:** A *block device* is a storage device read in blocks, like `/dev/sda1`. Running `sudo blkid /dev/sda1` prints a line like `/dev/sda1: UUID="..." TYPE="ext4"`. Admins use the UUID in `/etc/fstab` so that the right partition is mounted even if device names change. `blkid` is part of the util-linux package.

   **Why the other options are wrong:**
   - **B) whoami** prints the name of the current user.
   - **C) hostname** prints or sets the computer's name.
   - **D) echo** just prints text to the screen.

   **Remember for the exam:**
   - `lsblk` lists disks and partitions as a tree; `lsblk -f` also shows filesystem type and UUID.
   - `df -Th` shows the type of *mounted* filesystems.
   - `fdisk -l` lists partition tables.
   - `/etc/fstab` lists which filesystems to mount at boot (often by UUID).
   - `mkfs` creates a filesystem; `fsck` checks and repairs one.

   </blockquote>
   </details>

7. **What permissions does chmod 640 assign?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Owner rwx, group r, others none  
   B) Owner rw, group r, others none  
   C) Owner r, group rw, others r  
   D) Owner rwx, group rw, others rw

   answer: B — Owner rw, group r, others none  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Owner rw, group r, others none.** `chmod 640` sets `rw-r-----`.

   **Why it is right:** Each digit of a chmod number is one permission set, in the order **owner, group, others**. Each digit is a sum of read = 4, write = 2, execute = 1.

   | Digit | Who | Sum | Permission |
   |---|---|---|---|
   | 6 | owner | 4 + 2 | `rw-` |
   | 4 | group | 4 | `r--` |
   | 0 | others | 0 | `---` |

   So the owner can read and write, the group can only read, and others get nothing. This mode is common for private files such as configuration files that hold secrets.

   **Why the other options are wrong:**
   - **A)** Owner `rwx` would need 7, giving 740.
   - **C)** Owner `r`, group `rw`, others `r` would be 464.
   - **D)** Owner `rwx`, group `rw`, others `rw` would be 766.

   **Remember for the exam:**
   - 7 = `rwx`, 6 = `rw-`, 5 = `r-x`, 4 = `r--`, 0 = `---`.
   - 755 = `rwxr-xr-x` (programs, directories); 644 = `rw-r--r--` (normal files); 600 = `rw-------` (private files); 777 = full access for all.
   - A fourth leading digit sets special bits: 4 = setuid, 2 = setgid, 1 = sticky bit (e.g. `chmod 1777 /tmp`).
   - Default permissions come from `umask`: 666 - 022 = 644 for files, 777 - 022 = 755 for directories.

   </blockquote>
   </details>

8. **In Linux system administration, which file contains the local host-to-IP address static mappings?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) /etc/resolv.conf  
   (b) /etc/hosts  
   (c) /etc/network/interfaces  
   (d) /etc/nsswitch.conf

   answer: b — /etc/hosts  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) /etc/hosts.** `/etc/hosts` is a plain text table that maps IP addresses to host names on the local machine.

   **Why it is right:** Each line of `/etc/hosts` has an IP address, a host name and optional aliases, for example `127.0.0.1 localhost` or `192.168.1.10 server1`. Because these entries are typed in by hand, they are *static* mappings. On most systems the resolver checks this file **before** asking a DNS server, so it is handy for small networks and for testing.

   **Why the other options are wrong:**
   - **(a) /etc/resolv.conf** lists the DNS servers to ask (`nameserver 8.8.8.8`) and the search domain. It does not hold host-to-IP pairs.
   - **(c) /etc/network/interfaces** configures network cards (IP address, netmask, gateway) on older Debian systems.
   - **(d) /etc/nsswitch.conf** sets the *order* of lookup sources, e.g. `hosts: files dns` means "check /etc/hosts first, then DNS".

   **Remember for the exam:**

   | File | Purpose |
   |---|---|
   | `/etc/hosts` | static hostname-to-IP table |
   | `/etc/resolv.conf` | DNS server addresses |
   | `/etc/nsswitch.conf` | lookup order (files, dns, ...) |
   | `/etc/hostname` | this machine's name |
   | Windows equivalent | `C:\Windows\System32\drivers\etc\hosts` |

   </blockquote>
   </details>

9. **Which command in Linux is used to change the permissions of a file?** *[Officer (IT) 2026 nipu bhai mcq 582], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) chown  
   (b) chmod  
   (c) chgrp  
   (d) umask

   answer: b — chmod  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) chmod.** `chmod` changes the permission bits (read, write, execute) of a file or directory.

   **Why it is right:** Linux permissions are given to three classes: owner, group and others. `chmod` sets them in octal form (`chmod 750 file`) or symbolic form (`chmod g+w file`, `chmod o-r file`). Only the file's owner or root can change its permissions.

   **Why the other options are wrong:**
   - **(a) chown** changes the file's **owner** (and the group too with `user:group`).
   - **(c) chgrp** changes only the file's **group**.
   - **(d) umask** does not touch existing files. It sets which permissions are *removed by default* from new files and directories.

   **Remember for the exam:**

   | Command | Changes |
   |---|---|
   | `chmod` | permissions (mode) |
   | `chown user:group file` | owner and group |
   | `chgrp group file` | group only |
   | `umask 022` | default permissions for new files |
   | `ls -l` | shows permissions, e.g. `-rwxr-xr-x` |

   - r = 4, w = 2, x = 1; so 755 = `rwxr-xr-x`, 644 = `rw-r--r--`.
   - Add `-R` to any of chmod/chown/chgrp to apply it to a whole directory tree.

   </blockquote>
   </details>

10. **(a) Write the Linux/Unix commands.** *[DPDC Assistant Engineer (ICT) 17.10.2025 bitbox it book 235]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **No option answer.** This item is part of a written exam question ("Write the Linux/Unix commands"), not an MCQ. It has no options, and the actual list of tasks that followed the instruction is missing from the question. So only a general guide can be given.

   A *command* is an instruction you type in the terminal (the shell). Linux and Unix use short commands. Each one does one job, and you add *options* (flags such as `-l`) and *arguments* (file or folder names) after it. The table below lists the basic commands that such written questions usually ask for.

   **Remember for the exam**

   | Task | Command |
   |---|---|
   | Show current directory | `pwd` |
   | List files (long, with hidden) | `ls -la` |
   | Change directory | `cd /path` (`cd ..` = go up one level) |
   | Make / remove a directory | `mkdir dir` / `rmdir dir` (`rm -r dir` if not empty) |
   | Copy / move or rename | `cp a b` / `mv a b` |
   | Delete a file | `rm file` |
   | Show file contents | `cat file`, `less file`, `head`, `tail` |
   | Search text in a file | `grep "word" file` |
   | Change permissions | `chmod 755 file` |
   | Change owner | `chown user file` |
   | Running processes / kill | `ps`, `top` / `kill PID` |
   | Disk / memory use | `df -h`, `du -sh`, `free -h` |
   | Help for a command | `man ls` |

   - In `chmod 755`, each digit is read(4) + write(2) + execute(1) for owner, group and others.

   </blockquote>
   </details>

11. **What is the maximum size of a file allowed in Linux with the following data Block Size = 4KB, inode data pointer size = 4 byte?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*  
   (a) 1 TB  
   (b) Less than 4TB  
   (c) 2TB+2GB+2MB+64KB  
   (d) More than 4 TB

   answer: d — More than 4 TB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) More than 4 TB.** With 4 KB blocks and 4-byte pointers, the standard Linux (ext2-style) inode can address about 4 TB + 4 GB + 4 MB + 48 KB.

   **Why it is right:** An *inode* is the record that stores a file's details and the addresses of its data blocks. A Linux ext2 inode has 15 block pointers: 12 direct, 1 single indirect, 1 double indirect and 1 triple indirect. An *indirect block* is a data block filled only with pointers.

   ![Inode structure with attributes, direct block pointers, and single, double and triple indirect pointers leading to data blocks](images/operating-system-inode-structure.webp)
   *Figure: Inode with direct, single, double and triple indirect pointers. Source: GeeksforGeeks.*

   Step 1: Pointers per block = 4 KB / 4 B = 1024.

   Step 2: Add up the data each pointer type reaches.

   | Part | Data blocks | Size |
   |---|---|---|
   | 12 direct | 12 | 48 KB |
   | single indirect | 1024 | 4 MB |
   | double indirect | 1024 × 1024 | 4 GB |
   | triple indirect | 1024 × 1024 × 1024 | 4 TB |

   Step 3: Total = 4 TB + 4 GB + 4 MB + 48 KB, which is a little **more than 4 TB** (4,402,345,721,856 bytes).

   **Why the other options are wrong:**
   - **(a) 1 TB** and **(b) Less than 4 TB** - the triple indirect part alone gives a full 4 TB.
   - **(c) 2TB+2GB+2MB+64KB** - this does not match any correct step; every term is half of the right value.

   **Remember for the exam:**
   - Pointers per block = block size / pointer size.
   - Max file size = (direct + n + n² + n³) × block size, where n = pointers per block.
   - With 1 KB blocks and 4-byte pointers: n = 256, max ≈ 16 GB.
   - In practice, real ext2 with 4 KB blocks is limited to 2 TiB by its 32-bit `i_blocks` counter; exam questions only want the pointer calculation.

   </blockquote>
   </details>

12. **User passwords in Linux are stored as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)], [Senior Officer (IT) 2021 nipu bhai mcq 583], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 924]*  
   (a) Direct text data  
   (b) Encrypted using some sort of hashing function  
   (c) Encrypted using mono-alphabetic cipher  
   (d) Encrypted using homophonic substitution cipher

   answer: b — Encrypted using some sort of hashing function  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Encrypted using some sort of hashing function.** Linux stores a salted, one-way hash of each password, not the password itself.

   **Why it is right:** A *hash function* turns a password into a fixed-length string, and it cannot be reversed to get the password back. Before hashing, Linux adds a random *salt*, so two users with the same password get different hashes. These hashes are kept in `/etc/shadow`, which only root can read. When you log in, the system hashes what you typed with the same salt and compares the result with the stored hash. (Strictly speaking hashing is not encryption, but option (b) is the one that describes it.)

   **Why the other options are wrong:**
   - **(a) Direct text data** - storing plain-text passwords would let anyone who reads the file see every password.
   - **(c) Mono-alphabetic cipher** - a simple letter-substitution cipher; it is reversible and very easy to break.
   - **(d) Homophonic substitution cipher** - also a classical reversible cipher, not used for passwords.

   **Remember for the exam:**
   - `/etc/passwd` - user list, readable by all; its password field shows only `x`.
   - `/etc/shadow` - the real hashes plus password-ageing data; root only.
   - Hash prefix tells the algorithm: `$1$` = MD5, `$5$` = SHA-256, `$6$` = SHA-512, `$y$` = yescrypt.
   - `passwd` changes a password; `chage` changes password ageing.
   - Salt defeats precomputed *rainbow table* attacks.

   </blockquote>
   </details>

13. **Which of the following Linux command has incorrect syntax?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 936]*  
   (a) cat sample.txt | grep -v a | sort - r  
   (b) chown:group3 File 1  
   (c) chmoda+rx viewer.sh  
   (d) None of the above

   answer: c — chmoda+rx viewer.sh  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) chmoda+rx viewer.sh.** There is no command called `chmoda`; the command name and the mode must be separated by a space: `chmod a+rx viewer.sh`.

   **Why it is right:** The shell splits a command line at spaces. The first word must be the command. In `chmoda+rx viewer.sh` the first word is `chmoda+rx`, so the shell reports "command not found". The correct form is:

   ```bash
   chmod a+rx viewer.sh
   ```

   This adds read (r) and execute (x) permission for all users (a = user, group and others).

   **Why the other options are wrong:**
   - **(a) `cat sample.txt | grep -v a | sort -r`** - a valid pipeline: show the file, keep lines that do *not* contain "a" (`-v`), then sort in reverse (`-r`). (Printed as `sort - r`, it is still accepted by the shell.)
   - **(b) `chown :group3 file1`** - in the original paper this is valid: a leading colon with no user name changes only the group. As printed here the space is missing, which looks like a typing error in the copy.
   - **(d) None of the above** - wrong, because (c) is incorrect.

   **Remember for the exam:**
   - `chmod [ugoa][+-=][rwx] file` - symbolic form; `chmod 755 file` - octal form.
   - `chown user file`, `chown user:group file`, `chown :group file` - change owner and/or group.
   - `grep -v` = invert match, `grep -i` = ignore case, `grep -c` = count lines.
   - `sort -r` = reverse, `sort -n` = numeric, `sort -u` = unique.
   - `|` (pipe) sends the output of one command into the next.

   </blockquote>
   </details>

14. **Which UNIX/Linux command is used to make all files and sub-directories in the directory "progs" executable by all users?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 938]*  
   (a) chmod -R a+x progs  
   (b) chmod -R 222 progs  
   (c) chmod -X a+x progs  
   (d) chmod -X 222 progs

   answer: a — chmod -R a+x progs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) chmod -R a+x progs.** `-R` makes chmod work recursively, and `a+x` adds execute permission for all users.

   **Why it is right:**
   - `-R` (recursive) - apply the change to `progs` **and** every file and sub-directory inside it, at every level.
   - `a` - all users (owner, group and others).
   - `+x` - add execute permission, and keep the other existing permissions as they are.

   ```bash
   chmod -R a+x progs
   ```

   **Why the other options are wrong:**
   - **(b) chmod -R 222 progs** - 222 means `-w--w--w-` (write only). It sets write, removes read and execute, and so does the opposite of what is asked.
   - **(c) chmod -X a+x progs** - `-X` is not a chmod option. (Capital `X` exists only inside a mode, as in `a+X`, meaning "execute for directories and already-executable files".)
   - **(d) chmod -X 222 progs** - wrong option and wrong mode.

   **Remember for the exam:**
   - `-R` is the recursive option for `chmod`, `chown`, `chgrp`, `cp -r`/`cp -R`, `rm -r`.
   - Symbolic letters: `u` owner, `g` group, `o` others, `a` all; `+` add, `-` remove, `=` set exactly.
   - Octal: r = 4, w = 2, x = 1, so `chmod -R 755 progs` is a common way to make a whole tree executable and readable for everyone while only the owner can write.
   - Execute on a **directory** means permission to enter it (`cd`).

   </blockquote>
   </details>

15. **What command is used to remove files UNIX?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) dm  
   B) rm  
   C) delete  
   D) erase

   answer: B — rm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) rm.** `rm` (remove) deletes files in UNIX and Linux.

   **Why it is right:** `rm file.txt` deletes the file at once. There is no recycle bin, so the file cannot be easily recovered. Useful options:
   - `rm -i file` - ask before deleting each file.
   - `rm -f file` - force: delete without asking, even write-protected files.
   - `rm -r dir` - recursive: delete a directory and everything inside it.

   **Why the other options are wrong:**
   - **A) dm**, **C) delete** and **D) erase** are not standard UNIX commands. (`del` and `erase` are Windows/DOS commands.)

   **Remember for the exam:**

   | Command | Job |
   |---|---|
   | `rm` | remove files |
   | `rm -r` / `rm -rf` | remove a directory tree |
   | `rmdir` | remove an **empty** directory only |
   | `mkdir` | make a directory |
   | `cp` | copy |
   | `mv` | move or rename |
   | `touch` | create an empty file / update its time |

   </blockquote>
   </details>

16. **In UNIX, the login prompt can be changed by changing the content of the file-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*  
   A) gettydefs  
   B) contrab  
   C) inittab  
   D) init

   answer: A — gettydefs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) gettydefs.** In UNIX System V, the login prompt text is stored in `/etc/gettydefs`, so editing that file changes the prompt.

   **Why it is right:** On a terminal line, the `getty` program opens the line, sets its speed and settings, and prints the login prompt. `getty` reads these settings from `/etc/gettydefs`. Each entry there has a label, the initial and final terminal flags, a **login-prompt field** and the label of the next entry. Change the login-prompt field (and restart getty) and the new prompt appears.

   **Why the other options are wrong:**
   - **B) contrab** - a misspelling of `crontab`, which lists scheduled jobs for cron.
   - **C) inittab** - `/etc/inittab` tells `init` which programs (such as getty) to start on which terminal lines and run levels. It points to a gettydefs label but does not hold the prompt text.
   - **D) init** - the first process (PID 1) that starts all other processes; it is a program, not a prompt file.

   **Remember for the exam:**
   - `init` (PID 1) -> reads `/etc/inittab` -> starts `getty` -> getty uses `/etc/gettydefs` and shows the login prompt -> `login` checks the password.
   - `/etc/issue` - the message printed *before* the login prompt on a local terminal.
   - `/etc/motd` - "message of the day", shown *after* a successful login.
   - Modern Linux uses `agetty` started by systemd instead of inittab.

   </blockquote>
   </details>

17. **Which of the following UNIX commands allows scheduling a program to be executed at specifies time?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [nipu bhai mcq 583]*  
   A) nice  
   B) cron  
   C) date and time  
   D) schedule

   answer: B — cron  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) cron.** `cron` is the UNIX service that runs commands automatically at fixed times or intervals.

   **Why it is right:** The `cron` daemon (a background service) wakes up every minute and checks the crontab files. A *crontab* line has five time fields followed by the command:

   ```bash
   # MIN HOUR DAY-OF-MONTH MONTH DAY-OF-WEEK  command
   30 2 * * 1  /home/user/backup.sh
   ```

   This runs `backup.sh` at 2:30 AM every Monday. Users edit their own list with `crontab -e` and view it with `crontab -l`.

   **Why the other options are wrong:**
   - **A) nice** - starts a program with a changed CPU *priority*; it does not schedule a time.
   - **C) date and time** - `date` only shows or sets the system date and time.
   - **D) schedule** - not a standard UNIX command.

   **Remember for the exam:**

   | Tool | Use |
   |---|---|
   | `cron` / `crontab` | repeating jobs (every day, every hour...) |
   | `at` | run a job **once** at a given time |
   | `batch` | run a job once when system load is low |
   | `nice` / `renice` | set / change priority |
   | `sleep` | pause for some seconds |

   - Field ranges: minute 0-59, hour 0-23, day 1-31, month 1-12, weekday 0-7 (0 and 7 = Sunday).

   </blockquote>
   </details>

18. **Which command gives User: read, write, execute; Group: read; Others: execute?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. chmod 714  
   B. chmod 751  
   C. chmod 147  
   D. chmod 741

   answer: D — chmod 741  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) chmod 741.** User rwx = 4+2+1 = 7, Group r = 4, Others x = 1, so the octal mode is 741 (shown by `ls -l` as `rwxr----x`).

   In Linux/UNIX every file has three sets of permissions, always in this order:
   - **User (u)** – the owner of the file.
   - **Group (g)** – members of the file's group.
   - **Others (o)** – everyone else.

   Each set has three bits: **read (r)**, **write (w)**, **execute (x)**. In **octal (numeric) mode**, each bit has a value: r = 4, w = 2, x = 1, and you add them up for each set. So one octal digit (0–7) describes one set, and three digits describe user, group and others in that order.

   **Working:**
   - User: read + write + execute = 4 + 2 + 1 = **7**
   - Group: read only = **4**
   - Others: execute only = **1**
   - Result: `chmod 741 file` → `-rwxr----x`

   Why the other options are wrong:
   - **A) chmod 714** – user rwx (7), group x only (1), others r only (4). Group and others are swapped.
   - **B) chmod 751** – user rwx (7), group r-x (5 = 4+1), others x (1). Group also gets execute.
   - **C) chmod 147** – user x only (1), group r (4), others rwx (7). The order is reversed: the first digit is always the owner.

   **Remember for the exam**

   | Octal | Binary | Symbolic | Meaning |
   |---|---|---|---|
   | 0 | 000 | `---` | No permission |
   | 1 | 001 | `--x` | Execute |
   | 2 | 010 | `-w-` | Write |
   | 3 | 011 | `-wx` | Write + execute |
   | 4 | 100 | `r--` | Read |
   | 5 | 101 | `r-x` | Read + execute |
   | 6 | 110 | `rw-` | Read + write |
   | 7 | 111 | `rwx` | All |

   - Common modes: 777 = everyone everything (unsafe); 755 = `rwxr-xr-x` (scripts, directories); 644 = `rw-r--r--` (normal files); 700 = owner only; 600 = `rw-------` (private keys like `~/.ssh/id_rsa`).
   - Symbolic mode: `chmod u=rwx,g=r,o=x file` gives the same result as 741. `chmod +x script.sh` adds execute for all; `chmod g-w file` removes group write.
   - `chmod -R` applies recursively. `chown user:group file` changes the owner; `chgrp` changes the group.
   - **umask** removes permissions from defaults: files default 666, directories 777. With umask 022 → files 644, directories 755.
   - On a directory: r = list names, w = create/delete files inside, x = enter (`cd`) it.
   - Special bits (a 4th leading digit): SUID = 4, SGID = 2, sticky = 1. Example: `chmod 1777 /tmp` (sticky bit, `drwxrwxrwt`), `chmod 4755` (SUID, like `/usr/bin/passwd`).

   </blockquote>
   </details>

### Windows Networking Utilities (2)

1. **Which utility command on a Windows operating system displays the current NetBIOS over TCP/IP statistics and table?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) netsh  
   (b) nbtstat  
   (c) pathping  
   (d) route print

   answer: b — nbtstat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) nbtstat.** `nbtstat` shows NetBIOS over TCP/IP (NetBT) protocol statistics and NetBIOS name tables on Windows.

   **Why it is right:** *NetBIOS* is an old naming and session system that lets Windows computers find each other by name on a LAN. NetBT carries it over TCP/IP. `nbtstat` helps troubleshoot NetBIOS name resolution. Common switches:
   - `nbtstat -n` - names registered on the local computer.
   - `nbtstat -a <name>` / `-A <IP>` - name table of a remote computer.
   - `nbtstat -c` - NetBIOS name cache.
   - `nbtstat -r` - names resolved by broadcast and by WINS.
   - `nbtstat -R` - purge and reload the cache; `-S` / `-s` - session table.

   **Why the other options are wrong:**
   - **(a) netsh** - a general tool to view and change network settings (interfaces, firewall, Wi-Fi).
   - **(c) pathping** - combines ping and tracert to show delay and packet loss at each hop.
   - **(d) route print** - shows the IP routing table.

   **Remember for the exam:**

   | Windows command | Purpose |
   |---|---|
   | `ipconfig /all` | IP, mask, gateway, DNS, MAC |
   | `ipconfig /flushdns` | clear DNS cache |
   | `netstat -an` | active TCP/UDP connections and ports |
   | `nbtstat` | NetBIOS over TCP/IP stats and names |
   | `tracert` | path of routers to a host |
   | `nslookup` | query DNS |
   | `arp -a` | ARP cache (IP to MAC) |

   </blockquote>
   </details>

2. **You need to determine whether IP information has been assigned to your Windows NT. Which utility should you use?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) NBTSTAT  
   B) NETSTAT  
   C) IPCONFIG  
   D) WINTPCFG

   answer: C — IPCONFIG  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) IPCONFIG.** On Windows NT (and later Windows), `ipconfig` shows the IP address, subnet mask and default gateway of each network adapter.

   **Why it is right:** Run `ipconfig` at the command prompt to see whether an adapter has an IP address. If DHCP failed, you may see no address, or an *APIPA* address such as 169.254.x.x. `ipconfig /all` also shows the MAC address, DNS servers and DHCP server. `ipconfig /release` and `ipconfig /renew` give up and ask again for a DHCP address.

   **Why the other options are wrong:**
   - **A) NBTSTAT** - shows NetBIOS over TCP/IP statistics and name tables, not the IP configuration.
   - **B) NETSTAT** - shows active network connections, listening ports and protocol statistics.
   - **D) WINTPCFG** - not a real tool. The similar name `winipcfg` was the graphical IP tool of Windows 95/98/Me, not of Windows NT.

   **Remember for the exam:**
   - Windows NT/2000/XP and later: `ipconfig`. Windows 95/98/Me: `winipcfg`.
   - Linux/UNIX: `ifconfig` (older) or `ip addr` (newer).
   - `ping` tests if a host is reachable; `tracert` shows the route; `nslookup` checks DNS.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Roles.** A *role* is a named group of privileges. Here two roles, *Account MGR* and *Inventory MGR*, each hold some privileges and are granted to two users.

   **Why it is right:** A *privilege* is the right to do one action, such as `CREATE TABLE`, `SELECT ON Orders` or `INSERT ON Orders`. Giving many privileges to many users one by one is slow and error-prone. So the DBA creates a role, grants the privileges to the role, and then grants the role to users. In the picture, USER150 and USER153 get one role, and USER151 and USER152 get the other.

   ```sql
   CREATE ROLE account_mgr;
   GRANT CREATE TABLE, SELECT ON Orders TO account_mgr;
   GRANT account_mgr TO USER150, USER153;
   ```

   To change what all account managers can do, you change only the role.

   **Why the other options are wrong:**
   - **b) Privileges** - the top boxes (CREATE TABLE, SELECT, INSERT) are the privileges; the two middle boxes that group them are roles.
   - **c) Functions** - stored code that returns a value; they do not group permissions.
   - **d) Stored Procedures** - stored blocks of SQL code; they do not group permissions.

   **Remember for the exam:**
   - `GRANT` gives privileges or roles; `REVOKE` takes them back.
   - **System privileges** (e.g. CREATE TABLE) vs **object privileges** (e.g. SELECT ON a table).
   - `WITH GRANT OPTION` lets the receiver pass a privilege on; `WITH ADMIN OPTION` does the same for roles and system privileges.
   - GRANT and REVOKE are **DCL** (Data Control Language) commands.
   - Note: the figure labels say "Stord Procedures" - a typing error in the paper.

   </blockquote>
   </details>

## Deadlock (14)

1. **Which condition is necessary for deadlock?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Preemption  
   B) Resource sharing  
   C) Circular wait  
   D) CPU utilization

   answer: C — Circular wait  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Circular wait.** Circular wait is one of the four conditions that must all hold at the same time for a deadlock to happen.

   **Why it is right:** A *deadlock* is a state where a group of processes wait forever, because each one is waiting for a resource that another one in the group holds. In *circular wait* there is a closed chain: P1 waits for P2, P2 waits for P3, and so on, until the last process waits for P1.

   ![Resource allocation graph with processes P1 to P4 and resources R1 to R4 forming a closed cycle, showing circular wait](images/operating-system-deadlock-circular-wait.png)
   *Figure: Circular wait - each process holds one resource and waits for the next. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **A) Preemption** - being able to take a resource away *prevents* deadlock. The real condition is **No** preemption.
   - **B) Resource sharing** - sharable resources cannot cause deadlock. The real condition is **Mutual exclusion** (non-sharable resources).
   - **D) CPU utilization** - a performance measure, not a deadlock condition.

   **Remember for the exam:**

   | Condition (Coffman) | Meaning | Prevented by |
   |---|---|---|
   | Mutual exclusion | resource used by one process at a time | making resources sharable (rarely possible) |
   | Hold and wait | hold some, wait for more | request all resources at the start, or release before requesting |
   | No preemption | resources cannot be taken away | allow preemption |
   | Circular wait | closed chain of waiting | number resources and request in increasing order |

   - All four must hold together; break any one and deadlock cannot occur.
   - Handling methods: prevention, avoidance (Banker's algorithm), detection and recovery, ignore (Ostrich algorithm).

   </blockquote>
   </details>

2. **Which of the following is NOT one of the four necessary conditions for deadlock?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Circular wait  
   (d) Preemption is allowed

   answer: d — Preemption is allowed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Preemption is allowed.** The correct condition is **No preemption**. If preemption is allowed, that actually helps *prevent* deadlock.

   **Why it is right:** The four necessary (Coffman) conditions for deadlock are:
   - **Mutual exclusion** - at least one resource can be used by only one process at a time.
   - **Hold and wait** - a process holds at least one resource and waits for more.
   - **No preemption** - a resource cannot be forcibly taken from a process; it is released only voluntarily.
   - **Circular wait** - a closed chain of processes, each waiting for a resource held by the next.

   All four must be true at the same time. "Preemption is allowed" is the opposite of the third condition, so it is not a deadlock condition.

   **Why the other options are wrong:**
   - **(a) Mutual exclusion**, **(b) Hold and wait** and **(c) Circular wait** are all among the four necessary conditions, so they cannot be the "NOT" answer.

   **Remember for the exam:**
   - These are **necessary** conditions: without all four, deadlock is impossible.
   - They are sufficient only when each resource has a single instance: then a cycle in the resource allocation graph means deadlock. With several instances, a cycle means *possible* deadlock.
   - Deadlock **prevention** breaks one condition; **avoidance** (Banker's algorithm) keeps the system in a safe state; **detection** finds a deadlock after it happens.
   - Starvation is different from deadlock: in starvation a process waits a very long time, but the others keep running.

   </blockquote>
   </details>

3. **Requiring a process to request execution begins prevents which once before all its resources deadlock condition" -** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Mutual Exclusion  
   (b) No preemption  
   (c) Hold and wait  
   (d) Circular wait

   answer: c — Hold and wait  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Hold and wait.** If a process must ask for **all** its resources at once, before it starts running, it can never hold some resources while waiting for others.

   **Why it is right:** The question (its words are jumbled in the copy) asks: "Requiring a process to request all its resources at once before execution begins prevents which deadlock condition?" *Hold and wait* means a process keeps the resources it already has and waits for more. Deadlock prevention removes this condition in one of two ways:
   - **Request everything at the start** - the process gets all its resources together, or none, and waits holding nothing.
   - **Release before requesting** - a process must give up everything it holds before asking for new resources.

   Both ways stop the "hold" and "wait" from happening together. The cost is poor resource use (resources sit idle while held) and possible starvation of processes that need many resources.

   **Why the other options are wrong:**
   - **(a) Mutual Exclusion** - removed only by making resources sharable (e.g. read-only files); asking for resources early does not change this.
   - **(b) No preemption** - removed by letting the OS take resources away from a waiting process.
   - **(d) Circular wait** - removed by giving every resource type a number and requesting them only in increasing order.

   **Remember for the exam:**

   | Condition | Prevention technique |
   |---|---|
   | Mutual exclusion | make resources sharable |
   | Hold and wait | request all at once / release before new request |
   | No preemption | preempt resources from waiting processes |
   | Circular wait | total ordering of resource types |

   </blockquote>
   </details>

4. **A deadlock avoidance algorithm dynamically examines ____ to ensure that a circular wait condition can never exist.** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Operating system  
   (b) Resource allocation  
   (c) System storage state  
   (d) CPU resources

   answer: b — Resource allocation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Resource allocation.** A deadlock avoidance algorithm checks the **resource-allocation state** each time, so that a circular wait can never form.

   **Why it is right:** In *deadlock avoidance*, each process first declares the maximum number of resources it may need. The *resource-allocation state* is made of three things: available resources, resources already allocated, and the maximum demands of the processes. Before granting any request, the OS asks: "If I grant this, will the system still be in a **safe state**?" A *safe state* is one where there is some order (a *safe sequence*) in which every process can get what it needs and finish. If the answer is yes, the request is granted; if no, the process waits. This dynamic check is the standard textbook definition (Silberschatz, *Operating System Concepts*).

   **Why the other options are wrong:**
   - **(a) Operating system** - too general; the algorithm is part of the OS and examines one specific thing, the allocation state.
   - **(c) System storage state** - storage (disk) is not what avoidance checks.
   - **(d) CPU resources** - avoidance covers all resource types, not just the CPU.

   **Remember for the exam:**
   - Safe state -> no deadlock. Unsafe state -> deadlock is *possible*, not certain.
   - Single instance per resource type -> **resource-allocation graph** algorithm (with claim edges).
   - Multiple instances -> **Banker's algorithm**, using Available, Max, Allocation and Need.
   - Need = Max - Allocation.
   - Prevention breaks a Coffman condition; avoidance decides request by request.

   </blockquote>
   </details>

5. **_____ algorithm is the most prominent method to avoid deadlock.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Banker's  
   (b) Elevator  
   (c) Karin's  
   (d) None of the above

   answer: a — Banker's  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Banker's.** The Banker's algorithm, by Edsger Dijkstra, is the best-known deadlock avoidance algorithm.

   **Why it is right:** It is named after a bank that never lends out its cash in a way that would stop it from serving all its customers. Each process declares its maximum need in advance. When a process asks for resources, the algorithm pretends to grant them and then runs a **safety check**: is there an order in which all processes can still finish? If yes (safe state), the request is granted. If no (unsafe state), the process must wait.

   Data it uses (n processes, m resource types):
   - **Available[m]** - free instances of each resource type.
   - **Max[n][m]** - maximum demand of each process.
   - **Allocation[n][m]** - what each process holds now.
   - **Need[n][m] = Max - Allocation** - what each process may still ask for.

   **Why the other options are wrong:**
   - **(b) Elevator** - the SCAN *disk scheduling* algorithm, which moves the disk head like a lift.
   - **(c) Karin's** - not a known deadlock algorithm.
   - **(d) None of the above** - wrong, because Banker's is correct.

   **Remember for the exam:**
   - Banker's works with **multiple instances** of each resource type; for single instances, the resource-allocation graph is used.
   - Safety algorithm time: about $O(m \times n^2)$.
   - Its weaknesses: processes must know their maximum need in advance, and the number of processes must be fixed.
   - Deadlock **detection** uses a similar algorithm, but with current requests instead of maximum needs.

   </blockquote>
   </details>

6. **A system has 4 processes and 3 resources. To avoid deadlock, the maximum number of processes that can be simultaneously executed is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 3  
   (b) 2  
   (c) 1  
   (d) 4

   answer: a — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3.** There are only 3 resource units, so at most 3 processes can be running with a resource at the same time; the 4th must wait. (The question does not state each process's need, so it is incomplete; this is the reading behind the given key.)

   **Why it is right:** If each process needs just **one** unit to run, then 3 processes can each take one unit and run. The 4th process simply waits until one finishes and releases its unit. Since nobody holds one unit while waiting for another, *hold and wait* never happens and deadlock is impossible. So the most processes that can run together is 3.

   Be careful: the answer changes if each process needs more units. Use this rule:

   $$n \times (k - 1) + 1 \le m$$

   where $n$ = number of processes running together, $k$ = maximum units each needs, $m$ = total units. If this holds, deadlock cannot occur.

   | Units each needs (k) | Largest n with $n(k-1)+1 \le 3$ |
   |---|---|
   | 1 | any number (no deadlock possible) - but only 3 can hold a unit at once |
   | 2 | 2 |
   | 3 | 1 |

   So with 3 units and each process needing 2, the safe answer would be **2**, not 3: three processes could each grab one unit and then all wait forever.

   **Why the other options are wrong (under the one-unit reading):**
   - **(b) 2** and **(c) 1** - fewer than the system can safely run.
   - **(d) 4** - only 3 units exist, so the 4th process cannot run at the same time.

   **Remember for the exam:**
   - Deadlock-free condition: total units $\ge n(k-1) + 1$.
   - Minimum units to guarantee no deadlock = $n(k-1) + 1$; maximum units that can still deadlock = $n(k-1)$.
   - Example: 3 processes, each needs 2 units, 4 units exist: 3(1)+1 = 4, so no deadlock.

   </blockquote>
   </details>

7. **A system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. Which one of the following values of N could lead to a deadlock?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 500 (ET: ANZA)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options.** With 6 resources and at most 2 per process, deadlock becomes possible only when N = 6 or more, so none of 1, 2, 3 or 4 can deadlock.

   A *deadlock* happens when every process holds some resources and waits forever for more. Here each process needs at most 2 resources. The worst case is when every process holds exactly **1** resource and waits for its second one.

   - If N ≤ 5: after giving 1 resource to each process, at least one resource is still free. One process takes it, finishes, and releases both of its resources. The others then finish one by one. So no deadlock.
   - If N = 6: each of the 6 processes holds 1 resource, 0 are free, and all 6 wait forever. Deadlock.

   The standard rule: deadlock is impossible when $R \ge N(k-1) + 1$, where R = resources, N = processes and k = maximum need of each process. Here $6 \ge N(2-1) + 1$ gives $N \le 5$. A brute-force check in Python of every possible allocation confirms it: N = 1 to 5 can never deadlock, and N = 6 can.

   Why each printed option fails:

   - (a) 1, (b) 2, (c) 3, (d) 4 — all are ≤ 5, so at least one process can always finish. None of them leads to deadlock.

   This question is GATE CSE 2015 (Set 2). The official key marked (d) 4, but by the rule above the question is defective as printed; the smallest N that can deadlock is 6.

   **Remember for the exam**

   | Formula | Use |
   |---|---|
   | $R \ge N(k-1) + 1$ | minimum resources that guarantee no deadlock |
   | $N \le (R-1)/(k-1)$ | maximum processes that are always deadlock-free |
   | $k \le (R + N - 1)/N$ | maximum need per process for given R and N |

   - With different maximum needs $S_i$: deadlock-free if $R \ge \sum (S_i - 1) + 1$.

   </blockquote>
   </details>

8. **Which one of the following is the deadlock avoidance algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) banker’s algorithm  
   b) round-robin algorithm  
   c) Elevator algorithm  
   d) karn’s algorithm

   answer: a — banker’s algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Banker's algorithm.** The Banker's algorithm is the classic *deadlock avoidance* algorithm: it grants a request only if the system stays in a *safe state*.

   *Deadlock avoidance* means the operating system checks every resource request before granting it. It keeps four tables for each process: **Available** (free instances), **Max** (the most a process may ever ask for), **Allocation** (what it holds now) and **Need** = Max − Allocation. A state is *safe* if there is at least one order (a *safe sequence*) in which every process can get what it needs, finish and give its resources back. If granting a request would make the state unsafe, the process is made to wait. The name comes from a banker who never lends money in a way that stops him from serving all customers.

   Why the other options are wrong:

   - (b) Round-robin is a CPU scheduling algorithm that gives each process a fixed time slice.
   - (c) The Elevator algorithm (SCAN) is a disk scheduling algorithm.
   - (d) Karn's algorithm estimates the round-trip time in TCP networking.

   **Remember for the exam**

   | Strategy | Idea | Example |
   |---|---|---|
   | Prevention | break one of the 4 Coffman conditions | request all resources at once, order resources |
   | Avoidance | grant a request only if state stays safe | Banker's algorithm, resource-allocation graph |
   | Detection & recovery | let deadlock happen, find it, then fix it | wait-for graph, kill a process, preempt |
   | Ignorance | pretend it never happens | Ostrich algorithm (UNIX, Windows) |

   - Banker's algorithm was designed by Edsger Dijkstra.
   - It needs each process to declare its maximum need in advance.
   - Unsafe state does not always mean deadlock; it only means deadlock *may* happen.

   </blockquote>
   </details>

9. **Which of the following is not a deadlock handling strategy?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) Deadlock prevention  
   b) Timeout  
   c) Deadlock detection and recovery  
   d) Deadlock annihilation

   answer: d — Deadlock annihilation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Deadlock annihilation.** There is no deadlock handling method with this name; prevention, timeout and detection-and-recovery are all real strategies.

   A *deadlock* is a state where a group of processes wait for each other forever, each holding a resource the other needs. Operating systems and databases handle it in a few standard ways:

   - **Prevention** — design the system so one of the four necessary conditions can never hold.
   - **Avoidance** — check each request and grant it only if the state stays safe (Banker's algorithm).
   - **Detection and recovery** — allow deadlock, detect it with a wait-for graph, then recover by killing or rolling back a process.
   - **Timeout** — common in databases: if a transaction waits for a lock longer than a set time, it is assumed to be deadlocked and is rolled back.
   - **Ignorance** — the Ostrich approach: do nothing and reboot if it happens.

   ![Deadlock handling methods: prevention, avoidance, detection and recovery, ignorance](images/operating-system-deadlock-handling-methods.webp)
   *Figure: The main deadlock handling methods. Source: GeeksforGeeks.*

   Why the other options are wrong (they are real strategies):

   - (a) Deadlock prevention is a standard strategy.
   - (b) Timeout is a standard timeout-based scheme, mainly in DBMS lock managers.
   - (c) Detection and recovery is a standard strategy.

   **Remember for the exam**

   - Four necessary (Coffman) conditions: mutual exclusion, hold and wait, no preemption, circular wait. All four must hold together.
   - DBMS prevention schemes: *wait-die* (older waits, younger dies) and *wound-wait* (older wounds younger, younger waits).
   - Most general-purpose OSes (Windows, Linux) use the Ostrich approach.

   </blockquote>
   </details>

10. **A system has 12 magnetic tape drives and 3 processes: PO, PI, and P2. Process PO requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives. The current allocation tape drives of processes P0, PI and P2 is 5, 2, 2, respectively. Which of the following sequence is a safe sequence?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) P0, PI, P2  
   b) P1, P2, P0  
   c) P2, P0, P1  
   d) P1, P0, P2

   answer: d — P1, P0, P2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) P1, P0, P2.** Only this order lets every process get its remaining drives, finish and release them.

   This is a *safe sequence* check from the Banker's algorithm. A safe sequence is an order in which each process can get all the resources it still needs from the free pool, finish, and return everything it holds.

   Step 1: Total drives = 12. Allocated = 5 + 2 + 2 = 9. Free (Available) = 12 − 9 = **3**.

   Step 2: Need = Max − Allocation.

   | Process | Max | Allocated | Need |
   |---|---|---|---|
   | P0 | 10 | 5 | 5 |
   | P1 | 4 | 2 | 2 |
   | P2 | 9 | 2 | 7 |

   Step 3: Try the sequence P1, P0, P2.

   - P1 needs 2 ≤ 3 free → runs, then releases its 4 → free = 3 + 2 = **5**.
   - P0 needs 5 ≤ 5 free → runs, then releases its 10 → free = 5 + 5 = **10**.
   - P2 needs 7 ≤ 10 free → runs → free = **12**. All finish. Safe.

   Why the other options are wrong:

   - (a) P0 first needs 5 drives but only 3 are free.
   - (b) After P1, free = 5, but P2 needs 7.
   - (c) P2 first needs 7 drives but only 3 are free.

   **Remember for the exam**

   - Available = Total − sum of Allocation.
   - When a process finishes, Available increases by that process's **Allocation**, not by its Need.
   - A state is *safe* if at least one safe sequence exists; there may be more than one.
   - This is the classic tape-drive example from Silberschatz's *Operating System Concepts*.

   </blockquote>
   </details>

11. **A computer system has 6 type drives and each process may need 3 type drives. What is the maximum number of processes than is guaranteed to be deadlock free?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   a) 4  
   b) 3  
   c) 2  
   d) None  

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** With 6 drives and 3 per process, at most 2 processes are guaranteed to be deadlock-free.

   The worst case for deadlock is when every process holds one less than it needs and waits for the last one. Here each process needs 3, so the worst case is each holding 2.

   The rule: deadlock is impossible when $R \ge N(k-1) + 1$, where R = number of resources, N = number of processes, k = maximum need of each process.

   Step 1: $6 \ge N(3-1) + 1$ → $6 \ge 2N + 1$ → $2N \le 5$ → $N \le 2.5$.

   Step 2: N must be a whole number, so **N = 2**.

   Check: with 2 processes, the worst case is 2 + 2 = 4 drives held, 2 still free, so one process gets its third drive and finishes. With 3 processes, all 6 drives can be held as 2 + 2 + 2, nothing is free, and all wait forever.

   Why the other options are wrong:

   - (a) 4 and (b) 3 — both can reach a state where every process holds 2 drives and none is free, so deadlock is possible.
   - (d) None — wrong, because N = 2 (and N = 1) is always safe.

   **Remember for the exam**

   | Question asked | Formula |
   |---|---|
   | Minimum resources for no deadlock | $R = N(k-1) + 1$ |
   | Maximum processes, deadlock-free | $N = \lfloor (R-1)/(k-1) \rfloor$ |
   | Maximum need per process | $k = \lfloor (R+N-1)/N \rfloor$ |

   - Example: 3 processes each needing 2 resources → minimum 3(1) + 1 = 4 resources.

   </blockquote>
   </details>

12. **The request and release of resources are-** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) Command line  
   (b) Interrupts statements  
   (c) System calls  
   (d) Special program

   answer: c — System calls  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) System calls.** A process asks the operating system for a resource and gives it back through system calls.

   A *system call* is the controlled way a user program asks the operating system *kernel* (the core of the OS) to do something it cannot do by itself. In normal operation a process uses any resource in exactly three steps:

   - **Request** — ask for the resource. If it is not free, the process waits.
   - **Use** — work with it (print, read the file, use the memory).
   - **Release** — give it back.

   The request and release steps are system calls. Examples: `request()` / `release()` for a device, `open()` / `close()` for a file, and `allocate()` / `free()` for memory. For semaphores and locks, the same job is done by `wait()` / `signal()` and `acquire()` / `release()`.

   Why the other options are wrong:

   - (a) A command line is a user interface for typing commands, not the way a process gets resources.
   - (b) An interrupt is a hardware or software signal to the CPU; it is not how a process requests or releases a resource.
   - (d) "Special program" is not a defined mechanism for resource management.

   **Remember for the exam**

   - Resource-use sequence: request → use → release.
   - A system call switches the CPU from *user mode* to *kernel mode*.
   - Types of system calls: process control (`fork`, `exit`), file management (`open`, `read`), device management (`ioctl`), information (`getpid`), communication (`pipe`).
   - The OS keeps a system table showing whether each resource is free or allocated, and to whom.

   </blockquote>
   </details>

13. **Consider 3 processes (P1, P2, P3) and 2 resources (R1, R2). If P1 holds R1 & requests R2, P2 holds R2 & requests R1, what is the minimum number of additional resource units of R1 or R2 needed to avoid deadlock assuming no preemption?** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) 0 unit  
   (b) 1 unit of R1 or 1 unit of R2  
   (c) 2 units (1 of R1 & 1 of R2)  
   (d) Not enough information

   answer: b — 1 unit of R1 or 1 unit of R2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1 unit of R1 or 1 unit of R2.** One extra unit of either resource breaks the circular wait, so one process can finish and free the other.

   P1 holds R1 and waits for R2. P2 holds R2 and waits for R1. Each waits for the other, so this is a *circular wait*, one of the four conditions needed for deadlock. P3 is not involved.

   ![Two processes in deadlock: P1 holds R1 and waits for R2, P2 holds R2 and waits for R1](images/operating-system-deadlock-two-processes.webp)
   *Figure: Circular wait between two processes. Source: GeeksforGeeks.*

   How one unit is enough:

   - Add 1 unit of R2 → P1 gets R2, finishes, releases R1 and R2 → P2 gets R1 and finishes.
   - Add 1 unit of R1 → P2 gets R1, finishes, releases R1 and R2 → P1 gets R2 and finishes.

   Either way the cycle is broken, so the minimum is one unit of either resource.

   Why the other options are wrong:

   - (a) 0 units — with no new resource and no preemption, both processes wait forever.
   - (c) 2 units — would work, but it is more than the minimum.
   - (d) The holdings and requests are fully given, so there is enough information.

   **Remember for the exam**

   - Four Coffman conditions: mutual exclusion, hold and wait, no preemption, circular wait.
   - In a resource-allocation graph with single-instance resources, a cycle means deadlock. With multiple instances, a cycle means deadlock is only *possible*.
   - Breaking any one condition prevents deadlock; adding resources removes the shortage that keeps the circular wait alive.

   </blockquote>
   </details>

14. **Which of these is NOT a condition for deadlock?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Race condition  
   B. Circular wait  
   C. Hold and wait  
   D. Mutual exclusion

   answer: A — Race condition  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Race condition.** A race condition is a different concurrency bug; it is not one of the four Coffman conditions (mutual exclusion, hold and wait, no preemption, circular wait) that must all hold for a deadlock.

   A **deadlock** is a situation where a set of processes are stuck forever because each one holds a resource and waits for a resource held by another process in the set. Picture two cars meeting on a one-lane bridge from opposite sides: neither can move forward, and neither will back up. Edward G. Coffman and co-authors listed (1971) four conditions that must **all** be true at the same time for a deadlock to happen:
   - **Mutual exclusion** – at least one resource can be used by only one process at a time (for example a printer).
   - **Hold and wait** – a process holds at least one resource while waiting for more.
   - **No preemption** – the OS cannot forcibly take a resource away; the process must release it itself.
   - **Circular wait** – P1 waits for P2, P2 waits for P3, ..., Pn waits for P1.

   If you break any one of the four, deadlock cannot occur. That is the idea of **deadlock prevention**.

   ![Resource allocation graph with processes P1 to P4 and resources R1 to R4 forming a closed cycle, showing circular wait](images/operating-system-deadlock-circular-wait.png)
   *Each process holds one resource and waits for the next one, closing a circle.*
   *Image: GeeksforGeeks*

   A **race condition** is when two or more processes/threads access shared data at the same time and the final result depends on the timing (who "wins the race"). Example: two threads both do `count++` and one update is lost. It is solved by protecting the **critical section** with a mutex, semaphore or monitor. Ironically, careless locking to fix race conditions can *cause* deadlocks.

   Why the other options are wrong:
   - **B) Circular wait** – one of the four necessary conditions.
   - **C) Hold and wait** – one of the four necessary conditions.
   - **D) Mutual exclusion** – one of the four necessary conditions.

   **Remember for the exam**

   | Condition | How to break it (prevention) |
   |---|---|
   | Mutual exclusion | Make resources sharable (e.g. read-only files, spooling for printers); often not possible |
   | Hold and wait | Request all resources at once before starting, or release all before requesting new |
   | No preemption | Allow the OS to take resources back (preempt) |
   | Circular wait | Number all resources and request them only in increasing order (most practical) |

   - Four ways to handle deadlock: **prevention**, **avoidance** (Banker's algorithm by Dijkstra, safe state), **detection and recovery** (wait-for graph, kill or roll back a process), **ignore it** (Ostrich algorithm, used by Windows and Linux).
   - In a resource allocation graph: a cycle means deadlock *for sure* if each resource has one instance; with multiple instances a cycle means deadlock is only *possible*.
   - Unsafe state ≠ deadlock; it only means deadlock may happen.
   - Livelock: processes keep changing state in response to each other but make no progress. Starvation: one process waits indefinitely while others run.
   - Critical-section solution requirements: mutual exclusion, progress, bounded waiting.

   </blockquote>
   </details>

## File Systems & Disk Management (13)

1. **Which data structure is most suitable for representing a hierarchical file system?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Hash table

   answer: c — Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Tree.** A hierarchical file system has a root directory with folders inside folders, which is exactly a tree's parent-child shape.

   A *tree* is a data structure with one top node called the *root*, and every other node has exactly one parent and zero or more children. In a file system:

   - The **root directory** (`/` in Linux, `C:\` in Windows) is the root node.
   - **Directories** (folders) are internal nodes; they can contain files and other directories.
   - **Files** are leaf nodes.
   - A **path** such as `/home/user/notes.txt` is the route from the root down to a node.

   ![Tree-structured directory: root directory, user directories, and files and subdirectories below them](images/operating-system-tree-structured-directory.png)
   *Figure: Tree-structured directory. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - (a) A stack is a straight LIFO list; it has no parent-child branching.
   - (b) A queue is a straight FIFO list; it also has no hierarchy.
   - (d) A hash table gives fast lookup by key but keeps no hierarchy between items.

   **Remember for the exam**

   | Directory structure | Key point |
   |---|---|
   | Single-level | all files in one directory; names must be unique |
   | Two-level | a separate directory for each user (MFD + UFD) |
   | Tree-structured | root + subdirectories; most common on PCs |
   | Acyclic graph | allows sharing via links, but no cycles |
   | General graph | allows cycles; needs garbage collection |

   </blockquote>
   </details>

2. **Which type of backup can preserve a point-in-time view of a system or data?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) Differential Backup  
   (b) Snapshot  
   (c) Incremental Backup  
   (d) Full Backup

   answer: b — Snapshot  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Snapshot.** A snapshot freezes the state of a disk, volume, virtual machine or database exactly as it was at one moment in time.

   A *snapshot* is a read-only image of data at a particular point in time, much like a photograph. It is usually created almost instantly. Most systems use *copy-on-write*: when a block is about to change, the old block is first copied aside, so the snapshot can always show the old state. This lets you roll back a system to that exact moment, or take a backup from the snapshot while the live system keeps running. Because a snapshot often stays on the same storage, it is not a full replacement for a separate backup copy.

   Why the other options are wrong:

   - (a) Differential backup copies everything changed since the last full backup; its aim is a recoverable copy, not a frozen view.
   - (c) Incremental backup copies only what changed since the last backup of any kind.
   - (d) Full backup copies all selected data; it takes time, so data can change while it is running.

   **Remember for the exam**

   | Type | What is copied | Restore needs |
   |---|---|---|
   | Full | everything | the one full backup |
   | Incremental | changes since last backup (any type) | full + every incremental |
   | Differential | changes since last full backup | full + latest differential |
   | Snapshot | point-in-time image (often copy-on-write) | the snapshot |

   - Incremental: fastest backup, slowest restore. Differential: grows each day, faster restore.

   </blockquote>
   </details>

3. **Among different types of backup methods, which of the following describes incremental backup? In the first backup, all files are backed up and the information indicating file updates is reset.** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) All files are backed up regardless of update information, and that information is left unchanged  
   (b) All files are backed up regardless of update information, and that information is reset  
   (c) Only files marked as updated are backed up, and the update information is left unchanged  
   (d) Only files marked as updated are backed up, and the update information is reset

   answer: d — Only files marked as updated are backed up, and the update information is reset  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Only files marked as updated are backed up, and the update information is reset.** That is how an incremental backup works.

   Windows and backup tools track changes with the *archive bit* (the "update information" in the question). It is a flag on each file that turns on whenever the file is created or modified. The three common backup types use it differently:

   - **Full backup** copies all files, ignoring the flag, and then **resets** (clears) it.
   - **Incremental backup** copies only files whose flag is on, then **resets** it. So the next incremental picks up only files changed after this one.
   - **Differential backup** copies only files whose flag is on but **leaves** the flag on. So each differential copies everything changed since the last full backup.

   Why the other options are wrong:

   - (a) All files copied and flag left unchanged — this is a *copy* backup, not incremental.
   - (b) All files copied and flag reset — this is a full backup.
   - (c) Only updated files copied and flag left unchanged — this is a differential backup.

   **Remember for the exam**

   | Backup | Files copied | Archive bit after |
   |---|---|---|
   | Full | all | cleared |
   | Incremental | changed since last backup | cleared |
   | Differential | changed since last full | left set |
   | Copy | all | unchanged |

   - Restore from incremental: last full + every incremental in order.
   - Restore from differential: last full + only the latest differential.

   </blockquote>
   </details>

4. **A system has two IDE hard drives that are each divided into primary and extended partitions, which drive letter is assigned to the primary partition of the second drive?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) C  
   (b) D  
   (c) E  
   (d) F

   answer: b — D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) D.** DOS and Windows first give a letter to the primary partition of every hard drive, so drive 1's primary is C and drive 2's primary is D.

   A hard disk using the MBR scheme can have *primary partitions* and one *extended partition*. The extended partition holds one or more *logical drives*. MS-DOS (5.0 and later) and Windows assign drive letters in this order:

   Step 1: A and B are kept for floppy drives.

   Step 2: C goes to the active primary partition on the first hard drive.

   Step 3: The next letters go to the first primary partition of each additional hard drive — so the second drive's primary becomes **D**.

   Step 4: Then the logical drives inside the extended partitions get letters, first drive first — E on drive 1, F on drive 2.

   Step 5: CD/DVD drives and other devices come after that.

   So with two IDE drives: C = drive 1 primary, D = drive 2 primary, E = drive 1 logical, F = drive 2 logical.

   Why the other options are wrong:

   - (a) C is taken by the first drive's primary partition.
   - (c) E goes to the logical drive in the first drive's extended partition.
   - (d) F goes to the logical drive in the second drive's extended partition.

   **Remember for the exam**

   - MBR disk: up to 4 primary partitions, or 3 primary + 1 extended.
   - GPT disk: up to 128 partitions in Windows, no extended partition needed.
   - A and B are reserved for floppy drives; the first hard disk partition is C.

   </blockquote>
   </details>

5. **Which of the following is not a true statement?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Deleted files can be found in recycle bin  
   b) Deleted files in recycle bin can be restored  
   c) Disk space can be increased by sending files into recycle bin  
   d) There may have multiple recycle bin

   answer: c — Disk space can be increased by sending files into recycle bin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Disk space can be increased by sending files into recycle bin.** This is false, because a file in the Recycle Bin still takes up the same disk space.

   The *Recycle Bin* is a holding area for deleted files. When you delete a file normally, Windows only moves it into a hidden folder on the same drive. The file is not erased, so its space is still in use. The space is freed only when you **empty** the bin, delete the file from the bin, or the bin reaches its size limit and drops the oldest files.

   Why the other statements are true:

   - (a) A normally deleted file does go to the Recycle Bin and can be found there.
   - (b) A file in the bin can be restored to its original folder and name.
   - (d) Windows keeps a separate hidden recycle folder on each drive (volume), so there can be several recycle bins.

   **Remember for the exam**

   - **Shift + Delete** deletes a file permanently, skipping the Recycle Bin.
   - Files deleted from USB flash drives and network drives usually do not go to the Recycle Bin.
   - The macOS equivalent is the **Trash**.
   - The hidden folder is `$Recycle.Bin` (older Windows: `RECYCLER` or `RECYCLED`).
   - Even after emptying, data can often be recovered with undelete tools until the space is overwritten.

   </blockquote>
   </details>

6. **A Unix-style i-node has 10 direct pointers and one single, one double, and one triple indirect pointer. Disk block size is 1 Kbyte, the disk block address is 32 bits, and 48-bit integers are used. What is the maximum possible file size?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 937]*  
   (a) $2^{24}$ bytes  
   (b) $2^{32}$ bytes  
   (c) $2^{34}$ bytes  
   (d) $2^{48}$ bytes

   answer: c — $2^{34}$ bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) $2^{34}$ bytes.** The triple indirect pointer reaches about $2^{24}$ blocks of $2^{10}$ bytes each, giving $2^{34}$ bytes.

   An *i-node* (index node) is the record a UNIX file system keeps for each file. It holds the file's details and a list of pointers to the file's data blocks. *Direct* pointers point straight to data blocks. An *indirect* pointer points to a block that is full of more pointers.

   ![UNIX i-node with direct blocks and single, double and triple indirect pointers](images/operating-system-inode-structure.webp)
   *Figure: i-node structure with direct, single, double and triple indirect pointers. Source: GeeksforGeeks.*

   Step 1: Block size = 1 KB = $2^{10}$ bytes. A block address = 32 bits = 4 bytes.

   Step 2: Pointers in one block = 1024 / 4 = 256 = $2^8$.

   Step 3: Data blocks reachable:

   - Direct: 10
   - Single indirect: $2^8$ = 256
   - Double indirect: $2^8 \times 2^8 = 2^{16}$
   - Triple indirect: $2^8 \times 2^8 \times 2^8 = 2^{24}$

   Step 4: Total ≈ $2^{24}$ blocks (the other terms are tiny). Size ≈ $2^{24} \times 2^{10} = 2^{34}$ bytes = 16 GB. (Exact: $(10 + 2^8 + 2^{16} + 2^{24}) \times 2^{10}$ ≈ 17.25 × $10^9$ bytes, just above $2^{34}$; the nearest option is $2^{34}$.)

   The "48-bit integers" store file sizes and offsets. $2^{48}$ is far bigger than $2^{34}$, so they do not limit the size.

   Why the other options are wrong:

   - (a) $2^{24}$ is the number of blocks, not bytes.
   - (b) $2^{32}$ would be the limit of a 32-bit size field, which is not the limit here.
   - (d) $2^{48}$ is only the range of the 48-bit integers; the pointers cannot reach that many blocks.

   **Remember for the exam**

   - Pointers per block = block size / address size.
   - Max file size = (direct + p + $p^2$ + $p^3$) × block size, where p = pointers per block.
   - This is GATE CSE 2004; answer $2^{34}$ bytes.

   </blockquote>
   </details>

7. **In Windows, creating a folder with which of the following names is denied?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) con  
   (b) com  
   (c) mak  
   (d) make

   answer: a — con  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) con.** CON is a reserved device name in Windows, so a file or folder cannot be named "con".

   Windows keeps some old MS-DOS *device names* for hardware. When a program uses one of these names, Windows talks to the device instead of a file. So the system refuses to create a file or folder with that name, in any upper/lower case, and even with an extension (for example `con.txt` is also refused). CON means the *console* (keyboard and screen).

   Why the other options are wrong:

   - (b) "com" alone is not reserved; only COM1 to COM9 (serial ports) are.
   - (c) "mak" is an ordinary name.
   - (d) "make" is an ordinary name.

   **Remember for the exam**

   | Reserved name | Device |
   |---|---|
   | CON | console (keyboard/screen) |
   | PRN | default printer |
   | AUX | auxiliary device (serial port) |
   | NUL | null device (throws data away) |
   | COM1–COM9 | serial ports |
   | LPT1–LPT9 | parallel (printer) ports |

   - Characters not allowed in Windows file names: `< > : " / \ | ? *`
   - A name cannot end with a space or a period.

   </blockquote>
   </details>

8. **Which of the following files contains the configuration information of a Windows program?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   (a) .exe  
   (b) .ini  
   (c) .dll  
   (d) .chm

   answer: b — .ini  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) .ini.** An .ini file is a plain-text file that stores the configuration settings of Windows and its programs.

   INI stands for *initialization*. A program reads its .ini file when it starts, to load its settings. The file is ordinary text, so it can be opened in Notepad. It is organised into *sections* in square brackets, and each section has `key=value` lines:

   ```ini
   [Display]
   Width=1024
   Height=768
   ```

   Old Windows versions kept most settings in files such as `win.ini` and `system.ini`. From Windows 95 onward, Microsoft moved most settings into the *Windows Registry*, but many programs still use .ini files.

   Why the other options are wrong:

   - (a) .exe is an executable program file.
   - (c) .dll (Dynamic Link Library) holds code that many programs can share.
   - (d) .chm is a Compiled HTML Help file.

   **Remember for the exam**

   | Extension | Meaning |
   |---|---|
   | .ini | configuration / initialization settings |
   | .sys | system / device driver file |
   | .bat | batch file of commands |
   | .bak | backup copy of a file |
   | .tmp | temporary file |
   | .dll | shared code library |

   </blockquote>
   </details>

9. **In a computer, folder operation is defined by which of the following names?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) can  
   (b) com  
   (c) mark  
   (d) maks

   answer: c — mark  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Book answer: (c) mark.** The question and options are garbled in the source, and no Windows or DOS rule gives "mark" (or any of these names) a special folder meaning, so this key cannot be verified.

   As printed, "folder operation is defined by which name" does not match any real operating system concept. The options (can, com, mark, maks) look like a damaged copy of the question in the same book: *"In Windows, creating a folder with which name is denied?"* with options con, com, mak, make. That question's answer is **con**, because CON is a reserved device name. If this question is that one, the intended answer would be the reserved name (printed here as "can"), not "mark". Use this item only to learn the rule below.

   Why each option is doubtful as printed:

   - (a) "can" — not a reserved name; it may be a misprint of CON.
   - (b) "com" — not reserved by itself; only COM1–COM9 are.
   - (c) "mark" — an ordinary name with no special meaning.
   - (d) "maks" — an ordinary name.

   **Remember for the exam**

   - Reserved Windows names that cannot be used for files or folders: CON, PRN, AUX, NUL, COM1–COM9, LPT1–LPT9.
   - They are reserved even with an extension, such as `nul.txt`.
   - Forbidden characters in names: `< > : " / \ | ? *`

   </blockquote>
   </details>

10. **Which of the following files contains configuration information in Windows?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   (a) .exe  
   (b) .ini  
   (c) .dll  
   (d) .ehn

   answer: b — .ini  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) .ini.** An .ini (initialization) file holds configuration settings for Windows and its programs as plain text.

   When a program starts, it can read its .ini file to load settings such as window size, language or paths. The file is split into *sections* written in square brackets, and each section holds `key=value` lines. Old Windows used `win.ini` and `system.ini` for system settings; since Windows 95, most settings moved to the *Windows Registry*, but .ini files are still used by many programs.

   Why the other options are wrong:

   - (a) .exe is an executable program.
   - (c) .dll is a Dynamic Link Library: code shared by many programs.
   - (d) .ehn is not a standard Windows configuration file type.

   **Remember for the exam**

   - .ini = initialization / configuration.
   - .sys = system file or device driver.
   - .bak = backup copy.
   - .cfg and .conf are also used for configuration, mostly by other programs and Linux.
   - The Registry replaced most .ini files from Windows 95 onward.

   </blockquote>
   </details>

11. **Which of the following file name extension suggests that the file is backup of another file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. TXT  
   b. COM  
   c. BAS  
   d. BAK

   answer: d — BAK  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) BAK.** The .BAK extension marks a backup copy of another file.

   Many programs save a .bak copy of a file just before they overwrite it. If the save fails because of a crash or power cut, you can recover the old version by renaming the .bak file back to its original extension. Users also create .bak copies by hand before editing. Database tools such as SQL Server also use .bak for database backups.

   Why the other options are wrong:

   - (a) TXT is a plain text file.
   - (b) COM is a simple MS-DOS executable program.
   - (c) BAS is a BASIC program source file.

   **Remember for the exam**

   | Extension | Meaning |
   |---|---|
   | .BAK | backup copy |
   | .TMP | temporary file |
   | .COM / .EXE | executable program |
   | .BAT | batch file |
   | .SYS | system / driver file |
   | .INI | configuration file |

   </blockquote>
   </details>

12. **"INI" extension refers usually what kind of file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Image file  
   b. System file  
   c. Hypertext file  
   d. Image Color Matching Profile file

   answer: b — System file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) System file.** An INI file is an initialization (configuration) file used by Windows and its programs, which is the closest match among the options.

   INI stands for *initialization*. It is a plain-text file holding settings in `[section]` and `key=value` form. Windows itself used `win.ini` and `system.ini` to store system settings, which is why exam books classify INI as a system (configuration) file.

   Why the other options are wrong:

   - (a) Image files use extensions such as .jpg, .png and .bmp.
   - (c) Hypertext files use .htm or .html.
   - (d) Image Color Matching profiles use .icm or .icc.

   **Remember for the exam**

   - .ini — initialization / configuration settings.
   - .sys — system file or device driver.
   - .dll — shared code library.
   - .bak — backup copy.
   - From Windows 95 onward, most settings moved from .ini files to the Windows Registry.

   </blockquote>
   </details>

13. **Which backup type takes less time and needs the least storage space for subsequent backups?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Full backup  
   B. Incremental backup  
   C. Differential backup  
   D. Copy backup

   answer: B — Incremental backup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Incremental backup.** After the first full backup, each incremental backup copies only the data that changed since the *last backup of any kind*, so each run is small and fast and uses the least storage.

   A **backup** is a copy of data kept so you can restore it after deletion, disk failure or ransomware. The main types differ in *what* they copy each time:
   - **Full backup** – copies everything, every time. Simple to restore, but slow and uses the most space.
   - **Incremental backup** – copies only what changed since the previous backup (full or incremental).
   - **Differential backup** – copies everything that changed since the last *full* backup. It grows bigger each day until the next full backup.

   Example with a full backup on Sunday:

   | Day | Incremental copies | Differential copies |
   |---|---|---|
   | Monday | Monday's changes | Monday's changes |
   | Tuesday | Tuesday's changes only | Monday + Tuesday changes |
   | Wednesday | Wednesday's changes only | Monday + Tuesday + Wednesday changes |

   The price of incremental is **restore time**. To restore on Wednesday you need the Sunday full backup plus *every* incremental (Mon, Tue, Wed), applied in order. If one of them is damaged, the chain breaks. With differential you need only two sets: Sunday full + Wednesday differential.

   Why the other options are wrong:
   - **A) Full backup** – copies all data every time, so it takes the longest and needs the most storage. Its plus point: fastest and simplest restore.
   - **C) Differential backup** – faster than full, but each one keeps growing because it repeats all changes since the last full backup. It takes more time and space than incremental.
   - **D) Copy backup** – a full copy taken outside the normal schedule; it does not reset the archive bit, so it does not disturb the incremental/differential chain. It is as big as a full backup.

   **Remember for the exam**

   | Type | Backup speed | Storage | Restore speed | Sets needed to restore |
   |---|---|---|---|---|
   | Full | Slowest | Most | Fastest | 1 |
   | Differential | Medium | Medium (grows daily) | Medium | 2 (last full + last differential) |
   | Incremental | Fastest | Least | Slowest | Last full + all incrementals since |

   - Archive bit (Windows): full and incremental **clear** it; differential and copy **do not**.
   - **3-2-1 rule**: 3 copies of data, on 2 different media, with 1 copy off-site.
   - **RPO** (Recovery Point Objective) = how much data you can afford to lose (time since last backup). **RTO** (Recovery Time Objective) = how fast you must be back online.
   - **Synthetic full backup**: built by merging a full backup with later incrementals, without re-reading the source.
   - **Mirror backup**: an exact copy of the source; deleted files disappear from the mirror too.
   - Hot backup = taken while the system is running; cold backup = taken with the system shut down.
   - RAID and replication are not backups; they do not protect against accidental deletion.

   </blockquote>
   </details>

## Process Synchronization (4)

1. **If a process is executing in its critical section, then no other processes can be executing in their critical section. What is the condition called?** *[Officer (IT) 2026 nipu bhai mcq 564], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) mutual exclusion  
   (b) race condition  
   (c) critical condition  
   (d) synchronous condition

   answer: a — mutual exclusion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) mutual exclusion.** Allowing only one process at a time inside its critical section is called mutual exclusion.

   A *critical section* is the part of a program that reads or changes shared data, such as a shared variable or file. *Mutual exclusion* means that if one process is in its critical section, every other process must wait outside its own critical section. Without it, two processes may change the shared data at the same time and leave it wrong.

   Why the other options are wrong:

   - (b) A race condition is the *problem* that happens when mutual exclusion is missing: the result depends on which process runs first.
   - (c) "Critical condition" is not a standard OS term.
   - (d) "Synchronous condition" is not the name of this rule.

   **Remember for the exam**

   A correct critical-section solution must satisfy three conditions:

   | Condition | Meaning |
   |---|---|
   | Mutual exclusion | only one process in the critical section at a time |
   | Progress | if the section is free, choosing the next entrant cannot be postponed forever |
   | Bounded waiting | a process waits only a limited number of turns (no starvation) |

   - Tools: mutex locks, semaphores, monitors, Peterson's solution (2 processes), test-and-set.
   - Mutual exclusion is also the first of the four deadlock conditions.

   </blockquote>
   </details>

2. **A critical section is a program segment-** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 501 (ET: ANZA)]*  
   (a) which should run in a certain specified amount of time  
   (b) which avoids deadlocks  
   (c) where shared resources are accessed  
   (d) which must be enclosed by a pair of semaphore (wait and signal) operations

   answer: c — where shared resources are accessed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) where shared resources are accessed.** A critical section is the part of a program that reads or writes shared data or a shared device.

   When two processes share a variable, a file or a printer, the code that touches that shared thing is the *critical section*. Only one process should run its critical section at a time; otherwise their updates can mix up and give a wrong result (a *race condition*). Each process wraps its critical section with an **entry section** (asks permission) and an **exit section** (gives permission back); the rest of the code is the **remainder section**.

   ![Block diagram of a process: entry section, critical section, exit section and remainder section](images/operating-system-critical-section-entry-exit-block-diagram.webp)
   *Figure: Structure of a process around its critical section. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - (a) A critical section has no fixed time limit; that describes real-time tasks.
   - (b) A critical section does not avoid deadlock by itself; badly used locks around it can even cause deadlock.
   - (d) Semaphores are one way to protect a critical section, but not the only way (mutex, monitors, Peterson's solution also work), so they are not part of the definition.

   **Remember for the exam**

   - Three requirements for a solution: mutual exclusion, progress, bounded waiting.
   - Peterson's solution works for two processes using `flag[]` and `turn`.
   - Hardware support: test-and-set and compare-and-swap instructions.
   - This is GATE CSE 1996; answer (c).

   </blockquote>
   </details>

3. **A counting semaphore was initialized to 10. Then 6 wait operations and 4 signal operations were completed on this semaphore. The resulting value of the semaphore is___** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 894], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 501 (ET: ANZA)]*  
   (a) 0  
   (b) 10  
   (c) 8  
   (d) 12

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8.** Each wait subtracts 1 and each signal adds 1, so 10 − 6 + 4 = 8.

   A *semaphore* is an integer variable used to control access to shared resources. A *counting semaphore* can take any non-negative value and is used when there are several copies of a resource. It has two operations:

   - **wait(S)**, also called **P** or down: decreases S by 1. If S becomes negative, the process is blocked.
   - **signal(S)**, also called **V** or up: increases S by 1 and wakes a waiting process, if any.

   Step 1: Start: S = 10.

   Step 2: 6 wait operations: 10 − 6 = 4.

   Step 3: 4 signal operations: 4 + 4 = **8**.

   Why the other options are wrong:

   - (a) 0 would need 10 more waits than signals.
   - (b) 10 would need equal numbers of waits and signals.
   - (d) 12 adds the waits instead of subtracting them.

   **Remember for the exam**

   - Final value = initial − (number of P) + (number of V).
   - A negative value's magnitude = number of blocked processes (in the textbook blocking implementation).
   - Binary semaphore: only 0 or 1, used for mutual exclusion. Counting semaphore: 0 to any number, used for a pool of resources.
   - Semaphores were introduced by Edsger Dijkstra; P and V come from Dutch words.

   </blockquote>
   </details>

4. **Which criterion is not mandatory for a solution of a critical section problem?** *[49th Special BCS (Computer Science) nipu bhai mcq 828]*  
   (a) Mutual exclusion  
   (b) Bounded waiting  
   (c) Circular waiting  
   (d) Progress

   answer: c — Circular waiting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Circular waiting.** Circular wait is a condition for deadlock, not a requirement of a critical-section solution.

   The *critical-section problem* is to design a way for processes to share data safely. Any correct solution must meet three requirements:

   - **Mutual exclusion** — only one process can be inside the critical section at a time.
   - **Progress** — if no process is inside and some want to enter, the choice of who enters next cannot be put off forever, and only the waiting processes take part in that choice.
   - **Bounded waiting** — after a process asks to enter, there is a limit on how many times others can enter first, so no process starves.

   *Circular wait* is something different: a chain of processes where each one waits for a resource held by the next, and the last waits for the first. It is one of the four conditions needed for a **deadlock**. A good solution should *avoid* it, not require it.

   Why the other options are wrong:

   - (a) Mutual exclusion is a mandatory requirement.
   - (b) Bounded waiting is a mandatory requirement.
   - (d) Progress is a mandatory requirement.

   **Remember for the exam**

   | Critical-section requirements | Deadlock conditions (Coffman) |
   |---|---|
   | Mutual exclusion | Mutual exclusion |
   | Progress | Hold and wait |
   | Bounded waiting | No preemption |
   | — | Circular wait |

   - Mutual exclusion appears in both lists — a common exam trap.
   - Bounded waiting prevents starvation; progress prevents needless blocking.

   </blockquote>
   </details>
