<!-- TOC START -->
**Table of Contents** — 7 subtopics · 69 questions

MCQ **practice questions** for **Operating System**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [OS Concepts & Multiprogramming (21)](#os-concepts--multiprogramming-21)
- [Process Management & Scheduling (17)](#process-management--scheduling-17)
- [Deadlock (14)](#deadlock-14)
- [Virtual Memory & Paging (9)](#virtual-memory--paging-9)
- [Process Synchronization (4)](#process-synchronization-4)
- [File Systems & Disk Management (2)](#file-systems--disk-management-2)
- [Linux/UNIX Commands & Administration (2)](#linuxunix-commands--administration-2)

<!-- TOC END -->

---

## OS Concepts & Multiprogramming (21)



1. **What is the full form of OSI?** *[nipu bhai mcq 487]*  
   (a) optical service implementation  
   (b) open service Internet  
   (c) open system interconnection  
   (d) operating system interface

   answer: c — open system interconnection  
   explanation: OSI is the abbreviation for Open System Interconnection. OSI model provides a structured plan on how applications communicate over a network, which also helps us to have a structured plan for troubleshooting. It is recognized by the ISO as the generalized model for computer network i.e. it can be modified to design any kind of computer network.

2. **______ is software that is installed using an internet connection or they come by-default with operating systems.** *[nipu bhai mcq 517]*  
   (a) Hardware Firewall  
   (b) Software Firewall  
   (c) Stateful Inspection Firewall  
   (d) Microsoft Firewall

   answer: b — Software Firewall  
   explanation: Software firewalls are those kinds of firewalls that are installed in the system using internet connection as we install normal applications and update them. Some operating system vendors provide default firewalls with their operating systems.

3. **What is an operating system?** *[nipu bhai mcq 542]*  
   (a) interface between the hardware and application programs  
   (b) collection of programs that manages hardware resources  
   (c) system service provider to the application programs  
   (d) all of the mentioned

   answer: d — all of the mentioned  
   explanation: An Operating System acts as an intermediary between user/user applications/application programs and hardware. It is a program that manages hardware resources. It provides services to application programs.

4. **How many types of the operating system are there?** *[nipu bhai mcq 542]*  
   (a) 3  
   (b) 8  
   (c) 7  
   (d) 6

   answer: c — 7  
   explanation: Mainly there are 7 types of operating systems: Batch OS, Multitasking OS, Multiprocessing OS, Real-time OS, Distributed OS, Network OS, and mobile OS.

5. **Which of the following is the feature of the operating system?** *[nipu bhai mcq 542]*  
   (a) Error detection aids  
   (b) Control over system performance  
   (c) Job Accounting, Coordination between other software and users  
   (d) All of the above

   answer: d — All of the above  
   explanation: Error detection aids, Control over system performance, Job accounting, Coordination between other software and users, Process management, Memory management, etc are some of the common features of the operating system.

6. **The software that contains the core components of the operating system is called** *[nipu bhai mcq 543]*  
   (a) Controller  
   (b) Root  
   (c) Kernel  
   (d) None of the above

   answer: c — Kernel  
   explanation: Kernel contains the core component of OS like process management, network management, memory management etc.

7. **When a computer is switched on, where is the operating system loaded?** *[nipu bhai mcq 543]*  
   (a) BIOS  
   (b) ROM  
   (c) POST  
   (d) RAM

   answer: d — RAM  
   explanation: When a computer is switched on, the ROM leads the BIOS system and OS is loaded and put into the RAM, computer's main memory.

8. **The Operating System is responsible for** *[nipu bhai mcq 543]*  
   (a) controlling peripheral devices such as monitor, printers, disk drives  
   (b) providing an interface that allows users to choose programs to run/manipulate files  
   (c) manage users' files on disk  
   (d) All of the above

   answer: d — All of the above  
   explanation: Device management, file management, IO system management are amongst some of the responsibilities of OS

9. **Which of the following operating system does not interact with the computer directly, in fact in this operating system each user prepares his job in an offline device and submits it to the computer?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: a — Batch Operating system  
   explanation: In a Batch Operating System, users do not interact with the computer directly. Instead, they prepare their jobs (programs + data) on punched cards or magnetic tapes (offline devices). These jobs are then submitted in batches to the computer operator, who runs them one after another without user interaction.

10. **____ Operating system is a technique that enables many people, located at various terminals, to use a particular computer system at the same time?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: c — Time-sharing Operating System  
   explanation: Time-sharing Operating System is a technique that enables many people, located at various terminals, to use a particular computer system at the same time; it is shared among different users.

11. **Which of the following Operating systems use multiple central processors to serve multiple real-time applications and multiple users?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

   answer: d — Distributed Operating System  
   explanation: Distributed Operating systems use multiple central processors to serve multiple real-time applications and multiple users.

12. **____ is the heart of an operating system?** *[nipu bhai mcq 544]*  
   (a) Software  
   (b) Programs  
   (c) CPU  
   (d) Kernel

   answer: d — Kernel  
   explanation: The kernel is the central, fundamental part of an operating system. It's the core component that manages the most critical functions of the computer, acting as a bridge between the software and the hardware.

13. **In a multiprogramming environment** *[nipu bhai mcq 545]*  
   (a) The processor executes more than process at a time one  
   (b) The programs are developed by more then one person  
   (c) More than one process resides in the memory  
   (d) A single user can execute many programs at the same time

   answer: c — More than one process resides in the memory  
   explanation: Multiprogramming environment means processor is executing multiple processes simultaneously by continuously switching between one-another. Therefore, multiple processes should reside in memory. However, processor can't executes more than one process at a time.

14. **In a time-sharing operating system, when the time slot given to a process is completed, the process goes from the RUNNING state to the** *[nipu bhai mcq 545]*  
   (a) BLOCKED state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

   answer: b — READY state  
   explanation: i) In time-sharing OS, each process gets a time slice (quantum). ii) When that time slot is over, the process is not finished, but the CPU is taken away. iii) The process goes back to the READY state, waiting for its next turn on the CPU. If the process requested I/O would it go to the BLOCKED state, if it completed execution would it go to TERMINATED.

15. **Distributed systems should** *[nipu bhai mcq 553]*  
   (a) Meet prescribed time constraints  
   (b) Aim better resource sharing  
   (c) Aim better system utilization  
   (d) Aim low system overhead

   answer: b — Aim better resource sharing  
   explanation: Distributed operating looks to its users like an ordinary centralized operating system but runs on multiple, independent Central Processing Units (CPUs). So, better resource sharing is must for successful operating of such operating systems.

16. **Which of the following is not a function of operating system?** *[nipu bhai mcq 553]*  
   (a) Process management  
   (b) Device management  
   (c) Network management  
   (d) Power management

   answer: c — Network management  
   explanation: Network management is handled by network software and services, not by the core of the operating system. Process, device and power management are all OS functions.

17. **When more than one processes are running concurrently on a system** *[nipu bhai mcq 553]*  
   (a) Batched system  
   (b) Real-time system  
   (c) Multi programming system  
   (d) Multiprocessing system

   answer: c — Multi programming system  
   explanation: A multiprogramming system is an operating system concept that allows more than one process to reside in the main memory at the same time. The operating system's job scheduler switches between these processes, giving each one a turn to use the CPU. While it's not true simultaneous execution (unless the system has multiple CPUs), it creates the illusion of concurrency by keeping the CPU busy whenever one process is waiting for an I/O operation. This maximizes CPU utilization and overall system throughput.

18. **Consider the following statements:** *[nipu bhai mcq 554]*  
   S1: The OS is designed to maximize the resource utilization.
   S2: The control program manages the system programs.
   Which of the above statements is/are true?

   (a) S1 is true S2 is false  
   (b) S2 is true and S1 is false  
   (c) Both S1 and S2 are true.  
   (d) Both S1 and S2 are false

   answer: a — S1 is true S2 is false  
   explanation: Maximizing the resource utilization and throughput are primary objectives of an operating system by creating ant environment in which you can run other programs. Control program is a program that enhances operating system by creating ant environment in which you can run other programs. Control programs are also called operating environments.

19. **Critical region is** *[nipu bhai mcq 560]*  
   (a) A part of the operating system which is not allowed to be accessed by any process.  
   (b) A set of instructions that access common shared resource which exclude one another in time.  
   (c) The portion of the main memory which can be accessed only by one process at a time.  
   (d) None of these

   answer: b — A set of instructions that access common shared resource which exclude one another in time.  
   explanation: Critical region is a set of instructions that access common shared resource which exclude one another in time. Critical region is primarily centred on the usage of global shared resources (or variables) among the processes.

20. **Kernel is** *[nipu bhai mcq 560]*  
   (a) Considered as the critical part of the operating system.  
   (b) The software which monitors the operating system.  
   (c) The set of primitive functions upon which the rest of operating system functions are built up.  
   (d) None of the above

   answer: c — The set of primitive functions upon which the rest of operating system functions are built up.  
   explanation: Kernel is the set of primitive functions upon which the rest of operating system functions are built up.

21. **Supervisor call** *[nipu bhai mcq 560]*  
   (a) is a call made by the supervisor of the system.  
   (b) is a call with control functions.  
   (c) are privileged calls that are used to perform resource management functions, which are controlled by the operating system.  
   (d) as a call made by someone working in root directory.

   answer: c — are privileged calls that are used to perform resource management functions, which are controlled by the operating system.  
   explanation: In computers, especially IBM mainframes, a supervisor call (SVC) is a processor instruction that directs the processor to pass control of the computer to the operating systems supervisor program.

## Process Management & Scheduling (17)

1. **Round robin scheduling falls under the category of ___** *[nipu bhai mcq 552]*  
   (a) Non-preemptive scheduling  
   (b) Preemptive scheduling  
   (c) All of the mentioned  
   (d) None of the mentioned

   answer: b — Preemptive scheduling  
   explanation: Round Robin is preemptive: when the time quantum expires the running process is pushed back to the ready queue whether or not it has finished.

2. **Consider the 3 processes, P1, P2 and P3 shown in the table.** *[nipu bhai mcq 552]*  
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

3. **What is PCB (Process control block)?** *[nipu bhai mcq 554]*  
   (a) A PCB just contains the information of terminated processes  
   (b) A PCB just contains information about new processes  
   (c) A PCB contains the information of processes that are in waiting for the state  
   (d) A PCB contains information about the process, i.e. registers

   answer: d — A PCB contains information about the process, i.e. registers  
   explanation: A PCB contains information about the process, i.e. registers

4. **Process Control Block (PCB) of all running process reside in which of the following?** *[nipu bhai mcq 554]*  
   (a) RAM  
   (b) Hard disk  
   (c) Cache  
   (d) None of these

   answer: a — RAM  
   explanation: PCB, containing all important information about the process always reside in RAM or main memory

5. **Match List-I with List-II select the correct answer using the codes given below the lists:** *[nipu bhai mcq 555]*  
   | List-I | List-II |
   |---|---|
   | A. Run→ ready | 1. Not possible |
   | B. Run→blocked | 2. When a process terminates itself |
   | C. Blocked→run | 3. When a process time quantum expires |
   | D. Run →terminated | 4. When a process issues an input/output request |
   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | 1 | 4 | 3 | 2 |
   | (b) | 2 | 1 | 3 | 4 |
   | (c) | 3 | 4 | 1 | 2 |
   | (d) | 1 | 4 | 3 | 2 |


   answer: c  
   explanation: When a process issues an input/output request then it goes from running state to blocked state. When a process terminates itself it goes from running state to terminate state. A process cannot go to running state after completing its I/O, it most go to ready state.

6. **Starvation can be avoided by which of the following statements:** *[nipu bhai mcq 555]*  
   1. By using shortest job first resource allocation policy.
   2. By using first-come, first serve resource allocation policy.

   (a) 1 only  
   (b) 2 only  
   (c) 1 and 2 only  
   (d) None of the above

   answer: b — 2 only  
   explanation: Starvation can be avoided either by using round- robin policy or FCFS policy, By using SJF starvation is not avoided. Because there may be case that shortest jobs keeps on coming and causing starvation for a large job.

7. **Suppose a system contains n processes and system uses the round robin algorithm for CPU scheduling then which data structure is best suited ready queue of the processes.** *[nipu bhai mcq 555]*  
   (a) Stack  
   (b) Queue  
   (c) Circular queue  
   (d) Tree

   answer: c — Circular queue  
   explanation: In round robin policy each process has allotted fix time quantum, after its time quantum is over it goes to tail of the ready queue if not completed. Hence it act as a circular queue implementation.

8. **If a system contains CPU bound processes then which of the following scheduling algorithm produces maximum efficiency of the CPU.** *[nipu bhai mcq 555]*  
   (a) FIFO  
   (b) Round robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  
   explanation: Throughput is directly proportional to number of processes completed in a given amount of time. Since, SJF will schedule are short jobs first, means more number of jobs will be completed in the given time, will give the maximum throughput.

9. **The time interval between the time of submission of a process to the time of completion of at process is known as which of the following?** *[nipu bhai mcq 555]*  
   (a) Waiting time  
   (b) Response time  
   (c) Turn around time  
   (d) None of these

   answer: c — Turn around time  
   explanation: Turnaround time is the time interval between the first submission of process to the completion of process.

10. **The jobs are assumed to have arrived at time 0 and in the order p, q, r, s, t. Calculate the departure time for job p if scheduling is round- robin with time slice of 1.** *[nipu bhai mcq 556]*  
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

11. **Below process arrive in the order P1, P2, P3 and are served in FCFS order. The average turn around and average waiting time is______ time is______** *[nipu bhai mcq 556]*  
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

12. **Consider the following performance table for FCFS scheduling For this batch of processes, the throughout with be------** *[nipu bhai mcq 557]*  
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

13. **Consider we have four processes P1, P2, P3 and P4 and consider the following table. Consider the a < b < c < d where a, b, c and d is the execution time of P1, P2, P3 and P4 respectively** *[nipu bhai mcq 557]*  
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

14. **Which of the following Statement is TRUE for Shortest-Job-First Scheduling** *[nipu bhai mcq 558]*  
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

15. **Match List-I and List-II and select correct answer using codes given below:** *[nipu bhai mcq 558]*  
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

16. **A thread** *[nipu bhai mcq 560]*  
   (a) is a light weight process where the context switching is low  
   (b) is light weight process where the context a switching is high  
   (c) is used to speed up paging  
   (d) None of the above

   answer: b — is light weight process where the context a switching is high  
   explanation: A thread is a lightweight process: threads of the same process share code, data and open files, so switching between them saves far less and costs far less than a full process context switch.

17. **Banker's Algorithm works only if:** *[nipu bhai mcq 563]*  
   (a) Resources are unlimited  
   (b) Maximum resource need is known  
   (c) CPU scheduling is preemptive  
   (d) Paging is used

   answer: b — Maximum resource need is known  
   explanation: The Banker's Algorithm needs each process to declare in advance the maximum resources it may ever need; without that it cannot tell whether a state is safe.

## Deadlock (14)

1. **Banker's Algorithm is used for:** *[nipu bhai mcq 563]*  
   (a) Deadlock prevention  
   (b) Deadlock detection  
   (c) Deadlock avoidance  
   (d) Deadlock recovery

   answer: c — Deadlock avoidance  
   explanation: The Banker's Algorithm is deadlock avoidance: before granting a request it checks whether the system would still be in a safe state, and refuses the grant if not.

2. **Which condition indicates a safe state?** *[nipu bhai mcq 563]*  
   (a) All resources are free  
   (b) Deadlock exists  
   (c) Safe sequence exists  
   (d) Starvation occurs

   answer: c — Safe sequence exists  
   explanation: A state is safe when a safe sequence exists - an order in which every process can be given what it still needs and run to completion. Free resources alone do not make a state safe.

3. **Necessary conditions for deadlock are** *[nipu bhai mcq 564]*  
   (a) Non-preemption and circular wait  
   (b) Mutual exclusion and partial allocation  
   (c) Both (a) and (b)  
   (d) None of the above

   answer: c — Both (a) and (b)  
   explanation: For deadlock four necessary condition are to be met (i) Mutual exclusion (ii) Non-preemption (iii) Circular wait (iv) Partial allocation [Bounded waiting]

4. **Which of the following statements is not true?** *[nipu bhai mcq 564]*  
   (a) Deadlock can never occur if resources canbe shared by competing processes.  
   (b) Deadlock can never occur if resources must be requested in the same order by processes.  
   (c) The Banker's algorithm for avoiding deadlock requires knowing resource requirements in advance  
   (d) If the resource allocation graph depicts a cycle then deadlock has certainly occured.

   answer: b — Deadlock can never occur if resources must be requested in the same order by processes.  
   explanation: Deadlock can't take place if resources must be requested in same order by process. For deadlock, circular wait is a must condition.

5. **A process must be holding at least one resource and waiting to acquire additional resources that are currently being held by other processes. This condition for deadlock is known as ________.** *[nipu bhai mcq 564]*  
   (a) Mutual Exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

   answer: b — Hold and wait  
   explanation: Hold and wait means a process is holding at least one resource while waiting for more resources that are currently allocated to other processes — exactly as described in your question.

6. **Which of the following resources can cause deadlock?** *[nipu bhai mcq 564]*  
   (a) files  
   (b) printers  
   (c) shared programs  
   (d) all of the above

   answer: b — printers  
   explanation: Files and programs can be shared but printer can't be shared. It can only print one thing at a time.

7. **Minimum number of processes required for deadlock is** *[nipu bhai mcq 565]*  
   (a) 0  
   (b) 1  
   (c) 2  
   (d) None of these

   answer: c — 2  
   explanation: For deadlock, minimum number of process required = 2.

8. **Dijkstra's banking algorithm in an operating system performs** *[nipu bhai mcq 565]*  
   (a) Deadlock avoidance  
   (b) Deadlock recovery  
   (c) Mutual exclusion  
   (d) Context switching

   answer: a — Deadlock avoidance  
   explanation: Banker's algorithm resources will only be allocated if system will remain in safe state (deadlock can't occur if system is in safe state), so performing deadlock avoidance.

9. **To avoid deadlock ________.** *[nipu bhai mcq 565]*  
   (a) There must be a fixed number of resources to allocate  
   (b) Resource allocation must be done only once  
   (c) All deadlocked processes must be aborted  
   (d) The inversion technique can be used

   answer: a — There must be a fixed number of resources to allocate  
   explanation: In deadlock avoidance (e.g., using the Banker's Algorithm), the system needs to know the fixed total number of each resource type available so it can decide whether granting a request will lead to a safe or unsafe state.

10. **Which of the following approach is used to recover a process from deadlock?** *[nipu bhai mcq 565]*  
   (a) Preempt resources  
   (b) Terminate one or more processes involved in the deadlock  
   (c) Inform the system operator, and allow him/her to take a manual intervention  
   (d) All of the above

   answer: d — All of the above  
   explanation: Preempt resources, terminate one or more processes involved in the deadlock, Inform the system operator, and allow him/her to take manual intervention all these approaches to recover from deadlock.

11. **Suppose we have a system in which processes is in hold and wait condition then which of the following approach prevent the deadlock.** *[nipu bhai mcq 565]*  
   (a) Request all resources initially  
   (b) Spool everything  
   (c) Take resources away  
   (d) Order resources numerically

   answer: a — Request all resources initially  
   explanation: To ensure that deadlock will not occur in a system in which processes are in HOLD and WAIT condition, a process requires to request all resources before it begins execution, or allow process to request resources only when the process has no other resources already allocated.

12. **An operating system makes use of Banker's algorithm to allocate 12 printers. Printers will be allocated to a process requesting them only if there are enough available printers to allow it to run to completion.** *[nipu bhai mcq 565]*  
   User 1 using 7 printers and will need at most a total of 10 printers.
   User 2 is using 1 printer and will need at most 4 printers. User 3 is using 2 printers and will need at most 4 printers. Each user is currently requesting 1 more printer. Which of the following is true?

   (a) The operating system will grant a printer to User 1 only.  
   (b) The operating system will grant a printer to User 2 only.  
   (c) The operating system will grant a printer to User 3 only.  
   (d) The operating system will not grant any more printers until some are relinquished.

   answer: c — The operating system will grant a printer to User 3 only.  
   explanation: Total printers = 12 Printers allocated to user 1, user 2 and user 3 are 7, 1 and 2 respectively | Users | Allocated | Max needed | Needed | Availability | |---|---|---|---|---| | V1 | 7 | 10 | 3 | 2 | | V2 | 1 | 4 | 3 | | | V3 | 2 | 4 | 2 | | So, only safest sequence is V, first then either V, or V So, operating system will grant printer to user 3 only

13. **A state is safe if the system can allocate resources to each process (up to its maximum) in some order and still avoid deadlock, which of the following is/are true** *[nipu bhai mcq 566]*  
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

14. **Which of the following is NOT true of deadlock prevention and deadlock avoidance schemes?** *[nipu bhai mcq 566]*  
   (a) In deadlock prevention, the request y resulting resources is always granted if the state is safe.  
   (b) In deadlock avoidance, the request for resources is always granted if the resulting state is safe.  
   (c) Deadlock avoidance is less restrictive than deadlock prevention.  
   (d) Deadlock avoidance requires knowledge of resource requirements a priori

   answer: a — In deadlock prevention, the request y resulting resources is always granted if the state is safe.  
   explanation: Deadlock prevention scheme handles the deadlock by confirms that either of the four necessary condition for deadlock doesn't occur. Hence a resource request may not be granted even if the resulting state is safe.

## Virtual Memory & Paging (9)




1. **Establishing a virtual "connection" is functionally equivalent to** *[nipu bhai mcq 471]*  
   (a) Placing a telephone call prior to a conversation  
   (b) Connecting a virtual memory  
   (c) Physically connecting a DTE and DCE  
   (d) None of the above

   answer: a — Placing a telephone call prior to a conversation  
   explanation: Establishing a virtual "connection" is functionally equivalent to placing a telephone call prior to a conversation.

2. **Consider the following statement regarding IP. Fragmentation.** *[nipu bhai mcq 477]*  
   S1 : At the sender host fragmentation is not required.
   S2 : In case of Ethernet the maximum data/payload after fragmentation is 1500 Bytes.
   Which is/are correct option.

   (a) S1 Correct  
   (b) S2 Incorrect  
   (c) S1 Incorrect  
   (d) S2 Correct

   answer: a, b  
   explanation: S1 is correct: the sending host usually sizes its datagram to the path MTU, so no fragmentation is needed there. S2 is incorrect because 1500 bytes is the Ethernet MTU for the whole payload, not a figure that applies after fragmentation. So the true options are 'S1 Correct' and 'S2 Incorrect'.

3. **Which layer is responsible for process to process delivery in a general network model?** *[nipu bhai mcq 489]*  
   (a) session layer  
   (b) data link layer  
   (c) transport layer  
   (d) network layer

   answer: c — transport layer  
   explanation: The role of Transport layer (Layer 4) is to establish a logical end to end connection between two systems in a network. The protocols used in Transport layer is TCP and UDP. The transport layer is responsible for segmentation of the data. It uses ports for the implementation of process-to-process delivery.

4. **Which of the following is false for ECB mode of operation?** *[nipu bhai mcq 529]*  
   i) The Plain text is broken into blocks of size 128 bytes
   ii) Blocks can be swapped, repeated, replaced without recipient noticing
   iii) Good for short data
   iv) Encryption of each block is done separately using a randomly generated key for each block

   (a) i) only  
   (b) ii) and iii)  
   (c) i) and iv)  
   (d) i) ii) and iv)

   answer: c — i) and iv)  
   explanation: i) False because the block size is not necessarily 128 bytes; standard AES blocks are 128 bits (16 bytes). iv) False because ECB uses the same key for all blocks, not a randomly generated key for each block. ii) True: ECB is vulnerable to block swapping or repetition. iii) True: Good for short data, not for large repetitive patterns.

