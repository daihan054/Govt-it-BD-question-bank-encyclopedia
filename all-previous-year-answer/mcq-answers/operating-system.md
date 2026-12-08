<!-- TOC START -->
**Table of Contents** — 7 subtopics · 132 questions

- [Process Management & Scheduling (37)](#process-management--scheduling-37)
  - [Process States & Scheduling (33)](#process-states--scheduling-33)
    - [Previous Year Questions (21)](#previous-year-questions-21)
    - [Practice Questions (12)](#practice-questions-12)
  - [Digital Logic Circuits (1)](#digital-logic-circuits-1)
    - [Previous Year Questions (1)](#previous-year-questions-1)
  - [Virtual Memory & Paging (1)](#virtual-memory--paging-1)
    - [Previous Year Questions (1)](#previous-year-questions-1-1)
  - [File System Mounting (1)](#file-system-mounting-1)
    - [Previous Year Questions (1)](#previous-year-questions-1-2)
  - [OS Kernel Concept (1)](#os-kernel-concept-1)
    - [Previous Year Questions (1)](#previous-year-questions-1-3)
- [OS Concepts & Multiprogramming (33)](#os-concepts--multiprogramming-33)
  - [Previous Year Questions (20)](#previous-year-questions-20)
  - [Practice Questions (13)](#practice-questions-13)
- [Virtual Memory & Paging (23)](#virtual-memory--paging-23)
  - [Previous Year Questions (14)](#previous-year-questions-14)
  - [Practice Questions (9)](#practice-questions-9)
- [Linux Commands & Administration (16)](#linux-commands--administration-16)
  - [Linux/UNIX Commands & Administration (14)](#linuxunix-commands--administration-14)
    - [Previous Year Questions (14)](#previous-year-questions-14-1)
  - [Database Roles & Privileges (1)](#database-roles--privileges-1)
    - [Previous Year Questions (1)](#previous-year-questions-1-4)
  - [Windows Networking Utilities (1)](#windows-networking-utilities-1)
    - [Previous Year Questions (1)](#previous-year-questions-1-5)
- [Deadlock (12)](#deadlock-12)
  - [Previous Year Questions (8)](#previous-year-questions-8)
  - [Practice Questions (4)](#practice-questions-4)
- [File Systems & Disk Management (9)](#file-systems--disk-management-9)
  - [Previous Year Questions (4)](#previous-year-questions-4)
  - [Practice Questions (5)](#practice-questions-5)
- [Process Synchronization (2)](#process-synchronization-2)
  - [Previous Year Questions (2)](#previous-year-questions-2)

<!-- TOC END -->

---

## Process Management & Scheduling (37)

### Process States & Scheduling (33)

#### Previous Year Questions (21)

1. **Which technique helps prevent starvation in priority scheduling?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Thrashing  
   B) Spooling  
   C) Aging  
   D) Swapping

   answer: C — Aging  
   explanation: Aging gradually increases the priority of a process the longer it waits.

2. **A process needs I/O operations, it switches to _____** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)]*  
   (a) Ready  
   (b) Running  
   (c) Waiting (Blocked)  
   (d) Terminated

   answer: c — Waiting (Blocked)  
   explanation: A process that issues an I/O request gives up the CPU and waits in the blocked state until the transfer finishes.

3. **Which of the following scheduling algorithm is non preemptive?** *[NPCBL Executive Trainee (Software) 2023 compact it 37 (ET: N/A)]*  
   (a) Shortest Job First  
   (b) FCFS  
   (c) Rounf Robin  
   (d) Priority Scheduling

   answer: b — FCFS  
   explanation: First Come First Served runs each job to completion without interruption, so it is non-preemptive.

4. **Time during which a job is processed by the Computer is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) Delay time  
   (খ) Real time  
   (গ) Execution time  
   (ঘ) Process time

   answer: গ — Execution time  
   explanation: Execution (burst) time is the time the CPU actually spends processing the job.

5. **In Unix operating system, which system call is used for creating a new process?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Exec()  
   b) Create Process ()  
   c) Fork ()  
   d) None of them

   answer: c — Fork ()  
   explanation: fork() duplicates the calling process, and exec() then replaces the child's image with a new program.

6. **A job which is schedule to run periodically at fixed times or intervals is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 99 (ET: N/A)]*  
   (a) Batch Job  
   (b) Cron job  
   (c) Shell Script  
   (d) None of the above

   answer: b — Cron job  
   explanation: The cron daemon runs commands automatically at the dates and intervals listed in the crontab.

7. **Which one of the following statements is true with respect to Printer Daemon process?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*  
   (a) The printer daemon of Operating System runs in kernel mode.  
   (b) Jobs in the printer daemon queue cannot be removed once inserted.  
   (c) Printer daemon application runs only when it is printing.  
   (d) Printer daemon runs as a service in Operating System

   answer: d — Printer daemon runs as a service in Operating System  
   explanation: A daemon is a background service that stays running, waiting for print jobs; it runs in user mode, not the kernel.

8. **Which of the following Process scheduling algorithm is highly improbable to be implemented?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*  
   (a) FCFS Scheduling  
   (b) Priority Scheduling  
   (c) Shortest Job First Scheduling  
   (d) None of the above

   answer: c — Shortest Job First Scheduling  
   explanation: SJF needs to know each process's burst time in advance, which is impossible in practice, so it can only be approximated.

9. **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Share the same address space  
   b) Simultaneous access to multiple application  
   c) Low cost communication  
   d) Difficulty in managing concurrency

   answer: d — Difficulty in managing concurrency  
   explanation: Threads share one address space, so race conditions and deadlocks are easy to introduce and hard to debug.

10. **The time needs from the process arrival to the completion of that process is called** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Waiting time  
   b) Response time  
   c) Turnaround time  
   d) Throughput

   answer: c — Turnaround time  
   explanation: Turnaround time is completion time minus arrival time — the whole time the process spends in the system.

11. **Which is not the state of a process in an Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) New  
   b) Sleep  
   c) Terminated  
   d) Ready

   answer: b — Sleep  
   explanation: The standard states are new, ready, running, waiting/blocked and terminated; "sleep" is not one of them.

12. **The maximum number of processes that can be in ready state in computer system with n CPU's is—** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
   A) n  
   B) \text{n}^2  
   C) 2n  
   D) independent of n

   answer: D — independent of n  
   explanation: Ready simply means waiting for a CPU, so any number of processes can queue there regardless of how many CPUs exist.

13. **In UNIX, processes that have finished execution but have not yet had their status collected are known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*  
   A) Sleeping processes  
   B) Stopped processes  
   C) Zombie processes  
   D) Orphan processes

   answer: C — Zombie processes  
   explanation: A zombie has finished but its entry stays in the process table until the parent calls wait() to collect the exit status.

14. **Which of the following process scheduling algorithm may lead to starvation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam]*  
   A) FIFO  
   B) Round Robin  
   C) Shortest Job Next  
   D) None of these

   answer: C — Shortest Job Next  
   explanation: A steady supply of short jobs can keep a long job waiting forever, which is starvation.

