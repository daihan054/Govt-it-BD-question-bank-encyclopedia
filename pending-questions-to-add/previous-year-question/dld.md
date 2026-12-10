<!-- TOC START -->
**Table of Contents** — 10 subtopics · 99 questions

MCQ **previous-year questions** for **Digital Logic Design**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Logic Gates & Universal Gates (29)](#logic-gates--universal-gates-29)
- [Number Systems & Binary Arithmetic (24)](#number-systems--binary-arithmetic-24)
- [Counters & Shift Registers (11)](#counters--shift-registers-11)
- [Combinational Circuits (MUX, Decoder) (11)](#combinational-circuits-mux-decoder-11)
- [Sequential Circuits (Flip-Flops) (7)](#sequential-circuits-flip-flops-7)
- [Boolean Algebra & Simplification (7)](#boolean-algebra--simplification-7)
- [Adders & Arithmetic Circuits (3)](#adders--arithmetic-circuits-3)
- [Binary Codes (BCD, Gray, Excess-3) (3)](#binary-codes-bcd-gray-excess-3-3)
- [Logic Families & Digital ICs (2)](#logic-families--digital-ics-2)
- [Digital Logic & Number Systems (2)](#digital-logic--number-systems-2)

<!-- TOC END -->

---

## Logic Gates & Universal Gates (29)

1. **In which of the following gates, the output is 1, if and only if at least one input is 1?** *[nipu bhai mcq 748]*  
   (a) NOR  
   (b) AND  
   (c) OR  
   (d) NAND

   answer: c — OR  
   explanation: The OR gate outputs 1 when at least one input is 1, and 0 only when every input is 0. AND needs all inputs to be 1, while NOR and NAND are the inverted forms.

2. **What is the minimum number of two-input NAND gates used to perform the function of two input OR gate ?** *[nipu bhai mcq 748]*  
   (a) One  
   (b) Two  
   (c) Three  
   (d) four

   answer: c — Three  
   explanation: Y = A + B. This is the equation of OR gate. We require 3 NAND gates to create OR gate. We can also write After 1st NAND operation Y = (A AND B)' Y = A' + B' (Demorgan's Law) After 2nd NAND operation Y = ( A' + B')' Y = A . B (Demorgan's Law) After 3rd NAND operation Y = ( A . B )' Y = A'+ B ' (Demorgan's Law) So we need 3 NAND gates.

3. **Which of the following expressions is not equivalent to X' ?** *[nipu bhai mcq 749]*  
   (a) X NAND X  
   (b) X NOR X  
   (c) X NAND 1  
   (d) X NOR 1

   answer: d — X NOR 1  
   explanation: Answer is C as if X= 0 then X NAND 1 = 1 = X ' if X=1 then X NAND 1= 0= X' In Option (d) if X= 0 then X NOR 0 = 1 = X' if X=1 then X NOR 1= 0 <> X'

4. **Which of the following gates are added to the inputs of the OR gate to convert it to the NAND gate ?** *[nipu bhai mcq 749]*  
   (a) NOT  
   (b) AND  
   (c) OR  
   (d) XOR

   answer: a — NOT  
   explanation: Putting a NOT gate (an inverter) on each input of an OR gate gives ¬A + ¬B, which by De Morgan's law equals ¬(A·B) — the NAND function. So inverting the inputs of OR turns it into NAND.

5. **Which table shows the logical state of a digital circuit output for every possible combination of logical states in the inputs ?** *[nipu bhai mcq 749]*  
   (a) Function table  
   (b) Truth table  
   (c) Routing table  
   (d) ASCII table

   answer: b — Truth table  
   explanation: A truth table lists every possible combination of input logic levels together with the resulting output, so it fully describes the behaviour of a digital circuit.

6. **The output of NOR gate is** *[nipu bhai mcq 749]*  
   (a) High if all of its inputs are high  
   (b) Low if all of its inputs are low  
   (c) High if all of its inputs are low  
   (d) High if only of its inputs is low

   answer: c — High if all of its inputs are low  
   explanation: A NOR gate is an OR followed by an inverter, so its output is high only when every input is low. If any input is high, the output is low.

7. **Which of the following pairs of logic gates are widely classified as "Universal Gates" because they can replace any other logic gate?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) AND and OR  
   (b) NAND and NOR  
   (c) XOR and XNOR  
   (d) NOT and NAND

   answer: b — NAND and NOR  
   explanation: A universal gate is a logic gate that can implement any Boolean function without needing to use any other gate type. By combining multiple NAND or NOR gates in specific arrangements, you can perfectly replicate the behaviors of all three basic logic gates: AND, OR, and NOT. ▪ NAND represents an inverted AND gate (NOT + AND). ▪ NOR represents an inverted OR gate (NOT + OR).

8. **Which of the following is a Tautology?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) P→¬P  
   (b) P → P  
   (c) P V ¬P  
   (d) ¬P

   answer: c — P V ¬P  
   explanation: A tautology is a logical statement that is always true for all possible truth values. \*\*Truth Table:\*\* | P | ¬P | P V ¬P | |---|---|---| | T | F | T | | F | T | T |

9. **Garbage collection is required in SSD, because:** *[49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) SSD cells must be erased before being written  
   (b) SSDs cannot store large files  
   (c) SSDs do not support random access  
   (d) it reduces read latency

   answer: a — SSD cells must be erased before being written  
   explanation: As an SSD fills up, it becomes slower.Garbage collection is required in SSDs because NAND flash memory cannot overwrite existing data directly; it must erase a full block to write new data.

10. **A\\* search algorithm is:** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) only complete but not optimal  
   (b) only optimal but not complete  
   (c) complete and optimal if the heuristic is admissible  
   (d) neither optimal nor complete

   answer: c — complete and optimal if the heuristic is admissible  
   explanation: The A\\\* search algorithm uses a heuristic function to find the shortest path. If the heuristic is admissible (never overestimates the actual cost), then A\\\* will: Always find a solution → Complete Find the best/shortest solution → Optimal

11. **A half-adder circuit has:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) 1 input, 2 outputs  
   (b) 2 inputs, 2 outputs  
   (c) 2 inputs, 1 output  
   (d) 3 inputs, 2 outputs

   answer: b — 2 inputs, 2 outputs  
   explanation: A Half Adder is a basic combinational circuit used to add two binary digits. 2 inputs: A and B 2 outputs: Sum (S) and Carry (C) The operations are: Sum (S) = A ⊕ B (XOR operation) Carry (C) = A . B (AND operation)

12. **The minimum number of NAND gates required to implement an OR gate is:** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: Steps with NAND gates: First NAND gate → invert A → A NAND A = ¬A Second NAND gate → invert B → B NAND B = ¬B Third NAND gate → NAND the outputs of the first two → ¬A NAND ¬B = A + B

13. **In modulo-2 operation, _____ give the same result.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) Addition & division  
   (b) Addition & multiplicationos  
   (c) Multiplication & division  
   (d) Subtraction & addition

   answer: d — Subtraction & addition  
   explanation: In modulo-2 arithmetic, subtraction and addition give the same result because both are XOR.

14. **____ gate is known as "Anticoincidence".** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) NOR  
   (b) XNOR  
   (c) XOR  
   (d) OR

   answer: c — XOR  
   explanation: The XOR gate is called an anticoincidence gate because its output is 1 only when its inputs differ — that is, when they do not coincide. XNOR, which is 1 when the inputs match, is the coincidence gate.

15. **What is a "Logic Gate" that outputs 1 only if the inputs are different (e.g., 1 and 0)?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) AND  
   (b) OR  
   (c) XOR  
   (d) NAND

   answer: c — XOR  
   explanation: XOR outputs 1 if inputs differ. | A | B | X = A'B + AB' | |---|---|---| | 0 | 0 | 0 | | 0 | 1 | 1 | | 1 | 0 | 1 | | 1 | 1 | 0 |

