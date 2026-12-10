<!-- TOC START -->
**Table of Contents** — 6 subtopics · 245 questions

MCQ **practice questions** for **Operating System** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Process Management & Scheduling (67)](#process-management--scheduling-67)
- [Virtual Memory & Paging (59)](#virtual-memory--paging-59)
- [OS Concepts & Multiprogramming (55)](#os-concepts--multiprogramming-55)
- [Deadlock (35)](#deadlock-35)
- [File Systems & Disk Management (21)](#file-systems--disk-management-21)
- [Process Synchronization (8)](#process-synchronization-8)

<!-- TOC END -->

---

## Process Management & Scheduling (67)

1. **Which of the following is a static (as opposed to a dynamic) entity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Task  
   (b) Program  
   (c) Process  
   (d) Thread

   answer: b — Program
   explanation: A program is a static file; a process is its running instance.

2. **If a time quantum used in round-robin preemptive CPU scheduling is allowed to grow too large, the algorithm degenerates to:** *[nipu bhai mcq clouditorg exam]*  
   (a) Shortest-Job-First (SJF)  
   (b) Shortest-Time-Remaining (STR)  
   (c) Job Exclusion (JBE)  
   (d) First-Come-First-Served (FCFS)

   answer: d — First-Come-First-Served (FCFS)
   explanation: With a very large quantum every process finishes in one turn, which is FCFS.

3. **Which CPU scheduling algorithm uses a time quantum?** *[nipu bhai mcq clouditorg exam]*  
   (a) First Come First Served  
   (b) Shortest Job First  
   (c) Priority scheduling  
   (d) Round Robin

   answer: d — Round Robin
   explanation: Round Robin gives each process a fixed time slice in a cyclic order.

4. **A process that has all the resources it needs and is waiting only to be assigned the CPU is in which state?** *[nipu bhai mcq clouditorg exam]*  
   (a) New  
   (b) Waiting  
   (c) Terminated  
   (d) Ready

   answer: d — Ready
   explanation: In the Ready state, the process is waiting to be assigned to a processor. The Waiting state means it is waiting for an event such as I/O.

5. **A running process moves to the Waiting state when it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Requests an I/O operation or waits for an event  
   (b) Is admitted into the system  
   (c) Is selected by the scheduler dispatch  
   (d) Finishes its execution

   answer: a — Requests an I/O operation or waits for an event
   explanation: Running to Waiting happens on an I/O or event wait. Being admitted leads to Ready, scheduler dispatch leads to Running, and exit leads to Terminated.

6. **Information such as process ID, process state, priority and program counter is stored in the:** *[nipu bhai mcq clouditorg exam]*  
   (a) Page table  
   (b) File Allocation Table  
   (c) Process Control Block (PCB)  
   (d) Frame table

   answer: c — Process Control Block (PCB)
   explanation: Each process is represented by a PCB (also called a Task Control Block), which holds all key information about that process.

7. **Which statement is TRUE when comparing threads with processes?** *[nipu bhai mcq clouditorg exam]*  
   (a) Threads take more time to create than processes  
   (b) Threads of the same process share code, data and files  
   (c) Context switching between threads is slower than between processes  
   (d) Threads are heavyweight while processes are lightweight

   answer: b — Threads of the same process share code, data and files
   explanation: Threads are lightweight segments of a process that share its memory, code, data and files. That makes them faster to create, terminate and switch.

8. **In UNIX, a child process that has terminated but whose exit status has not yet been read by its parent is called a(n):** *[nipu bhai mcq clouditorg exam]*  
   (a) Orphan process  
   (b) Daemon process  
   (c) Zombie process  
   (d) Sleeping process

   answer: c — Zombie process
   explanation: A zombie has finished executing but still holds a process-table entry until the parent collects its status. An orphan is a process whose parent ended first.

9. **After the short-term scheduler selects a process, which module actually gives that process control of the CPU?** *[nipu bhai mcq clouditorg exam]*  
   (a) Dispatcher  
   (b) Loader  
   (c) Spooler  
   (d) Linker

   answer: a — Dispatcher
   explanation: The dispatcher performs the context switch and hands CPU control to the process chosen by the short-term scheduler.

10. **Which scheduling criterion is defined as the number of processes completed per unit time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Turnaround time  
   (b) Response time  
   (c) Throughput  
   (d) Waiting time

   answer: c — Throughput
   explanation: Throughput measures how many processes finish per unit of time. Turnaround, response and waiting time are measured per process.

11. **The maximum number of processes that can be in Ready state for a computer system with n CPUs is** *[nipu bhai mcq clouditorg exam]*  
   (a) n  
   (b) n^2  
   (c) 2n  
   (d) Independent of n

   answer: d — Independent of n
   explanation: The number of processes in the Ready state is limited by memory and system resources, not the number of CPUs.

12. **If the time quantum of round-robin scheduling becomes very large, the algorithm degenerates into** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) First-Come-First-Served (FCFS)  
   (b) Priority scheduling  
   (c) Shortest Job First  
   (d) Shortest Time Remaining

   answer: a — First-Come-First-Served (FCFS)  
   explanation: With a huge quantum every process finishes in a single turn, in arrival order.

13. **Four processes arrive at time 0 with CPU bursts 6, 8, 7 and 3. The average waiting time under SJF is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 7  
   (b) 6  
   (c) 9  
   (d) 8

   answer: a — 7  
   explanation: Order 3, 6, 7, 8 gives waiting times 0, 3, 9, 16, whose average is 28/4 = 7.

14. **What is turn around time (rounding to the nearest hundredth) for process 'B'?** *[nipu bhai mcq 557]*  
   (a) 7  
   (b) 11  
   (c) 15  
   (d) None of the above

   answer: b — 11  
   explanation: Turn around time for process 'B' = Completion time – Arrival time = 12.0001 – 1.0001 = 11

15. **What is the average turn around time (rounding to the nearest hundredth)** *[nipu bhai mcq 557]*  
   (a) 9  
   (b) 9.50  
   (c) 10.5  
   (d) None of the above

   answer: a — 9  
   explanation: Average turn around time = Turn Around time of each process/ Number of process = 36/4 = 9

16. **Mutual exclusion problem occurs** *[nipu bhai mcq 561]*  
   (a) Between two disjoint processes that do not interact.  
   (b) Among processes that share resources.  
   (c) Among processes that do not use the same resource.  
   (d) None of the above

   answer: b — Among processes that share resources.  
   explanation: Whenever process shared the common data and resources, there is a chance of violating the consistency among the data. This problem which is related to the global data is known as mutual exclusion.

17. **The main function of shared memory is to** *[nipu bhai mcq 572]*  
   (a) Use primary memory efficiently  
   (b) Do intra process communication  
   (c) Do inter process communication  
   (d) None of these

   answer: c — Do inter process communication  
   explanation: Shared memory is that memory that can be simultaneously accessed by multiple programs with an intent to provide communication among them or to avoid redundant copies. Shared memory is a way of interchanging data between programs.

18. **CPU-bound process spends more time in:** *[nipu bhai mcq 586]*  
   (a) I/O  
   (b) Memory  
   (c) CPU  
   (d) Disk

   answer: c — CPU  
   explanation: A CPU-bound process performs computations and thus requires more CPU time than I/O time.

19. **The bounded buffer problem is also known as ________** *[nipu bhai mcq 589]*  
   (a) Readers–Writers problem  
   (b) Dining–Philosophers problem  
   (c) Producer–Consumer problem  
   (d) None of the mentioned

   answer: c — Producer–Consumer problem  
   explanation: The bounded buffer problem is the producer-consumer problem: a producer fills a fixed-size buffer while a consumer empties it, and both must wait when it is full or empty.

20. **Which of the following system calls does not return control to the calling point, on termination?** *[nipu bhai mcq 590]*  
   (a) fork  
   (b) exec  
   (c) ioctl  
   (d) longjmp

   answer: b — exec  
   explanation: exec replaces the current process image with a new program, so control never comes back to the point of the call. fork, ioctl and longjmp all return.

21. **Concurrent processes are processes that** *[nipu bhai mcq 545], [nipu bhai mcq 590]*  
   (a) Do not overlap in time  
   (b) Overlap in time  
   (c) Are executed by a processor at the same time  
   (d) None of the above

   answer: b — Overlap in time  
   explanation: Concurrent processes are processes that share the CPU and memory. They do overlap in time while execution. At a time CPU entertain only one process but it can switch to other without completing it as a whole.

22. **Context switching involves:** *[nipu bhai mcq 585]*  
   (a) Changing files  
   (b) Kernel to user switch  
   (c) Saving/restoring CPU state  
   (d) Ending processes

   answer: c — Saving/restoring CPU state  
   explanation: Context switching occurs when the CPU switches from one process to another. The current state of the running process is saved, and the state of the new process is restored.

23. **Which causes context switching?** *[nipu bhai mcq 586]*  
   (a) File creation  
   (b) I/O completion  
   (c) CPU burst ends  
   (d) All of the above

   answer: d — All of the above  
   explanation: Context switching can occur after I/O operations or when a CPU burst ends, as the OS may choose to switch processes based on scheduling needs.

24. **I/O-bound process spends more time in:** *[nipu bhai mcq 586]*  
   (a) CPU  
   (b) I/O  
   (c) RAM  
   (d) Cache

   answer: b — I/O  
   explanation: I/O-bound processes frequently wait for I/O operations to complete, meaning they spend more time interacting with devices like disks or network interfaces.

25. **Suppose that a process is in 'BLOCKED' state waiting for some I/O service. When the service is completed, it goes to the** *[nipu bhai mcq 545]*  
   (a) RUNNING state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

   answer: b — READY state  
   explanation: When process in blocked state waiting for some I/O services, whenever the services is completed it goes in the ready queue of the ready state.

26. **The processes that are residing in main memory and are ready and waiting to execute are kept on a list called ________** *[nipu bhai mcq 584]*  
   (a) job queue  
   (b) ready queue  
   (c) execution queue  
   (d) process queue

   answer: b — ready queue  
   explanation: Processes in main memory that are ready and waiting for the CPU are held on the ready queue. The job queue holds all processes in the system.

27. **Ready queue contains:** *[nipu bhai mcq 585]*  
   (a) Blocked processes  
   (b) Terminated processes  
   (c) I/O-bound processes  
   (d) Ready-to-run processes

   answer: d — Ready-to-run processes  
   explanation: The ready queue contains processes that are prepared to run, but the CPU is currently busy with other tasks.

28. **Bounded capacity and Unbounded capacity queues are referred to as ________** *[nipu bhai mcq 590]*  
   (a) Programmed buffering  
   (b) Automatic buffering  
   (c) User defined buffering  
   (d) No buffering

   answer: b — Automatic buffering  
   explanation: Bounded capacity and Unbounded capacity queues are referred to as Automatic buffering. Buffer capacity of the Bounded capacity queue is finite length and buffer capacity of the Unbounded queue is infinite.

29. **If a system contains n processors and n processes then what will be maximum and minimum processes in running state respectively.** *[nipu bhai mcq 554]*  
   (a) n, n  
   (b) n, 0  
   (c) n², 0  
   (d) n², n²

   answer: b — n, 0  
   explanation: When system contains 'n' processor and 'n' processes, then maximum number of processes in running state can be 'n' with each processor containing maximum of one process in the running state. The minimum number is zero with no processor having a process in running state.

30. **PCB stands for:** *[nipu bhai mcq 584]*  
   (a) Process Control Block  
   (b) Program Control Block  
   (c) Process Communication Block  
   (d) Printed Circuit Board

   answer: a — Process Control Block  
   explanation: The Process Control Block (PCB) is a data structure that stores information about a process, including its state, program counter, CPU registers, and memory management information.

31. **A process is:** *[nipu bhai mcq 584]*  
   (a) An instance of a program in execution  
   (b) A set of instructions stored on disk  
   (c) The same as a thread  
   (d) A type of computer virus

   answer: a — An instance of a program in execution  
   explanation: A process is a program that is currently being executed by the CPU. It includes: Program code (instructions) Current activity (program counter, registers) Memory space (stack, heap, data segment) Not to be confused with a program on disk, which is just a set of instructions waiting to be executed. Thread: A smaller unit of execution within a process, not the same as a process. Virus: Malicious software, unrelated to the definition of a process.

32. **Match List-I with List-II select the correct answer using the codes given below the lists:** *[nipu bhai mcq 578]*  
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
   explanation: SCAN is a disk scheduling algorithm: - Batch processing can be successfully done by FIFO without starvation. - Round Robin works on time sharing mechanism. - Interrupt processing (means interrupted process to be handled, last in first out). (LIFO)

33. **Processes can communicate with each other using ____ and ____.** *[nipu bhai mcq 580]*  
   (a) Shared Memory and Message Passing  
   (b) Shared Memory and Data controller  
   (c) DMA and DMA controller  
   (d) Devices drivers and other peripherals

   answer: a — Shared Memory and Message Passing  
   explanation: Shared Memory and Message passing are the two methods in which processes communicate with each other.

34. **In preemptive scheduling:** *[nipu bhai mcq 585]*  
   (a) CPU is never taken  
   (b) Jobs run till completion  
   (c) CPU can be taken any time  
   (d) None

   answer: c — CPU can be taken any time  
   explanation: Preemptive scheduling allows the operating system to interrupt and switch processes even if the currently running process hasn't completed, thus ensuring more equitable CPU time distribution.

35. **Thread is:** *[nipu bhai mcq 585]*  
   (a) Process  
   (b) Lightweight process  
   (c) File pointer  
   (d) Interrupt

   answer: b — Lightweight process  
   explanation: A thread is a lightweight unit of execution within a process. Multiple threads within a process share memory and resources.

36. **Consider three CPU-intensive processes which required 10, 20 and 30 time units and arrives at times 0, 2 and 6 respectively. How many context switches are needed if the operating system implements a shortest remaining time first scheduling algorithm? Do not count the context switch at time 0 and at the end.** *[nipu bhai mcq 558]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: Process will be executed as: P1 = 0 – 10 P2 = 10 - 30 P3 = 30 - 60 Context Switching is switching CPU from one process to another. So, 1 context switch is required to switch from P1 to P2. 2nd context switch is required to switch from P2 to P3. So, total number of context switch required are = 2

37. **What is a medium-term scheduler?** *[nipu bhai mcq 589]*  
   (a) It selects which process has to be brought into the ready queue  
   (b) It selects which process has to be executed next and allocates CPU  
   (c) It selects which process to remove from memory by swapping  
   (d) None of the mentioned

   answer: c — It selects which process to remove from memory by swapping  
   explanation: A medium-term scheduler selects which process to remove from memory by swapping. The medium-term scheduler swapped out the process and later swapped in. Swapping helps to free up memory.

38. **In a time-sharing operating system, when the time slot given to a process is completed, the process goes from the RUNNING state to the** *[nipu bhai mcq 545]*  
   (a) BLOCKED state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

   answer: b — READY state  
   explanation: i) In time-sharing OS, each process gets a time slice (quantum). ii) When that time slot is over, the process is not finished, but the CPU is taken away. iii) The process goes back to the READY state, waiting for its next turn on the CPU. If the process requested I/O would it go to the BLOCKED state, if it completed execution would it go to TERMINATED.

39. **Starvation occurs when:** *[nipu bhai mcq 585]*  
   (a) Process runs forever  
   (b) No CPU is assigned  
   (c) Process waits indefinitely  
   (d) CPU is overloaded

   answer: c — Process waits indefinitely  
   explanation: Starvation occurs when a process is perpetually denied resources or CPU time because other processes keep preempting it, typically due to a poor scheduling algorithm.

40. **Which of the following best defines the term 'process' in the context of an operating system?** *[nipu bhai mcq 588]*  
   (a) A program in execution  
   (b) A program in memory  
   (c) A request for system resources  
   (d) An instance of the OS kernel

   answer: a — A program in execution  
   explanation: A process is a program in execution, including its current state, resources, and data. It is more than just a program in memory because it actively executes and interacts with the OS.

41. **Round robin scheduling falls under the category of ___** *[nipu bhai mcq 552]*  
   (a) Non-preemptive scheduling  
   (b) Preemptive scheduling  
   (c) All of the mentioned  
   (d) None of the mentioned

   answer: b — Preemptive scheduling  
   explanation: Round Robin is preemptive: when the time quantum expires the running process is pushed back to the ready queue whether or not it has finished.

42. **Consider the 3 processes, P1, P2 and P3 shown in the table.** *[nipu bhai mcq 552]*  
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
   explanation: FCFS (First-Come, First-Served) Timeline: P1 (0–5) → P2 (5–12) → P3 (12–16) Completion order: P1, P2, P3 RR with quantum = 2 (RR2) Slices: P1: 0–2 (rem 3), P2: 2–4 (rem 5), P1: 4–6 (rem 1), P3: 6–8 (rem 2), P2: 8–10 (rem 3), P1: 10–11 (finishes), P3: 11–13 (finishes), P2: 13–15 (rem 1), 15–16 (finishes) Completion order: P1, P3, P2

43. **What is PCB (Process control block)?** *[nipu bhai mcq 554]*  
   (a) A PCB just contains the information of terminated processes  
   (b) A PCB just contains information about new processes  
   (c) A PCB contains the information of processes that are in waiting for the state  
   (d) A PCB contains information about the process, i.e. registers

   answer: d — A PCB contains information about the process, i.e. registers  
   explanation: A PCB contains information about the process, i.e. registers

44. **Process Control Block (PCB) of all running process reside in which of the following?** *[nipu bhai mcq 554]*  
   (a) RAM  
   (b) Hard disk  
   (c) Cache  
   (d) None of these

   answer: a — RAM  
   explanation: PCB, containing all important information about the process always reside in RAM or main memory

45. **Starvation can be avoided by which of the following statements:** *[nipu bhai mcq 555]*  
   1. By using shortest job first resource allocation policy.
   2. By using first-come, first serve resource allocation policy.

   (a) 1 only  
   (b) 2 only  
   (c) 1 and 2 only  
   (d) None of the above

   answer: b — 2 only  
   explanation: Starvation can be avoided either by using round- robin policy or FCFS policy, By using SJF starvation is not avoided. Because there may be case that shortest jobs keeps on coming and causing starvation for a large job.

46. **Suppose a system contains n processes and system uses the round robin algorithm for CPU scheduling then which data structure is best suited ready queue of the processes.** *[nipu bhai mcq 555]*  
   (a) Stack  
   (b) Queue  
   (c) Circular queue  
   (d) Tree

   answer: c — Circular queue  
   explanation: In round robin policy each process has allotted fix time quantum, after its time quantum is over it goes to tail of the ready queue if not completed. Hence it act as a circular queue implementation.

47. **If a system contains CPU bound processes then which of the following scheduling algorithm produces maximum efficiency of the CPU.** *[nipu bhai mcq 555]*  
   (a) FIFO  
   (b) Round robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  
   explanation: Throughput is directly proportional to number of processes completed in a given amount of time. Since, SJF will schedule are short jobs first, means more number of jobs will be completed in the given time, will give the maximum throughput.

48. **The time interval between the time of submission of a process to the time of completion of at process is known as which of the following?** *[nipu bhai mcq 555]*  
   (a) Waiting time  
   (b) Response time  
   (c) Turn around time  
   (d) None of these

   answer: c — Turn around time  
   explanation: Turnaround time is the time interval between the first submission of process to the completion of process.

49. **The jobs are assumed to have arrived at time 0 and in the order p, q, r, s, t. Calculate the departure time for job p if scheduling is round- robin with time slice of 1.** *[nipu bhai mcq 556]*  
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
   explanation: Round Robin Policy: Gantt Chart ![RR Gantt chart](images/os-p556-q49-rr-gantt-chart.jpg)

50. **Below process arrive in the order P1, P2, P3 and are served in FCFS order. The average turn around and average waiting time is______ time is______** *[nipu bhai mcq 556]*  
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
   explanation: ![FCFS Gantt chart](images/os-p556-q50-fcfs-gantt-chart.jpg) | Process | CPU Burst Time (C.B.T) | Arrival Time (A.T) | Completion Time (C.T) | T.A.T = C.T – A.T | Waiting Time = T.A.T – C.B.T | |---|---|---|---|---|---| | P1 | 5 | 0 | 5 | 5-0=5 | 5-5=0 | | P2 | 3 | 1 | 8 | 8-1=7 | 7-3=4 | | P3 | 4 | 2 | 12 | 12-2=10 | 10-4=6 | | P4 | 1 | 3 | 13 | 13-3=10 | 10-1=9 | ∴ Average waiting time = (0+4+6+9)/4 = 19/4 = 4.75ms ∴ Average turnaround time = (5+7+10+10)/4 = 32/4 = 8ms

51. **Consider the following performance table for FCFS scheduling For this batch of processes, the throughout with be------** *[nipu bhai mcq 557]*  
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
   explanation: The following shows the details of four processes under preemptive priority scheduling algorithm. A large priority number indicates higher priority. | Process | Arrival time | Burst time | Priority | |---|---|---|---| | A | 0.0000 | 4 | 3 | | B | 1.0001 | 3 | 4 | | C | 2.0001 | 3 | 6 | | D | 3.0001 | 5 | 5 | The first job arrives at time 3 and the last job completes at time 29 Throughput = Number of completed jobs / Total time = 5/(29 – 3) = 5/26 = 0.192

52. **Consider we have four processes P1, P2, P3 and P4 and consider the following table. Consider the a < b < c < d where a, b, c and d is the execution time of P1, P2, P3 and P4 respectively** *[nipu bhai mcq 557]*  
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
   explanation: Given execution time (a < b < c < d) arrive at zero time and then by SJF scheduling ![SJF Gantt chart](images/os-p558-q54-sjf-gantt-chart.jpg) Turn around time (a – 0) + (a + b – 0) + (a + b + c – 0) + (a + b + c + d – 0) / 4 = (4a + 3b + 2c + d) / 4

53. **Which of the following Statement is TRUE for Shortest-Job-First Scheduling** *[nipu bhai mcq 558]*  
   1. The SJF algorithm is a special case of the general priority-scheduling algorithm
   2. It can be implemented at the level of short-term CPU scheduling
   3. A non-preemptive SJF algorithm will allow the currently running process to finish its CPU burst
   4. A preemptive SJF algorithm will preempt the currently executing process

   (a) 1, 2, 4  
   (b) 1, 2, 3  
   (c) 1, 3, 4  
   (d) 1, 2, 3, 4

   answer: d — 1, 2, 3, 4  
   explanation: All four statements hold: SJF is the special case of priority scheduling where the priority is the inverse of the burst length, it is used for short-term CPU scheduling, its non-preemptive form lets the running process finish its burst, and its preemptive form is Shortest Remaining Time First.

54. **Match List-I and List-II and select correct answer using codes given below:** *[nipu bhai mcq 558]*  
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


   answer: d  
   explanation: - Fork system call is used to create child processes - Context switch is done by dispatcher - Long term scheduler controls degree of multi-programming - Message passing is a method of IPC for co-operating processes to communicate

55. **A thread** *[nipu bhai mcq 560]*  
   (a) is a light weight process where the context switching is low  
   (b) is light weight process where the context a switching is high  
   (c) is used to speed up paging  
   (d) None of the above

   answer: b — is light weight process where the context a switching is high  
   explanation: A thread is a lightweight process: threads of the same process share code, data and open files, so switching between them saves far less and costs far less than a full process context switch.

56. **Which scheduling algorithm may lead to starvation?** *[nipu bhai mcq 584]*  
   (a) FCFS  
   (b) SJF  
   (c) Round Robin  
   (d) Multilevel Queue

   answer: b — SJF  
   explanation: The Shortest Job First (SJF) algorithm can cause starvation because shorter processes may continually arrive and execute before longer ones, preventing the longer ones from getting CPU time.

57. **The primary difference between a process and a thread is:** *[nipu bhai mcq 584]*  
   (a) A thread is a part of a process  
   (b) A process is less resource-intensive  
   (c) Threads do not share resources  
   (d) All of the above

   answer: a — A thread is a part of a process  
   explanation: - ✓ Process: An independent program in execution with its own memory space and resources. - ✓ Thread: The smallest unit of execution within a process. - ✓ Shares the process's memory and resources (unlike option c, which is incorrect). - ✓ Multiple threads in a process allow concurrent execution without creating separate processes.

58. **Best for time-sharing systems:** *[nipu bhai mcq 585]*  
   (a) FCFS  
   (b) SJF  
   (c) Round Robin  
   (d) Priority

   answer: c — Round Robin  
   explanation: Round Robin is the most suitable for time-sharing systems because it allocates each process a fixed time slice (quantum), ensuring that all processes are treated fairly in a time-sharing environment.

59. **Not a CPU scheduling algorithm:** *[nipu bhai mcq 585]*  
   (a) FCFS  
   (b) SJF  
   (c) LIFO  
   (d) Round Robin

   answer: c — LIFO  
   explanation: LIFO (Last In First Out) is not a CPU scheduling algorithm. It is generally used in data structures like stacks but not for managing CPU tasks.

60. **Starvation-free algorithm:** *[nipu bhai mcq 585]*  
   (a) SJF  
   (b) FCFS  
   (c) Priority  
   (d) Multilevel

   answer: b — FCFS  
   explanation: First-Come, First-Served (FCFS) guarantees that no process will starve, as processes are executed in the order they arrive.

61. **Dispatcher is responsible for:** *[nipu bhai mcq 585]*  
   (a) CPU allocation  
   (b) Disk scheduling  
   (c) Memory allocation  
   (d) Process creation

   answer: a — CPU allocation  
   explanation: The dispatcher is responsible for switching processes in and out of the CPU, thus allocating CPU time.

62. **Which of the following is a major disadvantage of the round-robin scheduling algorithm?** *[nipu bhai mcq 587]*  
   (a) Process starvation  
   (b) High CPU utilization  
   (c) High turnaround time for processes  
   (d) None of the above

   answer: c — High turnaround time for processes  
   explanation: Round Robin can cause high turnaround times if time slices (quanta) are too long or if many processes are waiting in the queue, as each process gets a fixed time.

63. **Which of the following scheduling algorithms is used in real-time systems?** *[nipu bhai mcq 588]*  
   (a) Round Robin  
   (b) Priority Scheduling  
   (c) FCFS  
   (d) SJF

   answer: b — Priority Scheduling  
   explanation: Priority Scheduling is often used in real-time systems, where processes are assigned priorities, and the process with the highest priority is executed first.

64. **Which of the following is a feature of the "multilevel queue scheduling" algorithm?** *[nipu bhai mcq 588]*  
   (a) All processes are given equal priority  
   (b) Processes are divided into multiple queues based on priority  
   (c) Every process is executed in a round-robin fashion  
   (d) Processes are scheduled based on their CPU burst time

   answer: b — Processes are divided into multiple queues based on priority  
   explanation: In a multilevel queue scheduling algorithm, processes are classified into multiple queues based on their priority or type, with each queue having its own scheduling algorithm.

65. **Which is NOT a valid process state?** *[nipu bhai mcq 590]*  
   (a) New  
   (b) Ready  
   (c) Suspended  
   (d) Compiling

   answer: d — Compiling  
   explanation: The common process states in an operating system include "New", "Ready", "Running", "Waiting", and "Terminated" (Exit). "Compiling" refers to an activity, not a state.

66. **Consider four processes P1, P2, P3, and P4 arriving at time t = 0 in the order P1, P2, P3, P4 . Their CPU burst times are given as follows:** *[nipu bhai mcq 763]*  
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

   answer: c — 7.00ms  
   explanation: i. Execution Timeline (Gantt Chart): P1 executes from 0 to 6 P2 executes from 6 to 8 P3 executes from 8 to 16 P4 executes from 16 to 19 ii. Waiting Time Calculation: Waiting Time (Wi) = Start Time - Arrival Time W(P1) = 0 - 0 = 0 ms W(P2) = 6 - 0 = 6 ms W(P3) = 8 - 0 = 8 ms W(P4) = 16 - 0 = 16 ms iii. Average Waiting Time: Average Waiting Time = 0 + 6 + 8 + 16/4 =7.5 ms

67. **Which system call creates the new process in Linux?** *[nipu bhai mcq 580]*  
   (a) Create  
   (b) Fork  
   (c) Exec  
   (d) Vfork

   answer: b — Fork  
   explanation: In Linux, the Fork system call creates a new process.

## Virtual Memory & Paging (59)

1. **Thrashing in an operating system refers to:** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) CPU overheating  
   (b) Excessive paging that degrades performance  
   (c) A deadlock between processes  
   (d) A virus attack

   answer: b — Excessive paging that degrades performance
   explanation: The system spends more time swapping pages than executing processes.

2. **Which memory management technique divides memory into fixed-size blocks?** *[nipu bhai mcq clouditorg exam]*  
   (a) Segmentation  
   (b) Paging  
   (c) Overlaying  
   (d) Swapping only

   answer: b — Paging
   explanation: Paging divides logical memory into pages and physical memory into frames of equal size.

3. **The address generated by the CPU, which is mapped to a physical address at run time, is also known as a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Absolute address  
   (b) Virtual address  
   (c) Frame address  
   (d) Symbolic address

   answer: b — Virtual address
   explanation: The CPU generates logical addresses, which are also called virtual addresses. The loader and MMU map them to physical addresses.

4. **Which hardware unit translates virtual addresses into physical addresses while a program is running?** *[nipu bhai mcq clouditorg exam]*  
   (a) Memory Management Unit (MMU)  
   (b) Arithmetic Logic Unit (ALU)  
   (c) DMA controller  
   (d) Program counter

   answer: a — Memory Management Unit (MMU)
   explanation: The MMU performs the run-time mapping from virtual (logical) addresses to physical addresses.

5. **In paging, physical memory is divided into fixed-size blocks called ______, and logical memory is divided into blocks of the same size called ______.** *[nipu bhai mcq clouditorg exam]*  
   (a) pages, frames  
   (b) segments, pages  
   (c) sectors, tracks  
   (d) frames, pages

   answer: d — frames, pages
   explanation: Physical memory is split into frames and logical memory into equal-sized pages. Pages are loaded into any available frames.

6. **In demand paging, the lazy swapper brings a page into memory:** *[nipu bhai mcq clouditorg exam]*  
   (a) Only when that page is actually needed  
   (b) All pages of the process at once, before execution  
   (c) Only pages that were modified  
   (d) In random order at fixed intervals

   answer: a — Only when that page is actually needed
   explanation: A lazy swapper never swaps a page into memory unless that page will be needed, instead of loading the whole process.

7. **Which page replacement algorithm replaces the page that has not been used for the longest period of time?** *[nipu bhai mcq clouditorg exam]*  
   (a) FIFO  
   (b) LRU  
   (c) Optimal  
   (d) MFU

   answer: b — LRU
   explanation: Least Recently Used (LRU) evicts the page whose last use is furthest in the past. Optimal looks at future use, and FIFO evicts the oldest loaded page.

8. **Why is the Optimal page replacement algorithm considered the best?** *[nipu bhai mcq clouditorg exam]*  
   (a) It is easiest to implement  
   (b) It uses past information  
   (c) It replaces the page that will not be used for the longest time in future  
   (d) It uses queue

   answer: c — It replaces the page that will not be used for the longest time in future
   explanation: It minimizes page faults by replacing the farthest-future-use page.

9. **Which is a disadvantage of FIFO page replacement?** *[nipu bhai mcq clouditorg exam]*  
   (a) Uses future knowledge  
   (b) Suffers from Belady's Anomaly  
   (c) Always gives optimal result  
   (d) Requires stack implementation

   answer: b — Suffers from Belady's Anomaly
   explanation: FIFO can show Belady's anomaly where more frames can increase faults.

10. **Paging divides memory into** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Variable-size blocks  
   (b) Fixed-size blocks  
   (c) Files  
   (d) Only two parts

   answer: b — Fixed-size blocks  
   explanation: Logical memory is divided into pages and physical memory into frames of equal size.

11. **The reference string 7,0,1,2,0,3,0,4,2,3,0,3,2 is processed with 3 frames using LRU. The number of page faults is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 9  
   (b) 12  
   (c) 8  
   (d) 10

   answer: a — 9  
   explanation: Simulating LRU gives 9 page faults.

12. **TLB access 10 ns, memory access 80 ns, TLB hit ratio 90%. The effective memory access time is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 98 ns  
   (b) 81 ns  
   (c) 170 ns  
   (d) 90 ns

   answer: a — 98 ns  
   explanation: 0.9 x (10 + 80) + 0.1 x (10 + 80 + 80) = 81 + 17 = 98 ns.

13. **32-bit virtual addresses, 8 KB pages, 4-byte page table entries, single-level page table. The page table size is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 4 MB  
   (b) 2 MB  
   (c) 512 KB  
   (d) 1 MB

   answer: b — 2 MB  
   explanation: 2^32 / 2^13 = 2^19 entries x 4 bytes = 2 MB.

14. **The first-fit. best-fit and the worst-fit algorithm can be used for** *[nipu bhai mcq 571]*  
   (a) Contiguous allocation of memory  
   (b) Linked allocation of memory  
   (c) Indexed allocation of memory  
   (d) All of the above

   answer: a — Contiguous allocation of memory  
   explanation: First fit, best fit and worst fit are hole-searching strategies, so they belong to contiguous allocation, where a process needs one unbroken block of memory. Linked and indexed allocation scatter the blocks and need no hole search.

15. **____ Address is an actual location in main memory whereas ____ address is a reference to a memory location.** *[nipu bhai mcq 554]*  
   (a) Absolute address and physical address  
   (b) Physical address and virtual address  
   (c) Virtual address and logical address  
   (d) None

   answer: b — Physical address and virtual address  
   explanation: Physical address is an actual location in main memory whereas virtual address is a reference to a memory location. Virtual address is also known as a logical address.

16. **Which of the following binding methods generated identical logical and physical addresses?** *[nipu bhai mcq 574]*  
   1. Compile time
   2. Load time
   3. Execution time

   (a) 1 and 2 only  
   (b) 1 and 3 only  
   (c) 2 and 3 only  
   (d) 3 only

   answer: a — 1 and 2 only  
   explanation: Execution time binding may result in different logical and physical addressing. But compile time as well as load-time binding both will generate identical logical and physical addresses

17. **A system contains 16 MB of primary memory and fixed partitions, all of the size 65536 bytes What is the minimum number of bits needed in an entry in the process table to record all of the partitions.** *[nipu bhai mcq 574]*  
   (a) 8 bits  
   (b) 16 bits  
   (c) 32 bits  
   (d) 64 bits

   answer: a — 8 bits  
   explanation: Primary memory size = 16 MB = 2^24 Bytes Partition size = 65536 Bytes = 2^16 Bytes No of partitions = 2^24 Bytes / 2^16 Bytes = 2^8 Hence number of bits needed in an entry in the process table to depict a partitions 8 bits.

18. **Consider an address of 16 bit, with 4 bit as segment number, then maximum possible segment size is** *[nipu bhai mcq 575]*  
   (a) 16  
   (b) 65536  
   (c) 4096  
   (d) 12

   answer: c — 4096  
   explanation: Since four bits are used as segment number out of 16 bits, a maximum of 12 bits can participate in the segment size, which is equal to 2^12 = 4096.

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
   explanation: Here segment number is occupying 5 bits out of total of 23 bits, the remaining bits = 23 – 5 = -18 bits. The size of largest segment is hence = 2^18 words which equal to 256K words

20. **LRU stands for:** *[nipu bhai mcq 587]*  
   (a) Least Recently Used  
   (b) Least Repeated Use  
   (c) Last Reused  
   (d) Least Referenced Unit

   answer: a — Least Recently Used  
   explanation: LRU (Least Recently Used) replaces the page that has not been used for the longest period of time.

21. **A FIFO replacement algorithm associates with each page the** *[nipu bhai mcq 570]*  
   (a) time it was brought into memory  
   (b) size of the page in memory  
   (c) page after and before it  
   (d) all of the mentioned

   answer: a — time it was brought into memory  
   explanation: FIFO records, for each page, the time it was brought into memory, and evicts the one that has been resident longest.

22. **If there are 32 segments, each of size 1 K bytes, then the logical address should have** *[nipu bhai mcq 572]*  
   (a) 13 bits  
   (b) 14 bits  
   (c) 15 bits  
   (d) 16 bits

   answer: c — 15 bits  
   explanation: To specify a particular segment, 5 bits are required (since 2^5 = 32). Having selected a segment, to select a particular byte one needs 10 bits (since 2^10 1K byte). So, totally 5 + 10 = 15 bits are needed.

23. **Consider a system with 80% hit ratio, 50 ns time search the associative registers, 750 ns to access memory. Find the effective access time.** *[nipu bhai mcq 575]*  
   (a) 640 ns  
   (b) 950 ns  
   (c) 310 ns  
   (d) 800 ns

   answer: b — 950 ns  
   explanation: Hit ratio, h = 80% = 0.8 Ta = 50 ns, Tm = 750 ms Effective access time = (Ta + Tm) × h + (1 – h) (Ta + 2 Tm) = 0.8 × (50 + 750) + 0.2 × (50 + 1500) = 0.8 × 800 + 0.2 × 1550 = 640 + 310 = 950 ns

24. **In pages memory, the page hit ratio is unity. The time required to access a page in primary memory is 20 ns, then the average time required to access page is** *[nipu bhai mcq 577]*  
   (a) 14 ns  
   (b) 20 ns  
   (c) 6 ns  
   (d) 10 ns

   answer: b — 20 ns  
   explanation: Page hit ratio = 1 Ma = 20 ns Since page hit ratio = 1 Memory access time for one page = 20 ns.

25. **The minimum number of page frames that must be allocated to a running process in a virtual memory environment is determined by ____________** *[nipu bhai mcq 586]*  
   (a) the instruction set architecture  
   (b) page size  
   (c) physical memory size  
   (d) number of processes in memory

   answer: a — the instruction set architecture  
   explanation: The minimum number of frames a process needs is set by the instruction set architecture: a single instruction must be able to complete, so every page it and its operands can touch has to be resident at once.

26. **Example 1: Determine the page faults when FIFO is applied to the following string with 3 frames 2, 4, 3, 1, 5, 3, 2, 5, 3, 1, 4, 2** *[nipu bhai mcq 569]*  
   ![FIFO page fault table](images/os-p569-q85-fifo-page-fault-table.jpg)

   (a) 10  
   (b) 12  
   (c) 9  
   (d) 7

   answer: a — 10  
   explanation: So, 10 page faults.

27. **Virtual memory is** *[nipu bhai mcq 570]*  
   (a) An extremely large main memory  
   (b) An extremely large secondary memory  
   (c) An illusion of an extremely large memory  
   (d) A type of memory used in super computers

   answer: c — An illusion of an extremely large memory  
   explanation: Virtual memory does not exists physically in the memory system, it just gives an illusion of an extremely large memory.

28. **Page fault occurs when** *[nipu bhai mcq 570], [nipu bhai mcq 585]*  
   (a) The page is corrupted by application software  
   (b) The page is in main memory  
   (c) The page is not in main memory  
   (d) The tries to divide a number by 0

   answer: c — The page is not in main memory  
   explanation: Page fault occurs when required page that is to be needed is not found in the main memory. When the page is found in the main memory it is called page hit, otherwise miss.

29. **Which of the following page replacement algorithms suffers from Belady's Anomaly?** *[nipu bhai mcq 570], [nipu bhai mcq 571]*  
   (a) Optimal replacement  
   (b) LRU  
   (c) FIFO  
   (d) Both optimal replacement and FIFO

   answer: c — FIFO  
   explanation: FIFO suffers Belady's Anomaly: giving it more frames can raise the number of page faults. LRU and optimal replacement are stack algorithms and never behave that way.

30. **The page replacement policy that sometimes leads to more page faults when the size of the memory is increased is** *[nipu bhai mcq 571]*  
   (a) FIFO  
   (b) LRU  
   (c) No such policy exists  
   (d) None of the above

   answer: a — FIFO  
   explanation: It is due to Belady's Anomaly in which more frames may sometimes lead to more page fault.

31. **Overlay is** *[nipu bhai mcq 571]*  
   (a) A part of an operating system  
   (b) A specific memory location  
   (c) A single contiguous memory that was used in the olden days for running large programsby swapping  
   (d) Overloading the system with many user fie

   answer: c — A single contiguous memory that was used in the olden days for running large programsby swapping  
   explanation: Overlay means "the process of transfers a block of program code or other data into internal memory, replacing what is already stored". Overlaying is a programming method that allows programs to be large than the computer's main memory.

32. **Fragmentation is** *[nipu bhai mcq 571]*  
   (a) Dividing the secondary memory into equalsized fragments  
   (b) Dividing the main memory into equal-sizefragments  
   (c) Fragments of memory words used in a page  
   (d) Fragments of memory words unused in a page

   answer: b — Dividing the main memory into equal-sizefragments  
   explanation: Fragmentation is basically dividing main memory into fragments [smaller size parts] usually of the same size. It is of two types: (i) External fragmentation (ii) Internal fragmentation.

33. **In partitioned memory allocation scheme, the** *[nipu bhai mcq 572]*  
   (a) Best fit algorithm is always better than the first fit algorithm.  
   (b) First fit algorithm is always better than the best fit algorithm.  
   (c) Superiority of the first fit and best-fit algorithms depend on the sequence of memory requests.  
   (d) None of these

   answer: c — Superiority of the first fit and best-fit algorithms depend on the sequence of memory requests.  
   explanation: Superiority of the first fit and best-fit algorithms depend on the sequence of memory requests and not on the algorithm itself.

34. **In a paged segmented scheme of memory management, the segment table itself must have a page table because** *[nipu bhai mcq 572]*  
   (a) The segment table is often too large to fit inone page  
   (b) Each segment is spread over a number of pages  
   (c) Segment tables point to page tables and notto the physical location of the segment  
   (d) The processor's description base register points to a page table

   answer: b — Each segment is spread over a number of pages  
   explanation: Each segment is often spread over a number of pages. Therefore, the segment table itself must have a page table.

35. **Locality of reference implies that the page reference being made by a process** *[nipu bhai mcq 573]*  
   (a) Will always be to the page used in the previous page reference.  
   (b) Is likely to be one of the pages used in the last few page references.  
   (c) Will always be one of the pages existing in memory.  
   (d) Will always leads to a page fault.

   answer: b — Is likely to be one of the pages used in the last few page references.  
   explanation: Locality of reference is based on the fact that page that is referenced is likely to be referra again in the near future.

36. **Dirty bit for a page in a page table** *[nipu bhai mcq 573]*  
   (a) Helps avoid unnecessary writes on a pagingdevice  
   (b) Helps maintain LRU information  
   (c) Allows only read on a page  
   (d) None of these

   answer: a — Helps avoid unnecessary writes on a pagingdevice  
   explanation: Dirty bit for a page in a page table helps inging the information about the page that it has been modified or not, hence avoids unnecessary on paging device.

37. **Suppose that a certain computer will paged virtual memory has 4 KB pages, a 32-bit byte- addressable virtual address space and, 30 bit byte-addressable physical address space. The system manages an inverted page table. Where each entry includes the page number plus 12 overhead bits. How big is the basic inverted page table including page number and overhead bits?** *[nipu bhai mcq 573]*  
   (a) 2^10 B  
   (b) 2^20 B  
   (c) 2^30 B  
   (d) 2^32 B

   answer: b — 2^20 B  
   explanation: Virtual address space 2^32 Bytes Physical address spaces = 2^30 Bytes Page size = 4 KB = 2^12 Bytes No. of frames in physical memory = 2^30 / 2^12 = 2^18 No. of Bits in each page table entry Page table size = No. of frames × (20 + 12) bits = 2^18 × 32 bits = 2^18 × 32/8 bytes = 2^18 × 2^2 bytes = 2^20 Bytes

38. **Which of the following statements is true?** *[nipu bhai mcq 574]*  
   (a) Segmentation is faster then paging  
   (b) Paging is faster then segmentation.  
   (c) Paging and segmentation both having equal speed  
   (d) None of these

   answer: b — Paging is faster then segmentation.  
   explanation: Segmentation is associated with virtual memory and paging is associated with physical memory. Hence paging is faster than segmentation.

39. **Consider a paging system with 16 MB of physical memory, 256 pages of logical address space and a page size of 1 KB.** *[nipu bhai mcq 574]*  
   How many bits are in logical address space

   (a) 8 bits  
   (b) 12 bits  
   (c) 18 bits  
   (d) 16 bits

   answer: c — 18 bits  
   explanation: Physical memory size = 16 MB = 2^24 Bytes Page size = 1 KB = 2^10 Bytes Virtual address space= 256 Pages = 256 × 1 KB = 2^18 Bytes Number of bits to identify each address in logical address space of 2^18 Bytes = 18 bits.

40. **A page frame needed how many memory space?** *[nipu bhai mcq 575]*  
   (a) 1 KB  
   (b) 2 KB  
   (c) 16 KB  
   (d) 3 KB

   answer: a — 1 KB  
   explanation: No. of bits to identify each frame in physical memory are equal to the no. of bits to identify each page in logical memory, because page size is equal to frame size.

41. **In a simple paging system with 2^24 bytes of physical memory, 256 pages of logical address space, and a page size of 2^10 bytes, how many bits are in logical address.** *[nipu bhai mcq 575]*  
   (a) 4  
   (b) 14  
   (c) 10  
   (d) 18

   answer: d — 18  
   explanation: Physical memory size = 2^24 bytes Page size = 2^10 bytes Logical address space = 256 pages = 256 × 2^10 = 2^18 No. of bits required = 18 bits

42. **Assume a machine with 64 MB physical memory and 32 bits virtual address space. If the page size is 4 KB, what is the approximate size of the page table?** *[nipu bhai mcq 575]*  
   (a) 16 MB  
   (b) 1 MB  
   (c) 24 MB  
   (d) 2 MB

   answer: d — 2 MB  
   explanation: Physical memory size = 2^26 bytes Virtual memory size = 2^32 bytes Page size = 2^12 bytes Number of pages in virtual memer = 2^32 / 2^12 = 2^20 pages Number of pages in main memory = 2^26 / 2^12 = 2^14 frame Page table size = No of page in virtual memory × Number of bits used to identifie frame = 2^20 × 14 bit = 2^20 × 14/8 bytes = 2MB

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
   explanation: The physical address for the logical address 3. 222 represents that 222th location byte of segment 3. = 222 + base address of segment 3 = 222 + 498 = 720

44. **Consider virtual address space of 32 bits and page size is of 4 KB. Consider RAM of 128 KB. Then what will be ratio of page table and inverted page table size if each entry in both is of 4 B?** *[nipu bhai mcq 576]*  
   (a) 2^15:1  
   (b) 2^20:1  
   (c) 2^10:1  
   (d) None of these

   answer: a — 2^15:1  
   explanation: Page table size = Number of pages in logical Address space x each entry size = 2^26/2^12 × 4 = 2^20 × 4 Inverted page table size = Number of frames in main memory x each entry size = 2^17/2^12 × 4 = 2^5 × 4 Ratio = (2^20 × 4)/(2^5 × 4) = 2^15 : 1

45. **On s system using paging and segmentation, the virtual address space consists of up to 8 segments where each segment can be upto 2^29 bytes long. The hard ware pages each segment into 256 bytes pages. How many bits in the virtual address specify the page number?** *[nipu bhai mcq 576]*  
   (a) 32  
   (b) 3  
   (c) 8  
   (d) 21

   answer: d — 21  
   explanation: Bits in virtual address = 2^29 bytes / 256 bytes = 2^29 / 2^8 = 2^21 ⇒ 21 bits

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
   explanation: Next fit resumes the search from where it stopped last time (3), the buddy system splits memory into small fixed-size blocks and hands out as many as the segment needs (1), best fit is faster when holes are kept sorted by size (4), and first fit is faster when they are sorted by address (2). So A-3, B-1, C-4, D-2.

47. **Thrashing** *[nipu bhai mcq 579]*  
   (a) Reduces page I/O  
   (b) Decreases the degree of multiprogramming  
   (c) Implies excessive page I/O  
   (d) Improves the system performance

   answer: c — Implies excessive page I/O  
   explanation: When to increase multi-programming, a lot of processes are brought into memory. Then, what happens is, no process gets enough memory space and processor needs to keep bringing new pages into the memory to satisfy the requests. (A lot of page faults occurs). This process of excessive page replacements is called thrashing, which in turn reduces the overall performance.

48. **On a system the average process size be 128 KB and each page entry requires 8 bytes then what will be the optimal page size.** *[nipu bhai mcq 579]*  
   (a) 1024 bytes  
   (b) 1448 bytes  
   (c) 512 bytes  
   (d) 2048 bytes

   answer: b — 1448 bytes  
   explanation: Optimal page size = √(2.s.e) where, s = process size, e = page entry size So, optimal page size = √(2 × 128 × 2^16 × 8) = √(1 × 2^10 × 2^11) = 2^10 √2. = 144. KB 1448 bytes

49. **Thrashing is caused by:** *[nipu bhai mcq 586]*  
   (a) Too many processes  
   (b) Low CPU usage  
   (c) Excessive paging  
   (d) No deadlock

   answer: c — Excessive paging  
   explanation: Thrashing occurs when the system spends more time swapping pages in and out of memory than executing processes, typically due to over-allocation of resources.

50. **Paging eliminates:** *[nipu bhai mcq 586]*  
   (a) Internal fragmentation  
   (b) External fragmentation  
   (c) Both  
   (d) Neither

   answer: b — External fragmentation  
   explanation: Paging eliminates external fragmentation but does not address internal fragmentation, which occurs when there is wasted space within allocated memory blocks.

51. **Segmentation allows:** *[nipu bhai mcq 587]*  
   (a) Variable-size memory allocation  
   (b) Fixed-size allocation  
   (c) Equal division  
   (d) Paging

   answer: a — Variable-size memory allocation  
   explanation: Segmentation divides memory into variable-sized segments based on logical divisions, such as code, data, and stack.

52. **Optimal page replacement needs:** *[nipu bhai mcq 587]*  
   (a) Future knowledge  
   (b) Past reference  
   (c) Stack  
   (d) None

   answer: a — Future knowledge  
   explanation: The Optimal page replacement algorithm requires knowledge of future page references to minimize page faults.

53. **Which of the following is an advantage of using virtual memory?** *[nipu bhai mcq 587]*  
   (a) Faster process execution  
   (b) Greater program size than physical memory  
   (c) Avoids fragmentation  
   (d) Reduces CPU time

   answer: b — Greater program size than physical memory  
   explanation: Virtual memory allows programs to exceed the size of physical memory by using disk space, providing the illusion of a larger memory space.

54. **Which page replacement algorithm suffers from Belady's anomaly?** *[nipu bhai mcq 587]*  
   (a) FIFO  
   (b) LRU  
   (c) Optimal  
   (d) LFU

   answer: a — FIFO  
   explanation: FIFO (First-In-First-Out) can suffer from Belady's anomaly, where increasing the number of page frames can unexpectedly result in more page faults.

55. **Which of the following is NOT a page replacement algorithm?** *[nipu bhai mcq 587]*  
   (a) FIFO  
   (b) LRU  
   (c) Clock  
   (d) Round Robin

   answer: d — Round Robin  
   explanation: Round Robin is a CPU scheduling algorithm, not a page replacement algorithm. FIFO, LRU, and Clock are all page replacement strategies.

56. **Which of the following is NOT a form of memory management?** *[nipu bhai mcq 588]*  
   (a) Segmentation  
   (b) Paging  
   (c) Swapping  
   (d) Preemption

   answer: d — Preemption  
   explanation: Preemption is related to CPU scheduling, not memory management. Segmentation, paging, and swapping are methods for managing memory.

57. **Which of the following are valid memory management techniques?** *[nipu bhai mcq 588]*  
   (a) Contiguous memory allocation  
   (b) Paging  
   (c) Segmentation  
   (d) All of the above

   answer: d — All of the above  
   explanation: Contiguous memory allocation, paging, and segmentation are all valid memory management techniques used to efficiently utilize available memory.

58. **Which of the following is/are advantages of virtual memory ?** *[nipu bhai mcq 751]*  
   (a) Faster access to memory on an average.  
   (b) Processes can be given protected address spaces.  
   (c) Programs larger than the physical memory size can be run  
   (d) All

   answer: c — Programs larger than the physical memory size can be run  
   explanation: The big gain from virtual memory is that a program larger than the physical RAM can still run, because only the pages in use are kept in memory and the rest stay on disk. Average access actually becomes slower, not faster, because of page faults.

59. **Which algorithm replaces the page that has not been used for the longest time?** *[nipu bhai mcq 764]*  
   (a) FIFO  
   (b) LRU  
   (c) FCFS  
   (d) Round Robin

   answer: b — LRU  
   explanation: LRU = Least Recently Used যে page-টি সবচেয়ে দীর্ঘ সময় ধরে ব্যবহার করা হয়নি, সেটিকে replace করে।

## OS Concepts & Multiprogramming (55)

1. **Which of the following services is not an operating system service?** *[nipu bhai mcq clouditorg exam]*  
   (a) User interface  
   (b) Program execution  
   (c) System calls  
   (d) Error detection

   answer: c — System calls
   explanation: User interface, program execution and error detection are services the OS provides; a system call is the interface for requesting those services, not a service itself (the source key said User interface).

2. **Which of the following best describes an operating system?** *[nipu bhai mcq clouditorg exam]*  
   (a) A program that translates source code into machine code  
   (b) Software that acts as an interface between the user and the computer hardware  
   (c) A hardware chip that stores the BIOS  
   (d) An application used only for managing files

   answer: b — Software that acts as an interface between the user and the computer hardware
   explanation: An OS manages hardware resources and provides the environment in which applications run, acting as the interface between user and hardware. Translating source code is the job of a compiler.

3. **When a computer is powered on, the bootstrap program that starts it is usually stored in:** *[nipu bhai mcq clouditorg exam]*  
   (a) RAM  
   (b) Cache memory  
   (c) The swap area of the hard disk  
   (d) ROM or EEPROM (firmware)

   answer: d — ROM or EEPROM (firmware)
   explanation: The bootstrap program must survive power-off, so it is kept in non-volatile ROM or EEPROM, which is known as firmware.

4. **Which part of the operating system is loaded into memory first during booting and stays there for the whole session?** *[nipu bhai mcq clouditorg exam]*  
   (a) Kernel  
   (b) Shell  
   (c) Terminal  
   (d) Text editor

   answer: a — Kernel
   explanation: The kernel is the core of the OS. It loads first and remains in memory at all times, handling communication between software and hardware.

5. **A user program asks the operating system for a service, such as reading a file, through a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Bootstrap loader  
   (b) Page table  
   (c) System call  
   (d) Device controller

   answer: c — System call
   explanation: System calls provide the interface between a running program and the services offered by the operating system.

6. **In which type of kernel are most operating system services run in a separate address space from the core kernel?** *[nipu bhai mcq clouditorg exam]*  
   (a) Monolithic kernel  
   (b) Microkernel  
   (c) Batch kernel  
   (d) Spooling kernel

   answer: b — Microkernel
   explanation: In a microkernel, services are implemented in different address spaces. A monolithic kernel is a single block of code running in one address space.

7. **The program that reads and interprets the commands typed by a user is called the:** *[nipu bhai mcq clouditorg exam]*  
   (a) Shell  
   (b) Kernel  
   (c) Loader  
   (d) Linker

   answer: a — Shell
   explanation: The shell is the command interpreter. It takes user commands and passes them to the kernel for execution.

8. **In a batch operating system:** *[nipu bhai mcq clouditorg exam]*  
   (a) Users interact with the computer directly through a terminal  
   (b) Every task must respond within a strict time limit  
   (c) Users prepare jobs offline and submit them to an operator, with no direct interaction  
   (d) Processors in different machines share the workload

   answer: c — Users prepare jobs offline and submit them to an operator, with no direct interaction
   explanation: In batch systems, jobs are prepared offline (for example on punch cards) and handed to an operator. The user never interacts with the computer directly.

9. **Which type of operating system suits military and space systems, where input must be processed within a very short, fixed time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Batch OS  
   (b) Time-sharing OS  
   (c) Network OS  
   (d) Real-time OS

   answer: d — Real-time OS
   explanation: A real-time OS guarantees a very small time interval to process and respond to input, which is critical in military and space software.

10. **Which statement about a 64-bit operating system is correct?** *[nipu bhai mcq clouditorg exam]*  
   (a) It can run only on a 32-bit processor  
   (b) It can address far more RAM than a 32-bit operating system  
   (c) It processes only 32 bits of data at a time  
   (d) It cannot run any 64-bit applications

   answer: b — It can address far more RAM than a 32-bit operating system
   explanation: A 32-bit system can use only about 4 GB of RAM (roughly 3.2 GB usable, per the notes), while a 64-bit system can theoretically address billions of GB.

11. **The main advantage of multiprogramming is that it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Keeps the CPU busy by always having a job to run, increasing CPU utilization  
   (b) Allows only one program in memory at a time  
   (c) Removes the need for an operating system  
   (d) Requires at least two processors

   answer: a — Keeps the CPU busy by always having a job to run, increasing CPU utilization
   explanation: Multiprogramming keeps several programs in memory so the CPU always has something to execute, which increases CPU utilization.

12. **The ability of a computer system to use two or more CPUs at the same time is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Multiprogramming  
   (b) Multithreading  
   (c) Batch processing  
   (d) Multiprocessing

   answer: d — Multiprocessing
   explanation: Multiprocessing uses two or more processors, which improves performance and reliability. Multithreading runs several threads within a single process.

13. **Initial program needed for computer start-up is** *[nipu bhai mcq clouditorg exam]*  
   (a) Firmware  
   (b) BIOS  
   (c) Bootstrap program  
   (d) Kernel

   answer: c — Bootstrap program
   explanation: Bootstrap loader starts the OS loading process.

14. **Identify one of the following which need not be part of operating system?** *[nipu bhai mcq 551]*  
   (a) CPU scheduling  
   (b) Page replacement  
   (c) Demand paging and virtual memory  
   (d) Compiler

   answer: d — Compiler  
   explanation: Compiler is not the part of OS. It is a software program that transforms a program written in high level language to low level language.

15. **Which of the following is a service not supported by the operating system?** *[nipu bhai mcq 571]*  
   (a) Protection  
   (b) Accounting  
   (c) Compilation  
   (d) I/O operation

   answer: c — Compilation  
   explanation: Code compilation is being done by compiler and not by operating system, since it is language specific.

16. **Memory protection is normally done by the** *[nipu bhai mcq 572]*  
   (a) Processor and the associated hardware  
   (b) Operating system  
   (c) Compiler  
   (d) User program

   answer: b — Operating system  
   explanation: Memory protection is enforced by the operating system, which loads the base and limit (or page table) for each process so a process cannot touch memory outside its own space. The hardware only checks what the OS set up.

17. **Kernel is:** *[nipu bhai mcq 585]*  
   (a) Shell  
   (b) Utility  
   (c) Core of OS  
   (d) Compiler

   answer: c — Core of OS  
   explanation: The kernel is the core part of the operating system responsible for managing hardware, memory, processes, and system resources.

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
   explanation: Real-time systems are very fast and quick respondent systems. Response time of such systems is very low, to the tune of 10 ms or 100 ms or even less. On-line railway reservation system → Needs quick response but not strict real-time (slight delay is acceptable). Process control system → Real-time (e.g., controlling chemical plants, factories). Aircraft control system → Real-time (must respond instantly for safety). Payroll processing system → Not real-time (can be done at the end of the month, delays are acceptable).

19. **Which of the following operations need not to be privileged?** *[nipu bhai mcq 551]*  
   (a) Read the clock  
   (b) Access IO device  
   (c) Clear the memory  
   (d) None of these

   answer: a — Read the clock  
   explanation: Read the clock is non-privileged instruction.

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
   explanation: Payroll (3) and mailing addresses (4) are offline, repetitive, large-volume jobs → perfect for batch processing. Process control (1) and video game control (2) need immediate, interactive/real-time responses → not batch-suited.

21. **A system with multiple CPU's is called** *[nipu bhai mcq 553]*  
   (a) Time sharing system  
   (b) Desktop system  
   (c) Client-server system  
   (d) Parallel system

   answer: d — Parallel system  
   explanation: A machine with several CPUs working together is a parallel (multiprocessor) system. Time sharing, desktop and client-server describe how a system is used, not how many processors it has.

22. **Which of the following features will characterize an OS as multi programmed OS?** *[nipu bhai mcq 580]*  
   1. More than one program may be loaded into main memory at the same time.
   2. If a program waits for certain event, another program is immediately scheduled.
   3. If the execution of a program terminates, another program is immediately scheduled.

   (a) Only  
   (b) (1) and (2) only  
   (c) (1) and (3) only  
   (d) (1), (2) and (3) only

   answer: d — (1), (2) and (3) only  
   explanation: All three features mark a multiprogrammed OS: several programs sit in main memory together, another is scheduled the moment one waits for an event, and the memory a finished program held is released for the next one.

23. **Which of the following is a feature of a distributed system?** *[nipu bhai mcq 588]*  
   (a) Single control of all resources  
   (b) Processes share memory space  
   (c) Multiple independent systems coordinate together  
   (d) All of the above

   answer: c — Multiple independent systems coordinate together  
   explanation: A distributed system involves multiple independent systems that coordinate their activities, share resources, and communicate over a network.

24. **An operating system's primary function includes which of the following?** *[nipu bhai mcq 584]*  
   (a) Providing user interface  
   (b) Managing hardware resources  
   (c) Keeps track of each byte in main memory (RAM)  
   (d) All of the above

   answer: d — All of the above  
   explanation: Function of Operating System 1. Process Management Creates, schedules, and terminates processes. Handles multitasking and ensures CPU is shared efficiently. Manages process synchronization and communication (IPC – Interprocess Communication). 2. Memory Management Keeps track of each byte in main memory (RAM). 3. File System Management Organizes data in files and directories. Controls access permissions and storage allocation. Provides file operations: create, read, write, delete, copy, move. 4. Device/Hardware Management Manages I/O devices using device drivers. 5. Security and Access Control 6. User Interface Provides CLI (Command Line Interface) or GUI (Graphical User Interface). 7. Networking Manages network connections and protocols. 8. Job and Resource Scheduling Optimizes CPU, memory, and I/O usage. Implements scheduling algorithms like FCFS, SJF, Round Robin, Priority. 9. Error Detection and Handling Monitors the system for errors (hardware/software). Provides recovery mechanisms to maintain stability. 10. Performance Monitoring Tracks system performance. Provides logs and statistics for optimization and troubleshooting

25. **Which of the following is an example of a SPOOLED device?** *[nipu bhai mcq 545]*  
   (a) The terminal used to enter the input data for a program being executed.  
   (b) The secondary memory device in a virtual memory system.  
   (c) A line printer used to print the output of a no. of Jobs.  
   (d) One tries to divide a number by 0

   answer: c — A line printer used to print the output of a no. of Jobs.  
   explanation: Spool means simultaneous peripheral operations on line, a printer is a spooling device.

26. **What is an operating system?** *[nipu bhai mcq 542]*  
   (a) interface between the hardware and application programs  
   (b) collection of programs that manages hardware resources  
   (c) system service provider to the application programs  
   (d) all of the mentioned

   answer: d — all of the mentioned  
   explanation: An Operating System acts as an intermediary between user/user applications/application programs and hardware. It is a program that manages hardware resources. It provides services to application programs.

27. **How many types of the operating system are there?** *[nipu bhai mcq 542]*  
   (a) 3  
   (b) 8  
   (c) 7  
   (d) 6

   answer: c — 7  
   explanation: Mainly there are 7 types of operating systems: Batch OS, Multitasking OS, Multiprocessing OS, Real-time OS, Distributed OS, Network OS, and mobile OS.

28. **Which of the following is the feature of the operating system?** *[nipu bhai mcq 542]*  
   (a) Error detection aids  
   (b) Control over system performance  
   (c) Job Accounting, Coordination between other software and users  
   (d) All of the above

   answer: d — All of the above  
   explanation: Error detection aids, Control over system performance, Job accounting, Coordination between other software and users, Process management, Memory management, etc are some of the common features of the operating system.

29. **The software that contains the core components of the operating system is called** *[nipu bhai mcq 543]*  
   (a) Controller  
   (b) Root  
   (c) Kernel  
   (d) None of the above

   answer: c — Kernel  
   explanation: Kernel contains the core component of OS like process management, network management, memory management etc.

30. **When a computer is switched on, where is the operating system loaded?** *[nipu bhai mcq 543]*  
   (a) BIOS  
   (b) ROM  
   (c) POST  
   (d) RAM

   answer: d — RAM  
   explanation: When a computer is switched on, the ROM leads the BIOS system and OS is loaded and put into the RAM, computer's main memory.

31. **The Operating System is responsible for** *[nipu bhai mcq 543]*  
   (a) controlling peripheral devices such as monitor, printers, disk drives  
   (b) providing an interface that allows users to choose programs to run/manipulate files  
   (c) manage users' files on disk  
   (d) All of the above

   answer: d — All of the above  
   explanation: Device management, file management, IO system management are amongst some of the responsibilities of OS

32. **Which of the following operating system does not interact with the computer directly, in fact in this operating system each user prepares his job in an offline device and submits it to the computer?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: a — Batch Operating system  
   explanation: In a Batch Operating System, users do not interact with the computer directly. Instead, they prepare their jobs (programs + data) on punched cards or magnetic tapes (offline devices). These jobs are then submitted in batches to the computer operator, who runs them one after another without user interaction.

33. **____ Operating system is a technique that enables many people, located at various terminals, to use a particular computer system at the same time?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: c — Time-sharing Operating System  
   explanation: Time-sharing Operating System is a technique that enables many people, located at various terminals, to use a particular computer system at the same time; it is shared among different users.

34. **Which of the following Operating systems use multiple central processors to serve multiple real-time applications and multiple users?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: d — Distributed Operating System  
   explanation: Distributed Operating systems use multiple central processors to serve multiple real-time applications and multiple users.

35. **____ is the heart of an operating system?** *[nipu bhai mcq 544]*  
   (a) Software  
   (b) Programs  
   (c) CPU  
   (d) Kernel

   answer: d — Kernel  
   explanation: The kernel is the central, fundamental part of an operating system. It's the core component that manages the most critical functions of the computer, acting as a bridge between the software and the hardware.

36. **In a multiprogramming environment** *[nipu bhai mcq 545]*  
   (a) The processor executes more than process at a time one  
   (b) The programs are developed by more then one person  
   (c) More than one process resides in the memory  
   (d) A single user can execute many programs at the same time

   answer: c — More than one process resides in the memory  
   explanation: Multiprogramming environment means processor is executing multiple processes simultaneously by continuously switching between one-another. Therefore, multiple processes should reside in memory. However, processor can't executes more than one process at a time.

37. **Distributed systems should** *[nipu bhai mcq 553]*  
   (a) Meet prescribed time constraints  
   (b) Aim better resource sharing  
   (c) Aim better system utilization  
   (d) Aim low system overhead

   answer: b — Aim better resource sharing  
   explanation: Distributed operating looks to its users like an ordinary centralized operating system but runs on multiple, independent Central Processing Units (CPUs). So, better resource sharing is must for successful operating of such operating systems.

38. **Which of the following is not a function of operating system?** *[nipu bhai mcq 553]*  
   (a) Process management  
   (b) Device management  
   (c) Network management  
   (d) Power management

   answer: c — Network management  
   explanation: Network management is handled by network software and services, not by the core of the operating system. Process, device and power management are all OS functions.

39. **When more than one processes are running concurrently on a system** *[nipu bhai mcq 553]*  
   (a) Batched system  
   (b) Real-time system  
   (c) Multi programming system  
   (d) Multiprocessing system

   answer: c — Multi programming system  
   explanation: A multiprogramming system is an operating system concept that allows more than one process to reside in the main memory at the same time. The operating system's job scheduler switches between these processes, giving each one a turn to use the CPU. While it's not true simultaneous execution (unless the system has multiple CPUs), it creates the illusion of concurrency by keeping the CPU busy whenever one process is waiting for an I/O operation. This maximizes CPU utilization and overall system throughput.

40. **Consider the following statements:** *[nipu bhai mcq 554]*  
   S1: The OS is designed to maximize the resource utilization.
   S2: The control program manages the system programs.
   Which of the above statements is/are true?

   (a) S1 is true S2 is false  
   (b) S2 is true and S1 is false  
   (c) Both S1 and S2 are true.  
   (d) Both S1 and S2 are false

   answer: a — S1 is true S2 is false  
   explanation: Maximizing the resource utilization and throughput are primary objectives of an operating system by creating ant environment in which you can run other programs. Control program is a program that enhances operating system by creating ant environment in which you can run other programs. Control programs are also called operating environments.

41. **Kernel is** *[nipu bhai mcq 560]*  
   (a) Considered as the critical part of the operating system.  
   (b) The software which monitors the operating system.  
   (c) The set of primitive functions upon which the rest of operating system functions are built up.  
   (d) None of the above

   answer: c — The set of primitive functions upon which the rest of operating system functions are built up.  
   explanation: Kernel is the set of primitive functions upon which the rest of operating system functions are built up.

42. **Supervisor call** *[nipu bhai mcq 560]*  
   (a) is a call made by the supervisor of the system.  
   (b) is a call with control functions.  
   (c) are privileged calls that are used to perform resource management functions, which are controlled by the operating system.  
   (d) as a call made by someone working in root directory.

   answer: c — are privileged calls that are used to perform resource management functions, which are controlled by the operating system.  
   explanation: In computers, especially IBM mainframes, a supervisor call (SVC) is a processor instruction that directs the processor to pass control of the computer to the operating systems supervisor program.

43. **By using the specific system call, we can ____________** *[nipu bhai mcq 578]*  
   (a) open the file  
   (b) read the file  
   (c) write into the file  
   (d) all of the mentioned

   answer: d — all of the mentioned  
   explanation: System calls cover all of these - open, read and write are each a separate call into the kernel.

44. **In a multiprocessing system, processes:** *[nipu bhai mcq 584]*  
   (a) Are executed one at a time  
   (b) Can share resources efficiently  
   (c) Are executed in parallel  
   (d) Must communicate using inter-process communication (IPC)

   answer: c — Are executed in parallel  
   explanation: A multiprocessing system has multiple CPUs or cores, allowing multiple processes to execute simultaneously. Key points: - ✓ Processes can indeed share resources (b), but the defining feature of multiprocessing is parallel execution. - ✓ Processes do not have to communicate using IPC unless needed (d). - ✓ They are not executed one at a time (a), unlike in a single-CPU system with multitasking.

45. **System with strict deadlines:** *[nipu bhai mcq 585]*  
   (a) Batch  
   (b) Time-sharing  
   (c) Real-time  
   (d) Multiprogramming

   answer: c — Real-time  
   explanation: Real-time systems must meet deadlines to function correctly, whereas time-sharing and batch systems do not have such strict constraints.

46. **Which is true about the operating system kernel?** *[nipu bhai mcq 588]*  
   (a) It runs in user mode  
   (b) It is the central control program of the system  
   (c) It does not interact with hardware  
   (d) It executes only non-essential tasks

   answer: b — It is the central control program of the system  
   explanation: The kernel is the core of the OS, interacting with both hardware and software, providing essential services such as process management and hardware communication.

47. **Which of the following is NOT a valid OS resource?** *[nipu bhai mcq 588]*  
   (a) CPU time  
   (b) Printer  
   (c) Network bandwidth  
   (d) Web browser

   answer: d — Web browser  
   explanation: A web browser is a user application, not a resource managed by the OS. OS resources include CPU, memory, I/O devices, and network bandwidth.

48. **The processes of starting or restarting a computer system by loading instructions from a secondary storage device into the completer memory is called** *[nipu bhai mcq 714]*  
   (a) duping  
   (b) booting  
   (c) padding  
   (d) all of them

   answer: b — booting  
   explanation: Booting is a startup sequence that starts the operating system of a computer when it is turned on. A boot sequence is the initial set of operations that the computer performs when it is switched on. Every computer has a boot sequence. The average computer doesn’t understand the boot sequence but is important to know for customizing and troubleshooting your computer.

49. **Time sharing provides** *[nipu bhai mcq 554]*  
   (a) Disk management  
   (b) File system management  
   (c) Concurrent execution  
   (d) All of the above

   answer: c — Concurrent execution  
   explanation: Time sharing lets several users' jobs run seemingly at once by switching the CPU between them quickly, which is concurrent execution. Disk and file management exist with or without time sharing.

50. **Which of the following is not a network operating system?** *[nipu bhai mcq 544]*  
   (a) Mac OS X  
   (b) Novell Netware  
   (c) BSD  
   (d) Oracle

   answer: d — Oracle  
   explanation: Mac OS X → It's a general-purpose operating system (based on Unix), not specifically designed as a Network OS. Novell NetWare → This is a Network Operating System (NOS), used widely in the 80s/90s for file and print sharing. BSD (Berkeley Software Distribution) → A Unix-based system, it has strong networking features, often considered as a network OS. Oracle → It's a Database Management System (DBMS), not an operating system at all.

51. **Which of the following are single-user operating system?** *[nipu bhai mcq 544]*  
   (a) DOS  
   (b) Unix  
   (c) Linux  
   (d) Windows

   answer: a — DOS  
   explanation: DOS → Single-user, single-task Unix → Multi-user, multitasking Linux → Multi-user, multitasking Windows → Single-user interface but multitasking (multi-user in some versions like Windows Server)

52. **Which one of the following is not a real time operating system?** *[nipu bhai mcq 583]*  
   (a) VxWorks  
   (b) Windows CE  
   (c) RTLinux  
   (d) Palm OS

   answer: d — Palm OS  
   explanation: Palm OS is a handheld general-purpose OS, not a real-time one. VxWorks, Windows CE and RTLinux are all real-time operating systems.

53. **Which of the following is not a type of operating system?** *[nipu bhai mcq 584]*  
   (a) Batch Operating System  
   (b) Real-time Operating System  
   (c) Sequential Operating System  
   (d) Distributed Operating System

   answer: c — Sequential Operating System  
   explanation: | Type of OS | Description | Key Features | Example | |---|---|---|---| | Batch OS | Executes jobs in batches without user interaction | Job scheduling, no direct interaction | IBM OS/360 | | Time-Sharing / Multiuser OS | Allows multiple users to interact simultaneously | CPU time slicing, interactive | UNIX, Linux | | Real-Time OS (RTOS) | Provides immediate response to inputs | Hard/soft RTOS, predictable timing | VxWorks, QNX, RTLinux | | Distributed OS | Manages multiple computers as a single system | Resource sharing, reliability | Amoeba, Plan 9 | | Network OS (NOS) | Provides services over a network | File/printer sharing, user management | Novell NetWare, Windows Server | | Single-User / Single-Task OS | Supports one user and one task at a time | Simple, efficient | MS-DOS | | Multiuser / Multiprocessing OS | Multiple users run multiple programs concurrently | CPU scheduling, resource sharing | UNIX, Linux |

54. **What is a bootstrap program?** *[nipu bhai mcq 544]*  
   (a) It is the first code that is executed when the computer system is started  
   (b) It is the program that helps in restarting the system  
   (c) It is just a simple program like we have other programs in a system  
   (d) None

   answer: a — It is the first code that is executed when the computer system is started  
   explanation: It is the first code that is executed when the computer system is started; it is stored in computer hardware.

55. **Bootstrap loader is always stored in** *[nipu bhai mcq 573]*  
   (a) Cache  
   (b) ROM  
   (c) RAM  
   (d) Disk

   answer: b — ROM  
   explanation: A bootstrap loader is a program that resides the computer's ROM or other non-volatile memo. It is automatically executed by the processo when turning on the computer.

## Deadlock (35)

1. **Which of the following is NOT a necessary condition for deadlock?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Hold and wait  
   (b) Mutual exclusion  
   (c) Circular wait  
   (d) Preemption

   answer: d — Preemption
   explanation: The conditions are mutual exclusion, hold and wait, no preemption and circular wait.

2. **Which of the following is NOT one of the four necessary conditions for a deadlock?** *[nipu bhai mcq clouditorg exam]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Preemption  
   (d) Circular wait

   answer: c — Preemption
   explanation: The four conditions are mutual exclusion, hold and wait, NO preemption and circular wait. Allowing preemption actually helps break a deadlock.

3. **Banker's algorithm is used for:** *[nipu bhai mcq clouditorg exam]*  
   (a) Deadlock avoidance  
   (b) Page replacement  
   (c) Disk scheduling  
   (d) CPU scheduling

   answer: a — Deadlock avoidance
   explanation: Banker's algorithm grants resources only if the system stays in a safe state, so it is a deadlock avoidance algorithm.

4. **Requiring every process to request resources in a fixed, increasing order of resource types prevents which deadlock condition?** *[nipu bhai mcq clouditorg exam]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

   answer: d — Circular wait
   explanation: A linear ordering of resource types makes a circular chain of waiting processes impossible, so circular wait is prevented.

5. **The resource allocation graph is not applicable to a resource allocation system ________** *[nipu bhai mcq 589]*  
   (a) with multiple instances of each resource type  
   (b) with a single instance of each resource type  
   (c) single & multiple instances of each resource type  
   (d) none of the mentioned

   answer: a — with multiple instances of each resource type  
   explanation: A resource allocation graph detects deadlock reliably only with a single instance of each resource type; with multiple instances a cycle no longer proves deadlock, so the graph does not apply.

6. **Referring to below system state diagram how many resources are available?** *[nipu bhai mcq 564]*  
   ![Resource allocation graph](images/os-p564-q74-resource-allocation-graph.jpg)
   1. One instance of resource R1.
   2. Two instance of resource R2.

   (a) Only 1  
   (b) Only 2  
   (c) Both 1 and 2  
   (d) Neither 1 nor 2

   answer: b — Only 2  
   explanation: From the given Resource Allocation Graph we can observe that there are 2 instance of R2 and a single instance R1 process P1 holding resource R2 and requesting for resource R2. Process P2 is requesting for resource R1 and Resource R2. Hence at the given time both the instances of resource R2 are available.

7. **An operating system implements a policy that requires a process to release all resources before making a request for another resource.** *[nipu bhai mcq 566]*  
   (a) Both starvation and deadlock can occur  
   (b) Starvation can occur but deadlock cannot occur  
   (c) Starvation cannot occur but deadlock can occur  
   (d) Neither starvation nor deadlock can occur

   answer: d — Neither starvation nor deadlock can occur  
   explanation: The given operating system follows deadlock prevention policy which also ensures neither starvation nor deadlock can occur.

8. **Banker's Algorithm works only if:** *[nipu bhai mcq 563]*  
   (a) Resources are unlimited  
   (b) Maximum resource need is known  
   (c) CPU scheduling is preemptive  
   (d) Paging is used

   answer: b — Maximum resource need is known  
   explanation: The Banker's Algorithm needs each process to declare in advance the maximum resources it may ever need; without that it cannot tell whether a state is safe.

9. **Banker's Algorithm is used for:** *[nipu bhai mcq 563]*  
   (a) Deadlock prevention  
   (b) Deadlock detection  
   (c) Deadlock avoidance  
   (d) Deadlock recovery

   answer: c — Deadlock avoidance  
   explanation: The Banker's Algorithm is deadlock avoidance: before granting a request it checks whether the system would still be in a safe state, and refuses the grant if not.

10. **Which condition indicates a safe state?** *[nipu bhai mcq 563]*  
   (a) All resources are free  
   (b) Deadlock exists  
   (c) Safe sequence exists  
   (d) Starvation occurs

   answer: c — Safe sequence exists  
   explanation: A state is safe when a safe sequence exists - an order in which every process can be given what it still needs and run to completion. Free resources alone do not make a state safe.

11. **Necessary conditions for deadlock are** *[nipu bhai mcq 564]*  
   (a) Non-preemption and circular wait  
   (b) Mutual exclusion and partial allocation  
   (c) Both (a) and (b)  
   (d) None of the above

   answer: c — Both (a) and (b)  
   explanation: For deadlock four necessary condition are to be met (i) Mutual exclusion (ii) Non-preemption (iii) Circular wait (iv) Partial allocation [Bounded waiting]

12. **Which of the following statements is not true?** *[nipu bhai mcq 564]*  
   (a) Deadlock can never occur if resources canbe shared by competing processes.  
   (b) Deadlock can never occur if resources must be requested in the same order by processes.  
   (c) The Banker's algorithm for avoiding deadlock requires knowing resource requirements in advance  
   (d) If the resource allocation graph depicts a cycle then deadlock has certainly occured.

   answer: b — Deadlock can never occur if resources must be requested in the same order by processes.  
   explanation: Deadlock can't take place if resources must be requested in same order by process. For deadlock, circular wait is a must condition.

13. **A process must be holding at least one resource and waiting to acquire additional resources that are currently being held by other processes. This condition for deadlock is known as ________.** *[nipu bhai mcq 564]*  
   (a) Mutual Exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

   answer: b — Hold and wait  
   explanation: Hold and wait means a process is holding at least one resource while waiting for more resources that are currently allocated to other processes — exactly as described in your question.

14. **Which of the following resources can cause deadlock?** *[nipu bhai mcq 564]*  
   (a) files  
   (b) printers  
   (c) shared programs  
   (d) all of the above

   answer: b — printers  
   explanation: Files and programs can be shared but printer can't be shared. It can only print one thing at a time.

15. **Minimum number of processes required for deadlock is** *[nipu bhai mcq 565]*  
   (a) 0  
   (b) 1  
   (c) 2  
   (d) None of these

   answer: c — 2  
   explanation: For deadlock, minimum number of process required = 2.

16. **Dijkstra's banking algorithm in an operating system performs** *[nipu bhai mcq 565]*  
   (a) Deadlock avoidance  
   (b) Deadlock recovery  
   (c) Mutual exclusion  
   (d) Context switching

   answer: a — Deadlock avoidance  
   explanation: Banker's algorithm resources will only be allocated if system will remain in safe state (deadlock can't occur if system is in safe state), so performing deadlock avoidance.

