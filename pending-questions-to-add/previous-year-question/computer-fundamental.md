<!-- TOC START -->
**Table of Contents** — 6 subtopics · 178 questions

MCQ **previous-year questions** for **Computer Fundamental**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Computer Fundamentals & Generations (154)](#computer-fundamentals--generations-154)
- [Hardware Components & Peripherals (11)](#hardware-components--peripherals-11)
- [ICT & Emerging Technology (6)](#ict--emerging-technology-6)
- [Number Systems & Data Representation (5)](#number-systems--data-representation-5)
- [Acronyms & Abbreviations (1)](#acronyms--abbreviations-1)
- [Operating & Booting Basics (1)](#operating--booting-basics-1)

<!-- TOC END -->

---

## Computer Fundamentals & Generations (154)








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

31. **Four memory chips of 16 x 4 size have their address bases connected together. The system will be of size** *[nipu bhai mcq 751]*  
   (a) 64 x 64  
   (b) 16 x 16  
   (c) 32 x 16  
   (d) 256 x 1

   answer: b — 16 x 16  
   explanation: Connecting the address buses together means all four chips are addressed at the same time, so the number of locations stays 16, while their four-bit data outputs line up side by side to give 4 × 4 = 16 bits per location. The result is a 16 × 16 memory.

32. **Which of the following propositions is tautology?** *[nipu bhai mcq 752]*  
   (a) (p v q)→q  
   (b) p v (q→p)  
   (c) p v (p→q)  
   (d) Both (b) & (c)

   answer: c — p v (p→q)  
   explanation: p ∨ (p → q) is always true: if p is true the first part is true, and if p is false then p → q is true, so the disjunction holds in every case — that is a tautology. (p ∨ q) → q fails when p is true and q is false.

33. **Which of the proposition is p^ (~ p v q) is** *[nipu bhai mcq 752]*  
   (a) A tautology  
   (b) A contradiction  
   (c) Logically equivalent to p ^ q  
   (d) All of above

   answer: c — Logically equivalent to p ^ q  
   explanation: Using the distributive law, p ∧ (¬p ∨ q) = (p ∧ ¬p) ∨ (p ∧ q) = F ∨ (p ∧ q) = p ∧ q. So the expression is logically equivalent to p ∧ q — neither a tautology nor a contradiction.

34. **Which of the following is/are tautology?** *[nipu bhai mcq 752]*  
   (a) a v b → b ^ c  
   (b) a ^ b → b v c  
   (c) a v b → (b → c)  
   (d) None of these

   answer: b — a ^ b → b v c  
   explanation: a ∧ b → b ∨ c is a tautology: the only way it could fail is a ∧ b true and b ∨ c false, but if a ∧ b is true then b is true, which makes b ∨ c true as well. So it can never be false.

35. **What can we correctly say about proposition P1:** *[nipu bhai mcq 752]*  
   P1 : (p v ˥q) ^ (q →r) v (r v p) [nipu bhai mcq 752]

   (a) P1 is tautology  
   (b) P1 is satisfiable  
   (c) If p is true and q is false and r is false, the P1 is true  
   (d) If p as true and q is true and r is false, then P1 is true

   answer: c — If p is true and q is false and r is false, the P1 is true  
   explanation: Put p = T, q = F, r = F into P1 = (p ∨ ¬q) ∧ (q → r) ∨ (r ∨ p). Then p ∨ ¬q = T, q → r = T, so the conjunction is T, and r ∨ p = T as well — P1 is true for that assignment. P1 is satisfiable but not a tautology, so the precise statement that holds is the one about this assignment.

36. **˥(P → Q) is equivalent to** *[nipu bhai mcq 752]*  
   (a) P ^ ˥Q  
   (b) P ^ Q  
   (c) ˥P v Q  
   (d) None of these

   answer: a — P ^ ˥Q  
   explanation: p → q is false only when p is true and q is false, so its negation is exactly “p is true and q is false” — that is, p ∧ ¬q.

37. **In propositional logic , which of the following is equivalent to p → q?** *[nipu bhai mcq 752]*  
   (a) ~p → q  
   (b) ~p v q  
   (c) ~p v~ q  
   (d) p →q

   answer: b — ~p v q  
   explanation: By definition p → q is false only when p is true and q false, which is the same truth table as ¬p ∨ q. This equivalence is the one used to remove implications from a formula.

38. **Which of the following tag is used to mark the beginning of a paragraph ?** *[nipu bhai mcq 753]*  
   (a) \<TD>  
   (b) \<br>  
   (c) \<P>  
   (d) \<TR>

   answer: c — \<P>  
   explanation: The <P> tag marks the beginning of a paragraph. <BR> only breaks a line, while <TD> and <TR> belong to tables.

39. **The attribute of \<form> tag** *[nipu bhai mcq 753]*  
   (a) Method  
   (b) Action  
   (c) Both (a)&(b  
   (d) None of these

   answer: c — Both (a)&(b  
   explanation: A <form> tag carries both the method attribute, which says whether the data goes by GET or POST, and the action attribute, which gives the URL that receives the data — so both are form attributes.

40. **www is based on which model?** *[nipu bhai mcq 753]*  
   (a) Local-server  
   (b) Client-server  
   (c) 3-tier  
   (d) None of these

   answer: b — Client-server  
   explanation: The World Wide Web follows the client-server model: a browser (the client) sends a request and a web server returns the page. The two sides can be on completely different machines and platforms.

41. **Which of the tag is used to creates a number list?** *[nipu bhai mcq 753]*  
   (a) \<LI>  
   (b) \<OL>  
   (c) \<LI> and \<OL>  
   (d) None of these

   answer: c — \<LI> and \<OL>  
   explanation: A numbered list needs the <OL> (ordered list) container with an <LI> tag for each item, so both tags are used together — <OL> alone would have no items and <LI> alone would have no numbering.

42. **How can you make an e-mail link?** *[nipu bhai mcq 753]*  
   (a) \<mail href +"xxx@y.com">  
   (b) \<a href ="mail to: xxx@y.com">  
   (c) \<a href = "xxx@y.com">  
   (d) Both (b) and (c)

   answer: b — \<a href ="mail to: xxx@y.com">  
   explanation: An e-mail link uses the mailto: scheme inside an ordinary anchor: <a href="mailto:xxx@y.com">. Writing the address with no scheme would make the browser treat it as a file name.

43. **The advantage of using prewritten software packages is** *[nipu bhai mcq 755]*  
   (a) saves time and cost  
   (b) eliminates writing program  
   (c) eliminates program testing  
   (d) all of these

   answer: d — all of these  
   explanation: A ready-made (prewritten) software package saves both development time and cost, removes the need to write the program yourself and comes already tested by the vendor, so all the listed benefits apply.

44. **The first step of the implementation phase is** *[nipu bhai mcq 755]*  
   (a) select the computer  
   (b) announce the implementation project  
   (c) implementation planning  
   (d) prepare physical facilities

   answer: c — implementation planning  
   explanation: The implementation phase begins with implementation planning — deciding the tasks, the schedule, the people and the resources. Announcing the project, choosing the computer and preparing the site all follow that plan.

45. **Includes acquisition testing, training and conversion to a new system** *[nipu bhai mcq 755]*  
   (a) computer industry  
   (b) implementation process  
   (c) Hardware  
   (d) software

   answer: c — Hardware  
   explanation: Acquiring the equipment, testing it, training the users and converting over to the new system are the activities of the implementation process. NOTE: the book keys “Hardware”, which does not fit the description — the implementation process option is the right one.

46. **Modifying an operational system by adding Internet Web site access would be an example of** *[nipu bhai mcq 755]*  
   (a) Documentation  
   (b) systems maintenance  
   (c) system developments  
   (d) none of these

   answer: b — systems maintenance  
   explanation: Adding a web front end to a system that is already running is a change to an existing system, which is systems maintenance. New development means building a system that did not exist before.

47. **Planning and controlling data centre operations, is** *[nipu bhai mcq 755]*  
   (a) operations management  
   (b) data center  
   (c) development center  
   (d) information center

   answer: a — operations management  
   explanation: Planning and controlling the day-to-day running of a data centre — scheduling jobs, staffing shifts, monitoring hardware — is operations management.

48. **the testing have been stopped When ______** *[nipu bhai mcq 755]*  
   (a) the faults have been fixed  
   (b) all the tests run  
   (c) the time completed  
   (d) the risk are resolved

   answer: d — the risk are resolved  
   explanation: In practice testing stops when the project's risks have been resolved to an acceptable level — no amount of testing can prove a program has no faults, so the decision is a risk decision rather than “all the tests have run”.

49. **______ is not Structural Testing?** *[nipu bhai mcq 756]*  
   (a) Parallel  
   (b) Acceptance  
   (c) Stress  
   (d) Regression

   answer: b — Acceptance  
   explanation: Structural testing looks inside the system — parallel, stress and regression testing all exercise its internal behaviour. Acceptance testing is done from the user's point of view against the requirements, so it is not structural.

50. **Verification is ______** *[nipu bhai mcq 756]*  
   (a) Making sure that it is what the user really wants  
   (b) Checking that we are building the right system  
   (c) Checking that we are building the system right  
   (d) Performed by an independent test team

   answer: c — Checking that we are building the system right  
   explanation: Verification asks “are we building the system right?” — that is, does the work match the specification at each stage. Validation is the other question, “are we building the right system?”, which checks it against what the user actually needs.

51. **Software mistakes during coding are known as ______** *[nipu bhai mcq 756]*  
   (a) Errors  
   (b) Bugs  
   (c) Failures  
   (d) defects

   answer: b — Bugs  
   explanation: A mistake made by the programmer while coding leaves a bug (also called a defect) in the software; when that bug is executed it causes a failure. The book keys “bugs” for the coding mistake itself.

52. **In which topology does the failure of a single communication link generally have the least effect on overall connectivity?** *[nipu bhai mcq 757]*  
   (a) Bus  
   (b) Ring  
   (c) Star  
   (d) Full mesh

   answer: d — Full mesh  
   explanation: In a full mesh, every pair of nodes has a direct link. For n nodes: Number of links=n(n−1)/2 For 5 nodes: 5(4)/2 = 10 There are multiple alternative paths, so reliability is very high.

53. **The hexadecimal number 3A7 is equal to which decimal number?** *[nipu bhai mcq 763]*  
   (a) 839  
   (b) 935  
   (c) 947  
   (d) 967

   answer: b — 935  
   explanation: Hexadecimal → Decimal: 3A7 = 3 × 16² + A × 16¹ + 7 A = 10 = 3 × 256 + 10 × 16 + 7 = 768 + 160 + 7 = 935

54. **The decimal value of binary 10110110 is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) 172  
   (b) 180  
   (c) 182  
   (d) 190

   answer: c — 182  
   explanation: Quick Trick: | Binary digit | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 0 | |---|---|---|---|---|---|---|---|---| | Position value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | Add only the position values where the binary digit is 1: 128 + 32 + 16 + 4 + 2 = 182.

55. **The expression A + A' B simplifies to:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   (a) A  
   (b) A'B  
   (c) AB  
   (d) A + B

   answer: d — A + B  
   explanation: A + A' \\* B = (A+A') (A + B) [We know: A + A′ = 1] = 1(A + B) = A + B

56. **What is the final value of x?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   ```c
   x = 0;
   for (i=1; i<=5; i++) {
   if (i % 2 == 0) continue;
   x = x + 1;
   }
   ```

   (a) 15  
   (b) 9  
   (c) 6  
   (d) 12

   answer: 3 — none of the printed options  
   explanation: Initially, x=0 The loop runs from i= 1 to i= 5 i = 1 → Odd → x = 1 i = 2 → Even → Skip (continue) i = 3 → Odd → x = 2 i = 4 → Even → Skip (continue) i = 5 → Odd → x = 3 Therefore, the final value of x = 3

57. **Given,** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 769]*  
   ```c
   int a[ ] = { 10, 20, 30, 40 }
   int *p = a;
   p++;
   *p = *p + 5;
   ```
   **What is a[0] + a[1] ?**

   (a) 35  
   (b) 30  
   (c) 25  
   (d) 15

   answer: a — 35  
   explanation: `p = a` points at a[0]; `p++` moves it to a[1]; then `\*p = \*p + 5` changes a[1] from 20 to 25. So a[0] + a[1] = 10 + 25 = 35.

58. **How many values does f(3) print?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 770]*  
   ```c
   void f(int n) {
   if (n>0)
   {
   f(n − 1);
   print n;
   f(n − 1);
   }
   ```

   (a) 3  
   (b) 6  
   (c) 7  
   (d) 8

   answer: c — 7  
   explanation: Using the recurrence: T(n) = 2T(n − 1) + 1 T(3) = 2(3) + 1 = 7

59. **Which architecture decomposes an application into small, independently deployable services?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Microservices  
   (b) Monolithic  
   (c) Layered  
   (d) Peer-to-peer

   answer: a — Microservices  
   explanation: Microservices: Small, independently deployable services. Monolithic: Entire application is built as one unit. Layered: Application is organized into logical layers. Peer-to-peer: Systems communicate directly without a central server.

60. **"A class should have only one reason to change" describes:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Single Responsibility Principle  
   (b) Open/Closed Principle  
   (c) Liskov Substitution Principle  
   (d) Interface Segregation Principle

   answer: a — Single Responsibility Principle  
   explanation: “One reason to change” is the Single Responsibility Principle: a class should do one job only, so a change in one requirement touches one class. Open/Closed is about extending without modifying, Liskov about substituting subclasses, and Interface Segregation about keeping interfaces small.

61. **The cosine similarity between vectors (1, 2, 2) and (2, 1, 2) is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) 8/9  
   (b) 2/3  
   (c) 1/3  
   (d) 1

   answer: a — 8/9  
   explanation: Cosine similarity = (a·b)/(|a||b|). Here a·b = 1×2 + 2×1 + 2×2 = 8, and both vectors have length √(1+4+4) = 3, so the similarity is 8/(3×3) = 8/9.

62. **Which of the following is a valid C variable name?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) 2 value  
   (b) total_marks  
   (c) float  
   (d) total-marks

   answer: b — total_marks  
   explanation: total_marks: Valid – underscores are allowed in C variable names. 2 value: Invalid – variable names cannot start with a digit or contain spaces. float: Invalid – float is a reserved keyword in C. total-marks: Invalid – hyphens (-) are not allowed in variable names.

63. **If log x = 2 and log y = 3 then log (x²y) is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 7  
   (b) 8  
   (c) 10  
   (d) 12

   answer: a — 7  
   explanation: log(x²y) = 2·log x + log y = 2×2 + 3 = 7, using the rules log(ab) = log a + log b and log(aⁿ) = n·log a.

64. **Given that a + b = 12 and a² + b² = 74. Find the value of (a − b)² ?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 4  
   (b) 2  
   (c) 8  
   (d) 16

   answer: a — 4  
   explanation: (a − b)² = 2(a² + b²) − (a + b)² = 2 × 74 − 12² = 148 − 144 = 4.

65. **Find the least positive number that leaves a remainder of 4 when divided by 5, 6, or 8 and is also a multiple of 11.** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 364  
   (b) 244  
   (c) 604  
   (d) 484

   answer: d — 484  
   explanation: A number leaving remainder 4 on division by 5, 6 and 8 has the form 120k + 4, because LCM(5, 6, 8) = 120. Testing 124, 244, 364, 484 … the first one divisible by 11 is 484 = 11 × 44.

66. **Out of 50 students in a class, 32 passed in Bangla, 28 passed in English, and 6 failed in both. How many passed in both subjects?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 14  
   (b) 18  
   (c) 16  
   (d) 20

   answer: c — 16  
   explanation: If 6 failed in both, then 50 − 6 = 44 passed in at least one subject. By the inclusion–exclusion rule, both = 32 + 28 − 44 = 16 students.

67. **A job can be finished in 40 days by either 3 men or 5 boys. How long will 6 men and 10 boys take to finish it together?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 10 days  
   (b) 8 days  
   (c) 12 days  
   (d) 15 days

   answer: a — 10 days  
   explanation: Three men finish the job in 40 days, so one man does 1/120 of it per day; five boys finish it in 40 days, so one boy does 1/200 per day. Six men and ten boys together do 6/120 + 10/200 = 1/20 + 1/20 = 1/10 per day, so they need 10 days.

68. **A father is three times as old as his son. After 12 years, he will be twice as old as his son. What is the son's present age?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 10 years  
   (b) 12 years  
   (c) 14 years  
   (d) 16 years

   answer: b — 12 years  
   explanation: Let the son be s, so the father is 3s. After 12 years 3s + 12 = 2(s + 12), which gives 3s + 12 = 2s + 24 and s = 12. The son's present age is 12 years.

69. **Find the missing number in the following sequence: 2, 6, 15, 31, 56, 92?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 128  
   (b) 135  
   (c) 141  
   (d) 148

   answer: c — 141  
   explanation: The differences between consecutive terms are 4, 9, 16, 25, 36 — the perfect squares 2², 3², 4², 5², 6². The next difference is 7² = 49, so the missing term is 92 + 49 = 141.

70. **For which value of k does the equation x² - 6x + k = 0 have two equal roots?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 3  
   (b) 6  
   (c) 9  
   (d) 12

   answer: c — 9  
   explanation: A quadratic has two equal roots when its discriminant is zero: b² − 4ac = (−6)² − 4×1×k = 36 − 4k = 0, so k = 9 (and then the repeated root is x = 3).

71. **The first Bangladeshi to play 100 Tests is-** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) Tamim Iqbal  
   (b) Shakib Al Hasan  
   (c) Mushfiqur Rahim  
   (d) Mahmudullah Riyad

   answer: c — Mushfiqur Rahim  
   explanation: Mushfiqur Rahim is the first Bangladeshi cricketer to play 100 Test matches, reaching the mark in 2024.

72. **The previous name of Bangladesh Bank was—** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) Federal Bank of Pakistan  
   (b) Reserve Bank of Pakistan  
   (c) State Bank of Pakistan  
   (d) National Bank of Pakistan

   answer: c — State Bank of Pakistan  
   explanation: Before independence the central banking functions in this region were carried out by the State Bank of Pakistan; its Dhaka office became Bangladesh Bank in 1971.

