<!-- TOC START -->
**Table of Contents** — 9 subtopics · 48 questions

MCQ **previous-year questions** for **Digital Logic Design**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Logic Gates & Universal Gates (15)](#logic-gates--universal-gates-15)
- [Counters & Shift Registers (9)](#counters--shift-registers-9)
- [Combinational Circuits (MUX, Decoder) (8)](#combinational-circuits-mux-decoder-8)
- [Sequential Circuits (Flip-Flops) (4)](#sequential-circuits-flip-flops-4)
- [Number Systems & Binary Arithmetic (3)](#number-systems--binary-arithmetic-3)
- [Boolean Algebra & Simplification (3)](#boolean-algebra--simplification-3)
- [Adders & Arithmetic Circuits (3)](#adders--arithmetic-circuits-3)
- [Logic Families & Digital ICs (2)](#logic-families--digital-ics-2)
- [Digital Logic & Number Systems (1)](#digital-logic--number-systems-1)

<!-- TOC END -->

---

## Logic Gates & Universal Gates (15)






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

## Counters & Shift Registers (9)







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

## Combinational Circuits (MUX, Decoder) (8)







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

## Sequential Circuits (Flip-Flops) (4)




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

## Number Systems & Binary Arithmetic (3)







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

## Boolean Algebra & Simplification (3)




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

## Digital Logic & Number Systems (1)






1. **A combinational circuit is one in which the output depends on the** *[nipu bhai mcq 749]*  
   (a) input combination at the time  
   (b) input combination and the previous output  
   (c) input combination at that time and the previous input combination  
   (d) present output and the previous output

   answer: a — input combination at the time  
   explanation: In a combinational circuit the output at any moment is decided entirely by the input combination present at that moment — there is no memory of earlier inputs or outputs. Circuits that remember are sequential.
