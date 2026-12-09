<!-- TOC START -->
**Table of Contents** — 3 subtopics · 14 questions

MCQ **previous-year questions** for **C Programming**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Storage Classes & Scope (10)](#storage-classes--scope-10)
- [Pointers & Memory Allocation (3)](#pointers--memory-allocation-3)
- [Data Types & Variables (1)](#data-types--variables-1)

<!-- TOC END -->

---

## Storage Classes & Scope (10)




1. **Virtually memory হিসেবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 570]*  
   (a) Cache  
   (b) CPU Register  
   (c) CD-ROM  
   (d) Hard Disk

   answer: d — Hard Disk  
   explanation: Virtual memory extends RAM with space on the hard disk, where pages are swapped out and back in as needed. Cache and CPU registers are smaller and faster than RAM, not extensions of it.

2. **What is correct about the static data member of a class?** *[nipu bhai mcq 747]*  
   (a) A static member function can access only static data members of a class.  
   (b) A static data member is shared among all the object of the class.  
   (c) A static data member can be accessed directly from main().  
   (d) Both A and B.

   answer: d — Both A and B.  
   explanation: A static data member belongs to the class, not to any object, so a single copy is shared by every object of the class. And a static member function can use only static members, since it has no object (no `this`) to work with — so both statements are correct.

3. **Which memory is difficult to interface with processor ?** *[nipu bhai mcq 750]*  
   (a) Static memory  
   (b) Dynamic memory  
   (c) ROM  
   (d) None of these

   answer: b — Dynamic memory  
   explanation: Dynamic memory refreshes periodically so due to refreshment it is difficult to interface it. So answer is 'B'.

4. **In comparison with static RAM memory, the dynamic RAM memory has** *[nipu bhai mcq 750]*  
   (a) Lower bit density and higher power consumption  
   (b) Higher bit density and low power consumption  
   (c) Lower bit density and lower power consumption  
   (d) None of these

   answer: b — Higher bit density and low power consumption  
   explanation: A DRAM cell is one transistor and one capacitor, while an SRAM cell needs about six transistors, so DRAM packs far more bits in the same area (higher bit density) and uses less power per bit. The price is that DRAM must be refreshed constantly.

5. **Disadvantage of dynamic RAM over static RAM is** *[nipu bhai mcq 751]*  
   (a) Higher power consumption  
   (b) Variable speed  
   (c) Need to refresh the capacitor charge every once in two milliseconds  
   (d) Lower Packing density

   answer: c — Need to refresh the capacitor charge every once in two milliseconds  
   explanation: Each DRAM cell keeps its bit as a charge on a tiny capacitor, and that charge leaks away, so every cell has to be refreshed hundreds of times a second by extra circuitry. Static RAM uses flip-flops, which hold their state as long as the power is on and need no refresh.

6. **Which of the following is the internal memory of the system (computer) ?** *[nipu bhai mcq 751]*  
   (a) CPU register  
   (b) Cache  
   (c) Main memory  
   (d) All of these

   answer: d — All of these  
   explanation: Internal memory means the storage inside the machine that the CPU can reach directly: the CPU registers, the cache and the main memory. Disks and other external media are secondary storage, not internal memory.

7. **An advantage of memory interfacing is that** *[nipu bhai mcq 751]*  
   (a) A large memory is obtained  
   (b) Effective speed of the memory is increased  
   (c) The cost of the memory is reduced  
   (d) A volatile memory is obtained

   answer: b — Effective speed of the memory is increased  
   explanation: Memory interfacing arranges several memory chips (and levels such as cache) so that the processor is served without waiting, which raises the effective speed of the memory system as the CPU sees it.

8. **Data warehouse is** *[nipu bhai mcq 754]*  
   (a) The actual discovery phase of a knowledge discovery process  
   (b) The stage of selecting the right data for a KDD process  
   (c) A subject-oriented integrated time variant non-volatile collection of data in support of management  
   (d) None of these

   answer: c — A subject-oriented integrated time variant non-volatile collection of data in support of management  
   explanation: A data warehouse is a subject-oriented, integrated, time-variant and non-volatile collection of data built to support management decisions — that is Inmon's classic definition.

9. **Testing which performed first is ---** *[nipu bhai mcq 756]*  
   (a) Dynamic testing  
   (b) Black box testing  
   (c) White box testing  
   (d) Static testing

   answer: d — Static testing  
   explanation: Static testing — reviews, walkthroughs and inspections of the documents and the code — can be done before the program is even runnable, so it comes first. Dynamic testing needs working code to execute.

10. **Which of the following is the fastest storage location?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) L2 cache  
   (b) CPU register  
   (c) RAM  
   (d) Hard disk

   answer: b — CPU register  
   explanation: CPU registers are the fastest because they are built directly inside the CPU core, allowing the processor to access data almost instantaneously. The complete speed hierarchy from fastest to slowest is exactly as follows: Registers > L1 Cache > L2 Cache > L3 Cache > RAM (Main Memory) > Secondary Storage (Hard disk/SSD).

## Pointers & Memory Allocation (3)



1. **Which of the following statements is correct?** *[nipu bhai mcq 746]*  
   (a) Base class pointer cannot point to derived class.  
   (b) Derived class pointer cannot point to base class.  
   (c) Pointers to derived classes cannot be created.  
   (d) Pointer to base class cannot be created.

   answer: b — Derived class pointer cannot point to base class.  
   explanation: A base class pointer may legally point to a derived class object, since every derived object “is a” base object. The reverse is not allowed: a derived class pointer cannot point to a base class object, because the base object lacks the derived part.

2. **Which of the following is correct about class and structure?** *[nipu bhai mcq 746]*  
   (a) class can have member functions while structure cannot.  
   (b) class data members are public by default while that of structure are private.  
   (c) Pointer to structure or classes cannot be declared.  
   (d) class data members are private by default while that of structure are public by default.

   answer: d — class data members are private by default while that of structure are public by default.  
   explanation: The only real difference between a class and a struct in C++ is the default access: members of a class are private by default, while members of a struct are public by default. Both can have member functions and both can be pointed to.

3. **Which C function releases dynamically allocated memory?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) malloc()  
   (b) calloc()  
   (c) realloc()  
   (d) free()

   answer: d — free()  
   explanation: free(): Releases dynamically allocated memory. malloc(): Allocates a block of memory dynamically. calloc(): Allocates memory for multiple elements and initializes it to zero. realloc(): Changes the size of a previously allocated memory block.

## Data Types & Variables (1)

1. **Which one of the following policies was formulated by the European Union?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) The New Deal  
   (b) The Belt and Road Initia  
   (c) The Marshall Plan  
   (d) The Green Deal

   answer: d — The Green Deal  
   explanation: The European Green Deal is the EU's policy package for cutting net greenhouse gas emissions to zero by 2050. The New Deal was American, the Marshall Plan was American aid to Europe, and the Belt and Road Initiative is China's.