5. **Which of the following is an example of a SPOOLED device?** *[nipu bhai mcq 545]*  
   (a) The terminal used to enter the input data for a program being executed.  
   (b) The secondary memory device in a virtual memory system.  
   (c) A line printer used to print the output of a no. of Jobs.  
   (d) One tries to divide a number by 0

   answer: c — A line printer used to print the output of a no. of Jobs.  
   explanation: Spool means simultaneous peripheral operations on line, a printer is a spooling device.

6. **Example 1: Determine the page faults when FIFO is applied to the following string with 3 frames 2, 4, 3, 1, 5, 3, 2, 5, 3, 1, 4, 2** *[nipu bhai mcq 569]*  
   ![FIFO page fault table](images/os-p569-q85-fifo-page-fault-table.jpg)

   (a) 10  
   (b) 12  
   (c) 9  
   (d) 7

   answer: a — 10  
   explanation: So, 10 page faults.

7. **Virtual memory is** *[nipu bhai mcq 570]*  
   (a) An extremely large main memory  
   (b) An extremely large secondary memory  
   (c) An illusion of an extremely large memory  
   (d) A type of memory used in super computers

   answer: c — An illusion of an extremely large memory  
   explanation: Virtual memory does not exists physically in the memory system, it just gives an illusion of an extremely large memory.

