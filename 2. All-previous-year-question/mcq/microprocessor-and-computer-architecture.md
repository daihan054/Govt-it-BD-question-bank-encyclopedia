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

2. **Communication between processors using a common system bus and common memory takes place in ______** *[nipu bhai mcq 278], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) loosely coupled system  
   (b) tightly coupled system  
   (c) tightly and loosely coupled system  
   (d) none of the mentioned

3. **During which specific CPU operational phase does the Program Counter (PC) copy its contents over to the Memory Address Register (MAR)?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Execution Cycle  
   (b) Fetch Cycle  
   (c) Decode Cycle  
   (d) Reset Sequence

4. **Which of the following devices is NOT a computer peripheral?** *[Officer (IT) 2026 nipu bhai mcq 264]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

5. **Context switching occurs in:** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) Compiler  
   (b) Memory  
   (c) CPU  
   (d) I/O device

6. **Which component is often referred to as the "brain" of the computer?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Hard Drive  
   (b) Central Processing Unit (CPU)  
   (c) RAM  
   (d) Power Supply Unit

7. **In a CPU, which of the following is a special register that contains the address of the next instruction to be fetched?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) Accumulator  
   (b) Index register  
   (c) Instruction register  
   (d) Program counter

8. **Von-Neumann architecture uses memory for data and instructions.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) separate  
   (b) same  
   (c) no  
   (d) None of the above

9. **Which of the following is not a main component of a CPU?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Control unit  
   (b) ALU  
   (c) Cache  
   (d) Registers

10. **The execution time (in sec) to execute $10^9$ instructions with CPI 2 and clock frequency = 1GHz is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 0.5  
   (b) 1  
   (c) 2  
   (d) 3

11. **Which of the following is temporary storage used to hold data that is used for arithmetic and logical operations and storing its results?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) ALU  
   (b) PC (Program counter)  
   (c) Accumulator  
   (d) IR (Instruction Register)

12. **______ are used to quickly accept, store and transfer data and instructions that are being used immediately by the CPU.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Graphics  
   (খ) RAMs  
   (গ) Caches  
   (ঘ) Registers

13. **Which feature is not applicable for memory mapped I/O?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Device registers can be accessed with any instructions  
   b) System memory address space is used up for ports  
   c) New instructions are required to access the device registers  
   d) Arithmetic and logical operation can be performed directly on data

14. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Memory address registers  
   b) Instruction register  
   c) Memory data stores  
   d) Program counter

15. **Which one is not the flag of the 8086 Microprocessor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Carry Flag  
   b) Parity Flag  
   c) Zero Flag  
   d) State Plag

16. **Which of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) 64-bit processor is more capable than a 32-bit processor because it can handle more data at once  
   (b) A Computer works with Hexa-Decimal number system  
   (c) A 32-bit system can access 232 memory addresses  
   (d) None of the above statements is false

17. **In a memory-mapped I/O system, which one is not present?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. LDA  
   B. IN  
   C. ADD  
   D. OUT

18. **Which is not pipeline hazard?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Resource hazard  
   b) Control hazard  
   c) Address hazard  
   d) Data hazard

19. **The processor reads an instruction from memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Interpret instruction  
   b) Fetch instruction  
   c) Read instruction  
   d) Fetch data

20. **Microprocessor reference that are available in the cache are called ________:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Cache hits  
   b) Cache line  
   c) Cache memory  
   d) All of these

21. **Microprocessor এর কোন অংশে ALU থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   A) Fetch unit  
   B) Control Unit  
   C) Processing Unit  
   D) Flags Unit

22. **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) Multiplication  
   B) Bitwise OR  
   C) Addition  
   D) Division

23. **Sequence Control Register আর কি নামে পরিচিত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 482], [nipu bhai mcq clouditorg exam]*  
   A) Program Counter  
   B) Instruction Counter  
   C) Sequence Register  
   D) Controlling Register

24. **Suppose, the operating clock frequency of a typical CPU is 700 MHz and the number of clocks required for execution of three different instruction types are 4, 8, and 10. If the corresponding appearance rate of the instructions are 30%, 60% and 10%, respectively, how many MIPS does this CPU perform?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   a) 10  
   b) 50  
   c) 70  
   d) 100

