<!-- TOC START -->
**Table of Contents** — 10 subtopics · 332 questions

MCQ **practice questions** for **Microprocessor & Computer Architecture** — questions and options only. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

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

1. **The register which keeps track of the execution of a program and which contains the memory address of the instruction which is to be executed next is known as —** *[NPU PreliAna 252]*  
   (a) Index-Register  
   (b) Memory address register  
   (c) Program counter  
   (d) Instruction registers

2. **The register which contains the data to be written into or read out of the addressed location is known as** *[NPU PreliAna 253]*  
   (a) Memory address register  
   (b) Memory data register  
   (c) Program computer  
   (d) Index register

3. **—— is a piece of hardware that executes a set of machine-language instructions.** *[NPU PreliAna 257]*  
   (a) Controller  
   (b) Bus  
   (c) Processor  
   (d) Motherboard

4. **An instruction cycle refers to** *[NPU PreliAna 260]*  
   (a) Fetching an instruction  
   (b) Clock speed  
   (c) Fetching, decoding and executing an instruction  
   (d) Executing an instruction

5. **Which of following registers processor used for fetch and execute operations?** *[NPU PreliAna 261]*  
   1. Program counter
   2. Instruction register
   3. Address register

   (a) 1 and 3  
   (b) 1 and 2  
   (c) 2 and 3  
   (d) 1, 2 and 3

6. **The register which holds the address of the location to or from which data are to be transferred is known as** *[NPU PreliAna 261]*  
   (a) Index register  
   (b) Instruction register  
   (c) Memory address register  
   (d) Memory data register

7. **The sequence of events that happen during a typical fetch operation is** *[NPU PreliAna 262]*  
   (a) PC → MAR→ Memory → MDR → IR  
   (b) PC → Memory → MDR → IR  
   (c) PC → Memory → IR  
   (d) PC → MAR → Memory → IR

8. **Which of the following serves as a bridge between hardware and software?** *[NPU PreliAna 236]*  
   (a) Computer organization  
   (b) Computer architecture  
   (c) Computer Network  
   (d) None

9. **In a Von Neumann architecture, where are the data and instructions stored?** *[NPU PreliAna 237]*  
   (a) CPU  
   (b) Cache  
   (c) Main memory  
   (d) Registers

10. **Which of the following is the correct order of the CPU components that process data?** *[NPU PreliAna 243]*  
   (a) CU → ALU → Register  
   (b) ALU → CU → Register  
   (c) Register → CU → ALU  
   (d) Register → ALU → CU

11. **Which register in a CPU holds the result of an arithmetic or logical operation?** *[NPU PreliAna 246]*  
   (a) Memory Address Register (MAR)  
   (b) Accumulator (AC)  
   (c) Program Counter (PC)  
   (d) Instruction Register (IR)

12. **What is Microprocessor?** *[NPU PreliAna 274]*  
   (a) A multipurpose PLD that accepts binary data as input  
   (b) A multipurpose PLD that accepts an integer as input  
   (c) A multipurpose PLD that accepts whole numbers as input  
   (d) A multipurpose PLD that accepts prime numbers as input

13. **What is the role of a microprocessor in a computer system?** *[NPU PreliAna 274]*  
   (a) To manage input/output  
   (b) To store data  
   (c) To process instructions  
   (d) To provide power to the system

14. **The instruction that is used when either of the logical processors is idle is** *[NPU PreliAna 276]*  
   (a) HOLD  
   (b) HLDA  
   (c) HALT  
   (d) NONE

15. **The additional functionality that can be placed on the same chip of RISC is ___** *[NPU PreliAna 276]*  
   (a) Memory management units  
   (b) Floating point units  
   (c) Memory management and floating point arithmetic units  
   (d) RAM, ROM

16. **The instruction cycle of a microprocessor consists of:** *[NPU PreliAna 277]*  
   (a) Fetch and Decode  
   (b) Fetch, Decode, Execute  
   (c) Fetch, Decode, Execute, Store  
   (d) Only Execute

17. **In a tightly coupled system, when a processor is using the bus then the local bus of other processors is in ______** *[NPU PreliAna 278]*  
   (a) hold state  
   (b) high impedance state  
   (c) halt state  
   (d) low impedance state

18. **If the segment descriptor bit, S=0, then the descriptor is** *[NPU PreliAna 278]*  
   (a) data segment descriptor  
   (b) code segment descriptor  
   (c) system descriptor  
   (d) all of the mentioned

19. **Each logical processor maintains a set of architecture state which consists of ______** *[NPU PreliAna 278]*  
   (a) general purpose registers  
   (b) machine state register  
   (c) advanced programmed interrupt controller  
   (d) all of the mentioned

20. **What is computer architecture?** *[NPU PreliAna 267]*  
   (a) set of categories and methods that specify the functioning, organisation, and implementation of computer systems  
   (b) set of principles and methods that specify the functioning, organisation, and implementation of computer systems  
   (c) set of functions and methods that specify the functioning, organisation, and implementation of computer systems  
   (d) None of the mentioned

21. **The basic functional units of a computer are:** *[NPU PreliAna 267]*  
   (a) Input, Output, CPU, Memory  
   (b) ALU, CU, Registers only  
   (c) Hardware and Software  
   (d) None of these

22. **The part of CPU which performs arithmetic and logical operations is:** *[NPU PreliAna 267]*  
   (a) Control Unit  
   (b) ALU  
   (c) Memory Unit  
   (d) Register

23. **Which register holds the address of the next instruction to be executed?** *[NPU PreliAna 267]*  
   (a) MAR  
   (b) MDR  
   (c) PC  
   (d) IR

24. **Which register holds the instruction currently being executed?** *[NPU PreliAna 268]*  
   (a) PC  
   (b) IR  
   (c) MAR  
   (d) MDR

25. **The primary function of MAR (Memory Address Register) is:** *[NPU PreliAna 268]*  
   (a) Store data temporarily  
   (b) Store memory address  
   (c) Store instructions  
   (d) Store results

26. **A register that stores the result of arithmetic and logic operations is:** *[NPU PreliAna 268]*  
   (a) Accumulator  
   (b) PC  
   (c) IR  
   (d) MAR

27. **An instruction cycle refers to** *[NPU PreliAna 268]*  
   (a) fetching an instruction.  
   (b) executing an instruction.  
   (c) fetching, decoding and executing an instruction.  
   (d) reading and executing an instruction.

28. **In computer organization, MIPS stands for:** *[NPU PreliAna 269]*  
   (a) Million Instructions Per Second  
   (b) Memory Instructions Per Second  
   (c) Micro Instructions Per Second  
   (d) Machine Instructions Per Second

29. **The CPU register which stores memory data being transferred is:** *[NPU PreliAna 269]*  
   (a) MAR  
   (b) MDR  
   (c) PC  
   (d) IR

30. **The stack in computer organization works on:** *[NPU PreliAna 270]*  
   (a) FIFO  
   (b) LIFO  
   (c) Random  
   (d) Parallel access

31. **Which memory is located inside the CPU?** *[NPU PreliAna 270]*  
   (a) RAM  
   (b) Registers  
   (c) ROM  
   (d) Cache only

32. **The instruction cycle consists of:** *[NPU PreliAna 270]*  
   (a) Fetch and Execute  
   (b) Fetch, Decode, Execute  
   (c) Fetch, Execute, Store  
   (d) Decode and Execute

33. **The average CPI (cycles per instruction) depends on:** *[NPU PreliAna 270]*  
   (a) Instruction mix  
   (b) Number of cycles  
   (c) Clock frequency  
   (d) All of these

34. **The instructions which can be run only supervisor mode are?** *[NPU PreliAna 273]*  
   (a) Non-privileged instructions  
   (b) System instructions  
   (c) Privileged instructions  
   (d) Exception instructions

35. **A privilege exception is raised ______** *[NPU PreliAna 274]*  
   (a) When a process tries to change the mode of the system  
   (b) When a process tries to change the priority level of the other processes  
   (c) When a process tries to access the memory allocated to other users  
   (d) All of the mentioned

36. **How many Single Precision 32 bit Floating point registers are available in the MIPS32 ISA** *[NPU PreliAna clouditorg exam]*  
   (a) 32  
   (b) 16  
   (c) 64  
   (d) 8

37. **The Program Counter (PC) holds:** *[NPU PreliAna clouditorg exam]*  
   (a) The stack size  
   (b) The current instruction's opcode  
   (c) The address of the next instruction to be executed  
   (d) The result of the last operation

38. **Which register holds the memory address of the next instruction to be fetched and executed?** *[NPU PreliAna clouditorg exam]*  
   (a) Accumulator  
   (b) Stack pointer  
   (c) Program counter  
   (d) Instruction register

39. **Zero, Carry and Sign bits, which are set or reset after an ALU operation, are known as:** *[NPU PreliAna clouditorg exam]*  
   (a) Flags  
   (b) Opcodes  
   (c) Mnemonics  
   (d) Address lines

40. **Which unit of the CPU tells the memory, ALU and I/O devices how to respond to a program's instructions?** *[NPU PreliAna clouditorg exam]*  
   (a) Arithmetic Logic Unit  
   (b) Input unit  
   (c) Control unit  
   (d) Output unit