16. **Which one is a universal logic gate?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*  
   (a) NAND  
   (b) AND  
   (c) OR  
   (d) NOT

   answer: a — NAND  
   explanation: **NAND** (and NOR) are universal gates, because every other gate — AND, OR, NOT, XOR, XNOR — can be built using only NAND gates (or only NOR gates).

   AND, OR and NOT are basic gates; none of them alone can build all the others.

17. **What is the lowest number of NAND gates required to make an inverter?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: a — 1  
   explanation: An inverter (NOT gate) needs just **one** NAND gate: connect both inputs of the NAND gate to the same signal A.

   - Output = (A · A)' = A'.
   - If A = 1, both inputs are 1, so the output is 0.
   - If A = 0, both inputs are 0, so the output is 1.

18. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946]*  
   (a) An exclusive logical sum (XOR) of N with 0Fh  
   (b) A logical product (AND) of N with 0Fh  
   (c) A negative logical product (NAND) of N with 0Fh  
   (d) A logical sum (OR) of N with 0Fh

   answer: b — A logical product (AND) of N with 0Fh  
   explanation: 0Fh = 0000 1111, so its lower 4 bits are all 1.

   - **AND** with 1 keeps a bit unchanged (x · 1 = x), so N AND 0Fh keeps the lower 4 bits (and clears the upper 4).
   - XOR with 1 inverts each bit (x ⊕ 1 = x').
   - NAND with 1 also inverts each bit ((x · 1)' = x').
   - OR with 1 sets each bit to 1 (x + 1 = 1).

   So only the **logical product (AND)** leaves the lower 4 bits unchanged.

19. **A technician testing a logic circuit sees that the output of a particular INVERTER is stuck LOW while its input is pulsing. Which one of the following is the possible reason for this faulty operation?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972]*  
   (a) The output of the INVERTER is internally grounded  
   (b) The output of the INVERTER is externally grounded  
   (c) The input being driven by the output of the INVERTER is internally grounded  
   (d) All of the above

   answer: d — All of the above  
   explanation: The book marks (c), but all three faults can hold the inverter's output line at LOW:

   - the inverter's own output is shorted to ground **internally** (inside the IC);
   - the output line is shorted to ground **externally** (e.g. a solder bridge on the board);
   - the input of the gate that the inverter drives is shorted to ground internally, which pulls the shared line LOW.

   This is the standard troubleshooting answer in Floyd's *Digital Fundamentals*, so the answer is **all of the above**.

20. **A jet aircraft employs a system for monitoring the rpm, pressure and temperature values of its engines using sensors that operate as described below. A logic circuit controls a cockpit warning light, and a HIGH at the output W activates the warning light. What engine condition will give a warning to the pilot?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978]*
   - RPM sensor (R) output = 0 only when speed < 4800 rpm
   - Pressure sensor (P) output = 0 only when pressure < 220 psi
   - Temperature sensor (T) output = 0 only when temperature < 200°F

   (a) Temperature (T) > 200°F and pressure (P) > 220 psi  
   (b) Temperature (T) > 200°F and speed (R) < 4800 rpm  
   (c) Option (a) and (b)  
   (d) None of the above

   answer: c — Option (a) and (b)  
   explanation: Translate each condition into logic levels:

   - T = 1 means temperature > 200°F; P = 1 means pressure > 220 psi; R = 0 means speed < 4800 rpm.

   The circuit in the book's figure drives W HIGH both for T = 1 with P = 1 and for T = 1 with R = 0, i.e. W = T·(P + R'). So the warning comes on for the condition in (a) and also for the condition in (b), which makes option (c) correct.

21. **Suppose you have an 8-bit binary number N. Which of the following operations does not change its lower 4 bits?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 997]*  
   (a) Exclusive logical sum (XOR) of N with 0Fh  
   (b) Logical sum (OR) of N with 0Fh  
   (c) Negative logical product (NAND) of N with 0Fh  
   (d) Logical product (AND) of N with 0Fh

   answer: d — Logical product (AND) of N with 0Fh  
   explanation: 0Fh = 0000 1111, so its lower 4 bits are all 1.

   - AND with 1 keeps a bit unchanged → lower 4 bits **unchanged** (upper 4 become 0).
   - XOR with 1 inverts the bits.
   - OR with 1 sets the bits to 1.
   - NAND with 1 inverts the bits.

22. **A technician testing a logic circuit sees that the output of a particular INVERTER is stuck LOW while its input is pulsing. Which one of the following is the possible reason for this faulty operation?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   (a) The output of the INVERTER is internally grounded  
   (b) The output of the INVERTER is externally grounded  
   (c) The input being driven by the output of the INVERTER is internally grounded  
   (d) All of the above

   answer: d — All of the above  
   explanation: The book marks (c), but all three faults can hold the output LOW, so the answer is (d).

   - If the inverter's output pin is **shorted to ground inside the chip**, it can never go HIGH.
   - If the output line is **shorted to ground outside the chip** (a solder bridge or a bad wire), the same thing happens.
   - If the **input of the next gate** (the load the inverter drives) is shorted to ground inside its chip, it pulls the shared line LOW.

   Any one of these keeps the output stuck LOW even though the input is pulsing.

