<!-- TOC START -->
**Table of Contents** — 9 subtopics · 153 questions

- [CPU & Registers (57)](#cpu--registers-57)
  - [CPU Architecture, ALU & Registers (35)](#cpu-architecture-alu--registers-35)
  - [Bus Architecture & Interfaces (13)](#bus-architecture--interfaces-13)
  - [Processor Generations & RISC vs CISC (9)](#processor-generations--risc-vs-cisc-9)
- [Memory Hierarchy (50)](#memory-hierarchy-50)
  - [Memory Hierarchy (47)](#memory-hierarchy-47)
  - [Off-topic / Misplaced Questions (3)](#off-topic--misplaced-questions-3)
- [Secondary Storage (HDD & Disk Organization) (16)](#secondary-storage-hdd--disk-organization-16)
  - [Secondary Storage (HDD & Disk Organization) (15)](#secondary-storage-hdd--disk-organization-15)
  - [Off-topic / Misplaced Questions (1)](#off-topic--misplaced-questions-1)
- [RAID & Storage Architecture (13)](#raid--storage-architecture-13)
- [Assembly Language & Machine Code (6)](#assembly-language--machine-code-6)
- [Interrupts & I/O (6)](#interrupts--io-6)
- [Intel 8085 & 8086 Microprocessors (3)](#intel-8085--8086-microprocessors-3)
- [Addressing Modes & Instruction Formats (1)](#addressing-modes--instruction-formats-1)
- [Parallel Processing & Pipelining (1)](#parallel-processing--pipelining-1)

<!-- TOC END -->

---

## CPU & Registers (57)

### CPU Architecture, ALU & Registers (35)

1. **Which technology allows a processor to execute multiple threads simultaneously within one physical core?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAID  
   B) Hyper-Threading  
   C) Virtual memory  
   D) Overclocking

   answer: B — Hyper-Threading  
   explanation: Intel Hyper-Threading allows one physical core to handle more than one software thread at a time.

2. **Communication between processors using a common system bus and common memory takes place in ______** *[nipu bhai mcq 278], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) loosely coupled system  
   (b) tightly coupled system  
   (c) tightly and loosely coupled system  
   (d) none of the mentioned

   answer: b — tightly coupled system
   explanation: In a tightly coupled multiprocessor, processors share a common system bus and memory and communicate through it.

3. **During which specific CPU operational phase does the Program Counter (PC) copy its contents over to the Memory Address Register (MAR)?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Execution Cycle  
   (b) Fetch Cycle  
   (c) Decode Cycle  
   (d) Reset Sequence

   answer: b — Fetch Cycle  
   explanation: a Execution Cycle → Decoded instruction অনুযায়ী actual operation সম্পন্ন হয়। (b) Fetch Cycle → PC-এর address MAR-এ copy হয়, তারপর সেই address থেকে instruction memory থেকে fetch করা হয়। (c) Decode Cycle → CPU fetched instruction-এর meaning/operation decode করে। (d) Reset Sequence → CPU reset হলে initial state-এ ফিরে যায় এবং execution শুরু করার জন্য প্রস্তুত হয়।

4. **Which of the following devices is NOT a computer peripheral?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

   answer: c — CPU  
   explanation: The CPU is the processing unit of the computer, not a peripheral device.

5. **Context switching occurs in:** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) Compiler  
   (b) Memory  
   (c) CPU  
   (d) I/O device

   answer: c — CPU  
   explanation: Context switching happens in the CPU when it saves and restores process states to switch between processes.

6. **Which component is often referred to as the "brain" of the computer?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Hard Drive  
   (b) Central Processing Unit (CPU)  
   (c) RAM  
   (d) Power Supply Unit

   answer: b — Central Processing Unit (CPU)  
   explanation: The CPU performs the calculations, logical operations and control tasks, so it is called the brain of the computer.

7. **In a CPU, which of the following is a special register that contains the address of the next instruction to be fetched?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) Accumulator  
   (b) Index register  
   (c) Instruction register  
   (d) Program counter

   answer: d — Program counter  
   explanation: The register that stores the address of the next instruction is the **Program Counter (PC)**.

   - Accumulator → holds operands/results of arithmetic operations
   - Index register → used for addressing (e.g. array indexing)
   - Instruction register → holds the *current* instruction being decoded/executed
   - Program counter → holds the address of the *next* instruction

8. **Von-Neumann architecture uses memory for data and instructions.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) separate  
   (b) same  
   (c) no  
   (d) None of the above

   answer: b — same  
   explanation: Von Neumann architecture keeps programs and data in the same memory, reached over one bus — which is also the cause of the von Neumann bottleneck. Harvard architecture is the one with separate memories.

9. **Which of the following is not a main component of a CPU?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Control unit  
   (b) ALU  
   (c) Cache  
   (d) Registers

   answer: c — Cache  
   explanation: Main CPU components: 1. Control Unit (CU) 2. ALU

10. **The execution time (in sec) to execute $10^9$ instructions with CPI 2 and clock frequency = 1GHz is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 0.5  
   (b) 1  
   (c) 2  
   (d) 3

   answer: c — 2  
   explanation: A 1 GHz clock has a cycle time of 1 ns. With CPI 2, each instruction takes 2 ns, so 10⁹ instructions take 10⁹ × 2 × 10⁻⁹ = 2 seconds.

11. **Which of the following is temporary storage used to hold data that is used for arithmetic and logical operations and storing its results?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) ALU  
   (b) PC (Program counter)  
   (c) Accumulator  
   (d) IR (Instruction Register)

   answer: c — Accumulator  
   explanation: The accumulator holds one operand for the ALU and receives the result of the arithmetic or logic operation.

12. **______ are used to quickly accept, store and transfer data and instructions that are being used immediately by the CPU.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Graphics  
   (খ) RAMs  
   (গ) Caches  
   (ঘ) Registers

   answer: ঘ — Registers  
   explanation: Registers are the fastest storage, sitting inside the CPU to hold the data and instructions in immediate use.

13. **Which feature is not applicable for memory mapped I/O?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Device registers can be accessed with any instructions  
   b) System memory address space is used up for ports  
   c) New instructions are required to access the device registers  
   d) Arithmetic and logical operation can be performed directly on data

   answer: c — New instructions are required to access the device registers  
   explanation: Memory-mapped I/O uses ordinary load and store instructions; needing special IN/OUT instructions is the mark of isolated (port-mapped) I/O.

14. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Memory address registers  
   b) Instruction register  
   c) Memory data stores  
   d) Program counter

   answer: b — Instruction register  
   explanation: During fetch the word at the address in the PC is brought in and placed in the instruction register for decoding.

15. **Which one is not the flag of the 8086 Microprocessor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Carry Flag  
   b) Parity Flag  
   c) Zero Flag  
   d) State Plag

   answer: d — State Plag  
   explanation: The 8086 has carry, parity, auxiliary carry, zero, sign, trap, interrupt, direction and overflow flags — there is no "state flag".

