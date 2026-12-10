<!-- TOC START -->
**Table of Contents** — 6 subtopics · 245 questions

MCQ **practice questions** for **Operating System** — questions and options only. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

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

2. **If a time quantum used in round-robin preemptive CPU scheduling is allowed to grow too large, the algorithm degenerates to:** *[nipu bhai mcq clouditorg exam]*  
   (a) Shortest-Job-First (SJF)  
   (b) Shortest-Time-Remaining (STR)  
   (c) Job Exclusion (JBE)  
   (d) First-Come-First-Served (FCFS)

3. **Which CPU scheduling algorithm uses a time quantum?** *[nipu bhai mcq clouditorg exam]*  
   (a) First Come First Served  
   (b) Shortest Job First  
   (c) Priority scheduling  
   (d) Round Robin

4. **A process that has all the resources it needs and is waiting only to be assigned the CPU is in which state?** *[nipu bhai mcq clouditorg exam]*  
   (a) New  
   (b) Waiting  
   (c) Terminated  
   (d) Ready

5. **A running process moves to the Waiting state when it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Requests an I/O operation or waits for an event  
   (b) Is admitted into the system  
   (c) Is selected by the scheduler dispatch  
   (d) Finishes its execution

6. **Information such as process ID, process state, priority and program counter is stored in the:** *[nipu bhai mcq clouditorg exam]*  
   (a) Page table  
   (b) File Allocation Table  
   (c) Process Control Block (PCB)  
   (d) Frame table

7. **Which statement is TRUE when comparing threads with processes?** *[nipu bhai mcq clouditorg exam]*  
   (a) Threads take more time to create than processes  
   (b) Threads of the same process share code, data and files  
   (c) Context switching between threads is slower than between processes  
   (d) Threads are heavyweight while processes are lightweight

8. **In UNIX, a child process that has terminated but whose exit status has not yet been read by its parent is called a(n):** *[nipu bhai mcq clouditorg exam]*  
   (a) Orphan process  
   (b) Daemon process  
   (c) Zombie process  
   (d) Sleeping process

9. **After the short-term scheduler selects a process, which module actually gives that process control of the CPU?** *[nipu bhai mcq clouditorg exam]*  
   (a) Dispatcher  
   (b) Loader  
   (c) Spooler  
   (d) Linker

10. **Which scheduling criterion is defined as the number of processes completed per unit time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Turnaround time  
   (b) Response time  
   (c) Throughput  
   (d) Waiting time

11. **The maximum number of processes that can be in Ready state for a computer system with n CPUs is** *[nipu bhai mcq clouditorg exam]*  
   (a) n  
   (b) n^2  
   (c) 2n  
   (d) Independent of n

12. **If the time quantum of round-robin scheduling becomes very large, the algorithm degenerates into** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) First-Come-First-Served (FCFS)  
   (b) Priority scheduling  
   (c) Shortest Job First  
   (d) Shortest Time Remaining

13. **Four processes arrive at time 0 with CPU bursts 6, 8, 7 and 3. The average waiting time under SJF is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 7  
   (b) 6  
   (c) 9  
   (d) 8

14. **What is turn around time (rounding to the nearest hundredth) for process 'B'?** *[nipu bhai mcq 557]*  
   (a) 7  
   (b) 11  
   (c) 15  
   (d) None of the above

15. **What is the average turn around time (rounding to the nearest hundredth)** *[nipu bhai mcq 557]*  
   (a) 9  
   (b) 9.50  
   (c) 10.5  
   (d) None of the above

16. **Mutual exclusion problem occurs** *[nipu bhai mcq 561]*  
   (a) Between two disjoint processes that do not interact.  
   (b) Among processes that share resources.  
   (c) Among processes that do not use the same resource.  
   (d) None of the above

17. **The main function of shared memory is to** *[nipu bhai mcq 572]*  
   (a) Use primary memory efficiently  
   (b) Do intra process communication  
   (c) Do inter process communication  
   (d) None of these

18. **CPU-bound process spends more time in:** *[nipu bhai mcq 586]*  
   (a) I/O  
   (b) Memory  
   (c) CPU  
   (d) Disk

19. **The bounded buffer problem is also known as ________** *[nipu bhai mcq 589]*  
   (a) Readers–Writers problem  
   (b) Dining–Philosophers problem  
   (c) Producer–Consumer problem  
   (d) None of the mentioned

20. **Which of the following system calls does not return control to the calling point, on termination?** *[nipu bhai mcq 590]*  
   (a) fork  
   (b) exec  
   (c) ioctl  
   (d) longjmp

21. **Concurrent processes are processes that** *[nipu bhai mcq 545], [nipu bhai mcq 590]*  
   (a) Do not overlap in time  
   (b) Overlap in time  
   (c) Are executed by a processor at the same time  
   (d) None of the above

22. **Context switching involves:** *[nipu bhai mcq 585]*  
   (a) Changing files  
   (b) Kernel to user switch  
   (c) Saving/restoring CPU state  
   (d) Ending processes

23. **Which causes context switching?** *[nipu bhai mcq 586]*  
   (a) File creation  
   (b) I/O completion  
   (c) CPU burst ends  
   (d) All of the above

24. **I/O-bound process spends more time in:** *[nipu bhai mcq 586]*  
   (a) CPU  
   (b) I/O  
   (c) RAM  
   (d) Cache

25. **Suppose that a process is in 'BLOCKED' state waiting for some I/O service. When the service is completed, it goes to the** *[nipu bhai mcq 545]*  
   (a) RUNNING state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

26. **The processes that are residing in main memory and are ready and waiting to execute are kept on a list called ________** *[nipu bhai mcq 584]*  
   (a) job queue  
   (b) ready queue  
   (c) execution queue  
   (d) process queue

27. **Ready queue contains:** *[nipu bhai mcq 585]*  
   (a) Blocked processes  
   (b) Terminated processes  
   (c) I/O-bound processes  
   (d) Ready-to-run processes

28. **Bounded capacity and Unbounded capacity queues are referred to as ________** *[nipu bhai mcq 590]*  
   (a) Programmed buffering  
   (b) Automatic buffering  
   (c) User defined buffering  
   (d) No buffering

29. **If a system contains n processors and n processes then what will be maximum and minimum processes in running state respectively.** *[nipu bhai mcq 554]*  
   (a) n, n  
   (b) n, 0  
   (c) n², 0  
   (d) n², n²

30. **PCB stands for:** *[nipu bhai mcq 584]*  
   (a) Process Control Block  
   (b) Program Control Block  
   (c) Process Communication Block  
   (d) Printed Circuit Board

31. **A process is:** *[nipu bhai mcq 584]*  
   (a) An instance of a program in execution  
   (b) A set of instructions stored on disk  
   (c) The same as a thread  
   (d) A type of computer virus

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

33. **Processes can communicate with each other using ____ and ____.** *[nipu bhai mcq 580]*  
   (a) Shared Memory and Message Passing  
   (b) Shared Memory and Data controller  
   (c) DMA and DMA controller  
   (d) Devices drivers and other peripherals

