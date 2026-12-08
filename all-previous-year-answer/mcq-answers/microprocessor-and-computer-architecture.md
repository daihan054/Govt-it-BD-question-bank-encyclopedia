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

   answer: B — Hyper-Threading  
   explanation: Intel Hyper-Threading allows one physical core to handle more than one software thread at a time.

2. **Which of the following devices is NOT a computer peripheral?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

   answer: c — CPU  
   explanation: The CPU is the processing unit of the computer, not a peripheral device.

3. **Which component is often referred to as the "brain" of the computer?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Hard Drive  
   (b) Central Processing Unit (CPU)  
   (c) RAM  
   (d) Power Supply Unit

   answer: b — Central Processing Unit (CPU)  
   explanation: The CPU performs the calculations, logical operations and control tasks, so it is called the brain of the computer.

4. **Context switching occurs in:** *[Officer (IT) 2026 nipu bhai mcq 265]*  
   (a) Compiler  
   (b) Memory  
   (c) CPU  
   (d) I/O device

   answer: c — CPU  
   explanation: Context switching happens in the CPU when it saves and restores process states to switch between processes.

5. **Which of the following is temporary storage used to hold data that is used for arithmetic and logical operations and storing its results?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) ALU  
   (b) PC (Program counter)  
   (c) Accumulator  
   (d) IR (Instruction Register)

   answer: c — Accumulator  
   explanation: The accumulator holds one operand for the ALU and receives the result of the arithmetic or logic operation.

6. **______ are used to quickly accept, store and transfer data and instructions that are being used immediately by the CPU.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Graphics  
   (খ) RAMs  
   (গ) Caches  
   (ঘ) Registers

   answer: ঘ — Registers  
   explanation: Registers are the fastest storage, sitting inside the CPU to hold the data and instructions in immediate use.

7. **Which feature is not applicable for memory mapped I/O?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Device registers can be accessed with any instructions  
   b) System memory address space is used up for ports  
   c) New instructions are required to access the device registers  
   d) Arithmetic and logical operation can be performed directly on data

   answer: c — New instructions are required to access the device registers  
   explanation: Memory-mapped I/O uses ordinary load and store instructions; needing special IN/OUT instructions is the mark of isolated (port-mapped) I/O.

8. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Memory address registers  
   b) Instruction register  
   c) Memory data stores  
   d) Program counter

   answer: b — Instruction register  
   explanation: During fetch the word at the address in the PC is brought in and placed in the instruction register for decoding.

9. **Which one is not the flag of the 8086 Microprocessor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Carry Flag  
   b) Parity Flag  
   c) Zero Flag  
   d) State Plag

   answer: d — State Plag  
   explanation: The 8086 has carry, parity, auxiliary carry, zero, sign, trap, interrupt, direction and overflow flags — there is no "state flag".

10. **In a memory-mapped I/O system, which one is not present?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. LDA  
   B. IN  
   C. ADD  
   D. OUT

   answer: B — IN  
   explanation: Memory-mapped I/O uses ordinary memory instructions, so the dedicated IN and OUT port instructions are not used (option D is equally absent).

11. **Suppose, the operating clock frequency of a typical CPU is 700 MHz and the number of clocks required for execution of three different instruction types are 4, 8, and 10. If the corresponding appearance rate of the instructions are 30%, 60% and 10%, respectively, how many MIPS does this CPU perform?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*  
   a) 10  
   b) 50  
   c) 70  
   d) 100

   answer: d — 100  
   explanation: Average CPI = 0.3×4 + 0.6×8 + 0.1×10 = 7, so MIPS = 700×10⁶ ÷ 7 ÷ 10⁶ = 100.

12. **Which is not pipeline hazard?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Resource hazard  
   b) Control hazard  
   c) Address hazard  
   d) Data hazard

   answer: c — Address hazard  
   explanation: The three pipeline hazards are structural (resource), data and control; there is no address hazard.

13. **The processor reads an instruction from memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Interpret instruction  
   b) Fetch instruction  
   c) Read instruction  
   d) Fetch data

   answer: b — Fetch instruction  
   explanation: Fetch is the first step of the instruction cycle, bringing the instruction from memory into the CPU.

14. **Microprocessor reference that are available in the cache are called ________:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Cache hits  
   b) Cache line  
   c) Cache memory  
   d) All of these

   answer: a — Cache hits  
   explanation: A cache hit is a reference that is found in the cache; a miss forces a slower fetch from main memory.

15. **Sequence Control Register আর কি নামে পরিচিত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Program Counter  
   B) Instruction Counter  
   C) Sequence Register  
   D) Controlling Register

   answer: A — Program Counter  
   explanation: The program counter holds the address of the next instruction, so it is also called the sequence control register or instruction pointer.

16. **Microprocessor এর কোন অংশে ALU থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   A) Fetch unit  
   B) Control Unit  
   C) Processing Unit  
   D) Flags Unit

   answer: C — Processing Unit  
   explanation: The ALU sits in the execution or processing unit, where the actual arithmetic and logic work is done.

17. **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Multiplication  
   B) Bitwise OR  
   C) Addition  
   D) Division

   answer: B — Bitwise OR  
   explanation: A bitwise OR needs no carry propagation, so it completes in a single cycle faster than addition, multiplication or division.

18. **A hardware device that is capable of executing a sequence of instructions is known as:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) CPU  
   B) ALU  
   C) CU  
   D) Processor

   answer: D — Processor  
   explanation: A processor is any hardware unit that executes a stored sequence of instructions; the CPU is the main processor of a computer.

19. **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 14  
   D) 16

   answer: D — 16  
   explanation: The 8086 is a 16-bit processor with 16-bit general purpose registers.

20. **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) লেবেল  
   B) সোর্স  
   C) Opcode  
   D) ডেস্টিনেশন

   answer: C — Opcode  
   explanation: MOV names the operation, so it is the opcode; AX is the destination operand and BX the source, with START as the label.

21. **Register circuit is not use in-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Digital clocks  
   B) Components  
   C) RAM  
   D) Amplifier

   answer: D — Amplifier  
   explanation: An amplifier is an analog circuit; registers are digital storage used in clocks, counters and RAM.

22. **CPU fetches the instruction from memory according to value of-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) Program counter  
   B) status register  
   C) instruction register  
   D) program status word

   answer: A — Program counter  
   explanation: The program counter holds the address of the next instruction, and the CPU fetches from that address.

23. **ALU stores the computed result immediately in** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*  
   A) Memory Address registers  
   B) PC  
   C) General registers  
   D) Accumulator

   answer: D — Accumulator  
   explanation: The ALU writes its result straight back into the accumulator register.

24. **The word length of a computer is measured in-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) Bytes  
   B) Millimeters  
   C) Metes  
   D) Bits

   answer: D — Bits  
   explanation: Word length is how many bits the CPU handles at once — 32-bit or 64-bit, for example.

25. **Central Processing Unit is combination of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Control Storage  
   B) Control and output unit  
   C) Arithmetic Logic and Input Unit  
   D) Arithmetic logic and control unit

   answer: D — Arithmetic logic and control unit  
   explanation: The CPU consists of the ALU, the control unit and its registers.

26. **The control unit of a microprocessor-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*  
   A) Stores data in the memory  
   B) accepts input data from keyboard  
   C) Performs arithmetic/logic function  
   D) None of the above

   answer: D — None of the above  
   explanation: The control unit fetches, decodes and directs — it does not store data, take keyboard input or do the arithmetic, which is the ALU's job.

27. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS nipu bhai mcq 264]*  
   (a) Accumulator  
   (b) Flags  
   (c) Stack Pointer (SP)  
   (d) Program Counter (PC)

   answer: d — Program Counter (PC)  
   explanation: The Program Counter holds the memory address of the next instruction to be executed.

#### Practice Questions (42)

1. **The register which keeps track of the execution of a program and which contains the memory address of the instruction which is to be executed next is known as —** *[nipu bhai mcq 252]*  
   (a) Index-Register  
   (b) Memory address register  
   (c) Program counter  
   (d) Instruction registers

   answer: c — Program counter  
   explanation: The Program Counter keeps track of program execution and holds the memory address of the next instruction to be executed.

2. **The register which contains the data to be written into or read out of the addressed location is known as** *[nipu bhai mcq 253]*  
   (a) Memory address register  
   (b) Memory data register  
   (c) Program computer  
   (d) Index register

   answer: b — Memory data register  
   explanation: The Memory Data Register holds the data that is written into or read out of the addressed memory location.

3. **—— is a piece of hardware that executes a set of machine-language instructions.** *[nipu bhai mcq 257]*  
   (a) Controller  
   (b) Bus  
   (c) Processor  
   (d) Motherboard

   answer: c — Processor  
   explanation: A processor is the hardware that executes a set of machine-language instructions.

4. **An instruction cycle refers to** *[nipu bhai mcq 260]*  
   (a) Fetching an instruction  
   (b) Clock speed  
   (c) Fetching, decoding and executing an instruction  
   (d) Executing an instruction

   answer: c — Fetching, decoding and executing an instruction  
   explanation: An instruction cycle is the fetch, decode and execute process of an instruction.

5. **Which of following registers processor used for fetch and execute operations?** *[nipu bhai mcq 261]*  
   1. Program counter
   2. Instruction register
   3. Address register

   (a) 1 and 3  
   (b) 1 and 2  
   (c) 2 and 3  
   (d) 1, 2 and 3

   answer: d — 1, 2 and 3  
   explanation: The program counter, instruction register and address register are all used during fetch and execute operations.

6. **The register which holds the address of the location to or from which data are to be transferred is known as** *[nipu bhai mcq 261]*  
   (a) Index register  
   (b) Instruction register  
   (c) Memory address register  
   (d) Memory data register

   answer: c — Memory address register  
   explanation: The Memory Address Register holds the address of the location to or from which data is transferred.

7. **The sequence of events that happen during a typical fetch operation is** *[nipu bhai mcq 262]*  
   (a) PC → MAR→ Memory → MDR → IR  
   (b) PC → Memory → MDR → IR  
   (c) PC → Memory → IR  
   (d) PC → MAR → Memory → IR

   answer: a — PC → MAR→ Memory → MDR → IR  
   explanation: Fetch works by sending PC to MAR, reading memory into MDR and then moving MDR to IR.

