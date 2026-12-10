<!-- TOC START -->
**Table of Contents** — 10 subtopics · 204 questions

MCQ **practice questions** for **Digital Logic Design (DLD)** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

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

   answer: b — (A + B) (A + C)
   explanation: By the distributive law of Boolean algebra, A + BC = (A + B)(A + C).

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

   answer: b — 2 3 4 1
   explanation: A ⊕ B = 0 means A = B; NOR = 0 holds when A = B = 1 (among the choices); ĀB = 0 holds for A = 1, B = 0; XNOR = 0 means A ≠ B.

3. **The minimum Boolean expression for the following circuit is:** *[nipu bhai mcq 204]*  
   (a) AB + AC + BC  
   (b) A + BC  
   (c) A + B  
   (d) A + B + C

   answer: a — AB + AC + BC
   explanation: The circuit in the figure gives the majority function: output is 1 when at least two inputs are 1, i.e. AB + AC + BC.

4. **The complement of the Boolean expression $AB(\overline{B}C + AC)$ is** *[nipu bhai mcq 204]*  
   (a) $(\overline{A} + \overline{B}) + (B + \overline{C})(A + \overline{C})$  
   (b) $(\overline{A}.\overline{B}) + (B\overline{C} + A\overline{C})$  
   (c) $(\overline{A} + \overline{B}) . (B + \overline{C}) + (\overline{A} + \overline{C})$  
   (d) $(A + B).(\overline{B} + C)(A + C)$

   answer: a — $(\overline{A} + \overline{B}) + (B + \overline{C})(A + \overline{C})$
   explanation: By De Morgan, the complement is Ā + B̄ + (B̄C + AC)' = (Ā + B̄) + (B + C̄)(Ā + C̄); option (a) gives this form.

5. **The minimum number of NAND gates required to implement $A + A\overline{B} + A\overline{B}C$ is equal to** *[nipu bhai mcq 205]*  
   (a) Zero  
   (b) 1  
   (c) 4  
   (d) 7

   answer: a — Zero
   explanation: A + AB̄ + AB̄C = A (absorption), so no gate is needed.

6. **What is the equivalent boolean expression in product-of-sums form for the Karnaugh map given in the figure below?** *[nipu bhai mcq 205]*  
   ![Karnaugh map for the product-of-sums question](images/dld-p205-q53-karnaugh-map-pos.jpg)

   (a) $B\overline{D} + \overline{B}D$  
   (b) $(B + \overline{C} + D) (\overline{B} + C + \overline{D})$  
   (c) $(B + \overline{D}) (\overline{B} + D)$  
   (d) $(B + \overline{D}) (\overline{B} + D)$

   answer: c — $(B + \overline{D}) (\overline{B} + D)$
   explanation: Grouping the 0s of the map gives (B + D̄)(B̄ + D) in product-of-sums form.

7. **Which of the following boolean algebra statements represent distributive law?** *[nipu bhai mcq 205]*  
   (a) (A + B) + C = A + (B + C)  
   (b) A (B + C) = (A .B) + (A .C)  
   (c) A .(B .C) = (A .B) . C  
   (d) None of these

   answer: b — A (B + C) = (A .B) + (A .C)
   explanation: The distributive law is A(B + C) = AB + AC.

8. **Which of the following boolean algebra statements represent commutative law?** *[nipu bhai mcq 205]*  
   (a) (A + B) + C = A(B + C)  
   (b) A .(B + C) = (A .B) + (A .C)  
   (c) A + B = B + A  
   (d) A + A = A

   answer: c — A + B = B + A
   explanation: The commutative law says the order does not matter: A + B = B + A.

9. **Which of the following logic expression is incorrect?** *[nipu bhai mcq 205], [nipu bhai mcq 750]*  
   (a) 1⊕0 = 1  
   (b) 1⊕1⊕0 = 1  
   (c) 1⊕1⊕1 = 1  
   (d) 1⊕1 = 0

   answer: b — 1⊕1⊕0 = 1
   explanation: 1 ⊕ 1 ⊕ 0 = 0 ⊕ 0 = 0, so writing it as 1 is incorrect.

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

   answer: a — 1 and 4
   explanation: Ā + AB = 0 gives A = 1, B = 0; AB = AC gives C = 0; then the third equation gives CD = 0, true for D = 0 or 1. So options 1 and 4.

11. **Which of the following expressions is not equivalent to x?** *[nipu bhai mcq 211], [nipu bhai mcq 749]*  
   (a) x NAND x  
   (b) x NOR x  
   (c) x NAND 1  
   (d) x NOR 1

   answer: d — x NOR 1
   explanation: x NAND x, x NOR x and x NAND 1 all equal x̄, but x NOR 1 is always 0 (the question means "not equivalent to x̄").

12. **To get boolean expression in the product of sum form, from a given Karnaugh map** *[nipu bhai mcq 211]*  
   (a) Don't care conditions should not be taken.  
   (b) Don't care conditions, if present, should be taken as zeroes.  
   (c) One should cover all the O's present and complement the resulting expression.  
   (d) One should cover all the 1's present and complement the resulting expression.

   answer: c — One should cover all the O's present and complement the resulting expression.
   explanation: For POS, group the 0s of the map to get the complement in SOP form, then complement it.

13. **The boolean expression AB + AB' + A'C + AC is independent of the boolean variable** *[nipu bhai mcq 211]*  
   (a) A  
   (b) B  
   (c) C  
   (d) None of these

   answer: b — B
   explanation: AB + AB̄ = A and A + ĀC + AC = A + C, so the result does not depend on B.

14. **The number of possible boolean functions that can be defined for n boolean variables over n-valued boolean algebra is** *[nipu bhai mcq 211]*  
   (a) $2^{2^n}$  
   (b) $2^{n^2}$  
   (c) $n^{2^n}$  
   (d) $n^{n^n}$

   answer: d — $n^{n^n}$
   explanation: There are nⁿ input combinations and each can map to any of n values, giving n^(nⁿ) functions.