17. **To avoid deadlock ________.** *[nipu bhai mcq 565]*  
   (a) There must be a fixed number of resources to allocate  
   (b) Resource allocation must be done only once  
   (c) All deadlocked processes must be aborted  
   (d) The inversion technique can be used

   answer: a — There must be a fixed number of resources to allocate  
   explanation: In deadlock avoidance (e.g., using the Banker's Algorithm), the system needs to know the fixed total number of each resource type available so it can decide whether granting a request will lead to a safe or unsafe state.

18. **Which of the following approach is used to recover a process from deadlock?** *[nipu bhai mcq 565]*  
   (a) Preempt resources  
   (b) Terminate one or more processes involved in the deadlock  
   (c) Inform the system operator, and allow him/her to take a manual intervention  
   (d) All of the above

   answer: d — All of the above  
   explanation: Preempt resources, terminate one or more processes involved in the deadlock, Inform the system operator, and allow him/her to take manual intervention all these approaches to recover from deadlock.

19. **Suppose we have a system in which processes is in hold and wait condition then which of the following approach prevent the deadlock.** *[nipu bhai mcq 565]*  
   (a) Request all resources initially  
   (b) Spool everything  
   (c) Take resources away  
   (d) Order resources numerically

   answer: a — Request all resources initially  
   explanation: To ensure that deadlock will not occur in a system in which processes are in HOLD and WAIT condition, a process requires to request all resources before it begins execution, or allow process to request resources only when the process has no other resources already allocated.

20. **An operating system makes use of Banker's algorithm to allocate 12 printers. Printers will be allocated to a process requesting them only if there are enough available printers to allow it to run to completion.** *[nipu bhai mcq 565]*  
   User 1 using 7 printers and will need at most a total of 10 printers.
   User 2 is using 1 printer and will need at most 4 printers. User 3 is using 2 printers and will need at most 4 printers. Each user is currently requesting 1 more printer. Which of the following is true?

   (a) The operating system will grant a printer to User 1 only.  
   (b) The operating system will grant a printer to User 2 only.  
   (c) The operating system will grant a printer to User 3 only.  
   (d) The operating system will not grant any more printers until some are relinquished.

   answer: c — The operating system will grant a printer to User 3 only.  
   explanation: Total printers = 12 Printers allocated to user 1, user 2 and user 3 are 7, 1 and 2 respectively | Users | Allocated | Max needed | Needed | Availability | |---|---|---|---|---| | V1 | 7 | 10 | 3 | 2 | | V2 | 1 | 4 | 3 | | | V3 | 2 | 4 | 2 | | So, only safest sequence is V, first then either V, or V So, operating system will grant printer to user 3 only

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
   explanation: (i) Deadlock is unsafe state (ii) The unsafe state may lead to deadlock. (iii) Clearly deadlock state is subset of unsafe state. Its not compulsory that unsafe state always result in deadlock

22. **Which of the following is NOT true of deadlock prevention and deadlock avoidance schemes?** *[nipu bhai mcq 566]*  
   (a) In deadlock prevention, the request y resulting resources is always granted if the state is safe.  
   (b) In deadlock avoidance, the request for resources is always granted if the resulting state is safe.  
   (c) Deadlock avoidance is less restrictive than deadlock prevention.  
   (d) Deadlock avoidance requires knowledge of resource requirements a priori

   answer: a — In deadlock prevention, the request y resulting resources is always granted if the state is safe.  
   explanation: Deadlock prevention scheme handles the deadlock by confirms that either of the four necessary condition for deadlock doesn't occur. Hence a resource request may not be granted even if the resulting state is safe.

23. **When all the low priority processes got blocked, while the high priority processes execute then this situation is termed as ____.** *[nipu bhai mcq 580]*  
   (a) Deadlock  
   (b) Starvation  
   (c) Inversion  
   (d) Aging

   answer: b — Starvation  
   explanation: When all the low priority processes got blocked, while the high priority processes execute then this situation is termed starvation.

24. **Every starvation is a deadlock?** *[nipu bhai mcq 580]*  
   (a) Strongly agree  
   (b) Strongly disagree  
   (c) Not necessary  
   (d) Not possible

   answer: c — Not necessary  
   explanation: It is not necessary that every starvation is a deadlock.

25. **Which of the following scenarios best demonstrates a deadlock?** *[nipu bhai mcq 586]*  
   (a) Two or more processes are waiting indefinitely for an event that can only be caused by one of the waiting processes  
   (b) A process waiting for a resource that's never released  
   (c) A thread that is executing a non-terminating loop  
   (d) All of the above

   answer: a — Two or more processes are waiting indefinitely for an event that can only be caused by one of the waiting processes  
   explanation: Deadlock occurs when two or more processes are stuck waiting for each other, and none of them can proceed. Example: Process A holds Resource 1 and waits for Resource 2, while Process B holds Resource 2 and waits for Resource 1 — neither can continue.

26. **Deadlock occurs when:** *[nipu bhai mcq 586]*  
   (a) Process waits forever  
   (b) Resources are not shared  
   (c) Processes hold and wait  
   (d) All of the above

   answer: d — All of the above  
   explanation: Deadlock occurs when a set of processes is blocked, each holding a resource and waiting for another to release resources.

27. **Not a deadlock condition:** *[nipu bhai mcq 586]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Preemption  
   (d) Circular wait

   answer: c — Preemption  
   explanation: Preemption involves forcibly taking resources from processes, preventing deadlock, which requires processes to hold resources indefinitely.

28. **In which of the following cases is deadlock least likely to occur?** *[nipu bhai mcq 586]*  
   (a) If the system has low memory  
   (b) If the system is not using preemptive scheduling  
   (c) If the system uses resource allocation graphs  
   (d) If processes hold resources and wait for others

   answer: c — If the system uses resource allocation graphs  
   explanation: Resource allocation graphs are used to prevent deadlock by visually tracking the allocation of resources, making it easier to detect or avoid circular dependencies.

29. **Acyclic graph is used in:** *[nipu bhai mcq 587]*  
   (a) File structure  
   (b) Deadlock  
   (c) Directory structure  
   (d) CPU scheduling

   answer: b — Deadlock  
   explanation: An acyclic graph is used to represent the state of resources in deadlock detection to avoid circular waiting.

30. **Which of the following is NOT part of the deadlock prevention strategy?** *[nipu bhai mcq 588]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

   answer: d — Circular wait  
   explanation: Deadlock prevention strategies work by eliminating one of the necessary conditions for deadlock. Circular wait is specifically the condition that deadlock prevention tries to avoid by imposing a strict ordering of resource allocation.

31. **Deadlock prevention technique:** *[nipu bhai mcq 590]*  
   (a) Banker's Algorithm  
   (b) Round Robin  
   (c) SJF  
   (d) None

   answer: a — Banker's Algorithm  
   explanation: The Banker's Algorithm is a deadlock avoidance technique that ensures safe resource allocation.

32. **With a single resource, deadlock occurs** *[nipu bhai mcq 753]*  
   (a) if there are more than two processes competing for that resource  
   (b) if there are only two processes competing for that resource  
   (c) if there is a single process competing for that resource  
   (d) none of these

   answer: d — none of these  
   explanation: Deadlock doesn't occurs with a single resource

33. **A state is safe if the system can allocate resources to each process (up to its maximum) in some order and still avoid deadlock. Then** *[nipu bhai mcq 753]*  
   (a) deadlocked state is unsafe  
   (b) unsafe state may lead to a deadlock situation  
   (c) deadlocked state is a subset of unsafe state  
   (d) all of these

   answer: d — all of these  
   explanation: Safe State ▪ A system is in a safe state only if there exists a safe sequence of processes P1, P2, P3, Pn where: ▪ For each Pi, the resources that Pi can still request can be satisfied by the currently available resources plus the resources help by all Pj, j\<i. ▪ If a system is in safe state, there is no deadlock. ▪ If the system is deadlocked, it is in an unsafe state. ▪ If a system is in unsafe state, there is a possibility for a deadlock. ▪ Avoidance: making sure the system will not enter an unsafe state.

34. **'m' processes share 'n' resources of the same type. The maximum need of each process doesn't exceed 'n' and the sum all the their maximum needs is always less than m + n. In this set up** *[nipu bhai mcq 754]*  
   (a) deadlock can never occur  
   (b) deadlock may occur  
   (c) deadlock has to occur  
   (d) none of these

   answer: a — deadlock can never occur  
   explanation: Using Banker's algorithm, one can show that one process has to acquire all its needed resources. This process, after completing its task, will release all its resources, thereby avoiding any possible deadlock.

35. **A system has 3 processes sharing 4 resources. If each process needs a maximum of 2 units, then** *[nipu bhai mcq 754]*  
   (a) deadlock can never occur  
   (b) deadlock may occur  
   (c) deadlock has to occur  
   (d) none of these

   answer: a — deadlock can never occur  
   explanation: At Least one process will be holding 2 resources in case of a simultaneous demand from all the processes. That process will release the 2 resources, thereby avoiding any possible deadlock.

## File Systems & Disk Management (21)

1. **The time taken by a disk's read/write head to move to the required track is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Latency time  
   (b) Seek time  
   (c) Transfer time  
   (d) Rotational delay

   answer: b — Seek time
   explanation: Seek time is the time to reach the specified track and is the major part of disk access time. Latency depends on the rotation rate.

2. **FAT stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) File Allocation Tree  
   (b) File Allocation Table  
   (c) File Allocation Graph  
   (d) All of the above

   answer: b — File Allocation Table
   explanation: FAT expands to File Allocation Table.

