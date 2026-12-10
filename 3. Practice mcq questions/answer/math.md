<!-- TOC START -->
**Table of Contents** — 14 subtopics · 133 questions

MCQ **practice questions** for **Math** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Numerical Methods (50)](#numerical-methods-50)
- [Mathematical Logic (26)](#mathematical-logic-26)
- [Set Theory (11)](#set-theory-11)
- [Permutation, Combination & Probability (11)](#permutation-combination--probability-11)
- [Basic Arithmetic (9)](#basic-arithmetic-9)
- [Analytical Reasoning (7)](#analytical-reasoning-7)
- [Algebra (6)](#algebra-6)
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
   explanation: Numerical analysis gives \*\*approximate solutions\*\* where exact solutions are hard/impossible. ## Artificial Intelligence

2. **Round-off error occurs due to:** *[nipu bhai mcq 675]*  
   (a) Approximations in number storage  
   (b) Formula  
   (c) Algorithm  
   (d) None

   answer: a — Approximations in number storage  
   explanation: Computers store numbers with limited precision → round-off error.

3. **Gaussian elimination is used to:** *[nipu bhai mcq 672]*  
   (a) Solve linear equations  
   (b) Differentiate functions  
   (c) Integrate functions  
   (d) Interpolation

   answer: a — Solve linear equations  
   explanation: Gaussian elimination reduces the coefficient matrix to an \*\*upper triangular form\*\* and then solves by \*\*back substitution\*\*.

4. **Pivoting in Gaussian elimination helps to:** *[nipu bhai mcq 672]*  
   (a) Reduce speed  
   (b) Avoid division by zero  
   (c) Simplify integration  
   (d) None

   answer: b — Avoid division by zero  
   explanation: Pivoting avoids division by small/zero elements, which reduces round-off errors and increases stability.

5. **Gauss-Jordan method reduces the matrix to:** *[nipu bhai mcq 672]*  
   (a) Upper triangular  
   (b) Row echelon form  
   (c) Identity matrix  
   (d) Diagonal only

   answer: c — Identity matrix  
   explanation: In Gauss-Jordan, the matrix is fully reduced to \*\*identity matrix\*\*, giving the solution directly without back substitution.

6. **Complexity of Gaussian elimination is:** *[nipu bhai mcq 672]*  
   (a) O(n²)  
   (b) O(n³)  
   (c) O(2ⁿ)  
   (d) O(n)

   answer: b — O(n³)  
   explanation: Gaussian elimination requires about \*\*n³ operations\*\*, making it expensive for large systems.

7. **Gauss-Jordan elimination is:** *[nipu bhai mcq 672]*  
   (a) Faster than Gaussian  
   (b) Slower but more stable  
   (c) Same speed  
   (d) Never used

   answer: b — Slower but more stable  
   explanation: Gauss-Jordan is computationally more costly but often gives more numerical stability.

8. **Lagrange interpolation is based on:** *[nipu bhai mcq 672]*  
   (a) Difference tables  
   (b) Polynomial basis functions  
   (c) Integration formulas  
   (d) Differential equations

   answer: b — Polynomial basis functions  
   explanation: Lagrange interpolation builds a unique \*\*(n−1)-degree polynomial\*\* through n data points.

9. **Degree of polynomial for n points is:** *[nipu bhai mcq 672]*  
   (a) n  
   (b) n−1  
   (c) n+1  
   (d) Infinite

   answer: b — n−1  
   explanation: n points determine a unique polynomial of degree at most \*\*n−1\*\*.

10. **Newton’s divided difference method works for:** *[nipu bhai mcq 672]*  
   (a) Equally spaced points  
   (b) Unequally spaced points  
   (c) Only 2 points  
   (d) None

   answer: b — Unequally spaced points  
   explanation: Divided differences are valid even if points are \*\*unequally spaced\*\*.9.

11. **Newton forward difference is best for:** *[nipu bhai mcq 672]*  
   (a) Middle values  
   (b) First values  
   (c) Last values  
   (d) None

   answer: b — First values  
   explanation: Forward difference formula is more accurate near the \*\*beginning of the table\*\*.

12. **Central difference formula is:** *[nipu bhai mcq 672]*  
   (a) Less accurate  
   (b) More accurate  
   (c) Same as forward  
   (d) Only for last point

   answer: b — More accurate  
   explanation: Central difference uses symmetric points → errors cancel → higher accuracy.

13. **Numerical differentiation is obtained from:** *[nipu bhai mcq 672]*  
   (a) Interpolation polynomial  
   (b) Integration rules  
   (c) Gaussian elimination  
   (d) Newton-Raphson

   answer: a — Interpolation polynomial  
   explanation: Differentiation formulas are derived by differentiating interpolation polynomials.

14. **Forward difference formula is suitable near:** *[nipu bhai mcq 673]*  
   (a) Middle values  
   (b) End values  
   (c) Starting values  
   (d) None

   answer: c — Starting values  
   explanation: Forward difference works well near the \*\*start of the table\*\*.

15. **Backward difference formula is suitable near:** *[nipu bhai mcq 673]*  
   (a) Beginning  
   (b) End  
   (c) Middle  
   (d) All

   answer: b — End  
   explanation: Backward difference uses data at the end of the interval.

16. **Central difference formula for first derivative is:** *[nipu bhai mcq 673]*  
   (a) (f(x+h) − f(x))/h  
   (b) (f(x+h) − f(x−h))/(2h)  
   (c) (f(x+h) + f(x−h))/2  
   (d) None

   answer: b — (f(x+h) − f(x−h))/(2h)  
   explanation: Central difference gives better approximation using symmetric points.

17. **Error in forward difference is proportional to:** *[nipu bhai mcq 673]*  
   (a) h  
   (b) h²  
   (c) h³  
   (d) 1/h

   answer: a — h  
   explanation: Truncation error of forward difference is \*\*O(h)\*\*.

18. **Trapezoidal rule approximates function by:** *[nipu bhai mcq 673]*  
   (a) Straight line  
   (b) Quadratic curve  
   (c) Cubic curve  
   (d) None

   answer: a — Straight line  
   explanation: Trapezoidal rule replaces curve by straight lines between points.

19. **Simpson’s 1/3 rule uses:** *[nipu bhai mcq 673]*  
   (a) 2 intervals  
   (b) 3 intervals  
   (c) 1 interval  
   (d) 4 intervals

   answer: a — 2 intervals  
   explanation: \*\*(2 intervals, 3 points)\*\* Simpson’s 1/3 rule fits a quadratic polynomial over \*\*two subintervals\*\*.

20. **Simpson’s 3/8 rule uses:** *[nipu bhai mcq 673]*  
   (a) 2 points  
   (b) 3 points  
   (c) 4 points  
   (d) 5 points

   answer: c — 4 points  
   explanation: Simpson’s 3/8 rule fits a cubic using \*\*four points (three intervals)\*\*.

21. **Error in trapezoidal rule is proportional to:** *[nipu bhai mcq 673]*  
   (a) h²  
   (b) h³  
   (c) h⁴  
   (d) h

   answer: a — h²  
   explanation: Trapezoidal error term = −(b−a)/12 \* h² f″(ξ).

22. **Romberg integration is based on:** *[nipu bhai mcq 673]*  
   (a) Newton forward difference  
   (b) Richardson extrapolation  
   (c) Lagrange polynomial  
   (d) Gaussian elimination

   answer: b — Richardson extrapolation  
   explanation: Romberg improves trapezoidal rule using \*\*extrapolation techniques\*\*.

23. **Bisection method is:** *[nipu bhai mcq 673]*  
   (a) Iterative  
   (b) Direct  
   (c) Exact  
   (d) None

   answer: a — Iterative  
   explanation: Bisection repeatedly halves the interval containing the root → iterative but always converges.

24. **Condition for applying bisection method is:** *[nipu bhai mcq 673]*  
   (a) f(a)f(b) > 0  
   (b) f(a)f(b) < 0  
   (c) f(a) = f(b)  
   (d) None

   answer: b — f(a)f(b) < 0  
   explanation: Root exists if function changes sign → \*\*f(a)f(b) < 0\*\*.

25. **Newton-Raphson method formula is:** *[nipu bhai mcq 673]*  
   (a) $x_{n+1} = x_n - f(x_n)/f'(x_n)$  
   (b) $x_{n+1} = (a+b)/2$  
   (c) $x_{n+1} = f(x_n)$  
   (d) None

   answer: a — $x_{n+1} = x_n - f(x_n)/f'(x_n)$  
   explanation: Newton-Raphson uses tangent line approximation.

26. **Convergence of Newton-Raphson method is:** *[nipu bhai mcq 674]*  
   (a) Linear  
   (b) Quadratic  
   (c) Cubic  
   (d) None

   answer: b — Quadratic  
   explanation: Newton-Raphson converges very fast (quadratic) if initial guess is good.

27. **Secant method does not require:** *[nipu bhai mcq 674]*  
   (a) Initial guess  
   (b) Derivative  
   (c) Function value  
   (d) Iteration

   answer: b — Derivative  
   explanation: Secant method uses finite difference instead of derivative.

28. **Euler’s method is:** *[nipu bhai mcq 674]*  
   (a) First-order method  
   (b) Second-order method  
   (c) Fourth-order method  
   (d) None

   answer: a — First-order method  
   explanation: Euler’s method is the simplest first-order numerical ODE solver.

29. **Modified Euler’s method is also called:** *[nipu bhai mcq 674]*  
   (a) Runge-Kutta 2nd order  
   (b) Runge-Kutta 4th order  
   (c) Trapezoidal rule  
   (d) Gauss method

   answer: a — Runge-Kutta 2nd order  
   explanation: Modified Euler is a \*\*2nd-order Runge-Kutta method\*\*.

30. **Runge-Kutta 4th order is popular because:** *[nipu bhai mcq 674]*  
   (a) High accuracy  
   (b) Low cost  
   (c) Both  
   (d) None

   answer: c — Both  
   explanation: RK4 is widely used as it balances accuracy with computation cost.

31. **Local truncation error in Euler’s method is:** *[nipu bhai mcq 674]*  
   (a) O(h²)  
   (b) O(h)  
   (c) O(h³)  
   (d) O(h⁴)

   answer: a — O(h²)  
   explanation: Local error per step is O(h²), but global error is O(h).

32. **Runge-Kutta 4th order local error is:** *[nipu bhai mcq 674]*  
   (a) O(h²)  
   (b) O(h³)  
   (c) O(h⁴)  
   (d) O(h⁵)

   answer: d — O(h⁵)  
   explanation: RK4 has local truncation error of O(h⁵), global error O(h⁴).

33. **Least square method is used to:** *[nipu bhai mcq 674]*  
   (a) Differentiate  
   (b) Integrate  
   (c) Curve fitting  
   (d) Solve ODE

   answer: c — Curve fitting  
   explanation: Least square finds the curve that best fits data by minimizing squared errors.

34. **The normal equation in least square comes from:** *[nipu bhai mcq 674]*  
   (a) Minimizing sum of residuals  
   (b) Minimizing sum of squared residuals  
   (c) Maximizing residuals  
   (d) None

   answer: b — Minimizing sum of squared residuals  
   explanation: Least square minimizes Σ(residual²).

35. **Least square fitting of straight line is:** *[nipu bhai mcq 674]*  
   (a) y = ax+b  
   (b) y = ax²+bx+c  
   (c) y = ae^x  
   (d) None

   answer: a — y = ax+b  
   explanation: Straight line fitting is the simplest case.

36. **Least square fitting of exponential y=ae^bx is converted into:** *[nipu bhai mcq 674]*  
   (a) Linear form  
   (b) Quadratic form  
   (c) Cubic form  
   (d) None

   answer: a — Linear form  
   explanation: Taking log → ln(y) = ln(a) + bx → linear in terms of ln(y).

37. **Advantage of least squares is:** *[nipu bhai mcq 674]*  
   (a) Reduces random error effect  
   (b) Increases error  
   (c) Approximate only  
   (d) None

   answer: a — Reduces random error effect  
   explanation: By minimizing squared error, random errors are smoothed out.

38. **Which method always converges?** *[nipu bhai mcq 675]*  
   (a) Bisection  
   (b) Newton-Raphson  
   (c) Secant  
   (d) None

   answer: a — Bisection  
   explanation: Bisection is slow but guaranteed to converge.

39. **Condition for stability in numerical ODE:** *[nipu bhai mcq 675]*  
   (a) Step size is very large  
   (b) Step size small  
   (c) Any step size  
   (d) None

   answer: b — Step size small  
   explanation: Too large h may cause divergence, so small h ensures stability.

40. **Condition number of a matrix measures:** *[nipu bhai mcq 675]*  
   (a) Accuracy  
   (b) Stability  
   (c) Sensitivity of solution  
   (d) None

   answer: c — Sensitivity of solution  
   explanation: Condition number shows how solution changes with small changes in data.

41. **Ill-conditioned system means:** *[nipu bhai mcq 675]*  
   (a) Large condition number  
   (b) Small condition number  
   (c) No solution  
   (d) None

   answer: a — Large condition number  
   explanation: Large condition number → very sensitive → ill-conditioned.

42. **Numerical method is said to be consistent if:** *[nipu bhai mcq 675]*  
   (a) Error → 0 when h → 0  
   (b) Error grows  
   (c) Stable always  
   (d) None

   answer: a — Error → 0 when h → 0  
   explanation: Consistency means truncation error tends to zero as step size decreases.

43. **Numerical method is stable if:** *[nipu bhai mcq 675]*  
   (a) Error grows rapidly  
   (b) Error does not grow  
   (c) Error is ignored  
   (d) None

   answer: b — Error does not grow  
   explanation: Stability means small errors do not amplify in iteration.

44. **Order of accuracy of trapezoidal rule is:** *[nipu bhai mcq 675]*  
   (a) First order  
   (b) Second order  
   (c) Third order  
   (d) Fourth order

   answer: b — Second order  
   explanation: Trapezoidal rule is \*\*O(h²) accurate\*\*.

45. **Order of accuracy of Simpson’s 1/3 rule is:** *[nipu bhai mcq 675]*  
   (a) O(h²)  
   (b) O(h³)  
   (c) O(h⁴)  
   (d) O(h)

   answer: c — O(h⁴)  
   explanation: Simpson’s 1/3 is \*\*fourth-order accurate\*\*.

46. **Advantage of bisection method:** *[nipu bhai mcq 675]*  
   (a) Very fast  
   (b) Guaranteed convergence  
   (c) Uses derivative  
   (d) None

   answer: b — Guaranteed convergence  
   explanation: Bisection is slower but always converges.

47. **Newton-Raphson may fail if:** *[nipu bhai mcq 675]*  
   (a) Initial guess is poor  
   (b) Derivative is zero  
   (c) Function not continuous  
   (d) All above

   answer: d — All above  
   explanation: Newton-Raphson requires good initial guess & nonzero derivative.

48. **Iterative methods are preferred for:** *[nipu bhai mcq 676]*  
   (a) Small systems  
   (b) Large systems  
   (c) Both  
   (d) None

   answer: b — Large systems  
   explanation: Iterative methods (Jacobi, Gauss-Seidel) are better for large sparse systems.

49. **Least square method minimizes:** *[nipu bhai mcq 676]*  
   (a) Absolute error  
   (b) Maximum error  
   (c) Sum of squared error  
   (d) None

   answer: c — Sum of squared error  
   explanation: Criterion of least squares = minimize Σ(residual²).

50. **Truncation error arises due to:** *[nipu bhai mcq 675]*  
   (a) Approximating infinite series  
   (b) Limited storage  
   (c) Data loss  
   (d) None

   answer: a — Approximating infinite series  
   explanation: Truncation error occurs when infinite process (e.g., Taylor series) is cut short.

## Mathematical Logic (26)

1. **Which of the following is/are tautology:** *[nipu bhai mcq 650]*  
   (a) (a ∨ b) → (b ∧ c)  
   (b) (a ∧ b) → (b ∨ c)  
   (c) (a ∨ b) → (b → c)  
   (d) (a → b) → (b → c)

   answer: b — (a ∧ b) → (b ∨ c)  
   explanation: (a) (a ∨ b) → (b ∧ c) = (a + b)′ + bc = a′ b′ + bc Therefore, ((a ∨ b) → (b ∧ c)) is contingency and not tautology. (b) (a ∧ b) → (b ∨ c) = ab → b + c = (ab)′ + b + c = a′ + b′ + b + c = a′ + 1 + c = 1 So ((a ∧ b) → (b ∨ c)) is tautology. (c) (a ∨ b) → (b → c) = (a + b) → (b′ + c) = (a + b)′ + b′ + c = a′ b′ + b′ + c = b′ + c So ((a ∨ b) → (b → c)) is contingency but not tautology. (d) (a → b) → (b → c) = (a′ + b) → (b′ + c) = (a′ + b)′ + b′ + c = ab′ + b′ + c = b′ + c Therefore, ((a → b) → (b → c)) is contingency but not tautology.

2. **Let a. b. c. d be propositions. Assume that the equivalence a ↔ (b∨ ¬ b) and b ↔ c hold. Then the truth-value of the formula (a ∧ b) → (a ∧ c) ∨ d is always** *[nipu bhai mcq 651]*  
   (a) True  
   (b) Faise  
   (c) Same as the truth-value of b  
   (d) Same as the truth-value of d

   answer: a — True  
   explanation: a ↔ (b ∨ ¬b) a ↔ True So a is true, i.e. a = 1 - b ↔ c holds. So b = c Now the given expression is (a ∧ b) → ((a ∧ c) ∨ d) ≡ (a . b) → ((a . c) + d) Putting a = 1 in above expression we get 1.b → ((1 . c) + d) ≡ b → c + d ≡ b′ + c + d Now putting b = c in above expression we get ≡ c′ + c + d ≡ 1 + d ≡ 1 So the expression is always true.

3. **The following propositional statement is (P → (Q ∨ R)) ((P ∧ Q) → R)** *[nipu bhai mcq 651]*  
   (a) Satisfiable but not valid  
   (b) Valid  
   (c) A contradiction  
   (d) None of the above

   answer: a — Satisfiable but not valid  
   explanation: (P → (Q ∨ R)) → ((P ∧ Q) → R) ≡ (P → Q + R) → (PQ → R) ≡ [P + Q + R] → [(PQ)′ + R] ≡ [P′ + Q + R] → [P′ + Q′ + R] ≡ (P′ + Q + R)′ + P′ + Q′ + R ≡ P Q′ R′ + P′ + Q′ + R ≡ Q′ + Q′ P R′ + P′ + R ≡ Q′ + P′ +R (by absorption law) Which is a contingency (i.e. satisfiable but not valid).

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

   answer: b — I and IV  
   explanation: I ¬ ∀xP(x) = ∃x ¬ P(x) and IV ∃x ¬ P(x) Clearly, choices I and IV are equivalent. II ¬∃xP(x) = ∀x ¬ P(x) and III ¬∃x[¬P(x)] = ∀xP(x) Clearly II and III are not equivalent to each other or to I and IV.

5. **Which one of the following is NOT logically equivalent to ¬∃x(∀y(α) ∀z(β))** *[nipu bhai mcq 654]*  
   (a) ∀x(∃z(¬β) → ∀y(α))  
   (b) ∀x(∃z(β) → ∃y(¬α))  
   (c) ∀x(∀y(α) → ∀z(¬β))  
   (d) ∀x(∃y(¬α) → ∃z(¬β))

   answer: a — ∀x(∃z(¬β) → ∀y(α))  
   explanation: Let, ∀y(α) = P, ∀z(β) = Q Then, ∃y(¬α) = ¬P and ∃z(β) = ¬ Q Given, ¬∃x(∀y(α) ∧ ∀z(β)) = ¬∃x (P ∧ Q) = ¬∀x(¬P∨¬Q) = ∀x(P → ¬Q) (a) ∀x(∃z(β) → ∀y(α)) = ∀x(¬Q → P) (b) ∀x(∀z(β) ∃y(¬α)) = ∀x(Q→ ¬P) = ∀x(P → ¬Q) (c) ∀x(∀y(α) → ∃z(¬β)) = ∀x(P → ¬ Q) (d) ∀x(∃y(¬α) ∨ ∃z(¬β)) = ∀x(¬P∨¬Q) = ∀x(P → ¬ Q) ∴ Only (a) is not logically equivalent to ∀x(P → ¬Q)

6. **The CORRECT formula for the sentence, "not all rainy days are cold" is** *[nipu bhai mcq 654]*  
   (a) ∃d(Rainy (d)∧~Cold (d))  
   (b) ∀d(~Rainy (d)→Cold (d))  
   (c) ∃d(~Rainy (d)→ Cold (d))  
   (d) ∃d(Rainy (d)∧ Cold (d))

   answer: d — ∃d(Rainy (d)∧ Cold (d))  
   explanation: Not (all rainy days are cold): ~ (∀d (Rainy (d) → Cold (d))) ≡ ~ (∀d (~Rainy (d) ∨ Cold (d))) = ∃d (Rainy (d)∧ ~ Cold (d)) Alternate Method: Not all rainy days are cold is same as some rainy days are not cold which is same as ∃d (Rainy (d) ∧ ~ Cold (d))

7. **Which one of the following is Not equivalent to p ↔ q?** *[nipu bhai mcq 654]*  
   (a) (¬p ∨ q) ∧ (p∨ ¬q)  
   (b) (¬p ∨ q) ∧ (p → q)  
   (c) (¬p ∧ q) ∨ (p∧ ¬q)  
   (d) (¬p ∧ ¬q) ∨ (p ∧ q)

   answer: c — (¬p ∧ q) ∨ (p∧ ¬q)  
   explanation: Here, option (a) and (b) can be reduced to (p ← q) ∧ (q ← p) and hence = p ↔ q Option (d) is p′q′ + pq = p ↔ q. Option (c) is p′q + pq′ = p ⊕ q which is not equivalent to p ↔ q.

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
   explanation: I. ∀x∃y R(x,y) → ∃y (∃x R(x,y)) is true, since ∃y (∃x R(x,y)) = ∃x (∃y R(x, y)) II. ∀x∃y R(x,y) → ∃y (∀x R(x,y)) is false Since ∃y when it is outside is stronger then when it is inside. III. ∀x∃y R(x,y) → ∀y∃x R(x, y) is false Since R(x, y) may not be symmetric in x and y. IV. ∀x∃y R(x,y) → ¬(∃x∀y ¬R(x,y)) is true Since ¬(∀y¬ R(x,y)) ≡ ∀x∃y R(x,y) So, IV will reduce to ∀x∃y R(x,y) → ∀x∃y R(x,y) which is trivially true. So correct answer is I and IV only which is option (b).

9. **Let p, q and r be propositions and the expression (p → q) → r be a contradiction. Then, the expression (r → p) → g is** *[nipu bhai mcq 655]*  
   (a) A tautology  
   (b) A contradiction  
   (c) Always TRUE when p is FALSE  
   (d) Always TRUE when a is TRUE

   answer: d — Always TRUE when a is TRUE  
   explanation: (p → q) → r = 0 i.e., (p′ + q)′ + r = 0 i.e... pq′ + r = 0 This is possible only if pq′ = 0 and r = 0 Now, pq′ = 0 iff p = 0 or q′ = 0 So, final solution is r = 0 and (p = 0 or q′ = 0) Now let us see (r→ p) → q ≡ ('r + p)′ + q ≡ rp′ + q But we have previously shown that r = 0 So, rp′ = 0 So, (r → p) → q = rp′ + q ≡ 0 + q ≡ q So, truth value of (r → p) → q is same as that of q. So, it is true whenever q is true. So option (d) is correct. Note: Since we have shown that (p = 0 (or) q′ = 0) is true, Option (c) is false because when p is false i.e.. when p = 0, q is free to be 0 or 1.

10. **Which of the following propositions is tautology?** *[nipu bhai mcq 752]*  
   (a) (p v q)→q  
   (b) p v (q→p)  
   (c) p v (p→q)  
   (d) Both (b) & (c)

   answer: c — p v (p→q)  
   explanation: p ∨ (p → q) is always true: if p is true the first part is true, and if p is false then p → q is true, so the disjunction holds in every case — that is a tautology. (p ∨ q) → q fails when p is true and q is false.

11. **Which of the proposition is p^ (~ p v q) is** *[nipu bhai mcq 752]*  
   (a) A tautology  
   (b) A contradiction  
   (c) Logically equivalent to p ^ q  
   (d) All of above

   answer: c — Logically equivalent to p ^ q  
   explanation: Using the distributive law, p ∧ (¬p ∨ q) = (p ∧ ¬p) ∨ (p ∧ q) = F ∨ (p ∧ q) = p ∧ q. So the expression is logically equivalent to p ∧ q — neither a tautology nor a contradiction.

12. **Which of the following is/are tautology?** *[nipu bhai mcq 752]*  
   (a) a v b → b ^ c  
   (b) a ^ b → b v c  
   (c) a v b → (b → c)  
   (d) None of these

   answer: b — a ^ b → b v c  
   explanation: a ∧ b → b ∨ c is a tautology: the only way it could fail is a ∧ b true and b ∨ c false, but if a ∧ b is true then b is true, which makes b ∨ c true as well. So it can never be false.

13. **What can we correctly say about proposition P1:** *[nipu bhai mcq 752]*  
   P1 : (p v ˥q) ^ (q →r) v (r v p) [nipu bhai mcq 752]

   (a) P1 is tautology  
   (b) P1 is satisfiable  
   (c) If p is true and q is false and r is false, the P1 is true  
   (d) If p as true and q is true and r is false, then P1 is true

   answer: c — If p is true and q is false and r is false, the P1 is true  
   explanation: Put p = T, q = F, r = F into P1 = (p ∨ ¬q) ∧ (q → r) ∨ (r ∨ p). Then p ∨ ¬q = T, q → r = T, so the conjunction is T, and r ∨ p = T as well — P1 is true for that assignment. P1 is satisfiable but not a tautology, so the precise statement that holds is the one about this assignment.

14. **˥(P → Q) is equivalent to** *[nipu bhai mcq 752]*  
   (a) P ^ ˥Q  
   (b) P ^ Q  
   (c) ˥P v Q  
   (d) None of these

   answer: a — P ^ ˥Q  
   explanation: p → q is false only when p is true and q is false, so its negation is exactly “p is true and q is false” — that is, p ∧ ¬q.

15. **In propositional logic , which of the following is equivalent to p → q?** *[nipu bhai mcq 752]*  
   (a) ~p → q  
   (b) ~p v q  
   (c) ~p v~ q  
   (d) p →q

   answer: b — ~p v q  
   explanation: By definition p → q is false only when p is true and q false, which is the same truth table as ¬p ∨ q. This equivalence is the one used to remove implications from a formula.

16. **Which of the following is TRUE about formulae in Conjunctive Normal Form?** *[nipu bhai mcq 652]*  
   (a) For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  
   (b) For any formula, there is a truth assignment for a which all the clauses evaluate to true.  
   (c) There is a formula such that for each truth assignment at most one-fourth of the clauses evaluate to true.  
   (d) None of the above

   answer: a — For any formula, there is a truth assignment for which at least half the clauses evaluate to true.  
   explanation: In conjunction normal form, for any particular assignment of truth values, all except one clause, will always evaluate to true. So, the proportion of clauses which evaluate to true to the total number of clauses is equal to = (2ⁿ – 1)/2ⁿ. Now putting n = 1, 2, we get ≥ 1/2, 3/4, 7/8 .... All of these proportions are ≥ 1/2 and so choice (a) at least half of the clauses evaluate to true, is the correct answer.

17. **If the proposition ¬p ⇒ q is true, then the truth value of the proposition ¬ p ∨ (p ⇒ q), where ¬ is negation, '∨' is inclusive or and '⇒' is implication, is** *[nipu bhai mcq 650]*  
   (a) True  
   (b) Multiple valued  
   (c) False  
   (d) Cannot be determined

   answer: d — Cannot be determined  
   explanation: | p | q | ¬p → q | |---|---|---| | 0 | 0 | 0 | | 0 | 1 | 1 | | 1 | 0 | 1 | | 1 | 1 | 1 | Now since ¬p → q is given true, we reduce the truth table as follows: | p | q | ¬p → q | |---|---|---| | 0 | 1 | 1 | | 1 | 0 | 1 | | 1 | 1 | 1 | In the reduced truth table we need to find the truth value of ¬p ∨ (p → q) = p′ + (p → q) ≡ p′ + p + q = p′ + q The truth value of p′ + q in the reduced truth table is given below: | p | q | p′ + q | |---|---|---| | 0 | 1 | 1 | | 1 | 0 | 0 | | 1 | 1 | 1 | Since in the reduced truth table also, the given expression is sometimes true and sometimes false, therefore the truth value of proposition ¬p ∨ (p → q) can not be determined.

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
   explanation: By using min terms we can define A ⊙ B = AB + AB′ + A′B′ = A + A′B′ = (A + A′) . (A + B′) = A + B′ (a) ~A ⊙ B = A′ ⊙ B = A′ + B′ (b) ~(A ⊙ ~B) = (A ⊙ B′)′ = (A′ + (B′)′)′ =(A + B)′ = A′B′ (c) ~(~A ⊙ ~B) = (A′ ⊙ B′)′ = (A′ + (B′)′)′ = (A′ + B)′ = AB′ (d) ~(~A ⊙ B) = (A′ ⊙ B)′ = (A′ + B′)′ = A . B = A ∧ B ∴ Only, choice (d) = A ∧ B [Note: This problem can also be done by constructing truth table for each choice and comparing with truth table for A ∧ B]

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
   explanation: The given table can be converted into boolean. function by adding minterms corresponding to true rows. | P | Q | P → Q | |---|---|---| | T | T | T | | T | F | T | | F | T | F | | F | F | T | Since there is only one false in the above truth table, we can represent the function P → Q more efficientely, in conjunctive normal form. Translates P → Q = P + Q′ (the max-term corresponding to the third row, where the function is false). Now, we can easily translate the choices into boolean algebra as follows: Choice (a) ¬ Q → ¬P = Q′ → P′ = Q′ + P Choice (b) P → ¬Q = P → Q′ = P + Q Choice (c) ¬P → Q = P′ → Q = P′ + Q′ Choice (d) ¬P → ¬Q = P′ → Q′ = P′ + Q As we can clearly see only choice (b) P → ¬ Q is equivalent to P + Q.

20. **Let P: We should be honest., Q: We should be dedicated., R: We should be overconfident. Then ‘We should be honest or dedicated but not overconfident.’ is best represented by?** *[nipu bhai mcq 661]*  
   (a) ~P V ~Q V R  
   (b) P ∧ ~Q ∧ R  
   (c) P V Q ∧ R  
   (d) P V Q ∧ ~R

   answer: d — P V Q ∧ ~R  
   explanation: The third part of the statement is negated, hence negation operator is used, for (‘or’ –V) is used and for(‘but’- ∧ ).

21. **Which of the following is De-Morgan’s law?** *[nipu bhai mcq 661]*  
   (a) P ∧ (Q v R) Ξ (P ∧ Q) v (P ∧ R)  
   (b) ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R  
   (c) P v ~P Ξ True, P ∧ ~P Ξ False  
   (d) None of the mentioned

   answer: b — ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R  
   explanation: De Morgan's laws tell you how a negation moves across AND and OR: the negation of a conjunction becomes a disjunction of negations, and the negation of a disjunction becomes a conjunction of negations — ¬(P ∧ R) ≡ ¬P ∨ ¬R and ¬(P ∨ R) ≡ ¬P ∧ ¬R. Option (a) is the distributive law and option (c) states the complement (negation) laws.

22. **If P is always against the testimony of Q, then the compound statement P→(P v ~Q) is a ______** *[nipu bhai mcq 661]*  
   (a) Tautology  
   (b) Contradiction  
   (c) Contingency  
   (d) None of the mentioned

   answer: a — Tautology  
   explanation: Since either hypothesis is false or both (hypothesis as well as conclusion) are true.

23. **Which of the following satisfies commutative law?** *[nipu bhai mcq 661]*  
   (a) ∧  
   (b) v  
   (c) ↔  
   (d) All of the entioned

   answer: d — All of the entioned  
   explanation: An operator is commutative when swapping its two operands does not change the result. AND (∧), OR (∨) and the biconditional (↔) all satisfy this: P ∧ Q ≡ Q ∧ P, P ∨ Q ≡ Q ∨ P and P ↔ Q ≡ Q ↔ P. So all of the mentioned operators are commutative. (Implication → is the famous one that is not.)

24. **The statement,” Every comedian is funny” where C(x) is “x is a comedian” and F (x) is “x is funny” and the domain consists of all people.** *[nipu bhai mcq 661]*  
   (a) ∃ x(C(x) ∧ F (x))  
   (b) ∀ x(C(x) ∧ F (x))  
   (c) ∃ x(C(x) → F (x))  
   (d) ∀ x(C(x) → F (x))

   answer: d — ∀ x(C(x) → F (x))  
   explanation: For every person x, if comedian then x is funny.

25. **“Everyone wants to learn cosmology.” This argument may be true for which domains?** *[nipu bhai mcq 661]*  
   (a) All students in your cosmology class  
   (b) All the cosmology learning students in the world  
   (c) Both of the mentioned  
   (d) None of the mentioned

   answer: c — Both of the mentioned  
   explanation: Domain may be limited to your class or may be whole world both are good as it satisfies universal quantifier.

26. **(A V ¬(A) V (q V T) is a __________** *[nipu bhai mcq 661]*  
   (a) Tautology  
   (b) Contradiction  
   (c) Contingency  
   (d) None of the mentioned

   answer: a — Tautology  
   explanation: ≡ (A V ¬(A) V (q V T) ≡ T V T ≡ T.

## Set Theory (11)

1. **Let S be an infinite set and S₁, S₂, ..... Sₙ be sets such that S₁ ∪ S₂ ∪ ..... ∪Sₙ = S. Then** *[nipu bhai mcq 656]*  
   (a) At least one of the sets S₁ is a finite set.  
   (b) Not more than one of the sets S₁ can be finite.  
   (c) At least one of sets S₁ is infinite.  
   (d) Not more than one the sets S₁ is an infinite set.

   answer: c — At least one of sets S₁ is infinite.  
   explanation: S = S₁ ∪ S₂ ∪ S₃ ∪... ∪ Sₙ For S to be infinite set, atleast one of sets S must be infinite, since if all Sᵢ were finite, then S will also be finite.

2. **Let A be a finite set of size n. The number of elements in the power set of A × A is** *[nipu bhai mcq 656]*  
   (a) 2^(2^n)  
   (b) 2^(n²)  
   (c) 2n  
   (d) 2ⁿ

   answer: b — 2^(n²)  
   explanation: Number of elements in A × A = n² ∴ Number of elements in the power set of A × A = 2^(n²)

3. **The number of elements in the power set P(S) of the set S {(ϕ), 1, (2, 3)} is:** *[nipu bhai mcq 656]*  
   (a) 2  
   (b) 4  
   (c) 8  
   (d) None of these

   answer: c — 8  
   explanation: If a set has n elements then its powers set has 2ⁿ elements. Given set S = {(ϕ), 1, (2, 3)} Number of elements in S = 3 ∴ The number of elements in powerset (S) = 2³ = 8

4. **Suppose X and Yare sets and |X| and |Y| are their respective cardinalities. It is given that there are exactly 97 functions from X to Y. From this one can conclude that** *[nipu bhai mcq 656]*  
   (a) |X| = 1, |Y| = 97  
   (b) |X| = 97, |Y| = 1  
   (c) |X| = 97, |Y| = 97  
   (d) None of the above

   answer: a — |X| = 1, |Y| = 97  
   explanation: X and Y are sets. The cardinalities of X and Y are |X| and |Y} respectively. The number of functions from X to Y = (|Y})^|X| Given that number of functions from X to Y = 97 ∴ 97 = (|Y|)^|X| So above implies that |X| = 1 and Y| = 97

5. **Suppose A is a finite set with n elements. The number of elements in the Largest equivalence relation of A is** *[nipu bhai mcq 657]*  
   (a) n  
   (b) n²  
   (c) 1  
   (d) n + 1

   answer: b — n²  
   explanation: A is a finite set with n elements. The largest equivalence relation of A is the cross-product AXA and the number of elements in the cross product A × A is n².

6. **The number of functions from an m element set to an n element set is** *[nipu bhai mcq 657]*  
   (a) m + n  
   (b) mⁿ  
   (c) nᵐ  
   (d) m \* n

   answer: c — nᵐ  
   explanation: The number of functions from an melement set to an n element set is nᵐ.

7. **The number of binary relations on a set with n elements is** *[nipu bhai mcq 657]*  
   (a) n²  
   (b) 2n  
   (c) 2^(2^n)  
   (d) None of these

   answer: c — 2^(2^n)  
   explanation: The maximum number of elements in a binary relation on a set A with n elements Number of elements in A × A = n². Each element has two choices, either to appear on a binary relation or doesn't appear on a binary relation. Number of binary relations = 2^(n²)

8. **The binary relation S = f(empty set) on set A = {1, 2, 3} is** *[nipu bhai mcq 657]*  
   (a) Neither reflexive nor symmetric  
   (b) Symmetric and reflexive  
   (c) Transitive and reflexive  
   (d) Transitive and symmetric

   answer: d — Transitive and symmetric  
   explanation: The empty relation on any set is always transitive and symmetric but not reflexive.

9. **What is the cardinality of the set of integers X defined below? X = |n| 1 ≤ n ≤ 123, n is not divisible by 2, 3 or 51** *[nipu bhai mcq 658]*  
   (a) 28  
   (b) 33  
   (c) 37  
   (d) 44

   answer: b — 33  
   explanation: Count with the inclusion–exclusion rule over 1 to 123. Divisible by 2 → 61, by 3 → 41, by 5 → 24. Add back the ones counted twice: by 6 → 20, by 10 → 12, by 15 → 8, and subtract the ones divisible by 30 → 4. So 123 − (61 + 41 + 24) + (20 + 12 + 8) − 4 = 33 numbers survive.

10. **Let S be a set of n elements. The number of ordered pairs in the largest and the smallest equivalence relations on Sare** *[nipu bhai mcq 658]*  
   (a) n and n  
   (b) n² and n  
   (c) n² and 0  
   (d) n and 1

   answer: b — n² and n  
   explanation: The largest equivalence relation on a set of n elements puts every element in one single class, so it contains every possible ordered pair — that is S × S, which has n² pairs. The smallest one keeps every element in its own class, so it holds only the pairs (a, a) — exactly n pairs. Note the smallest cannot be 0 pairs, because an equivalence relation must be reflexive.

11. **If set A and B have 3 and 4 elements respectively then the number of subsets of set (A X B) is?** *[nipu bhai mcq 661]*  
   (a) 1024  
   (b) 2048  
   (c) 512  
   (d) 4096

   answer: d — 4096  
   explanation: The A X B has 12 elements, then the number of the subset are $2^{12}$ = 4096.

## Permutation, Combination & Probability (11)

1. **If a task can be done in m ways and another independent task can be done in n ways, how many total ways can both tasks be done?** *[nipu bhai mcq 660]*  
   (a) m + n  
   (b) m × n  
   (c) m – n  
   (d) m ÷ n

   answer: b — m × n  
   explanation: This is the Multiplication Principle of counting. If Task 1 has m choices and Task 2 has n, total combinations = m × n.

2. **How many 3-letter words (no meaning needed) can be formed from the letters A, B, C if repetition is allowed?** *[nipu bhai mcq 660]*  
   (a) 6  
   (b) 9  
   (c) 27  
   (d) 3

   answer: c — 27  
   explanation: Each of the 3 positions can be filled by A, B, or C. So, total = 3 × 3 × 3 = 27

3. **How many 3-digit numbers can be formed using digits 1 to 5 without repetition?** *[nipu bhai mcq 660]*  
   (a) 60  
   (b) 125  
   (c) 20  
   (d) 10

   answer: a — 60  
   explanation: You have 5 digits (1-5), and need to form 3-digit numbers without repetition: - First digit: 5 choices - Second digit: 4 choices - Third digit: 3 choices 5×4×3=60

4. **Let A and B be any two arbitrary events, then, which one of the following is true?** *[nipu bhai mcq 659]*  
   (a) P(A ∩ B) = P(A) P(B)  
   (b) P(A ∪ B) = P(A) + P(B)  
   (c) P(A|B) = P(A ∩n B)/P(B)  
   (d) P(A ∪ B) < RP(A) + P(B)

   answer: c — P(A|B) = P(A ∩n B)/P(B)  
   explanation: P(A|B) = P(A ∩ B) / P(B) is the definition of conditional probability, so it holds for any two events (as long as P(B) > 0). The other three do not hold in general: P(A ∩ B) = P(A)P(B) only when A and B are independent, P(A ∪ B) = P(A) + P(B) only when they are mutually exclusive, and in general P(A ∪ B) ≤ P(A) + P(B), not strictly less.

5. **A bag contains 10 white balls and 15 black balls. Two balls are drawn in succession. The probability that one of them is black and the other is white is** *[nipu bhai mcq 659]*  
   (a) 2/3  
   (b) 4/5  
   (c) 1/2  
   (d) 1/3

   answer: c — 1/2  
   explanation: = (10 × 15) / ((25 × 24)/2) = 1/2

6. **Two dice are thrown simultaneously. The probability that at least one of them will have 6 facing up is** *[nipu bhai mcq 659]*  
   (a) 1/36  
   (b) 1/3  
   (c) 25/36  
   (d) 11/36

   answer: d — 11/36  
   explanation: 1 – p(none of dice have 6 facing up) = 1- [5/6x5/6] = 1 – 25/36 = 11/36

7. **The probability that top and bottom cards of a randomly shuffled deck are both aces is** *[nipu bhai mcq 659]*  
   (a) 4/52 × 4/52  
   (b) 4/52 × 3/52  
   (c) 4/52 × 3/51  
   (d) 4/52 × 4/51

   answer: c — 4/52 × 3/51  
   explanation: The two draws are dependent because the cards are taken from the same deck without replacement. The top card is an ace with probability 4/52; given that, only 3 aces are left among the remaining 51 cards, so the bottom card is an ace with probability 3/51. Multiplying gives 4/52 × 3/51.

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
   explanation: Let Pr(E1) = Pr(E2) = p. Because the two events are independent, Pr(E1 ∩ E2) = p², so Pr(E1 ∪ E2) = p + p − p² = 1. That gives p² − 2p + 1 = 0, i.e. (p − 1)² = 0, so p = 1. Hence Pr(E1) = 1.

9. **In how many ways can you choose 2 shirts from 5 shirts?** *[nipu bhai mcq 660]*  
   (a) 10  
   (b) 25  
   (c) 5  
   (d) 20

   answer: a — 10  
   explanation: Order does not matter when you simply pick shirts, so this is a combination: C(5, 2) = 5! / (2! × 3!) = (5 × 4) / 2 = 10 ways.

10. **If in a bits string of {0,1}, of length 4, such that no two ones are together. Then the total number of such possible strings are?** *[nipu bhai mcq 661]*  
   (a) 1  
   (b) 5  
   (c) 7  
   (d) 4

   answer: c — 7  
   explanation: Strings can be {1001, 1010, 0101, 1000, 0100, 0010, 0001}. ## Numerical Analysis — Unit 15.1 Unit Exercise

11. **Two unbiased coins are tossed. Probability of getting at least one Head?** *[nipu bhai mcq 764]*  
   (a) 1/4  
   (b) 1/2  
   (c) 3/4  
   (d) 1

   answer: c — 3/4  
   explanation: Possible outcomes: HH, HT, TH, TT At least one Head: HH, HT, TH = 3 Total = 4 P = 3/4

## Basic Arithmetic (9)

1. **Find the value of (0.2 \* 0.2 \* 0.2).** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.8  
   (b) 0.08  
   (c) 0.008  
   (d) 0.0008

   answer: c — 0.008
   explanation: 2 \* 2 \* 2 = 8. Since there are three decimal places in total, the answer is 0.008.

2. **What is the LCM of 12, 18, and 24?** *[nipu bhai mcq clouditorg exam]*  
   (a) 36  
   (b) 48  
   (c) 72  
   (d) 96

   answer: c — 72
   explanation: The smallest number divisible by 12, 18, and 24 is 72.

3. **Which of the following is a prime number?** *[nipu bhai mcq clouditorg exam]*  
   (a) 51  
   (b) 87  
   (c) 91  
   (d) 97

   answer: d — 97
   explanation: 97 has no factors other than 1 and itself. (51=3x17, 87=3x29, 91=7x13).

4. **Solve: 5 + 5 / 5 \* 5 - 5** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) 5  
   (c) 25  
   (d) 10

   answer: b — 5
   explanation: Following BODMAS: 5 + (5/5) \* 5 - 5 = 5 + 1 \* 5 - 5 = 5 + 5 - 5 = 5.

5. **What is the square root of 0.0016?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.4  
   (b) 0.04  
   (c) 0.004  
   (d) 4

   answer: b — 0.04
   explanation: √16 = 4. Since there are 4 decimal places, the root will have 2. So, 0.04.

6. **How many minutes are there in 2/5 of an hour?** *[nipu bhai mcq clouditorg exam]*  
   (a) 12  
   (b) 20  
   (c) 24  
   (d) 30

   answer: c — 24
   explanation: 1 hour = 60 minutes. 2/5 of 60 = (60/5) \* 2 = 12 \* 2 = 24 minutes.

7. **Which of the following is a prime number?** *[nipu bhai mcq 659]*  
   (a) 4  
   (b) 6  
   (c) 9  
   (d) 7

   answer: d — 7  
   explanation: A prime number is a number greater than 1 that has exactly two positive divisors: 1 and itself. 7 is divisible only by 1 and 7.

8. **What is Euler's Totient Function φ(9)?** *[nipu bhai mcq 660]*  
   (φ(n) = count of numbers < n that are relatively prime to n)

   (a) 3  
   (b) 6  
   (c) 4  
   (d) 5

   answer: b — 6  
   explanation: The numbers less than 9 and coprime to 9: 1, 2, 4, 5, 7, 8 → total 6 numbers. So, φ(9) = 6.

9. **What is the greatest common divisor (GCD) of 12 and 18?** *[nipu bhai mcq 660]*  
   (a) 6  
   (b) 12  
   (c) 3  
   (d) 2

   answer: a — 6  
   explanation: The divisors of 12: 1, 2, 3, 4, 6, 12 The divisors of 18: 1, 2, 3, 6, 9, 18 The largest common divisor is 6.

## Analytical Reasoning (7)

1. **Book : Cover :: Painting : ?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Example  
   (b) Wall  
   (c) Color  
   (d) Frame

   answer: d — Frame
   explanation: A cover surrounds a book, just as a frame surrounds a painting.

2. **12 : 144 :: 15 : ?** *[nipu bhai mcq clouditorg exam]*  
   (a) 215  
   (b) 250  
   (c) 195  
   (d) 225

   answer: d — 225
   explanation: The second number is the square of the first: 15^2 = 225.

3. **13 : 169 :: 17 : ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 259  
   (b) 279  
   (c) 299  
   (d) 289

   answer: d — 289  
   explanation: The second number is the square of the first: 17² = 289.

4. **What comes next in the series 2, 6, 12, 20, 30, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 44  
   (b) 36  
   (c) 42  
   (d) 40

   answer: c — 42  
   explanation: The differences are 4, 6, 8, 10, so the next difference is 12: 30 + 12 = 42.

5. **Pen : Write :: Knife : ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Sharp  
   (b) Steel  
   (c) Cut  
   (d) Kitchen

   answer: c — Cut  
   explanation: A pen is used to write, just as a knife is used to cut.

6. **What comes next in the series 3, 8, 15, 24, 35, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 46  
   (b) 50  
   (c) 45  
   (d) 48

   answer: d — 48  
   explanation: The terms are n² - 1 starting at n = 2: 3, 8, 15, 24, 35, 48.

7. **What comes next in the series B, E, H, K, ?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) O  
   (b) L  
   (c) N  
   (d) M

   answer: c — N  
   explanation: Each letter moves 3 places forward: K → N.

## Algebra (6)

1. **The Newton-Raphson iteration formula is:** *[nipu bhai mcq clouditorg exam]*  
   (a) x1 = x0 + f(x0)/f'(x0)  
   (b) x1 = x0 - f(x0)/f'(x0)  
   (c) x1 = f(x0)/f'(x0)  
   (d) x1 = x0 - f'(x0)/f(x0)

   answer: b — x1 = x0 - f(x0)/f'(x0)
   explanation: Newton-Raphson uses the tangent at x0 to find the next approximation.

2. **The bisection method requires that f(a) and f(b):** *[nipu bhai mcq clouditorg exam]*  
   (a) Are equal  
   (b) Are both positive  
   (c) Have opposite signs  
   (d) Are both zero

   answer: c — Have opposite signs
   explanation: A sign change guarantees a root between a and b.

3. **Simpson's 1/3 rule requires the number of sub-intervals to be:** *[nipu bhai mcq clouditorg exam]*  
   (a) Odd  
   (b) A multiple of 3  
   (c) Even  
   (d) Prime

   answer: c — Even
   explanation: Simpson's 1/3 rule fits parabolas over pairs of intervals.

4. **What is the value of x if 2^(x+3) = 32?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: a — 2
   explanation: 2^(x+3) = 2^5. Therefore, x + 3 = 5, which means x = 2.

5. **If x + y = 12 and x - y = 2, what is the value of xy?** *[nipu bhai mcq clouditorg exam]*  
   (a) 35  
   (b) 30  
   (c) 25  
   (d) 20

   answer: a — 35
   explanation: Adding equations: 2x = 14, so x = 7. Then y = 5. xy = 7 \* 5 = 35.

6. **The set (1, 2, 3, 5, 7, 8, 9) under multiplication modulo 10 is not a group. Given below are four possible reasons. Which one of them is false?** *[nipu bhai mcq 657]*  
   (a) It is not closed  
   (b) 2 does not have an inverse  
   (c) 3 does not have an inverse  
   (d) 8 does not have an inverse

   answer: c — 3 does not have an inverse  
   explanation: Under multiplication modulo 10 the set really is not a group, and three of the four reasons given are genuine. It is not closed (2 × 5 = 10 ≡ 0, which is outside the set), 2 has no inverse and 8 has no inverse — an element has an inverse modulo 10 only when it shares no factor with 10, and both 2 and 8 share the factor 2. But 3 does have an inverse: 3 × 7 = 21 ≡ 1 (mod 10). So statement (c) is the false one.

## Geometry (4)

1. **If the radius of a circle is doubled, its area becomes how many times?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2 times  
   (b) 3 times  
   (c) 4 times  
   (d) 8 times

   answer: c — 4 times
   explanation: Area = πr². If r becomes 2r, New Area = π(2r)² = 4πr². So it becomes 4 times.

2. **The sum of the interior angles of a triangle is:** *[nipu bhai mcq clouditorg exam]*  
   (a) 90°  
   (b) 180°  
   (c) 270°  
   (d) 360°

   answer: b — 180°
   explanation: The sum of the three interior angles of any triangle is always 180 degrees.

3. **A rectangle has a length of 10cm and width of 5cm. What is its perimeter?** *[nipu bhai mcq clouditorg exam]*  
   (a) 15cm  
   (b) 30cm  
   (c) 50cm  
   (d) 25cm

   answer: b — 30cm
   explanation: Perimeter = 2 \* (Length + Width) = 2 \* (10 + 5) = 30cm.

4. **The base and height of a triangle are 12cm and 8cm respectively. Find the area.** *[nipu bhai mcq clouditorg exam]*  
   (a) 96 sq cm  
   (b) 48 sq cm  
   (c) 24 sq cm  
   (d) 20 sq cm

   answer: b — 48 sq cm
   explanation: Area of triangle = 1/2 \* base \* height = 1/2 \* 12 \* 8 = 48 sq cm.

## Percentage, Profit & Loss (3)

1. **A person buys a product for 500 TK and sells it for 600 TK. What is the percentage of profit?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10%  
   (b) 15%  
   (c) 20%  
   (d) 25%

   answer: c — 20%
   explanation: Profit = 600 - 500 = 100. Profit percentage = (100/500) \* 100 = 20%.

2. **What is 25% of 25% of 400?** *[nipu bhai mcq clouditorg exam]*  
   (a) 25  
   (b) 50  
   (c) 75  
   (d) 100

   answer: a — 25
   explanation: 25% of 400 is 100. 25% of 100 is 25.

3. **Convert 3/4 into percentage.** *[nipu bhai mcq clouditorg exam]*  
   (a) 30%  
   (b) 40%  
   (c) 75%  
   (d) 80%

   answer: c — 75%
   explanation: (3/4) \* 100 = 75%.

## Ratio & Proportion (2)

1. **The ratio of two numbers is 5:8 and their difference is 69. What is the value of the smaller number?** *[nipu bhai mcq clouditorg exam]*  
   (a) 105  
   (b) 115  
   (c) 125  
   (d) 135

   answer: b — 115
   explanation: Let the numbers be 5x and 8x. Difference = 8x - 5x = 3x. According to question, 3x = 69, so x = 23. Smaller number = 5 \* 23 = 115.

2. **If a:b = 2:3 and b:c = 4:5, then a:c = ?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8:15  
   (b) 2:5  
   (c) 6:15  
   (d) 10:12

   answer: a — 8:15
   explanation: a/c = (a/b) \* (b/c) = (2/3) \* (4/5) = 8/15.

## Time & Work (1)

1. **If 15 men can complete a work in 20 days, how many days will it take for 10 men to complete the same work?** *[nipu bhai mcq clouditorg exam]*  
   (a) 25  
   (b) 30  
   (c) 35  
   (d) 40

   answer: b — 30
   explanation: Using M1D1 = M2D2 formula: 15 \* 20 = 10 \* D2. So, 300 = 10 \* D2, which means D2 = 30 days.

## Average & Age Problems (1)

1. **The average age of 3 boys is 15 years. If their ages are in the ratio 3:5:7, what is the age of the youngest boy?** *[nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9
   explanation: Total age = 15 \* 3 = 45. Sum of ratios = 3+5+7 = 15. Age of youngest = (45/15) \* 3 = 9 years.

## Speed, Time & Distance (1)

1. **A train 150m long is running at 54 km/hr. How much time will it take to pass a pole?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8 sec  
   (b) 10 sec  
   (c) 12 sec  
   (d) 15 sec

   answer: b — 10 sec
   explanation: Speed = 54 \* (5/18) = 15 m/sec. Time = Distance/Speed = 150/15 = 10 seconds.

## Matrix & Determinant (1)

1. **The number of different nxn symmetric matrices with each element being either 0 or 1 is:** *[nipu bhai mcq 657]*  
   [Note: power (2,x) is same as 2*]

   (a) power(2, n)  
   (b) power(2, n²)  
   (c) power(2, (n² + n)/2)  
   (d) power (2, (n² – n)/2)

   answer: c — power(2, (n² + n)/2)  
   explanation: In a symmetric matrix, the lower triangle must be the mirror image of upper triangle using the diagonal as mirror. Diagonal elements may be anything. Therefore, when we are counting symmetric matrices we count how many ways are there to fill the upper triangle and diagonal elements. Since the first row has n elements, second (n – 1) elements, third row (n – 2) elements and so on upto last row, one element. So, n(n + 1)/2, i.e, n(n + 1)/2 = power(2, (n² + n)/2)
