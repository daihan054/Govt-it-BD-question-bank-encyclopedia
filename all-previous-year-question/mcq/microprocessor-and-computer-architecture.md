<!-- TOC START -->
**Table of Contents** — 10 subtopics · 407 questions

- [CPU & Registers (120)](#cpu--registers-120)
  - [CPU Architecture, ALU & Registers (69)](#cpu-architecture-alu--registers-69)
    - [Previous Year Questions (27)](#previous-year-questions-27)
    - [Practice Questions (42)](#practice-questions-42)
  - [Processor Generations & RISC vs CISC (29)](#processor-generations--risc-vs-cisc-29)
    - [Previous Year Questions (6)](#previous-year-questions-6)
    - [Practice Questions (23)](#practice-questions-23)
  - [Bus Architecture & Interfaces (22)](#bus-architecture--interfaces-22)
    - [Previous Year Questions (9)](#previous-year-questions-9)
    - [Practice Questions (13)](#practice-questions-13)
- [Memory Hierarchy (95)](#memory-hierarchy-95)
  - [Memory Hierarchy (92)](#memory-hierarchy-92)
    - [Previous Year Questions (36)](#previous-year-questions-36)
    - [Practice Questions (56)](#practice-questions-56)
  - [Off-topic / Misplaced Questions (3)](#off-topic--misplaced-questions-3)
    - [Previous Year Questions (3)](#previous-year-questions-3)
- [Intel 8085 & 8086 Microprocessors (37)](#intel-8085--8086-microprocessors-37)
  - [Practice Questions (37)](#practice-questions-37)
- [Pipelining & Hazards (33)](#pipelining--hazards-33)
  - [Practice Questions (33)](#practice-questions-33)
- [Addressing Modes & Instruction Formats (30)](#addressing-modes--instruction-formats-30)
  - [Previous Year Questions (1)](#previous-year-questions-1)
  - [Practice Questions (29)](#practice-questions-29)
- [Assembly Language & Machine Code (22)](#assembly-language--machine-code-22)
  - [Previous Year Questions (4)](#previous-year-questions-4)
  - [Practice Questions (18)](#practice-questions-18)
- [Interrupts & I/O (20)](#interrupts--io-20)
  - [Previous Year Questions (3)](#previous-year-questions-3-1)
  - [Practice Questions (17)](#practice-questions-17)
- [Secondary Storage (HDD & Disk Organization) (20)](#secondary-storage-hdd--disk-organization-20)
  - [Secondary Storage (HDD & Disk Organization) (19)](#secondary-storage-hdd--disk-organization-19)
    - [Previous Year Questions (14)](#previous-year-questions-14)
    - [Practice Questions (5)](#practice-questions-5)
  - [Off-topic / Misplaced Questions (1)](#off-topic--misplaced-questions-1)
    - [Previous Year Questions (1)](#previous-year-questions-1-1)
- [Control Unit & Microprogramming (18)](#control-unit--microprogramming-18)
  - [Practice Questions (18)](#practice-questions-18-1)
- [RAID & Storage Architecture (12)](#raid--storage-architecture-12)
  - [Previous Year Questions (10)](#previous-year-questions-10)
  - [Practice Questions (2)](#practice-questions-2)

<!-- TOC END -->

---

## CPU & Registers (120)

### CPU Architecture, ALU & Registers (69)

#### Previous Year Questions (27)

1. **Which technology allows a processor to execute multiple threads simultaneously within one physical core?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAID  
   B) Hyper-Threading  
   C) Virtual memory  
   D) Overclocking

2. **Which of the following devices is NOT a computer peripheral?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

3. **Which component is often referred to as the "brain" of the computer?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Hard Drive  
   (b) Central Processing Unit (CPU)  
   (c) RAM  
   (d) Power Supply Unit

4. **Context switching occurs in:** *[Officer (IT) 2026 nipu bhai mcq 265]*  
   (a) Compiler  
   (b) Memory  
   (c) CPU  
   (d) I/O device

5. **Which of the following is temporary storage used to hold data that is used for arithmetic and logical operations and storing its results?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) ALU  
   (b) PC (Program counter)  
   (c) Accumulator  
   (d) IR (Instruction Register)

6. **______ are used to quickly accept, store and transfer data and instructions that are being used immediately by the CPU.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Graphics  
   (খ) RAMs  
   (গ) Caches  
   (ঘ) Registers

7. **Which feature is not applicable for memory mapped I/O?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Device registers can be accessed with any instructions  
   b) System memory address space is used up for ports  
   c) New instructions are required to access the device registers  
   d) Arithmetic and logical operation can be performed directly on data

8. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Memory address registers  
   b) Instruction register  
   c) Memory data stores  
   d) Program counter

9. **Which one is not the flag of the 8086 Microprocessor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Carry Flag  
   b) Parity Flag  
   c) Zero Flag  
   d) State Plag

10. **In a memory-mapped I/O system, which one is not present?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. LDA  
   B. IN  
   C. ADD  
   D. OUT

11. **Suppose, the operating clock frequency of a typical CPU is 700 MHz and the number of clocks required for execution of three different instruction types are 4, 8, and 10. If the corresponding appearance rate of the instructions are 30%, 60% and 10%, respectively, how many MIPS does this CPU perform?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*  
   a) 10  
   b) 50  
   c) 70  
   d) 100

12. **Which is not pipeline hazard?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Resource hazard  
   b) Control hazard  
   c) Address hazard  
   d) Data hazard

13. **The processor reads an instruction from memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Interpret instruction  
   b) Fetch instruction  
   c) Read instruction  
   d) Fetch data

14. **Microprocessor reference that are available in the cache are called ________:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Cache hits  
   b) Cache line  
   c) Cache memory  
   d) All of these

15. **Sequence Control Register আর কি নামে পরিচিত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Program Counter  
   B) Instruction Counter  
   C) Sequence Register  
   D) Controlling Register

16. **Microprocessor এর কোন অংশে ALU থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   A) Fetch unit  
   B) Control Unit  
   C) Processing Unit  
   D) Flags Unit

17. **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Multiplication  
   B) Bitwise OR  
   C) Addition  
   D) Division

18. **A hardware device that is capable of executing a sequence of instructions is known as:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) CPU  
   B) ALU  
   C) CU  
   D) Processor

19. **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 14  
   D) 16

20. **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) লেবেল  
   B) সোর্স  
   C) Opcode  
   D) ডেস্টিনেশন

21. **Register circuit is not use in-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Digital clocks  
   B) Components  
   C) RAM  
   D) Amplifier

22. **CPU fetches the instruction from memory according to value of-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) Program counter  
   B) status register  
   C) instruction register  
   D) program status word

23. **ALU stores the computed result immediately in** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*  
   A) Memory Address registers  
   B) PC  
   C) General registers  
   D) Accumulator

24. **The word length of a computer is measured in-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) Bytes  
   B) Millimeters  
   C) Metes  
   D) Bits

25. **Central Processing Unit is combination of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Control Storage  
   B) Control and output unit  
   C) Arithmetic Logic and Input Unit  
   D) Arithmetic logic and control unit

26. **The control unit of a microprocessor-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*  
   A) Stores data in the memory  
   B) accepts input data from keyboard  
   C) Performs arithmetic/logic function  
   D) None of the above

27. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS nipu bhai mcq 264]*  
   (a) Accumulator  
   (b) Flags  
   (c) Stack Pointer (SP)  
   (d) Program Counter (PC)

#### Practice Questions (42)

1. **The register which keeps track of the execution of a program and which contains the memory address of the instruction which is to be executed next is known as —** *[nipu bhai mcq 252]*  
   (a) Index-Register  
   (b) Memory address register  
   (c) Program counter  
   (d) Instruction registers

2. **The register which contains the data to be written into or read out of the addressed location is known as** *[nipu bhai mcq 253]*  
   (a) Memory address register  
   (b) Memory data register  
   (c) Program computer  
   (d) Index register

3. **—— is a piece of hardware that executes a set of machine-language instructions.** *[nipu bhai mcq 257]*  
   (a) Controller  
   (b) Bus  
   (c) Processor  
   (d) Motherboard

4. **An instruction cycle refers to** *[nipu bhai mcq 260]*  
   (a) Fetching an instruction  
   (b) Clock speed  
   (c) Fetching, decoding and executing an instruction  
   (d) Executing an instruction

5. **Which of following registers processor used for fetch and execute operations?** *[nipu bhai mcq 261]*  
   1. Program counter
   2. Instruction register
   3. Address register

   (a) 1 and 3  
   (b) 1 and 2  
   (c) 2 and 3  
   (d) 1, 2 and 3

6. **The register which holds the address of the location to or from which data are to be transferred is known as** *[nipu bhai mcq 261]*  
   (a) Index register  
   (b) Instruction register  
   (c) Memory address register  
   (d) Memory data register

7. **The sequence of events that happen during a typical fetch operation is** *[nipu bhai mcq 262]*  
   (a) PC → MAR→ Memory → MDR → IR  
   (b) PC → Memory → MDR → IR  
   (c) PC → Memory → IR  
   (d) PC → MAR → Memory → IR

8. **Which of the following serves as a bridge between hardware and software?** *[nipu bhai mcq 236]*  
   (a) Computer organization  
   (b) Computer architecture  
   (c) Computer Network  
   (d) None

9. **In a Von Neumann architecture, where are the data and instructions stored?** *[nipu bhai mcq 237]*  
   (a) CPU  
   (b) Cache  
   (c) Main memory  
   (d) Registers

10. **Which of the following is the correct order of the CPU components that process data?** *[nipu bhai mcq 243]*  
   (a) CU → ALU → Register  
   (b) ALU → CU → Register  
   (c) Register → CU → ALU  
   (d) Register → ALU → CU

11. **Which register in a CPU holds the result of an arithmetic or logical operation?** *[nipu bhai mcq 246]*  
   (a) Memory Address Register (MAR)  
   (b) Accumulator (AC)  
   (c) Program Counter (PC)  
   (d) Instruction Register (IR)

12. **What is Microprocessor?** *[nipu bhai mcq 274]*  
   (a) A multipurpose PLD that accepts binary data as input  
   (b) A multipurpose PLD that accepts an integer as input  
   (c) A multipurpose PLD that accepts whole numbers as input  
   (d) A multipurpose PLD that accepts prime numbers as input

13. **What is the role of a microprocessor in a computer system?** *[nipu bhai mcq 274]*  
   (a) To manage input/output  
   (b) To store data  
   (c) To process instructions  
   (d) To provide power to the system

14. **The instruction that is used when either of the logical processors is idle is** *[nipu bhai mcq 276]*  
   (a) HOLD  
   (b) HLDA  
   (c) HALT  
   (d) NONE

15. **The additional functionality that can be placed on the same chip of RISC is ___** *[nipu bhai mcq 276]*  
   (a) Memory management units  
   (b) Floating point units  
   (c) Memory management and floating point arithmetic units  
   (d) RAM, ROM

16. **The instruction cycle of a microprocessor consists of:** *[nipu bhai mcq 277]*  
   (a) Fetch and Decode  
   (b) Fetch, Decode, Execute  
   (c) Fetch, Decode, Execute, Store  
   (d) Only Execute