8. **Which of the following serves as a bridge between hardware and software?** *[nipu bhai mcq 236]*  
   (a) Computer organization  
   (b) Computer architecture  
   (c) Computer Network  
   (d) None

   answer: b — Computer architecture
   explanation: Computer architecture (the instruction set and programmer's view) is the interface that links hardware and software.

9. **In a Von Neumann architecture, where are the data and instructions stored?** *[nipu bhai mcq 237]*  
   (a) CPU  
   (b) Cache  
   (c) Main memory  
   (d) Registers

   answer: c — Main memory
   explanation: In a von Neumann architecture, data and instructions are kept in the same main memory.

10. **Which of the following is the correct order of the CPU components that process data?** *[nipu bhai mcq 243]*  
   (a) CU → ALU → Register  
   (b) ALU → CU → Register  
   (c) Register → CU → ALU  
   (d) Register → ALU → CU

   answer: d — Register → ALU → CU
   explanation: In this book's order, data is taken from registers, the ALU processes it, and the CU controls the whole process.

11. **Which register in a CPU holds the result of an arithmetic or logical operation?** *[nipu bhai mcq 246]*  
   (a) Memory Address Register (MAR)  
   (b) Accumulator (AC)  
   (c) Program Counter (PC)  
   (d) Instruction Register (IR)

   answer: b — Accumulator (AC)
   explanation: The accumulator (AC) holds the result of arithmetic and logic operations.

12. **What is Microprocessor?** *[nipu bhai mcq 274]*  
   (a) A multipurpose PLD that accepts binary data as input  
   (b) A multipurpose PLD that accepts an integer as input  
   (c) A multipurpose PLD that accepts whole numbers as input  
   (d) A multipurpose PLD that accepts prime numbers as input

   answer: a — A multipurpose PLD that accepts binary data as input
   explanation: A microprocessor is a multipurpose, programmable logic device that takes binary data as input, processes it by instructions and gives binary output.

13. **What is the role of a microprocessor in a computer system?** *[nipu bhai mcq 274]*  
   (a) To manage input/output  
   (b) To store data  
   (c) To process instructions  
   (d) To provide power to the system

   answer: c — To process instructions
   explanation: The microprocessor (CPU) fetches, decodes and executes instructions, so its main job is processing instructions.

14. **The instruction that is used when either of the logical processors is idle is** *[nipu bhai mcq 276]*  
   (a) HOLD  
   (b) HLDA  
   (c) HALT  
   (d) NONE

   answer: c — HALT
   explanation: In hyper-threading, an idle logical processor runs the HALT instruction so that its resources go to the other logical processor.

15. **The additional functionality that can be placed on the same chip of RISC is ___** *[nipu bhai mcq 276]*  
   (a) Memory management units  
   (b) Floating point units  
   (c) Memory management and floating point arithmetic units  
   (d) RAM, ROM

   answer: c — Memory management and floating point arithmetic units
   explanation: With a RISC design's simple control unit, chip space is left over for an MMU and an FPU on the same chip.

16. **The instruction cycle of a microprocessor consists of:** *[nipu bhai mcq 277]*  
   (a) Fetch and Decode  
   (b) Fetch, Decode, Execute  
   (c) Fetch, Decode, Execute, Store  
   (d) Only Execute

   answer: b — Fetch, Decode, Execute
   explanation: The basic instruction cycle is Fetch → Decode → Execute.

17. **In a tightly coupled system, when a processor is using the bus then the local bus of other processors is in ______** *[nipu bhai mcq 278]*  
   (a) hold state  
   (b) high impedance state  
   (c) halt state  
   (d) low impedance state

   answer: b — high impedance state
   explanation: When one processor is using the common bus, the local bus of the others is put in the high-impedance (tri-state) state.

18. **Communication between processors using a common system bus and common memory takes place in ______** *[nipu bhai mcq 278]*  
   (a) loosely coupled system  
   (b) tightly coupled system  
   (c) tightly and loosely coupled system  
   (d) none of the mentioned

   answer: b — tightly coupled system
   explanation: In a tightly coupled multiprocessor, processors share a common system bus and memory and communicate through it.

19. **If the segment descriptor bit, S=0, then the descriptor is** *[nipu bhai mcq 278]*  
   (a) data segment descriptor  
   (b) code segment descriptor  
   (c) system descriptor  
   (d) all of the mentioned

   answer: c — system descriptor
   explanation: In an x86 segment descriptor, S = 0 marks a system descriptor and S = 1 a code or data descriptor.

20. **Each logical processor maintains a set of architecture state which consists of ______** *[nipu bhai mcq 278]*  
   (a) general purpose registers  
   (b) machine state register  
   (c) advanced programmed interrupt controller  
   (d) all of the mentioned

   answer: d — all of the mentioned
   explanation: Each logical processor has its own architecture state: general-purpose registers, control/machine-state registers and an APIC.

21. **What is computer architecture?** *[nipu bhai mcq 267]*  
   (a) set of categories and methods that specify the functioning, organisation, and implementation of computer systems  
   (b) set of principles and methods that specify the functioning, organisation, and implementation of computer systems  
   (c) set of functions and methods that specify the functioning, organisation, and implementation of computer systems  
   (d) None of the mentioned

   answer: b — set of principles and methods that specify the functioning, organisation, and implementation of computer systems  
   explanation: A set of principles and methods that specify the functioning, organization, and implementation of computer systems is known as computer architecture. A system's architecture refers to its structure in terms of the system's individually specified components and their interrelationships.

22. **The basic functional units of a computer are:** *[nipu bhai mcq 267]*  
   (a) Input, Output, CPU, Memory  
   (b) ALU, CU, Registers only  
   (c) Hardware and Software  
   (d) None of these

   answer: a — Input, Output, CPU, Memory  
   explanation: A computer consists of four main functional units: Input, Output, Central Processing Unit (CPU), and Memory. The basic functional units of a computer are: 1. Input Unit – accepts data and instructions (keyboard, mouse, etc.) 2. Output Unit – displays results (monitor, printer, etc.) 3. CPU (Central Processing Unit) – controls and processes data; ALU (Arithmetic Logic Unit) – performs calculations and logic; CU (Control Unit) – controls execution of instructions; Registers – small, high-speed storage in CPU. 4. Memory Unit – stores data and instructions (RAM, Cache, etc.)

23. **The part of CPU which performs arithmetic and logical operations is:** *[nipu bhai mcq 267]*  
   (a) Control Unit  
   (b) ALU  
   (c) Memory Unit  
   (d) Register

   answer: b — ALU  
   explanation: ALU (Arithmetic Logic Unit) is the part of the CPU that performs: Arithmetic operations → addition, subtraction, multiplication, division. Logical operations → AND, OR, NOT, comparisons (<, >, =) etc. Control Unit (CU) directs the flow of instructions. Memory Unit stores data and instructions. Registers are small, fast storage locations inside the CPU. Therefore, the ALU is responsible for arithmetic and logical operations.

24. **Which register holds the address of the next instruction to be executed?** *[nipu bhai mcq 267]*  
   (a) MAR  
   (b) MDR  
   (c) PC  
   (d) IR

   answer: c — PC  
   explanation: The Program Counter (PC) stores the address of the next instruction to be executed. ✓ PC (Program Counter): Holds the address of the next instruction to be fetched and executed. ✓ MAR (Memory Address Register): Holds the address of the memory location to be accessed. ✓ MDR (Memory Data Register): Holds the data being transferred to/from memory. ✓ IR (Instruction Register): Holds the current instruction being executed.

25. **Which register holds the instruction currently being executed?** *[nipu bhai mcq 268]*  
   (a) PC  
   (b) IR  
   (c) MAR  
   (d) MDR

   answer: b — IR  
   explanation: The Instruction Register (IR) holds the current instruction being decoded and executed.

26. **The primary function of MAR (Memory Address Register) is:** *[nipu bhai mcq 268]*  
   (a) Store data temporarily  
   (b) Store memory address  
   (c) Store instructions  
   (d) Store results

   answer: b — Store memory address  
   explanation: MAR stores the memory address of data or instructions to be accessed.

27. **A register that stores the result of arithmetic and logic operations is:** *[nipu bhai mcq 268]*  
   (a) Accumulator  
   (b) PC  
   (c) IR  
   (d) MAR

   answer: a — Accumulator  
   explanation: The Accumulator holds intermediate results of arithmetic and logical operations.

28. **An instruction cycle refers to** *[nipu bhai mcq 268]*  
   (a) fetching an instruction.  
   (b) executing an instruction.  
   (c) fetching, decoding and executing an instruction.  
   (d) reading and executing an instruction.

   answer: c — fetching, decoding and executing an instruction.  
   explanation: It involves fetching, decoding and exe cutting the instruction.

29. **In computer organization, MIPS stands for:** *[nipu bhai mcq 269]*  
   (a) Million Instructions Per Second  
   (b) Memory Instructions Per Second  
   (c) Micro Instructions Per Second  
   (d) Machine Instructions Per Second

   answer: a — Million Instructions Per Second  
   explanation: MIPS measures processor speed in terms of million instructions per second.

30. **The CPU register which stores memory data being transferred is:** *[nipu bhai mcq 269]*  
   (a) MAR  
   (b) MDR  
   (c) PC  
   (d) IR

   answer: b — MDR  
   explanation: Memory Data Register (MDR) holds data being read from or written to memory.

31. **The stack in computer organization works on:** *[nipu bhai mcq 270]*  
   (a) FIFO  
   (b) LIFO  
   (c) Random  
   (d) Parallel access

   answer: b — LIFO  
   explanation: Stack is a Last-In-First-Out (LIFO) data structure.

32. **Which memory is located inside the CPU?** *[nipu bhai mcq 270]*  
   (a) RAM  
   (b) Registers  
   (c) ROM  
   (d) Cache only

   answer: b — Registers  
   explanation: Registers are small, high-speed storage elements located inside CPU.

33. **The instruction cycle consists of:** *[nipu bhai mcq 270]*  
   (a) Fetch and Execute  
   (b) Fetch, Decode, Execute  
   (c) Fetch, Execute, Store  
   (d) Decode and Execute

   answer: b — Fetch, Decode, Execute  
   explanation: Instruction cycle includes Fetch, Decode, and Execute phases.

34. **The average CPI (cycles per instruction) depends on:** *[nipu bhai mcq 270]*  
   (a) Instruction mix  
   (b) Number of cycles  
   (c) Clock frequency  
   (d) All of these

   answer: d — All of these  
   explanation: CPI depends on instruction type, cycles taken, and processor frequency.

35. **The instructions which can be run only supervisor mode are?** *[nipu bhai mcq 273]*  
   (a) Non-privileged instructions  
   (b) System instructions  
   (c) Privileged instructions  
   (d) Exception instructions

   answer: c — Privileged instructions  
   explanation: These instructions are those which can are crucial for the system's performance and hence cannot be adulterated by user programs, so is run only in supervisor mode.

36. **A privilege exception is raised ______** *[nipu bhai mcq 274]*  
   (a) When a process tries to change the mode of the system  
   (b) When a process tries to change the priority level of the other processes  
   (c) When a process tries to access the memory allocated to other users  
   (d) All of the mentioned

   answer: d — All of the mentioned
   explanation: Changing the mode, changing other processes' priority or accessing another user's memory are all privileged actions, so a user process doing any of them raises a privilege exception.

37. **How many Single Precision 32 bit Floating point registers are available in the MIPS32 ISA** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 16  
   (c) 64  
   (d) 8

   answer: a — 32
   explanation: MIPS32 has 32 floating-point registers ($f0-$f31).

38. **By what other name is the Sequence Control Register known?** *[nipu bhai mcq clouditorg exam]*  
   (a) Program Counter  
   (b) Instruction Counter  
   (c) Sequence Register  
   (d) Controlling Register

   answer: a — Program Counter
   explanation: The Sequence Control Register is the Program Counter.

39. **The Program Counter (PC) holds:** *[nipu bhai mcq clouditorg exam]*  
   (a) The stack size  
   (b) The current instruction's opcode  
   (c) The address of the next instruction to be executed  
   (d) The result of the last operation

   answer: c — The address of the next instruction to be executed
   explanation: The PC points to the next instruction in memory.

40. **Which register holds the memory address of the next instruction to be fetched and executed?** *[nipu bhai mcq clouditorg exam]*  
   (a) Accumulator  
   (b) Stack pointer  
   (c) Program counter  
   (d) Instruction register

   answer: c — Program counter
   explanation: The program counter (PC) always points to the next instruction. The CPU fetches instructions from memory according to its value.

41. **Zero, Carry and Sign bits, which are set or reset after an ALU operation, are known as:** *[nipu bhai mcq clouditorg exam]*  
   (a) Flags  
   (b) Opcodes  
   (c) Mnemonics  
   (d) Address lines

   answer: a — Flags
   explanation: Flags (status bits) are single-bit indicators that show the result of arithmetic or logic operations.

42. **Which unit of the CPU tells the memory, ALU and I/O devices how to respond to a program's instructions?** *[nipu bhai mcq clouditorg exam]*  
   (a) Arithmetic Logic Unit  
   (b) Input unit  
   (c) Control unit  
   (d) Output unit

   answer: c — Control unit
   explanation: The control unit coordinates the operation of the processor and directs memory, the ALU and I/O devices.

### Processor Generations & RISC vs CISC (29)

#### Previous Year Questions (6)

1. **Which of the following is a computer architecture in which a processor executes the same instruction on multiple data?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266]*  
   (a) MIMD  
   (b) MISD  
   (c) SIMD  
   (d) SISD

   answer: c — SIMD  
   explanation: SIMD applies a single instruction to multiple data items at the same time.

2. **Which one is the 7$^{th}$ Generation intel processor?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)]*  
   A) Intel core i7-9850HL  
   B) Intel core i5-7200U  
   C) Intel core i5-9400H  
   D) Intel core i9-10900K

   answer: B — Intel core i5-7200U  
   explanation: The first digit after the dash gives the generation, so 7200U is 7th generation (Kaby Lake).

3. **Ice Lake CPU is intel’s code name for the processor of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 11^{\text{th}} generation  
   b) 8^{\text{th}} generation  
   c) 9^{\text{th}} generation  
   d) 10^{\text{th}} generation

   answer: d — 10th generation  
   explanation: Ice Lake is Intel's 10th generation Core microarchitecture, built on the 10 nm process.

4. **In core i7-8650U processor, here U means:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Ultra low power  
   b) Ultra high power  
   c) Upgrade version  
   d) Upgrade processor

   answer: a — Ultra low power  
   explanation: The U suffix marks a mobile chip tuned for ultra-low power and long battery life.

5. **Compared to CISC and RISC, processors (at the same clock) are -----** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*  
   A) Faster  
   B) slower  
   C) similar  
   D) undefined

   answer: A — Faster  
   explanation: RISC uses simple fixed-length instructions that mostly complete in one cycle, so at the same clock it outruns CISC.

6. **At the same clock speed compared to CISC, RISC processor works ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*  
   a. faster  
   b. Slower  
   c. at same speed  
   d. none

   answer: a — faster  
   explanation: RISC instructions are simple and mostly single-cycle, and its pipeline is easier to keep full, so it is faster at equal clock speed.

#### Practice Questions (23)

1. **Which of the following statements is false about CISC architectures?** *[nipu bhai mcq 261]*  
   (a) CISC machine instructions may include complex addressing modes, which require many clock cycles to carry out.  
   (b) CISC control units are typically micro- programmed, allowing the instruction set to be more flexible.  
   (c) In the CISC instruction set, all arithmetic/logic instructions must be register based.  
   (d) CISC architectures may perform better in network centric applications than RISC.

   answer: c — In the CISC instruction set, all arithmetic/logic instructions must be register based.  
   explanation: Requiring all arithmetic and logic instructions to be register based is a RISC property, not a CISC one, so statement (c) is false.

2. **Which was the first commercial microprocessor?** *[nipu bhai mcq 274]*  
   (a) Intel 8086  
   (b) Intel 4004  
   (c) Intel 8088  
   (d) Motorola 68000

   answer: b — Intel 4004
   explanation: The Intel 4004 (1971, 4-bit) was the first commercial microprocessor.

3. **Which of the following microprocessors is a 32-bit processor?** *[nipu bhai mcq 278]*  
   (a) 8085  
   (b) 8086  
   (c) 80286  
   (d) 80386

   answer: d — 80386
   explanation: The 80386 is Intel's first 32-bit processor; the 8085 is 8-bit and the 8086 and 80286 are 16-bit.

4. **Which of the following is a type of microprocessor?** *[nipu bhai mcq 279]*  
   (a) CISC  
   (b) RISC  
   (c) EPIC  
   (d) All of the mentioned

   answer: d — All of the mentioned
   explanation: CISC, RISC and EPIC (e.g. Itanium) are all microprocessor architecture types.

5. **Which type of architecture is used in most modern computers?** *[nipu bhai mcq 268]*  
   (a) Harvard  
   (b) Von Neumann  
   (c) RISC  
   (d) CISC

   answer: b — Von Neumann  
   explanation: Most computers use Von Neumann architecture with a single memory for instructions and data. Below are the types of Computer Architecture: i) Von-Neumann Architecture ii) Harvard Architecture iii) Instruction Set Architecture iv) Microarchitecture v) System Design. Von-Neumann Architecture used in the computers nowadays.

6. **Which of the following is the subcategories of computer architecture?** *[nipu bhai mcq 268]*  
   (a) Microarchitecture  
   (b) Instruction set architecture  
   (c) Systems design  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: The three main subcategories of computer architecture are: i) Microarchitecture ii) Instruction set architecture iii) Systems design

7. **In CISC architecture most of the complex instructions are stored in ______** *[nipu bhai mcq 268]*  
   (a) CMOS  
   (b) Register  
   (c) Transistors  
   (d) Diodes

   answer: a — CMOS  
   explanation: In CISC (Complex Instruction Set Computer) architecture, the complex instructions are part of the microprogram that defines how each instruction is executed. These microprograms are typically stored in CMOS (Complementary Metal-Oxide-Semiconductor) memory or ROM within the control unit of the processor. • CMOS is used to store configuration and control data, including microcode for complex instructions. • Registers are used for temporary data storage during execution, not for storing instruction definitions. • Transistors and diodes are physical components used to build logic gates and circuits, not for storing instructions directly.

8. **Flynn's classification with a single instruction and single data stream is:** *[nipu bhai mcq 269]*  
   (a) SISD  
   (b) SIMD  
   (c) MISD  
   (d) MIMD

   answer: a — SISD  
   explanation: SISD stands for Single Instruction, Single Data stream systems.

9. **Which of the following is an example of SIMD?** *[nipu bhai mcq 269]*  
   (a) Multiprocessor  
   (b) Vector processor  
   (c) Multicore CPU  
   (d) Distributed system

   answer: b — Vector processor  
   explanation: Vector processors operate on multiple data elements simultaneously (SIMD).

10. **RISC architecture emphasizes:** *[nipu bhai mcq 269]*  
   (a) Complex instructions  
   (b) Simple instructions  
   (c) Fewer registers  
   (d) Low clock rate

   answer: b — Simple instructions  
   explanation: RISC uses simple instructions executed in one cycle for efficiency.

11. **CISC architecture emphasizes:** *[nipu bhai mcq 269]*  
   (a) Simple instruction set  
   (b) Complex instruction set  
   (c) Reduced memory usage  
   (d) Low-level hardware

   answer: b — Complex instruction set  
   explanation: CISC processors use complex instructions that may take multiple cycles.

12. **Which technique allows multiple processors to execute tasks simultaneously?** *[nipu bhai mcq 269]*  
   (a) Multiprocessing  
   (b) Multithreading  
   (c) Pipelining  
   (d) Virtualization

   answer: a — Multiprocessing  
   explanation: Multiprocessing uses more than one processor to execute multiple tasks in parallel.

13. **Which architecture uses separate memory for instructions and data?** *[nipu bhai mcq 269]*  
   (a) Von Neumann  
   (b) Harvard  
   (c) CISC  
   (d) RISC

   answer: b — Harvard  
   explanation: Harvard architecture uses separate memory units for instructions and data.

14. **In Flynn's classification, MIMD stands for:** *[nipu bhai mcq 270]*  
   (a) Multiple Instruction, Multiple Data  
   (b) Many Instructions, Many Data  
   (c) Micro Instruction, Micro Data  
   (d) Multiple Integer, Multiple Decimal

   answer: a — Multiple Instruction, Multiple Data  
   explanation: MIMD refers to systems where multiple processors execute different instructions on different data streams simultaneously.

15. **Which of the following is a key difference between RISC and CISC architectures?** *[nipu bhai mcq 271]*  
   (a) RISC instructions are simpler  
   (b) RISC uses fewer instructions  
   (c) CISC uses more instructions  
   (d) All of the above

   answer: d — All of the above  
   explanation: RISC (Reduced Instruction Set Computer): ✓ Uses simple instructions that can be executed in a single clock cycle. ✓ Has a smaller instruction set. ✓ Focuses on high speed with pipelining. CISC (Complex Instruction Set Computer): ✓ Has a large and complex instruction set. ✓ Many instructions can perform multi-step operations. ✓ Execution may take multiple clock cycles.

16. **The set of loosely connected computers are called as ______** *[nipu bhai mcq 272]*  
   (a) LAN  
   (b) WAN  
   (c) Workstation  
   (d) Cluster

   answer: d — Cluster  
   explanation: In a computer cluster all the participating computers work together on a particular task.

17. **Each computer in a cluster is connected using ______** *[nipu bhai mcq 272]*  
   (a) UTP  
   (b) Rj-45  
   (c) STP  
   (d) Coaxial cable

   answer: b — Rj-45  
   explanation: The computers are connected to each other using a LAN connector cable.

18. **In the client server model of the cluster ______ approach is used.** *[nipu bhai mcq 272]*  
   (a) Load configuration  
   (b) FIFO  
   (c) Bankers algorithm  
   (d) Round robin

   answer: d — Round robin  
   explanation: By using this approach the performance of the cluster can be enhanced.

19. **Both the CISC and RISC architectures have been developed to reduce the ______** *[nipu bhai mcq 272]*  
   (a) Cost  
   (b) Time delay  
   (c) Semantic gap  
   (d) All of the mentioned

   answer: c — Semantic gap  
   explanation: The semantic gap is the gap between the high level language and the low level language.

20. **In CISC architecture most of the complex instructions are stored in ______** *[nipu bhai mcq 273]*  
   (a) Register  
   (b) Diodes  
   (c) CMOS  
   (d) Transistors

   answer: d — Transistors  
   explanation: In CISC architecture more emphasis is given on the instruction set and the instructions take over a cycle to complete.

21. **Which one is the 14th Generation intel processor?** *[nipu bhai mcq clouditorg exam]*  
   (a) Intel core i7-9850HL  
   (b) Intel core i5-9400H  
   (c) Intel core i9-1400k  
   (d) All of the above

   answer: c — Intel core i9-1400k
   explanation: Only the i9-14900K style number belongs to the 14th generation (9xxx parts are 9th gen).

22. **Which of the following is a type of computer architecture?** *[nipu bhai mcq clouditorg exam]*  
   (a) Microarchitecture  
   (b) Harvard Architecture  
   (c) Von-Neumann Architecture  
   (d) All of the mentioned

   answer: d — All of the mentioned
   explanation: All three are architecture terms/types.

23. **Intel 4004, the first microprocessor (introduced in 1971), was a:** *[nipu bhai mcq clouditorg exam]*  
   (a) 4-bit processor  
   (b) 8-bit processor  
   (c) 16-bit processor  
   (d) 32-bit processor

   answer: a — 4-bit processor
   explanation: The first-generation Intel 4004 was a 4-bit processor on a single chip that could do simple arithmetic and logic operations.

