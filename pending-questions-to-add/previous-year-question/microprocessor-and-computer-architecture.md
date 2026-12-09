<!-- TOC START -->
**Table of Contents** — 5 subtopics · 5 questions

MCQ **previous-year questions** for **Microprocessor & Computer Architecture**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Intel 8085 & 8086 Microprocessors (1)](#intel-8085--8086-microprocessors-1)
- [Memory Hierarchy (1)](#memory-hierarchy-1)
- [Interrupts & I/O (1)](#interrupts--io-1)
- [Secondary Storage (HDD & Disk Organization) (1)](#secondary-storage-hdd--disk-organization-1)
- [Addressing Modes & Instruction Formats (1)](#addressing-modes--instruction-formats-1)

<!-- TOC END -->

---

## Intel 8085 & 8086 Microprocessors (1)



1. **Intel 8086 microprocessor এর বহিঃস্থ Address bus এর width কত bit হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) 8-bit  
   (b) 16-bit  
   (c) 20-bit  
   (d) 32-bit

   answer: c — 20-bit  
   explanation: The 8086 has a 20-bit external address bus, which is why it can address 2^20 = 1 MB of memory. Its data bus is 16 bits wide.

## Memory Hierarchy (1)


1. **Which of the following is the technique that minimizes the number of write operations to main memory by updating data only in the cache memory and writing to main memory later?** *[Senior Officer (IT) 2025 nipu bhai mcq 581]*  
   (a) Overlay  
   (b) Write back  
   (c) Write protected  
   (d) Write through

   answer: b — Write back  
   explanation: Data is first updated in cache and written to main memory later.

## Interrupts & I/O (1)


1. **Which of the following is classified as an internal interrupt?** *[Senior Officer (IT) 2025 nipu bhai mcq 582]*  
   (a) Power failure  
   (b) Division by zero  
   (c) LO completion  
   (d) Memory parity error

   answer: b — Division by zero  
   explanation: Division by zero is an internal interrupt (a trap) raised by the CPU while executing an instruction. Power failure, I/O completion and memory parity errors come from outside the processor.

## Secondary Storage (HDD & Disk Organization) (1)


1. **Which of the following is major part of time taken when accessing data on the disk?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583]*  
   (a) Settle time  
   (b) Rotational delay  
   (c) Waiting time  
   (d) Seek time

   answer: d — Seek time  
   explanation: Seek time - moving the head to the right cylinder - is the largest part of a disk access, which is why disk scheduling algorithms try to shorten it.

## Addressing Modes & Instruction Formats (1)

1. **Which of the following is not a form of memory ?** *[nipu bhai mcq 750]*  
   (a) Instruction cache  
   (b) Instruction register  
   (c) Instruction opcode  
   (d) Both (a) and (b)

   answer: c — Instruction opcode  
   explanation: An instruction opcode is just the bit pattern that says which operation to perform — it is data, not a storage device. The instruction cache and the instruction register are both forms of memory.
