<!-- TOC START -->
**Table of Contents** — 2 subtopics · 6 questions

MCQ **previous-year questions** for **C Programming**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Storage Classes & Scope (4)](#storage-classes--scope-4)
- [Pointers & Memory Allocation (2)](#pointers--memory-allocation-2)

<!-- TOC END -->

---

## Storage Classes & Scope (4)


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

## Pointers & Memory Allocation (2)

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