3. **Maximum size supported by FAT (as given)** *[nipu bhai mcq clouditorg exam]*  
   (a) 8GB  
   (b) 4GB  
   (c) 4TB  
   (d) None of the above

   answer: b — 4GB
   explanation: FAT32 can hold a single file of at most 4 GB (2³² − 1 bytes); the question means that.

4. **NTFS refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) New Technology File System  
   (b) New Tree File System  
   (c) New Table type File System  
   (d) Both A and C

   answer: a — New Technology File System
   explanation: NTFS expands to New Technology File System.

5. **Maximum size supported by NTFS (as per provided key)** *[nipu bhai mcq clouditorg exam]*  
   (a) 4GB  
   (b) 16TB  
   (c) 64TB  
   (d) 8TB

   answer: b — 16TB
   explanation: In the classic NTFS implementation the maximum file size is 16 TB; 4 GB is the FAT32 file limit (the source key said 4GB).

6. **The disk head is at 50. Requests: 82, 170, 43, 140, 24, 16, 190. The total head movement using SSTF is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 310  
   (b) 208  
   (c) 264  
   (d) 190

   answer: b — 208  
   explanation: SSTF order: 50→43→24→16→82→140→170→190 = 7+19+8+66+58+30+20 = 208.

7. **What is the advantage of caching in remote file access?** *[nipu bhai mcq 590]*  
   (a) Reduced network traffic by retaining recently accessed disk blocks  
   (b) Faster network access  
   (c) Copies of data creates backup automatically  
   (d) None of the mentioned

   answer: a — Reduced network traffic by retaining recently accessed disk blocks  
   explanation: Caching in remote file access keeps recently read data on the client, so repeat reads are served locally and network traffic drops.