15. **The Karnaugh map for the boolean function for boolean variables is given below where A, B, Care don't care conditions. What values of A, B C, will result in the minimal expression?** *[nipu bhai mcq 212]*  
   ![Karnaugh map with don't-care cells A, B and C](images/dld-p211-q67-karnaugh-map-dont-care.jpg)

   (a) A = B = C=1  
   (b) B = C = 1; A = 0  
   (c) A = C 1; B = 0  
   (d) A = B = 1; C = 0

   answer: d — A = B = 1; C = 0
   explanation: Choosing the don't-cares as A = B = 1 and C = 0 makes the largest groups in the map and so the smallest expression.

16. **Find odd one out:** *[nipu bhai mcq 212]*  
   1. AA = A
   2. 1 + A = 1 + $\overline{A}$
   3. A + BC = (A + B) (A + C)
   4. $\overline{A}$ + AC = A + C

   (a) 2 and 4  
   (b) 2, 3 and 4  
   (c) 1 and 4  
   (d) 4 only

   answer: d — 4 only
   explanation: Ā + AC = Ā + C, not A + C, so statement 4 is the odd (false) one.

17. **Which of the following operation is commutative but not associative?** *[nipu bhai mcq 212]*  
   (a) AND  
   (b) OR  
   (c) NAND  
   (d) XOR

   answer: c — NAND
   explanation: NAND is commutative (A NAND B = B NAND A) but (A NAND B) NAND C ≠ A NAND (B NAND C).

18. **Choose the false statement:** *[nipu bhai mcq 212]*  
   (a) The leftmost column is adjacent to the rightmost column.  
   (b) Maxterm groups may be formed by diagonal connection of cells.  
   (c) Minterm groups may be formed by vertical or horizontal connection of cells.  
   (d) Groupings may occur in the size of 2, where = 1.2.3.....n

   answer: b — Maxterm groups may be formed by diagonal connection of cells.
   explanation: K-map groups must be made of adjacent cells in rows or columns; diagonal cells cannot be grouped.

19. **Minimize expression of the expression: y = A(A + B) + B($\overline{A}$ + B) is** *[nipu bhai mcq 212]*  
   (a) $\overline{A}$ + AB  
   (b) A + $\overline{B}$  
   (c) A + B  
   (d) $A\overline{B} + \overline{A}B$

   answer: c — A + B
   explanation: A(A + B) = A and B(Ā + B) = B, so y = A + B.

20. **The function represented by the Karnaugh map given below is:** *[nipu bhai mcq 213]*  
   | BC/A | 00 | 01 | 11 | 10 |
   |---|---|---|---|---|
   | 0 | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 | 0 |

   (a) AB  
   (b) AB + BC + CA  
   (c) $\overline{B \oplus C}$  
   (d) ABC

   answer: c — $\overline{B \oplus C}$
   explanation: The 1s are where B = C (BC = 00 or 11) for both values of A, which is the XNOR of B and C.

21. **The don't care condition in K-map represented by X, the value of X is** *[nipu bhai mcq 213]*  
   (a) 0  
   (b) 0 or 1  
   (c) 1  
   (d) 0 and 1

   answer: b — 0 or 1
   explanation: A don't-care can be taken as 0 or 1, whichever gives a simpler expression.

22. **Which is odd one in K-map?** *[nipu bhai mcq 213]*  
   (a) Pairs  
   (b) Triples  
   (c) Quads  
   (d) Octets

   answer: b — Triples
   explanation: K-map groups must have 2ⁿ cells (pairs, quads, octets); a group of 3 is not allowed.

23. **When solving Boolean expression, the precedence in descending order is** *[nipu bhai mcq 213]*  
   (a) OR, AND, NOT, Parenthesis  
   (b) Parenthesis, NOT, AND, OR  
   (c) Parenthesis, OR, AND, NOT  
   (d) Parenthesis, AND, NOT, OR

   answer: b — Parenthesis, NOT, AND, OR
   explanation: Parentheses are evaluated first, then NOT, then AND, then OR.

24. **Simplify the Boolean function: f = A.B.C.D + A.C.D + A.D Which one of the following is true?** *[nipu bhai mcq 213]*  
   (a) A.D  
   (b) B.C  
   (c) A.D + C  
   (d) None of these

   answer: a — A.D
   explanation: A·D is common to all terms and absorbs them: ABCD + ACD + AD = AD.

25. **Karnaugh map is used to** *[nipu bhai mcq 213]*  
   (a) Minimize the number of flip-flops in a digital circuit  
   (b) Minimize the number of gates only in digital circuit  
   (c) Minimize the number of gates and fan in of a digital circuit  
   (d) Design gates

   answer: c — Minimize the number of gates and fan in of a digital circuit
   explanation: A K-map minimises the expression, reducing the number of gates and gate inputs.

26. **The term Product-of-sum in Boolean algebra means** *[nipu bhai mcq 215]*  
   (a) AND function of several OR functions  
   (b) OR function of several AND functions  
   (c) OR function of several OR functions  
   (d) AND function of several AND functions

   answer: a — AND function of several OR functions
   explanation: A product of sums is an AND of several OR terms.

27. **What is the Boolean expression for the following circuit** *[nipu bhai mcq 215]*  
   ![Logic circuit for the Boolean expression question](images/dld-p215-q85-logic-circuit.jpg)

   (a) F(A, B) = (A + B) (B + A')  
   (b) F(A, B) = 1 (Tautology)  
   (c) F(A, B) = A ⊙ B  
   (d) F(A, B) = A⊕B (A exclusive OR' ed with B)

   answer: c — F(A, B) = A ⊙ B
   explanation: The circuit in the figure produces 1 when A and B are equal, which is the XNOR function A ⊙ B.

28. **The logic expression for the output of the circuit shown in the figure below is:** *[nipu bhai mcq 216]*  
   ![Logic circuit whose output expression is asked](images/dld-p216-q92-logic-circuit.jpg)

   (a) $\overline{AC} + \overline{BC} + CD$  
   (b) $A\overline{C} + B\overline{C} + \overline{C}D$  
   (c) $\overline{A}\,\overline{B}C + CD$  
   (d) $\overline{AB} + \overline{BC} + \overline{CD}$

   answer: c — $\overline{A}\,\overline{B}C + CD$
   explanation: Following the gates in the figure gives the output ĀB̄C + CD.

29. **The SOP form of given function: y = $\overline{(A+\overline{B}+\overline{C}+D).(\overline{A}+B)}$ is** *[nipu bhai mcq 217]*  
   (a) y = $A\overline{B}\,\overline{C}D + \overline{A}B$  
   (b) y = $\overline{A\overline{B}\,\overline{C}D + \overline{A}B}$  
   (c) y = $\overline{A}BC\overline{D} + A\overline{B}$  
   (d) y = $\overline{A}BC\overline{D} + A\overline{B}$

   answer: d — y = $\overline{A}BC\overline{D} + A\overline{B}$
   explanation: By De Morgan, y = (A + B̄ + C̄ + D)' + (Ā + B)' = ĀBCD̄ + AB̄.

30. **The output Y for the logic circuit shown in the figure is:** *[nipu bhai mcq 218]*  
   ![Logic circuit of NOR, AND and OR gates with inputs A and B](images/dld-p218-q101-logic-circuit.jpg)

   (a) $A\overline{B}$  
   (b) $\overline{A} + \overline{B}$  
   (c) $\overline{AB}$  
   (d) A + $\overline{B}$

   answer: b — $\overline{A} + \overline{B}$
   explanation: Working through the NOR, AND and OR gates in the figure gives Ā + B̄.

31. **How many AND gates are required to realize the following expression Y = AB + BC?** *[nipu bhai mcq 229]*  
   (a) 4  
   (b) 8  
   (c) 1  
   (d) 2

   answer: d — 2
   explanation: One AND gate makes AB and another makes BC; an OR gate joins them, so 2 AND gates.

32. **Product-of-Sums expressions can be implemented using ______** *[nipu bhai mcq 231]*  
   (a) 2-level OR-AND logic circuits  
   (b) 2-level NOR logic circuits  
   (c) 2-level XOR logic circuits  
   (d) Both 2-level OR-AND and NOR logic circuits

   answer: d — Both 2-level OR-AND and NOR logic circuits
   explanation: A POS expression maps to OR gates feeding an AND gate, and the same structure can be built with NOR gates only.

33. **Don't care conditions can be used for simplifying Boolean expressions in ______** *[nipu bhai mcq 231]*  
   (a) Registers  
   (b) Terms  
   (c) K-maps  
   (d) Latches

   answer: c — K-maps
   explanation: Don't-care cells in a K-map can be used as 0 or 1 to make larger groups.

34. **A product term containing all K variables of the function in either complemented or uncomplemented form is called a ______** *[nipu bhai mcq 231]*  
   (a) Minterm  
   (b) Maxterm  
   (c) Midterm  
   (d) $\sum$ term

   answer: a — Minterm
   explanation: A minterm is a product (AND) term that contains every variable once, plain or complemented.

35. **Canonical form is a unique way of representing ______** *[nipu bhai mcq 232]*  
   (a) SOP  
   (b) Minterm  
   (c) Boolean Expressions  
   (d) POS

   answer: c — Boolean Expressions
   explanation: Canonical form (sum of minterms or product of maxterms) represents a Boolean expression in a unique way.

36. **According to the absorption law, A + A·B equals:** *[nipu bhai mcq clouditorg exam]*  
   (a) B  
   (b) A + B  
   (c) A  
   (d) A·B

   answer: c — A
   explanation: A + AB = A(1 + B) = A.

37. **The simplified expression of F(A,B,C) = Σm(1,3,5,7) is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) A  
   (b) B  
   (c) C  
   (d) A + B

   answer: c — C  
   explanation: Minterms 1, 3, 5, 7 are exactly those with C = 1.

## Number Systems & Binary Arithmetic (32)

1. **The 2's complement representation of -17 is** *[nipu bhai mcq 193]*  
   (a) 101110  
   (b) 111110  
   (c) 101111  
   (d) 110001

   answer: c — 101111
   explanation: +17 in 6 bits is 010001; inverting gives 101110 and adding 1 gives 101111.

2. **The number of 1s in the binary representation of (3× 4096 + 15×256 + 5× 16 + 3) are** *[nipu bhai mcq 194]*  
   (a) 8  
   (b) 9  
   (c) 10  
   (d) 12

   answer: c — 10
   explanation: The number is 3F53 in hex = 0011 1111 0101 0011, which has 2 + 4 + 2 + 2 = 10 ones.

3. **Zero has two representation in** *[nipu bhai mcq 194]*  
   (a) Sign magnitude  
   (b) 1's complement  
   (c) 2's complement  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)
   explanation: Sign-magnitude and 1's complement both have +0 and −0; 2's complement has only one zero.

4. **The 2's complement representation of (539)$_{10}$ in hexadecimal is** *[nipu bhai mcq 195]*  
   (a) ABE  
   (b) DBC  
   (c) DE5  
   (d) 9E7

   answer: c — DE5
   explanation: 539 = 21B (hex); its 12-bit 2's complement is 1000 − 21B = DE5 (hex).

5. **The decimal value 0.25** *[nipu bhai mcq 195]*  
   (a) Is equivalent to the binary value 0.1  
   (b) is equivalent to the binary value 0.01  
   (c) is equivalent to the binary value 0.00111  
   (d) Cannot be represented precisely in binary

   answer: b — is equivalent to the binary value 0.01
   explanation: 0.25 = 1/4 = 2⁻², which is 0.01 in binary.

6. **A half byte is known as** *[nipu bhai mcq 195]*  
   (a) Bug  
   (b) Nibble  
   (c) Data  
   (d) Bit

   answer: b — Nibble
   explanation: Four bits (half a byte) are called a nibble.

7. **The square 23 (answer in octol).** *[nipu bhai mcq 195]*  
   (a) 529  
   (b) 539  
   (c) 551  
   (d) 650

   answer: c — 551
   explanation: (23)₈ = 19, and 19² = 361 = (551)₈.

8. **If (123)$_5$ = (X3)$_Y$ then the number of possible values of x is** *[nipu bhai mcq 196]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: c — 2
   explanation: (123)₅ = 38, so x·y + 3 = 38 and x·y = 35 with x < y: (1, 35) and (5, 7) give 2 values.

9. **The binary equivalent of the decimal number 0.4375 is** *[nipu bhai mcq 196]*  
   (a) 0.0111  
   (b) 0.1011  
   (c) 0.1100  
   (d) 0.1010

   answer: a — 0.0111
   explanation: 0.4375 = 0.25 + 0.125 + 0.0625 = 2⁻² + 2⁻³ + 2⁻⁴ = 0.0111.

10. **Negative numbers can't be represented in** *[nipu bhai mcq 196]*  
   (a) Signed magnitude form  
   (b) 1's complement form  
   (c) 2's complement form  
   (d) None of these

   answer: d — None of these
   explanation: Sign-magnitude, 1's complement and 2's complement can all represent negative numbers.

11. **(10110011100011110000)$_2$ in base 32 is** *[nipu bhai mcq 196]*  
   (a) 2214716  
   (b) 1192331  
   (c) 119716  
   (d) 11142316

   answer: a — 2214716
   explanation: Grouping the bits in fives from the right: 10110 01110 00111 10000 = 22, 14, 7, 16 in base 32.

12. **(1101101.1011)$_2$ = ( )$_{10}$** *[nipu bhai mcq 197]*  
   (a) 109.6875  
   (b) 109.7865  
   (c) 109.6880  
   (d) 119.08

   answer: a — 109.6875
   explanation: 1101101 = 109 and .1011 = 0.5 + 0.125 + 0.0625 = 0.6875.

13. **The decimal number + 122 is expressed in 2's complement form as** *[nipu bhai mcq 197]*  
   (a) 01111010  
   (b) 10000101  
   (c) 01001011  
   (d) 01110010

   answer: a — 01111010
   explanation: A positive number in 2's complement is just its binary form: 122 = 01111010.

14. **The 9's complement of 33 is** *[nipu bhai mcq 197]*  
   (a) 33  
   (b) 44  
   (c) 39  
   (d) 66

   answer: d — 66
   explanation: The 9's complement subtracts each digit from 9: 99 − 33 = 66.

15. **The 10's complement of 15 is** *[nipu bhai mcq 197]*  
   (a) 85  
   (b) 65  
   (c) 45  
   (d) 25

   answer: a — 85
   explanation: The 10's complement is 100 − 15 = 85.

16. **The binary equivalent of (33)$_{10}$** *[nipu bhai mcq 197]*  
   (a) 100001  
   (b) 0010001  
   (c) 100011  
   (d) None of these

   answer: a — 100001
   explanation: 33 = 32 + 1 = 100001 in binary.

17. **1101 – 0011 = ?** *[nipu bhai mcq 198]*  
   (a) 0110  
   (b) 0101  
   (c) 1010  
   (d) 0111

   answer: c — 1010
   explanation: 13 − 3 = 10, which is 1010 in binary.

18. **The result of the addition of the binary numbers 1101.111 and 1100.010 is** *[nipu bhai mcq 198]*  
   (a) 11011.111  
   (b) 11010.111  
   (c) 11010.001  
   (d) 11011.010

   answer: c — 11010.001
   explanation: 13.875 + 12.25 = 26.125 = 11010.001 in binary.

19. **With 2's complement representation, the range of values that can be represented on the data bus of 8-bit microprocessor is given by** *[nipu bhai mcq 199]*  
   (a) –128 to +127  
   (b) –127 to +128  
   (c) –127 to +127  
   (d) –256 to +256

   answer: a — –128 to +127
   explanation: An n-bit 2's complement number ranges from −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1: −128 to +127 for 8 bits.

20. **Determine the value of x if (211)$_x$ = (152)$_8$** *[nipu bhai mcq 225]*  
   (a) –7.5  
   (b) – 6.5  
   (c) 7  
   (d) 0

   answer: c — 7
   explanation: (152)₈ = 106, so 2x² + x + 1 = 106, i.e. 2x² + x − 105 = 0, giving x = 7 or −7.5; a base must be a positive integer, so x = 7.

21. **Multiplication of (296)$_{12}$ and (57)$_{12}$ is** *[nipu bhai mcq 225]*  
   (a) 11706  
   (b) 13706  
   (c) 12706  
   (d) None of these

   answer: b — 13706
   explanation: (296)₁₂ = 402 and (57)₁₂ = 67; 402 × 67 = 26934 = (13706)₁₂.

22. **(11)$_2$ + (22)$_3$ + (44)$_5$ + (66)$_7$ is** *[nipu bhai mcq 225]*  
   (a) (55)$_6$  
   (b) (155)$_6$  
   (c) (555)$_6$  
   (d) None of these

   answer: d — None of these
   explanation: 3 + 8 + 24 + 48 = 83 = (215)₆, which is none of the given options.

23. **10th element of base-3 number system is** *[nipu bhai mcq 225]*  
   (a) 22  
   (b) 12  
   (c) 100  
   (d) None of these

   answer: c — 100
   explanation: Counting in base 3 from 0: 0, 1, 2, 10, 11, 12, 20, 21, 22, 100 — the 10th is 100.

24. **What is the Hexadecimal form of (2016) $_{10}$?** *[nipu bhai mcq 228]*  
   (a) 5A0  
   (b) 7A0  
   (c) 5E0  
   (d) 7E0

   answer: d — 7E0
   explanation: 2016 = 7 × 256 + 14 × 16 + 0 = (7E0)₁₆.

25. **When we subtract 3 from 2, the answer is------** *[nipu bhai mcq 228]*  
   (a) 0001  
   (b) 1101  
   (c) 0101  
   (d) 1111

   answer: d — 1111
   explanation: 2 − 3 = −1, which is 1111 in 4-bit 2's complement.

26. **Any signed negative binary number is recognized by its ______** *[nipu bhai mcq 231]*  
   (a) MSB  
   (b) LSB  
   (c) Byte  
   (d) Nibble

   answer: a — MSB
   explanation: In signed binary the most significant bit is the sign bit; 1 means negative.

27. **What is the binary equivalent of decimal 25?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10101  
   (b) 11010  
   (c) 10011  
   (d) 11001

   answer: d — 11001
   explanation: 25 = 16 + 8 + 1 = 11001.

28. **The IEEE 754 single-precision hexadecimal representation of 10.25 is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 41A40000  
   (b) 41240000  
   (c) 40A40000  
   (d) 41200000

   answer: b — 41240000  
   explanation: 10.25 = 1010.01b = 1.01001 x 2³; sign 0, exponent 130 (10000010), mantissa 01001... → 0x41240000.

29. **The 8-bit two's complement representation of -58 is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 11000101  
   (b) 11000110  
   (c) 00111010  
   (d) 10111010

   answer: b — 11000110  
   explanation: 58 = 00111010; invert → 11000101; add 1 → 11000110.

30. **Which of the following is the representation of a number in base-2 (binary)?** *[nipu bhai mcq 660]*  
   (a) 1011  
   (b) 347  
   (c) 89A  
   (d) 912

   answer: a — 1011  
   explanation: Binary numbers only use 0 and 1. So, 1011 is a valid binary number.

31. **The hexadecimal number 3A7 is equal to which decimal number?** *[nipu bhai mcq 763]*  
   (a) 839  
   (b) 935  
   (c) 947  
   (d) 967

   answer: b — 935  
   explanation: Hexadecimal → Decimal: 3A7 = 3 × 16² + A × 16¹ + 7 A = 10 = 3 × 256 + 10 × 16 + 7 = 768 + 160 + 7 = 935

32. **The accuracy of the floating-point number representable in two 16-bit words of a computer is approximately** *[nipu bhai mcq 716]*  
   (a) 16 digits  
   (b) 6 digits  
   (c) 9 digits  
   (d) all of them

   answer: a — 16 digits  
   explanation: The accuracy of the floating-point numbers representable in two 16-bit words of a computer is approximately 16 digits. Floating Point Numbers, Scientific Notation: has a single digit to the left of the decimal point. Computer arithmetic that supports such numbers is called Floating Point. A Single-Precision floating-point number occupies 32-bits, so there is a compromise between the size of the mantissa and the size of the exponent.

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

   answer: c — 1 1 2
   explanation: A ⊕ B = 0 means A = B; NOR = 0 holds when A = B = 1 (among the choices); ĀB = 0 holds for A = 1, B = 0; XNOR = 0 means A ≠ B.

2. **The clock signals are used in sequential logic circuits to** *[nipu bhai mcq 221]*  
   (a) Tell the time of the day  
   (b) Tell how much time has elapsed since the system was turned on  
   (c) Carry serial data signals  
   (d) Synchronize events in various parts of system

   answer: d — Synchronize events in various parts of system
   explanation: The clock gives a common timing signal so that all parts of a sequential circuit change state together.

3. **A 2 MHz signal is applied to the input of a J-K flip-flop which is operating in the "toggle' mode. The frequency of the signal at the output will be** *[nipu bhai mcq 221]*  
   (a) 1 MHz  
   (b) 2 MHz  
   (c) 4 MHz  
   (d) 8 MHz

   answer: a — 1 MHz
   explanation: In toggle mode the output changes once per clock cycle, so it has half the input frequency: 1 MHz.

4. **Which of the following circuit is called latch** *[nipu bhai mcq 221]*  
   (a) AND circuit  
   (b) NAND circuit  
   (c) Flip-flop  
   (d) ROM circuit

   answer: c — Flip-flop
   explanation: A latch is a basic flip-flop — a bistable circuit that stores one bit.

5. **T flip-flop is commonly used as** *[nipu bhai mcq 221]*  
   (a) A digital counter only  
   (b) A delay switch  
   (c) A digital counter and frequency divider  
   (d) None of these

   answer: c — A digital counter and frequency divider
   explanation: A T flip-flop toggles on each clock, dividing the frequency by 2, so it is used in counters and frequency dividers.

6. **When a J-K flip-flop is constructed from an SRflip-flop** *[nipu bhai mcq 221]*  
   (a) S JQ, R = K + JQ  
   (b) J=S, K=R  
   (c) J = stR' Q, K = S' (R + Q)  
   (d) S = JQ, R = KQ

   answer: d — S = JQ, R = KQ
   explanation: Feeding back the outputs, S = JQ̄ and R = KQ turn an SR flip-flop into a JK flip-flop (bars lost in print).

7. **The following arrangement of master-slave flip flops has the initial state of P, Q as 0, 1 (respectively). After three clock cycles the output state P, Q (respectively).** *[nipu bhai mcq 222]*  
   (a) 1,0  
   (b) 1, 1  
   (c) 0,0  
   (d) 0, 1

   answer: a — 1,0
   explanation: Tracing the master-slave flip-flops in the figure for three clock pulses from P, Q = 0, 1 ends at P, Q = 1, 0.

8. **The number of columns is a state table for a sequential circuit with 'm' flip-flops and 'n' inputs** *[nipu bhai mcq 222]*  
   (a) m + n  
   (b) m + 2n  
   (c) 2m + n  
   (d) 2m + 2n

   answer: c — 2m + n
   explanation: The state table has columns for the present state (m), the inputs (n) and the next state (m), giving 2m + n.

9. **In a positive edge triggered JK flip-flop, a low J and a low K produces** *[nipu bhai mcq 222]*  
   (a) High state  
   (b) Low state  
   (c) Toggle state  
   (d) No change

   answer: d — No change
   explanation: For JK, J = K = 0 keeps the output unchanged (no change / hold).

10. **Flip-Flop is used to store bit information** *[nipu bhai mcq 222]*  
   (a) 0  
   (b) 1  
   (c) Either 0 or 1  
   (d) None of these

   answer: c — Either 0 or 1
   explanation: A flip-flop is a bistable element that stores one bit, either 0 or 1.

11. **Preset and clear are present in clocked RS flip-flop because** *[nipu bhai mcq 223]*  
   (a) When power is switched off, the state of flip- flop is retained.  
   (b) When power is switched on, the state of flip- flop is uncertain.  
   (c) It provides initial condition to set flip-flop.  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)
   explanation: At power-on the flip-flop's state is uncertain, so preset and clear set a known starting condition.

12. **The sequential circuit contains** *[nipu bhai mcq 223]*  
   (a) Combinational circuit and memory elements  
   (b) Only combinational circuit with clock  
   (c) Gates and clock pulse  
   (d) Any of these

   answer: a — Combinational circuit and memory elements
   explanation: A sequential circuit is combinational logic plus memory elements (flip-flops) whose state is fed back.

13. **The flip-flop can be constructed using only** *[nipu bhai mcq 223]*  
   (a) AND gates  
   (b) OR gates  
   (c) Not gates  
   (d) Universal gates

   answer: d — Universal gates
   explanation: A flip-flop can be built from NAND or NOR gates only, which are the universal gates.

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

   answer: c — R = 0, S = 0
   explanation: With S = R = 0 the clocked RS flip-flop keeps its previous output.

15. **The JK flip-flop is obtained by adding** *[nipu bhai mcq 223]*  
   (a) 2 AND gate to the input of RS flip-flop.  
   (b) 2 AND gate to the input of clocked SR flip-flop with feedback of outputs of RS flip-flop  
   (c) Applying only feedback to the inputs of RS flip-flops.  
   (d) Not possible

   answer: b — 2 AND gate to the input of clocked SR flip-flop with feedback of outputs of RS flip-flop
   explanation: A JK flip-flop is a clocked SR flip-flop with two AND gates at the inputs, fed back from Q and Q̄.

16. **Which of the following problem of RS flip-flop is eliminated by JK flip-flop?** *[nipu bhai mcq 223]*  
   (a) S = R = 1  
   (b) CP = D  
   (c) R = 1, CP = 1  
   (d) R = 0, CP = 0

   answer: a — S = R = 1
   explanation: S = R = 1 is the invalid state of an RS flip-flop; in a JK flip-flop J = K = 1 makes it toggle instead.

17. **The number of states in state diagram determines** *[nipu bhai mcq 224]*  
   (a) Number of inputs  
   (b) Number of flip-flops  
   (c) Number of output  
   (d) Number of combinations of inputs

   answer: b — Number of flip-flops
   explanation: k states need ⌈log₂ k⌉ flip-flops, so the number of states fixes the number of flip-flops.

18. **A toggle operation cannot be performed using asingle** *[nipu bhai mcq 224]*  
   (a) NOR gate  
   (b) AND gate  
   (c) NAND gate  
   (d) XOR gate

   answer: b — AND gate
   explanation: NAND, NOR and XOR can each invert a signal (and so toggle), but an AND gate cannot invert.

19. **State transition table and state transition diagram form part of the design steps in** *[nipu bhai mcq 224]*  
   (a) Combinational circuits  
   (b) Amplifier circuits  
   (c) Delay circuits  
   (d) Sequential circuits

   answer: d — Sequential circuits
   explanation: State tables and state diagrams are used in designing sequential circuits.

20. **Clock signals are used in sequential logic circuits to** *[nipu bhai mcq 225]*  
   (a) Tell the time of the day  
   (b) Tell how much time has elapsed since the system was turned on  
   (c) Carry serial data signals  
   (d) Synchronize events in various parts of a system

   answer: d — Synchronize events in various parts of a system
   explanation: The clock synchronizes state changes in every part of the system.

21. **The S-R, J-K and D inputs are called ______** *[nipu bhai mcq 231]*  
   (a) Asynchronous inputs  
   (b) Synchronous inputs  
   (c) Bidirectional inputs  
   (d) Unidirectional inputs

   answer: b — Synchronous inputs
   explanation: The S-R, J-K and D inputs act only with the clock edge, so they are synchronous inputs; preset and clear are asynchronous.

22. **Flip-flops are ______** *[nipu bhai mcq 231]*  
   (a) Stable devices  
   (b) Astable devices  
   (c) Bistable devices  
   (d) Monostable devices

   answer: c — Bistable devices
   explanation: A flip-flop has two stable states, so it is bistable.

23. **Which of the following is the Universal Flip-flop?** *[nipu bhai mcq 231]*  
   (a) S-R flip-flop  
   (b) J-K flip-flop  
   (c) Master slave flip-flop  
   (d) D Flip-flop

   answer: b — J-K flip-flop
   explanation: A JK flip-flop can be set up to work as an SR, D or T flip-flop, so it is called universal.

24. **In a positive edge triggered JK flip flop, a low J and low K produces?** *[nipu bhai mcq 231]*  
   (a) High state  
   (b) Low state  
   (c) Toggle state  
   (d) No change State

   answer: d — No change State
   explanation: J = K = 0 keeps the previous state of a JK flip-flop (no change).

25. **In D flip-flop, if clock input is LOW, the D input ______** *[nipu bhai mcq 231]*  
   (a) Has no effect  
   (b) Goes high  
   (c) Goes low  
   (d) Has effect

   answer: a — Has no effect
   explanation: A D flip-flop or latch samples D only when the clock is active; with the clock LOW, D has no effect.

26. **When both inputs of SR latches are low, the latch ______** *[nipu bhai mcq 231]*  
   (a) Q output goes high  
   (b) Q' output goes high  
   (c) It remains in its previously set or reset state  
   (d) it goes to its next set or reset state

   answer: c — It remains in its previously set or reset state
   explanation: S = R = 0 is the hold condition, so the latch keeps its previous state.

27. **Why latches are called memory devices?** *[nipu bhai mcq 231]*  
   (a) It has capability to stare 8 bits of data  
   (b) It has internal memory of 4 bit  
   (c) It can store one bit of data  
   (d) It can store infinite amount of data

   answer: c — It can store one bit of data
   explanation: A latch has two stable states and can store one bit, so it is a memory element.

28. **Which gates in Digital Circuits are required to convert a NOR-based SR latch to an SR flipflop?** *[nipu bhai mcq clouditorg exam]*  
   (a) Two 2 input AND gates  
   (b) Two 3 input AND gates  
   (c) Two 2 input OR gates  
   (d) Two 3 input OR gates

   answer: a — Two 2 input AND gates
   explanation: Two 2-input AND gates combine S and R with the clock.

29. **What must be used along with synchronous control inputs to trigger a change in the flip flop?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) 1  
   (c) Clock  
   (d) Previous output

   answer: c — Clock
   explanation: Synchronous inputs only take effect on a clock pulse.