15. **A common representation of process scheduling is -** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Static diagram  
   (b) Scheduling queues  
   (c) Queuing diagram  
   (d) Process control block

   answer: c — Queuing diagram  
   explanation: A queueing diagram shows the ready queue, device queues and how processes move between them.

16. **The scheduling queue is generally stored as-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) A liner array  
   (b) A stack  
   (c) A linked list  
   (d) A tree

   answer: c — A linked list  
   explanation: A linked list lets processes be inserted and removed anywhere without shifting, which suits a scheduling queue.

17. **To execute a program, an OS creates a number of ________, each one for, running a different program.** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) Processors  
   (b) Threads  
   (c) Virtual processors  
   (d) Kernel

   answer: c — Virtual processors  
   explanation: Multiprogramming gives each running program the illusion of having its own processor, which the OS multiplexes onto the real CPU. 

18. **What is long term scheduling?** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*  
   A) It selects which process has to be brought into the ready queue  
   B) It selects which process has to be executed next and allocates CPU  
   C) It selects which process to remove from memory by swapping  
   D) It selects which process needs to be killed next

   answer: A — It selects which process has to be brought into the ready queue  
   explanation: The long-term (job) scheduler controls the degree of multiprogramming by admitting jobs from disk into memory.

19. **Multi-Threaded programs are-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*  
   A) Lesser prone to deadlocks  
   B) more prone to deadlocks  
   C) not at all prone to deadlock  
   D) always results in deadlocks

   answer: B — more prone to deadlocks  
   explanation: Threads share resources and take locks, so circular waits between them are easy to create.