34. **In preemptive scheduling:** *[nipu bhai mcq 585]*  
   (a) CPU is never taken  
   (b) Jobs run till completion  
   (c) CPU can be taken any time  
   (d) None

35. **Thread is:** *[nipu bhai mcq 585]*  
   (a) Process  
   (b) Lightweight process  
   (c) File pointer  
   (d) Interrupt

36. **Consider three CPU-intensive processes which required 10, 20 and 30 time units and arrives at times 0, 2 and 6 respectively. How many context switches are needed if the operating system implements a shortest remaining time first scheduling algorithm? Do not count the context switch at time 0 and at the end.** *[nipu bhai mcq 558]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

37. **What is a medium-term scheduler?** *[nipu bhai mcq 589]*  
   (a) It selects which process has to be brought into the ready queue  
   (b) It selects which process has to be executed next and allocates CPU  
   (c) It selects which process to remove from memory by swapping  
   (d) None of the mentioned

38. **In a time-sharing operating system, when the time slot given to a process is completed, the process goes from the RUNNING state to the** *[nipu bhai mcq 545]*  
   (a) BLOCKED state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

39. **Starvation occurs when:** *[nipu bhai mcq 585]*  
   (a) Process runs forever  
   (b) No CPU is assigned  
   (c) Process waits indefinitely  
   (d) CPU is overloaded

40. **Which of the following best defines the term 'process' in the context of an operating system?** *[nipu bhai mcq 588]*  
   (a) A program in execution  
   (b) A program in memory  
   (c) A request for system resources  
   (d) An instance of the OS kernel

41. **Round robin scheduling falls under the category of ___** *[nipu bhai mcq 552]*  
   (a) Non-preemptive scheduling  
   (b) Preemptive scheduling  
   (c) All of the mentioned  
   (d) None of the mentioned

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

43. **What is PCB (Process control block)?** *[nipu bhai mcq 554]*  
   (a) A PCB just contains the information of terminated processes  
   (b) A PCB just contains information about new processes  
   (c) A PCB contains the information of processes that are in waiting for the state  
   (d) A PCB contains information about the process, i.e. registers

44. **Process Control Block (PCB) of all running process reside in which of the following?** *[nipu bhai mcq 554]*  
   (a) RAM  
   (b) Hard disk  
   (c) Cache  
   (d) None of these

45. **Starvation can be avoided by which of the following statements:** *[nipu bhai mcq 555]*  
   1. By using shortest job first resource allocation policy.
   2. By using first-come, first serve resource allocation policy.

   (a) 1 only  
   (b) 2 only  
   (c) 1 and 2 only  
   (d) None of the above

46. **Suppose a system contains n processes and system uses the round robin algorithm for CPU scheduling then which data structure is best suited ready queue of the processes.** *[nipu bhai mcq 555]*  
   (a) Stack  
   (b) Queue  
   (c) Circular queue  
   (d) Tree

47. **If a system contains CPU bound processes then which of the following scheduling algorithm produces maximum efficiency of the CPU.** *[nipu bhai mcq 555]*  
   (a) FIFO  
   (b) Round robin  
   (c) SJF  
   (d) Priority

48. **The time interval between the time of submission of a process to the time of completion of at process is known as which of the following?** *[nipu bhai mcq 555]*  
   (a) Waiting time  
   (b) Response time  
   (c) Turn around time  
   (d) None of these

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

53. **Which of the following Statement is TRUE for Shortest-Job-First Scheduling** *[nipu bhai mcq 558]*  
   1. The SJF algorithm is a special case of the general priority-scheduling algorithm
   2. It can be implemented at the level of short-term CPU scheduling
   3. A non-preemptive SJF algorithm will allow the currently running process to finish its CPU burst
   4. A preemptive SJF algorithm will preempt the currently executing process

   (a) 1, 2, 4  
   (b) 1, 2, 3  
   (c) 1, 3, 4  
   (d) 1, 2, 3, 4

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

55. **A thread** *[nipu bhai mcq 560]*  
   (a) is a light weight process where the context switching is low  
   (b) is light weight process where the context a switching is high  
   (c) is used to speed up paging  
   (d) None of the above

56. **Which scheduling algorithm may lead to starvation?** *[nipu bhai mcq 584]*  
   (a) FCFS  
   (b) SJF  
   (c) Round Robin  
   (d) Multilevel Queue

57. **The primary difference between a process and a thread is:** *[nipu bhai mcq 584]*  
   (a) A thread is a part of a process  
   (b) A process is less resource-intensive  
   (c) Threads do not share resources  
   (d) All of the above

58. **Best for time-sharing systems:** *[nipu bhai mcq 585]*  
   (a) FCFS  
   (b) SJF  
   (c) Round Robin  
   (d) Priority

59. **Not a CPU scheduling algorithm:** *[nipu bhai mcq 585]*  
   (a) FCFS  
   (b) SJF  
   (c) LIFO  
   (d) Round Robin

60. **Starvation-free algorithm:** *[nipu bhai mcq 585]*  
   (a) SJF  
   (b) FCFS  
   (c) Priority  
   (d) Multilevel

61. **Dispatcher is responsible for:** *[nipu bhai mcq 585]*  
   (a) CPU allocation  
   (b) Disk scheduling  
   (c) Memory allocation  
   (d) Process creation

62. **Which of the following is a major disadvantage of the round-robin scheduling algorithm?** *[nipu bhai mcq 587]*  
   (a) Process starvation  
   (b) High CPU utilization  
   (c) High turnaround time for processes  
   (d) None of the above

63. **Which of the following scheduling algorithms is used in real-time systems?** *[nipu bhai mcq 588]*  
   (a) Round Robin  
   (b) Priority Scheduling  
   (c) FCFS  
   (d) SJF

64. **Which of the following is a feature of the "multilevel queue scheduling" algorithm?** *[nipu bhai mcq 588]*  
   (a) All processes are given equal priority  
   (b) Processes are divided into multiple queues based on priority  
   (c) Every process is executed in a round-robin fashion  
   (d) Processes are scheduled based on their CPU burst time

65. **Which is NOT a valid process state?** *[nipu bhai mcq 590]*  
   (a) New  
   (b) Ready  
   (c) Suspended  
   (d) Compiling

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

67. **Which system call creates the new process in Linux?** *[nipu bhai mcq 580]*  
   (a) Create  
   (b) Fork  
   (c) Exec  
   (d) Vfork

## Virtual Memory & Paging (59)

1. **Thrashing in an operating system refers to:** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) CPU overheating  
   (b) Excessive paging that degrades performance  
   (c) A deadlock between processes  
   (d) A virus attack

2. **Which memory management technique divides memory into fixed-size blocks?** *[nipu bhai mcq clouditorg exam]*  
   (a) Segmentation  
   (b) Paging  
   (c) Overlaying  
   (d) Swapping only

3. **The address generated by the CPU, which is mapped to a physical address at run time, is also known as a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Absolute address  
   (b) Virtual address  
   (c) Frame address  
   (d) Symbolic address