### Bus Architecture & Interfaces (22)

#### Previous Year Questions (9)

1. **Which bus is primarily used to connect high-speed expansion devices such as GPUs?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SATA  
   B) USB  
   C) PCIe  
   D) IDE

   answer: C — PCIe  
   explanation: PCI Express is the high-speed serial expansion interface used by GPUs and many other expansion devices.

2. **The address bus flow in——** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Unidirectional  
   b) Bidirectional  
   c) Multidirectional  
   d) Circular

   answer: a — Unidirectional  
   explanation: Addresses only travel from the CPU out to memory and I/O, so the address bus carries traffic one way.

3. **Communication path between a computer microprocessor and main memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) System bus  
   b) ISA bus  
   c) PCI bus  
   d) Local bus

   answer: a — System bus  
   explanation: The system bus — address, data and control lines together — links the processor to main memory.

4. **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) 8-bit  
   B) 16-bit  
   C) 20-bit  
   D) 32-bit

   answer: C — 20-bit  
   explanation: The 8086 has a 20-bit address bus, giving 2²⁰ = 1 MB of addressable memory.

5. **What is the Address bit for an 8-bit Microprocessor?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 16  
   D) None

   answer: C — 16  
   explanation: 8-bit microprocessors such as the 8085 carry a 16-bit address bus, addressing 64 KB.

6. **Physical connection between Microprocessor Memory and other parts is called-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) Address bus  
   B) Data Bus  
   C) path  
   D) Hub

   answer: B — Data Bus  
   explanation: The bus is the physical set of lines joining processor, memory and peripherals, and the data bus carries the actual information between them. 

7. **A single communication system that transfers and connects the data between major components inside a computer is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*  
   A) Address Bus  
   B) Data Bus  
   C) System Bus  
   D) Control Bus

   answer: C — System Bus  
   explanation: The system bus bundles the address, data and control lines that connect all the major components.

8. **USB stands for-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) Universal Serial Bus  
   B) Universal Series Bus  
   C) Universal Serial Bits  
   D) Universal Series Bits

   answer: A — Universal Serial Bus  
   explanation: USB is the Universal Serial Bus standard for connecting peripherals.

9. **Which bus used to connect the monitor to the CPU?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
   A) PCI bus  
   B) STE bus  
   C) Memory bus  
   D) SCSI bus

   answer: A — PCI bus  
   explanation: The graphics card that drives the monitor plugs into the PCI (or PCIe) expansion bus.

#### Practice Questions (13)

1. **The system bus is made up of** *[nipu bhai mcq 256]*  
   (a) Data bus  
   (b) Data bus and address bus  
   (c) Data bus and control bus  
   (d) Data bus, control bus and address bus

   answer: d — Data bus, control bus and address bus  
   explanation: The system bus combines the data bus, address bus and control bus.

2. **To prevent signals from colliding on the bus, —— prioritize access to memory by channels and processors.** *[nipu bhai mcq 257]*  
   (a) A register  
   (b) Interrupts  
   (c) The processor scheduler  
   (d) A controller

   answer: d — A controller  
   explanation: A controller prioritizes access to memory by I/O channels and processors so that signals do not collide on the bus.

3. **—— improve system performance by temporarily storing data during transfers between devices or processes that operate at different speeds.** *[nipu bhai mcq 257]*  
   (a) Caches  
   (b) Controllers  
   (c) Buffers  
   (d) Registers

   answer: c — Buffers  
   explanation: Buffers temporarily store data during transfers between devices that work at different speeds.

4. **A bi-directional bus between a memory and CPU, possibly has three states. While the bus behaves like a open circuit, the output does not carry a signal in other state it carry signal in both direction, Which one of the following is 3rd state?** *[nipu bhai mcq 257]*  
   (a) 0  
   (b) 1  
   (c) High impedance  
   (d) (a) and (c) both

   answer: c — High impedance  
   explanation: The three states of a bidirectional bus are input to RAM, output from RAM and high impedance, so the third state is high impedance.

5. **The read/write line** *[nipu bhai mcq 244]*  
   (a) Belongs to the data bus  
   (b) Belongs to the control bus  
   (c) Belongs to the address bus  
   (d) CPU bus

   answer: b — Belongs to the control bus
   explanation: Read and write signals are control signals, so they belong to the control bus.

6. **How does a microprocessor communicate with memory?** *[nipu bhai mcq 274]*  
   (a) Using interrupts  
   (b) Using buses  
   (c) Using direct connections  
   (d) Using DMA

   answer: b — Using buses
   explanation: The microprocessor talks to memory over the address, data and control buses.

7. **Which bus carries control signals between CPU and other units?** *[nipu bhai mcq 268]*  
   (a) Data bus  
   (b) Address bus  
   (c) Control bus  
   (d) System bus

   answer: c — Control bus  
   explanation: The control bus carries control signals like read, write, and interrupt requests.

8. **The width of the data bus determines:** *[nipu bhai mcq 268]*  
   (a) Size of memory  
   (b) Speed of CPU  
   (c) Number of bits transferred at a time  
   (d) Instruction length

   answer: c — Number of bits transferred at a time  
   explanation: Data bus width defines how many bits of data can be transferred simultaneously.

9. **The bandwidth of a system depends on:** *[nipu bhai mcq 269]*  
   (a) Clock speed  
   (b) Bus width  
   (c) Both a and b  
   (d) None

   answer: c — Both a and b  
   explanation: System bandwidth is determined by both bus width and clock speed.

10. **Which bus is unidirectional?** *[nipu bhai mcq 270]*  
   (a) Data bus  
   (b) Address bus  
   (c) Control bus  
   (d) All of these

   answer: b — Address bus  
   explanation: Address bus carries addresses from CPU to memory and is unidirectional.

11. **ISO stands for ______** *[nipu bhai mcq 273]*  
   (a) International Standards Organisation  
   (b) International Software Organisation  
   (c) Industrial Standards Organisation  
   (d) Industrial Software Organisation

   answer: a — International Standards Organisation  
   explanation: The ISO is yet another architectural standard, used to design systems.

12. **In a data transfer operation involving SCSI BUS, the control is with ______** *[nipu bhai mcq 273]*  
   (a) Initiator  
   (b) Target  
   (c) SCSI controller  
   (d) Target Controller

   answer: d — Target Controller  
   explanation: The initiator involves in the arbitration process and after winning the BUS it'll hand over the control to the target controller.

13. **The SCSI BUS uses ______ arbitration.** *[nipu bhai mcq 273]*  
   (a) Distributed  
   (b) Centralized  
   (c) Daisy chain  
   (d) Hybrid

   answer: a — Distributed  
   explanation: The SCSI uses distributed arbitration to select the device to give the BUS control.

## Memory Hierarchy (95)

### Memory Hierarchy (92)

#### Previous Year Questions (36)

1. **Which memory type is commonly used in servers to detect and correct memory errors?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SRAM  
   B) SDRAM  
   C) ECC RAM  
   D) VRAM

   answer: C — ECC RAM  
   explanation: Error-Correcting Code memory detects and corrects certain memory errors, improving reliability.

2. **Which type of memory is commonly used to store firmware such as the BIOS?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 nipu bhai mcq 243]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

   answer: c — ROM  
   explanation: ROM is non-volatile memory commonly used to store firmware such as the BIOS.

3. **Which storage has fastest access speed?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) HDD  
   (b) SSD  
   (c) Cache  
   (d) DVD

   answer: c — Cache  
   explanation: Cache memory sits closest to the CPU and offers the fastest access among HDD, SSD, cache and DVD.

4. **The memory that is allocated for any object is** *[Officer (IT) 2026 nipu bhai mcq 265]*  
   (a) Cache  
   (b) HDD  
   (c) ROM  
   (d) RAM

   answer: d — RAM  
   explanation: Memory for objects and variables is allocated dynamically in RAM while a program runs.

5. **Which of the following is a type of memory that retains its contents even when the power is turned off?** *[Officer (IT) 2026 nipu bhai mcq 265]*  
   (a) RAM  
   (b) ROM  
   (c) Cache memory  
   (d) Register

   answer: b — ROM  
   explanation: ROM is non-volatile, so it keeps its contents when the power is off.

6. **Which storage device generally provides the fastest data access?** *[Officer (IT) 2026 nipu bhai mcq 243]*  
   (a) DVD  
   (b) HDD  
   (c) SSD  
   (d) USB Flash Drive

   answer: c — SSD

7. **Which of the following is an appropriate CPU operation associated with cache memory?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

   answer: d — When a cache miss occurs, the CPU fetches data from main memory.  
   explanation: On a cache miss the CPU fetches the required data from main memory (RAM).

8. **Which of the following statements about SRAM and DRAM is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266]*  
   (a) SRAM consumes less power than DRAM while idle  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

   answer: c — SRAM does not need refreshing while DRAM does  
   explanation: SRAM stores data in flip-flops and needs no refreshing, while DRAM uses capacitors and must be refreshed.

9. **Which of the following statements about flash memory is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266]*  
   (a) Its content can be erased electrically in blocks.  
   (b) It requires periodic rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache.  
   (d) Its entire content is erased by ultraviolet light.

   answer: a — Its content can be erased electrically in blocks.  
   explanation: Flash memory can be erased electrically in blocks or sectors and does not need ultraviolet light.

10. **Considering computer memory speed, which one is correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)]*  
   (a) RAM>Cache>Register SSD HDD  
   (b) Cache RAM>SSD>HDD>Register  
   (c) RAM>SSD>Cache>HDD>Register  
   (d) Register>Cache>RAM>SSD HDD

   answer: d — Register>Cache>RAM>SSD HDD  
   explanation: Speed falls as you move down the hierarchy — registers are fastest, then cache, main memory, SSD and finally the mechanical hard disk.

11. **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

   answer: d — Fewer page faults occur  
   explanation: More RAM keeps more pages resident, so the system goes to disk less often and the costly page-fault handling drops.

12. **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) translation lookaside buffer  
   (b) instruction opcode  
   (c) instruction register  
   (d) instruction cachenss

   answer: b — instruction opcode  
   explanation: The opcode is a field inside an instruction naming the operation; the TLB, instruction register and instruction cache are all storage.

13. **Which among the following is the fastest memory in a computer that holds information?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) RAM

   answer: a — Register  
   explanation: Registers sit inside the CPU itself and are accessed in a single clock cycle, faster than any cache or memory.

14. **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Reference  
   (খ) Pointer  
   (গ) Double pointer  
   (ঘ) DMA

   answer: ঘ — DMA  
   explanation: Direct Memory Access lets a device move a block straight to or from memory without the CPU handling each word. 

15. **Which of the following causes the average memory access time to increase in a memory system with cache memory?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Reduction of access time to cache memory  
   b) Decrease in hit ratio  
   c) Reduction of miss penalty  
   d) Decrease in miss ratio

   answer: b — Decrease in hit ratio  
   explanation: A lower hit ratio means more references miss the cache and must go to slow main memory, raising the average access time.

16. **Which of the following is not a nonvolatile storage device?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Memory Stick  
   b) Hard Disk  
   c) Random Access Memory  
   d) NVRAM

   answer: c — Random Access Memory  
   explanation: RAM loses its contents when power is removed, so it is volatile; memory sticks, hard disks and NVRAM all retain data.

17. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) They don't have actuator arms  
   (b) They use fast electronics Memory  
   (c) They do not use 0/1 as data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms  
   explanation: An SSD has no moving heads or spinning platters, so shock and vibration cannot damage it the way they damage a hard disk.

18. **The term LPDDR means-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) Low-Power Discrete Data Rate  
   (b) Low-processing Double Data Rate  
   (c) Low-Programmable Double Data Rate  
   (d) None of the above

   answer: d — None of the above  
   explanation: LPDDR stands for Low-Power Double Data Rate, and none of the three offered expansions matches that.

19. **Which of the following uses the flip-flop circuit in a memory cell?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. DRAM  
   b. EEPROM  
   c. SDRAM  
   d. SRAM

   answer: d — SRAM  
   explanation: Each SRAM cell is a latch built from cross-coupled transistors, so it holds its value without refreshing.

20. **কোন বৈশিষ্ট্যের কারণে RAM স্থায়ী স্মৃতি-স্টোরেজ হিসেবে ব্যবহার অনুপযোগী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. Too Slow  
   B. Unreliable  
   C. Volatility  
   D. Too Bulky

   answer: C — Volatility  
   explanation: RAM loses everything when power is cut, which is why it cannot serve as permanent storage.

21. **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)]*  
   a) Flash memory  
   b) ROM  
   c) EPROM  
   d) EEPROM

   answer: b — ROM  
   explanation: Mask ROM is written once during manufacture and can never be reprogrammed; EPROM, EEPROM and flash can all be erased and rewritten.

22. **There is a RAM issue on a PC/laptop. Which of the following symptom(s) might be an indication of RAM issue?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)]*  
   a) PC frequently freezes, reboots  
   b) Wrong BIOS time  
   c) Function keys are not working properly  
   d) All of them

   answer: a — PC frequently freezes, reboots  
   explanation: Faulty RAM corrupts data in memory, producing random freezes, reboots and blue screens; a wrong BIOS clock points to the CMOS battery instead.

23. **A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ________.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)]*  
   a) Ultra Magnetic Chip  
   b) Integrated Circuit  
   c) Random Access Memory  
   d) High Bandwidth memory

   answer: b — Integrated Circuit  
   explanation: An SSD stores data in NAND flash integrated circuits, so there is nothing mechanical to wait for.

24. **Which factor is not affecting the processing speed of a computer system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) Cache memory  
   B) Clock speed  
   C) Monitor  
   D) RAM

   answer: C — Monitor  
   explanation: The monitor only displays output; processing speed depends on clock rate, cache and the amount of RAM.

25. **Main Memory কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) HDD  
   D) Floppy

   answer: A — RAM  
   explanation: RAM is the main memory the CPU reads and writes directly while programs run.

26. **নিচের কোনটি সবচেয়ে দ্রুত Data transfer করতে পারে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) RAM  
   B) Hard disk  
   C) CD ROM  
   D) Cache Memory

   answer: D — Cache Memory  
   explanation: Cache is the fastest of the four, sitting closest to the CPU and built from SRAM.

27. **Arithmetic and Logical operation এর ডাটা কাজের সময় কোথায় রাখা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Arithmetic Register  
   B) Accumulator  
   C) Logical Register  
   D) Controller

   answer: B — Accumulator  
   explanation: The accumulator holds the operand and receives the result of each arithmetic or logic operation.

28. **Which one can be used for read only?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) Both A & B  
   D) None

   answer: B — ROM  
   explanation: Read Only Memory is written once and afterwards can only be read.

29. **Which one can be used for read?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 237]*  
   (a) RAM  
   (b) ROM  
   (c) Both a & b  
   (d) none

   answer: b — ROM

30. **Which is the faster memory?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*  
   a. RAM  
   b. Secondary memory  
   c. DRAM  
   d. Cache

   answer: d — Cache  
   explanation: Cache is built from fast SRAM and sits next to the CPU, so it is faster than RAM, DRAM or any secondary memory.

31. **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank (IT) 2016 nipu bhai mcq 237]*  
   A) Non-volatile  
   B) Permanent  
   C) Control unit  
   D) Temporary

   answer: D — Temporary  
   explanation: Main memory is volatile working storage that holds data only while the program runs and the power is on.

32. **Which unit holds data permanently?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Input unit  
   B) Secondary storage unit  
   C) Output unit  
   D) Primary Memory unit

   answer: B — Secondary storage unit  
   explanation: Secondary storage such as a hard disk or SSD is non-volatile, so it keeps data after the power is switched off.

33. **Magnetic tape can serve as—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Secondary storage media  
   B) Output media  
   C) Input media  
   D) All of them

   answer: D — All of them  
   explanation: Magnetic tape stores data offline as secondary storage and can also be used to feed data in or write results out.

34. **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)]*  
   A) Disks  
   B) Pen Drives  
   C) RAM  
   D) CDs

   answer: C — RAM  
   explanation: RAM is internal (primary) memory on the motherboard; disks, pen drives and CDs are external secondary storage.

35. **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) SRAM  
   B) DRAM  
   C) ROM  
   D) All of them

   answer: B — DRAM  
   explanation: A DRAM cell stores its bit as charge on a tiny capacitor that leaks away, so it must be refreshed thousands of times a second.

36. **Which memory is called as primary memory?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)]*  
   A) Hard Disk  
   B) Pen Drive  
   C) Rom  
   D) RAM

   answer: D — RAM  
   explanation: RAM is the primary memory the processor works from directly.

#### Practice Questions (56)

