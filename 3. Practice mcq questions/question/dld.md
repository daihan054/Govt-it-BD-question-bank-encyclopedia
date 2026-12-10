<!-- TOC START -->
**Table of Contents** — 10 subtopics · 204 questions

MCQ **practice questions** for **Digital Logic Design (DLD)** — questions and options only. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Boolean Algebra & Simplification (37)](#boolean-algebra--simplification-37)
- [Number Systems & Binary Arithmetic (32)](#number-systems--binary-arithmetic-32)
- [Sequential Circuits (Flip-Flops) (30)](#sequential-circuits-flip-flops-30)
- [Logic Gates & Universal Gates (24)](#logic-gates--universal-gates-24)
- [Counters & Shift Registers (19)](#counters--shift-registers-19)
- [Logic Families & Digital ICs (16)](#logic-families--digital-ics-16)
- [Binary Codes (BCD, Gray, Excess-3) (14)](#binary-codes-bcd-gray-excess-3-14)
- [Combinational Circuits (MUX, Decoder) (14)](#combinational-circuits-mux-decoder-14)
- [Adders & Arithmetic Circuits (12)](#adders--arithmetic-circuits-12)
- [Digital Logic & Number Systems (6)](#digital-logic--number-systems-6)

<!-- TOC END -->

---

## Boolean Algebra & Simplification (37)

1. **The boolean expression A + BC equals** *[nipu bhai mcq 203]*  
   (a) (A.B)(A + C)  
   (b) (A + B) (A + C)  
   (c) (A + B)(A.C)  
   (d) None of these

2. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 204]*  
   | List-I | List-II |
   |---|---|
   | A. $A \oplus B = 0$ | 1. $A \neq B$ |
   | B. $\overline{A+B} = 0$ | 2. $A = B$ |
   | C. $\overline{A}.B = 0$ | 3. $A = 1$ and $B = 1$ |
   | D. $A \odot B = 0$ | 4. $A = 1$ and $B = 0$ |

   Codes:

   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | 1 | 2 | 4 | 3 |
   | (b) | 2 | 3 | 4 | 1 |
   | (c) | 1 | 3 | 3 | 4 |
   | (d) | 2 | 4 | 1 | 3 |

   (a) 1 2 4 3  
   (b) 2 3 4 1  
   (c) 1 3 3 4  
   (d) 2 4 1 3

3. **The minimum Boolean expression for the following circuit is:** *[nipu bhai mcq 204]*  
   (a) AB + AC + BC  
   (b) A + BC  
   (c) A + B  
   (d) A + B + C

4. **The complement of the Boolean expression $AB(\overline{B}C + AC)$ is** *[nipu bhai mcq 204]*  
   (a) $(\overline{A} + \overline{B}) + (B + \overline{C})(A + \overline{C})$  
   (b) $(\overline{A}.\overline{B}) + (B\overline{C} + A\overline{C})$  
   (c) $(\overline{A} + \overline{B}) . (B + \overline{C}) + (\overline{A} + \overline{C})$  
   (d) $(A + B).(\overline{B} + C)(A + C)$

5. **The minimum number of NAND gates required to implement $A + A\overline{B} + A\overline{B}C$ is equal to** *[nipu bhai mcq 205]*  
   (a) Zero  
   (b) 1  
   (c) 4  
   (d) 7

6. **What is the equivalent boolean expression in product-of-sums form for the Karnaugh map given in the figure below?** *[nipu bhai mcq 205]*  
   ![Karnaugh map for the product-of-sums question](images/dld-p205-q53-karnaugh-map-pos.jpg)

   (a) $B\overline{D} + \overline{B}D$  
   (b) $(B + \overline{C} + D) (\overline{B} + C + \overline{D})$  
   (c) $(B + \overline{D}) (\overline{B} + D)$  
   (d) $(B + \overline{D}) (\overline{B} + D)$

7. **Which of the following boolean algebra statements represent distributive law?** *[nipu bhai mcq 205]*  
   (a) (A + B) + C = A + (B + C)  
   (b) A (B + C) = (A .B) + (A .C)  
   (c) A .(B .C) = (A .B) . C  
   (d) None of these

8. **Which of the following boolean algebra statements represent commutative law?** *[nipu bhai mcq 205]*  
   (a) (A + B) + C = A(B + C)  
   (b) A .(B + C) = (A .B) + (A .C)  
   (c) A + B = B + A  
   (d) A + A = A

9. **Which of the following logic expression is incorrect?** *[nipu bhai mcq 205], [nipu bhai mcq 750]*  
   (a) 1⊕0 = 1  
   (b) 1⊕1⊕0 = 1  
   (c) 1⊕1⊕1 = 1  
   (d) 1⊕1 = 0

10. **What values of A, B, C and D satisfy the following simultaneous boolean equation?** *[nipu bhai mcq 206]*  
   $\overline{A} + AB = 0, AB = AC, AB + A\overline{C} + CD = \overline{CD}$
   1. A = 1, B = 0, C = 0, D = 1
   2. A = 1, B = 1, C = 0, D = 0
   3. A = 1, B = 0, C = 1, D = 1
   4. A = 1, B = 0, C = 0, D = 0

   (a) 1 and 4  
   (b) 2 and 3  
   (c) 1 only  
   (d) None of these

11. **Which of the following expressions is not equivalent to x?** *[nipu bhai mcq 211], [nipu bhai mcq 749]*  
   (a) x NAND x  
   (b) x NOR x  
   (c) x NAND 1  
   (d) x NOR 1

12. **To get boolean expression in the product of sum form, from a given Karnaugh map** *[nipu bhai mcq 211]*  
   (a) Don't care conditions should not be taken.  
   (b) Don't care conditions, if present, should be taken as zeroes.  
   (c) One should cover all the O's present and complement the resulting expression.  
   (d) One should cover all the 1's present and complement the resulting expression.

13. **The boolean expression AB + AB' + A'C + AC is independent of the boolean variable** *[nipu bhai mcq 211]*  
   (a) A  
   (b) B  
   (c) C  
   (d) None of these

14. **The number of possible boolean functions that can be defined for n boolean variables over n-valued boolean algebra is** *[nipu bhai mcq 211]*  
   (a) $2^{2^n}$  
   (b) $2^{n^2}$  
   (c) $n^{2^n}$  
   (d) $n^{n^n}$

15. **The Karnaugh map for the boolean function for boolean variables is given below where A, B, Care don't care conditions. What values of A, B C, will result in the minimal expression?** *[nipu bhai mcq 212]*  
   ![Karnaugh map with don't-care cells A, B and C](images/dld-p211-q67-karnaugh-map-dont-care.jpg)

   (a) A = B = C=1  
   (b) B = C = 1; A = 0  
   (c) A = C 1; B = 0  
   (d) A = B = 1; C = 0

16. **Find odd one out:** *[nipu bhai mcq 212]*  
   1. AA = A
   2. 1 + A = 1 + $\overline{A}$
   3. A + BC = (A + B) (A + C)
   4. $\overline{A}$ + AC = A + C

   (a) 2 and 4  
   (b) 2, 3 and 4  
   (c) 1 and 4  
   (d) 4 only

17. **Which of the following operation is commutative but not associative?** *[nipu bhai mcq 212]*  
   (a) AND  
   (b) OR  
   (c) NAND  
   (d) XOR

18. **Choose the false statement:** *[nipu bhai mcq 212]*  
   (a) The leftmost column is adjacent to the rightmost column.  
   (b) Maxterm groups may be formed by diagonal connection of cells.  
   (c) Minterm groups may be formed by vertical or horizontal connection of cells.  
   (d) Groupings may occur in the size of 2, where = 1.2.3.....n

19. **Minimize expression of the expression: y = A(A + B) + B($\overline{A}$ + B) is** *[nipu bhai mcq 212]*  
   (a) $\overline{A}$ + AB  
   (b) A + $\overline{B}$  
   (c) A + B  
   (d) $A\overline{B} + \overline{A}B$

20. **The function represented by the Karnaugh map given below is:** *[nipu bhai mcq 213]*  
   | BC/A | 00 | 01 | 11 | 10 |
   |---|---|---|---|---|
   | 0 | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 | 0 |

   (a) AB  
   (b) AB + BC + CA  
   (c) $\overline{B \oplus C}$  
   (d) ABC

21. **The don't care condition in K-map represented by X, the value of X is** *[nipu bhai mcq 213]*  
   (a) 0  
   (b) 0 or 1  
   (c) 1  
   (d) 0 and 1

22. **Which is odd one in K-map?** *[nipu bhai mcq 213]*  
   (a) Pairs  
   (b) Triples  
   (c) Quads  
   (d) Octets

23. **When solving Boolean expression, the precedence in descending order is** *[nipu bhai mcq 213]*  
   (a) OR, AND, NOT, Parenthesis  
   (b) Parenthesis, NOT, AND, OR  
   (c) Parenthesis, OR, AND, NOT  
   (d) Parenthesis, AND, NOT, OR

24. **Simplify the Boolean function: f = A.B.C.D + A.C.D + A.D Which one of the following is true?** *[nipu bhai mcq 213]*  
   (a) A.D  
   (b) B.C  
   (c) A.D + C  
   (d) None of these

25. **Karnaugh map is used to** *[nipu bhai mcq 213]*  
   (a) Minimize the number of flip-flops in a digital circuit  
   (b) Minimize the number of gates only in digital circuit  
   (c) Minimize the number of gates and fan in of a digital circuit  
   (d) Design gates

26. **The term Product-of-sum in Boolean algebra means** *[nipu bhai mcq 215]*  
   (a) AND function of several OR functions  
   (b) OR function of several AND functions  
   (c) OR function of several OR functions  
   (d) AND function of several AND functions

27. **What is the Boolean expression for the following circuit** *[nipu bhai mcq 215]*  
   ![Logic circuit for the Boolean expression question](images/dld-p215-q85-logic-circuit.jpg)

   (a) F(A, B) = (A + B) (B + A')  
   (b) F(A, B) = 1 (Tautology)  
   (c) F(A, B) = A ⊙ B  
   (d) F(A, B) = A⊕B (A exclusive OR' ed with B)

28. **The logic expression for the output of the circuit shown in the figure below is:** *[nipu bhai mcq 216]*  
   ![Logic circuit whose output expression is asked](images/dld-p216-q92-logic-circuit.jpg)

   (a) $\overline{AC} + \overline{BC} + CD$  
   (b) $A\overline{C} + B\overline{C} + \overline{C}D$  
   (c) $\overline{A}\,\overline{B}C + CD$  
   (d) $\overline{AB} + \overline{BC} + \overline{CD}$

29. **The SOP form of given function: y = $\overline{(A+\overline{B}+\overline{C}+D).(\overline{A}+B)}$ is** *[nipu bhai mcq 217]*  
   (a) y = $A\overline{B}\,\overline{C}D + \overline{A}B$  
   (b) y = $\overline{A\overline{B}\,\overline{C}D + \overline{A}B}$  
   (c) y = $\overline{A}BC\overline{D} + A\overline{B}$  
   (d) y = $\overline{A}BC\overline{D} + A\overline{B}$

30. **The output Y for the logic circuit shown in the figure is:** *[nipu bhai mcq 218]*  
   ![Logic circuit of NOR, AND and OR gates with inputs A and B](images/dld-p218-q101-logic-circuit.jpg)

   (a) $A\overline{B}$  
   (b) $\overline{A} + \overline{B}$  
   (c) $\overline{AB}$  
   (d) A + $\overline{B}$

31. **How many AND gates are required to realize the following expression Y = AB + BC?** *[nipu bhai mcq 229]*  
   (a) 4  
   (b) 8  
   (c) 1  
   (d) 2

32. **Product-of-Sums expressions can be implemented using ______** *[nipu bhai mcq 231]*  
   (a) 2-level OR-AND logic circuits  
   (b) 2-level NOR logic circuits  
   (c) 2-level XOR logic circuits  
   (d) Both 2-level OR-AND and NOR logic circuits

33. **Don't care conditions can be used for simplifying Boolean expressions in ______** *[nipu bhai mcq 231]*  
   (a) Registers  
   (b) Terms  
   (c) K-maps  
   (d) Latches

34. **A product term containing all K variables of the function in either complemented or uncomplemented form is called a ______** *[nipu bhai mcq 231]*  
   (a) Minterm  
   (b) Maxterm  
   (c) Midterm  
   (d) $\sum$ term

35. **Canonical form is a unique way of representing ______** *[nipu bhai mcq 232]*  
   (a) SOP  
   (b) Minterm  
   (c) Boolean Expressions  
   (d) POS

36. **According to the absorption law, A + A·B equals:** *[nipu bhai mcq clouditorg exam]*  
   (a) B  
   (b) A + B  
   (c) A  
   (d) A·B

37. **The simplified expression of F(A,B,C) = Σm(1,3,5,7) is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) A  
   (b) B  
   (c) C  
   (d) A + B

## Number Systems & Binary Arithmetic (32)

1. **The 2's complement representation of -17 is** *[nipu bhai mcq 193]*  
   (a) 101110  
   (b) 111110  
   (c) 101111  
   (d) 110001

2. **The number of 1s in the binary representation of (3× 4096 + 15×256 + 5× 16 + 3) are** *[nipu bhai mcq 194]*  
   (a) 8  
   (b) 9  
   (c) 10  
   (d) 12

3. **Zero has two representation in** *[nipu bhai mcq 194]*  
   (a) Sign magnitude  
   (b) 1's complement  
   (c) 2's complement  
   (d) Both (a) and (b)

4. **The 2's complement representation of (539)$_{10}$ in hexadecimal is** *[nipu bhai mcq 195]*  
   (a) ABE  
   (b) DBC  
   (c) DE5  
   (d) 9E7

5. **The decimal value 0.25** *[nipu bhai mcq 195]*  
   (a) Is equivalent to the binary value 0.1  
   (b) is equivalent to the binary value 0.01  
   (c) is equivalent to the binary value 0.00111  
   (d) Cannot be represented precisely in binary

6. **A half byte is known as** *[nipu bhai mcq 195]*  
   (a) Bug  
   (b) Nibble  
   (c) Data  
   (d) Bit

7. **The square 23 (answer in octol).** *[nipu bhai mcq 195]*  
   (a) 529  
   (b) 539  
   (c) 551  
   (d) 650

8. **If (123)$_5$ = (X3)$_Y$ then the number of possible values of x is** *[nipu bhai mcq 196]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

9. **The binary equivalent of the decimal number 0.4375 is** *[nipu bhai mcq 196]*  
   (a) 0.0111  
   (b) 0.1011  
   (c) 0.1100  
   (d) 0.1010

10. **Negative numbers can't be represented in** *[nipu bhai mcq 196]*  
   (a) Signed magnitude form  
   (b) 1's complement form  
   (c) 2's complement form  
   (d) None of these

11. **(10110011100011110000)$_2$ in base 32 is** *[nipu bhai mcq 196]*  
   (a) 2214716  
   (b) 1192331  
   (c) 119716  
   (d) 11142316

12. **(1101101.1011)$_2$ = ( )$_{10}$** *[nipu bhai mcq 197]*  
   (a) 109.6875  
   (b) 109.7865  
   (c) 109.6880  
   (d) 119.08

13. **The decimal number + 122 is expressed in 2's complement form as** *[nipu bhai mcq 197]*  
   (a) 01111010  
   (b) 10000101  
   (c) 01001011  
   (d) 01110010

14. **The 9's complement of 33 is** *[nipu bhai mcq 197]*  
   (a) 33  
   (b) 44  
   (c) 39  
   (d) 66

15. **The 10's complement of 15 is** *[nipu bhai mcq 197]*  
   (a) 85  
   (b) 65  
   (c) 45  
   (d) 25

16. **The binary equivalent of (33)$_{10}$** *[nipu bhai mcq 197]*  
   (a) 100001  
   (b) 0010001  
   (c) 100011  
   (d) None of these

17. **1101 – 0011 = ?** *[nipu bhai mcq 198]*  
   (a) 0110  
   (b) 0101  
   (c) 1010  
   (d) 0111

18. **The result of the addition of the binary numbers 1101.111 and 1100.010 is** *[nipu bhai mcq 198]*  
   (a) 11011.111  
   (b) 11010.111  
   (c) 11010.001  
   (d) 11011.010

19. **With 2's complement representation, the range of values that can be represented on the data bus of 8-bit microprocessor is given by** *[nipu bhai mcq 199]*  
   (a) –128 to +127  
   (b) –127 to +128  
   (c) –127 to +127  
   (d) –256 to +256

20. **Determine the value of x if (211)$_x$ = (152)$_8$** *[nipu bhai mcq 225]*  
   (a) –7.5  
   (b) – 6.5  
   (c) 7  
   (d) 0

21. **Multiplication of (296)$_{12}$ and (57)$_{12}$ is** *[nipu bhai mcq 225]*  
   (a) 11706  
   (b) 13706  
   (c) 12706  
   (d) None of these

22. **(11)$_2$ + (22)$_3$ + (44)$_5$ + (66)$_7$ is** *[nipu bhai mcq 225]*  
   (a) (55)$_6$  
   (b) (155)$_6$  
   (c) (555)$_6$  
   (d) None of these

23. **10th element of base-3 number system is** *[nipu bhai mcq 225]*  
   (a) 22  
   (b) 12  
   (c) 100  
   (d) None of these

24. **What is the Hexadecimal form of (2016) $_{10}$?** *[nipu bhai mcq 228]*  
   (a) 5A0  
   (b) 7A0  
   (c) 5E0  
   (d) 7E0

25. **When we subtract 3 from 2, the answer is------** *[nipu bhai mcq 228]*  
   (a) 0001  
   (b) 1101  
   (c) 0101  
   (d) 1111

26. **Any signed negative binary number is recognized by its ______** *[nipu bhai mcq 231]*  
   (a) MSB  
   (b) LSB  
   (c) Byte  
   (d) Nibble

27. **What is the binary equivalent of decimal 25?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10101  
   (b) 11010  
   (c) 10011  
   (d) 11001

28. **The IEEE 754 single-precision hexadecimal representation of 10.25 is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 41A40000  
   (b) 41240000  
   (c) 40A40000  
   (d) 41200000

29. **The 8-bit two's complement representation of -58 is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 11000101  
   (b) 11000110  
   (c) 00111010  
   (d) 10111010

30. **Which of the following is the representation of a number in base-2 (binary)?** *[nipu bhai mcq 660]*  
   (a) 1011  
   (b) 347  
   (c) 89A  
   (d) 912

31. **The hexadecimal number 3A7 is equal to which decimal number?** *[nipu bhai mcq 763]*  
   (a) 839  
   (b) 935  
   (c) 947  
   (d) 967

32. **The accuracy of the floating-point number representable in two 16-bit words of a computer is approximately** *[nipu bhai mcq 716]*  
   (a) 16 digits  
   (b) 6 digits  
   (c) 9 digits  
   (d) all of them

## Sequential Circuits (Flip-Flops) (30)

1. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 218]*  
   | List-I | List-II |
   |---|---|
   | A. Multiplexer | 1. Combinational circuit |
   | B. ALU | 2. Sequential circuit |
   | C. Register |  |

   Codes:

   | | A | B | C |
   |---|---|---|---|
   | (a) | 1 | 2 | 1 |
   | (b) | 1 | 2 | 2 |
   | (c) | 1 | 1 | 2 |
   | (d) | 2 | 2 | 1 |

   (a) 1 2 1  
   (b) 1 2 2  
   (c) 1 1 2  
   (d) 2 2 1

2. **The clock signals are used in sequential logic circuits to** *[nipu bhai mcq 221]*  
   (a) Tell the time of the day  
   (b) Tell how much time has elapsed since the system was turned on  
   (c) Carry serial data signals  
   (d) Synchronize events in various parts of system

3. **A 2 MHz signal is applied to the input of a J-K flip-flop which is operating in the "toggle' mode. The frequency of the signal at the output will be** *[nipu bhai mcq 221]*  
   (a) 1 MHz  
   (b) 2 MHz  
   (c) 4 MHz  
   (d) 8 MHz

4. **Which of the following circuit is called latch** *[nipu bhai mcq 221]*  
   (a) AND circuit  
   (b) NAND circuit  
   (c) Flip-flop  
   (d) ROM circuit

5. **T flip-flop is commonly used as** *[nipu bhai mcq 221]*  
   (a) A digital counter only  
   (b) A delay switch  
   (c) A digital counter and frequency divider  
   (d) None of these

6. **When a J-K flip-flop is constructed from an SRflip-flop** *[nipu bhai mcq 221]*  
   (a) S JQ, R = K + JQ  
   (b) J=S, K=R  
   (c) J = stR' Q, K = S' (R + Q)  
   (d) S = JQ, R = KQ

7. **The following arrangement of master-slave flip flops has the initial state of P, Q as 0, 1 (respectively). After three clock cycles the output state P, Q (respectively).** *[nipu bhai mcq 222]*  
   (a) 1,0  
   (b) 1, 1  
   (c) 0,0  
   (d) 0, 1

8. **The number of columns is a state table for a sequential circuit with 'm' flip-flops and 'n' inputs** *[nipu bhai mcq 222]*  
   (a) m + n  
   (b) m + 2n  
   (c) 2m + n  
   (d) 2m + 2n

9. **In a positive edge triggered JK flip-flop, a low J and a low K produces** *[nipu bhai mcq 222]*  
   (a) High state  
   (b) Low state  
   (c) Toggle state  
   (d) No change

10. **Flip-Flop is used to store bit information** *[nipu bhai mcq 222]*  
   (a) 0  
   (b) 1  
   (c) Either 0 or 1  
   (d) None of these

11. **Preset and clear are present in clocked RS flip-flop because** *[nipu bhai mcq 223]*  
   (a) When power is switched off, the state of flip- flop is retained.  
   (b) When power is switched on, the state of flip- flop is uncertain.  
   (c) It provides initial condition to set flip-flop.  
   (d) Both (b) and (c)

12. **The sequential circuit contains** *[nipu bhai mcq 223]*  
   (a) Combinational circuit and memory elements  
   (b) Only combinational circuit with clock  
   (c) Gates and clock pulse  
   (d) Any of these

13. **The flip-flop can be constructed using only** *[nipu bhai mcq 223]*  
   (a) AND gates  
   (b) OR gates  
   (c) Not gates  
   (d) Universal gates

14. **In clocked RS flip-flop, the output is remain as previous output until** *[nipu bhai mcq 223]*  
   Truth table of clocked RS flip-flop is:

   | CP | S | R | Q$_R$ |
   |---|---|---|---|
   | 0 | 0 | 0 | Q$_{n-1}$ |
   | 0 | 0 | 1 | Q$_{n-1}$ |
   | 0 | 1 | 0 | Q$_{n-1}$ |
   | 0 | 1 | 1 | Q$_{n-1}$ |
   | 1 | 0 | 0 | Q$_{n-1}$ |
   | 1 | 0 | 1 | Reset (i.e. 0) |
   | 1 | 1 | 0 | Set (1.3. 1) |
   | 1 | 1 | 1 | Invalid |

   (a) R = 0, S = 1  
   (b) CP = D  
   (c) R = 0, S = 0  
   (d) R = 1, S = 1

15. **The JK flip-flop is obtained by adding** *[nipu bhai mcq 223]*  
   (a) 2 AND gate to the input of RS flip-flop.  
   (b) 2 AND gate to the input of clocked SR flip-flop with feedback of outputs of RS flip-flop  
   (c) Applying only feedback to the inputs of RS flip-flops.  
   (d) Not possible

16. **Which of the following problem of RS flip-flop is eliminated by JK flip-flop?** *[nipu bhai mcq 223]*  
   (a) S = R = 1  
   (b) CP = D  
   (c) R = 1, CP = 1  
   (d) R = 0, CP = 0

17. **The number of states in state diagram determines** *[nipu bhai mcq 224]*  
   (a) Number of inputs  
   (b) Number of flip-flops  
   (c) Number of output  
   (d) Number of combinations of inputs

18. **A toggle operation cannot be performed using asingle** *[nipu bhai mcq 224]*  
   (a) NOR gate  
   (b) AND gate  
   (c) NAND gate  
   (d) XOR gate

19. **State transition table and state transition diagram form part of the design steps in** *[nipu bhai mcq 224]*  
   (a) Combinational circuits  
   (b) Amplifier circuits  
   (c) Delay circuits  
   (d) Sequential circuits

20. **Clock signals are used in sequential logic circuits to** *[nipu bhai mcq 225]*  
   (a) Tell the time of the day  
   (b) Tell how much time has elapsed since the system was turned on  
   (c) Carry serial data signals  
   (d) Synchronize events in various parts of a system

21. **The S-R, J-K and D inputs are called ______** *[nipu bhai mcq 231]*  
   (a) Asynchronous inputs  
   (b) Synchronous inputs  
   (c) Bidirectional inputs  
   (d) Unidirectional inputs

22. **Flip-flops are ______** *[nipu bhai mcq 231]*  
   (a) Stable devices  
   (b) Astable devices  
   (c) Bistable devices  
   (d) Monostable devices

23. **Which of the following is the Universal Flip-flop?** *[nipu bhai mcq 231]*  
   (a) S-R flip-flop  
   (b) J-K flip-flop  
   (c) Master slave flip-flop  
   (d) D Flip-flop

24. **In a positive edge triggered JK flip flop, a low J and low K produces?** *[nipu bhai mcq 231]*  
   (a) High state  
   (b) Low state  
   (c) Toggle state  
   (d) No change State

25. **In D flip-flop, if clock input is LOW, the D input ______** *[nipu bhai mcq 231]*  
   (a) Has no effect  
   (b) Goes high  
   (c) Goes low  
   (d) Has effect

26. **When both inputs of SR latches are low, the latch ______** *[nipu bhai mcq 231]*  
   (a) Q output goes high  
   (b) Q' output goes high  
   (c) It remains in its previously set or reset state  
   (d) it goes to its next set or reset state

27. **Why latches are called memory devices?** *[nipu bhai mcq 231]*  
   (a) It has capability to stare 8 bits of data  
   (b) It has internal memory of 4 bit  
   (c) It can store one bit of data  
   (d) It can store infinite amount of data

28. **Which gates in Digital Circuits are required to convert a NOR-based SR latch to an SR flipflop?** *[nipu bhai mcq clouditorg exam]*  
   (a) Two 2 input AND gates  
   (b) Two 3 input AND gates  
   (c) Two 2 input OR gates  
   (d) Two 3 input OR gates

29. **What must be used along with synchronous control inputs to trigger a change in the flip flop?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) 1  
   (c) Clock  
   (d) Previous output

30. **What input should be given to 'S' when SR flip-flop is converted to JK flip-flop?** *[nipu bhai mcq clouditorg exam]*  
   (a) K.Q  
   (b) K.Q'  
   (c) J.Q  
   (d) J.Q'

## Logic Gates & Universal Gates (24)

1. **Which of the following sets of components is/are sufficient to implement any arbitrary boolean function:** *[nipu bhai mcq 194]*  
   1. XOR gates, NOT gates
   2. 2 to 1 multiplexers
   3. AND gates, XOR gates
   4. Three-input gates that output (A .B) + C for the inputs A, B and C.

   (a) 2 only  
   (b) 1 and 3  
   (c) 4 only  
   (d) None of above

2. **Let X and Y be the input and Z be the output of a AND gate. The value of Z is given by** *[nipu bhai mcq 203]*  
   (a) X + Y  
   (b) X .Y  
   (c) $\overline{X.Y}$  
   (d) $\overline{X}.\overline{Y}$

3. **A positive AND gate is also a negative** *[nipu bhai mcq 203]*  
   (a) NAND gate  
   (b) NOR gate  
   (c) AND gate  
   (d) OR gate

4. **A gate in which all inputs must be low to get a highoutput is called a/an** *[nipu bhai mcq 203]*  
   (a) Inverter  
   (b) NOR gate  
   (c) AND gate  
   (d) NAND gate

5. **Logic 1 in + ve logic system is represented by** *[nipu bhai mcq 203]*  
   (a) Zero level  
   (b) Lower voltage level  
   (c) Higher voltage level  
   (d) Negative voltage

6. **An AND circuit** *[nipu bhai mcq 203]*  
   (a) Is a memory CKT  
   (b) Gives an output when all input signals are present simultaneously  
   (c) Is a-ve OR gate  
   (d) Is a linear CKT

7. **The XOR operator is** *[nipu bhai mcq 211]*  
   (a) Commutative  
   (b) Associative  
   (c) Distributive over AND operator  
   (d) Both (a) and (b)

8. **If one of the input to ____ gate is inverted then it becomes an INHIBITOR.** *[nipu bhai mcq 212]*  
   (a) AND  
   (b) NAND  
   (c) NOR  
   (d) XOR

9. **The number of NOR gates required to implement NAND gate is** *[nipu bhai mcq 212]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 2

10. **The NAND gate is equivalent to** *[nipu bhai mcq 213]*  
   (a) Bubbled AND  
   (b) Bubbled XOR  
   (c) Bubbled OR  
   (d) None of these

11. **The expression Y = AB + $\overline{A}\,\overline{B}$ is represented by** *[nipu bhai mcq 213]*  
   (a) A⊙B  
   (b) $\overline{A+B}$  
   (c) $\overline{A \odot B}$  
   (d) A⊕B

12. **Which one of the following sets of gates are best suited for parity checking and parity generation?** *[nipu bhai mcq 213]*  
   (a) AND, OR, NOT gates  
   (b) XOR, XNOR gates  
   (c) NOR gates  
   (d) NAND gates

13. **Which of the following is not a functionally complete set?** *[nipu bhai mcq 213]*  
   (a) AND, OR  
   (b) NOR  
   (c) NAND  
   (d) AND, OR, NOT

14. **Which of the following gate will give a 0 when both of its inputs are 1?** *[nipu bhai mcq 229]*  
   (a) AND  
   (b) OR  
   (c) NAND  
   (d) EXOR

15. **The universal gate that can be used to implement any Boolean expression is ---** *[nipu bhai mcq 229]*  
   (a) NAND  
   (b) EXOR  
   (c) OR  
   (d) AND

16. **The expression of an EXOR gate is ________** *[nipu bhai mcq 229]*  
   (a) $\overline{A}B + A\overline{B}$  
   (b) $AB + \overline{A}\,\overline{B}$  
   (c) A + A.B  
   (d) $\overline{A} + \overline{B}$

17. **The ________ gate is an OR gate followed by a NOT gate.** *[nipu bhai mcq 229]*  
   (a) NAND  
   (b) EXOR  
   (c) NOR  
   (d) EXNOR

18. **Which of the following are universal gates?** *[nipu bhai mcq clouditorg exam]*  
   (a) NAND and NOR  
   (b) AND and OR  
   (c) XOR and XNOR  
   (d) NOT and OR

19. **Which gate is called a universal gate?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) OR  
   (b) NAND  
   (c) XOR  
   (d) AND

20. **In which of the following gates, the output is 1, if and only if at least one input is 1?** *[nipu bhai mcq 748]*  
   (a) NOR  
   (b) AND  
   (c) OR  
   (d) NAND

21. **What is the minimum number of two-input NAND gates used to perform the function of two input OR gate ?** *[nipu bhai mcq 748]*  
   (a) One  
   (b) Two  
   (c) Three  
   (d) four

22. **Which of the following gates are added to the inputs of the OR gate to convert it to the NAND gate ?** *[nipu bhai mcq 749]*  
   (a) NOT  
   (b) AND  
   (c) OR  
   (d) XOR

23. **Which table shows the logical state of a digital circuit output for every possible combination of logical states in the inputs ?** *[nipu bhai mcq 749]*  
   (a) Function table  
   (b) Truth table  
   (c) Routing table  
   (d) ASCII table

24. **The output of NOR gate is** *[nipu bhai mcq 749]*  
   (a) High if all of its inputs are high  
   (b) Low if all of its inputs are low  
   (c) High if all of its inputs are low  
   (d) High if only of its inputs is low

## Counters & Shift Registers (19)

1. **A n stage ripple counter can count up to** *[nipu bhai mcq 221]*  
   (a) 2$^n$  
   (b) 2$^n$ – 1  
   (c) n  
   (d) 2$^{n-1}$

2. **Register is a** *[nipu bhai mcq 221]*  
   (a) Set of capacitor used to register input instructions in a digital computer.  
   (b) Set to paper tapes and cards put in a file.  
   (c) Temporary storage unit within the CPU having dedicated or general purpose use.  
   (d) Part of the auxiliary memory.

3. **If in a shift resistor Q, is fed back to input the resulting counter is** *[nipu bhai mcq 221]*  
   (a) Twisted ring with N 1 scale  
   (b) Ring counter with N1 scale  
   (c) Twisted ring with 2 N 1 scale  
   (d) Ring counter with 2 N 1 scale

4. **A switch-tail ring counter is made by using asingle DFF. The resulting circuit is** *[nipu bhai mcq 222]*  
   (a) SR flip-flop  
   (b) JK flip-flop  
   (c) D-flip-flop  
   (d) T-flip-flop

5. **A pulse train can be delayed by a finite number periods using of clock** *[nipu bhai mcq 222]*  
   (a) A serial - in serial-out shift register  
   (b) A serial - in parallel-out shift register  
   (c) A parallel-in serial-out shift register  
   (d) A serial in parallel-out shift register

6. **For the initial state of 000, the function performed by the arrangement of the J-K flip-flop in the given figure is** *[nipu bhai mcq 222]*  
   ![Three J-K flip-flops connected in a ring with a common clock](images/dld-p222-q4-jk-flip-flop-ring-arrangement.jpg)

   (a) Shift Register  
   (b) Mod-3 Counter  
   (c) Mod-6 Counter  
   (d) Mod-2 Counter

7. **A register is** *[nipu bhai mcq 223]*  
   (a) Individual memory unit  
   (b) Storage device  
   (c) Composed of flip-flop  
   (d) Used to store 1-bit value

8. **The data entered in serial form is called** *[nipu bhai mcq 223]*  
   (a) Serial data  
   (b) Sequential data  
   (c) Spatial code  
   (d) Temporal code

9. **The data entered in parallel form to registers is called** *[nipu bhai mcq 223]*  
   (a) Spatial code  
   (b) Temporal code  
   (c) Parallel code  
   (d) None of these

10. **Which one is not a type of shift register?** *[nipu bhai mcq 224]*  
   (a) Bidirectional  
   (b) Unidirectional  
   (c) Left shift  
   (d) Right shift

11. **In a ripple counter using edge-triggered JK flip- flops, the pulse input is applied to the** *[nipu bhai mcq 224]*  
   (a) Clock input of all flip-flops  
   (b) Clock input of one flip-flops  
   (c) J and K input of one flip-flop  
   (d) J and K input of all flip-flops

12. **Ring shift and Johnson counters are ______** *[nipu bhai mcq 230]*  
   (a) Synchronous counters  
   (b) Asynchronous counters  
   (c) True binary counters  
   (d) Synchronous and true binary counters

13. **Ripple counters are also called ______** *[nipu bhai mcq 230]*  
   (a) SSI counters  
   (b) Asynchronous counters  
   (c) Synchronous counters  
   (d) VLSI counters

14. **The main difference between a register and a counter is ______** *[nipu bhai mcq 230]*  
   (a) A register has no specific sequence of states  
   (b) A counter has no specific sequence of states  
   (c) A register has capability to store one bit of information but counter has n-bit  
   (d) A register counts data

15. **A register that is used to store binary information is called ______** *[nipu bhai mcq 230]*  
   (a) Data register  
   (b) Binary register  
   (c) Shift register  
   (d) D Register

16. **In serial shifting method, data shifting occurs ______** *[nipu bhai mcq 230]*  
   (a) One bit at a time  
   (b) simultaneously  
   (c) Two bit at a time  
   (d) Four bit at a time

17. **MOD-16 counter requires ______ no. of states.** *[nipu bhai mcq 231]*  
   (a) 8  
   (b) 4  
   (c) 16  
   (d) 32

18. **High speed counter is ______** *[nipu bhai mcq 231]*  
   (a) Ring counter  
   (b) Ripple counter  
   (c) Synchronous counter  
   (d) Asynchronous counter

19. **How many flip-flops are needed to build a mod-16 counter?** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 3  
   (c) 16  
   (d) 4

## Logic Families & Digital ICs (16)

1. **The time required for a pulse to change from 10% to 99% percent of its maximum value is defined as** *[nipu bhai mcq 221], [nipu bhai mcq 748]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Operating speed

2. **The time required for a gate or inverter to change its state is defined as** *[nipu bhai mcq 224]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

3. **Which of the following is the first integrated logic family?** *[nipu bhai mcq 224]*  
   (a) RTL  
   (b) DTL  
   (c) TTL  
   (d) MOS

4. **The main advantages of CMOS as compared to TTL are** *[nipu bhai mcq 224]*  
   (a) Lower power consumption and better noise margins.  
   (b) Lower power consumption with low fan-out.  
   (c) Higher speed operation with low power consumption.  
   (d) Higher power consumption with high fan-out.

5. **Standard TTL has a multiple emitter input transistor and a...output** *[nipu bhai mcq 224]*  
   (a) Totem-pole  
   (b) Chip  
   (c) Bipolar  
   (d) Loading-point

6. **In standard TTL, the 'totem pole' stage refers to** *[nipu bhai mcq 225]*  
   (a) The multi-emitter input stage  
   (b) The phase splitter  
   (c) The output buffer  
   (d) Open collector output stage

7. **What is a transceiver circuit?** *[nipu bhai mcq 230]*  
   (a) A buffer that transfers data from input to output  
   (b) A buffer that transfers data from output to input  
   (c) A buffer that can operate in both directions  
   (d) A buffer that can operate in one direction

8. **What is the function of a buffer circuit?** *[nipu bhai mcq 230]*  
   (a) To provide an output that is inverted from that on the input  
   (b) To provide an output that is equal to its input  
   (c) To clean up the input  
   (d) To clean up the output

9. **A multivibrator is an electronic circuit used to implement ______** *[nipu bhai mcq 230]*  
   (a) Oscillator  
   (b) Timer  
   (c) Flip-flop  
   (d) All of the Mentioned

10. **In an astable multivibrator, the amplifying elements are ______** *[nipu bhai mcq 230]*  
   (a) FET  
   (b) JFET  
   (c) OP-AMP  
   (d) All of the Mentioned

11. **Which of the following logic families has the highest maximum clock frequency?** *[nipu bhai mcq 230]*  
   (a) S-TTL  
   (b) AS-TTL  
   (c) HS-TTL  
   (d) HCMOS

12. **The time required for a gate or inverter to change its state is called ______** *[nipu bhai mcq 231], [nipu bhai mcq 748]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

13. **MSI stands for** *[nipu bhai mcq 716]*  
   (a) Medium Scale Integrated Circuits  
   (b) Medium System Integrated Circuits  
   (c) Medium Scale Intelligent Circuit  
   (d) Medium System Intelligent Circuit

14. **Which of the following statements is wrong ?** *[nipu bhai mcq 748]*  
   (a) Propagation delay is the time required for a gate to change its state  
   (b) Noise immunity is the amount of noise which can be applied to the input of a gate without causing the gate to change state  
   (c) Fan-in of a gate is always equal to fan-out of the same gate  
   (d) Operating speed is the maximum frequency at which digital data can be applied to a gate

15. **Extremely low power dissipation and low cost per gate can be achieved in:** *[nipu bhai mcq 750]*  
   (a) MOS ICs  
   (b) C MOS ICs  
   (c) TTL ICs  
   (d) ECL ICs

16. **As integrated circuit is** *[nipu bhai mcq 713], [nipu bhai mcq 718]*  
   (a) a complicated circuit  
   (b) an integrating device  
   (c) much costlier than a single transistor  
   (d) fabricated on a tiny silicon chip

## Binary Codes (BCD, Gray, Excess-3) (14)

1. **Which of the following code is a weighted code?** *[nipu bhai mcq 195]*  
   (a) Gray  
   (b) Excess-3  
   (c) Shift counter  
   (d) 5211

2. **Which of the following 4 bit combination are invalid in the BCD code?** *[nipu bhai mcq 195]*  
   (a) 0010  
   (b) 0101  
   (c) 110  
   (d) 1100

3. **In BCD code, each decimal digit is represented by** *[nipu bhai mcq 195]*  
   (a) 3 bits  
   (b) 4 bits  
   (c) 5 bits  
   (d) 8 bits

4. **The BCD equivalent of decimal number 29 is** *[nipu bhai mcq 196]*  
   (a) 0010 1001  
   (b) 0011 1001  
   (c) 1010 1001  
   (d) 1110 1001

5. **BCD is mainly used in** *[nipu bhai mcq 196]*  
   (a) Microprocessors  
   (b) Floating-point operations  
   (c) Digital displays  
   (d) Memory addressing

6. **The code which uses 7 bits to represent characters** *[nipu bhai mcq 196]*  
   (a) ASCII  
   (b) BCD  
   (c) EBCDIC  
   (d) GRAY

7. **The equivalent binary code of BCD number10011000 is** *[nipu bhai mcq 197]*  
   (a) 01001100  
   (b) 10001001  
   (c) 0011101  
   (d) 1100010

8. **The Gray code of binary 10110 is equivalent to** *[nipu bhai mcq 198]*  
   (a) 01001  
   (b) 10111  
   (c) 11101  
   (d) 11011

9. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 198]*  
   | List-I | List-II |
   |---|---|
   | A. 2421 | 1. Sequential code |
   | B. 8421 | 2. Reflective code |
   | C. XS3 | 3. Non-reflecting code |

   Codes:

   | | A | B | C |
   |---|---|---|---|
   | (a) | 3 | 1 | 2 |
   | (b) | 1 | 3 | 2 |
   | (c) | 1 | 2 | 3 |
   | (d) | 3 | 2 | 1 |

   (a) 3 1 2  
   (b) 1 3 2  
   (c) 1 2 3  
   (d) 3 2 1

10. **The quantity 837 in excess-3 BCD code would be represented as** *[nipu bhai mcq 216]*  
   (a) 10010011 0111  
   (b) 1000 0001 1001  
   (c) 1011 0110 1010  
   (d) 1000 0011 0111

11. **Which of the following is termed as minimum error code?** *[nipu bhai mcq 217]*  
   (a) Binary code  
   (b) Gray code  
   (c) Excess 3 code  
   (d) Octal code

12. **The addition of two decimal digits in BCD can be done through ______** *[nipu bhai mcq 230]*  
   (a) BCD adder  
   (b) Full adder  
   (c) Ripple carry adder  
   (d) Carry look ahead

13. **Which of the following code used in present day computing was developed by IBM Corporation?** *[nipu bhai mcq 714]*  
   (a) ASCII  
   (b) Hollerith Code  
   (c) Baudot Code  
   (d) EBCDIC Code

14. **EBCDIC stands for** *[nipu bhai mcq 717]*  
   (a) Extended Binary Coded Decimal Interchange Code  
   (b) Extended Bit Code Decimal Interchange Code  
   (c) Extended Bit Case Decimal Interchange Code  
   (d) Extended Binary Case Decimal Interchange Code

## Combinational Circuits (MUX, Decoder) (14)

1. **A multiplexer is also known as** *[nipu bhai mcq 216]*  
   (a) Coder  
   (b) Decoder  
   (c) Data selector  
   (d) Multivibrator

2. **For a n -to -m line decoder which is true?** *[nipu bhai mcq 217]*  
   (a) m < 2$^n$  
   (b) m > 2$^n$  
   (c) m ≤ 2$^n$  
   (d) m ≥ 2$^n$

3. **In a n-to-m line decoder, the m and n represent the number of** *[nipu bhai mcq 217]*  
   (a) Input lines and output lines respectively  
   (b) Output lines and input lines respectively  
   (c) Number of gates and output lines respectively  
   (d) None of these

4. **The reverse operation of decoder is** *[nipu bhai mcq 217]*  
   (a) Demultiplexer  
   (b) Encoder  
   (c) Converter  
   (d) None of these

5. **Which statement is true for multiplexer?** *[nipu bhai mcq 217]*  
   (a) Number of input lines equals to number of outputs lines.  
   (b) Number of input lines less than number of output lines.  
   (c) Number of input lines greater than the number of output lines.  
   (d) Any number of input and output lines.

6. **In multiplexer, the number of input lines depends on** *[nipu bhai mcq 217]*  
   (a) The number of output lines  
   (b) The number of selector lines  
   (c) The number of gates  
   (d) None of these

7. **The dynamic hazard problem occurs in** *[nipu bhai mcq 222]*  
   (a) Combinational circuit alone  
   (b) Sequential circuit only  
   (c) Both (a) and (b)  
   (d) None of these

8. **A PLA can be used** *[nipu bhai mcq 225]*  
   (a) As a microprocessor  
   (b) As a dynamic memory  
   (c) To realise a sequential logic  
   (d) To realise a combinational logic

9. **A demultiplexer is used to** *[nipu bhai mcq 749]*  
   (a) Route the data from single input to one of many outputs  
   (b) Perform serial to parallel conversion  
   (c) Both (a) & (b)  
   (d) Select data from several inputs and route it to single output

10. **The digital multiplexer is basically a combination logic circuit to perform the operation** *[nipu bhai mcq 749]*  
   (a) AND-AND  
   (b) OR-OR  
   (c) AND-OR  
   (d) OR-AND

11. **The function of a multiplexer is** *[nipu bhai mcq 749]*  
   (a) to decode information  
   (b) to select 1 out of N input data sources and to transmit it to single channel  
   (c) to transit data on N lines  
   (d) to perform serial to parallel conversion

12. **A combinational logic circuit which generates a particular binary word or number is** *[nipu bhai mcq 750]*  
   (a) Decoder  
   (b) Multiplexer  
   (c) Encoder  
   (d) Demultiplexer

13. **If four 4 input multiplexers drive a 4 input multiplexer, we get a:** *[nipu bhai mcq 750]*  
   (a) 16 input MUX  
   (b) 8 input MUX  
   (c) 4 input MUX  
   (d) 2 input MUX

14. **A combinational circuit is one in which the output depends on the** *[nipu bhai mcq 749]*  
   (a) input combination at the time  
   (b) input combination and the previous output  
   (c) input combination at that time and the previous input combination  
   (d) present output and the previous output

## Adders & Arithmetic Circuits (12)

1. **Half-adder is also known as** *[nipu bhai mcq 216]*  
   (a) AND gate  
   (b) NAND gate  
   (c) NOR gate  
   (d) EX-OR gate

2. **A comparison between serial and parallel adder reveals that serial adder** *[nipu bhai mcq 216]*  
   (a) Is slower  
   (b) Is faster  
   (c) Operates at the same speed as parallel adder  
   (d) Is more complicate

3. **How many full adders are needed to construct an m-bit parallel adder** *[nipu bhai mcq 216]*  
   (a) m/2  
   (b) m  
   (c) m-1  
   (d) m + 1

4. **Full adder forms:** *[nipu bhai mcq 217]*  
   (a) The sum of two bits and a previous carry  
   (b) The sum of two binary values of 4-bit  
   (c) The sum of two decimal values  
   (d) The sum of two octal values with carry

5. **How many full adders are required to construct an m-bit parallel adder?** *[nipu bhai mcq 231]*  
   (a) m/2  
   (b) m  
   (c) m-1  
   (d) m+1

6. **Which of the following will give the sum of full adders as output?** *[nipu bhai mcq 231]*  
   (a) Three point major circuit  
   (b) Three bit parity checker  
   (c) Three bit comparator  
   (d) Three bit counter

7. **What distinguishes the look-ahead-carry adder?** *[nipu bhai mcq 232]*  
   (a) It is slower than the ripple-carry adder  
   (b) It is easier to implement logically than a full adder  
   (c) It is faster than a ripple-carry adder  
   (d) It requires advance knowledge of the final answer

8. **Carry look ahead logic uses the concepts of ______** *[nipu bhai mcq 232]*  
   (a) Inverting the inputs  
   (b) Complementing the outputs  
   (c) Generating and propagating carries  
   (d) Ripple factor

9. **In a half adder, the SUM output is given by:** *[nipu bhai mcq clouditorg exam]*  
   (a) NAND of the two inputs  
   (b) AND of the two inputs  
   (c) OR of the two inputs  
   (d) XOR of the two inputs

10. **Parallel adders are** *[nipu bhai mcq 749]*  
   (a) combinational logic circuits  
   (b) sequential logic circuits  
   (c) both (a) and (b)  
   (d) None of these

11. **The number of full and half-adders required to add 16-bit numbers is** *[nipu bhai mcq 748]*  
   (a) 8 half-adders, 8 full-adders  
   (b) 1 half-adder, 15 full-adders  
   (c) 16 half-adders, 0 full-adders  
   (d) 4 half-adders, 12 full-adders

12. **Adders** *[nipu bhai mcq 750]*  
   (a) adds 2 bits  
   (b) is called so because a full adder involves two half-adders  
   (c) needs two input and generates two output  
   (d) All

## Digital Logic & Number Systems (6)

1. **Digital systems are the systems which** *[nipu bhai mcq 193]*  
   (a) Deal with digital information in the external world  
   (b) Use analog signals  
   (c) Manipulate information  
   (d) Handle information in digital form internally

2. **Analog systems are different from digital systems because** *[nipu bhai mcq 193]*  
   (a) They use transistors  
   (b) They handle information in analog form  
   (c) They handle information in digital form  
   (d) They are slow

3. **Why are digital circuits easier to design than analog circuits?** *[nipu bhai mcq 193]*  
   (a) They do not control electricity precisely over a wide range.  
   (b) They are made in the form of ICs.  
   (c) All elements of digital circuits are from the same family.  
   (d) They are smaller in size.

4. **A digital gate can respond to an input signal in** *[nipu bhai mcq 193]*  
   (a) About a second  
   (b) About a hundredth of a second  
   (c) A few billionth of a second  
   (d) milliseconds

5. **Analog methods are not used for handling extremely precise information because** *[nipu bhai mcq 193]*  
   (a) Precise information always involves numbers which are inherently digital.  
   (b) There are limits to how closely an analog signal can reproduce the information.  
   (c) Analog information never need to be precise.  
   (d) They are very expensive.

6. **A digital system consists of ____ types of circuits.** *[nipu bhai mcq 210]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5