16. **In a memory-mapped I/O system, which one is not present?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. LDA  
   B. IN  
   C. ADD  
   D. OUT

   answer: B — IN  
   explanation: Memory-mapped I/O uses ordinary memory instructions, so the dedicated IN and OUT port instructions are not used (option D is equally absent).

17. **Which is not pipeline hazard?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Resource hazard  
   b) Control hazard  
   c) Address hazard  
   d) Data hazard

   answer: c — Address hazard  
   explanation: The three pipeline hazards are structural (resource), data and control; there is no address hazard.

18. **The processor reads an instruction from memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Interpret instruction  
   b) Fetch instruction  
   c) Read instruction  
   d) Fetch data

   answer: b — Fetch instruction  
   explanation: Fetch is the first step of the instruction cycle, bringing the instruction from memory into the CPU.

19. **Microprocessor reference that are available in the cache are called ________:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Cache hits  
   b) Cache line  
   c) Cache memory  
   d) All of these

   answer: a — Cache hits  
   explanation: A cache hit is a reference that is found in the cache; a miss forces a slower fetch from main memory.

20. **Microprocessor এর কোন অংশে ALU থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   A) Fetch unit  
   B) Control Unit  
   C) Processing Unit  
   D) Flags Unit

   answer: C — Processing Unit  
   explanation: The ALU sits in the execution or processing unit, where the actual arithmetic and logic work is done.

21. **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) Multiplication  
   B) Bitwise OR  
   C) Addition  
   D) Division

   answer: B — Bitwise OR  
   explanation: A bitwise OR needs no carry propagation, so it completes in a single cycle faster than addition, multiplication or division.

22. **Sequence Control Register আর কি নামে পরিচিত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 482], [nipu bhai mcq clouditorg exam]*  
   A) Program Counter  
   B) Instruction Counter  
   C) Sequence Register  
   D) Controlling Register

   answer: A — Program Counter  
   explanation: The program counter holds the address of the next instruction, so it is also called the sequence control register or instruction pointer.

23. **Suppose, the operating clock frequency of a typical CPU is 700 MHz and the number of clocks required for execution of three different instruction types are 4, 8, and 10. If the corresponding appearance rate of the instructions are 30%, 60% and 10%, respectively, how many MIPS does this CPU perform?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   a) 10  
   b) 50  
   c) 70  
   d) 100

   answer: d — 100  
   explanation: Average CPI = 0.3×4 + 0.6×8 + 0.1×10 = 7, so MIPS = 700×10⁶ ÷ 7 ÷ 10⁶ = 100.

24. **A hardware device that is capable of executing a sequence of instructions is known as:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) CPU  
   B) ALU  
   C) CU  
   D) Processor

   answer: D — Processor  
   explanation: A processor is any hardware unit that executes a stored sequence of instructions; the CPU is the main processor of a computer.

25. **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 14  
   D) 16

   answer: D — 16  
   explanation: The 8086 is a 16-bit processor with 16-bit general purpose registers.

26. **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) লেবেল  
   B) সোর্স  
   C) Opcode  
   D) ডেস্টিনেশন

   answer: C — Opcode  
   explanation: MOV names the operation, so it is the opcode; AX is the destination operand and BX the source, with START as the label.

27. **Register circuit is not use in-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Digital clocks  
   B) Components  
   C) RAM  
   D) Amplifier

   answer: D — Amplifier  
   explanation: An amplifier is an analog circuit; registers are digital storage used in clocks, counters and RAM.

28. **CPU fetches the instruction from memory according to value of-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) Program counter  
   B) status register  
   C) instruction register  
   D) program status word

   answer: A — Program counter  
   explanation: The program counter holds the address of the next instruction, and the CPU fetches from that address.

29. **ALU stores the computed result immediately in** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   A) Memory Address registers  
   B) PC  
   C) General registers  
   D) Accumulator

   answer: D — Accumulator  
   explanation: The ALU writes its result straight back into the accumulator register.

30. **The word length of a computer is measured in-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Bytes  
   B) Millimeters  
   C) Metes  
   D) Bits

   answer: D — Bits  
   explanation: Word length is how many bits the CPU handles at once — 32-bit or 64-bit, for example.

31. **Central Processing Unit is combination of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Control Storage  
   B) Control and output unit  
   C) Arithmetic Logic and Input Unit  
   D) Arithmetic logic and control unit

   answer: D — Arithmetic logic and control unit  
   explanation: The CPU consists of the ALU, the control unit and its registers.

32. **The control unit of a microprocessor-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) Stores data in the memory  
   B) accepts input data from keyboard  
   C) Performs arithmetic/logic function  
   D) None of the above

   answer: D — None of the above  
   explanation: The control unit fetches, decodes and directs — it does not store data, take keyboard input or do the arithmetic, which is the ALU's job.

33. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS nipu bhai mcq 264]*  
   (a) Accumulator  
   (b) Flags  
   (c) Stack Pointer (SP)  
   (d) Program Counter (PC)

   answer: d — Program Counter (PC)  
   explanation: The Program Counter holds the memory address of the next instruction to be executed.

34. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Accumulator  
   (b) Flags  
   (c) SP  
   (d) PC

   answer: d — PC  
   explanation: PC - Pointer Counter register in a CPU points to the next instruction to execution.

35. **The register SP in a microprocessor:** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) points to the first instruction  
   (b) Points to the top of the stack  
   (c) holds the base address of the memory  
   (d) Holds the I/O port address

   answer: b — Points to the top of the stack  
   explanation: SP (Stack Pointer) is a special register in a microprocessor. It stores the address of the top of the stack in memory. On a push, SP moves to the new top; on a pop, SP moves to the next item.

### Bus Architecture & Interfaces (13)

1. **Which bus is primarily used to connect high-speed expansion devices such as GPUs?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SATA  
   B) USB  
   C) PCIe  
   D) IDE

   answer: C — PCIe  
   explanation: PCI Express is the high-speed serial expansion interface used by GPUs and many other expansion devices.

2. **How many address lines are multiplexed with the data lines in Intel 8086?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 8  
   (b) 32  
   (c) 64  
   (d) 16

   answer: a — 8  
   explanation: The book keys 8 address lines. NOTE: that figure belongs to the 8085, where AD0–AD7 are multiplexed with the data bus; in the 8086 the lower sixteen lines AD0–AD15 are the multiplexed ones, so the key should be checked against the original paper.

