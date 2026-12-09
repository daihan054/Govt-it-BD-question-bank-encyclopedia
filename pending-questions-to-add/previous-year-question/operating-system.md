<!-- TOC START -->
**Table of Contents** — 7 subtopics · 69 questions

MCQ **previous-year questions** for **Operating System**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Process Management & Scheduling (19)](#process-management--scheduling-19)
- [Virtual Memory & Paging (19)](#virtual-memory--paging-19)
- [Deadlock (12)](#deadlock-12)
- [OS Concepts & Multiprogramming (7)](#os-concepts--multiprogramming-7)
- [Linux/UNIX Commands & Administration (4)](#linuxunix-commands--administration-4)
- [Process Synchronization (4)](#process-synchronization-4)
- [File Systems & Disk Management (4)](#file-systems--disk-management-4)

<!-- TOC END -->

---

## Process Management & Scheduling (19)








1. **------ is a non-preemptive algorithm.** *[49th Special BCS nipu bhai mcq 551], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Shortest Remaining Time  
   (d) None of the above

   answer: a — FCFS  
   explanation: FCFS is non-preemptive: once a process gets the CPU it keeps it until its burst is over. Round Robin preempts at the end of each quantum and Shortest Remaining Time preempts whenever a shorter job arrives.

2. **Which scheduling algorithm gives minimum average waiting time** *[Officer (IT) 2026 nipu bhai mcq 551], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  
   explanation: Shortest Job First gives the minimum average waiting time, because running the short jobs first keeps the queue behind them from piling up. FCFS suffers the convoy effect and Round Robin adds switching overhead.

3. **Which one of these is NOT shared by the same process's threads?** *[Officer (IT) 2026 nipu bhai mcq 552], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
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

6. **Spooling is generally used for:** *[49th Special BCS nipu bhai mcq 580], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) CPU scheduling  
   (b) deadlock detection  
   (c) printer management  
   (d) memory allocation

   answer: c — printer management  
   explanation: Spooling holds jobs in a disk queue so a slow device can take them one at a time, which is exactly how printer management works.

7. **A zombie process in Unix is:** *[49th Special BCS nipu bhai mcq 580], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) a process whose parent has not acknowledged its exit status  
   (b) a process waiting for I/O  
   (c) a process stuck in deadlock  
   (d) a process in an infinite loop

   answer: a — a process whose parent has not acknowledged its exit status  
   explanation: A zombie is a process that has finished but whose parent has not yet collected its exit status with wait(), so the entry stays in the process table holding only that status.

8. **A real-time OS performs pre-emptive priority scheduling for tasks A and B, with A having higher priority. Which of the following is the action that the OS takes?** *[Senior Officer (IT) 2025 nipu bhai mcq 581]*  
   (a) When A is launched during B's execution, B is put into a ready state and A executes.  
   (b) When A is launched during B's execution, B is put into a waiting state and A executes  
   (c) When B is launched during A's execution, A is put into a ready state and B executes.  
   (d) When B is launched during A's execution, A is put into a waiting state and B executes,

   answer: a — When A is launched during B's execution, B is put into a ready state and A executes.  
   explanation: With pre-emptive priority scheduling and A the higher priority, launching A while B is running pre-empts B at once and A runs to completion first.

9. **In UNIX, processes that have finished execution but have not yet had their status collected are known as-** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583]*  
   (a) Sleeping processes  
   (b) Stopped processes  
   (c) Zombie processes  
   (d) Orphan processes

   answer: c — Zombie processes  
   explanation: In UNIX a process that has finished but whose exit status has not been collected is a zombie process.

10. **Consider four processes P1, P2, P3, and P4 arriving at time t = 0 in the order P1, P2, P3, P4 . Their CPU burst times are given as follows:** *[nipu bhai mcq 763]*  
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

11. **Which algorithm replaces the page that has not been used for the longest time?** *[nipu bhai mcq 764]*  
   (a) FIFO  
   (b) LRU  
   (c) FCFS  
   (d) Round Robin

   answer: b — LRU  
   explanation: LRU = Least Recently Used যে page-টি সবচেয়ে দীর্ঘ সময় ধরে ব্যবহার করা হয়নি, সেটিকে replace করে।

12. **Which CPU scheduling algorithm may Cause starvation of low-priority processes?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) First-Come, First-Served (FCFS)  
   (b) Round Robin  
   (c) Shortest Remaining Time First with aging  
   (d) Priority Scheduling

   answer: d — Priority Scheduling  
   explanation: In Priority Scheduling, the CPU is assigned to the process with the highest priority. High-priority processes may continuously execute before low-priority processes. As a result, low-priority processes may wait indefinitely. This is called starvation (Indefinite Blocking). Priority Scheduling can cause starvation. Aging is used to prevent starvation by gradually increasing the priority of waiting processes.

13. **Which of the following is private to each thread within a process?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) Heap  
   (b) Global variables  
   (c) Code segment  
   (d) Stack

   answer: d — Stack  
   explanation: Threads of one process share the code segment, the heap and the global data, but each thread gets its own stack, because every thread runs its own chain of function calls and needs its own local variables and return addresses (it also has its own registers and program counter).

14. **Processes P1, P2 and P3 arrive at time 0 with burst times 6, 8, and 3 ms and run in FCFS order. The average waiting time is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) 14/3 ms  
   (b) 23/3 ms  
   (c) 17/3 ms  
   (d) 20/3 ms

   answer: d — 20/3 ms  
   explanation: In FCFS, processes execute in arrival order. | Process | Burst Time | Waiting Time | |---|---|---| | P1 | 6 ms | 0 ms | | P2 | 8 ms | 6 ms | | P3 | 3 ms | 14 ms | Average waiting time =( 0+6+14)/3 = 20/3

15. **Which scheduling algorithm assigns each process a fixed time slice in a cyclic manner?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) First Come First Served  
   (b) Shortest Job First  
   (c) Priority Scheduling  
   (d) Round Robin

   answer: d — Round Robin  
   explanation: Round Robin = Fixed time slice. FCFS = First Come, First Served. SJF = Shortest Job First. Priority Scheduling = Highest priority first.