8. **Suppose that the head of a moving head disk with 192 tracks, numbered 0 to 191, is currently serving a request at track 80 and has just finished at track 62. The queue of the request is kept in the FIFO order: 119, 58, 114, 28, 111, 55, 103, 30, 75. What is the total number of tracks traversed by head movements needed to satisfy these request for the Elevator disk-scheduling algorithms?** *[nipu bhai mcq 579]*  
   (a) 143  
   (b) 130  
   (c) 177  
   (d) 547

   answer: d — 547  
   explanation: Total number of tracks traversed ⇒ (119 – 80) + (119 – 58) + (114 – 58) + (114 – 28) + (111 – 28) + (111 – 55) + (103 – 55) + (103 – 30) + (75 – 30) ⇒ 39 + 61 + 56 + 86 + 83 + 56 + 48 + 73 + 45 ⇒ 547 tracks

9. **Which of the following is a hierarchical file organization?** *[nipu bhai mcq 590]*  
   (a) Single-level directory  
   (b) Two-level directory  
   (c) Tree-structured directory  
   (d) None of the above

   answer: c — Tree-structured directory  
   explanation: A tree-structured directory allows directories and subdirectories in a hierarchical manner, making file management easier.

10. **Disk requests come to a disk driver for cylinders 98, 183, 37, 122, 14, 124, 65, 67 in that order at a time when the disk drive is reading from cylinder 53. The total seek time, if the disk arm scheduling algorithm is shortest seek time first, is** *[nipu bhai mcq 579]*  
   (a) 236  
   (b) 331  
   (c) 299  
   (d) None of the above

   answer: a — 236  
   explanation: With the head starting at 53 and the SSTF order 53-65-67-37-14-98-122-124-183, the total head movement adds up to 236 cylinders.