3. **The address bus flow in——** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Unidirectional  
   b) Bidirectional  
   c) Multidirectional  
   d) Circular

   answer: a — Unidirectional  
   explanation: Addresses only travel from the CPU out to memory and I/O, so the address bus carries traffic one way.

4. **Communication path between a computer microprocessor and main memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) System bus  
   b) ISA bus  
   c) PCI bus  
   d) Local bus

   answer: a — System bus  
   explanation: The system bus — address, data and control lines together — links the processor to main memory.

5. **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) 8-bit  
   B) 16-bit  
   C) 20-bit  
   D) 32-bit

   answer: C — 20-bit  
   explanation: The 8086 has a 20-bit address bus, giving 2²⁰ = 1 MB of addressable memory.

6. **What is the Address bit for an 8-bit Microprocessor?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 16  
   D) None

   answer: C — 16  
   explanation: 8-bit microprocessors such as the 8085 carry a 16-bit address bus, addressing 64 KB.

7. **Physical connection between Microprocessor Memory and other parts is called-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) Address bus  
   B) Data Bus  
   C) path  
   D) Hub

   answer: B — Data Bus  
   explanation: The bus is the physical set of lines joining processor, memory and peripherals, and the data bus carries the actual information between them. 

8. **USB stands for-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Universal Serial Bus  
   B) Universal Series Bus  
   C) Universal Serial Bits  
   D) Universal Series Bits

   answer: A — Universal Serial Bus  
   explanation: USB is the Universal Serial Bus standard for connecting peripherals.

9. **A single communication system that transfers and connects the data between major components inside a computer is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Address Bus  
   B) Data Bus  
   C) System Bus  
   D) Control Bus

   answer: C — System Bus  
   explanation: The system bus bundles the address, data and control lines that connect all the major components.

10. **Which bus used to connect the monitor to the CPU?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   A) PCI bus  
   B) STE bus  
   C) Memory bus  
   D) SCSI bus

   answer: A — PCI bus  
   explanation: The graphics card that drives the monitor plugs into the PCI (or PCIe) expansion bus.

11. **What does the term SCSI stand for?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Small Computer Software Interface  
   (b) Small Computer System Interface  
   (c) Small Computer Storage Interface  
   (d) Small Computer Storage Interface

   answer: b — Small Computer System Interface  
   explanation: **SCSI** (pronounced "scuzzy") stands for **Small Computer System Interface**. It is a set of standards for connecting and transferring data between computers and devices such as hard disks, tape drives and scanners.

12. **Intel 8086 (16-bit) microprocessor has a —— bit address bus.** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) 8  
   (b) 16  
   (c) 20  
   (d) 32

   answer: c — 20  
   explanation: Intel 8086 is a 16 bit microprocessor has a 20 bit address line, 16 bit external data bus. The address bus is used by the CPU to tell memory: "I want to access this particular memory location." The more address bits a processor has, the more memory locations it can identify. The Intel 8086 is a 16-bit processor, but its address bus is 20 bits. With 20 address bits, it can address: 220 = 1 MB of memory.

13. **A 16-bit address bus can address a maximum of KB memory.** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) 16  
   (b) 32  
   (c) 64  
   (d) 128

   answer: c — 64  
   explanation: A 16-bit address bus can generate 2¹⁶ = 65,536 unique addresses. If each address stores 1 byte, then: 65,536 bytes = 64 KB

### Processor Generations & RISC vs CISC (9)

1. **Which of the following is NOT a feature of modern microprocessors?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) Multi-core architecture  
   (b) Cache memory support  
   (c) Parallel processing capability  
   (d) Mechanical storage of instructions

   answer: d — Mechanical storage of instructions  
   explanation: Modern microprocessors are purely electronic semiconductor devices. They rely on electronic storage (such as transistors and registers) rather than mechanical parts to store and process instructions. \*\*Here is why the other options are features of modern microprocessors:\*\* ▪ Multi-core architecture: Modern chips combine multiple processing units (cores) onto a single integrated circuit to handle more work. ▪ Cache memory support: High-speed internal memory (L1, L2, L3 cache) is built directly into the processor to give it ultra-fast access to frequently used data. ▪ Parallel processing capability: Microprocessors can execute multiple instructions or tasks simultaneously to boost overall performance.

2. **Intel 4004, the first microprocessor (introduced in 1971), was a:** *[nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) 4-bit processor  
   (b) 8-bit processor  
   (c) 16-bit processor  
   (d) 32-bit processor

   answer: a — 4-bit processor
   explanation: The first-generation Intel 4004 was a 4-bit processor on a single chip that could do simple arithmetic and logic operations.

3. **Which of the following is a computer architecture in which a processor executes the same instruction on multiple data?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) MIMD  
   (b) MISD  
   (c) SIMD  
   (d) SISD

   answer: c — SIMD  
   explanation: SIMD applies a single instruction to multiple data items at the same time.

4. **Ice Lake CPU is intel’s code name for the processor of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 11^{\text{th}} generation  
   b) 8^{\text{th}} generation  
   c) 9^{\text{th}} generation  
   d) 10^{\text{th}} generation

   answer: d — 10th generation  
   explanation: Ice Lake is Intel's 10th generation Core microarchitecture, built on the 10 nm process.

5. **In core i7-8650U processor, here U means:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Ultra low power  
   b) Ultra high power  
   c) Upgrade version  
   d) Upgrade processor

   answer: a — Ultra low power  
   explanation: The U suffix marks a mobile chip tuned for ultra-low power and long battery life.

6. **Which one is the 7$^{th}$ Generation intel processor?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   A) Intel core i7-9850HL  
   B) Intel core i5-7200U  
   C) Intel core i5-9400H  
   D) Intel core i9-10900K

   answer: B — Intel core i5-7200U  
   explanation: The first digit after the dash gives the generation, so 7200U is 7th generation (Kaby Lake).

7. **Compared to CISC and RISC, processors (at the same clock) are -----** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   A) Faster  
   B) slower  
   C) similar  
   D) undefined

   answer: A — Faster  
   explanation: RISC uses simple fixed-length instructions that mostly complete in one cycle, so at the same clock it outruns CISC.

8. **At the same clock speed compared to CISC, RISC processor works ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*  
   a. faster  
   b. Slower  
   c. at same speed  
   d. none

   answer: a — faster  
   explanation: RISC instructions are simple and mostly single-cycle, and its pipeline is easier to keep full, so it is faster at equal clock speed.

9. **Intel 8085 microprocessor is a ______ bit microprocessor.** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) 8  
   (b) 16  
   (c) 32  
   (d) 64

   answer: a — 8  
   explanation: The Intel 8085 is an 8-bit microprocessor because: It processes 8 bits of data at a time. Its data bus width is 8 bits.

