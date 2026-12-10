<!-- TOC START -->
**Table of Contents** — 10 subtopics · 79 questions

MCQ **previous-year questions** for **Microprocessor & Computer Architecture**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Memory Hierarchy (24)](#memory-hierarchy-24)
- [CPU & Registers (13)](#cpu--registers-13)
- [RAID & Storage Architecture (10)](#raid--storage-architecture-10)
- [Intel 8085 & 8086 Microprocessors (8)](#intel-8085--8086-microprocessors-8)
- [Interrupts & I/O (8)](#interrupts--io-8)
- [Bus Architecture & Interfaces (6)](#bus-architecture--interfaces-6)
- [Addressing Modes & Instruction Formats (4)](#addressing-modes--instruction-formats-4)
- [Secondary Storage (HDD & Disk Organization) (3)](#secondary-storage-hdd--disk-organization-3)
- [Parallel Processing & Pipelining (2)](#parallel-processing--pipelining-2)
- [Assembly Language & Machine Code (1)](#assembly-language--machine-code-1)

<!-- TOC END -->

---

## Memory Hierarchy (24)

1. **Which of the following is the technique that minimizes the number of write operations to main memory by updating data only in the cache memory and writing to main memory later?** *[Senior Officer (IT) 2025 nipu bhai mcq 581]*  
   (a) Overlay  
   (b) Write back  
   (c) Write protected  
   (d) Write through

   answer: b — Write back  
   explanation: Data is first updated in cache and written to main memory later.

2. **Cache Memory** *[nipu bhai mcq 764]*  
   Which mapping allows a memory block to be placed in any cache line? [nipu bhai mcq 764]

   (a) Direct mapping  
   (b) Fully associative mapping  
   (c) Set-associative mapping  
   (d) Sequential mapping

   answer: b — Fully associative mapping  
   explanation: Direct → Fixed line Fully Associative → Any line Set Associative → Any line within a set

3. **Which cache mapping technique allows a main-memory block to be placed in any cache line?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) Direct mapping  
   (b) Set-associative mapping  
   (c) Fully associative map  
   (d) Fixed mapping

   answer: c — Fully associative map  
   explanation: In Fully Associative Mapping, any block of main memory can be placed in any available cache line. There are three main cache mapping techniques: i. Direct Mapping: Each memory block maps to only one specific cache line. ii. Fully Associative Mapping: A memory block can be placed in any cache line. iii. Set-Associative Mapping: A memory block can be placed in any cache line within a specific set.

4. **Which of the following is NOT a feature of modern microprocessors?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) Multi-core architecture  
   (b) Cache memory support  
   (c) Parallel processing capability  
   (d) Mechanical storage of instructions

   answer: d — Mechanical storage of instructions  
   explanation: Modern microprocessors are purely electronic semiconductor devices. They rely on electronic storage (such as transistors and registers) rather than mechanical parts to store and process instructions. \*\*Here is why the other options are features of modern microprocessors:\*\* ▪ Multi-core architecture: Modern chips combine multiple processing units (cores) onto a single integrated circuit to handle more work. ▪ Cache memory support: High-speed internal memory (L1, L2, L3 cache) is built directly into the processor to give it ultra-fast access to frequently used data. ▪ Parallel processing capability: Microprocessors can execute multiple instructions or tasks simultaneously to boost overall performance.

5. **Raspberry Pi is best described as a:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Microprocessor only  
   (b) Network Switch  
   (c) Sensor Module  
   (d) Single-Board Computer

   answer: d — Single-Board Computer  
   explanation: Raspberry Pi হলো একটি Single-Board Computer (SBC)। একটি ছোট circuit board-এর মধ্যে থাকে: ▪ CPU ▪ RAM ▪ USB ports ▪ HDMI ▪ Network interface ▪ GPIO pins ▪ Storage interface এতে Linux-এর মতো operating system চালানো যায়।

6. **Cache hit rate = 80%; cache access time = 5 ns; memory access time = 50 ns. Effective access time (ns) is:** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) 15  
   (b) 45  
   (c) 50  
   (d) 55

   answer: a — 15  
   explanation: Cache hit rate = 80% Cache access = 5 ns Memory access = 50 ns Effective access time = (hit × cache time) + (miss × memory time) = (0.8×5) + (0.2×50) = 4 + 10 = 14 ≈ 15 ns

7. **The Principle of Locality in memory systems helps to:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) reduce CPU clock cycles  
   (b) Improve cache performance  
   (c) increase instruction length  
   (d) Reduce I/O latency

   answer: b — Improve cache performance  
   explanation: Principle of Locality states that programs tend to access: Temporal locality → the same memory locations repeatedly in a short time. Spatial locality → memory locations near recently accessed locations. \*\*Impact:\*\* Caches exploit this principle to store frequently accessed data, improving cache hit rates and overall memory performance.

8. **Which of the following is a type of memory that retains its contents even when the power is turned off?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) RAM  
   (b) ROM  
   (c) Cache memory  
   (d) Register

   answer: b — ROM  
   explanation: ROM (Read Only Memory) is a type of non-volatile memory. This means that data is not lost even when the power is turned off. Rom is commonly used for storing - Firmware, BIOS/UEFI, Embedded system programs.

9. **Which of the following is the technique that minimizes the number of write operations to main memory by updating data only in the cache memory and writing to main memory later?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) Overlay  
   (b) Write back  
   (c) Write protected  
   (d) Write through

   answer: b — Write back  
   explanation: With **write-back**, the CPU first changes data only in the cache. Later, when that cache block has to be replaced, the updated data is written to main memory. Therefore it reduces the number of writes to main memory.

   **Write-through** is the opposite: every write goes to the cache *and* main memory at the same time.

10. **Which of the following is an appropriate CPU operation associated with cache memory?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

   answer: d — When a cache miss occurs, the CPU fetches data from main memory.  
   explanation:

   - **Cache hit** → the data is found in the cache, so the CPU reads it from the cache.
   - **Cache miss** → the data is not in the cache, so the CPU fetches it from main memory (and usually copies it into the cache).

   Only option (d) matches these definitions.

11. **Which of the following statements about SRAM and DRAM is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) SRAM consumes less power than DRAM while idle  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

   answer: c — SRAM does not need refreshing while DRAM does  
   explanation: SRAM needs no refresh; DRAM needs periodic refresh.

   | SRAM | DRAM |
   |---|---|
   | Uses flip-flops | Uses capacitors |
   | Faster | Slower |
   | No refresh needed | Needs periodic refresh |
   | More transistors per bit (about 6) | Fewer (1 transistor + 1 capacitor) |
   | More expensive | Cheaper |

   Option (d) swaps the two technologies, and (b) is the reverse of the truth.

12. **Which of the following statements about flash memory is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) Its content can be erased electrically in blocks.  
   (b) It requires periodic rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache.  
   (d) Its entire content is erased by ultraviolet light.

   answer: a — Its content can be erased electrically in blocks.  
   explanation: Flash memory is a type of EEPROM (Electrically Erasable Programmable Read-Only Memory) that is **erased electrically in blocks**.

   - It is non-volatile and keeps data without power, so it needs no periodic rewriting (that is DRAM refresh).
   - It is far too slow to be used as CPU cache.
   - Erasing with ultraviolet light is how the older EPROM works.

13. **Considering computer memory speed, which one is the correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) RAM > Cache > Register > SSD > HDD  
   (b) Cache > RAM > SSD > HDD > Register  
   (c) RAM > SSD > Cache > HDD > Register  
   (d) Register > Cache > RAM > SSD > HDD

   answer: d — Register > Cache > RAM > SSD > HDD  
   explanation: The speed of a memory type depends on how close it is to the CPU and how fast it can access and transfer data.

   - **Register**: the fastest memory. Registers are inside the CPU itself and hold the data the CPU is working on right now.
   - **Cache**: a small, very fast memory placed close to the CPU. It keeps frequently used data and instructions.
   - **RAM (Random Access Memory)**: slower than cache, but still gives fast access to data and instructions.
   - **SSD (Solid State Drive)**: slower than RAM but much faster than an HDD; it is permanent storage.
   - **HDD (Hard Disk Drive)**: the slowest here, because it uses moving mechanical parts (spinning platters and a moving head).

   So the order from fastest to slowest is **Register > Cache > RAM > SSD > HDD**.

14. **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) Translation Lookaside Buffer  
   (b) instruction opcode  
   (c) instruction register  
   (d) instruction cache

   answer: b — instruction opcode  
   explanation: The **instruction opcode** (operation code) is the part of a machine instruction that tells the CPU which operation to perform. It is data stored in memory, not a kind of memory. The other options are memory or storage components:

   - **Translation Lookaside Buffer (TLB):** a small cache that stores recent virtual-to-physical address translations.
   - **Instruction register:** a CPU register that holds the instruction currently being executed.
   - **Instruction cache:** a cache that stores instructions that are about to be executed.