25. **A hardware device that is capable of executing a sequence of instructions is known as:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) CPU  
   B) ALU  
   C) CU  
   D) Processor

26. **Intel 8086 মাইক্রোপ্রসেসর কত বিট রেজিস্টার থাকে?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 14  
   D) 16

27. **START:MOV AX, BX একটি assembly language instruction এখানে MOV হলো-** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) লেবেল  
   B) সোর্স  
   C) Opcode  
   D) ডেস্টিনেশন

28. **Register circuit is not use in-** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Digital clocks  
   B) Components  
   C) RAM  
   D) Amplifier

29. **CPU fetches the instruction from memory according to value of-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) Program counter  
   B) status register  
   C) instruction register  
   D) program status word

30. **ALU stores the computed result immediately in** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   A) Memory Address registers  
   B) PC  
   C) General registers  
   D) Accumulator

31. **The word length of a computer is measured in-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Bytes  
   B) Millimeters  
   C) Metes  
   D) Bits

32. **Central Processing Unit is combination of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Control Storage  
   B) Control and output unit  
   C) Arithmetic Logic and Input Unit  
   D) Arithmetic logic and control unit

33. **The control unit of a microprocessor-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) Stores data in the memory  
   B) accepts input data from keyboard  
   C) Performs arithmetic/logic function  
   D) None of the above

34. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS nipu bhai mcq 264]*  
   (a) Accumulator  
   (b) Flags  
   (c) Stack Pointer (SP)  
   (d) Program Counter (PC)

35. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Accumulator  
   (b) Flags  
   (c) SP  
   (d) PC

36. **The register SP in a microprocessor:** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) points to the first instruction  
   (b) Points to the top of the stack  
   (c) holds the base address of the memory  
   (d) Holds the I/O port address

### Bus Architecture & Interfaces (14)

1. **Which bus is primarily used to connect high-speed expansion devices such as GPUs?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SATA  
   B) USB  
   C) PCIe  
   D) IDE

2. **How many address lines are multiplexed with the data lines in Intel 8086?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 8  
   (b) 32  
   (c) 64  
   (d) 16

3. **The address bus flow in——** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Unidirectional  
   b) Bidirectional  
   c) Multidirectional  
   d) Circular

4. **What is the typical speed of USB version 3.0?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) 4.8G bits per second  
   (b) 610 Mbps  
   (c) 6Gbps  
   (d) Both a and b

5. **Communication path between a computer microprocessor and main memory is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) System bus  
   b) ISA bus  
   c) PCI bus  
   d) Local bus

6. **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) 8-bit  
   B) 16-bit  
   C) 20-bit  
   D) 32-bit

7. **What is the Address bit for an 8-bit Microprocessor?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) 4  
   B) 8  
   C) 16  
   D) None

8. **Physical connection between Microprocessor Memory and other parts is called-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)]*  
   A) Address bus  
   B) Data Bus  
   C) path  
   D) Hub

9. **USB stands for-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Universal Serial Bus  
   B) Universal Series Bus  
   C) Universal Serial Bits  
   D) Universal Series Bits

10. **A single communication system that transfers and connects the data between major components inside a computer is-** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Address Bus  
   B) Data Bus  
   C) System Bus  
   D) Control Bus

11. **Which bus used to connect the monitor to the CPU?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   A) PCI bus  
   B) STE bus  
   C) Memory bus  
   D) SCSI bus

12. **What does the term SCSI stand for?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Small Computer Software Interface  
   (b) Small Computer System Interface  
   (c) Small Computer Storage Interface  
   (d) Small Computer Storage Interface

13. **Intel 8086 (16-bit) microprocessor has a —— bit address bus.** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) 8  
   (b) 16  
   (c) 20  
   (d) 32

14. **A 16-bit address bus can address a maximum of KB memory.** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) 16  
   (b) 32  
   (c) 64  
   (d) 128

### Processor Generations & RISC vs CISC (10)

1. **Which of the following is NOT a feature of modern microprocessors?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) Multi-core architecture  
   (b) Cache memory support  
   (c) Parallel processing capability  
   (d) Mechanical storage of instructions