23. **A jet aircraft employs a system for monitoring the rpm, pressure and temperature values of its engines using sensors that operate as follows. A logic circuit controls a cockpit warning light for certain combinations of engine conditions, and a HIGH at the output W activates the warning light. What engine condition will give a warning to the pilot?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*
   - RPM sensor (R) output = 0 only when speed < 4800 rpm
   - Pressure sensor (P) output = 0 only when pressure < 220 psi
   - Temperature sensor (T) output = 0 only when temperature < 200°F

   (a) Temperature (T) > 200°F and pressure (P) > 220 psi  
   (b) Temperature (T) > 200°F and speed (R) < 4800 rpm  
   (c) Option (a) and (b)  
   (d) None of the above

   answer: c — Option (a) and (b)  
   explanation: The circuit in the figure (Tocci's textbook example) gives $W = T \cdot (P + \overline{R})$.

   - T = 1 means temperature > 200°F.
   - P = 1 means pressure > 220 psi.
   - $\overline{R}$ = 1 means R = 0, i.e. speed < 4800 rpm.

   So W = 1 when the temperature is above 200°F **and** either the pressure is above 220 psi **or** the speed is below 4800 rpm. Both (a) and (b) give a warning.

24. **The Ex-OR of the string 01010101 with 11111111 is** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   (a) 10101010  
   (b) 00110100  
   (c) 01010101  
   (d) 10101001

   answer: a — 10101010  
   explanation: XOR gives 0 when the two bits are the same and 1 when they are different. XOR with 1 simply flips a bit, so XOR with 11111111 inverts every bit.

   | | Bits |
   |---|---|
   | A | 01010101 |
   | B | 11111111 |
   | A XOR B | **10101010** |

25. **Which one is a universal logic gate?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   (a) NAND  
   (b) AND  
   (c) OR  
   (d) NOT

   answer: a — NAND  
   explanation: A universal gate can build any other gate (AND, OR, NOT) using only copies of itself. There are two universal gates: **NAND** and **NOR**. Among the options only NAND is universal.

26. **If A is "10110110", B is "11100000" and C is "10100000", which of the following options is suitable?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) C = A or B  
   (b) C = ~A  
   (c) C = ~B  
   (d) C = A and B

   answer: d — C = A and B  
   explanation: AND gives 1 only when both input bits are 1.

   ```
   A       = 10110110
   B       = 11100000
   A AND B = 10100000  = C
   ```

   A OR B would be `11110110`, ~A would be `01001001` and ~B would be `00011111`, so only A AND B equals C.

27. **When two variables are logically compared, the logic gate that tests the equivalence is** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) XNOR  
   (b) XOR  
   (c) AND  
   (d) NOR

   answer: a — XNOR  
   explanation: XNOR outputs 1 when both inputs are the **same** (0,0 or 1,1), so it works as an equality (equivalence) detector. XOR does the opposite: it outputs 1 when the inputs are different.

28. **Which one is a universal logic gate?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) NAND  
   (b) AND  
   (c) OR  
   (d) NOT

   answer: a — NAND  
   explanation: A universal gate can build any Boolean function without using any other gate type. **NAND** and **NOR** are the universal gates. They are cheap and easy to fabricate, so they are the basic gates in IC digital logic families. AND, OR and NOT alone cannot make every function.

29. **Which is the universal gate?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   (a) NOR  
   (b) AND  
   (c) NOT  
   (d) OR

   answer: a — NOR  
   explanation: **Universal gates** are gates that can be used alone to build every other gate (AND, OR, NOT, etc.). The NAND and NOR gates are universal gates. AND, OR and NOT are basic gates, but none of them alone can build all the others, so **NOR** is the answer here.

## Number Systems & Binary Arithmetic (24)

1. **10000000 এর বাইনারী নম্বরটির 2's complement ফরম্যাটের মান কত (৮বিট) ?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) 0  
   (b) 128  
   (c) -128  
   (d) 256

   answer: c — -128  
   explanation: In 8-bit two's complement the leading 1 marks a negative number, and 10000000 is the most negative value the format can hold, which is -128.

2. **An Encoder converts:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 806]*  
   (a) Binary to Decimal  
   (b) Multiple input lines into a coded output  
   (c) Analog to Digital  
   (d) Serial to Parallel

   answer: b — Multiple input lines into a coded output  
   explanation: a Binary to Decimal – Binary সংখ্যাকে Decimal-এ রূপান্তর করে; Encoder-এর কাজ নয়। (b) Multiple input lines into a coded output – একাধিক Input-এর মধ্যে সক্রিয় Input-কে Binary/Coded Output-এ রূপান্তর করে। (c) Analog to Digital – Analog signal-কে Digital signal-এ রূপান্তর করে; এটি ADC-এর কাজ। (d) Serial to Parallel – Serial data-কে Parallel data-তে রূপান্তর করে; এটি Serial-to-Parallel converter-এর কাজ।

3. **Convert: $(1E.53)_{16} = (?)_8$** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) $(35.246)_8$  
   (b) $(46.246)_8$  
   (c) $(26.246)_8$  
   (d) $(36.246)_8$

   answer: d — $(36.246)_8$  
   explanation: To convert $(1E.53)_{16}$ to octal: Step 1: Convert hexadecimal to binary 1=0001,E=1110,5=0101,3=0011 So, $(1E.53)_{16}$ = $(0001\ 1110.0101\ 0011)_2$ Step 2: Group binary digits in sets of 3 From the decimal point: 0001 1110.0101 0011 Pad with zeros and group: 011 110.010 100 110 Step 3: Convert each group to octal 011=3,110=6,010=2,100=4,110=6 Therefore, $(1E.53)_{16}$ = $(36.246)_8$

4. **When the hexadecimal value ABCD in a 32-bit register is logically shifted right by two bits, which of the following is the resulting value in hexadecimal?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 871]*  
   (a) 2AF3  
   (b) 6AF3  
   (c) AF34  
   (d) EAF3

   answer: a — 2AF3  
   explanation: First convert ABCD (hex) to binary: A = 1010, B = 1011, C = 1100, D = 1101, so ABCD = 1010 1011 1100 1101.

   **Logical shift right by 2 bits**

   A logical right shift moves every bit to the right and fills the empty left positions with 0s. (The upper 16 bits of the 32-bit register are already 0, so only 0s come in.)

   ```
   Original : 1010 1011 1100 1101
   Shift >>1: 0101 0101 1110 0110
   Shift >>2: 0010 1010 1111 0011
   ```

   **Convert back to hex** (groups of 4 bits):

   ```
   0010 1010 1111 0011
     2    A    F    3
   ```

   So the result is **2AF3**. Options like EAF3 would come from an *arithmetic* shift (copying the sign bit), which is not what a logical shift does.

5. **For two 8-bit signed integers A and B in 2's complement format, which of the following will cause an overflow when A and B are added?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 874]*  
   (a) 0111 1111 and 1111 1110  
   (b) 0111 1111 and 0111 1110  
   (c) 1000 0000 and 0111 0000  
   (d) 1111 1111 and 1111 1111

   answer: b — 0111 1111 and 0111 1110  
   explanation: For 8-bit 2's complement the range is −128 to +127. If the MSB is 1 the number is negative; if it is 0 the number is positive.

   Adding a positive and a negative number can never overflow, so (a) and (c) are out.

   - (a) 127 + (−2) = 125 → no overflow
   - (b) 127 + 126 = 253 → outside the range; the 8-bit result is 1111 1101 = −3 (positive + positive = negative) → **overflow**
   - (c) −128 + 112 = −16 → no overflow
   - (d) −1 + (−1) = −2 → no overflow

   Rule: positive + positive = negative, or negative + negative = positive, means overflow.