41. **Which of the following statements is false about CISC architectures?** *[NPU PreliAna 261]*  
   (a) CISC machine instructions may include complex addressing modes, which require many clock cycles to carry out.  
   (b) CISC control units are typically micro- programmed, allowing the instruction set to be more flexible.  
   (c) In the CISC instruction set, all arithmetic/logic instructions must be register based.  
   (d) CISC architectures may perform better in network centric applications than RISC.

42. **Which was the first commercial microprocessor?** *[NPU PreliAna 274]*  
   (a) Intel 8086  
   (b) Intel 4004  
   (c) Intel 8088  
   (d) Motorola 68000

43. **Which of the following microprocessors is a 32-bit processor?** *[NPU PreliAna 278]*  
   (a) 8085  
   (b) 8086  
   (c) 80286  
   (d) 80386

44. **Which of the following is a type of microprocessor?** *[NPU PreliAna 279]*  
   (a) CISC  
   (b) RISC  
   (c) EPIC  
   (d) All of the mentioned

45. **Which type of architecture is used in most modern computers?** *[NPU PreliAna 268]*  
   (a) Harvard  
   (b) Von Neumann  
   (c) RISC  
   (d) CISC

46. **Which of the following is the subcategories of computer architecture?** *[NPU PreliAna 268]*  
   (a) Microarchitecture  
   (b) Instruction set architecture  
   (c) Systems design  
   (d) All of the mentioned

47. **In CISC architecture most of the complex instructions are stored in ______** *[NPU PreliAna 268]*  
   (a) CMOS  
   (b) Register  
   (c) Transistors  
   (d) Diodes

48. **Flynn's classification with a single instruction and single data stream is:** *[NPU PreliAna 269]*  
   (a) SISD  
   (b) SIMD  
   (c) MISD  
   (d) MIMD

49. **Which of the following is an example of SIMD?** *[NPU PreliAna 269]*  
   (a) Multiprocessor  
   (b) Vector processor  
   (c) Multicore CPU  
   (d) Distributed system

50. **RISC architecture emphasizes:** *[NPU PreliAna 269]*  
   (a) Complex instructions  
   (b) Simple instructions  
   (c) Fewer registers  
   (d) Low clock rate

51. **CISC architecture emphasizes:** *[NPU PreliAna 269]*  
   (a) Simple instruction set  
   (b) Complex instruction set  
   (c) Reduced memory usage  
   (d) Low-level hardware

52. **Which technique allows multiple processors to execute tasks simultaneously?** *[NPU PreliAna 269]*  
   (a) Multiprocessing  
   (b) Multithreading  
   (c) Pipelining  
   (d) Virtualization

53. **Which architecture uses separate memory for instructions and data?** *[NPU PreliAna 269]*  
   (a) Von Neumann  
   (b) Harvard  
   (c) CISC  
   (d) RISC

54. **In Flynn's classification, MIMD stands for:** *[NPU PreliAna 270]*  
   (a) Multiple Instruction, Multiple Data  
   (b) Many Instructions, Many Data  
   (c) Micro Instruction, Micro Data  
   (d) Multiple Integer, Multiple Decimal

55. **Which of the following is a key difference between RISC and CISC architectures?** *[NPU PreliAna 271]*  
   (a) RISC instructions are simpler  
   (b) RISC uses fewer instructions  
   (c) CISC uses more instructions  
   (d) All of the above

56. **The set of loosely connected computers are called as ______** *[NPU PreliAna 272]*  
   (a) LAN  
   (b) WAN  
   (c) Workstation  
   (d) Cluster

57. **Each computer in a cluster is connected using ______** *[NPU PreliAna 272]*  
   (a) UTP  
   (b) Rj-45  
   (c) STP  
   (d) Coaxial cable

58. **In the client server model of the cluster ______ approach is used.** *[NPU PreliAna 272]*  
   (a) Load configuration  
   (b) FIFO  
   (c) Bankers algorithm  
   (d) Round robin

59. **Both the CISC and RISC architectures have been developed to reduce the ______** *[NPU PreliAna 272]*  
   (a) Cost  
   (b) Time delay  
   (c) Semantic gap  
   (d) All of the mentioned

60. **In CISC architecture most of the complex instructions are stored in ______** *[NPU PreliAna 273]*  
   (a) Register  
   (b) Diodes  
   (c) CMOS  
   (d) Transistors

61. **Which one is the 14th Generation intel processor?** *[NPU PreliAna clouditorg exam]*  
   (a) Intel core i7-9850HL  
   (b) Intel core i5-9400H  
   (c) Intel core i9-1400k  
   (d) All of the above

62. **Which of the following is a type of computer architecture?** *[NPU PreliAna clouditorg exam]*  
   (a) Microarchitecture  
   (b) Harvard Architecture  
   (c) Von-Neumann Architecture  
   (d) All of the mentioned

63. **The system bus is made up of** *[NPU PreliAna 256]*  
   (a) Data bus  
   (b) Data bus and address bus  
   (c) Data bus and control bus  
   (d) Data bus, control bus and address bus

64. **To prevent signals from colliding on the bus, —— prioritize access to memory by channels and processors.** *[NPU PreliAna 257]*  
   (a) A register  
   (b) Interrupts  
   (c) The processor scheduler  
   (d) A controller

65. **—— improve system performance by temporarily storing data during transfers between devices or processes that operate at different speeds.** *[NPU PreliAna 257]*  
   (a) Caches  
   (b) Controllers  
   (c) Buffers  
   (d) Registers

66. **A bi-directional bus between a memory and CPU, possibly has three states. While the bus behaves like a open circuit, the output does not carry a signal in other state it carry signal in both direction, Which one of the following is 3rd state?** *[NPU PreliAna 257]*  
   (a) 0  
   (b) 1  
   (c) High impedance  
   (d) (a) and (c) both

67. **The read/write line** *[NPU PreliAna 244]*  
   (a) Belongs to the data bus  
   (b) Belongs to the control bus  
   (c) Belongs to the address bus  
   (d) CPU bus

68. **How does a microprocessor communicate with memory?** *[NPU PreliAna 274]*  
   (a) Using interrupts  
   (b) Using buses  
   (c) Using direct connections  
   (d) Using DMA

69. **Which bus carries control signals between CPU and other units?** *[NPU PreliAna 268]*  
   (a) Data bus  
   (b) Address bus  
   (c) Control bus  
   (d) System bus

70. **The width of the data bus determines:** *[NPU PreliAna 268]*  
   (a) Size of memory  
   (b) Speed of CPU  
   (c) Number of bits transferred at a time  
   (d) Instruction length

71. **The bandwidth of a system depends on:** *[NPU PreliAna 269]*  
   (a) Clock speed  
   (b) Bus width  
   (c) Both a and b  
   (d) None

72. **Which bus is unidirectional?** *[NPU PreliAna 270]*  
   (a) Data bus  
   (b) Address bus  
   (c) Control bus  
   (d) All of these

73. **ISO stands for ______** *[NPU PreliAna 273]*  
   (a) International Standards Organisation  
   (b) International Software Organisation  
   (c) Industrial Standards Organisation  
   (d) Industrial Software Organisation

74. **In a data transfer operation involving SCSI BUS, the control is with ______** *[NPU PreliAna 273]*  
   (a) Initiator  
   (b) Target  
   (c) SCSI controller  
   (d) Target Controller

75. **The SCSI BUS uses ______ arbitration.** *[NPU PreliAna 273]*  
   (a) Distributed  
   (b) Centralized  
   (c) Daisy chain  
   (d) Hybrid

76. **What is the size of limit register?** *[NPU PreliAna 574]*  
   (a) 8 bits  
   (b) 16 bits  
   (c) 32 bits  
   (d) 64 bits

77. **Program counter specifies the address of** *[NPU PreliAna 554]*  
   (a) The current instruction to execute  
   (b) The previous instruction to execute  
   (c) The next instruction to execute  
   (d) The last instruction to execute

78. **Registers, which are partially visible to users and used to hold conditional, are known as** *[NPU PreliAna 713]*  
   (a) PC  
   (b) memory address register  
   (c) general purpose register  
   (d) flags

79. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[NPU PreliAna 719]*  
   (a) memory address registers  
   (b) memory data registers  
   (c) instruction register  
   (d) program counter

80. **The register used as a working area in CPU is** *[NPU PreliAna 751]*  
   (a) Program counter  
   (b) Instruction register  
   (c) Instruction decoder  
   (d) Accumulator

81. **The size of program counter (P C) is** *[NPU PreliAna 751]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 32 bits

82. **Which register contains the address of the next instruction?** *[NPU PreliAna 764]*  
   (a) IR  
   (b) MAR  
   (c) PC  
   (d) Accumulator

83. **Which of the following is used as storage locations both in the ALU and the control section of a computer ?** *[NPU PreliAna 751]*  
   (a) Accumulator  
   (b) Register  
   (c) Adder  
   (d) Decoder