11. **In SSTF, the next request is:** *[nipu bhai mcq 587]*  
   (a) Closest to current  
   (b) Farthest  
   (c) Random  
   (d) FCFS

   answer: a — Closest to current  
   explanation: SSTF (Shortest Seek Time First) selects the disk request that is closest to the current disk position, minimizing seek time.

12. **The cylinder skew problem is concern with which of the following** *[nipu bhai mcq 579]*  
   (a) Semaphore  
   (b) Thrashing  
   (c) Interleaving  
   (d) Deadlock

   answer: c — Interleaving  
   explanation: The offset distance from the start of the last track of the previous cylinder so that the head has time to seek from cylinder to cylinder and be at the start of the first track of the new cylinder. It is actually concerned with interleaving.

13. **FCFS disk scheduling leads to:** *[nipu bhai mcq 587]*  
   (a) Fast access  
   (b) Starvation  
   (c) Long wait times  
   (d) Best throughput

   answer: c — Long wait times  
   explanation: First-Come, First-Served (FCFS) scheduling can lead to long wait times because it processes requests in the order they arrive without considering their proximity.

14. **------is a unique tag, usually a number , identifies the file within the file system.** *[nipu bhai mcq 577]*  
   (a) File identifier  
   (b) File name  
   (c) File type  
   (d) None of these

   answer: a — File identifier  
   explanation: File name and type can be same for two or more files but file identifier is always unique and so is used to identify a file.