2. **Intel 4004, the first microprocessor (introduced in 1971), was a:** *[nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) 4-bit processor  
   (b) 8-bit processor  
   (c) 16-bit processor  
   (d) 32-bit processor

3. **Which of the following is a computer architecture in which a processor executes the same instruction on multiple data?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) MIMD  
   (b) MISD  
   (c) SIMD  
   (d) SISD

4. **How many core/threads does the Intel Core i7-9700K processor have?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [nipu bhai mcq 236], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 939]*  
   (a) 6/12  
   (b) 4/8  
   (c) 8/8  
   (d) 8/16

5. **Ice Lake CPU is intel’s code name for the processor of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) 11^{\text{th}} generation  
   b) 8^{\text{th}} generation  
   c) 9^{\text{th}} generation  
   d) 10^{\text{th}} generation

6. **In core i7-8650U processor, here U means:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Ultra low power  
   b) Ultra high power  
   c) Upgrade version  
   d) Upgrade processor

7. **Which one is the 7$^{th}$ Generation intel processor?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   A) Intel core i7-9850HL  
   B) Intel core i5-7200U  
   C) Intel core i5-9400H  
   D) Intel core i9-10900K

8. **Compared to CISC and RISC, processors (at the same clock) are -----** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   A) Faster  
   B) slower  
   C) similar  
   D) undefined

9. **At the same clock speed compared to CISC, RISC processor works ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*  
   a. faster  
   b. Slower  
   c. at same speed  
   d. none

10. **Intel 8085 microprocessor is a ______ bit microprocessor.** *[49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) 8  
   (b) 16  
   (c) 32  
   (d) 64

## Memory Hierarchy (56)

1. **Which memory type is commonly used in servers to detect and correct memory errors?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SRAM  
   B) SDRAM  
   C) ECC RAM  
   D) VRAM

2. **Which of the following is the fastest storage location?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) L2 cache  
   (b) CPU register  
   (c) RAM  
   (d) Hard disk

3. **Which cache mapping technique allows a main-memory block to be placed in any cache line?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 766]*  
   (a) Direct mapping  
   (b) Set-associative mapping  
   (c) Fully associative map  
   (d) Fixed mapping

4. **Which type of memory is generally the fastest among the following?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Hard disk  
   (b) RAM  
   (c) L3 cache  
   (d) CPU registers

5. **The dirty bit(D) is set, before which operation is carried out** *[nipu bhai mcq 274], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) write  
   (b) read  
   (c) initialization  
   (d) none of the mentioned

6. **Which type of memory is commonly used to store firmware such as the BIOS?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 nipu bhai mcq 243], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

7. **Which of the following memories is the fastest?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Hard Disk  
   (b) RAM  
   (c) Register  
   (d) Cache

8. **Which storage device generally provides the fastest data access?** *[Officer (IT) 2026 nipu bhai mcq 243], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) DVD  
   (b) HDD  
   (c) SSD  
   (d) USB Flash Drive

9. **The memory that is allocated for any object is** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Cache  
   (b) HDD  
   (c) ROM  
   (d) RAM

10. **Which storage has fastest access speed?** *[Officer (IT) 2026 nipu bhai mcq 264], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) HDD  
   (b) SSD  
   (c) Cache  
   (d) DVD

11. **Which of the following is a type of memory that retains its contents even when the power is turned off?** *[Officer (IT) 2026 nipu bhai mcq 265], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) RAM  
   (b) ROM  
   (c) Cache memory  
   (d) Register

12. **Which of the following is the technique that minimizes the number of write operations to main memory by updating data only in the cache memory and writing to main memory later?** *[Senior Officer (IT) 2025 nipu bhai mcq 581], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) Overlay  
   (b) Write back  
   (c) Write protected  
   (d) Write through

13. **Which of the following is an appropriate CPU operation associated with cache memory?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

14. **Which of the following statements about SRAM and DRAM is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) SRAM consumes less power than DRAM while idle  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

15. **Which of the following statements about flash memory is correct?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 266], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) Its content can be erased electrically in blocks.  
   (b) It requires periodic rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache.  
   (d) Its entire content is erased by ultraviolet light.

16. **Which of the following is an appropriate CPU operation associated with cache memory? [ Cache memory-এর সাথে সম্পর্কিত CPU-এর কোন অপারেশনটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 213]]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