84. **One of the main feature that distinguish microprocessors from micro-computers is** *[NPU PreliAna 713]*  
   (a) words are usually larger in microprocessors  
   (b) words are shorter in microprocessors  
   (c) microprocessors does not contain I/O devices  
   (d) exactly the same as the machine cycle time

85. **ALU is** *[NPU PreliAna 715]*  
   (a) Arithmetic Logic Unit  
   (b) Array Logic Unit  
   (c) Application Logic Unit  
   (d) none of them

86. **Who invented the microprocessor?** *[NPU PreliAna 715]*  
   (a) Marcian E Huff  
   (b) Herman H Goldstein  
   (c) Joseph Jacquard  
   (d) all of them

87. **The ALU of a computer responds to the commands coming from** *[NPU PreliAna 717]*  
   (a) primary memory  
   (b) control section  
   (c) external memory  
   (d) cache memory

88. **The basic architecture of computer was developed by** *[NPU PreliAna 711]*  
   (a) John Von Neumann  
   (b) Charles Babbage  
   (c) Blaise Pascal  
   (d) Garden Moore

## Memory Hierarchy (75)

1. **Non-volatility is an important advantage of** *[NPU PreliAna 224]*  
   (a) CCD's  
   (b) RAM  
   (c) PROM  
   (d) EPROM

2. **Which of the following memory medium is not used as main memory system?** *[NPU PreliAna 224], [NPU PreliAna 712]*  
   (a) Magnetic core  
   (b) Semiconductor  
   (c) Magnetic tape  
   (d) Both (a) and (c)

3. **EE-ROM is** *[NPU PreliAna 224]*  
   (a) Electrically erasable  
   (b) Easily erasable  
   (c) Non-erasable  
   (d) Effective erasable

4. **EPROM consist of** *[NPU PreliAna 224]*  
   (a) Bipolar transistors  
   (b) MOSFETs  
   (c) UJTS  
   (d) Diodes

5. **Which of the following memories has the shortest access time?** *[NPU PreliAna 224]*  
   (a) Cache memory  
   (b) Magnetic bubble  
   (c) Magnetic core memory  
   (d) RAM

6. **Semiconductor memory is** *[NPU PreliAna 225]*  
   (a) Somewhat slower than magnetic core memory  
   (b) A volatile memory  
   (c) Somewhat larger than the magnetic core memory  
   (d) None of these

7. **What is the primary purpose of a cache memory?** *[NPU PreliAna 243]*  
   (a) Store large amounts of data  
   (b) Store frequently accessed data to speed up processing  
   (c) Store programs  
   (d) Store permanent data

8. **Cache memory** *[NPU PreliAna 244]*  
   (a) Has greater capacity than RAM  
   (b) Is faster to access than CPU registers  
   (c) is permanent storage  
   (d) Faster to access than RAM

9. **Which of the following lists memory types from highest to lowest access speed?** *[NPU PreliAna 244]*  
   (a) Secondary storage, main memory, cache, registers  
   (b) Registers, cache, secondary storage, main memory  
   (c) Registers, cache, main memory, secondary storage  
   (d) Cache, registers, main memory, secondary storage

10. **Which of the following statements is false about dynamic RAM?** *[NPU PreliAna 244]*  
   (a) Power consumption of dynamic RAMS is more than that of static RAMS.  
   (b) Gate density of dynamic RAMs is higher than that of static RAMS.  
   (c) Dynamic RAMs require a memory refresh cycle after each memory read cycle.  
   (d) Main memory of a general purpose computer system is usually built using dynamic RAMs.

11. **More than one words are put in one cache block to** *[NPU PreliAna 244]*  
   (a) exploit the temporal locality of reference in a program  
   (b) exploit the spatial locality of reference in program  
   (c) reduce the miss penalty  
   (d) None of the above

12. **Which of the following is not a form of main memory?** *[NPU PreliAna 245]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Translation look-aside buffer

13. **A 32-bit address bus allows access to a memory of capacity** *[NPU PreliAna 245]*  
   (a) 64 MB  
   (b) 16 MB  
   (c) 1 GB  
   (d) 4 GB

14. **Cache memory enhances** *[NPU PreliAna 245]*  
   (a) Memory capacity  
   (b) Memory access time  
   (c) Effective memory access time  
   (d) Secondary storage access time

15. **Which of the following statements is false with regard to fully associative and direct mapped cache organizations?** *[NPU PreliAna 245]*  
   (a) Direct mapped caches do not need a cache block replacement policy, whereas fully associative caches do.  
   (b) In a fully associative cache, the full address is stored alongside the data block.  
   (c) A direct mapped cache is organized according to an 'index', and the 'tag' part of the memory address is stored alongside the data block.  
   (d) Direct mapped caches may produce more misses if programs refer to memory words that occupy a single tag value.

16. **The minimum time delay between the initiations of two independent memory operations is called** *[NPU PreliAna 246]*  
   (a) Access time  
   (b) Cycle time  
   (c) Transfer rate  
   (d) Latency time

17. **A computer system has 4 K-word cache organized in a block-set-associative manner, with 4 blocks per set, 64 words per block. Memory is word addressable. The number of bits in the SET and WORD fields of the main memory address format is** *[NPU PreliAna 246], [NPU PreliAna 572]*  
   (a) 15, 4  
   (b) 6, 4  
   (c) 7, 6  
   (d) 4, 6

18. **According to temporal locality, processes are likely to reference pages that ——** *[NPU PreliAna 246]*  
   (a) Have been referenced recently  
   (b) Are located at address near recently referenced pages in memory  
   (c) Have been preloaded into memory  
   (d) None of these

19. **In caching system, the memory reference made in any short time interval tend to use only a small fraction of the total memory is called ——** *[NPU PreliAna 246]*  
   (a) Checker boarding  
   (b) Locality principle  
   (c) Memory interleaving  
   (d) None of these

20. **Which of the following is the fastest memory in a microprocessor system?** *[NPU PreliAna 278]*  
   (a) Cache  
   (b) RAM  
   (c) ROM  
   (d) Hard disk

21. **The page table cache is also known as ___** *[NPU PreliAna 279]*  
   (a) page table storage  
   (b) storage buffer  
   (c) translation look aside buffer  
   (d) all of the mentioned

22. **The small extremely fast, RAM's all called as ______** *[NPU PreliAna 267]*  
   (a) Heaps  
   (b) Accumulators  
   (c) Stacks  
   (d) Cache

23. **Which memory unit has lowest access time?** *[NPU PreliAna 267]*  
   (a) Cache  
   (b) Registers  
   (c) Optical disk  
   (d) Main memory

24. **The smallest unit of data in computer memory is:** *[NPU PreliAna 267]*  
   (a) Bit  
   (b) Byte  
   (c) Word  
   (d) Nibble

25. **The memory which is fastest to access is:** *[NPU PreliAna 267]*  
   (a) Cache  
   (b) Main memory  
   (c) Virtual memory  
   (d) Secondary storage

26. **More than one word are put in one cache block to** *[NPU PreliAna 267]*  
   (a) exploit the temporal locality of reference in a program.  
   (b) exploit the spatial locality of reference in a program.  
   (c) reduce the miss penalty.  
   (d) none of the above.

27. **Cache memory works on the principle of:** *[NPU PreliAna 268]*  
   (a) Locality of reference  
   (b) Associativity  
   (c) Parallelism  
   (d) Virtualization

28. **Virtual memory is implemented using:** *[NPU PreliAna 268]*  
   (a) Cache  
   (b) RAM  
   (c) Secondary storage  
   (d) Registers

29. **Which mapping technique is simplest in cache memory?** *[NPU PreliAna 269]*  
   (a) Direct mapping  
   (b) Associative mapping  
   (c) Set-associative mapping  
   (d) Block mapping

30. **The hit ratio in cache memory refers to:** *[NPU PreliAna 269]*  
   (a) Cache access failures  
   (b) Cache access successes  
   (c) Disk access  
   (d) None of these

31. **Which memory is used to improve average memory access time?** *[NPU PreliAna 269]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Hard disk

32. **Which computer memory has the shortest access time?** *[NPU PreliAna 270]*  
   (a) Cache  
   (b) RAM  
   (c) Registers  
   (d) Hard disk

33. **Which logic circuit is used for memory address decoding?** *[NPU PreliAna 270]*  
   (a) Encoder  
   (b) Decoder  
   (c) Multiplexer  
   (d) Demultiplexer

34. **The main advantage of virtual memory is:** *[NPU PreliAna 270]*  
   (a) Faster execution  
   (b) Larger address space  
   (c) Reduced cache misses  
   (d) Increased clock speed

35. **Which of the following statements is false?** *[NPU PreliAna 271]*  
   (a) Virtual memory implements the translation of a program's address space into physical memory address space.  
   (b) Virtual memory allows each program to exceed the size of the primary memory.  
   (c) Virtual memory increases the degree of multiprogramming.  
   (d) Virtual memory reduces the context-switching overhead.

36. **The reason for the cells to lose their state over time is ________** *[NPU PreliAna 271]*  
   (a) Use of Shift registers  
   (b) The lower voltage levels  
   (c) Usage of capacitors to store the charge  
   (d) None of the mentioned

