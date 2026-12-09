<!-- TOC START -->
**Table of Contents** — 2 subtopics · 5 questions

MCQ **practice questions** for **Database**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [SQL Commands & Queries (3)](#sql-commands--queries-3)
- [DBMS Concepts & Architecture (2)](#dbms-concepts--architecture-2)

<!-- TOC END -->

---

## SQL Commands & Queries (3)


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

## DBMS Concepts & Architecture (2)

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