16. **Which scheduling algorithm always executes a fixed time slice?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority Scheduling

   answer: b — Round Robin  
   explanation: The \*\*Round Robin (RR)\*\* scheduling algorithm always executes a fixed time slice, known as a time quantum or time slice.

17. **Which scheduling algorithm may cause starvation?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Round Robin  
   (b) FCFS  
   (c) Priority  
   (d) Multilevel Queue

   answer: c — Priority  
   explanation: Priority Scheduling and Shortest Job First (SJF) (including Shortest Remaining Time First) are the main CPU scheduling algorithms that may cause starvation.

18. **Hyper-threading:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) creates multiple physical cores  
   (b) Allows a single physical core to execute multiple threads simultaneously  
   (c) reduces cache size  
   (d) Only applied to GPU

   answer: b — Allows a single physical core to execute multiple threads simultaneously  
   explanation: Hyper-threading is a technology (introduced by Intel) that allows one physical CPU core to behave like two logical cores. The processor can run multiple threads at the same time. It improves CPU utilization because when one thread is waiting (e.g., memory access), another thread can use the core. \*\*Example\*\* If a CPU has: 4 physical cores, Hyper-threading enabled Then the operating system may see 8 logical processors (threads).

19. **Assuming P1, P2, P3 have burst time (ms) 6, 8, 3 respectively, which statement is true about SJF?** *[49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Waiting time of P1 is 3 ms  
   (b) Turnaround time of P3 is 9 ms  
   (c) Waiting time of P2 is 6 ms  
   (d) Turnaround time of P1 is 8 ms

   answer: a — Waiting time of P1 is 3 ms  
   explanation: | Process | Burst Time | Completion Time | TAT | Waiting Time | Response Time | |---|---|---|---|---|---| | P1 | 6 | 9 | 9 | 3 | 3 | | P2 | 8 | 17 | 17 | 9 | 9 | | P3 | 3 | 3 | 3 | 0 | 0 | In SJF, lowest burst time will count first. | P3 | P1 | P2 | |---|---|---| | 0 | 3 | 17 | Turn Around Time = Completion time - Arrival Time Waiting Time = Turn Around Time - Burst Time Response Time = The first time process CPU - Arrival Time Here, Completion Time and Turn Around Time are the same, because arrival time is not given. So, Waiting time of P1: 9 - 6 = 3.

## Virtual Memory & Paging (19)








1. **________ uses disk space as an extension of RAM.** *[49th Special BCS nipu bhai mcq 569], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) Caching  
   (b) Virtual memory  
   (c) Spooling  
   (d) Buffer

   answer: b — Virtual memory  
   explanation: Virtual memory uses disk space as an extension of RAM: pages not currently needed are kept in a swap area on disk, so a program larger than physical memory can still run.

