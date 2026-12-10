<!-- TOC START -->
**Table of Contents** — 7 subtopics · 40 questions

MCQ **practice questions** for **Digital Logic Design**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Logic Gates & Universal Gates (18)](#logic-gates--universal-gates-18)
- [Counters & Shift Registers (9)](#counters--shift-registers-9)
- [Combinational Circuits (MUX, Decoder) (6)](#combinational-circuits-mux-decoder-6)
- [Logic Families & Digital ICs (3)](#logic-families--digital-ics-3)
- [Boolean Algebra & Simplification (2)](#boolean-algebra--simplification-2)
- [Adders & Arithmetic Circuits (1)](#adders--arithmetic-circuits-1)
- [Digital Logic & Number Systems (1)](#digital-logic--number-systems-1)

<!-- TOC END -->

---

## Logic Gates & Universal Gates (18)

1. **Packets of the same session may be routed through different paths in** *[nipu bhai mcq 467]*  
   (a) TCP, but not UDP  
   (b) TCP and UDP  
   (c) UDP, but not TCP  
   (d) Neither TCP nor UDP

   answer: b — TCP and UDP  
   explanation: TCP and UDP both are transport layer protocol. Both provide end to end connectivity but not give guarantee to pass the packet with the same path.

2. **In ________, the level of the voltage determines the value of the bit.** *[nipu bhai mcq 479]*  
   (a) NRZ-I  
   (b) NRZ-L  
   (c) both (a) and (b)  
   (d) neither (a) nor (b)

   answer: b — NRZ-L  
   explanation: Digital Signals (Digital-to-Digital Conversion) Digital-to-Digital conversion is the process of encoding digital data into digital signals so that it can be transmitted over a network medium. | Technique | Description | Example / Notes | |---|---|---| | NRZ (Non-Return-to-Zero) | 1 = High, 0 = Low (no neutral voltage) | Simple but may cause synchronization problems | | NRZI (Non-Return-to-Zero Inverted) | Signal changes for 1, no change for 0 | Used in USB | | Manchester | Combines clock and data; transition in middle of bit interval | Used in Ethernet | | Differential Manchester | Transition at start = 0, mid-bit transition always present | More reliable than Manchester | | Bipolar-AMI | Uses +, -, 0 voltages; 0 is neutral, alternate 1s are +/– | Reduces DC component, used in T1 lines |

3. **In ________ encoding, the duration of the bit is divided into two halves. The voltage remains at one level during the first half and moves to the other level in the second half. The transition at the middle of the bit provides synchronization.** *[nipu bhai mcq 479]*  
   (a) Manchester  
   (b) differential Manchester  
   (c) both (a) and (b)  
   (d) neither (a) nor (b)

   answer: c — both (a) and (b)  
   explanation: Both Manchester and differential Manchester split the bit duration into two halves and change the level in the middle, so each bit carries its own clock. Hence both (a) and (b) fit the description.

4. **In ________ there is always a transition at the middle of the bit, but the bit values are determined at the beginning of the bit. If the next bit is 0, there is a transition; if the next bit is 1, there is none.** *[nipu bhai mcq 479]*  
   (a) Manchester  
   (b) differential Manchester  
   (c) both (a) and (b)  
   (d) neither (a) nor (b)

   answer: b — differential Manchester  
   explanation: Differential Manchester always has a transition in the middle of the bit for synchronization, but the bit value is decided by whether there is also a transition at the start of the bit.

5. **On comparing AES with DES, which of the following functions from DES does not have an equivalent AES function?** *[nipu bhai mcq 529]*  
   (a) f function  
   (b) permutation p  
   (c) swapping of halves  
   (d) XOR of subkey with function f

   answer: c — swapping of halves  
   explanation: DES splits data into left and right halves and swaps them in each round. AES does not perform half swapping; it uses substitution, shift rows, mix columns, and add round keys.

6. **What is a one-way password file?** *[nipu bhai mcq 530]*  
   (a) A scheme in which the password is jumbled and stored  
   (b) A scheme in which the password is XOR with a key and stored  
   (c) A scheme in which the hash of the password is stored  
   (d) A scheme in which the password is passed through a PRF, which is then stored

   answer: c — A scheme in which the hash of the password is stored  
   explanation: In a one-way password file the system stores only the hash of the password. At login it hashes what was typed and compares the hashes, so the file never holds a recoverable password. (Note: this question and the 'effectiveness of a 128 bit hash value' item keyed to 2^-112 sit oddly beside the 2^-n rule above, so that key is worth re-checking before merging.)

7. **Which of the following is hardware generated signal?** *[nipu bhai mcq 552]*  
   (a) Interrupt  
   (b) Trap  
   (c) Both a) and b)  
   (d) Neither a) nor b)

   answer: a — Interrupt  
   explanation: Interrupt are hardware generated whereas as trap are software generated signal.

8. **Referring to below system state diagram how many resources are available?** *[nipu bhai mcq 564]*  
   ![Resource allocation graph](images/os-p564-q74-resource-allocation-graph.jpg)
   1. One instance of resource R1.
   2. Two instance of resource R2.

   (a) Only 1  
   (b) Only 2  
   (c) Both 1 and 2  
   (d) Neither 1 nor 2

   answer: b — Only 2  
   explanation: From the given Resource Allocation Graph we can observe that there are 2 instance of R2 and a single instance R1 process P1 holding resource R2 and requesting for resource R2. Process P2 is requesting for resource R1 and Resource R2. Hence at the given time both the instances of resource R2 are available.

9. **Which of the following concurrency control protocols ensure both conflict serializability and freedom from deadlock?** *[nipu bhai mcq 584]*  
   I) 2-phase locking
   II) Timestamp ordering

   (a) I only  
   (b) II only  
   (c) Both I and II  
   (d) Neither I nor II

   answer: b — II only  
   explanation: Timestamp ordering gives both conflict serializability and freedom from deadlock, because conflicts are resolved by aborting rather than waiting. Plain 2-phase locking is serializable but can deadlock.

10. **If the proposition ¬p ⇒ q is true, then the truth value of the proposition ¬ p ∨ (p ⇒ q), where ¬ is negation, '∨' is inclusive or and '⇒' is implication, is** *[nipu bhai mcq 650]*  
   (a) True  
   (b) Multiple valued  
   (c) False  
   (d) Cannot be determined

   answer: d — Cannot be determined  
   explanation: | p | q | ¬p → q | |---|---|---| | 0 | 0 | 0 | | 0 | 1 | 1 | | 1 | 0 | 1 | | 1 | 1 | 1 | Now since ¬p → q is given true, we reduce the truth table as follows: | p | q | ¬p → q | |---|---|---| | 0 | 1 | 1 | | 1 | 0 | 1 | | 1 | 1 | 1 | In the reduced truth table we need to find the truth value of ¬p ∨ (p → q) = p′ + (p → q) ≡ p′ + p + q = p′ + q The truth value of p′ + q in the reduced truth table is given below: | p | q | p′ + q | |---|---|---| | 0 | 1 | 1 | | 1 | 0 | 0 | | 1 | 1 | 1 | Since in the reduced truth table also, the given expression is sometimes true and sometimes false, therefore the truth value of proposition ¬p ∨ (p → q) can not be determined.

11. **A logical binary relation, is defined as follows:** *[nipu bhai mcq 652]*  
   | A | B | A ⊕ B |
   |---|---|---|
   | True | True | True |
   | True | False | True |
   | False | True | False |
   | False | False | True |
   Let be the unary negation (NOT) operator, with higher precedence, than . Which one of the following is equivalent to A ∧ B?

   (a) (~A ⊙ B)  
   (b) ~ (A ⊙ ~ B)  
   (c) ~(~A ⊙ ~ B)  
   (d) ~ (~A ⊙ B)

   answer: d — ~ (~A ⊙ B)  
   explanation: By using min terms we can define A ⊙ B = AB + AB′ + A′B′ = A + A′B′ = (A + A′) . (A + B′) = A + B′ (a) ~A ⊙ B = A′ ⊙ B = A′ + B′ (b) ~(A ⊙ ~B) = (A ⊙ B′)′ = (A′ + (B′)′)′ =(A + B)′ = A′B′ (c) ~(~A ⊙ ~B) = (A′ ⊙ B′)′ = (A′ + (B′)′)′ = (A′ + B)′ = AB′ (d) ~(~A ⊙ B) = (A′ ⊙ B)′ = (A′ + B′)′ = A . B = A ∧ B ∴ Only, choice (d) = A ∧ B [Note: This problem can also be done by constructing truth table for each choice and comparing with truth table for A ∧ B]

12. **The binary relation S = f(empty set) on set A = {1, 2, 3} is** *[nipu bhai mcq 657]*  
   (a) Neither reflexive nor symmetric  
   (b) Symmetric and reflexive  
   (c) Transitive and reflexive  
   (d) Transitive and symmetric

   answer: d — Transitive and symmetric  
   explanation: The empty relation on any set is always transitive and symmetric but not reflexive.

13. **In which of the following gates, the output is 1, if and only if at least one input is 1?** *[nipu bhai mcq 748]*  
   (a) NOR  
   (b) AND  
   (c) OR  
   (d) NAND

   answer: c — OR  
   explanation: The OR gate outputs 1 when at least one input is 1, and 0 only when every input is 0. AND needs all inputs to be 1, while NOR and NAND are the inverted forms.

14. **What is the minimum number of two-input NAND gates used to perform the function of two input OR gate ?** *[nipu bhai mcq 748]*  
   (a) One  
   (b) Two  
   (c) Three  
   (d) four

   answer: c — Three  
   explanation: Y = A + B. This is the equation of OR gate. We require 3 NAND gates to create OR gate. We can also write After 1st NAND operation Y = (A AND B)' Y = A' + B' (Demorgan's Law) After 2nd NAND operation Y = ( A' + B')' Y = A . B (Demorgan's Law) After 3rd NAND operation Y = ( A . B )' Y = A'+ B ' (Demorgan's Law) So we need 3 NAND gates.

