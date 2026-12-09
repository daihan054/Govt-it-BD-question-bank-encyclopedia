<!-- TOC START -->
**Table of Contents** — 3 subtopics · 7 questions

MCQ **practice questions** for **Operating System**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Virtual Memory & Paging (4)](#virtual-memory--paging-4)
- [OS Concepts & Multiprogramming (2)](#os-concepts--multiprogramming-2)
- [File Systems & Disk Management (1)](#file-systems--disk-management-1)

<!-- TOC END -->

---

## Virtual Memory & Paging (4)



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

## OS Concepts & Multiprogramming (2)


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

## File Systems & Disk Management (1)

1. **Which cryptography approach is most often used by today's internet businesses and users?** *[nipu bhai mcq 527]*  
   (a) Public key infrastructure  
   (b) Output feedback  
   (c) Encrypting File System  
   (d) Single sign-on

   answer: a — Public key infrastructure  
   explanation: PKI uses asymmetric cryptography (public and private keys) for secure communication, authentication, and digital signatures. Widely used for SSL/TLS, e-commerce, email encryption.