2. **A page fault occurs when:** *[49th Special BCS nipu bhai mcq 570], [49th Special BCS nipu bhai mcq 582], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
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

6. **Thrashing occurs when:** *[49th Special BCS nipu bhai mcq 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) too many processes wait for I/O  
   (b) CPU is under-utilized  
   (c) processes spend more time swapping pages than executing instructions  
   (d) Memory is fragmented

   answer: c — processes spend more time swapping pages than executing instructions  
   explanation: Thrashing happens when processes spend more time swapping pages in and out than doing useful work, because each has too few frames to hold its working set.

7. **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 583]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

   answer: d — Fewer page faults occur  
   explanation: More RAM means more page frames per process, so the working set fits and fewer page faults occur. RAM is not faster just because it is larger.

8. **Which of the following is/are advantages of virtual memory ?** *[nipu bhai mcq 751]*  
   (a) Faster access to memory on an average.  
   (b) Processes can be given protected address spaces.  
   (c) Programs larger than the physical memory size can be run  
   (d) All

   answer: c — Programs larger than the physical memory size can be run  
   explanation: The big gain from virtual memory is that a program larger than the physical RAM can still run, because only the pages in use are kept in memory and the rest stay on disk. Average access actually becomes slower, not faster, because of page faults.

9. **Segmentation is done in** *[nipu bhai mcq 757]*  
   (a) Transport layer  
   (b) Network layer  
   (c) Data link layer  
   (d) Physical layer

   answer: a — Transport layer  
   explanation: Transport layer is responsible for segmentation.

10. **Match List-I with List-II** *[nipu bhai mcq 761]*  
   | List-I | List-II |
   |---|---|
   | A. NAT | P. Logically separates a Layer-2 network |
   | B. VLAN | Q. Translates private and public addresses |
   | C. VPN | R. Provides secure communication over an untrusted network |
   | D. Firewall | S. Controls traffic according to security rules |
   | | A | B | C | D |
   |---|---|---|---|---|
   | a) | Q | P | R | S |
   | b) | P | Q | S | R |
   | c) | Q | R | P | S |
   | d) | S | P | R | Q |

   (a)   
   (b)   
   (c)   
   (d) 

   answer: a —   
   explanation: NAT → Address Translation VLAN → Segmentation VPN → Secure Tunnel Firewall → Security/Filtering

11. **Which page replacement algorithm can exhibit Belady's anomaly?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) LRU  
   (b) Optimal  
   (c) FIFO  
   (d) LFU

   answer: c — FIFO  
   explanation: Belady's Anomaly is a phenomenon in which increasing the number of page frames results in an increase in the number of page faults instead of decreasing them. The page replacement policy that sometime leads to more page faults when the size of the memory is increased is FIFO. FIFO suffers from Belady’s Anomaly. Stack algorithms like LRU and Optimal do not suffer from this anomaly.

12. **A computer system uses a 32-bit virtual address and a page size 4 KB. How many bits are required for the page offset?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) 10 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

   answer: b — 12 bits  
   explanation: Page offset bits = log₂ (Page size in bytes) = 4 × 1024 = 4096 = 2¹² Page offset = 12 bits

13. **During a packet analysis using Wireshark, a sequence shows an ICMP packet with Type 3, Code 3. What does this message represent?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 782]*  
   (a) Echo Request  
   (b) Echo Reply  
   (c) Time Exceeded: TIL expired in transit  
   (d) Destination Unreachable: Port Unreachable

   answer: d — Destination Unreachable: Port Unreachable  
   explanation: Wireshark is a free, open-source network protocol analyzer used to capture, inspect, and troubleshoot network traffic in real time. ICMP Type 3 indicates Destination Unreachable, and Code 3 specifies Port Unreachable. \*\*ICMP Type 3 Message Codes:\*\* | Code Value | Meaning | |---|---| | 0 | Net Unreachable | | 1 | Host Unreachable | | 2 | Protocol Unreachable | | 3 | Port Unreachable | | 4 | Fragmentation Needed and Don't Fragment was Set | | 5 | Source Route Failed |