4. **Which hardware unit translates virtual addresses into physical addresses while a program is running?** *[nipu bhai mcq clouditorg exam]*  
   (a) Memory Management Unit (MMU)  
   (b) Arithmetic Logic Unit (ALU)  
   (c) DMA controller  
   (d) Program counter

5. **In paging, physical memory is divided into fixed-size blocks called ______, and logical memory is divided into blocks of the same size called ______.** *[nipu bhai mcq clouditorg exam]*  
   (a) pages, frames  
   (b) segments, pages  
   (c) sectors, tracks  
   (d) frames, pages

6. **In demand paging, the lazy swapper brings a page into memory:** *[nipu bhai mcq clouditorg exam]*  
   (a) Only when that page is actually needed  
   (b) All pages of the process at once, before execution  
   (c) Only pages that were modified  
   (d) In random order at fixed intervals

7. **Which page replacement algorithm replaces the page that has not been used for the longest period of time?** *[nipu bhai mcq clouditorg exam]*  
   (a) FIFO  
   (b) LRU  
   (c) Optimal  
   (d) MFU

8. **Why is the Optimal page replacement algorithm considered the best?** *[nipu bhai mcq clouditorg exam]*  
   (a) It is easiest to implement  
   (b) It uses past information  
   (c) It replaces the page that will not be used for the longest time in future  
   (d) It uses queue

9. **Which is a disadvantage of FIFO page replacement?** *[nipu bhai mcq clouditorg exam]*  
   (a) Uses future knowledge  
   (b) Suffers from Belady's Anomaly  
   (c) Always gives optimal result  
   (d) Requires stack implementation

10. **Paging divides memory into** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Variable-size blocks  
   (b) Fixed-size blocks  
   (c) Files  
   (d) Only two parts

11. **The reference string 7,0,1,2,0,3,0,4,2,3,0,3,2 is processed with 3 frames using LRU. The number of page faults is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 9  
   (b) 12  
   (c) 8  
   (d) 10

12. **TLB access 10 ns, memory access 80 ns, TLB hit ratio 90%. The effective memory access time is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 98 ns  
   (b) 81 ns  
   (c) 170 ns  
   (d) 90 ns

13. **32-bit virtual addresses, 8 KB pages, 4-byte page table entries, single-level page table. The page table size is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 4 MB  
   (b) 2 MB  
   (c) 512 KB  
   (d) 1 MB

14. **The first-fit. best-fit and the worst-fit algorithm can be used for** *[nipu bhai mcq 571]*  
   (a) Contiguous allocation of memory  
   (b) Linked allocation of memory  
   (c) Indexed allocation of memory  
   (d) All of the above

15. **____ Address is an actual location in main memory whereas ____ address is a reference to a memory location.** *[nipu bhai mcq 554]*  
   (a) Absolute address and physical address  
   (b) Physical address and virtual address  
   (c) Virtual address and logical address  
   (d) None

16. **Which of the following binding methods generated identical logical and physical addresses?** *[nipu bhai mcq 574]*  
   1. Compile time
   2. Load time
   3. Execution time

   (a) 1 and 2 only  
   (b) 1 and 3 only  
   (c) 2 and 3 only  
   (d) 3 only

17. **A system contains 16 MB of primary memory and fixed partitions, all of the size 65536 bytes What is the minimum number of bits needed in an entry in the process table to record all of the partitions.** *[nipu bhai mcq 574]*  
   (a) 8 bits  
   (b) 16 bits  
   (c) 32 bits  
   (d) 64 bits

18. **Consider an address of 16 bit, with 4 bit as segment number, then maximum possible segment size is** *[nipu bhai mcq 575]*  
   (a) 16  
   (b) 65536  
   (c) 4096  
   (d) 12

19. **Consider the 23 bit logical address specified as** *[nipu bhai mcq 576]*  
   | Segment | Page | Words |
   |---|---|---|
   | 5 bits | 9 bits | 9 bits- |
   The size of the largest segment is

   (a) 64 K words  
   (b) 128 K words  
   (c) 256 K words  
   (d) 512K words

20. **LRU stands for:** *[nipu bhai mcq 587]*  
   (a) Least Recently Used  
   (b) Least Repeated Use  
   (c) Last Reused  
   (d) Least Referenced Unit

21. **A FIFO replacement algorithm associates with each page the** *[nipu bhai mcq 570]*  
   (a) time it was brought into memory  
   (b) size of the page in memory  
   (c) page after and before it  
   (d) all of the mentioned

22. **If there are 32 segments, each of size 1 K bytes, then the logical address should have** *[nipu bhai mcq 572]*  
   (a) 13 bits  
   (b) 14 bits  
   (c) 15 bits  
   (d) 16 bits

23. **Consider a system with 80% hit ratio, 50 ns time search the associative registers, 750 ns to access memory. Find the effective access time.** *[nipu bhai mcq 575]*  
   (a) 640 ns  
   (b) 950 ns  
   (c) 310 ns  
   (d) 800 ns

24. **In pages memory, the page hit ratio is unity. The time required to access a page in primary memory is 20 ns, then the average time required to access page is** *[nipu bhai mcq 577]*  
   (a) 14 ns  
   (b) 20 ns  
   (c) 6 ns  
   (d) 10 ns

25. **The minimum number of page frames that must be allocated to a running process in a virtual memory environment is determined by ____________** *[nipu bhai mcq 586]*  
   (a) the instruction set architecture  
   (b) page size  
   (c) physical memory size  
   (d) number of processes in memory

26. **Example 1: Determine the page faults when FIFO is applied to the following string with 3 frames 2, 4, 3, 1, 5, 3, 2, 5, 3, 1, 4, 2** *[nipu bhai mcq 569]*  
   ![FIFO page fault table](images/os-p569-q85-fifo-page-fault-table.jpg)

   (a) 10  
   (b) 12  
   (c) 9  
   (d) 7

27. **Virtual memory is** *[nipu bhai mcq 570]*  
   (a) An extremely large main memory  
   (b) An extremely large secondary memory  
   (c) An illusion of an extremely large memory  
   (d) A type of memory used in super computers

28. **Page fault occurs when** *[nipu bhai mcq 570], [nipu bhai mcq 585]*  
   (a) The page is corrupted by application software  
   (b) The page is in main memory  
   (c) The page is not in main memory  
   (d) The tries to divide a number by 0

29. **Which of the following page replacement algorithms suffers from Belady's Anomaly?** *[nipu bhai mcq 570], [nipu bhai mcq 571]*  
   (a) Optimal replacement  
   (b) LRU  
   (c) FIFO  
   (d) Both optimal replacement and FIFO

30. **The page replacement policy that sometimes leads to more page faults when the size of the memory is increased is** *[nipu bhai mcq 571]*  
   (a) FIFO  
   (b) LRU  
   (c) No such policy exists  
   (d) None of the above