## Memory Hierarchy (50)

### Memory Hierarchy (47)

1. **Which memory type is commonly used in servers to detect and correct memory errors?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SRAM  
   B) SDRAM  
   C) ECC RAM  
   D) VRAM

   answer: C — ECC RAM  
   explanation: Error-Correcting Code memory detects and corrects certain memory errors, improving reliability.

2. **Which of the following is the fastest storage location?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) L2 cache  
   (b) CPU register  
   (c) RAM  
   (d) Hard disk

   answer: b — CPU register  
   explanation: CPU registers are the fastest because they are built directly inside the CPU core, allowing the processor to access data almost instantaneously. The complete speed hierarchy from fastest to slowest is exactly as follows: Registers > L1 Cache > L2 Cache > L3 Cache > RAM (Main Memory) > Secondary Storage (Hard disk/SSD).

3. **Which cache mapping technique allows a main-memory block to be placed in any cache line?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) Direct mapping  
   (b) Set-associative mapping  
   (c) Fully associative map  
   (d) Fixed mapping

   answer: c — Fully associative map  
   explanation: In Fully Associative Mapping, any block of main memory can be placed in any available cache line. There are three main cache mapping techniques: i. Direct Mapping: Each memory block maps to only one specific cache line. ii. Fully Associative Mapping: A memory block can be placed in any cache line. iii. Set-Associative Mapping: A memory block can be placed in any cache line within a specific set.

4. **Which type of memory is generally the fastest among the following?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Hard disk  
   (b) RAM  
   (c) L3 cache  
   (d) CPU registers

   answer: d — CPU registers  
   explanation: \*\*CPU registers\*\* are the fastest because they are built directly inside the CPU core, allowing the processor to access data almost instantaneously. The complete speed hierarchy from fastest to slowest is exactly as follows: Registers \> L1 Cache \> L2 Cache \> L3 Cache \> RAM (Main Memory) \> Secondary Storage.

5. **The dirty bit(D) is set, before which operation is carried out** *[nipu bhai mcq 274], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) write  
   (b) read  
   (c) initialization  
   (d) none of the mentioned

   answer: a — write
   explanation: The dirty bit is set when a cache block is written (changed), so the block is written back to memory when replaced.

6. **Which type of memory is commonly used to store firmware such as the BIOS?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 nipu bhai mcq 243], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

   answer: c — ROM  
   explanation: ROM is non-volatile memory commonly used to store firmware such as the BIOS.

7. **Which of the following memories is the fastest?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Hard Disk  
   (b) RAM  
   (c) Register  
   (d) Cache

   answer: c — Register  
   explanation: a Hard Disk – স্থায়ীভাবে Data/Files সংরক্ষণ করে; সবচেয়ে ধীর। (b) RAM – বর্তমানে চলমান Program ও Data সাময়িকভাবে রাখে। (c) Register – CPU-এর ভিতরে থাকে এবং সবচেয়ে দ্রুতগতির Memory। (d) Cache – CPU-এর কাছাকাছি থাকা দ্রুতগতির Memory; Register-এর চেয়ে ধীর।

8. **Which storage device generally provides the fastest data access?** *[Officer (IT) 2026 nipu bhai mcq 243], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) DVD  
   (b) HDD  
   (c) SSD  
   (d) USB Flash Drive

   answer: c — SSD  
   explanation: a DVD → Optical disc; data access তুলনামূলকভাবে অনেক ধীর। (b) HDD → Magnetic disk; SSD-এর চেয়ে ধীর, তবে সাধারণত বেশি storage দেয়। (c)SSD → Flash memory-based; খুব দ্রুত data access ও read/write speed। (d)USB Flash Drive → Portable flash storage; speed সাধারণত SSD-এর চেয়ে কম।

9. **The memory that is allocated for any object is** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Cache  
   (b) HDD  
   (c) ROM  
   (d) RAM

   answer: d — RAM  
   explanation: Memory for objects and variables is allocated dynamically in RAM while a program runs.

10. **Which storage has fastest access speed?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) HDD  
   (b) SSD  
   (c) Cache  
   (d) DVD

   answer: c — Cache  
   explanation: Cache memory sits closest to the CPU and offers the fastest access among HDD, SSD, cache and DVD.

11. **Which of the following is a type of memory that retains its contents even when the power is turned off?** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) RAM  
   (b) ROM  
   (c) Cache memory  
   (d) Register

   answer: b — ROM  
   explanation: ROM is non-volatile, so it keeps its contents when the power is off.

12. **Which of the following is the technique that minimizes the number of write operations to main memory by updating data only in the cache memory and writing to main memory later?** *[Senior Officer (IT) 2025 nipu bhai mcq 581], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) Overlay  
   (b) Write back  
   (c) Write protected  
   (d) Write through

   answer: b — Write back  
   explanation: Data is first updated in cache and written to main memory later.

13. **Which of the following is an appropriate CPU operation associated with cache memory?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

   answer: d — When a cache miss occurs, the CPU fetches data from main memory.  
   explanation: On a cache miss the CPU fetches the required data from main memory (RAM).

14. **Which of the following statements about SRAM and DRAM is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) SRAM consumes less power than DRAM while idle  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

   answer: c — SRAM does not need refreshing while DRAM does  
   explanation: SRAM stores data in flip-flops and needs no refreshing, while DRAM uses capacitors and must be refreshed.

15. **Which of the following statements about flash memory is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) Its content can be erased electrically in blocks.  
   (b) It requires periodic rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache.  
   (d) Its entire content is erased by ultraviolet light.

   answer: a — Its content can be erased electrically in blocks.  
   explanation: Flash memory can be erased electrically in blocks or sectors and does not need ultraviolet light.

16. **____ mapping is not a useful cache mapping technique.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) Direct  
   (b) Set associative  
   (c) Fully associative  
   (d) Random

   answer: d — Random  
   explanation: The three cache mapping techniques are direct, fully associative and set associative. There is no “random mapping” — randomness appears only in the replacement policy, not in the mapping.

17. **Considering computer memory speed, which one is correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) RAM>Cache>Register SSD HDD  
   (b) Cache RAM>SSD>HDD>Register  
   (c) RAM>SSD>Cache>HDD>Register  
   (d) Register>Cache>RAM>SSD HDD

   answer: d — Register>Cache>RAM>SSD HDD  
   explanation: Speed falls as you move down the hierarchy — registers are fastest, then cache, main memory, SSD and finally the mechanical hard disk.

18. **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) translation lookaside buffer  
   (b) instruction opcode  
   (c) instruction register  
   (d) instruction cachenss

   answer: b — instruction opcode  
   explanation: The opcode is a field inside an instruction naming the operation; the TLB, instruction register and instruction cache are all storage.