17. **In a tightly coupled system, when a processor is using the bus then the local bus of other processors is in ______** *[nipu bhai mcq 278]*  
   (a) hold state  
   (b) high impedance state  
   (c) halt state  
   (d) low impedance state

18. **Communication between processors using a common system bus and common memory takes place in ______** *[nipu bhai mcq 278]*  
   (a) loosely coupled system  
   (b) tightly coupled system  
   (c) tightly and loosely coupled system  
   (d) none of the mentioned

19. **If the segment descriptor bit, S=0, then the descriptor is** *[nipu bhai mcq 278]*  
   (a) data segment descriptor  
   (b) code segment descriptor  
   (c) system descriptor  
   (d) all of the mentioned

20. **Each logical processor maintains a set of architecture state which consists of ______** *[nipu bhai mcq 278]*  
   (a) general purpose registers  
   (b) machine state register  
   (c) advanced programmed interrupt controller  
   (d) all of the mentioned

21. **What is computer architecture?** *[nipu bhai mcq 267]*  
   (a) set of categories and methods that specify the functioning, organisation, and implementation of computer systems  
   (b) set of principles and methods that specify the functioning, organisation, and implementation of computer systems  
   (c) set of functions and methods that specify the functioning, organisation, and implementation of computer systems  
   (d) None of the mentioned

22. **The basic functional units of a computer are:** *[nipu bhai mcq 267]*  
   (a) Input, Output, CPU, Memory  
   (b) ALU, CU, Registers only  
   (c) Hardware and Software  
   (d) None of these

23. **The part of CPU which performs arithmetic and logical operations is:** *[nipu bhai mcq 267]*  
   (a) Control Unit  
   (b) ALU  
   (c) Memory Unit  
   (d) Register

24. **Which register holds the address of the next instruction to be executed?** *[nipu bhai mcq 267]*  
   (a) MAR  
   (b) MDR  
   (c) PC  
   (d) IR

25. **Which register holds the instruction currently being executed?** *[nipu bhai mcq 268]*  
   (a) PC  
   (b) IR  
   (c) MAR  
   (d) MDR

26. **The primary function of MAR (Memory Address Register) is:** *[nipu bhai mcq 268]*  
   (a) Store data temporarily  
   (b) Store memory address  
   (c) Store instructions  
   (d) Store results

27. **A register that stores the result of arithmetic and logic operations is:** *[nipu bhai mcq 268]*  
   (a) Accumulator  
   (b) PC  
   (c) IR  
   (d) MAR

28. **An instruction cycle refers to** *[nipu bhai mcq 268]*  
   (a) fetching an instruction.  
   (b) executing an instruction.  
   (c) fetching, decoding and executing an instruction.  
   (d) reading and executing an instruction.

29. **In computer organization, MIPS stands for:** *[nipu bhai mcq 269]*  
   (a) Million Instructions Per Second  
   (b) Memory Instructions Per Second  
   (c) Micro Instructions Per Second  
   (d) Machine Instructions Per Second

30. **The CPU register which stores memory data being transferred is:** *[nipu bhai mcq 269]*  
   (a) MAR  
   (b) MDR  
   (c) PC  
   (d) IR

31. **The stack in computer organization works on:** *[nipu bhai mcq 270]*  
   (a) FIFO  
   (b) LIFO  
   (c) Random  
   (d) Parallel access

32. **Which memory is located inside the CPU?** *[nipu bhai mcq 270]*  
   (a) RAM  
   (b) Registers  
   (c) ROM  
   (d) Cache only

33. **The instruction cycle consists of:** *[nipu bhai mcq 270]*  
   (a) Fetch and Execute  
   (b) Fetch, Decode, Execute  
   (c) Fetch, Execute, Store  
   (d) Decode and Execute

34. **The average CPI (cycles per instruction) depends on:** *[nipu bhai mcq 270]*  
   (a) Instruction mix  
   (b) Number of cycles  
   (c) Clock frequency  
   (d) All of these

35. **The instructions which can be run only supervisor mode are?** *[nipu bhai mcq 273]*  
   (a) Non-privileged instructions  
   (b) System instructions  
   (c) Privileged instructions  
   (d) Exception instructions

36. **A privilege exception is raised ______** *[nipu bhai mcq 274]*  
   (a) When a process tries to change the mode of the system  
   (b) When a process tries to change the priority level of the other processes  
   (c) When a process tries to access the memory allocated to other users  
   (d) All of the mentioned

37. **How many Single Precision 32 bit Floating point registers are available in the MIPS32 ISA** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 16  
   (c) 64  
   (d) 8

38. **By what other name is the Sequence Control Register known?** *[nipu bhai mcq clouditorg exam]*  
   (a) Program Counter  
   (b) Instruction Counter  
   (c) Sequence Register  
   (d) Controlling Register

39. **The Program Counter (PC) holds:** *[nipu bhai mcq clouditorg exam]*  
   (a) The stack size  
   (b) The current instruction's opcode  
   (c) The address of the next instruction to be executed  
   (d) The result of the last operation

40. **Which register holds the memory address of the next instruction to be fetched and executed?** *[nipu bhai mcq clouditorg exam]*  
   (a) Accumulator  
   (b) Stack pointer  
   (c) Program counter  
   (d) Instruction register

41. **Zero, Carry and Sign bits, which are set or reset after an ALU operation, are known as:** *[nipu bhai mcq clouditorg exam]*  
   (a) Flags  
   (b) Opcodes  
   (c) Mnemonics  
   (d) Address lines

42. **Which unit of the CPU tells the memory, ALU and I/O devices how to respond to a program's instructions?** *[nipu bhai mcq clouditorg exam]*  
   (a) Arithmetic Logic Unit  
   (b) Input unit  
   (c) Control unit  
   (d) Output unit

### Processor Generations & RISC vs CISC (29)

#### Previous Year Questions (6)

1. **Which of the following is a computer architecture in which a processor executes the same instruction on multiple data?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266]*  
   (a) MIMD  
   (b) MISD  
   (c) SIMD  
   (d) SISD

2. **Which one is the 7$^{th}$ Generation intel processor?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)]*  
   A) Intel core i7-9850HL  
   B) Intel core i5-7200U  
   C) Intel core i5-9400H  
   D) Intel core i9-10900K

3. **Ice Lake CPU is intel’s code name for the processor of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 11^{\text{th}} generation  
   b) 8^{\text{th}} generation  
   c) 9^{\text{th}} generation  
   d) 10^{\text{th}} generation

4. **In core i7-8650U processor, here U means:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Ultra low power  
   b) Ultra high power  
   c) Upgrade version  
   d) Upgrade processor

5. **Compared to CISC and RISC, processors (at the same clock) are -----** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*  
   A) Faster  
   B) slower  
   C) similar  
   D) undefined

6. **At the same clock speed compared to CISC, RISC processor works ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*  
   a. faster  
   b. Slower  
   c. at same speed  
   d. none

#### Practice Questions (23)

1. **Which of the following statements is false about CISC architectures?** *[nipu bhai mcq 261]*  
   (a) CISC machine instructions may include complex addressing modes, which require many clock cycles to carry out.  
   (b) CISC control units are typically micro- programmed, allowing the instruction set to be more flexible.  
   (c) In the CISC instruction set, all arithmetic/logic instructions must be register based.  
   (d) CISC architectures may perform better in network centric applications than RISC.

2. **Which was the first commercial microprocessor?** *[nipu bhai mcq 274]*  
   (a) Intel 8086  
   (b) Intel 4004  
   (c) Intel 8088  
   (d) Motorola 68000

3. **Which of the following microprocessors is a 32-bit processor?** *[nipu bhai mcq 278]*  
   (a) 8085  
   (b) 8086  
   (c) 80286  
   (d) 80386

4. **Which of the following is a type of microprocessor?** *[nipu bhai mcq 279]*  
   (a) CISC  
   (b) RISC  
   (c) EPIC  
   (d) All of the mentioned

5. **Which type of architecture is used in most modern computers?** *[nipu bhai mcq 268]*  
   (a) Harvard  
   (b) Von Neumann  
   (c) RISC  
   (d) CISC

6. **Which of the following is the subcategories of computer architecture?** *[nipu bhai mcq 268]*  
   (a) Microarchitecture  
   (b) Instruction set architecture  
   (c) Systems design  
   (d) All of the mentioned

7. **In CISC architecture most of the complex instructions are stored in ______** *[nipu bhai mcq 268]*  
   (a) CMOS  
   (b) Register  
   (c) Transistors  
   (d) Diodes

8. **Flynn's classification with a single instruction and single data stream is:** *[nipu bhai mcq 269]*  
   (a) SISD  
   (b) SIMD  
   (c) MISD  
   (d) MIMD

9. **Which of the following is an example of SIMD?** *[nipu bhai mcq 269]*  
   (a) Multiprocessor  
   (b) Vector processor  
   (c) Multicore CPU  
   (d) Distributed system

10. **RISC architecture emphasizes:** *[nipu bhai mcq 269]*  
   (a) Complex instructions  
   (b) Simple instructions  
   (c) Fewer registers  
   (d) Low clock rate

11. **CISC architecture emphasizes:** *[nipu bhai mcq 269]*  
   (a) Simple instruction set  
   (b) Complex instruction set  
   (c) Reduced memory usage  
   (d) Low-level hardware

12. **Which technique allows multiple processors to execute tasks simultaneously?** *[nipu bhai mcq 269]*  
   (a) Multiprocessing  
   (b) Multithreading  
   (c) Pipelining  
   (d) Virtualization

13. **Which architecture uses separate memory for instructions and data?** *[nipu bhai mcq 269]*  
   (a) Von Neumann  
   (b) Harvard  
   (c) CISC  
   (d) RISC

14. **In Flynn's classification, MIMD stands for:** *[nipu bhai mcq 270]*  
   (a) Multiple Instruction, Multiple Data  
   (b) Many Instructions, Many Data  
   (c) Micro Instruction, Micro Data  
   (d) Multiple Integer, Multiple Decimal

15. **Which of the following is a key difference between RISC and CISC architectures?** *[nipu bhai mcq 271]*  
   (a) RISC instructions are simpler  
   (b) RISC uses fewer instructions  
   (c) CISC uses more instructions  
   (d) All of the above

16. **The set of loosely connected computers are called as ______** *[nipu bhai mcq 272]*  
   (a) LAN  
   (b) WAN  
   (c) Workstation  
   (d) Cluster

17. **Each computer in a cluster is connected using ______** *[nipu bhai mcq 272]*  
   (a) UTP  
   (b) Rj-45  
   (c) STP  
   (d) Coaxial cable

18. **In the client server model of the cluster ______ approach is used.** *[nipu bhai mcq 272]*  
   (a) Load configuration  
   (b) FIFO  
   (c) Bankers algorithm  
   (d) Round robin

19. **Both the CISC and RISC architectures have been developed to reduce the ______** *[nipu bhai mcq 272]*  
   (a) Cost  
   (b) Time delay  
   (c) Semantic gap  
   (d) All of the mentioned