15. **Which one of the following statements is true?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) Cache memory is a small amount of memory that is a part of the Random-Access Memory  
   (b) Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  
   (c) Cache memory is cheaper  
   (d) All of the above statements are true

   answer: b — Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  
   explanation: **Cache memory** is a small, very fast memory (SRAM) built into or very close to the processor. Data moves to and from the cache much faster than from main memory (RAM), so it is used to temporarily hold the instructions and data the CPU is likely to reuse.

   (a) is false because the cache is separate from main RAM, and (c) is false because cache is more expensive per byte than RAM.

   ```
   +----------------+

   | Microprocessor |
   +----------------+
         ^   |

         |   v
   +----------------+

   |  Cache Memory  |
   +----------------+
         ^   |

         |   v
   +----------------+

   |  Main Memory   |
   |     (RAM)      |
   +----------------+
   ```

16. **In a two-level memory hierarchy, the access time of the cache memory is 12 nanoseconds, and the access time of the main memory is 1.5 microseconds. The hit ratio is 0.98. What is the average access time of the two-level memory system?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 937]*  
   (a) 13.5 nsec  
   (b) 42 nsec  
   (c) 7.56 nsec  
   (d) 76 nsec

   answer: b — 42 nsec  
   explanation: Main memory access time = 1.5 µs = 1500 ns. In a two-level hierarchy every miss is served by main memory ($H_2$ = 1).

   **Hierarchical access** (on a miss, the cache is checked first and then main memory):

   $T_{avg} = H_1 T_1 + (1 - H_1)(T_1 + T_2) = 0.98 \times 12 + 0.02 \times (12 + 1500)$ = 11.76 + 30.24 = **42 ns**.

   (With simultaneous access, $T_{avg} = 0.98 \times 12 + 0.02 \times 1500$ = 41.76 ns, which also rounds to 42 ns.)

