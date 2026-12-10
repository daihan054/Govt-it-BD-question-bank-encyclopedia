<!-- TOC START -->
**Table of Contents** — 3 subtopics · 19 questions

MCQ **practice questions** for **Algorithm**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Complexity & Analysis (11)](#complexity--analysis-11)
- [Algorithm Fundamentals & Definition (6)](#algorithm-fundamentals--definition-6)
- [Sorting Algorithms (2)](#sorting-algorithms-2)

<!-- TOC END -->

---

## Complexity & Analysis (11)

1. **How is time complexity measured?** *[nipu bhai mcq 726]*  
   (a) By counting the number of statements in an algorithm  
   (b) By counting the number of primitive operations performed by the algorithm on a given input size  
   (c) By counting the size of data input to the algorithm  
   (d) None of the above

   answer: b — By counting the number of primitive operations performed by the algorithm on a given input size  
   explanation: Time complexity is measured by counting the primitive operations — comparisons, assignments, arithmetic steps — that the algorithm performs for an input of size n, not by counting the lines of code. That count is then expressed in Big-O form.

2. **What is the Big O time complexity of the following?** *[nipu bhai mcq 726]*  
   ```c
   for(var i=0;i<n;i++)
   for(var j=0;j<m;j++)
   ```

   (a) O(n)  
   (b) O(m)  
   (c) O(nm)  
   (d) O(n+m)

   answer: c — O(nm)  
   explanation: The outer loop runs n times and, for each of those, the inner loop runs m times, so the body is reached n × m times. Nested loops multiply, which gives O(nm); loops placed one after another would add, giving O(n + m).

3. **Algorithm A and B have a worst-case running time of O(n)O(n)O(n) and O(logn)O(log n)O(logn), respectively. Therefore, algorithm B always runs faster than the algorithm A.** *[nipu bhai mcq 726]*  
   (a) True  
   (b) False

   answer: b — False  
   explanation: First, this is a worst-case characterization. In the best case, algorithm A might run faster than B. Secondly, due to the leading multiplicative constants that are omitted in the asymptotic analysis might mean that algorithm A runs faster than B for small input sizes

4. **What is the time complexity of following code:** *[nipu bhai mcq 727]*  
   ```c
   int i, j, k = 0;
   for (i = n / 2; i<= n; i++) {
   for (j = 2; j <= n; j = j * 2) {
   k = k + n / 2;
   }
   }
   ```

   (a) O(n)  
   (b) O(nLogn)  
   (c) O(n^2)  
   (d) O(n^2Logn)

   answer: b — O(nLogn)  
   explanation: If you notice, j keeps doubling till it is less than or equal to n. Number of times, we can double a number till it is less than n would be log(n). Let’s take the examples here. for n = 16, j = 2, 4, 8, 16 for n = 32, j = 2, 4, 8, 16, 32 So, j would run for O(log n) steps. i runs for n/2 steps. So, total steps = O(n/ 2 \\* log (n)) = O(n\\*logn)

5. **The complexity of linear search algorithm is ______** *[nipu bhai mcq 727]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n log n)

   answer: a — O(n)  
   explanation: The worst case complexity of linear search is O(n).

6. **Which is used to measure the Time complexity of an algorithm Big O notation?** *[nipu bhai mcq 727]*  
   (a) describes limiting behaviour of the function  
   (b) characterises a function based on growth of function  
   (c) upper bound on growth rate of the function  
   (d) all of the mentioned

   answer: d — all of the mentioned  
   explanation: Big O notation describes limiting behaviour, and also gives upper bound on growth rate of a function.

7. **If for an algorithm time complexity is given by O(n) then the complexity of it is** *[nipu bhai mcq 727]*  
   (a) constant  
   (b) linear  
   (c) exponential  
   (d) none of the mentioned

   answer: b — linear  
   explanation: The growth rate of that function will be linear.

8. **If for an algorithm time complexity is given by O((³⁄₂)ⁿ) then complexity will be** *[nipu bhai mcq 727]*  
   (a) constant  
   (b) quardratic  
   (c) exponential  
   (d) none of the mentioned

   answer: c — exponential  
   explanation: The growth rate of that function will be exponential therefore complexity will be exponential.

9. **The time complexity of binary search is given by ______** *[nipu bhai mcq 728]*  
   (a) constant  
   (b) quardratic  
   (c) exponential  
   (d) none of the mentioned

   answer: d — none of the mentioned  
   explanation: It is O(log₂n), therefore complexity will be logarithmic.

10. **Which one in the following is false?** *[nipu bhai mcq 735]*  
   (a) Merge Sort is often used in combination with Insertion Sort to form hybrid sorting algorithms  
   (b) Worst case time complexity is T(N) = T(N-1) + O(N)  
   (c) Counting Sort is efficient when the range of input values (k) is not significantly larger than N.  
   (d) Space complexity of binary search is O(n).

   answer: d — Space complexity of binary search is O(n).  
   explanation: a) True — Merge Sort can be combined with Insertion Sort in hybrid sorting algorithms to improve performance for small subarrays. b) True — For algorithms such as Selection Sort, the recurrence can be expressed as T(N) = T(N-1) + O(N), giving O(N²). c) True — Counting Sort is efficient when the range k of input values is not much larger than N. d) False — Binary Search has O(log n) time complexity. Its auxiliary space is O(1) for the iterative version and O(log n) for the recursive version—not O(n).

