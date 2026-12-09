<!-- TOC START -->
**Table of Contents** — 4 subtopics · 29 questions

MCQ **practice questions** for **Database**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [DBMS Concepts & Architecture (16)](#dbms-concepts--architecture-16)
- [SQL Commands & Queries (7)](#sql-commands--queries-7)
- [Indexing & Query Optimization (4)](#indexing--query-optimization-4)
- [Normalization (2)](#normalization-2)

<!-- TOC END -->

---

## DBMS Concepts & Architecture (16)









1. **Which of the following maintains the Domain Name System?** *[nipu bhai mcq 488]*  
   (a) a single server  
   (b) a single computer  
   (c) distributed database system  
   (d) none of the mentioned

   answer: c — distributed database system  
   explanation: A domain name system is maintained by a distributed database system. It is a collection of multiple, logically interrelated databases distributed over a computer network.

2. **Which pillar of the CIA Triad is compromised if an unauthorized hacker modifies account balances in a bank database?** *[nipu bhai mcq 507]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) Non-repudiation

   answer: b — Integrity  
   explanation: Unauthorized modification or tampering with data directly violates the Integrity principle.

3. **Which tool could be used for detecting vulnerability through sql injection?** *[nipu bhai mcq 510]*  
   (a) nmap  
   (b) sqlmap  
   (c) bit defender  
   (d) UML

   answer: b — sqlmap  
   explanation: sqlmap automates finding and exploiting SQL injection holes in web applications. nmap scans ports, Bitdefender is an antivirus and UML is a modelling notation.

4. **When there is an excessive amount of data flow, which the system cannot handle, ______ attack takes place.** *[nipu bhai mcq 512]*  
   (a) Database crash attack  
   (b) DoS (Denial of Service) attack  
   (c) Data overflow Attack  
   (d) Buffer Overflow attack

   answer: d — Buffer Overflow attack  
   explanation: The Buffer overflow attack takes place when an excessive amount of data occurs in the buffer, which it cannot handle and lead to data being over-flow into its adjoined storage. This attack can cause a system or application crash and can lead to malicious entry-point.

5. **Which of this is an example of physical hacking?** *[nipu bhai mcq 513]*  
   (a) Remote Unauthorised access  
   (b) Inserting malware loaded USB to a system  
   (c) SQL Injection on SQL vulnerable site  
   (d) DDoS (Distributed Denial of Service) attack

   answer: b — Inserting malware loaded USB to a system  
   explanation: If a suspicious gain access to server room or into any confidential area with a malicious pen-drive loaded with malware which will get triggered automatically once inserted to USB port of any employee's PC; such attacks come under physical hacking, because that person in gaining unauthorized physical access to any room or organization first, then managed to get an employee's PC also, all done physically – hence breaching physical security.

6. **The primary objective of a Denial-of-Service attack is to:** *[nipu bhai mcq 514]*  
   (a) Steal encrypted passwords  
   (b) Make a service unavailable to legitimate users  
   (c) Modify database records  
   (d) Guess user passwords

   answer: b — Make a service unavailable to legitimate users  
   explanation: A Denial-of-Service attack aims to make a service unavailable to its legitimate users by exhausting its bandwidth, connections or CPU. Stealing or changing data is not its purpose.

7. **Consider the following:** *[nipu bhai mcq 514]*  
   A server receives an enormous number of requests.
   Legitimate users cannot access the service.
   The attack originates from many compromised machines.
   The attack is most likely:

   (a) Phishing  
   (b) DDoS  
   (c) SQL Injection  
   (d) Brute Force

   answer: b — DDoS  
   explanation: A flood of requests from many compromised machines that locks legitimate users out is a DDoS attack. Phishing, SQL injection and brute force do not work by exhausting a service.

8. **Consider the following statements:** *[nipu bhai mcq 514]*  
   1. SQL Injection targets database queries.
   2. It can potentially expose confidential data.
   3. Parameterized queries can help prevent it.
   4. It is primarily a physical security attack.
   Which are correct?

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) All four

   answer: b — 1, 2 and 3 only  
   explanation: SQL injection targets the database query, can expose confidential data, and parameterized queries are the standard defence, so statements 1, 2 and 3 hold. It is a software attack, not a physical one, so statement 4 is wrong.

9. **An attacker repeatedly tries different password combinations until the correct password is found. This is:** *[nipu bhai mcq 514]*  
   (a) Phishing  
   (b) Brute-force attack  
   (c) DNS spoofing  
   (d) SQL injection

   answer: b — Brute-force attack  
   explanation: Trying password after password until one works is a brute-force attack. Phishing tricks the user into handing the password over instead.

10. **Match the following:** *[nipu bhai mcq 514]*  
   | Attack | Characteristic |
   |---|---|
   | P. Phishing | 1. Repeated password guessing |
   | Q. SQL Injection | 2. Deceptive communication |
   | R. Brute Force | 3. Malicious database input |
   | S. DDoS | 4. Service unavailability |
   Choose the correct combination:

   (a) P-2, Q-3, R-1, S-4  
   (b) P-3, Q-2, R-4, S-1  
   (c) P-1, Q-4, R-2, S-3  
   (d) P-4, Q-1, R-3, S-2

   answer: a — P-2, Q-3, R-1, S-4  
   explanation: Phishing is deceptive communication, SQL injection feeds malicious input into a database query, brute force is repeated password guessing and DDoS makes a service unavailable - so P-2, Q-3, R-1, S-4.

11. **______ is the practice and precautions taken to protect valuable information from unauthorised access, recording, disclosure or destruction.** *[nipu bhai mcq 516]*  
   (a) Network Security  
   (b) Database Security  
   (c) Information Security  
   (d) Physical Security

   answer: c — Information Security  
   explanation: Information Security (abbreviated as InfoSec) is a process or set of processes used for protecting valuable information for alteration, destruction, deletion or disclosure by unauthorised users.

12. **Which of the following is a component of cyber security?** *[nipu bhai mcq 533]*  
   (a) Internet Of Things  
   (b) AI  
   (c) Database  
   (d) Attacks

   answer: a — Internet Of Things  
   explanation: The Internet of Things (IoT) is a network of physical objects embedded with sensors, software, and other technologies to connect and exchange data with other devices and systems through the internet.

13. **Which of the following is a type of cyber attack?** *[nipu bhai mcq 533]*  
   (a) Phishing  
   (b) SQL Injections  
   (c) Password Attack  
   (d) All of the above

   answer: d — All of the above  
   explanation: Attacks are Phishing, SQL Injections, and Password Attack. Phishing: The attacker sends a large number of fraudulent emails and gains access to the system. SQL Injections: The attacker gains access to the protected information by adding malicious code to the SQL server. Password Attack: Attackers gain access to the passwords unethically and gain access to the confidential data.

14. **Which of the following is an example of social engineering attack?** *[nipu bhai mcq 534]*  
   (a) SQL Injection  
   (b) Phishing email  
   (c) Denial of Service (DoS)  
   (d) Man-in-the-middle

   answer: b — Phishing email  
   explanation: Social engineering manipulates people to divulge confidential information. Phishing emails trick users into giving passwords or sensitive data.

15. **Which table is a permanent data bases that has an entry for each terminal symbol?** *[nipu bhai mcq 613], [nipu bhai mcq 626]*  
   (a) Terminal table  
   (b) Literal table  
   (c) Identifier table  
   (d) Reductions

   answer: a — Terminal table  
   explanation: Terminal table is permanent database that has an entry for each terminal symbol.

16. **____ is not an application of AI.** *[nipu bhai mcq 690]*  
   (a) Database Management System  
   (b) Digital Assistants  
   (c) Natural Language Processing  
   (d) Computer Vision

   answer: a — Database Management System  
   explanation: DBMS is a traditional software system for managing dat(a) Digital assistants, NLP, and computer vision are direct applications of AI.

## SQL Commands & Queries (7)










1. **In a sliding window ARQ scheme, the transmitter's window size is N and the receiver's window size is M. The minimum number of distinct sequence numbers required to ensure correct operation of the ARQ scheme is** *[nipu bhai mcq 466]*  
   (a) min (M, N)  
   (b) max (M, N)  
   (c) M + N  
   (d) MN

   answer: c — M + N  
   explanation: In sliding window protocol: Minimum number of sequence number = M+N Since at any time number of unacknowledged frames are Mat receiver and same time N packets are transmitted by sender. So, M+ Ns minimum sequence number.

2. **How do two devices become part of a network?** *[nipu bhai mcq 488]*  
   (a) PIDs of the processes running of different devices are same  
   (b) a process in one device is able to exchange information with a process in another device  
   (c) a process is active and another is inactive  
   (d) a process is running on both devices

   answer: b — a process in one device is able to exchange information with a process in another device  
   explanation: A computer network, or data network, is a digital telecommunications network which allows nodes to share resources. In computer networks, computing devices exchange data with each other using connections between nodes. The nodes have certain processes which enable them to share a specific type of data using a distinct protocol.

3. **Which of the following statement is/are FALSE?** *[nipu bhai mcq 493]*  
   (i) A firewall acts as a packet filter inspecting all the packets entering the local network.
   (ii) Digital signatures do not provide no repudiation.
   (iii) Asymmetric cryptography uses both public and private keys.

   (a) Only (ii) and (iii)  
   (b) Only (ii)  
   (c) (iii) Only  
   (d) None of the above

   answer: b — Only (ii)  
   explanation: Option a: A firewall acts as a packet filter inspecting all the packets entering the local network. True, A packet-filtering firewall examines each packet that crosses the firewall and tests the packet according to a set of rules that you set up. If the packet passes the test, it's allowed to pass to the local network. If the packet doesn't pass, it's rejected. Packet filters are the least expensive type of firewall. Option b: Digital signatures do not provide nonrepudiation. False, Digital signatures (combined with other measures) can offer non-repudiation when it comes to online transactions, where it is crucial to ensure that a party to a contract or a communication can't deny the authenticity of their signature on a document or send the message in the first place. Option c: Asymmetric cryptography uses both public and private keys. True, Asymmetric Encryption uses two distinct, yet related keys. One key, the Public Key, is used for encryption and the other, the Private Key, is for decryption. As implied in the name, the Private Key is intended to be private so that only the authenticated recipient can decrypt the message. Hence the correct answer is Only (ii).

4. **When integrity is lacking in a security system, ______ occurs.** *[nipu bhai mcq 515]*  
   (a) Database hacking  
   (b) Data deletion  
   (c) Data tampering  
   (d) Data leakage

   answer: c — Data tampering  
   explanation: The term data tampering is used when integrity is compromised in any security model and checking its integrity later becomes costlier. Example: let suppose you sent $50 to an authorised person and in between a Man in the Middle (MiTM) attack takes place and the value has tampered to $500. This is how integrity is compromised.

5. **If a system contains n processors and n processes then what will be maximum and minimum processes in running state respectively.** *[nipu bhai mcq 554]*  
   (a) n, n  
   (b) n, 0  
   (c) n², 0  
   (d) n², n²

   answer: b — n, 0  
   explanation: When system contains 'n' processor and 'n' processes, then maximum number of processes in running state can be 'n' with each processor containing maximum of one process in the running state. The minimum number is zero with no processor having a process in running state.

6. **If there are 32 segments, each of size 1 K bytes, then the logical address should have** *[nipu bhai mcq 572]*  
   (a) 13 bits  
   (b) 14 bits  
   (c) 15 bits  
   (d) 16 bits

   answer: c — 15 bits  
   explanation: To specify a particular segment, 5 bits are required (since 2^5 = 32). Having selected a segment, to select a particular byte one needs 10 bits (since 2^10 1K byte). So, totally 5 + 10 = 15 bits are needed.

7. **Pushing an element into stack already having five elements and stack size of 5, then stack becomes** *[nipu bhai mcq 729]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

   answer: a — Overflow  
   explanation: The stack is filled with 5 elements and pushing one more element causes a stack overflow. This results in overwriting memory, code and loss of unsaved work on the computer.

## Indexing & Query Optimization (4)

1. **Which in-place procedure deletes the element at index k from a 1D array of length n (shifting remaining)?** *[nipu bhai mcq 722]*  
   (a) Swap A[k] with A[n−1], then reduce length by 1  
   (b) For i from k to n−2, set A[i] = A[i+1]  
   (c) Mark A[k] as null  
   (d) Reverse subarray [k..n−1]

   answer: b — For i from k to n−2, set A[i] = A[i+1]  
   explanation: Shifts all elements after index k one position left to fill the gap, effectively deleting the element at k in-place.

2. **When does the Array Index Out Of Bounds Exception occur?** *[nipu bhai mcq 728]*  
   (a) Compile-time  
   (b) Run-time  
   (c) Not an error  
   (d) Not an exception at all

   answer: b — Run-time  
   explanation: array index out of bounds exception is a run-time exception and the compilation is error-free.

3. **What are the advantages of arrays?** *[nipu bhai mcq 728]*  
   (a) Objects of mixed data types can be stored  
   (b) Elements in an array cannot be sorted  
   (c) Index of first element of an array is 1  
   (d) Easier to store elements of same data type

   answer: d — Easier to store elements of same data type  
   explanation: Arrays stores elements of same data type and present in continuous memory locations. Arrays are of fixed size. If we insert elements less than the allocated size, unoccupied positions can’t be used again. Wastage will occur in memory.

4. **The data structure required for Breadth First Traversal on a graph is?** *[nipu bhai mcq 730]*  
   (a) Stack  
   (b) Array  
   (c) Queue  
   (d) Tree

   answer: c — Queue  
   explanation: In Breadth First Search Traversal, BFS, starting vertex is first taken and adjacent vertices which are unvisited are also taken. Again, the first vertex which was added as an unvisited adjacent vertex list will be considered to add further unvisited vertices of the graph. To get first unvisited vertex we need to follows First In First Out principle. Queue uses FIFO principle. 147. \*\*Consider the following statements:\*\* i. First-in-first out types of computations are efficiently supported by STACKS. ii. Implementing LISTS on linked lists is more efficient than implementing LISTS on an array for almost all the basic LIST operations. iii. Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices. iv. Last-in-first-out type of computations are efficiently supported by QUEUES. Which of the following is correct? [nipu bhai mcq 730] a) (ii) is true b) (i) and (ii) are true c) (iii) is true d) (ii) and (iv) are true Ans: c \*\*The correct statement is: iii.\*\* Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices. i. STACKS are used to implement Last-in-First-Out (LIFO) operations, not First-in-First-out (FIFO) operations. Therefore, statement i is incorrect. ii. Implementing LISTS on a linked list is more efficient for some operations, such as adding or removing elements in the middle of the list, but it is less efficient for other operations, such as accessing elements by index. Therefore, the statement is incorrect. iii. Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices. This is because with a circular array, the front and rear indices wrap around when they reach the end of the array, making it more efficient to enqueue and dequeue elements. Therefore, the statement is correct. iv. QUEUES are used to implement First-in-First-out (FIFO) operations, not Last-in-First-out (LIFO) operations. Therefore, statement iv is incorrect. Hence Option (C) is the correct answer.

## Normalization (2)








1. **Cryptography primarily deals with:** *[nipu bhai mcq 520]*  
   (a) Data compression  
   (b) Secure communication  
   (c) Database normalization  
   (d) CPU scheduling

   answer: b — Secure communication  
   explanation: Cryptography is concerned with protecting information and secure communication.

2. **Which of the following is TRUE about formulae in Conjunctive Normal Form?** *[nipu bhai mcq 652]*  
   (a) For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  
   (b) For any formula, there is a truth assignment for a which all the clauses evaluate to true.  
   (c) There is a formula such that for each truth assignment at most one-fourth of the clauses evaluate to true.  
   (d) None of the above

   answer: a — For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  
   explanation: In conjunction normal form, for any particular assignment of truth values, all except one clause, will always evaluate to true. So, the proportion of clauses which evaluate to true to the total number of clauses is equal to = (2ⁿ – 1)/2ⁿ. Now putting n = 1, 2, we get ≥ 1/2, 3/4, 7/8 .... All of these proportions are ≥ 1/2 and so choice (a) at least half of the clauses evaluate to true, is the correct answer.