73. **Tumbru Rohingya Camp of Bangladesh is located in —** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) Cox's Bazar  
   (b) Rangamati  
   (c) Khagrachori  
   (d) Bandarban

   answer: a — Cox's Bazar  
   explanation: The book keys Cox's Bazar for the Tumbru Rohingya camp. NOTE: Tumbru (the Konarpara “zero line” camp) actually lies in Ghumdhum union of Naikhongchhari upazila, which belongs to Bandarban district, right next to the Cox's Bazar camps — so this answer key is worth a second look.

74. **Which of the following is a Japanese multinational conglomerate investment company?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) Samsung  
   (b) Alibaba  
   (c) Oracle  
   (d) SoftBank

   answer: d — SoftBank  
   explanation: SoftBank Group is the Japanese multinational conglomerate best known as an investment holding company (its Vision Fund invests worldwide). Samsung is South Korean, Alibaba Chinese and Oracle American.

75. **Which country has no official capital city?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) Tuvalu  
   (b) The Marshall Island  
   (c) Monaco  
   (d) Nauru

   answer: d — Nauru  
   explanation: Nauru has no official capital city; government offices sit in the district of Yaren, which is treated as the de facto capital but has never been declared the official one.

76. **The 2026 AFC Women's Asian Cup is being held in —** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) Japan  
   (b) China  
   (c) Australia  
   (d) South Africa

   answer: c — Australia  
   explanation: The 2026 AFC Women's Asian Cup is being hosted by Australia.