17. **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972]*  
   (a) Flash memory  
   (b) ROM  
   (c) EPROM  
   (d) EEPROM

   answer: b — ROM  
   explanation: A **mask ROM** is written once at the factory, so its contents can never be changed.

   - **EPROM** can be erased with ultraviolet light and reprogrammed.
   - **EEPROM** can be erased electrically and reprogrammed.
   - **Flash memory** is a type of EEPROM that is erased and rewritten in blocks.

   So only ROM is not reprogrammable.

18. **Which of the following memory devices is not reprogrammable?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   (a) Flash memory  
   (b) ROM  
   (c) EPROM  
   (d) EEPROM

   answer: b — ROM  
   explanation: A (mask) **ROM** gets its data written in at the factory, and it can never be changed after that. EPROM can be erased with UV light and programmed again, and EEPROM and Flash memory can be erased and rewritten electrically. So ROM is the only one here that cannot be reprogrammed.

19. **Which one is the faster memory?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   (a) RAM  
   (b) Secondary Memory  
   (c) DRAM  
   (d) Cache

   answer: d — Cache  
   explanation: Cache memory, also called CPU memory, is high-speed static RAM (SRAM) placed very close to (or inside) the processor. The CPU can access it more quickly than regular RAM (DRAM), and much more quickly than secondary memory like a hard disk. So **cache** is the fastest of the options.

20. **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   (a) Non-volatile  
   (b) Permanent  
   (c) Control unit  
   (d) Temporary

   answer: d — Temporary  
   explanation: Main memory (RAM) is where programs and data are kept while the processor is actively using them. When a program becomes active, it is copied from secondary memory into main memory, and a copy stays in secondary memory.

   Nothing permanent is kept in main memory: data may stay there for only a few seconds, as long as it is needed, and it is lost when power goes off. So main memory is **temporary** (volatile), not non-volatile or permanent.

21. **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   (a) Disks  
   (b) Pen Drives  
   (c) RAM  
   (d) CDs

   answer: c — RAM  
   explanation: **RAM** sits on the motherboard and is accessed directly by the CPU, so it is internal (primary) memory. Disks, pen drives and CDs are external/secondary storage.

22. **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   (a) SRAM  
   (b) DRAM  
   (c) ROM  
   (d) All of them

   answer: b — DRAM  
   explanation: **DRAM** stores each bit as charge in a tiny capacitor (one transistor + one capacitor per cell). The charge leaks away, so DRAM must be **refreshed** thousands of times per second.

   **SRAM** stores each bit in a flip-flop of four to six transistors, so it needs no refreshing, but it takes more chip area. ROM is non-volatile and also needs no refreshing.

23. **Which type of ROM is used in pen drive?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) Mask ROM  
   (b) EPROM  
   (c) CD ROM  
   (d) EEPROM

   answer: d — EEPROM  
   explanation: A pen drive (USB flash drive) uses **flash memory**. Flash memory is a fast, high-density type of **EEPROM** (Electrically Erasable Programmable Read-Only Memory), which can be erased and rewritten electrically in blocks. EPROM needs UV light to erase, and mask ROM cannot be changed at all.

24. **A RAM chip is labeled as "2M x 16". What is the word size of the RAM?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) 2 Bytes  
   (b) 16 Bytes  
   (c) 2x16MB  
   (d) 8 Bits

   answer: a — 2 Bytes  
   explanation: For a RAM labeled "2M × 16":

   - **2M** = number of words (2 million words, the number of locations)
   - **16** = bits per word

   Therefore, **word size = 16 bits = 2 bytes**.

## CPU & Registers (13)

1. **Which index is primarily used to measure the inflation rate in a country?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) GDP  
   (b) CPI  
   (c) FDI  
   (d) HDI

   answer: b — CPI  
   explanation: Inflation is measured with the Consumer Price Index (CPI), which tracks the price of a fixed basket of goods and services bought by households. GDP measures output, FDI foreign investment and HDI human development.