17. **Which of the following statements about SRAM and DRAM is correct? [ SRAM এবং DRAM সম্পর্কে নিচের কোন বক্তব্যটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 214]]*  
   (a) DRAM requires more power than SRAM  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

18. **Which of the following statements about flash memory is correct? [ Flash memory সম্পর্কে নিচের কোন বক্তব্যটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 215]]*  
   (a) Its content can be erased electrically in blocks  
   (b) It requires periodin rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache  
   (d) Its entire content is erased by ultraviolet light

19. **____ mapping is not a useful cache mapping technique.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) Direct  
   (b) Set associative  
   (c) Fully associative  
   (d) Random

20. **Considering computer memory speed, which one is correct order from highest to lowest?** *[Combined Bank Officer (IT) 04.10.2024 compact it 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) RAM>Cache>Register SSD HDD  
   (b) Cache RAM>SSD>HDD>Register  
   (c) RAM>SSD>Cache>HDD>Register  
   (d) Register>Cache>RAM>SSD HDD

21. **Out of all the following, which one isn't a form of memory?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) translation lookaside buffer  
   (b) instruction opcode  
   (c) instruction register  
   (d) instruction cachenss

22. **An increase in a computer's RAM leads to a typical improvement in performance because:** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 583], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

23. **An increase in a computer’s RAM leads to a typical improvement in performance because—[ RAM বাড়ালে সাধারণত পারফরম্যান্স কেন বাড়ে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 501]]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

24. **Considering computer memory speed, which one is correct order from highest to lowest?[ কম্পিউটার মেমোরির গতির দিক থেকে (speed) সর্বোচ্চ থেকে সর্বনিম্ন কোন ক্রমটি সঠিক? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 499]]*  
   (a) RAM > Cache > SSD > HDD  
   (b) Cache > RAM > SSD > HDD  
   (c) RAM > SSD > Cache > HDD  
   (d) Cache > RAM > HDD > SSD

25. **Cache মেমোরি কি? Cache মেমোরি কম্পিউটারের কোন অংশে আছে? Cache মেমোরি ছোটো হলে অসুবিধা কি?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 476]]*

26. **a) নিম্নোক্ত মেমোরিগুলোকে গতির দ্রুততার ভিত্তিতে ক্রমানুসারে সাজিয়ে লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*

27. **Which among the following is the fastest memory in a computer that holds information?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) RAM

28. **Which mode of memory access is the fastest?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) Reference  
   (খ) Pointer  
   (গ) Double pointer  
   (ঘ) DMA

29. **Which of the following causes the average memory access time to increase in a memory system with cache memory?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Reduction of access time to cache memory  
   b) Decrease in hit ratio  
   c) Reduction of miss penalty  
   d) Decrease in miss ratio

30. **Which of the following is not a nonvolatile storage device?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Memory Stick  
   b) Hard Disk  
   c) Random Access Memory  
   d) NVRAM

31. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) They don't have actuator arms  
   (b) They use fast electronics Memory  
   (c) They do not use 0/1 as data storage unit which is prone to crash  
   (d) All of the above statements are true

32. **The term LPDDR means-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) Low-Power Discrete Data Rate  
   (b) Low-processing Double Data Rate  
   (c) Low-Programmable Double Data Rate  
   (d) None of the above

33. **Which one of the following statements is true?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) Cache memory is a small amount of memory which is a part of the Random-Access memory  
   (b) Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  
   (c) Cache Memory is cheaper memory  
   (d) All of the above statements are true

34. **In a two-level memory hierarchy, the access time of the memory is 12 nanoseconds, and the access time of the main memory is 1.5 microseconds. The hit ratio is 0.98. What is the average access time of the two-level memory system?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 937]*  
   (a) 13.5 nsec  
   (b) 42 nsec  
   (c) 7.56 nsec  
   (d) 76 nsec

35. **Which of the following uses the flip-flop circuit in a memory cell?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. DRAM  
   b. EEPROM  
   c. SDRAM  
   d. SRAM

36. **কোন বৈশিষ্ট্যের কারণে RAM স্থায়ী স্মৃতি-স্টোরেজ হিসেবে ব্যবহার অনুপযোগী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. Too Slow  
   B. Unreliable  
   C. Volatility  
   D. Too Bulky