37. **In order to read multiple bytes of a row at the same time, we make use of ______** *[NPU PreliAna 271]*  
   (a) Memory extension  
   (b) Cache  
   (c) Shift register  
   (d) Latch

38. **The difference in the address and data connection between DRAM's and SDRAM's is ______** *[NPU PreliAna 271]*  
   (a) The requirement of more address lines in SDRAM's  
   (b) The usage of a buffer in SDRAM's  
   (c) The usage of more number of pins in SDRAM's  
   (d) None of the mentioned

39. **The chip can be disabled or cut off from an external connection using ______** *[NPU PreliAna 272]*  
   (a) ACPT  
   (b) RESET  
   (c) LOCK  
   (d) Chip select

40. **The controller multiplexes the addresses after getting the ______ signal.** *[NPU PreliAna 272]*  
   (a) INTR  
   (b) ACK  
   (c) RESET  
   (d) Request

41. **The data is transferred over the RAMBUS as ______** *[NPU PreliAna 272]*  
   (a) Blocks  
   (b) Swing voltages  
   (c) Bits  
   (d) Packets

42. **The memory devices which are similar to EEPROM but differ in the cost effectiveness is ______** *[NPU PreliAna 272]*  
   (a) CMOS  
   (b) Memory sticks  
   (c) Blue-ray devices  
   (d) Flash memory

43. **The flash memory modules designed to replace the functioning of a hard disk is ______** *[NPU PreliAna 272]*  
   (a) RIMM  
   (b) FIMM  
   (c) Flash drives  
   (d) DIMM

44. **The virtual memory basically stores the next segment of data to be executed on the ______** *[NPU PreliAna 273]*  
   (a) Secondary storage  
   (b) Disks  
   (c) RAM  
   (d) ROM

45. **The associatively mapped virtual memory makes use of ______** *[NPU PreliAna 273]*  
   (a) TLB  
   (b) Page table  
   (c) Frame table  
   (d) None of the mentioned

46. **The method of mapping the consecutive memory blocks to consecutive cache blocks is called ______** *[NPU PreliAna 273]*  
   (a) Set associative  
   (b) Associative  
   (c) Direct  
   (d) Indirect

47. **While using the direct mapping technique, in a 16 bit system the higher order 5 bits are used for ______** *[NPU PreliAna 273]*  
   (a) Tag  
   (b) Block  
   (c) Word  
   (d) Id

48. **In LRU, the referenced blocks counter is set to'0' and that of the previous blocks are incremented by one and others remain same, in the case of ______** *[NPU PreliAna 273]*  
   (a) Hit  
   (b) Miss  
   (c) Delay  
   (d) None of the mentioned

49. **The main memory is structured into modules each with its own address register called ______** *[NPU PreliAna 273]*  
   (a) ABR  
   (b) TLB  
   (c) PC  
   (d) IR

50. **Which of the following would most likely be at the top of the memory storage hierarchy?** *[NPU PreliAna clouditorg exam]*  
   (a) Registers  
   (b) Magnetic tape  
   (c) Main memory  
   (d) Secondary storage

51. **Cache memory is placed between:** *[NPU PreliAna clouditorg exam]*  
   (a) The CPU and main memory  
   (b) Input and output devices  
   (c) Main memory and hard disk  
   (d) Hard disk and network

52. **Cache memory improves performance because programs tend to access the same and nearby memory locations repeatedly. This principle is called:** *[NPU PreliAna clouditorg exam]*  
   (a) Locality of reference  
   (b) Virtual addressing  
   (c) Memory interleaving  
   (d) Demand paging

53. **The small, extremely fast memory placed between the CPU and main memory is called:** *[NPU PreliAna clouditorg exam]*  
   (a) Virtual memory  
   (b) Secondary memory  
   (c) ROM  
   (d) Cache memory

54. **Main memory (RAM) is generally made of:** *[NPU PreliAna clouditorg exam]*  
   (a) Semiconductors  
   (b) Magnetic platters  
   (c) Optical discs  
   (d) Magnetic tape

55. **Which of the following is at the top (fastest) of the memory hierarchy?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Secondary storage  
   (b) Registers  
   (c) Magnetic tape  
   (d) Main memory

56. **A 64 KB direct-mapped cache with 32-byte blocks and 32-bit addresses has how many tag bits?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 17  
   (b) 16  
   (c) 11  
   (d) 15

57. **EEPROM stands for** *[NPU PreliAna 714]*  
   (a) Electrically Erasable Programmable Read Only Memory  
   (b) Easily Erasable Programmable Real Only Memory  
   (c) Electronic Erasable Programmable Read Only Memory  
   (d) none of them

58. **Which of the following memories must be refreshed many times per second?** *[NPU PreliAna 717]*  
   (a) static RAM  
   (b) dynamic RAM  
   (c) EPROM  
   (d) ROM

59. **Which memory is difficult to interface with processor ?** *[NPU PreliAna 750]*  
   (a) Static memory  
   (b) Dynamic memory  
   (c) ROM  
   (d) None of these

60. **In comparison with static RAM memory, the dynamic RAM memory has** *[NPU PreliAna 750]*  
   (a) Lower bit density and higher power consumption  
   (b) Higher bit density and low power consumption  
   (c) Lower bit density and lower power consumption  
   (d) None of these

61. **Disadvantage of dynamic RAM over static RAM is** *[NPU PreliAna 751]*  
   (a) Higher power consumption  
   (b) Variable speed  
   (c) Need to refresh the capacitor charge every once in two milliseconds  
   (d) Lower Packing density

62. **Which of the following is the internal memory of the system (computer) ?** *[NPU PreliAna 751]*  
   (a) CPU register  
   (b) Cache  
   (c) Main memory  
   (d) All of these

63. **An advantage of memory interfacing is that** *[NPU PreliAna 751]*  
   (a) A large memory is obtained  
   (b) Effective speed of the memory is increased  
   (c) The cost of the memory is reduced  
   (d) A volatile memory is obtained

64. **Desirable characteristic(s) of a memory system is(are)** *[NPU PreliAna 750]*  
   (a) Speed and reliability  
   (b) Low power consumption  
   (c) Durability and compactness  
   (d) All

65. **The minimum time delay required between initiation of two successive memory operations is called** *[NPU PreliAna 750]*  
   (a) Memory cycle time  
   (b) Memory access time  
   (c) Transmission time  
   (d) Fetch Time

66. **Four memory chips of 16 x 4 size have their address bases connected together. The system will be of size** *[NPU PreliAna 751]*  
   (a) 64 x 64  
   (b) 16 x 16  
   (c) 32 x 16  
   (d) 256 x 1

67. **The big-endian format is one in which** *[NPU PreliAna 531]*  
   (a) the least significant byte is stored in the low-address byte position  
   (b) the least significant byte is stored in the high-address byte position  
   (c) the most significant byte is stored in the high-address byte position  
   (d) the most significant byte is stored in the low-address byte position

68. **For a memory system, the cycle time is** *[NPU PreliAna 750]*  
   (a) Same as the access time  
   (b) Longer than the access time  
   (c) Shorter than the access time  
   (d) multiple of the access time

69. **Memory consisting of electronic circuits attached into silicon chip is known as** *[NPU PreliAna 751]*  
   (a) Magnetic core memory  
   (b) Semiconductor memory  
   (c) Thin film memory  
   (d) None of these

70. **A dynamic RAM consists of** *[NPU PreliAna 751]*  
   (a) 6 transistors  
   (b) 2 transistors and 2 capacitors  
   (c) 1 transistor and 1 capacitor  
   (d) None of these

71. **Spatial locality refers to the property that once a location is referenced** *[NPU PreliAna 570]*  
   (a) It will not be referenced again  
   (b) It will be referenced again  
   (c) A nearby location will be referenced soon  
   (d) None of the above

72. **A storage area used to store data to compensate for the difference in speed at which the different units can handle data is** *[NPU PreliAna 718]*  
   (a) memory  
   (b) buffer  
   (c) accumulator  
   (d) address

73. **Dirty bit is used to show the** *[NPU PreliAna 571]*  
   (a) Page with corrupted data  
   (b) Wrong page in the memory  
   (c) Page that is modified after being loaded into cache memory  
   (d) Page that is less frequently accessed

74. **In memory hierarchy moving from register to hard disk. Which of the following are false?** *[NPU PreliAna 573]*  
   (a) Memory size increases  
   (b) Cost per unit decreases  
   (c) Access time decreases  
   (d) None of the above

75. **Cache Memory** *[NPU PreliAna 764]*  
   Which mapping allows a memory block to be placed in any cache line? [NPU PreliAna 764]

   (a) Direct mapping  
   (b) Fully associative mapping  
   (c) Set-associative mapping  
   (d) Sequential mapping

## Intel 8085 & 8086 Microprocessors (38)

1. **Intel 8086 is a ___ bit processor.** *[NPU PreliAna 274]*  
   (a) 8  
   (b) 16  
   (c) 32  
   (d) 64

2. **Maximum memory addressable by Intel 8086 is:** *[NPU PreliAna 275]*  
   (a) 64 KB  
   (b) 256 KB  
   (c) 1 MB  
   (d) 4 GB

