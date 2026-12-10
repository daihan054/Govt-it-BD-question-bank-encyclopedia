<!-- TOC START -->
**Table of Contents** — 7 subtopics · 67 questions

MCQ **previous-year questions** for **Algorithm**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Sorting Algorithms (20)](#sorting-algorithms-20)
- [Searching Algorithms (11)](#searching-algorithms-11)
- [Dynamic Programming & Greedy (10)](#dynamic-programming--greedy-10)
- [Graph Algorithms (10)](#graph-algorithms-10)
- [Algorithm Fundamentals & Definition (9)](#algorithm-fundamentals--definition-9)
- [Complexity & Analysis (6)](#complexity--analysis-6)
- [NP-Completeness & Computability (1)](#np-completeness--computability-1)

<!-- TOC END -->

---

## Sorting Algorithms (20)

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

4. **When sorting an array using randomized quicksort (pivot chosen randomly), what are its average-case and worst-case time complexities?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) O(n log n), O(n)  
   (b) O(n log n), O(n)  
   (c) O(n log n), O(n)  
   (d) O(n log n), O(n²)

   answer: d — O(n log n), O(n²)  
   explanation: In **randomized quicksort** the pivot is chosen at random, which makes consistently bad partitions unlikely.

   - **Average case → O(n log n):** a random pivot usually splits the array into fairly balanced parts, giving about log n levels of recursion, and each level processes n elements.
   - **Worst case → O(n²):** if the pivot happens to be the smallest or largest element every time, each partition is 1 and n − 1, giving n levels.

   Randomization does not remove the O(n²) worst case; it only makes it very unlikely, whatever the input order (even already-sorted data).

5. **Which of the following correctly describes the Bubble Sort algorithm?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) It repeatedly selects the smallest element and swaps it with the first unsorted element.  
   (b) It divides the list into halves recursively and merges sorted halves.  
   (c) It repeatedly compares adjacent elements and swaps them if out of order.  
   (d) It inserts each element into its correct position in the sorted part of the array.

   answer: c — It repeatedly compares adjacent elements and swaps them if out of order.  
   explanation: Bubble sort checks two neighbours at a time and swaps them if the bigger one comes first, repeating passes until the whole list is sorted.

   (a) is selection sort, (b) is merge sort, and (d) is insertion sort.

6. **How many swaps are required in bubble sort when N elements are sorted in reverse order?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) N(N-1)/2  
   (b) N²/2  
   (c) N(N-1)  
   (d) N

   answer: a — N(N-1)/2  
   explanation: Reverse order is bubble sort's worst case: every pair of elements is out of order, and each swap fixes exactly one such pair (inversion).

   Number of pairs = (N − 1) + (N − 2) + … + 1 = **N(N − 1)/2**, which is O(N²).

   Example: N = 4, [4, 3, 2, 1] needs 3 + 2 + 1 = 6 = 4 × 3 / 2 swaps.

7. **Which sorting algorithm guarantees O(n log n) time complexity in the worst case?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Quick Sort  
   (b) Bubble Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort  
   explanation: **Merge Sort** uses **divide and conquer**: it always splits the array in half and spends O(n) to merge the halves. The split does not depend on how the data is arranged, so it **guarantees O(n log n)** in the best, average and worst case. Quick Sort can drop to O(n²) with bad pivots, and Bubble and Insertion Sort are O(n²) in the worst case.

8. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 901]*  
   (a) Insertion sort  
   (b) Quick sort  
   (c) Heap sort  
   (d) Merge sort

   answer: d — Merge sort  
   explanation: **Merge sort** is the best choice for a linked list. It runs in O(n log n) in every case, it only needs sequential access (splitting and merging by changing pointers), and it needs no extra array. Quick sort and heap sort depend on fast random access, which a linked list does not have, and insertion sort is O(n²).

9. **Which of the following sorting algorithms is a divide and conquer algorithm?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) Merge sort  
   (b) Bubble sort  
   (c) Insertion sort  
   (d) Counting sort

   answer: a — Merge sort  
   explanation: **Merge sort** divides the array into two halves, sorts each half recursively, and then merges (combines) the two sorted halves — exactly the divide and conquer steps. Bubble sort and insertion sort are simple comparison sorts, and counting sort counts key values.

10. **If we have a very small amount of additional memory but a large number of items to sort, which of the following sorting algorithms should we use?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Merge sort  
   (b) Heap sort  
   (c) Bubble sort  
   (d) Bogo sort

   answer: b — Heap sort  
   explanation: **Heap sort** sorts in place, so it needs only O(1) extra memory, and it still runs in O(n log n) time even in the worst case. That makes it the best choice for many items with little spare memory.

   Merge sort is fast but needs O(n) extra space for merging. Bubble sort is in place but takes O(n²) time, which is too slow for a large number of items. Bogo sort is a joke algorithm with unbounded running time.

11. **An inversion in an array A[] is a pair (A[i], A[j]) such that A[i] > A[j] and i < j. An array will have the maximum number of inversions if it is:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*  
   (a) Sorted in increasing order  
   (b) Sorted in decreasing order  
   (c) Sorted in alternate fashion  
   (d) Both a and b

   answer: b — Sorted in decreasing order  
   explanation: When the array is sorted in **decreasing** order, every pair (i < j) has A[i] > A[j], so every pair is an inversion. That gives the maximum possible count, n(n − 1)/2.

   An array sorted in increasing order has **zero** inversions, and an alternating arrangement has only some.

12. **Which of the following is not an in-place algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*  
   (a) Insertion sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Heap sort

   answer: c — Merge sort  
   explanation: An in-place algorithm sorts using only a constant amount of extra memory, O(1), by rearranging the elements inside the original array.

   Insertion sort, selection sort and heap sort are all in-place. Standard **merge sort** needs an extra array of size O(n) to merge the two sorted halves, so it is **not** in-place.

13. **Given a sequence S = {1, 2, 3, 8, 15, 10}, which of the following algorithms will be the fastest to sort this sequence in ascending order?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   (a) Bubble sort  
   (b) Merge sort  
   (c) Quick sort  
   (d) Heap sort

   answer: a — Bubble sort  
   explanation: The sequence is almost sorted; only 15 and 10 are out of order. **Bubble sort** with a "swapped" flag swaps them in the first pass and stops after a second pass with no swaps, so it takes about O(n) time with very little overhead. Merge sort and heap sort always take O(n log n), and quick sort can even become slow (O(n²)) on nearly sorted input with a bad pivot.

14. **Which of the following algorithm implementations is similar to that of an insertion sort?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   (a) Binary heap  
   (b) Quick sort  
   (c) Merge sort  
   (d) Radix sort

   answer: a — Binary heap  
   explanation: The book marks (b), but the standard answer is (a). Inserting a new element into a **binary heap** works like insertion sort: the new item is placed at the end and then moved step by step (using a temporary variable to swap) until it reaches its correct position. Quick sort and merge sort are divide-and-conquer sorts, and radix sort sorts digit by digit, so they do not work like insertion sort.

15. **Which of the following is not a stable sorting algorithm in its typical implementation?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
   (a) Heap Sort  
   (b) Quick Sort  
   (c) Merge sort  
   (d) Insertion sort

   answer: b — Quick Sort  
   explanation: A stable sort keeps equal items in the same relative order as in the input. Efficient, in-place implementations of **Quick Sort** are not stable, because partitioning swaps elements over long distances. Merge sort and insertion sort are stable. Note that **Heap Sort** is also not stable, so option (a) is also technically correct; the book's intended answer is Quick Sort.

16. **You have to sort 1 GB of data with only 100 MB of available main memory. Which sorting technique will be more appropriate?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
   (a) Heap sort  
   (b) Insertion sort  
   (c) Quick sort  
   (d) Merge sort

   answer: d — Merge sort  
   explanation: When the data does not fit in memory we need **external sorting**, which is based on merging. It works like this:

   - Divide the 1 GB of data into 10 chunks of 100 MB each.
   - Load each chunk into memory, sort it and write it back to disk (these are sorted *runs*).
   - Load the first few items of each of the 10 runs into memory.
   - Output the smallest item in memory to the disk, then load the next item from the run that item came from.
   - Repeat the previous step until every item has been written out.

   The last three steps are the merge step of **merge sort**. Heap sort, insertion sort and quick sort all need random access to the whole array in memory.

17. **Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the worst-case complexity of sorting n numbers using randomized quicksort?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*  
   (a) O(n)  
   (b) O(n²)  
   (c) O(n log n)  
   (d) O(n!)

   answer: b — O(n²)  
   explanation: The book marks (c), but O(n log n) is only the *expected* (average) time of randomized quicksort. The worst case does not change: if the random function happens to pick the smallest or largest element as the pivot every time, each partition removes only one element, giving n + (n-1) + ... + 1 comparisons = **O(n²)**.

18. **Quicksort can be categorized as:** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
   (a) Brute force technique  
   (b) Divide and conquer  
   (c) Greedy algorithm  
   (d) Dynamic programming

   answer: b — Divide and conquer  
   explanation: Quicksort is a **divide and conquer** algorithm: it picks a pivot, partitions the array into elements smaller and larger than the pivot, and then sorts the two parts recursively. No greedy choice or table of sub-results is used.

19. **The complexity of the bubble sort algorithm is:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n log n)

   answer: c — O(n²)  
   explanation: Bubble sort compares neighbouring elements in up to n-1 passes, each with up to n-1 comparisons, so its average and worst-case time is **O(n²)**. Only the optimized version on an already sorted list finishes in O(n).

20. **Which is the slowest algorithm?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) Bubble Sort  
   (b) Quicksort  
   (c) Heap sort  
   (d) None

   answer: a — Bubble Sort  
   explanation: Bubble sort is $O(n^2)$ on average and in the worst case, while quicksort and heap sort are $O(n \log n)$ on average.

   | Algorithm | Best | Average | Worst |
   |---|---|---|---|
   | Selection Sort | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ |
   | Bubble Sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ |
   | Insertion Sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ |
   | Quick Sort | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ |
   | Heap Sort | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ |
   | Merge Sort | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ |

## Searching Algorithms (11)

1. **The bisection method is used to:** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) Find the eigenvalue of a matrix  
   (b) Solve a system of linear equation  
   (c) find roots of non-linear equations  
   (d) Perform numerical integration

   answer: c — find roots of non-linear equations  
   explanation: The Bisection Method is a first numerical method used to find the root of a non-linear equation f(x)=0. It also called Binary Search method.

2. **What is the advantage of linear search over binary search?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) The array is ordered.  
   (b) Less number of comparison  
   (c) less time and space complexity  
   (d) Linear search can be used irrespective of whether the array is sorted or not

   answer: d — Linear search can be used irrespective of whether the array is sorted or not  
   explanation: Binary search only works on a **sorted** array, but linear search checks elements one by one, so it works on **any array, sorted or not**. Linear search does not need fewer comparisons and is not faster: it is O(n), while binary search is O(log n).

3. **Suppose you are searching student data using the student number as the key. Which of the following arrangements of the student data is suited for binary search?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
   (a) Student data are arranged in the positions indicated by the student number's hash values.  
   (b) Student data are arranged randomly irrespective of the student number.  
   (c) Student data are arranged in ascending order of student numbers.  
   (d) Student data are arranged in the order of the cell addresses of the student number's location.

   answer: c — Student data are arranged in ascending order of student numbers.  
   explanation: Binary search works only on **sorted** data. It repeatedly compares the key with the middle element and throws away the half that cannot contain it, until only one position is left. So the records must be in ascending (or descending) order of the key, the student number.

   Data placed by hash values suits hashing, not binary search, and randomly arranged data can only be searched linearly. If the same data is searched many times, it only has to be sorted once, and every search can then use binary search.