77. **Which is the largest single source of revenue for the Government of Bangladesh?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 781]*  
   (a) Land revenue  
   (b) Value Added Tax  
   (c) Export Duty  
   (d) Income Tax

   answer: b — Value Added Tax  
   explanation: ## Combined Bank — Senior Officer (ANE/ANSE)- 25109 — Date: 16.10.2026 (Time: 1 Hour, Marks: 100)

78. **In an optical fiber communication link, if the input power to a 20 km, optical fiber is 10 mW and the fiber attenuation coefficient is 0.5 dB/km, what is the output optical power at the end of the link?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) 0.1mW  
   (b) 1.0 mW  
   (c) 2.5 mW  
   (d) 5.0 mW

   answer: b — 1.0 mW  
   explanation: Given, Input optical power, $P_{in}$ = 10 mW Fiber length, L = 20 km Attenuation coefficient, α = 0.5 dB/m Total attenuation = α × L = 0.5 × 20 = 10 dB = 0.5 × 20 = 10 dB The attenuation formula is $10\log_{10}(P_{in} / P_{out})$ = Total attenuation → $10\log_{10}(10 / P_{out}) = 10$ → $(10 / P_{out}) = 10^{10/10}$ → $P_{out} = 10 / 10 = 1$ mW

79. **Which type of backup can preserve a point-in-time view of a system or data?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) Differential Backup  
   (b) Snapshot  
   (c) Incremental Backup  
   (d) Full Backup

   answer: b — Snapshot  
   explanation: \*\*A snapshot copy or record the state of a system, virtual machine, storage volume or data.\*\* It captures and preserves the exact state and data of a system at a specific \*\*point in time.\*\* It allows the system or data to be viewed or restored to a particular state, depending on the snapshot technology. Snapshot is captures a point-in-time state where backup create a recoverable copy of data.

80. **What is the principle of least privilege?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) Every user receives administrator access  
   (b) All services must run as root  
   (c) Users and processes receive only the permissions necessary for their tasks  
   (d) Passwords should never expire

   answer: c — Users and processes receive only the permissions necessary for their tasks  
   explanation: The Principle of Least Privilege (PoLP) is a core information security concept which dictates that any user, program, or process should have only the bare minimum privileges necessary to complete its function. This minimizes the security risk and limits the potential damage from accidents, bugs, or malicious attacks.