30. **What input should be given to 'S' when SR flip-flop is converted to JK flip-flop?** *[nipu bhai mcq clouditorg exam]*  
   (a) K.Q  
   (b) K.Q'  
   (c) J.Q  
   (d) J.Q'

   answer: d — J.Q'
   explanation: For the conversion S = J·Q' and R = K·Q.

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

   answer: a — 2 only
   explanation: A 2-to-1 multiplexer can make NOT, AND and OR using constants, so it can build any Boolean function.

2. **Let X and Y be the input and Z be the output of a AND gate. The value of Z is given by** *[nipu bhai mcq 203]*  
   (a) X + Y  
   (b) X .Y  
   (c) $\overline{X.Y}$  
   (d) $\overline{X}.\overline{Y}$

   answer: b — X .Y
   explanation: An AND gate's output is X · Y.

3. **A positive AND gate is also a negative** *[nipu bhai mcq 203]*  
   (a) NAND gate  
   (b) NOR gate  
   (c) AND gate  
   (d) OR gate

   answer: d — OR gate
   explanation: In negative logic the roles of 0 and 1 swap, and by De Morgan a positive-logic AND behaves as a negative-logic OR.

4. **A gate in which all inputs must be low to get a highoutput is called a/an** *[nipu bhai mcq 203]*  
   (a) Inverter  
   (b) NOR gate  
   (c) AND gate  
   (d) NAND gate

   answer: b — NOR gate
   explanation: A NOR gate gives 1 only when all inputs are 0.