14. **Which attack creates a fake wireless access point?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) MAC filtering  
   (b) Evil twin  
   (c) Port scanning  
   (d) Packet fragmentation

   answer: b — Evil twin  
   explanation: Evil Twin - occurs when an attacker creates a fake Wi-Fi access point that imitates a legitimate network to intercept user traffic and steal sensitive information, such as login credentials. MAC filtering - A security method that allows or blocks network access based on hardware addresses, not a fake access point attack. Port scanning - A technique used to probe a server or host for open ports and services. Packet fragmentation - A method of breaking down IP datagrams into smaller pieces for transmission across networks.

15. **Virtual memory allows:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Faster Internet access  
   (b) Execution of programs larger than physical RAM  
   (c) Permanent storage of files  
   (d) Elimination of secondary storage

   answer: b — Execution of programs larger than physical RAM  
   explanation: Virtual memory keeps only the pages a program is actually using in RAM and leaves the rest on disk, so a program bigger than the physical memory can still run. It does not speed up the Internet, store files permanently or remove the need for a disk — in fact it depends on the disk.

16. **Thrashing in memory management occurs when:** *[49th Special BCS (Computer Science) nipu bhai mcq 826]*  
   (a) Page size is too small  
   (b) CPU utilization is very high  
   (c) The system spends more time swapping pages than executing processes  
   (d) Page table is too large

   answer: c — The system spends more time swapping pages than executing processes  
   explanation: When RAM is small size but large program run than CPU data sends disk and return RAM this processing is called Thrashing. Thrashing occurs when the OS spends more time swapping pages between memory and disk than executing processes. This leads to frequent page faults, low CPU utilization, and poor performance. \*\*Causes:\*\* High multiprogramming – Too many processes are loaded into memory. Insufficient frames – Each process gets fewer frames than it needs. Frequent page replacement – High page faults cause continuous swapping. /\\\* Thrashing happens when the operating system spends more time swapping pages between RAM and disk instead of executing processes. \*\*Simple example:\*\* Imagine our computer has 4 GB of RAM, but we are running many programs that need 8 GB of memory. The OS continuously moves pages between RAM and the hard disk to make space for different programs. \*\*As a result:\*\* ▪ CPU spends less time executing programs. ▪ Disk activity becomes very high. ▪ The computer becomes extremely slow. This condition is called Thrashing.

17. **In virtual memory, TLB is used to:** *[49th Special BCS (Computer Science) nipu bhai mcq 827]*  
   (a) store instructions  
   (b) control data transfers  
   (c) handle cache misses  
   (d) translate virtual address to physical address quickly

   answer: d — translate virtual address to physical address quickly  
   explanation: TLB stands for Translation Lookaside Buffer. It is a small, fast cache that stores recently used mappings of: Virtual address → Physical address \*\*Purpose:\*\* Speeds up address translation in Virtual Memory systems. Prevents the CPU from repeatedly accessing the slower page table.

18. **OSI —— Layer establishes, manages & terminates logical connections between applications.** *[49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) Transport  
   (b) Network  
   (c) Session  
   (d) Data link

   answer: c — Session  
   explanation: \*\*Transport Layer:\*\* Ensures reliable delivery of data (error checking, flow control, segmentation). \*\*Network Layer:\*\* Handles routing and addressing of packets. \*\*Data Link Layer:\*\* Deals with framing, physical addressing, and error detection at the link level. \*\*Session Layer:\*\* Specifically responsible for establishing, managing, and terminating logical connections (sessions) between applications. So the OSI Session Layer is the one that establishes, manages, and terminates logical connections between applications.

19. **__________replaces the page that has not been used for the longest time:** *[49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) MRU  
   (b) LRU  
   (c) FIFO  
   (d) LIFO

   answer: b — LRU  
   explanation: LRU (Least Recently Used) is a page replacement algorithm used in operating systems for memory management. It replaces the page that has not been used for the longest period of time. The idea is based on temporal locality: pages used recently are likely to be used again soon. Therefore, the page that hasn't been used for the longest time is selected for replacement. MRU (Most Recently Used) → removes the most recently used page. FIFO (First In First Out) → removes the oldest loaded page. LIFO (Last In First Out) → removes the last loaded page.

## Deadlock (12)








1. **A system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. Which one of the following values of N could lead to a deadlock?** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 583]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: d — 4  
   explanation: With 6 identical resources and each process able to request at most 2, deadlock is impossible as long as the number of processes is small enough that one can always be satisfied; the book's key puts the maximum safe N at 4.

