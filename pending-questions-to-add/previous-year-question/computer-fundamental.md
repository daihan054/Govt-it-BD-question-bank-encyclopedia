<!-- TOC START -->
**Table of Contents** — 4 subtopics · 36 questions

MCQ **previous-year questions** for **Computer Fundamental**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Computer Fundamentals & Generations (30)](#computer-fundamentals--generations-30)
- [ICT & Emerging Technology (4)](#ict--emerging-technology-4)
- [Hardware Components & Peripherals (1)](#hardware-components--peripherals-1)
- [Number Systems & Data Representation (1)](#number-systems--data-representation-1)

<!-- TOC END -->

---

## Computer Fundamentals & Generations (30)


1. **Address block 192.168.16.0/20 contains ________ IP addresses.** *[49th BCS nipu bhai mcq 482]*  
   (a) 1024  
   (b) 4096  
   (c) 2048  
   (d) 65536

   answer: b — 4096  
   explanation: A /20 prefix leaves 32 - 20 = 12 host bits, so the block holds 2^12 = 4,096 addresses.

2. **C programming এ নিচের কোনটি Invalid variable name?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Average  
   (b) No#of-students  
   (c) Xyz  
   (d) y23z

   answer: b — No#of-students  
   explanation: A C identifier may use only letters, digits and the underscore and must not start with a digit, so No#of-students is invalid - it contains '#' and '-'. The other three are valid names.

3. **নিচের কোন Operation টি CPU তে দ্রুত কাজ করে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Multiplication  
   (b) Bitwise OR  
   (c) Addition  
   (d) Division

   answer: b — Bitwise OR  
   explanation: A bitwise OR is a single pass over the bits with no carry or borrow, so the ALU finishes it in one cycle - faster than addition, and far faster than multiplication or division.

4. **Issuance of cash through terminal outside bank is an example of** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) terminals  
   (b) interfaces  
   (c) hardware devices  
   (d) telecommunication

   answer: a — terminals  
   explanation: Cash dispensed by a machine outside the bank comes from a terminal - an ATM is a remote terminal of the bank's system.

5. **How many layer internet protocol suites?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) 7  
   (b) 5  
   (c) 3  
   (d) 4

   answer: d — 4  
   explanation: The TCP/IP protocol suite has four layers: network access (link), internet, transport and application. The OSI model is the one with seven.

6. **What of the following is a useful technique of Password security?** *[Senior Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Storing passwords in a text file  
   (b) Encryption  
   (c) Salted Hash  
   (d) Plain text storage

   answer: c — Salted Hash  
   explanation: A salted hash is the sound way to keep passwords: the hash cannot be reversed and the per-user salt defeats rainbow tables. Plain text or a text file stores them readable, and plain encryption can be undone with the key.

7. **Direct Memory Access allows:** *[49th Special BCS nipu bhai mcq 570]*  
   (a) CPU to execute instructions while I/O transfers data directly to memory  
   (b) Only CPU controlled data transfer  
   (c) memory to execute instructions independently  
   (d) Reducing cache hi Sequential

   answer: a — CPU to execute instructions while I/O transfers data directly to memory  
   explanation: DMA lets a controller move data between a device and memory on its own, so the CPU is free to execute instructions instead of copying every word itself.

8. **The maximum number of processes that can be in ready state in computer system with n CPU's is—** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 583]*  
   (a) n  
   (b) n^2  
   (c) 2n  
   (d) indepent of n

   answer: d — indepent of n  
   explanation: The ready state is a queue in memory, and its length does not depend on how many CPUs there are - n CPUs only limit how many can be running at once, not how many can be ready.

9. **How many stacks are required for evaluation of prefix expression?** *[nipu bhai mcq 732]*  
   (a) one  
   (b) two  
   (c) three  
   (d) four

   answer: b — two  
   explanation: 2 stacks are required for evaluation of prefix expression, one for integers and one for characters.

10. **While evaluating a prefix expression, the string is read from?** *[nipu bhai mcq 732]*  
   (a) left to right  
   (b) right to left  
   (c) center to right  
   (d) center to left to right

   answer: b — right to left  
   explanation: The string is read from right to left because a prefix string has operands to its right side.

11. **A data dictionary is a special file that contains:** *[nipu bhai mcq 740]*  
   (a) The name of all fields in all files.  
   (b) The width of all fields in all files.  
   (c) The data type of all fields in all files.  
   (d) All of the above.

   answer: d — All of the above.  
   explanation: The data dictionary (system catalogue) stores metadata about the database: the names of all the fields, their data types and their widths, plus constraints and index information — so all of the listed items are in it.

12. **The ______ operator is used to compare a value to a list of literals values that have been specified.** *[nipu bhai mcq 740]*  
   (a) BETWEEN  
   (b) ANY  
   (c) IN  
   (d) ALL

   answer: a — BETWEEN  
   explanation: The IN operator compares a value against an explicit list of literals, as in `WHERE city IN ('Dhaka','Khulna')`. BETWEEN compares against a range, not a list. NOTE: the book keys BETWEEN, which is wrong for this wording — the answer should be IN.

13. **A data manipulation command the combines the records from one or more tables is called** *[nipu bhai mcq 740]*  
   (a) SELECT  
   (b) PROJECT  
   (c) JOIN  
   (d) PRODUCT

   answer: c — JOIN  
   explanation: JOIN is the operation that combines the records of two or more tables by matching values in related columns. SELECT only chooses rows from what it is given, and PROJECT chooses columns.

14. **______ data type can store unstructured data** *[nipu bhai mcq 741]*  
   (a) RAW  
   (b) CHAR  
   (c) NUMERIC  
   (d) VARCHAR

   answer: a — RAW  
   explanation: The RAW data type stores raw, unstructured binary data exactly as given, with no character-set conversion — so it is used for things like images or encoded blobs. CHAR and VARCHAR hold text and NUMERIC holds numbers.

15. **Functional Dependencies are the types of constraints that are based on______** *[nipu bhai mcq 743]*  
   (a) Key  
   (b) Key revisited  
   (c) Superset key  
   (d) None of the mentioned

   answer: a — Key  
   explanation: Key is the basic element needed for the constraints.

16. **We indicate roles in E-R diagrams by labeling the lines that connect ______ to ______** *[nipu bhai mcq 744]*  
   (a) Diamond ,diamond  
   (b) Rectangle, diamond  
   (c) Rectangle, rectangle  
   (d) Diamond, rectangle

   answer: d — Diamond, rectangle  
   explanation: Diamond represents a relationship set and rectangle represents a entity set.

17. **OOPs is invented by ______** *[nipu bhai mcq 744]*  
   (a) Andrea Ferro  
   (b) Dennis Ritchie  
   (c) Adele Goldberg  
   (d) Alan Kay

   answer: d — Alan Kay  
   explanation: Alan Kay is credited with the object-oriented idea — he coined the term “object-oriented programming” and led the Smalltalk work at Xerox PARC.

18. **In oops public, private & protected are** *[nipu bhai mcq 744]*  
   (a) Classes  
   (b) Access Modifiers  
   (c) Interfaces  
   (d) Method signature

   answer: b — Access Modifiers  
   explanation: public, private and protected are access modifiers (access specifiers). They control from where a member can be used: everywhere, only inside its own class, or inside the class and its subclasses.

19. **Which of the following is an abstract data type?** *[nipu bhai mcq 744]*  
   (a) Double  
   (b) String  
   (c) Int  
   (d) Class

   answer: d — Class  
   explanation: A class is an abstract data type: it bundles data with the operations allowed on that data and hides how the data is stored, so the user works through its interface. int, double and String are built-in (primitive or library) types.

20. **Which statement is TRUE regarding protected members?** *[nipu bhai mcq 745]*  
   (a) They can be accessed from anywhere  
   (b) They can be accessed directly by derived classes  
   (c) They can only be accessed inside the same class  
   (d) They cannot be inherited

   answer: b — They can be accessed directly by derived classes  
   explanation: private → class itself/friends protected → class + derived classes/friends public → accessible according to language/object interface rules

21. **Which of the following is a universal class for exception handling?** *[nipu bhai mcq 745]*  
   (a) Object  
   (b) Errors  
   (c) Exceptions  
   (d) Maths

   answer: c — Exceptions  
   explanation: The Exception class is the universal base class used for exception handling — every exception you normally catch is an Exception or one of its subclasses, so `catch(Exception e)` catches them all.

22. **Which among the following handles the undefined class exception in the program?** *[nipu bhai mcq 745]*  
   (a) ClassNotFound  
   (b) NoClassException  
   (c) ClassFoundException  
   (d) ClassNotFoundException handles the undefined class exception in program

   answer: c — ClassFoundException  
   explanation: The exception raised when a class cannot be found at runtime is ClassNotFoundException. NOTE: the book keys “ClassFoundException”, which is not a real class — the correct answer is the ClassNotFoundException option.

23. **How many catch blocks can you use with a single Try block?** *[nipu bhai mcq 746]*  
   (a) Only 2  
   (b) Only 1  
   (c) Maximum 256  
   (d) As many as required

   answer: d — As many as required  
   explanation: A single try block may be followed by as many catch blocks as you need, one per exception type, and the first matching one runs. There is no fixed limit.

24. **Which of the following term is used for a function defined inside a class?** *[nipu bhai mcq 746]*  
   (a) Member Variable  
   (b) Member function  
   (c) Class function  
   (d) Classic function

   answer: b — Member function  
   explanation: A function defined inside a class is called a member function (a method in Java terminology). Data declared inside the class is a member variable.

25. **Which of the following statements is correct?** *[nipu bhai mcq 747]*  
   (a) Class is an instance of an object.  
   (b) Object is an instance of a class.  
   (c) Class is an instance of data type.  
   (d) None

   answer: b — Object is an instance of a class.  
   explanation: A class is the blueprint and an object is one instance created from it. So “object is an instance of a class” is the correct statement.

26. **The time required for a gate or inverter to change its state is called** *[nipu bhai mcq 748]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

   answer: c — Propagation time  
   explanation: Propagation delay (propagation time) is the time a gate takes to change its output after its input changes. Rise and decay times describe the shape of a single pulse edge, not the gate's response.

27. **Parallel adders are** *[nipu bhai mcq 749]*  
   (a) combinational logic circuits  
   (b) sequential logic circuits  
   (c) both (a) and (b)  
   (d) None of these

   answer: a — combinational logic circuits  
   explanation: A parallel adder is built only from full adders whose outputs depend on the current inputs, with no memory elements, so it is a combinational logic circuit. Sequential circuits are the ones that use flip-flops and remember past inputs.

28. **Which one of the following logic expressions is incorrect?** *[nipu bhai mcq 750]*  
   (a) 1 ⊕ 0 = 1  
   (b) 1 ⊕ 1 ⊕ 0 = 1  
   (c) 1 ⊕ 1 ⊕ 1 = 1  
   (d) 1 ⊕ 1 = 0

   answer: b — 1 ⊕ 1 ⊕ 0 = 1  
   explanation: XOR gives 1 only when an odd number of its inputs are 1. So 1⊕0 = 1, 1⊕1 = 0 and 1⊕1⊕1 = 1 are all right, but 1⊕1⊕0 = 0, not 1 — that expression is the incorrect one.

29. **Desirable characteristic(s) of a memory system is(are)** *[nipu bhai mcq 750]*  
   (a) Speed and reliability  
   (b) Low power consumption  
   (c) Durability and compactness  
   (d) All

   answer: d — All  
   explanation: A good memory system should be fast and reliable, consume little power, and be durable and compact — all of the listed properties are desirable, which is why the answer is all.

30. **The minimum time delay required between initiation of two successive memory operations is called** *[nipu bhai mcq 750]*  
   (a) Memory cycle time  
   (b) Memory access time  
   (c) Transmission time  
   (d) Fetch Time

   answer: a — Memory cycle time  
   explanation: Memory cycle time is the minimum delay the memory needs between the start of one operation and the start of the next. Access time is only the time from a request until the data is available, and it is shorter than the cycle time.

## ICT & Emerging Technology (4)


1. **How many layers are there in the software part of networking framework?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 485]*  
   (a) Three  
   (b) Sever  
   (c) Four  
   (d) Five

   answer: b — Sever  
   explanation: Counting the software part of the networking framework, the book's answer is seven - the seven layers of the OSI model, which are implemented in software above the hardware.

2. **Extranet allows—** *[Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 485]*  
   (a) insiders only  
   (b) authorized outsides only  
   (c) all outside  
   (d) both inside and authentic outsides

   answer: d — both inside and authentic outsides  
   explanation: An extranet opens part of an organisation's private network to chosen outsiders - suppliers or partners - while insiders keep full access. So both insiders and authorised outsiders can use it.

3. **Which of the following is not antivirus software?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 510], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 525]*  
   (a) Win-pro  
   (b) AVG  
   (c) MeAfee  
   (d) Symantec

   answer: a — Win-pro  
   explanation: Win-pro is not an antivirus product. AVG, McAfee and Symantec are all well-known antivirus vendors.

4. **Which of the following is an Administrative Control?** *[Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Security Guards  
   (b) User Training Program  
   (c) Smart Cards  
   (d) Encryption

   answer: b — User Training Program  
   explanation: A user training program is an administrative control: it works through policy and people rather than hardware or code. Security guards are a physical control, and smart cards and encryption are technical controls.

## Hardware Components & Peripherals (1)


1. **Main Memory কোনটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 482]*  
   (a) RAM  
   (b) ROM  
   (c) HDD  
   (d) Floppy

   answer: a — RAM  
   explanation: RAM is the main memory - the CPU reads and writes program data there directly while a program runs. ROM holds firmware, and a hard disk and a floppy are secondary storage.

## Number Systems & Data Representation (1)

1. **The number of full and half-adders required to add 16-bit numbers is** *[nipu bhai mcq 748]*  
   (a) 8 half-adders, 8 full-adders  
   (b) 1 half-adder, 15 full-adders  
   (c) 16 half-adders, 0 full-adders  
   (d) 4 half-adders, 12 full-adders

   answer: b — 1 half-adder, 15 full-adders  
   explanation: The one half-adder can add the least significant bit of the two numbers. Full adders are required to add the remaining 15 bits as they all involve adding carries.