31. **Overlay is** *[nipu bhai mcq 571]*  
   (a) A part of an operating system  
   (b) A specific memory location  
   (c) A single contiguous memory that was used in the olden days for running large programsby swapping  
   (d) Overloading the system with many user fie

32. **Fragmentation is** *[nipu bhai mcq 571]*  
   (a) Dividing the secondary memory into equalsized fragments  
   (b) Dividing the main memory into equal-sizefragments  
   (c) Fragments of memory words used in a page  
   (d) Fragments of memory words unused in a page

33. **In partitioned memory allocation scheme, the** *[nipu bhai mcq 572]*  
   (a) Best fit algorithm is always better than the first fit algorithm.  
   (b) First fit algorithm is always better than the best fit algorithm.  
   (c) Superiority of the first fit and best-fit algorithms depend on the sequence of memory requests.  
   (d) None of these

34. **In a paged segmented scheme of memory management, the segment table itself must have a page table because** *[nipu bhai mcq 572]*  
   (a) The segment table is often too large to fit inone page  
   (b) Each segment is spread over a number of pages  
   (c) Segment tables point to page tables and notto the physical location of the segment  
   (d) The processor's description base register points to a page table

35. **Locality of reference implies that the page reference being made by a process** *[nipu bhai mcq 573]*  
   (a) Will always be to the page used in the previous page reference.  
   (b) Is likely to be one of the pages used in the last few page references.  
   (c) Will always be one of the pages existing in memory.  
   (d) Will always leads to a page fault.

36. **Dirty bit for a page in a page table** *[nipu bhai mcq 573]*  
   (a) Helps avoid unnecessary writes on a pagingdevice  
   (b) Helps maintain LRU information  
   (c) Allows only read on a page  
   (d) None of these

37. **Suppose that a certain computer will paged virtual memory has 4 KB pages, a 32-bit byte- addressable virtual address space and, 30 bit byte-addressable physical address space. The system manages an inverted page table. Where each entry includes the page number plus 12 overhead bits. How big is the basic inverted page table including page number and overhead bits?** *[nipu bhai mcq 573]*  
   (a) 2^10 B  
   (b) 2^20 B  
   (c) 2^30 B  
   (d) 2^32 B

38. **Which of the following statements is true?** *[nipu bhai mcq 574]*  
   (a) Segmentation is faster then paging  
   (b) Paging is faster then segmentation.  
   (c) Paging and segmentation both having equal speed  
   (d) None of these

39. **Consider a paging system with 16 MB of physical memory, 256 pages of logical address space and a page size of 1 KB.** *[nipu bhai mcq 574]*  
   How many bits are in logical address space

   (a) 8 bits  
   (b) 12 bits  
   (c) 18 bits  
   (d) 16 bits

40. **A page frame needed how many memory space?** *[nipu bhai mcq 575]*  
   (a) 1 KB  
   (b) 2 KB  
   (c) 16 KB  
   (d) 3 KB

41. **In a simple paging system with 2^24 bytes of physical memory, 256 pages of logical address space, and a page size of 2^10 bytes, how many bits are in logical address.** *[nipu bhai mcq 575]*  
   (a) 4  
   (b) 14  
   (c) 10  
   (d) 18

42. **Assume a machine with 64 MB physical memory and 32 bits virtual address space. If the page size is 4 KB, what is the approximate size of the page table?** *[nipu bhai mcq 575]*  
   (a) 16 MB  
   (b) 1 MB  
   (c) 24 MB  
   (d) 2 MB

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

44. **Consider virtual address space of 32 bits and page size is of 4 KB. Consider RAM of 128 KB. Then what will be ratio of page table and inverted page table size if each entry in both is of 4 B?** *[nipu bhai mcq 576]*  
   (a) 2^15:1  
   (b) 2^20:1  
   (c) 2^10:1  
   (d) None of these

45. **On s system using paging and segmentation, the virtual address space consists of up to 8 segments where each segment can be upto 2^29 bytes long. The hard ware pages each segment into 256 bytes pages. How many bits in the virtual address specify the page number?** *[nipu bhai mcq 576]*  
   (a) 32  
   (b) 3  
   (c) 8  
   (d) 21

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

47. **Thrashing** *[nipu bhai mcq 579]*  
   (a) Reduces page I/O  
   (b) Decreases the degree of multiprogramming  
   (c) Implies excessive page I/O  
   (d) Improves the system performance

48. **On a system the average process size be 128 KB and each page entry requires 8 bytes then what will be the optimal page size.** *[nipu bhai mcq 579]*  
   (a) 1024 bytes  
   (b) 1448 bytes  
   (c) 512 bytes  
   (d) 2048 bytes

49. **Thrashing is caused by:** *[nipu bhai mcq 586]*  
   (a) Too many processes  
   (b) Low CPU usage  
   (c) Excessive paging  
   (d) No deadlock

50. **Paging eliminates:** *[nipu bhai mcq 586]*  
   (a) Internal fragmentation  
   (b) External fragmentation  
   (c) Both  
   (d) Neither

51. **Segmentation allows:** *[nipu bhai mcq 587]*  
   (a) Variable-size memory allocation  
   (b) Fixed-size allocation  
   (c) Equal division  
   (d) Paging

52. **Optimal page replacement needs:** *[nipu bhai mcq 587]*  
   (a) Future knowledge  
   (b) Past reference  
   (c) Stack  
   (d) None

53. **Which of the following is an advantage of using virtual memory?** *[nipu bhai mcq 587]*  
   (a) Faster process execution  
   (b) Greater program size than physical memory  
   (c) Avoids fragmentation  
   (d) Reduces CPU time

54. **Which page replacement algorithm suffers from Belady's anomaly?** *[nipu bhai mcq 587]*  
   (a) FIFO  
   (b) LRU  
   (c) Optimal  
   (d) LFU

55. **Which of the following is NOT a page replacement algorithm?** *[nipu bhai mcq 587]*  
   (a) FIFO  
   (b) LRU  
   (c) Clock  
   (d) Round Robin

56. **Which of the following is NOT a form of memory management?** *[nipu bhai mcq 588]*  
   (a) Segmentation  
   (b) Paging  
   (c) Swapping  
   (d) Preemption

57. **Which of the following are valid memory management techniques?** *[nipu bhai mcq 588]*  
   (a) Contiguous memory allocation  
   (b) Paging  
   (c) Segmentation  
   (d) All of the above

58. **Which of the following is/are advantages of virtual memory ?** *[nipu bhai mcq 751]*  
   (a) Faster access to memory on an average.  
   (b) Processes can be given protected address spaces.  
   (c) Programs larger than the physical memory size can be run  
   (d) All

59. **Which algorithm replaces the page that has not been used for the longest time?** *[nipu bhai mcq 764]*  
   (a) FIFO  
   (b) LRU  
   (c) FCFS  
   (d) Round Robin

## OS Concepts & Multiprogramming (55)

1. **Which of the following services is not an operating system service?** *[nipu bhai mcq clouditorg exam]*  
   (a) User interface  
   (b) Program execution  
   (c) System calls  
   (d) Error detection