6. **Which of the following is the octal equivalent of the hexadecimal number 7B5?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 876]*  
   (a) 735  
   (b) 3665  
   (c) 7551  
   (d) 7561

   answer: b — 3665  
   explanation: Each hexadecimal digit = 4 binary bits:

   | 7 | B | 5 |
   |---|---|---|
   | 0111 | 1011 | 0101 |

   For octal, regroup the bits into groups of 3 from the right:

   ```
   011 110 110 101
    3   6   6   5
   ```

   So $7B5_{16} = 3665_8$.

7. **For a non-negative integer x, which of the following operations gives the remainder after division of x by 8?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) Bitwise AND with 7  
   (b) Bitwise AND with 248  
   (c) Bitwise OR with 8  
   (d) Bitwise OR with 15

   answer: a — Bitwise AND with 7  
   explanation: Since $8 = 2^3$, the remainder of x ÷ 8 is just the last 3 bits of x. AND-ing with 7 (0000 0111) keeps exactly those 3 bits and clears the rest.

   Example, x = 13:

   ```
   13 = 1101
    7 = 0111
   ---------
        0101  (5)
   ```

   13 % 8 = 5, the same as 13 & 7. In general, for n a power of 2, x mod n = x AND (n − 1). AND with 248 (1111 1000) would keep the *upper* bits instead.

8. **What is the decimal representation of the hexadecimal number 123.4?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) 83.25  
   (b) 83.5  
   (c) 291.25  
   (d) 291.5

   answer: c — 291.25  
   explanation: The book marks (d), but the correct answer is (c).

   $$(123)_{16} = (1 \times 16^2) + (2 \times 16^1) + (3 \times 16^0) = 256 + 32 + 3 = 291$$

   $$(0.4)_{16} = 4 \times 16^{-1} = 4/16 = 0.25$$

   So $(123.4)_{16} = (291.25)_{10}$.

   291.5 would need $(0.8)_{16}$; 83.25 and 83.5 come from wrongly reading 123 as octal ($1 \times 64 + 2 \times 8 + 3 = 83$).

9. **For an 8-bit binary integer, which operation extracts the most significant 4 bits while making the others zero?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) Bitwise AND with 11110000  
   (b) Bitwise NAND with 11110000  
   (c) Bitwise OR with 00001111  
   (d) Bitwise XOR with 00001111

   answer: a — Bitwise AND with 11110000  
   explanation: AND with a mask keeps a bit where the mask has 1 and clears it where the mask has 0. The mask 11110000 keeps the upper 4 bits and makes the lower 4 bits 0.

   **Example:**

   ```
     11011010
   & 11110000
   ----------
     11010000
   ```

   OR with 00001111 would set the low bits to 1, and XOR with 00001111 would invert them, not clear them.

10. **What is the 2's complement of the number $(65)_{16}$?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) 10011011  
   (b) 10011010  
   (c) 00011011  
   (d) 10011100

   answer: a — 10011011  
   explanation: Assume an 8-bit representation.

   - **Step 1 — hex to binary:** $(65)_{16}$ = 0110 0101
   - **Step 2 — 1's complement:** flip every bit: 0110 0101 → 1001 1010
   - **Step 3 — add 1:** 1001 1010 + 0000 0001 = 1001 1011

   So the 8-bit 2's complement of $(65)_{16}$ is $(10011011)_2$. Option (b) is only the 1's complement.

11. **What is the result of the binary sum 10101 + 1011?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 10000  
   (b) 101010  
   (c) 100000  
   (d) 111100

   answer: c — 100000  
   explanation: Write both numbers with 5 bits: 10101 + 01011. Add from the right:

   - Column 1: 1 + 1 = 10 → write 0, carry 1
   - Column 2: 0 + 1 + 1 = 10 → write 0, carry 1
   - Column 3: 1 + 0 + 1 = 10 → write 0, carry 1
   - Column 4: 0 + 1 + 1 = 10 → write 0, carry 1
   - Column 5: 1 + 0 + 1 = 10 → write 0, carry 1
   - The final carry 1 becomes the leftmost bit.

   Result: **100000**. Check in decimal: 21 + 11 = 32 = $2^5$ = 100000₂.

12. **If a processor has an 8-bit register, what is the value of $(11111111)_2$ represented in 2's complement form?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) 255  
   (b) -1  
   (c) 256  
   (d) 0

   answer: b — -1  
   explanation: In 8-bit 2's complement, a leading 1 means the number is negative.

   To find its size, take the 2's complement: invert 11111111 → 00000000, then add 1 → 00000001 = 1. So the value is **−1**.

   255 would be the value if the bits were read as an *unsigned* number.

13. **Which of the following numbers is the next sequence number of $77_{(8)}$ in the octal number system?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) 88  
   (b) 80  
   (c) 100  
   (d) 99

   answer: c — 100  
   explanation: Octal uses only the digits 0 to 7. Adding 1 to 77₈: 7 + 1 = 8 = 10₈, so write 0 and carry 1; then 7 + 1 = 10₈ again, write 0 and carry 1. The result is **100₈**.

   Check in decimal: 77₈ = 63, and 100₈ = 64. Options 88, 80 and 99 contain the digits 8 or 9, which do not exist in octal.

14. **Which of the following is not a divisor of $(1001011010111010000000)_2$?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958]*  
   (a) $(2)_{10}$  
   (b) $(64)_{10}$  
   (c) $(128)_{10}$  
   (d) $(256)_{10}$

   answer: d — $(256)_{10}$  
   explanation: A binary number is divisible by $2^k$ exactly when its last k bits are 0 (just like a decimal number ending in k zeros is divisible by $10^k$).

   1001011010111**0000000** ends with **7 zeros**, so it is divisible by $2^7 = 128$ and therefore also by 64 and 2.

   It does **not** have 8 trailing zeros, so it is not divisible by $2^8 = 256$. (In decimal the number is 2,469,504 = 128 × 19,293, and 19,293 is odd.)

15. **Which one is the binary representation of $(1234567)_{10}$?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   (a) 100101101011010000000  
   (b) 110101101111010001010  
   (c) 100101101011010000111  
   (d) 111111111011010000110

   answer: c — 100101101011010000111  
   explanation: $(1234567)_{10} = (12D687)_{16}$. Write each hex digit as 4 bits: 1 = 0001, 2 = 0010, D = 1101, 6 = 0110, 8 = 1000, 7 = 0111, giving **100101101011010000111**. Quick check: 1234567 is odd, so the last bit must be 1, which rules out (a), (b) and (d).