37. **নিচের কোনটি সবচেয়ে দ্রুত Data transfer করতে পারে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) RAM  
   B) Hard disk  
   C) CD ROM  
   D) Cache Memory

38. **Arithmetic and Logical operation এর ডাটা কাজের সময় কোথায় রাখা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Arithmetic Register  
   B) Accumulator  
   C) Logical Register  
   D) Controller

39. **Main Memory কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 482], [nipu bhai mcq clouditorg exam]*  
   A) RAM  
   B) ROM  
   C) HDD  
   D) Floppy

40. **Which factor is not affecting the processing speed of a computer system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) Cache memory  
   B) Clock speed  
   C) Monitor  
   D) RAM

41. **There is a RAM issue on a PC/laptop. Which of the following symptom(s) might be an indication of RAM issue?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   a) PC frequently freezes, reboots  
   b) Wrong BIOS time  
   c) Function keys are not working properly  
   d) All of them

42. **A solid-state drive (SSD) is a newer, faster type of device that stores data on instantly-accessible ________.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) Ultra Magnetic Chip  
   b) Integrated Circuit  
   c) Random Access Memory  
   d) High Bandwidth memory

43. **Which of the following memory devices is not reprogrammable?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   a) Flash memory  
   b) ROM  
   c) EPROM  
   d) EEPROM

44. **Which one can be used for read only?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) RAM  
   B) ROM  
   C) Both A & B  
   D) None

45. **Which one can be used for read?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 237]*  
   (a) RAM  
   (b) ROM  
   (c) Both a & b  
   (d) none

46. **Which memory is called as primary memory?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) Hard Disk  
   B) Pen Drive  
   C) Rom  
   D) RAM

47. **Which unit holds data permanently?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Input unit  
   B) Secondary storage unit  
   C) Output unit  
   D) Primary Memory unit

48. **Magnetic tape can serve as—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Secondary storage media  
   B) Output media  
   C) Input media  
   D) All of them

49. **Which is the faster memory?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   a. RAM  
   b. Secondary memory  
   c. DRAM  
   d. Cache

50. **Which of the following terms is the most closely related to main memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank (IT) 2016 nipu bhai mcq 237], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047], [nipu bhai mcq 719]*  
   A) Non-volatile  
   B) Permanent  
   C) Control unit  
   D) Temporary

51. **Which of the following is internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Disks  
   B) Pen Drives  
   C) RAM  
   D) CDs

52. **Which of the following memories needs refreshing?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) SRAM  
   B) DRAM  
   C) ROM  
   D) All of them

53. **Which type of ROM is used in pen drive?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) Mask ROM  
   (b) EPROM  
   (c) CD ROM  
   (d) EEPROM

54. **A RAM chip is labeled as "2M x 16". What is the word size of the RAM?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) 2 Bytes  
   (b) 16 Bytes  
   (c) 2x16MB  
   (d) 8 Bits

55. **Cache hit rate = 80%; cache access time = 5 ns; memory access time = 50 ns. Effective access time (ns) is:** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   (a) 15  
   (b) 45  
   (c) 50  
   (d) 55

56. **The Principle of Locality in memory systems helps to:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) reduce CPU clock cycles  
   (b) Improve cache performance  
   (c) increase instruction length  
   (d) Reduce I/O latency

## RAID & Storage Architecture (16)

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

3. **Which RAID level uses block-level striping with distributed parity and can tolerate one disk failure?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

4. **What is RAID 10?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) A combination of RAID 0 and RAID 1 (Striping + Mirroring)  
   (b) A combination of RAID I and RAID 5  
   (c) A single disk storage technology  
   (d) A backup software system

5. **Which of the following in the RAID configuration for achieving the highest-speed disk access at the cost I reliability?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID S  
   (d) RAID 6

6. **Which of the following RAID levels allows data recovery if one disk fails?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

7. **Which of the following correctly describes RAID 5?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 365], [nipu bhai mcq 374], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Bit-level striping with a dedicated parity disk  
   (b) Block-level striping with a dedicated parity disk  
   (c) Block-level striping with distributed parity disks  
   (d) Byte-level striping with a dedicated parity disk