15. **Which of the following expressions is not equivalent to X' ?** *[nipu bhai mcq 749]*  
   (a) X NAND X  
   (b) X NOR X  
   (c) X NAND 1  
   (d) X NOR 1

   answer: d — X NOR 1  
   explanation: Answer is C as if X= 0 then X NAND 1 = 1 = X ' if X=1 then X NAND 1= 0= X' In Option (d) if X= 0 then X NOR 0 = 1 = X' if X=1 then X NOR 1= 0 <> X'

16. **Which of the following gates are added to the inputs of the OR gate to convert it to the NAND gate ?** *[nipu bhai mcq 749]*  
   (a) NOT  
   (b) AND  
   (c) OR  
   (d) XOR

   answer: a — NOT  
   explanation: Putting a NOT gate (an inverter) on each input of an OR gate gives ¬A + ¬B, which by De Morgan's law equals ¬(A·B) — the NAND function. So inverting the inputs of OR turns it into NAND.

17. **Which table shows the logical state of a digital circuit output for every possible combination of logical states in the inputs ?** *[nipu bhai mcq 749]*  
   (a) Function table  
   (b) Truth table  
   (c) Routing table  
   (d) ASCII table

   answer: b — Truth table  
   explanation: A truth table lists every possible combination of input logic levels together with the resulting output, so it fully describes the behaviour of a digital circuit.

