<!-- TOC START -->
**Table of Contents** — 7 subtopics · 22 questions

MCQ **previous-year questions** for **Digital Logic Design**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Combinational Circuits (MUX, Decoder) (7)](#combinational-circuits-mux-decoder-7)
- [Logic Gates & Universal Gates (6)](#logic-gates--universal-gates-6)
- [Counters & Shift Registers (4)](#counters--shift-registers-4)
- [Logic Families & Digital ICs (2)](#logic-families--digital-ics-2)
- [Number Systems & Binary Arithmetic (1)](#number-systems--binary-arithmetic-1)
- [Digital Logic & Number Systems (1)](#digital-logic--number-systems-1)
- [Adders & Arithmetic Circuits (1)](#adders--arithmetic-circuits-1)

<!-- TOC END -->

---

## Combinational Circuits (MUX, Decoder) (7)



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

## Logic Gates & Universal Gates (6)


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

## Counters & Shift Registers (4)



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

## Number Systems & Binary Arithmetic (1)



1. **10000000 এর বাইনারী নম্বরটির 2's complement ফরম্যাটের মান কত (৮বিট) ?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) 0  
   (b) 128  
   (c) -128  
   (d) 256

   answer: c — -128  
   explanation: In 8-bit two's complement the leading 1 marks a negative number, and 10000000 is the most negative value the format can hold, which is -128.

## Digital Logic & Number Systems (1)


1. **A combinational circuit is one in which the output depends on the** *[nipu bhai mcq 749]*  
   (a) input combination at the time  
   (b) input combination and the previous output  
   (c) input combination at that time and the previous input combination  
   (d) present output and the previous output

   answer: a — input combination at the time  
   explanation: In a combinational circuit the output at any moment is decided entirely by the input combination present at that moment — there is no memory of earlier inputs or outputs. Circuits that remember are sequential.

## Adders & Arithmetic Circuits (1)


1. **Adders** *[nipu bhai mcq 750]*  
   (a) adds 2 bits  
   (b) is called so because a full adder involves two half-adders  
   (c) needs two input and generates two output  
   (d) All

   answer: d — All  
   explanation: All the statements fit adders: a half adder adds two bits, a full adder adds three bits (including the carry in) and produces two outputs, sum and carry. Hence “all” is the keyed answer.