20. **In CISC architecture most of the complex instructions are stored in ______** *[nipu bhai mcq 273]*  
   (a) Register  
   (b) Diodes  
   (c) CMOS  
   (d) Transistors

21. **Which one is the 14th Generation intel processor?** *[nipu bhai mcq clouditorg exam]*  
   (a) Intel core i7-9850HL  
   (b) Intel core i5-9400H  
   (c) Intel core i9-1400k  
   (d) All of the above

22. **Which of the following is a type of computer architecture?** *[nipu bhai mcq clouditorg exam]*  
   (a) Microarchitecture  
   (b) Harvard Architecture  
   (c) Von-Neumann Architecture  
   (d) All of the mentioned

23. **Intel 4004, the first microprocessor (introduced in 1971), was a:** *[nipu bhai mcq clouditorg exam]*  
   (a) 4-bit processor  
   (b) 8-bit processor  
   (c) 16-bit processor  
   (d) 32-bit processor

### Bus Architecture & Interfaces (22)

#### Previous Year Questions (9)

1. **Which bus is primarily used to connect high-speed expansion devices such as GPUs?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SATA  
   B) USB  
   C) PCIe  
   D) IDE

2. **The address bus flow in——** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Unidirectional  
   b) Bidirectional  
   c) Multidirectional  
   d) Circular

3. **Communication path between a computer microprocessor and main memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) System bus  
   b) ISA bus  
   c) PCI bus  
   d) Local bus

4. **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) 8-bit  
   B) 16-bit  
   C) 20-bit  
   D) 32-bit

5. **What is the Address bit for an 8-bit Microprocessor?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 16  
   D) None

6. **Physical connection between Microprocessor Memory and other parts is called-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) Address bus  
   B) Data Bus  
   C) path  
   D) Hub

7. **A single communication system that transfers and connects the data between major components inside a computer is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*  
   A) Address Bus  
   B) Data Bus  
   C) System Bus  
   D) Control Bus

8. **USB stands for-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) Universal Serial Bus  
   B) Universal Series Bus  
   C) Universal Serial Bits  
   D) Universal Series Bits

9. **Which bus used to connect the monitor to the CPU?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
   A) PCI bus  
   B) STE bus  
   C) Memory bus  
   D) SCSI bus

#### Practice Questions (13)

1. **The system bus is made up of** *[nipu bhai mcq 256]*  
   (a) Data bus  
   (b) Data bus and address bus  
   (c) Data bus and control bus  
   (d) Data bus, control bus and address bus

2. **To prevent signals from colliding on the bus, —— prioritize access to memory by channels and processors.** *[nipu bhai mcq 257]*  
   (a) A register  
   (b) Interrupts  
   (c) The processor scheduler  
   (d) A controller

3. **—— improve system performance by temporarily storing data during transfers between devices or processes that operate at different speeds.** *[nipu bhai mcq 257]*  
   (a) Caches  
   (b) Controllers  
   (c) Buffers  
   (d) Registers

4. **A bi-directional bus between a memory and CPU, possibly has three states. While the bus behaves like a open circuit, the output does not carry a signal in other state it carry signal in both direction, Which one of the following is 3rd state?** *[nipu bhai mcq 257]*  
   (a) 0  
   (b) 1  
   (c) High impedance  
   (d) (a) and (c) both

5. **The read/write line** *[nipu bhai mcq 244]*  
   (a) Belongs to the data bus  
   (b) Belongs to the control bus  
   (c) Belongs to the address bus  
   (d) CPU bus

6. **How does a microprocessor communicate with memory?** *[nipu bhai mcq 274]*  
   (a) Using interrupts  
   (b) Using buses  
   (c) Using direct connections  
   (d) Using DMA

7. **Which bus carries control signals between CPU and other units?** *[nipu bhai mcq 268]*  
   (a) Data bus  
   (b) Address bus  
   (c) Control bus  
   (d) System bus

8. **The width of the data bus determines:** *[nipu bhai mcq 268]*  
   (a) Size of memory  
   (b) Speed of CPU  
   (c) Number of bits transferred at a time  
   (d) Instruction length

9. **The bandwidth of a system depends on:** *[nipu bhai mcq 269]*  
   (a) Clock speed  
   (b) Bus width  
   (c) Both a and b  
   (d) None

10. **Which bus is unidirectional?** *[nipu bhai mcq 270]*  
   (a) Data bus  
   (b) Address bus  
   (c) Control bus  
   (d) All of these

11. **ISO stands for ______** *[nipu bhai mcq 273]*  
   (a) International Standards Organisation  
   (b) International Software Organisation  
   (c) Industrial Standards Organisation  
   (d) Industrial Software Organisation

12. **In a data transfer operation involving SCSI BUS, the control is with ______** *[nipu bhai mcq 273]*  
   (a) Initiator  
   (b) Target  
   (c) SCSI controller  
   (d) Target Controller

13. **The SCSI BUS uses ______ arbitration.** *[nipu bhai mcq 273]*  
   (a) Distributed  
   (b) Centralized  
   (c) Daisy chain  
   (d) Hybrid

## Memory Hierarchy (95)

### Memory Hierarchy (92)

#### Previous Year Questions (36)

1. **Which memory type is commonly used in servers to detect and correct memory errors?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SRAM  
   B) SDRAM  
   C) ECC RAM  
   D) VRAM

2. **Which type of memory is commonly used to store firmware such as the BIOS?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 nipu bhai mcq 243]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

3. **Which storage has fastest access speed?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) HDD  
   (b) SSD  
   (c) Cache  
   (d) DVD

4. **The memory that is allocated for any object is** *[Officer (IT) 2026 nipu bhai mcq 265]*  
   (a) Cache  
   (b) HDD  
   (c) ROM  
   (d) RAM

5. **Which of the following is a type of memory that retains its contents even when the power is turned off?** *[Officer (IT) 2026 nipu bhai mcq 265]*  
   (a) RAM  
   (b) ROM  
   (c) Cache memory  
   (d) Register

6. **Which storage device generally provides the fastest data access?** *[Officer (IT) 2026 nipu bhai mcq 243]*  
   (a) DVD  
   (b) HDD  
   (c) SSD  
   (d) USB Flash Drive

7. **Which of the following is an appropriate CPU operation associated with cache memory?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

8. **Which of the following statements about SRAM and DRAM is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266]*  
   (a) SRAM consumes less power than DRAM while idle  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

9. **Which of the following statements about flash memory is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266]*  
   (a) Its content can be erased electrically in blocks.  
   (b) It requires periodic rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache.  
   (d) Its entire content is erased by ultraviolet light.

10. **Considering computer memory speed, which one is correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) RAM>Cache>Register SSD HDD  
   (b) Cache RAM>SSD>HDD>Register  
   (c) RAM>SSD>Cache>HDD>Register  
   (d) Register>Cache>RAM>SSD HDD

11. **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

12. **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) translation lookaside buffer  
   (b) instruction opcode  
   (c) instruction register  
   (d) instruction cachenss

13. **Which among the following is the fastest memory in a computer that holds information?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) RAM

14. **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Reference  
   (খ) Pointer  
   (গ) Double pointer  
   (ঘ) DMA

15. **Which of the following causes the average memory access time to increase in a memory system with cache memory?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Reduction of access time to cache memory  
   b) Decrease in hit ratio  
   c) Reduction of miss penalty  
   d) Decrease in miss ratio

16. **Which of the following is not a nonvolatile storage device?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Memory Stick  
   b) Hard Disk  
   c) Random Access Memory  
   d) NVRAM

17. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) They don't have actuator arms  
   (b) They use fast electronics Memory  
   (c) They do not use 0/1 as data storage unit which is prone to crash  
   (d) All of the above statements are true

18. **The term LPDDR means-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) Low-Power Discrete Data Rate  
   (b) Low-processing Double Data Rate  
   (c) Low-Programmable Double Data Rate  
   (d) None of the above

19. **Which of the following uses the flip-flop circuit in a memory cell?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. DRAM  
   b. EEPROM  
   c. SDRAM  
   d. SRAM

20. **কোন বৈশিষ্ট্যের কারণে RAM স্থায়ী স্মৃতি-স্টোরেজ হিসেবে ব্যবহার অনুপযোগী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. Too Slow  
   B. Unreliable  
   C. Volatility  
   D. Too Bulky

21. **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)]*  
   a) Flash memory  
   b) ROM  
   c) EPROM  
   d) EEPROM

22. **There is a RAM issue on a PC/laptop. Which of the following symptom(s) might be an indication of RAM issue?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)]*  
   a) PC frequently freezes, reboots  
   b) Wrong BIOS time  
   c) Function keys are not working properly  
   d) All of them

23. **A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ________.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)]*  
   a) Ultra Magnetic Chip  
   b) Integrated Circuit  
   c) Random Access Memory  
   d) High Bandwidth memory

24. **Which factor is not affecting the processing speed of a computer system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) Cache memory  
   B) Clock speed  
   C) Monitor  
   D) RAM

25. **Main Memory কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) HDD  
   D) Floppy

26. **নিচের কোনটি সবচেয়ে দ্রুত Data transfer করতে পারে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) RAM  
   B) Hard disk  
   C) CD ROM  
   D) Cache Memory

27. **Arithmetic and Logical operation এর ডাটা কাজের সময় কোথায় রাখা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Arithmetic Register  
   B) Accumulator  
   C) Logical Register  
   D) Controller

28. **Which one can be used for read only?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) Both A & B  
   D) None

29. **Which one can be used for read?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 237]*  
   (a) RAM  
   (b) ROM  
   (c) Both a & b  
   (d) none

30. **Which is the faster memory?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*  
   a. RAM  
   b. Secondary memory  
   c. DRAM  
   d. Cache

31. **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank (IT) 2016 nipu bhai mcq 237]*  
   A) Non-volatile  
   B) Permanent  
   C) Control unit  
   D) Temporary

32. **Which unit holds data permanently?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Input unit  
   B) Secondary storage unit  
   C) Output unit  
   D) Primary Memory unit

33. **Magnetic tape can serve as—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Secondary storage media  
   B) Output media  
   C) Input media  
   D) All of them

34. **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*  
   A) Disks  
   B) Pen Drives  
   C) RAM  
   D) CDs

35. **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) SRAM  
   B) DRAM  
   C) ROM  
   D) All of them

36. **Which memory is called as primary memory?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Hard Disk  
   B) Pen Drive  
   C) Rom  
   D) RAM

#### Practice Questions (56)

1. **Non-volatility is an important advantage of** *[nipu bhai mcq 224]*  
   (a) CCD's  
   (b) RAM  
   (c) PROM  
   (d) EPROM

2. **Which of the following memory medium is not used as main memory system?** *[nipu bhai mcq 224]*  
   (a) Magnetic core  
   (b) Semiconductor  
   (c) Magnetic tape  
   (d) Both (a) and (c)

3. **EE-ROM is** *[nipu bhai mcq 224]*  
   (a) Electrically erasable  
   (b) Easily erasable  
   (c) Non-erasable  
   (d) Effective erasable