11. **Which of the following is true about NP-Complete and NP-Hard problems.** *[nipu bhai mcq 735]*  
   (a) If we want to prove that a problem X is NP-Hard, we take a known NP-Hard problem Y and reduce Y to X  
   (b) The first problem that was proved as NP-complete was the circuit satisfiability problem.  
   (c) NP-complete is a subset of NP Hard  
   (d) All of the above

   answer: d — All of the above  
   explanation: 23. Consider the following statements about sorting algorithms: 1. Merge Sort has O(n log n) worst-case time complexity. 2. Standard Quick Sort can have O(n²) worst-case time complexity.

## Algorithm Fundamentals & Definition (6)

1. **What is the number of round computation steps in the SHA-256 algorithm?** *[nipu bhai mcq 530]*  
   (a) 80  
   (b) 76  
   (c) 64  
   (d) 70

   answer: c — 64  
   explanation: SHA-256 performs 64 rounds per 512-bit block in its compression function.

2. **The first-fit. best-fit and the worst-fit algorithm can be used for** *[nipu bhai mcq 571]*  
   (a) Contiguous allocation of memory  
   (b) Linked allocation of memory  
   (c) Indexed allocation of memory  
   (d) All of the above

   answer: a — Contiguous allocation of memory  
   explanation: First fit, best fit and worst fit are hole-searching strategies, so they belong to contiguous allocation, where a process needs one unbroken block of memory. Linked and indexed allocation scatter the blocks and need no hole search.

3. **Round-off error occurs due to:** *[nipu bhai mcq 675]*  
   (a) Approximations in number storage  
   (b) Formula  
   (c) Algorithm  
   (d) None

   answer: a — Approximations in number storage  
   explanation: Computers store numbers with limited precision → round-off error.

4. **In AI, which type of search algorithm is used when agents have opposing goals?** *[nipu bhai mcq 693]*  
   (a) Heuristic search  
   (b) Adversarial search  
   (c) Random search  
   (d) Depth-first search

   answer: b — Adversarial search  
   explanation: Adversarial search, such as Minimax, is used in games where agents compete against each other.

5. **Which of the following is a reinforcement learning algorithm?** *[nipu bhai mcq 693]*  
   (a) Q-Learning  
   (b) Linear Regression  
   (c) Logistic Regression  
   (d) K-Means Clustering

   answer: a — Q-Learning  
   explanation: Q-Learning is a reinforcement learning algorithm that learns optimal actions in a given state.

6. **The space factor when determining the efficiency of algorithm is measured by** *[nipu bhai mcq 728]*  
   (a) Counting the maximum memory needed by the algorithm  
   (b) Counting the minimum memory needed by the algorithm  
   (c) Counting the average memory needed by the algorithm  
   (d) Counting the maximum disk space needed by the algorithm

   answer: a — Counting the maximum memory needed by the algorithm  
   explanation: Space efficiency is judged by the maximum amount of memory the algorithm needs at any moment while it runs — the peak requirement — because that is what the machine must actually provide.

## Sorting Algorithms (2)

1. **Linked lists are not suitable to for the implementation of?** *[nipu bhai mcq 731]*  
   (a) Insertion sort  
   (b) Radix sort  
   (c) Polynomial manipulation  
   (d) Binary search

   answer: d — Binary search  
   explanation: It cannot be implemented using linked lists.

2. **Which sorting algorithm is a comparison-based sort and typically uses a divide-and-conquer approach?** *[nipu bhai mcq 735]*  
   (a) Bubble Sort  
   (b) Selection Sort  
   (c) Insertion Sort  
   (d) Quick Sort

   answer: d — Quick Sort  
   explanation: Quick Sort, like Merge Sort, is a divide-and-conquer algorithm.