19. **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

   answer: d — Fewer page faults occur  
   explanation: More RAM keeps more pages resident, so the system goes to disk less often and the costly page-fault handling drops.

20. **Which among the following is the fastest memory in a computer that holds information?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) RAM

   answer: a — Register  
   explanation: Registers sit inside the CPU itself and are accessed in a single clock cycle, faster than any cache or memory.

21. **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) Reference  
   (খ) Pointer  
   (গ) Double pointer  
   (ঘ) DMA

   answer: ঘ — DMA  
   explanation: Direct Memory Access lets a device move a block straight to or from memory without the CPU handling each word. 

22. **Which of the following causes the average memory access time to increase in a memory system with cache memory?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Reduction of access time to cache memory  
   b) Decrease in hit ratio  
   c) Reduction of miss penalty  
   d) Decrease in miss ratio

   answer: b — Decrease in hit ratio  
   explanation: A lower hit ratio means more references miss the cache and must go to slow main memory, raising the average access time.

23. **Which of the following is not a nonvolatile storage device?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Memory Stick  
   b) Hard Disk  
   c) Random Access Memory  
   d) NVRAM

   answer: c — Random Access Memory  
   explanation: RAM loses its contents when power is removed, so it is volatile; memory sticks, hard disks and NVRAM all retain data.

24. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) They don't have actuator arms  
   (b) They use fast electronics Memory  
   (c) They do not use 0/1 as data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms  
   explanation: An SSD has no moving heads or spinning platters, so shock and vibration cannot damage it the way they damage a hard disk.

25. **The term LPDDR means-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) Low-Power Discrete Data Rate  
   (b) Low-processing Double Data Rate  
   (c) Low-Programmable Double Data Rate  
   (d) None of the above

   answer: d — None of the above  
   explanation: LPDDR stands for Low-Power Double Data Rate, and none of the three offered expansions matches that.

26. **Which of the following uses the flip-flop circuit in a memory cell?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. DRAM  
   b. EEPROM  
   c. SDRAM  
   d. SRAM

   answer: d — SRAM  
   explanation: Each SRAM cell is a latch built from cross-coupled transistors, so it holds its value without refreshing.

27. **কোন বৈশিষ্ট্যের কারণে RAM স্থায়ী স্মৃতি-স্টোরেজ হিসেবে ব্যবহার অনুপযোগী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. Too Slow  
   B. Unreliable  
   C. Volatility  
   D. Too Bulky

   answer: C — Volatility  
   explanation: RAM loses everything when power is cut, which is why it cannot serve as permanent storage.

28. **নিচের কোনটি সবচেয়ে দ্রুত Data transfer করতে পারে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) RAM  
   B) Hard disk  
   C) CD ROM  
   D) Cache Memory

   answer: D — Cache Memory  
   explanation: Cache is the fastest of the four, sitting closest to the CPU and built from SRAM.

29. **Arithmetic and Logical operation এর ডাটা কাজের সময় কোথায় রাখা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Arithmetic Register  
   B) Accumulator  
   C) Logical Register  
   D) Controller

   answer: B — Accumulator  
   explanation: The accumulator holds the operand and receives the result of each arithmetic or logic operation.

30. **Main Memory কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 482], [nipu bhai mcq clouditorg exam]*  
   A) RAM  
   B) ROM  
   C) HDD  
   D) Floppy

   answer: A — RAM  
   explanation: RAM is the main memory the CPU reads and writes directly while programs run.

31. **Which factor is not affecting the processing speed of a computer system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) Cache memory  
   B) Clock speed  
   C) Monitor  
   D) RAM

   answer: C — Monitor  
   explanation: The monitor only displays output; processing speed depends on clock rate, cache and the amount of RAM.

32. **There is a RAM issue on a PC/laptop. Which of the following symptom(s) might be an indication of RAM issue?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   a) PC frequently freezes, reboots  
   b) Wrong BIOS time  
   c) Function keys are not working properly  
   d) All of them

   answer: a — PC frequently freezes, reboots  
   explanation: Faulty RAM corrupts data in memory, producing random freezes, reboots and blue screens; a wrong BIOS clock points to the CMOS battery instead.

33. **A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ________.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) Ultra Magnetic Chip  
   b) Integrated Circuit  
   c) Random Access Memory  
   d) High Bandwidth memory

   answer: b — Integrated Circuit  
   explanation: An SSD stores data in NAND flash integrated circuits, so there is nothing mechanical to wait for.

34. **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   a) Flash memory  
   b) ROM  
   c) EPROM  
   d) EEPROM

   answer: b — ROM  
   explanation: Mask ROM is written once during manufacture and can never be reprogrammed; EPROM, EEPROM and flash can all be erased and rewritten.

35. **Which one can be used for read only?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) Both A & B  
   D) None

   answer: B — ROM  
   explanation: Read Only Memory is written once and afterwards can only be read.

36. **Which one can be used for read?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 237]*  
   (a) RAM  
   (b) ROM  
   (c) Both a & b  
   (d) none

   answer: b — ROM

37. **Which memory is called as primary memory?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) Hard Disk  
   B) Pen Drive  
   C) Rom  
   D) RAM

   answer: D — RAM  
   explanation: RAM is the primary memory the processor works from directly.

38. **Which unit holds data permanently?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Input unit  
   B) Secondary storage unit  
   C) Output unit  
   D) Primary Memory unit

   answer: B — Secondary storage unit  
   explanation: Secondary storage such as a hard disk or SSD is non-volatile, so it keeps data after the power is switched off.

39. **Magnetic tape can serve as—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Secondary storage media  
   B) Output media  
   C) Input media  
   D) All of them

   answer: D — All of them  
   explanation: Magnetic tape stores data offline as secondary storage and can also be used to feed data in or write results out.

40. **Which is the faster memory?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   a. RAM  
   b. Secondary memory  
   c. DRAM  
   d. Cache

   answer: d — Cache  
   explanation: Cache is built from fast SRAM and sits next to the CPU, so it is faster than RAM, DRAM or any secondary memory.

41. **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank (IT) 2016 nipu bhai mcq 237], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047], [nipu bhai mcq 719]*  
   A) Non-volatile  
   B) Permanent  
   C) Control unit  
   D) Temporary

   answer: D — Temporary  
   explanation: Main memory is volatile working storage that holds data only while the program runs and the power is on.

42. **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Disks  
   B) Pen Drives  
   C) RAM  
   D) CDs

   answer: C — RAM  
   explanation: RAM is internal (primary) memory on the motherboard; disks, pen drives and CDs are external secondary storage.

