<!-- TOC START -->
**Table of Contents** — 6 subtopics · 15 questions

MCQ **practice questions** for **Math**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Permutation, Combination & Probability (8)](#permutation-combination--probability-8)
- [Ratio & Proportion (2)](#ratio--proportion-2)
- [Set Theory (2)](#set-theory-2)
- [Geometry (1)](#geometry-1)
- [Algebra (1)](#algebra-1)
- [Basic Arithmetic (1)](#basic-arithmetic-1)

<!-- TOC END -->

---

## Permutation, Combination & Probability (8)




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

## Set Theory (2)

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

## Geometry (1)

1. **The number of different nxn symmetric matrices with each element being either 0 or 1 is:** *[nipu bhai mcq 657]*  
   [Note: power (2,x) is same as 2*]

   (a) power(2, n)  
   (b) power(2, n²)  
   (c) power(2, (n² + n)/2)  
   (d) power (2, (n² – n)/2)

   answer: c — power(2, (n² + n)/2)  
   explanation: In a symmetric matrix, the lower triangle must be the mirror image of upper triangle using the diagonal as mirror. Diagonal elements may be anything. Therefore, when we are counting symmetric matrices we count how many ways are there to fill the upper triangle and diagonal elements. Since the first row has n elements, second (n – 1) elements, third row (n – 2) elements and so on upto last row, one element. So, n(n + 1)/2, i.e, n(n + 1)/2 = power(2, (n² + n)/2)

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