2. **The register SP in a microprocessor:** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) points to the first instruction  
   (b) Points to the top of the stack  
   (c) holds the base address of the memory  
   (d) Holds the I/O port address

   answer: b — Points to the top of the stack  
   explanation: SP (Stack Pointer) is a special register in a microprocessor. It stores the address of the top of the stack in memory. On a push, SP moves to the new top; on a pop, SP moves to the next item.

3. **Which of the following is not a main component of a CPU?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Control unit  
   (b) ALU  
   (c) Cache  
   (d) Registers

   answer: c — Cache  
   explanation: Main CPU components: 1. Control Unit (CU) 2. ALU

4. **The execution time (in sec) to execute $10^9$ instructions with CPI 2 and clock frequency = 1GHz is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 0.5  
   (b) 1  
   (c) 2  
   (d) 3

   answer: c — 2  
   explanation: A 1 GHz clock has a cycle time of 1 ns. With CPI 2, each instruction takes 2 ns, so 10⁹ instructions take 10⁹ × 2 × 10⁻⁹ = 2 seconds.

5. **In a CPU, which of the following is a special register that contains the address of the next instruction to be fetched?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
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

6. **How many cores/threads does the Intel Core i7-9700K processor have?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 939]*  
   (a) 6/12  
   (b) 4/8  
   (c) 8/8  
   (d) 8/16

   answer: c — 8/8  
   explanation: The Intel Core i7-9700K (9th generation, Coffee Lake) has **8 cores and 8 threads**; it has no Hyper-Threading. 8/16 is the Core i9-9900K.

   | | Core i9-9900K | Core i7-9700K | Core i5-9600K |
   |---|---|---|---|
   | **Architecture** | Coffee Lake | Coffee Lake | Coffee Lake |
   | **Socket** | LGA 1151 | LGA 1151 | LGA 1151 |
   | **Cores/Threads** | 8/16 | 8/8 | 6/6 |
   | **Base Frequency (GHz)** | 3.6 | 3.6 | 3.7 |

7. **Suppose the operating clock frequency of a CPU is 70 MHz and the numbers of clocks required to execute three different instruction types are 4, 8 and 10. If the corresponding appearance rates of the instructions are 30%, 60% and 10% respectively, how many MIPS does this CPU perform?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) 10  
   (b) 50  
   (c) 70  
   (d) 100

   answer: a — 10  
   explanation: The book marks (d), but the calculation gives 10.

   - Average CPI = 0.30 × 4 + 0.60 × 8 + 0.10 × 10 = 1.2 + 4.8 + 1.0 = 7 clocks per instruction
   - MIPS = clock rate / (CPI × 10⁶) = 70 × 10⁶ / 7 / 10⁶ = **10 MIPS**

8. **The CPU fetches the instruction from memory according to the value of the:** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   (a) Program counter  
   (b) Status register  
   (c) Instruction register  
   (d) Program status word

   answer: a — Program counter  
   explanation: The **program counter (PC)** is a CPU register that holds the memory address of the next instruction to be fetched. After each fetch, the PC is increased to point to the following instruction (or changed by a jump/branch). The instruction register only holds the instruction after it is fetched, and the status register/PSW hold flags, not addresses.

9. **Compared to CISC, RISC processors (at the same clock rate) are:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   (a) Faster  
   (b) Slower  
   (c) Similar  
   (d) Undefined

   answer: a — Faster  
   explanation: CISC uses complex instructions that can do several low-level operations (load, arithmetic, store) in one instruction, but each takes many clock cycles. RISC uses a small set of simple instructions that usually finish in one clock cycle and are easy to pipeline. So at the same clock rate, RISC processors are generally **faster**.

10. **The ALU stores the computed result immediately in the:** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   (a) Memory Address Register  
   (b) PC  
   (c) General register  
   (d) Accumulator

   answer: d — Accumulator  
   explanation: The **accumulator** is a special CPU register that holds one operand for the ALU and immediately receives the result of the ALU's operation, so intermediate results can be used in the next step. The MAR holds memory addresses and the PC (program counter) holds the address of the next instruction.

11. **The word length of a computer is measured in** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   (a) Bytes  
   (b) Millimeters  
   (c) Meters  
   (d) Bits

   answer: d — Bits  
   explanation: **Word size** (word length) is the number of bits the CPU processes in one go — today usually **32 bits** or **64 bits**. Data bus size, instruction size and address size are usually multiples of the word size.

   The width of important registers such as the **Program Counter** and **Accumulator** is set by the word size. A 16-bit register holds 16 ones and zeros, so the largest unsigned number it can hold is $2^{16} - 1$. That is why word length is measured in **bits**.

12. **Central Processing Unit is combination of** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   (a) Control Storage  
   (b) Control and output unit  
   (c) Arithmetic Logic And Input Unit  
   (d) Arithmetic logic and control unit

   answer: d — Arithmetic logic and control unit  
   explanation: The CPU is made of the **Arithmetic Logic Unit (ALU)**, which does calculations and comparisons, and the **Control Unit (CU)**, which directs all operations (plus registers). Input and output units are outside the CPU.