16. **Among the following, which is not a divisor of $(100101101110000000)_2$?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*  
   (a) $(2)_{16}$  
   (b) $(64)_{10}$  
   (c) $(128)_{10}$  
   (d) $(256)_{10}$

   answer: d — $(256)_{10}$  
   explanation: $(100101101110000000)_2 = (154496)_{10}$. A binary number is divisible by $2^k$ exactly when its last k bits are 0. This number ends in seven 0s, so it is divisible by 2, 64 ($2^6$) and 128 ($2^7$), but not by 256 ($2^8$).

   Check: 154496 ÷ 128 = 1207, while 154496 ÷ 256 = 603.5.

17. **For some base r, which digits are allowed in its representation?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   (a) Digits from 1 to r  
   (b) Digits from 0 to r-1  
   (c) Digits from 1 to r-1  
   (d) Digits from 0 to r

   answer: b — Digits from 0 to r-1  
   explanation: A base-r number system uses r different digits, starting from 0: **0 to r - 1**. For example, binary (base 2) uses 0 to 1, decimal (base 10) uses 0 to 9, and octal (base 8) uses 0 to 7. The digit r itself is never used, because r is written as "10" in base r.

18. **How many 1's will there be in the binary representation of the following expression (assume a 16-bit number)? 12 + 64 + 128 + 256 + 1024** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   (a) 10  
   (b) 8  
   (c) 6  
   (d) 9

   answer: c — 6  
   explanation: Each term is a separate bit pattern with no overlap, so there are no carries:

   - 12 = 8 + 4 → 2 ones (bits 3 and 2)
   - 64 → 1 one (bit 6)
   - 128 → 1 one (bit 7)
   - 256 → 1 one (bit 8)
   - 1024 → 1 one (bit 10)

   The sum is 1484 = `0000 0101 1100 1100`, which has 2 + 1 + 1 + 1 + 1 = **6** ones.

19. **2019 in binary is** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) 0000011111100010  
   (b) 0000001111110011  
   (c) 0000001111110010  
   (d) 0000011111100011

   answer: d — 0000011111100011  
   explanation: 2019 = 1024 + 512 + 256 + 128 + 64 + 32 + 2 + 1, so 2019 = `11111100011`₂. Padded to 16 bits that is `0000011111100011`. Option (a) is 2018 (last bit 0), and options (b) and (c) are shifted one place right (about 1009-1011).

20. **11100010 has a decimal value of** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) 252  
   (b) 225  
   (c) 226  
   (d) 220

   answer: c — 226  
   explanation: `11100010`₂ = 128 + 64 + 32 + 2 = **226**.

21. **On which number system does computer work?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   (a) Binary  
   (b) Decimal  
   (c) Octal  
   (d) Hexadecimal

   answer: a — Binary  
   explanation: A computer's circuits have only two states, ON and OFF, which are written as 1 and 0. So computers work in the **binary** number system. Octal and hexadecimal are only short ways for humans to write binary.

22. **What is the Hexadecimal form of $(2016)_{10}$?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   (a) 5A0  
   (b) 7A0  
   (c) 5E0  
   (d) 7E0

   answer: d — 7E0  
   explanation: Divide by 16 repeatedly and read the remainders from bottom to top:

   - 2016 ÷ 16 = 126, remainder 0
   - 126 ÷ 16 = 7, remainder 14 (E)
   - 7 ÷ 16 = 0, remainder 7

   So $(2016)_{10} = (7E0)_{16}$. Check: $7 \times 256 + 14 \times 16 + 0 = 1792 + 224 = 2016$.

23. **When we subtract 3 from 2, the answer is------** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   (a) 0001  
   (b) 1101  
   (c) 0101  
   (d) 1001

   answer: d — 1001  
   explanation: The book marks (a), but 0001 is +1 (that is 3 − 2). Subtracting 3 **from** 2 means 2 − 3 = **−1**. In 4-bit sign-magnitude form the first bit is the sign (1 = negative) and the rest is the magnitude, so −1 = **1001**. (1101 would be −5 in sign-magnitude, and 0101 is +5.)

24. **$(111111110)_2 = ?$** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) 256  
   (b) 511  
   (c) 510  
   (d) 512

   answer: c — 510  
   explanation: Convert using place values:

   $= 1(2^8) + 1(2^7) + 1(2^6) + 1(2^5) + 1(2^4) + 1(2^3) + 1(2^2) + 1(2^1) + 0(2^0)$

   $= 256 + 128 + 64 + 32 + 16 + 8 + 4 + 2 = 510$

   So $(111111110)_2 = (510)_{10}$. (Nine 1s would be 511; the last bit is 0, so subtract 1.)

## Counters & Shift Registers (11)

1. **Sequence Control Register আর কি নামে পরিচিত?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 482]*  
   (a) Program Counter  
   (b) Instruction Counter  
   (c) Sequence Register  
   (d) Controlling Register

   answer: a — Program Counter  
   explanation: The Sequence Control Register is another name for the Program Counter: it holds the address of the next instruction to be fetched.

2. **The register used as a working area in CPU is** *[nipu bhai mcq 751]*  
   (a) Program counter  
   (b) Instruction register  
   (c) Instruction decoder  
   (d) Accumulator

   answer: d — Accumulator  
   explanation: The accumulator is the CPU's working register: one operand usually comes from it, and the result of the ALU operation is put back into it. The program counter and instruction register hold addresses and instructions instead.

3. **The size of program counter (P C) is** *[nipu bhai mcq 751]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 32 bits

   answer: d — 32 bits  
   explanation: The program counter has to hold a full memory address, so its width matches the machine's address bus — the book keys 32 bits here, for a 32-bit address space. NOTE: in the 8085, the processor used elsewhere in this chapter, the program counter is 16 bits wide, so check which machine a question means.

4. **Which register contains the address of the next instruction?** *[nipu bhai mcq 764]*  
   (a) IR  
   (b) MAR  
   (c) PC  
   (d) Accumulator

   answer: c — PC  
   explanation: PC = Program Counter এটি পরবর্তী instruction-এর address ধারণ করে। ▪ PC → Next instruction address ▪ IR → Current instruction ▪ MAR → Memory address

5. **Which Wireless LAN (WLAN) security standard introduced Counter Mode CBC-MAC Protocol (CCMP) with AES encryption?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) WEP  
   (b) WPA  
   (c) WPA2  
   (d) WPS

   answer: c — WPA2  
   explanation: WEP: Uses RC4 encryption. WPA: Primarily uses TKIP with RC4. WPA2: Uses AES-CCMP. WPA3: Uses newer security mechanisms, including SAE for personal networks.

