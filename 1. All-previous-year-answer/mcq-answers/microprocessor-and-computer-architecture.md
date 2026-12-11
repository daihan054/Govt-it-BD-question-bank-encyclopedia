<!-- TOC START -->
**Table of Contents** — 9 subtopics · 166 questions

- [CPU & Registers (60)](#cpu--registers-60)
  - [CPU Architecture, ALU & Registers (36)](#cpu-architecture-alu--registers-36)
  - [Bus Architecture & Interfaces (14)](#bus-architecture--interfaces-14)
  - [Processor Generations & RISC vs CISC (10)](#processor-generations--risc-vs-cisc-10)
- [Memory Hierarchy (56)](#memory-hierarchy-56)
- [RAID & Storage Architecture (16)](#raid--storage-architecture-16)
- [Secondary Storage (HDD & Disk Organization) (15)](#secondary-storage-hdd--disk-organization-15)
- [Assembly Language & Machine Code (6)](#assembly-language--machine-code-6)
- [Interrupts & I/O (6)](#interrupts--io-6)
- [Intel 8085 & 8086 Microprocessors (3)](#intel-8085--8086-microprocessors-3)
- [Addressing Modes & Instruction Formats (2)](#addressing-modes--instruction-formats-2)
- [Parallel Processing & Pipelining (2)](#parallel-processing--pipelining-2)

<!-- TOC END -->

---

## CPU & Registers (60)

### CPU Architecture, ALU & Registers (36)

1. **Which technology allows a processor to execute multiple threads simultaneously within one physical core?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAID  
   B) Hyper-Threading  
   C) Virtual memory  
   D) Overclocking

   answer: B — Hyper-Threading  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Hyper-Threading.** Hyper-Threading is Intel's technology that lets one physical core run two threads at the same time.

   A *thread* is the smallest sequence of instructions that the operating system can schedule. Normally one core runs one thread. With Hyper-Threading, the core keeps two copies of the thread state (registers, program counter), but the two threads share the core's execution units and cache. The operating system sees each physical core as **two logical processors**. When one thread is waiting (for example, for data from memory), the other thread can use the idle hardware, so the core does more useful work. The gain is real but smaller than having two real cores, because the threads compete for the same resources.

   **Why the other options are wrong:**
   - **RAID** – a way of combining several disks for speed or safety. It has nothing to do with threads.
   - **Virtual memory** – uses disk space to make memory look bigger than the physical RAM.
   - **Overclocking** – runs the CPU at a higher clock speed than rated; still one thread per core.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Hyper-Threading (HT) | Intel's name for SMT; 2 threads per physical core |
   | SMT | Simultaneous Multithreading – generic name (AMD calls it SMT) |
   | Multi-core | Several real cores on one chip |
   | Logical processor | What the OS sees; 4 cores with HT = 8 logical processors |
   | Multiprocessing | More than one CPU working together |

   </details>

2. **Communication between processors using a common system bus and common memory takes place in ______** *[nipu bhai mcq 278], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) loosely coupled system  
   (b) tightly coupled system  
   (c) tightly and loosely coupled system  
   (d) none of the mentioned

   answer: b — tightly coupled system  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) tightly coupled system.** In a tightly coupled multiprocessor, all processors share one common memory and reach it over a common system bus, so they communicate by reading and writing that shared memory.

   A *multiprocessor system* has more than one processor working together. There are two kinds:
   - In a **tightly coupled** system, the processors share main memory, usually run under one operating system, and talk through the shared memory. This is fast, but the shared bus becomes crowded when many processors are added.
   - In a **loosely coupled** system (also called a *distributed* system or *multicomputer*), each processor has its own private memory and they talk by sending **messages** over a network.

   ![Three processors connected to one common bus and one shared memory, with I/O devices also attached](images/microprocessor-and-computer-architecture-tightly-coupled-shared-memory-bus.webp)
   *Figure: Tightly coupled multiprocessor – processors share a common bus and memory. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) loosely coupled** – processors have separate memories and use message passing, not a common memory.
   - **(c)** – a single system cannot be both at once in this sense.
   - **(d)** – a correct option exists.

   **Remember for the exam:**

   | Feature | Tightly coupled | Loosely coupled |
   |---|---|---|
   | Memory | Shared | Private per processor |
   | Communication | Shared memory / common bus | Message passing over a network |
   | Speed | Faster | Slower |
   | Scalability | Limited | High |
   | Fault tolerance | Lower | Higher |
   | Other name | Shared-memory multiprocessor | Distributed system / multicomputer |

   </details>

3. **During which specific CPU operational phase does the Program Counter (PC) copy its contents over to the Memory Address Register (MAR)?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Execution Cycle  
   (b) Fetch Cycle  
   (c) Decode Cycle  
   (d) Reset Sequence

   answer: b — Fetch Cycle  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Fetch Cycle.** The first micro-step of the fetch cycle is to copy the address in the Program Counter (PC) into the Memory Address Register (MAR).

   The CPU runs every instruction through the *instruction cycle*: fetch, decode, execute. In the **fetch cycle** the CPU brings the next instruction from memory:
   - Step 1: PC → MAR (the address of the next instruction goes to the MAR).
   - Step 2: The control unit sends a memory read signal.
   - Step 3: The instruction arrives in the MDR (Memory Data Register, also called MBR).
   - Step 4: MDR → IR (Instruction Register).
   - Step 5: PC is increased so it points to the next instruction.

   ![Fetch, decode and execute boxes, with fetch showing PC to MAR, memory read, MDR to IR and PC plus 1](images/microprocessor-and-computer-architecture-instruction-cycle-fetch-decode-execute.webp)
   *Figure: Instruction cycle and the micro-steps of the fetch phase. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Execution Cycle** – performs the operation (ALU work, memory transfer, jump); the instruction is already fetched.
   - **(c) Decode Cycle** – the control unit reads the opcode in the IR and works out what to do.
   - **(d) Reset Sequence** – puts the CPU in its starting state; it is not part of the normal instruction cycle.

   **Remember for the exam:**
   - PC = address of the **next** instruction; IR = the **current** instruction.
   - MAR holds an address; MDR/MBR holds data going to or from memory.
   - Order: Fetch → Decode → Execute (then interrupt check, then repeat).

   </details>

4. **Which of the following devices is NOT a computer peripheral?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

   answer: c — CPU  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) CPU.** A peripheral is an external device that adds input, output or storage to a computer. The CPU is the core processing part of the computer itself, so it is not a peripheral.

   The computer's core is the CPU (with main memory) on the motherboard. Everything you plug in around it to get data in or out is a *peripheral* (from "periphery", meaning the outer edge). A computer can still run without a printer, but it cannot work at all without a CPU.

   **Why the other options are wrong:**
   - **(a) Keyboard** – an input peripheral.
   - **(b) Mouse** – an input peripheral.
   - **(d) Printer** – an output peripheral.

   **Remember for the exam:**

   | Type | Examples |
   |---|---|
   | Input | Keyboard, mouse, scanner, microphone, webcam |
   | Output | Monitor, printer, speaker, projector |
   | Storage | External hard disk, USB drive, memory card |
   | Communication | Modem, network card |

   - Devices like a touch screen or modem are both input and output.
   - CPU = CU + ALU + registers; it is called the "brain" of the computer.

   </details>

5. **Context switching occurs in:** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) Compiler  
   (b) Memory  
   (c) CPU  
   (d) I/O device

   answer: c — CPU  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) CPU.** Context switching is the act of the CPU stopping one process, saving its state, and loading the saved state of another process so that it can run.

   A *process* is a program that is running. The CPU can run only one process at a time on one core. To let many processes share it, the operating system switches the CPU between them. During a **context switch**, the current values of the registers and program counter (the *context*) are saved in that process's **Process Control Block (PCB)**, and the next process's context is loaded from its PCB. The OS *scheduler* picks the next process, and the *dispatcher* performs the switch. Context switching is pure **overhead**: no useful user work is done during it.

   **Why the other options are wrong:**
   - **(a) Compiler** – translates source code to machine code; it does not switch processes.
   - **(b) Memory** – stores the PCBs, but the switching itself is done on the CPU.
   - **(d) I/O device** – I/O may cause an interrupt that leads to a switch, but the switch happens in the CPU.

   **Remember for the exam:**
   - Context is saved in the **PCB**.
   - Triggers: time slice ends (Round Robin), interrupt, higher-priority process arrives, process waits for I/O.
   - Switching between threads of the same process is cheaper than switching between processes.
   - Too many switches lower CPU efficiency.

   </details>

6. **Which component is often referred to as the "brain" of the computer?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Hard Drive  
   (b) Central Processing Unit (CPU)  
   (c) RAM  
   (d) Power Supply Unit

   answer: b — Central Processing Unit (CPU)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Central Processing Unit (CPU).** The CPU is called the "brain" of the computer because it carries out every instruction and controls all other parts.

   Just like the brain takes in signals and decides what the body should do, the CPU fetches instructions, decodes them, does the arithmetic and logic work, and sends control signals to memory and I/O devices. It has three main parts: the **Control Unit (CU)** that directs the work, the **Arithmetic Logic Unit (ALU)** that does calculations and comparisons, and **registers** for very fast temporary storage.

   **Why the other options are wrong:**
   - **(a) Hard Drive** – long-term storage; it holds data but does not process it.
   - **(c) RAM** – main memory; it holds the programs and data in use, but does not execute them.
   - **(d) Power Supply Unit** – converts mains power to the voltages the parts need.

   **Remember for the exam:**
   - CPU = CU + ALU + Registers.
   - ALU = "calculator" of the computer; CU = "manager" or "nerve centre".
   - Motherboard = main circuit board that connects all parts.
   - RAM is volatile (loses data when power goes off); hard disk is non-volatile.

   </details>

7. **In a CPU, which of the following is a special register that contains the address of the next instruction to be fetched?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) Accumulator  
   (b) Index register  
   (c) Instruction register  
   (d) Program counter

   answer: d — Program counter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Program counter.** The Program Counter (PC) is the special register that holds the memory address of the next instruction to be fetched.

   During every fetch, the CPU sends the PC's value to memory to get the instruction, then increases the PC so it points to the instruction after that. A jump or branch instruction changes the flow of the program simply by loading a new address into the PC.

   **Why the other options are wrong:**
   - **(a) Accumulator** – holds an operand and the result of ALU operations.
   - **(b) Index register** – holds a value that is added to an address, useful for stepping through arrays.
   - **(c) Instruction register** – holds the instruction currently being decoded or executed, not the address of the next one.

   **Remember for the exam:**

   | Register | Holds |
   |---|---|
   | PC (Program Counter) | Address of the next instruction |
   | IR (Instruction Register) | Current instruction |
   | MAR | Address of the memory location to read/write |
   | MDR / MBR | Data read from or written to memory |
   | AC (Accumulator) | Operand and ALU result |
   | SP (Stack Pointer) | Address of the top of the stack |

   - Other names for PC: instruction pointer (IP in Intel x86), sequence control register.

   </details>

8. **Von-Neumann architecture uses memory for data and instructions.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) separate  
   (b) same  
   (c) no  
   (d) None of the above

   answer: b — same  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) same.** Von Neumann architecture keeps both instructions and data in the **same** memory and moves them over the same bus.

   This idea is called the *stored-program concept*: a program is stored in memory just like data, so the same hardware can run any program you load. The CPU (control unit, ALU, registers) reads instructions and data from one main memory. Because both share one path, the CPU cannot fetch an instruction and read data at the same moment. This limit is called the **von Neumann bottleneck**. Caches, and separate instruction and data caches, are used to reduce it.

   ![Von Neumann architecture: CPU with registers, program counter, ALU and control unit connected to one main memory and to the input/output system](images/microprocessor-and-computer-architecture-von-neumann-architecture.png)
   *Figure: Von Neumann architecture – one memory for both data and instructions. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) separate** – that describes the **Harvard** architecture.
   - **(c) no** – a stored-program computer must keep its program in memory.
   - **(d) None of the above** – (b) is correct.

   **Remember for the exam:**

   | Feature | Von Neumann | Harvard |
   |---|---|---|
   | Memory for code and data | Same | Separate |
   | Buses | One shared set | Separate sets |
   | Fetch instruction + data at once | No | Yes |
   | Typical use | General-purpose PCs | Microcontrollers, DSPs |

   </details>

9. **Which of the following is not a main component of a CPU?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Control unit  
   (b) ALU  
   (c) Cache  
   (d) Registers

   answer: c — Cache  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Cache.** The three main components of a CPU are the Control Unit, the ALU and the registers. Cache is a separate fast memory that helps the CPU, so it is not counted as one of its main components.

   - The **Control Unit (CU)** fetches and decodes instructions and sends control signals.
   - The **Arithmetic Logic Unit (ALU)** does arithmetic (add, subtract) and logic (AND, OR, compare) work.
   - **Registers** are tiny, very fast storage cells inside the CPU that hold the data and addresses in current use.

   *Cache memory* is a small, fast memory between the CPU and main memory (RAM). It keeps copies of data that is used often. Modern chips put L1 and L2 cache on the processor chip, but in the textbook CPU model cache is part of the **memory hierarchy**, not a basic CPU unit.

   **Why the other options are wrong:**
   - **(a) Control unit** – a main CPU component.
   - **(b) ALU** – a main CPU component.
   - **(d) Registers** – a main CPU component.

   **Remember for the exam:**
   - CPU = CU + ALU + Registers.
   - Memory speed order: Registers > L1 > L2 > L3 > RAM > SSD > HDD.
   - L1 is inside each core; L3 is shared by all cores.
   - Cache is built from SRAM; main memory from DRAM.

   </details>

10. **The execution time (in sec) to execute $10^9$ instructions with CPI 2 and clock frequency = 1GHz is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 0.5  
   (b) 1  
   (c) 2  
   (d) 3

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 2.** CPU time = instruction count × CPI ÷ clock rate = $10^9 \times 2 \div 10^9 = 2$ seconds.

   *CPI* (cycles per instruction) is the average number of clock cycles one instruction needs. The *clock rate* is how many cycles the CPU runs per second. So the total time is the total number of cycles divided by the cycles per second.

   Step 1: Clock cycle time = 1 ÷ 1 GHz = 1 ns ($10^{-9}$ s).

   Step 2: Total cycles = $10^9$ instructions × 2 = $2 \times 10^9$ cycles.

   Step 3: Time = $2 \times 10^9 \times 10^{-9}$ s = **2 s**.

   **Why the other options are wrong:**
   - **(a) 0.5** – comes from dividing by CPI instead of multiplying.
   - **(b) 1** – ignores the CPI (assumes 1 cycle per instruction).
   - **(d) 3** – does not follow from the formula.

   **Remember for the exam:**
   - CPU time = IC × CPI × cycle time = (IC × CPI) ÷ clock rate.
   - Cycle time = 1 ÷ clock rate (1 GHz → 1 ns, 500 MHz → 2 ns).
   - MIPS = clock rate ÷ (CPI × $10^6$). Here MIPS = $10^9 \div (2 \times 10^6)$ = 500.
   - Performance = 1 ÷ execution time; speed-up = old time ÷ new time.

   </details>

11. **Which of the following is temporary storage used to hold data that is used for arithmetic and logical operations and storing its results?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) ALU  
   (b) PC (Program counter)  
   (c) Accumulator  
   (d) IR (Instruction Register)

   answer: c — Accumulator  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Accumulator.** The accumulator is a CPU register that holds one operand for an arithmetic or logic operation and then receives the result.

   In an *accumulator-based* CPU, the ALU takes one input from the accumulator and the other from memory or another register. After the operation, the answer is written back into the accumulator. For example, `ADD B` in the 8085 means A = A + B. Because results "accumulate" in it, it got its name.

   **Why the other options are wrong:**
   - **(a) ALU** – this is the circuit that does the calculation, not a storage place.
   - **(b) PC** – holds the address of the next instruction, not data.
   - **(d) IR** – holds the instruction being executed, not the operands or results.

   **Remember for the exam:**
   - Accumulator = register A in 8085; AX in 8086.
   - In the 8085, most arithmetic and logic results go to the accumulator.
   - Flag register records facts about the result (zero, carry, sign, parity).
   - General-purpose registers (B, C, D, E, H, L in 8085) hold other temporary data.

   </details>

12. **______ are used to quickly accept, store and transfer data and instructions that are being used immediately by the CPU.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Graphics  
   (খ) RAMs  
   (গ) Caches  
   (ঘ) Registers

   answer: ঘ — Registers  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Registers.** Registers are tiny, very fast storage cells inside the CPU that accept, hold and pass on the data and instructions the CPU is using right now.

   Every ALU operation reads its inputs from registers and writes its result to a register. They are built into the processor, so they are the fastest storage in the whole computer, but there are only a few of them and each holds one word (for example 32 or 64 bits). Examples are the program counter, instruction register, accumulator and general-purpose registers.

   ![Memory hierarchy pyramid with registers at the top, then cache, main memory and secondary storage at the bottom](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy – registers are at the top: fastest, smallest and costliest. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(ক) Graphics** – refers to images or the graphics card, not CPU storage.
   - **(খ) RAMs** – main memory; much larger but much slower than registers and outside the CPU.
   - **(গ) Caches** – fast, but they sit between the CPU and RAM and are slower than registers.

   **Remember for the exam:**
   - Speed order: Registers > Cache > RAM > Secondary storage.
   - Size and capacity order is the reverse.
   - Cost per bit is highest for registers.
   - Registers and cache are volatile.

   </details>

13. **Which feature is not applicable for memory mapped I/O?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Device registers can be accessed with any instructions  
   b) System memory address space is used up for ports  
   c) New instructions are required to access the device registers  
   d) Arithmetic and logical operation can be performed directly on data

   answer: c — New instructions are required to access the device registers  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) New instructions are required to access the device registers.** Memory-mapped I/O uses the normal memory instructions (load, store, move) for devices, so no new instructions are needed.

   There are two ways a CPU can talk to I/O devices:
   - **Memory-mapped I/O** – each device register gets an address inside the memory address space. The CPU reads or writes it like a normal memory location. So any instruction that works on memory also works on the device, and arithmetic or logic can be done directly on device data. The cost is that some memory addresses are used up by the devices.
   - **Isolated (port-mapped) I/O** – devices have their own separate address space called *ports*. The CPU must use special instructions such as `IN` and `OUT` to reach them.

   **Why the other options are wrong (they are true for memory-mapped I/O):**
   - **a)** Any memory instruction can reach device registers – true.
   - **b)** Part of the memory address space is used for ports – true.
   - **d)** Arithmetic and logic operations can work directly on device data – true.

   **Remember for the exam:**

   | Feature | Memory-mapped I/O | Isolated I/O |
   |---|---|---|
   | Address space | Shared with memory | Separate (ports) |
   | Instructions | Normal memory instructions (LDA, STA, MOV) | Special IN / OUT |
   | Memory available | Reduced | Full |
   | 8085 control signals | MEMR / MEMW | IOR / IOW |
   | 8085 address width for I/O | 16-bit | 8-bit (256 ports) |

   </details>

14. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Memory address registers  
   b) Instruction register  
   c) Memory data stores  
   d) Program counter

   answer: b — Instruction register  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Instruction register.** During the fetch cycle, the word stored at the address in the PC is read from memory and placed in the Instruction Register (IR), where it waits to be decoded.

   The exact path is: PC → MAR → memory read → MDR (MBR) → IR. The MDR is only a temporary stop for whatever comes from memory; the register whose job is to hold the fetched instruction is the IR. The control unit then decodes the opcode in the IR.

   ![CPU block showing MAR on the address bus and MBR on the data bus feeding the IR, with memory and control bus](images/microprocessor-and-computer-architecture-mar-mbr-ir-buses.png)
   *Figure: MAR sends the address on the address bus; the instruction comes back through the MBR into the IR. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a) Memory address register** – it receives the *address* from the PC, not the contents of that location.
   - **c) Memory data stores** – not a standard register name; the MDR only passes the word on to the IR.
   - **d) Program counter** – it supplies the address and is then incremented; it never holds the instruction.

   **Remember for the exam:**
   - PC → MAR (address), memory → MDR → IR (instruction), PC + 1.
   - IR is not visible to the programmer.
   - The opcode part of the IR goes to the decoder in the control unit.

   </details>

15. **Which one is not the flag of the 8086 Microprocessor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Carry Flag  
   b) Parity Flag  
   c) Zero Flag  
   d) State Plag

   answer: d — State Plag  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) State Plag.** The 8086 has no "state flag". Carry, parity and zero are all real 8086 flags. ("Plag" is a printing mistake for "Flag".)

   A *flag* is a single bit that records a fact about the result of the last operation, or controls how the CPU behaves. The 8086 has a 16-bit flag register with **9 active flags**:
   - **6 status (conditional) flags**: Carry (CF), Parity (PF), Auxiliary Carry (AF), Zero (ZF), Sign (SF), Overflow (OF).
   - **3 control flags**: Trap (TF), Interrupt (IF), Direction (DF).

   **Why the other options are wrong:**
   - **a) Carry Flag** – set when an addition makes a carry out (or a subtraction needs a borrow) from the top bit.
   - **b) Parity Flag** – set when the low byte of the result has an even number of 1s.
   - **c) Zero Flag** – set when the result is zero.

   **Remember for the exam:**

   | Flag | Set when / does |
   |---|---|
   | CF | Carry or borrow out of the MSB |
   | PF | Even number of 1s in the low 8 bits |
   | AF | Carry from bit 3 to bit 4 (used for BCD) |
   | ZF | Result is 0 |
   | SF | MSB of the result is 1 (negative) |
   | OF | Signed result too large to fit |
   | TF | Single-step (debug) mode |
   | IF | Allows maskable interrupts |
   | DF | String operations go downward (auto-decrement) |

   - 8085 has 5 flags: S, Z, AC, P, CY (no overflow flag).

   </details>

16. **Which of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) 64-bit processor is more capable than a 32-bit processor because it can handle more data at once  
   (b) A Computer works with Hexa-Decimal number system  
   (c) A 32-bit system can access 232 memory addresses  
   (d) None of the above statements is false

   answer: b — A Computer works with Hexa-Decimal number system  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) A Computer works with Hexa-Decimal number system.** This statement is false. Inside the machine, every value is stored and processed as **binary** — only 0s and 1s.

   A computer is built from millions of tiny switches (transistors). A switch has only two states, ON and OFF, so the natural number system for hardware is **base 2 (binary)**. **Hexadecimal (base 16)** is just a short way for *people* to write long binary numbers: one hex digit stands for exactly 4 bits. For example, `1111 0000` in binary is written `F0` in hex. Memory addresses and colour codes are often shown in hex, but the hardware never "works" in hex.

   **Why the other options are true (so not the answer)**
   - **(a)** A 64-bit processor handles 64 bits in one operation, so it moves more data per step and can address far more memory than a 32-bit processor. True.
   - **(c)** "232" here means $2^{32}$ (the superscript was lost). A 32-bit address gives $2^{32}$ = 4,294,967,296 addresses, i.e. 4 GB of byte-addressable memory. True.
   - **(d)** Wrong, because statement (b) is false.

   **Remember for the exam**

   | System | Base | Digits | Bits per digit |
   |---|---|---|---|
   | Binary | 2 | 0–1 | 1 |
   | Octal | 8 | 0–7 | 3 |
   | Decimal | 10 | 0–9 | – |
   | Hexadecimal | 16 | 0–9, A–F | 4 |

   - 32-bit address space = 4 GB; 64-bit = $2^{64}$ bytes (16 exabytes).

   </details>

17. **In a memory-mapped I/O system, which one is not present?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. LDA  
   B. IN  
   C. ADD  
   D. OUT

   answer: B — IN  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. IN** (with the note that **D. OUT** is equally absent). Memory-mapped I/O reaches devices with ordinary memory instructions, so the special port instructions IN and OUT are not used.

   In *memory-mapped I/O*, every device register has an address in the normal memory space. The CPU uses `LDA`, `STA`, `MOV`, and even `ADD` or `ANA` on device data, exactly as with memory. In *isolated I/O* (also called I/O-mapped or port-mapped I/O), devices live in a separate port space and the CPU must use `IN` (read from a port) and `OUT` (write to a port).

   So both IN and OUT belong to isolated I/O. The question has two correct options; the published key gives B (IN), so B is kept here.

   **Why the other options are wrong:**
   - **A. LDA** – loads the accumulator from a memory address; in memory-mapped I/O this reads a device. It is present.
   - **C. ADD** – arithmetic with a memory operand works directly on device data. It is present.
   - **D. OUT** – also not used in memory-mapped I/O (the same reason as IN), which is why the question is flawed.

   **Remember for the exam:**
   - Memory-mapped I/O: uses memory instructions, MEMR/MEMW signals, 16-bit device address in 8085.
   - Isolated I/O: uses IN/OUT, IOR/IOW signals, 8-bit port address in 8085 (256 input + 256 output ports).
   - 8085 uses IO/M' pin to tell memory and I/O cycles apart.

   </details>

18. **Which is not pipeline hazard?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Resource hazard  
   b) Control hazard  
   c) Address hazard  
   d) Data hazard

   answer: c — Address hazard  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Address hazard.** The three kinds of pipeline hazards are structural (resource), data and control. There is no "address hazard".

   *Pipelining* lets the CPU work on several instructions at once, each in a different stage (fetch, decode, execute, write-back). A *hazard* is a situation that stops the next instruction from entering its stage in the next clock cycle, so the pipeline has to wait (a *stall* or *bubble*).
   - **Structural (resource) hazard** – two instructions need the same hardware at the same time, for example one memory port.
   - **Data hazard** – an instruction needs a result that an earlier instruction has not produced yet.
   - **Control hazard** – after a branch, the CPU does not yet know which instruction comes next.

   ![Four-stage pipeline over clock cycles, with a bubble inserted that delays later instructions](images/microprocessor-and-computer-architecture-pipeline-stall-bubble.png)
   *Figure: A hazard forces a bubble (stall) into the pipeline. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **a) Resource hazard** – another name for a structural hazard; real.
   - **b) Control hazard** – real (branch hazard).
   - **d) Data hazard** – real.

   **Remember for the exam:**

   | Hazard | Cause | Fix |
   |---|---|---|
   | Structural | Same hardware needed twice | Duplicate resources, separate I/D memory |
   | Data | Dependence on an earlier result | Operand forwarding, stalls |
   | Control | Branch / jump | Branch prediction, delayed branch |

   - Data hazard types: RAW (true dependence), WAR (anti), WAW (output). Register renaming removes WAR and WAW.

   </details>

19. **The processor reads an instruction from memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Interpret instruction  
   b) Fetch instruction  
   c) Read instruction  
   d) Fetch data

   answer: b — Fetch instruction  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Fetch instruction.** When the processor reads an instruction from memory, that step is called *instruction fetch*. It is the first step of the instruction cycle.

   The CPU sends the address in the Program Counter to memory, reads the instruction, places it in the Instruction Register, and then increases the PC. After the fetch, the CPU decodes and executes the instruction.

   **Why the other options are wrong:**
   - **a) Interpret instruction** – this is the decode step, done after the fetch.
   - **c) Read instruction** – a plain description, not the standard name of the step.
   - **d) Fetch data** – means getting an *operand* (the data the instruction works on), not the instruction itself.

   **Remember for the exam (Stallings' instruction cycle steps):**
   - **Fetch instruction** – read the instruction from memory.
   - **Interpret instruction** – decode it.
   - **Fetch data** – read any operands from memory or I/O.
   - **Process data** – do the arithmetic or logic.
   - **Write data** – store the result.
   - The time to fetch one instruction is the *fetch cycle*; fetch + execute together make the *instruction cycle*.

   </details>

20. **Microprocessor reference that are available in the cache are called ________:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Cache hits  
   b) Cache line  
   c) Cache memory  
   d) All of these

   answer: a — Cache hits  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Cache hits.** When the processor asks for a memory word and finds it already in the cache, that reference is called a *cache hit*.

   *Cache* is a small, fast memory between the CPU and main memory that keeps copies of recently used data. On each memory reference the CPU first checks the cache. If the word is there, it is a **hit** and the access is very fast. If it is not, it is a **miss**, and the block must be brought from slower main memory.

   **Why the other options are wrong:**
   - **b) Cache line** – the fixed-size block of data that moves between main memory and cache; it is a unit of storage, not a reference result.
   - **c) Cache memory** – the memory itself, not the references found in it.
   - **d) All of these** – only (a) fits.

   **Remember for the exam:**
   - Hit ratio = hits ÷ (hits + misses); miss ratio = 1 − hit ratio.
   - Average access time = hit ratio × cache time + miss ratio × (miss penalty / memory time).
   - Cache works because of *locality of reference*: temporal (same data again soon) and spatial (nearby data soon).
   - Miss types (3 C's): compulsory, capacity, conflict.
   - Mapping methods: direct, fully associative, set-associative.

   </details>

21. **Microprocessor এর কোন অংশে ALU থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   A) Fetch unit  
   B) Control Unit  
   C) Processing Unit  
   D) Flags Unit

   answer: C — Processing Unit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Processing Unit.** The ALU is part of the unit that actually processes data – the processing (execution) unit of the microprocessor.

   A microprocessor is organised into parts with clear jobs. The part that fetches instructions brings them from memory. The control unit decodes them and sends control signals. The **processing unit** (called the *Execution Unit* in the 8086) carries out the work, and the **ALU** inside it performs arithmetic and logic operations. In the 8086, the Execution Unit holds the ALU, the general-purpose registers and the flag register, while the Bus Interface Unit fetches instructions.

   **Why the other options are wrong:**
   - **A) Fetch unit** – only brings instructions from memory (the BIU and its queue in the 8086).
   - **B) Control Unit** – directs and times operations; it does not do the calculations.
   - **D) Flags Unit** – the flag register only records the status of the ALU's results.

   **Remember for the exam:**
   - 8086 = BIU (Bus Interface Unit) + EU (Execution Unit).
   - BIU: segment registers, IP, 6-byte instruction queue, address adder.
   - EU: ALU, general registers (AX, BX, CX, DX), pointer/index registers, flag register.
   - Fetching by BIU while EU executes = simple **pipelining** in 8086.

   </details>

22. **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) Multiplication  
   B) Bitwise OR  
   C) Addition  
   D) Division

   answer: B — Bitwise OR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Bitwise OR.** A bitwise OR is the simplest and fastest of these operations, because each bit of the result depends only on the two bits in the same position – no carry has to travel from bit to bit.

   In an OR, all bits are computed at the same time with one gate level. In **addition**, a carry may need to ripple from the lowest bit to the highest, so it needs more logic (though modern adders are also very fast). **Multiplication** is many additions and shifts, and **division** is many subtractions and shifts, so they take many clock cycles.

   **Why the other options are wrong:**
   - **A) Multiplication** – several cycles (about 3–10 on modern CPUs).
   - **C) Addition** – needs carry propagation; usually 1 cycle but logically more work than OR.
   - **D) Division** – the slowest; tens of cycles.

   **Remember for the exam:**
   - Speed order (fast → slow): bitwise AND/OR/XOR/NOT and shifts ≥ add/subtract > multiply > divide.
   - Shift left by 1 = multiply by 2; shift right by 1 = divide by 2 (unsigned).
   - Compilers replace slow operations with shifts and adds (*strength reduction*).
   - `x & 1` tests whether x is odd; `x | mask` sets bits; `x ^ x` = 0.

   </details>