4. **EPROM consist of** *[nipu bhai mcq 224]*  
   (a) Bipolar transistors  
   (b) MOSFETs  
   (c) UJTS  
   (d) Diodes

5. **Which of the following memories has the shortest access time?** *[nipu bhai mcq 224]*  
   (a) Cache memory  
   (b) Magnetic bubble  
   (c) Magnetic core memory  
   (d) RAM

6. **Semiconductor memory is** *[nipu bhai mcq 225]*  
   (a) Somewhat slower than magnetic core memory  
   (b) A volatile memory  
   (c) Somewhat larger than the magnetic core memory  
   (d) None of these

7. **What is the primary purpose of a cache memory?** *[nipu bhai mcq 243]*  
   (a) Store large amounts of data  
   (b) Store frequently accessed data to speed up processing  
   (c) Store programs  
   (d) Store permanent data

8. **Cache memory** *[nipu bhai mcq 244]*  
   (a) Has greater capacity than RAM  
   (b) Is faster to access than CPU registers  
   (c) is permanent storage  
   (d) Faster to access than RAM

9. **Which of the following lists memory types from highest to lowest access speed?** *[nipu bhai mcq 244]*  
   (a) Secondary storage, main memory, cache, registers  
   (b) Registers, cache, secondary storage, main memory  
   (c) Registers, cache, main memory, secondary storage  
   (d) Cache, registers, main memory, secondary storage

10. **Which of the following statements is false about dynamic RAM?** *[nipu bhai mcq 244]*  
   (a) Power consumption of dynamic RAMS is more than that of static RAMS.  
   (b) Gate density of dynamic RAMs is higher than that of static RAMS.  
   (c) Dynamic RAMs require a memory refresh cycle after each memory read cycle.  
   (d) Main memory of a general purpose computer system is usually built using dynamic RAMs.

11. **More than one words are put in one cache block to** *[nipu bhai mcq 244]*  
   (a) exploit the temporal locality of reference in a program  
   (b) exploit the spatial locality of reference in program  
   (c) reduce the miss penalty  
   (d) None of the above

12. **Which of the following is not a form of main memory?** *[nipu bhai mcq 245]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Translation look-aside buffer

13. **A 32-bit address bus allows access to a memory of capacity** *[nipu bhai mcq 245]*  
   (a) 64 MB  
   (b) 16 MB  
   (c) 1 GB  
   (d) 4 GB

14. **Cache memory enhances** *[nipu bhai mcq 245]*  
   (a) Memory capacity  
   (b) Memory access time  
   (c) Effective memory access time  
   (d) Secondary storage access time

15. **Which of the following statements is false with regard to fully associative and direct mapped cache organizations?** *[nipu bhai mcq 245]*  
   (a) Direct mapped caches do not need a cache block replacement policy, whereas fully associative caches do.  
   (b) In a fully associative cache, the full address is stored alongside the data block.  
   (c) A direct mapped cache is organized according to an 'index', and the 'tag' part of the memory address is stored alongside the data block.  
   (d) Direct mapped caches may produce more misses if programs refer to memory words that occupy a single tag value.

16. **The minimum time delay between the initiations of two independent memory operations is called** *[nipu bhai mcq 246]*  
   (a) Access time  
   (b) Cycle time  
   (c) Transfer rate  
   (d) Latency time

17. **A computer system has 4 K-word cache organized in a block-set-associative manner, with 4 blocks per set, 64 words per block. Memory is word addressable. The number of bits in the SET and WORD fields of the main memory address format is** *[nipu bhai mcq 246]*  
   (a) 15, 4  
   (b) 6, 4  
   (c) 7, 6  
   (d) 4, 6

18. **According to temporal locality, processes are likely to reference pages that ——** *[nipu bhai mcq 246]*  
   (a) Have been referenced recently  
   (b) Are located at address near recently referenced pages in memory  
   (c) Have been preloaded into memory  
   (d) None of these

19. **In caching system, the memory reference made in any short time interval tend to use only a small fraction of the total memory is called ——** *[nipu bhai mcq 246]*  
   (a) Checker boarding  
   (b) Locality principle  
   (c) Memory interleaving  
   (d) None of these

20. **The dirty bit(D) is set, before which operation is carried out** *[nipu bhai mcq 274]*  
   (a) write  
   (b) read  
   (c) initialization  
   (d) none of the mentioned

21. **Which of the following is the fastest memory in a microprocessor system?** *[nipu bhai mcq 278]*  
   (a) Cache  
   (b) RAM  
   (c) ROM  
   (d) Hard disk

22. **The page table cache is also known as ___** *[nipu bhai mcq 279]*  
   (a) page table storage  
   (b) storage buffer  
   (c) translation look aside buffer  
   (d) all of the mentioned

23. **The small extremely fast, RAM's all called as ______** *[nipu bhai mcq 267]*  
   (a) Heaps  
   (b) Accumulators  
   (c) Stacks  
   (d) Cache

24. **Which memory unit has lowest access time?** *[nipu bhai mcq 267]*  
   (a) Cache  
   (b) Registers  
   (c) Optical disk  
   (d) Main memory

25. **The smallest unit of data in computer memory is:** *[nipu bhai mcq 267]*  
   (a) Bit  
   (b) Byte  
   (c) Word  
   (d) Nibble

26. **The memory which is fastest to access is:** *[nipu bhai mcq 267]*  
   (a) Cache  
   (b) Main memory  
   (c) Virtual memory  
   (d) Secondary storage

27. **More than one word are put in one cache block to** *[nipu bhai mcq 267]*  
   (a) exploit the temporal locality of reference in a program.  
   (b) exploit the spatial locality of reference in a program.  
   (c) reduce the miss penalty.  
   (d) none of the above.

28. **Cache memory works on the principle of:** *[nipu bhai mcq 268]*  
   (a) Locality of reference  
   (b) Associativity  
   (c) Parallelism  
   (d) Virtualization

29. **Virtual memory is implemented using:** *[nipu bhai mcq 268]*  
   (a) Cache  
   (b) RAM  
   (c) Secondary storage  
   (d) Registers

30. **Which mapping technique is simplest in cache memory?** *[nipu bhai mcq 269]*  
   (a) Direct mapping  
   (b) Associative mapping  
   (c) Set-associative mapping  
   (d) Block mapping

31. **The hit ratio in cache memory refers to:** *[nipu bhai mcq 269]*  
   (a) Cache access failures  
   (b) Cache access successes  
   (c) Disk access  
   (d) None of these

32. **Which memory is used to improve average memory access time?** *[nipu bhai mcq 269]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Hard disk

33. **Which computer memory has the shortest access time?** *[nipu bhai mcq 270]*  
   (a) Cache  
   (b) RAM  
   (c) Registers  
   (d) Hard disk

34. **Which logic circuit is used for memory address decoding?** *[nipu bhai mcq 270]*  
   (a) Encoder  
   (b) Decoder  
   (c) Multiplexer  
   (d) Demultiplexer

35. **The main advantage of virtual memory is:** *[nipu bhai mcq 270]*  
   (a) Faster execution  
   (b) Larger address space  
   (c) Reduced cache misses  
   (d) Increased clock speed

36. **Which of the following statements is false?** *[nipu bhai mcq 271]*  
   (a) Virtual memory implements the translation of a program's address space into physical memory address space.  
   (b) Virtual memory allows each program to exceed the size of the primary memory.  
   (c) Virtual memory increases the degree of multiprogramming.  
   (d) Virtual memory reduces the context-switching overhead.

37. **The reason for the cells to lose their state over time is ________** *[nipu bhai mcq 271]*  
   (a) Use of Shift registers  
   (b) The lower voltage levels  
   (c) Usage of capacitors to store the charge  
   (d) None of the mentioned

38. **In order to read multiple bytes of a row at the same time, we make use of ______** *[nipu bhai mcq 271]*  
   (a) Memory extension  
   (b) Cache  
   (c) Shift register  
   (d) Latch

39. **The difference in the address and data connection between DRAM's and SDRAM's is ______** *[nipu bhai mcq 271]*  
   (a) The requirement of more address lines in SDRAM's  
   (b) The usage of a buffer in SDRAM's  
   (c) The usage of more number of pins in SDRAM's  
   (d) None of the mentioned

40. **The chip can be disabled or cut off from an external connection using ______** *[nipu bhai mcq 272]*  
   (a) ACPT  
   (b) RESET  
   (c) LOCK  
   (d) Chip select

41. **The controller multiplexes the addresses after getting the ______ signal.** *[nipu bhai mcq 272]*  
   (a) INTR  
   (b) ACK  
   (c) RESET  
   (d) Request

42. **The data is transferred over the RAMBUS as ______** *[nipu bhai mcq 272]*  
   (a) Blocks  
   (b) Swing voltages  
   (c) Bits  
   (d) Packets

43. **The memory devices which are similar to EEPROM but differ in the cost effectiveness is ______** *[nipu bhai mcq 272]*  
   (a) CMOS  
   (b) Memory sticks  
   (c) Blue-ray devices  
   (d) Flash memory

44. **The flash memory modules designed to replace the functioning of a hard disk is ______** *[nipu bhai mcq 272]*  
   (a) RIMM  
   (b) FIMM  
   (c) Flash drives  
   (d) DIMM

45. **The virtual memory basically stores the next segment of data to be executed on the ______** *[nipu bhai mcq 273]*  
   (a) Secondary storage  
   (b) Disks  
   (c) RAM  
   (d) ROM

46. **The associatively mapped virtual memory makes use of ______** *[nipu bhai mcq 273]*  
   (a) TLB  
   (b) Page table  
   (c) Frame table  
   (d) None of the mentioned

47. **The method of mapping the consecutive memory blocks to consecutive cache blocks is called ______** *[nipu bhai mcq 273]*  
   (a) Set associative  
   (b) Associative  
   (c) Direct  
   (d) Indirect

48. **While using the direct mapping technique, in a 16 bit system the higher order 5 bits are used for ______** *[nipu bhai mcq 273]*  
   (a) Tag  
   (b) Block  
   (c) Word  
   (d) Id

49. **In LRU, the referenced blocks counter is set to'0' and that of the previous blocks are incremented by one and others remain same, in the case of ______** *[nipu bhai mcq 273]*  
   (a) Hit  
   (b) Miss  
   (c) Delay  
   (d) None of the mentioned

50. **The main memory is structured into modules each with its own address register called ______** *[nipu bhai mcq 273]*  
   (a) ABR  
   (b) TLB  
   (c) PC  
   (d) IR

51. **Which of the following would most likely be at the top of the memory storage hierarchy?** *[nipu bhai mcq clouditorg exam]*  
   (a) Registers  
   (b) Magnetic tape  
   (c) Main memory  
   (d) Secondary storage

52. **Which one is the Main Memory?** *[nipu bhai mcq clouditorg exam]*  
   (a) RAM  
   (b) ROM  
   (c) HDD  
   (d) Floppy

53. **Cache memory is placed between:** *[nipu bhai mcq clouditorg exam]*  
   (a) The CPU and main memory  
   (b) Input and output devices  
   (c) Main memory and hard disk  
   (d) Hard disk and network