8. **Page fault occurs when** *[nipu bhai mcq 570]*  
   (a) The page is corrupted by application software  
   (b) The page is in main memory  
   (c) The page is not in main memory  
   (d) The tries to divide a number by 0

   answer: c — The page is not in main memory  
   explanation: Page fault occurs when required page that is to be needed is not found in the main memory. When the page is found in the main memory it is called page hit, otherwise miss.

9. **Which of the following page replacement algorithms suffers from Belady's Anomaly?** *[nipu bhai mcq 570]*  
   (a) Optimal replacement  
   (b) LRU  
   (c) FIFO  
   (d) Both optimal replacement and FIFO

   answer: c — FIFO  
   explanation: FIFO suffers Belady's Anomaly: giving it more frames can raise the number of page faults. LRU and optimal replacement are stack algorithms and never behave that way.

## Process Synchronization (4)

1. **----is a high level abstraction over semaphore.** *[nipu bhai mcq 560]*  
   (a) Shared memory  
   (b) Message passing  
   (c) Monitor  
   (d) Mutual exclusion

   answer: c — Monitor  
   explanation: A monitor is the high-level abstraction built over semaphores: it bundles the shared data with the procedures that touch it and lets only one process inside at a time, so the programmer does not place wait and signal by hand.

2. **At a particular time, the value of a counting semaphore is 10. It will become 7 after** *[nipu bhai mcq 560]*  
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