23. **Sequence Control Register আর কি নামে পরিচিত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 482], [nipu bhai mcq clouditorg exam]*  
   A) Program Counter  
   B) Instruction Counter  
   C) Sequence Register  
   D) Controlling Register

   answer: A — Program Counter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Program Counter.** The *sequence control register* is another name for the program counter, because it controls the sequence (order) in which instructions are executed.

   The program counter holds the address of the next instruction. Normally it simply moves to the next address after each fetch, so instructions run one after another. A jump, branch or call loads a new address into it, which changes the sequence. That is why older textbooks call it the sequence control register.

   **Why the other options are wrong:**
   - **B) Instruction Counter** – some sources use this as another name for the PC, but the textbook name that matches "sequence control register" is Program Counter.
   - **C) Sequence Register** – not a standard register name.
   - **D) Controlling Register** – not a standard register name.

   **Remember for the exam:**

   | Other name | Same register |
   |---|---|
   | Sequence control register | Program counter |
   | Instruction pointer (IP) | Program counter (Intel x86) |
   | Instruction address register | Program counter |
   | Memory buffer register (MBR) | Memory data register (MDR) |
   | Current instruction register (CIR) | Instruction register (IR) |

   - The PC in 8085 is 16-bit; the IP in 8086 is 16-bit.

   </details>

24. **Suppose, the operating clock frequency of a typical CPU is 700 MHz and the number of clocks required for execution of three different instruction types are 4, 8, and 10. If the corresponding appearance rate of the instructions are 30%, 60% and 10%, respectively, how many MIPS does this CPU perform?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   a) 10  
   b) 50  
   c) 70  
   d) 100

   answer: d — 100  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) 100.** Average CPI = 7 cycles, so MIPS = 700 MHz ÷ 7 = 100.

   *CPI* is cycles per instruction. When a program mixes instruction types, we find the **average CPI** by weighting each type by how often it appears. *MIPS* (million instructions per second) = clock rate ÷ (average CPI × $10^6$).

   Step 1: Average CPI = 0.30 × 4 + 0.60 × 8 + 0.10 × 10

   = 1.2 + 4.8 + 1.0 = **7**

   Step 2: Instructions per second = 700 × $10^6$ ÷ 7 = 100 × $10^6$

   Step 3: MIPS = 100 × $10^6$ ÷ $10^6$ = **100**

   **Why the other options are wrong:**
   - **a) 10** – off by a factor of 10.
   - **b) 50** – would need an average CPI of 14.
   - **c) 70** – would need an average CPI of 10 (using only the largest cycle count).

   **Remember for the exam:**
   - Average CPI = Σ (CPI of type × fraction of that type).
   - MIPS = clock rate ÷ (CPI × $10^6$).
   - CPU time = instruction count × CPI ÷ clock rate.
   - A higher MIPS does not always mean faster on real programs, because instruction sets differ.

   </details>

25. **A hardware device that is capable of executing a sequence of instructions is known as:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) CPU  
   B) ALU  
   C) CU  
   D) Processor

   answer: D — Processor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Processor.** A *processor* is the general name for any hardware device that can execute a sequence of instructions (a program).

   A processor repeats the fetch–decode–execute cycle: it reads an instruction from memory, works out what it means, carries it out, and moves to the next one. The CPU is the main processor of a computer, but other chips, such as a GPU or a microcontroller, are also processors. This question is a well-known operating-system MCQ (IndiaBIX), and its key is "processor". Option A (CPU) is close, but the question asks for the general term.

   **Why the other options are wrong:**
   - **A) CPU** – a specific processor (the central one); the question asks for the general device name.
   - **B) ALU** – only does arithmetic and logic; it cannot fetch or sequence instructions by itself.
   - **C) CU** – directs execution but does not perform the operations alone.

   **Remember for the exam:**
   - Processor = executes instructions; microprocessor = a processor on a single chip.
   - CPU = CU + ALU + registers.
   - A computer can have more than one processor (multiprocessor); a chip can have many cores.
   - Program = sequence of instructions; process = a program in execution.

   </details>

26. **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 14  
   D) 16

   answer: D — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 16.** The Intel 8086 is a 16-bit microprocessor, so its main registers are 16 bits wide.

   The 8086 has a 16-bit data bus and 16-bit registers. Its general-purpose registers **AX, BX, CX, DX** are 16-bit, and each can also be used as two 8-bit halves (AH/AL, BH/BL, CH/CL, DH/DL). Its segment registers (CS, DS, SS, ES), pointer and index registers (SP, BP, SI, DI), the instruction pointer (IP) and the flag register are also 16-bit. It has a **20-bit** address bus, so it can address $2^{20}$ = 1 MB of memory.

   **Why the other options are wrong:**
   - **A) 4** – the Intel 4004 was a 4-bit processor.
   - **B) 8** – the 8085 is 8-bit; the 8086 only has 8-bit *halves* of its registers.
   - **C) 14** – not a register width used by Intel processors.

   **Remember for the exam:**

   | Feature | 8085 | 8086 |
   |---|---|---|
   | Data bus / word | 8-bit | 16-bit |
   | Address bus | 16-bit (64 KB) | 20-bit (1 MB) |
   | Flags | 5 | 9 |
   | Pins | 40 | 40 |
   | Instruction queue | None | 6 bytes |

   - 8088 = 8086 with an 8-bit external data bus (4-byte queue).

   </details>

27. **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) লেবেল  
   B) সোর্স  
   C) Opcode  
   D) ডেস্টিনেশন

   answer: C — Opcode  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Opcode.** In `START: MOV AX, BX`, the word `MOV` names the operation to perform, so it is the **opcode** (operation code, written as a mnemonic).

   An assembly language statement has up to four fields:

   ```asm
   START:   MOV   AX, BX    ; copy BX into AX
   label    opcode operands   comment
   ```

   - **Label** (`START`) – a name for this address, used as a jump target. It ends with a colon.
   - **Opcode / mnemonic** (`MOV`) – tells the CPU what to do.
   - **Operands** (`AX, BX`) – the data to work on. In Intel syntax the first operand is the **destination** (AX) and the second is the **source** (BX).
   - **Comment** – after `;`, ignored by the assembler.

   **Why the other options are wrong:**
   - **A) লেবেল (Label)** – the label is `START`.
   - **B) সোর্স (Source)** – the source operand is `BX`.
   - **D) ডেস্টিনেশন (Destination)** – the destination operand is `AX`.

   **Remember for the exam:**
   - Assembler converts mnemonics into machine code.
   - An instruction = opcode + operand(s).
   - `MOV` copies data; it does not change flags.
   - `MOV` cannot copy memory to memory directly in 8086.

   </details>

28. **Register circuit is not use in-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Digital clocks  
   B) Components  
   C) RAM  
   D) Amplifier

   answer: D — Amplifier  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Amplifier.** An amplifier is an analog circuit that makes a signal stronger. It does not store bits, so it does not use register circuits.

   A *register* is a group of flip-flops that stores a binary word, usually moving or loading data on a clock pulse. Registers are digital building blocks, so they are used wherever digital data must be held or shifted: counters and digital clocks (to hold the time digits), memory (RAM cells and their address and data latches), and many digital components such as CPUs, ADC/DAC interfaces and display drivers.

   **Why the other options are wrong:**
   - **A) Digital clocks** – use counters and registers to hold seconds, minutes and hours.
   - **B) Components** – digital components such as CPUs and controllers are full of registers.
   - **C) RAM** – memory uses registers/latches to hold addresses and data (and early memories were built from shift registers).

   **Remember for the exam:**
   - Register = group of flip-flops; n flip-flops store n bits.
   - Shift register types: SISO, SIPO, PISO, PIPO.
   - SIPO converts serial to parallel; PISO converts parallel to serial.
   - Ring counter and Johnson counter are built from shift registers.
   - Amplifier, oscillator and filter are analog circuits.

   </details>

29. **CPU fetches the instruction from memory according to value of-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) Program counter  
   B) status register  
   C) instruction register  
   D) program status word

   answer: A — Program counter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Program counter.** The CPU always fetches the next instruction from the memory address stored in the Program Counter (PC).

   In the fetch step, the PC's value is copied to the MAR and sent to memory. The instruction at that address comes back into the Instruction Register. Then the PC is increased to point at the next instruction. If the instruction is a jump or branch, a new address is loaded into the PC, and the next fetch comes from there.

   **Why the other options are wrong:**
   - **B) status register** – holds flags (zero, carry, sign) about results; it does not hold addresses.
   - **C) instruction register** – holds the instruction *after* it has been fetched.
   - **D) program status word** – the PSW is the accumulator plus flags (in 8085) or the flags/state of the CPU; it is not used as a fetch address.

   **Remember for the exam:**
   - PC = address of the next instruction; IR = current instruction.
   - Fetch micro-steps: PC → MAR, memory → MDR, MDR → IR, PC + 1.
   - Jump/branch/call change the PC; RET loads the PC from the stack.
   - In 8085, PSW = Accumulator + Flag register (16 bits).

   </details>

30. **ALU stores the computed result immediately in** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   A) Memory Address registers  
   B) PC  
   C) General registers  
   D) Accumulator

   answer: D — Accumulator  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Accumulator.** In an accumulator-based CPU, the ALU writes the result of an arithmetic or logic operation straight into the accumulator.

   The *accumulator* (AC) is a special register that feeds one operand into the ALU and also receives the ALU's output. For example, in the 8085, `ADD B` adds register B to the accumulator and leaves the sum in the accumulator. Because the result goes there directly, the next operation can use it at once without another memory access.

   **Why the other options are wrong:**
   - **A) Memory Address registers** – hold the address of a memory location, not results.
   - **B) PC** – holds the address of the next instruction.
   - **C) General registers** – can receive results in register-based machines, but the classic register that gets the ALU result immediately is the accumulator.

   **Remember for the exam:**
   - CPU organisations: single accumulator, general register, stack.
   - Single-accumulator machines use one-address instructions (e.g. `ADD X` means AC = AC + M[X]).
   - Stack machines use zero-address instructions.
   - Flags are updated together with the accumulator after ALU operations.

   </details>

31. **The word length of a computer is measured in-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Bytes  
   B) Millimeters  
   C) Metes  
   D) Bits

   answer: D — Bits  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Bits.** Word length (word size) is the number of **bits** the CPU handles as one unit, for example 16-bit, 32-bit or 64-bit.

   A *word* is the natural unit of data for a processor. The word length is usually the width of its general-purpose registers and data bus. A 64-bit CPU can add two 64-bit numbers in one operation and move 64 bits at a time. A longer word means bigger numbers can be handled in one step and a larger memory can be addressed.

   **Why the other options are wrong:**
   - **A) Bytes** – a word can be described as a number of bytes, but word length is officially stated in bits.
   - **B) Millimeters** and **C) Metes** – units of physical length, not data.

   **Remember for the exam:**
   - 1 nibble = 4 bits; 1 byte = 8 bits.
   - 8085 word = 8 bits; 8086 word = 16 bits; modern PCs = 64 bits.
   - In Intel x86 terms, WORD = 16 bits, DWORD = 32 bits, QWORD = 64 bits.
   - A 32-bit address can reach $2^{32}$ bytes = 4 GB of memory.

   </details>

32. **Central Processing Unit is combination of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Control Storage  
   B) Control and output unit  
   C) Arithmetic Logic and Input Unit  
   D) Arithmetic logic and control unit

   answer: D — Arithmetic logic and control unit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Arithmetic logic and control unit.** The CPU (Central Processing Unit) is built from the ALU, the control unit and a set of registers.

   The CPU is the "brain" of the computer. Inside it there are two main working parts:

   - **ALU (Arithmetic Logic Unit)** – does arithmetic (add, subtract) and logic work (AND, OR, compare).
   - **CU (Control Unit)** – fetches each instruction, decodes it and sends control signals that tell the ALU, memory and I/O what to do.

   Small, very fast storage cells called **registers** sit inside the CPU too and hold the values being worked on.

   ![Block diagram of a computer: input devices feed the CPU, which contains the Control Unit and the Arithmetic/Logic Unit and talks to the Memory Unit, and the CPU sends results to output devices](images/microprocessor-and-computer-architecture-basic-functional-units.webp)
   *Figure: Basic functional units of a computer; the CPU box holds the CU and the ALU. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **A) Control Storage** – control storage is the memory that holds microprograms in a microprogrammed control unit. It is a small part of some control units, not the whole CPU.
   - **B) Control and output unit** – output devices (monitor, printer) are outside the CPU.
   - **C) Arithmetic Logic and Input Unit** – input devices (keyboard, mouse) are also outside the CPU.

   **Remember for the exam**

   | Unit | Job |
   |---|---|
   | ALU | Arithmetic and logic operations |
   | CU | Fetch, decode, generate control signals |
   | Registers | Fastest storage, inside the CPU |
   | Memory unit | Stores program and data (outside the CPU) |
   | Input / Output units | Bring data in / send results out |

   - CPU = ALU + CU (+ registers).
   - A microprocessor is a whole CPU on one chip.

   </details>

33. **The control unit of a microprocessor-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) Stores data in the memory  
   B) accepts input data from keyboard  
   C) Performs arithmetic/logic function  
   D) None of the above

   answer: D — None of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None of the above.** The control unit (CU) only directs the work: it fetches, decodes and sends control signals. It does none of the three jobs listed.

   The control unit is the "manager" of the processor. For every instruction it:

   - fetches the instruction from memory,
   - decodes it (works out what the instruction means),
   - produces **control signals** that tell the ALU, registers, memory and I/O devices what to do and when.

   So the CU tells other parts to work, but it does not do their work itself.

   **Why the other options are wrong**

   - **A) Stores data in the memory** – storing data is the job of memory and registers. The CU only gives the "write" signal.
   - **B) Accepts input data from keyboard** – input comes through the input unit and I/O ports, not the CU.
   - **C) Performs arithmetic/logic function** – that is the job of the **ALU** (Arithmetic Logic Unit).

   **Remember for the exam**

   - Two ways to build a CU: **hardwired** (fixed logic circuits, faster, used in RISC) and **microprogrammed** (control signals stored as micro-instructions in a control memory, flexible, used in CISC).
   - The CU drives the **instruction cycle**: fetch -> decode -> execute.
   - The ALU computes; the CU coordinates; registers hold the values.

   </details>

34. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS nipu bhai mcq 264]*  
   (a) Accumulator  
   (b) Flags  
   (c) Stack Pointer (SP)  
   (d) Program Counter (PC)

   answer: d — Program Counter (PC)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Program Counter (PC).** The Program Counter holds the memory address of the next instruction the CPU will fetch.

   When the CPU fetches an instruction, it reads the address stored in the PC. Right after the fetch, the PC is increased so that it points to the next instruction in memory. A jump, branch or call simply loads a new address into the PC, which is how the program changes its flow. In the 8085 the PC is a 16-bit register; in the 8086 the same job is done by the IP (Instruction Pointer).

   **Why the other options are wrong**

   - **(a) Accumulator** – holds data: one operand and the result of arithmetic/logic work.
   - **(b) Flags** – a set of status bits (zero, carry, sign...) that describe the result of the last operation.
   - **(c) Stack Pointer (SP)** – points to the top of the stack, not to the next instruction.

   **Remember for the exam**

   | Register | What it holds |
   |---|---|
   | PC (Program Counter) | Address of the **next** instruction |
   | IR (Instruction Register) | The instruction being executed **now** |
   | SP (Stack Pointer) | Address of the **top of the stack** |
   | Accumulator (A) | One operand and the result of ALU work |
   | Flag register | Status bits: Sign, Zero, Carry, Parity, Auxiliary carry |
   | MAR / MDR (MBR) | Memory address / data being read or written |

   - In x86 (8086) the PC is called **IP**.

   </details>

35. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Accumulator  
   (b) Flags  
   (c) SP  
   (d) PC

   answer: d — PC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) PC.** PC stands for **Program Counter**; it always holds the address of the next instruction to be fetched and executed.

   During the fetch step, the CPU sends the address in the PC to memory and reads the instruction stored there. The PC is then incremented so it points to the following instruction. When the program jumps, branches or calls a function, a new address is loaded into the PC. In the 8085 the PC is 16 bits wide; in the 8086 the same register is named IP (Instruction Pointer).

   **Why the other options are wrong**

   - **(a) Accumulator** – a data register that keeps an operand and the ALU result.
   - **(b) Flags** – status bits set after an operation (zero, carry, sign, parity...).
   - **(c) SP** – the Stack Pointer points to the top of the stack.

   **Remember for the exam**

   | Register | What it holds |
   |---|---|
   | PC (Program Counter) | Address of the **next** instruction |
   | IR (Instruction Register) | The instruction being executed **now** |
   | SP (Stack Pointer) | Address of the **top of the stack** |
   | Accumulator (A) | One operand and the result of ALU work |
   | Flag register | Status bits: Sign, Zero, Carry, Parity, Auxiliary carry |
   | MAR / MDR (MBR) | Memory address / data being read or written |

   - PC = **Program Counter** (not "Pointer Counter").

   </details>

36. **The register SP in a microprocessor:** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) points to the first instruction  
   (b) Points to the top of the stack  
   (c) holds the base address of the memory  
   (d) Holds the I/O port address

   answer: b — Points to the top of the stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Points to the top of the stack.** SP (Stack Pointer) is a register that holds the memory address of the top of the stack.

   A **stack** is an area of memory that works in **LIFO** order (Last In, First Out): the item stored last comes out first. The CPU uses it to save return addresses during a CALL, to save registers, and during interrupts.

   In the 8085 the SP is a 16-bit register and the stack grows downward (toward lower addresses):

   - **PUSH**: SP is decreased, then the data is written at the new top.
   - **POP**: the data at the top is read, then SP is increased.

   So after every push or pop, SP still points to the current top of the stack.

   **Why the other options are wrong**

   - **(a) points to the first instruction** – the Program Counter tracks instructions, and it points to the *next* one.
   - **(c) holds the base address of the memory** – base addresses are kept in base/segment registers (e.g. CS, DS, SS in the 8086), not in SP.
   - **(d) Holds the I/O port address** – the port address comes from the instruction itself (IN/OUT) or the DX register in the 8086.

   **Remember for the exam**

   - 8085: PUSH/POP work on **2 bytes** (a register pair), so SP changes by 2.
   - 8086: the stack top address is **SS:SP** (Stack Segment + Stack Pointer).
   - CALL pushes the return address; RET pops it back into the PC.
   - PC -> next instruction; SP -> top of stack; IR -> current instruction.

   </details>

### Bus Architecture & Interfaces (14)

1. **Which bus is primarily used to connect high-speed expansion devices such as GPUs?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SATA  
   B) USB  
   C) PCIe  
   D) IDE

   answer: C — PCIe  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) PCIe.** PCI Express (PCIe) is the high-speed expansion interface inside a PC, and graphics cards (GPUs) normally sit in a PCIe x16 slot.

   PCIe replaced the older PCI and AGP buses. Old PCI was a *shared parallel bus*: all cards shared the same wires. PCIe instead gives each device its own **serial, point-to-point link**. A link is made of **lanes**; each lane is a pair of one-way signal pairs, so it can send and receive at the same time. A slot can have x1, x4, x8 or x16 lanes. More lanes means more bandwidth, so GPUs use x16, while a Wi-Fi card may use x1. Fast NVMe SSDs also use PCIe.

   **Why the other options are wrong**

   - **A) SATA** – connects storage drives (HDD, SSD, optical drives), not expansion cards.
   - **B) USB** – an external port for peripherals such as keyboards, mice and pen drives.
   - **D) IDE** – an old parallel interface (PATA) for hard disks and CD drives.

   **Remember for the exam**

   | Interface | Main use |
   |---|---|
   | PCIe | GPUs, NVMe SSDs, network cards (internal, high speed) |
   | AGP | Old dedicated graphics slot (replaced by PCIe) |
   | PCI | Old shared parallel expansion bus |
   | SATA | Internal hard disks and SSDs |
   | IDE / PATA | Older parallel disk interface |
   | USB | External plug-and-play peripherals |
   | SCSI | Disks, tape drives in servers |

   </details>

2. **How many address lines are multiplexed with the data lines in Intel 8086?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 8  
   (b) 32  
   (c) 64  
   (d) 16

   answer: d — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 16.** In the Intel 8086 the lower 16 address lines are shared with the 16 data lines; these pins are named **AD0–AD15**.

   **Multiplexing** means using the same pins for two jobs at different times. The 8086 has a 20-bit address bus (A0–A19) and a 16-bit data bus (D0–D15). To save pins, it uses one set of 16 pins for both:

   - At the start of a bus cycle, pins AD0–AD15 carry the **address** (A0–A15).
   - The **ALE** (Address Latch Enable) signal tells an external latch to catch and hold that address.
   - Then the same pins carry **data** (D0–D15).

   The four highest address lines, **A16–A19**, are multiplexed with **status signals S3–S6**, not with data.

   **Why the other options are wrong**

   - **(a) 8** – this is the **8085** figure. The 8085 has an 8-bit data bus, so only AD0–AD7 are multiplexed.
   - **(b) 32** – the 8086 has only 20 address lines in total.
   - **(c) 64** – far more pins than the 40-pin 8086 has.

   **Remember for the exam**

   | Feature | 8085 | 8086 |
   |---|---|---|
   | Processor size | 8-bit | 16-bit |
   | Address bus | 16-bit (64 KB) | 20-bit (1 MB) |
   | Data bus | 8-bit | 16-bit |
   | Multiplexed pins | AD0–AD7 | AD0–AD15 (+ A16–A19 with S3–S6) |
   | Pins | 40 | 40 |

   - ALE separates address from data in both chips.

   </details>

3. **The address bus flow in——** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Unidirectional  
   b) Bidirectional  
   c) Multidirectional  
   d) Circular

   answer: a — Unidirectional  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Unidirectional.** The address bus carries addresses only one way: from the CPU out to memory and I/O devices.

   A computer has three kinds of bus lines:

   - **Address bus** – the CPU puts the address of the memory location or I/O port it wants on these lines. Memory never sends an address back, so the traffic flows in **one direction**.
   - **Data bus** – carries the actual data. Data must go both ways (CPU writes to memory, CPU reads from memory), so it is **bidirectional**.
   - **Control bus** – carries signals such as Read, Write, interrupt request and clock. Each line has its own direction, so as a group it is described as carrying signals both ways.

   In more complex systems with several "bus masters" (for example a DMA controller that can also drive addresses), the address lines can be driven by more than one device, but the standard textbook answer is unidirectional.

   **Why the other options are wrong**

   - **b) Bidirectional** – this describes the **data bus**.
   - **c) Multidirectional** and **d) Circular** – these are not standard bus terms.

   **Remember for the exam**

   | Bus | Direction | Width decides |
   |---|---|---|
   | Address bus | Unidirectional (CPU -> memory/I/O) | How much memory can be addressed ($2^n$) |
   | Data bus | Bidirectional | How many bits move at once |
   | Control bus | Each line one way, mixed overall | Timing and command signals |

   </details>

4. **What is the typical speed of USB version 3.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) 4.8G bits per second  
   (b) 610 Mbps  
   (c) 6Gbps  
   (d) Both a and b

   answer: d — Both a and b  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Both a and b.** USB 3.0 (*SuperSpeed USB*) is rated at about **4.8–5 Gbit/s**. Divided by 8, that is about **600 MB per second**, which is what option (b) is trying to say.

   **Why it is right**

   USB 3.0 was released in 2008. Its signalling rate is 5 Gbit/s; early announcements and many books quote it as **4.8 Gbit/s**. To change bits per second into bytes per second, divide by 8: 4.8 Gbit/s ÷ 8 = 600 MB/s (5 Gbit/s ÷ 8 = 625 MB/s). So options (a) and (b) describe the same speed in two units.

   A note on (b): it is printed as "610 Mbps" (mega*bits*), but it only makes sense as about 600 **MB/s** (mega*bytes*). Read literally, 610 Mbit/s would be barely faster than USB 2.0. The exam key treats (a) and (b) as the same speed, so (d) is the expected answer. Also, in real use USB 3.0 transfers less – around 400–450 MB/s – because of encoding and protocol overhead.

   **Why the other options are wrong**

   - **(a) alone or (b) alone** – each gives only one form of the same speed, so "Both" is the fuller answer.
   - **(c) 6Gbps** – this is the speed of **SATA III** (the interface for internal disks), not USB 3.0.

   **Remember for the exam**

   | Version | Marketing name | Speed |
   |---|---|---|
   | USB 1.1 | Full Speed | 12 Mbit/s |
   | USB 2.0 | Hi-Speed | 480 Mbit/s |
   | USB 3.0 / 3.2 Gen 1 | SuperSpeed | 5 Gbit/s |
   | USB 3.1 / 3.2 Gen 2 | SuperSpeed+ | 10 Gbit/s |
   | USB 3.2 Gen 2x2 | – | 20 Gbit/s |
   | USB4 | – | 40 Gbit/s |

   - USB 3.0 ports are often blue inside.
   - 1 byte = 8 bits; "b" = bits and "B" = bytes.

   </details>

5. **Communication path between a computer microprocessor and main memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) System bus  
   b) ISA bus  
   c) PCI bus  
   d) Local bus

   answer: a — System bus  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) System bus.** The system bus is the set of lines that joins the processor to main memory (and to I/O), made of the address, data and control buses.

   A **bus** is a group of shared wires that carries signals between parts of a computer. The **system bus** is the main one: it links the CPU, the main memory and the I/O units. It has three parts:

   - **Address bus** – says *where* (which memory location).
   - **Data bus** – carries *what* (the actual data).
   - **Control bus** – says *how/when* (read, write, timing).

   ![Diagram showing CPU, Memory and Input/Output boxes connected to three shared buses — control bus, address bus and data bus — grouped together as the system bus](images/microprocessor-and-computer-architecture-system-bus-control-address-data.svg)
   *Figure: The system bus = control bus + address bus + data bus connecting CPU, memory and I/O. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - **b) ISA bus** – Industry Standard Architecture, an old *expansion* bus for add-in cards, not the CPU–memory path.
   - **c) PCI bus** – an expansion bus for cards such as network or sound cards.
   - **d) Local bus** – a bus tied closely to the CPU for fast devices (e.g. VESA local bus for video); it is not the general name of the CPU–memory path asked here.

   **Remember for the exam**

   - System bus = address + data + control buses.
   - Front-side bus (FSB) = the older name for the CPU-to-chipset/memory link in Intel PCs.
   - Expansion buses: ISA -> PCI -> AGP -> PCIe.
   - Address bus width decides addressable memory; data bus width decides bits per transfer.

   </details>

6. **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) 8-bit  
   B) 16-bit  
   C) 20-bit  
   D) 32-bit

   answer: C — 20-bit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 20-bit.** The Intel 8086 has a 20-bit external address bus (A0–A19), so it can address $2^{20}$ = 1,048,576 bytes = **1 MB** of memory.

   The 8086 is a **16-bit** processor: its registers and data bus are 16 bits wide. But a 16-bit address can reach only 64 KB, which is too small. So Intel gave it 20 address lines and used **segmentation** to build a 20-bit address from two 16-bit values:

   $$\text{Physical address} = \text{Segment} \times 16 + \text{Offset}$$

   The segment register is shifted left by 4 bits (multiplied by 16) and the offset is added, giving 20 bits. The lower 16 lines (AD0–AD15) are multiplexed with data, and A16–A19 are multiplexed with status signals.

   **Why the other options are wrong**

   - **A) 8-bit** – would address only $2^8$ = 256 bytes.
   - **B) 16-bit** – that is the 8086's **data bus** width (and the 8085's address bus).
   - **D) 32-bit** – belongs to later 32-bit chips such as the 80386.

   **Remember for the exam**

   | Chip | Data bus | Address bus | Max memory |
   |---|---|---|---|
   | 8085 | 8-bit | 16-bit | 64 KB |
   | 8086 | 16-bit | 20-bit | 1 MB |
   | 8088 | 8-bit (external) | 20-bit | 1 MB |
   | 80286 | 16-bit | 24-bit | 16 MB |
   | 80386 | 32-bit | 32-bit | 4 GB |

   </details>

7. **What is the Address bit for an 8-bit Microprocessor?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 16  
   D) None

   answer: C — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 16.** Typical 8-bit microprocessors such as the Intel 8085 and Zilog Z80 have a **16-bit address bus**, so they can address $2^{16}$ = 65,536 bytes = **64 KB**.

   The "8-bit" in "8-bit microprocessor" describes the **data width**: the processor handles 8 bits of data at a time and has an 8-bit data bus. The **address bus** is a separate set of lines and is usually wider. With only 8 address lines a chip could reach just 256 bytes, which is far too little, so 8-bit processors use 16 address lines. (Strictly, the address width is a design choice for each chip, but the classic 8-bit processors all use 16 bits, which is what the question expects.)

   **Why the other options are wrong**

   - **A) 4** – $2^4$ = only 16 locations.
   - **B) 8** – mixes up the data width with the address width; it would give only 256 bytes.
   - **D) None** – 16 is the standard textbook figure, so this is not needed.

   **Remember for the exam**

   - Number of addressable locations = $2^n$, where $n$ = number of address lines.
   - 8085: 8-bit data bus, 16-bit address bus, 64 KB memory, 40 pins.
   - 8086: 16-bit data bus, 20-bit address bus, 1 MB memory.
   - 10 lines = 1 K, 16 lines = 64 K, 20 lines = 1 M, 32 lines = 4 G.

   </details>

8. **Physical connection between Microprocessor Memory and other parts is called-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) Address bus  
   B) Data Bus  
   C) path  
   D) Hub

   answer: B — Data Bus  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Data Bus.** The physical lines that connect the microprocessor, memory and other parts are called a **bus**; of the options, the data bus is the one that carries the actual information between all of them.

   A **bus** is a set of shared wires (lines) that links the parts of a computer. There are three kinds:

   - **Data bus** – carries the data and instructions themselves. It connects the CPU, memory and I/O devices and works in both directions.
   - **Address bus** – carries only the address of the location to be used, from the CPU outward.
   - **Control bus** – carries read/write and timing signals.

   The question really describes "the bus" in general (textbooks call a bus a *communication pathway*). Since "bus" alone is not printed, the data bus is the best match, because it is the path along which information actually travels between the microprocessor, memory and other parts.

   **Why the other options are wrong**

   - **A) Address bus** – it only tells *where* to read or write; it does not carry the information itself.
   - **C) path** – too vague; "path" is not the technical name of the connection.
   - **D) Hub** – a hub is a networking device that joins computers in a LAN, not lines inside a computer.

   **Remember for the exam**

   | Bus | Carries | Direction |
   |---|---|---|
   | Data bus | Data and instructions | Bidirectional |
   | Address bus | Memory/I/O addresses | Unidirectional |
   | Control bus | Read, write, clock, interrupt signals | Mixed |

   - All three together form the **system bus**.

   </details>

9. **USB stands for-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Universal Serial Bus  
   B) Universal Series Bus  
   C) Universal Serial Bits  
   D) Universal Series Bits

   answer: A — Universal Serial Bus  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Universal Serial Bus.** USB is the standard port for connecting peripherals such as keyboards, mice, printers and flash drives.

   "**Serial**" means data is sent one bit after another over a single data path, instead of many bits side by side as in a parallel port. USB was introduced in 1996 by a group of companies including Intel, Microsoft, IBM and Compaq, and is now looked after by the **USB Implementers Forum (USB-IF)**. It replaced many older ports (serial, parallel, PS/2, game port) with one plug-and-play connector that can also supply power.

   **Why the other options are wrong**

   - **B) Universal Series Bus** – the word is "Serial", not "Series".
   - **C) Universal Serial Bits** and **D) Universal Series Bits** – the last word is "Bus".

   **Remember for the exam**

   | Version | Max speed |
   |---|---|
   | USB 1.1 | 12 Mbps (Full Speed) |
   | USB 2.0 | 480 Mbps (High Speed) |
   | USB 3.0 (3.2 Gen 1) | 5 Gbps |
   | USB 3.1 (3.2 Gen 2) | 10 Gbps |
   | USB4 | 40 Gbps and more |

   - USB supports **hot plugging** (connect without restarting) and up to 127 devices per host controller.
   - USB Type-C is a connector shape, not a speed.

   </details>