20. **The interval from the time of submission of a process to the time of completion is termed is ________.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*  
   A) Waiting time  
   B) processing time  
   C) turnaround time  
   D) throughput

   answer: C — turnaround time  
   explanation: Turnaround time is the total elapsed time from submission to completion.

21. **Which of the following is not the state of a process in process Control Block (PCB)?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) Old  
   B) New  
   C) waiting  
   D) Running

   answer: A — Old  
   explanation: The states recorded in a PCB are new, ready, running, waiting and terminated — there is no "old" state.

#### Practice Questions (12)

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

### Digital Logic Circuits (1)

#### Previous Year Questions (1)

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

#### Previous Year Questions (1)

1. **When there is a large logical address space, the best way of paging would be ________.** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) Not to page  
   B) a two-level paging algorithm  
   C) not all prone to deadlock  
   D) all of the above

   answer: B — a two-level paging algorithm  
   explanation: A single page table for a huge address space would be enormous, so it is itself paged into a two-level (or deeper) structure.

### File System Mounting (1)

#### Previous Year Questions (1)

1. **What is the mounting of file system?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) creating of a file system  
   B) deleting a file system  
   C) attaching portion of the file system into a directory structure  
   D) removing portion of the file system into a directory structure

   answer: C — attaching portion of the file system into a directory structure  
   explanation: Mounting grafts a file system onto a directory (the mount point) so its contents become reachable from the main tree.

### OS Kernel Concept (1)

#### Previous Year Questions (1)

1. **The main program in an operating system is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) kernel  
   B) file manager  
   C) Directory  
   D) NOS

   answer: A — kernel  
   explanation: The kernel is the core of the OS, managing memory, processes, devices and system calls.

## OS Concepts & Multiprogramming (33)

### Previous Year Questions (20)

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

4. **Which one is the example of open-source operating system?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Windows 11  
    খ) Mozilla Firefox  
    গ) iOS  
    ঘ) Linux

    answer: ঘ — Linux  
    explanation: `Linux` একটি জনপ্রিয় open-source অপারেটিং সিস্টেম। Windows 11 ও iOS হলো proprietary OS এবং Mozilla Firefox একটি ওয়েব ব্রাউজার।

5. **The ______ system may manage a high degree of interaction between processes and is very useful for high speed and real-time processing.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) strongly coupled and loosely cohesive  
   (b) loosely coupled and strongly cohesive  
   (c) loosely coupled and loosely cohesive  
   (d) strongly coupled and strongly cohesive

   answer: d — strongly coupled and strongly cohesive  
   explanation: Tightly coupled processors share memory and a clock, so they exchange data quickly, which suits high-speed and real-time work.

6. **Which one is an embedded operating system?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) UNIX  
   (খ) MS windows XP  
   (গ) Windows CE  
   (ঘ) Windows NET

   answer: গ — Windows CE  
   explanation: Windows CE is Microsoft's compact OS built for embedded and handheld devices.

7. **Which initial program is called at the starting of a computer?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*  
   a. Computer Startup Loader  
   b. Operating System Details  
   c. Bootstrap Loader  
   d. Hardware System Details

   answer: c — Bootstrap Loader  
   explanation: At power-on the bootstrap loader in ROM runs first, tests the hardware and loads the operating system into memory.

8. **What is the mean of the Booting in the system?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*  
   a. Restarting computer  
   b. Install the program  
   c. To scan  
   d. To turn off

   answer: a — Restarting computer  
   explanation: Booting is the start-up process that loads the operating system, and rebooting restarts it.

