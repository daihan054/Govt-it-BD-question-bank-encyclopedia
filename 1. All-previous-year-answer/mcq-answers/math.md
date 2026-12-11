<!-- TOC START -->
**Table of Contents** — 18 subtopics · 335 questions

- [Algebra (77)](#algebra-77)
  - [Core Algebra & Equations (71)](#core-algebra--equations-71)
  - [Off-topic / Misplaced (CS, OS & Security) (6)](#off-topic--misplaced-cs-os--security-6)
- [Percentage, Profit & Loss (44)](#percentage-profit--loss-44)
  - [Percentage, Profit, Loss & Interest (41)](#percentage-profit-loss--interest-41)
  - [Off-topic / Misplaced (GK, Web & Security) (3)](#off-topic--misplaced-gk-web--security-3)
- [Geometry (41)](#geometry-41)
- [Basic Arithmetic (23)](#basic-arithmetic-23)
  - [Basic Arithmetic Problems (22)](#basic-arithmetic-problems-22)
  - [Off-topic / Misplaced (Bangla Vocabulary) (1)](#off-topic--misplaced-bangla-vocabulary-1)
- [Arithmetic & Number Series (20)](#arithmetic--number-series-20)
- [Set Theory (16)](#set-theory-16)
- [Time & Work (14)](#time--work-14)
  - [Time & Work Rate Problems (9)](#time--work-rate-problems-9)
  - [Off-topic / Misplaced (Networking & GK) (5)](#off-topic--misplaced-networking--gk-5)
- [Analytical Reasoning (13)](#analytical-reasoning-13)
  - [Analytical Reasoning Puzzles (7)](#analytical-reasoning-puzzles-7)
  - [Off-topic / Misplaced (Computer Architecture & Testing) (6)](#off-topic--misplaced-computer-architecture--testing-6)
- [Ratio & Proportion (13)](#ratio--proportion-13)
- [Speed, Time & Distance (13)](#speed-time--distance-13)
- [Average & Age Problems (12)](#average--age-problems-12)
- [Time, Work & Distance (11)](#time-work--distance-11)
- [Permutation & Combination (11)](#permutation--combination-11)
- [Probability & Statistics (10)](#probability--statistics-10)
- [Trigonometry (6)](#trigonometry-6)
- [Numerical Methods (6)](#numerical-methods-6)
- [Mathematical Logic (3)](#mathematical-logic-3)
- [Matrix & Determinant (2)](#matrix--determinant-2)

<!-- TOC END -->

---

## Algebra (77)

### Core Algebra & Equations (71)

1. **x² + x + 1 = 0 হলে, x²¹ + 1/x²¹ এর মান কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ১  
   খ) ২  
   গ) ৪  
   ঘ) ৮

   answer: খ — ২  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) ২.** From x² + x + 1 = 0 we get x³ = 1, so x²¹ = (x³)⁷ = 1 and 1/x²¹ = 1. The sum is 1 + 1 = 2.

   **Step-by-step working**

   - Step 1: Multiply both sides of x² + x + 1 = 0 by (x − 1).
   - Step 2: (x − 1)(x² + x + 1) = x³ − 1. So x³ − 1 = 0, which means x³ = 1.
   - Step 3: 21 is a multiple of 3 (21 = 3 × 7). So x²¹ = (x³)⁷ = 1⁷ = 1.
   - Step 4: 1/x²¹ = 1/1 = 1.
   - Step 5: x²¹ + 1/x²¹ = 1 + 1 = **2**.

   The roots of x² + x + 1 = 0 are not real numbers. They are the two *complex cube roots of unity* (usually written ω and ω²). "Cube root of unity" simply means a number whose cube is 1. We never need their exact value; we only need the fact x³ = 1.

   **Why the other options are wrong**

   - (ক) ১: this would need x²¹ + 1/x²¹ to be 1, but each part is already 1.
   - (গ) ৪ and (ঘ) ৮: these come from wrongly squaring or cubing the result (for example (x³ + 1/x³)³ = 8 is a different question).

   **Remember for the exam**

   | Given | Key fact | Result for xⁿ + 1/xⁿ |
   |---|---|---|
   | x² + x + 1 = 0 | x³ = 1 | n a multiple of 3 → **2**; otherwise → **−1** |
   | x² − x + 1 = 0 | x³ = −1 | n odd multiple of 3 → −2; even multiple of 3 → 2 |
   | x + 1/x = 2 | x = 1 | always 2 |

   - Shortcut: divide the power by 3. Remainder 0 → answer 2; remainder 1 or 2 → answer −1.
   - Also: 1 + ω + ω² = 0 and ω³ = 1.

   </details>

2. **a + b = √3 এবং b = a − 2√3 হলে, a/b এর মান কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) −৩  
   খ) ৩  
   গ) √3/2  
   ঘ) −৩√3

   answer: ক — −৩  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) −৩.** Solving the two equations gives a = 3√3/2 and b = −√3/2, so a/b = −3.

   **Step-by-step working**

   - Step 1: We have a + b = √3 and b = a − 2√3.
   - Step 2: Put the second one into the first: a + (a − 2√3) = √3.
   - Step 3: 2a − 2√3 = √3, so 2a = 3√3, and a = 3√3/2.
   - Step 4: b = a − 2√3 = 3√3/2 − 4√3/2 = −√3/2.
   - Step 5: a/b = (3√3/2) ÷ (−√3/2) = 3 ÷ (−1) = **−3**.

   This method is called *substitution*: you take the value of one letter from one equation and put it into the other. Then only one unknown is left, and you can solve it.

   **Why the other options are wrong**

   - (খ) ৩: the sign is lost. b is negative, so a/b must be negative.
   - (গ) √3/2: this is only the size of b, not the ratio.
   - (ঘ) −3√3: the √3 cancels in the division, so it cannot stay in the answer.

   **Remember for the exam**

   - Quick trick: subtract the two facts. From b = a − 2√3 we get a − b = 2√3. With a + b = √3, add them: 2a = 3√3; subtract them: 2b = −√3. So a : b = 3√3 : −√3 = −3.
   - When one value is negative, check the sign of a ratio before choosing.
   - √3 × √3 = 3, and √3/√3 = 1 — surds cancel when they appear in both top and bottom.

   </details>

3. **16x² + px + 25 রাশিটি পূর্ণবর্গ হতে হলে p-এর ধনাত্মক মান কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ২০  
   খ) ১০  
   গ) ৪০  
   ঘ) ১৫

   answer: গ — ৪০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) ৪০.** 16x² + px + 25 is a perfect square only when it equals (4x + 5)² = 16x² + 40x + 25, so p = 40.

   **Step-by-step working**

   - Step 1: 16x² = (4x)² and 25 = 5².
   - Step 2: A *perfect square trinomial* (a three-term expression that is the square of a two-term expression) has the form A² + 2AB + B² = (A + B)².
   - Step 3: Here A = 4x and B = 5, so the middle term must be 2 × 4x × 5 = 40x.
   - Step 4: So p = 40 (or −40 for (4x − 5)²). The question asks for the positive value: **p = 40**.

   Another way: for ax² + bx + c to be a perfect square, its discriminant must be zero, i.e. b² = 4ac. Here p² = 4 × 16 × 25 = 1600, so p = ±40.

   **Why the other options are wrong**

   - (ক) ২০: this is 4 × 5, but the middle term needs **2** × 4 × 5.
   - (খ) ১০ and (ঘ) ১৫: these do not give a square; for example (4x + 5)² never has 10x or 15x as its middle term.

   **Remember for the exam**

   - (a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b².
   - Middle term = 2 × √(first term) × √(last term).
   - Test for ax² + bx + c: perfect square ⇔ b² = 4ac.
   - Example: 9x² − 12x + 4 = (3x − 2)² because 12 = 2 × 3 × 2.

   </details>

4. **logₐ √2 = 1/6 হলে a-এর মান কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) 3√2  
   খ) ১  
   গ) ৮  
   ঘ) 4√3

   answer: গ — ৮  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) ৮.** logₐ √2 = 1/6 means a^(1/6) = √2 = 2^(1/2). Raising both sides to the power 6 gives a = 2³ = 8.

   **Step-by-step working**

   - Step 1: The definition of a logarithm: logₐ N = k means aᵏ = N. ("log base a of N is the power you must put on a to get N.")
   - Step 2: So a^(1/6) = √2 = 2^(1/2).
   - Step 3: Raise both sides to the power 6: a = (2^(1/2))⁶ = 2³.
   - Step 4: a = **8**.
   - Check: 8^(1/6) = (2³)^(1/6) = 2^(1/2) = √2. Correct.

   **Why the other options are wrong**

   - (ক) 3√2: (3√2)^(1/6) is about 1.43, not √2 ≈ 1.414.
   - (খ) ১: the base of a logarithm can never be 1, because 1 to any power is still 1.
   - (ঘ) 4√3: (4√3)^(1/6) ≈ 1.46, not √2.

   **Remember for the exam**

   | Rule | Formula |
   |---|---|
   | Definition | logₐ N = k ⇔ aᵏ = N |
   | Product | log(MN) = log M + log N |
   | Quotient | log(M/N) = log M − log N |
   | Power | log(Mⁿ) = n·log M |
   | Special values | logₐ 1 = 0, logₐ a = 1 |
   | Base rule | a > 0 and a ≠ 1 |

   - Shortcut: write everything as powers of the same number (here 2), then compare powers.

   </details>

5. **যদি x³ − 1 = 0 হয়, তবে x-এর মান কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ১  
   খ) ০  
   গ) ২  
   ঘ) ৪

   answer: ক — ১  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) ১.** x³ − 1 = 0 means x³ = 1, and the only real number whose cube is 1 is x = 1.

   **Step-by-step working**

   - Step 1: x³ − 1 = 0, so x³ = 1.
   - Step 2: Factorise: x³ − 1 = (x − 1)(x² + x + 1).
   - Step 3: x − 1 = 0 gives x = **1**.
   - Step 4: x² + x + 1 = 0 has discriminant 1 − 4 = −3 < 0, so its two roots are not real. They are the *complex cube roots of unity* ω and ω².

   So among the printed options, only 1 works. Check: 1³ − 1 = 0.

   **Why the other options are wrong**

   - (খ) ০: 0³ − 1 = −1, not 0.
   - (গ) ২: 2³ − 1 = 7.
   - (ঘ) ৪: 4³ − 1 = 63.

   **Remember for the exam**

   - a³ − b³ = (a − b)(a² + ab + b²); a³ + b³ = (a + b)(a² − ab + b²).
   - Cube roots of unity: 1, ω, ω². Facts: ω³ = 1 and 1 + ω + ω² = 0.
   - A quadratic has no real roots when its discriminant b² − 4ac is negative.
   - Fast check in an MCQ: put each option into the equation and see which one gives 0.

   </details>

6. **The average of p, q, and r is 10. If p − q = 2 and pq = 48, what is r?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 14  
   B) 16  
   C) 11  
   D) 18

   answer: B — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 16.** The average gives p + q + r = 30. From p − q = 2 and pq = 48 we get p = 8, q = 6, so r = 30 − 14 = 16.

   **Step-by-step working**

   - Step 1: Average = sum ÷ count. So (p + q + r)/3 = 10, which gives p + q + r = 30.
   - Step 2: Find p + q using the identity (p + q)² = (p − q)² + 4pq.
   - Step 3: (p + q)² = 2² + 4 × 48 = 4 + 192 = 196, so p + q = 14 (taking the positive value).
   - Step 4: With p − q = 2 and p + q = 14: p = 8 and q = 6. Check: 8 × 6 = 48.
   - Step 5: r = 30 − 14 = **16**.

   Note: p = −6 and q = −8 also satisfy p − q = 2 and pq = 48. That gives p + q = −14 and r = 44. Since 44 is not an option, the question clearly means the positive numbers.

   **Why the other options are wrong**

   - A) 14: this is p + q, not r.
   - C) 11 and D) 18: neither makes p + q + r equal 30 with p + q = 14.

   **Remember for the exam**

   - Sum = average × number of items.
   - (x + y)² = (x − y)² + 4xy and (x − y)² = (x + y)² − 4xy.
   - When you know a difference and a product, find the sum with the identity above, then solve the two linear equations.
   - If a square root gives ±, use the option list to pick the sign.

   </details>

7. **If x − y = 5 and xy = 24, what is x + y?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 7  
   B) ±11  
   C) 12  
   D) 18

   answer: B — ±11  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) ±11.** (x + y)² = (x − y)² + 4xy = 25 + 96 = 121, so x + y = ±11.

   **Step-by-step working**

   - Step 1: Use the identity (x + y)² = (x − y)² + 4xy.
   - Step 2: (x + y)² = 5² + 4 × 24 = 25 + 96 = 121.
   - Step 3: x + y = √121 = ±11.
   - Check: x = 8, y = 3 gives x − y = 5, xy = 24, x + y = 11. Also x = −3, y = −8 gives x − y = 5, xy = 24, x + y = −11.

   Because the question does not say the numbers are positive, both signs are possible. Option B is the only one that covers both. If the question had said "positive numbers", the answer would be 11.

   **Why the other options are wrong**

   - A) 7: no pair with x − y = 5 and xy = 24 adds to 7.
   - C) 12 and D) 18: 12² = 144 and 18² = 324, not 121.

   **Remember for the exam**

   | Known | Want | Use |
   |---|---|---|
   | x − y, xy | x + y | (x + y)² = (x − y)² + 4xy |
   | x + y, xy | x − y | (x − y)² = (x + y)² − 4xy |
   | x + y, xy | x² + y² | (x + y)² − 2xy |
   | x − y, xy | x² + y² | (x − y)² + 2xy |

   - A square root always has two signs (±). Use the wording ("positive", "natural number") to choose one.

   </details>

8. **If the roots of x² − px + q = 0 differ by 1, which relation is true?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) p² = 4q + 1  
   B) p² = 4q − 1  
   C) q² = 4p + 1  
   D) p² = 4q

   answer: A — p² = 4q + 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) p² = 4q + 1.** If the roots are α and β, then α + β = p and αβ = q. Since (α − β)² = (α + β)² − 4αβ, we get 1 = p² − 4q, i.e. p² = 4q + 1.

   **Step-by-step working**

   - Step 1: For x² − px + q = 0, the *sum of roots* is −(coefficient of x)/(coefficient of x²) = p, and the *product of roots* is (constant)/(coefficient of x²) = q.
   - Step 2: The roots differ by 1, so α − β = 1 and (α − β)² = 1.
   - Step 3: (α − β)² = (α + β)² − 4αβ = p² − 4q.
   - Step 4: p² − 4q = 1, so **p² = 4q + 1**.
   - Check: roots 2 and 3 → p = 5, q = 6 → 25 = 24 + 1. Correct.

   **Why the other options are wrong**

   - B) p² = 4q − 1: wrong sign; it would make (α − β)² = −1, which is impossible for real roots.
   - C) q² = 4p + 1: p and q are swapped.
   - D) p² = 4q: this is the condition for **equal** roots (difference 0), not difference 1.

   **Remember for the exam**

   - For ax² + bx + c = 0: α + β = −b/a, αβ = c/a.
   - (α − β)² = (α + β)² − 4αβ = (b² − 4ac)/a².
   - Roots differ by d → p² − 4q = d² (for x² ± px + q = 0).
   - Equal roots → discriminant b² − 4ac = 0.

   </details>

9. **If a+b+c=10 and ab+bc+ca=31, find a²+b²+c².** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) a²+b²+c² = 38  
   B) a²+b²+c² = 31  
   C) a+b+c = 31  
   D) abc = 10

   answer: A — a²+b²+c² = 38  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) a² + b² + c² = 38.** Using (a + b + c)² = a² + b² + c² + 2(ab + bc + ca): 100 = a² + b² + c² + 62, so a² + b² + c² = 38.

   **Step-by-step working**

   - Step 1: Write the identity: (a + b + c)² = a² + b² + c² + 2(ab + bc + ca).
   - Step 2: Put in the values: 10² = a² + b² + c² + 2 × 31.
   - Step 3: 100 = a² + b² + c² + 62.
   - Step 4: a² + b² + c² = 100 − 62 = **38**.

   The options look badly printed (they mix different expressions), but only option A states a correct result.

   **Why the other options are wrong**

   - B) 31: this is ab + bc + ca, not the sum of squares.
   - C) a + b + c = 31: the question says a + b + c = 10.
   - D) abc = 10: abc cannot be found from the given facts alone, and 10 is a + b + c.

   **Remember for the exam**

   - (a + b + c)² = a² + b² + c² + 2(ab + bc + ca).
   - So a² + b² + c² = (a + b + c)² − 2(ab + bc + ca).
   - And ab + bc + ca = [(a + b + c)² − (a² + b² + c²)] ÷ 2.
   - a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).

   </details>

10. **If log x = 2 and log y = 3 then log (x²y) is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 7  
   (b) 8  
   (c) 10  
   (d) 12

   answer: a — 7  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 7.** log(x²y) = 2·log x + log y = 2 × 2 + 3 = 7.

   **Step-by-step working**

   - Step 1: Product rule: log(MN) = log M + log N. So log(x²y) = log(x²) + log y.
   - Step 2: Power rule: log(Mⁿ) = n·log M. So log(x²) = 2·log x.
   - Step 3: log(x²y) = 2·log x + log y = 2 × 2 + 3 = **7**.

   A *logarithm* turns multiplication into addition and powers into multiplication. That is why these questions become simple adding once you split the expression.

   **Why the other options are wrong**

   - (b) 8: no log rule gives 8; it would need log y = 4, but log y = 3.
   - (c) 10: this is 2 × (log x + log y) = 2 × 5, which squares y too.
   - (d) 12: this is (log x)² × log y = 4 × 3, mixing up the power rule.

   **Remember for the exam**

   | Rule | Formula |
   |---|---|
   | Product | log(MN) = log M + log N |
   | Quotient | log(M/N) = log M − log N |
   | Power | log(Mⁿ) = n·log M |
   | Root | log(√M) = ½·log M |
   | Base change | logₐ M = log M / log a |

   - Example: log(x³/y) = 3 log x − log y = 6 − 3 = 3 with the same values.

   </details>

11. **Given that a + b = 12 and a² + b² = 74. Find the value of (a − b)² ?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 4  
   (b) 2  
   (c) 8  
   (d) 16

   answer: a — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 4.** (a − b)² = 2(a² + b²) − (a + b)² = 2 × 74 − 12² = 148 − 144 = 4.

   **Step-by-step working**

   - Step 1: (a + b)² = a² + b² + 2ab, so 144 = 74 + 2ab, which gives 2ab = 70.
   - Step 2: (a − b)² = a² + b² − 2ab = 74 − 70 = **4**.
   - Check: a = 7, b = 5 → 7 + 5 = 12, 49 + 25 = 74, (7 − 5)² = 4. Correct.

   The one-line shortcut comes from adding the two square identities: (a + b)² + (a − b)² = 2(a² + b²).

   **Why the other options are wrong**

   - (b) 2: this is a − b, not (a − b)².
   - (c) 8 and (d) 16: these come from mistakes such as forgetting to double a² + b².

   **Remember for the exam**

   - (a + b)² + (a − b)² = 2(a² + b²).
   - (a + b)² − (a − b)² = 4ab.
   - (a − b)² = 2(a² + b²) − (a + b)².
   - Always check by guessing small whole numbers that fit (here 7 and 5).

   </details>

12. **For which value of k does the equation x² - 6x + k = 0 have two equal roots?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 3  
   (b) 6  
   (c) 9  
   (d) 12

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 9.** A quadratic has two equal roots when its discriminant is zero: (−6)² − 4 × 1 × k = 36 − 4k = 0, so k = 9.

   **Step-by-step working**

   - Step 1: For ax² + bx + c = 0, the *discriminant* is D = b² − 4ac. It tells us the nature of the roots.
   - Step 2: Here a = 1, b = −6, c = k. So D = 36 − 4k.
   - Step 3: Equal roots means D = 0: 36 − 4k = 0, so k = **9**.
   - Check: x² − 6x + 9 = (x − 3)², so the repeated root is x = 3.

   **Why the other options are wrong**

   - (a) 3: D = 36 − 12 = 24 > 0 → two different real roots.
   - (b) 6: D = 36 − 24 = 12 > 0 → two different real roots.
   - (d) 12: D = 36 − 48 = −12 < 0 → no real roots.

   **Remember for the exam**

   | Discriminant D = b² − 4ac | Nature of roots |
   |---|---|
   | D > 0 | two real, different roots |
   | D = 0 | two real, equal roots, each = −b/2a |
   | D < 0 | no real roots (complex) |
   | D a perfect square (a, b, c rational) | rational roots |

   - Shortcut for x² + bx + k: equal roots when k = (b/2)². Here (6/2)² = 9.

   </details>

13. **If a + b = 10 and a² + b² = 58 what is the value of (a - b)² ?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 12  
   (b) 16  
   (c) 21  
   (d) 42

   answer: b — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 16.** (a − b)² = 2(a² + b²) − (a + b)² = 2 × 58 − 10² = 116 − 100 = 16.

   **Step-by-step working**

   - Step 1: (a + b)² = a² + b² + 2ab, so 100 = 58 + 2ab, which gives 2ab = 42.
   - Step 2: (a − b)² = a² + b² − 2ab = 58 − 42 = **16**.
   - Check: a = 7, b = 3 → 7 + 3 = 10, 49 + 9 = 58, (7 − 3)² = 16. Correct.

   **Why the other options are wrong**

   - (a) 12: no pair with sum 10 and sum of squares 58 gives this.
   - (c) 21: this is ab, not (a − b)².
   - (d) 42: this is 2ab, not (a − b)².

   **Remember for the exam**

   - (a + b)² + (a − b)² = 2(a² + b²).
   - (a + b)² − (a − b)² = 4ab.
   - ab = [(a + b)² − (a² + b²)] ÷ 2.
   - Quick check: guess two whole numbers with the given sum and test the sum of squares.

   </details>

14. **If the difference between the squares of two natural numbers is 15. What is the sum of the squares of the two numbers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 113  
   (b) 116  
   (c) 225  
   (d) 240

   answer: a — 113  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 113.** a² − b² = (a + b)(a − b) = 15. Taking a + b = 15 and a − b = 1 gives a = 8, b = 7, so a² + b² = 64 + 49 = 113.

   **Step-by-step working**

   - Step 1: Use the identity a² − b² = (a + b)(a − b).
   - Step 2: 15 can be written as a product of two natural numbers in two ways: 15 × 1 and 5 × 3.
   - Step 3: Case 15 × 1: a + b = 15, a − b = 1 → a = 8, b = 7 → a² + b² = 64 + 49 = **113**.
   - Step 4: Case 5 × 3: a + b = 5, a − b = 3 → a = 4, b = 1 → a² + b² = 16 + 1 = 17.
   - Step 5: 17 is not in the options, so the answer is 113.

   The question is slightly loose because two pairs work. The printed options decide it.

   **Why the other options are wrong**

   - (b) 116: no pair of natural numbers with square difference 15 gives 116.
   - (c) 225: this is 15², not a sum of squares.
   - (d) 240: this is 15 × 16; it has no link to the numbers.

   **Remember for the exam**

   - a² − b² = (a + b)(a − b).
   - For two consecutive numbers n and n + 1: (n + 1)² − n² = 2n + 1 = their sum.
   - So "difference of squares is an odd number k" often means consecutive numbers (k − 1)/2 and (k + 1)/2.
   - List all factor pairs of the difference, then use the options to choose.

   </details>

15. **A group of ducks and goats is in a place. The total number of legs is 16 more than twice the total number of heads. How many goats are there?** *[BPDB Assistant Engineer CSE 09-10-2026]*  
   ক. 4  
   খ. 8  
   গ. 12  
   ঘ. 16

   answer: খ — 8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 8.** Each goat has 2 legs more than "twice its head". Ducks have exactly twice their heads. So the extra 16 legs come only from goats: 16 ÷ 2 = 8 goats.

   **Step-by-step working**

   - Step 1: Let D = number of ducks, G = number of goats.
   - Step 2: Heads = D + G (one head each). Legs = 2D + 4G (duck 2 legs, goat 4 legs).
   - Step 3: Legs = 2 × heads + 16 → 2D + 4G = 2(D + G) + 16.
   - Step 4: 2D + 4G = 2D + 2G + 16 → 2G = 16 → G = **8**.

   Notice that D cancels. The number of ducks can be anything; the goats are always 8.

   **Why the other options are wrong**

   - (ক) 4: 4 goats give only 4 × 2 = 8 extra legs, not 16.
   - (গ) 12 and (ঘ) 16: they give 24 and 32 extra legs.

   **Remember for the exam**

   - Heads-and-legs trick: if every animal had 2 legs, legs = 2 × heads. Each 4-legged animal adds 2 extra legs.
   - Number of 4-legged animals = (total legs − 2 × heads) ÷ 2.
   - Example: 50 heads and 140 legs → (140 − 100) ÷ 2 = 20 four-legged animals, 30 two-legged ones.
   - If the question says "legs exceed twice the heads by k", the 4-legged count is k/2.

   </details>

16. **If x + y = 5 and x – y = 3, what is the value of xy?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 799]*  
   (a) 4  
   (b) 3  
   (c) 15  
   (d) 16

   answer: a — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 4.** 4xy = (x + y)² − (x − y)² = 25 − 9 = 16, so xy = 4.

   **Step-by-step working**

   - Step 1: Use the identity (x + y)² − (x − y)² = 4xy.
   - Step 2: 5² − 3² = 25 − 9 = 16.
   - Step 3: 4xy = 16 → xy = **4**.
   - Direct check: add the equations: 2x = 8 → x = 4; then y = 1. So xy = 4 × 1 = 4.

   **Why the other options are wrong**

   - (b) 3: this is x − y, not xy.
   - (c) 15: this is (x + y) × (x − y) = x² − y², not xy.
   - (d) 16: this is 4xy; you must still divide by 4.

   **Remember for the exam**

   - (x + y)² − (x − y)² = 4xy.
   - (x + y)(x − y) = x² − y² (here 15 — a common trap option).
   - From x + y = S and x − y = D: x = (S + D)/2, y = (S − D)/2.
   - Shortcut: xy = (S² − D²)/4.

   </details>

17. **If $2^{(x+3)}$ = 32, what is the value of x?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 800], [nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 2.** 32 = 2⁵, so 2^(x+3) = 2⁵. With the same base, the powers must be equal: x + 3 = 5, so x = 2.

   **Step-by-step working**

   - Step 1: Write 32 as a power of 2: 32 = 2 × 2 × 2 × 2 × 2 = 2⁵.
   - Step 2: 2^(x+3) = 2⁵.
   - Step 3: Same base on both sides → equal exponents (powers): x + 3 = 5.
   - Step 4: x = **2**.
   - Check: 2^(2+3) = 2⁵ = 32. Correct.

   An *exponential equation* is one where the unknown is in the power. The standard way to solve it is to write both sides with the same base, then compare the powers.

   **Why the other options are wrong**

   - (b) 3: 2^(6) = 64, not 32.
   - (c) 4: 2^(7) = 128.
   - (d) 5: this is the full power x + 3; you forgot to subtract 3.

   **Remember for the exam**

   | Rule | Formula |
   |---|---|
   | Same base, equal values | aᵐ = aⁿ ⇒ m = n (a > 0, a ≠ 1) |
   | Product | aᵐ × aⁿ = aᵐ⁺ⁿ |
   | Power of power | (aᵐ)ⁿ = aᵐⁿ |
   | Zero power | a⁰ = 1 |

   - Powers of 2 to know: 2⁵ = 32, 2⁶ = 64, 2⁷ = 128, 2⁸ = 256, 2¹⁰ = 1024.

   </details>

18. **If x + y = 12 and xy = 32, what is the value of x² + y²?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) 80  
   (b) 100  
   (c) 144  
   (d) 64

   answer: a — 80  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 80.** x² + y² = (x + y)² − 2xy = 12² − 2 × 32 = 144 − 64 = 80.

   **Step-by-step working**

   - Step 1: Start from (x + y)² = x² + 2xy + y².
   - Step 2: Rearrange: x² + y² = (x + y)² − 2xy.
   - Step 3: Put in the values: 144 − 64 = **80**.
   - Check: x = 8, y = 4 → 8 + 4 = 12, 8 × 4 = 32, 64 + 16 = 80. Correct.

   **Why the other options are wrong**

   - (b) 100: no correct step gives 100; it does not match (x + y)² − 2xy.
   - (c) 144: this is (x + y)², before subtracting 2xy.
   - (d) 64: this is 2xy, the part you subtract.

   **Remember for the exam**

   - x² + y² = (x + y)² − 2xy = (x − y)² + 2xy.
   - (x − y)² = (x + y)² − 4xy → here 144 − 128 = 16, so x − y = 4.
   - x³ + y³ = (x + y)³ − 3xy(x + y) → here 1728 − 1152 = 576.
   - Trap options are usually (x + y)² and 2xy themselves.

   </details>

19. **২০ মিটার দৈর্ঘ্যের একটি মেঝেতে কার্পেট বিছাতে ৭৫০০ টাকা খরচ হয়। যদি প্রস্থ ৪ মিটার কম হতো, তাহলে ৬০০০ টাকা খরচ হতো। মেঝেটির প্রস্থ কত?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: width = 20 metres.** The cost is proportional to the area. The length stays 20 m, so the cost is proportional to the width: 7500 : 6000 = w : (w − 4), which gives w = 20 m.

   **Step-by-step working**

   - Step 1: Let the width be w metres. Area = 20 × w square metres.
   - Step 2: The carpet rate (cost per square metre) is the same in both cases.
   - Step 3: Rate = 7500 / (20w) = 6000 / (20(w − 4)).
   - Step 4: Cancel 20: 7500 / w = 6000 / (w − 4).
   - Step 5: Cross-multiply: 7500(w − 4) = 6000w → 7500w − 30000 = 6000w → 1500w = 30000 → w = **20**.
   - Check: area 20 × 20 = 400 m², rate 7500 ÷ 400 = 18.75 tk/m². New area 20 × 16 = 320 m², cost 320 × 18.75 = 6000 tk. Correct.

   Faster way: reducing the width by 4 m reduces the cost by 7500 − 6000 = 1500 tk. So 4 m of width costs 1500 tk, and 1 m of width costs 375 tk. The full width then costs 7500 ÷ 375 = 20 m.

   **Remember for the exam**

   - Total cost = area × rate per square metre.
   - If one side is fixed, cost changes in the same ratio as the other side.
   - Cost of the removed strip ÷ width of the strip = cost per metre of width.
   - Area of a rectangle = length × width; perimeter = 2(length + width).

   </details>

20. **(১১.৯৮ \times ১১.৯৮ + ১১.৯৮ \times X + ০.০২ \times ০.০২) এই রাশিটি একটি নিখুঁত বর্গ হবে যদি X এর মান হয়:** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
   ক. ০.২
   খ. ১/০.২
   গ. ০.২/১
   ঘ. ০.২ \times ০.২

   answer: ঘ — ০.২ \times ০.২  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) ০.২ × ০.২.** The expression is a² + a·X + b² with a = 11.98 and b = 0.02. It is a perfect square when the middle term is 2ab, so X = 2 × 0.02 = 0.04 = 0.2 × 0.2.

   **Step-by-step working**

   - Step 1: Compare with (a + b)² = a² + 2ab + b².
   - Step 2: a = 11.98 and b = 0.02. The middle term must be 2 × 11.98 × 0.02 = 11.98 × 0.04.
   - Step 3: The given middle term is 11.98 × X. So X = **0.04**.
   - Step 4: 0.04 = 0.2 × 0.2, which is option ঘ.
   - Check: the expression becomes (11.98 + 0.02)² = 12² = 144.

   **Why the other options are wrong**

   - (ক) ০.২: 11.98 × 0.2 is ten times too big for the middle term.
   - (খ) ১/০.২ = 5: far too big.
   - (গ) ০.২/১ = 0.2: same as option ক.

   **Remember for the exam**

   - (a + b)² = a² + 2ab + b² — the middle term is always 2 × first × second.
   - When numbers like 11.98 and 0.02 appear together, look for a round total (11.98 + 0.02 = 12).
   - Similar trick: 7.5 × 7.5 + 2.5 × 2.5 + 2 × 7.5 × 2.5 = (7.5 + 2.5)² = 100.
   - a² − 2ab + b² = (a − b)²; a² − b² = (a + b)(a − b).

   </details>

21. **'একটি ধনাত্মক সংখ্যা নির্ণয় কর যা ১৭ যোগ করলে, সংখ্যাটির বিপরীতের ৬০ গুণের সমান হয়'** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
   ক. ৩
   খ. ১০
   গ. ১৭
   ঘ. ২০

   answer: ক — ৩  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) ৩.** If the number is x, then x + 17 = 60 × (1/x). This gives x² + 17x − 60 = 0, i.e. (x + 20)(x − 3) = 0. The positive root is x = 3.

   **Step-by-step working**

   - Step 1: The *reciprocal* of x is 1/x. "60 times the reciprocal" is 60/x.
   - Step 2: x + 17 = 60/x. Multiply both sides by x: x² + 17x = 60.
   - Step 3: x² + 17x − 60 = 0.
   - Step 4: Find two numbers whose product is −60 and sum is 17: they are 20 and −3. So (x + 20)(x − 3) = 0.
   - Step 5: x = −20 or x = 3. The number must be positive, so x = **3**.
   - Check: 3 + 17 = 20 and 60 × (1/3) = 20. Correct.

   **Why the other options are wrong**

   - (খ) ১০: 10 + 17 = 27, but 60/10 = 6.
   - (গ) ১৭: 17 + 17 = 34, but 60/17 ≈ 3.5.
   - (ঘ) ২০: 20 is the size of the rejected root (−20); 20 + 17 = 37, but 60/20 = 3.

   **Remember for the exam**

   - Reciprocal of x = 1/x; reciprocal of a/b = b/a.
   - To factor x² + bx + c, find two numbers with product c and sum b.
   - Always reject a root that breaks the condition ("positive", "natural", "age").
   - MCQ shortcut: put each option into the equation; the first one that balances is the answer.

   </details>

22. **In a T-20 cricket match, the number of boundaries scored was twice the number of over boundaries by a team. The team took 22 single runs, no two or three runs and could not score from 38 deliveries. How many runs did the team score?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*, *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 496]]*  
   (a) 124  
   (b) 144  
   (c) 150  
   (d) 302

   answer: d — 302  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 302.** Let sixes = s, so fours = 2s. All 120 balls are used: 2s + s + 22 + 38 = 120, so s = 20 and fours = 40. Runs = 4 × 40 + 6 × 20 + 22 = 302.

   **Step-by-step working**

   - Step 1: A T-20 innings has 20 overs × 6 balls = **120 balls**.
   - Step 2: "Boundary" here means a four; "over boundary" means a six (the ball goes over the rope). Let sixes = s, then fours = 2s.
   - Step 3: Each ball gives one of: a four, a six, a single, or nothing (a *dot ball*). No twos or threes.
   - Step 4: Count the balls: 2s + s + 22 + 38 = 120 → 3s + 60 = 120 → s = 20.
   - Step 5: Fours = 40, sixes = 20.
   - Step 6: Runs = 40 × 4 + 20 × 6 + 22 × 1 = 160 + 120 + 22 = **302**.

   We assume no extras (wides, no-balls) and that the full 20 overs were played, as the question intends.

   **Why the other options are wrong**

   - (a) 124, (b) 144, (c) 150: these come from counting only some of the scoring shots, or from forgetting that the 120 balls fix the number of boundaries.

   **Remember for the exam**

   | Format | Overs | Balls per innings |
   |---|---|---|
   | T-20 | 20 | 120 |
   | ODI | 50 | 300 |
   | The Hundred | — | 100 |

   - Ball equation: fours + sixes + singles + twos + threes + dot balls = total balls.
   - Run equation: 4 × fours + 6 × sixes + 1 × singles + 2 × twos + 3 × threes = total runs.
   - Build the ball equation first; it gives the unknown count.

   </details>

23. **If \frac{x}{y} = \frac{1}{3}, then the value of (x^2 + y^2)/(x^2 - y^2) is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 10 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 891]*  
   (a) \frac{-10}{9}  
   (b) \frac{5}{4}  
   (c) -\frac{5}{4}  
   (d) -\frac{5}{3}

   answer: c — -\frac{5}{4}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) −5/4.** Since x/y = 1/3, take x = 1 and y = 3. Then (x² + y²)/(x² − y²) = (1 + 9)/(1 − 9) = 10/(−8) = −5/4.

   **Step-by-step working**

   - Step 1: x/y = 1/3 means y = 3x. Any pair in this ratio gives the same answer, so choose x = 1, y = 3.
   - Step 2: x² + y² = 1 + 9 = 10.
   - Step 3: x² − y² = 1 − 9 = −8.
   - Step 4: 10/(−8) = **−5/4**.

   General method: divide top and bottom by y². You get (x²/y² + 1)/(x²/y² − 1) = (1/9 + 1)/(1/9 − 1) = (10/9)/(−8/9) = −10/8 = −5/4.

   **Why the other options are wrong**

   - (a) −10/9: this is only the top part 10/9 with a wrong sign.
   - (b) 5/4: the sign is wrong; x² − y² is negative because y > x.
   - (d) −5/3: an arithmetic slip; the denominator is −8, not −6.

   **Remember for the exam**

   - If x/y = k, then (x² + y²)/(x² − y²) = (k² + 1)/(k² − 1).
   - And (x + y)/(x − y) = (k + 1)/(k − 1). Here (1/3 + 1)/(1/3 − 1) = −2.
   - *Componendo-dividendo*: if a/b = c/d, then (a + b)/(a − b) = (c + d)/(c − d).
   - Shortcut: plug in the smallest numbers that fit the ratio.

   </details>

24. **The total number obtained by a student in Physics, Chemistry and Mathematics together is 120 more than the marks obtained by him in Chemistry. What is the average mark obtained by him in Physics and Mathematics together?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 891]*  
   (a) 40  
   (b) 60  
   (c) 120  
   (d) Cannot be determined

   answer: b — 60  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 60.** P + C + M = C + 120, so P + M = 120. The average of Physics and Mathematics is 120 ÷ 2 = 60.

   **Step-by-step working**

   - Step 1: Let the marks be P (Physics), C (Chemistry) and M (Mathematics).
   - Step 2: The total of all three is 120 more than Chemistry: P + C + M = C + 120.
   - Step 3: Subtract C from both sides: P + M = 120.
   - Step 4: *Average* = sum ÷ number of items. So the average of P and M = 120 ÷ 2 = **60**.

   The Chemistry mark cancels out, so we do not need to know it.

   **Why the other options are wrong**

   - (a) 40: this is 120 ÷ 3, dividing by three subjects instead of two.
   - (c) 120: this is the total P + M, not the average.
   - (d) Cannot be determined: it can be found, because C cancels.

   **Remember for the exam**

   - Average = total ÷ count; total = average × count.
   - "Total is k more than one item" → the sum of the other items is k.
   - If one item is removed from a group, new total = old total − that item.
   - Before choosing "cannot be determined", check whether the unknown cancels.

   </details>

25. **দুটি ধনাত্মক সংখ্যার পার্থক্য ৬। এদের বর্গের পার্থক্য ১০৮। সংখ্যা দুইটির যোগফল কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ৬  
   খ. ১২  
   গ. ১৮  
   ঘ. ২৪

   answer: গ — ১৮  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) ১৮.** a² − b² = (a + b)(a − b). So 108 = (a + b) × 6, which gives a + b = 18.

   **Step-by-step working**

   - Step 1: Let the numbers be a and b, with a − b = 6 and a² − b² = 108.
   - Step 2: Use the identity a² − b² = (a + b)(a − b).
   - Step 3: 108 = (a + b) × 6.
   - Step 4: a + b = 108 ÷ 6 = **18**.
   - Check: a = 12, b = 6 → 12 − 6 = 6 and 144 − 36 = 108. Correct.

   **Why the other options are wrong**

   - (ক) ৬: this is the difference, not the sum.
   - (খ) ১২: this is the larger number, not the sum.
   - (ঘ) ২৪: 24 × 6 = 144, not 108.

   **Remember for the exam**

   - a² − b² = (a + b)(a − b).
   - Sum = (difference of squares) ÷ (difference).
   - Difference = (difference of squares) ÷ (sum).
   - Then a = (sum + difference)/2 and b = (sum − difference)/2.

   </details>

26. **The number 3 divides ‘a’ with a result of ‘b’ and a remainder of 2. The number 3 divides ‘b’ with a result of 2 and a remainder of 1. What is the value of ‘a’? [ ৩ দিয়ে ‘a’-কে ভাগ করলে ভাগফল হয় ‘b’ এবং ভাগশেষ ২। ৩ দিয়ে ‘b’-কে ভাগ করলে ভাগফল ২ এবং ভাগশেষ ১। ‘a’ এর মান কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 345]]*  
   (a) 13  
   (b) 17  
   (c) 23  
   (d) 21

   answer: c — 23  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 23.** Use dividend = divisor × quotient + remainder twice. First b = 3 × 2 + 1 = 7, then a = 3 × 7 + 2 = 23.

   **Step-by-step working**

   - Step 1: The *division rule*: Dividend = Divisor × Quotient + Remainder. (Dividend is the number being divided.)
   - Step 2: 3 divides b with quotient 2 and remainder 1: b = 3 × 2 + 1 = 7.
   - Step 3: 3 divides a with quotient b and remainder 2: a = 3 × 7 + 2 = **23**.
   - Check: 23 ÷ 3 = 7 remainder 2, and 7 ÷ 3 = 2 remainder 1. Correct.

   This is called *successive division*: the quotient of one division becomes the number divided in the next. To find the original number, work backwards from the last division.

   **Why the other options are wrong**

   - (a) 13: 13 ÷ 3 = 4 remainder 1 — the remainder must be 2.
   - (b) 17: 17 ÷ 3 = 5 remainder 2, but then 5 ÷ 3 = 1 remainder 2, not 2 remainder 1.
   - (d) 21: 21 ÷ 3 leaves remainder 0.

   **Remember for the exam**

   - Dividend = Divisor × Quotient + Remainder.
   - Remainder is always smaller than the divisor.
   - Successive division: start from the last quotient and work back upward.
   - Divisor = (Dividend − Remainder) ÷ Quotient.

   </details>

27. **3^{20}+3^{20}+3^{20}=?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) 3^{20}  
   (b) 9^{20}  
   (c) 9^{60}  
   (d) 3^{60}

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 3²¹ — none of the printed options is correct.** Adding the same number three times is the same as multiplying it by 3: 3²⁰ + 3²⁰ + 3²⁰ = 3 × 3²⁰ = 3¹ × 3²⁰ = 3²¹.

   **Step-by-step working**

   - Step 1: Three equal terms: 3²⁰ + 3²⁰ + 3²⁰ = 3 × 3²⁰.
   - Step 2: Write 3 as 3¹.
   - Step 3: Product rule for powers: aᵐ × aⁿ = aᵐ⁺ⁿ. So 3¹ × 3²⁰ = 3²¹.
   - Answer: **3²¹**. This value is not among the options, so the options seem to be from a different question.

   **Why each printed option is wrong**

   - (a) 3²⁰: this is only one of the three terms.
   - (b) 9²⁰ = 3⁴⁰: this would be 3²⁰ × 3²⁰, i.e. multiplying, not adding.
   - (c) 9⁶⁰ = 3¹²⁰: far too large.
   - (d) 3⁶⁰: this is 3²⁰ × 3²⁰ × 3²⁰ (multiplying three times), not adding.

   **Remember for the exam**

   - n copies of aᵏ added together = n × aᵏ. If n = a, the result is aᵏ⁺¹.
   - Examples: 2¹⁰ + 2¹⁰ = 2¹¹; 4⁵ + 4⁵ + 4⁵ + 4⁵ = 4⁶.
   - aᵐ × aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, aᵐ + aᵐ = 2aᵐ (powers do NOT add when you add terms).
   - 9ᵏ = (3²)ᵏ = 3²ᵏ.

   </details>

28. **x+y = 7, xy = 10, (x-y)^2 এর মান কত?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   **Ans:** 9

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 9.** (x − y)² = (x + y)² − 4xy = 7² − 4 × 10 = 49 − 40 = 9.

   **Step-by-step working**

   - Step 1: Use the identity (x − y)² = (x + y)² − 4xy.
   - Step 2: (x + y)² = 7² = 49.
   - Step 3: 4xy = 4 × 10 = 40.
   - Step 4: (x − y)² = 49 − 40 = **9**.
   - Check: x = 5, y = 2 → 5 + 2 = 7, 5 × 2 = 10, (5 − 2)² = 9. Correct.

   The identity comes from (x + y)² = x² + 2xy + y² and (x − y)² = x² − 2xy + y². Subtracting them gives (x + y)² − (x − y)² = 4xy.

   **Remember for the exam**

   | Known | Want | Use |
   |---|---|---|
   | x + y, xy | (x − y)² | (x + y)² − 4xy |
   | x − y, xy | (x + y)² | (x − y)² + 4xy |
   | x + y, xy | x² + y² | (x + y)² − 2xy |
   | x + y, x − y | xy | [(x + y)² − (x − y)²] ÷ 4 |

   - Here x² + y² = 49 − 20 = 29 and x − y = ±3.

   </details>

29. **32^{x+y} = 16^{x+y}, what is the value x?** *[Petrobangla; Assistant Engineer 16/12/2022 compact it 73 (ET: N/A)]*  
   (a) Y  
   (b) -y  
   (c) 2y  
   (d) \text{X}(2y+2)  
   **Ans: b**

   answer: b — -y  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) −y.** 32^(x+y) = 16^(x+y) means 2^(5(x+y)) = 2^(4(x+y)). So 5(x + y) = 4(x + y), which forces x + y = 0, i.e. x = −y.

   **Step-by-step working**

   - Step 1: Write both bases as powers of 2: 32 = 2⁵ and 16 = 2⁴.
   - Step 2: (2⁵)^(x+y) = (2⁴)^(x+y) → 2^(5(x+y)) = 2^(4(x+y)).
   - Step 3: Same base → equal powers: 5(x + y) = 4(x + y).
   - Step 4: 5(x + y) − 4(x + y) = 0 → x + y = 0 → x = **−y**.
   - Check: if x + y = 0, both sides are a⁰ = 1. Correct.

   Simple idea: two different bases (32 and 16) raised to the same power can be equal only when that power is 0, because then both become 1.

   **Why the other options are wrong**

   - (a) y: x + y = 2y, which is not 0 unless y = 0.
   - (c) 2y: x + y = 3y, not 0 in general.
   - (d) X(2y + 2): not a value of x at all; it still contains x.

   **Remember for the exam**

   - aⁿ = bⁿ with a ≠ b (both positive) ⇒ n = 0.
   - aᵐ = aⁿ (a > 0, a ≠ 1) ⇒ m = n.
   - Any non-zero number to the power 0 is 1.
   - (aᵐ)ⁿ = aᵐⁿ; powers of 2: 16 = 2⁴, 32 = 2⁵, 64 = 2⁶.

   </details>

30. **If \log_4(x)=12 then find \log_2(4/x)** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 73 (ET: N/A)]*  
   (a) 22  
   (b) 23  
   (c) 26  
   (d) 12  
   **Ans: a**

   answer: a — 22  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 22 — with a printing issue.** log₄x = 12 gives x = 4¹² = 2²⁴. Then log₂(x/4) = 24 − 2 = 22. As printed, log₂(4/x) = 2 − 24 = −22, which is not an option, so the question clearly intends x/4.

   **Step-by-step working**

   - Step 1: Definition of log: log₄x = 12 means x = 4¹².
   - Step 2: 4 = 2², so x = (2²)¹² = 2²⁴.
   - Step 3: log₂x = 24 and log₂4 = 2.
   - Step 4: Quotient rule: log₂(x/4) = log₂x − log₂4 = 24 − 2 = **22**.
   - Step 5: For the printed 4/x: log₂(4/x) = 2 − 24 = −22. The minus sign is missing from all options, so option (a) matches the intended expression x/4.

   Another quick fact: log₂x = 2 × log₄x, because changing the base from 4 to 2 doubles the log (log₂x = log₄x × log₂4).

   **Why the other options are wrong**

   - (b) 23: this would be log₂(x/2).
   - (c) 26: this would be log₂(4x) = 24 + 2.
   - (d) 12: this is log₄x itself, not the log in base 2.

   **Remember for the exam**

   | Rule | Formula |
   |---|---|
   | Definition | logₐ N = k ⇔ aᵏ = N |
   | Quotient | log(M/N) = log M − log N |
   | Reciprocal | log(1/M) = −log M |
   | Change of base | logₐ M = log_b M ÷ log_b a |
   | Base squared | log_{a²} M = ½·logₐ M |

   - So log₂(4/x) and log₂(x/4) differ only in sign.

   </details>

31. **2^{30}+2^{30}+2^{30}+2^{30}= কত?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 74 (ET: N/A)]*  
   ক) 2^{120}  
   খ) 8^{30}  
   গ) 2^{32}  
   ঘ) 8^{120}  
   **Ans: গ**

   answer: গ — 2^{32}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) $2^{32}$.** Adding the same number four times is the same as multiplying it by 4, and 4 is $2^2$.

   **Working**

   - Step 1: $2^{30}+2^{30}+2^{30}+2^{30} = 4 \times 2^{30}$
   - Step 2: Write 4 as a power of 2: $4 = 2^2$
   - Step 3: Same base, so add the powers: $2^2 \times 2^{30} = 2^{2+30} = 2^{32}$

   This uses the *product rule of exponents*: when the base is the same, $a^m \times a^n = a^{m+n}$.

   **Why the other options are wrong**

   - (ক) $2^{120}$: this adds the powers ($30 \times 4$). Adding numbers never multiplies their powers.
   - (খ) $8^{30} = 2^{90}$: far too big.
   - (ঘ) $8^{120} = 2^{360}$: far too big.

   **Remember for the exam**

   | Expression | Value |
   |---|---|
   | $a^m \times a^n$ | $a^{m+n}$ |
   | $a^m \div a^n$ | $a^{m-n}$ |
   | $(a^m)^n$ | $a^{mn}$ |
   | $2^n + 2^n$ | $2^{n+1}$ |
   | $3^n + 3^n + 3^n$ | $3^{n+1}$ |
   | $k$ copies of $k^n$ added | $k^{n+1}$ |

   </details>

32. **Given, x is a real number. What is the minimim value of x^2-4x+5?** *[RPGCL Assistant Engineer 2022 compact it 37 (ET: MIST)]*  
   **Ans:** 1

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 1.** Write $x^2-4x+5$ as $(x-2)^2+1$. A square is never negative, so the smallest value is $0+1 = 1$, reached at $x = 2$.

   **Working (completing the square)**

   - Step 1: Take half of the $x$-coefficient: half of $-4$ is $-2$. Its square is 4.
   - Step 2: $x^2-4x+5 = (x^2-4x+4) + 1 = (x-2)^2 + 1$
   - Step 3: $(x-2)^2 \ge 0$ for every real $x$, and it equals 0 when $x = 2$.
   - Step 4: So the minimum of the whole expression is $0 + 1 = 1$.

   **Quick check with the vertex formula:** for $ax^2+bx+c$ with $a>0$, the lowest point is at $x = -\frac{b}{2a} = \frac{4}{2} = 2$. Then $f(2) = 4 - 8 + 5 = 1$. Same answer.

   **Remember for the exam**

   - $ax^2+bx+c$ with $a>0$ opens upward and has a **minimum**; with $a<0$ it opens downward and has a **maximum**.
   - The turning point (vertex) is at $x = -\frac{b}{2a}$.
   - Minimum (or maximum) value $= c - \frac{b^2}{4a} = \frac{4ac-b^2}{4a}$. Here $\frac{20-16}{4} = 1$.
   - If the minimum is above 0, the graph never touches the x-axis, so the equation $x^2-4x+5=0$ has no real roots (discriminant $16-20 = -4 < 0$).

   </details>

33. **\sqrt{-4} \times \sqrt{-4} = কত?** *[BTRC Assistant Director (Technical) 2022 compact it 65 (ET: MIST)]*  
   উত্তর: -4

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: $-4$.** First write each root with $i$: $\sqrt{-4} = 2i$. Then $2i \times 2i = 4i^2 = -4$.

   **Working**

   - Step 1: $\sqrt{-4} = \sqrt{4}\cdot\sqrt{-1} = 2i$, where $i$ is the *imaginary unit*, the number with $i^2 = -1$.
   - Step 2: $\sqrt{-4}\times\sqrt{-4} = 2i \times 2i = 4i^2$
   - Step 3: $4i^2 = 4 \times (-1) = -4$

   **The common trap:** many students write $\sqrt{-4}\times\sqrt{-4} = \sqrt{(-4)(-4)} = \sqrt{16} = 4$. This is **wrong**. The rule $\sqrt{a}\sqrt{b} = \sqrt{ab}$ works only when $a$ and $b$ are not both negative. If you used it here you would also "prove" $i^2 = \sqrt{-1}\sqrt{-1} = \sqrt{1} = 1$, which is false.

   So always pull out $i$ **first**, then multiply.

   **Remember for the exam**

   | Power | Value |
   |---|---|
   | $i$ | $\sqrt{-1}$ |
   | $i^2$ | $-1$ |
   | $i^3$ | $-i$ |
   | $i^4$ | $1$ |

   - Powers of $i$ repeat every 4: $i^n$ depends only on the remainder of $n \div 4$.
   - $\sqrt{-a}\times\sqrt{-b} = -\sqrt{ab}$ for positive $a, b$ (for example $\sqrt{-2}\sqrt{-8} = -4$).
   - $\sqrt{-a}\times\sqrt{b} = i\sqrt{ab}$ is fine, because only one number is negative.

   </details>

34. **The function f(x)=x+\cos x is ______ ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) Always increasing  
   (খ) always decreasing  
   (গ) Increasing for a certain range of x  
   (ঘ) none of these

   answer: ক — Always increasing  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Always increasing.** The derivative $f'(x) = 1 - \sin x$ is never negative, so the function never goes down.

   **Why it is right**

   A function is *increasing* where its slope (its derivative) is positive, and *decreasing* where the slope is negative.

   - Step 1: $f(x) = x + \cos x$, so $f'(x) = 1 - \sin x$.
   - Step 2: $\sin x$ always lies between $-1$ and $1$. So $1 - \sin x$ lies between $0$ and $2$.
   - Step 3: $f'(x) \ge 0$ for every $x$. It becomes exactly 0 only at single isolated points ($x = \frac{\pi}{2}, \frac{5\pi}{2}, \dots$), where the graph just flattens for an instant and then keeps rising.

   A slope that is zero only at separate points does not break the increase, so $f$ is increasing on the whole real line.

   **Why the other options are wrong**

   - (খ) Always decreasing: that needs $f'(x) \le 0$, but $f'(0) = 1 > 0$.
   - (গ) Increasing only for a certain range: the slope is never negative anywhere, so there is no range where it falls.
   - (ঘ) None of these: (ক) is correct.

   **Remember for the exam**

   - $f'(x) > 0$ → increasing; $f'(x) < 0$ → decreasing; $f'(x) = 0$ → stationary point.
   - $f(x) = x - \sin x$ and $f(x) = 2x + \cos x$ are also always increasing (same reasoning).
   - $f(x) = e^x$ and $f(x) = x^3$ are always increasing; $f(x) = e^{-x}$ is always decreasing.
   - $f(x) = x^2$ decreases for $x<0$ and increases for $x>0$.

   </details>

35. **If 6\sin^{-1}(x^2-6x+8.5) = \pi, then the value of x is ______ ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) 1  
   (খ) 2  
   (গ) 3  
   (ঘ) 5

   answer: খ — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 2.** The equation gives $\sin^{-1}(x^2-6x+8.5) = \frac{\pi}{6}$, so $x^2-6x+8.5 = \frac{1}{2}$. This gives $x = 2$ or $x = 4$, and only 2 is printed.

   **Working**

   - Step 1: Divide both sides by 6: $\sin^{-1}(x^2-6x+8.5) = \frac{\pi}{6}$
   - Step 2: Take sine of both sides: $x^2-6x+8.5 = \sin\frac{\pi}{6} = \frac{1}{2}$
   - Step 3: $x^2-6x+8 = 0 \Rightarrow (x-2)(x-4) = 0$
   - Step 4: $x = 2$ or $x = 4$

   Check $x = 2$: $4 - 12 + 8.5 = 0.5$, and $\sin^{-1}(0.5) = \frac{\pi}{6}$, so $6 \times \frac{\pi}{6} = \pi$. Correct.

   **Why the other options are wrong**

   - (ক) 1 and (ঘ) 5: the inside becomes $1 - 6 + 8.5 = 3.5$. That is outside $[-1, 1]$, so $\sin^{-1}$ is not even defined.
   - (গ) 3: the inside becomes $9 - 18 + 8.5 = -0.5$, giving $\sin^{-1}(-0.5) = -\frac{\pi}{6}$ and $6 \times (-\frac{\pi}{6}) = -\pi$, not $\pi$.

   **Remember for the exam**

   - $\sin^{-1} x$ is defined only for $-1 \le x \le 1$; its principal value lies in $[-\frac{\pi}{2}, \frac{\pi}{2}]$.
   - $\cos^{-1} x$: domain $[-1, 1]$, range $[0, \pi]$. $\tan^{-1} x$: any real $x$, range $(-\frac{\pi}{2}, \frac{\pi}{2})$.
   - Values to know: $\sin\frac{\pi}{6} = \frac{1}{2}$, $\sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}$, $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, $\sin\frac{\pi}{2} = 1$.
   - Shortcut in MCQs: put each option into the equation; reject any that makes the inside of $\sin^{-1}$ bigger than 1.

   </details>

36. **If \log_4 x = 12, then \log_2 \frac{x}{4} = ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) 11  
   (খ) 22  
   (গ) 44  
   (ঘ) 2

   answer: খ — 22  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 22.** From $\log_4 x = 12$ we get $x = 4^{12} = 2^{24}$. Then $\log_2\frac{x}{4} = \log_2 2^{24} - \log_2 2^2 = 24 - 2 = 22$.

   **Working**

   - Step 1: A logarithm is the power you need. $\log_4 x = 12$ means $x = 4^{12}$.
   - Step 2: Change to base 2: $4^{12} = (2^2)^{12} = 2^{24}$.
   - Step 3: $\log_2\frac{x}{4} = \log_2 x - \log_2 4 = 24 - 2 = 22$.

   **Other way (change of base):** $\log_2 x = \log_2 4 \times \log_4 x = 2 \times 12 = 24$. Then subtract $\log_2 4 = 2$.

   **Why the other options are wrong**

   - (ক) 11: this is $12 - 1$; it forgets that $\log_2 x$ is double $\log_4 x$.
   - (গ) 44: this doubles $22$ by mistake.
   - (ঘ) 2: this is only $\log_2 4$.

   **Remember for the exam**

   - $\log_b(MN) = \log_b M + \log_b N$; $\log_b\frac{M}{N} = \log_b M - \log_b N$; $\log_b M^k = k\log_b M$.
   - Change of base: $\log_b M = \frac{\log_a M}{\log_a b}$, so $\log_4 x = \frac{\log_2 x}{2}$.
   - $\log_{b^k} M = \frac{1}{k}\log_b M$.
   - $\log_b b = 1$, $\log_b 1 = 0$, $b^{\log_b M} = M$.

   </details>

37. **Value for k, for which A = \begin{bmatrix} k & 8 \\ 4 & 2k \end{bmatrix} is a singular matrix is---?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) -4  
   (খ) 4  
   (গ) +4  
   (ঘ) 0

   answer: গ — +4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) +4 (the full answer is $k = \pm 4$).** A matrix is *singular* when its determinant is 0. Here $2k^2 - 32 = 0$, so $k = \pm 4$.

   **Working**

   - Step 1: For $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the determinant is $ad - bc$.
   - Step 2: $\det A = k \times 2k - 8 \times 4 = 2k^2 - 32$
   - Step 3: Singular means $\det A = 0$: $2k^2 = 32 \Rightarrow k^2 = 16 \Rightarrow k = \pm 4$

   Check $k = 4$: $\begin{bmatrix} 4 & 8 \\ 4 & 8 \end{bmatrix}$ has two equal rows, so its determinant is 0. Check $k = -4$: $(-4)(-8) - 32 = 0$. Both work.

   **Note on the options:** this question is printed badly. (খ) 4 and (গ) +4 are the same number, and the original paper (it also appears in the CBSE Class 12 sample paper) had "±4" as an option. The key here marks (গ); in the exam pick the "±4" option if it is shown.

   **Why the other options fall short**

   - (ক) −4: it works, but it is only half the answer.
   - (ঘ) 0: $\det A = -32 \ne 0$, so the matrix is not singular.

   **Remember for the exam**

   - Singular matrix: $\det = 0$, has **no inverse**. Non-singular: $\det \ne 0$, inverse exists.
   - $A^{-1} = \frac{1}{\det A}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ for a $2\times 2$ matrix.
   - A matrix with two equal rows (or columns), or a full row of zeros, is always singular.
   - $\det(AB) = \det A \cdot \det B$; $\det(kA) = k^n \det A$ for an $n\times n$ matrix.

   </details>

38. **A fraction becomes 1/3 when 1 is subtracted from the numerator and it becomes 1/4 when 8 is added to its denominator. Find the fraction.** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) 5/12  
   (খ) 3/32  
   (গ) 12/5  
   (ঘ) 8

   answer: ক — 5/12  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 5/12.** Let the fraction be $\frac{n}{d}$. The two conditions give $d = 3n - 3$ and $d = 4n - 8$, so $n = 5$ and $d = 12$.

   **Working**

   - Step 1: "1 subtracted from the numerator gives $\frac{1}{3}$": $\frac{n-1}{d} = \frac{1}{3} \Rightarrow d = 3n - 3$
   - Step 2: "8 added to the denominator gives $\frac{1}{4}$": $\frac{n}{d+8} = \frac{1}{4} \Rightarrow d + 8 = 4n \Rightarrow d = 4n - 8$
   - Step 3: Set them equal: $3n - 3 = 4n - 8 \Rightarrow n = 5$
   - Step 4: $d = 3(5) - 3 = 12$, so the fraction is $\frac{5}{12}$.

   Check: $\frac{5-1}{12} = \frac{4}{12} = \frac{1}{3}$ and $\frac{5}{12+8} = \frac{5}{20} = \frac{1}{4}$. Both correct.

   **Why the other options are wrong**

   - (খ) 3/32: $\frac{2}{32} = \frac{1}{16}$, not $\frac{1}{3}$.
   - (গ) 12/5: $\frac{11}{5}$, not $\frac{1}{3}$.
   - (ঘ) 8: not a fraction of the required form, and $\frac{7}{1} \ne \frac{1}{3}$.

   **Remember for the exam**

   - Turn each sentence into one equation, then solve the pair by substitution or elimination.
   - Fastest MCQ method: test each option against **both** conditions; only one will pass.
   - "Numerator" is the top number, "denominator" is the bottom number.

   </details>

39. **The scalar product of 5\hat{i}+\hat{j}-3\hat{k} and 3\hat{i}-4\hat{j}+7\hat{k} is ______ ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) 10  
   (খ) -10  
   (গ) 15  
   (ঘ) -15

   answer: খ — -10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) −10.** The scalar (dot) product multiplies matching components and adds them: $5(3) + 1(-4) + (-3)(7) = 15 - 4 - 21 = -10$.

   **Why it is right**

   For $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ and $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$:

   $$\vec{a}\cdot\vec{b} = a_1b_1 + a_2b_2 + a_3b_3$$

   This works because $\hat{i}\cdot\hat{i} = \hat{j}\cdot\hat{j} = \hat{k}\cdot\hat{k} = 1$ and the mixed products like $\hat{i}\cdot\hat{j}$ are 0 (the axes are at right angles).

   | Component | $\vec a$ | $\vec b$ | Product |
   |---|---|---|---|
   | $\hat i$ | 5 | 3 | 15 |
   | $\hat j$ | 1 | −4 | −4 |
   | $\hat k$ | −3 | 7 | −21 |
   | **Sum** | | | **−10** |

   **Why the other options are wrong**

   - (ক) 10: sign mistake.
   - (গ) 15: only the $\hat{i}$ part.
   - (ঘ) −15: arithmetic slip.

   **Remember for the exam**

   - The dot product is a **number** (scalar); the cross product is a **vector**.
   - $\vec{a}\cdot\vec{b} = |\vec a||\vec b|\cos\theta$. A negative result means the angle between them is obtuse (more than 90°).
   - $\vec a\cdot\vec b = 0$ means the vectors are perpendicular.
   - $\vec a\cdot\vec a = |\vec a|^2$.

   </details>

40. **If 5x+4y=22, 3x+3y-21, what is the value of x and y?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) x=2, y=3  
   b) x=2, y=-4  
   c) x=3, y=7  
   d) x=2, y=-3

   answer: a — x=2, y=3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) x = 2, y = 3.** It is the only option that satisfies the first equation $5x + 4y = 22$, and it also fits the second equation in its likely original form $3x + 3y = 15$.

   **Note on the printed question:** the second equation is printed as "3x+3y-21", which is not a proper equation. If you read it as $3x + 3y = 21$, the pair solves to $x = -6, y = 13$, which is not among the options. So the paper most likely had $3x + 3y = 15$ (that is, $x + y = 5$), and then (a) is exactly right.

   **Working (with $3x + 3y = 15$)**

   - Step 1: Divide the second equation by 3: $x + y = 5$, so $y = 5 - x$.
   - Step 2: Substitute into the first: $5x + 4(5 - x) = 22 \Rightarrow x + 20 = 22 \Rightarrow x = 2$
   - Step 3: $y = 5 - 2 = 3$

   **Checking every option in $5x + 4y = 22$**

   | Option | $5x + 4y$ | Fits? |
   |---|---|---|
   | (a) 2, 3 | 10 + 12 = 22 | yes |
   | (b) 2, −4 | 10 − 16 = −6 | no |
   | (c) 3, 7 | 15 + 28 = 43 | no |
   | (d) 2, −3 | 10 − 12 = −2 | no |

   **Remember for the exam**

   - Substitution: make one variable the subject, put it into the other equation.
   - Elimination: multiply the equations so one variable has the same coefficient, then add or subtract.
   - In an MCQ, plugging options into the equations is often the fastest and safest method.

   </details>

41. **If 3x+5y =14 and x-y = 6 then what is the average of x and y?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) 1  
   b) 1.25  
   c) 2  
   d) 2.5

   answer: d — 2.5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 2.5.** Solving gives $x = 5.5$ and $y = -0.5$, so the average is $\frac{5.5 + (-0.5)}{2} = \frac{5}{2} = 2.5$.

   **Working (substitution)**

   - Step 1: From $x - y = 6$: $x = y + 6$
   - Step 2: Put it into $3x + 5y = 14$: $3(y + 6) + 5y = 14 \Rightarrow 8y + 18 = 14 \Rightarrow y = -\frac{1}{2}$
   - Step 3: $x = -\frac{1}{2} + 6 = \frac{11}{2} = 5.5$
   - Step 4: Average $= \frac{x + y}{2} = \frac{5.5 - 0.5}{2} = 2.5$

   Check: $3(5.5) + 5(-0.5) = 16.5 - 2.5 = 14$ and $5.5 - (-0.5) = 6$. Both correct.

   **Why the other options are wrong**

   - (a) 1, (b) 1.25 and (c) 2: none of them equals $\frac{x+y}{2} = \frac{5}{2}$. They come from sign slips while solving for $y$.

   **Remember for the exam**

   - "Average of $x$ and $y$" means $\frac{x + y}{2}$, so you only need $x + y$.
   - Shortcut: write $3x + 5y = 4(x + y) - (x - y)$. Then $14 = 4(x + y) - 6 \Rightarrow x + y = 5$, average $= 2.5$. No need to find $x$ and $y$ separately.
   - Look for such combinations whenever a question asks for $x + y$, $x - y$ or an average instead of $x$ and $y$.

   </details>

42. **If a = \sqrt{3} + \sqrt{2} then value of a^3 + \frac{1}{a^3} = ?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) 10\sqrt{3}  
   b) 12\sqrt{3}  
   c) 12\sqrt{3}  
   d) 18\sqrt{3}

   answer: d — 18\sqrt{3}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) $18\sqrt{3}$.** Since $\frac{1}{a} = \sqrt{3} - \sqrt{2}$, we get $a + \frac{1}{a} = 2\sqrt{3}$. Then $a^3 + \frac{1}{a^3} = (2\sqrt3)^3 - 3(2\sqrt3) = 24\sqrt3 - 6\sqrt3 = 18\sqrt3$.

   **Working**

   - Step 1: Find $\frac{1}{a}$ by *rationalising* (multiplying top and bottom by the conjugate $\sqrt3 - \sqrt2$):
     $\frac{1}{\sqrt3 + \sqrt2} = \frac{\sqrt3 - \sqrt2}{(\sqrt3)^2 - (\sqrt2)^2} = \frac{\sqrt3 - \sqrt2}{3 - 2} = \sqrt3 - \sqrt2$
   - Step 2: $a + \frac{1}{a} = (\sqrt3 + \sqrt2) + (\sqrt3 - \sqrt2) = 2\sqrt3$
   - Step 3: Use the identity $a^3 + \frac{1}{a^3} = \left(a + \frac{1}{a}\right)^3 - 3\left(a + \frac{1}{a}\right)$
   - Step 4: $(2\sqrt3)^3 = 8 \times 3\sqrt3 = 24\sqrt3$, and $3 \times 2\sqrt3 = 6\sqrt3$
   - Step 5: $24\sqrt3 - 6\sqrt3 = 18\sqrt3$

   Direct check: $a^3 = 9\sqrt3 + 11\sqrt2$ and $\frac{1}{a^3} = 9\sqrt3 - 11\sqrt2$; their sum is $18\sqrt3$.

   **Why the other options are wrong**

   - (b)/(c) $12\sqrt3$: you get this if you subtract $6p$ instead of $3p$ ($24\sqrt3 - 12\sqrt3$). (b) and (c) are printed the same.
   - (a) $10\sqrt3$: does not come from any correct step.

   **Remember for the exam**

   | If $a + \frac1a = p$ | Then |
   |---|---|
   | $a^2 + \frac{1}{a^2}$ | $p^2 - 2$ |
   | $a^3 + \frac{1}{a^3}$ | $p^3 - 3p$ |
   | If $a - \frac1a = q$: $a^3 - \frac{1}{a^3}$ | $q^3 + 3q$ |

   - $(\sqrt3 + \sqrt2)(\sqrt3 - \sqrt2) = 1$, so each is the reciprocal of the other. The same holds for $\sqrt{n+1} \pm \sqrt{n}$ and for $2 \pm \sqrt3$.

   </details>

43. **Factorize a^3 - 7a - 6** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) (a + 1) (a - 2) (a - 3)  
   b) (a - 1) (-2) (a - 3)

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options.** $a^3 - 7a - 6 = (a+1)(a+2)(a-3)$. Option (a) has $(a-2)$ where it should have $(a+2)$, and option (b) is garbled.

   **Working (factor theorem)**

   The *factor theorem* says: if putting $a = k$ makes a polynomial 0, then $(a - k)$ is a factor.

   - Step 1: Try small numbers. $a = -1$: $(-1)^3 - 7(-1) - 6 = -1 + 7 - 6 = 0$. So $(a + 1)$ is a factor.
   - Step 2: Split the expression to take out $(a+1)$:
     $a^3 - 7a - 6 = a^3 + a^2 - a^2 - a - 6a - 6 = a^2(a+1) - a(a+1) - 6(a+1) = (a+1)(a^2 - a - 6)$
   - Step 3: Factor the quadratic: two numbers with product $-6$ and sum $-1$ are $-3$ and $+2$. So $a^2 - a - 6 = (a - 3)(a + 2)$.
   - Step 4: $a^3 - 7a - 6 = (a+1)(a+2)(a-3)$

   Check by roots: $a = -2$ gives $-8 + 14 - 6 = 0$, and $a = 3$ gives $27 - 21 - 6 = 0$. All three roots work.

   **Why the printed options are wrong**

   - (a) $(a+1)(a-2)(a-3)$ multiplies out to $a^3 - 4a^2 + a + 6$, not $a^3 - 7a - 6$. (Test: $a = 2$ makes (a) zero, but the original gives $8 - 14 - 6 = -12$.)
   - (b) "(a − 1)(−2)(a − 3)" is a misprint; also $a = 1$ gives $1 - 7 - 6 = -12 \ne 0$, so $(a-1)$ is not a factor.

   **Remember for the exam**

   - For a cubic with leading coefficient 1, try divisors of the constant term ($\pm1, \pm2, \pm3, \pm6$ here).
   - The product of the three roots of $a^3 + pa^2 + qa + r$ is $-r$: here $(-1)(-2)(3) = 6 = -(-6)$. A quick check of any answer.
   - No $a^2$ term means the roots add to 0: $-1 - 2 + 3 = 0$.

   </details>

44. **x+y=5, x+4y=4, what is the value of 4x² + 20xy + 16y²?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*  
   a. 60  
   b. 40  
   c. 20  
   d. 80

   answer: d — 80  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 80.** The expression factors as $4(x+y)(x+4y)$, so its value is $4 \times 5 \times 4 = 80$.

   **Working**

   - Step 1: Take out the common factor 4: $4x^2 + 20xy + 16y^2 = 4(x^2 + 5xy + 4y^2)$
   - Step 2: Factor the bracket. We need two numbers with sum 5 and product 4: they are 1 and 4. So $x^2 + 5xy + 4y^2 = (x + y)(x + 4y)$.
   - Step 3: Put in the given values: $4 \times (x+y) \times (x+4y) = 4 \times 5 \times 4 = 80$

   You do not need to find $x$ and $y$ at all. (If you do: $x = \frac{16}{3}$, $y = -\frac{1}{3}$, and the expression still gives 80.)

   **Why the other options are wrong**

   - (a) 60, (b) 40, (c) 20: these come from dropping the factor 4 ($5 \times 4 = 20$) or from multiplying by 2 or 3 instead of 4.

   **Remember for the exam**

   - When the question gives values of expressions like $x + y$ and $x + 4y$, try to **factor** the target so it is built from those same pieces.
   - $x^2 + (a+b)xy + aby^2 = (x + ay)(x + by)$.
   - Common ones: $x^2 - y^2 = (x+y)(x-y)$; $x^2 + 2xy + y^2 = (x+y)^2$.

   </details>

45. **If a² - b² = 20, a+b= 5, What is the value of a-b?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*  
   a. 3  
   b. 15  
   c. 5  
   d. 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 4.** By the difference of squares, $a^2 - b^2 = (a+b)(a-b)$, so $20 = 5(a-b)$ and $a - b = 4$.

   **Working**

   - Step 1: $a^2 - b^2 = (a + b)(a - b)$
   - Step 2: $20 = 5 \times (a - b)$
   - Step 3: $a - b = \frac{20}{5} = 4$

   Check: $a + b = 5$ and $a - b = 4$ give $a = 4.5$, $b = 0.5$. Then $a^2 - b^2 = 20.25 - 0.25 = 20$. Correct.

   **Why the other options are wrong**

   - (a) 3: $5 \times 3 = 15$, not 20.
   - (b) 15: this is $20 - 5$, subtraction instead of division.
   - (c) 5: this is just $a + b$ again.

   **Remember for the exam**

   - $a^2 - b^2 = (a+b)(a-b)$
   - $(a+b)^2 = (a-b)^2 + 4ab$ and $(a-b)^2 = (a+b)^2 - 4ab$
   - $a^2 + b^2 = \frac{(a+b)^2 + (a-b)^2}{2}$
   - $ab = \frac{(a+b)^2 - (a-b)^2}{4}$

   </details>

46. **What is the value of a, if 3x² + ax + a + 3 is divisible by x+2?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 12  
   b. 13  
   c. 14  
   d. 15

   answer: d — 15  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 15.** If a polynomial is divisible by $x + 2$, then putting $x = -2$ must give 0. That gives $15 - a = 0$, so $a = 15$.

   **Why it is right**

   The *factor theorem* says $(x - k)$ divides $f(x)$ exactly when $f(k) = 0$. Here $x + 2 = x - (-2)$, so $k = -2$.

   - Step 1: $f(x) = 3x^2 + ax + a + 3$
   - Step 2: $f(-2) = 3(4) + a(-2) + a + 3 = 12 - 2a + a + 3 = 15 - a$
   - Step 3: $15 - a = 0 \Rightarrow a = 15$

   Check: $3x^2 + 15x + 18 = 3(x^2 + 5x + 6) = 3(x+2)(x+3)$. It really has $(x+2)$ as a factor.

   **Why the other options are wrong**

   - (a) 12: $f(-2) = 3 \ne 0$.
   - (b) 13: $f(-2) = 2 \ne 0$.
   - (c) 14: $f(-2) = 1 \ne 0$.

   **Remember for the exam**

   - *Remainder theorem*: when $f(x)$ is divided by $(x - k)$, the remainder is $f(k)$.
   - *Factor theorem*: remainder 0 means $(x - k)$ is a factor.
   - Divisor $x + 2$ → put $x = -2$; divisor $2x - 1$ → put $x = \frac{1}{2}$.
   - Sum of coefficients $= f(1)$, so $(x - 1)$ is a factor when the coefficients add to 0.

   </details>

47. **A vegetable cart sells a potato for $0.24 and a tomato for $0.76. Fred bought 12 vegetables in total. He only bought potatoes and tomatoes. If Fred paid $ 6.52 total, how many potatoes did he buy?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 2  
   b. 7  
   c. 5  
   d. 8

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 5.** Let Fred buy $p$ potatoes and $12 - p$ tomatoes. Then $0.24p + 0.76(12 - p) = 6.52$, which gives $p = 5$.

   **Working**

   - Step 1: Total cost $= 0.24p + 0.76(12 - p) = 6.52$
   - Step 2: $0.24p + 9.12 - 0.76p = 6.52$
   - Step 3: $-0.52p = 6.52 - 9.12 = -2.60$
   - Step 4: $p = \frac{2.60}{0.52} = 5$

   Check: 5 potatoes cost $5 \times 0.24 = \$1.20$; 7 tomatoes cost $7 \times 0.76 = \$5.32$. Total $= \$6.52$. Correct.

   **Quick "all tomatoes" method:** if all 12 were tomatoes the bill would be $12 \times 0.76 = \$9.12$. The real bill is $\$2.60$ less. Each potato instead of a tomato saves $0.76 - 0.24 = \$0.52$. So potatoes $= 2.60 \div 0.52 = 5$.

   **Why the other options are wrong**

   - (a) 2: cost $= 0.48 + 7.60 = \$8.08$.
   - (b) 7: cost $= 1.68 + 3.80 = \$5.48$.
   - (d) 8: cost $= 1.92 + 3.04 = \$4.96$.

   **Remember for the exam**

   - Two items, total count and total cost known → one unknown is enough: call one count $p$ and the other (total − $p$).
   - The "assume all of one kind" trick (like the chickens-and-rabbits puzzle) solves these in one line.

   </details>

48. **The factors of 4x⁴ + 1 is-** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. (2x² + 2x + 1) (2x² + 3x - 1)  
   b. (2x² + 3x + 1)(2x² + 3x - 1)  
   c. (2x² + 3x + 1) (2x² - 3x + 1)  
   d. (2x² + 3x + 1) (2x² - 2x + 1)

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options.** $4x^4 + 1 = (2x^2 + 2x + 1)(2x^2 - 2x + 1)$. Option (d) is the closest, but its first factor has $3x$ instead of $2x$.

   **Working (add and subtract to make a difference of squares)**

   - Step 1: $4x^4 + 1 = (2x^2)^2 + 1^2$
   - Step 2: To complete the square we need the middle term $2 \times 2x^2 \times 1 = 4x^2$. Add and subtract it:
     $4x^4 + 1 = (4x^4 + 4x^2 + 1) - 4x^2 = (2x^2 + 1)^2 - (2x)^2$
   - Step 3: Use $A^2 - B^2 = (A + B)(A - B)$ with $A = 2x^2 + 1$ and $B = 2x$:
     $= (2x^2 + 2x + 1)(2x^2 - 2x + 1)$

   **Why the printed options are wrong** (each multiplies out to something else)

   | Option | Expands to |
   |---|---|
   | (a) | $4x^4 + 10x^3 + 6x^2 + x - 1$ |
   | (b) | $4x^4 + 12x^3 + 9x^2 - 1$ |
   | (c) | $4x^4 - 5x^2 + 1$ |
   | (d) | $4x^4 + 2x^3 - 2x^2 + x + 1$ |

   Quick test: put $x = 1$. The original gives $4 + 1 = 5$. The correct factors give $5 \times 1 = 5$. Option (d) gives $6 \times 1 = 6$, so it is wrong.

   **Remember for the exam**

   - *Sophie Germain identity*: $a^4 + 4b^4 = (a^2 + 2b^2 + 2ab)(a^2 + 2b^2 - 2ab)$. Here $a = 1$, $b = x$.
   - Same trick: $x^4 + 4 = (x^2 + 2x + 2)(x^2 - 2x + 2)$; $x^4 + x^2 + 1 = (x^2 + x + 1)(x^2 - x + 1)$.
   - To check any factor option fast, substitute an easy value like $x = 1$ into both sides.

   </details>

49. **A leading library charges c cents for the first week that a book is loaned and f cents for each day over one week. What is the cost for taking out a book for days, where d is greater than 7?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) C+f(d-7)  
   b) C+fd  
   c) cd  
   d) Cd+f

   answer: a — C+f(d-7)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) c + f(d − 7).** The first 7 days cost a flat $c$ cents. Every day after day 7 costs $f$ cents, and there are $d - 7$ such days.

   (The question means "for $d$ days"; the letter $d$ is missing in print, and "C" in the options is the same $c$.)

   **Working**

   - Step 1: First week (days 1 to 7): cost $= c$
   - Step 2: Extra days $= d - 7$ (since $d > 7$)
   - Step 3: Cost of extra days $= f \times (d - 7)$
   - Step 4: Total $= c + f(d - 7)$

   Example: $c = 100$, $f = 10$, $d = 10$. First week 100, then 3 extra days × 10 = 30. Total 130. Formula: $100 + 10(10 - 7) = 130$. Correct.

   **Why the other options are wrong**

   - (b) $c + fd$: charges $f$ for **all** $d$ days, including the first 7 that are already paid by $c$.
   - (c) $cd$: treats $c$ as a daily rate, but $c$ is for the whole first week.
   - (d) $cd + f$: same mistake as (c), plus one extra day.

   **Remember for the exam**

   - "Flat charge for the first $k$ units, then $r$ per extra unit" → cost $= \text{flat} + r(n - k)$ for $n > k$.
   - Taxi fare, phone bill and parking fee questions use the same pattern.
   - Always test your formula with small made-up numbers.

   </details>

50. **The product of two positive numbers is p. If each of the numbers is increased by 2, the new product is how much greater than twice the sum of the two original numbers?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*  
   (a) p times  
   (b) 2p times  
   (c) (p+4) times  
   (d) (2p+3) times

   answer: c — (p+4) times  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) p + 4.** If the numbers are $x$ and $y$ with $xy = p$, then $(x+2)(y+2) = xy + 2(x+y) + 4$. Subtracting twice the sum $2(x+y)$ leaves $p + 4$.

   (The options print the word "times", but the question asks "how much greater", so the intended answer is the amount $p + 4$.)

   **Working**

   - Step 1: New product $= (x + 2)(y + 2) = xy + 2x + 2y + 4$
   - Step 2: $= p + 2(x + y) + 4$
   - Step 3: New product $-$ twice the original sum $= p + 2(x+y) + 4 - 2(x+y) = p + 4$

   Example: $x = 3$, $y = 5$, so $p = 15$. New product $= 5 \times 7 = 35$. Twice the sum $= 16$. Difference $= 19 = 15 + 4$. Correct.

   **Why the other options are wrong**

   - (a) $p$: forgets the $+4$ from $2 \times 2$.
   - (b) $2p$: no step doubles the product.
   - (d) $2p + 3$: does not match the expansion.

   **Remember for the exam**

   - $(x + a)(y + b) = xy + bx + ay + ab$.
   - With equal increase $k$: $(x + k)(y + k) = xy + k(x + y) + k^2$.
   - Plugging in two simple numbers is the quickest way to check an algebra word problem.

   </details>

51. **If a, b and c are 3 consecutive integers and a>b>c, which of the following has the maximum value?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*  
   (a) c + \frac{b}{a}  
   (b) a + \frac{b}{c}  
   (c) b + \frac{c}{a}  
   (d) c + \frac{a}{b}

   answer: b — a + \frac{b}{c}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) a + b/c.** With positive consecutive integers, $a$ is the biggest whole number and $\frac{b}{c}$ is the only fraction bigger than 1 (bigger number on top, smaller on bottom). So $a + \frac{b}{c}$ wins.

   **Working (with $c = 1, b = 2, a = 3$)**

   | Option | Value |
   |---|---|
   | (a) $c + \frac{b}{a}$ | $1 + \frac{2}{3} = 1.67$ |
   | (b) $a + \frac{b}{c}$ | $3 + \frac{2}{1} = 5$ |
   | (c) $b + \frac{c}{a}$ | $2 + \frac{1}{3} = 2.33$ |
   | (d) $c + \frac{a}{b}$ | $1 + \frac{3}{2} = 2.5$ |

   **General reason:** write $a = c + 2$, $b = c + 1$ with $c \ge 1$.

   - (b) $= (c+2) + \frac{c+1}{c}$, which is **more than** $c + 3$.
   - (a) $= c + \frac{c+1}{c+2}$, less than $c + 1$.
   - (c) $= (c+1) + \frac{c}{c+2}$, less than $c + 2$.
   - (d) $= c + \frac{c+2}{c+1}$, at most $c + 1.5$.

   So (b) is always the largest for positive integers.

   **One caution:** the question does not say "positive". If the integers were negative (for example $a = -1, b = -2, c = -3$), option (c) would be largest, and $c = 0$ would make $\frac{b}{c}$ undefined. Exam keys assume positive integers, so (b) is the expected answer.

   **Remember for the exam**

   - To make a sum largest, take the biggest whole part and the biggest fraction (biggest top, smallest bottom).
   - Consecutive integers: $n, n+1, n+2$. Consecutive even/odd: $n, n+2, n+4$.
   - Test with the smallest easy values (1, 2, 3), but watch for hidden cases like 0 or negatives.

   </details>

52. **One dozen eggs and ten pounds of apples are currently of the same price. If the price of a dozen eggs rises by 10% and that of apples rises by 2% how much more will it cost to buy a dozen of eggs and ten pounds of apples?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*  
   (a) 2%  
   (b) 10%  
   (c) 6%  
   (d) 12%

   answer: c — 6%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 6%.** Let each item cost $x$. Together they cost $2x$. After the rise they cost $1.10x + 1.02x = 2.12x$. The increase is $0.12x$ on $2x$, which is 6%.

   **Working**

   - Step 1: Old total $= x + x = 2x$
   - Step 2: Eggs after a 10% rise $= 1.10x$; apples after a 2% rise $= 1.02x$
   - Step 3: New total $= 2.12x$
   - Step 4: Increase $= 2.12x - 2x = 0.12x$
   - Step 5: Percentage increase $= \frac{0.12x}{2x} \times 100 = 6\%$

   Easy numbers: let each cost 100 taka. Old total 200. New total $110 + 102 = 212$. Rise $= 12$ on 200 $= 6\%$.

   **Why the other options are wrong**

   - (a) 2%: only the apples' rise.
   - (b) 10%: only the eggs' rise.
   - (d) 12%: adds the two percentages ($10 + 2$). Percentages on equal bases are **averaged**, not added.

   **Remember for the exam**

   - When two items with **equal** prices rise by $p\%$ and $q\%$, the total rises by $\frac{p + q}{2}\%$.
   - With **unequal** prices, use a *weighted average*: $\frac{p \cdot A + q \cdot B}{A + B}\%$, where $A, B$ are the original prices.
   - Two successive rises of $p\%$ then $q\%$ on the same item give $p + q + \frac{pq}{100}\%$ (a different situation).

   </details>

53. **There are n students in a school. If r % among the students are 12 years or younger, which of the following expressions represents the number of students who are older than 12?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 109 (ET: N/A)]*  
   (a) n(1-r)  
   (b) 100(1-r)  
   (c) n(1-r)/100  
   (d) n(100-r)/100

   answer: d — n(100-r)/100  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) n(100 − r)/100.** If $r\%$ are 12 or younger, the rest, $(100 - r)\%$, are older than 12. That percentage of $n$ is $\frac{n(100 - r)}{100}$.

   **Working**

   - Step 1: Percentage older than 12 $= 100 - r$
   - Step 2: "$k\%$ of $n$" means $\frac{k}{100} \times n$
   - Step 3: Number older than 12 $= \frac{(100 - r)}{100} \times n = \frac{n(100 - r)}{100}$

   Example: $n = 200$, $r = 30$. 30% are 12 or younger, so 70% are older: $\frac{200 \times 70}{100} = 140$.

   **Why the other options are wrong**

   - (a) $n(1 - r)$: treats $r$ as a decimal (like 0.3), but here $r$ is a percentage (like 30). With $r = 30$ it gives a negative number.
   - (b) $100(1 - r)$: has no $n$ at all, and is also negative.
   - (c) $\frac{n(1 - r)}{100}$: mixes "1" (a fraction scale) with $r$ (a percent scale).

   **Remember for the exam**

   - "$r\%$ of $n$" $= \frac{rn}{100}$; "the rest" $= \frac{(100 - r)n}{100}$.
   - If $r$ were a decimal fraction (0 to 1), the answer would be $n(1 - r)$ instead. Always check which scale the question uses.
   - Plug in easy numbers ($n = 100$, $r = 10$) to test each option.

   </details>

54. **If x^3 < x^2 < x then the value of x could be** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 109 (ET: N/A)]*  
   (a) 0  
   (b) 1  
   (c) 1/3  
   (d) \sqrt{3}

   answer: c — 1/3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 1/3.** For a number between 0 and 1, every higher power is smaller. $\left(\frac13\right)^3 = \frac{1}{27}$, $\left(\frac13\right)^2 = \frac19$, and $\frac{1}{27} < \frac19 < \frac13$.

   **Why it is right**

   Multiplying by a number less than 1 (but more than 0) makes a positive number smaller. So for $0 < x < 1$:

   $x^3 = x^2 \cdot x < x^2$ and $x^2 = x \cdot x < x$. Hence $x^3 < x^2 < x$.

   **Checking every option**

   | Option | $x^3$ | $x^2$ | $x$ | $x^3 < x^2 < x$? |
   |---|---|---|---|---|
   | (a) 0 | 0 | 0 | 0 | no (all equal) |
   | (b) 1 | 1 | 1 | 1 | no (all equal) |
   | (c) 1/3 | 1/27 | 1/9 | 1/3 | **yes** |
   | (d) $\sqrt3 \approx 1.73$ | 5.20 | 3 | 1.73 | no (order is reversed) |

   **Remember for the exam**

   - $x > 1$: $x < x^2 < x^3$ (powers grow).
   - $0 < x < 1$: $x^3 < x^2 < x$ (powers shrink).
   - $-1 < x < 0$: $x < x^3 < 0 < x^2$.
   - $x < -1$: $x^3 < x < 0 < x^2$.
   - $x = 0$ or $x = 1$: all powers are equal.

   </details>

55. **At any iteration of simplex method, if \Delta_j\ (Z_j - C_j) corresponding to any non-basic variable X_j is obtained as zero, the solution under the test is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 935]*  
   (a) Degenerate solution  
   (b) Unbounded solution  
   (c) Alternative solution  
   (d) Optimal solution

   answer: c — Alternative solution  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Alternative solution.** In the optimal simplex table, if a **non-basic** variable has $\Delta_j = Z_j - C_j = 0$, bringing it into the basis does not change the value of $Z$. So another corner point gives the same best value: the problem has *alternative (multiple) optimal solutions*.

   **Why it is right**

   In the *simplex method* for linear programming (LP), each table shows a basic feasible solution. The $\Delta_j = Z_j - C_j$ row tells how $Z$ would change if variable $X_j$ entered the solution.

   - For a maximisation problem the table is optimal when all $\Delta_j \ge 0$.
   - For a **basic** variable $\Delta_j$ is always 0, so that tells nothing.
   - For a **non-basic** variable, $\Delta_j = 0$ means entering it moves to a new solution with **the same** $Z$. That is an alternative optimum. Geometrically, the objective line lies along an edge of the feasible region.

   **Why the other options are wrong**

   - (a) Degenerate solution: shown when a **basic** variable has value 0 (a tie in the minimum ratio test), not by $\Delta_j$.
   - (b) Unbounded solution: shown when the entering column has **no positive** entry, so the ratio test fails.
   - (d) Optimal solution: the table is optimal, but "optimal" alone misses the special point that the optimum is not unique.

   **Remember for the exam**

   | Signal in the simplex table | Meaning |
   |---|---|
   | All $Z_j - C_j \ge 0$ (max problem) | Optimal |
   | $Z_j - C_j = 0$ for a non-basic variable at optimum | Alternative / multiple optima |
   | Entering column has all entries $\le 0$ | Unbounded solution |
   | A basic variable equals 0 | Degenerate solution |
   | An artificial variable stays positive at the end | Infeasible (no solution) |

   </details>

56. **In which of the following choices, p must be greater than q?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 949]*  
   (a) $0.9^p = 0.9^q$  
   (b) $0.9^p = 0.92^q$  
   (c) $9^p < 9^q$  
   (d) $9^p > 9^q$

   answer: d — $9^p > 9^q$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) $9^p > 9^q$.** When the base is bigger than 1, a bigger power always gives a bigger value. So $9^p > 9^q$ forces $p > q$.

   **Why it is right**

   For a base $b > 1$, the function $b^x$ is *increasing*: as $x$ grows, $b^x$ grows. So comparing $b^p$ and $b^q$ is the same as comparing $p$ and $q$.

   - $9^p > 9^q \Rightarrow p > q$. Example: $9^3 = 729 > 9^2 = 81$, and $3 > 2$.

   **Why the other options are wrong**

   - (a) $0.9^p = 0.9^q$: same base (not 0 or 1), equal values → $p = q$, not $p > q$.
   - (b) $0.9^p = 0.92^q$: different bases. For example $p = q = 0$ works, so $p$ need not be greater than $q$.
   - (c) $9^p < 9^q$: base above 1 → $p < q$, the opposite.

   **Remember for the exam**

   | Base $b$ | If $b^p > b^q$ then |
   |---|---|
   | $b > 1$ | $p > q$ (same direction) |
   | $0 < b < 1$ | $p < q$ (direction flips) |
   | $b = 1$ | nothing can be said ($1^p = 1^q$ always) |

   - Example of the flip: $0.5^2 = 0.25 < 0.5^1 = 0.5$, even though $2 > 1$.
   - Equal powers with the same base ($b \ne 0, 1$) → equal exponents.

   </details>

57. **If a, b and c are not equal to 0 or 1 and if $a^x = b$, $b^y = c$ and $c^z = a$, then xyz is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 949]*  
   (a) 0  
   (b) 1  
   (c) 2  
   (d) a

   answer: b — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 1.** Substitute one equation into the next: $a = c^z = (b^y)^z = \left((a^x)^y\right)^z = a^{xyz}$. Since $a$ is not 0 or 1, the powers must match, so $xyz = 1$.

   **Working**

   - Step 1: $c^z = a$
   - Step 2: Replace $c$ by $b^y$: $(b^y)^z = b^{yz} = a$
   - Step 3: Replace $b$ by $a^x$: $(a^x)^{yz} = a^{xyz} = a = a^1$
   - Step 4: Same base $a$ (not 0 or 1) on both sides, so the exponents are equal: $xyz = 1$

   **Log method:** $x = \log_a b$, $y = \log_b c$, $z = \log_c a$. Then $xyz = \frac{\log b}{\log a} \cdot \frac{\log c}{\log b} \cdot \frac{\log a}{\log c} = 1$. Everything cancels.

   **Why the other options are wrong**

   - (a) 0: would give $a^0 = 1 \ne a$.
   - (c) 2: would give $a^2 = a$, true only for $a = 0$ or $1$, which are excluded.
   - (d) $a$: the answer is a fixed number, not depending on $a$.

   **Remember for the exam**

   - $(a^m)^n = a^{mn}$.
   - $a^m = a^n$ with $a \ne 0, \pm1$ → $m = n$. That is why the question excludes 0 and 1.
   - Chain rule of logs: $\log_a b \cdot \log_b c \cdot \log_c a = 1$, and $\log_a b \cdot \log_b a = 1$.
   - Similar MCQ: if $a^x = b^y = c^z$ and $b^2 = ac$, then $\frac{2}{y} = \frac{1}{x} + \frac{1}{z}$.

   </details>

58. **If \log 2 = a and \log 5 = b, then \log 50 =?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) a + b  
   b) a + b^2  
   c) ab^2  
   d) a + 2b

   answer: d — a + 2b  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) a + 2b.** $\log 50 = \log(2 \times 5 \times 5) = \log 2 + 2\log 5 = a + 2b$.

   **Working**

   - Step 1: Break 50 into primes: $50 = 2 \times 5^2$
   - Step 2: Product rule: $\log 50 = \log 2 + \log 5^2$
   - Step 3: Power rule: $\log 5^2 = 2\log 5$
   - Step 4: $\log 50 = a + 2b$

   Number check (base 10): $\log 2 \approx 0.3010$, $\log 5 \approx 0.6990$. Then $a + 2b \approx 0.3010 + 1.3979 = 1.6990 = \log 50$. Correct.

   **Why the other options are wrong**

   - (a) $a + b$: that is $\log 10 = 1$, not $\log 50$.
   - (b) $a + b^2$: $(\log 5)^2$ is not $\log 25$. Squaring the log is not the same as squaring the number.
   - (c) $ab^2$: logs of a product are **added**, not multiplied.

   **Remember for the exam**

   - $\log(MN) = \log M + \log N$; $\log\frac{M}{N} = \log M - \log N$; $\log M^k = k \log M$.
   - With $\log 2 = a$, $\log 5 = b$: $a + b = \log 10 = 1$.
   - So $\log 50$ can also be written $1 + b$ or $2 - a$ (since $50 = \frac{100}{2}$). All equal $a + 2b$.
   - $\log 2 \approx 0.3010$, $\log 3 \approx 0.4771$, $\log 5 \approx 0.6990$, $\log 7 \approx 0.8451$.

   </details>

59. **If, x-y = 5, xy = 6, then x+y=?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 7  
   খ. \pm 7  
   গ. 1  
   ঘ. None

   answer: খ — \pm 7  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) ±7.** Use $(x + y)^2 = (x - y)^2 + 4xy = 25 + 24 = 49$, so $x + y = \pm 7$.

   **Working**

   - Step 1: $(x + y)^2 = (x - y)^2 + 4xy$
   - Step 2: $= 5^2 + 4 \times 6 = 25 + 24 = 49$
   - Step 3: $x + y = \pm\sqrt{49} = \pm 7$

   Both signs really happen:

   | $x$ | $y$ | $x - y$ | $xy$ | $x + y$ |
   |---|---|---|---|---|
   | 6 | 1 | 5 | 6 | 7 |
   | −1 | −6 | 5 | 6 | −7 |

   **Why the other options are wrong**

   - (ক) 7: only one of the two possible values.
   - (গ) 1: this is $6 - 5$, a random subtraction.
   - (ঘ) None: (খ) is correct.

   **Remember for the exam**

   - $(x + y)^2 = (x - y)^2 + 4xy$ and $(x - y)^2 = (x + y)^2 - 4xy$.
   - $x^2 + y^2 = (x - y)^2 + 2xy = 25 + 12 = 37$ here.
   - When you take a square root to find $x + y$ or $x - y$, both $+$ and $-$ are possible unless the question says $x, y > 0$.

   </details>

60. **The solution of equations x-y=2 and x+y=4;** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 3 and 1  
   খ. 4 and 3  
   গ. 5 and 1  
   ঘ. -1 and -3

   answer: ক — 3 and 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 3 and 1.** Adding the two equations gives $2x = 6$, so $x = 3$; then $y = 1$.

   **Working (elimination)**

   - Step 1: Add: $(x - y) + (x + y) = 2 + 4 \Rightarrow 2x = 6 \Rightarrow x = 3$
   - Step 2: Put $x = 3$ into $x + y = 4$: $y = 1$

   Check: $3 - 1 = 2$ and $3 + 1 = 4$. Both correct.

   **Why the other options are wrong**

   - (খ) 4 and 3: $4 - 3 = 1 \ne 2$.
   - (গ) 5 and 1: $5 - 1 = 4 \ne 2$.
   - (ঘ) −1 and −3: $-1 - (-3) = 2$ works, but $-1 + (-3) = -4 \ne 4$.

   **Remember for the exam**

   - If $x + y = S$ and $x - y = D$, then $x = \frac{S + D}{2}$ and $y = \frac{S - D}{2}$. Here $x = \frac{4 + 2}{2} = 3$, $y = \frac{4 - 2}{2} = 1$.
   - A pair $a_1x + b_1y = c_1$, $a_2x + b_2y = c_2$ has one unique solution when $\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$.
   - In MCQs, an option must satisfy **both** equations; checking only one is a common trap (see option (ঘ)).

   </details>

61. **0.1 \times 0.01 + 1 = ?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 1.01  
   খ. 1.001  
   গ. 2.01  
   ঘ. 0.001

   answer: খ — 1.001  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 1.001.** First multiply 0.1 by 0.01, then add 1.

   **Step 1: Multiply the decimals.** To multiply decimals, multiply the numbers as if there were no decimal point, then count the decimal places.

   - 1 × 1 = 1
   - 0.1 has **1** decimal place and 0.01 has **2**. Total = 3 places.
   - So 0.1 × 0.01 = **0.001**

   **Step 2: Add 1.** 0.001 + 1 = **1.001**

   Remember the order of operations (BODMAS): multiplication is done **before** addition. So we do not add 0.01 + 1 first.

   **Why the other options are wrong:**

   - (ক) 1.01 — this uses 0.01 as the product, which is wrong (0.1 × 0.01 is not 0.01).
   - (গ) 2.01 — this looks like adding instead of multiplying.
   - (ঘ) 0.001 — this is only the product; the "+ 1" was forgotten.

   **Remember for the exam:**

   | Product | Decimal places | Result |
   |---|---|---|
   | 0.1 × 0.1 | 1 + 1 = 2 | 0.01 |
   | 0.1 × 0.01 | 1 + 2 = 3 | 0.001 |
   | 0.01 × 0.01 | 2 + 2 = 4 | 0.0001 |
   | 0.2 × 0.03 | 1 + 2 = 3 | 0.006 |

   - Dividing works the other way: 0.1 ÷ 0.01 = 10.
   - BODMAS: Brackets, Orders (powers), Division/Multiplication, Addition/Subtraction.

   </details>

62. **If x + 2y = 4 and x/y = 2, then determine the value of x and y.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 1, 2  
   (b) 1, 1  
   (c) 2, 1  
   (d) 2, 2

   answer: c — 2, 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 2, 1.** From x/y = 2 we get x = 2y. Putting this in the first equation gives y = 1 and x = 2.

   This is a pair of *simultaneous equations* (two equations that must both be true at the same time). The easiest way is **substitution**: turn one equation into "x = something", then put it into the other.

   Step 1: x/y = 2, so x = 2y.

   Step 2: Put x = 2y into x + 2y = 4:

   $2y + 2y = 4 \Rightarrow 4y = 4 \Rightarrow y = 1$

   Step 3: x = 2y = 2 × 1 = **2**.

   **Check:** x + 2y = 2 + 2 = 4 ✓ and x/y = 2/1 = 2 ✓.

   **Why the other options are wrong** (options give x first, then y):

   - (a) x = 1, y = 2 → 1 + 4 = 5 ≠ 4, and 1/2 ≠ 2. The values are swapped.
   - (b) x = 1, y = 1 → 1 + 2 = 3 ≠ 4.
   - (d) x = 2, y = 2 → 2 + 4 = 6 ≠ 4, and 2/2 = 1 ≠ 2.

   **Remember for the exam:**

   - In an MCQ, the fastest method is often to **put each option into both equations** and see which one fits.
   - Substitution: make one variable the subject, then replace it.
   - Elimination: add or subtract the equations so one variable cancels.
   - A ratio like x/y = 2 always means x = 2y (x is double y).

   </details>

63. **Which one is a factor of $2x^4-5x^3+6x^2-5x+2$?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) x+1  
   (b) x-1  
   (c) x+2  
   (d) x-4

   answer: b — x-1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) x − 1.** Putting x = 1 into the polynomial gives 0, so by the factor theorem (x − 1) is a factor.

   **Factor theorem:** for a polynomial f(x), the expression (x − a) is a factor **if and only if** f(a) = 0. So to test (x − 1) we put x = 1; to test (x + 2) we put x = −2, and so on.

   Let f(x) = $2x^4 - 5x^3 + 6x^2 - 5x + 2$.

   - f(1) = 2 − 5 + 6 − 5 + 2 = **0** → (x − 1) **is** a factor.

   **Why the other options are wrong:**

   - (a) x + 1 → f(−1) = 2 + 5 + 6 + 5 + 2 = 20 ≠ 0.
   - (c) x + 2 → f(−2) = 32 + 40 + 24 + 10 + 2 = 108 ≠ 0.
   - (d) x − 4 → f(4) = 512 − 320 + 96 − 20 + 2 = 270 ≠ 0.

   In fact, $2x^4 - 5x^3 + 6x^2 - 5x + 2 = (x-1)^2(2x^2 - x + 2)$, so (x − 1) appears twice.

   **Remember for the exam:**

   - **Shortcut for (x − 1):** if the **sum of all coefficients is 0**, then (x − 1) is a factor. Here 2 − 5 + 6 − 5 + 2 = 0.
   - **Shortcut for (x + 1):** if the sum of the coefficients of **even** powers equals the sum for **odd** powers, then (x + 1) is a factor.
   - **Remainder theorem:** when f(x) is divided by (x − a), the remainder is f(a). The factor theorem is the special case where the remainder is 0.
   - To test (ax − b), put x = b/a.

   </details>

64. **A number consists of two digits; the sum of the digits is 10. If 72 is subtracted from the number, the digits are interchanged. Find the number.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 73  
   (b) 82  
   (c) 91  
   (d) 95

   answer: c — 91  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 91.** The digits must add to 10 and differ by 8, which gives tens digit 9 and units digit 1.

   **How a two-digit number is written:** if the tens digit is a and the units digit is b, the number is **10a + b**. When the digits are swapped, the new number is **10b + a**.

   Step 1: Sum of digits is 10: a + b = 10.

   Step 2: Subtracting 72 swaps the digits:

   $(10a + b) - 72 = 10b + a \Rightarrow 9a - 9b = 72 \Rightarrow a - b = 8$

   Step 3: Add the two equations: 2a = 18, so a = 9. Then b = 1.

   The number is **91**. Check: 91 − 72 = 19, which is 91 with its digits swapped ✓.

   **Why the other options are wrong:**

   - (a) 73 → digit sum 10, but 73 − 72 = 1, not 37.
   - (b) 82 → digit sum 10, but 82 − 72 = 10, not 28.
   - (d) 95 → digit sum is 14, not 10.

   **Remember for the exam:**

   - (Number) − (number with digits swapped) = **9 × (difference of the digits)**. Here 72 = 9 × 8, so the digits differ by 8 at once.
   - (Number) + (number with digits swapped) = **11 × (sum of the digits)**.
   - So for these questions you can find "sum" and "difference" of the digits in one line each, then solve.

   </details>

65. **দুটি সংখ্যার গুণফল ১২০ এবং তাদের বর্গের যোগফল ২৮৯। সংখ্যাদ্বয়ের যোগফল কত?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: 23.** Use the identity $(a + b)^2 = a^2 + b^2 + 2ab$. The question gives both $a^2 + b^2$ and $ab$, so the sum comes out directly.

   The question says: the product of two numbers is 120, and the sum of their squares is 289. Find the sum of the two numbers.

   Let the numbers be a and b. Then ab = 120 and $a^2 + b^2 = 289$.

   Step 1: Write the identity: $(a + b)^2 = a^2 + b^2 + 2ab$.

   Step 2: Put in the values: $(a + b)^2 = 289 + 2 \times 120 = 289 + 240 = 529$.

   Step 3: Take the square root: $a + b = \sqrt{529} = 23$.

   **Check:** the numbers are 8 and 15. 8 × 15 = 120 ✓ and 64 + 225 = 289 ✓, and 8 + 15 = 23 ✓.

   (The entry has no options, so the answer is stated here.)

   **Remember for the exam:**

   | You know | Use | Gives |
   |---|---|---|
   | $a^2 + b^2$ and $ab$ | $(a+b)^2 = a^2 + b^2 + 2ab$ | $a + b$ |
   | $a^2 + b^2$ and $ab$ | $(a-b)^2 = a^2 + b^2 - 2ab$ | $a - b$ |
   | $a + b$ and $a - b$ | $a^2 - b^2 = (a+b)(a-b)$ | $a^2 - b^2$ |
   | $a + b$ and $ab$ | $a^2 + b^2 = (a+b)^2 - 2ab$ | $a^2 + b^2$ |

   - Here a − b = √(289 − 240) = √49 = 7, so the numbers are (23 + 7)/2 = 15 and (23 − 7)/2 = 8.
   - Learn squares up to 30: 23² = 529, 17² = 289.

   </details>

66. **$\log_5 625$ = ?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 4.** 625 = 5 × 5 × 5 × 5 = $5^4$, so $\log_5 625 = 4$.

   **What a logarithm means:** $\log_b N = k$ asks "to what power must I raise b to get N?" In other words, $\log_b N = k$ means exactly the same as $b^k = N$.

   Here the base is 5 and N = 625.

   - $5^1 = 5$
   - $5^2 = 25$
   - $5^3 = 125$
   - $5^4 = 625$ ✓

   So $\log_5 625 = \log_5 5^4 = 4 \times \log_5 5 = 4 \times 1 = 4$.

   **Why the other options are wrong:**

   - (a) 1 → $5^1 = 5$, not 625.
   - (b) 2 → $5^2 = 25$.
   - (c) 3 → $5^3 = 125$.

   **Remember for the exam:**

   - $\log_b b = 1$ and $\log_b 1 = 0$ (for any valid base b).
   - $\log_b (b^k) = k$.
   - Product rule: $\log (MN) = \log M + \log N$.
   - Quotient rule: $\log (M/N) = \log M - \log N$.
   - Power rule: $\log (M^k) = k \log M$.
   - Change of base: $\log_b N = \dfrac{\log N}{\log b}$.
   - Useful powers: $2^{10} = 1024$, $3^5 = 243$, $5^4 = 625$, $4^4 = 256$.

   </details>

67. **If $\log_x 144 = 4$, then the value of x = ?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) 16  
   (b) $3\sqrt{2}$  
   (c) $2\sqrt{3}$  
   (d) $\sqrt{6}$

   answer: c — $2\sqrt{3}$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) $2\sqrt{3}$.** $\log_x 144 = 4$ means $x^4 = 144$, so $x^2 = 12$ and $x = \sqrt{12} = 2\sqrt{3}$.

   **Turn the log into a power.** $\log_b N = k$ means $b^k = N$. So $\log_x 144 = 4$ means:

   $x^4 = 144$

   Step 1: Take the square root of both sides: $x^2 = \sqrt{144} = 12$.

   Step 2: Take the square root again: $x = \sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$.

   (The base of a log must be positive and not 1, so we keep only the positive root.)

   **Check:** $(2\sqrt{3})^2 = 4 \times 3 = 12$, and $12^2 = 144$ ✓.

   **Why the other options are wrong:**

   - (a) 16 → $16^4 = 65{,}536$, far bigger than 144.
   - (b) $3\sqrt{2}$ → $(3\sqrt{2})^2 = 18$, and $18^2 = 324 \ne 144$.
   - (d) $\sqrt{6}$ → $(\sqrt{6})^4 = 36 \ne 144$.

   **Remember for the exam:**

   - $\log_x N = k \Rightarrow x = N^{1/k}$. Here $x = 144^{1/4}$.
   - The base of a logarithm must be **positive** and **not equal to 1**.
   - Simplify roots by pulling out a perfect square: $\sqrt{12} = 2\sqrt{3}$, $\sqrt{18} = 3\sqrt{2}$, $\sqrt{50} = 5\sqrt{2}$.
   - Fourth powers to know: $2^4 = 16$, $3^4 = 81$, $4^4 = 256$, $5^4 = 625$.

   </details>

68. **K iteration by Newton-Raphson of a following square root of a number increases accuracy in number of digits?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) k  
   B) 2k  
   C) 3k  
   D) 4k

   answer: B — 2k  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 2k.** Newton-Raphson has *quadratic convergence*: each iteration roughly **doubles** the number of correct digits. So if the current guess has k correct digits, the next one has about 2k.

   **What Newton-Raphson does:** it finds a root of f(x) = 0 by drawing the tangent line at the current guess and taking the point where that tangent hits the x-axis as the next guess:

   $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$

   For a square root of N, we use $f(x) = x^2 - N$. The formula becomes the old "Babylonian" rule:

   $x_{n+1} = \dfrac{1}{2}\left(x_n + \dfrac{N}{x_n}\right)$

   ![Newton-Raphson step: the red tangent at (x_n, f(x_n)) meets the x-axis at x_(n+1), the next guess](images/math-newton-raphson-tangent-step.png)
   *Figure: One Newton-Raphson step — follow the tangent down to the x-axis. Source: Wikimedia Commons.*

   **Why digits double:** the new error is about the **square** of the old error. If the error is $10^{-3}$ (3 correct digits), the next error is about $10^{-6}$ (6 correct digits). Checking √2 from a start of 1 in Python gives about 3 → 6 → 12 → 24 → 48 correct digits on successive steps.

   The question's wording is loose. Strictly, k iterations multiply the digits by $2^k$. The standard MCQ answer reads it as "a guess correct to k digits becomes correct to 2k digits after one iteration", which is option B.

   **Why the other options are wrong:**

   - A) k — that would mean no improvement at all.
   - C) 3k and D) 4k — those would be cubic or quartic convergence; plain Newton-Raphson is only quadratic.

   **Remember for the exam:**

   | Method | Order of convergence |
   |---|---|
   | Bisection | 1 (linear, error halves each step) |
   | Regula Falsi (false position) | 1 (linear) |
   | Secant | about 1.618 |
   | Newton-Raphson | 2 (quadratic) |

   - Newton-Raphson needs the derivative f'(x) and can fail when f'(x) = 0.
   - Bisection always converges if f(a) and f(b) have opposite signs; Newton-Raphson may not.

   </details>

69. **Domain of a function is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) the maximal set of numbers for which function is defined  
   B) the maximal set of numbers which a function can take value.  
   C) it is the set of natural numbers for which a function is defined  
   D) Any set of positive number

   answer: A — the maximal set of numbers for which function is defined  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) the maximal set of numbers for which the function is defined.** The *domain* is every input value x for which f(x) gives a real, defined answer.

   **Domain, codomain and range:**

   - **Domain** — the set of all allowed **inputs** (x values).
   - **Codomain** — the set the outputs are declared to belong to.
   - **Range** — the set of outputs the function **actually** takes. Range is always inside the codomain.

   When a function is given only by a formula, its *natural domain* is the **largest** (maximal) set of numbers for which the formula makes sense. To find it, remove the values that cause trouble:

   - division by zero, e.g. f(x) = 1/(x − 2) → x ≠ 2
   - square root of a negative number, e.g. f(x) = √x → x ≥ 0
   - log of zero or a negative number, e.g. f(x) = log x → x > 0

   **Why the other options are wrong:**

   - B) "the set of values the function can take" — that describes the **range**, not the domain.
   - C) "the set of natural numbers" — a domain need not be natural numbers; it can be any set of real numbers.
   - D) "any set of positive numbers" — wrong; domains can include 0 and negative numbers, e.g. f(x) = 3x − 5 has domain all real numbers.

   **Remember for the exam:**

   | Function | Domain | Range |
   |---|---|---|
   | $f(x) = x^2$ | all real numbers | $y \ge 0$ |
   | $f(x) = \sqrt{x}$ | $x \ge 0$ | $y \ge 0$ |
   | $f(x) = 1/x$ | $x \ne 0$ | $y \ne 0$ |
   | $f(x) = \log x$ | $x > 0$ | all real numbers |

   </details>

70. **If f is a function from R to R given by f(x) = 3x - 5, then $f^{-1}(x)$ is given by** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   (a) 1/(3x-5)  
   (b) (x+5)/3  
   (c) does not exist since it is not a bijection  
   (d) (3x-5)/3

   answer: b — (x+5)/3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) (x + 5)/3.** Write y = 3x − 5, solve for x, then swap the letters: x = (y + 5)/3, so $f^{-1}(x) = (x + 5)/3$.

   **What an inverse function is:** $f^{-1}$ "undoes" f. If f takes 2 to 1, then $f^{-1}$ takes 1 back to 2. An inverse exists only when f is a **bijection** — both *one-to-one* (different inputs give different outputs) and *onto* (every real number is some output).

   f(x) = 3x − 5 is a straight line with non-zero slope, so it is one-to-one and onto from R to R. The inverse exists.

   **Steps to find it:**

   Step 1: Write y = 3x − 5.

   Step 2: Solve for x: 3x = y + 5, so x = (y + 5)/3.

   Step 3: Swap x and y: $f^{-1}(x) = \dfrac{x + 5}{3}$.

   **Check:** f(2) = 6 − 5 = 1, and $f^{-1}(1) = (1 + 5)/3 = 2$ ✓.

   **Why the other options are wrong:**

   - (a) 1/(3x − 5) — this is the **reciprocal** 1/f(x), not the inverse function.
   - (c) "does not exist" — wrong, because 3x − 5 is a bijection on R.
   - (d) (3x − 5)/3 — this is just f(x) divided by 3; it does not undo f.

   **Remember for the exam:**

   - Inverse of f(x) = ax + b (a ≠ 0) is $f^{-1}(x) = \dfrac{x - b}{a}$.
   - $f(f^{-1}(x)) = x$ and $f^{-1}(f(x)) = x$.
   - The graph of $f^{-1}$ is the mirror image of f in the line y = x.
   - $f(x) = x^2$ from R to R has **no** inverse (f(2) = f(−2), so not one-to-one).

   </details>

71. **If for a square matrix A, A^2 = A then such a matrix known as-** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   A) Idempotent matrix  
   B) Orthogonal Matrix  
   C) Null Matrix  
   D) Identity matrix

   answer: A — Idempotent matrix  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Idempotent matrix.** A square matrix A with $A^2 = A$ is called *idempotent* — multiplying it by itself gives back the same matrix.

   The word "idempotent" means "the same power": applying the operation again changes nothing. The matrix must be **square**, because $A \times A$ is only defined when the number of columns equals the number of rows.

   Example:

   $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$, then $A^2 = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = A$ ✓

   **Why the other options are wrong:**

   - B) Orthogonal matrix — defined by $A A^T = I$ (its transpose is its inverse), not $A^2 = A$.
   - C) Null matrix — every entry is 0. The zero matrix does satisfy $A^2 = A$, but it is only one special case, not the name of the property.
   - D) Identity matrix — I also satisfies $I^2 = I$, but again it is one special case. The general name is idempotent.

   **Remember for the exam:**

   | Name | Condition |
   |---|---|
   | Idempotent | $A^2 = A$ |
   | Involutory | $A^2 = I$ |
   | Nilpotent | $A^k = O$ for some positive integer k |
   | Orthogonal | $A A^T = I$ |
   | Symmetric | $A^T = A$ |
   | Skew-symmetric | $A^T = -A$ |
   | Singular | det A = 0 |

   - Eigenvalues of an idempotent matrix are only 0 or 1, so its determinant is 0 or 1.
   - If A is idempotent, then I − A is idempotent too.

   </details>

### Off-topic / Misplaced (CS, OS & Security) (6)

1. **Which search algorithm expands nodes level by level before moving deeper? [ কোন সার্চ অ্যালগরিদমটি নোডগুলোকে স্তর (level) অনুযায়ী প্রসারিত করে তারপর গভীরে যায়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 217]]*  
   (a) DFS  
   (b) BFS  
   (c) Hill climbing  
   (d) A\*

   answer: b — BFS  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) BFS.** Breadth First Search visits **all** nodes at the current depth (level) before moving to the next, deeper level. It uses a **queue** to do this.

   **How BFS works:**

   - Put the start node in a queue and mark it visited.
   - Remove the front node, visit it, and add all its unvisited neighbours to the back of the queue.
   - Repeat until the queue is empty.

   Because a queue is *First In, First Out* (FIFO), all nodes at distance 1 come out before any node at distance 2, and so on. So the search spreads out in rings, level by level.

   ![Example undirected graph with nodes 0 to 4: 0 is joined to 1 and 2, 1 to 2, and 2 to 3 and 4](images/algorithm-bfs-example-undirected-graph.webp)
   *Figure: Example graph for BFS. Source: GeeksforGeeks.*

   Starting at 0, BFS visits level 1 first (1, 2), then level 2 (3, 4). Order: **0, 1, 2, 3, 4**.

   **Why the other options are wrong:**

   - (a) DFS — Depth First Search goes as **deep** as possible along one path first, then backtracks. It uses a stack (or recursion).
   - (c) Hill climbing — a local-search method that always moves to the best-looking neighbour; it does not explore level by level.
   - (d) A\* — an informed search that picks the node with the smallest f(n) = g(n) + h(n) (cost so far + estimated cost to goal), not by level.

   **Remember for the exam:**

   | | BFS | DFS |
   |---|---|---|
   | Data structure | Queue | Stack / recursion |
   | Explores | Level by level | Deep first, then backtrack |
   | Shortest path (unweighted graph) | Yes | No |
   | Complete (finds a solution if one exists) | Yes | Not in infinite graphs |
   | Memory | Higher (stores a whole level) | Lower |
   | Time | O(V + E) | O(V + E) |

   - Level-order traversal of a tree is BFS.

   </details>

2. **A counting semaphore was initialized to 10. Then 6 wait operations and 4 signal operations were completed on the semaphore. The resulting value of the semaphore is—[ Semaphore শুরুতে ১০ ছিল। ৬টি wait এবং ৪টি signal অপারেশন হলে শেষ মান কত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 501]]*  
   (a) 0  
   (b) 10  
   (c) 8  
   (d) 12

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 8.** Each wait (P) lowers the semaphore by 1 and each signal (V) raises it by 1. So the final value is 10 − 6 + 4 = 8.

   **What a semaphore is:** a *semaphore* is an integer variable used to control access to a shared resource by many processes. It has two operations:

   - **wait()** (also called **P** or down) — decreases the value by 1. If the value is 0, the process waits (blocks).
   - **signal()** (also called **V** or up) — increases the value by 1 and may wake a waiting process.

   A **counting semaphore** can hold any non-negative value. Its starting value is the number of identical resource copies (here, 10).

   **Working:**

   - Start: 10
   - After 6 waits: 10 − 6 = 4
   - After 4 signals: 4 + 4 = **8**

   The value never reached 0, so no process blocked during these operations.

   **Why the other options are wrong:**

   - (a) 0 — would need 10 more waits than signals.
   - (b) 10 — would need waits and signals to be equal.
   - (d) 12 — adds the waits and subtracts the signals, the wrong way round.

   **Remember for the exam:**

   - Final value = **initial − (number of P) + (number of V)**.
   - Same question in GATE CS 1998: initial 10, 6 P, 4 V → answer 8.
   - Reverse form: initial 7, 20 P, x V, final 5 → 7 − 20 + x = 5 → x = 18.
   - **Binary semaphore** (mutex-like): value only 0 or 1. **Counting semaphore**: any non-negative value.
   - P comes from Dutch *proberen* (to test), V from *verhogen* (to increase) — names given by Dijkstra.

   </details>

3. **Which of the items listed below is the least strong security protocol?[ নিচের তালিকায় থাকা সিকিউরিটি প্রোটোকলগুলোর মধ্যে কোনটি সবচেয়ে দুর্বল? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 503]]*  
   (a) SFTP  
   (b) SMTP  
   (c) SSL  
   (d) HTTP

   answer: d — HTTP  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) HTTP.** Plain HTTP has **no** encryption and **no** authentication, so anyone on the path can read or change the data. Among the options it gives the least protection.

   **What each option is:**

   - **HTTP** (HyperText Transfer Protocol, port 80) — moves web pages in *plain text* (readable as-is). It has no built-in security at all. The secure version is **HTTPS** (HTTP over TLS, port 443).
   - **SMTP** (Simple Mail Transfer Protocol, port 25) — sends email. Plain SMTP is also clear text, but it is usually upgraded with STARTTLS or used as SMTPS (port 465).
   - **SSL** (Secure Sockets Layer) — an encryption protocol made only for security. It is old and now replaced by **TLS**, but it still encrypts.
   - **SFTP** (SSH File Transfer Protocol, port 22) — moves files over an encrypted SSH channel. It is the strongest of the four.

   **Why the other options are wrong:**

   - (a) SFTP — strong: encryption and authentication through SSH.
   - (b) SMTP — plain SMTP is also unprotected, so it is a near tie with HTTP; but the usual answer key picks HTTP as the classic example of an insecure protocol.
   - (c) SSL — outdated, but it is a real security protocol that encrypts data.

   Note: strictly, both plain HTTP and plain SMTP send clear text, so the question is a little loose; HTTP is the standard key answer.

   **Remember for the exam:**

   | Insecure (clear text) | Secure replacement | Port |
   |---|---|---|
   | HTTP (80) | HTTPS | 443 |
   | FTP (20/21) | SFTP / FTPS | 22 / 990 |
   | Telnet (23) | SSH | 22 |
   | SMTP (25) | SMTPS / STARTTLS | 465 / 587 |
   | POP3 (110) | POP3S | 995 |
   | IMAP (143) | IMAPS | 993 |

   - SSL versions are deprecated; TLS 1.2 and TLS 1.3 are used today.

   </details>

4. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?[ একটি র‍্যান্ডম লিঙ্কড লিস্টকে সর্বনিম্ন টাইম কমপ্লেক্সিটিতে সর্ট (Sort) করার জন্য নিচের কোন অ্যালগরিদমটি ব্যবহার করা যায়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) Insertion sort  
   (b) Quick sort  
   (c) Heap sort  
   (d) Merge sort

   answer: d — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Merge sort.** Merge sort sorts a linked list in O(n log n) time in every case, and it needs only *sequential* access (walking node by node), which is exactly what a linked list gives.

   **Why linked lists suit merge sort:**

   - In a linked list there is no index. To reach the i-th node you must walk from the head, so *random access* (jumping straight to any position) costs O(n).
   - Merge sort never needs random access. It splits the list into two halves (using slow/fast pointers to find the middle), sorts each half, then **merges** them by reading both lists from the front.
   - Merging in a linked list only changes `next` pointers, so it needs **no extra array** — unlike merge sort on arrays, which needs O(n) extra space.

   ![Merge sort splits 70 30 50 10 into single items, then merges them back as 10 30 50 70](images/data-structure-merge-sort-divide-and-merge.webp)
   *Figure: Merge sort — divide, then conquer and merge. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) Insertion sort — easy on a linked list, but O(n²) on random data.
   - (b) Quick sort — O(n²) in the worst case, and picking pivots and partitioning is awkward without random access.
   - (c) Heap sort — needs random access by index (a heap is stored as an array: children of i are at 2i+1 and 2i+2), so it performs badly on a linked list.

   **Remember for the exam:**

   | Algorithm | Best | Average | Worst | Stable? |
   |---|---|---|---|---|
   | Merge sort | n log n | n log n | n log n | Yes |
   | Quick sort | n log n | n log n | n² | No |
   | Heap sort | n log n | n log n | n log n | No |
   | Insertion sort | n | n² | n² | Yes |
   | Bubble sort | n | n² | n² | Yes |

   - **Arrays → Quick sort** is usually preferred (in-place, cache-friendly).
   - **Linked lists → Merge sort** is preferred.

   </details>

5. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity? [ র‍্যান্ডম লিঙ্কড লিস্ট সর্ট করার জন্য সবচেয়ে কম টাইম কমপ্লেক্সিটির অ্যালগরিদম কোনটি? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
   (a) Bubble Sort  
   (b) Quick Sort  
   (c) Heap Sort  
   (d) Merge Sort

   answer: d — Merge Sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Merge Sort.** Merge sort gives O(n log n) time even in the worst case, and it works by walking the list from the front, so it fits a linked list perfectly.

   **The key idea:** a linked list allows only *sequential access* — to reach a node you follow `next` pointers from the head. An algorithm that keeps jumping to random positions becomes slow on a list.

   Merge sort on a linked list:

   - **Divide:** find the middle with a slow pointer (1 step) and a fast pointer (2 steps), and cut the list in two.
   - **Conquer:** sort each half recursively.
   - **Merge:** join the two sorted halves by comparing their front nodes and relinking pointers.

   Every step reads nodes in order, and merging only rewires pointers, so no extra array is needed. Time is O(n log n) in best, average and worst cases.

   **Why the other options are wrong:**

   - (a) Bubble Sort — O(n²) on average and in the worst case; far slower for large lists.
   - (b) Quick Sort — average O(n log n) but worst case O(n²); partitioning is clumsy without random access.
   - (c) Heap Sort — O(n log n), but a heap depends on index arithmetic (parent i, children 2i+1, 2i+2), which a linked list cannot do quickly.

   **Remember for the exam:**

   - Merge sort: O(n log n) always, **stable**, needs O(n) extra space on arrays but **O(1) extra** (besides recursion) on linked lists.
   - Quick sort: best for arrays, in-place, worst O(n²) when the pivot is always the smallest or largest.
   - Heap sort: O(n log n) always, in-place, **not stable**.
   - Merge sort is also the choice for **external sorting** (data too large for RAM), because it reads data sequentially.
   - Merge sort follows the **divide and conquer** strategy, with recurrence T(n) = 2T(n/2) + O(n).

   </details>

6. **Which scheduling algorithm may cause starvation? [ কোন শিডিউলিং অ্যালগরিদমে স্টারভেশন (Starvation) হতে পারে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 350]]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Priority Scheduling  
   (d) FIFO

   answer: c — Priority Scheduling  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Priority Scheduling.** In priority scheduling the CPU always goes to the highest-priority process. If high-priority processes keep arriving, a low-priority process may wait forever — this is called *starvation*.

   **What starvation is:** *starvation* (also called *indefinite blocking*) happens when a ready process never gets the CPU because others are always chosen ahead of it. It is most likely on a busy system.

   **The fix — aging:** *aging* slowly raises the priority of a process the longer it waits. In time even the lowest-priority process becomes the highest and gets to run. For example, raise a waiting process's priority by 1 every 15 minutes.

   **Why the other options are wrong:**

   - (a) FCFS (First Come, First Served) — processes run strictly in arrival order, so every process eventually reaches the front. No starvation (though short jobs may wait long behind a long one — the *convoy effect*).
   - (b) Round Robin — every process gets a fixed time slice (*time quantum*) in turn, so no one is left out.
   - (d) FIFO — another name for FCFS; no starvation.

   **Remember for the exam:**

   | Algorithm | Preemptive? | Starvation possible? | Key point |
   |---|---|---|---|
   | FCFS / FIFO | No | No | Convoy effect |
   | SJF | No | Yes (long jobs) | Minimum average waiting time |
   | SRTF | Yes | Yes (long jobs) | Preemptive SJF |
   | Priority | Either | **Yes** | Fixed by **aging** |
   | Round Robin | Yes | No | Time quantum; good for time-sharing |
   | Multilevel Queue | Yes | Yes | Fixed queues by type |
   | Multilevel Feedback Queue | Yes | Reduced | Processes move between queues |

   </details>

## Percentage, Profit & Loss (44)

### Percentage, Profit, Loss & Interest (41)

1. **কোন সংখ্যার ৬% বেড়ে ৩৭১ হয়?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ২৮০  
   খ) ৩১৯  
   গ) ৩৫০  
   ঘ) ৩৬১

   answer: গ — ৩৫০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 350.** If a number grows by 6%, it becomes 106% of itself. So 1.06 × x = 371, and x = 371 ÷ 1.06 = 350.

   The question asks: which number becomes 371 after a 6% increase?

   **Working:**

   Step 1: Let the original number be x.

   Step 2: A 6% increase means new value = x + 6% of x = $x \times \dfrac{106}{100}$.

   Step 3: $x \times \dfrac{106}{100} = 371 \Rightarrow x = \dfrac{371 \times 100}{106} = 350$.

   **Check:** 6% of 350 = 21, and 350 + 21 = 371 ✓.

   **Why the other options are wrong:**

   - (ক) 280 → 280 × 1.06 = 296.8.
   - (খ) 319 → 319 × 1.06 = 338.14.
   - (ঘ) 361 → 361 × 1.06 = 382.66.

   **Remember for the exam:**

   - After an increase of r%: original = new value × $\dfrac{100}{100 + r}$.
   - After a decrease of r%: original = new value × $\dfrac{100}{100 - r}$.
   - A common trap: 6% of 371 is **not** the right amount to subtract. 371 − 6% of 371 = 348.74, which is wrong, because the 6% was taken on the **original**, not on 371.

   </details>

2. **২০ টাকায় ১ ডজন কলা কিনে প্রতিটি ২ টাকা দরে বিক্রি করলে শতকরা কত লাভ হবে?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ২০%  
   খ) ১২.৫%  
   গ) ১৫%  
   ঘ) ১০%

   answer: ক — ২০%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 20%.** Cost of 12 bananas = 20 taka. Selling 12 bananas at 2 taka each = 24 taka. Profit = 4 taka, and 4/20 × 100 = 20%.

   The question says: 1 dozen bananas are bought for 20 taka, and each is sold for 2 taka. What is the profit percentage?

   **Working:**

   - Cost price (CP) of 1 dozen (12) = 20 taka
   - Selling price (SP) of 12 = 12 × 2 = 24 taka
   - Profit = SP − CP = 24 − 20 = 4 taka
   - Profit % = (Profit ÷ CP) × 100 = (4 ÷ 20) × 100 = **20%**

   Profit % is always measured on the **cost price**, not on the selling price.

   **Why the other options are wrong:**

   - (খ) 12.5% — no correct step gives this.
   - (গ) 15% — no correct step gives this.
   - (ঘ) 10% — no correct step gives this.
   - If you divide by the SP by mistake, you get 4/24 × 100 ≈ 16.67%, which is also not right.

   **Remember for the exam:**

   - Profit % = (SP − CP) / CP × 100.
   - Loss % = (CP − SP) / CP × 100.
   - SP = CP × (100 + profit%) / 100.
   - For "buy n items for Tk a, sell m items for Tk b" questions, first find the cost and selling price of the **same number** of items (use the LCM of n and m).

   </details>

3. **A population of 20,000 grows by 10% in year 1, decreases by 10% in year 2, and grows by 10% in year 3. What is the final population?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 21,780  
   B) 22,000  
   C) 21,800  
   D) 22,220

   answer: A — 21,780  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 21,780.** Apply each year's change as a multiplier: 20,000 × 1.10 × 0.90 × 1.10 = 21,780.

   **Key idea:** a percentage change is applied to the value at that moment, not to the starting value. So we multiply by a factor each year:

   - +10% → multiply by 1.10
   - −10% → multiply by 0.90

   **Working:**

   - Year 1: 20,000 × 1.10 = 22,000
   - Year 2: 22,000 × 0.90 = 19,800
   - Year 3: 19,800 × 1.10 = **21,780**

   **Why the other options are wrong:**

   - B) 22,000 — this is only the value after year 1, or the result of the wrong shortcut "+10 − 10 + 10 = +10%".
   - C) 21,800 — a rounding slip; the exact value is 21,780.
   - D) 22,220 — comes from 20,000 × 1.1 × 1.01, which is not the given sequence.

   **Remember for the exam:**

   - Successive changes a% and b% give a net change of $a + b + \dfrac{ab}{100}$ % (use a minus sign for a decrease).
   - +10% then −10% = 10 − 10 − 1 = **−1%** (a net loss, not zero).
   - Here: +10%, −10% gives −1%; then −1% and +10% gives −1 + 10 − 0.1 = +8.9%. And 20,000 × 1.089 = 21,780 ✓.
   - Population after n years at r% per year: $P\left(1 + \dfrac{r}{100}\right)^n$.

   </details>

4. **Two items are each sold for Tk 990. One is sold at a 10% gain and the other at a 10% loss. What is the overall result?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) No gain or loss  
   B) Gain of Tk 20  
   C) Loss of Tk 20  
   D) Loss of Tk 10

   answer: C — Loss of Tk 20  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Loss of Tk 20.** The cost prices are 900 and 1,100 (total 2,000), but both sell for 990 (total 1,980). So the overall result is a loss of Tk 20.

   **Why there is always a loss:** the gain and the loss are both 10%, but they are taken on **different** cost prices. The 10% loss is on the bigger cost (1,100), so the loss in taka (110) is bigger than the gain in taka (90).

   **Working:**

   - Item 1 (10% gain): CP = 990 × 100/110 = **900**. Gain = 90.
   - Item 2 (10% loss): CP = 990 × 100/90 = **1,100**. Loss = 110.
   - Total CP = 900 + 1,100 = 2,000. Total SP = 990 + 990 = 1,980.
   - Net = 1,980 − 2,000 = **−20**, a loss of Tk 20.

   **Why the other options are wrong:**

   - A) No gain or loss — the common trap. Equal percentages on different bases do not cancel.
   - B) Gain of Tk 20 — the sign is wrong; it is a loss.
   - D) Loss of Tk 10 — the arithmetic does not give 10.

   **Remember for the exam:**

   - **Shortcut:** when two items are sold at the **same selling price**, one at x% gain and the other at x% loss, there is **always a loss of $\dfrac{x^2}{100}$ %** of the total cost.
   - Here x = 10, so loss = 1% of 2,000 = Tk 20 ✓.
   - Loss in money (same SP) = $\dfrac{2 \times SP \times x^2}{100^2 - x^2}$ = 2 × 990 × 100 / 9,900 = 20 ✓.
   - If instead the **cost prices** are equal, x% gain and x% loss cancel exactly: no profit, no loss.

   </details>

5. **A sum at compound interest doubles in 5 years. In how many years will it become 8 times?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 10 years  
   B) 20 years  
   C) 15 years  
   D) 40 years

   answer: C — 15 years  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 15 years.** At compound interest the money is multiplied by the same factor in every equal time period. It doubles every 5 years, and 8 = 2 × 2 × 2, so it needs three doublings: 3 × 5 = 15 years.

   **Why this works:** with compound interest the amount after n years is $A = P(1 + r)^n$. If $(1 + r)^5 = 2$, then:

   $(1 + r)^{15} = \left[(1 + r)^5\right]^3 = 2^3 = 8$

   **Working:**

   - After 5 years: P → 2P
   - After 10 years: 2P → 4P
   - After 15 years: 4P → **8P**

   **Why the other options are wrong:**

   - A) 10 years — only gives 4 times.
   - B) 20 years — gives 16 times.
   - D) 40 years — that is 8 doublings, so the sum becomes $2^8 = 256$ times. (It also does not match simple interest, where 8 times would take 5 × 7 = 35 years.)

   **Remember for the exam:**

   - **Compound interest:** if a sum becomes x times in t years, it becomes $x^n$ times in **n × t** years. Example: triples in 4 years → 9 times in 8 years → 27 times in 12 years.
   - **Simple interest:** if a sum becomes x times in t years, it becomes y times in $t \times \dfrac{y - 1}{x - 1}$ years. Example: doubles in 5 years → 8 times in 5 × 7 = 35 years.
   - Rule of 72: years to double ≈ 72 ÷ (rate %).

   </details>

6. **At simple interest, a sum becomes 9 times itself in 32 years many years will it become 13 times itself?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) 40 years  
   (b) 44 years  
   (c) 48 years  
   (d) 52 years

   answer: c — 48 years  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 48 years.** Becoming 9 times means the interest is 8 times the principal in 32 years, so the interest per year is P/4 (25%). Becoming 13 times needs interest of 12P, which takes 12P ÷ (P/4) = 48 years.

   **Simple interest** is paid only on the original principal, so the interest grows by the same amount every year:

   $\text{Interest} = \dfrac{P \times R \times T}{100}$, and Amount = P + Interest.

   **Working:**

   Step 1: 9 times means Amount = 9P, so Interest = 9P − P = 8P in 32 years.

   Step 2: Find the rate: $8P = \dfrac{P \times R \times 32}{100} \Rightarrow R = \dfrac{800}{32} = 25\%$.

   Step 3: 13 times means Interest = 13P − P = 12P.

   Step 4: $12P = \dfrac{P \times 25 \times T}{100} \Rightarrow T = \dfrac{1200}{25} = 48$ years.

   **Why the other options are wrong:**

   - (a) 40 years → interest = 40 × 25% = 10P, amount = 11P.
   - (b) 44 years → interest = 11P, amount = 12P.
   - (d) 52 years → interest = 13P, amount = 14P. (A common slip: using 13P instead of 12P as the interest.)

   **Remember for the exam:**

   - **Shortcut (simple interest):** if a sum becomes x times in t years, it becomes y times in $t \times \dfrac{y - 1}{x - 1}$ years. Here 32 × 12/8 = 48 ✓.
   - Rate for becoming x times in t years: $R = \dfrac{100(x - 1)}{t}$ %.
   - Doubles in t years at SI → R = 100/t %. Doubles in 8 years → 12.5%.
   - Do not confuse with compound interest, where the times **multiply** instead of add.

   </details>

7. **A trader at New Market prices a saree 50% above its cost and then gives a 20% discount on that marked price. Find the profit percentage?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 25%  
   (b) 10%  
   (c) 30%  
   (d) 20%

   answer: d — 20%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 20%.** Take the cost as 100. Marked price = 150. A 20% discount on 150 is 30, so the selling price is 120. Profit = 20 on a cost of 100, which is 20%.

   **Words to know:**

   - **Cost price (CP)** — what the trader paid.
   - **Marked price (MP)** — the price written on the tag.
   - **Discount** — always taken on the **marked price**.
   - **Profit %** — always measured on the **cost price**.

   **Working:**

   - CP = 100
   - MP = 100 + 50% of 100 = 150
   - Discount = 20% of 150 = 30
   - SP = 150 − 30 = 120
   - Profit % = (120 − 100)/100 × 100 = **20%**

   **Why the other options are wrong:**

   - (a) 25% — no correct step gives this.
   - (b) 10% — no correct step gives this.
   - (c) 30% — the trap "50% − 20% = 30%". This is wrong because the 20% is taken on 150, not on 100.

   **Remember for the exam:**

   - **Net % change** for a markup of m% followed by a discount of d%: $m - d - \dfrac{m \times d}{100}$. Here 50 − 20 − 10 = **20%** ✓.
   - Same rule for 40% markup and 15% discount: 40 − 15 − 6 = 19%.
   - Two successive discounts of a% and b% equal one discount of $a + b - \dfrac{ab}{100}$ %. Example: 20% and 10% → 28%, not 30%.
   - MP needed for profit p% after discount d%: MP/CP = (100 + p)/(100 − d).

   </details>

8. **Mr. Hasan kept some money in a Bank for 2 years at 8% per annum. The compound interest, compounded annually, exceeds the simple interest by 192 taka. How much did he deposit?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 30,000 taka  
   (b) 25,000 taka  
   (c) 32,000 taka  
   (d) 28,000 taka

   answer: a — 30,000 taka  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 30,000 taka.** For 2 years, CI − SI = $P \left(\dfrac{R}{100}\right)^2$. So 192 = P × (8/100)² = 0.0064P, and P = 30,000 taka.

   **Why CI is bigger than SI:** *simple interest* (SI) is paid only on the principal. *Compound interest* (CI) also pays interest on the interest already earned. Over 2 years the only extra part is the interest on the first year's interest, which is $P \times \dfrac{R}{100} \times \dfrac{R}{100}$.

   **Working:**

   Step 1: Use the 2-year formula: $\text{CI} - \text{SI} = P\left(\dfrac{R}{100}\right)^2$.

   Step 2: Put R = 8 and the difference 192: $192 = P \times \dfrac{64}{10000}$.

   Step 3: $P = \dfrac{192 \times 10000}{64} = 30{,}000$ taka.

   **Check:** SI = 30,000 × 8 × 2/100 = 4,800. CI = 30,000 × (1.08)² − 30,000 = 34,992 − 30,000 = 4,992. Difference = 192 ✓.

   **Why the other options are wrong:**

   - (b) 25,000 → difference = 25,000 × 0.0064 = 160.
   - (c) 32,000 → difference = 204.80.
   - (d) 28,000 → difference = 179.20.

   **Remember for the exam:**

   - 2 years: CI − SI = $P\left(\dfrac{R}{100}\right)^2$.
   - 3 years: CI − SI = $P\left(\dfrac{R}{100}\right)^2\left(3 + \dfrac{R}{100}\right)$.
   - In year 1 (compounded annually), CI = SI.
   - CI amount: $A = P\left(1 + \dfrac{R}{100}\right)^n$; SI = PRT/100.

   </details>

9. **A shopkeeper marks an article 40% above its cost price and then allows a 15% discount on the marked price. What is the profit percentage?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 15%  
   (b) 19%  
   (c) 25%  
   (d) 40%

   answer: b — 19%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 19%.** Take the cost as 100. Marked price = 140. A 15% discount on 140 is 21, so the selling price is 119. Profit = 19 on 100, which is 19%.

   **Remember the bases:** the discount is taken on the **marked price**; the profit % is taken on the **cost price**.

   **Working:**

   - Cost price (CP) = 100
   - Marked price (MP) = 100 + 40% of 100 = 140
   - Discount = 15% of 140 = 21
   - Selling price (SP) = 140 − 21 = 119
   - Profit % = (119 − 100)/100 × 100 = **19%**

   **Why the other options are wrong:**

   - (a) 15% — mixes up the discount rate with the profit.
   - (c) 25% — the trap "40% − 15% = 25%". Wrong, because the 15% is taken on 140, not on 100.
   - (d) 40% — that is only the markup, before any discount.

   **Remember for the exam:**

   - Net % for markup m% then discount d%: $m - d - \dfrac{m \times d}{100}$. Here 40 − 15 − 6 = **19%** ✓.
   - Example: 50% markup and 20% discount → 50 − 20 − 10 = 20%.
   - Example: 25% markup and 20% discount → 25 − 20 − 5 = 0% (no profit, no loss).
   - SP = MP × (100 − d)/100, and SP = CP × (100 + profit%)/100.

   </details>

10. **The difference between compound interest and simple interest on a sum for 2 years at 10% per annum is 100 taka. If compound interest is calculated annually, what is the principal?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 5,000 taka  
   (b) 8,000 taka  
   (c) 10,000 taka  
   (d) 12,000 taka

   answer: c — 10,000 taka  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 10,000 taka.** For 2 years, CI − SI = $P\left(\dfrac{R}{100}\right)^2$. So 100 = P × (10/100)² = 0.01P, and P = 10,000 taka.

   **Why there is a difference:** *simple interest* (SI) is paid only on the principal. *Compound interest* (CI) also earns interest on the earlier interest. In 2 years, the only extra part in CI is the interest on the first year's interest.

   **Working:**

   Step 1: $\text{CI} - \text{SI} = P\left(\dfrac{R}{100}\right)^2$.

   Step 2: $100 = P \times \left(\dfrac{10}{100}\right)^2 = \dfrac{P}{100}$.

   Step 3: P = 100 × 100 = **10,000 taka**.

   **Check:** SI = 10,000 × 10 × 2/100 = 2,000. CI = 10,000 × (1.1)² − 10,000 = 12,100 − 10,000 = 2,100. Difference = 100 ✓.

   **Why the other options are wrong:**

   - (a) 5,000 → difference = 50.
   - (b) 8,000 → difference = 80.
   - (d) 12,000 → difference = 120.

   **Remember for the exam:**

   - 2 years: CI − SI = $P\left(\dfrac{R}{100}\right)^2$.
   - 3 years: CI − SI = $P\left(\dfrac{R}{100}\right)^2\left(3 + \dfrac{R}{100}\right)$.
   - Quick trick at 10%: for 2 years the difference is always **1% of P**.
   - CI amount: $A = P\left(1 + \dfrac{R}{100}\right)^n$.

   </details>

11. **What is 20% of 30% of 500?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 799]*  
   (a) 20  
   (b) 30  
   (c) 40  
   (d) 50

   answer: b — 30  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 30.** Take 30% of 500 first (150), then 20% of that (30). Or multiply at once: 0.2 × 0.3 × 500 = 30.

   **"Of" means multiply.** "20% of 30% of 500" is simply 20% × 30% × 500.

   **Working:**

   - 30% of 500 = (30/100) × 500 = 150
   - 20% of 150 = (20/100) × 150 = **30**

   **Shortcut:** 0.2 × 0.3 = 0.06, so the whole thing is 6% of 500 = 30.

   **Why the other options are wrong:**

   - (a) 20 — this would be 4% of 500.
   - (c) 40 — this would be 8% of 500.
   - (d) 50 — this is 10% of 500, not 6% of 500.

   **Remember for the exam:**

   - a% of b% of N = $\dfrac{a \times b}{100 \times 100} \times N$.
   - Order does not matter: 20% of 30% = 30% of 20% = 6%.
   - x% of y = y% of x. Example: 8% of 50 = 50% of 8 = 4.
   - Fractions to learn: 12.5% = 1/8, 20% = 1/5, 25% = 1/4, 33⅓% = 1/3, 50% = 1/2.

   </details>

12. **If a sum of money doubles itself in 8 years at simple interest, what is the rate of interest?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) 10%  
   (b) 12.5%  
   (c) 15%  
   (d) 20%

   answer: b — 12.5%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 12.5%.** If the sum doubles, the interest equals the principal (I = P). Then P = P × R × 8/100, so R = 100/8 = 12.5%.

   **Simple interest formula:** $I = \dfrac{P \times R \times T}{100}$, where P = principal, R = rate % per year, T = time in years.

   **Working:**

   Step 1: The amount doubles, so Amount = 2P, and Interest = 2P − P = P.

   Step 2: $P = \dfrac{P \times R \times 8}{100}$.

   Step 3: Cancel P: $1 = \dfrac{8R}{100} \Rightarrow R = \dfrac{100}{8} = 12.5\%$.

   **Check:** on 100 taka at 12.5%, interest per year = 12.5; in 8 years = 100. Amount = 200, which is double ✓.

   **Why the other options are wrong:**

   - (a) 10% → in 8 years interest = 80% of P; amount = 1.8P.
   - (c) 15% → interest = 120% of P; amount = 2.2P.
   - (d) 20% → interest = 160% of P; amount = 2.6P.

   **Remember for the exam:**

   - At SI, a sum becomes **n times** in T years when $R = \dfrac{100(n - 1)}{T}$ %.
   - Doubles: R × T = 100. So 10 years ↔ 10%, 8 years ↔ 12.5%, 5 years ↔ 20%.
   - Triples: R × T = 200. Four times: R × T = 300.
   - If a sum doubles in T years at SI, it triples in 2T years.

   </details>

13. **৮০ লক্ষ জনসংখ্যার একটি দেশে প্রতি হাজারে ৩০ জন মানুষ জন্মগ্রহণ করে। ৩ বছর পর দেশটির মোট জনসংখ্যা কত হবে?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: about 87,41,816 people** (≈ 87.42 lakh). 30 births per thousand is a 3% yearly growth, so after 3 years the population is 80,00,000 × (1.03)³ = 87,41,816.

   The question says: a country has a population of 80 lakh (8,000,000). Every year 30 people are born per thousand. What will the population be after 3 years?

   **Step 1: Turn "per thousand" into a percent.** 30 per 1,000 = 3 per 100 = **3%** growth each year.

   **Step 2: Growth is compound.** Each year the 3% is taken on that year's population (which already includes last year's births). So we use the compound growth formula:

   $P_n = P\left(1 + \dfrac{r}{100}\right)^n$

   **Step 3: Calculate.**

   - After year 1: 80,00,000 × 1.03 = 82,40,000
   - After year 2: 82,40,000 × 1.03 = 84,87,200
   - After year 3: 84,87,200 × 1.03 = **87,41,816**

   **Assumption:** the question gives only births, so deaths are ignored. If a death rate were also given, the growth rate would be (birth rate − death rate). If someone uses simple growth (3% × 3 = 9%), they get 87,20,000, which is wrong for population questions because growth compounds.

   (The entry has no options, so the answer is stated here.)

   **Remember for the exam:**

   - Population after n years: $P\left(1 + \dfrac{r}{100}\right)^n$.
   - Population n years **ago**: $\dfrac{P}{\left(1 + \frac{r}{100}\right)^n}$.
   - Net growth rate = birth rate − death rate (both per 1,000 → divide by 10 to get %).
   - Different rates in different years: multiply each factor, e.g. $P(1.05)(1.04)(0.98)$.
   - 1 lakh = 1,00,000; 10 lakh = 1 million; 1 crore = 100 lakh.

   </details>

14. **Mr. X uses 30% of his salary for one expense, 20% for another, and 10% for another. His remaining amount is 12,000 Taka. What is his total salary?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) 25,000TK  
   (b) 30,000TK  
   (c) 35,000TK  
   (d) 3,000TK

   answer: b — 30,000TK  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 30,000TK.** He spends 30% + 20% + 10% = 60% of his salary, so the 12,000 taka left over is the other 40%.

   **Why it is right**

   The whole salary is always 100%. First add up every part that is spent, then subtract from 100% to find the part that is left. That left-over percentage is the one the question gives you in taka.

   - Spent = 30% + 20% + 10% = 60%
   - Left = 100% − 60% = 40%
   - 40% of salary = 12,000
   - Salary = 12,000 × 100 / 40 = **30,000 taka**

   Check: 30% of 30,000 = 9,000; 20% = 6,000; 10% = 3,000. Total spent = 18,000, and 30,000 − 18,000 = 12,000 ✓

   **Why the other options are wrong**

   - (a) 25,000: 40% of 25,000 is only 10,000.
   - (c) 35,000: 40% of 35,000 is 14,000.
   - (d) 3,000: this is only the 10% expense, not the salary.

   **Remember for the exam**

   - If x% is left and that equals R, then **Total = R × 100 / x**.
   - Spending on different heads of the *same* salary is simply added (30 + 20 + 10). Do not multiply them.
   - If instead each expense is taken from *what remains* (e.g. 30% of salary, then 20% of the rest), multiply the left-over parts: 0.7 × 0.8 × ...

   </details>

15. **A man borrowed some money for 120 days. He asked the banker for the money and the banker charged Tk.360 interest @6% per annum. What was the amount heborrowed?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 891]*  
   (a) Tk. 18,000  
   (b) Tk.16,000  
   (c) Tk.15,000  
   (d) None of these

   answer: a — Tk. 18,000  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Tk. 18,000.** Banks count a year as 360 days (the *banker's rule*), so 120 days = 1/3 year and interest = P × 6% × 1/3 = 2% of P.

   **Why it is right**

   *Simple interest* is interest charged only on the original money borrowed (the *principal*, P). The formula is:

   $SI = \dfrac{P \times R \times T}{100}$, where R = rate per year (%) and T = time in years.

   When time is given in days, it is turned into years by dividing by the number of days in a year. Ordinary or banker's interest uses a **360-day year**, which is why the question says "the banker charged".

   - T = 120 / 360 = 1/3 year
   - 360 = P × 6 × (1/3) / 100 = 2P / 100
   - P = 360 × 100 / 2 = **18,000 taka**

   Check: 6% of 18,000 = 1,080 per year; one third of that = 360 ✓

   **Why the other options are wrong**

   - (b) 16,000 gives 320 taka interest; (c) 15,000 gives 300 taka.
   - (d) None of these: only true if you use a 365-day year (then P = 18,250). Since the banker charged the interest, the 360-day year is the intended one.

   **Remember for the exam**

   | Name | Days in a year | Formula with days d |
   |---|---|---|
   | Ordinary / banker's interest | 360 | P × R × d / (100 × 360) |
   | Exact interest | 365 | P × R × d / (100 × 365) |

   - Ordinary interest is always a little more than exact interest (smaller denominator).
   - Amount = P + SI.

   </details>

16. **A man bought some eggs of which 10% are rotten. He gives 80% of the remainder to his neighbors. Now he is left with 36 eggs. How many eggs he bought?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 891]*  
   (a) 40  
   (b) 100  
   (c) 201  
   (d) 72

   answer: c — 201  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 201 — the true answer is 200, and option (c) is a misprint of it.** 90% of the eggs are good, he keeps 20% of those, and 0.9 × 0.2 × x = 36 gives x = 200.

   **Why it is right**

   Work step by step on what is *left* each time. A percentage taken "of the remainder" applies to the new, smaller amount, not to the original.

   - Let the eggs bought = x.
   - Rotten = 10%, so good eggs = 90% of x = 0.9x.
   - He gives away 80% of the good eggs, so he keeps 20% of them = 0.2 × 0.9x = 0.18x.
   - 0.18x = 36, so x = 36 / 0.18 = **200**.

   Check: 10% of 200 = 20 rotten → 180 good; 80% of 180 = 144 given away → 180 − 144 = 36 left ✓

   No printed option is exactly 200. Option (c) 201 is the closest and is clearly a typing error for 200, so mark (c).

   **Why the other options are wrong**

   - (a) 40: 0.18 × 40 = 7.2 eggs left.
   - (b) 100: 0.18 × 100 = 18 eggs left.
   - (d) 72: 0.18 × 72 ≈ 13 eggs left.

   **Remember for the exam**

   - Successive "of the remainder" percentages are **multiplied**: kept fraction = (1 − 10%) × (1 − 80%) = 0.9 × 0.2 = 0.18.
   - Original = final ÷ kept fraction = 36 ÷ 0.18.
   - Quick test: the answer must make every step a whole number of eggs — 201 gives 20.1 rotten eggs, which is impossible.

   </details>

17. **১২% এর মুনাফা ২০০ টাকার মুনাফা ৯৬ টাকা হয় কত বছরে?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 448]]*  
   ক) ৪  
   খ) ৫  
   গ) ৬  
   ঘ) ৭

   answer: ক — ৪  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 4 years.** At 12% simple interest, 200 taka earns 24 taka a year, so 96 taka takes 96 ÷ 24 = 4 years.

   **Why it is right**

   The question asks: in how many years will 200 taka give 96 taka profit (interest) at 12% per year? In *simple interest* the interest is the same every year, because it is always calculated on the original principal.

   $SI = \dfrac{P \times R \times T}{100}$, so $T = \dfrac{SI \times 100}{P \times R}$

   - Interest for 1 year = 200 × 12 / 100 = 24 taka
   - T = 96 / 24 = **4 years**
   - Or directly: T = (96 × 100) / (200 × 12) = 9600 / 2400 = 4

   **Why the other options are wrong**

   - (খ) 5 years gives 120 taka.
   - (গ) 6 years gives 144 taka.
   - (ঘ) 7 years gives 168 taka.

   **Remember for the exam**

   - P = (SI × 100) / (R × T)
   - R = (SI × 100) / (P × T)
   - T = (SI × 100) / (P × R)
   - Amount A = P + SI. If the question gives the *amount*, subtract P first to get the interest.

   </details>

18. **কোন সংখ্যার ৩৭% থেকে ৩৭ বিয়োগ করলে বিয়োগফল ৩৭ হয়?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ৭৪  
   খ. ১১১  
   গ. ১৪৮  
   ঘ. ২০০

   answer: ঘ — ২০০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 200.** We need a number whose 37%, minus 37, equals 37. So 37% of it must be 74, and 74 ÷ 0.37 = 200.

   **Why it is right**

   Turn the sentence into an equation. Let the number be x.

   - 37% of x − 37 = 37
   - 0.37x = 37 + 37 = 74
   - x = 74 / 0.37 = 7400 / 37 = **200**

   Check: 37% of 200 = 74, and 74 − 37 = 37 ✓

   A fast way: 37% of x = 2 × 37, so x = 2 × 100 = 200. (If a% of x = a × k, then x = 100k.)

   **Why the other options are wrong**

   - (ক) 74: 37% of 74 = 27.38, and 27.38 − 37 is negative.
   - (খ) 111: 37% of 111 = 41.07; minus 37 = 4.07.
   - (গ) 148: 37% of 148 = 54.76; minus 37 = 17.76.

   **Remember for the exam**

   - x% of y = y% of x. (e.g. 37% of 200 = 200% of 37 = 74.)
   - "a% of a number is b" → number = b × 100 / a.
   - Always plug the answer back into the sentence; it takes five seconds and catches sign mistakes.

   </details>

19. **৪ টাকায় ৫ টি করে কিনে ৫ টাকায় ৪ টি করে বিক্রি করলে শতকরা কত লাভ হবে?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   **Ans:** ৫৬.২৫%

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: 56.25% profit.** One item costs 4/5 = 0.80 taka and sells for 5/4 = 1.25 taka, so the profit is 0.45 taka on 0.80 taka, which is 56.25%.

   **How to solve it**

   The question: buying 5 items for 4 taka and selling 4 items for 5 taka — what is the profit percentage? Profit percentage is always worked out on the **cost price** (CP), the price you paid.

   - CP of 1 item = 4 / 5 = 0.80 taka
   - SP (selling price) of 1 item = 5 / 4 = 1.25 taka
   - Profit per item = 1.25 − 0.80 = 0.45 taka
   - Profit % = 0.45 / 0.80 × 100 = **56.25%**

   **Cross-multiplying shortcut (no decimals)**

   Make the number of items the same: take LCM of 5 and 4 = 20 items.

   - CP of 20 items = 4 × 4 = 16 taka
   - SP of 20 items = 5 × 5 = 25 taka
   - Profit = 9 taka on 16 → 9/16 × 100 = 56.25%

   **Remember for the exam**

   - "Buy a items for x taka, sell b items for y taka" → Profit % = $\left(\dfrac{a \times y}{b \times x} - 1\right) \times 100$. Here (5 × 5)/(4 × 4) − 1 = 25/16 − 1 = 9/16.
   - A negative result means a loss.
   - Profit % and loss % are always on CP, never on SP.

   </details>

20. **যদি তেলের মূল্য ২৫% বৃদ্ধি পায় তবে তেলের ব্যবহার শতকরা কত কমালে তেল বাবদ খরচ বৃদ্ধি পাবে না?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   **Ans:** ২০%

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: 20%.** If the price becomes 1.25 times, use must become 1/1.25 = 0.8 times to keep spending the same — a cut of 20%.

   **How to solve it**

   The question: oil price rises by 25%; by what percentage must use (consumption) fall so that the money spent on oil does not rise?

   Expenditure = Price × Consumption. To keep expenditure fixed, consumption must fall by the same *factor* that the price rose.

   - Take old price = 100 and old use = 100 units. Spending = 10,000.
   - New price = 125. Use allowed = 10,000 / 125 = 80 units.
   - Fall = 100 − 80 = 20 units out of 100 = **20%**.

   Note it is **not** 25%. The cut is measured on the old use (100), but the price rise is measured on the old price, so the two percentages are different.

   **Formula**

   If the price rises by r%, reduce use by $\dfrac{r}{100 + r} \times 100\%$

   Here: 25 / 125 × 100 = 20%.

   **Remember for the exam**

   | Price change | Cut/raise in use to keep spending the same |
   |---|---|
   | Rise 25% | Cut 20% |
   | Rise 20% | Cut 16.67% (1/6) |
   | Rise 50% | Cut 33.33% (1/3) |
   | Fall 20% | Raise 25% |
   | Fall r% | Raise r/(100 − r) × 100% |

   </details>

21. **A tank is 40% full. If 16 liters of water is added to the tank, it becomes 4/5 full. The capacity of the tank is:** *[Petrobangla; Assistant Engineer 16/12/2022 compact it 72 (ET: N/A)]*  
   (a) 32 liters  
   (b) 35liters  
   (c) 40 liters  
   (d) 42 liters  
   **Ans: c**

   answer: c — 40 liters  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 40 liters.** The 16 litres take the tank from 40% full to 4/5 = 80% full, so 16 litres is 40% of the tank, and the full tank is 16 ÷ 0.4 = 40 litres.

   **Why it is right**

   First write both levels in the same form. 4/5 as a percentage is 4/5 × 100 = 80%.

   - Increase in level = 80% − 40% = 40% of the capacity
   - 40% of capacity = 16 litres
   - Capacity = 16 × 100 / 40 = **40 litres**

   Check: 40% of 40 = 16 litres at first; 16 + 16 = 32 litres = 4/5 of 40 ✓

   **Why the other options are wrong**

   - (a) 32 litres: that is the water after adding (80% of 40), not the capacity.
   - (b) 35 litres: 40% of 35 = 14, not 16.
   - (d) 42 litres: 40% of 42 = 16.8, not 16.

   **Remember for the exam**

   - Added amount ÷ (change in fraction) = capacity. Here 16 ÷ (4/5 − 2/5) = 16 ÷ 2/5 = 40.
   - Convert all levels to the same type (all fractions or all percentages) before subtracting.
   - The same trick works for "a bucket is 1/3 full; after removing 5 L it is 1/4 full" → 5 ÷ (1/3 − 1/4) = 60 L.

   </details>

22. **In a class of 24 students, one half of the student take higher math & one third take physics and one fourth take both. How many take neither?** *[Petrobangla; Assistant Engineer 16/12/2022 compact it 72 (ET: N/A)]*  
   (a) 14  
   (b) 15  
   (c) 10  
   (d) 8  
   **Ans: c**

   answer: c — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 10.** 12 take maths and 8 take physics, but 6 are counted twice, so 12 + 8 − 6 = 14 take at least one subject and 24 − 14 = 10 take neither.

   **Why it is right**

   This is a two-set problem. Let M = students taking higher maths and P = students taking physics. The *union* M ∪ P means "students taking at least one of them". Students in both groups are counted in M and again in P, so we subtract them once.

   $n(M \cup P) = n(M) + n(P) - n(M \cap P)$

   - n(M) = 1/2 × 24 = 12
   - n(P) = 1/3 × 24 = 8
   - n(both) = 1/4 × 24 = 6
   - n(at least one) = 12 + 8 − 6 = 14
   - Neither = 24 − 14 = **10**

   The "neither" students are the part outside both circles in the Venn diagram below.

   ![Venn diagram of two overlapping circles inside a rectangle, with only the region outside both circles shaded, showing the elements that belong to neither set](images/math-venn-neither-region-complement-of-union.png)
   *Figure: The shaded region outside both circles is "neither" = Total − n(A ∪ B). Source: Wikimedia Commons (Venn1000.svg).*

   **Why the other options are wrong**

   - (a) 14: this is the number taking *at least one* subject, not neither.
   - (b) 15 and (d) 8: no correct step gives these.

   **Remember for the exam**

   - Neither = Total − [n(A) + n(B) − n(A ∩ B)]
   - Only A = n(A) − n(A ∩ B) → here 12 − 6 = 6 take only maths; only physics = 8 − 6 = 2.
   - Three sets: n(A ∪ B ∪ C) = A + B + C − (A∩B) − (B∩C) − (A∩C) + (A∩B∩C).

   </details>

23. **কোন আসল ৫ বছরে সরল সুদে বৃদ্ধি পেয়ে ১০,০০০ টাকা এবং ১০ বছরে বৃদ্ধি পেয়ে ১২,০০০ টাকা হবে?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 74 (ET: N/A)]*  
   ক) ৫০০০ টাকা  
   খ) ৬,৫০০ টাকা  
   গ) ৮০০০ টাকা  
   ঘ) ৯,৫০০ টাকা  
   **Ans: গ**

   answer: গ — ৮০০০ টাকা  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 8,000 taka.** From year 5 to year 10 the amount grows by 2,000 taka, so the interest for 5 years is 2,000 taka. The principal is 10,000 − 2,000 = 8,000 taka.

   **Why it is right**

   The question: what principal grows to 10,000 taka in 5 years and to 12,000 taka in 10 years at simple interest?

   In *simple interest*, the interest each year is the same, because it is always charged on the original principal (P). So equal time periods give equal interest.

   - Amount after 10 years − amount after 5 years = 12,000 − 10,000 = 2,000 taka
   - This 2,000 taka is the interest for the extra 5 years.
   - So the interest for the first 5 years is also 2,000 taka.
   - P = 10,000 − 2,000 = **8,000 taka**

   Bonus: rate = (2,000 × 100) / (8,000 × 5) = 5% per year.

   Check: 8,000 + 8,000 × 5% × 10 = 8,000 + 4,000 = 12,000 ✓

   **Why the other options are wrong**

   - (ক) 5,000: would need 5,000 interest in 5 years but only 2,000 in the next 5 — impossible in simple interest.
   - (খ) 6,500 and (ঘ) 9,500: the 5-year interest would be 3,500 and 500, not the 2,000 shown by the second period.

   **Remember for the exam**

   - Amount A₁ after t₁ years and A₂ after t₂ years → interest per year = (A₂ − A₁) / (t₂ − t₁).
   - P = A₁ − t₁ × (interest per year).
   - This "equal growth" trick works only for simple interest, not compound interest.

   </details>

24. **একটি পরীক্ষায় ৫২% শিক্ষার্থী বাংলায় এবং ৪২% শিক্ষার্থী ইংরেজীতে অকৃতকার্য হয়। উভয় বিষয়ে অকৃতকার্য শিক্ষার্থী ১৭% হলে উভয় বিষয়ে কৃতকার্য শিক্ষার্থী?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 74 (ET: N/A)]*  
   ক) ২৩%  
   খ) ২৭%  
   গ) ২৮%  
   ঘ) ৩৩%  
   **Ans: ক**

   answer: ক — ২৩%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 23%.** Students failing at least one subject = 52 + 42 − 17 = 77%, so students passing both = 100 − 77 = 23%.

   **Why it is right**

   The question: 52% failed in Bangla, 42% failed in English and 17% failed in both. What percentage passed in both subjects?

   Let B = failed Bangla, E = failed English. A student who passed both is a student who is in *neither* failure group.

   - Failed at least one = n(B) + n(E) − n(both) = 52 + 42 − 17 = 77%
   - We subtract 17 once because those students were counted in both 52 and 42.
   - Passed both = 100 − 77 = **23%**

   ![Venn diagram of two overlapping circles inside a rectangle, with only the region outside both circles shaded, showing the elements that belong to neither set](images/math-venn-neither-region-complement-of-union.png)
   *Figure: Here the two circles are "failed Bangla" and "failed English"; the shaded outside region is "passed both". Source: Wikimedia Commons (Venn1000.svg).*

   **Why the other options are wrong**

   - (খ) 27%, (গ) 28%, (ঘ) 33%: none of these follows from the formula. The usual slip is forgetting the double count: 52 + 42 = 94% "failed", leaving only 6%, which is also wrong. The overlap of 17% must be subtracted once.

   **Remember for the exam**

   - Passed both = 100 − (Fail A + Fail B − Fail both).
   - Only Bangla failed = 52 − 17 = 35%; only English failed = 42 − 17 = 25%.
   - If the question gives a number of students who passed both (say 230), the total = 230 × 100 / 23 = 1,000.

   </details>

25. **১০০ টাকায় ১২টি কলা ক্রয় করে, ১২০ টাকায় ১০টি কলা বিক্রয় করলে শতকরা লাভ হবে?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 74 (ET: N/A)]*  
   ক) ২২%  
   খ) ৩০%  
   গ) ৩৩%  
   ঘ) ৪৪%  
   **Ans: ঘ**

   answer: ঘ — ৪৪%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 44%.** Buying 12 bananas for 100 taka and selling 10 for 120 taka: cost of one = 100/12 taka, selling price of one = 12 taka, and the profit is 44% of the cost.

   **Why it is right**

   Profit percentage is always worked out on the *cost price* (CP).

   - CP of 1 banana = 100 / 12 = 25/3 ≈ 8.33 taka
   - SP of 1 banana = 120 / 10 = 12 taka
   - Profit per banana = 12 − 25/3 = 11/3 ≈ 3.67 taka
   - Profit % = (11/3) ÷ (25/3) × 100 = 11/25 × 100 = **44%**

   **Shortcut with equal quantities**

   Take LCM(12, 10) = 60 bananas.

   - CP of 60 = 100 × 5 = 500 taka
   - SP of 60 = 120 × 6 = 720 taka
   - Profit = 220 on 500 → 44%

   **Why the other options are wrong**

   - (খ) 30%: this is the "divide by SP" mistake: (12 − 8.33)/12 × 100 ≈ 30.6%. Profit % must be on CP.
   - (ক) 22% and (গ) 33%: these come from rounding or LCM slips; no correct method gives them.

   **Remember for the exam**

   - "Buy a for x, sell b for y" → Profit % = $\left(\dfrac{a \times y}{b \times x} - 1\right) \times 100$ = (12 × 120)/(10 × 100) − 1 = 1.44 − 1 = 0.44 → 44%.
   - Profit % = (SP − CP) / CP × 100; Loss % = (CP − SP) / CP × 100.

   </details>

26. **Alom sold a radio at the cost of 1950 taka at a loss of 25%. At what cost will he have to sell it to get a profit of 30%?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) 4000  
   b) 3380  
   c) 3580  
   d) 3400

   answer: b — 3380  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3380.** Selling at 1950 taka is a 25% loss, so 1950 is 75% of the cost; the cost is 1950 ÷ 0.75 = 2600 taka, and a 30% profit needs 2600 × 1.30 = 3380 taka.

   **Why it is right**

   *Cost price* (CP) is what Alom paid; *selling price* (SP) is what he gets. Profit and loss percentages are always taken on CP.

   - A 25% loss means SP = (100 − 25)% of CP = 75% of CP.
   - 0.75 × CP = 1950 → CP = 1950 / 0.75 = **2600 taka**
   - For a 30% profit: SP = 130% of CP = 1.30 × 2600 = **3380 taka**

   One-line method: new SP = old SP × (100 + new gain) / (100 − old loss) = 1950 × 130 / 75 = 3380.

   **Why the other options are wrong**

   - (a) 4000: that would be a profit of about 54% on 2600.
   - (c) 3580: about 37.7% profit.
   - (d) 3400: about 30.8% profit — close, but not exactly 30%.

   **Remember for the exam**

   - CP = SP × 100 / (100 + gain%) or SP × 100 / (100 − loss%)
   - SP = CP × (100 + gain%) / 100 or CP × (100 − loss%) / 100
   - Change from one profit/loss to another: SP₂ = SP₁ × (100 ± r₂) / (100 ± r₁), using + for gain and − for loss.

   </details>

27. **The loss is 30% when 10 lemons are sold per taka. How many lemons are to be sold per taka to make a profit of 40%?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) 2  
   b) 6  
   c) 5  
   d) 10

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 5.** Selling 10 lemons for 1 taka is a 30% loss, so 1 taka is 70% of their cost. For a 40% profit he needs 140% of the cost = 2 taka for those 10 lemons, which is 5 lemons per taka.

   **Why it is right**

   Work with the same 10 lemons and compare the two selling prices (SP). Both are percentages of the same *cost price* (CP).

   - At a 30% loss: SP = 70% of CP. SP of 10 lemons = 1 taka.
   - At a 40% profit: SP = 140% of CP.
   - 140% is exactly 2 times 70%, so the new SP of 10 lemons = 2 × 1 = 2 taka.
   - 10 lemons for 2 taka = **5 lemons for 1 taka**.

   Check with numbers: CP of 10 lemons = 1 / 0.7 = 10/7 taka. 140% of 10/7 = 2 taka ✓

   **Why the other options are wrong**

   - (a) 2: 2 lemons per taka would mean 10 lemons sell for 5 taka, a profit of 250%.
   - (b) 6: SP of 10 lemons = 10/6 taka, a profit of only about 17%.
   - (d) 10: the original rate, which gives the 30% loss.

   **Remember for the exam**

   - "n items per taka" problems: new n = old n × (100 − loss%) / (100 + gain%) = 10 × 70 / 140 = 5.
   - If the loss changes to a gain, the number of items per taka must go **down** (you give fewer items for the same taka).

   </details>

28. **Ahmed sold a t-shirt for TK. 810, and gain 8%. How much did he purchase it for?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*  
   a. Tk. 750  
   b. Tk. 875  
   c. Tk. 745  
   d. Tk. 756

   answer: a — Tk. 750  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Tk. 750.** A gain of 8% means the selling price 810 is 108% of the cost, so the cost = 810 ÷ 1.08 = 750 taka.

   **Why it is right**

   Gain is taken on the *cost price* (CP), so selling price (SP) = CP + 8% of CP = 108% of CP.

   - 1.08 × CP = 810
   - CP = 810 × 100 / 108 = **750 taka**

   Check: 8% of 750 = 60, and 750 + 60 = 810 ✓

   **Why the other options are wrong**

   - (b) 875: more than the selling price, so it would be a loss.
   - (c) 745: 8% of 745 = 59.6, giving SP 804.6.
   - (d) 756: 8% of 756 = 60.48, giving SP 816.48. (A common trap: 810 − 8% of 810 = 745.2 — wrong, because the 8% is on CP, not SP.)

   **Remember for the exam**

   - CP = SP × 100 / (100 + gain%)
   - CP = SP × 100 / (100 − loss%)
   - Never subtract the percentage from the SP; always divide by (1 + r) or (1 − r).

   </details>

29. **A restaurant makes 20% profit after selling a set menu at a discount of 20%. What is the percentage increase of marked price?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*  
   a. 30%  
   b. 20%  
   c. 40%  
   d. 50%

   answer: d — 50%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 50%.** After a 20% discount the price is 80% of the marked price, and this must equal 120% of the cost. So 0.8 M = 1.2 C, which gives M = 1.5 C — the marked price is 50% above cost.

   **Why it is right**

   Three prices are involved:

   - *Cost price* (C): what the restaurant spends.
   - *Marked price* (M): the price written on the menu.
   - *Selling price* (S): what the customer finally pays after the discount.

   Discount is taken on M. Profit is taken on C.

   - S = M − 20% of M = 0.8 M
   - S = C + 20% of C = 1.2 C
   - 0.8 M = 1.2 C → M = 1.2 / 0.8 × C = 1.5 C
   - So the marked price is **50% more** than the cost.

   Check with C = 100: M = 150, 20% off → 120, profit 20 on 100 = 20% ✓

   **Why the other options are wrong**

   - (b) 20%: M = 120; after 20% off, S = 96 — a loss.
   - (a) 30%: S = 0.8 × 130 = 104, only 4% profit.
   - (c) 40%: S = 0.8 × 140 = 112, only 12% profit.

   **Remember for the exam**

   - Marked price above cost: $\dfrac{M}{C} = \dfrac{100 + \text{gain\%}}{100 - \text{discount\%}}$
   - Here (100 + 20)/(100 − 20) = 120/80 = 1.5 → 50% above cost.
   - Discount is always on the marked price; profit/loss is always on the cost price.

   </details>

30. **A lamp is manufactured to sell for $35.00, which yields a profit of 25% of cost. If the profit is to be reduced to 15% of cost, what will be the new retail price of the lamp?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) $21.00  
   b) $28.00  
   c) $31.50  
   d) $32.20

   answer: d — $32.20  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) $32.20.** $35 is 125% of the cost, so the cost is 35 ÷ 1.25 = $28. A 15% profit on $28 gives 28 × 1.15 = $32.20.

   **Why it is right**

   "Profit of 25% of cost" means the profit is measured on the *cost price* (C).

   - Selling price = C + 25% of C = 1.25 C = $35
   - C = 35 / 1.25 = **$28**
   - New price at 15% profit = 1.15 × 28 = **$32.20**

   Check: 15% of 28 = 4.20, and 28 + 4.20 = 32.20 ✓

   **Why the other options are wrong**

   - (a) $21.00: below the cost of $28, so it is a loss.
   - (b) $28.00: this is the cost itself, with zero profit.
   - (c) $31.50: this is 35 × 0.90 — the trap of cutting the old price by the 10-point difference. Profit must be recalculated on cost.

   **Remember for the exam**

   - Find the cost first, then apply the new percentage to the cost.
   - New SP = Old SP × (100 + new gain) / (100 + old gain) = 35 × 115 / 125 = 32.20.
   - Profit % on cost ≠ profit % on selling price. Here $7 profit is 25% of cost but only 20% of the $35 price.

   </details>

31. **A manufacturer sells three products i.e. A, B and C Product A costs 200 and sells for 250. Product B costs 150 and sells for 180, product C costs 1000 and sells for 110. On which product, he has maximum percentage of profit?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) B only  
   b) A and B both  
   c) A only  
   d) C only

   answer: c — A only  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) A only.** Product A makes 50 on 200 = 25%, product B makes 30 on 150 = 20%, and product C (cost 1000, sale 110) makes a big loss. So A has the highest profit percentage.

   **Why it is right**

   Profit % = (Selling price − Cost price) / Cost price × 100. Compare the percentages, not the taka amounts.

   | Product | Cost | Sale | Profit | Profit % |
   |---|---|---|---|---|
   | A | 200 | 250 | 50 | 50/200 = **25%** |
   | B | 150 | 180 | 30 | 30/150 = 20% |
   | C | 1000 | 110 | −890 | loss of 89% |

   Even if C's cost was a misprint for 100 (cost 100, sale 110), its profit would be only 10%. Either way A is the best.

   **Why the other options are wrong**

   - (a) B only: 20% is less than A's 25%.
   - (b) A and B both: they are not equal (25% vs 20%).
   - (d) C only: C is a loss (or 10% if the cost is 100), the lowest of the three.

   **Remember for the exam**

   - To compare deals, always convert to **percentage of cost**; a bigger taka profit can still be a smaller percentage.
   - Quick ratio check: SP/CP → A = 1.25, B = 1.20, C = 0.11. The biggest ratio has the biggest profit %.

   </details>

32. **A wholesaler sells goods to a retailer at a profit of 20%. The retailer sells to the customer, who pays 80% more than the cost of the wholesaler. What is the retailer's profit?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 109 (ET: N/A)]*  
   (a) 40%  
   (b) 50%  
   (c) 60%  
   (d) 70%

   answer: b — 50%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 50%.** Take the wholesaler's cost as 100. He sells to the retailer at 120. The customer pays 80% more than 100, i.e. 180. The retailer gains 180 − 120 = 60 on his cost of 120, which is 50%.

   **Why it is right**

   Each seller's profit % is measured on **his own** cost price. The retailer's cost is the price he paid the wholesaler, not the wholesaler's cost.

   - Wholesaler's cost = 100 (an easy number to work with)
   - Retailer's cost = 100 + 20% = 120
   - Customer pays = 100 + 80% of 100 = 180
   - Retailer's profit = 180 − 120 = 60
   - Retailer's profit % = 60 / 120 × 100 = **50%**

   Using factors: 1.2 × (1 + r) = 1.8 → 1 + r = 1.5 → r = 50%.

   **Why the other options are wrong**

   - (c) 60%: this is 80% − 20%; percentages in a chain cannot be subtracted like this.
   - (a) 40% and (d) 70%: no correct step leads to these.

   **Remember for the exam**

   - In a chain of sellers, multiply the factors: final price = cost × (1 + r₁) × (1 + r₂) × ...
   - Two successive gains a% and b% = (a + b + ab/100)%. Check: 20 + 50 + 20 × 50/100 = 80% ✓
   - Base 100 is the fastest way to solve such chain questions.

   </details>

33. **The selling price of an article is Tk 39. If its cost price is numerically equal to its profit percent, then the cost price is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 949]*  
   (a) 13  
   (b) 17  
   (c) 30  
   (d) 35

   answer: c — 30  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 30.** If the cost price is x taka, the profit is x%. Then SP = x + x·x/100 = 39, which gives x = 30. Check: 30% of 30 = 9, and 30 + 9 = 39.

   **Why it is right**

   Let the cost price (CP) = x. The question says profit % = x as well.

   - Profit = x% of x = x²/100
   - SP = CP + profit → x + x²/100 = 39
   - Multiply by 100: x² + 100x − 3900 = 0
   - Factorise: (x − 30)(x + 130) = 0
   - x = 30 or x = −130. A price cannot be negative, so **CP = 30 taka**.

   **Fast method in the exam:** just test the options.

   - (c) 30 → 30% of 30 = 9 → SP = 39 ✓

   **Why the other options are wrong**

   - (a) 13 → 13% of 13 = 1.69 → SP = 14.69
   - (b) 17 → 17% of 17 = 2.89 → SP = 19.89
   - (d) 35 → 35% of 35 = 12.25 → SP = 47.25

   **Remember for the exam**

   - SP = CP × (100 + gain%) / 100. When CP and gain% are the same unknown, you get a quadratic.
   - For quadratic word problems, **plugging in options** is usually faster than solving.
   - Reject negative roots for prices, lengths, ages and counts.

   </details>

34. **A man spends 75% of his income. His income increases by 20% and his expenditure increases by 15%. His savings are then increased by-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) 5%  
   (b) 10%  
   (c) 23%  
   (d) 35%

   answer: d — 35%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 35%.** Take income = 100: spending 75, savings 25. New income 120, new spending 75 × 1.15 = 86.25, new savings 33.75. The savings rise by 8.75 on 25, which is 35%.

   **Why it is right**

   Savings = Income − Expenditure. Work out the old and new savings, then the percentage change.

   - Old: income 100, expenditure 75, savings 25
   - Income +20% → 120
   - Expenditure +15% → 75 × 1.15 = 86.25
   - New savings = 120 − 86.25 = 33.75
   - Increase = 33.75 − 25 = 8.75
   - % increase = 8.75 / 25 × 100 = **35%**

   **Why the other options are wrong**

   - (a) 5%: this is just 20% − 15%, a common trap.
   - (b) 10% and (c) 23%: no correct step gives these.

   **Remember for the exam**

   - Always take income = 100 in income–expense–saving problems.
   - Change in savings = (Change in income) − (Change in expenditure) in **taka**, not in %: 20 − 11.25 = 8.75.
   - % change in savings = that taka change ÷ old savings × 100.

   </details>

35. **A shopkeeper lost 7.5% by selling an article. If he had bought it at 10% less and sold it for Tk 31 more, he would have gained 20%. Find the cost price of the article.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) 50 TK  
   (b) 125 TK  
   (c) 200 TK  
   (d) 300 TK

   answer: c — 200 TK  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 200 TK.** Let the cost be C. Actual selling price = 0.925C. In the "what if" case, cost = 0.9C and selling price = 1.2 × 0.9C = 1.08C. The difference 1.08C − 0.925C = 0.155C = 31, so C = 200.

   **Why it is right**

   There are two situations. Write the selling price (SP) for each in terms of the original cost price C.

   Actual case (7.5% loss):

   - SP₁ = C − 7.5% of C = 0.925 C

   "What if" case (bought 10% cheaper, sold for 31 more, 20% gain):

   - New cost = 0.9 C
   - SP₂ = 0.9 C × 1.2 = 1.08 C

   The second SP is 31 taka more than the first:

   - 1.08 C − 0.925 C = 31
   - 0.155 C = 31
   - C = 31 / 0.155 = **200 taka**

   Check: SP₁ = 185. New cost = 180, 20% gain → 216. 216 − 185 = 31 ✓

   **Why the other options are wrong**

   - (a) 50 → difference = 0.155 × 50 = 7.75
   - (b) 125 → difference = 19.375
   - (d) 300 → difference = 46.5

   **Remember for the exam**

   - Write every price in terms of **one** unknown (the original CP) and subtract.
   - A gain on a *new* cost is taken on the new cost (1.2 × 0.9C), not on the old one.
   - Option-testing works well here: only C = 200 makes the difference exactly 31.

   </details>

36. **If a pen is sold at taka 55 it makes a profit of 10%. What is its purchase cost?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 50  
   খ. 110  
   গ. 45  
   ঘ. 60

   answer: ক — 50  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 50.** A 10% profit means the selling price 55 is 110% of the cost, so the cost = 55 ÷ 1.10 = 50 taka.

   **Why it is right**

   Profit % is measured on the *cost price* (CP).

   - SP = CP + 10% of CP = 1.10 CP
   - 1.10 CP = 55 → CP = 55 × 100 / 110 = **50 taka**

   Check: 10% of 50 = 5, and 50 + 5 = 55 ✓

   **Why the other options are wrong**

   - (খ) 110: that is the "110%" figure, not a price; it is more than the SP.
   - (গ) 45: 10% of 45 = 4.5, giving SP 49.5.
   - (ঘ) 60: more than 55, so selling at 55 would be a loss.

   **Remember for the exam**

   - CP = SP × 100 / (100 + gain%) ; CP = SP × 100 / (100 − loss%)
   - Trap: 55 − 10% of 55 = 49.5 is wrong, because the 10% is on CP, not SP.

   </details>

37. **What is 3% of 0.07?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 21  
   খ. 0.21  
   গ. 0.021  
   ঘ. 0.0021

**একটি দ্রব্য ১৯২০ টাকায় বিক্রি করে যে শতাংশ লাভ হয়, তা একই দ্রব্য ১২৮০ টাকায় বিক্রি করলে যে শতাংশ ক্ষতি হয়, সেই শতাংশের সমান। তাহলে ২৫% লাভ করতে হলে দ্রব্যটি কত টাকায় বিক্রি করতে হবে?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 47]]*
   ক. ২০০০ টাকা
   খ. ২২০০ টাকা
   গ. ২৪০০ টাকা
   ঘ. ২৩০০ টাকা
   answer: ক — ২০০০ টাকা

   <details>
   <summary><b>Explanation</b></summary>

   দ্রব্যটির ক্রয়মূল্য = (১৯২০ + ১২৮০) / ২ = ১৬০০ টাকা। ২৫% লাভে বিক্রয়মূল্য = ১৬০০ * ১.২৫ = ২০০০ টাকা।

   </details>

   answer: ঘ — 0.0021  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 0.0021.** 3% of 0.07 = 0.03 × 0.07 = 0.0021.

   **Why it is right**

   "Percent" means "per hundred", so 3% = 3/100 = 0.03. "Of" means multiply.

   - 3% of 0.07 = 3/100 × 0.07 = 0.21/100 = **0.0021**

   Counting decimal places: 3 × 7 = 21. 0.03 has 2 decimal places and 0.07 has 2, so the answer needs 4 decimal places → 0.0021.

   **Why the other options are wrong**

   - (ক) 21: forgets every decimal point.
   - (খ) 0.21: this is 3 × 0.07 (forgets to divide by 100).
   - (গ) 0.021: one decimal place short; this would be 30% of 0.07.

   **Remember for the exam**

   - x% of y = x × y / 100, and x% of y = y% of x.
   - Moving from 3% to 30% to 300% multiplies the answer by 10 each time: 0.0021 → 0.021 → 0.21.
   - When multiplying decimals, the number of decimal places in the answer = total decimal places in the two numbers.

   </details>

38. **একটি পেনড্রাইভ বিক্রয়ে দোকানদার ৫% ডিসকাউন্ট দেয়। ৭% ডিসকাউন্টে তার ১৫ টাকা কম লাভ হত। পেনড্রাইভটির তালিকা মূল্য কত টাকা?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) ৬১৭  
   (b) ৭১২  
   (c) ৭৮৩  
   (d) ৭৫০

   answer: d — ৭৫০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 750.** The cost does not change, so the 15 taka less profit is exactly the extra discount: 7% − 5% = 2% of the list price = 15 taka, which gives a list price of 750 taka.

   **Why it is right**

   The question: a shop gives a 5% discount on a pen drive. At a 7% discount the profit would be 15 taka less. What is the list (marked) price?

   Profit = Selling price − Cost. The cost is fixed, so any fall in selling price is the same fall in profit. *Discount* is always taken on the list price (L).

   - SP at 5% discount = 0.95 L
   - SP at 7% discount = 0.93 L
   - Fall in SP = 0.02 L = 15 taka
   - L = 15 / 0.02 = **750 taka**

   Check: 5% of 750 = 37.5 and 7% of 750 = 52.5; the difference is 15 ✓

   **Why the other options are wrong**

   - (a) 617 → 2% = 12.34
   - (b) 712 → 2% = 14.24
   - (c) 783 → 2% = 15.66

   **Remember for the exam**

   - Difference of two discounts on the same item = (d₂ − d₁)% of list price.
   - Successive discounts a% then b% = single discount of (a + b − ab/100)%. E.g. 20% then 10% = 28%, not 30%.

   </details>

39. **300 মিলিলিটারের মিশ্রণে 12% লবণ আছে, যদি এর সাথে 200 মিলিলিটার পানি মিলানো হয় নতুন মিশ্রণে লবণের পরিমাণ কত শতাংশ?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) ৭.২%  
   (b) ৭.৫%  
   (c) ৬.৯%  
   (d) ৮%

   answer: a — ৭.২%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 7.2%.** 12% of 300 ml is 36 ml of salt. Adding 200 ml of water makes 500 ml but leaves the salt at 36 ml, so the new strength is 36/500 × 100 = 7.2%.

   **Why it is right**

   The question: a 300 ml mixture has 12% salt. If 200 ml of water is added, what percentage of the new mixture is salt?

   When only water is added, the **amount of salt stays the same**; only the total volume grows.

   - Salt = 12% of 300 = 36 ml
   - New volume = 300 + 200 = 500 ml
   - Salt % = 36 / 500 × 100 = **7.2%**

   Ratio method: new % = old % × old volume / new volume = 12 × 300 / 500 = 7.2%.

   **Why the other options are wrong**

   - (b) 7.5%: would need 37.5 ml of salt.
   - (c) 6.9%: would need 34.5 ml of salt.
   - (d) 8%: comes from 12 × 2/3 — wrongly using 200/300 instead of 300/500.

   **Remember for the exam**

   - Adding water: the solute (salt, sugar, alcohol) is constant → % × volume stays the same: C₁V₁ = C₂V₂.
   - Removing water (evaporation): same idea, the volume shrinks so the % rises.
   - To find water to add for a target %: V₂ = C₁V₁ / C₂, water = V₂ − V₁.

   </details>

40. **The price of a pen is 25% more than the price of a book. The price of a pen holder is 50% more than the price of the book. By what percentage is the price of the pen holder more than the price of the pen?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 970]*  
   (a) 20%  
   (b) 25%  
   (c) 35%  
   (d) 15%

   answer: a — 20%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 20%.** Take the book's price as 100. The pen is 125 and the pen holder is 150. The holder is 25 more than the pen, and 25 out of 125 is 20%.

   **Why it is right**

   "A is r% more than B" means the difference is divided by **B** (the thing after "than").

   - Book = 100
   - Pen = 100 + 25% = 125
   - Pen holder = 100 + 50% = 150
   - Pen holder − Pen = 150 − 125 = 25
   - % more than the pen = 25 / 125 × 100 = **20%**

   **Why the other options are wrong**

   - (b) 25%: this is 50% − 25%, which compares with the book's price, not the pen's. A trap.
   - (c) 35% and (d) 15%: no correct step gives these.

   **Remember for the exam**

   - "A is r% more than B" → (A − B)/B × 100.
   - "B is r% less than A" → (A − B)/A × 100. The base is different, so the two answers are different.
   - If A is r% more than B, then B is r/(100 + r) × 100 % less than A. E.g. 25% more → 20% less.

   </details>

41. **The difference of two numbers is 20% of the larger number. If the smaller number is 20, then the larger number is-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 25  
   (b) 65  
   (c) 40  
   (d) 60

   answer: a — 25  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 25.** If the difference is 20% of the larger number, the smaller number is the other 80% of it. So 80% of L = 20, giving L = 25.

   **Why it is right**

   Let the larger number be L.

   - Difference = L − smaller = 20% of L = 0.2 L
   - So smaller = L − 0.2 L = 0.8 L
   - 0.8 L = 20 → L = 20 / 0.8 = **25**

   Check: 25 − 20 = 5, and 5 is 20% of 25 ✓

   **Why the other options are wrong**

   - (c) 40: difference = 20, which is 50% of 40.
   - (d) 60: difference = 40, about 67% of 60.
   - (b) 65: difference = 45, about 69% of 65.

   **Remember for the exam**

   - If A is r% less than B, then A = (100 − r)% of B.
   - Here "smaller is 20% less than larger" → smaller = 80% of larger.
   - Do not confuse it with "difference is 20% of the *smaller*": then L = 1.2 × 20 = 24.

   </details>

### Off-topic / Misplaced (GK, Web & Security) (3)

1. **একটি অফিসের কর্মচারীর ১০০০ টাকার কম সেলারে বের করার এবং ১০% কমিশন যুক্ত করার এক্সেল syntax লিখুন। HTML এর কোন tag ব্যবহার করে স্ক্রলিং text করা হয়।** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 475]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Excel — `=IF(A2<1000, A2*1.1, A2)` (or `=IF(A2<1000, A2*10%, 0)` for the commission alone); HTML — the `<marquee>` tag makes scrolling text.**

   The question has two parts: (1) write the Excel syntax to find employees whose salary is below 1000 taka and add a 10% commission; (2) name the HTML tag that makes scrolling text.

   **Part 1: Excel IF function**

   The `IF` function checks a condition and returns one value when it is TRUE and another when it is FALSE. Its syntax is:

   ```text
   IF(logical_test, value_if_true, [value_if_false])
   ```

   Suppose the salaries are in column A, starting at A2.

   ```text
   =IF(A2<1000, A2*1.1, A2)
   ```

   - `A2<1000` is the test: is the salary below 1000?
   - If yes, `A2*1.1` returns salary + 10% (for 900 → 990).
   - If no, it returns the salary unchanged.

   To show only the commission in its own column, use `=IF(A2<1000, A2*10%, 0)`. Drag the formula down to fill every row.

   **Part 2: HTML scrolling text**

   ```html
   <marquee direction="left" scrollamount="5">Welcome to our office</marquee>
   ```

   The `<marquee>` tag moves text or images across the page. Attributes such as `direction` (left, right, up, down), `loop` and `scrollamount` (speed) control the movement. It was never part of the HTML standard and is **deprecated in HTML5**, so modern pages use CSS animations instead. For an exam answer, `<marquee>` is still the expected tag.

   **Remember for the exam**

   - Excel functions start with `=`. `IF` takes 3 arguments: test, value-if-true, value-if-false.
   - Nested IF: `=IF(A2<1000, A2*1.1, IF(A2<2000, A2*1.05, A2))`.
   - `COUNTIF(A2:A100,"<1000")` counts how many salaries are below 1000; `SUMIF` adds them.
   - `<marquee>` = scrolling, `<blink>` = blinking (both obsolete).

   </details>

2. **SQL ইনজেকশন Attack কি এবং এটি কিভাবে ক্ষতি করে?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 476]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: SQL injection is an attack in which a hacker types SQL code into an input field so that the database runs the hacker's command. It can bypass login, steal or change data, or even delete whole tables.**

   **What it is**

   *SQL* (Structured Query Language) is the language used to talk to a database. Many websites build a query by gluing the user's input straight into an SQL string. If the input is not checked, an attacker can type SQL code instead of normal data, and that code becomes part of the query.

   **How it works**

   A login page might build this query:

   ```sql
   SELECT * FROM users WHERE username = 'INPUT1' AND password = 'INPUT2';
   ```

   If the attacker types `' OR '1'='1` as the password, the query becomes:

   ```sql
   SELECT * FROM users WHERE username = 'admin' AND password = '' OR '1'='1';
   ```

   Because `'1'='1'` is always true, the condition is true for every row, and the attacker gets in without knowing the password.

   **The damage it can do**

   - Bypass login and gain admin rights.
   - Steal private data such as passwords, emails and bank details.
   - Change or delete data (for example by adding `; DROP TABLE users;`).
   - Overload or crash the database server.
   - Hurt the organisation's reputation and customers' trust.

   **Remember for the exam**

   | Type | Idea |
   |---|---|
   | Error-based | Uses database error messages to learn the table structure |
   | Union-based | Uses `UNION` to join results from other tables |
   | Blind (Boolean / time-based) | No output is shown; the attacker guesses from page changes or delays like `SLEEP()` |

   **Prevention:** prepared statements (parameterized queries), input validation, stored procedures, ORM frameworks, least-privilege database accounts, and generic error messages.

   </details>

3. **কোন বোমায় মানুষ মরে, কিন্তু কোন স্থাপনার ক্ষতি হয় না?** *[Bankers' Selection Committee Secretariat Post: Senior Office (ICT); Date: 17 May, 2024 Exam Taker: ANZA; Post: 156, MCQ [compact it 404]]*  
   ক. নাপাম  
   খ. নিউট্রন  
   গ. হাইড্রোজেন  
   ঘ. এটম

   answer: খ — নিউট্রন  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Neutron bomb.** A neutron bomb kills living things mainly with a burst of neutron radiation, while its blast is kept small, so buildings suffer much less damage.

   **Why it is right**

   A neutron bomb is also called an *enhanced radiation weapon*. It is a small thermonuclear (fusion) bomb. Its designers moved the bomb's energy away from **blast and heat** and towards **fast neutrons**. Neutrons pass through walls and metal easily and destroy living cells. So people (and tank crews) within range get a deadly dose, but because the blast is weak, buildings and vehicles in most of that area stay standing. It also leaves little long-lasting fallout, so the area can be reused soon. That is why exams describe it as "kills people, spares buildings". (In reality buildings close to the centre are still damaged — just far less than with an ordinary atom bomb.)

   **Why the other options are wrong**

   - **(ক) Napalm** — a sticky, burning jelly used in fire bombs. It burns buildings, forests and people alike.
   - **(গ) Hydrogen bomb** — a huge fusion bomb with an enormous blast; it flattens cities.
   - **(ঘ) Atom bomb** — a fission bomb (like Hiroshima). Its blast and heat destroy buildings and people.

   **Remember for the exam**

   | Weapon | Works by | Main effect |
   |---|---|---|
   | Atom bomb | Nuclear **fission** (uranium-235 / plutonium-239) | Blast + heat + radiation |
   | Hydrogen bomb | Nuclear **fusion** of hydrogen isotopes | Far bigger blast than an atom bomb |
   | Neutron bomb | Small fusion bomb, extra neutrons | Kills life, little damage to buildings |
   | Napalm | Burning gelled fuel | Fire |

   - The neutron bomb idea is credited to **Samuel T. Cohen** (USA, 1958).
   - First atom bomb used in war: **Hiroshima, 6 August 1945** ("Little Boy").

   </details>

## Geometry (41)

1. **কোনো বৃত্তের ১২ মিটার দীর্ঘ একটি জ্যা কেন্দ্র থেকে ৮ মিটার দূরে অবস্থিত হলে বৃত্তটির ব্যাস কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ১০  
   খ) ১২  
   গ) ১৮  
   ঘ) ২০

   answer: ঘ — ২০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 20 metres.** The perpendicular from the centre cuts the chord in half, so half-chord (6), distance (8) and radius make a right triangle: $r = \sqrt{6^2 + 8^2} = 10$, and diameter $= 2r = 20$ m.

   **Why it is right**

   A *chord* is a straight line joining two points on a circle. A key circle rule says: **the perpendicular drawn from the centre to a chord bisects (cuts into two equal halves) the chord.** The distance of a chord from the centre means the length of this perpendicular.

   ![A circle with centre O, chord AC, perpendicular OB from the centre to the chord splitting it into two halves d/2, and radius OC = r forming a right triangle OBC](images/math-chord-perpendicular-from-centre-half-chord.png)
   *Figure: The perpendicular OB from the centre halves the chord AC, and OB, BC and the radius OC form a right triangle. Source: GeeksforGeeks.*

   Step 1: Half of the chord $= 12 \div 2 = 6$ m.

   Step 2: Distance from the centre $= 8$ m. This is the other leg of the right triangle.

   Step 3: The radius is the hypotenuse: $r = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$ m.

   Step 4: Diameter $= 2 \times 10 = 20$ m.

   **Why the other options are wrong**

   - **(ক) 10** — this is the radius, not the diameter.
   - **(খ) 12** — this is just the chord length.
   - **(গ) 18** — comes from adding 12 + 6 or similar wrong steps; it does not satisfy Pythagoras.

   **Remember for the exam**

   - $r^2 = (\text{half chord})^2 + d^2$, where $d$ = distance from centre.
   - Chord length $= 2\sqrt{r^2 - d^2}$.
   - The longest chord of a circle is the **diameter**.
   - Equal chords are equally far from the centre; a chord closer to the centre is longer.
   - Handy triples: 3-4-5, 6-8-10, 5-12-13, 8-15-17.

   </details>

2. **একটি বর্গের এক বাহুর দৈর্ঘ্য ৫ ইঞ্চি হলে বর্গটির পরিসীমা কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ২০  
   খ) ২৫  
   গ) ২৪  
   ঘ) ২৬

   answer: ক — ২০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 20 inches.** A square has four equal sides, so its perimeter is $4 \times \text{side} = 4 \times 5 = 20$ inches.

   **Why it is right**

   The *perimeter* is the total length of the boundary of a shape — the distance you walk if you go once around it. A square has 4 sides of the same length, so you just add the side four times: $5 + 5 + 5 + 5 = 20$ inches.

   **Why the other options are wrong**

   - **(খ) 25** — this is the **area** ($5 \times 5 = 25$ square inches), not the perimeter.
   - **(গ) 24** and **(ঘ) 26** — no correct formula gives these values.

   **Remember for the exam**

   | Shape | Perimeter | Area |
   |---|---|---|
   | Square (side $a$) | $4a$ | $a^2$ |
   | Rectangle ($l$, $b$) | $2(l + b)$ | $l \times b$ |
   | Circle (radius $r$) | $2\pi r$ | $\pi r^2$ |

   - Diagonal of a square $= a\sqrt{2}$; area $= \frac{1}{2}(\text{diagonal})^2$.
   - Do not mix up perimeter (units: inch, cm) and area (units: square inch, cm²).

   </details>

3. **সমকোণী ত্রিভুজের একটি কোণ ৩০° হলে সমকোণ ব্যতীত অপর কোণটি কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ১২০°  
   খ) ৬০°  
   গ) ৯০°  
   ঘ) ৪৫°

   answer: খ — ৬০°  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 60°.** The three angles of any triangle add up to 180°. In a right triangle one angle is 90°, so the third angle is $180° - 90° - 30° = 60°$.

   **Why it is right**

   A *right-angled triangle* has one angle of exactly 90°. The other two angles must share the remaining $180° - 90° = 90°$. Two angles that add up to 90° are called *complementary*. So if one is 30°, the other is $90° - 30° = 60°$.

   **Why the other options are wrong**

   - **(ক) 120°** — a triangle with a 90° angle cannot also have a 120° angle; the sum would pass 180°.
   - **(গ) 90°** — that is the right angle itself; the question asks for the *other* angle.
   - **(ঘ) 45°** — that happens only in an isosceles right triangle (45°-45°-90°).

   **Remember for the exam**

   - Sum of a triangle's angles $= 180°$; the two acute angles of a right triangle add up to $90°$.
   - A **30°-60°-90°** triangle has sides in the ratio $1 : \sqrt{3} : 2$ (the side opposite 30° is half the hypotenuse).
   - A **45°-45°-90°** triangle has sides $1 : 1 : \sqrt{2}$.
   - An exterior angle of a triangle equals the sum of the two opposite interior angles.

   </details>

4. **Each interior angle of a regular polygon is 135°. How many diagonals does it have?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 44  
   B) 54  
   C) 20  
   D) 66

   answer: C — 20  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 20.** An interior angle of 135° means each exterior angle is 45°, so the polygon has $360 \div 45 = 8$ sides, and an 8-sided polygon has $\frac{8(8-3)}{2} = 20$ diagonals.

   **Why it is right**

   A *regular polygon* has all sides equal and all angles equal. A *diagonal* is a line joining two corners (vertices) that are not next to each other.

   Step 1: Exterior angle $= 180° - 135° = 45°$ (interior + exterior at one corner make a straight line).

   Step 2: The exterior angles of any polygon add up to 360°, so number of sides $n = 360 \div 45 = 8$ (an octagon).

   Step 3: From each corner you can draw a diagonal to every other corner except itself and its two neighbours, i.e. $n - 3$ diagonals. Each diagonal is counted from both ends, so divide by 2:

   $$\text{Diagonals} = \frac{n(n-3)}{2} = \frac{8 \times 5}{2} = 20$$

   **Why the other options are wrong**

   - **A) 44** — this is the count for an 11-sided polygon ($11 \times 8 / 2$).
   - **B) 54** — this is for a 12-sided polygon ($12 \times 9 / 2$).
   - **D) 66** — no matching $n$; it is $\binom{12}{2}$, the number of all lines joining 12 points.

   **Remember for the exam**

   | Polygon | $n$ | Each interior angle | Diagonals |
   |---|---|---|---|
   | Pentagon | 5 | 108° | 5 |
   | Hexagon | 6 | 120° | 9 |
   | Octagon | 8 | 135° | 20 |
   | Decagon | 10 | 144° | 35 |

   - Sum of interior angles $= (n-2) \times 180°$; each interior angle of a regular polygon $= \frac{(n-2)180°}{n}$.
   - Each exterior angle $= \frac{360°}{n}$; quickest route to $n$.

   </details>

5. **The inradius of an equilateral triangle is 2√3 cm. Find its area.** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 12√3 cm²  
   B) 24√3 cm²  
   C) 36√3 cm²  
   D) 48√3 cm²

   answer: C — 36√3 cm²  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) $36\sqrt{3}$ cm².** For an equilateral triangle the inradius is $r = \frac{a}{2\sqrt{3}}$, so $a = 2\sqrt{3} \times 2\sqrt{3} = 12$ cm, and the area is $\frac{\sqrt{3}}{4} \times 12^2 = 36\sqrt{3}$ cm².

   **Why it is right**

   The *inradius* is the radius of the *incircle* — the biggest circle that fits inside the triangle and touches all three sides. For any triangle, $r = \frac{\text{Area}}{s}$, where $s$ is the semi-perimeter (half the perimeter). For an equilateral triangle with side $a$: Area $= \frac{\sqrt{3}}{4}a^2$ and $s = \frac{3a}{2}$, which gives $r = \frac{a}{2\sqrt{3}}$ (also written $\frac{a\sqrt{3}}{6}$).

   Step 1: $2\sqrt{3} = \frac{a}{2\sqrt{3}}$, so $a = 2\sqrt{3} \times 2\sqrt{3} = 4 \times 3 = 12$ cm.

   Step 2: Area $= \frac{\sqrt{3}}{4} \times 12^2 = \frac{\sqrt{3}}{4} \times 144 = 36\sqrt{3}$ cm².

   Shortcut: Area of an equilateral triangle $= 3\sqrt{3}\,r^2 = 3\sqrt{3} \times 12 = 36\sqrt{3}$.

   **Why the other options are wrong**

   - **A) $12\sqrt{3}$** — this is $3\sqrt{3}r^2$ with $r^2$ wrongly taken as 4.
   - **B) $24\sqrt{3}$** — would need $a^2 = 96$; not consistent with $r = 2\sqrt{3}$.
   - **D) $48\sqrt{3}$** — would need $a = 8\sqrt{3} \approx 13.9$ cm; too big.

   **Remember for the exam**

   | Equilateral triangle (side $a$) | Formula |
   |---|---|
   | Height | $\frac{\sqrt{3}}{2}a$ |
   | Area | $\frac{\sqrt{3}}{4}a^2$ |
   | Inradius $r$ | $\frac{a}{2\sqrt{3}}$ (one-third of the height) |
   | Circumradius $R$ | $\frac{a}{\sqrt{3}}$ (two-thirds of the height) |
   | $R : r$ | $2 : 1$ |

   </details>

6. **What is the smaller angle between the hour hand and the minute hand at 8:25?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) 97.5°  
   (b) 100°  
   (c) 102.5°  
   (d) 107.5°

   answer: c — 102.5°  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 102.5°.** Using the clock formula $\theta = |30H - 5.5M|$: $|30 \times 8 - 5.5 \times 25| = |240 - 137.5| = 102.5°$, which is less than 180°, so it is already the smaller angle.

   **Why it is right**

   A clock face is 360°, split into 12 hour marks, so each hour mark is 30° apart.

   - The **minute hand** moves 360° in 60 minutes, i.e. **6° per minute**.
   - The **hour hand** moves 30° in 60 minutes, i.e. **0.5° per minute**. It does not jump; it creeps forward as the minutes pass.

   Step 1: Minute hand at 25 minutes $= 25 \times 6 = 150°$ from 12.

   Step 2: Hour hand at 8:25 $= 8 \times 30 + 25 \times 0.5 = 240 + 12.5 = 252.5°$ from 12.

   Step 3: Difference $= 252.5 - 150 = 102.5°$. Since it is below 180°, the smaller angle is 102.5°.

   **Why the other options are wrong**

   - **(a) 97.5°**, **(b) 100°**, **(d) 107.5°** — none of these matches $|240 - 137.5|$. A common slip is to keep the hour hand fixed at 8 (240°), which gives $240 - 150 = 90°$ — also not an option, showing the 12.5° creep must be included.

   **Remember for the exam**

   - $\theta = |30H - 5.5M|$; if $\theta > 180°$, the smaller angle is $360° - \theta$.
   - The minute hand gains $5.5°$ per minute over the hour hand.
   - The hands overlap 11 times in 12 hours (22 times a day) and are opposite (180°) 22 times a day.
   - At 3:00 and 9:00 the angle is 90°; at 6:00 it is 180°.

   </details>

7. **The sum of the interior angles of a pentagon is:** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 800]*  
   (a) 360  
   (b) 540  
   (c) 720  
   (d) 900

   answer: b — 540  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 540°.** The interior angles of an $n$-sided polygon add up to $(n-2) \times 180°$. A pentagon has 5 sides, so the sum is $(5-2) \times 180 = 540°$.

   **Why it is right**

   Pick one corner of the polygon and draw diagonals from it to all the other corners. This cuts the polygon into $n - 2$ triangles. Each triangle's angles add up to 180°, so all the polygon's interior angles together make $(n-2) \times 180°$. A pentagon splits into 3 triangles: $3 \times 180 = 540°$. In a *regular* pentagon each angle is $540 \div 5 = 108°$.

   **Why the other options are wrong**

   - **(a) 360°** — this is the sum for a quadrilateral (4 sides), and also the sum of the **exterior** angles of any polygon.
   - **(c) 720°** — this is the sum for a hexagon (6 sides).
   - **(d) 900°** — this is the sum for a heptagon (7 sides).

   **Remember for the exam**

   | Polygon | Sides | Sum of interior angles | Each angle (regular) |
   |---|---|---|---|
   | Triangle | 3 | 180° | 60° |
   | Quadrilateral | 4 | 360° | 90° |
   | Pentagon | 5 | 540° | 108° |
   | Hexagon | 6 | 720° | 120° |
   | Octagon | 8 | 1080° | 135° |

   - Exterior angles of any polygon always add up to 360°.

   </details>

8. **A square is inscribed in a circle, and the circle is inscribed in another square. What percentage of the larger square’s area is by the smaller square?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 40%  
   (b) 50%  
   (c) 60%  
   (d) 75%

   answer: b — 50%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 50%.** If the large square has side $d$, the circle inside it has diameter $d$, and the small square inside the circle has diagonal $d$; its area is $\frac{d^2}{2}$, exactly half of $d^2$.

   **Why it is right**

   *Inscribed* means drawn inside so that it just touches. Work from the outside in:

   Step 1: Large square side $= d$, so its area $= d^2$.

   Step 2: The circle inscribed in it touches all four sides, so its **diameter** $= d$.

   Step 3: The small square inscribed in the circle has its corners on the circle, so its **diagonal** equals the circle's diameter $= d$.

   Step 4: A square with diagonal $d$ has side $\frac{d}{\sqrt{2}}$ and area $\left(\frac{d}{\sqrt{2}}\right)^2 = \frac{d^2}{2}$. (Or use: area $= \frac{1}{2}\text{diagonal}^2$.)

   Step 5: Percentage $= \frac{d^2/2}{d^2} \times 100 = 50\%$.

   Quick check with numbers: side 10 → area 100; inner square diagonal 10 → area 50 → 50%.

   **Why the other options are wrong**

   - **(a) 40%**, **(c) 60%**, **(d) 75%** — none matches the exact ratio $1 : 2$; the answer does not depend on the size chosen.

   **Remember for the exam**

   - Square inside circle: diagonal of square = diameter of circle.
   - Circle inside square: diameter of circle = side of square.
   - Circle in square: circle area $= \frac{\pi}{4} \approx 78.5\%$ of the square.
   - Square in circle: square area $= \frac{2}{\pi} \approx 63.7\%$ of the circle.

   </details>

9. **The perimeter of a rectangle is 40 cm and its length is 12 cm. What is its area?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) 120 sq cm  
   (b) 144 sq cm  
   (c) 100 sq cm  
   (d) 96 sq cm

   answer: d — 96 sq cm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 96 sq cm.** From $2(l + b) = 40$ we get $l + b = 20$, so breadth $= 20 - 12 = 8$ cm, and area $= 12 \times 8 = 96$ sq cm.

   **Why it is right**

   A rectangle has two pairs of equal sides: length $l$ and breadth (width) $b$.

   Step 1: Perimeter $= 2(l + b) = 40$, so $l + b = 20$.

   Step 2: $b = 20 - 12 = 8$ cm.

   Step 3: Area $= l \times b = 12 \times 8 = 96$ sq cm.

   **Why the other options are wrong**

   - **(a) 120** — uses breadth 10 (half of 20 is not the breadth).
   - **(b) 144** — this is $12 \times 12$, the area of a 12 cm square.
   - **(c) 100** — this is a $10 \times 10$ square, the largest area possible with perimeter 40, not this rectangle.

   **Remember for the exam**

   - Perimeter $= 2(l + b)$; Area $= l \times b$; Diagonal $= \sqrt{l^2 + b^2}$.
   - For a fixed perimeter, the **square** gives the largest area.
   - Half-perimeter $= l + b$ — find it first, then subtract the known side.

   </details>

10. **Two small circular parks of diameter 16 meter and 12 meter are to be replaced by a bigger circular park. What would be the radius of this new park, if the new park has to occupy the same space as the two small parks? [ দুইটি ছোট বৃত্তাকার পার্কের ব্যাসার্ধ 16m এবং 12m। এই দুটি পার্ক মিলিয়ে নতুন বড় পার্ক বানালে নতুন পার্কের ব্যাসার্ধ কত হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 497]]*  
   (a) 10 meter  
   (b) 14 meter  
   (c) 20 meter  
   (d) 100 meter

   answer: a — 10 meter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 10 metre.** The two parks have radii 8 m and 6 m. Total area $= \pi(8^2 + 6^2) = 100\pi$, so the new park's radius satisfies $r^2 = 100$, giving $r = 10$ m.

   **Why it is right**

   "Occupy the same space" means the **areas** must be equal, not the radii or the diameters.

   Step 1: Radius = diameter ÷ 2, so the radii are $16 \div 2 = 8$ m and $12 \div 2 = 6$ m.

   Step 2: Total area $= \pi \times 8^2 + \pi \times 6^2 = 64\pi + 36\pi = 100\pi$.

   Step 3: New park area $\pi r^2 = 100\pi$, so $r^2 = 100$ and $r = 10$ m.

   Note: the Bengali line in brackets says the *radii* are 16 m and 12 m. That is a translation slip. If the radii really were 16 and 12, the answer would be $\sqrt{256 + 144} = 20$ m. The original English question (diameters) gives 10 m.

   **Why the other options are wrong**

   - **(b) 14 m** — this is $8 + 6$; radii do not add, areas do.
   - **(c) 20 m** — this is the new **diameter** (or the answer if 16 and 12 were radii).
   - **(d) 100 m** — this is $r^2$, not $r$.

   **Remember for the exam**

   - To merge circles, add areas: $R = \sqrt{r_1^2 + r_2^2}$ (just like Pythagoras: 6-8-10).
   - Area $= \pi r^2$; circumference $= 2\pi r$.
   - If the radius doubles, the area becomes 4 times.

   </details>

11. **The area of a rectangle R with width 4 feet is equal to the area of a square S, which has a perimeter of 24 feet. The perimeter of the rectangle R is— [ একটি আয়তক্ষেত্র R যার প্রস্থ 4 ft, এটি একটি বর্গক্ষেত্র S এর সমান এলাকা যার পরিধি 24 ft। আয়তক্ষেত্র R এর পরিধি কত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 497]]*  
   (a) 9 ft  
   (b) 16 ft  
   (c) 24 ft  
   (d) 26 ft

   answer: d — 26 ft  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 26 ft.** The square's side is $24 \div 4 = 6$ ft, so its area is 36 sq ft. The rectangle has the same area with width 4, so its length is $36 \div 4 = 9$ ft and its perimeter is $2(9 + 4) = 26$ ft.

   **Why it is right**

   Step 1: Square S has perimeter 24 ft. A square's 4 sides are equal, so side $= 24 \div 4 = 6$ ft.

   Step 2: Area of S $= 6 \times 6 = 36$ sq ft.

   Step 3: Rectangle R has the same area, 36 sq ft, and width 4 ft, so length $= 36 \div 4 = 9$ ft.

   Step 4: Perimeter of R $= 2(l + w) = 2(9 + 4) = 26$ ft.

   **Why the other options are wrong**

   - **(a) 9 ft** — this is the rectangle's **length**, not its perimeter.
   - **(b) 16 ft** — this is $4 \times 4$, using the width alone.
   - **(c) 24 ft** — this is the square's perimeter; equal area does not mean equal perimeter.

   **Remember for the exam**

   - Same area ≠ same perimeter. A square has the smallest perimeter for a given area.
   - Square: side $= \frac{\text{perimeter}}{4}$, area $= \text{side}^2$.
   - Rectangle: length $= \frac{\text{area}}{\text{width}}$, perimeter $= 2(l + w)$.

   </details>

12. **Two small circular parks of diameter 16 meter and 12 meter are to be replaced by a bigger circular park. What would be the radius of this new park, if the new park has to occupy the same space as the two small parks?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) 20 meter  
   (b) 15 meter  
   (c) 10 meter  
   (d) 100 meter

   answer: c — 10 meter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 10 meter.** The radii are 8 m and 6 m. The combined area is $\pi(8^2 + 6^2) = 100\pi$, so the new radius is $\sqrt{100} = 10$ m.

   **Why it is right**

   "Occupy the same space" means the new park's **area** equals the sum of the two old areas.

   Step 1: Radii $= 16 \div 2 = 8$ m and $12 \div 2 = 6$ m.

   Step 2: Total area $= \pi(8)^2 + \pi(6)^2 = 64\pi + 36\pi = 100\pi$ m².

   Step 3: $\pi r^2 = 100\pi$, so $r^2 = 100$ and $r = 10$ m.

   **Why the other options are wrong**

   - **(a) 20 m** — this is the new park's **diameter**, not its radius.
   - **(b) 15 m** — no area calculation leads here.
   - **(d) 100 m** — this is $r^2$; you still need the square root.

   **Remember for the exam**

   - Merging circles: $R = \sqrt{r_1^2 + r_2^2 + \dots}$ — add the squares of the radii.
   - Always change diameter to radius first ($r = d/2$).
   - 6-8-10 is the 3-4-5 triple doubled — a common exam pair.
   - Area $= \pi r^2$; doubling the radius makes the area 4 times.

   </details>

13. **The area of a rectangle R with width 4 feet is equal to the area of a square S, which has a perimeter of 24 feet. The perimeter of the rectangle R is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) 9 ft  
   (b) 16 ft  
   (c) 24 ft  
   (d) 26 ft

   answer: d — 26 ft  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 26 ft.** Square S: side $= 24 \div 4 = 6$, area $= 36$. Rectangle R: same area, width 4, so length $= 9$. Perimeter of R $= 2(9 + 4) = 26$ ft.

   **Why it is right**

   Step 1: Perimeter of S $= 4 \times \text{side} = 24$, so side $= 6$ ft.

   Step 2: Area of S $= 6^2 = 36$ sq ft.

   Step 3: Area of R $=$ length $\times$ width $= 36$, with width $= 4$, so length $= 9$ ft.

   Step 4: Perimeter of R $= 2(9 + 4) = 26$ ft.

   **Why the other options are wrong**

   - **(a) 9 ft** — the length of R, not its perimeter.
   - **(b) 16 ft** — perimeter of a 4-ft square; wrong shape.
   - **(c) 24 ft** — the square's perimeter; equal areas do not give equal perimeters.

   **Remember for the exam**

   - Among all rectangles with the same area, the **square** has the least perimeter (here 24 < 26).
   - Square: side = perimeter ÷ 4. Rectangle: missing side = area ÷ known side.
   - Perimeter $= 2(l + w)$, Area $= l \times w$.

   </details>

14. **সমকোণী ত্রিভুজের অতিভুজ 10 অপর বাহুদ্বয়ের একটি 6 হলে, অপরটি কত?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 448]]*  
   ক) ৭  
   খ) ৮  
   গ) ৯  
   ঘ) ১০

   answer: খ — ৮  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 8.** By the Pythagorean theorem, the other side $= \sqrt{10^2 - 6^2} = \sqrt{100 - 36} = \sqrt{64} = 8$.

   **Why it is right**

   In a right-angled triangle, the *hypotenuse* is the longest side, opposite the 90° angle. The **Pythagorean theorem** says: $(\text{hypotenuse})^2 = (\text{side 1})^2 + (\text{side 2})^2$.

   Step 1: $10^2 = 6^2 + x^2$.

   Step 2: $x^2 = 100 - 36 = 64$.

   Step 3: $x = 8$.

   This is the famous 3-4-5 triangle doubled: 6-8-10.

   **Why the other options are wrong**

   - **(ক) 7** — $6^2 + 7^2 = 85$, not 100.
   - **(গ) 9** — $6^2 + 9^2 = 117$, not 100.
   - **(ঘ) 10** — that is the hypotenuse itself; a leg must be shorter than the hypotenuse.

   **Remember for the exam**

   - Common Pythagorean triples: **3-4-5, 5-12-13, 8-15-17, 7-24-25, 9-40-41** and their multiples (6-8-10, 9-12-15, 10-24-26).
   - Area of a right triangle $= \frac{1}{2} \times \text{base} \times \text{height}$ (here $\frac{1}{2} \times 6 \times 8 = 24$).
   - If $c^2 = a^2 + b^2$, the triangle is right-angled; if $c^2 > a^2 + b^2$, it is obtuse.

   </details>

15. **একটি ষড়ভুজের বাহুগুলোকে একই দিকে বর্ধিত করলে উৎপন্ন বহিঃস্থ কোণসমূহের সমষ্টি কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ১২০°  
   খ. ১৮০°  
   গ. ২৮০°  
   ঘ. ৩৬০°

   answer: ঘ — ৩৬০°  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 360°.** When the sides of any convex polygon are extended in the same direction, the exterior angles always add up to 360°, whatever the number of sides — so a hexagon gives 360°.

   **Why it is right**

   An *exterior angle* is the angle between one side and the extension of the next side. At every corner, interior angle + exterior angle $= 180°$ (they lie on a straight line).

   For a hexagon ($n = 6$):

   Step 1: Sum of interior angles $= (6 - 2) \times 180° = 720°$.

   Step 2: Six corners, each giving 180°: total $= 6 \times 180° = 1080°$.

   Step 3: Exterior sum $= 1080° - 720° = 360°$.

   Easy picture: walk around the polygon. At each corner you turn by the exterior angle. After one full trip you face your starting direction again, so you have turned exactly one full circle — 360°.

   **Why the other options are wrong**

   - **(ক) 120°** — this is one **interior** angle of a regular hexagon.
   - **(খ) 180°** — this is interior + exterior at a single corner.
   - **(গ) 280°** — no polygon rule gives this value.

   **Remember for the exam**

   - Sum of exterior angles of **any** convex polygon $= 360°$.
   - Each exterior angle of a regular polygon $= \frac{360°}{n}$ (hexagon: 60°, octagon: 45°).
   - Number of sides $= \frac{360°}{\text{one exterior angle}}$.
   - Sum of interior angles $= (n-2) \times 180°$.

   </details>

16. **একটি গাড়ির ঢাকা প্রতি মিনিটে ৯০ বার ঘুরলে ১ সেকেন্ডে কত ডিগ্রি ঘুরবে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ১৮০°  
   খ. ২৭০°  
   গ. ৩৭০°  
   ঘ. ৫৪০°

   answer: ঘ — ৫৪০°  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 540°.** 90 turns per minute means $90 \div 60 = 1.5$ turns per second, and $1.5 \times 360° = 540°$.

   **Why it is right**

   One full turn (revolution) of a wheel $= 360°$.

   Step 1: Turns per second $= \frac{90 \text{ turns}}{60 \text{ seconds}} = 1.5$ turns.

   Step 2: Degrees per second $= 1.5 \times 360° = 540°$.

   Another way: in one minute the wheel turns $90 \times 360° = 32400°$; divide by 60 seconds: $32400 \div 60 = 540°$.

   **Why the other options are wrong**

   - **(ক) 180°** — this is only half a turn per second.
   - **(খ) 270°** — this is $0.75$ turn, half the real speed.
   - **(গ) 370°** — just over one turn; no step gives this.

   **Remember for the exam**

   - 1 revolution $= 360° = 2\pi$ radians.
   - rpm (revolutions per minute) ÷ 60 = revolutions per second.
   - Distance covered by a wheel in one turn = its circumference $= 2\pi r$.
   - Clock: minute hand turns 6° per minute; second hand turns 6° per second.

   </details>

17. **সাড়ে ছয়টার সময় ঘণ্টা ও মিনিটের কাঁটার মধ্যে ক্ষুদ্রতম কোণের পরিমাণ কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ৭.৫°  
   খ. ১৫°  
   গ. ২২.৫°  
   ঘ. ৩০°

   answer: খ — ১৫°  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 15°.** At 6:30 the minute hand is at 180° and the hour hand is halfway between 6 and 7, at 195°. The gap is $195 - 180 = 15°$. Formula: $|30 \times 6 - 5.5 \times 30| = |180 - 165| = 15°$.

   **Why it is right**

   Each hour mark on a clock is 30° apart. The minute hand moves 6° per minute; the hour hand moves 0.5° per minute.

   Step 1: Minute hand at 30 minutes $= 30 \times 6 = 180°$ (pointing at 6).

   Step 2: Hour hand $= 6 \times 30 + 30 \times 0.5 = 180 + 15 = 195°$ (halfway between 6 and 7).

   Step 3: Angle $= 195 - 180 = 15°$.

   A common mistake is to think both hands point exactly at 6 at half past six, giving 0°. But the hour hand has moved half of the 30° gap towards 7.

   **Why the other options are wrong**

   - **(ক) 7.5°** — this is a quarter of the 30° gap; true only for 15 minutes of hour-hand movement.
   - **(গ) 22.5°** — this is three quarters of 30°; wrong number of minutes.
   - **(ঘ) 30°** — this would be the gap if the hour hand were at 7.

   **Remember for the exam**

   - $\theta = |30H - 5.5M|$; if above 180°, use $360° - \theta$.
   - At any "half past" time, the hour hand is 15° past its hour mark.
   - At 3:30 the angle is 75°; at 12:30 it is 165°; at 9:30 it is 105°.

   </details>

18. **The area of a square is three-fifths the area of a rectangle. The length of the rectangle is 25 cm and its breadth is 10 cm. What is the perimeter of the square? [ একটি বর্গক্ষেত্রের ক্ষেত্রফল একটি আয়তক্ষেত্রের ক্ষেত্রফলের তিন-পঞ্চমাংশ। আয়তক্ষেত্রটির দৈর্ঘ্য ২৫ সেমি এবং প্রস্থ ১০ সেমি হলে বর্গক্ষেত্রটির পরিসীমা কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 345]]*  
   (a) 60 cm  
   (b) 44 cm  
   (c) 80 cm  
   (d) Cannot be determined

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options fits the question as printed.** With breadth 10 cm the square's perimeter is $4\sqrt{150} = 20\sqrt{6} \approx 49$ cm. That value **can** be determined, so (d) is not right either. In the original exam the breadth is "10 cm **less than** the length", which gives **(a) 60 cm**.

   **Working, as printed (breadth = 10 cm)**

   Step 1: Rectangle area $= 25 \times 10 = 250$ cm².

   Step 2: Square area $= \frac{3}{5} \times 250 = 150$ cm².

   Step 3: Side $= \sqrt{150} = 5\sqrt{6} \approx 12.25$ cm.

   Step 4: Perimeter $= 4 \times 5\sqrt{6} = 20\sqrt{6} \approx 48.99$ cm. This is not 60, 44 or 80.

   **Working, original exam wording (breadth = 25 − 10 = 15 cm)**

   Step 1: Rectangle area $= 25 \times 15 = 375$ cm².

   Step 2: Square area $= \frac{3}{5} \times 375 = 225$ cm².

   Step 3: Side $= \sqrt{225} = 15$ cm.

   Step 4: Perimeter $= 4 \times 15 = 60$ cm → option (a).

   The same question (from the same exam series) appears in this bank with the full wording "breadth is 10 cm less than its length", and published solutions give 60 cm. The words "less than its length" seem to have been lost when this copy was transcribed.

   **Why the options fail (as printed)**

   - **(a) 60 cm** — needs breadth 15 cm; correct only for the original wording.
   - **(b) 44 cm** — side 11, area 121; matches neither version.
   - **(c) 80 cm** — side 20, area 400; matches neither version.
   - **(d) Cannot be determined** — wrong, because all the needed numbers are given; the answer is about 49 cm.

   **Remember for the exam**

   - "A is $\frac{3}{5}$ of B" → $A = \frac{3}{5} \times B$.
   - Square: side $= \sqrt{\text{area}}$, perimeter $= 4 \times \text{side}$.
   - Pick "cannot be determined" only when some needed value is truly missing, not when the answer is just an ugly number.
   - Read "10 cm" and "10 cm less than" carefully — they give different rectangles.

   </details>

19. **The area of a square is three-fifths the area of a rectangle. The length of the rectangle is 25 cm and its breadth is 10 cm less than its length. What is the perimeter of the square?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*  
   (a) 60cm  
   (b) 44cm  
   (c) 80cm  
   (d) cannot be determined

   answer: a — 60cm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 60 cm.** Breadth $= 25 - 10 = 15$ cm, so the rectangle's area is $25 \times 15 = 375$. Three-fifths of that is 225, so the square's side is 15 cm and its perimeter is $4 \times 15 = 60$ cm.

   **Why it is right**

   Step 1: Breadth $= 25 - 10 = 15$ cm ("10 cm less than its length").

   Step 2: Rectangle area $= 25 \times 15 = 375$ cm².

   Step 3: Square area $= \frac{3}{5} \times 375 = 225$ cm².

   Step 4: Side of square $= \sqrt{225} = 15$ cm.

   Step 5: Perimeter of square $= 4 \times 15 = 60$ cm.

   **Why the other options are wrong**

   - **(b) 44 cm** — side 11 → area 121; does not match 225.
   - **(c) 80 cm** — side 20 → area 400; too big.
   - **(d) cannot be determined** — every value needed is given, so it can be found.

   **Remember for the exam**

   - "Breadth is 10 cm less than length" → $b = l - 10$; do not read it as $b = 10$.
   - Fraction of a quantity: multiply ($\frac{3}{5} \times 375$).
   - Square: side $= \sqrt{\text{area}}$, perimeter $= 4 \times$ side, diagonal $= \text{side}\sqrt{2}$.
   - Perfect squares to know: $15^2 = 225$, $25^2 = 625$, $35^2 = 1225$.

   </details>

20. **If the radius is increased by 100% then by how much will the area of circle be increased?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*  
   (a) 100  
   (b) 200  
   (c) 300  
   (d) 400

   answer: c — 300  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 300%.** Increasing the radius by 100% doubles it. Area $= \pi r^2$, so the new area is $\pi(2r)^2 = 4\pi r^2$ — four times the old area, which is an **increase** of $4 - 1 = 3$ times, i.e. 300%.

   **Why it is right**

   Area depends on the **square** of the radius, so a change in radius has a bigger effect on area.

   Step 1: Old radius $= r$, old area $= \pi r^2$.

   Step 2: New radius $= r + 100\%$ of $r = 2r$.

   Step 3: New area $= \pi(2r)^2 = 4\pi r^2$.

   Step 4: Increase $= 4\pi r^2 - \pi r^2 = 3\pi r^2$, so percentage increase $= \frac{3\pi r^2}{\pi r^2} \times 100 = 300\%$.

   Shortcut formula: if a length grows by $x\%$, area grows by $\left(2x + \frac{x^2}{100}\right)\% = 200 + 100 = 300\%$.

   **Why the other options are wrong**

   - **(a) 100%** — assumes area changes in the same ratio as radius; it does not.
   - **(b) 200%** — uses only the $2x$ part and forgets $\frac{x^2}{100}$.
   - **(d) 400%** — the new area is 400% **of** the old, but the **increase** is 300%.

   **Remember for the exam**

   | Radius change | Area change |
   |---|---|
   | +10% | +21% |
   | +20% | +44% |
   | +50% | +125% |
   | +100% (doubled) | +300% (×4) |
   | −50% (halved) | −75% (×¼) |

   - Circumference changes in the same percentage as the radius.

   </details>

21. **ত্রিভুজের তিন বাহুর দৈর্ঘ্য যথাক্রমে a,b এবং c** *[BPSC Instructor 31.10.2022 compact it 65 (ET: N/A)]*  
   (ক) a+b > c  
   (খ) a+b = c  
   (গ) a+b < c  
   (ঘ) a+b \approx c  
   **উত্তর: ক**

   answer: ক — a+b > c  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) $a + b > c$.** By the *triangle inequality theorem*, the sum of any two sides of a triangle must be **greater than** the third side.

   Note: the question line is cut short. It only says "the three sides of a triangle are $a$, $b$ and $c$". The intended question is "which of these must be true?".

   **Why it is right**

   The shortest path between two points is the straight line joining them. In a triangle, side $c$ is the straight path between two corners, while $a + b$ is a detour through the third corner. A detour is always longer, so $a + b > c$. The same holds for every pair: $a + c > b$ and $b + c > a$. If any one of these fails, the three lengths cannot form a triangle.

   **Why the other options are wrong**

   - **(খ) $a + b = c$** — then the three points lie on one straight line; it is a flat (degenerate) "triangle" with no area.
   - **(গ) $a + b < c$** — the two short sides cannot even meet; no triangle forms.
   - **(ঘ) $a + b \approx c$** — "approximately equal" is not a rule; the inequality must be strict.

   **Remember for the exam**

   - Valid triangle test: $a + b > c$, $b + c > a$, $c + a > b$ (enough to check: sum of the two smaller sides > the largest).
   - Third side $x$ lies between the difference and the sum: $|a - b| < x < a + b$. Example: sides 4 and 7 → $3 < x < 11$.
   - 2, 3, 6 cannot form a triangle ($2 + 3 < 6$); 3, 4, 5 can.

   </details>

22. **একটি কোণের পরিমাপ ১৮১° হলে তাকে কি কোণ বলে?** *[BPSC Instructor 31.10.2022 compact it 65 (ET: N/A)]*  
   (ক) স্থূল কোণ  
   (খ) সমকোণ  
   (গ) সূক্ষ্ম কোণ  
   (ঘ) প্রবৃদ্ধ কোণ  
   **উত্তর: ঘ**

   answer: ঘ — প্রবৃদ্ধ কোণ  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) reflex angle.** An angle greater than 180° but less than 360° is called a *reflex angle*, and 181° falls in that range.

   **Why it is right**

   Angles are named by their size. 181° is just past a straight line (180°), so it opens "beyond flat". Any such angle, up to (but not including) a full turn of 360°, is a reflex angle. Example: the angle measured the long way round between 3 and 9 on a clock face is 270°, a reflex angle.

   **Why the other options are wrong**

   - **(ক) obtuse angle** — more than 90° but **less than** 180°.
   - **(খ) right angle** — exactly 90°.
   - **(গ) acute angle** — less than 90°.

   **Remember for the exam**

   | Type | Size |
   |---|---|
   | Acute | $0° < \theta < 90°$ |
   | Right | $\theta = 90°$ |
   | Obtuse | $90° < \theta < 180°$ |
   | Straight | $\theta = 180°$ |
   | Reflex | $180° < \theta < 360°$ |
   | Complete (full) | $\theta = 360°$ |

   - Complementary angles add up to 90°; supplementary angles add up to 180°.
   - Every angle and its reflex partner add up to 360° (e.g. 100° and 260°).

   </details>

23. **কোনটি ত্রিমাত্রিক বস্তু?** *[BPSC Instructor 31.10.2022 compact it 66 (ET: N/A)]*  
   (ক) তল  
   (খ) ঘনক  
   (গ) রেখা  
   (ঘ) বিন্দু  
   **উত্তর: খ**

   answer: খ — ঘনক  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) cube.** A cube has length, breadth and height — three dimensions — so it is a three-dimensional (3D) solid.

   **Why it is right**

   A *dimension* is a direction in which you can measure size. A **solid** object takes up space, so it has length, breadth (width) and height. A cube is a solid with 6 equal square faces, so it is 3D. It has volume ($a^3$) as well as surface area ($6a^2$).

   **Why the other options are wrong**

   - **(ক) surface (plane)** — has only length and breadth: **2D**. It has area but no thickness.
   - **(গ) line** — has only length: **1D**.
   - **(ঘ) point** — has no length, breadth or height: **0D**. It only marks a position.

   **Remember for the exam**

   | Object | Dimensions | Measures |
   |---|---|---|
   | Point | 0 | position only |
   | Line | 1 | length |
   | Surface / plane | 2 | length, breadth (area) |
   | Solid (cube, sphere, cylinder, cone) | 3 | length, breadth, height (volume) |

   - Cube: 6 faces, 12 edges, 8 vertices (Euler: $F + V - E = 2$, i.e. $6 + 8 - 12 = 2$).
   - Volume of a cube $= a^3$; diagonal $= a\sqrt{3}$.

   </details>

24. **বৃত্তস্থ সামান্তরিক কোনটি?** *[BPSC Instructor 31.10.2022 compact it 67 (ET: N/A)]*  
   (ক) রম্বস  
   (খ) আয়ত  
   (গ) বর্গ  
   (ঘ) ট্রাপিজিয়াম  
   **উত্তর: খ**

   answer: খ — আয়ত  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) rectangle.** A parallelogram that can be drawn inside a circle (a *cyclic* parallelogram) must be a rectangle, because its opposite angles must be both **equal** and **add up to 180°**, which forces every angle to be 90°.

   **Why it is right**

   A *cyclic quadrilateral* is a four-sided figure whose four corners all lie on one circle. Its key property: **opposite angles add up to 180°**.

   A *parallelogram* has opposite angles **equal**.

   So for a parallelogram ABCD inside a circle: $\angle A = \angle C$ and $\angle A + \angle C = 180°$. That gives $\angle A = \angle C = 90°$. Similarly $\angle B = \angle D = 90°$. A parallelogram with all angles 90° is a rectangle. Also, its diagonals are diameters of the circle.

   Small ambiguity: a square is a special rectangle, so a square can also be inscribed in a circle. But the general answer — the one every textbook gives — is the rectangle, which covers the square as well.

   **Why the other options are wrong**

   - **(ক) rhombus** — its opposite angles are equal but usually not 90°, so they do not add to 180°. (A rhombus can be inscribed only if it is a square.)
   - **(গ) square** — it is cyclic, but it is just one special case of the rectangle; the rule applies to all rectangles.
   - **(ঘ) trapezium** — it is not a parallelogram at all (only one pair of parallel sides). Only an *isosceles* trapezium is cyclic.

   **Remember for the exam**

   - Cyclic quadrilateral: opposite angles sum to 180°; an exterior angle equals the interior opposite angle.
   - Always cyclic: rectangle, square, isosceles trapezium.
   - Not cyclic in general: rhombus (unless square), general parallelogram, kite (unless it has two right angles).

   </details>

25. **With reference to a 2 dimensional coordinate system, the vertices of a uniform and thin triangular pate are given by (0,0), (1,4) and (-7, 8) points. The centroid of the plate is-** *[RPGCL Assistant Engineer 2022 compact it 37 (ET: MIST)]*  
   **Ans:** (-2, 4)

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: $(-2, 4)$.** The centroid of a uniform triangular plate is the average of its three corner points: $\left(\frac{0 + 1 - 7}{3}, \frac{0 + 4 + 8}{3}\right) = (-2, 4)$.

   **Why it is right**

   The *centroid* is the point where the three *medians* of a triangle meet. A median joins a corner to the middle of the opposite side. For a thin plate of the same thickness and material everywhere (a *uniform* plate), the centroid is also the **centre of mass** — the point where the plate would balance on a pin.

   For vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$:

   $$G = \left(\frac{x_1 + x_2 + x_3}{3}, \frac{y_1 + y_2 + y_3}{3}\right)$$

   Step 1: x-coordinate $= \frac{0 + 1 + (-7)}{3} = \frac{-6}{3} = -2$.

   Step 2: y-coordinate $= \frac{0 + 4 + 8}{3} = \frac{12}{3} = 4$.

   So the centroid is $(-2, 4)$.

   **Remember for the exam**

   - The centroid divides each median in the ratio **2 : 1** (the longer part is on the corner side).
   - Midpoint of a segment: $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.
   - Area of a triangle from coordinates: $\frac{1}{2}\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\right|$. Here: $\frac{1}{2}|0 + 1(8 - 0) + (-7)(0 - 4)| = \frac{1}{2}(8 + 28) = 18$.
   - Centroid, circumcentre, incentre and orthocentre all coincide in an equilateral triangle.

   </details>

26. **ঘড়িতে এখন ৪ টা বাজে, ঘণ্টার কাটা ও মিনিটের কাটার মধ্যকার কোণ কত? ১২০ ডিগ্রি** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 120°.** At exactly 4 o'clock the minute hand points at 12 and the hour hand points at 4. Each hour mark is 30° apart, so the angle is $4 \times 30° = 120°$.

   **Why it is right**

   A clock face is a full circle of 360° with 12 hour marks, so the gap between two neighbouring marks is $360° \div 12 = 30°$.

   Step 1: At 4:00 the minute hand is at 12 (0°).

   Step 2: The hour hand is exactly at 4, which is $4 \times 30° = 120°$ from 12.

   Step 3: Angle between them $= 120°$. Using the formula $|30H - 5.5M| = |30 \times 4 - 0| = 120°$.

   Since 120° is less than 180°, it is already the smaller angle (the reflex angle on the other side is 240°).

   **Remember for the exam**

   - On the hour: angle $= 30 \times H$ (use $360 - 30H$ if the result exceeds 180°).
   - General formula: $\theta = |30H - 5.5M|$.
   - 3:00 → 90°, 6:00 → 180°, 8:00 → 120° (240° the other way), 12:00 → 0°.
   - The minute hand moves 6° per minute, the hour hand 0.5° per minute.

   </details>

27. **ঘড়িতে এখন ৪ টা বাজে, ঘণ্টার কাঁটা ও মিনিটের কাঁটার মধ্যকার কোণ কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   **Ans:** ১২০ ডিগ্রি

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 120°.** At 4:00 the hour hand points at 4 and the minute hand at 12. Each hour gap on the dial is 30°, so the angle is $4 \times 30° = 120°$.

   **Why it is right**

   The dial is 360° divided into 12 equal hour gaps: $360 \div 12 = 30°$ per gap.

   Step 1: Minute hand at 12 → 0°.

   Step 2: Hour hand at 4 → $4 \times 30 = 120°$.

   Step 3: Difference $= 120°$. Check with the formula $|30H - 5.5M| = |120 - 0| = 120°$.

   **Remember for the exam**

   - Angle on the hour $= 30H$ (or $360 - 30H$ if that is over 180°).
   - Minute hand speed: 6°/min; hour hand speed: 0.5°/min; relative speed: 5.5°/min.
   - The hands are at right angles (90°) 44 times a day and in a straight line (opposite) 22 times a day.
   - At 4:20 the angle is $|120 - 110| = 10°$ — the hour hand has moved 10° past 4.

   </details>

28. **Find the area of a circle whose circumference is 22\text{ cm}?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) 35.2\text{ cm}^2  
   (খ) 38.5\text{ cm}^2  
   (গ) 41.7\text{ cm}^2  
   (ঘ) 47.6\text{ cm}^2

   answer: খ — 38.5\text{ cm}^2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 38.5 cm².** From circumference $2\pi r = 22$, with $\pi = \frac{22}{7}$, the radius is $r = 3.5$ cm. Area $= \pi r^2 = \frac{22}{7} \times 3.5^2 = 38.5$ cm².

   **Why it is right**

   The *circumference* is the distance around a circle: $C = 2\pi r$. The *area* is the space inside: $A = \pi r^2$.

   Step 1: $2 \times \frac{22}{7} \times r = 22$, so $\frac{44}{7} r = 22$ and $r = 22 \times \frac{7}{44} = 3.5$ cm.

   Step 2: $A = \frac{22}{7} \times 3.5 \times 3.5 = \frac{22}{7} \times 12.25 = 38.5$ cm².

   Shortcut: $A = \frac{C^2}{4\pi} = \frac{22^2}{4 \times \frac{22}{7}} = \frac{484 \times 7}{88} = 38.5$ cm². (With $\pi = 3.1416$ you get 38.52, which still rounds to 38.5.)

   **Why the other options are wrong**

   - **(ক) 35.2**, **(গ) 41.7**, **(ঘ) 47.6** — none equals $\pi \times 3.5^2$; they come from using the wrong radius or skipping the square.

   **Remember for the exam**

   - $C = 2\pi r = \pi d$; $A = \pi r^2 = \frac{C^2}{4\pi}$.
   - With $\pi = \frac{22}{7}$, choose $r$ as a multiple of 7 or 3.5 for clean numbers: $r = 7$ → $C = 44$, $A = 154$; $r = 3.5$ → $C = 22$, $A = 38.5$.
   - Area of a semicircle $= \frac{1}{2}\pi r^2$; perimeter of a semicircle $= \pi r + 2r$.

   </details>

29. **A pole 6\text{m} high casts a shadow 2\sqrt{3}\text{ m} long on the ground, they find the angle of elevation of sun.** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) 30^\circ  
   (খ) 60^\circ  
   (গ) 45^\circ  
   (ঘ) 90^\circ

   answer: খ — 60^\circ  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 60°.** The pole, its shadow and the sun's ray make a right triangle. $\tan\theta = \frac{\text{height}}{\text{shadow}} = \frac{6}{2\sqrt{3}} = \sqrt{3}$, and $\tan 60° = \sqrt{3}$, so $\theta = 60°$.

   **Why it is right**

   The *angle of elevation* is the angle between the flat ground and the line of sight looking **up** at an object — here, the sun's ray that just passes the top of the pole.

   - Side opposite the angle = height of the pole = 6 m.
   - Side next to (adjacent to) the angle = shadow = $2\sqrt{3}$ m.

   Step 1: $\tan\theta = \frac{\text{opposite}}{\text{adjacent}} = \frac{6}{2\sqrt{3}} = \frac{3}{\sqrt{3}} = \sqrt{3}$.

   Step 2: $\tan 60° = \sqrt{3}$, so $\theta = 60°$.

   **Why the other options are wrong**

   - **(ক) 30°** — $\tan 30° = \frac{1}{\sqrt{3}}$; that would need the shadow to be longer than the pole ($6\sqrt{3}$ m).
   - **(গ) 45°** — $\tan 45° = 1$; the shadow would equal the height (6 m).
   - **(ঘ) 90°** — the sun directly overhead; there would be no shadow at all.

   **Remember for the exam**

   | $\theta$ | 0° | 30° | 45° | 60° | 90° |
   |---|---|---|---|---|---|
   | $\sin\theta$ | 0 | $\frac{1}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{\sqrt{3}}{2}$ | 1 |
   | $\cos\theta$ | 1 | $\frac{\sqrt{3}}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{1}{2}$ | 0 |
   | $\tan\theta$ | 0 | $\frac{1}{\sqrt{3}}$ | 1 | $\sqrt{3}$ | undefined |

   - Shadow = height → sun at 45°. Higher sun → shorter shadow.
   - Shadow $= \sqrt{3} \times$ height → 30°; shadow $= \frac{\text{height}}{\sqrt{3}}$ → 60°.

   </details>

30. **You are looking at a billboard 40m away with an angle of elevation of 30⁰. At what height is the billboard?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 20  
   b. 30  
   c. 40  
   d. 80

   answer: a — 20  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 20.** The exam treats 40 m as the straight line from your eye to the billboard (the *line of sight*), so height = 40 × sin 30° = 40 × ½ = 20 m.

   The *angle of elevation* is the angle between the flat ground line and your line of sight when you look **up** at something. Together with the height of the object they make a right-angled triangle:

   - the height is the side **opposite** the angle,
   - the ground distance is the side **next to** (adjacent to) the angle,
   - the line of sight is the **hypotenuse** (the longest, slanted side).

   ![Right triangle with an observer at the left corner, the angle of elevation a at the observer, a 50 feet horizontal side and a 30 feet vertical side](images/math-angle-of-elevation-right-triangle.jpg)
   *Figure: Angle of elevation in a right triangle — horizontal distance at the bottom, height on the right, line of sight as the slanted side. Source: Wikimedia Commons.*

   Step 1: Line of sight = 40 m, angle = 30°.
   Step 2: sin θ = opposite / hypotenuse, so height = 40 × sin 30° = 40 × 0.5 = **20 m**.

   **Ambiguity:** in most textbooks "40 m away" means the *horizontal* distance. Then height = 40 × tan 30° = 40/√3 ≈ 23.1 m, which is not among the options. So the only printed option that fits is 20 (the line-of-sight reading).

   - (b) 30 — no standard ratio of 40 at 30° gives 30.
   - (c) 40 — that would need a 45° angle with a 40 m horizontal distance (tan 45° = 1).
   - (d) 80 — that is 40 ÷ sin 30°, i.e. the hypotenuse if 40 were the height.

   **Remember for the exam**

   | Known side | Want | Use |
   |---|---|---|
   | Hypotenuse (line of sight) | Height | height = L × sin θ |
   | Horizontal distance | Height | height = d × tan θ |
   | Height | Horizontal distance | d = h × cot θ |

   - sin 30° = ½, tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.
   - Angle of depression = angle measured **down** from the horizontal; it equals the angle of elevation seen from the other end.

   </details>

31. **A ladder against a wall that tis perpendicular to the ground. If the bottom of the ladder is 4m away from the bottom of the wall, while the tip of the ladders is at a height of 3m, what is the length of the ladder?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 7 m  
   b. 35 m  
   c. 5 m  
   d. 25 m

   answer: c — 5 m  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 5 m.** The wall, the ground and the ladder make a right-angled triangle, and the ladder is the hypotenuse: √(4² + 3²) = √25 = 5 m.

   The wall stands at 90° to the ground. So the ground distance (4 m) and the height on the wall (3 m) are the two shorter sides, called *legs*. The ladder leans across from one to the other, so it is the longest side, the *hypotenuse*. The **Pythagoras theorem** says: hypotenuse² = leg₁² + leg₂².

   Step 1: 4² + 3² = 16 + 9 = 25.
   Step 2: Ladder = √25 = **5 m**.

   - (a) 7 m — this just adds 4 + 3; sides of a triangle are not added like that.
   - (b) 35 m — not linked to the numbers in any valid way.
   - (d) 25 m — this is the ladder length **squared**; the square root was forgotten.

   **Remember for the exam**

   - Common Pythagorean triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (6, 8, 10).
   - Ladder length known, find the height: height = √(ladder² − base²).
   - If the ladder slides down, the ladder length stays the same; only base and height change.

   </details>

32. **The triangular base of a prism is a right triangle of sides a and b =2a. The height h of the prism is equal to 10mm and its volume is equal to 40 mm³. What will be the lengths of the sides a and b of the triangle?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) 2mm and 3mm  
   b) 1 mm and 4 mm  
   c) 2 mm and 2 mm  
   d) 2 mm and 4 mm

   answer: d — 2 mm and 4 mm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 2 mm and 4 mm.** Volume of a prism = base area × height, so ½ × a × 2a × 10 = 10a² = 40, which gives a = 2 mm and b = 4 mm.

   A *prism* is a solid whose two ends are the same shape and whose sides are flat. Its volume is always **area of the base × height of the prism**. Here the base is a right triangle with legs a and b = 2a. The area of a right triangle is ½ × leg × leg.

   Step 1: Base area = ½ × a × 2a = a².
   Step 2: Volume = a² × 10 = 10a².
   Step 3: 10a² = 40 → a² = 4 → a = 2 mm.
   Step 4: b = 2a = **4 mm**.
   Check: ½ × 2 × 4 × 10 = 40 mm³ ✓.

   - (a) 2 and 3 — b is not 2a; volume would be 30 mm³.
   - (b) 1 and 4 — b is not 2a; volume would be 20 mm³.
   - (c) 2 and 2 — b is not 2a; volume would be 20 mm³.

   **Remember for the exam**

   | Solid | Volume |
   |---|---|
   | Any prism | base area × height |
   | Triangular prism | ½ × b × h × length |
   | Cuboid | l × b × h |
   | Cylinder | πr²h |
   | Pyramid / cone | ⅓ × base area × height |

   </details>

33. **The hypotenuse of a right triangle is 2 centimeters more than the longer side of the triangle. The shorter side of the triangle is 7 centimeters less than the longer side. Find the length of the hypotenuse.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 110 (ET: N/A)]*  
   (a) 13  
   (b) 15  
   (c) 17  
   (d) 19

   answer: c — 17  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 17.** Let the longer side be x. Then the shorter side is x − 7 and the hypotenuse is x + 2. Pythagoras gives x = 15, so the hypotenuse is 15 + 2 = 17 cm.

   In a right triangle, the *hypotenuse* is the side opposite the right angle and is the longest side. **Pythagoras theorem**: (short side)² + (long side)² = (hypotenuse)².

   Step 1: (x − 7)² + x² = (x + 2)².
   Step 2: x² − 14x + 49 + x² = x² + 4x + 4.
   Step 3: x² − 18x + 45 = 0 → (x − 15)(x − 3) = 0 → x = 15 or x = 3.
   Step 4: x = 3 makes the shorter side 3 − 7 = −4, which is impossible. So x = 15.
   Step 5: Sides are 8, 15 and **17**. Check: 64 + 225 = 289 = 17² ✓.

   - (a) 13 — would make the longer side 11 and the shorter 4; 16 + 121 = 137 ≠ 169.
   - (b) 15 — that is the longer side, not the hypotenuse.
   - (d) 19 — would give sides 10 and 17; 100 + 289 = 389 ≠ 361.

   **Remember for the exam**

   - Shortcut: test each option. Hypotenuse h → longer side h − 2 → shorter side h − 9, then check Pythagoras.
   - Always reject a root that makes a length zero or negative.
   - Triples worth knowing: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29).

   </details>

34. **In a triangle the lengths of the sides are 5, 9 and x. Which statement is always true?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 949]*  
   (a) x > 5  
   (b) x < 9  
   (c) 5 < x < 9  
   (d) 4 < x < 14

   answer: d — 4 < x < 14  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 4 < x < 14.** By the *triangle inequality*, the third side must be longer than the difference of the other two sides and shorter than their sum: 9 − 5 < x < 9 + 5.

   The **triangle inequality theorem** says: the sum of any two sides of a triangle is greater than the third side. If this fails, the three sticks cannot meet to close a triangle. Applying it to all three pairs:

   - 5 + 9 > x → x < 14
   - 5 + x > 9 → x > 4
   - 9 + x > 5 → always true for positive x

   So **4 < x < 14**, and this is the only statement that is true for every possible triangle.

   - (a) x > 5 — not always true; x = 4.5 makes a valid triangle (4.5 + 5 > 9).
   - (b) x < 9 — not always true; x = 12 makes a valid triangle (5 + 9 > 12).
   - (c) 5 < x < 9 — too narrow; values like 4.5 or 12 are also allowed.

   **Remember for the exam**

   - Third side range: |a − b| < x < a + b.
   - Number of whole-number values of x = (a + b) − |a − b| − 1. Here 14 − 4 − 1 = 9 values (5 to 13).
   - Can 3, 4, 8 form a triangle? Check only the two smaller sides: 3 + 4 = 7 < 8 → No.
   - The largest side is opposite the largest angle.

   </details>

35. **When base is 12 inch and height is 8inch of a triangle, its area?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 96 sq-in  
   খ. 48 sq-in  
   গ. 48 in  
   ঘ. 46 in

   answer: খ — 48 sq-in  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 48 sq-in.** Area of a triangle = ½ × base × height = ½ × 12 × 8 = 48 square inches.

   The *height* of a triangle is the straight (perpendicular) distance from the base to the opposite corner. A triangle is exactly half of a rectangle with the same base and height, so its area is half of base × height.

   Step 1: base × height = 12 × 8 = 96.
   Step 2: Half of it = 96 ÷ 2 = **48 sq-in**.

   - (ক) 96 sq-in — forgot to take half; this is the area of the full rectangle.
   - (গ) 48 in — right number but wrong unit; area is in **square** inches, not inches.
   - (ঘ) 46 in — wrong number and wrong unit.

   **Remember for the exam**

   | Shape | Area |
   |---|---|
   | Triangle | ½ × base × height |
   | Right triangle | ½ × leg₁ × leg₂ |
   | Equilateral triangle (side a) | (√3/4) × a² |
   | Any triangle (sides a, b, c) | Heron: √(s(s−a)(s−b)(s−c)), s = (a+b+c)/2 |

   - Area is always in square units; length and perimeter are in plain units.

   </details>

36. **What is the perimeter of a square, if its area is 400sq-m?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 40m  
   খ. 80m  
   গ. 20m  
   ঘ. 20sq-m

   answer: খ — 80m  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 80m.** A square of area 400 m² has side √400 = 20 m, so its perimeter is 4 × 20 = 80 m.

   A *square* has four equal sides. Its area is side × side, and its *perimeter* (the distance all the way round) is 4 × side.

   Step 1: side² = 400 → side = 20 m.
   Step 2: Perimeter = 4 × 20 = **80 m**.

   - (ক) 40m — that is only two sides (2 × 20).
   - (গ) 20m — that is just one side.
   - (ঘ) 20sq-m — wrong unit; a length is never in square metres.

   **Remember for the exam**

   - Square: area = a², perimeter = 4a, diagonal = a√2, area = (diagonal)² ÷ 2.
   - Shortcut: perimeter = 4√(area).
   - Rectangle: area = l × b, perimeter = 2(l + b).
   - If the side doubles, the perimeter doubles but the area becomes 4 times.

   </details>

37. **xy লেখচিত্রে সমীকরণ $y = -\frac{1}{2}x - 3$ এর রেখা যদি (c, −c) বিন্দুর মধ্য দিয়ে যায়, তবে c এর মান কত?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: c = 6.** The point (c, −c) lies on the line, so its x and y values must satisfy the equation y = −½x − 3.

   A point lies on a line only when putting its x and y into the line's equation makes both sides equal. So we replace x with c and y with −c and solve for c.

   Step 1: −c = −½c − 3.
   Step 2: Move the c terms to one side: −c + ½c = −3 → −½c = −3.
   Step 3: Multiply both sides by −2: **c = 6**.
   Check: at x = 6, y = −½ × 6 − 3 = −3 − 3 = −6 = −c ✓. So the point is (6, −6).

   (This entry prints no options, so there is no option letter.)

   **Remember for the exam**

   - In y = mx + c, m is the *slope* (steepness) and c is the *y-intercept* (where the line cuts the y-axis). Here slope = −½, y-intercept = −3.
   - x-intercept: put y = 0. Here 0 = −½x − 3 → x = −6.
   - Two lines are parallel if their slopes are equal; perpendicular if m₁ × m₂ = −1.
   - To test whether a point lies on a line, substitute it and check both sides match.

   </details>

38. **If the radius of a circle is decreased by 20%, then the area is decreased by:** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) 20%  
   (b) 30%  
   (c) 36%  
   (d) 40%

   answer: c — 36%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 36%.** Area of a circle is πr², so it depends on the **square** of the radius. New area = π(0.8r)² = 0.64πr², a fall of 100% − 64% = 36%.

   When a length changes, the area does not change by the same percent, because area multiplies two lengths together. A 20% cut in radius leaves 80% of the radius, and 80% of 80% is 64% of the area.

   Step 1: New radius = 0.8r.
   Step 2: New area = π × (0.8r)² = 0.64 πr².
   Step 3: Decrease = 1 − 0.64 = 0.36 = **36%**.

   Shortcut formula for two successive changes x% and y%: net change = x + y + xy/100. Here x = y = −20: −20 − 20 + 400/100 = **−36%**.

   - (a) 20% — would be true only if area changed in direct proportion to the radius.
   - (b) 30% — no correct calculation gives this.
   - (d) 40% — this is −20 − 20, forgetting the xy/100 term.

   **Remember for the exam**

   | Change in radius / side | Change in area |
   |---|---|
   | +10% | +21% |
   | +20% | +44% |
   | −10% | −19% |
   | −20% | −36% |
   | doubled | 4 times |

   - For volume (sphere, cube) the length is cubed: a 10% increase gives 1.1³ − 1 = 33.1% more volume.

   </details>

39. **If the volume of a cube is 27 cubic meters, find the surface area of the cube.** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 9 square meters  
   (b) 18 square meters  
   (c) 54 square meters  
   (d) None of them

   answer: c — 54 square meters  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 54 square meters.** Side = ∛27 = 3 m, and the surface area of a cube is 6 × side² = 6 × 9 = 54 m².

   A *cube* is a box whose six faces are equal squares. Its volume is side³ and its total surface area is the sum of the six square faces, 6 × side².

   Step 1: side³ = 27 → side = 3 m.
   Step 2: Area of one face = 3 × 3 = 9 m².
   Step 3: Total surface area = 6 × 9 = **54 m²**.

   - (a) 9 square meters — that is the area of only one face.
   - (b) 18 square meters — that is only two faces.
   - (d) None of them — wrong, because 54 is printed.

   **Remember for the exam**

   | Cube with side a | Formula |
   |---|---|
   | Volume | a³ |
   | Total surface area | 6a² |
   | Lateral (4 walls) area | 4a² |
   | Space diagonal | a√3 |
   | Total edge length | 12a |

   - Cuboid: volume = lbh, total surface area = 2(lb + bh + hl).

   </details>

40. **What is the distance between the line 8x+6y=17 and 8x+6y-37=0?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. -2  
   B. 1  
   C. 2  
   D. 6

   answer: C — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. 2.** The two lines have the same x and y coefficients, so they are parallel. Distance = |c₁ − c₂| / √(a² + b²) = |−17 − (−37)| / √(8² + 6²) = 20/10 = 2.

   Two lines ax + by + c₁ = 0 and ax + by + c₂ = 0 are *parallel* (they never meet), because they have the same slope. The shortest (perpendicular) distance between them is **|c₁ − c₂| / √(a² + b²)**. The x and y coefficients must match in both lines before you use this formula.

   Step 1: Write both in the form ax + by + c = 0: 8x + 6y − 17 = 0 and 8x + 6y − 37 = 0.
   Step 2: a = 8, b = 6, c₁ = −17, c₂ = −37.
   Step 3: |c₁ − c₂| = |−17 + 37| = 20.
   Step 4: √(64 + 36) = √100 = 10.
   Step 5: Distance = 20 ÷ 10 = **2**.

   - A. −2 — a distance can never be negative.
   - B. 1 — would need the numerator to be 10.
   - D. 6 — not produced by the formula.

   **Remember for the exam**

   - Point (x₁, y₁) to line ax + by + c = 0: distance = |ax₁ + by₁ + c| / √(a² + b²).
   - Parallel lines in slope form y = mx + c₁ and y = mx + c₂: distance = |c₁ − c₂| / √(1 + m²).
   - If the coefficients differ by a factor (e.g. 4x + 3y and 8x + 6y), first scale one line so a and b match.
   - Distance between points: √((x₂ − x₁)² + (y₂ − y₁)²).

   </details>

41. **A polygon with 25 sides can be triangulated into how many triangles?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   (a) 23  
   (b) 20  
   (c) 22  
   (d) 21

   answer: a — 23  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 23.** A polygon with n sides can be cut by non-crossing diagonals into exactly **n − 2** triangles. For n = 25: 25 − 2 = 23.

   *Triangulation* means cutting a polygon into triangles using *diagonals* (lines joining two corners that are not next to each other) that do not cross. However you draw the diagonals, the number of triangles is always the same: n − 2. A simple way to see it: pick one corner and draw every diagonal from it. Those diagonals go to all corners except itself and its two neighbours, giving n − 3 diagonals and n − 2 triangles.

   ![All 42 ways to triangulate a heptagon; every one of them has exactly 5 triangles](images/math-heptagon-triangulations-n-minus-2.png)
   *Figure: Every triangulation of a 7-sided polygon (heptagon) has 7 − 2 = 5 triangles. Source: Wikimedia Commons.*

   - (b) 20, (c) 22, (d) 21 — none equals n − 2; 22 is n − 3, which is the number of **diagonals** used, not triangles.

   **Remember for the exam**

   | Polygon with n sides | Formula | n = 25 |
   |---|---|---|
   | Triangles in a triangulation | n − 2 | 23 |
   | Diagonals used in a triangulation | n − 3 | 22 |
   | Total diagonals | n(n − 3)/2 | 275 |
   | Sum of interior angles | (n − 2) × 180° | 4140° |
   | Each exterior angle (regular) | 360°/n | 14.4° |

   - The interior-angle formula comes from the same idea: n − 2 triangles × 180° each.

   </details>

## Basic Arithmetic (23)

### Basic Arithmetic Problems (22)

1. **এক মাইলে কত ফুট?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ১,৫৭০  
   খ) ১,৬৮০  
   গ) ১,৭৬০  
   ঘ) ৫,২৮০

   answer: ঘ — ৫,২৮০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) ৫,২৮০.** 1 mile = 1,760 yards and 1 yard = 3 feet, so 1 mile = 1,760 × 3 = 5,280 feet.

   A *mile* is a length unit of the British (imperial) system. To change miles into feet, go through yards: first multiply by 1,760 to get yards, then by 3 to get feet.

   Step 1: 1 mile = 1,760 yards.
   Step 2: 1,760 × 3 = **5,280 feet**.

   - (ক) ১,৫৭০ — not a standard conversion.
   - (খ) ১,৬৮০ — not a standard conversion.
   - (গ) ১,৭৬০ — this is the number of **yards** in a mile, not feet.

   **Remember for the exam**

   | Unit | Equals |
   |---|---|
   | 1 foot | 12 inches |
   | 1 yard | 3 feet = 36 inches |
   | 1 mile | 1,760 yards = 5,280 feet |
   | 1 inch | 2.54 cm |
   | 1 mile | ≈ 1.609 km |
   | 1 nautical mile | 1,852 m |

   </details>

2. **0.1 × 0.1 × 0.1 = কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) 0.1  
   খ) 0.001  
   গ) 0.0001  
   ঘ) 1.0

   answer: খ — 0.001  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 0.001.** 0.1 × 0.1 = 0.01, and 0.01 × 0.1 = 0.001.

   When you multiply decimals, multiply the digits as whole numbers and then count the total number of decimal places. Each 0.1 has one decimal place, so three of them give three decimal places.

   Step 1: Digits: 1 × 1 × 1 = 1.
   Step 2: Total decimal places = 1 + 1 + 1 = 3.
   Step 3: Put the decimal point 3 places from the right: **0.001**.
   (Same as (1/10)³ = 1/1000.)

   - (ক) 0.1 — only one decimal place; this is 0.1 itself.
   - (গ) 0.0001 — four decimal places; that is 0.1 to the power 4.
   - (ঘ) 1.0 — multiplying numbers smaller than 1 always gives a smaller number, never 1.

   **Remember for the exam**

   - 0.1² = 0.01, 0.1³ = 0.001, 0.01² = 0.0001.
   - 0.2 × 0.2 = 0.04 (not 0.4).
   - Dividing by 0.1 is the same as multiplying by 10.
   - Multiplying two numbers between 0 and 1 always gives a smaller number.

   </details>

3. **৫, ৬ ও ৮-এর ল.সা.গু কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ৮০  
   খ) ১০০  
   গ) ১২০  
   ঘ) ১৪০

   answer: গ — ১২০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) ১২০.** 5 = 5, 6 = 2 × 3, 8 = 2³. LCM = 2³ × 3 × 5 = 120.

   The *LCM* (lowest common multiple, ল.সা.গু) is the smallest number that every given number divides exactly. To find it, write each number as a product of primes and take **each prime with its highest power**.

   Step 1: Prime factors: 5 = 5; 6 = 2 × 3; 8 = 2³.
   Step 2: Highest powers: 2³, 3¹, 5¹.
   Step 3: LCM = 8 × 3 × 5 = **120**.
   Check: 120 ÷ 5 = 24, 120 ÷ 6 = 20, 120 ÷ 8 = 15 ✓.

   - (ক) ৮০ — not divisible by 6.
   - (খ) ১০০ — not divisible by 6 or 8.
   - (ঘ) ১৪০ — not divisible by 6 or 8.

   **Remember for the exam**

   - LCM: highest power of every prime. HCF (গ.সা.গু): lowest power of the **common** primes only.
   - For two numbers: product = LCM × HCF.
   - Least number leaving the same remainder r on division by several numbers = LCM + r.
   - HCF of 5, 6, 8 is 1, so here LCM = 5 × 6 × 8 ÷ 2 (because 6 and 8 share a 2) = 120.

   </details>

4. **Find the greatest number that divides 148, 246, and 623 leaving remainders 4, 6, and 11 respectively.** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 6  
   B) 38  
   C) 18  
   D) 12

   answer: D — 12  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 12.** First subtract each remainder: 148 − 4 = 144, 246 − 6 = 240, 623 − 11 = 612. The required number must divide all three exactly, so it is their HCF, which is 12.

   If a number d divides 148 and leaves remainder 4, then d divides 148 − 4 = 144 with no remainder. The same is true for the other two numbers. The **greatest** such d is the *HCF* (highest common factor) of the three differences.

   Step 1: 144 = 2⁴ × 3².
   Step 2: 240 = 2⁴ × 3 × 5.
   Step 3: 612 = 2² × 3² × 17.
   Step 4: Common primes with lowest powers: 2² × 3 = **12**.
   Check: 148 = 12 × 12 + 4, 246 = 12 × 20 + 6, 623 = 12 × 51 + 11 ✓.

   - A) 6 — it also works, but it is not the **greatest** such number.
   - B) 38 — does not divide 144.
   - C) 18 — does not divide 240.

   **Remember for the exam**

   | Question type | Answer |
   |---|---|
   | Greatest number dividing a, b, c leaving remainders p, q, r | HCF(a − p, b − q, c − r) |
   | Greatest number dividing a, b, c leaving the **same** remainder | HCF(b − a, c − b, c − a) |
   | Least number that leaves remainder r when divided by x, y, z | LCM(x, y, z) + r |
   | Least number that leaves remainders x − k, y − k, z − k | LCM(x, y, z) − k |

   - The divisor must always be larger than every remainder (12 > 11 ✓).

   </details>

5. **Find the least positive number that leaves a remainder of 4 when divided by 5, 6, or 8 and is also a multiple of 11.** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 364  
   (b) 244  
   (c) 604  
   (d) 484

   answer: d — 484  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 484.** Numbers leaving remainder 4 when divided by 5, 6 and 8 have the form 120k + 4, because LCM(5, 6, 8) = 120. The first such number that 11 divides is 484 = 11 × 44.

   If a number leaves the same remainder 4 on division by 5, 6 and 8, then (number − 4) is divisible by all three, so it is a multiple of their *LCM* (lowest common multiple). Then we simply test multiples until one is also divisible by 11.

   Step 1: LCM(5, 6, 8) = 120, so the number = 120k + 4.
   Step 2: k = 1 → 124 = 11 × 11 + 3 ✗.
   Step 3: k = 2 → 244 = 11 × 22 + 2 ✗.
   Step 4: k = 3 → 364 = 11 × 33 + 1 ✗.
   Step 5: k = 4 → 484 = 11 × 44 ✓.

   Quick divisibility test for 11: alternate sum of digits. 4 − 8 + 4 = 0, so 484 is divisible by 11.

   - (a) 364 — leaves remainder 4 on 5, 6, 8, but 364 ÷ 11 leaves 1.
   - (b) 244 — same form, but 244 ÷ 11 leaves 2.
   - (c) 604 — it has the right form (604 − 4 = 600 = 120 × 5), but 604 ÷ 11 leaves 10, and it is bigger than 484 anyway.

   **Remember for the exam**

   - Least number leaving remainder r on division by a, b, c = LCM(a, b, c) + r.
   - With an extra "also divisible by m" condition: write LCM × k + r and try k = 1, 2, 3 … until m divides it.
   - Divisibility by 11: (sum of digits in odd places) − (sum in even places) is 0 or a multiple of 11.

   </details>

6. **Which of the following is the largest?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) 1/2  
   (b) 2/3  
   (c) 3/4  
   (d) 4/5

   answer: d — 4/5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 4/5.** As decimals: 1/2 = 0.5, 2/3 ≈ 0.667, 3/4 = 0.75, 4/5 = 0.8. The biggest is 4/5.

   To compare fractions, turn them into decimals or give them a common denominator. Using the LCM of 2, 3, 4, 5, which is 60: 1/2 = 30/60, 2/3 = 40/60, 3/4 = 45/60, 4/5 = 48/60. The largest numerator is 48, so **4/5** is the largest.

   There is also a pattern: each fraction has the form n/(n + 1). As n grows, the fraction gets closer to 1, so the one with the biggest n is the biggest.

   - (a) 1/2 = 0.5 — the smallest of the four.
   - (b) 2/3 ≈ 0.667 — smaller than 3/4 and 4/5.
   - (c) 3/4 = 0.75 — smaller than 4/5 = 0.8.

   **Remember for the exam**

   - n/(n + 1) **increases** with n: 1/2 < 2/3 < 3/4 < 4/5 < 5/6 …
   - (n + 1)/n **decreases** with n: 2/1 > 3/2 > 4/3 …
   - Cross-multiply to compare two fractions: a/b > c/d when a × d > b × c (for positive numbers). E.g. 3/4 vs 4/5: 15 < 16, so 4/5 is bigger.

   </details>

7. **What is the Least Common Multiple (LCM) of 12, 15, and 20?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 800]*  
   (a) 30  
   (b) 45  
   (c) 60  
   (d) 120

   answer: c — 60  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 60.** 12 = 2² × 3, 15 = 3 × 5, 20 = 2² × 5. LCM = 2² × 3 × 5 = 60.

   The *LCM* (Least Common Multiple) is the smallest number that all the given numbers divide exactly. Write each number as primes and take every prime with its **highest** power.

   Step 1: 12 = 2² × 3.
   Step 2: 15 = 3 × 5.
   Step 3: 20 = 2² × 5.
   Step 4: Highest powers: 2², 3, 5 → LCM = 4 × 3 × 5 = **60**.
   Check: 60 ÷ 12 = 5, 60 ÷ 15 = 4, 60 ÷ 20 = 3 ✓.

   - (a) 30 — not divisible by 12 or 20.
   - (b) 45 — not divisible by 12 or 20.
   - (d) 120 — it is a common multiple, but not the **least** one (120 = 2 × 60).

   **Remember for the exam**

   - HCF of 12, 15, 20 = 1 (no prime common to all three).
   - For two numbers only: LCM × HCF = product of the numbers.
   - LCM of fractions = LCM of numerators ÷ HCF of denominators; HCF of fractions = HCF of numerators ÷ LCM of denominators.
   - Bells ringing at 12, 15 and 20 minutes ring together again after 60 minutes — a classic LCM question.

   </details>

8. **তিন বছর আগে স্বামী, স্ত্রী ও তাদের সন্তানের গড় বয়স ছিল ২৭ বছর এবং পাঁচ বছর আগে স্ত্রী ও সন্তানের গড় বয়স ছিল ২০ বছর। স্বামীর বর্তমান বয়স কত?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*  
   ক. ৩৫ বছর  
   খ. ৪০ বছর  
   গ. ৫০ বছর  
   ঘ. কোনটিই নয়

   answer: খ — ৪০ বছর  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) ৪০ বছর.** Three years ago the three ages added to 3 × 27 = 81, so now they add to 81 + 9 = 90. Five years ago the wife and child added to 2 × 20 = 40, so now they add to 40 + 10 = 50. Husband = 90 − 50 = 40 years.

   In age problems, work with the **total** of ages, not the average. Total = average × number of people. Then, when time moves forward by t years, every person gets t years older, so the total grows by (t × number of people).

   Step 1: 3 years ago, total of husband + wife + child = 27 × 3 = 81.
   Step 2: Now, total = 81 + 3 × 3 = 90.
   Step 3: 5 years ago, total of wife + child = 20 × 2 = 40.
   Step 4: Now, total = 40 + 2 × 5 = 50.
   Step 5: Husband now = 90 − 50 = **40 years**.

   - (ক) ৩৫ বছর — would make the present total 85, not 90.
   - (গ) ৫০ বছর — that is the present total of wife and child, not the husband's age.
   - (ঘ) কোনটিই নয় — wrong, because 40 is printed.

   **Remember for the exam**

   - Total = average × count.
   - After t years, a group of n people's total age grows by n × t.
   - A common trap: adding 3 years only once to the total instead of 3 years for each person.
   - After t years, the **average** age of the same group simply goes up by t (27 three years ago → 30 now).

   </details>

9. **৪.০০৬ কে ০.০৪ দিয়ে ভাগ করলে ফলাফল হবে-** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
   ক. ১.০০৯
   খ. ১০.০৯
   গ. ১০০.৯
   ঘ. কোনোটিই নয়

   answer: ঘ — কোনোটিই নয়  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) কোনোটিই নয়.** 4.006 ÷ 0.04 = 400.6 ÷ 4 = 100.15, which is not among the options.

   To divide by a decimal, first make the divisor a whole number. Multiply both numbers by the same power of 10 — this does not change the answer.

   Step 1: The divisor 0.04 has two decimal places, so multiply both by 100: 4.006 ÷ 0.04 = 400.6 ÷ 4.
   Step 2: 400.6 ÷ 4 = **100.15**.
   Check: 0.04 × 100.15 = 4.006 ✓.

   - (ক) ১.০০৯ — the decimal point is shifted wrongly and the digits are wrong.
   - (খ) ১০.০৯ — the decimal point is in the wrong place (and 4.006 ÷ 4 = 1.0015, not 1.009).
   - (গ) ১০০.৯ — close in size but wrong; 0.04 × 100.9 = 4.036, not 4.006.

   Note: an older aptitude-book version of this sum uses **4.036** ÷ 0.04, which gives exactly 100.9 (option গ). The printed number here is 4.006, so with the question as printed the answer is (ঘ).

   **Remember for the exam**

   - Dividing by 0.1 = × 10; by 0.01 = × 100; by 0.04 = × 25.
   - Shortcut: 4.006 × 25 = 100.15.
   - Always check by multiplying back: divisor × answer should give the dividend.

   </details>

10. **১ বর্গ ইঞ্চি সমান কত বর্গ সেন্টিমিটার?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
   ক. ১
   খ. ৪.৪৬
   গ ৬.৪৫
   ঘ ৫.৪৫

   answer: গ — ৬.৪৫  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) ৬.৪৫.** 1 inch = 2.54 cm, so 1 square inch = 2.54 × 2.54 = 6.4516 ≈ 6.45 square centimetres.

   A *square inch* is the area of a square whose side is 1 inch. Since that side is 2.54 cm, the area in square centimetres is 2.54 squared. When you convert an **area**, you must square the length factor.

   Step 1: 1 inch = 2.54 cm (exact).
   Step 2: 1 sq inch = 2.54² = **6.4516 sq cm** ≈ 6.45.

   - (ক) ১ — confuses square inch with square centimetre.
   - (খ) ৪.৪৬ — not a correct conversion.
   - (ঘ) ৫.৪৫ — not a correct conversion.

   **Remember for the exam**

   | Length | Area |
   |---|---|
   | 1 inch = 2.54 cm | 1 sq inch = 6.4516 sq cm |
   | 1 foot = 30.48 cm | 1 sq foot ≈ 929 sq cm |
   | 1 metre = 100 cm | 1 sq metre = 10,000 sq cm |
   | 1 km = 1000 m | 1 sq km = 10⁶ sq m |

   - For volume, cube the length factor: 1 cubic inch ≈ 16.39 cubic cm.

   </details>

11. **M is older than N but younger than O. If m, n and o are the ages of M, N and O respectively, then which of the following is true? [ M বয়সে N থেকে বড়, O থেকে ছোট। M, N, O-এর বয়স m, n, o। কোনটি সঠিক? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 497]]*  
   (a) m > n > o  
   (b) o > m > n  
   (c) n > m > o  
   (d) o > n > m

   answer: b — o > m > n  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) o > m > n.** M is older than N, so m > n. M is younger than O, so o > m. Joining them: o > m > n.

   This is an *ordering* (ranking) question. Turn each sentence into an inequality, then chain the inequalities together.

   Step 1: "M is older than N" → m > n.
   Step 2: "M is younger than O" → O is older than M → o > m.
   Step 3: Chain: **o > m > n**. So O is the oldest and N is the youngest.

   - (a) m > n > o — says M is older than O, which is false.
   - (c) n > m > o — says N is older than M, which is false.
   - (d) o > n > m — says N is older than M, which is false.

   **Remember for the exam**

   - "older / taller / heavier than" → put a > sign from that person to the other.
   - "younger than" just flips the sign: A younger than B → b > a.
   - Inequalities chain (are *transitive*): if o > m and m > n, then o > n.
   - Write all relations first, then find the person who appears only on the left (largest) and only on the right (smallest).

   </details>

12. **When 4 is added to one half of a number, the result is 14. What is the number?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 949]*  
   (a) 20  
   (b) 25  
   (c) 30  
   (d) 31

   answer: a — 20  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 20.** Let the number be x. Then x/2 + 4 = 14, so x/2 = 10 and x = 20.

   Word problems like this become easy once you turn the sentence into an *equation*: "one half of a number" is x/2, "4 is added" is + 4, and "the result is 14" is = 14.

   Step 1: x/2 + 4 = 14.
   Step 2: Subtract 4 from both sides: x/2 = 10.
   Step 3: Multiply both sides by 2: **x = 20**.
   Check: half of 20 is 10, and 10 + 4 = 14 ✓.

   - (b) 25 — 12.5 + 4 = 16.5, not 14.
   - (c) 30 — 15 + 4 = 19, not 14.
   - (d) 31 — 15.5 + 4 = 19.5, not 14.

   **Remember for the exam**

   - "Undo" the steps in reverse order: subtract 4, then double → (14 − 4) × 2 = 20.
   - Fast MCQ trick: plug each option back into the sentence and see which one works.
   - Watch the wording: "half of (a number plus 4)" would be (x + 4)/2 = 14 → x = 24, a different answer.

   </details>

13. **If $\frac{1}{y} = 3\frac{1}{2}$, then $\frac{1}{y+2}$ = ?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 950]*  
   (a) $\frac{2}{16}$  
   (b) $\frac{2}{7}$  
   (c) $\frac{2}{11}$  
   (d) $\frac{7}{16}$

   answer: d — $\frac{7}{16}$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) $\frac{7}{16}$.** 3½ = 7/2, so 1/y = 7/2 and y = 2/7. Then y + 2 = 16/7, and 1/(y + 2) = 7/16.

   A *mixed number* like 3½ means 3 + ½. Turn it into an *improper fraction* first: 3½ = (3 × 2 + 1)/2 = 7/2. Then flip it to get y, since if 1/y = 7/2, then y = 2/7 (the *reciprocal*).

   Step 1: 1/y = 7/2 → y = 2/7.
   Step 2: y + 2 = 2/7 + 14/7 = 16/7.
   Step 3: 1/(y + 2) = **7/16**.

   - (a) 2/16 — wrong; it uses 2 on top instead of 7.
   - (b) 2/7 — this is y itself, not 1/(y + 2).
   - (c) 2/11 — not obtained by any correct step.

   **Remember for the exam**

   - Mixed number a b/c = (a × c + b)/c. E.g. 3½ = 7/2, 2⅓ = 7/3.
   - Reciprocal of a/b is b/a.
   - Adding a whole number to a fraction: write the whole number with the same denominator (2 = 14/7).
   - A common trap: 1/(y + 2) is **not** 1/y + 1/2.

   </details>

14. **What is the greatest prime factor of $(2^4)^2 - 1$?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 3  
   (b) 5  
   (c) 11  
   (d) 17

   answer: d — 17  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 17.** $(2^4)^2 - 1 = 16^2 - 1 = 255 = 15 \times 17 = 3 \times 5 \times 17$. The greatest prime factor is 17.

   A *prime factor* is a prime number that divides the given number exactly. The quickest route here is the *difference of squares* identity: $a^2 - b^2 = (a - b)(a + b)$.

   Step 1: $(2^4)^2 = 16^2 = 256$, so the number is 256 − 1 = 255.
   Step 2: $16^2 - 1^2 = (16 - 1)(16 + 1) = 15 \times 17$.
   Step 3: 15 = 3 × 5, so 255 = 3 × 5 × 17.
   Step 4: Prime factors are 3, 5 and 17 → greatest = **17**.

   - (a) 3 — a prime factor, but the smallest one.
   - (b) 5 — a prime factor, but not the greatest.
   - (c) 11 — not a factor at all (255 ÷ 11 = 23.18…).

   **Remember for the exam**

   - $a^2 - b^2 = (a - b)(a + b)$; $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.
   - $2^8 - 1 = 255 = 3 \times 5 \times 17$; $2^{16} - 1 = 3 \times 5 \times 17 \times 257$.
   - $(a^m)^n = a^{mn}$, so $(2^4)^2 = 2^8$.
   - Numbers of the form $2^{2^k} + 1$ (3, 5, 17, 257, 65537) are the Fermat primes.

   </details>

15. **Which one of the following is the minimum value of the sum of two positive integers whose product is 36?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 12  
   (b) 15  
   (c) 20  
   (d) 35

   answer: a — 12  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 12.** Of all pairs of positive integers whose product is 36, the pair 6 × 6 has the smallest sum, 6 + 6 = 12.

   When the product of two positive numbers is fixed, their sum is smallest when the two numbers are **equal** (or as close as possible). This is the *AM–GM inequality*: (a + b)/2 ≥ √(ab), so a + b ≥ 2√(ab) = 2√36 = 12, with equality when a = b = 6.

   | Pair | Sum |
   |---|---|
   | 1 × 36 | 37 |
   | 2 × 18 | 20 |
   | 3 × 12 | 15 |
   | 4 × 9 | 13 |
   | 6 × 6 | **12** |

   - (b) 15 — the sum of 3 and 12, not the minimum.
   - (c) 20 — the sum of 2 and 18, not the minimum.
   - (d) 35 — no integer pair with product 36 has this sum (1 + 36 = 37).

   **Remember for the exam**

   - Fixed product → sum is **minimum** when the numbers are equal: min sum = 2√P.
   - Fixed sum S → product is **maximum** when the numbers are equal: max product = (S/2)².
   - So a rectangle of fixed area has the least perimeter when it is a square; a rectangle of fixed perimeter has the most area when it is a square.

   </details>

16. **A computer takes 50 nanoseconds to do an addition. How many additions can it do in 1 second?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 20 million  
   (b) 25 million  
   (c) 30 million  
   (d) 35 million

   answer: a — 20 million  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 20 million.** 1 second = $10^9$ nanoseconds, so the number of additions = $10^9 / 50 = 2 \times 10^7$ = 20 million.

   A *nanosecond* (ns) is one billionth of a second, that is $10^{-9}$ s. If one addition takes 50 ns, the number of additions in one second is the total time divided by the time per addition.

   Step 1: 1 s = 1,000,000,000 ns.
   Step 2: 1,000,000,000 ÷ 50 = 20,000,000.
   Step 3: 20,000,000 = **20 million**.

   - (b) 25 million — would need 40 ns per addition.
   - (c) 30 million — would need about 33.3 ns per addition.
   - (d) 35 million — would need about 28.6 ns per addition.

   **Remember for the exam**

   | Unit | Seconds |
   |---|---|
   | millisecond (ms) | 10⁻³ |
   | microsecond (µs) | 10⁻⁶ |
   | nanosecond (ns) | 10⁻⁹ |
   | picosecond (ps) | 10⁻¹² |

   - Operations per second = 1 ÷ (time per operation). E.g. 1 ns per operation → 10⁹ operations per second (1 GHz-like rate).
   - 1 million = 10⁶, 1 billion = 10⁹.

   </details>

17. **What is the number of divisors of 1008?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 12  
   (b) 20  
   (c) 30  
   (d) 32

   answer: c — 30  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 30.** 1008 = $2^4 \times 3^2 \times 7^1$, so the number of divisors = (4 + 1)(2 + 1)(1 + 1) = 5 × 3 × 2 = 30.

   If a number is written as $p^a \times q^b \times r^c$ (p, q, r are different primes), every divisor picks a power of p from 0 to a (that is a + 1 choices), a power of q from 0 to b (b + 1 choices), and so on. Multiplying the choices gives the total number of divisors: **(a + 1)(b + 1)(c + 1)**.

   Step 1: 1008 ÷ 2 = 504, ÷ 2 = 252, ÷ 2 = 126, ÷ 2 = 63 → four 2s.
   Step 2: 63 = 9 × 7 = $3^2 \times 7$.
   Step 3: 1008 = $2^4 \times 3^2 \times 7^1$.
   Step 4: Divisors = (4 + 1)(2 + 1)(1 + 1) = **30**.

   - (a) 12 — too small; 1008 already has more than 12 divisors (1, 2, 3, 4, 6, 7, 8, 9, 12, 14, 16, 18, 21 …).
   - (b) 20 — misses one of the factors.
   - (d) 32 — not equal to the product of (power + 1) values.

   **Remember for the exam**

   - Number of divisors of $p^a q^b r^c$ = (a + 1)(b + 1)(c + 1).
   - Sum of divisors = $\frac{p^{a+1}-1}{p-1} \times \frac{q^{b+1}-1}{q-1} \times \dots$
   - A number has an **odd** number of divisors only if it is a perfect square.
   - Example: 36 = 2² × 3² → 3 × 3 = 9 divisors; 100 = 2² × 5² → 9 divisors.

   </details>

18. **দুটি সংখ্যার গুণফল ১৫৩৬, সংখ্যা দুটির ল.সা.গু. ৯৬ হলে, গ.সা.গু. কত?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) ১৬  
   (b) ১৩  
   (c) ২  
   (d) ৩

   answer: a — ১৬  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) ১৬.** For any two numbers, product = LCM × HCF. So HCF = 1536 ÷ 96 = 16.

   The *HCF* (গ.সা.গু, highest common factor) is the biggest number that divides both numbers. The *LCM* (ল.সা.গু, lowest common multiple) is the smallest number both divide. For **two** numbers these are linked by a neat rule: **first number × second number = LCM × HCF**.

   Step 1: 1536 = 96 × HCF.
   Step 2: HCF = 1536 ÷ 96 = **16**.
   Check with real numbers: 32 and 48 have HCF 16 and LCM 96, and 32 × 48 = 1536 ✓.

   - (b) ১৩ — 96 × 13 = 1248, not 1536.
   - (c) ২ — 96 × 2 = 192, not 1536.
   - (d) ৩ — 96 × 3 = 288, not 1536.

   **Remember for the exam**

   - Product = LCM × HCF works for **two** numbers only, not three.
   - The HCF always divides the LCM (96 ÷ 16 = 6 ✓). If it does not, the data is impossible.
   - If the HCF is 1 (co-prime numbers), LCM = product.
   - Other number = (LCM × HCF) ÷ known number.

   </details>

19. **A sum of Tk 312 was divided among 100 boys and girls in such a way that each boy gets Tk 3.6 and each girl Tk 2.4. The number of girls is-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 970]*  
   (a) 35  
   (b) 40  
   (c) 55  
   (d) 50

   answer: b — 40  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 40.** Let the number of boys be $x$; then the girls are $100 - x$. Writing the money equation and solving it gives 60 boys and **40 girls**.

   **Working (step by step):**

   - Total children = 100. Boys = $x$, girls = $100 - x$.
   - Money given to boys = $3.6x$. Money given to girls = $2.4(100 - x)$.
   - Total money: $3.6x + 2.4(100 - x) = 312$
   - $3.6x + 240 - 2.4x = 312$
   - $1.2x = 72$, so $x = 60$ boys.
   - Girls = $100 - 60 = 40$.
   - Check: $60 \times 3.6 = 216$ and $40 \times 2.4 = 96$; $216 + 96 = 312$. Correct.

   **Why the other options are wrong:**

   - (a) 35 girls → 65 boys → 234 + 84 = 318, not 312.
   - (c) 55 girls → 45 boys → 162 + 132 = 294.
   - (d) 50 girls → 50 boys → 180 + 120 = 300.

   **Remember for the exam:**

   - Fast "all-one-kind" trick: if all 100 were girls, money = 100 × 2.4 = 240. The real total is 72 more. Each boy adds 3.6 − 2.4 = 1.2 extra, so boys = 72 ÷ 1.2 = 60.
   - The same trick solves "cows and hens with legs", "₹5 and ₹10 coins" and similar two-type mixture problems.
   - Always check the answer by putting it back into the total.

   </details>

20. **The value of 0.1 × 0.1 is-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 0.1  
   (b) 1  
   (c) 0.01  
   (d) 0.001

   answer: c — 0.01  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 0.01.** $0.1 \times 0.1 = \frac{1}{10} \times \frac{1}{10} = \frac{1}{100} = 0.01$.

   **Why it is right:** When you multiply decimals, first multiply the numbers as if there were no decimal point: 1 × 1 = 1. Then count the digits after the decimal point in both numbers: 0.1 has one, and the other 0.1 has one, so the answer must have 1 + 1 = 2 decimal places. Writing 1 with two decimal places gives 0.01.

   **Why the other options are wrong:**

   - (a) 0.1 — this is only one of the numbers; multiplying by 0.1 makes a number ten times smaller.
   - (b) 1 — this would be 0.1 × 10.
   - (d) 0.001 — this has three decimal places; that is 0.1 × 0.1 × 0.1.

   **Remember for the exam:**

   - Multiplying by a number less than 1 makes the result smaller.
   - $0.1^2 = 0.01$, $0.1^3 = 0.001$, $0.2 \times 0.2 = 0.04$, $0.5 \times 0.5 = 0.25$.
   - $0.1 + 0.1 = 0.2$ (addition) but $0.1 \times 0.1 = 0.01$ (multiplication) — a common trap.
   - Dividing: $0.1 \div 0.1 = 1$.

   </details>

21. **A nurse has to record the temperature of a COVID-19 patient in Celsius, but her thermometer reads Fahrenheit. The patient's temperature is 100.7°F. What is the temperature in Celsius?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 38°C  
   (b) 36.5°C  
   (c) 37.5°C  
   (d) 38.2°C

   answer: d — 38.2°C  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 38.2°C.** Use the formula $C = (F - 32) \times \frac{5}{9}$: $(100.7 - 32) \times \frac{5}{9} = 68.7 \times \frac{5}{9} \approx 38.17 \approx 38.2$°C.

   **Why it is right:** Water freezes at 32°F (0°C) and boils at 212°F (100°C). So 180 Fahrenheit degrees cover the same range as 100 Celsius degrees. That is why we first subtract 32 (to start from the freezing point) and then multiply by $\frac{100}{180} = \frac{5}{9}$.

   **Working:**

   - $F - 32 = 100.7 - 32 = 68.7$
   - $68.7 \times 5 = 343.5$
   - $343.5 \div 9 = 38.17$
   - Rounded to one decimal place: **38.2°C**.

   **Why the other options are wrong:**

   - (a) 38°C — too rounded; 38°C is 100.4°F.
   - (b) 36.5°C — this is a normal body temperature (97.7°F).
   - (c) 37.5°C — this is 99.5°F.

   **Remember for the exam:**

   | Formula | Use |
   |---|---|
   | $C = (F - 32) \times 5/9$ | Fahrenheit → Celsius |
   | $F = C \times 9/5 + 32$ | Celsius → Fahrenheit |
   | $K = C + 273$ | Celsius → Kelvin |

   - Normal body temperature: 98.4°F ≈ 37°C.
   - −40° is the same on both scales.
   - General ratio: $\frac{C}{5} = \frac{F - 32}{9}$.

   </details>

22. **If the number a is $2^2 \times 3^1 \times 5^0$ and b is $2^1 \times 3^1 \times 5^1$, then the LCM of a and b is** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   (a) $2^2 \times 3^1 \times 5^1$  
   (b) $2^2 \times 3^2 \times 5^2$  
   (c) $2^3 \times 3^1 \times 5^0$  
   (d) $2^2 \times 3^2 \times 5^0$

   answer: a — $2^2 \times 3^1 \times 5^1$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) $2^2 \times 3^1 \times 5^1$.** The LCM (Least Common Multiple) is found by taking the **highest power** of every prime that appears in either number.

   **Why it is right:** A *prime factorization* writes a number as a product of primes. Here $a = 2^2 \times 3^1 \times 5^0 = 12$ and $b = 2^1 \times 3^1 \times 5^1 = 30$. The LCM must be divisible by both, so it needs enough of each prime to cover both numbers:

   - Prime 2: powers 2 and 1 → take the larger, $2^2$
   - Prime 3: powers 1 and 1 → $3^1$
   - Prime 5: powers 0 and 1 → $5^1$

   So LCM = $2^2 \times 3^1 \times 5^1 = 60$. Check: 60 ÷ 12 = 5 and 60 ÷ 30 = 2, and no smaller number works.

   **Why the other options are wrong:**

   - (b) $2^2 \times 3^2 \times 5^2 = 900$ — a common multiple, but not the least (the powers of 3 and 5 are too high).
   - (c) $2^3 \times 3^1 \times 5^0 = 24$ — not divisible by 30 (no factor 5).
   - (d) $2^2 \times 3^2 \times 5^0 = 36$ — not divisible by 30.

   **Remember for the exam:**

   - **LCM → highest power** of each prime; **HCF (GCD) → lowest power** of each common prime.
   - Here HCF = $2^1 \times 3^1 \times 5^0 = 6$.
   - Product rule: HCF × LCM = $a \times b$ → $6 \times 60 = 360 = 12 \times 30$.
   - Any number to the power 0 equals 1, so $5^0 = 1$.

   </details>

### Off-topic / Misplaced (Bangla Vocabulary) (1)

1. **যে স্বামীর স্ত্রী প্রবাসে থাকে তাকে কী বলে?** *[Bankers' Selection Committee Secretariat Post: Senior Office (ICT); Date: 17 May, 2024 Exam Taker: ANZA; Post: 156, MCQ [compact it 405]]*  
   ক. প্রোষিতভর্তৃকা  
   খ. প্রোষিতা  
   গ. প্রবাসিনী  
   ঘ. প্রোষিতপত্নীক

   answer: ঘ — প্রোষিতপত্নীক  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) প্রোষিতপত্নীক.** A husband whose wife lives abroad (far away from home) is called "প্রোষিতপত্নীক".

   **Why it is right:** This is a one-word substitution (এক কথায় প্রকাশ) question. The word is built from "প্রোষিত" (gone abroad, living away from home) + "পত্নী" (wife) + the suffix "-ক". So the word literally means "one whose wife is away from home", and it describes the husband. Dictionaries also give "প্রোষিতভার্য" as a synonym.

   **Why the other options are wrong:**

   - (ক) প্রোষিতভর্তৃকা — the opposite: a **wife** whose **husband** lives abroad ("ভর্তা" = husband).
   - (খ) প্রোষিতা — simply a woman who is staying away from home; it does not describe the husband.
   - (গ) প্রবাসিনী — a woman who lives abroad herself.

   **Remember for the exam:**

   | Phrase (meaning) | One word |
   |---|---|
   | Husband whose wife is abroad | প্রোষিতপত্নীক |
   | Wife whose husband is abroad | প্রোষিতভর্তৃকা |
   | Woman whose husband is dead (widow) | বিধবা |
   | Man whose wife is dead | বিপত্নীক |
   | Woman whose husband is alive | সধবা |

   - Trick: the word ends with the person who is **away** — "-পত্নীক" means the wife is away, so it describes the husband; "-ভর্তৃকা" means the husband is away, so it describes the wife.

   </details>

## Arithmetic & Number Series (20)

1. **K সংখ্যক ক্রমিক পূর্ণসংখ্যার যোগফল ৪১। সবচেয়ে ছোট সংখ্যাটি −৪০ হলে K-এর মান কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ৪০  
   খ) ৪১  
   গ) ৮১  
   ঘ) ৮২

   answer: ঘ — ৮২  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 82.** The integers from −40 to 40 cancel out to a sum of 0, so we need one more integer, 41, to make the sum 41. That is −40 to 41, which is 82 numbers.

   **Why it is right:** *Consecutive integers* are integers that follow one after another, like −2, −1, 0, 1, 2. Here the smallest is −40.

   - Pair them up: (−40 + 40) = 0, (−39 + 39) = 0, …, (−1 + 1) = 0, and 0 itself. So −40 + … + 40 = 0.
   - Adding the next integer, 41, makes the sum exactly 41.
   - So the list is −40, −39, …, 40, 41.
   - Number of terms = last − first + 1 = 41 − (−40) + 1 = 82.

   Check with the AP sum formula: $S = \frac{n}{2}(\text{first} + \text{last}) = \frac{82}{2}(-40 + 41) = 41 \times 1 = 41$. Correct.

   **Why the other options are wrong:**

   - (ক) 40 → −40 to −1, sum = −820.
   - (খ) 41 → −40 to 0, sum = −820.
   - (গ) 81 → −40 to 40, sum = 0 (forgets the term 41).

   **Remember for the exam:**

   - Number of integers from $a$ to $b$ (both included) = $b - a + 1$.
   - Sum of consecutive integers = $\frac{n}{2}(\text{first} + \text{last})$.
   - Symmetric negative and positive numbers cancel: $-k + \dots + k = 0$.
   - Common trap: forgetting to count 0 when the range crosses zero.

   </details>

2. **Find the missing number in the following sequence: 2, 6, 15, 31, 56, 92?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 128  
   (b) 135  
   (c) 141  
   (d) 148

   answer: c — 141  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 141.** The gaps between the terms are 4, 9, 16, 25, 36 — the perfect squares $2^2, 3^2, 4^2, 5^2, 6^2$. The next gap is $7^2 = 49$, so the next term is 92 + 49 = **141**.

   **Working:**

   | Step | Difference |
   |---|---|
   | 6 − 2 | 4 = $2^2$ |
   | 15 − 6 | 9 = $3^2$ |
   | 31 − 15 | 16 = $4^2$ |
   | 56 − 31 | 25 = $5^2$ |
   | 92 − 56 | 36 = $6^2$ |
   | next − 92 | 49 = $7^2$ → next = 141 |

   **Why the other options are wrong:**

   - (a) 128 → gap 36 again; the gaps must keep growing.
   - (b) 135 → gap 43, not a square.
   - (d) 148 → gap 56, not a square.

   **Remember for the exam:**

   - First step for any number series: **write the differences**. If they are not constant, look at the differences of the differences, or check for squares, cubes, primes or doubling.
   - Squares to know: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100.
   - Cubes to know: 1, 8, 27, 64, 125, 216.
   - Gaps of squares → second differences are odd numbers 5, 7, 9, 11, 13 (here 9−4 = 5, 16−9 = 7, …), a quick double check.

   </details>

3. **What is the sum of 1 + 3 + 5 ….. + 21?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 81  
   (b) 100  
   (c) 110  
   (d) 121

   answer: d — 121  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 121.** 1, 3, 5, …, 21 are the first 11 odd numbers, and the sum of the first $n$ odd numbers is $n^2$, so the sum is $11^2 = 121$.

   **Why it is right:**

   - Count the terms: $n = \frac{21 + 1}{2} = 11$ (or $\frac{21 - 1}{2} + 1 = 11$, since the common difference is 2).
   - Sum of the first $n$ odd numbers = $n^2$ → $11^2 = 121$.
   - Check with the AP formula: $S = \frac{n}{2}(\text{first} + \text{last}) = \frac{11}{2}(1 + 21) = 11 \times 11 = 121$.

   Why $n^2$? 1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9, 1 + 3 + 5 + 7 = 16 — each new odd number turns one square into the next bigger square.

   **Why the other options are wrong:**

   - (a) 81 = $9^2$ → only up to 17.
   - (b) 100 = $10^2$ → only up to 19.
   - (c) 110 → this is the sum of the first 10 **even** numbers (2 + 4 + … + 20 = $10 \times 11$).

   **Remember for the exam:**

   | Series | Sum |
   |---|---|
   | 1 + 2 + … + n | $\frac{n(n+1)}{2}$ |
   | 1 + 3 + 5 + … (n odd terms) | $n^2$ |
   | 2 + 4 + 6 + … (n even terms) | $n(n+1)$ |
   | $1^2 + 2^2 + … + n^2$ | $\frac{n(n+1)(2n+1)}{6}$ |
   | $1^3 + 2^3 + … + n^3$ | $\left[\frac{n(n+1)}{2}\right]^2$ |

   - Number of odd numbers from 1 to an odd number $L$ = $\frac{L + 1}{2}$.

   </details>

4. **Find the missing number: 5, 11, 23, 47, ….. ?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 91  
   (b) 93  
   (c) 95  
   (d) 97

   answer: c — 95  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 95.** Each term is the previous term doubled plus 1: 47 × 2 + 1 = **95**.

   **Working:**

   - 5 × 2 + 1 = 11
   - 11 × 2 + 1 = 23
   - 23 × 2 + 1 = 47
   - 47 × 2 + 1 = 95

   Another way to see it: the differences are 6, 12, 24 — each one doubles — so the next difference is 48, and 47 + 48 = 95. Both methods give the same answer, which is a good check.

   **Why the other options are wrong:**

   - (a) 91 → difference 44, does not continue 6, 12, 24.
   - (b) 93 → 47 × 2 − 1; uses the wrong sign.
   - (d) 97 → 47 × 2 + 3; adds the wrong number.

   **Remember for the exam:**

   - If the terms roughly double each time, test the pattern $\times 2 \pm k$.
   - If the differences themselves form a doubling series (6, 12, 24, 48), the rule is "× 2 + constant".
   - Related patterns: × 2 − 1 (3, 5, 9, 17, 33), × 3 + 1 (1, 4, 13, 40), $n^2 + 1$ (2, 5, 10, 17).

   </details>

5. **তিন ক্রমের ম্যাজিক বর্গে ম্যাজিক সংখ্যা কোনটি?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1 (ET: BUET)]*  
   a) ১২  
   b) ১৫  
   c) ১৬  
   d) ৩৪

   answer: b — ১৫  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 15.** In a 3 × 3 magic square that uses the numbers 1 to 9, every row, every column and both diagonals add up to the same number, called the *magic constant*, and it equals 15.

   **Why it is right:** A *magic square* of order $n$ is an $n \times n$ grid filled with the numbers 1 to $n^2$ so that every row, column and main diagonal has the same sum.

   - Total of all numbers 1 to 9 = $\frac{9 \times 10}{2} = 45$.
   - These 45 are split equally over 3 rows, so each row sums to $45 \div 3 = 15$.
   - General formula: $M = \frac{n(n^2 + 1)}{2}$ → for $n = 3$: $\frac{3 \times 10}{2} = 15$.

   ![A 3 by 3 magic square with rows 2 7 6, 9 5 1 and 4 3 8, where every row, column and diagonal adds up to 15](images/math-magic-square-3x3-constant-15.svg)
   *Figure: The 3×3 magic square (Lo Shu square) with magic constant 15. Source: Wikimedia Commons.*

   **Why the other options are wrong:**

   - (a) 12 — too small; 3 rows × 12 = 36, not 45.
   - (c) 16 — 3 × 16 = 48, more than 45.
   - (d) 34 — this is the magic constant of a **4 × 4** magic square.

   **Remember for the exam:**

   | Order $n$ | Magic constant $\frac{n(n^2+1)}{2}$ |
   |---|---|
   | 3 | 15 |
   | 4 | 34 |
   | 5 | 65 |
   | 6 | 111 |

   - In the 3 × 3 square the centre is always 5 (the middle number of 1–9).

   </details>

6. **প্রথম n সংখ্যক বিজোড় স্বাভাবিক সংখ্যার সমষ্টি কত?** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1 (ET: BUET)]*  
   a) 2n  
   b) n^2  
   c) n^3  
   d) \frac{n^2}{2}

   answer: b — n^2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) $n^2$.** The sum of the first $n$ odd natural numbers $1 + 3 + 5 + \dots + (2n - 1)$ is always $n^2$.

   **Why it is right:** The odd numbers form an *arithmetic progression* (AP: a list where each term increases by the same amount) with first term 1 and common difference 2. The $n$-th odd number is $2n - 1$. Using the AP sum formula:

   $S = \frac{n}{2}(\text{first} + \text{last}) = \frac{n}{2}(1 + 2n - 1) = \frac{n}{2} \times 2n = n^2$

   Quick check: 1 = $1^2$, 1 + 3 = 4 = $2^2$, 1 + 3 + 5 = 9 = $3^2$, 1 + 3 + 5 + 7 = 16 = $4^2$.

   **Why the other options are wrong:**

   - (a) $2n$ — this is the $n$-th **even** number, not a sum.
   - (c) $n^3$ — too large (for $n = 2$ it gives 8, but 1 + 3 = 4).
   - (d) $\frac{n^2}{2}$ — for $n = 2$ it gives 2, not 4.

   **Remember for the exam:**

   | Series | Sum |
   |---|---|
   | First $n$ natural numbers | $\frac{n(n+1)}{2}$ |
   | First $n$ odd numbers | $n^2$ |
   | First $n$ even numbers | $n(n+1)$ |
   | Squares $1^2 + … + n^2$ | $\frac{n(n+1)(2n+1)}{6}$ |
   | Cubes $1^3 + … + n^3$ | $\left[\frac{n(n+1)}{2}\right]^2$ |

   - $n$-th odd number = $2n - 1$; $n$-th even number = $2n$.

   </details>

7. **On a2 km road, a total of 201 trees are planted on the side of the road at equal distances. How many such trees will be planted on a 50 km road such that the distance between two consecutive trees is the same as that of the consecutive trees on the 2 km road?** *[Combined Bank Officer (IT) 04.10.2024 compact it 10 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 891]*  
   (a) 501  
   (b) 1000  
   (c) 5000  
   (d) 5001

   answer: d — 5001  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 5001.** 201 trees on 2 km leave 200 equal gaps of 10 m each. A 50 km road at 10 m gaps has 5000 gaps, which need 5000 + 1 = **5001** trees.

   **Why it is right:** When trees are planted along a straight road with a tree at **both ends**, the number of trees is always one more than the number of gaps (think of fence posts).

   **Working:**

   - 2 km = 2000 m.
   - Trees = 201 → gaps = 201 − 1 = 200.
   - Distance between two trees = 2000 ÷ 200 = 10 m.
   - 50 km = 50,000 m → gaps = 50,000 ÷ 10 = 5000.
   - Trees = 5000 + 1 = **5001**.

   **Why the other options are wrong:**

   - (a) 501 → this would be a 5 km road.
   - (b) 1000 → no meaning here; it ignores the 10 m gap.
   - (c) 5000 → counts only the gaps and forgets the extra tree at the end.

   **Remember for the exam:**

   | Situation | Number of objects |
   |---|---|
   | Straight line, objects at both ends | gaps + 1 |
   | Straight line, object at one end only | gaps |
   | Straight line, no object at the ends | gaps − 1 |
   | Closed loop (circle, boundary of a field) | gaps |

   - Gap length = total length ÷ (number of objects − 1) for a straight line with both ends planted.
   - If trees are on **both sides** of the road, double the one-side count.

   </details>

8. **1^2 + 2^2 + 3^2 + ................ + 7^2 ধারাটির সমষ্টি কত?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 9 (ET: BIBM)]*  
   a) \frac{n(n+1)}{2}  
   b) \left\{\frac{n(n+1)}{2}\right\}  
   c) \frac{n(n+1)(n+2)}{6}  
   d) \frac{n(n+1)(2n+1)}{6}

   answer: d — \frac{n(n+1)(2n+1)}{6}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) $\frac{n(n+1)(2n+1)}{6}$.** This is the formula for the sum of squares $1^2 + 2^2 + \dots + n^2$. With $n = 7$ it gives $\frac{7 \times 8 \times 15}{6} = 140$.

   **Why it is right:** The question asks for the sum of the squares of 1 to 7, but the options are formulas, so we choose the formula that gives that sum.

   **Working with $n = 7$:**

   - $n + 1 = 8$, $2n + 1 = 15$
   - $7 \times 8 \times 15 = 840$
   - $840 \div 6 = 140$
   - Direct check: 1 + 4 + 9 + 16 + 25 + 36 + 49 = 140. Correct.

   **Why the other options are wrong:**

   - (a) $\frac{n(n+1)}{2}$ — sum of $1 + 2 + \dots + n$ (not squared): gives 28.
   - (b) $\left\{\frac{n(n+1)}{2}\right\}$ — as printed, the same as (a); its **square** $\left[\frac{n(n+1)}{2}\right]^2$ is the sum of cubes (784 for $n = 7$).
   - (c) $\frac{n(n+1)(n+2)}{6}$ — sum of triangular numbers (tetrahedral number): gives 84.

   **Remember for the exam:**

   | Series | Formula | $n = 7$ |
   |---|---|---|
   | $1 + 2 + … + n$ | $\frac{n(n+1)}{2}$ | 28 |
   | $1^2 + 2^2 + … + n^2$ | $\frac{n(n+1)(2n+1)}{6}$ | 140 |
   | $1^3 + 2^3 + … + n^3$ | $\left[\frac{n(n+1)}{2}\right]^2$ | 784 |
   | $1 + 3 + 5 + …$ ($n$ terms) | $n^2$ | 49 |

   - Sum of cubes = (sum of numbers)² — a favourite exam fact.

   </details>

9. **১ থেকে ৩০ পর্যন্ত সংখ্যাসমূহের যোগফল কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ৩৫৫  
   খ. ৪৬৫  
   গ. ৫২৫  
   ঘ. ৬৭৫

   answer: খ — ৪৬৫  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 465.** The sum of the first $n$ natural numbers is $\frac{n(n+1)}{2}$, so $1 + 2 + \dots + 30 = \frac{30 \times 31}{2} = 465$.

   **Why it is right:** Write the numbers forwards and backwards and add them in pairs: 1 + 30 = 31, 2 + 29 = 31, 3 + 28 = 31, and so on. There are 30 numbers, so 15 pairs, each adding to 31. Total = 15 × 31 = **465**. This is exactly what the formula $\frac{n(n+1)}{2}$ does.

   **Working:**

   - $n = 30$, $n + 1 = 31$
   - $30 \times 31 = 930$
   - $930 \div 2 = 465$

   **Why the other options are wrong:**

   - (ক) 355 — no matching formula; too small.
   - (গ) 525 — this is the sum from 1 to about 32 (528), not 30.
   - (ঘ) 675 — far too large.

   **Remember for the exam:**

   | Sum | Value |
   |---|---|
   | 1 to 10 | 55 |
   | 1 to 20 | 210 |
   | 1 to 30 | 465 |
   | 1 to 50 | 1275 |
   | 1 to 100 | 5050 |

   - Sum of an AP = $\frac{n}{2}(\text{first} + \text{last})$.
   - Sum from $a$ to $b$ = (sum 1 to $b$) − (sum 1 to $a - 1$).

   </details>

10. **The number 3 divides 'a' with a result of 'b' and a reminder of 2. The number 3 divides 'b' with a result of 2 and 'a' reminder of 1. What is the value of 'a'?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*  
   (a) 13  
   (b) 17  
   (c) 23  
   (d) 21

   answer: c — 23  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 23.** From the second sentence $b = 3 \times 2 + 1 = 7$, and from the first $a = 3 \times 7 + 2 = 23$.

   **Why it is right:** Division rule: **Dividend = Divisor × Quotient + Remainder.** Here "result" means the quotient.

   - "3 divides $b$ with a result of 2 and a remainder of 1" → $b = 3 \times 2 + 1 = 7$.
   - "3 divides $a$ with a result of $b$ and a remainder of 2" → $a = 3 \times b + 2 = 3 \times 7 + 2 = 23$.
   - Check: 23 ÷ 3 = 7 remainder 2, and 7 ÷ 3 = 2 remainder 1. Both match.

   **Why the other options are wrong:**

   - (a) 13 → 13 ÷ 3 = 4 remainder 1 (remainder must be 2).
   - (b) 17 → 17 ÷ 3 = 5 remainder 2, but then $b = 5$, and 5 ÷ 3 = 1 remainder 2, not 2 remainder 1.
   - (d) 21 → divisible by 3, remainder 0.

   **Remember for the exam:**

   - Dividend = Divisor × Quotient + Remainder.
   - The remainder is always smaller than the divisor.
   - For chained divisions, solve from the **last** (innermost) step backwards.
   - Shortcut: $a = 3(3 \times 2 + 1) + 2 = 9 \times 2 + 3 \times 1 + 2 = 23$.

   </details>

11. **A prime number is a number that is divisible only by itself and 1. Which of the following is not a prime number?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)], [Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 2  
   (b) 7  
   (c) 99  
   (d) 181

   answer: c — 99  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 99.** 99 = 9 × 11 (= $3^2 \times 11$), so it has divisors other than 1 and itself; it is a *composite* number, not a prime.

   **Why it is right:** A *prime number* has exactly two divisors: 1 and itself. To test a number, try dividing it by the primes up to its square root.

   - 99: digit sum 9 + 9 = 18 is divisible by 3 (and 9), so 99 is divisible by 3. Not prime.

   **Why the other options are wrong (they are prime):**

   - (a) 2 — the only even prime number.
   - (b) 7 — divisible only by 1 and 7.
   - (d) 181 — $\sqrt{181} \approx 13.4$; it is not divisible by 2, 3, 5, 7, 11 or 13, so it is prime.

   **Remember for the exam:**

   - 1 is neither prime nor composite.
   - 2 is the smallest prime and the only even prime.
   - There are 25 primes below 100 (4 below 10).
   - Divisibility tests: by 3 → digit sum divisible by 3; by 9 → digit sum divisible by 9; by 11 → difference of alternate digit sums is 0 or a multiple of 11.
   - Common "looks prime but is not": 51 (3 × 17), 57 (3 × 19), 91 (7 × 13), 87 (3 × 29).

   </details>

12. **৬০ থেকে ৮০ এর মধ্যে বৃহত্তর ও ক্ষুদ্রতম মৌলিক সংখ্যার অন্তর কত?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   **Ans:** ১৮

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 18.** The smallest prime between 60 and 80 is 61 and the largest is 79, so the difference is 79 − 61 = **18**.

   **Why it is right:** A *prime number* has exactly two divisors, 1 and itself. Check the numbers between 60 and 80 (to test a number below 81, dividing by 2, 3, 5 and 7 is enough, because $\sqrt{80} < 9$):

   | Number | Prime? |
   |---|---|
   | 61 | yes |
   | 63 | no (7 × 9) |
   | 67 | yes |
   | 69 | no (3 × 23) |
   | 71 | yes |
   | 73 | yes |
   | 77 | no (7 × 11) |
   | 79 | yes |

   So the primes are 61, 67, 71, 73, 79. Largest − smallest = 79 − 61 = 18.

   **Remember for the exam:**

   - Primes from 1 to 100 (25 in total): 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.
   - Count by range: 1–10 → 4, 11–20 → 4, 21–30 → 2, 31–40 → 2, 41–50 → 3, 51–60 → 2, 61–70 → 2, 71–80 → 3, 81–90 → 2, 91–100 → 1.
   - To test if $n$ is prime, divide only by primes up to $\sqrt{n}$.

   </details>

13. **1\text{ cm}^3 কত \text{m}^3 এর সমান?** *[BPSC Instructor 31.10.2022 compact it 66 (ET: N/A)]*  
   (ক) 10^{-6}\text{ m}^3  
   (খ) 10^{-3}\text{ m}^3  
   (গ) 10^{-2}\text{ m}^3  
   (ঘ) 0.1\text{ m}^3  
   **উত্তর: ক**

   answer: ক — 10^{-6}\text{ m}^3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) $10^{-6}$ m³.** 1 m = 100 cm, so 1 cm = $10^{-2}$ m and 1 cm³ = $(10^{-2})^3$ m³ = $10^{-6}$ m³.

   **Why it is right:** Volume has **three** length dimensions (length × width × height), so a length conversion factor must be **cubed** for volume.

   - 1 cm = 0.01 m = $10^{-2}$ m
   - 1 cm³ = $10^{-2} \times 10^{-2} \times 10^{-2}$ m³ = $10^{-6}$ m³
   - In the other direction: 1 m³ = $100^3$ cm³ = $10^6$ cm³ (one million).

   **Why the other options are wrong:**

   - (খ) $10^{-3}$ m³ — this is 1 litre (1000 cm³), not 1 cm³.
   - (গ) $10^{-2}$ m³ — this is the length factor, not cubed.
   - (ঘ) 0.1 m³ — far too large (100,000 cm³).

   **Remember for the exam:**

   | Conversion | Value |
   |---|---|
   | 1 cm | $10^{-2}$ m |
   | 1 cm² | $10^{-4}$ m² |
   | 1 cm³ | $10^{-6}$ m³ |
   | 1 litre | 1000 cm³ = $10^{-3}$ m³ |
   | 1 mL | 1 cm³ |
   | 1 m³ | 1000 litres |

   - Rule: square the factor for area, cube it for volume.

   </details>

14. **Of the series 5+8+11+14 ________ which term is 383?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) 122ᵗʰ  
   b) 127ᵗʰ  
   c) 136ᵗʰ  
   d) 144ᵗʰ

   answer: b — 127ᵗʰ  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 127th.** The series is an AP with first term $a = 5$ and common difference $d = 3$. From $383 = 5 + (n - 1) \times 3$ we get $n = 127$.

   **Why it is right:** An *arithmetic progression* (AP) is a list where each term grows by the same amount $d$. Its $n$-th term is $T_n = a + (n - 1)d$.

   **Working:**

   - $a = 5$, $d = 8 - 5 = 3$, $T_n = 383$
   - $383 = 5 + (n - 1) \times 3$
   - $378 = (n - 1) \times 3$
   - $n - 1 = 126$
   - $n = 127$
   - Check: $5 + 126 \times 3 = 5 + 378 = 383$. Correct.

   **Why the other options are wrong:**

   - (a) 122nd → $5 + 121 \times 3 = 368$.
   - (c) 136th → $5 + 135 \times 3 = 410$.
   - (d) 144th → $5 + 143 \times 3 = 434$.

   **Remember for the exam:**

   | Need | Formula |
   |---|---|
   | $n$-th term | $T_n = a + (n - 1)d$ |
   | Position of a term $L$ | $n = \frac{L - a}{d} + 1$ |
   | Sum of $n$ terms | $S_n = \frac{n}{2}[2a + (n - 1)d]$ |
   | Sum (first and last known) | $S_n = \frac{n}{2}(a + L)$ |

   - Quick test: $(L - a)$ must divide exactly by $d$; otherwise $L$ is not a term of the series.

   </details>

15. **How many positive integers less than ten thousand are multiples of both eight and eighteen?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 70  
   b. 72  
   c. 138  
   d. 139

   answer: c — 138  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 138.** A number that is a multiple of both 8 and 18 is a multiple of their LCM, 72. Multiples of 72 below 10,000: $\lfloor 9999 \div 72 \rfloor = 138$.

   **Why it is right:** The *LCM* (Least Common Multiple) of two numbers is the smallest number divisible by both. Every common multiple is a multiple of the LCM.

   **Working:**

   - $8 = 2^3$, $18 = 2 \times 3^2$
   - LCM = $2^3 \times 3^2 = 72$ (highest power of each prime)
   - "Less than ten thousand" means up to 9999.
   - $9999 \div 72 = 138.875$ → take the whole part: **138**.
   - Check: $138 \times 72 = 9936 < 10000$, and $139 \times 72 = 10008 > 10000$.

   **Why the other options are wrong:**

   - (a) 70 and (b) 72 — 72 is the LCM itself, not the count of its multiples; 70 has no meaning here.
   - (d) 139 — counts 10,008, which is not less than 10,000.

   **Remember for the exam:**

   - Common multiples of $a$ and $b$ = multiples of LCM($a$, $b$). **Do not** use $a \times b$ (8 × 18 = 144 would give only 69).
   - Number of multiples of $k$ from 1 to $N$ = $\lfloor N / k \rfloor$; for "less than $N$" use $N - 1$.
   - Multiples of $a$ **or** $b$ up to $N$ = $\lfloor N/a \rfloor + \lfloor N/b \rfloor - \lfloor N/\text{LCM} \rfloor$ (inclusion–exclusion).

   </details>

16. **The H.S.F and L.C.M of two number are 12 and 288 respectively. If one of the numbers is 96, find the other.** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 34  
   b. 36  
   c. 38  
   d. 40

   answer: b — 36  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 36.** For any two numbers, HCF × LCM = product of the numbers. So $12 \times 288 = 96 \times x$, which gives $x = 36$.

   **Why it is right:** The *HCF* (Highest Common Factor, also called GCD) is the biggest number that divides both; the *LCM* is the smallest number both divide into. For two numbers $a$ and $b$, always $\text{HCF} \times \text{LCM} = a \times b$.

   **Working:**

   - $12 \times 288 = 3456$
   - $3456 \div 96 = 36$
   - Check: HCF(96, 36) = 12 and LCM(96, 36) = 288. Both match.

   **Why the other options are wrong:**

   - (a) 34 → HCF(96, 34) = 2, not 12.
   - (c) 38 → HCF(96, 38) = 2.
   - (d) 40 → HCF(96, 40) = 8.

   **Remember for the exam:**

   - Other number = $\frac{\text{HCF} \times \text{LCM}}{\text{given number}}$.
   - The HCF always divides the LCM exactly (288 ÷ 12 = 24); if it does not, no such numbers exist.
   - Both numbers must be multiples of the HCF — a quick way to cancel options (34, 38 and 40 are not multiples of 12).
   - The product rule holds for **two** numbers only, not three.

   </details>

17. **How many prime numbers are there from 1 to 10?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 10  
   খ. 5  
   গ. 4  
   ঘ. 3

   answer: গ — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 4.** The prime numbers from 1 to 10 are 2, 3, 5 and 7 — four of them.

   **Why it is right:** A *prime number* is a number greater than 1 with exactly two divisors, 1 and itself.

   | Number | Prime? | Reason |
   |---|---|---|
   | 1 | no | only one divisor |
   | 2 | yes | |
   | 3 | yes | |
   | 4 | no | 2 × 2 |
   | 5 | yes | |
   | 6 | no | 2 × 3 |
   | 7 | yes | |
   | 8 | no | 2 × 4 |
   | 9 | no | 3 × 3 |
   | 10 | no | 2 × 5 |

   **Why the other options are wrong:**

   - (ক) 10 — counts every number; most are composite.
   - (খ) 5 — wrongly counts 1 (or 9) as a prime.
   - (ঘ) 3 — wrongly leaves out 2, the even prime.

   **Remember for the exam:**

   - 1 is neither prime nor composite.
   - 2 is the only even prime.
   - Primes up to 20: 8; up to 50: 15; up to 100: 25.
   - Sum of primes from 1 to 10 = 2 + 3 + 5 + 7 = 17.

   </details>

18. **If each of the six members of a family gives money as per their membership number, then what will be the total amount?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 216  
   খ. 125  
   গ. 100  
   ঘ. 64

   answer: ক — 216  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer (as keyed): (ক) 216.** The question is incomplete as printed. The most likely intended reading is that each of the 6 members gives 6 taka to each of the 6 members (an amount equal to the family size), so the total is $6 \times 6 \times 6 = 6^3 = 216$.

   **Why this reading:** All four options are cubes or close to cubes ($216 = 6^3$, $125 = 5^3$, $64 = 4^3$), which shows the setter built the answer as (number of members)³. With 6 members, only 216 fits.

   **The literal reading does not match any option:** if member 1 gives 1 taka, member 2 gives 2 taka, …, member 6 gives 6 taka, the total is $1 + 2 + 3 + 4 + 5 + 6 = \frac{6 \times 7}{2} = 21$, which is not printed. So the question must have lost some words.

   **Why the other options are wrong:**

   - (খ) 125 = $5^3$ — fits a family of 5, not 6.
   - (গ) 100 = $1^3 + 2^3 + 3^3 + 4^3$ — a sum of cubes up to 4 only.
   - (ঘ) 64 = $4^3$ — fits a family of 4.

   **Remember for the exam:**

   - "Each of $n$ people gives $n$ taka" → $n \times n = n^2$.
   - "Each of $n$ people gives $n$ taka to each of $n$ people" → $n^3$.
   - Sum $1 + 2 + \dots + n = \frac{n(n+1)}{2}$; for $n = 6$ it is 21.
   - Cubes to know: $4^3 = 64$, $5^3 = 125$, $6^3 = 216$, $7^3 = 343$.

   </details>

19. **Which one is the smallest?** *[BREB Assistant Enforcement Coordinator 2021 compact it 139 (ET: N/A)]*  
   ক. 0.02  
   খ. 1/100  
   গ. 10  
   ঘ. None

   answer: খ — 1/100  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 1/100.** $\frac{1}{100} = 0.01$, which is smaller than 0.02 and 10.

   **Why it is right:** To compare fractions and decimals, convert them all to decimals:

   | Option | Decimal |
   |---|---|
   | 0.02 | 0.02 |
   | 1/100 | 0.01 |
   | 10 | 10.00 |

   0.01 < 0.02 < 10, so 1/100 is the smallest.

   **Why the other options are wrong:**

   - (ক) 0.02 = 2/100, which is twice 1/100.
   - (গ) 10 is the largest.
   - (ঘ) None — wrong, because one value (1/100) is clearly the smallest.

   **Remember for the exam:**

   - To compare decimals, give them the same number of decimal places: 0.02 vs 0.01 → 2 hundredths vs 1 hundredth.
   - Common fractions: 1/2 = 0.5, 1/4 = 0.25, 1/5 = 0.2, 1/8 = 0.125, 1/10 = 0.1, 1/100 = 0.01.
   - To compare fractions with different denominators, cross-multiply: for $\frac{a}{b}$ vs $\frac{c}{d}$, compare $ad$ with $bc$.

   </details>

20. **In the given AP series find the number of items 5,8,11,14,17,20, .......,50** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   A) 11  
   B) 13  
   C) 15  
   D) 16

   answer: D — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (D) 16.** The series is an AP with $a = 5$, $d = 3$ and last term 50. Number of terms $n = \frac{50 - 5}{3} + 1 = 15 + 1 = 16$.

   **Why it is right:** In an *arithmetic progression* (AP), the $n$-th term is $T_n = a + (n - 1)d$. Put the last term in place of $T_n$ and solve for $n$.

   **Working:**

   - $a = 5$, $d = 8 - 5 = 3$, last term $L = 50$
   - $50 = 5 + (n - 1) \times 3$
   - $45 = (n - 1) \times 3$
   - $n - 1 = 15$
   - $n = 16$
   - The terms: 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35, 38, 41, 44, 47, 50 — sixteen terms.

   **Why the other options are wrong:**

   - (A) 11 → the 11th term is $5 + 10 \times 3 = 35$.
   - (B) 13 → the 13th term is 41.
   - (C) 15 → this is only the number of **gaps** $(50 - 5) \div 3$; it forgets to add 1.

   **Remember for the exam:**

   - Number of terms = $\frac{\text{last} - \text{first}}{d} + 1$.
   - Sum of these 16 terms = $\frac{16}{2}(5 + 50) = 8 \times 55 = 440$.
   - Common trap: dividing (last − first) by $d$ gives the gaps, not the terms — always add 1.

   </details>

## Set Theory (16)

1. **Of 60 employees, 38 speak English, 30 speak Arabic, and 8 speak neither. How many speak both?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 16  
   B) 8  
   C) 14  
   D) 22

   answer: A — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (A) 16.** People who speak at least one language = 60 − 8 = 52. By inclusion–exclusion, both = 38 + 30 − 52 = **16**.

   **Why it is right:** Let $E$ = English speakers and $A$ = Arabic speakers. The *inclusion–exclusion principle* says $|E \cup A| = |E| + |A| - |E \cap A|$. When we add 38 and 30, the people who speak both are counted twice, so we subtract them once.

   The 8 people who speak neither language are outside both circles (the shaded region in the figure). They must be removed from the total first.

   ![Venn diagram of two overlapping circles in a rectangle, with only the region outside both circles shaded](images/math-venn-neither-region-complement-of-union.png)
   *Figure: The shaded part is "neither" — total minus the union. Source: Wikimedia Commons.*

   **Working:**

   - $|E \cup A| = 60 - 8 = 52$
   - $52 = 38 + 30 - |E \cap A|$
   - $|E \cap A| = 68 - 52 = 16$
   - Only English = 38 − 16 = 22; only Arabic = 30 − 16 = 14. Check: 22 + 14 + 16 + 8 = 60.

   **Why the other options are wrong:**

   - (B) 8 — this is the "neither" count, not "both".
   - (C) 14 — this is "only Arabic".
   - (D) 22 — this is "only English".

   **Remember for the exam:**

   - Both = $|A| + |B| - (\text{Total} - \text{Neither})$.
   - Neither = Total − $|A \cup B|$.
   - Only A = $|A| - |A \cap B|$.
   - Three sets: $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |B \cap C| - |A \cap C| + |A \cap B \cap C|$.

   </details>

2. **Out of 50 students in a class, 32 passed in Bangla, 28 passed in English, and 6 failed in both. How many passed in both subjects?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 14  
   (b) 18  
   (c) 16  
   (d) 20

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 16.** 6 students failed both, so 50 − 6 = 44 passed in at least one subject. Both = 32 + 28 − 44 = **16**.

   **Why it is right:** Let $B$ = passed in Bangla and $E$ = passed in English. The *inclusion–exclusion principle* says $|B \cup E| = |B| + |E| - |B \cap E|$. Adding 32 and 28 counts the students who passed both subjects twice, so we subtract them once. "Failed in both" means the student is in neither set, so they are removed from the total first.

   **Working:**

   - Passed at least one: $|B \cup E| = 50 - 6 = 44$
   - $44 = 32 + 28 - |B \cap E|$
   - $|B \cap E| = 60 - 44 = 16$
   - Only Bangla = 32 − 16 = 16; only English = 28 − 16 = 12. Check: 16 + 12 + 16 + 6 = 50.

   **Why the other options are wrong:**

   - (a) 14 → would make the union 46, so only 4 failed both.
   - (b) 18 → union 42, so 8 failed both.
   - (d) 20 → union 40, so 10 failed both.

   **Remember for the exam:**

   - Passed both = Passed A + Passed B − (Total − Failed both).
   - Failed in A = Total − Passed A (here 18 failed Bangla, 22 failed English).
   - Same method in percentages: if 70% pass A, 60% pass B and 10% fail both, both = 70 + 60 − 90 = 40%.
   - "Only one subject" = union − both = 44 − 16 = 28.

   </details>

3. **Which one is the principle of inclusion/exclusion of two sets intersecting each other?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) |A ∪ B| = |A| + |B| - |A ∩ B|  
    খ) |A ∪ B| = |A| + |B|  
    গ) |A ∩ B| = |A| + |B|  
    ঘ) |A ∩ B| = |A| - |B| + |A ∪ B|

   answer: ক — |A ∪ B| = |A| + |B| - |A ∩ B|  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) $|A \cup B| = |A| + |B| - |A \cap B|$.** When two sets overlap, adding $|A|$ and $|B|$ counts the common elements twice, so we subtract $|A \cap B|$ once.

   **Why it is right:** $|A|$ means the number of elements in set $A$. The *union* $A \cup B$ holds elements in A **or** B (or both). The *intersection* $A \cap B$ holds elements in **both**. In $|A| + |B|$, every element of the overlap is counted once inside $A$ and once inside $B$ — that is *inclusion*. Removing the overlap once — *exclusion* — leaves each element counted exactly once.

   ![Venn diagram of two overlapping circles with the overlapping middle region shaded](images/gk-two-set-venn-intersection.png)
   *Figure: The shaded overlap is $A \cap B$, the part counted twice in $|A| + |B|$. Source: Wikimedia Commons.*

   Example: $A = \{1, 2, 3\}$, $B = \{3, 4\}$. $|A \cup B| = 3 + 2 - 1 = 4$, and indeed $A \cup B = \{1, 2, 3, 4\}$.

   **Why the other options are wrong:**

   - (খ) $|A \cup B| = |A| + |B|$ — true only for *disjoint* sets (no common element); for intersecting sets it double-counts.
   - (গ) $|A \cap B| = |A| + |B|$ — the overlap can never be bigger than either set.
   - (ঘ) $|A \cap B| = |A| - |B| + |A \cup B|$ — wrong sign; the correct rearrangement is $|A \cap B| = |A| + |B| - |A \cup B|$.

   **Remember for the exam:**

   - Two sets: $|A \cup B| = |A| + |B| - |A \cap B|$.
   - Three sets: $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |B \cap C| - |C \cap A| + |A \cap B \cap C|$.
   - Disjoint sets: $|A \cup B| = |A| + |B|$ (the *sum rule*).
   - With a universal set: neither = $|U| - |A \cup B|$.

   </details>

4. **In a class of 40 candidates, 25 passed English and 22 passed Mathematics. If 5 failed both subjects, how many passed both subjects?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 7  
   (b) 10  
   (c) 12  
   (d) 15

   answer: c — 12  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 12.** 5 candidates failed both, so 40 − 5 = 35 passed at least one subject. Both = 25 + 22 − 35 = **12**.

   **Why it is right:** Let $E$ = passed English and $M$ = passed Mathematics. The *inclusion–exclusion principle* says $|E \cup M| = |E| + |M| - |E \cap M|$. When we add 25 and 22, anyone who passed both subjects is counted twice, so the overlap is subtracted once. The 5 who failed both are outside both sets, so they are taken away from the total first.

   **Working:**

   - Passed at least one: $|E \cup M| = 40 - 5 = 35$
   - $35 = 25 + 22 - |E \cap M|$
   - $|E \cap M| = 47 - 35 = 12$
   - Only English = 25 − 12 = 13; only Maths = 22 − 12 = 10. Check: 13 + 10 + 12 + 5 = 40.

   **Why the other options are wrong:**

   - (a) 7 → union would be 40, leaving nobody who failed both.
   - (b) 10 → union 37, so only 3 failed both.
   - (d) 15 → union 32, so 8 failed both.

   **Remember for the exam:**

   - Passed both = Passed A + Passed B + Failed both − Total (here 25 + 22 + 5 − 40 = 12) — a one-line shortcut.
   - Neither = Total − (A + B − Both).
   - "Exactly one subject" = (A + B) − 2 × Both = 47 − 24 = 23.
   - The answer can never exceed the smaller set (22 here).

   </details>

5. **If A⊆B then A∩B:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) A  
   (b) B  
   (c) AUB  
   (d) Φ

   answer: a — A  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) A.** If $A \subseteq B$, every element of $A$ is already in $B$, so the elements common to both are exactly the elements of $A$. Hence $A \cap B = A$.

   **Why it is right:** $A \subseteq B$ (*A is a subset of B*) means every element of $A$ also belongs to $B$. The *intersection* $A \cap B$ is the set of elements that are in both $A$ and $B$. Since all of $A$ is inside $B$, nothing of $A$ is lost, and nothing outside $A$ can be added.

   Example: $A = \{1, 2\}$, $B = \{1, 2, 3\}$. Then $A \cap B = \{1, 2\} = A$.

   **Why the other options are wrong:**

   - (b) B — only true when $A = B$; in the example $A \cap B = \{1, 2\} \neq \{1, 2, 3\}$.
   - (c) $A \cup B$ — when $A \subseteq B$, the union equals $B$, not the intersection.
   - (d) $\Phi$ (empty set) — only true for *disjoint* sets; here $A$ and $B$ share all of $A$'s elements (unless $A$ itself is empty).

   **Remember for the exam:**

   | If $A \subseteq B$ | Result |
   |---|---|
   | $A \cap B$ | $A$ |
   | $A \cup B$ | $B$ |
   | $A - B$ | $\Phi$ |
   | $B' \subseteq A'$ | true (complements reverse the order) |

   - $A \subseteq B$ allows $A = B$; a *proper subset* $A \subset B$ means $A$ is strictly smaller.
   - Every set is a subset of itself, and $\Phi$ is a subset of every set.
   - A set with $n$ elements has $2^n$ subsets.

   </details>

6. **Two sets are called disjoint if their ______ is an empty set.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) Union  
   (খ) Difference  
   (গ) Intersection  
   (ঘ) Complement

   answer: গ — Intersection  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Intersection.** Two sets are *disjoint* when they have no element in common, so their intersection is the empty set: $A \cap B = \varnothing$.

   The *intersection* $A \cap B$ is the set of elements that belong to **both** A and B. If no element is shared, nothing goes into the intersection, and it becomes the empty set $\varnothing$ (also written { }). Example: A = {1, 2, 3} and B = {4, 5}. No number is in both, so $A \cap B = \varnothing$ and A, B are disjoint.

   ![Two separate circles A and B that do not overlap, showing disjoint sets with no common element](images/math-disjoint-sets-no-common-element.png)
   *Figure: Disjoint sets A and B — the circles do not overlap. Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **(ক) Union** — $A \cup B$ is empty only when both sets are themselves empty. Disjoint sets can be large.
   - **(খ) Difference** — $A - B$ is empty when A is a subset of B, not when the sets are disjoint. For disjoint sets, $A - B = A$.
   - **(ঘ) Complement** — a complement is taken of one set, not of a pair; it says nothing about overlap.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Disjoint sets | $A \cap B = \varnothing$ |
   | For disjoint sets | $n(A \cup B) = n(A) + n(B)$ and $A - B = A$ |
   | Overlapping sets | $A \cap B \neq \varnothing$ |
   | Subset | $A \subseteq B$ means $A - B = \varnothing$ and $A \cap B = A$ |
   | Empty set | the set with no element, written $\varnothing$ or { } |

   </details>

7. **Of 100 students 90 passed in Bangla, 85 in Mathematics and 80 in both subjects. How many students failed in both subjects?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) 7  
   b) 5  
   c) 15  
   d) 10

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5.** Use the inclusion-exclusion rule to find how many passed at least one subject, then subtract from 100.

   **Step 1:** Students who passed at least one subject:
   $n(B \cup M) = n(B) + n(M) - n(B \cap M) = 90 + 85 - 80 = 95$

   We subtract the 80 "both" students once because they were counted twice — once in Bangla and once in Mathematics.

   **Step 2:** Students who failed both = total − passed at least one = $100 - 95 = 5$.

   "Failed in both" means the student is outside both circles — the shaded region below.

   ![Venn diagram of two sets where only the region outside both circles is shaded, showing neither A nor B](images/math-venn-neither-region-complement-of-union.png)
   *Figure: The shaded part is "neither A nor B", the complement of the union. Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **(a) 7, (c) 15, (d) 10** — these come from wrong subtraction, for example $100 - 85 = 15$ or $100 - 90 = 10$, which ignore the students who passed the other subject.

   **Remember for the exam**

   - Union: $n(A \cup B) = n(A) + n(B) - n(A \cap B)$
   - Neither: $n(\text{neither}) = \text{Total} - n(A \cup B)$
   - Only A: $n(A) - n(A \cap B)$ → here only Bangla = 10, only Math = 5
   - Three sets: $n(A \cup B \cup C) = n(A)+n(B)+n(C) - n(A\cap B) - n(B\cap C) - n(A\cap C) + n(A\cap B\cap C)$

   </details>

8. **In a room of 36 people, 20 players play chess while 28 players play poker. How many players pay both?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 48  
   b. 20  
   c. 12  
   d. 28

   answer: c — 12  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 12.** Everyone in the room plays at least one game, so the union is 36, and inclusion-exclusion gives both = 20 + 28 − 36 = 12.

   Let C = chess players and P = poker players. The rule for two sets is:

   $n(C \cup P) = n(C) + n(P) - n(C \cap P)$

   All 36 people play something, so $n(C \cup P) = 36$:

   $36 = 20 + 28 - n(C \cap P)$ → $n(C \cap P) = 48 - 36 = 12$

   Why it works: 20 + 28 = 48 is more than 36 people. The extra 12 are the people who were counted twice — they play both games.

   ![Venn diagram of two overlapping circles with only the overlap shaded, showing the intersection](images/gk-two-set-venn-intersection.png)
   *Figure: The shaded overlap is the set of people who play both games. Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **(a) 48** — this is just 20 + 28, the double-counted total.
   - **(b) 20** — this is only the chess players.
   - **(d) 28** — this is only the poker players.

   **Remember for the exam**

   - Both = $n(A) + n(B) - n(A \cup B)$
   - Only chess = 20 − 12 = 8; only poker = 28 − 12 = 16; check: 8 + 16 + 12 = 36
   - Smallest possible overlap = $n(A) + n(B) - \text{Total}$ (when nobody plays neither)
   - Largest possible overlap = the smaller set (here 20)

   </details>

9. **In a Group of 15, 7 can speak Spanish, 8 can speak French and 3 can speak neither. What fraction of the group can speak both French and Spanish?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) 1/5  
   b) 4/15  
   c) 1/3  
   d) 7/15

   answer: a — 1/5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1/5.** 12 people speak at least one language, so both = 7 + 8 − 12 = 3, and 3 out of 15 is 1/5.

   **Step 1:** People who speak at least one language = $15 - 3 = 12$ (3 speak neither).

   **Step 2:** Use inclusion-exclusion:
   $n(S \cap F) = n(S) + n(F) - n(S \cup F) = 7 + 8 - 12 = 3$

   **Step 3:** Fraction of the group = $\dfrac{3}{15} = \dfrac{1}{5}$

   Check: only Spanish = 7 − 3 = 4, only French = 8 − 3 = 5, both = 3, neither = 3. Total = 4 + 5 + 3 + 3 = 15. ✓

   Why the other options are wrong:

   - **(b) 4/15** — 4 is the "only Spanish" count, not "both".
   - **(c) 1/3** — this is 5/15, the "only French" count.
   - **(d) 7/15** — this is all Spanish speakers, including those who speak French too.

   **Remember for the exam**

   - Total = only A + only B + both + neither
   - At least one = Total − neither
   - Both = $n(A) + n(B) - \text{at least one}$
   - The question may ask for a number, a fraction or a percentage — read the last line carefully (here 3 people = 1/5 = 20%).

   </details>

10. **Which of the following statements is the negation of the statements “4 is odd or -9 is positive”?** *[Combined Bank Senior Officer (IT) 2018 compact it 220 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   A) 4 is even or -9 is not negative  
   B) 4 is odd or -9 is not negative  
   C) 4 is even and -9 is negative  
   D) 4 is odd and -9 is not negative

   answer: C — 4 is even and -9 is negative  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 4 is even and −9 is negative.** By De Morgan's law, NOT (p OR q) = (NOT p) AND (NOT q).

   Let p = "4 is odd" and q = "−9 is positive". The statement is $p \lor q$ (p OR q). De Morgan's law says:

   $\neg(p \lor q) \equiv \neg p \land \neg q$

   So the OR becomes AND, and each part is negated:

   - NOT p = "4 is not odd" = "4 is even"
   - NOT q = "−9 is not positive". Since −9 is not zero, "not positive" here means "−9 is negative".

   Result: "4 is even **and** −9 is negative" — option C. (Strictly, "not positive" also allows zero, but −9 is a fixed number, so for −9 the two phrases mean the same thing.)

   Why the other options are wrong:

   - **A) 4 is even or −9 is not negative** — it keeps OR, and "not negative" is not the negation of "positive".
   - **B) 4 is odd or −9 is not negative** — it does not negate "4 is odd" and still uses OR.
   - **D) 4 is odd and −9 is not negative** — the first part is not negated.

   **Remember for the exam**

   | Statement | Negation |
   |---|---|
   | p OR q | (NOT p) AND (NOT q) |
   | p AND q | (NOT p) OR (NOT q) |
   | If p then q | p AND (NOT q) |
   | All x are P | Some x is not P |
   | Some x is P | No x is P |

   - Same law for sets: $(A \cup B)' = A' \cap B'$ and $(A \cap B)' = A' \cup B'$.

   </details>

11. **If A has 4 elements and B has 8 elements, then the minimum and maximum number of elements is A \cup B respectively?** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   A) 4, 8  
   B) 8, 12  
   C) 4, 12  
   D) 6, 12

   answer: B — 8, 12  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 8, 12.** The union is smallest when A sits inside B (8 elements) and largest when A and B share nothing (4 + 8 = 12).

   Use $n(A \cup B) = n(A) + n(B) - n(A \cap B) = 12 - n(A \cap B)$.

   - **Minimum:** make the overlap as big as possible. The overlap cannot be bigger than the smaller set, so the most is 4 (all of A is inside B). Then $n(A \cup B) = 12 - 4 = 8$.
   - **Maximum:** make the overlap as small as possible, which is 0 (disjoint sets). Then $n(A \cup B) = 12 - 0 = 12$.

   So the answer is 8 and 12.

   Why the other options are wrong:

   - **A) 4, 8** — the union can never be smaller than the bigger set B, which has 8 elements.
   - **C) 4, 12** — the minimum 4 is wrong for the same reason.
   - **D) 6, 12** — 6 is also smaller than n(B) = 8, so it is impossible.

   **Remember for the exam**

   | Quantity | Minimum | Maximum |
   |---|---|---|
   | $n(A \cup B)$ | $\max(n(A), n(B))$ | $n(A) + n(B)$ |
   | $n(A \cap B)$ | $\max(0,\ n(A)+n(B)-\text{Total})$ | $\min(n(A), n(B))$ |

   - Here $n(A \cap B)$ ranges from 0 to 4.

   </details>

12. **What is the Cartesian product of A = {1, 2} and B = {a, b}?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   (a) {(1,a), (1,b), (2,a), (b,b)}  
   (b) {(1,1), (2,2), (a,a), (b,b)}  
   (c) {(1,a), (2,a), (1,b), (2,b)}  
   (d) {(1,1), (a,a), (2,a), (1,b)}

   answer: c — {(1,a), (2,a), (1,b), (2,b)}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) {(1,a), (2,a), (1,b), (2,b)}.** A × B is the set of all ordered pairs whose first element comes from A and second element comes from B.

   The *Cartesian product* is $A \times B = \{(x, y) : x \in A,\ y \in B\}$. An *ordered pair* (x, y) is a pair where the order matters: (1, a) is not the same as (a, 1).

   Pair each element of A = {1, 2} with each element of B = {a, b}:

   - 1 with a → (1, a); 1 with b → (1, b)
   - 2 with a → (2, a); 2 with b → (2, b)

   That gives $2 \times 2 = 4$ pairs. Option (c) lists exactly these four. The order in which elements are written inside a set does not matter.

   Why the other options are wrong:

   - **(a)** — it contains (b, b); b is not in A, so it cannot be a first element. It also misses (2, b).
   - **(b)** — (1,1), (2,2) have a second element not from B, and (a,a), (b,b) have a first element not from A.
   - **(d)** — (1,1) and (a,a) are not valid pairs, and (2,b) is missing.

   **Remember for the exam**

   - $n(A \times B) = n(A) \times n(B)$
   - $A \times B \neq B \times A$ in general (equal only when A = B, or one of them is empty)
   - $A \times \varnothing = \varnothing$
   - Number of relations from A to B = $2^{n(A) \cdot n(B)}$ (every subset of A × B is a relation)

   </details>

13. **If A= {1,2,3} and B= {1,2,5} then A-B=?** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   A) {1}  
   B) {5}  
   C) {3}  
   D) {2}

   answer: C — {3}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) {3}.** A − B keeps the elements of A that are **not** in B; only 3 is in A but not in B.

   The *set difference* $A - B$ (also written $A \setminus B$) is $\{x : x \in A \text{ and } x \notin B\}$.

   Check each element of A = {1, 2, 3} against B = {1, 2, 5}:

   - 1 is in B → remove
   - 2 is in B → remove
   - 3 is not in B → keep

   So $A - B = \{3\}$.

   ![Venn diagram with only the part of circle A outside circle B shaded, showing the set difference A minus B](images/math-set-difference-a-minus-b-venn.png)
   *Figure: The shaded region is A − B (in A, not in B). Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **A) {1}** and **D) {2}** — 1 and 2 are in both sets, so they belong to $A \cap B$, not to $A - B$.
   - **B) {5}** — 5 is in B but not in A; that is $B - A$.

   **Remember for the exam**

   | Operation | Result here |
   |---|---|
   | $A - B$ | {3} |
   | $B - A$ | {5} |
   | $A \cap B$ | {1, 2} |
   | $A \cup B$ | {1, 2, 3, 5} |
   | Symmetric difference $A \triangle B$ | $(A-B) \cup (B-A)$ = {3, 5} |

   - $A - B \neq B - A$ in general; $n(A - B) = n(A) - n(A \cap B)$.

   </details>

14. **If set A = {1, 2} and B = {3, 4}, then A × B (the Cartesian product of set A and B) is** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) {1, 2, 3, 4}  
   (b) {(1,3), (2,4)}  
   (c) {(1,3), (2,4), (1,4), (2,3)}  
   (d) {(3,1), (4,1)}

   answer: c — {(1,3), (2,4), (1,4), (2,3)}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) {(1,3), (2,4), (1,4), (2,3)}.** A × B contains every ordered pair (a, b) with a from A and b from B — here 2 × 2 = 4 pairs.

   The *Cartesian product* is $A \times B = \{(a, b) : a \in A,\ b \in B\}$. Take each element of A = {1, 2} and pair it with each element of B = {3, 4}:

   - 1 → (1, 3), (1, 4)
   - 2 → (2, 3), (2, 4)

   So $A \times B = \{(1,3), (1,4), (2,3), (2,4)\}$. Option (c) has the same four pairs in a different order, and order inside a set does not matter.

   Why the other options are wrong:

   - **(a) {1, 2, 3, 4}** — this is the union $A \cup B$, a set of numbers, not of pairs.
   - **(b) {(1,3), (2,4)}** — only 2 of the 4 pairs; (1,4) and (2,3) are missing.
   - **(d) {(3,1), (4,1)}** — these pairs start with elements of B, so they belong to $B \times A$, and only 2 pairs are given.

   **Remember for the exam**

   - $n(A \times B) = n(A) \cdot n(B)$; here 2 × 2 = 4
   - $A \times B \neq B \times A$, but $n(A \times B) = n(B \times A)$
   - $A \times B$ is a set of ordered pairs; $A \cup B$ is a set of single elements
   - If $n(A) = m$ and $n(B) = n$, the number of relations from A to B is $2^{mn}$

   </details>

15. **Two sets are called disjoint if the ________ is an empty set.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) intersection  
   B) union  
   C) difference  
   D) complement

   answer: A — intersection  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) intersection.** Two sets are disjoint exactly when their intersection is the empty set, $A \cap B = \varnothing$.

   The *intersection* of two sets is the set of elements found in both of them. "Disjoint" means the sets do not overlap at all, so nothing can go into the intersection. Example: the set of even numbers and the set of odd numbers are disjoint, because no number is both even and odd.

   ![Two separate circles A and B with no overlap, showing two disjoint sets](images/math-disjoint-sets-no-common-element.png)
   *Figure: Disjoint sets — the two circles do not touch. Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **B) union** — the union of two sets is empty only if both sets are empty.
   - **C) difference** — $A - B = \varnothing$ means A is a subset of B, which is the opposite idea.
   - **D) complement** — the complement of a set being empty means the set equals the universal set; it is unrelated to disjointness.

   **Remember for the exam**

   - Disjoint: $A \cap B = \varnothing$
   - For disjoint sets: $n(A \cup B) = n(A) + n(B)$
   - *Mutually* (pairwise) disjoint sets: every pair in the family has an empty intersection
   - A *partition* of a set is a family of non-empty, pairwise disjoint subsets whose union is the whole set

   </details>

16. **A relation R on set B is an equivalence relation if it is:** *[49th Special BCS (Computer Science) nipu bhai mcq 830]*  
   (a) Reflexive and symmetric  
   (b) Reflexive and transitive  
   (c) Symmetric and transitive  
   (d) Reflexive, symmetric and transitive

   answer: d — Reflexive, symmetric and transitive  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Reflexive, symmetric and transitive.** A relation is an *equivalence relation* only when it has all three properties together.

   A *relation* R on a set B is a set of ordered pairs (a, b) with a, b in B. We write aRb when (a, b) is in R. The three properties are:

   - **Reflexive** — every element is related to itself: aRa for every a in B.
   - **Symmetric** — if aRb then bRa.
   - **Transitive** — if aRb and bRc then aRc.

   Example: "has the same remainder when divided by 3" on the integers. 5 has the same remainder as 5 (reflexive); if 5 matches 8 then 8 matches 5 (symmetric); if 5 matches 8 and 8 matches 11, then 5 matches 11 (transitive). An equivalence relation splits the set into separate groups called *equivalence classes* — here {…, 0, 3, 6, …}, {…, 1, 4, 7, …} and {…, 2, 5, 8, …}.

   Why the other options are wrong:

   - **(a) Reflexive and symmetric** — transitivity is missing (such a relation is only a *compatibility* relation).
   - **(b) Reflexive and transitive** — symmetry is missing (this is a *preorder*).
   - **(c) Symmetric and transitive** — reflexivity is missing, so some element may not be related to itself.

   **Remember for the exam**

   | Relation type | Properties needed |
   |---|---|
   | Equivalence relation | Reflexive + Symmetric + Transitive |
   | Partial order | Reflexive + **Anti-symmetric** + Transitive |
   | Total order | Partial order + every two elements comparable |

   - Examples of equivalence: equality (=), congruence mod n, "parallel to" (taking a line as parallel to itself).
   - "≤" on numbers is a partial order, not an equivalence (it is not symmetric).
   - Equivalence classes always form a *partition* of the set.

   </details>

## Time & Work (14)

### Time & Work Rate Problems (9)

1. **দুটি নল একটি চৌবাচ্চা যথাক্রমে ১০ ও ১৫ ঘণ্টায় পূর্ণ করে। নল দুটি একত্রে খোলা রাখলে কত সময়ে পূর্ণ হবে?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ৪ ঘণ্টায়  
   খ) ৫ ঘণ্টায়  
   গ) ৬ ঘণ্টায়  
   ঘ) ৭ ঘণ্টায়

   answer: গ — ৬ ঘণ্টায়  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 6 hours.** Add the work done by each pipe in one hour: 1/10 + 1/15 = 1/6 of the cistern, so the full cistern takes 6 hours.

   The idea: if a pipe fills a tank in n hours, it fills $\dfrac{1}{n}$ of the tank every hour. This is called its *rate of work*. When pipes run together, their rates add up.

   **Step 1:** First pipe fills $\dfrac{1}{10}$ per hour; second pipe fills $\dfrac{1}{15}$ per hour.

   **Step 2:** Together: $\dfrac{1}{10} + \dfrac{1}{15} = \dfrac{3}{30} + \dfrac{2}{30} = \dfrac{5}{30} = \dfrac{1}{6}$ per hour.

   **Step 3:** Time = $1 \div \dfrac{1}{6} = 6$ hours.

   Shortcut: $\dfrac{a \times b}{a + b} = \dfrac{10 \times 15}{10 + 15} = \dfrac{150}{25} = 6$ hours.

   Why the other options are wrong:

   - **(ক) 4 hours, (খ) 5 hours, (ঘ) 7 hours** — none of them gives a combined rate of 1/6; a quick check is that the answer must be less than the faster pipe's 10 hours, and only the formula gives exactly 6.

   **Remember for the exam**

   - Two filling pipes: $T = \dfrac{ab}{a+b}$
   - One fills in a, one empties in b (b > a): $T = \dfrac{ab}{b-a}$
   - Three filling pipes: $T = \dfrac{abc}{ab + bc + ca}$
   - Together time is always less than the faster pipe's time alone.

   </details>

2. **A is twice as efficient as B. Together they finish a job in 14 days. How long would A alone take?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 18 days  
   B) 28 days  
   C) 42 days  
   D) 21 days

   answer: D — 21 days  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 21 days.** A does 2 units of work per day and B does 1, so A does 2/3 of the joint work; A alone needs 14 × 3/2 = 21 days.

   *Efficiency* means how much work a person does in one day. "A is twice as efficient as B" means A does 2 units a day while B does 1 unit a day.

   **Step 1:** Together they do 2 + 1 = 3 units per day.

   **Step 2:** They finish in 14 days, so total work = 3 × 14 = 42 units.

   **Step 3:** A alone, at 2 units per day, needs $42 \div 2 = 21$ days. (B alone would need $42 \div 1 = 42$ days.)

   Check with rates: $\dfrac{1}{21} + \dfrac{1}{42} = \dfrac{2}{42} + \dfrac{1}{42} = \dfrac{3}{42} = \dfrac{1}{14}$ ✓

   Why the other options are wrong:

   - **A) 18 days** — gives no whole-number match with a rate of 1/14.
   - **B) 28 days** — this is 14 × 2, which wrongly assumes A does all the work at the speed of both.
   - **C) 42 days** — this is B's time alone, not A's.

   **Remember for the exam**

   - Time is inversely proportional to efficiency: twice the efficiency → half the time.
   - If A is k times as efficient as B and together they take T days: A alone = $T \cdot \dfrac{k+1}{k}$, B alone = $T(k+1)$.
   - "Total work = LCM" method: pick total work as a convenient number (here 42) and work in units per day.

   </details>

3. **A job can be finished in 40 days by either 3 men or 5 boys. How long will 6 men and 10 boys take to finish it together?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 10 days  
   (b) 8 days  
   (c) 12 days  
   (d) 15 days

   answer: a — 10 days  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 10 days.** 3 men = 5 boys in work, so 6 men + 10 boys = 2 × (3 men) + 2 × (5 boys) = the work force of 4 "teams", each able to finish in 40 days → 40 ÷ 4 = 10 days.

   **Step 1 (rates):** 3 men finish in 40 days, so 1 man does $\dfrac{1}{3 \times 40} = \dfrac{1}{120}$ of the job per day. 5 boys finish in 40 days, so 1 boy does $\dfrac{1}{5 \times 40} = \dfrac{1}{200}$ per day.

   **Step 2 (together):** $6 \times \dfrac{1}{120} + 10 \times \dfrac{1}{200} = \dfrac{1}{20} + \dfrac{1}{20} = \dfrac{1}{10}$ per day.

   **Step 3:** Time = $1 \div \dfrac{1}{10} = 10$ days.

   Equivalence method: 3 men = 5 boys, so 6 men = 10 boys. Then 6 men + 10 boys = 20 boys. 5 boys take 40 days, so 20 boys take $\dfrac{5 \times 40}{20} = 10$ days.

   Why the other options are wrong:

   - **(b) 8 days, (c) 12 days, (d) 15 days** — none of them makes the daily work equal 1/10; 20 days would be the time for 6 men alone or 10 boys alone, and the two groups together halve it.

   **Remember for the exam**

   - Work formula: $M_1 D_1 = M_2 D_2$ (same job). With hours: $M_1 D_1 H_1 = M_2 D_2 H_2$.
   - Convert everyone into one unit (all men or all boys) first, then use the formula.
   - Daily work of one person = $\dfrac{1}{\text{persons} \times \text{days}}$.

   </details>

4. **A pipe can fill a water tank in 20 minutes, and a second pipe can fill the tank in 30 minutes. If both pipes are opened together, how long will it take to fill the tank?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) 10 minutes  
   (b) 12 minutes  
   (c) 15 minutes  
   (d) 25 minutes

   answer: b — 12 minutes  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 12 minutes.** Together the pipes fill 1/20 + 1/30 = 1/12 of the tank each minute, so the full tank takes 12 minutes.

   A pipe that fills a tank in n minutes fills $\dfrac{1}{n}$ of it every minute. When pipes work together, these parts add.

   **Step 1:** Pipe A: $\dfrac{1}{20}$ per minute. Pipe B: $\dfrac{1}{30}$ per minute.

   **Step 2:** Together: $\dfrac{1}{20} + \dfrac{1}{30} = \dfrac{3}{60} + \dfrac{2}{60} = \dfrac{5}{60} = \dfrac{1}{12}$ per minute.

   **Step 3:** Time = 12 minutes.

   Shortcut: $\dfrac{20 \times 30}{20 + 30} = \dfrac{600}{50} = 12$ minutes.

   Why the other options are wrong:

   - **(a) 10 minutes** — would need a combined rate of 1/10, more than the two pipes give.
   - **(c) 15 minutes** — 1/15 per minute is less than the true combined rate.
   - **(d) 25 minutes** — the simple average of 20 and 30; it is even slower than pipe A alone, which is impossible when both run.

   **Remember for the exam**

   - Two inlets: $\dfrac{ab}{a+b}$; inlet a and outlet b: $\dfrac{ab}{b-a}$
   - LCM method: take tank = LCM(20, 30) = 60 litres; A gives 3 L/min, B gives 2 L/min, total 5 L/min → 60 ÷ 5 = 12 minutes.
   - The answer must be smaller than the faster pipe's time (20 min).

   </details>

5. **যদি ৬ জন পুরুষ ও ৮ জন ছেলে একটি কাজ ১০ দিনে শেষ করতে পারে, এবং ২৬ জন পুরুষ ও ৪৮ জন ছেলে সেই একই কাজ ২ দিনে শেষ করতে পারে, তবে ১৫ জন পুরুষ ও ২০ জন ছেলে ঐ কাজ কত দিনে শেষ করতে পারবে?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 47]]*  
   ক. ৪ দিন  
   খ. ৫ দিন  
   গ. ৬ দিন  
   ঘ. ৭ দিন

   answer: ক — ৪ দিন  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 4 days.** Solving the two conditions gives 1 man's daily work = 1/100 and 1 boy's = 1/200; then 15 men + 20 boys do 15/100 + 20/200 = 1/4 of the work per day, so they need 4 days.

   Let m = one man's work per day and b = one boy's work per day (as a fraction of the whole job).

   **Step 1 (write the equations):**

   - 6 men + 8 boys in 10 days: $10(6m + 8b) = 1$ → $60m + 80b = 1$
   - 26 men + 48 boys in 2 days: $2(26m + 48b) = 1$ → $52m + 96b = 1$

   **Step 2 (solve):** Set them equal: $60m + 80b = 52m + 96b$ → $8m = 16b$ → $m = 2b$. So one man works like two boys.

   Put $m = 2b$ in the first equation: $120b + 80b = 1$ → $b = \dfrac{1}{200}$, and $m = \dfrac{1}{100}$.

   **Step 3 (new group):** $15m + 20b = \dfrac{15}{100} + \dfrac{20}{200} = 0.15 + 0.10 = 0.25 = \dfrac{1}{4}$ per day.

   **Step 4:** Time = $1 \div \dfrac{1}{4} = 4$ days.

   Quick check in "boy units": 15 men + 20 boys = 30 + 20 = 50 boys. One boy needs 200 days, so 50 boys need 200 ÷ 50 = 4 days. ✓

   Why the other options are wrong:

   - **(খ) 5, (গ) 6, (ঘ) 7 days** — they do not satisfy the rates found from the two given conditions.

   **Remember for the exam**

   - Two groups doing the same job → set "persons × days" totals equal to find the man : boy ratio.
   - Convert everyone to one unit, then use $M_1 D_1 = M_2 D_2$.
   - 1 man = 2 boys here, so total work = 200 boy-days.

   </details>

**পাইপ A একটি ট্যাঙ্ক ২০ মিনিটে ভর্তি করতে পারে, পাইপ B ৩০ মিনিটে ভর্তি করতে পারে এবং পাইপ C সেই ট্যাঙ্কটি ৪০ মিনিটে খালি করতে পারে। যদি এই তিনটি পাইপ একসাথে চালু করা হয়, তাহলে ট্যাঙ্কটি ভর্তি হতে কত সময় লাগবে?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
   ক. ১৭.১৪ মিনিট
   খ. ২০ মিনিট
   গ. ৮ মিনিট
   ঘ. কোনোটিই নয়

   answer: ক — ১৭.১৪ মিনিট

   <details>
   <summary><b>Explanation</b></summary>

   ১ মিনিটে ট্যাঙ্কটি ভর্তি হয় ১/২০ + ১/৩০ - ১/৪০ = ৭/১২০ অংশ। সম্পূর্ণ ভর্তি হতে সময় লাগবে ১২০/৭ = ১৭.১৪ মিনিট।

   </details>

6. **A man borrowed some money for 120 days. He asked the banker for the money and the banker charged Tk. 360 interest @ 6% per annum. What is the amount he borrowed?[ একজন ব্যক্তি ১২০ দিনের জন্য কিছু টাকা ধার নিলেন। ব্যাংক 6% বার্ষিক হারে 360 টাকা সুদ চার্জ করল। তিনি কত টাকা ধার নিয়েছিলেন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 496]]*  
   (a) Tk. 18,000  
   (b) Tk. 16,000  
   (c) Tk. 15,000  
   (d) None of these

   answer: a — Tk. 18,000  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Tk. 18,000.** Banks use simple interest with a 360-day year, so 360 = P × 6/100 × 120/360, which gives P = 18,000.

   *Simple interest* is $I = P \times r \times t$, where P is the principal (amount borrowed), r the yearly rate and t the time in years. A *banker* usually counts a year as 360 days for short loans; this is called *ordinary interest* or the banker's rule.

   **Step 1:** Time in years = $\dfrac{120}{360} = \dfrac{1}{3}$ year.

   **Step 2:** $360 = P \times \dfrac{6}{100} \times \dfrac{1}{3} = 0.02P$

   **Step 3:** $P = \dfrac{360}{0.02} = 18{,}000$ taka.

   Note: with a 365-day year the principal would be $\dfrac{360 \times 365}{0.06 \times 120} = 18{,}250$ taka, which is not a printed option. The word "banker" and the options show the 360-day convention is intended.

   Why the other options are wrong:

   - **(b) Tk. 16,000** — gives interest $16000 \times 0.02 = 320$, not 360.
   - **(c) Tk. 15,000** — gives interest 300.
   - **(d) None of these** — 18,000 is listed and fits exactly.

   **Remember for the exam**

   | Formula | Use |
   |---|---|
   | $I = \dfrac{P \times r \times t}{100}$ | simple interest (r in %, t in years) |
   | $P = \dfrac{100 \times I}{r \times t}$ | find the principal |
   | Amount $A = P + I$ | total paid back |
   | Ordinary (banker's) interest | days ÷ 360 |
   | Exact interest | days ÷ 365 |

   </details>

7. **Math: 15 marks** *[Bangladesh Institute of Development Studies Programmer; Date: 06 July, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 486]]*  
   i. যদি x^a = y^b = z^c এবং xyz = 1 হয় তবে ab + bc + ca এর মান নির্ণয় করুন।  
   ii. একটি বৃত্তের ব্যাসার্ধ ২ সেমি ঐ বৃত্তের অন্তস্থ বর্গের ক্ষেত্রফল কত?  
   iii. কোন একটি গ্রামের জনসংখ্যার ৯০% পুরুষ ৫০% যদি ৩০% পুরুষ বিবাহিত তাহলে ঐ গ্রামের মোট জনসংখ্যার কত ভাগ মহিলা অবিবাহিত।

   <details>
   <summary><b>Explanation</b></summary>

   This written item has three parts. Answers: **(i) ab + bc + ca = 0, (ii) 8 sq cm, (iii) the printed question is garbled; with the usual version (50% men, 30% of men married) the answer is 35% of the population.**

   **Part (i): If $x^a = y^b = z^c$ and $xyz = 1$, find $ab + bc + ca$.**

   **Step 1:** Let $x^a = y^b = z^c = k$. Then $x = k^{1/a}$, $y = k^{1/b}$, $z = k^{1/c}$.

   **Step 2:** $xyz = k^{1/a} \cdot k^{1/b} \cdot k^{1/c} = k^{\frac{1}{a} + \frac{1}{b} + \frac{1}{c}} = 1 = k^0$

   **Step 3:** So $\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c} = 0$ → $\dfrac{bc + ca + ab}{abc} = 0$ → $ab + bc + ca = 0$.

   Check with a = 1, b = 1, c = −1/2: 1/a + 1/b + 1/c = 1 + 1 − 2 = 0 and ab + bc + ca = 1 − 0.5 − 0.5 = 0. ✓

   **Part (ii): Radius of a circle is 2 cm. Find the area of the square drawn inside it (inscribed square).**

   **Step 1:** The corners of an inscribed square touch the circle, so the square's *diagonal* equals the circle's diameter = 2 × 2 = 4 cm.

   **Step 2:** Area of a square from its diagonal d: $\dfrac{d^2}{2} = \dfrac{4^2}{2} = 8$ sq cm. (Side = $\dfrac{4}{\sqrt{2}} = 2\sqrt{2}$ cm, and $(2\sqrt{2})^2 = 8$.)

   **Part (iii): What part of the village population is unmarried women?**

   The printed text ("90% men 50% … 30% men married") is broken, so no single answer is certain. The common form of this problem is: 50% of the people are men and 30% of the men are married. Assuming each married man has one wife in the same village:

   - Married men = 30% of 50% = 15% of the population
   - Married women = 15% of the population
   - Women = 50%, so unmarried women = 50% − 15% = **35%** of the population.

   **Remember for the exam**

   - $x^a = y^b = z^c$ and $xyz = 1$ → $\frac{1}{a} + \frac{1}{b} + \frac{1}{c} = 0$ → $ab + bc + ca = 0$
   - Square inscribed in a circle of radius r: diagonal = 2r, area = $2r^2$
   - Circle inscribed in a square of side s: radius = s/2
   - Square area from diagonal: $d^2/2$

   </details>

8. **In how many ways can a group of 5 men and 2 women be made out of a total of 7 men and 3 women? [ ৭ জন পুরুষ এবং ৩ জন মহিলার মধ্য থেকে ৫ জন পুরুষ ও ২ জন মহিলার একটি দল কতভাবে গঠন করা যাবে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 345]]*  
   (a) 45  
   (b) 90  
   (c) 63  
   (d) 126

   answer: c — 63  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 63.** Choose 5 men from 7 and 2 women from 3, then multiply: C(7,5) × C(3,2) = 21 × 3 = 63.

   A *combination* counts selections where order does not matter. The number of ways to choose r things from n is:

   $C(n, r) = \dfrac{n!}{r!\,(n-r)!}$

   **Step 1 (men):** $C(7, 5) = C(7, 2) = \dfrac{7 \times 6}{2 \times 1} = 21$

   **Step 2 (women):** $C(3, 2) = C(3, 1) = 3$

   **Step 3:** The two choices are independent, so multiply (multiplication principle): $21 \times 3 = 63$.

   Why the other options are wrong:

   - **(a) 45** — wrong value of C(7,5) or C(3,2).
   - **(b) 90** — does not match any correct product here.
   - **(d) 126** — this is $C(9, 4)$ or $2 \times 63$; it double-counts.

   **Remember for the exam**

   - "And" between two choices → multiply; "or" → add.
   - $C(n, r) = C(n, n-r)$ — use the smaller r to save time ($C(7,5) = C(7,2)$).
   - Order matters (arrangement) → permutation $P(n, r) = \dfrac{n!}{(n-r)!}$; order does not matter (group/committee) → combination.
   - "At least one woman" type questions: add the cases, or use total − none.

   </details>

9. **A takes three times as long as B to do a piece of work. A and B together can finish the work in 15 days. A alone can do it in-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 949]*  
   (a) 15 days  
   (b) 25 days  
   (c) 45 days  
   (d) 60 days

   answer: d — 60 days  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 60 days.** If B takes t days, A takes 3t; their rates add to 1/15, which gives t = 20 and A = 60 days.

   **Step 1:** Let B finish the work alone in t days. Then A takes 3t days (A is slower).

   **Step 2:** One day's work together: $\dfrac{1}{3t} + \dfrac{1}{t} = \dfrac{1 + 3}{3t} = \dfrac{4}{3t}$

   **Step 3:** This equals $\dfrac{1}{15}$: $\dfrac{4}{3t} = \dfrac{1}{15}$ → $3t = 60$ → $t = 20$.

   So **A alone takes 60 days** and B alone takes 20 days.

   Check: $\dfrac{1}{60} + \dfrac{1}{20} = \dfrac{1}{60} + \dfrac{3}{60} = \dfrac{4}{60} = \dfrac{1}{15}$ ✓

   Efficiency method: A's efficiency : B's efficiency = 1 : 3 (inverse of time). Together 4 units/day × 15 days = 60 units of work. A alone does 1 unit/day → 60 days.

   Why the other options are wrong:

   - **(a) 15 days** — this is the time for both together.
   - **(b) 25 days** — fits neither A nor B.
   - **(c) 45 days** — this is 15 × 3; it forgets that B also helps.

   **Remember for the exam**

   - If A takes k times as long as B and together they take T days: A = $T(k+1)$, B = $T \cdot \dfrac{k+1}{k}$. Here A = 15 × 4 = 60, B = 15 × 4/3 = 20.
   - Time ratio 3 : 1 means efficiency ratio 1 : 3.

   </details>

### Off-topic / Misplaced (Networking & GK) (5)

1. **Which device operates at Layer 2 of OSI? [ কোন ডিভাইস OSI Layer 2-এ কাজ করে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 218]]*  
   (a) Switch  
   (b) Hub  
   (c) Router  
   (d) Modem

   answer: a — Switch  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Switch.** A switch works at Layer 2 (Data Link layer) of the OSI model because it forwards frames using MAC addresses.

   The *OSI model* splits network communication into 7 layers. Layer 2, the *Data Link layer*, moves *frames* (data packets at this layer) between devices on the same local network, using the *MAC address* — the hardware address burned into each network card. A switch learns which MAC address sits on which port and sends each frame only to the right port, instead of to everyone.

   Why the other options are wrong:

   - **(b) Hub** — works at Layer 1 (Physical). It just repeats the electrical signal to every port and does not read addresses.
   - **(c) Router** — works at Layer 3 (Network). It forwards packets between different networks using IP addresses.
   - **(d) Modem** — works at Layer 1. It converts digital data to analog signals and back (modulation/demodulation).

   **Remember for the exam**

   | Device | OSI layer | Uses |
   |---|---|---|
   | Hub, Repeater, Modem | 1 – Physical | signals/bits |
   | Bridge, Switch | 2 – Data Link | MAC address |
   | Router | 3 – Network | IP address |
   | Layer-3 switch | 2 and 3 | MAC + IP |
   | Gateway | 4–7 (can work at all layers) | protocol conversion |

   - Switch: each port is a separate collision domain; hub: all ports share one collision domain.

   </details>

2. **Bluetooth is a type of radio wave information transmission system that is good for about—[ ব্লুটুথ হলো রেডিও ওয়েভ ভিত্তিক তথ্য আদান-প্রদান ব্যবস্থা যা সাধারণত কত দূর পর্যন্ত কাজ করে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 512]]*  
   (a) 30 feet  
   (b) 30 yards  
   (c) 30 miles  
   (d) 300 miles

   answer: a — 30 feet  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 30 feet.** Common Bluetooth devices (Class 2) reach about 10 metres, which is roughly 30–33 feet.

   *Bluetooth* is a short-range wireless technology that sends data by radio waves in the 2.4 GHz band. It is used to connect phones, headsets, keyboards and similar devices that are close to each other. Its range depends on the device's *power class*. Most phones and headsets are Class 2, with a power of about 2.5 mW and a typical range of up to 10 m (about 33 ft). That is why textbooks say Bluetooth is "good for about 30 feet".

   Why the other options are wrong:

   - **(b) 30 yards** — about 27 m, which is only reached by stronger Class 1 devices, not the typical case.
   - **(c) 30 miles** and **(d) 300 miles** — far beyond any personal-area radio; that is the range of cellular or long-distance radio systems.

   **Remember for the exam**

   | Item | Fact |
   |---|---|
   | Frequency band | 2.4 GHz ISM band |
   | Network type | PAN (Personal Area Network); a Bluetooth network is a *piconet* |
   | Piconet size | 1 master + up to 7 active slaves |
   | Class 1 / 2 / 3 range | about 100 m / 10 m / 1 m |
   | Standard | IEEE 802.15.1 |
   | Wi-Fi standard | IEEE 802.11 (longer range than Bluetooth) |

   </details>

3. **DHCP কি এবং এর কাজ কি?** *[Petro bangla (Bangladesh Oil, Gas & Mineral Corporation) Post: Sub Assistant Enginner; Date: 07 June, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 475]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: DHCP (Dynamic Host Configuration Protocol) is a network protocol that automatically gives each device joining a network its IP address and other network settings.**

   **What it is:** DHCP is an application-layer protocol that works in a *client-server* model. A DHCP server keeps a pool of free IP addresses. When a device (the client) joins the network, the server lends it an address for a fixed time, called a *lease*. DHCP runs over UDP — the server listens on port 67 and the client uses port 68.

   **What it does (its work):**

   - Gives the device a unique **IP address**.
   - Gives the **subnet mask** (which part of the address is the network).
   - Gives the **default gateway** (the router used to reach other networks).
   - Gives the **DNS server** addresses (used to turn names like example.com into IP addresses).
   - Manages leases: an address is renewed while in use and returned to the pool when released, so addresses are reused.
   - Prevents mistakes: no manual typing, and no two devices get the same address (no IP conflict).

   **How it works — the DORA process:**

   ![Timeline between a DHCP client and server showing DISCOVER, OFFER, REQUEST and ACKNOWLEDGE messages in order](images/computer-networks-dhcp-dora-session.png)
   *Figure: The four DHCP messages (DORA). Source: Wikimedia Commons.*

   - **Discover** — the client broadcasts "is there a DHCP server?"
   - **Offer** — a server replies with a free IP address and settings.
   - **Request** — the client asks to take that offered address.
   - **Acknowledge** — the server confirms, and the lease starts.

   **Remember for the exam**

   | Item | Fact |
   |---|---|
   | Full form | Dynamic Host Configuration Protocol |
   | Transport / ports | UDP 67 (server), 68 (client) |
   | Message order | Discover → Offer → Request → Acknowledge (DORA) |
   | Older protocol it replaced | BOOTP |
   | Address when no DHCP server answers (Windows) | APIPA 169.254.x.x |

   </details>

4. **মুজিবনগর সরকারের অর্থমন্ত্রী কে ছিলেন?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 448]]*  
   ক) ফজলুর রহমান  
   খ) ইউসুফ আলী  
   গ) তাজউদ্দিন আহমেদ  
   ঘ) মনসুর আলী

   answer: ঘ — মনসুর আলী  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Mansur Ali.** Captain M. Mansur Ali was the Finance Minister of the Mujibnagar Government (the provisional government of Bangladesh in 1971).

   The *Mujibnagar Government* was formed on 10 April 1971 and took oath on 17 April 1971 at Baidyanathtala, Meherpur, which was renamed Mujibnagar. It ran the Liberation War. Muhammad Mansur Ali held finance, along with commerce and industries.

   Why the other options are wrong:

   - **(ক) Fazlur Rahman** — he was not a member of the Mujibnagar cabinet.
   - **(খ) Yusuf Ali** — Muhammad Yusuf Ali joined later (December 1971) for education and other portfolios; he read out the Proclamation of Independence at the oath ceremony.
   - **(গ) Tajuddin Ahmad** — he was the Prime Minister (also handling defence and information).

   **Remember for the exam**

   | Post | Person |
   |---|---|
   | President | Bangabandhu Sheikh Mujibur Rahman |
   | Vice President (Acting President) | Syed Nazrul Islam |
   | Prime Minister | Tajuddin Ahmad |
   | Finance, Commerce and Industries | Captain M. Mansur Ali |
   | Foreign Affairs, Law and Parliamentary Affairs | Khondaker Mostaq Ahmad |
   | Home, Relief and Rehabilitation | A. H. M. Qamaruzzaman |
   | Commander-in-Chief | Colonel M. A. G. Osmani |

   - Formed 10 April 1971; oath 17 April 1971 at Baidyanathtala (Mujibnagar), Meherpur.

   </details>

5. **Which operation does F1 key perform for all types of application? [ সব অ্যাপ্লিকেশনে F1 কী (key) দিয়ে কোন কাজ করা হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 348]]*  
   (A) Print screen  
   (B) File open  
   (C) Help  
   (D) Save

   answer: C — Help  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (C) Help.** In almost every Windows application, pressing F1 opens the Help window or help page.

   *Function keys* are the keys F1 to F12 on the top row of the keyboard. Each program can give them its own job, but F1 is the one key that is reserved for Help across nearly all applications, so a user can always press it to get assistance.

   Why the other options are wrong:

   - **(A) Print screen** — done by the separate PrtSc key.
   - **(B) File open** — done with Ctrl + O.
   - **(D) Save** — done with Ctrl + S (F12 opens "Save As" in MS Office).

   **Remember for the exam**

   | Key | Common use |
   |---|---|
   | F1 | Help |
   | F2 | Rename a file/folder (Windows Explorer); edit cell (Excel) |
   | F3 | Search |
   | F4 | Alt + F4 closes the window; repeat last action (Office) |
   | F5 | Refresh (browser); start slideshow (PowerPoint) |
   | F7 | Spelling and grammar check (Word) |
   | F11 | Full screen (browser) |
   | F12 | Save As (Office); developer tools (browser) |

   </details>

## Analytical Reasoning (13)

### Analytical Reasoning Puzzles (7)

1. **X is 40 meters to the southwest of Z. Y is 40 meters to the southeast of Z. In which direction is Y from X?** *[BPDB Assistant Engineer CSE 09-10-2026]*  
   ক. North  
   খ. South  
   গ. East  
   ঘ. West

   answer: গ — East  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) East.** X and Y are both 40 m from Z and equally far south, so they are on the same horizontal line; X is to the west and Y to the east, so Y is due **east** of X.

   Put Z at the centre (0, 0) with north up and east to the right.

   **Step 1:** Southwest means equal amounts south and west. 40 m southwest gives X at $\left(-\dfrac{40}{\sqrt{2}}, -\dfrac{40}{\sqrt{2}}\right) \approx (-28.28, -28.28)$.

   **Step 2:** Southeast means equal amounts south and east. Y is at $\left(+\dfrac{40}{\sqrt{2}}, -\dfrac{40}{\sqrt{2}}\right) \approx (28.28, -28.28)$.

   **Step 3:** Both have the same y-value (−28.28), so the line from X to Y is horizontal. Y's x-value is larger, so Y is to the east of X. The distance XY = $2 \times 28.28 \approx 56.57$ m.

   A quick picture: the angle between southwest and southeast at Z is 90°, and Z is straight north of the middle of XY.

   Why the other options are wrong:

   - **(ক) North** and **(খ) South** — X and Y are at the same "south" level, so neither is north or south of the other.
   - **(ঘ) West** — that is the direction of X from Y, the reverse of what is asked.

   **Remember for the exam**

   - "Direction of Y from X" → stand at X and look toward Y.
   - SW and SE at equal distances → same latitude → East–West line.
   - NE and NW at equal distances → also an East–West line.
   - Opposite directions: N ↔ S, E ↔ W, NE ↔ SW, NW ↔ SE.

   </details>

2. **A's father's wife's mother has only one child, C. What is C's relationship to A?** *[BPDB Assistant Engineer CSE 09-10-2026]*  
   ক. Father  
   খ. Mother  
   গ. Grandmother  
   ঘ. Aunt

   answer: খ — Mother  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Mother.** A's father's wife is A's mother; her mother is A's grandmother; the grandmother has only one child, so that child C must be A's mother.

   Break the chain one step at a time:

   - **A's father's wife** = A's mother.
   - **A's mother's mother** = A's maternal grandmother.
   - The grandmother's **only child** is C. But A's mother is already a child of this grandmother. Since there is only one child, C and A's mother must be the same person.

   So **C is A's mother**.

   Why the other options are wrong:

   - **(ক) Father** — C is the child of A's maternal grandmother, so C is on the mother's side; the father is not her child.
   - **(গ) Grandmother** — the grandmother is C's mother, not C.
   - **(ঘ) Aunt** — an aunt would be a second child of the grandmother, but she has only one child.

   **Remember for the exam**

   - "Father's wife" = mother (unless stepmother is stated).
   - "Only child" clues force the person to be the parent already in the chain.
   - Mother's mother = maternal grandmother; father's mother = paternal grandmother.
   - Mother's brother = maternal uncle (mama); father's brother = paternal uncle (chacha).

   </details>

3. **A's father's wife's father has only one child, B. What is A's relationship to B?** *[BPDB Assistant Engineer CSE 09-10-2026]*  
   ক. Son  
   খ. Daughter  
   গ. Nephew/Niece  
   ঘ. Cousin

   answer: ক — Son  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Son** (as keyed). B is A's mother, so A is B's child; the question does not state A's gender, so "Son" or "Daughter" would both fit — the key takes A as male.

   Follow the chain:

   - **A's father's wife** = A's mother.
   - **A's mother's father** = A's maternal grandfather.
   - The grandfather has **only one child**, B. A's mother is already his child, so B is A's mother.

   So B is A's mother, and A is B's **child**. Since the exam key gives "Son", A is taken to be male. Note the ambiguity: if A were female, the answer would be "Daughter".

   Why the other options are wrong:

   - **(খ) Daughter** — possible only if A is female; the question does not say so, and the key uses "Son".
   - **(গ) Nephew/Niece** — A would be a nephew or niece only if B were a sibling of A's mother, but the grandfather has only one child.
   - **(ঘ) Cousin** — cousins are children of siblings of a parent; there is no such sibling here.

   **Remember for the exam**

   - Read who is "A's relation to B" versus "B's relation to A" — the answer flips (mother ↔ son/daughter).
   - "Only child" means the person is the parent already in the chain.
   - When gender is not given, choose the option that fits the generation; note that the key may assume male.

   </details>

4. **A went 5 meters to the north, then 3 meters to the east, and then 2 meters to the south. What is the distance from A's starting point to his final position?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) 4.24 meters  
   (b) 5.24 meters  
   (c) 3.24 meters  
   (d) 4 meters

   answer: a — 4.24 meters  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 4.24 meters.** After cancelling the south walk, A is 3 m north and 3 m east of the start, so the straight-line distance is $\sqrt{3^2 + 3^2} = \sqrt{18} \approx 4.24$ m.

   **Step 1 (north–south):** 5 m north, then 2 m south → net $5 - 2 = 3$ m north.

   **Step 2 (east–west):** 3 m east → net 3 m east.

   **Step 3 (Pythagoras):** The net north move and the net east move form the two short sides of a right triangle. The distance from the start is the long side (hypotenuse):

   $d = \sqrt{3^2 + 3^2} = \sqrt{9 + 9} = \sqrt{18} = 3\sqrt{2} \approx 4.24$ m

   The final position is to the **north-east** of the start (equal north and east parts).

   Why the other options are wrong:

   - **(b) 5.24 m** and **(c) 3.24 m** — not equal to $\sqrt{18}$.
   - **(d) 4 m** — would need the sides to give $\sqrt{16}$; it rounds the answer wrongly.

   **Remember for the exam**

   - Net movement: add moves in the same direction, subtract opposite ones (N − S, E − W).
   - Distance = $\sqrt{(\text{net N–S})^2 + (\text{net E–W})^2}$
   - $\sqrt{2} \approx 1.414$, so $3\sqrt{2} \approx 4.24$, $5\sqrt{2} \approx 7.07$
   - Common triples: 3-4-5, 5-12-13, 6-8-10, 8-15-17

   </details>

5. **There are 8 balls, and one of them is heavier than the other 7, which are of the same weight. How many weighings are required to guarantee finding the heavier ball?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2.** Split the 8 balls into groups of 3, 3 and 2. One weighing cuts the suspects to at most 3, and a second weighing finds the heavy ball.

   A *balance* (two-pan scale) has three outcomes: left side heavier, right side heavier, or both equal. So each weighing can split the suspects into **three** groups, not two.

   **Weighing 1:** Put 3 balls on each pan, keep 2 aside.

   - If one side is heavier, the heavy ball is among those 3.
   - If they balance, the heavy ball is among the 2 kept aside.

   **Weighing 2:**

   - If 3 suspects remain: put 1 against 1. The heavier pan shows the ball; if they balance, it is the third ball.
   - If 2 suspects remain: put 1 against 1; the heavier pan shows the ball.

   So 2 weighings always find it.

   Why the other options are wrong:

   - **(a) 1** — one weighing can separate at most 3 groups, but 8 balls need more.
   - **(c) 3** — this is what you get by halving (4 vs 4, then 2 vs 2, then 1 vs 1); it works but is not the minimum.
   - **(d) 4** — more than needed.

   **Remember for the exam**

   - With one known heavier (or lighter) ball, k weighings can handle up to $3^k$ balls.
   - Minimum weighings = smallest k with $3^k \geq n$: 3 balls → 1, 4–9 balls → 2, 10–27 balls → 3.
   - Here $3^1 = 3 < 8 \leq 9 = 3^2$, so k = 2.
   - 12 balls with one odd ball (heavier **or** lighter, unknown) need 3 weighings.

   </details>

6. **Which of the following resembles OATH: PROMISE? [ নিচের কোনটি OATH : PROMISE-এর মতো সম্পর্ক প্রকাশ করে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 493]]*  
   (a) Contract : Agreement  
   (b) Deed : Attorney  
   (c) Title : Estate  
   (d) Job : Loyalty

   answer: a — Contract : Agreement  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Contract : Agreement.** An *oath* is a formal, serious kind of *promise*. In the same way, a *contract* is a formal kind of *agreement* — one that the law can enforce.

   **How to solve an analogy:** First put the given pair into one short sentence. Here: "An oath is a solemn (very serious) promise." Then try the same sentence on every option. Only the pair that fits the sentence exactly is correct.

   - "A contract is a formal agreement" — fits perfectly. Both pairs are "special, binding form : general idea".

   **Why the other options are wrong:**
   - (b) Deed : Attorney — a *deed* is a legal document; an *attorney* is a lawyer. A deed is not a kind of attorney.
   - (c) Title : Estate — a *title* is the legal right of ownership over an *estate* (property). That is "right over a thing", not "a formal kind of".
   - (d) Job : Loyalty — loyalty may be expected in a job, but a job is not a form of loyalty.

   **Remember for the exam:**

   | Relation type | Example pair |
   |---|---|
   | Formal / binding form of | Oath : Promise, Contract : Agreement, Vow : Pledge |
   | Part : Whole | Page : Book |
   | Worker : Tool | Carpenter : Saw |
   | Cause : Effect | Virus : Disease |

   - Make a "bridge sentence" for the question pair first; then test each option with the same sentence.

   </details>

7. **All birds have beaks, and all sparrows are birds, so all sparrows must have beaks. **Ans: Syllogism**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*

**বিদ্যুৎ আবিষ্কার কততম শিল্প বিপ্লবের সূচনা সম্পর্কিত?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 45]]*
   ক. ২য়
   খ. ৩য়
   গ. ৬ষ্ঠ
   ঘ. ৪র্থ

   answer: ক — ২য়  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: ক — "২য়" (the Second Industrial Revolution).** The use of electricity as a power source is the main mark of the Second Industrial Revolution, which began in the late 19th century (around 1870).

   **Why it is right:** Historians split modern industrial history into "revolutions", each started by a new source of power or technology. The first one ran on steam. The second one came when electricity began to power factories and mass production (assembly lines), along with steel, oil and the telephone. So electricity belongs to the second revolution.

   **Why the other options are wrong:**
   - খ "৩য়" (third) — the Third Industrial Revolution is the digital one: computers, semiconductors and the internet (from about the 1960s–70s).
   - গ "৬ষ্ঠ" (sixth) — no sixth industrial revolution is recognised.
   - ঘ "৪র্থ" (fourth) — the Fourth Industrial Revolution is the present age of cyber-physical systems, AI, IoT and robotics (the term "Industry 4.0" dates from 2011).

   **Remember for the exam:**

   | Revolution | Roughly when | Driving technology |
   |---|---|---|
   | First | 1760s–1840 | Steam engine, mechanisation |
   | Second | about 1870 onward | Electricity, mass production |
   | Third | about 1960s–70s | Computers, electronics, internet |
   | Fourth | 2010s onward | AI, IoT, robotics, cyber-physical systems |

   - The phrase "Fourth Industrial Revolution" was made popular by Klaus Schwab of the World Economic Forum (2016).
   - This block also holds the syllogism item (answered at its end) and several other RPCL 2025 questions, each with its own answer line.

   </details>

**ম্যারাথন যেমন একটি দৌড়, ঠিক তেমনি শীতঘুমদাতা (hibernation) হলো-** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 47]]*
   ক. শীত
   খ. গ্রীষ্ম
   গ. ঘুম
   ঘ. জেগে থাকা
   answer: গ — ঘুম

   <details>
   <summary><b>Explanation</b></summary>

   ম্যারাথন হলো এক প্রকার দৌড়, আর হাইবারনেশন (hibernation) হলো শীতকালীন ঘুম (winter sleep)।

   </details>

**রামন বলছে 'অনূজের মা হলো আমার মায়ের একমাত্র মেয়ে' তাহলে রামনের সাথে অনূজের সম্পর্ক কি?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 47]]*
   ক ভাই
   খ ভাগিনা
   গ বাবা
   ঘ কোনটি নয়
   answer: খ — ভাগিনা

   <details>
   <summary><b>Explanation</b></summary>

   রামনের মায়ের একমাত্র মেয়ে হলো রামনের বোন। রামনের বোন যদি অনূজের মা হয়, তবে রামন অনূজের মামা, এবং অনূজ রামনের ভাগিনা।

   </details>

**এই চিত্রটিতে মোট কতটি ত্রিভুজ আছে?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 47]]*
   ক. ২০
   খ. ২০ এর অধিক
   গ. ১৬
   ঘ. ১৮
   answer: [None/Missing]

   <details>
   <summary><b>Explanation</b></summary>

   চিত্রটি অনুপস্থিত থাকায় সঠিক উত্তর দেওয়া সম্ভব নয়।

   </details>

**নিচের সংখ্যার ধারাটিতে ভুল সংখ্যা খুঁজে বের করুন: ৮,১৩, ২১, ৩২, ৪৭, ৬৩, ৮৩** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 47]]*
   ক. ৪৭
   খ. ৬৩
   গ. ৩২
   ঘ. ৮৩
   answer: ক — ৪৭

   <details>
   <summary><b>Explanation</b></summary>

   পার্থক্যগুলো হলো ৫, ৮, ১১, ১৪, ১৭, ২০ (৩ করে বাড়ছে)। ৩২ + ১৪ = ৪৬ হওয়ার কথা, কিন্তু আছে ৪৭।

   </details>

**একটি সারিতে ব্যক্তিদের মধ্যে, সাবিকের অবস্থান বাম দিক থেকে ২৬তম এবং ডান দিক থেকে ৩৫তম। তাহলে সারিতে মোট ছাত্রছাত্রীর সংখ্যা হবে:** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
   ক. ৩২
   খ. ৪৬
   গ. ৬০
   ঘ. ৭২
   answer: গ — ৬০

   <details>
   <summary><b>Explanation</b></summary>

   মোট ছাত্রছাত্রী = বাম থেকে অবস্থান + ডান থেকে অবস্থান - ১ = ২৬ + ৩৫ - ১ = ৬০ জন।

   </details>

   answer: Syllogism  

   <details>
   <summary><b>Explanation</b></summary>

   Two premises leading to a necessary conclusion about the subject is the classic form of a syllogism.

   </details>

### Off-topic / Misplaced (Computer Architecture & Testing) (6)

1. **Which of the following is an appropriate CPU operation associated with cache memory? [ Cache memory-এর সাথে সম্পর্কিত CPU-এর কোন অপারেশনটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 213]]*  
   (a) When a cache hit occurs, the CPU fetches data from ROM.  
   (b) When a cache hit occurs, the CPU fetches data from main memory.  
   (c) When a cache miss occurs, the CPU fetches data from cache memory.  
   (d) When a cache miss occurs, the CPU fetches data from main memory.

   answer: d — When a cache miss occurs, the CPU fetches data from main memory.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) When a cache miss occurs, the CPU fetches data from main memory.** The CPU always looks in the cache first; if the data is not there (a miss), it must go to the slower main memory (RAM).

   **Why it is right:** *Cache memory* is a very small, very fast memory placed close to the CPU. It keeps copies of data the CPU used recently.
   - **Cache hit** — the data the CPU wants is found in the cache. The CPU reads it from the cache, very quickly.
   - **Cache miss** — the data is not in the cache. The CPU fetches the block from main memory, and a copy is also placed in the cache so the next access can be a hit.

   **Why the other options are wrong:**
   - (a) On a hit the data comes from the cache, not from ROM. ROM holds fixed start-up code, not working data.
   - (b) On a hit the CPU does not need main memory at all — that is the whole point of a hit.
   - (c) On a miss the data is, by definition, *not* in the cache, so it cannot be fetched from there.

   **Remember for the exam:**
   - Hit ratio = hits ÷ (hits + misses).
   - Average access time = (hit ratio × cache time) + (miss ratio × main-memory time) (simple model).
   - Cache is built from SRAM; main memory from DRAM.
   - Cache works because of *locality of reference*: temporal (same data reused soon) and spatial (nearby data used soon).
   - Cache levels: L1 (fastest, smallest, inside each core) → L2 → L3 (largest, shared).

   </details>

2. **Which of the following statements about SRAM and DRAM is correct? [ SRAM এবং DRAM সম্পর্কে নিচের কোন বক্তব্যটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 214]]*  
   (a) DRAM requires more power than SRAM  
   (b) SRAM requires fewer transistors per bit than DRAM  
   (c) SRAM does not need refreshing while DRAM does  
   (d) SRAM stores data in capacitors while DRAM uses flip-flops

   answer: c — SRAM does not need refreshing while DRAM does  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) SRAM does not need refreshing while DRAM does.** SRAM keeps each bit in a small circuit of transistors that holds its value while power is on. DRAM keeps each bit as charge in a tiny capacitor that slowly leaks, so it must be refreshed (re-written) many times a second.

   ![SRAM versus DRAM: SRAM uses 6 transistors per bit, needs no refresh and is used in cache; DRAM uses 1 transistor and 1 capacitor per bit, needs periodic refresh and is used in main memory](images/microprocessor-and-computer-architecture-sram-vs-dram.webp)
   *Figure: SRAM vs DRAM. Source: GeeksforGeeks.*

   **Why it is right:** *SRAM* (Static RAM) uses a flip-flop-like cell of about 6 transistors. "Static" means the data stays without refreshing. *DRAM* (Dynamic RAM) uses 1 transistor + 1 capacitor per bit. The capacitor loses charge, so the memory controller must refresh it again and again — that is why it is called "dynamic".

   **Why the other options are wrong:**
   - (a) DRAM does not need more power than SRAM in the usual textbook comparison; SRAM is the faster, more power-hungry, more expensive one per bit.
   - (b) It is the opposite: SRAM needs *more* transistors per bit (about 6) than DRAM (1).
   - (d) It is reversed: SRAM uses flip-flops (transistor latches), DRAM uses capacitors.

   **Remember for the exam:**

   | Point | SRAM | DRAM |
   |---|---|---|
   | Cell | ~6 transistors | 1 transistor + 1 capacitor |
   | Refresh | Not needed | Needed |
   | Speed | Faster | Slower |
   | Cost per bit | Higher | Lower |
   | Density | Lower | Higher |
   | Used as | Cache | Main memory (RAM) |

   - Both are *volatile*: they lose data when power is switched off.

   </details>

3. **Which of the following statements about flash memory is correct? [ Flash memory সম্পর্কে নিচের কোন বক্তব্যটি সঠিক?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 215]]*  
   (a) Its content can be erased electrically in blocks  
   (b) It requires periodin rewriting of data.  
   (c) It can be rewritten at high speed and used as CPU cache  
   (d) Its entire content is erased by ultraviolet light

   answer: a — Its content can be erased electrically in blocks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Its content can be erased electrically in blocks.** Flash memory is a non-volatile memory that is erased and re-written electrically, one *block* at a time, not one byte at a time.

   **Why it is right:** Flash grew out of EEPROM (Electrically Erasable Programmable ROM). To pack many more bits into a chip, flash removed the extra erase transistor that each EEPROM cell had, and instead erases a whole block of cells together. That is why it is called "flash": a big area is wiped in one quick operation. Flash is *non-volatile*, which means it keeps its data with the power off. It is used in pen drives, SSDs, memory cards and phones.

   **Why the other options are wrong:**
   - (b) Periodic rewriting (refresh) is needed by DRAM, not by flash. Flash keeps data for years without refresh.
   - (c) Flash is far too slow to be used as CPU cache, and it wears out after many write cycles. Cache is made of SRAM.
   - (d) Erasing the whole chip with ultraviolet light is how *EPROM* works, not flash.

   **Remember for the exam:**

   | Memory | How it is erased | Erase unit |
   |---|---|---|
   | PROM | Cannot be erased | — (write once) |
   | EPROM | Ultraviolet (UV) light | Whole chip |
   | EEPROM | Electrically | Byte by byte |
   | Flash | Electrically | Block by block |

   - Flash types: NAND (dense, used in SSDs and pen drives) and NOR (faster random reads, used for firmware code).
   - Flash cells survive only a limited number of program/erase cycles.

   </details>

4. **Which of the following testing strategy is related to the boundary value analysis?[ নিচের কোন টেস্টিং কৌশলটি বাউন্ডারি ভ্যালু অ্যানালাইসিস (Boundary Value Analysis)-এর সাথে সম্পর্কিত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 504]]*  
   (a) White-box testing  
   (b) Black box testing  
   (c) Unit testing  
   (d) None of these

   answer: b — Black box testing  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Black box testing.** Boundary Value Analysis (BVA) is a black-box test-design technique: the tester picks test inputs at the edges of the allowed ranges using only the requirements, without looking at the code.

   ![Black box testing: the tester gives an input to a closed box and checks only the output](images/software-engineering-black-box-testing-input-output.webp)
   *Figure: Black box testing looks only at inputs and outputs. Source: GeeksforGeeks.*

   **Why it is right:** *Black-box testing* treats the program as a closed box: give an input, check the output against the specification. BVA is based on a simple fact — most bugs hide at the edges of a range (for example, writing `<` instead of `<=`). So if an age field accepts 18 to 56, BVA tests 17, 18, 19, 55, 56 and 57. None of this needs the source code, so BVA is a black-box technique.

   **Why the other options are wrong:**
   - (a) White-box testing designs tests from the internal code (statements, branches, paths), not from input ranges.
   - (c) Unit testing is a *level* of testing (testing one small module), not a test-design technique. BVA can be used at any level, including unit level.
   - (d) "None of these" is wrong because (b) is correct.

   **Remember for the exam:**
   - Black-box techniques: Boundary Value Analysis, Equivalence Partitioning, Decision Table, State Transition, Cause-Effect Graph.
   - White-box techniques: Statement coverage, Branch coverage, Path coverage (basis path, cyclomatic complexity), Loop testing.
   - Equivalence Partitioning splits inputs into groups that behave the same; BVA then tests the edges of those groups. They are often used together.
   - Black-box testing is also called *behavioural* or *specification-based* testing.

   </details>

5. **Data about data is also called—[ ডেটা সম্পর্কে ডেটা (Data about data)—কে কী বলা হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 509]]*  
   (a) Data store  
   (b) Data bank  
   (c) Meta Data  
   (d) Warehouse

   answer: c — Meta Data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Meta Data.** *Metadata* means "data about data": information that describes other data, such as its name, type, size, format, owner or creation date.

   **Why it is right:** Take a photo file. The picture itself is the data. The file name, size, date taken and camera model are metadata — they describe the photo. In a database, the table names, column names, data types and constraints are metadata. A DBMS keeps this metadata in its *data dictionary* (also called the system catalog).

   **Why the other options are wrong:**
   - (a) Data store — any place where data is kept (for example, a file or database). It is not "data about data".
   - (b) Data bank — a large collection of data, often on one subject. Again, not data about data.
   - (d) Warehouse (data warehouse) — a large store of historical data, combined from many sources, used for analysis and reporting.

   **Remember for the exam:**
   - Types of metadata: *descriptive* (title, author, keywords), *structural* (how parts are arranged), *administrative* (file type, creation date, rights).
   - Data dictionary / system catalog = where a DBMS stores metadata.
   - Data warehouse → used for OLAP (analysis); a smaller, subject-focused part is a *data mart*.
   - Data mining = finding hidden patterns in large data.

   </details>

6. **বিদ্যুৎধারায় সবচেয়ে বেশি প্রচলিত ধাতু কোনটি?** *[Bankers' Selection Committee Secretariat Post: Senior Office (ICT); Date: 17 May, 2024 Exam Taker: ANZA; Post: 156, MCQ [compact it 404]]*  
   ক. হাইড্রোজেন  
   খ. তামা  
   গ. কার্বন ডাই-অক্সাইড  
   ঘ. নাইট্রোজেন

   answer: খ — তামা  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: খ — "তামা" (copper).** Copper is the metal used most commonly for carrying electric current, because it conducts electricity very well and is much cheaper than silver.

   **Why it is right:** A good conductor lets electric current flow with little resistance. Silver is the best metal conductor, but it is too costly. Copper comes second, is affordable, easy to draw into thin wires, and does not break easily. So most house wiring, motor windings and cables are made of copper.

   **Why the other options are wrong:**
   - ক "হাইড্রোজেন" (hydrogen) — a gas, not a metal, and not used as a conductor in wiring.
   - গ "কার্বন ডাই-অক্সাইড" (carbon dioxide) — a gas compound; it is an insulator, not a metal.
   - ঘ "নাইট্রোজেন" (nitrogen) — a gas, not a metal.

   **Remember for the exam:**
   - Best conductor of electricity: silver → then copper → gold → aluminium.
   - Aluminium is used for overhead power transmission lines because it is light and cheap.
   - Tungsten is used for bulb filaments (very high melting point).
   - Nichrome is used for heating coils (high resistance).
   - Rubber, glass and plastic are insulators.

   </details>

## Ratio & Proportion (13)

1. **সুমনের বেতন রহিমের বেতনের ২১০%। লিটনের বেতন লিজার বেতনের ৭০%। লিজার বেতন রহিমের বেতনের দ্বিগুণ। সুমন ও লিটনের বেতনের অনুপাত কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ৩:২  
   খ) ২:১  
   গ) ৭:২  
   ঘ) ৫:২

   answer: ক — ৩:২  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: ক — ৩:২.** Take Rahim's salary as 100 and find everyone else's salary from it.

   **Step-by-step working:**
   - Let Rahim's salary = 100.
   - Sumon = 210% of Rahim = 210/100 × 100 = **210**.
   - Liza = double of Rahim = 2 × 100 = **200**.
   - Liton = 70% of Liza = 70/100 × 200 = **140**.
   - Sumon : Liton = 210 : 140. Divide both by 70 → **3 : 2**.

   **Why the other options are wrong:**
   - খ ২:১ would need Sumon = 280 — it ignores the 70% step.
   - গ ৭:২ and ঘ ৫:২ would need Liton's salary to be 60 or 84 — neither matches 70% of 200.

   **Remember for the exam:**
   - When everything is given as a percent or multiple of one person, put that person = 100. Percent then become plain numbers.
   - "x% of A" = x/100 × A.
   - Always reduce the final ratio by the HCF (here HCF of 210 and 140 is 70).

   </details>

2. **The incomes of A and B are in the ratio 5:4 and their expenses are in the ratio 3:2. Each saves Tk 4,000. What is A's income?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Tk 10,000  
   B) Tk 8,000  
   C) Tk 12,000  
   D) Tk 15,000

   answer: A — Tk 10,000  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Tk 10,000.** Write incomes and expenses with two unknowns, use "saving = income − expense" for each person, and solve.

   **Step-by-step working:**
   - Incomes: A = 5x, B = 4x. Expenses: A = 3y, B = 2y.
   - Saving = Income − Expense, and each saves Tk 4,000:
     - A: 5x − 3y = 4000 … (i)
     - B: 4x − 2y = 4000 … (ii)
   - From (ii): 2y = 4x − 4000, so y = 2x − 2000.
   - Put this into (i): 5x − 3(2x − 2000) = 4000 → 5x − 6x + 6000 = 4000 → x = 2000.
   - A's income = 5x = 5 × 2000 = **Tk 10,000**. (Check: y = 2000; A spends 6000 and saves 4000; B earns 8000, spends 4000, saves 4000.)

   **Why the other options are wrong:**
   - B) Tk 8,000 is B's income, not A's.
   - C) Tk 12,000 and D) Tk 15,000 do not satisfy both saving equations.

   **Remember for the exam:**
   - Use **different** letters for the income ratio and the expense ratio (x and y). Using the same letter is the most common mistake.
   - Saving = Income − Expenditure; Income = Expenditure + Saving.
   - Quick option check: try A = 10,000 → B = 8,000 → expenses 6,000 and 4,000 → ratio 3:2 ✓.

   </details>

3. **The ratio of milk to water in a mixture is 7:4. If 18 liters of water are added, the ratio becomes 7:10. The original quantity of milk was:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 21 liters  
   (b) 28 liters  
   (c) 35 liters  
   (d) 42 liters

   answer: a — 21 liters  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 21 liters.** Only water is added, so the milk stays the same. Use that fact to find the multiplier.

   **Step-by-step working:**
   - Original mixture: milk = 7x, water = 4x.
   - After adding 18 L of water: milk = 7x, water = 4x + 18.
   - New ratio: 7x : (4x + 18) = 7 : 10.
   - Cross-multiply: 10 × 7x = 7 × (4x + 18) → 70x = 28x + 126 → 42x = 126 → x = 3.
   - Original milk = 7x = 7 × 3 = **21 litres**. (Check: water 12 L → 30 L; 21 : 30 = 7 : 10 ✓.)

   **Faster way:** The milk part is 7 in both ratios, so the parts are already on the same scale. Water went from 4 parts to 10 parts, a rise of 6 parts = 18 L. So 1 part = 3 L and milk = 7 × 3 = 21 L.

   **Why the other options are wrong:**
   - (b) 28, (c) 35 and (d) 42 give x = 4, 5 and 6, which would need 24, 30 or 36 L of added water, not 18 L.

   **Remember for the exam:**
   - When only one item is added or removed, the **other item stays fixed** — make its ratio parts equal in both ratios, then compare.
   - 1 part = (amount added) ÷ (change in parts).

   </details>

4. **In an office, the ratio of male to female employees is 5:3. After 12 female employees join, the ratio becomes 5:4. How many employees were there originally?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) 72  
   (b) 84  
   (c) 96  
   (d) 108

   answer: c — 96  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 96.** The number of men does not change, so keep the men fixed and see how many "parts" the 12 new women add.

   **Step-by-step working:**
   - Men = 5x, women = 3x.
   - After 12 women join: 5x : (3x + 12) = 5 : 4.
   - Cross-multiply: 4 × 5x = 5 × (3x + 12) → 20x = 15x + 60 → 5x = 60 → x = 12.
   - Original total = 5x + 3x = 8x = 8 × 12 = **96**. (Check: 60 men, 36 women → 48 women; 60 : 48 = 5 : 4 ✓.)

   **Faster way:** The men's part is 5 in both ratios. Women went from 3 parts to 4 parts — 1 part = 12 people. The original total was 5 + 3 = 8 parts = 8 × 12 = 96.

   **Why the other options are wrong:**
   - (a) 72 → x = 9 → would need 9 new women, not 12.
   - (b) 84 is not a multiple of 8, so it cannot be split 5 : 3 in whole people.
   - (d) 108 is not a multiple of 8 either.

   **Remember for the exam:**
   - An original total in ratio a : b must be a multiple of (a + b). Here 8 → only 72 and 96 are possible; quick elimination.
   - The unchanged group fixes the scale of both ratios.

   </details>

5. **The ratio of milk and water in 64 liters of a mixture is 5:3. What amount of water is added to make the ratio 3:5?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) 42\frac{2}{3}  
   b) 50\frac{5}{2}  
   c) 35\frac{2}{3}  
   d) 40\frac{5}{3}

   answer: a — 42\frac{2}{3}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) $42\frac{2}{3}$ litres.** Find the milk and water in the 64 L first. Milk does not change when water is added, so set up the new ratio with milk fixed.

   **Step-by-step working:**
   - Total parts = 5 + 3 = 8, so 1 part = 64 ÷ 8 = 8 L.
   - Milk = 5 × 8 = 40 L; water = 3 × 8 = 24 L.
   - Let w litres of water be added: 40 : (24 + w) = 3 : 5.
   - Cross-multiply: 5 × 40 = 3 × (24 + w) → 200 = 72 + 3w → 3w = 128 → w = 128/3 = **$42\frac{2}{3}$ L**.
   - Check: water becomes 24 + 42.67 = 66.67 L; 40 : 66.67 = 3 : 5 ✓.

   **Why the other options are wrong:**
   - (b) $50\frac{5}{2}$ = 52.5 L, (c) $35\frac{2}{3}$ L and (d) $40\frac{5}{3}$ ≈ 41.67 L all give a ratio that is not 3 : 5. (Note that (b) and (d) are written in an unusual form with a top number bigger than the bottom.)

   **Remember for the exam:**
   - Step 1 of every mixture question: turn the ratio into real litres (1 part = total ÷ sum of ratio terms).
   - Then keep the unchanged liquid fixed and write the new ratio.
   - Required water = milk × (new water part ÷ new milk part) − old water = 40 × 5/3 − 24 = 128/3.

   </details>

6. **The ratio of male students to female students in a class is 13 to 19. If there are 224 people in the class, including one teacher, one administrator, and thirty evaluators, how many people in the class are male students?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 78  
   b. 80  
   c. 91  
   d. 114

   answer: a — 78  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 78.** First remove the people who are not students, then split the students in the ratio 13 : 19.

   **Step-by-step working:**
   - Non-students = 1 teacher + 1 administrator + 30 evaluators = 32.
   - Students = 224 − 32 = 192.
   - Ratio parts = 13 + 19 = 32, so 1 part = 192 ÷ 32 = 6.
   - Male students = 13 × 6 = **78**. (Female students = 19 × 6 = 114; 78 + 114 = 192 ✓.)

   **Why the other options are wrong:**
   - (b) 80 is not a multiple of 13, so it cannot be 13 parts.
   - (c) 91 = 13 × 7 — this comes from wrongly using all 224 people (224 ÷ 32 = 7).
   - (d) 114 is the number of **female** students.

   **Remember for the exam:**
   - Share of A = (A's ratio term ÷ sum of terms) × total.
   - Read carefully: remove any people or items that are outside the ratio before dividing.
   - The answer must be a multiple of its ratio term — a fast way to rule out options.

   </details>

7. **Three boys have marbles in the ration of 19:5:3. If the boy with the least number has 9 marbles, how many marbles does the boy with the highest number have?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) 23  
   b) 37  
   c) 45  
   d) 57

   answer: d — 57  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 57.** The boy with the least marbles has 3 parts, and 3 parts = 9 marbles, so 1 part = 3 marbles.

   **Step-by-step working:**
   - Ratio 19 : 5 : 3. Smallest share = 3 parts = 9 marbles.
   - 1 part = 9 ÷ 3 = 3 marbles.
   - Largest share = 19 parts = 19 × 3 = **57** marbles. (Middle boy = 5 × 3 = 15; total = 81.)

   **Why the other options are wrong:**
   - (a) 23 is not a multiple of 19.
   - (b) 37 is not a multiple of 19.
   - (c) 45 is not a multiple of 19 either. Only 57 = 19 × 3 fits.

   **Remember for the exam:**
   - Value of 1 part = (known amount) ÷ (its ratio term). Then multiply by any other term.
   - Unknown share = known share × (its term ÷ known term) = 9 × 19/3 = 57.

   </details>

8. **In distributing milk at a summer camp, it is found that a quart of milk will fill wither 3 large glass tumblers or 5 small glass tumblers. How many small glass tumblers can be filled with one large glass tumbler?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) 11/5  
   b) 7/5  
   c) 5/3  
   d) 7/3

   answer: c — 5/3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 5/3.** One quart fills 3 large tumblers or 5 small tumblers, so 3 large = 5 small, and 1 large = 5/3 small.

   **Step-by-step working:**
   - 1 quart = 3 large tumblers = 5 small tumblers.
   - So 3 × (large) = 5 × (small).
   - Divide both sides by 3: 1 large = 5/3 small = $1\frac{2}{3}$ small tumblers.

   **Why the other options are wrong:**
   - (a) 11/5 and (d) 7/3 do not come from the numbers 3 and 5 at all.
   - (b) 7/5 — not related to 3 large = 5 small.
   - Watch out for the reverse value 3/5: that is how many *large* tumblers one *small* tumbler fills.

   **Remember for the exam:**
   - If the same amount fills **a** big ones or **b** small ones, then 1 big = b/a small, and 1 small = a/b big.
   - A bigger container holds more, so "small per large" must be greater than 1 — here 5/3 > 1 ✓.

   </details>

9. **A jar contains white, red and green marbles in the ratios 2:3:5 Six more green marbles are added to the jars, and then the ratio becomes 2:3:7. How many white marbles are there in the jar?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*  
   (a) 2  
   (b) 4  
   (c) 6  
   (d) 8

   answer: c — 6  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 6.** Only green marbles are added, so white stays the same. Compare white with green before and after.

   **Step-by-step working:**
   - White : red : green = 2x : 3x : 5x.
   - After adding 6 green: 2x : 3x : (5x + 6) = 2 : 3 : 7.
   - Using white : green → 2x : (5x + 6) = 2 : 7.
   - Cross-multiply: 7 × 2x = 2 × (5x + 6) → 14x = 10x + 12 → 4x = 12 → x = 3.
   - White marbles = 2x = **6**. (Red = 9, green 15 → 21; 6 : 9 : 21 = 2 : 3 : 7 ✓.)

   **Faster way:** White and red keep the same parts (2 and 3) in both ratios. Green went from 5 parts to 7 parts — 2 parts = 6 marbles, so 1 part = 3 and white = 2 × 3 = 6.

   **Why the other options are wrong:**
   - (a) 2 → x = 1 → only 2 green would need to be added.
   - (b) 4 → x = 2 → only 4 green would need to be added.
   - (d) 8 → x = 4 → 8 green would need to be added, not 6.

   **Remember for the exam:**
   - Items that are not changed keep the same parts — the change in parts of the changed item tells you the value of 1 part.

   </details>

10. **Equal amounts of water were poured into two empty jars of different capacities, which made one jar 1/4 full and the other jar 1/3 full. If the water in the jar with the lesser capacity is then poured into the jar with the greater capacity, what fraction of the larger jar will be filled with water?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 110 (ET: N/A)]*  
   (a) 1/3  
   (b) 1/4  
   (c) 1/5  
   (d) 1/2

   answer: d — 1/2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 1/2.** Call the equal amount of water V. Then find each jar's capacity from the fractions.

   **Step-by-step working:**
   - V fills 1/4 of the first jar → its capacity = 4V (the larger jar).
   - V fills 1/3 of the second jar → its capacity = 3V (the smaller jar).
   - Pour the smaller jar's water (V) into the larger jar, which already has V.
   - Water in the larger jar = V + V = 2V.
   - Fraction filled = 2V ÷ 4V = **1/2**.

   **Why the other options are wrong:**
   - (a) 1/3 and (b) 1/4 are just the starting fractions of the two jars.
   - (c) 1/5 has no link with the numbers here.

   **Remember for the exam:**
   - Equal amounts filling fractions 1/a and 1/b mean capacities are in the ratio a : b. The jar with the **smaller** fraction filled is the **bigger** jar.
   - Pick a handy number for V (for example 12 L → jars 48 L and 36 L → 24/48 = 1/2) to check quickly.

   </details>

11. **The ratio of two numbers is 3:4 and their L.C.M. is 84. Find one of the numbers.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 949]*  
   (a) 28  
   (b) 34  
   (c) 82  
   (d) 54

   answer: a — 28  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 28.** Write the numbers as 3k and 4k. Since 3 and 4 have no common factor, their L.C.M. is 3 × 4 × k = 12k.

   **Step-by-step working:**
   - Numbers = 3k and 4k (k is their H.C.F.).
   - L.C.M. = 12k = 84 → k = 7.
   - The numbers are 3 × 7 = 21 and 4 × 7 = **28**. Only 28 is among the options.
   - Check: L.C.M.(21, 28) = 84 ✓.

   **Why the other options are wrong:**
   - (b) 34, (c) 82 and (d) 54 do not divide 84, so none of them can be a number whose L.C.M. is 84.

   **Remember for the exam:**
   - If numbers are in ratio a : b (a, b co-prime) with H.C.F. k: numbers = ak and bk, L.C.M. = abk.
   - Product of two numbers = H.C.F. × L.C.M. (here 21 × 28 = 7 × 84 = 588 ✓).
   - Every number must divide its L.C.M. — use this to cut options quickly.

   </details>

12. **If a/b = 4/5 and b/c = 15/16, then $\frac{c^2-a^2}{c^2+a^2}$ = ?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 1/7  
   (b) 7/25  
   (c) 3/4  
   (d) None of these

   answer: b — 7/25  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 7/25.** Join the two ratios to get a/c, then put simple values for a and c.

   **Step-by-step working:**
   - a/c = (a/b) × (b/c) = (4/5) × (15/16) = 60/80 = **3/4**.
   - So take a = 3k and c = 4k.
   - c² − a² = 16k² − 9k² = 7k².
   - c² + a² = 16k² + 9k² = 25k².
   - Answer = 7k² / 25k² = **7/25**.

   **Why the other options are wrong:**
   - (a) 1/7 — this is (4 − 3)/(4 + 3), using c and a instead of their squares.
   - (c) 3/4 is a/c itself, not the asked expression.
   - (d) "None of these" is wrong because 7/25 is listed.

   **Remember for the exam:**
   - Chain rule of ratios: a/c = (a/b) × (b/c).
   - Once you know a ratio, just plug in the ratio numbers (a = 3, c = 4) — the k always cancels in such "homogeneous" expressions.
   - 3, 4, 5 triangle link: 16 − 9 = 7, 16 + 9 = 25 (7-24-25 is also a Pythagorean triple).

   </details>

13. **If x : y = 5 : 3, then (8x − 5y) : (8x + 5y) = ?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 3:12  
   (b) 8:12  
   (c) 5:11  
   (d) 5:15

   answer: c — 5:11  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 5:11.** Put x = 5 and y = 3 (the ratio numbers) straight into the expressions.

   **Step-by-step working:**
   - 8x − 5y = 8 × 5 − 5 × 3 = 40 − 15 = 25.
   - 8x + 5y = 8 × 5 + 5 × 3 = 40 + 15 = 55.
   - Ratio = 25 : 55. Divide both by 5 → **5 : 11**.

   **Why the other options are wrong:**
   - (a) 3:12 = 1:4, (b) 8:12 = 2:3 and (d) 5:15 = 1:3 — none equals 25:55.

   **Remember for the exam:**
   - If x : y = a : b, write x = ak, y = bk; in any expression where every term has the same power, k cancels, so you can simply use x = a, y = b.
   - Always reduce the final ratio by the H.C.F. (here 5).

   </details>

## Speed, Time & Distance (13)

1. **ঘণ্টায় ৬০ কিলোমিটার বেগে ১০০ মিটার দীর্ঘ একটি ট্রেন ৩০০ মিটার দীর্ঘ একটি প্ল্যাটফর্ম অতিক্রম করতে কত সময় লাগবে?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ২৪ সেকেন্ড  
   খ) ২৬ সেকেন্ড  
   গ) ২৮ সেকেন্ড  
   ঘ) ৩০ সেকেন্ড

   answer: ক — ২৪ সেকেন্ড  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: ক — ২৪ সেকেন্ড (24 seconds).** To cross a platform, the train must cover its own length plus the platform length.

   **Step-by-step working:**
   - Distance to cover = train length + platform length = 100 m + 300 m = 400 m.
   - Speed = 60 km/h. To change km/h into m/s, multiply by 5/18: 60 × 5/18 = 50/3 m/s (about 16.67 m/s).
   - Time = distance ÷ speed = 400 ÷ (50/3) = 400 × 3/50 = **24 seconds**.

   **Why the other options are wrong:**
   - খ ২৬, গ ২৮ and ঘ ৩০ seconds would need a slower train or a longer distance. For example, 30 s would mean a speed of 400/30 ≈ 13.3 m/s = 48 km/h.
   - If you forget the train's own length (use only 300 m), you get 18 s — also not an option, but a common trap.

   **Remember for the exam:**

   | Train passes… | Distance to cover |
   |---|---|
   | A pole, a man, a signal post | Length of the train |
   | A platform, bridge or tunnel | Train length + platform length |
   | Another train | Sum of both train lengths |

   - km/h → m/s: × 5/18. m/s → km/h: × 18/5.
   - Same direction: relative speed = difference. Opposite direction: relative speed = sum.

   </details>

2. **Two trains travel in the same direction at 72 km/h and 54 km/h. The faster train passes a person sitting in the slower train in 40 seconds. Find the length of the faster train.** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 200 m  
   B) 150 m  
   C) 180 m  
   D) 250 m

   answer: A — 200 m  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 200 m.** The person sits in the slower train, so the faster train passes him at the **relative speed** (the difference of the speeds, since both go the same way). The distance covered is only the length of the faster train.

   **Step-by-step working:**
   - Relative speed = 72 − 54 = 18 km/h (same direction → subtract).
   - In m/s: 18 × 5/18 = 5 m/s.
   - The faster train must move its own full length past the person (a person is treated as a point).
   - Length = speed × time = 5 × 40 = **200 m**.

   **Why the other options are wrong:**
   - B) 150 m → would need 30 s. C) 180 m → 36 s. D) 250 m → 50 s. None matches 40 s at 5 m/s.
   - If you wrongly add the speeds (126 km/h = 35 m/s), you get 1400 m — not an option, a common trap.

   **Remember for the exam:**
   - Same direction → relative speed = u − v; opposite direction → u + v.
   - Passing a person / pole → distance = length of the moving train only.
   - Passing a whole train → distance = sum of both lengths.
   - 18 km/h = 5 m/s and 36 km/h = 10 m/s — handy pairs to remember.

   </details>

3. **A trawler on the Meghna River covers 72 km downstream in 4 hours and 48 km upstream in 6 hours. What is its speed in still water?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780]*  
   (a) 10 km/h  
   (b) 12 km/h  
   (c) 15 km/h  
   (d) 13 km/h

   answer: d — 13 km/h  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 13 km/h.** Find the downstream and upstream speeds, then take their average to get the boat's speed in still water.

   **Step-by-step working:**
   - Downstream speed (with the current) = 72 ÷ 4 = 18 km/h.
   - Upstream speed (against the current) = 48 ÷ 6 = 8 km/h.
   - Speed in still water = (18 + 8) ÷ 2 = **13 km/h**.
   - Speed of the current = (18 − 8) ÷ 2 = 5 km/h.

   **Why it works:** Downstream, the current helps: D = B + S. Upstream, it slows the boat: U = B − S. Adding the two gives D + U = 2B, so B = (D + U)/2.

   **Why the other options are wrong:**
   - (a) 10 km/h, (b) 12 km/h and (c) 15 km/h do not equal (18 + 8)/2.
   - The current's speed (5 km/h) is a common trap value; it is not the boat's speed.

   **Remember for the exam:**
   - B (still water) = (Downstream + Upstream)/2.
   - S (stream) = (Downstream − Upstream)/2.
   - Downstream = B + S; Upstream = B − S.

   </details>

4. **A boat can travel 60 km downstream in 5 hours and 42 km upstream in 6 hours. Find the speed of the boat in still?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 5.2 km/h  
   (b) 2.9 km/h  
   (c) 9.5 km/h  
   (d) 2.5 km

   answer: c — 9.5 km/h  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 9.5 km/h.** Work out the two speeds, then average them.

   **Step-by-step working:**
   - Downstream speed = 60 ÷ 5 = 12 km/h.
   - Upstream speed = 42 ÷ 6 = 7 km/h.
   - Boat in still water = (12 + 7) ÷ 2 = **9.5 km/h**.
   - Stream speed = (12 − 7) ÷ 2 = 2.5 km/h.

   **Why the other options are wrong:**
   - (a) 5.2 km/h and (b) 2.9 km/h — no rule gives these values.
   - (d) 2.5 km is the speed of the **stream** (and is even written in the wrong unit, km instead of km/h). It is a trap option.

   **Remember for the exam:**
   - B = (D + U)/2 (boat), S = (D − U)/2 (stream).
   - Speed = distance ÷ time for each leg separately — never average the distances or the times.
   - If an option equals (D − U)/2, it is the stream's speed, not the boat's.

   </details>

5. **Between 7 and 8 o'clock, at what time will the hour and minute hands lie on the same straight line but point in opposite directions?** *[BPDB Assistant Engineer CSE 09-10-2026]*  
   ক. 7 hours 5 minutes 27 seconds  
   খ. 7 hours 10 minutes 55 seconds  
   গ. 7 hours 16 minutes 22 seconds  
   ঘ. 7 hours 21 minutes 49 seconds

   answer: ক — 7 hours 5 minutes 27 seconds  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: ক — 7 hours 5 minutes 27 seconds** (more exactly, $5\frac{5}{11}$ minutes past 7). The hands point in opposite directions when they are 180° apart.

   **Step-by-step working:**
   - Minute hand moves 6° per minute; hour hand moves 0.5° per minute. So the minute hand gains 5.5° (= 11/2°) per minute.
   - At exactly 7:00 the hour hand is at 7 × 30° = 210°, and the minute hand is at 0°. The gap is 210°.
   - We need a gap of 180°, so the minute hand must gain 210° − 180° = 30°.
   - Time = 30 ÷ (11/2) = 60/11 = $5\frac{5}{11}$ minutes.
   - $\frac{5}{11}$ minute = 5/11 × 60 ≈ 27.3 seconds. So the time is about **7:05:27**.

   **Why the other options are wrong:**
   - খ 7:10:55 ($10\frac{10}{11}$ min) gives a gap of 150°, not 180°.
   - গ 7:16:22 ($16\frac{4}{11}$ min) gives a gap of 120°.
   - ঘ 7:21:49 ($21\frac{9}{11}$ min) gives a gap of 90° — the hands are at right angles.

   **Remember for the exam:**
   - Angle between hands at H:M = |30H − 5.5M| degrees.
   - Hands coincide once in every $65\frac{5}{11}$ minutes; 11 times in 12 hours, 22 times a day.
   - Opposite (180°): 11 times in 12 hours, 22 times a day. Right angle (90°): 22 times in 12 hours, 44 times a day.
   - Minutes gained per minute = 11/12 of a minute space (that is, 5.5°).

   </details>

6. **A man walking at a speed of 5 km/hr crosses a bridge in 15 minutes. What is the length of the bridge?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 800]*  
   (a) 1000 meters  
   (b) 1250 meters  
   (c) 1500 meters  
   (d) 1750 meters

   answer: b — 1250 meters  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 1250 meters.** Distance = speed × time. Change the time into hours (or the speed into metres per minute) first.

   **Step-by-step working:**
   - Speed = 5 km/h = 5000 m per 60 minutes.
   - Time = 15 minutes = 15/60 hour = 1/4 hour.
   - Length of bridge = 5 km × 1/4 = 1.25 km = **1250 m**.
   - Another way: 5000 ÷ 60 = 83.33 m per minute; × 15 = 1250 m.

   **Why the other options are wrong:**
   - (a) 1000 m → would take 12 minutes.
   - (c) 1500 m → would take 18 minutes.
   - (d) 1750 m → would take 21 minutes.

   **Remember for the exam:**
   - Distance = Speed × Time; always put both in matching units (km and hours, or m and seconds).
   - 15 min = 1/4 h, 20 min = 1/3 h, 45 min = 3/4 h.
   - A man is a point, so the distance is just the bridge length (for a train, add the train's length).

   </details>

7. **A boat goes 24 km upstream and 28 km downstream in 6 hours. It goes 30 km upstream and 21 km downstream in 6 hours. What is the speed of the boat in still water?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) 5 km/h  
   (b) 4 km/h  
   (c) 8 km/h  
   (d) 6 km/h

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options, as the question is printed.** With both trips taking 6 hours, the boat's speed in still water works out to $8\frac{2}{3}$ km/h, which is not listed. The well-known source problem says the second trip takes **6½ hours**, and then the answer is **10 km/h** — also not listed.

   **Step-by-step working (as printed):**
   - Let x = 1/(upstream speed) and y = 1/(downstream speed). Time = distance ÷ speed, so:
     - 24x + 28y = 6 … (i)
     - 30x + 21y = 6 … (ii)
   - (i) × 3: 72x + 84y = 18. (ii) × 4: 120x + 84y = 24. Subtract: 48x = 6 → x = 1/8.
   - Upstream speed = 8 km/h. From (i): 3 + 28y = 6 → y = 3/28 → downstream speed = 28/3 ≈ 9.33 km/h.
   - Boat in still water = (8 + 9.33)/2 = 26/3 ≈ **8.67 km/h**; stream = 0.67 km/h.

   **The original textbook version (second trip 6½ h):**
   - 24x + 28y = 6 and 30x + 21y = 6.5 → x = 1/6, y = 1/14.
   - Upstream = 6 km/h, downstream = 14 km/h → boat = **10 km/h**, stream = 4 km/h.

   **Why the printed options do not fit:**
   - (c) 8 km/h is the *upstream* speed in the printed version, not the still-water speed.
   - (b) 4 km/h and (d) 6 km/h are the stream speed and upstream speed of the 6½-hour version.
   - (a) 5 km/h fits neither version.

   **Remember for the exam:**
   - When two trips each mix upstream and downstream distances, use x = 1/U and y = 1/D to make the equations linear.
   - Then B = (U + D)/2 and S = (D − U)/2.
   - Read the options carefully: exam setters often list U, D or S as traps.

   </details>

8. **সান্দ্রতা (Viscosity) কী?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 46]]*  
   ক. তরলের প্রবাহের মসৃণতা  
   খ. তরলের প্রবাহের আপেক্ষিক গতি  
   গ. তরলের প্রবাহে বাধা দেওয়ার ধর্ম  
   ঘ. সবকটি

**একজন ব্যক্তি ১০ ঘণ্টায় একটি যাত্রা সম্পন্ন করেন। তিনি যাত্রার প্রথম অর্ধেক ২১ কি.মি./ঘণ্টা গতিতে এবং দ্বিতীয় অর্ধেক ২৪ কিমি./ঘণ্টা গতিতে অতিক্রম করেন। সম্পূর্ণ যাত্রার দৈর্ঘ্য কত কিমি?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 47]]*
   ক. ২২০ কি.মি.
   খ. ২২৪ কি.মি.
   গ. ২৩০ কি.মি.
   ঘ. ২৩৪ কি.মি.
   answer: খ — ২২৪ কি.মি.

   <details>
   <summary><b>Explanation</b></summary>

   ধরি মোট দূরত্ব D। (D/২)/২১ + (D/২)/২৪ = ১০ => D/৪২ + D/৪৮ = ১০ => D = ২২৪ কি.মি.।

   </details>

   answer: গ — তরলের প্রবাহে বাধা দেওয়ার ধর্ম  

   <details>
   <summary><b>Explanation</b></summary>

   **This block holds two questions.** The answer line above belongs to the first one (viscosity); the second one (the journey) is answered below.

   **Question 1 — Correct answer: গ "তরলের প্রবাহে বাধা দেওয়ার ধর্ম" (the property of a fluid that resists flow).** *Viscosity* is the internal friction of a fluid: it is the resistance that one layer of fluid gives when another layer slides over it. Honey has high viscosity and flows slowly; water has low viscosity and flows easily.
   - ক "smoothness of flow" — describes how a fluid flows, not the property that resists flow.
   - খ "relative speed of flow" — viscosity opposes the relative motion of layers; it is not the speed itself.
   - ঘ "all of these" — wrong, because ক and খ are wrong.

   **Question 2 — Correct answer: খ "২২৪ কি.মি." (224 km).**
   - Let the full distance be D. Each half is D/2.
   - Time = (D/2)/21 + (D/2)/24 = D/42 + D/48 = 10.
   - LCM of 42 and 48 is 336: 8D/336 + 7D/336 = 15D/336 = 10 → D = 3360/15 = **224 km**.
   - Check: 112/21 + 112/24 = 5.33 + 4.67 = 10 h ✓.

   **Remember for the exam:**
   - Viscosity falls when a liquid is heated (hot oil flows faster); for gases it rises with temperature. SI unit: pascal-second (Pa·s); CGS unit: poise.
   - Equal *distances* at speeds u and v → average speed = 2uv/(u + v) (here 2 × 21 × 24 / 45 = 22.4 km/h, and 22.4 × 10 = 224 km).
   - Equal *times* at speeds u and v → average speed = (u + v)/2.

   </details>

9. **Considering computer memory speed, which one is correct order from highest to lowest?[ কম্পিউটার মেমোরির গতির দিক থেকে (speed) সর্বোচ্চ থেকে সর্বনিম্ন কোন ক্রমটি সঠিক? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 499]]*  
   (a) RAM > Cache > SSD > HDD  
   (b) Cache > RAM > SSD > HDD  
   (c) RAM > SSD > Cache > HDD  
   (d) Cache > RAM > HDD > SSD

   answer: b — Cache > RAM > SSD > HDD  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Cache > RAM > SSD > HDD.** Memory gets slower (but larger and cheaper per bit) as you move away from the CPU: cache, then main memory (RAM), then the SSD, then the mechanical hard disk.

   ![Memory hierarchy pyramid: CPU registers at the top, then cache (SRAM), main memory (DRAM), magnetic disk, optical disk and magnetic tape; cost per bit rises upward, capacity and access time rise downward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy — speed and cost rise toward the top, capacity toward the bottom. Source: GeeksforGeeks.*

   **Why it is right:**
   - **Cache** is SRAM built inside or right next to the CPU — a few nanoseconds per access.
   - **RAM** (main memory) is DRAM on the motherboard — tens of nanoseconds.
   - **SSD** uses flash memory with no moving parts — microseconds.
   - **HDD** must spin a disk and move a head — milliseconds, the slowest of the four.

   **Why the other options are wrong:**
   - (a) puts RAM above cache — cache is always faster than RAM.
   - (c) puts the SSD above cache — storage is never faster than cache.
   - (d) puts the HDD above the SSD — the SSD is much faster because it has no moving parts.

   **Remember for the exam:**
   - Full order (fastest → slowest): Registers > Cache (L1 > L2 > L3) > RAM > SSD > HDD > Optical disk > Magnetic tape.
   - Going down the hierarchy: capacity ↑, access time ↑, cost per bit ↓.
   - Registers, cache and RAM are volatile; SSD, HDD, optical and tape are non-volatile.

   </details>

10. **In a class definition with 10 methods, to make the class maximally cohesive number of connections required among the methods are—[ ১০টি মেথড বিশিষ্ট একটি ক্লাস সংজ্ঞায়, ক্লাসটিকে সর্বোচ্চ সংগতিপূর্ণ (Maximally Cohesive) করতে মেথডগুলোর মধ্যে কতটি সংযোগ প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 504]]*  
   (a) 90  
   (b) 100  
   (c) 10  
   (d) 45

   answer: d — 45  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 45.** A class is *maximally cohesive* when every method is connected to every other method, and with 10 methods that means $\frac{10 \times 9}{2} = 45$ connections.

   **Why it is right**

   *Cohesion* tells us how closely the parts of one class (its methods) work together. In cohesion metrics such as TCC (Tight Class Cohesion), two methods are "connected" when they use the same attribute (field) of the class. The best possible case is that **every pair** of methods is connected.

   So we only need to count the pairs of methods. A connection between method A and method B is the same as one between B and A, so order does not matter. That is a combination:

   - Number of pairs $= \binom{n}{2} = \frac{n(n-1)}{2}$
   - For $n = 10$: $\frac{10 \times 9}{2} = \frac{90}{2} = 45$

   **Why the other options are wrong**

   - (a) 90 — this is $n(n-1)$; it counts A→B and B→A separately, so every pair is counted twice.
   - (b) 100 — this is $n^2$; it also pairs each method with itself.
   - (c) 10 — this is just the number of methods, not the number of pairs.

   **Remember for the exam**

   | Thing to count among n items | Formula | n = 10 |
   |---|---|---|
   | Connections / pairs / handshakes | n(n−1)/2 | 45 |
   | Ordered pairs (directed links) | n(n−1) | 90 |
   | Lines through n points (no 3 in a line) | n(n−1)/2 | 45 |
   | Edges in a complete graph Kn | n(n−1)/2 | 45 |

   - TCC = (directly connected method pairs) ÷ n(n−1)/2. TCC = 1 means the class is maximally cohesive.
   - Good design aims for **high cohesion and low coupling**.

   </details>

11. **a) নিম্নোক্ত মেমোরিগুলোকে গতির দ্রুততার ভিত্তিতে ক্রমানুসারে সাজিয়ে লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Register > Cache > RAM (main memory) > SSD > HDD (magnetic disk) > Magnetic tape**, from fastest to slowest. The closer a memory sits to the CPU, the faster it is.

   **Why it is right**

   Computers arrange memory as a *memory hierarchy* — a pyramid of levels. The top levels are very fast but small and costly per bit. The bottom levels are slow but huge and cheap.

   - **Registers** — tiny storage cells inside the CPU itself. Fastest of all.
   - **Cache** — small, fast SRAM (static RAM) between the CPU and RAM. It keeps recently used data close to the CPU.
   - **RAM (main memory)** — DRAM (dynamic RAM) that holds running programs. Volatile: it loses data when power goes off.
   - **SSD** (solid-state drive) — flash storage with no moving parts, so it is much faster than a hard disk.
   - **HDD** (hard disk drive) — a spinning magnetic disk. The read/write head must move, so it is slower.
   - **Magnetic tape** — data is read in order (sequential access), so it is the slowest. Used for backup and archives.

   ![Memory hierarchy pyramid: CPU registers at the top, then cache, main memory, magnetic disk, optical disk and magnetic tape at the bottom, with cost per bit rising upward and capacity and access time rising downward](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy design. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Going DOWN the pyramid | Changes |
   |---|---|
   | Speed | decreases |
   | Access time | increases |
   | Capacity | increases |
   | Cost per bit | decreases |

   - Fastest memory: **register**. Slowest: **magnetic tape**.
   - Cache is made of SRAM; main memory is made of DRAM.
   - Registers, cache and RAM are volatile; SSD, HDD and tape are non-volatile.
   - Levels: L1 cache is faster and smaller than L2, which is faster than L3.

   </details>

12. **When the speed is increased by 4 km per hour, it takes 4 hours less to cover a distance of 32 km. Find the previous speed.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 8 km/h  
   (b) 4 km/h  
   (c) 12 km/h  
   (d) 2 km/h

   answer: b — 4 km/h  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 4 km/h.** At 4 km/h the 32 km trip takes 8 hours; at 4 + 4 = 8 km/h it takes 4 hours, which is exactly 4 hours less.

   **Working**

   Basic rule: $\text{Time} = \frac{\text{Distance}}{\text{Speed}}$.

   Let the old (previous) speed be $v$ km/h. The new speed is $v + 4$ km/h.

   - Old time $= \frac{32}{v}$, new time $= \frac{32}{v+4}$
   - Old time − new time = 4 hours

   $\frac{32}{v} - \frac{32}{v+4} = 4$

   Step 1: Combine the left side: $\frac{32(v+4) - 32v}{v(v+4)} = \frac{128}{v(v+4)}$.

   Step 2: So $\frac{128}{v(v+4)} = 4$, which gives $v(v+4) = 32$.

   Step 3: $v^2 + 4v - 32 = 0 \Rightarrow (v+8)(v-4) = 0$.

   Step 4: Speed cannot be negative, so $v = 4$ km/h.

   Check: 32 ÷ 4 = 8 h and 32 ÷ 8 = 4 h. Difference = 4 h ✓

   **Why the other options are wrong**

   - (a) 8 km/h: 32/8 = 4 h, 32/12 ≈ 2.67 h — difference only 1.33 h.
   - (c) 12 km/h: 32/12 − 32/16 ≈ 0.67 h.
   - (d) 2 km/h: 32/2 − 32/6 ≈ 10.67 h.

   **Remember for the exam**

   - Fastest MCQ trick: **test the options**. Put each option into "old time − new time" and pick the one that gives the stated difference.
   - Speed ↑ → time ↓ (they are inversely proportional when distance is fixed).
   - Equation pattern: $\frac{D}{v} - \frac{D}{v+k} = t$ simplifies to $v(v+k) = \frac{Dk}{t}$. Here $\frac{32 \times 4}{4} = 32$.
   - km/h → m/s: multiply by 5/18; m/s → km/h: multiply by 18/5.

   </details>

13. **150 মিটার দীর্ঘ একটি ট্রেন 450 মিটার দীর্ঘ প্লাটফর্ম 40 সেকেন্ডে অতিক্রম করে। ট্রেনটির গতিবেগ ঘন্টায় কত কিলোমিটার?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 961]*  
   (a) 25  
   (b) 54  
   (c) 45  
   (d) 75

   answer: b — 54  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 54 km/h.** To cross a platform, the train must cover its own length plus the platform's length: (150 + 450) m in 40 s = 15 m/s = 54 km/h.

   **Working**

   A train has length. It has "crossed" the platform only when its **last coach** leaves the far end. So the front of the train travels:

   - Distance = train length + platform length = 150 + 450 = 600 m
   - Time = 40 s
   - Speed = 600 ÷ 40 = 15 m/s

   Convert to km/h by multiplying by 18/5:

   $15 \times \frac{18}{5} = 54$ km/h

   **Why the other options are wrong**

   - (a) 25 — no correct step gives this.
   - (c) 45 — no correct step gives this. Using only the platform length (450 ÷ 40 × 18/5 = 40.5) is the classic mistake, and it is also wrong.
   - (d) 75 — not reachable from the given numbers.

   **Remember for the exam**

   | Train crosses… | Distance to cover |
   |---|---|
   | a pole, a man, a tree, a signal post | train length only |
   | a platform, a bridge, a tunnel | train length + object length |
   | another train (opposite direction) | sum of both lengths, at speed₁ + speed₂ |
   | another train (same direction) | sum of both lengths, at speed₁ − speed₂ |

   - km/h → m/s: × 5/18 (e.g. 36 km/h = 10 m/s, 54 km/h = 15 m/s, 72 km/h = 20 m/s).
   - m/s → km/h: × 18/5.

   </details>

## Average & Age Problems (12)

1. **বাবার বয়স কন্যার বয়সের চারগুণ। পাঁচ বছর পূর্বে বাবার বয়স কন্যার বয়সের সাতগুণ হলে কন্যার বর্তমান বয়স কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ১৮  
   খ) ১৪  
   গ) ১২  
   ঘ) ১০

   answer: ঘ — ১০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 10 years.** If the daughter is 10, the father is 40. Five years ago they were 5 and 35, and 35 = 7 × 5 ✓.

   **Working**

   Let the daughter's present age be $x$. The father is four times as old, so he is $4x$.

   Five years ago, **both** were 5 years younger:

   - Daughter: $x - 5$
   - Father: $4x - 5$

   At that time the father was seven times the daughter:

   $4x - 5 = 7(x - 5)$

   Step 1: $4x - 5 = 7x - 35$

   Step 2: $35 - 5 = 7x - 4x \Rightarrow 30 = 3x$

   Step 3: $x = 10$

   **Why the other options are wrong**

   - (ক) 18: father 72; five years ago 13 and 67 — 67 is not 7 × 13.
   - (খ) 14: father 56; five years ago 9 and 51 — not 7 times.
   - (গ) 12: father 48; five years ago 7 and 43 — not 7 times.

   **Remember for the exam**

   - Present age $x$ → $n$ years ago $x - n$, after $n$ years $x + n$.
   - Always shift **both** people's ages by the same number of years.
   - The age **difference** never changes (here 40 − 10 = 30 now and 35 − 5 = 30 then).
   - Quick check in an MCQ: plug each option back into both conditions.

   </details>

2. **A father is three times as old as his son. After 12 years, he will be twice as old as his son. What is the son's present age?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 780], [Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 10 years  
   (b) 12 years  
   (c) 14 years  
   (d) 16 years

   answer: b — 12 years  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 12 years.** The son is 12 and the father is 36; after 12 years they will be 24 and 48, and 48 = 2 × 24 ✓.

   **Working**

   Let the son's present age be $s$. The father is three times as old, so he is $3s$.

   After 12 years:

   - Son: $s + 12$
   - Father: $3s + 12$

   Then the father will be twice the son:

   $3s + 12 = 2(s + 12)$

   Step 1: $3s + 12 = 2s + 24$

   Step 2: $s = 12$

   **Why the other options are wrong**

   - (a) 10: ages 10 and 30 → after 12 years 22 and 42; 42 ≠ 44.
   - (c) 14: ages 14 and 42 → 26 and 54; 54 ≠ 52.
   - (d) 16: ages 16 and 48 → 28 and 60; 60 ≠ 56.

   **Remember for the exam**

   - Age difference is fixed: father − son = 3s − s = 2s. When the father becomes twice the son, the son's age equals that difference. So son then = 2s = 24, which means 24 − 12 = 12 now — a one-line shortcut.
   - Ratio form: if present ratio is a : b, write ages as $ak$ and $bk$, then shift both by the same years.

   </details>

3. **The average of six numbers is 30. The average of the first four numbers is 25, and the average of the last three numbers is 35. What is the fourth number?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) 23  
   (b) 24  
   (c) 25  
   (d) 26

   answer: c — 25  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 25.** The first four and the last three together cover seven places, but there are only six numbers — so the 4th number is counted twice: 100 + 105 − 180 = 25.

   **Working**

   Key rule: **Sum = Average × Count.**

   - All six numbers: 6 × 30 = 180
   - First four (1st, 2nd, 3rd, 4th): 4 × 25 = 100
   - Last three (4th, 5th, 6th): 3 × 35 = 105

   The two groups overlap only at the 4th number. Adding the groups gives the full total **plus the 4th number once more**:

   100 + 105 = 180 + (4th number)

   4th number = 205 − 180 = **25**

   **Why the other options are wrong**

   - (a) 23, (b) 24, (d) 26 — each would make the group sums 100 + 105 differ from 180 by something other than 205 − 180 = 25, so they do not fit the data.

   **Remember for the exam**

   - Average = Sum ÷ Count, so Sum = Average × Count.
   - Overlap problems: **common item = (sum of group A + sum of group B) − total sum**.
   - The same idea works for "first 4 days and last 4 days of a week" (the 4th day is common).
   - Average of consecutive integers = the middle number (or the mean of the first and last).

   </details>

4. **The present ages of a father and son are in the ratio of 4:1. After 5 years, their ages will be in the ratio of 3:1. What is the present age of the son?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 800]*  
   (a) 10 years  
   (b) 12 years  
   (c) 15 years  
   (d) 20 years

   answer: a — 10 years  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 10 years.** If the son is 10 and the father 40 (ratio 4 : 1), after 5 years they are 15 and 45, a ratio of 3 : 1 ✓.

   **Working**

   Present ratio 4 : 1, so let the son be $x$ and the father $4x$.

   After 5 years:

   - Son: $x + 5$
   - Father: $4x + 5$

   New ratio 3 : 1 means father = 3 × son:

   $4x + 5 = 3(x + 5)$

   Step 1: $4x + 5 = 3x + 15$

   Step 2: $x = 10$

   So the son is 10 years old and the father is 40.

   **Why the other options are wrong**

   - (b) 12: ages 12 and 48 → 17 and 53; 53 ÷ 17 is not 3.
   - (c) 15: ages 15 and 60 → 20 and 65; ratio 3.25.
   - (d) 20: ages 20 and 80 → 25 and 85; ratio 3.4.

   **Remember for the exam**

   - Ratio a : b → take ages $ak$ and $bk$, then add or subtract the same years to both.
   - Cross-multiply the new ratio: $\frac{4x+5}{x+5} = \frac{3}{1}$.
   - Fixed difference trick: difference = 3x = 30 now, and it stays 30. When the ratio is 3 : 1 the difference is 2 parts, so 1 part = 15 = son's age after 5 years → son now 10.

   </details>

5. **The father's age is 36 and the son's age is 16. How many years ago was the father's age three times the son's age?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) 6 years ago  
   (b) 36 years ago  
   (c) 12 years ago  
   (d) 4 years ago

   answer: a — 6 years ago  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 6 years ago.** Six years ago the father was 30 and the son was 10, and 30 = 3 × 10 ✓.

   **Working**

   Let the answer be $x$ years ago. Then:

   - Father: $36 - x$
   - Son: $16 - x$

   The father was three times the son:

   $36 - x = 3(16 - x)$

   Step 1: $36 - x = 48 - 3x$

   Step 2: $2x = 12$

   Step 3: $x = 6$

   **Why the other options are wrong**

   - (b) 36 years ago: the son was not even born (16 − 36 is negative).
   - (c) 12 years ago: ages 24 and 4 — that is 6 times, not 3 times.
   - (d) 4 years ago: ages 32 and 12 — not 3 times.

   **Remember for the exam**

   - Difference trick: the age gap is always 36 − 16 = 20 years. When the father is 3 times the son, the gap is 2 "parts", so 1 part = 10 = son's age then. Son was 10 → that was 16 − 10 = 6 years ago.
   - "$x$ years ago" → subtract $x$ from both; "after $x$ years" → add $x$ to both.

   </details>

6. **The average temperature for the first 4-days of a week is 40.2° C and that of the last 4-days is 41.3° C. If the average temperature for the whole week is 40.6° C, then temperature on the fourth day is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) 38.5°C  
   (b) 41.8°C  
   (c) 41.3°C  
   (d) 40.8°

   answer: b — 41.8°C  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 41.8°C.** The first 4 days and the last 4 days together count 8 days, but a week has 7 — so the 4th day is counted twice: (160.8 + 165.2) − 284.2 = 41.8°C.

   **Working**

   Use **Sum = Average × Count**.

   - First 4 days (day 1–4): 4 × 40.2 = 160.8
   - Last 4 days (day 4–7): 4 × 41.3 = 165.2
   - Whole week (7 days): 7 × 40.6 = 284.2

   Day 4 is in both groups, so:

   160.8 + 165.2 = 284.2 + (day 4)

   326.0 = 284.2 + (day 4)

   Day 4 = 326.0 − 284.2 = **41.8°C**

   **Why the other options are wrong**

   - (a) 38.5°C, (c) 41.3°C, (d) 40.8°C — none of them makes the two 4-day sums add up to the weekly sum plus the common day; only 41.8 does.
   - (c) 41.3 is the average of the last 4 days, a common trap.

   **Remember for the exam**

   - Common item = (sum of first group + sum of second group) − total.
   - 7-day week split as "first 4 + last 4" → the **4th day** is common.
   - "First 6 + last 6" of 11 numbers → the **6th number** is common.
   - Always turn averages into sums before adding or subtracting.

   </details>

7. **M is older than N but younger than O. If m, n and o are the ages of M, N and O respectively, then which of the following is true?** *[Combined Bank Officer (IT) 04.10.2024 compact it 11 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 892]*  
   (a) n<m<o  
   (b) m<n<o  
   (c) o<n<m  
   (d) o<m<n

   answer: a — n<m<o  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) n < m < o.** M is older than N, so n < m. M is younger than O, so m < o. Joining them: n < m < o.

   **Working**

   Turn each sentence into an inequality, where a bigger number means older:

   - "M is older than N" → $m > n$, i.e. $n < m$
   - "M is younger than O" → $m < o$

   Put them in one chain: $n < m < o$. So N is the youngest, M is in the middle and O is the oldest.

   **Why the other options are wrong**

   - (b) m < n < o says M is younger than N — the opposite of the question.
   - (c) o < n < m says O is the youngest — but O is older than M.
   - (d) o < m < n reverses both facts.

   **Remember for the exam**

   - "A is older than B" → a > b. "A is younger than B" → a < b.
   - Combine two inequalities through the common person (here M) to make a chain.
   - In ordering questions, write the youngest on the left and the oldest on the right, then match the option.

   </details>

8. **মাতা ও তিন পুত্রের বয়সের গড় অপেক্ষা পিতা ও তিন পুত্রের বয়সের গড় ২.৫ বছর বেশি। পিতার বয়স ৫০ বছর হলে মাতার বয়স কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ৪৫ বছর  
   খ. ৪০ বছর  
   গ. ৩৫ বছর  
   ঘ. ৩০ বছর

   answer: খ — ৪০ বছর  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 40 years.** Both groups have the same three sons and the same size (4 people). So a 2.5-year gap in the averages means the father is 2.5 × 4 = 10 years older than the mother: 50 − 10 = 40.

   **Working**

   Let the three sons' total age be $S$ and the mother's age be $M$.

   - Average of mother + 3 sons $= \frac{M + S}{4}$
   - Average of father + 3 sons $= \frac{50 + S}{4}$

   The second is 2.5 more:

   $\frac{50 + S}{4} - \frac{M + S}{4} = 2.5$

   Step 1: The $S$ cancels: $\frac{50 - M}{4} = 2.5$

   Step 2: $50 - M = 10$

   Step 3: $M = 40$

   **Why the other options are wrong**

   - (ক) 45: difference 5 → averages differ by 5/4 = 1.25, not 2.5.
   - (গ) 35: difference 15 → 3.75.
   - (ঘ) 30: difference 20 → 5.

   **Remember for the exam**

   - When one member of a group of $n$ is replaced, **change in average = (new − old) ÷ n**.
   - So: difference of the two people = change in average × group size (here 2.5 × 4 = 10).
   - The same trick solves "a new student replaces one, and the average rises by…" questions.

   </details>

9. **If age is P times then y after 6 years x age is 17 then find the age of y with respect to p.** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 73 (ET: N/A)]*  
   (a) 11p  
   (b) 11p+6  
   (c) P+6  
   (d) P+11  
   **Ans: b**

   answer: b — 11p+6  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 11p + 6** — reading the garbled question as: "y's age is p times x's age. After 6 years, x's age will be 17. Find y's age after 6 years in terms of p."

   **Working**

   The printed sentence is broken, but option (b) and the given key match this reading:

   Step 1: After 6 years x will be 17, so x now = 17 − 6 = **11**.

   Step 2: y is p times x, so y now = **11p**.

   Step 3: After 6 years y will be 11p + 6.

   So y's age (after 6 years), expressed through p, is **11p + 6**.

   If the question only wanted y's **present** age, the answer would be 11p, which is not among the options — that is why (b) fits best.

   **Why the other options are wrong**

   - (a) 11p — this is y's present age; it forgets the "after 6 years" part.
   - (c) p + 6 and (d) p + 11 — these add instead of multiply; "p times" means multiplication.

   **Remember for the exam**

   - Present age = future age − years ahead (17 − 6 = 11).
   - "y is p times x" → $y = p \times x$, never $x + p$.
   - When an age shifts, add the years to the **whole** expression: $11p \to 11p + 6$, not $11(p + 6)$.

   </details>

10. **5 years ago the ration of father's age to son's age was 5:1 and 2 years later father's age will be 3 times his son's age. What is the ration of their present age?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 5:2  
   b. 7:3  
   c. 10:3  
   d. 11:7

   answer: c — 10:3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 10 : 3.** The present ages are 40 and 12, and 40 : 12 = 10 : 3.

   **Working**

   Five years ago the ratio was 5 : 1, so let the ages then be $5x$ (father) and $x$ (son).

   "2 years later" means 2 years after **now**, which is 5 + 2 = 7 years after that past time:

   - Father: $5x + 7$
   - Son: $x + 7$

   Then the father is 3 times the son:

   $5x + 7 = 3(x + 7)$

   Step 1: $5x + 7 = 3x + 21$

   Step 2: $2x = 14 \Rightarrow x = 7$

   Present ages (add 5 years to the past ages):

   - Father: 5 × 7 + 5 = **40**
   - Son: 7 + 5 = **12**

   Ratio 40 : 12 = **10 : 3** (divide both by 4).

   Check: 2 years later they are 42 and 14, and 42 = 3 × 14 ✓

   **Why the other options are wrong**

   - (a) 5 : 2, (b) 7 : 3, (d) 11 : 7 — none of these is 40 : 12 in lowest terms.

   **Remember for the exam**

   - Fix one reference point (here "5 years ago") and measure every other time from it: "now" = +5, "2 years later" = +7.
   - Reduce the final ratio by the HCF (40 and 12 → HCF 4).
   - Always do a final check with both conditions.

   </details>

11. **A mother said to her daughter, "I was as old as you are at present at the time of your birth." If the mother's age is 38 years now, the daughter's age five years back was-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 19  
   (b) 15  
   (c) 14  
   (d) 33

   answer: c — 14  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 14.** The daughter is 19 now (mother 38 = 19 + 19), so five years back she was 14.

   **Working**

   "I was as old as you are now at the time of your birth" means: the mother's age **at the daughter's birth** = the daughter's age **now**.

   Let the daughter's present age be $x$.

   - The daughter was born $x$ years ago.
   - So the mother's age at her birth = $38 - x$.

   Set them equal:

   $38 - x = x \Rightarrow 2x = 38 \Rightarrow x = 19$

   Five years back: 19 − 5 = **14**.

   **Why the other options are wrong**

   - (a) 19 — this is the daughter's **present** age, not her age five years ago.
   - (b) 15 — no correct step gives this.
   - (d) 33 — this is the mother's age five years ago (38 − 5).

   **Remember for the exam**

   - Mother's age at the child's birth = the **age difference** between them, and it never changes.
   - If "difference = child's present age", then the parent is exactly **twice** the child now.
   - Read the last line carefully: "five years back", "after 3 years" — answer the exact time asked.

   </details>

12. **The average of 5 consecutive integers starting with m as the first integer is n. Then n = ?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 971]*  
   (a) 5m  
   (b) m+3  
   (c) m+2  
   (d) nm+2

   answer: c — m+2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) m + 2.** The five numbers are m, m+1, m+2, m+3, m+4; their average is the middle one, m + 2.

   **Working**

   Consecutive integers go up by 1 each time. Starting from $m$:

   $m,\; m+1,\; m+2,\; m+3,\; m+4$

   Sum $= 5m + (0 + 1 + 2 + 3 + 4) = 5m + 10$

   Average $n = \frac{5m + 10}{5} = m + 2$

   Quick check with numbers: m = 3 → 3, 4, 5, 6, 7 → average 25 ÷ 5 = 5 = 3 + 2 ✓

   **Why the other options are wrong**

   - (a) 5m — this is roughly the sum's first part, not the average.
   - (b) m + 3 — this is the 4th number, not the middle one.
   - (d) nm + 2 — this mixes the answer $n$ into its own formula; it makes no sense.

   **Remember for the exam**

   - For numbers in **arithmetic progression** (equal steps), the average = middle term = (first + last) ÷ 2.
   - For an even count (say 6 consecutive integers from m), the average = $m + 2.5$.
   - Average of first n natural numbers = $\frac{n+1}{2}$; of first n odd numbers = $n$; of first n even numbers = $n + 1$.

   </details>

## Time, Work & Distance (11)

1. **A pipe can fill a tank in 4 hours, and another pipe can fill it in 6 hours. How much time will they take to fill the tank together?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) 40 hours  
   (b) 4.5 hours  
   (c) 2.4 hours  
   (d) 5 hours

   answer: c — 2.4 hours  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 2.4 hours.** Together the pipes fill $\frac{1}{4} + \frac{1}{6} = \frac{5}{12}$ of the tank per hour, so the full tank takes $\frac{12}{5} = 2.4$ hours (2 hours 24 minutes).

   **Working**

   If a pipe fills a tank in $n$ hours, it fills $\frac{1}{n}$ of the tank in one hour. Rates of pipes that fill together are **added**.

   - Pipe A: $\frac{1}{4}$ per hour
   - Pipe B: $\frac{1}{6}$ per hour
   - Together: $\frac{1}{4} + \frac{1}{6} = \frac{3 + 2}{12} = \frac{5}{12}$ per hour

   Time $= \frac{1}{5/12} = \frac{12}{5} = 2.4$ hours.

   Shortcut: $\frac{A \times B}{A + B} = \frac{4 \times 6}{4 + 6} = \frac{24}{10} = 2.4$ hours.

   **Why the other options are wrong**

   - (a) 40 hours — far too long; two pipes together must be **faster** than the faster pipe alone (4 h).
   - (b) 4.5 hours and (d) 5 hours — both are slower than one pipe alone, which is impossible.

   **Remember for the exam**

   | Situation | Time |
   |---|---|
   | Two fillers, A and B hours | AB / (A + B) |
   | Filler A, emptier C (A < C) | AC / (C − A) |
   | Three fillers | 1 ÷ (1/A + 1/B + 1/C) |

   - Emptying (outlet) pipes get a **minus** sign.
   - Answer together is always less than the faster pipe's time.

   </details>

2. **একটি বানর তৈলাক্ত বাঁশ বেয়ে ১ মিনিটে ৪ ফুট উঠে, পরের মিনিটে ১ ফুট নামে। এক ক্ষেত্রে ২২ ফুট লম্বা বাঁশের শীর্ষে পৌঁছাতে কত সময় লাগবে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ১৫ মিনিট  
   খ. ১১ মিনিট  
   গ. ১৩ মিনিট  
   ঘ. ১৪ মিনিট

   answer: গ — ১৩ মিনিট  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 13 minutes.** The monkey gains 3 ft net every 2 minutes. After 12 minutes it is at 18 ft, and in the 13th minute it climbs 4 ft and reaches the 22 ft top — it does not slip back after reaching the top.

   **Working**

   One cycle = 2 minutes: climb 4 ft, slip 1 ft → net gain 3 ft.

   The trap is the **last climb**. Once the monkey touches the top, it is done; there is no slip. So first find the height from which one 4 ft climb is enough:

   Step 1: The last climb covers 4 ft, so the monkey must first reach 22 − 4 = 18 ft.

   Step 2: Reaching 18 ft at 3 ft per cycle takes 18 ÷ 3 = 6 cycles = 12 minutes.

   Step 3: In the 13th minute it climbs 4 ft: 18 + 4 = 22 ft — the top.

   Total = 12 + 1 = **13 minutes**.

   | Minute | Height (ft) |
   |---|---|
   | 1 / 2 | 4 / 3 |
   | 3 / 4 | 7 / 6 |
   | 11 / 12 | 19 / 18 |
   | 13 | 22 ✓ top |

   **Why the other options are wrong**

   - (ক) 15 minutes — too long; the monkey already reached 22 ft at minute 13. This kind of answer comes from ignoring the last-climb rule.
   - (খ) 11 minutes — at 11 minutes the monkey is only at 19 ft.
   - (ঘ) 14 minutes — the monkey has already reached the top at minute 13.

   **Remember for the exam**

   - Formula: time = $\frac{H - \text{up}}{\text{up} - \text{down}} \times 2 + 1$ minutes (when each climb and slip take one minute each).
   - Here: $\frac{22 - 4}{4 - 1} \times 2 + 1 = 6 \times 2 + 1 = 13$.
   - The same logic solves "frog in a well" and "snail on a wall" questions.

   </details>

3. **If a man rows at 5km/hr in still water and 3.5 km/hr against the current, find his rate along the current.** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 133 (ET: N/A)]*  
   a) 4 .25 km  
   b) 4.5 km  
   c) 6 km  
   d) 6.5km

   answer: d — 6.5km  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 6.5 km/h.** Upstream speed = boat − stream, so the stream is 5 − 3.5 = 1.5 km/h; downstream speed = 5 + 1.5 = 6.5 km/h.

   **Working**

   Terms:

   - *Still water speed* (B) — the boat's own speed with no current.
   - *Upstream* — rowing **against** the current; the current slows the boat: U = B − S.
   - *Downstream* — rowing **along** the current; the current helps: D = B + S.

   Given B = 5 km/h and U = 3.5 km/h.

   Step 1: S = B − U = 5 − 3.5 = 1.5 km/h

   Step 2: D = B + S = 5 + 1.5 = **6.5 km/h**

   Shortcut: D = 2B − U = 10 − 3.5 = 6.5.

   **Why the other options are wrong**

   - (a) 4.25 — this is the average of 5 and 3.5; it is not a boat-and-stream formula.
   - (b) 4.5 — slower than still water; going with the current must be faster than 5.
   - (c) 6 — would need a 1 km/h stream, but the stream is 1.5 km/h.

   **Remember for the exam**

   | Want | Formula |
   |---|---|
   | Downstream speed | B + S |
   | Upstream speed | B − S |
   | Boat speed in still water | (D + U) / 2 |
   | Stream speed | (D − U) / 2 |

   </details>

4. **It takes 5 hours to fill a container using machine A. The same container can be filled suing Machin B in 10 hours. When the container is full, Machine C can fully empty the container in 20 containers how long will it take for the container to be completely filled?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*  
   a. 1/4 hours  
   b. 4 hours  
   c. 2 hours  
   d. 15 hours

   answer: b — 4 hours  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 4 hours.** Net rate = $\frac{1}{5} + \frac{1}{10} - \frac{1}{20} = \frac{1}{4}$ of the container per hour, so it fills in 4 hours.

   **Working**

   (The printed "in 20 containers" is a typo for "in 20 hours".)

   A machine that fills in $n$ hours does $\frac{1}{n}$ per hour. A machine that **empties** gets a minus sign.

   - A fills: $+\frac{1}{5}$
   - B fills: $+\frac{1}{10}$
   - C empties: $-\frac{1}{20}$

   Net rate $= \frac{4}{20} + \frac{2}{20} - \frac{1}{20} = \frac{5}{20} = \frac{1}{4}$ per hour.

   Time $= 1 \div \frac{1}{4} = 4$ hours.

   Unit (LCM) method: take the container as 20 units. A = 4 units/h, B = 2 units/h, C = −1 unit/h. Net 5 units/h → 20 ÷ 5 = 4 hours.

   **Why the other options are wrong**

   - (a) 1/4 hours — this is the rate (part per hour), not the time.
   - (c) 2 hours — would need a net rate of 1/2; that is more than A and B together.
   - (d) 15 hours — far too slow; even B alone (with C) is faster.

   **Remember for the exam**

   - Fillers add (+), emptiers subtract (−).
   - LCM method: capacity = LCM of all times, efficiency = capacity ÷ time.
   - Time = 1 ÷ (net rate). If the net rate is negative, the tank empties instead.

   </details>

5. **Two trucks 300 km away are travelling towards each other with a constant speed. Truck A is moving at a constant speed of 50 km/h. How long does it take for them to meet?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*  
   a. 5 hours  
   b. 3 hours  
   c. 2.5 hours  
   d. 6 hours

   answer: b — 3 hours  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3 hours** — assuming truck B also runs at 50 km/h, which is what "a constant speed" for both trucks implies. They close the gap at 50 + 50 = 100 km/h, so 300 ÷ 100 = 3 hours.

   **Working**

   When two objects move **towards each other**, the gap shrinks by both speeds at once. This combined speed is the *relative speed*:

   Relative speed = speed of A + speed of B = 50 + 50 = 100 km/h

   Time to meet = gap ÷ relative speed = 300 ÷ 100 = **3 hours**

   Note: the question does not print truck B's speed. The keyed answer only works if both trucks have the same speed (50 km/h).

   **Why the other options are wrong**

   - (a) 5 hours — would need a relative speed of 60 km/h (B at only 10 km/h).
   - (c) 2.5 hours — would need 120 km/h (B at 70 km/h).
   - (d) 6 hours — that is truck A alone covering 300 km (300 ÷ 50), as if B stood still.

   **Remember for the exam**

   | Direction | Relative speed |
   |---|---|
   | Towards each other / opposite | S₁ + S₂ |
   | Same direction (one chasing the other) | S₁ − S₂ |

   - Meeting time = initial gap ÷ relative speed.
   - The same rule gives the crossing time of two trains (gap = sum of their lengths).

   </details>

6. **If 12 men work on a particular task. it takes them 24 days to complete it. On the other hand, 12 women can complete the same task in 12 days. How many days it takes if the 12 men and 12 women cooperated with each other to finish to finish the same task?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 123 (ET: N/A)]*  
   a. 5 days  
   b. 6 days  
   c. 8 days  
   d. 16 days

   answer: c — 8 days  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 8 days.** 12 men do $\frac{1}{24}$ of the task per day and 12 women do $\frac{1}{12}$; together that is $\frac{1}{8}$ per day, so 8 days.

   **Working**

   Treat each team as one unit.

   - 12 men finish in 24 days → rate $\frac{1}{24}$ per day
   - 12 women finish in 12 days → rate $\frac{1}{12}$ per day

   Together: $\frac{1}{24} + \frac{1}{12} = \frac{1}{24} + \frac{2}{24} = \frac{3}{24} = \frac{1}{8}$ per day.

   Time = 8 days.

   Shortcut: $\frac{24 \times 12}{24 + 12} = \frac{288}{36} = 8$ days.

   **Why the other options are wrong**

   - (a) 5 days and (b) 6 days — too fast; that would need a rate of 1/5 or 1/6.
   - (d) 16 days — slower than the women alone (12 days); adding workers cannot make it slower.

   **Remember for the exam**

   - Work in $n$ days → one day's work = $\frac{1}{n}$.
   - Two groups together: $\frac{A \times B}{A + B}$ days.
   - Man-days rule: $M_1 D_1 = M_2 D_2$ (for the same work). Full form: $\frac{M_1 D_1 H_1}{W_1} = \frac{M_2 D_2 H_2}{W_2}$.
   - Here one woman works twice as fast as one man (12 days vs 24 days for the same number).

   </details>

7. **A train 220 m long is moving at 45km/h. The time taken by the train to cross a tunnel 260m long. Is** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 25 sec  
   b. 35 sec  
   c. 38 sec  
   d. 40 sec

   answer: c — 38 sec  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 38 sec.** The train must cover 220 + 260 = 480 m at 45 km/h = 12.5 m/s, which takes 480 ÷ 12.5 = 38.4 s — about 38 seconds.

   **Working**

   Step 1: Distance. To pass fully through the tunnel, the train's tail must leave the tunnel, so it covers its own length plus the tunnel's length:

   220 + 260 = 480 m

   Step 2: Speed in m/s:

   $45 \times \frac{5}{18} = 12.5$ m/s

   Step 3: Time:

   $\frac{480}{12.5} = 38.4$ s ≈ **38 s**

   **Why the other options are wrong**

   - (a) 25 sec — not reachable from the numbers.
   - (b) 35 sec — would need a 437.5 m distance.
   - (d) 40 sec — would need 500 m, or a speed of 12 m/s; it is close but not the exact value.

   **Remember for the exam**

   - Pole / man / signal: distance = train length.
   - Platform / bridge / tunnel: distance = train length + its length.
   - km/h → m/s: × 5/18 (45 → 12.5, 54 → 15, 72 → 20, 90 → 25).
   - If the exact answer is not printed, pick the nearest option (here 38.4 → 38).

   </details>

8. **A floor with dimension of 20 feet to 35 feet is needed to be tiled. Two workers can tile that floor in 2 hours and 30 minutes. If they are joined by three other workers of similar ability. How many hours will it take to tile the floor?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 118 (ET: N/A)]*  
   a) 1 hr  
   b) 1.25 hr  
   c) 1.5 hr  
   d) 1.75 hr

   answer: a — 1 hr  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1 hr.** Two workers taking 2.5 hours means the job is 2 × 2.5 = 5 worker-hours. With 2 + 3 = 5 workers, it takes 5 ÷ 5 = 1 hour.

   **Working**

   A *worker-hour* is the work one worker does in one hour. The total work stays the same, so:

   Step 1: Total work = 2 workers × 2.5 hours = 5 worker-hours.

   Step 2: New team = 2 + 3 = 5 workers of the same ability.

   Step 3: Time = 5 worker-hours ÷ 5 workers = **1 hour**.

   The floor size (20 ft × 35 ft) does not matter, because the job is the same in both cases.

   **Why the other options are wrong**

   - (b) 1.25 hr — that would be 4 workers (5 ÷ 4).
   - (c) 1.5 hr — no correct step gives this.
   - (d) 1.75 hr — slower; more workers must finish sooner.

   **Remember for the exam**

   - Same work → $M_1 \times T_1 = M_2 \times T_2$ (workers × time stays constant).
   - More workers → less time (inverse proportion).
   - Convert minutes to hours first: 2 hours 30 minutes = 2.5 hours.
   - Extra data (like the floor size) is often a distractor.

   </details>

9. **A train went 300 km from city X to city Y at an average speed of 100 km/h. At what speed did it travel on the way back if its average speed for the whole trip was 120 km/h.** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) 120 km/h  
   b) 125 km/h  
   c) 130 km/h  
   d) 150 km/h

   answer: d — 150 km/h  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 150 km/h.** The whole 600 km at an average of 120 km/h takes 5 hours. The trip out took 300 ÷ 100 = 3 hours, so the return took 2 hours: 300 ÷ 2 = 150 km/h.

   **Working**

   *Average speed* = total distance ÷ total time (not the simple average of the two speeds).

   Step 1: Total distance = 300 + 300 = 600 km.

   Step 2: Total time = 600 ÷ 120 = 5 hours.

   Step 3: Time out = 300 ÷ 100 = 3 hours.

   Step 4: Time back = 5 − 3 = 2 hours.

   Step 5: Speed back = 300 ÷ 2 = **150 km/h**.

   Check with the round-trip formula: $\frac{2xy}{x+y} = \frac{2 \times 100 \times 150}{250} = 120$ ✓

   **Why the other options are wrong**

   - (a) 120 km/h — then the average would be $\frac{2 \times 100 \times 120}{220} \approx 109$, not 120.
   - (b) 125 km/h — average ≈ 111.
   - (c) 130 km/h — average ≈ 113. (The simple-average trap 2 × 120 − 100 = 140 is not even an option.)

   **Remember for the exam**

   - Same distance both ways at $x$ and $y$: average speed = $\frac{2xy}{x+y}$ (the harmonic mean).
   - Same **time** at each speed: average speed = $\frac{x+y}{2}$.
   - The round-trip average is always **less** than the simple average of the two speeds.

   </details>

10. **A boat sailing against a stream of river takes 6 hours to travel 24 kms, while sailing with the stream it takes 4 hours to travel the same distance. What is the speed of the stream?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 119 (ET: N/A)]*  
   a) 2.5 km/hr  
   b) 1.5 km/hr  
   c) 1 km/hr  
   d) 0.5 km / hr

   answer: c — 1 km/hr  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 1 km/hr.** Upstream speed = 24 ÷ 6 = 4 km/h, downstream speed = 24 ÷ 4 = 6 km/h, so the stream is (6 − 4) ÷ 2 = 1 km/h.

   **Working**

   - *Against the stream* (upstream) the current slows the boat: U = B − S.
   - *With the stream* (downstream) the current helps: D = B + S.

   Step 1: U = 24 ÷ 6 = 4 km/h

   Step 2: D = 24 ÷ 4 = 6 km/h

   Step 3: Subtract the two equations: D − U = (B + S) − (B − S) = 2S.

   So S = (6 − 4) ÷ 2 = **1 km/h**.

   Bonus: the boat's still-water speed B = (6 + 4) ÷ 2 = 5 km/h.

   **Why the other options are wrong**

   - (a) 2.5 km/h — no step gives this.
   - (b) 1.5 km/h — would need D − U = 3.
   - (d) 0.5 km/h — would need D − U = 1.

   **Remember for the exam**

   | Want | Formula |
   |---|---|
   | Stream speed | (D − U) / 2 |
   | Boat in still water | (D + U) / 2 |
   | Downstream | B + S |
   | Upstream | B − S |

   - Common trap: forgetting to divide by 2 (that would give 2 km/h).

   </details>

11. **Length of a train is 170 meters and speed of train is 63 km/hour. This train can pass a bridge in 30 seconds, then find the length of the bridge.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 109 (ET: N/A)]*  
   (a) 355 m  
   (b) 325 m  
   (c) 365 m  
   (d) 312 m

   answer: a — 355 m  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 355 m.** At 63 km/h = 17.5 m/s, the train covers 17.5 × 30 = 525 m in 30 s. That distance is train + bridge, so the bridge = 525 − 170 = 355 m.

   **Working**

   Step 1: Convert speed: $63 \times \frac{5}{18} = 17.5$ m/s.

   Step 2: Distance in 30 s: 17.5 × 30 = 525 m.

   Step 3: To pass a bridge, the train covers its own length plus the bridge's length:

   170 + bridge = 525 → bridge = **355 m**

   **Why the other options are wrong**

   - (b) 325 m, (c) 365 m, (d) 312 m — with any of these, 170 + bridge would not equal 525 m, so the train would not take exactly 30 s.

   **Remember for the exam**

   - Train crossing a bridge/platform/tunnel: speed × time = train length + object length.
   - Train crossing a pole/man: speed × time = train length only.
   - km/h → m/s: × 5/18 (63 → 17.5, 36 → 10, 72 → 20).
   - Unknown length = (speed × time) − known length.

   </details>

## Permutation & Combination (11)

1. **A meeting is attended by several people, and everyone shakes hands with everyone else exactly once. If the total number of handshakes is 36, how many people attended the meeting?** *[BPDB Assistant Engineer CSE 09-10-2026]*  
   ক. 8  
   খ. 9  
   গ. 10  
   ঘ. 12

   answer: খ — 9  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 9.** With $n$ people, the number of handshakes is $\frac{n(n-1)}{2}$. Setting it to 36 gives $n(n-1) = 72 = 9 \times 8$, so $n = 9$.

   **Working**

   Each handshake joins **two** people, and the order does not matter (A shaking B is the same as B shaking A). So we count ways to choose 2 people out of $n$:

   $\binom{n}{2} = \frac{n(n-1)}{2} = 36$

   Step 1: $n(n-1) = 72$

   Step 2: Find two consecutive numbers whose product is 72: 9 × 8 = 72.

   Step 3: $n = 9$ (the other root, −8, is impossible).

   Check: $\frac{9 \times 8}{2} = 36$ ✓

   **Why the other options are wrong**

   - (ক) 8 → $\frac{8 \times 7}{2} = 28$ handshakes.
   - (গ) 10 → 45 handshakes.
   - (ঘ) 12 → 66 handshakes.

   **Remember for the exam**

   | People n | Handshakes n(n−1)/2 |
   |---|---|
   | 5 | 10 |
   | 8 | 28 |
   | 9 | 36 |
   | 10 | 45 |
   | 12 | 66 |

   - Same formula: number of matches in a round-robin tournament, lines through n points, edges in a complete graph $K_n$, diagonals + sides of an n-gon.
   - Diagonals of an n-sided polygon = $\frac{n(n-3)}{2}$.

   </details>

2. **If |A| = m, |B| = n then the number of injective functions A → B (m \<= n) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) P(n, m)  
   (b) C(n, m)  
   (c) nm  
   (d) m

   answer: a — P(n, m)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) P(n, m).** An injective (one-to-one) function sends different elements of A to different elements of B, so we are arranging m distinct images out of n: $P(n, m) = \frac{n!}{(n-m)!}$.

   **Working**

   A function $f: A \to B$ is *injective* (one-to-one) if no two elements of A go to the same element of B.

   Count the choices element by element. Let $A = \{a_1, a_2, \dots, a_m\}$:

   - $a_1$ can go to any of the $n$ elements of B.
   - $a_2$ must avoid $f(a_1)$: $n - 1$ choices.
   - $a_3$: $n - 2$ choices.
   - …
   - $a_m$: $n - m + 1$ choices.

   Total $= n(n-1)(n-2)\cdots(n-m+1) = \frac{n!}{(n-m)!} = P(n, m)$.

   Example: m = 3, n = 5 → 5 × 4 × 3 = 60 injective functions.

   **Why the other options are wrong**

   - (b) C(n, m) — only **chooses** which m elements of B are used; it ignores which element of A goes to which. It is smaller by a factor of m!.
   - (c) nm — this (n × m) is not a counting formula for functions at all. (The number of **all** functions is $n^m$.)
   - (d) m — far too small.

   **Remember for the exam**

   | From A (m elements) to B (n elements) | Count |
   |---|---|
   | All functions | $n^m$ |
   | Injective (one-to-one), m ≤ n | $P(n, m) = \frac{n!}{(n-m)!}$ |
   | Bijective (one-to-one and onto), m = n | $n!$ |
   | Relations | $2^{mn}$ |
   | Injective when m > n | 0 |

   </details>

3. **In how many ways can a group of 5 men and 2 women be made out of a total of 7 men and 3 women?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 19 (ET: BIBM)]*  
   (a) 45  
   (b) 90  
   (c) 63  
   (d) 126

   answer: c — 63  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 63.** Choose 5 of the 7 men in C(7, 5) = 21 ways and 2 of the 3 women in C(3, 2) = 3 ways; together 21 × 3 = 63 ways.

   **Working**

   A group (committee) does not care about order, so we use *combinations*: $C(n, r) = \frac{n!}{r!\,(n-r)!}$.

   Step 1: Men: $C(7, 5) = C(7, 2) = \frac{7 \times 6}{2} = 21$

   Step 2: Women: $C(3, 2) = 3$

   Step 3: The two choices are independent, so multiply (*multiplication principle*): 21 × 3 = **63**.

   **Why the other options are wrong**

   - (a) 45 — this is C(10, 2), which ignores the men/women split.
   - (b) 90 — no correct step gives this.
   - (d) 126 — no correct step gives this; it is twice the right count.

   **Remember for the exam**

   - Order does **not** matter (group, committee, team, handshake) → combination C(n, r).
   - Order **does** matter (arrangement, ranking, password, seating) → permutation P(n, r).
   - "AND" between two choices → **multiply**; "OR" between two cases → **add**.
   - $C(n, r) = C(n, n-r)$, so C(7, 5) = C(7, 2) — always compute the smaller one.
   - $P(n, r) = C(n, r) \times r!$

   </details>

4. **In a class there are 4 boys and 4 girls. Two students are selected at random, what is the probability that both will be girls?** *[Petrobangla; Assistant Engineer 16/12/2022 compact it 73 (ET: N/A)]*  
   (a) \frac{1}{2}  
   (b) \frac{3}{7}  
   (c) \frac{3}{4}  
   (d) \frac{3}{14}  
   **Ans: d**

   answer: d — \frac{3}{14}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 3/14.** We pick 2 students out of 8, and we want both of them to be girls. So we count "ways to pick 2 girls" and divide by "ways to pick any 2 students".

   A *combination* $^nC_r$ is the number of ways to choose r things from n things when the order does not matter. Choosing students is a combination problem, because picking (Rina, Mina) is the same as picking (Mina, Rina).

   Step 1: Total ways to pick 2 students from 8 = $^8C_2 = \frac{8 \times 7}{2} = 28$.

   Step 2: Ways to pick 2 girls from the 4 girls = $^4C_2 = \frac{4 \times 3}{2} = 6$.

   Step 3: Probability = $\frac{6}{28} = \frac{3}{14}$.

   Check another way: first pick is a girl with chance 4/8, second pick is a girl with chance 3/7 (one girl is gone). $\frac{4}{8} \times \frac{3}{7} = \frac{12}{56} = \frac{3}{14}$.

   Why the other options are wrong:
   - (a) 1/2 is the chance that the *first* student alone is a girl, not both.
   - (b) 3/7 is only the chance for the second pick, given the first was a girl.
   - (c) 3/4 is not linked to any correct step.

   **Remember for the exam**
   - Probability = favourable cases ÷ total cases.
   - "Select / choose" → use $^nC_r$; "arrange" → use $^nP_r$.
   - Same class, both boys = $^4C_2/^8C_2$ = 3/14; one boy and one girl = $\frac{4 \times 4}{28}$ = 4/7.
   - The three answers (both girls, both boys, one of each) add up to 1: 3/14 + 3/14 + 8/14 = 1.

   </details>

5. **১০ টি বইয়ের মধ্যে ৪টি বই কত প্রকারে বাছাই করা যায়, যাতে নির্দিষ্ট দুইটি বই সর্বদা বাদ থাকে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 147 (ET: IBA)]*  
   A. 210  
   B. 70  
   C. 45  
   D. 360

   answer: B — 70  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. 70.** If 2 particular books must always be left out, we choose all 4 books from the remaining 8 books, which gives $^8C_4 = 70$ ways.

   A *combination* $^nC_r$ counts the ways to choose r items from n items when order does not matter. Choosing books for a set is a combination problem.

   Step 1: Remove the 2 books that must never be picked. Books left = 10 − 2 = 8.

   Step 2: Choose 4 from these 8:

   $^8C_4 = \frac{8 \times 7 \times 6 \times 5}{4 \times 3 \times 2 \times 1} = \frac{1680}{24} = 70$.

   Why the other options are wrong:
   - A. 210 is $^{10}C_4$, the answer with no restriction at all.
   - C. 45 and D. 360 do not come from any correct step.

   **Remember for the exam**

   | Condition | Formula |
   |---|---|
   | k particular items always **excluded** | $^{n-k}C_r$ |
   | k particular items always **included** | $^{n-k}C_{r-k}$ |
   | no condition | $^nC_r$ |

   - Example: 10 books, choose 4, 2 fixed books always included → $^8C_2$ = 28.
   - $^nC_r = {}^nC_{n-r}$, so $^8C_4$ is the largest value in its row (70).

   </details>

6. **DIGITAL শব্দটি বর্ণগুলিকে কত প্রকারে সাজানো যায় যাতে স্বরবর্ণগুলি একত্রে থাকে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. 320  
   B. 430  
   C. 210  
   D. 360

   answer: D — 360  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D. 360.** Tie the three vowels together as one block, arrange the block with the 4 consonants, then arrange the vowels inside the block.

   The word DIGITAL has 7 letters: D, I, G, I, T, A, L.
   - Vowels: I, I, A (3 vowels, and I comes twice).
   - Consonants: D, G, T, L (4 consonants).

   Step 1: Treat (I I A) as one unit. Now we have 5 units: [IIA], D, G, T, L. They can be arranged in $5! = 120$ ways.

   Step 2: Inside the block, I, I, A can be arranged in $\frac{3!}{2!} = 3$ ways (IIA, IAI, AII). We divide by 2! because the two I's are the same letter.

   Step 3: Total = 120 × 3 = **360**.

   Why the other options are wrong:
   - A. 320, B. 430 and C. 210 do not come from this method. If you forget to divide by 2! inside the block you get 720, which is also not printed.

   **Remember for the exam**
   - "Vowels together" → glue them into one block, then multiply by the arrangements inside the block.
   - Repeated letters → divide by (count)! for each repeated letter.
   - All arrangements of DIGITAL = $\frac{7!}{2!}$ = 2520.
   - "Vowels never together" = total − together = 2520 − 360 = 2160.

   </details>

7. **How many positive integers less than 500 can be formed using the digits 1, 2, 3 and 5 (digits may repeat)?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) 48  
   (b) 56  
   (c) 62  
   (d) 68

   answer: d — 68  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 68.** Count the 1-digit, 2-digit and 3-digit numbers separately, because every number below 500 has at most 3 digits.

   The *multiplication rule* says: if one step can be done in m ways and the next step in n ways, both steps together can be done in m × n ways. Here each place of the number is one step, and digits may repeat, so every place has 4 choices (1, 2, 3, 5).

   Step 1: 1-digit numbers: 4 (1, 2, 3, 5).

   Step 2: 2-digit numbers: 4 × 4 = 16.

   Step 3: 3-digit numbers below 500: the hundreds digit can be only 1, 2 or 3. If it is 5, the number is 5xx, which is 500 or more. So 3 × 4 × 4 = 48.

   Step 4: Total = 4 + 16 + 48 = **68**.

   Why the other options are wrong:
   - (a) 48 counts only the 3-digit numbers.
   - (b) 56 and (c) 62 do not come from a correct split.

   **Remember for the exam**
   - "Less than N" → count by number of digits; restrict only the first digit of the longest group.
   - With repetition, each place has the full number of choices; without repetition, the choices drop by 1 at each place.
   - Same digits, no repetition, below 500: 4 + (4 × 3) + (3 × 3 × 2) = 4 + 12 + 18 = 34.

   </details>

8. **There is a group of 100 people sitting in a hall room. Among the following choices, what is the minimum number of people that must be selected to guarantee that at least 4 of the selected persons were born in the same month?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*  
   (a) 38  
   (b) 48  
   (c) 5  
   (d) 13

   answer: a — 38  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 38.** The exact minimum is 37 by the pigeonhole principle, but 37 is not printed. Among the printed choices, 38 is the smallest number that still guarantees it.

   The *pigeonhole principle* says: if you put more items than there are boxes, some box must hold more than one item. The general form: to make sure some box holds at least m items when there are k boxes, you need $k(m-1) + 1$ items.

   Here the boxes are the 12 months, and we want at least m = 4 people in one month.

   Step 1: Worst case — spread people as evenly as possible. Each month gets 3 people: 12 × 3 = 36 people, and no month has 4.

   Step 2: Add one more person. Whatever month that person was born in already has 3, so it now has 4.

   Step 3: Minimum = 12 × (4 − 1) + 1 = **37**.

   Since 37 is missing, the best printed choice is 38 (any number of people from 37 upward guarantees it). The 100 people in the hall do not matter; they only make sure we have enough people to choose from.

   Why the other options are wrong:
   - (b) 48 also guarantees it, but it is not the minimum among the choices.
   - (c) 5 and (d) 13 are too small: 13 people could be born in 12 different months with only one month having 2.

   **Remember for the exam**
   - Formula: $k(m-1) + 1$ items guarantee at least m in some box.
   - At least 2 born in the same month → 13; at least 3 → 25; at least 4 → 37.
   - Same birthday (day of year, 366 days) → 367 people.

   </details>

9. **How many bits string of length 4 bit possible such that they contain 2 ones and 2 zeros?** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*  
   A) 4  
   B) 2  
   C) 5  
   D) 6

   answer: D — 6  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 6.** A 4-bit string with two 1s and two 0s is fixed once we choose which 2 of the 4 positions hold the 1s, so the count is $^4C_2 = 6$.

   A *bit string* is a sequence of 0s and 1s. Its *length* is the number of bits in it.

   Step 1: There are 4 positions. We choose 2 of them for the 1s; the other 2 get 0s automatically.

   Step 2: $^4C_2 = \frac{4!}{2! \times 2!} = \frac{24}{4} = 6$.

   The six strings: 0011, 0101, 0110, 1001, 1010, 1100.

   Why the other options are wrong:
   - A) 4 is $^4C_1$ (strings with exactly one 1).
   - B) 2 and C) 5 miss some of the six strings listed above.

   **Remember for the exam**
   - Strings of length n with exactly k ones = $^nC_k$.
   - All strings of length n = $2^n$ (length 4 → 16).
   - Length 4 counts by number of 1s: 1, 4, 6, 4, 1 (sum 16) — this is a row of Pascal's triangle.
   - At least one 1 = $2^n - 1$.

   </details>

10. **How many bit strings of length 4 are possible such that they contain two 1s and two 0s?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   (a) 4  
   (b) 2  
   (c) 5  
   (d) 6

   answer: d — 6  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 6.** Pick which 2 of the 4 positions get the 1s: $^4C_2 = 6$ ways. The other 2 positions get 0s automatically.

   A *bit string* is a row of 0s and 1s, and its *length* is how many bits it has. Once you decide where the 1s go, the whole string is fixed. So "how many strings" is the same as "how many ways to choose positions for the 1s".

   Step 1: Positions = 4, ones needed = 2.

   Step 2: $^4C_2 = \frac{4!}{2! \times 2!} = \frac{24}{4} = 6$.

   The six strings are 0011, 0101, 0110, 1001, 1010, 1100.

   Why the other options are wrong:
   - (a) 4 is $^4C_1$, the count for exactly one 1.
   - (b) 2 and (c) 5 leave out some valid strings.

   **Remember for the exam**
   - Exactly k ones in length n → $^nC_k$; total strings → $2^n$.
   - Example: length 5 with exactly two 1s → $^5C_2$ = 10; length 8 with exactly three 1s → $^8C_3$ = 56.
   - Exactly k zeros is the same as exactly (n − k) ones, and $^nC_k = {}^nC_{n-k}$.

   </details>

11. **The number of binary strings of length 5 is:** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) 10  
   (b) 25  
   (c) 32  
   (d) 64

   answer: c — 32  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 32.** Each of the 5 positions can be 0 or 1, so the number of binary strings is $2^5 = 32$.

   A *binary string* is a sequence made only of the digits 0 and 1. By the *multiplication rule*, if position 1 has 2 choices, position 2 has 2 choices, and so on, the total is 2 × 2 × 2 × 2 × 2.

   Step 1: Choices per position = 2.

   Step 2: Positions = 5.

   Step 3: Total = $2^5 = 32$ (from 00000 to 11111, which is 0 to 31 in decimal).

   Why the other options are wrong:
   - (a) 10 is $^5C_2$ — strings with exactly two 1s, not all strings.
   - (b) 25 is $5^2$; the base and the power are swapped.
   - (d) 64 is $2^6$, the count for length 6.

   **Remember for the exam**
   - Binary strings of length n = $2^n$; strings over an alphabet of size k = $k^n$.
   - n bits can store numbers from 0 to $2^n - 1$.
   - Strings of length n with exactly r ones = $^nC_r$.
   - Binary palindromes of length n = $2^{\lceil n/2 \rceil}$ (length 5 → 8).

   </details>

## Probability & Statistics (10)

1. **তিনটি মুদ্রা একত্রে নিক্ষেপ করা হলো। কমপক্ষে একটি হেড হওয়ার সম্ভাবনা কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) ৩/৮  
   খ) ১/২  
   গ) ২/৩  
   ঘ) ৭/৮

   answer: ঘ — ৭/৮  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) 7/8.** The only outcome with no head is TTT, so P(at least one head) = 1 − 1/8 = 7/8.

   When 3 coins are tossed, each coin has 2 results (H or T), so the *sample space* (the list of all possible outcomes) has $2^3 = 8$ outcomes:
   HHH, HHT, HTH, THH, HTT, THT, TTH, TTT.

   "At least one head" means 1, 2 or 3 heads. Counting these directly is slow, so use the *complement rule*: P(event) = 1 − P(event does not happen).

   Step 1: "No head at all" happens only for TTT → probability 1/8.

   Step 2: P(at least one head) = 1 − 1/8 = **7/8**.

   Why the other options are wrong:
   - (ক) 3/8 is P(exactly one head) or P(exactly two heads).
   - (খ) 1/2 is P(at least 2 heads) = 4/8.
   - (গ) 2/3 cannot happen, because the denominator must divide into 8 outcomes.

   **Remember for the exam**
   - n coins → $2^n$ outcomes.
   - P(at least one head with n coins) = $1 - \frac{1}{2^n}$: 2 coins → 3/4, 3 coins → 7/8, 4 coins → 15/16.
   - P(exactly k heads with n coins) = $\frac{^nC_k}{2^n}$; for 3 coins: 1/8, 3/8, 3/8, 1/8.

   </details>

2. **Which chart is most suitable for showing the percentage distribution of data?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 802]*  
   (a) Line Chart  
   (b) Bar Chart  
   (c) Pie Chart  
   (d) Scatter Chart

   answer: c — Pie Chart  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Pie Chart.** A pie chart shows how a whole (100%) is split into parts, so it is the best choice for a percentage distribution.

   In a *pie chart* the full circle stands for the whole data (100%, or 360°). Each slice is one category, and the size of the slice matches that category's share. For example, if 25% of a budget goes to salary, the salary slice is one quarter of the circle (90°). So one look tells you which part is big and which is small.

   Why the other options are wrong:
   - (a) Line Chart shows how a value changes over time (trend), e.g. monthly sales.
   - (b) Bar Chart compares values across separate categories, e.g. sales of 5 branches. It can show percentages, but it does not show "parts of one whole" as clearly.
   - (d) Scatter Chart shows the relationship (correlation) between two numeric variables, e.g. height vs weight.

   **Remember for the exam**

   | Chart | Best for |
   |---|---|
   | Pie | parts of a whole / percentage share |
   | Bar / Column | comparing categories |
   | Line | trend over time |
   | Scatter | relationship between two variables |
   | Histogram | frequency distribution of continuous data |

   - Slice angle = (value ÷ total) × 360°.
   - A pie chart works best with a few categories that add up to 100%.

   </details>

3. **Two fair coins are tossed simultaneously. What is the probability of getting exactly one head?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 799]*  
   (a) 1/4  
   (b) 1/3  
   (c) 1/2  
   (d) 3/4

   answer: c — 1/2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 1/2.** Out of the 4 equally likely outcomes, exactly one head appears in 2 of them (HT and TH), so the probability is 2/4 = 1/2.

   When two coins are tossed, the *sample space* (all possible outcomes) is HH, HT, TH, TT — that is $2^2 = 4$ outcomes, each equally likely.

   Step 1: Favourable outcomes for "exactly one head": HT, TH → 2.

   Step 2: Probability = favourable ÷ total = 2/4 = **1/2**.

   Shortcut with the binomial formula: P(exactly k heads in n tosses) = $\frac{^nC_k}{2^n}$ = $\frac{^2C_1}{4} = \frac{2}{4} = \frac{1}{2}$.

   Why the other options are wrong:
   - (a) 1/4 is P(two heads) or P(no head) — only one outcome each.
   - (b) 1/3 comes from wrongly treating HT and TH as one outcome (only 3 cases).
   - (d) 3/4 is P(at least one head) = HH, HT, TH.

   **Remember for the exam**
   - "Exactly one" ≠ "at least one". Exactly one head (2 coins) = 1/2; at least one head = 3/4.
   - HT and TH are two different outcomes — never merge them.
   - 2 coins: P(0 H) = 1/4, P(1 H) = 1/2, P(2 H) = 1/4.

   </details>

4. **What is the probability that at least three coins land heads up when four unbiased coins are tossed simultaneously?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 871]*  
   (a) $\frac{1}{4}$  
   (b) $\frac{5}{16}$  
   (c) $\frac{3}{8}$  
   (d) $\frac{5}{8}$

   answer: b — $\frac{5}{16}$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5/16.** "At least three heads" means exactly 3 heads or exactly 4 heads; that is 4 + 1 = 5 outcomes out of 16.

   Four coins give $2^4 = 16$ equally likely outcomes. The number of outcomes with exactly k heads is $^4C_k$ (choose which k coins show heads).

   Step 1: Exactly 3 heads: $^4C_3 = 4$ (HHHT, HHTH, HTHH, THHH).

   Step 2: Exactly 4 heads: $^4C_4 = 1$ (HHHH).

   Step 3: Favourable = 4 + 1 = 5, so probability = **5/16**.

   Why the other options are wrong:
   - (a) 1/4 = 4/16 counts only "exactly 3 heads".
   - (c) 3/8 = 6/16 is P(exactly 2 heads).
   - (d) 5/8 is not a valid count here (it would need 10 of 16 outcomes).

   **Remember for the exam**
   - 4 coins, count of outcomes by number of heads: 1, 4, 6, 4, 1 (total 16).
   - P(at least 1 head) = 15/16; P(at most 1 head) = 5/16; P(exactly 2) = 6/16 = 3/8.
   - "At least k" = add the counts from k up to n; or use 1 − (counts below k).

   </details>

5. **Random(n) is a function that returns an integer ≥ 0 and < n with uniform probability. When the following procedure is run on integer variables A, B and C, what is the probability that C will be 0?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 871]*
   ```
   A = Random(10)
   B = Random(10)
   C = A - B
   ```

   (a) $\frac{1}{100}$  
   (b) $\frac{1}{20}$  
   (c) $\frac{1}{10}$  
   (d) $\frac{1}{5}$

   answer: c — $\frac{1}{10}$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 1/10.** C is 0 only when A equals B. Out of 100 equally likely (A, B) pairs, exactly 10 have A = B, so the probability is 10/100 = 1/10.

   Random(10) returns one of the 10 integers 0, 1, 2, …, 9, each with the same chance. This is called a *uniform* distribution.

   Step 1: A and B are picked separately (independently), so there are 10 × 10 = 100 equally likely pairs (A, B).

   Step 2: C = A − B = 0 means A = B. The pairs are (0,0), (1,1), …, (9,9) → 10 pairs.

   Step 3: Probability = 10/100 = **1/10**.

   Easy way to think: whatever value A takes, B must match it. B matches a fixed value with chance 1/10.

   Why the other options are wrong:
   - (a) 1/100 is the chance of one particular pair, e.g. A = 3 and B = 3.
   - (b) 1/20 and (d) 1/5 do not come from any correct count.

   **Remember for the exam**
   - Two independent uniform picks from n values: P(equal) = 1/n, P(different) = (n − 1)/n.
   - Here P(C ≠ 0) = 9/10; P(C > 0) = P(C < 0) = 45/100 = 9/20 (by symmetry).
   - Random(n) giving values 0 to n − 1 has n values, not n + 1.

   </details>

6. **In a single roll of a fair six-sided die, how many outcomes are favorable for getting an even number?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 874]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** The even numbers on a six-sided die are 2, 4 and 6, so there are 3 favourable outcomes.

   A *favourable outcome* is an outcome that makes the event happen. A fair die has 6 faces: 1, 2, 3, 4, 5, 6. An even number is a number divisible by 2.

   Step 1: Even faces: 2, 4, 6 → **3** outcomes.

   Step 2 (often asked next): P(even) = 3/6 = 1/2.

   Why the other options are wrong:
   - (a) 2 forgets one even face.
   - (c) 4 and (d) 5 count odd faces as well.

   **Remember for the exam**
   - One die: 6 outcomes; two dice: 36 outcomes.
   - Even = {2, 4, 6}, odd = {1, 3, 5}, prime = {2, 3, 5}, multiple of 3 = {3, 6}.
   - P(even) = P(odd) = 1/2; P(prime) = 1/2; P(number > 4) = 2/6 = 1/3.

   </details>

7. **The mode and mean is given by 7 and 8 respectively. Then the median is:** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) 1/13  
   (খ) 13/3  
   (গ) 23/3  
   (ঘ) 33

   answer: গ — 23/3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 23/3.** Use the empirical relation Mode = 3 Median − 2 Mean: 7 = 3 × Median − 16, so Median = 23/3.

   *Mean* is the average, *median* is the middle value after sorting, and *mode* is the value that occurs most often. For a moderately skewed distribution (data that leans a little to one side), Karl Pearson found an approximate link between them:

   $\text{Mode} = 3\,\text{Median} - 2\,\text{Mean}$

   Step 1: Put Mode = 7 and Mean = 8: $7 = 3M - 2 \times 8 = 3M - 16$.

   Step 2: $3M = 23$, so $M = \frac{23}{3} \approx 7.67$.

   Check: the median should lie between the mode (7) and the mean (8), and 7.67 does.

   Why the other options are wrong:
   - (ক) 1/13 and (খ) 13/3 are far below both the mode and the mean.
   - (ঘ) 33 is far above both.

   **Remember for the exam**
   - Mode = 3 Median − 2 Mean (same as Mean − Mode = 3 (Mean − Median)).
   - Median = (Mode + 2 Mean) ÷ 3; Mean = (3 Median − Mode) ÷ 2.
   - Symmetric data: Mean = Median = Mode.
   - Positive skew: Mean > Median > Mode; negative skew: Mean < Median < Mode.

   </details>

8. **If P(A) = 0.6, P(B) = 0.4, P(B/A) = 0.2 then find P(A \cup B) = ?** *[BCIC Assistant Programmer 2022 compact it 62 (ET: BUET)]*  
   (ক) 0.76  
   (খ) 0.88  
   (গ) 0.56  
   (ঘ) 0.69

   answer: খ — 0.88  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 0.88.** First find P(A ∩ B) from the conditional probability, then use the addition rule: 0.6 + 0.4 − 0.12 = 0.88.

   *Conditional probability* P(B|A) means "the chance of B, given that A has already happened". It is defined as $P(B|A) = \frac{P(A \cap B)}{P(A)}$, so $P(A \cap B) = P(B|A) \times P(A)$.

   The *addition rule* gives the chance that A or B (or both) happens. We subtract the overlap once, because it was counted in both P(A) and P(B):

   $P(A \cup B) = P(A) + P(B) - P(A \cap B)$

   Step 1: $P(A \cap B) = 0.2 \times 0.6 = 0.12$.

   Step 2: $P(A \cup B) = 0.6 + 0.4 - 0.12 = 0.88$.

   Why the other options are wrong:
   - (ক) 0.76 subtracts 0.24 ($P(A) \times P(B)$), which is only right for independent events — but here P(B|A) = 0.2 ≠ P(B) = 0.4, so A and B are not independent.
   - (গ) 0.56 and (ঘ) 0.69 do not follow from the formulas.

   **Remember for the exam**
   - $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
   - $P(A \cap B) = P(A)\,P(B|A) = P(B)\,P(A|B)$.
   - Independent events: $P(A \cap B) = P(A)P(B)$; mutually exclusive: $P(A \cap B) = 0$.
   - From this question: $P(A|B) = 0.12/0.4 = 0.3$.

   </details>

9. **What is the probability of getting a sum of six if two dices are thrown at one?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 5/36  
   b. 7/36  
   c. 2/26  
   d. 1/36

   answer: a — 5/36  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. 5/36.** Two dice give 36 equal outcomes, and 5 of them add up to 6.

   When two dice are thrown, each die has 6 faces, so there are 6 × 6 = 36 ordered outcomes. (2, 4) and (4, 2) are different outcomes, because the dice are different.

   Step 1: Pairs with sum 6: (1,5), (2,4), (3,3), (4,2), (5,1) → 5 pairs.

   Step 2: Probability = 5/36.

   Why the other options are wrong:
   - b. 7/36 is not the count for any sum (sum 7 has 6 ways, i.e. 6/36).
   - c. 2/26 uses a wrong total; two dice always give 36 outcomes.
   - d. 1/36 is the chance of one specific pair, such as (3,3) or sum 2.

   **Remember for the exam**

   | Sum | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
   |---|---|---|---|---|---|---|---|---|---|---|---|
   | Ways | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

   - Shortcut: for sum s from 2 to 7, ways = s − 1; for s from 7 to 12, ways = 13 − s.
   - Sum 7 is the most likely (6/36 = 1/6). A doublet (same number on both) = 6/36 = 1/6.

   </details>

10. **A fair six-sided die is rolled. Find the probability of getting an odd number or a number less than 4.** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. 2/3  
   b. 2/4  
   c. 5/6  
   d. 1/6

   answer: a — 2/3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. 2/3.** "Odd or less than 4" covers the faces {1, 2, 3, 5}, which is 4 of the 6 faces, so the probability is 4/6 = 2/3.

   The word "or" means the *union* of two events: at least one of them happens. When events overlap, use the addition rule and subtract the overlap once:

   $P(A \cup B) = P(A) + P(B) - P(A \cap B)$

   Step 1: A = odd = {1, 3, 5} → P(A) = 3/6.

   Step 2: B = less than 4 = {1, 2, 3} → P(B) = 3/6.

   Step 3: Overlap A ∩ B = {1, 3} → 2/6.

   Step 4: $P(A \cup B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6} = \frac{2}{3}$.

   Check by listing: {1, 3, 5} ∪ {1, 2, 3} = {1, 2, 3, 5} → 4 faces.

   Why the other options are wrong:
   - b. 2/4 uses a wrong total; a die has 6 faces.
   - c. 5/6 counts 5 faces, but the union {1, 2, 3, 5} has only 4 (face 4 and face 6 are neither odd nor less than 4).
   - d. 1/6 is the chance of a single face.

   **Remember for the exam**
   - "or" → union → add, then subtract the overlap. "and" → intersection → the overlap only.
   - Here P(odd and less than 4) = 2/6 = 1/3.
   - If two events cannot happen together (mutually exclusive), just add.

   </details>

## Trigonometry (6)

1. **cosec θ + cot θ = a হলে cosec θ − cot θ-এর মান কত?** *[CAAB Assistant Programmer 03-12-26]*  
   ক) a²  
   খ) −a  
   গ) 1/a  
   ঘ) −1/a

   answer: গ — 1/a  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 1/a.** Because $\csc^2\theta - \cot^2\theta = 1$, the product $(\csc\theta + \cot\theta)(\csc\theta - \cot\theta) = 1$. So if the first bracket is a, the second is 1/a.

   The basic identity is $1 + \cot^2\theta = \csc^2\theta$, which gives $\csc^2\theta - \cot^2\theta = 1$. The left side is a *difference of squares*, and $x^2 - y^2 = (x + y)(x - y)$.

   Step 1: $(\csc\theta + \cot\theta)(\csc\theta - \cot\theta) = \csc^2\theta - \cot^2\theta = 1$.

   Step 2: Put $\csc\theta + \cot\theta = a$: $a \times (\csc\theta - \cot\theta) = 1$.

   Step 3: $\csc\theta - \cot\theta = \frac{1}{a}$.

   Why the other options are wrong:
   - (ক) a², (খ) −a and (ঘ) −1/a do not satisfy "product = 1"; for example a × (−1/a) = −1.

   **Remember for the exam**
   - $\sec^2 - \tan^2 = 1$ → if $\sec\theta + \tan\theta = p$, then $\sec\theta - \tan\theta = 1/p$.
   - $\csc^2 - \cot^2 = 1$ → if $\csc\theta + \cot\theta = a$, then $\csc\theta - \cot\theta = 1/a$.
   - Adding the two equations: $\csc\theta = \frac{a^2 + 1}{2a}$, $\cot\theta = \frac{a^2 - 1}{2a}$.
   - $\sin^2 + \cos^2 = 1$ is the third identity of this family.

   </details>

2. **A 20 m ladder leans against a wall and makes a 30° angle with the ground. How high up the wall does it reach?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 10√3 m  
   B) 10 m  
   C) 15 m  
   D) 20 m

   answer: B — 10 m  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 10 m.** The ladder is the hypotenuse of a right triangle, and the height on the wall is the side opposite the 30° angle, so height = 20 × sin 30° = 10 m.

   The wall, the ground and the ladder make a *right triangle* (one angle is 90°, where the wall meets the ground). The ladder is the *hypotenuse*, the longest side. The height reached on the wall is the side *opposite* the 30° angle at the ground.

   $\sin(\text{angle}) = \frac{\text{opposite}}{\text{hypotenuse}}$

   Step 1: $\sin 30° = \frac{h}{20}$.

   Step 2: $h = 20 \times \frac{1}{2} = 10$ m.

   Also: distance of the foot from the wall = $20 \cos 30° = 10\sqrt{3}$ m ≈ 17.3 m.

   Why the other options are wrong:
   - A) $10\sqrt{3}$ m is the distance along the ground, not the height (it uses cos instead of sin).
   - C) 15 m and D) 20 m do not come from sin 30°; 20 m is the ladder itself.

   **Remember for the exam**

   | θ | 30° | 45° | 60° |
   |---|---|---|---|
   | sin θ | 1/2 | 1/√2 | √3/2 |
   | cos θ | √3/2 | 1/√2 | 1/2 |
   | tan θ | 1/√3 | 1 | √3 |

   - Height on wall = L sin θ; foot distance = L cos θ (θ measured from the ground).
   - A side opposite 30° in a right triangle is half the hypotenuse.

   </details>

3. **\sec A + \tan A = 5/2 হলে \sec A - \tan A = ?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. 1/2  
   খ. 1/5  
   গ. 2/5  
   ঘ. 5/2

   answer: গ — 2/5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 2/5.** Since $\sec^2 A - \tan^2 A = 1$, the product $(\sec A + \tan A)(\sec A - \tan A) = 1$, so $\sec A - \tan A = 1 \div \frac{5}{2} = \frac{2}{5}$.

   The identity $1 + \tan^2 A = \sec^2 A$ gives $\sec^2 A - \tan^2 A = 1$. This is a *difference of squares*: $x^2 - y^2 = (x+y)(x-y)$.

   Step 1: $(\sec A + \tan A)(\sec A - \tan A) = 1$.

   Step 2: $\frac{5}{2} \times (\sec A - \tan A) = 1$.

   Step 3: $\sec A - \tan A = \frac{2}{5}$.

   Bonus: adding the two equations gives $2\sec A = \frac{5}{2} + \frac{2}{5} = \frac{29}{10}$, so $\sec A = \frac{29}{20}$ and $\tan A = \frac{21}{20}$. Check: $(29/20)^2 - (21/20)^2 = 400/400 = 1$.

   Why the other options are wrong:
   - (ক) 1/2 and (খ) 1/5 give a product with 5/2 that is not 1.
   - (ঘ) 5/2 just repeats the given sum.

   **Remember for the exam**
   - If $\sec A + \tan A = p$: $\sec A - \tan A = \frac{1}{p}$, $\sec A = \frac{p^2+1}{2p}$, $\tan A = \frac{p^2-1}{2p}$, $\sin A = \frac{p^2-1}{p^2+1}$.
   - The same trick works for $\csc A + \cot A$, because $\csc^2 A - \cot^2 A = 1$.

   </details>

4. **একটি ৪৮ মিটার লম্বা খুঁটি ভেঙ্গে সম্পূর্ণভাবে বিচ্ছিন্ন না হয়ে ভূমির সাথে 30^\circ কোন উৎপন্ন করে। খুঁটিটি কত উচুতে ভেঙ্গে ছিল?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   **Ans:** ১৬

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 16 metres.** The pole breaks at height h, and the broken top piece (length 48 − h) touches the ground at 30°. Then $\sin 30° = \frac{h}{48 - h}$, which gives h = 16 m.

   When the pole breaks without coming off, the standing part, the ground and the broken part make a *right triangle*:
   - the standing part (height h) is the vertical side,
   - the broken part (length 48 − h) is the *hypotenuse* (it slopes down to the ground),
   - the 30° angle is at the point where the top touches the ground, so h is the side *opposite* that angle.

   Step 1: $\sin 30° = \frac{\text{opposite}}{\text{hypotenuse}} = \frac{h}{48 - h}$.

   Step 2: $\frac{1}{2} = \frac{h}{48 - h}$ → $48 - h = 2h$ → $3h = 48$.

   Step 3: $h = 16$ m. The broken part is 48 − 16 = 32 m.

   Check: 16 ÷ 32 = 1/2 = sin 30°. ✓

   **Remember for the exam**
   - Angle 30° with the ground → break height = total ÷ 3 (because broken part = 2 × standing part).
   - Angle 60° → $\sin 60° = \frac{h}{L-h}$ gives $h = L(2\sqrt{3} - 3)$ ≈ 0.464 L.
   - Angle 45° → $h = \frac{L}{1 + \sqrt{2}}$ ≈ 0.414 L.
   - Ground distance from foot to tip (30° case) = $(L - h)\cos 30° = 32 \times \frac{\sqrt{3}}{2} = 16\sqrt{3}$ m.

   </details>

5. **\tan A = 5/12 হলে, \sin A এর মান কত?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. \frac{5}{13}  
   B. \frac{3}{4}  
   C. \frac{5}{17}  
   D. \frac{5}{12}

   answer: A — \frac{5}{13}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A. 5/13.** $\tan A = \frac{5}{12}$ means opposite = 5 and adjacent = 12 in a right triangle, so the hypotenuse is 13 and $\sin A = \frac{5}{13}$.

   In a right triangle:
   - $\tan A = \frac{\text{opposite}}{\text{adjacent}}$,
   - $\sin A = \frac{\text{opposite}}{\text{hypotenuse}}$,
   - the *Pythagoras theorem*: hypotenuse² = opposite² + adjacent².

   Step 1: Take opposite = 5, adjacent = 12.

   Step 2: Hypotenuse = $\sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13$.

   Step 3: $\sin A = \frac{5}{13}$ (and $\cos A = \frac{12}{13}$).

   Why the other options are wrong:
   - B. 3/4 belongs to a 3-4-5 triangle, not this one.
   - C. 5/17 uses a wrong hypotenuse (5 + 12 = 17 adds the sides instead of using squares).
   - D. 5/12 is tan A itself, not sin A.

   **Remember for the exam**
   - Common Pythagorean triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.
   - Formula: $\sin A = \frac{\tan A}{\sqrt{1 + \tan^2 A}}$, $\cos A = \frac{1}{\sqrt{1+\tan^2 A}}$.
   - Here $\sec A = 13/12$, $\csc A = 13/5$, $\cot A = 12/5$.

   </details>

6. **\sin A + \cos A = \sin B + \cos B এবং A + B = ?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. \pi  
   B. 2\pi  
   C. \pi/2  
   D. \pi/4

   answer: C — \pi/2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. π/2.** If $\sin A + \cos A = \sin B + \cos B$ and A ≠ B, then $A + B = \frac{\pi}{2}$ (that is, 90°).

   Easy way to see it: if $A + B = \frac{\pi}{2}$, then $B = \frac{\pi}{2} - A$. Using the *complementary angle* rules $\sin(90° - A) = \cos A$ and $\cos(90° - A) = \sin A$:

   $\sin B + \cos B = \cos A + \sin A$ — the two sides become equal.

   Proof (step by step):

   Step 1: Move terms: $\sin A - \sin B = \cos B - \cos A$.

   Step 2: Use sum-to-product formulas:
   $2\cos\frac{A+B}{2}\sin\frac{A-B}{2} = 2\sin\frac{A+B}{2}\sin\frac{A-B}{2}$.

   Step 3: Since A ≠ B, divide by $2\sin\frac{A-B}{2}$: $\tan\frac{A+B}{2} = 1$, so $\frac{A+B}{2} = \frac{\pi}{4}$ and $A + B = \frac{\pi}{2}$ (taking the basic angle).

   Example: A = 30°, B = 60°: sin 30° + cos 30° = 0.5 + 0.866 = sin 60° + cos 60°. ✓

   Note: if A = B the equation is true for any value, so the question assumes A ≠ B.

   Why the other options are wrong:
   - A. π: A = 60°, B = 120° gives 1.366 vs 0.366 — not equal.
   - B. 2π and D. π/4 also fail such checks.

   **Remember for the exam**
   - $\sin A = \cos B$ → A + B = 90°.
   - $\tan A = \cot B$ → A + B = 90°.
   - $\sin A + \cos A = \sqrt{2}\sin(A + 45°)$, so its maximum value is $\sqrt{2}$.

   </details>

## Numerical Methods (6)

1. **In a floating point representation, 'machine epsilon' refers to:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) The largest representable number  
   (b) The smallest representable number  
   (c) the difference between one and the next larger representable number sid  
   (d) The rounding error in subtraction

   answer: c — the difference between one and the next larger representable number sid  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) the difference between one and the next larger representable number.** Machine epsilon is the gap between 1.0 and the very next floating-point number above it.

   A computer stores real numbers in *floating-point* form with a fixed number of bits, so it cannot store every real number. Near 1.0 the stored numbers are separated by small gaps. *Machine epsilon* (ε) is the size of that gap just above 1. It tells you the best *relative precision* the format can give: any change smaller than about ε disappears when added to 1.

   Example (IEEE 754 double precision, 52 fraction bits): ε = $2^{-52}$ ≈ 2.22 × 10⁻¹⁶. In Python, 1 + 2⁻⁵² > 1 is True, but 1 + 2⁻⁵³ > 1 is False (it rounds back to 1).

   Why the other options are wrong:
   - (a) The largest representable number is the overflow limit (about 1.8 × 10³⁰⁸ for double).
   - (b) The smallest representable positive number is about 2.2 × 10⁻³⁰⁸ (or smaller with subnormals) — far smaller than ε.
   - (d) Rounding error in subtraction is a different idea (e.g. *catastrophic cancellation*).

   **Remember for the exam**

   | Format | Fraction bits | Machine epsilon |
   |---|---|---|
   | Single (float, 32-bit) | 23 | $2^{-23}$ ≈ 1.19 × 10⁻⁷ |
   | Double (64-bit) | 52 | $2^{-52}$ ≈ 2.22 × 10⁻¹⁶ |

   - General formula: ε = $\beta^{1-p}$ (β = base, p = precision in digits).
   - Some books call half of this value (the *unit roundoff*, $2^{-53}$) "machine epsilon".
   - In C: `DBL_EPSILON`, `FLT_EPSILON`.

   </details>

2. **K iterations of the Newton-Raphson method for finding the square root of a number increase the accuracy (in number of correct digits) by a factor of:** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) K  
   (b) 2^K  
   (c) 3K  
   (d) 4K

   answer: b — 2^K  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) $2^K$.** Newton-Raphson has *quadratic convergence*: each iteration roughly doubles the number of correct digits, so after K iterations the correct digits grow by a factor of $2^K$.

   The *Newton-Raphson method* finds a root of f(x) = 0 by drawing the tangent at the current guess and taking the point where the tangent cuts the x-axis as the next guess:

   $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$

   For the square root of N, use $f(x) = x^2 - N$. The formula becomes $x_{n+1} = \frac{1}{2}\left(x_n + \frac{N}{x_n}\right)$.

   *Quadratic convergence* means the new error is about the square of the old error. If the error is $10^{-3}$ (3 correct digits), the next error is about $10^{-6}$ (6 correct digits). So the digits double each step: × 2, × 4, × 8, … → × $2^K$ after K steps.

   Python check for $\sqrt{2}$ starting at 1: correct digits after each step ≈ 1, 2, 5, 11, 24, 48 — roughly doubling each time.

   ![Blue curve y = f(x) with a red tangent line drawn at the point (x_n, f(x_n)); the tangent meets the x-axis at x_(n+1), the next Newton-Raphson guess](images/math-newton-raphson-tangent-step.png)
   *Figure: One Newton-Raphson step follows the tangent down to the x-axis. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - (a) K would be *linear* growth (a fixed number of digits per step), like bisection.
   - (c) 3K and (d) 4K are also linear, not the doubling pattern.

   **Remember for the exam**

   | Method | Order of convergence |
   |---|---|
   | Bisection | 1 (linear, error halves each step) |
   | Regula Falsi | 1 (linear) |
   | Secant | ≈ 1.618 |
   | Newton-Raphson | 2 (quadratic) |

   - Newton-Raphson needs f′(x); it fails if f′(x) = 0 at a guess.

   </details>

3. **The bisection method is used to:** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Find the eigenvalue of a matrix  
   (b) Solve a system of linear equation  
   (c) find roots of non-linear equations  
   (d) Perform numerical integration

   answer: c — find roots of non-linear equations  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) find roots of non-linear equations.** The bisection method finds a root of f(x) = 0 by halving an interval again and again.

   A *root* of f(x) = 0 is a value of x where the graph crosses the x-axis. A *non-linear* equation is one that is not a straight line, such as $x^3 - x - 2 = 0$.

   How it works:
   - Step 1: Pick a and b so that f(a) and f(b) have opposite signs. If f is continuous, a root must lie between them.
   - Step 2: Find the midpoint m = (a + b)/2.
   - Step 3: Keep the half [a, m] or [m, b] where the sign still changes.
   - Step 4: Repeat until the interval is small enough.

   Because it cuts the interval in half each time, it is also called the *interval halving* or *binary search* method.

   ![Graph of a curve going from F(a1) above the x-axis to F(b1) below it; braces show the interval being halved step by step around the root marked in red](images/math-bisection-method-halving-interval.png)
   *Figure: Each bisection step keeps the half that still contains the sign change. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - (a) Eigenvalues are found with the Power method, QR method, etc.
   - (b) Linear systems are solved with Gauss elimination, Gauss-Seidel, Jacobi, etc.
   - (d) Numerical integration uses the Trapezoidal rule or Simpson's rule.

   **Remember for the exam**
   - Bisection always converges if f(a)·f(b) < 0, but it is slow (linear convergence).
   - After n steps the interval length is $\frac{b-a}{2^n}$.
   - Other root-finding methods: Regula Falsi (false position), Secant, Newton-Raphson.

   </details>

4. **Newton's backward interpolation formula is most effective when:** *[49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) Interpolation point is near the beginning  
   (b) Interpolation point is near the end  
   (c) Data points are not equally spaced  
   (d) Function is non-polynomial

   answer: b — Interpolation point is near the end  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Interpolation point is near the end.** Newton's backward formula starts from the last value in the table and uses backward differences, so it is most accurate for points near the end of the table.

   *Interpolation* means estimating a value between known data points. Newton's forward and backward formulas both need data with *equal spacing* (the gap h between x values is the same).

   - The *forward* formula starts at the first point $x_0$ and uses forward differences $\Delta y_0, \Delta^2 y_0, \ldots$. It works best near the **beginning** of the table.
   - The *backward* formula starts at the last point $x_n$ and uses backward differences $\nabla y_n, \nabla^2 y_n, \ldots$. It works best near the **end** of the table.

   The backward formula is:

   $y = y_n + p\nabla y_n + \frac{p(p+1)}{2!}\nabla^2 y_n + \ldots$, where $p = \frac{x - x_n}{h}$.

   Why the other options are wrong:
   - (a) Near the beginning → use Newton's forward formula.
   - (c) Unequal spacing → use Lagrange's formula or Newton's divided difference formula.
   - (d) Being non-polynomial does not decide the choice; both formulas fit a polynomial to the data.

   **Remember for the exam**

   | Point location / data | Formula |
   |---|---|
   | Near the beginning, equal spacing | Newton forward |
   | Near the end, equal spacing | Newton backward |
   | Near the middle | Stirling's / Bessel's (central difference) |
   | Unequal spacing | Lagrange / Newton divided difference |

   </details>

5. **Which one below is an iterative method?** *[49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) Gauss elimination  
   (b) Gauss-Seidel  
   (c) Cramer’s rule  
   (d) Matrix inversion

   answer: b — Gauss-Seidel  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Gauss-Seidel.** Gauss-Seidel starts from a guess and improves it again and again until the answer settles, so it is an iterative method.

   To solve a system of linear equations Ax = b there are two kinds of methods:
   - A *direct method* gives the answer in a fixed, finite number of steps (apart from rounding).
   - An *iterative method* starts with a guess and repeats a rule to get closer and closer to the answer.

   In Gauss-Seidel, each equation is solved for one unknown, and the newest values are used immediately in the next equation. This makes it converge faster than the Jacobi method. It is sure to converge when the matrix is *diagonally dominant* (each diagonal entry is larger than the sum of the other entries in its row, in absolute value).

   Why the other options are wrong:
   - (a) Gauss elimination is direct: it reduces the matrix to triangular form, then uses back substitution.
   - (c) Cramer's rule is direct: it uses determinants, $x_i = \frac{D_i}{D}$.
   - (d) Matrix inversion is direct: $x = A^{-1}b$.

   **Remember for the exam**

   | Direct | Iterative |
   |---|---|
   | Gauss elimination | Jacobi |
   | Gauss-Jordan | Gauss-Seidel |
   | LU decomposition (Doolittle, Crout) | SOR (successive over-relaxation) |
   | Cramer's rule, matrix inverse | |

   - Iterative methods suit large, sparse systems (mostly zeros).

   </details>

6. **Which of the following is a numerical method for eigenvalue problems?** *[49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) Gauss elimination  
   (b) Power method  
   (c) Newton interpolation  
   (d) Trapezoidal rule

   answer: b — Power method  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Power method.** The power method is an iterative method that finds the largest (dominant) eigenvalue of a matrix and its eigenvector.

   For a square matrix A, an *eigenvector* v is a non-zero vector that A only stretches, not turns: $Av = \lambda v$. The number $\lambda$ is the *eigenvalue*. An *eigenvalue problem* asks for these $\lambda$ and v.

   How the power method works:
   - Step 1: Start with any vector $x_0$, e.g. (1, 1).
   - Step 2: Multiply: $y = A x_k$.
   - Step 3: Divide y by its largest entry; that entry is the eigenvalue estimate, and the scaled vector is $x_{k+1}$.
   - Step 4: Repeat until the estimate stops changing.

   Example (Python check): for A = [[2, 1], [1, 3]], the estimates settle at 3.618 = $\frac{5+\sqrt5}{2}$, the largest eigenvalue.

   Why the other options are wrong:
   - (a) Gauss elimination solves systems of linear equations.
   - (c) Newton interpolation estimates values between data points.
   - (d) Trapezoidal rule does numerical integration.

   **Remember for the exam**
   - Power method → largest eigenvalue in absolute value; it is slow if the top two eigenvalues are close in size.
   - Inverse power method → smallest eigenvalue.
   - Other eigenvalue methods: Jacobi (symmetric matrices), QR algorithm.
   - Sum of eigenvalues = trace; product of eigenvalues = determinant.

   </details>

## Mathematical Logic (3)

1. **Which of the following is a Tautology?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) P→¬P  
   (b) P → P  
   (c) P V ¬P  
   (d) ¬P

   answer: c — P V ¬P  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) P ∨ ¬P.** It is true whether P is true or false, so it is a *tautology*. Note: option (b) P → P is also always true, so strictly two options are tautologies; (c) is the textbook answer the key expects.

   A **tautology** is a compound statement that is **true in every row** of its truth table, no matter what truth values its parts take. To test a statement, build its truth table and look at the last column. If every entry is T, it is a tautology.

   | P | ¬P | P → ¬P | P → P | P ∨ ¬P |
   |---|---|---|---|---|
   | T | F | F | T | T |
   | F | T | T | T | T |

   P ∨ ¬P says "P is true or P is false". One of the two is always true, so the OR is always true. This is called the **law of excluded middle**.

   **Why the other options are not the expected answer:**
   - (a) P → ¬P is false when P is true (T → F = F). It is a *contingency* (sometimes true, sometimes false).
   - (b) P → P is in fact always true (T → T and F → F are both true), so it is also a tautology. The question setter treated (c) as the classic example; if both appear, choose (c).
   - (d) ¬P is true only when P is false, so it is a contingency.

   **Remember for the exam:**
   - **Tautology** = always true: P ∨ ¬P, P → P, (P ∧ Q) → P.
   - **Contradiction** = always false: P ∧ ¬P.
   - **Contingency** = sometimes true, sometimes false: P → ¬P, P ∧ Q, ¬P.
   - The negation of a tautology is a contradiction, and vice versa.
   - P → Q is false **only** when P is true and Q is false.

   </details>

2. **P, Q and R are propositions. It is known that P is true and both "(not P) or Q" and "(not Q) or R" are true. Which combination of truth values of Q and R is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) Q = False, R = False  
   (b) Q = False, R = True  
   (c) Q = True, R = False  
   (d) Q = True, R = True

   answer: d — Q = True, R = True  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Q = True, R = True.** Since P is true, "(not P) or Q" forces Q to be true, and then "(not Q) or R" forces R to be true.

   An **OR** statement (disjunction) is true when at least one side is true. So if one side is known to be false, the other side **must** be true. We use this idea step by step.

   Step 1: P is true, so "not P" is false.
   Step 2: "(not P) or Q" = "false or Q". For this to be true, **Q must be true**.
   Step 3: Q is true, so "not Q" is false.
   Step 4: "(not Q) or R" = "false or R". For this to be true, **R must be true**.

   A quick check of all four options with P = T:

   | Q | R | (¬P) ∨ Q | (¬Q) ∨ R | Both true? |
   |---|---|---|---|---|
   | F | F | F | T | No |
   | F | T | F | T | No |
   | T | F | T | F | No |
   | T | T | T | T | **Yes** |

   **Why the other options are wrong:**
   - (a) and (b): Q = False makes "(not P) or Q" = F ∨ F = False.
   - (c): R = False with Q = True makes "(not Q) or R" = F ∨ F = False.

   **Remember for the exam:**
   - "(not P) or Q" is the same as **P → Q**, and "(not Q) or R" is **Q → R**.
   - So the question is really: P is true, P → Q, Q → R. By **modus ponens** (if P and P → Q, then Q) we get Q, then R.
   - Chaining P → Q and Q → R to get P → R is called the **hypothetical syllogism**.

   </details>

3. **Contrapositive of "If it rains, the home team wins."** *[49th Special BCS (Computer Science) nipu bhai mcq 839], [49th Special BCS nipu bhai mcq 688]*  
   (a) If the home team wins, then it rains  
   (b) If the home team does not win, it does not rain  
   (c) If it does not rain then the home team does not win  
   (d) The home team wins whenever it rains

   answer: b — If the home team does not win, it does not rain  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) If the home team does not win, it does not rain.** The contrapositive of "If P, then Q" is "If not Q, then not P".

   A conditional statement has the form **P → Q** ("if P, then Q"). Here P = "it rains" and Q = "the home team wins". To form the **contrapositive**, you do two things: swap P and Q, **and** negate both. So P → Q becomes ¬Q → ¬P: "If the home team does not win, then it does not rain." The contrapositive always has the **same truth value** as the original statement, so the two are logically equivalent.

   **Why the other options are wrong:**
   - (a) "If the home team wins, then it rains" is Q → P, the **converse** (only swapped).
   - (c) "If it does not rain then the home team does not win" is ¬P → ¬Q, the **inverse** (only negated).
   - (d) "The home team wins whenever it rains" is just the original statement P → Q said another way.

   **Remember for the exam:**

   | Name | Form | Same truth value as P → Q? |
   |---|---|---|
   | Original | P → Q | — |
   | Converse | Q → P | No |
   | Inverse | ¬P → ¬Q | No |
   | Contrapositive | ¬Q → ¬P | **Yes** |

   - The converse and the inverse are equivalent to **each other** (each is the other's contrapositive).
   - "Q whenever P", "Q if P", "P only if Q" and "P is sufficient for Q" all mean P → Q.
   - P → Q is also equivalent to ¬P ∨ Q.

   </details>

## Matrix & Determinant (2)

1. **What is the norm of an n-vector X?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957]*  
   (a) $\sqrt{X.X}$  
   (b) $\sqrt{X' + X}$  
   (c) $X^{-1}X$  
   (d) $X^2$

   answer: a — $\sqrt{X.X}$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) $\sqrt{X \cdot X}$.** The norm (length) of a vector is the square root of the dot product of the vector with itself.

   For an n-vector $X = (x_1, x_2, \ldots, x_n)$, the **dot product** of X with itself is

   $X \cdot X = x_1^2 + x_2^2 + \cdots + x_n^2$

   The **Euclidean norm**, written $\lVert X \rVert$, is the ordinary length of the vector (Pythagoras' theorem in n dimensions):

   $\lVert X \rVert = \sqrt{x_1^2 + x_2^2 + \cdots + x_n^2} = \sqrt{X \cdot X}$

   Example: X = (3, 4). Then X · X = 3² + 4² = 9 + 16 = 25, so $\lVert X \rVert = \sqrt{25} = 5$.

   **Why the other options are wrong:**
   - (b) $\sqrt{X' + X}$: adding a vector to its transpose is not even defined for an n × 1 vector, and it is not a length.
   - (c) $X^{-1}X$: a vector has no inverse, so this has no meaning.
   - (d) $X^2$: squaring a vector is not defined; even the sum of squares $X \cdot X$ still needs a square root to give the length.

   **Remember for the exam:**
   - $\lVert X \rVert^2 = X \cdot X = X^T X$ (for a column vector X).
   - A **unit vector** has norm 1; to make one, divide X by $\lVert X \rVert$.
   - $\lVert X \rVert = 0$ only when X is the zero vector.
   - Two vectors are **orthogonal** (perpendicular) when their dot product is 0.

   </details>

2. **If the determinant of a matrix A is zero, then** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) A is a singular matrix  
   (b) A is a non-singular matrix  
   (c) First and last rows of the matrix must be same  
   (d) First and last columns of the matrix must be same

   answer: a — A is a singular matrix  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) A is a singular matrix.** A square matrix whose determinant is 0 is called *singular*, and it has no inverse.

   The inverse of a square matrix is found by $A^{-1} = \dfrac{\text{adj}(A)}{\det(A)}$. If $\det(A) = 0$, this means dividing by zero, so the inverse does **not exist**. Such a matrix is called **singular**. A matrix with a non-zero determinant has an inverse and is called **non-singular** (or invertible).

   Example: $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, so $\det(A) = 1 \times 4 - 2 \times 2 = 4 - 4 = 0$. A is singular. Notice its rows are not equal; the second row is just 2 times the first.

   **Why the other options are wrong:**
   - (b) A non-singular matrix has $\det(A) \neq 0$, the opposite case.
   - (c) Two equal rows do make the determinant 0, but a zero determinant does not force the first and last rows to be equal (see the example above).
   - (d) The same reasoning applies to columns: equal columns give det = 0, but det = 0 does not need equal columns.

   **Remember for the exam:**
   - det(A) = 0 ⇔ singular ⇔ no inverse ⇔ rows (or columns) are linearly dependent ⇔ rank < order.
   - Two identical rows/columns, or a full row/column of zeros, make det = 0.
   - A zero matrix is always singular.
   - $\det(AB) = \det(A)\det(B)$, and $\det(A^T) = \det(A)$.

   </details>