15. **To create a file** *[nipu bhai mcq 578]*  
   (a) Allocate the space in file system  
   (b) Make an entry for new file in directory  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  
   explanation: Open(), read(), write() system calls are used to open a file, need a file and write a file respectively.

16. **The data block of a very large file in the Unix file system are allocated using** *[nipu bhai mcq 579]*  
   (a) Contiguous allocation  
   (b) Linked allocation  
   (c) Indexed allocation  
   (d) An extension of indexed allocation

   answer: d — An extension of indexed allocation  
   explanation: Data block of a very large file in the UNIX file system are allocated using an extersion of induced allocation.

17. **What is the reference count field in the Inode?** *[nipu bhai mcq 580]*  
   (a) It counts the number of processes currently executing in the inode.  
   (b) It counts the number of hard links presently pointing at a particular inode.  
   (c) It count the size of memory required by the inode.  
   (d) None of the above

   answer: b — It counts the number of hard links presently pointing at a particular inode.  
   explanation: The reference count in an inode counts the hard links pointing at that file. The file's data is freed only when the count falls to zero.

18. **File system manages:** *[nipu bhai mcq 587]*  
   (a) Memory  
   (b) I/O  
   (c) Files and directories  
   (d) CPU

   answer: c — Files and directories  
   explanation: The file system handles file storage, organization, and access, providing users with file management capabilities.