43. **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) SRAM  
   B) DRAM  
   C) ROM  
   D) All of them

   answer: B — DRAM  
   explanation: A DRAM cell stores its bit as charge on a tiny capacitor that leaks away, so it must be refreshed thousands of times a second.

44. **Which type of ROM is used in pen drive?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) Mask ROM  
   (b) EPROM  
   (c) CD ROM  
   (d) EEPROM

   answer: d — EEPROM  
   explanation: A pen drive (USB flash drive) uses **flash memory**. Flash memory is a fast, high-density type of **EEPROM** (Electrically Erasable Programmable Read-Only Memory), which can be erased and rewritten electrically in blocks. EPROM needs UV light to erase, and mask ROM cannot be changed at all.

45. **A RAM chip is labeled as "2M x 16". What is the word size of the RAM?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) 2 Bytes  
   (b) 16 Bytes  
   (c) 2x16MB  
   (d) 8 Bits

   answer: a — 2 Bytes  
   explanation: For a RAM labeled "2M × 16":

   - **2M** = number of words (2 million words, the number of locations)
   - **16** = bits per word

   Therefore, **word size = 16 bits = 2 bytes**.

46. **Cache hit rate = 80%; cache access time = 5 ns; memory access time = 50 ns. Effective access time (ns) is:** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) 15  
   (b) 45  
   (c) 50  
   (d) 55

   answer: a — 15  
   explanation: Cache hit rate = 80% Cache access = 5 ns Memory access = 50 ns Effective access time = (hit × cache time) + (miss × memory time) = (0.8×5) + (0.2×50) = 4 + 10 = 14 ≈ 15 ns

47. **The Principle of Locality in memory systems helps to:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) reduce CPU clock cycles  
   (b) Improve cache performance  
   (c) increase instruction length  
   (d) Reduce I/O latency

   answer: b — Improve cache performance  
   explanation: Principle of Locality states that programs tend to access: Temporal locality → the same memory locations repeatedly in a short time. Spatial locality → memory locations near recently accessed locations. \*\*Impact:\*\* Caches exploit this principle to store frequently accessed data, improving cache hit rates and overall memory performance.

### Off-topic / Misplaced Questions (3)

1. **What does "GUI" stand for in computing?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Global User Interface  
   (b) Graphical User Interface  
   (c) General Utility Interface  
   (d) Graphical Unit Interconnection

   answer: b — Graphical User Interface  
   explanation: GUI stands for Graphical User Interface, which uses icons, menus, buttons and windows.

2. **How many core/threads does the Intel Core i7-9700K processor have?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [nipu bhai mcq 236], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 939]*  
   (a) 6/12  
   (b) 4/8  
   (c) 8/8  
   (d) 8/16

   answer: c — 8/8  
   explanation: The i7-9700K has 8 cores but no hyper-threading, so it runs 8 threads.

3. **What is the typical speed of USB version 3.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) 4.8G bits per second  
   (b) 610 Mbps  
   (c) 6Gbps  
   (d) Both a and b

   answer: d — Both a and b  
   explanation: USB 3.0 (SuperSpeed) has a signaling rate of 5 Gbit/s, usually quoted as about **4.8 Gbit/s**, which is roughly **600 MB/s**; so options (a) and (b) describe the same speed. USB 2.0 runs at 480 Mbit/s, so USB 3.0 is about ten times faster. 6 Gbps is the speed of SATA III, not USB 3.0.

## Secondary Storage (HDD & Disk Organization) (16)

### Secondary Storage (HDD & Disk Organization) (15)

1. **Which interface is primarily used to connect an internal HDD or SSD to the motherboard?** *[Officer (IT) 2026 nipu bhai mcq 244], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) USB  
   (b) HDMI  
   (c) SATA  
   (d) VGA

   answer: c — SATA  
   explanation: a USB → External devices (pendrive, external HDD, keyboard ইত্যাদি) connect করতে ব্যবহৃত হয়। (b) HDMI → Audio + Video signal monitor/TV-তে পাঠাতে ব্যবহৃত হয়। (c) SATA → Internal HDD/SSD-কে motherboard-এর সাথে connect করতে ব্যবহৃত হয়। (d) VGA → পুরোনো ধরনের analog video signal monitor-এ পাঠায়।

2. **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   A) data transfer time  
   B) response time  
   C) power consumption  
   D) shelf life

   answer: D — shelf life  
   explanation: Data transfer rate, response time and power consumption are measured performance characteristics; shelf life is about longevity in storage.

3. **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Vectors  
   (b) Clusters  
   (c) Sectors  
   (d) None of the above

   answer: c — Sectors  
   explanation: Each concentric track is divided into sectors, which are the smallest addressable blocks on the disk.

4. **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2³⁰ bytes  
   b) 2³³ bytes  
   c) 2²⁷ bytes  
   d) 2²⁰ bytes

   answer: a — 2³⁰ bytes  
   explanation: 32 × 128 × 256 × 1024 = 2⁵ × 2⁷ × 2⁸ × 2¹⁰ = 2³⁰ bytes.

5. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Senior Officer (IT) 2021 nipu bhai mcq 243], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) They don't have actuator arms  
   (b) They use fast Electronic Memory  
   (c) They do not use 0/1 as a data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms  
   explanation: SSDs are more durable than HDDs in harsh environments because they have **no moving parts** such as spinning platters and actuator arms. So they withstand drops, shocks, vibration, extreme temperatures and magnetic fields better than HDDs. Fast electronic memory explains their speed, not their durability, and every storage device stores data as 0s and 1s, so (c) is false. Almost all SSDs today use NAND flash memory, which is non-volatile: it keeps data even when power is removed.

6. **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (a) CD Rom  
   (b) Floppy  
   (c) Blue Ray disk  
   (d) Red Ray disk

   answer: c — Blue Ray disk  
   explanation: Blu-ray uses a shorter-wavelength blue laser, so it packs 25 GB per layer against a DVD's 4.7 GB.

7. **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Peripherals  
   B) Control unit  
   C) AI unit  
   D) Backing store

   answer: D — Backing store  
   explanation: Backing store is the secondary storage outside the CPU that holds large volumes of data.

8. **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) Settle time  
   B) Rotational delay  
   C) Waiting time  
   D) Seek time

   answer: D — Seek time  
   explanation: Moving the head arm to the right track is mechanical and slow, so seek time dominates disk access.

9. **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Mechanical  
   B) Electrical  
   C) Electromagnetic  
   D) Laser

   answer: D — Laser  
   explanation: A CD is read by a laser that detects pits and lands on the reflective layer.

10. **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Tape  
   B) Hard Disk  
   C) Floppy Disk  
   D) All of them

   answer: D — All of them  
   explanation: Magnetic tape, hard disks and floppy disks all store data, so all three are storage devices.