1. **Non-volatility is an important advantage of** *[nipu bhai mcq 224]*  
   (a) CCD's  
   (b) RAM  
   (c) PROM  
   (d) EPROM

   answer: c — PROM
   explanation: PROM keeps its data without power (non-volatile), unlike CCDs and RAM; EPROM is also non-volatile, but the book's key is PROM.

2. **Which of the following memory medium is not used as main memory system?** *[nipu bhai mcq 224]*  
   (a) Magnetic core  
   (b) Semiconductor  
   (c) Magnetic tape  
   (d) Both (a) and (c)

   answer: c — Magnetic tape
   explanation: Magnetic core memory was used as main memory in early computers, and semiconductor memory is used today; magnetic tape is sequential-access secondary storage and is never used as main memory.

3. **EE-ROM is** *[nipu bhai mcq 224]*  
   (a) Electrically erasable  
   (b) Easily erasable  
   (c) Non-erasable  
   (d) Effective erasable

   answer: a — Electrically erasable
   explanation: EEPROM (E²PROM) stands for Electrically Erasable PROM.

4. **EPROM consist of** *[nipu bhai mcq 224]*  
   (a) Bipolar transistors  
   (b) MOSFETs  
   (c) UJTS  
   (d) Diodes

   answer: b — MOSFETs
   explanation: An EPROM cell is a floating-gate MOSFET.

5. **Which of the following memories has the shortest access time?** *[nipu bhai mcq 224]*  
   (a) Cache memory  
   (b) Magnetic bubble  
   (c) Magnetic core memory  
   (d) RAM

   answer: a — Cache memory
   explanation: Cache (SRAM) has the shortest access time here; magnetic bubble and core memories are much slower.

6. **Semiconductor memory is** *[nipu bhai mcq 225]*  
   (a) Somewhat slower than magnetic core memory  
   (b) A volatile memory  
   (c) Somewhat larger than the magnetic core memory  
   (d) None of these

   answer: b — A volatile memory
   explanation: Semiconductor RAM loses its data without power, so it is volatile.

7. **What is the primary purpose of a cache memory?** *[nipu bhai mcq 243]*  
   (a) Store large amounts of data  
   (b) Store frequently accessed data to speed up processing  
   (c) Store programs  
   (d) Store permanent data

   answer: b — Store frequently accessed data to speed up processing
   explanation: Cache keeps frequently used data close to the CPU to speed up processing.

8. **Cache memory** *[nipu bhai mcq 244]*  
   (a) Has greater capacity than RAM  
   (b) Is faster to access than CPU registers  
   (c) is permanent storage  
   (d) Faster to access than RAM

   answer: d — Faster to access than RAM
   explanation: Cache is faster than RAM but slower than CPU registers, and it is smaller and volatile.

9. **Which of the following lists memory types from highest to lowest access speed?** *[nipu bhai mcq 244]*  
   (a) Secondary storage, main memory, cache, registers  
   (b) Registers, cache, secondary storage, main memory  
   (c) Registers, cache, main memory, secondary storage  
   (d) Cache, registers, main memory, secondary storage

   answer: c — Registers, cache, main memory, secondary storage
   explanation: The speed order is Registers > Cache > Main memory > Secondary storage.

10. **Which of the following statements is false about dynamic RAM?** *[nipu bhai mcq 244]*  
   (a) Power consumption of dynamic RAMS is more than that of static RAMS.  
   (b) Gate density of dynamic RAMs is higher than that of static RAMS.  
   (c) Dynamic RAMs require a memory refresh cycle after each memory read cycle.  
   (d) Main memory of a general purpose computer system is usually built using dynamic RAMs.

   answer: a — Power consumption of dynamic RAMS is more than that of static RAMS.
   explanation: DRAM (1 transistor + 1 capacitor per cell) is denser and uses less power than SRAM, so statement (a) is false; reads are destructive and need a rewrite (refresh), and main memory is built from DRAM.

11. **More than one words are put in one cache block to** *[nipu bhai mcq 244]*  
   (a) exploit the temporal locality of reference in a program  
   (b) exploit the spatial locality of reference in program  
   (c) reduce the miss penalty  
   (d) None of the above

   answer: b — exploit the spatial locality of reference in program
   explanation: Putting neighbouring words in one block exploits spatial locality: nearby words are likely to be used soon.

12. **Which of the following is not a form of main memory?** *[nipu bhai mcq 245]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Translation look-aside buffer

   answer: c — Instruction opcode
   explanation: An opcode is part of an instruction, not a memory; instruction cache, instruction register and TLB are all storage.

13. **A 32-bit address bus allows access to a memory of capacity** *[nipu bhai mcq 245]*  
   (a) 64 MB  
   (b) 16 MB  
   (c) 1 GB  
   (d) 4 GB

   answer: d — 4 GB
   explanation: A 32-bit address can reach 2³² = 4 G locations, i.e. 4 GB of byte-addressable memory.

14. **Cache memory enhances** *[nipu bhai mcq 245]*  
   (a) Memory capacity  
   (b) Memory access time  
   (c) Effective memory access time  
   (d) Secondary storage access time

   answer: c — Effective memory access time
   explanation: Cache lowers the average (effective) memory access time.

15. **Which of the following statements is false with regard to fully associative and direct mapped cache organizations?** *[nipu bhai mcq 245]*  
   (a) Direct mapped caches do not need a cache block replacement policy, whereas fully associative caches do.  
   (b) In a fully associative cache, the full address is stored alongside the data block.  
   (c) A direct mapped cache is organized according to an 'index', and the 'tag' part of the memory address is stored alongside the data block.  
   (d) Direct mapped caches may produce more misses if programs refer to memory words that occupy a single tag value.

   answer: d — Direct mapped caches may produce more misses if programs refer to memory words that occupy a single tag value.
   explanation: Statements (a), (b) and (c) are true. Words with the same tag do not conflict; misses come from different tags sharing an index, so (d) is the false one.

16. **The minimum time delay between the initiations of two independent memory operations is called** *[nipu bhai mcq 246]*  
   (a) Access time  
   (b) Cycle time  
   (c) Transfer rate  
   (d) Latency time

   answer: b — Cycle time
   explanation: Cycle time is the minimum time between the starts of two successive independent memory operations.

17. **A computer system has 4 K-word cache organized in a block-set-associative manner, with 4 blocks per set, 64 words per block. Memory is word addressable. The number of bits in the SET and WORD fields of the main memory address format is** *[nipu bhai mcq 246]*  
   (a) 15, 4  
   (b) 6, 4  
   (c) 7, 6  
   (d) 4, 6

   answer: d — 4, 6
   explanation: Cache blocks = 4096/64 = 64; sets = 64/4 = 16 → SET = 4 bits; words per block 64 → WORD = 6 bits.

18. **According to temporal locality, processes are likely to reference pages that ——** *[nipu bhai mcq 246]*  
   (a) Have been referenced recently  
   (b) Are located at address near recently referenced pages in memory  
   (c) Have been preloaded into memory  
   (d) None of these

   answer: a — Have been referenced recently
   explanation: Temporal locality means a page referenced recently is likely to be referenced again soon.

19. **In caching system, the memory reference made in any short time interval tend to use only a small fraction of the total memory is called ——** *[nipu bhai mcq 246]*  
   (a) Checker boarding  
   (b) Locality principle  
   (c) Memory interleaving  
   (d) None of these

   answer: b — Locality principle
   explanation: Programs use only a small part of memory in a short time; this is the principle of locality of reference.

20. **The dirty bit(D) is set, before which operation is carried out** *[nipu bhai mcq 274]*  
   (a) write  
   (b) read  
   (c) initialization  
   (d) none of the mentioned

   answer: a — write
   explanation: The dirty bit is set when a cache block is written (changed), so the block is written back to memory when replaced.

21. **Which of the following is the fastest memory in a microprocessor system?** *[nipu bhai mcq 278]*  
   (a) Cache  
   (b) RAM  
   (c) ROM  
   (d) Hard disk

   answer: a — Cache
   explanation: Cache is the fastest of these options; registers are faster still but are not listed.

22. **The page table cache is also known as ___** *[nipu bhai mcq 279]*  
   (a) page table storage  
   (b) storage buffer  
   (c) translation look aside buffer  
   (d) all of the mentioned

   answer: c — translation look aside buffer
   explanation: The cache for page-table entries is the Translation Look-aside Buffer (TLB).

23. **The small extremely fast, RAM's all called as ______** *[nipu bhai mcq 267]*  
   (a) Heaps  
   (b) Accumulators  
   (c) Stacks  
   (d) Cache

   answer: d — Cache  
   explanation: Cache memory is a small, extremely fast type of RAM placed close to the CPU. It stores frequently accessed instructions and data to reduce the time the CPU takes to access main memory (RAM). This speeds up overall system performance since accessing cache is much faster than accessing regular RAM.

24. **Which memory unit has lowest access time?** *[nipu bhai mcq 267]*  
   (a) Cache  
   (b) Registers  
   (c) Optical disk  
   (d) Main memory

   answer: b — Registers  
   explanation: Registers are used for processing and manipulating data and for holding memory addresses that are available to the machine-code programmer. So, they have lowest access time.

25. **The smallest unit of data in computer memory is:** *[nipu bhai mcq 267]*  
   (a) Bit  
   (b) Byte  
   (c) Word  
   (d) Nibble

   answer: a — Bit  
   explanation: A bit (binary digit) is the smallest data unit, which can be either 0 or 1.

26. **The memory which is fastest to access is:** *[nipu bhai mcq 267]*  
   (a) Cache  
   (b) Main memory  
   (c) Virtual memory  
   (d) Secondary storage

   answer: a — Cache  
   explanation: Cache memory is closest to CPU and provides the fastest access speed.

27. **More than one word are put in one cache block to** *[nipu bhai mcq 267]*  
   (a) exploit the temporal locality of reference in a program.  
   (b) exploit the spatial locality of reference in a program.  
   (c) reduce the miss penalty.  
   (d) none of the above.

   answer: b — exploit the spatial locality of reference in a program.  
   explanation: There are two types of locality of references temporal and spatial locality. The concept of spatial locality, instead of fetching just one item from the main memory to the cache, is useful to fetch several items that reside at adjacent address as well. So, option (b) is correct.

28. **Cache memory works on the principle of:** *[nipu bhai mcq 268]*  
   (a) Locality of reference  
   (b) Associativity  
   (c) Parallelism  
   (d) Virtualization

   answer: a — Locality of reference  
   explanation: Cache uses temporal and spatial locality to keep frequently accessed data close to CPU.

29. **Virtual memory is implemented using:** *[nipu bhai mcq 268]*  
   (a) Cache  
   (b) RAM  
   (c) Secondary storage  
   (d) Registers

   answer: c — Secondary storage  
   explanation: Virtual memory uses secondary storage (like hard disk) to extend main memory capacity.

30. **Which mapping technique is simplest in cache memory?** *[nipu bhai mcq 269]*  
   (a) Direct mapping  
   (b) Associative mapping  
   (c) Set-associative mapping  
   (d) Block mapping

   answer: a — Direct mapping  
   explanation: Direct mapping places each block of memory in exactly one cache location.

31. **The hit ratio in cache memory refers to:** *[nipu bhai mcq 269]*  
   (a) Cache access failures  
   (b) Cache access successes  
   (c) Disk access  
   (d) None of these

   answer: b — Cache access successes  
   explanation: Hit ratio measures percentage of memory accesses found in cache.

32. **Which memory is used to improve average memory access time?** *[nipu bhai mcq 269]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Hard disk

   answer: b — Cache  
   explanation: Cache reduces average access time by keeping frequently used data near CPU.

33. **Which computer memory has the shortest access time?** *[nipu bhai mcq 270]*  
   (a) Cache  
   (b) RAM  
   (c) Registers  
   (d) Hard disk

   answer: c — Registers  
   explanation: Registers inside CPU have the shortest access time.

34. **Which logic circuit is used for memory address decoding?** *[nipu bhai mcq 270]*  
   (a) Encoder  
   (b) Decoder  
   (c) Multiplexer  
   (d) Demultiplexer

   answer: b — Decoder  
   explanation: Decoders are used to select specific memory locations for read/write operations.

35. **The main advantage of virtual memory is:** *[nipu bhai mcq 270]*  
   (a) Faster execution  
   (b) Larger address space  
   (c) Reduced cache misses  
   (d) Increased clock speed

   answer: b — Larger address space  
   explanation: Virtual memory provides larger address space than physically available RAM.

36. **Which of the following statements is false?** *[nipu bhai mcq 271]*  
   (a) Virtual memory implements the translation of a program's address space into physical memory address space.  
   (b) Virtual memory allows each program to exceed the size of the primary memory.  
   (c) Virtual memory increases the degree of multiprogramming.  
   (d) Virtual memory reduces the context-switching overhead.

   answer: d — Virtual memory reduces the context-switching overhead.  
   explanation: Virtual memory increases the context switching overhead.

37. **The reason for the cells to lose their state over time is ________** *[nipu bhai mcq 271]*  
   (a) Use of Shift registers  
   (b) The lower voltage levels  
   (c) Usage of capacitors to store the charge  
   (d) None of the mentioned

   answer: c — Usage of capacitors to store the charge  
   explanation: Since capacitors are used the charge dissipates over time.

38. **In order to read multiple bytes of a row at the same time, we make use of ______** *[nipu bhai mcq 271]*  
   (a) Memory extension  
   (b) Cache  
   (c) Shift register  
   (d) Latch

   answer: d — Latch  
   explanation: The latch makes it easy to ready multiple bytes of data of the same row simultaneously by just giving the consecutive column address.

39. **The difference in the address and data connection between DRAM's and SDRAM's is ______** *[nipu bhai mcq 271]*  
   (a) The requirement of more address lines in SDRAM's  
   (b) The usage of a buffer in SDRAM's  
   (c) The usage of more number of pins in SDRAM's  
   (d) None of the mentioned

   answer: b — The usage of a buffer in SDRAM's  
   explanation: The SDRAM uses buffered storage of address and data.

40. **The chip can be disabled or cut off from an external connection using ______** *[nipu bhai mcq 272]*  
   (a) ACPT  
   (b) RESET  
   (c) LOCK  
   (d) Chip select

   answer: d — Chip select  
   explanation: The chip gets enabled if the CS is set otherwise the chip gets disabled.

41. **The controller multiplexes the addresses after getting the ______ signal.** *[nipu bhai mcq 272]*  
   (a) INTR  
   (b) ACK  
   (c) RESET  
   (d) Request

   answer: d — Request  
   explanation: The controller gets the request from the device needing the memory read or write operation and then it multiplexes the address.

42. **The data is transferred over the RAMBUS as ______** *[nipu bhai mcq 272]*  
   (a) Blocks  
   (b) Swing voltages  
   (c) Bits  
   (d) Packets

   answer: b — Swing voltages  
   explanation: By using voltage swings to transfer data, the transfer rate along with efficiency is improved.

43. **The memory devices which are similar to EEPROM but differ in the cost effectiveness is ______** *[nipu bhai mcq 272]*  
   (a) CMOS  
   (b) Memory sticks  
   (c) Blue-ray devices  
   (d) Flash memory

   answer: d — Flash memory  
   explanation: The flash memory functions similar to the EEPROM but is much cheaper.

44. **The flash memory modules designed to replace the functioning of a hard disk is ______** *[nipu bhai mcq 272]*  
   (a) RIMM  
   (b) FIMM  
   (c) Flash drives  
   (d) DIMM

   answer: c — Flash drives  
   explanation: The flash drives have been developed to provide faster operation but with lesser space.

45. **The virtual memory basically stores the next segment of data to be executed on the ______** *[nipu bhai mcq 273]*  
   (a) Secondary storage  
   (b) Disks  
   (c) RAM  
   (d) ROM

   answer: a — Secondary storage
   explanation: Virtual memory keeps the parts not currently needed on secondary storage (disk) and brings them into RAM when needed.

46. **The associatively mapped virtual memory makes use of ______** *[nipu bhai mcq 273]*  
   (a) TLB  
   (b) Page table  
   (c) Frame table  
   (d) None of the mentioned

   answer: a — TLB  
   explanation: TLB stands for Translation Look-aside Buffer.

47. **The method of mapping the consecutive memory blocks to consecutive cache blocks is called ______** *[nipu bhai mcq 273]*  
   (a) Set associative  
   (b) Associative  
   (c) Direct  
   (d) Indirect

   answer: c — Direct  
   explanation: This method is most simple to implement as it involves direct mapping of memory blocks.

48. **While using the direct mapping technique, in a 16 bit system the higher order 5 bits are used for ______** *[nipu bhai mcq 273]*  
   (a) Tag  
   (b) Block  
   (c) Word  
   (d) Id

   answer: a — Tag  
   explanation: The tag is used to identify the block mapped onto one particular cache block.

49. **In LRU, the referenced blocks counter is set to'0' and that of the previous blocks are incremented by one and others remain same, in the case of ______** *[nipu bhai mcq 273]*  
   (a) Hit  
   (b) Miss  
   (c) Delay  
   (d) None of the mentioned

   answer: a — Hit  
   explanation: If the referenced block is present in the memory it is called as hit.