13. **The control unit of a microprocessor-** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   (a) stores data in the memory  
   (b) accepts input data from keyboard  
   (c) performs arithmetic/logic function  
   (d) None of the above

   answer: d — None of the above  
   explanation: The book marks (c), but arithmetic and logic operations are done by the **ALU**, not the control unit. The **control unit** fetches and decodes instructions and sends control signals that direct the other parts of the computer. It does not store data in memory or accept keyboard input either, so the answer is **None of the above**.

## RAID & Storage Architecture (10)

1. **Which RAID level uses mirroring?** *[nipu bhai mcq 765]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 10

   answer: b — RAID 1  
   explanation: RAID 1 = Mirroring একই data দুইটি disk-এ রাখা হয়। Disk 1 → Data A Disk 2 → Data A একটি disk fail করলেও data অন্য disk-এ থাকে।

2. **Which RAID level uses block-level striping with distributed parity and can tolerate one disk failure?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: c — RAID 5  
   explanation: RAID level 5 uses block-level striping with distributed parity. RAID 0: Stripped disk array without fault tolerance. RAID 1: Mirroring and Duplexing. RAID 10 (RAID 1+0): Combining Mirroring and Striping. RAID 5: Stripping with distributed parity. RAID 6: Stripping with double parity.

3. **What are the physical security measures in a data center to prevent data hacking?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   (a) Encryption and Firewall  
   (b) Data backup and RAID configuration  
   (c) Antivirus and Password policy  
   (d) Fingerprint-based access control and CCTV surveillance

   answer: d — Fingerprint-based access control and CCTV surveillance  
   explanation: ## Combined Bank — Senior Officer (IT)-(10225) — 22.05.2026

4. **What is RAID 10?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) A combination of RAID 0 and RAID 1 (Striping + Mirroring)  
   (b) A combination of RAID I and RAID 5  
   (c) A single disk storage technology  
   (d) A backup software system

   answer: a — A combination of RAID 0 and RAID 1 (Striping + Mirroring)  
   explanation: RAID 0: Stripped disk array without fault tolerance. RAID 1: Mirroring and Duplexing. RAID 10 (RAID 1+0): Combining Mirroring and Striping. RAID 5: Stripping with parity. RAID 6: Stripping with double parity.

5. **Which of the following is the RAID configuration for achieving the highest-speed disk access at the cost of reliability?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: a — RAID 0  
   explanation:

   - **RAID 0:** data is striped across disks with no redundancy → maximum speed, but one disk failure loses everything (low reliability).
   - **RAID 1:** mirroring → high reliability, speed not maximum.
   - **RAID 5:** striping with parity → balances speed and reliability.
   - **RAID 6:** striping with double parity → more reliable but slower than RAID 0.

   So RAID 0 = fastest, no redundancy.

6. **Which of the following RAID levels allows data recovery if one disk fails?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

   answer: b — RAID 1  
   explanation: RAID systems provide **data redundancy**:

   - **RAID 0** → striping only, no redundancy
   - **RAID 1** → mirroring (two copies), can recover if one disk fails
   - **RAID 5** → distributed parity, can also recover if one disk fails
   - **RAID 6** → double parity, can survive two disk failures

   The book picks RAID 1, the classic mirroring answer. Strictly, RAID 5 and RAID 6 also survive a single disk failure, so the question only makes sense as "which is the mirroring level".

7. **Which of the following correctly describes RAID 5?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Bit-level striping with a dedicated parity disk  
   (b) Block-level striping with a dedicated parity disk  
   (c) Block-level striping with distributed parity disks  
   (d) Byte-level striping with a dedicated parity disk

   answer: c — Block-level striping with distributed parity disks  
   explanation: RAID 5 improves both performance and fault tolerance:

   - **Block-level striping:** data is divided into blocks and spread across multiple disks.
   - **Distributed parity:** parity information is spread across all disks, not kept on one disk.
   - If one disk fails, its data can be rebuilt from the parity on the other disks.

   Bit-level with dedicated parity is RAID 2/3-style, byte-level with dedicated parity is RAID 3, and block-level with a dedicated parity disk is RAID 4.

8. **Why is RAID used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*  
   (a) Improve performance  
   (b) Reduce cost  
   (c) Both a & b  
   (d) none

   answer: c — Both a & b  
   explanation: RAID (originally *Redundant Array of Inexpensive Disks*, now *Independent Disks*) joins many cheap disks into one logical drive. Striping data across the disks lets them work in parallel, which improves performance, and using many low-cost disks instead of one big expensive disk reduces cost. Most RAID levels also add reliability through mirroring or parity.

9. **What is the name of the RAID shown below?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*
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

10. **Why is RAID used in database storage?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   (a) Improve performance  
   (b) Reduce Cost  
   (c) Both a & b  
   (d) None

   answer: c — Both a & b  
   explanation: RAID (Redundant Array of Inexpensive/Independent Disks) combines several cheap disks into one logical unit. Striping across disks increases speed (performance), redundancy increases reliability, and using many inexpensive disks instead of one large expensive disk keeps the cost low. So it serves both (a) and (b).