4. **The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(log* n)  
   (d) O(1)

   answer: b — O(log n)  
   explanation: In a sorted array, equal values sit together. If some value x appears more than n/2 times, it must occupy the middle position, so x = A[n/2] is the only candidate.

   Use **binary search** to find the first occurrence of x at index i (O(log n)), then check whether A[i + n/2] is also x (O(1)). So the whole test takes **O(log n)** comparisons.

   O(n) would be a simple linear count, which is not the minimum.

5. **The average-case time complexity of the binary search algorithm is** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 933]*  
   (a) O(n/2 log n)  
   (b) O(n log n)  
   (c) O(log n)  
   (d) O(1)

   answer: c — O(log n)  
   explanation: Binary search halves the search range at every step, so both its average-case and worst-case time complexity are **O(log n)**. The best case is O(1), when the middle element is the target on the first try. O(n log n) is the cost of efficient sorting, not searching.

6. **The binary search algorithm searches for a given item in a sorted list. If the number of items is 1 million, which of the following is closest to the maximum number of comparisons required to find the item?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) 15  
   (b) 20  
   (c) 25  
   (d) 30

   answer: b — 20  
   explanation: The worst case of binary search needs about $\log_2 n$ comparisons, because each comparison halves the list.

   Here n = 1,000,000, so $\log_2 1000000 = \frac{\log 1000000}{\log 2} = \frac{6}{0.301}$ ≈ 19.93, which is closest to **20**. (Check: $2^{20}$ = 1,048,576, just above one million.)