2. **With a single resource, deadlock occurs** *[nipu bhai mcq 753]*  
   (a) if there are more than two processes competing for that resource  
   (b) if there are only two processes competing for that resource  
   (c) if there is a single process competing for that resource  
   (d) none of these

   answer: d — none of these  
   explanation: Deadlock doesn't occurs with a single resource

3. **A state is safe if the system can allocate resources to each process (up to its maximum) in some order and still avoid deadlock. Then** *[nipu bhai mcq 753]*  
   (a) deadlocked state is unsafe  
   (b) unsafe state may lead to a deadlock situation  
   (c) deadlocked state is a subset of unsafe state  
   (d) all of these

   answer: d — all of these  
   explanation: Safe State ▪ A system is in a safe state only if there exists a safe sequence of processes P1, P2, P3, Pn where: ▪ For each Pi, the resources that Pi can still request can be satisfied by the currently available resources plus the resources help by all Pj, j\<i. ▪ If a system is in safe state, there is no deadlock. ▪ If the system is deadlocked, it is in an unsafe state. ▪ If a system is in unsafe state, there is a possibility for a deadlock. ▪ Avoidance: making sure the system will not enter an unsafe state.

4. **'m' processes share 'n' resources of the same type. The maximum need of each process doesn't exceed 'n' and the sum all the their maximum needs is always less than m + n. In this set up** *[nipu bhai mcq 754]*  
   (a) deadlock can never occur  
   (b) deadlock may occur  
   (c) deadlock has to occur  
   (d) none of these

   answer: a — deadlock can never occur  
   explanation: Using Banker's algorithm, one can show that one process has to acquire all its needed resources. This process, after completing its task, will release all its resources, thereby avoiding any possible deadlock.

5. **A system has 3 processes sharing 4 resources. If each process needs a maximum of 2 units, then** *[nipu bhai mcq 754]*  
   (a) deadlock can never occur  
   (b) deadlock may occur  
   (c) deadlock has to occur  
   (d) none of these

   answer: a — deadlock can never occur  
   explanation: At Least one process will be holding 2 resources in case of a simultaneous demand from all the processes. That process will release the 2 resources, thereby avoiding any possible deadlock.

6. **Which of the following is NOT one of the four necessary conditions for deadlock?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Circular wait  
   (d) Preemption is allowed

   answer: d — Preemption is allowed  
   explanation: Option (d) Preemption is allowed is not one of the four necessary conditions for deadlock. The four necessary conditions for a deadlock to occur are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.

7. **Requiring a process to request execution begins prevents which once before all its resources deadlock condition" -** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Mutual Exclusion  
   (b) No preemption  
   (c) Hold and wait  
   (d) Circular wait

   answer: c — Hold and wait  
   explanation: Requesting all resources at once prevents Hold and Wait.

8. **Two transactions execute concurrently. One transaction updates an account balance, while another reads the balance before the first transaction commits. Which anomaly may occur if the second transaction reads the uncommitted value?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Lost update  
   (b) Dirty read  
   (c) Phantom read  
   (d) Deadlock

   answer: b — Dirty read  
   explanation: A Dirty Read occurs when one transaction reads data that has been modified by another transaction but has not yet been committed.

9. **A deadlock avoidance algorithm dynamically examines ____ to ensure that a circular wait condition can never exist.** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Operating system  
   (b) Resource allocation  
   (c) System storage state  
   (d) CPU resources

   answer: b — Resource allocation  
   explanation: A deadlock avoidance algorithm dynamically examines the \*\*resource-allocation state\*\* to ensure that a circular wait condition can never exist.

10. **Consider 3 processes (P1, P2, P3) and 2 resources (R1, R2). If P1 holds R1 & requests R2, P2 holds R2 & requests R1, what is the minimum number of additional resource units of R1 or R2 needed to avoid deadlock assuming no preemption?** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) 0 unit  
   (b) 1 unit of R1 or 1 unit of R2  
   (c) 2 units (1 of R1 & 1 of R2)  
   (d) Not enough information

   answer: b — 1 unit of R1 or 1 unit of R2  
   explanation: P1 holds R1, requests R2 P2 holds R2, requests R1 This creates a circular wait, which is a deadlock. To avoid deadlock: Add just one more unit of either R1 or R2. Example: If 1 extra R1 is added, P2 can get R1 → finish → release resources → P1 can proceed. Similarly, if 1 extra R2 is added, P1 can get R2 → finish → release resources → P2 can proceed.

