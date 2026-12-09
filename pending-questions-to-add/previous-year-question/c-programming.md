<!-- TOC START -->
**Table of Contents** — 6 subtopics · 26 questions

MCQ **previous-year questions** for **C Programming**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Storage Classes & Scope (14)](#storage-classes--scope-14)
- [Data Types & Variables (5)](#data-types--variables-5)
- [Pointers & Memory Allocation (4)](#pointers--memory-allocation-4)
- [Control Statements & Loops (1)](#control-statements--loops-1)
- [Programming Concepts (1)](#programming-concepts-1)
- [Operators & Expressions (1)](#operators--expressions-1)

<!-- TOC END -->

---

## Storage Classes & Scope (14)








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

11. **Which type of memory is commonly used to store firmware such as the BIOS?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

   answer: c — ROM  
   explanation: (a) RAM → Temporary data/program running অবস্থায় store করে; power off হলে data হারায়। (b) Cache → CPU-এর frequently used data/instructions দ্রুত access করার জন্য রাখে। (c) ROM → Firmware যেমন BIOS traditionally store করার জন্য ব্যবহৃত হয়। (d) Register → CPU-এর ভিতরে খুব অল্প পরিমাণে temporary data/instruction store করে।

12. **Which of the following memories is the fastest?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Hard Disk  
   (b) RAM  
   (c) Register  
   (d) Cache

   answer: c — Register  
   explanation: a Hard Disk – স্থায়ীভাবে Data/Files সংরক্ষণ করে; সবচেয়ে ধীর। (b) RAM – বর্তমানে চলমান Program ও Data সাময়িকভাবে রাখে। (c) Register – CPU-এর ভিতরে থাকে এবং সবচেয়ে দ্রুতগতির Memory। (d) Cache – CPU-এর কাছাকাছি থাকা দ্রুতগতির Memory; Register-এর চেয়ে ধীর।

13. **_____ acts as an active component in a circuit.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) Register  
   (b) Transistor  
   (c) Inductor  
   (d) Capacitor

   answer: b — Transistor  
   explanation: A transistor acts as an active component in a circuit because it can amplify signals and control current. ▪ Transistor → Active component ▪ Inductor → Passive component ▪ Capacitor → Passive component ▪ Register → Digital storage component ## Officer IT-2026 Preliminary Exam Marks:100

14. **The memory that is allocated for any object is** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Cache  
   (b) HDD  
   (c) ROM  
   (d) RAM

   answer: d — RAM  
   explanation: Cache: Fast memory used by CPU, not for object storage. HDD: Permanent storage, not directly used for object allocation. ROM: Read-only memory, cannot be used for object storage. RAM: Volatile memory where objects are allocated during program execution.

## Data Types & Variables (5)





1. **Which one of the following policies was formulated by the European Union?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) The New Deal  
   (b) The Belt and Road Initia  
   (c) The Marshall Plan  
   (d) The Green Deal

   answer: d — The Green Deal  
   explanation: The European Green Deal is the EU's policy package for cutting net greenhouse gas emissions to zero by 2050. The New Deal was American, the Marshall Plan was American aid to Europe, and the Belt and Road Initiative is China's.

2. **Which keyword is used to include classes from another package?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) include  
   (b) import  
   (c) using  
   (d) package

   answer: b — import  
   explanation: a include → C/C++-এ header file include করতে ব্যবহৃত হয়; Java-তে নয়। (b) import → অন্য package-এর class/interface ব্যবহার করার জন্য আনা হয়। (c) using → C#-এ namespace বা C++-এ namespace ব্যবহারে দেখা যায়; Java-তে নয়। (d) package → কোনো class কোন package-এর অন্তর্ভুক্ত তা declare করে।

3. **What is the output for the following C code segment?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   ```c
   int i;
   if ( printf ("0") ) i = 5;
   else  i = 3;
   printf("%d", i);
   ```

   (a) 3  
   (b) 5  
   (c) 03  
   (d) 05

   answer: d — 05  
   explanation: printf returns the number of characters it printed, so printf("0") prints 0 and returns 1, which counts as true — therefore i = 5. The program's output is the 0 from inside the condition followed by the 5, that is 05.

4. **What is the output of the following C code?** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   ```c
   int main(){
   int arr[5] = {1,2,3,4,5};
   int *p = (arr + 2); printf("%d", p[-1]); return 0;
   }
   ```

   (a) 2  
   (b) 3  
   (c) undefined behaviour  
   (d) Compilation error

   answer: a — 2  
   explanation: | 1 | 2 | 3 | 4 | 5 | |---|---|---|---|---| | 0 | 1 | 2 | 3 | 4 | int arr[5] = {1,2,3,4,5}; Elements are: arr[0] = 1, arr[1] = 2, arr[2] = 3, arr[3] = 4, arr[4] = 5 Now, int \\*p = (arr + 2); This means p points to arr[2], which is the value 3. Now the statement: p[-1] In C, p[i] is equivalent to \\*(p + i). So, p[-1] = \\*(p - 1) and (p - 1) points to arr[1] and arr[1] = 2 Therefore, Output: 2

5. **Which one below declares a function pointer (f) pointing to a function taking an int and a float and returning a double?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) double \\*f (int, float)  
   (b) double (\\*f) (int, float)  
   (c) (\\*double) f (int, float)  
   (d) double f\\* (int, float)

   answer: b — double (\\*f) (int, float)  
   explanation: ```c double (\*f)(int, float); ``` Break it down: - double → function returns a double - (\\*f) → f is a pointer - (int, float) → points to a function that takes \*\*int\*\* and \*\*float\*\* as parameters So: ```c double (\*f) (int, float) ``` \*\*Important difference:\*\* ```c double \*f(int, float); ``` This means \*\*f is a function returning a pointer to double\*\*, NOT a function pointer.

## Pointers & Memory Allocation (4)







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

4. **Which Java keyword is used to allocate memory and create a new object?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) class  
   (b) new  
   (c) delete  
   (d) malloc

   answer: b — new  
   explanation: a class → একটি class declare/define করতে ব্যবহৃত হয়। (b) new → নতুন object তৈরি করে এবং memory allocate করে। (c) delete → Java-তে object delete করার জন্য delete keyword নেই। (d) malloc → C/C++-এ dynamic memory allocation-এর জন্য ব্যবহৃত হয়; Java-তে নয়।

## Control Statements & Loops (1)


1. **What does the 'continue' statement do inside a loop?** *[49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) exits the loop entirely  
   (b) terminates the program  
   (c) re-execute the loop twice  
   (d) skip the rest of the current iteration and move to the next

   answer: d — skip the rest of the current iteration and move to the next  
   explanation: Continue keyword is used to skip the rest of a loop and carry on from the top of the loop again. \*\*Example:\*\* ```c for(int i = 1; i <= 5; i + + ) { if(i == 3) continue; printf("%d ", i); } ``` Output: 1 2 4 5

## Programming Concepts (1)


1. **_______is used in C to write a single character to a file.** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) fputs()  
   (b) fprintf()  
   (c) fputc()  
   (d) fwrite()

   answer: c — fputc()  
   explanation: fputc() in C is used to \*\*write a single character\*\* to a file. fputc('A', fp); // writes character 'A' to file pointed by fp | Function | Use | |---|---| | fputs() | Used to write string to a file | | fprintf() | Used to write formatted data to a file | | fputc() | Used to write a single character to a file | | fwrite() | Used to write binary/block data to a file |