81. **What is the decimal equivalent of the binary number 101101?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) 35  
   (b) 43  
   (c) 45  
   (d) 53

   answer: c — 45  
   explanation: Step 1: Write down the binary number: 101101 Step 2: Multiply each digit of the binary number by the corresponding power of two: $1\times2^5 + 0\times2^4 + 1\times2^3 + 1\times2^2 + 0\times2^1 + 1\times2^0$ Step 3: Solve the powers: 1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 32 + 0 + 8 + 4 + 0 + 1 Step 4: Add up the numbers written above: 32 + 0 + 8 + 4 + 0 + 1 = 45. So, 45 is the decimal equivalent of the binary number 101101.

82. **Which technique reduces external electromagnetic interference in a cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) Compression  
   (b) Shielding  
   (c) Routing  
   (d) Multiplexing

   answer: b — Shielding  
   explanation: Shielding is a technique that uses a conductive barrier (like a braided mesh or foil wrapper) around the internal wires of a cable. This barrier absorbs or reflects external electromagnetic interference (EMI) and radio frequency interference (RFI), protecting the electrical signals inside from being distorted.

83. **Which REST constraint requires each request to contain the information needed to process it?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) Layered system  
   (b) Statelessness  
   (c) Code on demand  
   (d) Uniform interface

   answer: b — Statelessness  
   explanation: \*\*Statelessness\*\* requires each client request to contain all the information necessary for the server to process it. The server does not rely on stored client session state from previous requests.

84. **Which status code indicates that a request has been accept processing?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) 200  
   (b) 201  
   (c) 202  
   (d) 409

   answer: c — 202  
   explanation: 202 (Accepted): Indicates that the server has successfully received and \*\*accepted the request for processing,\*\* but the actual processing is not yet complete. This is commonly used for long-running asynchronous or background tasks. 200 (OK): Indicates that the request completed successfully and the expected payload has been returned. 201 (Created): Indicates that the request succeeded and resulted in the creation of a new resource. 409 (Conflict): Indicates a client error showing that the request cannot be completed due to a conflict with the current state of the target resource.

85. **What does API stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) Application Process Interface  
   (b) Application Programming Interface  
   (c) Advanced Programming Integration  
   (d) Automated Program Integration

   answer: b — Application Programming Interface  
   explanation: An API (Application Programming Interface) allows different software applications to communicate and exchange data with each other using defined rules and protocols.

86. **Communication between processors using a common system bus and common memory takes place in ______** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) loosely coupled system  
   (b) tightly coupled system  
   (c) tightly and loosely coupled system  
   (d) none of the mentioned

   answer: b — tightly coupled system  
   explanation: In tightly coupled systems, the two processors may communicate using a common system bus or common memory.

87. **For which value of k does the x² - 5x + k =0 have two square roots?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 3  
   (b) 6  
   (c) 9  
   (d) 12

   answer: a, b  
   explanation: For two equal roots the discriminant must be zero: 25 − 4k = 0, which gives k = 6.25. NOTE: the question as printed says “two square roots” and none of the options equals 6.25, while the book marks both (a) and (b) — the question and its options are corrupted and need to be corrected from the original paper.

88. **The sum of the interior angles of a pentagon is:** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 360  
   (b) 540  
   (c) 720  
   (d) 900

   answer: b — 540  
   explanation: The interior angles of an n-sided polygon add up to (n − 2) × 180°. For a pentagon that is (5 − 2) × 180 = 540°.

89. **What is the sum of 1 + 3 + 5 ….. + 21?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 81  
   (b) 100  
   (c) 110  
   (d) 121

   answer: d — 121  
   explanation: The sum of the first n odd numbers is n². Here 1, 3, 5 … 21 are the first 11 odd numbers, so the sum is 11² = 121.

90. **In a class of 40 candidates, 25 passed English and 22 passed Mathematics. If 5 failed both subjects, how many passed both subjects?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 7  
   (b) 10  
   (c) 12  
   (d) 15

   answer: c — 12  
   explanation: If 5 failed both, then 40 − 5 = 35 passed at least one subject. By inclusion–exclusion the number who passed both is 25 + 22 − 35 = 12.

91. **Find the missing number: 5, 11, 23, 47, ….. ?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 91  
   (b) 93  
   (c) 95  
   (d) 97

   answer: c — 95  
   explanation: Each term is the previous one doubled plus one: 5×2+1 = 11, 11×2+1 = 23, 23×2+1 = 47, so the next is 47×2+1 = 95.

92. **If a + b = 10 and a² + b² = 58 what is the value of (a - b)² ?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 12  
   (b) 16  
   (c) 21  
   (d) 42

   answer: b — 16  
   explanation: (a − b)² = 2(a² + b²) − (a + b)² = 2 × 58 − 10² = 116 − 100 = 16.

93. **If the difference between the squares of two natural numbers is 15. What is the sum of the squares of the two numbers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 113  
   (b) 116  
   (c) 225  
   (d) 240

   answer: a — 113  
   explanation: a² − b² = (a + b)(a − b) = 15, and for natural numbers the useful split is 15 × 1, giving a + b = 15 and a − b = 1, so a = 8 and b = 7. Then a² + b² = 64 + 49 = 113.

94. **Usain Bolt is from which country?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Bahamas  
   (b) Jamaica  
   (c) Grenada  
   (d) Barbados

   answer: b — Jamaica  
   explanation: Usain Bolt, the world record holder in the 100 m and 200 m, is from Jamaica.

95. **Which famous concept was proposed by Satoshi Nakamoto?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Bitcoin  
   (b) Lite Coin  
   (c) Doge Coin  
   (d) Polkadot

   answer: a — Bitcoin  
   explanation: Satoshi Nakamoto is the name used by the author of the 2008 white paper that proposed Bitcoin, the first decentralised cryptocurrency built on a blockchain.

96. **In which year was the Tk 1000 bank note introduced in Bangladesh?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 2006  
   (b) 2007  
   (c) 2008  
   (d) 2009

   answer: c — 2008  
   explanation: Bangladesh introduced the Tk 1000 bank note in 2008; it is still the highest denomination note in circulation.

97. **Ety Khatun is a Bangladeshi sportsperson associated with which sports?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Archery  
   (b) Athletics  
   (c) Shooting  
   (d) Boxing

   answer: a — Archery  
   explanation: Ety Khatun is a Bangladeshi archer, known from the national archery team.

98. **Which district of Bangladesh is Char Jongli located in?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Patuakhali  
   (b) Bhola  
   (c) Barguna  
   (d) Noakhali

   answer: b — Bhola  
   explanation: Char Jongli is a river island (char) in Bhola district, in the Meghna estuary.

99. **Which numbered General Election was held in Bangladesh in 2026?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 11ᵗʰ  
   (b) 12ᵗʰ  
   (c) 13ᵗʰ  
   (d) 14ᵗʰ

   answer: c — 13ᵗʰ  
   explanation: The general election held in Bangladesh in 2026 was the 13th parliamentary general election.

100. **Which is the first private commercial bank established in Bangladesh?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) National Bank Limited  
   (b) The City Bank Limited  
   (c) Islami Bank Bangladesh Limited  
   (d) AB Bank Limited

   answer: d — AB Bank Limited  
   explanation: AB Bank Limited, founded in 1982 as Arab Bangladesh Bank, was the first private commercial bank in Bangladesh.

101. **What is the official fiscal year (financial year) of Bangladesh?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) January to December  
   (b) April to March  
   (c) July to June  
   (d) October to September

   answer: c — July to June  
   explanation: Bangladesh's fiscal year runs from 1 July to 30 June, so the national budget is presented in June each year.