## Intel 8085 & 8086 Microprocessors (8)

1. **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) 8-bit  
   (b) 16-bit  
   (c) 20-bit  
   (d) 32-bit

   answer: c — 20-bit  
   explanation: The 8086 has a 20-bit external address bus, which is why it can address 2^20 = 1 MB of memory. Its data bus is 16 bits wide.

2. **8085 microprocessor has ______ hardware interrupts.** *[nipu bhai mcq 751]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: The 8085 has five hardware interrupt pins: TRAP, RST 7.5, RST 6.5, RST 5.5 and INTR. (Its software interrupts, RST 0 to RST 7, are separate from these.)

3. **The 8086 microprocessor is a:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) 4-bit processor  
   (b) 8-bit processor  
   (c) 16-bit processor  
   (d) 32-bit processor

   answer: c — 16-bit processor  
   explanation: The 8086 microprocessor developed by Intel is a 16-bit microprocessor. ▪ It has a 16-bit ALU (Arithmetic Logic Unit) ▪ It can process 16 bits of data at a time ▪ It has a 20-bit address bus ▪ It can address up to 1 MB (2²⁰ bytes) of memory.

4. **Intel 8085 microprocessor is a ______ bit microprocessor.** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) 8  
   (b) 16  
   (c) 32  
   (d) 64

   answer: a — 8  
   explanation: The Intel 8085 is an 8-bit microprocessor because: It processes 8 bits of data at a time. Its data bus width is 8 bits.

5. **Which of the following is used to transfer an instruction from 8086 to 8087?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) INT 3  
   (b) JMP  
   (c) LOCK  
   (d) ESC

   answer: d — ESC  
   explanation: • The 8087 is a Math Coprocessor (NPX) designed to work alongside the 8086 microprocessor. • The \*\*ESC (Escape)\*\* instruction is used by the 8086 to pass instructions and data operands to the 8087 coprocessor for floating-point calculations.

6. **How many address lines are multiplexed with the data lines in Intel 8086?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 8  
   (b) 32  
   (c) 64  
   (d) 16

   answer: a — 8  
   explanation: The book keys 8 address lines. NOTE: that figure belongs to the 8085, where AD0–AD7 are multiplexed with the data bus; in the 8086 the lower sixteen lines AD0–AD15 are the multiplexed ones, so the key should be checked against the original paper.

7. **Calculate the physical address in 8086 with segment and offset addresses 2000H and 0020H, respectively:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 200200H  
   (b) 20020H x 16  
   (c) 20020H  
   (d) 20020H + 0020H

   answer: c — 20020H  
   explanation: The 8086 forms a physical address as segment × 16 + offset, that is 2000H × 10H + 0020H = 20000H + 0020H = 20020H.

8. **After RESET, 8086 starts from memory location:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) FFFF0H  
   (b) 0FFFFH  
   (c) 00000H  
   (d) 00001H

   answer: a — FFFF0H  
   explanation: On reset the 8086 sets CS = FFFFH and IP = 0000H, so the first instruction is fetched from physical address FFFF0H — where the boot ROM places a jump to the startup code.

## Interrupts & I/O (8)

1. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 nipu bhai mcq 582]*  
   (a) Power failure  
   (b) Division by zero  
   (c) LO completion  
   (d) Memory parity error

   answer: b — Division by zero  
   explanation: Division by zero is an internal interrupt (a trap) raised by the CPU while executing an instruction. Power failure, I/O completion and memory parity errors come from outside the processor.

2. **The register that stores all interrupt requests is :** *[nipu bhai mcq 752]*  
   (a) Interrupt mask register  
   (b) Interrupt service register  
   (c) Interrupt request register  
   (d) Status register

   answer: c — Interrupt request register  
   explanation: The interrupt request register holds the pending interrupt requests as they arrive. The mask register decides which of them are allowed through, and the service register records which one is currently being served.

3. **Direct Memory Access allows:** *[49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) CPU to execute instructions while I/O transfers data directly to memory  
   (b) Only CPU controlled data transfer  
   (c) memory to execute instructions independently  
   (d) Reducing cache hi Sequential

   answer: a — CPU to execute instructions while I/O transfers data directly to memory  
   explanation: DMA improves the efficiency of data transfers, as the CPU is not involved in the data transfer process. DMA is particularly useful for high-speed data transfer between memory and peripherals such as disk drives, graphics cards, and network cards.

4. **Interrupt-driven I/O is preferred over polling because it:** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) reduces CPU idle time  
   (b) is slower  
   (c) uses more memory  
   (d) requires fewer devices

   answer: a — reduces CPU idle time  
   explanation: In interrupt-driven I/O, the CPU continues doing other tasks and the device interrupts the CPU only when it needs attention. In polling, the CPU repeatedly checks the device status, which wastes CPU time.

