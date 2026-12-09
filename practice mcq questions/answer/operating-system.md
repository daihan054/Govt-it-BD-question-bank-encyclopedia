<!-- TOC START -->
**Table of Contents** — 5 subtopics · 50 questions

MCQ **practice questions** for **Operating System** — with answers and explanations. These came from no real exam, so they are kept out of `all-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Process Management & Scheduling (14)](#process-management--scheduling-14)
- [OS Concepts & Multiprogramming (13)](#os-concepts--multiprogramming-13)
- [Virtual Memory & Paging (13)](#virtual-memory--paging-13)
- [File Systems & Disk Management (6)](#file-systems--disk-management-6)
- [Deadlock (4)](#deadlock-4)

<!-- TOC END -->

---

## Process Management & Scheduling (14)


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

9. **Which CPU scheduling algorithm gives each process a fixed time quantum in turn?** *[nipu bhai mcq clouditorg exam]*  
   (a) First-Come First-Served  
   (b) Shortest Job First  
   (c) Priority scheduling  
   (d) Round Robin

   answer: d — Round Robin
   explanation: Round Robin is defined by a time quantum. Each process runs for at most one quantum and then goes to the back of the ready queue.

10. **After the short-term scheduler selects a process, which module actually gives that process control of the CPU?** *[nipu bhai mcq clouditorg exam]*  
   (a) Dispatcher  
   (b) Loader  
   (c) Spooler  
   (d) Linker

   answer: a — Dispatcher
   explanation: The dispatcher performs the context switch and hands CPU control to the process chosen by the short-term scheduler.

11. **Which scheduling criterion is defined as the number of processes completed per unit time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Turnaround time  
   (b) Response time  
   (c) Throughput  
   (d) Waiting time

   answer: c — Throughput
   explanation: Throughput measures how many processes finish per unit of time. Turnaround, response and waiting time are measured per process.

12. **The maximum number of processes that can be in Ready state for a computer system with n CPUs is** *[nipu bhai mcq clouditorg exam]*  
   (a) n  
   (b) n^2  
   (c) 2n  
   (d) Independent of n

   answer: d — Independent of n
   explanation: The number of processes in the Ready state is limited by memory and system resources, not the number of CPUs.

13. **If the time quantum of round-robin scheduling becomes very large, the algorithm degenerates into** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) First-Come-First-Served (FCFS)  
   (b) Priority scheduling  
   (c) Shortest Job First  
   (d) Shortest Time Remaining

   answer: a — First-Come-First-Served (FCFS)  
   explanation: With a huge quantum every process finishes in a single turn, in arrival order.

14. **Four processes arrive at time 0 with CPU bursts 6, 8, 7 and 3. The average waiting time under SJF is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 7  
   (b) 6  
   (c) 9  
   (d) 8

   answer: a — 7  
   explanation: Order 3, 6, 7, 8 gives waiting times 0, 3, 9, 16, whose average is 28/4 = 7.

## OS Concepts & Multiprogramming (13)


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

## Virtual Memory & Paging (13)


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

## File Systems & Disk Management (6)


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

## Deadlock (4)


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