7. **The average number of key comparisons done in a successful sequential search in a list of length n is** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*  
   (a) log n  
   (b) (n+1)/2  
   (c) (n-1)/2  
   (d) n/2

   answer: b — (n+1)/2  
   explanation: In a successful sequential search the key is equally likely to be at position 1, 2, ..., n, needing 1, 2, ..., n comparisons. The average is (1 + 2 + ... + n) / n = [n(n+1)/2] / n = **(n+1)/2**.

8. **The time complexity of binary search is** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
   (a) constant  
   (b) quadratic  
   (c) exponent  
   (d) logarithmic

   answer: d — logarithmic  
   explanation: Binary search halves the search range at each step, so it needs at most about $\log_2 n$ steps. Its time complexity is **O(log n)**, which is logarithmic.

9. **When is linear search used?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
   (a) When the list has only a few elements  
   (b) When performing a single search in an unordered list  
   (c) Used all the time  
   (d) When the list has only a few elements and when performing a single search in an unordered list

   answer: d — When the list has only a few elements and when performing a single search in an unordered list  
   explanation: Linear search is practical when the list is small, and when you need just one search in an unordered list (sorting first would cost more than the search). For large lists it is slow (O(n)), so it is better to sort and use binary search or hashing. Both situations apply, so (d).

10. **The complexity of the binary search algorithm is** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n log n)

   answer: b — O(log n)  
   explanation: Binary search works on a sorted list and halves the search range at every step, so it needs at most about log₂ n comparisons: **O(log n)**. O(n) is linear search, and O(n²) / O(n log n) are typical of sorting algorithms.

11. **The complexity of the binary search algorithm is** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n log n)

   answer: b — O(log n)  
   explanation: Binary search compares the key with the middle element of a sorted array and then throws away half of the array each time. After k steps only n/2ᵏ elements are left, so at most about log₂ n steps are needed: **O(log n)**. (The same O(log n) holds for searching a balanced binary search tree; an unbalanced BST can degrade to O(n).)

## Dynamic Programming & Greedy (10)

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

7. **Which of the following is an example of the dynamic programming approach?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Fibonacci Series  
   (b) Tower of Hanoi  
   (c) Dijkstra Shortest Path  
   (d) None of the above

   answer: a — Fibonacci Series  
   explanation: Computing the **Fibonacci series** has overlapping subproblems (fib(n − 1) and fib(n − 2) reuse the same smaller values), so storing those results (memoization or a table) is a classic dynamic programming example. Tower of Hanoi is plain recursion / divide and conquer, and Dijkstra's algorithm is a greedy algorithm.