3. **Number of general-purpose registers in 8086 is:** *[NPU PreliAna 275]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 10

4. **Segment registers in 8086 are:** *[NPU PreliAna 275]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

5. **Each segment in 8086 has a maximum size of:** *[NPU PreliAna 275]*  
   (a) 16 KB  
   (b) 32 KB  
   (c) 64 KB  
   (d) 128 KB

6. **Physical address calculation in 8086 is:** *[NPU PreliAna 275]*  
   (a) Segment + Offset  
   (b) Segment × 16 + Offset  
   (c) Segment × 100h + Offset  
   (d) Offset only

7. **Instruction queue size in 8086 is:** *[NPU PreliAna 275]*  
   (a) 3 bytes  
   (b) 6 bytes  
   (c) 8 bytes  
   (d) 12 bytes

8. **The two main units of 8086 are:** *[NPU PreliAna 275]*  
   (a) ALU & CU  
   (b) EU & BIU  
   (c) ALU & FPU  
   (d) CU & MMU

9. **The flag register in 8086 is of size:** *[NPU PreliAna 275]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 32 bits

10. **The Intel 8085 microprocessor is a ___ bit processor.** *[NPU PreliAna 275]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

11. **Clock frequency of Intel 8085 is typically:** *[NPU PreliAna 275]*  
   (a) 1 MHz  
   (b) 3 MHz  
   (c) 6 MHz  
   (d) 12 MHz

12. **The Intel 8085 uses how many address lines?** *[NPU PreliAna 275]*  
   (a) 8  
   (b) 12  
   (c) 16  
   (d) 20

13. **Intel 8086 belongs to which generation of microprocessors?** *[NPU PreliAna 275]*  
   (a) First  
   (b) Second  
   (c) Third  
   (d) Fourth

14. **The stack in 8086 grows in which direction?** *[NPU PreliAna 275]*  
   (a) Upward  
   (b) Downward  
   (c) Both  
   (d) None

15. **Which register holds the address of the next instruction to be executed?** *[NPU PreliAna 276]*  
   (a) SP  
   (b) BP  
   (c) IP  
   (d) AX

16. **Intel 8086 supports how many addressing modes?** *[NPU PreliAna 276]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 10

17. **The 8086 divides memory into blocks called:** *[NPU PreliAna 276]*  
   (a) Words  
   (b) Segments  
   (c) Pages  
   (d) Clusters

18. **The minimum and maximum mode in 8086 are decided by:** *[NPU PreliAna 276]*  
   (a) A15 pin  
   (b) MN/MX pin  
   (c) CLK pin  
   (d) READY pin

19. **Which of the following is NOT a flag in 8086?** *[NPU PreliAna 276]*  
   (a) Carry Flag  
   (b) Zero Flag  
   (c) Overflow Flag  
   (d) Program Counter Flag

20. **The maximum clock frequency of Intel 8086 is:** *[NPU PreliAna 276]*  
   (a) 5 MHz  
   (b) 8 MHz  
   (c) 10 MHz  
   (d) 12 MHz

21. **In 8086, the BIU (Bus Interface Unit) is responsible for:** *[NPU PreliAna 276]*  
   (a) Execution of instructions  
   (b) Fetching instructions and data  
   (c) Arithmetic operations  
   (d) Handling interrupts

22. **Which microprocessor introduced the concept of pipelining first?** *[NPU PreliAna 276]*  
   (a) Intel 8085  
   (b) Intel 8086  
   (c) Intel 80286  
   (d) Intel 80386

23. **The size of an instruction in 8086 can vary from:** *[NPU PreliAna 276]*  
   (a) 1 to 3 bytes  
   (b) 1 to 4 bytes  
   (c) 1 to 6 bytes  
   (d) 1 to 7 bytes

24. **In 8086, the default segment register for stack operations is:** *[NPU PreliAna 277]*  
   (a) DS  
   (b) SS  
   (c) CS  
   (d) ES

25. **Which register in 8086 holds the address of the next instruction within a code segment?** *[NPU PreliAna 277]*  
   (a) IP  
   (b) BP  
   (c) SP  
   (d) AX

26. **What is the size of the address bus in 8085?** *[NPU PreliAna 277]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

27. **In 8086, which flag is set when the result of an operation is zero?** *[NPU PreliAna 277]*  
   (a) CF  
   (b) ZF  
   (c) SF  
   (d) OF

28. **What is the size of the program counter in 8085?** *[NPU PreliAna 277]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

29. **The 8086 microprocessor can access up to how much memory?** *[NPU PreliAna 277]*  
   (a) 64 KB  
   (b) 256 KB  
   (c) 1 MB  
   (d) 4 GB

30. **In 8085, which register pair is used as a 16-bit register?** *[NPU PreliAna 277]*  
   (a) HL  
   (b) BC  
   (c) DE  
   (d) All of these

31. **The 8086 microprocessor has how many pins?** *[NPU PreliAna 277]*  
   (a) 20  
   (b) 32  
   (c) 40  
   (d) 64

32. **Which flag indicates arithmetic overflow in 8086?** *[NPU PreliAna 277]*  
   (a) CF  
   (b) ZF  
   (c) OF  
   (d) SF

33. **The 8085 microprocessor has how many machine cycles?** *[NPU PreliAna 278]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

34. **Which of the following is a general-purpose register in Intel 80386/80486?** *[NPU PreliAna 278]*  
   (a) AX  
   (b) BX  
   (c) CX  
   (d) All of the above

35. **The Intel 8085 microprocessor has a 16-bit address bus. How much memory can it address?** *[NPU PreliAna clouditorg exam]*  
   (a) 256 KB  
   (b) 64 KB  
   (c) 16 KB  
   (d) 1 MB

36. **Which statement correctly compares the 8085 and 8086 microprocessors?** *[NPU PreliAna clouditorg exam]*  
   (a) 8085 is a 16-bit processor and 8086 is an 8-bit processor  
   (b) 8085 has a 20-bit address bus  
   (c) 8085 supports a pipelined architecture but 8086 does not  
   (d) 8086 can access 1 MB of memory while 8085 can access only 64 KB

37. **In the 8086, the fetch stage can prefetch up to how many instruction bytes into the instruction queue?** *[NPU PreliAna clouditorg exam]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 16

38. **8085 microprocessor has ______ hardware interrupts.** *[NPU PreliAna 751]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

## Pipelining & Hazards (34)

1. **Pipelining improves CPU performance due to** *[NPU PreliAna 260]*  
   (a) Reduced memory access time  
   (b) Increased clock speed  
   (c) The introduction of parallelism  
   (d) Additional functional units

2. **Given a 5 stage pipeline with stages taking 1, 2, 3, 1, 1 units of time, the clock period of the pipeline is** *[NPU PreliAna 261]*  
   (a) 8  
   (b) 1/8  
   (c) 1/3  
   (d) 3

3. **Consider a case where 4-segment pipeline with a clock cycle time 20 ns in each sub operation to execute 100 tasks. Assume that a non pipeline. unit that can perform the same operation. Pipelined system will take how much time to complete the task?** *[NPU PreliAna 261]*  
   (a) 2060 ns  
   (b) 2000 ns  
   (c) 20 ns  
   (d) 1901 ns

4. **Find out the speed-up ratio between pipelined and non-pipelined system?** *[NPU PreliAna 262]*  
   (a) 3  
   (b) 4  
   (c) 3.88  
   (d) 400

5. **Assume that the time required for the eight functional units, which operate in each of the eight cycles, are as follows 5 ns, 8 ns, 6 ns, 10 ns, 15 ns, 12 ns, 6 ns.8t Assume that pipe lining adds 1 ns of overhead Find the speedup versus the single cycle data path.** *[NPU PreliAna 262]*  
   (a) 4.67  
   (b) 4.375  
   (c) 4.44  
   (d) 4.285

6. **How many minimum number of processor are required to get the parallelism?** *[NPU PreliAna 262]*  
   (a) 2  
   (b) 1  
   (c) >2  
   (d) None of these

7. **The main purpose of pipelining in a processor is to:** *[NPU PreliAna 262]*  
   (a) reduce instruction size  
   (b) increase clock speed  
   (c) increase instruction throughput  
   (d) reduce memory access time

8. **Which of the following is not a stage of the classic 5-stage pipeline?** *[NPU PreliAna 263]*  
   (a) instruction fetch (IF)  
   (b) instruction decode (ID)  
   (c) execute (EX)  
   (d) interrupt handling (IH)

9. **A hazard that occurs when an instruction depends on the result of a previous instruction is called:** *[NPU PreliAna 263]*  
   (a) structural hazard  
   (b) control hazard  
   (c) data hazard  
   (d) resource hazard

10. **Which hazard occurs when two instructions require the same hardware resource at the same time?** *[NPU PreliAna 263]*  
   (a) data hazard  
   (b) structural hazard  
   (c) control hazard  
   (d) RAW hazard

11. **RAW hazard stands for:** *[NPU PreliAna 263]*  
   (a) Read After Write  
   (b) Read After Wait  
   (c) Run After Write  
   (d) Run After Wait