10. **A single communication system that transfers and connects the data between major components inside a computer is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Address Bus  
   B) Data Bus  
   C) System Bus  
   D) Control Bus

   answer: C — System Bus  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) System Bus.** The system bus is the single shared communication system that connects the major components inside a computer — CPU, main memory and I/O.

   A **bus** is a set of wires shared by several devices. Instead of wiring every part directly to every other part, a computer uses one **system bus** that everyone connects to. It has three groups of lines:

   - **Address bus** – which memory location or device is being used,
   - **Data bus** – the data itself,
   - **Control bus** – the command and timing (read, write, clock, interrupt).

   Because the question says "a **single** communication system" that connects the **major components**, it means the whole system bus, not just one of its parts.

   **Why the other options are wrong**

   - **A) Address Bus** – only one part of the system bus; it carries addresses, not data.
   - **B) Data Bus** – also only one part; it needs the address and control lines to work.
   - **D) Control Bus** – only carries control/timing signals.

   **Remember for the exam**

   - System bus = address bus + data bus + control bus.
   - Address bus: unidirectional. Data bus: bidirectional.
   - Address width -> memory size ($2^n$ locations). Data width -> bits moved per transfer.
   - Modern PCs use several buses (memory bus, PCIe, USB) instead of one single system bus.

   </details>

11. **Which bus used to connect the monitor to the CPU?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   A) PCI bus  
   B) STE bus  
   C) Memory bus  
   D) SCSI bus

   answer: A — PCI bus  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) PCI bus.** A monitor plugs into the graphics (video) card, and that card connects to the CPU through the PCI expansion bus (today PCI Express).

   **PCI** (Peripheral Component Interconnect) is an expansion bus: a set of slots on the motherboard where add-in cards plug in. The video card turns the CPU's data into a picture signal that goes out to the monitor through a VGA, DVI or HDMI port. So the path from CPU to monitor is: CPU -> PCI/AGP/PCIe bus -> graphics card -> monitor cable.

   Some question banks print "SCSI bus" as the answer to this question, but SCSI is mainly used for storage devices, so PCI is the better answer.

   **Why the other options are wrong**

   - **B) STE bus** – a small industrial bus used in 8-bit control systems, not in PCs for video.
   - **C) Memory bus** – connects the CPU (or memory controller) to RAM only.
   - **D) SCSI bus** – Small Computer System Interface; used mainly for hard disks, tape drives and scanners.

   **Remember for the exam**

   | Bus | Connects |
   |---|---|
   | PCI | Add-in cards (old video, sound, network) |
   | AGP | Dedicated graphics card slot (after PCI) |
   | PCIe | Modern graphics cards (x16), NVMe SSDs |
   | Memory bus | CPU/memory controller <-> RAM |
   | SCSI / SATA | Storage devices |
   | USB | External peripherals |

   </details>

12. **What does the term SCSI stand for?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Small Computer Software Interface  
   (b) Small Computer System Interface  
   (c) Small Computer Storage Interface  
   (d) Small Computer Storage Interface

   answer: b — Small Computer System Interface  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Small Computer System Interface.** SCSI, pronounced "scuzzy", is a set of standards for connecting computers to devices and moving data between them.

   SCSI was first published in 1986 as a **parallel bus**: several devices share one cable, and each device gets an ID number (0–7 on a narrow bus, 0–15 on a wide bus). It was popular in servers and high-end workstations for **hard disks, tape drives, CD drives and scanners**. Normal low-cost PCs mostly used IDE/ATA instead. Today parallel SCSI has been replaced by **SAS** (Serial Attached SCSI), and the SCSI command set lives on in **iSCSI** (SCSI commands sent over a TCP/IP network) and USB Attached SCSI.

   **Why the other options are wrong**

   - **(a) Small Computer Software Interface** – SCSI is a hardware interface; the word is "System".
   - **(c) / (d) Small Computer Storage Interface** – it is used a lot for storage, but the word in the name is "System". (Both options are printed the same.)

   **Remember for the exam**

   | Acronym | Full form |
   |---|---|
   | SCSI | Small Computer System Interface |
   | SAS | Serial Attached SCSI |
   | iSCSI | Internet SCSI (SCSI over TCP/IP, used in SANs) |
   | SATA | Serial Advanced Technology Attachment |
   | IDE | Integrated Drive Electronics |
   | USB | Universal Serial Bus |

   </details>

13. **Intel 8086 (16-bit) microprocessor has a —— bit address bus.** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) 8  
   (b) 16  
   (c) 20  
   (d) 32

   answer: c — 20  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 20.** The 8086 is a 16-bit processor, but it has a 20-bit address bus, so it can address $2^{20}$ = 1,048,576 bytes = **1 MB**.

   The **address bus** is the set of lines the CPU uses to tell memory which location it wants. With $n$ address lines the CPU can name $2^n$ different locations. "16-bit processor" describes the size of the registers and the data bus (16 bits), not the address bus.

   A 16-bit register cannot hold a 20-bit address, so the 8086 uses **segmentation**:

   $$\text{Physical address} = \text{Segment} \times 16 + \text{Offset}$$

   Example: segment 2000H and offset 0010H give 20000H + 0010H = **20010H**.

   **Why the other options are wrong**

   - **(a) 8** – would reach only 256 bytes.
   - **(b) 16** – this is the 8086's data bus width, and the 8085's address bus width (64 KB).
   - **(d) 32** – that is the 80386's address bus (4 GB).

   **Remember for the exam**

   - 8086: 16-bit data bus, 20-bit address bus, 1 MB memory, 40 pins.
   - AD0–AD15 are multiplexed address/data lines; A16–A19 share pins with status signals S3–S6.
   - Segment registers: CS, DS, SS, ES. Each segment is at most 64 KB.
   - The 8086 has two units: BIU (Bus Interface Unit) and EU (Execution Unit).

   </details>

14. **A 16-bit address bus can address a maximum of KB memory.** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) 16  
   (b) 32  
   (c) 64  
   (d) 128

   answer: c — 64  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 64.** A 16-bit address bus can make $2^{16}$ = 65,536 different addresses; at one byte per address that is 65,536 / 1024 = **64 KB**.

   Each address line carries one bit (0 or 1). With $n$ lines, the number of different patterns is $2^n$, and each pattern selects one memory location.

   ```text
   Step 1: addresses = 2^16 = 65,536
   Step 2: 1 KB = 1,024 bytes
   Step 3: 65,536 / 1,024 = 64 KB
   ```

   The 8085 microprocessor has exactly this: a 16-bit address bus and 64 KB of addressable memory (addresses 0000H to FFFFH).

   **Why the other options are wrong**

   - **(a) 16** – that is the number of lines, not the memory size ($2^{14}$ lines would give 16 KB).
   - **(b) 32** – would need 15 address lines ($2^{15}$ = 32 KB).
   - **(d) 128** – would need 17 address lines ($2^{17}$ = 128 KB).

   **Remember for the exam**

   | Address lines | Locations | Size |
   |---|---|---|
   | 10 | $2^{10}$ | 1 KB |
   | 16 | $2^{16}$ | 64 KB |
   | 20 | $2^{20}$ | 1 MB |
   | 24 | $2^{24}$ | 16 MB |
   | 32 | $2^{32}$ | 4 GB |

   - Reverse question: memory of $M$ bytes needs $\log_2 M$ address lines (e.g. 4 KB needs 12 lines).

   </details>

### Processor Generations & RISC vs CISC (10)

1. **Which of the following is NOT a feature of modern microprocessors?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) Multi-core architecture  
   (b) Cache memory support  
   (c) Parallel processing capability  
   (d) Mechanical storage of instructions

   answer: d — Mechanical storage of instructions  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Mechanical storage of instructions.** Modern microprocessors are fully electronic chips; they keep instructions and data in electronic circuits (registers, cache), with no moving parts.

   A **microprocessor** is a complete CPU built on a single silicon chip from billions of transistors. Everything inside it — registers, cache, ALU, control unit — is electronic and switches in nanoseconds. Mechanical storage (moving parts such as the spinning platters and arm of a hard disk, or old punched cards) is far too slow to be part of a processor and is never built into one.

   **Why the other options are features of modern processors**

   - **(a) Multi-core architecture** – several complete processing units (*cores*) are put on one chip, so several tasks can run at the same time.
   - **(b) Cache memory support** – small, very fast SRAM memory (L1, L2, L3) is built on the chip to keep frequently used data close to the cores.
   - **(c) Parallel processing capability** – through multiple cores, pipelining, superscalar execution and SIMD instructions, processors work on many instructions or data items at once.

   **Remember for the exam**

   - Other modern features: **pipelining**, **branch prediction**, **out-of-order execution**, **hyper-threading** (two threads per core), integrated graphics, 64-bit instruction sets.
   - Cache levels: L1 (smallest, fastest, per core) -> L2 -> L3 (largest, shared).
   - Moore's Law: the number of transistors on a chip roughly doubles about every two years.

   </details>

2. **Intel 4004, the first microprocessor (introduced in 1971), was a:** *[nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) 4-bit processor  
   (b) 8-bit processor  
   (c) 16-bit processor  
   (d) 32-bit processor

   answer: a — 4-bit processor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 4-bit processor.** The Intel 4004, released in November 1971, was the first commercial single-chip microprocessor, and it worked on 4 bits of data at a time.

   The 4004 was designed for the **Busicom** calculator. It had about **2,300 transistors**, ran at about **740 kHz**, and was made with a 10 µm process. Federico Faggin led the design, with Ted Hoff, Stanley Mazor and Masatoshi Shima. Its 4-bit data width was enough for calculators, because one decimal digit (0–9) fits in 4 bits (BCD).

   **Why the other options are wrong**

   - **(b) 8-bit** – the first 8-bit Intel chip was the **8008** (1972), followed by the 8080 and 8085.
   - **(c) 16-bit** – Intel's 16-bit chip was the **8086** (1978).
   - **(d) 32-bit** – Intel's first 32-bit x86 chip was the **80386** (1985).

   **Remember for the exam**

   | Chip | Year | Bits |
   |---|---|---|
   | 4004 | 1971 | 4-bit (first microprocessor) |
   | 8008 | 1972 | 8-bit |
   | 8080 | 1974 | 8-bit |
   | 8085 | 1976 | 8-bit |
   | 8086 | 1978 | 16-bit |
   | 80386 | 1985 | 32-bit |

   - The microprocessor marks the **fourth generation** of computers.

   </details>

3. **Which of the following is a computer architecture in which a processor executes the same instruction on multiple data?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) MIMD  
   (b) MISD  
   (c) SIMD  
   (d) SISD

   answer: c — SIMD  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) SIMD.** SIMD stands for **Single Instruction, Multiple Data**: one instruction is applied to many data items at the same time.

   This name comes from **Flynn's taxonomy**, which groups computers by how many instruction streams and data streams they handle at once. In SIMD, one control unit sends the same instruction to many processing elements, and each one works on its own piece of data. For example, "add 1" can be done to all eight numbers in an array in one step. This suits work that repeats the same operation on large data: image processing, graphics (GPUs), and vector instruction sets such as Intel SSE/AVX and ARM NEON.

   ![SIMD diagram: one instruction pool feeds the same instruction to four processors, and each processor takes different data from a shared data pool](images/microprocessor-and-computer-architecture-flynn-simd.webp)
   *Figure: SIMD — one instruction stream, many processors, each on different data. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) MIMD** – many processors run *different* instructions on different data (multicore CPUs, clusters).
   - **(b) MISD** – different instructions on the *same* data; rare, used for fault tolerance.
   - **(d) SISD** – one instruction on one data item at a time (a classic single-core computer).

   **Remember for the exam**

   | Class | Instruction streams | Data streams | Example |
   |---|---|---|---|
   | SISD | 1 | 1 | Uniprocessor (von Neumann) |
   | SIMD | 1 | Many | Vector/array processors, GPUs |
   | MISD | Many | 1 | Fault-tolerant systems (rare) |
   | MIMD | Many | Many | Multicore, multiprocessors, clusters |

   </details>

4. **How many core/threads does the Intel Core i7-9700K processor have?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [nipu bhai mcq 236], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 939]*  
   (a) 6/12  
   (b) 4/8  
   (c) 8/8  
   (d) 8/16

   answer: c — 8/8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 8/8.** The Intel Core i7-9700K has **8 cores and 8 threads**. It does not support Hyper-Threading, so each core runs only one thread.

   **Why it is right**

   A *core* is a complete processing unit inside the CPU chip. A *thread* is a stream of instructions that a core runs. With Intel **Hyper-Threading** (simultaneous multithreading), one core can run two threads at once, so threads = 2 × cores. Intel turned Hyper-Threading **off** for the 9th-generation Core i7. So the i7-9700K has 8 physical cores and only 8 threads. Its base clock is 3.6 GHz, its turbo is up to 4.9 GHz, and it has 12 MB of cache.

   **Why the other options are wrong**

   - **(a) 6/12** – this is the previous i7-8700K (8th generation): 6 cores with Hyper-Threading.
   - **(b) 4/8** – this matches older quad-core i7 chips such as the i7-7700K.
   - **(d) 8/16** – this is the Core i9-9900K, which has 8 cores *with* Hyper-Threading.

   **Remember for the exam**

   | Processor | Cores / Threads | Hyper-Threading |
   |---|---|---|
   | Core i7-7700K | 4 / 8 | Yes |
   | Core i7-8700K | 6 / 12 | Yes |
   | Core i7-9700K | 8 / 8 | No |
   | Core i9-9900K | 8 / 16 | Yes |

   - Threads = cores × 2 when Hyper-Threading is on; threads = cores when it is off.
   - The "K" suffix means the chip is unlocked for overclocking.

   </details>

5. **Ice Lake CPU is intel’s code name for the processor of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 11^{\text{th}} generation  
   b) 8^{\text{th}} generation  
   c) 9^{\text{th}} generation  
   d) 10^{\text{th}} generation

   answer: d — 10^{\text{th}} generation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) 10th generation.** Ice Lake is Intel's code name for its 10th-generation Core processors for laptops, launched in 2019 on Intel's 10 nm process.

   Intel gives each processor family a **code name** (usually a lake). Ice Lake used the new **Sunny Cove** core design and was Intel's first large-volume 10 nm chip. It came only in mobile (laptop) versions, so Intel also sold **Comet Lake** (14 nm) under the same "10th Generation Core" name for desktops and high-power laptops. Ice Lake chips have model numbers such as Core i7-1065G7, where "10" marks the generation and "G7" the graphics level.

   **Why the other options are wrong**

   - **a) 11th generation** – that is **Tiger Lake** (laptops) and **Rocket Lake** (desktops).
   - **b) 8th generation** – **Coffee Lake** / Kaby Lake Refresh / Whiskey Lake.
   - **c) 9th generation** – **Coffee Lake Refresh**.

   **Remember for the exam**

   | Generation | Code name |
   |---|---|
   | 6th | Skylake |
   | 7th | Kaby Lake |
   | 8th | Coffee Lake |
   | 9th | Coffee Lake Refresh |
   | 10th | Ice Lake (mobile, 10 nm), Comet Lake (14 nm) |
   | 11th | Tiger Lake, Rocket Lake |
   | 12th | Alder Lake (hybrid P-cores + E-cores) |
   | 13th | Raptor Lake |

   </details>

6. **In core i7-8650U processor, here U means:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Ultra low power  
   b) Ultra high power  
   c) Upgrade version  
   d) Upgrade processor

   answer: a — Ultra low power  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Ultra low power.** The **U** suffix marks a laptop chip built for low power use (about 15 W) and long battery life; it is commonly called "ultra-low power".

   An Intel Core name such as **i7-8650U** has three parts:

   - **i7** – the brand tier (i3 < i5 < i7 < i9).
   - **8650** – the first digit **8** gives the generation (8th gen); the rest is the model (SKU) number.
   - **U** – the suffix that tells what kind of chip it is.

   Intel's own suffix table now describes U as "power efficient" for mobile, and Y as "extremely low power". U chips trade some speed for low heat, which suits thin laptops.

   **Why the other options are wrong**

   - **b) Ultra high power** – high-performance laptop chips use **H** / **HK**, not U.
   - **c) Upgrade version** and **d) Upgrade processor** – no Intel suffix means "upgrade".

   **Remember for the exam**

   | Suffix | Meaning |
   |---|---|
   | U | Power efficient / ultra-low power (thin laptops) |
   | Y | Extremely low power |
   | H | High performance mobile |
   | HK | High performance mobile, unlocked |
   | K | Unlocked desktop (can be overclocked) |
   | F | Needs a separate graphics card (no integrated GPU) |
   | G1–G7 | Graphics level on newer mobile chips |
   | T | Power-optimised desktop |

   </details>

7. **Which one is the 7$^{th}$ Generation intel processor?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   A) Intel core i7-9850HL  
   B) Intel core i5-7200U  
   C) Intel core i5-9400H  
   D) Intel core i9-10900K

   answer: B — Intel core i5-7200U  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Intel core i5-7200U.** In Intel Core model numbers, the digits right after the dash start with the generation; **7**200U is therefore 7th generation (Kaby Lake).

   How to read the number:

   - Four-digit numbers (e.g. 7200, 9400): the **first digit** is the generation.
   - Five-digit numbers (e.g. 10900): the **first two digits** are the generation (10th, 11th, 12th...).
   - The letters at the end show the type: U = low-power laptop, H = high-performance laptop, K = unlocked desktop.

   So i5-**7**200U is a 7th-gen Core i5 low-power laptop chip.

   **Why the other options are wrong**

   - **A) i7-9850HL** – **9**850 = 9th generation.
   - **C) i5-9400H** – **9**400 = 9th generation.
   - **D) i9-10900K** – **10**900 = 10th generation (Comet Lake).

   **Remember for the exam**

   | Model | Generation | Code name |
   |---|---|---|
   | i5-6200U | 6th | Skylake |
   | i5-7200U | 7th | Kaby Lake |
   | i7-8650U | 8th | Kaby Lake R |
   | i5-9400 | 9th | Coffee Lake Refresh |
   | i9-10900K | 10th | Comet Lake |
   | i7-1065G7 | 10th | Ice Lake |
   | i7-1165G7 | 11th | Tiger Lake |

   </details>

8. **Compared to CISC and RISC, processors (at the same clock) are -----** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   A) Faster  
   B) slower  
   C) similar  
   D) undefined

   answer: A — Faster  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Faster.** At the same clock speed, a RISC processor is generally faster than a CISC one, because its simple instructions mostly finish in one clock cycle and are easy to pipeline.

   **RISC** (Reduced Instruction Set Computer) uses a small set of simple, fixed-length instructions. **CISC** (Complex Instruction Set Computer) has many complex, variable-length instructions, and one instruction can take many cycles.

   If both processors run at the same clock (same time per cycle), the RISC chip spends fewer cycles on each instruction. Its uniform instructions also keep the **pipeline** (an assembly line where several instructions are in different stages at once) full. This is why the standard textbook answer is "faster".

   Note: a RISC program needs **more instructions** for the same job, so the real result depends on the program; but the exam answer is "faster".

   **Why the other options are wrong**

   - **B) slower** – opposite of the design goal of RISC.
   - **C) similar** – ignores the difference in cycles per instruction.
   - **D) undefined** – the comparison is well defined in textbooks.

   **Remember for the exam**

   | Feature | RISC | CISC |
   |---|---|---|
   | Instructions | Few, simple | Many, complex |
   | Instruction length | Fixed | Variable |
   | Cycles per instruction | Mostly 1 | Many |
   | Control unit | Hardwired | Microprogrammed |
   | Registers | Many | Fewer |
   | Memory access | Only LOAD/STORE | Many instructions use memory |
   | Pipelining | Easy | Harder |
   | Code size | Larger | Smaller |
   | Examples | ARM, MIPS, RISC-V, SPARC | Intel x86, Motorola 68000, VAX |

   - CPU time = Instructions per program x Cycles per instruction x Time per cycle.

   </details>

9. **At the same clock speed compared to CISC, RISC processor works ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*  
   a. faster  
   b. Slower  
   c. at same speed  
   d. none

   answer: a — faster  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. faster.** With the same clock, RISC is faster because most of its simple instructions complete in a single cycle and flow smoothly through the pipeline.

   **RISC** (Reduced Instruction Set Computer) keeps instructions small and regular: fixed length, few addressing modes, and only LOAD/STORE instructions touch memory. Everything else works on registers. Because each instruction is simple, the control unit can be **hardwired** (fixed logic, fast) and an instruction can be finished in about one clock cycle.

   **CISC** (Complex Instruction Set Computer) packs more work into one instruction, but such an instruction needs several cycles and is usually run by a slower **microprogrammed** control unit. Its variable lengths also make pipelining harder.

   So at equal clock speed, RISC does more instructions per second. (A RISC program does need more instructions for the same task; the exam answer still is "faster".)

   **Why the other options are wrong**

   - **b. Slower** – CISC is the one with multi-cycle instructions.
   - **c. at same speed** – the cycles per instruction differ, so the speed differs.
   - **d. none** – "faster" is the correct choice.

   **Remember for the exam**

   | Feature | RISC | CISC |
   |---|---|---|
   | Instructions | Few, simple | Many, complex |
   | Instruction length | Fixed | Variable |
   | Cycles per instruction | Mostly 1 | Many |
   | Control unit | Hardwired | Microprogrammed |
   | Registers | Many | Fewer |
   | Memory access | Only LOAD/STORE | Many instructions use memory |
   | Pipelining | Easy | Harder |
   | Code size | Larger | Smaller |
   | Examples | ARM, MIPS, RISC-V, SPARC | Intel x86, Motorola 68000, VAX |

   - CPU time = Instructions per program x Cycles per instruction x Time per cycle.

   </details>

10. **Intel 8085 microprocessor is a ______ bit microprocessor.** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) 8  
   (b) 16  
   (c) 32  
   (d) 64

   answer: a — 8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 8.** The Intel 8085 is an 8-bit microprocessor: its ALU, accumulator and data bus all handle 8 bits at a time.

   The "bit size" of a processor is the number of data bits it can process in one operation. In the 8085:

   - the **data bus** is 8 bits (D0–D7, multiplexed with A0–A7 as AD0–AD7),
   - the **accumulator** and general registers (B, C, D, E, H, L) are 8 bits,
   - the **ALU** works on 8-bit numbers.

   Its **address bus**, however, is 16 bits, which lets it address $2^{16}$ = 64 KB of memory. Registers can also be paired (BC, DE, HL) to hold 16-bit values, and PC and SP are 16 bits; this does not make it a 16-bit processor.

   **Why the other options are wrong**

   - **(b) 16** – that is the 8085's address bus width, and the size of the **8086**.
   - **(c) 32** – e.g. Intel 80386.
   - **(d) 64** – modern x86-64 processors.

   **Remember for the exam**

   - 8085: 8-bit, 40 pins, 16-bit address bus (64 KB), +5 V single supply, 3 MHz (3.07 MHz) clock, 5 hardware interrupts (TRAP, RST 7.5, 6.5, 5.5, INTR).
   - 8085 flags (5): Sign, Zero, Auxiliary Carry, Parity, Carry.
   - 8086: 16-bit, 20-bit address bus (1 MB).

   </details>

## Memory Hierarchy (56)

1. **Which memory type is commonly used in servers to detect and correct memory errors?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SRAM  
   B) SDRAM  
   C) ECC RAM  
   D) VRAM

   answer: C — ECC RAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) ECC RAM.** ECC (Error-Correcting Code) memory stores extra check bits so it can detect and correct memory errors, which is why servers use it.

   Memory bits can flip by accident, for example when a cosmic-ray particle hits a memory cell. On a desktop this may cause a rare crash, but in a server running a bank database it could silently corrupt data. **ECC memory** solves this. When data is written, the memory controller computes extra **check bits** (based on a Hamming-type code) and stores them with the data, for example 8 check bits for every 64 data bits (a 72-bit word). When the data is read, the check bits are recomputed and compared. The usual scheme is **SECDED**: Single Error Correction, Double Error Detection — it fixes any one wrong bit and reports two wrong bits.

   **Why the other options are wrong**

   - **A) SRAM** – Static RAM, a fast memory type used for CPU cache; it has no built-in error correction.
   - **B) SDRAM** – Synchronous DRAM, ordinary main memory timed by the system clock; it can be ECC or non-ECC.
   - **D) VRAM** – Video RAM used on graphics cards.

   **Remember for the exam**

   - **Parity** memory: 1 extra bit, can **detect** a single-bit error but cannot correct it.
   - **ECC**: corrects single-bit errors, detects double-bit errors (SECDED).
   - ECC costs a little more and can be slightly slower (about 2–3%).
   - Registered (buffered) ECC DIMMs are typical in servers.

   </details>

2. **Which of the following is the fastest storage location?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) L2 cache  
   (b) CPU register  
   (c) RAM  
   (d) Hard disk

   answer: b — CPU register  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) CPU register.** Registers are built inside the CPU core itself, so the processor can read them in a single clock cycle — faster than any cache, RAM or disk.

   The **memory hierarchy** arranges storage in levels. The higher the level, the faster and more costly per bit it is, and the smaller its size:

   ![Memory hierarchy pyramid: CPU registers at the top, then cache memory (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape at the bottom; cost per bit rises upward, capacity and access time rise downward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy — fastest and smallest at the top. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) L2 cache** – fast SRAM, but it sits one or two levels below registers and L1 cache, and takes several cycles.
   - **(c) RAM** – main memory (DRAM) is much slower than cache; an access takes tens of nanoseconds.
   - **(d) Hard disk** – mechanical secondary storage, millions of times slower (milliseconds).

   **Remember for the exam**

   - Speed order: Registers > L1 > L2 > L3 > RAM > SSD > HDD > Optical disk > Magnetic tape.
   - Capacity order is the reverse.
   - Cache and registers are **volatile**; disk and tape are **non-volatile**.
   - Cache uses **SRAM**; main memory uses **DRAM**.
   - The hierarchy works because of **locality of reference** (programs reuse recent and nearby data).

   </details>

3. **Which cache mapping technique allows a main-memory block to be placed in any cache line?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) Direct mapping  
   (b) Set-associative mapping  
   (c) Fully associative map  
   (d) Fixed mapping

   answer: c — Fully associative map  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Fully associative map.** In fully associative mapping, a block from main memory can be put into **any** free line of the cache.

   **Cache mapping** is the rule that decides where a main-memory block may be stored in the cache. In **fully associative** mapping there is no fixed place: the block goes to any line, and the whole block number is stored as the **tag**. To find a block, the cache must compare the tag with **all** lines at the same time, which needs costly comparison hardware. In return there are no conflict misses, and a **replacement policy** (such as LRU or FIFO) decides which block to remove when the cache is full.

   ![Fully associative cache: each cache line has a valid bit, a tag and a data block, and any main-memory block can be placed in any of the lines 0 to n-1](images/microprocessor-and-computer-architecture-fully-associative-cache.webp)
   *Figure: Fully associative mapping — any memory block can go into any cache line. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Direct mapping** – each block can go to exactly **one** line: line = block number mod number of lines.
   - **(b) Set-associative mapping** – a block can go to any line, but only **inside one fixed set**: set = block number mod number of sets.
   - **(d) Fixed mapping** – not a standard cache mapping technique.

   **Remember for the exam**

   | Mapping | Where a block can go | Address fields | Hardware cost | Conflict misses |
   |---|---|---|---|---|
   | Direct | One fixed line | Tag, Line, Word | Lowest | Most |
   | Set-associative (k-way) | Any line in one set | Tag, Set, Word | Medium | Fewer |
   | Fully associative | Any line | Tag, Word | Highest | None |

   - Direct mapping = 1-way set-associative; fully associative = one set holding all lines.

   </details>

4. **Which type of memory is generally the fastest among the following?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Hard disk  
   (b) RAM  
   (c) L3 cache  
   (d) CPU registers

   answer: d — CPU registers  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) CPU registers.** Registers are tiny storage cells built inside the CPU core itself, so the processor can read them in about one clock cycle.

   A *register* is a very small memory location (usually 16 to 64 bits wide) that holds the data the CPU is working on right now. Because it sits inside the processor, no bus or memory controller is needed to reach it. Every other memory is outside the core and needs extra time. This idea is called the *memory hierarchy*: the closer a memory is to the CPU, the faster, smaller and costlier per bit it is.

   ![CPU core with L1 and L2 cache, shared L3 cache, then RAM and mass storage below, with latency and capacity growing downward](images/microprocessor-and-computer-architecture-cache-levels-l1-l2-l3.webp)
   *Figure: Cache levels sit between the CPU core and RAM. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Hard disk is mechanical (spinning platters), so it is the slowest here.
   - (b) RAM is outside the CPU and is built from DRAM, which is slower than cache and registers.
   - (c) L3 cache is fast, but it is the last and slowest cache level, still slower than L1, L2 and registers.

   **Remember for the exam**
   - Speed order: Registers > L1 > L2 > L3 > RAM > SSD > HDD > optical disc > tape.
   - Capacity and access time grow as you go down; cost per bit grows as you go up.
   - Cache is made of SRAM; main memory is made of DRAM.
   - Registers, cache and RAM are volatile; SSD, HDD, ROM are non-volatile.

   </details>

5. **The dirty bit(D) is set, before which operation is carried out** *[nipu bhai mcq 274], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) write  
   (b) read  
   (c) initialization  
   (d) none of the mentioned

   answer: a — write  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) write.** The dirty bit of a cache block is set when the CPU writes to (changes) that block, so the cache knows the block must be copied back to main memory later.

   A *dirty bit* is one extra bit kept with every cache block. It is used in the *write-back* policy, where a write changes only the cache and main memory is updated later. If the bit is 0 the block is *clean* — it still matches main memory, so it can simply be thrown away when it is replaced. If the bit is 1 the block is *dirty* — it has been changed, so it must be written back to main memory before it is replaced. This saves many unnecessary memory writes.

   **Why the other options are wrong**
   - (b) A read does not change data, so the block stays clean.
   - (c) At initialization (when a block is first loaded) the block matches memory, so the bit is cleared (0), not set.
   - (d) Wrong, because the write operation is the correct choice.

   **Remember for the exam**

   | Policy | What a write does | Needs dirty bit? |
   |---|---|---|
   | Write-through | updates cache **and** main memory at once | no |
   | Write-back (write-deferred) | updates cache only; memory updated when block is replaced | yes |

   - Write allocate (load block on a write miss) usually pairs with write-back.
   - No-write allocate (write around) usually pairs with write-through.
   - In paging, the same idea is called the *modified bit* of a page.

   </details>

6. **Which type of memory is commonly used to store firmware such as the BIOS?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 nipu bhai mcq 243], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

   answer: c — ROM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) ROM.** The BIOS is firmware that must survive power-off, so it is stored in ROM (Read Only Memory), which is non-volatile.

   *Firmware* is low-level software that is permanently stored in a chip to control the hardware. The *BIOS* (Basic Input/Output System) is the firmware that runs first when a PC is switched on: it tests the hardware (POST) and loads the operating system. Since RAM forgets everything when power goes off, the BIOS must live in a *non-volatile* memory — one that keeps its data without power. That memory is ROM. In modern PCs the "ROM" is actually a flash chip (a rewritable kind of ROM), so the BIOS/UEFI can be updated; this is called *flash BIOS*.

   **Why the other options are wrong**
   - (a) RAM is volatile; it loses its contents when power is off.
   - (b) Cache is small, volatile SRAM that holds copies of recently used data.
   - (d) A register is a tiny volatile store inside the CPU.

   **Remember for the exam**

   | ROM type | How it is written / erased |
   |---|---|
   | Mask ROM | written at the factory, cannot change |
   | PROM | programmed once by the user (one-time programmable) |
   | EPROM | erased by ultraviolet (UV) light |
   | EEPROM | erased electrically, one byte at a time |
   | Flash | erased electrically, a whole block at a time |

   - BIOS settings (date, boot order) are kept in CMOS RAM powered by a small CMOS battery.

   </details>