19. **Which is NOT a file allocation method?** *[nipu bhai mcq 587]*  
   (a) Contiguous  
   (b) Linked  
   (c) Indexed  
   (d) Graph

   answer: d — Graph  
   explanation: File allocation methods are Contiguous, Linked, and Indexed. "Graph" is not a valid method for file storage.

20. **What is a file system?** *[nipu bhai mcq 589]*  
   (a) A method to store data in RAM  
   (b) A way to organize and store files on storage devices  
   (c) A program to execute files  
   (d) A type of CPU register

   answer: b — A way to organize and store files on storage devices  
   explanation: A file system defines how data is stored, organized, and accessed on a storage device (HDD, SSD, USB). Examples include FAT32, NTFS, and ext4. | File System | Full Name | Max File Size | Max Volume Size | Features | Used In / Example OS | |---|---|---|---|---|---| | FAT32 | File Allocation Table 32 | 4 GB | 2 TB | Simple, widely supported, no journaling | Windows, USB drives, SD cards | | NTFS | New Technology File System | 16 TB+ | 256 TB+ | Journaling, security permissions, compression, encryption | Windows NT, 2000, XP, 10 | | ext2 | Second Extended File System | 2 TB+ | 32 TB+ | No journaling, simple, lightweight | Linux (older systems) | | ext3 | Third Extended File System | 2 TB+ | 32 TB+ | Journaling, backward compatible with ext2 | Linux | | ext4 | Fourth Extended File System | 16 TB+ | 1 EB | Journaling, extents, fast, large files support | Modern Linux systems |