6. **During which specific CPU operational phase does the Program Counter (PC) copy its contents over to the Memory Address Register (MAR)?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Execution Cycle  
   (b) Fetch Cycle  
   (c) Decode Cycle  
   (d) Reset Sequence

   answer: b — Fetch Cycle  
   explanation: a Execution Cycle → Decoded instruction অনুযায়ী actual operation সম্পন্ন হয়। (b) Fetch Cycle → PC-এর address MAR-এ copy হয়, তারপর সেই address থেকে instruction memory থেকে fetch করা হয়। (c) Decode Cycle → CPU fetched instruction-এর meaning/operation decode করে। (d) Reset Sequence → CPU reset হলে initial state-এ ফিরে যায় এবং execution শুরু করার জন্য প্রস্তুত হয়।

7. **Which register in a CPU points to the next instruction to be executed?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Accumulator  
   (b) Flags  
   (c) SP  
   (d) PC

   answer: d — PC  
   explanation: PC - Pointer Counter register in a CPU points to the next instruction to execution.

8. **The number of states in a 4-bit BCD ripple counter is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) 4  
   (b) 10  
   (c) 16  
   (d) 5

   answer: b — 10  
   explanation: A BCD counter counts 0000 to 1001 and then resets, so it has 10 states even though four flip-flops could hold 16.

9. **Process control block includes:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Process ID  
   (b) Process state  
   (c) program counter  
   (d) all of the above

   answer: d — all of the above  
   explanation: Process control block includes: \*\*Process ID (PID):\*\* A unique number to identify the specific process. \*\*Process State:\*\* The current phase, such as new, ready, running, waiting, or terminated. \*\*Program Counter:\*\* The address of the next instruction the process needs to run. \*\*CPU Registers:\*\* Saved data like accumulators and stack pointers used during execution. \*\*Scheduling Info:\*\* Process priority levels and pointers to scheduling queues. \*\*Memory Management:\*\* Details like page tables or memory limits. \*\*I/O Status:\*\* A list of open files and assigned input/output devices. \*\*Accounting Data:\*\* CPU time used and time limits.

10. **A binary counter is being pulsed by a 256 kHz clock signal. The output frequency from the last flip-flop is 2 kHz. Which one of the following is the counting range?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) 0 to 255  
   (b) 0 to 128  
   (c) 0 to 127  
   (d) None of the above

   answer: c — 0 to 127  
   explanation: The last flip-flop of a mod-N counter gives f_out = f_in / N.

   2 kHz = 256 kHz / N → N = 128.

   A mod-128 counter has 128 states, so it counts **0 to 127** (7 flip-flops, since 2⁷ = 128).

11. **A register circuit is not used in** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) digital clocks  
   (b) computers  
   (c) RAM  
   (d) none of these

   answer: d — none of these  
   explanation: Registers (groups of flip-flops that store bits) are used in all of these: digital clocks use counters/registers to hold the time, computers use them in the CPU, and RAM cells/buffers are built from storage elements. So the answer is **none of these**.

## Combinational Circuits (MUX, Decoder) (11)

1. **A device that allows one of several analog or digital input signals which are to be selected and transmits input that is selected into a single medium is called** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) signal changer  
   (b) multiplexer  
   (c) demultiplexer  
   (d) digital transmitter

   answer: b — multiplexer  
   explanation: A multiplexer picks one of several input signals and passes it to a single output line, under the control of its select inputs. A demultiplexer does the reverse.

2. **A demultiplexer is used to** *[nipu bhai mcq 749]*  
   (a) Route the data from single input to one of many outputs  
   (b) Perform serial to parallel conversion  
   (c) Both (a) & (b)  
   (d) Select data from several inputs and route it to single output

   answer: c — Both (a) & (b)  
   explanation: In the demultiplexer, inputs are inserted serially and then it gives multiple outputs which are in parallel form.

3. **The digital multiplexer is basically a combination logic circuit to perform the operation** *[nipu bhai mcq 749]*  
   (a) AND-AND  
   (b) OR-OR  
   (c) AND-OR  
   (d) OR-AND

   answer: c — AND-OR  
   explanation: The equation for digital multiplexer includes AND and OR operations . For example AB+CD. So here firstly we have to solve AND operation then OR operation. Option is 'C'.

4. **The function of a multiplexer is** *[nipu bhai mcq 749]*  
   (a) to decode information  
   (b) to select 1 out of N input data sources and to transmit it to single channel  
   (c) to transit data on N lines  
   (d) to perform serial to parallel conversion

   answer: b — to select 1 out of N input data sources and to transmit it to single channel  
   explanation: A multiplexer selects one of N input data lines, chosen by its select lines, and passes it to the single output — it is a data selector. The reverse operation, one input to N outputs, is a demultiplexer.

5. **A combinational logic circuit which generates a particular binary word or number is** *[nipu bhai mcq 750]*  
   (a) Decoder  
   (b) Multiplexer  
   (c) Encoder  
   (d) Demultiplexer

   answer: a — Decoder  
   explanation: A decoder takes a coded input and activates the one output line that corresponds to it, so it generates a particular binary word or number. An encoder works the other way, turning an active line into a code.

6. **If four 4 input multiplexers drive a 4 input multiplexer, we get a:** *[nipu bhai mcq 750]*  
   (a) 16 input MUX  
   (b) 8 input MUX  
   (c) 4 input MUX  
   (d) 2 input MUX

   answer: a — 16 input MUX  
   explanation: Each of the four 4-input multiplexers selects one of 4 inputs, giving 4 × 4 = 16 data inputs in all, and the final 4-input multiplexer picks which of those four outputs is passed on. Together they behave as one 16-input multiplexer.

7. **Which of the following is used as storage locations both in the ALU and the control section of a computer ?** *[nipu bhai mcq 751]*  
   (a) Accumulator  
   (b) Register  
   (c) Adder  
   (d) Decoder

   answer: b — Register  
   explanation: Registers are the small, very fast storage locations used inside both the ALU and the control unit to hold operands, results, addresses and status information while an instruction is being carried out.

8. **Which sequential circuit stores one bit of information?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) Encoder  
   (b) Multiplexer  
   (c) Flip-Flop  
   (d) Decoder

   answer: c — Flip-Flop  
   explanation: a Encoder – একাধিক input-কে binary code-এ রূপান্তর করে। (b) Multiplexer (MUX) – একাধিক input থেকে একটি input নির্বাচন করে output দেয়। (c) Flip-Flop – একটি bit (0 বা 1) information store করতে পারে। (d) Decoder – Binary input-কে একাধিক output-এর নির্দিষ্ট লাইনে decode করে।

9. **How many select lines will there be if a MUX has 8 inputs?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  
   explanation: A multiplexer with n inputs needs $\log_2 n$ select lines, because the select lines must form a binary number that can name every input. For 8 inputs: $\log_2 8 = 3$ (since $2^3 = 8$).