7. **Which of the following memories is the fastest?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Hard Disk  
   (b) RAM  
   (c) Register  
   (d) Cache

   answer: c — Register  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Register.** Registers are inside the CPU, so they are the fastest memory of all.

   The *memory hierarchy* puts the fastest, smallest and most expensive memory closest to the CPU. Registers sit at the very top: the CPU uses them directly while executing an instruction. Below them comes cache, then RAM, then disk storage.

   **Why the other options are wrong**
   - (a) Hard disk stores files permanently but is the slowest, because a mechanical arm must move over spinning platters.
   - (b) RAM holds the programs and data that are running now, but it is outside the CPU and slower than cache.
   - (d) Cache is very fast and close to the CPU, but it is still slower than registers.

   **Remember for the exam**

   | Level | Memory | Made of | Speed | Volatile? |
   |---|---|---|---|---|
   | 0 | CPU registers | flip-flops inside the CPU | fastest | yes |
   | 1 | Cache (L1 > L2 > L3) | SRAM | very fast | yes |
   | 2 | Main memory (RAM) | DRAM | fast | yes |
   | 3 | SSD | NAND flash chips | medium | no |
   | 4 | Hard disk (HDD) | magnetic platters | slow | no |
   | 5 | Optical disc / magnetic tape | CD, DVD, tape | slowest | no |

   - Fastest memory: register. Fastest memory *outside* the CPU core: cache (L1).
   - Largest and cheapest per bit: secondary storage (HDD / tape).

   </details>

8. **Which storage device generally provides the fastest data access?** *[Officer (IT) 2026 nipu bhai mcq 243], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) DVD  
   (b) HDD  
   (c) SSD  
   (d) USB Flash Drive

   answer: c — SSD  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) SSD.** A Solid State Drive stores data in flash memory chips with no moving parts, so it gives the fastest access among these four devices.

   An *SSD* keeps data in NAND flash chips that are read and written electronically. There is no spinning disk and no arm to move, so it can reach any data almost instantly. A modern NVMe SSD connected over PCIe can transfer more than 3000 MB/s.

   **Why the other options are wrong**
   - (a) DVD is an optical disc read by a laser on a spinning disc; it is the slowest here.
   - (b) HDD stores data magnetically on spinning platters. The head must move and wait for the right sector, so access is much slower than an SSD (but HDD is cheaper per GB).
   - (d) A USB flash drive also uses flash memory, but it has a simple controller and a slower USB link, so it is usually slower than an internal SSD.

   **Remember for the exam**

   | Device | Storage medium | Moving parts? | Relative speed |
   |---|---|---|---|
   | SSD (NVMe) | NAND flash chips | no | fastest |
   | SSD (SATA) | NAND flash chips | no | fast |
   | USB flash drive | NAND flash | no | medium |
   | HDD | magnetic platters | yes | slow |
   | DVD / CD | optical (laser) | yes | slowest |

   - SSD: faster, silent, shock-resistant, costlier per GB. HDD: cheaper, larger capacity.

   </details>

9. **The memory that is allocated for any object is** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Cache  
   (b) HDD  
   (c) ROM  
   (d) RAM

   answer: d — RAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) RAM.** When a program creates an object (or a variable), the memory for it is taken from main memory, that is, RAM.

   A running program lives in *RAM* (Random Access Memory), the main memory that the CPU can read and write directly. The operating system gives each program areas of RAM such as the *stack* (for local variables and function calls) and the *heap* (for objects created at run time, e.g. with `new` in Java/C++ or `malloc()` in C). So "allocating memory for an object" means reserving some bytes in RAM. When the object is no longer needed, that RAM is freed (by `free()`, `delete`, or the garbage collector).

   **Why the other options are wrong**
   - (a) Cache only holds hardware copies of recently used RAM data; programs never allocate objects in it directly.
   - (b) HDD is secondary storage for files; a program cannot work on objects there directly.
   - (c) ROM is read-only, so new objects cannot be written into it.

   **Remember for the exam**
   - Stack: local variables, function calls; freed automatically when a function returns.
   - Heap: dynamic objects (`new`, `malloc`); freed by `delete` / `free()` or garbage collection.
   - Both stack and heap are parts of a process's memory in RAM.
   - If RAM is full, the OS uses virtual memory (pages swapped to disk), which is much slower.

   </details>

10. **Which storage has fastest access speed?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) HDD  
   (b) SSD  
   (c) Cache  
   (d) DVD

   answer: c — Cache  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Cache.** Cache memory sits closest to the CPU and is built from fast SRAM, so it has the fastest access of the four.

   *Cache memory* is a small, very fast memory placed between the CPU and RAM. It keeps copies of the data and instructions the CPU used recently, so most requests are answered without going to slower RAM or disk. Cache is made of *SRAM* (static RAM), which needs no refreshing and responds in a few nanoseconds.

   **Why the other options are wrong**
   - (a) HDD is a mechanical disk; access takes milliseconds — the slowest kind of device here apart from optical.
   - (b) SSD is fast for storage (microseconds), but it is still secondary storage, far slower than cache.
   - (d) DVD is an optical disc read by a laser; it is the slowest.

   **Remember for the exam**
   - Access time order (fast to slow): Register < Cache < RAM < SSD < HDD < DVD/CD < tape.
   - Cache levels: L1 (smallest, fastest, inside each core) > L2 > L3 (largest, shared).
   - *Cache hit*: data found in cache. *Cache miss*: data must be fetched from main memory.
   - Hit ratio = hits / (hits + misses).

   </details>

11. **Which of the following is a type of memory that retains its contents even when the power is turned off?** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) RAM  
   (b) ROM  
   (c) Cache memory  
   (d) Register

   answer: b — ROM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ROM.** ROM (Read Only Memory) is *non-volatile*, which means it keeps its contents even when the power is switched off.

   Memory is called *volatile* if it needs power to keep data, and *non-volatile* if it does not. ROM stores data permanently in the chip, so it is used for things that must be ready at power-on, such as the BIOS/firmware. RAM, cache and registers are all built from transistor circuits (SRAM or DRAM) that lose their data as soon as power is gone.

   **Why the other options are wrong**
   - (a) RAM is volatile; everything in it is lost at power-off.
   - (c) Cache memory is made of SRAM, which is also volatile.
   - (d) Registers are flip-flops inside the CPU and are volatile.

   **Remember for the exam**

   | Volatile | Non-volatile |
   |---|---|
   | RAM (SRAM, DRAM) | ROM, PROM, EPROM, EEPROM |
   | Cache | Flash memory, SSD, USB drive |
   | CPU registers | Hard disk, CD/DVD, magnetic tape |
   | | NVRAM |

   - Main memory is RAM + ROM; secondary storage is always non-volatile.

   </details>

12. **Which of the following is the technique that minimizes the number of write operations to main memory by updating data only in the cache memory and writing to main memory later?** *[Senior Officer (IT) 2025 nipu bhai mcq 581], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) Overlay  
   (b) Write back  
   (c) Write protected  
   (d) Write through

   answer: b — Write back  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Write back.** In write-back, a write changes only the cache; main memory is updated later, when that cache block is replaced. This cuts down the number of writes to main memory.

   A *cache write policy* decides what happens when the CPU writes data that is in the cache. In the *write-back* policy (also called *write-deferred*), only the cache copy is changed and the block is marked *dirty* using a dirty bit. If the same block is written many times, main memory sees only one write — when the dirty block is finally evicted. This makes writes fast, but if power fails before the write-back, the changed data can be lost.

   **Why the other options are wrong**
   - (a) Overlay is an old memory-management trick of loading only the needed part of a program into memory; it is not a cache write policy.
   - (c) Write protected means a memory or disk area cannot be written at all; it has nothing to do with delaying writes.
   - (d) Write through updates the cache **and** main memory on every write, so it does **not** reduce memory writes.

   **Remember for the exam**

   | Point | Write-through | Write-back |
   |---|---|---|
   | Main memory updated | on every write | only when block is replaced |
   | Dirty bit needed | no | yes |
   | Memory traffic | high | low |
   | Memory always up to date | yes | no |
   | Usual pairing on a write miss | no-write allocate | write allocate |

   </details>

13. **Which of the following is an appropriate CPU operation associated with cache memory?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

   answer: d — When a cache miss occurs, the CPU fetches data from main memory.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) When a cache miss occurs, the CPU fetches data from main memory.** If the data is not in the cache, the CPU must get it from the next, slower level — main memory (RAM).

   When the CPU needs data, it checks the cache first. A *cache hit* means the data is found in the cache, so it is read quickly from there. A *cache miss* means the data is not in the cache, so the CPU fetches the block from main memory and normally also places a copy in the cache for future use. The extra time spent on a miss is called the *miss penalty*.

   **Why the other options are wrong**
   - (a) On a hit the data comes from the cache, not from ROM.
   - (b) On a hit there is no need to go to main memory; that is the whole point of a hit.
   - (c) On a miss the data is, by definition, not in the cache, so it cannot be fetched from there.

   **Remember for the exam**
   - Hit ratio $h$ = hits / total accesses; miss ratio = $1 - h$.
   - Average memory access time (AMAT) = Hit time + Miss rate × Miss penalty.
   - Kinds of misses (the "3 C's"): compulsory (first access), capacity (cache too small), conflict (two blocks fight for the same line).
   - Locality makes caches work: *temporal* (same data used again soon) and *spatial* (nearby data used soon).

   </details>

14. **Which of the following statements about SRAM and DRAM is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) SRAM consumes less power than DRAM while idle  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

   answer: c — SRAM does not need refreshing while DRAM does  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) SRAM does not need refreshing while DRAM does.** SRAM holds each bit in a flip-flop (a latch), which keeps its value as long as power is on. DRAM holds each bit as charge in a tiny capacitor, which leaks away, so it must be refreshed thousands of times a second.

   *SRAM* (Static RAM) uses about six transistors per bit (a "6T cell") arranged as two cross-coupled inverters. *DRAM* (Dynamic RAM) uses one transistor and one capacitor per bit. Because the capacitor slowly loses its charge, a DRAM controller must keep reading and rewriting every row — this is called *refreshing*. SRAM is faster but larger and costlier, so it is used for cache; DRAM is denser and cheaper, so it is used for main memory.

   ![Side-by-side comparison: SRAM has 6 transistors per bit, faster access, no refresh, used in cache; DRAM has 1 transistor and 1 capacitor per bit, slower, needs periodic refresh, used in main memory](images/microprocessor-and-computer-architecture-sram-vs-dram.webp)
   *Figure: SRAM vs DRAM. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) This is not the standard textbook point. Some references say SRAM's idle power is low, but SRAM leaks per bit and uses more power when active, so it is not a safe "correct" statement; (c) is the defining difference.
   - (b) It is the opposite: SRAM needs about 6 transistors per bit, DRAM only 1.
   - (d) It is reversed: SRAM uses flip-flops, DRAM uses capacitors.

   **Remember for the exam**

   | Feature | SRAM | DRAM |
   |---|---|---|
   | Storage cell | flip-flop (6 transistors) | 1 transistor + 1 capacitor |
   | Refresh needed | no | yes |
   | Speed | faster | slower |
   | Density | low | high |
   | Cost per bit | high | low |
   | Used for | cache | main memory |
   | Volatile? | yes | yes |

   </details>

15. **Which of the following statements about flash memory is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) Its content can be erased electrically in blocks.  
   (b) It requires periodic rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache.  
   (d) Its entire content is erased by ultraviolet light.

   answer: a — Its content can be erased electrically in blocks.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Its content can be erased electrically in blocks.** Flash memory is a kind of EEPROM that erases a whole block of cells at once using an electrical signal.

   *Flash memory* is non-volatile memory (it keeps data without power) used in SSDs, USB drives, memory cards and BIOS chips. It grew out of EEPROM. Plain EEPROM erases one byte at a time, which is slow. Flash removed the extra erase transistor from each cell and instead erases a large *block* in one electrical operation — that is why it is called "flash". The trade-off: each block can be erased only a limited number of times, so SSD controllers use *wear levelling* to spread the writes.

   **Why the other options are wrong**
   - (b) Periodic rewriting (refresh) is needed by DRAM, not flash. Flash keeps data for years without power.
   - (c) Flash writes are much slower than SRAM and wear out, so it is never used as CPU cache; cache is SRAM.
   - (d) Erasing the whole chip with ultraviolet light is how EPROM works, not flash.

   **Remember for the exam**

   | Memory | Erased by | Erase unit |
   |---|---|---|
   | EPROM | ultraviolet light | whole chip |
   | EEPROM | electricity | one byte |
   | Flash | electricity | one block |

   - NAND flash: high density, used in SSDs, USB drives, memory cards.
   - NOR flash: fast random reads, used to store code/firmware.
   - Flash is non-volatile and needs no refresh.

   </details>

16. **Which of the following is an appropriate CPU operation associated with cache memory? [ Cache memory-এর সাথে সম্পর্কিত CPU-এর কোন অপারেশনটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 213]]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

   answer: d — When a cache miss occurs, the CPU fetches data from main memory.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) When a cache miss occurs, the CPU fetches data from main memory.** The CPU always looks in the cache first; if the data is not there (a miss), it must go to the slower main memory (RAM).

   **Why it is right:** *Cache memory* is a very small, very fast memory placed close to the CPU. It keeps copies of data the CPU used recently.
   - **Cache hit** — the data the CPU wants is found in the cache. The CPU reads it from the cache, very quickly.
   - **Cache miss** — the data is not in the cache. The CPU fetches the block from main memory, and a copy is also placed in the cache so the next access can be a hit.

   **Why the other options are wrong:**
   - (a) On a hit the data comes from the cache, not from ROM. ROM holds fixed start-up code, not working data.
   - (b) On a hit the CPU does not need main memory at all — that is the whole point of a hit.
   - (c) On a miss the data is, by definition, *not* in the cache, so it cannot be fetched from there.

   **Remember for the exam:**
   - Hit ratio = hits ÷ (hits + misses).
   - Average access time = (hit ratio × cache time) + (miss ratio × main-memory time) (simple model).
   - Cache is built from SRAM; main memory from DRAM.
   - Cache works because of *locality of reference*: temporal (same data reused soon) and spatial (nearby data used soon).
   - Cache levels: L1 (fastest, smallest, inside each core) → L2 → L3 (largest, shared).

   </details>

17. **Which of the following statements about SRAM and DRAM is correct? [ SRAM এবং DRAM সম্পর্কে নিচের কোন বক্তব্যটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 214]]*  
   (a) DRAM requires more power than SRAM  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

   answer: c — SRAM does not need refreshing while DRAM does  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) SRAM does not need refreshing while DRAM does.** SRAM keeps each bit in a small circuit of transistors that holds its value while power is on. DRAM keeps each bit as charge in a tiny capacitor that slowly leaks, so it must be refreshed (re-written) many times a second.

   ![SRAM versus DRAM: SRAM uses 6 transistors per bit, needs no refresh and is used in cache; DRAM uses 1 transistor and 1 capacitor per bit, needs periodic refresh and is used in main memory](images/microprocessor-and-computer-architecture-sram-vs-dram.webp)
   *Figure: SRAM vs DRAM. Source: GeeksforGeeks.*

   **Why it is right:** *SRAM* (Static RAM) uses a flip-flop-like cell of about 6 transistors. "Static" means the data stays without refreshing. *DRAM* (Dynamic RAM) uses 1 transistor + 1 capacitor per bit. The capacitor loses charge, so the memory controller must refresh it again and again — that is why it is called "dynamic".

   **Why the other options are wrong:**
   - (a) DRAM does not need more power than SRAM in the usual textbook comparison; SRAM is the faster, more power-hungry, more expensive one per bit.
   - (b) It is the opposite: SRAM needs *more* transistors per bit (about 6) than DRAM (1).
   - (d) It is reversed: SRAM uses flip-flops (transistor latches), DRAM uses capacitors.

   **Remember for the exam:**

   | Point | SRAM | DRAM |
   |---|---|---|
   | Cell | ~6 transistors | 1 transistor + 1 capacitor |
   | Refresh | Not needed | Needed |
   | Speed | Faster | Slower |
   | Cost per bit | Higher | Lower |
   | Density | Lower | Higher |
   | Used as | Cache | Main memory (RAM) |

   - Both are *volatile*: they lose data when power is switched off.

   </details>

18. **Which of the following statements about flash memory is correct? [ Flash memory সম্পর্কে নিচের কোন বক্তব্যটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 215]]*  
   (a) Its content can be erased electrically in blocks  
   (b) It requires periodin rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache  
   (d) Its entire content is erased by ultraviolet light

   answer: a — Its content can be erased electrically in blocks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Its content can be erased electrically in blocks.** Flash memory is a non-volatile memory that is erased and re-written electrically, one *block* at a time, not one byte at a time.

   **Why it is right:** Flash grew out of EEPROM (Electrically Erasable Programmable ROM). To pack many more bits into a chip, flash removed the extra erase transistor that each EEPROM cell had, and instead erases a whole block of cells together. That is why it is called "flash": a big area is wiped in one quick operation. Flash is *non-volatile*, which means it keeps its data with the power off. It is used in pen drives, SSDs, memory cards and phones.

   **Why the other options are wrong:**
   - (b) Periodic rewriting (refresh) is needed by DRAM, not by flash. Flash keeps data for years without refresh.
   - (c) Flash is far too slow to be used as CPU cache, and it wears out after many write cycles. Cache is made of SRAM.
   - (d) Erasing the whole chip with ultraviolet light is how *EPROM* works, not flash.

   **Remember for the exam:**

   | Memory | How it is erased | Erase unit |
   |---|---|---|
   | PROM | Cannot be erased | — (write once) |
   | EPROM | Ultraviolet (UV) light | Whole chip |
   | EEPROM | Electrically | Byte by byte |
   | Flash | Electrically | Block by block |

   - Flash types: NAND (dense, used in SSDs and pen drives) and NOR (faster random reads, used for firmware code).
   - Flash cells survive only a limited number of program/erase cycles.

   </details>

19. **____ mapping is not a useful cache mapping technique.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) Direct  
   (b) Set associative  
   (c) Fully associative  
   (d) Random

   answer: d — Random  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Random.** There are only three cache mapping techniques — direct, fully associative and set associative. "Random mapping" is not a mapping technique.

   *Cache mapping* is the rule that decides **where** in the cache a block from main memory may be placed.
   - In *direct mapping*, each memory block can go to exactly one cache line (line = block number mod number of lines).
   - In *fully associative mapping*, a block can go to any line in the cache.
   - In *set associative mapping*, the cache is split into sets; a block goes to one fixed set but can use any line inside that set. It is a middle path between the other two.

   The word "random" appears in cache design only as a *replacement policy* — deciding **which** block to throw out when the cache is full — not as a mapping technique.

   ![Set associative cache: main memory block X maps to any available line within one specific set; each line has a valid bit, tag and data block](images/microprocessor-and-computer-architecture-set-associative-cache.webp)
   *Figure: Set associative mapping. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Direct mapping is a real and widely used technique (simple and cheap).
   - (b) Set associative mapping is the most common technique in modern CPUs.
   - (c) Fully associative mapping is real; it is used in small caches such as the TLB.

   **Remember for the exam**

   | Mapping | Where a block can go | Address fields |
   |---|---|---|
   | Direct | one fixed line | Tag, Line, Word |
   | Fully associative | any line | Tag, Word |
   | k-way set associative | any line of one set | Tag, Set, Word |

   - Replacement policies: LRU, FIFO, LFU, Random, Optimal.
   - Direct mapping needs no replacement policy (only one possible line).

   </details>

20. **Considering computer memory speed, which one is correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) RAM>Cache>Register SSD HDD  
   (b) Cache RAM>SSD>HDD>Register  
   (c) RAM>SSD>Cache>HDD>Register  
   (d) Register>Cache>RAM>SSD HDD

   answer: d — Register>Cache>RAM>SSD HDD  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Register>Cache>RAM>SSD HDD.** Speed falls as you move away from the CPU: registers, then cache, then RAM, then SSD, then HDD. (The ">" between SSD and HDD is missing in the printed option, but the order is still right.)

   The *memory hierarchy* arranges memory by speed, size and cost. Registers are inside the CPU, cache (SRAM) is next to the core, RAM (DRAM) is on the motherboard, and SSD and HDD are secondary storage. An SSD uses flash chips with no moving parts, so it is faster than an HDD, which must spin its platters and move its head.

   ![Memory hierarchy pyramid: CPU registers at the top, then cache (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape at the bottom; capacity and access time increase downward, cost per bit increases upward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy design. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Puts RAM above cache and register — the order is upside down at the top.
   - (b) Puts register at the very bottom, but registers are the fastest.
   - (c) Puts SSD above cache and register at the bottom — both wrong.

   **Remember for the exam**
   - Fastest to slowest: Register > L1 > L2 > L3 > RAM > SSD > HDD > Optical > Tape.
   - Going down: capacity ↑, access time ↑, cost per bit ↓.
   - Going up: speed ↑, cost per bit ↑, size ↓.
   - Primary memory = registers, cache, RAM, ROM; secondary = SSD, HDD, optical, tape.

   </details>

21. **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) translation lookaside buffer  
   (b) instruction opcode  
   (c) instruction register  
   (d) instruction cachenss

   answer: b — instruction opcode  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) instruction opcode.** An opcode is just a field (a group of bits) inside an instruction that names the operation, such as ADD or LOAD. It does not store anything, so it is not a form of memory.

   Each machine instruction has parts. The *opcode* (operation code) tells the CPU *what* to do; the *operands* tell it *on what data*. The opcode is information, not a storage device. The other three options are real storage units in the CPU:
   - A *TLB* (Translation Lookaside Buffer) is a small, fast cache that stores recent virtual-to-physical page translations.
   - The *instruction register* (IR) is a register that holds the instruction currently being decoded and executed.
   - The *instruction cache* (I-cache) is the part of L1 cache that stores recently fetched instructions.

   **Why the other options are wrong**
   - (a) TLB is a special cache memory, so it is a form of memory.
   - (c) The instruction register is a CPU register, so it is memory.
   - (d) The instruction cache (printed as "cachenss", a typo) is cache memory.

   **Remember for the exam**

   | Register | Holds |
   |---|---|
   | PC (Program Counter) | address of the next instruction |
   | IR (Instruction Register) | the current instruction |
   | MAR | address to read/write in memory |
   | MDR / MBR | data read from / written to memory |
   | AC (Accumulator) | operand and result of ALU operations |

   - On a TLB miss the page table in main memory is consulted.
   - L1 cache is usually split into an I-cache and a D-cache.

   </details>

22. **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

   answer: d — Fewer page faults occur  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Fewer page faults occur.** With more RAM, more pages of the running programs fit in physical memory, so the CPU has to fetch pages from the slow disk less often.

   Modern systems use *virtual memory*: a program is divided into fixed-size *pages*, and only some of those pages are kept in RAM at a time; the rest stay on disk. A *page fault* happens when the CPU needs a page that is not in RAM, so the OS must load it from disk. A disk read takes milliseconds — millions of times slower than RAM — so frequent page faults make the system slow (in the worst case this is called *thrashing*). Adding RAM gives room for more pages, so fewer page faults occur and performance improves.

   ![Virtual memory pages mapped through a memory map to physical memory frames, with some pages stored on disk](images/microprocessor-and-computer-architecture-virtual-memory-pages-on-disk.webp)
   *Figure: Virtual memory — some pages live in RAM, others on disk. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Virtual memory size depends on the address size and swap space, not on the amount of RAM.
   - (b) Segmentation faults are program bugs (accessing an illegal address); more RAM does not stop them.
   - (c) A bigger RAM is not faster; speed depends on the RAM type and clock, not its size.

   **Remember for the exam**
   - Page fault → OS loads the page from disk into a free frame (or replaces one using FIFO, LRU, Optimal).
   - *Thrashing*: the system spends more time swapping pages than doing work; cure it with more RAM or fewer processes.
   - *Belady's anomaly*: with FIFO, more frames can sometimes cause more page faults.
   - GeeksforGeeks' GATE question bank gives the same answer: fewer page faults occur.

   </details>

23. **An increase in a computer’s RAM leads to a typical improvement in performance because—[ RAM বাড়ালে সাধারণত পারফরম্যান্স কেন বাড়ে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 501]]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

   answer: d — Fewer page faults occur  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Fewer page faults occur.** With more RAM, more of each program's pages can stay in memory, so the CPU less often has to fetch a missing page from the slow disk.

   In **virtual memory**, a program's pages are kept partly in RAM and partly on disk (in the swap file). A **page fault** happens when the CPU needs a page that is not in RAM. The OS must then stop the process, read the page from disk and maybe throw another page out. Disk access is thousands of times slower than RAM, so page faults are very costly. Extra RAM gives more frames, so more pages stay resident and page faults (and *thrashing*, constant swapping) go down.

   Why the other options are wrong:

   - **(a) Virtual memory increases** – virtual memory size depends on the address space and swap space, not on how much RAM is installed.
   - **(b) Fewer segmentation faults occur** – a segmentation fault is an illegal memory access (a program bug); more RAM does not fix bugs.
   - **(c) A larger RAM is faster** – RAM speed depends on its type and clock (DDR4, DDR5), not on its size.

   **Remember for the exam**

   - **Page hit**: page found in RAM. **Page fault**: page not in RAM, loaded from disk.
   - **Thrashing**: the system spends more time swapping pages than running programs; cure = more RAM or fewer processes.
   - **Belady's anomaly**: with FIFO replacement, more frames can sometimes cause *more* page faults.
   - Effective access time = (1 − p) × memory time + p × page-fault service time, where p = page-fault rate.
   - Replacement policies: FIFO, LRU, Optimal (lowest faults, used as a benchmark).

   </details>

24. **Considering computer memory speed, which one is correct order from highest to lowest?[ কম্পিউটার মেমোরির গতির দিক থেকে (speed) সর্বোচ্চ থেকে সর্বনিম্ন কোন ক্রমটি সঠিক? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 499]]*  
   (a) RAM > Cache > SSD > HDD  
   (b) Cache > RAM > SSD > HDD  
   (c) RAM > SSD > Cache > HDD  
   (d) Cache > RAM > HDD > SSD

   answer: b — Cache > RAM > SSD > HDD  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Cache > RAM > SSD > HDD.** Memory gets slower (but larger and cheaper per bit) as you move away from the CPU: cache, then main memory (RAM), then the SSD, then the mechanical hard disk.

   ![Memory hierarchy pyramid: CPU registers at the top, then cache (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape; cost per bit rises upward, capacity and access time rise downward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy — speed and cost rise toward the top, capacity toward the bottom. Source: GeeksforGeeks.*

   **Why it is right:**
   - **Cache** is SRAM built inside or right next to the CPU — a few nanoseconds per access.
   - **RAM** (main memory) is DRAM on the motherboard — tens of nanoseconds.
   - **SSD** uses flash memory with no moving parts — microseconds.
   - **HDD** must spin a disk and move a head — milliseconds, the slowest of the four.

   **Why the other options are wrong:**
   - (a) puts RAM above cache — cache is always faster than RAM.
   - (c) puts the SSD above cache — storage is never faster than cache.
   - (d) puts the HDD above the SSD — the SSD is much faster because it has no moving parts.

   **Remember for the exam:**
   - Full order (fastest → slowest): Registers > Cache (L1 > L2 > L3) > RAM > SSD > HDD > Optical disk > Magnetic tape.
   - Going down the hierarchy: capacity ↑, access time ↑, cost per bit ↓.
   - Registers, cache and RAM are volatile; SSD, HDD, optical and tape are non-volatile.

   </details>

25. **Cache মেমোরি কি? Cache মেমোরি কম্পিউটারের কোন অংশে আছে? Cache মেমোরি ছোটো হলে অসুবিধা কি?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 476]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** Cache memory is a very small, very fast memory (made of SRAM) that sits between the CPU and main memory (RAM). It is located inside the processor chip or very close to it. If the cache is too small, it holds fewer useful data, so more requests *miss* and must go to slow RAM, and the computer runs slower.

   **What cache memory is**

   The CPU is much faster than RAM. If it had to wait for RAM on every instruction, it would sit idle most of the time. Cache solves this. It keeps a copy of the instructions and data that the CPU used recently or will probably use soon. This works because programs show **locality of reference** — they reuse the same data (temporal locality) and use nearby addresses (spatial locality).

   **Where it is**

   ![CPU chip with L1 and L2 cache inside each core and a shared L3 cache, then RAM and mass storage below, with speed rising upward and capacity rising downward](images/microprocessor-and-computer-architecture-cache-levels-l1-l2-l3.webp)
   *Figure: Cache levels inside the CPU, above RAM and storage. Source: GeeksforGeeks.*

   - **L1** — inside each CPU core; smallest and fastest.
   - **L2** — inside the core or next to it; larger, a bit slower.
   - **L3** — on the processor chip, shared by all cores.

   **Problems when the cache is small**

   - **Lower hit ratio.** A *hit* means the needed data is found in cache; a *miss* means it is not. A small cache holds less, so misses rise.
   - **More miss penalty.** Each miss costs extra clock cycles to bring data from RAM.
   - **More replacement.** Useful blocks are pushed out early and must be loaded again (more conflict and capacity misses).
   - The CPU stalls more, so overall speed drops.

   A bigger cache is not free either: it is costly and its hit time is slightly longer, so designers balance size and speed.

   **Remember for the exam**

   - Hit ratio = hits ÷ (hits + misses).
   - Average memory access time = hit time + miss rate × miss penalty.
   - Cache is made of SRAM; main memory is DRAM.
   - Mapping methods: direct, fully associative, set-associative.

   </details>

26. **a) নিম্নোক্ত মেমোরিগুলোকে গতির দ্রুততার ভিত্তিতে ক্রমানুসারে সাজিয়ে লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Register > Cache > RAM (main memory) > SSD > HDD (magnetic disk) > Magnetic tape**, from fastest to slowest. The closer a memory sits to the CPU, the faster it is.

   **Why it is right**

   Computers arrange memory as a *memory hierarchy* — a pyramid of levels. The top levels are very fast but small and costly per bit. The bottom levels are slow but huge and cheap.

   - **Registers** — tiny storage cells inside the CPU itself. Fastest of all.
   - **Cache** — small, fast SRAM (static RAM) between the CPU and RAM. It keeps recently used data close to the CPU.
   - **RAM (main memory)** — DRAM (dynamic RAM) that holds running programs. Volatile: it loses data when power goes off.
   - **SSD** (solid-state drive) — flash storage with no moving parts, so it is much faster than a hard disk.
   - **HDD** (hard disk drive) — a spinning magnetic disk. The read/write head must move, so it is slower.
   - **Magnetic tape** — data is read in order (sequential access), so it is the slowest. Used for backup and archives.

   ![Memory hierarchy pyramid: CPU registers at the top, then cache, main memory, magnetic disk, optical disk and magnetic tape at the bottom, with cost per bit rising upward and capacity and access time rising downward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy design. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Going DOWN the pyramid | Changes |
   |---|---|
   | Speed | decreases |
   | Access time | increases |
   | Capacity | increases |
   | Cost per bit | decreases |

   - Fastest memory: **register**. Slowest: **magnetic tape**.
   - Cache is made of SRAM; main memory is made of DRAM.
   - Registers, cache and RAM are volatile; SSD, HDD and tape are non-volatile.
   - Levels: L1 cache is faster and smaller than L2, which is faster than L3.

   </details>

27. **Which among the following is the fastest memory in a computer that holds information?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) RAM

   answer: a — Register  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Register.** Registers are inside the CPU and can be read in a single clock cycle, so they are the fastest memory that holds information.

   A *register* is a very small, very fast storage location inside the processor. The CPU loads data into registers, works on it with the ALU, and stores the results back in registers. Cache comes next (fast SRAM near the core), and main memory (RAM) is slower still.

   **Why the other options are wrong**
   - (b) Cache is fast, but it is outside the CPU's register file and takes a few cycles to access.
   - (c) Main memory is much slower than registers and cache.
   - (d) RAM is the same thing as main memory here, and is slower than cache and registers.

   **Remember for the exam**

   | Level | Memory | Made of | Speed | Volatile? |
   |---|---|---|---|---|
   | 0 | CPU registers | flip-flops inside the CPU | fastest | yes |
   | 1 | Cache (L1 > L2 > L3) | SRAM | very fast | yes |
   | 2 | Main memory (RAM) | DRAM | fast | yes |
   | 3 | SSD | NAND flash chips | medium | no |
   | 4 | Hard disk (HDD) | magnetic platters | slow | no |
   | 5 | Optical disc / magnetic tape | CD, DVD, tape | slowest | no |

   - Common registers: PC, IR, MAR, MDR, Accumulator, general-purpose registers, flag/status register.

   </details>