5. **Logic 1 in + ve logic system is represented by** *[nipu bhai mcq 203]*  
   (a) Zero level  
   (b) Lower voltage level  
   (c) Higher voltage level  
   (d) Negative voltage

   answer: c — Higher voltage level
   explanation: In positive logic, the higher voltage level means logic 1.

6. **An AND circuit** *[nipu bhai mcq 203]*  
   (a) Is a memory CKT  
   (b) Gives an output when all input signals are present simultaneously  
   (c) Is a-ve OR gate  
   (d) Is a linear CKT

   answer: b — Gives an output when all input signals are present simultaneously
   explanation: An AND gate gives a 1 output only when all its inputs are 1 at the same time.

7. **The XOR operator is** *[nipu bhai mcq 211]*  
   (a) Commutative  
   (b) Associative  
   (c) Distributive over AND operator  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)
   explanation: A ⊕ B = B ⊕ A and (A ⊕ B) ⊕ C = A ⊕ (B ⊕ C), so XOR is commutative and associative.

8. **If one of the input to ____ gate is inverted then it becomes an INHIBITOR.** *[nipu bhai mcq 212]*  
   (a) AND  
   (b) NAND  
   (c) NOR  
   (d) XOR

   answer: a — AND
   explanation: An AND gate with one inverted input passes the other input only when the inhibit input is 0, so it acts as an inhibitor.

