<!-- TOC START -->
**Table of Contents** — 9 subtopics · 75 questions

MCQ **practice questions** for **Math**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Numerical Methods (47)](#numerical-methods-47)
- [Permutation, Combination & Probability (10)](#permutation-combination--probability-10)
- [Mathematical Logic (7)](#mathematical-logic-7)
- [Set Theory (3)](#set-theory-3)
- [Ratio & Proportion (2)](#ratio--proportion-2)
- [Geometry (2)](#geometry-2)
- [Percentage, Profit & Loss (2)](#percentage-profit--loss-2)
- [Algebra (1)](#algebra-1)
- [Basic Arithmetic (1)](#basic-arithmetic-1)

<!-- TOC END -->

---

## Numerical Methods (47)

1. **Gaussian elimination is used to:** *[nipu bhai mcq 672]*  
   (a) Solve linear equations  
   (b) Differentiate functions  
   (c) Integrate functions  
   (d) Interpolation

   answer: a — Solve linear equations  
   explanation: Gaussian elimination reduces the coefficient matrix to an \*\*upper triangular form\*\* and then solves by \*\*back substitution\*\*.

2. **Pivoting in Gaussian elimination helps to:** *[nipu bhai mcq 672]*  
   (a) Reduce speed  
   (b) Avoid division by zero  
   (c) Simplify integration  
   (d) None

   answer: b — Avoid division by zero  
   explanation: Pivoting avoids division by small/zero elements, which reduces round-off errors and increases stability.

3. **Gauss-Jordan method reduces the matrix to:** *[nipu bhai mcq 672]*  
   (a) Upper triangular  
   (b) Row echelon form  
   (c) Identity matrix  
   (d) Diagonal only

   answer: c — Identity matrix  
   explanation: In Gauss-Jordan, the matrix is fully reduced to \*\*identity matrix\*\*, giving the solution directly without back substitution.

4. **Complexity of Gaussian elimination is:** *[nipu bhai mcq 672]*  
   (a) O(n²)  
   (b) O(n³)  
   (c) O(2ⁿ)  
   (d) O(n)

   answer: b — O(n³)  
   explanation: Gaussian elimination requires about \*\*n³ operations\*\*, making it expensive for large systems.

5. **Gauss-Jordan elimination is:** *[nipu bhai mcq 672]*  
   (a) Faster than Gaussian  
   (b) Slower but more stable  
   (c) Same speed  
   (d) Never used

   answer: b — Slower but more stable  
   explanation: Gauss-Jordan is computationally more costly but often gives more numerical stability.

6. **Lagrange interpolation is based on:** *[nipu bhai mcq 672]*  
   (a) Difference tables  
   (b) Polynomial basis functions  
   (c) Integration formulas  
   (d) Differential equations

   answer: b — Polynomial basis functions  
   explanation: Lagrange interpolation builds a unique \*\*(n−1)-degree polynomial\*\* through n data points.

7. **Degree of polynomial for n points is:** *[nipu bhai mcq 672]*  
   (a) n  
   (b) n−1  
   (c) n+1  
   (d) Infinite

   answer: b — n−1  
   explanation: n points determine a unique polynomial of degree at most \*\*n−1\*\*.

8. **Newton’s divided difference method works for:** *[nipu bhai mcq 672]*  
   (a) Equally spaced points  
   (b) Unequally spaced points  
   (c) Only 2 points  
   (d) None

   answer: b — Unequally spaced points  
   explanation: Divided differences are valid even if points are \*\*unequally spaced\*\*.9.

9. **Newton forward difference is best for:** *[nipu bhai mcq 672]*  
   (a) Middle values  
   (b) First values  
   (c) Last values  
   (d) None

   answer: b — First values  
   explanation: Forward difference formula is more accurate near the \*\*beginning of the table\*\*.

10. **Central difference formula is:** *[nipu bhai mcq 672]*  
   (a) Less accurate  
   (b) More accurate  
   (c) Same as forward  
   (d) Only for last point

   answer: b — More accurate  
   explanation: Central difference uses symmetric points → errors cancel → higher accuracy.

11. **Numerical differentiation is obtained from:** *[nipu bhai mcq 672]*  
   (a) Interpolation polynomial  
   (b) Integration rules  
   (c) Gaussian elimination  
   (d) Newton-Raphson

   answer: a — Interpolation polynomial  
   explanation: Differentiation formulas are derived by differentiating interpolation polynomials.

12. **Forward difference formula is suitable near:** *[nipu bhai mcq 673]*  
   (a) Middle values  
   (b) End values  
   (c) Starting values  
   (d) None

   answer: c — Starting values  
   explanation: Forward difference works well near the \*\*start of the table\*\*.

13. **Backward difference formula is suitable near:** *[nipu bhai mcq 673]*  
   (a) Beginning  
   (b) End  
   (c) Middle  
   (d) All

   answer: b — End  
   explanation: Backward difference uses data at the end of the interval.

14. **Central difference formula for first derivative is:** *[nipu bhai mcq 673]*  
   (a) (f(x+h) − f(x))/h  
   (b) (f(x+h) − f(x−h))/(2h)  
   (c) (f(x+h) + f(x−h))/2  
   (d) None

   answer: b — (f(x+h) − f(x−h))/(2h)  
   explanation: Central difference gives better approximation using symmetric points.

15. **Error in forward difference is proportional to:** *[nipu bhai mcq 673]*  
   (a) h  
   (b) h²  
   (c) h³  
   (d) 1/h

   answer: a — h  
   explanation: Truncation error of forward difference is \*\*O(h)\*\*.

16. **Trapezoidal rule approximates function by:** *[nipu bhai mcq 673]*  
   (a) Straight line  
   (b) Quadratic curve  
   (c) Cubic curve  
   (d) None

   answer: a — Straight line  
   explanation: Trapezoidal rule replaces curve by straight lines between points.

17. **Simpson’s 1/3 rule uses:** *[nipu bhai mcq 673]*  
   (a) 2 intervals  
   (b) 3 intervals  
   (c) 1 interval  
   (d) 4 intervals

   answer: a — 2 intervals  
   explanation: \*\*(2 intervals, 3 points)\*\* Simpson’s 1/3 rule fits a quadratic polynomial over \*\*two subintervals\*\*.

18. **Simpson’s 3/8 rule uses:** *[nipu bhai mcq 673]*  
   (a) 2 points  
   (b) 3 points  
   (c) 4 points  
   (d) 5 points

   answer: c — 4 points  
   explanation: Simpson’s 3/8 rule fits a cubic using \*\*four points (three intervals)\*\*.

19. **Error in trapezoidal rule is proportional to:** *[nipu bhai mcq 673]*  
   (a) h²  
   (b) h³  
   (c) h⁴  
   (d) h

   answer: a — h²  
   explanation: Trapezoidal error term = −(b−a)/12 \* h² f″(ξ).

20. **Romberg integration is based on:** *[nipu bhai mcq 673]*  
   (a) Newton forward difference  
   (b) Richardson extrapolation  
   (c) Lagrange polynomial  
   (d) Gaussian elimination

   answer: b — Richardson extrapolation  
   explanation: Romberg improves trapezoidal rule using \*\*extrapolation techniques\*\*.

21. **Bisection method is:** *[nipu bhai mcq 673]*  
   (a) Iterative  
   (b) Direct  
   (c) Exact  
   (d) None

   answer: a — Iterative  
   explanation: Bisection repeatedly halves the interval containing the root → iterative but always converges.

22. **Condition for applying bisection method is:** *[nipu bhai mcq 673]*  
   (a) f(a)f(b) > 0  
   (b) f(a)f(b) < 0  
   (c) f(a) = f(b)  
   (d) None

   answer: b — f(a)f(b) < 0  
   explanation: Root exists if function changes sign → \*\*f(a)f(b) < 0\*\*.

23. **Newton-Raphson method formula is:** *[nipu bhai mcq 673]*  
   (a) $x_{n+1} = x_n - f(x_n)/f'(x_n)$  
   (b) $x_{n+1} = (a+b)/2$  
   (c) $x_{n+1} = f(x_n)$  
   (d) None

   answer: a — $x_{n+1} = x_n - f(x_n)/f'(x_n)$  
   explanation: Newton-Raphson uses tangent line approximation.

24. **Convergence of Newton-Raphson method is:** *[nipu bhai mcq 674]*  
   (a) Linear  
   (b) Quadratic  
   (c) Cubic  
   (d) None

   answer: b — Quadratic  
   explanation: Newton-Raphson converges very fast (quadratic) if initial guess is good.

25. **Secant method does not require:** *[nipu bhai mcq 674]*  
   (a) Initial guess  
   (b) Derivative  
   (c) Function value  
   (d) Iteration

   answer: b — Derivative  
   explanation: Secant method uses finite difference instead of derivative.

26. **Euler’s method is:** *[nipu bhai mcq 674]*  
   (a) First-order method  
   (b) Second-order method  
   (c) Fourth-order method  
   (d) None

   answer: a — First-order method  
   explanation: Euler’s method is the simplest first-order numerical ODE solver.

27. **Modified Euler’s method is also called:** *[nipu bhai mcq 674]*  
   (a) Runge-Kutta 2nd order  
   (b) Runge-Kutta 4th order  
   (c) Trapezoidal rule  
   (d) Gauss method

   answer: a — Runge-Kutta 2nd order  
   explanation: Modified Euler is a \*\*2nd-order Runge-Kutta method\*\*.

28. **Runge-Kutta 4th order is popular because:** *[nipu bhai mcq 674]*  
   (a) High accuracy  
   (b) Low cost  
   (c) Both  
   (d) None

   answer: c — Both  
   explanation: RK4 is widely used as it balances accuracy with computation cost.

29. **Local truncation error in Euler’s method is:** *[nipu bhai mcq 674]*  
   (a) O(h²)  
   (b) O(h)  
   (c) O(h³)  
   (d) O(h⁴)

   answer: a — O(h²)  
   explanation: Local error per step is O(h²), but global error is O(h).

30. **Runge-Kutta 4th order local error is:** *[nipu bhai mcq 674]*  
   (a) O(h²)  
   (b) O(h³)  
   (c) O(h⁴)  
   (d) O(h⁵)

   answer: d — O(h⁵)  
   explanation: RK4 has local truncation error of O(h⁵), global error O(h⁴).

31. **Least square method is used to:** *[nipu bhai mcq 674]*  
   (a) Differentiate  
   (b) Integrate  
   (c) Curve fitting  
   (d) Solve ODE

   answer: c — Curve fitting  
   explanation: Least square finds the curve that best fits data by minimizing squared errors.

32. **The normal equation in least square comes from:** *[nipu bhai mcq 674]*  
   (a) Minimizing sum of residuals  
   (b) Minimizing sum of squared residuals  
   (c) Maximizing residuals  
   (d) None

   answer: b — Minimizing sum of squared residuals  
   explanation: Least square minimizes Σ(residual²).

33. **Least square fitting of straight line is:** *[nipu bhai mcq 674]*  
   (a) y = ax+b  
   (b) y = ax²+bx+c  
   (c) y = ae^x  
   (d) None

   answer: a — y = ax+b  
   explanation: Straight line fitting is the simplest case.

34. **Least square fitting of exponential y=ae^bx is converted into:** *[nipu bhai mcq 674]*  
   (a) Linear form  
   (b) Quadratic form  
   (c) Cubic form  
   (d) None

   answer: a — Linear form  
   explanation: Taking log → ln(y) = ln(a) + bx → linear in terms of ln(y).

35. **Advantage of least squares is:** *[nipu bhai mcq 674]*  
   (a) Reduces random error effect  
   (b) Increases error  
   (c) Approximate only  
   (d) None

   answer: a — Reduces random error effect  
   explanation: By minimizing squared error, random errors are smoothed out.

36. **Which method always converges?** *[nipu bhai mcq 675]*  
   (a) Bisection  
   (b) Newton-Raphson  
   (c) Secant  
   (d) None

   answer: a — Bisection  
   explanation: Bisection is slow but guaranteed to converge.

37. **Condition for stability in numerical ODE:** *[nipu bhai mcq 675]*  
   (a) Step size is very large  
   (b) Step size small  
   (c) Any step size  
   (d) None

   answer: b — Step size small  
   explanation: Too large h may cause divergence, so small h ensures stability.

38. **Condition number of a matrix measures:** *[nipu bhai mcq 675]*  
   (a) Accuracy  
   (b) Stability  
   (c) Sensitivity of solution  
   (d) None

   answer: c — Sensitivity of solution  
   explanation: Condition number shows how solution changes with small changes in data.

39. **Ill-conditioned system means:** *[nipu bhai mcq 675]*  
   (a) Large condition number  
   (b) Small condition number  
   (c) No solution  
   (d) None

   answer: a — Large condition number  
   explanation: Large condition number → very sensitive → ill-conditioned.

40. **Numerical method is said to be consistent if:** *[nipu bhai mcq 675]*  
   (a) Error → 0 when h → 0  
   (b) Error grows  
   (c) Stable always  
   (d) None

   answer: a — Error → 0 when h → 0  
   explanation: Consistency means truncation error tends to zero as step size decreases.

41. **Numerical method is stable if:** *[nipu bhai mcq 675]*  
   (a) Error grows rapidly  
   (b) Error does not grow  
   (c) Error is ignored  
   (d) None

   answer: b — Error does not grow  
   explanation: Stability means small errors do not amplify in iteration.

42. **Order of accuracy of trapezoidal rule is:** *[nipu bhai mcq 675]*  
   (a) First order  
   (b) Second order  
   (c) Third order  
   (d) Fourth order

   answer: b — Second order  
   explanation: Trapezoidal rule is \*\*O(h²) accurate\*\*.

43. **Order of accuracy of Simpson’s 1/3 rule is:** *[nipu bhai mcq 675]*  
   (a) O(h²)  
   (b) O(h³)  
   (c) O(h⁴)  
   (d) O(h)

   answer: c — O(h⁴)  
   explanation: Simpson’s 1/3 is \*\*fourth-order accurate\*\*.

44. **Advantage of bisection method:** *[nipu bhai mcq 675]*  
   (a) Very fast  
   (b) Guaranteed convergence  
   (c) Uses derivative  
   (d) None

   answer: b — Guaranteed convergence  
   explanation: Bisection is slower but always converges.

45. **Newton-Raphson may fail if:** *[nipu bhai mcq 675]*  
   (a) Initial guess is poor  
   (b) Derivative is zero  
   (c) Function not continuous  
   (d) All above

   answer: d — All above  
   explanation: Newton-Raphson requires good initial guess & nonzero derivative.

46. **Iterative methods are preferred for:** *[nipu bhai mcq 676]*  
   (a) Small systems  
   (b) Large systems  
   (c) Both  
   (d) None

   answer: b — Large systems  
   explanation: Iterative methods (Jacobi, Gauss-Seidel) are better for large sparse systems.

47. **Least square method minimizes:** *[nipu bhai mcq 676]*  
   (a) Absolute error  
   (b) Maximum error  
   (c) Sum of squared error  
   (d) None

   answer: c — Sum of squared error  
   explanation: Criterion of least squares = minimize Σ(residual²).

## Permutation, Combination & Probability (10)

1. **The —— measures the number of lost or garbled messages as a fraction of the total sent in the sampling period.** *[nipu bhai mcq 475]*  
   (a) Residual error rate  
   (b) Transfer failure probability  
   (c) Connection release failure probability  
   (d) Connection establishment failure probability

   answer: a — Residual error rate  
   explanation: Residual-bit error rate is a receive-quality metric in digital transmission, one of several used to quantify the accuracy of the received data. It measures the number of lost or garbled message as a fraction of the total sent in the sampling period.

2. **Spatial locality refers to the property that once a location is referenced** *[nipu bhai mcq 570]*  
   (a) It will not be referenced again  
   (b) It will be referenced again  
   (c) A nearby location will be referenced soon  
   (d) None of the above

   answer: c — A nearby location will be referenced soon  
   explanation: Spatial locality of reference says that once a location is referenced then there is a high probability that a nearby location will be referenced soon.

3. **Let A and B be any two arbitrary events, then, which one of the following is true?** *[nipu bhai mcq 659]*  
   (a) P(A ∩ B) = P(A) P(B)  
   (b) P(A ∪ B) = P(A) + P(B)  
   (c) P(A|B) = P(A ∩n B)/P(B)  
   (d) P(A ∪ B) < RP(A) + P(B)

   answer: c — P(A|B) = P(A ∩n B)/P(B)  
   explanation: P(A|B) = P(A ∩ B) / P(B) is the definition of conditional probability, so it holds for any two events (as long as P(B) > 0). The other three do not hold in general: P(A ∩ B) = P(A)P(B) only when A and B are independent, P(A ∪ B) = P(A) + P(B) only when they are mutually exclusive, and in general P(A ∪ B) ≤ P(A) + P(B), not strictly less.

4. **A bag contains 10 white balls and 15 black balls. Two balls are drawn in succession. The probability that one of them is black and the other is white is** *[nipu bhai mcq 659]*  
   (a) 2/3  
   (b) 4/5  
   (c) 1/2  
   (d) 1/3

   answer: c — 1/2  
   explanation: = (10 × 15) / ((25 × 24)/2) = 1/2

5. **Two dice are thrown simultaneously. The probability that at least one of them will have 6 facing up is** *[nipu bhai mcq 659]*  
   (a) 1/36  
   (b) 1/3  
   (c) 25/36  
   (d) 11/36

   answer: d — 11/36  
   explanation: 1 – p(none of dice have 6 facing up) = 1- [5/6x5/6] = 1 – 25/36 = 11/36

6. **The probability that top and bottom cards of a randomly shuffled deck are both aces is** *[nipu bhai mcq 659]*  
   (a) 4/52 × 4/52  
   (b) 4/52 × 3/52  
   (c) 4/52 × 3/51  
   (d) 4/52 × 4/51

   answer: c — 4/52 × 3/51  
   explanation: The two draws are dependent because the cards are taken from the same deck without replacement. The top card is an ace with probability 4/52; given that, only 3 aces are left among the remaining 51 cards, so the bottom card is an ace with probability 3/51. Multiplying gives 4/52 × 3/51.

7. **E, and E, are events in a probability space satisfying the following constraints:** *[nipu bhai mcq 659]*  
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

8. **In how many ways can you choose 2 shirts from 5 shirts?** *[nipu bhai mcq 660]*  
   (a) 10  
   (b) 25  
   (c) 5  
   (d) 20

   answer: a — 10  
   explanation: Order does not matter when you simply pick shirts, so this is a combination: C(5, 2) = 5! / (2! × 3!) = (5 × 4) / 2 = 10 ways.

9. **If in a bits string of {0,1}, of length 4, such that no two ones are together. Then the total number of such possible strings are?** *[nipu bhai mcq 661]*  
   (a) 1  
   (b) 5  
   (c) 7  
   (d) 4

   answer: c — 7  
   explanation: Strings can be {1001, 1010, 0101, 1000, 0100, 0010, 0001}. ## Numerical Analysis — Unit 15.1 Unit Exercise

10. **Two unbiased coins are tossed. Probability of getting at least one Head?** *[nipu bhai mcq 764]*  
   (a) 1/4  
   (b) 1/2  
   (c) 3/4  
   (d) 1

   answer: c — 3/4  
   explanation: Possible outcomes: HH, HT, TH, TT At least one Head: HH, HT, TH = 3 Total = 4 P = 3/4

## Mathematical Logic (7)

1. **Let P: We should be honest., Q: We should be dedicated., R: We should be overconfident. Then ‘We should be honest or dedicated but not overconfident.’ is best represented by?** *[nipu bhai mcq 661]*  
   (a) ~P V ~Q V R  
   (b) P ∧ ~Q ∧ R  
   (c) P V Q ∧ R  
   (d) P V Q ∧ ~R

   answer: d — P V Q ∧ ~R  
   explanation: The third part of the statement is negated, hence negation operator is used, for (‘or’ –V) is used and for(‘but’- ∧ ).

2. **Which of the following is De-Morgan’s law?** *[nipu bhai mcq 661]*  
   (a) P ∧ (Q v R) Ξ (P ∧ Q) v (P ∧ R)  
   (b) ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R  
   (c) P v ~P Ξ True, P ∧ ~P Ξ False  
   (d) None of the mentioned

   answer: b — ~(P ∧ R) Ξ ~P v ~R, ~(P v R) Ξ ~P ∧ ~R  
   explanation: De Morgan's laws tell you how a negation moves across AND and OR: the negation of a conjunction becomes a disjunction of negations, and the negation of a disjunction becomes a conjunction of negations — ¬(P ∧ R) ≡ ¬P ∨ ¬R and ¬(P ∨ R) ≡ ¬P ∧ ¬R. Option (a) is the distributive law and option (c) states the complement (negation) laws.

3. **If P is always against the testimony of Q, then the compound statement P→(P v ~Q) is a ______** *[nipu bhai mcq 661]*  
   (a) Tautology  
   (b) Contradiction  
   (c) Contingency  
   (d) None of the mentioned

   answer: a — Tautology  
   explanation: Since either hypothesis is false or both (hypothesis as well as conclusion) are true.

4. **Which of the following satisfies commutative law?** *[nipu bhai mcq 661]*  
   (a) ∧  
   (b) v  
   (c) ↔  
   (d) All of the entioned

   answer: d — All of the entioned  
   explanation: An operator is commutative when swapping its two operands does not change the result. AND (∧), OR (∨) and the biconditional (↔) all satisfy this: P ∧ Q ≡ Q ∧ P, P ∨ Q ≡ Q ∨ P and P ↔ Q ≡ Q ↔ P. So all of the mentioned operators are commutative. (Implication → is the famous one that is not.)

5. **The statement,” Every comedian is funny” where C(x) is “x is a comedian” and F (x) is “x is funny” and the domain consists of all people.** *[nipu bhai mcq 661]*  
   (a) ∃ x(C(x) ∧ F (x))  
   (b) ∀ x(C(x) ∧ F (x))  
   (c) ∃ x(C(x) → F (x))  
   (d) ∀ x(C(x) → F (x))

   answer: d — ∀ x(C(x) → F (x))  
   explanation: For every person x, if comedian then x is funny.

6. **“Everyone wants to learn cosmology.” This argument may be true for which domains?** *[nipu bhai mcq 661]*  
   (a) All students in your cosmology class  
   (b) All the cosmology learning students in the world  
   (c) Both of the mentioned  
   (d) None of the mentioned

   answer: c — Both of the mentioned  
   explanation: Domain may be limited to your class or may be whole world both are good as it satisfies universal quantifier.

7. **(A V ¬(A) V (q V T) is a __________** *[nipu bhai mcq 661]*  
   (a) Tautology  
   (b) Contradiction  
   (c) Contingency  
   (d) None of the mentioned

   answer: a — Tautology  
   explanation: ≡ (A V ¬(A) V (q V T) ≡ T V T ≡ T.

## Set Theory (3)

1. **What is the cardinality of the set of integers X defined below? X = |n| 1 ≤ n ≤ 123, n is not divisible by 2, 3 or 51** *[nipu bhai mcq 658]*  
   (a) 28  
   (b) 33  
   (c) 37  
   (d) 44

   answer: b — 33  
   explanation: Count with the inclusion–exclusion rule over 1 to 123. Divisible by 2 → 61, by 3 → 41, by 5 → 24. Add back the ones counted twice: by 6 → 20, by 10 → 12, by 15 → 8, and subtract the ones divisible by 30 → 4. So 123 − (61 + 41 + 24) + (20 + 12 + 8) − 4 = 33 numbers survive.

2. **Let S be a set of n elements. The number of ordered pairs in the largest and the smallest equivalence relations on Sare** *[nipu bhai mcq 658]*  
   (a) n and n  
   (b) n² and n  
   (c) n² and 0  
   (d) n and 1

   answer: b — n² and n  
   explanation: The largest equivalence relation on a set of n elements puts every element in one single class, so it contains every possible ordered pair — that is S × S, which has n² pairs. The smallest one keeps every element in its own class, so it holds only the pairs (a, a) — exactly n pairs. Note the smallest cannot be 0 pairs, because an equivalence relation must be reflexive.

3. **If set A and B have 3 and 4 elements respectively then the number of subsets of set (A X B) is?** *[nipu bhai mcq 661]*  
   (a) 1024  
   (b) 2048  
   (c) 512  
   (d) 4096

   answer: d — 4096  
   explanation: The A X B has 12 elements, then the number of the subset are $2^{12}$ = 4096.

## Ratio & Proportion (2)

1. **Consider a system with 80% hit ratio, 50 ns time search the associative registers, 750 ns to access memory. Find the effective access time.** *[nipu bhai mcq 575]*  
   (a) 640 ns  
   (b) 950 ns  
   (c) 310 ns  
   (d) 800 ns

   answer: b — 950 ns  
   explanation: Hit ratio, h = 80% = 0.8 Ta = 50 ns, Tm = 750 ms Effective access time = (Ta + Tm) × h + (1 – h) (Ta + 2 Tm) = 0.8 × (50 + 750) + 0.2 × (50 + 1500) = 0.8 × 800 + 0.2 × 1550 = 640 + 310 = 950 ns

2. **In pages memory, the page hit ratio is unity. The time required to access a page in primary memory is 20 ns, then the average time required to access page is** *[nipu bhai mcq 577]*  
   (a) 14 ns  
   (b) 20 ns  
   (c) 6 ns  
   (d) 10 ns

   answer: b — 20 ns  
   explanation: Page hit ratio = 1 Ma = 20 ns Since page hit ratio = 1 Memory access time for one page = 20 ns.

## Geometry (2)

1. **The number of different nxn symmetric matrices with each element being either 0 or 1 is:** *[nipu bhai mcq 657]*  
   [Note: power (2,x) is same as 2*]

   (a) power(2, n)  
   (b) power(2, n²)  
   (c) power(2, (n² + n)/2)  
   (d) power (2, (n² – n)/2)

   answer: c — power(2, (n² + n)/2)  
   explanation: In a symmetric matrix, the lower triangle must be the mirror image of upper triangle using the diagonal as mirror. Diagonal elements may be anything. Therefore, when we are counting symmetric matrices we count how many ways are there to fill the upper triangle and diagonal elements. Since the first row has n elements, second (n – 1) elements, third row (n – 2) elements and so on upto last row, one element. So, n(n + 1)/2, i.e, n(n + 1)/2 = power(2, (n² + n)/2)

2. **In E-R diagram generalization is represented by** *[nipu bhai mcq 740]*  
   (a) Ellipse  
   (b) Dashed ellipse  
   (c) Rectangle  
   (d) Triangle

   answer: d — Triangle  
   explanation: In an E-R diagram generalization (and specialization) is drawn as a triangle joining the subclasses to their superclass, usually labelled ISA. Ellipses are attributes and rectangles are entity sets.

## Percentage, Profit & Loss (2)

1. **Truncation error arises due to:** *[nipu bhai mcq 675]*  
   (a) Approximating infinite series  
   (b) Limited storage  
   (c) Data loss  
   (d) None

   answer: a — Approximating infinite series  
   explanation: Truncation error occurs when infinite process (e.g., Taylor series) is cut short.

2. **The time required for a pulse to change from 10 to 90 percent of its maximum value is called** *[nipu bhai mcq 748]*  
   (a) Rise time  
   (b) Decay time  
   (c) Propagation time  
   (d) Operating speed

   answer: a — Rise time  
   explanation: Rise time is the time a pulse takes to climb from 10% to 90% of its maximum value. The reverse journey, 90% down to 10%, is the fall or decay time.

## Algebra (1)

1. **The set (1, 2, 3, 5, 7, 8, 9) under multiplication modulo 10 is not a group. Given below are four possible reasons. Which one of them is false?** *[nipu bhai mcq 657]*  
   (a) It is not closed  
   (b) 2 does not have an inverse  
   (c) 3 does not have an inverse  
   (d) 8 does not have an inverse

   answer: c — 3 does not have an inverse  
   explanation: Under multiplication modulo 10 the set really is not a group, and three of the four reasons given are genuine. It is not closed (2 × 5 = 10 ≡ 0, which is outside the set), 2 has no inverse and 8 has no inverse — an element has an inverse modulo 10 only when it shares no factor with 10, and both 2 and 8 share the factor 2. But 3 does have an inverse: 3 × 7 = 21 ≡ 1 (mod 10). So statement (c) is the false one.

## Basic Arithmetic (1)

1. **What is the greatest common divisor (GCD) of 12 and 18?** *[nipu bhai mcq 660]*  
   (a) 6  
   (b) 12  
   (c) 3  
   (d) 2

   answer: a — 6  
   explanation: The divisors of 12: 1, 2, 3, 4, 6, 12 The divisors of 18: 1, 2, 3, 6, 9, 18 The largest common divisor is 6.