10. **A decoder has four input lines. How many output lines will there be?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 32

   answer: c — 16  
   explanation: An n-to-$2^n$ decoder turns n input lines into $2^n$ output lines, one for each possible input combination. With 4 inputs: $2^4 = 16$ output lines.

11. **A device that selects one of several analog or digital input signals and transmits the selected input onto a single medium is called** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   (a) signal changer  
   (b) multiplexer  
   (c) demultiplexer  
   (d) digital transmitter

   answer: b — multiplexer  
   explanation: A **multiplexer** (MUX), also called a data selector, uses its select lines to choose one of many input lines and forwards it to a single output line. A demultiplexer does the opposite: one input to one of many outputs.

## Sequential Circuits (Flip-Flops) (7)

1. **In a JK flip-flop, if J = 0, K = 1 and the current state is Q = 1, what will be the next output after one clock pulse?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) Q will remain 1; Q' will remain 0  
   (b) Q will toggle to 0; Q' will toggle to 1  
   (c) Q will be reset to 0; Q' will be set to 1  
   (d) The output will be undefined

   answer: c — Q will be reset to 0; Q' will be set to 1  
   explanation: The given problem states that J = 0, K = 1, and the current state is Q = 1. Referring to the JK flip-flop’s functional table: For J = 0 and K = 1, the flip-flop performs a Reset operation. Reset operation sets the output Q to 0 and the complementary output Q’ to 1. Thus, the next output after one clock pulse will be: Q = 0; Q’ = 1 Therefore, the correct option is: Q will be reset to 0; Q’ will be set to 1.

2. **In J-K Flip Flop, when J = 1 K = 1 which mode is used?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Set Mode  
   (b) Reset Mode  
   (c) Toggle Mode  
   (d) No Change Mode

   answer: c — Toggle Mode  
   explanation: In a J-K Flip Flop: | J | K | Operation | |---|---|---| | 0 | 0 | No Change | | 0 | 1 | Reset | | 1 | 0 | Set | | 1 | 1 | Toggle |

3. **The main difference between a latch (L) and a flip flop (FF) is:** *[49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) FF is level-triggered, L is edge-triggered  
   (b) FF is edge-triggered, L is level-triggered  
   (c) FF cannot store data but L can  
   (d) L can store more data than a FF

   answer: b — FF is edge-triggered, L is level-triggered  
   explanation: A Latch is a level-triggered device, meaning its output changes as long as the control signal (like "Enable") remains high or low. A Flip-Flop is an edge-triggered device, which means it only changes its state at the exact moment a clock signal transitions (from 0 to 1 or 1 to 0).

4. **Which of the following is a combinational circuit?** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Counter  
   (b) Flip flop  
   (c) Multiplexor  
   (d) Register

   answer: c — Multiplexor  
   explanation: A combinational circuit produces output only based on the current input. It does not store previous states or memory. Multiplexer is a combinational circuit because it selects one input from many inputs and sends it to the output based on the select lines. \*\*Other options:\*\* Counter → Sequential circuit Flip-Flop → Sequential circuit (memory element) Register → Sequential circuit (stores data)

5. **In which flip-flop will the present input be the next output?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 893]*  
   (a) S-R  
   (b) J-K  
   (c) D  
   (d) T

   answer: c — D  
   explanation: In a D flip-flop the next output is simply the present input: $Q_{next} = D$.

   | D (input) | Q (next output) |
   |---|---|
   | 0 | 0 |
   | 1 | 1 |

   - **S-R flip-flop:** the next output depends on the Set and Reset inputs.
   - **J-K flip-flop:** the next output holds, sets, resets or toggles depending on J and K.
   - **D flip-flop:** the next output Q is exactly the present input D.
   - **T flip-flop:** the output toggles when T is 1 and holds when T is 0.

6. **How much data can a flip-flop store?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974]*  
   (a) 4-bit data  
   (b) 1-bit data  
   (c) 3-bit data  
   (d) 2-bit data

   answer: b — 1-bit data  
   explanation: A flip-flop is a bistable circuit: it has exactly two stable states (0 and 1), so it stores **1 bit** of data. To store n bits we need n flip-flops, e.g. a 4-bit register uses 4 flip-flops.

7. **How much data can a flip-flop store?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) 4-bit data  
   (b) 1-bit data  
   (c) 3-bit data  
   (d) 3-bit data

   answer: b — 1-bit data  
   explanation: A **flip-flop** is a bistable circuit: it has exactly two stable states, 0 and 1. So one flip-flop stores **1 bit** of data. To store n bits you need n flip-flops (a register).

## Boolean Algebra & Simplification (7)

1. **In digital logic, what is the simplified output expression Y for a circuit defined by Y = AB + AB’ + A’B?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) A + B  
   (b) AB  
   (c) A’ + B  
   (d) A xor B

   answer: a — A + B  
   explanation: Group the terms: AB + AB' = A(B + B') = A. That leaves Y = A + A'B, and A + A'B = A + B (absorption). So the circuit simplifies to a plain OR gate.

2. **A + AB = A; What type of theorem is this?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   (a) Associative Theorem  
   (b) Absorption Theorem  
   (c) Distributive Theorem  
   (d) Complement Theorem

   answer: b — Absorption Theorem  
   explanation: | Law/Theorem | Law of Addition (OR) | Law of Multiplication (AND) | |---|---|---| | Identity | A + 0 = A | A · 1 = A | | Annulment | A + 1 = 1 | A · 0 = 0 | | Idempotant | A + A = A | A · A = A | | Complement | $A + \overline{A} = 1$ | $A \cdot \overline{A} = 0$ | | Commutative | A + B = B + A | A · B = B · A | | Associative | A+(B+C) = (A+B)+C | A(B·C) = (A·B)·C | | Absorption | A + (A·B) = A | A(A + B) = A | | Distributive | A+(B·C) = (A+B)·(A+C) | A(B+C) = (A·B) + (A·C) | | DeMorgan's | $\overline{A + B} = \overline{A} \cdot \overline{B}$ | $\overline{A \cdot B} = \overline{A} + \overline{B}$ | | Double Negative | $\overline{\overline{A}} = A$ | |

3. **Which of the following is the simplified version of boolean function** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   F = Y (X + XY)? (49th Special BCS-2025 Computer Science (971)) [nipu bhai mcq 838]

   (a) X  
   (b) YX  
   (c) X.Y  
   (d) X.Y

   answer: b — YX  
   explanation: Absorption Law: AND OR X(X + Y) = X X + XY = X F = Y(X + XY) = Y[X (1 + Y)] = Y[X(1)] Apply the Identity Law ((1 + Y = 1)) = YX