18. **The output of NOR gate is** *[nipu bhai mcq 749]*  
   (a) High if all of its inputs are high  
   (b) Low if all of its inputs are low  
   (c) High if all of its inputs are low  
   (d) High if only of its inputs is low

   answer: c — High if all of its inputs are low  
   explanation: A NOR gate is an OR followed by an inverter, so its output is high only when every input is low. If any input is high, the output is low.

## Counters & Shift Registers (9)

1. **How many digits of the network user Address are known as the DNIC (Data Network Identification Code)?** *[nipu bhai mcq 468]*  
   (a) First three  
   (b) First four  
   (c) First five  
   (d) First seven

   answer: b — First four  
   explanation: As per the format, the first 4 digits of the international data number, the three digits that may represent the counter code one 1-digit network code i.e. the network digit.

2. **Program counter specifies the address of** *[nipu bhai mcq 554]*  
   (a) The current instruction to execute  
   (b) The previous instruction to execute  
   (c) The next instruction to execute  
   (d) The last instruction to execute

   answer: c — The next instruction to execute  
   explanation: The program counter holds the address of the next instruction to be executed; it is advanced as each instruction is fetched.

3. **PCB stands for:** *[nipu bhai mcq 584]*  
   (a) Process Control Block  
   (b) Program Control Block  
   (c) Process Communication Block  
   (d) Printed Circuit Board

   answer: a — Process Control Block  
   explanation: The Process Control Block (PCB) is a data structure that stores information about a process, including its state, program counter, CPU registers, and memory management information.

4. **A process is:** *[nipu bhai mcq 584]*  
   (a) An instance of a program in execution  
   (b) A set of instructions stored on disk  
   (c) The same as a thread  
   (d) A type of computer virus

   answer: a — An instance of a program in execution  
   explanation: A process is a program that is currently being executed by the CPU. It includes: Program code (instructions) Current activity (program counter, registers) Memory space (stack, heap, data segment) Not to be confused with a program on disk, which is just a set of instructions waiting to be executed. Thread: A smaller unit of execution within a process, not the same as a process. Virus: Malicious software, unrelated to the definition of a process.

