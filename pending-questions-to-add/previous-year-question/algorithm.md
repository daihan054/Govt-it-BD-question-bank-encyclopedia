<!-- TOC START -->
**Table of Contents** — 3 subtopics · 8 questions

MCQ **previous-year questions** for **Algorithm**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Complexity & Analysis (4)](#complexity--analysis-4)
- [Sorting Algorithms (2)](#sorting-algorithms-2)
- [Dynamic Programming & Greedy (2)](#dynamic-programming--greedy-2)

<!-- TOC END -->

---

## Complexity & Analysis (4)




1. **Which one in the following is false?** *[nipu bhai mcq 735]*  
   (a) Merge Sort is often used in combination with Insertion Sort to form hybrid sorting algorithms  
   (b) Worst case time complexity is T(N) = T(N-1) + O(N)  
   (c) Counting Sort is efficient when the range of input values (k) is not significantly larger than N.  
   (d) Space complexity of binary search is O(n).

   answer: d — Space complexity of binary search is O(n).  
   explanation: a) True — Merge Sort can be combined with Insertion Sort in hybrid sorting algorithms to improve performance for small subarrays. b) True — For algorithms such as Selection Sort, the recurrence can be expressed as T(N) = T(N-1) + O(N), giving O(N²). c) True — Counting Sort is efficient when the range k of input values is not much larger than N. d) False — Binary Search has O(log n) time complexity. Its auxiliary space is O(1) for the iterative version and O(log n) for the recursive version—not O(n).

2. **Which of the following is true about NP-Complete and NP-Hard problems.** *[nipu bhai mcq 735]*  
   (a) If we want to prove that a problem X is NP-Hard, we take a known NP-Hard problem Y and reduce Y to X  
   (b) The first problem that was proved as NP-complete was the circuit satisfiability problem.  
   (c) NP-complete is a subset of NP Hard  
   (d) All of the above

   answer: d — All of the above  
   explanation: 23. Consider the following statements about sorting algorithms: 1. Merge Sort has O(n log n) worst-case time complexity. 2. Standard Quick Sort can have O(n²) worst-case time complexity.

3. **Which sorting algorithm has an average time complexity of O(nlog n)?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

   answer: c — Merge sort  
   explanation: Merge Sort: Average time complexity = O(nlogn) Bubble Sort: Average time complexity = O(n²) Selection Sort: Average time complexity = O(n²) Linear Search: Average time complexity = O(n)

4. **What will be the time complexity of the following algorithm?** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   ```c
   sum = 0;
   for(i = 1; i <= n; i = i*2) for(j = 1; j <= n; j + + ) sum + = i*j;
   ```

   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n log n)

   answer: d — O(n log n)  
   explanation: \*\*Step 1: Outer loop\*\* Starts at i=1, doubles each time (i=i\\\*2). Runs until i ≤ n. So outer loop complexity = O(log n). \*\*Step 2: Inner loop\*\* Runs from j=1 to n. Number of iterations = n. So inner loop complexity = O(n). \*\*Step 3: Total complexity\*\* Outer loop (O(log n)) × Inner loop (O(n)) = O(n log n).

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

## Dynamic Programming & Greedy (2)



1. **For coin denominations (1, 3, 4) and a target of 6, which statement is correct?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 770]*  
   (a) The greedy method and the optimal solution both use 2 coins  
   (b) The greedy method uses 3 coins, but the optimal solution uses 2 coins  
   (c) The greedy method uses 2 coins, but the optimal solution uses 3 coins  
   (d) The greedy method and the optimal solution both use 3 coins 24

   answer: b — The greedy method uses 3 coins, but the optimal solution uses 2 coins  
   explanation: Given, Coin denominations = 1, 3, 4 Target = 6 Step 1: Greedy Method Choose the largest coin first: 4 → Remaining = 2 1 → Remaining = 1 1 → Remaining = 0 Total = 3 coins (4 + 1 + 1) Step 2: Optimal Solution Choose: 3 + 3 = 63 + 3 = 6 Total = 2 coins So, correct option is (b) the greedy method uses 3 coins, but the optimal solution uses 2 coins. Greedy algorithms do not always produce the optimal solution.

2. **Which algorithmic technique is commonly used to solve the 0/1 Knapsack problem optimally when the capacity is a manageable integer?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Greedy selection by value-to-weight ratio  
   (b) Dynamic programming  
   (c) Depth-first search without pruning  
   (d) Binary search

   answer: b — Dynamic programming  
   explanation: Dynamic Programming is commonly used to solve the 0/1 Knapsack problem optimally when the capacity is a manageable integer. Fractional Knapsack: Greedy Algorithm. Longest Common Subsequence (LCS): Dynamic Programming. Binary Search: Divide and Conquer.