12. **Which hazard is also known as true dependency?** *[NPU PreliAna 263]*  
   (a) WAR  
   (b) WAW  
   (c) RAW  
   (d) structural hazard

13. **WAR hazard can be effectively removed using:** *[NPU PreliAna 263]*  
   (a) stalling  
   (b) forwarding  
   (c) register renaming  
   (d) branch prediction

14. **Which of the following hazards mostly occurs in out-of-order execution?** *[NPU PreliAna 263]*  
   (a) RAW  
   (b) WAR  
   (c) instruction fetch hazard  
   (d) cache hazard

15. **Control hazards are mainly caused by:** *[NPU PreliAna 263]*  
   (a) data dependency  
   (b) branch instructions  
   (c) memory conflicts  
   (d) register shortage

16. **Which technique reduces the penalty of control hazards?** *[NPU PreliAna 263]*  
   (a) register renaming  
   (b) stalling  
   (c) branch prediction  
   (d) data forwarding

17. **A pipeline in computer architecture improves:** *[NPU PreliAna 268]*  
   (a) Instruction complexity  
   (b) Instruction throughput  
   (c) Memory usage  
   (d) Power consumption

18. **The hazard in pipelining due to dependency is called:** *[NPU PreliAna 268]*  
   (a) Structural hazard  
   (b) Data hazard  
   (c) Control hazard  
   (d) Cache miss

19. **Instruction pipelining reduces:** *[NPU PreliAna 269]*  
   (a) Instruction latency  
   (b) Instruction throughput  
   (c) Both latency and throughput  
   (d) None

20. **Control hazards in pipeline occur due to:** *[NPU PreliAna 270]*  
   (a) Branch instructions  
   (b) Arithmetic instructions  
   (c) Data dependency  
   (d) Structural conflicts

21. **Which scheduling algorithm is used in pipelining?** *[NPU PreliAna 270]*  
   (a) Round robin  
   (b) First come first serve  
   (c) Instruction scheduling  
   (d) Priority scheduling

22. **Superscalar processors improve performance by:** *[NPU PreliAna 270]*  
   (a) Executing multiple instructions per cycle  
   (b) Reducing instruction size  
   (c) Using larger memory  
   (d) Increasing bus width

23. **Which of the following are NOT true in a pipelined processor? I. Bypassing can handle all RAW hazards. II. Register renaming can eliminate all register carried WAR hazards. III. Control hazard penalties can be eliminated by dynamic branch prediction.** *[NPU PreliAna 271]*  
   (a) I and II only  
   (b) I and III only  
   (c) II and III only  
   (d) I, II and III

24. **______ have been developed specifically for pipelined systems.** *[NPU PreliAna 272]*  
   (a) Utility software  
   (b) Speed up utilities  
   (c) Optimizing compilers  
   (d) None of the mentioned

25. **The pipelining process is also called as ______** *[NPU PreliAna 272]*  
   (a) Superscalar operation  
   (b) Assembly line operation  
   (c) Von Neumann cycle  
   (d) None of the mentioned

26. **The fetch and execution cycles are interleaved with the help of ______** *[NPU PreliAna 272]*  
   (a) Modification in processor architecture  
   (b) Clock  
   (c) Special unit  
   (d) Control unit

27. **In super-scalar processors, ______ mode of execution is used.** *[NPU PreliAna 272]*  
   (a) In-order  
   (b) Post order  
   (c) Out of order  
   (d) None of the mentioned

28. **Since it uses the out of order mode of execution, the results are stored in ______** *[NPU PreliAna 272]*  
   (a) Buffers  
   (b) Special memory locations  
   (c) Temporary registers  
   (d) TLB

29. **Pipe-lining is a unique feature of ______** *[NPU PreliAna 272]*  
   (a) RISC  
   (b) CISC  
   (c) ISA  
   (d) IANA

30. **What causes a data hazard in pipelining?** *[NPU PreliAna clouditorg exam]*  
   (a) Simultaneous access to memory  
   (b) Instructions requiring the same resource  
   (c) An instruction depending on the result of a previous instruction  
   (d) Branch instructions

31. **What is the primary advantage of instruction pipelining?** *[NPU PreliAna clouditorg exam]*  
   (a) Reduced memory usage  
   (b) Increased throughput  
   (c) Simplified control unit  
   (d) Reduced instruction count

32. **A processor with multiple pipelines that can execute more than one instruction per clock cycle is called a:** *[NPU PreliAna clouditorg exam]*  
   (a) Scalar processor  
   (b) Superscalar processor  
   (c) Microcontroller  
   (d) Co-processor

33. **Which technique reduces data hazards in pipelining?** *[NPU PreliAna clouditorg exam]*  
   (a) Paging  
   (b) Data forwarding (bypassing)  
   (c) Segmentation  
   (d) Virtual memory

34. **A 4-stage pipeline executes 200 instructions with no stalls (non-pipelined: 4 cycles each). The speedup is approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 2.0  
   (b) 4.00  
   (c) 3.5  
   (d) 3.94

## Addressing Modes & Instruction Formats (29)

1. **Which of the following instructions required 1-address space?** *[NPU PreliAna 251]*  
   (a) 2050  
   (b) LDA 2010  
   (c) MOV 05  
   (d) INRA

2. **Match List-1 with List-II and select the correct answer using the codes given below the lists.** *[NPU PreliAna 252]*  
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

3. **The address mode in an instruction of the form ADD 05,06 is---** *[NPU PreliAna 253]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

4. **In a certain processor, a 2 byte Jump instruction is encountered at memory address 3010 H, the Jump instruction is in PC relative mode. The instruction is JMP-7 where-7 is signed byte. Determine the Branch Target Address** *[NPU PreliAna 253]*  
   (a) 3005 H  
   (b) 3009 H  
   (c) 3003 H  
   (d) 3007 H

5. **Relative Addressing Mode is used to write Position-independent code because** *[NPU PreliAna 253]*  
   (a) The Code in this mode is easy to atomize.  
   (b) The Code in this mode is easy to relocate in the memory.  
   (c) The Code in this mode is easy to make resident.  
   (d) Code executes faster in this mode.

6. **The immediate addressing modes can be used for——** *[NPU PreliAna 253]*  
   1. Loading internal registers with initial value.
   2. Perform arithmetic or logical operation on immediate data.

   (a) Only 1  
   (b) Only 2  
   (c) Either 1 or 2  
   (d) Neither 1 nor 2

7. **Processor XYZ supports only the immediate and the direct addressing modes. Which of the following programming language data structures cannot be implemented on this processors?** *[NPU PreliAna 253]*  
   1. Pointers
   2. Arrays
   3. Records

   (a) 1, 2 and 3  
   (b) 2 and 3  
   (c) 1 and 2  
   (d) Only 1

8. **The most relevant addressing mode to write position-independent codes is** *[NPU PreliAna 254]*  
   (a) Direct mode  
   (b) Indirect mode  
   (c) Relative mode  
   (d) Indexed mode

9. **Match List-1 with List-II and select the correct answer using the codes given below the lists:** *[NPU PreliAna 254]*  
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

10. **Assume that the memory is word addressable. The number of memory references for accessing the data in executing the program completely is** *[NPU PreliAna 254]*  
   (a) 10  
   (b) 11  
   (c) 20  
   (d) 21

11. **Assume that the memory is word addressable. After the execution of this program, the content of memory location 2010 is** *[NPU PreliAna 254]*  
   (a) 100  
   (b) 102  
   (c) 101  
   (d) 110

12. **A CPU has 24-bit instructions. A program starts at address 300 (in decimal). Which one of the following is a legal program counter (all values in decimal)?** *[NPU PreliAna 255]*  
   (a) 400  
   (b) 500  
   (c) 600  
   (d) 700

13. **The memory locations 1000, 1001 and 1020 have data values 18, 1 and 16 respectively before the following program is executed.** *[NPU PreliAna 255]*  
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

14. **The addressing mode in an instruction of the form ADD 05, 06 is** *[NPU PreliAna 255]*  
   (a) absolute  
   (b) immediate  
   (c) indirect  
   (d) index

15. **An instruction is stored at location 300 with its address field at location 301. The address field has the value 400. A processor register R₁ contains the number 200. The effective as if the addressing mode is Immediate:-** *[NPU PreliAna 263]*  
   (a) 300  
   (b) 702  
   (c) 301  
   (d) None of these

16. **(Use Previous question) Index with R₁ as the index register** *[NPU PreliAna 263]*  
   (a) 30  
   (b) 700  
   (c) 600  
   (d) 301

17. **Consider an (n + k) bit instruction with a k-bit opcode and single n-bit address. Then this instruction allow —— operations and —— addressable memory cells.** *[NPU PreliAna 247]*  
   (a) 2$^k$ . 2$^{n+k}$  
   (b) 2$^{n+k}$, 2$^{n+k}$  
   (c) 2$^k$.2$^n$  
   (d) 2$^{n+k}$, 2$^{n+1}$

18. **In assembly, what does the instruction ADD R1, R2, R3 do?** *[NPU PreliAna 278]*  
   (a) Adds R1 to R2 and stores in R3  
   (b) Adds R2 and R3 and stores in R1  
   (c) Adds R1 and R3 and stores in R2  
   (d) Adds R2 to R3 and stores in R1