2. **Which of the following best describes an operating system?** *[nipu bhai mcq clouditorg exam]*  
   (a) A program that translates source code into machine code  
   (b) Software that acts as an interface between the user and the computer hardware  
   (c) A hardware chip that stores the BIOS  
   (d) An application used only for managing files

3. **When a computer is powered on, the bootstrap program that starts it is usually stored in:** *[nipu bhai mcq clouditorg exam]*  
   (a) RAM  
   (b) Cache memory  
   (c) The swap area of the hard disk  
   (d) ROM or EEPROM (firmware)

4. **Which part of the operating system is loaded into memory first during booting and stays there for the whole session?** *[nipu bhai mcq clouditorg exam]*  
   (a) Kernel  
   (b) Shell  
   (c) Terminal  
   (d) Text editor

5. **A user program asks the operating system for a service, such as reading a file, through a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Bootstrap loader  
   (b) Page table  
   (c) System call  
   (d) Device controller

6. **In which type of kernel are most operating system services run in a separate address space from the core kernel?** *[nipu bhai mcq clouditorg exam]*  
   (a) Monolithic kernel  
   (b) Microkernel  
   (c) Batch kernel  
   (d) Spooling kernel

7. **The program that reads and interprets the commands typed by a user is called the:** *[nipu bhai mcq clouditorg exam]*  
   (a) Shell  
   (b) Kernel  
   (c) Loader  
   (d) Linker

8. **In a batch operating system:** *[nipu bhai mcq clouditorg exam]*  
   (a) Users interact with the computer directly through a terminal  
   (b) Every task must respond within a strict time limit  
   (c) Users prepare jobs offline and submit them to an operator, with no direct interaction  
   (d) Processors in different machines share the workload

9. **Which type of operating system suits military and space systems, where input must be processed within a very short, fixed time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Batch OS  
   (b) Time-sharing OS  
   (c) Network OS  
   (d) Real-time OS

10. **Which statement about a 64-bit operating system is correct?** *[nipu bhai mcq clouditorg exam]*  
   (a) It can run only on a 32-bit processor  
   (b) It can address far more RAM than a 32-bit operating system  
   (c) It processes only 32 bits of data at a time  
   (d) It cannot run any 64-bit applications

11. **The main advantage of multiprogramming is that it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Keeps the CPU busy by always having a job to run, increasing CPU utilization  
   (b) Allows only one program in memory at a time  
   (c) Removes the need for an operating system  
   (d) Requires at least two processors

12. **The ability of a computer system to use two or more CPUs at the same time is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Multiprogramming  
   (b) Multithreading  
   (c) Batch processing  
   (d) Multiprocessing

13. **Initial program needed for computer start-up is** *[nipu bhai mcq clouditorg exam]*  
   (a) Firmware  
   (b) BIOS  
   (c) Bootstrap program  
   (d) Kernel

14. **Identify one of the following which need not be part of operating system?** *[nipu bhai mcq 551]*  
   (a) CPU scheduling  
   (b) Page replacement  
   (c) Demand paging and virtual memory  
   (d) Compiler

15. **Which of the following is a service not supported by the operating system?** *[nipu bhai mcq 571]*  
   (a) Protection  
   (b) Accounting  
   (c) Compilation  
   (d) I/O operation

16. **Memory protection is normally done by the** *[nipu bhai mcq 572]*  
   (a) Processor and the associated hardware  
   (b) Operating system  
   (c) Compiler  
   (d) User program

17. **Kernel is:** *[nipu bhai mcq 585]*  
   (a) Shell  
   (b) Utility  
   (c) Core of OS  
   (d) Compiler

18. **Which of the following are real-time systems?** *[nipu bhai mcq 544], [nipu bhai mcq 590]*  
   1. An on-line railway reservation system
   2. A process control system
   3. Aircraft control system
   4. Payroll processing system

   (a) 1 and 2  
   (b) 3 and 4  
   (c) 2 and 3  
   (d) 1, 2, 3 and 4

19. **Which of the following operations need not to be privileged?** *[nipu bhai mcq 551]*  
   (a) Read the clock  
   (b) Access IO device  
   (c) Clear the memory  
   (d) None of these

20. **Which of the following applications are well suited for batch processing?** *[nipu bhai mcq 553]*  
   1. Process control
   2. Video game control
   3. Preparing pay bills of employees
   4. Preparing mailing addresses

   (a) 2 and 3 only  
   (b) 3 and 4 only  
   (c) 1, 2 and 4 only  
   (d) All of the above

21. **A system with multiple CPU's is called** *[nipu bhai mcq 553]*  
   (a) Time sharing system  
   (b) Desktop system  
   (c) Client-server system  
   (d) Parallel system

22. **Which of the following features will characterize an OS as multi programmed OS?** *[nipu bhai mcq 580]*  
   1. More than one program may be loaded into main memory at the same time.
   2. If a program waits for certain event, another program is immediately scheduled.
   3. If the execution of a program terminates, another program is immediately scheduled.

   (a) Only  
   (b) (1) and (2) only  
   (c) (1) and (3) only  
   (d) (1), (2) and (3) only

23. **Which of the following is a feature of a distributed system?** *[nipu bhai mcq 588]*  
   (a) Single control of all resources  
   (b) Processes share memory space  
   (c) Multiple independent systems coordinate together  
   (d) All of the above

24. **An operating system's primary function includes which of the following?** *[nipu bhai mcq 584]*  
   (a) Providing user interface  
   (b) Managing hardware resources  
   (c) Keeps track of each byte in main memory (RAM)  
   (d) All of the above

25. **Which of the following is an example of a SPOOLED device?** *[nipu bhai mcq 545]*  
   (a) The terminal used to enter the input data for a program being executed.  
   (b) The secondary memory device in a virtual memory system.  
   (c) A line printer used to print the output of a no. of Jobs.  
   (d) One tries to divide a number by 0

26. **What is an operating system?** *[nipu bhai mcq 542]*  
   (a) interface between the hardware and application programs  
   (b) collection of programs that manages hardware resources  
   (c) system service provider to the application programs  
   (d) all of the mentioned

27. **How many types of the operating system are there?** *[nipu bhai mcq 542]*  
   (a) 3  
   (b) 8  
   (c) 7  
   (d) 6

28. **Which of the following is the feature of the operating system?** *[nipu bhai mcq 542]*  
   (a) Error detection aids  
   (b) Control over system performance  
   (c) Job Accounting, Coordination between other software and users  
   (d) All of the above

29. **The software that contains the core components of the operating system is called** *[nipu bhai mcq 543]*  
   (a) Controller  
   (b) Root  
   (c) Kernel  
   (d) None of the above

30. **When a computer is switched on, where is the operating system loaded?** *[nipu bhai mcq 543]*  
   (a) BIOS  
   (b) ROM  
   (c) POST  
   (d) RAM

31. **The Operating System is responsible for** *[nipu bhai mcq 543]*  
   (a) controlling peripheral devices such as monitor, printers, disk drives  
   (b) providing an interface that allows users to choose programs to run/manipulate files  
   (c) manage users' files on disk  
   (d) All of the above