9. **What is LINUX?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*  
   ক. Operating System  
   খ. Application Program  
   গ. Antivirus software  
   ঘ. Firewall

   answer: ক — Operating System  
   explanation: Linux is an open-source operating system kernel and the systems built around it.

10. **Where is the Boot strapping program stored?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*  
   A) ROM  
   B) Hard disk  
   C) CD  
   D) RAM

   answer: A — ROM  
   explanation: The bootstrap program must be available the instant power comes on, so it lives in non-volatile ROM/firmware.

11. **Which one of the first 64-bit operating system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*  
   A) Windows Vista  
   B) Mac  
   C) Linux  
   D) Windows XP

   answer: C — Linux  
   explanation: Linux ran on 64-bit DEC Alpha hardware in 1995, years before the 64-bit versions of Windows and Mac OS.

12. **In a computer, folder opening is denied by which of the following names?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*  
   A) con  
   B) com  
   C) mak  
   D) make

   answer: A — con  
   explanation: CON is a reserved MS-DOS device name (console), so Windows will not allow a file or folder to be called that.

13. **Which of the following contains configuration information of a window?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)]*  
   A) .exe  
   B) .ini  
   C) .dill  
   D) .chm

   answer: B — .ini  
   explanation: An .ini file is a plain-text initialisation file holding configuration settings.

14. **Who preside the interface between a process and the OS?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Kernel  
   (b) System calls  
   (c) Command  
   (d) Graphical user

   answer: b — System calls  
   explanation: System calls are the controlled entry points a process uses to request services from the kernel.

15. **Which O/S is recommended for real time system?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)]*  
   A) Windows  
   B) Unix  
   C) Oracle  
   D) None of this

   answer: B — Unix  
   explanation: UNIX gives fine control over scheduling and priorities, so real-time variants of it are used for time-critical systems.

16. **Which OS is recommended for real time systems?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) Windows  
   B) Unix  
   C) Oracle  
   D) None of them

   answer: B — Unix  
   explanation: UNIX and its real-time derivatives provide the deterministic scheduling a real-time system needs.

17. **Which one loads first when you boot up your Computer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) BIOS  
   B) Operating System  
   C) Keyboard driver  
   D) None of them

   answer: A — BIOS  
   explanation: The BIOS firmware runs first, performs POST and then loads the operating system.

18. **Generally what type of server OS is chosen, where security concern is a great issue?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Windows XP  
   B) Windows Server 2000  
   C) DOS V  
   D) UNIX

   answer: D — UNIX  
   explanation: UNIX has a mature permission model, strong user separation and a long security track record for servers.

19. **The command password issued without an argument with change the password of –** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Root user  
   B) Current user  
   C) User with lowest user id  
   D) User with lowest group id

   answer: B — Current user  
   explanation: passwd with no argument changes the password of the user who runs it; only root can name another user.

20. **Multiprogramming systems ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Are easier to develop than single programming system  
   b. Execute each job faster  
   c. Execute more jobs in the same time  
   d. Are used only on large mainframe computers.

   answer: c — Execute more jobs in the same time  
   explanation: While one job waits for I/O the CPU switches to another, so overall throughput rises even though no single job runs faster.

### Practice Questions (13)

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

## Virtual Memory & Paging (23)

### Previous Year Questions (14)

1. **Which memory allocation strategy selects the smallest free block that fits a request?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) First Fit  
   B) Worst Fit  
   C) Best Fit  
   D) Next Fit

   answer: C — Best Fit  
   explanation: Best Fit selects the smallest available block that is large enough for the request.

2. **To keep track of how many frames have been allocated, how many are there, and how many are available, operating system maintain a—** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) Memory table  
   (b) Page table  
   (c) mapping table  
   (d) frame table

   answer: d — frame table  
   explanation: The frame table has one entry per physical frame, showing whether it is free and which page occupies it.

3. **Which of the following page replacement algorithms suffers from Belady’s anomaly?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) FIFO  
   b) LRU  
   c) Optimal Page Replacement  
   d) Both LRU and FIFO

   answer: a — FIFO  
   explanation: Belady's anomaly is when more frames cause more page faults, and FIFO suffers from it; LRU and Optimal are stack algorithms and do not.