50. **The main memory is structured into modules each with its own address register called ______** *[nipu bhai mcq 273]*  
   (a) ABR  
   (b) TLB  
   (c) PC  
   (d) IR

   answer: a — ABR  
   explanation: ABR stands for Address Buffer Register.

51. **Which of the following would most likely be at the top of the memory storage hierarchy?** *[nipu bhai mcq clouditorg exam]*  
   (a) Registers  
   (b) Magnetic tape  
   (c) Main memory  
   (d) Secondary storage

   answer: a — Registers
   explanation: Registers are the fastest, smallest memory at the top of the hierarchy.

52. **Which one is the Main Memory?** *[nipu bhai mcq clouditorg exam]*  
   (a) RAM  
   (b) ROM  
   (c) HDD  
   (d) Floppy

   answer: a — RAM
   explanation: RAM is the main (primary) memory of a computer.

53. **Cache memory is placed between:** *[nipu bhai mcq clouditorg exam]*  
   (a) The CPU and main memory  
   (b) Input and output devices  
   (c) Main memory and hard disk  
   (d) Hard disk and network

   answer: a — The CPU and main memory
   explanation: Cache is a small, fast memory that reduces the average memory access time.

54. **Cache memory improves performance because programs tend to access the same and nearby memory locations repeatedly. This principle is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Locality of reference  
   (b) Virtual addressing  
   (c) Memory interleaving  
   (d) Demand paging

   answer: a — Locality of reference
   explanation: Cache works on the principle of locality of reference. Recently used or nearby data is likely to be needed again soon.

55. **The small, extremely fast memory placed between the CPU and main memory is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Virtual memory  
   (b) Secondary memory  
   (c) ROM  
   (d) Cache memory

   answer: d — Cache memory
   explanation: Cache is a small, very fast RAM that keeps the data the current process needs, which reduces the time the CPU spends waiting for main memory.

56. **Main memory (RAM) is generally made of:** *[nipu bhai mcq clouditorg exam]*  
   (a) Semiconductors  
   (b) Magnetic platters  
   (c) Optical discs  
   (d) Magnetic tape

   answer: a — Semiconductors
   explanation: Primary memory uses semiconductor storage cells, which let it work at electronic speed. Hard disks, CDs and tapes are secondary storage.

### Off-topic / Misplaced Questions (3)

#### Previous Year Questions (3)

1. **What does "GUI" stand for in computing?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Global User Interface  
   (b) Graphical User Interface  
   (c) General Utility Interface  
   (d) Graphical Unit Interconnection

   answer: b — Graphical User Interface  
   explanation: GUI stands for Graphical User Interface, which uses icons, menus, buttons and windows.

2. **What is the typical speed of USB version 3.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) 4.8G bits per second  
   (b) 610 Mbps  
   (c) 6Gbps  
   (d) Both a and b

   answer: a — 4.8G bits per second  
   explanation: USB 3.0 (SuperSpeed) runs at 5 Gbps raw, which is about 4.8 Gbps of usable data rate.

3. **How many core/threads does the Intel Core i7-9700K processor have?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [nipu bhai mcq 236]*  
   (a) 6/12  
   (b) 4/8  
   (c) 8/8  
   (d) 8/16

   answer: c — 8/8  
   explanation: The i7-9700K has 8 cores but no hyper-threading, so it runs 8 threads.

## Intel 8085 & 8086 Microprocessors (37)

### Practice Questions (37)

1. **Intel 8086 is a ___ bit processor.** *[nipu bhai mcq 274]*  
   (a) 8  
   (b) 16  
   (c) 32  
   (d) 64

   answer: b — 16
   explanation: The 8086 has a 16-bit data bus and 16-bit registers, so it is a 16-bit processor.

2. **Maximum memory addressable by Intel 8086 is:** *[nipu bhai mcq 275]*  
   (a) 64 KB  
   (b) 256 KB  
   (c) 1 MB  
   (d) 4 GB

   answer: c — 1 MB
   explanation: The 8086 has 20 address lines, so 2²⁰ = 1 MB.

3. **Number of general-purpose registers in 8086 is:** *[nipu bhai mcq 275]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 10

   answer: c — 8
   explanation: The 8086 has 8 general-purpose registers: AX, BX, CX, DX, SP, BP, SI and DI.

4. **Segment registers in 8086 are:** *[nipu bhai mcq 275]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: c — 4
   explanation: The 8086 has 4 segment registers: CS, DS, SS and ES.

5. **Each segment in 8086 has a maximum size of:** *[nipu bhai mcq 275]*  
   (a) 16 KB  
   (b) 32 KB  
   (c) 64 KB  
   (d) 128 KB

   answer: c — 64 KB
   explanation: The offset is 16 bits, so each segment can be at most 2¹⁶ = 64 KB.

6. **Physical address calculation in 8086 is:** *[nipu bhai mcq 275]*  
   (a) Segment + Offset  
   (b) Segment × 16 + Offset  
   (c) Segment × 100h + Offset  
   (d) Offset only

   answer: b — Segment × 16 + Offset
   explanation: Physical address = Segment × 16 (10h) + Offset, which is a 20-bit address.

7. **Instruction queue size in 8086 is:** *[nipu bhai mcq 275]*  
   (a) 3 bytes  
   (b) 6 bytes  
   (c) 8 bytes  
   (d) 12 bytes

   answer: b — 6 bytes
   explanation: The 8086's BIU has a 6-byte instruction queue for prefetching.

8. **The two main units of 8086 are:** *[nipu bhai mcq 275]*  
   (a) ALU & CU  
   (b) EU & BIU  
   (c) ALU & FPU  
   (d) CU & MMU

   answer: b — EU & BIU
   explanation: The 8086 has two units: the Execution Unit (EU) and the Bus Interface Unit (BIU).

9. **The flag register in 8086 is of size:** *[nipu bhai mcq 275]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 32 bits

   answer: c — 16 bits
   explanation: The 8086 flag register is 16 bits wide, with 9 active flags.

10. **The Intel 8085 microprocessor is a ___ bit processor.** *[nipu bhai mcq 275]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

   answer: b — 8
   explanation: The 8085 has an 8-bit data bus, so it is an 8-bit processor.

11. **Clock frequency of Intel 8085 is typically:** *[nipu bhai mcq 275]*  
   (a) 1 MHz  
   (b) 3 MHz  
   (c) 6 MHz  
   (d) 12 MHz

   answer: b — 3 MHz
   explanation: The 8085 typically runs at 3 MHz (from a 6 MHz crystal divided by 2).

12. **The Intel 8085 uses how many address lines?** *[nipu bhai mcq 275]*  
   (a) 8  
   (b) 12  
   (c) 16  
   (d) 20

   answer: c — 16
   explanation: The 8085 has 16 address lines (A0–A15), addressing 64 KB.

13. **Intel 8086 belongs to which generation of microprocessors?** *[nipu bhai mcq 275]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

   answer: c — Third
   explanation: By generation, 4-bit (4004) is first, 8-bit (8080/8085) is second and 16-bit (8086) is third.

14. **The stack in 8086 grows in which direction?** *[nipu bhai mcq 275]*  
   (a) Upward  
   (b) Downward  
   (c) Both  
   (d) None

   answer: b — Downward
   explanation: In the 8086, SP decreases on PUSH, so the stack grows downward (toward lower addresses).

15. **Which register holds the address of the next instruction to be executed?** *[nipu bhai mcq 276]*  
   (a) SP  
   (b) BP  
   (c) IP  
   (d) AX

   answer: c — IP
   explanation: The Program Counter (PC) holds the address of the next instruction to be executed.

16. **Intel 8086 supports how many addressing modes?** *[nipu bhai mcq 276]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 10

   answer: c — 8
   explanation: The 8086 has 8 main addressing modes: immediate, register, direct, register indirect, based, indexed, based-indexed and relative/string.

17. **The 8086 divides memory into blocks called:** *[nipu bhai mcq 276]*  
   (a) Words  
   (b) Segments  
   (c) Pages  
   (d) Clusters

   answer: b — Segments
   explanation: The 8086 divides memory into segments of up to 64 KB each.

18. **The minimum and maximum mode in 8086 are decided by:** *[nipu bhai mcq 276]*  
   (a) A15 pin  
   (b) MN/MX pin  
   (c) CLK pin  
   (d) READY pin

   answer: b — MN/MX pin
   explanation: The level on the MN/MX̄ pin selects minimum or maximum mode.

19. **Which of the following is NOT a flag in 8086?** *[nipu bhai mcq 276]*  
   (a) Carry Flag  
   (b) Zero Flag  
   (c) Overflow Flag  
   (d) Program Counter Flag

   answer: d — Program Counter Flag
   explanation: The 8086 has CF, PF, AF, ZF, SF, OF, TF, IF and DF; there is no "Program Counter Flag".

20. **The maximum clock frequency of Intel 8086 is:** *[nipu bhai mcq 276]*  
   (a) 5 MHz  
   (b) 8 MHz  
   (c) 10 MHz  
   (d) 12 MHz

   answer: c — 10 MHz
   explanation: The 8086 came in 5 MHz (8086), 8 MHz (8086-2) and 10 MHz (8086-1) versions, so the maximum is 10 MHz.

21. **In 8086, the BIU (Bus Interface Unit) is responsible for:** *[nipu bhai mcq 276]*  
   (a) Execution of instructions  
   (b) Fetching instructions and data  
   (c) Arithmetic operations  
   (d) Handling interrupts

   answer: b — Fetching instructions and data
   explanation: The BIU fetches instructions and data from memory, calculates addresses and fills the queue.

22. **Which microprocessor introduced the concept of pipelining first?** *[nipu bhai mcq 276]*  
   (a) Intel 8085  
   (b) Intel 8086  
   (c) Intel 80286  
   (d) Intel 80386

   answer: b — Intel 8086
   explanation: The 8086's instruction queue (fetch overlapping execute) was Intel's first simple pipelining.

23. **The size of an instruction in 8086 can vary from:** *[nipu bhai mcq 276]*  
   (a) 1 to 3 bytes  
   (b) 1 to 4 bytes  
   (c) 1 to 6 bytes  
   (d) 1 to 7 bytes

   answer: c — 1 to 6 bytes
   explanation: An 8086 instruction is 1 to 6 bytes long.

24. **In 8086, the default segment register for stack operations is:** *[nipu bhai mcq 277]*  
   (a) DS  
   (b) SS  
   (c) CS  
   (d) ES

   answer: b — SS
   explanation: Stack operations use SS (with SP/BP) by default.

25. **Which register in 8086 holds the address of the next instruction within a code segment?** *[nipu bhai mcq 277]*  
   (a) IP  
   (b) BP  
   (c) SP  
   (d) AX

   answer: a — IP
   explanation: In the 8086, IP (Instruction Pointer) holds the offset of the next instruction within CS.

26. **What is the size of the address bus in 8085?** *[nipu bhai mcq 277]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

   answer: c — 16 bits
   explanation: The 8085 has a 16-bit address bus.

27. **In 8086, which flag is set when the result of an operation is zero?** *[nipu bhai mcq 277]*  
   (a) CF  
   (b) ZF  
   (c) SF  
   (d) OF

   answer: b — ZF
   explanation: When a result is zero the Zero Flag (ZF) is set to 1.

28. **What is the size of the program counter in 8085?** *[nipu bhai mcq 277]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

   answer: c — 16 bits
   explanation: The PC holds a 16-bit address, so it is 16 bits.

29. **The 8086 microprocessor can access up to how much memory?** *[nipu bhai mcq 277]*  
   (a) 64 KB  
   (b) 256 KB  
   (c) 1 MB  
   (d) 4 GB

   answer: c — 1 MB
   explanation: A 20-bit address bus gives 2²⁰ = 1 MB.

30. **In 8085, which register pair is used as a 16-bit register?** *[nipu bhai mcq 277]*  
   (a) HL  
   (b) BC  
   (c) DE  
   (d) All of these

   answer: d — All of these
   explanation: In the 8085, BC, DE and HL can each be used as a 16-bit register pair.

31. **The 8086 microprocessor has how many pins?** *[nipu bhai mcq 277]*  
   (a) 20  
   (b) 32  
   (c) 40  
   (d) 64

   answer: c — 40
   explanation: The 8086 comes in a 40-pin DIP package.

32. **Which flag indicates arithmetic overflow in 8086?** *[nipu bhai mcq 277]*  
   (a) CF  
   (b) ZF  
   (c) OF  
   (d) SF

   answer: c — OF
   explanation: The Overflow Flag (OF) shows signed arithmetic overflow.

33. **The 8085 microprocessor has how many machine cycles?** *[nipu bhai mcq 278]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5
   explanation: This book counts the 8085's basic machine cycles as 5: opcode fetch, memory read, memory write, I/O read and I/O write.

34. **Which of the following is a general-purpose register in Intel 80386/80486?** *[nipu bhai mcq 278]*  
   (a) AX  
   (b) BX  
   (c) CX  
   (d) All of the above

   answer: d — All of the above
   explanation: In the 80386/486, AX, BX and CX are the lower 16-bit parts of EAX, EBX and ECX, and are general-purpose registers.

35. **The Intel 8085 microprocessor has a 16-bit address bus. How much memory can it address?** *[nipu bhai mcq clouditorg exam]*  
   (a) 256 KB  
   (b) 64 KB  
   (c) 16 KB  
   (d) 1 MB

   answer: b — 64 KB
   explanation: 2^16 = 65,536 bytes = 64 KB.

36. **Which statement correctly compares the 8085 and 8086 microprocessors?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8085 is a 16-bit processor and 8086 is an 8-bit processor  
   (b) 8085 has a 20-bit address bus  
   (c) 8085 supports a pipelined architecture but 8086 does not  
   (d) 8086 can access 1 MB of memory while 8085 can access only 64 KB

   answer: d — 8086 can access 1 MB of memory while 8085 can access only 64 KB
   explanation: The 8085 (8-bit) has a 16-bit address bus, so it reaches 64 KB. The 8086 (16-bit) has a 20-bit address bus, so it reaches 1 MB, and it supports pipelining.

37. **In the 8086, the fetch stage can prefetch up to how many instruction bytes into the instruction queue?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 16

   answer: b — 6
   explanation: The 8086 has a 6-byte instruction queue. Fetch and execute run as two pipeline stages, which speeds up processing.

## Pipelining & Hazards (33)

### Practice Questions (33)

1. **Pipelining improves CPU performance due to** *[nipu bhai mcq 260]*  
   (a) Reduced memory access time  
   (b) Increased clock speed  
   (c) The introduction of parallelism  
   (d) Additional functional units

   answer: c — The introduction of parallelism  
   explanation: Pipelining improves performance by overlapping instruction execution, which introduces parallelism.

2. **Given a 5 stage pipeline with stages taking 1, 2, 3, 1, 1 units of time, the clock period of the pipeline is** *[nipu bhai mcq 261]*  
   (a) 8  
   (b) 1/8  
   (c) 1/3  
   (d) 3

   answer: d — 3  
   explanation: The pipeline clock period equals the maximum stage delay, which is max(1, 2, 3, 1, 1) = 3.

3. **Consider a case where 4-segment pipeline with a clock cycle time 20 ns in each sub operation to execute 100 tasks. Assume that a non pipeline. unit that can perform the same operation. Pipelined system will take how much time to complete the task?** *[nipu bhai mcq 261]*  
   (a) 2060 ns  
   (b) 2000 ns  
   (c) 20 ns  
   (d) 1901 ns

   answer: a — 2060 ns  
   explanation: Pipeline time is (K + n - 1) x tp = (4 + 99) x 20 ns = 2060 ns.

4. **Find out the speed-up ratio between pipelined and non-pipelined system?** *[nipu bhai mcq 262]*  
   (a) 3  
   (b) 4  
   (c) 3.88  
   (d) 400

   answer: c — 3.88  
   explanation: Non-pipelined time is 80 x 100 = 8000 ns and pipelined time is 2060 ns, so speed-up is 8000 / 2060 = 3.88.

5. **Assume that the time required for the eight functional units, which operate in each of the eight cycles, are as follows 5 ns, 8 ns, 6 ns, 10 ns, 15 ns, 12 ns, 6 ns.8t Assume that pipe lining adds 1 ns of overhead Find the speedup versus the single cycle data path.** *[nipu bhai mcq 262]*  
   (a) 4.67  
   (b) 4.375  
   (c) 4.44  
   (d) 4.285

   answer: b — 4.375  
   explanation: The unpipelined time is 5+8+6+10+15+12+6+8 = 70 ns while the pipelined clock is 15 + 1 = 16 ns, so the speed-up is 70 / 16 = 4.375.

6. **How many minimum number of processor are required to get the parallelism?** *[nipu bhai mcq 262]*  
   (a) 2  
   (b) 1  
   (c) >2  
   (d) None of these

   answer: a — 2  
   explanation: True parallelism needs at least two processors, since a single processor only gives concurrency by time-sharing.

