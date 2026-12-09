<!-- TOC START -->
**Table of Contents** — 4 subtopics · 11 questions

MCQ **practice questions** for **Data Structure**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Stack & Queue (6)](#stack--queue-6)
- [Tree & Binary Search Tree (3)](#tree--binary-search-tree-3)
- [Hashing & Hash Tables (1)](#hashing--hash-tables-1)
- [Graphs & Graph Theory (1)](#graphs--graph-theory-1)

<!-- TOC END -->

---

## Stack & Queue (6)




1. **Suppose that a process is in 'BLOCKED' state waiting for some I/O service. When the service is completed, it goes to the** *[nipu bhai mcq 545]*  
   (a) RUNNING state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

   answer: b — READY state  
   explanation: When process in blocked state waiting for some I/O services, whenever the services is completed it goes in the ready queue of the ready state.

2. **A FIFO replacement algorithm associates with each page the** *[nipu bhai mcq 570]*  
   (a) time it was brought into memory  
   (b) size of the page in memory  
   (c) page after and before it  
   (d) all of the mentioned

   answer: a — time it was brought into memory  
   explanation: FIFO records, for each page, the time it was brought into memory, and evicts the one that has been resident longest.

3. **Suppose that the head of a moving head disk with 192 tracks, numbered 0 to 191, is currently serving a request at track 80 and has just finished at track 62. The queue of the request is kept in the FIFO order: 119, 58, 114, 28, 111, 55, 103, 30, 75. What is the total number of tracks traversed by head movements needed to satisfy these request for the Elevator disk-scheduling algorithms?** *[nipu bhai mcq 579]*  
   (a) 143  
   (b) 130  
   (c) 177  
   (d) 547

   answer: d — 547  
   explanation: Total number of tracks traversed ⇒ (119 – 80) + (119 – 58) + (114 – 58) + (114 – 28) + (111 – 28) + (111 – 55) + (103 – 55) + (103 – 30) + (75 – 30) ⇒ 39 + 61 + 56 + 86 + 83 + 56 + 48 + 73 + 45 ⇒ 547 tracks

4. **The processes that are residing in main memory and are ready and waiting to execute are kept on a list called ________** *[nipu bhai mcq 584]*  
   (a) job queue  
   (b) ready queue  
   (c) execution queue  
   (d) process queue

   answer: b — ready queue  
   explanation: Processes in main memory that are ready and waiting for the CPU are held on the ready queue. The job queue holds all processes in the system.

5. **Ready queue contains:** *[nipu bhai mcq 585]*  
   (a) Blocked processes  
   (b) Terminated processes  
   (c) I/O-bound processes  
   (d) Ready-to-run processes

   answer: d — Ready-to-run processes  
   explanation: The ready queue contains processes that are prepared to run, but the CPU is currently busy with other tasks.

6. **Bounded capacity and Unbounded capacity queues are referred to as ________** *[nipu bhai mcq 590]*  
   (a) Programmed buffering  
   (b) Automatic buffering  
   (c) User defined buffering  
   (d) No buffering

   answer: b — Automatic buffering  
   explanation: Bounded capacity and Unbounded capacity queues are referred to as Automatic buffering. Buffer capacity of the Bounded capacity queue is finite length and buffer capacity of the Unbounded queue is infinite.

## Tree & Binary Search Tree (3)



1. **Which of the following is a hierarchical file organization?** *[nipu bhai mcq 590]*  
   (a) Single-level directory  
   (b) Two-level directory  
   (c) Tree-structured directory  
   (d) None of the above

   answer: c — Tree-structured directory  
   explanation: A tree-structured directory allows directories and subdirectories in a hierarchical manner, making file management easier.

2. **Which of the following symbols table implementation is based on the property of locality of reference?** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) Hash table  
   (b) Search tree  
   (c) Self-organizing list  
   (d) Linear list

   answer: c — Self-organizing list  
   explanation: A self-organizing list is a list that reorders its element based on some self-organizing heuristic to improve average access time. It takes nearly constant time for element access in the best case.

3. **Consider a syntax directed translation scheme. If the value of an attribute of a node is a function of the attributes of its children, then the attribute is called a** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Canonical attribute  
   (b) Synthesized attribute  
   (c) Inherited attribute  
   (d) None of the above

   answer: a — Canonical attribute  
   explanation: A synthesized attribute is an attribute of the non- terminal on the left-hand-side of a production. These attributes represent information that is being passed yp by the parse tree.

## Hashing & Hash Tables (1)





1. **Which process converts plaintext into ciphertext?** *[nipu bhai mcq 520]*  
   (a) Decryption  
   (b) Encryption  
   (c) Hashing only  
   (d) Routing

   answer: b — Encryption  
   explanation: Encryption transforms plaintext into ciphertext.

## Graphs & Graph Theory (1)



1. **The resource allocation graph is not applicable to a resource allocation system ________** *[nipu bhai mcq 589]*  
   (a) with multiple instances of each resource type  
   (b) with a single instance of each resource type  
   (c) single & multiple instances of each resource type  
   (d) none of the mentioned

   answer: a — with multiple instances of each resource type  
   explanation: A resource allocation graph detects deadlock reliably only with a single instance of each resource type; with multiple instances a cycle no longer proves deadlock, so the graph does not apply.