8. **Which of the following techniques is popular for data compression?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   (a) Alpha Beta pruning  
   (b) Checksum  
   (c) Huffman coding  
   (d) Red Black Tree

   answer: c — Huffman coding  
   explanation: **Huffman coding** is a greedy algorithm that gives short codes to frequent characters and long codes to rare ones, so it reduces the size of data (lossless compression). Alpha-beta pruning is a game-search technique, a checksum detects errors, and a red-black tree is a balanced BST.

9. **What is the time complexity of Huffman coding?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(n (log n)²)  
   (d) O(n²)

   answer: b — O(n log n)  
   explanation: Huffman coding is a greedy algorithm that keeps the characters in a min-heap (priority queue). It does n - 1 merge steps, and each step does heap operations costing O(log n). So the total time is **O(n log n)**.

10. **An algorithm which uses previous steps' results for its calculation is** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   (a) Brute force  
   (b) Divide and conquer  
   (c) Dynamic programming  
   (d) All the above

   answer: c — Dynamic programming  
   explanation: **Dynamic programming** solves a complex problem by breaking it into simpler overlapping subproblems, solving each subproblem only once and storing its result (in an array, map, etc.) so later steps can reuse it. Brute force tries every possibility without reusing results, and divide and conquer solves independent subproblems without storing them.

## Graph Algorithms (10)

1. **A Hamiltonian Cycle must visit:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) all edges once  
   (b) some vertices  
   (c) only leaves  
   (d) All vertices once

   answer: d — All vertices once  
   explanation: A Hamiltonian cycle passes through every vertex of the graph exactly once and returns to the start. The circuit that uses every edge exactly once is the Eulerian one.

2. **In which of the following graphs can we apply topological sort?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Undirected cyclic graph  
   (b) Directed cyclic graph  
   (c) Undirected acyclic graph  
   (d) Directed acyclic graph

   answer: d — Directed acyclic graph  
   explanation: A **topological sort** lists the vertices so that for every edge u → v, u comes before v. This is only possible in a **Directed Acyclic Graph (DAG)**.

   If the graph has a cycle, no vertex in the cycle can come first, so no such order exists. In an undirected graph, edges have no direction, so "u before v" has no meaning.

3. **Which of the following data structures is more suitable for graph representation in the Floyd-Warshall algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   (a) Adjacency Matrix  
   (b) Adjacency List  
   (c) Incidence Matrix  
   (d) Incidence List

   answer: a — Adjacency Matrix  
   explanation: Floyd-Warshall repeatedly updates `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])` for every pair (i, j). It needs O(1) access to the weight between any two vertices, which is exactly what an **adjacency matrix** gives.

   **Some important notes about the Floyd-Warshall algorithm**

   - It was published by Robert Floyd in 1962; Stephen Warshall published the same idea in 1962 for finding the transitive closure of a graph.
   - It follows the **dynamic programming** approach, because the all-pairs shortest paths are computed bottom-up.
   - It is used to solve the **all-pairs shortest path** problem and runs in O(V³) time.
   - An adjacency matrix is built from the graph first, and then all-pairs shortest paths are computed on it.

4. **In the following undirected graph, determine the cost of the shortest path between node 1 and node 4.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*
   ```text
   (3)-----2-----(1)

    |             |
   -7             3

    |             |
   (4)-----1-----(2)
   ```

   (a) 0  
   (b) 4  
   (c) -5  
   (d) -∞

   answer: d — -∞  
   explanation: The graph is undirected and has a **negative edge**: 3–4 with weight −7. In an undirected graph each edge can be used in both directions, so going 3 → 4 → 3 → 4 … adds −14 for every round trip. There is also a negative cycle 1 → 3 → 4 → 2 → 1 with cost 2 + (−7) + 1 + 3 = −1.

   A path from 1 to 4 can loop around such a negative cycle as many times as it likes, making its cost smaller every time. The cost has no lower limit, so the shortest path cost is **−∞**.

   (Without looping, the simple path 1 → 3 → 4 costs 2 + (−7) = −5, which is why option (c) is tempting.)