8. **Which of the following in the RAID configuration for achieving the highest-speed disk access at the cost of reliability? [ নিচের কোন RAID configuration সবচেয়ে বেশি disk access speed প্রদান করে, তবে Reliability( নির্ভরযোগ্যতা) কম থাকে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 213]]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

9. **Which of the following RAID levels allows data recovery if one disk fails? [ নিচের কোন RAID level এ এক ডিস্ক ব্যর্থ হলে ডাটা পুনরুদ্ধার সম্ভব?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 214]]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 6  
   (d) RAID 5

10. **Which of the following correctly describes RAID 5? [ নিচের কোনটি RAID 5-এর সঠিক বর্ণনা?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 217]]*  
   (a) Disk striping without parity  
   (b) Block-level striping with a dedicated parity disk  
   (c) Block-level striping with distributed parity disks  
   (d) Mirroring without parity

11. **Which RAID level creates a mirror of all disks for storing data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) RAID Level 0  
   b) RAID Level 1  
   c) RAID Level 2  
   d) RAID Level 3

12. **The fastest read/write time and most efficient data storage of any disk array type is:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a) RAID-0  
   b) RAID-1  
   c) RAID-2  
   d) RAID-3

13. **How does RAID provide data protection?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Using either data mirroring or parity  
   b) Using either data mirroring or striping  
   c) Using high quality disk drives  
   d) Using dedicated data protection hardware

14. **What is the name of below RAID?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)]*  
   a) RAID 0+1  
   b) RAID 1+0  
   c) RAID 01  
   d) RAID 10

15. **Why RAID is used in database storage?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
   a) Improve performance  
   b) Reduce Cost  
   c) Both a & b  
   d) None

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

## Secondary Storage (HDD & Disk Organization) (15)

1. **Which interface is primarily used to connect an internal HDD or SSD to the motherboard?** *[Officer (IT) 2026 nipu bhai mcq 244], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) USB  
   (b) HDMI  
   (c) SATA  
   (d) VGA

2. **Which are not performance characteristics of hard disk?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   A) data transfer time  
   B) response time  
   C) power consumption  
   D) shelf life

3. **A hard disk is divided into tracks which are further subdivided into ______** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Vectors  
   (b) Clusters  
   (c) Sectors  
   (d) None of the above

4. **Consider a magnetic disk packed with 32 surfaces. Each surface is divided into 128 tracks while 256 sectors per track. If the size of a sector is 1024 bytes, then what is the total capacity of the disk?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2³⁰ bytes  
   b) 2³³ bytes  
   c) 2²⁷ bytes  
   d) 2²⁰ bytes

5. **SSDs are more durable than HDDs in extreme and harsh environments because** *[Senior Officer (IT) 2021 nipu bhai mcq 243], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) They don't have actuator arms  
   (b) They use fast Electronic Memory  
   (c) They do not use 0/1 as a data storage unit which is prone to crash  
   (d) All of the above statements are true

6. **DVD এর চেয়ে বেশী Data store করা যায় কোনটিতে?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (a) CD Rom  
   (b) Floppy  
   (c) Blue Ray disk  
   (d) Red Ray disk

7. **Place where large amount of data is stored outside central processing unit is called** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Peripherals  
   B) Control unit  
   C) AI unit  
   D) Backing store

8. **Which of the following is major part of time taken when accessing data on the disk?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) Settle time  
   B) Rotational delay  
   C) Waiting time  
   D) Seek time

9. **Which technology is used in Compact disks?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Mechanical  
   B) Electrical  
   C) Electromagnetic  
   D) Laser

10. **Which of the following is a storage device?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Tape  
   B) Hard Disk  
   C) Floppy Disk  
   D) All of them

11. **What does the disk drive of computer do?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Rotate the Disk  
   B) Read the disk  
   C) Load a program form the disk into the memory  
   D) Both B and C

12. **Which of the items below are considered removable storage media?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) Removable hard disk cartridges  
   B) (Magneto-optical) disk  
   C) Flexible disks cartridges  
   D) All of them

13. **Before a disk can be used to store data, it must be-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) Formatted  
   B) Reformatted  
   C) Addressed  
   D) None

14. **A hard disk is divided into tracks which are further subdivided into ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Clusters  
   b. Sectors  
   c. Vectors  
   d. Heads