5. **Registers, which are partially visible to users and used to hold conditional, are known as** *[nipu bhai mcq 713]*  
   (a) PC  
   (b) memory address register  
   (c) general purpose register  
   (d) flags

   answer: c — general purpose register  
   explanation: Registers, which are partially visible to users and used to hold conditional, are known as General purpose register. General Purpose Registers, For example, when a program is interrupted its state, ie: the value of the registers such as the program counter, instruction register or memory address register - may be saved into the general purpose registers, ready for recall when the program is ready to start again.

6. **Which of the following registers is loaded with the contents of the memory location pointed by the PC?** *[nipu bhai mcq 719]*  
   (a) memory address registers  
   (b) memory data registers  
   (c) instruction register  
   (d) program counter

   answer: c — instruction register  
   explanation: The program counter holds the address of the next instruction, and during the fetch cycle the word at that address is brought from memory and placed in the instruction register, where the control unit decodes it.

7. **The register used as a working area in CPU is** *[nipu bhai mcq 751]*  
   (a) Program counter  
   (b) Instruction register  
   (c) Instruction decoder  
   (d) Accumulator

   answer: d — Accumulator  
   explanation: The accumulator is the CPU's working register: one operand usually comes from it, and the result of the ALU operation is put back into it. The program counter and instruction register hold addresses and instructions instead.

8. **The size of program counter (P C) is** *[nipu bhai mcq 751]*  
   (a) 8 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 32 bits

   answer: d — 32 bits  
   explanation: The program counter has to hold a full memory address, so its width matches the machine's address bus — the book keys 32 bits here, for a 32-bit address space. NOTE: in the 8085, the processor used elsewhere in this chapter, the program counter is 16 bits wide, so check which machine a question means.

9. **Which register contains the address of the next instruction?** *[nipu bhai mcq 764]*  
   (a) IR  
   (b) MAR  
   (c) PC  
   (d) Accumulator

   answer: c — PC  
   explanation: PC = Program Counter এটি পরবর্তী instruction-এর address ধারণ করে। ▪ PC → Next instruction address ▪ IR → Current instruction ▪ MAR → Memory address

## Combinational Circuits (MUX, Decoder) (6)

1. **A demultiplexer is used to** *[nipu bhai mcq 749]*  
   (a) Route the data from single input to one of many outputs  
   (b) Perform serial to parallel conversion  
   (c) Both (a) & (b)  
   (d) Select data from several inputs and route it to single output

   answer: c — Both (a) & (b)  
   explanation: In the demultiplexer, inputs are inserted serially and then it gives multiple outputs which are in parallel form.

2. **The digital multiplexer is basically a combination logic circuit to perform the operation** *[nipu bhai mcq 749]*  
   (a) AND-AND  
   (b) OR-OR  
   (c) AND-OR  
   (d) OR-AND

   answer: c — AND-OR  
   explanation: The equation for digital multiplexer includes AND and OR operations . For example AB+CD. So here firstly we have to solve AND operation then OR operation. Option is 'C'.

3. **The function of a multiplexer is** *[nipu bhai mcq 749]*  
   (a) to decode information  
   (b) to select 1 out of N input data sources and to transmit it to single channel  
   (c) to transit data on N lines  
   (d) to perform serial to parallel conversion

   answer: b — to select 1 out of N input data sources and to transmit it to single channel  
   explanation: A multiplexer selects one of N input data lines, chosen by its select lines, and passes it to the single output — it is a data selector. The reverse operation, one input to N outputs, is a demultiplexer.

4. **A combinational logic circuit which generates a particular binary word or number is** *[nipu bhai mcq 750]*  
   (a) Decoder  
   (b) Multiplexer  
   (c) Encoder  
   (d) Demultiplexer

   answer: a — Decoder  
   explanation: A decoder takes a coded input and activates the one output line that corresponds to it, so it generates a particular binary word or number. An encoder works the other way, turning an active line into a code.

5. **If four 4 input multiplexers drive a 4 input multiplexer, we get a:** *[nipu bhai mcq 750]*  
   (a) 16 input MUX  
   (b) 8 input MUX  
   (c) 4 input MUX  
   (d) 2 input MUX

   answer: a — 16 input MUX  
   explanation: Each of the four 4-input multiplexers selects one of 4 inputs, giving 4 × 4 = 16 data inputs in all, and the final 4-input multiplexer picks which of those four outputs is passed on. Together they behave as one 16-input multiplexer.

