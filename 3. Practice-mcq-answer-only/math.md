<!-- TOC START -->
**Table of Contents** — 14 subtopics · 132 questions

MCQ **practice questions** for **Math** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Numerical Methods (50)](#numerical-methods-50)
- [Mathematical Logic (26)](#mathematical-logic-26)
- [Set Theory (11)](#set-theory-11)
- [Permutation, Combination & Probability (11)](#permutation-combination--probability-11)
- [Basic Arithmetic (9)](#basic-arithmetic-9)
- [Analytical Reasoning (7)](#analytical-reasoning-7)
- [Algebra (5)](#algebra-5)
- [Geometry (4)](#geometry-4)
- [Percentage, Profit & Loss (3)](#percentage-profit--loss-3)
- [Ratio & Proportion (2)](#ratio--proportion-2)
- [Time & Work (1)](#time--work-1)
- [Average & Age Problems (1)](#average--age-problems-1)
- [Speed, Time & Distance (1)](#speed-time--distance-1)
- [Matrix & Determinant (1)](#matrix--determinant-1)

<!-- TOC END -->

---

## Numerical Methods (50)

1. **The main goal of numerical analysis is:** *[nipu bhai mcq 676]*  
   (a) Exact solution  
   (b) Approximate solution  
   (c) Avoid math  
   (d) None

   answer: b — Approximate solution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Approximate solution.** Numerical analysis builds step-by-step methods (algorithms) that give a close, usable *approximate* answer when an exact formula answer is too hard or does not exist.

   **Why it is right.** Many real problems cannot be solved exactly with algebra. For example, there is no general formula for the roots of a polynomial of degree 5 or more, and integrals like $\int e^{-x^2}dx$ have no simple closed form. Numerical analysis is the study of algorithms for such problems of continuous mathematics. A computer runs these algorithms and gives a number that is "close enough", together with an idea of how big the error is.

   **Why the other options are wrong.**
   - (a) Exact solution — that is the goal of analytical (symbolic) methods, not numerical ones.
   - (c) Avoid math — numerical methods are full of math (Taylor series, error analysis).
   - (d) None — wrong, because (b) is correct.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Analytical method | Gives an exact formula answer |
   | Numerical method | Gives an approximate number by repeated arithmetic |
   | Round-off error | Error from storing numbers with limited digits |
   | Truncation error | Error from cutting an infinite process short (e.g. stopping a series) |
   | Absolute error | $\lvert$ true value − approximate value $\rvert$ |
   | Relative error | absolute error ÷ $\lvert$ true value $\rvert$ |

   - Main topics: root finding (bisection, Newton-Raphson, secant), interpolation (Lagrange, Newton), numerical integration (trapezoidal, Simpson), linear systems (Gauss elimination), ODEs (Euler, Runge-Kutta).

   </blockquote>
   </details>

2. **Round-off error occurs due to:** *[nipu bhai mcq 675]*  
   (a) Approximations in number storage  
   (b) Formula  
   (c) Algorithm  
   (d) None

   answer: a — Approximations in number storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Approximations in number storage.** Round-off error happens because a computer keeps only a limited number of digits for each real number, so the stored value is slightly different from the true value.

   **Why it is right.** Memory is finite, so a computer cannot store every real number exactly. Numbers like $1/3$, $\pi$ or even $0.1$ (in binary) have infinitely many digits. The machine keeps only a fixed number of them (about 16 decimal digits in a 64-bit `double`) and rounds or chops the rest. A small check in Python shows it: `0.1 + 0.2` gives `0.30000000000000004`, not `0.3`. Each tiny rounding is small, but after millions of operations these errors can add up.

   **Why the other options are wrong.**
   - (b) Formula — an error made by approximating a formula (for example, stopping a Taylor series early) is *truncation* error, not round-off.
   - (c) Algorithm — an algorithm can make round-off errors grow (instability), but it is not their root cause.
   - (d) None — wrong, because (a) is correct.

   **Remember for the exam**
   - **Round-off error** → limited precision of stored numbers (machine side).
   - **Truncation error** → approximating an infinite process with a finite one (method side).
   - **Chopping** drops extra digits; **rounding** rounds to the nearest digit.
   - Making step size $h$ smaller lowers truncation error but can raise round-off error, so there is a best $h$.
   - Subtracting two nearly equal numbers loses many correct digits (*loss of significance*).
   - Pivoting in Gaussian elimination is used to keep round-off error small.

   </blockquote>
   </details>

3. **Gaussian elimination is used to:** *[nipu bhai mcq 672]*  
   (a) Solve linear equations  
   (b) Differentiate functions  
   (c) Integrate functions  
   (d) Interpolation

   answer: a — Solve linear equations  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Solve linear equations.** Gaussian elimination solves a system of linear equations $Ax = b$ by turning the coefficient matrix into an upper triangular form and then solving it by back substitution.

   **Why it is right.** The method has two phases:
   - *Forward elimination*: use row operations (swap two rows, multiply a row by a non-zero number, add a multiple of one row to another) to make every entry below the main diagonal zero. The result is an *upper triangular* (row echelon) matrix.
   - *Back substitution*: the last equation now has only one unknown. Solve it, put the value into the equation above, and keep going upward.

   Example: $x + y = 3,\; 2x + 3y = 8$. Subtract 2 × row 1 from row 2 to get $y = 2$, then $x = 3 - 2 = 1$.

   **Why the other options are wrong.**
   - (b) Differentiate functions — done with finite difference formulas.
   - (c) Integrate functions — done with the trapezoidal or Simpson's rules.
   - (d) Interpolation — done with Lagrange or Newton interpolation formulas.

   **Remember for the exam**

   | Method | Final matrix form | Back substitution? |
   |---|---|---|
   | Gaussian elimination | Upper triangular | Yes |
   | Gauss-Jordan | Identity (reduced row echelon) | No |
   | LU decomposition | $A = LU$ | Forward + back substitution |
   | Jacobi / Gauss-Seidel | Iterative, no elimination | — |

   - Cost of Gaussian elimination: $O(n^3)$; back substitution alone: $O(n^2)$.
   - Pivoting (choosing a large pivot) avoids division by zero and reduces round-off error.

   </blockquote>
   </details>

4. **Pivoting in Gaussian elimination helps to:** *[nipu bhai mcq 672]*  
   (a) Reduce speed  
   (b) Avoid division by zero  
   (c) Simplify integration  
   (d) None

   answer: b — Avoid division by zero  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Avoid division by zero.** Pivoting swaps rows so that the pivot (the diagonal element you divide by) is not zero and, ideally, is the largest available number in that column.

   **Why it is right.** In Gaussian elimination each step divides by the current diagonal element, called the *pivot*. If the pivot is zero, the method simply breaks. If the pivot is very small, dividing by it creates huge multipliers, and round-off errors grow badly. Pivoting fixes both problems:
   - **Partial pivoting**: in the current column, find the row with the largest absolute value and swap it into the pivot position.
   - **Complete (full) pivoting**: search the whole remaining sub-matrix for the largest value and swap both rows and columns.

   Choosing the largest pivot improves *numerical stability* (errors stay small). Partial pivoting adds only about $O(n^2)$ comparisons to an $O(n^3)$ method.

   **Why the other options are wrong.**
   - (a) Reduce speed — pivoting is not used to slow anything down; it is used for safety and accuracy.
   - (c) Simplify integration — pivoting belongs to solving linear systems, not integration.
   - (d) None — wrong, because (b) is correct.

   **Remember for the exam**
   - Pivot = element on the main diagonal used to eliminate the entries below it.
   - Partial pivoting → row swaps only; most common in practice.
   - Complete pivoting → row and column swaps; more stable, slower.
   - Gaussian elimination is stable even without pivoting for *diagonally dominant* or *symmetric positive-definite* matrices.
   - Main benefit: avoids zero/small pivots → less round-off error.

   </blockquote>
   </details>

5. **Gauss-Jordan method reduces the matrix to:** *[nipu bhai mcq 672]*  
   (a) Upper triangular  
   (b) Row echelon form  
   (c) Identity matrix  
   (d) Diagonal only

   answer: c — Identity matrix  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Identity matrix.** Gauss-Jordan elimination keeps doing row operations until the coefficient matrix becomes the identity matrix $I$, so the last column directly shows the solution.

   **Why it is right.** Gauss-Jordan is an extended version of Gaussian elimination. It makes zeros both *below and above* each pivot, and it scales every pivot to 1. The final form is called *reduced row echelon form*; for a square system with a unique solution, this is exactly the identity matrix:

   $$[A \mid b] \;\rightarrow\; [I \mid x]$$

   Because each row now reads "$x_i = $ value", no back substitution is needed. The same idea finds a matrix inverse: row-reduce $[A \mid I]$ to get $[I \mid A^{-1}]$.

   **Why the other options are wrong.**
   - (a) Upper triangular — that is where plain Gaussian elimination stops.
   - (b) Row echelon form — again the end point of Gaussian elimination; Gauss-Jordan goes further to *reduced* row echelon form.
   - (d) Diagonal only — a diagonal matrix may have non-1 values on the diagonal; Gauss-Jordan also divides each row so the diagonal entries become 1.

   **Remember for the exam**

   | | Gaussian elimination | Gauss-Jordan |
   |---|---|---|
   | Zeros made | Below pivots only | Below and above pivots |
   | Final form | Upper triangular (row echelon) | Identity (reduced row echelon) |
   | Back substitution | Needed | Not needed |
   | Work (approx.) | $n^3/3$ multiplications | $n^3/2$ multiplications |
   | Typical use | Solving $Ax=b$ | Finding $A^{-1}$ |

   </blockquote>
   </details>

6. **Complexity of Gaussian elimination is:** *[nipu bhai mcq 672]*  
   (a) O(n²)  
   (b) O(n³)  
   (c) O(2ⁿ)  
   (d) O(n)

   answer: b — O(n³)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(n³).** For $n$ equations, Gaussian elimination needs roughly $\frac{2}{3}n^3$ arithmetic operations, so its time grows with the cube of $n$.

   **Why it is right.** Count the work:
   - To clear column $k$, every row below the pivot (about $n-k$ rows) is updated, and each update touches about $n-k$ entries. That is about $(n-k)^2$ operations for column $k$.
   - Adding this for all columns gives $\sum_{k}(n-k)^2 \approx n^3/3$ multiplications (and about the same number of additions), i.e. about $\frac{2}{3}n^3$ operations in total.
   - Back substitution costs only about $n^2/2$, which is much smaller.

   A quick count with Python (multiplications/divisions only) gives 343,300 for $n=100$ and 334,333,000 for $n=1000$ — the ratio to $n^3$ settles near $1/3$. So doubling $n$ makes the work about 8 times bigger.

   **Why the other options are wrong.**
   - (a) O(n²) — that is the cost of back substitution alone, or of solving a system that is already triangular.
   - (c) O(2ⁿ) — exponential time, like trying all combinations; elimination is much cheaper.
   - (d) O(n) — far too small; even reading the $n^2$ matrix entries takes $O(n^2)$.

   **Remember for the exam**

   | Task | Cost |
   |---|---|
   | Gaussian elimination (full) | $O(n^3)$, about $2n^3/3$ flops |
   | Back / forward substitution | $O(n^2)$ |
   | Gauss-Jordan | $O(n^3)$, about 50% more work than Gaussian |
   | LU factorization | $O(n^3)$ once, then $O(n^2)$ per new right side |
   | Cramer's rule (with cofactor determinants) | Grows like $n!$ — impractical |

   </blockquote>
   </details>

7. **Gauss-Jordan elimination is:** *[nipu bhai mcq 672]*  
   (a) Faster than Gaussian  
   (b) Slower but more stable  
   (c) Same speed  
   (d) Never used

   answer: b — Slower but more stable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Slower but more stable.** The reliable part is "slower": Gauss-Jordan needs about 50% more arithmetic than Gaussian elimination with back substitution. The "more stable" part is the book's claim; standard references treat both methods as about equally stable, but (b) is still the only acceptable option here.

   **Why it is right.** Gauss-Jordan clears entries both below *and above* each pivot. This extra work removes the need for back substitution, but it costs more:
   - Gaussian elimination + back substitution: about $n^3/3$ multiplications.
   - Gauss-Jordan: about $n^3/2$ multiplications.

   A direct operation count in Python gives, for $n = 1000$, about $3.34 \times 10^8$ (Gaussian) versus $5.01 \times 10^8$ (Gauss-Jordan) multiplications/divisions — roughly 1.5 times as much. So Gauss-Jordan is *slower*. Its advantage is convenience: the answer appears directly, and it is the natural way to compute a matrix inverse.

   **Why the other options are wrong.**
   - (a) Faster than Gaussian — false; it does more work.
   - (c) Same speed — false; both are $O(n^3)$, but Gauss-Jordan has a bigger constant (1/2 vs 1/3).
   - (d) Never used — false; it is widely used to find $A^{-1}$ and to get reduced row echelon form.

   **Remember for the exam**
   - Both methods: $O(n^3)$ time.
   - Gaussian → upper triangular + back substitution; Gauss-Jordan → identity matrix, no back substitution.
   - For solving $Ax = b$ in practice, Gaussian elimination (or LU) with partial pivoting is preferred because it is cheaper.
   - For finding the inverse, row-reduce $[A \mid I] \rightarrow [I \mid A^{-1}]$ with Gauss-Jordan.
   - Stability in both comes from **pivoting**, not from the choice between the two methods.

   </blockquote>
   </details>

8. **Lagrange interpolation is based on:** *[nipu bhai mcq 672]*  
   (a) Difference tables  
   (b) Polynomial basis functions  
   (c) Integration formulas  
   (d) Differential equations

   answer: b — Polynomial basis functions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Polynomial basis functions.** Lagrange interpolation writes the answer as a sum of special polynomials $L_i(x)$, called *Lagrange basis polynomials*, each multiplied by a data value $y_i$.

   **Why it is right.** *Interpolation* means finding a curve that passes exactly through given data points, so that you can estimate values between them. For points $(x_0,y_0), \dots, (x_n,y_n)$, Lagrange's formula is

   $$P(x) = \sum_{i=0}^{n} y_i \, L_i(x), \qquad L_i(x) = \prod_{j \ne i} \frac{x - x_j}{x_i - x_j}$$

   Each basis polynomial $L_i(x)$ equals 1 at its own point $x_i$ and 0 at every other data point. So when you plug in $x = x_i$, only the term $y_i$ survives, and the curve passes through every point. No difference table is needed, and the points do **not** have to be equally spaced.

   **Why the other options are wrong.**
   - (a) Difference tables — those are used by Newton's forward, backward and divided difference formulas.
   - (c) Integration formulas — those are the trapezoidal and Simpson's rules.
   - (d) Differential equations — solved with Euler or Runge-Kutta methods, not by interpolation.

   **Remember for the exam**

   | Method | Spacing of x | Uses |
   |---|---|---|
   | Lagrange | Equal or unequal | Basis polynomials $L_i(x)$ |
   | Newton divided difference | Equal or unequal | Divided difference table |
   | Newton forward | Equal only | Forward differences, near start of table |
   | Newton backward | Equal only | Backward differences, near end of table |

   - $n+1$ points → polynomial of degree at most $n$ (the interpolating polynomial is unique).
   - Drawback of Lagrange: adding one new point means recomputing every term.

   </blockquote>
   </details>

9. **Degree of polynomial for n points is:** *[nipu bhai mcq 672]*  
   (a) n  
   (b) n−1  
   (c) n+1  
   (d) Infinite

   answer: b — n−1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n−1.** Through $n$ data points (with different $x$ values) there is exactly one polynomial of degree at most $n-1$ that passes through all of them.

   **Why it is right.** A polynomial of degree $n-1$, like $a_0 + a_1x + \dots + a_{n-1}x^{n-1}$, has $n$ unknown coefficients. Each data point gives one equation. So $n$ points give $n$ equations for $n$ unknowns, which has exactly one solution.

   Simple checks:
   - 2 points → a straight line (degree 1).
   - 3 points → a parabola (degree 2).

   A Python check with points $(1,3), (2,5), (4,15)$ gives the Lagrange polynomial $P(x) = x^2 - x + 3$ — degree 2 for 3 points — and it returns 3, 5 and 15 at those points. The degree can come out *lower* (for example, 3 points that lie on a line give degree 1), which is why we say "at most $n-1$".

   **Why the other options are wrong.**
   - (a) n — a degree-$n$ polynomial has $n+1$ coefficients, so $n$ points cannot fix it uniquely.
   - (c) n+1 — even more free coefficients; infinitely many such curves fit.
   - (d) Infinite — a polynomial always has a finite degree.

   **Remember for the exam**
   - $n$ points → degree $\le n-1$; equivalently, $n+1$ points $(x_0 \dots x_n)$ → degree $\le n$.
   - The interpolating polynomial is **unique**: Lagrange and Newton formulas give the same polynomial, only written differently.
   - Linear interpolation = 2 points; quadratic = 3 points; cubic = 4 points.
   - Very high-degree interpolation on equally spaced points can wiggle badly near the ends (*Runge's phenomenon*).

   </blockquote>
   </details>

10. **Newton’s divided difference method works for:** *[nipu bhai mcq 672]*  
   (a) Equally spaced points  
   (b) Unequally spaced points  
   (c) Only 2 points  
   (d) None

   answer: b — Unequally spaced points  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Unequally spaced points.** Newton's divided difference formula divides each difference by the actual gap in $x$, so it works even when the $x$ values are not evenly spaced.

   **Why it is right.** A *divided difference* is a difference of function values divided by the difference of the matching $x$ values:

   $$f[x_0, x_1] = \frac{f(x_1) - f(x_0)}{x_1 - x_0}, \qquad f[x_0,x_1,x_2] = \frac{f[x_1,x_2] - f[x_0,x_1]}{x_2 - x_0}$$

   Because the true gap $x_1 - x_0$ appears in the denominator, no fixed step size $h$ is needed. The interpolating polynomial is

   $$P(x) = f(x_0) + (x-x_0)f[x_0,x_1] + (x-x_0)(x-x_1)f[x_0,x_1,x_2] + \dots$$

   It also works for equally spaced points, which are just a special case.

   **Why the other options are wrong.**
   - (a) Equally spaced points — this is the *requirement* of Newton's forward and backward formulas; divided differences are not limited to it.
   - (c) Only 2 points — any number of points can be used; each extra point adds one more term.
   - (d) None — wrong, because (b) is correct.

   **Remember for the exam**
   - Divided differences are **symmetric**: their value does not depend on the order of the points.
   - Adding a new data point adds just one new term — an advantage over Lagrange, which must be recomputed.
   - For unequal spacing, use **Lagrange** or **Newton divided difference**.
   - For equal spacing, Newton forward (start of table), Newton backward (end of table), and central formulas such as Stirling/Bessel (middle) are also available.
   - The $n$-th divided difference of a degree-$n$ polynomial is constant.

   </blockquote>
   </details>

11. **Newton forward difference is best for:** *[nipu bhai mcq 672]*  
   (a) Middle values  
   (b) First values  
   (c) Last values  
   (d) None

   answer: b — First values  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) First values.** Newton's forward difference formula is most accurate when the value you want lies near the **beginning** of an equally spaced table.

   **Why it is right.** The formula starts from the first table value $y_0$ and adds forward differences ($\Delta y_0, \Delta^2 y_0, \dots$) taken from the top of the table:

   $$y(x) = y_0 + u\,\Delta y_0 + \frac{u(u-1)}{2!}\Delta^2 y_0 + \dots, \qquad u = \frac{x - x_0}{h}$$

   Here $h$ is the fixed step between $x$ values. When $x$ is close to $x_0$, $u$ is small, so the later terms shrink quickly and a few terms already give a good answer. Far from the start, $u$ is large and the series needs many terms.

   **Why the other options are wrong.**
   - (a) Middle values — central difference formulas (Gauss, Stirling, Bessel) suit the middle of the table.
   - (c) Last values — Newton's backward difference formula suits the end of the table.
   - (d) None — wrong, because (b) is correct.

   **Remember for the exam**

   | Formula | Best near | Spacing |
   |---|---|---|
   | Newton forward | Start of table | Equal |
   | Newton backward | End of table | Equal |
   | Gauss / Stirling / Bessel (central) | Middle of table | Equal |
   | Newton divided difference | Anywhere | Unequal allowed |
   | Lagrange | Anywhere | Unequal allowed |

   - Forward difference: $\Delta y_i = y_{i+1} - y_i$; backward difference: $\nabla y_i = y_i - y_{i-1}$.
   - Backward formula uses $u = (x - x_n)/h$.

   </blockquote>
   </details>

12. **Central difference formula is:** *[nipu bhai mcq 672]*  
   (a) Less accurate  
   (b) More accurate  
   (c) Same as forward  
   (d) Only for last point

   answer: b — More accurate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) More accurate.** A central difference uses points on both sides of $x$, so the first error terms cancel; its error is $O(h^2)$, while forward and backward differences have error $O(h)$.

   **Why it is right.** Write the Taylor series for $f(x+h)$ and $f(x-h)$. When you subtract them, the $h^2$ terms cancel:

   $$f'(x) \approx \frac{f(x+h) - f(x-h)}{2h}, \qquad \text{error} \approx \frac{h^2}{6} f'''(x)$$

   *Order of accuracy* tells how fast the error shrinks with the step size $h$. $O(h^2)$ means halving $h$ cuts the error about 4 times; $O(h)$ means halving $h$ only cuts it about 2 times.

   A Python test for $f(x) = e^x$ at $x = 1$:

   | h | Forward error | Central error |
   |---|---|---|
   | 0.1 | 0.1406 | 0.00453 |
   | 0.05 | 0.0691 | 0.00113 |

   The central error is about 30 times smaller and drops by 4 each time $h$ is halved.

   **Why the other options are wrong.**
   - (a) Less accurate — the opposite; it is one order more accurate.
   - (c) Same as forward — forward difference is one-sided and only first order.
   - (d) Only for last point — at the last table point there is no point on the right, so you must use a *backward* difference there.

   **Remember for the exam**
   - Forward: $(f(x+h) - f(x))/h$ → $O(h)$.
   - Backward: $(f(x) - f(x-h))/h$ → $O(h)$.
   - Central: $(f(x+h) - f(x-h))/(2h)$ → $O(h^2)$.
   - Second derivative (central): $(f(x+h) - 2f(x) + f(x-h))/h^2$ → $O(h^2)$.
   - Too small $h$ increases round-off error, so $h$ cannot be made tiny without limit.

   </blockquote>
   </details>

13. **Numerical differentiation is obtained from:** *[nipu bhai mcq 672]*  
   (a) Interpolation polynomial  
   (b) Integration rules  
   (c) Gaussian elimination  
   (d) Newton-Raphson

   answer: a — Interpolation polynomial  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Interpolation polynomial.** Numerical differentiation formulas are obtained by first fitting an interpolation polynomial to the table and then differentiating that polynomial.

   **Why it is right.** When a function is known only as a table of values, we cannot differentiate it with calculus rules. So we:
   - fit an interpolating polynomial $P(x)$ (Newton forward, backward, Stirling, Lagrange, ...) through the data,
   - differentiate $P(x)$ and use $P'(x)$ as an estimate of $f'(x)$.

   For example, differentiating Newton's forward formula at $x = x_0$ gives

   $$f'(x_0) \approx \frac{1}{h}\left(\Delta y_0 - \frac{1}{2}\Delta^2 y_0 + \frac{1}{3}\Delta^3 y_0 - \dots\right)$$

   Keeping only the first term gives the simple forward difference $(y_1 - y_0)/h$. The same results can also be derived with Taylor series.

   **Why the other options are wrong.**
   - (b) Integration rules — these estimate areas (trapezoidal, Simpson's), not slopes.
   - (c) Gaussian elimination — this solves systems of linear equations.
   - (d) Newton-Raphson — this finds roots of $f(x) = 0$; it *uses* a derivative but does not produce differentiation formulas.

   **Remember for the exam**
   - Near the start of the table → differentiate Newton forward formula.
   - Near the end → differentiate Newton backward formula.
   - In the middle → differentiate Stirling's (central) formula.
   - Numerical differentiation is *sensitive to errors*: small errors in data become large in the derivative, unlike integration, which smooths errors.
   - Numerical integration formulas are also derived from interpolation polynomials (by integrating them).

   </blockquote>
   </details>

14. **Forward difference formula is suitable near:** *[nipu bhai mcq 673]*  
   (a) Middle values  
   (b) End values  
   (c) Starting values  
   (d) None

   answer: c — Starting values  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Starting values.** Forward difference formulas look ahead from $x$ to $x+h, x+2h, \dots$, so they are natural near the **start** of a table, where points exist only on the right side.

   **Why it is right.** At the first point $x_0$ of a table there are no values before it. A *forward difference* needs only values after the point:

   $$\Delta y_0 = y_1 - y_0, \qquad f'(x_0) \approx \frac{y_1 - y_0}{h}$$

   Newton's forward interpolation and differentiation formulas are built from $y_0, \Delta y_0, \Delta^2 y_0, \dots$ at the top of the table, and they converge fastest when $x$ is close to $x_0$.

   **Why the other options are wrong.**
   - (a) Middle values — central difference formulas (Stirling, Bessel) are best there.
   - (b) End values — at the end there are no points to the right, so a backward difference is used.
   - (d) None — wrong, because (c) is correct.

   **Remember for the exam**
   - Forward → start of table; Backward → end of table; Central → middle.
   - Forward operator: $\Delta f(x) = f(x+h) - f(x)$.
   - Backward operator: $\nabla f(x) = f(x) - f(x-h)$.
   - Shift operator: $E f(x) = f(x+h)$, so $\Delta = E - 1$ and $\nabla = 1 - E^{-1}$.
   - One-sided (forward/backward) first-derivative formulas have $O(h)$ error; the central one has $O(h^2)$.

   </blockquote>
   </details>

15. **Backward difference formula is suitable near:** *[nipu bhai mcq 673]*  
   (a) Beginning  
   (b) End  
   (c) Middle  
   (d) All

   answer: b — End  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) End.** A backward difference uses the current point and the points *before* it, so it is the right choice near the **end** of a table, where no points exist after $x$.

   **Why it is right.** At the last table point $x_n$ you cannot look forward. The *backward difference* looks back:

   $$\nabla y_n = y_n - y_{n-1}, \qquad f'(x_n) \approx \frac{y_n - y_{n-1}}{h}$$

   Newton's backward interpolation formula starts from the last value $y_n$ and uses $\nabla y_n, \nabla^2 y_n, \dots$ from the bottom of the table, with $u = (x - x_n)/h$. When $x$ is near $x_n$, $u$ is small and the terms die out fast.

   **Why the other options are wrong.**
   - (a) Beginning — forward differences suit the beginning.
   - (c) Middle — central difference formulas suit the middle.
   - (d) All — each formula is most accurate only in its own region; no single one is best everywhere.

   **Remember for the exam**

   | Region of table | Formula family | Example |
   |---|---|---|
   | Beginning | Forward ($\Delta$) | Newton forward |
   | Middle | Central ($\delta$) | Stirling, Bessel, Gauss |
   | End | Backward ($\nabla$) | Newton backward |

   - Typical use of backward formulas: *extrapolating* a little beyond the last value (e.g. next year's population).
   - All these require equally spaced $x$ values.

   </blockquote>
   </details>

16. **Central difference formula for first derivative is:** *[nipu bhai mcq 673]*  
   (a) (f(x+h) − f(x))/h  
   (b) (f(x+h) − f(x−h))/(2h)  
   (c) (f(x+h) + f(x−h))/2  
   (d) None

   answer: b — (f(x+h) − f(x−h))/(2h)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (f(x+h) − f(x−h))/(2h).** The central difference takes the slope of the line joining the point just left of $x$ and the point just right of $x$; the gap between them is $2h$.

   **Why it is right.** The derivative $f'(x)$ is the slope of the curve at $x$. The central difference estimates it with a symmetric pair of points:

   $$f'(x) \approx \frac{f(x+h) - f(x-h)}{2h}$$

   From Taylor series, $f(x \pm h) = f(x) \pm h f'(x) + \frac{h^2}{2} f''(x) \pm \frac{h^3}{6} f'''(x) + \dots$. Subtracting cancels $f(x)$ and the $h^2$ term, leaving an error of about $\frac{h^2}{6} f'''(x)$, i.e. $O(h^2)$.

   Quick Python check with $f = e^x$, $x = 1$, $h = 0.1$: the formula gives an error of only 0.0045, while the forward formula's error is 0.14.

   **Why the other options are wrong.**
   - (a) $(f(x+h) - f(x))/h$ — this is the *forward* difference, error $O(h)$.
   - (c) $(f(x+h) + f(x-h))/2$ — this is the *average* of the two function values, an estimate of $f(x)$ itself, not of the slope.
   - (d) None — wrong, because (b) is correct.

   **Remember for the exam**

   | Formula | Name | Error |
   |---|---|---|
   | $(f(x+h)-f(x))/h$ | Forward | $O(h)$ |
   | $(f(x)-f(x-h))/h$ | Backward | $O(h)$ |
   | $(f(x+h)-f(x-h))/(2h)$ | Central, 1st derivative | $O(h^2)$ |
   | $(f(x+h)-2f(x)+f(x-h))/h^2$ | Central, 2nd derivative | $O(h^2)$ |

   </blockquote>
   </details>

17. **Error in forward difference is proportional to:** *[nipu bhai mcq 673]*  
   (a) h  
   (b) h²  
   (c) h³  
   (d) 1/h

   answer: a — h  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) h.** The forward difference $\frac{f(x+h) - f(x)}{h}$ has a truncation error of about $\frac{h}{2} f''(x)$, so the error is proportional to $h$ — it is a *first-order* method, $O(h)$.

   **Why it is right.** *Truncation error* is the error from cutting off a Taylor series. Write

   $$f(x+h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi)$$

   Rearranging gives

   $$\frac{f(x+h) - f(x)}{h} = f'(x) + \frac{h}{2} f''(\xi)$$

   The leftover term $\frac{h}{2} f''(\xi)$ is the error, and it grows or shrinks in direct proportion to $h$.

   Python check with $f = e^x$ at $x = 1$: the error is 0.1406 for $h = 0.1$, 0.0691 for $h = 0.05$ and 0.0343 for $h = 0.025$ — halving $h$ halves the error, exactly what $O(h)$ means.

   **Why the other options are wrong.**
   - (b) h² — that is the error order of the *central* difference.
   - (c) h³ — that is the *local* (one-strip) error of the trapezoidal rule, not of a difference formula.
   - (d) 1/h — round-off error behaves like $\varepsilon/h$ (it grows as $h$ shrinks), but that is not the truncation error of the formula.

   **Remember for the exam**
   - Forward and backward differences → $O(h)$ (first order).
   - Central difference → $O(h^2)$ (second order).
   - Total error = truncation ($\propto h$) + round-off ($\propto 1/h$), so the best $h$ is neither too big nor too small.
   - "Order $p$" means: halving $h$ divides the error by about $2^p$.

   </blockquote>
   </details>

18. **Trapezoidal rule approximates function by:** *[nipu bhai mcq 673]*  
   (a) Straight line  
   (b) Quadratic curve  
   (c) Cubic curve  
   (d) None

   answer: a — Straight line  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Straight line.** The trapezoidal rule joins the two end points of each strip with a straight line, so the area under the curve becomes the area of a trapezium (trapezoid).

   **Why it is right.** To estimate $\int_a^b f(x)\,dx$, the rule replaces the curve by the straight line through $(a, f(a))$ and $(b, f(b))$ — a polynomial of degree 1. The area under that line is a trapezoid:

   $$\int_a^b f(x)\,dx \approx \frac{b-a}{2}\,[f(a) + f(b)]$$

   For better accuracy, split $[a, b]$ into $n$ equal strips of width $h$ and add the trapezoids (*composite* rule):

   $$\int_a^b f\,dx \approx \frac{h}{2}\,[y_0 + 2(y_1 + y_2 + \dots + y_{n-1}) + y_n]$$

   ![Graph of a blue curve between x = a and x = b with a red straight line joining the curve's two end points; the trapezoidal rule takes the area under the red line](images/math-trapezoidal-rule-straight-line.png)
   *Figure: Trapezoidal rule — the curve is replaced by a straight line. Source: Wikimedia Commons.*

   **Why the other options are wrong.**
   - (b) Quadratic curve — that is Simpson's 1/3 rule (a parabola through 3 points).
   - (c) Cubic curve — that is Simpson's 3/8 rule (through 4 points).
   - (d) None — wrong, because (a) is correct.

   **Remember for the exam**

   | Rule | Curve used | Points per panel | Intervals needed | Exact for degree |
   |---|---|---|---|---|
   | Trapezoidal | Straight line | 2 | Any $n$ | ≤ 1 |
   | Simpson's 1/3 | Parabola | 3 | Even $n$ | ≤ 3 |
   | Simpson's 3/8 | Cubic | 4 | Multiple of 3 | ≤ 3 |

   - All three are *Newton-Cotes* formulas (equally spaced points).
   - Composite trapezoidal error is $O(h^2)$.

   </blockquote>
   </details>

19. **Simpson’s 1/3 rule uses:** *[nipu bhai mcq 673]*  
   (a) 2 intervals  
   (b) 3 intervals  
   (c) 1 interval  
   (d) 4 intervals

   answer: a — 2 intervals  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2 intervals.** One application of Simpson's 1/3 rule covers **two** equal sub-intervals (three points $a$, $m$, $b$) and fits a parabola through those three points.

   **Why it is right.** A parabola (degree-2 polynomial) needs three points. With equal step $h$, the points $x_0, x_1, x_2$ make two sub-intervals. Integrating the parabola gives

   $$\int_{x_0}^{x_2} f(x)\,dx \approx \frac{h}{3}\,[y_0 + 4y_1 + y_2]$$

   The "1/3" in the name is this $h/3$ factor. For a longer range, the rule is repeated over pairs of strips, so the total number of intervals $n$ must be **even**:

   $$\int_a^b f\,dx \approx \frac{h}{3}\,[y_0 + 4(y_1 + y_3 + \dots) + 2(y_2 + y_4 + \dots) + y_n]$$

   ![Graph with a blue curve f(x) and a red parabola P(x) passing through the three points at a, the midpoint m, and b; Simpson's 1/3 rule integrates the red parabola](images/math-simpson-one-third-rule-parabola.png)
   *Figure: Simpson's 1/3 rule fits a parabola through 3 points (2 intervals). Source: Wikimedia Commons.*

   **Why the other options are wrong.**
   - (b) 3 intervals — that is Simpson's 3/8 rule (4 points, cubic).
   - (c) 1 interval — that is the trapezoidal rule (2 points, straight line).
   - (d) 4 intervals — that is Boole's rule (5 points, degree 4).

   **Remember for the exam**
   - Simpson's 1/3: weights 1, 4, 1; factor $h/3$; $n$ even; global error $O(h^4)$.
   - Simpson's 3/8: weights 1, 3, 3, 1; factor $3h/8$; $n$ a multiple of 3; global error $O(h^4)$.
   - Both rules give the **exact** answer for polynomials up to degree 3 (Python check: $\int_0^2 x^3dx = 4$ is reproduced exactly).
   - Python test on $\int_0^1 e^x dx$ with $n = 12$: trapezoidal error ≈ $10^{-3}$, Simpson's 1/3 error ≈ $4.6 \times 10^{-7}$.

   </blockquote>
   </details>

20. **Simpson’s 3/8 rule uses:** *[nipu bhai mcq 673]*  
   (a) 2 points  
   (b) 3 points  
   (c) 4 points  
   (d) 5 points

   answer: c — 4 points  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4 points.** One application of Simpson's 3/8 rule fits a cubic polynomial through **four** equally spaced points, which make three sub-intervals.

   **Why it is right.** A cubic (degree 3) needs four points to be fixed. With points $x_0, x_1, x_2, x_3$ and step $h$, integrating that cubic gives

   $$\int_{x_0}^{x_3} f(x)\,dx \approx \frac{3h}{8}\,[y_0 + 3y_1 + 3y_2 + y_3]$$

   The "3/8" comes from the factor $3h/8$. When repeated (composite form), the total number of intervals must be a **multiple of 3**.

   Python check: for $\int_0^3 x^3\,dx = 20.25$, the 3/8 rule with 3 intervals gives exactly 20.25.

   **Why the other options are wrong.**
   - (a) 2 points — that is the trapezoidal rule (straight line).
   - (b) 3 points — that is Simpson's 1/3 rule (parabola, 2 intervals).
   - (d) 5 points — that is Boole's rule (degree 4, 4 intervals).

   **Remember for the exam**

   | Rule | Points | Intervals | Weights | Factor |
   |---|---|---|---|---|
   | Trapezoidal | 2 | 1 | 1, 1 | $h/2$ |
   | Simpson's 1/3 | 3 | 2 | 1, 4, 1 | $h/3$ |
   | Simpson's 3/8 | 4 | 3 | 1, 3, 3, 1 | $3h/8$ |
   | Boole's | 5 | 4 | 7, 32, 12, 32, 7 | $2h/45$ |

   - Simpson's 1/3 needs an even $n$; Simpson's 3/8 needs $n$ divisible by 3; for other odd $n$, combine both.
   - Both Simpson rules have the same order ($O(h^4)$ globally); the 3/8 rule has a slightly larger error constant (3/80 vs 1/90 for one panel).

   </blockquote>
   </details>

21. **Error in trapezoidal rule is proportional to:** *[nipu bhai mcq 673]*  
   (a) h²  
   (b) h³  
   (c) h⁴  
   (d) h

   answer: a — h²  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) h².** For the composite trapezoidal rule the total error is $E = -\frac{(b-a)}{12}\,h^2 f''(\xi)$, so it is proportional to $h^2$. (The error on just *one* strip is proportional to $h^3$; if a question says "local" or "single interval", pick $h^3$.)

   **Why it is right.** On one strip of width $h$, replacing the curve by a straight line causes an error of $-\frac{h^3}{12} f''(\xi)$ — this is the *local* error. Over $[a, b]$ there are $n = (b-a)/h$ strips. Adding $n$ local errors:

   $$n \cdot \frac{h^3}{12} = \frac{b-a}{h}\cdot\frac{h^3}{12} = \frac{(b-a)\,h^2}{12}$$

   So one power of $h$ is lost, and the *global* error is $O(h^2)$. The $f''$ in the formula also shows the rule is exact for straight lines (where $f'' = 0$).

   Python check on $\int_0^1 e^x dx$: error 0.00398 with $n = 6$, 0.00099 with $n = 12$, 0.00025 with $n = 24$ — each halving of $h$ divides the error by 4, which is $2^2$.

   **Why the other options are wrong.**
   - (b) h³ — local error of one strip only, not the error of the whole rule.
   - (c) h⁴ — the global error order of Simpson's rules.
   - (d) h — the order of the forward difference or Euler's method.

   **Remember for the exam**

   | Method | Local error | Global error |
   |---|---|---|
   | Trapezoidal | $O(h^3)$ | $O(h^2)$ |
   | Simpson's 1/3 | $O(h^5)$ | $O(h^4)$ |
   | Simpson's 3/8 | $O(h^5)$ | $O(h^4)$ |
   | Euler (ODE) | $O(h^2)$ | $O(h)$ |
   | RK4 (ODE) | $O(h^5)$ | $O(h^4)$ |

   </blockquote>
   </details>

22. **Romberg integration is based on:** *[nipu bhai mcq 673]*  
   (a) Newton forward difference  
   (b) Richardson extrapolation  
   (c) Lagrange polynomial  
   (d) Gaussian elimination

   answer: b — Richardson extrapolation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Richardson extrapolation.** Romberg integration takes trapezoidal-rule results for step sizes $h, h/2, h/4, \dots$ and combines them again and again with Richardson extrapolation to cancel the error terms.

   **Why it is right.** *Richardson extrapolation* is a trick to remove the leading error term. If a method has error $\approx Ch^2$, then using steps $h$ and $h/2$:

   $$R = T(h/2) + \frac{T(h/2) - T(h)}{4 - 1}$$

   cancels the $h^2$ term and leaves an error of order $h^4$. (This first step reproduces Simpson's 1/3 rule.) Romberg repeats the process in a triangular table — each new column removes the next error term ($h^4$, then $h^6$, ...) — so very accurate results come from a few cheap trapezoidal sums.

   **Why the other options are wrong.**
   - (a) Newton forward difference — an interpolation formula, not the idea behind Romberg.
   - (c) Lagrange polynomial — another interpolation formula.
   - (d) Gaussian elimination — solves linear systems; also, do not confuse it with *Gaussian quadrature*, a different integration method.

   **Remember for the exam**
   - Romberg = composite trapezoidal rule + repeated Richardson extrapolation.
   - Each column of the Romberg table raises the order by 2: $O(h^2) \rightarrow O(h^4) \rightarrow O(h^6) \dots$
   - First extrapolation of the trapezoidal rule = Simpson's 1/3 rule.
   - Richardson extrapolation can be used with any method whose error has a known power of $h$ (also for numerical derivatives).
   - Gaussian quadrature chooses unequal "best" points; Newton-Cotes rules (trapezoidal, Simpson) use equal spacing.

   </blockquote>
   </details>

23. **Bisection method is:** *[nipu bhai mcq 673]*  
   (a) Iterative  
   (b) Direct  
   (c) Exact  
   (d) None

   answer: a — Iterative  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Iterative.** The bisection method repeats the same step — halve the interval and keep the half that still holds the root — until the interval is small enough, so it is an *iterative* method.

   **Why it is right.** An *iterative method* starts from a guess and improves it step by step; a *direct method* reaches the answer in a fixed, finite number of steps (like Gaussian elimination). Bisection:
   - start with $[a, b]$ where $f(a)$ and $f(b)$ have opposite signs,
   - compute the midpoint $c = (a+b)/2$,
   - keep $[a, c]$ or $[c, b]$, whichever still has a sign change,
   - repeat until the interval is shorter than the required tolerance.

   Every step halves the interval. Python run on $f(x) = x^2 - 2$ starting from $[1, 2]$: widths 0.5, 0.25, 0.125, 0.0625, 0.03125. After $n$ steps the width is $(b-a)/2^n$. The method always converges, but slowly.

   **Why the other options are wrong.**
   - (b) Direct — direct methods finish in a fixed number of operations; bisection's number of steps depends on the accuracy wanted.
   - (c) Exact — it gives an approximation that gets closer each step; it rarely hits the root exactly.
   - (d) None — wrong, because (a) is correct.

   **Remember for the exam**
   - Bisection is a *bracketing* method (keeps the root trapped in an interval) → always converges.
   - Convergence is *linear* (error bound halves each step).
   - Steps needed: $n \ge \log_2\!\big((b-a)/\varepsilon\big)$ for tolerance $\varepsilon$.
   - Other names: *interval halving*, *Bolzano's method*.
   - Regula falsi (false position) is also bracketing; Newton-Raphson and secant are open methods (may fail to converge).

   </blockquote>
   </details>

24. **Condition for applying bisection method is:** *[nipu bhai mcq 673]*  
   (a) f(a)f(b) > 0  
   (b) f(a)f(b) < 0  
   (c) f(a) = f(b)  
   (d) None

   answer: b — f(a)f(b) < 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) f(a)f(b) < 0.** Bisection needs $f(a)$ and $f(b)$ to have opposite signs; then, for a continuous $f$, the curve must cross zero somewhere between $a$ and $b$.

   **Why it is right.** The rule comes from the *Intermediate Value Theorem*: if $f$ is continuous on $[a, b]$ and $f(a)$ and $f(b)$ have opposite signs, then there is at least one $c$ in $(a, b)$ with $f(c) = 0$. "Opposite signs" is written compactly as $f(a) \cdot f(b) < 0$ (a positive times a negative is negative). At every step, bisection checks the same test on the two halves and keeps the half where the product is still negative.

   ![Graph of a curve going from F(a1) above the x-axis to F(b1) below it; braces show the interval being halved step by step around the root marked in red](images/math-bisection-method-halving-interval.png)
   *Figure: Bisection keeps halving the interval that still has a sign change. Source: Wikimedia Commons.*

   **Why the other options are wrong.**
   - (a) $f(a)f(b) > 0$ — both values have the same sign; there may be no root, or an even number of roots, so the method has no guarantee.
   - (c) $f(a) = f(b)$ — equal values tell nothing about a root in between.
   - (d) None — wrong, because (b) is correct.

   **Remember for the exam**
   - Conditions: $f$ continuous on $[a, b]$ **and** $f(a)f(b) < 0$.
   - Midpoint: $c = (a+b)/2$; if $f(a)f(c) < 0$ the root is in $[a, c]$, else in $[c, b]$.
   - The same sign-change condition is needed for *regula falsi* (false position).
   - Bisection cannot find a "touching" root like $x^2 = 0$, where the sign does not change.
   - Error after $n$ steps $\le (b-a)/2^n$.

   </blockquote>
   </details>

25. **Newton-Raphson method formula is:** *[nipu bhai mcq 673]*  
   (a) $x_{n+1} = x_n - f(x_n)/f'(x_n)$  
   (b) $x_{n+1} = (a+b)/2$  
   (c) $x_{n+1} = f(x_n)$  
   (d) None

   answer: a — $x_{n+1} = x_n - f(x_n)/f'(x_n)$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) $x_{n+1} = x_n - f(x_n)/f'(x_n)$.** Newton-Raphson draws the tangent line at the current guess and takes the point where that tangent cuts the x-axis as the next guess.

   **Why it is right.** At the guess $x_n$, the tangent line is $y = f(x_n) + f'(x_n)(x - x_n)$. Setting $y = 0$ and solving for $x$ gives

   $$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$

   Example: for $f(x) = x^2 - 2$ (root $\sqrt{2}$), the formula becomes $x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n}$. Starting at $x_0 = 1$, a Python run gives errors of about $8.6 \times 10^{-2}$, $2.5 \times 10^{-3}$, $2.1 \times 10^{-6}$, $1.6 \times 10^{-12}$ — the number of correct digits roughly doubles each step.

   ![Blue curve y = f(x) with a red tangent line drawn at the point (x_n, f(x_n)); the tangent meets the x-axis at x_(n+1), the next Newton-Raphson guess](images/math-newton-raphson-tangent-step.png)
   *Figure: One Newton-Raphson step — follow the tangent down to the x-axis. Source: Wikimedia Commons.*

   **Why the other options are wrong.**
   - (b) $(a+b)/2$ — this is the bisection midpoint.
   - (c) $x_{n+1} = f(x_n)$ — this is plain fixed-point iteration for $x = f(x)$, not Newton's formula.
   - (d) None — wrong, because (a) is correct.

   **Remember for the exam**
   - Needs $f'(x)$; fails or misbehaves if $f'(x_n) = 0$ or close to 0.
   - Convergence: **quadratic** (order 2) near a simple root; only linear at a repeated root.
   - It is an *open* method: one starting guess, no bracket, no guarantee of convergence.
   - Square root of $N$: $x_{n+1} = \frac{1}{2}\left(x_n + \frac{N}{x_n}\right)$.
   - Secant method replaces $f'(x_n)$ with the slope through the last two points.

   </blockquote>
   </details>

26. **Convergence of Newton-Raphson method is:** *[nipu bhai mcq 674]*  
   (a) Linear  
   (b) Quadratic  
   (c) Cubic  
   (d) None

   answer: b — Quadratic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Quadratic.** Near a simple root, Newton-Raphson's new error is about a constant times the *square* of the old error ($e_{n+1} \approx C e_n^2$), so its order of convergence is 2.

   **Why it is right.** *Order of convergence* $p$ means $e_{n+1} \approx C\,e_n^{\,p}$, where $e_n$ is the error at step $n$. For Newton-Raphson, a Taylor expansion around the root $r$ gives

   $$e_{n+1} \approx \frac{f''(r)}{2f'(r)}\,e_n^2$$

   So if the error is $10^{-3}$, the next one is around $10^{-6}$: the number of correct digits roughly doubles each step. A Python run on $x^2 - 2$ from $x_0 = 1$ confirms it: errors $2.5 \times 10^{-3} \rightarrow 2.1 \times 10^{-6} \rightarrow 1.6 \times 10^{-12}$.

   This speed needs a good starting guess, a *simple* root (not repeated), and $f'(r) \ne 0$.

   **Why the other options are wrong.**
   - (a) Linear — that is bisection (and Newton-Raphson at a repeated root).
   - (c) Cubic — methods like Halley's method reach order 3, not Newton-Raphson.
   - (d) None — wrong, because (b) is correct.

   **Remember for the exam**

   | Method | Order of convergence | Needs derivative? | Always converges? |
   |---|---|---|---|
   | Bisection | 1 (linear) | No | Yes (bracketing) |
   | Regula falsi | 1 (linear) | No | Yes (bracketing) |
   | Fixed-point iteration | 1 (linear) | No | Only if $\lvert g'(x)\rvert < 1$ near the root |
   | Secant | ≈ 1.618 (superlinear) | No | No |
   | Newton-Raphson | 2 (quadratic) | Yes | No |

   </blockquote>
   </details>

27. **Secant method does not require:** *[nipu bhai mcq 674]*  
   (a) Initial guess  
   (b) Derivative  
   (c) Function value  
   (d) Iteration

   answer: b — Derivative  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Derivative.** The secant method replaces the derivative $f'(x_n)$ in Newton's formula with the slope of the line through the last two points, so you never need to compute $f'(x)$.

   **Why it is right.** A *secant* is a straight line through two points of a curve. Using the two latest guesses $x_{n-1}$ and $x_n$:

   $$x_{n+1} = x_n - f(x_n)\,\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$$

   The fraction $\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$ is a finite-difference estimate of $f'(x_n)$. This helps when the derivative is hard or impossible to find. The price: two starting guesses are needed, and convergence is a little slower — order about 1.618 (the golden ratio). Python on $x^2 - 2$ from 1 and 2: errors $4.2 \times 10^{-4} \rightarrow 2.1 \times 10^{-6} \rightarrow 3.2 \times 10^{-10}$.

   ![Red curve f(x) with blue secant lines: the line through the points at x0 and x1 meets the x-axis at x2, and the next line through x1 and x2 gives x3](images/math-secant-method-iterations.png)
   *Figure: Secant method — each new guess is where the line through the last two points meets the x-axis. Source: Wikimedia Commons.*

   **Why the other options are wrong.**
   - (a) Initial guess — it needs *two* initial guesses.
   - (c) Function value — every step uses $f(x_n)$ and $f(x_{n-1})$.
   - (d) Iteration — it is an iterative method by nature.

   **Remember for the exam**
   - Secant: 2 starting points, no derivative, order ≈ 1.618, may not converge (open method).
   - Regula falsi uses the same secant-line formula but keeps the root bracketed (sign change), so it always converges, but only linearly.
   - Newton-Raphson: 1 starting point, needs $f'$, order 2.
   - Per step, secant needs 1 new function value; Newton needs $f$ and $f'$.

   </blockquote>
   </details>

28. **Euler’s method is:** *[nipu bhai mcq 674]*  
   (a) First-order method  
   (b) Second-order method  
   (c) Fourth-order method  
   (d) None

   answer: a — First-order method  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) First-order method.** Euler's method has a global error proportional to the step size $h$ ($O(h)$), so it is a first-order method.

   **Why it is right.** Euler's method solves an initial value problem $y' = f(x, y)$, $y(x_0) = y_0$. From the current point, it walks a small step $h$ along the tangent line:

   $$y_{n+1} = y_n + h\, f(x_n, y_n)$$

   This is the Taylor series cut after the first-derivative term. The error made in one step (*local error*) is $O(h^2)$. Over the whole range there are about $1/h$ steps, so the *global error* is $O(h)$ — first order.

   Python test on $y' = y$, $y(0) = 1$, up to $x = 1$ (exact answer $e$): error 0.1245 with $h = 0.1$ and 0.0650 with $h = 0.05$. Halving $h$ only halves the error, the sign of a first-order method.

   ![Blue exact solution curve and a red broken line A0, A1, A2, A3, A4 made of short straight tangent steps that drift away from the curve](images/math-euler-method-tangent-steps.png)
   *Figure: Euler's method follows short tangent steps; the red path drifts from the true blue curve. Source: Wikimedia Commons.*

   **Why the other options are wrong.**
   - (b) Second-order method — that is Modified Euler / Heun's method (RK2).
   - (c) Fourth-order method — that is the classical Runge-Kutta method (RK4).
   - (d) None — wrong, because (a) is correct.

   **Remember for the exam**

   | Method | Order | Function evaluations per step |
   |---|---|---|
   | Euler | 1 | 1 |
   | Modified Euler / Heun (RK2) | 2 | 2 |
   | Classical Runge-Kutta (RK4) | 4 | 4 |

   - Euler = Runge-Kutta method of order 1.
   - Simple but needs a very small $h$ for good accuracy.

   </blockquote>
   </details>

29. **Modified Euler’s method is also called:** *[nipu bhai mcq 674]*  
   (a) Runge-Kutta 2nd order  
   (b) Runge-Kutta 4th order  
   (c) Trapezoidal rule  
   (d) Gauss method

   answer: a — Runge-Kutta 2nd order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Runge-Kutta 2nd order.** Modified Euler's method (also called *Heun's method*) uses two slope evaluations per step and has global error $O(h^2)$, so it is a second-order Runge-Kutta method (RK2).

   **Why it is right.** Plain Euler uses only the slope at the start of the step. Modified Euler improves this:
   - *Predictor*: take an Euler step to guess the end value, $\tilde{y} = y_n + h f(x_n, y_n)$.
   - *Corrector*: average the slope at the start and the slope at the predicted end:

   $$y_{n+1} = y_n + \frac{h}{2}\left[f(x_n, y_n) + f(x_{n+1}, \tilde{y})\right]$$

   This fits the Runge-Kutta pattern with $k_1 = h f(x_n, y_n)$, $k_2 = h f(x_n + h, y_n + k_1)$, $y_{n+1} = y_n + \frac{1}{2}(k_1 + k_2)$. Python test on $y' = y$ from 0 to 1: error 0.0042 with $h = 0.1$ and 0.0011 with $h = 0.05$ — about 4 times smaller, confirming order 2.

   **Why the other options are wrong.**
   - (b) Runge-Kutta 4th order — RK4 uses four slopes and is fourth order.
   - (c) Trapezoidal rule — the averaging of two slopes comes from the trapezoidal idea, but the trapezoidal rule itself is a numerical *integration* formula (or an implicit ODE method), not the name of this explicit method.
   - (d) Gauss method — refers to Gaussian elimination or Gauss quadrature, unrelated.

   **Remember for the exam**
   - Euler = RK1; Modified Euler / Heun = RK2; classical RK4 = fourth order.
   - Modified Euler is a *predictor-corrector* method.
   - Some books call the *midpoint method* "modified Euler" too; it is also RK2.
   - Local error of RK2: $O(h^3)$; global error: $O(h^2)$.

   </blockquote>
   </details>

30. **Runge-Kutta 4th order is popular because:** *[nipu bhai mcq 674]*  
   (a) High accuracy  
   (b) Low cost  
   (c) Both  
   (d) None

   answer: c — Both  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both.** Classical Runge-Kutta (RK4) gives fourth-order accuracy using only four simple function evaluations per step and no derivatives, so it balances high accuracy with a reasonable computing cost. (Some books stress only "high accuracy"; "low cost" here means cheap compared with other methods of the same accuracy, such as Taylor-series methods.)

   **Why it is right.** RK4 takes four slope samples inside each step and combines them with weights 1, 2, 2, 1:

   $$k_1 = h f(x_n, y_n), \quad k_2 = h f\!\left(x_n + \tfrac{h}{2}, y_n + \tfrac{k_1}{2}\right)$$
   $$k_3 = h f\!\left(x_n + \tfrac{h}{2}, y_n + \tfrac{k_2}{2}\right), \quad k_4 = h f(x_n + h, y_n + k_3)$$
   $$y_{n+1} = y_n + \tfrac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)$$

   Its global error is $O(h^4)$. Python test on $y' = y$ from 0 to 1 with $h = 0.1$: RK4 error $2.1 \times 10^{-6}$ versus Euler's 0.12. To match that with Euler you would need about 650,000 steps (Python check) instead of RK4's 10 steps of 4 evaluations each, so RK4 is far cheaper for the same accuracy. It also needs no derivatives of $f$, unlike a fourth-order Taylor method.

   **Why the other options are wrong.**
   - (a) High accuracy — true, but only half the reason; the book's key wants both.
   - (b) Low cost — also only half; on its own, Euler is cheaper per step.
   - (d) None — wrong, both reasons apply.

   **Remember for the exam**
   - RK4: 4 function evaluations per step; local error $O(h^5)$, global error $O(h^4)$.
   - Weights 1, 2, 2, 1, divided by 6 (like Simpson's rule).
   - RK methods are *single-step* methods: they need only the previous point, so they are *self-starting*.
   - Multi-step methods (Adams-Bashforth, Milne) often use RK4 to compute their first few starting values.

   </blockquote>
   </details>

31. **Local truncation error in Euler’s method is:** *[nipu bhai mcq 674]*  
   (a) O(h²)  
   (b) O(h)  
   (c) O(h³)  
   (d) O(h⁴)

   answer: a — O(h²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(h²).** In one step, Euler's method drops every Taylor-series term after the first derivative, and the first dropped term has $h^2$ in it.

   Euler's method solves an ordinary differential equation (ODE) $y' = f(x, y)$ step by step. From a known point it walks along the tangent line for a small distance $h$ (the *step size*):

   $y_{n+1} = y_n + h\,f(x_n, y_n)$

   The exact solution, written as a Taylor series, is $y(x+h) = y(x) + h\,y'(x) + \frac{h^2}{2}y''(x) + \dots$. Euler keeps only the first two terms. The *local truncation error* is the error made in **one** step, so it equals the first missing term, $\frac{h^2}{2}y''$, which is **O(h²)**.

   ![Euler's method: red polygon of tangent-line steps A0 to A4 drifting away from the blue exact solution curve](images/math-euler-method-tangent-steps.png)
   *Figure: Euler's method follows tangent lines (red), so it slowly drifts from the true curve (blue). Source: Wikimedia Commons.*

   Check: for $y' = y$, halving $h$ from 0.1 to 0.05 cut the one-step error by about 4 times ($2^2$), but cut the error at $x = 1$ only by about 2 times ($2^1$).

   **Why the other options are wrong:**
   - (b) O(h) is the **global** error of Euler, not the local one. About $1/h$ steps each add $h^2$, giving $h$ in total.
   - (c) O(h³) is the local error of second-order methods such as Heun's (modified Euler) method.
   - (d) O(h⁴) is not linked to Euler at all.

   **Remember for the exam:**

   | Method | Local error | Global error (order) |
   |---|---|---|
   | Euler | O(h²) | O(h) — 1st order |
   | Modified Euler / Heun / RK2 | O(h³) | O(h²) — 2nd order |
   | Runge-Kutta 4th order (RK4) | O(h⁵) | O(h⁴) — 4th order |

   - Rule: global order = local order − 1.
   - Euler is the simplest one-step method, but the least accurate.

   </blockquote>
   </details>

32. **Runge-Kutta 4th order local error is:** *[nipu bhai mcq 674]*  
   (a) O(h²)  
   (b) O(h³)  
   (c) O(h⁴)  
   (d) O(h⁵)

   answer: d — O(h⁵)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) O(h⁵).** RK4 matches the Taylor series of the true solution up to the $h^4$ term, so the error in one step starts at $h^5$.

   The *Runge-Kutta 4th order method* (RK4) is a popular way to solve an ODE $y' = f(x, y)$. In every step it computes four slopes and takes a weighted average:

   - $k_1 = f(x_n, y_n)$
   - $k_2 = f(x_n + h/2,\; y_n + h k_1/2)$
   - $k_3 = f(x_n + h/2,\; y_n + h k_2/2)$
   - $k_4 = f(x_n + h,\; y_n + h k_3)$
   - $y_{n+1} = y_n + \frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)$

   This average agrees with the exact Taylor series through the $h^4$ term. The first term it misses has $h^5$, so the **local truncation error** (error in one step) is **O(h⁵)**. Over a whole interval you take about $1/h$ steps, so the **global error** is O(h⁴). That is why it is called a *fourth-order* method.

   Check: for $y' = y$, halving $h$ from 0.1 to 0.05 cut the one-step error by about 32 times ($2^5$) and the error at $x = 1$ by about 16 times ($2^4$).

   **Why the other options are wrong:**
   - (a) O(h²) is the local error of Euler's method.
   - (b) O(h³) is the local error of second-order methods (Heun, RK2).
   - (c) O(h⁴) is RK4's **global** error, not its local error.

   **Remember for the exam:**
   - Local error O(h^(p+1)) means global error O(h^p); the method is called order *p*.
   - RK4 needs **4 function evaluations per step** and no derivatives of f.
   - Euler = RK1, Heun / modified Euler = RK2, classical RK = RK4.
   - RK methods are *single-step* (self-starting); Adams and Milne methods are *multistep*.

   </blockquote>
   </details>

33. **Least square method is used to:** *[nipu bhai mcq 674]*  
   (a) Differentiate  
   (b) Integrate  
   (c) Curve fitting  
   (d) Solve ODE

   answer: c — Curve fitting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Curve fitting.** The least squares method finds the curve that best follows a set of data points.

   Real data from experiments are noisy, so the points never lie exactly on one line or curve. *Curve fitting* means choosing a simple formula (a straight line, a parabola, an exponential) that passes as close as possible to all the points.

   The least squares method does this by looking at the *residual* of each point. A residual is the vertical gap between the data value and the curve: $e_i = y_i - f(x_i)$. The method picks the curve's constants so that the **sum of the squares of the residuals**, $S = \sum e_i^2$, is as small as possible. Squaring makes every gap positive and punishes big gaps more.

   **Why the other options are wrong:**
   - (a) Differentiation from data uses finite differences (Newton's forward/backward formulas), not least squares.
   - (b) Integration from data uses the trapezoidal rule or Simpson's rules.
   - (d) ODEs are solved by Euler, Runge-Kutta, Milne and similar methods.

   **Remember for the exam:**
   - Least squares = **minimise Σ(residual)²**.
   - Setting the partial derivatives of S to zero gives the **normal equations**.
   - Straight line $y = a + bx$ has 2 normal equations; parabola $y = a + bx + cx^2$ has 3.
   - Exponential and power curves are first made linear by taking logarithms.
   - *Interpolation* passes exactly through every point; *curve fitting* only passes close to them.
   - The method was given by Gauss and Legendre.

   </blockquote>
   </details>

34. **The normal equation in least square comes from:** *[nipu bhai mcq 674]*  
   (a) Minimizing sum of residuals  
   (b) Minimizing sum of squared residuals  
   (c) Maximizing residuals  
   (d) None

   answer: b — Minimizing sum of squared residuals  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Minimizing sum of squared residuals.** The normal equations are what you get when you set the derivatives of $S = \sum e_i^2$ equal to zero.

   Suppose we fit a straight line $y = a + bx$ to $n$ points. The *residual* of point $i$ is $e_i = y_i - (a + bx_i)$. The least squares method wants the smallest possible value of

   $S = \sum (y_i - a - bx_i)^2$

   At a minimum, both partial derivatives are zero: $\partial S/\partial a = 0$ and $\partial S/\partial b = 0$. Working these out gives the two **normal equations**:

   - $\sum y = na + b\sum x$
   - $\sum xy = a\sum x + b\sum x^2$

   **Example** (the four points in the figure): (1, 6), (2, 5), (3, 7), (4, 10). Here $n = 4$, $\sum x = 10$, $\sum y = 28$, $\sum x^2 = 30$, $\sum xy = 77$.

   - $28 = 4a + 10b$
   - $77 = 10a + 30b$

   Solving gives $b = 1.4$, $a = 3.5$, so the best line is $y = 3.5 + 1.4x$. The squared residuals add up to 4.2, and no other line gives less.

   ![Four red data points, a blue best-fit straight line, and green vertical segments showing the residuals](images/math-least-squares-residuals-best-fit-line.png)
   *Figure: The green vertical gaps are the residuals; least squares makes the sum of their squares smallest. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) Plain residuals can be positive or negative and cancel out, so a bad line can still have a sum of zero.
   - (c) Maximizing residuals gives the worst fit, not the best.
   - (d) None is wrong because (b) is correct.

   **Remember for the exam:**
   - Number of normal equations = number of unknown constants.
   - The least squares line always passes through the mean point $(\bar{x}, \bar{y})$.
   - In matrix form the normal equations are $A^T A\,x = A^T b$.

   </blockquote>
   </details>

35. **Least square fitting of straight line is:** *[nipu bhai mcq 674]*  
   (a) y = ax+b  
   (b) y = ax²+bx+c  
   (c) y = ae^x  
   (d) None

   answer: a — y = ax+b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) y = ax + b.** A straight line is a polynomial of degree 1, and $y = ax + b$ is its general form.

   In *least squares fitting of a straight line* (also called *linear regression*) we look for the slope $a$ and the intercept $b$ that make the sum of squared vertical gaps between the points and the line as small as possible. Because the line has only two unknown constants, we get two normal equations:

   - $\sum y = a\sum x + nb$
   - $\sum xy = a\sum x^2 + b\sum x$

   Solving them gives the formulas

   $a = \dfrac{n\sum xy - \sum x \sum y}{n\sum x^2 - (\sum x)^2}, \quad b = \bar{y} - a\bar{x}$

   Example: for (1, 6), (2, 5), (3, 7), (4, 10) these give $a = 28/20 = 1.4$ and $b = 7 - 1.4 \times 2.5 = 3.5$.

   **Why the other options are wrong:**
   - (b) $y = ax^2 + bx + c$ is a **parabola** (second-degree curve), not a straight line. It needs 3 normal equations.
   - (c) $y = ae^x$ is an **exponential** curve.
   - (d) None is wrong because (a) is correct.

   **Remember for the exam:**

   | Curve | Form | Normal equations |
   |---|---|---|
   | Straight line | y = a + bx | 2 |
   | Parabola | y = a + bx + cx² | 3 |
   | Exponential | y = ae^(bx) | take ln, then 2 |
   | Power | y = ax^b | take log, then 2 |

   - The fitted line passes through $(\bar{x}, \bar{y})$.
   - The slope $a$ is the *regression coefficient of y on x*.

   </blockquote>
   </details>

36. **Least square fitting of exponential y=ae^bx is converted into:** *[nipu bhai mcq 674]*  
   (a) Linear form  
   (b) Quadratic form  
   (c) Cubic form  
   (d) None

   answer: a — Linear form  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Linear form.** Taking the natural log of both sides turns $y = ae^{bx}$ into a straight-line equation.

   The curve $y = ae^{bx}$ is not a straight line, so the normal equations for a line cannot be used directly. The trick is to take $\ln$ (natural logarithm) of both sides:

   $\ln y = \ln a + bx$

   Now rename: $Y = \ln y$, $A = \ln a$. The equation becomes

   $Y = A + bx$

   This is a straight line in $x$ and $Y$. So the steps are:

   - Step 1: Replace every data value $y_i$ by $Y_i = \ln y_i$.
   - Step 2: Fit the straight line $Y = A + bx$ with the usual two normal equations.
   - Step 3: Get back $a = e^A$.

   Check: data made from $y = 3e^{0.5x}$ for $x = 1$ to 5, fitted this way, gave back $a = 3.000$ and $b = 0.500$.

   **Why the other options are wrong:**
   - (b) Quadratic form would need an $x^2$ term; taking logs does not create one.
   - (c) Cubic form would need an $x^3$ term, which never appears.
   - (d) None is wrong because (a) is correct.

   **Remember for the exam:**

   | Curve | Take | Linear form |
   |---|---|---|
   | y = ae^(bx) | ln | ln y = ln a + bx |
   | y = ab^x | log | log y = log a + x log b |
   | y = ax^b | log | log y = log a + b log x |

   - This trick fits the logs, so it minimises errors in $\ln y$, not in $y$ itself. It is a good, simple approximation.

   </blockquote>
   </details>

37. **Advantage of least squares is:** *[nipu bhai mcq 674]*  
   (a) Reduces random error effect  
   (b) Increases error  
   (c) Approximate only  
   (d) None

   answer: a — Reduces random error effect  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Reduces random error effect.** Least squares uses all the data points together, so random ups and downs in single measurements tend to cancel out.

   Every measurement has *random error*: small, unpredictable mistakes that push a value a little too high or too low. If you draw a line through only two chosen points, any error in those two points goes straight into your answer. The least squares method instead balances **all** points at once by making the sum of squared residuals as small as possible. Points that are too high and points that are too low pull the line in opposite directions, so the noise is averaged out and the best overall trend remains.

   Other advantages:

   - It gives one unique, objective answer; two people using the same data get the same line.
   - The constants come from simple formulas (the normal equations).
   - It works for lines, parabolas and, after taking logs, exponential and power curves.

   **Why the other options are wrong:**
   - (b) It does not increase error; it gives the smallest possible total squared error.
   - (c) "Approximate only" is a feature of any curve fit, not an advantage.
   - (d) None is wrong because (a) is correct.

   **Remember for the exam:**
   - **Limitation:** squaring makes large errors count heavily, so the method is **sensitive to outliers** (one wild point can pull the line).
   - It cannot remove *systematic error* (a constant bias, such as a badly calibrated meter).
   - Least squares fitting ≠ interpolation: the fitted curve need not pass through any data point.

   </blockquote>
   </details>

38. **Which method always converges?** *[nipu bhai mcq 675]*  
   (a) Bisection  
   (b) Newton-Raphson  
   (c) Secant  
   (d) None

   answer: a — Bisection  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Bisection.** If the function is continuous and changes sign on the starting interval, bisection is guaranteed to converge to a root.

   The *bisection method* finds a root of $f(x) = 0$. You start with an interval $[a, b]$ where $f(a)$ and $f(b)$ have opposite signs. By the *Intermediate Value Theorem*, a continuous function must cross zero somewhere between them. Then:

   - Step 1: Find the midpoint $m = (a + b)/2$.
   - Step 2: Keep the half where the sign change still happens.
   - Step 3: Repeat.

   The root always stays trapped inside the interval, and the interval width halves every step. After $n$ steps the error is at most $(b - a)/2^n$, so it can never fail. Example: for $x^3 - x - 2$ on [1, 2], 20 steps shrink the interval to about $10^{-6}$ and give the root ≈ 1.52138.

   ![Bisection method: the interval around the red root is halved again and again, shown by shrinking braces](images/math-bisection-method-halving-interval.png)
   *Figure: Each bisection step keeps the half that still contains the sign change. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (b) Newton-Raphson is fast but can diverge or cycle with a bad starting guess or when $f'(x) = 0$.
   - (c) Secant method is also an *open* method (no bracket), so it can diverge.
   - (d) None is wrong because bisection does always converge.

   **Remember for the exam:**

   | Method | Convergence order | Always converges? |
   |---|---|---|
   | Bisection | 1 (linear) | Yes (bracketing) |
   | Regula Falsi | 1 (linear) | Yes (bracketing) |
   | Secant | ≈ 1.618 | No |
   | Newton-Raphson | 2 (quadratic) | No |

   - Bisection is the **slowest** but the **safest**.

   </blockquote>
   </details>

39. **Condition for stability in numerical ODE:** *[nipu bhai mcq 675]*  
   (a) Step size is very large  
   (b) Step size small  
   (c) Any step size  
   (d) None

   answer: b — Step size small  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Step size small.** For ordinary explicit methods such as Euler's method, the step size $h$ must be small enough, or the numerical answer blows up.

   *Stability* means that small errors (from rounding or from earlier steps) do not grow as the method marches forward. The standard test uses the equation $y' = \lambda y$ with $\lambda < 0$, whose true solution decays to zero. Euler's method gives

   $y_{n+1} = (1 + h\lambda)\,y_n$

   So each step multiplies the answer by $(1 + h\lambda)$. The numbers stay under control only if $|1 + h\lambda| \le 1$, which means $h \le 2/|\lambda|$.

   Check with $\lambda = -50$ (limit $h < 0.04$):
   - $h = 0.05$: factor $= -1.5$, and after 20 steps $y \approx 3325$ — it exploded.
   - $h = 0.01$: factor $= 0.5$, and $y$ decays to almost 0 — correct behaviour.

   **Why the other options are wrong:**
   - (a) A very large $h$ makes $|1 + h\lambda| > 1$, so errors grow and the method diverges.
   - (c) Explicit methods are only *conditionally stable*, so not every step size works.
   - (d) None is wrong because (b) is the usual condition.

   **Remember for the exam:**
   - *Conditionally stable*: stable only for small $h$ (explicit Euler, explicit RK methods).
   - *Unconditionally stable / A-stable*: stable for any $h$ (implicit/backward Euler, trapezoidal method).
   - A *stiff* equation has a very fast-decaying part that forces explicit methods to use tiny steps; implicit methods are used for stiff problems.
   - Small $h$ also reduces truncation error, but too small an $h$ increases round-off error.

   </blockquote>
   </details>

40. **Condition number of a matrix measures:** *[nipu bhai mcq 675]*  
   (a) Accuracy  
   (b) Stability  
   (c) Sensitivity of solution  
   (d) None

   answer: c — Sensitivity of solution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Sensitivity of solution.** The condition number tells how much the solution $x$ of $Ax = b$ can change when the data $A$ or $b$ change a little.

   For a square, invertible matrix $A$, the *condition number* is

   $\kappa(A) = \|A\| \cdot \|A^{-1}\|$

   where $\|\cdot\|$ is a matrix *norm* (a measure of the matrix's size). It gives a bound:

   relative change in $x$ ≤ $\kappa(A)$ × relative change in $b$

   So $\kappa(A)$ works like an *amplifier* of input errors. If $\kappa = 10^4$, a 0.01% error in the data can become up to a 100% error in the answer.

   Example: $A = \begin{pmatrix}1 & 1\\ 1 & 1.0001\end{pmatrix}$ has $\kappa_\infty \approx 40{,}000$. With $b = (2, 2.0001)$ the solution is $(1, 1)$. Change $b$ to $(2, 2.0002)$ — a tiny change — and the solution jumps to $(0, 2)$.

   **Why the other options are wrong:**
   - (a) Accuracy depends on both the problem and the method; the condition number describes only the problem's sensitivity.
   - (b) Stability is a property of an algorithm (whether it lets errors grow), not of the matrix.
   - (d) None is wrong because (c) is correct.

   **Remember for the exam:**
   - $\kappa(A) \ge 1$ always; $\kappa(I) = 1$ (perfect).
   - Small κ (near 1) → **well-conditioned**; large κ → **ill-conditioned**.
   - Singular matrix → $\kappa = \infty$.
   - In the 2-norm, κ = largest singular value ÷ smallest singular value.
   - Rule of thumb: you may lose about $\log_{10}\kappa$ correct digits.

   </blockquote>
   </details>

41. **Ill-conditioned system means:** *[nipu bhai mcq 675]*  
   (a) Large condition number  
   (b) Small condition number  
   (c) No solution  
   (d) None

   answer: a — Large condition number  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Large condition number.** A system is called ill-conditioned when its matrix has a large condition number, so tiny changes in the data cause big changes in the solution.

   The *condition number* $\kappa(A) = \|A\|\,\|A^{-1}\|$ measures how sensitive the solution of $Ax = b$ is to small changes in $A$ or $b$.

   - κ close to 1 → **well-conditioned**: small input error gives small output error.
   - κ very large → **ill-conditioned**: the matrix is "almost singular", so small input errors are magnified.

   Example: the system $x + y = 2$, $x + 1.0001y = 2.0001$ has solution $x = 1, y = 1$. Its matrix has $\kappa \approx 40{,}000$. Change the right side to 2.0002 and the solution becomes $x = 0, y = 2$. Geometrically, the two lines are almost parallel, so a tiny shift moves the crossing point far away.

   **Why the other options are wrong:**
   - (b) A small condition number means the system is **well**-conditioned.
   - (c) An ill-conditioned system still has a unique solution; it is just very sensitive. "No solution" happens for an inconsistent system.
   - (d) None is wrong because (a) is correct.

   **Remember for the exam:**
   - Ill-conditioning is a property of the **problem**, not of the method. Changing the method cannot cure it; using higher precision or rescaling can help.
   - Signs: determinant very small compared with the entries, rows nearly proportional, lines nearly parallel.
   - The *Hilbert matrix* is the classic ill-conditioned example.
   - Singular matrix → κ = ∞.

   </blockquote>
   </details>

42. **Numerical method is said to be consistent if:** *[nipu bhai mcq 675]*  
   (a) Error → 0 when h → 0  
   (b) Error grows  
   (c) Stable always  
   (d) None

   answer: a — Error → 0 when h → 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Error → 0 when h → 0.** A method is *consistent* when its truncation error disappears as the step size becomes smaller and smaller.

   A numerical method replaces an exact equation (such as an ODE or PDE) with a discrete formula that uses a step size $h$. The *local truncation error* is what is left over when you put the exact solution into that formula. The method is **consistent** if this error goes to zero as $h \to 0$ (for ODE methods: the error per step divided by $h$ tends to zero). In simple words, as the grid gets finer, the formula really becomes the original equation.

   Example: Euler's method has local error $\frac{h^2}{2}y''$. Divided by $h$ this is $\frac{h}{2}y''$, which tends to 0 as $h \to 0$. So Euler's method is consistent.

   **Why the other options are wrong:**
   - (b) If the error grows, the method is unstable or useless, not consistent.
   - (c) "Stable always" describes stability, a different property.
   - (d) None is wrong because (a) is correct.

   **Remember for the exam:**

   | Property | Meaning |
   |---|---|
   | Consistency | Truncation error → 0 as h → 0 (formula matches the equation) |
   | Stability | Errors do not grow without bound as steps continue |
   | Convergence | Numerical solution → exact solution as h → 0 |

   - **Lax equivalence theorem:** for a well-posed linear problem, consistency + stability ⇔ convergence.
   - Consistency alone is not enough; an unstable consistent method still fails.

   </blockquote>
   </details>

43. **Numerical method is stable if:** *[nipu bhai mcq 675]*  
   (a) Error grows rapidly  
   (b) Error does not grow  
   (c) Error is ignored  
   (d) None

   answer: b — Error does not grow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Error does not grow.** A numerical method is *stable* when small errors made at one step stay small (bounded) in later steps instead of being amplified.

   Every computer calculation brings tiny errors: *round-off error* from limited digits, and *truncation error* from the method itself. A method repeats its formula many times, so an error made early is carried into every later step. If each step multiplies the old error by a number bigger than 1 in size, the error grows like $1.5, 2.25, 3.4, \dots$ and soon swamps the answer. That method is **unstable**. If the multiplier stays at most 1 in size, the error stays bounded, and the method is **stable**.

   Example: Euler's method on $y' = -50y$ multiplies each step by $(1 - 50h)$. With $h = 0.01$ the factor is 0.5 (stable, errors shrink). With $h = 0.05$ the factor is $-1.5$ (unstable, the answer grew to about 3325 in 20 steps).

   **Why the other options are wrong:**
   - (a) Rapidly growing error is the definition of **instability**.
   - (c) Ignoring error is not a property of any method.
   - (d) None is wrong because (b) is correct.

   **Remember for the exam:**
   - Consistent + stable ⇒ convergent (Lax equivalence theorem).
   - *Conditionally stable*: stable only for small step size (explicit Euler).
   - *Unconditionally stable*: stable for any step size (implicit Euler, Crank–Nicolson).
   - Stability is about the **method**; conditioning is about the **problem**.

   </blockquote>
   </details>

44. **Order of accuracy of trapezoidal rule is:** *[nipu bhai mcq 675]*  
   (a) First order  
   (b) Second order  
   (c) Third order  
   (d) Fourth order

   answer: b — Second order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Second order.** The composite trapezoidal rule has error proportional to $h^2$, so it is second-order accurate.

   The *trapezoidal rule* estimates $\int_a^b f(x)\,dx$ by joining the end points of each strip with a straight line and adding the areas of the trapezoids:

   $\int_a^b f(x)\,dx \approx \frac{h}{2}\left[y_0 + 2(y_1 + y_2 + \dots + y_{n-1}) + y_n\right]$

   ![Trapezoidal rule: the blue curve between a and b is replaced by a red straight line joining its end points](images/math-trapezoidal-rule-straight-line.png)
   *Figure: The trapezoidal rule replaces the curve by a straight line. Source: Wikimedia Commons.*

   Because a straight line is a degree-1 polynomial, the rule is exact only for linear functions. The error for one strip is $-\frac{h^3}{12}f''(\xi)$. Adding $n = (b-a)/h$ strips gives the total error $-\frac{(b-a)h^2}{12}f''(\xi)$, which is **O(h²)**. "Order of accuracy" means this power of $h$, so the rule is **second order**.

   Check: for $\int_0^1 e^x dx$, going from 8 to 16 strips cut the error by about 4 times ($2^2$).

   **Why the other options are wrong:**
   - (a) First order fits the rectangle (left/right point) rule.
   - (c) Third order is the power in the error of a single strip ($h^3$), not the order of the rule.
   - (d) Fourth order belongs to Simpson's rules.

   **Remember for the exam:**

   | Rule | Fits | Composite error | Exact for |
   |---|---|---|---|
   | Trapezoidal | straight line | O(h²) | degree ≤ 1 |
   | Simpson's 1/3 | parabola (n even) | O(h⁴) | degree ≤ 3 |
   | Simpson's 3/8 | cubic (n multiple of 3) | O(h⁴) | degree ≤ 3 |

   </blockquote>
   </details>

45. **Order of accuracy of Simpson’s 1/3 rule is:** *[nipu bhai mcq 675]*  
   (a) O(h²)  
   (b) O(h³)  
   (c) O(h⁴)  
   (d) O(h)

   answer: c — O(h⁴)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(h⁴).** The composite Simpson's 1/3 rule has error proportional to $h^4$, so it is fourth-order accurate.

   *Simpson's 1/3 rule* estimates an integral by fitting a **parabola** through every three neighbouring points (so the number of strips $n$ must be even):

   $\int_a^b f(x)\,dx \approx \frac{h}{3}\left[y_0 + 4(y_1 + y_3 + \dots) + 2(y_2 + y_4 + \dots) + y_n\right]$

   For one pair of strips the error is $-\frac{h^5}{90}f^{(4)}(\xi)$. There are $n/2$ such pairs, so the total error is $-\frac{(b-a)h^4}{180}f^{(4)}(\xi)$, which is **O(h⁴)**. Because the error depends on the fourth derivative, the rule is exact for every polynomial up to degree 3 (cubics), even though it fits only parabolas — a nice bonus from symmetry.

   Check: for $\int_0^1 e^x dx$, going from 8 to 16 strips cut the error by about 16 times ($2^4$).

   **Why the other options are wrong:**
   - (a) O(h²) is the error of the trapezoidal rule.
   - (b) O(h³) is the one-strip error of the trapezoidal rule, not Simpson's order.
   - (d) O(h) is the error of the simple rectangle rule.

   **Remember for the exam:**
   - Simpson's 1/3: $n$ must be **even**; weights 1, 4, 2, 4, …, 4, 1.
   - Simpson's 3/8: $n$ must be a **multiple of 3**; also O(h⁴).
   - Trapezoidal: any $n$; O(h²).
   - Halving $h$ divides the error by 4 (trapezoidal) or by 16 (Simpson).

   </blockquote>
   </details>

46. **Advantage of bisection method:** *[nipu bhai mcq 675]*  
   (a) Very fast  
   (b) Guaranteed convergence  
   (c) Uses derivative  
   (d) None

   answer: b — Guaranteed convergence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Guaranteed convergence.** As long as $f$ is continuous and $f(a)$, $f(b)$ have opposite signs, bisection always reaches a root.

   The *bisection method* keeps a bracket $[a, b]$ that contains a root (the sign of $f$ changes across it). Each step it checks the midpoint and keeps the half where the sign change remains. The root can never escape the bracket, and the bracket width halves every step. So after $n$ steps:

   error ≤ $\dfrac{b - a}{2^n}$

   This also lets you know **in advance** how many steps you need. For example, to get error below 0.001 on an interval of width 1, you need $2^n > 1000$, so $n = 10$ steps.

   **Why the other options are wrong:**
   - (a) Bisection is actually **slow**; it gains only about one binary digit per step (linear convergence).
   - (c) It uses only signs of function values, **not** derivatives. Newton-Raphson is the one that needs $f'(x)$.
   - (d) None is wrong because (b) is correct.

   **Remember for the exam:**
   - Also called the *interval halving* or *Bolzano* method.
   - Advantages: always converges, simple, error bound known beforehand, no derivative.
   - Disadvantages: slow; needs a starting bracket with a sign change; cannot find a double root such as $x^2 = 0$ (no sign change); finds only one root if the interval has several.
   - Bisection and Regula Falsi are *bracketing* methods; Newton-Raphson and Secant are *open* methods.

   </blockquote>
   </details>

47. **Newton-Raphson may fail if:** *[nipu bhai mcq 675]*  
   (a) Initial guess is poor  
   (b) Derivative is zero  
   (c) Function not continuous  
   (d) All above

   answer: d — All above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All above.** Newton-Raphson can fail with a poor starting guess, with a zero derivative, and when the function is not continuous (or not smooth) near the root.

   The *Newton-Raphson method* draws the tangent line at the current guess and takes the point where the tangent cuts the x-axis as the next guess:

   $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$

   ![Newton-Raphson step: the red tangent at (x_n, f(x_n)) meets the x-axis at x_(n+1)](images/math-newton-raphson-tangent-step.png)
   *Figure: One Newton-Raphson step follows the tangent down to the x-axis. Source: Wikimedia Commons.*

   It works because the tangent is a good copy of the curve **near** the root. Each failure case breaks this idea:

   - **(a) Poor initial guess:** far from the root the tangent can point the wrong way. Example: for $f(x) = x^3 - 2x + 2$ starting at $x_0 = 0$, the guesses go 1, 0, 1, 0, … forever (a cycle).
   - **(b) Derivative is zero:** $f'(x_n) = 0$ means a flat tangent that never meets the x-axis, so we divide by zero. A tiny $f'$ throws the next guess very far away.
   - **(c) Function not continuous:** the method needs $f$ and $f'$ to exist and be smooth near the root; a jump or a sharp corner gives meaningless tangents.

   Since all three cause failure, (d) is correct.

   **Remember for the exam:**
   - Convergence is **quadratic** (order 2): the number of correct digits roughly doubles each step, when close to a simple root.
   - At a **multiple root** convergence drops to linear.
   - It needs $f'(x)$ every step; the Secant method avoids this (order ≈ 1.618).
   - Newton's square-root formula: $x_{n+1} = \frac{1}{2}\left(x_n + \frac{N}{x_n}\right)$.

   </blockquote>
   </details>

48. **Iterative methods are preferred for:** *[nipu bhai mcq 676]*  
   (a) Small systems  
   (b) Large systems  
   (c) Both  
   (d) None

   answer: b — Large systems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Large systems.** Iterative methods such as Jacobi and Gauss-Seidel are preferred for large systems, especially large *sparse* ones (where most matrix entries are zero).

   There are two families of methods for solving $Ax = b$:

   - *Direct methods* (Gaussian elimination, LU decomposition) give the answer in a fixed number of steps — about $n^3/3$ operations for $n$ equations. During elimination, many zero entries become non-zero (called *fill-in*), so memory use explodes for big sparse matrices.
   - *Iterative methods* start from a guess and improve it again and again. Each round only multiplies by the matrix, so they touch only the non-zero entries and keep the original sparse storage. You can stop as soon as the answer is accurate enough.

   For a system with a million unknowns (common in engineering simulations), direct methods are far too costly, while iterative methods work well.

   **Why the other options are wrong:**
   - (a) For small systems, direct methods are fast, exact (up to round-off) and need no convergence check, so they are preferred.
   - (c) "Both" is wrong because for small systems the direct method is usually the better choice.
   - (d) None is wrong because (b) is correct.

   **Remember for the exam:**
   - **Jacobi:** uses only old values in each round; easy to run in parallel.
   - **Gauss-Seidel:** uses each new value at once; usually converges about twice as fast as Jacobi.
   - Sufficient condition for convergence of both: matrix is **strictly diagonally dominant**.
   - Gauss-Seidel also converges for symmetric positive definite matrices.
   - SOR (successive over-relaxation) speeds up Gauss-Seidel.

   </blockquote>
   </details>

49. **Least square method minimizes:** *[nipu bhai mcq 676]*  
   (a) Absolute error  
   (b) Maximum error  
   (c) Sum of squared error  
   (d) None

   answer: c — Sum of squared error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Sum of squared error.** The least squares criterion picks the curve that makes $\sum e_i^2$, the sum of the squared residuals, as small as possible.

   For each data point, the *residual* (error) is $e_i = y_i - f(x_i)$, the vertical gap between the observed value and the fitted curve. The least squares method chooses the constants of $f$ to minimise

   $S = \sum_{i=1}^{n} e_i^2$

   Why square?

   - Squares are always positive, so errors above and below the curve cannot cancel.
   - Big errors are punished more than small ones.
   - $S$ is a smooth function, so setting its derivatives to zero gives simple linear **normal equations**.

   Example: for (1, 6), (2, 5), (3, 7), (4, 10) the best line $y = 3.5 + 1.4x$ gives $S = 1.1^2 + 1.3^2 + 0.7^2 + 0.9^2 = 4.2$, the smallest possible.

   **Why the other options are wrong:**
   - (a) Minimising the sum of absolute errors is a different method, called *least absolute deviations* (L1 fitting); it has no simple formula.
   - (b) Minimising the maximum error is the *minimax* or *Chebyshev* criterion.
   - (d) None is wrong because (c) is correct.

   **Remember for the exam:**

   | Criterion | Minimises | Name |
   |---|---|---|
   | L2 | Σ e² | Least squares |
   | L1 | Σ \|e\| | Least absolute deviation |
   | L∞ | max \|e\| | Minimax / Chebyshev |

   - Least squares is sensitive to outliers because squaring enlarges big errors.

   </blockquote>
   </details>

50. **Truncation error arises due to:** *[nipu bhai mcq 675]*  
   (a) Approximating infinite series  
   (b) Limited storage  
   (c) Data loss  
   (d) None

   answer: a — Approximating infinite series  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Approximating infinite series.** Truncation error appears when an infinite (or very long) mathematical process is cut off after a finite number of steps.

   Many formulas in mathematics are exact only if you go on forever. For example,

   $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$

   A computer cannot add infinitely many terms, so we stop after a few. The part we throw away is the **truncation error**. For $e^1$ with 4 terms we get $1 + 1 + 0.5 + 0.1667 = 2.6667$, while the true value is 2.71828…, so the truncation error is about 0.0516. The same idea explains the errors of numerical methods: Euler's method keeps only two Taylor terms, the trapezoidal rule replaces a curve by a line, and so on. Truncation error exists even if the computer had perfect arithmetic; it comes from the **method**.

   **Why the other options are wrong:**
   - (b) Limited storage (a fixed number of digits) causes **round-off error**, not truncation error.
   - (c) Data loss is not a standard type of numerical error.
   - (d) None is wrong because (a) is correct.

   **Remember for the exam:**

   | Error type | Cause | Example |
   |---|---|---|
   | Truncation | cutting an infinite process | stopping a Taylor series |
   | Round-off | finite digits in the machine | 1/3 stored as 0.3333 |
   | Inherent / data | error already in the input | measured values |
   | Blunder | human mistake | wrong formula |

   - Smaller step size $h$ → less truncation error but more steps → more round-off error. The total error is smallest at a medium $h$.
   - Absolute error = |true − approx|; relative error = absolute error ÷ |true|.

   </blockquote>
   </details>

## Mathematical Logic (26)

1. **Which of the following is/are tautology:** *[nipu bhai mcq 650]*  
   (a) (a ∨ b) → (b ∧ c)  
   (b) (a ∧ b) → (b ∨ c)  
   (c) (a ∨ b) → (b → c)  
   (d) (a → b) → (b → c)

   answer: b — (a ∧ b) → (b ∨ c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (a ∧ b) → (b ∨ c).** Whenever the left side "a and b" is true, b is true, so the right side "b or c" is also true. The implication can never be false.

   A *tautology* is a formula that is true for **every** assignment of truth values. An implication $P \to Q$ is false only in one case: $P$ true and $Q$ false. So to test an implication, ask: "Can the left side be true while the right side is false?" If not, it is a tautology.

   Write $+$ for OR, juxtaposition for AND, and $'$ for NOT, and use $P \to Q \equiv P' + Q$:

   - (a) $(a+b) \to bc = a'b' + bc$. False when $a = 1, b = 0$. **Contingency** (sometimes true, sometimes false).
   - (b) $ab \to (b+c) = a' + b' + b + c = a' + 1 + c = 1$. **Tautology.**
   - (c) $(a+b) \to (b' + c) = a'b' + b' + c = b' + c$. False when $b = 1, c = 0$. **Contingency.**
   - (d) $(a' + b) \to (b' + c) = ab' + b' + c = b' + c$. False when $b = 1, c = 0$. **Contingency.**

   A full 8-row truth table confirms: only (b) is true in all rows.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Tautology (valid) | true in every row |
   | Contradiction (unsatisfiable) | false in every row |
   | Contingency | true in some rows, false in others |
   | Satisfiable | true in at least one row |

   - $P \to Q \equiv \lnot P \lor Q$; it is false only for T → F.
   - Quick tautology pattern: $(P \land Q) \to P$ and $P \to (P \lor Q)$ are always true.

   </blockquote>
   </details>

2. **Let a. b. c. d be propositions. Assume that the equivalence a ↔ (b∨ ¬ b) and b ↔ c hold. Then the truth-value of the formula (a ∧ b) → (a ∧ c) ∨ d is always** *[nipu bhai mcq 651]*  
   (a) True  
   (b) Faise  
   (c) Same as the truth-value of b  
   (d) Same as the truth-value of d

   answer: a — True  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) True.** The first condition forces $a$ to be true, the second makes $b$ and $c$ equal, and then the formula reduces to $\lnot b \lor b \lor d$, which is always true.

   This is GATE CS 2000. Use $P \to Q \equiv \lnot P \lor Q$.

   - Step 1: $b \lor \lnot b$ is always true (law of excluded middle). Since $a \leftrightarrow (b \lor \lnot b)$ holds, $a$ = True.
   - Step 2: $b \leftrightarrow c$ holds, so $b$ and $c$ always have the same value.
   - Step 3: Put $a$ = True into $(a \land b) \to ((a \land c) \lor d)$. It becomes $b \to (c \lor d)$.
   - Step 4: Rewrite: $\lnot b \lor c \lor d$.
   - Step 5: Replace $c$ by $b$: $\lnot b \lor b \lor d$ = True $\lor\, d$ = **True**.

   The answer is the same if you read the formula as $((a \land b) \to (a \land c)) \lor d$: then the first part is $b \to c$, which is true because $b = c$. A truth-table check over all 16 rows (keeping only rows where both conditions hold) gives True every time.

   **Why the other options are wrong:**
   - (b) "False" (printed as "Faise") — the formula is never false under the given conditions.
   - (c) and (d) — the value does not depend on $b$ or $d$; it is always true.

   **Remember for the exam:**
   - $P \lor \lnot P$ = True (excluded middle); $P \land \lnot P$ = False (contradiction).
   - $P \leftrightarrow$ True means $P$ is True; $P \leftrightarrow$ False means $P$ is False.
   - $P \to Q$ is false only when $P$ = T and $Q$ = F.
   - Precedence: $\lnot$, then $\land$, then $\lor$, then $\to$, then $\leftrightarrow$.

   </blockquote>
   </details>

3. **The following propositional statement is (P → (Q ∨ R)) ((P ∧ Q) → R)** *[nipu bhai mcq 651]*  
   (a) Satisfiable but not valid  
   (b) Valid  
   (c) A contradiction  
   (d) None of the above

   answer: a — Satisfiable but not valid  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Satisfiable but not valid.** The statement $(P \to (Q \lor R)) \to ((P \land Q) \to R)$ is true for most assignments but false for $P$ = T, $Q$ = T, $R$ = F.

   This is GATE CS 2004. The printed question has lost the main "→" between the two brackets; the intended statement is $(P \to (Q \lor R)) \to ((P \land Q) \to R)$.

   Some terms first:
   - *Valid* (tautology): true for every assignment.
   - *Satisfiable*: true for at least one assignment.
   - *Contradiction*: true for no assignment.

   **Find a falsifying row.** An implication is false only when its left side is true and its right side is false.
   - Right side $(P \land Q) \to R$ is false only when $P$ = T, $Q$ = T, $R$ = F.
   - Left side with these values: $P \to (Q \lor R)$ = T → (T ∨ F) = T → T = **T**.
   - So the whole statement is T → F = **False**. Hence it is **not valid**.

   **Find a true row.** Take $P$ = F: the right side $(F \land Q) \to R$ is true, so the whole statement is true. Hence it is **satisfiable**.

   Algebra gives the same: the statement simplifies to $\lnot P \lor \lnot Q \lor R$, which is false only in that one row. The 8-row truth table confirms 7 true rows and 1 false row.

   **Why the other options are wrong:**
   - (b) Not valid, because one row is false.
   - (c) Not a contradiction, because 7 rows are true.
   - (d) None is wrong because (a) fits.

   **Remember for the exam:**
   - Valid ⇒ satisfiable, but satisfiable ⇏ valid.
   - $F$ is valid ⇔ $\lnot F$ is unsatisfiable.
   - To prove "not valid", one falsifying row is enough.

   </blockquote>
   </details>

4. **Consider the following well-formed formulae:** *[nipu bhai mcq 653]*  
   I. ∀x (P(x))
   II. ¬∃x (P(x))
   III. ¬∃x(¬P(x))
   IV. ∃x(¬P(x))
   Which of the above are equivalent?

   (a) I and III  
   (b) I and IV  
   (c) II and III  
   (d) II and IV

   answer: a — I and III  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) I and III.** As printed, formula I is $\forall x\,P(x)$, and formula III, $\lnot\exists x\,\lnot P(x)$, means exactly the same thing: "there is no x for which P fails" = "P holds for every x".

   The key tool is the pair of *De Morgan laws for quantifiers*. Pushing a NOT ($\lnot$) through a quantifier flips the quantifier:

   - $\lnot \forall x\,P(x) \equiv \exists x\,\lnot P(x)$
   - $\lnot \exists x\,P(x) \equiv \forall x\,\lnot P(x)$

   Apply them to each printed formula:

   | Formula | Simplified | Meaning |
   |---|---|---|
   | I. $\forall x\,P(x)$ | $\forall x\,P(x)$ | P is true for all x |
   | II. $\lnot\exists x\,P(x)$ | $\forall x\,\lnot P(x)$ | P is false for all x |
   | III. $\lnot\exists x\,\lnot P(x)$ | $\forall x\,P(x)$ | P is true for all x |
   | IV. $\exists x\,\lnot P(x)$ | $\exists x\,\lnot P(x)$ | P is false for some x |

   So I and III are equivalent. A brute-force check of every predicate on domains of size 1 to 3 confirms that only the pair (I, III) always agrees.

   Note: in the original GATE CS 2009 question, formula I is $\lnot\forall x\,P(x)$. That equals IV, so the official answer there is (b) I and IV. The printed question has lost the $\lnot$ in I, which changes the answer to (a).

   **Why the other options are wrong (as printed):**
   - (b) I says "all x satisfy P", IV says "some x fails P" — they are exact opposites.
   - (c) II is "all x fail P", III is "all x satisfy P" — different.
   - (d) II is "all fail", IV is "some fail" — II implies IV, but not the other way.

   **Remember for the exam:**
   - $\forall x\,P(x) \equiv \lnot\exists x\,\lnot P(x)$ and $\exists x\,P(x) \equiv \lnot\forall x\,\lnot P(x)$.
   - "Not all are P" = "some are not P".

   </blockquote>
   </details>

5. **Which one of the following is NOT logically equivalent to ¬∃x(∀y(α) ∀z(β))** *[nipu bhai mcq 654]*  
   (a) ∀x(∃z(¬β) → ∀y(α))  
   (b) ∀x(∃z(β) → ∃y(¬α))  
   (c) ∀x(∀y(α) → ∀z(¬β))  
   (d) ∀x(∃y(¬α) → ∃z(¬β))

   answer: a — ∀x(∃z(¬β) → ∀y(α))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ∀x(∃z(¬β) → ∀y(α)).** This is the answer in the usual key for GATE CS 2013. Option (a) simplifies to "P or Q", while the given formula means "not both P and Q".

   The given formula is $\lnot\exists x\,(\forall y(\alpha) \land \forall z(\beta))$ (the printed question has lost the ∧). Let $P = \forall y(\alpha)$ and $Q = \forall z(\beta)$. Then $\lnot P = \exists y(\lnot\alpha)$ and $\lnot Q = \exists z(\lnot\beta)$.

   - Given: $\lnot\exists x(P \land Q) \equiv \forall x\,\lnot(P \land Q) \equiv \forall x(\lnot P \lor \lnot Q) \equiv \forall x(P \to \lnot Q)$.
   - (a) $\forall x(\lnot Q \to P) \equiv \forall x(Q \lor P)$. When $P$ and $Q$ are both true this is true, but the given formula is false. **Not equivalent.**

   Use $X \to Y \equiv \lnot X \lor Y$ for the rest. In the original GATE options:
   - (b) $\forall x(\forall z(\beta) \to \exists y(\lnot\alpha)) = \forall x(Q \to \lnot P)$ — equivalent.
   - (c) $\forall x(\forall y(\alpha) \to \exists z(\lnot\beta)) = \forall x(P \to \lnot Q)$ — equivalent.
   - (d) $\forall x(\lnot P \to \lnot Q) = \forall x(P \lor \lnot Q)$ — also **not** equivalent.

   **Ambiguity:** because (d) is also not equivalent, GATE 2013 gave marks to everyone for this question. In this printed copy, (b) has $\exists z(\beta)$ and (c) has $\forall z(\lnot\beta)$ instead of the original $\forall z(\beta)$ and $\exists z(\lnot\beta)$. That makes them non-equivalent too (a brute-force check on a 2-element domain confirms this). So (a) is the intended answer, but the question is flawed.

   **Remember for the exam:**
   - $\lnot\exists x\,F \equiv \forall x\,\lnot F$; $\lnot\forall x\,F \equiv \exists x\,\lnot F$.
   - $\lnot(P \land Q) \equiv \lnot P \lor \lnot Q \equiv P \to \lnot Q \equiv Q \to \lnot P$.
   - $\lnot P \to Q \equiv P \lor Q$ (not the same as $\lnot P \lor \lnot Q$).

   </blockquote>
   </details>

6. **The CORRECT formula for the sentence, "not all rainy days are cold" is** *[nipu bhai mcq 654]*  
   (a) ∃d(Rainy (d)∧~Cold (d))  
   (b) ∀d(~Rainy (d)→Cold (d))  
   (c) ∃d(~Rainy (d)→ Cold (d))  
   (d) ∃d(Rainy (d)∧ Cold (d))

   answer: a — ∃d(Rainy (d)∧~Cold (d))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ∃d(Rainy(d) ∧ ~Cold(d)).** "Not all rainy days are cold" means "there is at least one rainy day that is not cold".

   This is GATE CS 2014 (Set 3). Translate step by step:

   - Step 1: "All rainy days are cold" is $\forall d\,(\text{Rainy}(d) \to \text{Cold}(d))$. With "all … are …", use $\forall$ with $\to$.
   - Step 2: Put "not" in front: $\lnot\forall d\,(\text{Rainy}(d) \to \text{Cold}(d))$.
   - Step 3: Move the NOT inside; $\lnot\forall$ becomes $\exists\lnot$: $\exists d\,\lnot(\text{Rainy}(d) \to \text{Cold}(d))$.
   - Step 4: Use $\lnot(P \to Q) \equiv P \land \lnot Q$: $\exists d\,(\text{Rainy}(d) \land \lnot\text{Cold}(d))$.

   In plain words: some day is rainy and is not cold. That is option (a). A brute-force check on small domains confirms that (a) has exactly the same truth value as "not all rainy days are cold" in every case.

   **Why the other options are wrong:**
   - (b) $\forall d(\lnot\text{Rainy}(d) \to \text{Cold}(d))$ says "every day that is not rainy is cold" — a different claim.
   - (c) $\exists d(\lnot\text{Rainy}(d) \to \text{Cold}(d))$ is true if any day is rainy or cold — far too weak.
   - (d) $\exists d(\text{Rainy}(d) \land \text{Cold}(d))$ says "some rainy day **is** cold". It can be true even when all rainy days are cold, so it does not capture "not all".

   **Remember for the exam:**

   | English | Logic |
   |---|---|
   | All A are B | ∀x(A(x) → B(x)) |
   | Some A are B | ∃x(A(x) ∧ B(x)) |
   | No A is B | ∀x(A(x) → ¬B(x)) |
   | Not all A are B | ∃x(A(x) ∧ ¬B(x)) |

   - Rule: ∀ goes with →, ∃ goes with ∧.

   </blockquote>
   </details>

7. **Which one of the following is Not equivalent to p ↔ q?** *[nipu bhai mcq 654]*  
   (a) (¬p ∨ q) ∧ (p∨ ¬q)  
   (b) (¬p ∨ q) ∧ (p → q)  
   (c) (¬p ∧ q) ∨ (p∧ ¬q)  
   (d) (¬p ∧ ¬q) ∨ (p ∧ q)

   answer: c — (¬p ∧ q) ∨ (p∧ ¬q)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) (¬p ∧ q) ∨ (p ∧ ¬q).** This is the exclusive-OR of p and q ($p \oplus q$), which is true exactly when p and q are **different** — the opposite of $p \leftrightarrow q$.

   $p \leftrightarrow q$ (the *biconditional*, "if and only if") is true when p and q have the **same** value. Compare every option with a truth table:

   | p | q | p ↔ q | (a) | (b) printed | (c) | (d) |
   |---|---|---|---|---|---|---|
   | T | T | T | T | T | F | T |
   | T | F | F | F | F | T | F |
   | F | T | F | F | T | T | F |
   | F | F | T | T | T | F | T |

   - (a) $(\lnot p \lor q) \land (p \lor \lnot q) = (p \to q) \land (q \to p) = p \leftrightarrow q$. Equivalent.
   - (c) $p'q + pq' = p \oplus q$. It differs from $p \leftrightarrow q$ in **every** row — it is actually $\lnot(p \leftrightarrow q)$.
   - (d) $p'q' + pq$ is the standard "both same" form of $p \leftrightarrow q$. Equivalent.

   **Ambiguity:** this is GATE CS 2015 (Set 1). In the original, option (b) is $(\lnot p \lor q) \land (q \to p)$, which equals $p \leftrightarrow q$. Here it is printed as $(\lnot p \lor q) \land (p \to q)$, which is just $p \to q$ and is also not equivalent (see the F, T row). The intended answer is (c).

   **Remember for the exam:**
   - $p \leftrightarrow q \equiv (p \to q) \land (q \to p) \equiv (p \land q) \lor (\lnot p \land \lnot q)$ — this is XNOR.
   - $p \oplus q \equiv (p \land \lnot q) \lor (\lnot p \land q) \equiv \lnot(p \leftrightarrow q)$ — this is XOR.
   - $p \to q \equiv \lnot p \lor q \equiv \lnot q \to \lnot p$ (contrapositive).

   </blockquote>
   </details>

8. **Consider the first-order logic sentence F: ∀x(∃y R(x, y)). Assuming non-empty logical domains, which of the sentences below are implied by F?** *[nipu bhai mcq 655]*  
   I. ∃y(∃x R(x, y))
   II. ∃y(∀x R(x, y))
   III. ∀y(∃x R(x, y))
   IV. ¬∃x(∀y ¬R(x, y))

   (a) IV only  
   (b) I and IV only  
   (c) II only  
   (d) II and III only

   answer: b — I and IV only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) I and IV only.** "Every x has some y with R(x, y)" implies that some pair is related (I), and it is exactly the same as "no x is related to nothing" (IV).

   F is $\forall x\,\exists y\,R(x, y)$: for every x you can find at least one y with R(x, y). (This is GATE CS 2017 Set 1; GATE also states that domains are non-empty.)

   - **I. $\exists y\,\exists x\,R(x, y)$ — implied.** The domain is non-empty, so pick any x. F gives a y with R(x, y). So at least one related pair exists. (Two ∃ can be swapped freely.)
   - **II. $\exists y\,\forall x\,R(x, y)$ — not implied.** This says one single y works for every x. F lets each x choose its own y. Example: R(x, y) means "y = x" on {1, 2}. F is true, but no single y equals both 1 and 2.
   - **III. $\forall y\,\exists x\,R(x, y)$ — not implied.** This says every y is reached by some x. Example: domain {1, 2}, R true only for (1, 1) and (2, 1). F holds, but y = 2 is never reached.
   - **IV. $\lnot\exists x\,\forall y\,\lnot R(x, y)$ — implied.** Push the NOT inside: $\forall x\,\lnot\forall y\,\lnot R(x,y) \equiv \forall x\,\exists y\,R(x, y)$, which is F itself.

   A brute-force check of every relation on domains of size 1 to 3 confirms: whenever F is true, I and IV are always true, while II and III can be false.

   **Remember for the exam:**
   - $\exists y\,\forall x \Rightarrow \forall x\,\exists y$ is always true; the reverse is **not**.
   - Same quantifiers commute: $\forall x\forall y = \forall y\forall x$, $\exists x\exists y = \exists y\exists x$.
   - Mixed quantifiers ($\forall\exists$ vs $\exists\forall$) cannot be swapped.
   - Example: "everyone loves someone" ($\forall x\exists y$) is weaker than "someone is loved by everyone" ($\exists y\forall x$).

   </blockquote>
   </details>

9. **Let p, q and r be propositions and the expression (p → q) → r be a contradiction. Then, the expression (r → p) → g is** *[nipu bhai mcq 655]*  
   (a) A tautology  
   (b) A contradiction  
   (c) Always TRUE when p is FALSE  
   (d) Always TRUE when a is TRUE

   answer: d — Always TRUE when a is TRUE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Always TRUE when q is TRUE.** (The printed "g" and "a" are typos for q.) Since $r$ must be false, $(r \to p) \to q$ reduces to just $q$.

   This is GATE CS 2017 (Set 1). Use the rule: $X \to Y$ is false **only** when $X$ = T and $Y$ = F.

   - Step 1: $(p \to q) \to r$ is a contradiction (false). So $(p \to q)$ = T and $r$ = F.
   - Step 2: $p \to q$ = T allows three cases: (p, q) = (F, F), (F, T) or (T, T).
   - Step 3: Now look at $(r \to p) \to q$. With $r$ = F, the part $r \to p$ = F → p = **T**.
   - Step 4: So $(r \to p) \to q$ = T → q = **q**. Its value is simply the value of q.

   Check the three allowed cases (r = F):

   | p | q | (r → p) → q |
   |---|---|---|
   | F | F | F |
   | F | T | T |
   | T | T | T |

   It is true exactly when q is true.

   **Why the other options are wrong:**
   - (a) Not a tautology — it is false in the row p = F, q = F.
   - (b) Not a contradiction — it is true when q = T.
   - (c) "Always true when p is false" fails: p = F, q = F gives false.

   **Remember for the exam:**
   - $X \to Y$ false ⇔ X = T and Y = F. Use this to work backwards from "contradiction".
   - F → anything = T (vacuous truth); anything → T = T.
   - T → Y = Y.
   - $X \to Y \equiv \lnot X \lor Y$.

   </blockquote>
   </details>

10. **Which of the following propositions is tautology?** *[nipu bhai mcq 752]*  
   (a) (p v q)→q  
   (b) p v (q→p)  
   (c) p v (p→q)  
   (d) Both (b) & (c)

   answer: c — p v (p→q)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) p ∨ (p → q).** If p is true, the first part is true. If p is false, then $p \to q$ is true. Either way the whole formula is true.

   A *tautology* is a formula that is true for every assignment of truth values. Use $p \to q \equiv \lnot p \lor q$:

   - (c) $p \lor (p \to q) = p \lor \lnot p \lor q = \text{T} \lor q = \text{T}$. **Tautology.**
   - (a) $(p \lor q) \to q = \lnot(p \lor q) \lor q = (\lnot p \land \lnot q) \lor q = \lnot p \lor q$. False when p = T, q = F.
   - (b) $p \lor (q \to p) = p \lor \lnot q \lor p = p \lor \lnot q$. False when p = F, q = T.

   Truth table:

   | p | q | (a) (p∨q)→q | (b) p∨(q→p) | (c) p∨(p→q) |
   |---|---|---|---|---|
   | T | T | T | T | T |
   | T | F | **F** | T | T |
   | F | T | T | **F** | T |
   | F | F | T | T | T |

   Only (c) has T in every row.

   **Why the other options are wrong:**
   - (a) Fails at p = T, q = F.
   - (b) Fails at p = F, q = T.
   - (d) "Both (b) and (c)" is wrong because (b) is not a tautology.

   **Remember for the exam:**
   - Key tautologies: $p \lor \lnot p$; $p \to p$; $p \to (p \lor q)$; $(p \land q) \to p$.
   - *Modus ponens*: $(p \land (p \to q)) \to q$ is a tautology.
   - *Contrapositive*: $(p \to q) \leftrightarrow (\lnot q \to \lnot p)$ is a tautology.
   - Quick test: try to make the formula false; if you cannot, it is a tautology.

   </blockquote>
   </details>

11. **Which of the proposition is p^ (~ p v q) is** *[nipu bhai mcq 752]*  
   (a) A tautology  
   (b) A contradiction  
   (c) Logically equivalent to p ^ q  
   (d) All of above

   answer: c — Logically equivalent to p ^ q  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Logically equivalent to p ∧ q.** Using the distributive law, p ∧ (¬p ∨ q) simplifies to p ∧ q.

   **Why it is right**

   Step 1: Distribute p over the bracket: p ∧ (¬p ∨ q) ≡ (p ∧ ¬p) ∨ (p ∧ q).

   Step 2: p ∧ ¬p can never be true (a statement and its opposite cannot both hold). So it is F (false).

   Step 3: F ∨ (p ∧ q) ≡ p ∧ q, because OR-ing with false changes nothing (identity law).

   | p | q | ¬p ∨ q | p ∧ (¬p ∨ q) | p ∧ q |
   |---|---|---|---|---|
   | T | T | T | T | T |
   | T | F | F | F | F |
   | F | T | T | F | F |
   | F | F | T | F | F |

   The last two columns match in every row, so the two formulas are *logically equivalent*.

   **Why the other options are wrong**

   - (a) A *tautology* is true in every row. This formula is false in three rows.
   - (b) A *contradiction* is false in every row. This formula is true when p = q = T.
   - (d) Only (c) holds, so "All of above" is wrong.

   **Remember for the exam**

   - Tautology: always true (e.g. p ∨ ¬p). Contradiction: always false (e.g. p ∧ ¬p). Contingency: sometimes true, sometimes false.
   - This formula is a contingency.
   - Absorption-style results: p ∧ (¬p ∨ q) ≡ p ∧ q and p ∨ (¬p ∧ q) ≡ p ∨ q.
   - Absorption laws: p ∧ (p ∨ q) ≡ p and p ∨ (p ∧ q) ≡ p.

   </blockquote>
   </details>

12. **Which of the following is/are tautology?** *[nipu bhai mcq 752]*  
   (a) a v b → b ^ c  
   (b) a ^ b → b v c  
   (c) a v b → (b → c)  
   (d) None of these

   answer: b — a ^ b → b v c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) a ∧ b → b ∨ c.** If a ∧ b is true, then b is true, so b ∨ c is also true. The implication can never be false, so it is a tautology.

   **Why it is right**

   A *tautology* is a formula that is true for every choice of truth values. An implication X → Y is false in only one case: X true and Y false. So to test a tautology, try to make the left side true and the right side false.

   For (b): to make a ∧ b true we need a = T and b = T. But then b ∨ c = T. So "left true, right false" is impossible, and the formula is always true.

   **Why the other options are wrong**

   - (a) a ∨ b → b ∧ c: take a = T, b = F, c = F. The left side is T and the right side is F, so the formula is false.
   - (c) a ∨ b → (b → c): take a = T, b = T, c = F. Then a ∨ b = T but b → c = F, so the formula is false.
   - (d) "None of these" is wrong because (b) is a tautology.

   **Remember for the exam**

   - Quick tautology test for X → Y: look for a row with X = T and Y = F. If no such row exists, it is a tautology.
   - Standard tautologies: p ∧ q → p (simplification), p → p ∨ q (addition), (p ∧ (p → q)) → q (modus ponens).
   - p → q ≡ ¬p ∨ q, so (a ∧ b) → (b ∨ c) ≡ ¬a ∨ ¬b ∨ b ∨ c, which contains ¬b ∨ b and is therefore always true.

   </blockquote>
   </details>

13. **What can we correctly say about proposition P1:** *[nipu bhai mcq 752]*  
   P1 : (p v ˥q) ^ (q →r) v (r v p) [nipu bhai mcq 752]

   (a) P1 is tautology  
   (b) P1 is satisfiable  
   (c) If p is true and q is false and r is false, the P1 is true  
   (d) If p as true and q is true and r is false, then P1 is true

   answer: c — If p is true and q is false and r is false, the P1 is true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer (book key): (c) If p is true, q is false and r is false, then P1 is true.** Putting p = T, q = F, r = F makes P1 true. (Note: options (b) and (d) are also true statements, so this question has more than one correct option; the key marks (c).)

   **Why it is right**

   Read P1 with the usual precedence (∧ is done before ∨):

   P1 = [(p ∨ ¬q) ∧ (q → r)] ∨ (r ∨ p)

   Check the assignment in option (c), p = T, q = F, r = F:

   - p ∨ ¬q = T ∨ T = T
   - q → r = F → F = T (an implication with a false "if" part is true)
   - so the bracket is T ∧ T = T, and P1 = T ∨ (anything) = T.

   Simplify P1 to see the whole picture. q → r ≡ ¬q ∨ r. The whole formula reduces to p ∨ r ∨ ¬q. It is false only in the single row p = F, q = T, r = F.

   **About the other options**

   - (a) Not a tautology: p = F, q = T, r = F makes P1 false.
   - (b) *Satisfiable* means "true for at least one assignment". P1 is true in 7 of 8 rows, so (b) is also true.
   - (d) With p = T, the part r ∨ p is already T, so P1 is true. (d) is also a true statement.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Tautology (valid) | true in every row |
   | Satisfiable | true in at least one row |
   | Contradiction (unsatisfiable) | false in every row |
   | Contingency | true in some rows, false in others |

   - Every tautology is satisfiable, but not every satisfiable formula is a tautology.
   - F is valid exactly when ¬F is unsatisfiable.

   </blockquote>
   </details>

14. **˥(P → Q) is equivalent to** *[nipu bhai mcq 752]*  
   (a) P ^ ˥Q  
   (b) P ^ Q  
   (c) ˥P v Q  
   (d) None of these

   answer: a — P ^ ˥Q  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) P ∧ ¬Q.** P → Q is false only when P is true and Q is false, so its negation says exactly "P is true and Q is false".

   **Why it is right**

   Step 1: Rewrite the implication: P → Q ≡ ¬P ∨ Q.

   Step 2: Negate it: ¬(P → Q) ≡ ¬(¬P ∨ Q).

   Step 3: Apply De Morgan's law (negation turns OR into AND and flips each part): ¬(¬P ∨ Q) ≡ ¬¬P ∧ ¬Q ≡ P ∧ ¬Q.

   | P | Q | P → Q | ¬(P → Q) | P ∧ ¬Q |
   |---|---|---|---|---|
   | T | T | T | F | F |
   | T | F | F | T | T |
   | F | T | T | F | F |
   | F | F | T | F | F |

   **Why the other options are wrong**

   - (b) P ∧ Q is true in the first row, where ¬(P → Q) is false.
   - (c) ¬P ∨ Q is P → Q itself, not its negation.
   - (d) "None of these" is wrong since (a) matches.

   **Remember for the exam**

   - ¬(P → Q) ≡ P ∧ ¬Q (the negation of an "if-then" is NOT another "if-then").
   - ¬(P ↔ Q) ≡ P ⊕ Q (exclusive OR).
   - ¬(P ∧ Q) ≡ ¬P ∨ ¬Q and ¬(P ∨ Q) ≡ ¬P ∧ ¬Q (De Morgan).
   - Example: the negation of "If it rains, I stay home" is "It rains and I do not stay home".

   </blockquote>
   </details>

15. **In propositional logic , which of the following is equivalent to p → q?** *[nipu bhai mcq 752]*  
   (a) ~p → q  
   (b) ~p v q  
   (c) ~p v~ q  
   (d) p →q

   answer: b — ~p v q  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ¬p ∨ q.** p → q is false only when p is true and q is false, and ¬p ∨ q has exactly the same truth table.

   **Why it is right**

   An *implication* p → q ("if p then q") breaks only when the promise is broken: p happens but q does not. The formula ¬p ∨ q is also false only in that one case (p = T makes ¬p = F, and q = F).

   | p | q | p → q | ¬p ∨ q |
   |---|---|---|---|
   | T | T | T | T |
   | T | F | F | F |
   | F | T | T | T |
   | F | F | T | T |

   This rule (called *material implication* or *implication elimination*) is used to remove "→" from formulas before simplifying them.

   **Why the other options are wrong**

   - (a) ¬p → q ≡ p ∨ q. It is false when p = q = F, but p → q is true there.
   - (c) ¬p ∨ ¬q ≡ ¬(p ∧ q). It is false when p = q = T, but p → q is true there.
   - (d) As printed, it is p → q itself, so it is trivially "equivalent". It is most likely a misprint (perhaps q → p, the converse). The standard answer is (b).

   **Remember for the exam**

   | Form | Formula | Equivalent to p → q? |
   |---|---|---|
   | Contrapositive | ¬q → ¬p | Yes |
   | Converse | q → p | No |
   | Inverse | ¬p → ¬q | No |
   | Disjunction form | ¬p ∨ q | Yes |

   - The converse and the inverse are equivalent to each other.
   - p ↔ q ≡ (p → q) ∧ (q → p).

   </blockquote>
   </details>

16. **Which of the following is TRUE about formulae in Conjunctive Normal Form?** *[nipu bhai mcq 652]*  
   (a) For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  
   (b) For any formula, there is a truth assignment for a which all the clauses evaluate to true.  
   (c) There is a formula such that for each truth assignment at most one-fourth of the clauses evaluate to true.  
   (d) None of the above

   answer: a — For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) For any formula, there is a truth assignment for which at least half the clauses evaluate to true.** Any assignment or its exact opposite always satisfies at least half of the clauses.

   **Why it is right**

   *Conjunctive Normal Form (CNF)* is an AND of *clauses*, where each clause is an OR of *literals* (a variable or its negation). Example: (x ∨ ¬y) ∧ (¬x ∨ z) ∧ (y).

   Proof idea with an assignment and its complement:

   - Pick any truth assignment τ. Let τ' be the opposite assignment (flip every variable).
   - If a clause is false under τ, then every literal in it is false under τ. Under τ' every one of those literals becomes true, so the clause is true under τ'.
   - So every clause is true under τ or under τ' (or both). If there are m clauses, τ and τ' together satisfy at least m clauses. One of them must satisfy at least m/2.

   Another view: choose each variable randomly. A clause with k literals is false with probability (1/2)^k ≤ 1/2, so on average at least half the clauses are true.

   **Why the other options are wrong**

   - (b) Not every CNF formula is *satisfiable*. Example: x ∧ ¬x has no assignment making both clauses true.
   - (c) By the argument above, some assignment always satisfies at least half, so "at most one-fourth for every assignment" is impossible.
   - (d) Wrong because (a) is true.

   **Remember for the exam**

   - CNF = AND of ORs (product of sums). DNF = OR of ANDs (sum of products).
   - Every propositional formula can be converted to an equivalent CNF and DNF.
   - SAT (is a CNF satisfiable?) is NP-complete; 2-SAT is solvable in polynomial time.
   - A clause is true if at least one of its literals is true; the whole CNF is true only if every clause is true.

   </blockquote>
   </details>

17. **If the proposition ¬p ⇒ q is true, then the truth value of the proposition ¬ p ∨ (p ⇒ q), where ¬ is negation, '∨' is inclusive or and '⇒' is implication, is** *[nipu bhai mcq 650]*  
   (a) True  
   (b) Multiple valued  
   (c) False  
   (d) Cannot be determined

   answer: d — Cannot be determined  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Cannot be determined.** Knowing ¬p → q is true leaves three possible rows, and ¬p ∨ (p → q) is true in two of them but false in one.

   **Why it is right**

   Step 1: Simplify the given fact. ¬p → q ≡ ¬(¬p) ∨ q ≡ p ∨ q. So "¬p → q is true" only tells us that at least one of p, q is true.

   Step 2: Simplify the target. p → q ≡ ¬p ∨ q, so ¬p ∨ (p → q) ≡ ¬p ∨ ¬p ∨ q ≡ ¬p ∨ q.

   Step 3: Check the rows where p ∨ q is true:

   | p | q | ¬p → q (given T) | ¬p ∨ (p → q) |
   |---|---|---|---|
   | F | T | T | T |
   | T | F | T | **F** |
   | T | T | T | T |

   The value is T in two rows and F in one row. The given information does not fix a single value, so it cannot be determined.

   **Why the other options are wrong**

   - (a) True: fails in the row p = T, q = F.
   - (b) "Multiple valued" is not a truth value in two-valued (classical) logic; a proposition is either T or F for a given row.
   - (c) False: fails in the rows p = F, q = T and p = T, q = T.

   **Remember for the exam**

   - p → q ≡ ¬p ∨ q, so ¬p → q ≡ p ∨ q.
   - Method for "if X is true, find the value of Y": keep only the rows where X is T, then check Y in those rows. All T → True; all F → False; mixed → cannot be determined.
   - The same idea works for any "given X, find Y" question: it is a mini truth-table search.

   </blockquote>
   </details>

18. **A logical binary relation, is defined as follows:** *[nipu bhai mcq 652]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ~(~A ⊙ B).** From the table, A ⊙ B ≡ A ∨ ¬B, so ~(~A ⊙ B) ≡ ~(¬A ∨ ¬B) ≡ A ∧ B.

   (The table header prints the operator as ⊕ and the question text drops the symbol, but it is the same operator ⊙ used in the options.)

   **Why it is right**

   Step 1: Find a formula for the operator. The table is false in only one row: A = F, B = T. A formula that is false only there is A ∨ ¬B. So A ⊙ B ≡ A ∨ ¬B (it is the same as B → A).

   Step 2: Substitute into option (d). ~A ⊙ B means "replace A by ¬A": ¬A ∨ ¬B.

   Step 3: Negate it with De Morgan's law: ~(¬A ∨ ¬B) ≡ A ∧ B. This matches.

   **Why the other options are wrong**

   - (a) ~A ⊙ B ≡ ¬A ∨ ¬B, which is NAND, not AND.
   - (b) ~(A ⊙ ~B) ≡ ~(A ∨ B) ≡ ¬A ∧ ¬B (NOR).
   - (c) ~(~A ⊙ ~B) ≡ ~(¬A ∨ B) ≡ A ∧ ¬B.

   | A | B | A ∧ B | (a) | (b) | (c) | (d) |
   |---|---|---|---|---|---|---|
   | T | T | T | F | F | F | T |
   | T | F | F | T | F | T | F |
   | F | T | F | T | F | F | F |
   | F | F | F | T | T | F | F |

   Only column (d) matches A ∧ B.

   **Remember for the exam**

   - Trick for a truth table with a single F row: the formula is the OR of literals that are false in that row. With a single T row, use the AND of literals that are true there.
   - NOT has higher precedence than any binary operator.
   - This is GATE CS 2006, Question 28.

   </blockquote>
   </details>

19. **The binary operation is defined as follows:** *[nipu bhai mcq 653]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) P → ¬Q** (with "→" meaning the custom operator from the table). From the table, P → Q here means P ∨ ¬Q, so P → ¬Q ≡ P ∨ ¬¬Q ≡ P ∨ Q.

   **Why it is right**

   Be careful: in this question the arrow is a *new* operator defined by the table, not the usual "if-then". (The table header "P → B" is a misprint for P → Q.)

   Step 1: The table is false only when P = F and Q = T. A formula that is false only in that row is P ∨ ¬Q. So P → Q ≡ P ∨ ¬Q here. (It behaves like the usual Q → P.)

   Step 2: Translate each option with the rule "first operand ∨ NOT second operand":

   - (a) ¬Q → ¬P ≡ ¬Q ∨ ¬¬P ≡ ¬Q ∨ P
   - (b) P → ¬Q ≡ P ∨ ¬¬Q ≡ **P ∨ Q** ✔
   - (c) ¬P → Q ≡ ¬P ∨ ¬Q
   - (d) ¬P → ¬Q ≡ ¬P ∨ Q

   **Why the other options are wrong**

   - (a) P ∨ ¬Q is false when P = F, Q = T, but P ∨ Q is true there.
   - (c) ¬P ∨ ¬Q is false when P = Q = T, but P ∨ Q is true there.
   - (d) ¬P ∨ Q is false when P = T, Q = F, but P ∨ Q is true there.

   **Remember for the exam**

   - To decode a custom operator: find the single F row (write an OR of the literals that are false there) or the single T row (write an AND of the literals that are true there).
   - For the usual implication, P → Q ≡ ¬P ∨ Q and ¬P → Q ≡ P ∨ Q.
   - This is GATE CS 2009, Question 24 (answer B).

   </blockquote>
   </details>

20. **Let P: We should be honest., Q: We should be dedicated., R: We should be overconfident. Then ‘We should be honest or dedicated but not overconfident.’ is best represented by?** *[nipu bhai mcq 661]*  
   (a) ~P V ~Q V R  
   (b) P ∧ ~Q ∧ R  
   (c) P V Q ∧ R  
   (d) P V Q ∧ ~R

   answer: d — P V Q ∧ ~R  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) P ∨ Q ∧ ¬R**, read as (P ∨ Q) ∧ ¬R. "Honest or dedicated" is P ∨ Q, "but" means AND, and "not overconfident" is ¬R.

   **Why it is right**

   Translate the sentence piece by piece:

   | English | Logic |
   |---|---|
   | We should be honest | P |
   | or dedicated | ∨ Q |
   | but | ∧ |
   | not overconfident | ¬R |

   So the statement is (P ∨ Q) ∧ ¬R. Option (d) writes it without brackets; the intended grouping is (P ∨ Q) ∧ ¬R.

   **Why the other options are wrong**

   - (a) ¬P ∨ ¬Q ∨ R says "not honest or not dedicated or overconfident", the opposite idea.
   - (b) P ∧ ¬Q ∧ R says "honest and not dedicated and overconfident".
   - (c) P ∨ Q ∧ R says "honest or dedicated and overconfident" — R is not negated.

   **Remember for the exam**

   | English word | Symbol |
   |---|---|
   | and, but, although, yet | ∧ |
   | or | ∨ |
   | not, it is false that | ¬ |
   | if p then q, p only if q, q whenever p | p → q |
   | p if and only if q | p ↔ q |
   | p unless q | ¬q → p (≡ p ∨ q) |

   - "but" always becomes AND in logic.
   - "q is necessary for p" means p → q; "p is sufficient for q" also means p → q.

   </blockquote>
   </details>

21. **Which of the following is De-Morgan’s law?** *[nipu bhai mcq 661]*  
   (a) P ∧ (Q v R) Ξ (P ∧ Q) v (P ∧ R)  
   (b) ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R  
   (c) P v ~P Ξ True, P ∧ ~P Ξ False  
   (d) None of the mentioned

   answer: b — ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ¬(P ∧ R) ≡ ¬P ∨ ¬R, ¬(P ∨ R) ≡ ¬P ∧ ¬R.** De Morgan's laws tell us how a NOT moves inside a bracket: it flips AND into OR (and OR into AND) and negates each part.

   **Why it is right**

   De Morgan's laws come in a pair:

   - ¬(P ∧ R) ≡ ¬P ∨ ¬R — "not both" means "at least one is false".
   - ¬(P ∨ R) ≡ ¬P ∧ ¬R — "neither" means "both are false".

   Example: "It is not true that I have a pen **and** a pencil" means "I have no pen **or** I have no pencil".

   The same laws hold for sets, with ∪ for OR, ∩ for AND and the complement for NOT:

   ![Two Venn diagrams of sets A and B inside universe U: the first shades the area outside A ∪ B, equal to the complement of A intersected with the complement of B; the second shades the area outside A ∩ B, equal to the complement of A united with the complement of B](images/math-de-morgan-laws-venn.png)
   *Figure: De Morgan's laws shown with Venn diagrams. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R) is the *distributive law*.
   - (c) P ∨ ¬P ≡ T and P ∧ ¬P ≡ F are the *complement (negation) laws*.
   - (d) Wrong because (b) is De Morgan's law.

   **Remember for the exam**

   | Law | AND form | OR form |
   |---|---|---|
   | Identity | P ∧ T ≡ P | P ∨ F ≡ P |
   | Domination | P ∧ F ≡ F | P ∨ T ≡ T |
   | Idempotent | P ∧ P ≡ P | P ∨ P ≡ P |
   | Complement | P ∧ ¬P ≡ F | P ∨ ¬P ≡ T |
   | Absorption | P ∧ (P ∨ Q) ≡ P | P ∨ (P ∧ Q) ≡ P |
   | De Morgan | ¬(P ∧ Q) ≡ ¬P ∨ ¬Q | ¬(P ∨ Q) ≡ ¬P ∧ ¬Q |

   - Double negation: ¬¬P ≡ P.
   - In Boolean algebra: (AB)' = A' + B' and (A + B)' = A'B'.

   </blockquote>
   </details>

22. **If P is always against the testimony of Q, then the compound statement P→(P v ~Q) is a ______** *[nipu bhai mcq 661]*  
   (a) Tautology  
   (b) Contradiction  
   (c) Contingency  
   (d) None of the mentioned

   answer: a — Tautology  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Tautology.** P → (P ∨ ¬Q) is true in every row, whatever the relation between P and Q.

   **Why it is right**

   Step 1: Rewrite the implication: P → (P ∨ ¬Q) ≡ ¬P ∨ P ∨ ¬Q.

   Step 2: ¬P ∨ P is always true (complement law), so the whole OR is always true.

   Simple reasoning: an implication is false only when the "if" part is true and the "then" part is false. If P is true, then P ∨ ¬Q is also true. So the bad case never happens.

   The phrase "P is always against the testimony of Q" means P and Q always have opposite truth values (P ≡ ¬Q). With that, P ∨ ¬Q ≡ P ∨ P ≡ P, and P → P is still a tautology. So the extra condition does not change the answer.

   | P | Q | P ∨ ¬Q | P → (P ∨ ¬Q) |
   |---|---|---|---|
   | T | T | T | T |
   | T | F | T | T |
   | F | T | F | T |
   | F | F | T | T |

   **Why the other options are wrong**

   - (b) A contradiction is false in every row; this formula is never false.
   - (c) A contingency is true in some rows and false in others; this formula has no false row.
   - (d) Wrong because (a) is correct.

   **Remember for the exam**

   - Tautology: always T. Contradiction: always F. Contingency: mixed.
   - p → (p ∨ q) is the *addition* rule; it is always a tautology.
   - (p ∧ q) → p is the *simplification* rule; also a tautology.
   - Negation of a tautology is a contradiction, and vice versa.

   </blockquote>
   </details>

23. **Which of the following satisfies commutative law?** *[nipu bhai mcq 661]*  
   (a) ∧  
   (b) v  
   (c) ↔  
   (d) All of the entioned

   answer: d — All of the entioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** AND (∧), OR (∨) and the biconditional (↔) all give the same result when their two operands are swapped.

   **Why it is right**

   An operator is *commutative* when the order of its operands does not matter, like a + b = b + a in arithmetic.

   - P ∧ Q ≡ Q ∧ P ("both true" does not depend on order).
   - P ∨ Q ≡ Q ∨ P ("at least one true" does not depend on order).
   - P ↔ Q ≡ Q ↔ P ("both have the same value" does not depend on order).

   **Why the other single options are incomplete**

   - (a), (b), (c) are each commutative, but choosing only one of them leaves out the other two. "All of the mentioned" covers them all.

   The famous non-commutative connective is implication: P → Q is **not** equivalent to Q → P. With P = T and Q = F, P → Q is F but Q → P is T.

   **Remember for the exam**

   | Connective | Commutative? | Associative? |
   |---|---|---|
   | ∧ (AND) | Yes | Yes |
   | ∨ (OR) | Yes | Yes |
   | ↔ (XNOR / biconditional) | Yes | Yes |
   | ⊕ (XOR) | Yes | Yes |
   | → (implication) | No | No |
   | NAND (↑), NOR (↓) | Yes | No |

   - Q → P is the *converse* of P → Q; they are not equivalent.

   </blockquote>
   </details>

24. **The statement,” Every comedian is funny” where C(x) is “x is a comedian” and F (x) is “x is funny” and the domain consists of all people.** *[nipu bhai mcq 661]*  
   (a) ∃ x(C(x) ∧ F (x))  
   (b) ∀ x(C(x) ∧ F (x))  
   (c) ∃ x(C(x) → F (x))  
   (d) ∀ x(C(x) → F (x))

   answer: d — ∀ x(C(x) → F (x))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ∀x (C(x) → F(x)).** "Every comedian is funny" means: for every person x, **if** x is a comedian, **then** x is funny.

   **Why it is right**

   The *universal quantifier* ∀x means "for every x in the domain". Here the domain is all people, not only comedians. So we must first pick out the comedians with an "if": C(x) → F(x). People who are not comedians make C(x) false, so the implication is true for them and they do not break the statement.

   Rule of thumb: "All A are B" is written ∀x (A(x) → B(x)).

   **Why the other options are wrong**

   - (a) ∃x (C(x) ∧ F(x)) means "some person is a comedian and funny" — that is "some comedian is funny", too weak.
   - (b) ∀x (C(x) ∧ F(x)) means "every person is a comedian and is funny" — far too strong.
   - (c) ∃x (C(x) → F(x)) is true if even one person is not a comedian, so it says almost nothing.

   **Remember for the exam**

   | English | Logic |
   |---|---|
   | All A are B | ∀x (A(x) → B(x)) |
   | Some A are B | ∃x (A(x) ∧ B(x)) |
   | No A is B | ∀x (A(x) → ¬B(x)) |
   | Some A are not B | ∃x (A(x) ∧ ¬B(x)) |

   - ∀ pairs with →; ∃ pairs with ∧.
   - ¬∀x P(x) ≡ ∃x ¬P(x) and ¬∃x P(x) ≡ ∀x ¬P(x) (De Morgan for quantifiers).

   </blockquote>
   </details>

25. **“Everyone wants to learn cosmology.” This argument may be true for which domains?** *[nipu bhai mcq 661]*  
   (a) All students in your cosmology class  
   (b) All the cosmology learning students in the world  
   (c) Both of the mentioned  
   (d) None of the mentioned

   answer: c — Both of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both of the mentioned.** The statement ∀x W(x) ("everyone wants to learn cosmology") is true in any domain where every member wants to learn cosmology, and both listed domains fit that description.

   **Why it is right**

   The *domain* (or *universe of discourse*) is the set of things the variable x can stand for. The truth of a quantified statement depends on the domain chosen.

   Let W(x) = "x wants to learn cosmology". Then "Everyone wants to learn cosmology" is ∀x W(x).

   - Domain = all students in your cosmology class: these students chose the class, so we can take W(x) to be true for each, and the statement holds.
   - Domain = all students in the world who are learning cosmology: by definition each of them wants to learn it, so the statement holds.

   Since the statement can be true for both domains, the answer is "Both".

   **Why the other options are wrong**

   - (a) and (b) are each fine on their own, but choosing just one leaves out the other valid domain.
   - (d) is wrong because valid domains exist.

   **Remember for the exam**

   - ∀x P(x) is true only if P(x) is true for **every** x in the domain; one counterexample makes it false.
   - ∃x P(x) is true if P(x) holds for **at least one** x in the domain.
   - Changing the domain can change the truth value: ∀x (x > 0) is true when the domain is the positive integers, but false when the domain is all integers (x = −1 is a counterexample).
   - If the domain is empty, ∀x P(x) is true and ∃x P(x) is false.

   </blockquote>
   </details>

26. **(A V ¬(A) V (q V T) is a __________** *[nipu bhai mcq 661]*  
   (a) Tautology  
   (b) Contradiction  
   (c) Contingency  
   (d) None of the mentioned

   answer: a — Tautology  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Tautology.** A ∨ ¬A is always true, and q ∨ T is also always true, so their OR is always true.

   **Why it is right**

   Read the formula as (A ∨ ¬A) ∨ (q ∨ T), where T stands for "true".

   Step 1: A ∨ ¬A ≡ T (complement law — a statement or its opposite must hold).

   Step 2: q ∨ T ≡ T (domination law — OR with true is always true).

   Step 3: T ∨ T ≡ T.

   Because the result is T for every value of A and q, the formula is a *tautology*. In fact, one true part alone is enough, since OR needs only one true operand.

   **Why the other options are wrong**

   - (b) A contradiction must be false in every row; this formula is never false.
   - (c) A contingency must be false in at least one row; this formula has none.
   - (d) Wrong because (a) is correct.

   **Remember for the exam**

   - Domination laws: P ∨ T ≡ T and P ∧ F ≡ F.
   - Identity laws: P ∨ F ≡ P and P ∧ T ≡ P.
   - Complement laws: P ∨ ¬P ≡ T and P ∧ ¬P ≡ F.
   - An OR is a tautology if any one part is a tautology; an AND is a contradiction if any one part is a contradiction.

   </blockquote>
   </details>

## Set Theory (11)

1. **Let S be an infinite set and S₁, S₂, ..... Sₙ be sets such that S₁ ∪ S₂ ∪ ..... ∪Sₙ = S. Then** *[nipu bhai mcq 656]*  
   (a) At least one of the sets S₁ is a finite set.  
   (b) Not more than one of the sets S₁ can be finite.  
   (c) At least one of sets S₁ is infinite.  
   (d) Not more than one the sets S₁ is an infinite set.

   answer: c — At least one of sets S₁ is infinite.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) At least one of the sets Sᵢ is infinite.** A union of finitely many finite sets is always finite, so if S is infinite, at least one piece must be infinite.

   **Why it is right**

   Suppose every Sᵢ were finite, with sizes k₁, k₂, …, kₙ. Then their union has at most k₁ + k₂ + … + kₙ elements, which is a finite number. That contradicts "S is infinite". So at least one Sᵢ must be infinite. (This is a *proof by contradiction*.)

   Example: the natural numbers ℕ = {1, 2, 3} ∪ {4, 5, 6, …}. One part is finite, the other is infinite.

   **Why the other options are wrong**

   - (a) Not forced: ℕ = (even numbers) ∪ (odd numbers), and both parts are infinite — no finite set at all.
   - (b) Not forced: ℕ = {1} ∪ {2} ∪ {3, 4, 5, …} has two finite parts.
   - (d) Not forced: the even/odd example has two infinite parts.

   **Remember for the exam**

   - Finite ∪ finite (finitely many) = finite.
   - A subset of a finite set is finite; a set containing an infinite subset is infinite.
   - A countable union of countable sets is countable (e.g. ℚ is countable).
   - ℕ, ℤ and ℚ are countably infinite; ℝ is uncountable.

   </blockquote>
   </details>

2. **Let A be a finite set of size n. The number of elements in the power set of A × A is** *[nipu bhai mcq 656]*  
   (a) 2^(2^n)  
   (b) 2^(n²)  
   (c) 2n  
   (d) 2ⁿ

   answer: b — 2^(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2^(n²).** A × A has n × n = n² ordered pairs, and a set with n² elements has 2^(n²) subsets.

   **Why it is right**

   Step 1: The *Cartesian product* A × A is the set of all ordered pairs (a, b) with a and b from A. Each of the n choices for a can be paired with each of the n choices for b, so |A × A| = n².

   Step 2: The *power set* P(X) is the set of all subsets of X. For each element we decide "in" or "out" — 2 choices — so a set with m elements has 2^m subsets.

   Step 3: With m = n², |P(A × A)| = 2^(n²).

   Check with n = 2: A = {1, 2}, A × A = {(1,1), (1,2), (2,1), (2,2)} has 4 pairs, so the power set has 2⁴ = 16 elements, and 2^(2²) = 16. ✔

   **Why the other options are wrong**

   - (a) 2^(2^n) is the number of subsets of a power set, P(P(A)). For n = 3 it gives 256, not 512.
   - (c) 2n has no counting meaning here.
   - (d) 2ⁿ is |P(A)|, the power set of A itself, not of A × A.

   **Remember for the exam**

   | Quantity (|A| = n) | Count |
   |---|---|
   | Elements of A × A | n² |
   | Subsets of A | 2ⁿ |
   | Binary relations on A (subsets of A × A) | 2^(n²) |
   | Reflexive relations | 2^(n² − n) |
   | Symmetric relations | 2^(n(n+1)/2) |
   | Elements of P(P(A)) | 2^(2ⁿ) |

   </blockquote>
   </details>

3. **The number of elements in the power set P(S) of the set S {(ϕ), 1, (2, 3)} is:** *[nipu bhai mcq 656]*  
   (a) 2  
   (b) 4  
   (c) 8  
   (d) None of these

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8.** S = {ϕ, 1, {2, 3}} has 3 elements, so its power set has 2³ = 8 elements.

   **Why it is right**

   The key point is to count the elements of S correctly:

   - ϕ (the empty set) is written as an element, so it counts as **one** element.
   - 1 is one element.
   - {2, 3} is a set written inside S, so it is **one** element, not two.

   So |S| = 3. A set with n elements has 2ⁿ subsets, because each element is either in or out of a subset. Hence |P(S)| = 2³ = 8.

   The eight subsets are: ∅, {ϕ}, {1}, {{2,3}}, {ϕ, 1}, {ϕ, {2,3}}, {1, {2,3}}, and S itself.

   The diagram shows the same structure for a general 3-element set {x, y, z}: 1 empty set, 3 singletons, 3 pairs and 1 full set = 8.

   ![Hasse diagram of the power set of {x, y, z}: the empty set at the bottom, then {x}, {y}, {z}, then {x,y}, {x,z}, {y,z}, and {x,y,z} at the top, with arrows showing subset inclusion](images/math-power-set-hasse-diagram-three-elements.png)
   *Figure: The 8 subsets of a 3-element set, ordered by inclusion. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) 2 would be the power set of a 1-element set.
   - (b) 4 comes from wrongly counting only 2 elements (for example, ignoring ϕ).
   - (d) Wrong because 8 is listed.

   **Remember for the exam**

   - |P(S)| = 2^|S|. Number of proper subsets = 2ⁿ − 1.
   - Number of subsets of size r = C(n, r); C(3,0) + C(3,1) + C(3,2) + C(3,3) = 1 + 3 + 3 + 1 = 8.
   - ∅ has 1 subset (itself); P(∅) = {∅} has 2 subsets.
   - A set written inside a set counts as a single element.
   - This is GATE CS 1995 (Q1.20).

   </blockquote>
   </details>

4. **Suppose X and Yare sets and |X| and |Y| are their respective cardinalities. It is given that there are exactly 97 functions from X to Y. From this one can conclude that** *[nipu bhai mcq 656]*  
   (a) |X| = 1, |Y| = 97  
   (b) |X| = 97, |Y| = 1  
   (c) |X| = 97, |Y| = 97  
   (d) None of the above

   answer: a — |X| = 1, |Y| = 97  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) |X| = 1, |Y| = 97.** The number of functions from X to Y is |Y|^|X|. Since 97 is prime, |Y|^|X| = 97 is possible only with |Y| = 97 and |X| = 1.

   **Why it is right**

   A *function* f: X → Y gives every element of X exactly one image in Y. Each element of X has |Y| choices, and the choices are independent, so

   number of functions = |Y| × |Y| × … (|X| times) = |Y|^|X|.

   We need |Y|^|X| = 97. The number 97 is prime: its only factors are 1 and 97. So it cannot be a higher power of any whole number. The only way is 97¹, giving |Y| = 97 and |X| = 1.

   **Why the other options are wrong**

   - (b) |X| = 97, |Y| = 1 gives 1^97 = 1 function (everything maps to the single element).
   - (c) |X| = |Y| = 97 gives 97^97 functions, a huge number.
   - (d) Wrong because (a) works.

   **Remember for the exam**

   With |X| = m and |Y| = n:

   | Type | Count |
   |---|---|
   | All functions X → Y | nᵐ |
   | One-one (injective), m ≤ n | n!/(n − m)! |
   | Bijections, m = n | n! |
   | Onto (surjective) | Σ (−1)ᵏ C(n,k) (n − k)ᵐ, k = 0 … n |
   | Relations from X to Y | 2^(mn) |

   - This is GATE CS 1996, Question 1.3.

   </blockquote>
   </details>

5. **Suppose A is a finite set with n elements. The number of elements in the Largest equivalence relation of A is** *[nipu bhai mcq 657]*  
   (a) n  
   (b) n²  
   (c) 1  
   (d) n + 1

   answer: b — n²  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n².** The largest equivalence relation on A is A × A itself, which contains all n × n = n² ordered pairs.

   **Why it is right**

   An *equivalence relation* is a relation that is *reflexive* (every a relates to itself), *symmetric* (a R b gives b R a) and *transitive* (a R b and b R c give a R c).

   The relation R = A × A relates every element to every element:

   - Reflexive: (a, a) is in A × A for every a. ✔
   - Symmetric: if (a, b) is in it, so is (b, a). ✔
   - Transitive: (a, c) is always in it. ✔

   No relation on A can have more pairs than A × A, so it is the largest equivalence relation. It has n² pairs. It puts all elements into one single equivalence class.

   **Why the other options are wrong**

   - (a) n is the size of the **smallest** equivalence relation, {(a, a) : a ∈ A} (the identity / diagonal relation).
   - (c) 1 pair cannot even be reflexive when n > 1.
   - (d) n + 1 has no special meaning here.

   **Remember for the exam**

   | Relation on a set of n elements | Number of pairs |
   |---|---|
   | Largest equivalence relation (A × A) | n² |
   | Smallest equivalence relation (identity) | n |
   | Empty relation | 0 (not reflexive) |

   - Equivalence relations correspond one-to-one with partitions of A. The number of equivalence relations on n elements is the Bell number Bₙ (B₃ = 5, B₄ = 15).

   </blockquote>
   </details>

6. **The number of functions from an m element set to an n element set is** *[nipu bhai mcq 657]*  
   (a) m + n  
   (b) mⁿ  
   (c) nᵐ  
   (d) m \* n

   answer: c — nᵐ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) nᵐ.** Each of the m elements of the first set can be sent to any of the n elements of the second set, independently, so there are n × n × … × n (m times) = nᵐ functions.

   **Why it is right**

   A *function* from A (|A| = m) to B (|B| = n) must give **every** element of A exactly **one** image in B.

   - The first element of A has n choices.
   - The second element of A also has n choices, and so on.
   - By the multiplication rule of counting, the total is nᵐ.

   Example: A = {1, 2} (m = 2), B = {x, y, z} (n = 3). Each of 1 and 2 has 3 choices, so there are 3² = 9 functions.

   **Why the other options are wrong**

   - (a) m + n would be the count if you chose **one** element from either set — not a function.
   - (b) mⁿ swaps the roles: it counts functions from the n-element set to the m-element set.
   - (d) m × n is the number of ordered pairs in A × B, not the number of functions.

   **Remember for the exam**

   - Functions A → B: nᵐ (base = size of the **target**, power = size of the **source**).
   - One-one functions (m ≤ n): ⁿPₘ = n!/(n − m)!.
   - Bijections between two n-element sets: n!.
   - Relations from A to B: 2^(mn).
   - Count the functions from a 3-element set to a 2-element set: 2³ = 8; from a 2-element set to a 3-element set: 3² = 9.

   </blockquote>
   </details>

7. **The number of binary relations on a set with n elements is** *[nipu bhai mcq 657]*  
   (a) n²  
   (b) 2n  
   (c) 2^(2^n)  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** The number of binary relations on an n-element set is 2^(n²). That value is not among the printed options — option (c) is printed as 2^(2^n), which is a different number.

   **Why it is right**

   A *binary relation* on a set A is any subset of A × A.

   Step 1: |A × A| = n × n = n².

   Step 2: For each of these n² ordered pairs we decide "in the relation" or "not in the relation" — 2 choices per pair.

   Step 3: Total relations = 2 × 2 × … (n² times) = 2^(n²).

   Check with n = 3: there are 2⁹ = 512 relations. The printed option (c) gives 2^(2³) = 2⁸ = 256, which is wrong. (The two formulas agree only by coincidence at n = 2, where both give 16.)

   In the original GATE CS 1999 question, option (c) was 2^(n²); here it has been misprinted as 2^(2^n). With the options as printed, the correct choice is (d).

   **Why the other options are wrong**

   - (a) n² is the number of ordered pairs in A × A, not the number of relations.
   - (b) 2n has no counting meaning here (and even 2ⁿ would be the number of subsets of A).
   - (c) 2^(2^n) counts the subsets of the power set P(A), not of A × A.

   **Remember for the exam**

   | Relations on a set of n elements | Count |
   |---|---|
   | All binary relations | 2^(n²) |
   | Reflexive | 2^(n² − n) |
   | Irreflexive | 2^(n² − n) |
   | Symmetric | 2^(n(n+1)/2) |
   | Antisymmetric | 2ⁿ × 3^(n(n−1)/2) |
   | Reflexive and symmetric | 2^(n(n−1)/2) |
   | Asymmetric | 3^(n(n−1)/2) |

   </blockquote>
   </details>

8. **The binary relation S = f(empty set) on set A = {1, 2, 3} is** *[nipu bhai mcq 657]*  
   (a) Neither reflexive nor symmetric  
   (b) Symmetric and reflexive  
   (c) Transitive and reflexive  
   (d) Transitive and symmetric

   answer: d — Transitive and symmetric  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Transitive and symmetric.** The empty relation has no pairs, so the "if" part of the symmetric and transitive rules never happens — both hold *vacuously*. It is not reflexive because (1,1), (2,2), (3,3) are missing.

   **Why it is right**

   Here S = ϕ (the empty set) on A = {1, 2, 3}.

   - *Reflexive* needs (a, a) ∈ S for every a in A. S has no pairs at all, so (1, 1) is missing. **Not reflexive.**
   - *Symmetric* says: **if** (a, b) ∈ S **then** (b, a) ∈ S. There is no (a, b) in S, so the condition is never broken. **Symmetric.**
   - *Transitive* says: **if** (a, b) ∈ S and (b, c) ∈ S **then** (a, c) ∈ S. Again there are no pairs to break it. **Transitive.**

   A rule of the form "if … then …" whose "if" part is never true is called *vacuously true*.

   **Why the other options are wrong**

   - (a) "Neither reflexive nor symmetric" is wrong because it **is** symmetric.
   - (b) "Symmetric and reflexive" is wrong because it is **not** reflexive.
   - (c) "Transitive and reflexive" is wrong for the same reason.

   **Remember for the exam**

   | Property | Empty relation on a non-empty set |
   |---|---|
   | Reflexive | No |
   | Irreflexive | Yes |
   | Symmetric | Yes |
   | Antisymmetric | Yes |
   | Asymmetric | Yes |
   | Transitive | Yes |

   - The empty relation on the empty set is reflexive too (nothing to check), so it is an equivalence relation.
   - This is GATE CS 2002, Question 42 (answer D).

   </blockquote>
   </details>

9. **What is the cardinality of the set of integers X defined below? X = |n| 1 ≤ n ≤ 123, n is not divisible by 2, 3 or 51** *[nipu bhai mcq 658]*  
   (a) 28  
   (b) 33  
   (c) 37  
   (d) 44

   answer: b — 33  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 33.** Out of 1 to 123, the numbers divisible by 2, 3 or 5 number 90 (by inclusion–exclusion), so 123 − 90 = 33 numbers are divisible by none of them.

   (The printed "51" at the end is a misprint of "5}". The set is X = {n : 1 ≤ n ≤ 123, n not divisible by 2, 3 or 5}.)

   **Why it is right**

   The *inclusion–exclusion principle* counts a union of overlapping sets without double counting:

   |A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|

   ![Venn diagram of three overlapping sets A, B and C, labelling the regions A∩B, A∩C, B∩C and the centre A∩B∩C](images/math-inclusion-exclusion-three-sets-venn.png)
   *Figure: Three overlapping sets — the pairwise overlaps are subtracted and the centre added back. Source: Wikimedia Commons.*

   Let A, B, C be the multiples of 2, 3, 5 in 1…123. Use ⌊123/k⌋ (whole-number division):

   | Divisible by | Count |
   |---|---|
   | 2 | ⌊123/2⌋ = 61 |
   | 3 | ⌊123/3⌋ = 41 |
   | 5 | ⌊123/5⌋ = 24 |
   | 6 (2 and 3) | ⌊123/6⌋ = 20 |
   | 10 (2 and 5) | ⌊123/10⌋ = 12 |
   | 15 (3 and 5) | ⌊123/15⌋ = 8 |
   | 30 (2, 3 and 5) | ⌊123/30⌋ = 4 |

   Step 1: |A ∪ B ∪ C| = 61 + 41 + 24 − 20 − 12 − 8 + 4 = 90.

   Step 2: Not divisible by any = 123 − 90 = **33**.

   **Why the other options are wrong**

   - (c) 37 is what you get if you forget the last step (the 4 multiples of 30): 123 − 126 + 40 = 37.
   - (a) 28 and (d) 44 come from other counting slips. A direct count of 1…123 gives exactly 33.

   **Remember for the exam**

   - Two sets: |A ∪ B| = |A| + |B| − |A ∩ B|.
   - "Divisible by a and b" (a, b coprime) = divisible by a × b; in general use the LCM.
   - Neither/none count = Total − |A ∪ B ∪ C|.
   - Euler's totient uses the same idea: φ(30) = 30 × (1 − 1/2)(1 − 1/3)(1 − 1/5) = 8.
   - Quick check: 8 of every 30 consecutive numbers are coprime to 30, so 1…120 gives 4 × 8 = 32, and 121 adds one more (121 = 11²) — total 33.

   </blockquote>
   </details>

10. **Let S be a set of n elements. The number of ordered pairs in the largest and the smallest equivalence relations on Sare** *[nipu bhai mcq 658]*  
   (a) n and n  
   (b) n² and n  
   (c) n² and 0  
   (d) n and 1

   answer: b — n² and n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n² and n.** The largest equivalence relation is S × S with n² ordered pairs; the smallest is the identity relation {(a, a)} with n ordered pairs.

   **Why it is right**

   An *equivalence relation* must be reflexive, symmetric and transitive.

   - **Largest:** S × S contains every ordered pair. It is reflexive, symmetric and transitive, and nothing can be bigger. It has n × n = **n²** pairs. All elements fall into one class.
   - **Smallest:** Reflexivity forces every (a, a) to be present, so at least n pairs are needed. The identity relation {(a, a) : a ∈ S} has exactly those n pairs, and it is also symmetric and transitive. So the smallest has **n** pairs. Every element is in its own class.

   Example with S = {1, 2, 3}: largest has 9 pairs, smallest is {(1,1), (2,2), (3,3)} with 3 pairs.

   **Why the other options are wrong**

   - (a) n and n: the largest has n², not n.
   - (c) n² and 0: the empty relation (0 pairs) is not reflexive, so it is not an equivalence relation.
   - (d) n and 1: one pair cannot make a relation reflexive when n > 1.

   **Remember for the exam**

   - Every equivalence relation contains the identity relation and is contained in S × S, so its size is between n and n².
   - Equivalence relations ↔ partitions of S. Count = Bell number (B₁ = 1, B₂ = 2, B₃ = 5, B₄ = 15).
   - Equivalence classes are disjoint and their union is S.
   - This is ISRO CS 2017, Question 1.

   </blockquote>
   </details>

11. **If set A and B have 3 and 4 elements respectively then the number of subsets of set (A X B) is?** *[nipu bhai mcq 661]*  
   (a) 1024  
   (b) 2048  
   (c) 512  
   (d) 4096

   answer: d — 4096  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4096.** A × B has 3 × 4 = 12 ordered pairs, and a set with 12 elements has 2¹² = 4096 subsets.

   **Why it is right**

   Step 1: The *Cartesian product* A × B is the set of all ordered pairs (a, b) with a ∈ A and b ∈ B. So |A × B| = |A| × |B| = 3 × 4 = 12.

   Step 2: Each of the 12 pairs is either in a subset or not — 2 choices each. So the number of subsets is 2¹².

   Step 3: 2¹² = 2¹⁰ × 2² = 1024 × 4 = **4096**.

   **Why the other options are wrong**

   - (a) 1024 = 2¹⁰ (would need 10 elements).
   - (b) 2048 = 2¹¹ (would need 11 elements).
   - (c) 512 = 2⁹ (would need 9 elements, e.g. 3 × 3).

   **Remember for the exam**

   - |A × B| = |A| × |B|; in general A × B ≠ B × A, but they have the same size.
   - Number of subsets of a set with m elements = 2ᵐ; proper subsets = 2ᵐ − 1.
   - Number of relations from A to B = number of subsets of A × B = 2^(|A||B|). So this question is also asking "how many relations from A to B?" — 4096.
   - Number of functions from A to B = |B|^|A| = 4³ = 64.
   - Powers of 2 to know: 2⁸ = 256, 2⁹ = 512, 2¹⁰ = 1024, 2¹¹ = 2048, 2¹² = 4096.

   </blockquote>
   </details>

## Permutation, Combination & Probability (11)

1. **If a task can be done in m ways and another independent task can be done in n ways, how many total ways can both tasks be done?** *[nipu bhai mcq 660]*  
   (a) m + n  
   (b) m × n  
   (c) m – n  
   (d) m ÷ n

   answer: b — m × n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) m × n.** By the *multiplication principle*, when one task has m ways and a second independent task has n ways, doing both (one after the other) can be done in m × n ways.

   **Why it is right**

   For each of the m ways of doing the first task, there are n ways of doing the second task. So every first choice is paired with every second choice, giving m × n combinations.

   Example: you have 3 shirts and 4 pants. Choosing a shirt **and** a pant gives 3 × 4 = 12 outfits.

   **Why the other options are wrong**

   - (a) m + n is the *addition principle*. It applies when you do **either** task (one or the other), not both. Example: pick one item from 3 shirts **or** 4 pants: 3 + 4 = 7 ways.
   - (c) m − n and (d) m ÷ n are not counting rules.

   **Remember for the exam**

   | Rule | Key word | Formula |
   |---|---|---|
   | Multiplication principle | AND (both tasks) | m × n |
   | Addition principle | OR (either task, not overlapping) | m + n |
   | Permutation (order matters) | arrange r of n | ⁿPᵣ = n!/(n − r)! |
   | Combination (order does not matter) | choose r of n | ⁿCᵣ = n!/(r!(n − r)!) |
   | With repetition (order matters) | r positions, n choices each | nʳ |

   </blockquote>
   </details>

2. **How many 3-letter words (no meaning needed) can be formed from the letters A, B, C if repetition is allowed?** *[nipu bhai mcq 660]*  
   (a) 6  
   (b) 9  
   (c) 27  
   (d) 3

   answer: c — 27  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 27.** Each of the 3 positions can be filled with any of the 3 letters (repetition allowed), so there are 3 × 3 × 3 = 3³ = 27 words.

   **Why it is right**

   Step 1: First letter: A, B or C → 3 choices.

   Step 2: Second letter: repetition is allowed, so again 3 choices.

   Step 3: Third letter: again 3 choices.

   By the multiplication principle: 3 × 3 × 3 = **27**. Words like AAA, ABA and CCB are all allowed.

   General rule: r positions filled from n objects with repetition gives **nʳ** arrangements.

   **Why the other options are wrong**

   - (a) 6 = 3! is the count **without** repetition (ABC, ACB, BAC, BCA, CAB, CBA).
   - (b) 9 = 3² would be 2-letter words with repetition.
   - (d) 3 counts only the words with all three letters the same (AAA, BBB, CCC).

   **Remember for the exam**

   | Arrange r out of n objects | Count |
   |---|---|
   | With repetition | nʳ |
   | Without repetition | ⁿPᵣ = n!/(n − r)! |
   | All n, without repetition | n! |

   - 3-letter words from A, B, C: 27 with repetition, 6 without.
   - 4-digit PINs from 0–9 with repetition: 10⁴ = 10,000.

   </blockquote>
   </details>

3. **How many 3-digit numbers can be formed using digits 1 to 5 without repetition?** *[nipu bhai mcq 660]*  
   (a) 60  
   (b) 125  
   (c) 20  
   (d) 10

   answer: a — 60  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 60.** The hundreds place has 5 choices, the tens place 4 (one digit is used), the units place 3, so 5 × 4 × 3 = 60.

   **Why it is right**

   Digits available: 1, 2, 3, 4, 5. No repetition is allowed, and 0 is not in the list, so there is no "leading zero" problem.

   - Step 1: Hundreds digit: 5 choices.
   - Step 2: Tens digit: 4 choices (any digit except the one already used).
   - Step 3: Units digit: 3 choices.

   Total = 5 × 4 × 3 = **60**. This is the permutation ⁵P₃ = 5!/(5 − 3)! = 120/2 = 60.

   **Why the other options are wrong**

   - (b) 125 = 5³ is the count **with** repetition allowed.
   - (c) 20 is ⁵P₂ (2-digit numbers without repetition).
   - (d) 10 is ⁵C₃, the number of ways to **choose** 3 digits when order does not matter. Each choice can be arranged in 3! = 6 ways, and 10 × 6 = 60.

   **Remember for the exam**

   - ⁿPᵣ = ⁿCᵣ × r! (permutations = combinations × arrangements).
   - If 0 is among the digits, the first place cannot be 0. Example: 3-digit numbers from 0–9 without repetition = 9 × 9 × 8 = 648.
   - With repetition from 1–5: 5³ = 125.
   - How many of the 60 are even? The units digit must be 2 or 4 (2 choices), then 4 × 3 for the rest: 2 × 4 × 3 = 24.

   </blockquote>
   </details>

4. **Let A and B be any two arbitrary events, then, which one of the following is true?** *[nipu bhai mcq 659]*  
   (a) P(A ∩ B) = P(A) P(B)  
   (b) P(A ∪ B) = P(A) + P(B)  
   (c) P(A|B) = P(A ∩n B)/P(B)  
   (d) P(A ∪ B) < RP(A) + P(B)

   answer: c — P(A|B) = P(A ∩n B)/P(B)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) P(A|B) = P(A ∩ B)/P(B).** This is the definition of *conditional probability*, so it is true for any two events A and B, as long as P(B) > 0. (The "∩n" in the printed option is a typo for ∩.)

   **Why it is right**

   *Conditional probability* P(A|B) means "the chance that A happens, given that B has already happened". Once we know B happened, B becomes our new, smaller sample space. Out of B, only the part that is also in A counts. So we divide the probability of the overlap, P(A ∩ B), by P(B). This is a definition, so it needs no extra condition about A and B.

   **Why the other options are wrong**

   - (a) P(A ∩ B) = P(A)P(B) is true only when A and B are *independent* (one does not affect the other). It is not true for any two events.
   - (b) P(A ∪ B) = P(A) + P(B) is true only when A and B are *mutually exclusive* (they cannot happen together, so P(A ∩ B) = 0).
   - (d) In general P(A ∪ B) ≤ P(A) + P(B). Equality is possible (mutually exclusive events), so "strictly less than" is not always true.

   **Remember for the exam**

   | Rule | Formula | When it holds |
   |---|---|---|
   | Addition rule | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) | always |
   | Mutually exclusive | P(A ∪ B) = P(A) + P(B) | P(A ∩ B) = 0 |
   | Independent | P(A ∩ B) = P(A)·P(B) | A, B independent |
   | Conditional | P(A\|B) = P(A ∩ B)/P(B) | P(B) > 0 |
   | Multiplication rule | P(A ∩ B) = P(B)·P(A\|B) | always |
   | Bayes' theorem | P(A\|B) = P(B\|A)·P(A)/P(B) | P(B) > 0 |

   - If A and B are independent, then P(A|B) = P(A).
   - In general P(A|B) ≠ P(B|A).

   </blockquote>
   </details>

5. **A bag contains 10 white balls and 15 black balls. Two balls are drawn in succession. The probability that one of them is black and the other is white is** *[nipu bhai mcq 659]*  
   (a) 2/3  
   (b) 4/5  
   (c) 1/2  
   (d) 1/3

   answer: c — 1/2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1/2.** Two balls drawn one after another (without putting the first back) are the same as choosing 2 balls out of 25. Favourable picks are 10 × 15 = 150 out of C(25, 2) = 300, so the probability is 150/300 = 1/2.

   **Step-by-step**

   Total balls = 10 white + 15 black = 25.

   Method 1 (combinations):

   - Total ways to pick 2 balls: C(25, 2) = (25 × 24)/2 = 300.
   - Ways to pick 1 white and 1 black: C(10, 1) × C(15, 1) = 10 × 15 = 150.
   - P = 150/300 = **1/2**.

   Method 2 (draw by draw, without replacement): the order can be White-then-Black or Black-then-White.

   - P(W then B) = 10/25 × 15/24 = 150/600
   - P(B then W) = 15/25 × 10/24 = 150/600
   - Sum = 300/600 = **1/2**.

   Both methods agree.

   **Why the other options are wrong**

   - (a) 2/3, (b) 4/5 and (d) 1/3 come from no correct counting. Note that drawing *with* replacement would give 2 × 10/25 × 15/25 = 12/25, which is not an option either. So the question means without replacement.

   **Remember for the exam**

   - "Drawn in succession" or "drawn together" without replacement gives the same answer as choosing a group: use C(n, r).
   - P(both white) = C(10,2)/C(25,2) = 45/300 = 3/20.
   - P(both black) = C(15,2)/C(25,2) = 105/300 = 7/20.
   - Check: 3/20 + 7/20 + 1/2 = 1. The three cases (WW, BB, one of each) cover everything.
   - With replacement, each draw is independent: multiply the single-draw probabilities.

   </blockquote>
   </details>

6. **Two dice are thrown simultaneously. The probability that at least one of them will have 6 facing up is** *[nipu bhai mcq 659]*  
   (a) 1/36  
   (b) 1/3  
   (c) 25/36  
   (d) 11/36

   answer: d — 11/36  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 11/36.** Use the complement: P(at least one 6) = 1 − P(no 6 at all) = 1 − (5/6 × 5/6) = 1 − 25/36 = 11/36.

   **Why it is right**

   When two dice are thrown, there are 6 × 6 = 36 equally likely outcomes. "At least one 6" means one die shows 6, or the other, or both. Counting this directly is easy to get wrong, so we use the *complement rule*: P(event) = 1 − P(event does not happen).

   - A single die does not show 6 with probability 5/6.
   - The two dice are independent, so P(neither shows 6) = 5/6 × 5/6 = 25/36.
   - P(at least one 6) = 1 − 25/36 = **11/36**.

   Direct check: the outcomes with a 6 are (6,1)…(6,6) = 6 outcomes, plus (1,6)…(5,6) = 5 more. Total 11 out of 36.

   **Why the other options are wrong**

   - (a) 1/36 is the chance of getting a 6 on **both** dice, i.e. (6,6) only.
   - (b) 1/3 = 12/36 counts (6,6) twice (6 + 6 = 12).
   - (c) 25/36 is the chance of getting **no** 6.

   **Remember for the exam**

   | Two dice question | Answer |
   |---|---|
   | Total outcomes | 36 |
   | Both show 6 | 1/36 |
   | At least one 6 | 11/36 |
   | No 6 | 25/36 |
   | Doublet (same number) | 6/36 = 1/6 |
   | Sum = 7 (most likely sum) | 6/36 = 1/6 |
   | Sum = 2 or sum = 12 | 1/36 each |

   - "At least one" questions are almost always fastest with 1 − P(none).

   </blockquote>
   </details>

7. **The probability that top and bottom cards of a randomly shuffled deck are both aces is** *[nipu bhai mcq 659]*  
   (a) 4/52 × 4/52  
   (b) 4/52 × 3/52  
   (c) 4/52 × 3/51  
   (d) 4/52 × 4/51

   answer: c — 4/52 × 3/51  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4/52 × 3/51.** The top card is an ace with probability 4/52. After that, only 3 aces remain among the other 51 cards, so the bottom card is an ace with probability 3/51.

   **Why it is right**

   A shuffled deck is just a random arrangement of 52 cards. The top and bottom cards are two different cards, so they behave like two cards drawn *without replacement*. The second event depends on the first, so we use the multiplication rule for dependent events:

   P(top ace and bottom ace) = P(top ace) × P(bottom ace | top ace) = 4/52 × 3/51 = 12/2652 = **1/221**.

   Another way: choose the 2 positions' cards from 52. Ways to have both aces = C(4, 2) = 6, total = C(52, 2) = 1326. 6/1326 = 1/221. Same answer.

   **Why the other options are wrong**

   - (a) 4/52 × 4/52 treats the deck as if the first ace were put back (with replacement). One card cannot be both top and bottom.
   - (b) 4/52 × 3/52 removes the ace but forgets that only 51 cards are left.
   - (d) 4/52 × 4/51 keeps 4 aces even though one ace is already on top.

   **Remember for the exam**

   - A standard deck: 52 cards, 4 suits (2 red, 2 black), 13 cards per suit, 4 aces, 12 face cards (J, Q, K).
   - P(one card is an ace) = 4/52 = 1/13.
   - P(two cards both aces, without replacement) = 1/221.
   - P(two cards both aces, with replacement) = (1/13)² = 1/169.
   - P(a face card) = 12/52 = 3/13.
   - Without replacement, reduce both the "good" count and the total by one each time.

   </blockquote>
   </details>

8. **E, and E, are events in a probability space satisfying the following constraints:** *[nipu bhai mcq 659]*  
   - Pr(E₁) = Pr(E₂)
   - Pr(E₁ ∪ E₂) = 1
   - E₁ and E₂ are independent
   The value of Pr(E,), the probability of the event E₁ is

   (a) 0  
   (b) 1/4  
   (c) 1/2  
   (d) 1

   answer: d — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1.** Let Pr(E₁) = Pr(E₂) = p. Independence gives Pr(E₁ ∩ E₂) = p², so p + p − p² = 1, which means (p − 1)² = 0 and p = 1. (This is GATE CSE 2000; the "E," in the question is a typo for E₁, E₂.)

   **Step-by-step**

   Step 1: The addition rule for any two events is
   Pr(E₁ ∪ E₂) = Pr(E₁) + Pr(E₂) − Pr(E₁ ∩ E₂).

   Step 2: E₁ and E₂ are *independent*, so Pr(E₁ ∩ E₂) = Pr(E₁) × Pr(E₂) = p × p = p².

   Step 3: Put in the given values: 1 = p + p − p², so p² − 2p + 1 = 0.

   Step 4: Factor: (p − 1)² = 0, so p = **1**.

   Check: with p = 1, Pr(E₁ ∪ E₂) = 1 + 1 − 1 = 1. Correct.

   **Why the other options are wrong**

   - (a) 0: then Pr(E₁ ∪ E₂) = 0 + 0 − 0 = 0, not 1.
   - (b) 1/4: 1/4 + 1/4 − 1/16 = 7/16, not 1.
   - (c) 1/2: 1/2 + 1/2 − 1/4 = 3/4, not 1.

   **Remember for the exam**

   - Independent: Pr(A ∩ B) = Pr(A)·Pr(B). Mutually exclusive: Pr(A ∩ B) = 0.
   - Two events with non-zero probability cannot be both independent and mutually exclusive.
   - If A and B are independent, then A and B′ (complement of B), A′ and B, and A′ and B′ are also independent.
   - For independent events: Pr(A ∪ B) = 1 − Pr(A′)·Pr(B′). Here that is 1 − (1 − p)² = 1, which again forces p = 1.

   </blockquote>
   </details>

9. **In how many ways can you choose 2 shirts from 5 shirts?** *[nipu bhai mcq 660]*  
   (a) 10  
   (b) 25  
   (c) 5  
   (d) 20

   answer: a — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 10.** Picking 2 shirts is a selection, so order does not matter. Use a combination: C(5, 2) = 10.

   **Why it is right**

   A *combination* counts the ways to choose r items from n items when the order is not important. Choosing shirt A then shirt B is the same choice as B then A.

   C(n, r) = n! / (r! × (n − r)!)

   C(5, 2) = 5! / (2! × 3!) = (5 × 4) / (2 × 1) = 20 / 2 = **10**.

   **Why the other options are wrong**

   - (b) 25 = 5 × 5 allows the same shirt to be picked twice and counts order.
   - (c) 5 is the number of ways to choose only 1 shirt.
   - (d) 20 = P(5, 2) is a *permutation*. It counts ordered picks (first shirt, second shirt), so every pair is counted twice.

   **Remember for the exam**

   | Idea | Formula | Example (n = 5, r = 2) |
   |---|---|---|
   | Permutation (order matters) | P(n, r) = n!/(n − r)! | 20 |
   | Combination (order does not matter) | C(n, r) = n!/(r!(n − r)!) | 10 |
   | Link between them | P(n, r) = r! × C(n, r) | 20 = 2 × 10 |

   - C(n, r) = C(n, n − r), so C(5, 2) = C(5, 3) = 10.
   - C(n, 0) = C(n, n) = 1, and C(n, 1) = n.
   - Key words: "arrange", "order", "rank" → permutation; "choose", "select", "committee", "team" → combination.

   </blockquote>
   </details>

10. **If in a bits string of {0,1}, of length 4, such that no two ones are together. Then the total number of such possible strings are?** *[nipu bhai mcq 661]*  
   (a) 1  
   (b) 5  
   (c) 7  
   (d) 4

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the options — the true count is 8.** The book's answer (c) 7 forgets the string 0000, which has no 1s at all and so certainly has "no two ones together".

   **Step-by-step (list them all)**

   A length-4 bit string has 2⁴ = 16 possibilities. Keep only those where no "11" appears.

   | Number of 1s | Valid strings | Count |
   |---|---|---|
   | 0 | 0000 | 1 |
   | 1 | 1000, 0100, 0010, 0001 | 4 |
   | 2 | 1010, 1001, 0101 | 3 |
   | 3 or 4 | impossible (some two 1s must touch) | 0 |
   | **Total** | | **8** |

   **Fibonacci shortcut**

   Let a(n) be the number of valid strings of length n. A valid string either ends in 0 (anything valid of length n − 1 before it) or ends in "01" (anything valid of length n − 2 before it). So a(n) = a(n − 1) + a(n − 2), with a(1) = 2 and a(2) = 3. Then a(3) = 5 and a(4) = 8. These are Fibonacci numbers: a(n) = F(n + 2).

   **Why the printed options are wrong**

   - (a) 1 and (d) 4 are far too small.
   - (b) 5 is the answer for length 3, not length 4.
   - (c) 7 is only right if you exclude 0000, i.e. if the question asked for strings with *at least one* 1. As printed, the question does not say that, so 8 is the correct count. In an exam, choose (c) only if 8 is missing and the examiner clearly meant "at least one 1".

   **Remember for the exam**

   | Length n | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|
   | Strings with no two adjacent 1s | 2 | 3 | 5 | 8 | 13 | 21 |

   - Total bit strings of length n = 2ⁿ.
   - Strings of length n with exactly k ones = C(n, k).
   - Exactly k ones with no two adjacent = C(n − k + 1, k). For n = 4, k = 2: C(3, 2) = 3.

   </blockquote>
   </details>

11. **Two unbiased coins are tossed. Probability of getting at least one Head?** *[nipu bhai mcq 764]*  
   (a) 1/4  
   (b) 1/2  
   (c) 3/4  
   (d) 1

   answer: c — 3/4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3/4.** Two coins give 4 equally likely outcomes: HH, HT, TH, TT. Three of them (HH, HT, TH) have at least one Head, so P = 3/4.

   **Why it is right**

   The *sample space* is the list of all possible outcomes. For two coins it has 2 × 2 = 4 outcomes. Only TT has no Head.

   - Direct count: favourable = 3, total = 4, so P = 3/4.
   - Complement: P(at least one H) = 1 − P(no H) = 1 − P(TT) = 1 − 1/4 = **3/4**.

   **Why the other options are wrong**

   - (a) 1/4 is P(two Heads) or P(no Head).
   - (b) 1/2 is P(exactly one Head) — HT and TH, 2 out of 4.
   - (d) 1 would mean a Head is certain, but TT is possible.

   **Remember for the exam**

   | Coins tossed | Total outcomes | P(at least one H) | P(exactly one H) | P(all H) |
   |---|---|---|---|---|
   | 1 | 2 | 1/2 | 1/2 | 1/2 |
   | 2 | 4 | 3/4 | 2/4 = 1/2 | 1/4 |
   | 3 | 8 | 7/8 | 3/8 | 1/8 |
   | n | 2ⁿ | 1 − 1/2ⁿ | n/2ⁿ | 1/2ⁿ |

   - P(exactly k heads in n tosses) = C(n, k)/2ⁿ.

   </blockquote>
   </details>

## Basic Arithmetic (9)

1. **Find the value of (0.2 \* 0.2 \* 0.2).** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.8  
   (b) 0.08  
   (c) 0.008  
   (d) 0.0008

   answer: c — 0.008  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 0.008.** 0.2 × 0.2 × 0.2 = 0.008, because 2 × 2 × 2 = 8 and the three factors have 1 + 1 + 1 = 3 decimal places in total.

   **Why it is right**

   To multiply decimals, multiply the numbers as if there were no decimal point, then count the total decimal places in all the factors and put that many places in the answer.

   - 2 × 2 × 2 = 8.
   - Each 0.2 has 1 decimal place, so the total is 3.
   - 8 with 3 decimal places = 0.008.

   Fraction check: 0.2 = 1/5, so (1/5)³ = 1/125 = 0.008.

   **Why the other options are wrong**

   - (a) 0.8 uses only 1 decimal place.
   - (b) 0.08 uses only 2 decimal places (this is 0.2 × 0.4, not 0.2³).
   - (d) 0.0008 uses 4 decimal places.

   **Remember for the exam**

   - (0.1)² = 0.01, (0.1)³ = 0.001.
   - (0.2)² = 0.04, (0.3)² = 0.09, (0.3)³ = 0.027.
   - (0.5)² = 0.25, (0.5)³ = 0.125.
   - Squaring a decimal doubles its decimal places; cubing triples them.

   </blockquote>
   </details>

2. **What is the LCM of 12, 18, and 24?** *[nipu bhai mcq clouditorg exam]*  
   (a) 36  
   (b) 48  
   (c) 72  
   (d) 96

   answer: c — 72  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 72.** 72 is the smallest number that 12, 18 and 24 all divide exactly: 72 ÷ 12 = 6, 72 ÷ 18 = 4, 72 ÷ 24 = 3.

   **Why it is right (prime factor method)**

   The *LCM* (Least Common Multiple) is the smallest number that is a multiple of every given number. Write each number as a product of primes and take the **highest power** of each prime.

   - 12 = 2² × 3
   - 18 = 2 × 3²
   - 24 = 2³ × 3

   Highest powers: 2³ and 3². LCM = 8 × 9 = **72**.

   **Why the other options are wrong**

   - (a) 36: 36 ÷ 24 = 1.5, not a whole number.
   - (b) 48: 48 ÷ 18 is not a whole number.
   - (d) 96: 96 ÷ 18 is not a whole number. (Also, even a common multiple would not be the *least* one.)

   **Remember for the exam**

   - HCF/GCD: take the **lowest** power of the common primes. HCF(12, 18, 24) = 2 × 3 = 6.
   - For **two** numbers only: LCM × HCF = product of the numbers. Example: LCM(12, 18) × HCF(12, 18) = 36 × 6 = 216 = 12 × 18.
   - The LCM is always a multiple of the largest number; the HCF always divides the smallest number.
   - LCM of fractions = LCM of numerators / HCF of denominators.

   </blockquote>
   </details>

3. **Which of the following is a prime number?** *[nipu bhai mcq clouditorg exam]*  
   (a) 51  
   (b) 87  
   (c) 91  
   (d) 97

   answer: d — 97  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 97.** 97 has no divisor other than 1 and itself. The other three numbers are composite: 51 = 3 × 17, 87 = 3 × 29, 91 = 7 × 13.

   **Why it is right**

   A *prime number* is a whole number greater than 1 with exactly two divisors: 1 and itself. To test a number n, you only need to try prime divisors up to √n. For 97, √97 ≈ 9.8, so try 2, 3, 5 and 7:

   - 97 is odd → not divisible by 2.
   - Digit sum 9 + 7 = 16 → not divisible by 3.
   - It does not end in 0 or 5 → not divisible by 5.
   - 7 × 13 = 91, 7 × 14 = 98 → not divisible by 7.

   So 97 is prime.

   **Why the other options are wrong**

   - (a) 51: digit sum 6, so divisible by 3 → 51 = 3 × 17.
   - (b) 87: digit sum 15, so divisible by 3 → 87 = 3 × 29.
   - (c) 91: 91 = 7 × 13. This is a classic trap because it "looks" prime.

   **Remember for the exam**

   - Primes up to 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97 — there are **25**.
   - 2 is the only even prime. 1 is neither prime nor composite.
   - Common "fake primes": 51, 57 (3 × 19), 87, 91, 119 (7 × 17), 133 (7 × 19).
   - Divisible by 3 if the digit sum is divisible by 3.

   </blockquote>
   </details>

4. **Solve: 5 + 5 / 5 \* 5 - 5** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) 5  
   (c) 25  
   (d) 10

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 5.** By BODMAS, division and multiplication come before addition and subtraction: 5 + (5 ÷ 5) × 5 − 5 = 5 + 1 × 5 − 5 = 5 + 5 − 5 = 5.

   **Step-by-step**

   *BODMAS* (Brackets, Orders, Division, Multiplication, Addition, Subtraction) tells us the order of operations. Division and multiplication have equal rank and are done **left to right**. Addition and subtraction also have equal rank and are done left to right.

   Step 1: 5 ÷ 5 = 1 → expression becomes 5 + 1 × 5 − 5.

   Step 2: 1 × 5 = 5 → expression becomes 5 + 5 − 5.

   Step 3: 5 + 5 = 10, then 10 − 5 = **5**.

   **Why the other options are wrong**

   - (a) 0 comes from doing 5 × 5 − 5 first in a wrong order, or from working strictly right to left.
   - (c) 25 comes from ignoring the leading "5 +" and the final "− 5" in odd ways.
   - (d) 10 comes from forgetting the final "− 5".

   **Remember for the exam**

   - BODMAS = PEMDAS (Parentheses, Exponents, Multiplication/Division, Addition/Subtraction). Same rule, different name.
   - "Division before multiplication" is a myth: they have equal priority and go left to right. Example: 8 ÷ 2 × 4 = 4 × 4 = 16, not 1.
   - Most programming languages (C, Java, Python) follow the same precedence: `*`, `/`, `%` before `+`, `-`, left to right.

   </blockquote>
   </details>

5. **What is the square root of 0.0016?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.4  
   (b) 0.04  
   (c) 0.004  
   (d) 4

   answer: b — 0.04  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 0.04.** 0.04 × 0.04 = 0.0016, so √0.0016 = 0.04.

   **Why it is right**

   Write the decimal as a fraction: 0.0016 = 16/10000. Then

   √(16/10000) = √16 / √10000 = 4 / 100 = **0.04**.

   Decimal-place rule: the number under the root has 4 decimal places, and the square root has half as many, i.e. 2 decimal places. √16 = 4, so with 2 decimal places we get 0.04.

   **Why the other options are wrong**

   - (a) 0.4: 0.4 × 0.4 = 0.16, not 0.0016.
   - (c) 0.004: 0.004 × 0.004 = 0.000016.
   - (d) 4: 4 × 4 = 16.

   **Remember for the exam**

   - A decimal must have an **even** number of decimal places to have an exact square root this way (add a 0 if needed: 0.9 = 0.90).
   - √0.01 = 0.1, √0.0001 = 0.01, √0.0016 = 0.04, √0.0081 = 0.09.
   - √0.16 = 0.4, √1.44 = 1.2, √0.000144 = 0.012.
   - Quick check: always square your answer to see if you get back the original number.

   </blockquote>
   </details>

6. **How many minutes are there in 2/5 of an hour?** *[nipu bhai mcq clouditorg exam]*  
   (a) 12  
   (b) 20  
   (c) 24  
   (d) 30

   answer: c — 24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 24.** 1 hour = 60 minutes, and 2/5 of 60 = (60 ÷ 5) × 2 = 12 × 2 = 24 minutes.

   **Why it is right**

   "A fraction **of** a quantity" means multiply the fraction by the quantity. First find 1/5 of an hour (60 ÷ 5 = 12 minutes), then take 2 of those parts (2 × 12 = 24 minutes).

   **Why the other options are wrong**

   - (a) 12 is only 1/5 of an hour.
   - (b) 20 is 1/3 of an hour.
   - (d) 30 is 1/2 of an hour.

   **Remember for the exam**

   | Fraction of an hour | Minutes |
   |---|---|
   | 1/4 | 15 |
   | 1/3 | 20 |
   | 2/5 | 24 |
   | 1/2 | 30 |
   | 3/4 | 45 |

   - 1 hour = 60 minutes = 3600 seconds; 1 day = 1440 minutes = 86400 seconds.
   - To change minutes to hours, divide by 60: 24 min = 24/60 = 2/5 hour.

   </blockquote>
   </details>

7. **Which of the following is a prime number?** *[nipu bhai mcq 659]*  
   (a) 4  
   (b) 6  
   (c) 9  
   (d) 7

   answer: d — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 7.** 7 has exactly two divisors, 1 and 7, so it is prime. 4, 6 and 9 all have more divisors.

   **Why it is right**

   A *prime number* is a whole number greater than 1 that can be divided exactly only by 1 and itself. A *composite number* is a number greater than 1 that has at least one more divisor.

   **Why the other options are wrong**

   - (a) 4 = 2 × 2 → divisors 1, 2, 4. Composite.
   - (b) 6 = 2 × 3 → divisors 1, 2, 3, 6. Composite.
   - (c) 9 = 3 × 3 → divisors 1, 3, 9. Composite. (Being odd does not make a number prime.)

   **Remember for the exam**

   - Primes below 20: 2, 3, 5, 7, 11, 13, 17, 19 (8 primes).
   - 1 is neither prime nor composite. 2 is the smallest and the only even prime.
   - *Co-prime* (relatively prime) numbers have HCF = 1, e.g. 8 and 9, even though neither is prime.
   - *Twin primes* differ by 2: (3, 5), (5, 7), (11, 13), (17, 19).
   - There are 25 primes below 100.

   </blockquote>
   </details>

8. **What is Euler's Totient Function φ(9)?** *[nipu bhai mcq 660]*  
   (φ(n) = count of numbers < n that are relatively prime to n)

   (a) 3  
   (b) 6  
   (c) 4  
   (d) 5

   answer: b — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 6.** The numbers below 9 that share no common factor with 9 are 1, 2, 4, 5, 7, 8 — six numbers. So φ(9) = 6.

   **Why it is right**

   *Euler's totient function* φ(n) counts the positive integers up to n that are *co-prime* to n (their GCD with n is 1).

   9 = 3², so a number is co-prime to 9 exactly when it is not a multiple of 3.

   - Numbers 1 to 8: 1, 2, 3, 4, 5, 6, 7, 8.
   - Remove multiples of 3 (3 and 6): left with 1, 2, 4, 5, 7, 8 → **6** numbers.

   Formula check: for a prime power, φ(pᵏ) = pᵏ − pᵏ⁻¹. So φ(3²) = 9 − 3 = 6.

   **Why the other options are wrong**

   - (a) 3 counts the multiples of 3 up to 9 (3, 6, 9), the opposite of what φ counts.
   - (c) 4 and (d) 5 do not match any correct count.

   **Remember for the exam**

   | Case | Formula | Example |
   |---|---|---|
   | p is prime | φ(p) = p − 1 | φ(7) = 6 |
   | Prime power | φ(pᵏ) = pᵏ − pᵏ⁻¹ | φ(8) = 8 − 4 = 4 |
   | Co-prime m, n | φ(mn) = φ(m)·φ(n) | φ(15) = 2 × 4 = 8 |
   | General | φ(n) = n × Π(1 − 1/p) | φ(12) = 12 × 1/2 × 2/3 = 4 |

   - φ(1) = 1.
   - In RSA, φ(n) = (p − 1)(q − 1) for n = p × q.
   - Euler's theorem: if gcd(a, n) = 1, then a^φ(n) ≡ 1 (mod n).

   </blockquote>
   </details>

9. **What is the greatest common divisor (GCD) of 12 and 18?** *[nipu bhai mcq 660]*  
   (a) 6  
   (b) 12  
   (c) 3  
   (d) 2

   answer: a — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 6.** The divisors of 12 are 1, 2, 3, 4, 6, 12 and those of 18 are 1, 2, 3, 6, 9, 18. The largest one in both lists is 6.

   **Why it is right**

   The *GCD* (Greatest Common Divisor), also called HCF, is the largest number that divides both numbers exactly.

   Prime factor method: 12 = 2² × 3 and 18 = 2 × 3². Take the **lowest** power of each common prime: 2¹ × 3¹ = **6**.

   Euclid's algorithm (repeated remainder): GCD(18, 12) → 18 mod 12 = 6 → GCD(12, 6) → 12 mod 6 = 0 → answer **6**.

   **Why the other options are wrong**

   - (b) 12 does not divide 18.
   - (c) 3 and (d) 2 are common divisors, but not the *greatest* one.

   **Remember for the exam**

   - GCD × LCM = product of the two numbers: 6 × 36 = 216 = 12 × 18. So LCM(12, 18) = 36.
   - Euclid's algorithm: GCD(a, b) = GCD(b, a mod b), stop when the remainder is 0.
   - If GCD(a, b) = 1, a and b are *co-prime*.
   - GCD of fractions = GCD of numerators / LCM of denominators.

   </blockquote>
   </details>

## Analytical Reasoning (7)

1. **Book : Cover :: Painting : ?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Example  
   (b) Wall  
   (c) Color  
   (d) Frame

   answer: d — Frame  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Frame.** A cover goes around and protects a book; in the same way, a frame goes around and protects a painting.

   **Why it is right**

   In an *analogy* question "A : B :: C : ?", first find the relationship between A and B, then apply the same relationship to C. Here the relationship is "outer covering / border of". A book is enclosed by its cover, and a painting is enclosed by its frame.

   **Why the other options are wrong**

   - (a) Example has no link to a painting.
   - (b) Wall is where a painting hangs, not what surrounds it. That would match "Book : Shelf".
   - (c) Color is what a painting is made with. That would match "Book : Ink" or "Book : Words".

   **Remember for the exam**

   | Relationship type | Example |
   |---|---|
   | Covering / enclosure | Book : Cover :: Painting : Frame; Letter : Envelope |
   | Tool : action | Pen : Write :: Knife : Cut |
   | Worker : tool | Carpenter : Saw :: Tailor : Needle |
   | Part : whole | Page : Book :: Petal : Flower |
   | Product : raw material | Paper : Wood :: Cloth : Cotton |

   - Always state the relationship in a short sentence ("A is the cover of B") and test every option with that exact sentence.

   </blockquote>
   </details>

2. **12 : 144 :: 15 : ?** *[nipu bhai mcq clouditorg exam]*  
   (a) 215  
   (b) 250  
   (c) 195  
   (d) 225

   answer: d — 225  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 225.** The second number is the square of the first: 12² = 144, so 15² = 225.

   **Why it is right**

   In a number analogy "a : b :: c : ?", find the rule that turns a into b, then apply it to c. Here 12 × 12 = 144, so the rule is "square the number". Apply it: 15 × 15 = **225**.

   Quick way to square a number ending in 5: take the first digit (1), multiply by the next number (2) to get 2, then write 25 after it → 225.

   **Why the other options are wrong**

   - (a) 215 and (b) 250 are not perfect squares.
   - (c) 195 = 13 × 15, not 15 × 15.

   **Remember for the exam**

   | n | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | n² | 121 | 144 | 169 | 196 | 225 | 256 | 289 | 324 | 361 | 400 |

   - Common rules in number analogies: square (n²), cube (n³), n² ± 1, n(n + 1), n² + n.
   - Cubes worth knowing: 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125, 6³ = 216, 7³ = 343.

   </blockquote>
   </details>

3. **13 : 169 :: 17 : ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 259  
   (b) 279  
   (c) 299  
   (d) 289

   answer: d — 289  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 289.** The second number is the square of the first: 13² = 169, so 17² = 289.

   **Why it is right**

   Find the rule linking the first pair: 13 × 13 = 169, so the rule is "square the number". Apply it to 17:

   17 × 17 = 17 × 10 + 17 × 7 = 170 + 119 = **289**.

   **Why the other options are wrong**

   - (a) 259 = 7 × 37, not a square.
   - (b) 279 is not a perfect square.
   - (c) 299 = 13 × 23, not a square.

   **Remember for the exam**

   | n | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 21 | 23 | 25 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | n² | 169 | 196 | 225 | 256 | 289 | 324 | 361 | 441 | 529 | 625 |

   - A perfect square never ends in 2, 3, 7 or 8.
   - Shortcut: (a + b)² = a² + 2ab + b². Example: 17² = (10 + 7)² = 100 + 140 + 49 = 289.

   </blockquote>
   </details>

4. **What comes next in the series 2, 6, 12, 20, 30, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 44  
   (b) 36  
   (c) 42  
   (d) 40

   answer: c — 42  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 42.** The differences between terms are 4, 6, 8, 10, so the next difference is 12 and the next term is 30 + 12 = 42.

   **Why it is right**

   Method 1 (differences): 6 − 2 = 4, 12 − 6 = 6, 20 − 12 = 8, 30 − 20 = 10. The differences grow by 2 each time, so the next one is 12. 30 + 12 = **42**.

   Method 2 (formula): every term is n × (n + 1).

   - 1 × 2 = 2, 2 × 3 = 6, 3 × 4 = 12, 4 × 5 = 20, 5 × 6 = 30, **6 × 7 = 42**.

   Both methods give the same answer.

   **Why the other options are wrong**

   - (a) 44 would need a difference of 14.
   - (b) 36 is 6², a different pattern.
   - (d) 40 would need a difference of 10, repeating the last gap.

   **Remember for the exam**

   | Pattern | Series |
   |---|---|
   | n(n + 1) | 2, 6, 12, 20, 30, 42, 56 |
   | n² | 1, 4, 9, 16, 25, 36 |
   | n² − 1 | 3, 8, 15, 24, 35, 48 |
   | n² + 1 | 2, 5, 10, 17, 26, 37 |
   | n³ | 1, 8, 27, 64, 125 |

   - First try the differences; if the differences form a simple pattern, extend them.

   </blockquote>
   </details>

5. **Pen : Write :: Knife : ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Sharp  
   (b) Steel  
   (c) Cut  
   (d) Kitchen

   answer: c — Cut  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Cut.** A pen is the tool used to write; a knife is the tool used to cut. The relationship is "tool : its main function".

   **Why it is right**

   In "A : B :: C : ?", the link between A and B must be the same as the link between C and the answer. "Pen : Write" means "a pen is used for writing". So "Knife : ?" must be "a knife is used for ___" → **cut**.

   **Why the other options are wrong**

   - (a) Sharp is a *quality* of a knife, not what it is used for.
   - (b) Steel is the *material* a knife is made of.
   - (d) Kitchen is the *place* where a knife is often used.

   **Remember for the exam**

   | Tool | Function |
   |---|---|
   | Pen | Write |
   | Knife | Cut |
   | Needle | Sew |
   | Spade | Dig |
   | Broom | Sweep |
   | Microscope | Magnify |
   | Thermometer | Measure temperature |

   - Keep the same *type* of relation: a function-word answer for a function-word pair, not a quality, material or place.

   </blockquote>
   </details>

6. **What comes next in the series 3, 8, 15, 24, 35, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 46  
   (b) 50  
   (c) 45  
   (d) 48

   answer: d — 48  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 48.** Each term is one less than a perfect square: 2² − 1, 3² − 1, …, 6² − 1 = 35, so the next term is 7² − 1 = 48.

   **Why it is right**

   Method 1 (formula n² − 1):

   - 2² − 1 = 3, 3² − 1 = 8, 4² − 1 = 15, 5² − 1 = 24, 6² − 1 = 35, **7² − 1 = 48**.

   Method 2 (differences): 8 − 3 = 5, 15 − 8 = 7, 24 − 15 = 9, 35 − 24 = 11. The differences are odd numbers going up by 2, so the next difference is 13. 35 + 13 = **48**.

   Note: n² − 1 = (n − 1)(n + 1), so the terms are also 1×3, 2×4, 3×5, 4×6, 5×7, 6×8 = 48.

   **Why the other options are wrong**

   - (a) 46 would need a difference of 11 again.
   - (b) 50 = 7² + 1, the wrong rule.
   - (c) 45 does not fit either the formula or the difference pattern.

   **Remember for the exam**

   - Differences that go 3, 5, 7, 9, … (odd numbers) mean the series is built on squares.
   - n² − 1: 3, 8, 15, 24, 35, 48, 63.
   - n² + 1: 2, 5, 10, 17, 26, 37, 50.
   - n(n + 1): 2, 6, 12, 20, 30, 42, 56.

   </blockquote>
   </details>

7. **What comes next in the series B, E, H, K, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) O  
   (b) L  
   (c) N  
   (d) M

   answer: c — N  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) N.** Each letter is 3 places after the previous one: B(2) → E(5) → H(8) → K(11) → N(14).

   **Why it is right**

   Turn letters into their positions in the alphabet (A = 1, B = 2, …, Z = 26) and look for a number pattern.

   | Letter | B | E | H | K | ? |
   |---|---|---|---|---|---|
   | Position | 2 | 5 | 8 | 11 | 14 |

   The gap is always +3, so the next position is 11 + 3 = 14, which is **N**. (K → L, M, N.)

   **Why the other options are wrong**

   - (a) O = 15 is a jump of +4.
   - (b) L = 12 is a jump of +1.
   - (d) M = 13 is a jump of +2.

   **Remember for the exam**

   - Use "EJOTY" to find positions fast: E = 5, J = 10, O = 15, T = 20, Y = 25.
   - Reverse position (Z = 1, A = 26) = 27 − normal position.
   - Common letter-series gaps: +1, +2, +3, alternating gaps (+1, +2, +1, +2), or two series mixed together (1st, 3rd, 5th letters form one series).

   </blockquote>
   </details>

## Algebra (5)

1. **The Newton-Raphson iteration formula is:** *[nipu bhai mcq clouditorg exam]*  
   (a) x1 = x0 + f(x0)/f'(x0)  
   (b) x1 = x0 - f(x0)/f'(x0)  
   (c) x1 = f(x0)/f'(x0)  
   (d) x1 = x0 - f'(x0)/f(x0)

   answer: b — x1 = x0 - f(x0)/f'(x0)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) x₁ = x₀ − f(x₀)/f′(x₀).** Newton-Raphson draws the tangent line at x₀ and takes the point where that tangent crosses the x-axis as the next, better guess x₁.

   **Why it is right**

   The *Newton-Raphson method* is a way to find a *root* of f(x) = 0 (a value of x where the curve touches the x-axis). It starts from a guess x₀ and improves it step by step.

   At the point (x₀, f(x₀)) the tangent has slope f′(x₀) (the derivative). The tangent line is y − f(x₀) = f′(x₀)(x − x₀). Put y = 0 to see where it hits the x-axis:

   0 − f(x₀) = f′(x₀)(x₁ − x₀) → **x₁ = x₀ − f(x₀)/f′(x₀)**.

   Repeat with x₁ to get x₂, and so on: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ).

   ![Graph of a curve y = f(x) with the red tangent line at the point (xn, f(xn)) crossing the x-axis at x(n+1), showing how Newton-Raphson moves to the next guess](images/math-newton-raphson-tangent.svg)
   *Figure: Newton-Raphson step — the tangent at xₙ meets the x-axis at xₙ₊₁. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) uses "+" and moves the guess away from the root.
   - (c) drops x₀, so it gives only the step size, not the new point.
   - (d) flips the fraction (f′/f instead of f/f′).

   **Remember for the exam**

   | Method | Needs | Convergence |
   |---|---|---|
   | Bisection | f(a), f(b) of opposite signs | linear (slow, always works) |
   | Regula falsi (false position) | opposite signs | linear (faster than bisection) |
   | Secant | two starting points, no derivative | super-linear (order ≈ 1.618) |
   | Newton-Raphson | f′(x), one starting point | quadratic (order 2, fastest) |

   - Newton-Raphson fails or struggles when f′(x₀) = 0 (tangent is flat).
   - For √N, Newton-Raphson gives xₙ₊₁ = (xₙ + N/xₙ)/2.

   </blockquote>
   </details>

2. **The bisection method requires that f(a) and f(b):** *[nipu bhai mcq clouditorg exam]*  
   (a) Are equal  
   (b) Are both positive  
   (c) Have opposite signs  
   (d) Are both zero

   answer: c — Have opposite signs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Have opposite signs.** If f is continuous and f(a) and f(b) have opposite signs (f(a)·f(b) < 0), the curve must cross the x-axis between a and b, so a root lies inside [a, b].

   **Why it is right**

   The *bisection method* finds a root of f(x) = 0 by repeatedly cutting an interval in half. It is based on the *Intermediate Value Theorem*: a continuous curve that is above the x-axis at one end and below it at the other must cross the axis somewhere in between.

   Each step:

   - Find the midpoint c = (a + b)/2.
   - If f(a)·f(c) < 0, the root is in [a, c]; otherwise it is in [c, b].
   - Repeat until the interval is small enough.

   ![Bisection method on a falling curve: the interval [a1, b1] with F(a1) above and F(b1) below the x-axis is halved again and again around the root](images/math-bisection-method-sign-change.svg)
   *Figure: Bisection keeps the half where the sign changes. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) Equal values (for example both 3) give no sign change, so a root is not guaranteed.
   - (b) Both positive: the curve may stay above the x-axis the whole time.
   - (d) Both zero means a and b are already roots; there is nothing to search for, and it is not the starting condition.

   **Remember for the exam**

   - Condition: f continuous on [a, b] and f(a)·f(b) < 0.
   - The interval halves each step; after n steps its width is (b − a)/2ⁿ.
   - Convergence is *linear* (slow) but the method always converges.
   - No derivative is needed (unlike Newton-Raphson).
   - Regula falsi uses the same sign condition but cuts at the chord's x-intercept instead of the midpoint.

   </blockquote>
   </details>

3. **Simpson's 1/3 rule requires the number of sub-intervals to be:** *[nipu bhai mcq clouditorg exam]*  
   (a) Odd  
   (b) A multiple of 3  
   (c) Even  
   (d) Prime

   answer: c — Even  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Even.** Simpson's 1/3 rule fits one parabola over every **two** sub-intervals (three points), so the sub-intervals must pair up — their number n must be even.

   **Why it is right**

   *Numerical integration* finds the approximate area under a curve. Simpson's 1/3 rule replaces the curve by parabolas. A parabola needs 3 points, and 3 points cover 2 sub-intervals of width h. So the interval [a, b] is split into n equal parts, taken two at a time. If n were odd, one strip would be left over.

   Formula (with h = (b − a)/n, n even):

   ∫ f(x) dx ≈ (h/3) [y₀ + 4(y₁ + y₃ + …) + 2(y₂ + y₄ + …) + yₙ]

   ![A curve f(x) between a and b approximated by a red parabola P(x) passing through the three points at a, the midpoint m and b](images/math-simpson-one-third-parabola.svg)
   *Figure: Simpson's 1/3 rule uses one parabola through three points (two sub-intervals). Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) Odd: one strip would have no partner, so the rule cannot be applied as is.
   - (b) A multiple of 3 is the condition for **Simpson's 3/8 rule**, which uses cubics over 3 sub-intervals.
   - (d) Prime has nothing to do with the rule.

   **Remember for the exam**

   | Rule | Curve used | n must be | Formula factor |
   |---|---|---|---|
   | Trapezoidal | straight line | any | h/2 |
   | Simpson's 1/3 | parabola (degree 2) | even | h/3 |
   | Simpson's 3/8 | cubic (degree 3) | multiple of 3 | 3h/8 |

   - Simpson's 1/3 rule is exact for polynomials up to degree 3.
   - Weights pattern in 1/3 rule: 1, 4, 2, 4, 2, …, 4, 1.

   </blockquote>
   </details>

4. **If x + y = 12 and x - y = 2, what is the value of xy?** *[nipu bhai mcq clouditorg exam]*  
   (a) 35  
   (b) 30  
   (c) 25  
   (d) 20

   answer: a — 35  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 35.** Adding the two equations gives 2x = 14, so x = 7 and y = 5. Then xy = 7 × 5 = 35.

   **Step-by-step**

   Step 1: Add the equations: (x + y) + (x − y) = 12 + 2 → 2x = 14 → x = 7.

   Step 2: Put x = 7 into x + y = 12 → y = 5.

   Step 3: xy = 7 × 5 = **35**.

   Check: 7 + 5 = 12 ✓ and 7 − 5 = 2 ✓.

   Shortcut without finding x and y: (x + y)² − (x − y)² = 4xy, so 4xy = 144 − 4 = 140 and xy = **35**.

   **Why the other options are wrong**

   - (b) 30, (c) 25 and (d) 20 do not come from any pair (x, y) that satisfies both equations. For example, 25 would need x = y = 5, but then x − y = 0, not 2.

   **Remember for the exam**

   - (x + y)² = x² + 2xy + y²
   - (x − y)² = x² − 2xy + y²
   - (x + y)² − (x − y)² = 4xy
   - (x + y)² + (x − y)² = 2(x² + y²). Here: 144 + 4 = 148, so x² + y² = 74.
   - x² − y² = (x + y)(x − y) = 12 × 2 = 24.

   </blockquote>
   </details>

5. **The set (1, 2, 3, 5, 7, 8, 9) under multiplication modulo 10 is not a group. Given below are four possible reasons. Which one of them is false?** *[nipu bhai mcq 657]*  
   (a) It is not closed  
   (b) 2 does not have an inverse  
   (c) 3 does not have an inverse  
   (d) 8 does not have an inverse

   answer: c — 3 does not have an inverse  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) "3 does not have an inverse" is the false reason.** 3 × 7 = 21 ≡ 1 (mod 10), so 7 is the inverse of 3. The other three reasons are genuinely true. (This is GATE CSE 2006.)

   **Why it is right**

   A *group* is a set with an operation that satisfies four rules: *closure* (the result stays in the set), *associativity*, an *identity* element, and an *inverse* for every element. Here the operation is "multiply, then take the remainder after dividing by 10", and the identity is 1.

   An element a has an inverse modulo 10 only if gcd(a, 10) = 1. Checking each element of {1, 2, 3, 5, 7, 8, 9}:

   | Element | Inverse (a × b ≡ 1 mod 10) |
   |---|---|
   | 1 | 1 |
   | 2 | none (gcd 2) |
   | 3 | 7 (3 × 7 = 21) |
   | 5 | none (gcd 5) |
   | 7 | 3 |
   | 8 | none (gcd 2) |
   | 9 | 9 (9 × 9 = 81) |

   **Why the other options are true reasons (so not the answer)**

   - (a) Not closed: 2 × 5 = 10 ≡ 0 and 2 × 2 = 4, and neither 0 nor 4 is in the set. True.
   - (b) 2 has no inverse: 2 × anything is even, never ≡ 1 mod 10. True.
   - (d) 8 has no inverse: same reason as 2. True.

   **Remember for the exam**

   - Group = Closure + Associativity + Identity + Inverse. Add *commutativity* → *abelian group*.
   - Semigroup = closure + associativity. Monoid = semigroup + identity.
   - {1, 3, 7, 9} under multiplication mod 10 **is** a group (all co-prime to 10). Its size is φ(10) = 4.
   - Integers mod n under multiplication form a group only for the elements co-prime to n.

   </blockquote>
   </details>

## Geometry (4)

1. **If the radius of a circle is doubled, its area becomes how many times?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2 times  
   (b) 3 times  
   (c) 4 times  
   (d) 8 times

   answer: c — 4 times  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4 times.** Area = πr². If r becomes 2r, the new area is π(2r)² = 4πr², which is 4 times the old area.

   **Why it is right**

   The area of a circle depends on the **square** of the radius. When the radius is multiplied by k, the area is multiplied by k². Doubling the radius (k = 2) multiplies the area by 2² = **4**.

   **Why the other options are wrong**

   - (a) 2 times is what happens to the **circumference** (2πr), which depends on r, not r².
   - (b) 3 times does not match any power of 2.
   - (d) 8 times = 2³ is what happens to the **volume of a sphere** (4/3 πr³) when the radius is doubled.

   **Remember for the exam**

   | Quantity | Formula | Radius × k gives | Radius doubled |
   |---|---|---|---|
   | Circumference | 2πr | × k | 2 times |
   | Area of circle | πr² | × k² | 4 times |
   | Surface area of sphere | 4πr² | × k² | 4 times |
   | Volume of sphere | (4/3)πr³ | × k³ | 8 times |

   - If the radius increases by 10%, the area increases by 21% (1.1² = 1.21).
   - If the radius is halved, the area becomes 1/4.

   </blockquote>
   </details>

2. **The sum of the interior angles of a triangle is:** *[nipu bhai mcq clouditorg exam]*  
   (a) 90°  
   (b) 180°  
   (c) 270°  
   (d) 360°

   answer: b — 180°  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 180°.** In every triangle, the three inside (interior) angles always add up to exactly 180°.

   **Why it is right**

   An *interior angle* is the angle formed inside a shape where two sides meet. Draw a line through one corner of the triangle that is parallel to the opposite side. The two angles this line makes with the triangle's sides are equal to the other two corners (they are *alternate angles*). Together with the corner angle itself, the three angles sit on one straight line, and a straight line measures 180°. So $\angle A + \angle B + \angle C = 180°$ for every triangle, big or small.

   **Why the other options are wrong**

   - (a) 90° is just one right angle, the size of one corner in a right triangle, not the total.
   - (c) 270° is three right angles; no flat triangle reaches this.
   - (d) 360° is the sum for a quadrilateral (four-sided shape), not a triangle.

   **Remember for the exam**

   | Fact | Value |
   |---|---|
   | Sum of interior angles of a polygon with $n$ sides | $(n-2) \times 180°$ |
   | Triangle / quadrilateral / pentagon / hexagon | 180° / 360° / 540° / 720° |
   | Each angle of an equilateral triangle | 60° |
   | Sum of exterior angles of any polygon | 360° |
   | Exterior angle of a triangle | equals the sum of the two opposite interior angles |
   | Each interior angle of a regular $n$-gon | $\frac{(n-2)\times180°}{n}$ |

   </blockquote>
   </details>

3. **A rectangle has a length of 10cm and width of 5cm. What is its perimeter?** *[nipu bhai mcq clouditorg exam]*  
   (a) 15cm  
   (b) 30cm  
   (c) 50cm  
   (d) 25cm

   answer: b — 30cm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 30cm.** The perimeter of a rectangle is $2 \times (\text{length} + \text{width}) = 2 \times (10 + 5) = 30$ cm.

   **Why it is right**

   *Perimeter* is the total distance around the outside of a shape. A rectangle has two lengths and two widths, so we add all four sides:

   - Step 1: length + width = 10 + 5 = 15 cm
   - Step 2: there are two of each, so 2 × 15 = 30 cm

   **Why the other options are wrong**

   - (a) 15cm adds only one length and one width (half the perimeter).
   - (c) 50cm is the **area** (10 × 5 = 50), and area is measured in sq cm, not cm.
   - (d) 25cm adds three sides only (10 + 10 + 5).

   **Remember for the exam**

   | Shape | Perimeter | Area |
   |---|---|---|
   | Rectangle | $2(l + w)$ | $l \times w$ |
   | Square of side $a$ | $4a$ | $a^2$ |
   | Circle of radius $r$ | $2\pi r$ | $\pi r^2$ |
   | Diagonal of a rectangle | $\sqrt{l^2 + w^2}$ | — |

   - If the perimeter is fixed, the square gives the largest area among rectangles.

   </blockquote>
   </details>

4. **The base and height of a triangle are 12cm and 8cm respectively. Find the area.** *[nipu bhai mcq clouditorg exam]*  
   (a) 96 sq cm  
   (b) 48 sq cm  
   (c) 24 sq cm  
   (d) 20 sq cm

   answer: b — 48 sq cm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 48 sq cm.** Area of a triangle $= \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2} \times 12 \times 8 = 48$ sq cm.

   **Why it is right**

   The *height* is the straight-up (perpendicular) distance from the base to the opposite corner. A triangle is exactly half of a rectangle with the same base and height. The rectangle would have area 12 × 8 = 96 sq cm, so the triangle has half of that:

   - Step 1: base × height = 12 × 8 = 96
   - Step 2: half of 96 = 48 sq cm

   **Why the other options are wrong**

   - (a) 96 sq cm forgets to take half; it is the area of the full rectangle.
   - (c) 24 sq cm takes a quarter instead of a half.
   - (d) 20 sq cm just adds the numbers (12 + 8), which gives a length, not an area.

   **Remember for the exam**

   | Triangle type | Area formula |
   |---|---|
   | Any triangle (base $b$, height $h$) | $\frac{1}{2} b h$ |
   | Right triangle (legs $a$, $b$) | $\frac{1}{2} a b$ |
   | Equilateral triangle (side $a$) | $\frac{\sqrt{3}}{4} a^2$ |
   | Three sides known (Heron's formula) | $\sqrt{s(s-a)(s-b)(s-c)}$, where $s = \frac{a+b+c}{2}$ |

   </blockquote>
   </details>

## Percentage, Profit & Loss (3)

1. **A person buys a product for 500 TK and sells it for 600 TK. What is the percentage of profit?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10%  
   (b) 15%  
   (c) 20%  
   (d) 25%

   answer: c — 20%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 20%.** Profit is 600 − 500 = 100 TK, and profit percent is always measured on the cost price: $\frac{100}{500} \times 100 = 20\%$.

   **Why it is right**

   The *cost price* (CP) is what you pay to buy something. The *selling price* (SP) is what you get when you sell it. If SP is more than CP, the difference is profit.

   - Step 1: Profit = SP − CP = 600 − 500 = 100 TK
   - Step 2: Profit % = $\frac{\text{Profit}}{\text{CP}} \times 100 = \frac{100}{500} \times 100 = 20\%$

   **Why the other options are wrong**

   - (a) 10% and (b) 15% do not come from any correct step.
   - (d) 25% would be right only if 100 were divided by 400; it is not the profit on 500.
   - A common trap: dividing by SP gives $\frac{100}{600} \times 100 \approx 16.67\%$, which is wrong because profit % is taken on CP.

   **Remember for the exam**

   | Quantity | Formula |
   |---|---|
   | Profit % | $\frac{SP - CP}{CP} \times 100$ |
   | Loss % | $\frac{CP - SP}{CP} \times 100$ |
   | SP for a profit of $x\%$ | $CP \times \frac{100 + x}{100}$ |
   | CP from SP and profit $x\%$ | $SP \times \frac{100}{100 + x}$ |
   | Discount % | on the marked price, not on CP |

   </blockquote>
   </details>

2. **What is 25% of 25% of 400?** *[nipu bhai mcq clouditorg exam]*  
   (a) 25  
   (b) 50  
   (c) 75  
   (d) 100

   answer: a — 25  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 25.** Take 25% twice: 25% of 400 is 100, and 25% of 100 is 25.

   **Why it is right**

   "Of" in percentage problems means multiply. 25% is the same as $\frac{1}{4}$.

   - Step 1: 25% of 400 = $\frac{1}{4} \times 400 = 100$
   - Step 2: 25% of 100 = $\frac{1}{4} \times 100 = 25$
   - In one line: $\frac{1}{4} \times \frac{1}{4} \times 400 = \frac{400}{16} = 25$

   **Why the other options are wrong**

   - (b) 50 would be 50% of 100 (or 25% + 25% = 50% of 100), which adds the percentages instead of multiplying them.
   - (c) 75 does not come from any correct step.
   - (d) 100 is only the first step (25% of 400); it stops halfway.

   **Remember for the exam**

   - Successive percentages multiply: $x\%$ of $y\%$ of $N = \frac{x}{100} \times \frac{y}{100} \times N$.
   - Useful fraction forms: 50% = 1/2, 25% = 1/4, 20% = 1/5, 12.5% = 1/8, 33⅓% = 1/3.
   - $x\%$ of $y$ equals $y\%$ of $x$ (for example, 8% of 50 = 50% of 8 = 4).
   - An increase of $a\%$ followed by $b\%$ gives a net change of $a + b + \frac{ab}{100}$ percent.

   </blockquote>
   </details>

3. **Convert 3/4 into percentage.** *[nipu bhai mcq clouditorg exam]*  
   (a) 30%  
   (b) 40%  
   (c) 75%  
   (d) 80%

   answer: c — 75%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 75%.** To turn a fraction into a percentage, multiply it by 100: $\frac{3}{4} \times 100 = 75\%$.

   **Why it is right**

   *Percent* means "out of 100". So we ask: 3 out of 4 is how many out of 100? Since $\frac{100}{4} = 25$, one quarter is 25%, and three quarters is $3 \times 25 = 75\%$. As a decimal, $\frac{3}{4} = 0.75$, and $0.75 \times 100 = 75$.

   **Why the other options are wrong**

   - (a) 30% and (b) 40% just put the digits 3 and 4 in front of a zero; they are 3/10 and 4/10.
   - (d) 80% is 4/5, not 3/4.

   **Remember for the exam**

   | Fraction | Percentage |
   |---|---|
   | 1/2 | 50% |
   | 1/3 | 33⅓% |
   | 1/4 | 25% |
   | 3/4 | 75% |
   | 1/5 | 20% |
   | 1/8 | 12.5% |
   | 3/8 | 37.5% |

   - Fraction to percent: multiply by 100. Percent to fraction: divide by 100 and simplify (75% = 75/100 = 3/4).

   </blockquote>
   </details>

## Ratio & Proportion (2)

1. **The ratio of two numbers is 5:8 and their difference is 69. What is the value of the smaller number?** *[nipu bhai mcq clouditorg exam]*  
   (a) 105  
   (b) 115  
   (c) 125  
   (d) 135

   answer: b — 115  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 115.** Write the numbers as $5x$ and $8x$. Their difference is $3x = 69$, so $x = 23$ and the smaller number is $5 \times 23 = 115$.

   **Why it is right**

   A ratio 5:8 means the numbers are 5 equal parts and 8 equal parts of the same size. Call one part $x$.

   - Step 1: numbers are $5x$ and $8x$
   - Step 2: difference $= 8x - 5x = 3x = 69$, so $x = 23$
   - Step 3: smaller $= 5 \times 23 = 115$, larger $= 8 \times 23 = 184$
   - Check: $184 - 115 = 69$ ✓ and $115 : 184 = 5 : 8$ ✓

   **Why the other options are wrong**

   - (a) 105 gives $x = 21$, so the difference would be $3 \times 21 = 63$, not 69.
   - (c) 125 gives $x = 25$, so the difference would be 75.
   - (d) 135 gives $x = 27$, so the difference would be 81.

   **Remember for the exam**

   - Ratio $a:b$ with difference $D$: one part $= \frac{D}{b - a}$.
   - Ratio $a:b$ with sum $S$: one part $= \frac{S}{a + b}$.
   - Always check your answer by putting the numbers back into both conditions.

   </blockquote>
   </details>

2. **If a:b = 2:3 and b:c = 4:5, then a:c = ?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8:15  
   (b) 2:5  
   (c) 6:15  
   (d) 10:12

   answer: a — 8:15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 8:15.** Multiply the two ratios through the common term $b$: $\frac{a}{c} = \frac{a}{b} \times \frac{b}{c} = \frac{2}{3} \times \frac{4}{5} = \frac{8}{15}$.

   **Why it is right**

   The letter $b$ appears in both ratios, but with different values (3 in the first, 4 in the second). We make $b$ the same in both so the ratios can be joined. The LCM of 3 and 4 is 12.

   - Step 1: $a:b = 2:3 = 8:12$ (multiply by 4)
   - Step 2: $b:c = 4:5 = 12:15$ (multiply by 3)
   - Step 3: now $a:b:c = 8:12:15$, so $a:c = 8:15$

   **Why the other options are wrong**

   - (b) 2:5 just takes the first number of one ratio and the last of the other, ignoring that $b$ is different.
   - (c) 6:15 multiplies only one side correctly (2 × 3 : 5 × 3); it equals 2:5.
   - (d) 10:12 mixes the numbers in a way that has no meaning.

   **Remember for the exam**

   - $a:c = (a:b) \times (b:c)$, so multiply the first terms and the second terms.
   - For $a:b:c$ from $a:b = p:q$ and $b:c = r:s$: $a:b:c = pr : qr : qs$.
   - Compound ratio of $a:b$ and $c:d$ is $ac : bd$.
   - Duplicate ratio of $a:b$ is $a^2 : b^2$; sub-duplicate ratio is $\sqrt{a} : \sqrt{b}$.

   </blockquote>
   </details>

## Time & Work (1)

1. **If 15 men can complete a work in 20 days, how many days will it take for 10 men to complete the same work?** *[nipu bhai mcq clouditorg exam]*  
   (a) 25  
   (b) 30  
   (c) 35  
   (d) 40

   answer: b — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 30.** The total work is fixed, so men × days stays the same: $15 \times 20 = 10 \times D_2$, which gives $D_2 = 30$ days.

   **Why it is right**

   Measure the work in *man-days* (the work one man does in one day).

   - Step 1: total work = 15 men × 20 days = 300 man-days
   - Step 2: with 10 men, days needed = $\frac{300}{10} = 30$ days

   Fewer men means more days. This is called *inverse proportion*: when one quantity goes down, the other goes up so that their product stays the same.

   **Why the other options are wrong**

   - (a) 25 is too few days; 10 × 25 = 250 man-days, less than the 300 needed.
   - (c) 35 and (d) 40 give 350 and 400 man-days, more than needed.

   **Remember for the exam**

   - Basic rule: $M_1 D_1 = M_2 D_2$.
   - With working hours: $M_1 D_1 H_1 = M_2 D_2 H_2$.
   - With different amounts of work: $\frac{M_1 D_1}{W_1} = \frac{M_2 D_2}{W_2}$.
   - If A finishes a job in $a$ days and B in $b$ days, together they need $\frac{ab}{a + b}$ days.

   </blockquote>
   </details>

## Average & Age Problems (1)

1. **The average age of 3 boys is 15 years. If their ages are in the ratio 3:5:7, what is the age of the youngest boy?** *[nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 9.** Total age = 15 × 3 = 45 years. Split 45 in the ratio 3:5:7 (15 parts), so one part is 3 years and the youngest is $3 \times 3 = 9$ years.

   **Why it is right**

   *Average* = total ÷ number of items, so total = average × number of items.

   - Step 1: total age = 15 × 3 = 45 years
   - Step 2: total ratio parts = 3 + 5 + 7 = 15
   - Step 3: one part = $\frac{45}{15} = 3$ years
   - Step 4: ages are 9, 15 and 21 years; the youngest is 9
   - Check: $\frac{9 + 15 + 21}{3} = 15$ ✓

   **Why the other options are wrong**

   - (a) 7 takes the largest ratio term as an age.
   - (b) 8 and (d) 10 do not split 45 in the ratio 3:5:7.

   **Remember for the exam**

   - Total = average × count.
   - Share of a quantity $S$ in ratio $a:b:c$: first share $= \frac{a}{a+b+c} \times S$.
   - When every person's age goes up by $k$ years, the average also goes up by $k$.
   - New average after adding a person: $\frac{\text{old total} + \text{new value}}{n + 1}$.

   </blockquote>
   </details>

## Speed, Time & Distance (1)

1. **A train 150m long is running at 54 km/hr. How much time will it take to pass a pole?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8 sec  
   (b) 10 sec  
   (c) 12 sec  
   (d) 15 sec

   answer: b — 10 sec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 10 sec.** Change the speed to m/s: $54 \times \frac{5}{18} = 15$ m/s. To pass a pole the train covers its own length, so time $= \frac{150}{15} = 10$ seconds.

   **Why it is right**

   A pole has almost no width. So the train has passed it once the whole train, from engine to last coach, has gone by. That distance is just the train's length, 150 m.

   - Step 1: convert units. 1 km/hr $= \frac{1000 \text{ m}}{3600 \text{ s}} = \frac{5}{18}$ m/s, so $54 \times \frac{5}{18} = 15$ m/s
   - Step 2: time = distance ÷ speed $= \frac{150}{15} = 10$ s

   **Why the other options are wrong**

   - (a) 8 sec would need a speed of 18.75 m/s (67.5 km/hr).
   - (c) 12 sec would need 12.5 m/s (45 km/hr).
   - (d) 15 sec would need 10 m/s (36 km/hr).

   **Remember for the exam**

   | Situation | Distance covered |
   |---|---|
   | Train passes a pole, man or post | length of the train |
   | Train passes a platform or bridge | train length + platform length |
   | Two trains pass each other | sum of both lengths |

   - km/hr → m/s: multiply by 5/18. m/s → km/hr: multiply by 18/5.
   - Relative speed: opposite directions → add speeds; same direction → subtract speeds.

   </blockquote>
   </details>

## Matrix & Determinant (1)

1. **The number of different nxn symmetric matrices with each element being either 0 or 1 is:** *[nipu bhai mcq 657]*  
   [Note: power (2,x) is same as 2*]

   (a) power(2, n)  
   (b) power(2, n²)  
   (c) power(2, (n² + n)/2)  
   (d) power (2, (n² – n)/2)

   answer: c — power(2, (n² + n)/2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) power(2, (n² + n)/2).** A symmetric matrix is decided completely by its diagonal and the entries above it. There are $\frac{n(n+1)}{2}$ such places, each can be 0 or 1, so there are $2^{n(n+1)/2}$ matrices.

   **Why it is right**

   A matrix $A$ is *symmetric* when $A = A^T$, that is, $a_{ij} = a_{ji}$ for every $i$ and $j$. The diagonal acts as a mirror: once you fill the diagonal and the upper triangle, the lower triangle is forced to be a copy.

   - Row 1 has $n$ free places (from the diagonal to the right), row 2 has $n - 1$, and so on, down to 1 in the last row.
   - Free places $= n + (n-1) + \dots + 1 = \frac{n(n+1)}{2} = \frac{n^2 + n}{2}$.
   - Each free place has 2 choices, so the count is $2^{(n^2 + n)/2}$.

   Check with $n = 2$: free places are $a_{11}, a_{12}, a_{22}$, so $2^3 = 8$ matrices. A brute-force count over all 16 binary 2×2 matrices also finds exactly 8 symmetric ones (and 64 for $n = 3$, which is $2^6$).

   This is GATE CS 2004 Question 26, and GeeksforGeeks gives option (c).

   **Why the other options are wrong**

   - (a) $2^n$ counts only the diagonal choices.
   - (b) $2^{n^2}$ counts **all** binary $n \times n$ matrices, symmetric or not.
   - (d) $2^{(n^2 - n)/2}$ counts only the places strictly above the diagonal and forgets the diagonal.

   **Remember for the exam**

   | Binary $n \times n$ matrices (0/1 entries) | Count |
   |---|---|
   | All matrices | $2^{n^2}$ |
   | Symmetric | $2^{n(n+1)/2}$ |
   | Upper triangular (zeros below the diagonal) | $2^{n(n+1)/2}$ |
   | Diagonal matrices | $2^n$ |

   - The same idea counts relations on a set of $n$ elements: reflexive $2^{n^2 - n}$, symmetric $2^{n(n+1)/2}$.

   </blockquote>
   </details>