102. **Which vitamin is naturally produced in the human body when exposed to sunlight?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) Vitamin A  
   (b) Vitamin B  
   (c) Vitamin C  
   (d) Vitamin D

   answer: d — Vitamin D  
   explanation: Vitamin D is made in the skin when it is exposed to the ultraviolet rays in sunlight, which is why it is called the sunshine vitamin. The others must come from food.

103. **Which institution acts as the "Clearing House" for all scheduled banks in Bangladesh?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) Sonali Bank  
   (b) Ministry of Finance  
   (c) Bangladesh Bank  
   (d) Agrani Bank

   answer: c — Bangladesh Bank  
   explanation: Bangladesh Bank, the central bank, runs the clearing house through which the cheques and payments of all scheduled banks are settled.

104. **What is the capital city of Australia?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) Sydney  
   (b) Melbourne  
   (c) Canberra  
   (d) Perth

   answer: c — Canberra  
   explanation: Canberra is the capital of Australia. Sydney and Melbourne are larger cities, which is why they are often mistaken for the capital.

105. **Which is the only coral island in Bangladesh?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) Maheshkhali  
   (b) Saint Martin's  
   (c) Kutubdia  
   (d) Nijhum Dwip

   answer: b — Saint Martin's  
   explanation: Saint Martin's Island, off Cox's Bazar, is Bangladesh's only coral island.

106. **যা দমন করা কষ্টকর, তাকে এক কথায় কী বলে?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 799], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 814]*  
   (a) দুর্দমনীয়  
   (b) দুর্লভ  
   (c) দুর্গম  
   (d) দুর্বিনীত

   answer: a — দুর্দমনীয়  
   explanation: যা দমন করা কষ্টকর — তাকে এক কথায় বলা হয় 'দুর্দমনীয়'। 'দুর্লভ' মানে যা সহজে পাওয়া যায় না, 'দুর্গম' মানে যেখানে যাওয়া কষ্টকর।

107. **What is 20% of 30% of 500?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 799]*  
   (a) 20  
   (b) 30  
   (c) 40  
   (d) 50

   answer: b — 30  
   explanation: First, calculate 30% of 500: 30% × 500 = (30 ÷ 100) × 500 = 150 Now, calculate 20% of 150: 20% × 150 = (20 ÷ 100) × 150 = 30 Therefore, 20% of 30% of 500 = 30 \*\*Shortcut Method:\*\* 20% × 30% × 500 = (20 ÷ 100) × (30 ÷ 100) × 500 = 30

108. **If x + y = 5 and x – y = 3, what is the value of xy?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 799]*  
   (a) 4  
   (b) 3  
   (c) 15  
   (d) 16

   answer: a — 4  
   explanation: 4xy = (x + y)² – (x – y)² = 5² – 3² = 25 – 9 = 16 xy = 4

109. **What is the sum of the interior angles of a hexagon?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 800]*  
   (a) 360°  
   (b) 540°  
   (c) 720°  
   (d) 900°

   answer: c — 720°  
   explanation: For a hexagon, the number of sides is n = 6. Sum of interior angles = (n-2) \\* 180° = (6-2) \\* 180° = 4 \\* 180° = 720°

110. **If $2^{(x+3)}$ = 32, what is the value of x?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 800]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: a — 2  
   explanation: Given, $2^{(x+3)}$ = 32 $2^{(x+3)}$ = 25 x + 3 = 5 x = 2

111. **Which of the following is the largest?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) 1/2  
   (b) 2/3  
   (c) 3/4  
   (d) 4/5

   answer: d — 4/5  
   explanation: Compare the fractions by their decimal values: 1/2 = 0.5, 2/3 ≈ 0.667, 3/4 = 0.75 and 4/5 = 0.8. So 4/5 is the largest.

112. **A bank manager wants to send a security circular via email to 50 branch managers without revealing the email addresses of the recipients to each other. Which email field should the manager use to input the email addresses?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) To  
   (b) CC (Carbon Copy)  
   (c) BCC  
   (d) Subject

   answer: c — BCC  
   explanation: a To – মূল recipient-দের email address দেওয়া হয়; অন্যরা address দেখতে পারে। (b) CC (Carbon Copy) – যাদের copy পাঠানো হচ্ছে তাদের address অন্য recipients-রা দেখতে পারে। (c) BCC (Blind Carbon Copy) – recipients-দের email address একে অপরের কাছ থেকে গোপন রাখে। (d) Subject – Email-এর বিষয়/শিরোনাম লেখার জন্য ব্যবহৃত হয়।

113. **Which loop is guaranteed to execute at least once?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) for  
   (b) while  
   (c) do...while  
   (d) None of the above

   answer: c — do...while  
   explanation: A do...while loop executes the loop body before checking the condition. Therefore, the body executes at least once. ```c do { // executes at least once } while (condition); ```

114. **An object is an instance of a:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Method  
   (b) Variable  
   (c) Class  
   (d) Package

   answer: c — Class  
   explanation: a Method → Class-এর ভিতরের function/behavior; object method-এর instance নয়। (b) Variable → Data/value store করে; object variable-এর instance নয়। (c) Class → Class হলো blueprint, আর object হলো সেই class-এর instance. (d) Package → Related classes, interfaces ইত্যাদি organize/group করে।

115. **Which design principle helps you make an important object standout on the screen by making it much darker or a completely different color than the background?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Balance  
   (b) Alignment  
   (c) Rhythm  
   (d) Contrast

   answer: d — Contrast  
   explanation: a Balance – Design-এর বিভিন্ন element-এর মধ্যে ভারসাম্য তৈরি করে। (b) Alignment – Text, image, button ইত্যাদিকে সুশৃঙ্খলভাবে সারিবদ্ধ করে। (c) Rhythm – Element-এর পুনরাবৃত্তির মাধ্যমে visual flow/ছন্দ তৈরি করে। (d) Contrast – colour, brightness, size ইত্যাদির পার্থক্য ব্যবহার করে গুরুত্বপূর্ণ object-কে আলাদা ও চোখে পড়ার মতো করে।

116. **Complete the conditional sentence: If I had known you were in the hospital, I ___ to visit you.** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) would go  
   (b) will go  
   (c) would have gone  
   (d) had gone

   answer: c — would have gone  
   explanation: This is a third conditional, about an unreal situation in the past: if + had + past participle in the if-clause, and would have + past participle in the main clause. So “If I had known …, I would have gone to visit you.”

117. **Choose the correct question tag: Let's go for a walk by the river, ___?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) will you  
   (b) shall we  
   (c) don't we  
   (d) do us

   answer: b — shall we  
   explanation: A sentence beginning with “Let's” takes the tag “shall we?”, because it is a suggestion that includes the speaker. (“Let us …” meaning “allow us” would take “will you?”)

118. **Bread and butter ___ my favorite breakfast.** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 813]*  
   (a) are  
   (b) is  
   (c) were  
   (d) have been

   answer: b — is  
   explanation: “Bread and butter” is one single idea (a single dish), so it takes a singular verb: “Bread and butter is my favourite breakfast.” Two joined nouns that name one thing always behave like this.

119. **Identify the correct sentence:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 813]*  
   (a) He is senior than me.  
   (b) He is senior to me.  
   (c) He is more senior than me.  
   (d) He is senior from me.

   answer: b — He is senior to me.  
   explanation: Latin comparatives such as senior, junior, superior, inferior and prior are followed by “to”, never by “than” — so “He is senior to me” is correct.