3. **Semaphores are used to solve the problem of** *[nipu bhai mcq 561]*  
   1. Race condition
   2. Process synchronization
   3. Mutual exclusion

   (a) 1 and 2  
   (b) 2 and 3  
   (c) All of the above  
   (d) None of the above

   answer: b — 2 and 3  
   explanation: Semaphores are used in deadlock avoidance by using them during interprocess communication. It is used to solve the problem of synchronization among processes.

4. **Peterson's algorithm is the solution of which of the following problem.** *[nipu bhai mcq 561]*  
   (a) Deadlock  
   (b) Mutual exclusion  
   (c) Trashing  
   (d) Paging

   answer: b — Mutual exclusion  
   explanation: Peterson's algorithm restricts process entry. It ensures that the concurrent processes will enter alternatively into critical section. So, also solving problem of mutual exclusion.

## File Systems & Disk Management (2)


1. **Which cryptography approach is most often used by today's internet businesses and users?** *[nipu bhai mcq 527]*  
   (a) Public key infrastructure  
   (b) Output feedback  
   (c) Encrypting File System  
   (d) Single sign-on

   answer: a — Public key infrastructure  
   explanation: PKI uses asymmetric cryptography (public and private keys) for secure communication, authentication, and digital signatures. Widely used for SSL/TLS, e-commerce, email encryption.

