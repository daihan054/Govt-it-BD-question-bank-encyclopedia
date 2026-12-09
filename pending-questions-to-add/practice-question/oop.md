<!-- TOC START -->
**Table of Contents** — 3 subtopics · 5 questions

MCQ **practice questions** for **Object Oriented Programming**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Abstract Classes (3)](#abstract-classes-3)
- [Encapsulation & Access Modifiers (1)](#encapsulation--access-modifiers-1)
- [Constructors & Destructors (1)](#constructors--destructors-1)

<!-- TOC END -->

---

## Abstract Classes (3)


1. **Consider three CPU-intensive processes which required 10, 20 and 30 time units and arrives at times 0, 2 and 6 respectively. How many context switches are needed if the operating system implements a shortest remaining time first scheduling algorithm? Do not count the context switch at time 0 and at the end.** *[nipu bhai mcq 558]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: Process will be executed as: P1 = 0 – 10 P2 = 10 - 30 P3 = 30 - 60 Context Switching is switching CPU from one process to another. So, 1 context switch is required to switch from P1 to P2. 2nd context switch is required to switch from P2 to P3. So, total number of context switch required are = 2

2. **An operating system implements a policy that requires a process to release all resources before making a request for another resource.** *[nipu bhai mcq 566]*  
   (a) Both starvation and deadlock can occur  
   (b) Starvation can occur but deadlock cannot occur  
   (c) Starvation cannot occur but deadlock can occur  
   (d) Neither starvation nor deadlock can occur

   answer: d — Neither starvation nor deadlock can occur  
   explanation: The given operating system follows deadlock prevention policy which also ensures neither starvation nor deadlock can occur.

3. **An operating system's primary function includes which of the following?** *[nipu bhai mcq 584]*  
   (a) Providing user interface  
   (b) Managing hardware resources  
   (c) Keeps track of each byte in main memory (RAM)  
   (d) All of the above

   answer: d — All of the above  
   explanation: Function of Operating System 1. Process Management Creates, schedules, and terminates processes. Handles multitasking and ensures CPU is shared efficiently. Manages process synchronization and communication (IPC – Interprocess Communication). 2. Memory Management Keeps track of each byte in main memory (RAM). 3. File System Management Organizes data in files and directories. Controls access permissions and storage allocation. Provides file operations: create, read, write, delete, copy, move. 4. Device/Hardware Management Manages I/O devices using device drivers. 5. Security and Access Control 6. User Interface Provides CLI (Command Line Interface) or GUI (Graphical User Interface). 7. Networking Manages network connections and protocols. 8. Job and Resource Scheduling Optimizes CPU, memory, and I/O usage. Implements scheduling algorithms like FCFS, SJF, Round Robin, Priority. 9. Error Detection and Handling Monitors the system for errors (hardware/software). Provides recovery mechanisms to maintain stability. 10. Performance Monitoring Tracks system performance. Provides logs and statistics for optimization and troubleshooting

## Encapsulation & Access Modifiers (1)



1. **Which of the following networks extends a private network across public networks?** *[nipu bhai mcq 488]*  
   (a) virtual private network  
   (b) local area network  
   (c) storage area network  
   (d) enterprise private network

   answer: a — virtual private network  
   explanation: A virtual private network extends a private network across a public network, and enables users to send and receive data across shared or public networks as if their computing devices were directly connected to the private network. VPN provides enhanced security and online anonymity to users on the internet. It is also used to unblock websites which are unavailable in certain regions.

## Constructors & Destructors (1)



1. **The client in socket programming must know which information?** *[nipu bhai mcq 493]*  
   (a) IP address of Server  
   (b) Port number  
   (c) Both IP address of Server & Port number  
   (d) Only its own IP address

   answer: c — Both IP address of Server & Port number  
   explanation: The client in socket programming must know IP address of Server as it has to use that IP address in order to initialize the socket class constructor. That is how the client requests a connection to the server.