6. **Which of the following is used as storage locations both in the ALU and the control section of a computer ?** *[nipu bhai mcq 751]*  
   (a) Accumulator  
   (b) Register  
   (c) Adder  
   (d) Decoder

   answer: b — Register  
   explanation: Registers are the small, very fast storage locations used inside both the ALU and the control unit to hold operands, results, addresses and status information while an instruction is being carried out.

## Logic Families & Digital ICs (3)

1. **During normal IP packet forwarding by routers which of the following packet fields are updated** *[nipu bhai mcq 468]*  
   (a) IP header source address  
   (b) IP header destination address  
   (c) IP header TTL  
   (d) IP header check sum

   answer: c — IP header TTL  
   explanation: During forwarding of an IP packet by routers, the packet fields namely IP header source address and IP header destination address remains same whereas check own and TTL are updated.

2. **Which of the following statements is wrong ?** *[nipu bhai mcq 748]*  
   (a) Propagation delay is the time required for a gate to change its state  
   (b) Noise immunity is the amount of noise which can be applied to the input of a gate without causing the gate to change state  
   (c) Fan-in of a gate is always equal to fan-out of the same gate  
   (d) Operating speed is the maximum frequency at which digital data can be applied to a gate

   answer: c — Fan-in of a gate is always equal to fan-out of the same gate  
   explanation: Fan-in and fan-out are different things — fan-in is the number of inputs a gate accepts, fan-out is the number of gate inputs its output can drive — so saying they are always equal is wrong. The other three statements are correct definitions.

3. **Extremely low power dissipation and low cost per gate can be achieved in:** *[nipu bhai mcq 750]*  
   (a) MOS ICs  
   (b) C MOS ICs  
   (c) TTL ICs  
   (d) ECL ICs

   answer: b — C MOS ICs  
   explanation: CMOS ICs draw almost no current when they are not switching, so their power dissipation is extremely low, and they pack densely, which keeps the cost per gate low. TTL and especially ECL consume far more power.

## Boolean Algebra & Simplification (2)

1. **The binary operation is defined as follows:** *[nipu bhai mcq 653]*  
   | P | Q | P → B |
   |---|---|---|
   | True | True | True |
   | True | False | True |
   | False | True | False |
   | False | False | True |
   Which one of the following is equivalent to P ∨ Q?

   (a) ¬ Q → ¬P  
   (b) P → ¬Q  
   (c) ¬ P → Q  
   (d) ¬ P → ¬ Q

   answer: b — P → ¬Q  
   explanation: The given table can be converted into boolean. function by adding minterms corresponding to true rows. | P | Q | P → Q | |---|---|---| | T | T | T | | T | F | T | | F | T | F | | F | F | T | Since there is only one false in the above truth table, we can represent the function P → Q more efficientely, in conjunctive normal form. Translates P → Q = P + Q′ (the max-term corresponding to the third row, where the function is false). Now, we can easily translate the choices into boolean algebra as follows: Choice (a) ¬ Q → ¬P = Q′ → P′ = Q′ + P Choice (b) P → ¬Q = P → Q′ = P + Q Choice (c) ¬P → Q = P′ → Q = P′ + Q′ Choice (d) ¬P → ¬Q = P′ → Q′ = P′ + Q As we can clearly see only choice (b) P → ¬ Q is equivalent to P + Q.

2. **Which of the following option is suitable, if A is “10110110”, B is”11100000” and C is”10100000”?** *[nipu bhai mcq 661]*  
   (a) C=A or B  
   (b) C=~A  
   (c) C=~B  
   (d) C=A and B

   answer: d — C=A and B  
   explanation: Output of and is 1 when both other inputs are one.

## Adders & Arithmetic Circuits (1)

1. **Adders** *[nipu bhai mcq 750]*  
   (a) adds 2 bits  
   (b) is called so because a full adder involves two half-adders  
   (c) needs two input and generates two output  
   (d) All

   answer: d — All  
   explanation: All the statements fit adders: a half adder adds two bits, a full adder adds three bits (including the carry in) and produces two outputs, sum and carry. Hence “all” is the keyed answer.

## Digital Logic & Number Systems (1)

1. **A combinational circuit is one in which the output depends on the** *[nipu bhai mcq 749]*  
   (a) input combination at the time  
   (b) input combination and the previous output  
   (c) input combination at that time and the previous input combination  
   (d) present output and the previous output

   answer: a — input combination at the time  
   explanation: In a combinational circuit the output at any moment is decided entirely by the input combination present at that moment — there is no memory of earlier inputs or outputs. Circuits that remember are sequential.