11. **_____ algorithm is the most prominent method to avoid deadlock.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Banker's  
   (b) Elevator  
   (c) Karin's  
   (d) None of the above

   answer: a — Banker's  
   explanation: Banker's Algorithm is a \*\*deadlock avoidance algorithm\*\* used in Operating Systems. It checks whether granting a resource request will leave the system in a \*\*safe state\*\*. If the system remains safe, the resource is allocated; otherwise, the request is delayed.

12. **A system has 4 processes and 3 resources. To avoid deadlock, the maximum number of processes that can be simultaneously executed is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 3  
   (b) 2  
   (c) 1  
   (d) 4

   answer: a — 3  
   explanation: With 3 resource instances and each process needing 2 of them, running all 4 processes could leave every one holding one unit and waiting — a deadlock. Keeping it to 3 simultaneous processes guarantees at least one of them can get both units and finish, so the system stays safe.

## OS Concepts & Multiprogramming (7)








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

3. **Which utility command on a Windows operating system displays the current NetBIOS over TCP/IP statistics and table?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) netsh  
   (b) nbtstat  
   (c) pathping  
   (d) route print

   answer: b — nbtstat  
   explanation: The nbtstat command displays NetBIOS over TCP/IP (NetBT) statistics and NetBIOS name tables on Windows. ▪ netsh — Configures and displays network settings. ▪ nbtstat — Displays NetBIOS statistics and name tables. ▪ pathping — Analyzes network latency and packet loss along a route. ▪ route print — Displays the IP routing table.

4. **A computer operator in an organization has accidentally deleted an important document. How can the document be recovered?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) By formatting the hard disk  
   (b) By restoring from the Recycle Bin or backup copy  
   (c) By installing a new operating system  
   (d) By deleting temporary files

   answer: b — By restoring from the Recycle Bin or backup copy  
   explanation: A file deleted by mistake in Windows normally goes to the Recycle Bin, so it can be restored from there (or from a backup). Formatting the disk or reinstalling the system would destroy the file instead of recovering it.

5. **OS System Calls performs the following basic operations on files:** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Read, Write, Delete  
   (b) Write, Print, Reposition  
   (c) Delete, Truncate, Sort data  
   (d) Modify, update, sort data

   answer: a — Read, Write, Delete  
   explanation: OS system calls for file management enable user programs to interact with storage, performing essential operations via kernel mode. The basic operations include creating, deleting, opening, closing, reading, writing, and renaming files.

6. **If a process fails, most operating systems write the error information to a ----** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) new file  
   (b) another running file  
   (c) log file  
   (d) database

   answer: c — log file  
   explanation: A log file is a file where an operating system or software records: ▪ Error information ▪ Warnings ▪ System events When a process fails or crashes, the operating system writes the error information into the log file.

7. **Which data structure is generally used for implementing recursion?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Array

   answer: a — Stack  
   explanation: Recursion is a programming technique in which a function calls itself repeatedly until a base condition is satisfied. In recursion, the stack is used to store information about each function call. When a function is called, the operating system stores the following information: ▪ Return address ▪ Local variables ▪ Parameters These items are pushed onto the stack so that after the function finishes execution, the program can return to the previous function call and continue its execution correctly.

## Linux/UNIX Commands & Administration (4)








1. **Which command in Linux is used to change the permissions of a file?** *[Officer (IT) 2026 nipu bhai mcq 582], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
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

4. **Which protocol is commonly used to securely access a remote Linux server through a command-line interface?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) Telnet  
   (b) SSH  
   (c) FTP  
   (d) SNMP

   answer: b — SSH  
   explanation: SSH (Secure Shell) creates an \*\*encrypted cryptographic tunnel\*\* over an unsecured network. It operates on \*\*port 22\*\* by default and protects sensitive data, usernames, and passwords from interception. It is the industry standard for managing remote Linux/Unix servers via the command line. Telnet: While it provides remote command-line access, it transmits all data including passwords in \*\*plain text.\*\* It is highly insecure and has been largely replaced by SSH. \*\*FTP (File Transfer Protocol):\*\* This protocol is specifically designed for \*\*transferring files\*\* between systems, not for executing command-line interfaces or managing operating systems. \*\*SNMP (Simple Network Management Protocol):\*\* This is used for \*\*monitoring and managing network devices\*\* (like routers, switches) to gather status metrics, not for providing an interactive remote command-line login.

## Process Synchronization (4)








