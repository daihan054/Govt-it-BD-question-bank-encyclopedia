<!-- TOC START -->
**Table of Contents** — 10 subtopics · 203 questions

MCQ **practice questions** for **Digital Logic Design (DLD)** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Boolean Algebra & Simplification (37)](#boolean-algebra--simplification-37)
- [Number Systems & Binary Arithmetic (31)](#number-systems--binary-arithmetic-31)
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (A + B)(A + C).** This is the second distributive law of Boolean algebra: OR distributes over AND.

   In ordinary algebra only multiplication spreads over addition. In Boolean algebra both work. *AND* (written as a dot) spreads over *OR* (written as +), and OR also spreads over AND. You can check the second one by expanding the right side:

   $(A + B)(A + C) = AA + AC + AB + BC = A + AC + AB + BC = A(1 + C + B) + BC = A + BC$

   Here we used $AA = A$ (idempotent law) and $1 + X = 1$.

   Why the other options are wrong:
   - (a) (A·B)(A + C) = AB, which is 0 when A = 1 and B = 0, but A + BC = 1 there.
   - (c) (A + B)(A·C) = AC, again wrong for A = 1, C = 0.
   - (d) Wrong, because (b) is correct.

   **Remember for the exam**

   | Law | AND form | OR form |
   |---|---|---|
   | Distributive | A(B + C) = AB + AC | A + BC = (A + B)(A + C) |
   | Absorption | A(A + B) = A | A + AB = A |
   | Idempotent | AA = A | A + A = A |
   | Redundancy | A(Ā + B) = AB | A + ĀB = A + B |

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2 3 4 1.** Check each condition with the truth table of its gate.

   - **A. $A \oplus B = 0$** — XOR (exclusive OR) gives 1 only when the inputs are different. So XOR = 0 means the inputs are the same: **A = B (2)**.
   - **B. $\overline{A+B} = 0$** — this is NOR. NOR is 1 only when both inputs are 0. So NOR = 0 when at least one input is 1. Among the list, the case that fits and is not already used is **A = 1 and B = 1 (3)**.
   - **C. $\overline{A}B = 0$** — this product is 1 only for A = 0, B = 1. Any other pair makes it 0, so **A = 1 and B = 0 (4)** works.
   - **D. $A \odot B = 0$** — XNOR (equivalence) is 1 when inputs are equal, so XNOR = 0 means **A ≠ B (1)**.

   So the code is A-2, B-3, C-4, D-1, which is option (b).

   Why the other options are wrong:
   - (a) Puts A with "A ≠ B", but XOR = 0 means the inputs are equal.
   - (c) Uses item 3 twice and also starts with A-1.
   - (d) Matches C with "A ≠ B"; but A = 0, B = 1 is unequal and gives ĀB = 1, so that is wrong.

   **Remember for the exam**

   | Gate | Output is 1 when |
   |---|---|
   | XOR (A ⊕ B) | inputs are different |
   | XNOR (A ⊙ B) | inputs are equal |
   | NOR | all inputs are 0 |
   | NAND | at least one input is 0 |
   - XNOR is the complement of XOR: $A \odot B = \overline{A \oplus B} = AB + \overline{A}\,\overline{B}$.

   </blockquote>
   </details>

3. **The minimum Boolean expression for the following circuit is:** *[nipu bhai mcq 204]*  
   (a) AB + AC + BC  
   (b) A + BC  
   (c) A + B  
   (d) A + B + C

   answer: a — AB + AC + BC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) AB + AC + BC.** The circuit is the three-input *majority function*: its output is 1 when at least two of A, B, C are 1.

   This question comes from ISRO CS 2016. The figure is a network of switches. Current reaches the output through three parallel paths. A path in series means AND, and switches in parallel mean OR:

   - Path 1: A in series with (B parallel C) → $A(B + C)$
   - Path 2: A in series with B → $AB$
   - Path 3: (A parallel B) in series with C → $(A + B)C$

   Add the paths and simplify:

   $A(B + C) + AB + (A + B)C = AB + AC + AB + AC + BC = AB + AC + BC$

   Repeated terms collapse because $X + X = X$. None of the three terms can be removed, so this is the minimum form.

   Why the other options are wrong:
   - (b) A + BC is 1 when only A = 1, but one input alone cannot close any path.
   - (c) A + B is also 1 for A = 1 alone, which the circuit does not allow.
   - (d) A + B + C is 1 when any single input is 1, which is OR, not majority.

   **Remember for the exam**
   - Switches in **series** = AND; switches in **parallel** = OR.
   - Majority function of 3 inputs: $AB + BC + CA$. It is also the **carry output** of a full adder.
   - A majority gate gives 1 when more than half of its inputs are 1.

   </blockquote>
   </details>

4. **The complement of the Boolean expression $AB(\overline{B}C + AC)$ is** *[nipu bhai mcq 204]*  
   (a) $(\overline{A} + \overline{B}) + (B + \overline{C})(A + \overline{C})$  
   (b) $(\overline{A}.\overline{B}) + (B\overline{C} + A\overline{C})$  
   (c) $(\overline{A} + \overline{B}) . (B + \overline{C}) + (\overline{A} + \overline{C})$  
   (d) $(A + B).(\overline{B} + C)(A + C)$

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **No printed option is exactly correct.** The true complement is $(\overline{A} + \overline{B}) + (B + \overline{C})(\overline{A} + \overline{C})$, which simplifies to $\overline{A} + \overline{B} + \overline{C}$. Option (a) is the intended answer, but it is misprinted: its last bracket shows $(A + \overline{C})$ instead of $(\overline{A} + \overline{C})$.

   To complement an expression we use **De Morgan's laws**: the complement of a product is the sum of the complements, and the complement of a sum is the product of the complements.

   Step 1: $\overline{AB(\overline{B}C + AC)} = \overline{A} + \overline{B} + \overline{(\overline{B}C + AC)}$

   Step 2: $\overline{\overline{B}C + AC} = \overline{\overline{B}C}\cdot\overline{AC} = (B + \overline{C})(\overline{A} + \overline{C})$

   Quick check: the original simplifies to $AB\overline{B}C + ABAC = ABC$, so its complement must be $\overline{A} + \overline{B} + \overline{C}$, which is 0 only for A = B = C = 1.

   Why each printed option fails:
   - (a) As printed, at A = B = C = 1 it gives 0 + (1)(1) = 1, but the complement must be 0. With $\overline{A}$ in the last bracket it becomes correct.
   - (b) At A = 0, B = 1, C = 1 it gives 0, but the complement must be 1.
   - (c) At A = 1, B = 0, C = 1 it gives 0, but the complement must be 1.
   - (d) At A = B = C = 1 it gives 1, but the complement must be 0.

   **Remember for the exam**
   - $\overline{A \cdot B} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A} \cdot \overline{B}$ ("break the bar, change the sign").
   - To complement any expression: swap AND ↔ OR and complement every variable.
   - The **dual** swaps AND ↔ OR and 0 ↔ 1 but does **not** complement the variables.

   </blockquote>
   </details>

5. **The minimum number of NAND gates required to implement $A + A\overline{B} + A\overline{B}C$ is equal to** *[nipu bhai mcq 205]*  
   (a) Zero  
   (b) 1  
   (c) 4  
   (d) 7

   answer: a — Zero  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Zero.** The expression simplifies to just A, and a wire from input A needs no gate.

   Use the **absorption law**: $A + AX = A(1 + X) = A$, because $1 + X = 1$ for any X.

   $A + A\overline{B} + A\overline{B}C = A(1 + \overline{B} + \overline{B}C) = A \cdot 1 = A$

   Whatever B and C are, the output always equals A. So the output line is connected directly to input A. No NAND gate (or any other gate) is needed.

   Why the other options are wrong:
   - (b) 1, (c) 4, (d) 7 — these would be needed only if the expression had not been simplified first. Always simplify before counting gates.

   **Remember for the exam**
   - Absorption: $A + AB = A$ and $A(A + B) = A$.
   - Gates needed with only NAND: NOT = 1, AND = 2, OR = 3, XOR = 4, XNOR = 5.
   - Gates needed with only NOR: NOT = 1, OR = 2, AND = 3, XNOR = 4, XOR = 5.
   - NAND and NOR are called **universal gates** because any circuit can be built from either one alone.

   </blockquote>
   </details>

6. **What is the equivalent boolean expression in product-of-sums form for the Karnaugh map given in the figure below?** *[nipu bhai mcq 205]*  
   ![Karnaugh map for the product-of-sums question](images/dld-p205-q53-karnaugh-map-pos.jpg)

   (a) $B\overline{D} + \overline{B}D$  
   (b) $(B + \overline{C} + D) (\overline{B} + C + \overline{D})$  
   (c) $(B + \overline{D}) (\overline{B} + D)$  
   (d) $(B + \overline{D}) (\overline{B} + D)$

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **No printed option is correct.** The map's correct product-of-sums (POS) form is $(B + D)(\overline{B} + \overline{D})$. In the original GATE CS 2002 question this was option (c); here the overlines were misprinted, so (c) and (d) now show $(B + \overline{D})(\overline{B} + D)$, which is a different function.

   Read the map (columns AB, rows CD):
   - The 1s are at B = 1, D = 0 (columns 01 and 11, rows 00 and 10) and at B = 0, D = 1 (columns 00 and 10, rows 01 and 11).
   - So the 0s are where B = D: B = 0, D = 0 and B = 1, D = 1.

   For POS we group the **0s**. In each group, write a variable plain if it is 0 there and complemented if it is 1, then OR them:
   - Quad of 0s with B = 0, D = 0 → $(B + D)$
   - Quad of 0s with B = 1, D = 1 → $(\overline{B} + \overline{D})$

   So $F = (B + D)(\overline{B} + \overline{D}) = B\overline{D} + \overline{B}D = B \oplus D$. A and C do not matter.

   Why the printed options fail:
   - (a) $B\overline{D} + \overline{B}D$ is the right function, but it is in sum-of-products form, not POS.
   - (b) Contains C, which the map does not depend on.
   - (c), (d) $(B + \overline{D})(\overline{B} + D) = BD + \overline{B}\,\overline{D}$ is XNOR, the complement of the map.

   **Remember for the exam**
   - SOP: group the 1s; POS: group the 0s.
   - XOR in POS: $A \oplus B = (A + B)(\overline{A} + \overline{B})$.
   - XNOR in POS: $A \odot B = (A + \overline{B})(\overline{A} + B)$.

   </blockquote>
   </details>

7. **Which of the following boolean algebra statements represent distributive law?** *[nipu bhai mcq 205]*  
   (a) (A + B) + C = A + (B + C)  
   (b) A (B + C) = (A .B) + (A .C)  
   (c) A .(B .C) = (A .B) . C  
   (d) None of these

   answer: b — A (B + C) = (A .B) + (A .C)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A(B + C) = (A·B) + (A·C).** The distributive law says AND spreads over OR, just like multiplication spreads over addition.

   The *distributive law* lets you "open the bracket": one variable ANDed with a group of ORed terms equals that variable ANDed with each term separately. Boolean algebra also has a second form that ordinary algebra does not have: $A + BC = (A + B)(A + C)$.

   Why the other options are wrong:
   - (a) (A + B) + C = A + (B + C) is the **associative** law: grouping does not matter.
   - (c) A·(B·C) = (A·B)·C is also the **associative** law, for AND.
   - (d) Wrong, because (b) is the distributive law.

   **Remember for the exam**

   | Law | Example |
   |---|---|
   | Commutative | A + B = B + A, AB = BA |
   | Associative | (A + B) + C = A + (B + C) |
   | Distributive | A(B + C) = AB + AC; A + BC = (A + B)(A + C) |
   | Idempotent | A + A = A, AA = A |
   | Complement | A + Ā = 1, AĀ = 0 |
   | Involution | double complement of A = A |

   </blockquote>
   </details>

8. **Which of the following boolean algebra statements represent commutative law?** *[nipu bhai mcq 205]*  
   (a) (A + B) + C = A(B + C)  
   (b) A .(B + C) = (A .B) + (A .C)  
   (c) A + B = B + A  
   (d) A + A = A

   answer: c — A + B = B + A  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A + B = B + A.** The commutative law says the order of the inputs does not change the result.

   "Commute" means to move or swap. For OR, $A + B = B + A$; for AND, $A \cdot B = B \cdot A$. This is why the two inputs of an AND or OR gate can be swapped without changing the output.

   Why the other options are wrong:
   - (a) (A + B) + C = A(B + C) is not a valid law at all (the right side should be A + (B + C) for the associative law).
   - (b) A(B + C) = AB + AC is the **distributive** law.
   - (d) A + A = A is the **idempotent** law.

   **Remember for the exam**
   - Commutative: order does not matter. Associative: grouping does not matter.
   - AND, OR, XOR, XNOR, NAND and NOR are all **commutative**.
   - AND, OR, XOR, XNOR are **associative**; NAND and NOR are **not**.
   - Idempotent: A + A = A and A·A = A.

   </blockquote>
   </details>

9. **Which of the following logic expression is incorrect?** *[nipu bhai mcq 205], [nipu bhai mcq 750]*  
   (a) 1⊕0 = 1  
   (b) 1⊕1⊕0 = 1  
   (c) 1⊕1⊕1 = 1  
   (d) 1⊕1 = 0

   answer: b — 1⊕1⊕0 = 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1⊕1⊕0 = 1 is incorrect.** Actually 1⊕1⊕0 = 0.

   XOR (exclusive OR, ⊕) gives 1 when its inputs are different and 0 when they are the same. For many inputs there is an easy rule: **XOR is 1 when the number of 1s is odd**, and 0 when it is even.

   Work each option:
   - (a) 1⊕0 = 1 → one 1 (odd) → **1**. Correct.
   - (b) 1⊕1⊕0 → first 1⊕1 = 0, then 0⊕0 = 0 → two 1s (even) → **0**. The statement says 1, so it is **incorrect**.
   - (c) 1⊕1⊕1 → 1⊕1 = 0, then 0⊕1 = 1 → three 1s (odd) → **1**. Correct.
   - (d) 1⊕1 = 0 → two 1s (even) → **0**. Correct.

   **Remember for the exam**
   - $A \oplus 0 = A$, $A \oplus 1 = \overline{A}$, $A \oplus A = 0$, $A \oplus \overline{A} = 1$.
   - Multi-input XOR = **odd parity** detector; XNOR = even parity detector.
   - XOR is commutative and associative, so the order of evaluation does not matter.
   - $A \oplus B = A\overline{B} + \overline{A}B$.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1 and 4.** The equations force A = 1, B = 0, C = 0 and leave D free, so both D = 1 (set 1) and D = 0 (set 4) work.

   Solve one equation at a time.

   Step 1: $\overline{A} + AB = 0$. An OR is 0 only if every term is 0. So $\overline{A} = 0$, giving **A = 1**, and $AB = 0$, giving **B = 0**.

   Step 2: $AB = AC$. With A = 1 this becomes B = C, so **C = 0**.

   Step 3: $AB + A\overline{C} + CD = \overline{CD}$. With A = 1, B = 0, C = 0: left side = 0 + 1 + 0 = 1. Right side = complement of (0·D) = 1. So 1 = 1 is true for **any D**.

   Now check the sets: set 1 (1, 0, 0, 1) and set 4 (1, 0, 0, 0) both match. Set 2 has B = 1 and set 3 has C = 1, so they fail.

   Why the other options are wrong:
   - (b) Sets 2 and 3 break step 1 (B must be 0) and step 2 (C must be 0).
   - (c) Set 1 alone misses set 4, which also works.
   - (d) Wrong, because sets 1 and 4 work.

   **Remember for the exam**
   - A sum (OR) = 0 means every term is 0. A product (AND) = 1 means every factor is 1.
   - $\overline{CD} = \overline{C} + \overline{D}$ (De Morgan), which is 1 whenever C = 0.

   </blockquote>
   </details>

11. **Which of the following expressions is not equivalent to x?** *[nipu bhai mcq 211], [nipu bhai mcq 749]*  
   (a) x NAND x  
   (b) x NOR x  
   (c) x NAND 1  
   (d) x NOR 1

   answer: d — x NOR 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) x NOR 1.** The question means "not equivalent to $\overline{x}$" (the bar was lost in printing). Three options give $\overline{x}$, but x NOR 1 is always 0.

   Work each option using the gate definitions. NAND = NOT of AND; NOR = NOT of OR.
   - (a) x NAND x = $\overline{x \cdot x} = \overline{x}$
   - (b) x NOR x = $\overline{x + x} = \overline{x}$
   - (c) x NAND 1 = $\overline{x \cdot 1} = \overline{x}$
   - (d) x NOR 1 = $\overline{x + 1} = \overline{1} = 0$ — a constant, never $\overline{x}$.

   So (d) is the odd one. (Read literally, no option equals x itself, so the intended wording must be $\overline{x}$.)

   **Remember for the exam**

   | Make NOT from | Way 1 | Way 2 |
   |---|---|---|
   | NAND | tie both inputs together | other input = 1 |
   | NOR | tie both inputs together | other input = 0 |
   | XOR | — | other input = 1 |
   - x NAND 0 = 1 and x NOR 1 = 0 (constant outputs).
   - NAND and NOR are **universal gates**.

   </blockquote>
   </details>

12. **To get boolean expression in the product of sum form, from a given Karnaugh map** *[nipu bhai mcq 211]*  
   (a) Don't care conditions should not be taken.  
   (b) Don't care conditions, if present, should be taken as zeroes.  
   (c) One should cover all the O's present and complement the resulting expression.  
   (d) One should cover all the 1's present and complement the resulting expression.

   answer: c — One should cover all the O's present and complement the resulting expression.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Cover all the 0s and complement the resulting expression.** Grouping the 0s gives the SOP of the complement $\overline{F}$; complementing it with De Morgan's law gives F in product-of-sums (POS) form.

   A *Karnaugh map* (K-map) is a grid that shows a function's truth table so that neighbouring cells differ in only one variable. The 0 cells of F are exactly the 1 cells of $\overline{F}$. So:

   Step 1: Group the 0s into the largest possible groups of 1, 2, 4, 8 … cells.

   Step 2: Write each group as a product term. This gives $\overline{F}$ in SOP form.

   Step 3: Complement it with De Morgan's law. Every product term becomes a sum term, giving F in POS form.

   A short-cut gives the same result: for each group of 0s, write a variable plain if it is 0 in the group and complemented if it is 1, then OR them.

   ![4-variable K-map where groups of 0s are circled to build a product-of-sums expression](images/dld-kmap-pos-grouping-zeros.png)
   *Figure: Grouping the 0s of a 4-variable K-map for POS form. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) Don't-cares *may* be used when they help make bigger groups.
   - (b) Don't-cares are not fixed as 0; each one is chosen 0 or 1, whichever helps.
   - (d) Covering the 1s and complementing gives $\overline{F}$, not F.

   **Remember for the exam**
   - SOP → group 1s → minterms (Σ). POS → group 0s → maxterms (Π).
   - In a POS sum term, a variable that is 0 is written plain; a variable that is 1 is complemented.

   </blockquote>
   </details>

13. **The boolean expression AB + AB' + A'C + AC is independent of the boolean variable** *[nipu bhai mcq 211]*  
   (a) A  
   (b) B  
   (c) C  
   (d) None of these

   answer: b — B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) B.** The expression simplifies to A + C, which has no B in it.

   Step 1: $AB + A\overline{B} = A(B + \overline{B}) = A \cdot 1 = A$

   Step 2: $\overline{A}C + AC = C(\overline{A} + A) = C$

   So $AB + A\overline{B} + \overline{A}C + AC = A + C$.

   The output changes with A and with C, but changing B never changes it. We say the function is *independent* of B.

   Why the other options are wrong:
   - (a) A: if C = 0, the output equals A, so it depends on A.
   - (c) C: if A = 0, the output equals C, so it depends on C.
   - (d) Wrong, because it is independent of B.

   **Remember for the exam**
   - Complement law: $X + \overline{X} = 1$, $X\overline{X} = 0$.
   - Combining (adjacency) rule: $XY + X\overline{Y} = X$. On a K-map this is two neighbouring cells forming a pair, and the variable that changes drops out.
   - A variable that drops out of the minimal form is a "don't matter" input.

   </blockquote>
   </details>

14. **The number of possible boolean functions that can be defined for n boolean variables over n-valued boolean algebra is** *[nipu bhai mcq 211]*  
   (a) $2^{2^n}$  
   (b) $2^{n^2}$  
   (c) $n^{2^n}$  
   (d) $n^{n^n}$

   answer: d — $n^{n^n}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) $n^{n^n}$.** There are $n^n$ input rows, and each row can be given any of n output values.

   Think of a function as a filled-in truth table.

   Step 1: Count the rows. Each of the n variables can take n values, so the number of input combinations is $n \times n \times \dots \times n = n^n$.

   Step 2: Count the ways to fill the output column. Each of the $n^n$ rows can independently get any of n values, so the number of tables is $n^{(n^n)}$.

   Check with the usual two-valued case: with values {0, 1} and n variables we get $2^n$ rows and $2^{2^n}$ functions, which matches the well-known formula.

   Why the other options are wrong:
   - (a) $2^{2^n}$ is for ordinary two-valued Boolean algebra.
   - (b) $2^{n^2}$ and (c) $n^{2^n}$ mix up the number of rows and the number of output values.

   **Remember for the exam**

   | Variables | Rows ($2^n$) | Boolean functions ($2^{2^n}$) |
   |---|---|---|
   | 1 | 2 | 4 |
   | 2 | 4 | 16 |
   | 3 | 8 | 256 |
   | 4 | 16 | 65,536 |
   - General rule: k-valued inputs, n variables, p-valued output → $p^{k^n}$ functions.

   </blockquote>
   </details>

15. **The Karnaugh map for the boolean function for boolean variables is given below where A, B, Care don't care conditions. What values of A, B C, will result in the minimal expression?** *[nipu bhai mcq 212]*  
   ![Karnaugh map with don't-care cells A, B and C](images/dld-p211-q67-karnaugh-map-dont-care.jpg)

   (a) A = B = C=1  
   (b) B = C = 1; A = 0  
   (c) A = C 1; B = 0  
   (d) A = B = 1; C = 0

   answer: a — A = B = C=1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A = B = C = 1.** Making all three don't-cares 1 lets us form one quad and one pair, the fewest and largest groups possible.

   A *don't-care* is a cell whose output does not matter. We may set it to 0 or 1, whichever gives bigger groups and so a shorter expression.

   Read the map (rows 1–4 from top, columns 1–4 from left):
   - 1s: row 2 column 3, row 3 column 1, row 4 column 3.
   - Don't-cares: A at row 1 column 3, B at row 3 column 2, C at row 3 column 3.

   Try the choices:
   - **A = 1, C = 1:** column 3 becomes 1, 1, 1, 1 → one **quad** (a 2-literal term).
   - The lone 1 at row 3 column 1 has only one neighbour that can help: B (its other neighbours, including the wrap-around cell in column 4, are 0). So **B = 1** makes a **pair**.

   Result: one quad + one pair. That is the minimum.

   Why the other options are wrong:
   - (b) A = 0 breaks the column quad, so more, smaller groups are needed.
   - (c) B = 0 leaves the row 3 column 1 cell alone as a full 4-literal term.
   - (d) C = 0 breaks the quad into pairs: column 3 needs two pairs, plus the B pair → three pairs, a longer expression.

   **Remember for the exam**
   - Set a don't-care to 1 only if it enlarges a group; otherwise treat it as 0.
   - Groups must have 1, 2, 4, 8, 16 cells; bigger groups mean fewer literals.
   - Edges wrap around: column 1 is next to column 4, row 1 is next to row 4.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4 only.** Statements 1, 2 and 3 are true identities; statement 4 is false, because $\overline{A} + AC = \overline{A} + C$, not $A + C$.

   Check each statement:
   - **1. AA = A** — idempotent law. True.
   - **2. $1 + A = 1 + \overline{A}$** — anything ORed with 1 is 1, so both sides are 1. True.
   - **3. A + BC = (A + B)(A + C)** — second distributive law. True.
   - **4. $\overline{A} + AC = A + C$** — false. Use the redundancy rule $X + \overline{X}Y = X + Y$ with $X = \overline{A}$: $\overline{A} + AC = \overline{A} + C$. Test A = 0, C = 0: left side = 1, right side = 0.

   So the odd (false) one is statement 4 alone.

   Why the other options are wrong:
   - (a) and (b) include 2 or 3, which are true.
   - (c) includes 1, which is true.

   **Remember for the exam**
   - Redundancy (absorption of complement): $A + \overline{A}B = A + B$ and $A(\overline{A} + B) = AB$.
   - Null / annulment law: $A + 1 = 1$, $A \cdot 0 = 0$.
   - Identity law: $A + 0 = A$, $A \cdot 1 = A$.

   </blockquote>
   </details>

17. **Which of the following operation is commutative but not associative?** *[nipu bhai mcq 212]*  
   (a) AND  
   (b) OR  
   (c) NAND  
   (d) XOR

   answer: c — NAND  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) NAND.** NAND is commutative (A NAND B = B NAND A), but grouping changes the result, so it is not associative.

   *Commutative* means swapping inputs gives the same result. *Associative* means (A op B) op C = A op (B op C).

   Test NAND with A = 0, B = 0, C = 1:
   - (A NAND B) NAND C = (1) NAND 1 = **0**
   - A NAND (B NAND C) = 0 NAND (1) = **1**

   The two results differ, so NAND is not associative. NOR fails the same way.

   Why the other options are wrong:
   - (a) AND is both commutative and associative.
   - (b) OR is both commutative and associative.
   - (d) XOR is both commutative and associative: (A ⊕ B) ⊕ C = A ⊕ (B ⊕ C).

   **Remember for the exam**

   | Operation | Commutative | Associative |
   |---|---|---|
   | AND, OR | Yes | Yes |
   | XOR, XNOR | Yes | Yes |
   | NAND, NOR | Yes | **No** |
   - This is why a 3-input NAND gate means $\overline{ABC}$, not two 2-input NANDs chained together.

   </blockquote>
   </details>

18. **Choose the false statement:** *[nipu bhai mcq 212]*  
   (a) The leftmost column is adjacent to the rightmost column.  
   (b) Maxterm groups may be formed by diagonal connection of cells.  
   (c) Minterm groups may be formed by vertical or horizontal connection of cells.  
   (d) Groupings may occur in the size of 2, where = 1.2.3.....n

   answer: b — Maxterm groups may be formed by diagonal connection of cells.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) is false.** K-map groups (of 1s or 0s) must be made of cells that are next to each other horizontally or vertically; diagonal cells are never adjacent.

   In a K-map, the rows and columns are written in **Gray code** (00, 01, 11, 10). Because of this, two cells side by side differ in exactly one variable, and that variable drops out when they are grouped. Diagonal cells differ in **two** variables, so grouping them would not remove a variable.

   ![4-variable K-map with two rows of four 1s each circled as a group](images/dld-kmap-4-variable-sop-grouping.webp)
   *Figure: Valid K-map groups are horizontal or vertical blocks whose size is a power of 2. Source: GeeksforGeeks.*

   Why the other statements are true:
   - (a) The leftmost and rightmost columns are adjacent (the map wraps around); so are the top and bottom rows.
   - (c) Minterm groups are formed from vertical or horizontal neighbours — correct.
   - (d) Group sizes are powers of 2: $2^0, 2^1, 2^2, \dots$ cells (the printed "2, where = 1, 2, 3 …" means $2^n$).

   **Remember for the exam**
   - Allowed group sizes: 1, 2, 4, 8, 16. Triples and sixes are not allowed.
   - A group of $2^k$ cells removes k variables.
   - The four corner cells of a 4-variable map form one valid quad.
   - Make groups as large as possible and as few as possible; overlapping is allowed.

   </blockquote>
   </details>

19. **Minimize expression of the expression: y = A(A + B) + B($\overline{A}$ + B) is** *[nipu bhai mcq 212]*  
   (a) $\overline{A}$ + AB  
   (b) A + $\overline{B}$  
   (c) A + B  
   (d) $A\overline{B} + \overline{A}B$

   answer: c — A + B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A + B.** Each half simplifies by absorption: A(A + B) = A and B(Ā + B) = B.

   Step 1: $A(A + B) = AA + AB = A + AB = A(1 + B) = A$

   Step 2: $B(\overline{A} + B) = \overline{A}B + BB = \overline{A}B + B = B(\overline{A} + 1) = B$

   Step 3: $y = A + B$

   Quick truth-table check: A = 0, B = 0 gives y = 0; any other input gives 1 — exactly OR.

   Why the other options are wrong:
   - (a) $\overline{A} + AB$ simplifies to $\overline{A} + B$, which is 1 at A = 0, B = 0, but y is 0 there.
   - (b) $A + \overline{B}$ is 1 at A = 0, B = 0, but y is 0 there.
   - (d) $A\overline{B} + \overline{A}B$ is XOR, which is 0 at A = B = 1, but y is 1 there.

   **Remember for the exam**
   - Absorption: $A(A + B) = A$, $A + AB = A$.
   - Idempotent: $AA = A$, $BB = B$.
   - Always check a simplification with one or two input values; it catches most mistakes.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) $\overline{B \oplus C}$.** The 1s appear only where B = C (BC = 00 or 11), in both rows, so the output does not depend on A and equals the XNOR of B and C.

   Read the map:
   - Row A = 0: 1 at BC = 00 and 11.
   - Row A = 1: 1 at BC = 00 and 11.

   So $F = \overline{B}\,\overline{C} + BC$. This is the *XNOR* (equivalence) function: it is 1 when its inputs are equal. XNOR is the complement of XOR, so $F = \overline{B \oplus C}$.

   Note that the two 1-cells in each row are not neighbours in the K-map (00 and 11 differ in two bits), so they cannot be grouped into one product term. This "checkerboard" look is the sign of an XOR/XNOR.

   Why the other options are wrong:
   - (a) AB is 1 only for A = 1, B = 1, but the map has 1s in row A = 0 too.
   - (b) AB + BC + CA (majority) is 0 at A = 0, BC = 00, but the map has 1 there.
   - (d) ABC is 1 only in one cell, but the map has four 1s.

   **Remember for the exam**
   - XOR: $A\overline{B} + \overline{A}B$ (1 when inputs differ).
   - XNOR: $AB + \overline{A}\,\overline{B}$ (1 when inputs are equal).
   - A checkerboard of 1s on a K-map = XOR/XNOR, which cannot be simplified further.

   </blockquote>
   </details>

21. **The don't care condition in K-map represented by X, the value of X is** *[nipu bhai mcq 213]*  
   (a) 0  
   (b) 0 or 1  
   (c) 1  
   (d) 0 and 1

   answer: b — 0 or 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 0 or 1.** A don't-care cell (X) can be taken as either 0 or 1, whichever gives a simpler expression.

   A *don't-care condition* is an input combination that never happens, or whose output we do not care about. For example, in a BCD circuit the inputs 1010 to 1111 never occur. On the K-map we mark such cells X (or d, or φ).

   While grouping:
   - If an X helps make a bigger group of 1s, treat it as **1**.
   - If it does not help, treat it as **0** and leave it out.

   ![4-variable K-map with one don't-care X used as 1 to make a larger group](images/dld-kmap-dont-care-sop-example.png)
   *Figure: A don't-care (X) included in a group because it makes the group larger. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) and (c) fix X to a single value, which removes the freedom that makes don't-cares useful.
   - (d) "0 and 1" means both at once, which is impossible; each X takes one value.

   **Remember for the exam**
   - Symbols for don't-care: X, d, φ.
   - Never make a group of only don't-cares; every group must cover at least one real 1 (or 0 for POS).
   - BCD has 6 don't-care codes (1010–1111).
   - In SOP notation: $F = \Sigma m(\dots) + \Sigma d(\dots)$.

   </blockquote>
   </details>

22. **Which is odd one in K-map?** *[nipu bhai mcq 213]*  
   (a) Pairs  
   (b) Triples  
   (c) Quads  
   (d) Octets

   answer: b — Triples  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Triples.** K-map groups must contain a power of 2 cells (1, 2, 4, 8, 16), and 3 is not a power of 2.

   A group of $2^k$ cells removes exactly k variables, because in such a block k variables take every possible value while the rest stay fixed. Three cells cannot form such a block, so a triple does not give a single product term.

   | Group name | Cells | Variables removed |
   |---|---|---|
   | Pair | 2 | 1 |
   | Quad | 4 | 2 |
   | Octet | 8 | 3 |

   Why the other options are wrong:
   - (a) Pairs, (c) Quads and (d) Octets are all valid group sizes ($2^1, 2^2, 2^3$).

   **Remember for the exam**
   - In an n-variable K-map, an octet leaves $n - 3$ literals in the term.
   - A group covering all 16 cells of a 4-variable map means F = 1.
   - Redundant groups (all of whose cells are already covered) should be dropped.

   </blockquote>
   </details>

23. **When solving Boolean expression, the precedence in descending order is** *[nipu bhai mcq 213]*  
   (a) OR, AND, NOT, Parenthesis  
   (b) Parenthesis, NOT, AND, OR  
   (c) Parenthesis, OR, AND, NOT  
   (d) Parenthesis, AND, NOT, OR

   answer: b — Parenthesis, NOT, AND, OR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Parenthesis, NOT, AND, OR.** Brackets are evaluated first, then complement (NOT), then AND, and OR last.

   This is just like ordinary arithmetic: brackets first, then multiplication (AND is Boolean "multiplication"), then addition (OR is Boolean "addition"). NOT acts on a single variable or bracket and is done before AND.

   Example: evaluate $\overline{A} + B \cdot C$ for A = 1, B = 1, C = 0.
   - NOT first: $\overline{A} = 0$
   - AND next: $B \cdot C = 0$
   - OR last: $0 + 0 = 0$

   Why the other options are wrong:
   - (a) Puts OR first and brackets last — the reverse order.
   - (c) Puts OR before AND; that would make $A + BC$ mean $(A + B)C$, which is wrong.
   - (d) Puts AND before NOT; NOT must be applied first.

   **Remember for the exam**
   - Precedence (high → low): ( ) → NOT → AND → OR.
   - So $A + BC$ means $A + (BC)$, and $\overline{A}B$ means $(\overline{A})B$.
   - A bar over a whole expression acts like brackets: evaluate the inside first, then complement.

   </blockquote>
   </details>

24. **Simplify the Boolean function: f = A.B.C.D + A.C.D + A.D Which one of the following is true?** *[nipu bhai mcq 213]*  
   (a) A.D  
   (b) B.C  
   (c) A.D + C  
   (d) None of these

   answer: a — A.D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A·D.** Every term contains AD, so the larger terms are absorbed by AD.

   Factor out the common part:

   $f = ABCD + ACD + AD = AD(BC + C + 1) = AD \cdot 1 = AD$

   because anything ORed with 1 is 1. This is the **absorption law** $X + XY = X$ with $X = AD$.

   Why the other options are wrong:
   - (b) B·C — B and C drop out completely; they do not remain.
   - (c) A·D + C — C alone would make f = 1 when A = 0, C = 1, but every term of f needs A = 1.
   - (d) Wrong, because (a) is the simplified form.

   **Remember for the exam**
   - Absorption: $X + XY = X$, $X(X + Y) = X$.
   - If one product term is a part of another (AD is inside ACD and ABCD), the bigger term can be dropped.
   - $1 + \text{anything} = 1$ (annulment law).

   </blockquote>
   </details>

25. **Karnaugh map is used to** *[nipu bhai mcq 213]*  
   (a) Minimize the number of flip-flops in a digital circuit  
   (b) Minimize the number of gates only in digital circuit  
   (c) Minimize the number of gates and fan in of a digital circuit  
   (d) Design gates

   answer: c — Minimize the number of gates and fan in of a digital circuit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Minimize the number of gates and fan-in of a digital circuit.** A K-map gives the minimal SOP or POS form. Fewer terms mean fewer gates, and fewer literals per term mean fewer inputs per gate (lower fan-in).

   A *Karnaugh map* (K-map), introduced by Maurice Karnaugh in 1953, is a grid version of a truth table. Adjacent cells differ in one variable, so grouping them visually removes variables. The result is a two-level AND-OR (or OR-AND) circuit with:
   - fewer product terms → fewer AND gates and a smaller OR gate;
   - fewer literals in each term → fewer inputs on each gate. *Fan-in* is the number of inputs a gate has.

   Why the other options are wrong:
   - (a) Flip-flops belong to sequential circuits; their number depends on the number of states, not on a K-map.
   - (b) "Gates only" is incomplete; the K-map also reduces the inputs per gate.
   - (d) A K-map simplifies expressions; it is not used to design gates themselves.

   **Remember for the exam**
   - K-maps are practical for 2 to 4 (at most 5–6) variables. For more variables, use the **Quine–McCluskey** (tabular) method.
   - A 4-variable K-map has 16 cells; an n-variable map has $2^n$ cells.
   - Rows and columns are labelled in Gray code (00, 01, 11, 10).

   </blockquote>
   </details>

26. **The term Product-of-sum in Boolean algebra means** *[nipu bhai mcq 215]*  
   (a) AND function of several OR functions  
   (b) OR function of several AND functions  
   (c) OR function of several OR functions  
   (d) AND function of several AND functions

   answer: a — AND function of several OR functions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) AND function of several OR functions.** In Boolean algebra, "sum" means OR and "product" means AND, so a product of sums is several OR terms joined by AND.

   Example of POS: $(A + B)(\overline{A} + C)(B + \overline{C})$. Each bracket is a *sum term* (an OR). The brackets are multiplied together (ANDed).

   The two-level circuit for POS is a layer of OR gates feeding one AND gate. A POS can also be built using only NOR gates.

   Why the other options are wrong:
   - (b) OR of several AND functions is **sum of products (SOP)**, e.g. $AB + \overline{A}C$.
   - (c) OR of ORs is just one big OR.
   - (d) AND of ANDs is just one big AND.

   **Remember for the exam**

   | Form | Structure | Built from | Universal-gate version |
   |---|---|---|---|
   | SOP | OR of ANDs | minterms (Σ) | NAND–NAND |
   | POS | AND of ORs | maxterms (Π) | NOR–NOR |
   - A *minterm* contains every variable once and is 1 for exactly one input row; a *maxterm* is 0 for exactly one row.

   </blockquote>
   </details>

27. **What is the Boolean expression for the following circuit** *[nipu bhai mcq 215]*  
   ![Logic circuit for the Boolean expression question](images/dld-p215-q85-logic-circuit.jpg)

   (a) F(A, B) = (A + B) (B + A')  
   (b) F(A, B) = 1 (Tautology)  
   (c) F(A, B) = A ⊙ B  
   (d) F(A, B) = A⊕B (A exclusive OR' ed with B)

   answer: c — F(A, B) = A ⊙ B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) F(A, B) = A ⊙ B.** The circuit gives 1 only when A and B are equal, which is the XNOR function.

   Trace the circuit. A bubble (small circle) means NOT.

   Step 1: Upper gate is an OR with an inverted output (NOR). Its inputs are A and $\overline{B}$ (bubble on the B input): output = $\overline{A + \overline{B}} = \overline{A}B$.

   Step 2: Lower gate is also a NOR, with inputs $\overline{A}$ and B: output = $\overline{\overline{A} + B} = A\overline{B}$.

   Step 3: The AND gate has bubbles on both inputs, so it receives $\overline{\overline{A}B} = A + \overline{B}$ and $\overline{A\overline{B}} = \overline{A} + B$.

   Step 4: $F = (A + \overline{B})(\overline{A} + B) = A\overline{A} + AB + \overline{A}\,\overline{B} + B\overline{B} = AB + \overline{A}\,\overline{B} = A \odot B$

   | A | B | F |
   |---|---|---|
   | 0 | 0 | 1 |
   | 0 | 1 | 0 |
   | 1 | 0 | 0 |
   | 1 | 1 | 1 |

   Why the other options are wrong:
   - (a) $(A + B)(B + \overline{A})$ simplifies to B, which is 0 at A = B = 0, but F is 1 there.
   - (b) F is 0 for unequal inputs, so it is not always 1.
   - (d) XOR is the complement of what the circuit gives.

   **Remember for the exam**
   - XNOR = equivalence gate = $AB + \overline{A}\,\overline{B} = (A + \overline{B})(\overline{A} + B)$.
   - An AND gate with inverted inputs acts as a NOR; an OR gate with inverted inputs acts as a NAND (De Morgan / bubble pushing).

   </blockquote>
   </details>

28. **The logic expression for the output of the circuit shown in the figure below is:** *[nipu bhai mcq 216]*  
   ![Logic circuit whose output expression is asked](images/dld-p216-q92-logic-circuit.jpg)

   (a) $\overline{AC} + \overline{BC} + CD$  
   (b) $A\overline{C} + B\overline{C} + \overline{C}D$  
   (c) $\overline{A}\,\overline{B}C + CD$  
   (d) $\overline{AB} + \overline{BC} + \overline{CD}$

   answer: c — $\overline{A}\,\overline{B}C + CD$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) $\overline{A}\,\overline{B}C + CD$.** Tracing the four NAND gates and using De Morgan's law gives this sum of two products.

   A bubble on an input means that input is inverted first. NAND output = NOT of AND.

   Step 1: Gate 1 is a NAND with bubbles on A and B: $\overline{\overline{A}\cdot\overline{B}} = A + B$ (De Morgan).

   Step 2: Gate 2 is a NAND whose upper input (from gate 1) has a bubble, and whose other input is C: $\overline{\overline{(A + B)} \cdot C} = \overline{\overline{A}\,\overline{B}C}$.

   Step 3: Gate 3 is a NAND of C and D: $\overline{CD}$.

   Step 4: Gate 4 NANDs the outputs of gates 2 and 3. NAND of two complemented terms is their OR:

   $Y = \overline{\overline{\overline{A}\,\overline{B}C} \cdot \overline{CD}} = \overline{A}\,\overline{B}C + CD$

   Why the other options are wrong:
   - (a) $\overline{AC} + \overline{BC} + CD$ — at A = B = 0, C = 0, D = 0 it gives 1, but the circuit gives 0.
   - (b) Contains $\overline{C}$ terms, but every path to the output needs C = 1.
   - (d) At A = B = C = D = 0 it gives 1, but the circuit gives 0.

   **Remember for the exam**
   - A NAND–NAND two-level circuit equals an AND–OR (SOP) circuit: $\overline{\overline{X}\cdot\overline{Y}} = X + Y$.
   - A NAND with inverted inputs acts as an OR gate.
   - A NOR–NOR two-level circuit equals an OR–AND (POS) circuit.

   </blockquote>
   </details>

29. **The SOP form of given function: y = $\overline{(A+\overline{B}+\overline{C}+D).(\overline{A}+B)}$ is** *[nipu bhai mcq 217]*  
   (a) y = $A\overline{B}\,\overline{C}D + \overline{A}B$  
   (b) y = $\overline{A\overline{B}\,\overline{C}D + \overline{A}B}$  
   (c) y = $\overline{A}BC\overline{D} + A\overline{B}$  
   (d) y = $\overline{A}BC\overline{D} + A\overline{B}$

   answer: d — y = $\overline{A}BC\overline{D} + A\overline{B}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) $y = \overline{A}BC\overline{D} + A\overline{B}$.** (Option (c) is printed exactly the same, so it is equally correct; this is a misprint in the source.)

   Use De Morgan's law twice. First break the bar over the product of the two brackets:

   $y = \overline{(A + \overline{B} + \overline{C} + D)(\overline{A} + B)} = \overline{(A + \overline{B} + \overline{C} + D)} + \overline{(\overline{A} + B)}$

   Then break the bar over each sum (complement every variable and change + to ·):
   - $\overline{A + \overline{B} + \overline{C} + D} = \overline{A}\,B\,C\,\overline{D}$
   - $\overline{\overline{A} + B} = A\overline{B}$

   So $y = \overline{A}BC\overline{D} + A\overline{B}$, which is a *sum of products* (SOP): product terms joined by OR.

   Why the other options are wrong:
   - (a) $A\overline{B}\,\overline{C}D + \overline{A}B$ forgot to complement the variables inside each bracket.
   - (b) Still has a bar over the whole expression, so it is not in SOP form, and the inside is also wrong.

   **Remember for the exam**
   - $\overline{X \cdot Y} = \overline{X} + \overline{Y}$ and $\overline{X + Y} = \overline{X} \cdot \overline{Y}$.
   - The complement of a POS expression is an SOP expression, and vice versa.
   - The complement of a maxterm is the matching minterm: $\overline{M_i} = m_i$.

   </blockquote>
   </details>

30. **The output Y for the logic circuit shown in the figure is:** *[nipu bhai mcq 218]*  
   ![Logic circuit of NOR, AND and OR gates with inputs A and B](images/dld-p218-q101-logic-circuit.jpg)

   (a) $A\overline{B}$  
   (b) $\overline{A} + \overline{B}$  
   (c) $\overline{AB}$  
   (d) A + $\overline{B}$

   answer: b — $\overline{A} + \overline{B}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) $\overline{A} + \overline{B}$.** The top branch is always 0 and the bottom branch is NAND of A and B, so Y = $\overline{AB} = \overline{A} + \overline{B}$.

   Trace the circuit:

   Step 1: NOR of A and $\overline{A}$: $\overline{A + \overline{A}} = \overline{1} = 0$.

   Step 2: AND of A and $\overline{B}$: $A\overline{B}$.

   Step 3: AND of steps 1 and 2: $0 \cdot A\overline{B} = 0$. So the whole top branch contributes nothing.

   Step 4: AND of A and B gives AB; the following NOR gate has both its inputs joined, so it acts as NOT: $\overline{AB}$.

   Step 5: OR of the two branches: $Y = 0 + \overline{AB} = \overline{AB} = \overline{A} + \overline{B}$ (De Morgan).

   Why the other options are wrong:
   - (a) $A\overline{B}$ — this term is killed by the AND with 0 in step 3.
   - (c) $\overline{AB}$ is the same function as (b); it is just written before applying De Morgan. Option (b) is the book's expected form, but both describe the same output.
   - (d) $A + \overline{B}$ is 0 at A = 0, B = 1, but the circuit gives 1 there.

   **Remember for the exam**
   - $A + \overline{A} = 1$, so $\overline{A + \overline{A}} = 0$; $A\overline{A} = 0$.
   - A NOR or NAND gate with its inputs tied together is a NOT gate.
   - AND with 0 gives 0; OR with 0 leaves the other input unchanged.

   </blockquote>
   </details>

31. **How many AND gates are required to realize the following expression Y = AB + BC?** *[nipu bhai mcq 229]*  
   (a) 4  
   (b) 8  
   (c) 1  
   (d) 2

   answer: d — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2.** The expression has two product terms, AB and BC, and each product term needs its own AND gate.

   A Boolean expression written as a *sum of products* (SOP) is built in two levels. In the first level, every product term (an AND of some variables) gets one AND gate. In the second level, one OR gate adds (ORs) all those products together.

   For Y = AB + BC:

   - AND gate 1 makes AB.
   - AND gate 2 makes BC.
   - One 2-input OR gate joins them: Y = AB + BC.

   So the circuit needs **2 AND gates and 1 OR gate**.

   (You could factor it as Y = B(A + C), which uses 1 OR and 1 AND. But the question asks about realizing the expression as written, and the standard answer counts one AND gate per product term.)

   Why the other options are wrong:

   - **(a) 4** and **(b) 8** - there are only two product terms, so there is no need for that many gates.
   - **(c) 1** - one AND gate can make only one product; AB and BC are two different products.

   **Remember for the exam:**

   - Number of AND gates in a direct SOP circuit = number of product terms that have two or more literals.
   - A single-literal term (like G in CD + EF + G) needs no AND gate; it goes straight into the OR gate.
   - Y = AB + BC + CD needs 3 AND gates and 1 OR gate.
   - SOP maps to AND-OR, which can be redrawn as NAND-NAND. POS maps to OR-AND, which can be redrawn as NOR-NOR.

   </blockquote>
   </details>

32. **Product-of-Sums expressions can be implemented using ______** *[nipu bhai mcq 231]*  
   (a) 2-level OR-AND logic circuits  
   (b) 2-level NOR logic circuits  
   (c) 2-level XOR logic circuits  
   (d) Both 2-level OR-AND and NOR logic circuits

   answer: d — Both 2-level OR-AND and NOR logic circuits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both 2-level OR-AND and NOR logic circuits.** A product-of-sums (POS) expression is naturally an OR-AND circuit, and that same circuit can be rebuilt using only NOR gates.

   A *product of sums* is an AND of several OR terms, for example F = (A + B)(A' + C). To build it:

   - **Level 1:** one OR gate for each sum term, such as (A + B) and (A' + C).
   - **Level 2:** one AND gate that ANDs the outputs of those OR gates.

   This is called a **2-level OR-AND circuit**.

   Now replace every gate with a NOR gate. A NOR gate is an OR followed by NOT. By De Morgan's law, (X' + Y')' = X·Y, so a NOR gate fed with inverted signals acts as an AND gate. When you swap both levels to NOR, the extra inversions cancel each other, and you get the same function. This is the **NOR-NOR** form. So POS can be built both ways.

   ![Logic gate diagram of a product-of-sums expression: OR gates make each sum term and AND gates combine them into the final product](images/dld-pos-or-and-maxterm-circuit.png)
   *Figure: A POS (maxterm) expression built from OR gates feeding AND gates. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a)** and **(b)** are each true, but each alone is incomplete, because both are correct.
   - **(c) XOR** - XOR gates are used for parity and adders, not for the standard two-level POS form.

   **Remember for the exam:**

   | Expression form | Natural 2-level circuit | Universal-gate form |
   |---|---|---|
   | SOP (sum of products) | AND-OR | NAND-NAND |
   | POS (product of sums) | OR-AND | NOR-NOR |

   - NAND and NOR are called *universal gates* because any circuit can be built from only one of them.
   - Inverters used to complement inputs are not counted as a level.

   </blockquote>
   </details>

33. **Don't care conditions can be used for simplifying Boolean expressions in ______** *[nipu bhai mcq 231]*  
   (a) Registers  
   (b) Terms  
   (c) K-maps  
   (d) Latches

   answer: c — K-maps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) K-maps.** In a Karnaugh map, a don't-care cell (marked X or d) can be taken as 1 or 0, whichever makes a bigger group and a simpler expression.

   A *don't-care condition* is an input combination that never happens, or whose output does not matter. A common example is a BCD circuit: the inputs 1010 to 1111 are not valid BCD digits, so their outputs are don't-cares.

   A *K-map* (Karnaugh map) is a grid of cells, one cell per input combination, arranged so that neighbouring cells differ in only one bit. You simplify by circling groups of 1s in sizes of 1, 2, 4, 8 and so on. Bigger groups give shorter terms. A don't-care cell may be added to a group when it helps make the group bigger. If it does not help, you simply leave it out.

   ![4-variable K-map with 1s and X (don't-care) cells, showing groups that include X cells to make larger groups](images/dld-kmap-dont-care-grouping.png)
   *Figure: Don't-care (X) cells are included in groups only when they make the groups larger. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Registers** - a register is a group of flip-flops that stores bits; it is hardware, not a simplification method.
   - **(b) Terms** - a term is just part of an expression, not a tool for simplifying.
   - **(d) Latches** - a latch is a 1-bit memory element, not a simplification method.

   **Remember for the exam:**

   - Don't-cares are written as d(...) or X, for example F = Σm(1, 3, 7) + d(0, 5).
   - In SOP grouping, treat X as 1 only if it helps; in POS grouping, treat X as 0 only if it helps.
   - You never need to cover a don't-care cell.
   - Group sizes must be powers of 2; groups can wrap around the edges of the map.
   - The Quine-McCluskey (tabular) method also uses don't-cares and works for many variables.

   </blockquote>
   </details>

34. **A product term containing all K variables of the function in either complemented or uncomplemented form is called a ______** *[nipu bhai mcq 231]*  
   (a) Minterm  
   (b) Maxterm  
   (c) Midterm  
   (d) $\sum$ term

   answer: a — Minterm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Minterm.** A minterm is a product (AND) term that contains every variable of the function exactly once, either plain or complemented.

   For a function of the variables A, B and C, the term A'BC is a minterm: it uses all three variables, once each, ANDed together. A minterm is 1 for exactly one row of the truth table. The term AB is **not** a minterm of this function, because C is missing.

   The opposite idea is the *maxterm*. A maxterm is a sum (OR) term that contains every variable exactly once, such as (A + B' + C). A maxterm is 0 for exactly one row of the truth table.

   ![2-variable K-maps showing the minterms A'B', A'B, AB', AB in one map and the maxterms A+B, A+B', A'+B, A'+B' in the other](images/dld-minterm-maxterm-2-variable-kmap.png)
   *Figure: Minterms (product terms) and maxterms (sum terms) for two variables. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(b) Maxterm** - a maxterm is a *sum* (OR) term, but the question asks about a *product* term.
   - **(c) Midterm** - there is no such term in Boolean algebra.
   - **(d) Σ term** - Σ is only the symbol used to list minterms, like Σm(1, 3, 5); it is not a name for a term.

   **Remember for the exam:**

   | | Minterm | Maxterm |
   |---|---|---|
   | Operation | AND (product) | OR (sum) |
   | Symbol | m (small) | M (capital) |
   | Output is 1 / 0 for | one row gives 1 | one row gives 0 |
   | Variable rule | 0 means complemented (A') | 1 means complemented (A') |
   | Builds | canonical SOP, Σm | canonical POS, ΠM |

   - With n variables there are $2^n$ minterms and $2^n$ maxterms.
   - Each maxterm is the complement of the minterm with the same index: $M_i = m_i'$.

   </blockquote>
   </details>

35. **Canonical form is a unique way of representing ______** *[nipu bhai mcq 232]*  
   (a) SOP  
   (b) Minterm  
   (c) Boolean Expressions  
   (d) POS

   answer: c — Boolean Expressions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Boolean Expressions.** A canonical form writes a Boolean function in one standard, unique way, so two expressions for the same function always give the same canonical form.

   The same Boolean function can be written in many different ways. For example, A + AB, A(1 + B) and A all mean the same thing. That makes it hard to compare expressions. A *canonical form* fixes this. In canonical form, every term contains **all** the variables of the function exactly once.

   There are two canonical forms:

   - **Canonical SOP (sum of minterms):** OR together the minterms of the rows where the output is 1, e.g. F = Σm(1, 3, 6).
   - **Canonical POS (product of maxterms):** AND together the maxterms of the rows where the output is 0, e.g. F = ΠM(0, 2, 4, 5, 7).

   Both describe the same function, and each one is unique for that function (up to the order of the terms), just like its truth table.

   Why the other options are wrong:

   - **(a) SOP** and **(d) POS** - these are the *forms* that a canonical expression takes, not the thing being represented.
   - **(b) Minterm** - a minterm is a single building block of the canonical SOP, not the thing being represented.

   **Remember for the exam:**

   - Canonical form = every term has every variable. Standard (minimal) form = terms may skip variables.
   - Canonical forms are unique but usually **not** the simplest; you simplify them with Boolean algebra or a K-map.
   - The minterm list (Σ) and the maxterm list (Π) of a function are complements of each other: together they cover all $2^n$ indexes.
   - Canonical SOP is also called *disjunctive normal form*; canonical POS is called *conjunctive normal form*.

   </blockquote>
   </details>

36. **According to the absorption law, A + A·B equals:** *[nipu bhai mcq clouditorg exam]*  
   (a) B  
   (b) A + B  
   (c) A  
   (d) A·B

   answer: c — A  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A.** By the absorption law, A + A·B = A, because the term A·B adds nothing new once A is already present.

   Proof with Boolean algebra:

   - A + A·B = A·1 + A·B (since A = A·1)
   - = A(1 + B) (take A out as a common factor)
   - = A·1 (since 1 + anything = 1)
   - = A

   You can also think of it simply. If A = 1, the whole expression is 1. If A = 0, then A·B is also 0, so the expression is 0. The output always equals A, so B has no effect.

   Why the other options are wrong:

   - **(a) B** - the output does not follow B; when A = 0 and B = 1 the expression is 0.
   - **(b) A + B** - this is the result of a different rule: A + A'B = A + B.
   - **(d) A·B** - when A = 1 and B = 0 the expression is 1, but A·B is 0.

   **Remember for the exam:**

   | Law | Form 1 | Form 2 (dual) |
   |---|---|---|
   | Absorption | A + AB = A | A(A + B) = A |
   | Redundant literal | A + A'B = A + B | A(A' + B) = AB |
   | Idempotent | A + A = A | A·A = A |
   | Complement | A + A' = 1 | A·A' = 0 |
   | Consensus | AB + A'C + BC = AB + A'C | |

   - The *dual* of a law swaps + with · and 0 with 1.

   </blockquote>
   </details>

37. **The simplified expression of F(A,B,C) = Σm(1,3,5,7) is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) A  
   (b) B  
   (c) C  
   (d) A + B

   answer: c — C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) C.** The minterms 1, 3, 5 and 7 are exactly the rows where C = 1, so F = C.

   A minterm number is the decimal value of the input bits ABC. Write each one in binary:

   | Minterm | A | B | C |
   |---|---|---|---|
   | 1 | 0 | 0 | 1 |
   | 3 | 0 | 1 | 1 |
   | 5 | 1 | 0 | 1 |
   | 7 | 1 | 1 | 1 |

   In every row C = 1, while A and B take all four possible values (00, 01, 10, 11). Because A and B go through every combination, they do not affect the output. Only C matters.

   In K-map terms, these four 1s form one group of four. A group of four cells in a 3-variable map removes two variables, leaving just C. Algebraically:

   - F = A'B'C + A'BC + AB'C + ABC
   - = A'C(B' + B) + AC(B' + B) = A'C + AC = C(A' + A) = C

   Why the other options are wrong:

   - **(a) A** - A = 1 gives minterms 4, 5, 6, 7, not 1, 3, 5, 7.
   - **(b) B** - B = 1 gives minterms 2, 3, 6, 7.
   - **(d) A + B** - this is 1 for minterms 2 to 7, which does not match.

   **Remember for the exam (3 variables A, B, C):**

   | Simplified F | Minterms |
   |---|---|
   | A | Σm(4, 5, 6, 7) |
   | B | Σm(2, 3, 6, 7) |
   | C | Σm(1, 3, 5, 7) (all odd numbers) |
   | A' | Σm(0, 1, 2, 3) |
   | C' | Σm(0, 2, 4, 6) (all even numbers) |

   - In a 3-variable K-map, a group of 2 removes 1 variable, a group of 4 removes 2 variables, and all 8 cells give F = 1.

   </blockquote>
   </details>

## Number Systems & Binary Arithmetic (31)

1. **The 2's complement representation of -17 is** *[nipu bhai mcq 193]*  
   (a) 101110  
   (b) 111110  
   (c) 101111  
   (d) 110001

   answer: c — 101111  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 101111.** Write +17 in binary, flip every bit (1's complement), then add 1.

   *2's complement* is the usual way computers store negative integers. To get −N: write +N in binary with enough bits, invert all bits, then add 1.

   The options have 6 bits, so work in 6 bits:

   - Step 1: +17 = 16 + 1 = **010001**
   - Step 2: flip every bit (1's complement) = **101110**
   - Step 3: add 1 = **101111**

   Check: in 6-bit 2's complement the leftmost bit has weight −32. So 101111 = −32 + 8 + 4 + 2 + 1 = −32 + 15 = −17. Correct.

   ![Binary representation of +6 as 00110 and of −6 as its 2's complement 11010, with the MSB acting as the sign](images/dld-twos-complement-negative-number.png)
   *Figure: A negative number is stored as the 2's complement of its magnitude (example with ±6). Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) 101110** - this is only the 1's complement of 17 (the "+1" step is missing); it means −17 in 1's complement.
   - **(b) 111110** - this is −2 in 6-bit 2's complement.
   - **(d) 110001** - this is −17 in sign-magnitude form (sign bit 1, then 10001), not 2's complement.

   **Remember for the exam:**

   - Shortcut: copy bits from the right up to and including the first 1, then flip all the remaining bits. 010001 → keep "1", flip "01000" → 101111.
   - Sign-magnitude −17 = 110001; 1's complement −17 = 101110; 2's complement −17 = 101111.
   - The MSB (leftmost bit) is 1 for every negative number in all three systems.
   - Taking the 2's complement twice gives back the original number.

   </blockquote>
   </details>

2. **The number of 1s in the binary representation of (3× 4096 + 15×256 + 5× 16 + 3) are** *[nipu bhai mcq 194]*  
   (a) 8  
   (b) 9  
   (c) 10  
   (d) 12

   answer: c — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 10.** The number is (3F53) in hexadecimal, and its binary form 0011 1111 0101 0011 has ten 1s.

   The trick is to see that 4096, 256 and 16 are powers of 16:

   - $4096 = 16^3$, $256 = 16^2$, $16 = 16^1$, $1 = 16^0$

   So 3×4096 + 15×256 + 5×16 + 3×1 is just the hexadecimal number with digits 3, 15, 5, 3. The digit 15 is written F, so the number is **(3F53)₁₆**.

   Each hex digit becomes exactly 4 binary bits:

   | Hex digit | Binary | Number of 1s |
   |---|---|---|
   | 3 | 0011 | 2 |
   | F | 1111 | 4 |
   | 5 | 0101 | 2 |
   | 3 | 0011 | 2 |

   Total = 2 + 4 + 2 + 2 = **10**.

   Why the other options are wrong:

   - **(a) 8**, **(b) 9** and **(d) 12** - these come from miscounting; the digit-by-digit count above gives exactly 10.

   **Remember for the exam:**

   - One hex digit = 4 bits (a nibble); one octal digit = 3 bits.
   - Powers of 16: 1, 16, 256, 4096, 65536.
   - Number of 1s in each hex digit: 0→0, 1→1, 3→2, 7→3, F→4, 5→2, A→2, C→2.
   - The count of 1s in a binary number is called its *population count* or *Hamming weight*.

   </blockquote>
   </details>

3. **Zero has two representation in** *[nipu bhai mcq 194]*  
   (a) Sign magnitude  
   (b) 1's complement  
   (c) 2's complement  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b).** Sign-magnitude and 1's complement each have two zeros, +0 and −0. 2's complement has only one zero.

   In **sign-magnitude**, the leftmost bit is the sign (0 = plus, 1 = minus) and the other bits hold the size. Zero can carry either sign: in 4 bits, +0 = 0000 and −0 = 1000.

   In **1's complement**, a negative number is made by flipping all bits of the positive number. Flipping 0000 gives 1111, so +0 = 0000 and −0 = 1111.

   In **2's complement**, you flip the bits and add 1. Flipping 0000 gives 1111, and adding 1 gives 10000; the extra carry bit is dropped, leaving 0000 again. So zero has only one pattern.

   ![Sign-magnitude representation showing +0 as sign bit 0 with 00000 and −0 as sign bit 1 with 00000](images/dld-sign-magnitude-two-zeros.png)
   *Figure: In sign-magnitude, zero has two forms: +0 and −0. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a)** and **(b)** alone - each is true, but the question has two correct systems, so "both" is the full answer.
   - **(c) 2's complement** - it has only one zero; this is its main advantage.

   **Remember for the exam (n bits):**

   | System | Range | Zeros |
   |---|---|---|
   | Sign-magnitude | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | two |
   | 1's complement | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | two |
   | 2's complement | $-2^{n-1}$ to $+(2^{n-1}-1)$ | one |

   - For 8 bits: sign-magnitude and 1's complement give −127 to +127; 2's complement gives −128 to +127.
   - Because the spare pattern is not wasted on −0, 2's complement gets one extra negative number.

   </blockquote>
   </details>

4. **The 2's complement representation of (539)$_{10}$ in hexadecimal is** *[nipu bhai mcq 195]*  
   (a) ABE  
   (b) DBC  
   (c) DE5  
   (d) 9E7

   answer: c — DE5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DE5.** 539 in hex is 21B; in 12 bits (3 hex digits) its 2's complement is 1000₁₆ − 21B₁₆ = DE5₁₆.

   The *2's complement* of an n-digit number N in base 2 equals $2^n - N$. Since 3 hex digits are exactly 12 bits, we can do the same thing directly in hex: subtract from $16^3$ = 1000₁₆.

   Step 1: convert 539 to hex.

   - 539 ÷ 16 = 33 remainder 11 (B)
   - 33 ÷ 16 = 2 remainder 1
   - 2 ÷ 16 = 0 remainder 2
   - So 539 = **21B₁₆** (check: 2×256 + 1×16 + 11 = 539).

   Step 2: find the 15's complement (subtract each digit from F) and add 1.

   - F − 2 = D, F − 1 = E, F − B = 4, giving **DE4**
   - DE4 + 1 = **DE5**

   Check in binary: 21B = 0010 0001 1011. Flip the bits: 1101 1110 0100 = DE4. Add 1: 1101 1110 0101 = DE5.

   Why the other options are wrong:

   - **(a) ABE**, **(b) DBC** and **(d) 9E7** - none of them adds with 21B to give 1000₁₆. For example, 21B + DE5 = 1000, which is the test of a true 2's complement.

   **Remember for the exam:**

   - 2's complement in hex = 15's complement (F minus each digit) + 1.
   - Quick check: N + (2's complement of N) = $16^k$ (a 1 followed by k zeros).
   - 1's complement of a binary number = 15's complement of its hex form, digit by digit.
   - Radix complement = $r^n - N$; diminished radix complement = $(r^n - 1) - N$.

   </blockquote>
   </details>

5. **The decimal value 0.25** *[nipu bhai mcq 195]*  
   (a) Is equivalent to the binary value 0.1  
   (b) is equivalent to the binary value 0.01  
   (c) is equivalent to the binary value 0.00111  
   (d) Cannot be represented precisely in binary

   answer: b — is equivalent to the binary value 0.01  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) is equivalent to the binary value 0.01.** 0.25 = 1/4 = $2^{-2}$, and the second place after the binary point has weight $2^{-2}$.

   In binary, the places after the point have the weights 1/2, 1/4, 1/8, 1/16 and so on ($2^{-1}$, $2^{-2}$, $2^{-3}$, ...). So:

   - 0.1₂ = 1/2 = 0.5
   - 0.01₂ = 1/4 = **0.25**
   - 0.001₂ = 1/8 = 0.125

   You can also use the *multiply-by-2* method for decimal fractions. Multiply the fraction by 2 and write down the whole-number part each time:

   - 0.25 × 2 = 0.5 → bit 0
   - 0.5 × 2 = 1.0 → bit 1, and the fraction is now 0, so stop.

   Reading the bits from top to bottom gives **0.01**.

   Why the other options are wrong:

   - **(a) 0.1** - that equals 0.5, not 0.25.
   - **(c) 0.00111** - that equals 1/8 + 1/16 + 1/32 = 0.21875.
   - **(d) Cannot be represented precisely** - 0.25 is a power of 2, so it is exact. Fractions like 0.1 or 0.2 are the ones that repeat forever in binary.

   **Remember for the exam:**

   | Decimal | Binary |
   |---|---|
   | 0.5 | 0.1 |
   | 0.25 | 0.01 |
   | 0.125 | 0.001 |
   | 0.75 | 0.11 |
   | 0.0625 | 0.0001 |

   - A decimal fraction is exact in binary only if its denominator (in lowest terms) is a power of 2.

   </blockquote>
   </details>

6. **A half byte is known as** *[nipu bhai mcq 195]*  
   (a) Bug  
   (b) Nibble  
   (c) Data  
   (d) Bit

   answer: b — Nibble  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Nibble.** Half a byte is 4 bits, and a group of 4 bits is called a nibble.

   A *bit* is the smallest unit of data, a single 0 or 1. A *byte* is 8 bits. Half of that, 4 bits, is a *nibble* (sometimes spelled nybble). One nibble can hold 16 different values (0000 to 1111), so one hexadecimal digit fits exactly in one nibble. That is why one byte is always written as two hex digits, like 3F.

   Why the other options are wrong:

   - **(a) Bug** - a bug is an error in a program, not a unit of data.
   - **(c) Data** - data is a general word for information, not a fixed size.
   - **(d) Bit** - a bit is only one binary digit, which is one-eighth of a byte.

   **Remember for the exam:**

   | Unit | Size |
   |---|---|
   | Bit | 1 binary digit |
   | Nibble | 4 bits |
   | Byte | 8 bits |
   | Word | depends on the CPU (16, 32 or 64 bits) |
   | 1 KB | 1024 bytes |

   - One hex digit = one nibble; one BCD digit is also stored in one nibble.

   </blockquote>
   </details>

7. **The square 23 (answer in octol).** *[nipu bhai mcq 195]*  
   (a) 529  
   (b) 539  
   (c) 551  
   (d) 650

   answer: c — 551  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 551.** Read 23 as an octal number: (23)₈ = 19, and 19² = 361 = (551)₈.

   Step 1: convert (23)₈ to decimal.

   - (23)₈ = 2×8 + 3 = **19**

   Step 2: square it.

   - 19 × 19 = **361**

   Step 3: convert 361 back to octal by repeated division by 8.

   - 361 ÷ 8 = 45 remainder **1**
   - 45 ÷ 8 = 5 remainder **5**
   - 5 ÷ 8 = 0 remainder **5**
   - Read the remainders from bottom to top: **(551)₈**

   Check: 5×64 + 5×8 + 1 = 320 + 40 + 1 = 361.

   The question is worded loosely. It means "square of (23)₈, answer in octal". If 23 were decimal, the square would be 529 in decimal, which is 1021 in octal, so that reading does not fit an octal answer.

   Why the other options are wrong:

   - **(a) 529** - this is 23² in decimal, not an octal result.
   - **(b) 539** - this has no match; 539 is not a square.
   - **(d) 650** - (650)₈ = 424, which is not 361.

   **Remember for the exam:**

   - Any base → decimal: multiply each digit by its place value ($8^0, 8^1, 8^2$, ...) and add.
   - Decimal → any base: divide by the base again and again, then read the remainders from bottom to top.
   - An octal number can only use digits 0 to 7, so 529 and 539 cannot even be valid octal numbers.
   - Octal ↔ binary: each octal digit = 3 bits.

   </blockquote>
   </details>

8. **If (123)$_5$ = (X3)$_Y$ then the number of possible values of x is** *[nipu bhai mcq 196]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** (123)₅ = 38, so x·y + 3 = 38 gives x·y = 35. Only (x, y) = (1, 35) and (5, 7) are valid, so x can take 2 values.

   Step 1: convert (123)₅ to decimal.

   - 1×25 + 2×5 + 3 = 25 + 10 + 3 = **38**

   Step 2: write (x3)ᵧ in decimal.

   - (x3)ᵧ = x·y + 3

   Step 3: set them equal.

   - x·y + 3 = 38, so **x·y = 35**

   Step 4: apply the rules of a number base.

   - Every digit must be smaller than the base, so **x < y** and **3 < y** (y is at least 4).
   - x is a leading digit, so x ≥ 1.

   Factor pairs of 35: (1, 35), (5, 7), (7, 5), (35, 1).

   | x | y | x < y and y > 3? |
   |---|---|---|
   | 1 | 35 | yes |
   | 5 | 7 | yes |
   | 7 | 5 | no (digit 7 is not allowed in base 5) |
   | 35 | 1 | no |

   So x can be **1 or 5**: two values.

   Why the other options are wrong:

   - **(a) 4** - counts all four factor pairs without checking the digit rule.
   - **(b) 3** and **(d) 1** - do not match the two valid pairs found above.

   **Remember for the exam:**

   - In base b, the allowed digits are 0 to b − 1, so every digit must be less than the base.
   - The smallest possible base is (largest digit in the number) + 1.
   - A similar GATE question, (123)₅ = (x8)ᵧ, gives x·y = 30 with y > 8, and the answer there is 3 solutions.

   </blockquote>
   </details>

9. **The binary equivalent of the decimal number 0.4375 is** *[nipu bhai mcq 196]*  
   (a) 0.0111  
   (b) 0.1011  
   (c) 0.1100  
   (d) 0.1010

   answer: a — 0.0111  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0.0111.** 0.4375 = 0.25 + 0.125 + 0.0625 = $2^{-2} + 2^{-3} + 2^{-4}$, which is 0.0111 in binary.

   Use the *multiply-by-2* method. Multiply the fraction by 2 again and again. The whole-number part (0 or 1) of each result is the next bit after the binary point:

   | Step | Calculation | Bit |
   |---|---|---|
   | 1 | 0.4375 × 2 = 0.875 | 0 |
   | 2 | 0.875 × 2 = 1.75 | 1 |
   | 3 | 0.75 × 2 = 1.5 | 1 |
   | 4 | 0.5 × 2 = 1.0 | 1 |

   The fraction is now 0, so stop. Read the bits from top to bottom: **0.0111**.

   Check: 0×(1/2) + 1×(1/4) + 1×(1/8) + 1×(1/16) = 0.25 + 0.125 + 0.0625 = 0.4375.

   Why the other options are wrong:

   - **(b) 0.1011** - equals 0.5 + 0.125 + 0.0625 = 0.6875.
   - **(c) 0.1100** - equals 0.5 + 0.25 = 0.75.
   - **(d) 0.1010** - equals 0.5 + 0.125 = 0.625.

   **Remember for the exam:**

   - Integer part → divide by 2, read remainders bottom to top.
   - Fraction part → multiply by 2, read whole parts top to bottom.
   - Place values after the binary point: 0.5, 0.25, 0.125, 0.0625, 0.03125.
   - 0.4375 = 7/16, and 7 = 0111, so the answer is "0111 shifted 4 places right".

   </blockquote>
   </details>

10. **Negative numbers can't be represented in** *[nipu bhai mcq 196]*  
   (a) Signed magnitude form  
   (b) 1's complement form  
   (c) 2's complement form  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** Sign-magnitude, 1's complement and 2's complement were all designed to represent negative numbers, so there is no listed form that cannot do it.

   All three are *signed number* systems. In each one, the leftmost bit (MSB) tells the sign: 0 for positive and 1 for negative.

   - **Sign-magnitude:** MSB is the sign, the rest is the size. −5 in 8 bits = 1000 0101.
   - **1's complement:** flip every bit of the positive number. −5 = 1111 1010.
   - **2's complement:** flip every bit and add 1. −5 = 1111 1011.

   Since every option (a), (b) and (c) *can* represent negative numbers, the statement "negative numbers can't be represented in ..." is false for all of them. So the answer is "None of these".

   Why the other options are wrong:

   - **(a) Signed magnitude form** - it represents negatives using the sign bit.
   - **(b) 1's complement form** - it represents negatives by inverting the bits.
   - **(c) 2's complement form** - it is the most common way computers store negatives.

   **Remember for the exam:**

   - Plain *unsigned* binary is the form that cannot show negative numbers; n unsigned bits cover 0 to $2^n - 1$.
   - Sign-magnitude and 1's complement have two zeros (+0 and −0); 2's complement has one.
   - 8-bit ranges: sign-magnitude and 1's complement −127 to +127; 2's complement −128 to +127.
   - Modern CPUs use 2's complement because addition and subtraction use the same adder circuit.

   </blockquote>
   </details>

11. **(10110011100011110000)$_2$ in base 32 is** *[nipu bhai mcq 196]*  
   (a) 2214716  
   (b) 1192331  
   (c) 119716  
   (d) 11142316

   answer: a — 2214716  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2214716.** Since 32 = $2^5$, group the bits in fives from the right: 10110 01110 00111 10000 = 22, 14, 7, 16.

   Each base-32 digit stands for exactly 5 bits, just as each hex digit stands for 4 bits and each octal digit for 3 bits. So you can convert by grouping, with no division needed.

   The number has 20 bits, which splits evenly into four groups of 5:

   | Group | 10110 | 01110 | 00111 | 10000 |
   |---|---|---|---|---|
   | Value | 16+4+2 = 22 | 8+4+2 = 14 | 4+2+1 = 7 | 16 |

   So the base-32 digits are 22, 14, 7, 16. The option writes them side by side as **2214716** (that is, 22 | 14 | 7 | 16). (Base-32 needs 32 digit symbols, so exam options like this one simply write the decimal value of each digit side by side.)

   Why the other options are wrong:

   - **(b) 1192331**, **(c) 119716** and **(d) 11142316** - these come from grouping the bits wrongly (for example, starting from the left or using groups of the wrong size).

   **Remember for the exam:**

   | Base | Power of 2 | Bits per digit |
   |---|---|---|
   | 4 | $2^2$ | 2 |
   | 8 (octal) | $2^3$ | 3 |
   | 16 (hex) | $2^4$ | 4 |
   | 32 | $2^5$ | 5 |

   - Always group integer bits starting from the right (the binary point), and add leading zeros to the last group if needed.
   - For a fraction part, group starting from the binary point going right, padding zeros at the end.

   </blockquote>
   </details>

12. **(1101101.1011)$_2$ = ( )$_{10}$** *[nipu bhai mcq 197]*  
   (a) 109.6875  
   (b) 109.7865  
   (c) 109.6880  
   (d) 119.08

   answer: a — 109.6875  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 109.6875.** The integer part 1101101 = 109, and the fraction part .1011 = 0.5 + 0.125 + 0.0625 = 0.6875.

   To convert binary to decimal, multiply each bit by its place value and add. Place values to the left of the point are 1, 2, 4, 8, ... and to the right they are 1/2, 1/4, 1/8, 1/16, ...

   **Integer part 1101101:**

   | Bit | 1 | 1 | 0 | 1 | 1 | 0 | 1 |
   |---|---|---|---|---|---|---|---|
   | Weight | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

   64 + 32 + 8 + 4 + 1 = **109**

   **Fraction part .1011:**

   | Bit | 1 | 0 | 1 | 1 |
   |---|---|---|---|---|
   | Weight | 0.5 | 0.25 | 0.125 | 0.0625 |

   0.5 + 0.125 + 0.0625 = **0.6875**

   Total = 109 + 0.6875 = **109.6875**.

   Why the other options are wrong:

   - **(b) 109.7865** and **(c) 109.6880** - the integer part is right but the fraction is wrong; a 4-bit binary fraction is always a multiple of 1/16 = 0.0625.
   - **(d) 119.08** - both parts are wrong.

   **Remember for the exam:**

   - A binary fraction with k bits always ends in a multiple of $2^{-k}$, so its decimal form ends in 5 (like .5, .25, .125, .0625).
   - Shortcut: .1011 = 1011₂ / 16 = 11/16 = 0.6875.
   - Useful powers: $2^6$ = 64, $2^7$ = 128, $2^{-4}$ = 0.0625.

   </blockquote>
   </details>

13. **The decimal number + 122 is expressed in 2's complement form as** *[nipu bhai mcq 197]*  
   (a) 01111010  
   (b) 10000101  
   (c) 01001011  
   (d) 01110010

   answer: a — 01111010  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 01111010.** In 2's complement, a positive number is stored as its normal binary form with a 0 sign bit, and 122 = 64 + 32 + 16 + 8 + 2 = 0111 1010.

   In *2's complement*, only negative numbers are changed (flip the bits and add 1). Positive numbers stay as they are, with the leftmost bit (MSB) equal to 0.

   Convert 122 to 8-bit binary:

   | Weight | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
   |---|---|---|---|---|---|---|---|---|
   | Bit | 0 | 1 | 1 | 1 | 1 | 0 | 1 | 0 |

   64 + 32 + 16 + 8 + 2 = 122, so +122 = **01111010**. The MSB is 0, which marks it as positive. Since 122 is within the 8-bit range (−128 to +127), 8 bits are enough.

   Why the other options are wrong:

   - **(b) 10000101** - this is the 1's complement of 01111010, so it stands for −122 in 1's complement form.
   - **(c) 01001011** - equals 64 + 8 + 2 + 1 = 75.
   - **(d) 01110010** - equals 64 + 32 + 16 + 2 = 114.

   **Remember for the exam:**

   - +122 = 01111010; −122 in 1's complement = 10000101; −122 in 2's complement = 10000110.
   - Positive numbers look the same in sign-magnitude, 1's complement and 2's complement.
   - An 8-bit 2's complement number is negative exactly when its MSB is 1.

   </blockquote>
   </details>

14. **The 9's complement of 33 is** *[nipu bhai mcq 197]*  
   (a) 33  
   (b) 44  
   (c) 39  
   (d) 66

   answer: d — 66  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 66.** The 9's complement of a decimal number is found by subtracting each digit from 9: 9 − 3 = 6 and 9 − 3 = 6, giving 66.

   The *9's complement* is the decimal version of the 1's complement in binary. For an n-digit number N, it equals $(10^n - 1) - N$. For a 2-digit number, that is 99 − N:

   - 99 − 33 = **66**

   Doing it digit by digit gives the same result: each 3 becomes 9 − 3 = 6.

   The 9's complement is used to do subtraction by addition. For example, to find A − B you can add A to the 9's complement of B and handle the end-around carry, just like 1's complement subtraction in binary.

   Why the other options are wrong:

   - **(a) 33** - this is the number itself, not its complement.
   - **(b) 44** - 33 + 44 = 77, not 99.
   - **(c) 39** - 33 + 39 = 72, not 99.

   **Remember for the exam:**

   | Base | Diminished radix complement | Radix complement |
   |---|---|---|
   | 10 (decimal) | 9's complement = $(10^n - 1) - N$ | 10's complement = $10^n - N$ |
   | 2 (binary) | 1's complement (flip bits) | 2's complement (flip bits + 1) |

   - 10's complement = 9's complement + 1. So the 10's complement of 33 is 67.
   - Quick check: a number plus its 9's complement is always all 9s (33 + 66 = 99).

   </blockquote>
   </details>

15. **The 10's complement of 15 is** *[nipu bhai mcq 197]*  
   (a) 85  
   (b) 65  
   (c) 45  
   (d) 25

   answer: a — 85  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 85.** The 10's complement of an n-digit number N is $10^n - N$; for 15 that is 100 − 15 = 85.

   The *10's complement* is the decimal version of the binary 2's complement. There are two easy ways to find it:

   - **Formula:** 15 has 2 digits, so 10's complement = $10^2$ − 15 = 100 − 15 = **85**.
   - **Two steps:** first take the 9's complement (subtract each digit from 9): 99 − 15 = 84. Then add 1: 84 + 1 = **85**.

   Both methods agree.

   Why the other options are wrong:

   - **(b) 65**, **(c) 45** and **(d) 25** - none of them adds with 15 to give 100 (15 + 65 = 80, 15 + 45 = 60, 15 + 25 = 40).

   **Remember for the exam:**

   - 9's complement of 15 = 84; 10's complement of 15 = 85.
   - Check: N + its 10's complement = $10^n$ (15 + 85 = 100).
   - Subtraction with 10's complement: A − B = A + (10's complement of B), then drop the final carry. Example: 72 − 15 = 72 + 85 = 157 → drop the carry 1 → 57.
   - If there is no carry, the answer is negative: take the 10's complement of the sum and put a minus sign.
   - The binary twins: 9's ↔ 1's complement, 10's ↔ 2's complement.

   </blockquote>
   </details>

16. **The binary equivalent of (33)$_{10}$** *[nipu bhai mcq 197]*  
   (a) 100001  
   (b) 0010001  
   (c) 100011  
   (d) None of these

   answer: a — 100001  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 100001.** 33 = 32 + 1 = $2^5 + 2^0$, so the bits for 32 and 1 are 1 and the rest are 0: 100001.

   Use repeated division by 2 and read the remainders from bottom to top:

   | Division | Quotient | Remainder |
   |---|---|---|
   | 33 ÷ 2 | 16 | 1 |
   | 16 ÷ 2 | 8 | 0 |
   | 8 ÷ 2 | 4 | 0 |
   | 4 ÷ 2 | 2 | 0 |
   | 2 ÷ 2 | 1 | 0 |
   | 1 ÷ 2 | 0 | 1 |

   Reading from bottom to top gives **100001**.

   Why the other options are wrong:

   - **(b) 0010001** - equals 16 + 1 = 17.
   - **(c) 100011** - equals 32 + 2 + 1 = 35.
   - **(d) None of these** - wrong, because (a) is correct.

   **Remember for the exam:**

   - Powers of 2: 1, 2, 4, 8, 16, 32, 64, 128, 256.
   - A number of the form $2^k + 1$ is a 1, then (k − 1) zeros, then a 1: 9 = 1001, 17 = 10001, 33 = 100001, 65 = 1000001.
   - 33 in octal = 41, in hex = 21.

   </blockquote>
   </details>

17. **1101 – 0011 = ?** *[nipu bhai mcq 198]*  
   (a) 0110  
   (b) 0101  
   (c) 1010  
   (d) 0111

   answer: c — 1010  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1010.** 1101₂ = 13 and 0011₂ = 3, and 13 − 3 = 10 = 1010₂.

   You can check this in decimal or do it directly in binary.

   **In decimal:** 1101 = 8 + 4 + 1 = 13, and 0011 = 2 + 1 = 3. So 13 − 3 = 10, and 10 = 8 + 2 = **1010**.

   **Directly in binary (right to left):**

   - Bit 0: 1 − 1 = 0
   - Bit 1: 0 − 1 cannot be done, so borrow from bit 2. Now 10₂ − 1 = 1.
   - Bit 2: it was 1, but it lent 1, so it is now 0. 0 − 0 = 0.
   - Bit 3: 1 − 0 = 1

   Result: **1010**.

   **With 2's complement:** 2's complement of 0011 = 1101. Then 1101 + 1101 = 11010. Drop the carry → 1010.

   Why the other options are wrong:

   - **(a) 0110** = 6, **(b) 0101** = 5 and **(d) 0111** = 7 - none of them equals 10.

   **Remember for the exam:**

   | A − B | Difference | Borrow |
   |---|---|---|
   | 0 − 0 | 0 | 0 |
   | 1 − 0 | 1 | 0 |
   | 1 − 1 | 0 | 0 |
   | 0 − 1 | 1 | 1 |

   - A − B = A + (2's complement of B); if a carry comes out, drop it and the result is positive.

   </blockquote>
   </details>

18. **The result of the addition of the binary numbers 1101.111 and 1100.010 is** *[nipu bhai mcq 198]*  
   (a) 11011.111  
   (b) 11010.111  
   (c) 11010.001  
   (d) 11011.010

   answer: c — 11010.001  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 11010.001.** 1101.111 = 13.875 and 1100.010 = 12.25, and their sum 26.125 is 11010.001 in binary.

   **Check in decimal:**

   - 1101.111 = 8 + 4 + 1 + 0.5 + 0.25 + 0.125 = 13.875
   - 1100.010 = 8 + 4 + 0.25 = 12.25
   - Sum = 26.125 = 16 + 8 + 2 + 0.125 = **11010.001**

   **Direct binary addition** (line up the binary points, then add from right to left):

   ```text
      1101.111
    + 1100.010
    ----------
     11010.001
   ```

   - Fraction bits, right to left: 1 + 0 = 1; 1 + 1 = 0 carry 1; 1 + 0 + 1 = 0 carry 1.
   - Integer bits: 1 + 0 + 1 = 0 carry 1; 0 + 0 + 1 = 1; 1 + 1 = 0 carry 1; 1 + 1 + 1 = 1 carry 1; the final carry gives a new leftmost 1.

   Why the other options are wrong:

   - **(a) 11011.111** = 27.875 and **(b) 11010.111** = 26.875 - these ignore the carries from the fraction part.
   - **(d) 11011.010** = 27.25 - wrong.

   **Remember for the exam:**

   | A + B | Sum | Carry |
   |---|---|---|
   | 0 + 0 | 0 | 0 |
   | 0 + 1 | 1 | 0 |
   | 1 + 1 | 0 | 1 |
   | 1 + 1 + 1 | 1 | 1 |

   - Always line up the binary points before adding, just like decimal points.

   </blockquote>
   </details>

19. **With 2's complement representation, the range of values that can be represented on the data bus of 8-bit microprocessor is given by** *[nipu bhai mcq 199]*  
   (a) –128 to +127  
   (b) –127 to +128  
   (c) –127 to +127  
   (d) –256 to +256

   answer: a — –128 to +127  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) –128 to +127.** An n-bit 2's complement number covers $-2^{n-1}$ to $+(2^{n-1}-1)$; with n = 8 this is −128 to +127.

   An 8-bit data bus carries 8 bits at a time, so there are $2^8$ = 256 different patterns. In 2's complement:

   - Patterns with MSB = 0 (0000 0000 to 0111 1111) are 0 and the positives, 0 to **+127**.
   - Patterns with MSB = 1 (1000 0000 to 1111 1111) are the negatives, **−128** to −1.

   Zero has only one pattern (0000 0000) in 2's complement. So the spare pattern goes to one extra negative number. That is why the range is not symmetric: −128 is allowed, but +128 is not. 1000 0000 stands for −128.

   Why the other options are wrong:

   - **(b) –127 to +128** - +128 needs 9 bits in 2's complement.
   - **(c) –127 to +127** - this is the 8-bit range of sign-magnitude and 1's complement, which waste one pattern on −0.
   - **(d) –256 to +256** - that would need about 10 bits.

   **Remember for the exam:**

   | Bits | Unsigned | 2's complement | Sign-mag / 1's comp |
   |---|---|---|---|
   | 4 | 0 to 15 | −8 to +7 | −7 to +7 |
   | 8 | 0 to 255 | −128 to +127 | −127 to +127 |
   | 16 | 0 to 65535 | −32768 to +32767 | −32767 to +32767 |

   - In C, a `signed char` is 8 bits: −128 to 127.
   - Adding 1 to +127 in 8-bit 2's complement gives −128; this is called *overflow*.

   </blockquote>
   </details>

20. **Determine the value of x if (211)$_x$ = (152)$_8$** *[nipu bhai mcq 225]*  
   (a) –7.5  
   (b) – 6.5  
   (c) 7  
   (d) 0

   answer: c — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 7.** (152)₈ = 106, so 2x² + x + 1 = 106. This gives x = 7 or x = −7.5, and a base must be a positive whole number, so x = 7.

   Step 1: convert (152)₈ to decimal.

   - 1×64 + 5×8 + 2 = 64 + 40 + 2 = **106**

   Step 2: write (211)ₓ in decimal.

   - 2·x² + 1·x + 1

   Step 3: set them equal and solve.

   - 2x² + x + 1 = 106
   - 2x² + x − 105 = 0
   - Factor: (x − 7)(2x + 15) = 0
   - So x = 7 or x = −15/2 = −7.5

   Step 4: pick the valid root. A number base must be a positive integer, and it must be larger than every digit used (the largest digit in 211 is 2). x = 7 works. −7.5 does not.

   Check: (211)₇ = 2×49 + 7 + 1 = 98 + 8 = 106. Correct.

   Why the other options are wrong:

   - **(a) −7.5** - it solves the equation, but a base cannot be negative or a fraction.
   - **(b) −6.5** - it does not even solve the equation.
   - **(d) 0** - a base of 0 is meaningless.

   **Remember for the exam:**

   - To find an unknown base: convert both sides to decimal, make an equation, and keep only the positive integer root.
   - The base must be greater than the largest digit in the number.
   - Octal place values: 1, 8, 64, 512.

   </blockquote>
   </details>

21. **Multiplication of (296)$_{12}$ and (57)$_{12}$ is** *[nipu bhai mcq 225]*  
   (a) 11706  
   (b) 13706  
   (c) 12706  
   (d) None of these

   answer: b — 13706  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 13706.** (296)₁₂ = 402 and (57)₁₂ = 67; 402 × 67 = 26934, which is (13706)₁₂.

   The easiest way is to convert to decimal, multiply, and convert back.

   Step 1: convert to decimal (place values in base 12 are 1, 12, 144, 1728, 20736).

   - (296)₁₂ = 2×144 + 9×12 + 6 = 288 + 108 + 6 = **402**
   - (57)₁₂ = 5×12 + 7 = **67**

   Step 2: multiply.

   - 402 × 67 = **26934**

   Step 3: convert 26934 to base 12 by repeated division.

   | Division | Quotient | Remainder |
   |---|---|---|
   | 26934 ÷ 12 | 2244 | 6 |
   | 2244 ÷ 12 | 187 | 0 |
   | 187 ÷ 12 | 15 | 7 |
   | 15 ÷ 12 | 1 | 3 |
   | 1 ÷ 12 | 0 | 1 |

   Reading the remainders from bottom to top gives **(13706)₁₂**.

   Check: 1×20736 + 3×1728 + 7×144 + 0×12 + 6 = 20736 + 5184 + 1008 + 6 = 26934.

   Why the other options are wrong:

   - **(a) 11706** and **(c) 12706** - they differ in the 1728s place and give 23478 and 25206, not 26934.
   - **(d) None of these** - wrong, because (b) is correct.

   **Remember for the exam:**

   - For arithmetic in an unusual base, convert to decimal, do the work, and convert back.
   - Base 12 uses digits 0 to 9 plus two extra symbols (often A = 10, B = 11).
   - Powers of 12: 12, 144, 1728, 20736.

   </blockquote>
   </details>

22. **(11)$_2$ + (22)$_3$ + (44)$_5$ + (66)$_7$ is** *[nipu bhai mcq 225]*  
   (a) (55)$_6$  
   (b) (155)$_6$  
   (c) (555)$_6$  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** The sum is 3 + 8 + 24 + 48 = 83 in decimal, which is (215)₆, and that is not among the options.

   Step 1: convert each number to decimal.

   | Number | Working | Decimal |
   |---|---|---|
   | (11)₂ | 1×2 + 1 | 3 |
   | (22)₃ | 2×3 + 2 | 8 |
   | (44)₅ | 4×5 + 4 | 24 |
   | (66)₇ | 6×7 + 6 | 48 |

   Step 2: add: 3 + 8 + 24 + 48 = **83**.

   Step 3: convert 83 to base 6.

   - 83 ÷ 6 = 13 remainder 5
   - 13 ÷ 6 = 2 remainder 1
   - 2 ÷ 6 = 0 remainder 2
   - Bottom to top: **(215)₆**

   Check: 2×36 + 1×6 + 5 = 72 + 6 + 5 = 83.

   Why the other options are wrong:

   - **(a) (55)₆** = 5×6 + 5 = 35.
   - **(b) (155)₆** = 36 + 30 + 5 = 71.
   - **(c) (555)₆** = 180 + 30 + 5 = 215 (a common trap: it is 215 in decimal, not 215 in base 6).

   **Remember for the exam:**

   - Each number here has the pattern "dd" in base (d + 1), and such a number equals $d(b + 1)$. So (11)₂ = 1×3, (22)₃ = 2×4, (44)₅ = 4×6, (66)₇ = 6×8.
   - The largest 2-digit number in base b is $b^2 - 1$, e.g. (66)₇ = 48 = 49 − 1.

   </blockquote>
   </details>

23. **10th element of base-3 number system is** *[nipu bhai mcq 225]*  
   (a) 22  
   (b) 12  
   (c) 100  
   (d) None of these

   answer: c — 100  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 100.** Counting in base 3 from zero gives 0, 1, 2, 10, 11, 12, 20, 21, 22, 100, so the 10th number is 100.

   Base 3 (ternary) uses only the digits 0, 1 and 2. When a digit passes 2, it goes back to 0 and carries 1 to the next place, just as 9 rolls over to 10 in decimal.

   | Position | 1st | 2nd | 3rd | 4th | 5th | 6th | 7th | 8th | 9th | 10th |
   |---|---|---|---|---|---|---|---|---|---|---|
   | Base 3 | 0 | 1 | 2 | 10 | 11 | 12 | 20 | 21 | 22 | 100 |
   | Decimal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

   The 10th element is decimal 9, and 9 = $3^2$, which is written **100** in base 3.

   Note: the answer assumes counting starts at 0, which is the standard convention. If you started counting at 1, the 10th element would be decimal 10 = 101₃, which is not an option.

   Why the other options are wrong:

   - **(a) 22** - this is the 9th element (decimal 8), the largest 2-digit base-3 number.
   - **(b) 12** - this is the 6th element (decimal 5).

   **Remember for the exam:**

   - In base b, the number b itself is written 10, and $b^2$ is written 100.
   - The largest n-digit number in base b is $b^n - 1$ (in base 3: 22₃ = 8).
   - Base 3 place values: 1, 3, 9, 27, 81.

   </blockquote>
   </details>

24. **When we subtract 3 from 2, the answer is------** *[nipu bhai mcq 228]*  
   (a) 0001  
   (b) 1101  
   (c) 0101  
   (d) 1111

   answer: d — 1111  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1111.** 2 − 3 = −1, and in 4-bit 2's complement −1 is written as `1111`.

   Computers do subtraction by adding the *2's complement* (the negative form) of the second number. The 2's complement of a number is found by flipping every bit (1's complement) and then adding 1.

   - Step 1: 2 = `0010`, 3 = `0011`.
   - Step 2: 2's complement of 3 → flip `0011` to `1100`, add 1 → `1101` (this is −3).
   - Step 3: Add: `0010` + `1101` = `1111`.
   - Step 4: There is no carry out, so the result is negative and already in 2's complement form. `1111` = −1.

   Check: flip `1111` → `0000`, add 1 → `0001` = 1, so `1111` means −1.

   Why the other options are wrong:
   - (a) `0001` is +1, the answer to 3 − 2, not 2 − 3.
   - (b) `1101` is −3, the 2's complement of 3 only, not the final result.
   - (c) `0101` is +5.

   **Remember for the exam**
   - 2's complement of N = 1's complement + 1.
   - In 2's complement subtraction, a carry out means the answer is positive (drop the carry); no carry means the answer is negative.
   - All 1s (`1111`, `11111111`) always means −1 in 2's complement.
   - 4-bit 2's complement range: −8 to +7; n bits: $-2^{n-1}$ to $2^{n-1}-1$.

   </blockquote>
   </details>

25. **Any signed negative binary number is recognized by its ______** *[nipu bhai mcq 231]*  
   (a) MSB  
   (b) LSB  
   (c) Byte  
   (d) Nibble

   answer: a — MSB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) MSB.** In a signed binary number, the *Most Significant Bit* (MSB, the leftmost bit) is the sign bit. A 1 there means the number is negative.

   In signed representations (sign-magnitude, 1's complement and 2's complement) the leftmost bit is kept for the sign. 0 means positive (or zero) and 1 means negative. For example, in 8-bit 2's complement, `10000101` is negative because its MSB is 1, and `00000101` is +5.

   Why the other options are wrong:
   - (b) LSB (*Least Significant Bit*, the rightmost bit) tells whether a number is even (0) or odd (1), not its sign.
   - (c) A byte is a group of 8 bits, not a sign marker.
   - (d) A nibble is a group of 4 bits, not a sign marker.

   **Remember for the exam**
   - Sign bit = MSB; 0 → positive, 1 → negative.
   - Sign-magnitude and 1's complement both have two zeros (+0 and −0); 2's complement has only one zero.
   - 8-bit ranges: sign-magnitude and 1's complement −127 to +127; 2's complement −128 to +127.
   - LSB = 0 → even number; LSB = 1 → odd number.

   </blockquote>
   </details>

26. **What is the binary equivalent of decimal 25?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10101  
   (b) 11010  
   (c) 10011  
   (d) 11001

   answer: d — 11001  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 11001.** 25 = 16 + 8 + 1, so the bits for 16, 8 and 1 are 1 and the rest are 0: `11001`.

   To change a decimal number to binary, divide by 2 again and again and write down the remainders. Then read the remainders from bottom to top.

   | Division | Quotient | Remainder |
   |---|---|---|
   | 25 ÷ 2 | 12 | 1 |
   | 12 ÷ 2 | 6 | 0 |
   | 6 ÷ 2 | 3 | 0 |
   | 3 ÷ 2 | 1 | 1 |
   | 1 ÷ 2 | 0 | 1 |

   Reading upward gives `11001`. Check: $1\times16 + 1\times8 + 0\times4 + 0\times2 + 1\times1 = 25$.

   Why the other options are wrong:
   - (a) `10101` = 16 + 4 + 1 = 21.
   - (b) `11010` = 16 + 8 + 2 = 26.
   - (c) `10011` = 16 + 2 + 1 = 19.

   **Remember for the exam**
   - Place values: 1, 2, 4, 8, 16, 32, 64, 128.
   - An odd number always ends in 1 in binary; an even number ends in 0.
   - Quick ones: 10 = `1010`, 15 = `1111`, 16 = `10000`, 31 = `11111`, 32 = `100000`.

   </blockquote>
   </details>

27. **The IEEE 754 single-precision hexadecimal representation of 10.25 is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 41A40000  
   (b) 41240000  
   (c) 40A40000  
   (d) 41200000

   answer: b — 41240000  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 41240000.** 10.25 = `1010.01` in binary = $1.01001 \times 2^3$. Sign = 0, biased exponent = 3 + 127 = 130 = `10000010`, mantissa = `0100100…0`, which gives `0x41240000`.

   IEEE 754 *single precision* stores a real number in 32 bits: 1 sign bit, 8 exponent bits and 23 mantissa (fraction) bits. The exponent is stored with a *bias* of 127, which means we add 127 to the real exponent. The leading 1 before the binary point is not stored (it is the *hidden bit*).

   ![IEEE 754 single precision layout: 1 sign bit, 8 exponent bits and 23 mantissa bits, 32 bits in total](images/dld-ieee-754-single-precision-format.jpg)
   *Figure: IEEE 754 single-precision format. Source: GeeksforGeeks.*

   - Step 1: 10 = `1010`, 0.25 = `.01`, so 10.25 = `1010.01`.
   - Step 2: Normalize: `1.01001` × $2^3$.
   - Step 3: Sign = 0 (positive). Exponent = 3 + 127 = 130 = `10000010`.
   - Step 4: Mantissa = bits after the point: `01001` then 18 zeros.
   - Step 5: Join: `0 10000010 01001000000000000000000`.
   - Step 6: Group in 4s: `0100 0001 0010 0100 0000 0000 0000 0000` = `4 1 2 4 0 0 0 0`.

   Why the other options are wrong:
   - (a) `41A40000` has exponent 131 (one too high), so it equals 20.5, not 10.25.
   - (c) `40A40000` has exponent 129, so it equals 5.125.
   - (d) `41200000` equals exactly 10.0 (the 0.25 part is missing).

   **Remember for the exam**
   | Format | Total bits | Sign | Exponent | Mantissa | Bias |
   |---|---|---|---|---|---|
   | Single | 32 | 1 | 8 | 23 | 127 |
   | Double | 64 | 1 | 11 | 52 | 1023 |

   - Exponent all 0s → zero or denormal; all 1s → infinity or NaN.
   - 1.0 in single precision = `0x3F800000`.

   </blockquote>
   </details>

28. **The 8-bit two's complement representation of -58 is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 11000101  
   (b) 11000110  
   (c) 00111010  
   (d) 10111010

   answer: b — 11000110  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 11000110.** Write +58 in 8 bits, flip every bit, then add 1.

   The *2's complement* of a number is how computers store its negative. To get −N, take the binary of +N, invert every bit (this is the 1's complement), and add 1.

   - Step 1: 58 = 32 + 16 + 8 + 2 → `00111010`.
   - Step 2: Invert → `11000101` (1's complement).
   - Step 3: Add 1 → `11000110`.

   Check: $-128 + 64 + 4 + 2 = -58$. Correct.

   Why the other options are wrong:
   - (a) `11000101` is only the 1's complement of 58 (the "add 1" step is missing).
   - (c) `00111010` is +58, not −58.
   - (d) `10111010` is the sign-magnitude form of −58 (sign bit 1 + magnitude 58), not 2's complement.

   **Remember for the exam**
   - Shortcut: copy bits from the right up to and including the first 1, then flip all the remaining bits on the left.
   - 8-bit 2's complement range is −128 to +127; −128 = `10000000`.
   - In 2's complement the MSB has weight $-2^{n-1}$ (−128 for 8 bits).
   - Sign-magnitude, 1's complement and 2's complement differ only for negative numbers; positive numbers look the same in all three.

   </blockquote>
   </details>

29. **Which of the following is the representation of a number in base-2 (binary)?** *[nipu bhai mcq 660]*  
   (a) 1011  
   (b) 347  
   (c) 89A  
   (d) 912

   answer: a — 1011  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1011.** A binary (base-2) number can use only the digits 0 and 1, and `1011` uses only those.

   In any base *b*, the allowed digits are 0 to *b* − 1. So base 2 allows 0 and 1; base 8 (octal) allows 0–7; base 10 allows 0–9; base 16 (hexadecimal) allows 0–9 and A–F. `1011` in binary is 8 + 0 + 2 + 1 = 11 in decimal.

   Why the other options are wrong:
   - (b) 347 contains 3, 4 and 7, which are not binary digits (it could be octal or decimal).
   - (c) 89A contains the letter A, so it can only be hexadecimal (or a higher base).
   - (d) 912 contains 9, so it can only be decimal or higher.

   **Remember for the exam**
   | System | Base | Digits |
   |---|---|---|
   | Binary | 2 | 0, 1 |
   | Octal | 8 | 0–7 |
   | Decimal | 10 | 0–9 |
   | Hexadecimal | 16 | 0–9, A–F |

   - The largest digit is always base − 1.
   - 1 octal digit = 3 bits; 1 hex digit = 4 bits.

   </blockquote>
   </details>

30. **The hexadecimal number 3A7 is equal to which decimal number?** *[nipu bhai mcq 763]*  
   (a) 839  
   (b) 935  
   (c) 947  
   (d) 967

   answer: b — 935  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 935.** $3A7_{16} = 3 \times 16^2 + 10 \times 16^1 + 7 \times 16^0 = 768 + 160 + 7 = 935$.

   To convert a hexadecimal (base-16) number to decimal, multiply each digit by 16 raised to its position (counting from 0 on the right) and add the results. In hex, A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.

   - Step 1: 3 × 256 = 768.
   - Step 2: A (10) × 16 = 160.
   - Step 3: 7 × 1 = 7.
   - Step 4: 768 + 160 + 7 = 935.

   Why the other options are wrong:
   - (a) 839, (c) 947 and (d) 967 do not match the sum; for example 947 would need the last digit to be 19, which is not possible.

   **Remember for the exam**
   - Powers of 16: 1, 16, 256, 4096, 65536.
   - Hex to binary: replace each digit by 4 bits. 3A7 = `0011 1010 0111`.
   - FF = 255, 100 (hex) = 256, FFFF = 65535.

   </blockquote>
   </details>

31. **The accuracy of the floating-point number representable in two 16-bit words of a computer is approximately** *[nipu bhai mcq 716]*  
   (a) 16 digits  
   (b) 6 digits  
   (c) 9 digits  
   (d) all of them

   answer: b — 6 digits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 6 digits.** Two 16-bit words make 32 bits, which is a single-precision float. Its mantissa has about 24 bits, and 24 bits can hold only about 6–7 decimal digits reliably.

   A *floating-point* number is stored as sign, exponent and *mantissa* (the significant digits). The accuracy depends only on the mantissa bits. Each decimal digit needs about 3.32 bits ($\log_2 10$). In a 32-bit format, some bits go to the sign and exponent, so the mantissa has roughly 23–24 bits. 24 bits ÷ 3.32 ≈ 7.2, so the number is reliable to about 6 (sometimes 7) significant decimal digits. The standard answer for this classic question is **6 digits**.

   Why the other options are wrong:
   - (a) 16 digits is the accuracy of a 64-bit *double* precision number (52+1 mantissa bits), not of 32 bits.
   - (c) 9 digits would need about 30 mantissa bits, leaving almost nothing for the exponent.
   - (d) "All of them" is impossible; a format has one accuracy.

   **Remember for the exam**
   | Format | Bits | Mantissa bits | Decimal accuracy |
   |---|---|---|---|
   | Half | 16 | 10 (+1 hidden) | about 3 digits |
   | Single (float) | 32 | 23 (+1 hidden) | about 6–7 digits |
   | Double | 64 | 52 (+1 hidden) | about 15–16 digits |

   - Mantissa decides precision (accuracy); exponent decides range.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 1 2.** A multiplexer and an ALU are *combinational* circuits (1), while a register is a *sequential* circuit (2).

   A *combinational circuit* gives an output that depends only on its present inputs; it has no memory. A *sequential circuit* gives an output that depends on the present inputs **and** on past history, because it contains memory elements such as flip-flops.

   - **Multiplexer (MUX):** selects one of many inputs using select lines. Output depends only on current data and select inputs → combinational (1).
   - **ALU (Arithmetic Logic Unit):** adds, subtracts, ANDs, ORs the inputs it is given right now. It is built from adders and gates → combinational (1).
   - **Register:** a group of flip-flops that *stores* bits between clock pulses → sequential (2).

   Why the other options are wrong:
   - (a) 1 2 1 says ALU is sequential and register is combinational — both wrong.
   - (b) 1 2 2 wrongly calls the ALU sequential.
   - (d) 2 2 1 gets all three wrong.

   **Remember for the exam**
   | Combinational | Sequential |
   |---|---|
   | Adder, subtractor, ALU | Flip-flop, latch |
   | MUX, DEMUX | Register, shift register |
   | Encoder, decoder | Counter |
   | Comparator, code converter | RAM, finite state machine |

   - Combinational: no memory, no clock, no feedback. Sequential: memory + usually a clock + feedback.

   </blockquote>
   </details>

2. **The clock signals are used in sequential logic circuits to** *[nipu bhai mcq 221]*  
   (a) Tell the time of the day  
   (b) Tell how much time has elapsed since the system was turned on  
   (c) Carry serial data signals  
   (d) Synchronize events in various parts of system

   answer: d — Synchronize events in various parts of system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Synchronize events in various parts of system.** The clock is a regular square wave that tells every flip-flop *when* to change state, so all parts of the circuit work in step.

   A *clock signal* is a periodic pulse train (0, 1, 0, 1 …). In a *synchronous* sequential circuit, flip-flops change their outputs only at a clock edge (rising or falling) or level. Because every flip-flop sees the same clock, all state changes happen at the same moment. This prevents parts of the system from reading half-changed data.

   Why the other options are wrong:
   - (a) Telling the time of day is the job of a real-time clock chip, not the logic clock signal.
   - (b) Measuring elapsed time since power-on is done by a counter or timer, not by the clock itself.
   - (c) Serial data travels on data lines; the clock only marks timing.

   **Remember for the exam**
   - Synchronous sequential circuit: all flip-flops share one clock. Asynchronous: no common clock (e.g. ripple counter).
   - Clock period T = 1/f. A 1 MHz clock has T = 1 µs.
   - Triggering types: level-triggered (latch) and edge-triggered (positive edge ↑ or negative edge ↓).

   </blockquote>
   </details>

3. **A 2 MHz signal is applied to the input of a J-K flip-flop which is operating in the "toggle' mode. The frequency of the signal at the output will be** *[nipu bhai mcq 221]*  
   (a) 1 MHz  
   (b) 2 MHz  
   (c) 4 MHz  
   (d) 8 MHz

   answer: a — 1 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1 MHz.** In toggle mode (J = K = 1) the output flips once on every clock edge, so it takes two clock pulses for one full output cycle. The output frequency is half the input: 2 MHz ÷ 2 = 1 MHz.

   When J and K are both 1, a JK flip-flop *toggles* — its output Q becomes the opposite of what it was at each active clock edge. Q goes high on one pulse and low on the next, so one output period covers two input periods. That is why a toggling flip-flop is a *divide-by-2* circuit.

   ![T flip-flop with T = 1 used as a divide-by-2: Q changes once per clock pulse, so its period is twice the clock period](images/dld-t-flip-flop-frequency-divider-timing.png)
   *Figure: A toggling flip-flop halves the clock frequency. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - (b) 2 MHz would mean the output changes twice per input cycle, which a flip-flop does not do.
   - (c) 4 MHz and (d) 8 MHz are multiplications; a flip-flop can only divide frequency, never multiply it.

   **Remember for the exam**
   - One toggling flip-flop divides by 2; n flip-flops in cascade divide by $2^n$.
   - Example: 3 flip-flops on a 16 kHz clock → 16/8 = 2 kHz.
   - A T flip-flop with T = 1, or a JK with J = K = 1, or a D flip-flop with D = Q̄, all toggle.

   </blockquote>
   </details>

4. **Which of the following circuit is called latch** *[nipu bhai mcq 221]*  
   (a) AND circuit  
   (b) NAND circuit  
   (c) Flip-flop  
   (d) ROM circuit

   answer: c — Flip-flop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Flip-flop.** A latch is the simplest kind of flip-flop: a *bistable* circuit (it has two stable states) that stores one bit.

   A *latch* is made by cross-coupling two NOR or two NAND gates, so each gate's output feeds the other gate's input. This feedback lets it "latch" (hold) a 0 or a 1. Many textbooks call the basic SR latch an "SR flip-flop", which is why the answer is flip-flop. The modern difference is only in triggering: a latch is *level-triggered* (it follows the input while enable is high), whereas an edge-triggered flip-flop changes only at a clock edge.

   Why the other options are wrong:
   - (a) An AND circuit has no feedback and no memory.
   - (b) A single NAND circuit also has no memory; you need two cross-coupled NAND gates to make a latch.
   - (d) ROM is a memory chip built from a decoder and OR array, not a latch.

   **Remember for the exam**
   | Latch | Flip-flop |
   |---|---|
   | Level-triggered | Edge-triggered |
   | No clock or uses an enable | Uses a clock |
   | Faster, simpler | Safer for synchronous design |

   - SR latch from NOR gates: active-high inputs. From NAND gates: active-low inputs.
   - Both latch and flip-flop store 1 bit.

   </blockquote>
   </details>

5. **T flip-flop is commonly used as** *[nipu bhai mcq 221]*  
   (a) A digital counter only  
   (b) A delay switch  
   (c) A digital counter and frequency divider  
   (d) None of these

   answer: c — A digital counter and frequency divider  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A digital counter and frequency divider.** A T (toggle) flip-flop flips its output on every clock pulse when T = 1. This halving action makes it the basic building block of counters and frequency dividers.

   A *T flip-flop* has one input, T. If T = 0, the output Q stays the same. If T = 1, Q changes to its opposite at every clock edge. Because Q changes once per clock pulse, its frequency is half the clock frequency — this is *frequency division*. If you chain several T flip-flops, each stage divides by 2 again, and their outputs together count in binary (0, 1, 2, 3 …) — this is a *counter*.

   Why the other options are wrong:
   - (a) "A digital counter only" is incomplete; the same circuit is also a frequency divider.
   - (b) A delay switch or delay element is the job of the D (Delay) flip-flop, not the T flip-flop.
   - (d) "None of these" is wrong since (c) is correct.

   **Remember for the exam**
   | Flip-flop | Main use |
   |---|---|
   | SR | Basic storage, set/reset |
   | D | Delay, data storage, registers |
   | JK | General purpose; toggles when J = K = 1 |
   | T | Counters, frequency dividers |

   - T flip-flop characteristic equation: $Q_{n+1} = T \oplus Q_n$.
   - T flip-flop = JK flip-flop with J and K tied together.

   </blockquote>
   </details>

6. **When a J-K flip-flop is constructed from an SRflip-flop** *[nipu bhai mcq 221]*  
   (a) S JQ, R = K + JQ  
   (b) J=S, K=R  
   (c) J = stR' Q, K = S' (R + Q)  
   (d) S = JQ, R = KQ

   answer: d — S = JQ, R = KQ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) S = JQ, R = KQ** — read correctly as **S = JQ̄, R = KQ**. The bar over the first Q was lost in printing.

   To convert an SR flip-flop into a JK flip-flop, we add logic in front of S and R so that the circuit behaves like JK. We write the JK truth table, find which S and R values give each next state (using the SR *excitation table*, which tells us which inputs cause a given change), and simplify with K-maps. The result is:

   - $S = J\bar{Q}$ — S can set the flip-flop only when it is currently 0.
   - $R = KQ$ — R can reset the flip-flop only when it is currently 1.

   Because S needs Q̄ = 1 and R needs Q = 1, S and R can never both be 1 at the same time. So the forbidden SR state is avoided, and J = K = 1 simply toggles the output.

   Why the other options are wrong:
   - (a) The garbled "S = JQ, R = K + JQ" does not match the derived equations.
   - (b) J = S, K = R just renames the inputs; it does not stop S = R = 1.
   - (c) This mixes terms that do not come from the K-map simplification.

   **Remember for the exam**
   - SR → JK: S = JQ̄, R = KQ.
   - SR → D: S = D, R = D̄.
   - JK → T: J = K = T.
   - JK → D: J = D, K = D̄.
   - JK characteristic equation: $Q_{n+1} = J\bar{Q}_n + \bar{K}Q_n$.

   </blockquote>
   </details>

7. **The following arrangement of master-slave flip flops has the initial state of P, Q as 0, 1 (respectively). After three clock cycles the output state P, Q (respectively).** *[nipu bhai mcq 222]*  
   (a) 1,0  
   (b) 1, 1  
   (c) 0,0  
   (d) 0, 1

   answer: a — 1,0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1, 0.** This is GATE CSE 2000. In the circuit, flip-flop P toggles on every clock pulse, and flip-flop Q is a D-type that copies the old value of P. After three pulses, P = 1 and Q = 0.

   A *master-slave* flip-flop is two latches in series. The master takes the input while the clock is high, and the slave passes it to the output when the clock goes low. So the output changes only once per clock pulse, which removes the *race-around* problem of a JK flip-flop.

   Trace from P, Q = 0, 1. On each pulse, P toggles and Q takes the value P had **before** the pulse:

   | Clock | P (toggles) | Q (old P) |
   |---|---|---|
   | Start | 0 | 1 |
   | 1 | 1 | 0 |
   | 2 | 0 | 1 |
   | 3 | 1 | 0 |

   After the third clock, P, Q = 1, 0.

   ![Master-slave JK flip-flop: master latch clocked by Clk, slave latch clocked by inverted Clk, slave outputs fed back to the master inputs](images/dld-master-slave-jk-flip-flop.jpg)
   *Figure: Master-slave JK flip-flop. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (b) 1, 1, (c) 0, 0 and (d) 0, 1 do not match the state after three pulses; (d) 0, 1 is the starting state, which returns only after an even number of pulses.

   **Remember for the exam**
   - Master-slave = two latches; master is enabled on one clock level, slave on the opposite level.
   - It is used to avoid the race-around condition (J = K = 1 with a wide clock pulse).
   - A D flip-flop fed from another flip-flop's output acts as a one-pulse delay.

   </blockquote>
   </details>

8. **The number of columns is a state table for a sequential circuit with 'm' flip-flops and 'n' inputs** *[nipu bhai mcq 222]*  
   (a) m + n  
   (b) m + 2n  
   (c) 2m + n  
   (d) 2m + 2n

   answer: c — 2m + n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2m + n.** A state table has one column for each present-state bit (m), one for each input (n) and one for each next-state bit (m), so m + n + m = 2m + n (output columns are not counted here).

   A *state table* lists, for every present state and every input combination, what the next state will be. With m flip-flops, the present state needs m bits and the next state needs m bits. With n inputs, we need n input columns. Adding them gives 2m + n columns. (If the circuit has outputs, one more column per output is added, but the standard textbook answer ignores them.)

   Do not confuse columns with rows: the number of **rows** is $2^{m+n}$, because every combination of the m state bits and n input bits must be listed.

   Why the other options are wrong:
   - (a) m + n forgets the next-state columns.
   - (b) m + 2n counts the inputs twice and the state once — the reverse of what is needed.
   - (d) 2m + 2n counts the inputs twice; inputs appear only once per row.

   **Remember for the exam**
   - Columns (state table) = present state (m) + inputs (n) + next state (m) [+ outputs].
   - Rows = $2^{m+n}$.
   - Flip-flops needed for k states = $\lceil \log_2 k \rceil$.
   - Mealy machine: output depends on state and input. Moore machine: output depends on state only.

   </blockquote>
   </details>

9. **In a positive edge triggered JK flip-flop, a low J and a low K produces** *[nipu bhai mcq 222]*  
   (a) High state  
   (b) Low state  
   (c) Toggle state  
   (d) No change

   answer: d — No change  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) No change.** In a JK flip-flop, J = 0 and K = 0 is the *hold* condition: at the clock edge the output keeps its previous value.

   A *JK flip-flop* has two inputs. J acts like "set" and K acts like "reset". *Positive edge triggered* means the flip-flop looks at J and K only at the moment the clock goes from 0 to 1. If both J and K are low, neither set nor reset is asked for, so Q stays as it was.

   Why the other options are wrong:
   - (a) High state (set) happens when J = 1, K = 0.
   - (b) Low state (reset) happens when J = 0, K = 1.
   - (c) Toggle happens when J = 1, K = 1.

   **Remember for the exam**
   | J | K | $Q_{n+1}$ | Action |
   |---|---|---|---|
   | 0 | 0 | $Q_n$ | No change (hold) |
   | 0 | 1 | 0 | Reset |
   | 1 | 0 | 1 | Set |
   | 1 | 1 | $\bar{Q}_n$ | Toggle |

   - Characteristic equation: $Q_{n+1} = J\bar{Q}_n + \bar{K}Q_n$.
   - SR flip-flop: S = R = 1 is invalid; JK fixes this by toggling.

   </blockquote>
   </details>

10. **Flip-Flop is used to store bit information** *[nipu bhai mcq 222]*  
   (a) 0  
   (b) 1  
   (c) Either 0 or 1  
   (d) None of these

   answer: c — Either 0 or 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Either 0 or 1.** A flip-flop is a one-bit memory. At any time it holds exactly one binary value, which can be 0 or 1.

   A flip-flop is *bistable*: it has two stable states, called set (Q = 1) and reset (Q = 0). It stays in whichever state it is put in until an input changes it. So it can store a 0 or a 1, but only one of them at a time. To store more bits, many flip-flops are grouped into a *register* (for example, 8 flip-flops store one byte).

   Why the other options are wrong:
   - (a) "0" only and (b) "1" only are incomplete; a flip-flop can store either value.
   - (d) "None of these" is wrong because (c) is correct.

   **Remember for the exam**
   - 1 flip-flop = 1 bit of storage.
   - n flip-flops make an n-bit register and can represent $2^n$ states.
   - Flip-flops are the storage cells of SRAM and of CPU registers.
   - Outputs Q and Q̄ are always complements of each other in a valid state.

   </blockquote>
   </details>

11. **Preset and clear are present in clocked RS flip-flop because** *[nipu bhai mcq 223]*  
   (a) When power is switched off, the state of flip- flop is retained.  
   (b) When power is switched on, the state of flip- flop is uncertain.  
   (c) It provides initial condition to set flip-flop.  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (b) and (c).** When power is first switched on, a flip-flop can come up in either state at random. Preset and clear let us force it into a known starting state before normal clocked operation begins.

   *Preset* (PR) forces Q = 1 and *clear* (CLR) forces Q = 0. They are *asynchronous* inputs, which means they work immediately, without waiting for the clock. At power-on, the cross-coupled gates inside a flip-flop settle in an unpredictable state. A counter or register that starts from a random value would give wrong results, so the designer uses clear (or preset) to set an initial condition first.

   Why the other options are wrong:
   - (a) A flip-flop is volatile; it does not keep its state when power is switched off, and preset/clear have nothing to do with that.
   - (b) and (c) alone are each only half of the reason; together they make the full answer.

   **Remember for the exam**
   - Preset → Q = 1; Clear → Q = 0.
   - Preset and clear are asynchronous (independent of the clock); S, R, J, K, D, T are synchronous.
   - They are often *active-low* (shown with a bubble): they act when the pin is 0.
   - Preset and clear must not be active at the same time.

   </blockquote>
   </details>

12. **The sequential circuit contains** *[nipu bhai mcq 223]*  
   (a) Combinational circuit and memory elements  
   (b) Only combinational circuit with clock  
   (c) Gates and clock pulse  
   (d) Any of these

   answer: a — Combinational circuit and memory elements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Combinational circuit and memory elements.** A sequential circuit is a combinational logic block plus memory elements (flip-flops) whose stored state is fed back into the logic.

   In a *sequential circuit*, the output depends on the present inputs **and** on the present state stored in memory. The combinational part computes the outputs and the next state. The memory part (flip-flops) stores that next state and feeds it back as the present state on the next clock pulse. This feedback is what gives the circuit "memory".

   ![Block diagram of a sequential circuit: inputs enter a combinational circuit, which sends next state to memory elements (flip-flops); the memory sends present state back to the combinational circuit; a clock drives the memory](images/dld-sequential-circuit-block-diagram.webp)
   *Figure: Sequential circuit = combinational logic + memory with feedback. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (b) A combinational circuit with a clock still has no memory, so it is not sequential.
   - (c) Gates and clock pulses alone do not store state; memory elements are required.
   - (d) "Any of these" is wrong because only (a) describes a sequential circuit.

   **Remember for the exam**
   - Synchronous sequential: changes only at clock edges. Asynchronous: changes whenever inputs change.
   - Examples of sequential circuits: flip-flops, registers, counters, FSMs.
   - Mealy model: output = f(state, input). Moore model: output = f(state).

   </blockquote>
   </details>

13. **The flip-flop can be constructed using only** *[nipu bhai mcq 223]*  
   (a) AND gates  
   (b) OR gates  
   (c) Not gates  
   (d) Universal gates

   answer: d — Universal gates  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Universal gates.** A flip-flop can be built using only NAND gates or only NOR gates. NAND and NOR are called *universal gates* because any logic circuit can be made from just one of them.

   The basic SR latch is two NOR gates (or two NAND gates) cross-coupled, meaning each gate's output goes into the other gate's input. This feedback loop is what stores the bit. Adding more NAND gates for the clock gives a clocked SR flip-flop, and with feedback from Q and Q̄ it becomes a JK flip-flop — all with NAND gates only.

   Why the other options are wrong:
   - (a) AND gates only cannot invert a signal, so they cannot form the needed feedback loop or make every function.
   - (b) OR gates only also cannot invert.
   - (c) NOT gates have only one input each, so they cannot combine the set/reset inputs with the feedback.

   **Remember for the exam**
   - Universal gates: NAND and NOR.
   - NOT from NAND: tie both inputs together.
   - SR latch with NOR gates → active-high inputs; with NAND gates → active-low inputs (S̄R̄ latch).
   - Minimum gates: NOT = 1 NAND, AND = 2 NAND, OR = 3 NAND, XOR = 4 NAND.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) R = 0, S = 0.** With S = 0 and R = 0, the clocked RS flip-flop neither sets nor resets, so the output stays at its previous value.

   A *clocked RS flip-flop* is an RS latch with two extra AND/NAND gates that let S and R through only while the clock pulse (CP) is 1. During a clock pulse:

   - S = 0, R = 0 → no change (hold the previous output).
   - S = 0, R = 1 → reset (Q = 0).
   - S = 1, R = 0 → set (Q = 1).
   - S = 1, R = 1 → invalid (not allowed).

   Note: the truth table also shows that whenever CP = 0, the output holds whatever S and R are. Option (b) is printed as "CP = D", which looks like a misprint of "CP = 0"; if it meant that, it would also be a hold condition. Among the input combinations listed, S = R = 0 is the standard "no change" answer.

   Why the other options are wrong:
   - (a) R = 0, S = 1 sets the output to 1, so it changes.
   - (b) "CP = D" is not a meaningful condition as printed.
   - (d) R = 1, S = 1 is the invalid (forbidden) state.

   **Remember for the exam**
   - Characteristic equation of SR: $Q_{n+1} = S + \bar{R}Q_n$, with condition SR = 0.
   - S = R = 1 is invalid in SR; JK turns it into toggle.
   - With CP = 0 a clocked flip-flop ignores its inputs.

   </blockquote>
   </details>

15. **The JK flip-flop is obtained by adding** *[nipu bhai mcq 223]*  
   (a) 2 AND gate to the input of RS flip-flop.  
   (b) 2 AND gate to the input of clocked SR flip-flop with feedback of outputs of RS flip-flop  
   (c) Applying only feedback to the inputs of RS flip-flops.  
   (d) Not possible

   answer: b — 2 AND gate to the input of clocked SR flip-flop with feedback of outputs of RS flip-flop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2 AND gates to the input of a clocked SR flip-flop with feedback of the outputs.** A JK flip-flop is a clocked SR flip-flop whose two input AND (or NAND) gates also receive feedback from Q̄ and Q.

   In the JK circuit, the J gate gets J, the clock and **Q̄**, and the K gate gets K, the clock and **Q**. Because of this feedback, J can act only when Q = 0 and K can act only when Q = 1. So even when J = K = 1, only one gate is open at a time, and the output simply toggles instead of entering the invalid S = R = 1 state.

   ![JK flip-flop drawn with four NAND gates: J and K input gates also take the clock and feedback from Q-bar and Q, followed by a cross-coupled NAND latch](images/dld-jk-flip-flop-nand-gate-circuit.png)
   *Figure: Gate-level JK flip-flop showing the feedback from the outputs to the input gates. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - (a) Adding AND gates without output feedback gives only a clocked SR flip-flop; S = R = 1 is still invalid.
   - (c) Feedback alone, without the gating AND gates and clock, does not give JK behaviour.
   - (d) It is clearly possible; JK flip-flops are standard parts (e.g. 7476).

   **Remember for the exam**
   - JK = clocked SR + feedback (S = JQ̄, R = KQ).
   - J = K = 1 → toggle; with a long clock pulse this causes the *race-around condition*.
   - Race-around is fixed by a master-slave or an edge-triggered JK flip-flop.

   </blockquote>
   </details>

16. **Which of the following problem of RS flip-flop is eliminated by JK flip-flop?** *[nipu bhai mcq 223]*  
   (a) S = R = 1  
   (b) CP = D  
   (c) R = 1, CP = 1  
   (d) R = 0, CP = 0

   answer: a — S = R = 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) S = R = 1.** In an RS flip-flop, S = R = 1 is the invalid (forbidden) input, because it tries to set and reset at the same time. The JK flip-flop removes this problem: J = K = 1 simply makes the output toggle.

   In an RS flip-flop built from NOR gates, S = R = 1 forces both Q and Q̄ to 0, which breaks the rule that they must be opposites. When the inputs go back to 0, the final state is unpredictable. The JK flip-flop feeds Q and Q̄ back to its input gates, so only one of the two gates can be enabled at a time. With J = K = 1, the output just flips to its complement.

   Why the other options are wrong:
   - (b) "CP = D" is not a problem state of the RS flip-flop (likely a misprint of CP = 0, which is just the normal hold condition).
   - (c) R = 1 with CP = 1 is a normal reset, not a problem.
   - (d) R = 0 with CP = 0 is a normal hold, not a problem.

   **Remember for the exam**
   | Flip-flop | Problem input | What happens |
   |---|---|---|
   | SR | S = R = 1 | Invalid / indeterminate |
   | JK | J = K = 1 | Toggle (race-around if clock pulse is wide) |
   | D | — | No invalid state |
   | T | — | No invalid state |

   - JK solves SR's invalid state; master-slave JK solves JK's race-around.

   </blockquote>
   </details>

17. **The number of states in state diagram determines** *[nipu bhai mcq 224]*  
   (a) Number of inputs  
   (b) Number of flip-flops  
   (c) Number of output  
   (d) Number of combinations of inputs

   answer: b — Number of flip-flops  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Number of flip-flops.** Each state in the state diagram must be stored as a binary code, and n flip-flops can store $2^n$ different codes. So the number of states decides how many flip-flops are needed: $n = \lceil \log_2 k \rceil$ for k states.

   A *state diagram* shows the states of a sequential circuit as circles and the transitions between them as arrows. To build the circuit, each state is given a binary code (*state assignment*). With k states we need enough bits to give each state a unique code. For example, 5 states need 3 flip-flops ($2^2 = 4 < 5 \le 8 = 2^3$).

   Why the other options are wrong:
   - (a) The number of inputs comes from the problem specification, not from how many states there are.
   - (c) The number of outputs is also part of the specification.
   - (d) The number of input combinations is $2^{\text{inputs}}$; it decides the arrows leaving each state, not the state count.

   **Remember for the exam**
   - Flip-flops needed = $\lceil \log_2(\text{states}) \rceil$.
   - A mod-N counter has N states; mod-10 (decade) counter needs 4 flip-flops.
   - n flip-flops → maximum $2^n$ states; a ring counter uses only n of them, a Johnson counter uses 2n.

   </blockquote>
   </details>

18. **A toggle operation cannot be performed using asingle** *[nipu bhai mcq 224]*  
   (a) NOR gate  
   (b) AND gate  
   (c) NAND gate  
   (d) XOR gate

   answer: b — AND gate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) AND gate.** To toggle, a circuit must be able to *invert* (turn 1 into 0 and 0 into 1). A single AND gate can never invert its input, so it cannot toggle.

   *Toggling* means the output becomes the complement of a signal. With one input tied to a control value, NAND, NOR and XOR can all produce an inverted output:

   - NAND with one input = 1 → output = NOT A.
   - NOR with one input = 0 → output = NOT A.
   - XOR with one input = 1 → output = NOT A (this is a *controlled inverter*: XOR with 0 passes A, XOR with 1 inverts A).

   An AND gate with one input = 1 just passes A through, and with 0 it always gives 0. It never inverts, so it cannot toggle.

   Why the other options are wrong:
   - (a) NOR can invert (tie inputs together or set one input to 0).
   - (c) NAND can invert (tie inputs together or set one input to 1).
   - (d) XOR can invert when one input is 1; this is the basis of the T flip-flop equation $Q_{n+1} = T \oplus Q_n$.

   **Remember for the exam**
   - XOR = controlled inverter: $A \oplus 0 = A$, $A \oplus 1 = \bar{A}$.
   - AND and OR are non-inverting; NAND, NOR, NOT, XOR (with 1) can invert.
   - AND gate is used as an *enable* gate: A·1 = A, A·0 = 0.

   </blockquote>
   </details>

19. **State transition table and state transition diagram form part of the design steps in** *[nipu bhai mcq 224]*  
   (a) Combinational circuits  
   (b) Amplifier circuits  
   (c) Delay circuits  
   (d) Sequential circuits

   answer: d — Sequential circuits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Sequential circuits.** The state transition table and state transition diagram describe how a circuit moves from one stored state to the next. Only sequential circuits have stored states, so these are steps in sequential circuit design.

   The usual design steps for a synchronous sequential circuit are:

   - Step 1: Draw the state diagram from the word description.
   - Step 2: Make the state (transition) table.
   - Step 3: Reduce states and assign binary codes to them.
   - Step 4: Choose the flip-flop type and write its excitation table.
   - Step 5: Use K-maps to find the flip-flop input equations and output equations.
   - Step 6: Draw the logic circuit.

   Why the other options are wrong:
   - (a) Combinational circuits have no memory and no states; they are designed with a truth table and K-map only.
   - (b) Amplifier circuits are analog, not digital state machines.
   - (c) Delay circuits do not use state tables or state diagrams in their design.

   **Remember for the exam**
   - Combinational design tool: truth table. Sequential design tool: state table / state diagram + excitation table.
   - *Excitation table* = which inputs are needed to move a flip-flop from present state to next state.
   - *Characteristic table* = next state for given inputs and present state.

   </blockquote>
   </details>

20. **Clock signals are used in sequential logic circuits to** *[nipu bhai mcq 225]*  
   (a) Tell the time of the day  
   (b) Tell how much time has elapsed since the system was turned on  
   (c) Carry serial data signals  
   (d) Synchronize events in various parts of a system

   answer: d — Synchronize events in various parts of a system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Synchronize events in various parts of a system.** The clock is a common timing signal; all flip-flops change state together at its edges, so the whole system stays in step.

   A *clock* is a square wave that repeats at a fixed frequency. In a *synchronous* system every flip-flop is connected to the same clock, so the outputs only change at the active edge. Between edges, the combinational logic has time to settle. This keeps data consistent across the CPU, registers and counters.

   Why the other options are wrong:
   - (a) Time of day is shown by a real-time clock (RTC) chip, which is a separate device.
   - (b) Elapsed time is measured by counters/timers, which only *use* the clock.
   - (c) Serial data travels on its own data line; the clock only marks when to sample it.

   **Remember for the exam**
   - Clock frequency f and period T: T = 1/f (e.g. 2 GHz → 0.5 ns).
   - Edge-triggered: changes on rising (positive) or falling (negative) edge.
   - Duty cycle = high time ÷ period × 100%; a perfect square wave has 50%.
   - Clock skew = the same clock edge arriving at different flip-flops at different times.

   </blockquote>
   </details>

21. **The S-R, J-K and D inputs are called ______** *[nipu bhai mcq 231]*  
   (a) Asynchronous inputs  
   (b) Synchronous inputs  
   (c) Bidirectional inputs  
   (d) Unidirectional inputs

   answer: b — Synchronous inputs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Synchronous inputs.** The S-R, J-K and D inputs affect the output only at the active clock edge, so they are *synchronous* (clock-controlled) inputs.

   A *synchronous input* is one whose effect waits for the clock. For example, in a D flip-flop, changing D does nothing until the next clock edge; only then does Q copy D. In contrast, *asynchronous inputs* — preset (PRE) and clear (CLR) — act at once, whatever the clock is doing. They are used to force a starting state.

   Why the other options are wrong:
   - (a) Asynchronous inputs are preset and clear, which do not wait for the clock.
   - (c) "Bidirectional" describes pins that can be both input and output (like a data bus), not flip-flop control inputs.
   - (d) "Unidirectional" is not a standard name for these flip-flop inputs.

   **Remember for the exam**
   | Input | Type | Needs clock? |
   |---|---|---|
   | S, R, J, K, D, T | Synchronous (control/data) | Yes |
   | Preset (PRE), Clear (CLR) | Asynchronous (direct) | No |

   - Preset → Q = 1; Clear → Q = 0. They are usually active-low.

   </blockquote>
   </details>

22. **Flip-flops are ______** *[nipu bhai mcq 231]*  
   (a) Stable devices  
   (b) Astable devices  
   (c) Bistable devices  
   (d) Monostable devices

   answer: c — Bistable devices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Bistable devices.** A flip-flop has two stable states — Q = 0 and Q = 1 — and stays in either one until an input changes it. "Bi" means two, so it is *bistable*.

   Flip-flops belong to a family of circuits called *multivibrators*, which are classified by how many stable states they have:

   - **Bistable:** two stable states; stores one bit (flip-flop, latch).
   - **Monostable:** one stable state; when triggered it goes to an unstable state for a fixed time and then returns (a "one-shot", used for timing pulses).
   - **Astable:** no stable state; it keeps switching on its own and produces a square wave (used as a clock generator).

   Why the other options are wrong:
   - (a) "Stable device" is not the technical term; it does not say how many states.
   - (b) An astable circuit has no stable state; it is an oscillator, not a memory.
   - (d) A monostable circuit has only one stable state, so it cannot hold both 0 and 1.

   **Remember for the exam**
   | Multivibrator | Stable states | Use |
   |---|---|---|
   | Astable | 0 | Clock / square-wave generator |
   | Monostable | 1 | One-shot pulse, timer |
   | Bistable | 2 | Flip-flop, memory |

   - The 555 timer can work as astable or monostable.

   </blockquote>
   </details>

23. **Which of the following is the Universal Flip-flop?** *[nipu bhai mcq 231]*  
   (a) S-R flip-flop  
   (b) J-K flip-flop  
   (c) Master slave flip-flop  
   (d) D Flip-flop

   answer: b — J-K flip-flop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) J-K flip-flop.** A JK flip-flop can be wired to behave like an SR, a D or a T flip-flop, so it is called the *universal flip-flop*.

   A *flip-flop* is a clocked circuit that stores one bit. The JK flip-flop is an improved SR flip-flop. It uses feedback from Q and Q' so that the input J = K = 1 no longer gives an invalid output; instead the output *toggles* (flips). Because all four input pairs are useful, you can make any other flip-flop from it:

   - **SR from JK:** use J as S and K as R (never apply 1, 1).
   - **D from JK:** connect D to J and D' (through a NOT gate) to K.
   - **T from JK:** tie J and K together and call the joined input T.

   Why the other options are wrong:

   - **(a) S-R flip-flop:** it has a forbidden state (S = R = 1), so it cannot copy the toggle behaviour of JK or T.
   - **(c) Master-slave flip-flop:** this is a way of building a flip-flop (two latches in series) to remove the race-around problem. It is not a separate flip-flop type.
   - **(d) D flip-flop:** it simply copies D to Q; it cannot hold or toggle on its own.

   **Remember for the exam**

   | Flip-flop | Characteristic equation | Special point |
   |---|---|---|
   | SR | $Q_{n+1} = S + R'Q_n$ | S = R = 1 is invalid |
   | JK | $Q_{n+1} = JQ_n' + K'Q_n$ | Universal; J = K = 1 toggles |
   | D | $Q_{n+1} = D$ | "Delay" / data flip-flop, no invalid state |
   | T | $Q_{n+1} = T \oplus Q_n$ | Toggle; used in counters |

   - *Race-around condition*: in a level-triggered JK with J = K = 1, the output toggles many times while the clock is high. Fix it with a master-slave or an edge-triggered design.

   </blockquote>
   </details>

24. **In a positive edge triggered JK flip flop, a low J and low K produces?** *[nipu bhai mcq 231]*  
   (a) High state  
   (b) Low state  
   (c) Toggle state  
   (d) No change State

   answer: d — No change State  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) No change State.** When J = 0 and K = 0, a JK flip-flop keeps whatever value it already had, even after the clock edge arrives.

   A *positive edge-triggered* flip-flop looks at its inputs only at the moment the clock goes from 0 to 1 (the rising edge). At that moment it decides the next output $Q_{n+1}$ using the characteristic equation:

   $Q_{n+1} = J\,Q_n' + K'\,Q_n$

   Put J = 0 and K = 0: $Q_{n+1} = 0 \cdot Q_n' + 1 \cdot Q_n = Q_n$. The output equals the old output, so the flip-flop is in the *hold* (no change, memory) state.

   Why the other options are wrong:

   - **(a) High state:** Q becomes 1 (set) only when J = 1, K = 0.
   - **(b) Low state:** Q becomes 0 (reset) only when J = 0, K = 1.
   - **(c) Toggle state:** Q flips only when J = 1, K = 1.

   **Remember for the exam**

   | J | K | $Q_{n+1}$ | Name |
   |---|---|---|---|
   | 0 | 0 | $Q_n$ | No change (hold) |
   | 0 | 1 | 0 | Reset |
   | 1 | 0 | 1 | Set |
   | 1 | 1 | $Q_n'$ | Toggle |

   - Edge triggering does not change this table; it only decides *when* the inputs are read.
   - A T flip-flop is a JK flip-flop with J = K = T, so it only has the "hold" and "toggle" rows.

   </blockquote>
   </details>

25. **In D flip-flop, if clock input is LOW, the D input ______** *[nipu bhai mcq 231]*  
   (a) Has no effect  
   (b) Goes high  
   (c) Goes low  
   (d) Has effect

   answer: a — Has no effect  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Has no effect.** A clocked D flip-flop (or gated D latch) reads its D input only while the clock (enable) is active. When the clock is LOW, changes on D are ignored and the output keeps its old value.

   A *D flip-flop* ("data" or "delay" flip-flop) has one data input D and a clock input. Its rule is simple: when the clock is active, Q takes the value of D, so $Q_{n+1} = D$. Inside, the clock is ANDed with D and D' before they reach the storage latch. If the clock is 0, both AND gates output 0, which is the "hold" input for the latch. So D cannot reach the storage part and Q does not change.

   Why the other options are wrong:

   - **(b) Goes high / (c) Goes low:** D is an input driven from outside; the clock level does not force it to 1 or 0. Only the output Q is affected by the flip-flop.
   - **(d) Has effect:** this is the opposite of the truth. D has an effect only when the clock is active.

   **Remember for the exam**

   | Clock | D | $Q_{n+1}$ |
   |---|---|---|
   | 0 (inactive) | X (don't care) | $Q_n$ (no change) |
   | active | 0 | 0 |
   | active | 1 | 1 |

   - A D flip-flop has no invalid state, because S = D and R = D' can never both be 1.
   - A *latch* is level-sensitive (it follows D for the whole time the enable is high); a *flip-flop* is edge-triggered (it samples D only at the clock edge).
   - D flip-flops are used to build registers and shift registers.

   </blockquote>
   </details>

26. **When both inputs of SR latches are low, the latch ______** *[nipu bhai mcq 231]*  
   (a) Q output goes high  
   (b) Q' output goes high  
   (c) It remains in its previously set or reset state  
   (d) it goes to its next set or reset state

   answer: c — It remains in its previously set or reset state  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) It remains in its previously set or reset state.** S = 0 and R = 0 is the *hold* (memory) input of an SR latch, so the outputs stay as they were.

   An *SR latch* is the simplest memory circuit. The common version uses two NOR gates. The output of each gate is fed back into an input of the other gate, so the circuit can "lock" into one of two stable states. A NOR gate with one input at 0 works like a NOT gate on its other input. So when S = R = 0, each gate just inverts the other gate's output, and the loop keeps the old values of Q and Q' forever.

   ![SR latch built from two cross-coupled NOR gates with inputs R and S and outputs Q and Q'](images/dld-sr-latch-nor-gate.png)
   *Figure: SR latch using NOR gates. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Q output goes high:** Q goes to 1 only with S = 1, R = 0 (set).
   - **(b) Q' output goes high:** Q' goes to 1 only with S = 0, R = 1 (reset).
   - **(d) It goes to its next set or reset state:** no new state is chosen; the latch does nothing new.

   **Remember for the exam**

   | S | R | NOR SR latch output |
   |---|---|---|
   | 0 | 0 | Hold (no change) |
   | 0 | 1 | Reset, Q = 0 |
   | 1 | 0 | Set, Q = 1 |
   | 1 | 1 | Invalid (Q = Q' = 0) |

   - In a **NAND** SR latch the inputs are active-low: S' = R' = 1 is hold and S' = R' = 0 is invalid.
   - A latch is level-sensitive and has no clock; adding a clock/enable makes a gated latch or flip-flop.

   </blockquote>
   </details>

27. **Why latches are called memory devices?** *[nipu bhai mcq 231]*  
   (a) It has capability to stare 8 bits of data  
   (b) It has internal memory of 4 bit  
   (c) It can store one bit of data  
   (d) It can store infinite amount of data

   answer: c — It can store one bit of data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) It can store one bit of data.** A latch has two stable states (Q = 0 or Q = 1) and stays in one of them until its inputs change it, so it remembers one bit.

   A *memory element* is any circuit whose output depends on what happened before, not only on the present input. A latch does this with *feedback*: the outputs of its gates are wired back to their inputs. Because of this loop, once the latch is set to 1 or reset to 0, it keeps that value even after the input that caused it is removed. That stored 0 or 1 is exactly one binary digit (bit). This is why latches and flip-flops are the basic building blocks of registers and static RAM.

   Why the other options are wrong:

   - **(a) Store 8 bits:** one latch stores one bit; you need 8 latches (a register) for 8 bits.
   - **(b) Internal memory of 4 bits:** same mistake; a single latch has only one storage cell.
   - **(d) Infinite amount of data:** no real circuit stores infinite data.

   **Remember for the exam**

   - Latch and flip-flop are both *bistable multivibrators* (two stable states).
   - Latch = level-sensitive, no clock edge; flip-flop = edge-triggered by a clock.
   - n flip-flops make an n-bit register and a counter with up to $2^n$ states.
   - Combinational circuits (adders, MUX, decoders) have **no** memory; sequential circuits (latches, flip-flops, counters, registers) **do**.
   - SRAM cells are built from latch-like cross-coupled inverters; DRAM stores a bit as charge on a capacitor.

   </blockquote>
   </details>

28. **Which gates in Digital Circuits are required to convert a NOR-based SR latch to an SR flipflop?** *[nipu bhai mcq clouditorg exam]*  
   (a) Two 2 input AND gates  
   (b) Two 3 input AND gates  
   (c) Two 2 input OR gates  
   (d) Two 3 input OR gates

   answer: a — Two 2 input AND gates  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Two 2 input AND gates.** Put one AND gate in front of S and one in front of R. Each gate has two inputs: the data input (S or R) and the clock. This makes the NOR latch respond only when the clock is 1.

   A plain NOR SR latch reacts at once to any change on S or R. To make it a clocked (gated) SR flip-flop we must block the inputs when the clock is 0. An AND gate does this naturally:

   - clock = 0 → both AND outputs are 0 → the latch sees S = R = 0 → hold.
   - clock = 1 → AND outputs equal S and R → the latch sets or resets as usual.

   Each AND gate needs only two inputs (data + clock), so two 2-input AND gates are enough.

   Why the other options are wrong:

   - **(b) Two 3-input AND gates:** a third input is needed only for a JK flip-flop, where the feedback from Q or Q' is also ANDed in.
   - **(c) and (d) OR gates:** an OR gate with clock = 1 would force the input to 1 all the time, so it cannot block the inputs.

   **Remember for the exam**

   - NOR SR latch + 2 AND gates = clocked SR flip-flop (active-high inputs).
   - NAND SR latch + 2 NAND gates = clocked SR flip-flop (four NAND gates in total).
   - JK flip-flop = SR flip-flop with 3-input gates: S side gets J, clock, Q'; R side gets K, clock, Q.
   - D flip-flop = clocked SR with D to S and D' to R (one extra NOT gate).

   </blockquote>
   </details>

29. **What must be used along with synchronous control inputs to trigger a change in the flip flop?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) 1  
   (c) Clock  
   (d) Previous output

   answer: c — Clock  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Clock.** Synchronous control inputs (such as S, R, J, K, D, T) change the flip-flop only when a clock pulse or clock edge arrives.

   *Synchronous* means "in step with the clock". A synchronous input is read only at the active clock edge (or while the clock level is active). Between clock edges you can change it freely and the output will not react. This is what lets every flip-flop in a big system change at the same moment.

   Flip-flops also have *asynchronous* inputs, usually called PRESET (PR) and CLEAR (CLR). These act at once, without waiting for the clock, and are used to force Q to 1 or 0 at power-on.

   Why the other options are wrong:

   - **(a) 0 and (b) 1:** a fixed logic level does not cause a change; the flip-flop needs a timing signal.
   - **(d) Previous output:** the previous output is used inside the next-state logic (for example in a JK or T flip-flop), but it is not what triggers the change.

   **Remember for the exam**

   | Input type | Examples | Needs clock? |
   |---|---|---|
   | Synchronous | S, R, J, K, D, T | Yes |
   | Asynchronous | Preset, Clear (Reset) | No; acts immediately and overrides the clock |

   - Edge-triggered: reacts at the rising (positive) or falling (negative) edge.
   - Level-triggered: reacts during the whole high (or low) level of the clock.

   </blockquote>
   </details>

30. **What input should be given to 'S' when SR flip-flop is converted to JK flip-flop?** *[nipu bhai mcq clouditorg exam]*  
   (a) K.Q  
   (b) K.Q'  
   (c) J.Q  
   (d) J.Q'

   answer: d — J.Q'  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) J.Q'.** To turn an SR flip-flop into a JK flip-flop, feed $S = J\,Q'$ and $R = K\,Q$.

   The conversion is done with an *excitation table*: for every J, K and present state Q we ask, "what S and R must the SR flip-flop receive to give the JK next state?" Then we simplify with a K-map.

   - When Q = 0, the only way to go to 1 is J = 1. So S must be 1 exactly when J = 1 and Q = 0: $S = J\,Q'$.
   - When Q = 1, the only way to go to 0 is K = 1. So R must be 1 exactly when K = 1 and Q = 1: $R = K\,Q$.

   Check with the SR equation $Q_{n+1} = S + R'Q$: $J Q' + (KQ)'Q = JQ' + (K' + Q')Q = JQ' + K'Q$, which is the JK characteristic equation. Also S and R can never both be 1 (one needs Q' = 1, the other Q = 1), so the forbidden SR input never occurs.

   Why the other options are wrong:

   - **(a) K.Q:** this is the correct input for **R**, not S.
   - **(b) K.Q':** K is the reset input of JK; it must not drive S.
   - **(c) J.Q:** with Q = 1, the output is already 1, so setting again is useless; the needed term uses Q'.

   **Remember for the exam**

   | Conversion | Inputs to apply |
   |---|---|
   | SR → JK | $S = JQ'$, $R = KQ$ |
   | SR → D | $S = D$, $R = D'$ |
   | SR → T | $S = TQ'$, $R = TQ$ |
   | JK → D | $J = D$, $K = D'$ |
   | JK → T | $J = K = T$ |
   | D → T | $D = T \oplus Q$ |

   </blockquote>
   </details>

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

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options is exactly right — the standard answer is "2 and 3".** Both the 2-to-1 multiplexer and the set {AND, XOR} can build any Boolean function, once constant inputs 0 and 1 are allowed (which is the normal assumption here). The book's key gives "(a) 2 only", which misses set 3.

   A set of gates is *functionally complete* (universal) if you can build NOT and also AND or OR from it, because {AND, NOT} and {OR, NOT} can already make every function. Check each set:

   - **Set 1 – XOR, NOT:** every circuit made from these gives only "XOR of some inputs, maybe inverted" (a linear function). You can never make AND. **Not complete.**
   - **Set 2 – 2-to-1 MUX:** output $Y = S'I_0 + S I_1$. With $I_0 = 1, I_1 = 0$, select A gives NOT A. With $I_0 = 0, I_1 = B$, select A gives A·B. So NOT and AND are possible. **Complete.**
   - **Set 3 – AND, XOR:** $A \oplus 1 = A'$, so XOR with a constant 1 is a NOT gate. AND + NOT is complete. **Complete.**
   - **Set 4 – (A·B) + C:** this gate is *monotone* (turning an input from 0 to 1 can never make the output drop to 0), so it can never produce NOT. **Not complete.**

   So the right combination is "2 and 3". Option (a) "2 only" is the closest choice but is incomplete; (b) "1 and 3" includes the useless set 1; (c) "4 only" is wrong; (d) "None of above" would only be right if constants were forbidden — and then the MUX would fail too.

   **Remember for the exam**

   - Universal gates: **NAND** alone, **NOR** alone.
   - Complete sets: {AND, NOT}, {OR, NOT}, {2:1 MUX}, {AND, XOR, 1}, {implication →, 0}.
   - Not complete: {AND, OR}, {XOR, NOT}, {XOR, XNOR}.
   - A $2^n$:1 MUX can directly implement any function of n variables (an n+1-variable function with one variable on the data lines).

   </blockquote>
   </details>

2. **Let X and Y be the input and Z be the output of a AND gate. The value of Z is given by** *[nipu bhai mcq 203]*  
   (a) X + Y  
   (b) X .Y  
   (c) $\overline{X.Y}$  
   (d) $\overline{X}.\overline{Y}$

   answer: b — X .Y  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) X .Y.** An AND gate gives output 1 only when every input is 1, and this is written as the Boolean product Z = X · Y.

   In Boolean algebra the dot (·) means AND, the plus (+) means OR and a bar over a variable means NOT. Multiplying 0s and 1s gives exactly the AND truth table: the product is 1 only for 1 × 1. That is why AND is also called *logical multiplication*.

   Why the other options are wrong:

   - **(a) X + Y:** this is the OR gate.
   - **(c) $\overline{X \cdot Y}$:** this is the NAND gate (AND followed by NOT).
   - **(d) $\overline{X} \cdot \overline{Y}$:** by De Morgan's law this equals $\overline{X + Y}$, which is the NOR gate.

   **Remember for the exam**

   | Gate | Expression | Output is 1 when |
   |---|---|---|
   | AND | $X \cdot Y$ | all inputs are 1 |
   | OR | $X + Y$ | at least one input is 1 |
   | NAND | $\overline{X Y}$ | at least one input is 0 |
   | NOR | $\overline{X + Y}$ | all inputs are 0 |
   | XOR | $X \oplus Y$ | inputs are different |
   | XNOR | $X \odot Y$ | inputs are equal |

   </blockquote>
   </details>

3. **A positive AND gate is also a negative** *[nipu bhai mcq 203]*  
   (a) NAND gate  
   (b) NOR gate  
   (c) AND gate  
   (d) OR gate

   answer: d — OR gate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) OR gate.** The same physical circuit that acts as AND in positive logic acts as OR in negative logic.

   *Positive logic* means high voltage = 1 and low voltage = 0. *Negative logic* swaps them: high voltage = 0 and low voltage = 1. The circuit itself does not change; only how we read the voltages changes.

   A positive-logic AND gate gives a HIGH output only when all inputs are HIGH. Read the same behaviour in negative logic: the output is logic 0 (HIGH) only when all inputs are logic 0 (HIGH). A gate whose output is 0 only when all inputs are 0 is an **OR** gate. This is De Morgan's law in hardware: complementing all inputs and the output of AND gives OR, $\overline{\overline{A}\cdot\overline{B}} = A + B$.

   Why the other options are wrong:

   - **(a) NAND and (b) NOR:** changing the logic convention swaps AND↔OR, but it does not add an inversion, so it never turns AND into NAND or NOR.
   - **(c) AND gate:** AND stays AND only within the same convention.

   **Remember for the exam**

   | Positive-logic gate | Same circuit in negative logic |
   |---|---|
   | AND | OR |
   | OR | AND |
   | NAND | NOR |
   | NOR | NAND |
   | NOT | NOT |

   </blockquote>
   </details>

4. **A gate in which all inputs must be low to get a highoutput is called a/an** *[nipu bhai mcq 203]*  
   (a) Inverter  
   (b) NOR gate  
   (c) AND gate  
   (d) NAND gate

   answer: b — NOR gate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) NOR gate.** A NOR gate gives a HIGH (1) output only when all its inputs are LOW (0).

   NOR means "NOT OR": $Y = \overline{A + B}$. The OR part is 0 only when every input is 0. The NOT then turns that 0 into a 1. For every other input combination the OR part is 1, so the NOR output is 0.

   Why the other options are wrong:

   - **(a) Inverter:** a NOT gate has only one input; it gives 1 when that single input is 0, but the question talks about "all inputs".
   - **(c) AND gate:** gives 1 only when all inputs are **high**.
   - **(d) NAND gate:** gives 1 when **any** input is low, not only when all are low.

   **Remember for the exam**

   - "All inputs low → output high" = **NOR**.
   - "All inputs high → output high" = **AND**.
   - "Any input high → output high" = **OR**.
   - "Any input low → output high" = **NAND**.
   - "All inputs high → output low" = **NAND**.
   - NOR and NAND are the two *universal gates*; a NOR gate with both inputs tied together works as a NOT gate.

   </blockquote>
   </details>

5. **Logic 1 in + ve logic system is represented by** *[nipu bhai mcq 203]*  
   (a) Zero level  
   (b) Lower voltage level  
   (c) Higher voltage level  
   (d) Negative voltage

   answer: c — Higher voltage level  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Higher voltage level.** In a positive logic system, the higher of the two voltage levels stands for logic 1 and the lower one stands for logic 0.

   Digital circuits use only two voltage levels. We must agree which level means 1. In *positive logic* (the usual convention), HIGH = 1 and LOW = 0. For example, in 5 V TTL, about +5 V is logic 1 and about 0 V is logic 0. In *negative logic* the meaning is reversed: the lower level means 1.

   Note that "higher" does not have to be a positive number. If the two levels are 0 V and −5 V, then in positive logic 0 V (the higher one) is logic 1.

   Why the other options are wrong:

   - **(a) Zero level:** zero volts is usually logic 0 in positive logic.
   - **(b) Lower voltage level:** that is logic 1 only in **negative** logic.
   - **(d) Negative voltage:** the sign does not decide it; only which level is higher matters.

   **Remember for the exam**

   | System | Logic 1 | Logic 0 |
   |---|---|---|
   | Positive logic | Higher voltage | Lower voltage |
   | Negative logic | Lower voltage | Higher voltage |

   - Changing from positive to negative logic turns AND into OR, and NAND into NOR.

   </blockquote>
   </details>

6. **An AND circuit** *[nipu bhai mcq 203]*  
   (a) Is a memory CKT  
   (b) Gives an output when all input signals are present simultaneously  
   (c) Is a-ve OR gate  
   (d) Is a linear CKT

   answer: b — Gives an output when all input signals are present simultaneously  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Gives an output when all input signals are present simultaneously.** An AND circuit's output is 1 only when every input is 1 at the same time.

   An *AND gate* follows the rule $Y = A \cdot B \cdot C \ldots$. If even one input is 0 ("absent"), the output is 0. So you get an output signal only when all inputs are present together. A simple real-life picture: two switches in series with a lamp — the lamp lights only when both switches are closed.

   Why the other options are wrong:

   - **(a) Is a memory circuit:** AND is a *combinational* gate; its output depends only on the present inputs, so it stores nothing. Memory needs feedback (latches, flip-flops).
   - **(c) Is a −ve OR gate:** this is partly true — the same circuit read in negative logic acts as an OR gate. But it is a side property, not the definition of an AND circuit, so the standard answer is (b).
   - **(d) Is a linear circuit:** logic gates are digital (switching) circuits, not linear amplifiers.

   **Remember for the exam**

   - AND = series switches; OR = parallel switches.
   - AND is called "all or nothing" gate; OR is called "any or all" gate.
   - Positive AND = negative OR; positive OR = negative AND.
   - An n-input AND gate has $2^n$ input combinations and only one of them (all 1s) gives output 1.

   </blockquote>
   </details>

7. **The XOR operator is** *[nipu bhai mcq 211]*  
   (a) Commutative  
   (b) Associative  
   (c) Distributive over AND operator  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b).** XOR is commutative ($A \oplus B = B \oplus A$) and associative ($(A \oplus B) \oplus C = A \oplus (B \oplus C)$), but it does not distribute over AND.

   *XOR* (exclusive OR) gives 1 when its inputs are different: $A \oplus B = A'B + AB'$.

   - **Commutative:** swapping A and B does not change "are they different?", so the order of inputs does not matter.
   - **Associative:** a chain of XORs gives 1 when the number of 1s is odd, no matter how you group them. This is why XOR gates can be cascaded to make parity circuits.
   - **Not distributive over AND:** try A = 1, B = 1, C = 0. Left side: $A \oplus (B \cdot C) = 1 \oplus 0 = 1$. Right side: $(A \oplus B)\cdot(A \oplus C) = 0 \cdot 1 = 0$. The two sides differ, so the law fails.

   Why the other options are wrong:

   - **(a) alone / (b) alone:** each is true but incomplete; both properties hold.
   - **(c) Distributive over AND:** shown false above. (The reverse *is* true: AND distributes over XOR, $A(B \oplus C) = AB \oplus AC$.)

   **Remember for the exam**

   - $A \oplus 0 = A$, $A \oplus 1 = A'$, $A \oplus A = 0$, $A \oplus A' = 1$.
   - $A \oplus B \oplus B = A$ (used in swapping and simple encryption).
   - XNOR is the complement of XOR: $A \odot B = AB + A'B'$.

   </blockquote>
   </details>

8. **If one of the input to ____ gate is inverted then it becomes an INHIBITOR.** *[nipu bhai mcq 212]*  
   (a) AND  
   (b) NAND  
   (c) NOR  
   (d) XOR

   answer: a — AND  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) AND.** An AND gate with a NOT on one input is called an *INHIBITOR* (or enable/disable gate).

   Let the inputs be A (data) and B (control), with B inverted: $Y = A \cdot \overline{B}$.

   - When B = 0, $\overline{B} = 1$, so Y = A: the data passes through.
   - When B = 1, $\overline{B} = 0$, so Y = 0 no matter what A is: the data is *inhibited* (blocked).

   So B acts as an "inhibit" line that can stop the signal. This is the same idea as the logic function "A AND NOT B", sometimes called *A but not B*.

   Why the other options are wrong:

   - **(b) NAND:** NAND with one inverted input gives $\overline{A\overline{B}} = \overline{A} + B$, an implication function, not an inhibitor.
   - **(c) NOR:** NOR with one inverted input gives $\overline{A + \overline{B}} = \overline{A}B$. By De Morgan this is really an AND gate with an inverted input in disguise; textbooks give the name INHIBITOR to the AND form.
   - **(d) XOR:** inverting one XOR input just gives XNOR.

   **Remember for the exam**

   | Gate with one inverted input | Result |
   |---|---|
   | AND | INHIBIT ($A\overline{B}$) |
   | OR | Implication ($A + \overline{B}$, i.e. B → A) |
   | XOR | XNOR |
   | All inputs inverted on AND | NOR (De Morgan) |
   | All inputs inverted on OR | NAND (De Morgan) |

   </blockquote>
   </details>

9. **The number of NOR gates required to implement NAND gate is** *[nipu bhai mcq 212]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 2

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4.** You need four NOR gates to build one 2-input NAND gate: two to invert the inputs, one to make AND, and one more to invert the AND into NAND.

   NOR is a *universal gate*, so it can make any other gate. Build NAND step by step:

   - **Gate 1:** NOR with both inputs tied to A gives $\overline{A}$ (a NOT gate).
   - **Gate 2:** NOR with both inputs tied to B gives $\overline{B}$.
   - **Gate 3:** NOR of $\overline{A}$ and $\overline{B}$ gives $\overline{\overline{A} + \overline{B}} = A \cdot B$ (De Morgan). This is AND.
   - **Gate 4:** NOR with both inputs tied to $A \cdot B$ gives $\overline{A \cdot B}$, which is NAND.

   ![NAND gate built from four NOR gates: two NOR inverters on A and B, a NOR combining them, and a final NOR inverter giving Q](images/dld-nand-from-nor-gates.png)
   *Figure: NAND made from NOR gates only. Source: Wikimedia Commons (NOR logic).*

   Why the other options are wrong:

   - **(a) 3:** three NOR gates give only AND; one more inversion is needed.
   - **(c) 5:** five NOR gates are needed for XOR, not NAND.
   - **(d) 2:** two NOR gates give OR (NOR followed by a NOR inverter).

   **Remember for the exam**

   | Gate to build | Using NAND only | Using NOR only |
   |---|---|---|
   | NOT | 1 | 1 |
   | AND | 2 | 3 |
   | OR | 3 | 2 |
   | NAND | 1 | 4 |
   | NOR | 4 | 1 |
   | XOR | 4 | 5 |
   | XNOR | 5 | 4 |

   - Easy trick: NAND is "cheap" for AND-type gates, NOR is "cheap" for OR-type gates, and the two tables are mirror images.

   </blockquote>
   </details>

10. **The NAND gate is equivalent to** *[nipu bhai mcq 213]*  
   (a) Bubbled AND  
   (b) Bubbled XOR  
   (c) Bubbled OR  
   (d) None of these

   answer: c — Bubbled OR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Bubbled OR.** By De Morgan's law, $\overline{A \cdot B} = \overline{A} + \overline{B}$, so a NAND gate is the same as an OR gate whose inputs are inverted (drawn with small circles, or "bubbles", on the inputs).

   A *bubble* on a gate symbol means "invert this signal". So a "bubbled OR" is an OR gate with a bubble on each input: it first inverts A and B, then ORs them, giving $\overline{A} + \overline{B}$. De Morgan's first law tells us this equals $\overline{AB}$, the NAND output. Check with A = B = 1: NAND gives 0; bubbled OR gives 0 + 0 = 0. With any 0 input, both give 1.

   Why the other options are wrong:

   - **(a) Bubbled AND:** $\overline{A}\cdot\overline{B} = \overline{A + B}$, which is a **NOR** gate.
   - **(b) Bubbled XOR:** $\overline{A} \oplus \overline{B} = A \oplus B$, still XOR.
   - **(d) None of these:** wrong, since (c) is correct.

   **Remember for the exam**

   | Gate | Equivalent "bubbled" form | De Morgan law |
   |---|---|---|
   | NAND | Bubbled OR (inverted inputs) | $\overline{AB} = \overline{A} + \overline{B}$ |
   | NOR | Bubbled AND (inverted inputs) | $\overline{A + B} = \overline{A}\,\overline{B}$ |
   | AND | Bubbled NOR | $AB = \overline{\overline{A} + \overline{B}}$ |
   | OR | Bubbled NAND | $A + B = \overline{\overline{A}\,\overline{B}}$ |

   - Short rule for De Morgan: "break the bar, change the sign".

   </blockquote>
   </details>

11. **The expression Y = AB + $\overline{A}\,\overline{B}$ is represented by** *[nipu bhai mcq 213]*  
   (a) A⊙B  
   (b) $\overline{A+B}$  
   (c) $\overline{A \odot B}$  
   (d) A⊕B

   answer: a — A⊙B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A⊙B.** $Y = AB + \overline{A}\,\overline{B}$ is 1 only when A and B are equal (both 1 or both 0). That is the XNOR (equivalence) function, written $A \odot B$.

   Look at each term:

   - $AB$ is 1 when A = 1 and B = 1.
   - $\overline{A}\,\overline{B}$ is 1 when A = 0 and B = 0.

   So Y = 1 for inputs 00 and 11, and Y = 0 for 01 and 10. A gate that says "1 when the inputs match" is the *XNOR* gate, also called the *equivalence* or *coincidence* gate. Its symbol is ⊙ (a dot inside a circle).

   Why the other options are wrong:

   - **(b) $\overline{A + B}$:** NOR; it is 1 only for 00, not for 11.
   - **(c) $\overline{A \odot B}$:** this is the complement of XNOR, which is XOR.
   - **(d) A⊕B:** XOR is 1 when inputs are **different** ($\overline{A}B + A\overline{B}$).

   **Remember for the exam**

   | A | B | XOR $A \oplus B$ | XNOR $A \odot B$ |
   |---|---|---|---|
   | 0 | 0 | 0 | 1 |
   | 0 | 1 | 1 | 0 |
   | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 |

   - $A \odot B = \overline{A \oplus B}$.
   - XNOR is used as a 1-bit equality comparator; XOR is the sum bit of a half adder.

   </blockquote>
   </details>

12. **Which one of the following sets of gates are best suited for parity checking and parity generation?** *[nipu bhai mcq 213]*  
   (a) AND, OR, NOT gates  
   (b) XOR, XNOR gates  
   (c) NOR gates  
   (d) NAND gates

   answer: b — XOR, XNOR gates  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) XOR, XNOR gates.** XOR gives 1 when the number of 1s at its inputs is odd, which is exactly what a parity bit measures. So XOR/XNOR gates are used to generate and check parity.

   A *parity bit* is one extra bit added to data so that the total number of 1s is even (*even parity*) or odd (*odd parity*). It lets the receiver detect a single-bit error.

   - To **generate** even parity for bits A, B, C: $P = A \oplus B \oplus C$. If the data already has an even number of 1s, P = 0; otherwise P = 1.
   - For **odd** parity, use XNOR (the complement): $P = \overline{A \oplus B \oplus C}$.
   - To **check**, the receiver XORs all bits including P. For even parity the result must be 0; a 1 means an error.

   Why the other options are wrong:

   - **(a) AND, OR, NOT:** they can make parity in theory, but need many more gates; they are not "best suited".
   - **(c) NOR / (d) NAND:** universal gates can build anything, but an XOR from NAND needs 4 gates each, so they are not the natural choice.

   **Remember for the exam**

   - XOR = odd-function detector; XNOR = even-function detector.
   - Parity detects an odd number of bit errors but cannot correct them, and misses 2-bit errors.
   - 74180 / 74280 are standard parity generator/checker ICs built from XOR gates.
   - Hamming code uses several parity bits to also correct single-bit errors.

   </blockquote>
   </details>

13. **Which of the following is not a functionally complete set?** *[nipu bhai mcq 213]*  
   (a) AND, OR  
   (b) NOR  
   (c) NAND  
   (d) AND, OR, NOT

   answer: a — AND, OR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) AND, OR.** The set {AND, OR} cannot produce a NOT gate, so it cannot build every Boolean function. It is not functionally complete.

   A set of gates is *functionally complete* when any Boolean function can be built using only gates from that set. A quick test: the set must be able to make NOT, plus AND or OR.

   AND and OR are *monotone* gates: if you change any input from 0 to 1, the output can only stay the same or rise to 1; it can never fall to 0. Any circuit made only of monotone gates is also monotone. NOT is not monotone (input 0→1 makes output 1→0), so no AND/OR circuit can ever produce it. Also, with all inputs 0, any AND/OR circuit outputs 0, so it can never produce a 1 from nothing.

   Why the other options are wrong (each of these **is** complete):

   - **(b) NOR:** NOR alone is universal (NOT = NOR with tied inputs, OR = NOR + NOT).
   - **(c) NAND:** NAND alone is universal.
   - **(d) AND, OR, NOT:** this is the basic complete set used to write any function in SOP or POS form.

   **Remember for the exam**

   | Set | Functionally complete? |
   |---|---|
   | {NAND}, {NOR} | Yes (universal gates) |
   | {AND, NOT}, {OR, NOT} | Yes |
   | {AND, OR, NOT} | Yes |
   | {2:1 MUX} (with constants) | Yes |
   | {AND, OR} | No — cannot make NOT |
   | {XOR, NOT} / {XOR, XNOR} | No — cannot make AND |

   </blockquote>
   </details>

14. **Which of the following gate will give a 0 when both of its inputs are 1?** *[nipu bhai mcq 229]*  
   (a) AND  
   (b) OR  
   (c) NAND  
   (d) EXOR

   answer: c, d — NAND; EXOR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) NAND and (d) EXOR — both are correct.** With inputs 1 and 1, a NAND gate outputs 0 and an XOR gate also outputs 0. Some keys list only NAND, but by the truth tables XOR also gives 0 here.

   Work out each gate for A = 1, B = 1:

   - **AND:** $1 \cdot 1 = 1$.
   - **OR:** $1 + 1 = 1$.
   - **NAND:** $\overline{1 \cdot 1} = \overline{1} = 0$.
   - **XOR:** the inputs are the same, so $1 \oplus 1 = 0$.

   ![Table of logic gates AND, OR, NOT, buffer, NAND, NOR, XOR and XNOR showing symbols, Boolean expressions and truth tables](images/dld-logic-gates-symbols-truth-tables.webp)
   *Figure: Symbols, expressions and truth tables of the basic logic gates. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) AND:** gives 1 when both inputs are 1.
   - **(b) OR:** gives 1 when at least one input is 1.

   **Remember for the exam**

   | A B | AND | OR | NAND | NOR | XOR | XNOR |
   |---|---|---|---|---|---|---|
   | 0 0 | 0 | 0 | 1 | 1 | 0 | 1 |
   | 0 1 | 0 | 1 | 1 | 0 | 1 | 0 |
   | 1 0 | 0 | 1 | 1 | 0 | 1 | 0 |
   | 1 1 | 1 | 1 | 0 | 0 | 0 | 1 |

   - The only gate that gives 0 for input 1,1 **and** 1 for every other input is NAND.
   - The gates giving 0 for input 1,1 are NAND, NOR and XOR.

   </blockquote>
   </details>

15. **The universal gate that can be used to implement any Boolean expression is ---** *[nipu bhai mcq 229]*  
   (a) NAND  
   (b) EXOR  
   (c) OR  
   (d) AND

   answer: a — NAND  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) NAND.** NAND is a *universal gate*: using only NAND gates you can build NOT, AND and OR, and therefore any Boolean expression.

   With NAND alone:

   - **NOT:** tie both inputs together: $\overline{A \cdot A} = \overline{A}$ (1 gate).
   - **AND:** NAND followed by a NAND inverter: $\overline{\overline{AB}} = AB$ (2 gates).
   - **OR:** invert both inputs with NANDs, then NAND them: $\overline{\overline{A}\cdot\overline{B}} = A + B$ (3 gates).

   Since {AND, OR, NOT} can express any function in SOP or POS form, NAND alone can too. This is why chip makers like NAND: one gate type is cheap to make in bulk.

   Why the other options are wrong:

   - **(b) EXOR:** XOR alone cannot make AND or OR; it is not universal.
   - **(c) OR and (d) AND:** they cannot make NOT, so they are not universal.

   **Remember for the exam**

   - The two universal gates are **NAND** and **NOR**.
   - NAND–NAND realisation = two-level form of an **SOP** expression.
   - NOR–NOR realisation = two-level form of a **POS** expression.
   - NAND flash memory and most CMOS standard cells are built around NAND logic.

   </blockquote>
   </details>

16. **The expression of an EXOR gate is ________** *[nipu bhai mcq 229]*  
   (a) $\overline{A}B + A\overline{B}$  
   (b) $AB + \overline{A}\,\overline{B}$  
   (c) A + A.B  
   (d) $\overline{A} + \overline{B}$

   answer: a — $\overline{A}B + A\overline{B}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) $\overline{A}B + A\overline{B}$.** An XOR (exclusive-OR) gate gives 1 when exactly one input is 1, i.e. when the inputs are different. Writing the two "1" rows of its truth table as terms gives $\overline{A}B + A\overline{B}$.

   To find a gate's expression, pick the rows where the output is 1 and write one product term per row (this is the *sum of products*, SOP, form):

   - Row A = 0, B = 1 → term $\overline{A}B$.
   - Row A = 1, B = 0 → term $A\overline{B}$.

   OR them together: $A \oplus B = \overline{A}B + A\overline{B}$.

   ![XOR gate symbol with inputs A and B and its truth table showing output 1 only when the inputs differ](images/dld-xor-gate-symbol-truth-table.webp)
   *Figure: XOR gate symbol and truth table. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(b) $AB + \overline{A}\,\overline{B}$:** 1 when the inputs are equal — this is XNOR.
   - **(c) A + A.B:** by the absorption law this is just A.
   - **(d) $\overline{A} + \overline{B}$:** by De Morgan this is $\overline{AB}$, the NAND gate.

   **Remember for the exam**

   - XOR (POS form): $(A + B)(\overline{A} + \overline{B})$.
   - XNOR: $AB + \overline{A}\,\overline{B} = \overline{A \oplus B}$.
   - Half adder: Sum = $A \oplus B$, Carry = $AB$.
   - XOR is called the "odd detector" and the "controlled inverter" ($A \oplus 1 = \overline{A}$, $A \oplus 0 = A$).

   </blockquote>
   </details>

17. **The ________ gate is an OR gate followed by a NOT gate.** *[nipu bhai mcq 229]*  
   (a) NAND  
   (b) EXOR  
   (c) NOR  
   (d) EXNOR

   answer: c — NOR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) NOR.** NOR means "NOT OR": an OR gate whose output is passed through a NOT gate (inverter), so $Y = \overline{A + B}$.

   The name tells you the structure. The OR part gives $A + B$, and the NOT part flips it. In the symbol, the NOT is drawn as a small bubble at the output of the OR shape. So the output is 1 only when all inputs are 0.

   Why the other options are wrong:

   - **(a) NAND:** an **AND** gate followed by NOT, $\overline{AB}$.
   - **(b) EXOR:** gives 1 when inputs differ, $\overline{A}B + A\overline{B}$; it is not OR + NOT.
   - **(d) EXNOR:** an **XOR** gate followed by NOT.

   **Remember for the exam**

   | Gate | Built as | Expression |
   |---|---|---|
   | NAND | AND + NOT | $\overline{AB}$ |
   | NOR | OR + NOT | $\overline{A + B}$ |
   | XNOR | XOR + NOT | $\overline{A \oplus B}$ |

   - Do not confuse "OR followed by NOT" (NOR) with "NOT on the inputs, then OR" — the second one is NAND by De Morgan.
   - NOR alone is a universal gate.

   </blockquote>
   </details>

18. **Which of the following are universal gates?** *[nipu bhai mcq clouditorg exam]*  
   (a) NAND and NOR  
   (b) AND and OR  
   (c) XOR and XNOR  
   (d) NOT and OR

   answer: a — NAND and NOR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) NAND and NOR.** NAND and NOR are called *universal gates* because each one alone can build NOT, AND and OR, and so any logic circuit.

   A *universal gate* is a single gate type that is functionally complete. For NAND: NOT = NAND with tied inputs, AND = NAND + NOT, OR = NOT on both inputs + NAND. For NOR it is the mirror image: NOT = NOR with tied inputs, OR = NOR + NOT, AND = NOT on both inputs + NOR. Because every Boolean function can be written using AND, OR and NOT, it can also be written with only NANDs or only NORs.

   Why the other options are wrong:

   - **(b) AND and OR:** they cannot make NOT, so they are not complete even together.
   - **(c) XOR and XNOR:** they can make NOT (XOR with 1) but never AND or OR.
   - **(d) NOT and OR:** this pair *is* a complete set, but it is two different gates, not a "universal gate". The term universal gate means one gate type alone.

   **Remember for the exam**

   - Universal gates: **NAND** and **NOR** only.
   - Basic gates: AND, OR, NOT.
   - Derived / special gates: XOR, XNOR.
   - Minimum NAND gates: NOT 1, AND 2, OR 3, NOR 4, XOR 4, XNOR 5.
   - Minimum NOR gates: NOT 1, OR 2, AND 3, NAND 4, XNOR 4, XOR 5.

   </blockquote>
   </details>

19. **Which gate is called a universal gate?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) OR  
   (b) NAND  
   (c) XOR  
   (d) AND

   answer: b — NAND  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) NAND.** NAND is a universal gate because using NAND gates alone you can build every other gate and hence any digital circuit.

   The word *universal* here means "enough by itself". With only NAND gates:

   - NOT A = NAND(A, A).
   - A AND B = NOT(NAND(A, B)) — two NAND gates.
   - A OR B = NAND(NOT A, NOT B) — three NAND gates.

   Once NOT, AND and OR are available, any Boolean expression can be built. NOR has the same property, so NAND and NOR are the two universal gates.

   Why the other options are wrong:

   - **(a) OR and (d) AND:** they cannot make an inverter, so they cannot build every function.
   - **(c) XOR:** XOR alone cannot make AND or OR; it only makes "odd parity" type functions.

   **Remember for the exam**

   - NAND = AND + NOT; output is 0 only when all inputs are 1.
   - NOR = OR + NOT; output is 1 only when all inputs are 0.
   - Both NAND and NOR are universal; NAND is more common in practice because CMOS NAND gates are faster and smaller than NOR gates.
   - A two-level AND–OR (SOP) circuit can be redrawn directly as NAND–NAND.

   </blockquote>
   </details>

20. **In which of the following gates, the output is 1, if and only if at least one input is 1?** *[nipu bhai mcq 748]*  
   (a) NOR  
   (b) AND  
   (c) OR  
   (d) NAND

   answer: c — OR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) OR.** An OR gate outputs 1 if and only if at least one of its inputs is 1. Its output is 0 only when every input is 0.

   "If and only if at least one input is 1" describes the OR rule exactly: $Y = A + B$. Think of two switches in parallel feeding a lamp — closing either switch (or both) turns the lamp on.

   Why the other options are wrong:

   - **(a) NOR:** the opposite — output is 1 only when **no** input is 1 (all 0).
   - **(b) AND:** needs **all** inputs to be 1, not just one.
   - **(d) NAND:** output is 1 when at least one input is **0**. For inputs (1, 0) NAND gives 1, but for (0, 0) it also gives 1 even though no input is 1, so it fails "if and only if".

   **Remember for the exam**

   | Phrase in the question | Gate |
   |---|---|
   | at least one input is 1 → output 1 | OR |
   | all inputs are 1 → output 1 | AND |
   | all inputs are 0 → output 1 | NOR |
   | at least one input is 0 → output 1 | NAND |
   | odd number of inputs are 1 → output 1 | XOR |
   | inputs are equal → output 1 | XNOR |

   </blockquote>
   </details>

21. **What is the minimum number of two-input NAND gates used to perform the function of two input OR gate ?** *[nipu bhai mcq 748]*  
   (a) One  
   (b) Two  
   (c) Three  
   (d) four

   answer: c — Three  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Three.** You need three 2-input NAND gates to make a 2-input OR gate: two to invert A and B, and one more to NAND the inverted signals.

   Use De Morgan's law: $A + B = \overline{\overline{A} \cdot \overline{B}}$. The right side is just a NAND of $\overline{A}$ and $\overline{B}$. So:

   - **Gate 1:** NAND(A, A) = $\overline{A}$ (a NAND with tied inputs works as NOT).
   - **Gate 2:** NAND(B, B) = $\overline{B}$.
   - **Gate 3:** NAND($\overline{A}$, $\overline{B}$) = $\overline{\overline{A}\cdot\overline{B}} = A + B$.

   ![OR gate made from three NAND gates: two NAND gates with tied inputs invert A and B, and a third NAND combines A' and B' to give A + B](images/dld-or-gate-using-nand.png)
   *Figure: Implementation of OR gate from NAND gates. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) One:** a single NAND gives $\overline{AB}$, which is not OR.
   - **(b) Two:** two NANDs in series give AND ($\overline{\overline{AB}} = AB$), not OR.
   - **(d) Four:** four NAND gates are needed for NOR (OR + one more inverter) or XOR, not OR.

   **Remember for the exam**

   | Target gate | Minimum 2-input NAND gates |
   |---|---|
   | NOT | 1 |
   | AND | 2 |
   | OR | 3 |
   | NOR | 4 |
   | XOR | 4 |
   | XNOR | 5 |

   - For NOR-only design the counts for AND and OR swap: OR needs 2, AND needs 3.

   </blockquote>
   </details>

22. **Which of the following gates are added to the inputs of the OR gate to convert it to the NAND gate ?** *[nipu bhai mcq 749]*  
   (a) NOT  
   (b) AND  
   (c) OR  
   (d) XOR

   answer: a — NOT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) NOT.** Put a NOT gate (inverter) on each input of an OR gate. The output becomes $\overline{A} + \overline{B}$, which by De Morgan's law equals $\overline{A \cdot B}$ — the NAND function.

   This is the "bubbled OR" idea. De Morgan's first theorem says the complement of a product equals the sum of the complements: $\overline{AB} = \overline{A} + \overline{B}$. So an OR gate with inverted inputs and a NAND gate have exactly the same truth table: output 0 only when A = B = 1.

   Why the other options are wrong:

   - **(b) AND:** adding AND gates before the OR changes it into an AND-OR (SOP) circuit, not NAND.
   - **(c) OR:** OR feeding OR is still just OR.
   - **(d) XOR:** XOR gates at the inputs do not produce the NAND truth table.

   **Remember for the exam**

   | Change made | Result |
   |---|---|
   | NOT on all inputs of OR | NAND |
   | NOT on all inputs of AND | NOR |
   | NOT on the output of OR | NOR |
   | NOT on the output of AND | NAND |
   | NOT on all inputs **and** output of AND | OR |
   | NOT on all inputs **and** output of OR | AND |

   - De Morgan's laws: $\overline{AB} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A}\,\overline{B}$.

   </blockquote>
   </details>

23. **Which table shows the logical state of a digital circuit output for every possible combination of logical states in the inputs ?** *[nipu bhai mcq 749]*  
   (a) Function table  
   (b) Truth table  
   (c) Routing table  
   (d) ASCII table

   answer: b — Truth table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Truth table.** A truth table lists every possible combination of input values and shows the output for each one.

   A digital circuit works with only two logic levels: 0 (LOW) and 1 (HIGH). If a circuit has *n* inputs, there are $2^n$ possible input combinations. A truth table has one row for each combination, so it describes the circuit's behaviour completely. For example, a 2-input gate needs 4 rows and a 3-input gate needs 8 rows.

   **Why the other options are wrong:**
   - (a) Function table — a loose name sometimes used for the operation table of an IC (for example a MUX or a counter chip), but the standard name for "output for every input combination" is truth table.
   - (c) Routing table — used by routers in computer networks to decide where to send packets.
   - (d) ASCII table — a character code chart that maps letters and symbols to 7-bit numbers.

   **Remember for the exam:**

   | Table | What it shows |
   |---|---|
   | Truth table | Output for every input combination (combinational circuits) |
   | Characteristic table | Next state $Q_{n+1}$ for given inputs and present state (flip-flops) |
   | Excitation table | Inputs needed to move from present state to a desired next state (flip-flop design) |
   | State table | Present state, input, next state and output (sequential circuits) |

   - Number of rows in a truth table = $2^n$ for *n* inputs.

   </blockquote>
   </details>

24. **The output of NOR gate is** *[nipu bhai mcq 749]*  
   (a) High if all of its inputs are high  
   (b) Low if all of its inputs are low  
   (c) High if all of its inputs are low  
   (d) High if only of its inputs is low

   answer: c — High if all of its inputs are low  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) High if all of its inputs are low.** A NOR gate is an OR gate followed by a NOT gate, so its output is 1 only when every input is 0.

   The OR gate gives 1 if **any** input is 1. The NOR gate inverts this result. So NOR gives 0 whenever any input is 1, and gives 1 only in the single case where all inputs are 0. Its Boolean expression is $Y = \overline{A + B}$.

   ![Table of the basic logic gates showing the graphic symbol, Boolean function and truth table of AND, OR, NOT, Buffer, NAND, NOR, XOR and XNOR](images/dld-logic-gates-symbols-truth-tables.webp)
   *Figure: Symbols and truth tables of the basic gates; the NOR column shows output 1 only for input 00. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) High if all inputs are high — this is the AND gate. NOR gives 0 here.
   - (b) Low if all inputs are low — wrong; all-low inputs give a HIGH NOR output.
   - (d) High if only one input is low — if the other input is high, the NOR output is 0.

   **Remember for the exam:**

   | Gate | Output is 1 when |
   |---|---|
   | AND | all inputs are 1 |
   | OR | at least one input is 1 |
   | NAND | at least one input is 0 |
   | NOR | all inputs are 0 |
   | XOR | odd number of inputs are 1 |
   | XNOR | even number of inputs are 1 (inputs equal, for 2 inputs) |

   - NAND and NOR are **universal gates**: any logic circuit can be built from only NAND or only NOR gates.

   </blockquote>
   </details>

## Counters & Shift Registers (19)

1. **A n stage ripple counter can count up to** *[nipu bhai mcq 221]*  
   (a) 2$^n$  
   (b) 2$^n$ – 1  
   (c) n  
   (d) 2$^{n-1}$

   answer: b — 2$^n$ – 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) $2^n - 1$.** An n-stage (n flip-flop) ripple counter has $2^n$ states, numbered 0 to $2^n - 1$, so the highest number it can count up to is $2^n - 1$.

   A **ripple counter** is an asynchronous counter. Each flip-flop stores one bit, so n flip-flops make an n-bit binary number. An n-bit number can take $2^n$ different values. Counting starts at 0, so the last value is $2^n - 1$. Example: a 3-stage counter has $2^3 = 8$ states, 000 to 111, and counts up to 7.

   Note the wording: "number of states" (the MOD number) is $2^n$, while "count up to" (the maximum count) is $2^n - 1$. Exams use both forms, so read the question carefully.

   **Why the other options are wrong:**
   - (a) $2^n$ — this is the number of states (MOD number), not the largest count.
   - (c) n — that is the number of flip-flops (and the number of states of an n-bit *ring* counter).
   - (d) $2^{n-1}$ — this is only half the states; it has no meaning for a full binary counter.

   **Remember for the exam:**

   | Counter with n flip-flops | Number of states |
   |---|---|
   | Binary (ripple or synchronous) | $2^n$ (max count $2^n - 1$) |
   | Ring counter | n |
   | Johnson (twisted ring) counter | 2n |

   - Flip-flops needed for a MOD-N counter: smallest n with $2^n \ge N$.
   - An n-bit ripple counter divides the clock frequency by $2^n$.

   </blockquote>
   </details>

2. **Register is a** *[nipu bhai mcq 221]*  
   (a) Set of capacitor used to register input instructions in a digital computer.  
   (b) Set to paper tapes and cards put in a file.  
   (c) Temporary storage unit within the CPU having dedicated or general purpose use.  
   (d) Part of the auxiliary memory.

   answer: c — Temporary storage unit within the CPU having dedicated or general purpose use.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Temporary storage unit within the CPU having dedicated or general purpose use.** A register is a very small and very fast storage place inside the CPU.

   A **register** holds the data, instruction or address that the CPU is working on right now. It is built from flip-flops, one flip-flop per bit, so an 8-bit register has 8 flip-flops. Some registers have a **dedicated** job (for example the Program Counter holds the address of the next instruction). Others are **general purpose** and can hold any value the program needs.

   **Why the other options are wrong:**
   - (a) Set of capacitors — registers are made of flip-flops, not capacitors (capacitors are used in DRAM cells).
   - (b) Paper tapes and cards in a file — these are old input/storage media, not registers.
   - (d) Part of auxiliary memory — auxiliary (secondary) memory means hard disk, SSD and similar; registers are inside the CPU.

   **Remember for the exam:**

   | Register | Job |
   |---|---|
   | PC (Program Counter) | address of the next instruction |
   | IR (Instruction Register) | instruction being executed now |
   | MAR (Memory Address Register) | address to read/write in memory |
   | MDR / MBR | data read from or written to memory |
   | ACC (Accumulator) | result of ALU operations |

   - Memory speed order: Registers > Cache > Main memory (RAM) > Secondary storage.
   - An n-bit register stores n bits using n flip-flops.

   </blockquote>
   </details>

3. **If in a shift resistor Q, is fed back to input the resulting counter is** *[nipu bhai mcq 221]*  
   (a) Twisted ring with N 1 scale  
   (b) Ring counter with N1 scale  
   (c) Twisted ring with 2 N 1 scale  
   (d) Ring counter with 2 N 1 scale

   answer: c — Twisted ring with 2 N 1 scale  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Twisted ring with 2N : 1 scale.** When the complemented output ($\overline{Q}$) of the last stage of a shift register is fed back to the input, the circuit becomes a twisted-ring (Johnson) counter with 2N states.

   A **ring counter** is a shift register whose last output $Q$ is fed back to the first input; a single 1 circulates and the counter has N states for N flip-flops. If instead the **inverted** output $\overline{Q}$ is fed back, the circuit is called a **twisted ring**, **switch-tail ring** or **Johnson counter**. Starting from all 0s, 1s fill in from the left, then 0s fill in, so it passes through **2N** states before repeating. "2N : 1 scale" means it divides the clock by 2N (MOD-2N).

   ![Four D flip-flops connected in series with a common clock and clear line, and the output of the last flip-flop fed back to the D input of the first flip-flop](images/dld-johnson-counter-circuit.png)
   *Figure: 4-bit Johnson counter; the feedback comes from the complemented output Q' of flip-flop 4. Source: GeeksforGeeks.*

   ![Johnson counter truth table showing the 8 states of a 4-bit Johnson counter for clock pulses 0 to 7](images/dld-johnson-counter-truth-table.jpg)
   *Figure: A 4-flip-flop Johnson counter goes through 8 (= 2N) states. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Twisted ring with N : 1 scale — a twisted ring has 2N states, not N.
   - (b) Ring counter with N : 1 scale — a ring counter feeds back $Q$, not $\overline{Q}$.
   - (d) Ring counter with 2N : 1 scale — a ring counter has only N states.

   **Remember for the exam:**

   | Counter | Feedback | States with N flip-flops |
   |---|---|---|
   | Ring counter | $Q$ of last stage | N |
   | Johnson / twisted ring | $\overline{Q}$ of last stage | 2N |

   - Both are synchronous counters built from shift registers.
   - A Johnson counter needs only 2-input AND gates to decode each state.

   </blockquote>
   </details>

4. **A switch-tail ring counter is made by using asingle DFF. The resulting circuit is** *[nipu bhai mcq 222]*  
   (a) SR flip-flop  
   (b) JK flip-flop  
   (c) D-flip-flop  
   (d) T-flip-flop

   answer: d — T-flip-flop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) T flip-flop.** A one-stage switch-tail (Johnson) counter feeds $\overline{Q}$ back to D, so the flip-flop changes state on every clock pulse — exactly what a T flip-flop with T = 1 does.

   A **switch-tail ring counter** (Johnson counter) feeds the complemented output of the last stage back to the first stage. With only **one** D flip-flop, the last stage is also the first, so we connect $D = \overline{Q}$.

   - If Q = 0, then D = 1, so after the clock Q becomes 1.
   - If Q = 1, then D = 0, so after the clock Q becomes 0.

   The output toggles on every clock edge. A **T (toggle) flip-flop** with T = 1 behaves the same way. The circuit gives 2 states (2N with N = 1) and divides the clock frequency by 2.

   ![T flip-flop symbol with T tied to 1 and the timing diagram showing Q toggling on each clock pulse at half the clock frequency](images/dld-t-flip-flop-frequency-divider-timing.png)
   *Figure: A T flip-flop with T = 1 toggles on every clock pulse and divides the frequency by 2. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) SR flip-flop — needs separate Set and Reset inputs; it does not toggle by itself.
   - (b) JK flip-flop — can toggle (J = K = 1), but the circuit built here behaves as a toggle-only device, which is the T flip-flop.
   - (c) D flip-flop — a plain D flip-flop just copies D; the feedback changes its behaviour into toggling.

   **Remember for the exam:**
   - D flip-flop to T flip-flop: $D = T \oplus Q$; with T = 1 this becomes $D = \overline{Q}$.
   - JK flip-flop to T flip-flop: tie J and K together (J = K = T).
   - A T flip-flop with T = 1 is a divide-by-2 circuit; n of them in cascade divide by $2^n$.

   </blockquote>
   </details>

5. **A pulse train can be delayed by a finite number periods using of clock** *[nipu bhai mcq 222]*  
   (a) A serial - in serial-out shift register  
   (b) A serial - in parallel-out shift register  
   (c) A parallel-in serial-out shift register  
   (d) A serial in parallel-out shift register

   answer: a — A serial - in serial-out shift register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A serial-in serial-out shift register.** A SISO shift register outputs each input bit again after N clock pulses, so it delays a pulse train by N clock periods.

   In a **SISO (serial-in serial-out)** shift register, the flip-flops are connected in a chain and share one clock. On every clock pulse, each bit moves one flip-flop to the right. A bit that enters the first flip-flop reaches the serial output only after it has passed through all N stages. So the output is the same pulse train as the input, but **delayed by N clock periods**. Delay time = $N \times T_{clock}$ = $N / f_{clock}$.

   ![Four D flip-flops in a chain with a common clock; serial input enters flip-flop 1 and serial output comes out of flip-flop 4](images/dld-siso-shift-register.png)
   *Figure: Serial-in serial-out shift register built from four D flip-flops. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) and (d) Serial-in parallel-out — converts serial data to parallel; its main use is serial-to-parallel conversion, not delay. (Options b and d are printed the same.)
   - (c) Parallel-in serial-out — converts parallel data to serial.

   **Remember for the exam:**

   | Type | Main use |
   |---|---|
   | SISO | time delay |
   | SIPO | serial to parallel conversion |
   | PISO | parallel to serial conversion |
   | PIPO | temporary storage (fastest, 1 clock) |

   - Example: an 8-bit SISO register at 2 MHz gives a delay of $8 \times 0.5\,\mu s = 4\,\mu s$.
   - Loading n bits serially needs n clock pulses; loading in parallel needs 1.

   </blockquote>
   </details>

6. **For the initial state of 000, the function performed by the arrangement of the J-K flip-flop in the given figure is** *[nipu bhai mcq 222]*  
   ![Three J-K flip-flops connected in a ring with a common clock](images/dld-p222-q4-jk-flip-flop-ring-arrangement.jpg)

   (a) Shift Register  
   (b) Mod-3 Counter  
   (c) Mod-6 Counter  
   (d) Mod-2 Counter

   answer: c — Mod-6 Counter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Mod-6 Counter.** The three J-K flip-flops in the figure form a twisted-ring (Johnson) counter, and a Johnson counter with N = 3 flip-flops goes through 2N = 6 states starting from 000.

   This is a GATE CSE 1993 question. In the figure, each J-K flip-flop passes its output to the next stage (J = Q, K = $\overline{Q}$ of the previous stage, so each stage acts like a D flip-flop), and the last stage's outputs are fed back **crossed** to the first stage. That crossed feedback is the same as feeding $\overline{Q}$ back, which is a Johnson counter. Starting from 000, the states are:

   | Clock | $Q_A$ | $Q_B$ | $Q_C$ |
   |---|---|---|---|
   | 0 | 0 | 0 | 0 |
   | 1 | 1 | 0 | 0 |
   | 2 | 1 | 1 | 0 |
   | 3 | 1 | 1 | 1 |
   | 4 | 0 | 1 | 1 |
   | 5 | 0 | 0 | 1 |
   | 6 | 0 | 0 | 0 (repeats) |

   Six different states, then it repeats, so it is a MOD-6 counter.

   **Why the other options are wrong:**
   - (a) Shift register — the circuit is built from a shift register, but its function here is counting through a fixed cycle. (The original GATE key also accepts this, as the circuit is a shift-register counter.)
   - (b) Mod-3 Counter — would need only 3 states.
   - (d) Mod-2 Counter — happens only if the counter starts in an unused state such as 010 or 101, which then toggles between those two.

   **Remember for the exam:**
   - Johnson counter: N flip-flops give 2N states; it uses only 2N of the $2^N$ possible states.
   - Unused states (here 010 and 101) form a separate lock-out loop, so a Johnson counter must be started from a valid state.
   - Ring counter: N flip-flops give N states.

   </blockquote>
   </details>

7. **A register is** *[nipu bhai mcq 223]*  
   (a) Individual memory unit  
   (b) Storage device  
   (c) Composed of flip-flop  
   (d) Used to store 1-bit value

   answer: c — Composed of flip-flop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Composed of flip-flops.** A register is a group of flip-flops, where each flip-flop stores one bit.

   A **flip-flop** is a 1-bit memory element. When n flip-flops share a common clock and are used together, they form an **n-bit register**. Registers hold data for a short time inside the CPU or other digital systems. Some registers can also shift their bits; these are called **shift registers**. This option describes what a register is actually built from, which is the textbook definition.

   **Why the other options are wrong:**
   - (a) Individual memory unit — too vague; a register is a group of flip-flops, not a single memory unit.
   - (b) Storage device — loosely true, but too general; it does not define a register (a hard disk is also a storage device).
   - (d) Used to store 1-bit value — a single flip-flop stores 1 bit; a register stores many bits (n bits).

   **Remember for the exam:**
   - n-bit register = n flip-flops.
   - A register is a **sequential circuit** (its output depends on stored past inputs).
   - Ways to shift data: serial (one bit per clock) and parallel (all bits at once).
   - Four shift register types: SISO, SIPO, PISO, PIPO.
   - Register vs counter: a register has no fixed sequence of states; a counter does.

   </blockquote>
   </details>

8. **The data entered in serial form is called** *[nipu bhai mcq 223]*  
   (a) Serial data  
   (b) Sequential data  
   (c) Spatial code  
   (d) Temporal code

   answer: d — Temporal code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Temporal code.** Serial data is sent one bit after another over time, so its information is spread out in time — hence it is called a temporal code.

   "Temporal" means "related to time". In **serial** form, all bits travel on one line, one bit per clock pulse. To read the whole word you must watch the line over several clock periods; the position of each bit is a position in **time**. In **parallel** form, all bits are present at the same moment on separate lines, so the bits are spread out in **space** — this is called a **spatial code**.

   **Why the other options are wrong:**
   - (a) Serial data — a general description, not the technical name the question asks for.
   - (b) Sequential data — "sequential" describes circuits with memory, not a data code.
   - (c) Spatial code — this is the name for parallel data, not serial data.

   **Remember for the exam:**

   | Form | Name | Lines needed | Clock pulses to load n bits |
   |---|---|---|---|
   | Serial | Temporal code | 1 | n |
   | Parallel | Spatial code | n | 1 |

   - SIPO register converts temporal (serial) to spatial (parallel) code; PISO does the reverse.
   - Serial shifting moves one bit per clock pulse; parallel shifting moves all bits at once.

   </blockquote>
   </details>

9. **The data entered in parallel form to registers is called** *[nipu bhai mcq 223]*  
   (a) Spatial code  
   (b) Temporal code  
   (c) Parallel code  
   (d) None of these

   answer: a — Spatial code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Spatial code.** In parallel form all bits are present at the same time on separate lines, so the information is spread out in space — hence it is called a spatial code.

   "Spatial" means "related to space". When data is loaded into a register in **parallel**, every bit has its own wire and its own flip-flop, and all bits are loaded with a single clock pulse. The position of each bit is a physical position (which wire, which flip-flop). In **serial** form the bits follow one another in time on a single wire, which is called a **temporal code**.

   **Why the other options are wrong:**
   - (b) Temporal code — this is the name for serial data, not parallel data.
   - (c) Parallel code — describes the form, but it is not the technical name used for this idea.
   - (d) None of these — wrong, because (a) is correct.

   **Remember for the exam:**

   | Form | Name | Speed | Wires |
   |---|---|---|---|
   | Parallel | Spatial code | fast (1 clock) | n wires |
   | Serial | Temporal code | slow (n clocks) | 1 wire |

   - PIPO register: parallel in, parallel out — fastest, used for temporary storage.
   - PISO converts spatial to temporal; SIPO converts temporal to spatial.

   </blockquote>
   </details>

10. **Which one is not a type of shift register?** *[nipu bhai mcq 224]*  
   (a) Bidirectional  
   (b) Unidirectional  
   (c) Left shift  
   (d) Right shift

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the options is truly "not a type".** All four — bidirectional, unidirectional, left shift and right shift — are real kinds of shift register. The book's intended answer is **(b) Unidirectional**, but standard references do list unidirectional shift registers.

   Shift registers are classified by the **direction** in which data moves:
   - A **unidirectional** shift register moves data in only one direction. It is either a **left shift** register or a **right shift** register.
   - A **bidirectional** shift register can move data left or right, chosen by a mode/control input.
   - A **universal** shift register can shift left, shift right, load in parallel and hold.

   So "left shift" and "right shift" are the two kinds of unidirectional register, and "unidirectional" is simply the group name for them. Sanfoundry's own registers quiz says: registers that shift in one direction are called unidirectional shift registers. In an exam using the book's key, choose (b), because it is the only option that is a group name rather than a direction.

   **Why each option is a real type:**
   - (a) Bidirectional — shifts both ways using a mode control line.
   - (b) Unidirectional — shifts one way only (the category that contains left and right shift).
   - (c) Left shift — each shift left multiplies the binary number by 2.
   - (d) Right shift — each shift right divides the binary number by 2.

   **Remember for the exam:**

   | Classification by | Types |
   |---|---|
   | Direction | unidirectional (left or right), bidirectional, universal |
   | Input/output mode | SISO, SIPO, PISO, PIPO |

   - Universal shift register = bidirectional + parallel load (e.g., IC 74194).

   </blockquote>
   </details>

11. **In a ripple counter using edge-triggered JK flip- flops, the pulse input is applied to the** *[nipu bhai mcq 224]*  
   (a) Clock input of all flip-flops  
   (b) Clock input of one flip-flops  
   (c) J and K input of one flip-flop  
   (d) J and K input of all flip-flops

   answer: b — Clock input of one flip-flops  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Clock input of one flip-flop.** In a ripple counter only the first flip-flop receives the external clock pulses; every other flip-flop is clocked by the output of the flip-flop before it.

   A **ripple counter** is an **asynchronous** counter: its flip-flops do not change at the same time. The input pulses go to the clock of the first (least significant) flip-flop. Its output Q then drives the clock of the second flip-flop, and so on. The change "ripples" through the chain like a wave. All J and K inputs are tied HIGH (J = K = 1), so each flip-flop toggles when its clock edge arrives.

   ![Three J-K flip-flops with J and K tied to logic 1; the external clock goes only to the first flip-flop, and each output Q0 and Q1 drives the clock of the next stage](images/dld-3-bit-ripple-counter-jk.jpg)
   *Figure: 3-bit ripple counter using J-K flip-flops. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Clock input of all flip-flops — that is a **synchronous** counter.
   - (c) J and K input of one flip-flop — J and K are held at 1; the pulses go to the clock input.
   - (d) J and K input of all flip-flops — same mistake; pulses are not applied to J and K.

   **Remember for the exam:**

   | Point | Ripple (asynchronous) | Synchronous |
   |---|---|---|
   | Clock goes to | first flip-flop only | all flip-flops |
   | Speed | slower (delay = $n \times t_{pd}$) | faster (delay = one $t_{pd}$) |
   | Circuit | simple | needs extra gates |
   | Glitches in decoding | possible | fewer |

   - Maximum clock frequency of an n-bit ripple counter: $f_{max} = 1 / (n \times t_{pd})$.

   </blockquote>
   </details>

12. **Ring shift and Johnson counters are ______** *[nipu bhai mcq 230]*  
   (a) Synchronous counters  
   (b) Asynchronous counters  
   (c) True binary counters  
   (d) Synchronous and true binary counters

   answer: a — Synchronous counters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Synchronous counters.** Ring and Johnson counters are shift-register counters in which every flip-flop receives the same clock pulse at the same time, so they are synchronous.

   A **ring counter** is a shift register whose last output Q is fed back to the first input. A **Johnson counter** (twisted ring) feeds back $\overline{Q}$ instead. In both, all flip-flops share one common clock line, so they all change state together — this is the meaning of **synchronous**. They are not **true binary counters**, because their outputs do not follow the binary sequence 000, 001, 010, 011, ...

   **Why the other options are wrong:**
   - (b) Asynchronous counters — in an asynchronous (ripple) counter, only the first flip-flop gets the clock.
   - (c) True binary counters — a ring counter gives one-hot patterns (1000, 0100, ...), and a Johnson counter gives 0000, 1000, 1100, ...; neither counts in binary.
   - (d) Synchronous and true binary counters — the "true binary" part is wrong.

   **Remember for the exam:**

   | Counter | States for N flip-flops | Binary sequence? | Decoding |
   |---|---|---|---|
   | Ring | N | No (one-hot) | no gates needed |
   | Johnson | 2N | No | 2-input AND gates |
   | Binary | $2^N$ | Yes | N-input gates |

   - Ring and Johnson counters are also called shift-register counters.

   </blockquote>
   </details>

13. **Ripple counters are also called ______** *[nipu bhai mcq 230]*  
   (a) SSI counters  
   (b) Asynchronous counters  
   (c) Synchronous counters  
   (d) VLSI counters

   answer: b — Asynchronous counters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Asynchronous counters.** In a ripple counter the flip-flops are not clocked together; each stage is triggered by the previous stage's output, so it is an asynchronous counter.

   "Asynchronous" means "not at the same time". Only the first flip-flop gets the external clock. Its output clocks the second flip-flop, which clocks the third, and so on. Each flip-flop adds its own propagation delay, so the change spreads through the counter like a ripple on water — that is why it is called a **ripple counter**.

   **Why the other options are wrong:**
   - (a) SSI counters — SSI (Small Scale Integration) is a chip size class (fewer than about 10 gates), not a counter type.
   - (c) Synchronous counters — these clock all flip-flops together; that is the opposite of ripple.
   - (d) VLSI counters — VLSI (Very Large Scale Integration) is also a chip size class.

   **Remember for the exam:**
   - Ripple counter = asynchronous counter = serial counter.
   - Synchronous counter = parallel counter (all flip-flops clocked at once).
   - Total delay of an n-bit ripple counter = $n \times t_{pd}$; a synchronous counter's delay is about one $t_{pd}$, so synchronous counters are faster.
   - Integration scale: SSI < 10 gates, MSI 10–100, LSI 100–10,000, VLSI > 10,000 gates.

   </blockquote>
   </details>

14. **The main difference between a register and a counter is ______** *[nipu bhai mcq 230]*  
   (a) A register has no specific sequence of states  
   (b) A counter has no specific sequence of states  
   (c) A register has capability to store one bit of information but counter has n-bit  
   (d) A register counts data

   answer: a — A register has no specific sequence of states  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A register has no specific sequence of states.** A counter steps through a fixed, predefined sequence of states with each clock pulse, while a register simply stores (or shifts) whatever data is given to it.

   Both registers and counters are built from flip-flops. A **counter** is designed so that each clock pulse moves it to the next state in a set order, for example 000 → 001 → 010 → ... A **register** has no such built-in order. Its next contents depend only on the data you load or shift in. The only exception is a specially wired register such as a ring counter, which is a register made to follow a sequence.

   **Why the other options are wrong:**
   - (b) A counter has no specific sequence of states — the reverse is true; a counter's whole job is to follow a sequence.
   - (c) A register stores one bit but a counter stores n bits — both can be n bits wide; a single flip-flop stores one bit.
   - (d) A register counts data — counting is the job of a counter.

   **Remember for the exam:**

   | Point | Register | Counter |
   |---|---|---|
   | Main job | store / shift data | count clock pulses |
   | State sequence | none fixed | fixed (binary or other) |
   | Built from | flip-flops | flip-flops |
   | Example | shift register, PC, ACC | ripple, synchronous, ring, Johnson |

   - A counter is a special kind of register that goes through a predetermined sequence of states.

   </blockquote>
   </details>

15. **A register that is used to store binary information is called ______** *[nipu bhai mcq 230]*  
   (a) Data register  
   (b) Binary register  
   (c) Shift register  
   (d) D Register

   answer: b — Binary register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Binary register.** A register that stores binary information (0s and 1s) is called a binary register.

   A **binary register** is a group of flip-flops connected together to store data as 0s and 1s. Each flip-flop is a binary cell that holds one bit, so an n-bit binary register stores n bits. Data is loaded into it when the clock pulse arrives. This is the definition given in the Sanfoundry registers quiz and in Tutorialspoint's digital electronics notes.

   **Why the other options are wrong:**
   - (a) Data register — a general CPU term (for example the Memory Data Register), not the textbook name asked for here.
   - (c) Shift register — a register whose stored bits can be moved left or right; that is a special ability, not just storage.
   - (d) D register — a register built from D flip-flops; "D" stands for Data, but this names the flip-flop type, not the storage function.

   **Remember for the exam:**
   - Register = group of flip-flops suitable for storing binary information.
   - An n-bit register has n flip-flops and stores n bits.
   - A register is a sequential circuit.
   - Registers that shift one way are unidirectional; registers that shift both ways are bidirectional.
   - Number of shift register types by input/output: 4 (SISO, SIPO, PISO, PIPO).

   </blockquote>
   </details>

16. **In serial shifting method, data shifting occurs ______** *[nipu bhai mcq 230]*  
   (a) One bit at a time  
   (b) simultaneously  
   (c) Two bit at a time  
   (d) Four bit at a time

   answer: a — One bit at a time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) One bit at a time.** In serial shifting, data moves one bit per clock pulse along a single line.

   A shift register can move data in two ways:
   - **Serial shifting:** bits enter or leave one by one through a single line. An n-bit word needs n clock pulses.
   - **Parallel shifting (parallel transfer):** all bits move at the same time, through n separate lines, in one clock pulse.

   Serial shifting saves wires but is slower. Parallel shifting is fast but needs more wires.

   **Why the other options are wrong:**
   - (b) Simultaneously — this describes parallel shifting.
   - (c) Two bits at a time — not a standard shifting method.
   - (d) Four bits at a time — this would be a 4-bit parallel transfer, not serial.

   **Remember for the exam:**
   - Number of methods of shifting data: 2 (serial and parallel).
   - Time to load n bits serially = $n \times T_{clock}$. Example: 8 bits at 200 kHz → $8 \times 5\,\mu s = 40\,\mu s$.
   - Serial data = temporal code; parallel data = spatial code.
   - SIPO: serial to parallel converter; PISO: parallel to serial converter.

   </blockquote>
   </details>

17. **MOD-16 counter requires ______ no. of states.** *[nipu bhai mcq 231]*  
   (a) 8  
   (b) 4  
   (c) 16  
   (d) 32

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 16.** The MOD number of a counter is the number of different states it goes through before repeating, so a MOD-16 counter has 16 states.

   The **modulus (MOD)** of a counter tells how many unique states it passes through in one full cycle. A MOD-16 counter counts 0, 1, 2, ..., 15 (0000 to 1111) and then returns to 0. That is 16 states. To make 16 states we need 4 flip-flops, because $2^4 = 16$. A MOD-16 counter also divides the input clock frequency by 16.

   **Why the other options are wrong:**
   - (a) 8 — that is a MOD-8 counter (3 flip-flops).
   - (b) 4 — 4 is the number of flip-flops needed, not the number of states.
   - (d) 32 — that would be a MOD-32 counter (5 flip-flops).

   **Remember for the exam:**

   | Counter | States | Flip-flops needed | Max count |
   |---|---|---|---|
   | MOD-8 | 8 | 3 | 7 |
   | MOD-10 (decade) | 10 | 4 | 9 |
   | MOD-16 | 16 | 4 | 15 |
   | MOD-32 | 32 | 5 | 31 |

   - Flip-flops for MOD-N: smallest n with $2^n \ge N$.
   - Output frequency of a MOD-N counter = input frequency / N.

   </blockquote>
   </details>

18. **High speed counter is ______** *[nipu bhai mcq 231]*  
   (a) Ring counter  
   (b) Ripple counter  
   (c) Synchronous counter  
   (d) Asynchronous counter

   answer: c — Synchronous counter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Synchronous counter.** In a synchronous counter all flip-flops are clocked at the same time, so there is no ripple delay and it can run at a much higher clock speed.

   In a **ripple (asynchronous)** counter, each flip-flop waits for the one before it, so the total delay is $n \times t_{pd}$, where $t_{pd}$ is the propagation delay of one flip-flop. In a **synchronous** counter, the clock reaches every flip-flop together and the outputs settle after about one flip-flop delay (plus the gate delay). Less delay means a higher maximum clock frequency. This question appeared in the UPSC ESE 2012 paper, where the key gives synchronous counter.

   **Why the other options are wrong:**
   - (a) Ring counter — it is synchronous, but it is not the general answer; it wastes flip-flops (N states for N flip-flops) and is not the standard "high speed counter".
   - (b) Ripple counter — slowest, because delays add up stage by stage.
   - (d) Asynchronous counter — the same as a ripple counter.

   **Remember for the exam:**

   | Point | Synchronous | Asynchronous (ripple) |
   |---|---|---|
   | Clock | to all flip-flops | to first flip-flop only |
   | Total delay | $\approx t_{pd}$ | $n \times t_{pd}$ |
   | Speed | high | low |
   | Hardware | more gates | simple |

   - $f_{max}$ of a ripple counter = $1 / (n \times t_{pd})$.

   </blockquote>
   </details>

19. **How many flip-flops are needed to build a mod-16 counter?** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 3  
   (c) 16  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4.** A MOD-16 counter needs 16 states, and 4 flip-flops give exactly $2^4 = 16$ states.

   Each flip-flop stores one bit. With n flip-flops the counter can have at most $2^n$ different states. We need the smallest n with $2^n \ge 16$:

   - $2^3 = 8$ — not enough.
   - $2^4 = 16$ — exactly enough.

   So 4 flip-flops are required, and the counter counts 0000 to 1111.

   **Why the other options are wrong:**
   - (a) 5 — gives 32 states; one flip-flop is wasted.
   - (b) 3 — gives only 8 states.
   - (c) 16 — confuses the number of states with the number of flip-flops (16 flip-flops would be needed only for a 16-state ring counter).

   **Remember for the exam:**
   - Binary counter: flip-flops = $\lceil \log_2 N \rceil$. MOD-10 → 4, MOD-6 → 3, MOD-32 → 5, MOD-100 → 7.
   - Ring counter for N states: N flip-flops. Johnson counter for N states: N/2 flip-flops (so MOD-16 Johnson needs 8).
   - A MOD-16 counter divides the clock frequency by 16.

   </blockquote>
   </details>

## Logic Families & Digital ICs (16)

1. **The time required for a pulse to change from 10% to 99% percent of its maximum value is defined as** *[nipu bhai mcq 221], [nipu bhai mcq 748]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Operating speed

   answer: a — Rise time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Rise time.** The time a pulse takes to climb from a low percentage to a high percentage of its maximum value is called the rise time.

   A real pulse cannot jump from 0 to its full value instantly; its edge has a slope. The **rise time** ($t_r$) measures how fast the leading edge goes up. The standard definition uses the **10% to 90%** points of the maximum amplitude. (The question prints "99%", which is a misprint, but the idea is still rise time.) The opposite measurement, from 90% down to 10% on the trailing edge, is the **fall time** (also called decay time).

   **Why the other options are wrong:**
   - (b) Decay time — this is fall time, measured on the falling edge (90% to 10%).
   - (c) Propagation time — the delay between an input change of a gate and the resulting output change, measured at the 50% points.
   - (d) Operating speed — a general measure of how fast a logic family works, not a pulse-edge time.

   **Remember for the exam:**

   | Term | Definition |
   |---|---|
   | Rise time $t_r$ | 10% → 90% on the rising edge |
   | Fall time $t_f$ | 90% → 10% on the falling edge |
   | Pulse width | time between the 50% points |
   | Propagation delay | input 50% point → output 50% point |
   | Duty cycle | (pulse width / period) × 100% |

   </blockquote>
   </details>

2. **The time required for a gate or inverter to change its state is defined as** *[nipu bhai mcq 224]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

   answer: c — Propagation time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Propagation time.** The time a gate takes to change its output after its input changes is called the propagation time, or propagation delay.

   No gate reacts instantly. Transistors inside it need a small time to switch. The **propagation delay** ($t_{pd}$) is measured from the 50% point of the input change to the 50% point of the output change. There are two values:
   - $t_{PLH}$ — output going from LOW to HIGH.
   - $t_{PHL}$ — output going from HIGH to LOW.

   The average is $t_{pd} = (t_{PLH} + t_{PHL}) / 2$. A smaller propagation delay means a faster logic family.

   **Why the other options are wrong:**
   - (a) Rise time — how long one edge of a signal takes to go from 10% to 90%; it describes the signal's slope, not the gate's reaction delay.
   - (b) Decay time — the fall time of the signal (90% to 10%).
   - (d) Charging time — a term for capacitors in RC circuits, not a gate parameter.

   **Remember for the exam:**
   - **Speed-power product** = propagation delay × power dissipation; a lower value means a better logic family.
   - Fastest logic family: ECL (Emitter Coupled Logic), because its transistors never saturate.
   - Lowest power: CMOS.
   - Propagation delays add up in a ripple counter: total = $n \times t_{pd}$.

   </blockquote>
   </details>

3. **Which of the following is the first integrated logic family?** *[nipu bhai mcq 224]*  
   (a) RTL  
   (b) DTL  
   (c) TTL  
   (d) MOS

   answer: a — RTL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) RTL.** Resistor-Transistor Logic (RTL) was the first logic family to be made as an integrated circuit (early 1960s).

   A **logic family** is a group of digital ICs built with the same circuit technology, so they share voltage levels, speed and power. **RTL** uses resistors at the inputs and a transistor at the output. It was first built from separate parts, and then, around 1961–62 (Fairchild, used in the Apollo Guidance Computer), it became the first family made as a monolithic IC. Later families improved on it step by step.

   **Why the other options are wrong:**
   - (b) DTL (Diode-Transistor Logic) — came after RTL; the first DTL IC family was introduced in 1962 by Signetics.
   - (c) TTL (Transistor-Transistor Logic) — introduced around 1963–64 (Texas Instruments 7400 series in 1964).
   - (d) MOS / CMOS — CMOS logic ICs came later (RCA CD4000 series, 1968).

   **Remember for the exam:**

   | Family | Order | Key feature |
   |---|---|---|
   | RTL | 1st | resistor inputs, simple, poor fan-out |
   | DTL | 2nd | diode inputs |
   | TTL | 3rd | multi-emitter input transistor, totem-pole output |
   | ECL | — | fastest (non-saturated) |
   | CMOS | — | lowest power, highest packing density |

   - Basic gate of TTL is NAND; basic gate of ECL is OR/NOR.

   </blockquote>
   </details>

4. **The main advantages of CMOS as compared to TTL are** *[nipu bhai mcq 224]*  
   (a) Lower power consumption and better noise margins.  
   (b) Lower power consumption with low fan-out.  
   (c) Higher speed operation with low power consumption.  
   (d) Higher power consumption with high fan-out.

   answer: a — Lower power consumption and better noise margins.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Lower power consumption and better noise margins.** CMOS draws almost no current when it is not switching, and its output levels sit close to the supply rails, which gives it larger noise margins than TTL.

   **CMOS** (Complementary MOS) uses a pair of transistors, one PMOS and one NMOS, in each stage. In a steady state one of them is always OFF, so almost no current flows from supply to ground — the static power is very low. Its output swings almost fully from 0 V to $V_{DD}$, so a noise spike must be large to change a logic level. This safety gap is the **noise margin**. **TTL** (Transistor-Transistor Logic) uses bipolar transistors that draw current all the time, and its output HIGH level is only about 3.4 V on a 5 V supply.

   **Why the other options are wrong:**
   - (b) Low fan-out — CMOS has a **high** fan-out (often 50 or more), because CMOS inputs draw almost no current.
   - (c) Higher speed — classic CMOS is slower than TTL; speed is not its main advantage.
   - (d) Higher power consumption — CMOS uses less power, not more.

   **Remember for the exam:**

   | Feature | TTL | CMOS |
   |---|---|---|
   | Power | higher | very low |
   | Noise margin | ~0.4 V | larger (~30–45% of $V_{DD}$) |
   | Fan-out | 10 | 50+ |
   | Supply | 5 V only | 3–15 V |
   | Static damage risk | low | high |

   </blockquote>
   </details>

5. **Standard TTL has a multiple emitter input transistor and a...output** *[nipu bhai mcq 224]*  
   (a) Totem-pole  
   (b) Chip  
   (c) Bipolar  
   (d) Loading-point

   answer: a — Totem-pole  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Totem-pole.** A standard TTL gate has a multiple-emitter transistor at the input and a totem-pole output stage.

   **TTL** (Transistor-Transistor Logic) uses bipolar transistors for both the logic and the amplifying parts. Its basic gate is the NAND gate. It has three stages:
   - **Input stage:** one transistor with several emitters, one emitter per input. This does the AND function.
   - **Phase splitter:** a transistor that drives the two output transistors in opposite directions.
   - **Output stage:** two transistors stacked one above the other, like figures on a totem pole. One pulls the output HIGH and the other pulls it LOW. This is the **totem-pole output**.

   The totem-pole gives low output resistance in both states, so the gate can switch a load quickly and can both source and sink current.

   **Why the other options are wrong:**
   - (b) Chip — the physical IC package, not an output stage.
   - (c) Bipolar — the type of transistor used in TTL, not the name of its output stage.
   - (d) Loading-point — not a TTL term.

   **Remember for the exam:**
   - Totem-pole outputs must **not** be wired together (wired-AND); a short between a HIGH and a LOW output can damage the transistors.
   - **Open-collector** TTL outputs need an external pull-up resistor and **can** be wired together.
   - **Tri-state** outputs have a third, high-impedance (Hi-Z) state, used for buses.
   - Standard TTL fan-out = 10; supply = 5 V.

   </blockquote>
   </details>

6. **In standard TTL, the 'totem pole' stage refers to** *[nipu bhai mcq 225]*  
   (a) The multi-emitter input stage  
   (b) The phase splitter  
   (c) The output buffer  
   (d) Open collector output stage

   answer: c — The output buffer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The output buffer.** In standard TTL, the totem-pole is the output stage: two transistors stacked one above the other that drive the output HIGH or LOW.

   The output stage of a TTL gate has an upper transistor that **sources** current (pulls the output HIGH) and a lower transistor that **sinks** current (pulls the output LOW). Only one of them is ON at a time. Because they are stacked like a totem pole, this stage is called the **totem-pole output**. It works as an output buffer: it gives low output resistance and strong drive in both logic states.

   ![TTL NAND gate circuit: multi-emitter input transistor V1, phase splitter V2, and the totem-pole output made of V3, diode V5 and V4 stacked between +5 V and ground](images/dld-ttl-nand-totem-pole-output.png)
   *Figure: Standard TTL NAND gate; V1 is the multi-emitter input, V2 the phase splitter, and V3–V5–V4 the totem-pole output stage. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) The multi-emitter input stage — this is the input transistor (V1 in the figure), which performs the AND function.
   - (b) The phase splitter — this is the middle transistor (V2) that drives the two output transistors in opposite directions.
   - (d) Open collector output stage — a different output type that has only the lower transistor and needs an external pull-up resistor.

   **Remember for the exam:**

   | TTL output type | Can outputs be tied together? | Needs pull-up? |
   |---|---|---|
   | Totem-pole | No | No |
   | Open-collector | Yes (wired-AND) | Yes |
   | Tri-state | Yes, if only one is enabled | No |

   - The diode in the totem-pole stops both output transistors from turning ON together.

   </blockquote>
   </details>

7. **What is a transceiver circuit?** *[nipu bhai mcq 230]*  
   (a) A buffer that transfers data from input to output  
   (b) A buffer that transfers data from output to input  
   (c) A buffer that can operate in both directions  
   (d) A buffer that can operate in one direction

   answer: c — A buffer that can operate in both directions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A buffer that can operate in both directions.** A transceiver is a bidirectional buffer: it can pass data from side A to side B or from side B to side A.

   The word comes from **trans**mitter + re**ceiver**. A digital transceiver chip (for example the 74245 octal bus transceiver) sits between two buses. A **direction (DIR)** control input chooses which way data flows, and an **enable** input can switch the outputs to a high-impedance (Hi-Z) state so the chip disconnects from the bus. This lets one data bus both send and receive, which is how a CPU data bus works.

   **Why the other options are wrong:**
   - (a) A buffer that transfers data from input to output — this is an ordinary one-way buffer.
   - (b) A buffer that transfers data from output to input — still one direction only, just reversed.
   - (d) A buffer that can operate in one direction — this is a unidirectional buffer, not a transceiver.

   **Remember for the exam:**

   | Device | Direction | Example IC |
   |---|---|---|
   | Buffer | one way | 7407 |
   | Tri-state buffer | one way, with Hi-Z state | 74125, 74244 |
   | Transceiver | both ways (DIR pin) | 74245 |

   - Address bus is unidirectional (CPU → memory); data bus is bidirectional, so it uses transceivers.

   </blockquote>
   </details>

8. **What is the function of a buffer circuit?** *[nipu bhai mcq 230]*  
   (a) To provide an output that is inverted from that on the input  
   (b) To provide an output that is equal to its input  
   (c) To clean up the input  
   (d) To clean up the output

   answer: b — To provide an output that is equal to its input  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To provide an output that is equal to its input.** A buffer is a non-inverting gate: if the input is 1 the output is 1, and if the input is 0 the output is 0.

   A **buffer** does not change the logic value; its Boolean expression is simply $Y = A$. So why use it? It provides **extra current** to drive many loads (higher fan-out), **isolates** one part of a circuit from another, and can add a small **delay**. A **tri-state buffer** also has an enable input; when disabled, its output goes to a high-impedance (Hi-Z) state, as if it were disconnected.

   ![Table of the basic logic gates showing the graphic symbol, Boolean function and truth table of AND, OR, NOT, Buffer, NAND, NOR, XOR and XNOR](images/dld-logic-gates-symbols-truth-tables.webp)
   *Figure: The buffer is a triangle without a bubble, F = x; the inverter (NOT) has a bubble, F = x'. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Inverted output — this is a NOT gate (inverter), not a buffer.
   - (c) To clean up the input — this is the job of a Schmitt trigger, which removes noise from slow or noisy signals.
   - (d) To clean up the output — not the function of a buffer.

   **Remember for the exam:**
   - Buffer symbol: triangle; inverter symbol: triangle with a small bubble at the output.
   - Two NOT gates in series act as a buffer.
   - Tri-state buffer outputs: 0, 1 and Hi-Z.
   - A bidirectional buffer is called a transceiver.

   </blockquote>
   </details>

9. **A multivibrator is an electronic circuit used to implement ______** *[nipu bhai mcq 230]*  
   (a) Oscillator  
   (b) Timer  
   (c) Flip-flop  
   (d) All of the Mentioned

   answer: d — All of the Mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the Mentioned.** A multivibrator is a two-stage switching circuit, and its three types are used to build oscillators, timers and flip-flops.

   A **multivibrator** uses two amplifying stages (transistors or gates) with feedback, so its output switches between two levels, HIGH and LOW. How many of these levels are **stable** decides the type:
   - **Astable** — no stable state. It keeps switching by itself and produces a square wave, so it is used as an **oscillator** or clock generator.
   - **Monostable** — one stable state. A trigger pulse flips it to the other state for a fixed time, then it returns. It is used as a **timer** or pulse stretcher (one-shot).
   - **Bistable** — two stable states. It stays in either state until a trigger changes it. This is a **flip-flop**, used as a 1-bit memory.

   **Why the other options alone are incomplete:**
   - (a) Oscillator — only the astable type.
   - (b) Timer — only the monostable type.
   - (c) Flip-flop — only the bistable type.

   **Remember for the exam:**

   | Type | Stable states | Use |
   |---|---|---|
   | Astable (free-running) | 0 | square wave generator, clock |
   | Monostable (one-shot) | 1 | timer, delay, pulse generator |
   | Bistable | 2 | flip-flop, memory, frequency divider |

   - The 555 timer IC can work as astable or monostable.
   - Schmitt trigger is a related circuit that converts a slow or noisy signal into a clean square wave.

   </blockquote>
   </details>

10. **In an astable multivibrator, the amplifying elements are ______** *[nipu bhai mcq 230]*  
   (a) FET  
   (b) JFET  
   (c) OP-AMP  
   (d) All of the Mentioned

   answer: d — All of the Mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the Mentioned.** An astable multivibrator needs two amplifying stages in a positive-feedback loop, and any active device that can amplify and switch — a BJT, FET, JFET or op-amp — can do that job.

   An *astable multivibrator* is a free-running oscillator. "Astable" means it has **no stable state**: its output keeps flipping between HIGH and LOW on its own, so it produces a square wave without any trigger. Inside, two amplifying stages are cross-coupled through resistor–capacitor (RC) networks. While one stage is ON, the other is OFF; when a capacitor charges, the stages swap. The RC values set the frequency.

   The circuit only needs an element that can amplify and act as a switch. So the classic two-transistor version uses BJTs, but the same idea works with FETs, JFETs, op-amps (as a comparator with RC feedback), or even the 555 timer IC.

   - (a) FET, (b) JFET, (c) OP-AMP — each one alone is correct, but none is the complete answer; all of them can be used, so (d) is the best choice.

   **Remember for the exam**

   | Multivibrator | Stable states | Trigger needed? | Typical use |
   |---|---|---|---|
   | Astable | 0 (free-running) | No | Clock / square-wave generator, LED flasher |
   | Monostable | 1 | Yes, one trigger gives one pulse | Timer, pulse stretcher ("one-shot") |
   | Bistable | 2 | Yes, to change state | Flip-flop, memory cell |

   - The 555 timer IC can work as both an astable and a monostable multivibrator.
   - A Schmitt trigger is a bistable circuit with two threshold voltages (hysteresis).

   </blockquote>
   </details>

11. **Which of the following logic families has the highest maximum clock frequency?** *[nipu bhai mcq 230]*  
   (a) S-TTL  
   (b) AS-TTL  
   (c) HS-TTL  
   (d) HCMOS

   answer: b — AS-TTL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) AS-TTL.** Advanced Schottky TTL (74AS) is the fastest family in this list, with a maximum clock frequency of about 200 MHz in standard textbook tables.

   A *logic family* is a group of ICs built with the same circuit technology. The *maximum clock frequency* ($f_{max}$) is the highest clock rate a flip-flop of that family can follow without errors. It depends mainly on the *propagation delay* — the time a gate takes to respond to an input change. Smaller delay means higher $f_{max}$.

   Schottky TTL adds a Schottky diode across each transistor so it never goes into deep saturation; this removes the slow "storage time" and makes it fast. *Advanced* Schottky (AS) improves the process further and cuts the delay to about 1.5–1.7 ns per gate.

   - (a) S-TTL (74S) — fast, but slower than AS; about 125 MHz.
   - (c) HS-TTL (74H, high-speed TTL) — an older family, roughly 50 MHz.
   - (d) HCMOS (74HC) — very low power but slower, roughly 40–50 MHz.

   **Remember for the exam**

   | Family | Speed (approx.) | Power | Note |
   |---|---|---|---|
   | Standard TTL (74) | ~35 MHz | ~10 mW/gate | the reference family |
   | LS-TTL (74LS) | ~45 MHz | ~2 mW/gate | most popular TTL |
   | S-TTL (74S) | ~125 MHz | ~20 mW/gate | Schottky diodes |
   | AS-TTL (74AS) | ~200 MHz | ~8 mW/gate | fastest TTL |
   | HCMOS (74HC) | ~40–50 MHz | very low | CMOS, TTL-like pinout |
   | ECL | fastest of all families | highest | non-saturating logic |

   - Overall fastest logic family: **ECL**. Lowest power: **CMOS**.

   </blockquote>
   </details>

12. **The time required for a gate or inverter to change its state is called ______** *[nipu bhai mcq 231], [nipu bhai mcq 748]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Charging time

   answer: c — Propagation time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Propagation time.** The time a gate or inverter takes to change its output after its input changes is called the propagation time (propagation delay, $t_{pd}$).

   When the input of a gate changes, the output does not change at the same instant. The internal transistors need a little time to switch. This delay is the *propagation delay*. It is measured from the 50% point of the input edge to the 50% point of the output edge. There are two values: $t_{PLH}$ (output going LOW to HIGH) and $t_{PHL}$ (output going HIGH to LOW). The average is $t_{pd} = (t_{PLH} + t_{PHL})/2$. A smaller delay means a faster gate.

   - (a) Rise time — the time the signal takes to go from 10% to 90% of its final value. It describes the edge shape, not the gate's response delay.
   - (b) Decay (fall) time — the time to go from 90% down to 10%. Again an edge property.
   - (d) Charging time — a capacitor/RC term, not a standard gate parameter.

   **Remember for the exam**

   - **Propagation delay** — speed of a gate (lower is faster).
   - **Fan-out** — how many gate inputs one output can drive.
   - **Fan-in** — how many inputs a gate has.
   - **Noise margin** — how much noise an input can tolerate without a wrong output.
   - **Power dissipation** — power a gate consumes.
   - **Speed–power product** = delay × power (in picojoules); a lower value means a better family.

   </blockquote>
   </details>

13. **MSI stands for** *[nipu bhai mcq 716]*  
   (a) Medium Scale Integrated Circuits  
   (b) Medium System Integrated Circuits  
   (c) Medium Scale Intelligent Circuit  
   (d) Medium System Intelligent Circuit

   answer: a — Medium Scale Integrated Circuits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Medium Scale Integrated Circuits.** MSI stands for *Medium Scale Integration* — an IC that holds roughly 10 to 100 logic gates on one chip.

   An *integrated circuit* (IC) puts many transistors, resistors and their connections on a single small silicon chip. ICs are grouped by how many gates (or transistors) fit on the chip. This is called the *scale of integration*. The word in the middle is always **"Scale"** — Small Scale, Medium Scale, Large Scale, Very Large Scale. MSI chips are the size of a counter, a decoder, a multiplexer or a 4-bit adder.

   - (b) Medium System Integrated Circuits — wrong; there is no "System" in the name. (This was the old key's answer, which is incorrect.)
   - (c) Medium Scale Intelligent Circuit — wrong; "Intelligent" is not part of the term.
   - (d) Medium System Intelligent Circuit — wrong on both words.

   **Remember for the exam** (gate counts are approximate and vary slightly between books)

   | Scale | Full form | Approx. gates per chip | Example |
   |---|---|---|---|
   | SSI | Small Scale Integration | fewer than 10 | basic gates (7400 NAND) |
   | MSI | Medium Scale Integration | 10 – 100 | MUX, decoder, counter, adder |
   | LSI | Large Scale Integration | 100 – 10,000 | small memories, early microprocessors |
   | VLSI | Very Large Scale Integration | more than 10,000 | modern microprocessors, RAM |
   | ULSI | Ultra Large Scale Integration | over a million transistors | today's CPUs |

   </blockquote>
   </details>

14. **Which of the following statements is wrong ?** *[nipu bhai mcq 748]*  
   (a) Propagation delay is the time required for a gate to change its state  
   (b) Noise immunity is the amount of noise which can be applied to the input of a gate without causing the gate to change state  
   (c) Fan-in of a gate is always equal to fan-out of the same gate  
   (d) Operating speed is the maximum frequency at which digital data can be applied to a gate

   answer: c — Fan-in of a gate is always equal to fan-out of the same gate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Fan-in of a gate is always equal to fan-out of the same gate.** This statement is wrong because fan-in and fan-out measure two different things, and they are usually not equal.

   - *Fan-in* is the number of inputs a gate has. A 3-input NAND gate has a fan-in of 3.
   - *Fan-out* is the number of gate inputs (of the same family) that one gate output can drive without the output voltage going out of its valid range. A standard TTL gate has a fan-out of 10.

   So a 2-input TTL NAND gate has fan-in 2 but fan-out 10. Nothing forces the two numbers to match.

   Why the other statements are correct (so they are not the answer):

   - (a) Propagation delay is indeed the time a gate needs to change its output state after the input changes.
   - (b) Noise immunity is indeed the amount of unwanted noise voltage that can appear at an input without making the gate change state wrongly.
   - (d) Operating speed is indeed the highest frequency at which data can be applied and still be processed correctly.

   **Remember for the exam**

   | Parameter | Meaning | Typical value |
   |---|---|---|
   | Fan-in | number of inputs of a gate | 2, 3, 4, 8 … |
   | Fan-out | loads one output can drive | TTL ≈ 10, CMOS ≈ 50 (very high) |
   | Propagation delay | input-to-output time | TTL ≈ 10 ns |
   | Noise margin | noise tolerated at input | CMOS better than TTL |
   | Power dissipation | power used per gate | CMOS lowest, ECL highest |

   </blockquote>
   </details>

15. **Extremely low power dissipation and low cost per gate can be achieved in:** *[nipu bhai mcq 750]*  
   (a) MOS ICs  
   (b) C MOS ICs  
   (c) TTL ICs  
   (d) ECL ICs

   answer: b — C MOS ICs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) C MOS ICs.** CMOS gates draw almost no current when they are not switching, so their power dissipation is extremely low, and they can be packed very densely, which keeps the cost per gate low.

   *CMOS* means Complementary Metal-Oxide-Semiconductor. Each CMOS gate uses a pair of transistors — one p-channel MOSFET and one n-channel MOSFET — connected so that in any steady state one of them is OFF. Because one transistor is always OFF, there is no direct path from the supply to ground, and the static (idle) current is almost zero. Power is used mainly when the output switches, to charge and discharge small capacitances. MOS transistors are also very small and simple to make, so millions fit on one chip, which lowers the cost per gate.

   - (a) MOS ICs (single-type NMOS or PMOS) — also cheap and dense, but a resistor-like load keeps current flowing in one state, so power is higher than CMOS.
   - (c) TTL ICs — bipolar transistors draw steady current; about 10 mW per gate.
   - (d) ECL ICs — the fastest family but has the highest power dissipation of all.

   **Remember for the exam**

   - Lowest power dissipation: **CMOS**.
   - Highest speed (lowest delay): **ECL**; ECL also has the highest power.
   - Highest fan-out: **CMOS** (its input draws almost no current).
   - Most widely used family today: **CMOS** (all microprocessors and memories).
   - CMOS weakness: sensitive to static electricity; power rises with switching frequency.
   - Best noise immunity: **CMOS** (and HTL in older lists).

   </blockquote>
   </details>

16. **As integrated circuit is** *[nipu bhai mcq 713], [nipu bhai mcq 718]*  
   (a) a complicated circuit  
   (b) an integrating device  
   (c) much costlier than a single transistor  
   (d) fabricated on a tiny silicon chip

   answer: d — fabricated on a tiny silicon chip  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) fabricated on a tiny silicon chip.** An integrated circuit (IC) is a complete electronic circuit — transistors, resistors, small capacitors and their connections — built together on one small piece of semiconductor, usually silicon.

   Before ICs, circuits were made from separate (*discrete*) parts soldered on a board. An IC builds all those parts at the same time on one *chip* (also called a *die*) using photolithography. This is why it is also called a *monolithic* IC — "mono" means one, "lithic" means stone, i.e. one piece of silicon. The result is a circuit that is tiny, cheap in large numbers, fast (short wires) and reliable (fewer solder joints).

   - (a) a complicated circuit — an IC may hold a very simple circuit (one gate) or a very complex one, so complexity is not its defining feature.
   - (b) an integrating device — "integrated" means parts are combined on one chip; it does not mean the circuit performs mathematical integration.
   - (c) much costlier than a single transistor — wrong; mass production makes an IC cheap, and per function it is far cheaper than discrete transistors.

   **Remember for the exam**

   - Inventors: **Jack Kilby** (Texas Instruments, 1958) and **Robert Noyce** (Fairchild, 1959).
   - ICs mark the **third generation** of computers.
   - Most common IC material: **silicon**.
   - Advantages: small size, low cost, low power, high speed, high reliability.
   - Limitations: large inductors and large capacitors cannot be built on a chip, and power handling is limited.
   - Scale of integration: SSI → MSI → LSI → VLSI → ULSI.

   </blockquote>
   </details>

## Binary Codes (BCD, Gray, Excess-3) (14)

1. **Which of the following code is a weighted code?** *[nipu bhai mcq 195]*  
   (a) Gray  
   (b) Excess-3  
   (c) Shift counter  
   (d) 5211

   answer: d — 5211  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 5211.** In the 5211 code every bit position has a fixed weight (5, 2, 1, 1), so the decimal value equals the sum of the weights of the 1-bits. That is the definition of a *weighted code*.

   A *weighted code* gives each bit position a fixed value (weight). To decode, you add the weights where the bit is 1. For example, in 5211 the pattern 1001 = 5 + 1 = 6. Common weighted BCD codes are 8421 (normal BCD), 2421 (Aiken), 5211 and 84-2-1 (with negative weights).

   - (a) Gray code — not weighted; its bit positions do not carry fixed values. Successive numbers differ in only one bit.
   - (b) Excess-3 — not weighted; it is made by adding 3 (0011) to the 8421 code, so the weights do not add up to the digit.
   - (c) Shift counter (Johnson / ring counter code) — a non-weighted code produced by a shift-register counter.

   **Remember for the exam**

   | Code | Weighted? | Self-complementing? | Note |
   |---|---|---|---|
   | 8421 (BCD) | Yes | No | natural BCD |
   | 2421 (Aiken) | Yes | Yes | 9's complement by inverting bits |
   | 5211 | Yes | Yes | |
   | 84-2-1 | Yes (negative weights) | Yes | |
   | Excess-3 | No | Yes | BCD + 0011 |
   | Gray | No | No | one-bit change, "unit distance" code |

   - *Self-complementing* means: inverting all bits of a digit gives the code of its 9's complement.

   </blockquote>
   </details>

2. **Which of the following 4 bit combination are invalid in the BCD code?** *[nipu bhai mcq 195]*  
   (a) 0010  
   (b) 0101  
   (c) 110  
   (d) 1100

   answer: d — 1100  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1100.** BCD uses only the ten 4-bit patterns 0000 to 1001 (decimal 0 to 9). The six patterns 1010 to 1111 (decimal 10 to 15) are invalid, and 1100 = 12 is one of them.

   *BCD* (Binary Coded Decimal) writes each decimal digit separately as a 4-bit binary number. Four bits can make 16 patterns, but a decimal digit only goes up to 9, so only 10 patterns are used. The other six — 1010, 1011, 1100, 1101, 1110, 1111 — never appear in a valid BCD number. These are called *invalid* or *forbidden* BCD codes.

   - (a) 0010 = 2 — valid.
   - (b) 0101 = 5 — valid.
   - (c) 110 — printed with only three bits; as a 4-bit group it is 0110 = 6, which is valid.

   **Remember for the exam**

   - Valid BCD: 0000 – 1001. Invalid: 1010 – 1111 (6 codes).
   - 4 bits per decimal digit; BCD wastes 6 of 16 combinations.
   - In BCD addition, if a 4-bit sum is greater than 1001 or produces a carry, add **0110 (6)** to correct it.
   - BCD is also called the **8421 code**.
   - Example: 47 in BCD = 0100 0111, but 47 in pure binary = 101111.

   </blockquote>
   </details>

3. **In BCD code, each decimal digit is represented by** *[nipu bhai mcq 195]*  
   (a) 3 bits  
   (b) 4 bits  
   (c) 5 bits  
   (d) 8 bits

   answer: b — 4 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4 bits.** In BCD each decimal digit (0 to 9) is written as its own 4-bit binary group.

   Three bits can show only 8 values (0–7), which is not enough for the ten digits 0–9. Four bits give 16 values, which is enough, so BCD uses 4 bits per digit and leaves 6 patterns unused. A multi-digit number is written digit by digit: 593 = 0101 1001 0011.

   - (a) 3 bits — can only count to 7, so digits 8 and 9 could not be shown.
   - (c) 5 bits — more than needed; some 5-bit codes exist (like 2-out-of-5), but standard BCD uses 4.
   - (d) 8 bits — that is one byte, used for a character (EBCDIC) or for *packed BCD*, which stores **two** decimal digits in one byte.

   **Remember for the exam**

   - BCD = 8421 code, 4 bits per digit.
   - Packed BCD: 2 digits per byte. Unpacked BCD: 1 digit per byte.
   - BCD of a number needs more bits than pure binary (e.g. 99 needs 8 bits in BCD but 7 in binary).
   - ASCII = 7 bits, EBCDIC = 8 bits, Unicode (UTF-16) = 16 bits.

   </blockquote>
   </details>

4. **The BCD equivalent of decimal number 29 is** *[nipu bhai mcq 196]*  
   (a) 0010 1001  
   (b) 0011 1001  
   (c) 1010 1001  
   (d) 1110 1001

   answer: a — 0010 1001  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0010 1001.** Convert each decimal digit to 4 bits separately: 2 = 0010 and 9 = 1001, so 29 in BCD is 0010 1001.

   In BCD you never convert the whole number at once. You take each decimal digit on its own and write its 4-bit binary value.

   Step 1: 2 → 0010
   Step 2: 9 → 1001
   Step 3: join them → 0010 1001

   Note that 29 in **pure binary** is 11101, which is different. That is the main trap in such questions.

   - (b) 0011 1001 = 3 and 9 → 39, not 29.
   - (c) 1010 1001 — 1010 is an invalid BCD group (decimal 10).
   - (d) 1110 1001 — 1110 is also invalid (decimal 14).

   **Remember for the exam**

   | Decimal | BCD | Pure binary |
   |---|---|---|
   | 29 | 0010 1001 | 11101 |
   | 45 | 0100 0101 | 101101 |
   | 98 | 1001 1000 | 1100010 |
   | 127 | 0001 0010 0111 | 1111111 |

   - BCD to decimal: split into 4-bit groups from the right and read each group as one digit.
   - Excess-3 of 29: add 3 to each digit → 0101 1100.

   </blockquote>
   </details>

5. **BCD is mainly used in** *[nipu bhai mcq 196]*  
   (a) Microprocessors  
   (b) Floating-point operations  
   (c) Digital displays  
   (d) Memory addressing

   answer: c — Digital displays  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Digital displays.** BCD is mainly used where decimal digits must be shown to people, such as seven-segment displays in calculators, digital clocks, meters and counters.

   Humans read decimal numbers. If a device stores numbers in BCD, each 4-bit group already stands for one decimal digit, so it can be sent straight to a *BCD-to-seven-segment decoder* (like the 7447 or 4511 IC) that lights the right segments. No complex binary-to-decimal conversion is needed. That is why BCD is the natural choice for digital displays.

   - (a) Microprocessors — they work mainly in pure binary because it is faster and uses fewer bits (some have a few BCD instructions, but that is not the main use).
   - (b) Floating-point operations — these use binary formats such as IEEE 754.
   - (d) Memory addressing — addresses are pure binary numbers.

   **Remember for the exam**

   - BCD-to-seven-segment decoder ICs: **7447 / 7448** (TTL), **4511** (CMOS).
   - A seven-segment display has segments a–g; showing digit 8 lights all seven.
   - BCD is also used in calculators, digital clocks, electronic meters and financial (decimal) arithmetic.
   - Disadvantage of BCD: wastes 6 of 16 combinations and needs correction (+6) in addition.

   </blockquote>
   </details>

6. **The code which uses 7 bits to represent characters** *[nipu bhai mcq 196]*  
   (a) ASCII  
   (b) BCD  
   (c) EBCDIC  
   (d) GRAY

   answer: a — ASCII  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ASCII.** Standard ASCII is a 7-bit code, so it can represent $2^7 = 128$ characters (codes 0 to 127).

   *ASCII* (American Standard Code for Information Interchange) gives a number to each letter, digit, punctuation mark and control character. With 7 bits it covers 128 characters: 33 control characters (like line feed and carriage return) and 95 printable ones. When stored in an 8-bit byte, the extra bit is often 0 or used as a parity bit; "extended ASCII" uses all 8 bits for 256 characters.

   - (b) BCD — 4 bits per decimal digit; it codes only digits 0–9, not characters.
   - (c) EBCDIC — IBM's character code, uses 8 bits (256 codes).
   - (d) Gray — a binary number code where successive values differ by one bit; not a character code.

   **Remember for the exam**

   | Code | Bits | Characters |
   |---|---|---|
   | BCD | 4 per digit | digits only |
   | ASCII | 7 | 128 |
   | Extended ASCII | 8 | 256 |
   | EBCDIC | 8 | 256 (IBM) |
   | Unicode (UTF-16) | 16 | 65,536 per plane |

   - ASCII of 'A' = 65, 'a' = 97, '0' = 48, space = 32.
   - Difference between upper- and lower-case letter codes = 32.

   </blockquote>
   </details>

7. **The equivalent binary code of BCD number10011000 is** *[nipu bhai mcq 197]*  
   (a) 01001100  
   (b) 10001001  
   (c) 0011101  
   (d) 1100010

   answer: d — 1100010  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1100010.** BCD 1001 1000 means the decimal number 98, and 98 in pure binary is 1100010.

   To change BCD to binary, first read the BCD as decimal, then convert that decimal number to binary.

   Step 1: Split into 4-bit groups: 1001 | 1000.
   Step 2: 1001 = 9 and 1000 = 8, so the number is 98.
   Step 3: Convert 98 to binary by repeated division by 2:

   | Division | Quotient | Remainder |
   |---|---|---|
   | 98 ÷ 2 | 49 | 0 |
   | 49 ÷ 2 | 24 | 1 |
   | 24 ÷ 2 | 12 | 0 |
   | 12 ÷ 2 | 6 | 0 |
   | 6 ÷ 2 | 3 | 0 |
   | 3 ÷ 2 | 1 | 1 |
   | 1 ÷ 2 | 0 | 1 |

   Step 4: Read remainders bottom to top → 1100010. Check: 64 + 32 + 2 = 98.

   - (a) 01001100 = 76 in binary.
   - (b) 10001001 = 137 (it just reverses the two BCD groups' meaning).
   - (c) 0011101 = 29.

   **Remember for the exam**

   - BCD → binary: BCD → decimal → binary.
   - Binary → BCD: binary → decimal → write each digit in 4 bits.
   - The BCD form is usually longer than the pure binary form (98: 8 bits in BCD, 7 bits in binary).

   </blockquote>
   </details>

8. **The Gray code of binary 10110 is equivalent to** *[nipu bhai mcq 198]*  
   (a) 01001  
   (b) 10111  
   (c) 11101  
   (d) 11011

   answer: c — 11101  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 11101.** To convert binary to Gray code, copy the most significant bit (MSB), then XOR each pair of neighbouring binary bits from left to right.

   *Gray code* is a code in which two successive values differ in only one bit. The conversion rule is simple:

   - The first (leftmost) Gray bit = the first binary bit.
   - Every next Gray bit = (previous binary bit) XOR (current binary bit). XOR gives 1 when the two bits differ and 0 when they are the same.

   Working for binary 1 0 1 1 0:

   | Step | Operation | Gray bit |
   |---|---|---|
   | Step 1 | copy MSB = 1 | 1 |
   | Step 2 | 1 ⊕ 0 | 1 |
   | Step 3 | 0 ⊕ 1 | 1 |
   | Step 4 | 1 ⊕ 1 | 0 |
   | Step 5 | 1 ⊕ 0 | 1 |

   Gray code = **11101**.

   ![Binary to Gray code converter built with three XOR gates: g3 = b3, g2 = b3 XOR b2, g1 = b2 XOR b1, g0 = b1 XOR b0](images/dld-binary-to-gray-xor-circuit.jpg)
   *Figure: 4-bit binary-to-Gray converter using XOR gates. Source: GeeksforGeeks.*

   - (a) 01001 — this is just the bit-wise inverse (1's complement) of 10110, not Gray code.
   - (b) 10111 — wrong result of the XOR steps.
   - (d) 11011 — this is what you get if you wrongly apply the Gray-to-binary rule to 10110.

   **Remember for the exam**

   - Binary → Gray: $g_{MSB} = b_{MSB}$, $g_i = b_{i+1} \oplus b_i$.
   - Gray → Binary: $b_{MSB} = g_{MSB}$, $b_i = b_{i+1} \oplus g_i$ (XOR with the binary bit just found).
   - An n-bit binary-to-Gray converter needs **n − 1 XOR gates**.
   - Gray code is non-weighted, also called *reflected binary* or *unit-distance* code; used in shaft encoders and K-map labelling.

   </blockquote>
   </details>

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

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options.** The true matching is A → 2 (2421 is reflective), B → 3 (8421 is non-reflecting) and C → 1 (Excess-3 is sequential), i.e. **2 3 1**, which is not among (a)–(d).

   Two code properties are being tested here:

   - A *reflective* (self-complementing) code is one where the code for 9 is the complement of the code for 0, the code for 8 is the complement of the code for 1, and so on. So you get the 9's complement of a digit just by inverting its bits. 2421, 5211 and Excess-3 are reflective; 8421 is **not** (0 = 0000 but 9 = 1001, not 1111).
   - A *sequential* code is one where each next code, read as a binary number, is exactly one more than the previous one. 8421 and Excess-3 are sequential; 2421 is **not** (4 = 0100 but 5 = 1011).

   Now match one-to-one:

   | Code | Reflective? | Sequential? | Only label that fits |
   |---|---|---|---|
   | A. 2421 | Yes | No | 2. Reflective code |
   | B. 8421 | No | Yes | 3. Non-reflecting code |
   | C. XS3 | Yes | Yes | 1. Sequential code (label 2 is already used) |

   So the answer is 2 3 1.

   - (a) 3 1 2 — calls 2421 non-reflecting; wrong.
   - (b) 1 3 2 — calls 2421 sequential; wrong.
   - (c) 1 2 3 — calls 8421 reflective and XS3 non-reflecting; wrong.
   - (d) 3 2 1 — calls 2421 non-reflecting and 8421 reflective; wrong. (It would be right only if A and B were swapped, which is probably a printing error in the source.)

   **Remember for the exam**

   | Code | Weighted | Reflective (self-complementing) | Sequential |
   |---|---|---|---|
   | 8421 | Yes | No | Yes |
   | 2421 | Yes | Yes | No |
   | 5211 | Yes | Yes | No |
   | Excess-3 | No | Yes | Yes |
   | Gray | No | No (it is "reflected", one-bit change) | No |

   </blockquote>
   </details>

10. **The quantity 837 in excess-3 BCD code would be represented as** *[nipu bhai mcq 216]*  
   (a) 10010011 0111  
   (b) 1000 0001 1001  
   (c) 1011 0110 1010  
   (d) 1000 0011 0111

   answer: c — 1011 0110 1010  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1011 0110 1010.** In Excess-3 code you add 3 to each decimal digit and then write the result in 4 bits: 8 → 11 = 1011, 3 → 6 = 0110, 7 → 10 = 1010.

   *Excess-3* (XS-3) is a non-weighted BCD code. Each decimal digit is coded as the 4-bit binary value of (digit + 3). It is useful because it is *self-complementing* — inverting all bits gives the 9's complement — which makes decimal subtraction easier.

   | Digit | Digit + 3 | XS-3 |
   |---|---|---|
   | 8 | 11 | 1011 |
   | 3 | 6 | 0110 |
   | 7 | 10 | 1010 |

   So 837 in Excess-3 = **1011 0110 1010**.

   - (a) 10010011 0111 — not grouped by digit and not digit + 3.
   - (b) 1000 0001 1001 — this is plain BCD of 819.
   - (d) 1000 0011 0111 — this is plain 8421 BCD of 837 (no 3 added).

   **Remember for the exam**

   - XS-3 = BCD + 0011 for each digit.
   - Valid XS-3 codes: 0011 (for 0) to 1100 (for 9); 0000, 0001, 0010, 1101, 1110, 1111 are unused.
   - XS-3 is non-weighted, self-complementing and sequential.
   - XS-3 addition: add the codes; if no carry, subtract 0011; if carry, add 0011.

   </blockquote>
   </details>

11. **Which of the following is termed as minimum error code?** *[nipu bhai mcq 217]*  
   (a) Binary code  
   (b) Gray code  
   (c) Excess 3 code  
   (d) Octal code

   answer: b — Gray code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Gray code.** In Gray code only one bit changes between any two successive values, so a reading taken during a change can be wrong by at most one step. That is why it is called a *minimum-error* (or unit-distance) code.

   In ordinary binary, several bits may change at once. Going from 0111 (7) to 1000 (8) changes all four bits. In a real sensor such as a rotary shaft encoder, the bits never flip at exactly the same instant, so a reading in the middle could give a totally wrong value like 1111 (15). In Gray code, 7 = 0100 and 8 = 1100 — only one bit changes, so the reading is either the old value or the new value, never a big error.

   - (a) Binary code — many bits can change at once, so transition errors can be large.
   - (c) Excess-3 code — a BCD variant; it is self-complementing, not single-bit-change.
   - (d) Octal code — a number system (base 8), not an error-minimizing code.

   **Remember for the exam**

   - Gray code is also called **reflected binary code** and **unit-distance code**.
   - It is **non-weighted**, so it is not used for arithmetic.
   - Uses: shaft/rotary encoders, K-map row and column labels, analog-to-digital converters, error reduction in communication.
   - Binary → Gray: keep MSB, then XOR adjacent bits.
   - Gray of 0–7: 000, 001, 011, 010, 110, 111, 101, 100.

   </blockquote>
   </details>

12. **The addition of two decimal digits in BCD can be done through ______** *[nipu bhai mcq 230]*  
   (a) BCD adder  
   (b) Full adder  
   (c) Ripple carry adder  
   (d) Carry look ahead

   answer: a — BCD adder  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) BCD adder.** A BCD adder adds two BCD digits and then corrects the result by adding 6 (0110) whenever the binary sum is greater than 9 or produces a carry, so the output is again a valid BCD digit.

   A normal 4-bit binary adder gives a binary sum from 0 to 19 (9 + 9 + carry 1). But BCD allows only 0000 to 1001 in each digit. So a BCD adder has two stages:

   - First 4-bit adder: adds the two BCD digits in plain binary.
   - Correction logic: if the sum is above 1001 or a carry comes out, the output carry $C = K + Z_8Z_4 + Z_8Z_2$ becomes 1.
   - Second 4-bit adder: adds 0110 when $C = 1$, otherwise adds 0000.

   Example: 0111 (7) + 1000 (8) = 1111 (15). Since 15 > 9, add 0110 → 1 0101, which is BCD for 15.

   ![BCD adder: a first 4-bit adder makes the binary sum, AND/OR correction logic detects a sum above 9, and a second 4-bit adder adds 0110 to give the BCD sum](images/dld-bcd-adder-correction-circuit.png)
   *Figure: BCD adder with correction logic. Source: GeeksforGeeks.*

   - (b) Full adder — adds only three single bits; it has no decimal correction.
   - (c) Ripple carry adder — adds multi-bit binary numbers, but gives a binary (not BCD) result.
   - (d) Carry look-ahead adder — a faster binary adder, still with no +6 correction.

   **Remember for the exam**

   - A single-digit BCD adder uses **two 4-bit binary adders** plus correction logic.
   - Correction value: **+6 (0110)**, needed when sum > 9 or carry = 1.
   - Excess-3 addition instead corrects by ±3 (0011).
   - IC 7483 is a 4-bit binary adder often used to build a BCD adder.

   </blockquote>
   </details>

13. **Which of the following code used in present day computing was developed by IBM Corporation?** *[nipu bhai mcq 714]*  
   (a) ASCII  
   (b) Hollerith Code  
   (c) Baudot Code  
   (d) EBCDIC Code

   answer: d — EBCDIC Code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) EBCDIC Code.** EBCDIC (Extended Binary Coded Decimal Interchange Code) was developed by IBM and is still used today on IBM mainframe and midrange systems.

   EBCDIC is an 8-bit character code, so it can represent 256 characters. IBM created it in the early 1960s for its System/360 computers, extending its older 6-bit BCD character code. Its letter codes are not in one continuous block (there are gaps between i and j, and r and s), which is a legacy of punched cards. IBM mainframes (z/OS) still use it.

   - (a) ASCII — developed by the American Standards Association (ANSI) committee in 1963, not by IBM.
   - (b) Hollerith code — a punched-card code from Herman Hollerith (1890 US census); his company later became part of IBM, but this code is not used in present-day computing.
   - (c) Baudot code — a 5-bit telegraph code invented by Émile Baudot (1870s).

   **Remember for the exam**

   | Code | Bits | Made by / for |
   |---|---|---|
   | Baudot | 5 | Émile Baudot, telegraph/teleprinter |
   | Hollerith | punched card | Herman Hollerith, 1890 census |
   | ASCII | 7 | ANSI (American standard), 1963 |
   | EBCDIC | 8 | IBM, mainframes |
   | Unicode | 8/16/32 (UTF-8/16/32) | Unicode Consortium, all world scripts |

   </blockquote>
   </details>

14. **EBCDIC stands for** *[nipu bhai mcq 717]*  
   (a) Extended Binary Coded Decimal Interchange Code  
   (b) Extended Bit Code Decimal Interchange Code  
   (c) Extended Bit Case Decimal Interchange Code  
   (d) Extended Binary Case Decimal Interchange Code

   answer: a — Extended Binary Coded Decimal Interchange Code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Extended Binary Coded Decimal Interchange Code.** EBCDIC is IBM's 8-bit character code, an extended form of the older 6-bit "Binary Coded Decimal" (BCD) character code.

   The name explains itself word by word:

   - **Extended** — it extends the earlier 6-bit BCD interchange code to 8 bits.
   - **Binary Coded Decimal** — it grew out of BCD, where decimal digits are stored in binary.
   - **Interchange Code** — it is used to exchange text between devices.

   With 8 bits, EBCDIC can represent 256 characters. It is mainly used on IBM mainframes, while almost all other systems use ASCII or Unicode.

   - (b) Extended **Bit** Code Decimal … — wrong; the word is "Binary", and "Coded", not "Code".
   - (c) Extended **Bit Case** Decimal … — wrong on two words.
   - (d) Extended Binary **Case** Decimal … — wrong; it is "Coded", not "Case".

   **Remember for the exam**

   - ASCII = American Standard Code for Information Interchange (7-bit).
   - EBCDIC = Extended Binary Coded Decimal Interchange Code (8-bit, IBM).
   - BCD = Binary Coded Decimal (4 bits per digit).
   - Unicode = universal code for all languages; UTF-8 is backward compatible with ASCII.

   </blockquote>
   </details>

## Combinational Circuits (MUX, Decoder) (14)

1. **A multiplexer is also known as** *[nipu bhai mcq 216]*  
   (a) Coder  
   (b) Decoder  
   (c) Data selector  
   (d) Multivibrator

   answer: c — Data selector  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Data selector.** A multiplexer (MUX) picks one of many input lines and passes it to a single output, so it is also called a *data selector*.

   A *multiplexer* is a combinational circuit with $2^n$ data inputs, $n$ select lines and one output. The binary value on the select lines decides which input reaches the output. For a 4:1 MUX, select = 00 passes I0, 01 passes I1, 10 passes I2 and 11 passes I3. Because it "selects" data, the name data selector fits. It also lets many signals share one wire, which is why it is called *many-to-one*.

   - (a) Coder (encoder) — turns one active input out of $2^n$ into an n-bit code; it does not route data.
   - (b) Decoder — turns an n-bit code into one active output out of $2^n$.
   - (d) Multivibrator — a pulse/oscillator circuit (astable, monostable, bistable), not a selector.

   **Remember for the exam**

   | Circuit | Inputs → Outputs | Other name |
   |---|---|---|
   | Multiplexer (MUX) | $2^n$ → 1 (with n select lines) | Data selector, many-to-one |
   | Demultiplexer (DEMUX) | 1 → $2^n$ | Data distributor, one-to-many |
   | Encoder | $2^n$ → n | |
   | Decoder | n → $2^n$ | Minterm generator |

   - A $2^n$:1 MUX can realize any Boolean function of n variables (and of n+1 variables with an inverter).

   </blockquote>
   </details>

2. **For a n -to -m line decoder which is true?** *[nipu bhai mcq 217]*  
   (a) m < 2$^n$  
   (b) m > 2$^n$  
   (c) m ≤ 2$^n$  
   (d) m ≥ 2$^n$

   answer: c — m ≤ 2$^n$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) m ≤ 2ⁿ.** With n input lines there are only $2^n$ different input combinations, and a decoder gives one output for each, so the number of outputs m can be at most $2^n$.

   A *decoder* is a combinational circuit that changes an n-bit binary code into one active output line. For every input combination, exactly one output becomes active. Since n bits make $2^n$ combinations, a *full* decoder has exactly $2^n$ outputs (2-to-4, 3-to-8, 4-to-16). Some decoders do not use every combination — for example, a BCD-to-decimal decoder has 4 inputs but only 10 outputs (10 ≤ 16). So in general $m \le 2^n$.

   ![Block diagram of an N-to-2^N decoder: N input lines enter the decoder and 2^N output lines leave it](images/dld-n-to-2n-decoder-block-diagram.jpg)
   *Figure: n-to-2ⁿ line decoder. Source: GeeksforGeeks.*

   - (a) m < 2ⁿ — excludes the most common case, the full decoder where m equals $2^n$.
   - (b) m > 2ⁿ — impossible; there are not enough input combinations.
   - (d) m ≥ 2ⁿ — would allow more outputs than combinations; wrong.

   **Remember for the exam**

   - 2-to-4 decoder: 4 AND gates; 3-to-8 decoder: 8 AND gates.
   - BCD-to-decimal decoder: 4 inputs, 10 outputs (IC 7442).
   - A decoder with an enable input works as a demultiplexer.
   - A 3-to-8 decoder plus OR gates can build any 3-variable function (e.g., a full adder).
   - Encoder is the reverse: $2^n$ inputs → n outputs.

   </blockquote>
   </details>

3. **In a n-to-m line decoder, the m and n represent the number of** *[nipu bhai mcq 217]*  
   (a) Input lines and output lines respectively  
   (b) Output lines and input lines respectively  
   (c) Number of gates and output lines respectively  
   (d) None of these

   answer: b — Output lines and input lines respectively  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Output lines and input lines respectively.** In the name "n-to-m line decoder", n is the number of input lines and m is the number of output lines — so m stands for outputs and n for inputs, which is what option (b) says.

   Note the order in the question: it asks what **m and n** represent, in that order. The name of a decoder is always written as "inputs-to-outputs". A 3-to-8 decoder has n = 3 inputs and m = 8 outputs. So:

   - m → number of **output** lines
   - n → number of **input** lines

   Hence "output lines and input lines respectively".

   - (a) Input lines and output lines respectively — reverses the order asked (that would describe n and m, not m and n).
   - (c) Number of gates and output lines — the name says nothing directly about gates.
   - (d) None of these — wrong, since (b) is correct.

   **Remember for the exam**

   - n-to-m decoder: n inputs, m outputs, $m \le 2^n$.
   - Common sizes: 2-to-4 (74139), 3-to-8 (74138), 4-to-16 (74154), BCD-to-decimal 4-to-10 (7442).
   - Only one output is active at a time (active-HIGH or active-LOW).
   - Encoder naming is the same style: an 8-to-3 encoder has 8 inputs and 3 outputs.

   </blockquote>
   </details>

4. **The reverse operation of decoder is** *[nipu bhai mcq 217]*  
   (a) Demultiplexer  
   (b) Encoder  
   (c) Converter  
   (d) None of these

   answer: b — Encoder  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Encoder.** An encoder does the reverse of a decoder: it takes one active line out of $2^n$ inputs and gives the matching n-bit binary code.

   - A *decoder* converts an n-bit code into one active output out of $2^n$ (code → line).
   - An *encoder* converts one active input out of $2^n$ into an n-bit code (line → code).

   Example: in an 8-to-3 encoder, if input line 5 is active, the output is 101. A 3-to-8 decoder fed with 101 activates line 5 again — the exact opposite operation. A *priority encoder* is a special encoder that gives the code of the highest-priority input when several inputs are active together.

   - (a) Demultiplexer — the reverse of a **multiplexer**, not of a decoder (a demux is close to a decoder with an enable input).
   - (c) Converter — a general word (code converter), not the specific reverse of a decoder.
   - (d) None of these — wrong, since encoder is correct.

   **Remember for the exam**

   | Pair | Reverse of each other |
   |---|---|
   | Decoder ↔ Encoder | n → $2^n$ vs $2^n$ → n |
   | Multiplexer ↔ Demultiplexer | many → 1 vs 1 → many |

   - Priority encoder IC: 74148 (8-to-3); decimal-to-BCD priority encoder: 74147.
   - Decoder with enable = demultiplexer.

   </blockquote>
   </details>

5. **Which statement is true for multiplexer?** *[nipu bhai mcq 217]*  
   (a) Number of input lines equals to number of outputs lines.  
   (b) Number of input lines less than number of output lines.  
   (c) Number of input lines greater than the number of output lines.  
   (d) Any number of input and output lines.

   answer: c — Number of input lines greater than the number of output lines.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Number of input lines greater than the number of output lines.** A multiplexer has $2^n$ data inputs but only one output, so it always has more inputs than outputs.

   A *multiplexer* (MUX) is a "many-to-one" circuit. It has many data inputs, a few select lines and a single output. The select lines choose which one input is connected to the output at any moment. For example, an 8:1 MUX has 8 inputs, 3 select lines and 1 output. Since $2^n \ge 2$ for any $n \ge 1$, inputs are always more than the single output.

   - (a) Inputs equal to outputs — that describes a buffer, not a MUX.
   - (b) Inputs fewer than outputs — that describes a demultiplexer or a decoder (one-to-many).
   - (d) Any number of inputs and outputs — wrong; a MUX has a fixed structure: $2^n$ inputs, n select lines, 1 output.

   **Remember for the exam**

   | Circuit | Data inputs | Select lines | Outputs |
   |---|---|---|---|
   | 2:1 MUX | 2 | 1 | 1 |
   | 4:1 MUX | 4 | 2 | 1 |
   | 8:1 MUX | 8 | 3 | 1 |
   | 16:1 MUX | 16 | 4 | 1 |
   | 1:4 DEMUX | 1 | 2 | 4 |

   - MUX = data selector (many-to-one); DEMUX = data distributor (one-to-many).
   - MUX is used for parallel-to-serial conversion; DEMUX for serial-to-parallel.

   </blockquote>
   </details>

6. **In multiplexer, the number of input lines depends on** *[nipu bhai mcq 217]*  
   (a) The number of output lines  
   (b) The number of selector lines  
   (c) The number of gates  
   (d) None of these

   answer: b — The number of selector lines  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The number of selector lines.** With n select lines a multiplexer can choose among $2^n$ inputs, so the number of input lines is fixed by the number of select lines.

   The select lines carry a binary number. Each different binary value picks a different input. Two select lines can form 4 values (00, 01, 10, 11), so they can choose among 4 inputs; three select lines form 8 values, so 8 inputs; and so on. That is why the relationship is

   $$\text{number of inputs} = 2^{\text{number of select lines}}$$

   ![Block diagram of a 4x1 multiplexer with four inputs I0 to I3, two select lines S0 and S1, and one output Y](images/dld-4x1-multiplexer-block-diagram.png)
   *Figure: 4:1 multiplexer — 2 select lines choose 1 of 4 inputs. Source: GeeksforGeeks.*

   - (a) The number of output lines — a MUX always has just one output, so this cannot decide the number of inputs.
   - (c) The number of gates — the gates are a result of the design, not what fixes the input count.
   - (d) None of these — wrong, since (b) is correct.

   **Remember for the exam**

   - Select lines needed for N inputs = $\log_2 N$ (e.g., 16:1 MUX needs 4, 32:1 needs 5).
   - 4:1 MUX output: $Y = \bar S_1 \bar S_0 I_0 + \bar S_1 S_0 I_1 + S_1 \bar S_0 I_2 + S_1 S_0 I_3$.
   - Number of 4:1 MUXes to build a 16:1 MUX = 5 (4 + 1).
   - Common ICs: 74151 (8:1), 74153 (dual 4:1), 74150 (16:1).

   </blockquote>
   </details>

7. **The dynamic hazard problem occurs in** *[nipu bhai mcq 222]*  
   (a) Combinational circuit alone  
   (b) Sequential circuit only  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** A dynamic hazard comes from unequal delays along different paths of logic gates, and both combinational circuits and sequential circuits (which contain combinational logic plus flip-flops) can have it.

   A *hazard* is an unwanted short glitch at a circuit's output caused by unequal propagation delays. There are two main kinds:

   - *Static hazard* — the output should stay constant (stay 1 or stay 0) but briefly flips once (1→0→1 or 0→1→0).
   - *Dynamic hazard* — the output should change once (0→1 or 1→0) but instead changes several times (for example 0→1→0→1) before settling. It happens when an input change travels to the output over three or more paths with different delays.

   Hazards are first studied in combinational logic. But every sequential circuit also uses combinational logic to make its next-state and output signals, and its flip-flops add their own delays, so the same glitches can appear there. In asynchronous sequential circuits a glitch can even push the circuit into a wrong state. This is why the official answer (ISRO CS 2016) is "both".

   - (a) Combinational circuit alone — too narrow; sequential circuits can also show it.
   - (b) Sequential circuit only — wrong; combinational circuits are the classic place hazards occur.
   - (d) None of these — wrong, since dynamic hazards do occur.

   **Remember for the exam**

   | Hazard | What happens | Where |
   |---|---|---|
   | Static-1 | output should stay 1, briefly goes 0 | SOP (AND-OR) circuits |
   | Static-0 | output should stay 0, briefly goes 1 | POS (OR-AND) circuits |
   | Dynamic | output changes 3+ times instead of once | multi-level circuits, many paths |
   | Essential | wrong state due to feedback delay | asynchronous sequential circuits only |

   - Static hazards are removed by adding **redundant (consensus) terms** that cover adjacent K-map groups.
   - A circuit free of static hazards in two-level form is also free of dynamic hazards.

   </blockquote>
   </details>

8. **A PLA can be used** *[nipu bhai mcq 225]*  
   (a) As a microprocessor  
   (b) As a dynamic memory  
   (c) To realise a sequential logic  
   (d) To realise a combinational logic

   answer: d — To realise a combinational logic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) To realise a combinational logic.** A PLA (Programmable Logic Array) has a programmable AND array followed by a programmable OR array, so it directly produces Boolean functions in sum-of-products (SOP) form — that is combinational logic.

   A *PLA* is a programmable logic device. The inputs (and their complements) feed an AND array that forms the needed product terms. These product terms go to an OR array, which adds them to make each output. Because **both** arrays are programmable, product terms can be shared among several outputs, which saves space. The outputs depend only on the present inputs, so a plain PLA is a combinational circuit. (A sequential circuit needs memory elements such as flip-flops added outside the PLA.)

   - (a) As a microprocessor — a microprocessor needs registers, an ALU and control logic; a PLA is only a block of logic.
   - (b) As a dynamic memory — DRAM stores bits in capacitors and needs refresh; a PLA stores no data.
   - (c) To realise a sequential logic — a PLA by itself has no flip-flops, so it cannot hold state.

   **Remember for the exam**

   | Device | AND array | OR array |
   |---|---|---|
   | PROM | Fixed (full decoder) | Programmable |
   | PLA | Programmable | Programmable |
   | PAL | Programmable | Fixed |

   - PLA is the most flexible but slower and costlier; PAL is faster and cheaper.
   - PLA size is written as inputs × product terms × outputs (e.g., 16 × 48 × 8).
   - CPLD and FPGA are larger programmable devices; FPGAs contain flip-flops and can build sequential logic.

   </blockquote>
   </details>

9. **A demultiplexer is used to** *[nipu bhai mcq 749]*  
   (a) Route the data from single input to one of many outputs  
   (b) Perform serial to parallel conversion  
   (c) Both (a) & (b)  
   (d) Select data from several inputs and route it to single output

   answer: c — Both (a) & (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) & (b).** A demultiplexer sends a single input to one of many outputs, and by stepping the select lines it can spread a serial stream of bits onto parallel output lines — so it does both jobs.

   A *demultiplexer* (DEMUX) is a "one-to-many" circuit. It has one data input, n select lines and $2^n$ outputs. The select lines decide which output receives the input; all other outputs stay at 0. This is called *data distribution*, so a DEMUX is also called a *data distributor*.

   For serial-to-parallel conversion, the bits of a serial stream arrive one after another on the single input. A counter changes the select lines in step with the bits, so the first bit goes to output 0, the next to output 1, and so on. The bits then sit on separate lines together — parallel form. (In practice, latches or a shift register hold the bits.)

   - (a) Route data from a single input to one of many outputs — true, but only part of the answer.
   - (b) Perform serial-to-parallel conversion — true, but only part of the answer.
   - (d) Select data from several inputs and route it to a single output — this is a **multiplexer**, the opposite device.

   **Remember for the exam**

   - DEMUX: 1 input, n select lines, $2^n$ outputs — data distributor.
   - MUX: $2^n$ inputs, n select lines, 1 output — data selector; used for parallel-to-serial conversion.
   - A decoder with an enable input works as a DEMUX (enable = data input).
   - 1:4 DEMUX outputs: $Y_0 = \bar S_1 \bar S_0 D$, $Y_1 = \bar S_1 S_0 D$, $Y_2 = S_1 \bar S_0 D$, $Y_3 = S_1 S_0 D$.
   - Common ICs: 74138 (3-to-8 decoder/DEMUX), 74155 (dual 2-to-4).

   </blockquote>
   </details>

10. **The digital multiplexer is basically a combination logic circuit to perform the operation** *[nipu bhai mcq 749]*  
   (a) AND-AND  
   (b) OR-OR  
   (c) AND-OR  
   (d) OR-AND

   answer: c — AND-OR  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) AND-OR.** A multiplexer is built as a sum of products: AND gates pick the selected input, and one OR gate joins their outputs.

   A **multiplexer (MUX)** is a combinational circuit that has many data inputs, a few *select lines* and one output. The select lines decide which input reaches the output. For a 4:1 MUX with select lines S1 and S0, the output is:

   $Y = \overline{S_1}\,\overline{S_0}I_0 + \overline{S_1}S_0I_1 + S_1\overline{S_0}I_2 + S_1S_0I_3$

   Each product term (for example $\overline{S_1}\,\overline{S_0}I_0$) is made by one **AND gate**. Only the AND gate whose select pattern matches lets its input through. Then one **OR gate** adds all the product terms. So the first level is AND and the second level is OR — an **AND-OR** circuit (also called a two-level sum-of-products, SOP, circuit). NOT gates only make the complemented select signals.

   ![Circuit diagram of a 4-to-1 multiplexer: two NOT gates on S0 and S1, four 3-input AND gates for inputs I0 to I3, and one OR gate giving the output](images/dld-4x1-mux-and-or-circuit.png)
   *Figure: 4:1 multiplexer built from AND gates feeding one OR gate. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) AND-AND: a second AND level would force the output to 0 whenever any unselected input is 0.
   - (b) OR-OR: OR gates alone cannot use the select lines to block the unselected inputs.
   - (d) OR-AND: this is the product-of-sums form; it is not how a MUX is normally drawn.

   **Remember for the exam:**
   - 4:1 MUX gates: 4 AND gates, 2 NOT gates, 1 OR gate.
   - n select lines control $2^n$ inputs (8:1 MUX needs 3 select lines).
   - A MUX is also called a *data selector*, a *many-to-one* circuit and a *parallel-to-serial converter*.
   - A $2^n$:1 MUX can implement any Boolean function of n variables.

   </blockquote>
   </details>

11. **The function of a multiplexer is** *[nipu bhai mcq 749]*  
   (a) to decode information  
   (b) to select 1 out of N input data sources and to transmit it to single channel  
   (c) to transit data on N lines  
   (d) to perform serial to parallel conversion

   answer: b — to select 1 out of N input data sources and to transmit it to single channel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) to select 1 out of N input data sources and to transmit it to single channel.** A multiplexer is a *data selector*: its select lines choose one input and send it to the single output line.

   A **multiplexer (MUX)** has N data inputs, $\log_2 N$ select lines and one output. The binary number on the select lines is the "address" of the input that is connected to the output. For example, in a 4:1 MUX, select lines S1 S0 = 10 connect input I2 to the output. This lets many signals share one wire or one communication channel, one at a time. That is why a MUX is called a **many-to-one** circuit.

   **Why the other options are wrong:**
   - (a) Decoding information is the job of a **decoder** (n inputs to $2^n$ output lines).
   - (c) Sending data out on N lines is what a **demultiplexer** does (one input to many outputs).
   - (d) Serial-to-parallel conversion is done by a DEMUX or a shift register. A MUX does the opposite: parallel-to-serial.

   **Remember for the exam:**

   | Circuit | Inputs → Outputs | Other name |
   |---|---|---|
   | Multiplexer | $2^n$ data → 1 (n select lines) | Data selector, parallel-to-serial |
   | Demultiplexer | 1 data → $2^n$ (n select lines) | Data distributor, serial-to-parallel |
   | Encoder | $2^n$ lines → n-bit code | — |
   | Decoder | n-bit code → $2^n$ lines | Minterm generator |

   </blockquote>
   </details>

12. **A combinational logic circuit which generates a particular binary word or number is** *[nipu bhai mcq 750]*  
   (a) Decoder  
   (b) Multiplexer  
   (c) Encoder  
   (d) Demultiplexer

   answer: a — Decoder  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Decoder.** A decoder reads an n-bit binary code and makes one particular output line (one particular output word) active for that code, which is the standard key for this book question.

   A **decoder** is a combinational circuit with n inputs and up to $2^n$ outputs. For every input code, exactly one output goes HIGH (or LOW, for active-low decoders). For example, in a 3-to-8 decoder, the input 110 (six) makes only output line 6 active. Because each output equals one *minterm* of the inputs, a decoder is also called a **minterm generator**. A BCD-to-7-segment decoder is a common example: for each digit it produces a fixed 7-bit output word that lights the right segments. Most MCQ banks (and the source book) give "decoder" for this wording; a few sites wrongly mark multiplexer.

   **Why the other options are wrong:**
   - (b) Multiplexer: selects one of many inputs; it does not generate a word from a code.
   - (c) Encoder: does the reverse of a decoder — it turns one active input line into a binary code.
   - (d) Demultiplexer: routes one data input to one of many outputs.

   **Remember for the exam:**
   - n-to-$2^n$ decoder: 2-to-4, 3-to-8, 4-to-16.
   - A decoder with an *enable* input can work as a demultiplexer.
   - Decoder + OR gates can build any combinational function (sum of minterms).
   - A 4-to-16 decoder can be made from two 3-to-8 decoders.
   - Common ICs: 74138 (3-to-8 decoder), 7447 (BCD-to-7-segment decoder).

   </blockquote>
   </details>

13. **If four 4 input multiplexers drive a 4 input multiplexer, we get a:** *[nipu bhai mcq 750]*  
   (a) 16 input MUX  
   (b) 8 input MUX  
   (c) 4 input MUX  
   (d) 2 input MUX

   answer: a — 16 input MUX  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 16 input MUX.** Four 4:1 MUXes give 4 × 4 = 16 data inputs, and the last 4:1 MUX picks one of their four outputs, so the whole tree works as one 16:1 multiplexer.

   This is called a **MUX tree** (building a big MUX from small ones). A 16:1 MUX needs 4 select lines (S3 S2 S1 S0), because $2^4 = 16$.

   - **First stage:** four 4:1 MUXes. All four share the lower select lines S1 S0. Each one picks one input from its own group of 4, so 16 inputs in total.
   - **Second stage:** one 4:1 MUX. Its select lines are S3 S2. It picks which of the four first-stage outputs reaches the final output.

   Total MUXes used = 4 + 1 = 5.

   **Why the other options are wrong:**
   - (b) 8 input MUX would need only two 4:1 MUXes and one 2:1 MUX.
   - (c) 4 input MUX is just one 4:1 MUX; no tree is needed.
   - (d) 2 input MUX is smaller than even one of the parts used.

   **Remember for the exam:**
   - Inputs of the tree = (inputs per first-stage MUX) × (number of first-stage MUXes).
   - Counting rule: to build B:1 from A:1, divide B by A again and again and add the quotients. 16:1 from 4:1 → 4 + 1 = 5 MUXes.
   - 64:1 from 4:1 → 16 + 4 + 1 = 21 MUXes.
   - A $2^n$:1 MUX needs $(2^n - 1)$ 2:1 MUXes, e.g. 16:1 needs 15 2:1 MUXes, 8:1 needs 7.

   </blockquote>
   </details>

14. **A combinational circuit is one in which the output depends on the** *[nipu bhai mcq 749]*  
   (a) input combination at the time  
   (b) input combination and the previous output  
   (c) input combination at that time and the previous input combination  
   (d) present output and the previous output

   answer: a — input combination at the time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) input combination at the time.** In a combinational circuit the output depends only on the inputs present right now, because the circuit has no memory.

   A **combinational circuit** is built only from logic gates (AND, OR, NOT, XOR ...). It has no flip-flops and no feedback path, so it cannot store anything. If you know the present inputs, you know the output exactly. Examples are adders, subtractors, multiplexers, decoders, encoders and comparators.

   A **sequential circuit** is different. It has memory elements (latches or flip-flops), so its output depends on the present inputs **and** on the past — the stored *state*. Counters and registers are sequential.

   **Why the other options are wrong:**
   - (b) Depending on the previous output means feedback and memory — that describes a sequential circuit.
   - (c) Remembering the previous input combination also needs memory, so it is sequential too.
   - (d) Output depending on outputs alone ignores the inputs; this is not how a combinational circuit works.

   **Remember for the exam:**

   | Point | Combinational | Sequential |
   |---|---|---|
   | Output depends on | Present inputs only | Present inputs + past state |
   | Memory | No | Yes (flip-flops/latches) |
   | Feedback | No | Yes |
   | Clock | Not needed | Usually needed |
   | Examples | Adder, MUX, decoder, encoder, comparator | Flip-flop, counter, register |

   </blockquote>
   </details>

## Adders & Arithmetic Circuits (12)

1. **Half-adder is also known as** *[nipu bhai mcq 216]*  
   (a) AND gate  
   (b) NAND gate  
   (c) NOR gate  
   (d) EX-OR gate

   answer: d — EX-OR gate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) EX-OR gate.** A half adder's main output, the SUM, is exactly the EX-OR of its two inputs, so among these options the EX-OR gate is the one that matches a half adder.

   A **half adder** is a combinational circuit that adds two single bits, A and B. It gives two outputs:

   - **Sum** = $A \oplus B$ (EX-OR gate)
   - **Carry** = $A \cdot B$ (AND gate)

   Strictly speaking, a half adder is an EX-OR gate *plus* an AND gate, not one single gate. But the EX-OR gate alone already behaves like a "sum without carry" (modulo-2 adder): 0+0 = 0, 0+1 = 1, 1+0 = 1, 1+1 = 0. That is why some books call the EX-OR gate a half adder. The question is loosely worded; the book's key is EX-OR.

   ![Half adder circuit: inputs A and B feed an XOR gate giving SUM and an AND gate giving Carry](images/dld-half-adder-xor-and-circuit.jpg)
   *Figure: Half adder made of one XOR gate (Sum) and one AND gate (Carry). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) AND gate gives only the **carry** output, not the sum.
   - (b) NAND gate is a universal gate; five NAND gates are needed to build a half adder.
   - (c) NOR gate is also universal; five NOR gates are needed for a half adder.

   **Remember for the exam:**
   - Half adder: 2 inputs, 2 outputs, no carry-in.
   - Full adder: 3 inputs (A, B, $C_{in}$), Sum = $A \oplus B \oplus C_{in}$.
   - Full adder = 2 half adders + 1 OR gate.
   - Half subtractor: Difference = $A \oplus B$, Borrow = $\overline{A}B$.

   </blockquote>
   </details>

2. **A comparison between serial and parallel adder reveals that serial adder** *[nipu bhai mcq 216]*  
   (a) Is slower  
   (b) Is faster  
   (c) Operates at the same speed as parallel adder  
   (d) Is more complicate

   answer: a — Is slower  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Is slower.** A serial adder adds only one pair of bits per clock pulse, so an n-bit addition takes n clock pulses, while a parallel adder adds all bits at once.

   A **serial adder** uses just **one full adder**, two shift registers for the numbers, and one D flip-flop to remember the carry. On each clock pulse, the lowest bits are shifted into the full adder, the sum bit is shifted out, and the carry is stored in the flip-flop for the next pulse. So it needs very little hardware but takes many clock pulses.

   A **parallel adder** uses **n full adders**, one for each bit. All bits are applied together, so the result is ready after the carry ripples through — no extra clock pulses are needed. It is faster, but uses more hardware.

   **Why the other options are wrong:**
   - (b) Is faster: wrong, the serial adder needs n clock cycles for n bits.
   - (c) Same speed: wrong, the parallel adder works on all bits at the same time.
   - (d) More complicated: wrong, the serial adder is simpler and cheaper (only one full adder).

   **Remember for the exam:**

   | Point | Serial adder | Parallel adder |
   |---|---|---|
   | Full adders | 1 | n (one per bit) |
   | Speed | Slow (n clock pulses) | Fast |
   | Hardware | Less, cheaper | More, costly |
   | Circuit type | Sequential (uses flip-flop, shift registers) | Combinational |
   | Carry stored in | D flip-flop | Passed to next full adder |

   </blockquote>
   </details>

3. **How many full adders are needed to construct an m-bit parallel adder** *[nipu bhai mcq 216]*  
   (a) m/2  
   (b) m  
   (c) m-1  
   (d) m + 1

   answer: b — m  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) m.** An m-bit parallel adder uses one full adder for every bit position, so it needs m full adders.

   A **parallel adder** adds two m-bit binary numbers at the same time. It is made by connecting full adders in a chain: the carry-out of each full adder goes into the carry-in of the next higher full adder. A **full adder** adds three bits — $A_i$, $B_i$ and the carry coming from the lower stage — and gives a sum bit and a carry bit. Since each bit position needs its own full adder, an m-bit adder needs m of them. The carry-in of the first (lowest) stage is usually set to 0, or used as an input carry. GeeksforGeeks states this directly: an n-bit parallel adder requires n full adders.

   ![n-bit parallel adder: full adders FA1 to FAn connected in a chain, each carry output feeding the carry input of the next stage](images/dld-n-bit-parallel-adder-full-adders.png)
   *Figure: n-bit parallel adder built from n full adders. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) m/2: each full adder handles only one bit position, not two.
   - (c) m − 1: this count is only possible if the lowest stage is replaced by a half adder (then you have m − 1 full adders **plus** 1 half adder).
   - (d) m + 1: there is no extra stage; the last carry-out simply becomes the final carry.

   **Remember for the exam:**
   - 4-bit parallel adder (IC 7483 / 74283) = 4 full adders.
   - If the first carry-in is not needed: 1 half adder + (m − 1) full adders, e.g. 16 bits → 1 HA + 15 FA.
   - Because the carry ripples from stage to stage, it is also called a **ripple carry adder**; delay grows with m.
   - A **carry look-ahead adder** removes this ripple delay.

   </blockquote>
   </details>

4. **Full adder forms:** *[nipu bhai mcq 217]*  
   (a) The sum of two bits and a previous carry  
   (b) The sum of two binary values of 4-bit  
   (c) The sum of two decimal values  
   (d) The sum of two octal values with carry

   answer: a — The sum of two bits and a previous carry  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The sum of two bits and a previous carry.** A full adder has three 1-bit inputs — A, B and the carry from the previous stage — and produces a Sum and a Carry-out.

   A **full adder** is the basic block of multi-bit binary addition. When we add two binary numbers column by column, each column (except the first) has three bits to add: the two number bits and the carry from the column on its right. A full adder handles exactly this.

   - Sum = $A \oplus B \oplus C_{in}$
   - Carry-out = $AB + C_{in}(A \oplus B)$ (also written $AB + BC_{in} + AC_{in}$)

   Example: A = 1, B = 1, $C_{in}$ = 1 → 1 + 1 + 1 = 3 = binary 11, so Sum = 1 and Carry = 1.

   **Why the other options are wrong:**
   - (b) Adding two 4-bit numbers needs four full adders joined together (a 4-bit parallel adder), not one.
   - (c) A full adder works on binary bits, not decimal values (decimal needs a BCD adder).
   - (d) It does not add octal numbers; every input is a single bit.

   **Remember for the exam:**

   | Point | Half adder | Full adder |
   |---|---|---|
   | Inputs | 2 (A, B) | 3 (A, B, $C_{in}$) |
   | Outputs | Sum, Carry | Sum, Carry |
   | Sum | $A \oplus B$ | $A \oplus B \oplus C_{in}$ |
   | Carry | $AB$ | $AB + C_{in}(A \oplus B)$ |
   | Gates | 1 XOR + 1 AND | 2 XOR + 2 AND + 1 OR |
   | Built from | — | 2 half adders + 1 OR gate |

   </blockquote>
   </details>

5. **How many full adders are required to construct an m-bit parallel adder?** *[nipu bhai mcq 231]*  
   (a) m/2  
   (b) m  
   (c) m-1  
   (d) m+1

   answer: b — m  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) m.** A standard m-bit parallel adder uses one full adder per bit, so it needs m full adders. The book's key (m − 1) is not the standard answer.

   A **parallel adder** chains full adders so that the carry-out of each stage feeds the carry-in of the next stage. A **full adder** adds three bits ($A_i$, $B_i$ and the incoming carry). Every bit position needs one full adder, so an m-bit adder needs m full adders. The carry-in of the lowest stage is set to 0 or used as an external input carry. GeeksforGeeks (Parallel Adder and Parallel Subtractor) says: an n-bit parallel adder requires n full adders.

   Where does "m − 1" come from? If you are sure the first carry-in will always be 0, the lowest stage only adds two bits, so it can be a **half adder**. Then the design is 1 half adder + (m − 1) full adders. But the question asks how many full adders make an m-bit parallel adder, and the standard textbook answer is m.

   ![n-bit parallel adder: full adders FA1 to FAn connected in a chain, each carry output feeding the carry input of the next stage](images/dld-n-bit-parallel-adder-full-adders.png)
   *Figure: n-bit parallel adder built from n full adders. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) m/2: one full adder adds only one bit position.
   - (c) m − 1: true only when the first stage is a half adder (and a half adder would then be needed too).
   - (d) m + 1: no extra stage is needed; the last carry-out is the final carry.

   **Remember for the exam:**
   - 4-bit adder IC 7483/74283 = 4 full adders.
   - Minimum design for 16 bits: 1 half adder + 15 full adders.
   - Ripple carry delay grows with the number of bits; a carry look-ahead adder fixes it.
   - A serial adder needs only 1 full adder + 1 D flip-flop.

   </blockquote>
   </details>

6. **Which of the following will give the sum of full adders as output?** *[nipu bhai mcq 231]*  
   (a) Three point major circuit  
   (b) Three bit parity checker  
   (c) Three bit comparator  
   (d) Three bit counter

   answer: b — Three bit parity checker  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Three bit parity checker.** The Sum of a full adder is $A \oplus B \oplus C$, which is 1 when an odd number of inputs are 1 — exactly what a 3-bit (odd) parity checker outputs.

   **Parity** means whether the number of 1s in a group of bits is odd or even. A **parity checker/generator** for 3 bits is just a 3-input XOR: its output is 1 when the count of 1s is odd.

   The full adder Sum is also a 3-input XOR:

   | A | B | C | Number of 1s | Sum |
   |---|---|---|---|---|
   | 0 | 0 | 0 | 0 (even) | 0 |
   | 0 | 0 | 1 | 1 (odd) | 1 |
   | 0 | 1 | 1 | 2 (even) | 0 |
   | 1 | 1 | 1 | 3 (odd) | 1 |

   So the same truth table appears in both circuits. The Carry output is not needed for parity.

   **Why the other options are wrong:**
   - (a) "Three point major circuit" means a 3-input **majority** circuit. Its output is 1 when at least two inputs are 1 — that is the full adder's **Carry**, not its Sum.
   - (c) A 3-bit comparator compares two numbers (greater, equal, less); its outputs are unrelated to the sum.
   - (d) A 3-bit counter is a sequential circuit that counts clock pulses.

   **Remember for the exam:**
   - Full adder Sum = XOR of 3 inputs = odd-parity function.
   - Full adder Carry = $AB + BC + CA$ = majority function.
   - XOR gate = odd-1s detector; XNOR gate = even-1s (equality) detector.
   - An n-bit parity generator needs (n − 1) XOR gates.

   </blockquote>
   </details>

7. **What distinguishes the look-ahead-carry adder?** *[nipu bhai mcq 232]*  
   (a) It is slower than the ripple-carry adder  
   (b) It is easier to implement logically than a full adder  
   (c) It is faster than a ripple-carry adder  
   (d) It requires advance knowledge of the final answer

   answer: c — It is faster than a ripple-carry adder  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) It is faster than a ripple-carry adder.** A carry look-ahead adder (CLA) works out every carry directly from the input bits, so it does not wait for the carry to ripple through each stage.

   In a **ripple-carry adder (RCA)**, full adders are chained. Stage 2 cannot give a correct result until stage 1 sends its carry, stage 3 waits for stage 2, and so on. The delay grows linearly with the number of bits, O(n).

   A **carry look-ahead adder** removes this waiting. For each bit it forms two signals:

   - **Generate** $G_i = A_iB_i$ — the stage makes a carry by itself.
   - **Propagate** $P_i = A_i \oplus B_i$ — the stage passes an incoming carry on.

   Then each carry is written only in terms of G, P and the first carry, for example $C_2 = G_1 + P_1G_0 + P_1P_0C_0$. All carries are computed at the same time by two-level AND-OR logic, so addition is much faster. The price is more gates and more complex wiring.

   **Why the other options are wrong:**
   - (a) It is faster, not slower — speed is the whole purpose.
   - (b) It is harder to build, because the carry logic grows with the number of bits.
   - (d) It needs no knowledge of the final answer; it only "looks ahead" at the input bits.

   **Remember for the exam:**

   | Point | Ripple-carry adder | Carry look-ahead adder |
   |---|---|---|
   | Carry | Passes stage by stage | Computed in parallel |
   | Delay | Grows with n (slow) | Much smaller (fast) |
   | Hardware | Simple, cheap | Complex, costly |
   | IC example | 7483 | 74182 (look-ahead carry generator) |

   </blockquote>
   </details>

8. **Carry look ahead logic uses the concepts of ______** *[nipu bhai mcq 232]*  
   (a) Inverting the inputs  
   (b) Complementing the outputs  
   (c) Generating and propagating carries  
   (d) Ripple factor

   answer: c — Generating and propagating carries  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Generating and propagating carries.** A carry look-ahead adder is built on two signals per bit: carry **generate** ($G_i$) and carry **propagate** ($P_i$).

   When we add bits $A_i$ and $B_i$ in a stage:

   - **Generate:** $G_i = A_i \cdot B_i$. If both bits are 1, the stage produces a carry no matter what carry comes in.
   - **Propagate:** $P_i = A_i \oplus B_i$. If exactly one bit is 1, an incoming carry is passed on to the next stage.

   Using these, the carry out of any stage is $C_{i+1} = G_i + P_iC_i$. By substituting again and again, every carry can be written using only G, P and the first carry $C_0$:

   - $C_1 = G_0 + P_0C_0$
   - $C_2 = G_1 + P_1G_0 + P_1P_0C_0$
   - $C_3 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0C_0$

   These are sum-of-products expressions, so a fixed AND-OR circuit produces all carries at the same time. The sum is then $S_i = P_i \oplus C_i$.

   ![Carry look-ahead generator logic: AND gates and OR gates that compute carries C2, C3 and C4 from P, G and C1 signals](images/dld-carry-look-ahead-carry-generator.png)
   *Figure: Carry look-ahead logic computing all carries from generate and propagate signals. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Inverting inputs is used in subtraction (2's complement), not in carry look-ahead.
   - (b) Complementing outputs has nothing to do with speeding up carries.
   - (d) "Ripple factor" is a term from power supply rectifiers, not digital adders.

   **Remember for the exam:**
   - $G_i = A_iB_i$, $P_i = A_i \oplus B_i$, $C_{i+1} = G_i + P_iC_i$, $S_i = P_i \oplus C_i$.
   - CLA delay stays small as bits increase; RCA delay grows linearly.
   - IC 74182 is a look-ahead carry generator.

   </blockquote>
   </details>

9. **In a half adder, the SUM output is given by:** *[nipu bhai mcq clouditorg exam]*  
   (a) NAND of the two inputs  
   (b) AND of the two inputs  
   (c) OR of the two inputs  
   (d) XOR of the two inputs

   answer: d — XOR of the two inputs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) XOR of the two inputs.** In a half adder, SUM = $A \oplus B$ and CARRY = $A \cdot B$.

   A **half adder** adds two single bits. Look at its truth table:

   | A | B | SUM | CARRY |
   |---|---|---|---|
   | 0 | 0 | 0 | 0 |
   | 0 | 1 | 1 | 0 |
   | 1 | 0 | 1 | 0 |
   | 1 | 1 | 0 | 1 |

   The SUM column is 1 only when the inputs are **different** — that is the XOR (exclusive-OR) function. The CARRY column is 1 only when **both** inputs are 1 — that is the AND function. So a half adder needs just one XOR gate and one AND gate.

   ![Half adder circuit: inputs A and B feed an XOR gate giving SUM and an AND gate giving Carry](images/dld-half-adder-xor-and-circuit.jpg)
   *Figure: Half adder made of one XOR gate (Sum) and one AND gate (Carry). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) NAND gives 1 for 0+0, but the sum of 0 and 0 is 0.
   - (b) AND gives the **carry**, not the sum.
   - (c) OR gives 1 for 1+1, but the sum bit of 1+1 is 0 (with carry 1).

   **Remember for the exam:**
   - Half adder: Sum = $A \oplus B$, Carry = $AB$.
   - Half subtractor: Difference = $A \oplus B$, Borrow = $\overline{A}B$.
   - Full adder: Sum = $A \oplus B \oplus C_{in}$, Carry = $AB + C_{in}(A \oplus B)$.
   - A half adder needs 5 NAND gates (or 5 NOR gates) when built from universal gates.

   </blockquote>
   </details>

10. **Parallel adders are** *[nipu bhai mcq 749]*  
   (a) combinational logic circuits  
   (b) sequential logic circuits  
   (c) both (a) and (b)  
   (d) None of these

   answer: a — combinational logic circuits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) combinational logic circuits.** A parallel adder is made only of full adders (logic gates). It has no memory, so its outputs depend only on the present inputs.

   A **combinational circuit** is a circuit whose output depends only on its current inputs. It has no flip-flops and no clock. A **parallel adder** takes two n-bit numbers on n pairs of input lines, passes them through n full adders chained by their carries, and gives the n-bit sum plus a final carry. Nothing is stored. As soon as the inputs change and the carries settle, the new sum appears. So it is combinational.

   A **sequential circuit** contains memory (flip-flops or latches), and its output depends on the stored state too. A **serial adder** is an example: it keeps the carry in a D flip-flop and adds one bit per clock pulse.

   **Why the other options are wrong:**
   - (b) Sequential: a parallel adder has no flip-flops or clock.
   - (c) Both: it cannot be both; it has no memory at all.
   - (d) None of these: wrong, because (a) is correct.

   **Remember for the exam:**
   - Combinational: half/full adder, parallel adder, subtractor, MUX, DEMUX, encoder, decoder, comparator, code converter.
   - Sequential: flip-flop, register, shift register, counter, serial adder.
   - Parallel adder = fast, more hardware; serial adder = slow, less hardware.

   </blockquote>
   </details>

11. **The number of full and half-adders required to add 16-bit numbers is** *[nipu bhai mcq 748]*  
   (a) 8 half-adders, 8 full-adders  
   (b) 1 half-adder, 15 full-adders  
   (c) 16 half-adders, 0 full-adders  
   (d) 4 half-adders, 12 full-adders

   answer: b — 1 half-adder, 15 full-adders  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1 half-adder, 15 full-adders.** The lowest bit has no incoming carry, so a half adder is enough there; every one of the other 15 bits must also add the carry from below, so each needs a full adder.

   Adding two 16-bit numbers is done column by column, from bit 0 (least significant) to bit 15:

   - **Bit 0:** only two bits, $A_0$ and $B_0$, are added. There is no carry coming in, so a **half adder** (2 inputs) is enough.
   - **Bits 1 to 15:** each column adds $A_i$, $B_i$ and the carry from the previous column — three bits — so each needs a **full adder** (3 inputs). That is 15 full adders.

   Total: 1 half adder + 15 full adders = 16 adder stages, one per bit. (If an external carry-in is wanted at bit 0, you simply use 16 full adders instead; that choice is not offered here.)

   **Why the other options are wrong:**
   - (a) 8 half + 8 full: half adders cannot accept the carry, so 7 of the 8 half adders would lose it.
   - (c) 16 half + 0 full: no stage could take a carry, so the result would be wrong whenever a carry occurs.
   - (d) 4 half + 12 full: three half adders sit in places that must receive a carry.

   **Remember for the exam:**
   - n-bit adder (minimum): 1 half adder + (n − 1) full adders.
   - n-bit parallel adder (standard, with carry-in): n full adders.
   - A full adder = 2 half adders + 1 OR gate.
   - 4-bit adder IC: 7483 / 74283.

   </blockquote>
   </details>

12. **Adders** *[nipu bhai mcq 750]*  
   (a) adds 2 bits  
   (b) is called so because a full adder involves two half-adders  
   (c) needs two input and generates two output  
   (d) All

   answer: d — All  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All.** The question is really about the **half adder** (the word "half" seems to be missing from the printed question): it adds 2 bits, it gets its name because two half adders make one full adder, and it has two inputs and two outputs.

   A **half adder** is the simplest adding circuit. Check each statement:

   - (a) **Adds 2 bits** — yes. Its inputs are A and B; it has no carry input.
   - (b) **Called "half" because a full adder involves two half adders** — yes. A full adder is built from two half adders plus one OR gate: the first half adder adds A and B, the second adds that result to $C_{in}$, and the OR gate combines the two carries.
   - (c) **Two inputs, two outputs** — yes. Inputs A, B; outputs Sum = $A \oplus B$ and Carry = $AB$.

   Since all three statements are true, the answer is "All".

   ![Full adder built from two half adders: first half adder adds A and B, second adds the result to C-IN, an OR gate combines the two carries into C-OUT](images/dld-full-adder-using-two-half-adders.webp)
   *Figure: A full adder made from two half adders and one OR gate. Source: GeeksforGeeks.*

   **Why the single options are not enough:** each of (a), (b) and (c) is true, so choosing only one leaves out the other correct facts.

   **Remember for the exam:**
   - Half adder: 2 inputs, 2 outputs; gates = 1 XOR + 1 AND.
   - Full adder: 3 inputs, 2 outputs; gates = 2 XOR + 2 AND + 1 OR (or 2 half adders + 1 OR).
   - Half adder from NAND only: 5 gates; full adder from NAND only: 9 gates.
   - Half subtractor: Difference = $A \oplus B$, Borrow = $\overline{A}B$.

   </blockquote>
   </details>

## Digital Logic & Number Systems (6)

1. **Digital systems are the systems which** *[nipu bhai mcq 193]*  
   (a) Deal with digital information in the external world  
   (b) Use analog signals  
   (c) Manipulate information  
   (d) Handle information in digital form internally

   answer: d — Handle information in digital form internally  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Handle information in digital form internally.** A digital system stores and processes information inside it as discrete values (0s and 1s), even when the outside world is analog.

   A **digital signal** takes only a few fixed values — in binary, just two: LOW (0) and HIGH (1). A **digital system** is any system that works on information in this form inside itself: computers, calculators, digital watches, mobile phones. The real world (sound, temperature, light) is usually analog, so a digital system often uses an **ADC** (analog-to-digital converter) at the input and a **DAC** (digital-to-analog converter) at the output. What makes the system "digital" is how it handles information **internally**.

   **Why the other options are wrong:**
   - (a) Information in the external world is mostly analog, not digital.
   - (b) Using analog signals describes an analog system.
   - (c) "Manipulate information" is true of every information system, analog or digital; it does not define a digital one.

   **Remember for the exam:**
   - Digital = discrete values; analog = continuous values.
   - Binary digital uses two levels: 0 (LOW) and 1 (HIGH).
   - ADC: analog → digital; DAC: digital → analog.
   - Digital advantages: noise immunity, easy storage, programmability, high precision, easy to design.

   </blockquote>
   </details>

2. **Analog systems are different from digital systems because** *[nipu bhai mcq 193]*  
   (a) They use transistors  
   (b) They handle information in analog form  
   (c) They handle information in digital form  
   (d) They are slow

   answer: b — They handle information in analog form  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) They handle information in analog form.** An analog system works with continuous signals that can take any value in a range, while a digital system works with discrete values.

   An **analog signal** changes smoothly and can have infinitely many values — for example the voltage from a microphone, or the needle of an old speedometer. An **analog system** (an audio amplifier, a radio tuner, a mercury thermometer) handles information in this continuous form. A **digital system** first turns information into discrete levels (0 and 1) and works on those. So the real difference is the **form** of the information.

   **Why the other options are wrong:**
   - (a) Both analog and digital circuits use transistors, so this does not separate them.
   - (c) Handling information in digital form describes digital systems, not analog ones.
   - (d) Speed is not the defining difference; some analog circuits are very fast.

   **Remember for the exam:**

   | Point | Analog | Digital |
   |---|---|---|
   | Values | Continuous (infinite) | Discrete (0 and 1) |
   | Noise effect | High | Low (noise immunity) |
   | Precision | Limited | Can be increased by adding bits |
   | Storage | Difficult | Easy |
   | Examples | Amplifier, thermometer | Computer, calculator |

   </blockquote>
   </details>

3. **Why are digital circuits easier to design than analog circuits?** *[nipu bhai mcq 193]*  
   (a) They do not control electricity precisely over a wide range.  
   (b) They are made in the form of ICs.  
   (c) All elements of digital circuits are from the same family.  
   (d) They are smaller in size.

   answer: a — They do not control electricity precisely over a wide range.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) They do not control electricity precisely over a wide range.** A digital circuit only has to tell HIGH from LOW, so it does not need exact voltages or currents. That makes it much easier to design.

   In an **analog circuit**, every small change in voltage carries meaning. The designer must control voltage and current accurately over a wide continuous range, and fight noise, temperature drift and component tolerance. In a **digital circuit**, a voltage only has to fall inside the "LOW" band or the "HIGH" band. For example, in TTL logic any input from 2 V to 5 V counts as 1. Small errors do not change the result. So the designer works mostly with simple on/off switching and Boolean logic, which is easier.

   **Why the other options are wrong:**
   - (b) Analog circuits are also made as ICs (op-amps, voltage regulators), so being an IC is not the reason.
   - (c) Digital circuits do not all come from one family (TTL, CMOS, ECL ...), and this is not why design is easier.
   - (d) Small size is a manufacturing advantage, not a design-simplicity reason.

   **Remember for the exam:**
   - Digital circuits use **switching** (transistor fully ON or fully OFF).
   - Analog circuits use transistors in the **active (linear)** region.
   - Main advantages of digital: easier design, noise immunity, easy storage, programmability, precision limited only by number of bits.
   - Main drawback of digital: the real world is analog, so ADC/DAC are needed.

   </blockquote>
   </details>

4. **A digital gate can respond to an input signal in** *[nipu bhai mcq 193]*  
   (a) About a second  
   (b) About a hundredth of a second  
   (c) A few billionth of a second  
   (d) milliseconds

   answer: c — A few billionth of a second  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A few billionth of a second.** Digital gates switch in **nanoseconds** — a nanosecond is one billionth ($10^{-9}$) of a second.

   The time a gate takes to change its output after its input changes is called **propagation delay** ($t_{pd}$). For common logic families it is only a few nanoseconds, for example about 10 ns for a standard TTL 7400 NAND gate, and well below 1 ns for gates inside modern processors. That tiny delay is why digital systems can do millions or billions of operations every second.

   **Why the other options are wrong:**
   - (a) About a second is far too slow — that would allow only one operation per second.
   - (b) A hundredth of a second (10 ms) is still a million times slower than a real gate.
   - (d) Milliseconds ($10^{-3}$ s) are also far too slow for a logic gate.

   **Remember for the exam:**
   - 1 ms = $10^{-3}$ s, 1 µs = $10^{-6}$ s, **1 ns = $10^{-9}$ s**, 1 ps = $10^{-12}$ s.
   - Propagation delay $t_{pd}$ = average of $t_{PHL}$ and $t_{PLH}$.
   - Fastest logic family: **ECL** (lowest delay). Lowest power: **CMOS**.
   - Speed-power product = propagation delay × power dissipation (a figure of merit for logic families).

   </blockquote>
   </details>

5. **Analog methods are not used for handling extremely precise information because** *[nipu bhai mcq 193]*  
   (a) Precise information always involves numbers which are inherently digital.  
   (b) There are limits to how closely an analog signal can reproduce the information.  
   (c) Analog information never need to be precise.  
   (d) They are very expensive.

   answer: b — There are limits to how closely an analog signal can reproduce the information.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) There are limits to how closely an analog signal can reproduce the information.** Noise, drift and component tolerance stop an analog signal from carrying information with very high accuracy.

   An **analog signal** stores information in the exact value of a voltage or current. But every real circuit adds a little **noise** (random unwanted signal), parts change with temperature and age (**drift**), and resistors or capacitors are never exactly their marked value (**tolerance**). So the signal can only reproduce the information to within a certain error. You cannot make it much more accurate just by "trying harder".

   In a **digital system**, precision is set by the number of bits. Need more precision? Add more bits — an 8-bit value has 256 levels, a 16-bit value has 65,536 levels. Small noise does not change a 0 into a 1. That is why extremely precise work (scientific calculation, banking, measurement) is done digitally.

   **Why the other options are wrong:**
   - (a) Numbers are not "inherently digital"; the real reason is the physical limit of analog signals.
   - (c) Analog information often does need precision; that is exactly the problem.
   - (d) Cost is not the main reason; the accuracy limit is.

   **Remember for the exam:**
   - Analog precision is limited by noise, drift and tolerance.
   - Digital precision grows with bits: n bits give $2^n$ levels.
   - Resolution of an n-bit ADC = full-scale range / $2^n$ (roughly).
   - Digital signals have **noise immunity**; analog signals do not.

   </blockquote>
   </details>

6. **A digital system consists of ____ types of circuits.** *[nipu bhai mcq 210]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2.** Digital circuits are of two types: **combinational** and **sequential**.

   - A **combinational circuit** gives an output that depends only on the present inputs. It has no memory. Examples: adders, subtractors, multiplexers, decoders, encoders, comparators.
   - A **sequential circuit** gives an output that depends on the present inputs **and** on its stored past state. It has memory elements (latches and flip-flops) and usually a clock. Examples: flip-flops, registers, counters.

   Every digital system — even a full computer — is built by combining these two kinds: combinational logic does the calculation, and sequential logic stores the results.

   **Why the other options are wrong:**
   - (b) 3, (c) 4, (d) 5: there are only two basic categories. Sub-types such as synchronous and asynchronous belong *inside* the sequential category; they are not extra top-level types.

   **Remember for the exam:**

   | Point | Combinational | Sequential |
   |---|---|---|
   | Output depends on | Present inputs only | Present inputs + past state |
   | Memory | No | Yes |
   | Clock | No | Usually yes |
   | Building block | Logic gates | Flip-flops + gates |

   - Sequential circuits are further split into **synchronous** (common clock) and **asynchronous** (no common clock).
   - Basic memory element of a sequential circuit = flip-flop (stores 1 bit).

   </blockquote>
   </details>