120. **One-word substitution: A person who writes or compiles a dictionary is called a ___.** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 813]*  
   (a) Calligrapher  
   (b) Lexicographer  
   (c) Cartographer  
   (d) Choreographer

   answer: b — Lexicographer  
   explanation: A person who writes or compiles a dictionary is a lexicographer. A calligrapher writes beautifully by hand, a cartographer draws maps and a choreographer arranges dance.

121. **Choose the correct question tag: He hardly ever speaks to anyone, ___?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 813]*  
   (a) does he  
   (b) doesn't he  
   (c) did he  
   (d) didn't he

   answer: a — does he  
   explanation: “Hardly ever” already carries a negative sense, so the sentence counts as negative and takes a positive tag in the same tense: “He hardly ever speaks to anyone, does he?”

122. **Right form of verbs: By the time you arrive, we ___ the work.** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 813]*  
   (a) will finish  
   (b) finished  
   (c) will have finished  
   (d) finish

   answer: c — will have finished  
   explanation: The work will be complete before the other action happens, so this needs the future perfect: “By the time you arrive, we will have finished the work.”

123. **Change the voice: "Open the window."** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 813]*  
   (a) Let the window be opened.  
   (b) Let the window open.  
   (c) The window should be opened.  
   (d) Let the window opened.

   answer: a — Let the window be opened.  
   explanation: ## Combined bank — Senior Officer(IT) — 25/07/2026 (Total Marks: 100)

124. **Choose the correctly spelled word:** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 814]*  
   (a) Bureaucracy  
   (b) Bureaucracy  
   (c) Bureaucracy  
   (d) Bureaucracy

   answer: b — Bureaucracy  
   explanation: The correct spelling is “bureaucracy”. NOTE: all four options were printed identically in the book, so the distractors were lost in the source and must be restored from the original paper.

125. **Change the voice: æShut the door.”** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 814]*  
   (a) Let the door be shut.  
   (b) The door should be shut.  
   (c) Let the door shut.  
   (d) Shut the door.

   answer: a — Let the door be shut.  
   explanation: An imperative sentence becomes passive with “Let … be …”, so “Shut the door” turns into “Let the door be shut.”

126. **"A piece of cake" means-** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) A difficult task  
   (b) A sweet dessert  
   (c) An easy task  
   (d) A small portion

   answer: c — An easy task  
   explanation: “A piece of cake” is an idiom for something very easy to do — it has nothing to do with actual cake.

127. **Which one is a correct sentence?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) One of my friend is going.  
   (b) One of my friends are going.  
   (c) One of my friend are going.  
   (d) One of my friends is going.

   answer: d — One of my friends is going.  
   explanation: “One of” is followed by a plural noun, but the verb agrees with the singular “one”: “One of my friends is going.”

128. **The adjective form of "Sun" is:** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) Sunny  
   (b) Solat  
   (c) Sol  
   (d) Sunday

   answer: a — Sunny  
   explanation: The adjective formed from the noun “sun” is “sunny”, as in a sunny day. Sunday is a noun and “sol” is the Latin word for sun.

129. **If x + y = 12 and xy = 32, what is the value of x² + y²?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) 80  
   (b) 100  
   (c) 144  
   (d) 64

   answer: a — 80  
   explanation: x² + y² = (x + y)²−2xy Substitute x+y = 12 and xy = 32: x² + y² = 122 – 2(32) = 144 – 64 = 80

130. **Which country is the largest trading partner of Bangladesh?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) India  
   (b) USA  
   (c) China  
   (d) Japan

   answer: c — China  
   explanation: The book keys China, which is the largest source of Bangladesh's imports and therefore its biggest trading partner by total trade volume. (The United States remains the largest single destination for Bangladesh's exports.)

131. **Which of the following countries is NOT a neighbor of Bangladesh?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) Afghanistan  
   (b) Nepal  
   (c) Myanmar  
   (d) Bhutan

   answer: a — Afghanistan  
   explanation: Bangladesh borders only India and Myanmar on land, and Nepal and Bhutan are very close neighbours in the region, but Afghanistan is far away and shares no border with it.

132. **Which river separates Bangladesh from Myanmar?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Naf  
   (b) Karnaphuli  
   (c) Teesta  
   (d) Halda

   answer: a — Naf  
   explanation: The Naf river forms the border between Bangladesh (Teknaf, Cox's Bazar) and Myanmar.

133. **Which organization regulates the stock market in Bangladesh?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Bangladesh Bank  
   (b) BSEC  
   (c) NBR  
   (d) DSE

   answer: b — BSEC  
   explanation: The Bangladesh Securities and Exchange Commission (BSEC) is the regulator of the capital market. DSE is a stock exchange, Bangladesh Bank regulates banks and the NBR collects taxes.

134. **What is the useful technique of Password security?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) Storing passwords in a text file  
   (b) Encryption  
   (c) Salted Hash  
   (d) Plain text storage

   answer: c — Salted Hash  
   explanation: Salted Hash adds a random extra piece of text (called a "salt") to a password before scrambling it into an unreadable code (hash). This prevents hackers from using pre-made lists, known as rainbow tables, to guess many passwords at once.

135. **What is the meaning of 'French leave'?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) Leave on holidays  
   (b) Spending time in French  
   (c) Leave without permission  
   (d) Emergency leave

   answer: c — Leave without permission  
   explanation: “French leave” means taking leave without permission — going away without telling anyone.

136. **Identify the correct passive form of the sentence "Open the door".** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) Let the door is opened  
   (b) Let the door be opened  
   (c) Let the door be open  
   (d) The door should be opened

   answer: b — Let the door be opened  
   explanation: An imperative becomes passive with “Let … be …”, so “Open the door” becomes “Let the door be opened.”

137. **What is the abstract noun form of 'Hero'?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) Heroism  
   (b) Heroine  
   (c) Heroic  
   (d) Hero-like

   answer: a — Heroism  
   explanation: The abstract noun from “hero” is “heroism”, the quality of being a hero. “Heroine” is the feminine noun and “heroic” is the adjective.

138. **Choose the correct one.** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) Let he, you and I go their  
   (b) Let you, me and him go there  
   (c) Let you, him and me go their  
   (d) Let I, you and he go there

   answer: b — Let you, me and him go there  
   explanation: The polite order of pronouns after “let” is second person, first person, third person, all in the objective case, and the place word is “there” (not “their”): “Let you, me and him go there.”

139. **He was accused ___ sealing.** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) of  
   (b) by  
   (c) for  
   (d) with

   answer: a — of  
   explanation: “Accuse” takes the preposition “of”: he was accused of stealing. (“Charge” is the verb that takes “with”.)

140. **Convert: $15_{10} = (?)_2$** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) 1010  
   (b) 1111  
   (c) 1101  
   (d) 1001

   answer: b — 1111  
   explanation: Divide 15 by 2 repeatedly and read the remainders upward: 15 = 8 + 4 + 2 + 1 = 1111 in binary. So 15₁₀ = 1111₂.

141. **Calculate: $1010_2 - 10_2 = (?)_2$** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) $1110_2$  
   (b) $1000_2$  
   (c) $0110_2$  
   (d) $1010_2$

   answer: b — $1000_2$  
   explanation: $1010_2 = 10_{10}$ $10_2 = 2_{10}$ $10_{10} - 2_{10} = 8_{10}$ $8_{10} = 1000_2$