21. **Which file system attribute stores the file type, size, and timestamps?** *[nipu bhai mcq 590]*  
   (a) File name  
   (b) File content  
   (c) File metadata  
   (d) File handle

   answer: c — File metadata  
   explanation: Metadata stores information about a file, such as creation date, modification date, permissions, and size.

## Process Synchronization (8)

1. **Critical region is** *[nipu bhai mcq 560]*  
   (a) A part of the operating system which is not allowed to be accessed by any process.  
   (b) A set of instructions that access common shared resource which exclude one another in time.  
   (c) The portion of the main memory which can be accessed only by one process at a time.  
   (d) None of these

   answer: b — A set of instructions that access common shared resource which exclude one another in time.  
   explanation: Critical region is a set of instructions that access common shared resource which exclude one another in time. Critical region is primarily centred on the usage of global shared resources (or variables) among the processes.

2. **----is a high level abstraction over semaphore.** *[nipu bhai mcq 560]*  
   (a) Shared memory  
   (b) Message passing  
   (c) Monitor  
   (d) Mutual exclusion

   answer: c — Monitor  
   explanation: A monitor is the high-level abstraction built over semaphores: it bundles the shared data with the procedures that touch it and lets only one process inside at a time, so the programmer does not place wait and signal by hand.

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
   explanation: P-denotes wait operation and V denotes signal. Value of counting semaphore initially 10, it will become seven by decreasing it by '3' which can be done either by '3' wait operation or 13 'P' operation and '10' V-operation, which effectively decreases the count by "3".

4. **Semaphores are used to solve the problem of** *[nipu bhai mcq 561]*  
   1. Race condition
   2. Process synchronization
   3. Mutual exclusion

   (a) 1 and 2  
   (b) 2 and 3  
   (c) All of the above  
   (d) None of the above

   answer: b — 2 and 3  
   explanation: Semaphores are used in deadlock avoidance by using them during interprocess communication. It is used to solve the problem of synchronization among processes.

5. **Peterson's algorithm is the solution of which of the following problem.** *[nipu bhai mcq 561]*  
   (a) Deadlock  
   (b) Mutual exclusion  
   (c) Trashing  
   (d) Paging

   answer: b — Mutual exclusion  
   explanation: Peterson's algorithm restricts process entry. It ensures that the concurrent processes will enter alternatively into critical section. So, also solving problem of mutual exclusion.

6. **Semaphore is used for:** *[nipu bhai mcq 585]*  
   (a) Memory management  
   (b) Process synchronization  
   (c) Paging  
   (d) File handling

   answer: b — Process synchronization  
   explanation: Semaphores are used for process synchronization to avoid race conditions, ensuring that processes do not concurrently access shared resources.

7. **Critical section is used to:** *[nipu bhai mcq 586]*  
   (a) Access memory  
   (b) Handle interrupts  
   (c) Avoid race conditions  
   (d) Increase speed

   answer: c — Avoid race conditions  
   explanation: The critical section problem arises when processes access shared resources. Proper synchronization is required to avoid data corruption.

8. **In operating systems, a semaphore is:** *[nipu bhai mcq 588]*  
   (a) A type of malware  
   (b) A signal mechanism  
   (c) A low-level programming language  
   (d) An I/O device driver

   answer: b — A signal mechanism  
   explanation: A semaphore is a synchronization tool used in operating systems to control access to shared resources by multiple processes or threads. Key points: It helps avoid race conditions and ensures mutual exclusion. Typically implemented as an integer variable with two atomic operations: Wait (P) – decrements the semaphore, may block the process. Signal (V) – increments the semaphore, may wake a waiting process.
