<!-- TOC START -->
**Table of Contents** — 3 subtopics · 14 questions

MCQ **previous-year questions** for **Computer Fundamental**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Computer Fundamentals & Generations (8)](#computer-fundamentals--generations-8)
- [ICT & Emerging Technology (5)](#ict--emerging-technology-5)
- [Hardware Components & Peripherals (1)](#hardware-components--peripherals-1)

<!-- TOC END -->

---

## Computer Fundamentals & Generations (8)




1. **Address block 192.168.16.0/20 contains ________ IP addresses.** *[49th BCS nipu bhai mcq 482]*  
   (a) 1024  
   (b) 4096  
   (c) 2048  
   (d) 65536

   answer: b — 4096  
   explanation: A /20 prefix leaves 32 - 20 = 12 host bits, so the block holds 2^12 = 4,096 addresses.

2. **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Average  
   (b) No#of-students  
   (c) Xyz  
   (d) y23z

   answer: b — No#of-students  
   explanation: A C identifier may use only letters, digits and the underscore and must not start with a digit, so No#of-students is invalid - it contains '#' and '-'. The other three are valid names.

3. **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Multiplication  
   (b) Bitwise OR  
   (c) Addition  
   (d) Division

   answer: b — Bitwise OR  
   explanation: A bitwise OR is a single pass over the bits with no carry or borrow, so the ALU finishes it in one cycle - faster than addition, and far faster than multiplication or division.

4. **Issuance of cash through terminal outside bank is an example of** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) terminals  
   (b) interfaces  
   (c) hardware devices  
   (d) telecommunication

   answer: a — terminals  
   explanation: Cash dispensed by a machine outside the bank comes from a terminal - an ATM is a remote terminal of the bank's system.

5. **How many layer internet protocol suites?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) 7  
   (b) 5  
   (c) 3  
   (d) 4

   answer: d — 4  
   explanation: The TCP/IP protocol suite has four layers: network access (link), internet, transport and application. The OSI model is the one with seven.

6. **What of the following is a useful technique of Password security?** *[Senior Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Storing passwords in a text file  
   (b) Encryption  
   (c) Salted Hash  
   (d) Plain text storage

   answer: c — Salted Hash  
   explanation: A salted hash is the sound way to keep passwords: the hash cannot be reversed and the per-user salt defeats rainbow tables. Plain text or a text file stores them readable, and plain encryption can be undone with the key.

7. **Direct Memory Access allows:** *[49th Special BCS nipu bhai mcq 570]*  
   (a) CPU to execute instructions while I/O transfers data directly to memory  
   (b) Only CPU controlled data transfer  
   (c) memory to execute instructions independently  
   (d) Reducing cache hi Sequential

   answer: a — CPU to execute instructions while I/O transfers data directly to memory  
   explanation: DMA lets a controller move data between a device and memory on its own, so the CPU is free to execute instructions instead of copying every word itself.

8. **The maximum number of processes that can be in ready state in computer system with n CPU's is—** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583]*  
   (a) n  
   (b) n^2  
   (c) 2n  
   (d) indepent of n

   answer: d — indepent of n  
   explanation: The ready state is a queue in memory, and its length does not depend on how many CPUs there are - n CPUs only limit how many can be running at once, not how many can be ready.

## ICT & Emerging Technology (5)




1. **How many layers are there in the software part of networking framework?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 485]*  
   (a) Three  
   (b) Sever  
   (c) Four  
   (d) Five

   answer: b — Sever  
   explanation: Counting the software part of the networking framework, the book's answer is seven - the seven layers of the OSI model, which are implemented in software above the hardware.

2. **Extranet allows—** *[Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 485]*  
   (a) insiders only  
   (b) authorized outsides only  
   (c) all outside  
   (d) both inside and authentic outsides

   answer: d — both inside and authentic outsides  
   explanation: An extranet opens part of an organisation's private network to chosen outsiders - suppliers or partners - while insiders keep full access. So both insiders and authorised outsiders can use it.

3. **Which of the following is not antivirus software?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 510]*  
   (a) Win-pro  
   (b) AVG  
   (c) MeAfee  
   (d) Symantec

   answer: a — Win-pro  
   explanation: Win-pro is not an antivirus product. AVG, McAfee and Symantec are all well-known antivirus vendors.

4. **Which of the following is not antivirus software?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 525]*  
   (a) Win-pro  
   (b) AVG  
   (c) MeAfee  
   (d) Symantec

   answer: a — Win-pro  
   explanation: Win-pro is not an antivirus product, while AVG, McAfee and Symantec are.

5. **Which of the following is an Administrative Control?** *[Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Security Guards  
   (b) User Training Program  
   (c) Smart Cards  
   (d) Encryption

   answer: b — User Training Program  
   explanation: A user training program is an administrative control: it works through policy and people rather than hardware or code. Security guards are a physical control, and smart cards and encryption are technical controls.

## Hardware Components & Peripherals (1)




1. **Main Memory কোনটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 482]*  
   (a) RAM  
   (b) ROM  
   (c) HDD  
   (d) Floppy

   answer: a — RAM  
   explanation: RAM is the main memory - the CPU reads and writes program data there directly while a program runs. ROM holds firmware, and a hard disk and a floppy are secondary storage.
