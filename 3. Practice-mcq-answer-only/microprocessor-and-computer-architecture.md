<!-- TOC START -->
**Table of Contents** — 10 subtopics · 332 questions

MCQ **practice questions** for **Microprocessor & Computer Architecture** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [CPU & Registers (88)](#cpu--registers-88)
- [Memory Hierarchy (75)](#memory-hierarchy-75)
- [Intel 8085 & 8086 Microprocessors (38)](#intel-8085--8086-microprocessors-38)
- [Pipelining & Hazards (34)](#pipelining--hazards-34)
- [Addressing Modes & Instruction Formats (29)](#addressing-modes--instruction-formats-29)
- [Interrupts & I/O (23)](#interrupts--io-23)
- [Assembly Language & Machine Code (18)](#assembly-language--machine-code-18)
- [Control Unit & Microprogramming (18)](#control-unit--microprogramming-18)
- [Secondary Storage (HDD & Disk Organization) (6)](#secondary-storage-hdd--disk-organization-6)
- [RAID & Storage Architecture (3)](#raid--storage-architecture-3)

<!-- TOC END -->

---

## CPU & Registers (88)

1. **The register which keeps track of the execution of a program and which contains the memory address of the instruction which is to be executed next is known as —** *[nipu bhai mcq 252]*  
   (a) Index-Register  
   (b) Memory address register  
   (c) Program counter  
   (d) Instruction registers

   answer: c — Program counter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Program counter.** The Program Counter (PC) holds the memory address of the instruction that will be executed next, so it keeps track of where the program is.

   A program is a list of instructions stored in memory. The CPU must always know which instruction comes next. That job belongs to the *Program Counter*, a special register (a tiny, very fast storage cell inside the CPU). During the fetch step, the address in the PC is used to read the instruction from memory, and then the PC is increased so that it points to the following instruction. A jump or branch instruction simply loads a new address into the PC.

   **Why the other options are wrong:**
   - (a) Index register: holds a value used to modify an address (for example, to step through an array). It does not track the next instruction.
   - (b) Memory address register: holds the address of whatever memory location is being accessed right now (data or instruction), not specifically the next instruction.
   - (d) Instruction register: holds the instruction that has already been fetched and is being decoded/executed.

   **Remember for the exam:**

   | Register | Full name | What it holds |
   |---|---|---|
   | PC | Program Counter | Address of the **next** instruction |
   | IR | Instruction Register | The instruction **being executed now** |
   | MAR | Memory Address Register | The **address** of the memory location to read/write |
   | MDR / MBR | Memory Data (Buffer) Register | The **data** going to or coming from memory |
   | AC | Accumulator | The **result** of ALU (arithmetic/logic) operations |

   - The PC is also called the *Instruction Pointer* (IP) in Intel x86 processors.
   - After every fetch: `PC ← PC + 1` (next instruction).

   </blockquote>
   </details>

2. **The register which contains the data to be written into or read out of the addressed location is known as** *[nipu bhai mcq 253]*  
   (a) Memory address register  
   (b) Memory data register  
   (c) Program computer  
   (d) Index register

   answer: b — Memory data register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Memory data register.** The Memory Data Register (MDR) holds the actual data that is being written into, or read out of, the memory location chosen by the address.

   Talking to memory needs two things: *where* (the address) and *what* (the data). The *Memory Address Register* (MAR) gives the "where". The *Memory Data Register* gives the "what". On a read, memory puts the word into the MDR, and the CPU then copies it where it is needed. On a write, the CPU first puts the word in the MDR, and memory stores it at the address in the MAR. The MDR is also called the *Memory Buffer Register* (MBR) because it acts as a buffer between the CPU and the slower memory.

   **Why the other options are wrong:**
   - (a) Memory address register: holds the address, not the data.
   - (c) "Program computer": not a register at all (it is a misprint of "program counter", which holds the next instruction address).
   - (d) Index register: helps form addresses; it does not carry data to and from memory.

   **Remember for the exam:**
   - MAR connects to the **address bus**; MDR connects to the **data bus**.
   - MAR = address, MDR = data, PC = next instruction address, IR = current instruction, AC = ALU result.
   - MDR and MBR are two names for the same register.

   </blockquote>
   </details>

3. **—— is a piece of hardware that executes a set of machine-language instructions.** *[nipu bhai mcq 257]*  
   (a) Controller  
   (b) Bus  
   (c) Processor  
   (d) Motherboard

   answer: c — Processor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Processor.** A processor (CPU) is the hardware that reads and carries out machine-language instructions.

   *Machine language* is the set of binary instructions (0s and 1s) that a CPU understands directly. The *processor*, also called the Central Processing Unit or CPU, fetches these instructions from memory, decodes them and executes them. Inside it, the *Control Unit* (CU) directs the work and the *Arithmetic Logic Unit* (ALU) does the calculations. When the whole processor is built on a single chip, it is called a *microprocessor*.

   **Why the other options are wrong:**
   - (a) Controller: a general word for a circuit that manages one device (for example a disk controller); it does not execute a program's instructions.
   - (b) Bus: a set of wires that carries data, addresses and control signals between parts; it executes nothing.
   - (d) Motherboard: the main circuit board that holds the CPU, RAM and slots; it is a board, not the executor of instructions.

   **Remember for the exam:**
   - CPU = CU + ALU + registers.
   - The set of instructions a processor understands is its *Instruction Set Architecture* (ISA), e.g. x86, ARM.
   - Processor speed is measured in clock rate (GHz) and in MIPS (million instructions per second).

   </blockquote>
   </details>

4. **An instruction cycle refers to** *[nipu bhai mcq 260]*  
   (a) Fetching an instruction  
   (b) Clock speed  
   (c) Fetching, decoding and executing an instruction  
   (d) Executing an instruction

   answer: c — Fetching, decoding and executing an instruction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Fetching, decoding and executing an instruction.** An instruction cycle is the full set of steps the CPU goes through for one instruction: fetch it, decode it, and execute it.

   The CPU runs a program by repeating the same loop for every instruction. In the *fetch* step, it reads the instruction from memory using the address in the Program Counter. In the *decode* step, the Control Unit works out what the instruction means (which operation, which operands). In the *execute* step, the ALU or other parts carry out the operation. Then the cycle starts again for the next instruction. Because this loop never stops while the computer runs, it is also called the *fetch-decode-execute cycle*.

   ![Instruction cycle diagram: Fetch (PC to MAR, memory read, MDR to IR, PC+1), then Decode (IR to control unit, identify opcode and operand), then Execute (ALU, registers or memory operations), and the cycle repeats](images/microprocessor-and-computer-architecture-instruction-cycle-fetch-decode-execute.webp)
   *Figure: The fetch-decode-execute instruction cycle. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Fetching only: that is just the first part, called the *fetch cycle*.
   - (b) Clock speed: this is how fast the CPU clock ticks (e.g. 3 GHz), not the steps of one instruction.
   - (d) Executing only: that is just the last part, called the *execute cycle*.

   **Remember for the exam:**
   - Fetch cycle + execute cycle (with decode) = instruction cycle.
   - Extra sub-cycles may appear: *indirect cycle* (fetch an operand's real address) and *interrupt cycle* (check for interrupts after execution).
   - Machine cycle = one memory or I/O operation; one instruction cycle may contain several machine cycles.

   </blockquote>
   </details>

5. **Which of following registers processor used for fetch and execute operations?** *[nipu bhai mcq 261]*  
   1. Program counter
   2. Instruction register
   3. Address register

   (a) 1 and 3  
   (b) 1 and 2  
   (c) 2 and 3  
   (d) 1, 2 and 3

   answer: d — 1, 2 and 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1, 2 and 3.** The processor uses the Program Counter, the Instruction Register and the Address Register together to fetch an instruction and then execute it.

   In the basic computer described in M. Morris Mano's textbook, the fetch step is written as two micro-operations (tiny register-transfer steps):

   ```text
   T0: AR <- PC
   T1: IR <- M[AR], PC <- PC + 1
   ```

   So the *Program Counter* (PC) supplies the address of the next instruction, the *Address Register* (AR, also called MAR) sends that address to memory, and the *Instruction Register* (IR) receives the instruction that comes back. During execution, the AR is used again to reach any operand in memory, and the IR tells the control unit what to do. All three registers are therefore involved.

   **Why the other options are wrong:**
   - (a) 1 and 3: leaves out the IR, but the fetched instruction must be stored in the IR before it can be decoded.
   - (b) 1 and 2: leaves out the address register, but memory can only be reached through an address held in AR/MAR.
   - (c) 2 and 3: leaves out the PC, but without the PC the CPU would not know which instruction to fetch.

   **Remember for the exam:**
   - Mano's basic computer registers: DR (data, 16-bit), AR (address, 12-bit), AC (accumulator, 16-bit), IR (instruction, 16-bit), PC (program counter, 12-bit), TR (temporary), INPR/OUTR (input/output).
   - The PC and AR are 12 bits because memory has $2^{12}$ = 4096 words.
   - Fetch always ends with the PC being incremented.

   </blockquote>
   </details>

6. **The register which holds the address of the location to or from which data are to be transferred is known as** *[nipu bhai mcq 261]*  
   (a) Index register  
   (b) Instruction register  
   (c) Memory address register  
   (d) Memory data register

   answer: c — Memory address register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Memory address register.** The Memory Address Register (MAR) holds the address of the memory location that data is to be read from or written to.

   Every memory location has a number called its *address*. Before the CPU can read or write memory, it must say which location it wants. It does this by putting the address in the MAR. The MAR is wired to the *address bus*, the set of lines that carries addresses from the CPU to memory. The data itself then travels through the *Memory Buffer/Data Register* (MBR/MDR) on the *data bus*.

   ![Block diagram showing memory connected to the CPU through the address bus, data bus and control bus, with MAR driving the address bus and MBR connected to the data bus and feeding the IR](images/microprocessor-and-computer-architecture-mar-mbr-ir-buses.png)
   *Figure: MAR sends the address on the address bus, MBR exchanges data on the data bus. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Index register: used to modify addresses (indexed addressing), not as the address port to memory.
   - (b) Instruction register: holds the current instruction, not a memory address for a transfer.
   - (d) Memory data register: holds the data being transferred, not its address.

   **Remember for the exam:**
   - MAR → address bus (one-way: CPU to memory).
   - MDR/MBR → data bus (two-way: read and write).
   - Width of MAR decides how much memory can be addressed: a $k$-bit MAR can address $2^k$ locations.

   </blockquote>
   </details>

7. **The sequence of events that happen during a typical fetch operation is** *[nipu bhai mcq 262]*  
   (a) PC → MAR→ Memory → MDR → IR  
   (b) PC → Memory → MDR → IR  
   (c) PC → Memory → IR  
   (d) PC → MAR → Memory → IR

   answer: a — PC → MAR→ Memory → MDR → IR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) PC → MAR → Memory → MDR → IR.** The address in the PC is copied to the MAR, memory is read at that address, the instruction lands in the MDR, and is then moved into the IR.

   The CPU cannot send the PC straight to memory, and memory cannot write straight into the IR. Memory only talks to the CPU through two "doors": the *MAR* (for addresses, on the address bus) and the *MDR* (for data, on the data bus). So a fetch goes like this:

   - Step 1: `MAR ← PC` — the address of the next instruction is placed on the address bus.
   - Step 2: The control unit sends a *read* signal; memory puts the instruction into the MDR (`MDR ← M[MAR]`), and the PC is incremented (`PC ← PC + 1`).
   - Step 3: `IR ← MDR` — the instruction moves to the IR so it can be decoded.

   ![Instruction cycle diagram where the Fetch box lists PC to MAR, memory read, MDR to IR and PC+1, followed by Decode and Execute boxes](images/microprocessor-and-computer-architecture-instruction-cycle-fetch-decode-execute.webp)
   *Figure: Fetch step inside the instruction cycle. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) PC → Memory → MDR → IR: skips the MAR; the address must go through the MAR.
   - (c) PC → Memory → IR: skips both the MAR and the MDR.
   - (d) PC → MAR → Memory → IR: skips the MDR; data read from memory first arrives in the MDR.

   **Remember for the exam:**
   - Fetch micro-operations: `MAR ← PC`, `MDR ← M[MAR]`, `PC ← PC + 1`, `IR ← MDR`.
   - Decode: the control unit reads the *opcode* (operation code) in the IR.
   - Memory read for an operand: `MAR ← address`, `MDR ← M[MAR]`.
   - Memory write: `MAR ← address`, `MDR ← data`, `M[MAR] ← MDR`.

   </blockquote>
   </details>

8. **Which of the following serves as a bridge between hardware and software?** *[nipu bhai mcq 236]*  
   (a) Computer organization  
   (b) Computer architecture  
   (c) Computer Network  
   (d) None

   answer: b — Computer architecture  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Computer architecture.** Computer architecture describes the machine as the programmer and compiler see it, so it is the layer that links software to the hardware.

   *Computer architecture* answers "what does the computer do?" It covers the instruction set, the registers a programmer can use, data types and addressing modes. Together these form the *Instruction Set Architecture* (ISA). Software (compilers, operating systems, programs) is written for this ISA, and hardware is built to carry it out, so the architecture sits between them like a contract. *Computer organization* answers "how is it done?" It covers the physical details such as circuits, control signals, memory technology and buses, which are usually invisible to the programmer.

   **Why the other options are wrong:**
   - (a) Computer organization: deals with how hardware parts are built and connected; it is the implementation below the architecture, not the bridge.
   - (c) Computer network: connects separate computers to share data; it has nothing to do with the hardware-software interface inside one machine.
   - (d) None: wrong, because (b) is correct.

   **Remember for the exam:**

   | Point | Architecture | Organization |
   |---|---|---|
   | Question it answers | What does the system do? | How does it do it? |
   | Visible to programmer? | Yes (instructions, registers, addressing modes) | No (circuits, signals, memory technology) |
   | Also called | ISA | Microarchitecture |
   | Designed | First | After the architecture |

   - Example: "Does the CPU have a multiply instruction?" is architecture; "Is multiply done by a special circuit or by repeated addition?" is organization.

   </blockquote>
   </details>

9. **In a Von Neumann architecture, where are the data and instructions stored?** *[nipu bhai mcq 237]*  
   (a) CPU  
   (b) Cache  
   (c) Main memory  
   (d) Registers

   answer: c — Main memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Main memory.** In the Von Neumann architecture, both the program's instructions and its data are stored together in the same main memory.

   The Von Neumann architecture, proposed by John von Neumann in 1945, is based on the *stored-program concept*: a program is stored in memory just like data, so the computer can run a different program simply by loading new instructions, without rewiring. There is one memory and one set of buses (address, data and control) that the CPU uses to reach both instructions and data.

   ![Von Neumann block diagram: one memory block connected to the CPU (ALU, PC, IR, MAR, MDR, CU, accumulator, general purpose registers) by shared address, data and control buses, plus an I/O bus to devices](images/microprocessor-and-computer-architecture-von-neumann-cpu-registers-memory.webp)
   *Figure: Von Neumann architecture with one shared memory for instructions and data. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) CPU: the CPU processes instructions; it does not permanently store the program.
   - (b) Cache: a small, fast copy of part of main memory; it is a speed-up, not the place the architecture defines for storage.
   - (d) Registers: hold only a few values that are in use right now.

   **Remember for the exam:**

   | Feature | Von Neumann | Harvard |
   |---|---|---|
   | Memory for instructions and data | One shared memory | Two separate memories |
   | Buses | Shared | Separate for each |
   | Fetch instruction and data together? | No | Yes |
   | Typical use | General PCs | Microcontrollers, DSPs |

   - *Von Neumann bottleneck*: the CPU waits because instructions and data share one path; caches help reduce it.

   </blockquote>
   </details>

10. **Which of the following is the correct order of the CPU components that process data?** *[nipu bhai mcq 243]*  
   (a) CU → ALU → Register  
   (b) ALU → CU → Register  
   (c) Register → CU → ALU  
   (d) Register → ALU → CU

   answer: d — Register → ALU → CU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Register → ALU → CU** (the book's key). Data to be processed is first held in registers, the ALU then works on it, and the result and its status flags are reported back under the control unit, which decides the next step.

   The CPU has three main parts. *Registers* are tiny, very fast storage cells that hold the operands (the values to work on). The *ALU* (Arithmetic Logic Unit) does the actual arithmetic and logic on those operands. The *CU* (Control Unit) does not compute anything; it sends control signals that tell the registers and the ALU what to do, and it reads the ALU's *status flags* (such as zero or carry) to decide what happens next. So when we follow the data: it starts in a register, goes through the ALU, and the outcome is passed to the CU's control. Note that this question is a little ambiguous: many textbooks simply say "register → ALU → register, with the CU controlling everything".

   ![Block diagram of a computer showing data paths between ALU, internal memory (registers), main memory and I/O, and dashed control paths coming from the control unit](images/computer-fundamental-functional-units-block-diagram.webp)
   *Figure: Data path (solid) between registers and ALU, and control path (dashed) from the control unit. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) CU → ALU → Register: describes the order of control commands, not the order in which data is processed.
   - (b) ALU → CU → Register: the ALU cannot start without operands from registers.
   - (c) Register → CU → ALU: data does not pass through the CU; the CU only controls.

   **Remember for the exam:**
   - ALU = calculation and comparison; CU = direction and timing ("the manager"); registers = fastest storage.
   - The CU is called the *nerve centre* of the computer.
   - Speed order: registers > cache > main memory > secondary storage.

   </blockquote>
   </details>

11. **Which register in a CPU holds the result of an arithmetic or logical operation?** *[nipu bhai mcq 246]*  
   (a) Memory Address Register (MAR)  
   (b) Accumulator (AC)  
   (c) Program Counter (PC)  
   (d) Instruction Register (IR)

   answer: b — Accumulator (AC)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Accumulator (AC).** The accumulator is the register where the ALU places the result of an arithmetic or logical operation.

   In many simple processors (for example the 8085 and Mano's basic computer), the ALU takes one operand from the *accumulator* and another from memory or a register, does the operation, and writes the answer back into the accumulator. So the accumulator "accumulates" results: an instruction like `ADD B` in the 8085 does `A ← A + B`. This design is called an *accumulator-based* (single-address) architecture, because most instructions need to name only one operand.

   **Why the other options are wrong:**
   - (a) MAR: holds a memory address for a read or write, not a result.
   - (c) PC: holds the address of the next instruction.
   - (d) IR: holds the instruction currently being executed.

   **Remember for the exam:**
   - In the 8085/8086 the accumulator is register **A** / **AX**.
   - The ALU also sets *flags* (zero, carry, sign, parity, auxiliary carry in 8085) in the flag/status register after an operation.
   - One-address instruction format (e.g. `ADD X` meaning `AC ← AC + M[X]`) assumes the accumulator as the hidden second operand.

   </blockquote>
   </details>

12. **What is Microprocessor?** *[nipu bhai mcq 274]*  
   (a) A multipurpose PLD that accepts binary data as input  
   (b) A multipurpose PLD that accepts an integer as input  
   (c) A multipurpose PLD that accepts whole numbers as input  
   (d) A multipurpose PLD that accepts prime numbers as input

   answer: a — A multipurpose PLD that accepts binary data as input  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A multipurpose PLD that accepts binary data as input.** A microprocessor is a multipurpose, programmable logic device that reads binary data, processes it according to instructions stored in memory, and gives binary results.

   Here *PLD* means *programmable logic device*: a chip whose behaviour is decided by a program rather than fixed wiring. A microprocessor is the whole CPU built on one integrated-circuit chip. It is *multipurpose* because the same chip can run any program. It is *clock-driven* and *register-based*. Everything inside it is stored as binary digits (0 and 1), so its input is binary data and binary instructions, and its output is binary too.

   **Why the other options are wrong:**
   - (b) Accepts an integer: integers are only one kind of data, and the chip sees them as binary anyway.
   - (c) Accepts whole numbers: same problem; the input is binary data of any kind (numbers, characters, instructions).
   - (d) Accepts prime numbers: has no meaning; a processor does not limit its input to prime numbers.

   **Remember for the exam:**
   - Standard definition: "a multipurpose, programmable, clock-driven, register-based electronic device that reads binary instructions from memory, accepts binary data as input, processes it, and provides results as output."
   - First microprocessor: Intel 4004 (1971, 4-bit). Intel 8085 is 8-bit; 8086 is 16-bit.
   - Microprocessor = CPU on a chip; *microcontroller* = CPU + memory + I/O on a chip.

   </blockquote>
   </details>

13. **What is the role of a microprocessor in a computer system?** *[nipu bhai mcq 274]*  
   (a) To manage input/output  
   (b) To store data  
   (c) To process instructions  
   (d) To provide power to the system

   answer: c — To process instructions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) To process instructions.** The microprocessor is the computer's CPU, and its main job is to fetch, decode and execute program instructions.

   Every task a computer does is broken into instructions. The microprocessor reads each instruction from memory, works out what it means, and carries it out using its ALU (for arithmetic and logic) and its control unit (to coordinate the steps). It also moves data between registers, memory and I/O while doing so, but always because an instruction told it to. That is why it is called the "brain" of the computer.

   **Why the other options are wrong:**
   - (a) To manage input/output: done mainly by I/O controllers and interfaces (and, at software level, the operating system); the processor only issues I/O instructions.
   - (b) To store data: that is the job of memory (RAM) and storage devices.
   - (d) To provide power: that is the job of the power supply unit (PSU).

   **Remember for the exam:**
   - Main parts of a microprocessor: ALU, control unit, register array, and internal buses.
   - Buses from the processor: *address bus* (one-way), *data bus* (two-way), *control bus*.
   - 8085 address bus = 16 bits (64 KB memory); 8086 address bus = 20 bits (1 MB memory).

   </blockquote>
   </details>

14. **The instruction that is used when either of the logical processors is idle is** *[nipu bhai mcq 276]*  
   (a) HOLD  
   (b) HLDA  
   (c) HALT  
   (d) NONE

   answer: c — HALT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) HALT.** In a Hyper-Threading processor, an idle logical processor is stopped with the HALT (HLT) instruction so that its share of the core goes to the other, busy logical processor.

   *Hyper-Threading* is Intel's name for *simultaneous multithreading*: one physical core appears to the operating system as two *logical processors*, each able to run its own thread. The two logical processors share the core's execution units, caches and buses. If one of them has nothing to do and just spins in a waiting loop, it wastes shared resources. Intel's manuals therefore advise executing `HLT` on the idle logical processor. HLT stops that logical processor until an interrupt arrives, and the busy logical processor then gets full use of the shared resources.

   **Why the other options are wrong:**
   - (a) HOLD: an input pin on the 8085/8086 used by a DMA controller to request the system bus; it is a signal, not an idle instruction.
   - (b) HLDA: "Hold Acknowledge", the output pin the processor uses to answer HOLD and give up the bus.
   - (d) NONE: wrong, because HALT is the correct instruction.

   **Remember for the exam:**
   - HLT puts the processor in a halt state; an interrupt (or reset) wakes it up.
   - For short waits, Intel recommends the `PAUSE` instruction inside spin-wait loops; for longer idle time, `HLT` (or MONITOR/MWAIT).
   - HOLD/HLDA = DMA bus request/grant pair in 8085/8086.

   </blockquote>
   </details>

15. **The additional functionality that can be placed on the same chip of RISC is ___** *[nipu bhai mcq 276]*  
   (a) Memory management units  
   (b) Floating point units  
   (c) Memory management and floating point arithmetic units  
   (d) RAM, ROM

   answer: c — Memory management and floating point arithmetic units  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Memory management and floating point arithmetic units.** Because a RISC control unit is small and simple, the saved chip area can be used to place a memory management unit and a floating-point unit on the same chip.

   *RISC* (Reduced Instruction Set Computer) uses a small set of simple, fixed-length instructions, most finishing in one clock cycle. Such instructions can be decoded by a simple *hardwired* control unit instead of a large *microprogrammed* one. This frees silicon area on the chip. Designers use that space for extra hardware: a *Memory Management Unit* (MMU), which translates virtual addresses into physical addresses, and a *Floating-Point Unit* (FPU), which does arithmetic on real numbers such as 3.75. Real RISC chips such as IBM's RISC Single Chip and the MIPS family placed MMU and floating-point hardware on or next to the processor for this reason.

   **Why the other options are wrong:**
   - (a) Memory management units: correct but incomplete; the floating-point unit is also added.
   - (b) Floating point units: also incomplete; the MMU is left out.
   - (d) RAM, ROM: main memory is far too big to put on the processor chip; that is a microcontroller idea, not the RISC benefit.

   **Remember for the exam:**

   | Feature | RISC | CISC |
   |---|---|---|
   | Instructions | Few, simple, fixed length | Many, complex, variable length |
   | Cycles per instruction | Mostly one | Several |
   | Control unit | Hardwired | Microprogrammed |
   | Registers | Many | Fewer |
   | Memory access | Only load/store | Many instructions access memory |
   | Examples | ARM, MIPS, RISC-V | Intel x86, VAX |

   </blockquote>
   </details>

16. **The instruction cycle of a microprocessor consists of:** *[nipu bhai mcq 277]*  
   (a) Fetch and Decode  
   (b) Fetch, Decode, Execute  
   (c) Fetch, Decode, Execute, Store  
   (d) Only Execute

   answer: b — Fetch, Decode, Execute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Fetch, Decode, Execute.** The basic instruction cycle has three phases: fetch the instruction, decode it, and execute it.

   In the *fetch* phase, the CPU reads the next instruction from memory (address taken from the Program Counter) into the Instruction Register. In the *decode* phase, the control unit reads the *opcode* (the part that says which operation) and finds the operands. In the *execute* phase, the ALU or other units perform the operation. The cycle then repeats for the next instruction.

   **Why the other options are wrong:**
   - (a) Fetch and Decode: misses the execute phase, so the instruction would never actually run.
   - (c) Fetch, Decode, Execute, Store: "store" (write-back) is a separate stage only in some pipeline models; the standard basic instruction cycle is three phases.
   - (d) Only Execute: an instruction cannot be executed before it is fetched and decoded.

   **Remember for the exam:**
   - Full cycle with optional steps: fetch → decode → (indirect: fetch effective address) → execute → (interrupt check).
   - Classic 5-stage RISC pipeline: IF (instruction fetch), ID (instruction decode), EX (execute), MEM (memory access), WB (write back).
   - Each instruction cycle is made of one or more *machine cycles*, and each machine cycle of several *T-states* (clock periods).

   </blockquote>
   </details>

17. **In a tightly coupled system, when a processor is using the bus then the local bus of other processors is in ______** *[nipu bhai mcq 278]*  
   (a) hold state  
   (b) high impedance state  
   (c) halt state  
   (d) low impedance state

   answer: b — high impedance state  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) high impedance state.** When one processor owns the shared bus, the other processors disconnect their local buses from it by putting their bus drivers into the high-impedance (tri-state) state.

   A *tightly coupled* multiprocessor system has several processors that share a common main memory and a common system bus. Only one device may drive the bus at a time, or the signals would clash. Bus drivers are built with *tri-state logic*: an output can be 0, 1, or *high impedance* (often written Z). In the high-impedance state the output acts as if it is cut off from the wire, so it neither pulls the line high nor low. So while one processor uses the bus, the others keep their bus outputs in this floating state until a bus arbiter grants them the bus.

   **Why the other options are wrong:**
   - (a) Hold state: HOLD is a request pin for giving up the bus (for example to DMA); "hold state" is not the electrical state of the bus lines.
   - (c) Halt state: a processor halts after an HLT instruction; it is not how a bus is isolated.
   - (d) Low impedance state: low impedance means the output is actively driving the line, which would cause bus conflict.

   **Remember for the exam:**

   | Feature | Tightly coupled | Loosely coupled |
   |---|---|---|
   | Memory | Shared common memory | Each processor has its own local memory |
   | Communication | Through shared memory/bus | Message passing over a network/link |
   | Delay (latency) | Low | Higher |
   | Also called | Shared-memory multiprocessor | Distributed-memory system |

   - A *bus arbiter* decides which processor gets the shared bus next.

   </blockquote>
   </details>

18. **If the segment descriptor bit, S=0, then the descriptor is** *[nipu bhai mcq 278]*  
   (a) data segment descriptor  
   (b) code segment descriptor  
   (c) system descriptor  
   (d) all of the mentioned

   answer: c — system descriptor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) system descriptor.** In an x86 (80286/80386 and later) segment descriptor, the S bit is 0 for a system descriptor and 1 for a code or data descriptor.

   In *protected mode*, every segment of memory is described by an 8-byte *segment descriptor* stored in a table (the GDT or LDT). The descriptor holds the segment's base address, its limit (size) and an *access rights* byte. Inside the access byte is the **S** (descriptor type) flag. If **S = 1**, the descriptor describes an ordinary code or data (including stack) segment. If **S = 0**, it describes a *system* object, such as a Task State Segment (TSS), a Local Descriptor Table (LDT), or a gate (call, interrupt, trap or task gate). Intel's manuals define it this way.

   **Why the other options are wrong:**
   - (a) Data segment descriptor: needs S = 1 (and the Type field marking data).
   - (b) Code segment descriptor: also needs S = 1 (Type field marking code).
   - (d) All of the mentioned: wrong, because S = 0 can only mean system descriptor.

   **Remember for the exam:**
   - Access byte fields: **P** (present), **DPL** (descriptor privilege level, 2 bits, 0 = most privileged), **S** (type), **Type** (4 bits).
   - G (granularity) bit: 0 = limit in bytes, 1 = limit in 4 KB pages.
   - GDT = Global Descriptor Table; LDT = Local Descriptor Table; IDT = Interrupt Descriptor Table.
   - Protected mode first appeared in the Intel 80286.

   </blockquote>
   </details>

19. **Each logical processor maintains a set of architecture state which consists of ______** *[nipu bhai mcq 278]*  
   (a) general purpose registers  
   (b) machine state register  
   (c) advanced programmed interrupt controller  
   (d) all of the mentioned

   answer: d — all of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the mentioned.** Each logical processor in a Hyper-Threading core keeps its own copy of the architecture state: general-purpose registers, control and machine-state registers, and its own APIC.

   The *architecture state* is everything a program or operating system can see about a processor: its registers, its flags, its instruction pointer and its interrupt controller. In Hyper-Threading, one physical core holds two such states, so the operating system sees two processors. According to Intel, each logical processor keeps a complete set: general-purpose registers (EAX, EBX ...), segment registers, EFLAGS and EIP, control registers, *machine state registers*, and an *APIC* (Advanced Programmable Interrupt Controller), which handles interrupts sent to that logical processor. The heavy hardware (execution units, caches, branch predictors, buses) is shared.

   **Why the other options are wrong:**
   - (a) General purpose registers: true, but only part of the state.
   - (b) Machine state register: true, but only part of the state.
   - (c) Advanced programmed interrupt controller: true, but only part of the state.
   Since all three are duplicated, "all of the mentioned" is the complete answer.

   **Remember for the exam:**

   | Duplicated per logical processor | Shared by both |
   |---|---|
   | General-purpose, segment, control registers | Execution units (ALU, FPU) |
   | EFLAGS and EIP (instruction pointer) | Caches |
   | Local APIC | Branch predictor, buses |

   - Hyper-Threading first shipped on the Intel Xeon/Pentium 4 (2002).

   </blockquote>
   </details>

20. **What is computer architecture?** *[nipu bhai mcq 267]*  
   (a) set of categories and methods that specify the functioning, organisation, and implementation of computer systems  
   (b) set of principles and methods that specify the functioning, organisation, and implementation of computer systems  
   (c) set of functions and methods that specify the functioning, organisation, and implementation of computer systems  
   (d) None of the mentioned

   answer: b — set of principles and methods that specify the functioning, organisation, and implementation of computer systems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) set of principles and methods that specify the functioning, organisation, and implementation of computer systems.** This is the standard textbook definition of computer architecture.

   *Computer architecture* is the set of rules (principles) and methods that describe what a computer system does and how its parts are arranged and built. It describes the system in terms of its separately defined components and how they relate to one another. In practice it includes three areas: the *Instruction Set Architecture* (the instructions, registers and addressing modes the programmer sees), the *microarchitecture* or organization (how the ISA is built: pipelines, caches), and the *system design* (buses, memory, I/O and other hardware).

   **Why the other options are wrong:**
   - (a) "Categories and methods": architecture is defined by guiding principles, not by categories.
   - (c) "Functions and methods": the word "functions" is not the term used in the definition.
   - (d) None of the mentioned: wrong, because (b) gives the correct definition.

   **Remember for the exam:**
   - Architecture = *what* the computer does (programmer-visible); organization = *how* it is done (hardware details).
   - Main types of architecture: Von Neumann (shared memory for code and data) and Harvard (separate memories).
   - ISA examples: x86, ARM, MIPS, RISC-V.

   </blockquote>
   </details>

21. **The basic functional units of a computer are:** *[nipu bhai mcq 267]*  
   (a) Input, Output, CPU, Memory  
   (b) ALU, CU, Registers only  
   (c) Hardware and Software  
   (d) None of these

   answer: a — Input, Output, CPU, Memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Input, Output, CPU, Memory.** Every computer is built from four basic functional units: an input unit, a central processing unit, a memory unit and an output unit.

   A *functional unit* is a block that does one main job. The *input unit* (keyboard, mouse, scanner) takes data and instructions in and turns them into binary. The *memory unit* (RAM, cache, plus secondary storage) holds the program and data. The *CPU* processes the data: its *ALU* does the arithmetic and logic and its *Control Unit* (CU) directs every other unit. The *output unit* (monitor, printer, speaker) turns the binary results back into a form people can use.

   ![Block diagram of the basic functional units: input devices feed the CPU (control unit and ALU), which exchanges data with the memory unit and sends results to output devices](images/microprocessor-and-computer-architecture-basic-functional-units.webp)
   *Figure: Basic functional units of a computer. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) ALU, CU, Registers only: these are the parts *inside* the CPU, not the units of the whole computer.
   - (c) Hardware and Software: this is a broad split of a computer system, not its functional units.
   - (d) None of these: wrong, because (a) is correct.

   **Remember for the exam:**
   - Some books count five units: Input, Memory, ALU, Control, Output (the CPU split into ALU and CU).
   - The CU is the "nerve centre"; the CPU is the "brain".
   - Primary memory (RAM/ROM) is directly reached by the CPU; secondary storage (HDD/SSD) is not.

   </blockquote>
   </details>

22. **The part of CPU which performs arithmetic and logical operations is:** *[nipu bhai mcq 267]*  
   (a) Control Unit  
   (b) ALU  
   (c) Memory Unit  
   (d) Register

   answer: b — ALU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ALU.** The Arithmetic Logic Unit (ALU) is the part of the CPU that performs arithmetic and logical operations.

   The ALU is a digital circuit inside the CPU. *Arithmetic operations* include addition, subtraction, increment and decrement (and, in many CPUs, multiplication and division). *Logical operations* include AND, OR, NOT, XOR, shifts and comparisons such as "is A greater than B?". The ALU takes its operands from registers, produces a result (often in the accumulator), and sets *status flags* such as zero, carry and sign so that the control unit can decide what to do next.

   **Why the other options are wrong:**
   - (a) Control Unit: directs and times the work of the other parts; it does not do the calculation itself.
   - (c) Memory Unit: stores data and instructions; it does not compute.
   - (d) Register: a tiny storage cell that holds operands and results; it does not perform the operation.

   **Remember for the exam:**
   - CPU = ALU + CU + registers.
   - The ALU's two inputs are *operands*; the code that selects the operation is the *opcode*.
   - Floating-point (real-number) arithmetic is usually done by a separate *FPU* (floating-point unit), once called the math coprocessor (e.g. Intel 8087).

   </blockquote>
   </details>

23. **Which register holds the address of the next instruction to be executed?** *[nipu bhai mcq 267]*  
   (a) MAR  
   (b) MDR  
   (c) PC  
   (d) IR

   answer: c — PC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) PC.** The Program Counter (PC) holds the address of the next instruction to be executed.

   While the CPU is working on one instruction, it already needs to know where the next one is. The PC keeps that address. At the start of each fetch, the PC's value is copied to the MAR and the instruction at that address is read. Then the PC is increased (by 1, or by the instruction length in bytes) so it points to the following instruction. A jump, branch, call or return instruction changes the PC to a new address, which is how programs make decisions and loops.

   **Why the other options are wrong:**
   - (a) MAR: holds the address of whatever memory location is being accessed now (instruction or data), not "the next instruction" as such.
   - (b) MDR: holds the data being moved to or from memory.
   - (d) IR: holds the instruction currently being decoded and executed.

   **Remember for the exam:**

   | Register | Full name | What it holds |
   |---|---|---|
   | PC | Program Counter | Address of the **next** instruction |
   | IR | Instruction Register | The instruction **being executed now** |
   | MAR | Memory Address Register | The **address** of the memory location to read/write |
   | MDR / MBR | Memory Data (Buffer) Register | The **data** going to or coming from memory |
   | AC | Accumulator | The **result** of ALU (arithmetic/logic) operations |

   - In x86 the PC is called the *Instruction Pointer* (IP / EIP / RIP).

   </blockquote>
   </details>

24. **Which register holds the instruction currently being executed?** *[nipu bhai mcq 268]*  
   (a) PC  
   (b) IR  
   (c) MAR  
   (d) MDR

   answer: b — IR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) IR.** The Instruction Register (IR) holds the instruction that the CPU is currently decoding and executing.

   After the fetch step, the instruction read from memory sits in the MDR and is then copied into the IR. The IR keeps it steady while the *control unit* decodes it. Decoding means splitting the instruction into its *opcode* (which operation to do, such as ADD) and its *operand* part (the data or the address of the data). The control unit then produces the control signals that carry out the operation.

   **Why the other options are wrong:**
   - (a) PC: holds the address of the *next* instruction, not the current instruction itself.
   - (c) MAR: holds a memory address for reading or writing.
   - (d) MDR: holds data moving between the CPU and memory; the instruction only passes through it on the way to the IR.

   **Remember for the exam:**
   - PC = address of next instruction; IR = current instruction itself.
   - Fetch path: `PC → MAR → Memory → MDR → IR`.
   - The IR's output goes to the *instruction decoder* in the control unit.

   </blockquote>
   </details>

25. **The primary function of MAR (Memory Address Register) is:** *[nipu bhai mcq 268]*  
   (a) Store data temporarily  
   (b) Store memory address  
   (c) Store instructions  
   (d) Store results

   answer: b — Store memory address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Store memory address.** The MAR (Memory Address Register) holds the address of the memory location that the CPU wants to read from or write to.

   Memory is a long row of numbered cells. To use a cell, the CPU must first put its number (address) in the MAR. The MAR is connected to the *address bus*, so memory receives that address and selects the right cell. Then the data travels through the MDR. The address may be that of an instruction (during fetch) or of data (during execute).

   **Why the other options are wrong:**
   - (a) Store data temporarily: that describes the MDR (memory data register) or general-purpose registers.
   - (c) Store instructions: the instruction being executed is kept in the IR.
   - (d) Store results: ALU results are kept in the accumulator or another register.

   **Remember for the exam:**
   - MAR → address bus (one-way, CPU to memory); MDR → data bus (two-way).
   - Size of MAR decides addressable memory: $n$ bits → $2^n$ locations. Example: 16-bit MAR → 65,536 (64 K) locations.
   - Size of MDR equals the *word size* (bits read/written at a time).

   </blockquote>
   </details>

26. **A register that stores the result of arithmetic and logic operations is:** *[nipu bhai mcq 268]*  
   (a) Accumulator  
   (b) PC  
   (c) IR  
   (d) MAR

   answer: a — Accumulator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Accumulator.** The accumulator is the CPU register that receives the results of arithmetic and logic operations done by the ALU.

   The ALU needs a place to put its answer. In accumulator-based processors (such as the Intel 8085, or Mano's basic computer), most arithmetic and logic instructions use the accumulator both as one input and as the place for the output. For example, the 8085 instruction `ADD B` means `A ← A + B`, where A is the accumulator. Because the result keeps "piling up" in this register over many instructions, it is called the accumulator.

   **Why the other options are wrong:**
   - (b) PC: holds the address of the next instruction.
   - (c) IR: holds the current instruction.
   - (d) MAR: holds the address of a memory location.

   **Remember for the exam:**
   - 8085 accumulator = A (8-bit); 8086 accumulator = AX (16-bit), AL/AH as halves.
   - After every ALU operation the *flag register* is updated (zero, sign, carry, parity, auxiliary carry in 8085).
   - Accumulator-based CPUs use *one-address instructions*, e.g. `LOAD X`, `ADD Y`, `STORE Z`.

   </blockquote>
   </details>

27. **An instruction cycle refers to** *[nipu bhai mcq 268]*  
   (a) fetching an instruction.  
   (b) executing an instruction.  
   (c) fetching, decoding and executing an instruction.  
   (d) reading and executing an instruction.

   answer: c — fetching, decoding and executing an instruction.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) fetching, decoding and executing an instruction.** One instruction cycle covers everything the CPU does for one instruction: fetch it from memory, decode it, and execute it.

   The CPU runs any program by repeating this cycle. *Fetch*: the instruction at the address in the PC is brought from memory into the IR, and the PC is moved on. *Decode*: the control unit works out which operation the instruction asks for and where its operands are. *Execute*: the ALU, registers or memory carry out the operation. Then the next instruction cycle begins.

   **Why the other options are wrong:**
   - (a) Fetching an instruction: only the first phase (the *fetch cycle*).
   - (b) Executing an instruction: only the last phase (the *execute cycle*).
   - (d) Reading and executing an instruction: leaves out decoding, which is needed before the CPU knows what to execute.

   **Remember for the exam:**
   - Instruction cycle = fetch cycle + decode + execute cycle (plus optional indirect and interrupt cycles).
   - Time for one instruction = number of clock cycles × clock period.
   - *CPI* = average clock cycles per instruction; CPU time = Instruction count × CPI × clock period.

   </blockquote>
   </details>

28. **In computer organization, MIPS stands for:** *[nipu bhai mcq 269]*  
   (a) Million Instructions Per Second  
   (b) Memory Instructions Per Second  
   (c) Micro Instructions Per Second  
   (d) Machine Instructions Per Second

   answer: a — Million Instructions Per Second  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Million Instructions Per Second.** MIPS is a rough measure of processor speed: how many millions of instructions it can execute in one second.

   To get MIPS, divide the number of instructions run by the time taken, and then by one million. A handy formula is:

   $$\text{MIPS} = \frac{\text{Clock rate}}{\text{CPI} \times 10^6}$$

   where *CPI* (cycles per instruction) is the average number of clock cycles one instruction needs. Example: a 2 GHz CPU with CPI = 2 gives $2 \times 10^9 / (2 \times 10^6)$ = 1000 MIPS. MIPS is easy to compute but can mislead, because one complex (CISC) instruction may do more work than several simple (RISC) instructions.

   **Why the other options are wrong:**
   - (b) Memory Instructions Per Second: not a standard term.
   - (c) Micro Instructions Per Second: micro-instructions are internal control steps; MIPS does not count them.
   - (d) Machine Instructions Per Second: not the expansion; the "M" stands for "million".

   **Remember for the exam:**
   - MIPS = Instruction count / (Execution time × $10^6$).
   - *FLOPS* = Floating-point Operations Per Second (used for supercomputers; MFLOPS, GFLOPS, TFLOPS).
   - MIPS is also the name of a RISC processor family ("Microprocessor without Interlocked Pipeline Stages") - a different meaning.

   </blockquote>
   </details>

29. **The CPU register which stores memory data being transferred is:** *[nipu bhai mcq 269]*  
   (a) MAR  
   (b) MDR  
   (c) PC  
   (d) IR

   answer: b — MDR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) MDR.** The Memory Data Register (MDR) holds the data word that is being read from memory or written to memory.

   When the CPU reads memory, the address goes out through the MAR and the word that comes back is caught in the MDR. When the CPU writes, it first places the word in the MDR, and memory copies it into the location given by the MAR. In this way the MDR acts as a *buffer* (a temporary holding place) between the fast CPU and the slower memory, which is why it is also called the *Memory Buffer Register* (MBR).

   **Why the other options are wrong:**
   - (a) MAR: holds the memory address, not the data being moved.
   - (c) PC: holds the address of the next instruction.
   - (d) IR: holds the instruction currently being executed.

   **Remember for the exam:**
   - MDR = MBR; it sits on the **data bus** and works in both directions (read and write).
   - MAR sits on the **address bus** and works in one direction (CPU to memory).
   - Memory read: `MAR ← address`, `MDR ← M[MAR]`. Memory write: `MDR ← data`, `M[MAR] ← MDR`.

   </blockquote>
   </details>

30. **The stack in computer organization works on:** *[nipu bhai mcq 270]*  
   (a) FIFO  
   (b) LIFO  
   (c) Random  
   (d) Parallel access

   answer: b — LIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) LIFO.** A stack works on the Last-In, First-Out principle: the item pushed last is the first one popped out.

   In computer organization, the *stack* is a region of memory (or a set of registers) used to save return addresses, register values and local data, for example during subroutine calls and interrupts. A special register called the *Stack Pointer* (SP) always points to the top of the stack. *PUSH* puts a value on top; *POP* removes the value from the top. Since you can only reach the top, the last value saved is the first one taken back, which is exactly what nested function calls need.

   ![Stack diagram: item C is pushed on top of B and A, and on pop the top item C is removed first, showing last-in first-out order](images/data-structure-stack-push-pop-lifo.webp)
   *Figure: PUSH and POP on a stack (last in, first out). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) FIFO: First-In, First-Out is how a *queue* works, not a stack.
   - (c) Random: random access is how RAM and arrays work; a stack only allows access at the top.
   - (d) Parallel access: a stack is accessed one item at a time at its top.

   **Remember for the exam:**
   - Stack = LIFO; Queue = FIFO.
   - In the 8085/8086 the stack grows **downward** (towards lower addresses): PUSH decrements SP, POP increments SP.
   - CALL pushes the return address; RET pops it back into the PC.
   - *Zero-address instructions* (e.g. `ADD` with no operands) are used in stack-organized computers.

   </blockquote>
   </details>

31. **Which memory is located inside the CPU?** *[nipu bhai mcq 270]*  
   (a) RAM  
   (b) Registers  
   (c) ROM  
   (d) Cache only

   answer: b — Registers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Registers.** Registers are tiny storage cells built inside the CPU itself, so they are the fastest memory in a computer.

   A *register* holds a small piece of data (one word, such as 8, 16, 32 or 64 bits) that the CPU is working on right now. Because registers sit inside the processor, the ALU can read and write them in a single clock cycle, without using the system bus. Examples are the Accumulator, Program Counter (PC), Instruction Register (IR), MAR, MDR and the general-purpose registers.

   **Why the other options are wrong:**
   - **(a) RAM** is main memory. It sits outside the CPU on the motherboard.
   - **(c) ROM** is non-volatile memory on the motherboard (it stores firmware such as the BIOS). It is not inside the CPU.
   - **(d) Cache only** is wrong because of the word "only". Modern CPUs do keep L1/L2 (often L3) cache on the chip, but registers are the memory that is always inside the CPU, and they are even closer to the ALU than cache.

   **Remember for the exam:**

   | Level | Where | Speed | Size |
   |---|---|---|---|
   | Registers | inside CPU | fastest | bytes |
   | Cache (L1/L2/L3) | on CPU chip / near it | very fast | KB to MB |
   | Main memory (RAM) | motherboard | medium | GB |
   | Secondary storage (HDD/SSD) | outside | slowest | hundreds of GB to TB |

   - Going down the memory hierarchy: speed and cost per bit fall, size rises.
   - Registers and cache are built from SRAM-style circuits; main memory uses DRAM.

   </blockquote>
   </details>

32. **The instruction cycle consists of:** *[nipu bhai mcq 270]*  
   (a) Fetch and Execute  
   (b) Fetch, Decode, Execute  
   (c) Fetch, Execute, Store  
   (d) Decode and Execute

   answer: b — Fetch, Decode, Execute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Fetch, Decode, Execute.** The CPU runs every instruction in a repeating loop of three basic phases: fetch it, decode it, then execute it.

   The *instruction cycle* (also called the fetch-decode-execute cycle) is the set of steps a CPU follows for one machine instruction:
   - **Fetch:** the address in the Program Counter (PC) is copied to the Memory Address Register (MAR). Memory sends the instruction into the Memory Data Register (MDR), and from there it goes to the Instruction Register (IR). The PC is then increased so it points to the next instruction.
   - **Decode:** the Control Unit reads the opcode in the IR and works out what operation to do and which operands it needs.
   - **Execute:** the ALU, registers or memory carry out the operation. Storing a result is part of this phase.

   Then the cycle repeats for the next instruction.

   ![Instruction cycle showing Fetch (PC to MAR, memory read, MDR to IR, PC+1), Decode (IR to control unit, identify opcode and operand) and Execute (ALU, register or memory operations), repeating for the next instruction](images/microprocessor-and-computer-architecture-instruction-cycle-fetch-decode-execute.webp)
   *Figure: The fetch-decode-execute cycle. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Fetch and Execute** misses the decode step. (Some old books call fetch + execute the two-stage "machine cycle", but the standard answer is three phases.)
   - **(c) Fetch, Execute, Store** drops decode; storing is not a separate main phase.
   - **(d) Decode and Execute** misses fetch: the CPU cannot decode an instruction it has not read.

   **Remember for the exam:**
   - Fetch uses PC, MAR, MDR and IR; decode uses the Control Unit.
   - If an operand address is indirect, an extra *indirect cycle* is added; if an interrupt is pending, an *interrupt cycle* runs after execute.
   - The time for one full instruction is the *instruction cycle*; one step of it may take several *machine cycles*, and each machine cycle takes several *clock cycles (T-states)*.

   </blockquote>
   </details>

33. **The average CPI (cycles per instruction) depends on:** *[nipu bhai mcq 270]*  
   (a) Instruction mix  
   (b) Number of cycles  
   (c) Clock frequency  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** Average CPI is found from how many cycles each kind of instruction takes and how often each kind appears (the instruction mix); in real machines the clock rate also changes it through memory stall cycles.

   *CPI (cycles per instruction)* is the average number of clock cycles the CPU spends on one instruction. If a program has several instruction classes, the average CPI is a weighted average:

   $$\text{CPI}_{avg} = \sum_i (\text{CPI}_i \times \text{fraction of instructions of class } i)$$

   So it depends on the **instruction mix** (how many loads, ALU ops, branches...) and on the **number of cycles** each class needs. Clock frequency is not in the simple formula, but a faster clock makes a fixed memory delay (in nanoseconds) cost more clock cycles, so stall cycles and the real CPI go up. That is why the book's answer is "All of these". Strictly, in the ideal model, CPI does not depend on clock frequency.

   **Why the single options are incomplete:**
   - **(a) Instruction mix** alone ignores the cycles each instruction class takes.
   - **(b) Number of cycles** alone ignores how often each class appears.
   - **(c) Clock frequency** alone is the weakest factor; it only matters through stalls.

   **Remember for the exam:**
   - CPU time = Instruction count × CPI × Clock cycle time = (IC × CPI) / Clock rate.
   - Instruction count depends on the program, compiler and ISA; CPI depends on the ISA and the hardware design (microarchitecture); clock rate depends on hardware technology.
   - MIPS = Clock rate / (CPI × 10^6).
   - Ideal pipelined CPI = 1; RISC aims for CPI close to 1, CISC instructions often need several cycles.
   - Example: 50% ALU (1 cycle), 30% load (2 cycles), 20% branch (3 cycles) gives CPI = 0.5 + 0.6 + 0.6 = 1.7.

   </blockquote>
   </details>

34. **The instructions which can be run only supervisor mode are?** *[nipu bhai mcq 273]*  
   (a) Non-privileged instructions  
   (b) System instructions  
   (c) Privileged instructions  
   (d) Exception instructions

   answer: c — Privileged instructions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Privileged instructions.** Instructions that can harm the whole system if misused are marked *privileged*, and the CPU allows them only in supervisor (kernel) mode.

   Modern CPUs have at least two modes of operation, controlled by a *mode bit*:
   - **User mode** (mode bit = 1): ordinary application programs run here with limited rights.
   - **Supervisor / kernel mode** (mode bit = 0): the operating system runs here with full control of the hardware.

   A *privileged instruction* is one that controls shared resources: I/O devices, timers, interrupts, memory protection, or the mode itself. If a user program could run them, it could crash the system or read other users' data. So the hardware checks the mode, and if a privileged instruction is attempted in user mode, it raises a trap (exception) to the operating system instead of running it.

   **Why the other options are wrong:**
   - **(a) Non-privileged instructions** are the normal ones (add, load, compare) that run in user mode too.
   - **(b) System instructions** is a vague name, not the standard term for this group.
   - **(d) Exception instructions** is not a recognised class; exceptions are events, not an instruction type.

   **Remember for the exam:**

   | Privileged (kernel mode only) | Non-privileged (user mode allowed) |
   |---|---|
   | I/O instructions | reading the system time |
   | Turning interrupts off/on | arithmetic and logic |
   | Setting the timer | generating a trap / system call |
   | Changing the mode bit, memory-management registers | normal loads and stores |
   | Context switching, clearing memory | |

   - A user program asks for a privileged service through a **system call**, which switches the CPU to kernel mode in a controlled way.

   </blockquote>
   </details>

35. **A privilege exception is raised ______** *[nipu bhai mcq 274]*  
   (a) When a process tries to change the mode of the system  
   (b) When a process tries to change the priority level of the other processes  
   (c) When a process tries to access the memory allocated to other users  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Each listed action needs supervisor rights, so a user process that tries any of them causes a privilege exception.

   A *privilege exception* (privilege violation) is a trap that the CPU raises when a program running in user mode tries to do something that only the operating system (kernel mode) may do. Control then jumps to an OS handler, which normally stops the faulty program or reports an error. This is how the hardware protects the OS and other users.

   **Why each option is a privilege exception:**
   - **(a) Changing the mode of the system:** switching from user to kernel mode by hand would give the program full control, so only the OS (through a trap or system call) may do it.
   - **(b) Changing the priority of other processes:** scheduling decisions belong to the OS; a user process may not raise or lower someone else's priority.
   - **(c) Accessing memory allocated to other users:** memory protection hardware (base/limit registers, page tables) blocks access outside the process's own space and raises an exception.

   Since (a), (b) and (c) are all correct, **(d)** is the answer.

   **Remember for the exam:**
   - An *exception* is caused by the running instruction itself (divide by zero, page fault, privilege violation); an *interrupt* comes from an outside device.
   - On a privilege exception the program is halted, the CPU switches to supervisor mode, and the OS handles it.
   - Trap = software-generated interrupt (system calls use traps).
   - Mode bit: 0 = kernel mode, 1 = user mode (common textbook convention).

   </blockquote>
   </details>

36. **How many Single Precision 32 bit Floating point registers are available in the MIPS32 ISA** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 16  
   (c) 64  
   (d) 8

   answer: a — 32  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 32.** The MIPS32 floating-point unit (Coprocessor 1) has 32 floating-point registers, named `$f0` to `$f31`, and each one can hold a 32-bit single-precision number.

   *MIPS32* is a classic RISC instruction set. Its integer part has 32 general-purpose registers (`$0`-`$31`). Floating-point work is done by a separate unit called *Coprocessor 1 (CP1)*, which has its own register file of 32 registers, `$f0`-`$f31`.
   - A **single-precision** float is 32 bits, so it fits in one register. That gives 32 single-precision registers.
   - A **double-precision** float is 64 bits. In the classic 32-bit FPU mode, a double uses an even-odd register pair (`$f0`/`$f1`, `$f2`/`$f3`...), so there are 16 usable double registers. In the newer 64-bit FPU mode (FR = 1), each register is 64 bits wide.

   **Why the other options are wrong:**
   - **(b) 16** is the number of double-precision register *pairs* in the classic mode, not the single-precision count.
   - **(c) 64** would be the count only if each 64-bit register were split in two; MIPS32 does not do that.
   - **(d) 8** is the size of the old x87 floating-point register stack on Intel CPUs, not MIPS.

   **Remember for the exam:**
   - MIPS: 32 integer registers + 32 FP registers; `$0` always reads zero.
   - Single precision (IEEE 754) = 32 bits (1 sign, 8 exponent, 23 fraction); double = 64 bits (1, 11, 52).
   - MIPS instructions are all 32 bits long, in three formats: R, I and J.

   </blockquote>
   </details>

37. **The Program Counter (PC) holds:** *[nipu bhai mcq clouditorg exam]*  
   (a) The stack size  
   (b) The current instruction's opcode  
   (c) The address of the next instruction to be executed  
   (d) The result of the last operation

   answer: c — The address of the next instruction to be executed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The address of the next instruction to be executed.** The Program Counter (PC) is the CPU register that always points to where the next instruction is in memory.

   During the fetch step, the CPU copies the PC into the Memory Address Register (MAR) and reads the instruction from that address. Right after the fetch, the PC is increased by the size of the instruction, so it now holds the address of the following instruction. A jump, branch, call or interrupt simply loads a new value into the PC; this is how the CPU changes the order of execution. In Intel x86 the PC is called the *Instruction Pointer (IP / EIP / RIP)*.

   **Why the other options are wrong:**
   - **(a) The stack size** is not stored in any single register; the *Stack Pointer (SP)* holds the address of the top of the stack.
   - **(b) The current instruction's opcode** is held in the *Instruction Register (IR)*.
   - **(d) The result of the last operation** usually goes to the *Accumulator* or a general-purpose register; the *flag register* records facts about it (zero, carry, sign).

   **Remember for the exam:**

   | Register | Holds |
   |---|---|
   | PC / IP | address of next instruction |
   | IR | instruction being decoded/executed now |
   | MAR | address of the memory location to read/write |
   | MDR / MBR | data just read from or about to be written to memory |
   | SP | address of top of stack |
   | Accumulator (A) | operand and result of ALU operations |
   | Flag / status register | Zero, Carry, Sign, Parity, Overflow bits |

   - In the 8085, PC and SP are 16-bit registers.

   </blockquote>
   </details>

38. **Which register holds the memory address of the next instruction to be fetched and executed?** *[nipu bhai mcq clouditorg exam]*  
   (a) Accumulator  
   (b) Stack pointer  
   (c) Program counter  
   (d) Instruction register

   answer: c — Program counter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Program counter.** The Program Counter (PC) holds the memory address of the next instruction that the CPU will fetch and execute.

   The CPU works through a program one instruction at a time. To know where to read next, it keeps that address in the PC. In the fetch step the PC value goes to the MAR, the instruction is read, and the PC is incremented to point to the next one. When a branch or jump is taken, the target address is written into the PC instead, so the program "jumps".

   **Why the other options are wrong:**
   - **(a) Accumulator** is a data register; it holds an operand and the result of arithmetic/logic operations, not an address of an instruction.
   - **(b) Stack pointer** holds the address of the top of the stack, used for `PUSH`, `POP`, `CALL` and `RET`.
   - **(d) Instruction register** holds the instruction that has already been fetched and is being decoded or executed, not the address of the next one.

   **Remember for the exam:**
   - PC = *where* the next instruction is; IR = *what* the current instruction is.
   - On a `CALL`, the current PC (return address) is pushed onto the stack; `RET` pops it back into the PC.
   - On an interrupt, the PC is saved so the CPU can return to the interrupted program.
   - 8085: PC and SP are 16-bit (they hold 16-bit addresses for 64 KB of memory); 8086 uses CS:IP.

   </blockquote>
   </details>

39. **Zero, Carry and Sign bits, which are set or reset after an ALU operation, are known as:** *[nipu bhai mcq clouditorg exam]*  
   (a) Flags  
   (b) Opcodes  
   (c) Mnemonics  
   (d) Address lines

   answer: a — Flags  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Flags.** Zero, Carry and Sign are *flag bits*: single bits that the ALU sets (1) or resets (0) after an operation to describe the result.

   A *flag* is a one-bit status signal. All the flags together are kept in the *flag register* (also called the status register or PSW, Program Status Word). After an ALU operation the hardware updates them automatically. Later, conditional jump instructions (such as `JZ`, `JC`, `JNZ`) test these flags to decide whether to branch. That is how `if` statements and loops work at machine level.

   **Why the other options are wrong:**
   - **(b) Opcodes** are the part of an instruction that tells the CPU which operation to perform (e.g. the code for `ADD`).
   - **(c) Mnemonics** are short human-readable names for instructions in assembly language, like `MOV`, `ADD`, `JMP`.
   - **(d) Address lines** are the wires of the address bus that carry a memory address; they are not status bits.

   **Remember for the exam:**

   | Flag | Set to 1 when |
   |---|---|
   | Zero (Z) | result is zero |
   | Carry (CY) | a carry out of (or borrow into) the MSB happens |
   | Sign (S) | MSB of the result is 1 (negative in signed form) |
   | Parity (P) | result has an even number of 1s |
   | Auxiliary carry (AC) | carry from bit 3 to bit 4 (used in BCD) |
   | Overflow (O) | signed result does not fit (8086, not 8085) |

   - 8085 has 5 flags (S, Z, AC, P, CY) in an 8-bit flag register.
   - 8086 has 9 flags: 6 status (CF, PF, AF, ZF, SF, OF) + 3 control (TF, IF, DF).

   </blockquote>
   </details>

40. **Which unit of the CPU tells the memory, ALU and I/O devices how to respond to a program's instructions?** *[nipu bhai mcq clouditorg exam]*  
   (a) Arithmetic Logic Unit  
   (b) Input unit  
   (c) Control unit  
   (d) Output unit

   answer: c — Control unit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Control unit.** The Control Unit (CU) is the part of the CPU that reads each instruction and sends control signals telling memory, the ALU and the I/O devices what to do and when.

   A CPU has three main parts: the *ALU*, the *registers* and the *Control Unit*. The CU does not do the calculations itself. It decodes the instruction in the Instruction Register and then produces timing and control signals, for example "read memory now", "ALU, add these two values", "send this data to the output port". In this way it acts like the manager or traffic police of the computer, coordinating every other unit.

   **Why the other options are wrong:**
   - **(a) Arithmetic Logic Unit** does the actual arithmetic (add, subtract) and logic (AND, OR, compare) work, but it follows the CU's orders; it does not direct other units.
   - **(b) Input unit** brings data in from devices such as the keyboard; it does not control the CPU.
   - **(d) Output unit** sends results to devices such as the monitor or printer.

   **Remember for the exam:**
   - CPU = ALU + CU + registers.
   - Two ways to design a CU:

   | Hardwired CU | Microprogrammed CU |
   |---|---|
   | control signals made by fixed logic circuits | control signals stored as microinstructions in control memory |
   | faster | slower |
   | hard to change | easy to modify or extend |
   | used in RISC | used in CISC |

   - The CU uses the clock to keep every operation in step.

   </blockquote>
   </details>

41. **Which of the following statements is false about CISC architectures?** *[nipu bhai mcq 261]*  
   (a) CISC machine instructions may include complex addressing modes, which require many clock cycles to carry out.  
   (b) CISC control units are typically micro- programmed, allowing the instruction set to be more flexible.  
   (c) In the CISC instruction set, all arithmetic/logic instructions must be register based.  
   (d) CISC architectures may perform better in network centric applications than RISC.

   answer: c — In the CISC instruction set, all arithmetic/logic instructions must be register based.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c).** "All arithmetic/logic instructions must be register based" is a rule of RISC (load-store) machines, not of CISC, so statement (c) is the false one.

   *CISC (Complex Instruction Set Computer)*, such as Intel x86, has many powerful instructions. One CISC instruction can read an operand straight from memory, do the arithmetic and write the result back, for example `ADD [mem], AX`. So CISC arithmetic does **not** have to use only registers.

   *RISC (Reduced Instruction Set Computer)*, such as ARM or MIPS, uses a *load-store architecture*: only `LOAD` and `STORE` touch memory, and every arithmetic/logic instruction works on registers only.

   **Why the other statements are true:**
   - **(a)** CISC has many complex addressing modes (indirect, indexed, based-indexed...), and working out such addresses takes several clock cycles. True.
   - **(b)** CISC control units are usually *microprogrammed*: each machine instruction is carried out by a small routine of microinstructions stored in control memory, which makes it easy to add or change instructions. True.
   - **(d)** is worded with "may"; some textbooks note that CISC can do well where code density and memory-to-memory operations matter, such as some network-centric workloads. It is a soft claim, not a rule, so it is not the clearly false statement.

   **Remember for the exam:**

   | Feature | RISC | CISC |
   |---|---|---|
   | Instructions | few, simple, fixed length | many, complex, variable length |
   | Memory access | only load/store | many instructions access memory |
   | Addressing modes | few | many |
   | Cycles per instruction | about 1 | several |
   | Control unit | hardwired | microprogrammed |
   | Registers | many | fewer |
   | Examples | ARM, MIPS, SPARC, RISC-V | x86, VAX, Motorola 68000 |

   </blockquote>
   </details>

42. **Which was the first commercial microprocessor?** *[nipu bhai mcq 274]*  
   (a) Intel 8086  
   (b) Intel 4004  
   (c) Intel 8088  
   (d) Motorola 68000

   answer: b — Intel 4004  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Intel 4004.** The Intel 4004, released in 1971, was the first commercially available single-chip microprocessor.

   A *microprocessor* is a whole CPU (ALU, control unit and registers) built on one integrated circuit chip. The 4004 was designed by Intel (Federico Faggin, Ted Hoff and Stanley Mazor) for a Japanese calculator company, Busicom. It was a **4-bit** processor with about 2,300 transistors and a clock of about 740 kHz. It started the first generation of microprocessors.

   **Why the other options are wrong:**
   - **(a) Intel 8086** came in 1978. It was the first 16-bit x86 processor, not the first microprocessor.
   - **(c) Intel 8088** (1979) is an 8086 with an 8-bit external data bus; it was used in the original IBM PC.
   - **(d) Motorola 68000** (1979) was a 16/32-bit processor used in early Apple Macintosh computers.

   **Remember for the exam:**

   | Processor | Year | Data width |
   |---|---|---|
   | Intel 4004 | 1971 | 4-bit (first microprocessor) |
   | Intel 8008 | 1972 | 8-bit (first 8-bit) |
   | Intel 8080 | 1974 | 8-bit |
   | Intel 8085 | 1976 | 8-bit (single +5 V supply) |
   | Intel 8086 | 1978 | 16-bit |
   | Intel 80286 | 1982 | 16-bit (protected mode) |
   | Intel 80386 | 1985 | 32-bit (first 32-bit x86) |
   | Intel 80486 | 1989 | 32-bit, on-chip FPU and cache |
   | Pentium | 1993 | 32-bit, superscalar |

   </blockquote>
   </details>

43. **Which of the following microprocessors is a 32-bit processor?** *[nipu bhai mcq 278]*  
   (a) 8085  
   (b) 8086  
   (c) 80286  
   (d) 80386

   answer: d — 80386  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 80386.** The Intel 80386 (1985) was Intel's first 32-bit x86 microprocessor: its registers, data bus and address bus are all 32 bits wide.

   The *bit size* of a processor normally means the width of its ALU, general-purpose registers and data bus, that is, how many bits it can process in one go. The 80386 introduced 32-bit registers such as `EAX`, `EBX`, `ECX`, `EDX` (E = "extended") and a 32-bit address bus, which can address 2^32 bytes = 4 GB of memory. It also added paging and *virtual 8086 mode*.

   **Why the other options are wrong:**
   - **(a) 8085** is an 8-bit processor (8-bit data bus, 16-bit address bus, 64 KB memory).
   - **(b) 8086** is a 16-bit processor (16-bit data bus, 20-bit address bus, 1 MB memory).
   - **(c) 80286** is also 16-bit (16-bit data bus, 24-bit address bus, 16 MB memory); it introduced protected mode.

   **Remember for the exam:**

   | Processor | Data bus | Address bus | Max memory |
   |---|---|---|---|
   | 8085 | 8-bit | 16-bit | 64 KB |
   | 8086 | 16-bit | 20-bit | 1 MB |
   | 8088 | 8-bit external | 20-bit | 1 MB |
   | 80286 | 16-bit | 24-bit | 16 MB |
   | 80386 | 32-bit | 32-bit | 4 GB |
   | 80486 | 32-bit | 32-bit | 4 GB (adds on-chip FPU + L1 cache) |

   - Memory size = 2^(number of address lines).

   </blockquote>
   </details>

44. **Which of the following is a type of microprocessor?** *[nipu bhai mcq 279]*  
   (a) CISC  
   (b) RISC  
   (c) EPIC  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** CISC, RISC and EPIC are all recognised types of microprocessor, classified by the style of their instruction set.

   Microprocessors are often grouped by how their instruction set is designed:
   - **CISC (Complex Instruction Set Computer):** many complex instructions; one instruction can do several low-level steps, such as load + add + store. Example: Intel x86 (80386, Pentium), AMD.
   - **RISC (Reduced Instruction Set Computer):** a small set of simple, fixed-length instructions that usually finish in one clock cycle; uses many registers. Examples: ARM, MIPS, SPARC, IBM PowerPC, RISC-V.
   - **EPIC (Explicitly Parallel Instruction Computing):** the *compiler* decides which instructions can run in parallel and packs them into bundles, so the hardware does not have to find the parallelism itself. Example: Intel/HP Itanium (IA-64).

   Since all three are microprocessor types, **(d)** is correct; each single option is only part of the answer.

   **Remember for the exam:**
   - Other groupings also asked: **by purpose** - general-purpose processors, special-purpose processors such as *DSP* (Digital Signal Processor), *ASIC* and microcontrollers; **ASIP** = Application-Specific Instruction-set Processor.
   - *VLIW* (Very Long Instruction Word) is the idea EPIC is built on: one long instruction word holds several operations that run together.
   - *Superscalar* = the hardware itself issues more than one instruction per clock cycle (e.g. Pentium).

   </blockquote>
   </details>

45. **Which type of architecture is used in most modern computers?** *[nipu bhai mcq 268]*  
   (a) Harvard  
   (b) Von Neumann  
   (c) RISC  
   (d) CISC

   answer: b — Von Neumann  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Von Neumann.** Most general-purpose computers follow the Von Neumann (stored-program) design, where instructions and data live in the same main memory and travel over the same bus.

   The *Von Neumann architecture*, described by John von Neumann in 1945, has a CPU (ALU + control unit + registers), one main memory that stores both the program and its data, I/O devices and a shared bus system. Because one memory holds both, the CPU cannot fetch an instruction and read data at the same moment; this limit is called the *Von Neumann bottleneck*. PCs, laptops and servers are built on this model.

   ![Von Neumann architecture: a CPU with registers, ALU and control unit connected to one main memory that holds both instructions and data, plus an input/output system](images/microprocessor-and-computer-architecture-von-neumann-architecture.png)
   *Figure: Von Neumann architecture with a single memory for instructions and data. Source: GeeksforGeeks.*

   A detail: inside the chip, modern CPUs split the L1 cache into an instruction cache and a data cache (a *modified Harvard* design), but to the programmer the machine still looks like a Von Neumann computer with one memory.

   **Why the other options are wrong:**
   - **(a) Harvard** uses separate memories for instructions and data; it is mainly used in microcontrollers and DSPs.
   - **(c) RISC** and **(d) CISC** are instruction-set styles, not memory organisations. Both RISC and CISC computers are usually Von Neumann machines.

   **Remember for the exam:**
   - Types of computer architecture often listed: Von Neumann, Harvard, Instruction Set Architecture (ISA), Microarchitecture, System Design.
   - Stored-program concept = Von Neumann concept.
   - Von Neumann bottleneck is reduced by cache memory, pipelining and split instruction/data caches.

   </blockquote>
   </details>

46. **Which of the following is the subcategories of computer architecture?** *[nipu bhai mcq 268]*  
   (a) Microarchitecture  
   (b) Instruction set architecture  
   (c) Systems design  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Computer architecture is commonly divided into three subcategories: Instruction Set Architecture, Microarchitecture and Systems Design.

   *Computer architecture* is the set of rules and methods that describe how a computer system is organised and how its parts work together. It is studied at three levels:
   - **Instruction Set Architecture (ISA):** the part the programmer and compiler see: the instructions, data types, registers, addressing modes and memory model. It is the interface between software and hardware. Examples: x86, ARM, MIPS.
   - **Microarchitecture (computer organization):** how a particular processor *implements* an ISA: pipelines, caches, ALUs, branch predictors. Intel and AMD build different microarchitectures for the same x86 ISA.
   - **Systems design:** all the other hardware in the system: buses, memory controllers, DMA, multiprocessing, virtualization, I/O.

   Because all three options are subcategories, **(d)** is correct.

   **Remember for the exam:**
   - *Architecture* = what the system does (attributes visible to the programmer, like the instruction set); *organization* = how it is done (control signals, interfaces, memory technology).
   - Two machines can share one architecture but have different organizations (e.g. Intel Core and AMD Ryzen both run x86).
   - Some lists also name Von Neumann and Harvard as *types* of computer architecture.

   </blockquote>
   </details>

47. **In CISC architecture most of the complex instructions are stored in ______** *[nipu bhai mcq 268]*  
   (a) CMOS  
   (b) Register  
   (c) Transistors  
   (d) Diodes

   answer: c — Transistors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Transistors.** In the standard RISC vs CISC comparison, CISC chips spend their transistors on storing and decoding complex instructions, while RISC chips spend them on registers.

   *CISC (Complex Instruction Set Computer)* supports a large number of complex instructions. To do this, the processor needs a lot of extra hardware: a microprogrammed control unit with its control memory (microcode ROM) and complex decoders. All of this is built from transistors on the chip. So the common textbook statement is: "in CISC, transistors are used for storing complex instructions", whereas "in RISC, more transistors are used for memory registers". This is the answer keyed by the standard MCQ banks (e.g. Sanfoundry).

   **Why the other options are wrong:**
   - **(a) CMOS** is a chip-making *technology* (Complementary Metal-Oxide-Semiconductor) and also the name of the small battery-backed BIOS settings memory in a PC. Complex instructions are not stored in the CMOS settings memory.
   - **(b) Register** holds data and addresses during execution, not the definitions of instructions.
   - **(d) Diodes** are not used to store instructions in a processor.

   **Remember for the exam:**

   | Point | CISC | RISC |
   |---|---|---|
   | Transistors mainly used for | storing complex instructions (microcode, decoders) | more registers |
   | Control unit | microprogrammed | hardwired |
   | Instruction length | variable | fixed |
   | Code size | small | large |
   | Pipelining | hard | easy |
   | Goal | fewer instructions per program | fewer cycles per instruction |

   - Both CISC and RISC were designed to reduce the *semantic gap* between high-level languages and machine code.

   </blockquote>
   </details>

48. **Flynn's classification with a single instruction and single data stream is:** *[nipu bhai mcq 269]*  
   (a) SISD  
   (b) SIMD  
   (c) MISD  
   (d) MIMD

   answer: a — SISD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) SISD.** SISD stands for Single Instruction stream, Single Data stream: one processor runs one instruction at a time on one piece of data.

   *Flynn's classification (taxonomy)*, proposed by Michael Flynn in 1966, groups computers by two things: how many **instruction streams** and how many **data streams** they handle at the same time. That gives four classes. SISD is the classic sequential computer, such as an old single-core PC or a simple microcontroller. It can still use pipelining, but logically it processes one instruction on one data item.

   ![SISD: one instruction pool and one data pool feeding a single processing unit](images/microprocessor-and-computer-architecture-flynn-sisd.webp)
   *Figure: SISD organisation. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) SIMD** = one instruction on many data items at once (vector processors, GPUs).
   - **(c) MISD** = many instructions on the same data item; rare, used in fault-tolerant systems.
   - **(d) MIMD** = many processors running different instructions on different data (multicore CPUs, clusters).

   **Remember for the exam:**

   | Class | Instruction streams | Data streams | Example |
   |---|---|---|---|
   | SISD | 1 | 1 | uniprocessor / Von Neumann PC |
   | SIMD | 1 | many | vector processor, array processor, GPU |
   | MISD | many | 1 | fault-tolerant flight computers (rare) |
   | MIMD | many | many | multiprocessor, multicore, cluster |

   - MISD is the least used class in practice.

   </blockquote>
   </details>

49. **Which of the following is an example of SIMD?** *[nipu bhai mcq 269]*  
   (a) Multiprocessor  
   (b) Vector processor  
   (c) Multicore CPU  
   (d) Distributed system

   answer: b — Vector processor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Vector processor.** A vector processor applies one instruction to a whole array (vector) of data elements at once, which is exactly Single Instruction, Multiple Data (SIMD).

   In *SIMD*, one control unit sends the same instruction to many processing elements, and each element works on its own piece of data in the same step. For example, one vector instruction can add two arrays of 64 numbers element by element. This is very useful for images, video, graphics and scientific calculations. Vector processors, array processors, GPUs and CPU extensions such as Intel SSE/AVX and ARM NEON are SIMD.

   ![SIMD: one instruction pool sends the same instruction to several processors, each taking different data from the data pool](images/microprocessor-and-computer-architecture-flynn-simd.webp)
   *Figure: SIMD organisation. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Multiprocessor** has several CPUs, each running its own instruction stream on its own data: MIMD.
   - **(c) Multicore CPU** is also MIMD: every core runs its own program.
   - **(d) Distributed system** is a group of separate computers working independently: MIMD (distributed memory).

   **Remember for the exam:**
   - SISD: one instruction, one data (uniprocessor).
   - SIMD: one instruction, many data (vector/array processor, GPU, MMX/SSE/AVX).
   - MISD: many instructions, one data (rare; fault tolerance).
   - MIMD: many instructions, many data (multicore, SMP, clusters).
   - SIMD exploits *data-level parallelism*; MIMD exploits *thread/task-level parallelism*.

   </blockquote>
   </details>

50. **RISC architecture emphasizes:** *[nipu bhai mcq 269]*  
   (a) Complex instructions  
   (b) Simple instructions  
   (c) Fewer registers  
   (d) Low clock rate

   answer: b — Simple instructions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Simple instructions.** RISC (Reduced Instruction Set Computer) is built around a small set of simple instructions that each finish in about one clock cycle.

   The RISC idea is: keep every instruction simple and of the same length, so the hardware can decode it quickly and *pipeline* it easily (start a new instruction every cycle). Only `LOAD` and `STORE` touch memory; all arithmetic is done between registers. A complex job is done by a sequence of simple instructions, so programs are longer, but each instruction is very fast.

   ![RISC vs CISC control: CISC uses a micro-program memory where one instruction becomes n micro-instructions; RISC uses simple instructions decoded directly with no microprogramming](images/microprocessor-and-computer-architecture-risc-vs-cisc.webp)
   *Figure: CISC (microprogrammed) vs RISC (hardwired, simple instructions). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Complex instructions** is the CISC approach.
   - **(c) Fewer registers** is the opposite: RISC uses *many* general-purpose registers to avoid slow memory access.
   - **(d) Low clock rate** is wrong: simple instructions let RISC chips run at high clock rates.

   **Remember for the exam:**
   - RISC features: fixed-length instructions, few addressing modes, load-store architecture, hardwired control unit, many registers, CPI close to 1, heavy use of pipelining, relies on the compiler.
   - Examples: ARM (phones), MIPS, SPARC, PowerPC, RISC-V.
   - CISC examples: Intel x86, VAX, Motorola 68000.

   </blockquote>
   </details>

51. **CISC architecture emphasizes:** *[nipu bhai mcq 269]*  
   (a) Simple instruction set  
   (b) Complex instruction set  
   (c) Reduced memory usage  
   (d) Low-level hardware

   answer: b — Complex instruction set  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Complex instruction set.** CISC stands for Complex Instruction Set Computer: it offers a large set of powerful instructions, many of which do several low-level steps and take several clock cycles.

   The CISC idea is to make each machine instruction do as much work as possible, close to a high-level language statement. For example, one x86 instruction can read a value from memory, add it to a register and store the result back. Benefits: programs need fewer instructions, so the code is smaller and uses less memory. Cost: instructions have variable length, need many addressing modes, and are usually executed by a *microprogrammed* control unit, which makes the hardware complex and harder to pipeline.

   **Why the other options are wrong:**
   - **(a) Simple instruction set** describes RISC.
   - **(c) Reduced memory usage** is a side effect of CISC (smaller code), not what the design emphasises; the main emphasis is the rich, complex instruction set.
   - **(d) Low-level hardware** is meaningless here; CISC actually moves more work into hardware/microcode to bring machine code closer to high-level languages.

   **Remember for the exam:**
   - CISC goal: reduce the number of instructions per program (accepting more cycles per instruction).
   - RISC goal: reduce cycles per instruction (accepting more instructions per program).
   - CISC: variable-length instructions, many addressing modes, memory-to-memory operations, fewer registers, microprogrammed control.
   - Examples: Intel x86 (8086 onwards), VAX, IBM System/360, Motorola 68000.

   </blockquote>
   </details>

52. **Which technique allows multiple processors to execute tasks simultaneously?** *[nipu bhai mcq 269]*  
   (a) Multiprocessing  
   (b) Multithreading  
   (c) Pipelining  
   (d) Virtualization

   answer: a — Multiprocessing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Multiprocessing.** Multiprocessing means using two or more processors (or cores) in one system, so that several tasks really run at the same instant.

   In a *multiprocessing* system each processor can run its own process or thread in parallel with the others. If one processor fails, the others can often continue, so reliability also improves. The processors usually share main memory and are controlled by one operating system. In Flynn's terms, a multiprocessor is an MIMD machine.

   **Why the other options are wrong:**
   - **(b) Multithreading** splits one process into several threads. On a single CPU these threads only take turns (concurrency); they run truly in parallel only if there are several processors or cores.
   - **(c) Pipelining** overlaps the stages (fetch, decode, execute...) of different instructions inside *one* processor; it does not use multiple processors.
   - **(d) Virtualization** lets one physical machine run several virtual machines; it is about sharing hardware, not about adding processors.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Multiprogramming | several programs kept in memory; CPU switches when one waits for I/O |
   | Multitasking / time sharing | CPU switches rapidly between tasks using time slices |
   | Multithreading | many threads inside one process |
   | Multiprocessing | two or more CPUs working in parallel |

   - **Symmetric multiprocessing (SMP):** all CPUs are equal and share memory and one OS.
   - **Asymmetric multiprocessing:** one master CPU assigns work to slave CPUs.
   - Tightly coupled = shared memory; loosely coupled = each processor has its own memory (e.g. clusters).

   </blockquote>
   </details>

53. **Which architecture uses separate memory for instructions and data?** *[nipu bhai mcq 269]*  
   (a) Von Neumann  
   (b) Harvard  
   (c) CISC  
   (d) RISC

   answer: b — Harvard  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Harvard.** Harvard architecture keeps instructions and data in two separate memories, each with its own bus, so the CPU can fetch an instruction and access data at the same time.

   The name comes from the Harvard Mark I computer, which read instructions from punched tape and kept data in electro-mechanical counters. Because there are two memories and two sets of buses, there is no Von Neumann bottleneck: an instruction fetch and a data read/write can happen in the same clock cycle. It is used in microcontrollers (e.g. AVR, PIC) and Digital Signal Processors (DSPs).

   ![Harvard architecture: the CPU has separate instruction-address/instruction lines and data-address/data lines to memory](images/microprocessor-and-computer-architecture-harvard-architecture.png)
   *Figure: Harvard architecture with separate paths for instructions and data. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Von Neumann** uses one memory and one bus for both instructions and data.
   - **(c) CISC** and **(d) RISC** describe the instruction set, not how memory is organised.

   **Remember for the exam:**

   | Point | Von Neumann | Harvard |
   |---|---|---|
   | Memory | one, shared | two, separate |
   | Buses | one set | separate instruction and data buses |
   | Fetch instruction + data together | no | yes |
   | Speed | slower (bottleneck) | faster |
   | Cost / complexity | cheaper, simpler | costlier |
   | Used in | PCs, laptops | microcontrollers, DSPs |

   - *Modified Harvard* = separate instruction and data caches but one main memory; used inside modern CPUs.

   </blockquote>
   </details>

54. **In Flynn's classification, MIMD stands for:** *[nipu bhai mcq 270]*  
   (a) Multiple Instruction, Multiple Data  
   (b) Many Instructions, Many Data  
   (c) Micro Instruction, Micro Data  
   (d) Multiple Integer, Multiple Decimal

   answer: a — Multiple Instruction, Multiple Data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Multiple Instruction, Multiple Data.** In MIMD, several processors each run their own instruction stream on their own data, all at the same time.

   In Flynn's taxonomy, *MIMD* is the most flexible and most common parallel class today. Each processor is independent: one core may be sorting a list while another is compressing a file. MIMD machines come in two kinds:
   - **Shared memory (tightly coupled):** all processors use one common memory, e.g. multicore CPUs and SMP servers.
   - **Distributed memory (loosely coupled):** each processor has its own memory and they talk by message passing, e.g. clusters and most supercomputers.

   ![MIMD: an instruction pool and a data pool connected to many processing units, each taking its own instruction and its own data](images/microprocessor-and-computer-architecture-flynn-mimd.webp)
   *Figure: MIMD organisation. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Many Instructions, Many Data** sounds close but is not the official name; Flynn's terms use "Multiple" and "stream".
   - **(c) Micro Instruction, Micro Data** is not a Flynn class; microinstructions belong to microprogrammed control units.
   - **(d) Multiple Integer, Multiple Decimal** is made up; Flynn's scheme is about instruction and data streams, not number types.

   **Remember for the exam:**
   - SISD = uniprocessor; SIMD = vector/array processor, GPU; MISD = rare (fault tolerance); MIMD = multiprocessor, multicore, cluster.
   - MIMD sub-types by programming style: **SPMD** (Single Program, Multiple Data, the most common) and **MPMD** (Multiple Program, Multiple Data).
   - Flynn's taxonomy was proposed by Michael J. Flynn in 1966.

   </blockquote>
   </details>

55. **Which of the following is a key difference between RISC and CISC architectures?** *[nipu bhai mcq 271]*  
   (a) RISC instructions are simpler  
   (b) RISC uses fewer instructions  
   (c) CISC uses more instructions  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** RISC uses simpler instructions and a smaller instruction set, while CISC offers many more instructions, so all three statements describe real RISC-CISC differences.

   - **RISC (Reduced Instruction Set Computer):** a small number of simple, fixed-length instructions; most finish in one clock cycle; only load/store access memory; easy to pipeline.
   - **CISC (Complex Instruction Set Computer):** a large set (hundreds) of instructions, many of them complex and multi-step, with variable length and many addressing modes; they may take several clock cycles each.

   Here "RISC uses fewer instructions" means RISC has *fewer instruction types* in its instruction set, and "CISC uses more instructions" means CISC offers *more instruction types*. (Careful: when counting the instructions in a compiled *program*, it is the other way round: a RISC program needs more instructions because each one does less.)

   **Why each option is correct on its own:**
   - **(a)** RISC instructions are simpler: true.
   - **(b)** RISC has a smaller instruction set: true.
   - **(c)** CISC has a larger instruction set: true.

   So **(d)** is the best answer.

   **Remember for the exam:**

   | Point | RISC | CISC |
   |---|---|---|
   | Instruction set size | small | large |
   | Instruction length | fixed | variable |
   | Cycles per instruction | ~1 | many |
   | Instructions per program | more | fewer |
   | Addressing modes | few | many |
   | Registers | many | few |
   | Control unit | hardwired | microprogrammed |
   | Pipelining | easy | difficult |
   | Examples | ARM, MIPS, SPARC | x86, VAX, 68000 |

   </blockquote>
   </details>

56. **The set of loosely connected computers are called as ______** *[nipu bhai mcq 272]*  
   (a) LAN  
   (b) WAN  
   (c) Workstation  
   (d) Cluster

   answer: d — Cluster  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Cluster.** A *cluster* is a group of loosely connected, independent computers that work together on a task so that they behave like one system.

   Each computer in a cluster is called a *node*. Every node has its own CPU, memory and operating system, so they are *loosely coupled* (they do not share main memory). The nodes are joined by a fast local network and controlled by cluster software that shares the work among them. Clusters are used for high availability (if one node fails another takes over), load balancing (spreading user requests) and high-performance computing (supercomputers are usually huge clusters). A well-known low-cost example is a *Beowulf cluster* built from ordinary PCs.

   **Why the other options are wrong:**
   - **(a) LAN** is a network that connects computers in a small area; the computers in a LAN do not necessarily work together on one task.
   - **(b) WAN** is a network over a large geographic area, like the Internet.
   - **(c) Workstation** is a single powerful computer, not a group.

   **Remember for the exam:**
   - Types of cluster: high-availability (failover) cluster, load-balancing cluster, high-performance (HPC) cluster.
   - Tightly coupled system = processors share memory (multiprocessor); loosely coupled = each has its own memory (cluster, distributed system).
   - In Flynn's taxonomy a cluster is MIMD with distributed memory.
   - *Grid computing* links loosely coupled, often geographically spread, computers owned by different organisations.

   </blockquote>
   </details>

57. **Each computer in a cluster is connected using ______** *[nipu bhai mcq 272]*  
   (a) UTP  
   (b) Rj-45  
   (c) STP  
   (d) Coaxial cable

   answer: b — Rj-45  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) RJ-45.** The nodes of a cluster are normally joined by an Ethernet LAN, and the standard Ethernet cable plugs into each computer through an RJ-45 connector.

   A cluster needs a fast local network between its nodes. In practice this is Gigabit or faster *Ethernet* built with twisted-pair cable (Cat5e/Cat6) and a switch. Each end of such a cable has an 8-pin *RJ-45* (Registered Jack 45) plug that fits the computer's network card. The source answer key (Sanfoundry) gives RJ-45 and describes it as the LAN connector cable.

   **Why the other options are weaker:**
   - **(a) UTP** (Unshielded Twisted Pair) is the cable itself; it is commonly used too, but the keyed answer names the connector/cable type "RJ-45".
   - **(c) STP** (Shielded Twisted Pair) is used where there is heavy electrical noise; it is not the usual choice.
   - **(d) Coaxial cable** was used in old Ethernet (10Base2/10Base5) and in cable TV; modern clusters do not use it.

   **Remember for the exam:**

   | Connector | Used for |
   |---|---|
   | RJ-45 (8 pins) | Ethernet LAN over twisted pair |
   | RJ-11 (4/6 positions, usually 2-4 wires) | telephone line |
   | BNC | coaxial cable |
   | SC / ST / LC | fibre-optic cable |

   - Cat5e supports 1 Gbps; Cat6 up to 10 Gbps over short runs (about 55 m).
   - Ethernet twisted-pair maximum segment length is 100 m.
   - Very large clusters may use faster links such as InfiniBand or fibre.

   </blockquote>
   </details>

58. **In the client server model of the cluster ______ approach is used.** *[nipu bhai mcq 272]*  
   (a) Load configuration  
   (b) FIFO  
   (c) Bankers algorithm  
   (d) Round robin

   answer: d — Round robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Round robin.** In a client-server cluster, incoming client requests are commonly handed to the server nodes in turn (round robin), which spreads the load evenly and improves performance.

   In this model, a *load balancer* (front-end) receives every client request and decides which server node in the cluster should handle it. The simplest and most widely used method is *round robin*: request 1 goes to server A, request 2 to server B, request 3 to server C, then back to A, and so on in a circle. No server is overloaded while others sit idle, so the cluster's overall throughput improves. DNS round robin works the same way by giving out different server IP addresses in turn.

   **Why the other options are wrong:**
   - **(a) Load configuration** is not a standard scheduling/approach name.
   - **(b) FIFO** (First In, First Out) only describes queue order; it does not share requests among several servers.
   - **(c) Banker's algorithm** is a deadlock-avoidance algorithm in operating systems, unrelated to sharing client requests.

   **Remember for the exam:**
   - Common load-balancing methods: round robin, weighted round robin (stronger servers get more requests), least connections, IP hash.
   - Round robin in CPU scheduling: each process gets a fixed time slice (*time quantum*); it is preemptive and starvation-free.
   - Cluster types: load-balancing, high-availability (failover), high-performance computing.

   </blockquote>
   </details>

59. **Both the CISC and RISC architectures have been developed to reduce the ______** *[nipu bhai mcq 272]*  
   (a) Cost  
   (b) Time delay  
   (c) Semantic gap  
   (d) All of the mentioned

   answer: c — Semantic gap  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Semantic gap.** Both CISC and RISC were designed to reduce the *semantic gap*: the difference between what high-level language statements express and what simple machine instructions can do.

   A high-level statement such as `a[i] = b[i] + c;` describes a lot of work. A simple machine needs many low-level instructions (load, add, store, address calculation) to do it. This distance between the high-level language and the machine language is the semantic gap. A big gap makes compilers complex and programs larger or slower.

   The two designs close the gap in opposite ways:
   - **CISC** moves the hardware *up* towards the language: it adds complex instructions and addressing modes that map almost one-to-one onto high-level statements.
   - **RISC** keeps the hardware simple and fast and relies on an optimising *compiler* to bridge the gap efficiently.

   **Why the other options are wrong:**
   - **(a) Cost** and **(b) Time delay** may improve as side effects, but they are not the shared design aim stated in the textbooks.
   - **(d) All of the mentioned** is wrong because (a) and (b) are not the defining goal.

   **Remember for the exam:**
   - Semantic gap = gap between high-level language and machine/low-level language.
   - CISC: fewer instructions per program, more cycles per instruction.
   - RISC: more instructions per program, about one cycle per instruction.
   - CPU time = Instruction count × CPI × clock cycle time: CISC attacks the instruction count, RISC attacks the CPI.

   </blockquote>
   </details>

60. **In CISC architecture most of the complex instructions are stored in ______** *[nipu bhai mcq 273]*  
   (a) Register  
   (b) Diodes  
   (c) CMOS  
   (d) Transistors

   answer: d — Transistors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Transistors.** In the standard RISC vs CISC comparison, CISC chips use their transistors to store and decode complex instructions, while RISC chips use theirs mainly for registers.

   *CISC (Complex Instruction Set Computer)* puts heavy emphasis on its instruction set: there are many instructions, some very complex, and many take more than one clock cycle. To support them, the chip needs a microprogrammed control unit with microcode storage, plus complex decoders. All of this hardware is built from transistors, which is why textbooks and MCQ banks (e.g. Sanfoundry) say that in CISC "transistors are used for storing complex instructions".

   **Why the other options are wrong:**
   - **(a) Register** holds operands, addresses and results while a program runs, not the definitions of instructions.
   - **(b) Diodes** are not used to store instructions inside a processor.
   - **(c) CMOS** is a chip-making technology and the name of the small battery-backed BIOS settings memory in a PC; complex instructions are not stored there.

   **Remember for the exam:**

   | Point | CISC | RISC |
   |---|---|---|
   | Transistors mainly used for | storing complex instructions | memory registers |
   | Emphasis | hardware | software (compiler) |
   | Instruction takes | multiple cycles | single cycle |
   | Code size | small | large |
   | Control unit | microprogrammed | hardwired |
   | Instruction format | variable length | fixed length |

   - Both architectures aim to reduce the *semantic gap*.

   </blockquote>
   </details>

61. **Which one is the 14th Generation intel processor?** *[nipu bhai mcq clouditorg exam]*  
   (a) Intel core i7-9850HL  
   (b) Intel core i5-9400H  
   (c) Intel core i9-1400k  
   (d) All of the above

   answer: c — Intel core i9-1400k  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Intel core i9-1400k.** The printed name is a typo for the **Intel Core i9-14900K**, which is a 14th Generation Intel desktop processor.

   **How to read an Intel model number.** In an Intel Core name such as *Core i9-14900K*, the first digits after the dash tell you the **generation**:

   - *i9-**14**900K* → 14th generation (the "14" comes first).
   - *i7-**9**850H* → 9th generation (only one digit, "9").

   The letter at the end is the **suffix**. It tells you the kind of chip: `K` = unlocked desktop chip (can be overclocked), `H` = high-performance laptop chip, `U` = low-power laptop chip.

   **Why the other options are wrong**

   - **(a) Core i7-9850H(L):** the number starts with 9, so it is a 9th-gen chip.
   - **(b) Core i5-9400H:** also starts with 9, so it is 9th gen.
   - **(d) All of the above:** wrong, because (a) and (b) are 9th gen.

   **Remember for the exam**

   | Item | Fact |
   |---|---|
   | 14th gen desktop codename | Raptor Lake Refresh (launched late 2023) |
   | 12th gen codename | Alder Lake (first hybrid P-core + E-core design) |
   | Brand tiers | i3 < i5 < i7 < i9 (higher = more cores/features) |
   | `K` / `F` / `H` / `U` | unlocked / no built-in graphics / laptop high-power / laptop low-power |
   | After 14th gen | Intel renamed the line "Core Ultra" |

   </blockquote>
   </details>

62. **Which of the following is a type of computer architecture?** *[nipu bhai mcq clouditorg exam]*  
   (a) Microarchitecture  
   (b) Harvard Architecture  
   (c) Von-Neumann Architecture  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Von Neumann architecture, Harvard architecture and microarchitecture are all recognised types (or levels) of computer architecture.

   *Computer architecture* means the design of a computer: how its CPU, memory and input/output parts are arranged and how they talk to each other. Textbooks usually list these kinds:

   - **Von Neumann architecture:** instructions and data live in the **same memory** and travel on the **same bus**. Simple and cheap, but the shared bus becomes a bottleneck (the *von Neumann bottleneck*).
   - **Harvard architecture:** instructions and data live in **separate memories** with **separate buses**, so the CPU can fetch an instruction and read data at the same time.
   - **Microarchitecture:** the internal design of one processor (pipelines, caches, execution units) that carries out a given instruction set.
   - **Instruction Set Architecture (ISA):** the set of instructions the programmer sees (for example x86, ARM).

   ![Block diagram of Harvard architecture: the CPU (registers, program counter, ALU, control unit) uses separate instruction and data paths to main memory, plus an input/output system](images/microprocessor-and-computer-architecture-harvard-architecture.png)
   *Figure: Harvard architecture with separate instruction and data paths. Source: GeeksforGeeks.*

   **Why the single options are incomplete**

   - **(a), (b), (c)** are each correct on their own, so choosing only one leaves out the other two. "All of the mentioned" is the complete answer.

   **Remember for the exam**

   | Point | Von Neumann | Harvard |
   |---|---|---|
   | Memory for code and data | Shared | Separate |
   | Buses | One shared set | Separate sets |
   | Fetch + data access together? | No | Yes |
   | Typical use | General PCs | DSPs, microcontrollers (e.g. AVR, PIC) |
   | Modified Harvard | Separate L1 instruction/data caches over one main memory (modern CPUs) | |

   </blockquote>
   </details>

63. **The system bus is made up of** *[nipu bhai mcq 256]*  
   (a) Data bus  
   (b) Data bus and address bus  
   (c) Data bus and control bus  
   (d) Data bus, control bus and address bus

   answer: d — Data bus, control bus and address bus  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Data bus, control bus and address bus.** The system bus is the main highway that links the CPU, memory and I/O, and it is made of three groups of lines: data, address and control.

   A *bus* is a set of parallel wires shared by several devices. Each wire carries one bit at a time. The **system bus** connects the CPU to main memory and to input/output (I/O) devices, and its wires are split into three groups:

   - **Address bus:** carries the *address* (location number) of the memory cell or I/O port the CPU wants. It goes one way: from CPU out to memory/I/O.
   - **Data bus:** carries the actual data. It is two-way (bidirectional), because the CPU both reads and writes data.
   - **Control bus:** carries command and timing signals such as Memory Read, Memory Write, interrupt request and clock.

   ![System bus diagram: CPU, Memory and Input/Output units all connected to three shared buses labelled Control bus, Address bus and Data bus](images/microprocessor-and-computer-architecture-system-bus-control-address-data.svg)
   *Figure: The system bus is made of a control bus, an address bus and a data bus. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - **(a) Data bus:** only one of the three parts.
   - **(b) Data bus and address bus:** leaves out the control bus, so the devices would not know whether to read or write.
   - **(c) Data bus and control bus:** leaves out the address bus, so the CPU could not say *where* to read or write.

   **Remember for the exam**

   | Bus | Carries | Direction | Width decides |
   |---|---|---|---|
   | Address | Memory/I/O location | Unidirectional (CPU → out) | Max memory size: n lines → $2^n$ locations |
   | Data | Data/instructions | Bidirectional | Bits moved at once (word size) |
   | Control | Read, Write, interrupt, clock signals | Individual lines go either way | — |

   - 8085: 16-bit address bus (64 KB), 8-bit data bus.

   </blockquote>
   </details>

64. **To prevent signals from colliding on the bus, —— prioritize access to memory by channels and processors.** *[nipu bhai mcq 257]*  
   (a) A register  
   (b) Interrupts  
   (c) The processor scheduler  
   (d) A controller

   answer: d — A controller  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A controller.** A controller (a bus or memory controller) decides which processor or I/O channel may use the shared bus to reach memory, so two signals never collide on the bus.

   A bus is a **shared** path: only one device may put signals on it at a time. If a CPU and an I/O channel both try to drive the bus together, their signals would mix and the data would be corrupted. To prevent this, a **controller** acts as a traffic police officer. Devices send it a request, and it grants the bus to one of them according to a **priority** order. This decision process is called **bus arbitration**, and the controller that does it is often called the **bus arbiter**.

   **Why the other options are wrong**

   - **(a) A register:** a register only stores a few bits inside the CPU; it does not make access decisions.
   - **(b) Interrupts:** an interrupt is a signal that asks the CPU for attention; it does not schedule memory access on the bus.
   - **(c) The processor scheduler:** this is an operating-system part that decides which *process* gets the CPU, not which device gets the bus.

   **Remember for the exam**

   - **Bus arbitration** = choosing one bus master among many requesters.
   - **Bus master** = the device currently in control of the bus (CPU, DMA controller).
   - Centralised arbitration methods: **daisy chaining**, **polling**, **independent request**.
   - **Distributed arbitration:** no single arbiter; devices compete using their IDs (used by SCSI).
   - A **DMA controller** asks the CPU for the bus with a bus-request (HOLD) signal and gets a bus-grant (HLDA).

   </blockquote>
   </details>

65. **—— improve system performance by temporarily storing data during transfers between devices or processes that operate at different speeds.** *[nipu bhai mcq 257]*  
   (a) Caches  
   (b) Controllers  
   (c) Buffers  
   (d) Registers

   answer: c — Buffers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Buffers.** A buffer is a temporary holding area that lets a fast device and a slow device exchange data without one waiting for the other at every step.

   When two devices work at different speeds, the fast one would waste time waiting for the slow one. A **buffer** solves this. The fast side quickly drops its data into the buffer and moves on, and the slow side takes the data out at its own pace. Example: the computer sends a whole document to the **printer buffer** in a second, and the slow printer prints it over the next minute while you keep working. Keyboard buffers and video-streaming buffers work the same way.

   **Why the other options are wrong**

   - **(a) Caches:** a cache also stores data temporarily, but its goal is to keep *frequently used* data close to the CPU for faster re-use, not to smooth transfers between devices of different speeds.
   - **(b) Controllers:** a controller manages a device or the bus; it is not the temporary data store itself.
   - **(d) Registers:** registers are tiny storage cells inside the CPU that hold operands and addresses for the current instruction.

   **Remember for the exam**

   | Term | Main purpose |
   |---|---|
   | Buffer | Match speed difference during a transfer |
   | Cache | Keep frequently used data close to CPU (locality) |
   | Spooling | Buffer on disk for a slow device, e.g. print spooler (SPOOL = Simultaneous Peripheral Operations On-Line) |
   | Double buffering | Two buffers: one is filled while the other is emptied |
   | Circular buffer | Fixed-size buffer whose end wraps around to its start |

   </blockquote>
   </details>

66. **A bi-directional bus between a memory and CPU, possibly has three states. While the bus behaves like a open circuit, the output does not carry a signal in other state it carry signal in both direction, Which one of the following is 3rd state?** *[nipu bhai mcq 257]*  
   (a) 0  
   (b) 1  
   (c) High impedance  
   (d) (a) and (c) both

   answer: c — High impedance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) High impedance.** A bus driver has three states — logic 0, logic 1 and **high impedance** — and in the high-impedance state its output acts like an open circuit, as if it were disconnected from the bus.

   Many devices share one bidirectional data bus between memory and CPU, but only **one** of them may drive the bus at a time. Each device is connected through a **tri-state (three-state) buffer**. A tri-state buffer has a normal input and an extra **enable** (control) input:

   - Enable = 1 → the output copies the input, so it drives **0** or **1** onto the bus.
   - Enable = 0 → the output goes into **high impedance (Hi-Z)**. It carries no signal and behaves like a broken wire, so another device can use the bus.

   A decoder usually makes sure that only one buffer is enabled at any moment.

   ![Four three-state buffers with inputs A0, B0, C0 and D0 sharing one bus line for bit 0, each enabled by one output of a 2-to-4 decoder driven by select lines S1, S0 and an enable input](images/microprocessor-and-computer-architecture-three-state-bus-buffers.jpg)
   *Figure: A bus line built from three-state buffers; the decoder enables only one at a time. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) 0** and **(b) 1:** these are the two normal driving states, not the extra "open circuit" state.
   - **(d) (a) and (c) both:** logic 0 is an active signal, while the third state must carry no signal.

   **Remember for the exam**

   - Tri-state output values: **0, 1, Z** (Z = high impedance).
   - High impedance = output effectively disconnected (open circuit).
   - Used to build shared buses and bidirectional data lines.
   - Read/write direction on the bus is chosen by control signals; buffers in the Hi-Z state stay out of the way.

   </blockquote>
   </details>

67. **The read/write line** *[nipu bhai mcq 244]*  
   (a) Belongs to the data bus  
   (b) Belongs to the control bus  
   (c) Belongs to the address bus  
   (d) CPU bus

   answer: b — Belongs to the control bus  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Belongs to the control bus.** The read/write line tells memory or I/O whether the CPU wants to read or write, and such command signals are carried by the control bus.

   The system bus has three parts. The **address bus** says *where*, the **data bus** carries *what*, and the **control bus** says *what to do* and *when*. A Read/Write (R/W) line is a command: for example R/W = 1 might mean "read" and R/W = 0 "write". Because it is a command, not an address or data value, it is part of the control bus.

   **Why the other options are wrong**

   - **(a) Data bus:** carries the data being transferred, not the command.
   - **(c) Address bus:** carries only the location number.
   - **(d) CPU bus:** a vague name, not one of the three standard groups of the system bus.

   **Remember for the exam** — common control-bus signals:

   | Signal | Meaning |
   |---|---|
   | MEMR / MEMW | Memory read / memory write |
   | IOR / IOW | I/O read / I/O write |
   | RD̅ / WR̅ (8085) | Active-low read / write |
   | IO/M̅ (8085) | Selects I/O or memory operation |
   | ALE (8085) | Address Latch Enable — separates address from data on AD0–AD7 |
   | INTR / INTA | Interrupt request / acknowledge |
   | HOLD / HLDA | DMA bus request / grant |
   | CLK, RESET | Clock and reset |

   </blockquote>
   </details>

68. **How does a microprocessor communicate with memory?** *[nipu bhai mcq 274]*  
   (a) Using interrupts  
   (b) Using buses  
   (c) Using direct connections  
   (d) Using DMA

   answer: b — Using buses  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Using buses.** The microprocessor reaches memory through the system bus: it puts the address on the address bus, the command on the control bus, and the data moves on the data bus.

   A memory read happens in steps:

   - **Step 1:** The CPU places the memory address on the **address bus**.
   - **Step 2:** It activates the **read** signal on the **control bus**.
   - **Step 3:** Memory places the stored word on the **data bus**, and the CPU picks it up.

   A write is the same, except the CPU puts the data on the data bus and activates the write signal.

   **Why the other options are wrong**

   - **(a) Using interrupts:** an interrupt is a signal from a device asking for the CPU's attention; it is not how ordinary memory reads and writes happen.
   - **(c) Using direct connections:** the CPU does not have a private wire to every memory cell; it uses shared bus lines plus address decoding.
   - **(d) Using DMA:** Direct Memory Access lets an I/O device move data to memory *without* the CPU; it is a special transfer method, and it still uses the buses.

   **Remember for the exam**

   - Address bus width → memory size: 16 lines → $2^{16}$ = 64 KB (8085); 20 lines → 1 MB (8086).
   - Data bus width → bits moved per transfer: 8-bit in 8085, 16-bit in 8086.
   - In the 8085 the lower address byte and data share pins AD0–AD7 (*multiplexed bus*), split using the ALE signal.
   - **Memory-mapped I/O:** I/O devices get memory addresses; **I/O-mapped (isolated) I/O:** separate IN/OUT instructions.

   </blockquote>
   </details>

69. **Which bus carries control signals between CPU and other units?** *[nipu bhai mcq 268]*  
   (a) Data bus  
   (b) Address bus  
   (c) Control bus  
   (d) System bus

   answer: c — Control bus  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Control bus.** The control bus carries command and timing signals — such as read, write, interrupt request and clock — between the CPU and memory or I/O.

   The CPU must tell other units *what* operation to do and *when*. These instructions travel as **control signals** on the **control bus**. Without them, memory would not know whether to send data or store it, and devices would not be in step with the CPU clock.

   **Why the other options are wrong**

   - **(a) Data bus:** carries data and instructions, not commands.
   - **(b) Address bus:** carries memory or I/O addresses only.
   - **(d) System bus:** this is the whole group (address + data + control), so it is not the specific bus for control signals.

   **Remember for the exam**

   | Bus | Carries | Direction |
   |---|---|---|
   | Address bus | Location to read/write | One way: CPU → memory/I/O |
   | Data bus | The data itself | Two way |
   | Control bus | Read, write, interrupt, clock, bus request/grant | Each line has its own direction |

   - Control signals = *what to do*; timing signals = *when to do it*.

   </blockquote>
   </details>

70. **The width of the data bus determines:** *[nipu bhai mcq 268]*  
   (a) Size of memory  
   (b) Speed of CPU  
   (c) Number of bits transferred at a time  
   (d) Instruction length

   answer: c — Number of bits transferred at a time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Number of bits transferred at a time.** Each data-bus line carries one bit, so a data bus with *n* lines moves *n* bits in a single transfer.

   The width of a bus is the number of parallel wires in it. For the **data bus**, more wires means more bits move together in one step. An 8-bit data bus moves one byte per transfer; a 64-bit data bus moves eight bytes. That is why data-bus width is closely tied to the processor's **word length**, and why a wider data bus gives better performance.

   **Why the other options are wrong**

   - **(a) Size of memory:** the maximum memory size is set by the **address bus** width ($2^n$ locations for *n* address lines).
   - **(b) Speed of CPU:** CPU speed is mainly set by the **clock frequency** and design, not by the data bus width alone.
   - **(d) Instruction length:** instruction length is set by the instruction set; one instruction may take several bus transfers.

   **Remember for the exam**

   | Processor | Data bus | Address bus | Max memory |
   |---|---|---|---|
   | 8085 | 8-bit | 16-bit | 64 KB |
   | 8086 | 16-bit | 20-bit | 1 MB |
   | 8088 | 8-bit (external) | 20-bit | 1 MB |
   | 80386 | 32-bit | 32-bit | 4 GB |

   - Data bus width → word size and bits per transfer.
   - Address bus width → addressable memory.

   </blockquote>
   </details>

71. **The bandwidth of a system depends on:** *[nipu bhai mcq 269]*  
   (a) Clock speed  
   (b) Bus width  
   (c) Both a and b  
   (d) None

   answer: c — Both a and b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both a and b.** Bus bandwidth — how much data can be moved per second — depends on both how many bits go in one transfer (bus width) and how many transfers happen per second (clock speed).

   *Bandwidth* is the data transfer rate of a bus or system, usually in bytes per second. A simple formula is:

   $$\text{Bandwidth} = \text{bus width (bytes)} \times \text{transfers per second}$$

   Example: a 64-bit (8-byte) bus running at 100 MHz with one transfer per clock moves $8 \times 100\text{ million} = 800$ MB/s. Make the bus twice as wide **or** the clock twice as fast, and the bandwidth doubles. So both factors matter.

   **Why the other options are wrong**

   - **(a) Clock speed** alone: ignores how many bits move per clock.
   - **(b) Bus width** alone: ignores how often the transfer happens.
   - **(d) None:** wrong, because both factors clearly affect bandwidth.

   **Remember for the exam**

   - Bandwidth (data rate) ∝ bus width × clock frequency.
   - **DDR** memory transfers data on both clock edges, so it doubles the rate for the same clock.
   - **Latency** = delay before the first data arrives; **bandwidth** = amount of data per second after that. They are different.
   - Wider address bus increases *memory size*, not bandwidth.

   </blockquote>
   </details>

72. **Which bus is unidirectional?** *[nipu bhai mcq 270]*  
   (a) Data bus  
   (b) Address bus  
   (c) Control bus  
   (d) All of these

   answer: b — Address bus  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Address bus.** Addresses are produced only by the CPU (or another bus master) and sent out to memory and I/O, so the address bus carries signals in one direction only.

   *Unidirectional* means signals flow one way; *bidirectional* means they can flow both ways. The CPU decides which memory cell or I/O port it wants, so it alone places the address on the address bus. Memory never sends an address back. That makes the address bus **unidirectional** (CPU → memory/I/O).

   The **data bus** is bidirectional, because the CPU both reads data from memory and writes data to it.

   **Why the other options are wrong**

   - **(a) Data bus:** bidirectional — data goes to and from the CPU.
   - **(c) Control bus:** as a whole it is not one-way. Some lines go out from the CPU (Read, Write), others come in (Interrupt request, Ready, HOLD).
   - **(d) All of these:** wrong, because the data bus is bidirectional.

   **Remember for the exam**

   | Bus | Direction | Width decides |
   |---|---|---|
   | Address | Unidirectional | Memory size ($2^n$ locations) |
   | Data | Bidirectional | Bits per transfer / word size |
   | Control | Mixed (each line has its own direction) | — |

   - In the 8085, pins AD0–AD7 carry the low address byte first and then data, so they are a *multiplexed* bus.

   </blockquote>
   </details>

73. **ISO stands for ______** *[nipu bhai mcq 273]*  
   (a) International Standards Organisation  
   (b) International Software Organisation  
   (c) Industrial Standards Organisation  
   (d) Industrial Software Organisation

   answer: a — International Standards Organisation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) International Standards Organisation.** ISO is popularly expanded this way; its official name is the *International Organization for Standardization*.

   **ISO** is an independent, non-governmental body that publishes international standards so that products and systems from different countries work together. It was founded in **1947** and has its headquarters in **Geneva, Switzerland**. The short name "ISO" is not a strict acronym; it comes from the Greek word *isos*, meaning "equal", so it stays the same in every language.

   **Why the other options are wrong**

   - **(b) International Software Organisation:** ISO covers all fields, not just software.
   - **(c) Industrial Standards Organisation:** wrong first word; ISO is international, not limited to industry.
   - **(d) Industrial Software Organisation:** wrong on both words.

   **Remember for the exam**

   | Standard / body | What it is |
   |---|---|
   | ISO OSI model | 7-layer network reference model (ISO 7498) |
   | ISO 9001 | Quality management systems |
   | ISO/IEC 27001 | Information security management |
   | ISO 8859 | 8-bit character sets (e.g. Latin-1) |
   | IEEE | Institute of Electrical and Electronics Engineers (e.g. 802.3 Ethernet, 802.11 Wi-Fi) |
   | ANSI | American National Standards Institute |
   | ITU | International Telecommunication Union |

   </blockquote>
   </details>

74. **In a data transfer operation involving SCSI BUS, the control is with ______** *[nipu bhai mcq 273]*  
   (a) Initiator  
   (b) Target  
   (c) SCSI controller  
   (d) Target Controller

   answer: d — Target Controller  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Target Controller.** In SCSI, the initiator wins the bus and selects a target, but once data transfer begins, the **target controller** controls the bus and the flow of data.

   **SCSI** (Small Computer System Interface) is a standard bus for connecting disks, tapes and other devices to a computer. Every device on the bus has a controller, and each controller plays one of two roles:

   - **Initiator:** the controller that *starts* an operation (usually the host adapter on the computer side). It takes part in arbitration, wins the bus and selects a target.
   - **Target:** the controller of the device that *carries out* the operation (for example the disk controller).

   After selection, the initiator hands control to the target. The target then drives the transfer: it decides the phase (command, data, status, message), sets the transfer direction and requests each byte with a REQ/ACK handshake. It may also disconnect and later reconnect when the data is ready.

   **Why the other options are wrong**

   - **(a) Initiator:** controls only arbitration and selection, not the data transfer itself.
   - **(b) Target:** close in meaning, but the standard textbook answer names the **target controller**, the hardware that actually runs the transfer.
   - **(c) SCSI controller:** too general — both initiator and target are SCSI controllers.

   **Remember for the exam**

   - SCSI bus phases: Bus Free → Arbitration → Selection → (Reselection) → Command → Data → Status → Message.
   - SCSI uses **distributed arbitration**; the device with the highest ID wins.
   - Narrow SCSI: 8 devices (IDs 0–7); wide SCSI: 16 devices.
   - Data moves with a REQ/ACK handshake.

   </blockquote>
   </details>

75. **The SCSI BUS uses ______ arbitration.** *[nipu bhai mcq 273]*  
   (a) Distributed  
   (b) Centralized  
   (c) Daisy chain  
   (d) Hybrid

   answer: a — Distributed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Distributed.** SCSI has no central arbiter; every device that wants the bus puts its own ID on the bus at the same time, and the device with the highest ID wins.

   *Arbitration* is the process of deciding which device gets the shared bus. In **centralised** arbitration one special unit (the arbiter) makes the choice. In **distributed** arbitration the devices decide among themselves.

   SCSI uses the distributed method. When the bus is free, each device that wants it asserts the BSY signal and its own ID line on the data lines. Each device then checks the lines: if it sees a higher ID than its own, it backs off. The device with the highest ID (ID 7 on a narrow bus) wins and goes on to the selection phase. No separate arbiter chip is needed.

   **Why the other options are wrong**

   - **(b) Centralized:** needs a single bus arbiter, which SCSI does not have.
   - **(c) Daisy chain:** a centralised method where a grant signal passes from device to device in a chain; not used by SCSI.
   - **(d) Hybrid:** not the standard description of SCSI arbitration.

   **Remember for the exam**

   | Method | Type | Key point |
   |---|---|---|
   | Daisy chaining | Centralised | Simple; device nearest the arbiter has top priority; far devices can starve |
   | Polling | Centralised | Controller checks devices one by one using poll lines |
   | Independent request | Centralised | Each device has its own request/grant lines; fastest but most wires |
   | Distributed (SCSI) | Distributed | Devices compare IDs themselves; highest ID wins |

   </blockquote>
   </details>

76. **What is the size of limit register?** *[nipu bhai mcq 574]*  
   (a) 8 bits  
   (b) 16 bits  
   (c) 32 bits  
   (d) 64 bits

   answer: b — 16 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 16 bits.** In the textbook problem behind this question, main memory is $2^{24}$ bytes and is split into fixed partitions of $2^{16}$ bytes each, so the limit register needs 16 bits to hold any offset inside one partition.

   The question as printed leaves out its data. It comes from a standard operating-system exercise on **fixed partitioning**:

   - Main memory = 16 MB = $2^{24}$ bytes → 24 address bits.
   - Each partition = 64 KB = $2^{16}$ bytes.
   - Number of partitions = $2^{24} / 2^{16} = 2^8 = 256$ → a process-table entry needs **8 bits** to name a partition.
   - An address *inside* a partition runs from 0 to 65535, so the **limit register** needs $24 - 8 = $ **16 bits**.

   A **limit register** stores the size (the largest allowed offset) of the memory area given to a process. A **base (relocation) register** stores where that area starts. On every memory access the hardware checks *offset < limit*; if not, it traps to the operating system. This protects processes from each other.

   **Why the other options are wrong**

   - **(a) 8 bits:** this is the size of the partition number in the process table, not the limit register.
   - **(c) 32 bits** and **(d) 64 bits:** larger than the whole 24-bit memory address, so not needed here.

   **Remember for the exam**

   - Bits needed for *N* items = $\log_2 N$.
   - Physical address = base + logical address (checked against limit first).
   - Fixed partitioning → internal fragmentation; dynamic partitioning → external fragmentation.

   </blockquote>
   </details>

77. **Program counter specifies the address of** *[nipu bhai mcq 554]*  
   (a) The current instruction to execute  
   (b) The previous instruction to execute  
   (c) The next instruction to execute  
   (d) The last instruction to execute

   answer: c — The next instruction to execute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The next instruction to execute.** The program counter (PC) always holds the memory address of the next instruction the CPU will fetch.

   The **program counter** is a special CPU register that keeps track of where the program is. During the **fetch** step, the CPU sends the PC value to memory, reads the instruction stored there, and then increases the PC so that it points to the following instruction. That is why, while one instruction is running, the PC already points to the *next* one.

   A jump, branch or call instruction simply loads a new address into the PC, which is how programs change their flow.

   **Why the other options are wrong**

   - **(a) The current instruction:** the current instruction is held in the **Instruction Register (IR)**, not its address in the PC.
   - **(b) The previous instruction:** the PC does not remember past addresses (a CALL saves the return address on the stack instead).
   - **(d) The last instruction:** the PC has nothing to do with the program's final instruction.

   **Remember for the exam**

   | Register | Holds |
   |---|---|
   | PC (Program Counter) | Address of next instruction |
   | IR (Instruction Register) | Current instruction being decoded |
   | MAR (Memory Address Register) | Address of the memory location being accessed |
   | MDR / MBR (Memory Data/Buffer Register) | Data read from or to be written to memory |
   | SP (Stack Pointer) | Address of top of stack |
   | Accumulator | Operand and result of ALU operations |

   - In x86 the PC is called the **Instruction Pointer (IP/EIP/RIP)**.

   </blockquote>
   </details>

78. **Registers, which are partially visible to users and used to hold conditional, are known as** *[nipu bhai mcq 713]*  
   (a) PC  
   (b) memory address register  
   (c) general purpose register  
   (d) flags

   answer: d — flags  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) flags.** Registers that are only *partially visible* to the user and hold *condition codes* are the **flags** (condition-code registers).

   Stallings divides CPU registers into two groups:

   - **User-visible registers:** the programmer can use them directly — general-purpose registers, data registers, address registers.
   - **Control and status registers:** used by the CPU to control its own work — PC, IR, MAR, MBR.

   **Condition codes**, also called **flags**, sit in between. The CPU hardware sets them automatically after an operation (for example the *Zero* flag becomes 1 when the result is 0). The program can *read* and *test* them through conditional jumps, but usually cannot set them freely. That is why they are called "partially visible".

   **Why the other options are wrong**

   - **(a) PC:** a control register that holds the next instruction's address, not condition codes.
   - **(b) Memory address register:** holds an address for memory access and is not visible to the programmer.
   - **(c) General purpose register:** fully visible to the programmer and holds ordinary data or addresses, not conditions.

   **Remember for the exam** — the 8085 flag register has 5 flags:

   | Flag | Set to 1 when |
   |---|---|
   | S (Sign) | Result's most significant bit is 1 (negative) |
   | Z (Zero) | Result is zero |
   | AC (Auxiliary carry) | Carry from bit 3 to bit 4 (used for BCD) |
   | P (Parity) | Result has an even number of 1s |
   | CY (Carry) | Carry/borrow out of the most significant bit |

   - 8086 adds Overflow, Direction, Interrupt and Trap flags (9 flags in total).
   - Flags + accumulator together form the **PSW** (Program Status Word) in the 8085.

   </blockquote>
   </details>

79. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[nipu bhai mcq 719]*  
   (a) memory address registers  
   (b) memory data registers  
   (c) instruction register  
   (d) program counter

   answer: c — instruction register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) instruction register.** In the fetch cycle, the word stored at the address held in the PC is read from memory and placed in the instruction register (IR), where it is decoded.

   The **fetch** step of the instruction cycle works like this:

   - **Step 1:** PC → MAR. The address of the next instruction is copied into the Memory Address Register.
   - **Step 2:** Memory read. The word at that address comes into the Memory Data Register (MDR).
   - **Step 3:** MDR → IR. The instruction is placed in the Instruction Register.
   - **Step 4:** PC + 1. The PC now points to the following instruction.

   So the register that finally holds "the contents of the memory location pointed to by the PC" is the **IR**. (Strictly, the word passes through the MDR on its way, but its destination for decoding is the IR, and that is the standard answer.)

   ![Instruction cycle: Fetch (PC to MAR, memory read, MDR to IR, PC+1), then Decode (IR to control unit, identify opcode and operand), then Execute, and the cycle repeats](images/microprocessor-and-computer-architecture-instruction-cycle-fetch-decode-execute.webp)
   *Figure: The fetch–decode–execute cycle and the register moves in the fetch step. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Memory address register:** receives the PC's *value* (the address), not the contents at that address.
   - **(b) Memory data register:** only a temporary stop for the word on its way to the IR.
   - **(d) Program counter:** holds the address itself; it is not loaded with the instruction.

   **Remember for the exam**

   - Instruction cycle = **Fetch → Decode → Execute** (plus indirect and interrupt cycles in some designs).
   - Fetch uses PC, MAR, MDR and IR; decode is done by the control unit on the IR.

   </blockquote>
   </details>

80. **The register used as a working area in CPU is** *[nipu bhai mcq 751]*  
   (a) Program counter  
   (b) Instruction register  
   (c) Instruction decoder  
   (d) Accumulator

   answer: d — Accumulator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Accumulator.** The accumulator is the CPU's main working register: it usually supplies one operand to the ALU and receives the result back.

   In accumulator-based processors such as the 8085, most arithmetic and logic instructions work on the accumulator. For example, `ADD B` adds register B to the accumulator and stores the answer in the accumulator again. Because results "accumulate" there during a calculation, it is called the *working area* of the CPU.

   ```text
   MVI A, 05H   ; A = 05
   MVI B, 03H   ; B = 03
   ADD B        ; A = A + B = 08
   ```

   **Why the other options are wrong**

   - **(a) Program counter:** holds the address of the next instruction, not working data.
   - **(b) Instruction register:** holds the instruction being decoded.
   - **(c) Instruction decoder:** a circuit that interprets the opcode; it is not a storage register at all.

   **Remember for the exam**

   - 8085 accumulator = register **A**, 8 bits; 8086 accumulator = **AX** (AH + AL), 16 bits.
   - Most 8085 arithmetic/logic results go to A, and the flags are updated.
   - 8085 has six general-purpose 8-bit registers B, C, D, E, H, L, used as pairs BC, DE, HL for 16-bit work.
   - **Accumulator architecture:** one operand is implied (the accumulator), giving one-address instructions like `ADD X`.

   </blockquote>
   </details>

81. **The size of program counter (P C) is** *[nipu bhai mcq 751]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 32 bits

   answer: c — 16 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 16 bits.** In the standard textbook machine for this chapter, the 8085 microprocessor, the program counter is a 16-bit register because the address bus has 16 lines.

   The **program counter (PC)** holds a memory address, so it must be as wide as the address the CPU sends out. The 8085 has a 16-bit address bus (A0–A15), which can name $2^{16}$ = 65,536 locations (64 KB). To store any of those addresses, the PC must have **16 bits**. The same is true for the 8051 microcontroller, whose PC is also 16 bits.

   Note: the question does not name a processor, and the PC width really depends on the machine. A 32-bit processor has a 32-bit PC, and the textbook "basic computer" of Morris Mano uses a 12-bit PC for its 4096-word memory. For a general microprocessor question with these options, the expected answer is **16 bits**.

   **Why the other options are wrong**

   - **(a) 8 bits:** could address only 256 locations — too few; 8 bits is the 8085's *data* width, not its address width.
   - **(b) 12 bits:** true only for Mano's basic computer, not the 8085.
   - **(d) 32 bits:** belongs to 32-bit processors such as the 80386, not the 8085.

   **Remember for the exam**

   | Machine | PC width | Address space |
   |---|---|---|
   | 8085 | 16-bit PC, 16-bit SP | 64 KB |
   | 8051 | 16-bit PC, 16-bit DPTR | 64 KB program memory |
   | 8086 | 16-bit IP + segment (CS) → 20-bit address | 1 MB |
   | Mano basic computer | 12-bit PC and AR | 4096 words |
   | 80386 | 32-bit EIP | 4 GB |

   </blockquote>
   </details>

82. **Which register contains the address of the next instruction?** *[nipu bhai mcq 764]*  
   (a) IR  
   (b) MAR  
   (c) PC  
   (d) Accumulator

   answer: c — PC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) PC.** The Program Counter holds the memory address of the next instruction to be fetched.

   At the start of every fetch, the CPU copies the PC into the memory address register, reads the instruction from memory, and then increases the PC so it points to the following instruction. A jump or branch changes the flow simply by loading a new address into the PC.

   **Why the other options are wrong**

   - **(a) IR (Instruction Register):** holds the *current* instruction itself, not the next address.
   - **(b) MAR (Memory Address Register):** holds whatever address is being accessed right now — an instruction or data address — not specifically the next instruction.
   - **(d) Accumulator:** holds data and ALU results.

   **Remember for the exam**

   | Register | Holds |
   |---|---|
   | PC | Next instruction's address |
   | IR | Current instruction |
   | MAR | Address being read/written now |
   | MDR / MBR | Data read from / written to memory |
   | SP | Top-of-stack address |
   | Flag register | Condition codes (Zero, Carry, Sign, ...) |

   - In x86 the PC is called IP (Instruction Pointer).

   </blockquote>
   </details>

83. **Which of the following is used as storage locations both in the ALU and the control section of a computer ?** *[nipu bhai mcq 751]*  
   (a) Accumulator  
   (b) Register  
   (c) Adder  
   (d) Decoder

   answer: b — Register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Register.** Registers are small, very fast storage cells inside the CPU, and both the ALU and the control unit use them to hold operands, results, instructions and addresses.

   The CPU has two main sections: the **ALU** (does arithmetic and logic) and the **control unit** (fetches, decodes and directs instructions). Both need places to keep values for a short time:

   - **ALU side:** accumulator, general-purpose registers, flag register.
   - **Control side:** program counter, instruction register, memory address register, memory data register.

   All of these are **registers**. They are the fastest storage in the computer and sit at the top of the memory hierarchy.

   **Why the other options are wrong**

   - **(a) Accumulator:** only one particular register, used by the ALU; it is not the general storage of the control section.
   - **(c) Adder:** a circuit that adds numbers; it does not store data.
   - **(d) Decoder:** a circuit that turns a code into one active output line (e.g. decoding an opcode); it does not store data.

   **Remember for the exam**

   - Registers are built from **flip-flops**; an n-bit register = n flip-flops.
   - Speed order: Registers > Cache > Main memory (RAM) > Secondary storage.
   - **Shift register** moves its bits left or right; **counter** is a register that counts pulses.
   - Register transfer is written like `R2 ← R1`.

   </blockquote>
   </details>

84. **One of the main feature that distinguish microprocessors from micro-computers is** *[nipu bhai mcq 713]*  
   (a) words are usually larger in microprocessors  
   (b) words are shorter in microprocessors  
   (c) microprocessors does not contain I/O devices  
   (d) exactly the same as the machine cycle time

   answer: c — microprocessors does not contain I/O devices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) microprocessors does not contain I/O devices.** A microprocessor is only the CPU on a chip; a microcomputer is a complete computer built around it, with memory and input/output.

   - A **microprocessor** is a single chip that contains the ALU, the control unit and the registers. On its own it cannot store a program or talk to the outside world. Examples: Intel 8085, 8086.
   - A **microcomputer** is a full working system: microprocessor + memory (RAM/ROM) + **I/O devices** (keyboard, display, ports) connected by buses. A personal computer is a microcomputer.

   So the key difference is that the microprocessor has no I/O devices (and no main memory) of its own.

   **Why the other options are wrong**

   - **(a)** and **(b):** word length is not what separates them — a microcomputer uses the same word size as the microprocessor inside it.
   - **(d) "exactly the same as the machine cycle time":** not a meaningful difference at all.

   **Remember for the exam**

   | Item | Contains |
   |---|---|
   | Microprocessor | CPU only (ALU + CU + registers) on one chip |
   | Microcomputer | Microprocessor + memory + I/O |
   | Microcontroller | CPU + RAM + ROM + I/O ports + timers on **one chip** (e.g. 8051) — a "computer on a chip" |

   - First microprocessor: Intel 4004 (1971), 4-bit.
   - First 8-bit: Intel 8008 (1972); popular 8-bit: 8085 (1976); first 16-bit x86: 8086 (1978).

   </blockquote>
   </details>

85. **ALU is** *[nipu bhai mcq 715]*  
   (a) Arithmetic Logic Unit  
   (b) Array Logic Unit  
   (c) Application Logic Unit  
   (d) none of them

   answer: a — Arithmetic Logic Unit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Arithmetic Logic Unit.** ALU stands for Arithmetic Logic Unit, the part of the CPU that does all calculations and logical decisions.

   The ALU performs two kinds of work:

   - **Arithmetic operations:** addition, subtraction, increment, decrement (and multiply/divide in many CPUs).
   - **Logical operations:** AND, OR, NOT, XOR, comparisons and bit shifts.

   It takes its inputs from registers (often the accumulator), does the operation that the control unit tells it to do, puts the result back in a register, and updates the flags (for example Zero or Carry).

   **Why the other options are wrong**

   - **(b) Array Logic Unit**, **(c) Application Logic Unit:** made-up expansions.
   - **(d) none of them:** wrong, because (a) is correct.

   **Remember for the exam**

   - CPU = **ALU + CU (Control Unit) + registers**.
   - The ALU is the *doer*; the CU is the *director*.
   - **FPU** (Floating-Point Unit) handles real-number arithmetic.
   - The flags (status register) record facts about the last ALU result.

   </blockquote>
   </details>

86. **Who invented the microprocessor?** *[nipu bhai mcq 715]*  
   (a) Marcian E Huff  
   (b) Herman H Goldstein  
   (c) Joseph Jacquard  
   (d) all of them

   answer: a — Marcian E Huff  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Marcian E Huff.** Marcian Edward "Ted" **Hoff** of Intel proposed the idea of putting a whole CPU on one chip, which led to the **Intel 4004**, the first commercial microprocessor (1971). The option misspells his name as "Huff".

   In 1969 the Japanese calculator company Busicom asked Intel to build a set of custom chips. Ted Hoff suggested a simpler plan: one general-purpose programmable processor chip. Together with **Federico Faggin** (who did the chip design), **Stanley Mazor** and Busicom's **Masatoshi Shima**, Intel produced the 4-bit 4004 in November 1971.

   **Why the other options are wrong**

   - **(b) Herman H. Goldstine:** worked on the ENIAC and with von Neumann on early stored-program computers, not on the microprocessor.
   - **(c) Joseph Jacquard:** invented the Jacquard loom (1804) that used punched cards.
   - **(d) all of them:** wrong, because only Hoff is credited.

   **Remember for the exam**

   | Chip | Year | Bits |
   |---|---|---|
   | Intel 4004 | 1971 | 4-bit (first microprocessor) |
   | Intel 8008 | 1972 | 8-bit |
   | Intel 8080 | 1974 | 8-bit |
   | Intel 8085 | 1976 | 8-bit |
   | Intel 8086 | 1978 | 16-bit |
   | Intel 80386 | 1985 | 32-bit |

   - Intel founders: Robert Noyce and Gordon Moore (1968).

   </blockquote>
   </details>

87. **The ALU of a computer responds to the commands coming from** *[nipu bhai mcq 717]*  
   (a) primary memory  
   (b) control section  
   (c) external memory  
   (d) cache memory

   answer: b — control section  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) control section.** The control unit decodes each instruction and sends control signals that tell the ALU which operation to perform and when.

   Inside the CPU, the **control unit (CU)** reads the instruction in the instruction register, works out what it means, and then issues signals such as "add", "subtract" or "AND" to the ALU. It also tells the registers when to put their values on the ALU inputs and where to store the result. The ALU itself makes no decisions about *which* operation to do — it simply follows the CU's commands.

   **Why the other options are wrong**

   - **(a) primary memory:** supplies instructions and data, but does not command the ALU.
   - **(c) external memory:** secondary storage (disk) is even further away and never controls the ALU.
   - **(d) cache memory:** a fast copy of memory data; it only supplies data.

   **Remember for the exam**

   | Control unit type | How signals are made | Key point |
   |---|---|---|
   | Hardwired | Fixed logic gates, decoders, flip-flops | Faster; hard to change; used in RISC |
   | Microprogrammed | Microinstructions stored in a control memory | Flexible, easier to change; slower; used in CISC |

   - The CU is the "brain's manager"; the ALU is the "calculator".

   </blockquote>
   </details>

88. **The basic architecture of computer was developed by** *[nipu bhai mcq 711]*  
   (a) John Von Neumann  
   (b) Charles Babbage  
   (c) Blaise Pascal  
   (d) Garden Moore

   answer: a — John Von Neumann  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) John Von Neumann.** In 1945 John von Neumann described the *stored-program* design, in which instructions and data are kept in the same memory; nearly every modern computer still follows this basic architecture.

   The **von Neumann architecture** was set out in his 1945 paper *First Draft of a Report on the EDVAC*. Its main ideas are:

   - A **CPU** made of an ALU, a control unit and registers.
   - A single **memory** that stores both the program and the data (the *stored-program concept*).
   - **Input/output** units, and one shared path (bus) between CPU and memory.
   - Instructions are fetched and executed **one after another**.

   ![Von Neumann architecture block diagram: a CPU with operational registers, program counter, ALU and control unit, connected to one main memory system by an address path and a shared data/instruction path, plus an input/output system](images/microprocessor-and-computer-architecture-von-neumann-architecture.png)
   *Figure: Von Neumann architecture — one memory holds both data and instructions. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) Charles Babbage:** designed the mechanical Difference Engine and Analytical Engine; called the "father of the computer".
   - **(c) Blaise Pascal:** built the Pascaline, an early mechanical adding machine (1642).
   - **(d) Gordon Moore:** Intel co-founder, known for **Moore's Law** (transistor count doubles about every two years).

   **Remember for the exam**

   - **Von Neumann bottleneck:** the single shared bus limits speed because instructions and data cannot be fetched together.
   - **Harvard architecture:** separate memories and buses for instructions and data (no such bottleneck).
   - EDVAC was a stored-program computer; ENIAC (1946) originally was not.

   </blockquote>
   </details>

## Memory Hierarchy (75)

1. **Non-volatility is an important advantage of** *[nipu bhai mcq 224]*  
   (a) CCD's  
   (b) RAM  
   (c) PROM  
   (d) EPROM

   answer: c — PROM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) PROM.** PROM keeps its stored data when power is switched off, so non-volatility is one of its key advantages. Note that EPROM (option d) is non-volatile too, so the question really has two correct options; the book's key is PROM.

   *Volatile* memory loses its contents when power goes off; *non-volatile* memory keeps them.

   - **PROM** (Programmable Read-Only Memory) is written once by the user with a special programmer, by blowing tiny fuses. After that the data stays permanently, power or no power.
   - **EPROM** (Erasable PROM) is also non-volatile; it can be erased with ultraviolet light and programmed again.

   **Why the other options are wrong**

   - **(a) CCDs** (Charge-Coupled Devices): store data as electric charge that leaks away, so they are volatile and need constant refreshing/shifting.
   - **(b) RAM:** both SRAM and DRAM lose their contents when power is removed.
   - **(d) EPROM:** also non-volatile, so not really wrong; it is simply not the book's key.

   **Remember for the exam**

   | Memory | Volatile? | How it is written / erased |
   |---|---|---|
   | SRAM, DRAM | Yes | Read/write freely; DRAM needs refresh |
   | ROM (mask ROM) | No | Written at the factory |
   | PROM | No | Programmed once (fuses) |
   | EPROM | No | Erased by UV light (quartz window) |
   | EEPROM | No | Erased electrically, byte by byte |
   | Flash | No | Erased electrically, block by block |

   </blockquote>
   </details>

2. **Which of the following memory medium is not used as main memory system?** *[nipu bhai mcq 224], [nipu bhai mcq 712]*  
   (a) Magnetic core  
   (b) Semiconductor  
   (c) Magnetic tape  
   (d) Both (a) and (c)

   answer: c — Magnetic tape  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Magnetic tape.** Magnetic tape is a slow, *sequential-access* storage medium, so it is used only for backup and archives, never as main memory.

   **Main memory** must let the CPU reach any location directly and quickly — this is called **random access**. Tape cannot do this: to reach data in the middle, the drive must wind past everything before it, just like a cassette. That makes it far too slow for main memory.

   The other two media in the options *have* been main memory:

   - **Magnetic core memory** (tiny magnetised rings) was the main memory of most computers from the mid-1950s to the 1970s.
   - **Semiconductor memory** (DRAM/SRAM chips) is today's main memory.

   ![Memory hierarchy pyramid from top to bottom: CPU registers, cache memory (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape; cost per bit rises toward the top while capacity and access time rise toward the bottom](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy — magnetic tape is at the slowest, cheapest bottom level. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Magnetic core:** was used as main memory in early computers.
   - **(b) Semiconductor:** is the main memory of modern computers.
   - **(d) Both (a) and (c):** wrong, because magnetic core *was* used as main memory.

   **Remember for the exam**

   - Access methods: **random** (RAM, ROM), **sequential** (tape), **direct/semi-random** (disk), **associative** (cache tags).
   - Moving down the hierarchy: capacity ↑, access time ↑, cost per bit ↓.
   - Tape is used for backup and archiving because it is cheap per byte.

   </blockquote>
   </details>

3. **EE-ROM is** *[nipu bhai mcq 224]*  
   (a) Electrically erasable  
   (b) Easily erasable  
   (c) Non-erasable  
   (d) Effective erasable

   answer: a — Electrically erasable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Electrically erasable.** EE-ROM (EEPROM) stands for **Electrically Erasable Programmable Read-Only Memory**.

   EEPROM is a *non-volatile* memory, which means it keeps its data even when the power is off. Its special feature is how it is erased: you apply an electrical voltage to the chip, and the data is cleared. You do not need to take the chip out of the circuit or shine light on it. EEPROM can also erase and rewrite one byte at a time. Inside, each bit is stored as charge on a *floating-gate MOSFET* (a transistor whose extra gate is fully covered by insulator, so the charge stays trapped).

   **Why the other options are wrong:**
   - **(b) Easily erasable** – "E" here is not "easily"; it is "electrically".
   - **(c) Non-erasable** – that describes a mask ROM or a PROM, not EEPROM.
   - **(d) Effective erasable** – not a real expansion of the term.

   **Remember for the exam:**

   | Memory | Full form | How it is written / erased |
   |---|---|---|
   | ROM (mask ROM) | Read-Only Memory | written at the factory; cannot be erased |
   | PROM | Programmable ROM | written once by the user (fuses blown); cannot be erased |
   | EPROM | Erasable PROM | erased by **ultraviolet (UV) light**, whole chip at once |
   | EEPROM / E²PROM | Electrically Erasable PROM | erased **electrically**, byte by byte |
   | Flash | a type of EEPROM | erased electrically, **block by block** (faster) |

   - All ROM types are non-volatile.
   - BIOS chips on old PCs used EPROM; modern ones use flash.

   </blockquote>
   </details>

4. **EPROM consist of** *[nipu bhai mcq 224]*  
   (a) Bipolar transistors  
   (b) MOSFETs  
   (c) UJTS  
   (d) Diodes

   answer: b — MOSFETs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) MOSFETs.** Each cell of an EPROM is a special **floating-gate MOSFET**.

   A MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor) is the basic transistor used in modern chips. In an EPROM cell, the MOSFET has an extra gate called the *floating gate*. It sits between the normal control gate and the channel and is fully covered by silicon dioxide (an insulator).

   - **Programming (writing):** a high voltage pushes electrons onto the floating gate. They get trapped there, so the cell keeps its bit even without power.
   - **Erasing:** strong ultraviolet (UV) light through the quartz window on top of the chip gives the trapped electrons enough energy to leave. The whole chip is erased at once.

   **Why the other options are wrong:**
   - **(a) Bipolar transistors** – these were used in some old PROMs (fuse type) and fast logic, but not in UV-erasable EPROM cells.
   - **(c) UJTs** – a unijunction transistor is used in oscillators and triggering circuits, not memory cells.
   - **(d) Diodes** – diodes were used in very old diode-matrix ROMs, not EPROM.

   **Remember for the exam:**
   - EPROM was invented by Dov Frohman at Intel in 1971.
   - EPROM chip has a **quartz window**; erasing takes several minutes under a UV lamp.
   - EPROM must usually be removed from the circuit to erase; EEPROM does not.
   - The same floating-gate MOSFET idea is used in **EPROM, EEPROM and flash memory**.
   - Each erase cycle damages the oxide a little, so an EPROM survives only a limited number of erase cycles (around thousands).

   </blockquote>
   </details>

5. **Which of the following memories has the shortest access time?** *[nipu bhai mcq 224]*  
   (a) Cache memory  
   (b) Magnetic bubble  
   (c) Magnetic core memory  
   (d) RAM

   answer: a — Cache memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Cache memory.** Cache is built from fast SRAM placed very close to the CPU, so it has the shortest access time of these four.

   *Access time* is the time from asking the memory for a word until that word is available. Cache memory is a small, very fast memory that sits between the CPU and main memory. It is made of SRAM (static RAM), which needs no refresh and switches very quickly, so it answers in a few nanoseconds.

   **Why the other options are slower:**
   - **(b) Magnetic bubble memory** – an old non-volatile memory that moves tiny magnetic "bubbles" in a thin film. It works serially, so access takes milliseconds. It is the slowest here.
   - **(c) Magnetic core memory** – the main memory of 1950s–70s computers, built from small ferrite rings. Access took around a microsecond, much slower than semiconductor memory.
   - **(d) RAM** – normal main memory is DRAM. It is fast, but slower than cache (tens of nanoseconds).

   **Remember for the exam:**
   - Speed order (fastest first): **Registers > Cache > Main memory (RAM) > Magnetic disk > Optical disk > Magnetic tape.**
   - Cache = SRAM; main memory = DRAM.
   - If "registers" is one of the options, registers win; if not, cache wins.
   - Magnetic core memory was non-volatile; magnetic bubble memory was also non-volatile but slow.

   </blockquote>
   </details>

6. **Semiconductor memory is** *[nipu bhai mcq 225]*  
   (a) Somewhat slower than magnetic core memory  
   (b) A volatile memory  
   (c) Somewhat larger than the magnetic core memory  
   (d) None of these

   answer: b — A volatile memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A volatile memory.** Semiconductor RAM (SRAM and DRAM) loses everything stored in it when the power goes off, so it is volatile.

   *Semiconductor memory* is memory built from transistors (and capacitors) on a silicon chip. It replaced the older *magnetic core memory*, which stored bits as the magnetisation of tiny ferrite rings. The key differences:

   - Semiconductor RAM is **faster** than core memory.
   - It is **smaller** and denser (many more bits fit in the same space).
   - It is **cheaper** per bit and uses less power.
   - But it is **volatile**: SRAM loses its data when power is removed, and DRAM loses it even faster if it is not refreshed. Core memory was non-volatile.

   **Why the other options are wrong:**
   - **(a) Slower than core memory** – false; semiconductor memory is much faster.
   - **(c) Larger than core memory** – false; it is far smaller in physical size for the same capacity.
   - **(d) None of these** – wrong, because (b) is correct.

   Note: semiconductor ROM, EPROM and flash are non-volatile, but in this classic question "semiconductor memory" means semiconductor RAM, which is volatile.

   **Remember for the exam:**

   | Memory | Volatile? |
   |---|---|
   | SRAM, DRAM (RAM) | Yes |
   | ROM, PROM, EPROM, EEPROM, Flash | No |
   | Magnetic core, magnetic disk, tape | No |
   | Registers, cache | Yes |

   </blockquote>
   </details>

7. **What is the primary purpose of a cache memory?** *[nipu bhai mcq 243]*  
   (a) Store large amounts of data  
   (b) Store frequently accessed data to speed up processing  
   (c) Store programs  
   (d) Store permanent data

   answer: b — Store frequently accessed data to speed up processing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Store frequently accessed data to speed up processing.** Cache keeps copies of the data and instructions the CPU uses most often, right next to the CPU, so the CPU does not have to wait for slow main memory.

   Main memory (RAM) is much slower than the CPU. If the CPU had to go to RAM for every word, it would sit idle most of the time. Cache memory solves this. It is a small, very fast memory (made of SRAM) placed between the CPU and RAM. When the CPU needs a word, it first looks in the cache:
   - **Cache hit** – the word is in the cache, so it is returned quickly.
   - **Cache miss** – the word is not there, so it is fetched from RAM and a copy is kept in the cache for next time.

   Cache works because programs show *locality of reference*: they reuse the same data soon (temporal locality) and use nearby data soon (spatial locality).

   ![CPU chip with L1 and L2 cache inside each core and a shared L3 cache, above RAM and mass storage, with bandwidth increasing upward and latency and capacity increasing downward](images/microprocessor-and-computer-architecture-cache-levels-l1-l2-l3.webp)
   *Figure: Cache levels L1, L2 and L3 between the CPU core and RAM. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Store large amounts of data** – cache is small; large storage is the job of RAM and disk.
   - **(c) Store programs** – programs are kept on disk and loaded into RAM; cache only holds copies of the parts in use.
   - **(d) Store permanent data** – cache is volatile; permanent storage is secondary memory.

   **Remember for the exam:**
   - L1 cache: inside each core, smallest and fastest. L2: larger. L3: largest, shared by all cores.
   - Hit ratio = hits ÷ total memory accesses.
   - Cache reduces the **average (effective) memory access time**.
   - Cache is managed by **hardware**, so it is invisible (transparent) to the programmer.

   </blockquote>
   </details>

8. **Cache memory** *[nipu bhai mcq 244]*  
   (a) Has greater capacity than RAM  
   (b) Is faster to access than CPU registers  
   (c) is permanent storage  
   (d) Faster to access than RAM

   answer: d — Faster to access than RAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Faster to access than RAM.** Cache sits between the CPU registers and RAM in the memory hierarchy: it is faster than RAM but slower than registers.

   Cache memory is a small, fast memory built from SRAM (static RAM). Main memory (RAM) is built from DRAM (dynamic RAM), which is slower because each bit is stored as charge on a capacitor that must be sensed and refreshed. Because the cache is made of faster cells and is placed on the CPU chip, its access time is only a few nanoseconds, while RAM needs tens of nanoseconds.

   **Why the other options are wrong:**
   - **(a) Greater capacity than RAM** – false. Cache is measured in KB or a few MB; RAM is measured in GB.
   - **(b) Faster than CPU registers** – false. Registers are inside the CPU and are the fastest storage of all.
   - **(c) Permanent storage** – false. Cache is volatile; it loses its contents when power goes off.

   **Remember for the exam:**

   | Level | Speed | Size | Cost per bit | Volatile? |
   |---|---|---|---|---|
   | Registers | fastest | bytes | highest | yes |
   | Cache (SRAM) | very fast | KB–MB | high | yes |
   | Main memory (DRAM) | medium | GB | medium | yes |
   | Secondary (disk/SSD) | slow | hundreds of GB–TB | low | no |

   - Going down the hierarchy: size goes up, speed goes down, cost per bit goes down.

   </blockquote>
   </details>

9. **Which of the following lists memory types from highest to lowest access speed?** *[nipu bhai mcq 244]*  
   (a) Secondary storage, main memory, cache, registers  
   (b) Registers, cache, secondary storage, main memory  
   (c) Registers, cache, main memory, secondary storage  
   (d) Cache, registers, main memory, secondary storage

   answer: c — Registers, cache, main memory, secondary storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Registers, cache, main memory, secondary storage.** This is the memory hierarchy from top (fastest) to bottom (slowest).

   The *memory hierarchy* arranges storage in levels. The top levels are very fast, very small and costly per bit. The bottom levels are slow but large and cheap. The CPU works mostly with the top levels and moves data up only when it needs it.

   - **Registers** – inside the CPU; access in a fraction of a nanosecond.
   - **Cache (SRAM)** – on the CPU chip; a few nanoseconds.
   - **Main memory (DRAM)** – tens of nanoseconds.
   - **Secondary storage (disk, SSD)** – microseconds to milliseconds.

   ![Memory hierarchy pyramid with CPU registers at level 0 on top, then cache memory (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape at the bottom; cost per bit increases upward while capacity and access time increase downward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy design. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a)** lists the order from **slowest to fastest** – the reverse of what is asked.
   - **(b)** puts secondary storage above main memory – disk is slower than RAM.
   - **(d)** puts cache above registers – registers are faster than cache.

   **Remember for the exam:**
   - Moving **down** the pyramid: capacity ↑, access time ↑, cost per bit ↓.
   - Moving **up** the pyramid: speed ↑, cost per bit ↑, frequency of CPU access ↑.
   - Registers, cache and RAM are **volatile**; disk, optical disk and tape are **non-volatile**.
   - Full order: Registers → Cache → Main memory → Magnetic disk → Optical disk → Magnetic tape.

   </blockquote>
   </details>

10. **Which of the following statements is false about dynamic RAM?** *[nipu bhai mcq 244]*  
   (a) Power consumption of dynamic RAMS is more than that of static RAMS.  
   (b) Gate density of dynamic RAMs is higher than that of static RAMS.  
   (c) Dynamic RAMs require a memory refresh cycle after each memory read cycle.  
   (d) Main memory of a general purpose computer system is usually built using dynamic RAMs.

   answer: a — Power consumption of dynamic RAMS is more than that of static RAMS.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Power consumption of dynamic RAMs is more than that of static RAMs.** Standard textbooks (for example Morris Mano) say DRAM offers **reduced** power consumption and larger capacity per chip, so statement (a) is the false one.

   *DRAM (dynamic RAM)* stores each bit as charge on a tiny capacitor, with one transistor acting as a switch (1T1C cell). *SRAM (static RAM)* stores each bit in a latch made of about six transistors. This difference explains the other statements:

   - **(b) is true** – one transistor + one capacitor per bit is far smaller than six transistors, so DRAM has much higher density (more bits per chip).
   - **(c) is true** – reading a DRAM cell is *destructive*: sensing the small charge drains the capacitor, so the value must be written back (restored) after each read. DRAM also needs periodic refresh because the charge leaks away.
   - **(d) is true** – because DRAM is dense and cheap, main memory of general-purpose computers is built from DRAM.

   Some web pages say DRAM uses more power because of refresh; the classic answer for this question still treats (a) as false, because an SRAM cell has more transistors drawing current per bit.

   ![Side-by-side comparison: SRAM uses 6 transistors per bit, has faster access, needs no refresh and is used in cache; DRAM uses 1 transistor and 1 capacitor per bit, is slower, needs periodic refresh and is used in main memory](images/microprocessor-and-computer-architecture-sram-vs-dram.webp)
   *Figure: SRAM vs DRAM. Source: GeeksforGeeks.*

   **Remember for the exam:**

   | Feature | SRAM | DRAM |
   |---|---|---|
   | Cell | flip-flop / latch (~6 transistors) | 1 transistor + 1 capacitor |
   | Refresh needed? | No | Yes |
   | Speed | Faster | Slower |
   | Density | Low | High |
   | Cost per bit | High | Low |
   | Used for | Cache | Main memory |

   </blockquote>
   </details>

11. **More than one words are put in one cache block to** *[nipu bhai mcq 244]*  
   (a) exploit the temporal locality of reference in a program  
   (b) exploit the spatial locality of reference in program  
   (c) reduce the miss penalty  
   (d) None of the above

   answer: b — exploit the spatial locality of reference in program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) exploit the spatial locality of reference in program.** When one word is needed, the whole block with its neighbouring words is brought into the cache, because the program is likely to use those nearby words next.

   *Locality of reference* means a program does not use memory randomly. It has two forms:
   - **Temporal locality** (locality in time) – a word used now will probably be used again soon. Example: a loop counter `i`.
   - **Spatial locality** (locality in space) – if a word is used, words at nearby addresses will probably be used soon. Example: walking through an array `a[0], a[1], a[2] ...`, or executing instructions one after another.

   A *cache block* (or line) holds several consecutive words. On a miss, the whole block is copied from main memory. If the program then reads the next array element, it is already in the cache – a hit. This gain comes from spatial locality.

   **Why the other options are wrong:**
   - **(a) Temporal locality** – temporal locality is exploited simply by keeping a recently used word in the cache; it does not need more than one word per block.
   - **(c) Reduce the miss penalty** – a bigger block actually *increases* the miss penalty, because more words must be transferred on each miss.
   - **(d) None of the above** – wrong, since (b) is correct.

   **Remember for the exam:**
   - Larger block → better use of spatial locality → fewer misses, **up to a point**.
   - Too large a block → fewer blocks fit in the cache → more conflict/capacity misses, and higher miss penalty.
   - Keeping recently used blocks (LRU replacement) → exploits temporal locality.
   - This is GATE CS 2001 question; answer (b).

   </blockquote>
   </details>

12. **Which of the following is not a form of main memory?** *[nipu bhai mcq 245]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Translation look-aside buffer

   answer: c — Instruction opcode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Instruction opcode.** An opcode is a part of an instruction (a bit pattern that names the operation), not a place where data is stored, so it is not a form of memory.

   An *opcode* (operation code) is the field of a machine instruction that tells the CPU what to do – for example ADD, LOAD or JUMP. It is information, not storage hardware.

   The other three are all storage elements:
   - **(a) Instruction cache** – a small, fast cache that holds recently fetched instructions (part of L1 cache). It is memory.
   - **(b) Instruction register (IR)** – a CPU register that holds the instruction currently being decoded and executed. Registers are the fastest memory.
   - **(d) Translation look-aside buffer (TLB)** – a small, fast cache that stores recent page-number → frame-number translations used in virtual memory. It is memory.

   **Remember for the exam:**
   - An instruction = **opcode** (what to do) + **operand/address** fields (on what data).
   - Key CPU registers: **PC** (address of next instruction), **IR** (current instruction), **MAR** (memory address register), **MDR/MBR** (memory data/buffer register), **AC** (accumulator).
   - L1 cache is often split into an **instruction cache (I-cache)** and a **data cache (D-cache)** – this split is a Harvard-style idea.
   - TLB = a cache for the page table.
   - This is GATE CS 2002 question; answer (c).

   </blockquote>
   </details>

13. **A 32-bit address bus allows access to a memory of capacity** *[nipu bhai mcq 245]*  
   (a) 64 MB  
   (b) 16 MB  
   (c) 1 GB  
   (d) 4 GB

   answer: d — 4 GB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4 GB.** A 32-bit address bus can form $2^{32}$ different addresses, and with one byte per address that is 4 GB.

   The *address bus* carries the address of the memory location the CPU wants. Each wire carries one bit, so $n$ wires can form $2^n$ different addresses.

   **Step 1:** Number of addresses = $2^{32}$.

   **Step 2:** Split the power: $2^{32} = 2^{2} \times 2^{30}$.

   **Step 3:** $2^{30}$ bytes = 1 GB, so $2^{32}$ bytes = $4 \times 1$ GB = **4 GB** (memory is byte-addressable, one byte per address).

   **Why the other options are wrong:**
   - **(a) 64 MB** = $2^{26}$ bytes → needs only a 26-bit address.
   - **(b) 16 MB** = $2^{24}$ bytes → needs a 24-bit address (like the Intel 80286).
   - **(c) 1 GB** = $2^{30}$ bytes → needs a 30-bit address.

   **Remember for the exam:**

   | Address bits | Addressable memory | Example |
   |---|---|---|
   | 16 | 64 KB | Intel 8085 |
   | 20 | 1 MB | Intel 8086 |
   | 24 | 16 MB | Intel 80286 |
   | 32 | 4 GB | Intel 80386 / 32-bit OS |
   | 36 | 64 GB | PAE |
   | 64 | 16 EB (theoretical) | 64-bit CPUs |

   - $2^{10}$ = 1 K, $2^{20}$ = 1 M, $2^{30}$ = 1 G, $2^{40}$ = 1 T.
   - Memory size = $2^{\text{address bits}} \times$ word size. The **data bus** width decides how many bits move at once, not the capacity.

   </blockquote>
   </details>

14. **Cache memory enhances** *[nipu bhai mcq 245]*  
   (a) Memory capacity  
   (b) Memory access time  
   (c) Effective memory access time  
   (d) Secondary storage access time

   answer: c — Effective memory access time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Effective memory access time.** Cache does not make RAM itself faster; it lowers the *average* (effective) time the CPU waits for memory.

   When the CPU asks for a word, it checks the cache first. A *hit* is served in a few nanoseconds; only a *miss* goes to the slower main memory. So the time the CPU sees is an average of fast hits and slow misses. This average is called the **effective (or average) memory access time**:

   $T_{eff} = h \times T_c + (1 - h) \times T_m$

   where $h$ = hit ratio, $T_c$ = cache access time, $T_m$ = main memory access time.

   Example: $T_c$ = 10 ns, $T_m$ = 300 ns, $h$ = 0.9 → $T_{eff}$ = 0.9 × 10 + 0.1 × 300 = 9 + 30 = **39 ns**, far better than 300 ns without a cache.

   **Why the other options are wrong:**
   - **(a) Memory capacity** – cache only holds copies of RAM data; it adds no usable capacity.
   - **(b) Memory access time** – the access time of the RAM chips stays the same. Only the overall average improves, so (c) is the precise answer.
   - **(d) Secondary storage access time** – that is improved by a *disk cache/buffer*, not by CPU cache memory.

   **Remember for the exam:**
   - Hit ratio $h$ = hits ÷ total accesses; miss ratio = $1 - h$.
   - Higher hit ratio → effective time closer to cache time.
   - Some books use $T_{eff} = h T_c + (1-h)(T_c + T_m)$ when the cache is checked first on every miss (hierarchical access).
   - Virtual memory increases the *apparent* memory capacity; cache improves *speed*.

   </blockquote>
   </details>

15. **Which of the following statements is false with regard to fully associative and direct mapped cache organizations?** *[nipu bhai mcq 245]*  
   (a) Direct mapped caches do not need a cache block replacement policy, whereas fully associative caches do.  
   (b) In a fully associative cache, the full address is stored alongside the data block.  
   (c) A direct mapped cache is organized according to an 'index', and the 'tag' part of the memory address is stored alongside the data block.  
   (d) Direct mapped caches may produce more misses if programs refer to memory words that occupy a single tag value.

   answer: d — Direct mapped caches may produce more misses if programs refer to memory words that occupy a single tag value.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d)** is the false statement. In a direct mapped cache, misses come from **different** memory blocks that share the same **index** (cache line), not from words that share a single tag value.

   *Cache mapping* decides where a block of main memory can be placed in the cache.
   - **Direct mapping** – each memory block can go to exactly **one** line: line = block number mod number of lines. The address is split into **tag | index (line) | word offset**. Only the tag is stored with the data.
   - **Fully associative mapping** – a block can go to **any** line. There is no index, so the whole block address (address minus the word offset) is stored as the tag, and all tags are compared in parallel.

   ![Direct mapped cache: each line holds a valid bit, tag and data block, and main memory block X maps only to cache line X mod N](images/microprocessor-and-computer-architecture-direct-mapped-cache.webp)
   *Figure: Direct mapping. Source: GeeksforGeeks.*

   ![Fully associative cache: one set with lines 0 to n-1, each holding valid bit, tag and data block, and a main memory block can map to any available cache line](images/microprocessor-and-computer-architecture-fully-associative-cache.webp)
   *Figure: Fully associative mapping. Source: GeeksforGeeks.*

   **Checking each statement:**
   - **(a) True** – in direct mapping there is only one possible line, so no choice is needed; fully associative caches need a replacement policy such as LRU or FIFO.
   - **(b) True** – fully associative cache stores the full block address as the tag.
   - **(c) True** – direct mapped cache is organised by index, and the tag is stored with each block.
   - **(d) False** – words with the *same* tag and different indexes go to different lines and do not clash. Conflict misses happen when blocks with **different tags but the same index** are used alternately.

   **Remember for the exam:**

   | Mapping | Where a block can go | Replacement policy? | Hardware cost | Conflict misses |
   |---|---|---|---|---|
   | Direct | one fixed line | not needed | lowest | most |
   | Set-associative (k-way) | any line in one set | needed | medium | fewer |
   | Fully associative | any line | needed | highest | none |

   </blockquote>
   </details>

16. **The minimum time delay between the initiations of two independent memory operations is called** *[nipu bhai mcq 246]*  
   (a) Access time  
   (b) Cycle time  
   (c) Transfer rate  
   (d) Latency time

   answer: b — Cycle time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Cycle time.** Memory cycle time is the minimum gap between the start of one memory operation and the start of the next independent operation.

   Two timing terms are often confused:
   - **Access time** – the time from starting a read until the data is available. It measures one operation.
   - **Cycle time** – the access time **plus** the recovery time the memory needs before it can accept a new request. So the next read or write cannot start before one cycle time has passed.

   Cycle time is always greater than or equal to access time. For DRAM the gap is large: after a read, the destroyed charge must be written back and the bit lines precharged, so cycle time is often about twice the access time.

   **Why the other options are wrong:**
   - **(a) Access time** – it ends when the data arrives; it does not include the recovery time before the next operation.
   - **(c) Transfer rate** – the amount of data moved per second (e.g. MB/s), not a delay.
   - **(d) Latency time** – the waiting delay before data starts to arrive (for disks, the rotational delay); it is not the gap between two operations.

   **Remember for the exam:**
   - Cycle time = access time + recovery (precharge) time.
   - Memory bandwidth (transfer rate) ≈ word size ÷ cycle time.
   - For a disk: access time = seek time + rotational latency + transfer time.
   - SRAM: cycle time ≈ access time; DRAM: cycle time > access time.

   </blockquote>
   </details>

17. **A computer system has 4 K-word cache organized in a block-set-associative manner, with 4 blocks per set, 64 words per block. Memory is word addressable. The number of bits in the SET and WORD fields of the main memory address format is** *[nipu bhai mcq 246], [nipu bhai mcq 572]*  
   (a) 15, 4  
   (b) 6, 4  
   (c) 7, 6  
   (d) 4, 6

   answer: d — 4, 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4, 6.** The cache has 16 sets, so SET needs 4 bits; each block has 64 words, so WORD needs 6 bits.

   In *set-associative mapping*, the cache lines are grouped into **sets**. A memory block goes to exactly one set (set = block number mod number of sets) but can sit in any line inside that set. The address is split into **TAG | SET | WORD**.

   **Step 1 – blocks in the cache:** cache size ÷ block size = 4096 words ÷ 64 words = **64 blocks (lines)**.

   **Step 2 – number of sets:** 64 blocks ÷ 4 blocks per set = **16 sets**.

   **Step 3 – SET field:** $\log_2 16$ = **4 bits**.

   **Step 4 – WORD field:** 64 words per block → $\log_2 64$ = **6 bits** (memory is word addressable).

   So the answer is SET = 4, WORD = 6.

   ![Set-associative cache: lines are grouped into sets, each line holds valid bit, tag and data block, and a main memory block maps to any available line within one specific set](images/microprocessor-and-computer-architecture-set-associative-cache.webp)
   *Figure: Set-associative mapping. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 15, 4** and **(b) 6, 4** – a 64-word block needs 6 WORD bits, not 4. Also 6 SET bits would mean 64 sets, which is the direct-mapped (1-way) case.
   - **(c) 7, 6** – the WORD field is right, but 7 SET bits means 128 sets, more than the cache has blocks.

   **Remember for the exam:**
   - Lines = cache size ÷ block size.
   - Sets = lines ÷ associativity (k).
   - Direct mapping: TAG | LINE | WORD. Fully associative: TAG | WORD.
   - TAG bits = total address bits − SET bits − WORD bits.
   - This is GATE CS 1995 question; answer (d).

   </blockquote>
   </details>

18. **According to temporal locality, processes are likely to reference pages that ——** *[nipu bhai mcq 246]*  
   (a) Have been referenced recently  
   (b) Are located at address near recently referenced pages in memory  
   (c) Have been preloaded into memory  
   (d) None of these

   answer: a — Have been referenced recently  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Have been referenced recently.** Temporal locality is *locality in time*: a page or word that was used recently is likely to be used again soon.

   Programs reuse the same things over and over. A loop runs the same instructions many times. A counter variable and a running total are read and written on every pass. So whatever was touched a moment ago will probably be touched again. This is **temporal locality**.

   Caches, TLBs and page-replacement policies take advantage of it by keeping recently used items in fast memory. For example, the **LRU (Least Recently Used)** policy throws out the page that has not been used for the longest time, because temporal locality says it is the least likely to be needed.

   **Why the other options are wrong:**
   - **(b) Located near recently referenced pages** – that describes **spatial locality** (locality in space), not temporal.
   - **(c) Preloaded into memory** – preloading (prepaging) is a policy, not a locality property.
   - **(d) None of these** – wrong, since (a) is correct.

   **Remember for the exam:**

   | Locality type | Meaning | Example | Exploited by |
   |---|---|---|---|
   | Temporal | same item used again soon | loop counter, loop body | keeping recent items, LRU |
   | Spatial | nearby items used soon | array elements, sequential code | larger blocks/pages, prefetching |

   - Locality of reference is the reason caches and virtual memory work at all.
   - The *working set* of a process is the set of pages it used in the recent window – built on temporal locality.

   </blockquote>
   </details>

19. **In caching system, the memory reference made in any short time interval tend to use only a small fraction of the total memory is called ——** *[nipu bhai mcq 246]*  
   (a) Checker boarding  
   (b) Locality principle  
   (c) Memory interleaving  
   (d) None of these

   answer: b — Locality principle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Locality principle.** In any short time interval, a program uses only a small part of its total memory; this is the *principle of locality of reference*.

   A running program does not jump across its whole memory randomly. For a while it stays inside one loop, one function and a few arrays. So the set of addresses it touches in a short window is small. This behaviour is called **locality of reference** (or the locality principle). It is the reason a small cache can serve most memory requests: if that small active part is copied into the cache, most accesses become hits.

   **Why the other options are wrong:**
   - **(a) Checker boarding** – another name for *external fragmentation*: free memory broken into many small scattered holes. It has nothing to do with access patterns.
   - **(c) Memory interleaving** – splitting memory into several modules (banks) so that consecutive addresses fall in different banks and can be accessed in parallel, which raises bandwidth.
   - **(d) None of these** – wrong, since (b) is correct.

   **Remember for the exam:**
   - Two kinds of locality: **temporal** (same item again soon) and **spatial** (nearby item soon).
   - Locality is the basis of **cache memory, virtual memory, TLB and the working-set model**.
   - Good locality → high hit ratio → low effective access time.
   - Checkerboarding = external fragmentation; fixed by **compaction** or paging.

   </blockquote>
   </details>

20. **Which of the following is the fastest memory in a microprocessor system?** *[nipu bhai mcq 278]*  
   (a) Cache  
   (b) RAM  
   (c) ROM  
   (d) Hard disk

   answer: a — Cache  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Cache.** Among the listed options, cache is the fastest memory in a microprocessor system.

   Cache is a small SRAM memory on (or very near) the CPU chip. It stores copies of the most used instructions and data, so the CPU can get them in a few nanoseconds instead of waiting for main memory. CPU registers are even faster, but they are not given as an option here.

   **Why the other options are slower:**
   - **(b) RAM** – main memory, built from DRAM; tens of nanoseconds per access.
   - **(c) ROM** – non-volatile memory holding firmware (BIOS/boot code); usually slower than RAM.
   - **(d) Hard disk** – mechanical secondary storage; milliseconds per access, the slowest here.

   **Remember for the exam:**
   - Fastest to slowest: **Registers > Cache (L1 > L2 > L3) > RAM > SSD > Hard disk > Optical disk > Tape.**
   - If "registers" is in the options, choose registers. If not, choose cache.
   - Cache uses SRAM; RAM uses DRAM.
   - ROM is non-volatile; RAM and cache are volatile.

   </blockquote>
   </details>

21. **The page table cache is also known as ___** *[nipu bhai mcq 279]*  
   (a) page table storage  
   (b) storage buffer  
   (c) translation look aside buffer  
   (d) all of the mentioned

   answer: c — translation look aside buffer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) translation look aside buffer.** The TLB is a small, fast hardware cache that stores recently used page-table entries.

   In paging, every logical address has a *page number* (p) and an *offset* (d). The page table, kept in main memory, maps each page number to a *frame number* (f). Without help, every memory access would need **two** RAM accesses: one to read the page table and one to read the data. The **TLB (Translation Look-aside Buffer)** fixes this by caching recent page → frame translations inside the MMU.

   - **TLB hit** – the frame number is found in the TLB, so only one memory access is needed.
   - **TLB miss** – the page table in memory is read, and the entry is added to the TLB.

   ![Paging with a TLB: the CPU's logical address has page number p and offset d; if the page is in the TLB (hit) the frame number f is taken from it, otherwise (miss) the page table in memory is read; f and d form the physical address](images/microprocessor-and-computer-architecture-tlb-paging.webp)
   *Figure: Address translation using a TLB. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Page table storage** – that is where the page table itself lives (main memory), not its cache.
   - **(b) Storage buffer** – a vague, generic term, not the name of this cache.
   - **(d) All of the mentioned** – wrong, since only (c) is correct.

   **Remember for the exam:**
   - TLB is an **associative memory** (searched in parallel by key).
   - Effective access time with TLB: $EAT = h(t + m) + (1-h)(t + 2m)$, where $h$ = TLB hit ratio, $t$ = TLB time, $m$ = memory time.
   - The **PTBR** (page table base register) points to the page table in memory.
   - TLB is often flushed on a context switch unless entries carry an ASID (address-space ID).

   </blockquote>
   </details>

22. **The small extremely fast, RAM's all called as ______** *[nipu bhai mcq 267]*  
   (a) Heaps  
   (b) Accumulators  
   (c) Stacks  
   (d) Cache

   answer: d — Cache  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Cache.** Cache memory is a small, extremely fast RAM placed between the CPU and main memory.

   Cache is built from SRAM (static RAM), which is faster than the DRAM used for main memory. It holds copies of the instructions and data the CPU used most recently, so most CPU requests are served from it in a few nanoseconds. Because SRAM is costly per bit, the cache is kept small – from a few KB (L1) to a few MB (L3).

   **Why the other options are wrong:**
   - **(a) Heaps** – a heap is a region of main memory used for dynamic allocation (e.g. `malloc`), or a tree data structure; it is not a type of fast RAM.
   - **(b) Accumulators** – an accumulator is a CPU register used to hold results of arithmetic; it is a single register, not a RAM.
   - **(c) Stacks** – a stack is a LIFO area of main memory used for function calls and local variables; it is a usage of RAM, not a special fast RAM.

   **Remember for the exam:**
   - Cache = small + fast + costly (SRAM). Main memory = large + slower + cheaper (DRAM).
   - Cache levels: L1 (inside each core, fastest), L2, L3 (shared, largest).
   - Performance is measured by **hit ratio** = hits ÷ total accesses.
   - Cache works because of **locality of reference**.

   </blockquote>
   </details>

23. **Which memory unit has lowest access time?** *[nipu bhai mcq 267]*  
   (a) Cache  
   (b) Registers  
   (c) Optical disk  
   (d) Main memory

   answer: b — Registers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Registers.** Registers are inside the CPU itself, so they have the lowest access time of all memory types.

   A *register* is a tiny storage location built directly into the processor, usually holding one word (for example 32 or 64 bits). The ALU reads its operands from registers and writes results back to them, often within a single clock cycle (well under a nanosecond). No bus or memory controller is involved, which is why nothing is faster.

   ![Memory hierarchy pyramid with CPU registers at level 0 on top, then cache memory (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape at the bottom; cost per bit increases upward while capacity and access time increase downward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy design. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Cache** – very fast, but one step below registers; it needs a few clock cycles.
   - **(c) Optical disk** – CD/DVD; very slow, milliseconds per access.
   - **(d) Main memory** – DRAM outside the CPU; tens of nanoseconds.

   **Remember for the exam:**
   - Lowest access time: Registers < Cache < Main memory < Magnetic disk < Optical disk < Magnetic tape.
   - Registers are managed by the **compiler**; cache by **hardware**; main and virtual memory by the **operating system**.
   - Common registers: PC, IR, MAR, MDR, accumulator, general-purpose registers, stack pointer, flag register.

   </blockquote>
   </details>

24. **The smallest unit of data in computer memory is:** *[nipu bhai mcq 267]*  
   (a) Bit  
   (b) Byte  
   (c) Word  
   (d) Nibble

   answer: a — Bit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Bit.** A bit (short for *binary digit*) is the smallest unit of data a computer can store; it holds just one value, 0 or 1.

   Inside the computer, everything is stored as two states – voltage high or low, charge present or absent, magnetised one way or the other. One such two-state value is one bit. All bigger units are built from bits.

   **Why the other options are wrong:**
   - **(b) Byte** – a group of 8 bits; it is the smallest *addressable* unit in most memories, but not the smallest unit of data.
   - **(c) Word** – the number of bits the CPU handles at once (16, 32 or 64 bits); much larger than a bit.
   - **(d) Nibble** – 4 bits (half a byte); still larger than a bit.

   **Remember for the exam:**

   | Unit | Size |
   |---|---|
   | Bit | 0 or 1 |
   | Nibble | 4 bits |
   | Byte | 8 bits |
   | Word | CPU dependent (16/32/64 bits) |
   | 1 KB | 1024 bytes ($2^{10}$) |
   | 1 MB | 1024 KB ($2^{20}$ bytes) |
   | 1 GB | 1024 MB ($2^{30}$ bytes) |
   | 1 TB | 1024 GB ($2^{40}$ bytes) |

   - Smallest unit of data = **bit**; smallest addressable unit = **byte**.
   - One hexadecimal digit = 4 bits = one nibble.

   </blockquote>
   </details>

25. **The memory which is fastest to access is:** *[nipu bhai mcq 267]*  
   (a) Cache  
   (b) Main memory  
   (c) Virtual memory  
   (d) Secondary storage

   answer: a — Cache  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Cache.** Of the options given, cache memory is the fastest to access because it is small SRAM placed right next to the CPU.

   Cache keeps copies of recently and frequently used data and instructions. When the CPU finds the data there (a *cache hit*), it gets it in a few nanoseconds without touching main memory.

   **Why the other options are wrong:**
   - **(b) Main memory** – DRAM outside the CPU chip; slower than cache.
   - **(c) Virtual memory** – not a separate fast memory at all. It is a technique that uses part of the disk to make the memory look larger than the real RAM. Pages that are on disk take milliseconds to bring in.
   - **(d) Secondary storage** – hard disk or SSD; the slowest of the four.

   **Remember for the exam:**
   - Speed order: **Registers > Cache > Main memory > Secondary storage.**
   - Registers are the fastest of all, but they are not listed here, so cache is the answer.
   - Virtual memory gives *more capacity*, not more speed; cache gives *more speed*, not more capacity.
   - A *page fault* happens when a needed page is not in RAM and must be read from disk.

   </blockquote>
   </details>

26. **More than one word are put in one cache block to** *[nipu bhai mcq 267]*  
   (a) exploit the temporal locality of reference in a program.  
   (b) exploit the spatial locality of reference in a program.  
   (c) reduce the miss penalty.  
   (d) none of the above.

   answer: b — exploit the spatial locality of reference in a program.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) exploit the spatial locality of reference in a program.** A multi-word block brings the requested word *and its neighbours* into the cache, and programs usually use those neighbours next.

   *Spatial locality* means that if a program uses one memory address, it will probably use nearby addresses soon. Instructions run one after another, and arrays are scanned element by element. So when there is a cache miss for `a[0]`, the cache fetches a whole block, say `a[0]` to `a[7]`. The next seven accesses are then hits.

   *Temporal locality* means the same address will be used again soon. A cache exploits it just by keeping a word after it is used – even a one-word block can do that.

   **Why the other options are wrong:**
   - **(a) Temporal locality** – reuse of the *same* word does not need extra words in the block.
   - **(c) Reduce the miss penalty** – the *miss penalty* is the extra time needed to bring a block from main memory on a miss. A larger block makes it **bigger**, not smaller.
   - **(d) None of the above** – wrong, since (b) is correct.

   **Remember for the exam:**

   | Design choice | Locality it uses |
   |---|---|
   | Multi-word blocks, prefetching | Spatial |
   | Keeping recently used blocks, LRU | Temporal |

   - Very large blocks → fewer blocks fit → more misses and higher miss penalty.
   - Same question appeared in GATE CS 2001; answer (b).

   </blockquote>
   </details>

27. **Cache memory works on the principle of:** *[nipu bhai mcq 268]*  
   (a) Locality of reference  
   (b) Associativity  
   (c) Parallelism  
   (d) Virtualization

   answer: a — Locality of reference  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Locality of reference.** A cache works because programs tend to reuse the same data (temporal locality) and to use data stored close together (spatial locality).

   A cache is far smaller than main memory, so it can hold only a tiny part of a program. It still gives hit ratios above 90% because, at any moment, a program works with only a small set of addresses. This behaviour is the **principle of locality of reference**:
   - **Temporal locality** – a recently used item is likely to be used again soon, so the cache keeps it.
   - **Spatial locality** – items near a recently used item are likely to be used soon, so the cache loads a whole block of neighbouring words.

   **Why the other options are wrong:**
   - **(b) Associativity** – this describes *how* blocks are placed in the cache (direct, set-associative, fully associative). It is a design choice, not the principle that makes caching useful.
   - **(c) Parallelism** – doing several operations at the same time (pipelining, multi-core). Not the basis of caching.
   - **(d) Virtualization** – making one physical resource look like many (virtual memory, virtual machines). Not related to why caches work.

   **Remember for the exam:**
   - Locality is also the reason **virtual memory, TLB and paging** perform well.
   - Hit ratio = hits ÷ total accesses; good locality → high hit ratio.
   - Cache mapping types: direct, fully associative, set-associative.
   - Replacement policies: LRU, FIFO, LFU, random.
   - Write policies: write-through and write-back.

   </blockquote>
   </details>

28. **Virtual memory is implemented using:** *[nipu bhai mcq 268]*  
   (a) Cache  
   (b) RAM  
   (c) Secondary storage  
   (d) Registers

   answer: c — Secondary storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Secondary storage.** Virtual memory uses part of the secondary storage (hard disk or SSD) as an extension of RAM.

   *Virtual memory* is a technique that lets a program use more memory than the physical RAM has. The operating system divides the program into *pages*. Only the pages that are needed right now are kept in RAM; the rest wait on the disk in an area called the **swap space** or **page file**. When the CPU needs a page that is not in RAM, a *page fault* occurs, and the OS loads the page from disk, possibly moving an unused page out to disk.

   So the extra "memory" really lives on secondary storage, while the hardware MMU (memory management unit) translates virtual addresses to physical addresses.

   **Why the other options are wrong:**
   - **(a) Cache** – cache speeds up access; it does not enlarge the address space.
   - **(b) RAM** – RAM is the physical memory that virtual memory *extends*; RAM alone cannot make memory look larger than it is.
   - **(d) Registers** – tiny CPU storage; they play no part in providing extra memory.

   **Remember for the exam:**
   - Virtual memory is implemented by **demand paging** or **demand segmentation**.
   - Page table maps virtual page → physical frame; TLB caches these entries.
   - Too many page faults, with the CPU busy only swapping pages, is called **thrashing**.
   - Benefits: programs larger than RAM can run, and more programs fit in memory at once.
   - Cache improves **speed**; virtual memory improves **apparent capacity**.

   </blockquote>
   </details>

29. **Which mapping technique is simplest in cache memory?** *[nipu bhai mcq 269]*  
   (a) Direct mapping  
   (b) Associative mapping  
   (c) Set-associative mapping  
   (d) Block mapping

   answer: a — Direct mapping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Direct mapping.** Direct mapping is the simplest because each memory block can go to only **one** fixed cache line, so only one tag needs to be checked.

   *Cache mapping* is the rule that decides where a block from main memory is placed in the cache. In **direct mapping**:

   cache line = (block number) mod (number of cache lines)

   The address is split into **tag | line | word**. To check for a hit, the hardware goes straight to the one line given by the line field and compares only one tag. No search and no replacement policy are needed, so the hardware is small, cheap and fast. Its drawback is *conflict misses*: two often-used blocks that map to the same line keep throwing each other out.

   ![Direct mapped cache: each line holds a valid bit, tag and data block, and main memory block X maps only to cache line X mod N](images/microprocessor-and-computer-architecture-direct-mapped-cache.webp)
   *Figure: Direct mapping. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Associative mapping** – a block can go anywhere, so every tag must be compared at once; this needs costly associative hardware.
   - **(c) Set-associative mapping** – a mix of the two; needs several comparators and a replacement policy, so it is more complex than direct.
   - **(d) Block mapping** – not one of the three standard cache mapping techniques.

   **Remember for the exam:**

   | Mapping | Tags compared | Hardware | Hit ratio |
   |---|---|---|---|
   | Direct | 1 | simplest, cheapest | lowest |
   | k-way set-associative | k | medium | medium |
   | Fully associative | all lines | most complex | highest |

   - Direct mapping = 1-way set-associative. Fully associative = one set holding all lines.

   </blockquote>
   </details>

30. **The hit ratio in cache memory refers to:** *[nipu bhai mcq 269]*  
   (a) Cache access failures  
   (b) Cache access successes  
   (c) Disk access  
   (d) None of these

   answer: b — Cache access successes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Cache access successes.** The hit ratio is the fraction of memory accesses that are found in the cache (the successful look-ups).

   When the CPU asks for a word, it checks the cache first:
   - **Cache hit** – the word is in the cache (success).
   - **Cache miss** – the word is not in the cache, so it must come from main memory (failure).

   The **hit ratio** measures how often the cache succeeds:

   Hit ratio $h$ = number of hits ÷ total number of accesses (hits + misses)

   Example: 950 hits out of 1000 accesses → $h$ = 0.95 or 95%.

   **Why the other options are wrong:**
   - **(a) Cache access failures** – failures are measured by the **miss ratio**, which equals $1 - h$.
   - **(c) Disk access** – disk activity is measured by page faults or disk I/O rate, not the cache hit ratio.
   - **(d) None of these** – wrong, since (b) is correct.

   **Remember for the exam:**
   - Miss ratio = misses ÷ total accesses = $1 - h$.
   - Average access time: $T_{avg} = h \times T_c + (1 - h) \times T_m$.
   - Example: $T_c$ = 10 ns, $T_m$ = 100 ns, $h$ = 0.9 → $T_{avg}$ = 9 + 10 = 19 ns.
   - Types of misses (the "3 Cs"): **compulsory** (first access), **capacity** (cache too small), **conflict** (blocks fighting for the same line/set).

   </blockquote>
   </details>

31. **Which memory is used to improve average memory access time?** *[nipu bhai mcq 269]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Hard disk

   answer: b — Cache  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Cache.** A cache keeps frequently used data close to the CPU, so most accesses are fast hits, and the **average** memory access time drops.

   Without a cache, every access goes to main memory and takes its full time, say 100 ns. With a cache, accesses that hit take only a few ns; only misses pay the full cost. The average becomes:

   $T_{avg} = h \times T_c + (1 - h) \times T_m$

   where $h$ is the hit ratio, $T_c$ the cache time and $T_m$ the main-memory time. With $h$ = 0.95, $T_c$ = 5 ns and $T_m$ = 100 ns: $T_{avg}$ = 4.75 + 5 = **9.75 ns** – about ten times faster than no cache.

   **Why the other options are wrong:**
   - **(a) RAM** – RAM is the memory whose slow access we are trying to hide; adding more RAM increases capacity, not average speed.
   - **(c) ROM** – stores permanent firmware; it is not used to speed up memory access.
   - **(d) Hard disk** – the slowest storage; it would increase access time, not reduce it.

   **Remember for the exam:**
   - Cache works because of **locality of reference** (temporal and spatial).
   - Ways to lower average access time: raise the hit ratio (bigger cache, higher associativity), cut the hit time (small L1), cut the miss penalty (multi-level L2/L3 caches).
   - Cache = SRAM; main memory = DRAM.
   - Cache is transparent to the programmer – it is managed entirely by hardware.

   </blockquote>
   </details>

32. **Which computer memory has the shortest access time?** *[nipu bhai mcq 270]*  
   (a) Cache  
   (b) RAM  
   (c) Registers  
   (d) Hard disk

   answer: c — Registers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Registers.** Registers are built inside the CPU, so they have the shortest access time of any memory.

   A register is a very small storage cell inside the processor that holds one word, such as an operand, an address or a result. The ALU works directly on registers, usually within a single clock cycle. Cache comes next: it is also fast, but it sits a little further away and takes a few cycles. Everything else is outside the CPU and is much slower.

   **Why the other options are wrong:**
   - **(a) Cache** – second fastest; slower than registers.
   - **(b) RAM** – main memory (DRAM) outside the CPU; tens of nanoseconds.
   - **(d) Hard disk** – mechanical secondary storage; milliseconds, the slowest here.

   **Remember for the exam:**

   | Level | Typical access time | Managed by |
   |---|---|---|
   | Registers | < 1 ns | Compiler |
   | Cache (SRAM) | ~1–25 ns | Hardware |
   | Main memory (DRAM) | ~50–250 ns | Operating system |
   | Secondary storage | ms (HDD) / µs (SSD) | Operating system |

   - If registers are an option, they are the fastest; if not, cache is.
   - Registers are the costliest per bit and the smallest in capacity.

   </blockquote>
   </details>

33. **Which logic circuit is used for memory address decoding?** *[nipu bhai mcq 270]*  
   (a) Encoder  
   (b) Decoder  
   (c) Multiplexer  
   (d) Demultiplexer

   answer: b — Decoder  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Decoder.** A decoder takes the address bits and turns on exactly one output line, so exactly one memory location (or one memory chip) is selected.

   **Why it is right**

   A *decoder* is a combinational circuit with n inputs and up to 2^n outputs. For each input pattern, only one output becomes active. Memory needs exactly this behaviour: the CPU puts an address on the address bus, and only the one matching word or chip must respond.

   - Inside a memory chip, the row decoder uses the address bits to activate one *word line* (row).
   - Outside the chips, the high-order address bits go into a decoder. Each decoder output drives the *Chip Select (CS)* pin of one chip, so only that chip answers.

   Example: four memory chips need a 2-to-4 decoder. The two highest address bits pick the chip; the remaining low bits go to every chip to pick the word inside it.

   **Why the other options are wrong**

   - **(a) Encoder** – does the opposite job: it turns one active line into a binary code.
   - **(c) Multiplexer** – selects one of many *data inputs* to send to one output; it does not select a memory location.
   - **(d) Demultiplexer** – routes one data input to one of many outputs. It is close to a decoder in structure, but address decoding is always described with a decoder.

   **Remember for the exam**

   | Circuit | Inputs → Outputs | Typical use |
   |---|---|---|
   | Decoder | n → 2^n | Address decoding, chip select |
   | Encoder | 2^n → n | Keyboard encoding |
   | Multiplexer (MUX) | 2^n data + n select → 1 | Data selector |
   | Demultiplexer (DEMUX) | 1 → 2^n | Data distributor |

   - The 74LS138 (3-to-8 decoder) is the classic address-decoder chip.
   - High-order address bits → decoder → chip select; low-order bits → address pins of each chip.

   </blockquote>
   </details>

34. **The main advantage of virtual memory is:** *[nipu bhai mcq 270]*  
   (a) Faster execution  
   (b) Larger address space  
   (c) Reduced cache misses  
   (d) Increased clock speed

   answer: b — Larger address space  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Larger address space.** Virtual memory lets a program use an address space that is bigger than the physical RAM installed in the machine.

   **Why it is right**

   *Virtual memory* is a memory-management technique. The program works with *virtual (logical) addresses*. A hardware unit called the *MMU (Memory Management Unit)* translates them into *physical addresses* in RAM. Only the pages that are needed right now are kept in RAM; the rest stay on the disk (the *swap area*). When a missing page is needed, a *page fault* happens and the operating system loads it from disk.

   Because of this, a 4 GB program can run on a machine with only 2 GB of RAM. The program "sees" a large address space, even though the real memory is smaller. This is the main advantage.

   ![Virtual memory pages mapped through a memory map to physical memory, with the remaining pages kept on disk](images/microprocessor-and-computer-architecture-virtual-memory-pages-on-disk.webp)
   *Figure: Virtual memory pages are mapped to physical frames; pages not in RAM wait on disk. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Faster execution** – virtual memory actually adds overhead (address translation, page faults). Disk is much slower than RAM.
   - **(c) Reduced cache misses** – cache misses depend on the cache, not on virtual memory.
   - **(d) Increased clock speed** – clock speed is a property of the CPU hardware.

   **Remember for the exam**

   - Virtual memory gives: larger address space, more programs in memory at once (higher degree of multiprogramming), and memory protection between processes.
   - Implemented by *paging* (fixed-size pages) or *segmentation* (variable-size segments).
   - Page table maps page number → frame number; the *TLB* caches recent translations.
   - Too many page faults → *thrashing* (CPU busy swapping pages, little useful work).

   </blockquote>
   </details>

35. **Which of the following statements is false?** *[nipu bhai mcq 271]*  
   (a) Virtual memory implements the translation of a program's address space into physical memory address space.  
   (b) Virtual memory allows each program to exceed the size of the primary memory.  
   (c) Virtual memory increases the degree of multiprogramming.  
   (d) Virtual memory reduces the context-switching overhead.

   answer: d — Virtual memory reduces the context-switching overhead.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Virtual memory reduces the context-switching overhead.** This statement is false: virtual memory does not reduce context-switching cost; it adds a little to it. (This is GATE CS 2001.)

   **Why it is right**

   A *context switch* happens when the CPU stops running one process and starts another. The OS must save the old process's state and load the new one. With virtual memory, each process has its own page table, so a context switch must also switch the page table (for example, load a new page-table base register) and the *TLB* entries of the old process usually become useless. The new process then suffers extra TLB misses and maybe page faults. So virtual memory makes context switching a bit more expensive, not cheaper.

   **Why the other options are true (so they are not the answer)**

   - **(a)** True. The MMU translates each program's virtual (logical) addresses into physical addresses.
   - **(b)** True. A program can be larger than the main memory, because only the needed pages are kept in RAM.
   - **(c)** True. Since each process needs only some of its pages in RAM, more processes can be kept in memory at once. This raises the *degree of multiprogramming* (number of processes in memory).

   **Remember for the exam**

   | Virtual memory | Effect |
   |---|---|
   | Address space | Larger than physical RAM |
   | Degree of multiprogramming | Increases |
   | Context-switch overhead | Increases (page table switch, TLB flush) |
   | Speed of a single access | Slower (translation + possible page fault) |
   | Too many page faults | Thrashing |

   </blockquote>
   </details>

36. **The reason for the cells to lose their state over time is ________** *[nipu bhai mcq 271]*  
   (a) Use of Shift registers  
   (b) The lower voltage levels  
   (c) Usage of capacitors to store the charge  
   (d) None of the mentioned

   answer: c — Usage of capacitors to store the charge  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Usage of capacitors to store the charge.** A DRAM cell stores its bit as charge on a tiny capacitor, and that charge slowly leaks away, so the cell loses its state over time.

   **Why it is right**

   A *dynamic RAM (DRAM)* cell is made of one transistor and one capacitor. A charged capacitor means 1; an empty one means 0. The capacitor is extremely small, and it discharges through its own leakage and through the tiny current the "off" transistor still lets pass. After a few milliseconds the charge falls too low to be read correctly.

   To stop this, every row is *refreshed*: it is read and written back at full charge, typically once every 64 ms. A refresh circuit (often built into the chip) does this automatically. This is the reason the memory is called "dynamic".

   **Why the other options are wrong**

   - **(a) Use of shift registers** – DRAM cells are not shift registers; shift registers move bits, they do not leak.
   - **(b) The lower voltage levels** – low voltage does not by itself make a cell forget; the leaking capacitor does.
   - **(d) None of the mentioned** – wrong, because (c) is the cause.

   **Remember for the exam**

   - DRAM cell = 1 transistor + 1 capacitor → needs refresh.
   - SRAM cell = about 6 transistors (a flip-flop/latch) → no refresh, holds data while power is on.
   - Both SRAM and DRAM are *volatile*: they lose data when power is switched off.
   - Reading a DRAM row also refreshes that row, because the sense amplifier rewrites the value.

   </blockquote>
   </details>

37. **In order to read multiple bytes of a row at the same time, we make use of ______** *[nipu bhai mcq 271]*  
   (a) Memory extension  
   (b) Cache  
   (c) Shift register  
   (d) Latch

   answer: d — Latch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Latch.** The whole row of a DRAM is copied into latches, so several bytes of that row can then be read one after another just by giving consecutive column addresses.

   **Why it is right**

   In a DRAM, an address is split into a *row address* and a *column address*. When a row address is applied (with the *RAS – Row Address Strobe* signal), every cell in that row is sensed at the same time. The output of each sense amplifier is held in a *latch* (a small circuit that stores one bit).

   Now the data of the entire row sits in the latches. To read more bytes from the same row, the controller only sends new column addresses (with *CAS – Column Address Strobe*); it does not need to open the row again. This block-transfer trick is called *fast page mode*, and it makes reading consecutive bytes much faster. SDRAM uses the same latches for its burst transfers.

   **Why the other options are wrong**

   - **(a) Memory extension** – adding more memory does not help read many bytes of one row.
   - **(b) Cache** – a cache is a separate fast memory near the CPU, not the circuit inside a DRAM that holds a row.
   - **(c) Shift register** – it shifts bits serially; the row data is held in parallel latches instead.

   **Remember for the exam**

   - RAS latches the row address; CAS latches the column address.
   - Row and column addresses share the same pins (address multiplexing) to save pins.
   - Fast page mode: one row opened, many column reads.
   - SDRAM: burst mode, column counter generates the next column addresses internally.

   </blockquote>
   </details>

38. **The difference in the address and data connection between DRAM's and SDRAM's is ______** *[nipu bhai mcq 271]*  
   (a) The requirement of more address lines in SDRAM's  
   (b) The usage of a buffer in SDRAM's  
   (c) The usage of more number of pins in SDRAM's  
   (d) None of the mentioned

   answer: b — The usage of a buffer in SDRAM's  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The usage of a buffer in SDRAM's.** In an SDRAM, the address and data connections are buffered by registers, while the cell array is the same as in an ordinary (asynchronous) DRAM.

   **Why it is right**

   A *synchronous DRAM (SDRAM)* works in step with a clock signal. Its memory cell array is the same as in an asynchronous DRAM. The difference is at the edges of the chip: the address inputs and the data inputs/outputs pass through *registers* (buffers). These registers capture the address and data on a clock edge and hold them. Because of this buffering, the SDRAM can accept a new command while it is still working on the last one, and it can put new data on the data lines every clock cycle.

   Other SDRAM features: a *mode register* that sets the burst length, a column counter that produces the next column addresses by itself, and a built-in refresh counter.

   **Why the other options are wrong**

   - **(a) More address lines in SDRAM** – both use multiplexed row/column addresses; SDRAM does not need extra address lines for the same size.
   - **(c) More pins in SDRAM** – pin count is not the defining difference.
   - **(d) None of the mentioned** – wrong, because buffering is the real difference.

   **Remember for the exam**

   | Feature | Asynchronous DRAM | SDRAM |
   |---|---|---|
   | Timing | Controlled by RAS/CAS pulses | Synchronised with a clock |
   | Address/data | Direct connections | Buffered by registers |
   | Successive columns | External CAS pulses | Internal column counter (burst) |
   | Refresh | External or on-chip | Built-in refresh counter |

   - DDR SDRAM transfers data on both clock edges.

   </blockquote>
   </details>

39. **The chip can be disabled or cut off from an external connection using ______** *[nipu bhai mcq 272]*  
   (a) ACPT  
   (b) RESET  
   (c) LOCK  
   (d) Chip select

   answer: d — Chip select  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Chip select.** When the Chip Select (CS) input is inactive, the chip is disabled and its data lines are cut off from the bus.

   **Why it is right**

   A memory system is usually built from many chips that share the same address and data bus. Only one chip should respond at a time. Each chip therefore has a *Chip Select (CS)* or *Chip Enable (CE)* input. When CS is active, the chip accepts data from the bus or places data on it. When CS is inactive, the chip's data outputs go into the *high-impedance* (floating) state, which electrically disconnects the chip from the bus. A decoder driven by the high-order address bits generates these CS signals.

   **Why the other options are wrong**

   - **(a) ACPT** – not a standard memory-chip control signal.
   - **(b) RESET** – puts a device back into its starting state; it does not connect or disconnect a memory chip from the bus.
   - **(c) LOCK** – a processor bus signal that stops other bus masters from taking the bus; it is not a chip-enable input.

   **Remember for the exam**

   - Memory chip control lines: **CS** (select the chip) and **R/W** (read or write).
   - CS is often active low (written $\overline{CS}$).
   - Unselected chips use *three-state (tri-state)* outputs: 0, 1 or high-impedance.
   - High address bits → decoder → CS of each chip; low address bits → address pins of every chip.

   </blockquote>
   </details>

40. **The controller multiplexes the addresses after getting the ______ signal.** *[nipu bhai mcq 272]*  
   (a) INTR  
   (b) ACK  
   (c) RESET  
   (d) Request

   answer: d — Request  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Request.** The processor sends a Request signal to the memory controller; the controller then splits and multiplexes the address into row and column parts for the DRAM.

   **Why it is right**

   A *memory controller* sits between the processor and the DRAM. DRAM chips use the same address pins for the row address and the column address (*address multiplexing*), to save pins. The processor does not know about this; it simply places the full address and the R/W signal on the bus and raises a **Request** signal.

   After getting the Request, the controller:
   - sends the high-order bits (row address) with the *RAS* (Row Address Strobe) signal,
   - then sends the low-order bits (column address) on the same pins with the *CAS* (Column Address Strobe) signal,
   - also drives CS (chip select) and handles refresh.

   **Why the other options are wrong**

   - **(a) INTR** – an interrupt request from an I/O device to the CPU, not a memory-access signal.
   - **(b) ACK** – an acknowledgement sent back after something is done; the controller does not wait for it to start multiplexing.
   - **(c) RESET** – restarts a device; it does not start a memory access.

   **Remember for the exam**

   - Processor → controller: Address, R/W, Request, Clock.
   - Controller → DRAM: Row/Column address, RAS, CAS, R/W, CS.
   - SRAM has a simple interface and may not need a memory controller.
   - DRAM needs one because of address multiplexing and refresh.

   </blockquote>
   </details>

41. **The data is transferred over the RAMBUS as ______** *[nipu bhai mcq 272]*  
   (a) Blocks  
   (b) Swing voltages  
   (c) Bits  
   (d) Packets

   answer: b — Swing voltages  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Swing voltages.** Rambus sends each bit as a small voltage swing above or below a reference voltage, instead of a full 0 V / supply-voltage signal.

   **Why it is right**

   *Rambus (RDRAM)* is a memory technology built around a very fast, narrow bus. Normal logic signals switch between 0 V and the full supply voltage, which takes time and power. Rambus instead uses *small voltage swings* (about 0.3 V) around a reference voltage, $V_{ref}$. A swing above $V_{ref}$ means one logic value, a swing below means the other. This is a form of *differential signalling*. Because the voltage changes so little, the bus can switch very fast and uses less power, so the transfer rate and efficiency go up.

   Note: textbooks also say that on the Rambus channel the master and the RDRAM chips talk using *packets* (request, acknowledge and data packets). The standard answer key for this question, however, is swing voltages, because the question is about how the data is signalled on the bus.

   **Why the other options are wrong**

   - **(a) Blocks** – block transfer describes cache/memory transfers, not Rambus signalling.
   - **(c) Bits** – every bus carries bits; this does not describe what is special about Rambus.
   - **(d) Packets** – describes the protocol format, not the electrical way the data travels; the accepted key does not choose it.

   **Remember for the exam**

   - Rambus = small voltage swings around $V_{ref}$ (differential signalling) → high speed.
   - Needs specially designed chips: RDRAM, mounted on RIMM modules.
   - Communication: master (processor/controller) ↔ slaves (RDRAMs) using request, acknowledge and data packets.
   - Data is transferred on both edges of the clock.

   </blockquote>
   </details>

42. **The memory devices which are similar to EEPROM but differ in the cost effectiveness is ______** *[nipu bhai mcq 272]*  
   (a) CMOS  
   (b) Memory sticks  
   (c) Blue-ray devices  
   (d) Flash memory

   answer: d — Flash memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Flash memory.** Flash memory works like EEPROM (electrically erased and rewritten) but is denser and cheaper per bit, because it erases a whole block at once.

   **Why it is right**

   *EEPROM (Electrically Erasable Programmable ROM)* is non-volatile memory that can be erased and rewritten electrically, one byte at a time. *Flash memory* uses a very similar cell, but it is erased in large blocks instead of byte by byte. Because each cell needs fewer control transistors, flash chips pack many more bits into the same area. So flash gives higher capacity and lower cost per bit, which is why it is used in pen drives, memory cards, SSDs and phones.

   **Why the other options are wrong**

   - **(a) CMOS** – a transistor technology (also the name of the small battery-backed RAM holding BIOS settings); it is not an EEPROM-like memory device.
   - **(b) Memory sticks** – a product (Sony card format) built from flash chips, not the memory technology itself.
   - **(c) Blu-ray devices** – optical discs read by a laser; nothing like EEPROM.

   **Remember for the exam**

   | Memory | How it is erased | Volatile? |
   |---|---|---|
   | ROM (mask) | Cannot be erased | No |
   | PROM | Programmed once | No |
   | EPROM | Ultraviolet light, whole chip | No |
   | EEPROM | Electrically, byte by byte | No |
   | Flash | Electrically, block by block | No |

   - Flash wears out after many write/erase cycles; *wear levelling* spreads writes evenly.

   </blockquote>
   </details>

43. **The flash memory modules designed to replace the functioning of a hard disk is ______** *[nipu bhai mcq 272]*  
   (a) RIMM  
   (b) FIMM  
   (c) Flash drives  
   (d) DIMM

   answer: c — Flash drives  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Flash drives.** Flash drives are large flash memory modules built to emulate a hard disk, so they can replace it.

   **Why it is right**

   Flash memory is non-volatile and has no moving parts. Small flash modules (memory cards, USB keys) store a few gigabytes. Larger modules, called *flash drives* (today usually *solid-state drives, SSDs*), are designed to behave exactly like a hard disk to the computer and can even fit in a standard disk-drive bay. They give much faster access, lower power use and better shock resistance. Their drawbacks have been smaller capacity and a higher cost per bit than magnetic disks.

   **Why the other options are wrong**

   - **(a) RIMM** – Rambus In-line Memory Module; it holds Rambus DRAM chips used as main memory.
   - **(b) FIMM** – not a standard memory module name; it is a distractor.
   - **(d) DIMM** – Dual In-line Memory Module; it holds SDRAM chips used as main memory, not disk storage.

   **Remember for the exam**

   - SIMM / DIMM / RIMM → modules for main memory (RAM).
   - Flash cards (SD, memory stick, USB key) → small removable storage.
   - Flash drive / SSD → replaces the hard disk.
   - Flash vs hard disk: faster, silent, low power, shock-proof; but costlier per bit and limited write cycles.

   </blockquote>
   </details>

44. **The virtual memory basically stores the next segment of data to be executed on the ______** *[nipu bhai mcq 273]*  
   (a) Secondary storage  
   (b) Disks  
   (c) RAM  
   (d) ROM

   answer: a — Secondary storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Secondary storage.** In virtual memory, the parts of a program that are not in use right now are kept on secondary storage, and are brought into RAM only when needed.

   **Why it is right**

   *Virtual memory* makes the main memory (RAM) look bigger than it really is. The program is split into pages (or segments). Only the pages that the CPU needs at the moment are loaded into RAM. All the other pages, including the next ones that will run, wait on *secondary storage* – the hard disk or SSD, in a region called the *swap space* or *page file*.

   When the CPU asks for a page that is not in RAM, a *page fault* occurs. The operating system then copies that page from secondary storage into a free RAM frame and the program continues. This idea of loading a page only when it is needed is called *demand paging*.

   **Why the other options are wrong**

   - **(b) Disks** – a disk is one kind of secondary storage, but the general, textbook answer is "secondary storage".
   - **(c) RAM** – RAM holds only the pages currently in use; the waiting pages are not there.
   - **(d) ROM** – read-only memory for firmware; programs cannot be swapped into it.

   **Remember for the exam**

   - Logical (virtual) address → MMU → physical address.
   - Page not in RAM → page fault → OS loads it from disk.
   - Swap space / page file lives on secondary storage.
   - Very frequent page faults → *thrashing*.

   </blockquote>
   </details>

45. **The associatively mapped virtual memory makes use of ______** *[nipu bhai mcq 273]*  
   (a) TLB  
   (b) Page table  
   (c) Frame table  
   (d) None of the mentioned

   answer: a — TLB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) TLB.** Associative mapping of virtual addresses is done with the TLB (Translation Lookaside Buffer), a small associative memory that holds recently used page-table entries.

   **Why it is right**

   Every virtual address must be translated into a physical address using the *page table*, which lives in main memory. Going to main memory for every translation would double the memory access time. To avoid this, the MMU keeps a small, fast cache of recent translations called the *TLB (Translation Lookaside Buffer)*.

   The TLB is usually *associative-mapped*: the page number from the virtual address is compared with all TLB entries at the same time (an *associative search*). On a *TLB hit*, the frame number comes out immediately. On a *TLB miss*, the entry is read from the page table in main memory and then copied into the TLB.

   ![TLB lookup: page number checked in TLB; on hit the frame number is used directly, on miss the page table is consulted](images/microprocessor-and-computer-architecture-tlb-paging.webp)
   *Figure: Paging with a TLB – hit path and miss path. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) Page table** – the full table in main memory; it is indexed by page number, not searched associatively.
   - **(c) Frame table** – the OS's record of which physical frames are free or used; it does not do associative mapping.
   - **(d) None of the mentioned** – wrong, since the TLB is the answer.

   **Remember for the exam**

   - TLB = cache for page-table entries; it sits inside the MMU.
   - TLB hit → no page-table access; TLB miss → one extra memory access.
   - Effective access time = hit ratio × (TLB + memory) + miss ratio × (TLB + 2 × memory).
   - TLB is a *content-addressable (associative) memory*.

   </blockquote>
   </details>

46. **The method of mapping the consecutive memory blocks to consecutive cache blocks is called ______** *[nipu bhai mcq 273]*  
   (a) Set associative  
   (b) Associative  
   (c) Direct  
   (d) Indirect

   answer: c — Direct  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Direct.** In direct mapping, consecutive main-memory blocks go to consecutive cache blocks, wrapping around: memory block j goes to cache block j mod (number of cache blocks).

   **Why it is right**

   *Cache mapping* decides where a main-memory block may be placed in the cache. In *direct mapping*, each memory block has exactly one possible place. With a cache of 128 blocks:

   - memory block 0 → cache block 0, block 1 → cache block 1, … block 127 → cache block 127,
   - block 128 → cache block 0 again, block 129 → cache block 1, and so on.

   So consecutive memory blocks fill consecutive cache blocks, and the pattern repeats. It is the simplest and cheapest method, because only one tag has to be compared. Its weakness is *conflict misses*: two blocks that map to the same line keep throwing each other out, even when the rest of the cache is empty.

   ![Direct-mapped cache: each main memory block X maps only to cache line X mod N, each line holding a valid bit, tag and data block](images/microprocessor-and-computer-architecture-direct-mapped-cache.webp)
   *Figure: Direct mapping – block X goes only to line X mod N. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Set associative** – a block maps to one *set* and may sit in any line of that set.
   - **(b) Associative** – a block may go into *any* cache line.
   - **(d) Indirect** – not a cache-mapping technique.

   **Remember for the exam**

   | Mapping | Where a block can go | Address fields | Cost / conflicts |
   |---|---|---|---|
   | Direct | One fixed line (j mod m) | Tag, Line, Word | Cheapest, most conflicts |
   | Fully associative | Any line | Tag, Word | Costliest, no conflict misses |
   | k-way set associative | Any line of one set (j mod sets) | Tag, Set, Word | Middle ground |

   </blockquote>
   </details>

47. **While using the direct mapping technique, in a 16 bit system the higher order 5 bits are used for ______** *[nipu bhai mcq 273]*  
   (a) Tag  
   (b) Block  
   (c) Word  
   (d) Id

   answer: a — Tag  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Tag.** In the standard example (16-bit address, 128-block cache, 16 words per block), the high-order 5 bits are the tag bits.

   **Why it is right**

   In direct mapping, the memory address is split into three fields. In the textbook example the main memory has 64K words (16-bit address), the cache has 128 blocks, and each block has 16 words:

   | Field | Bits | Job |
   |---|---|---|
   | Word | 4 (low-order) | Selects one of 16 words in the block ($2^4 = 16$) |
   | Block (line) | 7 (middle) | Selects one of 128 cache blocks ($2^7 = 128$) |
   | Tag | 16 − 7 − 4 = 5 (high-order) | Tells which memory block is in that line |

   There are 4096 memory blocks but only 128 cache blocks, so $4096 / 128 = 32 = 2^5$ memory blocks share each cache position. The 5 tag bits record which of those 32 is currently there. On every access, the high-order 5 bits of the address are compared with the stored tag; a match means a hit.

   **Why the other options are wrong**

   - **(b) Block** – uses the middle 7 bits, not the high-order bits.
   - **(c) Word** – uses the low-order 4 bits.
   - **(d) Id** – there is no "Id" field in cache addressing.

   **Remember for the exam**

   - Direct mapping: Tag | Line (block) | Word (offset).
   - Fully associative: Tag | Word – here the tag would be 12 bits.
   - Set associative (e.g. 64 sets): Tag | Set | Word → 6 | 6 | 4.
   - Tag bits = address bits − index bits − offset bits.

   </blockquote>
   </details>

48. **In LRU, the referenced blocks counter is set to'0' and that of the previous blocks are incremented by one and others remain same, in the case of ______** *[nipu bhai mcq 273]*  
   (a) Hit  
   (b) Miss  
   (c) Delay  
   (d) None of the mentioned

   answer: a — Hit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Hit.** On a cache hit, the counter of the referenced block is set to 0, the counters that were lower than its old value go up by one, and all other counters stay the same.

   **Why it is right**

   *LRU (Least Recently Used)* replacement throws out the block that has not been used for the longest time. To track this, each block in a set has a small counter (for a 4-block set, a 2-bit counter). A counter value of 0 means "used most recently"; the highest value means "least recently used".

   On a **hit** (the requested block is already in the cache):
   - the referenced block's counter becomes 0,
   - counters whose values were *lower* than the referenced block's old value are increased by 1,
   - counters that were higher stay unchanged.

   This keeps the counters as an exact ranking of recent use.

   On a **miss**, the rule is different: if the set is not full, the new block gets counter 0 and all others go up by 1; if the set is full, the block with the largest counter is removed, the new block gets 0, and the rest go up by 1.

   **Why the other options are wrong**

   - **(b) Miss** – on a miss, all other counters are incremented, and a block may be replaced.
   - **(c) Delay** – not a cache event.
   - **(d) None of the mentioned** – wrong, the rule describes a hit.

   **Remember for the exam**

   - LRU: replace the block with the highest counter (oldest use).
   - FIFO: replace the block that came in first, regardless of use.
   - LFU: replace the block used the fewest times.
   - Random: pick any block – cheap and surprisingly effective.
   - Hit ratio = hits ÷ total accesses.

   </blockquote>
   </details>

49. **The main memory is structured into modules each with its own address register called ______** *[nipu bhai mcq 273]*  
   (a) ABR  
   (b) TLB  
   (c) PC  
   (d) IR

   answer: a — ABR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ABR.** When main memory is built as separate modules (memory interleaving), each module has its own Address Buffer Register (ABR) and Data Buffer Register (DBR).

   **Why it is right**

   Main memory is slow compared with the CPU. One way to hide this delay is *memory interleaving*: the memory is divided into several *modules* (banks) that can work at the same time. To let each module work on its own, each module gets:

   - an **ABR (Address Buffer Register)** – holds the address of the word that module is reading or writing,
   - a **DBR (Data Buffer Register)** – holds the data going into or out of that module.

   Because each module has its own ABR and DBR, the processor can start an access in module 0, and while it is still busy, start another access in module 1, and so on. In *low-order interleaving*, the low-order address bits choose the module, so consecutive words sit in consecutive modules and a block can be read from several modules in parallel.

   ![Low-order interleaving: 16 consecutive words spread over four modules 00, 01, 10, 11 using the lower-order address bits](images/microprocessor-and-computer-architecture-low-order-memory-interleaving.png)
   *Figure: Consecutive words placed in consecutive modules (low-order interleaving). Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) TLB** – a cache of page-table entries in the MMU, not a per-module register.
   - **(c) PC** – the Program Counter holds the address of the next instruction in the CPU.
   - **(d) IR** – the Instruction Register holds the instruction being executed.

   **Remember for the exam**

   - High-order interleaving: high bits select the module → consecutive words in the same module.
   - Low-order interleaving: low bits select the module → consecutive words in different modules (better for block transfer).
   - CPU-side registers: MAR (address) and MDR/MBR (data); module-side: ABR and DBR.

   </blockquote>
   </details>

50. **Which of the following would most likely be at the top of the memory storage hierarchy?** *[nipu bhai mcq clouditorg exam]*  
   (a) Registers  
   (b) Magnetic tape  
   (c) Main memory  
   (d) Secondary storage

   answer: a — Registers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Registers.** CPU registers sit at the top of the memory hierarchy: they are the fastest, smallest and costliest storage per bit.

   **Why it is right**

   The *memory hierarchy* arranges storage by speed, size and cost. At the top are the *registers* inside the CPU, which the processor can read in a single clock cycle. Below them come cache (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape. As we go down, capacity and access time increase, while cost per bit decreases.

   ![Memory hierarchy pyramid: CPU registers at the top, then cache, main memory, magnetic disk, optical disk and magnetic tape at the bottom](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy design. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) Magnetic tape** – at the very bottom: slowest, largest, cheapest, used for backup.
   - **(c) Main memory** – in the middle, below registers and cache.
   - **(d) Secondary storage** – below main memory.

   **Remember for the exam**

   | Level | Example | Speed | Size | Cost/bit |
   |---|---|---|---|---|
   | 0 | Registers | Fastest | Smallest | Highest |
   | 1 | Cache (SRAM) | Very fast | Small | High |
   | 2 | Main memory (DRAM) | Fast | Medium | Medium |
   | 3 | Magnetic disk / SSD | Slow | Large | Low |
   | 4–5 | Optical disk, tape | Slowest | Largest | Lowest |

   - Internal memory: registers, cache, main memory. External: disk, optical, tape.
   - The hierarchy works because of *locality of reference*.

   </blockquote>
   </details>

51. **Cache memory is placed between:** *[nipu bhai mcq clouditorg exam]*  
   (a) The CPU and main memory  
   (b) Input and output devices  
   (c) Main memory and hard disk  
   (d) Hard disk and network

   answer: a — The CPU and main memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The CPU and main memory.** Cache is a small, fast memory placed between the processor and the main memory (RAM) to cut down the time the CPU waits for data.

   **Why it is right**

   The CPU is much faster than main memory. If it had to go to RAM for every instruction and data item, it would waste many cycles waiting. *Cache memory* (built from fast SRAM) keeps copies of the data and instructions the CPU used recently. The CPU checks the cache first:

   - *cache hit* – the data is in the cache, and it is returned very quickly;
   - *cache miss* – the data is fetched from main memory and also copied into the cache for next time.

   So cache acts as a speed buffer between the CPU and main memory, reducing the *average memory access time*.

   **Why the other options are wrong**

   - **(b) Input and output devices** – I/O devices use I/O buffers and controllers, not CPU cache.
   - **(c) Main memory and hard disk** – this gap is handled by virtual memory and the disk cache/buffer, not by the CPU cache.
   - **(d) Hard disk and network** – unrelated to CPU cache.

   **Remember for the exam**

   - L1 cache: inside each core, smallest and fastest (often split into instruction and data caches).
   - L2 cache: larger, in or near the core.
   - L3 cache: largest, shared by all cores.
   - Average access time = hit time + miss rate × miss penalty.
   - Cache works because of *locality of reference*.

   </blockquote>
   </details>

52. **Cache memory improves performance because programs tend to access the same and nearby memory locations repeatedly. This principle is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Locality of reference  
   (b) Virtual addressing  
   (c) Memory interleaving  
   (d) Demand paging

   answer: a — Locality of reference  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Locality of reference.** Programs tend to reuse the same memory locations and nearby locations within a short time; this is called locality of reference, and it is why caches work.

   **Why it is right**

   *Locality of reference* is the habit of programs to access a small part of memory again and again over a short period. It has two forms:

   - **Temporal locality** – a location used now is likely to be used again soon (for example, a loop counter, or the instructions inside a loop).
   - **Spatial locality** – locations near a recently used one are likely to be used soon (for example, the next elements of an array, or the next instructions in sequence).

   A cache exploits both: it keeps recently used items (temporal) and loads a whole block of neighbouring words on a miss (spatial). Because of locality, a small cache can achieve a high hit ratio.

   **Why the other options are wrong**

   - **(b) Virtual addressing** – the use of logical addresses translated by the MMU; it is not about repeated access.
   - **(c) Memory interleaving** – splitting memory into modules for parallel access.
   - **(d) Demand paging** – loading a page only when it is needed; it also relies on locality, but it is a technique, not the principle.

   **Remember for the exam**

   | Locality type | Meaning | Example | Cache uses it by |
   |---|---|---|---|
   | Temporal | Same item reused soon | Loop variable | Keeping recent items |
   | Spatial | Nearby items used soon | Array traversal | Loading whole blocks |

   - Locality is also why the whole memory hierarchy and virtual memory perform well.

   </blockquote>
   </details>

53. **The small, extremely fast memory placed between the CPU and main memory is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) Virtual memory  
   (b) Secondary memory  
   (c) ROM  
   (d) Cache memory

   answer: d — Cache memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Cache memory.** The small, very fast memory between the CPU and main memory is the cache.

   **Why it is right**

   *Cache memory* is made of fast *SRAM (static RAM)*. It is much smaller than main memory but several times faster. It holds copies of the instructions and data that the CPU is using now or will probably use soon. When the CPU needs something, it looks in the cache first; a *hit* gives the data quickly, and only on a *miss* does the CPU have to wait for slower main memory. This greatly reduces the average memory access time.

   **Why the other options are wrong**

   - **(a) Virtual memory** – a technique that uses disk space to make RAM look larger; it is slow, not "extremely fast".
   - **(b) Secondary memory** – hard disks and SSDs: large and slow, below main memory in the hierarchy.
   - **(c) ROM** – non-volatile memory for firmware such as BIOS; it is not a fast buffer between the CPU and RAM.

   **Remember for the exam**

   - Cache uses SRAM; main memory uses DRAM.
   - Levels: L1 (fastest, per core) → L2 → L3 (shared).
   - Hit ratio = hits ÷ total accesses.
   - Write policies: *write-through* (update cache and memory together) vs *write-back* (update memory only when the block is replaced).

   </blockquote>
   </details>

54. **Main memory (RAM) is generally made of:** *[nipu bhai mcq clouditorg exam]*  
   (a) Semiconductors  
   (b) Magnetic platters  
   (c) Optical discs  
   (d) Magnetic tape

   answer: a — Semiconductors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Semiconductors.** Main memory (RAM) is built from semiconductor chips (DRAM), so it works at electronic speed with no moving parts.

   **Why it is right**

   Modern main memory is made of *semiconductor* integrated circuits. Each bit is stored in a tiny electronic cell: a transistor plus a capacitor in DRAM, or a group of transistors in SRAM. Because there are no moving parts, the CPU can reach any location directly and quickly – that is what "random access" means. Older computers used *magnetic core* memory, but semiconductor RAM replaced it in the 1970s.

   **Why the other options are wrong**

   - **(b) Magnetic platters** – used in hard disks (secondary storage).
   - **(c) Optical discs** – CDs, DVDs and Blu-ray, read by a laser (secondary storage).
   - **(d) Magnetic tape** – sequential-access backup storage at the bottom of the hierarchy.

   **Remember for the exam**

   - Main memory = semiconductor RAM, volatile.
   - DRAM (1 transistor + 1 capacitor) → main memory; SRAM (about 6 transistors) → cache.
   - ROM, PROM, EPROM, EEPROM, flash are also semiconductor memories, but non-volatile.
   - Secondary storage is non-volatile and much slower: magnetic (HDD, tape), optical (CD/DVD), flash (SSD).

   </blockquote>
   </details>

55. **Which of the following is at the top (fastest) of the memory hierarchy?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Secondary storage  
   (b) Registers  
   (c) Magnetic tape  
   (d) Main memory

   answer: b — Registers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Registers.** Registers inside the CPU are the fastest and smallest storage, so they sit at the top of the memory hierarchy.

   **Why it is right**

   *Registers* are built right into the processor and are accessed in one clock cycle, with no bus transfer. They hold the operands and results the CPU is working on at this moment. Everything else – cache, main memory, disks, tape – is slower and larger. The order from fastest to slowest is: registers → cache → main memory → secondary storage (disk) → tertiary storage (tape).

   **Why the other options are wrong**

   - **(a) Secondary storage** – hard disks and SSDs are near the bottom: large but slow.
   - **(c) Magnetic tape** – the slowest of all, used for backup and archives.
   - **(d) Main memory** – faster than disk but slower than cache and registers.

   **Remember for the exam**

   - Going down the hierarchy: speed ↓, capacity ↑, cost per bit ↓, access time ↑.
   - Registers and cache: volatile; disk and tape: non-volatile.
   - Common CPU registers: PC (next instruction address), IR (current instruction), MAR (memory address), MDR/MBR (memory data), ACC (accumulator).

   </blockquote>
   </details>

56. **A 64 KB direct-mapped cache with 32-byte blocks and 32-bit addresses has how many tag bits?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 17  
   (b) 16  
   (c) 11  
   (d) 15

   answer: b — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 16.** A 32-bit address splits into 16 tag bits, 11 index bits and 5 offset bits.

   **Why it is right**

   In a *direct-mapped cache*, an address has three fields: *tag* | *index (line)* | *offset*. The offset selects a byte inside a block, the index selects the cache line, and the tag tells which memory block is stored in that line.

   Step 1: Offset bits. Block size = 32 bytes = $2^5$, so offset = **5 bits**.

   Step 2: Number of lines. Cache size ÷ block size = 64 KB ÷ 32 B = $2^{16} / 2^5 = 2^{11}$ = 2048 lines, so index = **11 bits**.

   Step 3: Tag bits. Tag = 32 − 11 − 5 = **16 bits**.

   | Tag | Index | Offset |
   |---|---|---|
   | 16 | 11 | 5 |

   **Why the other options are wrong**

   - **(a) 17** – would need only 10 index bits, i.e. a 32 KB cache.
   - **(c) 11** – this is the index field, not the tag.
   - **(d) 15** – would need 12 index bits, i.e. a 128 KB cache.

   **Remember for the exam**

   - Offset bits = log₂(block size).
   - Index bits (direct) = log₂(number of lines) = log₂(cache size ÷ block size).
   - Set associative: index bits = log₂(number of sets), where sets = lines ÷ k.
   - Fully associative: no index field, so tag = address bits − offset bits (here 32 − 5 = 27).
   - Total tag storage = number of lines × tag bits (here 2048 × 16 = 32 Kbit).

   </blockquote>
   </details>

57. **EEPROM stands for** *[nipu bhai mcq 714]*  
   (a) Electrically Erasable Programmable Read Only Memory  
   (b) Easily Erasable Programmable Real Only Memory  
   (c) Electronic Erasable Programmable Read Only Memory  
   (d) none of them

   answer: a — Electrically Erasable Programmable Read Only Memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Electrically Erasable Programmable Read Only Memory.** EEPROM is non-volatile memory that can be erased and reprogrammed with electrical signals, without removing it from the circuit.

   **Why it is right**

   EEPROM (also written E²PROM) keeps its data when the power is off (*non-volatile*). Unlike EPROM, which needs ultraviolet light to erase the whole chip, EEPROM is erased electrically and can change individual bytes while still on the board. It is used to store small amounts of data that change now and then, such as BIOS settings, configuration data in microcontrollers, smart cards and car key fobs. Its drawbacks: it is slower to write, more expensive per bit than flash, and each cell can be rewritten only a limited number of times.

   **Why the other options are wrong**

   - **(b)** "Easily" and "Real Only" are wrong words.
   - **(c)** "Electronic" is wrong; the correct word is "Electrically".
   - **(d)** Wrong, because (a) is the correct expansion.

   **Remember for the exam**

   | Abbreviation | Full form | Erased by |
   |---|---|---|
   | ROM | Read Only Memory | Cannot be erased |
   | PROM | Programmable ROM | One-time programmable |
   | EPROM | Erasable Programmable ROM | UV light (whole chip) |
   | EEPROM | Electrically Erasable Programmable ROM | Electric signal (byte-wise) |
   | Flash | (EEPROM family) | Electric signal (block-wise) |

   </blockquote>
   </details>

58. **Which of the following memories must be refreshed many times per second?** *[nipu bhai mcq 717]*  
   (a) static RAM  
   (b) dynamic RAM  
   (c) EPROM  
   (d) ROM

   answer: b — dynamic RAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) dynamic RAM.** DRAM stores each bit as charge on a tiny capacitor that leaks, so every row must be refreshed many times per second.

   **Why it is right**

   A *DRAM (dynamic RAM)* cell has one transistor and one capacitor. The charge on the capacitor slowly drains away. If nothing is done, the stored 1s turn into 0s within milliseconds. A *refresh* operation reads each row and writes it back at full charge. A typical DRAM must refresh every row at least once every 64 ms, so the whole chip is refreshed many times per second. Most modern DRAMs have an on-chip refresh counter that does this automatically.

   **Why the other options are wrong**

   - **(a) static RAM** – SRAM stores each bit in a flip-flop (about 6 transistors) that holds its value as long as power is on; no refresh is needed.
   - **(c) EPROM** – non-volatile; its charge is trapped on a floating gate and lasts for years.
   - **(d) ROM** – non-volatile; data is fixed at manufacture.

   **Remember for the exam**

   | Feature | SRAM | DRAM |
   |---|---|---|
   | Cell | Flip-flop (≈6 transistors) | 1 transistor + 1 capacitor |
   | Refresh | Not needed | Needed (every few ms) |
   | Speed | Faster | Slower |
   | Density | Lower | Higher |
   | Cost per bit | Higher | Lower |
   | Used for | Cache | Main memory |

   </blockquote>
   </details>

59. **Which memory is difficult to interface with processor ?** *[nipu bhai mcq 750]*  
   (a) Static memory  
   (b) Dynamic memory  
   (c) ROM  
   (d) None of these

   answer: b — Dynamic memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Dynamic memory.** DRAM is harder to connect to a processor because it needs refresh circuitry and multiplexed row/column addresses.

   **Why it is right**

   Connecting a memory to a processor is called *interfacing*. A static RAM (SRAM) chip is simple: the processor puts the full address on its pins, selects the chip, and reads or writes. A dynamic RAM (DRAM) needs extra work:

   - **Refresh** – every row must be refreshed every few milliseconds; extra logic must do this and must stop normal accesses while it happens.
   - **Address multiplexing** – the address is sent in two halves (row then column) on the same pins, controlled by RAS and CAS signals.
   - **Timing** – RAS/CAS timing must be generated correctly.

   Because of all this, DRAM usually needs a separate *DRAM controller* between it and the processor. That is why dynamic memory is called difficult to interface.

   **Why the other options are wrong**

   - **(a) Static memory** – the easiest RAM to interface; no refresh, no address multiplexing.
   - **(c) ROM** – read-only and simple to interface, like SRAM.
   - **(d) None of these** – wrong, since DRAM is the difficult one.

   **Remember for the exam**

   - DRAM interface needs: refresh logic, RAS/CAS generation, address multiplexer → usually a DRAM controller (e.g. the old Intel 8203).
   - SRAM interface needs: address lines, data lines, CS and R/W only.
   - In exchange, DRAM is cheaper and denser, so it is used for main memory.

   </blockquote>
   </details>

60. **In comparison with static RAM memory, the dynamic RAM memory has** *[nipu bhai mcq 750]*  
   (a) Lower bit density and higher power consumption  
   (b) Higher bit density and low power consumption  
   (c) Lower bit density and lower power consumption  
   (d) None of these

   answer: b — Higher bit density and low power consumption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Higher bit density and low power consumption.** A DRAM cell uses only one transistor and one capacitor, so DRAM packs more bits per chip and uses less power per bit than SRAM.

   **Why it is right**

   *Bit density* means how many bits fit in a given chip area.

   - An *SRAM* cell is a flip-flop of about six transistors. It is fast, but it takes a lot of area and draws current continuously to keep the flip-flop stable.
   - A *DRAM* cell is just one transistor and one capacitor. It is much smaller, so far more cells fit on the same chip (**higher density**). It also draws less power per bit, which is why large main memories are built from DRAM.

   The price of DRAM is that it is slower and needs periodic refresh.

   ![SRAM uses six transistors per bit with no refresh and is used in cache; DRAM uses one transistor and one capacitor per bit, needs periodic refresh and is used in main memory](images/microprocessor-and-computer-architecture-sram-vs-dram.webp)
   *Figure: SRAM vs DRAM cell and use. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Lower bit density and higher power** – this describes SRAM compared with DRAM, the reverse of the question.
   - **(c) Lower bit density and lower power** – DRAM's density is higher, not lower.
   - **(d) None of these** – wrong, since (b) is correct.

   **Remember for the exam**

   - DRAM: higher density, lower cost per bit, lower power per bit, slower, needs refresh → main memory.
   - SRAM: lower density, higher cost per bit, faster, no refresh → cache.
   - Both are volatile.

   </blockquote>
   </details>

61. **Disadvantage of dynamic RAM over static RAM is** *[nipu bhai mcq 751]*  
   (a) Higher power consumption  
   (b) Variable speed  
   (c) Need to refresh the capacitor charge every once in two milliseconds  
   (d) Lower Packing density

   answer: c — Need to refresh the capacitor charge every once in two milliseconds  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Need to refresh the capacitor charge every once in two milliseconds.** DRAM's main disadvantage is that its leaking capacitors must be refreshed again and again.

   **Why it is right**

   Each DRAM cell stores a bit as charge on a tiny capacitor. That charge leaks away within milliseconds, so the memory needs a *refresh*: every row is read and written back before the data is lost. Older DRAM chips had to be refreshed about every 2 ms; modern ones typically every 64 ms. Refresh needs extra circuitry and steals some memory cycles, and it makes DRAM harder to interface. SRAM has none of this trouble, because its flip-flop cells hold their state as long as power is on.

   **Why the other options are wrong**

   - **(a) Higher power consumption** – DRAM uses less power per bit than SRAM, so this is not its disadvantage.
   - **(b) Variable speed** – DRAM is slower than SRAM, but its speed is not "variable".
   - **(d) Lower packing density** – DRAM has *higher* packing density; this is actually an advantage of DRAM.

   **Remember for the exam**

   | | SRAM | DRAM |
   |---|---|---|
   | Advantage | Fast, no refresh, easy to interface | Dense, cheap, low power per bit |
   | Disadvantage | Costly, low density | Needs refresh, slower, harder to interface |
   | Use | Cache | Main memory |

   - Refresh methods: burst refresh (all rows at once) and distributed refresh (one row at a time spread over the period).

   </blockquote>
   </details>

62. **Which of the following is the internal memory of the system (computer) ?** *[nipu bhai mcq 751]*  
   (a) CPU register  
   (b) Cache  
   (c) Main memory  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** CPU registers, cache and main memory are all internal memory, because the processor can reach them directly without going through an I/O module.

   **Why it is right**

   Memory is often split into two groups:

   - **Internal memory** – storage the CPU accesses directly: *CPU registers*, *cache memory* and *main memory (RAM/ROM)*. These are fast and sit inside the processor or on the system board.
   - **External memory** – storage reached through an I/O controller: magnetic disk, optical disk, magnetic tape, SSDs and pen drives. These are also called *secondary* (or auxiliary) storage.

   Since registers, cache and main memory are all directly accessible by the processor, all three are internal memory.

   **Why the other options are wrong**

   - **(a) CPU register** – correct, but not the only one.
   - **(b) Cache** – correct, but not the only one.
   - **(c) Main memory** – correct, but not the only one.

   **Remember for the exam**

   | Internal (primary) | External (secondary) |
   |---|---|
   | Registers, cache, RAM, ROM | HDD, SSD, CD/DVD, tape, pen drive |
   | Directly accessed by CPU | Accessed through I/O module |
   | Faster, smaller, costlier | Slower, larger, cheaper |
   | Mostly volatile (except ROM) | Non-volatile |

   </blockquote>
   </details>

63. **An advantage of memory interfacing is that** *[nipu bhai mcq 751]*  
   (a) A large memory is obtained  
   (b) Effective speed of the memory is increased  
   (c) The cost of the memory is reduced  
   (d) A volatile memory is obtained

   answer: b — Effective speed of the memory is increased  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Effective speed of the memory is increased.** This is the classic question on *memory interleaving* (the word "interfacing" in the question is a misprint): splitting memory into banks that work in parallel makes memory look faster to the CPU.

   **Why it is right.** A single memory module can serve only one request at a time, and it needs a full cycle before it can start the next one. In *memory interleaving*, the memory is split into several independent modules called *banks*. Consecutive addresses are spread across different banks. So while bank 0 is still busy finishing one access, bank 1 can already start the next one. Several accesses overlap in time, and the CPU gets data faster than any single bank could give it. The chips themselves are not faster; only the *effective* (overall) speed goes up.

   **Why the other options are wrong**
   - (a) The total size is the same; interleaving only rearranges how addresses are spread across modules.
   - (c) Cost does not go down; extra control logic is needed for the banks.
   - (d) Volatility depends on the chip type (RAM or ROM), not on how the modules are arranged.

   **Remember for the exam**

   | Term | Key point |
   |---|---|
   | Low-order interleaving | Lower address bits pick the bank, so consecutive words sit in different banks (best for speed) |
   | High-order interleaving | Upper address bits pick the bank, so consecutive words sit in the same bank |
   | m-way interleaving | Up to m accesses can overlap |
   | Goal | Reduce effective access time of main memory |

   </blockquote>
   </details>

64. **Desirable characteristic(s) of a memory system is(are)** *[nipu bhai mcq 750]*  
   (a) Speed and reliability  
   (b) Low power consumption  
   (c) Durability and compactness  
   (d) All

   answer: d — All  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All.** A good memory system should be fast, reliable, low in power use, durable and compact, so every listed property is desirable.

   **Why it is right.** Memory is used by the CPU all the time, so each of these qualities matters:
   - *Speed* decides how long the CPU waits for data.
   - *Reliability* means the stored bits do not get corrupted.
   - *Low power consumption* reduces heat and saves battery in laptops and phones.
   - *Durability* means it keeps working for years and survives shocks.
   - *Compactness* means many bits fit in a small chip area.

   No single memory type is best in all of these at once. That is why computers use a *memory hierarchy*: a mix of small fast memories and large cheap ones.

   **Why the other options are wrong**
   - (a), (b), (c) Each lists only some of the desirable qualities; since all of them are wanted, picking only one is incomplete.

   **Remember for the exam**
   - Main characteristics of memory: capacity, access time, cycle time, cost per bit, volatility, transfer rate.
   - Faster memory usually costs more per bit and has a smaller size.
   - Semiconductor memory (no moving parts) is more durable and compact than disks.

   </blockquote>
   </details>

65. **The minimum time delay required between initiation of two successive memory operations is called** *[nipu bhai mcq 750]*  
   (a) Memory cycle time  
   (b) Memory access time  
   (c) Transmission time  
   (d) Fetch Time

   answer: a — Memory cycle time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Memory cycle time.** Memory cycle time is the minimum time that must pass between the start of one memory operation and the start of the next one.

   **Why it is right.** When the CPU reads a word, the memory needs some time to give the data. That is the *access time*: from the moment the request starts until the data is ready. But the memory is often not ready for a new request at that moment. It may need extra time to let its lines settle or, in DRAM, to write the read value back into the cell (a DRAM read destroys the stored charge). The total time from the start of one operation to the earliest start of the next is the *memory cycle time*.

   **Why the other options are wrong**
   - (b) Access time is only the time from the request until the data is available; it does not include the recovery time.
   - (c) Transmission time is the time to move data over a bus or link, not a memory timing parameter.
   - (d) Fetch time is a stage of the instruction cycle (getting an instruction), not a memory gap.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Access time | Request start to data available |
   | Cycle time | Start of one access to start of the next; usually longer than access time |
   | Transfer rate | Data moved per second |
   | Bandwidth = 1 / cycle time | For one word per cycle |

   </blockquote>
   </details>

66. **Four memory chips of 16 x 4 size have their address bases connected together. The system will be of size** *[nipu bhai mcq 751]*  
   (a) 64 x 64  
   (b) 16 x 16  
   (c) 32 x 16  
   (d) 256 x 1

   answer: b — 16 x 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 16 x 16.** When the address buses are tied together, the chips are placed side by side: the number of locations stays 16, and the word width becomes 4 + 4 + 4 + 4 = 16 bits.

   **Why it is right.** A memory chip written as *N x M* has *N* locations (words) and *M* bits in each word. A 16 x 4 chip therefore has 16 words of 4 bits each, and it needs 4 address lines because $2^4 = 16$.

   Step 1: All four chips share the same 4 address lines, so the same address selects the same row in every chip at the same time.

   Step 2: Each chip gives its own 4 data bits, and these are placed next to each other on the data bus. So one address now gives 4 x 4 = 16 bits.

   Step 3: Number of words = 16 (unchanged). Word size = 16 bits. The system is **16 x 16**.

   Total bits check: 4 chips x (16 x 4) = 256 bits = 16 x 16.

   **Why the other options are wrong**
   - (a) 64 x 64 = 4096 bits, far more than the 256 bits available.
   - (c) 32 x 16 = 512 bits, also more than 256.
   - (d) 256 x 1 has the right total bits, but that would need 8 address lines and a 1-bit word, which is not what shared address lines give.

   **Remember for the exam**
   - Address lines tied together (common) → word width grows: *N x (k·M)*.
   - Data lines tied together, extra address line/decoder picks a chip → number of words grows: *(k·N) x M*.
   - Address lines needed = $\log_2(\text{number of words})$.
   - Chips needed = (target size) / (chip size), e.g. 64 x 8 from 16 x 4 needs (64/16) x (8/4) = 8 chips.

   </blockquote>
   </details>

67. **The big-endian format is one in which** *[nipu bhai mcq 531]*  
   (a) the least significant byte is stored in the low-address byte position  
   (b) the least significant byte is stored in the high-address byte position  
   (c) the most significant byte is stored in the high-address byte position  
   (d) the most significant byte is stored in the low-address byte position

   answer: d — the most significant byte is stored in the low-address byte position  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) the most significant byte is stored in the low-address byte position.** Big-endian stores the "big end" (the most significant byte) first, at the lowest address.

   **Why it is right.** A number like the 32-bit value `0x0A0B0C0D` takes 4 bytes. *Endianness* is the order in which those bytes are placed in memory. The *most significant byte* (MSB) is the one with the largest place value, here `0A`. In **big-endian**, the bytes are stored in the same order we write them: `0A` at address *a*, `0B` at *a+1*, `0C` at *a+2*, `0D` at *a+3*. In **little-endian**, the order is reversed: the least significant byte `0D` goes to the lowest address.

   ![Big-endian layout of the 32-bit integer 0A0B0C0D, with byte 0A at the lowest address a and 0D at address a+3](images/microprocessor-and-computer-architecture-big-endian-byte-order.svg)
   *Figure: Big-endian byte order. Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - (a) LSB at the low address is the definition of little-endian.
   - (b) LSB at the high address is a result of big-endian, but the format is defined by where the MSB goes, and (d) states the definition directly.
   - (c) MSB at the high address describes little-endian.

   **Remember for the exam**

   | Format | Lowest address holds | Used by |
   |---|---|---|
   | Big-endian | Most significant byte | Network byte order (TCP/IP), Motorola 68000, IBM mainframes |
   | Little-endian | Least significant byte | Intel x86 (8086 onward), most ARM setups |
   | Bi-endian | Can switch | ARM, PowerPC, MIPS |

   - The names come from *Gulliver's Travels* (which end of an egg to break).

   </blockquote>
   </details>

68. **For a memory system, the cycle time is** *[nipu bhai mcq 750]*  
   (a) Same as the access time  
   (b) Longer than the access time  
   (c) Shorter than the access time  
   (d) multiple of the access time

   answer: b — Longer than the access time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Longer than the access time.** Cycle time includes the access time plus the extra recovery time the memory needs before it can accept the next request.

   **Why it is right.** *Access time* is the time from giving an address until the data comes out. After that, the memory may still be busy: its internal lines must settle, and in DRAM the read value must be written back into the cell, because reading a DRAM cell drains its charge. Only after this recovery can the next operation start. So:

   $$\text{Cycle time} = \text{Access time} + \text{Recovery time}$$

   Since recovery time is never negative, cycle time is normally longer than access time.

   **Why the other options are wrong**
   - (a) It can be nearly equal in some fast SRAMs, but the standard textbook answer is that cycle time is longer.
   - (c) Cycle time cannot be shorter than access time in a normal memory, because one access must finish first.
   - (d) There is no rule that it is an exact multiple of access time.

   **Remember for the exam**
   - Access time ≤ cycle time.
   - DRAM: cycle time clearly longer (write-back after read plus refresh).
   - Memory bandwidth depends on cycle time, not access time.
   - Interleaving hides the cycle time by letting other banks start while one bank recovers.

   </blockquote>
   </details>

69. **Memory consisting of electronic circuits attached into silicon chip is known as** *[nipu bhai mcq 751]*  
   (a) Magnetic core memory  
   (b) Semiconductor memory  
   (c) Thin film memory  
   (d) None of these

   answer: b — Semiconductor memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Semiconductor memory.** Memory built from electronic circuits (transistors and capacitors) on a silicon chip is called semiconductor memory.

   **Why it is right.** A *semiconductor* is a material like silicon whose ability to carry current can be controlled. Millions of tiny transistors are made on one silicon chip, forming an *integrated circuit (IC)*. When these circuits store bits, we get semiconductor memory. All modern RAM and ROM chips, cache and flash memory are of this kind. It has no moving parts, so it is fast, small and reliable.

   **Why the other options are wrong**
   - (a) Magnetic core memory stored bits in tiny magnetised iron rings (cores) threaded on wires; it was used in the 1950s–70s, before chips.
   - (c) Thin film memory used thin magnetic films on glass or metal, not silicon circuits.
   - (d) Since (b) is correct, "None of these" is wrong.

   **Remember for the exam**

   | Semiconductor memory | Volatile? | Example |
   |---|---|---|
   | SRAM | Yes | Cache |
   | DRAM | Yes | Main memory |
   | ROM / PROM / EPROM / EEPROM | No | Firmware, BIOS |
   | Flash | No | Pen drive, SSD |

   - *Volatile* means data is lost when power is turned off.

   </blockquote>
   </details>

70. **A dynamic RAM consists of** *[nipu bhai mcq 751]*  
   (a) 6 transistors  
   (b) 2 transistors and 2 capacitors  
   (c) 1 transistor and 1 capacitor  
   (d) None of these

   answer: c — 1 transistor and 1 capacitor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 transistor and 1 capacitor.** One DRAM cell stores a bit as charge on a single capacitor, with a single transistor acting as the on/off switch to reach it.

   **Why it is right.** *DRAM* (Dynamic RAM) keeps each bit as electric charge on a tiny *capacitor* (a part that holds charge): charged means 1, empty means 0. A single *transistor* connects the capacitor to the data line when that cell is selected. This "1T1C" cell is very small, so many bits fit on one chip, which makes DRAM cheap and dense. But the charge slowly leaks away, so every cell must be *refreshed* (read and rewritten) every few milliseconds. That need for refresh is why it is called "dynamic".

   ![Comparison of SRAM (6 transistors per bit, no refresh, used in cache) and DRAM (1 transistor plus 1 capacitor per bit, needs refresh, used in main memory)](images/microprocessor-and-computer-architecture-sram-vs-dram.webp)
   *Figure: SRAM cell vs DRAM cell. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) 6 transistors is the usual SRAM cell (a flip-flop), not DRAM.
   - (b) 2 transistors and 2 capacitors is not a standard DRAM cell.
   - (d) Since (c) is correct, "None of these" is wrong.

   **Remember for the exam**

   | Feature | SRAM | DRAM |
   |---|---|---|
   | Cell | 6 transistors (flip-flop) | 1 transistor + 1 capacitor |
   | Refresh needed | No | Yes |
   | Speed | Faster | Slower |
   | Density / cost per bit | Low density, costly | High density, cheap |
   | Used as | Cache | Main memory |

   </blockquote>
   </details>

71. **Spatial locality refers to the property that once a location is referenced** *[nipu bhai mcq 570]*  
   (a) It will not be referenced again  
   (b) It will be referenced again  
   (c) A nearby location will be referenced soon  
   (d) None of the above

   answer: c — A nearby location will be referenced soon  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A nearby location will be referenced soon.** Spatial locality means that after a program uses one memory address, it is likely to use addresses close to it very soon.

   **Why it is right.** *Locality of reference* is the habit of programs to use a small part of memory again and again over a short period. It has two kinds. *Spatial* locality ("space") is about nearby addresses: when a loop walks through an array, after `a[0]` it reads `a[1]`, `a[2]` and so on. Instructions also run one after another from neighbouring addresses. Caches use this by bringing a whole *block* (several neighbouring words) into the cache on a miss, not just the one word that was asked for.

   **Why the other options are wrong**
   - (a) Saying it will not be referenced again is the opposite of locality.
   - (b) "The same location will be referenced again" is *temporal* locality, not spatial.
   - (d) Since (c) is correct, "None of the above" is wrong.

   **Remember for the exam**

   | Type | Meaning | Example | Cache uses it by |
   |---|---|---|---|
   | Temporal | Same location reused soon | Loop counter, a variable `sum` | Keeping recently used data |
   | Spatial | Nearby location used soon | Array elements, sequential instructions | Fetching whole blocks |

   - Locality is the reason cache memory and the memory hierarchy work at all.

   </blockquote>
   </details>

72. **A storage area used to store data to compensate for the difference in speed at which the different units can handle data is** *[nipu bhai mcq 718]*  
   (a) memory  
   (b) buffer  
   (c) accumulator  
   (d) address

   answer: b — buffer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) buffer.** A buffer is a temporary storage area that holds data while it moves between two devices that work at different speeds.

   **Why it is right.** The CPU can send data millions of times faster than a printer can print it. If the CPU had to wait for the printer, it would waste time. Instead, the data is placed in a *buffer*, a block of memory set aside for this job. The fast side fills the buffer and goes on with other work; the slow side empties it at its own pace. Buffers usually work in *FIFO* order (first in, first out), so data leaves in the order it arrived.

   **Why the other options are wrong**
   - (a) Memory is the general storage of the computer; a buffer is a special part of memory used for speed matching.
   - (c) The accumulator is a CPU register that holds the result of arithmetic and logic operations.
   - (d) An address is the number that identifies a memory location, not a storage area.

   **Remember for the exam**
   - Buffer → matches speed between devices (e.g. keyboard buffer, printer buffer, network buffer).
   - Spooling (Simultaneous Peripheral Operations On-Line) → uses a disk as a large buffer for slow devices like printers.
   - Cache → a small fast memory that keeps frequently used data close to the CPU; a buffer just passes data through.

   </blockquote>
   </details>

73. **Dirty bit is used to show the** *[nipu bhai mcq 571]*  
   (a) Page with corrupted data  
   (b) Wrong page in the memory  
   (c) Page that is modified after being loaded into cache memory  
   (d) Page that is less frequently accessed

   answer: c — Page that is modified after being loaded into cache memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Page that is modified after being loaded into cache memory.** The dirty bit is a 1-bit flag that is set when a block (or page) has been changed since it was loaded.

   **Why it is right.** In a *write-back* cache, when the CPU writes data, only the copy in the cache is updated; main memory is updated later. So the cache must remember which blocks were changed. Each block has a *dirty bit*:
   - Dirty bit = 0 (clean): the block is the same as in main memory, so it can simply be thrown away when replaced.
   - Dirty bit = 1 (dirty): the block was modified, so it must be written back to main memory before it is replaced.

   This saves time, because unchanged blocks never need to be written back. The same idea is used in virtual memory: a dirty page must be written to disk before its frame is reused. GeeksforGeeks (UGC NET CS Dec 2018 question) gives the same answer.

   **Why the other options are wrong**
   - (a) Corrupted data is detected by parity or ECC bits, not by the dirty bit.
   - (b) A "wrong page" is not something the dirty bit tracks; a missing page causes a page fault.
   - (d) How often a page is used is tracked by reference/use bits for LRU or LFU replacement.

   **Remember for the exam**

   | Bit | Purpose |
   |---|---|
   | Valid bit | Is the cache line / page entry holding real data? |
   | Dirty (modified) bit | Was it changed? Write back before replacing |
   | Reference (use) bit | Was it used recently? Helps replacement |
   | Write-through | Cache and memory written together; no dirty bit needed |
   | Write-back | Only cache written; needs dirty bit |

   </blockquote>
   </details>

74. **In memory hierarchy moving from register to hard disk. Which of the following are false?** *[nipu bhai mcq 573]*  
   (a) Memory size increases  
   (b) Cost per unit decreases  
   (c) Access time decreases  
   (d) None of the above

   answer: c — Access time decreases  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Access time decreases.** This is the false statement: moving from registers down to the hard disk, access time *increases* (memory gets slower), it does not decrease.

   **Why it is right.** The *memory hierarchy* arranges storage in levels: registers → cache → main memory (RAM) → magnetic disk → optical disk/tape. As we go down:
   - **Size increases** — a disk holds terabytes, a register only a few bytes.
   - **Cost per bit decreases** — disk storage is much cheaper per bit than SRAM.
   - **Access time increases** — registers answer in under a nanosecond, a hard disk in milliseconds.

   So (a) and (b) are true, and (c) is the false one.

   ![Memory hierarchy pyramid from CPU registers at the top through cache, main memory, magnetic disk, optical disk to magnetic tape at the bottom, with capacity and access time increasing downward and cost per bit increasing upward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy design. Source: GeeksforGeeks.*

   **Why the other options are wrong** (they are true statements)
   - (a) Memory size really does increase going down.
   - (b) Cost per unit (per bit) really does decrease going down.
   - (d) "None of the above" is wrong because (c) is false.

   **Remember for the exam**

   | Going down the hierarchy | Change |
   |---|---|
   | Capacity | Increases |
   | Access time | Increases (slower) |
   | Cost per bit | Decreases |
   | Frequency of CPU access | Decreases |

   - Registers and cache are built from SRAM; main memory from DRAM.

   </blockquote>
   </details>

75. **Cache Memory** *[nipu bhai mcq 764]*  
   Which mapping allows a memory block to be placed in any cache line? [nipu bhai mcq 764]

   (a) Direct mapping  
   (b) Fully associative mapping  
   (c) Set-associative mapping  
   (d) Sequential mapping

   answer: b — Fully associative mapping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Fully associative mapping.** In fully associative mapping, any main-memory block can be placed in any line of the cache.

   **Why it is right.** *Cache mapping* is the rule that decides where a block from main memory may sit in the cache. In **fully associative** mapping there is no fixed place at all: a block goes into any free line, and the whole block number is kept as the *tag*. When the CPU looks for data, it must compare the tag with every line at the same time, which needs many comparators. This gives the most flexibility and no *conflict misses* (misses caused by two blocks fighting for the same line), but it is costly and practical only for small caches such as the TLB.

   ![Fully associative cache where a main memory block can map to any available cache line, each line holding a valid bit, tag and data block](images/microprocessor-and-computer-architecture-fully-associative-cache.webp)
   *Figure: Fully associative mapping. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Direct mapping lets a block go into exactly one fixed line: line = block number mod number of lines.
   - (c) Set-associative mapping lets a block go into any line, but only inside one fixed set.
   - (d) "Sequential mapping" is not a cache mapping technique.

   **Remember for the exam**

   | Mapping | Where a block can go | Address fields | Comparators |
   |---|---|---|---|
   | Direct | One fixed line (j mod m) | Tag, Line, Word | 1 |
   | Fully associative | Any line | Tag, Word | One per line |
   | k-way set associative | Any line in one set (j mod v) | Tag, Set, Word | k |

   - Direct mapping = 1-way set associative; fully associative = m-way (m = number of lines).

   </blockquote>
   </details>

## Intel 8085 & 8086 Microprocessors (38)

1. **Intel 8086 is a ___ bit processor.** *[nipu bhai mcq 274]*  
   (a) 8  
   (b) 16  
   (c) 32  
   (d) 64

   answer: b — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 16.** The Intel 8086 is a 16-bit processor: its ALU, registers and data bus all handle 16 bits at a time.

   **Why it is right.** The "bit size" of a processor is the number of bits it can process in one operation, which normally equals the width of its data bus and general registers. The 8086 (launched by Intel in 1978) has a 16-bit ALU, 16-bit registers (AX, BX, ...) and a 16-bit data bus, so it is a 16-bit microprocessor. Its address bus, however, is 20 bits wide.

   **Why the other options are wrong**
   - (a) 8-bit: that is the 8085 / 8080.
   - (c) 32-bit: that is the 80386 and 80486.
   - (d) 64-bit: modern x86-64 processors, much later.

   **Remember for the exam**

   | Processor | Data bits | Address lines | Memory |
   |---|---|---|---|
   | 4004 | 4 | 12 | 4 KB |
   | 8085 | 8 | 16 | 64 KB |
   | 8086 | 16 | 20 | 1 MB |
   | 8088 | 16 inside, 8-bit external bus | 20 | 1 MB |
   | 80286 | 16 | 24 | 16 MB |
   | 80386 | 32 | 32 | 4 GB |

   </blockquote>
   </details>

2. **Maximum memory addressable by Intel 8086 is:** *[nipu bhai mcq 275]*  
   (a) 64 KB  
   (b) 256 KB  
   (c) 1 MB  
   (d) 4 GB

   answer: c — 1 MB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 MB.** The 8086 has 20 address lines, so it can address $2^{20}$ = 1,048,576 bytes = 1 MB.

   **Why it is right.** Each address line carries one bit. With *n* address lines a processor can form $2^n$ different addresses, one per byte. The 8086 has 20 lines (A0–A19), so:

   $$2^{20} = 1{,}048{,}576 \text{ bytes} = 1 \text{ MB}$$

   Its registers are only 16 bits, so the 20-bit address is built from a segment and an offset: Physical address = Segment x 10H + Offset.

   **Why the other options are wrong**
   - (a) 64 KB = $2^{16}$; that is the memory limit of the 8085 (16 address lines), and also the size of one 8086 segment.
   - (b) 256 KB = $2^{18}$; no common Intel processor uses 18 address lines.
   - (d) 4 GB = $2^{32}$; that is the 80386 with 32 address lines.

   **Remember for the exam**
   - Addressable memory = $2^{\text{address lines}}$.
   - 8085: 16 lines → 64 KB; 8086: 20 lines → 1 MB; 80286: 24 lines → 16 MB; 80386: 32 lines → 4 GB.
   - 8086 I/O space: 16-bit port address → 64K ports.

   </blockquote>
   </details>

3. **Number of general-purpose registers in 8086 is:** *[nipu bhai mcq 275]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 10

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8.** The 8086 has eight 16-bit general-purpose registers: AX, BX, CX, DX, SP, BP, SI and DI.

   **Why it is right.** A *general-purpose register* is a small storage place inside the CPU that the programmer can use for data and addresses. GeeksforGeeks and Wikipedia both count eight in the 8086. They form two groups:
   - **Data registers** AX, BX, CX, DX — each can also be split into two 8-bit halves (AH/AL, BH/BL, CH/CL, DH/DL).
   - **Pointer and index registers** SP, BP, SI, DI — used mainly to hold offsets (addresses).

   **Why the other options are wrong**
   - (a) 4 counts only the data registers AX–DX; some books call only these "general purpose", but the standard count with pointer/index registers is 8.
   - (b) 6 matches no standard grouping.
   - (d) 10 is too many; segment registers, IP and FLAGS are not general-purpose.

   **Remember for the exam**

   | Register | Special use |
   |---|---|
   | AX | Accumulator — multiply, divide, I/O |
   | BX | Base — memory address base |
   | CX | Count — loop and shift counter |
   | DX | Data — high word in MUL/DIV, I/O port address |
   | SP / BP | Stack pointer / base pointer (stack segment) |
   | SI / DI | Source / destination index (string operations) |

   - Total programmer-visible registers in the 8086: 14 (8 general + 4 segment + IP + FLAGS).

   </blockquote>
   </details>

4. **Segment registers in 8086 are:** *[nipu bhai mcq 275]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** The 8086 has four 16-bit segment registers: CS, DS, SS and ES.

   **Why it is right.** The 8086 divides its 1 MB memory into *segments*, blocks of up to 64 KB. A *segment register* holds the starting address (divided by 16) of the segment currently in use. Four segments can be active at once, one for each register:
   - **CS** (Code Segment) — where the program instructions are.
   - **DS** (Data Segment) — where most variables are.
   - **SS** (Stack Segment) — where the stack is.
   - **ES** (Extra Segment) — an extra data area, used as the destination in string instructions.

   All four live in the Bus Interface Unit (BIU), because the BIU builds the physical address.

   **Why the other options are wrong**
   - (a), (b) 2 or 3 are too few; the 8086 has four.
   - (d) 5: the extra segment registers FS and GS (making 6) were added only in the 80386.

   **Remember for the exam**

   | Segment | Default offset register |
   |---|---|
   | CS | IP |
   | SS | SP, BP |
   | DS | BX, SI, direct address |
   | ES | DI (in string instructions) |

   - Each segment ≤ 64 KB; physical address = Segment x 10H + Offset.

   </blockquote>
   </details>

5. **Each segment in 8086 has a maximum size of:** *[nipu bhai mcq 275]*  
   (a) 16 KB  
   (b) 32 KB  
   (c) 64 KB  
   (d) 128 KB

   answer: c — 64 KB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 64 KB.** The offset inside a segment is a 16-bit number, so a segment can span at most $2^{16}$ = 65,536 bytes = 64 KB.

   **Why it is right.** In the 8086 a memory address has two parts: a *segment* (where the block starts) and an *offset* (how far into the block). The offset is held in a 16-bit register such as IP, SP, BX or SI. A 16-bit number can range from 0000H to FFFFH, which is 65,536 different values. So one segment covers at most 64 KB. Segments can start at any address that is a multiple of 16 (a *paragraph* boundary) and may overlap.

   **Why the other options are wrong**
   - (a) 16 KB would need only a 14-bit offset.
   - (b) 32 KB would need only a 15-bit offset.
   - (d) 128 KB would need a 17-bit offset, but 8086 registers are 16-bit.

   **Remember for the exam**
   - Segment size max = 64 KB; minimum spacing between segment starts = 16 bytes (1 paragraph).
   - 1 MB / 64 KB = 16 non-overlapping segments possible.
   - Only 4 segments (CS, DS, SS, ES) are active at a time.

   </blockquote>
   </details>

6. **Physical address calculation in 8086 is:** *[nipu bhai mcq 275]*  
   (a) Segment + Offset  
   (b) Segment × 16 + Offset  
   (c) Segment × 100h + Offset  
   (d) Offset only

   answer: b — Segment × 16 + Offset  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Segment x 16 + Offset.** The 8086 shifts the 16-bit segment value left by 4 bits (multiplies by 16 = 10H) and adds the 16-bit offset to get a 20-bit physical address.

   **Why it is right.** 8086 registers hold only 16 bits, but memory needs a 20-bit address. So the BIU combines two 16-bit numbers:

   $$\text{Physical address} = \text{Segment} \times 10\text{H} + \text{Offset}$$

   Multiplying by 10H (16) is the same as adding one hex 0 at the right end.

   Worked example: CS = 3000H, IP = 1234H.
   - Step 1: Shift the segment: 3000H x 10H = 30000H.
   - Step 2: Add the offset: 30000H + 1234H = **31234H** (a 20-bit address).

   **Why the other options are wrong**
   - (a) Plain Segment + Offset gives only about 17 bits and cannot reach 1 MB.
   - (c) Multiplying by 100H (256) shifts by 8 bits; that is not how the 8086 works.
   - (d) The offset alone is only 16 bits, enough for 64 KB, not 1 MB.

   **Remember for the exam**
   - Logical address is written as *Segment:Offset*, e.g. 3000:1234.
   - Many logical addresses can map to the same physical address (segments overlap).
   - Highest address = FFFFFH; the adder (Σ) that builds the address sits in the BIU.

   </blockquote>
   </details>

7. **Instruction queue size in 8086 is:** *[nipu bhai mcq 275]*  
   (a) 3 bytes  
   (b) 6 bytes  
   (c) 8 bytes  
   (d) 12 bytes

   answer: b — 6 bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 6 bytes.** The Bus Interface Unit of the 8086 has a 6-byte FIFO queue that prefetches upcoming instruction bytes.

   **Why it is right.** While the Execution Unit (EU) is busy executing one instruction, the Bus Interface Unit (BIU) uses the free bus time to *prefetch* (fetch in advance) the next instruction bytes from memory. These bytes wait in a 6-byte *queue*, which works in FIFO order (first in, first out). The EU takes the next instruction straight from the queue without waiting for memory. This overlap of fetch and execute is a simple form of *pipelining*. The queue is 6 bytes because the longest 8086 instruction is 6 bytes. On a jump or call the queue is flushed (emptied), because the prefetched bytes are no longer the next instructions.

   **Why the other options are wrong**
   - (a) 3 bytes is too small for the longest instruction.
   - (c), (d) 8 and 12 bytes are not 8086 values.

   **Remember for the exam**
   - 8086 queue = 6 bytes; 8088 queue = 4 bytes.
   - The BIU fetches a new word when at least 2 bytes of the queue are empty.
   - Queue is flushed on branch (JMP, CALL, RET, interrupts).

   </blockquote>
   </details>

8. **The two main units of 8086 are:** *[nipu bhai mcq 275]*  
   (a) ALU & CU  
   (b) EU & BIU  
   (c) ALU & FPU  
   (d) CU & MMU

   answer: b — EU & BIU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) EU & BIU.** The 8086 is split into two independent units: the Execution Unit (EU), which executes instructions, and the Bus Interface Unit (BIU), which talks to memory and I/O.

   **Why it is right.**
   - The **BIU** (Bus Interface Unit) handles all bus work: it fetches instructions, reads and writes data, and calculates the 20-bit physical address. It contains the segment registers (CS, DS, SS, ES), the instruction pointer (IP), the address adder and the 6-byte instruction queue.
   - The **EU** (Execution Unit) decodes and executes instructions. It contains the ALU, the control circuitry, the general registers (AX, BX, CX, DX, SP, BP, SI, DI) and the flag register.

   Because the two units work at the same time — the BIU fetching ahead while the EU executes — the 8086 gets a simple form of *pipelining*, which makes it faster.

   ![Block diagram of the 8086 microprocessor showing the BIU with segment registers, IP, address adder and 6-byte prefetch queue, and the EU with general purpose registers, ALU, control unit, operands and flags](images/microprocessor-and-computer-architecture-8086-block-diagram-biu-eu.jpg)
   *Figure: Block diagram of the 8086 (BIU and EU). Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) ALU and CU are parts inside the EU, not the two main units.
   - (c) The 8086 has no built-in FPU; floating point needs the separate 8087 coprocessor.
   - (d) The 8086 has no MMU; memory management hardware came with the 80286/80386.

   **Remember for the exam**

   | BIU holds | EU holds |
   |---|---|
   | CS, DS, SS, ES | AX, BX, CX, DX |
   | IP | SP, BP, SI, DI |
   | 6-byte queue | ALU, flag register |
   | Address adder (Σ) | Control unit / decoder |

   </blockquote>
   </details>

9. **The flag register in 8086 is of size:** *[nipu bhai mcq 275]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 32 bits

   answer: c — 16 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 16 bits.** The 8086 flag register is 16 bits wide, but only 9 of those bits are used as flags.

   **Why it is right.** A *flag* is a single bit that records a condition, such as "the last result was zero". The 8086 keeps its flags in one 16-bit register. Nine bits are active; the other 7 are unused. The 9 flags are of two types:
   - **6 status (condition) flags**, set by the ALU after an operation: CF (carry), PF (parity), AF (auxiliary carry), ZF (zero), SF (sign), OF (overflow).
   - **3 control flags**, set by the programmer to control the CPU: TF (trap, for single-stepping), IF (interrupt enable), DF (direction, for string operations).

   **Why the other options are wrong**
   - (a) 8 bits is the flag register size of the 8085 (with 5 flags).
   - (b) 12 bits is not a register size used in the 8086.
   - (d) 32 bits is the EFLAGS register of the 80386 onward.

   **Remember for the exam**

   | Processor | Flag register | Active flags |
   |---|---|---|
   | 8085 | 8-bit | 5 (S, Z, AC, P, CY) |
   | 8086 | 16-bit | 9 (6 status + 3 control) |
   | 80386 | 32-bit EFLAGS | more (adds VM, RF, etc.) |

   - OF and the 3 control flags (TF, IF, DF) are new in the 8086; the 8085 does not have them.

   </blockquote>
   </details>

10. **The Intel 8085 microprocessor is a ___ bit processor.** *[nipu bhai mcq 275]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

   answer: b — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 8.** The Intel 8085 is an 8-bit microprocessor: it has an 8-bit data bus, an 8-bit ALU and 8-bit registers.

   **Why it is right.** The 8085 (Intel, 1976) processes 8 bits of data in one operation. Its accumulator and general registers B, C, D, E, H, L are each 8 bits. Pairs like BC, DE and HL can be joined to hold a 16-bit address. Its address bus is 16 bits, so it can reach 64 KB of memory. The "5" in 8085 refers to its single +5 V power supply, which made it easier to use than the older 8080.

   **Why the other options are wrong**
   - (a) 4-bit was the Intel 4004 (1971).
   - (c) 16-bit is the 8086.
   - (d) 32-bit is the 80386.

   **Remember for the exam**

   | 8085 fact | Value |
   |---|---|
   | Data bus | 8-bit (AD0–AD7, multiplexed with low address) |
   | Address bus | 16-bit → 64 KB |
   | Power supply | Single +5 V |
   | Clock | 3 MHz (6 MHz crystal ÷ 2) |
   | Pins | 40-pin DIP |
   | Flags | 5 (S, Z, AC, P, CY) |
   | Interrupts | 5 hardware: TRAP, RST 7.5, RST 6.5, RST 5.5, INTR |

   </blockquote>
   </details>

11. **Clock frequency of Intel 8085 is typically:** *[nipu bhai mcq 275]*  
   (a) 1 MHz  
   (b) 3 MHz  
   (c) 6 MHz  
   (d) 12 MHz

   answer: b — 3 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3 MHz.** The standard Intel 8085 runs at 3 MHz; a 6 MHz crystal is connected to pins X1 and X2, and the chip divides it by 2 internally.

   **Why it is right.** The *clock* is a steady stream of pulses that times every step inside the CPU. The 8085 has a built-in clock generator. You connect a crystal to its X1 and X2 pins, and the chip divides the crystal frequency by 2 to make its operating clock. With the usual 6 MHz crystal, the 8085 runs at 3 MHz, so one *T-state* (one clock period) is about 333 ns. The CLK OUT pin gives this clock to other chips in the system. Faster versions (8085A-2 at 5 MHz, 8085AH-1 at 6 MHz) exist, but 3 MHz is the standard textbook value.

   **Why the other options are wrong**
   - (a) 1 MHz is lower than the standard 8085 rating.
   - (c) 6 MHz is the crystal frequency (or a special fast version), not the normal operating clock.
   - (d) 12 MHz is beyond any 8085 version.

   **Remember for the exam**
   - Operating frequency = crystal frequency ÷ 2.
   - T-state at 3 MHz = 1/3 MHz ≈ 0.33 µs.
   - 8086 clock: 5 MHz (8086), 8 MHz (8086-2), 10 MHz (8086-1); its clock comes from the external 8284 clock generator.

   </blockquote>
   </details>

12. **The Intel 8085 uses how many address lines?** *[nipu bhai mcq 275]*  
   (a) 8  
   (b) 12  
   (c) 16  
   (d) 20

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 16.** The 8085 has 16 address lines, A0–A15, so it can address $2^{16}$ = 65,536 bytes = 64 KB of memory.

   **Why it is right.** The 8085 has 40 pins, so to save pins it *multiplexes* (shares) some of them. The upper 8 address bits come out on A8–A15. The lower 8 address bits share pins AD0–AD7 with the 8-bit data bus. At the start of a machine cycle these pins carry the address, and the ALE (Address Latch Enable) signal tells an external latch (such as the 74LS373) to hold it. After that the same pins carry data. So in total the 8085 provides 16 address bits.

   **Why the other options are wrong**
   - (a) 8 lines would address only 256 bytes; 8 is the width of the data bus.
   - (b) 12 lines (4 KB) belong to the 4-bit Intel 4004.
   - (d) 20 lines (1 MB) belong to the 8086.

   **Remember for the exam**
   - Address lines → memory: 16 → 64 KB.
   - AD0–AD7 = multiplexed lower address + data; demultiplexed using ALE.
   - 8085 I/O addresses: 8-bit port number → 256 input + 256 output ports.
   - 8086 multiplexes AD0–AD15 and A16–A19/S3–S6.

   </blockquote>
   </details>

13. **Intel 8086 belongs to which generation of microprocessors?** *[nipu bhai mcq 275]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

   answer: c — Third  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Third.** Microprocessor generations are usually grouped by word size: 4-bit is first, 8-bit is second, 16-bit is third, so the 16-bit 8086 is a third-generation processor.

   **Why it is right.** As chip technology improved, each new generation could process more bits at once. The usual grouping found in textbooks and on GeeksforGeeks is:

   | Generation | Word size | Period (approx.) | Examples |
   |---|---|---|---|
   | First | 4-bit | 1971–73 | Intel 4004, 4040 |
   | Second | 8-bit | 1973–78 | Intel 8008, 8080, 8085, Motorola 6800, Zilog Z80 |
   | Third | 16-bit | 1978–80 | Intel 8086, 8088, 80186, 80286, Motorola 68000 |
   | Fourth | 32-bit | 1981–95 | Intel 80386, 80486, Motorola 68020 |
   | Fifth | 64-bit / superscalar | 1995 onward | Pentium family and later |

   The 8086 (1978) was Intel's first 16-bit processor, so it falls in the third generation.

   **Why the other options are wrong**
   - (a) First generation is 4-bit (4004).
   - (b) Second generation is 8-bit (8080, 8085).
   - (d) Fourth generation is 32-bit (80386, 80486).

   **Remember for the exam**
   - The 4004 (1971) is the first microprocessor in the world.
   - The 8088 (8-bit external bus version of 8086) was used in the first IBM PC (1981).
   - The 80286 introduced protected mode; the 80386 was the first 32-bit x86.

   </blockquote>
   </details>

14. **The stack in 8086 grows in which direction?** *[nipu bhai mcq 275]*  
   (a) Upward  
   (b) Downward  
   (c) Both  
   (d) None

   answer: b — Downward  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Downward.** In the 8086 the stack grows toward lower memory addresses: SP is decreased by 2 on every PUSH and increased by 2 on every POP.

   **Why it is right.** A *stack* is a LIFO (last in, first out) storage area in memory, used for return addresses, saved registers and local data. In the 8086 it lives in the Stack Segment (SS), and the *Stack Pointer* (SP) holds the offset of the current top of the stack. Since 8086 stack items are 16-bit words:
   - `PUSH AX`: first SP = SP − 2, then AX is stored at SS:SP.
   - `POP AX`: first AX is loaded from SS:SP, then SP = SP + 2.

   Because SP keeps getting smaller as items are added, the stack grows "downward" toward lower addresses. Wikipedia describes the 8086 stack as growing toward lower addresses.

   **Why the other options are wrong**
   - (a) Upward growth (SP increasing on push) is not how the 8086 works.
   - (c) The direction is fixed; it does not grow both ways.
   - (d) The stack clearly has a direction, so "None" is wrong.

   **Remember for the exam**
   - 8086 PUSH/POP work on 16-bit words only (SP changes by 2).
   - 8085 stack also grows downward; SP changes by 2 for each register pair push.
   - Stack address = SS x 10H + SP; BP is used to reach data inside the stack.
   - CALL pushes the return address; RET pops it.

   </blockquote>
   </details>

15. **Which register holds the address of the next instruction to be executed?** *[nipu bhai mcq 276]*  
   (a) SP  
   (b) BP  
   (c) IP  
   (d) AX

   answer: c — IP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IP.** In the 8086, the Instruction Pointer (IP) holds the offset address of the next instruction to be fetched and executed.

   **Why it is right.** Older processors like the 8085 call this register the *Program Counter* (PC). In the 8086 it is called the **Instruction Pointer (IP)**, a 16-bit register in the Bus Interface Unit. IP holds only the *offset*; the full address of the next instruction is CS:IP, that is CS x 10H + IP. After each instruction byte is fetched, IP moves forward. Jump, call and return instructions load a new value into IP (and sometimes CS) to change the flow of the program.

   **Why the other options are wrong**
   - (a) SP (Stack Pointer) points to the top of the stack.
   - (b) BP (Base Pointer) is used to access data inside the stack, such as function parameters.
   - (d) AX is the accumulator, used for arithmetic, multiply/divide and I/O.

   **Remember for the exam**

   | Register | Points to |
   |---|---|
   | IP (8086) / PC (8085) | Next instruction |
   | SP | Top of stack |
   | BP | Base of a stack frame |
   | SI / DI | Source / destination in string operations |
   | IR (general CPU) | The instruction now being decoded |

   - Programmers cannot write to IP with MOV; only jumps, calls, returns and interrupts change it.

   </blockquote>
   </details>

16. **Intel 8086 supports how many addressing modes?** *[nipu bhai mcq 276]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 10

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8.** The most common textbook list (for example on Tutorialspoint) gives 8 data addressing modes for the 8086.

   **Why it is right.** An *addressing mode* is the way an instruction tells the CPU where its operand (the data) is. The usual list of 8 is:

   | Mode | Example | Where the operand is |
   |---|---|---|
   | Immediate | `MOV AX, 0105H` | Inside the instruction |
   | Register | `MOV AX, BX` | In a register |
   | Direct | `MOV AX, [1592H]` | At a fixed memory offset |
   | Register indirect | `MOV AX, [BX]` | At the offset held in BX, SI or DI |
   | Based | `MOV AX, [BX+08H]` | Base register (BX/BP) + displacement |
   | Indexed | `MOV AX, [SI+10H]` | Index register (SI/DI) + displacement |
   | Based indexed | `MOV AX, [BX+SI]` | Base + index |
   | Based indexed with displacement | `MOV AX, [BX+SI+05H]` | Base + index + displacement |

   **Why the other options are wrong**
   - (a), (b) 4 and 6 leave out several standard modes.
   - (d) 10 is not the standard count; lists that go above 8 add the string, I/O, relative and implied modes, which are not data-memory modes in the usual sense.

   **Remember for the exam**
   - Fastest mode: register (no memory access). Immediate data is fetched along with the instruction.
   - `[BP]` uses the stack segment (SS) by default; `[BX]`, `[SI]`, `[DI]` use the data segment (DS).
   - 8085 has 5 addressing modes: immediate, register, direct, register indirect, implied.

   </blockquote>
   </details>

17. **The 8086 divides memory into blocks called:** *[nipu bhai mcq 276]*  
   (a) Words  
   (b) Segments  
   (c) Pages  
   (d) Clusters

   answer: b — Segments  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Segments.** The 8086 divides its 1 MB memory into logical blocks called segments, each up to 64 KB long.

   **Why it is right.** *Memory segmentation* means splitting memory into separate areas for different purposes. The 8086 needs it because its registers are 16 bits (they can address only 64 KB) while the memory is 1 MB. Each segment starts at an address given by a segment register (CS, DS, SS or ES), and any byte inside it is reached by a 16-bit offset. Segmentation also keeps code, data and stack apart, which makes programs easier to manage and to move (relocate) in memory.

   **Why the other options are wrong**
   - (a) A word is just 2 bytes of data, not a block of memory.
   - (c) Pages are fixed-size blocks used in *paging* (virtual memory), which came with the 80386.
   - (d) Clusters are groups of disk sectors used by a file system, not memory blocks.

   **Remember for the exam**

   | Point | Value |
   |---|---|
   | Max segment size | 64 KB |
   | Segment start | Any multiple of 16 bytes (paragraph boundary) |
   | Active segments at once | 4 (CS, DS, SS, ES) |
   | Physical address | Segment x 10H + Offset |
   | Benefit | 20-bit address from 16-bit registers; code/data/stack kept separate; easy relocation |

   </blockquote>
   </details>

18. **The minimum and maximum mode in 8086 are decided by:** *[nipu bhai mcq 276]*  
   (a) A15 pin  
   (b) MN/MX pin  
   (c) CLK pin  
   (d) READY pin

   answer: b — MN/MX pin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) MN/MX pin.** Pin 33 of the 8086, called MN/MX̄ (minimum/maximum), tells the chip which mode to work in.

   The 8086 can run in two modes. In **minimum mode** the 8086 is the only processor in the system, so it makes all the bus control signals (like RD, WR, ALE, M/IO) by itself. In **maximum mode** the 8086 works with other processors, such as the 8087 math coprocessor. Then a separate chip, the **8288 bus controller**, makes the bus control signals. The level on the MN/MX̄ pin picks the mode:

   - MN/MX̄ = 1 (tied to +5 V) → minimum mode
   - MN/MX̄ = 0 (tied to ground) → maximum mode

   **Why the other options are wrong:**
   - (a) A15 is just one line of the address bus. It carries an address bit, not a mode.
   - (c) CLK gives the clock pulses that time every operation.
   - (d) READY lets a slow memory or I/O device ask the CPU to wait (insert wait states).

   **Remember for the exam:**

   | Point | Minimum mode | Maximum mode |
   |---|---|---|
   | MN/MX̄ level | High (1) | Low (0) |
   | Processors | Single 8086 | 8086 + coprocessors (8087, 8089) |
   | Who makes bus control signals | 8086 itself | 8288 bus controller |
   | Extra chip | None | 8288 (and 8289 bus arbiter) |

   - The 8086 is a 40-pin chip; some pins have different jobs in the two modes.

   </blockquote>
   </details>

19. **Which of the following is NOT a flag in 8086?** *[nipu bhai mcq 276]*  
   (a) Carry Flag  
   (b) Zero Flag  
   (c) Overflow Flag  
   (d) Program Counter Flag

   answer: d — Program Counter Flag  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Program Counter Flag.** There is no flag with this name. The 8086 does not even have a "program counter"; it uses the **IP (Instruction Pointer)** register for that job.

   A **flag** is a single bit that records something about the last result, or controls how the CPU behaves. The 8086 has a 16-bit flag register, but only **9 bits are used**. They are split into two groups:

   - **6 status flags** — set by the result of arithmetic/logic: CF, PF, AF, ZF, SF, OF.
   - **3 control flags** — set by the programmer to control the CPU: TF, IF, DF.

   **Why the other options are wrong:**
   - (a) Carry Flag (CF) is a real status flag. It is set when an addition makes a carry out of the top bit (or a subtraction needs a borrow).
   - (b) Zero Flag (ZF) is a real status flag. It is set when the result is zero.
   - (c) Overflow Flag (OF) is a real status flag. It is set when a signed result is too big to fit.

   **Remember for the exam:**

   | Flag | Type | Set (=1) when |
   |---|---|---|
   | CF Carry | Status | Carry/borrow out of the MSB |
   | PF Parity | Status | Low byte of result has even number of 1s |
   | AF Auxiliary carry | Status | Carry from bit 3 to bit 4 (used in BCD) |
   | ZF Zero | Status | Result is zero |
   | SF Sign | Status | MSB of result is 1 (negative) |
   | OF Overflow | Status | Signed result does not fit |
   | TF Trap | Control | Single-step (debug) mode on |
   | IF Interrupt | Control | Maskable interrupts (INTR) allowed |
   | DF Direction | Control | String instructions go high → low address |

   - 8085 has only 5 flags (S, Z, AC, P, CY); 8086 adds OF, TF, IF, DF.

   </blockquote>
   </details>

20. **The maximum clock frequency of Intel 8086 is:** *[nipu bhai mcq 276]*  
   (a) 5 MHz  
   (b) 8 MHz  
   (c) 10 MHz  
   (d) 12 MHz

   answer: c — 10 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 10 MHz.** Intel sold the 8086 in three speed grades, and the fastest one, the 8086-1, runs at 10 MHz.

   The **clock frequency** is how many clock pulses the CPU gets per second. Each pulse moves the work one step forward, so a higher clock means a faster chip. Intel's datasheet lists:

   | Version | Maximum clock |
   |---|---|
   | 8086 | 5 MHz |
   | 8086-2 | 8 MHz |
   | 8086-1 | 10 MHz |

   So the highest clock for the 8086 family is 10 MHz.

   **Why the other options are wrong:**
   - (a) 5 MHz is the speed of the basic 8086, not the maximum of the family.
   - (b) 8 MHz is the 8086-2 version, still lower than the 8086-1.
   - (d) 12 MHz was never an official 8086 speed grade.

   **Remember for the exam:**
   - 8086 was released in **1978**. It is a **16-bit** processor with a **16-bit data bus** and a **20-bit address bus** (1 MB memory).
   - It comes in a **40-pin DIP** package and uses the **8284** chip as its clock generator.
   - The 8086 clock has a **33% duty cycle** (high for one-third of the period).
   - The 8088 is the same CPU but with an 8-bit external data bus; it was used in the first IBM PC.
   - The 8085 runs at about 3 MHz (3.07 MHz typical).

   </blockquote>
   </details>

21. **In 8086, the BIU (Bus Interface Unit) is responsible for:** *[nipu bhai mcq 276]*  
   (a) Execution of instructions  
   (b) Fetching instructions and data  
   (c) Arithmetic operations  
   (d) Handling interrupts

   answer: b — Fetching instructions and data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Fetching instructions and data.** The BIU (Bus Interface Unit) is the part of the 8086 that talks to memory and I/O. It fetches instructions and reads/writes data over the bus.

   The 8086 is split into two units that work at the same time:

   - **BIU (Bus Interface Unit):** fetches instruction bytes from memory, reads and writes data, and makes the **20-bit physical address** (Segment × 10H + Offset). It holds the segment registers (CS, DS, SS, ES), the IP, the address adder and the **6-byte instruction queue**.
   - **EU (Execution Unit):** takes instructions from the queue, decodes them and executes them using the **ALU** (Arithmetic Logic Unit), the general registers and the flag register.

   Because the BIU fills the queue while the EU executes, fetch and execute overlap. This is a simple form of pipelining.

   ![Block diagram of the 8086 microprocessor showing the BIU with segment registers, IP, address adder and 6-byte prefetch queue, and the EU with general purpose registers, ALU, control unit and flags](images/microprocessor-and-computer-architecture-8086-block-diagram-biu-eu.jpg)
   *Figure: 8086 block diagram — BIU on top, EU below. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Executing instructions is the EU's job.
   - (c) Arithmetic is done by the ALU, which is inside the EU.
   - (d) Interrupts are handled by the CPU as a whole (control logic and EU), not by the BIU's bus job.

   **Remember for the exam:**

   | BIU has | EU has |
   |---|---|
   | CS, DS, SS, ES | AX, BX, CX, DX |
   | IP | SP, BP, SI, DI |
   | Address adder (Σ) | ALU |
   | 6-byte queue | Flag register, control unit |

   </blockquote>
   </details>

22. **Which microprocessor introduced the concept of pipelining first?** *[nipu bhai mcq 276]*  
   (a) Intel 8085  
   (b) Intel 8086  
   (c) Intel 80286  
   (d) Intel 80386

   answer: b — Intel 8086  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Intel 8086.** The 8086 was the first Intel processor to overlap fetching and executing instructions, using its **instruction prefetch queue**.

   **Pipelining** means doing several steps of different instructions at the same time, like an assembly line. In the 8086, the **BIU** (Bus Interface Unit) fetches the next instruction bytes into a 6-byte queue while the **EU** (Execution Unit) is still executing the current instruction. So "fetch" and "execute" run in parallel. This simple two-stage overlap is why textbooks say pipelining started with the 8086. (Big mainframe computers used pipelining earlier, but among these Intel chips, the 8086 is the answer.)

   **Why the other options are wrong:**
   - (a) Intel 8085 fetches and executes one instruction at a time. It has no queue, so there is no overlap.
   - (c) Intel 80286 came after the 8086 (1982). It used a deeper pipeline, but it was not the first.
   - (d) Intel 80386 (1985) also came later. The 80486 was the first Intel chip with a tightly pipelined 5-stage integer unit.

   **Remember for the exam:**

   | Processor | Year | Pipeline point |
   |---|---|---|
   | 8085 | 1976 | No pipelining |
   | 8086 | 1978 | 2-stage overlap (BIU fetch + EU execute), 6-byte queue |
   | 8088 | 1979 | Same idea, 4-byte queue |
   | 80486 | 1989 | 5-stage pipeline, on-chip cache and FPU |
   | Pentium | 1993 | Superscalar: two pipelines (U and V) |

   </blockquote>
   </details>

23. **The size of an instruction in 8086 can vary from:** *[nipu bhai mcq 276]*  
   (a) 1 to 3 bytes  
   (b) 1 to 4 bytes  
   (c) 1 to 6 bytes  
   (d) 1 to 7 bytes

   answer: c — 1 to 6 bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 to 6 bytes.** An 8086 instruction is between 1 and 6 bytes long, and this is why its prefetch queue is also 6 bytes.

   The 8086 uses **variable-length instructions**. A short instruction needs only the opcode; a long one also carries addressing information and data. The parts are:

   - **Opcode** (1 byte) — says what to do.
   - **MOD-REG-R/M byte** (1 byte) — says which registers or memory mode to use.
   - **Displacement** (0, 1 or 2 bytes) — an offset for memory addressing.
   - **Immediate data** (0, 1 or 2 bytes) — a constant value.

   Maximum: 1 + 1 + 2 + 2 = **6 bytes**. Examples: `MOV AX, BX` is 2 bytes, `MOV BX, 4050H` is 3 bytes, and `PUSH AX` is just 1 byte.

   **Why the other options are wrong:**
   - (a) 1 to 3 bytes is the range for the **8085**, not the 8086.
   - (b) 1 to 4 bytes is too small; it cannot hold an instruction with both a 16-bit displacement and 16-bit data.
   - (d) 1 to 7 bytes is not the standard range for the 8086.

   **Remember for the exam:**

   | Point | 8085 | 8086 |
   |---|---|---|
   | Instruction length | 1 to 3 bytes | 1 to 6 bytes |
   | Instruction queue | None | 6 bytes (8088: 4 bytes) |
   | Data bus | 8-bit | 16-bit |
   | Address bus | 16-bit (64 KB) | 20-bit (1 MB) |

   - The 6-byte queue size was chosen to match the longest instruction.

   </blockquote>
   </details>

24. **In 8086, the default segment register for stack operations is:** *[nipu bhai mcq 277]*  
   (a) DS  
   (b) SS  
   (c) CS  
   (d) ES

   answer: b — SS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SS.** SS (Stack Segment) is the default segment for all stack work, such as PUSH, POP, CALL and RET.

   The 8086 divides memory into **segments** of up to 64 KB. A **segment register** holds the start of a segment, and an **offset** register points inside it. The physical address is:

   $Physical\ address = Segment \times 10H + Offset$

   For the stack, the CPU always pairs **SS with SP** (Stack Pointer) for PUSH/POP. It also uses SS by default when **BP** (Base Pointer) is used to reach data on the stack, like function parameters.

   **Why the other options are wrong:**
   - (a) DS (Data Segment) is the default for normal data, used with BX, SI, DI.
   - (c) CS (Code Segment) holds the program code, used with IP.
   - (d) ES (Extra Segment) is an extra data segment, used as the destination (with DI) in string instructions.

   **Remember for the exam:**

   | Segment | Default offset register(s) | Used for |
   |---|---|---|
   | CS | IP | Fetching instructions |
   | SS | SP, BP | Stack operations |
   | DS | BX, SI, DI, direct address | Data |
   | ES | DI (string destination) | String operations |

   - A segment override prefix (like `ES:`) can change the default segment, but CS:IP and SS:SP for PUSH/POP cannot be overridden.

   </blockquote>
   </details>

25. **Which register in 8086 holds the address of the next instruction within a code segment?** *[nipu bhai mcq 277]*  
   (a) IP  
   (b) BP  
   (c) SP  
   (d) AX

   answer: a — IP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) IP.** IP (Instruction Pointer) holds the offset of the next instruction to be fetched inside the code segment (CS).

   In the 8086, the next instruction's full address is **CS:IP**, which means CS × 10H + IP. After each fetch the BIU moves IP forward. Jumps, calls and returns change IP (and sometimes CS) to move the program to a new place. IP does the job that the **Program Counter (PC)** does in the 8085.

   **Why the other options are wrong:**
   - (b) BP (Base Pointer) points to data in the stack segment, often function parameters.
   - (c) SP (Stack Pointer) points to the top of the stack.
   - (d) AX is the accumulator, a general-purpose data register used for arithmetic and I/O.

   **Remember for the exam:**

   | Register | Full name | Job |
   |---|---|---|
   | IP | Instruction Pointer | Offset of next instruction (with CS) |
   | SP | Stack Pointer | Top of stack (with SS) |
   | BP | Base Pointer | Data on the stack (with SS) |
   | SI | Source Index | Source in string operations (with DS) |
   | DI | Destination Index | Destination in string operations (with ES) |
   | AX | Accumulator | Arithmetic, MUL/DIV, I/O |
   | CX | Count | Loop and repeat counter |

   - IP is in the **BIU**; AX, BX, CX, DX, SP, BP, SI, DI are in the **EU**.

   </blockquote>
   </details>

26. **What is the size of the address bus in 8085?** *[nipu bhai mcq 277]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

   answer: c — 16 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 16 bits.** The 8085 has 16 address lines (A0–A15), so its address bus is 16 bits wide.

   The **address bus** carries the address of the memory location or I/O port the CPU wants. Its width decides how many locations the CPU can reach: $2^{16} = 65{,}536$ = **64 KB**.

   To save pins, the 8085 sends the **lower 8 address bits (A0–A7) on the same pins as the 8-bit data bus (AD0–AD7)**. This is called **multiplexing**. The **ALE** (Address Latch Enable) signal tells an outside latch to catch the address part first. The upper 8 bits (A8–A15) have their own pins.

   **Why the other options are wrong:**
   - (a) 8 bits is the 8085's **data bus**, not its address bus.
   - (b) 12 bits is not used by the 8085; it would give only 4 KB.
   - (d) 20 bits is the **8086** address bus (1 MB).

   **Remember for the exam:**

   | Feature | 8085 | 8086 |
   |---|---|---|
   | Data bus | 8-bit | 16-bit |
   | Address bus | 16-bit | 20-bit |
   | Memory | 64 KB | 1 MB |
   | Multiplexed lines | AD0–AD7 | AD0–AD15 |
   | I/O ports | 256 (8-bit port address) | 65,536 |
   | Pins | 40 | 40 |

   </blockquote>
   </details>

27. **In 8086, which flag is set when the result of an operation is zero?** *[nipu bhai mcq 277]*  
   (a) CF  
   (b) ZF  
   (c) SF  
   (d) OF

   answer: b — ZF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ZF.** ZF (Zero Flag) becomes 1 when the result of an arithmetic or logic operation is zero.

   For example, `SUB AX, AX` gives 0, so ZF = 1. If the result is anything else, ZF = 0. The compare instruction `CMP` subtracts two values without saving the result, so ZF = 1 tells you the two values are **equal**. Jumps such as `JZ`/`JE` (jump if zero/equal) and `JNZ`/`JNE` read this flag.

   **Why the other options are wrong:**
   - (a) CF (Carry Flag) is set when there is a carry out of (or a borrow into) the most significant bit.
   - (c) SF (Sign Flag) copies the most significant bit of the result; 1 means the result is negative.
   - (d) OF (Overflow Flag) is set when a signed result is too large to fit in the register.

   **Remember for the exam:**

   | Flag | Set when | Jump that uses it |
   |---|---|---|
   | ZF | Result = 0 | JZ / JE, JNZ / JNE |
   | CF | Carry or borrow from MSB | JC, JNC |
   | SF | MSB of result = 1 | JS, JNS |
   | OF | Signed overflow | JO, JNO |
   | PF | Even number of 1s in low byte | JP / JPE, JNP / JPO |

   - The 8086 has 9 flags: 6 status (CF, PF, AF, ZF, SF, OF) and 3 control (TF, IF, DF).

   </blockquote>
   </details>

28. **What is the size of the program counter in 8085?** *[nipu bhai mcq 277]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

   answer: c — 16 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 16 bits.** The program counter (PC) of the 8085 is 16 bits, because it must hold a full 16-bit memory address.

   The **program counter** holds the address of the next instruction to fetch. After each fetch, the CPU adds one to it. Since the 8085 has a 16-bit address bus (64 KB of memory), any register that holds a memory address must be 16 bits. That is why both the **PC** and the **SP** (Stack Pointer) are 16-bit registers.

   **Why the other options are wrong:**
   - (a) 8 bits is the size of the accumulator and the general registers (B, C, D, E, H, L), not the PC.
   - (b) 12 bits could address only 4 KB; the 8085 does not use it.
   - (d) 20 bits matches the 8086 address size, but the 8086 uses CS:IP, not a 20-bit PC.

   **Remember for the exam:**

   | 8085 register | Size |
   |---|---|
   | Accumulator (A) | 8-bit |
   | B, C, D, E, H, L | 8-bit each |
   | Pairs BC, DE, HL | 16-bit |
   | Flag register | 8-bit (5 flags used) |
   | Program Counter (PC) | 16-bit |
   | Stack Pointer (SP) | 16-bit |
   | Instruction register | 8-bit |

   - The 8085 has 6 general-purpose 8-bit registers.

   </blockquote>
   </details>

29. **The 8086 microprocessor can access up to how much memory?** *[nipu bhai mcq 277]*  
   (a) 64 KB  
   (b) 256 KB  
   (c) 1 MB  
   (d) 4 GB

   answer: c — 1 MB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 MB.** The 8086 has a 20-bit address bus, and $2^{20} = 1{,}048{,}576$ bytes = **1 MB**.

   The address bus width fixes how many different addresses the CPU can make. Each extra line doubles the space. The 8086 registers are only 16 bits, so it builds a 20-bit address with **segmentation**:

   $Physical\ address = Segment \times 10H + Offset$

   Example: CS = 2000H, IP = 0050H → 20000H + 0050H = **20050H**. Each segment can be at most 64 KB, because the offset is 16 bits.

   **Why the other options are wrong:**
   - (a) 64 KB is the memory of the **8085** (16-bit address bus), or the size of one 8086 segment.
   - (b) 256 KB would need an 18-bit address bus.
   - (d) 4 GB needs a 32-bit address bus — that is the **80386**.

   **Remember for the exam:**

   | Processor | Address bus | Memory |
   |---|---|---|
   | 8085 | 16-bit | 64 KB |
   | 8086 / 8088 | 20-bit | 1 MB |
   | 80286 | 24-bit | 16 MB |
   | 80386 / 80486 | 32-bit | 4 GB |
   | Pentium Pro | 36-bit | 64 GB |

   </blockquote>
   </details>

30. **In 8085, which register pair is used as a 16-bit register?** *[nipu bhai mcq 277]*  
   (a) HL  
   (b) BC  
   (c) DE  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** In the 8085, BC, DE and HL can each join two 8-bit registers into one 16-bit register pair.

   The 8085 has six 8-bit general-purpose registers: B, C, D, E, H and L. When a program needs a 16-bit value (such as a memory address), it can use them in fixed pairs. The first register holds the **high byte** and the second holds the **low byte**:

   - **BC** → B = high, C = low
   - **DE** → D = high, E = low
   - **HL** → H = high, L = low

   Instructions like `LXI H, 2050H` (load a 16-bit value), `INX B` (add 1 to the pair) and `DAD D` (add a pair to HL) work on pairs. The **HL pair** is special: it acts as the **memory pointer**, and the letter **M** in instructions like `MOV A, M` means "the memory location whose address is in HL".

   **Why the other options alone are incomplete:**
   - (a) HL is a valid pair, but not the only one.
   - (b) BC is a valid pair, but not the only one.
   - (c) DE is a valid pair, but not the only one.

   **Remember for the exam:**
   - Valid pairs: **BC, DE, HL** (and **PSW** = A + flags, used only in PUSH/POP).
   - Pairs like BD or CE are **not** allowed.
   - HL = memory pointer (M). `XCHG` swaps HL with DE.
   - PC and SP are 16-bit registers on their own, not pairs.

   </blockquote>
   </details>

31. **The 8086 microprocessor has how many pins?** *[nipu bhai mcq 277]*  
   (a) 20  
   (b) 32  
   (c) 40  
   (d) 64

   answer: c — 40  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 40.** The 8086 comes in a 40-pin DIP (Dual In-line Package).

   A 40-pin package was standard and cheap in the 1970s, but the 8086 has 20 address lines, 16 data lines, and many control signals — far more than 40. Intel solved this with **multiplexing**: one pin carries different signals at different times.

   - **AD0–AD15** carry the address first, then data. The **ALE** signal marks when the address is on the pins.
   - **A16/S3–A19/S6** carry the high address bits first, then status bits.
   - Some pins (24–31) have one meaning in minimum mode and another in maximum mode, chosen by the **MN/MX̄** pin (pin 33).

   **Why the other options are wrong:**
   - (a) 20 pins are far too few for a 16-bit CPU with a 20-bit address bus.
   - (b) 32 pins is not the 8086 package size.
   - (d) 64 pins is not used; the 68000 used a 64-pin package, not the 8086.

   **Remember for the exam:**

   | Chip | Pins |
   |---|---|
   | 8085 | 40 |
   | 8086 / 8088 | 40 |
   | 8255 PPI | 40 |
   | 8259 PIC | 28 |
   | 8253/8254 timer | 24 |
   | 80286 | 68 |
   | 80386 | 132 (PGA) |

   - Power: Vcc pin 40, GND pins 1 and 20. Clock: pin 19. RESET: pin 21.

   </blockquote>
   </details>

32. **Which flag indicates arithmetic overflow in 8086?** *[nipu bhai mcq 277]*  
   (a) CF  
   (b) ZF  
   (c) OF  
   (d) SF

   answer: c — OF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) OF.** OF (Overflow Flag) is set when a **signed** arithmetic result is too big or too small to fit in the register.

   With 8 bits, signed numbers go from −128 to +127. If you add 100 + 100 = 200, the true answer does not fit. The 8-bit result looks like a negative number, so OF = 1 to warn you. Overflow happens when two numbers with the **same sign** are added and the result has the **opposite sign**. In hardware, OF = (carry into MSB) XOR (carry out of MSB).

   **Why the other options are wrong:**
   - (a) CF (Carry Flag) shows a carry out of the top bit. It is the overflow sign for **unsigned** numbers, not signed ones.
   - (b) ZF (Zero Flag) shows that the result is zero.
   - (d) SF (Sign Flag) just copies the top bit of the result (1 = negative). It does not say whether the result is correct.

   **Remember for the exam:**

   | Case (8-bit) | CF | OF |
   |---|---|---|
   | 255 + 1 (unsigned wrap) | 1 | 0 |
   | 127 + 1 = −128 (signed wrap) | 0 | 1 |
   | −128 + (−1) | 1 | 1 |

   - CF → unsigned overflow; OF → signed overflow.
   - `INTO` calls interrupt type 4 if OF = 1. `JO` jumps if OF = 1.
   - The 8085 has **no** overflow flag; the 8086 added it.

   </blockquote>
   </details>

33. **The 8085 microprocessor has how many machine cycles?** *[nipu bhai mcq 278]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 5.** The 8085 has five basic machine cycles: Opcode Fetch, Memory Read, Memory Write, I/O Read and I/O Write.

   A **machine cycle** is the time the CPU needs for one bus operation, such as reading one byte from memory. Each machine cycle is made of several **T-states** (one T-state = one clock period). An instruction is made of one or more machine cycles; the first one is always **Opcode Fetch**.

   Note: some books list **7** machine cycles, because they also count **Interrupt Acknowledge** and **Bus Idle**. Since 7 is not an option here, the answer is the 5 basic cycles.

   **Why the other options are wrong:**
   - (a) 2 counts only read and write, and leaves out fetch and I/O.
   - (b) 3 counts only opcode fetch, memory read and memory write, and leaves out I/O.
   - (c) 4 leaves out one of the five basic bus operations.

   **Remember for the exam:**

   | Machine cycle | T-states | IO/M̄ S1 S0 |
   |---|---|---|
   | Opcode Fetch | 4 (or 6) | 0 1 1 |
   | Memory Read | 3 | 0 1 0 |
   | Memory Write | 3 | 0 0 1 |
   | I/O Read | 3 | 1 1 0 |
   | I/O Write | 3 | 1 0 1 |
   | Interrupt Acknowledge | 6 or 3 | 1 1 1 |
   | Bus Idle | — | 0 0 0 |

   - Instruction cycle = fetch + execute; it is made of machine cycles, which are made of T-states.

   </blockquote>
   </details>

34. **Which of the following is a general-purpose register in Intel 80386/80486?** *[nipu bhai mcq 278]*  
   (a) AX  
   (b) BX  
   (c) CX  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** In the 80386/80486, AX, BX and CX are the lower 16 bits of the 32-bit general-purpose registers EAX, EBX and ECX, so all three are general-purpose registers.

   The 80386 widened the 8086 registers to 32 bits and put an **E** (for "extended") in front of the name. The old 16-bit names still work and refer to the lower half, so old 8086 programs still run. A **general-purpose register** is one that can hold data or addresses for many kinds of instructions, not just one special job.

   **Why each option alone is incomplete:**
   - (a) AX is general-purpose (accumulator), but so are BX and CX.
   - (b) BX is general-purpose (base), but so are AX and CX.
   - (c) CX is general-purpose (count), but so are AX and BX.

   **Remember for the exam:**

   | 32-bit | 16-bit | 8-bit | Usual job |
   |---|---|---|---|
   | EAX | AX | AH, AL | Accumulator, MUL/DIV, I/O |
   | EBX | BX | BH, BL | Base pointer to data |
   | ECX | CX | CH, CL | Counter for LOOP, REP, shifts |
   | EDX | DX | DH, DL | Data, I/O port address, MUL/DIV high part |
   | ESI, EDI | SI, DI | — | Source/destination index |
   | ESP, EBP | SP, BP | — | Stack pointer, base pointer |

   - The 80386 has **8** 32-bit general-purpose registers, a **32-bit** data bus and a **32-bit** address bus (4 GB).
   - EFLAGS and EIP are the 32-bit versions of FLAGS and IP.

   </blockquote>
   </details>

35. **The Intel 8085 microprocessor has a 16-bit address bus. How much memory can it address?** *[nipu bhai mcq clouditorg exam]*  
   (a) 256 KB  
   (b) 64 KB  
   (c) 16 KB  
   (d) 1 MB

   answer: b — 64 KB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 64 KB.** A 16-bit address bus can make $2^{16} = 65{,}536$ different addresses, and 65,536 bytes = 64 KB.

   Step 1: Number of addresses = $2^{n}$, where n is the number of address lines. Here n = 16.

   Step 2: $2^{16} = 65{,}536$.

   Step 3: Each address points to one byte, and 1 KB = 1024 bytes, so 65,536 / 1024 = **64 KB**.

   The address range is **0000H to FFFFH**.

   **Why the other options are wrong:**
   - (a) 256 KB needs $2^{18}$, so 18 address lines.
   - (c) 16 KB needs only $2^{14}$, so 14 address lines.
   - (d) 1 MB needs $2^{20}$, so 20 address lines — that is the 8086.

   **Remember for the exam:**

   | Address lines | Memory |
   |---|---|
   | 10 | 1 KB |
   | 16 | 64 KB (8085) |
   | 20 | 1 MB (8086) |
   | 24 | 16 MB (80286) |
   | 32 | 4 GB (80386) |

   - Quick rule: 10 lines = 1 K, 20 lines = 1 M, 30 lines = 1 G. Each extra line doubles the memory.
   - Number of address lines needed = $\log_2(\text{memory size in bytes})$.

   </blockquote>
   </details>

36. **Which statement correctly compares the 8085 and 8086 microprocessors?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8085 is a 16-bit processor and 8086 is an 8-bit processor  
   (b) 8085 has a 20-bit address bus  
   (c) 8085 supports a pipelined architecture but 8086 does not  
   (d) 8086 can access 1 MB of memory while 8085 can access only 64 KB

   answer: d — 8086 can access 1 MB of memory while 8085 can access only 64 KB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 8086 can access 1 MB of memory while 8085 can access only 64 KB.** The 8086 has a 20-bit address bus ($2^{20}$ = 1 MB) and the 8085 has a 16-bit address bus ($2^{16}$ = 64 KB).

   The 8085 is an older **8-bit** processor: its data bus and ALU work on 8 bits at a time. The 8086 is a **16-bit** processor. It also has a bigger address bus and a 6-byte instruction queue, so it can fetch the next instruction while executing the current one (simple pipelining).

   **Why the other options are wrong:**
   - (a) It is the other way round: 8085 is 8-bit and 8086 is 16-bit.
   - (b) The 8085 has a 16-bit address bus. The 20-bit address bus belongs to the 8086.
   - (c) Again reversed: the 8086 has the prefetch queue (pipelining); the 8085 has none.

   **Remember for the exam:**

   | Feature | 8085 | 8086 |
   |---|---|---|
   | Type | 8-bit | 16-bit |
   | Data bus | 8 lines | 16 lines |
   | Address bus | 16 lines | 20 lines |
   | Memory | 64 KB | 1 MB |
   | Flags | 5 | 9 |
   | Pipelining | No | Yes (6-byte queue) |
   | Memory segmentation | No | Yes |
   | Clock | ~3 MHz | 5–10 MHz |
   | Year | 1976 | 1978 |

   </blockquote>
   </details>

37. **In the 8086, the fetch stage can prefetch up to how many instruction bytes into the instruction queue?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 16

   answer: b — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 6.** The 8086 has a **6-byte instruction queue**, so the BIU can prefetch up to 6 instruction bytes ahead.

   The **instruction queue** is a small FIFO (first in, first out) store inside the BIU (Bus Interface Unit). While the EU (Execution Unit) is busy executing, the BIU uses the free bus time to fetch the next bytes. When the EU needs the next instruction, it is usually already waiting in the queue. This overlap of fetch and execute is a simple **2-stage pipeline**. The size is 6 because the longest 8086 instruction is 6 bytes.

   When a **jump or call** happens, the bytes in the queue are the wrong ones, so the queue is **flushed** (emptied) and filling starts again from the new address.

   ![Block diagram of the 8086 showing the 6-byte prefetch queue in the BIU feeding the control unit and ALU in the EU](images/microprocessor-and-computer-architecture-8086-block-diagram-biu-eu.jpg)
   *Figure: The 6-byte prefetch queue sits in the BIU. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 4 bytes is the queue of the **8088**, not the 8086.
   - (c) 8 bytes is not the queue size of either chip.
   - (d) 16 bytes is much larger than any 8086 instruction and is not used.

   **Remember for the exam:**
   - 8086 queue = **6 bytes**; 8088 queue = **4 bytes**.
   - BIU fetches a new word when **2 or more bytes** of the queue are empty.
   - Queue is FIFO and is flushed on a branch.
   - Max 8086 instruction length = 6 bytes.

   </blockquote>
   </details>

38. **8085 microprocessor has ______ hardware interrupts.** *[nipu bhai mcq 751]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 5.** The 8085 has five hardware interrupt pins: TRAP, RST 7.5, RST 6.5, RST 5.5 and INTR.

   An **interrupt** is a signal from outside that makes the CPU stop its current work, run a special routine (the interrupt service routine), and then come back. A **hardware interrupt** comes in on a pin. The 8085 also has 8 **software interrupts**, RST 0 to RST 7, which are instructions inside a program; they are not counted here.

   - **Maskable** means the program can turn it off. Only **TRAP** is **non-maskable**.
   - **Vectored** means the CPU already knows the address of the routine. Only **INTR** is **non-vectored**.

   ![Priority order of 8085 hardware interrupts from highest TRAP, then RST 7.5, RST 6.5, RST 5.5, to lowest INTR](images/microprocessor-and-computer-architecture-8085-interrupt-priority.png)
   *Figure: 8085 hardware interrupt priority. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 2, (b) 3 and (c) 4 all leave out some of the five interrupt pins.

   **Remember for the exam:**

   | Interrupt | Priority | Maskable? | Vectored? | Vector address | Trigger |
   |---|---|---|---|---|---|
   | TRAP | 1 (highest) | No | Yes | 0024H | Edge and level |
   | RST 7.5 | 2 | Yes | Yes | 003CH | Rising edge |
   | RST 6.5 | 3 | Yes | Yes | 0034H | Level |
   | RST 5.5 | 4 | Yes | Yes | 002CH | Level |
   | INTR | 5 (lowest) | Yes | No | Given by device | Level |

   - Vector address of RST n = n × 8 (in hex). E.g. RST 7.5 → 7.5 × 8 = 60 = 3CH.
   - `SIM` sets interrupt masks; `RIM` reads them. `EI`/`DI` enable/disable all maskable interrupts.

   </blockquote>
   </details>

## Pipelining & Hazards (34)

1. **Pipelining improves CPU performance due to** *[nipu bhai mcq 260]*  
   (a) Reduced memory access time  
   (b) Increased clock speed  
   (c) The introduction of parallelism  
   (d) Additional functional units

   answer: c — The introduction of parallelism  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The introduction of parallelism.** Pipelining lets several instructions be worked on at the same time, each in a different stage, so more instructions finish per unit of time.

   **Pipelining** splits instruction processing into stages (for example Fetch, Decode, Execute, Write). Each stage works on a different instruction in the same clock cycle, like workers on an assembly line. One instruction still takes the same time from start to end, but after the pipeline is full, **one instruction completes every cycle**. This overlap is a form of parallelism called **instruction-level parallelism**.

   ![Comparison of pipelined and non-pipelined execution of two instructions through fetch, decode, execute and write stages; pipelined finishes in 5 clock cycles and non-pipelined in 8](images/microprocessor-and-computer-architecture-pipelined-vs-non-pipelined.webp)
   *Figure: Two instructions take 5 cycles with pipelining and 8 cycles without. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Pipelining does not make memory faster; that is the job of caches.
   - (b) The clock may get faster because each stage is shorter, but the main reason for the gain is the overlap of instructions.
   - (d) Adding extra functional units is a different idea (superscalar design), not pipelining itself.

   **Remember for the exam:**
   - k-stage pipeline, n instructions, cycle time $t_p$:
     - Pipelined time = $(k + n - 1) \times t_p$
     - Non-pipelined time = $n \times k \times t_p$
     - Speedup = $\dfrac{nk}{k + n - 1}$; maximum speedup ≈ **k** (number of stages)
     - Efficiency = Speedup / k
   - Pipelining improves **throughput**, not the latency of a single instruction.
   - Hazards (structural, data, control) cause stalls and reduce speedup.

   </blockquote>
   </details>

2. **Given a 5 stage pipeline with stages taking 1, 2, 3, 1, 1 units of time, the clock period of the pipeline is** *[nipu bhai mcq 261]*  
   (a) 8  
   (b) 1/8  
   (c) 1/3  
   (d) 3

   answer: d — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 3.** In a pipeline, every stage must finish inside one clock cycle, so the clock period equals the **slowest stage**: max(1, 2, 3, 1, 1) = **3** units.

   All stages move forward together at each clock pulse. If the clock were shorter than 3 units, the third stage would not finish its work in time. So the slowest stage (the **bottleneck**) decides the clock period for the whole pipeline.

   Step 1: Stage delays = 1, 2, 3, 1, 1.

   Step 2: Clock period = maximum stage delay = 3.

   (If the question had given a latch/buffer delay d between stages, the clock period would be max stage delay + d.)

   **Why the other options are wrong:**
   - (a) 8 is the **sum** of all stages. That is the time for one instruction in a non-pipelined CPU, not the pipeline clock.
   - (b) 1/8 is the reciprocal of the sum; it has no meaning here.
   - (c) 1/3 is the clock **frequency** (cycles per unit time), not the clock period.

   **Remember for the exam:**
   - Clock period $t_p$ = max(stage delays) + latch delay.
   - Frequency = $1 / t_p$ → here 1/3.
   - Non-pipelined time per instruction = sum of stages = 8.
   - Time for one instruction in the pipeline (latency) = k × $t_p$ = 5 × 3 = 15.
   - Time for n instructions = $(k + n - 1) \times t_p$.
   - Balancing stages (making them equal) gives the best pipeline.

   </blockquote>
   </details>

3. **Consider a case where 4-segment pipeline with a clock cycle time 20 ns in each sub operation to execute 100 tasks. Assume that a non pipeline. unit that can perform the same operation. Pipelined system will take how much time to complete the task?** *[nipu bhai mcq 261]*  
   (a) 2060 ns  
   (b) 2000 ns  
   (c) 20 ns  
   (d) 1901 ns

   answer: a — 2060 ns  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2060 ns.** A k-stage pipeline needs $(k + n - 1)$ clock cycles for n tasks, so the time is $(4 + 100 - 1) \times 20 = 2060$ ns.

   The first task needs k cycles to pass through all k stages. After that, one new task finishes **every** cycle. So the remaining n − 1 tasks add n − 1 more cycles.

   Step 1: k = 4 stages, n = 100 tasks, $t_p$ = 20 ns.

   Step 2: Cycles = k + n − 1 = 4 + 100 − 1 = 103.

   Step 3: Time = 103 × 20 ns = **2060 ns**.

   **Why the other options are wrong:**
   - (b) 2000 ns = 100 × 20 assumes every task takes just one cycle, ignoring the k − 1 cycles needed to fill the pipeline.
   - (c) 20 ns is just one clock cycle.
   - (d) 1901 ns does not come from the formula.

   **Remember for the exam:**

   | Quantity | Formula | This example |
   |---|---|---|
   | Pipelined time | $(k + n - 1) t_p$ | 103 × 20 = 2060 ns |
   | Non-pipelined time | $n \times t_n$ (with $t_n = k t_p$) | 100 × 80 = 8000 ns |
   | Speedup | non-pipelined / pipelined | 8000 / 2060 ≈ 3.88 |
   | Max speedup (n → ∞) | k | 4 |
   | Efficiency | speedup / k | 3.88 / 4 ≈ 0.97 |
   | Throughput | $n / ((k + n - 1) t_p)$ | 100 / 2060 ns |

   </blockquote>
   </details>

4. **Find out the speed-up ratio between pipelined and non-pipelined system?** *[nipu bhai mcq 262]*  
   (a) 3  
   (b) 4  
   (c) 3.88  
   (d) 400

   answer: c — 3.88  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.88.** Using the data of the previous question (4 stages, 20 ns per stage, 100 tasks), speedup = 8000 / 2060 ≈ **3.88**.

   **Speedup** tells how many times faster the pipelined system is than the non-pipelined one.

   Step 1: A non-pipelined unit does all 4 steps of a task one after another: $t_n = k \times t_p = 4 \times 20 = 80$ ns per task.

   Step 2: Non-pipelined time for 100 tasks = 100 × 80 = **8000 ns**.

   Step 3: Pipelined time = $(k + n - 1) \times t_p = 103 \times 20 = $ **2060 ns**.

   Step 4: Speedup = 8000 / 2060 ≈ **3.88**.

   **Why the other options are wrong:**
   - (a) 3 is too low; it does not match the calculation.
   - (b) 4 is the **maximum** (ideal) speedup, reached only when n is very large. With 100 tasks, the fill-up cycles keep it a little below 4.
   - (d) 400 confuses the number of tasks with the speedup.

   **Remember for the exam:**
   - Speedup $S = \dfrac{n \cdot t_n}{(k + n - 1) t_p}$; if $t_n = k t_p$ then $S = \dfrac{nk}{k + n - 1}$.
   - As n → ∞, S → k (number of stages).
   - Efficiency = S / k = 3.88 / 4 ≈ 97%.
   - Speedup can never be more than k in an ideal pipeline.

   </blockquote>
   </details>

5. **Assume that the time required for the eight functional units, which operate in each of the eight cycles, are as follows 5 ns, 8 ns, 6 ns, 10 ns, 15 ns, 12 ns, 6 ns.8t Assume that pipe lining adds 1 ns of overhead Find the speedup versus the single cycle data path.** *[nipu bhai mcq 262]*  
   (a) 4.67  
   (b) 4.375  
   (c) 4.44  
   (d) 4.285

   answer: b — 4.375  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4.375.** The single-cycle datapath needs one long clock equal to the sum of all units (70 ns), while the pipeline clock is the slowest unit plus overhead (15 + 1 = 16 ns), so speedup = 70 / 16 = **4.375**.

   In a **single-cycle datapath**, one instruction passes through all eight units in one very long clock cycle. In a **pipelined datapath**, each unit becomes a stage, and the clock only needs to be as long as the slowest stage plus the **overhead** (the delay of the pipeline registers/latches between stages).

   Step 1: Unit times = 5, 8, 6, 10, 15, 12, 6, 8 ns (the last value is printed as "8t", a typo for 8 ns).

   Step 2: Single-cycle clock = 5 + 8 + 6 + 10 + 15 + 12 + 6 + 8 = **70 ns**.

   Step 3: Pipeline clock = max stage + overhead = 15 + 1 = **16 ns**.

   Step 4: Speedup = 70 / 16 = **4.375** (for a long run of instructions, one finishes every 16 ns).

   **Why the other options are wrong:**
   - (a) 4.67 = 70 / 15 forgets the 1 ns overhead.
   - (c) 4.44 and (d) 4.285 do not come from 70 / 16; they use wrong totals or a wrong clock.

   **Remember for the exam:**
   - Pipeline clock = max(stage delays) + latch/overhead delay.
   - Single-cycle clock = sum of all stage delays.
   - Speedup (large n) = single-cycle time / pipeline clock.
   - The slowest stage is the bottleneck; balancing stages raises speedup.
   - Ideal maximum speedup = number of stages (8 here), but unequal stages and overhead lower it.

   </blockquote>
   </details>

6. **How many minimum number of processor are required to get the parallelism?** *[nipu bhai mcq 262]*  
   (a) 2  
   (b) 1  
   (c) >2  
   (d) None of these

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2.** To run tasks in true parallel (at the very same moment), you need at least **two** processors.

   **Parallelism** means two or more tasks are actually running at the same instant. A single processor can only run one task at a time. It can switch quickly between tasks, which only **looks** parallel — this is called **concurrency** (or time-sharing). So true parallel processing needs a minimum of two processing units. (Inside one CPU, pipelining gives a smaller kind called instruction-level parallelism, but that is not what this question means.)

   **Why the other options are wrong:**
   - (b) 1 processor gives only concurrency by time-sharing, not true parallelism.
   - (c) ">2" is wrong because two processors are already enough.
   - (d) "None of these" is wrong because 2 is correct.

   **Remember for the exam:**

   | Term | Meaning | Needs |
   |---|---|---|
   | Concurrency | Tasks take turns, appear to run together | 1 processor is enough |
   | Parallelism | Tasks run at the same instant | 2 or more processors/cores |

   - Flynn's classes: **SISD** (single processor), **SIMD** (one instruction on many data, e.g. vector/GPU), **MISD** (rare), **MIMD** (multiprocessors, multicore).
   - Parallelism raises **throughput**; concurrency mainly improves **response time**.
   - Amdahl's law: the serial part of a program limits the speedup from adding processors.

   </blockquote>
   </details>

7. **The main purpose of pipelining in a processor is to:** *[nipu bhai mcq 262]*  
   (a) reduce instruction size  
   (b) increase clock speed  
   (c) increase instruction throughput  
   (d) reduce memory access time

   answer: c — increase instruction throughput  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) increase instruction throughput.** Pipelining overlaps the steps of different instructions, so more instructions finish per unit of time.

   **Throughput** is the number of instructions completed per second. In a k-stage pipeline, once all stages are busy, one instruction finishes every clock cycle instead of every k cycles. The time for a single instruction (its **latency**) does not go down — it may even rise a little because of latch delays — but the total work done per second goes up.

   **Why the other options are wrong:**
   - (a) Instruction size is set by the instruction set design, not by pipelining.
   - (b) Pipelining may allow a higher clock because each stage is shorter, but that is a side effect; the main goal is higher throughput.
   - (d) Memory access time is reduced by caches and faster memory, not by pipelining.

   **Remember for the exam:**
   - Pipelining improves **throughput**, not **latency** of one instruction.
   - Ideal CPI (cycles per instruction) of a pipeline = **1**.
   - Max speedup ≈ number of stages k.
   - Classic RISC pipeline has 5 stages: **IF, ID, EX, MEM, WB**.
   - Three hazards reduce performance: **structural** (resource clash), **data** (dependency on result), **control** (branches).
   - Superscalar = more than one pipeline, so CPI can go below 1.

   </blockquote>
   </details>

8. **Which of the following is not a stage of the classic 5-stage pipeline?** *[nipu bhai mcq 263]*  
   (a) instruction fetch (IF)  
   (b) instruction decode (ID)  
   (c) execute (EX)  
   (d) interrupt handling (IH)

   answer: d — interrupt handling (IH)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) interrupt handling (IH).** The classic 5-stage RISC pipeline is IF, ID, EX, MEM and WB. "Interrupt handling" is not one of the stages.

   Each instruction goes through these five stages, one per clock cycle:

   - **IF (Instruction Fetch):** read the instruction from memory using the PC.
   - **ID (Instruction Decode):** work out what the instruction is and read the registers.
   - **EX (Execute):** the ALU does the calculation or computes an address.
   - **MEM (Memory access):** load or store data in memory.
   - **WB (Write Back):** write the result into a register.

   ![Classic five-stage pipeline showing five instructions overlapped through IF, ID, EX, MEM and WB stages](images/microprocessor-and-computer-architecture-five-stage-pipeline.png)
   *Figure: Classic 5-stage pipeline with five instructions in flight. Source: Wikimedia Commons.*

   Interrupts are handled **between** instructions by the control logic (the pipeline is drained or flushed first); they are not a pipeline stage.

   **Why the other options are wrong:**
   - (a) IF is the first stage.
   - (b) ID is the second stage.
   - (c) EX is the third stage.

   **Remember for the exam:**
   - Order: **IF → ID → EX → MEM → WB**.
   - Pipeline registers between stages: IF/ID, ID/EX, EX/MEM, MEM/WB.
   - Data forwarding (bypassing) sends a result from EX/MEM straight to the next instruction's EX.
   - A load followed by an instruction that uses its value still needs **1 stall** (load-use hazard).

   </blockquote>
   </details>

9. **A hazard that occurs when an instruction depends on the result of a previous instruction is called:** *[nipu bhai mcq 263]*  
   (a) structural hazard  
   (b) control hazard  
   (c) data hazard  
   (d) resource hazard

   answer: c — data hazard  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) data hazard.** A data hazard happens when an instruction needs a result that an earlier instruction has not produced yet.

   A **hazard** is a situation that stops the next instruction from running in its planned clock cycle. Example:

   ```asm
   ADD R1, R2, R3   ; R1 = R2 + R3
   SUB R4, R1, R5   ; needs the new R1
   ```

   SUB wants R1 in its decode stage, but ADD writes R1 only in its write-back stage, a few cycles later. Without help, SUB would read the old value. Fixes: **stall** (wait), **operand forwarding/bypassing** (send the result directly from the ALU output), or reordering instructions in the compiler.

   **Why the other options are wrong:**
   - (a) Structural hazard: two instructions need the same hardware (e.g. one memory port) at the same time.
   - (b) Control hazard: a branch or jump means the CPU does not yet know which instruction to fetch next.
   - (d) Resource hazard is just another name for a structural hazard.

   **Remember for the exam:**

   | Hazard | Cause | Common fix |
   |---|---|---|
   | Structural | Resource conflict | Duplicate hardware, separate I/D caches (Harvard) |
   | Data | Depends on earlier result | Forwarding, stall, reordering |
   | Control | Branch/jump | Branch prediction, delayed branch, flush |

   | Data hazard type | Meaning | Also called |
   |---|---|---|
   | RAW (Read After Write) | Read before earlier write done | True dependency (most common) |
   | WAR (Write After Read) | Write before earlier read done | Anti-dependency |
   | WAW (Write After Write) | Writes happen in wrong order | Output dependency |

   - RAR (Read After Read) is **not** a hazard.

   </blockquote>
   </details>

10. **Which hazard occurs when two instructions require the same hardware resource at the same time?** *[nipu bhai mcq 263]*  
   (a) data hazard  
   (b) structural hazard  
   (c) control hazard  
   (d) RAW hazard

   answer: b — structural hazard  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) structural hazard.** A structural hazard happens when two instructions in the pipeline want to use the same piece of hardware in the same clock cycle.

   A *pipeline* splits instruction work into stages (fetch, decode, execute, memory, write-back) so that several instructions are in progress at once. A *hazard* is any situation that stops the next instruction from entering its stage in the next cycle. If the hardware has only one memory port, for example, one instruction may want to fetch an instruction while another wants to read data in the same cycle. Only one can win, so the other must wait. Because the conflict is about a shared *resource* (memory, ALU, register-file port), it is called a structural hazard.

   **Why the other options are wrong:**
   - (a) Data hazard: caused by one instruction needing the result of another, not by shared hardware.
   - (c) Control hazard: caused by branches and jumps changing the flow of instructions.
   - (d) RAW hazard: this is one kind of data hazard (Read After Write), not a resource conflict.

   **Remember for the exam:**

   | Hazard | Cause | Main fix |
   |---|---|---|
   | Structural | Two instructions need the same hardware at once | Duplicate the hardware, separate instruction/data memory (Harvard), or stall |
   | Data | An instruction needs a result that is not ready yet | Forwarding (bypassing), stalling, instruction scheduling |
   | Control | Branch/jump: the next instruction address is not known yet | Branch prediction, delayed branch, stalling |

   - Structural hazards are removed by adding hardware; the classic example is one shared memory for instructions and data.
   - A *stall* (also called a *bubble*) is an empty cycle inserted to make an instruction wait.

   </blockquote>
   </details>

11. **RAW hazard stands for:** *[nipu bhai mcq 263]*  
   (a) Read After Write  
   (b) Read After Wait  
   (c) Run After Write  
   (d) Run After Wait

   answer: a — Read After Write  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Read After Write.** A RAW hazard happens when an instruction tries to *read* a register before an earlier instruction has finished *writing* to it.

   Example:

   ```asm
   ADD R1, R2, R3   ; writes R1
   SUB R4, R1, R5   ; reads R1
   ```

   The SUB needs the new value of R1. In a pipeline, SUB may reach its operand-read step before ADD has written R1 back. If nothing is done, SUB reads the old value and gives a wrong result. The order that must be kept is "read *after* write", hence the name. RAW is the most common data hazard, and it reflects real data flow between the two instructions.

   **Why the other options are wrong:**
   - (b) Read After Wait: "wait" is not part of any hazard name.
   - (c) Run After Write: there is no "run" hazard; the hazards are named after read and write operations.
   - (d) Run After Wait: made-up expansion.

   **Remember for the exam:**

   | Hazard | Full form | Dependency name | True or false dependency | Fix |
   |---|---|---|---|---|
   | RAW | Read After Write | Flow / true dependency | True | Forwarding, stalling |
   | WAR | Write After Read | Anti-dependency | False (name) | Register renaming |
   | WAW | Write After Write | Output dependency | False (name) | Register renaming |

   - Only RAW can occur in a simple in-order pipeline; WAR and WAW appear mainly with out-of-order execution.

   </blockquote>
   </details>

12. **Which hazard is also known as true dependency?** *[nipu bhai mcq 263]*  
   (a) WAR  
   (b) WAW  
   (c) RAW  
   (d) structural hazard

   answer: c — RAW  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) RAW.** RAW (Read After Write) is called the *true dependency* (or *flow dependency*) because a real value flows from the first instruction to the second.

   When instruction 2 reads a register that instruction 1 writes, instruction 2 truly needs the data produced by instruction 1. No trick can remove this need; the hardware can only bring the data sooner (forwarding) or make instruction 2 wait (stalling).

   WAR and WAW are different. They happen only because two instructions *reuse the same register name*, not because data flows between them. If we give the second instruction a different physical register, the conflict disappears. That is why they are called *false* or *name* dependencies.

   **Why the other options are wrong:**
   - (a) WAR: this is the *anti-dependency*, a false dependency.
   - (b) WAW: this is the *output dependency*, also a false dependency.
   - (d) Structural hazard: a hardware-resource conflict, not a data dependency at all.

   **Remember for the exam:**

   | Hazard | Full form | Dependency name | True or false dependency | Fix |
   |---|---|---|---|---|
   | RAW | Read After Write | Flow / true dependency | True | Forwarding, stalling |
   | WAR | Write After Read | Anti-dependency | False (name) | Register renaming |
   | WAW | Write After Write | Output dependency | False (name) | Register renaming |

   - True dependency = RAW = flow dependency. Anti = WAR. Output = WAW.

   </blockquote>
   </details>

13. **WAR hazard can be effectively removed using:** *[nipu bhai mcq 263]*  
   (a) stalling  
   (b) forwarding  
   (c) register renaming  
   (d) branch prediction

   answer: c — register renaming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) register renaming.** A WAR hazard is a false (name) dependency, and register renaming removes it by giving the writing instruction a different physical register.

   WAR means *Write After Read*. Example:

   ```asm
   SUB R4, R1, R5   ; reads R1
   ADD R1, R2, R3   ; writes R1
   ```

   If ADD runs early (out of order) and writes R1 before SUB reads it, SUB gets the wrong value. But no data actually flows from SUB to ADD; they just share the name R1. *Register renaming* means the hardware maps the program's register names (architectural registers) onto a larger pool of hidden physical registers. ADD writes its result into a fresh physical register, so the old R1 that SUB needs stays safe. The hazard simply vanishes, with no waiting.

   **Why the other options are wrong:**
   - (a) Stalling: it can avoid the wrong result, but it wastes cycles; it does not remove the hazard.
   - (b) Forwarding: it sends a result early to a later instruction; it fixes RAW, not WAR.
   - (d) Branch prediction: it deals with control hazards from branches.

   **Remember for the exam:**
   - Register renaming removes **WAR and WAW** (false dependencies), but never RAW.
   - Forwarding / bypassing reduces **RAW** stalls.
   - Branch prediction reduces **control** hazard stalls.
   - Renaming is done in hardware (e.g. Tomasulo's algorithm) or by the compiler using spare registers.

   </blockquote>
   </details>

14. **Which of the following hazards mostly occurs in out-of-order execution?** *[nipu bhai mcq 263]*  
   (a) RAW  
   (b) WAR  
   (c) instruction fetch hazard  
   (d) cache hazard

   answer: b — WAR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) WAR.** WAR (Write After Read) hazards appear mainly when instructions are executed *out of order*, so that a later instruction can write a register before an earlier instruction has read it.

   In a simple *in-order* pipeline, instructions read their operands early (in decode) and write results late (in write-back), and they move through the stages in program order. So a later instruction can never write before an earlier one reads, and WAR cannot happen. In *out-of-order execution*, the processor lets a ready instruction run ahead of older, stalled ones to keep the hardware busy. Now a younger instruction may finish and write R1 while an older instruction is still waiting to read the old R1. That is a WAR hazard. (WAW, Write After Write, also appears mainly in out-of-order machines.)

   **Why the other options are wrong:**
   - (a) RAW: it occurs in every pipeline, even a simple in-order one, so it is not special to out-of-order execution.
   - (c) Instruction fetch hazard: not a standard hazard name.
   - (d) Cache hazard: a cache miss is a memory delay, not a pipeline hazard type.

   **Remember for the exam:**
   - In-order pipeline: only RAW data hazards occur.
   - Out-of-order pipeline: RAW, WAR and WAW can all occur.
   - WAR and WAW are removed by register renaming; RAW needs forwarding or stalling.
   - Out-of-order processors keep results in a *reorder buffer* so that instructions still commit in program order.

   </blockquote>
   </details>

15. **Control hazards are mainly caused by:** *[nipu bhai mcq 263]*  
   (a) data dependency  
   (b) branch instructions  
   (c) memory conflicts  
   (d) register shortage

   answer: b — branch instructions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) branch instructions.** A control hazard happens because a branch or jump changes which instruction should be fetched next, and the pipeline does not know the answer in time.

   The fetch stage normally fetches the next instruction in memory every cycle. When a *conditional branch* (for example `BEQ`, "branch if equal") is fetched, the processor only learns whether the branch is taken, and where it goes, a few stages later. Meanwhile, it has already fetched instructions that may be the wrong ones. If the branch is taken, those wrong instructions must be thrown away (*flushed*), and the cycles spent on them are lost. That loss is called the *branch penalty*.

   **Why the other options are wrong:**
   - (a) Data dependency: this causes *data* hazards.
   - (c) Memory conflicts: two instructions fighting for memory is a *structural* hazard.
   - (d) Register shortage: this leads to name dependencies (WAR/WAW), which register renaming solves; it is not a control hazard.

   **Remember for the exam:**

   | Hazard | Cause | Main fix |
   |---|---|---|
   | Structural | Two instructions need the same hardware at once | Duplicate the hardware, separate instruction/data memory (Harvard), or stall |
   | Data | An instruction needs a result that is not ready yet | Forwarding (bypassing), stalling, instruction scheduling |
   | Control | Branch/jump: the next instruction address is not known yet | Branch prediction, delayed branch, stalling |

   - Control hazards are also called *branch hazards*.
   - Fixes: stall until the branch is resolved, *branch prediction*, *delayed branch* (fill the slot after the branch with a useful instruction), and resolving the branch earlier in the pipeline.

   </blockquote>
   </details>

16. **Which technique reduces the penalty of control hazards?** *[nipu bhai mcq 263]*  
   (a) register renaming  
   (b) stalling  
   (c) branch prediction  
   (d) data forwarding

   answer: c — branch prediction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) branch prediction.** Branch prediction guesses the outcome of a branch early, so the pipeline keeps fetching useful instructions instead of waiting.

   A control hazard occurs because the pipeline does not know, for a few cycles, whether a branch will be taken. Instead of stalling, the processor *predicts* the outcome and keeps fetching along the predicted path. If the guess is right, no cycles are lost. If it is wrong, the wrongly fetched instructions are flushed, and the penalty is paid only then. Since modern predictors are right most of the time, the average penalty becomes small.

   - *Static prediction*: a fixed rule, e.g. "always not taken" or "backward branches taken" (good for loops).
   - *Dynamic prediction*: hardware remembers past behaviour, e.g. a 1-bit or 2-bit saturating counter in a *branch history table*, plus a *branch target buffer* that stores target addresses.

   **Why the other options are wrong:**
   - (a) Register renaming: removes WAR and WAW data hazards.
   - (b) Stalling: it handles the hazard but *adds* the full penalty instead of reducing it.
   - (d) Data forwarding: reduces RAW data-hazard stalls.

   **Remember for the exam:**
   - Branch prediction *reduces* control-hazard penalties; it cannot fully *eliminate* them, because mispredictions still cost cycles.
   - Other fixes: delayed branch (branch delay slot), early branch resolution, branch target buffer.
   - Branch penalty per instruction = branch frequency x misprediction rate x cycles lost.

   </blockquote>
   </details>

17. **A pipeline in computer architecture improves:** *[nipu bhai mcq 268]*  
   (a) Instruction complexity  
   (b) Instruction throughput  
   (c) Memory usage  
   (d) Power consumption

   answer: b — Instruction throughput  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Instruction throughput.** Pipelining overlaps the stages of different instructions, so more instructions finish per unit of time.

   *Throughput* means how many instructions complete per second (or per cycle). *Latency* means how long one instruction takes from start to finish. In a pipeline, each instruction still passes through every stage (fetch, decode, execute, write-back), so its own latency does not get shorter. But while one instruction is in execute, the next is in decode and the one after is in fetch. Once the pipeline is full, ideally one instruction completes every clock cycle. This is exactly like a factory assembly line.

   ![Four-stage instruction pipeline (fetch, decode, execute, write-back) showing four instructions overlapping across clock cycles, with one instruction completing per cycle once the pipeline is full](images/microprocessor-and-computer-architecture-pipeline-4-stage.png)
   *Figure: A 4-stage pipeline overlapping four instructions. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) Instruction complexity: pipelining actually works best with simple, equal-length instructions (RISC); it does not make instructions more complex.
   - (c) Memory usage: pipelining does not change how much memory a program needs.
   - (d) Power consumption: extra pipeline registers and control logic usually add power; saving power is not the goal.

   **Remember for the exam:**
   - k-stage pipeline, n instructions: pipelined time = (k + n - 1) cycles; non-pipelined = n x k cycles.
   - Speedup = nk / (k + n - 1); maximum (ideal) speedup approaches k, the number of stages.
   - Ideal CPI of a pipeline = 1.
   - Pipelining improves throughput, not single-instruction latency.

   </blockquote>
   </details>

18. **The hazard in pipelining due to dependency is called:** *[nipu bhai mcq 268]*  
   (a) Structural hazard  
   (b) Data hazard  
   (c) Control hazard  
   (d) Cache miss

   answer: b — Data hazard  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Data hazard.** A data hazard occurs when an instruction depends on the result of an earlier instruction that has not finished yet.

   Example: `ADD R1, R2, R3` followed by `SUB R4, R1, R5`. SUB needs the new R1, but in a pipeline it may try to read R1 before ADD has written it. The pipeline must either pass the value forward early (*forwarding*) or make SUB wait. A waiting cycle is called a *stall* or *bubble*.

   ![Four-stage pipeline in which a bubble (empty slot) is inserted for one cycle, delaying the following instructions by one clock cycle](images/microprocessor-and-computer-architecture-pipeline-stall-bubble.png)
   *Figure: A pipeline stall (bubble) delays the instructions behind it. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) Structural hazard: caused by two instructions needing the same hardware at once, not by data dependency.
   - (c) Control hazard: caused by branch and jump instructions.
   - (d) Cache miss: a memory delay, not one of the three pipeline hazard types.

   **Remember for the exam:**

   | Hazard | Cause | Main fix |
   |---|---|---|
   | Structural | Two instructions need the same hardware at once | Duplicate the hardware, separate instruction/data memory (Harvard), or stall |
   | Data | An instruction needs a result that is not ready yet | Forwarding (bypassing), stalling, instruction scheduling |
   | Control | Branch/jump: the next instruction address is not known yet | Branch prediction, delayed branch, stalling |

   - Data hazards come in three kinds: RAW (true dependency), WAR (anti-dependency), WAW (output dependency).
   - A *load-use* hazard (using a value right after loading it) still needs one stall even with forwarding.

   </blockquote>
   </details>

19. **Instruction pipelining reduces:** *[nipu bhai mcq 269]*  
   (a) Instruction latency  
   (b) Instruction throughput  
   (c) Both latency and throughput  
   (d) None

   answer: d — None  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None.** Pipelining does not reduce the latency of a single instruction, and it *increases* (not reduces) throughput, so neither (a), (b) nor (c) is true.

   *Latency* is the time one instruction takes from fetch to completion. In a pipeline, every instruction still goes through all the stages, and the clock must be long enough for the slowest stage plus the pipeline register delay. So the latency of one instruction stays the same or even grows a little. *Throughput* is the number of instructions finished per unit time. Because stages of different instructions overlap, throughput goes up. What pipelining really reduces is the *total time* to run a long stream of instructions (and the average time per instruction, i.e. CPI tends to 1).

   Note: the question is loosely worded. If an option like "total execution time" or "average time per instruction" were given, that would be the answer. Among the printed options, only (d) is correct.

   **Why the other options are wrong:**
   - (a) Instruction latency: not reduced; each instruction still passes every stage.
   - (b) Instruction throughput: pipelining *raises* throughput; reducing it would be harmful.
   - (c) Both: both parts are false.

   **Remember for the exam:**
   - Pipelining: throughput up, single-instruction latency same or slightly up.
   - Ideal speedup of a k-stage pipeline approaches k.
   - Pipelined time for n instructions = (k + n - 1) cycles.
   - Ideal CPI = 1; stalls make the real CPI greater than 1.

   </blockquote>
   </details>

20. **Control hazards in pipeline occur due to:** *[nipu bhai mcq 270]*  
   (a) Branch instructions  
   (b) Arithmetic instructions  
   (c) Data dependency  
   (d) Structural conflicts

   answer: a — Branch instructions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Branch instructions.** Control hazards come from branches and jumps, because the pipeline does not yet know which instruction to fetch next.

   The fetch stage brings in a new instruction every cycle, normally the next one in memory. A conditional branch decides, a few stages later, whether to continue in order or jump elsewhere. Until then, the pipeline is guessing. If the guess is wrong, the instructions fetched after the branch are flushed, and those cycles are wasted. This waste is called the *branch penalty*. Jumps, calls, returns and interrupts can cause the same kind of hazard.

   **Why the other options are wrong:**
   - (b) Arithmetic instructions: they do not change the flow of control; they may cause data hazards, not control hazards.
   - (c) Data dependency: causes data hazards (RAW, WAR, WAW).
   - (d) Structural conflicts: cause structural hazards (two instructions needing the same hardware).

   **Remember for the exam:**

   | Hazard | Cause | Main fix |
   |---|---|---|
   | Structural | Two instructions need the same hardware at once | Duplicate the hardware, separate instruction/data memory (Harvard), or stall |
   | Data | An instruction needs a result that is not ready yet | Forwarding (bypassing), stalling, instruction scheduling |
   | Control | Branch/jump: the next instruction address is not known yet | Branch prediction, delayed branch, stalling |

   - Control hazards are also called *branch hazards*.
   - If the branch target is known only after stage k, there are k - 1 stall cycles per taken branch without prediction.

   </blockquote>
   </details>

21. **Which scheduling algorithm is used in pipelining?** *[nipu bhai mcq 270]*  
   (a) Round robin  
   (b) First come first serve  
   (c) Instruction scheduling  
   (d) Priority scheduling

   answer: c — Instruction scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Instruction scheduling.** Instruction scheduling reorders instructions so that the pipeline has fewer stalls caused by hazards.

   In a pipeline, a dependent instruction placed right after the instruction it depends on may have to wait (a stall). *Instruction scheduling* fixes this by moving independent instructions into that gap, without changing the program's result. It can be done:
   - *statically*, by the compiler before the program runs (e.g. filling a load delay slot or branch delay slot), or
   - *dynamically*, by the hardware at run time (e.g. scoreboarding, Tomasulo's algorithm, out-of-order execution).

   ```asm
   LW  R1, 0(R2)     ; load
   ADD R3, R1, R4    ; needs R1 -> stall
   SUB R5, R6, R7    ; independent
   ; scheduled: move SUB between LW and ADD to hide the stall
   ```

   **Why the other options are wrong:**
   - (a) Round robin, (b) First come first serve, (d) Priority scheduling: these are *CPU (process) scheduling* algorithms used by the operating system to choose which process runs next. They do not deal with instructions inside a pipeline.

   **Remember for the exam:**
   - Static scheduling = compiler; dynamic scheduling = hardware.
   - Scoreboarding (CDC 6600) and Tomasulo's algorithm (IBM 360/91) are classic dynamic scheduling methods; Tomasulo also does register renaming.
   - Loop unrolling and software pipelining are compiler techniques that give the scheduler more independent instructions.

   </blockquote>
   </details>

22. **Superscalar processors improve performance by:** *[nipu bhai mcq 270]*  
   (a) Executing multiple instructions per cycle  
   (b) Reducing instruction size  
   (c) Using larger memory  
   (d) Increasing bus width

   answer: a — Executing multiple instructions per cycle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Executing multiple instructions per cycle.** A superscalar processor has several pipelines (multiple execution units), so it can issue and complete more than one instruction in the same clock cycle.

   A normal *scalar* pipeline finishes at most one instruction per cycle (ideal CPI = 1). A *superscalar* processor fetches, decodes and issues two or more instructions together and sends them to separate units, for example two integer ALUs and one floating-point unit. If the instructions are independent, they run side by side, so the ideal CPI drops below 1 (IPC, instructions per cycle, becomes greater than 1). This is a form of *instruction-level parallelism* (ILP), found by the hardware at run time.

   ![Two-way superscalar pipeline in which two instructions enter each stage (IF, ID, EX, MEM, WB) in every clock cycle](images/microprocessor-and-computer-architecture-superscalar-pipeline.png)
   *Figure: A 2-issue superscalar pipeline runs two instructions per stage per cycle. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (b) Reducing instruction size: that is about instruction encoding, not superscalar design.
   - (c) Using larger memory: memory size does not let more instructions run per cycle.
   - (d) Increasing bus width: a wider bus moves more data per transfer, but it is not what "superscalar" means.

   **Remember for the exam:**
   - Scalar pipeline: ideal CPI = 1. Superscalar: CPI < 1 (IPC > 1).
   - Superscalar = hardware finds parallel instructions at run time; *VLIW* = compiler packs parallel operations into one long instruction.
   - Superscalar processors usually use out-of-order execution, register renaming and branch prediction.
   - Examples: Intel Pentium (first superscalar x86, two pipelines U and V).

   </blockquote>
   </details>

23. **Which of the following are NOT true in a pipelined processor? I. Bypassing can handle all RAW hazards. II. Register renaming can eliminate all register carried WAR hazards. III. Control hazard penalties can be eliminated by dynamic branch prediction.** *[nipu bhai mcq 271]*  
   (a) I and II only  
   (b) I and III only  
   (c) II and III only  
   (d) I, II and III

   answer: b — I and III only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) I and III only.** Statement I and statement III are false; statement II is true. (This is GATE CSE 2008.)

   **Statement I: "Bypassing can handle all RAW hazards" - false.** *Bypassing* (forwarding) sends a result straight from a later pipeline stage to the ALU input of the next instruction, without waiting for write-back. It works for ALU results. But a *load* gets its data only at the end of the memory (MEM) stage. If the very next instruction needs that value in its execute (EX) stage, the data simply does not exist yet. This *load-use* hazard still needs one stall cycle, even with forwarding.

   ```asm
   LW  R1, 0(R2)    ; R1 ready only after MEM
   ADD R3, R1, R4   ; needs R1 in EX -> 1 stall even with forwarding
   ```

   **Statement II: "Register renaming can eliminate all register-carried WAR hazards" - true.** WAR is a false (name) dependency. Giving the writing instruction a new physical register removes it completely.

   **Statement III: "Control hazard penalties can be eliminated by dynamic branch prediction" - false.** Dynamic prediction (e.g. 2-bit counters) is right most of the time, but every misprediction still flushes instructions and costs cycles. It *reduces* the penalty; it cannot *eliminate* it.

   **Why the other options are wrong:**
   - (a) I and II only: II is true, so it should not be listed.
   - (c) II and III only: II is true, and I (which is false) is missing.
   - (d) I, II and III: II is true.

   **Remember for the exam:**
   - Forwarding fixes most RAW hazards; load-use needs 1 stall.
   - Renaming removes WAR and WAW, never RAW.
   - Branch prediction reduces, never fully removes, control penalties.

   </blockquote>
   </details>

24. **______ have been developed specifically for pipelined systems.** *[nipu bhai mcq 272]*  
   (a) Utility software  
   (b) Speed up utilities  
   (c) Optimizing compilers  
   (d) None of the mentioned

   answer: c — Optimizing compilers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Optimizing compilers.** Optimizing compilers were developed to rearrange and improve machine code so that it runs well on pipelined processors.

   A pipeline loses time whenever an instruction has to wait for an earlier one (a stall). A compiler knows the whole program before it runs, so it can help. An *optimizing compiler* does more than translate code: it removes redundant code and, importantly for pipelines, it *reorders* instructions. It places independent instructions between a load and the instruction that uses the loaded value, and fills *branch delay slots* with useful instructions. Fewer stalls mean the pipeline stays full and throughput stays high.

   **Why the other options are wrong:**
   - (a) Utility software: general tools such as antivirus or disk cleaners; they have nothing to do with pipelines.
   - (b) Speed up utilities: not a real category of software built for pipelined systems.
   - (d) None of the mentioned: wrong, because (c) is correct.

   **Remember for the exam:**
   - Compiler techniques for pipelines: *instruction scheduling* (reordering), *loop unrolling*, *software pipelining*, filling delay slots.
   - Hardware techniques for the same goal: forwarding, branch prediction, out-of-order execution.
   - RISC designs rely heavily on optimizing compilers to keep the pipeline busy.

   </blockquote>
   </details>

25. **The pipelining process is also called as ______** *[nipu bhai mcq 272]*  
   (a) Superscalar operation  
   (b) Assembly line operation  
   (c) Von Neumann cycle  
   (d) None of the mentioned

   answer: b — Assembly line operation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Assembly line operation.** Pipelining is called an assembly line operation because, like a factory assembly line, each stage does one part of the job and passes the work on, while every stage stays busy with a different item.

   Think of a car factory. One worker fits the engine, the next fits the wheels, the next paints. Each car still visits every station, but a new car leaves the line at every step. A CPU pipeline works the same way: one stage fetches an instruction, the next decodes the previous one, the next executes the one before that, and so on. Different instructions are at different stages at the same time. (The name has nothing to do with "assembly language"; it comes from the factory assembly line.)

   **Why the other options are wrong:**
   - (a) Superscalar operation: running *several pipelines in parallel* to finish more than one instruction per cycle; it is an extension of pipelining, not another name for it.
   - (c) Von Neumann cycle: the basic fetch-decode-execute cycle of a stored-program computer, done one instruction at a time.
   - (d) None of the mentioned: wrong, because (b) is correct.

   **Remember for the exam:**
   - Pipelining = overlapping instruction stages = assembly line.
   - It improves throughput, not single-instruction latency.
   - Classic RISC pipeline has 5 stages: IF, ID, EX, MEM, WB.
   - Ideal speedup of a k-stage pipeline approaches k.

   </blockquote>
   </details>

26. **The fetch and execution cycles are interleaved with the help of ______** *[nipu bhai mcq 272]*  
   (a) Modification in processor architecture  
   (b) Clock  
   (c) Special unit  
   (d) Control unit

   answer: b — Clock  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Clock.** The fetch and execute steps of different instructions are overlapped (interleaved) in step with the processor clock.

   *Interleaving* here means that while one instruction is being executed, the next one is already being fetched. For this to work, every stage must start and finish at the same moments, so data moves from one stage to the next in a controlled way. The *clock* provides these moments. On every clock tick, each stage hands its result to the pipeline register in front of it and takes new work from behind it. The clock period is set long enough for the slowest stage to finish its work. So the clock is what keeps the overlapped fetch and execute cycles in step.

   **Why the other options are wrong:**
   - (a) Modification in processor architecture: too vague; pipelining is an architecture choice, but the timing of the interleaving comes from the clock.
   - (c) Special unit: no separate special unit does the interleaving.
   - (d) Control unit: it decodes instructions and generates control signals, but the step-by-step timing of the overlap comes from the clock.

   **Remember for the exam:**
   - Pipeline clock period = delay of the slowest stage (+ pipeline register/latch delay).
   - Pipeline registers (latches) between stages hold intermediate results at each clock edge.
   - The simplest two-stage overlap is fetch and execute; the 8086 does this with its BIU (fetch, prefetch queue) and EU (execute).

   </blockquote>
   </details>

27. **In super-scalar processors, ______ mode of execution is used.** *[nipu bhai mcq 272]*  
   (a) In-order  
   (b) Post order  
   (c) Out of order  
   (d) None of the mentioned

   answer: c — Out of order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Out of order.** Superscalar processors usually use *out-of-order execution* so that their several execution units are kept busy.

   A superscalar processor can start more than one instruction per cycle. But in real programs, the next instruction in order often has to wait for a result (a data hazard). If the processor insisted on strict program order, its extra units would sit idle. With *out-of-order execution*, the hardware looks ahead in the instruction stream, finds instructions whose operands are ready, and runs them first. Results are then put back into program order before they are made permanent (*in-order commit* through a *reorder buffer*), so the program still gives the correct result.

   Note: early superscalar chips such as the original Pentium issued instructions in order; out-of-order is the usual mode in modern superscalar processors and the textbook answer.

   **Why the other options are wrong:**
   - (a) In-order: possible but limits the benefit of multiple units; not the mode the question refers to.
   - (b) Post order: a tree traversal order, not an execution mode.
   - (d) None of the mentioned: wrong, because (c) is correct.

   **Remember for the exam:**
   - Out-of-order execution creates WAR and WAW hazards, removed by register renaming.
   - Reorder buffer (ROB): holds results so instructions *commit* in program order.
   - Tomasulo's algorithm: classic hardware for dynamic (out-of-order) scheduling.

   </blockquote>
   </details>

28. **Since it uses the out of order mode of execution, the results are stored in ______** *[nipu bhai mcq 272]*  
   (a) Buffers  
   (b) Special memory locations  
   (c) Temporary registers  
   (d) TLB

   answer: c — Temporary registers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Temporary registers.** In out-of-order execution, results are first kept in temporary (hidden) registers and are written to the real registers later, in program order.

   When instructions finish out of order, their results cannot go straight into the programmer-visible registers. If they did, an exception or a wrongly predicted branch could leave the registers in a state that never existed in the original program. So each result is first stored in a *temporary* place: rename registers (extra physical registers) or the entries of a *reorder buffer* (ROB). When all older instructions have finished, the result is copied (*committed* or *retired*) into the architectural register. This makes the program look as if it ran in order.

   Note: in real hardware this temporary storage is often called the reorder buffer, so "buffers" is close; the standard answer key for this question is temporary registers.

   **Why the other options are wrong:**
   - (a) Buffers: too general; the expected answer stresses temporary register storage.
   - (b) Special memory locations: results are not written to main memory locations.
   - (d) TLB: the Translation Lookaside Buffer caches virtual-to-physical address translations; it has nothing to do with storing instruction results.

   **Remember for the exam:**
   - Out-of-order execution, in-order commit.
   - Reorder buffer (ROB) = temporary results waiting to commit in order.
   - Register renaming uses extra physical registers to remove WAR and WAW hazards.
   - TLB = address translation cache used in paging.

   </blockquote>
   </details>

29. **Pipe-lining is a unique feature of ______** *[nipu bhai mcq 272]*  
   (a) RISC  
   (b) CISC  
   (c) ISA  
   (d) IANA

   answer: a — RISC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) RISC.** Pipelining is a key, defining feature of RISC (Reduced Instruction Set Computer) design.

   RISC processors use a small set of simple instructions. Each instruction has a fixed length, takes one clock per stage, and only *load* and *store* instructions touch memory. These properties make every instruction move through the same stages in the same time, which is exactly what a smooth pipeline needs. The classic RISC pipeline (MIPS) has five stages and aims to complete one instruction every cycle.

   ![Classic five-stage RISC pipeline with stages IF, ID, EX, MEM and WB, five instructions overlapping so that every stage is busy in the same cycle](images/microprocessor-and-computer-architecture-five-stage-pipeline.png)
   *Figure: The classic 5-stage RISC pipeline. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (b) CISC: complex, variable-length instructions with many addressing modes are hard to pipeline. Modern CISC chips (x86) pipeline by first breaking instructions into RISC-like micro-operations.
   - (c) ISA: Instruction Set Architecture is the general interface between software and hardware; it is not a feature-specific design.
   - (d) IANA: Internet Assigned Numbers Authority, which manages IP addresses and port numbers; not related to CPUs.

   **Remember for the exam:**

   | Feature | RISC | CISC |
   |---|---|---|
   | Instruction set | Small, simple | Large, complex |
   | Instruction length | Fixed | Variable |
   | Cycles per instruction | About 1 | Many |
   | Memory access | Only load/store | Many instructions |
   | Control unit | Hardwired | Mostly microprogrammed |
   | Registers | Many | Fewer |
   | Pipelining | Easy, central | Harder |

   - RISC examples: ARM, MIPS, SPARC, RISC-V. CISC examples: x86, VAX.

   </blockquote>
   </details>

30. **What causes a data hazard in pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Simultaneous access to memory  
   (b) Instructions requiring the same resource  
   (c) An instruction depending on the result of a previous instruction  
   (d) Branch instructions

   answer: c — An instruction depending on the result of a previous instruction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) An instruction depending on the result of a previous instruction.** That dependency is exactly what a data hazard is.

   In a pipeline, a new instruction starts before the earlier ones have finished. If instruction 2 needs a value that instruction 1 is still computing, instruction 2 might read an old, wrong value. Example: `ADD R1, R2, R3` then `SUB R4, R1, R5` - SUB needs the R1 that ADD produces. The pipeline must either forward the value early (*forwarding*) or make SUB wait (*stall*).

   **Why the other options are wrong:**
   - (a) Simultaneous access to memory: two instructions using memory at once is a *structural* hazard.
   - (b) Instructions requiring the same resource: also a *structural* hazard.
   - (d) Branch instructions: cause *control* hazards.

   **Remember for the exam:**

   | Hazard | Full form | Dependency name | True or false dependency | Fix |
   |---|---|---|---|---|
   | RAW | Read After Write | Flow / true dependency | True | Forwarding, stalling |
   | WAR | Write After Read | Anti-dependency | False (name) | Register renaming |
   | WAW | Write After Write | Output dependency | False (name) | Register renaming |

   - RAW is the common data hazard in in-order pipelines; WAR and WAW appear with out-of-order execution.

   </blockquote>
   </details>

31. **What is the primary advantage of instruction pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Reduced memory usage  
   (b) Increased throughput  
   (c) Simplified control unit  
   (d) Reduced instruction count

   answer: b — Increased throughput  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Increased throughput.** The main benefit of instruction pipelining is that more instructions are completed per unit time.

   Pipelining divides instruction processing into stages and overlaps them, like an assembly line. Each instruction still needs the same number of steps, so its own latency does not shrink. But once the pipeline is full, one instruction can finish every clock cycle instead of one every k cycles. That higher completion rate is called *throughput*.

   **Why the other options are wrong:**
   - (a) Reduced memory usage: pipelining does not reduce the memory a program needs.
   - (c) Simplified control unit: the control unit becomes *more* complex, because it must detect hazards, forward data and stall or flush the pipeline.
   - (d) Reduced instruction count: the program has the same number of instructions; pipelining only runs them faster overall.

   **Remember for the exam:**
   - Speedup of a k-stage pipeline for n instructions = nk / (k + n - 1); the maximum approaches k.
   - Efficiency = speedup / k.
   - Throughput = n / ((k + n - 1) x cycle time).
   - Disadvantages: hazards, more complex control, extra latch delay per stage.

   </blockquote>
   </details>

32. **A processor with multiple pipelines that can execute more than one instruction per clock cycle is called a:** *[nipu bhai mcq clouditorg exam]*  
   (a) Scalar processor  
   (b) Superscalar processor  
   (c) Microcontroller  
   (d) Co-processor

   answer: b — Superscalar processor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Superscalar processor.** A superscalar processor has more than one pipeline and can issue and complete more than one instruction in each clock cycle.

   A *scalar* processor handles at most one instruction per cycle. A *superscalar* processor fetches and decodes several instructions together and sends independent ones to separate execution units at the same time. For example, the Intel Pentium had two integer pipelines, called U and V, so it could finish two instructions per cycle when they did not depend on each other. Ideal CPI is therefore less than 1.

   **Why the other options are wrong:**
   - (a) Scalar processor: one instruction per cycle at most, even if pipelined.
   - (c) Microcontroller: a small computer on one chip (CPU + memory + I/O, e.g. 8051) for embedded control; the term says nothing about multiple pipelines.
   - (d) Co-processor: a helper processor for special tasks (e.g. the 8087 floating-point co-processor); it is not defined by issuing multiple instructions per cycle.

   **Remember for the exam:**

   | Type | Instructions per cycle (ideal) | Who finds the parallelism |
   |---|---|---|
   | Scalar pipeline | 1 | Not needed |
   | Superscalar | More than 1 | Hardware, at run time |
   | VLIW | More than 1 | Compiler, at compile time |
   | Superpipelined | 1 per (shorter) cycle | Deeper pipeline, faster clock |

   - Pentium: first superscalar x86 (2 pipelines). Pentium Pro: added out-of-order execution.

   </blockquote>
   </details>

33. **Which technique reduces data hazards in pipelining?** *[nipu bhai mcq clouditorg exam]*  
   (a) Paging  
   (b) Data forwarding (bypassing)  
   (c) Segmentation  
   (d) Virtual memory

   answer: b — Data forwarding (bypassing)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Data forwarding (bypassing).** Forwarding sends a result directly from the stage where it is produced to the stage that needs it, so the dependent instruction does not have to wait for write-back.

   Example: `ADD R1, R2, R3` followed by `SUB R4, R1, R5`. ADD computes R1 at the end of its execute (EX) stage, but writes it to the register file only in the last (WB) stage. Without help, SUB would have to stall until then. With *forwarding*, extra wires and multiplexers carry the ALU output straight back to the ALU input for SUB in the next cycle. The stall disappears. For a value coming from a *load*, the data arrives only after the memory stage, so one bubble is still needed even with forwarding.

   ![Two pipelined instructions where data from the first instruction's MEM stage is bypassed forward to the second instruction's EX stage, with one bubble inserted](images/microprocessor-and-computer-architecture-data-forwarding.png)
   *Figure: Data forwarding (bypassing) from a later stage to EX; a load still needs one bubble. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) Paging: a memory-management method that splits memory into fixed-size pages.
   - (c) Segmentation: a memory-management method that splits memory into variable-size segments.
   - (d) Virtual memory: lets programs use more memory than physically present; it has nothing to do with pipeline hazards.

   **Remember for the exam:**
   - Data hazard fixes: forwarding, stalling (bubbles), compiler instruction scheduling, register renaming (WAR/WAW).
   - Forwarding = bypassing = short-circuiting.
   - Load-use hazard: 1 stall even with forwarding.

   </blockquote>
   </details>

34. **A 4-stage pipeline executes 200 instructions with no stalls (non-pipelined: 4 cycles each). The speedup is approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 2.0  
   (b) 4.00  
   (c) 3.5  
   (d) 3.94

   answer: d — 3.94  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 3.94.** Speedup = non-pipelined time / pipelined time = 800 / 203, which is about 3.94.

   Here k = 4 stages and n = 200 instructions, and each stage takes 1 cycle.

   Step 1: Non-pipelined time. Each instruction takes 4 cycles and they run one after another:
   $200 \times 4 = 800$ cycles.

   Step 2: Pipelined time. The first instruction needs k = 4 cycles to come out of the pipeline. After that, one instruction finishes every cycle, so the remaining 199 need 199 more cycles:
   $k + (n - 1) = 4 + 199 = 203$ cycles.

   Step 3: Speedup.
   $S = \dfrac{800}{203} \approx 3.94$

   **Why the other options are wrong:**
   - (a) 2.0: far too low; no stalls means the speedup should be close to the number of stages.
   - (b) 4.00: this is the *ideal maximum* speedup, reached only when n is infinite. The 3 cycles needed to fill the pipeline keep it slightly below 4.
   - (c) 3.5: does not come from the formula.

   **Remember for the exam:**
   - Pipelined time = (k + n - 1) x cycle time.
   - Non-pipelined time = n x k x cycle time (if every stage takes the same time).
   - Speedup S = nk / (k + n - 1); as n grows, S approaches k.
   - Efficiency = S / k (here 3.94 / 4, about 98.5%).
   - Throughput = n / ((k + n - 1) x cycle time).
   - If stages have different delays, the pipeline cycle time = the slowest stage delay.

   </blockquote>
   </details>

## Addressing Modes & Instruction Formats (29)

1. **Which of the following instructions required 1-address space?** *[nipu bhai mcq 251]*  
   (a) 2050  
   (b) LDA 2010  
   (c) MOV 05  
   (d) INRA

   answer: d — INRA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) INR A.** INR A (increment the accumulator) is a 1-byte 8085 instruction, so it occupies only one memory address.

   In the 8085 microprocessor, each memory location holds one byte. An instruction's size tells you how many locations (address spaces) it fills:
   - *1-byte instruction*: only the opcode. The operand is a register, so no data or address follows. `INR A` (opcode 3C H) is one such instruction.
   - *2-byte instruction*: opcode + 8-bit data or port address, e.g. `MVI A, 05H`, `IN 01H`.
   - *3-byte instruction*: opcode + 16-bit address or data, e.g. `LDA 2010H`, `JMP 2050H`, `LXI H, 2050H`.

   **Why the other options are wrong:**
   - (a) 2050: just a number (an address), not an instruction.
   - (b) LDA 2010: opcode plus a 16-bit address (low byte, then high byte), so it needs 3 memory locations.
   - (c) MOV 05: not a valid 8085 instruction; MOV copies between registers (e.g. `MOV A, B`, 1 byte) and needs two register operands. Loading a number needs `MVI`, which is 2 bytes.

   **Remember for the exam:**

   | Size | Format | Examples |
   |---|---|---|
   | 1 byte | Opcode only | MOV A,B; ADD B; INR A; DCR B; CMA; HLT |
   | 2 bytes | Opcode + 8-bit data/port | MVI A,32H; ADI 05H; IN 01H; OUT 02H |
   | 3 bytes | Opcode + 16-bit address/data | LDA 2050H; STA 3000H; LXI H,2050H; JMP 2000H; CALL 2500H |

   - In a 3-byte instruction, the low-order byte of the address is stored first, then the high-order byte.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A-2, B-1, C-3.** A uses only registers (Register mode), B adds a constant written in the instruction (Immediate mode), and C reads memory at an address taken from a register (displacement-type mode).

   These lines use the notation of Hennessy and Patterson. `Regs[R4]` means "the contents of register R4" and `Mem[x]` means "the contents of memory at address x".
   - **A: `Regs[R4] <- Regs[R4] + Regs[R3]`** - both operands are in registers. This is *Register* mode (instruction: `ADD R4, R3`). A -> 2.
   - **B: `Regs[R4] <- Regs[R4] + 3`** - the operand 3 is a constant stored inside the instruction itself. This is *Immediate* mode (`ADD R4, #3`). B -> 1.
   - **C: `Regs[R4] <- Regs[R4] + Mem[Regs[R1]]`** - the operand is in memory, at the address held in R1. Strictly, Hennessy and Patterson call this *register indirect* (`ADD R4, (R1)`). Register indirect is just *displacement* mode with a displacement of 0 (`ADD R4, 0(R1)`), and displacement is the only memory mode in List-II. C -> 3.

   So the code is 2, 1, 3, which is option (b).

   **Why the other options are wrong:**
   - (a) 3 2 1: says A is displacement and C is immediate; A touches no memory and C has no constant.
   - (c) 1 2 3: says A is immediate, but A has no constant.
   - (d) 3 1 2: says C is register mode, but C reads memory.

   **Remember for the exam:**

   | Mode | Example | Meaning |
   |---|---|---|
   | Register | ADD R4, R3 | Regs[R4] <- Regs[R4] + Regs[R3] |
   | Immediate | ADD R4, #3 | Regs[R4] <- Regs[R4] + 3 |
   | Displacement | ADD R4, 100(R1) | Regs[R4] <- Regs[R4] + Mem[100 + Regs[R1]] |
   | Register indirect | ADD R4, (R1) | Regs[R4] <- Regs[R4] + Mem[Regs[R1]] |
   | Direct (absolute) | ADD R4, (1001) | Regs[R4] <- Regs[R4] + Mem[1001] |
   | Memory indirect | ADD R4, @(R3) | Regs[R4] <- Regs[R4] + Mem[Mem[Regs[R3]]] |

   </blockquote>
   </details>

3. **The address mode in an instruction of the form ADD 05,06 is---** *[nipu bhai mcq 253]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

   answer: a — absolute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) absolute.** In `ADD 05,06` the numbers 05 and 06 are the *addresses* of the operands, written directly in the instruction, so the mode is absolute (also called direct) addressing.

   This is the standard exam question "The addressing mode used in an instruction of the form ADD X, Y is ___", and the standard answer is *absolute*. In *absolute (direct) addressing*, the instruction's address field contains the actual memory address of the operand, so the effective address (EA) is the field itself: EA = X. Here the processor fetches the data stored at location 05 and at location 06 and adds them. Each operand needs one memory access, and no extra calculation is needed to find the address.

   An instruction like this cannot be *immediate*, because an immediate operand is a constant, and the ADD would have no place (no register or memory location) to store its result.

   **Why the other options are wrong:**
   - (b) immediate: the operand itself (a constant) would be in the instruction, e.g. `MVI A, 05H` or `ADD R1, #5`. No address is involved.
   - (c) indirect: the instruction would hold the address of a location that *contains another address*, written like `ADD @05` or `ADD (05)`; it needs an extra memory access.
   - (d) index: the address would be a base value plus an index register, e.g. `ADD 05(X)`.

   **Remember for the exam:**

   | Mode | Where the operand is | Effective address |
   |---|---|---|
   | Immediate | In the instruction | No EA (operand = field) |
   | Direct / absolute | Memory | EA = address field |
   | Indirect | Memory | EA = Mem[address field] |
   | Register | Register | No memory EA |
   | Register indirect | Memory | EA = Reg |
   | Indexed | Memory | EA = address field + index register |
   | Relative | Memory | EA = PC + offset |

   </blockquote>
   </details>

4. **In a certain processor, a 2 byte Jump instruction is encountered at memory address 3010 H, the Jump instruction is in PC relative mode. The instruction is JMP-7 where-7 is signed byte. Determine the Branch Target Address** *[nipu bhai mcq 253]*  
   (a) 3005 H  
   (b) 3009 H  
   (c) 3003 H  
   (d) 3007 H

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the options. The branch target is 300B H.** The book's 3005 H comes from doing the subtraction in decimal, but the addresses are in hexadecimal.

   In *PC-relative addressing*, the effective address is: EA = PC + offset. When the jump executes, the Program Counter (PC) has already moved past the jump instruction, so PC holds the address of the *next* instruction. The offset is a signed byte (range -128 to +127), so -7 means "go 7 bytes back".

   Step 1: Address of the jump instruction = 3010 H. It is 2 bytes long (opcode + offset byte), so it occupies 3010 H and 3011 H.

   Step 2: After fetching it, PC = 3010 H + 2 = 3012 H.

   Step 3: Add the signed offset: 3012 H - 7 = 300B H.

   Check in decimal: 12 H = 18, and 18 - 7 = 11 = 0B H. So the target is **300B H**.

   **Why the printed options are wrong:**
   - (a) 3005 H: obtained by treating 3012 as a decimal number (3012 - 7 = 3005). In hex, 12 H - 7 = 0B H, not 05 H.
   - (b) 3009 H: obtained by adding the offset to the jump's own address (3010 H - 7); but PC already points to the next instruction.
   - (c) 3003 H and (d) 3007 H: do not follow from any correct calculation.

   **Remember for the exam:**
   - PC-relative: EA = address of next instruction + signed offset.
   - Next instruction address = current address + instruction length.
   - An 8-bit signed offset reaches -128 to +127 bytes from the next instruction.
   - Relative addressing makes code *position-independent* (relocatable), because only the distance matters.
   - Always do address arithmetic in hexadecimal: 10 H = 16.

   </blockquote>
   </details>

5. **Relative Addressing Mode is used to write Position-independent code because** *[nipu bhai mcq 253]*  
   (a) The Code in this mode is easy to atomize.  
   (b) The Code in this mode is easy to relocate in the memory.  
   (c) The Code in this mode is easy to make resident.  
   (d) Code executes faster in this mode.

   answer: b — The Code in this mode is easy to relocate in the memory.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The code in this mode is easy to relocate in the memory.** In relative addressing, an address is stored as a distance from the current PC, not as a fixed memory address, so the program still works wherever it is loaded.

   *Position-independent code* (PIC) is code that runs correctly no matter where in memory it is placed. Suppose a jump says "go 20 bytes ahead" (PC-relative) instead of "go to address 4020H" (absolute). If the whole program is moved to start at 8000H, the jump instruction and its target move together, so the distance between them is still 20 bytes. Nothing in the code has to be changed. With absolute addresses, every address would have to be patched by the loader (*relocation*). Shared libraries and boot code use this property.

   **Why the other options are wrong:**
   - (a) Easy to atomize: "atomizing" code is not a property of an addressing mode.
   - (c) Easy to make resident: keeping code in memory (resident) is an operating-system matter, not an addressing-mode feature.
   - (d) Code executes faster: relative addressing needs an extra addition (PC + offset), so it is not faster in itself; its benefit is relocation.

   **Remember for the exam:**
   - Relative mode: EA = PC + offset; used mostly by branch and jump instructions.
   - Base register mode: EA = base register + offset; also supports relocation at run time.
   - Both PC-relative and base-register modes are suitable for program relocation.
   - Absolute (direct) addresses must be fixed up by the loader if the program moves.
   - A relative jump needs a shorter offset field, so the instruction is usually smaller (e.g. 2-byte short jump).

   </blockquote>
   </details>

6. **The immediate addressing modes can be used for——** *[nipu bhai mcq 253]*  
   1. Loading internal registers with initial value.
   2. Perform arithmetic or logical operation on immediate data.

   (a) Only 1  
   (b) Only 2  
   (c) Either 1 or 2  
   (d) Neither 1 nor 2

   answer: c — Either 1 or 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Either 1 or 2.** Immediate addressing can be used for both jobs: to load a register with a starting value, and to do arithmetic or logic with a constant.

   In *immediate addressing mode*, the operand (the actual data) is written inside the instruction itself. The CPU does not have to visit memory to fetch the data, so it is the fastest way to bring a constant into the CPU.

   - Job 1 (initialise a register): in the 8085, `MVI A, 05H` puts the value 05H into register A, and `LXI H, 2050H` puts 2050H into the HL pair.
   - Job 2 (arithmetic or logic on immediate data): `ADI 10H` adds 10H to A, `ANI 0FH` ANDs A with 0FH, `CPI 20H` compares A with 20H.

   Both statements describe correct uses, so the option that accepts either use is the right one. Here "Either 1 or 2" simply means the mode can be used for statement 1 as well as for statement 2.

   Why the other options are wrong:
   - (a) Only 1 — forgets instructions like ADI, SUI and ANI, which work on immediate data.
   - (b) Only 2 — forgets load instructions like MVI and LXI.
   - (d) Neither 1 nor 2 — both are textbook uses of immediate mode.

   **Remember for the exam**
   - Immediate mode: operand is inside the instruction; no memory reference is needed for the data.
   - Advantage: fast. Limitation: the constant can be only as large as the operand field.
   - Often written with `#`, e.g. `ADD #5` means "add the number 5".
   - 8085 immediate instructions: MVI, LXI, ADI, ACI, SUI, SBI, ANI, ORI, XRI, CPI.
   - Typical uses: constants, loop counters, initial register values.

   </blockquote>
   </details>

7. **Processor XYZ supports only the immediate and the direct addressing modes. Which of the following programming language data structures cannot be implemented on this processors?** *[nipu bhai mcq 253]*  
   1. Pointers
   2. Arrays
   3. Records

   (a) 1, 2 and 3  
   (b) 2 and 3  
   (c) 1 and 2  
   (d) Only 1

   answer: a — 1, 2 and 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1, 2 and 3.** Pointers, arrays and records all need an address that is worked out while the program runs, and a processor with only immediate and direct modes has no way to use such an address.

   Two modes are available:
   - *Immediate mode*: the data itself is inside the instruction.
   - *Direct mode*: a fixed memory address is inside the instruction.

   In both cases the address (if any) is fixed when the program is written. Now look at each data structure:
   - **Pointers**: a pointer is a variable that holds an address. To read `*p`, the CPU must first read `p` and then use its value as an address. That is *indirect* addressing, which is missing.
   - **Arrays**: `A[i]` lives at `base + i × size`. The value of `i` changes at run time, so the CPU needs *indexed* (or register indirect) addressing.
   - **Records** (structs): a field is at `start of record + field offset`. When records are reached through a pointer or stored in an array, the start address is again known only at run time, so *base/indexed* or indirect addressing is needed.

   This is GATE CS 1999 (the original also listed "recursive procedures with local variables"); the accepted answer says none of these features can be implemented, because all of them reduce to pointer-style access.

   Why the other options are wrong:
   - (b), (c) and (d) each leave out at least one structure that also needs run-time addresses.

   **Remember for the exam**

   | Language feature | Addressing mode it needs |
   |---|---|
   | Constants | Immediate |
   | Global/static variable | Direct (absolute) |
   | Pointer `*p` | Indirect / register indirect |
   | Array `A[i]` | Indexed |
   | Record field, local variable on stack | Base + displacement |
   | Loop over array `*p++` | Auto-increment |
   | Branch, position-independent code | PC-relative |

   </blockquote>
   </details>

8. **The most relevant addressing mode to write position-independent codes is** *[nipu bhai mcq 254]*  
   (a) Direct mode  
   (b) Indirect mode  
   (c) Relative mode  
   (d) Indexed mode

   answer: c — Relative mode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Relative mode.** In relative mode the address is "PC + displacement", so the code still works wherever it is loaded in memory.

   *Position-independent code* (PIC) is machine code that runs correctly no matter which memory address it is loaded at. Shared libraries are a common example.

   In *PC-relative addressing*, the instruction does not hold a full address. It holds only a *displacement* (an offset), and the CPU computes:

   Effective Address (EA) = PC + displacement

   The PC (program counter) holds the address of the next instruction. If the whole program is moved 5000 bytes higher, the PC also moves 5000 bytes higher, and the distance between the instruction and its target stays the same. So the same machine code reaches the right place without any change.

   ![PC-relative addressing: the address field 25 is added to the PC value 2050 to give the effective address 2075, whose content 191 goes to the accumulator](images/microprocessor-and-computer-architecture-pc-relative-addressing-mode.png)
   *Figure: PC-relative addressing, EA = PC + offset. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) Direct mode — the instruction holds a fixed absolute address; if the code moves, that address points to the wrong place.
   - (b) Indirect mode — the pointer stored in memory is still an absolute address.
   - (d) Indexed mode — EA = base address + index register; the base address in the instruction is absolute.

   **Remember for the exam**
   - PC-relative: EA = PC + offset; used for branches and position-independent code.
   - Base register: EA = base register + offset; used for run-time relocation (only the base register changes).
   - Relocation at run time is supported by base and relative modes.
   - Relative offsets are small and signed, so they save instruction bits.

   </blockquote>
   </details>

9. **Match List-1 with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 254]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2 3 1.** `A[I] = B[J]` uses indexed addressing, `while (*A++)` uses auto-increment, and `int temp = *x` uses indirect addressing.

   Look at what each C statement needs from the hardware:

   - **A. `A[I] = B[J];`** — an array element sits at *base address + index*. The base (start of the array) is fixed, and the index (I or J) is kept in a register. This is **indexed addressing**: EA = base + index register. → 2
   - **B. `while (*A++);`** — the program reads the item `A` points to, then moves `A` to the next item. The hardware mode that reads through a register and then increases that register by the item size is **auto-increment** addressing, written `(R)+`. → 3
   - **C. `int temp = *x;`** — `x` is a pointer. Its value is an address, and the data sits at that address. Reading through a pointer is **indirect addressing**. → 1

   So the order A-B-C is 2-3-1, which is option (c). This is a GATE question.

   Why the other options are wrong:
   - (a) 3 2 1 — swaps A and B; array subscripting is indexed, not auto-increment.
   - (b) 1 3 2 — gives A indirect and C indexed, which is the wrong way round.
   - (d) 1 2 3 — mismatches every pair.

   **Remember for the exam**

   | C code | Addressing mode |
   |---|---|
   | `x = 5;` (constant) | Immediate |
   | global `count` | Direct / absolute |
   | `*p` | Indirect / register indirect |
   | `a[i]` | Indexed |
   | `*p++` (stepping through) | Auto-increment |
   | `*--p` (stack push) | Auto-decrement |
   | `s.field`, local variable | Base + displacement |
   | `goto` / loop branch | PC-relative |

   </blockquote>
   </details>

10. **Assume that the memory is word addressable. The number of memory references for accessing the data in executing the program completely is** *[nipu bhai mcq 254]*  
   (a) 10  
   (b) 11  
   (c) 20  
   (d) 21

   answer: d — 21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 21.** One data read before the loop, plus one data read and one data write in each of the 10 loop passes: 1 + 10 × 2 = 21.

   This is GATE CS 2006. The program segment (not printed in this entry) is:

   ```text
           MOV R1, (3000)   ; R1 <- M[3000]      (2 words)
   LOOP:   MOV R2, (R3)     ; R2 <- M[R3]        (1 word)
           ADD R2, R1       ; R2 <- R1 + R2      (1 word)
           MOV (R3), R2     ; M[R3] <- R2        (1 word)
           INC R3           ; R3 <- R3 + 1       (1 word)
           DEC R1           ; R1 <- R1 - 1       (1 word)
           BNZ LOOP         ; branch if not zero (2 words)
           HALT             ;                    (1 word)
   ```

   Given: M[3000] = 10, R3 = 2000, and memory is word addressable. The question counts only memory references for **data**, not for fetching instructions.

   Step 1: `MOV R1, (3000)` reads memory location 3000 once. R1 = 10. → 1 reference.

   Step 2: Inside the loop, `MOV R2, (R3)` reads memory (1 reference) and `MOV (R3), R2` writes memory (1 reference). `ADD`, `INC`, `DEC` and `BNZ` work only on registers, so they need no data reference.

   Step 3: R1 starts at 10 and drops by 1 each pass, and `BNZ` loops until R1 becomes 0. So the loop runs 10 times → 10 × 2 = 20 references.

   Total = 1 + 20 = **21**.

   Why the other options are wrong:
   - (a) 10 — counts only the loop reads.
   - (b) 11 — counts the first read and only one reference per pass.
   - (c) 20 — forgets the first `MOV R1, (3000)`.

   **Remember for the exam**
   - Register-to-register instructions (ADD R2, R1; INC; DEC) make no data memory reference.
   - `(R3)` means register indirect: the data is in memory at the address held in R3.
   - Count loop passes from the counter: a counter starting at n with "decrement, branch if not zero" runs n times.
   - Linked GATE 2006 questions: memory location 2010 still holds 100 after the run, and an interrupt during INC R3 pushes return address 1024 (byte addressable, 4-byte words, program at 1000).

   </blockquote>
   </details>

11. **Assume that the memory is word addressable. After the execution of this program, the content of memory location 2010 is** *[nipu bhai mcq 254]*  
   (a) 100  
   (b) 102  
   (c) 101  
   (d) 110

   answer: a — 100  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 100.** The loop updates only locations 2000 to 2009, so location 2010 is never touched and keeps its starting value of 100.

   This is a linked question from GATE CS 2006. The program (not printed in this entry) is:

   ```text
           MOV R1, (3000)   ; R1 <- M[3000]      (2 words)
   LOOP:   MOV R2, (R3)     ; R2 <- M[R3]        (1 word)
           ADD R2, R1       ; R2 <- R1 + R2      (1 word)
           MOV (R3), R2     ; M[R3] <- R2        (1 word)
           INC R3           ; R3 <- R3 + 1       (1 word)
           DEC R1           ; R1 <- R1 - 1       (1 word)
           BNZ LOOP         ; branch if not zero (2 words)
           HALT             ;                    (1 word)
   ```

   Given: M[3000] = 10, R3 = 2000, and each memory location from 2000 to 2010 holds 100 at the start.

   Step 1: R1 = M[3000] = 10. So the loop will run 10 times.

   Step 2: Each pass reads M[R3], adds R1 to it, writes it back, then moves R3 to the next word.

   | Pass | R3 (address used) | R1 added | New value |
   |---|---|---|---|
   | 1 | 2000 | 10 | 110 |
   | 2 | 2001 | 9 | 109 |
   | ... | ... | ... | ... |
   | 10 | 2009 | 1 | 101 |

   Step 3: After pass 10, R1 becomes 0, so `BNZ` does not branch and the program halts. R3 now holds 2010, but no instruction ever wrote to 2010.

   So M[2010] is still **100**.

   Why the other options are wrong:
   - (b) 102 and (c) 101 — these are values of updated locations (101 is the new value of 2009); 2010 is never updated.
   - (d) 110 — this is the new value of location 2000, not 2010.

   **Remember for the exam**
   - The loop writes locations 2000 to 2009 with 110, 109, ..., 101.
   - After the loop, R3 = 2010 and R1 = 0.
   - Data memory references for the whole run = 1 + 10 × 2 = 21.
   - `INC R3` adds 1 because memory is word addressable (one address per word).

   </blockquote>
   </details>

12. **A CPU has 24-bit instructions. A program starts at address 300 (in decimal). Which one of the following is a legal program counter (all values in decimal)?** *[nipu bhai mcq 255]*  
   (a) 400  
   (b) 500  
   (c) 600  
   (d) 700

   answer: c — 600  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 600.** Each instruction is 24 bits = 3 bytes, so every instruction starts at 300 + 3k; only 600 fits that pattern.

   The *program counter* (PC) holds the address of the next instruction to fetch. Memory is normally byte addressable, which means every byte has its own address. A 24-bit instruction takes 24 ÷ 8 = 3 bytes. If the first instruction starts at 300, the next ones start at 303, 306, 309 and so on. A legal PC value must therefore satisfy:

   (PC − 300) is divisible by 3

   Check each option:
   - (a) 400: 400 − 300 = 100, and 100 ÷ 3 is not a whole number. Illegal.
   - (b) 500: 500 − 300 = 200, not divisible by 3. Illegal.
   - (c) 600: 600 − 300 = 300, and 300 ÷ 3 = 100. **Legal** — it is the start of the 101st instruction.
   - (d) 700: 700 − 300 = 400, not divisible by 3. Illegal.

   This is a GATE question.

   **Remember for the exam**
   - Instruction size in bytes = instruction bits ÷ 8.
   - Legal PC = start address + k × (instruction size), for k = 0, 1, 2 ...
   - After fetching one instruction, PC = PC + instruction size (for 32-bit instructions on byte-addressable memory, PC + 4).
   - In word-addressable memory, PC increases by 1 per word instead of by the byte count.

   </blockquote>
   </details>

13. **The memory locations 1000, 1001 and 1020 have data values 18, 1 and 16 respectively before the following program is executed.** *[nipu bhai mcq 255]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Memory location 1001 has value 20.** Rd ends up holding 1001, and the last instruction stores 20 at the address in Rd.

   This is a GATE question. Trace the program one line at a time. At the start, M[1000] = 18, M[1001] = 1, M[1020] = 16.

   Step 1: `MOVI Rs, 1` — *move immediate*: put the number 1 into Rs. Now **Rs = 1**.

   Step 2: `LOAD Rd, 1000(Rs)` — this is *indexed* (base + register) addressing. Effective address = 1000 + Rs = 1000 + 1 = 1001. Load M[1001] into Rd. Now **Rd = 1**.

   Step 3: `ADDI Rd, 1000` — *add immediate*: Rd = 1 + 1000. Now **Rd = 1001**.

   Step 4: `STOREI 0(Rd), 20` — store the immediate value 20 at address 0 + Rd = 1001. Now **M[1001] = 20**.

   Final memory: M[1000] = 18, M[1001] = 20, M[1020] = 16.

   Why the other options are wrong:
   - (a) 1000 has value 20 — location 1000 is only used as a base; nothing is written there. It stays 18.
   - (b) 1020 has value 20 — 1020 would come from adding 20 to 1000, but 20 is the data, not an offset. It stays 16.
   - (c) 1021 has value 20 — no instruction computes address 1021.

   **Remember for the exam**
   - `X(R)` notation means EA = X + contents of R (indexed or base-displacement).
   - An *I* suffix (MOVI, ADDI, STOREI) means one operand is an immediate constant.
   - In a trace question, write down every register and memory value after each line; do not jump ahead.

   </blockquote>
   </details>

14. **The addressing mode in an instruction of the form ADD 05, 06 is** *[nipu bhai mcq 255]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

   answer: b — immediate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) immediate.** In `ADD 05, 06` the operands are plain numbers written inside the instruction, so the data comes with the instruction itself — that is immediate addressing.

   In *immediate addressing mode*, the operand field holds the actual value, not an address. GeeksforGeeks gives the same kind of example: `ADD 8` means "add the number 8". The CPU needs no memory access to get the data, because the data was fetched together with the instruction.

   One point of ambiguity: an older version of this MCQ reads "ADD X, Y", where X and Y are **memory addresses**; for that form the standard answer is *absolute (direct)* addressing. Many textbooks also mark immediate data with `#` (`ADD #5`). Because this version writes literal numbers 05 and 06 and offers "immediate" as an option, immediate is the intended answer.

   Why the other options are wrong:
   - (a) absolute — would be right only if 05 and 06 were memory addresses where the data is stored.
   - (c) indirect — needs an address that points to another address, usually shown with brackets or `@`.
   - (d) index — needs an index register added to a base address, e.g. `ADD 05(R1)`.

   **Remember for the exam**

   | Mode | Example | Where is the data? |
   |---|---|---|
   | Immediate | `ADD #5` / `MVI A, 05H` | Inside the instruction |
   | Direct (absolute) | `ADD X` / `LDA 2050H` | At address X |
   | Indirect | `ADD @X` / `ADD (X)` | At the address stored in X |
   | Register | `ADD R1` | In register R1 |
   | Register indirect | `MOV AX, [BX]` | At the address held in BX |
   | Indexed | `ADD X(R1)` | At X + R1 |

   </blockquote>
   </details>

15. **An instruction is stored at location 300 with its address field at location 301. The address field has the value 400. A processor register R₁ contains the number 200. The effective as if the addressing mode is Immediate:-** *[nipu bhai mcq 263]*  
   (a) 300  
   (b) 702  
   (c) 301  
   (d) None of these

   answer: c — 301  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 301.** In immediate mode the operand is the address field itself, and that field is stored at location 301, so the effective address is 301.

   This is a classic problem from M. Morris Mano's *Computer System Architecture*. The instruction is two words long: the opcode word is at 300 and the address field (value 400) is at 301.

   The *effective address* (EA) is the memory address where the operand is actually found. In *immediate mode*, the operand is part of the instruction — the number 400 in the address field **is** the data. Where is that data sitting in memory? At location 301, inside the instruction. So EA = 301.

   Why the other options are wrong:
   - (a) 300 — this is where the opcode is stored, not the operand.
   - (b) 702 — this is the answer for *relative* mode (PC 302 + 400).
   - (d) None of these — 301 is listed, so this is wrong.

   **Remember for the exam** — the full set of answers for this same problem:

   | Mode | Effective address | Value |
   |---|---|---|
   | Direct | address field | 400 |
   | Immediate | location of the operand itself | 301 |
   | Relative | PC + address field = 302 + 400 | 702 |
   | Register indirect | contents of R1 | 200 |
   | Index (R1 as index) | address field + R1 = 400 + 200 | 600 |

   - After fetching a two-word instruction at 300–301, the PC holds 302. That is why relative mode adds 302, not 300 or 301.

   </blockquote>
   </details>

16. **(Use Previous question) Index with R₁ as the index register** *[nipu bhai mcq 263]*  
   (a) 30  
   (b) 700  
   (c) 600  
   (d) 301

   answer: c — 600  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 600.** In index mode, EA = address field + index register = 400 + 200 = 600.

   This follows the previous problem (Mano): the instruction is at 300, its address field at 301 holds 400, and register R1 holds 200.

   In *indexed addressing mode*, the CPU adds the contents of an *index register* to the address field of the instruction. The address field usually acts as the start (base) of an array, and the index register says how far into the array to go. Changing the index register lets one instruction walk through all elements of an array.

   Step 1: Address field = 400.
   Step 2: Index register R1 = 200.
   Step 3: EA = 400 + 200 = **600**.

   Why the other options are wrong:
   - (a) 30 — has no link to any value in the problem.
   - (b) 700 — does not come from any mode here; relative mode gives 702 (302 + 400).
   - (d) 301 — that is the immediate-mode answer.

   **Remember for the exam** — the full set of answers for this problem:

   | Mode | Effective address | Value |
   |---|---|---|
   | Direct | address field | 400 |
   | Immediate | location of the operand itself | 301 |
   | Relative | PC + address field = 302 + 400 | 702 |
   | Register indirect | contents of R1 | 200 |
   | Index (R1 as index) | address field + R1 = 400 + 200 | 600 |

   - Index mode: EA = address field + index register (used for arrays).
   - Base register mode: EA = base register + address field (used for relocation).
   - Relative mode: EA = PC + address field (used for branches).

   </blockquote>
   </details>

17. **Consider an (n + k) bit instruction with a k-bit opcode and single n-bit address. Then this instruction allow —— operations and —— addressable memory cells.** *[nipu bhai mcq 247]*  
   (a) 2$^k$ . 2$^{n+k}$  
   (b) 2$^{n+k}$, 2$^{n+k}$  
   (c) 2$^k$.2$^n$  
   (d) 2$^{n+k}$, 2$^{n+1}$

   answer: c — 2$^k$.2$^n$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) $2^k$, $2^n$.** A k-bit opcode can name $2^k$ different operations, and an n-bit address can point to $2^n$ different memory cells.

   An instruction is split into *fields*. Here there are two:
   - **Opcode** (operation code), k bits long — it tells the CPU which operation to do (ADD, LOAD, JUMP ...).
   - **Address field**, n bits long — it tells the CPU which memory cell to use.

   With b bits you can write $2^b$ different patterns. So:
   - k opcode bits → $2^k$ different operations.
   - n address bits → $2^n$ different addresses, i.e. $2^n$ addressable memory cells.

   The total instruction length (n + k) does not decide either number by itself; each field is counted on its own.

   Example: a 16-bit instruction with a 4-bit opcode and a 12-bit address allows $2^4 = 16$ operations and $2^{12} = 4096$ memory cells.

   Why the other options are wrong:
   - (a) $2^k$, $2^{n+k}$ — the opcode bits cannot be used as address bits.
   - (b) $2^{n+k}$, $2^{n+k}$ — uses the whole instruction for both fields.
   - (d) $2^{n+k}$, $2^{n+1}$ — neither value matches the field sizes.

   **Remember for the exam**
   - Number of operations = $2^{\text{opcode bits}}$.
   - Opcode bits needed for N operations = $\lceil \log_2 N \rceil$.
   - Addressable cells = $2^{\text{address bits}}$; for a memory of M words you need $\lceil \log_2 M \rceil$ address bits.
   - Mano's basic computer: 16-bit instruction = 1 bit I (direct/indirect) + 3-bit opcode + 12-bit address → 4096 words of memory.

   </blockquote>
   </details>

18. **In assembly, what does the instruction ADD R1, R2, R3 do?** *[nipu bhai mcq 278]*  
   (a) Adds R1 to R2 and stores in R3  
   (b) Adds R2 and R3 and stores in R1  
   (c) Adds R1 and R3 and stores in R2  
   (d) Adds R2 to R3 and stores in R1

   answer: b — Adds R2 and R3 and stores in R1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Adds R2 and R3 and stores in R1.** In the usual three-address format the first operand is the destination, so `ADD R1, R2, R3` means R1 ← R2 + R3.

   A *three-address instruction* names two source operands and one destination. In most assembly languages (MIPS, ARM, Mano's textbook notation) the destination comes first:

   ```text
   ADD R1, R2, R3     ; R1 <- R2 + R3
   SUB R4, R5, R6     ; R4 <- R5 - R6
   ```

   The CPU reads R2 and R3, adds them, and writes the sum into R1. R2 and R3 are not changed.

   Note: option (d) "Adds R2 to R3 and stores in R1" describes the same result, because addition gives the same sum in either order. Option (b) is the standard wording, so it is taken as the answer.

   Why the other options are wrong:
   - (a) Adds R1 to R2 and stores in R3 — treats the last operand as the destination, which is not the usual three-address convention.
   - (c) Adds R1 and R3 and stores in R2 — mixes up the operand roles completely.

   **Remember for the exam**

   | Format | Example for X = A + B | Note |
   |---|---|---|
   | Three-address | `ADD X, A, B` | Short programs, long instructions |
   | Two-address | `MOV X, A` then `ADD X, B` | Destination is also a source |
   | One-address | `LOAD A`, `ADD B`, `STORE X` | Uses an accumulator (AC) |
   | Zero-address | `PUSH A`, `PUSH B`, `ADD`, `POP X` | Stack machine |

   </blockquote>
   </details>

19. **Which of the following addressing method does the instruction, MOV AX,[BX] represent?** *[nipu bhai mcq 279]*  
   (a) register indirect addressing mode  
   (b) direct addressing mode  
   (c) register addressing mode  
   (d) register relative addressing mode

   answer: a — register indirect addressing mode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) register indirect addressing mode.** In `MOV AX, [BX]` the square brackets mean "the memory location whose address is in BX", so the register holds the address, not the data.

   In 8086 assembly, square brackets mean *memory*. `[BX]` tells the CPU: take the value in BX, use it as a memory address (offset in the data segment), read the word stored there, and copy it into AX.

   This is *register indirect addressing*: the register gives the **effective address** (EA), and the data is in memory at that address. In the 8086, only BX, BP, SI and DI may be used this way.

   Example: if BX = 2000H and the word at DS:2000H is 1234H, then after `MOV AX, [BX]`, AX = 1234H.

   ![Register indirect addressing: the instruction names a register, the register holds the effective address, and that address points to the data in memory](images/microprocessor-and-computer-architecture-register-indirect-addressing-mode.jpg)
   *Figure: Register indirect addressing mode. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (b) direct addressing — the address would be written in the instruction, e.g. `MOV AX, [2000H]`.
   - (c) register addressing — both operands are registers with no memory access, e.g. `MOV AX, BX`.
   - (d) register relative addressing — a displacement is added to the register, e.g. `MOV AX, [BX+05H]` or `MOV AX, 05H[BX]`.

   **Remember for the exam** (8086 examples)

   | Mode | Example |
   |---|---|
   | Immediate | `MOV AX, 1234H` |
   | Register | `MOV AX, BX` |
   | Direct | `MOV AX, [5000H]` |
   | Register indirect | `MOV AX, [BX]` |
   | Based / indexed (register relative) | `MOV AX, [BX+4]`, `MOV AX, [SI+5]` |
   | Based indexed | `MOV AX, [BX+SI]` |
   | Based indexed with displacement | `MOV AX, [BX+SI+8]` |

   </blockquote>
   </details>

20. **Which addressing mode uses actual data in the instruction?** *[nipu bhai mcq 268]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Register

   answer: a — Immediate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Immediate.** In immediate addressing the instruction carries the actual data (the operand), not an address.

   An instruction has two parts: the *opcode* (what to do) and the *operand field* (what to do it on). In *immediate addressing mode*, the operand field holds the value itself. For example, 8086 `MOV AL, 35H` puts the number 35H straight into AL, and 8085 `MVI B, 45H` puts 45H into B.

   Because the data arrives together with the instruction, no extra memory access is needed. That makes immediate mode fast. Its limit is that the value can be only as big as the operand field.

   ![Immediate addressing: the instruction has an opcode field and an address field, and the data is stored directly in that field](images/microprocessor-and-computer-architecture-immediate-addressing-mode.png)
   *Figure: Immediate addressing mode — the data sits inside the instruction. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (b) Direct — the instruction holds the **address** of the data, e.g. `LDA 2050H`.
   - (c) Indirect — the instruction holds an address where **another address** is stored.
   - (d) Register — the data is in a CPU register named by the instruction, e.g. `MOV A, B`.

   **Remember for the exam**

   | Mode | Instruction holds | Memory accesses for the data |
   |---|---|---|
   | Immediate | the data | 0 |
   | Register | a register name | 0 |
   | Direct | the data's address | 1 |
   | Register indirect | a register holding the address | 1 |
   | Memory indirect | address of the address | 2 |

   </blockquote>
   </details>

21. **Which of the following addressing modes are suit able for program relocation at run time? (i) Absolute addressing (ii) Base addressing (iii) Relative addressing (iv) Indirect addressing** *[nipu bhai mcq 271]*  
   (a) (i) and (iv)  
   (b) (i) and (ii)  
   (c) (ii) and (iii)  
   (d) (i), (ii) and (iv)

   answer: c — (ii) and (iii)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) (ii) and (iii).** Base addressing and relative addressing compute the address from a register at run time, so the program can be moved in memory without changing its code.

   *Program relocation at run time* means the operating system may load or move a program to any free area of memory while it runs. The program's addresses must still work after the move.

   - **(ii) Base addressing**: EA = base register + displacement. The instructions hold only displacements (offsets inside the program). When the OS moves the program, it just loads the new start address into the base register. Nothing in the code changes.
   - **(iii) Relative addressing**: EA = PC + displacement. The PC moves together with the program, so the target is always found at the same distance from the current instruction.

   Why the other options are wrong:
   - (i) Absolute addressing — the full address is fixed inside the instruction. After relocation it points to the old place, so every such address must be patched.
   - (iv) Indirect addressing — the pointer stored in memory is an absolute address, so it also breaks when the program moves.
   - So (a), (b) and (d), which include (i) or (iv), are wrong. This is a GATE question; its key is (ii) and (iii).

   **Remember for the exam**
   - Base register mode → relocation; also used for segments (8086 CS, DS, SS, ES).
   - PC-relative mode → branches, position-independent code.
   - Indexed mode → arrays (EA = address field + index register).
   - Auto-increment / auto-decrement → stepping through arrays, stack push/pop.
   - Absolute (direct) and memory indirect modes are not relocatable without patching.

   </blockquote>
   </details>

22. **The addressing mode which makes use of in-direction pointers is ______** *[nipu bhai mcq 273]*  
   (a) Indirect addressing mode  
   (b) Index addressing mode  
   (c) Relative addressing mode  
   (d) Offset addressing mode

   answer: a — Indirect addressing mode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Indirect addressing mode.** In indirect mode the instruction points to a location that holds a *pointer* (the address of the real data), so the CPU follows that pointer to reach the operand.

   In *indirect addressing mode*, the address field of the instruction does not give the data, and it does not give the data's address either. It gives the address of a memory word (or a register) that **contains** the data's address. That stored address is the *indirection pointer*.

   The CPU therefore works in two steps:
   - Step 1: read the pointer from the location named in the instruction.
   - Step 2: use the pointer as the effective address and read the operand.

   For memory indirect mode this costs two memory accesses, so it is slower than direct mode. In C, `*p` is the same idea.

   ![Indirect addressing: the address field of the instruction points to a memory word holding a pointer to the operand, and that pointer leads to the operand](images/microprocessor-and-computer-architecture-memory-indirect-addressing-mode.png)
   *Figure: Indirect addressing — the instruction points to a pointer, the pointer points to the operand. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (b) Index addressing — EA = address field + index register; no pointer is read from memory.
   - (c) Relative addressing — EA = PC + offset.
   - (d) Offset addressing — a base plus a displacement; again no pointer.

   **Remember for the exam**
   - Memory indirect: EA = M[address field] → 2 memory references for the data.
   - Register indirect: EA = register contents → 1 memory reference.
   - Mano's basic computer uses an I bit: I = 0 direct, I = 1 indirect.
   - Indirect mode is used for pointers and for passing parameters by reference.

   </blockquote>
   </details>

23. **______ addressing mode is most suitable to change the normal sequence of execution of instructions.** *[nipu bhai mcq 273]*  
   (a) Relative  
   (b) Indirect  
   (c) Index with Offset  
   (d) Immediate

   answer: a — Relative  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Relative.** Branch and jump instructions change the normal flow of a program, and they most often use relative (PC-relative) addressing, where the new address is PC + offset.

   Normally the CPU runs instructions one after another: after each fetch, the *program counter* (PC) moves to the next instruction. To change this sequence — for a loop, an if-else, or a jump — the CPU must load a new value into the PC.

   In *relative addressing*, the instruction holds a small signed *offset*, and the CPU computes:

   Target address = PC + offset

   A positive offset jumps forward, a negative one jumps backward (for loops). Most branch targets are close to the branch itself, so a short offset is enough, which keeps instructions small. The code also keeps working if the program is moved in memory.

   Why the other options are wrong:
   - (b) Indirect — fetches the operand's address from memory; useful for pointers, not the natural choice for ordinary branches.
   - (c) Index with offset — used to reach array elements, not to change the flow of control.
   - (d) Immediate — supplies a constant data value; it does not pick a new instruction address.

   **Remember for the exam**
   - Branch instructions (BEQ, BNE, JZ, JNZ, short JMP) normally use PC-relative addressing.
   - Offset is relative to the PC value **after** fetch, i.e. the address of the next instruction.
   - 8086 short jump: 8-bit signed displacement, range −128 to +127 bytes.
   - Relative mode supports position-independent code and run-time relocation.

   </blockquote>
   </details>

24. **The 8085 instruction MVI B, 45H (load the value 45H into register B) uses which addressing mode?** *[nipu bhai mcq clouditorg exam]*  
   (a) Direct  
   (b) Register  
   (c) Register indirect  
   (d) Immediate

   answer: d — Immediate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Immediate.** In `MVI B, 45H` the data 45H is written inside the instruction itself, which is immediate addressing.

   *MVI* means "Move Immediate". It is a 2-byte 8085 instruction: byte 1 is the opcode (06H for MVI B), and byte 2 is the 8-bit data. When the CPU fetches the instruction, it also fetches the data, and it places that data straight into register B. No separate memory read is needed for the operand.

   Why the other options are wrong:
   - (a) Direct — would give a memory address, e.g. `LDA 2050H`.
   - (b) Register — both operands would be registers, e.g. `MOV B, C`.
   - (c) Register indirect — the address would come from a register pair, e.g. `MOV B, M` (address in HL).

   **Remember for the exam** — the five 8085 addressing modes

   | Mode | Example |
   |---|---|
   | Immediate | `MVI B, 45H`, `LXI H, 2050H`, `ADI 05H` |
   | Register | `MOV B, C`, `ADD B` |
   | Direct | `LDA 2050H`, `STA 3000H`, `IN 01H` |
   | Register indirect | `MOV A, M`, `LDAX B`, `STAX D` |
   | Implied / implicit | `CMA`, `RLC`, `RAR`, `STC` |

   - Immediate instructions end with **I** (MVI, ADI, SUI, ANI, ORI, XRI, CPI) or are LXI.

   </blockquote>
   </details>

25. **The instruction LDA 3050H (load the accumulator with the content of memory location 3050H) uses:** *[nipu bhai mcq clouditorg exam]*  
   (a) Immediate addressing  
   (b) Direct addressing  
   (c) Implicit addressing  
   (d) Register addressing

   answer: b — Direct addressing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Direct addressing.** The instruction `LDA 3050H` carries the full memory address 3050H of the data, so it is direct (absolute) addressing.

   In *direct addressing mode*, the address field of the instruction holds the *effective address* — the exact memory location of the operand. The CPU reads that address from the instruction and then makes one memory access to get the data.

   `LDA 3050H` is a 3-byte 8085 instruction: opcode 3AH, then the low byte 50H, then the high byte 30H (8085 stores addresses low byte first). The CPU reads memory location 3050H and copies its content into the accumulator.

   ![Direct addressing: the instruction holds the effective address, which points straight to the data in memory](images/microprocessor-and-computer-architecture-direct-addressing-mode.jpg)
   *Figure: Direct addressing mode — the instruction gives the data's address. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) Immediate — would carry the data itself, e.g. `MVI A, 30H`.
   - (c) Implicit — no operand is written at all, e.g. `CMA`.
   - (d) Register — the operand would be a register, e.g. `MOV A, B`.

   **Remember for the exam**
   - Direct = absolute: EA = address field; one memory access for the data.
   - 8085 direct instructions: LDA, STA, LHLD, SHLD, IN, OUT (IN/OUT use an 8-bit port address).
   - Direct mode is simple but gives fixed addresses, so it is not relocatable.
   - Compare: `LDA 3050H` (direct) vs `LDAX B` (register indirect, address in BC).

   </blockquote>
   </details>

26. **In the 8085 instruction MOV B, M, the memory address of the operand is taken from the HL register pair. This is:** *[nipu bhai mcq clouditorg exam]*  
   (a) Direct addressing  
   (b) Immediate addressing  
   (c) Register indirect addressing  
   (d) Implicit addressing

   answer: c — Register indirect addressing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Register indirect addressing.** In `MOV B, M` the letter M stands for the memory location whose address is in the HL pair, so a register pair supplies the address.

   In the 8085, **M** is not a real register. It means "the memory byte at the address held in H and L". `MOV B, M` copies that byte into register B. If HL = 2050H and memory 2050H holds 7AH, then B becomes 7AH.

   This is *register indirect addressing*: the instruction names a register (pair), the register holds the *effective address*, and the operand is in memory at that address. The instruction itself is only 1 byte, because no address is written in it.

   Why the other options are wrong:
   - (a) Direct — the 16-bit address would be written in the instruction, e.g. `LDA 2050H`.
   - (b) Immediate — the data itself would be in the instruction, e.g. `MVI B, 7AH`.
   - (d) Implicit — no operand would be named at all, e.g. `CMA`.

   **Remember for the exam**
   - 8085 register indirect instructions: `MOV r, M`, `MOV M, r`, `MVI M, data`, `ADD M`, `INR M`, `LDAX B`, `LDAX D`, `STAX B`, `STAX D`.
   - M always uses HL as the pointer; LDAX/STAX use BC or DE.
   - Load the pointer first with `LXI H, 2050H` (immediate), then use M.
   - 8086 equivalent: `MOV AX, [BX]`.

   </blockquote>
   </details>

27. **Instructions such as RLC and RRC, which work only on the accumulator and need no operand address, use:** *[nipu bhai mcq clouditorg exam]*  
   (a) Implicit addressing  
   (b) Direct addressing  
   (c) Immediate addressing  
   (d) Register indirect addressing

   answer: a — Implicit addressing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Implicit addressing.** RLC and RRC always work on the accumulator, so the operand is understood from the opcode and never written — that is implicit (implied) addressing.

   In *implicit* or *implied addressing mode*, the instruction has no operand field. The opcode itself tells the CPU where the data is. RLC means "rotate the accumulator left", and RRC means "rotate the accumulator right". There is nothing else to name, so these are 1-byte instructions.

   - `RLC` — rotate A left; bit 7 goes into bit 0 and into the carry flag.
   - `RRC` — rotate A right; bit 0 goes into bit 7 and into the carry flag.

   Why the other options are wrong:
   - (b) Direct — would need a memory address in the instruction, e.g. `LDA 2050H`.
   - (c) Immediate — would need data in the instruction, e.g. `ADI 05H`.
   - (d) Register indirect — would need a register pair holding an address, e.g. `MOV A, M`.

   **Remember for the exam**
   - 8085 implied instructions: `CMA` (complement A), `RLC`, `RRC`, `RAL`, `RAR`, `STC` (set carry), `CMC`, `DAA`, `EI`, `DI`, `NOP`, `HLT`.
   - RLC/RRC rotate without going through carry; RAL/RAR rotate **through** the carry.
   - Stack (zero-address) machines also use implied operands: `ADD` takes the top two stack items.
   - Implied instructions are usually 1 byte long.

   </blockquote>
   </details>

28. **Which addressing mode uses a register to store the address of operand?** *[nipu bhai mcq clouditorg exam]*  
   (a) Immediate Addressing  
   (b) Register Addressing  
   (c) Register Indirect Addressing  
   (d) Direct Addressing

   answer: c — Register Indirect Addressing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Register Indirect Addressing.** In register indirect mode, a register holds the memory address of the operand, and the CPU reads the operand from that address.

   The key word is *indirect*: the register does not hold the data; it holds the *effective address* (EA) of the data.

   EA = contents of the register

   Examples: 8086 `MOV AX, [BX]` (BX holds the address), 8085 `MOV A, M` (HL holds the address). Only one memory access is needed for the data, because the address is already inside the CPU.

   Why the other options are wrong:
   - (a) Immediate — the instruction holds the data itself; no address at all.
   - (b) Register — the register holds the **data**, not an address, e.g. `MOV AX, BX`.
   - (d) Direct — the **instruction** holds the address, not a register.

   **Remember for the exam**

   | Mode | Register/field holds | Example |
   |---|---|---|
   | Register | the data | `MOV AX, BX` |
   | Register indirect | address of the data | `MOV AX, [BX]` |
   | Direct | (instruction holds) address of the data | `MOV AX, [2000H]` |
   | Memory indirect | address of the address | `MOV A, @X` |

   - Register indirect is faster than memory indirect (1 memory access vs 2).
   - It is the hardware form of a C pointer `*p`.

   </blockquote>
   </details>

29. **Which of the following is not a form of memory ?** *[nipu bhai mcq 750]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Both (a) and (b)

   answer: c — Instruction opcode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Instruction opcode.** An opcode is just the bit pattern that names an operation (ADD, LOAD ...); it is information, not a place that stores bits. The instruction cache and the instruction register are both storage, so they are forms of memory.

   - **Instruction cache** — a small, fast memory (usually SRAM) inside or near the CPU. It keeps recently used instructions so the CPU does not have to fetch them from slow main memory every time.
   - **Instruction register (IR)** — a CPU register that holds the instruction currently being decoded and executed. A register is the fastest, smallest kind of memory.
   - **Instruction opcode** — the *operation code* field of an instruction. It is the content stored in memory, not a memory itself.

   This is based on GATE CS 2002 (Q13), where the fourth option was the translation lookaside buffer (TLB) — a small cache, so also memory.

   Why the other options are wrong:
   - (a) Instruction cache — it is memory.
   - (b) Instruction register — it is a register, which is memory.
   - (d) Both (a) and (b) — both of them *are* memory, so this cannot be the "not memory" answer.

   **Remember for the exam**
   - Memory hierarchy (fastest/smallest → slowest/largest): registers → cache (L1, L2, L3) → main memory (RAM) → secondary storage (SSD/HDD).
   - IR holds the current instruction; PC (instruction pointer) holds the address of the next one.
   - MAR holds an address for memory; MBR/MDR holds data going to or from memory.
   - Separate instruction and data caches (L1-I and L1-D) are a modified Harvard design.

   </blockquote>
   </details>

## Interrupts & I/O (23)

1. **In case of vectored interrupt, interrupt vector means** *[nipu bhai mcq 252]*  
   (a) The branch information from the source which interrupts the system  
   (b) An address that points to a location in memory where the beginning address of the I/O service routine is stored  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** In a vectored interrupt, the interrupting device supplies branch information called the *interrupt vector*; in some computers this vector is itself an address that points to where the start address of the service routine is kept.

   An *interrupt* is a signal that asks the CPU to stop its current work and run a special routine, the *interrupt service routine* (ISR). The CPU must find out where that ISR starts. There are two ways:
   - **Non-vectored interrupt**: the ISR address is fixed in advance (or found by polling every device).
   - **Vectored interrupt**: the device that interrupts tells the CPU where to go. This branch information is the *interrupt vector*.

   Mano's *Computer System Architecture* explains that the vector can take two forms:
   - In some computers, the vector **is** the first address of the I/O service routine.
   - In other computers, the vector is an address that **points to a memory location** where the start address of the service routine is stored (an entry in an *interrupt vector table*).

   Statement (a) describes the general idea, and statement (b) describes the second form, so both are correct.

   Why the other options are wrong:
   - (a) alone and (b) alone — each gives only part of the textbook definition.
   - (d) None of these — both statements are true.

   **Remember for the exam**
   - 8086: 256 interrupt types; the vector table sits at 00000H–003FFH, 4 bytes per entry (IP and CS), so the entry address = type × 4.
   - 8085 vectored interrupts: TRAP (0024H), RST 7.5 (003CH), RST 6.5 (0034H), RST 5.5 (002CH); INTR is non-vectored.
   - Vectored interrupts are faster than polling because the CPU need not search for the source.
   - *Daisy chaining* is a hardware way to give priority among devices that share one interrupt line.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1, 2, 3 and 4.** The operation code of an IBM 370 I/O instruction can specify Test I/O, Test Channel, Store Channel Identification and Halt Device, along with several other I/O commands.

   The IBM 370 is a mainframe that uses *I/O channels*. A channel is a special processor that handles data transfer between memory and devices, so the main CPU does not have to. The CPU talks to a channel with short I/O instructions. In Mano's *Computer System Architecture*, the I/O instruction format has three fields:

   | Field | Meaning |
   |---|---|
   | Operation code | Which I/O command to perform |
   | Channel address | Which channel to use |
   | Device address | Which device on that channel |

   The operation code can specify these eight commands: **Start I/O**, **Start I/O fast release**, **Test I/O**, **Clear I/O**, **Halt I/O**, **Halt device**, **Test channel** and **Store channel identification**. All four items in the question are on this list.

   Why the other options are wrong:
   - (a) Only 1 and 4 — leaves out Test channel and Store channel identification.
   - (b) Only 2 and 3 — leaves out Test I/O and Halt device.
   - (d) Only 1, 3 and 4 — leaves out Test channel.

   **Remember for the exam**
   - IBM 370 channel types: *multiplexer* (many slow devices), *selector* (one fast device at a time), *block-multiplexer* (several fast devices, block by block).
   - The channel runs its own program made of *channel command words* (CCWs); the CPU only starts it.
   - The status of an I/O operation is stored in the *channel status word* (CSW).
   - An I/O channel (or I/O processor, IOP) is a step beyond DMA: it executes its own I/O instructions.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1024.** An interrupt is serviced only after the current instruction finishes, so the address pushed is the address of the *next* instruction after INC R3, which is 1024.

   This is GATE CS 2006. The table printed in this entry is garbled; the real program, loaded at 1000 with 4-byte words, is laid out like this:

   | Address (bytes) | Instruction | Size |
   |---|---|---|
   | 1000–1007 | MOV R1, (3000) | 2 words |
   | 1008–1011 | MOV R2, (R3) | 1 word |
   | 1012–1015 | ADD R2, R1 | 1 word |
   | 1016–1019 | MOV (R3), R2 | 1 word |
   | 1020–1023 | INC R3 | 1 word |
   | 1024–1027 | DEC R1 | 1 word |
   | 1028–1035 | BNZ LOOP | 2 words |
   | 1036–1039 | HALT | 1 word |

   Step 1: Memory is byte addressable and a word is 32 bits = 4 bytes, so a 1-word instruction takes 4 addresses.

   Step 2: INC R3 sits at 1020–1023.

   Step 3: The CPU checks for interrupts only at the end of an instruction. When INC R3 finishes, the PC already holds 1024 (the address of DEC R1). The CPU pushes this PC value onto the stack so it can come back to it after the interrupt service routine.

   So the return address is **1024**.

   Why the other options are wrong:
   - (a) 1006 — lies inside the first instruction; it is not the start of any instruction.
   - (b) 1020 — is the address of INC R3 itself; that would re-run an instruction that already finished.
   - (d) 1040 — is the address after HALT.

   **Remember for the exam**
   - Return address = address of the instruction after the one that was running.
   - Interrupts are recognised at the end of the instruction cycle (fetch → decode → execute → check interrupt).
   - On an interrupt, the CPU saves the PC (and usually the status flags) on the stack, then loads the ISR address.
   - `IRET`/`RETI` pops these back to resume the program.

   </blockquote>
   </details>

4. **A device employing INTA line for device interrupt puts the CALL instruction on the data bus while** *[nipu bhai mcq 255]*  
   (a) INTA is active  
   (b) HOLD is active  
   (c) READY is active  
   (d) None of these

   answer: a — INTA is active  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) INTA is active.** After the CPU accepts an INTR request, it sends the interrupt acknowledge signal INTA; while INTA is active (low), the device places a CALL or RST instruction on the data bus.

   The question is about the 8085's *INTR* line (the entry says "INTA line", which is a typo — INTR is the request input, INTA is the acknowledge output). The handshake works like this:

   - Step 1: A device pulls **INTR** (interrupt request) high.
   - Step 2: The 8085 finishes the current instruction and, if interrupts are enabled, disables further interrupts.
   - Step 3: The 8085 makes **INTA** (interrupt acknowledge) low. This tells the device: "send me an instruction now".
   - Step 4: While INTA is active, the device (often through a tri-state buffer or an 8259 PIC) puts an opcode on the data bus — a 1-byte **RST n** or a 3-byte **CALL** address. For CALL, INTA is issued three times to read all three bytes.
   - Step 5: The CPU executes that instruction, which saves the PC on the stack and jumps to the service routine.

   Why the other options are wrong:
   - (b) HOLD is active — HOLD is the DMA request; when it is granted (HLDA), the CPU floats its buses so a DMA controller can use them. It has nothing to do with interrupt instructions.
   - (c) READY is active — READY is used to add wait states for slow memory or I/O.
   - (d) None of these — option (a) is correct.

   **Remember for the exam**
   - 8085 interrupts by priority: TRAP > RST 7.5 > RST 6.5 > RST 5.5 > INTR.
   - TRAP is non-maskable; INTR is the only non-vectored one and the only one that uses INTA.
   - RST n jumps to address n × 8 (RST 7 → 0038H).
   - Related pins: HOLD/HLDA (DMA), READY (wait states), RESET IN/RESET OUT.

   </blockquote>
   </details>

5. **An interrupt that can be temporarily ignored by the counter is known as** *[nipu bhai mcq 255]*  
   (a) Vectored interrupt  
   (b) Non-maskable interrupt  
   (c) Maskable interrupt  
   (d) Low priority interrupt

   answer: c — Maskable interrupt  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Maskable interrupt.** A maskable interrupt can be disabled, or "masked", by software, so the processor may ignore it for a while.

   (The word "counter" in the question is a misprint for "computer" or "processor".)

   An *interrupt* is a signal that asks the CPU to pause its current work and run an *interrupt service routine* (ISR). Interrupts come in two kinds:

   - **Maskable interrupt**: the program can turn it off with an instruction (for example `DI` in the 8085, `CLI` in the 8086) or with a mask bit (`SIM` in the 8085). While it is masked, the CPU ignores the request. It is used for ordinary devices such as keyboards and timers.
   - **Non-maskable interrupt (NMI)**: it can never be turned off. It is kept for urgent events such as power failure or memory parity errors.

   Why the other options are wrong:
   - (a) Vectored interrupt — describes how the ISR address is found, not whether the interrupt can be ignored.
   - (b) Non-maskable interrupt — the exact opposite: it cannot be ignored.
   - (d) Low priority interrupt — priority decides which interrupt is served first; a low-priority interrupt may still be non-maskable or maskable.

   **Remember for the exam**
   - 8085: TRAP is the only non-maskable interrupt; RST 7.5, 6.5, 5.5 and INTR are maskable.
   - 8086: NMI pin is non-maskable; INTR pin is maskable (controlled by the IF flag, `STI`/`CLI`).
   - 8085 instructions: `EI` / `DI` enable or disable all maskable interrupts; `SIM` masks individual RST 7.5/6.5/5.5; `RIM` reads the mask and pending status.
   - TRAP is both edge- and level-triggered.

   </blockquote>
   </details>

6. **A hardware interrupt is** *[nipu bhai mcq 256]*  
   (a) Also called an internal interrupt  
   (b) Also called an external interrupt  
   (c) An I/O interrupt  
   (d) A clock interrupt

   answer: b — Also called an external interrupt  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Also called an external interrupt.** A hardware interrupt comes from a device outside the CPU through an interrupt pin, so textbooks also call it an external interrupt.

   Mano's *Computer System Architecture* sorts interrupts into three groups:

   - **External interrupts** — come from hardware outside the CPU: I/O devices, a timing device, a power-failure circuit, and so on. These are the *hardware interrupts*.
   - **Internal interrupts (traps)** — caused inside the CPU by the program itself: divide by zero, overflow, invalid opcode, stack overflow, protection violation.
   - **Software interrupts** — caused on purpose by a special instruction, such as `INT 21H` in the 8086 or a supervisor call.

   So "hardware interrupt" and "external interrupt" are two names for the same group.

   Why the other options are wrong:
   - (a) Also called an internal interrupt — internal interrupts (traps) come from the running program, not from hardware outside the CPU.
   - (c) An I/O interrupt — an I/O interrupt is only *one kind* of hardware interrupt, not another name for the whole group.
   - (d) A clock interrupt — a timer interrupt is also just one example of a hardware interrupt.

   **Remember for the exam**

   | Type | Cause | Example |
   |---|---|---|
   | External (hardware) | Device outside the CPU | Keyboard, disk, timer, power failure |
   | Internal (trap/exception) | Error during execution | Divide by zero, overflow, page fault |
   | Software | Special instruction | `INT n`, system call |

   - Internal and software interrupts are *synchronous* (happen at the same point every run); external ones are *asynchronous*.

   </blockquote>
   </details>

7. **What is signified by the term Direct Memory Access (DMA) ?** *[nipu bhai mcq 245]*  
   (a) A less efficient I/O mechanism than interrupts for single byte transfer operations.  
   (b) A class of multiprocessor computers.  
   (c) A mechanism used by the I/O system to bypass the memory management functions of an operating system.  
   (d) A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.

   answer: d — A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.** With DMA, a separate controller moves each byte straight between the device and memory, so the CPU does not have to copy the byte itself.

   **Direct Memory Access (DMA)** is an I/O technique. *I/O* means input/output, i.e. moving data between the computer and devices such as a disk. In **programmed I/O**, the CPU runs a loop: it checks the device, reads one byte, then writes that byte into memory. Every byte costs the CPU several instructions. In DMA, the CPU only sets up a **DMA controller** (start address, byte count, direction). The controller then takes the bus and moves each byte in about one bus cycle. The CPU is free for other work and is told by an interrupt when the whole block is done. So DMA is more efficient than programmed I/O, and the gain is biggest for large blocks.

   **Why the other options are wrong**
   - (a) DMA is not described as less efficient than interrupt I/O; it is the fastest of the three techniques.
   - (b) A class of multiprocessor computers is a different idea (for example SMP or MIMD); DMA is an I/O method.
   - (c) DMA bypasses the CPU, not the operating system's memory management. The OS still sets up and controls DMA transfers.

   **Remember for the exam**

   | Technique | Who moves each byte? | CPU busy? | Best for |
   |---|---|---|---|
   | Programmed I/O | CPU (polling loop) | Yes, the whole time | Very simple devices |
   | Interrupt-driven I/O | CPU, but only when the device interrupts | Only per transfer | Slow devices (keyboard) |
   | DMA | DMA controller | Only at start and end | Fast block devices (disk, network card) |

   - DMA modes: **burst** (whole block at once), **cycle stealing** (one word at a time), **transparent** (only when CPU is not using the bus).
   - Common DMA chips: Intel **8237** and **8257**.

   </blockquote>
   </details>

8. **Which one is required while establishing the communication link between CPU and peripherals?** *[nipu bhai mcq 245]*  
   (a) Synchronization mechanism  
   (b) Conversion of signal values  
   (c) Operating modes  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** A peripheral differs from the CPU in signal type, speed and working mode, so the link between them must handle all three.

   A **peripheral** is any device outside the CPU and memory, such as a keyboard, printer or disk. The CPU cannot talk to it directly. A special circuit called an **I/O interface** (or I/O module) sits between them. It exists to solve these differences:

   - **Conversion of signal values:** many peripherals are electromechanical or electromagnetic, and their signals are not the same as the CPU's digital signals. The interface converts them.
   - **Synchronization mechanism:** peripherals are much slower than the CPU. The interface uses buffers and handshake signals so that data is not lost and the two sides stay in step.
   - **Operating modes:** each peripheral works in its own way (character mode, block mode, and so on). The interface makes sure one device's mode does not disturb the others.

   **Why the other options are wrong**
   - (a), (b), (c) Each one is only a part of the job. The link needs all three, so choosing one alone is incomplete.

   **Remember for the exam**
   - Data format can also differ (word length, serial vs parallel), which the interface also handles.
   - Common interface chips: **8255** (programmable peripheral interface, parallel), **8251** (USART, serial), **8259** (interrupt controller), **8237/8257** (DMA controller).
   - Three ways to transfer data through the interface: programmed I/O, interrupt-driven I/O and DMA.

   </blockquote>
   </details>

9. **Which one is not a type of I/O channel?** *[nipu bhai mcq 246]*  
   (a) Multiplexer  
   (b) Selector  
   (c) Block-multiplexer  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** Multiplexer, selector and block-multiplexer are all real types of I/O channel, so none of the listed items is "not a type".

   An **I/O channel** is an extension of DMA. It is a small special-purpose processor that runs its own I/O program (called a *channel program*) stored in memory. The CPU just tells the channel to start, and the channel controls the whole I/O operation by itself. Channels were made popular by IBM mainframes such as the System/360 and 370.

   **The channel types**
   - **Selector channel:** connects several high-speed devices, but serves only **one** device at a time. It transfers a whole block for that device before switching.
   - **Multiplexer channel:** serves **many** devices at the same time by interleaving their data.
     - **Byte multiplexer:** interleaves single bytes; used for slow devices such as card readers and terminals.
     - **Block multiplexer:** interleaves whole blocks; used for fast devices such as disks. It combines ideas of both the selector and the multiplexer channel.

   **Why the other options are wrong**
   - (a) Multiplexer, (b) Selector and (c) Block-multiplexer are each a genuine channel type, so none of them can be the answer.

   **Remember for the exam**

   | Channel | Devices served at once | Device speed |
   |---|---|---|
   | Selector | One | High |
   | Byte multiplexer | Many (byte by byte) | Low |
   | Block multiplexer | Many (block by block) | High |

   - I/O channel = "DMA + its own processor". It is the most advanced level of the I/O evolution: programmed I/O, then interrupt I/O, then DMA, then I/O channel, then I/O processor.

   </blockquote>
   </details>

10. **The interrupt request that is independent of IF flag is** *[nipu bhai mcq 274]*  
   (a) NMI  
   (b) TRAP  
   (c) Divide by zero  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** In the 8086, the IF (Interrupt Flag) only masks the INTR pin. NMI, TRAP (single-step) and divide-by-zero are not affected by IF.

   The **IF flag** is one bit in the 8086 flag register. When IF = 1, the CPU accepts requests on the **INTR** pin; when IF = 0, it ignores them. The instructions **STI** (set IF) and **CLI** (clear IF) control it. IF has no effect on any other interrupt source:

   - **NMI** (Non-Maskable Interrupt, type 2) comes on a separate pin and can never be disabled. It is used for serious events such as power failure.
   - **TRAP / single-step** (type 1) happens after every instruction when the **TF** (trap flag) is 1. It is controlled by TF, not by IF.
   - **Divide by zero** (type 0) is generated inside the CPU when a DIV or IDIV result is invalid. It always happens.
   - Software interrupts (**INT n**) are also serviced whatever IF is.

   **Why the other options are wrong**
   - (a), (b), (c) Each one is independent of IF, but picking only one would leave out the other two. All three are correct together.

   **Remember for the exam**

   | Type | Name | Cause |
   |---|---|---|
   | 0 | Divide error | Divide by zero / quotient too large |
   | 1 | Single step | TF = 1 |
   | 2 | NMI | NMI pin (non-maskable) |
   | 3 | Breakpoint | `INT 3` (1-byte instruction) |
   | 4 | Overflow | `INTO` when OF = 1 |

   - 8086 has 256 interrupt types; the vector table is in the first 1 KB of memory (00000H to 003FFH), 4 bytes per type.
   - Only **INTR** is maskable by IF.

   </blockquote>
   </details>

11. **Which type of interrupts are triggered by external devices?** *[nipu bhai mcq 277]*  
   (a) Hardware interrupts  
   (b) Software interrupts  
   (c) Maskable interrupts  
   (d) Non-maskable interrupts

   answer: a — Hardware interrupts  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Hardware interrupts.** An interrupt that an external device raises by sending a signal on the CPU's interrupt pin is called a hardware interrupt.

   An **interrupt** is a signal that makes the CPU pause its current program and run a special routine called an **Interrupt Service Routine (ISR)**. If a keyboard, timer, disk or network card needs attention, it sends an electrical signal on a pin of the CPU (such as INTR or NMI). Because the cause is a physical device, this is a **hardware interrupt**. It is *asynchronous*: it can come at any moment, not at a fixed point in the program.

   **Why the other options are wrong**
   - (b) **Software interrupts** are caused by an instruction inside the program, such as `INT 21H` in 8086 or `RST n` in 8085.
   - (c) **Maskable** describes whether an interrupt can be disabled. It is a sub-type of hardware interrupt, not the name for "interrupts from external devices".
   - (d) **Non-maskable** is also just a sub-type (it cannot be disabled), so it does not cover all device interrupts.

   **Remember for the exam**
   - Hardware interrupts split into **maskable** (8086 INTR; 8085 RST 7.5, 6.5, 5.5, INTR) and **non-maskable** (8086 NMI; 8085 TRAP).
   - Software interrupt = synchronous, caused by an instruction; hardware interrupt = asynchronous, caused by a device.
   - Exceptions (also called traps) such as divide by zero are raised by the CPU itself.

   </blockquote>
   </details>

12. **Which of the following is a non-maskable interrupt in 8085?** *[nipu bhai mcq 277]*  
   (a) RST 5.5  
   (b) RST 7.5  
   (c) RST 6.5  
   (d) TRAP

   answer: d — TRAP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) TRAP.** TRAP is the only non-maskable hardware interrupt of the 8085, and it also has the highest priority.

   The 8085 has five hardware interrupt pins: TRAP, RST 7.5, RST 6.5, RST 5.5 and INTR. A **maskable** interrupt is one that the program can switch off (with the `DI` instruction or the `SIM` mask). A **non-maskable** interrupt cannot be switched off at all. TRAP is non-maskable because it is meant for emergencies such as power failure, which must never be ignored. When TRAP comes, the 8085 jumps to the fixed address **0024H**.

   ![8085 interrupt priority from highest to lowest: TRAP, RST 7.5, RST 6.5, RST 5.5, INTR](images/microprocessor-and-computer-architecture-8085-interrupt-priority.png)
   *Figure: Priority of 8085 interrupts. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) RST 5.5, (b) RST 7.5 and (c) RST 6.5 are all **maskable**; they can be disabled by `DI` or masked by `SIM`.

   **Remember for the exam**

   | Interrupt | Maskable? | Vectored address | Trigger |
   |---|---|---|---|
   | TRAP | No | 0024H | Edge and level |
   | RST 7.5 | Yes | 003CH | Rising edge |
   | RST 6.5 | Yes | 0034H | Level |
   | RST 5.5 | Yes | 002CH | Level |
   | INTR | Yes | Non-vectored | Level |

   - Vector address of RST n = n × 8 (in hex), e.g. RST 7.5 → 7.5 × 8 = 60 = 3CH.
   - `SIM` sets the masks; `RIM` reads them. `EI`/`DI` enable or disable all maskable interrupts.

   </blockquote>
   </details>

13. **Which interrupt type is used by the INT instruction in 8086?** *[nipu bhai mcq 277]*  
   (a) Software interrupt  
   (b) Hardware interrupt  
   (c) Non-maskable interrupt  
   (d) TRAP

   answer: a — Software interrupt  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Software interrupt.** `INT n` is an instruction written inside the program, so the interrupt it causes is a software interrupt.

   In the 8086, `INT n` (n = 00H to FFH) is a two-byte instruction. When the CPU executes it, it pushes the flags, CS and IP on the stack, clears IF and TF, and then jumps to the ISR whose address is stored in the **interrupt vector table** at location `n × 4`. Because the program itself asks for the interrupt at a known point, it is a **software interrupt** (and it is *synchronous*). Programs use it to call operating-system or BIOS services, for example `INT 21H` for DOS functions.

   **Why the other options are wrong**
   - (b) A **hardware interrupt** comes from a device on the INTR or NMI pin, not from an instruction.
   - (c) A **non-maskable interrupt** is the NMI pin (type 2), a hardware signal.
   - (d) **TRAP** in 8086 means the single-step interrupt (type 1) caused by TF = 1; it is not what `INT` does.

   **Remember for the exam**
   - `INT 3` is a special one-byte breakpoint instruction used by debuggers.
   - `INTO` causes interrupt type 4 only if the overflow flag OF = 1.
   - `IRET` returns from an ISR and restores IP, CS and the flags.
   - Vector table: 256 entries × 4 bytes = 1 KB, at 00000H–003FFH.
   - In 8085 the software interrupts are `RST 0` to `RST 7`.

   </blockquote>
   </details>

14. **During DMA transfer, the DMA controller takes over the buses to manage the transfer** *[nipu bhai mcq 267]*  
   (a) Directly from CPU to memory  
   (b) Directly from memory to CPU  
   (c) Directly between the memory and registers  
   (d) Directly between the I/O device and memory

   answer: d — Directly between the I/O device and memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Directly between the I/O device and memory.** The whole point of DMA is that data goes from the device to memory (or back) without passing through the CPU.

   Here is how a DMA transfer works. The CPU first loads the **DMA controller** with the memory address, the number of bytes (word count) and the direction (read or write). When the device is ready, the controller sends a **Bus Request (BR)** signal to the CPU (called HOLD in 8085/8086). The CPU finishes its current bus cycle, lets go of the address, data and control buses, and replies with **Bus Grant (BG)** (called HLDA). Now the controller drives the buses itself and moves the data **directly between the I/O device and main memory**. When the count reaches zero, it gives the buses back and usually interrupts the CPU to say "done".

   ![Block diagram: CPU with BR and BG lines, DMA controller connected to address, data and control buses, memory, and an I/O device](images/microprocessor-and-computer-architecture-dma-controller-cpu-memory-io.webp)
   *Figure: DMA controller taking the system buses to transfer data between an I/O device and memory. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) and (b) DMA does not move data between the CPU and memory; the CPU is actually kept off the bus.
   - (c) Registers are inside the CPU, which DMA bypasses.

   **Remember for the exam**
   - DMA controller registers: **address register**, **word count register**, **control register**.
   - 8085/8086 signals: **HOLD** (request) and **HLDA** (hold acknowledge).
   - **Cycle stealing**: the controller "steals" one bus cycle at a time from the CPU.
   - **Burst mode**: whole block in one go; fastest, but the CPU waits longer.

   </blockquote>
   </details>

15. **Which of the following is an input-output technique?** *[nipu bhai mcq 270]*  
   (a) Programmed I/O  
   (b) Interrupt I/O  
   (c) DMA  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** Programmed I/O, interrupt-driven I/O and DMA are the three standard techniques for moving data between the CPU/memory and I/O devices.

   An **I/O technique** is the method a computer uses to transfer data to or from a device. The three classic ones differ in how much work the CPU has to do:

   - **Programmed I/O:** the CPU keeps checking (*polling*) the device's status in a loop and moves every byte itself. Simple, but the CPU wastes time waiting.
   - **Interrupt-driven I/O:** the CPU starts the operation and goes back to other work. The device sends an **interrupt** when it is ready, and the CPU then moves the data. No busy waiting, but the CPU still copies each byte.
   - **DMA (Direct Memory Access):** a DMA controller moves a whole block between device and memory. The CPU only sets it up and is interrupted once at the end.

   **Why the other options are wrong**
   - (a), (b), (c) Each is a correct I/O technique on its own, so choosing only one would be incomplete.

   **Remember for the exam**

   | Technique | CPU involvement | Speed |
   |---|---|---|
   | Programmed I/O | Highest (busy waiting) | Slowest |
   | Interrupt I/O | Medium (one interrupt per transfer) | Medium |
   | DMA | Lowest (set up + one interrupt) | Fastest |

   - Beyond DMA come the **I/O channel** and **I/O processor**, which run their own I/O programs.
   - Polling is another name for the status checking used in programmed I/O.

   </blockquote>
   </details>

16. **DMA stands for:** *[nipu bhai mcq 270]*  
   (a) Direct Memory Allocation  
   (b) Direct Memory Access  
   (c) Data Memory Access  
   (d) Dynamic Memory Allocation

   answer: b — Direct Memory Access  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Direct Memory Access.** DMA lets a device read or write main memory directly, without the CPU copying every byte.

   In DMA, a **DMA controller** takes control of the system bus and moves a block of data between an I/O device (such as a disk or network card) and memory. The CPU only gives the starting address and byte count, then continues with other work. When the block is done, the controller interrupts the CPU.

   **Why the other options are wrong**
   - (a) *Direct Memory Allocation* is not a real term; memory **allocation** is about reserving memory (like `malloc`), not transferring data.
   - (c) *Data Memory Access* is a made-up expansion.
   - (d) *Dynamic Memory Allocation* is a programming idea (allocating memory at run time with `malloc`/`new`), unrelated to DMA.

   **Remember for the exam**
   - DMA chips: Intel **8237** and **8257**.
   - Signals in 8085/8086: **HOLD** and **HLDA**.
   - Modes: burst, cycle stealing, transparent.
   - **RDMA** = Remote Direct Memory Access (memory access between two computers over a network).

   </blockquote>
   </details>

17. **Which of the following requires a device driver** *[nipu bhai mcq 271]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) Disk

   answer: d — Disk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Disk.** A disk is an I/O device, and every I/O device needs a device driver so the operating system can control it.

   A **device driver** is a piece of software that knows how to talk to one particular hardware device. The operating system gives a general command such as "read block 50", and the driver turns it into the exact commands that the disk controller understands. A disk is attached to the system through an I/O controller, so the OS must use a driver to start transfers, handle its interrupts and report errors.

   **Why the other options are wrong**
   - (a) **Registers** are inside the CPU; instructions use them directly.
   - (b) **Cache** is managed automatically by hardware; programs and the OS do not need a driver for it.
   - (c) **Main memory** is accessed directly by the CPU with ordinary load/store (MOV) instructions over the memory bus.

   **Remember for the exam**
   - Memory hierarchy (fastest to slowest): registers → cache → main memory → disk.
   - Only the I/O level (disk, printer, keyboard, network card) needs device drivers.
   - The driver usually runs in kernel mode and is often loaded as a module (Windows `.sys`, Linux kernel module).
   - This question appeared in GATE CS 1996.

   </blockquote>
   </details>

18. **Which of the following is hardware generated signal?** *[nipu bhai mcq 552]*  
   (a) Interrupt  
   (b) Trap  
   (c) Both a) and b)  
   (d) Neither a) nor b)

   answer: a — Interrupt  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Interrupt.** An interrupt is generated by hardware, while a trap is generated by software.

   An **interrupt** is a signal from a hardware device, such as a keyboard, timer or disk, telling the CPU that it needs attention. It arrives on a pin of the CPU and can come at any moment, so it is *asynchronous*.

   A **trap** (also called a software interrupt or exception) is caused by the running program itself. It happens either on purpose, for example a system call, or because of an error, for example divide by zero or an illegal memory access. Because it is tied to a particular instruction, it is *synchronous*.

   **Why the other options are wrong**
   - (b) A trap is software generated, so it is not a hardware signal.
   - (c) "Both" is wrong because the trap is not hardware generated.
   - (d) "Neither" is wrong because an interrupt clearly is hardware generated.

   **Remember for the exam**

   | Feature | Interrupt | Trap |
   |---|---|---|
   | Source | Hardware device | Running program (software) |
   | Timing | Asynchronous | Synchronous |
   | Example | Keyboard key press, timer tick | System call, divide by zero |
   | Other name | Hardware interrupt | Software interrupt / exception |

   - Both make the CPU switch to kernel mode and run a handler routine.
   - In 8085, "TRAP" is also the name of a non-maskable hardware pin; do not mix that up with the OS meaning.

   </blockquote>
   </details>

19. **When an interrupt occurs, an operating system** *[nipu bhai mcq 553]*  
   (a) Ignores the interrupt  
   (b) Always changes the stage of the interrupted process after processing the interrupt  
   (c) Always resumes execution of the interrupted process after processing the interrupt  
   (d) May change the state of the interrupted process to "blocked" and schedule another process

   answer: d — May change the state of the interrupted process to "blocked" and schedule another process  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) May change the state of the interrupted process to "blocked" and schedule another process.** After an interrupt, the OS does not always do the same thing; what happens to the interrupted process depends on the interrupt.

   When an interrupt arrives, the CPU saves the state of the running process (program counter, registers) and runs the **Interrupt Service Routine (ISR)**. After the ISR, the OS scheduler decides what to run next:

   - If the interrupt was minor, the same process simply continues.
   - If a timer interrupt says the time slice is over, the process goes from **Running** to **Ready**.
   - If the interrupt is a system call that must wait for I/O, the process goes to **Blocked** (Waiting), and another process is scheduled.

   The key word is **"may"**: the OS *can* block the process and switch, but it does not always do so.

   ![Five-state process model: New, Ready, Running, Blocked and Exit with transitions admit, dispatch, time-out, event wait, event occurs and release](images/microprocessor-and-computer-architecture-five-state-process-model.webp)
   *Figure: Five-state process model. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) The OS never simply ignores an interrupt; it must at least run the handler.
   - (b) "Always changes the state" is wrong; often the process just continues.
   - (c) "Always resumes" is wrong; a higher-priority process or an I/O wait can cause a switch.

   **Remember for the exam**
   - Running → Ready: preemption or time-out (timer interrupt).
   - Running → Blocked: waiting for I/O or an event.
   - Blocked → Ready: the awaited event (often an I/O-completion interrupt) has happened.
   - Saving one process's state and loading another's is called a **context switch**.

   </blockquote>
   </details>

20. **DMA stands for** *[nipu bhai mcq 573]*  
   (a) Direct mode action  
   (b) Direct memory access  
   (c) Digital mode action  
   (d) Digital memory acceptor

   answer: b — Direct memory access  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Direct memory access.** DMA is the I/O method where a controller moves data between a device and main memory without the CPU copying each word.

   The **DMA controller** asks the CPU for the bus (HOLD), gets permission (HLDA), and then transfers a whole block of data straight between the I/O device and memory. The CPU only sets the start address and count and is informed by an interrupt when the job is done. This makes DMA the fastest of the basic I/O techniques and ideal for disks, sound cards and network cards.

   **Why the other options are wrong**
   - (a) *Direct mode action*, (c) *Digital mode action* and (d) *Digital memory acceptor* are made-up expansions; none is a real computer term.

   **Remember for the exam**
   - I/O techniques from slowest to fastest: programmed I/O → interrupt I/O → DMA.
   - DMA chips: Intel 8237 / 8257.
   - DMA transfer modes: burst, cycle stealing, transparent.
   - Related acronyms: **DMI** = Direct Media Interface (Intel chipset link), **RDMA** = Remote DMA.

   </blockquote>
   </details>

21. **A signal is a virtual interrupt which is created by which of the following** *[nipu bhai mcq 573]*  
   (a) Hardware  
   (b) OS  
   (c) PCB  
   (d) TLB

   answer: b — OS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) OS.** A signal is a software notification that the operating system (kernel) delivers to a process, so it behaves like a "virtual" interrupt created by the OS.

   In Unix/Linux, a **signal** is a short message that tells a process that some event has happened. It works like an interrupt for the process: the process stops what it is doing, runs a **signal handler** (or a default action such as terminating), and then continues. The real hardware is not involved directly. The **kernel** creates and delivers the signal. Sometimes it does this because of a hardware event: for example, an illegal memory access raises a hardware exception, and the kernel turns it into the `SIGSEGV` signal for that process. Other times another process asks the kernel to send it, for example with the `kill` command.

   **Why the other options are wrong**
   - (a) **Hardware** creates real interrupts, not signals. The OS converts hardware events into signals.
   - (c) **PCB** (Process Control Block) is a data structure that stores a process's information; it does not create anything.
   - (d) **TLB** (Translation Lookaside Buffer) is a cache for page-table entries in address translation.

   **Remember for the exam**

   | Signal | Meaning |
   |---|---|
   | SIGINT | Interrupt from keyboard (Ctrl + C) |
   | SIGKILL | Kill at once; cannot be caught or ignored |
   | SIGTERM | Polite request to terminate (default of `kill`) |
   | SIGSEGV | Invalid memory access (segmentation fault) |
   | SIGFPE | Arithmetic error such as divide by zero |

   - `SIGKILL` and `SIGSTOP` cannot be caught, blocked or ignored.
   - The `signal()` / `sigaction()` calls install a handler.

   </blockquote>
   </details>

22. **An interrupt in a computer system is:** *[nipu bhai mcq 589]*  
   (a) A signal to the operating system that a program has crashed  
   (b) A signal indicating the completion of an I/O operation  
   (c) A request for CPU processing time  
   (d) None of the above

   answer: b — A signal indicating the completion of an I/O operation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A signal indicating the completion of an I/O operation.** Among the given choices, this is the classic textbook use of an interrupt: a device tells the CPU that its I/O job is finished.

   An **interrupt** is a signal that makes the CPU stop its current work for a moment and run an **Interrupt Service Routine (ISR)** to handle some event. The most common event is a device finishing I/O. For example, when a disk has finished reading a block into memory, the disk controller raises an interrupt so the CPU (and the OS) can wake up the process that was waiting for that data. Strictly speaking, interrupts also signal other events (a key press, a timer tick), but of the options printed, (b) is the one that correctly describes an interrupt.

   **Why the other options are wrong**
   - (a) A crashed program is handled through an exception/trap, and "crash" is only one rare case; it does not define an interrupt.
   - (c) A process asking for CPU time is a scheduling matter handled by the OS scheduler, not an interrupt.
   - (d) Since (b) is correct, "None of the above" is wrong.

   **Remember for the exam**
   - **Hardware interrupt:** from devices (keyboard, disk, timer); asynchronous.
   - **Software interrupt / trap:** from an instruction (system call, `INT n`); synchronous.
   - **Interrupt cycle:** finish current instruction → save PC and flags → jump to ISR → `IRET`/`RETI` → resume.
   - **Interrupt vector table** stores the ISR addresses.
   - Interrupt-driven I/O removes the busy waiting of programmed I/O.

   </blockquote>
   </details>

23. **The register that stores all interrupt requests is :** *[nipu bhai mcq 752]*  
   (a) Interrupt mask register  
   (b) Interrupt service register  
   (c) Interrupt request register  
   (d) Status register

   answer: c — Interrupt request register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Interrupt request register.** In the 8259 Programmable Interrupt Controller, the Interrupt Request Register (IRR) stores every interrupt request that arrives on the IR0–IR7 lines.

   The **8259 PIC** is a chip that collects interrupt requests from up to 8 devices and passes them, one at a time and by priority, to the CPU. Inside it, three 8-bit registers work together:

   - **IRR (Interrupt Request Register):** holds all the requests that are waiting to be served. One bit per IR line.
   - **ISR (In-Service Register):** holds the request(s) currently being served.
   - **IMR (Interrupt Mask Register):** holds a mask bit for each line; a 1 blocks that line.

   The **Priority Resolver** looks at IRR, ISR and IMR, picks the highest-priority unmasked request, sets its bit in ISR and clears it from IRR.

   ![Block diagram of the 8259 PIC showing data bus buffer, read/write logic, cascade buffer, control logic, ISR, priority resolver, IRR and IMR](images/microprocessor-and-computer-architecture-8259-pic-block-diagram.png)
   *Figure: Block diagram of the 8259 PIC. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) The **mask register** only decides which requests are blocked; it does not store the requests.
   - (b) The **service register** stores only the interrupt being served now, not all requests.
   - (d) A **status register** (flag register) stores CPU result flags such as carry and zero.

   **Remember for the exam**
   - One 8259 handles **8** interrupts; cascading 1 master + 8 slaves gives **64**.
   - It is programmed with **ICWs** (Initialization Command Words, ICW1–ICW4) and **OCWs** (Operation Command Words, OCW1–OCW3).
   - Cascade lines: CAS0–CAS2.

   </blockquote>
   </details>

## Assembly Language & Machine Code (18)

1. **Which assembly instruction loads data from memory into a register in a typical microprocessor?** *[nipu bhai mcq 274]*  
   (a) MOV  
   (b) STORE  
   (c) ADD  
   (d) JUMP

   answer: a — MOV  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) MOV.** In x86-style assembly (for example 8086), `MOV` copies data from a source to a destination, so `MOV AX, [1234H]` loads a word from memory into register AX.

   `MOV destination, source` is the basic **data transfer** instruction. It can copy register to register, memory to register, register to memory, or an immediate value into a register or memory. It **copies**, so the source keeps its value.

   ```asm
   MOV AX, [2000H]   ; load: memory -> register
   MOV [3000H], BX   ; store: register -> memory
   MOV CX, 5         ; immediate value -> register
   ```

   **Why the other options are wrong**
   - (b) **STORE** does the opposite direction: it writes a register's value into memory.
   - (c) **ADD** is an arithmetic instruction; it adds two operands.
   - (d) **JUMP** (JMP) changes the flow of the program; it does not move data.

   **Remember for the exam**
   - 8086 `MOV` cannot copy memory to memory directly and cannot load an immediate value into a segment register.
   - On load/store (RISC) machines the names are `LOAD`/`LD`/`LW` and `STORE`/`ST`/`SW`.
   - In 8085: `LDA addr` loads A from memory, `STA addr` stores A to memory, `MOV r1, r2` copies register to register, `MVI` loads an immediate value.

   </blockquote>
   </details>

2. **Which instruction sets the carry flag?** *[nipu bhai mcq 274]*  
   (a) CLC  
   (b) STC  
   (c) CLI  
   (d) STI

   answer: b — STC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) STC.** STC means "Set Carry"; it makes the carry flag CF equal to 1.

   The **carry flag (CF)** is one bit in the flag register. It is set when an addition produces a carry out of the most significant bit, or a subtraction needs a borrow. Programmers can also change it directly with flag-control instructions. `STC` forces CF = 1, which is useful, for example, before a rotate-through-carry or to return an error status from a routine.

   **Why the other options are wrong**
   - (a) **CLC** (Clear Carry) makes CF = 0.
   - (c) **CLI** (Clear Interrupt) makes the interrupt flag IF = 0, disabling INTR.
   - (d) **STI** (Set Interrupt) makes IF = 1, enabling INTR.

   **Remember for the exam**

   | Instruction | Effect |
   |---|---|
   | STC / CLC / CMC | CF = 1 / CF = 0 / CF inverted |
   | STI / CLI | IF = 1 / IF = 0 |
   | STD / CLD | DF = 1 / DF = 0 (string direction) |

   - In 8085 the equivalents are **STC** (set carry) and **CMC** (complement carry); 8085 has no "clear carry" instruction.

   </blockquote>
   </details>

3. **Which instruction is used to restart execution from a specific memory location in 8085?** *[nipu bhai mcq 276]*  
   (a) CALL  
   (b) JMP  
   (c) RST  
   (d) RET

   answer: c — RST  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) RST.** `RST n` (Restart) is a one-byte instruction that makes the 8085 jump to the fixed address n × 8, so execution restarts from that specific memory location.

   The 8085 has eight restart instructions, `RST 0` to `RST 7`. Each works like a special one-byte `CALL`: it pushes the current program counter on the stack and jumps to a fixed address. They are the 8085's **software interrupts**. Because each is only one byte, an external device can also place one on the data bus in response to INTA, which is how INTR is serviced.

   **Why the other options are wrong**
   - (a) **CALL** jumps to any address given in the instruction (3 bytes); it is not tied to a fixed restart location.
   - (b) **JMP** jumps to a given address but does not save a return address.
   - (d) **RET** returns from a subroutine by popping the address from the stack.

   **Remember for the exam**

   | Instruction | Address | Instruction | Address |
   |---|---|---|---|
   | RST 0 | 0000H | RST 4 | 0020H |
   | RST 1 | 0008H | RST 5 | 0028H |
   | RST 2 | 0010H | RST 6 | 0030H |
   | RST 3 | 0018H | RST 7 | 0038H |

   - Hardware vectors: TRAP 0024H, RST 5.5 002CH, RST 6.5 0034H, RST 7.5 003CH.
   - `RST 0` gives the same address as a reset (0000H).

   </blockquote>
   </details>

4. **Which instruction in 8086 is used to halt the CPU?** *[nipu bhai mcq 276]*  
   (a) JMP  
   (b) CALL  
   (c) HLT  
   (d) INT

   answer: c — HLT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) HLT.** `HLT` (Halt) stops the 8086 from executing further instructions until an interrupt or a reset arrives.

   When the CPU executes `HLT`, it enters the *halt state*: it stops fetching and executing instructions. It leaves this state only when it receives an interrupt (NMI, or INTR if IF = 1) or a RESET signal. `HLT` is often used at the end of a program or to wait for a hardware interrupt.

   **Why the other options are wrong**
   - (a) **JMP** transfers control to another address; the CPU keeps running.
   - (b) **CALL** jumps to a subroutine and saves the return address on the stack.
   - (d) **INT** generates a software interrupt; it does not stop the CPU.

   **Remember for the exam**
   - Other 8086 *processor control* instructions: `NOP` (no operation), `WAIT` (wait for TEST pin), `LOCK` (lock the bus prefix), `ESC` (pass instruction to coprocessor).
   - 8085 also has `HLT` (opcode 76H).
   - In x86, `HLT` is a privileged instruction in protected mode.

   </blockquote>
   </details>

5. **In 8086, the MOV instruction is used for:** *[nipu bhai mcq 277]*  
   (a) Data transfer  
   (b) Arithmetic operation  
   (c) Logical operation  
   (d) Interrupt handling

   answer: a — Data transfer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Data transfer.** `MOV` copies data from a source operand to a destination operand, so it belongs to the data transfer group of 8086 instructions.

   `MOV dest, src` copies a byte or word. It does not change any flags and does not compute anything. Example: `MOV AX, BX` copies BX into AX; `MOV AL, [SI]` copies a byte from memory into AL.

   **Why the other options are wrong**
   - (b) Arithmetic operations are done by `ADD`, `SUB`, `MUL`, `DIV`, `INC`, `DEC`.
   - (c) Logical operations are done by `AND`, `OR`, `XOR`, `NOT`, `TEST`.
   - (d) Interrupts are handled by `INT`, `INTO`, `IRET`.

   **Remember for the exam**

   | Group | Examples |
   |---|---|
   | Data transfer | MOV, XCHG, PUSH, POP, LEA, LDS, LES, IN, OUT, XLAT |
   | Arithmetic | ADD, ADC, SUB, SBB, MUL, IMUL, DIV, IDIV, INC, DEC |
   | Logical | AND, OR, XOR, NOT, TEST, shifts, rotates |
   | Control transfer | JMP, Jcc, CALL, RET, LOOP |
   | Processor control | HLT, NOP, STC, CLC, STI, CLI |

   - `MOV` does not affect flags; memory-to-memory MOV is not allowed.

   </blockquote>
   </details>

6. **Which instruction is used to load the effective address into a register?** *[nipu bhai mcq 277]*  
   (a) LEA  
   (b) LDS  
   (c) LES  
   (d) LDA

   answer: a — LEA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) LEA.** `LEA` (Load Effective Address) puts the *address* (offset) of a memory operand into a register, not the data stored at that address.

   The **effective address** is the offset part of a memory operand, worked out from the addressing mode (for example BX + SI + 10). `LEA` calculates this value and stores it in a 16-bit register.

   ```asm
   LEA SI, [BX+4]   ; SI = BX + 4  (the address itself)
   MOV AX, [BX+4]   ; AX = data stored at address BX + 4
   ```

   **Why the other options are wrong**
   - (b) **LDS** loads a 32-bit pointer *from memory*: offset into a register and segment into DS.
   - (c) **LES** does the same but puts the segment into ES.
   - (d) **LDA** is an 8085 instruction that loads the accumulator with the *data* at a 16-bit address.

   **Remember for the exam**
   - `LEA reg, var` gives the same result as `MOV reg, OFFSET var`.
   - LEA, LDS and LES do not affect any flags.
   - 8085 pair: `LDA` (load A from address) and `STA` (store A to address); `LXI` loads a 16-bit immediate into a register pair.

   </blockquote>
   </details>

7. **In 8086, which instruction is used to divide two numbers?** *[nipu bhai mcq 277]*  
   (a) DIV  
   (b) MUL  
   (c) IDIV  
   (d) IMUL

   answer: a — DIV  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) DIV.** `DIV` is the 8086 divide instruction for unsigned numbers. Note: `IDIV` also divides (signed numbers), but the general answer expected is DIV.

   `DIV` takes one operand, the divisor. The dividend is fixed:

   - **Byte division:** `DIV BL` divides AX by BL. Quotient goes to **AL**, remainder to **AH**.
   - **Word division:** `DIV BX` divides DX:AX by BX. Quotient goes to **AX**, remainder to **DX**.

   If the divisor is 0, or the quotient is too big for the destination, the CPU raises **interrupt type 0** (divide error).

   **Why the other options are wrong**
   - (b) **MUL** multiplies unsigned numbers.
   - (c) **IDIV** also divides, but only signed numbers. It is a correct division instruction too, so the question is slightly ambiguous; the usual key is DIV.
   - (d) **IMUL** multiplies signed numbers.

   **Remember for the exam**

   | Instruction | Operation | Byte form | Word form |
   |---|---|---|---|
   | MUL | Unsigned × | AX = AL × src | DX:AX = AX × src |
   | IMUL | Signed × | same | same |
   | DIV | Unsigned ÷ | AL = quotient, AH = remainder | AX = quotient, DX = remainder |
   | IDIV | Signed ÷ | same | same |

   - Before a signed word division, use `CWD` to sign-extend AX into DX; for a byte, `CBW` extends AL into AX.

   </blockquote>
   </details>

8. **Which instruction is used to multiply numbers in 8086?** *[nipu bhai mcq 277]*  
   (a) ADD  
   (b) MUL  
   (c) IMUL  
   (d) INC

   answer: b — MUL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) MUL.** `MUL` multiplies unsigned numbers in 8086. `IMUL` also multiplies, but it is for signed numbers; the general answer expected is MUL.

   `MUL` takes one operand. The other number is always the accumulator:

   - **Byte:** `MUL BL` → AX = AL × BL.
   - **Word:** `MUL BX` → DX:AX = AX × BX (high word in DX, low word in AX).

   If the upper half of the result (AH or DX) is not zero, `MUL` sets **CF** and **OF** to 1, showing the result did not fit in the lower half.

   **Why the other options are wrong**
   - (a) **ADD** adds two numbers.
   - (c) **IMUL** does multiply, but only signed numbers. Since both are multiply instructions, the question is slightly ambiguous; the usual key is MUL.
   - (d) **INC** adds 1 to its operand.

   **Remember for the exam**
   - Product of two 8-bit numbers needs 16 bits (AX); of two 16-bit numbers needs 32 bits (DX:AX).
   - `MUL`/`IMUL` affect CF and OF; SF, ZF, AF and PF are undefined.
   - Matching divide pair: `DIV` (unsigned) and `IDIV` (signed).
   - The 8085 has **no** multiply or divide instruction; it multiplies by repeated addition.

   </blockquote>
   </details>

9. **Which of the following is a conditional jump instruction in 8086?** *[nipu bhai mcq 278]*  
   (a) JMP  
   (b) CALL  
   (c) JZ  
   (d) INT

   answer: c — JZ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) JZ.** `JZ` (Jump if Zero) jumps only when the zero flag ZF = 1, so it is a conditional jump.

   A **conditional jump** checks one or more flags, which were set by an earlier instruction such as `CMP` or `SUB`. If the condition is true, the program jumps to the target label; if not, it simply goes to the next instruction. `JZ` is the same as `JE` (Jump if Equal), because `CMP A, B` gives ZF = 1 when A = B.

   ```asm
   CMP AX, BX
   JZ  EQUAL     ; jump only if AX == BX
   ```

   **Why the other options are wrong**
   - (a) **JMP** always jumps; it is unconditional.
   - (b) **CALL** always jumps to a subroutine and saves the return address.
   - (d) **INT** always triggers a software interrupt.

   **Remember for the exam**

   | Jump | Condition |
   |---|---|
   | JZ / JE | ZF = 1 |
   | JNZ / JNE | ZF = 0 |
   | JC / JB | CF = 1 |
   | JNC / JAE | CF = 0 |
   | JS / JNS | SF = 1 / 0 |
   | JO / JNO | OF = 1 / 0 |
   | JA / JG | Above (unsigned) / Greater (signed) |

   - 8086 conditional jumps are short jumps: range −128 to +127 bytes.
   - `JCXZ` jumps if CX = 0; `LOOP` decrements CX and jumps while CX ≠ 0.

   </blockquote>
   </details>

10. **The instruction RAL in 8085 performs:** *[nipu bhai mcq 278]*  
   (a) Rotate left without carry  
   (b) Rotate left through carry  
   (c) Rotate right through carry  
   (d) Rotate right without carry

   answer: b — Rotate left through carry  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Rotate left through carry.** `RAL` shifts every bit of the accumulator one place left; D7 goes into the carry flag, and the old carry goes into D0.

   The 8085 has four rotate instructions. All work only on the **accumulator (A)** and are one byte long. "Through carry" means the carry flag (CY) acts like a ninth bit in the rotation.

   Example with `RAL`: A = 1010 1010, CY = 0.
   - D7 (1) moves into CY → CY = 1.
   - The other bits shift left, and the old CY (0) enters D0.
   - Result: A = 0101 0100, CY = 1.

   **Why the other options are wrong**
   - (a) Rotate left *without* carry is **RLC**: D7 goes to D0 **and** to CY.
   - (c) Rotate right through carry is **RAR**.
   - (d) Rotate right without carry is **RRC**.

   **Remember for the exam**

   | Instruction | Direction | What happens |
   |---|---|---|
   | RLC | Left | D7 → D0 and D7 → CY |
   | RAL | Left, through carry | D7 → CY, old CY → D0 |
   | RRC | Right | D0 → D7 and D0 → CY |
   | RAR | Right, through carry | D0 → CY, old CY → D7 |

   - Only CY is affected; other flags stay the same.
   - Rotating left once multiplies by 2 (if no bit is lost); rotating right divides by 2.
   - 8086 versions: `ROL`, `ROR`, `RCL`, `RCR`.

   </blockquote>
   </details>

11. **Which instruction in assembly language can exchange the contents of two registers?** *[nipu bhai mcq 278]*  
   (a) MOV  
   (b) XCHG  
   (c) CMP  
   (d) ADD

   answer: b — XCHG  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) XCHG.** `XCHG` swaps (exchanges) the contents of two operands, for example two registers.

   `XCHG AX, BX` puts the old value of AX into BX and the old value of BX into AX in one instruction, with no temporary register. In 8086, it can swap register with register or register with memory, but not memory with memory, and it cannot use segment registers. It does not change any flags.

   **Why the other options are wrong**
   - (a) **MOV** copies one way only; the source keeps its value, so nothing is swapped.
   - (c) **CMP** compares two operands by subtracting them and setting flags; neither operand changes.
   - (d) **ADD** adds the source to the destination.

   **Remember for the exam**
   - 8085 equivalents: **XCHG** swaps HL with DE; **XTHL** swaps HL with the top of the stack; **SPHL** copies HL into SP.
   - `XCHG AX, AX` is the same as `NOP` in 8086 (opcode 90H).
   - Without XCHG, a swap needs three MOVs and a temporary register.

   </blockquote>
   </details>

12. **Which instruction is used to increment the contents of a register in assembly language?** *[nipu bhai mcq 278]*  
   (a) INC  
   (b) ADD  
   (c) MOV  
   (d) SUB

   answer: a — INC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) INC.** `INC` (Increment) adds 1 to a register or memory operand.

   `INC CX` changes CX to CX + 1. It is shorter and often faster than `ADD CX, 1`, so it is used a lot for counters and pointers in loops. In 8086, `INC` updates the flags OF, SF, ZF, AF and PF, but it does **not** change the carry flag CF.

   **Why the other options are wrong**
   - (b) **ADD** can add 1 too, but it is the general addition instruction, not the dedicated increment instruction.
   - (c) **MOV** only copies data; it does no arithmetic.
   - (d) **SUB** subtracts.

   **Remember for the exam**
   - `DEC` subtracts 1; like `INC`, it does not affect CF.
   - 8085: `INR r` increments an 8-bit register, `INX rp` increments a register pair (16-bit, affects no flags), `DCR` and `DCX` decrement.
   - `INC` and `DEC` work on a byte or a word.

   </blockquote>
   </details>

13. **The instruction CALL in 8086 is used for:** *[nipu bhai mcq 278]*  
   (a) Looping  
   (b) Subroutine call  
   (c) Interrupt request  
   (d) Stack pointer initialization

   answer: b — Subroutine call  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Subroutine call.** `CALL` saves the return address on the stack and jumps to a subroutine (procedure).

   A **subroutine** is a block of code that can be used many times from different places. When the 8086 executes `CALL`, it first **pushes the address of the next instruction** onto the stack (only IP for a *near* call; CS and IP for a *far* call). Then it jumps to the subroutine's start. At the end, the subroutine executes `RET`, which pops that address back, so the program continues right after the `CALL`.

   ```asm
   CALL PRINT     ; push return address, jump to PRINT
   ...
   PRINT PROC
       ...
       RET        ; pop return address, go back
   PRINT ENDP
   ```

   **Why the other options are wrong**
   - (a) **Looping** uses `LOOP`, `LOOPZ`, `LOOPNZ` or conditional jumps.
   - (c) **Interrupt request** in software uses `INT n`.
   - (d) The **stack pointer** is set with `MOV SP, value`.

   **Remember for the exam**
   - Near CALL: same segment, pushes IP. Far CALL: another segment, pushes CS and IP.
   - `RET` returns from CALL; `IRET` returns from an interrupt (it also pops the flags).
   - 8085: `CALL addr` (3 bytes), conditional calls such as `CZ`, `CNZ`, `CC`; return with `RET`.

   </blockquote>
   </details>

14. **RET instruction in 8086 is used for:** *[nipu bhai mcq 279]*  
   (a) Returning from an interrupt  
   (b) Returning from a subroutine  
   (c) Restarting execution  
   (d) Returning to DOS

   answer: b — Returning from a subroutine  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Returning from a subroutine.** `RET` takes the return address off the stack and loads it back, so the program continues right after the `CALL` that started the subroutine.

   A *subroutine* (also called a procedure) is a block of code you can call from many places. When the 8086 runs `CALL`, it pushes the address of the next instruction onto the *stack* (a last-in, first-out memory area). At the end of the subroutine, `RET` pops that address back into `IP` (Instruction Pointer), and for a *far* return it also pops `CS` (Code Segment). Execution then resumes exactly where the caller left off.

   **Why the other options are wrong:**
   - (a) Returning from an interrupt is done by `IRET`, which also pops the FLAGS register.
   - (c) The 8086 has no "restart" meaning for `RET`. (The 8085 has `RST` restart instructions, which is a different thing.)
   - (d) Returning to DOS is done with a DOS service call, e.g. `INT 21h` with `AH = 4Ch`.

   **Remember for the exam:**

   | Instruction | What it does | What it pops |
   |---|---|---|
   | `CALL` | jumps to a subroutine | pushes return address |
   | `RET` (near) | returns from subroutine | `IP` |
   | `RET` (far) / `RETF` | returns from far subroutine | `IP`, then `CS` |
   | `RET n` | returns and adds `n` to `SP` | `IP` (+ discards `n` bytes of parameters) |
   | `INT n` | software interrupt | pushes FLAGS, `CS`, `IP` |
   | `IRET` | returns from interrupt | `IP`, `CS`, FLAGS |

   </blockquote>
   </details>

15. **The two facilities provided by the debugger is ______** *[nipu bhai mcq 274]*  
   (a) Trace points  
   (b) Break points  
   (c) Compile  
   (d) Both Trace and Break points

   answer: d — Both Trace and Break points  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both Trace and Break points.** A debugger mainly gives two facilities for finding errors: *breakpoints* and *tracepoints* (tracing).

   A *debugger* is a program that lets you run another program under control so you can find bugs.
   - A **breakpoint** is a marked instruction or line. When execution reaches it, the program stops, and you can look at registers, memory and variables.
   - A **tracepoint** (trace facility) lets you follow execution step by step, or record values each time a point is passed, often without stopping the program for long.

   Together they let you see where the program goes and what values it has at each step.

   **Why the other options are wrong:**
   - (a) and (b) are each only one of the two facilities; the question asks for both.
   - (c) Compiling is the job of a compiler, not a debugger.

   **Remember for the exam:**
   - Single-stepping = run one instruction at a time (8086 uses the Trap Flag `TF` for this).
   - `INT 3` is the one-byte 8086 breakpoint interrupt; `INT 1` is the single-step interrupt.
   - Debug tools in DOS: `DEBUG` (commands `T` = trace, `G` = go, `P` = proceed).
   - Assembler translates, linker joins object files, loader puts the program in memory, debugger finds errors.

   </blockquote>
   </details>

16. **What is the result of executing this MIPS instruction sequence?** *[nipu bhai mcq clouditorg exam]*  
   ```text
   lw $t0, 24($s4) , add $t1, $t0, $s1, sw $t1, 16($s4)
   ```
   (a) A[4] = A[6] - g  
   (b) A[4] =A[6] + g  
   (c) A[6] = A[4] + g  
   (d) A[4] =A[6] + 24

   answer: b — A[4] =A[6] + g  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A[4] = A[6] + g.** The code loads `A[6]`, adds `g` to it, and stores the sum into `A[4]`.

   In MIPS, the base address of array `A` is in `$s4`, each word is 4 bytes, and by the usual textbook convention the variable `g` is in `$s1`. An instruction like `lw $t0, 24($s4)` means "load the word at address `$s4 + 24`". The *offset* (24) is in bytes, so we divide by 4 to get the array index.

   Step by step:

   ```text
   lw  $t0, 24($s4)    # 24 / 4 = 6  ->  $t0 = A[6]
   add $t1, $t0, $s1   # $t1 = A[6] + g
   sw  $t1, 16($s4)    # 16 / 4 = 4  ->  A[4] = $t1
   ```

   So the whole sequence is the C statement `A[4] = A[6] + g;`.

   **Why the other options are wrong:**
   - (a) The instruction is `add`, not `sub`, so there is no minus sign.
   - (c) It reverses the indices: the load is from offset 24 (A[6]) and the store is to offset 16 (A[4]).
   - (d) 24 is a byte offset used for addressing; it is never added as a value.

   **Remember for the exam:**
   - `lw rt, offset(rs)` = load word from memory address `rs + offset`.
   - `sw rt, offset(rs)` = store word to memory address `rs + offset`.
   - Byte offset of `A[i]` = `i × 4` for 32-bit words.
   - MIPS is a *load/store* architecture: arithmetic works only on registers, so memory data must be loaded first.
   - `$s0`–`$s7` hold saved variables, `$t0`–`$t9` hold temporaries.

   </blockquote>
   </details>

17. **Given that the array A is stored at base address in $s4 and each element is 4 bytes, what is the byte offset for A[4]?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8  
   (b) 16  
   (c) 12  
   (d) 24

   answer: b — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 16.** Byte offset = index × element size = 4 × 4 = 16.

   Memory in MIPS is *byte-addressed*, which means each address points to one byte. An array element (a word) is 4 bytes, so element `A[i]` starts `i × 4` bytes after the base address held in `$s4`:

   | Element | Byte offset |
   |---|---|
   | A[0] | 0 |
   | A[1] | 4 |
   | A[2] | 8 |
   | A[3] | 12 |
   | A[4] | **16** |
   | A[6] | 24 |

   So to load `A[4]` you write `lw $t0, 16($s4)`.

   **Why the other options are wrong:**
   - (a) 8 is the offset of A[2].
   - (c) 12 is the offset of A[3].
   - (d) 24 is the offset of A[6].

   **Remember for the exam:**
   - Word = 4 bytes (32 bits) in MIPS-32; halfword = 2 bytes; byte = 1 byte.
   - Offset in `lw`/`sw` is always in bytes, so multiply the index by 4.
   - In a loop you often compute the offset with a shift: `sll $t1, $i, 2` (shift left by 2 = multiply by 4).
   - Word addresses must be multiples of 4 (alignment rule).

   </blockquote>
   </details>

18. **What is the purpose of the following instruction** *[nipu bhai mcq clouditorg exam]*  
   ```text
   lw $t0, 24($s4)
   ```
   (a) Load the base address of array A into $t0.  
   (b) Load the value of A[6] into $t0.  
   (c) Store the value at $t0 into memory.  
   (d) Add 24 to the value in $s4 and store in $t0.

   answer: b — Load the value of A[6] into $t0.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Load the value of A[6] into $t0.** `lw $t0, 24($s4)` reads the word at address `$s4 + 24`, and 24 bytes / 4 bytes per word = index 6.

   `lw` means *load word*. It has a base register (`$s4`, which holds the start address of array A) and a constant *offset* (24). The CPU adds them to form the memory address, reads 4 bytes from there and puts them into the destination register `$t0`. Since each element is 4 bytes, offset 24 points to `A[6]`.

   **Why the other options are wrong:**
   - (a) Loading the base address itself would need `la` or `move`/`add` on `$s4`, not a memory read.
   - (c) Storing a register into memory is done by `sw` (store word), not `lw`.
   - (d) `lw` uses `$s4 + 24` only as an address; it does not put the sum into `$t0`. That would be `addi $t0, $s4, 24`.

   **Remember for the exam:**
   - This addressing mode is called *base (displacement) addressing*: address = register + constant.
   - `lw` = memory → register; `sw` = register → memory.
   - `lb`/`sb` work on one byte; `lh`/`sh` on a halfword.
   - Index from offset: index = offset ÷ 4 (for words).

   </blockquote>
   </details>

## Control Unit & Microprogramming (18)

1. **Programming that actually controls the path of the data within the computer is called** *[nipu bhai mcq 256]*  
   (a) micro programming  
   (b) system programming  
   (c) assemble language  
   (d) machine language programming

   answer: a — micro programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) micro programming.** Microprogramming is low-level programming that decides, step by step, which paths inside the CPU data moves along.

   Every machine instruction (like ADD) is carried out as a series of tiny steps called *micro-operations*, such as "copy register R1 to the ALU input" or "open the path from memory to MDR". In a *microprogrammed* control unit, these steps are written as *microinstructions* and stored in a special *control memory*. Running these microinstructions turns the right control lines on and off, so it literally controls the path of data within the computer.

   **Why the other options are wrong:**
   - (b) System programming means writing operating systems, compilers and similar software; it does not drive internal data paths.
   - (c) Assembly language is a readable form of machine instructions, one level above microprograms.
   - (d) Machine language programs are what the microprogram interprets; they do not set the internal paths directly.

   **Remember for the exam:**
   - Microprogramming idea: Maurice Wilkes, 1951.
   - Microprogram is stored in *control memory* (usually ROM); also called *firmware*.
   - Microinstruction = one word of control memory; microprogram = a sequence of microinstructions.
   - Control Address Register (CAR) holds the address of the next microinstruction; Control Data Register (CDR) holds the current one.

   </blockquote>
   </details>

2. **The control signal indicates** *[nipu bhai mcq 256]*  
   (a) whether a data is read into or written out to memory  
   (b) whether CPU is accessing memory of input/output device  
   (c) whether input/output device or memory is ready to transfer data  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Control signals tell every part of the system what kind of transfer is happening and when it can happen.

   The system bus has three parts: the data bus, the address bus and the *control bus*. The control bus carries the control signals. They tell memory whether to read or write (for example `RD` and `WR`), tell the system whether the CPU is talking to memory or to an I/O port (for example `IO/M` in the 8085 and `M/IO` in the 8086), and let a device say when it is ready to send or receive data (for example `READY`).

   **Why each option is part of the answer:**
   - (a) Read/write signals show whether data goes into or out of memory.
   - (b) The memory-or-I/O signal shows which kind of device the CPU is accessing.
   - (c) Ready/acknowledge signals show whether memory or I/O can transfer data now.

   **Remember for the exam:**
   - Address bus is one-way (CPU to memory/I/O); data bus is two-way; control bus lines go both ways.
   - 8085 control signals: `RD`, `WR`, `IO/M`, `ALE`, `READY`, `HOLD`, `HLDA`.
   - 8086: `M/IO`, `RD`, `WR`, `ALE`, `DT/R`, `DEN`, `READY`.
   - `ALE` (Address Latch Enable) separates the address from data on a multiplexed bus.

   </blockquote>
   </details>

3. **The ____ unit is often known as the computer system's nerve center.** *[nipu bhai mcq 256]*  
   (a) Input unit  
   (b) Output unit  
   (c) Arithmetic and logic unit  
   (d) Control unit

   answer: d — Control unit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Control unit.** Like the nervous system in the body, the control unit (CU) sends signals that tell every other part of the computer what to do and when.

   The CU fetches each instruction, decodes it and then sends *control signals* (timing and command signals) to the ALU, memory, registers and I/O devices. It does not calculate or store data itself; it coordinates the parts that do.

   **Why the other options are wrong:**
   - (a) The input unit only brings data in from devices like the keyboard.
   - (b) The output unit only sends results out to devices like the monitor.
   - (c) The ALU does arithmetic and logic; it works under the control unit's orders.

   **Remember for the exam:**
   - CPU = Control Unit + ALU + registers.
   - CPU is called the "brain" of the computer; CU is called its "nerve centre".
   - Two ways to build a CU: *hardwired* (logic gates, faster) and *microprogrammed* (control memory, easier to change).
   - Registers the CU uses: PC (address of next instruction), IR (current instruction).

   </blockquote>
   </details>

4. **Halt operation comes under——** *[nipu bhai mcq 257]*  
   (a) Data transfer  
   (b) Control transfer  
   (c) Conversion  
   (d) I/O transfer

   answer: b — Control transfer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Control transfer.** HALT changes the normal flow of execution: it stops the processor from fetching the next instruction, so textbooks such as Stallings list it under transfer-of-control operations.

   Normally the CPU runs instructions one after another, moving the program counter forward each time. *Transfer-of-control* instructions change that sequence. Jumps and calls send it somewhere else; HALT stops it altogether until a reset or an interrupt arrives.

   **Why the other options are wrong:**
   - (a) Data transfer instructions move data (MOV, LOAD, STORE, PUSH, POP). HALT moves no data.
   - (c) Conversion instructions change data format (e.g. binary to BCD, translate). HALT changes nothing.
   - (d) I/O transfer instructions (IN, OUT) move data to or from ports. HALT does not.

   **Remember for the exam (Stallings' operation types):**

   | Type | Examples |
   |---|---|
   | Data transfer | MOVE, LOAD, STORE, PUSH, POP, EXCHANGE |
   | Arithmetic | ADD, SUB, MUL, DIV, INC, DEC, NEG |
   | Logical | AND, OR, NOT, XOR, SHIFT, ROTATE |
   | Conversion | translate, convert (e.g. binary to decimal) |
   | I/O | INPUT, OUTPUT, START I/O |
   | Transfer of control | JUMP, CALL, RETURN, SKIP, **HALT**, WAIT, NOP |
   | System control | privileged instructions for the OS |

   In the 8085 the instruction is `HLT`; in the 8086 it is `HLT` too, and both are listed as machine-control instructions in Intel's own grouping.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** All three listed attributes describe *vertical* microinstructions. Horizontal microinstructions are the opposite: long, highly parallel and with little or no encoding.

   A *microinstruction* is one word in the control memory of a microprogrammed control unit.
   - In a **horizontal** format, each control signal gets its own bit. If there are 50 control signals, the word has about 50 control bits. Many bits can be 1 at the same time, so many micro-operations happen in parallel, and no decoder is needed.
   - In a **vertical** format, the control signals are *encoded* (packed into short codes). For example, 3 bits can select one of 8 signals. The word is short, but a decoder is needed and only a few micro-operations can happen at once.

   **Why each statement fails for horizontal:**
   - Statement 1 (short formats) — wrong, horizontal formats are long.
   - Statement 2 (limited parallelism) — wrong, horizontal formats express a high degree of parallelism.
   - Statement 3 (considerable encoding) — wrong, horizontal formats use little or no encoding.

   So options (a), (b) and (c) are all wrong.

   **Remember for the exam:**

   | Feature | Horizontal | Vertical |
   |---|---|---|
   | Bits for n control signals | n | about log2(n) |
   | Word length | long | short |
   | Parallel micro-operations | many | few |
   | Decoder needed | no | yes |
   | Speed | faster | slower |
   | Control memory size | larger | smaller |

   Speed order: hardwired > horizontal microprogrammed > vertical microprogrammed.

   </blockquote>
   </details>

6. **The above circuit represents** *[nipu bhai mcq 258]*  
   1. Hard-wired control unit
   2. Micro programmed control unit

   (a) Only 1  
   (b) Only 1  
   (c) Both 1 and 2  
   (d) Either 1 or 2

   answer: c — Both 1 and 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both 1 and 2.** A PLA plus a state register is just a way to *build* control logic, and that logic can come from either a hardwired design or a microprogram.

   A *PLA* (Programmable Logic Array) is a chip with an AND plane and an OR plane that can produce any set of logic functions. In the figure, the control inputs (opcode, flags, current state) go into the PLA, the PLA produces the control signals, and a register feeds the next state back into the PLA. That is a *finite state machine* (FSM).

   - If the designer starts from a state diagram and turns it into logic equations, the PLA holds a **hard-wired** control unit.
   - If the designer starts from a microprogram, the PLA can take the place of the control ROM: the register acts as the micro-program counter and each PLA output word acts as a microinstruction. Hennessy and Patterson state that either kind of control can be implemented with ROMs or PLAs.

   So the same circuit can represent both. (Some books simply call PLA control "hardwired", so read the question's options carefully.)

   **Why the other options are wrong:**
   - (a)/(b) "Only 1" ignores that the PLA can store a microprogram's logic. Option (b) is printed twice as "Only 1", which looks like a typo for "Only 2" — that is also too narrow.
   - (d) "Either 1 or 2" suggests only one of them can be true at a time; the question asks what the circuit can represent, and it represents both.

   **Remember for the exam:**
   - Control = specification (state diagram or microprogram) + implementation (gates, PLA or ROM).
   - PLA is usually smaller than a ROM for sparse control functions; ROM is easier to change.
   - In a microprogrammed unit the state register is called the micro-program counter (μPC).

   </blockquote>
   </details>

7. **A micro programmed control unit** *[nipu bhai mcq 258]*  
   (a) Is faster than a hard-wired control unit.  
   (b) Facilitates easy implementation of new instructions.  
   (c) is useful when very small programs are to be run.  
   (d) Usually refers to the control unit of a microprocessor.

   answer: b — Facilitates easy implementation of new instructions.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Facilitates easy implementation of new instructions.** In a microprogrammed control unit the control steps are stored as data in control memory, so adding or changing an instruction only means writing new microcode.

   A *microprogrammed control unit* produces control signals by reading *microinstructions* from a *control memory* (control store). Each machine instruction maps to a small microprogram. To support a new instruction, the designer writes a new microprogram and loads it; no logic gates need to be redesigned. That flexibility is why complex (CISC) processors such as the classic x86 and IBM System/360 used microprogramming.

   ![Block diagram of a microprogrammed control unit: the opcode from the instruction register goes to a microinstruction address generation unit, which selects a word in the control store; the microinstruction register's operation part is decoded into control signals](images/microprocessor-and-computer-architecture-microprogrammed-control-unit-organization.webp)
   *Figure: Organization of a microprogrammed control unit. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) It is *slower* than hardwired control, because every step needs a control-memory read.
   - (c) Program size has nothing to do with the choice of control unit.
   - (d) Microprocessors may use either hardwired or microprogrammed control; the term is not limited to them.

   **Remember for the exam:**

   | Feature | Hardwired | Microprogrammed |
   |---|---|---|
   | Built from | logic gates, decoders, flip-flops | control memory + sequencer |
   | Speed | faster | slower |
   | Changing instructions | hard (redesign) | easy (rewrite microcode) |
   | Suits | RISC | CISC |
   | Cost of complex ISA | high | lower |

   </blockquote>
   </details>

8. **The microinstructions stored in the control memory of a processor have a width of 26 bits. Each microinstruction is divided into three fields: a micro-operation field of 13 bits, a next address field (X), and a MUX select field (Y). There are 8 status bits in the inputs of the MUX. How many bits are there in the X and Y fields, and what is the size of the control memory in number of words?** *[nipu bhai mcq 258]*  
   (a) 10, 3, 1024  
   (b) 8, 5, 256  
   (c) 5, 8, 2048  
   (d) 10, 3, 512

   answer: a — 10, 3, 1024  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 10, 3, 1024.** Eight status inputs need 3 select bits, the next-address field gets the remaining 10 bits, and 10 address bits can reach $2^{10} = 1024$ words.

   The microinstruction has three fields: micro-operation (13 bits), MUX select (Y) and next address (X). The *MUX* (multiplexer) picks one of the 8 status bits to decide whether to branch, and the next-address field must be wide enough to address every word of control memory.

   Step 1: MUX select field. A MUX with 8 inputs needs $\log_2 8 = 3$ select bits, so **Y = 3**.

   Step 2: Next-address field. Total width 26 = 13 + X + Y, so X = 26 − 13 − 3 = **10**.

   Step 3: Control memory size. A 10-bit address can point to $2^{10}$ = **1024 words**.

   **Why the other options are wrong:**
   - (b) 8 and 5 — 5 select bits would serve 32 inputs, not 8, and 2^8 = 256 ignores the true X.
   - (c) 5 and 8 — the fields are swapped, and 2048 would need 11 address bits.
   - (d) 10 and 3 are right, but 2^10 is 1024, not 512.

   **Remember for the exam:**
   - Select bits for an n-input MUX = log2(n).
   - Control memory words = 2^(next-address bits).
   - Control memory size in bits = words × word width (here 1024 × 26).
   - This is a classic GATE question on microinstruction formats.

   </blockquote>
   </details>

9. **Horizontal microprogramming** *[nipu bhai mcq 258]*  
   (a) Does not require use of signal decodes.  
   (b) Results in larger sized micro-instructions than vertical micro-programming.  
   (c) Uses one bit for each control signal.  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** A horizontal microinstruction gives one bit to every control signal, so it needs no decoders and is longer than a vertical one.

   In *horizontal microprogramming*, the control field of each microinstruction has one bit per control line. If a bit is 1, its control signal is active. Because the bits drive the control lines directly:
   - no decoding circuit is needed (statement a),
   - the microinstruction becomes wide — often 40 to 100+ bits — so it is larger than a vertical microinstruction, which packs signals into short encoded fields (statement b),
   - each control signal really does have its own bit (statement c).

   All three statements are true, so (d).

   **Why picking one option alone is wrong:**
   - (a), (b) and (c) are each correct on their own, so choosing only one would leave out the other true facts.

   **Remember for the exam:**
   - Horizontal: n signals → n bits, maximum parallelism, fastest microprogrammed form, biggest control memory.
   - Vertical: n signals → about log2(n) bits, needs decoders, less parallelism, smaller control memory.
   - Mixed designs (some fields encoded, some not) are sometimes called *diagonal* microprogramming.
   - *Nanoprogramming* adds a second level of memory to cut control memory size further.

   </blockquote>
   </details>

10. **Which of the following units is used to superwise each instruction in the CPU?** *[nipu bhai mcq 258]*  
   (a) Control logic unit  
   (b) Accumulator  
   (c) ALU  
   (d) Control register

   answer: a — Control logic unit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Control logic unit.** The control logic unit (the control unit) watches over every instruction: it fetches it, decodes it and sends the signals that make it run.

   For each instruction the control logic follows the *instruction cycle*: fetch the instruction from memory into the instruction register, decode the opcode, then issue the right control signals in the right order to the ALU, registers and memory. Supervising each instruction in this way is exactly its job.

   **Why the other options are wrong:**
   - (b) The accumulator is a register that holds data and results of ALU operations; it supervises nothing.
   - (c) The ALU performs arithmetic and logic operations, but only when the control unit tells it to.
   - (d) A control register stores settings or status bits; it does not drive instruction execution by itself.

   **Remember for the exam:**
   - Instruction cycle: Fetch → Decode → Execute (→ store result / check interrupts).
   - PC holds the address of the next instruction; IR holds the instruction being executed.
   - Accumulator: default register for ALU results in 8085.
   - Flag (status) register records results such as zero, carry, sign and overflow.

   </blockquote>
   </details>

11. **Which of the following units is responsible for coordinating various operations using timing signals?** *[nipu bhai mcq 258]*  
   (a) ALU  
   (b) control unit  
   (c) Memory unit  
   (d) 1/O unit

   answer: b — control unit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) control unit.** The control unit uses *timing signals* from the system clock to make each operation happen at the right moment and in the right order.

   A computer works in steps that must follow a strict order — for example, an address must be on the bus before memory is read. The control unit receives clock pulses and generates timing states (T1, T2, T3 …). In each state it turns on the needed control signals, so the ALU, memory and I/O units work together without clashing.

   **Why the other options are wrong:**
   - (a) The ALU only carries out arithmetic and logic when told; it does not coordinate other units.
   - (c) The memory unit stores programs and data; it follows read/write signals from the control unit.
   - (d) The I/O unit moves data to and from devices, again under control-unit signals.

   **Remember for the exam:**
   - Clock cycle = one T-state; a machine cycle is made of several T-states; an instruction cycle is made of one or more machine cycles.
   - In the 8085, opcode fetch takes 4 T-states, a memory read takes 3.
   - Control unit outputs: control signals; ALU output: results and flags.

   </blockquote>
   </details>

12. **A—— is required to translate such microprogram into executable programs that can be stored in the control memory in micro- programming.** *[nipu bhai mcq 261]*  
   (a) Micro assembler  
   (b) Micro compiler  
   (c) Microprogrammed CPU  
   (d) Microprogrammed counter

   answer: a — Micro assembler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Micro assembler.** A micro assembler translates a microprogram written in symbolic form into binary microinstructions that can be placed in control memory.

   Writing microinstructions as raw 0s and 1s is slow and error-prone, so designers write them with symbols (like `ACTDR ← DR`, or labels and field names). A *micro assembler* works just like an ordinary assembler, but for microcode: it reads the symbolic microprogram and outputs the binary words that are then stored in the control memory (usually ROM).

   **Why the other options are wrong:**
   - (b) "Micro compiler" is not the standard tool name; compilers translate high-level languages, and microprograms are written in a symbolic, assembly-like form.
   - (c) A microprogrammed CPU is the hardware that *runs* the microprogram, not a translator.
   - (d) The microprogram counter (CAR) holds the address of the next microinstruction; it translates nothing.

   **Remember for the exam:**
   - Assembler: assembly → machine code. Micro assembler: symbolic microprogram → binary microcode.
   - Control memory = where microcode lives; usually ROM (sometimes writable control store).
   - Control Address Register (CAR) addresses control memory; the *sequencer* decides the next address.

   </blockquote>
   </details>

13. **The program controllers for digital computers work** *[nipu bhai mcq 225]*  
   (a) Synchronously  
   (b) Asynchronously  
   (c) At random  
   (d) Progressively

   answer: a — Synchronously  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Synchronously.** The program controller (control unit) of a digital computer works in step with the system clock, so every action starts on a clock pulse.

   *Synchronous* operation means all changes happen at fixed times set by a common clock signal. The control unit counts clock pulses to move through the timing states of each instruction (fetch, decode, execute). Because every register and flip-flop changes on the clock edge, operations never overlap in an uncontrolled way.

   **Why the other options are wrong:**
   - (b) Asynchronous operation (no common clock, handshake signals instead) is used for some buses and I/O transfers, but not for the program controller itself.
   - (c) Nothing in a computer's control works "at random"; every step is planned.
   - (d) "Progressively" is not a technical term for control timing.

   **Remember for the exam:**
   - Synchronous circuit: state changes only on clock edges (flip-flops, counters, CPU control).
   - Asynchronous circuit/transfer: uses handshaking (request/acknowledge) or strobes.
   - Clock speed is measured in Hz; one period = one T-state.
   - Asynchronous data transfer methods: strobe control and handshaking.

   </blockquote>
   </details>

14. **The control unit is responsible for:** *[nipu bhai mcq 268]*  
   (a) Performing arithmetic  
   (b) Storing data  
   (c) Directing data flow and execution  
   (d) Holding instructions

   answer: c — Directing data flow and execution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Directing data flow and execution.** The control unit decides where data moves and in what order each instruction is carried out.

   The control unit (CU) is the part of the CPU that fetches instructions, decodes them and then sends control signals. These signals open the right paths between registers, the ALU, memory and I/O, so data flows to the correct place at the correct time. In short, it directs; other units do the actual work.

   **Why the other options are wrong:**
   - (a) Performing arithmetic is the job of the ALU (Arithmetic Logic Unit).
   - (b) Storing data is done by memory and registers.
   - (d) Holding instructions is done by main memory (and the instruction register for the current one).

   **Remember for the exam:**

   | Unit | Main job |
   |---|---|
   | Control unit | fetch, decode, send control and timing signals |
   | ALU | arithmetic (+, −) and logic (AND, OR, NOT, compare) |
   | Registers | fastest temporary storage inside the CPU |
   | Memory | stores programs and data |

   - CU types: hardwired and microprogrammed.

   </blockquote>
   </details>

15. **Which organization of control unit uses hardwired control signals?** *[nipu bhai mcq 269]*  
   (a) Hardwired control unit  
   (b) Microprogrammed control unit  
   (c) Both  
   (d) None

   answer: a — Hardwired control unit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Hardwired control unit.** A hardwired control unit produces its control signals with fixed logic circuits — gates, decoders, flip-flops and counters.

   In a *hardwired* design, the control signals come straight out of a logic circuit. The opcode from the instruction register is decoded, a timing unit supplies step signals, and a fixed combination of gates turns on the right signals for each step. Nothing is stored or read from memory, so it is very fast, but changing it means redesigning the circuit.

   ![Hardwired control unit: a timing unit and next-control-state generator, plus an instruction decoder fed by the opcode, drive a control signal generation matrix that outputs control signals](images/microprocessor-and-computer-architecture-hardwired-control-unit-organization.webp)
   *Figure: Organization of a hardwired control unit. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) A microprogrammed control unit gets its signals by reading microinstructions from control memory, not from fixed wiring.
   - (c) "Both" is wrong because only one organization uses hardwired signals.
   - (d) "None" is wrong because the hardwired unit clearly does.

   **Remember for the exam:**
   - Hardwired: faster, costly to modify, used in RISC processors.
   - Microprogrammed: slower, easy to modify, used in CISC processors.
   - Hardwired parts: instruction decoder, step (sequence) counter, timing decoder, logic gates.
   - Microprogrammed parts: control memory, control address register, sequencer.

   </blockquote>
   </details>

16. **Microprogramming is stored in:** *[nipu bhai mcq 269]*  
   (a) RAM  
   (b) ROM  
   (c) Registers  
   (d) Cache

   answer: b — ROM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ROM.** The microprogram is stored in the *control memory*, which is normally a ROM because the control steps must not change while the computer runs.

   A *microprogram* is the list of microinstructions that tells the control unit which signals to turn on for every machine instruction. It is needed from the moment the power comes on and it should never be lost, so it is kept in *ROM* (Read-Only Memory), which is non-volatile. Software stored this way inside hardware is called *firmware*.

   **Why the other options are wrong:**
   - (a) RAM is volatile (loses data at power-off) and holds user programs and data, not the control microcode. (A few machines used a *writable control store*, but that is the exception.)
   - (c) Registers are tiny and hold only the current microinstruction (in the control data register), not the whole microprogram.
   - (d) Cache holds copies of main-memory data for speed; it does not store microcode.

   **Remember for the exam:**
   - Control memory = ROM in a microprogrammed control unit.
   - Control Address Register (CAR) → address of next microinstruction.
   - Control Data Register (CDR) / microinstruction register → current microinstruction.
   - Firmware = programs permanently stored in ROM (e.g. BIOS, microcode).

   </blockquote>
   </details>

17. **Which is not a type of micro-operation?** *[nipu bhai mcq 270]*  
   (a) Arithmetic  
   (b) Control  
   (c) Logical  
   (d) Data transfer

   answer: b — Control  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Control.** The standard types of micro-operation are register transfer (data transfer), arithmetic, logic and shift. "Control" is not one of them.

   A *micro-operation* is a basic operation done on data held in registers during one clock pulse, for example `R1 ← R2` or `R3 ← R1 + R2`. In M. Morris Mano's classification (used by GeeksforGeeks and most textbooks) they fall into four groups:
   - **Register transfer** – copy data from one register to another (`R1 ← R2`).
   - **Arithmetic** – add, subtract, increment, decrement, complement.
   - **Logic** – AND, OR, XOR, NOT on each bit.
   - **Shift** – logical, circular and arithmetic shifts.

   Control signals *cause* micro-operations to happen, but "control" itself is not a micro-operation type.

   **Why the other options are wrong:**
   - (a) Arithmetic micro-operations are a standard type.
   - (c) Logical micro-operations are a standard type.
   - (d) Data transfer is the register-transfer type.

   **Remember for the exam:**

   | Type | Example |
   |---|---|
   | Register transfer | `R1 ← R2` |
   | Arithmetic | `R3 ← R1 + R2`, `R1 ← R1 + 1` |
   | Logic | `R1 ← R1 ∧ R2`, `R1 ← R1 ⊕ R2` |
   | Shift | `shl R1`, `cir R1`, `ashr R1` |

   - Register Transfer Language (RTL) is the notation used to write micro-operations.

   </blockquote>
   </details>

18. **What is the main function of the Control Unit in a computer?** *[nipu bhai mcq 271]*  
   (a) To execute instructions  
   (b) To transfer data between input and output devices  
   (c) To perform arithmetic operations  
   (d) To store data

   answer: a — To execute instructions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) To execute instructions.** The control unit's main job is to get instructions carried out: it fetches each instruction, decodes it and directs its execution.

   The *control unit* (CU) does not do the arithmetic itself. Instead, for every instruction it reads the instruction from memory, works out what it means, and then sends control signals so that the ALU, registers and memory perform the required steps. Of the four options, "to execute instructions" is the closest description of this role; more exactly, the CU *controls* the execution of instructions.

   **Why the other options are wrong:**
   - (b) Moving data between input and output devices is handled by I/O controllers and interfaces (and DMA), not mainly by the CU.
   - (c) Arithmetic is done by the ALU.
   - (d) Storing data is done by memory and registers.

   **Remember for the exam:**
   - CU cycle: Fetch → Decode → Execute (controls the whole instruction cycle).
   - CU is the "nerve centre"; CPU is the "brain".
   - CU generates control signals and timing signals.
   - ALU = calculation, CU = coordination, memory = storage.

   </blockquote>
   </details>

## Secondary Storage (HDD & Disk Organization) (6)

1. **In magnetic disks, data is organized on the platter in a concentric sets of rings called** *[nipu bhai mcq 224]*  
   (a) Sector  
   (b) Track  
   (c) Head  
   (d) Block

   answer: b — Track  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Track.** The concentric rings on each platter surface are called *tracks*. Each track is further cut into *sectors*.

   A *platter* is a round disk coated with magnetic material. Data is written in circles around its centre — these circles are the tracks. Each track is divided into pie-slice pieces called sectors, which are the smallest units the drive reads or writes. If you take the same track number on every surface of a stack of platters, you get a *cylinder*.

   ![Hard disk geometry showing stacked platters on a spindle, a track as one ring, a sector as a slice of a track, a cylinder as the same track on all platters, and the read-write heads on an arm](images/microprocessor-and-computer-architecture-hard-disk-track-sector-cylinder.png)
   *Figure: Track, sector and cylinder on a hard disk. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) A sector is a small part of a track, not a whole ring.
   - (c) A head is the read/write device that moves over the tracks.
   - (d) A block (or cluster) is a group of sectors used by the file system.

   **Remember for the exam:**
   - Track → ring; sector → part of a ring; cylinder → same track on all surfaces.
   - Sector size: traditionally 512 bytes; newer "Advanced Format" disks use 4096 bytes.
   - Disk access time = seek time + rotational latency + transfer time.
   - Disk capacity = surfaces × tracks per surface × sectors per track × bytes per sector.

   </blockquote>
   </details>

2. **Which of the following is not a magnetic memory?** *[nipu bhai mcq 225]*  
   (a) Core  
   (b) Disk  
   (c) Flip-flop  
   (d) Tape

   answer: c — Flip-flop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Flip-flop.** A flip-flop stores a bit electronically with transistors, so it is semiconductor memory, not magnetic memory.

   A *flip-flop* is a circuit made of logic gates that has two stable states (0 and 1). It keeps its bit only while power is on, and it is the basic cell of registers and SRAM. *Magnetic memory* stores bits by magnetizing tiny regions of a material in one direction or the other.

   **Why the other options are wrong:**
   - (a) Core memory used small magnetic rings (ferrite cores) — magnetic.
   - (b) Hard disks and floppy disks store data on a magnetic coating — magnetic.
   - (d) Magnetic tape stores data on a magnetic strip — magnetic.

   **Remember for the exam:**

   | Type | Examples |
   |---|---|
   | Magnetic | hard disk, floppy disk, magnetic tape, core memory, magnetic drum |
   | Semiconductor | flip-flop, register, SRAM, DRAM, ROM, flash/SSD |
   | Optical | CD, DVD, Blu-ray |

   - SRAM cell ≈ flip-flop (6 transistors); DRAM cell = 1 transistor + 1 capacitor (needs refresh).

   </blockquote>
   </details>

3. **For a magnetic disk with concentric circular tracks, the seek latency is not linearly proportional to the seek distance due to** *[nipu bhai mcq 271]*  
   (a) non-uniform distribution of requests  
   (b) arm starting and stopping inertia  
   (c) higher capacity of tracks on the periphery of the platter  
   (d) use of unfair arm scheduling policies

   answer: b — arm starting and stopping inertia  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) arm starting and stopping inertia.** The disk arm must speed up, move and then slow down and settle, and that start-and-stop time does not grow in a straight line with distance.

   *Seek time* is the time the actuator arm needs to move the read/write head to the right track. The arm has mass, so it has *inertia* — it resists starting and stopping. A seek has phases: speed up (acceleration), coast, slow down (deceleration) and settle on the track. Even a one-track move pays the full start/stop and settle cost, so short seeks take much longer than their distance suggests. That is why doubling the distance does not double the seek time.

   ![Parts of a hard disk drive: platter, spindle, head, actuator arm, actuator axis and actuator](images/microprocessor-and-computer-architecture-hdd-components-actuator-arm.webp)
   *Figure: Components of an HDD; the actuator arm's inertia shapes seek time. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) How requests are distributed affects the *average* seek, not how the time for one seek relates to its distance.
   - (c) Outer tracks holding more data affects transfer rate, not arm movement time.
   - (d) Arm scheduling policies (FCFS, SSTF, SCAN …) choose the order of requests; they do not change the time of a given seek.

   **Remember for the exam:**
   - Access time = seek time + rotational latency + transfer time.
   - Average rotational latency = half a rotation = 0.5 × (60 / RPM) seconds.
   - Seek time is usually the largest part of access time.
   - Disk scheduling algorithms try to reduce total seek distance.

   </blockquote>
   </details>

4. **IDE stands for ______** *[nipu bhai mcq 273]*  
   (a) Integrated Device Electronics  
   (b) International Device Encoding  
   (c) Industrial Decoder Electronics  
   (d) International Decoder Encoder

   answer: a — Integrated Device Electronics  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Integrated Device Electronics.** IDE is properly expanded as *Integrated Drive Electronics*; option (a) is the closest printed choice and is the intended answer.

   IDE is an interface for connecting hard disks and CD/DVD drives to the motherboard. Its key idea is "integrated": the disk *controller* (the electronics that run the drive) is built into the drive itself instead of sitting on a separate card. The formal standard name is *ATA* (AT Attachment). After SATA arrived, the old parallel version was renamed *PATA* (Parallel ATA).

   **Why the other options are wrong:**
   - (b) "International Device Encoding" is not a real expansion.
   - (c) "Industrial Decoder Electronics" is not a real expansion.
   - (d) "International Decoder Encoder" is not a real expansion.

   **Remember for the exam:**

   | Term | Full form | Note |
   |---|---|---|
   | IDE | Integrated Drive Electronics | = ATA / PATA, 40-pin ribbon cable |
   | EIDE | Enhanced IDE | faster, more devices |
   | SATA | Serial ATA | thin 7-pin data cable, replaced PATA |
   | SCSI | Small Computer System Interface | servers, many devices on one bus |
   | NVMe | Non-Volatile Memory Express | SSDs over PCIe |

   - One IDE channel supports two devices: master and slave.

   </blockquote>
   </details>

5. **A Hard disk with 4 disc platters normally has 8 surfaces and ...... read/write heads** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 4  
   (d) 8

   answer: d — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 8.** A hard disk normally has one read/write head for each recording surface, and 4 platters × 2 sides = 8 surfaces, so 8 heads.

   Each *platter* is coated on both sides, so each platter gives 2 *surfaces*. A separate *read/write head* sits just above (or below) each surface on the actuator arm. All heads move together, so at any moment they are over the same track number on every surface — that set of tracks is called a *cylinder*.

   **Why the other options are wrong:**
   - (a) One head could reach only one surface.
   - (b) Two heads would serve only one platter.
   - (c) Four heads would serve only one side of each platter.

   **Remember for the exam:**
   - Surfaces = platters × 2 (if both sides are used); heads = surfaces.
   - Cylinder = the same track on all surfaces; tracks per cylinder = number of heads.
   - Capacity = cylinders × heads × sectors per track × bytes per sector.
   - In CHS addressing, C = cylinder, H = head (surface), S = sector.

   </blockquote>
   </details>

6. **Before a disk drive can access any sector record, a computer program has to provide the record's disk address. What information does this address specify?** *[nipu bhai mcq 716]*  
   (a) track number  
   (b) sector number  
   (c) surface number  
   (d) all of them

   answer: d — all of them  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of them.** To find a record, the drive must know which surface (head), which track (cylinder) and which sector to go to, so the disk address carries all three.

   A hard disk is three-dimensional:
   - the **surface number** picks the platter side, i.e. which head to use,
   - the **track number** tells the arm how far to move (same as the cylinder number),
   - the **sector number** tells which part of that track, as the disk spins, holds the data.

   This style is called *CHS addressing* (Cylinder–Head–Sector). Modern drives hide the geometry and use *LBA* (Logical Block Addressing), where sectors are simply numbered 0, 1, 2 …, but the drive's controller still turns each LBA number into a surface, track and sector internally.

   **Why picking one option alone is wrong:**
   - (a) Track alone does not say which surface or which part of the track.
   - (b) Sector alone does not say which track or surface.
   - (c) Surface alone does not say where on that surface.

   **Remember for the exam:**
   - Sector = smallest addressable unit: 512 bytes traditionally, 4096 bytes in Advanced Format drives, 2048 bytes on CD/DVD.
   - CHS → LBA: LBA = (C × heads + H) × sectors per track + (S − 1).
   - Seek time moves the arm to the track; rotational latency waits for the sector.

   </blockquote>
   </details>

## RAID & Storage Architecture (3)

1. **Which RAID level provides fault tolerance and striping without parity?** *[nipu bhai mcq 374]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: b — RAID 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) RAID 1.** RAID 1 keeps an exact copy (mirror) of the data on another disk, so it survives a disk failure without using any parity.

   *RAID* (Redundant Array of Independent Disks) joins several disks into one unit for speed, safety or both. Three key ideas:
   - **Striping** – split data into blocks and spread them across disks (faster).
   - **Mirroring** – write the same data to two disks (safe).
   - **Parity** – store extra check data so a lost disk can be rebuilt (safe, uses less space than mirroring).

   RAID 1 gives fault tolerance by mirroring alone. When more than two disks are used, the mirrored pairs can also be striped (GeeksforGeeks draws RAID 1 this way; strictly this is RAID 10). Either way, no parity is involved.

   ![RAID 1 with four disks: blocks 0, 2, 4, 6 are copied on Disk 0 and Disk 1, blocks 1, 3, 5, 7 are copied on Disk 2 and Disk 3](images/microprocessor-and-computer-architecture-raid-1-mirroring.png)
   *Figure: RAID 1 — every block is mirrored on two disks. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) RAID 0 stripes without parity but has **no** fault tolerance — one failed disk loses everything.
   - (c) RAID 5 uses striping **with** distributed parity.
   - (d) RAID 6 uses striping with **two** sets of parity.

   **Remember for the exam:**

   | Level | Method | Min disks | Disk failures survived |
   |---|---|---|---|
   | RAID 0 | striping only | 2 | 0 |
   | RAID 1 | mirroring | 2 | 1 (per mirror pair) |
   | RAID 5 | striping + distributed parity | 3 | 1 |
   | RAID 6 | striping + double parity | 4 | 2 |
   | RAID 10 | mirroring + striping | 4 | 1 per pair |

   </blockquote>
   </details>

2. **Which RAID level gives the highest speed at the cost of reliability?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) RAID 5  
   (b) RAID 0  
   (c) RAID 6  
   (d) RAID 1

   answer: b — RAID 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) RAID 0.** RAID 0 splits data across all disks with no backup copy, so it is the fastest level but one disk failure destroys everything.

   **RAID** (Redundant Array of Independent Disks) joins several physical disks so the system sees them as one drive. RAID 0 uses **striping**: data is cut into small pieces called *strips* (or *blocks*), and the pieces go to the disks in turn — block 0 to Disk 0, block 1 to Disk 1, and so on. All disks read and write at the same time, so speed grows with the number of disks. You also get the full capacity of every disk (N × disk size).

   The price is reliability. RAID 0 keeps no **redundancy** (no mirror copy and no parity). Each file is spread over every disk, so if any one disk fails, the whole array's data is lost. With more disks, the chance of a failure is even higher.

   ![RAID 0 striping: blocks 0 to 15 spread across Disk 0 to Disk 3 in turn, with no copies](images/microprocessor-and-computer-architecture-raid-0-striping.png)
   *Figure: RAID 0 stripes blocks across all disks with no redundancy. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) RAID 5** — stripes data but also writes parity, so it survives one disk failure; parity work makes writes slower than RAID 0.
   - **(c) RAID 6** — keeps two parity blocks, survives two failures, and has even slower writes.
   - **(d) RAID 1** — mirrors data; it is the most reliable simple level, not the fastest, and gives only half the capacity.

   **Remember for the exam**

   | RAID level | Technique | Min. disks | Disk failures survived | Usable capacity |
   |---|---|---|---|---|
   | RAID 0 | Striping, no redundancy | 2 | 0 | N × B |
   | RAID 1 | Mirroring | 2 | 1 (per mirror pair) | half |
   | RAID 5 | Block striping + distributed parity | 3 | 1 | (N − 1) × B |
   | RAID 6 | Block striping + double distributed parity | 4 | 2 | (N − 2) × B |
   | RAID 10 (1+0) | Mirroring, then striping | 4 | 1 per mirror pair | half |

   - RAID 0 = fastest, no fault tolerance. RAID 1 = simplest fault tolerance.
   - RAID 3 and RAID 4 use one *dedicated* parity disk; RAID 5 *distributes* parity over all disks.
   - RAID is not a backup: deleted or corrupted files are not saved by it.

   </blockquote>
   </details>

3. **Which RAID level uses mirroring?** *[nipu bhai mcq 765]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 10

   answer: b — RAID 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) RAID 1.** RAID 1 is the RAID level defined by **mirroring**: every block is written to two disks, so each disk is an exact copy of the other.

   **Mirroring** means keeping an identical copy of data on a second disk. In RAID 1, when the computer writes block A, the controller writes block A to Disk 1 and also to Disk 2. If one disk fails, the other still holds all the data, and the system keeps working. A *controller* is the hardware or software that manages the RAID disks.

   Reads can be fast because either copy can serve a request. Writes are not faster, because every write goes to both disks. The big cost is space: two 1 TB disks give only 1 TB of usable storage (50% capacity).

   ![RAID 1 mirroring: each block is stored twice, Disk 0 and Disk 1 both hold blocks 0, 2, 4, 6 and Disk 2 and Disk 3 both hold 1, 3, 5, 7](images/microprocessor-and-computer-architecture-raid-1-mirroring.png)
   *Figure: RAID 1 keeps every block on two disks. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) RAID 0** — uses striping only; there is no copy and no fault tolerance.
   - **(c) RAID 5** — protects data with *parity* (an XOR check value spread across disks), not with a mirror copy.
   - **(d) RAID 10** — does contain mirroring, but it is a *nested* level (RAID 1 + RAID 0: mirror pairs that are then striped). The basic level whose own technique is mirroring is RAID 1, so that is the expected answer.

   **Remember for the exam**

   | Term | Meaning | RAID level |
   |---|---|---|
   | Striping | Split data across disks for speed | RAID 0 |
   | Mirroring | Exact copy on a second disk | RAID 1 |
   | Bit-level striping + Hamming code | Error-correcting code disks | RAID 2 |
   | Dedicated parity disk | One disk holds all parity | RAID 3 (byte), RAID 4 (block) |
   | Distributed parity | Parity spread over all disks | RAID 5 (single), RAID 6 (double) |
   | Mirror + stripe | Mirror pairs, then stripe | RAID 10 (min. 4 disks) |

   - RAID 1 needs at least 2 disks and gives 50% usable capacity.
   - Mirroring is also called *shadowing*.
   - RAID 0 gives speed only; RAID 1 gives reliability; RAID 10 gives both but wastes half the space.

   </blockquote>
   </details>