142. **What is Dem.and Money?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) Money kept only for investment purposes  
   (b) Money that people want to hold for transactions and daily needs  
   (c) Money stored in a bank for a fixed period  
   (d) Money used only for international trade

   answer: b — Money that people want to hold for transactions and daily needs  
   explanation: The demand for money is the desired holding of financial assets in the form of money: that is, cash or bank deposits rather than investments.

143. **A relation R on set B is an equivalence relation if it is:** *[49th Special BCS (Computer Science) nipu bhai mcq 830]*  
   (a) Reflexive and symmetric  
   (b) Reflexive and transitive  
   (c) Symmetric and transitive  
   (d) Reflexive, symmetric and transitive

   answer: d — Reflexive, symmetric and transitive  
   explanation: A relation R on a set B is called an equivalence relation if it satisfies three properties: 1\. Reflexive: For every element a∈B, aRa. 2\. Symmetric: If aRb then bRa. 3\. Transitive: If aRb and bRc, then aRc.

144. **Which loop is an exit-controlled loop?** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) for loop  
   (b) while loop  
   (c) do while loop  
   (d) None of the above

   answer: c — do while loop  
   explanation: for loop → Entry-controlled (condition checked before execution). while loop → Entry-controlled (condition checked before execution). do-while loop → Exit-controlled, because the loop body executes at least once before the condition is checked. In a do-while loop, the condition is evaluated after executing the body of the loop. This ensures the loop runs at least once regardless of the condition, making it an exit-controlled loop. Exit-controlled loop = condition checked at the end → executes at least once

145. **Newton's backward interpolation formula is most effective when:** *[49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) Interpolation point is near the beginning  
   (b) Interpolation point is near the end  
   (c) Data points are not equally spaced  
   (d) Function is non-polynomial

   answer: b — Interpolation point is near the end  
   explanation: Newton's backward interpolation formula is highly effective for estimating function values near the end of a tabulated data set with equal intervals.

146. **Which optimization technique is not used for eliminating redundant codes?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Dead code elimination  
   (b) Partial redundancy elimination  
   (c) Common subexpression elimination  
   (d) Constant folding

   answer: d — Constant folding  
   explanation: The primary optimization techniques used for eliminating redundant codes are Common Sub-expression Elimination (CSE), Dead Code Elimination, and Peephole Optimization. These techniques identify and remove repeated calculations, unused code, or redundant memory operations to improve program efficiency.

147. **Which one below is an iterative method?** *[49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) Gauss elimination  
   (b) Gauss-Seidel  
   (c) Cramer’s rule  
   (d) Matrix inversion

   answer: b — Gauss-Seidel  
   explanation: Based on common numerical analysis techniques, the Gauss-Seidel method is a well-known iterative method used to solve systems of linear equations.

148. **Contrapositive of "If it rains, the home team wins."** *[49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) If the home team wins, then it rains  
   (b) If the home team does not win, it does not rain  
   (c) If it does not rain then the home team does not win  
   (d) The home team wins whenever it rains

   answer: b — If the home team does not win, it does not rain  
   explanation: The contrapositive holds the same truth value as the original statement. Original (P → Q): If it rains, the home team wins. Contrapositive (¬Q → ¬P): If the home team does not win, it does not rain.

149. **The number of binary strings of length 5 is:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) 10  
   (b) 25  
   (c) 32  
   (d) 64

   answer: c — 32  
   explanation: Each position in a binary string can be either 0 or 1 → 2 choices. For a string of length 5, total possibilities = 2^5 =32.

150. **What is the hexadecimal value of 1111011011₂?** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) 3BD  
   (b) 3DB  
   (c) 3CB  
   (d) 3DA

   answer: b — 3DB  
   explanation: 0011 1101 1011 3 13(D) 11(B)

151. **Adaptive maintenance is required when:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) errors are found in software  
   (b) user requirements are stable  
   (c) documentation is missing  
   (d) the environment such as OS, hardware changes

   answer: d — the environment such as OS, hardware changes  
   explanation: Adaptive maintenance is performed to keep software usable in a changed environment. Examples include updates due to: New operating systems Hardware upgrades New software dependencies

152. **Which of the following will delete all records from the table with the table structure?** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) ALTER  
   (b) DELETE  
   (c) DROP  
   (d) TRUNCATE

   answer: c — DROP  
   explanation: TRUNCATE removes all records from a table but keeps the table structure for future use. DELETE can remove records too, but it can have a WHERE clause and is slower because it logs individual row deletions. DROP deletes the entire table and its structure. ALTER is used to modify table structure, not delete records.

153. **What is the result of the logic operation: (1 AND 0) OR (1 AND 1)?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) 0  
   (b) 1  
   (c) Null  
   (d) -1

   answer: b — 1  
   explanation: (1 AND 0)=0; (1 AND1)=1 → 0 OR 1=1

154. **What is the decimal value of the binary number 111?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) 3  
   (b) 5  
   (c) 7  
   (d) 9

   answer: c — 7  
   explanation: $111_2 = 7_{10}$

## Hardware Components & Peripherals (11)








1. **Main Memory কোনটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 482]*  
   (a) RAM  
   (b) ROM  
   (c) HDD  
   (d) Floppy

   answer: a — RAM  
   explanation: RAM is the main memory - the CPU reads and writes program data there directly while a program runs. ROM holds firmware, and a hard disk and a floppy are secondary storage.

2. **Which type of memory is generally the fastest among the following?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Hard disk  
   (b) RAM  
   (c) L3 cache  
   (d) CPU registers

   answer: d — CPU registers  
   explanation: \*\*CPU registers\*\* are the fastest because they are built directly inside the CPU core, allowing the processor to access data almost instantaneously. The complete speed hierarchy from fastest to slowest is exactly as follows: Registers \> L1 Cache \> L2 Cache \> L3 Cache \> RAM (Main Memory) \> Secondary Storage.

3. **Which type of printer is most commonly used at bank cash counters to print multi-part deposit slips or carbon-copy receipts?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) Laser Printer  
   (b) Inkjet Printer  
   (c) Dot Matrix Printer  
   (d) Thermal Printer

   answer: c — Dot Matrix Printer  
   explanation: a Laser Printer – দ্রুত ও high-quality document print করে, কিন্তু carbon-copy/multi-part slip-এর জন্য উপযুক্ত নয়। (b) Inkjet Printer – Ink দিয়ে সাধারণত ছবি – document print করে; multi-part slip-এর জন্য নয়। (c) Dot Matrix Printer – Impact printing করে এবং একসঙ্গে multiple-copy/carbon-copy forms print করতে পারে। (d) Thermal Printer – তাপ ব্যবহার করে receipt print করে; সাধারণত carbon-copy তৈরি করতে পারে না।

4. **Which storage device generally provides the fastest data access?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) DVD  
   (b) HDD  
   (c) SSD  
   (d) USB Flash Drive

   answer: c — SSD  
   explanation: a DVD → Optical disc; data access তুলনামূলকভাবে অনেক ধীর। (b) HDD → Magnetic disk; SSD-এর চেয়ে ধীর, তবে সাধারণত বেশি storage দেয়। (c)SSD → Flash memory-based; খুব দ্রুত data access ও read/write speed। (d)USB Flash Drive → Portable flash storage; speed সাধারণত SSD-এর চেয়ে কম।