2. **Time sharing provides** *[nipu bhai mcq 554]*  
   (a) Disk management  
   (b) File system management  
   (c) Concurrent execution  
   (d) All of the above

   answer: c — Concurrent execution  
   explanation: Time sharing lets several users' jobs run seemingly at once by switching the CPU between them quickly, which is concurrent execution. Disk and file management exist with or without time sharing.

## Linux/UNIX Commands & Administration (2)

1. **Which of the following is not a network operating system?** *[nipu bhai mcq 544]*  
   (a) Mac OS X  
   (b) Novell Netware  
   (c) BSD  
   (d) Oracle

   answer: d — Oracle  
   explanation: Mac OS X → It's a general-purpose operating system (based on Unix), not specifically designed as a Network OS. Novell NetWare → This is a Network Operating System (NOS), used widely in the 80s/90s for file and print sharing. BSD (Berkeley Software Distribution) → A Unix-based system, it has strong networking features, often considered as a network OS. Oracle → It's a Database Management System (DBMS), not an operating system at all.

2. **Which of the following are single-user operating system?** *[nipu bhai mcq 544]*  
   (a) DOS  
   (b) Unix  
   (c) Linux  
   (d) Windows

   answer: a — DOS  
   explanation: DOS → Single-user, single-task Unix → Multi-user, multitasking Linux → Multi-user, multitasking Windows → Single-user interface but multitasking (multi-user in some versions like Windows Server)
