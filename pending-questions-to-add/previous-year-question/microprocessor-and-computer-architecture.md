<!-- TOC START -->
**Table of Contents** — 8 subtopics · 33 questions

MCQ **previous-year questions** for **Microprocessor & Computer Architecture**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Memory Hierarchy (8)](#memory-hierarchy-8)
- [Intel 8085 & 8086 Microprocessors (8)](#intel-8085--8086-microprocessors-8)
- [RAID & Storage Architecture (4)](#raid--storage-architecture-4)
- [Interrupts & I/O (4)](#interrupts--io-4)
- [CPU & Registers (4)](#cpu--registers-4)
- [Addressing Modes & Instruction Formats (2)](#addressing-modes--instruction-formats-2)
- [Bus Architecture & Interfaces (2)](#bus-architecture--interfaces-2)
- [Secondary Storage (HDD & Disk Organization) (1)](#secondary-storage-hdd--disk-organization-1)

<!-- TOC END -->

---

## Memory Hierarchy (8)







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

## RAID & Storage Architecture (4)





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

## Interrupts & I/O (4)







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

## CPU & Registers (4)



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

## Addressing Modes & Instruction Formats (2)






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

## Bus Architecture & Interfaces (2)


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

## Secondary Storage (HDD & Disk Organization) (1)







1. **Which of the following is major part of time taken when accessing data on the disk?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583]*  
   (a) Settle time  
   (b) Rotational delay  
   (c) Waiting time  
   (d) Seek time

   answer: d — Seek time  
   explanation: Seek time - moving the head to the right cylinder - is the largest part of a disk access, which is why disk scheduling algorithms try to shorten it.