11. **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Rotate the Disk  
   B) Read the disk  
   C) Load a program form the disk into the memory  
   D) Both B and C

   answer: D — Both B and C  
   explanation: The drive reads the data from the disk and loads programs from it into main memory; rotation is just a means to that end.

12. **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) Removable hard disk cartridges  
   B) (Magneto-optical) disk  
   C) Flexible disks cartridges  
   D) All of them

   answer: D — All of them  
   explanation: Removable hard disk cartridges, magneto-optical disks and flexible disk cartridges can all be taken out and carried away.

13. **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Formatted  
   B) Reformatted  
   C) Addressed  
   D) None

   answer: A — Formatted  
   explanation: Formatting lays down tracks, sectors and the file system structures the OS needs before any data can be written.

14. **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Clusters  
   b. Sectors  
   c. Vectors  
   d. Heads

   answer: b — Sectors  
   explanation: Tracks are divided into sectors, the smallest unit the disk can read or write.

15. **Garbage collection is required in SSD, because:** *[49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) SSD cells must be erased before being written  
   (b) SSDs cannot store large files  
   (c) SSDs do not support random access  
   (d) it reduces read latency

   answer: a — SSD cells must be erased before being written  
   explanation: As an SSD fills up, it becomes slower.Garbage collection is required in SSDs because NAND flash memory cannot overwrite existing data directly; it must erase a full block to write new data.

### Off-topic / Misplaced Questions (1)

1. **Which of the following is used for manufacturing chips?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Control bus  
   B) Control unit  
   C) Parity unit  
   D) Semiconductor

   answer: D — Semiconductor  
   explanation: Chips are fabricated on silicon wafers, a semiconductor material.

## RAID & Storage Architecture (13)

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

3. **Which RAID level uses block-level striping with distributed parity and can tolerate one disk failure?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: c — RAID 5  
   explanation: RAID level 5 uses block-level striping with distributed parity. RAID 0: Stripped disk array without fault tolerance. RAID 1: Mirroring and Duplexing. RAID 10 (RAID 1+0): Combining Mirroring and Striping. RAID 5: Stripping with distributed parity. RAID 6: Stripping with double parity.

4. **What is RAID 10?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) A combination of RAID 0 and RAID 1 (Striping + Mirroring)  
   (b) A combination of RAID I and RAID 5  
   (c) A single disk storage technology  
   (d) A backup software system

   answer: a — A combination of RAID 0 and RAID 1 (Striping + Mirroring)  
   explanation: RAID 0: Stripped disk array without fault tolerance. RAID 1: Mirroring and Duplexing. RAID 10 (RAID 1+0): Combining Mirroring and Striping. RAID 5: Stripping with parity. RAID 6: Stripping with double parity.

5. **Which of the following in the RAID configuration for achieving the highest-speed disk access at the cost I reliability?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID S  
   (d) RAID 6

   answer: a — RAID 0  
   explanation: RAID 0 uses striping without parity or redundancy, providing maximum speed but no fault tolerance. If one disk fails, all data is lost.

6. **Which of the following RAID levels allows data recovery if one disk fails?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: b — RAID 1  
   explanation: RAID 1 uses disk mirroring; so, if one disk fails, data can be recovered from the mirrored disk.

7. **Which of the following correctly describes RAID 5?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq 374], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Bit-level striping with a dedicated parity disk  
   (b) Block-level striping with a dedicated parity disk  
   (c) Block-level striping with distributed parity disks  
   (d) Byte-level striping with a dedicated parity disk

   answer: c — Block-level striping with distributed parity disks  
   explanation: RAID 5 uses block-level striping and distributes parity information across all disks, providing both fault tolerance and good performance.

8. **Which RAID level creates a mirror of all disks for storing data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) RAID Level 0  
   b) RAID Level 1  
   c) RAID Level 2  
   d) RAID Level 3

   answer: b — RAID Level 1  
   explanation: RAID 1 writes the same data to two drives, so one is an exact mirror of the other.

9. **The fastest read/write time and most efficient data storage of any disk array type is:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) RAID-0  
   b) RAID-1  
   c) RAID-2  
   d) RAID-3

   answer: a — RAID-0  
   explanation: RAID 0 stripes data across all drives with no parity or mirroring, giving the fastest access and 100% capacity use — but no redundancy.

10. **How does RAID provide data protection?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Using either data mirroring or parity  
   b) Using either data mirroring or striping  
   c) Using high quality disk drives  
   d) Using dedicated data protection hardware

   answer: a — Using either data mirroring or parity  
   explanation: Redundancy comes either from keeping a duplicate copy (mirroring) or from parity blocks that let a lost drive be rebuilt.

11. **What is the name of below RAID?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) RAID 0+1  
   b) RAID 1+0  
   c) RAID 01  
   d) RAID 10

   answer: [None/Missing]
   explanation: অসম্পূর্ণ প্রশ্ন (প্রয়োজনীয় চিত্র, কোড বা ডেটা দেওয়া নেই), তাই সঠিক উত্তর দেওয়া সম্ভব নয়।

12. **Why RAID is used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   a) Improve performance  
   b) Reduce Cost  
   c) Both a & b  
   d) None

   answer: c — Both a & b  
   explanation: Striping spreads I/O across several spindles for speed, and the array is built from many inexpensive disks rather than one costly high-end drive.

13. **What is the name of the RAID shown below?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*
   ```
                       RAID 0
             +----------+----------+
          RAID 1                RAID 1
        +----+----+          +----+----+
      [A1]      [A1]       [A2]      [A2]
      [A3]      [A3]       [A4]      [A4]
      [A5]      [A5]       [A6]      [A6]
      [A7]      [A7]       [A8]      [A8]
     Disk 0    Disk 1     Disk 2    Disk 3
   ```

   (a) RAID 0+1  
   (b) RAID 1+0  
   (c) RAID 01  
   (d) RAID 10

   answer: b — RAID 1+0  
   explanation: Disk 0 and Disk 1 hold the same blocks (A1, A3, …), and so do Disk 2 and Disk 3 (A2, A4, …), so each pair is a **RAID 1 mirror**. The top level then **stripes** (RAID 0) the data across the two mirrors. A stripe of mirrors is **RAID 1+0**, also called RAID 10. RAID 0+1 (RAID 01) is the opposite: a mirror of two striped sets.

## Assembly Language & Machine Code (6)

1. **MOV AX, BX:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) copies content of AX to BX  
   (b) copies content of BX to AX  
   (c) erases content of both AX and BX  
   (d) is a wrong instruction

   answer: b — copies content of BX to AX  
   explanation: MOV AX, BX means: AX←BX So, the content of BX is copied into AX.

2. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [nipu bhai mcq 254]*  
   a) Absolute mode  
   b) Indirect mode  
   c) Immediate mode  
   d) Index mode

   answer: d — Index mode  
   explanation: Index (displacement) addressing adds a constant offset to a register's contents to form the effective address.

3. **Consider the following program fragment in assembly language:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*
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

4. **Consider the following program fragment in assembly language. After completing the loop, what are the values of the ax and cx registers?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 938]*
   ```asm
       mov ax, 0h
       mov cx, 0Ah
   doloop:
       dec ax
       loop doloop
   ```

   (a) ax = FFF5h and cx = 0h  
   (b) ax = FFF6h and cx = 0h  
   (c) ax = FFF7h and cx = 0Ah  
   (d) ax = FFF5h and cx = 0Ah

   answer: b — ax = FFF6h and cx = 0h  
   explanation:

   - `ax` starts at 0 and `cx` starts at 0Ah = 10.
   - Each pass runs `dec ax` (ax decreases by 1), then `loop` decreases `cx` by 1 and jumps back while `cx` is not 0.
   - So the body runs 10 times: ax goes 0 → -1 → -2 → ... → -10, and cx goes 10 → 9 → ... → 0.
   - When cx = 0 the loop ends. ax = -10, which in 16-bit two's complement is `1111 1111 1111 0110` = **FFF6h**, and **cx = 0h**.

5. **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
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

6. **What is the difference between mnemonic codes & machine codes?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Machine codes are in shorthand English & Mnemonic codes are high level language  
   b. Machine codes are in Binary & Mnemonic codes are in shorthand English  
   c. Mnemonic codes are in Binary & Machine codes are in shorthand English  
   d. There is no difference

   answer: b — Machine codes are in Binary & Mnemonic codes are in shorthand English  
   explanation: The CPU executes binary machine code, and assembly mnemonics such as MOV and ADD are the readable shorthand an assembler translates into it.

## Interrupts & I/O (6)

1. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 nipu bhai mcq 582], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   (a) Power failure  
   (b) Division by zero  
   (c) LO completion  
   (d) Memory parity error

   answer: b — Division by zero  
   explanation: Division by zero is an internal interrupt (a trap) raised by the CPU while executing an instruction. Power failure, I/O completion and memory parity errors come from outside the processor.

2. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) Interrupt caused by abnormal power condition  
   (b) Interrupt caused by performing a divide-by-zero operation  
   (c) Interrupt caused by completion of IO  
   (d) Interrupt caused by memory parity error

   answer: b — Interrupt caused by performing a divide-by-zero operation  
   explanation: A divide-by-zero error occurs inside the CPU during program execution, so it is an internal interrupt.

3. **A printer prints 400 characters per second. The printer uses interrupt-driven I/O and each character printed requires an interrupt that takes 50 microseconds. What percentage of the printer's CPU is available to do other work during printing? (Other overheads may be ignored.)** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) 98%  
   (b) 96%  
   (c) 4%  
   (d) 2%

   answer: a — 98%  
   explanation: The interrupts take 400 x 50 microseconds = 20 ms per second, so the CPU is free 980 ms, or 98%, of the time.

4. **Which mode in 8255 PPI allows handshake I/O?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) Mode-0  
   (b) Mode-1  
   (c) Mode-2  
   (d) None of the above

   answer: b — Mode-1  
   explanation: • \*\*Mode 0\*\* is the basic input/output mode without handshaking (simple I/O). • \*\*Mode 1\*\* is the strobe (handshake) I/O mode, which uses handshake signals (like strobe and acknowledge) for data transfer. • \*\*Mode 2\*\* is the bi-directional bus I/O mode (which also uses handshaking, but Mode-1 is the standard answer for basic handshake I/O in typical multiple-choice questions).

5. **Direct Memory Access allows:** *[49th Special BCS nipu bhai mcq 570], [49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) CPU to execute instructions while I/O transfers data directly to memory  
   (b) Only CPU controlled data transfer  
   (c) memory to execute instructions independently  
   (d) Reducing cache hi Sequential

   answer: a — CPU to execute instructions while I/O transfers data directly to memory  
   explanation: DMA lets a controller move data between a device and memory on its own, so the CPU is free to execute instructions instead of copying every word itself.

6. **Interrupt-driven I/O is preferred over polling because it:** *[49th Special BCS nipu bhai mcq 264], [49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) reduces CPU idle time  
   (b) is slower  
   (c) uses more memory  
   (d) requires fewer devices

   answer: a — reduces CPU idle time  
   explanation: Interrupt-driven I/O lets the CPU do other work until the device signals, so it reduces CPU idle time compared with polling.

## Intel 8085 & 8086 Microprocessors (3)

1. **Which of the following is used to transfer an instruction from 8086 to 8087?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) INT 3  
   (b) JMP  
   (c) LOCK  
   (d) ESC

   answer: d — ESC  
   explanation: • The 8087 is a Math Coprocessor (NPX) designed to work alongside the 8086 microprocessor. • The \*\*ESC (Escape)\*\* instruction is used by the 8086 to pass instructions and data operands to the 8087 coprocessor for floating-point calculations.

2. **Calculate the physical address in 8086 with segment and offset addresses 2000H and 0020H, respectively:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 200200H  
   (b) 20020H x 16  
   (c) 20020H  
   (d) 20020H + 0020H

   answer: c — 20020H  
   explanation: The 8086 forms a physical address as segment × 16 + offset, that is 2000H × 10H + 0020H = 20000H + 0020H = 20020H.

3. **After RESET, 8086 starts from memory location:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) FFFF0H  
   (b) 0FFFFH  
   (c) 00000H  
   (d) 00001H

   answer: a — FFFF0H  
   explanation: On reset the 8086 sets CS = FFFFH and IP = 0000H, so the first instruction is fetched from physical address FFFF0H — where the boot ROM places a jump to the startup code.

## Addressing Modes & Instruction Formats (1)

1. **Which one is not an addressing mode?** *[49th Special BCS nipu bhai mcq 264], [49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Sequential

   answer: d — Sequential  
   explanation: Sequential is not an addressing mode, because it refers to the order of instruction execution rather than how an operand is accessed.

## Parallel Processing & Pipelining (1)

1. **Which of the following is a computer architecture where multiple instruction stages execute in parallel by slightly offsetting the execution of different instructions?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) Multicore  
   (b) Pipeline  
   (c) RISC  
   (d) VLIW

   answer: b — Pipeline  
   explanation: **Pipelining** splits instruction execution into stages (fetch, decode, execute, …) and overlaps them: while one instruction is being executed, the next is decoded and the one after is fetched, like an assembly line. This increases instruction throughput.

   Multicore uses several whole processors; VLIW packs several operations into one long instruction.
