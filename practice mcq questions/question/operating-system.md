<!-- TOC START -->
**Table of Contents** — 5 subtopics · 50 questions

MCQ **practice questions** for **Operating System** — questions and options only. These came from no real exam, so they are kept out of `all-previous-year-question/mcq/` and are never counted in the previous-year count reports.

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

9. **Which CPU scheduling algorithm gives each process a fixed time quantum in turn?** *[nipu bhai mcq clouditorg exam]*  
   (a) First-Come First-Served  
   (b) Shortest Job First  
   (c) Priority scheduling  
   (d) Round Robin

10. **After the short-term scheduler selects a process, which module actually gives that process control of the CPU?** *[nipu bhai mcq clouditorg exam]*  
   (a) Dispatcher  
   (b) Loader  
   (c) Spooler  
   (d) Linker

11. **Which scheduling criterion is defined as the number of processes completed per unit time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Turnaround time  
   (b) Response time  
   (c) Throughput  
   (d) Waiting time

12. **The maximum number of processes that can be in Ready state for a computer system with n CPUs is** *[nipu bhai mcq clouditorg exam]*  
   (a) n  
   (b) n^2  
   (c) 2n  
   (d) Independent of n

13. **If the time quantum of round-robin scheduling becomes very large, the algorithm degenerates into** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) First-Come-First-Served (FCFS)  
   (b) Priority scheduling  
   (c) Shortest Job First  
   (d) Shortest Time Remaining

14. **Four processes arrive at time 0 with CPU bursts 6, 8, 7 and 3. The average waiting time under SJF is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 7  
   (b) 6  
   (c) 9  
   (d) 8

## OS Concepts & Multiprogramming (13)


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

## Virtual Memory & Paging (13)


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

## File Systems & Disk Management (6)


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

## Deadlock (4)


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