9. **The number of NOR gates required to implement NAND gate is** *[nipu bhai mcq 212]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 2

   answer: b — 4
   explanation: A NAND needs 3 NOR gates for the inverted inputs and the OR part plus 1 more for the final inversion: 4 NOR gates.

10. **The NAND gate is equivalent to** *[nipu bhai mcq 213]*  
   (a) Bubbled AND  
   (b) Bubbled XOR  
   (c) Bubbled OR  
   (d) None of these

   answer: c — Bubbled OR
   explanation: By De Morgan, (AB)' = Ā + B̄, which is an OR gate with bubbled (inverted) inputs.

11. **The expression Y = AB + $\overline{A}\,\overline{B}$ is represented by** *[nipu bhai mcq 213]*  
   (a) A⊙B  
   (b) $\overline{A+B}$  
   (c) $\overline{A \odot B}$  
   (d) A⊕B

   answer: a — A⊙B
   explanation: AB + ĀB̄ is 1 when A and B are equal, which is XNOR (A ⊙ B).

12. **Which one of the following sets of gates are best suited for parity checking and parity generation?** *[nipu bhai mcq 213]*  
   (a) AND, OR, NOT gates  
   (b) XOR, XNOR gates  
   (c) NOR gates  
   (d) NAND gates

   answer: b — XOR, XNOR gates
   explanation: XOR gives 1 for an odd number of 1s, so XOR/XNOR gates generate and check parity.

13. **Which of the following is not a functionally complete set?** *[nipu bhai mcq 213]*  
   (a) AND, OR  
   (b) NOR  
   (c) NAND  
   (d) AND, OR, NOT

   answer: a — AND, OR
   explanation: AND and OR cannot make NOT, so they are not functionally complete; NAND or NOR alone are.

14. **Which of the following gate will give a 0 when both of its inputs are 1?** *[nipu bhai mcq 229]*  
   (a) AND  
   (b) OR  
   (c) NAND  
   (d) EXOR

   answer: c, d — NAND; EXOR
   explanation: NAND(1, 1) = 0 and XOR(1, 1) = 0, while AND and OR give 1.

15. **The universal gate that can be used to implement any Boolean expression is ---** *[nipu bhai mcq 229]*  
   (a) NAND  
   (b) EXOR  
   (c) OR  
   (d) AND

   answer: a — NAND
   explanation: NAND is a universal gate: any Boolean function can be built from NAND gates alone.

16. **The expression of an EXOR gate is ________** *[nipu bhai mcq 229]*  
   (a) $\overline{A}B + A\overline{B}$  
   (b) $AB + \overline{A}\,\overline{B}$  
   (c) A + A.B  
   (d) $\overline{A} + \overline{B}$

   answer: a — $\overline{A}B + A\overline{B}$
   explanation: XOR is 1 when exactly one input is 1: ĀB + AB̄.

17. **The ________ gate is an OR gate followed by a NOT gate.** *[nipu bhai mcq 229]*  
   (a) NAND  
   (b) EXOR  
   (c) NOR  
   (d) EXNOR

   answer: c — NOR
   explanation: NOR = NOT(OR): an OR gate followed by an inverter.

18. **Which of the following are universal gates?** *[nipu bhai mcq clouditorg exam]*  
   (a) NAND and NOR  
   (b) AND and OR  
   (c) XOR and XNOR  
   (d) NOT and OR

   answer: a — NAND and NOR
   explanation: Any logic function can be built using only NAND or only NOR gates.

19. **Which gate is called a universal gate?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) OR  
   (b) NAND  
   (c) XOR  
   (d) AND

   answer: b — NAND  
   explanation: Any logic function can be built using only NAND gates.

20. **In which of the following gates, the output is 1, if and only if at least one input is 1?** *[nipu bhai mcq 748]*  
   (a) NOR  
   (b) AND  
   (c) OR  
   (d) NAND

   answer: c — OR  
   explanation: The OR gate outputs 1 when at least one input is 1, and 0 only when every input is 0. AND needs all inputs to be 1, while NOR and NAND are the inverted forms.

21. **What is the minimum number of two-input NAND gates used to perform the function of two input OR gate ?** *[nipu bhai mcq 748]*  
   (a) One  
   (b) Two  
   (c) Three  
   (d) four

   answer: c — Three  
   explanation: Y = A + B. This is the equation of OR gate. We require 3 NAND gates to create OR gate. We can also write After 1st NAND operation Y = (A AND B)' Y = A' + B' (Demorgan's Law) After 2nd NAND operation Y = ( A' + B')' Y = A . B (Demorgan's Law) After 3rd NAND operation Y = ( A . B )' Y = A'+ B ' (Demorgan's Law) So we need 3 NAND gates.

22. **Which of the following gates are added to the inputs of the OR gate to convert it to the NAND gate ?** *[nipu bhai mcq 749]*  
   (a) NOT  
   (b) AND  
   (c) OR  
   (d) XOR

   answer: a — NOT  
   explanation: Putting a NOT gate (an inverter) on each input of an OR gate gives ¬A + ¬B, which by De Morgan's law equals ¬(A·B) — the NAND function. So inverting the inputs of OR turns it into NAND.

23. **Which table shows the logical state of a digital circuit output for every possible combination of logical states in the inputs ?** *[nipu bhai mcq 749]*  
   (a) Function table  
   (b) Truth table  
   (c) Routing table  
   (d) ASCII table

   answer: b — Truth table  
   explanation: A truth table lists every possible combination of input logic levels together with the resulting output, so it fully describes the behaviour of a digital circuit.

24. **The output of NOR gate is** *[nipu bhai mcq 749]*  
   (a) High if all of its inputs are high  
   (b) Low if all of its inputs are low  
   (c) High if all of its inputs are low  
   (d) High if only of its inputs is low

   answer: c — High if all of its inputs are low  
   explanation: A NOR gate is an OR followed by an inverter, so its output is high only when every input is low. If any input is high, the output is low.

## Counters & Shift Registers (19)

1. **A n stage ripple counter can count up to** *[nipu bhai mcq 221]*  
   (a) 2$^n$  
   (b) 2$^n$ – 1  
   (c) n  
   (d) 2$^{n-1}$

   answer: b — 2$^n$ – 1
   explanation: n flip-flops give 2ⁿ states, counting from 0 up to 2ⁿ − 1.

2. **Register is a** *[nipu bhai mcq 221]*  
   (a) Set of capacitor used to register input instructions in a digital computer.  
   (b) Set to paper tapes and cards put in a file.  
   (c) Temporary storage unit within the CPU having dedicated or general purpose use.  
   (d) Part of the auxiliary memory.

   answer: c — Temporary storage unit within the CPU having dedicated or general purpose use.
   explanation: A register is a small, fast storage unit inside the CPU, used for general or dedicated purposes.

3. **If in a shift resistor Q, is fed back to input the resulting counter is** *[nipu bhai mcq 221]*  
   (a) Twisted ring with N 1 scale  
   (b) Ring counter with N1 scale  
   (c) Twisted ring with 2 N 1 scale  
   (d) Ring counter with 2 N 1 scale

   answer: c — Twisted ring with 2 N 1 scale
   explanation: Feeding Q̄ of the last stage back to the input makes a twisted-ring (Johnson) counter with 2N states.

4. **A switch-tail ring counter is made by using asingle DFF. The resulting circuit is** *[nipu bhai mcq 222]*  
   (a) SR flip-flop  
   (b) JK flip-flop  
   (c) D-flip-flop  
   (d) T-flip-flop

   answer: d — T-flip-flop
   explanation: A single D flip-flop with Q̄ fed back to D toggles on each clock, which is how a T flip-flop works.