4. **What is the simplified form of ((A' + C) · (B + D'))'?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  

   explanation: **Answer: AC' + B'D**

   Apply De Morgan's law, (X·Y)' = X' + Y':

   ((A' + C)·(B + D'))' = (A' + C)' + (B + D')'

   Apply De Morgan's law again, (X + Y)' = X'·Y':

   - (A' + C)' = (A')'·C' = AC'
   - (B + D')' = B'·(D')' = B'D

   Therefore the result is **AC' + B'D**.

5. **What is the simplified form of A'B'C'(A' + B' + C')?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974]*  
   (a) A' + B' + C'  
   (b) A'B'C'  
   (c) (ABC)'  
   (d) ((ABC)')'

   answer: b — A'B'C'  
   explanation: The book marks (c), but that is not equal to the given expression.

   Multiply out the bracket:

   A'B'C'(A' + B' + C') = A'B'C'A' + A'B'C'B' + A'B'C'C'

   Since X·X = X, every term becomes A'B'C', and A'B'C' + A'B'C' + A'B'C' = A'B'C'.

   Option (c), (ABC)', equals A' + B' + C' by De Morgan's law, which is a different function (for example, it is 1 when A = 0, B = 1, C = 1, but A'B'C' is 0 there). Option (d) is just ABC.

6. **Which is the simplified form of A'B'C'(A' + B' + C')?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) A' + B' + C'  
   (b) A'B'C'  
   (c) (ABC)'  
   (d) ((ABC)')'

   answer: b — A'B'C'  
   explanation: The book marks (c), but the answer is (b). Multiply out:

   A'B'C'(A' + B' + C') = A'B'C'A' + A'B'C'B' + A'B'C'C'

   Since X·X = X, each term is just A'B'C':

   = A'B'C' + A'B'C' + A'B'C' = **A'B'C'**

   (This is also the absorption law X(X + Y) = X with X = A'B'C'.) Option (c), (ABC)', equals A' + B' + C' by De Morgan's law, which is a different function.

7. **According to Boolean algebra, the value of (A + AB)·(B + AB) is:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   (a) A  
   (b) B  
   (c) AB  
   (d) 1

   answer: c — AB  
   explanation:

   - A + AB = A(1 + B) = A, because 1 + B = 1.
   - B + AB = B(1 + A) = B, because 1 + A = 1.
   - So (A + AB)·(B + AB) = A·B = **AB**.

## Adders & Arithmetic Circuits (3)

1. **Adders** *[nipu bhai mcq 750]*  
   (a) adds 2 bits  
   (b) is called so because a full adder involves two half-adders  
   (c) needs two input and generates two output  
   (d) All

   answer: d — All  
   explanation: All the statements fit adders: a half adder adds two bits, a full adder adds three bits (including the carry in) and produces two outputs, sum and carry. Hence “all” is the keyed answer.

2. **A Full Adder has:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805]*  
   (a) One input and one output  
   (b) Two inputs only  
   (c) Three inputs and two outputs  
   (d) Four inputs

   answer: c — Three inputs and two outputs  
   explanation: A Full Adder takes three binary inputs: ▪ A (first bit) ▪ B (second bit) ▪ C-IN (carry input) and it produces two outputs: ▪ Sum (S) ▪ Carry Out (C-OUT)

3. **If x, y, z are inputs to a Full Adder, the logic expression of carry out is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) x'y + x'z + yz  
   (b) x + y + z  
   (c) xy + xz + yz  
   (d) xy' + xz' + yz

   answer: c — xy + xz + yz  
   explanation: In a full adder the carry out is 1 when at least two of the three inputs are 1, which is written as the majority function xy + xz + yz. The sum output is x ⊕ y ⊕ z.

## Binary Codes (BCD, Gray, Excess-3) (3)

1. **Number of bits in 'BCD' code used in computing are** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   (a) seven bits  
   (b) twelve bits  
   (c) eighteen bits  
   (d) six bits

   answer: d — six bits  
   explanation: Here "BCD code" means the classic 6-bit **BCD character code** (BCDIC) used in early computers: 6 bits can represent $2^6 = 64$ characters (digits, letters and symbols). (Plain 8421 BCD for a single decimal digit uses 4 bits, which is not among the options.)

2. **The computer code for the interchange of information between terminals is--** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   (a) ASCII  
   (b) BCD  
   (c) EBCDIC  
   (d) All of them

   answer: a — ASCII  
   explanation: **ASCII** means American Standard Code for **Information Interchange**. It was designed as a standard code so that terminals and computers from different makers can exchange text. BCD only codes decimal digits, and EBCDIC is IBM's own code used mainly on IBM mainframes.

3. **Which format is usually used to store data in a computer?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   (a) BCD  
   (b) Decimal  
   (c) Hexadecimal  
   (d) Octal

   answer: a — BCD  
   explanation: Computers store everything in binary form. Among the options, only **BCD (Binary Coded Decimal)** is a binary format — it stores each decimal digit as a 4-bit binary code. Decimal, hexadecimal and octal are just ways for people to write numbers.

## Logic Families & Digital ICs (2)

1. **Which of the following statements is wrong ?** *[nipu bhai mcq 748]*  
   (a) Propagation delay is the time required for a gate to change its state  
   (b) Noise immunity is the amount of noise which can be applied to the input of a gate without causing the gate to change state  
   (c) Fan-in of a gate is always equal to fan-out of the same gate  
   (d) Operating speed is the maximum frequency at which digital data can be applied to a gate

   answer: c — Fan-in of a gate is always equal to fan-out of the same gate  
   explanation: Fan-in and fan-out are different things — fan-in is the number of inputs a gate accepts, fan-out is the number of gate inputs its output can drive — so saying they are always equal is wrong. The other three statements are correct definitions.

2. **Extremely low power dissipation and low cost per gate can be achieved in:** *[nipu bhai mcq 750]*  
   (a) MOS ICs  
   (b) C MOS ICs  
   (c) TTL ICs  
   (d) ECL ICs

   answer: b — C MOS ICs  
   explanation: CMOS ICs draw almost no current when they are not switching, so their power dissipation is extremely low, and they pack densely, which keeps the cost per gate low. TTL and especially ECL consume far more power.

## Digital Logic & Number Systems (2)

1. **A combinational circuit is one in which the output depends on the** *[nipu bhai mcq 749]*  
   (a) input combination at the time  
   (b) input combination and the previous output  
   (c) input combination at that time and the previous input combination  
   (d) present output and the previous output

   answer: a — input combination at the time  
   explanation: In a combinational circuit the output at any moment is decided entirely by the input combination present at that moment — there is no memory of earlier inputs or outputs. Circuits that remember are sequential.

2. **Binary circuit elements have:** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   (a) One stable state  
   (b) Two stable states  
   (c) Three stable states  
   (d) None of these

   answer: b — Two stable states  
   explanation: Binary circuit elements (such as a flip-flop) are **bistable**: they have **two stable states**, which represent 1 and 0 (True/False, On/Off).