## Operators & Expressions (1)


1. **Find the output of the following code snippet:** *[49th Special BCS (Computer Science) nipu bhai mcq 847]*  
   ```c
   #include<stdio.h>
   #define MULTIPLY(a,b) a/b int main()
   {
   int x = 5, y = 2, result;
   result = MULTIPLY(y + x, y + x); printf("%d", result);
   return 0;
   }
   ```

   (a) 1  
   (b) 7  
   (c) 9  
   (d) Runtime error

   answer: c — 9  
   explanation: Here, Macro- #define MULTIPLY(a,b) a/b Macro Call- result = MULTIPLY(y + x, y + x); = y + x/y + x = 2 + 5/2 + 5 = 2 + 2 + 5 = 9. Macro parameters work as a placeholder, they're just text substitution, not real values being computed and passed. Basic syntax of macro parameters - #define NAME(param1, param2) some_expression_using_param1_and_param2 \*\*Example:\*\* #define SQUARE(x) x\\\*x Here, MULTIPLY(a,b) = MULTIPLY(y + x, y + x); # a substituted by y + x also b substituted by y + x So, MULTIPLY(y + x, y + x) = y + x/y + x = 2 + 5/2 + 5 = 2 + 2 + 5 = 9 ## 49ᵗʰ Special BCS-2025 — Information and Communication Technology (281) — Exam: 10.10.2025