19. **Which of the following addressing method does the instruction, MOV AX,[BX] represent?** *[NPU PreliAna 279]*  
   (a) register indirect addressing mode  
   (b) direct addressing mode  
   (c) register addressing mode  
   (d) register relative addressing mode

20. **Which addressing mode uses actual data in the instruction?** *[NPU PreliAna 268]*  
   (a) Immediate  
   (b) Direct  
   (c) Indirect  
   (d) Register

21. **Which of the following addressing modes are suit able for program relocation at run time? (i) Absolute addressing (ii) Base addressing (iii) Relative addressing (iv) Indirect addressing** *[NPU PreliAna 271]*  
   (a) (i) and (iv)  
   (b) (i) and (ii)  
   (c) (ii) and (iii)  
   (d) (i), (ii) and (iv)

22. **The addressing mode which makes use of in-direction pointers is ______** *[NPU PreliAna 273]*  
   (a) Indirect addressing mode  
   (b) Index addressing mode  
   (c) Relative addressing mode  
   (d) Offset addressing mode

23. **______ addressing mode is most suitable to change the normal sequence of execution of instructions.** *[NPU PreliAna 273]*  
   (a) Relative  
   (b) Indirect  
   (c) Index with Offset  
   (d) Immediate

24. **The 8085 instruction MVI B, 45H (load the value 45H into register B) uses which addressing mode?** *[NPU PreliAna clouditorg exam]*  
   (a) Direct  
   (b) Register  
   (c) Register indirect  
   (d) Immediate

25. **The instruction LDA 3050H (load the accumulator with the content of memory location 3050H) uses:** *[NPU PreliAna clouditorg exam]*  
   (a) Immediate addressing  
   (b) Direct addressing  
   (c) Implicit addressing  
   (d) Register addressing

26. **In the 8085 instruction MOV B, M, the memory address of the operand is taken from the HL register pair. This is:** *[NPU PreliAna clouditorg exam]*  
   (a) Direct addressing  
   (b) Immediate addressing  
   (c) Register indirect addressing  
   (d) Implicit addressing

27. **Instructions such as RLC and RRC, which work only on the accumulator and need no operand address, use:** *[NPU PreliAna clouditorg exam]*  
   (a) Implicit addressing  
   (b) Direct addressing  
   (c) Immediate addressing  
   (d) Register indirect addressing

28. **Which addressing mode uses a register to store the address of operand?** *[NPU PreliAna clouditorg exam]*  
   (a) Immediate Addressing  
   (b) Register Addressing  
   (c) Register Indirect Addressing  
   (d) Direct Addressing

29. **Which of the following is not a form of memory ?** *[NPU PreliAna 750]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Both (a) and (b)

## Interrupts & I/O (23)

1. **In case of vectored interrupt, interrupt vector means** *[NPU PreliAna 252]*  
   (a) The branch information from the source which interrupts the system  
   (b) An address that points to a location in memory where the beginning address of the I/O service routine is stored  
   (c) Both (a) and (b)  
   (d) None of these

2. **Consider the following I/O instruction format for IBM 370 I/O channel** *[NPU PreliAna 252]*  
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

3. **Assume that the memory is byte addressable and the word size is 32 bits. If an interrupt occurs during the execution of the instruction "INC R3". What return address will be pushed on to the stack?** *[NPU PreliAna 255]*  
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

4. **A device employing INTA line for device interrupt puts the CALL instruction on the data bus while** *[NPU PreliAna 255]*  
   (a) INTA is active  
   (b) HOLD is active  
   (c) READY is active  
   (d) None of these

5. **An interrupt that can be temporarily ignored by the counter is known as** *[NPU PreliAna 255]*  
   (a) Vectored interrupt  
   (b) Non-maskable interrupt  
   (c) Maskable interrupt  
   (d) Low priority interrupt

6. **A hardware interrupt is** *[NPU PreliAna 256]*  
   (a) Also called an internal interrupt  
   (b) Also called an external interrupt  
   (c) An I/O interrupt  
   (d) A clock interrupt

7. **What is signified by the term Direct Memory Access (DMA) ?** *[NPU PreliAna 245]*  
   (a) A less efficient I/O mechanism than interrupts for single byte transfer operations.  
   (b) A class of multiprocessor computers.  
   (c) A mechanism used by the I/O system to bypass the memory management functions of an operating system.  
   (d) A more efficient I/O mechanism than 'programmed I/O' for single byte transfer operations.

8. **Which one is required while establishing the communication link between CPU and peripherals?** *[NPU PreliAna 245]*  
   (a) Synchronization mechanism  
   (b) Conversion of signal values  
   (c) Operating modes  
   (d) All of these

9. **Which one is not a type of I/O channel?** *[NPU PreliAna 246]*  
   (a) Multiplexer  
   (b) Selector  
   (c) Block-multiplexer  
   (d) None of these

10. **The interrupt request that is independent of IF flag is** *[NPU PreliAna 274]*  
   (a) NMI  
   (b) TRAP  
   (c) Divide by zero  
   (d) All of the mentioned

11. **Which type of interrupts are triggered by external devices?** *[NPU PreliAna 277]*  
   (a) Hardware interrupts  
   (b) Software interrupts  
   (c) Maskable interrupts  
   (d) Non-maskable interrupts

12. **Which of the following is a non-maskable interrupt in 8085?** *[NPU PreliAna 277]*  
   (a) RST 5.5  
   (b) RST 7.5  
   (c) RST 6.5  
   (d) TRAP

13. **Which interrupt type is used by the INT instruction in 8086?** *[NPU PreliAna 277]*  
   (a) Software interrupt  
   (b) Hardware interrupt  
   (c) Non-maskable interrupt  
   (d) TRAP

14. **During DMA transfer, the DMA controller takes over the buses to manage the transfer** *[NPU PreliAna 267]*  
   (a) Directly from CPU to memory  
   (b) Directly from memory to CPU  
   (c) Directly between the memory and registers  
   (d) Directly between the I/O device and memory

15. **Which of the following is an input-output technique?** *[NPU PreliAna 270]*  
   (a) Programmed I/O  
   (b) Interrupt I/O  
   (c) DMA  
   (d) All of these

16. **DMA stands for:** *[NPU PreliAna 270]*  
   (a) Direct Memory Allocation  
   (b) Direct Memory Access  
   (c) Data Memory Access  
   (d) Dynamic Memory Allocation

17. **Which of the following requires a device driver** *[NPU PreliAna 271]*  
   (a) Register  
   (b) Cache  
   (c) Main memory  
   (d) Disk

18. **Which of the following is hardware generated signal?** *[NPU PreliAna 552]*  
   (a) Interrupt  
   (b) Trap  
   (c) Both a) and b)  
   (d) Neither a) nor b)

19. **When an interrupt occurs, an operating system** *[NPU PreliAna 553]*  
   (a) Ignores the interrupt  
   (b) Always changes the stage of the interrupted process after processing the interrupt  
   (c) Always resumes execution of the interrupted process after processing the interrupt  
   (d) May change the state of the interrupted process to "blocked" and schedule another process

20. **DMA stands for** *[NPU PreliAna 573]*  
   (a) Direct mode action  
   (b) Direct memory access  
   (c) Digital mode action  
   (d) Digital memory acceptor

21. **A signal is a virtual interrupt which is created by which of the following** *[NPU PreliAna 573]*  
   (a) Hardware  
   (b) OS  
   (c) PCB  
   (d) TLB

22. **An interrupt in a computer system is:** *[NPU PreliAna 589]*  
   (a) A signal to the operating system that a program has crashed  
   (b) A signal indicating the completion of an I/O operation  
   (c) A request for CPU processing time  
   (d) None of the above

23. **The register that stores all interrupt requests is :** *[NPU PreliAna 752]*  
   (a) Interrupt mask register  
   (b) Interrupt service register  
   (c) Interrupt request register  
   (d) Status register

## Assembly Language & Machine Code (18)

1. **Which assembly instruction loads data from memory into a register in a typical microprocessor?** *[NPU PreliAna 274]*  
   (a) MOV  
   (b) STORE  
   (c) ADD  
   (d) JUMP

2. **Which instruction sets the carry flag?** *[NPU PreliAna 274]*  
   (a) CLC  
   (b) STC  
   (c) CLI  
   (d) STI

3. **Which instruction is used to restart execution from a specific memory location in 8085?** *[NPU PreliAna 276]*  
   (a) CALL  
   (b) JMP  
   (c) RST  
   (d) RET

4. **Which instruction in 8086 is used to halt the CPU?** *[NPU PreliAna 276]*  
   (a) JMP  
   (b) CALL  
   (c) HLT  
   (d) INT

5. **In 8086, the MOV instruction is used for:** *[NPU PreliAna 277]*  
   (a) Data transfer  
   (b) Arithmetic operation  
   (c) Logical operation  
   (d) Interrupt handling

6. **Which instruction is used to load the effective address into a register?** *[NPU PreliAna 277]*  
   (a) LEA  
   (b) LDS  
   (c) LES  
   (d) LDA