28. **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) Reference  
   (খ) Pointer  
   (গ) Double pointer  
   (ঘ) DMA

   answer: ঘ — DMA  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) DMA.** Direct Memory Access lets an I/O device move a whole block of data straight to or from memory without the CPU copying each word, so it is the fastest way to move data between a device and memory.

   Without DMA, the CPU must read every word from the device and write it to memory itself (*programmed I/O* or *interrupt-driven I/O*). That wastes CPU time. With DMA, a special chip called the *DMA controller* takes over the system bus. The CPU only sets up the transfer (start address, count, direction) and is told by an interrupt when it is finished. The CPU grants the bus using the BR (bus request) and BG (bus grant) signals.

   ![DMA controller connected to CPU, memory and an I/O device over the address, data and control buses, with BR and BG signals between CPU and DMA controller](images/microprocessor-and-computer-architecture-dma-controller-cpu-memory-io.webp)
   *Figure: DMA controller in a computer system. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (ক) Reference, (খ) Pointer and (গ) Double pointer are programming-language ways to refer to a variable's address. They are not memory access hardware modes. A double pointer even adds an extra step (one more address to follow), so it is slower.

   **Remember for the exam**

   | I/O method | CPU involvement | Speed |
   |---|---|---|
   | Programmed I/O | CPU keeps checking (polling) | slowest |
   | Interrupt-driven I/O | CPU moves each word after an interrupt | medium |
   | DMA | CPU only starts and ends the transfer | fastest |

   - DMA transfer modes: burst (block), cycle stealing, transparent.
   - DMA controller chips: Intel 8237 / 8257.

   </details>

29. **Which of the following causes the average memory access time to increase in a memory system with cache memory?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Reduction of access time to cache memory  
   b) Decrease in hit ratio  
   c) Reduction of miss penalty  
   d) Decrease in miss ratio

   answer: b — Decrease in hit ratio  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Decrease in hit ratio.** If the hit ratio falls, more accesses miss the cache and must go to slow main memory, so the average memory access time goes up.

   The *hit ratio* $h$ is the fraction of memory accesses that are found in the cache. The *average memory access time* (AMAT) with one cache level is:

   $$AMAT = h \times t_c + (1 - h) \times t_m$$

   or, in the other common form, AMAT = Hit time + Miss rate × Miss penalty. Here $t_c$ is cache access time and $t_m$ is main memory access time.

   Example: $t_c$ = 10 ns, $t_m$ = 100 ns. With $h$ = 0.9, AMAT = 0.9×10 + 0.1×100 = 19 ns. With $h$ = 0.8, AMAT = 0.8×10 + 0.2×100 = 28 ns. A lower hit ratio clearly makes it slower.

   **Why the other options are wrong**
   - a) A faster cache (smaller cache access time) makes AMAT smaller, not larger.
   - c) A smaller miss penalty makes each miss cheaper, so AMAT falls.
   - d) A lower miss ratio means a higher hit ratio, so AMAT falls.

   **Remember for the exam**
   - Miss ratio = 1 − hit ratio.
   - Hierarchical access (miss checks cache first): AMAT = $h \cdot t_c + (1-h)(t_c + t_m)$.
   - Ways to cut AMAT: reduce hit time (small L1), reduce miss rate (bigger cache, higher associativity), reduce miss penalty (add L2/L3 cache).

   </details>

30. **Which of the following is not a nonvolatile storage device?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Memory Stick  
   b) Hard Disk  
   c) Random Access Memory  
   d) NVRAM

   answer: c — Random Access Memory  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Random Access Memory.** RAM is *volatile* — it loses everything when the power is switched off — so it is not a non-volatile storage device.

   *Non-volatile* storage keeps its data without power. RAM (both DRAM and SRAM) stores bits as charge or in transistor latches that need constant power, so its contents vanish at power-off. That is why RAM is used only as working memory, not for permanent storage.

   **Why the other options are wrong**
   - a) A memory stick (USB/flash card) uses flash memory, which is non-volatile.
   - b) A hard disk stores data magnetically and keeps it without power.
   - d) NVRAM means *Non-Volatile RAM* — RAM that keeps its data without power (for example battery-backed SRAM such as the PC's CMOS setup memory, or flash, FeRAM, MRAM).

   **Remember for the exam**
   - Volatile: RAM (SRAM, DRAM), cache, registers.
   - Non-volatile: ROM family (PROM, EPROM, EEPROM), flash, SSD, HDD, CD/DVD, tape, NVRAM.
   - Flash is the best-known type of NVRAM.

   </details>

31. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) They don't have actuator arms  
   (b) They use fast electronics Memory  
   (c) They do not use 0/1 as data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) They don't have actuator arms.** An SSD has no moving parts — no spinning platters and no actuator arm with a read/write head — so shocks, drops and vibration cannot cause the mechanical damage that kills hard disks.

   A *hard disk drive (HDD)* stores data on spinning magnetic platters. An *actuator arm* moves a read/write head that floats a tiny distance above the platter. A knock can make the head hit the surface (a *head crash*) and destroy data. A *solid-state drive (SSD)* stores data in NAND flash chips, which are read and written electronically. With nothing to move, it is highly resistant to shock and vibration.

   ![Components of an HDD: platter, spindle, head, actuator arm, actuator axis, actuator, IDE connector, jumper block and power connector](images/microprocessor-and-computer-architecture-hdd-components-actuator-arm.webp)
   *Figure: The moving parts inside an HDD that an SSD does not have. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (b) Fast electronic memory explains why SSDs are **faster**, not why they are more **durable**.
   - (c) False — SSDs store data as 0s and 1s like every digital device.
   - (d) Since (b) is not a durability reason and (c) is false, "all of the above" is wrong.

   **Remember for the exam**
   - SSD advantages: faster, silent, low power, shock-resistant, light.
   - HDD advantages: cheaper per GB, larger capacities, better for long-term archival.
   - SSD weakness: limited write/erase cycles; the controller uses wear levelling and TRIM.
   - HDD parts: platter, spindle, read/write head, actuator arm.

   </details>

32. **The term LPDDR means-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) Low-Power Discrete Data Rate  
   (b) Low-processing Double Data Rate  
   (c) Low-Programmable Double Data Rate  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) None of the above.** LPDDR stands for **Low-Power Double Data Rate** (SDRAM). None of the three printed expansions says that.

   *DDR* (Double Data Rate) memory transfers data on both the rising and the falling edge of the clock, so it moves twice as much data per clock cycle as older SDRAM. *LPDDR* is a version of DDR SDRAM designed to use less power, by running at lower voltage. It is used in smartphones, tablets and thin laptops, and it is usually soldered directly onto the board instead of being a removable stick.

   **Why the other options are wrong**
   - (a) "Discrete Data Rate" is wrong — the "DD" is Double Data.
   - (b) "Low-processing" is wrong — the "LP" is Low-Power.
   - (c) "Low-Programmable" is wrong for the same reason.

   **Remember for the exam**
   - DDR = Double Data Rate; SDRAM = Synchronous DRAM.
   - LPDDR generations: LPDDR4 (2014), LPDDR4X (lower I/O voltage), LPDDR5 (2019), LPDDR5X (2021).
   - GDDR = Graphics DDR, used on graphics cards.
   - LPDDR and DDR follow separate JEDEC standards; same version numbers do not mean same technology.

   </details>

33. **Which one of the following statements is true?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) Cache memory is a small amount of memory which is a part of the Random-Access memory  
   (b) Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  
   (c) Cache Memory is cheaper memory  
   (d) All of the above statements are true

   answer: b — Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse.** Cache keeps copies of the most-used items from main memory so the CPU can get them very quickly.

   The CPU is much faster than main memory (RAM). If it had to wait for RAM every time, it would waste many clock cycles. **Cache memory** is a small, very fast memory placed between the CPU and RAM. It stores copies of recently or frequently used instructions and data. When the CPU finds what it needs in cache, it is called a **cache hit**; if not, a **cache miss**, and the data is fetched from RAM. Cache is usually made of **SRAM** (Static RAM), which is faster but costs more per bit than the **DRAM** used for main memory.

   ![Memory hierarchy pyramid from CPU registers at the top through cache, main memory, magnetic disk and optical disk to magnetic tape at the bottom](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy — faster and costlier at the top, larger and slower at the bottom. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a)** Cache is a separate memory, not a part of RAM.
   - **(c)** Cache is the *more expensive* memory per bit, which is why it is small.
   - **(d)** Wrong, because (a) and (c) are false.

   **Remember for the exam**
   - Speed order: Registers > Cache (L1 > L2 > L3) > RAM > SSD/HDD.
   - L1 is inside each core; L3 is shared by all cores.
   - Hit ratio = hits ÷ (hits + misses).
   - Cache works because of **locality of reference** (temporal and spatial).

   </details>

34. **In a two-level memory hierarchy, the access time of the memory is 12 nanoseconds, and the access time of the main memory is 1.5 microseconds. The hit ratio is 0.98. What is the average access time of the two-level memory system?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 937]*  
   (a) 13.5 nsec  
   (b) 42 nsec  
   (c) 7.56 nsec  
   (d) 76 nsec

   answer: b — 42 nsec  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 42 nsec.** Average access time $= h \times t_c + (1-h) \times t_m = 0.98 \times 12 + 0.02 \times 1500 = 41.76 \approx 42$ ns.

   **Why it is right.** In a two-level memory, the CPU first looks in the fast memory (cache). The *hit ratio* $h$ is the fraction of accesses found there. A *miss* (fraction $1-h$) has to be served from the slow main memory. The average access time is the weighted average of the two times.

   - Step 1: Use the same unit. 1.5 µs = 1500 ns.
   - Step 2: Hit part: $0.98 \times 12 = 11.76$ ns.
   - Step 3: Miss part: $0.02 \times 1500 = 30$ ns.
   - Step 4: Average $= 11.76 + 30 = 41.76$ ns, which rounds to **42 ns**.

   If instead a miss is taken to cost cache time plus main-memory time (a *hierarchical* access), the miss part is $0.02 \times 1512 = 30.24$ ns and the total is $11.76 + 30.24 = 42.0$ ns. Both methods give 42 ns here.

   **Why the other options are wrong:**
   - (a) 13.5 ns ignores most of the main-memory penalty.
   - (c) 7.56 ns is smaller than the cache time itself, which is impossible.
   - (d) 76 ns does not come from either formula.

   **Remember for the exam:**
   - Simultaneous access: $T_{avg} = h\,t_c + (1-h)\,t_m$.
   - Hierarchical access: $T_{avg} = h\,t_c + (1-h)(t_c + t_m) = t_c + (1-h)\,t_m$.
   - Hit ratio = hits ÷ total accesses; miss ratio = 1 − hit ratio.
   - A small rise in hit ratio cuts average time a lot, because the main-memory time is so large.

   </details>

35. **Which of the following uses the flip-flop circuit in a memory cell?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. DRAM  
   b. EEPROM  
   c. SDRAM  
   d. SRAM

   answer: d — SRAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. SRAM.** Each SRAM cell is a flip-flop (a latch made of cross-coupled transistors), which holds its bit as long as power is on and needs no refreshing.

   *SRAM* (Static RAM) uses about six transistors per bit: four form two cross-coupled inverters (a flip-flop) and two act as access switches. Because a flip-flop has two stable states, the bit stays put — "static". This makes SRAM very fast, so it is used for CPU cache, but it is bulky and costly.

   **Why the other options are wrong**
   - a. DRAM stores each bit as charge on a capacitor (1 transistor + 1 capacitor), which must be refreshed.
   - b. EEPROM stores bits as trapped charge on a floating-gate transistor; it is non-volatile ROM, not a flip-flop.
   - c. SDRAM (Synchronous DRAM) is still DRAM — capacitor cells — just synchronised to the system clock.

   **Remember for the exam**

   | Memory | Cell | Refresh? | Use |
   |---|---|---|---|
   | SRAM | flip-flop (6T) | no | cache |
   | DRAM / SDRAM | 1 transistor + 1 capacitor | yes | main memory |
   | EEPROM / Flash | floating-gate transistor | no (non-volatile) | firmware, SSD |

   - "Static" = holds data without refresh; "Dynamic" = needs refresh.

   </details>

36. **কোন বৈশিষ্ট্যের কারণে RAM স্থায়ী স্মৃতি-স্টোরেজ হিসেবে ব্যবহার অনুপযোগী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. Too Slow  
   B. Unreliable  
   C. Volatility  
   D. Too Bulky

   answer: C — Volatility  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. Volatility.** RAM is *volatile*: it loses all its data when the power is cut, so it cannot be used for permanent storage.

   Permanent storage must keep files after the computer is switched off. RAM stores bits in DRAM capacitors or SRAM latches that need continuous power. The moment power goes, the data is gone. That is why programs and files are kept on non-volatile storage (SSD, HDD) and only loaded into RAM while they are being used.

   **Why the other options are wrong**
   - A. RAM is not too slow — it is far faster than any disk.
   - B. RAM is reliable while powered; reliability is not the reason.
   - D. RAM modules are small, not bulky.

   **Remember for the exam**
   - Volatile: RAM, cache, registers. Non-volatile: ROM, flash, SSD, HDD, optical disc.
   - RAM = working (primary) memory; SSD/HDD = permanent (secondary) storage.
   - Data in RAM must be saved to disk before shutdown, or it is lost.

   </details>

37. **নিচের কোনটি সবচেয়ে দ্রুত Data transfer করতে পারে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) RAM  
   B) Hard disk  
   C) CD ROM  
   D) Cache Memory

   answer: D — Cache Memory  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D. Cache Memory.** Cache is the fastest of the four, because it is made of SRAM and sits right next to the CPU.

   *Cache memory* is a small, high-speed memory between the CPU and RAM. It keeps copies of the data the CPU used recently, so the CPU can get it in a few nanoseconds instead of waiting for RAM. Cache transfers data faster than RAM, and RAM is far faster than any disk.

   **Why the other options are wrong**
   - A. RAM (made of DRAM) is fast, but slower than cache.
   - B. A hard disk is mechanical (spinning platters, moving head), so it is much slower.
   - C. A CD-ROM is an optical disc read by a laser; it is the slowest of the four.

   **Remember for the exam**
   - Speed: Register > Cache > RAM > SSD > HDD > CD/DVD > tape.
   - Cache is made of SRAM; RAM is made of DRAM.
   - L1 cache is the fastest cache level; L3 is the largest and is shared by all cores.

   </details>

38. **Arithmetic and Logical operation এর ডাটা কাজের সময় কোথায় রাখা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Arithmetic Register  
   B) Accumulator  
   C) Logical Register  
   D) Controller

   answer: B — Accumulator  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. Accumulator.** The accumulator is the CPU register that holds one operand of an arithmetic or logic operation and receives the result from the ALU.

   The *ALU* (Arithmetic Logic Unit) does addition, subtraction, AND, OR, compare and similar operations. In an *accumulator-based CPU* (such as the 8085), the ALU takes one input from the accumulator and the other from a register or memory, and the answer is written back into the accumulator. For example, in 8085 the instruction `ADD B` does A ← A + B, where A is the accumulator.

   **Why the other options are wrong**
   - A. "Arithmetic Register" is not a standard CPU register name.
   - C. "Logical Register" is also not a standard register; logic results go to the accumulator too.
   - D. The controller (control unit) directs the operations by sending control signals; it does not hold data.

   **Remember for the exam**
   - Accumulator (A / AC): operand + result of ALU operations.
   - Flag (status) register: records results such as Zero, Carry, Sign, Parity, Overflow.
   - PC: address of the next instruction. IR: current instruction.
   - MAR: memory address; MDR/MBR: data going to or from memory.
   - CPU = ALU + Control Unit + Registers.

   </details>

39. **Main Memory কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 482], [nipu bhai mcq clouditorg exam]*  
   A) RAM  
   B) ROM  
   C) HDD  
   D) Floppy

   answer: A — RAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A. RAM.** RAM is the main (primary) memory that the CPU reads and writes directly while programs run.

   *Main memory* is the memory that holds the programs and data currently in use, and that the CPU can address directly. In everyday use, "main memory" means RAM. It is fast and read-write, but volatile. Hard disks and floppy disks are *secondary* storage: the CPU cannot run a program from them directly; data must first be loaded into RAM.

   **Why the other options are wrong**
   - B. ROM is also primary memory, but it is read-only and holds only fixed firmware such as the BIOS; the standard answer for "main memory" is RAM.
   - C. HDD is secondary storage.
   - D. A floppy disk is old removable secondary storage.

   **Remember for the exam**
   - Primary memory: RAM, ROM, cache, registers (CPU can access directly).
   - Secondary memory: HDD, SSD, CD/DVD, floppy, USB drive, tape (non-volatile, larger, slower).
   - Main memory is built from DRAM; cache from SRAM.

   </details>

40. **Which factor is not affecting the processing speed of a computer system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) Cache memory  
   B) Clock speed  
   C) Monitor  
   D) RAM

   answer: C — Monitor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. Monitor.** A monitor only shows the output; it does not take part in processing, so it does not affect how fast the computer processes data.

   *Processing speed* is how quickly the CPU can carry out instructions. It depends on things inside the system unit:
   - *Clock speed* (GHz) — how many cycles the CPU runs per second.
   - *Cache memory* — a bigger cache means fewer slow trips to RAM.
   - *RAM* — enough RAM avoids swapping data to the slow disk.
   - Number of *cores* and the *bus width*.

   **Why the other options are wrong**
   - A. Cache memory directly affects speed: more cache hits, less waiting.
   - B. Clock speed sets how many instructions per second the CPU can run.
   - D. Too little RAM forces the system to use the disk (virtual memory), which slows it down.

   **Remember for the exam**
   - Factors that affect CPU performance: clock speed, number of cores, cache size, RAM size, bus width, word size.
   - More cores do not double speed, because cores must coordinate.
   - A monitor, keyboard or printer are I/O devices; they do not change processing speed.

   </details>

41. **There is a RAM issue on a PC/laptop. Which of the following symptom(s) might be an indication of RAM issue?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   a) PC frequently freezes, reboots  
   b) Wrong BIOS time  
   c) Function keys are not working properly  
   d) All of them

   answer: a — PC frequently freezes, reboots  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) PC frequently freezes, reboots.** Faulty RAM corrupts the data and code held in memory, which shows up as random freezes, sudden restarts and blue screens.

   RAM holds the running operating system and programs. If some memory cells are bad, the CPU reads wrong values, so programs crash, the system hangs, or Windows stops with a *blue screen* (stop codes such as `MEMORY_MANAGEMENT`). Other common signs are the PC failing to boot (often with beep codes) and files getting corrupted. The built-in *Windows Memory Diagnostic* or *MemTest86* can test RAM.

   **Why the other options are wrong**
   - b) A wrong BIOS time is caused by a weak or dead *CMOS battery*, which keeps the real-time clock running while the PC is off — not by RAM.
   - c) Function keys not working points to the keyboard, its driver or the Fn-lock setting — not RAM.
   - d) Since b) and c) are not RAM symptoms, "all of them" is wrong.

   **Remember for the exam**
   - Bad RAM: random freezes, reboots, blue screens, boot failure with beeps, corrupted files.
   - Bad CMOS battery: wrong date/time, BIOS settings reset after each power-off.
   - Overheating CPU: sudden shutdowns under load.
   - Failing HDD: clicking sounds, very slow file access, bad sectors.

   </details>

42. **A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ________.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) Ultra Magnetic Chip  
   b) Integrated Circuit  
   c) Random Access Memory  
   d) High Bandwidth memory

   answer: b — Integrated Circuit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Integrated Circuit.** An SSD stores data on flash memory chips — integrated circuits — that can be accessed instantly, with no moving parts.

   An *integrated circuit (IC)* is a chip that packs millions or billions of transistors onto a small piece of silicon. An SSD (Solid State Drive) is "solid state" because it is built entirely from such chips: NAND flash chips that hold the data and a *controller chip* that manages it. Since data is read electronically, there is no waiting for a disk to spin or a head to move, unlike a hard disk, which stores data magnetically.

   **Why the other options are wrong**
   - a) "Ultra Magnetic Chip" is not a real technology; magnetic storage is how HDDs work, not SSDs.
   - c) RAM is volatile; an SSD uses non-volatile flash, which keeps data without power.
   - d) High Bandwidth Memory (HBM) is stacked DRAM used next to GPUs and AI chips, not in SSDs.

   **Remember for the exam**
   - SSD = NAND flash ICs + controller; non-volatile; no moving parts.
   - SSD controller jobs: wear levelling, TRIM, error correction, garbage collection.
   - SSD interfaces: SATA (older, ~550 MB/s) and NVMe over PCIe (3000+ MB/s).
   - HDD stores data magnetically on spinning platters.

   </details>

43. **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   a) Flash memory  
   b) ROM  
   c) EPROM  
   d) EEPROM

   answer: b — ROM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ROM.** Here "ROM" means classic *mask ROM*: its data is fixed into the chip when the chip is made, so it can never be erased or written again.

   **Why it is right**

   ROM (Read Only Memory) is *non-volatile*: it keeps its data when the power is off. The oldest kind, **mask ROM**, gets its bit pattern from a photo-mask during manufacture. After that, the user can only read it. If the data has to change, a new chip must be made. All the other options are *programmable* ROMs, and each of them can be erased and written again.

   **Why the other options are wrong**

   - **(a) Flash memory** – a fast kind of EEPROM. It is erased electrically, one block at a time, and then rewritten. Pen drives and SSDs use it.
   - **(c) EPROM** – *Erasable* PROM. You erase it by shining ultraviolet (UV) light through a small window on the chip, then program it again.
   - **(d) EEPROM** – *Electrically Erasable* PROM. It is erased with an electrical signal, byte by byte, while it stays in the circuit.

   **Remember for the exam**

   | Type | Who writes it | How it is erased | Rewritable? |
   |---|---|---|---|
   | Mask ROM | Manufacturer | Cannot be erased | No |
   | PROM | User, once (burns fuses) | Cannot be erased | No (one-time) |
   | EPROM | User | UV light, whole chip | Yes |
   | EEPROM | User | Electric signal, byte by byte | Yes |
   | Flash | User | Electric signal, block by block | Yes |

   - PROM is also called OTP (One-Time Programmable).
   - All ROM types are non-volatile.

   </details>

44. **Which one can be used for read only?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) Both A & B  
   D) None

   answer: B — ROM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) ROM.** ROM stands for *Read Only Memory*. In normal use the computer can only read it, not write to it.

   **Why it is right**

   ROM holds data that must never change during normal work, such as the BIOS/firmware that starts the computer. The data is written once (at the factory or by a special programmer), and after that the CPU only reads it. ROM is *non-volatile*, which means it keeps its data even when the power is off.

   **Why the other options are wrong**

   - **A) RAM** – Random Access Memory can be both **read and written**. That is its whole job: it is the working memory for running programs. So it is not "read only".
   - **C) Both A & B** – wrong, because RAM is read-write.
   - **D) None** – wrong, because ROM fits.

   **Remember for the exam**

   | Feature | RAM | ROM |
   |---|---|---|
   | Full form | Random Access Memory | Read Only Memory |
   | Operations | Read and write | Read only (in normal use) |
   | Volatile? | Yes – data lost when power goes | No – data stays |
   | Typical use | Running programs and data | BIOS, firmware, boot code |
   | Types | SRAM, DRAM | Mask ROM, PROM, EPROM, EEPROM, Flash |

   </details>

45. **Which one can be used for read?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 237]*  
   (a) RAM  
   (b) ROM  
   (c) Both a & b  
   (d) none

   answer: b — ROM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ROM** – taking the question as "Which one can be used for read **only**?". ROM means *Read Only Memory*, the memory the computer can only read in normal use.

   **Note on the wording:** As printed, the question says only "for read". Strictly, *both* RAM and ROM can be read, which would make (c) look right. But this is the same BREB Assistant Junior Engineer 2019 question that another source prints as "Which one can be used for read only?", and the key for it is ROM. So the word "only" was most likely dropped when the question was copied.

   **Why ROM is right**

   ROM holds fixed data, such as the BIOS/firmware that starts the computer. It is written once (at the factory or with a special programmer) and then only read. ROM is *non-volatile*: it keeps its data when the power is off.

   **Why the other options are wrong**

   - **(a) RAM** – RAM is read **and** written all the time; it is the working memory, so it is not read-only.
   - **(c) Both a & b** – true only for the literal "can be read" wording; for "read only" it is wrong because RAM is writable.
   - **(d) none** – wrong, because ROM fits.

   **Remember for the exam**

   | Feature | RAM | ROM |
   |---|---|---|
   | Operations | Read and write | Read only (normal use) |
   | Volatile? | Yes | No |
   | Use | Running programs | BIOS, firmware |
   | Types | SRAM, DRAM | Mask ROM, PROM, EPROM, EEPROM, Flash |

   </details>

46. **Which memory is called as primary memory?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) Hard Disk  
   B) Pen Drive  
   C) Rom  
   D) RAM

   answer: D — RAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) RAM.** RAM is the main (primary) memory. The CPU reads and writes it directly while programs run.

   **Why it is right**

   *Primary memory* is the memory the CPU can reach directly, without going through an input/output device. When you open a program, it is copied from the disk into RAM, and the CPU then works on it from there. RAM is fast but *volatile*: its data is lost when the power goes off.

   Some textbooks say primary memory includes both RAM and ROM, because the CPU reads ROM directly too. But when an exam asks "which memory is called primary memory", the expected answer is **RAM**, because RAM is the main working memory. ROM is small and holds only fixed boot code.

   **Why the other options are wrong**

   - **A) Hard Disk** – secondary storage. It is large, slow and non-volatile, and the CPU cannot use it directly.
   - **B) Pen Drive** – a removable secondary storage device (flash memory).
   - **C) ROM** – also directly readable, but it holds only fixed firmware such as the BIOS. It is not the main working memory.

   **Remember for the exam**

   | | Primary memory | Secondary memory |
   |---|---|---|
   | Examples | RAM (and ROM, cache) | HDD, SSD, pen drive, CD/DVD, tape |
   | CPU access | Direct | Through I/O, data first copied to RAM |
   | Speed | Fast | Slow |
   | Volatile? | RAM: yes | No |
   | Other names | Main memory, internal memory | Auxiliary memory, backing store |

   </details>

47. **Which unit holds data permanently?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Input unit  
   B) Secondary storage unit  
   C) Output unit  
   D) Primary Memory unit

   answer: B — Secondary storage unit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Secondary storage unit.** Secondary storage (hard disk, SSD, tape, CD/DVD) is *non-volatile*: it keeps data even after the power is switched off, so it holds data permanently.

   **Why it is right**

   A computer has two kinds of storage. The *primary memory* (RAM) holds data only while the computer is on and a program is running. The *secondary storage unit* holds programs and files for the long term. It is also called **backing store** or auxiliary storage. When you need a file, it is copied from secondary storage into RAM for the CPU to use.

   **Why the other options are wrong**

   - **A) Input unit** – keyboard, mouse, scanner. It only sends data into the computer; it does not store it.
   - **C) Output unit** – monitor, printer. It only shows or prints results.
   - **D) Primary Memory unit** – mainly RAM, which is *volatile*. Its contents are lost when the power goes, so it is temporary storage.

   **Remember for the exam**

   - The basic functional units of a computer are: Input, Output, Memory (primary + secondary), ALU, and Control Unit.
   - Volatile = loses data without power (RAM, cache, registers).
   - Non-volatile = keeps data without power (ROM, HDD, SSD, flash, CD/DVD, tape).
   - Secondary storage is larger, cheaper per bit and slower than primary memory.

   </details>

48. **Magnetic tape can serve as—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Secondary storage media  
   B) Output media  
   C) Input media  
   D) All of them

   answer: D — All of them  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) All of them.** Magnetic tape stores data for the long term (secondary storage), it can feed data into a computer (input), and the computer can write results onto it (output).

   **Why it is right**

   Magnetic tape is a long plastic strip coated with a magnetic material. The data is written along the tape and read back by a tape drive. Like every secondary storage device, a tape drive is both read and written, so it works in three roles:

   - **Secondary storage media** – it keeps huge amounts of data cheaply, and it is still used for backups and archives.
   - **Input media** – data saved on a tape can be read back into the computer.
   - **Output media** – the computer can write its results out onto the tape.

   The main weakness of tape is that it is **sequential access**: to reach a record in the middle, the drive must wind past everything before it. That is why it is slow for random lookups but fine for backups.

   **Why the other options are wrong**

   - **A, B and C alone** – each one is true, but each is only part of the answer. Since all three roles apply, "All of them" is the best choice.

   **Remember for the exam**

   | Medium | Access method | Typical use |
   |---|---|---|
   | Magnetic tape | Sequential | Backup, archive (cheapest per bit) |
   | Hard disk | Direct (random) | Main secondary storage |
   | CD/DVD/Blu-ray | Direct, read by laser | Distribution, backup |

   - In the memory hierarchy, magnetic tape sits at the bottom: the largest, slowest and cheapest per bit.

   </details>

49. **Which is the faster memory?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   a. RAM  
   b. Secondary memory  
   c. DRAM  
   d. Cache

   answer: d — Cache  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. Cache.** Cache memory is the fastest of the four. It is built from SRAM and sits right next to (or inside) the CPU.

   **Why it is right**

   Memory is arranged as a *memory hierarchy*. At the top are small, very fast and costly memories; at the bottom are large, slow and cheap ones. Cache sits just below the CPU registers. It keeps copies of the data and instructions the CPU used recently, so the CPU does not have to wait for the slower main memory. Cache is made of **SRAM** (static RAM), which uses about six transistors per bit, needs no refresh and is very fast.

   ![Memory hierarchy pyramid: CPU registers at the top, then cache (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape at the bottom](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy – speed and cost per bit rise toward the top, capacity rises toward the bottom. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a. RAM** – main memory. It is fast, but slower than cache.
   - **b. Secondary memory** – hard disk or SSD. It is far slower than any RAM.
   - **c. DRAM** – the chip type used for main memory. It needs refreshing and is slower than the SRAM used in cache.

   **Remember for the exam**

   - Fastest to slowest: Registers > Cache (L1 > L2 > L3) > Main memory (RAM/DRAM) > SSD > Hard disk > Optical disk > Magnetic tape.
   - Going down the hierarchy: capacity goes up, access time goes up, cost per bit goes down.
   - Cache uses SRAM; main memory uses DRAM.
   - Cache works because of *locality of reference*.

   </details>

50. **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank (IT) 2016 nipu bhai mcq 237], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047], [nipu bhai mcq 719]*  
   A) Non-volatile  
   B) Permanent  
   C) Control unit  
   D) Temporary

   answer: D — Temporary  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Temporary.** Main memory (RAM) holds data and programs only while they are being used and while the power is on, so it is *temporary* storage.

   **Why it is right**

   Main memory is the working space of the computer. When you open a program, it is loaded from the disk into RAM. The CPU works on it there. When you close the program or switch off the computer, that data disappears from RAM. This property is called being **volatile**. Because nothing stays in RAM for long, it is described as *temporary* memory. Anything that must be kept has to be saved to secondary storage.

   **Why the other options are wrong**

   - **A) Non-volatile** – the opposite of main memory. Non-volatile memory (ROM, hard disk, SSD, flash) keeps data without power.
   - **B) Permanent** – permanent storage is secondary storage such as a hard disk, not RAM.
   - **C) Control unit** – this is a part of the CPU that directs the other units. It is not a property of memory.

   **Remember for the exam**

   | Term | Main memory (RAM) | Secondary storage (HDD/SSD) |
   |---|---|---|
   | Volatile? | Yes | No |
   | Storage | Temporary | Permanent |
   | CPU access | Direct | Indirect, via RAM |
   | Speed | Fast | Slow |
   | Other names | Primary / internal memory | Auxiliary memory, backing store |

   </details>