7. **The main purpose of pipelining in a processor is to:** *[nipu bhai mcq 262]*  
   (a) reduce instruction size  
   (b) increase clock speed  
   (c) increase instruction throughput  
   (d) reduce memory access time

   answer: c — increase instruction throughput  
   explanation: Pipelining overlaps the execution of instructions, which increases instruction throughput.

8. **Which of the following is not a stage of the classic 5-stage pipeline?** *[nipu bhai mcq 263]*  
   (a) instruction fetch (IF)  
   (b) instruction decode (ID)  
   (c) execute (EX)  
   (d) interrupt handling (IH)

   answer: d — interrupt handling (IH)  
   explanation: Interrupt handling (IH) is not a standard stage of the classic IF, ID, EX, MEM, WB pipeline.

9. **A hazard that occurs when an instruction depends on the result of a previous instruction is called:** *[nipu bhai mcq 263]*  
   (a) structural hazard  
   (b) control hazard  
   (c) data hazard  
   (d) resource hazard

   answer: c — data hazard  
   explanation: A data hazard occurs when an instruction depends on the result of a previous instruction.

10. **Which hazard occurs when two instructions require the same hardware resource at the same time?** *[nipu bhai mcq 263]*  
   (a) data hazard  
   (b) structural hazard  
   (c) control hazard  
   (d) RAW hazard

   answer: b — structural hazard  
   explanation: A structural hazard arises when two instructions need the same hardware resource at the same time.

11. **RAW hazard stands for:** *[nipu bhai mcq 263]*  
   (a) Read After Write  
   (b) Read After Wait  
   (c) Run After Write  
   (d) Run After Wait

   answer: a — Read After Write  
   explanation: RAW stands for Read After Write, where an instruction tries to read a value before it has been written.

12. **Which hazard is also known as true dependency?** *[nipu bhai mcq 263]*  
   (a) WAR  
   (b) WAW  
   (c) RAW  
   (d) structural hazard

   answer: c — RAW  
   explanation: RAW is the true dependency because it represents actual data flow between instructions.

13. **WAR hazard can be effectively removed using:** *[nipu bhai mcq 263]*  
   (a) stalling  
   (b) forwarding  
   (c) register renaming  
   (d) branch prediction

   answer: c — register renaming  
   explanation: Register renaming removes the false (anti) dependency that causes a WAR hazard.

14. **Which of the following hazards mostly occurs in out-of-order execution?** *[nipu bhai mcq 263]*  
   (a) RAW  
   (b) WAR  
   (c) instruction fetch hazard  
   (d) cache hazard

   answer: b — WAR  
   explanation: WAR hazards mostly occur in out-of-order execution when a later instruction writes too early.

15. **Control hazards are mainly caused by:** *[nipu bhai mcq 263]*  
   (a) data dependency  
   (b) branch instructions  
   (c) memory conflicts  
   (d) register shortage

   answer: b — branch instructions  
   explanation: Branch and jump instructions change the normal flow of instruction fetch and so cause control hazards.

16. **Which technique reduces the penalty of control hazards?** *[nipu bhai mcq 263]*  
   (a) register renaming  
   (b) stalling  
   (c) branch prediction  
   (d) data forwarding

   answer: c — branch prediction  
   explanation: Branch prediction guesses the correct path in advance and so reduces the stalls caused by control hazards.

17. **A pipeline in computer architecture improves:** *[nipu bhai mcq 268]*  
   (a) Instruction complexity  
   (b) Instruction throughput  
   (c) Memory usage  
   (d) Power consumption

   answer: b — Instruction throughput  
   explanation: Pipelining allows overlapping of instruction execution, improving throughput. ✓ Pipelining is a technique in computer architecture where multiple instruction phases (fetch, decode, execute, etc.) are overlapped. ✓ This does not reduce the execution time of a single instruction, but it allows more instructions to be completed in a given period of time. ✓ Thus, pipelining improves the throughput (number of instructions executed per unit time).

18. **The hazard in pipelining due to dependency is called:** *[nipu bhai mcq 268]*  
   (a) Structural hazard  
   (b) Data hazard  
   (c) Control hazard  
   (d) Cache miss

   answer: b — Data hazard  
   explanation: Data hazard occurs when instructions depend on results of previous ones. ✓ Structural Hazard → occurs when hardware resources are insufficient (e.g., two instructions need the same hardware at the same time). ✓ Data Hazard → occurs due to dependency between instructions (e.g., one instruction needs the result of a previous one). ✓ Control Hazard → occurs due to branching or jump instructions (pipeline doesn't know which instruction to fetch next). ✓ Cache miss → not a pipeline hazard, but a memory delay.

19. **Instruction pipelining reduces:** *[nipu bhai mcq 269]*  
   (a) Instruction latency  
   (b) Instruction throughput  
   (c) Both latency and throughput  
   (d) None

   answer: d — None
   explanation: Pipelining does not shorten the latency of a single instruction (it may even grow slightly); it increases throughput, so of the options listed it reduces neither latency nor throughput.

20. **Control hazards in pipeline occur due to:** *[nipu bhai mcq 270]*  
   (a) Branch instructions  
   (b) Arithmetic instructions  
   (c) Data dependency  
   (d) Structural conflicts

   answer: a — Branch instructions  
   explanation: Control hazards occur due to branch or jump instructions that affect instruction flow.

21. **Which scheduling algorithm is used in pipelining?** *[nipu bhai mcq 270]*  
   (a) Round robin  
   (b) First come first serve  
   (c) Instruction scheduling  
   (d) Priority scheduling

   answer: c — Instruction scheduling  
   explanation: Instruction scheduling is used to optimize pipeline execution and avoid stalls.

22. **Superscalar processors improve performance by:** *[nipu bhai mcq 270]*  
   (a) Executing multiple instructions per cycle  
   (b) Reducing instruction size  
   (c) Using larger memory  
   (d) Increasing bus width

   answer: a — Executing multiple instructions per cycle  
   explanation: Superscalar processors can dispatch and execute multiple instructions per clock cycle.

23. **Which of the following are NOT true in a pipelined processor? I. Bypassing can handle all RAW hazards. II. Register renaming can eliminate all register carried WAR hazards. III. Control hazard penalties can be eliminated by dynamic branch prediction.** *[nipu bhai mcq 271]*  
   (a) I and II only  
   (b) I and III only  
   (c) II and III only  
   (d) I, II and III

   answer: b — I and III only
   explanation: I is false, since bypassing cannot fully handle a load-use RAW hazard and a stall is still needed. II is true: register renaming removes all register WAR (and WAW) hazards. III is false, since dynamic branch prediction can reduce control-hazard penalties but cannot remove them. So the untrue statements are I and III (GATE CS 2015).

24. **______ have been developed specifically for pipelined systems.** *[nipu bhai mcq 272]*  
   (a) Utility software  
   (b) Speed up utilities  
   (c) Optimizing compilers  
   (d) None of the mentioned

   answer: c — Optimizing compilers  
   explanation: The compilers which are designed to remove redundant parts of the code are called as optimizing compilers.

25. **The pipelining process is also called as ______** *[nipu bhai mcq 272]*  
   (a) Superscalar operation  
   (b) Assembly line operation  
   (c) Von Neumann cycle  
   (d) None of the mentioned

   answer: b — Assembly line operation  
   explanation: It is called so because it performs its operation at the assembly level.

26. **The fetch and execution cycles are interleaved with the help of ______** *[nipu bhai mcq 272]*  
   (a) Modification in processor architecture  
   (b) Clock  
   (c) Special unit  
   (d) Control unit

   answer: b — Clock  
   explanation: The time cycle of the clock is adjusted to perform the interleaving.

27. **In super-scalar processors, ______ mode of execution is used.** *[nipu bhai mcq 272]*  
   (a) In-order  
   (b) Post order  
   (c) Out of order  
   (d) None of the mentioned

   answer: c — Out of order  
   explanation: It follows out of order execution to speed up the execution of instructions.

28. **Since it uses the out of order mode of execution, the results are stored in ______** *[nipu bhai mcq 272]*  
   (a) Buffers  
   (b) Special memory locations  
   (c) Temporary registers  
   (d) TLB

   answer: c — Temporary registers  
   explanation: The results are stored in temporary locations and are arranged afterward.

29. **Pipe-lining is a unique feature of ______** *[nipu bhai mcq 272]*  
   (a) RISC  
   (b) CISC  
   (c) ISA  
   (d) IANA

   answer: a — RISC  
   explanation: The RISC machine architecture was the first to implement pipe-lining.

30. **What causes a data hazard in pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Simultaneous access to memory  
   (b) Instructions requiring the same resource  
   (c) An instruction depending on the result of a previous instruction  
   (d) Branch instructions

   answer: c — An instruction depending on the result of a previous instruction
   explanation: Best fit picks the smallest hole that is big enough. 100 KB and 200 KB are too small, so 300 KB is chosen. First fit and worst fit would both pick 500 KB.

31. **What is the primary advantage of instruction pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Reduced memory usage  
   (b) Increased throughput  
   (c) Simplified control unit  
   (d) Reduced instruction count

   answer: b — Increased throughput
   explanation: File attributes are name, type, location, size, protection, and time and date. Clock speed is a property of a processor.

32. **A processor with multiple pipelines that can execute more than one instruction per clock cycle is called a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Scalar processor  
   (b) Superscalar processor  
   (c) Microcontroller  
   (d) Co-processor

   answer: b — Superscalar processor
   explanation: A superscalar processor (for example Pentium or Pentium Pro) has multiple pipelines and issues more than one instruction per clock cycle.

33. **Which technique reduces data hazards in pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Paging  
   (b) Data forwarding (bypassing)  
   (c) Segmentation  
   (d) Virtual memory

   answer: b — Data forwarding (bypassing)
   explanation: Forwarding passes results directly between pipeline stages.

## Addressing Modes & Instruction Formats (30)

### Previous Year Questions (1)

1. **Which one is not an addressing mode?** *[49th Special BCS nipu bhai mcq 264]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Sequential

   answer: d — Sequential  
   explanation: Sequential is not an addressing mode, because it refers to the order of instruction execution rather than how an operand is accessed.

### Practice Questions (29)

1. **Which of the following instructions required 1-address space?** *[nipu bhai mcq 251]*  
   (a) 2050  
   (b) LDA 2010  
   (c) MOV 05  
   (d) INRA

   answer: d — INRA  
   explanation: INR A names a single register, so only one address specification is needed, which makes it a 1-address instruction.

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

   answer: b — 2 1 3  
   explanation: Regs[R4]+Regs[R3] uses registers (Register), adding the constant 3 is Immediate, and Mem[Regs[R1]] is Displacement, which gives A-2, B-1, C-3.

3. **The address mode in an instruction of the form ADD 05,06 is---** *[nipu bhai mcq 253]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

   answer: b — immediate  
   explanation: In ADD 05,06 the data is given directly in the instruction, so the mode is immediate.

4. **In a certain processor, a 2 byte Jump instruction is encountered at memory address 3010 H, the Jump instruction is in PC relative mode. The instruction is JMP-7 where-7 is signed byte. Determine the Branch Target Address** *[nipu bhai mcq 253]*  
   (a) 3005 H  
   (b) 3009 H  
   (c) 3003 H  
   (d) 3007 H

   answer: a — 3005 H  
   explanation: The 2-byte jump at 3010 H makes PC 3012 H, and adding the signed offset -7 gives 3012 H - 7 H = 3005 H.

5. **Relative Addressing Mode is used to write Position-independent code because** *[nipu bhai mcq 253]*  
   (a) The Code in this mode is easy to atomize.  
   (b) The Code in this mode is easy to relocate in the memory.  
   (c) The Code in this mode is easy to make resident.  
   (d) Code executes faster in this mode.

   answer: b — The Code in this mode is easy to relocate in the memory.  
   explanation: The address reference is relative to the current location rather than absolute, so such code is easy to relocate in memory.

6. **The immediate addressing modes can be used for——** *[nipu bhai mcq 253]*  
   1. Loading internal registers with initial value.
   2. Perform arithmetic or logical operation on immediate data.

   (a) Only 1  
   (b) Only 2  
   (c) Either 1 or 2  
   (d) Neither 1 nor 2

   answer: c — Either 1 or 2  
   explanation: Immediate addressing can load an internal register with an initial value as well as perform arithmetic or logical operations on immediate data, so either use is valid.

7. **Processor XYZ supports only the immediate and the direct addressing modes. Which of the following programming language data structures cannot be implemented on this processors?** *[nipu bhai mcq 253]*  
   1. Pointers
   2. Arrays
   3. Records

   (a) 1, 2 and 3  
   (b) 2 and 3  
   (c) 1 and 2  
   (d) Only 1

   answer: a — 1, 2 and 3  
   explanation: Pointers, arrays and records need indirect or indexed addressing, so a processor with only immediate and direct modes cannot implement them.

8. **The most relevant addressing mode to write position-independent codes is** *[nipu bhai mcq 254]*  
   (a) Direct mode  
   (b) Indirect mode  
   (c) Relative mode  
   (d) Indexed mode

   answer: c — Relative mode  
   explanation: Relative mode forms the effective address as PC plus a displacement, so it does not depend on absolute addresses and suits position-independent code.

9. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of a register?** *[nipu bhai mcq 254]*  
   (a) Absolute mode  
   (b) Indirect mode  
   (c) Immediate mode  
   (d) Index mode

   answer: d — Index mode  
   explanation: In index addressing the effective address is the address field plus the contents of an index register.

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

   answer: c — 2 3 1  
   explanation: A[I]=B[J] is indexed addressing, while[*A++] is auto increment and int temp = *x is indirect addressing, which gives 2 3 1.

11. **Assume that the memory is word addressable. The number of memory references for accessing the data in executing the program completely is** *[nipu bhai mcq 254]*  
   (a) 10  
   (b) 11  
   (c) 20  
   (d) 21

   answer: d — 21  
   explanation: The first instruction needs 1 reference, and the load and store inside the loop need 10 each, so 1 + 10 + 10 = 21 memory references.

12. **Assume that the memory is word addressable. After the execution of this program, the content of memory location 2010 is** *[nipu bhai mcq 254]*  
   (a) 100  
   (b) 102  
   (c) 101  
   (d) 110

   answer: a — 100  
   explanation: Register R3 holds memory location 2010 and its value is 100 at the end of the loop BNZ Loop.

13. **A CPU has 24-bit instructions. A program starts at address 300 (in decimal). Which one of the following is a legal program counter (all values in decimal)?** *[nipu bhai mcq 255]*  
   (a) 400  
   (b) 500  
   (c) 600  
   (d) 700

   answer: c — 600  
   explanation: Each instruction is 3 bytes long, so a legal program counter is 300 plus a multiple of 3; 600 qualifies as the next valid instruction address.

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

   answer: d — Memory location 1001 has value 20  
   explanation: Rs gets 1, LOAD makes Rd the value at 1001 which is 1, ADDI makes Rd 1001, and STOREI then stores 20 in memory location 1001.

15. **The addressing mode in an instruction of the form ADD 05, 06 is** *[nipu bhai mcq 255]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

   answer: b — immediate  
   explanation: In ADD 05, 06 the data is given directly in the instruction, so the mode is immediate.

16. **An instruction is stored at location 300 with its address field at location 301. The address field has the value 400. A processor register R₁ contains the number 200. The effective as if the addressing mode is Immediate:-** *[nipu bhai mcq 263]*  
   (a) 300  
   (b) 702  
   (c) 301  
   (d) None of these

   answer: c — 301  
   explanation: In immediate mode the data is the operand itself, stored at location 301, so the effective value is at address 301.

17. **(Use Previous question) Index with R₁ as the index register** *[nipu bhai mcq 263]*  
   (a) 30  
   (b) 700  
   (c) 600  
   (d) 301

   answer: c — 600  
   explanation: In index addressing the effective address is the address field plus the register value, so 400 + 200 = 600.

18. **Consider an (n + k) bit instruction with a k-bit opcode and single n-bit address. Then this instruction allow —— operations and —— addressable memory cells.** *[nipu bhai mcq 247]*  
   (a) 2$^k$ . 2$^{n+k}$  
   (b) 2$^{n+k}$, 2$^{n+k}$  
   (c) 2$^k$.2$^n$  
   (d) 2$^{n+k}$, 2$^{n+1}$

   answer: c — 2$^k$.2$^n$
   explanation: A k-bit opcode allows 2ᵏ operations and an n-bit address allows 2ⁿ memory cells.

19. **In assembly, what does the instruction ADD R1, R2, R3 do?** *[nipu bhai mcq 278]*  
   (a) Adds R1 to R2 and stores in R3  
   (b) Adds R2 and R3 and stores in R1  
   (c) Adds R1 and R3 and stores in R2  
   (d) Adds R2 to R3 and stores in R1

   answer: b — Adds R2 and R3 and stores in R1
   explanation: In three-address format, the first operand is the destination: R1 ← R2 + R3.

20. **Which of the following addressing method does the instruction, MOV AX,[BX] represent?** *[nipu bhai mcq 279]*  
   (a) register indirect addressing mode  
   (b) direct addressing mode  
   (c) register addressing mode  
   (d) register relative addressing mode

   answer: a — register indirect addressing mode
   explanation: [BX] means the operand's address is in a register, which is register indirect addressing.

21. **Which addressing mode uses actual data in the instruction?** *[nipu bhai mcq 268]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Register

   answer: a — Immediate  
   explanation: Immediate addressing mode stores the operand directly within the instruction.

22. **Which of the following addressing modes are suit able for program relocation at run time? (i) Absolute addressing (ii) Base addressing (iii) Relative addressing (iv) Indirect addressing** *[nipu bhai mcq 271]*  
   (a) (i) and (iv)  
   (b) (i) and (ii)  
   (c) (ii) and (iii)  
   (d) (i), (ii) and (iv)

   answer: c — (ii) and (iii)  
   explanation: Both base addressing and relative addressing modes are suitable.

23. **The addressing mode which makes use of in-direction pointers is ______** *[nipu bhai mcq 273]*  
   (a) Indirect addressing mode  
   (b) Index addressing mode  
   (c) Relative addressing mode  
   (d) Offset addressing mode

   answer: a — Indirect addressing mode  
   explanation: In this addressing mode, the value of the register serves as another memory location and hence we use pointers to get the data.

24. **______ addressing mode is most suitable to change the normal sequence of execution of instructions.** *[nipu bhai mcq 273]*  
   (a) Relative  
   (b) Indirect  
   (c) Index with Offset  
   (d) Immediate

   answer: a — Relative  
   explanation: The relative addressing mode is used for this since it directly updates the PC.

25. **The 8085 instruction MVI B, 45H (load the value 45H into register B) uses which addressing mode?** *[nipu bhai mcq clouditorg exam]*  
   (a) Direct  
   (b) Register  
   (c) Register indirect  
   (d) Immediate

   answer: d — Immediate
   explanation: The data (45H) is given inside the instruction itself, which is immediate addressing.

26. **The instruction LDA 3050H (load the accumulator with the content of memory location 3050H) uses:** *[nipu bhai mcq clouditorg exam]*  
   (a) Immediate addressing  
   (b) Direct addressing  
   (c) Implicit addressing  
   (d) Register addressing

   answer: b — Direct addressing
   explanation: The address of the operand (3050H) is written directly in the instruction, so this is direct (absolute) addressing.

27. **In the 8085 instruction MOV B, M, the memory address of the operand is taken from the HL register pair. This is:** *[nipu bhai mcq clouditorg exam]*  
   (a) Direct addressing  
   (b) Immediate addressing  
   (c) Register indirect addressing  
   (d) Implicit addressing

   answer: c — Register indirect addressing
   explanation: The operand is in memory, and its address is held in a register pair (HL), not in the instruction. That is register indirect addressing.

28. **Instructions such as RLC and RRC, which work only on the accumulator and need no operand address, use:** *[nipu bhai mcq clouditorg exam]*  
   (a) Implicit addressing  
   (b) Direct addressing  
   (c) Immediate addressing  
   (d) Register indirect addressing

   answer: a — Implicit addressing
   explanation: Instructions that operate on the accumulator by default, such as CMA, RAL, RAR, RLC and RRC, use implicit addressing.

29. **Which addressing mode uses a register to store the address of operand?** *[nipu bhai mcq clouditorg exam]*  
   (a) Immediate Addressing  
   (b) Register Addressing  
   (c) Register Indirect Addressing  
   (d) Direct Addressing

   answer: c — Register Indirect Addressing
   explanation: Register indirect uses register contents as memory address.

## Assembly Language & Machine Code (22)

### Previous Year Questions (4)

1. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) Absolute mode  
   b) Indirect mode  
   c) Immediate mode  
   d) Index mode

   answer: d — Index mode  
   explanation: Index (displacement) addressing adds a constant offset to a register's contents to form the effective address.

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

   answer: b — ax=FFF6 h and cx=0h  
   explanation: CX starts at 10, so the loop decrements AX ten times from 0 to -10, which is FFF6h in 16-bit two's complement, and LOOP leaves CX at 0.