54. **Cache memory improves performance because programs tend to access the same and nearby memory locations repeatedly. This principle is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Locality of reference  
   (b) Virtual addressing  
   (c) Memory interleaving  
   (d) Demand paging

55. **The small, extremely fast memory placed between the CPU and main memory is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Virtual memory  
   (b) Secondary memory  
   (c) ROM  
   (d) Cache memory

56. **Main memory (RAM) is generally made of:** *[nipu bhai mcq clouditorg exam]*  
   (a) Semiconductors  
   (b) Magnetic platters  
   (c) Optical discs  
   (d) Magnetic tape

### Off-topic / Misplaced Questions (3)

#### Previous Year Questions (3)

1. **What does "GUI" stand for in computing?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Global User Interface  
   (b) Graphical User Interface  
   (c) General Utility Interface  
   (d) Graphical Unit Interconnection

2. **What is the typical speed of USB version 3.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) 4.8G bits per second  
   (b) 610 Mbps  
   (c) 6Gbps  
   (d) Both a and b

3. **How many core/threads does the Intel Core i7-9700K processor have?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [nipu bhai mcq 236]*  
   (a) 6/12  
   (b) 4/8  
   (c) 8/8  
   (d) 8/16

## Intel 8085 & 8086 Microprocessors (37)

### Practice Questions (37)

1. **Intel 8086 is a ___ bit processor.** *[nipu bhai mcq 274]*  
   (a) 8  
   (b) 16  
   (c) 32  
   (d) 64

2. **Maximum memory addressable by Intel 8086 is:** *[nipu bhai mcq 275]*  
   (a) 64 KB  
   (b) 256 KB  
   (c) 1 MB  
   (d) 4 GB

3. **Number of general-purpose registers in 8086 is:** *[nipu bhai mcq 275]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 10

4. **Segment registers in 8086 are:** *[nipu bhai mcq 275]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

5. **Each segment in 8086 has a maximum size of:** *[nipu bhai mcq 275]*  
   (a) 16 KB  
   (b) 32 KB  
   (c) 64 KB  
   (d) 128 KB

6. **Physical address calculation in 8086 is:** *[nipu bhai mcq 275]*  
   (a) Segment + Offset  
   (b) Segment × 16 + Offset  
   (c) Segment × 100h + Offset  
   (d) Offset only

7. **Instruction queue size in 8086 is:** *[nipu bhai mcq 275]*  
   (a) 3 bytes  
   (b) 6 bytes  
   (c) 8 bytes  
   (d) 12 bytes

8. **The two main units of 8086 are:** *[nipu bhai mcq 275]*  
   (a) ALU & CU  
   (b) EU & BIU  
   (c) ALU & FPU  
   (d) CU & MMU

9. **The flag register in 8086 is of size:** *[nipu bhai mcq 275]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 32 bits

10. **The Intel 8085 microprocessor is a ___ bit processor.** *[nipu bhai mcq 275]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

11. **Clock frequency of Intel 8085 is typically:** *[nipu bhai mcq 275]*  
   (a) 1 MHz  
   (b) 3 MHz  
   (c) 6 MHz  
   (d) 12 MHz

12. **The Intel 8085 uses how many address lines?** *[nipu bhai mcq 275]*  
   (a) 8  
   (b) 12  
   (c) 16  
   (d) 20

13. **Intel 8086 belongs to which generation of microprocessors?** *[nipu bhai mcq 275]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

14. **The stack in 8086 grows in which direction?** *[nipu bhai mcq 275]*  
   (a) Upward  
   (b) Downward  
   (c) Both  
   (d) None

15. **Which register holds the address of the next instruction to be executed?** *[nipu bhai mcq 276]*  
   (a) SP  
   (b) BP  
   (c) IP  
   (d) AX

16. **Intel 8086 supports how many addressing modes?** *[nipu bhai mcq 276]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 10

17. **The 8086 divides memory into blocks called:** *[nipu bhai mcq 276]*  
   (a) Words  
   (b) Segments  
   (c) Pages  
   (d) Clusters

18. **The minimum and maximum mode in 8086 are decided by:** *[nipu bhai mcq 276]*  
   (a) A15 pin  
   (b) MN/MX pin  
   (c) CLK pin  
   (d) READY pin

19. **Which of the following is NOT a flag in 8086?** *[nipu bhai mcq 276]*  
   (a) Carry Flag  
   (b) Zero Flag  
   (c) Overflow Flag  
   (d) Program Counter Flag

20. **The maximum clock frequency of Intel 8086 is:** *[nipu bhai mcq 276]*  
   (a) 5 MHz  
   (b) 8 MHz  
   (c) 10 MHz  
   (d) 12 MHz

21. **In 8086, the BIU (Bus Interface Unit) is responsible for:** *[nipu bhai mcq 276]*  
   (a) Execution of instructions  
   (b) Fetching instructions and data  
   (c) Arithmetic operations  
   (d) Handling interrupts

22. **Which microprocessor introduced the concept of pipelining first?** *[nipu bhai mcq 276]*  
   (a) Intel 8085  
   (b) Intel 8086  
   (c) Intel 80286  
   (d) Intel 80386

23. **The size of an instruction in 8086 can vary from:** *[nipu bhai mcq 276]*  
   (a) 1 to 3 bytes  
   (b) 1 to 4 bytes  
   (c) 1 to 6 bytes  
   (d) 1 to 7 bytes

24. **In 8086, the default segment register for stack operations is:** *[nipu bhai mcq 277]*  
   (a) DS  
   (b) SS  
   (c) CS  
   (d) ES

25. **Which register in 8086 holds the address of the next instruction within a code segment?** *[nipu bhai mcq 277]*  
   (a) IP  
   (b) BP  
   (c) SP  
   (d) AX

26. **What is the size of the address bus in 8085?** *[nipu bhai mcq 277]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

27. **In 8086, which flag is set when the result of an operation is zero?** *[nipu bhai mcq 277]*  
   (a) CF  
   (b) ZF  
   (c) SF  
   (d) OF

28. **What is the size of the program counter in 8085?** *[nipu bhai mcq 277]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

29. **The 8086 microprocessor can access up to how much memory?** *[nipu bhai mcq 277]*  
   (a) 64 KB  
   (b) 256 KB  
   (c) 1 MB  
   (d) 4 GB

30. **In 8085, which register pair is used as a 16-bit register?** *[nipu bhai mcq 277]*  
   (a) HL  
   (b) BC  
   (c) DE  
   (d) All of these

31. **The 8086 microprocessor has how many pins?** *[nipu bhai mcq 277]*  
   (a) 20  
   (b) 32  
   (c) 40  
   (d) 64

32. **Which flag indicates arithmetic overflow in 8086?** *[nipu bhai mcq 277]*  
   (a) CF  
   (b) ZF  
   (c) OF  
   (d) SF

33. **The 8085 microprocessor has how many machine cycles?** *[nipu bhai mcq 278]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

34. **Which of the following is a general-purpose register in Intel 80386/80486?** *[nipu bhai mcq 278]*  
   (a) AX  
   (b) BX  
   (c) CX  
   (d) All of the above

35. **The Intel 8085 microprocessor has a 16-bit address bus. How much memory can it address?** *[nipu bhai mcq clouditorg exam]*  
   (a) 256 KB  
   (b) 64 KB  
   (c) 16 KB  
   (d) 1 MB

36. **Which statement correctly compares the 8085 and 8086 microprocessors?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8085 is a 16-bit processor and 8086 is an 8-bit processor  
   (b) 8085 has a 20-bit address bus  
   (c) 8085 supports a pipelined architecture but 8086 does not  
   (d) 8086 can access 1 MB of memory while 8085 can access only 64 KB

37. **In the 8086, the fetch stage can prefetch up to how many instruction bytes into the instruction queue?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 16

## Pipelining & Hazards (33)

### Practice Questions (33)

1. **Pipelining improves CPU performance due to** *[nipu bhai mcq 260]*  
   (a) Reduced memory access time  
   (b) Increased clock speed  
   (c) The introduction of parallelism  
   (d) Additional functional units

2. **Given a 5 stage pipeline with stages taking 1, 2, 3, 1, 1 units of time, the clock period of the pipeline is** *[nipu bhai mcq 261]*  
   (a) 8  
   (b) 1/8  
   (c) 1/3  
   (d) 3

3. **Consider a case where 4-segment pipeline with a clock cycle time 20 ns in each sub operation to execute 100 tasks. Assume that a non pipeline. unit that can perform the same operation. Pipelined system will take how much time to complete the task?** *[nipu bhai mcq 261]*  
   (a) 2060 ns  
   (b) 2000 ns  
   (c) 20 ns  
   (d) 1901 ns

4. **Find out the speed-up ratio between pipelined and non-pipelined system?** *[nipu bhai mcq 262]*  
   (a) 3  
   (b) 4  
   (c) 3.88  
   (d) 400

5. **Assume that the time required for the eight functional units, which operate in each of the eight cycles, are as follows 5 ns, 8 ns, 6 ns, 10 ns, 15 ns, 12 ns, 6 ns.8t Assume that pipe lining adds 1 ns of overhead Find the speedup versus the single cycle data path.** *[nipu bhai mcq 262]*  
   (a) 4.67  
   (b) 4.375  
   (c) 4.44  
   (d) 4.285

6. **How many minimum number of processor are required to get the parallelism?** *[nipu bhai mcq 262]*  
   (a) 2  
   (b) 1  
   (c) >2  
   (d) None of these

7. **The main purpose of pipelining in a processor is to:** *[nipu bhai mcq 262]*  
   (a) reduce instruction size  
   (b) increase clock speed  
   (c) increase instruction throughput  
   (d) reduce memory access time

8. **Which of the following is not a stage of the classic 5-stage pipeline?** *[nipu bhai mcq 263]*  
   (a) instruction fetch (IF)  
   (b) instruction decode (ID)  
   (c) execute (EX)  
   (d) interrupt handling (IH)

9. **A hazard that occurs when an instruction depends on the result of a previous instruction is called:** *[nipu bhai mcq 263]*  
   (a) structural hazard  
   (b) control hazard  
   (c) data hazard  
   (d) resource hazard

10. **Which hazard occurs when two instructions require the same hardware resource at the same time?** *[nipu bhai mcq 263]*  
   (a) data hazard  
   (b) structural hazard  
   (c) control hazard  
   (d) RAW hazard

11. **RAW hazard stands for:** *[nipu bhai mcq 263]*  
   (a) Read After Write  
   (b) Read After Wait  
   (c) Run After Write  
   (d) Run After Wait

12. **Which hazard is also known as true dependency?** *[nipu bhai mcq 263]*  
   (a) WAR  
   (b) WAW  
   (c) RAW  
   (d) structural hazard

13. **WAR hazard can be effectively removed using:** *[nipu bhai mcq 263]*  
   (a) stalling  
   (b) forwarding  
   (c) register renaming  
   (d) branch prediction