51. **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Disks  
   B) Pen Drives  
   C) RAM  
   D) CDs

   answer: C — RAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) RAM.** RAM is *internal memory*. It sits on the motherboard, and the CPU reaches it directly over the system bus.

   **Why it is right**

   *Internal memory* (also called primary or main memory) is memory the CPU can access directly. It includes the registers, the cache and the main memory (RAM), with ROM often listed too. *External memory* (secondary storage) is connected through an I/O interface, and its data must first be copied into RAM before the CPU can use it.

   **Why the other options are wrong**

   - **A) Disks** – hard disks are external (secondary) storage. They are connected through SATA or a similar interface.
   - **B) Pen Drives** – removable flash storage plugged into a USB port, so they are external.
   - **D) CDs** – optical discs read by a drive, so they are external secondary storage.

   **Remember for the exam**

   | Internal (primary) memory | External (secondary) memory |
   |---|---|
   | Registers, cache, RAM, ROM | HDD, SSD, pen drive, CD/DVD, tape, memory card |
   | CPU can access it directly | Accessed through I/O, data copied into RAM first |
   | Small, fast, costly per bit | Large, slower, cheaper per bit |
   | RAM is volatile | Non-volatile |

   </details>

52. **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) SRAM  
   B) DRAM  
   C) ROM  
   D) All of them

   answer: B — DRAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) DRAM.** DRAM stores each bit as charge on a tiny capacitor. The charge slowly leaks away, so every cell must be read and rewritten (*refreshed*) again and again, usually every few milliseconds.

   **Why it is right**

   A DRAM (Dynamic RAM) cell is just **one transistor and one capacitor**. A charged capacitor means 1 and an empty one means 0. A capacitor cannot hold its charge for long, so a memory controller refreshes all the rows of the chip regularly (typically every 64 ms). The word *dynamic* comes from this constant need for refreshing. Because the cell is so small, DRAM is dense and cheap, which is why it is used for main memory.

   ![SRAM uses six transistors per bit, needs no refresh and is used in cache; DRAM uses one transistor and one capacitor per bit, needs periodic refresh and is used in main memory](images/microprocessor-and-computer-architecture-sram-vs-dram.webp)
   *Figure: SRAM vs DRAM. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **A) SRAM** – Static RAM stores each bit in a flip-flop made of about six transistors. A flip-flop holds its value as long as the power is on, so it needs **no refresh**.
   - **C) ROM** – non-volatile. Its data is fixed and never needs refreshing.
   - **D) All of them** – wrong, because only DRAM needs refreshing.

   **Remember for the exam**

   | | SRAM | DRAM |
   |---|---|---|
   | Cell | Flip-flop, ~6 transistors | 1 transistor + 1 capacitor |
   | Refresh needed? | No | Yes |
   | Speed | Faster | Slower |
   | Density / cost per bit | Low density, costly | High density, cheap |
   | Used for | Cache | Main memory |

   - Both SRAM and DRAM are volatile: they lose data when the power goes.

   </details>

53. **Which type of ROM is used in pen drive?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) Mask ROM  
   (b) EPROM  
   (c) CD ROM  
   (d) EEPROM

   answer: d — EEPROM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) EEPROM.** A pen drive (USB flash drive) uses **flash memory**, and flash memory is a fast, high-density form of EEPROM.

   **Why it is right**

   EEPROM means *Electrically Erasable Programmable Read-Only Memory*. It can be erased and rewritten using an electrical signal, while the chip stays inside the device. **Flash memory** grew out of EEPROM. The difference is that flash erases a whole *block* at once instead of one byte at a time, which makes it faster and cheaper per bit. Pen drives, memory cards and SSDs all use NAND flash. Flash is non-volatile, so the pen drive keeps your files after you unplug it.

   **Why the other options are wrong**

   - **(a) Mask ROM** – its data is fixed at the factory and can never be changed, so you could not save files on it.
   - **(b) EPROM** – it must be taken out and erased with ultraviolet light. That is impossible for a device you write to every day.
   - **(c) CD ROM** – this is an optical disc read by a laser, not a memory chip, and a pressed CD-ROM cannot be written at all.

   **Remember for the exam**

   | Device | Memory used |
   |---|---|
   | Pen drive, SSD, memory card | NAND flash (an EEPROM type) |
   | BIOS on modern motherboards | Flash (EEPROM), so it can be updated |
   | Old BIOS chips | Mask ROM / EPROM |

   - EPROM: erased by UV light, whole chip at once.
   - EEPROM: erased electrically, byte by byte.
   - Flash: erased electrically, block by block.

   </details>

54. **A RAM chip is labeled as "2M x 16". What is the word size of the RAM?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) 2 Bytes  
   (b) 16 Bytes  
   (c) 2x16MB  
   (d) 8 Bits

   answer: a — 2 Bytes  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 2 Bytes.** In the label "2M × 16", the second number is the word size: each word is **16 bits**, and 16 bits = **2 bytes**.

   **Why it is right**

   Memory chips are labelled as **N × W**:

   - **N** = the number of words (addressable locations) in the chip.
   - **W** = the number of bits in each word (the word size, also the width of the data bus).

   For "2M × 16":

   - Number of words = 2M = 2 × 2²⁰ = 2²¹ words, so the chip needs **21 address lines**.
   - Word size = **16 bits** = 16 ÷ 8 = **2 bytes**, so the chip needs 16 data lines.
   - Total capacity = 2²¹ × 16 bits = 32 Mbit = **4 MB**.

   **Why the other options are wrong**

   - **(b) 16 Bytes** – mixes up bits and bytes. The 16 is in bits.
   - **(c) 2x16MB** – this mixes the number of words with the word size and uses the wrong unit; it is not a word size.
   - **(d) 8 Bits** – that would be a "× 8" chip, not "× 16".

   **Remember for the exam**

   | Chip label | Address lines | Data lines | Capacity |
   |---|---|---|---|
   | 1K × 8 | 10 | 8 | 1 KB |
   | 64K × 8 | 16 | 8 | 64 KB |
   | 2M × 16 | 21 | 16 | 4 MB |

   - Address lines = log₂(number of words).
   - Data lines = word size in bits.
   - Capacity = words × word size.

   </details>

55. **Cache hit rate = 80%; cache access time = 5 ns; memory access time = 50 ns. Effective access time (ns) is:** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) 15  
   (b) 45  
   (c) 50  
   (d) 55

   answer: a — 15  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 15.** With *hierarchical access* (the CPU checks the cache first, and goes to main memory only after a miss), the effective access time is 0.8 × 5 + 0.2 × (5 + 50) = **15 ns**.

   **Why it is right**

   *Hit rate* (h) is the fraction of memory requests found in the cache. On a **miss**, the CPU has already spent time searching the cache, and then it must also go to main memory. So a miss costs cache time + memory time.

   Step 1: Hit rate h = 0.8, so miss rate = 1 − 0.8 = 0.2.

   Step 2: Time on a hit = 5 ns. Time on a miss = 5 + 50 = 55 ns.

   Step 3: Effective access time = h × 5 + (1 − h) × 55 = 0.8 × 5 + 0.2 × 55 = 4 + 11 = **15 ns**.

   A shortcut for the same thing: T = t_cache + (1 − h) × t_memory = 5 + 0.2 × 50 = 15 ns.

   The old explanation used the *simultaneous access* formula (0.8 × 5 + 0.2 × 50 = 14 ns). That formula assumes the CPU searches the cache and main memory at the same time. 14 is not an option, so the question clearly expects the hierarchical model, which gives exactly 15.

   **Why the other options are wrong**

   - **(b) 45, (c) 50, (d) 55** – these are near the main-memory time. They would only be true if the cache almost never hit. With an 80% hit rate, the average must be close to the cache time.

   **Remember for the exam**

   | Access model | Formula |
   |---|---|
   | Hierarchical (default in most MCQs) | T = h·t_c + (1 − h)(t_c + t_m) = t_c + (1 − h)·t_m |
   | Simultaneous (parallel) | T = h·t_c + (1 − h)·t_m |

   - Hit ratio = hits ÷ total memory references; miss ratio = 1 − hit ratio.
   - A higher hit ratio pushes the effective time toward the cache time.

   </details>

56. **The Principle of Locality in memory systems helps to:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) reduce CPU clock cycles  
   (b) Improve cache performance  
   (c) increase instruction length  
   (d) Reduce I/O latency

   answer: b — Improve cache performance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Improve cache performance.** Programs tend to reuse the same data and to use data stored close together. A cache keeps exactly that data near the CPU, so the hit rate goes up.

   **Why it is right**

   The *principle of locality* (locality of reference) says a program does not touch memory at random. It has two forms:

   - **Temporal locality** – a location used now is likely to be used again soon. Example: a loop counter, or the instructions inside a loop.
   - **Spatial locality** – locations *near* a recently used one are likely to be used soon. Example: walking through an array element by element.

   A cache uses both. It keeps recently used data (temporal), and on a miss it brings in a whole *block* (cache line) of neighbouring bytes, not just one byte (spatial). Because of this, most requests become **cache hits**, and the average memory access time falls. Locality is the reason the whole memory hierarchy (registers → cache → RAM → disk) works.

   **Why the other options are wrong**

   - **(a) reduce CPU clock cycles** – the clock speed is fixed by the hardware. Locality reduces waiting for memory, not the number of clock cycles of the CPU itself.
   - **(c) increase instruction length** – instruction length is set by the instruction set design and has nothing to do with locality.
   - **(d) Reduce I/O latency** – I/O latency is the delay of devices such as disks and networks. Locality is a memory-system idea used by caches.

   **Remember for the exam**

   | Locality | Meaning | Example | How hardware uses it |
   |---|---|---|---|
   | Temporal | Same address reused soon | Loop variables, loop code | Keep recently used blocks |
   | Spatial | Nearby addresses used soon | Arrays, sequential code | Fetch whole blocks; prefetch |

   - Locality is also why paging and TLBs work well in virtual memory.

   </details>

## RAID & Storage Architecture (16)

1. **Which RAID level provides fault tolerance through disk mirroring without parity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAID 0  
   B) RAID 1  
   C) RAID 5  
   D) RAID 10

   answer: B — RAID 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) RAID 1.** RAID 1 writes exactly the same data to two (or more) disks. This copying is called *mirroring*, and it gives fault tolerance without any parity calculation.

   *RAID* (Redundant Array of Independent Disks) joins several disks so they act as one. *Fault tolerance* means the data survives when a disk fails. *Parity* is extra calculated data (usually an XOR) that lets a lost disk be rebuilt. RAID 1 does not need parity: if one disk dies, the other disk already holds a full copy, so the system keeps running.

   ![RAID 1 showing the same blocks written to two disks](images/microprocessor-and-computer-architecture-raid-1-mirroring.png)
   *Figure: RAID 1 mirroring. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **RAID 0**: only striping (splitting data across disks). No mirroring, no parity, no fault tolerance.
   - **RAID 5**: uses distributed parity, not mirroring.
   - **RAID 10**: it does mirror without parity too, but it is a *nested* level (mirroring + striping). The basic level that is defined by mirroring is RAID 1, so RAID 1 is the expected answer.

   **Remember for the exam**

   | RAID level | How it works | Survives | Usable space (N disks) |
   |---|---|---|---|
   | RAID 0 | Block striping, no parity | 0 disk failures | 100% |
   | RAID 1 | Mirroring (exact copy) | 1 disk of each pair | 50% |
   | RAID 5 | Block striping + distributed parity | 1 disk | (N-1) disks |
   | RAID 6 | Block striping + double distributed parity | 2 disks | (N-2) disks |
   | RAID 10 | Mirror first, then stripe (1+0) | 1 disk per mirror pair | 50% |

   </details>

2. **A server has four 2 TB disks configured in RAID 10. What is the approximate usable capacity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 8 TB  
   B) 4 TB  
   C) 6 TB  
   D) 2 TB

   answer: B — 4 TB  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 4 TB.** RAID 10 keeps two copies of every block, so only half of the raw space is usable: (4 × 2 TB) / 2 = 4 TB.

   *RAID 10* (also written RAID 1+0) first pairs the disks into *mirrors* (RAID 1, each disk in a pair holds the same data) and then *stripes* (RAID 0, splits data in blocks) across those pairs.

   - Step 1: Raw capacity = 4 disks × 2 TB = 8 TB.
   - Step 2: Every block is stored twice (mirroring), so usable = 8 TB / 2 = **4 TB**.
   - Step 3: Think of it as 2 mirror pairs; each pair gives 2 TB of usable space; 2 pairs × 2 TB = 4 TB.

   ![RAID 1+0: two RAID 1 mirror pairs with RAID 0 striping across them, four disks](images/microprocessor-and-computer-architecture-raid-10-stripe-of-mirrors.svg)
   *Figure: RAID 10 = a stripe of mirrors. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - **8 TB**: that is the raw total; it would be true only for RAID 0 (no redundancy).
   - **6 TB**: that is (N-1) × 2 TB, the RAID 5 capacity.
   - **2 TB**: that is only one disk's worth, as if all four disks were mirrors of each other.

   **Remember for the exam** (N disks, each of size B)
   - RAID 0: N × B
   - RAID 1 and RAID 10: (N × B) / 2
   - RAID 5: (N - 1) × B, needs at least 3 disks
   - RAID 6: (N - 2) × B, needs at least 4 disks
   - RAID 10 needs at least 4 disks and survives one failed disk in each mirror pair.

   </details>

3. **Which RAID level uses block-level striping with distributed parity and can tolerate one disk failure?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: c — RAID 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) RAID 5.** RAID 5 splits data into blocks across the disks (block-level striping) and spreads the parity blocks over all disks (distributed parity). It can survive the failure of any one disk.

   *Parity* is a value calculated with XOR from the data blocks of one stripe. If one disk fails, its missing block can be rebuilt by XOR-ing the remaining blocks and the parity. Because the parity blocks are spread over all disks, no single disk becomes a bottleneck for writes (that was the weakness of RAID 4, which kept all parity on one dedicated disk).

   ![RAID 5 with data blocks and parity blocks spread across all disks](images/gk-raid-5-distributed-parity.png)
   *Figure: RAID 5 block striping with distributed parity. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **RAID 0**: striping only, no parity, no fault tolerance.
   - **RAID 1**: mirroring, no striping and no parity.
   - **RAID 6**: also block striping with distributed parity, but it stores *two* parity blocks per stripe and survives *two* disk failures. The question says one failure, which fits RAID 5.

   **Remember for the exam**

   | RAID level | How it works | Survives | Usable space (N disks) |
   |---|---|---|---|
   | RAID 0 | Block striping, no parity | 0 disk failures | 100% |
   | RAID 1 | Mirroring (exact copy) | 1 disk of each pair | 50% |
   | RAID 5 | Block striping + distributed parity | 1 disk | (N-1) disks |
   | RAID 6 | Block striping + double distributed parity | 2 disks | (N-2) disks |
   | RAID 10 | Mirror first, then stripe (1+0) | 1 disk per mirror pair | 50% |

   - RAID 2 = bit-level striping with Hamming code; RAID 3 = byte-level striping with a dedicated parity disk; RAID 4 = block-level striping with a dedicated parity disk.

   </details>

4. **What is RAID 10?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) A combination of RAID 0 and RAID 1 (Striping + Mirroring)  
   (b) A combination of RAID I and RAID 5  
   (c) A single disk storage technology  
   (d) A backup software system

   answer: a — A combination of RAID 0 and RAID 1 (Striping + Mirroring)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) A combination of RAID 0 and RAID 1 (Striping + Mirroring).** RAID 10 is a *nested* RAID level: it builds RAID 1 mirror pairs and then stripes data across those pairs with RAID 0.

   *Mirroring* (RAID 1) means two disks hold the same data. *Striping* (RAID 0) means data is cut into blocks and spread over disks so they can work in parallel. RAID 10 gets the speed of striping and the safety of mirroring. The cost is that only half of the total space can be used. It needs at least 4 disks.

   ![RAID 1+0: data striped across two mirrored pairs of disks](images/microprocessor-and-computer-architecture-raid-10-stripe-of-mirrors.svg)
   *Figure: RAID 10 (RAID 1+0). Source: Wikimedia Commons.*

   Why the other options are wrong:
   - **(b)** RAID 1 + RAID 5 is not RAID 10. (RAID 5 + RAID 0 is called RAID 50.)
   - **(c)** RAID always uses several disks; a single disk is not RAID.
   - **(d)** RAID is a disk-storage arrangement (hardware or software), not a backup program. RAID also does not replace backups.

   **Remember for the exam**
   - **RAID 10 (1+0)** = stripe of mirrors. Survives one failure in each mirror pair. Fast rebuild.
   - **RAID 01 (0+1)** = mirror of stripes. One disk failure breaks a whole stripe set, so it is less fault tolerant.
   - **RAID 50** = RAID 5 sets striped together; **RAID 60** = RAID 6 sets striped together.
   - Usable space for RAID 10 = 50%; minimum disks = 4.

   </details>

5. **Which of the following in the RAID configuration for achieving the highest-speed disk access at the cost I reliability?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID S  
   (d) RAID 6

   answer: a — RAID 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) RAID 0.** RAID 0 stripes data across all disks with no copy and no parity, so all disks read and write at the same time. It gives the highest speed, but if any one disk fails, all data is lost.

   *Striping* means a file is cut into blocks, and block 1 goes to disk 1, block 2 to disk 2, and so on. Because every disk works in parallel, read and write speed grows with the number of disks. But there is no *redundancy* (spare copy), so reliability is actually lower than a single disk: the more disks you add, the higher the chance one of them fails.

   ![RAID 0 showing data blocks striped across disks with no parity](images/microprocessor-and-computer-architecture-raid-0-striping.png)
   *Figure: RAID 0 striping. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **RAID 1**: mirroring. It is reliable, but writes must go to both disks, and only half the space is usable.
   - **RAID S** (probably a misprint of RAID 5): striping with parity; slower writes because parity must be calculated.
   - **RAID 6**: double parity; the most reliable of these, but the slowest at writing.

   **Remember for the exam**

   | RAID level | How it works | Survives | Usable space (N disks) |
   |---|---|---|---|
   | RAID 0 | Block striping, no parity | 0 disk failures | 100% |
   | RAID 1 | Mirroring (exact copy) | 1 disk of each pair | 50% |
   | RAID 5 | Block striping + distributed parity | 1 disk | (N-1) disks |
   | RAID 6 | Block striping + double distributed parity | 2 disks | (N-2) disks |
   | RAID 10 | Mirror first, then stripe (1+0) | 1 disk per mirror pair | 50% |

   - Fastest, no protection: **RAID 0**. Simplest protection: **RAID 1**. Best balance of space and protection: **RAID 5**.

   </details>

6. **Which of the following RAID levels allows data recovery if one disk fails?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: b — RAID 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) RAID 1.** In RAID 1 every disk has a mirror copy, so when one disk fails the data is still complete on the other disk.

   *Mirroring* means the controller writes every block to two disks at once. If disk 1 fails, disk 2 has exactly the same data, so nothing is lost and the system keeps working. After you put in a new disk, the data is simply copied back to it (this is called a *rebuild*).

   ![RAID 1 showing identical blocks on two disks](images/microprocessor-and-computer-architecture-raid-1-mirroring.png)
   *Figure: RAID 1 mirroring. Source: GeeksforGeeks.*

   A note on the options: strictly speaking, RAID 5 and RAID 6 can *also* recover from one disk failure by using parity. The question expects RAID 1 because it is the classic level where recovery is a direct copy. Only RAID 0 cannot recover at all.

   Why the other options are less suitable:
   - **RAID 0**: striping only; one failed disk destroys all the data. This is definitely wrong.
   - **RAID 5**: can rebuild one lost disk from parity, but the expected answer for "mirror copy recovery" is RAID 1.
   - **RAID 6**: can rebuild up to two lost disks from double parity; again a parity method, not the intended answer.

   **Remember for the exam**

   | RAID level | How it works | Survives | Usable space (N disks) |
   |---|---|---|---|
   | RAID 0 | Block striping, no parity | 0 disk failures | 100% |
   | RAID 1 | Mirroring (exact copy) | 1 disk of each pair | 50% |
   | RAID 5 | Block striping + distributed parity | 1 disk | (N-1) disks |
   | RAID 6 | Block striping + double distributed parity | 2 disks | (N-2) disks |
   | RAID 10 | Mirror first, then stripe (1+0) | 1 disk per mirror pair | 50% |

   </details>

7. **Which of the following correctly describes RAID 5?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq 374], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Bit-level striping with a dedicated parity disk  
   (b) Block-level striping with a dedicated parity disk  
   (c) Block-level striping with distributed parity disks  
   (d) Byte-level striping with a dedicated parity disk

   answer: c — Block-level striping with distributed parity disks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Block-level striping with distributed parity disks.** RAID 5 spreads data blocks across the disks and also spreads the parity blocks across all disks, instead of keeping them on one parity disk.

   *Block-level striping* means data is split into blocks (for example 64 KB each), and the blocks go to different disks. *Parity* is an XOR of the data blocks in one stripe; it lets the array rebuild any one missing block. In RAID 5 the parity block of stripe 1 sits on one disk, the parity of stripe 2 on another disk, and so on. This avoids a "parity disk bottleneck" on writes.

   ![RAID 5 with parity blocks placed on a different disk in each stripe](images/gk-raid-5-distributed-parity.png)
   *Figure: RAID 5 distributed parity. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Bit-level striping with a dedicated parity disk**: closest to RAID 2 (bit-level with Hamming code disks).
   - **(b) Block-level striping with a dedicated parity disk**: this is **RAID 4**.
   - **(d) Byte-level striping with a dedicated parity disk**: this is **RAID 3**.

   **Remember for the exam**

   | Level | Striping unit | Parity |
   |---|---|---|
   | RAID 2 | Bit | Hamming code on dedicated disks |
   | RAID 3 | Byte | One dedicated parity disk |
   | RAID 4 | Block | One dedicated parity disk |
   | RAID 5 | Block | Distributed (single) |
   | RAID 6 | Block | Distributed (double), survives 2 failures |

   - RAID 5 needs at least 3 disks; usable space = (N - 1) disks.

   </details>

8. **Which of the following in the RAID configuration for achieving the highest-speed disk access at the cost of reliability? [ নিচের কোন RAID configuration সবচেয়ে বেশি disk access speed প্রদান করে, তবে Reliability( নির্ভরযোগ্যতা) কম থাকে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 213]]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: a — RAID 0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) RAID 0.** RAID 0 uses *striping*: it splits data into blocks and writes them across all disks at once. This gives the highest speed, but it keeps no copy and no parity, so if any one disk fails, all data is lost.

   **Why it is right:** RAID (Redundant Array of Independent Disks) combines several disks into one logical unit. In RAID 0, block 1 goes to disk 1, block 2 to disk 2, and so on. Because all disks read and write at the same time, speed rises with the number of disks, and all the capacity is usable ($N \times$ disk size). But there is no *redundancy* (extra copy), so reliability is actually lower than a single disk.

   ![RAID 0 striping: data blocks 0, 1, 2, 3 are spread across four disks with no parity or copy](images/microprocessor-and-computer-architecture-raid-0-striping.png)
   *Figure: RAID 0 stripes blocks across the disks with no redundancy. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **RAID 1:** *mirroring* — every block is written to two disks. Very reliable, but writes are not faster and half the space is used for copies.
   - **RAID 5:** striping with distributed parity; survives one disk failure, but writing parity slows writes.
   - **RAID 6:** two parity blocks; survives two disk failures; writes are even slower.

   **Remember for the exam:**

   | RAID | Technique | Min disks | Survives | Usable space |
   |---|---|---|---|---|
   | 0 | striping, no redundancy | 2 | 0 failures | $N$ |
   | 1 | mirroring | 2 | 1 (per mirror pair) | $N/2$ |
   | 5 | striping + distributed parity | 3 | 1 failure | $N-1$ |
   | 6 | striping + double parity | 4 | 2 failures | $N-2$ |
   | 10 (1+0) | mirroring + striping | 4 | 1 per mirror pair | $N/2$ |

   </details>

9. **Which of the following RAID levels allows data recovery if one disk fails? [ নিচের কোন RAID level এ এক ডিস্ক ব্যর্থ হলে ডাটা পুনরুদ্ধার সম্ভব?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 214]]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 6  
   (d) RAID 5

   answer: d — RAID 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) RAID 5.** RAID 5 stores *parity* information spread over all disks. If one disk fails, its data is rebuilt from the remaining data and parity. This is the classic textbook answer for "recovery after one disk fails".

   **How the recovery works:** *Parity* is an extra block calculated with XOR from the data blocks in the same row (stripe). For example, P = D1 ⊕ D2 ⊕ D3. If D2 is lost, it can be rebuilt as D2 = D1 ⊕ D3 ⊕ P. RAID 5 places the parity block on a different disk in each row, so no single disk becomes a bottleneck. It needs at least 3 disks and gives up one disk's worth of space for parity.

   **About the other options:**

   - **RAID 0:** striping only, no redundancy — one failed disk destroys all data. Clearly wrong.
   - **RAID 1:** mirroring; it also survives one disk failure, because a full copy exists on the other disk.
   - **RAID 6:** double parity; it survives one and even two disk failures.

   So strictly, RAID 1, 5 and 6 all allow recovery after one disk failure. The question expects RAID 5 because it is the level known for parity-based single-disk recovery.

   **Remember for the exam:**

   | RAID | Survives | Key idea |
   |---|---|---|
   | 0 | 0 failures | striping, fastest, no redundancy |
   | 1 | 1 (per mirror pair) | mirroring, 50% space |
   | 5 | 1 failure | distributed parity, min 3 disks |
   | 6 | 2 failures | double distributed parity, min 4 disks |
   | 10 | 1 per mirror pair | mirror + stripe, min 4 disks |

   </details>

10. **Which of the following correctly describes RAID 5? [ নিচের কোনটি RAID 5-এর সঠিক বর্ণনা?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 217]]*  
   (a) Disk striping without parity  
   (b) Block-level striping with a dedicated parity disk  
   (c) Block-level striping with distributed parity disks  
   (d) Mirroring without parity

   answer: c — Block-level striping with distributed parity disks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Block-level striping with distributed parity.** RAID 5 splits data into blocks across all disks (striping) and places the parity blocks on a different disk in each stripe, so parity is spread (distributed) over all disks.

   **Why it is right:** *Striping* means writing consecutive blocks to different disks so they can be read in parallel. *Parity* is an XOR of the data blocks in a stripe; with it, any one lost block can be rebuilt. In RAID 4, all parity sits on one dedicated disk, and that disk becomes a bottleneck because every write must update it. RAID 5 solves this by rotating the parity block across the disks, as the figure shows.

   ![RAID 5 layout on five disks: in each row four disks hold data blocks and one holds a parity block, and the parity position moves from Disk 4 to Disk 0 row by row](images/gk-raid-5-distributed-parity.png)
   *Figure: RAID 5 — block striping with parity P0–P4 distributed over all disks. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - **(a) Striping without parity:** that is RAID 0.
   - **(b) Block-level striping with a dedicated parity disk:** that is RAID 4 (RAID 3 is the byte-level version).
   - **(d) Mirroring without parity:** that is RAID 1.

   **Remember for the exam:**

   | RAID | Description |
   |---|---|
   | 0 | block striping, no parity |
   | 1 | mirroring |
   | 2 | bit-level striping with Hamming code |
   | 3 | byte-level striping, dedicated parity disk |
   | 4 | block-level striping, dedicated parity disk |
   | 5 | block-level striping, distributed parity (min 3 disks, survives 1 failure) |
   | 6 | block-level striping, double distributed parity (min 4 disks, survives 2 failures) |

   - RAID 5 usable capacity = $(N - 1)$ disks.

   </details>

11. **Which RAID level creates a mirror of all disks for storing data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) RAID Level 0  
   b) RAID Level 1  
   c) RAID Level 2  
   d) RAID Level 3

   answer: b — RAID Level 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) RAID Level 1.** RAID 1 is *mirroring*: every disk has an identical copy, so the array holds a mirror of all the data.

   When the system writes a block, the RAID controller writes it to both disks of the mirror. Reads can come from either disk, which can make reads a little faster. If one disk fails, the other disk still has everything. The price is space: two 1 TB disks give only 1 TB of usable storage (50%).

   ![RAID 1 showing two disks holding the same blocks](images/microprocessor-and-computer-architecture-raid-1-mirroring.png)
   *Figure: RAID 1 mirroring. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **RAID Level 0**: striping only; no copy of the data.
   - **RAID Level 2**: bit-level striping with Hamming-code error correction disks; not mirroring.
   - **RAID Level 3**: byte-level striping with one dedicated parity disk; not mirroring.

   **Remember for the exam**
   - Mirroring → **RAID 1**; striping only → **RAID 0**; distributed parity → **RAID 5**; double parity → **RAID 6**; mirror + stripe → **RAID 10**.
   - RAID 1 usable capacity = 50%; minimum 2 disks.
   - *Duplexing* = mirroring where each disk also has its own controller, so even a controller failure is survived.

   </details>

12. **The fastest read/write time and most efficient data storage of any disk array type is:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) RAID-0  
   b) RAID-1  
   c) RAID-2  
   d) RAID-3

   answer: a — RAID-0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) RAID-0.** RAID 0 stripes data over all disks and keeps no extra copy or parity, so every disk works in parallel and 100% of the space holds user data.

   *Striping* cuts data into blocks and sends them to different disks at the same time. With 4 disks, roughly four blocks can be read or written at once, so it is the fastest RAID level. Because no space is spent on mirrors or parity, it is also the most *storage-efficient*. The downside: there is no fault tolerance, and one failed disk loses everything.

   ![RAID 0 showing blocks spread across disks without parity](images/microprocessor-and-computer-architecture-raid-0-striping.png)
   *Figure: RAID 0 striping. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **RAID-1**: mirroring wastes half the space, and every write is done twice.
   - **RAID-2**: bit-level striping, but several disks store Hamming error-correcting codes, so space efficiency is low.
   - **RAID-3**: byte-level striping with one parity disk; that parity disk takes space and slows small writes.

   **Remember for the exam**
   - Storage efficiency: RAID 0 = 100%, RAID 1 = 50%, RAID 5 = (N-1)/N, RAID 6 = (N-2)/N, RAID 10 = 50%.
   - RAID 0 is used where speed matters and data can be re-created, for example video editing scratch disks.
   - RAID 0 is the only standard level with **no redundancy**, so some say it is "not really RAID".

   </details>

13. **How does RAID provide data protection?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Using either data mirroring or parity  
   b) Using either data mirroring or striping  
   c) Using high quality disk drives  
   d) Using dedicated data protection hardware

   answer: a — Using either data mirroring or parity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Using either data mirroring or parity.** RAID protects data by storing *redundant* (extra) information: either a full copy of the data (mirroring) or a calculated parity value that can rebuild lost data.

   There are two ways RAID adds redundancy:
   - **Mirroring**: the same data is written to two disks (RAID 1, RAID 10). If one disk fails, the copy is used.
   - **Parity**: the controller calculates an XOR value from the data blocks and stores it (RAID 3, 4, 5, 6). If one disk fails, its data is rebuilt from the other disks plus the parity. For example, if D1 = 1010 and D2 = 0110, parity P = D1 XOR D2 = 1100. If D1 is lost, D1 = D2 XOR P = 1010.

   Why the other options are wrong:
   - **b) Mirroring or striping**: striping (RAID 0) only spreads data for speed. It adds no protection at all.
   - **c) High quality disk drives**: RAID was designed to get reliability from *ordinary, inexpensive* disks, not by buying special ones.
   - **d) Dedicated data protection hardware**: a RAID controller can be hardware, but software RAID also exists; the protection comes from mirroring or parity, not from the hardware itself.

   **Remember for the exam**
   - Striping → speed; mirroring → copy; parity → rebuild by XOR.
   - RAID 5 = single parity (1 failure); RAID 6 = double parity (2 failures).
   - RAID is **not a backup**: deleting a file or a virus attack affects all copies at once.

   </details>