3. **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
    a) MOV, AX, BX  
    b) MOV, AX, [BX]  
    c) MOV AX, 1000  
    d) MOV Ax, [BX+1000]  

    answer: c — MOV AX, 1000  
    explanation: The operand 1000 is a constant supplied in the instruction itself, which is immediate addressing.

3.1. **Consider the following relation-**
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
    **Which is the composite attribute in the “employee” relation?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)]*  
    a) age, ID  
    b) birth_date  
    c) name, address  
    d) name, age

    answer: c — name, address  
    explanation: Both name and address are composite attributes made of sub-parts.

4. **What is the difference between mnemonic codes & machine codes?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Machine codes are in shorthand English & Mnemonic codes are high level language  
   b. Machine codes are in Binary & Mnemonic codes are in shorthand English  
   c. Mnemonic codes are in Binary & Machine codes are in shorthand English  
   d. There is no difference

   answer: b — Machine codes are in Binary & Mnemonic codes are in shorthand English  
   explanation: The CPU executes binary machine code, and assembly mnemonics such as MOV and ADD are the readable shorthand an assembler translates into it.

### Practice Questions (18)

1. **Which assembly instruction loads data from memory into a register in a typical microprocessor?** *[nipu bhai mcq 274]*  
   (a) MOV  
   (b) STORE  
   (c) ADD  
   (d) JUMP

   answer: a — MOV
   explanation: MOV copies data from memory into a register (or vice versa).

2. **Which instruction sets the carry flag?** *[nipu bhai mcq 274]*  
   (a) CLC  
   (b) STC  
   (c) CLI  
   (d) STI

   answer: b — STC
   explanation: STC sets CF to 1, CLC clears it, and CLI/STI change IF.

3. **Which instruction is used to restart execution from a specific memory location in 8085?** *[nipu bhai mcq 276]*  
   (a) CALL  
   (b) JMP  
   (c) RST  
   (d) RET

   answer: c — RST
   explanation: RST n is a one-byte call that restarts execution at a fixed address (n × 8).

4. **Which instruction in 8086 is used to halt the CPU?** *[nipu bhai mcq 276]*  
   (a) JMP  
   (b) CALL  
   (c) HLT  
   (d) INT

   answer: c — HLT
   explanation: HLT stops the CPU until an interrupt or reset.

5. **In 8086, the MOV instruction is used for:** *[nipu bhai mcq 277]*  
   (a) Data transfer  
   (b) Arithmetic operation  
   (c) Logical operation  
   (d) Interrupt handling

   answer: a — Data transfer
   explanation: MOV is a data transfer instruction.

6. **Which instruction is used to load the effective address into a register?** *[nipu bhai mcq 277]*  
   (a) LEA  
   (b) LDS  
   (c) LES  
   (d) LDA

   answer: a — LEA
   explanation: LEA loads the effective address (offset) of the operand into a register.

7. **In 8086, which instruction is used to divide two numbers?** *[nipu bhai mcq 277]*  
   (a) DIV  
   (b) MUL  
   (c) IDIV  
   (d) IMUL

   answer: a — DIV
   explanation: DIV divides unsigned numbers (IDIV divides signed ones).

8. **Which instruction is used to multiply numbers in 8086?** *[nipu bhai mcq 277]*  
   (a) ADD  
   (b) MUL  
   (c) IMUL  
   (d) INC

   answer: b — MUL
   explanation: MUL multiplies unsigned numbers (IMUL signed ones); the book's key is MUL.

9. **Which of the following is a conditional jump instruction in 8086?** *[nipu bhai mcq 278]*  
   (a) JMP  
   (b) CALL  
   (c) JZ  
   (d) INT

   answer: c — JZ
   explanation: JZ jumps only when ZF = 1, so it is a conditional jump.

10. **The instruction RAL in 8085 performs:** *[nipu bhai mcq 278]*  
   (a) Rotate left without carry  
   (b) Rotate left through carry  
   (c) Rotate right through carry  
   (d) Rotate right without carry

   answer: b — Rotate left through carry
   explanation: RAL rotates the accumulator left through carry: CY goes into D0 and D7 goes into CY.

11. **Which instruction in assembly language can exchange the contents of two registers?** *[nipu bhai mcq 278]*  
   (a) MOV  
   (b) XCHG  
   (c) CMP  
   (d) ADD

   answer: b — XCHG
   explanation: XCHG swaps the contents of two operands.

12. **Which instruction is used to increment the contents of a register in assembly language?** *[nipu bhai mcq 278]*  
   (a) INC  
   (b) ADD  
   (c) MOV  
   (d) SUB

   answer: a — INC
   explanation: INC adds 1 to a register or memory.

13. **The instruction CALL in 8086 is used for:** *[nipu bhai mcq 278]*  
   (a) Looping  
   (b) Subroutine call  
   (c) Interrupt request  
   (d) Stack pointer initialization

   answer: b — Subroutine call
   explanation: CALL pushes the return address on the stack and jumps to a subroutine.

14. **RET instruction in 8086 is used for:** *[nipu bhai mcq 279]*  
   (a) Returning from an interrupt  
   (b) Returning from a subroutine  
   (c) Restarting execution  
   (d) Returning to DOS

   answer: b — Returning from a subroutine
   explanation: RET pops the return address from the stack and returns from the subroutine (IRET returns from an interrupt).

15. **The two facilities provided by the debugger is ______** *[nipu bhai mcq 274]*  
   (a) Trace points  
   (b) Break points  
   (c) Compile  
   (d) Both Trace and Break points

   answer: d — Both Trace and Break points  
   explanation: The debugger provides us with the two facilities to improve the checking of errors.

16. **What is the result of executing this MIPS instruction sequence?** *[nipu bhai mcq clouditorg exam]*  
   ```text
   lw $t0, 24($s4) , add $t1, $t0, $s1, sw $t1, 16($s4)
   ```
   (a) A[4] = A[6] - g  
   (b) A[4] =A[6] + g  
   (c) A[6] = A[4] + g  
   (d) A[4] =A[6] + 24

   answer: b — A[4] =A[6] + g
   explanation: RAID 1 is mirroring and duplexing. RAID 0 is striping without fault tolerance, and RAID 3 and RAID 5 use parity.

17. **Given that the array A is stored at base address in $s4 and each element is 4 bytes, what is the byte offset for A[4]?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8  
   (b) 16  
   (c) 12  
   (d) 24

   answer: b — 16
   explanation: The 8085 has six 8-bit general-purpose registers, B, C, D, E, H and L, arranged in the pairs BC, DE and HL.

18. **What is the purpose of the following instruction** *[nipu bhai mcq clouditorg exam]*  
   ```text
   lw $t0, 24($s4)
   ```
   (a) Load the base address of array A into $t0.  
   (b) Load the value of A[6] into $t0.  
   (c) Store the value at $t0 into memory.  
   (d) Add 24 to the value in $s4 and store in $t0.

   answer: b — Load the value of A[6] into $t0.
   explanation: RISC uses a simple instruction set, fixed-length instructions, simple addressing modes and many registers. The other options describe CISC.

## Interrupts & I/O (20)

### Previous Year Questions (3)

1. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265]*  
   (a) Interrupt caused by abnormal power condition  
   (b) Interrupt caused by performing a divide-by-zero operation  
   (c) Interrupt caused by completion of IO  
   (d) Interrupt caused by memory parity error

   answer: b — Interrupt caused by performing a divide-by-zero operation  
   explanation: A divide-by-zero error occurs inside the CPU during program execution, so it is an internal interrupt.

2. **A printer prints 400 characters per second. The printer uses interrupt-driven I/O and each character printed requires an interrupt that takes 50 microseconds. What percentage of the printer's CPU is available to do other work during printing? (Other overheads may be ignored.)** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265]*  
   (a) 98%  
   (b) 96%  
   (c) 4%  
   (d) 2%

   answer: a — 98%  
   explanation: The interrupts take 400 x 50 microseconds = 20 ms per second, so the CPU is free 980 ms, or 98%, of the time.

3. **Interrupt-driven I/O is preferred over polling because it:** *[49th Special BCS nipu bhai mcq 264]*  
   (a) reduces CPU idle time  
   (b) is slower  
   (c) uses more memory  
   (d) requires fewer devices

   answer: a — reduces CPU idle time  
   explanation: Interrupt-driven I/O lets the CPU do other work until the device signals, so it reduces CPU idle time compared with polling.

### Practice Questions (17)

1. **In case of vectored interrupt, interrupt vector means** *[nipu bhai mcq 252]*  
   (a) The branch information from the source which interrupts the system  
   (b) An address that points to a location in memory where the beginning address of the I/O service routine is stored  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  
   explanation: In vectored interrupt the interrupting source supplies the branch information, and in some computers this vector is an address pointing to where the I/O service routine begins in memory.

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

   answer: c — 1, 2, 3 and 4  
   explanation: The operation code of the IBM 370 I/O format specifies all of test I/O, test channel, store channel identification and halt device.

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

   answer: c — 1024  
   explanation: Instruction INC R3 occupies locations 1024-1031, so the return address 1024 is pushed onto the stack.

4. **A device employing INTA line for device interrupt puts the CALL instruction on the data bus while** *[nipu bhai mcq 255]*  
   (a) INTA is active  
   (b) HOLD is active  
   (c) READY is active  
   (d) None of these

   answer: b — HOLD is active  
   explanation: The book gives option (b), HOLD is active, as the answer.

5. **An interrupt that can be temporarily ignored by the counter is known as** *[nipu bhai mcq 255]*  
   (a) Vectored interrupt  
   (b) Non-maskable interrupt  
   (c) Maskable interrupt  
   (d) Low priority interrupt

   answer: c — Maskable interrupt  
   explanation: A maskable interrupt can be temporarily ignored by the processor, while a non-maskable one cannot.

6. **A hardware interrupt is** *[nipu bhai mcq 256]*  
   (a) Also called an internal interrupt  
   (b) Also called an external interrupt  
   (c) An I/O interrupt  
   (d) A clock interrupt

   answer: b — Also called an external interrupt  
   explanation: A hardware interrupt is generated by hardware devices when something unusual happens, so it is also called an external interrupt.

7. **What is signified by the term Direct Memory Access (DMA) ?** *[nipu bhai mcq 245]*  
   (a) A less efficient I/O mechanism than interrupts for single byte transfer operations.  
   (b) A class of multiprocessor computers.  
   (c) A mechanism used by the I/O system to bypass the memory management functions of an operating system.  
   (d) A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.

   answer: d — A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.
   explanation: For I/O, DMA is more efficient than programmed I/O because the CPU does not have to move each byte itself (this book's key).

8. **Which one is required while establishing the communication link between CPU and peripherals?** *[nipu bhai mcq 245]*  
   (a) Synchronization mechanism  
   (b) Conversion of signal values  
   (c) Operating modes  
   (d) All of these

   answer: d — All of these
   explanation: CPU–peripheral communication needs synchronization, signal conversion and operating modes all at once, so an interface is used.

9. **Which one is not a type of I/O channel?** *[nipu bhai mcq 246]*  
   (a) Multiplexer  
   (b) Selector  
   (c) Block-multiplexer  
   (d) None of these

   answer: d — None of these
   explanation: Multiplexer, selector and block-multiplexer are all types of I/O channel.

10. **The interrupt request that is independent of IF flag is** *[nipu bhai mcq 274]*  
   (a) NMI  
   (b) TRAP  
   (c) Divide by zero  
   (d) All of the mentioned

   answer: d — All of the mentioned
   explanation: IF masks only INTR; NMI, TRAP (single step) and divide-by-zero do not depend on IF.

11. **Which type of interrupts are triggered by external devices?** *[nipu bhai mcq 277]*  
   (a) Hardware interrupts  
   (b) Software interrupts  
   (c) Maskable interrupts  
   (d) Non-maskable interrupts

   answer: a — Hardware interrupts
   explanation: Interrupts raised by external devices on interrupt pins are hardware interrupts.

12. **Which of the following is a non-maskable interrupt in 8085?** *[nipu bhai mcq 277]*  
   (a) RST 5.5  
   (b) RST 7.5  
   (c) RST 6.5  
   (d) TRAP

   answer: d — TRAP
   explanation: TRAP is the 8085's non-maskable, highest-priority interrupt.

13. **Which interrupt type is used by the INT instruction in 8086?** *[nipu bhai mcq 277]*  
   (a) Software interrupt  
   (b) Hardware interrupt  
   (c) Non-maskable interrupt  
   (d) TRAP

   answer: a — Software interrupt
   explanation: The INT n instruction is a software interrupt.

14. **During DMA transfer, the DMA controller takes over the buses to manage the transfer** *[nipu bhai mcq 267]*  
   (a) Directly from CPU to memory  
   (b) Directly from memory to CPU  
   (c) Directly between the memory and registers  
   (d) Directly between the I/O device and memory

   answer: d — Directly between the I/O device and memory  
   explanation: DMA controller manages transfer between I/O device and memory.

15. **Which of the following is an input-output technique?** *[nipu bhai mcq 270]*  
   (a) Programmed I/O  
   (b) Interrupt I/O  
   (c) DMA  
   (d) All of these

   answer: d — All of these  
   explanation: Programmed I/O, Interrupt I/O, and Direct Memory Access (DMA) are I/O techniques.

16. **DMA stands for:** *[nipu bhai mcq 270]*  
   (a) Direct Memory Allocation  
   (b) Direct Memory Access  
   (c) Data Memory Access  
   (d) Dynamic Memory Allocation

   answer: b — Direct Memory Access  
   explanation: Direct Memory Access (DMA) allows peripherals to directly access memory without CPU intervention.

17. **Which of the following requires a device driver** *[nipu bhai mcq 271]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) Disk

   answer: d — Disk  
   explanation: Disk is the I/O device attached externally to the processor. Therefore, disk requires a device driver.