5. **Which printer technology produces high-quality prints using toner?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) Inkjet Printer  
   (b) Dot Matrix Printer  
   (c) Laser Printer  
   (d) Thermal Printer

   answer: c — Laser Printer  
   explanation: a Inkjet Printer → Liquid ink ব্যবহার করে print করে; color/photo printing-এ ভালো। b) Dot Matrix Printer → Print head ও pins দিয়ে ink ribbon-এ আঘাত করে print করে। (c) Laser Printer → Toner powder ব্যবহার করে দ্রুত ও high-quality print করে। (d) Thermal Printer → Heat ব্যবহার করে বিশেষ thermal paper-এ print করে।

6. **Which interface is primarily used to connect an internal HDD or SSD to the motherboard?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) USB  
   (b) HDMI  
   (c) SATA  
   (d) VGA

   answer: c — SATA  
   explanation: a USB → External devices (pendrive, external HDD, keyboard ইত্যাদি) connect করতে ব্যবহৃত হয়। (b) HDMI → Audio + Video signal monitor/TV-তে পাঠাতে ব্যবহৃত হয়। (c) SATA → Internal HDD/SSD-কে motherboard-এর সাথে connect করতে ব্যবহৃত হয়। (d) VGA → পুরোনো ধরনের analog video signal monitor-এ পাঠায়।

7. **Which of the following devices is NOT a computer peripheral?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

   answer: c — CPU  
   explanation: (a) Keyboard – কম্পিউটারে input দেওয়ার জন্য ব্যবহৃত peripheral device. (b) Mouse – কম্পিউটারে input দেওয়ার জন্য ব্যবহৃত peripheral device. (c) CPU – কম্পিউটারের মূল processing unit; এটি peripheral device নয়। (d) Printer – কম্পিউটার থেকে output নেওয়ার জন্য ব্যবহৃত peripheral device.

8. **Which are not performance characteristics of hard disk?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   (a) data transfer time  
   (b) response time  
   (c) power consumption  
   (d) shelf life

   answer: d — shelf life  
   explanation: Performance characteristics of a hard disk are factors that describe how fast or efficiently the disk performs operations. ▪ Data transfer time → Time required to transfer data between disk and computer. ▪ Response time → Time taken by the disk to respond to a request. ▪ Power consumption → Indicates energy efficiency and operational characteristics. ▪ Shelf life → Refers to how long a disk can remain stored without use. It is not a performance characteristic.

9. **Which storage has fastest access speed?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) HDD  
   (b) SSD  
   (c) Cache  
   (d) DVD

   answer: c — Cache  
   explanation: Cache is fastest memory. \*\*HDD:\*\* Magnetic disk storage, slower due to moving parts. \*\*SSD:\*\* Flash storage, faster than HDD. \*\*Cache : Fastest memory\*\*, located close to CPU. \*\*DVD:\*\* Optical storage, much slower than HDD/SSD.

10. **Which component is often referred to as the "brain" of the computer?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Hard Drive  
   (b) Central Processing Unit (CPU)  
   (c) RAM  
   (d) Power Supply Unit

   answer: b — Central Processing Unit (CPU)  
   explanation: CPU is the brain of computer.

11. **What is "Cloud Storage"?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Storing data on your local hard drive  
   (b) Storing data on the internet servers managed by a provider  
   (c) Storing data on a CD-ROM  
   (d) Printing data on paper

   answer: b — Storing data on the internet servers managed by a provider  
   explanation: Cloud storage = Internet-based storage. Cloud storage is a service that allows you to store personal or business data and_files on remote servers that are managed by a third party.

## ICT & Emerging Technology (6)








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

4. **Which of the following is an Administrative Control?** *[Officer (IT) 2026 nipu bhai mcq 526], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) Security Guards  
   (b) User Training Program  
   (c) Smart Cards  
   (d) Encryption

   answer: b — User Training Program  
   explanation: A user training program is an administrative control: it works through policy and people rather than hardware or code. Security guards are a physical control, and smart cards and encryption are technical controls.

5. **What is the full form of QR Code?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Quick Response Code  
   (b) Quick Read Code  
   (c) Quality Response Code  
   (d) Quick Record Code

   answer: a — Quick Response Code  
   explanation: ## Combined bank — Officer (IT) — 27/07/2026 (Total Marks: 100)

6. **__________refers to information about data.** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) Hyper data  
   (b) Tera data  
   (c) Meta data  
   (d) Big data

   answer: c — Meta data  
   explanation: Hyper data: Not standard; no common meaning. Tera data: Refers to very large data size. Meta data : Data that describes other data. Big data: Extremely large datasets for analysis. ▪ Metadata is data about data. ▪ It provides information such as: ▪ Format, size, creation date, author, and structure of data.

## Number Systems & Data Representation (5)







1. **The number of full and half-adders required to add 16-bit numbers is** *[nipu bhai mcq 748]*  
   (a) 8 half-adders, 8 full-adders  
   (b) 1 half-adder, 15 full-adders  
   (c) 16 half-adders, 0 full-adders  
   (d) 4 half-adders, 12 full-adders

   answer: b — 1 half-adder, 15 full-adders  
   explanation: The one half-adder can add the least significant bit of the two numbers. Full adders are required to add the remaining 15 bits as they all involve adding carries.

2. **A digital communication system transmits 4 bits per signal element at a rate of 1200 baud.** *[nipu bhai mcq 757]*  
   What is the bit rate? [nipu bhai mcq 757]

   (a) 300 bps  
   (b) 1200 bps  
   (c) 2400 bps  
   (d) 4800 bps

   answer: d — 4800 bps  
   explanation: Bit Rate = Baud Rate×Bits =1200×4 = 4800 bps

3. **What is the decimal equivalent of the 8-bit two's complement number 11111101?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) -5  
   (b) -3  
   (c) 3  
   (d) -2

   answer: b — -3  
   explanation: Invert all bits: 11111101 → 00000010 Add 1: 00000010 + 1 = 00000011 Convert to decimal: 00000011 = 3 Since the original number is negative: -3

4. **The dirty bit (d) is set, before which operation is carried out** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) write  
   (b) read  
   (c) initialization  
   (d) none of the mentioned

   answer: a — write  
   explanation: The dirty bit (d) is set before a write operation to the page is carried out.

5. **An analog speech signal has a maximum frequency component of 3.4 kHz. If the signal is sampled at 8 kHz and quantized using 8 bits per ample, what is the resulting PCM bit rate?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) 27.2 kbps  
   (b) 56.0 kbps  
   (c) 64.0 kbps  
   (d) 128.0 kbps

   answer: c — 64.0 kbps  
   explanation: Given- Maximum frequency = 3.4 kHz Sampling rate = 8 kHz = 8000 samples/s Quantization = 8 bits/sample So, PCM Bit Rate = Sampling Rate × Bits per Sample = 8000 × 8 = 64000 bits/s = 64 kbps

## Acronyms & Abbreviations (1)



1. **CBS full form** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Central Banking System  
   (b) Core Banking Solution  
   (c) Computer Banking Service  
   (d) Central Bank Software

   answer: b — Core Banking Solution  
   explanation: In banking CBS stands for Core Banking Solution — the central software that keeps all branches on one database, so a customer can be served from any branch.

## Operating & Booting Basics (1)

1. **What does "GUI" stand for in computing?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Global User Interface  
   (b) Graphical User Interface  
   (c) General Utility Interface  
   (d) Graphical Unit Interconnection

   answer: b — Graphical User Interface  
   explanation: GUI = Graphical User Interface.