32. **Which of the following operating system does not interact with the computer directly, in fact in this operating system each user prepares his job in an offline device and submits it to the computer?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

33. **____ Operating system is a technique that enables many people, located at various terminals, to use a particular computer system at the same time?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

34. **Which of the following Operating systems use multiple central processors to serve multiple real-time applications and multiple users?** *[nipu bhai mcq 543]*  
   (a) Batch Operating system  
   (b) Multitasking Operating System  
   (c) Time-sharing Operating System  
   (d) Distributed Operating System

35. **____ is the heart of an operating system?** *[nipu bhai mcq 544]*  
   (a) Software  
   (b) Programs  
   (c) CPU  
   (d) Kernel

36. **In a multiprogramming environment** *[nipu bhai mcq 545]*  
   (a) The processor executes more than process at a time one  
   (b) The programs are developed by more then one person  
   (c) More than one process resides in the memory  
   (d) A single user can execute many programs at the same time

37. **Distributed systems should** *[nipu bhai mcq 553]*  
   (a) Meet prescribed time constraints  
   (b) Aim better resource sharing  
   (c) Aim better system utilization  
   (d) Aim low system overhead

38. **Which of the following is not a function of operating system?** *[nipu bhai mcq 553]*  
   (a) Process management  
   (b) Device management  
   (c) Network management  
   (d) Power management

39. **When more than one processes are running concurrently on a system** *[nipu bhai mcq 553]*  
   (a) Batched system  
   (b) Real-time system  
   (c) Multi programming system  
   (d) Multiprocessing system

40. **Consider the following statements:** *[nipu bhai mcq 554]*  
   S1: The OS is designed to maximize the resource utilization.
   S2: The control program manages the system programs.
   Which of the above statements is/are true?

   (a) S1 is true S2 is false  
   (b) S2 is true and S1 is false  
   (c) Both S1 and S2 are true.  
   (d) Both S1 and S2 are false

41. **Kernel is** *[nipu bhai mcq 560]*  
   (a) Considered as the critical part of the operating system.  
   (b) The software which monitors the operating system.  
   (c) The set of primitive functions upon which the rest of operating system functions are built up.  
   (d) None of the above

42. **Supervisor call** *[nipu bhai mcq 560]*  
   (a) is a call made by the supervisor of the system.  
   (b) is a call with control functions.  
   (c) are privileged calls that are used to perform resource management functions, which are controlled by the operating system.  
   (d) as a call made by someone working in root directory.

43. **By using the specific system call, we can ____________** *[nipu bhai mcq 578]*  
   (a) open the file  
   (b) read the file  
   (c) write into the file  
   (d) all of the mentioned

44. **In a multiprocessing system, processes:** *[nipu bhai mcq 584]*  
   (a) Are executed one at a time  
   (b) Can share resources efficiently  
   (c) Are executed in parallel  
   (d) Must communicate using inter-process communication (IPC)

45. **System with strict deadlines:** *[nipu bhai mcq 585]*  
   (a) Batch  
   (b) Time-sharing  
   (c) Real-time  
   (d) Multiprogramming

46. **Which is true about the operating system kernel?** *[nipu bhai mcq 588]*  
   (a) It runs in user mode  
   (b) It is the central control program of the system  
   (c) It does not interact with hardware  
   (d) It executes only non-essential tasks

47. **Which of the following is NOT a valid OS resource?** *[nipu bhai mcq 588]*  
   (a) CPU time  
   (b) Printer  
   (c) Network bandwidth  
   (d) Web browser

48. **The processes of starting or restarting a computer system by loading instructions from a secondary storage device into the completer memory is called** *[nipu bhai mcq 714]*  
   (a) duping  
   (b) booting  
   (c) padding  
   (d) all of them

49. **Time sharing provides** *[nipu bhai mcq 554]*  
   (a) Disk management  
   (b) File system management  
   (c) Concurrent execution  
   (d) All of the above

50. **Which of the following is not a network operating system?** *[nipu bhai mcq 544]*  
   (a) Mac OS X  
   (b) Novell Netware  
   (c) BSD  
   (d) Oracle

51. **Which of the following are single-user operating system?** *[nipu bhai mcq 544]*  
   (a) DOS  
   (b) Unix  
   (c) Linux  
   (d) Windows

52. **Which one of the following is not a real time operating system?** *[nipu bhai mcq 583]*  
   (a) VxWorks  
   (b) Windows CE  
   (c) RTLinux  
   (d) Palm OS

53. **Which of the following is not a type of operating system?** *[nipu bhai mcq 584]*  
   (a) Batch Operating System  
   (b) Real-time Operating System  
   (c) Sequential Operating System  
   (d) Distributed Operating System

54. **What is a bootstrap program?** *[nipu bhai mcq 544]*  
   (a) It is the first code that is executed when the computer system is started  
   (b) It is the program that helps in restarting the system  
   (c) It is just a simple program like we have other programs in a system  
   (d) None

55. **Bootstrap loader is always stored in** *[nipu bhai mcq 573]*  
   (a) Cache  
   (b) ROM  
   (c) RAM  
   (d) Disk

## Deadlock (35)

1. **Which of the following is NOT a necessary condition for deadlock?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Hold and wait  
   (b) Mutual exclusion  
   (c) Circular wait  
   (d) Preemption

2. **Which of the following is NOT one of the four necessary conditions for a deadlock?** *[nipu bhai mcq clouditorg exam]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Preemption  
   (d) Circular wait

3. **Banker's algorithm is used for:** *[nipu bhai mcq clouditorg exam]*  
   (a) Deadlock avoidance  
   (b) Page replacement  
   (c) Disk scheduling  
   (d) CPU scheduling

4. **Requiring every process to request resources in a fixed, increasing order of resource types prevents which deadlock condition?** *[nipu bhai mcq clouditorg exam]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

5. **The resource allocation graph is not applicable to a resource allocation system ________** *[nipu bhai mcq 589]*  
   (a) with multiple instances of each resource type  
   (b) with a single instance of each resource type  
   (c) single & multiple instances of each resource type  
   (d) none of the mentioned

6. **Referring to below system state diagram how many resources are available?** *[nipu bhai mcq 564]*  
   ![Resource allocation graph](images/os-p564-q74-resource-allocation-graph.jpg)
   1. One instance of resource R1.
   2. Two instance of resource R2.

   (a) Only 1  
   (b) Only 2  
   (c) Both 1 and 2  
   (d) Neither 1 nor 2

7. **An operating system implements a policy that requires a process to release all resources before making a request for another resource.** *[nipu bhai mcq 566]*  
   (a) Both starvation and deadlock can occur  
   (b) Starvation can occur but deadlock cannot occur  
   (c) Starvation cannot occur but deadlock can occur  
   (d) Neither starvation nor deadlock can occur

8. **Banker's Algorithm works only if:** *[nipu bhai mcq 563]*  
   (a) Resources are unlimited  
   (b) Maximum resource need is known  
   (c) CPU scheduling is preemptive  
   (d) Paging is used