## Secondary Storage (HDD & Disk Organization) (20)

### Secondary Storage (HDD & Disk Organization) (19)

#### Previous Year Questions (14)

1. **Which interface is primarily used to connect an internal HDD or SSD to the motherboard?** *[Officer (IT) 2026 nipu bhai mcq 244]*  
   (a) USB  
   (b) HDMI  
   (c) SATA  
   (d) VGA

   answer: c — SATA

2. **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Vectors  
   (b) Clusters  
   (c) Sectors  
   (d) None of the above

   answer: c — Sectors  
   explanation: Each concentric track is divided into sectors, which are the smallest addressable blocks on the disk.

3. **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2³⁰ bytes  
   b) 2³³ bytes  
   c) 2²⁷ bytes  
   d) 2²⁰ bytes

   answer: a — 2³⁰ bytes  
   explanation: 32 × 128 × 256 × 1024 = 2⁵ × 2⁷ × 2⁸ × 2¹⁰ = 2³⁰ bytes.

4. **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (a) CD Rom  
   (b) Floppy  
   (c) Blue Ray disk  
   (d) Red Ray disk

   answer: c — Blue Ray disk  
   explanation: Blu-ray uses a shorter-wavelength blue laser, so it packs 25 GB per layer against a DVD's 4.7 GB.

5. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Senior Officer (IT) 2021 nipu bhai mcq 243]*  
   (a) They don't have actuator arms  
   (b) They use fast Electronic Memory  
   (c) They do not use 0/1 as a data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms

6. **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*  
   A) Settle time  
   B) Rotational delay  
   C) Waiting time  
   D) Seek time

   answer: D — Seek time  
   explanation: Moving the head arm to the right track is mechanical and slow, so seek time dominates disk access.

7. **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Peripherals  
   B) Control unit  
   C) AI unit  
   D) Backing store

   answer: D — Backing store  
   explanation: Backing store is the secondary storage outside the CPU that holds large volumes of data.

8. **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) data transfer time  
   B) response time  
   C) power consumption  
   D) shelf life

   answer: D — shelf life  
   explanation: Data transfer rate, response time and power consumption are measured performance characteristics; shelf life is about longevity in storage.

9. **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Formatted  
   B) Reformatted  
   C) Addressed  
   D) None

   answer: A — Formatted  
   explanation: Formatting lays down tracks, sectors and the file system structures the OS needs before any data can be written.

10. **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) Mechanical  
   B) Electrical  
   C) Electromagnetic  
   D) Laser

   answer: D — Laser  
   explanation: A CD is read by a laser that detects pits and lands on the reflective layer.

11. **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Tape  
   B) Hard Disk  
   C) Floppy Disk  
   D) All of them

   answer: D — All of them  
   explanation: Magnetic tape, hard disks and floppy disks all store data, so all three are storage devices.

12. **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Rotate the Disk  
   B) Read the disk  
   C) Load a program form the disk into the memory  
   D) Both B and C

   answer: D — Both B and C  
   explanation: The drive reads the data from the disk and loads programs from it into main memory; rotation is just a means to that end.

13. **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Removable hard disk cartridges  
   B) (Magneto-optical) disk  
   C) Flexible disks cartridges  
   D) All of them

   answer: D — All of them  
   explanation: Removable hard disk cartridges, magneto-optical disks and flexible disk cartridges can all be taken out and carried away.

14. **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Clusters  
   b. Sectors  
   c. Vectors  
   d. Heads

   answer: b — Sectors  
   explanation: Tracks are divided into sectors, the smallest unit the disk can read or write.

#### Practice Questions (5)

1. **In magnetic disks, data is organized on the platter in a concentric sets of rings called** *[nipu bhai mcq 224]*  
   (a) Sector  
   (b) Track  
   (c) Head  
   (d) Block

   answer: b — Track
   explanation: Concentric rings on a platter are tracks; tracks are divided into sectors.

2. **Which of the following is not a magnetic memory?** *[nipu bhai mcq 225]*  
   (a) Core  
   (b) Disk  
   (c) Flip-flop  
   (d) Tape

   answer: c — Flip-flop
   explanation: A flip-flop is a semiconductor (electronic) memory element, not a magnetic one.

3. **For a magnetic disk with concentric circular tracks, the seek latency is not linearly proportional to the seek distance due to** *[nipu bhai mcq 271]*  
   (a) non-uniform distribution of requests  
   (b) arm starting and stopping inertia  
   (c) higher capacity of tracks on the periphery of the platter  
   (d) use of unfair arm scheduling policies

   answer: b — arm starting and stopping inertia  
   explanation: Tracks on magnetic disks are concentric and seek latency from one sector to other which may or may not be in different tracks. This seek distance is not proportional to latency since the tracks at periphery have higher diameter, and hence higher capacity to store data.

4. **IDE stands for ______** *[nipu bhai mcq 273]*  
   (a) Integrated Device Electronics  
   (b) International Device Encoding  
   (c) Industrial Decoder Electronics  
   (d) International Decoder Encoder

   answer: a — Integrated Device Electronics  
   explanation: The IDE interface is used to connect the hard disk to the processor in most of the Pentium processors.

5. **A Hard disk with 4 disc platters normally has 8 surfaces and ...... read/write heads** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 4  
   (d) 8

   answer: d — 8
   explanation: One head per surface, so 8 heads.

### Off-topic / Misplaced Questions (1)

#### Previous Year Questions (1)

1. **Which of the following is used for manufacturing chips?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)]*  
   A) Control bus  
   B) Control unit  
   C) Parity unit  
   D) Semiconductor

   answer: D — Semiconductor  
   explanation: Chips are fabricated on silicon wafers, a semiconductor material.

## Control Unit & Microprogramming (18)

### Practice Questions (18)

1. **Programming that actually controls the path of the data within the computer is called** *[nipu bhai mcq 256]*  
   (a) micro programming  
   (b) system programming  
   (c) assemble language  
   (d) machine language programming

   answer: a — micro programming  
   explanation: Microprogramming is the programming that controls the path of data inside the computer.

2. **The control signal indicates** *[nipu bhai mcq 256]*  
   (a) whether a data is read into or written out to memory  
   (b) whether CPU is accessing memory of input/output device  
   (c) whether input/output device or memory is ready to transfer data  
   (d) All of the above

   answer: d — All of the above  
   explanation: Control signals indicate whether data is read or written, whether memory or I/O is being accessed and whether a device is ready, so all of the above are correct.

3. **The ____ unit is often known as the computer system's nerve center.** *[nipu bhai mcq 256]*  
   (a) Input unit  
   (b) Output unit  
   (c) Arithmetic and logic unit  
   (d) Control unit

   answer: d — Control unit  
   explanation: The control unit directs and coordinates every operation of the computer, which is why it is called the nerve center.

4. **Halt operation comes under——** *[nipu bhai mcq 257]*  
   (a) Data transfer  
   (b) Control transfer  
   (c) Conversion  
   (d) I/O transfer

   answer: b — Control transfer  
   explanation: Halt is a control transfer operation because it changes the normal flow of instruction execution.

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

   answer: d — None of these  
   explanation: Horizontal microinstructions have long formats, express a high degree of parallelism and use little encoding, so none of the listed attributes is correct.

6. **The above circuit represents** *[nipu bhai mcq 258]*  
   1. Hard-wired control unit
   2. Micro programmed control unit

   (a) Only 1  
   (b) Only 1  
   (c) Both 1 and 2  
   (d) Either 1 or 2

   answer: c — Both 1 and 2  
   explanation: A control unit that uses a PLA can be built as either hard-wired or microprogrammed, so both 1 and 2 are valid.

7. **A micro programmed control unit** *[nipu bhai mcq 258]*  
   (a) Is faster than a hard-wired control unit.  
   (b) Facilitates easy implementation of new instructions.  
   (c) is useful when very small programs are to be run.  
   (d) Usually refers to the control unit of a microprocessor.

   answer: b — Facilitates easy implementation of new instructions.  
   explanation: A micro-programmed control unit makes it easy to implement new instructions compared with a hard-wired unit.

8. **The microinstructions stored in the control memory of a processor have a width of 26 bits. Each microinstruction is divided into three fields: a micro-operation field of 13 bits, a next address field (X), and a MUX select field (Y). There are 8 status bits in the inputs of the MUX. How many bits are there in the X and Y fields, and what is the size of the control memory in number of words?** *[nipu bhai mcq 258]*  
   (a) 10, 3, 1024  
   (b) 8, 5, 256  
   (c) 5, 8, 2048  
   (d) 10, 3, 512

   answer: a — 10, 3, 1024  
   explanation: Eight status inputs need 3 select bits (2^3 = 8), so Y is 3 bits and X is 13 - 3 = 10 bits, giving a control memory of 2^10 = 1024 words.

9. **Horizontal microprogramming** *[nipu bhai mcq 258]*  
   (a) Does not require use of signal decodes.  
   (b) Results in larger sized micro-instructions than vertical micro-programming.  
   (c) Uses one bit for each control signal.  
   (d) All of these

   answer: d — All of these  
   explanation: Horizontal microprogramming needs no signal decoders, gives larger microinstructions and uses one bit per control signal, so all the statements are true.

10. **Which of the following units is used to superwise each instruction in the CPU?** *[nipu bhai mcq 258]*  
   (a) Control logic unit  
   (b) Accumulator  
   (c) ALU  
   (d) Control register

   answer: a — Control logic unit  
   explanation: The control logic unit supervises the execution of each instruction in the CPU.

11. **Which of the following units is responsible for coordinating various operations using timing signals?** *[nipu bhai mcq 258]*  
   (a) ALU  
   (b) control unit  
   (c) Memory unit  
   (d) 1/O unit

   answer: b — control unit  
   explanation: The control unit coordinates the various operations of the computer using timing signals.

12. **A—— is required to translate such microprogram into executable programs that can be stored in the control memory in micro- programming.** *[nipu bhai mcq 261]*  
   (a) Micro assembler  
   (b) Micro compiler  
   (c) Microprogrammed CPU  
   (d) Microprogrammed counter

   answer: a — Micro assembler  
   explanation: A micro assembler translates a microprogram into executable form that can be stored in the control memory.

13. **The program controllers for digital computers work** *[nipu bhai mcq 225]*  
   (a) Synchronously  
   (b) Asynchronously  
   (c) At random  
   (d) Progressively

   answer: a — Synchronously
   explanation: Program controllers in digital computers work synchronously with the clock.

14. **The control unit is responsible for:** *[nipu bhai mcq 268]*  
   (a) Performing arithmetic  
   (b) Storing data  
   (c) Directing data flow and execution  
   (d) Holding instructions

   answer: c — Directing data flow and execution  
   explanation: Control Unit coordinates and directs the operations of CPU components.

15. **Which organization of control unit uses hardwired control signals?** *[nipu bhai mcq 269]*  
   (a) Hardwired control unit  
   (b) Microprogrammed control unit  
   (c) Both  
   (d) None

   answer: a — Hardwired control unit  
   explanation: Hardwired control units use fixed logic circuits to generate control signals.

16. **Microprogramming is stored in:** *[nipu bhai mcq 269]*  
   (a) RAM  
   (b) ROM  
   (c) Registers  
   (d) Cache

   answer: b — ROM  
   explanation: Microprogramming is stored in ROM to define control signals for each instruction.

17. **Which is not a type of micro-operation?** *[nipu bhai mcq 270]*  
   (a) Arithmetic  
   (b) Control  
   (c) Logical  
   (d) Data transfer

   answer: b — Control  
   explanation: Micro-operations include Arithmetic, Logical, and Data transfer operations.

18. **What is the main function of the Control Unit in a computer?** *[nipu bhai mcq 271]*  
   (a) To execute instructions  
   (b) To transfer data between input and output devices  
   (c) To perform arithmetic operations  
   (d) To store data

   answer: a — To execute instructions  
   explanation: The Control Unit directs the CPU's operation by fetching, decoding, and executing instructions. ✓ The Control Unit (CU) manages and coordinates the activities of the computer. ✓ Its main function is to fetch, decode, and direct the execution of instructions. ✓ It does not itself perform arithmetic or logic (that's the job of the ALU). ✓ It does not primarily store data (that's the role of Memory). ✓ It does not handle raw data transfer between I/O devices directly (I/O controllers handle that).

## RAID & Storage Architecture (12)

### Previous Year Questions (10)

1. **Which RAID level provides fault tolerance through disk mirroring without parity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAID 0  
   B) RAID 1  
   C) RAID 5  
   D) RAID 10

   answer: B — RAID 1  
   explanation: RAID 1 writes duplicate data to mirrored disks. It provides redundancy without parity.

2. **A server has four 2 TB disks configured in RAID 10. What is the approximate usable capacity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 8 TB  
   B) 4 TB  
   C) 6 TB  
   D) 2 TB

   answer: B — 4 TB  
   explanation: RAID 10 mirrors data and stripes across mirrored pairs; with four equal disks, usable capacity is approximately half the raw capacity: 4 TB.

3. **Which of the following in the RAID configuration for achieving the highest-speed disk access at the cost I reliability?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 364]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID S  
   (d) RAID 6

   answer: a — RAID 0  
   explanation: RAID 0 uses striping without parity or redundancy, providing maximum speed but no fault tolerance. If one disk fails, all data is lost.

4. **Which of the following RAID levels allows data recovery if one disk fails?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: b — RAID 1  
   explanation: RAID 1 uses disk mirroring; so, if one disk fails, data can be recovered from the mirrored disk.

5. **Which of the following correctly describes RAID 5?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq 374]*  
   (a) Bit-level striping with a dedicated parity disk  
   (b) Block-level striping with a dedicated parity disk  
   (c) Block-level striping with distributed parity disks  
   (d) Byte-level striping with a dedicated parity disk

   answer: c — Block-level striping with distributed parity disks  
   explanation: RAID 5 uses block-level striping and distributes parity information across all disks, providing both fault tolerance and good performance.

6. **Which RAID level creates a mirror of all disks for storing data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) RAID Level 0  
   b) RAID Level 1  
   c) RAID Level 2  
   d) RAID Level 3

   answer: b — RAID Level 1  
   explanation: RAID 1 writes the same data to two drives, so one is an exact mirror of the other.

7. **The fastest read/write time and most efficient data storage of any disk array type is:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) RAID-0  
   b) RAID-1  
   c) RAID-2  
   d) RAID-3

   answer: a — RAID-0  
   explanation: RAID 0 stripes data across all drives with no parity or mirroring, giving the fastest access and 100% capacity use — but no redundancy.

8. **How does RAID provide data protection?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Using either data mirroring or parity  
   b) Using either data mirroring or striping  
   c) Using high quality disk drives  
   d) Using dedicated data protection hardware

   answer: a — Using either data mirroring or parity  
   explanation: Redundancy comes either from keeping a duplicate copy (mirroring) or from parity blocks that let a lost drive be rebuilt.

9. **Why RAID is used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Improve performance  
   b) Reduce Cost  
   c) Both a & b  
   d) None

   answer: c — Both a & b  
   explanation: Striping spreads I/O across several spindles for speed, and the array is built from many inexpensive disks rather than one costly high-end drive.

10. **What is the name of below RAID?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) RAID 0+1  
   b) RAID 1+0  
   c) RAID 01  
   d) RAID 10

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

### Practice Questions (2)

1. **Which RAID level provides fault tolerance and striping without parity?** *[nipu bhai mcq 374]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: b — RAID 1  
   explanation: - RAID 0 → striping only (no fault tolerance)
   - RAID 1 → mirroring (fault tolerant)  
   - RAID 5/6 → parity-based

2. **Which of the following is the RAID configuration for achieving the highest-speed disk access at the cost of reliability?** *[nipu bhai mcq clouditorg exam]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: a — RAID 0
   explanation: RAID 0 uses striping without parity or redundancy, providing maximum speed but no fault tolerance. If one disk fails, all data is lost.