4. **A CPU generates 32-bit virtual addresses. The page size is 4 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 128 page table entries and is 4-way set associative. The minimum size of the TLB tag is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) 11 bits  
   (b) 13 bits  
   (c) 15 bits  
   (d) 20 bits

   answer: c — 15 bits  
   explanation: A 4 KB page needs 12 offset bits, leaving a 20-bit page number; 128 entries 4-way gives 32 sets = 5 index bits, so the tag is 20 - 5 = 15 bits.

5. **Logical Memory is broken into blocks of the same size called-** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) Frames  
   b) Pages  
   c) raids  
   d) Blocks

   answer: b — Pages  
   explanation: Logical (virtual) memory is divided into pages, and physical memory into equal-sized frames.

6. **What is the relationship between Paging and Virtual memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) Virtual memory came before Paging  
   (খ) When pages are created in disks, it is called a virtual memory  
   (গ) Virtual memory can never be implemented without paging  
   (ঘ) Both have the same concepts

   answer: গ — Virtual memory can never be implemented without paging  
   explanation: The exam key treats paging as the mechanism virtual memory depends on; strictly, segmentation is another way to implement it. 

7. **Consider a virtual memory system with FIFO page replacement policy. For an arbitrary page access pattern, increasing the number of page frames in main memory will–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Always decrease the number of page faults  
   b) Always increase the number of page faults  
   c) Sometimes increase the number of page faults  
   d) Never affect the number of page faults

   answer: c — Sometimes increase the number of page faults  
   explanation: FIFO exhibits Belady's anomaly, so for some reference strings adding frames actually raises the fault count.

8. **Applying the LRU page replacement to the reference string 1 2 4 5 2 1 2 4. The main memory can accommodate pages and it already has pages and 2. Pape I came in before page 2 How many page faults will court?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) 3  
   b) 4  
   c) 5  
   d) 6

   answer: b — 4  
   explanation: With 3 frames already holding 1 and 2, the string faults on 4, 5, 1 and 4 under LRU — four faults in all.

9. **Consider a virtual memory system where three pages are allocated for real memory. If the page replacement algorithm used is FIFO, how many page replacements take place for the access sequence: 1, 3, 2, 1, 4, 5, 2, 3, 4, 5?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 90 (ET: N/A)]*  
   a. 2  
   b. 3  
   c. 4  
   d. 6

   answer: b — 3  
   explanation: The first three references fill the empty frames without replacing anything; after that only 4, 5 and 3 evict a page, so three replacements occur.

10. **Virtual memory located on:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) RAM  
   b) CPU  
   c) Flash drive  
   d) Hard drive

   answer: d — Hard drive  
   explanation: Virtual memory extends RAM using a swap file or partition on the disk.

11. **Virtually memory হিসেবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) Cache  
   B) CPU Register  
   C) CD-ROM  
   D) Hard disk

   answer: D — Hard disk  
   explanation: Pages that do not fit in RAM are kept in the swap area on the hard disk.

12. **Memory management scheme by which a computer stores and retrieves data from secondary storage for use in main memory is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*  
   A) Paging  
   B) Scheduling  
   C) Batch processing  
   D) Virtual storage

   answer: D — Virtual storage  
   explanation: Virtual memory swaps pages between disk and main memory so a program can be larger than physical RAM.

13. **Swap space exists in ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) CPU  
   B) random memory  
   C) primary memory  
   D) secondary memory

   answer: D — secondary memory  
   explanation: Swap space is a file or partition on the disk, which is secondary storage.

14. **A page fault occurs ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. When the page is not in the memory  
   b. When the page is in the memory  
   c. When the process inters into the blocked state  
   d. When the process is in the ready state

   answer: a — When the page is not in the memory  
   explanation: A page fault is the trap raised when the referenced page is not resident, so the OS must fetch it from disk.

### Practice Questions (9)

1. **Thrashing in an operating system refers to:** *[nipu bhai mcq clouditorg exam]*  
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

