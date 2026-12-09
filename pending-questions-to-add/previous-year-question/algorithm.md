<!-- TOC START -->
**Table of Contents** — 6 subtopics · 19 questions

MCQ **previous-year questions** for **Algorithm**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Dynamic Programming & Greedy (6)](#dynamic-programming--greedy-6)
- [Complexity & Analysis (4)](#complexity--analysis-4)
- [Algorithm Fundamentals & Definition (4)](#algorithm-fundamentals--definition-4)
- [Sorting Algorithms (3)](#sorting-algorithms-3)
- [Searching Algorithms (1)](#searching-algorithms-1)
- [Graph Algorithms (1)](#graph-algorithms-1)

<!-- TOC END -->

---

## Dynamic Programming & Greedy (6)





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

3. **In Huffman coding, the algorithm repeatedly picks two nodes and merges those. These two nodes are:** *[49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) with the highest frequency  
   (b) with the lowest frequency  
   (c) one highest and one lowest frequency  
   (d) picked arbitrarily

   answer: b — with the lowest frequency  
   explanation: Huffman coding is a method for the construction of minimum redundancy codes. It is an algorithm works with integer length codes.

4. **Which of the following is not a characteristic of problems suited for Dynamic Programming (SP means sub problems)?** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) Overlapping SP  
   (b) Optimal substructure  
   (c) Independent SP  
   (d) Repeated computation of SP

   answer: c — Independent SP  
   explanation: Dynamic Programming (DP) works best when: 1\. Overlapping Subproblems (SP): The same subproblems occur multiple times. 2\. Optimal Substructure: The optimal solution of the problem can be composed from optimal solutions of its subproblems. 3\. Repeated Computation of SP: DP avoids recalculating the same subproblem by storing results (memoization or tabulation). Independent SP → if subproblems are independent, divide-and-conquer is better, DP is not needed.

5. **Greedy methods guarantee an optimal solution when:** *[49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) Overlapping sub problems exist  
   (b) problems have optimal substructure and greedy choice property  
   (c) divide and conquer can be applied

   answer: b — problems have optimal substructure and greedy choice property  
   explanation: Greedy algorithms make the locally optimal choice at each step, hoping to reach a global optimum. For a greedy method to guarantee an optimal solution, the problem must have: Optimal substructure: The optimal solution can be constructed from optimal solutions of subproblems. Greedy choice property: A globally optimal solution can be arrived at by making a series of locally optimal choices.

6. **Random search is algorithm.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) a greedy  
   (b) a local optimization  
   (c) an optimal  
   (d) a global optimization

   answer: d — a global optimization  
   explanation: Random search is a derivative-free numerical optimization technique that samples points randomly across the entire search space. Because it explores broadly rather than just checking immediate neighbors (like local search), it can potentially cross barriers and explore the whole domain, making it a global optimization method.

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

## Algorithm Fundamentals & Definition (4)


1. **The main drawback of hill climbing search is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) high memory requirement  
   (b) Can get stuck in local optima  
   (c) expands all nodes  
   (d) Requires heuristic functions

   answer: b — Can get stuck in local optima  
   explanation: Hill Climbing is a local search algorithm. It continuously moves toward a better neighboring state. \*\*Its main problem is that it can get stuck at:\*\* ▪ Local maximum → better than all neighbors, but not the global best. ▪ Local minimum → in minimization problems. ▪ Plateau → neighboring states have the same value. ▪ Ridge → the best direction may not be directly reachable through neighboring moves.

2. **____ algorithm requires policy.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) Supervised learning  
   (b) Fuzzy logic  
   (c) Deep learning  
   (d) Reinforcement learning

   answer: d — Reinforcement learning  
   explanation: \*\*Reinforcement Learning (RL)\*\* is a type of machine learning where an \*\*agent follows a policy\*\* to decide which action to take in a given state. Reinforcement Learning ↓ Agent → Policy → Action ↓ Reward/Penalty

3. **____ algorithm is best for time-series date.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) CNN  
   (b) RNN  
   (c) DNN  
   (d) ANN

   answer: b — RNN  
   explanation: A recurrent neural network keeps a hidden state that carries information from one time step to the next, so it fits time-series and other sequential data. CNNs are built for grid data such as images.

4. **Which one below is not an Al technique?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) Gradient descent  
   (b) Genetic algorithm  
   (c) Deep learning  
   (d) Reinforcement learning

   answer: a — Gradient descent  
   explanation: The book keys gradient descent, treating it as a general optimization method from calculus rather than an AI technique in itself, while genetic algorithms, deep learning and reinforcement learning are AI techniques. (Gradient descent is of course the algorithm that trains most AI models, so this is the key's reasoning rather than a sharp line.)

## Sorting Algorithms (3)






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

3. **In the worst case, the number of comparisons in the Insertion sort algorithm is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) n(n + 1)  
   (b) n loge n  
   (c) n(n - 1) / 2  
   (d) n(n - 1) / 4

   answer: c — n(n - 1) / 2  
   explanation: In the worst case (a reverse-sorted array) insertion sort compares the i-th element with every element before it, giving 1 + 2 + … + (n−1) = n(n−1)/2 comparisons, that is O(n²).

## Searching Algorithms (1)


1. **The bisection method is used to:** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Find the eigenvalue of a matrix  
   (b) Solve a system of linear equation  
   (c) find roots of non-linear equations  
   (d) Perform numerical integration

   answer: c — find roots of non-linear equations  
   explanation: The Bisection Method is a first numerical method used to find the root of a non-linear equation f(x)=0. It also called Binary Search method.

## Graph Algorithms (1)

1. **A Hamiltonian Cycle must visit:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) all edges once  
   (b) some vertices  
   (c) only leaves  
   (d) All vertices once

   answer: d — All vertices once  
   explanation: A Hamiltonian cycle passes through every vertex of the graph exactly once and returns to the start. The circuit that uses every edge exactly once is the Eulerian one.