1. **If a process is executing in its critical section, then no other processes can be executing in their critical section. What is the condition called?** *[Officer (IT) 2026 nipu bhai mcq 564], [Officer (IT) 2026 nipu bhai mcq 581], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) mutual exclusion  
   (b) race condition  
   (c) critical condition  
   (d) synchronous condition

   answer: a — mutual exclusion  
   explanation: Allowing only one process inside its critical section at a time is mutual exclusion. A race condition is the bug that appears when mutual exclusion is missing.

2. **A counting semaphore was initialized to 10. Then 6 wait operations and 4 signal operations were completed on this semaphore. The resulting value of the semaphore is** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 583]*  
   (a) 0  
   (b) 10  
   (c) 8  
   (d) 12

   answer: c — 8  
   explanation: A counting semaphore starting at 10 after 6 waits and 4 signals holds 10 - 6 + 4 = 8.

3. **A critical section is a program segment—** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 583]*  
   (a) which should run in a certain specified amount of time  
   (b) which avoids deadlocks  
   (c) where shared resources are accessed  
   (d) which must be enclosed by a pair of semaphore (wait and signal) operations

   answer: c — where shared resources are accessed  
   explanation: A critical section is the part of a program where shared resources are accessed, which is why only one process may be inside it at a time.

4. **Which criterion is not mandatory for a solution of a critical section problem?** *[49th Special BCS (Computer Science) nipu bhai mcq 828]*  
   (a) Mutual exclusion  
   (b) Bounded waiting  
   (c) Circular waiting  
   (d) Progress

   answer: c — Circular waiting  
   explanation: The Critical Section Problem in operating systems has three required conditions: 1\. Mutual Exclusion – Only one process can enter the critical section at a time. 2\. Progress – If no process is in the critical section, selection of the next process cannot be postponed indefinitely. 3\. Bounded Waiting – A process will not wait forever to enter the critical section. Circular waiting is actually a deadlock condition, not a requirement of the critical section solution.

## File Systems & Disk Management (4)







1. **Merge Sort follows the divide-and-conquer strategy.** *[nipu bhai mcq 736]*  
   Which of the following is correct? [nipu bhai mcq 736]

   (a) 1, 2 and 4 only  
   (b) 1, 2, 4 and 5 only  
   (c) 2, 3 and 5 only  
   (d) 1, 2, 3, 4 and 5

   answer: b — 1, 2, 4 and 5 only  
   explanation: 1 → True: Binary Search works on sorted data. 2 → True: Each step approximately halves the search space. 3 → False: Insertion Sort on an already sorted array takes O(n). 4 → True: Counting Sort has O(n + k) complexity and is useful when k is not excessively large. 5 → True: Merge Sort divides the problem into smaller subproblems and combines their solutions. 25. \*\*Consider the following statements:\*\* 1. A file system may be preferable to a DBMS when only a single user needs to access relatively simple data.

2. **Complex relationships among data are generally easier to manage using a DBMS than a conventional file system.** *[nipu bhai mcq 736]*  
   Which of the following is correct? [nipu bhai mcq 736]

   (a) 1 and 2 only  
   (b) 2 and 3 only  
   (c) 1, 2 and 4 only  
   (d) 1, 2, 3 and 4

   answer: d — 1, 2, 3 and 4  
   explanation: 1 → True: For simple, single-user applications, a file system may be sufficient. 2 → True: DBMSs provide concurrency control and are designed for multiple users. 3 → True: A data dictionary stores metadata such as attribute names, data types, sizes, constraints, etc. 4 → True: DBMSs are designed to represent and manage complex relationships between data. 26. \*\*Consider the following statements about the three-schema architecture of a database:\*\* 1. The conceptual schema describes the overall logical structure of the entire database.

3. **Which data structure is most suitable for representing a hierarchical file system?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Hash table

   answer: c — Tree  
   explanation: A Tree is the most suitable data structure for representing a hierarchical file system because it organizes data in a parent-child relationship. For example, a file system contains: ▪ Root directory: The top-level directory. ▪ Directories (folders): Can contain subdirectories and files. ▪ Files: Stored inside directories.

4. **Which Git command is used in file local repository?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) git clone  
   (b) git init  
   (c) git push  
   (d) git pull

   answer: b — git init  
   explanation: git init is used to initialize a brand new, empty \*\*local Git repository\*\* directly within an existing project or directory on your local file system. It sets up the hidden .git folder required to track your project files locally.