## Linux Commands & Administration (16)

### Linux/UNIX Commands & Administration (14)

#### Previous Year Questions (14)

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

8. **User passwords in Linux are stored as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*  
   (a) Direct text data  
   (b) Encrypted using some sort of hashing function  
   (c) Encrypted using mono-alphabetic cipher  
   (d) Encrypted using homophonic substitution cipher

   answer: b — Encrypted using some sort of hashing function  
   explanation: Linux stores a salted one-way hash in /etc/shadow, so the original password cannot be recovered from it.

9. **Which of the following Linux command has incorrect syntax?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*  
   (a) cat sample.txt | grep -v a | sort - r  
   (b) chown:group3 File 1  
   (c) chmoda+rx viewer.sh  
   (d) None of the above

   answer: c — chmoda+rx viewer.sh  
   explanation: The command name and its mode argument must be separated, so it should read chmod a+rx viewer.sh. 

10. **What is the maximum size of a file allowed in Linux with the following data Block Size = 4KB, inode data pointer size = 4 byte?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*  
   (a) 1 TB  
   (b) Less than 4TB  
   (c) 2TB+2GB+2MB+64KB  
   (d) More than 4 TB

   answer: d — More than 4 TB  
   explanation: 4 KB blocks with 4-byte pointers give 1024 pointers per block, so 12 direct + single + double + triple indirect reaches about 4 TB plus 4 GB, 4 MB and 48 KB.

11. **Which UNIX/Linux command is used to make all files and sub-directories in the directory "progs" executable by all users?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*  
   (a) chmod -R a+x progs  
   (b) chmod -R 222 progs  
   (c) chmod -X a+x progs  
   (d) chmod -X 222 progs

   answer: a — chmod -R a+x progs  
   explanation: -R applies the change recursively through the directory, and a+x adds execute permission for all users.

12. **In UNIX, the login prompt can be changed by changing the content of the file-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*  
   A) gettydefs  
   B) contrab  
   C) inittab  
   D) init

   answer: A — gettydefs  
   explanation: /etc/gettydefs holds the terminal line settings and the login prompt string that getty displays.

13. **Which of the following UNIX commands allows scheduling a program to be executed at specifies time?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*  
   A) nice  
   B) cron  
   C) date and time  
   D) schedule

   answer: B — cron  
   explanation: The cron daemon runs jobs at the times listed in crontab.

14. **What command is used to remove files UNIX?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) dm  
   B) rm  
   C) delete  
   D) erase

   answer: B — rm  
   explanation: rm removes files, and rm -r removes directories with their contents.

### Database Roles & Privileges (1)

#### Previous Year Questions (1)

1. **USER150, USER153 can do certain tasks and USER151, USER152 can also do certain tasks as depicted in the picture. For this reason, two ________ have been created.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)]*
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

### Windows Networking Utilities (1)

#### Previous Year Questions (1)

1. **You need to determine whether IP information has been assigned to your Windows NT. Which utility should you use?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) NBTSTAT  
   B) NETSTAT  
   C) IPCONFIG  
   D) WINTPCFG

   answer: C — IPCONFIG  
   explanation: ipconfig displays the IP address, subnet mask and default gateway assigned to each interface.

## Deadlock (12)

### Previous Year Questions (8)

1. **Which condition is necessary for deadlock?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Preemption  
   B) Resource sharing  
   C) Circular wait  
   D) CPU utilization

   answer: C — Circular wait  
   explanation: Circular wait is one of the four necessary deadlock conditions, along with mutual exclusion, hold and wait, and no preemption.

2. **A system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. Which one of the following values of N could lead to a deadlock?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: N = 6 — none of the printed options  
   explanation: Deadlock is impossible while R ≥ N(max-1)+1, so 6 ≥ N+1 means N up to 5 is always safe; only 6 processes each holding one resource and needing one more can deadlock. Every printed option (1, 2, 3, 4) is ≤ 5, so none of them can deadlock — verified.