5. **A pulse train can be delayed by a finite number periods using of clock** *[nipu bhai mcq 222]*  
   (a) A serial - in serial-out shift register  
   (b) A serial - in parallel-out shift register  
   (c) A parallel-in serial-out shift register  
   (d) A serial in parallel-out shift register

   answer: a — A serial - in serial-out shift register
   explanation: A SISO shift register delays the data by n clock periods, where n is the number of stages.

6. **For the initial state of 000, the function performed by the arrangement of the J-K flip-flop in the given figure is** *[nipu bhai mcq 222]*  
   ![Three J-K flip-flops connected in a ring with a common clock](images/dld-p222-q4-jk-flip-flop-ring-arrangement.jpg)

   (a) Shift Register  
   (b) Mod-3 Counter  
   (c) Mod-6 Counter  
   (d) Mod-2 Counter

   answer: c — Mod-6 Counter
   explanation: Tracing the J-K ring in the figure from 000 goes through six distinct states before repeating, so it is a mod-6 counter.

7. **A register is** *[nipu bhai mcq 223]*  
   (a) Individual memory unit  
   (b) Storage device  
   (c) Composed of flip-flop  
   (d) Used to store 1-bit value

   answer: c — Composed of flip-flop
   explanation: A register is a group of flip-flops, each storing one bit.

8. **The data entered in serial form is called** *[nipu bhai mcq 223]*  
   (a) Serial data  
   (b) Sequential data  
   (c) Spatial code  
   (d) Temporal code

   answer: d — Temporal code
   explanation: Data sent one bit at a time over time is called temporal code.

9. **The data entered in parallel form to registers is called** *[nipu bhai mcq 223]*  
   (a) Spatial code  
   (b) Temporal code  
   (c) Parallel code  
   (d) None of these

   answer: a — Spatial code
   explanation: Data loaded in parallel, with all bits at once in space, is called spatial code.

10. **Which one is not a type of shift register?** *[nipu bhai mcq 224]*  
   (a) Bidirectional  
   (b) Unidirectional  
   (c) Left shift  
   (d) Right shift

   answer: b — Unidirectional
   explanation: Shift registers are classed as left shift, right shift and bidirectional; this book does not list "unidirectional" as a type.

11. **In a ripple counter using edge-triggered JK flip- flops, the pulse input is applied to the** *[nipu bhai mcq 224]*  
   (a) Clock input of all flip-flops  
   (b) Clock input of one flip-flops  
   (c) J and K input of one flip-flop  
   (d) J and K input of all flip-flops

   answer: b — Clock input of one flip-flops
   explanation: In a ripple counter only the first flip-flop gets the external clock; each later stage is clocked by the previous output.

12. **Ring shift and Johnson counters are ______** *[nipu bhai mcq 230]*  
   (a) Synchronous counters  
   (b) Asynchronous counters  
   (c) True binary counters  
   (d) Synchronous and true binary counters

   answer: a — Synchronous counters
   explanation: Ring and Johnson counters share one clock across all flip-flops, so they are synchronous (but not true binary counters).

13. **Ripple counters are also called ______** *[nipu bhai mcq 230]*  
   (a) SSI counters  
   (b) Asynchronous counters  
   (c) Synchronous counters  
   (d) VLSI counters

   answer: b — Asynchronous counters
   explanation: In a ripple counter the clock ripples from stage to stage, so it is asynchronous.

14. **The main difference between a register and a counter is ______** *[nipu bhai mcq 230]*  
   (a) A register has no specific sequence of states  
   (b) A counter has no specific sequence of states  
   (c) A register has capability to store one bit of information but counter has n-bit  
   (d) A register counts data

   answer: a — A register has no specific sequence of states
   explanation: A counter moves through a fixed sequence of states; a register only stores data, with no set sequence.

15. **A register that is used to store binary information is called ______** *[nipu bhai mcq 230]*  
   (a) Data register  
   (b) Binary register  
   (c) Shift register  
   (d) D Register

   answer: b — Binary register
   explanation: A group of flip-flops that stores 0s and 1s is called a binary register.

16. **In serial shifting method, data shifting occurs ______** *[nipu bhai mcq 230]*  
   (a) One bit at a time  
   (b) simultaneously  
   (c) Two bit at a time  
   (d) Four bit at a time

   answer: a — One bit at a time
   explanation: In serial shifting, data moves one bit per clock pulse.

17. **MOD-16 counter requires ______ no. of states.** *[nipu bhai mcq 231]*  
   (a) 8  
   (b) 4  
   (c) 16  
   (d) 32

   answer: c — 16
   explanation: A MOD-N counter has N states, so MOD-16 has 16.

18. **High speed counter is ______** *[nipu bhai mcq 231]*  
   (a) Ring counter  
   (b) Ripple counter  
   (c) Synchronous counter  
   (d) Asynchronous counter

   answer: c — Synchronous counter
   explanation: In a synchronous counter all flip-flops clock together with no ripple delay, so it is faster.

19. **How many flip-flops are needed to build a mod-16 counter?** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 3  
   (c) 16  
   (d) 4

   answer: d — 4
   explanation: 2^4 = 16, so 4 flip-flops are required.

## Logic Families & Digital ICs (16)

1. **The time required for a pulse to change from 10% to 99% percent of its maximum value is defined as** *[nipu bhai mcq 221], [nipu bhai mcq 748]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Operating speed

   answer: a — Rise time
   explanation: The time to rise from a low percentage to a high percentage of the maximum (usually 10%–90%) is the rise time.

2. **The time required for a gate or inverter to change its state is defined as** *[nipu bhai mcq 224]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

   answer: c — Propagation time
   explanation: The delay between an input change and the resulting output change of a gate is the propagation delay.

3. **Which of the following is the first integrated logic family?** *[nipu bhai mcq 224]*  
   (a) RTL  
   (b) DTL  
   (c) TTL  
   (d) MOS

   answer: a — RTL
   explanation: RTL (Resistor-Transistor Logic) was the first integrated logic family.

4. **The main advantages of CMOS as compared to TTL are** *[nipu bhai mcq 224]*  
   (a) Lower power consumption and better noise margins.  
   (b) Lower power consumption with low fan-out.  
   (c) Higher speed operation with low power consumption.  
   (d) Higher power consumption with high fan-out.

   answer: a — Lower power consumption and better noise margins.
   explanation: CMOS uses very little static power and has better noise margins than TTL.

5. **Standard TTL has a multiple emitter input transistor and a...output** *[nipu bhai mcq 224]*  
   (a) Totem-pole  
   (b) Chip  
   (c) Bipolar  
   (d) Loading-point

   answer: a — Totem-pole
   explanation: Standard TTL has a multi-emitter input transistor and a totem-pole output.

6. **In standard TTL, the 'totem pole' stage refers to** *[nipu bhai mcq 225]*  
   (a) The multi-emitter input stage  
   (b) The phase splitter  
   (c) The output buffer  
   (d) Open collector output stage

   answer: c — The output buffer
   explanation: The totem-pole is the output stage (output buffer) of TTL.

7. **What is a transceiver circuit?** *[nipu bhai mcq 230]*  
   (a) A buffer that transfers data from input to output  
   (b) A buffer that transfers data from output to input  
   (c) A buffer that can operate in both directions  
   (d) A buffer that can operate in one direction

   answer: c — A buffer that can operate in both directions
   explanation: A transceiver is a bidirectional buffer that transfers data in both directions.

8. **What is the function of a buffer circuit?** *[nipu bhai mcq 230]*  
   (a) To provide an output that is inverted from that on the input  
   (b) To provide an output that is equal to its input  
   (c) To clean up the input  
   (d) To clean up the output

   answer: b — To provide an output that is equal to its input
   explanation: A buffer passes its input unchanged (non-inverting) and provides drive current or isolation.

9. **A multivibrator is an electronic circuit used to implement ______** *[nipu bhai mcq 230]*  
   (a) Oscillator  
   (b) Timer  
   (c) Flip-flop  
   (d) All of the Mentioned

   answer: d — All of the Mentioned
   explanation: Multivibrators are used to build oscillators (astable), timers (monostable) and flip-flops (bistable).

10. **In an astable multivibrator, the amplifying elements are ______** *[nipu bhai mcq 230]*  
   (a) FET  
   (b) JFET  
   (c) OP-AMP  
   (d) All of the Mentioned

   answer: d — All of the Mentioned
   explanation: An astable multivibrator can be built with BJTs, FETs, JFETs or op-amps as the amplifying elements.

11. **Which of the following logic families has the highest maximum clock frequency?** *[nipu bhai mcq 230]*  
   (a) S-TTL  
   (b) AS-TTL  
   (c) HS-TTL  
   (d) HCMOS

   answer: b — AS-TTL
   explanation: Advanced Schottky TTL (AS-TTL) has the highest maximum clock frequency among these (about 200 MHz).

12. **The time required for a gate or inverter to change its state is called ______** *[nipu bhai mcq 231], [nipu bhai mcq 748]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

   answer: c — Propagation time
   explanation: The time a gate takes to change state after an input change is the propagation time.

13. **MSI stands for** *[nipu bhai mcq 716]*  
   (a) Medium Scale Integrated Circuits  
   (b) Medium System Integrated Circuits  
   (c) Medium Scale Intelligent Circuit  
   (d) Medium System Intelligent Circuit

   answer: b — Medium System Integrated Circuits  
   explanation: Medium-scale integration is the process of embedding hundreds of transistors in one integrated circuit or microchip.

