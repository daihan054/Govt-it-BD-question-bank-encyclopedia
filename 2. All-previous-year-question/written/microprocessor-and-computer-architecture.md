<!-- TOC START -->
**Table of Contents** — 11 subtopics · 180 questions

- [Microprocessor Architecture & Functions (48)](#microprocessor-architecture--functions-48)
  - [Registers & Flag Register (8)](#registers--flag-register-8)
  - [CPU, ALU & Control Unit (7)](#cpu-alu--control-unit-7)
  - [Microprocessor vs Microcontroller (6)](#microprocessor-vs-microcontroller-6)
  - [8086/8088 Architecture (6)](#80868088-architecture-6)
  - [Microprocessor Definition & Functions (5)](#microprocessor-definition--functions-5)
  - [Bus Architecture (System/Data/USB) (4)](#bus-architecture-systemdatausb-4)
  - [Bit-Width & Speed Comparisons (4)](#bit-width--speed-comparisons-4)
  - [I/O & Peripheral Interfacing (DMA, PPI, SPI) (4)](#io--peripheral-interfacing-dma-ppi-spi-4)
  - [GPU (3)](#gpu-3)
  - [Cache Memory (1)](#cache-memory-1)
- [Memory Hierarchy & Storage (35)](#memory-hierarchy--storage-35)
- [RAID Architecture & Storage (20)](#raid-architecture--storage-20)
- [Cache Memory (18)](#cache-memory-18)
- [Secondary Storage (HDD vs SSD) (15)](#secondary-storage-hdd-vs-ssd-15)
- [Instruction Pipelining & Hazards (12)](#instruction-pipelining--hazards-12)
- [Assembly Language & Addressing Modes (9)](#assembly-language--addressing-modes-9)
- [CPU Performance & Instruction Cycle (8)](#cpu-performance--instruction-cycle-8)
- [Multi-Core & Multi-Threading (7)](#multi-core--multi-threading-7)
- [RISC vs CISC Architecture (5)](#risc-vs-cisc-architecture-5)
- [8085 Microprocessor & Edge Computing (3)](#8085-microprocessor--edge-computing-3)

<!-- TOC END -->

---

# Microprocessor Architecture & Functions (48)

## Registers & Flag Register (8)

### 1. Flag Register কী? Intel 8086 Microprocessor-এর Control Flag গুলোর কাজ লিখুন। *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 697 (ET: DPI)]*

### 2. Explain four type of register. *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 CMPCT 719 (ET: N/A)]*

### 3. When does the parity bit occur in the microprocessors? What does it do? *[SGFL Assistant General Engineer 2021 CMPCT 937 (ET: BUET)]*

### 4. ১২. 8086 মাইক্রোপ্রসেসর এর Flag Register কত বিটের? *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 942 (ET: N/A)]*

### 5. What is Register? Write down the name of 5 CPU Register. *[BPSC Assistant Maintenance Engineer (CSE) 2020 CMPCT 1018 (ET: N/A)]*

### 6. In an arithmetic operation the result has even number of 1s and for another operation the result is zero. Now write the the present status of the flag register. *[DESCO Sub-Assistant Engineer (CSE) 2019 CMPCT 1120-1121 (ET: BUET)]*

### 7. 5(c) What is the flag register in 8086? Discuss how ‘flags’ are affected for signed and unsigned overflow. *[47th BCS Computer Science (971) (ET: BPSC)]*

### 8. 8086 Microprocessor এর দুটি Hardware Interrupt এবং দুটি Flag Register এর নাম লিখুন। *[Jalalabad Gas Transmission and Distribution System Ltd Sub Assistant Engineer (Computer) 17.09.2021 (ET: BUET)]*

## CPU, ALU & Control Unit (7)

### 1. ALU কী? এর কার্যপদ্ধতি চিত্রসহ বর্ণনা করুন। *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 CMPCT 405 (ET: N/A)]*

### 2. CPU এর অর্থ কি? এর কয়টি অংশ ও কি কি? *[BPSC Computer Operator 2021 CMPCT 780 (ET: N/A)]*

### 3. Central Processing Unit (CPU) -এর প্রধান কাজ কী? একটি চিত্রের সাহায্যে CPU-এর বিভিন্ন অংশ বর্ণনা করুন? *[41th BCS 2021 CMPCT 884 (ET: N/A)]*

### 4. Explain the functions of ALU and Control Unit of a Computer. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1229 (ET: N/A)]*

### 5. a) Describe the central processing parts of a computer with a diagram. *[Ministry of Finance Programmer 2013 CMPCT 1270 (ET: N/A)]*

### 6. Write Functions of the CPU in short *[Bangladesh Bank Data Entry/Control Operator 07.02.2020]*

### 7. Briefly describe computer architecture with diagram. *[BPSC Technical (Computer technology) 2025 (ET: BPSC)]*

## Microprocessor vs Microcontroller (6)

### 1. Differentiate between a microprocessor and a microcontroller. *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)], [46th BCS Computer Science (971) (ET: BPSC)]*

### 2. What exactly is a microcontroller? What distinguishes a microprocessor from a microcontroller? Mention the differences between RISC and CISC microprocessors. *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 323 (ET: BIBM)]*

### 3. (ক) Microprocessor এবং Microcontroller এর মাঝে দুইটি পার্থক্য লিখুন। *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

### 4. Difference between Microprocessor and Microcontroller. *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 870 (ET: N/A)]*

### 5. Microcontroller এবং Microprocessor এর মধ্যে Hardware Related পার্থক্য গুলো লিখুন। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1041 (ET: DPI)]*

### 6. Difference between microprocessor and micro-controller. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1233 (ET: N/A)]*

## 8086/8088 Architecture (6)

### 1. 8086 microprocessor সম্বলিত একটি ডায়াগ্রাম বা ফিগার হতে ২টি পার্ট এর নাম উল্লেখ কর? *[BTCL Junior Assistant Manager 2022 CMPCT 640 (ET: BUET)]*

   ![Block diagram of the 8086 microprocessor split into the Execution Unit on the left and the Bus Interface Unit on the right; Part-A marks the general purpose, pointer and index register block, Part-B marks the segment and instruction pointer register block, and Part-C marks the ALU feeding the flags](images/btcl-2022-8086-architecture-part-abc.jpg)

   | প্রশ্নঃ | |
   |---|---|
   | Part-A? | |
   | Part-B? | |
   | Part-C? | |

### 2. What are the difference between 8086 and 8088 microprocessors? Mention the flags of 8086 micriprocessor. *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 1273-1275 (ET: N/A)]*

### 3. 5(a) Discuss the roles of different segment registers and offset registers of 8086 microprocessor with examples. *[47th BCS Computer Science (971) (ET: BPSC)]*

### 4. Write different parts of 8086 micropreocessor: *[BGDCL Assistant Manager (CSE) 15.03.2024 (ET: BUET)]*

![](images/microprocessor-and-computer-architecture-8086-block-diagram-parts-a-to-e.webp)

### 5. 5(b) How are the byte and word data read from odd addresses and even addresses of 8086 microprocessor? Discuss with examples. *[47th BCS Computer Science (971) (ET: BPSC)]*

### 6. 4(b) What is the purpose of CS, DS, SS and ES registers in 8086 microprocessor? 4 *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

## Microprocessor Definition & Functions (5)

### 1. ছোট প্রসেসরের (Microprocessor) কাজ এক নজরে এবং কী কী? *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

### 2. What is Microprocessor? *[BARI Assistant Maintenance Engineer 26.08.2022 CMPCT 702 (ET: N/A)]*

### 3. What is Microprocessor? Explain basic component of Microprocessor. *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 868-869 (ET: N/A)]*

### 4. Microprocessor কি? এর আবিষ্কারে তথ্য ও যোগাযোগ প্রযুক্তিতে কি ধরনের অগ্রগতি সাধিত হয়েছে ব্যাখ্যা করুন। *[DMLC Assistant Teacher (ICT) 2021 CMPCT 827 (ET: N/A)]*

### 5. (১) (খ) মাইক্রো কম্পিউটার ও মাইক্রো প্রসেসরের মধ্যে পার্থক্য লিখুন। ৬ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## Bus Architecture (System/Data/USB) (4)

### 1. Maximum three word complete this below section: *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 CMPCT 431 (ET: BUET)]*

| Question | Answer |
|---|---|
| (a) Which bus transfers data between data and I/O Data Bus devices? | Data Bus |
| (b) Which register contains the address of next instructions? | Program counter |
| (c) Which register does the arithmetic and logical operation? | Arithmetic Logic Unit (ALU) |
| (d) Which system connects the hardware and software? | Operating System(OS) |
| (e) Microprocessor and other peripherals are interfaced Microcontroller, with which board? | Microcontrollers, Motherboard |

### 2. (খ) Typical মাইক্রোকম্পিউটারে কী কী বাস থাকে। একটি মাইক্রোপ্রসেসর এর সাথে RAM, ROM এবং I/O এর কানেকশন বাস এর মাধ্যমে দেখাও। *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 777 (ET: N/A)]*

### 3. (ক) System bus কী? বিভিন্ন প্রকার System bus সম্পর্কে সচিত্র আলোচনা করুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1076 (ET: N/A)]*

### 4. Write down the necessary components of a USB bus with block diagram. *[ICT Ministry Assistant Programmer 2017 CMPCT 1237 (ET: N/A)]*

## Bit-Width & Speed Comparisons (4)

### 1. What is a 32-bit microprocessor? Explain its key characteristics. *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)]*

### 2. Discuss the factors that affect the Speed of a CPU. *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 541 (ET: MIST)]*

### 3. Difference between 32 bit Microprocessor and 64 bit Microprocessor with example. What is the meaning of 2.40GHz Microprocessor? Differentiate among Core Intel i3, i5 and i7 processor. Why do you prefer SSD instead of HD? *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 508 (ET: MIST)]*

### 4. 8-bit microprocessor and 16-bit microprocessor write the data and address widths? *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 864 (ET: BUET)]*

## I/O & Peripheral Interfacing (DMA, PPI, SPI) (4)

### 1. Explain the necessary steps to communicate through a programmable peripheral interfacing device (8255 Microprocessor). *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 672 (ET: N/A)]*

### 2. (b) What is DMA? Why it is used for high-speed I/O devices? *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1025-1026 (ET: N/A)]*

### 3. What is SPI (Serial Peripheral Interface)? What are the advantages over parallel interface? *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 1276 (ET: N/A)]*

### 4. 4(c) Explain the purpose of interrupt vector? 4 *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

## GPU (3)

### 1. b) Compare and contrast between CPU and GPU. *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1342 (ET: N/A)]*

### 2. GPU stands for __________? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

### 3. What is the function of GPU? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 676 (ET: N/A)]*

## Cache Memory (1)

### 1. (d) What is cache memory? Explain the concepts of cache memory. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 73-74 (ET: BPSC)]*
(i) Cache hit and (ii) Cache miss.

# Memory Hierarchy & Storage (35)

## 1. The CPU is fast, but the RAM is slow, causing the CPU to wait for memory access and resulting in slow response time. *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*
   * **a.** To improve response time, should the CPU or RAM be upgraded? Explain.
   * **b.** If the RAM speed is doubled, will the memory latency be reduced by half? Explain.

## 2. Compare RAM, ROM, cache memory, and secondary storage in terms of speed and usage. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

## 3. Difference between SRAM & DRAM also write Differences Cache Memory vs Flash Memory. *[BUET Assistant Programmer 21.06.2025 CMPCT 1434 (ET: BUET)]*

## 4. কম্পিউটার স্মৃতি বলতে কী বোঝায়? কম্পিউটারের স্মৃতির শ্রেণিবিভাগ আলোচনা করুন। *[18th NTRCA Assistant Teacher (ICT) 12.07.2024 CMPCT 405 (ET: N/A)]*

## 5. DRAM stands for __________? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

## 6. What is stand for EEPROM? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1462 (ET: N/A)]*

## 7. What do you mean by memory organization? Write the different between SRAM and DRAM. *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 CMPCT 558 (ET: BIBM)]*

## 8. What is dual channel RAM? Difference between single In-Line and Dual In-Line Memory Module. *[BITAC Assistant Programmer 27.10.2023 CMPCT 559 (ET: BUTEX)]*

## 9. Differentiate among CPU register, Cache memory, Main memory and Secondary memory. *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 510 (ET: MIST)]*

## 10. Write down the difference between RAM and ROM. *[DESCO Sub-Assistant Engineer 20.05.2023 CMPCT 581 (ET: DESCO)], [DMLC Assistant Teacher (ICT) 2021 CMPCT 826 (ET: N/A)]*

## 11. (গ) Primary Memory and Secondary Memory এর উদাহরণসহ তুলনামূলক আলোচনা করুন। *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 CMPCT 705 (ET: N/A)], [15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## 12. What is the difference between Dynamic RAM and Static RAM? *[NPCBL Junior Assistant Manager (ICT) 2022 CMPCT 642 (ET: BUET)], [Nuclear Powerplant Company Bangladesh Limited (NPCBL) Junior Executive Trainee 2022 (ET: IBA)]*

## 13. Give classification of memory. Differentiate between RAM and ROM. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 664 (ET: N/A)]*

## 14. Write down the difference between SRAM and DRAM. *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 CMPCT 718 (ET: N/A)]*

## 15. Which of the following is non volatile memory? (a) SRAM (b) DRAM (c) ROM (d) HDD *[BCC Assistant Programmer 12.02.2021 CMPCT 812 (ET: BUET)]*

## 16. (ক) Data transfer rate এর ভিত্তিতে নিম্নোক্ত memory/storage device গুলোকে বেশী থেকে কম ক্রমানুসারে সাজান। (i) Flash drive (ii) SSD (iii) Cache memory (iv) DVD (v) RAM (vi) Magnetic HD *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 767 (ET: N/A)]*

## 17. (b) Here are given 4 types of different memory. Which memory is the faster? Write in sequence order in the following figure: Register, Hard disk, Cache, RAM. *[BITAC Assistant Maintenance Engineer (ICT) 2021 CMPCT 821 (ET: BUET)]*

## 18. RAM and ROM difference লিখ? *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 CMPCT 944 (ET: N/A)]*

## 19. (a) Write the difference between: (i) RAM and ROM (ii) Open source software and Proproetary software. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1023-1024 (ET: N/A)]*

## 20. (b) Outline the functions performed by memory. List some factors upon which memory can be classified. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1024 (ET: N/A)]*

## 21. (c) Given below the list of some memory devices. Identify which are semi-conductor, optical and magnetic memory. CD, RAM, Floppy Disk, Hard Disk, ROM, DVD. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1024 (ET: N/A)]*

## 22. How Maximum size of memory (RAM) is needed that can be addressed by 32-bit system. *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1031 (ET: BUET)]*

## 23. What is access time and transfer time? *[Bangladesh Television Assistant Programmer 2019 CMPCT 1066 (ET: N/A)]*

## 24. (ক) Memory address register and Memory buffer register কী? Primary memory and Secondary memory-এর মধ্যে পার্থক্য লিখুন। *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1069-1070 (ET: N/A)]*

## 25. (b) Difference between SRAM and DRAM. *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1134-1136 (ET: N/A)]*

## 26. Write the Memory faster access time memory in top and lowest access time memory is below from the following memory: [Cache Memory, Register Memory, Main Memory, Magnetic Tapes and Magnetic Disks.] *[NWPGCL Assistant Engineer (CSE) 2019 CMPCT 1153 (ET: RUET)]*

## 27. Difference between ROM and RAM. *[ICT Ministry Assistant Programmer 2017 CMPCT 1240-1241 (ET: N/A)]*

## 28. Write are the parameters that are being used to evaluate the performance of memory? *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

## 29. Draw 16*8 RAM using 16*4 RAM. *[Combined Bank ( Sonali, Janata, RAKUB) Senior Officer (IT) 2020]*

## 30. A system has a very fast CPU but slow main memory, explain how memory hierarchy helps reduce the performance gap between CPU and memory. *[Combined Bank Assistant Engineer (IT) / AME 24.01.2026]*

## 31. A computer's RAM has been upgraded from 8 GB to 16 GB, and its SSD capacity has been increased from 256 GB to 512 GB. Which upgrade allows the computer to run more applications simultaneously, and which upgrade allows it to store more data? *[Bangladesh Bank Data Entry Operator 16.10.2026]*

## 32. 4 (b) What are the limitations of Dynamic RAM? Why should one prefer static RAM? 5 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## 33. Which memory uses flip-flops? *[BKKB Assistant Programmer 21.08.2026]*

## 34. Hits ratio 75%, RAM time 10 ns , SSD time 10 ms for each instruction. Calcualte access time. *[Combined 3 Bank AE (IT)/ AHME/ SO 24.12.2021 (ET: ANZA)]*

## 35. Write short notes on ROM, RAM and Cache. *[BPSC Technical (Computer technology) 2025 (ET: BPSC)]*

# RAID Architecture & Storage (20)

## 1. Define RAID. Explain RAID 0, RAID 1, RAID 5, and RAID 10, highlighting their working principles, advantages, and disadvantages. *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

## 2. Which RAID level is best and why? *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 319 (ET: N/A)], [BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

## 3. Striping with parity is done in which level of RAID. *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1452 (ET: N/A)]*

## 4. How to solve drive failure in RAID? *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 CMPCT 1454 (ET: BUET)]*

## 5. Concept of RAID, Relevance in Database, Uses in Database, is it possible? *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 319 (ET: N/A)]*

## 6. What is RAID technology? Why it's important Server in data center? *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 CMPCT 555 (ET: BIBM)]*

## 7. Explain the purpose of RAID. *[Pubali Bank Limited Hardware Engineer 18.03.2023 CMPCT 564 (ET: N/A)]*

## 8. What do you mean by RAID? Write the difference types of RAID level. *[Ministry of Land Assistant Maintenance Engineer 2023 CMPCT 595 (ET: N/A)]*

## 9. What is RAID? *[BKSP Assistant Programmer 03.12.2022 CMPCT 730 (ET: N/A)]*

## 10. What is RAID? What is the classification of RAIDs? Difference between RAID 1 and RAID 5 using illustration. *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 CMPCT 755 (ET: N/A)]*

## 11. (a) Compare RAID 1 and RAID 5 levels. Which one you prefer? Why? *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 691 (ET: N/A)]*

## 12. Why necessary to use RAID? If you choose a RAID level for an organization with huge data process. Justify your answer? *[RAKUB Maintenance Engineer (PO) 05.10.2021 CMPCT 854 (ET: N/A)]*

## 13. What is RAID technology? Describe about the advantages of RAID technology. *[BITAC Assistant Maintenance Engineer (ICT) 2021 CMPCT 820 (ET: BUET)]*

## 14. Your office need some storage device. Highest capacity 500GB. Two system backup of 30GB. Using RAID 1, Explain how many storage devices will need? *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1032 (ET: BUET)]*

## 15. What is RAID level? Write down of RAID level 0, level 1 and level 5? *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 CMPCT 1159 (ET: BUET)]*

## 16. Describe RAID level. *[Dutch Bangla Bank Ltd. Probationary Officer (Software) 2018 CMPCT 1199 (ET: N/A)]*

## 17. Explain the basic idea of RAID. Why do servers use multiple hard drives instead of one big drive? If you have six drives of 2 TB each in a RAID 6 setup, calculate the total usable storage space. *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*

## 18. A bank plans to upgrade its storage system for transaction processing. The system must continue operating even if a single hard drive fails while efficiently utilizing available storage capacity. Which RAID level would you recommend, how does it work, and why is it suitable for this scenario? *[Combined Bank Assistant Database Administrator 08.05.2026]*

## 19. A maintenance engineer is setting up a RAID 5 array with five hard drives, each having a capacity of 4 TB. What is the total usable storage capacity, and why is it not 20 TB? *[Combined Bank Assistant Engineer (IT) / AME 08.05.2026]*

## 20. You have 4 Hard Drives of 2TB each. Calculate usable storage for RAID 0, RAID 5, RAID 10. *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

# Cache Memory (18)

## 1. A processor has a cache hit ratio of 90%, a cache access time of 5 ns, and a main-memory access time of 80 ns. Calculate the average memory access time, assuming a cache miss requires an additional main-memory access after the cache lookup. *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

## 2. Explain the difference between a "Compulsory Miss" (Cold Miss) and a "Capacity Miss" in cache memory. [SO IT 25-07-2026]

## 3. (d) What is cache memory? Explain the concepts of (i) Cache hit and (ii) Cache miss. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1352 (ET: N/A)]*

## 4. Write advantage and disadvantage of direct mapping and associative mapping between cache memory and main memory. *[BCIC Assistant Programmer 14.02.2025 CMPCT 1330 (ET: BUET)]*

## 5. How many total bits are required for a direct mapped cache with 16KB of data and 4-word blocks? Assuming a 32 bit address? *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 CMPCT 421 (ET: BIBM)]*

## 6. 6.3 Explain the difference between a "Compulsory Miss" (Cold Miss) and a "Capacity Miss" in cache memory. *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

## 7. Write Concept of cache memory in computer. How its change performance of computer? *[BITAC Assistant Programmer 27.10.2023 CMPCT 559 (ET: BUTEX)]*

## 8. Suppose we have a 16 KB of data in a direct mapped cache with 4 word blocks. Determine the size of the tag, index and offset fields if we are using a 32-bit architecture. *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 439 (ET: BIBM)]*

## 9. What is the use of cache memory? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 676 (ET: N/A)]*

## 10. Assume that for a certain processor, a read request takes 50 nanoseconds on a cache miss and 5 nanoseconds on a cache hit. Suppose while running a program, it was observed that 80% of the processor's read requests result in a cache hit. The average read access time in nanoseconds is ______. *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 864 (ET: BUET)]*

## 11. Some of the factors determine the performance of a computer system. Cache memory is one of them. Why cache memory is one of the factors to determine the performance of a computer system? *[BTRC Assistant Director (Technical) 2021 CMPCT 807 (ET: IBA)]*

## 12. Cache memory কী কাজে ব্যবহৃত হয়? Compiler and Interpreater -এর মধ্যে পার্থক্য লিখুন। *[41th BCS 2021 CMPCT 880-881 (ET: N/A)]*

## 13. (ii) Cache Memory কী? Computer এর main memory-এর সাথে এর পার্থক্য কী? *[BPSC Assistant Network Engineer 2020 CMPCT 951-952 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 CMPCT 1019 (ET: N/A)]*

## 14. If main memory access time is 100ns, cache access time is 50 ns, cache hit rate is 90% then what is the average time to read from memory? *[Bangladesh Bank Assistant Maintenance Engineer 2017 CMPCT 1228 (ET: N/A)]*

## 15. Explain how cache memory is used to increase the processing speed of computer. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1230-1231 (ET: N/A)]*

## 16. 5 (c) Draw the organization of the cache memory in a microprocessor system. Explain how it speeds up the execution process of instructions of a computer. 6 *[46th BCS Computer Science (971) (ET: BPSC)]*

## 17. Given, Hit- 1 nano second *[PGCB Assistant Engineer (CSE) 17.05.2024 (ET: BUET)]*

Miss- 25 ns
1% instruction miss
5℅ data miss
Total input data 15% Find the average access time

## 18. 6(c) Calculate the effective memory access time of a computer where L1 cache hit ratio is 90%, L1 cache access time is 1 ns, L2 cache hit ratio is 80%, L2 cache access time is 10 ns, and main memory access time is 80 ns. *[47th BCS Computer Science (971) (ET: BPSC)]*

# Secondary Storage (HDD vs SSD) (15)

## 1. Storage technology selection directly impacts banking operations. Server A will host the Core Banking Database. Server B will host 10 years of immutable archive data. Compare Hard Disk Drives (HDD) and Solid State Drives (SSD). *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

## 2. a) Define the term "SSD". Briefly describe the working principle of "SSD". *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1342 (ET: N/A)]*

## 3. Write two SSD characteristics? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1462 (ET: N/A)]*

## 4. (খ) Solid State Drives (SSD) এর কার্যপ্রণালী ও ব্যবহার লিখুন। *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 CMPCT 704 (ET: N/A)]*

## 5. How can you define SSD? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 676 (ET: N/A)]*

## 6. Which of the following is the unit of Hard Disk Drive? (a) Megaharz (b) Kiloharz (c) Gigabyte (d) None *[BCC Assistant Programmer 12.02.2021 CMPCT 812 (ET: BUET)]*

## 7. In a solid state drive data is sarved to a pool of NAND flash. NAND itself is made up of what are called floating gate transmission. How does floating gate transmission store 0 and 1? *[BTRC Assistant Director (Technical) 2021 CMPCT 808-809 (ET: IBA)]*

## 8. Consider a magnetic disk consisting of 16 heads and 400 cylinders. This disk has four 100-cylinder zones with the cylinders in different zones containing 160, 200, 240. and 280 sectors, respectively. Assume that each sector contains 512 bytes, average seek time between adjacent cylinders is 1 msec, and the disk rotates at 7200 RPM. Calculate the (a) disk capacity (b) maximum data transfer rate. *[BPSC Assistant Programmer (Ministry of Health) 2021 CMPCT 915 (ET: N/A)]*

## 9. Consider a disk pack with the following specifications- 16 surfaces, 128 tracks per surface, 256 sectors per track and 512 bytes per sector. Answer the following questions: (a) What is the capacity of disk pack? (b) If the format overhead is 32 bytes per sector, what is the formatted disk space? (c) If the disk is rotating at 3600 rpm, what is the data transfer rate? *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 924-925 (ET: CTI)]*

## 10. (i) Optical disk কীভাবে data Read/Write করে বর্ণনা করুন। *[BPSC Assistant Network Engineer 2020 CMPCT 951 (ET: N/A)], [BPSC Assistant Maintenance Engineer (CSE) 2020 CMPCT 1019 (ET: N/A)]*

## 11. ৭) (খ) একটি হার্ড ডিস্ক বিবেচনা করুন যার ২০ টি সারফেস, ১৫০ টি ট্র্যাক, ৩০ টি সেক্টর এবং প্রতিটি সেক্টরে ২০০ বাইট করে ডাটা রাখা যায়। হার্ড ডিস্কের টোটাল ধারণক্ষমতা কত? *[Nuclear Powerplant Company Bangladesh Limited (NPCBL) Junior Executive Trainee 2022 (ET: IBA)]*

## 12. (২) (ক) হার্ডডিস্ক কী? হার্ডডিস্ক ও ফ্লপি ডিস্কের মধ্যে পার্থক্য লিখুন। ৫ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## 13. What is block and page? Draw simple block and page diagram in SSD (Solid State Drive). *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

## 14. Consider a hard disk with: 4 surfaces, 64 tracks/surface, 128 sectors/track, 256 ytes/sector, what is the capacity of the hard disk? *[Janata Bank Assistant System Administrator 2021 (ET: N/A)]*

## 15. Consider a disk with a sector size of 512 bytes, 2000 tracks pér surface, 50 sectors per track, five double-sided platters, and average seek time of 10 msec. What is the capacity of a track in bytes? What is the capacity of each surface? What is the capacity of the disk? *[Combined Bank Senior Officer (IT) 31.01.2022]*

# Instruction Pipelining & Hazards (12)

## 1. Why do modern processor designs favor a multi-stage pipelined approach over a single-cycle implementation? [SO IT 25-07-2026]

## 2. Write down the names of different stages of instruction pipelining in a multi-cycle datapath architecture. What is a data-hazard in a pipelined datapath? *[BPSC (Ministry) Network/Website Manager (CSE) 21.05.2025 CMPCT 1340 (ET: N/A)]*

## 3. (c) Fill in the gaps RISC or CISC: *[Titas Gas Assistant Engineer (CSE) 24.05.2024 CMPCT 416 (ET: BUET)]*
   * (i) Pipelining is less efficient due to instruction complexity and variability ______
   * (ii) Emphasis on hardware simplicity and efficiency ______
   * (iii) Complex decoding due to variable instruction length ______
   * (iv) Each instruction typically executes in a single clock cycle ______

## 4. Difference between mutliprocessor system and multi computer system, Explain Shared memory; discuss the two schemes to maintain cache coherence. What is pipelining? Explain the 4 stages of the pipeline. *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 CMPCT 299 (ET: BIBM)]*

## 5. 6.1 Why do modern processor designs favor a multi-stage pipelined approach over a single-cycle implementation? *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)], [Combined Bank Assistant Engineer (IT) / AME 24.01.2026]*

## 6. How computer Architecture is characterized. What are the 5 stages of the DLX pipeline? *[Bangladesh Bank Assistant Maintenance Engineer 2019 CMPCT 1049-1050 (ET: BUET)]*

## 7. “Pentium processor has a superscalar architecture.” Explain the meaning of statement. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1233 (ET: N/A)]*

## 8. Using pipeline calculate the value of fetch and execution cycle. *[BTCL Assistant Manager (Technical) 2017 CMPCT 1255 (ET: N/A)], [BTCL Assistant Engineer (CSE) 10.01.2017]*

## 9. What is pipelining? Explain execution stages? *[BTCL Assistant Engineer (CSE) 10.01.2017]*

## 10. What is pipelining? What is opcode and operand in machine code? Explain snooping cache. *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 1277 (ET: N/A)]*

## 11. Explain the graphical representation of instruction pipeline in computer architecture. How does pipelining improve CPU performance? Illustrate with a labeled diagram. *[Dutch Bangla Bank MTO Card Operation 16.02.2024 (ET: BUET)]*

## 12. 4(a)What do you mean by pipelining? Describe briefly different kinds of hazards that decrease the performance of a pipelined processor. 3+5=8 *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

# Assembly Language & Addressing Modes (9)

## 1. (a) চয়ন করুন: (i) Propagation delay; (ii) Transmission delay;
   (b) SIMD instruction এর সংক্ষিপ্ত বর্ণনা লিখুন: MOV AX, A334H এবং MOV AX, [A334H] *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

## 2. Explain the difference between direct, immediate, and register addressing modes in the 8086 microprocessor. *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1424 (ET: E-Zone)]*

## 3. (খ) নিচের instruction দুটির মাঝে পার্থক্য লিখুন: *[Passport Office Assistant Programmer 2024 (ET: N/A)]*
MOV AX, A534H এবং MOV AX, [A534H]

## 4. (b) Explain the operations of the following instructions: (i) ADC (ii) CMP (iii) JBE *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 691 (ET: N/A)]*

## 5. Assembly Language Instructions এর ক্ষেত্রে নিম্মোক্ত Instructions গুলোর কাজ লিখুন। ADC, XCHG, POP ও JNZ. *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1041 (ET: DPI)]*

## 6. Write down four common rules of Assembly language. Write different type of hazard. *[Sonali & Janata Bank Officer (IT/ICT) 2019 CMPCT 1104 (ET: AUST)]*

## 7. Describe addressing mode of 8086 microprocessors. *[Bangladesh Bank Assistant Maintenance Engineer 2017 CMPCT 1225-1226 (ET: N/A)]*

## 8. Explain the instructions LDS, PUSHF, TEST and CLD. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1235 (ET: N/A)]*

## 9. 5 (b)What is an addressing mode? Describe the following addressing modes: 6 *[46th BCS Computer Science (971) (ET: BPSC)]*
**(i) Immediate**
**(ii) Direct**
**(ii) Indirect**
**(iv) Register**
**(v) Indexed**

# CPU Performance & Instruction Cycle (8)

## 1. A processor operates at a clock frequency of 500 MHz. The instruction mix for a benchmark program is given below. (i) Calculate the total CPU execution time. (ii) Calculate the processor performance in Million Instructions Per Second (MIPS). *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

   | Instruction Class | Instruction Count | Clock Cycles Per Instruction |
   |---|---|---|
   | A | 400 | 1 |
   | B | 300 | 3 |
   | C | 200 | 2 |
   | D | 100 | 3 |

## 2. Define Amdahl's law. How does it mathematically dictate the absolute maximum performance speedup a system can achieve when adding more cpu cores. *[RAKUB Assistant Network Engineer 05-06-2026]*

## 3. There was a CPU cycle math *[PGCB Assistant Engineer (CSE) 17.05.2024 CMPCT 400 (ET: BUET)]*

## 4. (খ) Clock cycle কী? একটি মাইক্রো-প্রসেসরের speed 3.5 GHz বলতে কী বোঝায়? *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

## 5. A program (or a program task) takes 1 billion instructions to execute on a processor running at 2 GHz. Suppose also that 50% of the instructions execute in 3 clock cycles, 30% execute in 4 clock cycles, and 20% execute in 5 clock cycles. What is the execution time for the program or task? *[RAKUB Programmer (PO) 12.10.2021 CMPCT 847 (ET: N/A)]*

## 6. Operating system math: clock frequency 700MHz. *[RAKUB Programmer (PO) 12.10.2021 CMPCT 852 (ET: N/A)]*

## 7. Computer A has 3.2GHz processing speed and it has 2.0 clock speeds in a program and at the same program Computer B has 2.4 GHz processing speed with 1.2 clock speed. Which computer will run faster and how much faster? *[DESCO Assistant Engineer (CSE) 2019 CMPCT 1118-1119 (ET: BUET)]*

## 8. Write down factor of microprocessor speed? *[BREB Assistant Hardware & Network Engineer 2019 CMPCT 1124-1125 (ET: BREB)]*

# Multi-Core & Multi-Threading (7)

## 1. Core vs thread in networking? *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 CMPCT 1450 (ET: N/A)]*

## 2. Core i5 and i7 Microprocessor এর মধ্যে হার্ডওয়্যারগত মূল পার্থক্য কী? *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 698 (ET: DPI)]*

## 3. What is Hyper threading? What is the use of it? *[BOF Assistant Programmer 2022 CMPCT 733 (ET: MIST)], [Pubali Bank Limited Hardware Engineer 18.03.2023 (ET: N/A)]*

## 4. Now a day, core i3, i5, i7 and i9 CPUs are aavailable. The higher the number is that means powerful processor. What is hyper threading? What does 2 core and 4 thread means? *[BTRC Assistant Director (Technical) 2021 CMPCT 808 (ET: IBA)]*

## 5. ১৩. Core i7 জেনারেশন এর প্রসেসর এর উদাহরণ লিখ? *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 942 (ET: N/A)]*

## 6. (৩)(খ) অ্যারে প্রসেসর কি? এর বৈশিষ্ট্য সমূহ এবং প্রকারভেদ আলোচনা করুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## 7. Why Heterogeneous Multicore Processor (HMP) gaining more popularity? *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

# RISC vs CISC Architecture (5)

## 1. RISC stand for __________? Write two characteristics of it's? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1462 (ET: N/A)]*

## 2. Difference between RISC and CISC. *[NPCBL Executive Trainee (IT) 2022 CMPCT 644 (ET: BUET)], [47th BCS Computer Science (971) (ET: BPSC)]*

## 3. (ক) CISC and RISC processor বলতে কি বোঝেন? *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1072 (ET: N/A)]*

## 4. What is CISC and RISC? *[BREB Assistant Hardware & Network Engineer 2019 CMPCT 1124 (ET: BREB)]*

## 5. A cloud service provider must choose between ARM-based processors and x86 processors for a new data center deployment. Compare the RISC and CISC architectures and recommend the most suitable option for large-scale cloud infrastructure. *[Combined Bank Assistant Database Administrator 08.05.2026]*

# 8085 Microprocessor & Edge Computing (3)

## 1. (a) Edge Computing এর ধারণা সংক্ষেপে ব্যাখ্যা করুন।
   (b) 8085 মাইক্রোপ্রসেসর কী? রেজিস্টারের ইফেক্টিভ মেমোরি অ্যাড্রেসিং কার্যকারিতা ব্যাখ্যা করুন। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

## 2. Intel 8085 ও Intel 8086 Microprocessor-এর সর্বোচ্চ ফিজিক্যাল মেমোরি ক্যাপাসিটি কত এবং কেন? *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 697 (ET: DPI)]*

## 3. What is the difference between 8-bit (8085) and 16-bit (8086) microprocessor? *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 CMPCT 865-866 (ET: BUET)]*