9. **Banker's Algorithm is used for:** *[nipu bhai mcq 563]*  
   (a) Deadlock prevention  
   (b) Deadlock detection  
   (c) Deadlock avoidance  
   (d) Deadlock recovery

10. **Which condition indicates a safe state?** *[nipu bhai mcq 563]*  
   (a) All resources are free  
   (b) Deadlock exists  
   (c) Safe sequence exists  
   (d) Starvation occurs

11. **Necessary conditions for deadlock are** *[nipu bhai mcq 564]*  
   (a) Non-preemption and circular wait  
   (b) Mutual exclusion and partial allocation  
   (c) Both (a) and (b)  
   (d) None of the above

12. **Which of the following statements is not true?** *[nipu bhai mcq 564]*  
   (a) Deadlock can never occur if resources canbe shared by competing processes.  
   (b) Deadlock can never occur if resources must be requested in the same order by processes.  
   (c) The Banker's algorithm for avoiding deadlock requires knowing resource requirements in advance  
   (d) If the resource allocation graph depicts a cycle then deadlock has certainly occured.

13. **A process must be holding at least one resource and waiting to acquire additional resources that are currently being held by other processes. This condition for deadlock is known as ________.** *[nipu bhai mcq 564]*  
   (a) Mutual Exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

14. **Which of the following resources can cause deadlock?** *[nipu bhai mcq 564]*  
   (a) files  
   (b) printers  
   (c) shared programs  
   (d) all of the above

15. **Minimum number of processes required for deadlock is** *[nipu bhai mcq 565]*  
   (a) 0  
   (b) 1  
   (c) 2  
   (d) None of these

16. **Dijkstra's banking algorithm in an operating system performs** *[nipu bhai mcq 565]*  
   (a) Deadlock avoidance  
   (b) Deadlock recovery  
   (c) Mutual exclusion  
   (d) Context switching

17. **To avoid deadlock ________.** *[nipu bhai mcq 565]*  
   (a) There must be a fixed number of resources to allocate  
   (b) Resource allocation must be done only once  
   (c) All deadlocked processes must be aborted  
   (d) The inversion technique can be used

18. **Which of the following approach is used to recover a process from deadlock?** *[nipu bhai mcq 565]*  
   (a) Preempt resources  
   (b) Terminate one or more processes involved in the deadlock  
   (c) Inform the system operator, and allow him/her to take a manual intervention  
   (d) All of the above

19. **Suppose we have a system in which processes is in hold and wait condition then which of the following approach prevent the deadlock.** *[nipu bhai mcq 565]*  
   (a) Request all resources initially  
   (b) Spool everything  
   (c) Take resources away  
   (d) Order resources numerically

20. **An operating system makes use of Banker's algorithm to allocate 12 printers. Printers will be allocated to a process requesting them only if there are enough available printers to allow it to run to completion.** *[nipu bhai mcq 565]*  
   User 1 using 7 printers and will need at most a total of 10 printers.
   User 2 is using 1 printer and will need at most 4 printers. User 3 is using 2 printers and will need at most 4 printers. Each user is currently requesting 1 more printer. Which of the following is true?

   (a) The operating system will grant a printer to User 1 only.  
   (b) The operating system will grant a printer to User 2 only.  
   (c) The operating system will grant a printer to User 3 only.  
   (d) The operating system will not grant any more printers until some are relinquished.

21. **A state is safe if the system can allocate resources to each process (up to its maximum) in some order and still avoid deadlock, which of the following is/are true** *[nipu bhai mcq 566]*  
   1. Deadlocked state is unsafe.
   2. Unsafe state may lead to a deadlock situation.
   3. Unsafe state must lead to a deadlock situation.
   4. Deadlock state is a subset of unsafe state.

   (a) 1, 2 and 3  
   (b) 1 and 2 only  
   (c) 1, 3 and 4  
   (d) 1, 2 and 4

22. **Which of the following is NOT true of deadlock prevention and deadlock avoidance schemes?** *[nipu bhai mcq 566]*  
   (a) In deadlock prevention, the request y resulting resources is always granted if the state is safe.  
   (b) In deadlock avoidance, the request for resources is always granted if the resulting state is safe.  
   (c) Deadlock avoidance is less restrictive than deadlock prevention.  
   (d) Deadlock avoidance requires knowledge of resource requirements a priori

23. **When all the low priority processes got blocked, while the high priority processes execute then this situation is termed as ____.** *[nipu bhai mcq 580]*  
   (a) Deadlock  
   (b) Starvation  
   (c) Inversion  
   (d) Aging

24. **Every starvation is a deadlock?** *[nipu bhai mcq 580]*  
   (a) Strongly agree  
   (b) Strongly disagree  
   (c) Not necessary  
   (d) Not possible

25. **Which of the following scenarios best demonstrates a deadlock?** *[nipu bhai mcq 586]*  
   (a) Two or more processes are waiting indefinitely for an event that can only be caused by one of the waiting processes  
   (b) A process waiting for a resource that's never released  
   (c) A thread that is executing a non-terminating loop  
   (d) All of the above

26. **Deadlock occurs when:** *[nipu bhai mcq 586]*  
   (a) Process waits forever  
   (b) Resources are not shared  
   (c) Processes hold and wait  
   (d) All of the above

27. **Not a deadlock condition:** *[nipu bhai mcq 586]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Preemption  
   (d) Circular wait

28. **In which of the following cases is deadlock least likely to occur?** *[nipu bhai mcq 586]*  
   (a) If the system has low memory  
   (b) If the system is not using preemptive scheduling  
   (c) If the system uses resource allocation graphs  
   (d) If processes hold resources and wait for others

29. **Acyclic graph is used in:** *[nipu bhai mcq 587]*  
   (a) File structure  
   (b) Deadlock  
   (c) Directory structure  
   (d) CPU scheduling

30. **Which of the following is NOT part of the deadlock prevention strategy?** *[nipu bhai mcq 588]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) No preemption  
   (d) Circular wait

31. **Deadlock prevention technique:** *[nipu bhai mcq 590]*  
   (a) Banker's Algorithm  
   (b) Round Robin  
   (c) SJF  
   (d) None

32. **With a single resource, deadlock occurs** *[nipu bhai mcq 753]*  
   (a) if there are more than two processes competing for that resource  
   (b) if there are only two processes competing for that resource  
   (c) if there is a single process competing for that resource  
   (d) none of these

33. **A state is safe if the system can allocate resources to each process (up to its maximum) in some order and still avoid deadlock. Then** *[nipu bhai mcq 753]*  
   (a) deadlocked state is unsafe  
   (b) unsafe state may lead to a deadlock situation  
   (c) deadlocked state is a subset of unsafe state  
   (d) all of these

34. **'m' processes share 'n' resources of the same type. The maximum need of each process doesn't exceed 'n' and the sum all the their maximum needs is always less than m + n. In this set up** *[nipu bhai mcq 754]*  
   (a) deadlock can never occur  
   (b) deadlock may occur  
   (c) deadlock has to occur  
   (d) none of these