14. **Which of the following hazards mostly occurs in out-of-order execution?** *[nipu bhai mcq 263]*  
   (a) RAW  
   (b) WAR  
   (c) instruction fetch hazard  
   (d) cache hazard

15. **Control hazards are mainly caused by:** *[nipu bhai mcq 263]*  
   (a) data dependency  
   (b) branch instructions  
   (c) memory conflicts  
   (d) register shortage

16. **Which technique reduces the penalty of control hazards?** *[nipu bhai mcq 263]*  
   (a) register renaming  
   (b) stalling  
   (c) branch prediction  
   (d) data forwarding

17. **A pipeline in computer architecture improves:** *[nipu bhai mcq 268]*  
   (a) Instruction complexity  
   (b) Instruction throughput  
   (c) Memory usage  
   (d) Power consumption

18. **The hazard in pipelining due to dependency is called:** *[nipu bhai mcq 268]*  
   (a) Structural hazard  
   (b) Data hazard  
   (c) Control hazard  
   (d) Cache miss

19. **Instruction pipelining reduces:** *[nipu bhai mcq 269]*  
   (a) Instruction latency  
   (b) Instruction throughput  
   (c) Both latency and throughput  
   (d) None

20. **Control hazards in pipeline occur due to:** *[nipu bhai mcq 270]*  
   (a) Branch instructions  
   (b) Arithmetic instructions  
   (c) Data dependency  
   (d) Structural conflicts

21. **Which scheduling algorithm is used in pipelining?** *[nipu bhai mcq 270]*  
   (a) Round robin  
   (b) First come first serve  
   (c) Instruction scheduling  
   (d) Priority scheduling

22. **Superscalar processors improve performance by:** *[nipu bhai mcq 270]*  
   (a) Executing multiple instructions per cycle  
   (b) Reducing instruction size  
   (c) Using larger memory  
   (d) Increasing bus width

23. **Which of the following are NOT true in a pipelined processor? I. Bypassing can handle all RAW hazards. II. Register renaming can eliminate all register carried WAR hazards. III. Control hazard penalties can be eliminated by dynamic branch prediction.** *[nipu bhai mcq 271]*  
   (a) I and II only  
   (b) I and III only  
   (c) II and III only  
   (d) I, II and III

24. **______ have been developed specifically for pipelined systems.** *[nipu bhai mcq 272]*  
   (a) Utility software  
   (b) Speed up utilities  
   (c) Optimizing compilers  
   (d) None of the mentioned

25. **The pipelining process is also called as ______** *[nipu bhai mcq 272]*  
   (a) Superscalar operation  
   (b) Assembly line operation  
   (c) Von Neumann cycle  
   (d) None of the mentioned

26. **The fetch and execution cycles are interleaved with the help of ______** *[nipu bhai mcq 272]*  
   (a) Modification in processor architecture  
   (b) Clock  
   (c) Special unit  
   (d) Control unit

27. **In super-scalar processors, ______ mode of execution is used.** *[nipu bhai mcq 272]*  
   (a) In-order  
   (b) Post order  
   (c) Out of order  
   (d) None of the mentioned

28. **Since it uses the out of order mode of execution, the results are stored in ______** *[nipu bhai mcq 272]*  
   (a) Buffers  
   (b) Special memory locations  
   (c) Temporary registers  
   (d) TLB

29. **Pipe-lining is a unique feature of ______** *[nipu bhai mcq 272]*  
   (a) RISC  
   (b) CISC  
   (c) ISA  
   (d) IANA

30. **What causes a data hazard in pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Simultaneous access to memory  
   (b) Instructions requiring the same resource  
   (c) An instruction depending on the result of a previous instruction  
   (d) Branch instructions

31. **What is the primary advantage of instruction pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Reduced memory usage  
   (b) Increased throughput  
   (c) Simplified control unit  
   (d) Reduced instruction count

32. **A processor with multiple pipelines that can execute more than one instruction per clock cycle is called a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Scalar processor  
   (b) Superscalar processor  
   (c) Microcontroller  
   (d) Co-processor

33. **Which technique reduces data hazards in pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Paging  
   (b) Data forwarding (bypassing)  
   (c) Segmentation  
   (d) Virtual memory

## Addressing Modes & Instruction Formats (30)

### Previous Year Questions (1)

1. **Which one is not an addressing mode?** *[49th Special BCS nipu bhai mcq 264]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Sequential

### Practice Questions (29)

1. **Which of the following instructions required 1-address space?** *[nipu bhai mcq 251]*  
   (a) 2050  
   (b) LDA 2010  
   (c) MOV 05  
   (d) INRA

2. **Match List-1 with List-II and select the correct answer using the codes given below the lists.** *[nipu bhai mcq 252]*  
   | List-I | List-II |
   |---|---|
   | A. Regs [R₄] ←Regs[R₄] + Regs[R₃] | 1. Immediate |
   | B. Regs [R₄] ←Regs[R₄] + 3 | 2. Register |
   | C. Regs[R₄] ←Regs[R₄] + Mem[Regs[R₁]] | 3. Displacement |

   Codes:

   | | A | B | C |
   |---|---|---|---|
   | (a) | 3 | 2 | 1 |
   | (b) | 2 | 1 | 3 |
   | (c) | 1 | 2 | 3 |
   | (d) | 3 | 1 | 2 |

   (a) 3 2 1  
   (b) 2 1 3  
   (c) 1 2 3  
   (d) 3 1 2

3. **The address mode in an instruction of the form ADD 05,06 is---** *[nipu bhai mcq 253]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

4. **In a certain processor, a 2 byte Jump instruction is encountered at memory address 3010 H, the Jump instruction is in PC relative mode. The instruction is JMP-7 where-7 is signed byte. Determine the Branch Target Address** *[nipu bhai mcq 253]*  
   (a) 3005 H  
   (b) 3009 H  
   (c) 3003 H  
   (d) 3007 H

5. **Relative Addressing Mode is used to write Position-independent code because** *[nipu bhai mcq 253]*  
   (a) The Code in this mode is easy to atomize.  
   (b) The Code in this mode is easy to relocate in the memory.  
   (c) The Code in this mode is easy to make resident.  
   (d) Code executes faster in this mode.

6. **The immediate addressing modes can be used for——** *[nipu bhai mcq 253]*  
   1. Loading internal registers with initial value.
   2. Perform arithmetic or logical operation on immediate data.

   (a) Only 1  
   (b) Only 2  
   (c) Either 1 or 2  
   (d) Neither 1 nor 2

7. **Processor XYZ supports only the immediate and the direct addressing modes. Which of the following programming language data structures cannot be implemented on this processors?** *[nipu bhai mcq 253]*  
   1. Pointers
   2. Arrays
   3. Records

   (a) 1, 2 and 3  
   (b) 2 and 3  
   (c) 1 and 2  
   (d) Only 1

8. **The most relevant addressing mode to write position-independent codes is** *[nipu bhai mcq 254]*  
   (a) Direct mode  
   (b) Indirect mode  
   (c) Relative mode  
   (d) Indexed mode

9. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of a register?** *[nipu bhai mcq 254]*  
   (a) Absolute mode  
   (b) Indirect mode  
   (c) Immediate mode  
   (d) Index mode

10. **Match List-1 with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 254]*  
   | List-I | List-II |
   |---|---|
   | A. A[1]= B[J]; | 1. Indirect addressing |
   | B. while [*A++]; | 2. Indexed addressing |
   | C. int temp = *x; | 3. Auto increment |

   Codes:

   | | A | B | C |
   |---|---|---|---|
   | (a) | 3 | 2 | 1 |
   | (b) | 1 | 3 | 2 |
   | (c) | 2 | 3 | 1 |
   | (d) | 1 | 2 | 3 |

   (a) 3 2 1  
   (b) 1 3 2  
   (c) 2 3 1  
   (d) 1 2 3

11. **Assume that the memory is word addressable. The number of memory references for accessing the data in executing the program completely is** *[nipu bhai mcq 254]*  
   (a) 10  
   (b) 11  
   (c) 20  
   (d) 21

12. **Assume that the memory is word addressable. After the execution of this program, the content of memory location 2010 is** *[nipu bhai mcq 254]*  
   (a) 100  
   (b) 102  
   (c) 101  
   (d) 110

13. **A CPU has 24-bit instructions. A program starts at address 300 (in decimal). Which one of the following is a legal program counter (all values in decimal)?** *[nipu bhai mcq 255]*  
   (a) 400  
   (b) 500  
   (c) 600  
   (d) 700

14. **The memory locations 1000, 1001 and 1020 have data values 18, 1 and 16 respectively before the following program is executed.** *[nipu bhai mcq 255]*  
   ```
   MOVI RS, 1;        Move immediate
   LOAD Rd. 1000(Rs); Load from memory
   ADDI Rd, 1000;     Add immediate
   STOREI 0(Rd), 20:  Store immediate
   ```

   Which of the statements below is TRUE after the program is executed?

   (a) Memory location 1000 has value20  
   (b) Memory location 1020 has value 20  
   (c) Memory location 1021 has value 20  
   (d) Memory location 1001 has value 20

15. **The addressing mode in an instruction of the form ADD 05, 06 is** *[nipu bhai mcq 255]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

16. **An instruction is stored at location 300 with its address field at location 301. The address field has the value 400. A processor register R₁ contains the number 200. The effective as if the addressing mode is Immediate:-** *[nipu bhai mcq 263]*  
   (a) 300  
   (b) 702  
   (c) 301  
   (d) None of these

17. **(Use Previous question) Index with R₁ as the index register** *[nipu bhai mcq 263]*  
   (a) 30  
   (b) 700  
   (c) 600  
   (d) 301

18. **Consider an (n + k) bit instruction with a k-bit opcode and single n-bit address. Then this instruction allow —— operations and —— addressable memory cells.** *[nipu bhai mcq 247]*  
   (a) 2$^k$ . 2$^{n+k}$  
   (b) 2$^{n+k}$, 2$^{n+k}$  
   (c) 2$^k$.2$^n$  
   (d) 2$^{n+k}$, 2$^{n+1}$

19. **In assembly, what does the instruction ADD R1, R2, R3 do?** *[nipu bhai mcq 278]*  
   (a) Adds R1 to R2 and stores in R3  
   (b) Adds R2 and R3 and stores in R1  
   (c) Adds R1 and R3 and stores in R2  
   (d) Adds R2 to R3 and stores in R1

20. **Which of the following addressing method does the instruction, MOV AX,[BX] represent?** *[nipu bhai mcq 279]*  
   (a) register indirect addressing mode  
   (b) direct addressing mode  
   (c) register addressing mode  
   (d) register relative addressing mode

21. **Which addressing mode uses actual data in the instruction?** *[nipu bhai mcq 268]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Register

22. **Which of the following addressing modes are suit able for program relocation at run time? (i) Absolute addressing (ii) Base addressing (iii) Relative addressing (iv) Indirect addressing** *[nipu bhai mcq 271]*  
   (a) (i) and (iv)  
   (b) (i) and (ii)  
   (c) (ii) and (iii)  
   (d) (i), (ii) and (iv)