14. **Which of the following statements is wrong ?** *[nipu bhai mcq 748]*  
   (a) Propagation delay is the time required for a gate to change its state  
   (b) Noise immunity is the amount of noise which can be applied to the input of a gate without causing the gate to change state  
   (c) Fan-in of a gate is always equal to fan-out of the same gate  
   (d) Operating speed is the maximum frequency at which digital data can be applied to a gate

   answer: c — Fan-in of a gate is always equal to fan-out of the same gate  
   explanation: Fan-in and fan-out are different things — fan-in is the number of inputs a gate accepts, fan-out is the number of gate inputs its output can drive — so saying they are always equal is wrong. The other three statements are correct definitions.

15. **Extremely low power dissipation and low cost per gate can be achieved in:** *[nipu bhai mcq 750]*  
   (a) MOS ICs  
   (b) C MOS ICs  
   (c) TTL ICs  
   (d) ECL ICs

   answer: b — C MOS ICs  
   explanation: CMOS ICs draw almost no current when they are not switching, so their power dissipation is extremely low, and they pack densely, which keeps the cost per gate low. TTL and especially ECL consume far more power.

16. **As integrated circuit is** *[nipu bhai mcq 713], [nipu bhai mcq 718]*  
   (a) a complicated circuit  
   (b) an integrating device  
   (c) much costlier than a single transistor  
   (d) fabricated on a tiny silicon chip

   answer: d — fabricated on a tiny silicon chip  
   explanation: An integrated circuit or monolithic integrated circuit (also referred to as an IC, a chip, or a microchip) is a set of electronic circuits on one small flat piece (or "chip") of semiconductor material that is normally silicon. ICs have two main advantages over discrete circuits: cost and performance.

## Binary Codes (BCD, Gray, Excess-3) (14)

1. **Which of the following code is a weighted code?** *[nipu bhai mcq 195]*  
   (a) Gray  
   (b) Excess-3  
   (c) Shift counter  
   (d) 5211

   answer: d — 5211
   explanation: In 5211 each bit position has a weight (5, 2, 1, 1); Gray and Excess-3 are not weighted.

2. **Which of the following 4 bit combination are invalid in the BCD code?** *[nipu bhai mcq 195]*  
   (a) 0010  
   (b) 0101  
   (c) 110  
   (d) 1100

   answer: d — 1100
   explanation: BCD uses only 0000–1001; 1010–1111 (including 1100) are invalid.

3. **In BCD code, each decimal digit is represented by** *[nipu bhai mcq 195]*  
   (a) 3 bits  
   (b) 4 bits  
   (c) 5 bits  
   (d) 8 bits

   answer: b — 4 bits
   explanation: In BCD each decimal digit is written with 4 bits.

4. **The BCD equivalent of decimal number 29 is** *[nipu bhai mcq 196]*  
   (a) 0010 1001  
   (b) 0011 1001  
   (c) 1010 1001  
   (d) 1110 1001

   answer: a — 0010 1001
   explanation: 2 = 0010 and 9 = 1001, so 29 = 0010 1001.

5. **BCD is mainly used in** *[nipu bhai mcq 196]*  
   (a) Microprocessors  
   (b) Floating-point operations  
   (c) Digital displays  
   (d) Memory addressing

   answer: c — Digital displays
   explanation: BCD is used in digital displays (seven-segment), calculators and clocks, where decimal digits are shown.

6. **The code which uses 7 bits to represent characters** *[nipu bhai mcq 196]*  
   (a) ASCII  
   (b) BCD  
   (c) EBCDIC  
   (d) GRAY

   answer: a — ASCII
   explanation: ASCII is a 7-bit code (128 characters).

7. **The equivalent binary code of BCD number10011000 is** *[nipu bhai mcq 197]*  
   (a) 01001100  
   (b) 10001001  
   (c) 0011101  
   (d) 1100010

   answer: d — 1100010
   explanation: BCD 1001 1000 = 98 in decimal, and 98 = 1100010 in binary.

8. **The Gray code of binary 10110 is equivalent to** *[nipu bhai mcq 198]*  
   (a) 01001  
   (b) 10111  
   (c) 11101  
   (d) 11011

   answer: c — 11101
   explanation: The first Gray bit is the MSB (1); then XOR adjacent bits: 1⊕0 = 1, 0⊕1 = 1, 1⊕1 = 0, 1⊕0 = 1, giving 11101.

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

   answer: d — 3 2 1
   explanation: A⊕B = 0 → A = B (2); (A + B)' = 0 → here A = B = 1 (3); ĀB = 0 → A = 1, B = 0 (4); A⊙B = 0 → A ≠ B (1). So 2, 3, 4, 1.

10. **The quantity 837 in excess-3 BCD code would be represented as** *[nipu bhai mcq 216]*  
   (a) 10010011 0111  
   (b) 1000 0001 1001  
   (c) 1011 0110 1010  
   (d) 1000 0011 0111

   answer: c — 1011 0110 1010
   explanation: Add 3 to each digit: 8 + 3 = 1011, 3 + 3 = 0110, 7 + 3 = 1010.

11. **Which of the following is termed as minimum error code?** *[nipu bhai mcq 217]*  
   (a) Binary code  
   (b) Gray code  
   (c) Excess 3 code  
   (d) Octal code

   answer: b — Gray code
   explanation: Consecutive Gray code values differ in only one bit, so errors are minimal; it is called a minimum-error code.

12. **The addition of two decimal digits in BCD can be done through ______** *[nipu bhai mcq 230]*  
   (a) BCD adder  
   (b) Full adder  
   (c) Ripple carry adder  
   (d) Carry look ahead

   answer: a — BCD adder
   explanation: A BCD adder adds two BCD digits and corrects the result (adds 6 when it exceeds 9).

13. **Which of the following code used in present day computing was developed by IBM Corporation?** *[nipu bhai mcq 714]*  
   (a) ASCII  
   (b) Hollerith Code  
   (c) Baudot Code  
   (d) EBCDIC Code

   answer: d — EBCDIC Code  
   explanation: Extended binary coded decimal interchange code (EBCDIC) is an 8-bit binary code for numeric and alphanumeric characters. It was developed and used by IBM. It is a coding representation in which symbols, letters and numbers are presented in binary language.

14. **EBCDIC stands for** *[nipu bhai mcq 717]*  
   (a) Extended Binary Coded Decimal Interchange Code  
   (b) Extended Bit Code Decimal Interchange Code  
   (c) Extended Bit Case Decimal Interchange Code  
   (d) Extended Binary Case Decimal Interchange Code

   answer: a — Extended Binary Coded Decimal Interchange Code  
   explanation: EBCDIC stands for Extended Binary Coded Decimal Interchange Code. It is the 8-bit character code IBM developed for its mainframes, an alternative to ASCII.

## Combinational Circuits (MUX, Decoder) (14)

1. **A multiplexer is also known as** *[nipu bhai mcq 216]*  
   (a) Coder  
   (b) Decoder  
   (c) Data selector  
   (d) Multivibrator

   answer: c — Data selector
   explanation: A multiplexer selects one of several inputs, so it is called a data selector.

2. **For a n -to -m line decoder which is true?** *[nipu bhai mcq 217]*  
   (a) m < 2$^n$  
   (b) m > 2$^n$  
   (c) m ≤ 2$^n$  
   (d) m ≥ 2$^n$

   answer: c — m ≤ 2$^n$
   explanation: An n-input decoder can have at most 2ⁿ outputs, so m ≤ 2ⁿ.

3. **In a n-to-m line decoder, the m and n represent the number of** *[nipu bhai mcq 217]*  
   (a) Input lines and output lines respectively  
   (b) Output lines and input lines respectively  
   (c) Number of gates and output lines respectively  
   (d) None of these

   answer: b — Output lines and input lines respectively
   explanation: In an n-to-m line decoder, n is the number of input lines and m the number of output lines.

4. **The reverse operation of decoder is** *[nipu bhai mcq 217]*  
   (a) Demultiplexer  
   (b) Encoder  
   (c) Converter  
   (d) None of these

   answer: b — Encoder
   explanation: An encoder does the reverse of a decoder.

5. **Which statement is true for multiplexer?** *[nipu bhai mcq 217]*  
   (a) Number of input lines equals to number of outputs lines.  
   (b) Number of input lines less than number of output lines.  
   (c) Number of input lines greater than the number of output lines.  
   (d) Any number of input and output lines.

   answer: c — Number of input lines greater than the number of output lines.
   explanation: A MUX has 2ⁿ inputs and 1 output, so it has more inputs than outputs.

6. **In multiplexer, the number of input lines depends on** *[nipu bhai mcq 217]*  
   (a) The number of output lines  
   (b) The number of selector lines  
   (c) The number of gates  
   (d) None of these

   answer: b — The number of selector lines
   explanation: n selector lines can select 2ⁿ inputs, so the number of inputs depends on the selector lines.

7. **The dynamic hazard problem occurs in** *[nipu bhai mcq 222]*  
   (a) Combinational circuit alone  
   (b) Sequential circuit only  
   (c) Both (a) and (b)  
   (d) None of these

   answer: a — Combinational circuit alone
   explanation: In this book, hazards (static or dynamic) are discussed as a problem of combinational circuits caused by unequal path delays.

8. **A PLA can be used** *[nipu bhai mcq 225]*  
   (a) As a microprocessor  
   (b) As a dynamic memory  
   (c) To realise a sequential logic  
   (d) To realise a combinational logic

   answer: d — To realise a combinational logic
   explanation: A PLA (programmable AND-OR array) realizes combinational logic in SOP form.