35. **A system has 3 processes sharing 4 resources. If each process needs a maximum of 2 units, then** *[nipu bhai mcq 754]*  
   (a) deadlock can never occur  
   (b) deadlock may occur  
   (c) deadlock has to occur  
   (d) none of these

## File Systems & Disk Management (21)

1. **The time taken by a disk's read/write head to move to the required track is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Latency time  
   (b) Seek time  
   (c) Transfer time  
   (d) Rotational delay

2. **FAT stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) File Allocation Tree  
   (b) File Allocation Table  
   (c) File Allocation Graph  
   (d) All of the above

3. **Maximum size supported by FAT (as given)** *[nipu bhai mcq clouditorg exam]*  
   (a) 8GB  
   (b) 4GB  
   (c) 4TB  
   (d) None of the above

4. **NTFS refers to** *[nipu bhai mcq clouditorg exam]*  
   (a) New Technology File System  
   (b) New Tree File System  
   (c) New Table type File System  
   (d) Both A and C

5. **Maximum size supported by NTFS (as per provided key)** *[nipu bhai mcq clouditorg exam]*  
   (a) 4GB  
   (b) 16TB  
   (c) 64TB  
   (d) 8TB

6. **The disk head is at 50. Requests: 82, 170, 43, 140, 24, 16, 190. The total head movement using SSTF is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 310  
   (b) 208  
   (c) 264  
   (d) 190

7. **What is the advantage of caching in remote file access?** *[nipu bhai mcq 590]*  
   (a) Reduced network traffic by retaining recently accessed disk blocks  
   (b) Faster network access  
   (c) Copies of data creates backup automatically  
   (d) None of the mentioned

8. **Suppose that the head of a moving head disk with 192 tracks, numbered 0 to 191, is currently serving a request at track 80 and has just finished at track 62. The queue of the request is kept in the FIFO order: 119, 58, 114, 28, 111, 55, 103, 30, 75. What is the total number of tracks traversed by head movements needed to satisfy these request for the Elevator disk-scheduling algorithms?** *[nipu bhai mcq 579]*  
   (a) 143  
   (b) 130  
   (c) 177  
   (d) 547

9. **Which of the following is a hierarchical file organization?** *[nipu bhai mcq 590]*  
   (a) Single-level directory  
   (b) Two-level directory  
   (c) Tree-structured directory  
   (d) None of the above

10. **Disk requests come to a disk driver for cylinders 98, 183, 37, 122, 14, 124, 65, 67 in that order at a time when the disk drive is reading from cylinder 53. The total seek time, if the disk arm scheduling algorithm is shortest seek time first, is** *[nipu bhai mcq 579]*  
   (a) 236  
   (b) 331  
   (c) 299  
   (d) None of the above

11. **In SSTF, the next request is:** *[nipu bhai mcq 587]*  
   (a) Closest to current  
   (b) Farthest  
   (c) Random  
   (d) FCFS

12. **The cylinder skew problem is concern with which of the following** *[nipu bhai mcq 579]*  
   (a) Semaphore  
   (b) Thrashing  
   (c) Interleaving  
   (d) Deadlock

13. **FCFS disk scheduling leads to:** *[nipu bhai mcq 587]*  
   (a) Fast access  
   (b) Starvation  
   (c) Long wait times  
   (d) Best throughput

14. **------is a unique tag, usually a number , identifies the file within the file system.** *[nipu bhai mcq 577]*  
   (a) File identifier  
   (b) File name  
   (c) File type  
   (d) None of these

15. **To create a file** *[nipu bhai mcq 578]*  
   (a) Allocate the space in file system  
   (b) Make an entry for new file in directory  
   (c) Both (a) and (b)  
   (d) None of these

16. **The data block of a very large file in the Unix file system are allocated using** *[nipu bhai mcq 579]*  
   (a) Contiguous allocation  
   (b) Linked allocation  
   (c) Indexed allocation  
   (d) An extension of indexed allocation

17. **What is the reference count field in the Inode?** *[nipu bhai mcq 580]*  
   (a) It counts the number of processes currently executing in the inode.  
   (b) It counts the number of hard links presently pointing at a particular inode.  
   (c) It count the size of memory required by the inode.  
   (d) None of the above

18. **File system manages:** *[nipu bhai mcq 587]*  
   (a) Memory  
   (b) I/O  
   (c) Files and directories  
   (d) CPU

19. **Which is NOT a file allocation method?** *[nipu bhai mcq 587]*  
   (a) Contiguous  
   (b) Linked  
   (c) Indexed  
   (d) Graph

20. **What is a file system?** *[nipu bhai mcq 589]*  
   (a) A method to store data in RAM  
   (b) A way to organize and store files on storage devices  
   (c) A program to execute files  
   (d) A type of CPU register

21. **Which file system attribute stores the file type, size, and timestamps?** *[nipu bhai mcq 590]*  
   (a) File name  
   (b) File content  
   (c) File metadata  
   (d) File handle

## Process Synchronization (8)

1. **Critical region is** *[nipu bhai mcq 560]*  
   (a) A part of the operating system which is not allowed to be accessed by any process.  
   (b) A set of instructions that access common shared resource which exclude one another in time.  
   (c) The portion of the main memory which can be accessed only by one process at a time.  
   (d) None of these

2. **----is a high level abstraction over semaphore.** *[nipu bhai mcq 560]*  
   (a) Shared memory  
   (b) Message passing  
   (c) Monitor  
   (d) Mutual exclusion

3. **At a particular time, the value of a counting semaphore is 10. It will become 7 after** *[nipu bhai mcq 560]*  
   1. 3 V operations
   2. 3P operations
   3. 5 V operations and 2 P operations.
   4. 13 P operations and 10 V operations

   (a) 1 and 2  
   (b) 2 and 3  
   (c) 2 and 4  
   (d) 4 only

4. **Semaphores are used to solve the problem of** *[nipu bhai mcq 561]*  
   1. Race condition
   2. Process synchronization
   3. Mutual exclusion

   (a) 1 and 2  
   (b) 2 and 3  
   (c) All of the above  
   (d) None of the above

5. **Peterson's algorithm is the solution of which of the following problem.** *[nipu bhai mcq 561]*  
   (a) Deadlock  
   (b) Mutual exclusion  
   (c) Trashing  
   (d) Paging

6. **Semaphore is used for:** *[nipu bhai mcq 585]*  
   (a) Memory management  
   (b) Process synchronization  
   (c) Paging  
   (d) File handling

7. **Critical section is used to:** *[nipu bhai mcq 586]*  
   (a) Access memory  
   (b) Handle interrupts  
   (c) Avoid race conditions  
   (d) Increase speed

8. **In operating systems, a semaphore is:** *[nipu bhai mcq 588]*  
   (a) A type of malware  
   (b) A signal mechanism  
   (c) A low-level programming language  
   (d) An I/O device driver