23. **The addressing mode which makes use of in-direction pointers is ______** *[nipu bhai mcq 273]*  
   (a) Indirect addressing mode  
   (b) Index addressing mode  
   (c) Relative addressing mode  
   (d) Offset addressing mode

24. **______ addressing mode is most suitable to change the normal sequence of execution of instructions.** *[nipu bhai mcq 273]*  
   (a) Relative  
   (b) Indirect  
   (c) Index with Offset  
   (d) Immediate

25. **The 8085 instruction MVI B, 45H (load the value 45H into register B) uses which addressing mode?** *[nipu bhai mcq clouditorg exam]*  
   (a) Direct  
   (b) Register  
   (c) Register indirect  
   (d) Immediate

26. **The instruction LDA 3050H (load the accumulator with the content of memory location 3050H) uses:** *[nipu bhai mcq clouditorg exam]*  
   (a) Immediate addressing  
   (b) Direct addressing  
   (c) Implicit addressing  
   (d) Register addressing

27. **In the 8085 instruction MOV B, M, the memory address of the operand is taken from the HL register pair. This is:** *[nipu bhai mcq clouditorg exam]*  
   (a) Direct addressing  
   (b) Immediate addressing  
   (c) Register indirect addressing  
   (d) Implicit addressing

28. **Instructions such as RLC and RRC, which work only on the accumulator and need no operand address, use:** *[nipu bhai mcq clouditorg exam]*  
   (a) Implicit addressing  
   (b) Direct addressing  
   (c) Immediate addressing  
   (d) Register indirect addressing

29. **Which addressing mode uses a register to store the address of operand?** *[nipu bhai mcq clouditorg exam]*  
   (a) Immediate Addressing  
   (b) Register Addressing  
   (c) Register Indirect Addressing  
   (d) Direct Addressing

## Assembly Language & Machine Code (22)

### Previous Year Questions (4)

1. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Absolute mode  
   b) Indirect mode  
   c) Immediate mode  
   d) Index mode

2. **Consider the following program fragment in assembly language:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
   ```assembly
   mov ax, 0h
   mov cx, 0A h
   doloop:
   dac ax
   loop doloop
   ```
   What is the value of ax and cx registers after the completion of the do loop?  
   (a) ax=FFF5 h and cx=0h  
   (b) ax=FFF6 h and cx=0h  
   (c) ax=FFF7 h and cx=A h  
   (d) ax=FFF5 h and cx=0A h

3. **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
   a) MOV, AX, BX  
   b) MOV, AX, [BX]  
   c) MOV AX, 1000  
   d) MOV Ax, [BX+1000]  
   7. Consider the following relation-  
   | employee |  
   |---|  
   | ID |  
   | name |  
   | \quad first_name |  
   | \quad last_name |  
   | address |  
   | \quad city |  
   | \quad zip |  
   | birth_date |  
   | age() |  
   Which is the composite attribute in the “employee” relation? *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
   a) age, ID  
   b) birth_date  
   c) name, address  
   d) name, age

4. **What is the difference between mnemonic codes & machine codes?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Machine codes are in shorthand English & Mnemonic codes are high level language  
   b. Machine codes are in Binary & Mnemonic codes are in shorthand English  
   c. Mnemonic codes are in Binary & Machine codes are in shorthand English  
   d. There is no difference

### Practice Questions (18)

1. **Which assembly instruction loads data from memory into a register in a typical microprocessor?** *[nipu bhai mcq 274]*  
   (a) MOV  
   (b) STORE  
   (c) ADD  
   (d) JUMP

2. **Which instruction sets the carry flag?** *[nipu bhai mcq 274]*  
   (a) CLC  
   (b) STC  
   (c) CLI  
   (d) STI

3. **Which instruction is used to restart execution from a specific memory location in 8085?** *[nipu bhai mcq 276]*  
   (a) CALL  
   (b) JMP  
   (c) RST  
   (d) RET

4. **Which instruction in 8086 is used to halt the CPU?** *[nipu bhai mcq 276]*  
   (a) JMP  
   (b) CALL  
   (c) HLT  
   (d) INT

5. **In 8086, the MOV instruction is used for:** *[nipu bhai mcq 277]*  
   (a) Data transfer  
   (b) Arithmetic operation  
   (c) Logical operation  
   (d) Interrupt handling

6. **Which instruction is used to load the effective address into a register?** *[nipu bhai mcq 277]*  
   (a) LEA  
   (b) LDS  
   (c) LES  
   (d) LDA

7. **In 8086, which instruction is used to divide two numbers?** *[nipu bhai mcq 277]*  
   (a) DIV  
   (b) MUL  
   (c) IDIV  
   (d) IMUL

8. **Which instruction is used to multiply numbers in 8086?** *[nipu bhai mcq 277]*  
   (a) ADD  
   (b) MUL  
   (c) IMUL  
   (d) INC

9. **Which of the following is a conditional jump instruction in 8086?** *[nipu bhai mcq 278]*  
   (a) JMP  
   (b) CALL  
   (c) JZ  
   (d) INT

10. **The instruction RAL in 8085 performs:** *[nipu bhai mcq 278]*  
   (a) Rotate left without carry  
   (b) Rotate left through carry  
   (c) Rotate right through carry  
   (d) Rotate right without carry

11. **Which instruction in assembly language can exchange the contents of two registers?** *[nipu bhai mcq 278]*  
   (a) MOV  
   (b) XCHG  
   (c) CMP  
   (d) ADD

12. **Which instruction is used to increment the contents of a register in assembly language?** *[nipu bhai mcq 278]*  
   (a) INC  
   (b) ADD  
   (c) MOV  
   (d) SUB

13. **The instruction CALL in 8086 is used for:** *[nipu bhai mcq 278]*  
   (a) Looping  
   (b) Subroutine call  
   (c) Interrupt request  
   (d) Stack pointer initialization

14. **RET instruction in 8086 is used for:** *[nipu bhai mcq 279]*  
   (a) Returning from an interrupt  
   (b) Returning from a subroutine  
   (c) Restarting execution  
   (d) Returning to DOS

15. **The two facilities provided by the debugger is ______** *[nipu bhai mcq 274]*  
   (a) Trace points  
   (b) Break points  
   (c) Compile  
   (d) Both Trace and Break points

16. **What is the result of executing this MIPS instruction sequence?** *[nipu bhai mcq clouditorg exam]*  
   ```text
   lw $t0, 24($s4) , add $t1, $t0, $s1, sw $t1, 16($s4)
   ```
   (a) A[4] = A[6] - g  
   (b) A[4] =A[6] + g  
   (c) A[6] = A[4] + g  
   (d) A[4] =A[6] + 24

17. **Given that the array A is stored at base address in $s4 and each element is 4 bytes, what is the byte offset for A[4]?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8  
   (b) 16  
   (c) 12  
   (d) 24

18. **What is the purpose of the following instruction** *[nipu bhai mcq clouditorg exam]*  
   ```text
   lw $t0, 24($s4)
   ```
   (a) Load the base address of array A into $t0.  
   (b) Load the value of A[6] into $t0.  
   (c) Store the value at $t0 into memory.  
   (d) Add 24 to the value in $s4 and store in $t0.

## Interrupts & I/O (20)

### Previous Year Questions (3)

1. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265]*  
   (a) Interrupt caused by abnormal power condition  
   (b) Interrupt caused by performing a divide-by-zero operation  
   (c) Interrupt caused by completion of IO  
   (d) Interrupt caused by memory parity error

2. **A printer prints 400 characters per second. The printer uses interrupt-driven I/O and each character printed requires an interrupt that takes 50 microseconds. What percentage of the printer's CPU is available to do other work during printing? (Other overheads may be ignored.)** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265]*  
   (a) 98%  
   (b) 96%  
   (c) 4%  
   (d) 2%

3. **Interrupt-driven I/O is preferred over polling because it:** *[49th Special BCS nipu bhai mcq 264]*  
   (a) reduces CPU idle time  
   (b) is slower  
   (c) uses more memory  
   (d) requires fewer devices

### Practice Questions (17)

1. **In case of vectored interrupt, interrupt vector means** *[nipu bhai mcq 252]*  
   (a) The branch information from the source which interrupts the system  
   (b) An address that points to a location in memory where the beginning address of the I/O service routine is stored  
   (c) Both (a) and (b)  
   (d) None of these

2. **Consider the following I/O instruction format for IBM 370 I/O channel** *[nipu bhai mcq 252]*  
   | Operation Code | Channel Address | Device Address |
   |---|---|---|

   Then operation code specifies

   1. Test I/O
   2. Test channel
   3. Store channel identification
   4. Halt device

   (a) Only 1 and 4  
   (b) Only 2 and 3  
   (c) 1, 2, 3 and 4  
   (d) Only 1, 3 and 4

3. **Assume that the memory is byte addressable and the word size is 32 bits. If an interrupt occurs during the execution of the instruction "INC R3". What return address will be pushed on to the stack?** *[nipu bhai mcq 255]*  
   | Location | Operation |
   |---|---|
   | 1000-1007 | R₁ ← M[3000] |
   | 1008-1011 | |
   | 1012-1015 | R₂ ← M[R2] |
   | 1016-1019 | R₂ ← R₁ + R₂ |
   | 1020-1023 | M[R₃] ← R₂ |
   | 1024-1031 | R₃ ← R₃ + 1 |

   (a) 1006  
   (b) 1020  
   (c) 1024  
   (d) 1040

4. **A device employing INTA line for device interrupt puts the CALL instruction on the data bus while** *[nipu bhai mcq 255]*  
   (a) INTA is active  
   (b) HOLD is active  
   (c) READY is active  
   (d) None of these

5. **An interrupt that can be temporarily ignored by the counter is known as** *[nipu bhai mcq 255]*  
   (a) Vectored interrupt  
   (b) Non-maskable interrupt  
   (c) Maskable interrupt  
   (d) Low priority interrupt

6. **A hardware interrupt is** *[nipu bhai mcq 256]*  
   (a) Also called an internal interrupt  
   (b) Also called an external interrupt  
   (c) An I/O interrupt  
   (d) A clock interrupt

7. **What is signified by the term Direct Memory Access (DMA) ?** *[nipu bhai mcq 245]*  
   (a) A less efficient I/O mechanism than interrupts for single byte transfer operations.  
   (b) A class of multiprocessor computers.  
   (c) A mechanism used by the I/O system to bypass the memory management functions of an operating system.  
   (d) A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.

8. **Which one is required while establishing the communication link between CPU and peripherals?** *[nipu bhai mcq 245]*  
   (a) Synchronization mechanism  
   (b) Conversion of signal values  
   (c) Operating modes  
   (d) All of these

9. **Which one is not a type of I/O channel?** *[nipu bhai mcq 246]*  
   (a) Multiplexer  
   (b) Selector  
   (c) Block-multiplexer  
   (d) None of these

10. **The interrupt request that is independent of IF flag is** *[nipu bhai mcq 274]*  
   (a) NMI  
   (b) TRAP  
   (c) Divide by zero  
   (d) All of the mentioned