7. **In 8086, which instruction is used to divide two numbers?** *[NPU PreliAna 277]*  
   (a) DIV  
   (b) MUL  
   (c) IDIV  
   (d) IMUL

8. **Which instruction is used to multiply numbers in 8086?** *[NPU PreliAna 277]*  
   (a) ADD  
   (b) MUL  
   (c) IMUL  
   (d) INC

9. **Which of the following is a conditional jump instruction in 8086?** *[NPU PreliAna 278]*  
   (a) JMP  
   (b) CALL  
   (c) JZ  
   (d) INT

10. **The instruction RAL in 8085 performs:** *[NPU PreliAna 278]*  
   (a) Rotate left without carry  
   (b) Rotate left through carry  
   (c) Rotate right through carry  
   (d) Rotate right without carry

11. **Which instruction in assembly language can exchange the contents of two registers?** *[NPU PreliAna 278]*  
   (a) MOV  
   (b) XCHG  
   (c) CMP  
   (d) ADD

12. **Which instruction is used to increment the contents of a register in assembly language?** *[NPU PreliAna 278]*  
   (a) INC  
   (b) ADD  
   (c) MOV  
   (d) SUB

13. **The instruction CALL in 8086 is used for:** *[NPU PreliAna 278]*  
   (a) Looping  
   (b) Subroutine call  
   (c) Interrupt request  
   (d) Stack pointer initialization

14. **RET instruction in 8086 is used for:** *[NPU PreliAna 279]*  
   (a) Returning from an interrupt  
   (b) Returning from a subroutine  
   (c) Restarting execution  
   (d) Returning to DOS

15. **The two facilities provided by the debugger is ______** *[NPU PreliAna 274]*  
   (a) Trace points  
   (b) Break points  
   (c) Compile  
   (d) Both Trace and Break points

16. **What is the result of executing this MIPS instruction sequence?** *[NPU PreliAna clouditorg exam]*  
   ```text
   lw $t0, 24($s4) , add $t1, $t0, $s1, sw $t1, 16($s4)
   ```
   (a) A[4] = A[6] - g  
   (b) A[4] =A[6] + g  
   (c) A[6] = A[4] + g  
   (d) A[4] =A[6] + 24

17. **Given that the array A is stored at base address in $s4 and each element is 4 bytes, what is the byte offset for A[4]?** *[NPU PreliAna clouditorg exam]*  
   (a) 8  
   (b) 16  
   (c) 12  
   (d) 24

18. **What is the purpose of the following instruction** *[NPU PreliAna clouditorg exam]*  
   ```text
   lw $t0, 24($s4)
   ```
   (a) Load the base address of array A into $t0.  
   (b) Load the value of A[6] into $t0.  
   (c) Store the value at $t0 into memory.  
   (d) Add 24 to the value in $s4 and store in $t0.

## Control Unit & Microprogramming (18)

1. **Programming that actually controls the path of the data within the computer is called** *[NPU PreliAna 256]*  
   (a) micro programming  
   (b) system programming  
   (c) assemble language  
   (d) machine language programming

2. **The control signal indicates** *[NPU PreliAna 256]*  
   (a) whether a data is read into or written out to memory  
   (b) whether CPU is accessing memory of input/output device  
   (c) whether input/output device or memory is ready to transfer data  
   (d) All of the above

3. **The ____ unit is often known as the computer system's nerve center.** *[NPU PreliAna 256]*  
   (a) Input unit  
   (b) Output unit  
   (c) Arithmetic and logic unit  
   (d) Control unit

4. **Halt operation comes under——** *[NPU PreliAna 257]*  
   (a) Data transfer  
   (b) Control transfer  
   (c) Conversion  
   (d) I/O transfer

5. **Horizontal microinstruction have which of the following attributes?** *[NPU PreliAna 257]*  
   1. Short formats
   2. Limited ability to express parallel micro operations.
   3. Considerable encoding of the control information.

   Consider the following figure:

   ![The control inputs go to a PLA that produces the control signals, and a register feeds part of the output back to the PLA](images/control-unit-pla-control-signals-figure.jpg)

   (a) 1 and 2  
   (b) 2 and 3  
   (c) 1, 2 and 3  
   (d) None of these

6. **The above circuit represents** *[NPU PreliAna 258]*  
   1. Hard-wired control unit
   2. Micro programmed control unit

   (a) Only 1  
   (b) Only 1  
   (c) Both 1 and 2  
   (d) Either 1 or 2

7. **A micro programmed control unit** *[NPU PreliAna 258]*  
   (a) Is faster than a hard-wired control unit.  
   (b) Facilitates easy implementation of new instructions.  
   (c) is useful when very small programs are to be run.  
   (d) Usually refers to the control unit of a microprocessor.

8. **The microinstructions stored in the control memory of a processor have a width of 26 bits. Each microinstruction is divided into three fields: a micro-operation field of 13 bits, a next address field (X), and a MUX select field (Y). There are 8 status bits in the inputs of the MUX. How many bits are there in the X and Y fields, and what is the size of the control memory in number of words?** *[NPU PreliAna 258]*  
   (a) 10, 3, 1024  
   (b) 8, 5, 256  
   (c) 5, 8, 2048  
   (d) 10, 3, 512

9. **Horizontal microprogramming** *[NPU PreliAna 258]*  
   (a) Does not require use of signal decodes.  
   (b) Results in larger sized micro-instructions than vertical micro-programming.  
   (c) Uses one bit for each control signal.  
   (d) All of these

10. **Which of the following units is used to superwise each instruction in the CPU?** *[NPU PreliAna 258]*  
   (a) Control logic unit  
   (b) Accumulator  
   (c) ALU  
   (d) Control register

11. **Which of the following units is responsible for coordinating various operations using timing signals?** *[NPU PreliAna 258]*  
   (a) ALU  
   (b) control unit  
   (c) Memory unit  
   (d) 1/O unit

12. **A—— is required to translate such microprogram into executable programs that can be stored in the control memory in micro- programming.** *[NPU PreliAna 261]*  
   (a) Micro assembler  
   (b) Micro compiler  
   (c) Microprogrammed CPU  
   (d) Microprogrammed counter

13. **The program controllers for digital computers work** *[NPU PreliAna 225]*  
   (a) Synchronously  
   (b) Asynchronously  
   (c) At random  
   (d) Progressively

14. **The control unit is responsible for:** *[NPU PreliAna 268]*  
   (a) Performing arithmetic  
   (b) Storing data  
   (c) Directing data flow and execution  
   (d) Holding instructions

15. **Which organization of control unit uses hardwired control signals?** *[NPU PreliAna 269]*  
   (a) Hardwired control unit  
   (b) Microprogrammed control unit  
   (c) Both  
   (d) None

16. **Microprogramming is stored in:** *[NPU PreliAna 269]*  
   (a) RAM  
   (b) ROM  
   (c) Registers  
   (d) Cache

17. **Which is not a type of micro-operation?** *[NPU PreliAna 270]*  
   (a) Arithmetic  
   (b) Control  
   (c) Logical  
   (d) Data transfer

18. **What is the main function of the Control Unit in a computer?** *[NPU PreliAna 271]*  
   (a) To execute instructions  
   (b) To transfer data between input and output devices  
   (c) To perform arithmetic operations  
   (d) To store data

## Secondary Storage (HDD & Disk Organization) (6)

1. **In magnetic disks, data is organized on the platter in a concentric sets of rings called** *[NPU PreliAna 224]*  
   (a) Sector  
   (b) Track  
   (c) Head  
   (d) Block

2. **Which of the following is not a magnetic memory?** *[NPU PreliAna 225]*  
   (a) Core  
   (b) Disk  
   (c) Flip-flop  
   (d) Tape

3. **For a magnetic disk with concentric circular tracks, the seek latency is not linearly proportional to the seek distance due to** *[NPU PreliAna 271]*  
   (a) non-uniform distribution of requests  
   (b) arm starting and stopping inertia  
   (c) higher capacity of tracks on the periphery of the platter  
   (d) use of unfair arm scheduling policies

4. **IDE stands for ______** *[NPU PreliAna 273]*  
   (a) Integrated Device Electronics  
   (b) International Device Encoding  
   (c) Industrial Decoder Electronics  
   (d) International Decoder Encoder

5. **A Hard disk with 4 disc platters normally has 8 surfaces and ...... read/write heads** *[NPU PreliAna clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 4  
   (d) 8

6. **Before a disk drive can access any sector record, a computer program has to provide the record's disk address. What information does this address specify?** *[NPU PreliAna 716]*  
   (a) track number  
   (b) sector number  
   (c) surface number  
   (d) all of them

## RAID & Storage Architecture (3)

1. **Which RAID level provides fault tolerance and striping without parity?** *[NPU PreliAna 374]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 6

2. **Which RAID level gives the highest speed at the cost of reliability?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) RAID 5  
   (b) RAID 0  
   (c) RAID 6  
   (d) RAID 1

3. **Which RAID level uses mirroring?** *[NPU PreliAna 765]*  
   (a) RAID 0  
   (b) RAID 1  
   (c) RAID 5  
   (d) RAID 10