14. **What is the name of below RAID?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) RAID 0+1  
   b) RAID 1+0  
   c) RAID 01  
   d) RAID 10

   answer: b — RAID 1+0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) RAID 1+0.** The figure for this question is missing here, but the same exam question (repeated in this bank with its figure) shows two RAID 1 mirror pairs joined at the top by RAID 0 striping. A stripe of mirrors is RAID 1+0.

   *RAID 1+0* is a "stripe of mirrors": first pairs of disks are mirrored (RAID 1, both disks of a pair hold the same blocks), and then data is striped (RAID 0, split into blocks) across the pairs. *RAID 0+1* is the opposite, a "mirror of stripes": two striped sets are built first, and then one whole set is mirrored onto the other.

   ![RAID 1+0: two RAID 1 mirror pairs with RAID 0 striping on top, Disk 0 to Disk 3](images/microprocessor-and-computer-architecture-raid-10-stripe-of-mirrors.svg)
   *Figure: RAID 1+0, the layout used in this exam question. Source: Wikimedia Commons.*

   How to read the figure: Disk 0 and Disk 1 both hold A1, A3, A5, A7, so they are a mirror. Disk 2 and Disk 3 both hold A2, A4, A6, A8, another mirror. The blocks alternate between the two pairs, which is striping. Mirror at the bottom, stripe at the top = **1+0**.

   Why the other options are wrong:
   - **a) RAID 0+1** and **c) RAID 01**: these are the same thing, a mirror of two striped sets. In that figure, RAID 1 would be on top and RAID 0 below.
   - **d) RAID 10**: this is just another name for RAID 1+0, so it describes the same array. The exam key uses the written form "RAID 1+0", which matches the figure's labels.

   **Remember for the exam**
   - Read nested RAID names from the **bottom level up**: 1+0 = mirror first, then stripe.
   - RAID 10 survives one failure in each mirror pair; RAID 01 loses a whole stripe set when one disk fails, so RAID 10 is more fault tolerant and rebuilds faster.
   - Both need at least 4 disks and give 50% usable space.

   </details>

15. **Why RAID is used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   a) Improve performance  
   b) Reduce Cost  
   c) Both a & b  
   d) None

   answer: c — Both a & b  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Both a & b.** RAID improves performance by spreading reads and writes over many disks, and it was designed to cut cost by using many cheap disks instead of one large, expensive disk.

   The original name of RAID was *Redundant Array of **Inexpensive** Disks* (from the 1988 Berkeley paper by Patterson, Gibson and Katz). The idea was that an array of small, low-cost disks could match or beat one big expensive disk. In a database server:
   - **Performance**: *striping* lets several disks serve parts of a query at the same time, so throughput (data per second) goes up.
   - **Cost**: ordinary disks plus a RAID controller are cheaper than one very large, very fast disk.
   - **Reliability**: mirroring or parity lets the database keep running after a disk fails. (This is the third big reason, though it is not an option here.)

   A small caution: redundancy uses some disk space (for example RAID 1 uses 50% for the mirror), so "lower cost" is true compared with one big disk, not compared with a plain array without protection.

   Why the other options are wrong:
   - **a)** and **b)** alone are each only half of the reason.
   - **d) None** is wrong because RAID clearly helps with both.

   **Remember for the exam**
   - RAID today = *Redundant Array of **Independent** Disks*; originally *Inexpensive*.
   - Three goals: performance (striping), reliability (mirroring/parity), lower cost (cheap disks).
   - Databases often use **RAID 10** for busy transaction data (fast writes) and **RAID 5/6** for read-mostly data.

   </details>

16. **What is the name of the RAID shown below?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*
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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) RAID 1+0.** Each pair of disks holds the same blocks (a RAID 1 mirror), and data is striped across the two pairs (RAID 0). Mirror first, then stripe = RAID 1+0.

   *RAID 1+0* is a "stripe of mirrors": first pairs of disks are mirrored (RAID 1, both disks of a pair hold the same blocks), and then data is striped (RAID 0, split into blocks) across the pairs. *RAID 0+1* is the opposite, a "mirror of stripes": two striped sets are built first, and then one whole set is mirrored onto the other.

   Reading the figure step by step:
   - Disk 0 and Disk 1 both hold A1, A3, A5, A7 → they are a **mirror pair** (RAID 1).
   - Disk 2 and Disk 3 both hold A2, A4, A6, A8 → a second mirror pair.
   - Blocks alternate between the pairs (A1 on pair 1, A2 on pair 2, A3 on pair 1 ...) → **striping** (RAID 0) on top.

   ![RAID 1+0 with two mirrored pairs striped together, the same layout as the question](images/microprocessor-and-computer-architecture-raid-10-stripe-of-mirrors.svg)
   *Figure: RAID 1+0. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - **(a) RAID 0+1** and **(c) RAID 01**: a mirror of stripes; there RAID 1 would be at the top of the figure and RAID 0 below it.
   - **(d) RAID 10**: another name for the same array as RAID 1+0. The key chooses (b) because it matches the "RAID 1 below, RAID 0 above" labels of the figure.

   **Remember for the exam**
   - Name nested RAID from the bottom level to the top: **1+0** = mirrors, then a stripe.
   - RAID 10 survives one disk failure in each mirror pair; RAID 01 is weaker, because one failed disk takes its whole stripe set offline.
   - Both need at least 4 disks and give 50% usable capacity.

   </details>

## Secondary Storage (HDD & Disk Organization) (15)

1. **Which interface is primarily used to connect an internal HDD or SSD to the motherboard?** *[Officer (IT) 2026 nipu bhai mcq 244], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) USB  
   (b) HDMI  
   (c) SATA  
   (d) VGA

   answer: c — SATA  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) SATA.** SATA (Serial ATA) is the standard interface that connects an internal hard disk or SSD to the motherboard.

   **Why it is right**

   SATA stands for *Serial Advanced Technology Attachment*. It sends data one bit at a time (serially) over a thin cable, and it replaced the older, wide PATA/IDE ribbon cable. A SATA drive uses two connectors: a small data cable to the motherboard's SATA port and a power cable from the power supply. Most motherboards have several SATA ports. The newest version, SATA III, runs at up to 6 Gbit/s. Very fast SSDs may instead use **M.2 slots with NVMe**, which talk over PCIe lanes, but SATA is the classic answer for internal drives.

   **Why the other options are wrong**

   - **(a) USB** – used to connect *external* devices such as pen drives, external hard disks, keyboards and mice.
   - **(b) HDMI** – carries digital video and audio from the computer to a monitor or TV.
   - **(d) VGA** – an old analog video connector for monitors. It does not carry storage data.

   **Remember for the exam**

   | Interface | Used for | Speed / note |
   |---|---|---|
   | PATA (IDE) | Old internal drives | Wide 40/80-wire ribbon cable |
   | SATA I / II / III | Internal HDD/SSD | 1.5 / 3 / 6 Gbit/s |
   | NVMe (M.2, PCIe) | Fast internal SSD | Much faster than SATA |
   | SCSI / SAS | Servers | – |
   | USB, eSATA | External drives | – |
   | HDMI, DisplayPort, VGA, DVI | Video output | – |

   </details>

2. **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   A) data transfer time  
   B) response time  
   C) power consumption  
   D) shelf life

   answer: D — shelf life  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) shelf life.** Shelf life is how long a drive can sit unused in storage before it degrades. It is about lifespan, not about how fast the disk works.

   **Why it is right**

   The *performance characteristics* of a hard disk describe how quickly and efficiently it serves read and write requests while it is running. The main ones are:

   - **Access / response time** – the delay before data starts to flow. It is made of *seek time* (moving the head to the right track) plus *rotational latency* (waiting for the right sector to spin under the head).
   - **Data transfer time / rate** – how fast data moves once reading starts.
   - **Power consumption** – how much power the drive uses while spinning and seeking. It is listed in drive datasheets and matters for laptops and data centres.

   Shelf life is a *reliability or storage* property, like MTBF (Mean Time Between Failures). It does not tell you how fast the disk performs.

   **Why the other options are wrong**

   - **A) data transfer time** – a core performance measure.
   - **B) response time** – a core performance measure (seek time + rotational latency).
   - **C) power consumption** – listed among a drive's operating characteristics; it measures how efficiently the disk works.

   **Remember for the exam**

   - Disk access time = seek time + rotational latency + transfer time (+ controller overhead).
   - Seek time is usually the largest part.
   - Average rotational latency = half of one rotation. For 7200 RPM: one rotation = 60/7200 s ≈ 8.33 ms, so the average is ≈ 4.17 ms.
   - Reliability measures: MTBF, shelf life, error rate.

   </details>

3. **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Vectors  
   (b) Clusters  
   (c) Sectors  
   (d) None of the above

   answer: c — Sectors  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Sectors.** Each track (a ring on the disk surface) is divided into small pieces called *sectors*. A sector is the smallest unit the disk reads or writes, traditionally 512 bytes (4096 bytes on newer disks).

   **Why it is right**

   A hard disk stores data on spinning *platters*. Each side of a platter is a *surface*. Each surface is divided into many thin concentric circles called **tracks**, and each track is cut into **sectors**, like slices of a pie. All the tracks at the same position on every surface together form a **cylinder**. One read/write head serves each surface.

   ![Hard disk geometry showing platters, a track, a sector, a cylinder and the read-write heads](images/microprocessor-and-computer-architecture-hard-disk-track-sector-cylinder.png)
   *Figure: Tracks, sectors and cylinders on a hard disk. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - **(a) Vectors** – not a part of disk geometry.
   - **(b) Clusters** – a cluster is a group of sectors that the *file system* (FAT, NTFS) treats as one allocation unit. It is a software grouping, not the direct physical subdivision of a track.
   - **(d) None of the above** – wrong, because sectors is correct.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Platter | One disk in the stack |
   | Surface | One side of a platter (one head each) |
   | Track | One concentric ring on a surface |
   | Sector | A piece of a track; smallest addressable unit |
   | Cylinder | Same track number on all surfaces |
   | Cluster | Group of sectors used by the file system |

   - Disk capacity = surfaces × tracks per surface × sectors per track × bytes per sector.

   </details>

4. **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2³⁰ bytes  
   b) 2³³ bytes  
   c) 2²⁷ bytes  
   d) 2²⁰ bytes

   answer: a — 2³⁰ bytes  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) 2³⁰ bytes.** Capacity = surfaces × tracks per surface × sectors per track × bytes per sector = 32 × 128 × 256 × 1024 = 2³⁰ bytes = **1 GB**.

   **Why it is right**

   A disk's capacity is the product of its geometry. Write each number as a power of 2, then add the powers:

   Step 1: Surfaces = 32 = 2⁵

   Step 2: Tracks per surface = 128 = 2⁷

   Step 3: Sectors per track = 256 = 2⁸

   Step 4: Bytes per sector = 1024 = 2¹⁰

   Step 5: Capacity = 2⁵ × 2⁷ × 2⁸ × 2¹⁰ = 2^(5+7+8+10) = **2³⁰ bytes** = 1,073,741,824 bytes = 1 GB.

   **Why the other options are wrong**

   - **b) 2³³ bytes** – that is 8 GB; you would get it by counting bits (2³⁰ × 8) instead of bytes.
   - **c) 2²⁷ bytes** – 128 MB; this drops one factor of 2³ (8) from the product.
   - **d) 2²⁰ bytes** – 1 MB; far too small, it leaves out most of the factors.

   **Remember for the exam**

   - Capacity = surfaces × tracks/surface × sectors/track × bytes/sector.
   - Number of cylinders = tracks per surface (here 128).
   - Bits needed to address one sector = log₂(total sectors) = log₂(2⁵ × 2⁷ × 2⁸) = 20 bits.
   - 2¹⁰ = 1 K, 2²⁰ = 1 M, 2³⁰ = 1 G, 2⁴⁰ = 1 T.
   - Data transfer rate = rotations per second × bytes per track (per head).

   </details>

5. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Senior Officer (IT) 2021 nipu bhai mcq 243], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) They don't have actuator arms  
   (b) They use fast Electronic Memory  
   (c) They do not use 0/1 as a data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) They don't have actuator arms.** An SSD has no moving parts. A hard disk has spinning platters and an *actuator arm* that swings the read/write head; a knock or strong vibration can make the head hit the platter and destroy data. An SSD has nothing like that to break.

   **Why it is right**

   An **HDD** (hard disk drive) is a mechanical device: platters spin at thousands of RPM, and the actuator arm moves the head a tiny distance above the surface. A drop, shock or heavy vibration can cause a *head crash*. An **SSD** (solid-state drive) stores data in NAND flash chips. It is fully electronic – no motor, no platter, no arm. This is why SSDs survive drops, shock, vibration and temperature swings much better than HDDs.

   ![Parts of a hard disk drive: platter, spindle, head, actuator arm, actuator axis and actuator](images/microprocessor-and-computer-architecture-hdd-components-actuator-arm.webp)
   *Figure: Components of an HDD – the moving actuator arm and platters that an SSD does not have. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) They use fast Electronic Memory** – this explains why SSDs are *faster*, not why they are more *durable*.
   - **(c) They do not use 0/1 as a data storage unit** – false. Every digital storage device, SSD included, stores data as 0s and 1s.
   - **(d) All of the above** – wrong, because (b) does not explain durability and (c) is false.

   **Remember for the exam**

   | | HDD | SSD |
   |---|---|---|
   | Storage | Magnetic platters | NAND flash chips |
   | Moving parts | Yes (spindle, actuator arm) | None |
   | Speed | Slower (seek + rotation) | Much faster |
   | Shock resistance | Low | High |
   | Noise / heat / power | More | Less |
   | Cost per GB | Lower | Higher |
   | Wear limit | Mechanical wear | Limited write (P/E) cycles |

   </details>

6. **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (a) CD Rom  
   (b) Floppy  
   (c) Blue Ray disk  
   (d) Red Ray disk

   answer: c — Blue Ray disk  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Blue Ray disk.** A Blu-ray disc holds **25 GB per layer** (50 GB dual-layer), while a DVD holds only **4.7 GB per layer**. So Blu-ray stores about five times more data than a DVD.

   **Why it is right**

   CDs, DVDs and Blu-ray discs are all *optical discs*: data is stored as tiny pits on a reflective layer and read by a laser. The key difference is the laser's wavelength. A Blu-ray uses a **blue-violet laser of 405 nm**, which is shorter than the DVD's 650 nm red laser. A shorter wavelength focuses to a smaller spot, so the pits and tracks can be packed much closer together. That gives far more capacity on a disc of the same 12 cm size. (The correct spelling is *Blu-ray*.)

   **Why the other options are wrong**

   - **(a) CD Rom** – about 700 MB, much less than a DVD.
   - **(b) Floppy** – a 3.5-inch floppy holds only 1.44 MB.
   - **(d) Red Ray disk** – no such disc exists. A red laser is what a DVD uses.

   **Remember for the exam**

   | Medium | Laser | Capacity (single layer) |
   |---|---|---|
   | Floppy disk (3.5") | – (magnetic) | 1.44 MB |
   | CD | 780 nm infrared | ~700 MB |
   | DVD | 650 nm red | 4.7 GB (8.5 GB dual layer) |
   | Blu-ray | 405 nm blue-violet | 25 GB (50 GB dual layer) |

   - Shorter wavelength → smaller pits → more capacity.

   </details>

7. **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Peripherals  
   B) Control unit  
   C) AI unit  
   D) Backing store

   answer: D — Backing store  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Backing store.** *Backing store* is another name for secondary storage – hard disks, SSDs, tapes and optical discs that hold large amounts of data outside the CPU and main memory.

   **Why it is right**

   The CPU works only on data in its registers and in main memory (RAM). RAM is small and loses its data when the power goes. So the computer needs a large, permanent store *behind* main memory to keep programs and files. This is called **backing store** (also *auxiliary* or *secondary storage*). Data is copied from the backing store into RAM when needed, and saved back to it later. In operating systems, the swap area on the disk used for virtual memory is also called the backing store.

   **Why the other options are wrong**

   - **A) Peripherals** – any device attached to the computer, such as a printer, keyboard or scanner. Not all peripherals store data, so this is too broad.
   - **B) Control unit** – a part of the CPU that directs and coordinates the other units. It stores no bulk data.
   - **C) AI unit** – not a standard computer unit. (The CPU's arithmetic part is the ALU, which does calculations, not storage.)

   **Remember for the exam**

   - Same meaning: backing store = secondary storage = auxiliary storage = external memory.
   - Examples: HDD, SSD, magnetic tape, CD/DVD/Blu-ray, pen drive.
   - Properties: non-volatile, large capacity, cheaper per bit, slower than RAM.
   - The CPU cannot use it directly; data must first be loaded into RAM.

   </details>

8. **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) Settle time  
   B) Rotational delay  
   C) Waiting time  
   D) Seek time

   answer: D — Seek time  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Seek time.** Seek time – the time to move the read/write head to the right track – is usually the largest part of disk access time, because it is a mechanical movement of the arm.

   **Why it is right**

   To read data from a hard disk, three things happen:

   - **Seek time** – the actuator arm moves the head across the platter to the correct *track*. Average seek time is a few milliseconds (around 4–10 ms).
   - **Rotational latency** – the head waits for the correct *sector* to spin under it. On average this is half a rotation (about 4.17 ms at 7200 RPM).
   - **Transfer time** – the data actually passes under the head. For a small block this is very short.

   Moving a physical arm and letting it settle is the slowest step, so seek time is the major part. That is also why OS *disk scheduling* algorithms (FCFS, SSTF, SCAN, LOOK) try to reduce total head movement.

   **Why the other options are wrong**

   - **A) Settle time** – the short time for the head to stop shaking after a move. It is a small part of seek time itself.
   - **B) Rotational delay** – real and important, but on average usually smaller than seek time.
   - **C) Waiting time** – a scheduling term (time a request waits in a queue), not a part of the disk's own mechanical access.

   **Remember for the exam**

   - Disk access time = seek time + rotational latency + transfer time (+ controller overhead).
   - Average rotational latency = ½ × (60 / RPM) seconds.
   - SSTF picks the request with the shortest seek time; it can cause starvation.
   - SCAN is the "elevator" algorithm.
   - SSDs have no seek time or rotational latency.

   </details>

9. **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Mechanical  
   B) Electrical  
   C) Electromagnetic  
   D) Laser

   answer: D — Laser  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Laser.** A compact disc (CD) is an *optical* disc. It is read by a laser beam that bounces off its shiny surface.

   **Why it is right**

   A CD stores data along one long spiral track made of tiny **pits** (dents) and flat **lands**. The drive shines a laser (780 nm infrared) on the track. A land reflects the light straight back, while the edge of a pit scatters it. A light sensor (photodiode) notices these changes in reflection and turns them into 1s and 0s. A CD-R or CD-RW is *written* by a stronger laser that changes a dye or a special alloy layer. Because only light touches the disc, there is no physical contact and the disc does not wear out from reading.

   **Why the other options are wrong**

   - **A) Mechanical** – the disc spins mechanically, but the data is not stored or read mechanically (punched cards were mechanical).
   - **B) Electrical** – used by memory chips such as RAM, ROM and flash, not by discs.
   - **C) Electromagnetic** – this is *magnetic* storage, used by hard disks, floppy disks and magnetic tape.

   **Remember for the exam**

   | Technology | Devices |
   |---|---|
   | Optical (laser) | CD, DVD, Blu-ray |
   | Magnetic | Hard disk, floppy disk, magnetic tape |
   | Electronic (semiconductor) | RAM, ROM, flash, SSD, pen drive |
   | Magneto-optical | MO disc (laser + magnetic field) |

   - CD ≈ 700 MB, DVD 4.7 GB, Blu-ray 25 GB per layer.

   </details>

10. **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Tape  
   B) Hard Disk  
   C) Floppy Disk  
   D) All of them

   answer: D — All of them  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) All of them.** Magnetic tape, hard disks and floppy disks all keep data permanently, so all three are storage devices.

   **Why it is right**

   A *storage device* is any hardware that saves data so it can be read back later, even after the power is off. All three options are **magnetic** secondary storage: they store bits by magnetising tiny areas of a coated surface.

   - **Tape** – a long magnetic strip, read *sequentially*. Cheap and huge; used for backups and archives.
   - **Hard disk** – stacked spinning platters, accessed *directly* (randomly). The main storage of most PCs.
   - **Floppy disk** – a single thin flexible magnetic disk in a plastic case; the 3.5-inch type holds 1.44 MB. It is now obsolete.

   **Why the other options are wrong**

   - **A, B or C alone** – each one is a storage device, but choosing only one would leave out the other two. Since all three are correct, "All of them" is the answer.

   **Remember for the exam**

   | Device | Storage type | Access | Typical capacity |
   |---|---|---|---|
   | Magnetic tape | Magnetic | Sequential | Very large (TBs) |
   | Hard disk | Magnetic | Direct (random) | Hundreds of GB to TBs |
   | Floppy disk | Magnetic | Direct | 1.44 MB (3.5") |
   | CD / DVD / Blu-ray | Optical | Direct | 700 MB / 4.7 GB / 25 GB |
   | SSD, pen drive | Flash (electronic) | Direct | GBs to TBs |

   </details>

11. **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Rotate the Disk  
   B) Read the disk  
   C) Load a program form the disk into the memory  
   D) Both B and C

   answer: D — Both B and C  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Both B and C.** A disk drive *reads* the data stored on the disk, and through that it lets a program be *loaded from the disk into main memory*.

   **Why it is right**

   A *disk drive* is the device that holds and operates a disk (hard disk, floppy or optical disc). Its job is to read data from the disk and write data onto it. When you open a program, the operating system asks the drive for the program's sectors. The drive reads them and the data is copied into **RAM**, where the CPU can run it. So, from the user's point of view, the drive both reads the disk and loads programs into memory. Strictly, the operating system decides what to load; the drive supplies the data.

   **Why the other options are wrong**

   - **A) Rotate the Disk** – the drive does spin the disk with its motor, but that is only a *means* to read and write. It is not the purpose of the drive, so the standard key does not choose it.
   - **B) Read the disk** and **C) Load a program from the disk into the memory** alone – each is only half of the answer. Since both apply, "Both B and C" is the best choice.

   **Remember for the exam**

   - Main parts of a hard disk drive: platters, spindle (motor), read/write heads, actuator arm, controller.
   - Disk drive types: hard disk drive, floppy drive, CD/DVD/Blu-ray drive.
   - Programs must be loaded into RAM before the CPU can run them; the CPU never runs code straight from the disk.
   - Disk access time = seek time + rotational latency + transfer time.

   </details>

12. **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) Removable hard disk cartridges  
   B) (Magneto-optical) disk  
   C) Flexible disks cartridges  
   D) All of them

   answer: D — All of them  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) All of them.** Removable hard disk cartridges, magneto-optical disks and flexible (floppy) disk cartridges can all be taken out of the drive and carried away, so all three are removable storage media.

   **Why it is right**

   *Removable storage media* are storage items that you can insert into a drive and take out again without opening the computer. All three options fit:

   - **Removable hard disk cartridges** – a hard disk sealed inside a cartridge that slides into a drive, such as the Iomega Jaz.
   - **Magneto-optical (MO) disk** – a disc in a cartridge that is written using a laser *and* a magnetic field together, and read by a laser.
   - **Flexible disk cartridges** – floppy disks: a thin, flexible magnetic disk inside a plastic case.

   **Why the other options are wrong**

   - **A, B or C alone** – each one is removable, but choosing only one leaves out the others. Since all three qualify, "All of them" is correct.

   **Remember for the exam**

   | Removable media | Non-removable (fixed) media |
   |---|---|
   | Floppy disk, Zip/Jaz cartridge | Internal hard disk |
   | CD, DVD, Blu-ray, MO disk | Internal SSD |
   | Magnetic tape cartridge | Soldered eMMC/flash on a board |
   | Pen drive, memory card, external HDD | |

   - Optical: CD/DVD/Blu-ray. Magnetic: floppy, tape, hard disk cartridge. Magneto-optical: MO disk. Flash: pen drive, SD card.

   </details>

13. **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Formatted  
   B) Reformatted  
   C) Addressed  
   D) None

   answer: A — Formatted  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Formatted.** A new disk must be *formatted* before it can store data. Formatting prepares the disk's layout and creates a file system that the operating system can use.

   **Why it is right**

   Formatting happens in steps:

   - **Low-level (physical) formatting** – marks the tracks and divides them into sectors, and writes the sector headers. For modern hard disks the manufacturer does this at the factory.
   - **Partitioning** – splits the disk into one or more logical drives (C:, D:).
   - **High-level (logical) formatting** – the user or OS writes an empty **file system** (FAT32, NTFS, ext4) onto a partition. This creates the boot sector, the root directory and the table that tracks free and used space.

   Only after this can the operating system save and find files on the disk.

   **Why the other options are wrong**

   - **B) Reformatted** – reformatting means formatting a disk *again* (and usually erasing it). A brand-new disk needs to be formatted, not reformatted.
   - **C) Addressed** – not a standard step to prepare a disk; sector addresses are set up *during* formatting.
   - **D) None** – wrong, because formatting is required.

   **Remember for the exam**

   | Step | What it does | Who does it |
   |---|---|---|
   | Low-level format | Creates tracks and sectors | Manufacturer |
   | Partitioning | Divides disk into volumes | User / OS tool |
   | High-level format | Writes file system (FAT32, NTFS, ext4) | User / OS |

   - A "quick format" only writes a new empty file system; a full format also checks every sector for bad blocks.
   - Formatting removes the file table, so the old data is no longer visible.

   </details>

14. **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Clusters  
   b. Sectors  
   c. Vectors  
   d. Heads

   answer: b — Sectors  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Sectors.** Each track of a hard disk is cut into small pieces called *sectors*. A sector is the smallest unit the disk can read or write.

   A hard disk has one or more round *platters* (metal or glass plates with a magnetic coating). Each surface is marked with circles called *tracks*. Each track is then split into equal parts called *sectors*. A sector traditionally holds 512 bytes; newer "Advanced Format" disks use 4096 bytes (4 KB). The disk always reads or writes a full sector, never half of one.

   ![A hard disk with stacked platters showing a track, a sector, a cylinder and the read-write heads](images/microprocessor-and-computer-architecture-hard-disk-track-sector-cylinder.png)
   *Figure: Track, sector and cylinder on a hard disk. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - **Clusters**: a cluster is a group of sectors that the *file system* (for example FAT or NTFS) uses as one allocation unit. It is a software idea, not a hardware division of a track.
   - **Vectors**: not a disk term at all.
   - **Heads**: the read/write heads are the parts that read data; they are not pieces of a track.

   **Remember for the exam**
   - Platter → surface → track → sector (from big to small).
   - **Cylinder** = the same track number on all platters, stacked on top of each other.
   - **Cluster** = group of sectors (file-system unit).
   - Disk capacity = surfaces × tracks per surface × sectors per track × bytes per sector.
   - Disk access time = seek time (move head to the track) + rotational latency (wait for the sector) + transfer time.

   </details>

15. **Garbage collection is required in SSD, because:** *[49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) SSD cells must be erased before being written  
   (b) SSDs cannot store large files  
   (c) SSDs do not support random access  
   (d) it reduces read latency

   answer: a — SSD cells must be erased before being written  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) SSD cells must be erased before being written.** NAND flash, the memory inside an SSD, cannot overwrite old data in place. A cell must be erased first, and erasing works only on a whole block, so the SSD needs garbage collection to prepare empty blocks.

   An SSD stores data in *pages* (a few KB), and many pages make one *block*. The drive can write a single page, but it can erase only a full block. When you change a file, the SSD writes the new data to a fresh page and marks the old page as *stale* (invalid). Over time blocks fill up with a mix of valid and stale pages. **Garbage collection** is the background job that copies the still-valid pages to another block and then erases the old block, so it becomes free for new writes. Without it, the drive would run out of erased blocks and every write would have to wait for an erase, making the SSD slow.

   Why the other options are wrong:
   - **(b)** SSDs store large files without any problem.
   - **(c)** SSDs *do* support random access; it is one of their main advantages over hard disks.
   - **(d)** Garbage collection exists to keep *writes* fast. It does not exist to reduce read latency.

   **Remember for the exam**
   - Read and write unit = **page**; erase unit = **block**.
   - **TRIM** command: the OS tells the SSD which pages are no longer used, which helps garbage collection.
   - **Wear leveling**: spreads writes evenly because each flash cell survives only a limited number of erase cycles.
   - **Write amplification**: the SSD writes more data internally than the host asked for, because of garbage collection copies.
   - SSD has no moving parts, so there is no seek time or rotational latency.

   </details>

## Assembly Language & Machine Code (6)

1. **MOV AX, BX:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) copies content of AX to BX  
   (b) copies content of BX to AX  
   (c) erases content of both AX and BX  
   (d) is a wrong instruction

   answer: b — copies content of BX to AX  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) copies content of BX to AX.** In Intel 8086 assembly the format is `MOV destination, source`, so `MOV AX, BX` means AX ← BX.

   The `MOV` instruction *copies* data from the source operand to the destination operand. The first operand after `MOV` is always the destination. After `MOV AX, BX`, AX holds the same value as BX, and **BX is unchanged** (it is a copy, not a move that empties the source). This is called *register addressing*, because both operands are registers.

   ```asm
   MOV BX, 1234h   ; BX = 1234h
   MOV AX, BX      ; AX = 1234h, BX is still 1234h
   ```

   Why the other options are wrong:
   - **(a)** reverses the direction; that would be `MOV BX, AX`.
   - **(c)** MOV never erases anything; the source keeps its value.
   - **(d)** It is a perfectly valid instruction: both registers are 16-bit, so the sizes match.

   **Remember for the exam**
   - Intel syntax: `MOV dest, src`. (AT&T syntax used by GNU tools writes `movw %bx, %ax` — source first.)
   - MOV does **not** change the flags.
   - Not allowed in 8086: memory-to-memory MOV (`MOV [SI], [DI]`), loading an immediate value straight into a segment register (`MOV DS, 1000h`), moving into CS, and mixing sizes (`MOV AX, BL`).
   - `XCHG AX, BX` swaps the two registers; MOV only copies.

   </details>

2. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [nipu bhai mcq 254]*  
   a) Absolute mode  
   b) Indirect mode  
   c) Immediate mode  
   d) Index mode

   answer: d — Index mode  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Index mode.** In index (also called *indexed* or *displacement*) addressing, the effective address is found by adding a constant written in the instruction to the contents of a register: EA = X + [R].

   The *effective address (EA)* is the memory address where the operand really sits. In index mode the instruction carries a constant X (the *displacement* or offset), and a register R (the *index register*) holds a value that can change. For example, in 8086 `MOV AX, [SI+05]`: if SI = 0100h, then EA = 0100h + 05h = 0105h. Index mode is very handy for arrays: keep the array's start address as the constant and increase the register to step through the elements.

   Why the other options are wrong:
   - **a) Absolute (direct) mode**: the instruction holds the full address itself, e.g. `MOV AX, [0301h]`; no register is added.
   - **b) Indirect mode**: the register (or memory word) holds the address itself, e.g. `MOV AX, [BX]`; no constant is added.
   - **c) Immediate mode**: the operand value is in the instruction, e.g. `MOV AX, 1000`; there is no address to calculate.

   **Remember for the exam**

   | Mode | Effective address | Example (8086) |
   |---|---|---|
   | Immediate | none (operand in instruction) | `MOV AX, 25h` |
   | Register | none (operand in register) | `MOV AX, BX` |
   | Direct / Absolute | EA = A | `MOV AX, [5000h]` |
   | Register indirect | EA = [R] | `MOV AX, [BX]` |
   | Index / Displacement | EA = X + [R] | `MOV AX, [SI+05]` |
   | Base-indexed | EA = [base] + [index] (+ disp) | `MOV AX, [BX+SI+10]` |
   | PC-relative | EA = PC + offset | used by branch instructions |

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ax = FFF6 h and cx = 0h.** CX = 0Ah = 10, so the loop body runs 10 times. AX goes from 0 down to -10, which is FFF6h in 16-bit two's complement, and LOOP leaves CX at 0.

   Note: `dac ax` in the question is a misprint of `dec ax` (decrement AX by 1); 8086 has no DAC instruction. Similarly `0A h` means `0Ah`.

   How the 8086 `LOOP` instruction works: it first **decrements CX by 1**, then jumps back to the label if CX is **not zero**. When CX becomes 0, the program falls through to the next instruction.

   Step-by-step trace:

   | Pass | ax after `dec` | cx after `loop` |
   |---|---|---|
   | 1 | -1 (FFFFh) | 9 |
   | 2 | -2 (FFFEh) | 8 |
   | ... | ... | ... |
   | 9 | -9 (FFF7h) | 1 |
   | 10 | -10 (FFF6h) | 0 → loop ends |

   Converting -10 to 16-bit two's complement:
   - Step 1: +10 = 0000 0000 0000 1010
   - Step 2: invert all bits = 1111 1111 1111 0101
   - Step 3: add 1 = 1111 1111 1111 0110 = **FFF6h**

   Why the other options are wrong:
   - **(a) FFF5h**: that is -11, one decrement too many.
   - **(c) FFF7h, cx = Ah**: FFF7h is -9 (one too few), and CX cannot still be 0Ah after LOOP has counted it down.
   - **(d) FFF5h, cx = 0Ah**: both values are wrong for the same reasons.

   **Remember for the exam**
   - `LOOP label` = `DEC CX` + `JNZ label` in one instruction, but LOOP does **not** change any flags.
   - `LOOPE/LOOPZ`: loop while CX ≠ 0 **and** ZF = 1; `LOOPNE/LOOPNZ`: while CX ≠ 0 **and** ZF = 0.
   - `JCXZ` jumps if CX = 0 (used to skip a loop when the count is already 0).
   - If CX starts at 0, LOOP runs 65,536 times, because 0 - 1 wraps to FFFFh.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) ax = FFF6h and cx = 0h.** CX = 0Ah = 10, so `dec ax` runs 10 times and AX goes from 0 to -10 = FFF6h. LOOP stops when CX reaches 0.

   The 8086 `LOOP` instruction works in two steps: it **decrements CX by 1**, and then it jumps back to the label **if CX is not 0**. CX is the *count register* for loops. Here CX starts at 10, so the body runs exactly 10 times.

   Step-by-step trace:

   | Pass | ax after `dec` | cx after `loop` |
   |---|---|---|
   | 1 | -1 (FFFFh) | 9 |
   | 2 | -2 (FFFEh) | 8 |
   | ... | ... | ... |
   | 9 | -9 (FFF7h) | 1 |
   | 10 | -10 (FFF6h) | 0 → loop ends |

   Why -10 is FFF6h (16-bit two's complement):
   - Step 1: +10 = 0000 0000 0000 1010 (000Ah)
   - Step 2: invert every bit = 1111 1111 1111 0101
   - Step 3: add 1 = 1111 1111 1111 0110 = **FFF6h**
   - Quick check: 10000h - 000Ah = FFF6h.

   Why the other options are wrong:
   - **(a) FFF5h**: that is -11; it would need 11 passes.
   - **(c) FFF7h and cx = 0Ah**: FFF7h is -9, and CX cannot still be 0Ah after being decremented.
   - **(d) FFF5h and cx = 0Ah**: both values are wrong.

   **Remember for the exam**
   - `LOOP` = decrement CX, jump if CX ≠ 0; it does not touch the flags.
   - `LOOPE/LOOPZ` also need ZF = 1; `LOOPNE/LOOPNZ` also need ZF = 0.
   - `DEC` changes SF, ZF, OF, AF, PF but **not CF**.
   - Starting with CX = 0 makes LOOP run 65,536 times (0 - 1 wraps to FFFFh); `JCXZ` is used to guard against that.

   </details>

5. **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
    a) MOV, AX, BX  
    b) MOV, AX, [BX]  
    c) MOV AX, 1000  
    d) MOV Ax, [BX+1000]  

   answer: c — MOV AX, 1000  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) MOV AX, 1000.** The value 1000 is written inside the instruction itself, so the CPU gets the operand directly without any memory or register lookup. That is *immediate addressing*.

   An *addressing mode* tells the CPU where to find the operand (the data an instruction works on). In **immediate mode** the operand is a constant that is part of the instruction code. `MOV AX, 1000` simply puts the number 1000 into AX. It is the fastest way to load a constant, because no extra memory read is needed for the data.

   ![Immediate addressing: the instruction holds the opcode and the data itself](images/microprocessor-and-computer-architecture-immediate-addressing-mode.png)
   *Figure: Immediate addressing mode. Source: GeeksforGeeks.*

   Why the other options are wrong (the stray commas in a and b are misprints):
   - **a) MOV AX, BX**: both operands are registers → *register addressing*.
   - **b) MOV AX, [BX]**: BX holds the memory address of the data → *register indirect addressing*.
   - **d) MOV AX, [BX+1000]**: address = BX + 1000 → *based (register relative / displacement) addressing*.

   **Remember for the exam**
   - Immediate: `MOV AX, 25h` — operand in the instruction.
   - Direct: `MOV AX, [1000h]` — address in the instruction (square brackets!).
   - Register: `MOV AX, BX`.
   - Register indirect: `MOV AX, [BX]` (BX, SI, DI or BP inside brackets).
   - Based / indexed: `MOV AX, [BX+10]`, `MOV AX, [SI+10]`; based-indexed: `MOV AX, [BX+SI+10]`.
   - The destination can never be an immediate value (`MOV 1000, AX` is invalid).

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Machine codes are in Binary & Mnemonic codes are in shorthand English.** Machine code is the pattern of 0s and 1s the CPU executes directly, while mnemonic codes are short English-like words (such as MOV, ADD, JMP) that stand for those binary patterns.

   *Machine code* (machine language) is the only language a CPU can run without translation. It is pure binary, for example `10110000 01100001`. It is very hard for people to read. *Mnemonics* are short, easy-to-remember names used in *assembly language*. For example, the 8086 instruction `MOV AL, 61h` is written as the mnemonic `MOV`, but the CPU receives the binary bytes `B0 61`. A program called an **assembler** converts each mnemonic into its binary machine code, usually one mnemonic to one machine instruction.

   Why the other options are wrong:
   - **a.** Machine code is not shorthand English, and mnemonics are not a high-level language; assembly is a *low-level* language.
   - **c.** It reverses the two definitions.
   - **d.** There is a clear difference: one is binary, the other is human-readable symbols.

   **Remember for the exam**
   - Machine language = 1st generation language (1GL); assembly language = 2GL; high-level languages (C, Java) = 3GL.
   - Assembler: assembly → machine code. Compiler: whole high-level program → machine code. Interpreter: high-level, line by line.
   - An instruction = **opcode** (what to do, e.g. MOV) + **operands** (what to work on, e.g. AX, BX).
   - Both machine code and assembly are **machine dependent** (each CPU family has its own instruction set).

   </details>

## Interrupts & I/O (6)

1. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 nipu bhai mcq 582], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   (a) Power failure  
   (b) Division by zero  
   (c) LO completion  
   (d) Memory parity error

   answer: b — Division by zero  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Division by zero.** An *internal interrupt* (also called a *trap*) is caused by the program that the CPU is running, for example an illegal operation like dividing by zero. The other options come from hardware outside the running instruction.

   An *interrupt* is a signal that makes the CPU stop its current work and run a special routine (an *interrupt service routine*). Interrupts are grouped as:
   - **External interrupts**: come from devices outside the CPU, such as I/O devices, timers, or the power-supply monitor.
   - **Internal interrupts (traps)**: come from an error or special condition inside the current instruction, such as divide by zero, register overflow, invalid opcode or stack overflow. They happen at the same place every time the program runs with the same data, so they are *synchronous*.
   - **Software interrupts**: started on purpose by a special instruction, such as `INT 21h`.

   Why the other options are wrong:
   - **(a) Power failure**: detected by a circuit that monitors the power supply → external.
   - **(c) I/O completion** ("LO" is a misprint of I/O): the device signals the CPU when it finishes → external.
   - **(d) Memory parity error**: a hardware fault reported by the memory system → external (hardware) interrupt.

   **Remember for the exam**
   - Internal (trap) examples: divide by zero, overflow, invalid opcode, protection violation, stack overflow.
   - External examples: I/O request or completion, timer, power failure, keyboard, memory parity error.
   - In 8086, divide error is **type 0** interrupt; NMI (non-maskable, used for power failure / parity error) is **type 2**.
   - Maskable interrupts can be disabled (8086 INTR, controlled by the IF flag); NMI cannot.

   </details>

2. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) Interrupt caused by abnormal power condition  
   (b) Interrupt caused by performing a divide-by-zero operation  
   (c) Interrupt caused by completion of IO  
   (d) Interrupt caused by memory parity error

   answer: b — Interrupt caused by performing a divide-by-zero operation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Interrupt caused by performing a divide-by-zero operation.** A divide-by-zero happens inside the CPU while it executes an instruction of the program, so it is an *internal interrupt* (also called a *trap*).

   An *interrupt* makes the CPU pause its program and run an *interrupt service routine (ISR)*. Where the interrupt comes from decides its class:
   - **Internal interrupt / trap**: raised by the CPU itself because of an illegal or erroneous use of an instruction or data — divide by zero, register overflow, invalid opcode, stack overflow, protection violation. It is *synchronous*: it happens at the same instruction every time.
   - **External interrupt**: raised by hardware outside the CPU — I/O devices, a timer, or a circuit watching the power supply. It is *asynchronous*: it can arrive at any time.
   - **Software interrupt**: requested by an instruction like `INT n`, for example to call an operating-system service.

   Why the other options are wrong:
   - **(a) Abnormal power condition**: signalled by an external power-monitoring circuit → external.
   - **(c) Completion of I/O**: the I/O device signals the CPU → external.
   - **(d) Memory parity error**: a hardware error from the memory → external (usually sent on the non-maskable interrupt line).

   **Remember for the exam**
   - Internal = trap = synchronous; external = hardware = asynchronous.
   - 8086 interrupt type 0 = divide error, type 1 = single step, type 2 = NMI, type 3 = breakpoint, type 4 = overflow (INTO).
   - An *exception* is the general name for internal events like traps, faults and aborts.

   </details>

3. **A printer prints 400 characters per second. The printer uses interrupt-driven I/O and each character printed requires an interrupt that takes 50 microseconds. What percentage of the printer's CPU is available to do other work during printing? (Other overheads may be ignored.)** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) 98%  
   (b) 96%  
   (c) 4%  
   (d) 2%

   answer: a — 98%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 98%.** Each second, the printer causes 400 interrupts of 50 µs each, which is 20 ms (2%) of CPU time. So 100% - 2% = 98% of the CPU is free for other work.

   In *interrupt-driven I/O* the CPU does not wait for the device. It works on other tasks, and the device sends an interrupt only when it needs service (here, when it is ready for the next character). The CPU then runs a short *interrupt service routine*. So the only CPU time spent on printing is the time spent inside those routines.

   - Step 1: Interrupts per second = 400 (one per character).
   - Step 2: CPU time per second spent on interrupts = 400 × 50 µs = 20,000 µs = 20 ms = 0.02 s.
   - Step 3: Fraction busy = 0.02 s / 1 s = 2%.
   - Step 4: Fraction free = 1 - 0.02 = 0.98 = **98%**.

   Why the other options are wrong:
   - **(b) 96%**: would need 40 ms of interrupt time per second (double the real amount).
   - **(c) 4%**: not related to the numbers; and it confuses "busy" with "free".
   - **(d) 2%**: that is the time the CPU is *busy* with the printer, not the time it is *available*.

   **Remember for the exam**
   - Formula: CPU busy fraction = (interrupts per second) × (time per interrupt).
   - **Polling / programmed I/O** wastes CPU time waiting (busy-waiting).
   - **Interrupt-driven I/O** costs one interrupt per unit of data.
   - **DMA** costs only one interrupt per *block*, so it is best for fast devices like disks.
   - 1 ms = 1000 µs; 1 s = 1,000,000 µs.

   </details>

4. **Which mode in 8255 PPI allows handshake I/O?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) Mode-0  
   (b) Mode-1  
   (c) Mode-2  
   (d) None of the above

   answer: b — Mode-1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Mode-1.** In the 8255 PPI, Mode 1 is called *strobed I/O* or *handshake I/O*: Port A and/or Port B transfer data while some Port C lines carry the handshake signals.

   The *8255 PPI* (Programmable Peripheral Interface) is an Intel chip that gives a microprocessor three 8-bit ports (A, B, C) to connect to devices such as keyboards, printers and displays. *Handshaking* means the CPU and the device exchange "ready" and "got it" signals (for example STB, IBF, OBF, ACK) so data is passed only when both sides are ready.

   ![8255 PPI block diagram with Group A and Group B control, ports A, B, C and data bus buffer](images/microprocessor-and-computer-architecture-8255-ppi-block-diagram.png)
   *Figure: 8255 PPI block diagram. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Mode-0**: simple (basic) I/O. Ports just act as plain input or output with no handshake signals.
   - **(c) Mode-2**: bidirectional I/O on Port A only. It does use handshake lines, but its defining feature is two-way data transfer; the mode known as "handshake I/O" is Mode 1.
   - **(d) None of the above**: wrong, since Mode 1 is exactly the handshake mode.

   **Remember for the exam**

   | Mode | Name | Ports | Handshake? |
   |---|---|---|---|
   | BSR | Bit Set/Reset | Port C bits only (D7 = 0 in control word) | No |
   | Mode 0 | Simple I/O | A, B, C | No |
   | Mode 1 | Strobed / handshake I/O | A and B; Port C gives handshake lines | Yes |
   | Mode 2 | Bidirectional I/O | Port A only; Port C lines give handshake | Yes |

   - Control word bit D7 = 1 → I/O mode; D7 = 0 → BSR mode.

   </details>

5. **Direct Memory Access allows:** *[49th Special BCS nipu bhai mcq 570], [49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) CPU to execute instructions while I/O transfers data directly to memory  
   (b) Only CPU controlled data transfer  
   (c) memory to execute instructions independently  
   (d) Reducing cache hi Sequential

   answer: a — CPU to execute instructions while I/O transfers data directly to memory  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) CPU to execute instructions while I/O transfers data directly to memory.** With *Direct Memory Access (DMA)*, a DMA controller moves data between an I/O device and main memory without the CPU copying each word, so the CPU is free to do other work.

   Without DMA, the CPU itself must read every byte from the device and write it to memory (programmed I/O or interrupt-driven I/O). With DMA:
   - Step 1: The CPU tells the *DMA controller* the memory start address, the number of words and the direction.
   - Step 2: The DMA controller asks for the system bus (*bus request*) and the CPU hands it over (*bus grant*).
   - Step 3: The controller moves the whole block between the device and memory.
   - Step 4: When done, it sends **one interrupt** to the CPU.

   ![DMA controller connected between the CPU, memory and an I/O device](images/microprocessor-and-computer-architecture-dma-controller-cpu-memory-io.webp)
   *Figure: DMA controller with CPU, memory and I/O device. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) Only CPU controlled data transfer**: the opposite of DMA; that is programmed I/O.
   - **(c) Memory to execute instructions independently**: memory only stores data; it never executes instructions.
   - **(d)** is garbled text and has nothing to do with DMA.

   **Remember for the exam**
   - DMA modes: **burst** (whole block at once, CPU waits for the bus), **cycle stealing** (one word at a time, CPU continues between), **transparent** (only when the CPU is not using the bus).
   - 8085 DMA pins: HOLD / HLDA; 8086: HOLD / HLDA (min mode), RQ/GT (max mode).
   - Intel DMA controller chips: **8237** / 8257.
   - Best for fast block devices like disks and network cards.

   </details>

6. **Interrupt-driven I/O is preferred over polling because it:** *[49th Special BCS nipu bhai mcq 264], [49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) reduces CPU idle time  
   (b) is slower  
   (c) uses more memory  
   (d) requires fewer devices

   answer: a — reduces CPU idle time  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) reduces CPU idle time.** With interrupt-driven I/O the CPU keeps doing useful work and attends to the device only when the device raises an interrupt, instead of wasting time checking it again and again.

   *Polling* (also called *busy-waiting*) means the CPU repeatedly reads a device's status register to ask "are you ready yet?". While it waits, it does nothing useful, so many CPU cycles are wasted, especially with slow devices like keyboards or printers. In *interrupt-driven I/O* the device sends an *interrupt* signal when it is ready. The CPU then pauses, runs a short *interrupt service routine (ISR)*, and goes back to its work. The CPU is therefore not idle-waiting.

   Why the other options are wrong:
   - **(b) is slower**: interrupts are preferred because they make the system *more* efficient, not slower.
   - **(c) uses more memory**: memory use is not the reason; the ISR is small.
   - **(d) requires fewer devices**: the number of devices does not change.

   **Remember for the exam**

   | Method | Who moves data | CPU waste | Best for |
   |---|---|---|---|
   | Polling (programmed I/O) | CPU | High (busy-waiting) | Very simple or very fast, rarely busy devices |
   | Interrupt-driven I/O | CPU, but only when signalled | Low (one interrupt per item) | Slow devices: keyboard, printer |
   | DMA | DMA controller | Lowest (one interrupt per block) | Fast block devices: disk, network |

   - Downside of interrupts: each one costs a context save/restore (overhead), so for very fast data rates DMA is used instead.

   </details>

## Intel 8085 & 8086 Microprocessors (3)

1. **Which of the following is used to transfer an instruction from 8086 to 8087?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) INT 3  
   (b) JMP  
   (c) LOCK  
   (d) ESC

   answer: d — ESC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) ESC.** The 8086 uses the *ESC (escape)* instruction to pass an instruction (opcode) and its memory operand to the 8087 math coprocessor.

   The *8087* is Intel's *numeric data processor (NDP)*, a *coprocessor* (helper chip) that does floating-point math much faster than the 8086 can in software. Both chips watch the same instruction stream. All 8087 instructions start with the bit pattern **11011**, which marks them as ESC instructions. When the 8086 meets an ESC instruction, it does not execute it; if there is a memory operand, the 8086 only calculates the address and reads it onto the bus, and the 8087 picks up the opcode and the data and does the work. The 8086 can continue with its own instructions; it uses `WAIT` (with the TEST pin connected to the 8087's BUSY pin) when it must wait for the 8087's result.

   Why the other options are wrong:
   - **(a) INT 3**: the single-byte *breakpoint* interrupt, used by debuggers.
   - **(b) JMP**: an unconditional jump inside the 8086's own program; it does not talk to the coprocessor.
   - **(c) LOCK**: a prefix that keeps the bus locked during the next instruction (for multiprocessor safety); it does not send instructions to the 8087.

   **Remember for the exam**
   - 8086 + 8087 link: **ESC** (send instruction), **WAIT** + TEST pin (wait for result), BUSY pin of 8087 → TEST pin of 8086.
   - 8087 has an 8-register stack, each register **80 bits** wide (ST0 to ST7).
   - Other Intel helper chips: 8089 (I/O processor), 8288 (bus controller), 8284 (clock generator), 8259 (interrupt controller), 8255 (PPI), 8237 (DMA).

   </details>

2. **Calculate the physical address in 8086 with segment and offset addresses 2000H and 0020H, respectively:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 200200H  
   (b) 20020H x 16  
   (c) 20020H  
   (d) 20020H + 0020H

   answer: c — 20020H  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 20020H.** The 8086 makes a 20-bit physical address as segment × 10H + offset, so 2000H × 10H + 0020H = 20000H + 0020H = 20020H.

   The 8086 has 16-bit registers but a 20-bit address bus (it can reach 2^20 = 1 MB of memory). To build a 20-bit address from two 16-bit values, it shifts the *segment* value left by 4 bits (that is, multiplies it by 16 = 10H, which just adds one hex 0 at the end) and then adds the *offset*.

   - Step 1: Segment × 10H = 2000H × 10H = 20000H (append a 0).
   - Step 2: Add the offset: 20000H + 0020H = **20020H**.

   ```text
     2000 0   <- segment shifted left by one hex digit
   + 0020     <- offset
   -------
     20020 H  <- 20-bit physical address
   ```

   Why the other options are wrong:
   - **(a) 200200H**: just writes the two numbers side by side; it is also 24 bits, too large for the 1 MB space.
   - **(b) 20020H × 16**: multiplies the final answer again; wrong formula.
   - **(d) 20020H + 0020H**: adds the offset twice.

   **Remember for the exam**
   - Physical address = Segment × 10H + Offset (the BIU's adder does this).
   - Default pairs: **CS:IP** (code), **SS:SP** or SS:BP (stack), **DS:SI/BX/DI** (data), **ES:DI** (string destination).
   - Each segment is at most 64 KB (offset is 16 bits); a segment starts at an address divisible by 16 (a *paragraph* boundary).
   - Many segment:offset pairs can name the same physical address, e.g. 2002H:0000H = 20020H too.

   </details>

3. **After RESET, 8086 starts from memory location:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) FFFF0H  
   (b) 0FFFFH  
   (c) 00000H  
   (d) 00001H

   answer: a — FFFF0H  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) FFFF0H.** After a RESET, the 8086 loads CS = FFFFH and IP = 0000H, so it fetches its first instruction from physical address FFFF0H.

   **Why it is right**

   The 8086 uses *segmented memory*. A memory address is given as two 16-bit parts: a *segment* value (here held in CS, the Code Segment register) and an *offset* (here held in IP, the Instruction Pointer). The chip turns them into a 20-bit *physical address* like this:

   - Physical address = (CS × 16) + IP, i.e. shift CS left by one hex digit and add IP.
   - After RESET: CS = FFFFH, IP = 0000H.
   - FFFF0H + 0000H = **FFFF0H**.

   FFFF0H is only 16 bytes below the top of the 1 MB memory (FFFFFH). That tiny space is too small for a real program, so the system ROM (BIOS) puts a **JMP** (jump) instruction there that sends the CPU to the actual start-up code. This fixed starting address is called the *reset vector*.

   **Why the other options are wrong**

   - (b) 0FFFFH: this is just the CS value written as an address; the CPU never uses CS alone as the address.
   - (c) 00000H: this is the start of the interrupt vector table, not the reset start point.
   - (d) 00001H: not a special address for reset at all.

   **Remember for the exam**

   | Item | Value |
   |---|---|
   | 8086 address bus | 20 bits, so 1 MB memory (00000H to FFFFFH) |
   | 8086 data bus | 16 bits |
   | Register values after RESET | CS = FFFFH, IP = 0000H, DS = SS = ES = 0000H, flags cleared |
   | 8086 reset vector | FFFF0H |
   | Interrupt vector table | 00000H to 003FFH (256 vectors × 4 bytes) |
   | 8085 after RESET | PC = 0000H, so it starts at 0000H |
   | 80286 / 80386+ reset address | FFFFF0H / FFFFFFF0H |

   </details>

## Addressing Modes & Instruction Formats (2)

1. **Explain the following addressing modes in the 8086 microprocessors:** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 225]]*  
   a. Direct Addressing  
   b. Immediate Addressing  
   c. Register Addressing Differentiate among them with examples.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** The three modes differ in *where the operand (the data) is*. In **immediate** addressing the data is inside the instruction itself, in **register** addressing it is in a CPU register, and in **direct** addressing the instruction gives the memory address where the data is stored.

   An **addressing mode** is the way an instruction tells the processor where to find its operand. In the 8086, a memory address is formed from a segment register and an *offset* (effective address); for data, the default segment is DS.

   **a. Direct addressing.** The 16-bit offset of the operand is written in the instruction. The CPU reads memory at DS:offset.

   ```asm
   MOV AX, [5000H]   ; AX <- word at DS:5000H
   MOV [2000H], BL   ; byte at DS:2000H <- BL
   ```

   **b. Immediate addressing.** The data value itself is part of the instruction. No memory read for data is needed.

   ```asm
   MOV AX, 0103H     ; AX <- 0103H
   MOV CL, 05H       ; CL <- 05H
   ```

   **c. Register addressing.** Both (or the only) operands are registers. This is the fastest, since everything is inside the CPU.

   ```asm
   MOV AX, BX        ; AX <- BX
   ADD CX, DX        ; CX <- CX + DX
   ```

   **Differences**

   | Point | Direct | Immediate | Register |
   |---|---|---|---|
   | Where operand is | memory, address given in instruction | inside the instruction | CPU register |
   | Example | `MOV AX, [5000H]` | `MOV AX, 05H` | `MOV AX, BX` |
   | Extra memory access for data | yes | no | no |
   | Speed | slowest of the three | fast | fastest |
   | Value can change at run time? | yes (memory contents) | no (fixed constant) | yes |
   | Instruction length | longer (holds address) | longer (holds data) | shortest |

   **Remember for the exam**

   - An immediate value cannot be the destination (`MOV 05H, AX` is invalid).
   - A segment register cannot be loaded with an immediate value directly; use `MOV AX, 2000H` then `MOV DS, AX`.
   - Memory-to-memory `MOV` is not allowed in the 8086.
   - Other 8086 modes: register indirect `[BX]`, based `[BX+disp]`, indexed `[SI+disp]`, based-indexed `[BX+SI]`, based-indexed with displacement `[BX+SI+disp]`.

   </details>

2. **Which one is not an addressing mode?** *[49th Special BCS nipu bhai mcq 264], [49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Sequential

   answer: d — Sequential  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Sequential.** "Sequential" is not an addressing mode; it describes the normal order in which instructions run, not how an instruction finds its operand.

   **Why it is right**

   An *addressing mode* is the rule an instruction uses to locate its *operand* (the data it works on). The operand may sit inside the instruction itself, in a register, or somewhere in memory, and the addressing mode tells the CPU where to look. Immediate, direct and indirect are all standard addressing modes. "Sequential execution" only means the Program Counter moves to the next instruction one after another, which is about control flow, not about finding data.

   **Why the other options are wrong**

   - (a) Immediate: a real mode; the operand is a constant written inside the instruction, e.g. `MVI A, 05H` or `MOV AX, 1234H`.
   - (b) Direct: a real mode; the instruction holds the memory address of the operand, e.g. `LDA 2050H`.
   - (c) Indirect: a real mode; the instruction points to a register or memory word that holds the operand's address, e.g. `MOV A, M` (address in HL) or `MOV AX, [BX]`.

   **Remember for the exam**

   | Addressing mode | Where the operand is | Memory references to get operand |
   |---|---|---|
   | Implied / implicit | fixed by the opcode (e.g. `CMA`) | 0 |
   | Immediate | inside the instruction | 0 (fastest) |
   | Register | in a CPU register | 0 |
   | Direct (absolute) | memory address given in instruction | 1 |
   | Register indirect | address held in a register | 1 |
   | Memory indirect | address of the address is given | 2 |
   | Indexed / base / relative | effective address = register + offset | 1 |

   - PC-relative mode is used for branch instructions.
   - Indexed mode suits arrays; auto-increment/decrement suits stacks and loops.
   - 8085 has five modes: immediate, register, direct, register indirect, implied.

   </details>

## Parallel Processing & Pipelining (2)

1. **Which of the following is a computer architecture where multiple instruction stages execute in parallel by slightly offsetting the execution of different instructions?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) Multicore  
   (b) Pipeline  
   (c) RISC  
   (d) VLIW

   answer: b — Pipeline  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Pipeline.** In *instruction pipelining*, the steps of several instructions overlap in time, each instruction starting one stage after the previous one.

   **Why it is right**

   Running one instruction takes several steps, called *stages*. In the classic five-stage pipeline they are IF (instruction fetch), ID (instruction decode), EX (execute), MEM (memory access) and WB (write back). Without pipelining, the CPU finishes all five steps of one instruction before starting the next. With pipelining, it works like a factory assembly line: while instruction 1 is in EX, instruction 2 is in ID and instruction 3 is in IF. Each instruction is shifted one clock cycle behind the one before it, which is exactly the "slightly offset" overlap in the question. Small registers called *pipeline latches* hold the results between stages.

   ![Five-stage instruction pipeline: five instructions each move through IF, ID, EX, MEM and WB, each one starting one clock cycle after the previous, so different stages run at the same time](images/microprocessor-and-computer-architecture-five-stage-pipeline.png)
   *Figure: Overlapped stages in a five-stage pipeline. Source: Wikimedia Commons.*

   Pipelining does not make one instruction faster. It raises *throughput* (instructions finished per second), ideally to one instruction per clock cycle.

   **Why the other options are wrong**

   - (a) Multicore: several complete processors (cores) on one chip, each running its own instructions; that is not stage overlap.
   - (c) RISC: an instruction-set design style with simple, fixed-length instructions. RISC chips are easy to pipeline, but RISC itself is not the overlapping technique.
   - (d) VLIW: very long instruction word; the compiler packs several independent operations into one long instruction that run side by side.

   **Remember for the exam**

   - Ideal speedup of a k-stage pipeline = k; for n instructions, time = (k + n − 1) cycles.
   - Hazards that stall a pipeline: structural (resource clash), data (an instruction needs a result not ready yet), control (branches).
   - Fixes: forwarding/bypassing for data hazards, branch prediction for control hazards, inserting stalls ("bubbles").
   - Superscalar = several pipelines, so more than one instruction can be issued per cycle.

   </details>

2. **Which of the following is a computer architecture where multiple instructions execute in parallel by slightly offsetting the execution of different instructions? [ নিচের কোন কম্পিউটার আর্কিটেকচারে একাধিক instruction parallelভাবে execute হয়, কিন্তু execution কিছুটা offset (অল্প সময়ের ব্যবধান) দিয়ে হয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 215]]*  
   (a) RISC  
   (b) Pipeline  
   (c) VLIW  
   (d) Von Neumann Architecture

   answer: b — Pipeline  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Pipeline.** *Pipelining* splits instruction execution into stages and starts a new instruction every clock cycle, so several instructions run at the same time, each one stage behind (offset from) the previous one.

   **How it works:** Think of a laundry: while one load is drying, the next is washing. In a classic 5-stage RISC pipeline, each instruction goes through:

   - IF — Instruction Fetch
   - ID — Instruction Decode
   - EX — Execute
   - MEM — Memory access
   - WB — Write Back

   While instruction 1 is in EX, instruction 2 is in ID and instruction 3 is in IF. Once the pipeline is full, ideally one instruction finishes every clock cycle.

   ![Five-stage pipeline diagram: five instructions shown in rows, each starting one clock cycle later than the one above, moving through IF, ID, EX, MEM and WB](images/microprocessor-and-computer-architecture-five-stage-pipeline.png)
   *Figure: Five instructions overlapping in a 5-stage pipeline. Source: Wikimedia Commons.*

   **Why the other options are wrong:**

   - **RISC:** a design style with a small set of simple instructions. RISC CPUs usually use pipelining, but RISC itself is not the overlapping technique.
   - **VLIW** (Very Long Instruction Word): the compiler packs several operations into one long instruction that run *at the same time*, not offset.
   - **Von Neumann architecture:** one shared memory for program and data; instructions run one after another.

   **Remember for the exam:**

   - Time for $n$ instructions on a $k$-stage pipeline: $(k + n - 1)$ cycles.
   - Speedup $= \dfrac{nk}{k + n - 1}$, which approaches $k$ when $n$ is large.
   - Pipeline hazards: structural, data and control (branch) hazards; they cause stalls (bubbles).
   - Superscalar = several pipelines working in parallel.

   </details>