5. **To implement Dijkstra's shortest path algorithm on an unweighted graph so that it runs in linear time, the data structure to be used is:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*  
   (a) Queue  
   (b) Stack  
   (c) Heap  
   (d) B-Tree

   answer: a — Queue  
   explanation: On an unweighted graph (or one where every edge has the same weight), Dijkstra's algorithm reduces to **Breadth-First Search (BFS)**. BFS visits vertices in order of their distance from the source using a simple **queue**, and runs in linear time O(V + E).

   A heap (priority queue) is needed only for weighted graphs and adds a log factor. A stack would give DFS, which does not find shortest paths.

6. **In the following graph, determine the cost of the shortest path between node 1 and node 4.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958]*
   ```
   (3)-----2-----(1)

    |             |
   -7             3

    |             |
   (4)-----1-----(2)
   ```

   (a) 0  
   (b) 4  
   (c) -5  
   (d) -∞

   answer: d — -∞  
   explanation: The graph is **undirected** and the edge 3–4 has a **negative** weight (−7).

   In an undirected graph a negative edge can be used in both directions, so it forms a negative cycle: 3 → 4 → 3 costs −7 + (−7) = −14. A walk from 1 to 4 can go around 3–4–3 again and again, and every round lowers the cost by 14. The cost can be made as small as we like, so the shortest path cost is **−∞** (Dijkstra and Bellman-Ford cannot give a finite answer).

   Note: the cheapest *simple* path (no repeated vertices) is 1 → 3 → 4 = 2 − 7 = −5, which is the tempting option (c).

7. **Which algorithm will be the most efficient to find out the shortest path?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   (a) Breadth First Search  
   (b) Depth First Search  
   (c) Dijkstra's algorithm  
   (d) Floyd-Warshall algorithm

   answer: c — Dijkstra's algorithm  
   explanation: For the single-source shortest path in a weighted graph (non-negative weights), **Dijkstra's algorithm** is the efficient choice: O((V+E) log V) with a min-heap. BFS works only for unweighted graphs, DFS does not find shortest paths, and Floyd-Warshall finds all-pairs shortest paths in O(V³), which is slower.

8. **Which of the following techniques/algorithms cannot be used to detect cycles in an undirected and unweighted graph? (A cycle in a graph is a path whose starting and ending vertex are the same.)** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977]*  
   (a) Disjoint Set Data Structure  
   (b) Breadth First Search  
   (c) Depth First Search  
   (d) Floyd-Warshall algorithm

   answer: d — Floyd-Warshall algorithm  
   explanation: Floyd–Warshall is an all-pairs shortest path algorithm for weighted graphs. It can only reveal negative-weight cycles, so it is not a technique for finding ordinary cycles in an unweighted undirected graph.

   The other three all work: Union-Find (disjoint set) finds an edge whose two ends are already in the same set, and BFS/DFS find a visited vertex that is not the parent of the current vertex.

9. **In the following graph, determine the cost of the shortest path between node 1 and node 4.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*
   ```text
   (3)-----2-----(1)

    |             |
   -7             3

    |             |
   (4)-----1-----(2)
   ```

   (a) 0  
   (b) 4  
   (c) -5  
   (d) -∞

   answer: d — -∞  
   explanation: The edge between nodes 3 and 4 has weight −7. In an undirected graph an edge can be used in both directions, so going 3 → 4 → 3 costs −14, a negative cycle. A path from 1 to 4 can repeat this loop as many times as it likes, making the cost smaller each time, so the shortest path cost is −∞.

   (The simple path 1 → 3 → 4 costs 2 + (−7) = −5, which is why (c) is tempting, but it is not the minimum.)

10. **Which of the following techniques/algorithms cannot be used to detect cycles in an undirected and unweighted graph? (A cycle in a graph is a path whose starting and ending vertex is the same.)** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   (a) Disjoint Set Data Structure  
   (b) Breadth First Search  
   (c) Depth First Search  
   (d) Floyd-Warshall algorithm

   answer: d — Floyd-Warshall algorithm  
   explanation: **Floyd–Warshall** is an all-pairs shortest path algorithm for weighted graphs (it can find negative cycles in directed graphs), not a cycle detector for undirected, unweighted graphs. Cycles in an undirected graph are found with **DFS** or **BFS** (reaching an already-visited vertex that is not the parent) or with a **disjoint set (union-find)**, where an edge whose two ends are already in the same set closes a cycle.