3. **Which one of the following is the deadlock avoidance algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) banker’s algorithm  
   b) round-robin algorithm  
   c) Elevator algorithm  
   d) karn’s algorithm

   answer: a — banker's algorithm  
   explanation: The banker's algorithm grants a request only if the resulting state is still safe, which avoids deadlock rather than merely detecting it.

4. **Which of the following is not a deadlock handling strategy?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*  
   a) Deadlock prevention  
   b) Timeout  
   c) Deadlock detection and recovery  
   d) Deadlock annihilation

   answer: d — Deadlock annihilation  
   explanation: The real strategies are prevention, avoidance, detection and recovery, and ignoring the problem; "annihilation" is not one of them.

5. **A system has 12 magnetic tape drives and 3 processes: PO, PI, and P2. Process PO requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives. The current allocation tape drives of processes P0, PI and P2 is 5, 2, 2, respectively. Which of the following sequence is a safe sequence?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) P0, PI, P2  
   b) P1, P2, P0  
   c) P2, P0, P1  
   d) P1, P0, P2

   answer: d — P1, P0, P2  
   explanation: 3 drives are free; P1 needs 2 and finishes releasing 4 (7 free... 5 available), then P0 needs 5 and finishes releasing 10, leaving enough for P2's 7.

6. **A computer system has 6 type drives and each process may need 3 type drives. What is the maximum number of processes than is guaranteed to be deadlock free?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
   a) 4  
   b) 3  
   c) 2  
   d) None  

   answer: c — 2  
   explanation: Deadlock is impossible while 6 ≥ N(3-1)+1, so 2N ≤ 5 and N can be at most 2.

7. **Consider the following table named “Course”-**  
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

8. **The request and release of resources are-** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) Command line  
   (b) Interrupts statements  
   (c) System calls  
   (d) Special program

   answer: c — System calls  
   explanation: A process asks the kernel for a resource and gives it back through system calls, the controlled interface into the OS.

### Practice Questions (4)

1. **Which of the following is NOT a necessary condition for deadlock?** *[nipu bhai mcq clouditorg exam]*  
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

## File Systems & Disk Management (9)

### Previous Year Questions (4)

1. **A system has two IDE hard drives that are each divided into primary and extended partitions, which drive letter is assigned to the primary partition of the second drive?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) C  
   (b) D  
   (c) E  
   (d) F

   answer: b — D  
   explanation: DOS-style lettering gives every primary partition a letter first, so the first drive's primary is C and the second drive's primary is D; the extended partitions follow as E and F.

2. **Which of the following is not a true statement?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Deleted files can be found in recycle bin  
   b) Deleted files in recycle bin can be restored  
   c) Disk space can be increased by sending files into recycle bin  
   d) There may have multiple recycle bin

   answer: c — Disk space can be increased by sending files into recycle bin  
   explanation: The Recycle Bin only moves files; the space is freed when the bin is emptied.

3. **Which of the following file name extension suggests that the file is backup of another file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. TXT  
   b. COM  
   c. BAS  
   d. BAK

   answer: d — BAK  
   explanation: A .BAK file is the saved backup copy of another file.

4. **"INI" extension refers usually what kind of file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Image file  
   b. System file  
   c. Hypertext file  
   d. Image Color Matching Profile file

   answer: b — System file  
   explanation: .INI files hold initialisation and configuration settings for Windows and its applications.

### Practice Questions (5)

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

## Process Synchronization (2)

### Previous Year Questions (2)

1. **A counting semaphore was initialized to 10. Then 6 wait operations and 4 signal operations were completed on this semaphore. The resulting value of the semaphore is___** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) 0  
   (b) 10  
   (c) 8  
   (d) 12

   answer: c — 8  
   explanation: Each wait decrements and each signal increments, so 10 - 6 + 4 = 8.

2. **A critical section is a program segment-** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) which should run in a certain specified amount of time  
   (b) which avoids deadlocks  
   (c) where shared resources are accessed  
   (d) which must be enclosed by a pair of semaphore (wait and signal) operations

   answer: c — where shared resources are accessed  
   explanation: The critical section is the part of a program that touches shared data, and only one process may be inside it at a time.