5. **Which of the following is classified as an internal interrupt?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) Interrupt caused by abnormal power condition  
   (b) Interrupt caused by performing a divide-by-zero operation  
   (c) Interrupt caused by completion of I/O  
   (d) Interrupt caused by memory parity error

   answer: b — Interrupt caused by performing a divide-by-zero operation  
   explanation: Interrupts are of two kinds:

   - **Internal interrupts (exceptions/traps):** caused by the running program itself, e.g. divide-by-zero, invalid opcode, overflow.
   - **External interrupts:** caused by events outside the CPU's current instruction, e.g. I/O completion, abnormal power condition, memory parity error.

   So the divide-by-zero interrupt is the internal one.

6. **A printer prints 400 characters per second. The printer uses interrupt-driven I/O and each character printed requires an interrupt that takes 50 microseconds. What percentage of the CPU is available to do other work during printing? (Other overheads may be ignored.)** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) 98%  
   (b) 96%  
   (c) 4%  
   (d) 2%

   answer: a — 98%  
   explanation: Each printed character triggers one interrupt, so there are 400 interrupts per second.

   - CPU time used per second = 400 × 50 μs = 20,000 μs = 0.02 s → **2%**
   - Free CPU time = 100% − 2% = **98%**

   (2% is the time *used* by the interrupts, not the time left free.)

7. **Which of the following is classified as an internal interrupt?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   (a) Power failure  
   (b) Division by zero  
   (c) I/O completion  
   (d) Memory parity error

   answer: b — Division by zero  
   explanation: Internal interrupts occur because of the program the CPU is executing.

   **Examples:** divide by zero, overflow, illegal instruction.

   Power failure, I/O completion and memory parity error come from outside the running program, so they are external interrupts.

8. **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) Reference  
   (b) Pointer  
   (c) Double pointer  
   (d) DMA

   answer: d — DMA  
   explanation: **DMA (Direct Memory Access)** lets a device transfer data straight to or from main memory without the CPU copying each byte, so it is the fastest way to move blocks of data.

   Reference, pointer and double-pointer access are programming-level ways of reaching data; a double pointer is even slower because it needs an extra memory lookup.

## Bus Architecture & Interfaces (6)

1. **Intel 8086 (16-bit) microprocessor has a —— bit address bus.** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) 8  
   (b) 16  
   (c) 20  
   (d) 32

   answer: c — 20  
   explanation: Intel 8086 is a 16 bit microprocessor has a 20 bit address line, 16 bit external data bus. The address bus is used by the CPU to tell memory: "I want to access this particular memory location." The more address bits a processor has, the more memory locations it can identify. The Intel 8086 is a 16-bit processor, but its address bus is 20 bits. With 20 address bits, it can address: 220 = 1 MB of memory.

2. **A 16-bit address bus can address a maximum of KB memory.** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) 16  
   (b) 32  
   (c) 64  
   (d) 128

   answer: c — 64  
   explanation: A 16-bit address bus can generate 2¹⁶ = 65,536 unique addresses. If each address stores 1 byte, then: 65,536 bytes = 64 KB

3. **What is the typical speed of USB version 3.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) 4.8 Gbits per second  
   (b) 610 MBps  
   (c) 6 Gbps  
   (d) Both a and b

   answer: d — Both a and b  
   explanation: USB 3.0 (SuperSpeed) has a signaling rate of 5 Gbit/s, usually quoted as about **4.8 Gbit/s**, which is roughly **600 MB/s**; so options (a) and (b) describe the same speed. USB 2.0 runs at 480 Mbit/s, so USB 3.0 is about ten times faster. 6 Gbps is the speed of SATA III, not USB 3.0.

4. **A single communication system that transfers and connects the data between major components inside a computer is** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   (a) Address Bus  
   (b) Data Bus  
   (c) System Bus  
   (d) Control Bus

   answer: c — System Bus  
   explanation: The book marks (b), but the **system bus** is the single bus that connects the major components of a computer (CPU, memory, I/O). It combines a data bus (carries the data), an address bus (says where the data goes) and a control bus (carries control signals). The data bus is only one part of it.

5. **Which bus is used to connect the monitor to the CPU?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   (a) PCI bus  
   (b) STE bus  
   (c) Memory bus  
   (d) SCSI bus

   answer: a — PCI bus  
   explanation: The book marks (d), but SCSI is an interface for disks, tape drives and scanners, not for displays. The monitor is driven by a video/graphics card, and that card sits on the **PCI bus** (later AGP/PCI Express), which links it to the CPU. The memory bus connects RAM to the memory controller, and STE is an old industrial expansion bus.

6. **What does the term SCSI stand for?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Small Computer Software Interface  
   (b) Small Computer System Interface  
   (c) Small Computer Storage Interface  
   (d) Small Computer Storage Interface

   answer: b — Small Computer System Interface  
   explanation: **SCSI** (pronounced "scuzzy") stands for **Small Computer System Interface**. It is a set of standards for connecting and transferring data between computers and devices such as hard disks, tape drives and scanners.