## Algorithm Fundamentals & Definition (9)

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

5. **Which of the following algorithms cannot be designed without recursion?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) Fibonacci series  
   (b) Tower of Hanoi  
   (c) None  
   (d) Both

   answer: c — None  
   explanation: **None** of them needs recursion. Any recursive algorithm can be rewritten as an iterative one, if necessary by using an explicit stack in place of the call stack. Fibonacci is easily done with a simple loop, and Tower of Hanoi also has well-known iterative solutions.

6. **_______ is natural language statements that look like programming code.** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   (a) Source code  
   (b) Object code  
   (c) Pseudo code  
   (d) IPO chart

   answer: c — Pseudo code  
   explanation: **Pseudocode** describes an algorithm in plain English-like statements that look like code (IF, WHILE, etc.) but follow no strict syntax. Source code is real code in a language, object code is compiled machine code, and an IPO chart lists Input-Process-Output.

7. **The step-by-step instructions that solve a problem are called:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) An algorithm  
   (b) A list  
   (c) A plan  
   (d) None of the above

   answer: a — An algorithm  
   explanation: An **algorithm** is a finite, well-defined sequence of steps that solves a problem. A program is an algorithm written in a programming language.

8. **An algorithm that calls itself directly or indirectly is known as** *[ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   (a) sub algorithm  
   (b) Recursion  
   (c) Polish notation  
   (d) Traversal algorithm

   answer: b — Recursion  
   explanation: **Recursion** is when a function or algorithm is defined in terms of itself, calling itself directly (A calls A) or indirectly (A calls B, B calls A). Factorial and Tower of Hanoi are common examples. Polish notation is a way of writing expressions.

9. **The step-by-step instructions that solve a problem are called:** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   (a) An algorithm  
   (b) A list  
   (c) A plan  
   (d) None of them

   answer: a — An algorithm  
   explanation: An **algorithm** is a finite, unambiguous, step-by-step set of instructions for solving a problem. Algorithms can perform calculation, data processing and automated reasoning tasks.

## Complexity & Analysis (6)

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

5. **Two main measures for the efficiency of an algorithm are** *[ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   (a) processor and memory  
   (b) Complexity and Capacity  
   (c) Time and space  
   (d) Data and space

   answer: c — Time and space  
   explanation: An algorithm's efficiency is measured by **time complexity** (how long it takes as the input size n grows) and **space complexity** (how much memory it needs). Both are usually written in Big O notation, which drops coefficients and lower-order terms, e.g. 5n³ + 3n = O(n³).

   - **O(1) constant:** accessing an array element, push/pop on a stack.
   - **O(log n) logarithmic:** binary search (halves the range each step).
   - **O(n) linear:** linear search, finding the minimum of an array.
   - **O(n²) quadratic:** bubble sort, selection sort, insertion sort.

6. **K iterations of the Newton-Raphson method for finding the square root of a number increase the accuracy (in number of correct digits) by a factor of:** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) K  
   (b) 2^K  
   (c) 3K  
   (d) 4K

   answer: b — 2^K  
   explanation: The Newton-Raphson method has **quadratic convergence**: each iteration roughly **doubles** the number of correct digits. After one iteration the correct digits become about 2 times, after two iterations about $2 \times 2 = 2^2$ times, and after K iterations about $2^K$ times. So the accuracy grows as $2^K$.

## NP-Completeness & Computability (1)

1. **Travelling Salesperson Problem is an example of-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Polynomial-time  
   (b) NP-Complete  
   (c) NP  
   (d) NP-Hard

   answer: b — NP-Complete  
   explanation: The decision version of the Travelling Salesperson Problem ("is there a tour of length ≤ k?") is a classic **NP-Complete** problem: it is in NP and every NP problem reduces to it. (The optimisation version, finding the shortest tour, is NP-Hard.) No polynomial-time algorithm is known for it.