15. **Garbage collection is required in SSD, because:** *[49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) SSD cells must be erased before being written  
   (b) SSDs cannot store large files  
   (c) SSDs do not support random access  
   (d) it reduces read latency

## Assembly Language & Machine Code (6)

1. **MOV AX, BX:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) copies content of AX to BX  
   (b) copies content of BX to AX  
   (c) erases content of both AX and BX  
   (d) is a wrong instruction

2. **In which addressing mode, the effective address of the operand is generated by adding a constant value to the contents of the register?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [nipu bhai mcq 254]*  
   a) Absolute mode  
   b) Indirect mode  
   c) Immediate mode  
   d) Index mode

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

5. **Which is the immediate addressing mode in an 8086 microprocessor?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 986]*  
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

6. **What is the difference between mnemonic codes & machine codes?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Machine codes are in shorthand English & Mnemonic codes are high level language  
   b. Machine codes are in Binary & Mnemonic codes are in shorthand English  
   c. Mnemonic codes are in Binary & Machine codes are in shorthand English  
   d. There is no difference

## Interrupts & I/O (6)

1. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 nipu bhai mcq 582], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   (a) Power failure  
   (b) Division by zero  
   (c) LO completion  
   (d) Memory parity error

2. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) Interrupt caused by abnormal power condition  
   (b) Interrupt caused by performing a divide-by-zero operation  
   (c) Interrupt caused by completion of IO  
   (d) Interrupt caused by memory parity error

3. **A printer prints 400 characters per second. The printer uses interrupt-driven I/O and each character printed requires an interrupt that takes 50 microseconds. What percentage of the printer's CPU is available to do other work during printing? (Other overheads may be ignored.)** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 265], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 873]*  
   (a) 98%  
   (b) 96%  
   (c) 4%  
   (d) 2%

4. **Which mode in 8255 PPI allows handshake I/O?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) Mode-0  
   (b) Mode-1  
   (c) Mode-2  
   (d) None of the above

5. **Direct Memory Access allows:** *[49th Special BCS nipu bhai mcq 570], [49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) CPU to execute instructions while I/O transfers data directly to memory  
   (b) Only CPU controlled data transfer  
   (c) memory to execute instructions independently  
   (d) Reducing cache hi Sequential

6. **Interrupt-driven I/O is preferred over polling because it:** *[49th Special BCS nipu bhai mcq 264], [49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) reduces CPU idle time  
   (b) is slower  
   (c) uses more memory  
   (d) requires fewer devices

## Intel 8085 & 8086 Microprocessors (3)

1. **Which of the following is used to transfer an instruction from 8086 to 8087?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) INT 3  
   (b) JMP  
   (c) LOCK  
   (d) ESC

2. **Calculate the physical address in 8086 with segment and offset addresses 2000H and 0020H, respectively:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 200200H  
   (b) 20020H x 16  
   (c) 20020H  
   (d) 20020H + 0020H

3. **After RESET, 8086 starts from memory location:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) FFFF0H  
   (b) 0FFFFH  
   (c) 00000H  
   (d) 00001H

## Addressing Modes & Instruction Formats (2)

1. **Explain the following addressing modes in the 8086 microprocessors:** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 225]]*  
   a. Direct Addressing  
   b. Immediate Addressing  
   c. Register Addressing Differentiate among them with examples.

2. **Which one is not an addressing mode?** *[49th Special BCS nipu bhai mcq 264], [49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Sequential

## Parallel Processing & Pipelining (2)

1. **Which of the following is a computer architecture where multiple instruction stages execute in parallel by slightly offsetting the execution of different instructions?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) Multicore  
   (b) Pipeline  
   (c) RISC  
   (d) VLIW

2. **Which of the following is a computer architecture where multiple instructions execute in parallel by slightly offsetting the execution of different instructions? [ নিচের কোন কম্পিউটার আর্কিটেকচারে একাধিক instruction parallelভাবে execute হয়, কিন্তু execution কিছুটা offset (অল্প সময়ের ব্যবধান) দিয়ে হয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 215]]*  
   (a) RISC  
   (b) Pipeline  
   (c) VLIW  
   (d) Von Neumann Architecture