9. **A demultiplexer is used to** *[nipu bhai mcq 749]*  
   (a) Route the data from single input to one of many outputs  
   (b) Perform serial to parallel conversion  
   (c) Both (a) & (b)  
   (d) Select data from several inputs and route it to single output

   answer: c — Both (a) & (b)  
   explanation: In the demultiplexer, inputs are inserted serially and then it gives multiple outputs which are in parallel form.

10. **The digital multiplexer is basically a combination logic circuit to perform the operation** *[nipu bhai mcq 749]*  
   (a) AND-AND  
   (b) OR-OR  
   (c) AND-OR  
   (d) OR-AND

   answer: c — AND-OR  
   explanation: The equation for digital multiplexer includes AND and OR operations . For example AB+CD. So here firstly we have to solve AND operation then OR operation. Option is 'C'.

11. **The function of a multiplexer is** *[nipu bhai mcq 749]*  
   (a) to decode information  
   (b) to select 1 out of N input data sources and to transmit it to single channel  
   (c) to transit data on N lines  
   (d) to perform serial to parallel conversion

   answer: b — to select 1 out of N input data sources and to transmit it to single channel  
   explanation: A multiplexer selects one of N input data lines, chosen by its select lines, and passes it to the single output — it is a data selector. The reverse operation, one input to N outputs, is a demultiplexer.

12. **A combinational logic circuit which generates a particular binary word or number is** *[nipu bhai mcq 750]*  
   (a) Decoder  
   (b) Multiplexer  
   (c) Encoder  
   (d) Demultiplexer

   answer: a — Decoder  
   explanation: A decoder takes a coded input and activates the one output line that corresponds to it, so it generates a particular binary word or number. An encoder works the other way, turning an active line into a code.

13. **If four 4 input multiplexers drive a 4 input multiplexer, we get a:** *[nipu bhai mcq 750]*  
   (a) 16 input MUX  
   (b) 8 input MUX  
   (c) 4 input MUX  
   (d) 2 input MUX

   answer: a — 16 input MUX  
   explanation: Each of the four 4-input multiplexers selects one of 4 inputs, giving 4 × 4 = 16 data inputs in all, and the final 4-input multiplexer picks which of those four outputs is passed on. Together they behave as one 16-input multiplexer.

14. **A combinational circuit is one in which the output depends on the** *[nipu bhai mcq 749]*  
   (a) input combination at the time  
   (b) input combination and the previous output  
   (c) input combination at that time and the previous input combination  
   (d) present output and the previous output

   answer: a — input combination at the time  
   explanation: In a combinational circuit the output at any moment is decided entirely by the input combination present at that moment — there is no memory of earlier inputs or outputs. Circuits that remember are sequential.

## Adders & Arithmetic Circuits (12)

1. **Half-adder is also known as** *[nipu bhai mcq 216]*  
   (a) AND gate  
   (b) NAND gate  
   (c) NOR gate  
   (d) EX-OR gate

   answer: d — EX-OR gate
   explanation: A half adder's sum is A ⊕ B, so this book calls it an EX-OR gate (the carry comes from an AND gate).

2. **A comparison between serial and parallel adder reveals that serial adder** *[nipu bhai mcq 216]*  
   (a) Is slower  
   (b) Is faster  
   (c) Operates at the same speed as parallel adder  
   (d) Is more complicate

   answer: a — Is slower
   explanation: A serial adder adds one bit per clock pulse, so it is slower than a parallel adder.

3. **How many full adders are needed to construct an m-bit parallel adder** *[nipu bhai mcq 216]*  
   (a) m/2  
   (b) m  
   (c) m-1  
   (d) m + 1

   answer: b — m
   explanation: An m-bit parallel adder needs one full adder per bit, so m full adders (the first one with carry-in 0).

4. **Full adder forms:** *[nipu bhai mcq 217]*  
   (a) The sum of two bits and a previous carry  
   (b) The sum of two binary values of 4-bit  
   (c) The sum of two decimal values  
   (d) The sum of two octal values with carry

   answer: a — The sum of two bits and a previous carry
   explanation: A full adder adds two bits and a previous carry (3 inputs) and gives a sum and a carry.

5. **How many full adders are required to construct an m-bit parallel adder?** *[nipu bhai mcq 231]*  
   (a) m/2  
   (b) m  
   (c) m-1  
   (d) m+1

   answer: c — m-1
   explanation: The first stage has no carry-in, so it can be a half adder; this book counts m − 1 full adders (plus one half adder).

6. **Which of the following will give the sum of full adders as output?** *[nipu bhai mcq 231]*  
   (a) Three point major circuit  
   (b) Three bit parity checker  
   (c) Three bit comparator  
   (d) Three bit counter

   answer: b — Three bit parity checker
   explanation: A full adder's sum is A ⊕ B ⊕ C, which is 1 for an odd number of 1s — the same output as a 3-bit parity checker.

7. **What distinguishes the look-ahead-carry adder?** *[nipu bhai mcq 232]*  
   (a) It is slower than the ripple-carry adder  
   (b) It is easier to implement logically than a full adder  
   (c) It is faster than a ripple-carry adder  
   (d) It requires advance knowledge of the final answer

   answer: c — It is faster than a ripple-carry adder
   explanation: A carry look-ahead adder computes the carries directly from the inputs, so it is faster than a ripple-carry adder.

8. **Carry look ahead logic uses the concepts of ______** *[nipu bhai mcq 232]*  
   (a) Inverting the inputs  
   (b) Complementing the outputs  
   (c) Generating and propagating carries  
   (d) Ripple factor

   answer: c — Generating and propagating carries
   explanation: CLA uses the generate (Gᵢ = AᵢBᵢ) and propagate (Pᵢ = Aᵢ ⊕ Bᵢ) carry signals.

9. **In a half adder, the SUM output is given by:** *[nipu bhai mcq clouditorg exam]*  
   (a) NAND of the two inputs  
   (b) AND of the two inputs  
   (c) OR of the two inputs  
   (d) XOR of the two inputs

   answer: d — XOR of the two inputs
   explanation: Sum = A ⊕ B and Carry = A · B.

10. **Parallel adders are** *[nipu bhai mcq 749]*  
   (a) combinational logic circuits  
   (b) sequential logic circuits  
   (c) both (a) and (b)  
   (d) None of these

   answer: a — combinational logic circuits  
   explanation: A parallel adder is built only from full adders whose outputs depend on the current inputs, with no memory elements, so it is a combinational logic circuit. Sequential circuits are the ones that use flip-flops and remember past inputs.

11. **The number of full and half-adders required to add 16-bit numbers is** *[nipu bhai mcq 748]*  
   (a) 8 half-adders, 8 full-adders  
   (b) 1 half-adder, 15 full-adders  
   (c) 16 half-adders, 0 full-adders  
   (d) 4 half-adders, 12 full-adders

   answer: b — 1 half-adder, 15 full-adders  
   explanation: The one half-adder can add the least significant bit of the two numbers. Full adders are required to add the remaining 15 bits as they all involve adding carries.

12. **Adders** *[nipu bhai mcq 750]*  
   (a) adds 2 bits  
   (b) is called so because a full adder involves two half-adders  
   (c) needs two input and generates two output  
   (d) All

   answer: d — All  
   explanation: All the statements fit adders: a half adder adds two bits, a full adder adds three bits (including the carry in) and produces two outputs, sum and carry. Hence “all” is the keyed answer.

## Digital Logic & Number Systems (6)

1. **Digital systems are the systems which** *[nipu bhai mcq 193]*  
   (a) Deal with digital information in the external world  
   (b) Use analog signals  
   (c) Manipulate information  
   (d) Handle information in digital form internally

   answer: d — Handle information in digital form internally
   explanation: Digital systems handle information internally in digital (discrete) form.

2. **Analog systems are different from digital systems because** *[nipu bhai mcq 193]*  
   (a) They use transistors  
   (b) They handle information in analog form  
   (c) They handle information in digital form  
   (d) They are slow

   answer: b — They handle information in analog form
   explanation: Analog systems handle information in analog (continuous) form, while digital systems use discrete form.

3. **Why are digital circuits easier to design than analog circuits?** *[nipu bhai mcq 193]*  
   (a) They do not control electricity precisely over a wide range.  
   (b) They are made in the form of ICs.  
   (c) All elements of digital circuits are from the same family.  
   (d) They are smaller in size.

   answer: a — They do not control electricity precisely over a wide range.
   explanation: Digital circuits only need to tell HIGH from LOW, not control electricity precisely over a wide range, so they are easier to design.

4. **A digital gate can respond to an input signal in** *[nipu bhai mcq 193]*  
   (a) About a second  
   (b) About a hundredth of a second  
   (c) A few billionth of a second  
   (d) milliseconds

   answer: c — A few billionth of a second
   explanation: Digital gates switch in nanoseconds, a few billionths of a second.

5. **Analog methods are not used for handling extremely precise information because** *[nipu bhai mcq 193]*  
   (a) Precise information always involves numbers which are inherently digital.  
   (b) There are limits to how closely an analog signal can reproduce the information.  
   (c) Analog information never need to be precise.  
   (d) They are very expensive.

   answer: b — There are limits to how closely an analog signal can reproduce the information.
   explanation: Noise and drift limit how closely an analog signal can reproduce information, so analog methods are not used where high precision is needed.

6. **A digital system consists of ____ types of circuits.** *[nipu bhai mcq 210]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: a — 2
   explanation: Digital circuits are of two types: combinational and sequential.