11. **Which type of interrupts are triggered by external devices?** *[nipu bhai mcq 277]*  
   (a) Hardware interrupts  
   (b) Software interrupts  
   (c) Maskable interrupts  
   (d) Non-maskable interrupts

12. **Which of the following is a non-maskable interrupt in 8085?** *[nipu bhai mcq 277]*  
   (a) RST 5.5  
   (b) RST 7.5  
   (c) RST 6.5  
   (d) TRAP

13. **Which interrupt type is used by the INT instruction in 8086?** *[nipu bhai mcq 277]*  
   (a) Software interrupt  
   (b) Hardware interrupt  
   (c) Non-maskable interrupt  
   (d) TRAP

14. **During DMA transfer, the DMA controller takes over the buses to manage the transfer** *[nipu bhai mcq 267]*  
   (a) Directly from CPU to memory  
   (b) Directly from memory to CPU  
   (c) Directly between the memory and registers  
   (d) Directly between the I/O device and memory

15. **Which of the following is an input-output technique?** *[nipu bhai mcq 270]*  
   (a) Programmed I/O  
   (b) Interrupt I/O  
   (c) DMA  
   (d) All of these

16. **DMA stands for:** *[nipu bhai mcq 270]*  
   (a) Direct Memory Allocation  
   (b) Direct Memory Access  
   (c) Data Memory Access  
   (d) Dynamic Memory Allocation

17. **Which of the following requires a device driver** *[nipu bhai mcq 271]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) Disk

## Secondary Storage (HDD & Disk Organization) (20)

### Secondary Storage (HDD & Disk Organization) (19)

#### Previous Year Questions (14)

1. **Which interface is primarily used to connect an internal HDD or SSD to the motherboard?** *[Officer (IT) 2026 nipu bhai mcq 244]*  
   (a) USB  
   (b) HDMI  
   (c) SATA  
   (d) VGA

2. **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Vectors  
   (b) Clusters  
   (c) Sectors  
   (d) None of the above

3. **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2³⁰ bytes  
   b) 2³³ bytes  
   c) 2²⁷ bytes  
   d) 2²⁰ bytes

4. **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (a) CD Rom  
   (b) Floppy  
   (c) Blue Ray disk  
   (d) Red Ray disk

5. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Senior Officer (IT) 2021 nipu bhai mcq 243]*  
   (a) They don't have actuator arms  
   (b) They use fast Electronic Memory  
   (c) They do not use 0/1 as a data storage unit which is prone to crash  
   (d) All of the above statements are true

6. **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*  
   A) Settle time  
   B) Rotational delay  
   C) Waiting time  
   D) Seek time

7. **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Peripherals  
   B) Control unit  
   C) AI unit  
   D) Backing store

8. **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) data transfer time  
   B) response time  
   C) power consumption  
   D) shelf life

9. **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Formatted  
   B) Reformatted  
   C) Addressed  
   D) None

10. **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) Mechanical  
   B) Electrical  
   C) Electromagnetic  
   D) Laser

11. **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Tape  
   B) Hard Disk  
   C) Floppy Disk  
   D) All of them

12. **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Rotate the Disk  
   B) Read the disk  
   C) Load a program form the disk into the memory  
   D) Both B and C

13. **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Removable hard disk cartridges  
   B) (Magneto-optical) disk  
   C) Flexible disks cartridges  
   D) All of them

14. **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Clusters  
   b. Sectors  
   c. Vectors  
   d. Heads

#### Practice Questions (5)

1. **In magnetic disks, data is organized on the platter in a concentric sets of rings called** *[nipu bhai mcq 224]*  
   (a) Sector  
   (b) Track  
   (c) Head  
   (d) Block

2. **Which of the following is not a magnetic memory?** *[nipu bhai mcq 225]*  
   (a) Core  
   (b) Disk  
   (c) Flip-flop  
   (d) Tape

3. **For a magnetic disk with concentric circular tracks, the seek latency is not linearly proportional to the seek distance due to** *[nipu bhai mcq 271]*  
   (a) non-uniform distribution of requests  
   (b) arm starting and stopping inertia  
   (c) higher capacity of tracks on the periphery of the platter  
   (d) use of unfair arm scheduling policies

4. **IDE stands for ______** *[nipu bhai mcq 273]*  
   (a) Integrated Device Electronics  
   (b) International Device Encoding  
   (c) Industrial Decoder Electronics  
   (d) International Decoder Encoder

5. **A Hard disk with 4 disc platters normally has 8 surfaces and ...... read/write heads** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 4  
   (d) 8

### Off-topic / Misplaced Questions (1)

#### Previous Year Questions (1)

1. **Which of the following is used for manufacturing chips?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Control bus  
   B) Control unit  
   C) Parity unit  
   D) Semiconductor

## Control Unit & Microprogramming (18)

### Practice Questions (18)

1. **Programming that actually controls the path of the data within the computer is called** *[nipu bhai mcq 256]*  
   (a) micro programming  
   (b) system programming  
   (c) assemble language  
   (d) machine language programming

2. **The control signal indicates** *[nipu bhai mcq 256]*  
   (a) whether a data is read into or written out to memory  
   (b) whether CPU is accessing memory of input/output device  
   (c) whether input/output device or memory is ready to transfer data  
   (d) All of the above

3. **The ____ unit is often known as the computer system's nerve center.** *[nipu bhai mcq 256]*  
   (a) Input unit  
   (b) Output unit  
   (c) Arithmetic and logic unit  
   (d) Control unit

4. **Halt operation comes under——** *[nipu bhai mcq 257]*  
   (a) Data transfer  
   (b) Control transfer  
   (c) Conversion  
   (d) I/O transfer

5. **Horizontal microinstruction have which of the following attributes?** *[nipu bhai mcq 257]*  
   1. Short formats
   2. Limited ability to express parallel micro operations.
   3. Considerable encoding of the control information.

   Consider the following figure:

   ![The control inputs go to a PLA that produces the control signals, and a register feeds part of the output back to the PLA](images/control-unit-pla-control-signals-figure.jpg)

   (a) 1 and 2  
   (b) 2 and 3  
   (c) 1, 2 and 3  
   (d) None of these

6. **The above circuit represents** *[nipu bhai mcq 258]*  
   1. Hard-wired control unit
   2. Micro programmed control unit

   (a) Only 1  
   (b) Only 1  
   (c) Both 1 and 2  
   (d) Either 1 or 2

7. **A micro programmed control unit** *[nipu bhai mcq 258]*  
   (a) Is faster than a hard-wired control unit.  
   (b) Facilitates easy implementation of new instructions.  
   (c) is useful when very small programs are to be run.  
   (d) Usually refers to the control unit of a microprocessor.

8. **The microinstructions stored in the control memory of a processor have a width of 26 bits. Each microinstruction is divided into three fields: a micro-operation field of 13 bits, a next address field (X), and a MUX select field (Y). There are 8 status bits in the inputs of the MUX. How many bits are there in the X and Y fields, and what is the size of the control memory in number of words?** *[nipu bhai mcq 258]*  
   (a) 10, 3, 1024  
   (b) 8, 5, 256  
   (c) 5, 8, 2048  
   (d) 10, 3, 512

9. **Horizontal microprogramming** *[nipu bhai mcq 258]*  
   (a) Does not require use of signal decodes.  
   (b) Results in larger sized micro-instructions than vertical micro-programming.  
   (c) Uses one bit for each control signal.  
   (d) All of these

10. **Which of the following units is used to superwise each instruction in the CPU?** *[nipu bhai mcq 258]*  
   (a) Control logic unit  
   (b) Accumulator  
   (c) ALU  
   (d) Control register

11. **Which of the following units is responsible for coordinating various operations using timing signals?** *[nipu bhai mcq 258]*  
   (a) ALU  
   (b) control unit  
   (c) Memory unit  
   (d) 1/O unit

12. **A—— is required to translate such microprogram into executable programs that can be stored in the control memory in micro- programming.** *[nipu bhai mcq 261]*  
   (a) Micro assembler  
   (b) Micro compiler  
   (c) Microprogrammed CPU  
   (d) Microprogrammed counter

13. **The program controllers for digital computers work** *[nipu bhai mcq 225]*  
   (a) Synchronously  
   (b) Asynchronously  
   (c) At random  
   (d) Progressively

14. **The control unit is responsible for:** *[nipu bhai mcq 268]*  
   (a) Performing arithmetic  
   (b) Storing data  
   (c) Directing data flow and execution  
   (d) Holding instructions

15. **Which organization of control unit uses hardwired control signals?** *[nipu bhai mcq 269]*  
   (a) Hardwired control unit  
   (b) Microprogrammed control unit  
   (c) Both  
   (d) None

16. **Microprogramming is stored in:** *[nipu bhai mcq 269]*  
   (a) RAM  
   (b) ROM  
   (c) Registers  
   (d) Cache

17. **Which is not a type of micro-operation?** *[nipu bhai mcq 270]*  
   (a) Arithmetic  
   (b) Control  
   (c) Logical  
   (d) Data transfer

18. **What is the main function of the Control Unit in a computer?** *[nipu bhai mcq 271]*  
   (a) To execute instructions  
   (b) To transfer data between input and output devices  
   (c) To perform arithmetic operations  
   (d) To store data

## RAID & Storage Architecture (12)

### Previous Year Questions (10)

1. **Which RAID level provides fault tolerance through disk mirroring without parity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAID 0  
   B) RAID 1  
   C) RAID 5  
   D) RAID 10

2. **A server has four 2 TB disks configured in RAID 10. What is the approximate usable capacity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 8 TB  
   B) 4 TB  
   C) 6 TB  
   D) 2 TB

3. **Which of the following in the RAID configuration for achieving the highest-speed disk access at the cost I reliability?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 364]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID S  
   (d) RAID 6

4. **Which of the following RAID levels allows data recovery if one disk fails?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

5. **Which of the following correctly describes RAID 5?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq 374]*  
   (a) Bit-level striping with a dedicated parity disk  
   (b) Block-level striping with a dedicated parity disk  
   (c) Block-level striping with distributed parity disks  
   (d) Byte-level striping with a dedicated parity disk

6. **Which RAID level creates a mirror of all disks for storing data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) RAID Level 0  
   b) RAID Level 1  
   c) RAID Level 2  
   d) RAID Level 3

7. **The fastest read/write time and most efficient data storage of any disk array type is:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) RAID-0  
   b) RAID-1  
   c) RAID-2  
   d) RAID-3

8. **How does RAID provide data protection?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Using either data mirroring or parity  
   b) Using either data mirroring or striping  
   c) Using high quality disk drives  
   d) Using dedicated data protection hardware

9. **Why RAID is used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Improve performance  
   b) Reduce Cost  
   c) Both a & b  
   d) None

10. **What is the name of below RAID?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) RAID 0+1  
   b) RAID 1+0  
   c) RAID 01  
   d) RAID 10

### Practice Questions (2)

1. **Which RAID level provides fault tolerance and striping without parity?** *[nipu bhai mcq 374]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

2. **Which of the following is the RAID configuration for achieving the highest-speed disk access at the cost of reliability?** *[nipu bhai mcq clouditorg exam]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6