## Addressing Modes & Instruction Formats (4)

1. **Which of the following is not a form of memory ?** *[nipu bhai mcq 750]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Both (a) and (b)

   answer: c — Instruction opcode  
   explanation: An instruction opcode is just the bit pattern that says which operation to perform — it is data, not a storage device. The instruction cache and the instruction register are both forms of memory.

2. **Which one is not an addressing mode?** *[49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Sequential

   answer: d — Sequential  
   explanation: An Addressing Mode defines the rules or methods used to determine the effective address of an operand (data) within an instruction. ▪ (a) Immediate: The actual value or data is included directly within the instruction itself, so no memory access is required. (MOV A, 5) ▪ (b) Direct: The exact memory address of the operand is specified directly in the instruction. ▪ (c) Indirect: The instruction contains an address that points to another memory location, which finally holds the actual data (acts like a pointer). \*\*Why option (d) is correct:\*\* ▪ Sequential is not a valid addressing mode in computer systems. Sequential execution simply means executing program lines one after another in order, but it does not represent a technique to fetch or locate data operands.

3. **Which is the immediate addressing mode in 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954]*  
   (a) MOV AX, BX  
   (b) MOV AX, [BX]  
   (c) MOV AX, 1000  
   (d) MOV AX, [BX+1000]

   answer: c — MOV AX, 1000  
   explanation:

   - `MOV AX, 1000` is **immediate addressing**: the data (1000) is given directly in the instruction.
   - `MOV AX, BX` is **register addressing**, because both operands are registers.
   - `MOV AX, [BX]` is **register indirect addressing**, because the address of the data is in a register.
   - `MOV AX, [BX+1000]` is **based (register relative) addressing**, because it adds a displacement to a base register.

4. **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   (a) MOV AX, BX  
   (b) MOV AX, [BX]  
   (c) MOV AX, 1000  
   (d) MOV AX, [BX+1000]

   answer: c — MOV AX, 1000  
   explanation: In immediate addressing the data itself is written in the instruction. `MOV AX, 1000` puts the constant 1000 directly into AX.

   - `MOV AX, BX` is register addressing.
   - `MOV AX, [BX]` is register indirect addressing.
   - `MOV AX, [BX+1000]` is based (register relative) addressing.

## Secondary Storage (HDD & Disk Organization) (3)

1. **Which of the following is major part of time taken when accessing data on the disk?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583]*  
   (a) Settle time  
   (b) Rotational delay  
   (c) Waiting time  
   (d) Seek time

   answer: d — Seek time  
   explanation: Seek time - moving the head to the right cylinder - is the largest part of a disk access, which is why disk scheduling algorithms try to shorten it.

2. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) They don't have actuator arms  
   (b) They use fast Electronic Memory  
   (c) They do not use 0/1 as a data storage unit which is prone to crash  
   (d) All of the above statements are true

   answer: a — They don't have actuator arms  
   explanation: SSDs are more durable than HDDs in harsh environments because they have **no moving parts** such as spinning platters and actuator arms. So they withstand drops, shocks, vibration, extreme temperatures and magnetic fields better than HDDs. Fast electronic memory explains their speed, not their durability, and every storage device stores data as 0s and 1s, so (c) is false. Almost all SSDs today use NAND flash memory, which is non-volatile: it keeps data even when power is removed.

3. **Which of the following is the major part of the time taken when accessing data on the disk?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) Settle time  
   (b) Rotational delay  
   (c) Waiting time  
   (d) Seek time

   answer: d — Seek time  
   explanation: **Seek time** is the time the read/write head takes to move to the track where the data is stored. Moving the mechanical arm is the slowest step, so seek time is usually the largest part of disk access time, larger than the rotational delay (waiting for the sector to spin under the head).

## Parallel Processing & Pipelining (2)

1. **Which of the following is a computer architecture in which a processor executes the same instruction on multiple data?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) MIMD  
   (b) MISD  
   (c) SIMD  
   (d) SISD

   answer: c — SIMD  
   explanation: This is **SIMD = Single Instruction, Multiple Data** (examples: graphics processing, vector processing).

   Flynn's classification:

   - SISD → single instruction, single data
   - SIMD → single instruction, multiple data
   - MISD → multiple instruction, single data
   - MIMD → multiple instruction, multiple data

2. **Which of the following is a computer architecture where multiple instruction stages execute in parallel by slightly offsetting the execution of different instructions?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) Multicore  
   (b) Pipeline  
   (c) RISC  
   (d) VLIW

   answer: b — Pipeline  
   explanation: **Pipelining** splits instruction execution into stages (fetch, decode, execute, …) and overlaps them: while one instruction is being executed, the next is decoded and the one after is fetched, like an assembly line. This increases instruction throughput.

   Multicore uses several whole processors; VLIW packs several operations into one long instruction.

## Assembly Language & Machine Code (1)

1. **Consider the following program fragment in assembly language. After completing the loop, what are the values of the ax and cx registers?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 938]*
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
