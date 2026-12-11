<!-- TOC START -->
**Table of Contents** — 7 subtopics · 112 questions

- [Sorting Algorithms (30)](#sorting-algorithms-30)
- [Graph Algorithms (26)](#graph-algorithms-26)
- [Searching Algorithms (22)](#searching-algorithms-22)
- [Dynamic Programming & Greedy (15)](#dynamic-programming--greedy-15)
- [Algorithm Design Paradigms (9)](#algorithm-design-paradigms-9)
  - [Algorithm Design Paradigms (5)](#algorithm-design-paradigms-5)
  - [Algorithm Fundamentals & Definition (4)](#algorithm-fundamentals--definition-4)
- [Complexity & Analysis (9)](#complexity--analysis-9)
- [NP-Completeness & Computability (1)](#np-completeness--computability-1)

<!-- TOC END -->

---

## Sorting Algorithms (30)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are its average-case and worst-case time complexities?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 877]*  
   (a) O(n log n), O(n)  
   (b) O(n log n), O(n²)  
   (c) O(n log n), O(n³)  
   (d) O(nlogn), O(2n)

   answer: b — O(n log n), O(n²)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) O(n log n), O(n²).** A random pivot makes a bad split unlikely, so the *expected* time is O(n log n), but a very unlucky run of pivots can still give O(n²).

   **Randomized quicksort** is normal quicksort with one change: the *pivot* (the element used to split the array) is picked at random. Quicksort's speed depends on how evenly the pivot splits the array. An even split gives about log n levels of recursion, each costing O(n) work, so O(n log n). If the pivot is always the smallest or largest element, one side is empty and the other has n − 1 elements. That gives n levels and O(n²) work. Random choice makes this very unlikely for **any** input, but it does not make it impossible. So the worst-case bound stays O(n²).

   **Why the other options are wrong**

   - (a) O(n) worst case is impossible: a comparison sort needs at least about n log n comparisons, and the worst case cannot be better than the average.
   - (c) O(n³) is too high; even the worst split costs only n + (n−1) + … + 1 = O(n²).
   - (d) O(2n) is just O(n), which is wrong for the same reason as (a).

   **Remember for the exam**

   | Quicksort version | Best | Average / Expected | Worst |
   |---|---|---|---|
   | Normal (first/last element pivot) | O(n log n) | O(n log n) | O(n²) on sorted or reverse-sorted input |
   | Randomized pivot | O(n log n) | O(n log n) expected | O(n²) (very unlikely) |
   | Median-of-medians pivot | O(n log n) | O(n log n) | O(n log n) |

   - Quicksort is in-place, not stable, and uses O(log n) stack space on average.
   - Recurrence for the worst case: T(n) = T(n−1) + O(n).

   </details>

2. **Which of the following correctly describes the Bubble Sort algorithm?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) It repeatedly selects the smallest element and swaps it with the first unsorted element.  
   (b) It divides the list into halves recursively and merges sorted halves  
   (c) It repeatedly compares adjacent elements and swaps them if out of order.  
   (d) It inserts each element into its correct position in the sorted part of the array.

   answer: c — It repeatedly compares adjacent elements and swaps them if out of order.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) It repeatedly compares adjacent elements and swaps them if out of order.** That is exactly how Bubble Sort works.

   Bubble Sort walks through the array from left to right. At each step it looks at two **adjacent** (side-by-side) elements. If the left one is bigger, it swaps them. After the first full pass, the largest element has "bubbled up" to the last position. After the second pass, the second-largest is in place, and so on. An optimized version stops early when a whole pass makes no swap, because then the array is already sorted.

   **Why the other options are wrong**

   - (a) Finding the smallest element and swapping it to the front is **Selection Sort**.
   - (b) Splitting into halves recursively and merging is **Merge Sort**.
   - (d) Inserting each element into the sorted part on its left is **Insertion Sort**.

   **Remember for the exam**

   | Sort | One-line idea | Best | Worst | Stable? |
   |---|---|---|---|---|
   | Bubble | swap adjacent pairs, largest bubbles to the end | O(n) (with early exit) | O(n²) | Yes |
   | Selection | pick the minimum, put it in front | O(n²) | O(n²) | No |
   | Insertion | insert next item into the sorted left part | O(n) | O(n²) | Yes |
   | Merge | split in half, sort, merge | O(n log n) | O(n log n) | Yes |

   - All three simple sorts (Bubble, Selection, Insertion) are in-place with O(1) extra space.

   </details>

3. **How many swaps are required in bubble sort when N elements are sorted in reverse order?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) N(N-1)/2  
   (b) N²/2  
   (c) N(N-1)  
   (d) N

   answer: a — N(N-1)/2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) N(N−1)/2.** A reverse-sorted array is Bubble Sort's worst case: every pair of elements is in the wrong order, and each swap fixes exactly one such pair.

   An **inversion** is a pair of positions (i, j) with i < j but A[i] > A[j], that is, a bigger value sitting before a smaller one. Bubble Sort only swaps *adjacent* elements, and one adjacent swap removes exactly one inversion. So the number of swaps Bubble Sort makes equals the number of inversions in the input.

   In a reverse-sorted array every pair is an inversion. The number of pairs among N elements is:

   $(N-1) + (N-2) + \dots + 1 = \frac{N(N-1)}{2}$

   Example: [4, 3, 2, 1] → pass 1 makes 3 swaps, pass 2 makes 2, pass 3 makes 1. Total = 6 = 4 × 3 / 2.

   **Why the other options are wrong**

   - (b) N²/2 is close, but not exact; for N = 4 it gives 8, not 6.
   - (c) N(N−1) is double the true count; it counts every pair twice.
   - (d) N swaps is far too few; that is roughly the number of swaps Selection Sort needs.

   **Remember for the exam**

   - Bubble Sort swaps = number of inversions; maximum inversions = N(N−1)/2 (reverse order), minimum = 0 (sorted).
   - Bubble Sort comparisons (no early exit) = N(N−1)/2 for any input.
   - Insertion Sort shifts = number of inversions, too.
   - Selection Sort makes at most N − 1 swaps, the fewest of the simple sorts.

   </details>

4. **In the worst case, the number of comparisons in the Insertion sort algorithm is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) n(n + 1)  
   (b) n loge n  
   (c) n(n - 1) / 2  
   (d) n(n - 1) / 4

   answer: c — n(n - 1) / 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) n(n − 1)/2.** In the worst case (a reverse-sorted array) each new element is compared with every element already in the sorted part.

   **Insertion Sort** keeps a sorted part on the left. In each pass it takes the next element (the *key*) and moves it left, past every larger element, until it reaches its right place.

   ![Insertion sort on the array 23, 1, 10, 5, 2: in each pass the next element is inserted into the sorted part on its left](images/algorithm-insertion-sort-passes.png)
   *Figure: Insertion sort passes. Source: GeeksforGeeks.*

   When the array is in reverse order, every key is smaller than everything to its left. So:

   - pass 1 compares the 2nd element with 1 element,
   - pass 2 compares the 3rd element with 2 elements,
   - …
   - the last pass compares the n-th element with n − 1 elements.

   Total = 1 + 2 + … + (n − 1) = **n(n − 1)/2**, which is O(n²).

   **Why the other options are wrong**

   - (a) n(n + 1) is more than double the real count.
   - (b) n logₑ n is the order of good sorts like Merge Sort, not Insertion Sort's worst case.
   - (d) n(n − 1)/4 is the **average** number of comparisons/shifts for random input, not the worst case.

   **Remember for the exam**

   | Case | Input | Comparisons | Time |
   |---|---|---|---|
   | Best | already sorted | n − 1 | O(n) |
   | Average | random | about n²/4 | O(n²) |
   | Worst | reverse sorted | n(n − 1)/2 | O(n²) |

   - Insertion Sort is stable, in-place, *adaptive* (faster on nearly sorted data) and *online* (can sort items as they arrive).

   </details>

5. **Which sorting algorithm below is not comparison based?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) Merge sort  
   (b) Heap sort  
   (c) Counting sort  
   (d) Quick sort

   answer: c — Counting sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Counting sort.** Counting sort never compares two elements; it counts how many times each value occurs.

   A **comparison-based sort** decides the order only by asking "is a < b?". Counting sort works differently. It creates a count array with one slot for every possible value from 0 to k. It walks through the input once and adds 1 to the slot of each value. Then it uses running totals (prefix sums) of the counts to place every element directly in its final position. Its time is O(n + k), where k is the range of values. This beats the O(n log n) limit, but only when k is not too large and the keys are integers (or can be mapped to integers).

   **Why the other options are wrong**

   - (a) Merge sort compares elements from the two halves while merging.
   - (b) Heap sort compares parents with children to keep the heap order.
   - (d) Quick sort compares every element with the pivot during partition.

   **Remember for the exam**

   | Non-comparison sort | Time | Works by |
   |---|---|---|
   | Counting sort | O(n + k) | counting each value |
   | Radix sort | O(d × (n + b)) | sorting digit by digit (uses a stable sort such as counting sort) |
   | Bucket sort | O(n) average | spreading values into buckets |

   - Any comparison sort needs **Ω(n log n)** comparisons in the worst case.
   - Counting sort is stable and needs O(n + k) extra space.

   </details>

6. **Which sorting algorithm guarantees O(n log n) time complexity in the worst case?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Quick Sort  
   (b) Bubble Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Merge Sort.** Merge Sort always splits the array exactly in half, so it takes O(n log n) time in the best, average and worst case.

   Merge Sort uses **divide and conquer**: break the problem into smaller parts, solve them, and combine the answers. It splits the array into two halves, sorts each half recursively, and then merges the two sorted halves in O(n) time. Because the split is always in the middle, there are only about log₂ n levels, and each level does O(n) merging work. The split never depends on the values, so no input can make it slower. Its recurrence is T(n) = 2T(n/2) + O(n) = O(n log n).

   **Why the other options are wrong**

   - (a) Quick Sort is O(n log n) on average, but falls to O(n²) when the pivot keeps giving very uneven splits.
   - (b) Bubble Sort is O(n²) in the worst case.
   - (d) Insertion Sort is O(n²) in the worst case (reverse-sorted input).

   **Remember for the exam**

   | Sort | Best | Average | Worst | Extra space |
   |---|---|---|---|---|
   | Merge | n log n | n log n | n log n | O(n) |
   | Heap | n log n | n log n | n log n | O(1) |
   | Quick | n log n | n log n | n² | O(log n) |
   | Bubble / Insertion | n | n² | n² | O(1) |
   | Selection | n² | n² | n² | O(1) |

   - Both **Merge Sort and Heap Sort** guarantee O(n log n); Merge Sort is stable, Heap Sort is in-place.

   </details>

7. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 901]*  
   (a) Insertion sort  
   (b) Quick sort  
   (c) Heap sort  
   (d) Merge sort

   answer: d — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Merge sort.** Merge sort only needs to walk a list from start to end, which is exactly what a linked list does well, and it still runs in O(n log n).

   A **linked list** stores items in nodes joined by pointers. You cannot jump straight to the i-th node; reaching it means walking from the head, which costs O(n). This is called the lack of **random access**.

   Merge sort fits linked lists well:

   - **Split:** find the middle with a slow pointer and a fast pointer, then cut the list in two.
   - **Sort:** sort each half recursively.
   - **Merge:** join the two sorted halves by changing `next` pointers only. No extra array is needed.

   All of this uses sequential access, so the total time is O(n log n) in every case.

   **Why the other options are wrong**

   - (a) Insertion sort works on a linked list, but its time is O(n²) for random data.
   - (b) Quick sort's partition and pivot choice rely on fast index access; on a list it is awkward and still has an O(n²) worst case.
   - (c) Heap sort needs to jump to the child at index 2i + 1, which costs O(n) per jump on a list, so it becomes very slow.

   **Remember for the exam**

   - Best sort for a **linked list** → Merge sort. Best general sort for an **array** in practice → Quick sort.
   - Merge sort on a linked list needs no auxiliary array; only the recursion stack, O(log n).
   - Merge sort is also the choice for **external sorting** (data bigger than RAM).
   - Finding the middle node: slow pointer moves 1 step, fast pointer moves 2 steps.

   </details>

8. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?[ একটি র‍্যান্ডম লিঙ্কড লিস্টকে সর্বনিম্ন টাইম কমপ্লেক্সিটিতে সর্ট (Sort) করার জন্য নিচের কোন অ্যালগরিদমটি ব্যবহার করা যায়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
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

9. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity? [ র‍্যান্ডম লিঙ্কড লিস্ট সর্ট করার জন্য সবচেয়ে কম টাইম কমপ্লেক্সিটির অ্যালগরিদম কোনটি? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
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

10. **What is the complexity of Merge sort?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) O(n² log n)  
   (b) O(n log n)  
   (c) O(n²)  
   (d) O(n)

   answer: b — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) O(n log n).** Merge sort takes O(n log n) time in the best, average and worst case.

   Merge sort is a **divide and conquer** algorithm. It cuts the array into two halves, sorts each half, and merges the two sorted halves. Think of it as a tree of calls:

   - Each level of the tree merges a total of n elements, which costs O(n).
   - Each level halves the size, so there are about log₂ n levels.
   - Total work = O(n) × log n = **O(n log n)**.

   The same result comes from the recurrence T(n) = 2T(n/2) + cn. The halves are always equal in size, whatever the data looks like, so the time never changes from case to case.

   **Why the other options are wrong**

   - (a) O(n² log n) is far more work than merge sort ever does.
   - (c) O(n²) is the time of Bubble, Selection and Insertion sort (and Quick sort's worst case).
   - (d) O(n) is impossible for any comparison sort; they all need at least about n log n comparisons.

   **Remember for the exam**

   - Merge sort: time O(n log n) in all cases, extra space **O(n)** for arrays, **stable**, **not in-place**.
   - Recurrence: T(n) = 2T(n/2) + O(n) → O(n log n) (Master theorem, case 2).
   - Binary search recurrence: T(n) = T(n/2) + O(1) → O(log n).
   - Quick sort worst case recurrence: T(n) = T(n−1) + O(n) → O(n²).

   </details>

11. **Which of the following sort algorithms has execution time that is least dependent on initial ordering of the input?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Merge Sort  
   (b) Insertion Sort  
   (c) Selection Sort  
   (d) Quick Sort

   answer: c — Selection Sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer (as printed): (c) Selection Sort.** Selection Sort does the same number of comparisons, n(n−1)/2, whatever the starting order of the input. So its running time hardly changes between sorted, reversed and random data.

   How much an algorithm's time changes with the starting order is called its *sensitivity to input order*. In every pass, Selection Sort scans the **whole** unsorted part to find the smallest element and swaps it to the front. The scan can never stop early, even when the array is already sorted, because the algorithm has no way to "notice" that. Sedgewick's *Algorithms* (Princeton) gives its cost as about n²/2 compares and n exchanges for an array of length n. Only the number of useful swaps can change, and it is never more than n − 1.

   **The dispute.** Merge Sort is also order-insensitive in growth rate: it is O(n log n) for every input, and the ISRO CS 2020 answer key gives **Merge Sort** for this same question. Merge Sort's exact number of comparisons still changes a little with the input (a merge stops early when one half runs out), while Selection Sort's comparison count does not change at all. Both answers are defended; this bank keeps the printed key. If you meet the ISRO version of the question, expect Merge Sort as the official answer.

   **Why the other options are wrong**

   - (a) Merge Sort — order-insensitive in growth rate too (see the dispute above), but its comparison count is not fixed.
   - (b) Insertion Sort — O(n) on sorted input but O(n²) on reverse-sorted input, so it depends heavily on the order.
   - (d) Quick Sort — O(n log n) on random input but O(n²) on sorted input when the first or last element is the pivot.

   **Remember for the exam**

   | Sort | Depends on input order? | Best → Worst |
   |---|---|---|
   | Selection | No (same compares every time) | n² → n² |
   | Merge | No (growth rate) | n log n → n log n |
   | Heap | No (practically) | n log n → n log n |
   | Insertion | Yes | n → n² |
   | Bubble (early exit) | Yes | n → n² |
   | Quick | Yes | n log n → n² |

   - "Adaptive" sort = faster on nearly sorted input (Insertion, Bubble).
   - Selection Sort makes the fewest swaps (at most n − 1), so it suits cases where writing to memory is costly.

   </details>

12. **Which of the following sorting algorithms is a divide and conquer algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   a) merge sort  
   b) Bubble sort  
   c) Insertion sort  
   d) Counting sort

   answer: a — merge sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) merge sort.** Merge sort is the classic divide and conquer sort: it splits the array in half, sorts each half recursively, and merges the results.

   **Divide and conquer** solves a problem in three steps:

   - **Divide:** break the problem into smaller sub-problems of the same type.
   - **Conquer:** solve each sub-problem recursively (a tiny one is solved directly).
   - **Combine:** join the sub-answers into the final answer.

   In merge sort, *divide* = cut the array in the middle, *conquer* = sort each half recursively, and *combine* = merge the two sorted halves.

   ![Merge sort on 70, 20, 30, 50, 60, 10, 40: the array is divided down to single elements, then merged back into sorted order](images/algorithm-divide-and-conquer-merge-sort-working.webp)
   *Figure: Working of divide and conquer in merge sort. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (b) Bubble sort just loops over the array swapping neighbours; nothing is divided.
   - (c) Insertion sort grows a sorted part one element at a time; nothing is divided.
   - (d) Counting sort counts value frequencies; it is a non-comparison sort, not divide and conquer.

   **Remember for the exam**

   | Technique | Classic examples |
   |---|---|
   | Divide and conquer | Merge sort, Quick sort, Binary search, Strassen's matrix multiplication, Karatsuba |
   | Greedy | Huffman coding, Prim, Kruskal, Dijkstra, fractional knapsack |
   | Dynamic programming | 0/1 knapsack, LCS, Floyd–Warshall, matrix chain multiplication |

   - Merge sort: easy divide, hard combine. Quick sort: hard divide (partition), no combine step.

   </details>

13. **If we have a very small amount of additional memory, but a large number of items to sort, which of the following sorting algorithm should we use?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (ক) Merge sort  
   (খ) Heap sort  
   (গ) Bubble sort  
   (ঘ) Bogo sort

   answer: খ — Heap sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Heap sort.** Heap sort sorts inside the original array using only O(1) extra memory, and it still runs in O(n log n) for a large number of items.

   An algorithm that needs only a constant amount of extra memory is called **in-place**. Heap sort is in-place. It first turns the array itself into a **max-heap** (a complete binary tree stored in the array, where every parent is at least as large as its children). The largest item is then at index 0. It swaps that item with the last item, shrinks the heap by one, and repairs the heap with a *heapify* step (O(log n)). Repeating this n times sorts the array. Total time is O(n log n) in every case, and no second array is ever created.

   **Why the other options are wrong**

   - (ক) Merge sort is fast, but it needs an extra array of size n (O(n) memory) to merge.
   - (গ) Bubble sort uses little memory, but O(n²) time is far too slow for a large number of items.
   - (ঘ) Bogo sort shuffles randomly until the data happens to be sorted; it is a joke algorithm with expected time O(n × n!).

   **Remember for the exam**

   | Need | Best choice |
   |---|---|
   | Little extra memory + guaranteed O(n log n) | Heap sort |
   | Stable + guaranteed O(n log n) | Merge sort |
   | Fastest in practice on arrays | Quick sort |
   | Data bigger than RAM (external sorting) | Merge sort |
   | Linked list | Merge sort |
   | Very small or nearly sorted data | Insertion sort |
   | Fewest swaps (writes) | Selection sort |

   - Heap sort: in-place, not stable, building the heap takes O(n).

   </details>

14. **Which is correct characteristic of Selection Sort?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Time complexity O(n)  
   b) Not Comparison-based sorting algorithm  
   c) Time complexity O(n²)  
   d) It is not in place sort

   answer: c — Time complexity O(n²)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Time complexity O(n²).** Selection Sort always scans the whole unsorted part to find the minimum, so it does n(n−1)/2 comparisons for every input.

   **Selection Sort** divides the array into a sorted part (left) and an unsorted part (right). In each pass it finds the smallest element in the unsorted part and swaps it into the first unsorted position. Finding the minimum needs n − 1 comparisons in the first pass, n − 2 in the second, and so on:

   $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2} = O(n^2)$

   It never stops early, even if the array is already sorted. So best, average and worst case are all O(n²).

   **Why the other options are wrong**

   - a) O(n) is wrong; even on sorted input it still does all the comparisons.
   - b) It **is** comparison-based: it finds the minimum by comparing elements.
   - d) It **is** in-place: it only swaps inside the array and needs O(1) extra memory.

   **Remember for the exam**

   - Selection Sort: O(n²) in all cases, in-place, **not stable**, comparison-based.
   - It makes at most **n − 1 swaps**, the fewest of the simple sorts, so it is good when writing to memory is costly.
   - Number of passes = n − 1.
   - Not stable because a long-distance swap can jump an element over an equal one, e.g. [4a, 4b, 1] → [1, 4b, 4a].

   </details>

15. **Which is correct for Merge sort–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Time complexity, O(n²)  
   b) Time complexity, O (n log n)  
   c) Time complexity, O (log n)  
   d) Not stable sort

   answer: b — Time complexity, O (n log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Time complexity, O(n log n).** Merge sort always splits the array in half and merges in linear time, giving O(n log n) in every case.

   Merge sort is a divide and conquer sort. It cuts the array into two equal halves, sorts each half recursively, and then **merges** them: it compares the front items of the two sorted halves and copies the smaller one into a new array, again and again. Merging n items costs O(n), and halving gives about log₂ n levels, so the total is O(n log n).

   Merge sort is also **stable**. A stable sort keeps equal items in their original order. When the two front items are equal, merge sort takes the one from the left half first, so equal items never swap places.

   **Why the other options are wrong**

   - a) O(n²) is the time of Bubble, Selection and Insertion sort, not merge sort.
   - c) O(log n) is the time of binary search; no comparison sort can be that fast.
   - d) "Not stable" is false; standard merge sort is stable.

   **Remember for the exam**

   | Property | Merge sort |
   |---|---|
   | Time (best / avg / worst) | O(n log n) / O(n log n) / O(n log n) |
   | Extra space | O(n) for arrays |
   | Stable? | Yes |
   | In-place? | No |
   | Technique | Divide and conquer |
   | Best used for | Linked lists, external sorting (data larger than RAM) |

   - Stable sorts: Bubble, Insertion, Merge, Counting, Radix. Unstable: Selection, Quick, Heap.

   </details>

16. **An inversion in an array A[] is a pair (A[i], A[j]) such that A[i]>A[j] and i<j. An array will have maximum number of inversions if it is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*  
   a. Sorted in increasing order  
   b. Sorted in decreasing order  
   c. Sorted in alternate fashion  
   d. Both A and B

   answer: b — Sorted in decreasing order  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Sorted in decreasing order.** In a decreasing array every earlier element is bigger than every later one, so every pair is an inversion.

   An **inversion** is a pair (A[i], A[j]) with i < j but A[i] > A[j]. It measures how far an array is from being sorted in increasing order.

   Take [5, 4, 3, 2, 1]. The 5 forms an inversion with the 4 items after it, the 4 with 3 items, and so on. Total = 4 + 3 + 2 + 1 = 10. In general, every one of the n(n−1)/2 pairs is an inversion, which is the largest possible number.

   **Why the other options are wrong**

   - a. Sorted in increasing order has **0** inversions, the minimum.
   - c. An alternating order (e.g. 2, 1, 4, 3) has only some pairs out of order, so fewer than the maximum.
   - d. "Both A and B" is wrong because increasing order gives the minimum, not the maximum.

   **Remember for the exam**

   | Array | Inversions |
   |---|---|
   | Increasing (sorted) | 0 (minimum) |
   | Decreasing (reverse sorted) | n(n − 1)/2 (maximum) |
   | Random | about n(n − 1)/4 on average |

   - Bubble Sort swaps = Insertion Sort shifts = number of inversions.
   - Inversions can be counted in O(n log n) with a modified merge sort.
   - Example: [2, 4, 1, 3, 5] has 3 inversions: (2,1), (4,1), (4,3).

   </details>

17. **Which of the following is not an in-place algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*  
   a. Insertion sort  
   b. Selection sort  
   c. Merge sort  
   d. Heap sort

   answer: c — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Merge sort.** Standard merge sort copies elements into a temporary array of size n while merging, so it needs O(n) extra memory and is not in-place.

   An **in-place algorithm** transforms its input using only a small, constant amount of extra memory, O(1) (some definitions also allow O(log n) for a recursion stack). It works by swapping or shifting elements inside the same array.

   - Insertion sort shifts elements inside the array and uses one temporary variable.
   - Selection sort only swaps elements inside the array.
   - Heap sort builds the heap inside the array itself and swaps the root to the end.
   - Merge sort must merge two sorted halves; to do this in linear time it writes the merged result into a **separate auxiliary array** of size n, then copies it back. That extra O(n) space makes it not in-place.

   **Why the other options are wrong**

   - a. Insertion sort: in-place, O(1) extra space.
   - b. Selection sort: in-place, O(1) extra space.
   - d. Heap sort: in-place, O(1) extra space.

   **Remember for the exam**

   | Sort | In-place? | Stable? | Extra space |
   |---|---|---|---|
   | Bubble | Yes | Yes | O(1) |
   | Insertion | Yes | Yes | O(1) |
   | Selection | Yes | No | O(1) |
   | Heap | Yes | No | O(1) |
   | Quick | Yes | No | O(log n) stack |
   | Merge | **No** | Yes | O(n) |
   | Counting | **No** | Yes | O(n + k) |

   - Only Merge sort is both stable and guaranteed O(n log n) among the common sorts; only Heap sort is both in-place and guaranteed O(n log n).

   </details>

18. **কোন Algorithm টি দ্রুত sorting করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 124], [BPSC Assistant Programmer 2020 nipu bhai mcq 155]*  
    A) Bubble sort  
    B) Selection sort  
    C) Quick sort  
    D) Insertion sort

   answer: C — Quick sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Quick sort.** Quick sort runs in O(n log n) on average, while the other three options are O(n²) sorts.

   **Quick sort** picks a *pivot* element and **partitions** the array: smaller items go to the left of the pivot and larger items to the right. The pivot is now in its final place. It then sorts the left and right parts the same way, recursively. With reasonable pivots the array is split roughly in half each time, giving about log n levels of O(n) work, so O(n log n). In practice it is often the fastest general sort because it works in-place and touches memory in order, which suits the CPU cache.

   **Why the other options are wrong**

   - A) Bubble sort is O(n²) on average and makes many swaps; it is usually the slowest of these.
   - B) Selection sort is always O(n²), even on sorted data.
   - D) Insertion sort is O(n²) on average; it is fast only on small or nearly sorted data.

   **Remember for the exam**

   | Sort | Average | Worst | Note |
   |---|---|---|---|
   | Quick | n log n | n² | fastest in practice; worst case on sorted input with first/last pivot |
   | Merge | n log n | n log n | stable, needs O(n) space |
   | Heap | n log n | n log n | in-place, not stable |
   | Insertion | n² | n² | best for small / nearly sorted data |
   | Selection | n² | n² | fewest swaps |
   | Bubble | n² | n² | simplest, usually slowest |

   - Quick sort's worst case is avoided in practice with a random pivot or median-of-three.

   </details>

19. **Given a sequence, S= {1, 2, 3, 8, 15, 10}; which of the following algorithms will be the fastest to sort this sequence in ascending order?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
    a) Bubble sort  
    b) Merge sort  
    c) Quick sort  
    d) Heap sort

   answer: a — Bubble sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Bubble sort.** The list is almost sorted (only 15 and 10 are out of order), and Bubble sort with an early-exit check finishes it in just two linear passes.

   An algorithm that runs faster on nearly sorted input is called **adaptive**. Optimized Bubble sort is adaptive: it stops as soon as a whole pass makes no swap.

   Trace on S = {1, 2, 3, 8, 15, 10}:

   - **Pass 1:** compare (1,2), (2,3), (3,8), (8,15): no swap. Compare (15,10): swap → {1, 2, 3, 8, 10, 15}. One swap was made, so continue.
   - **Pass 2:** go through the array again: no swap at all. Stop.

   That is 9 comparisons (5 in pass 1, then 4 in pass 2, because the last item is already in place) and only 1 swap, which is O(n) work here.

   **Why the other options are wrong**

   - b) Merge sort always does its full O(n log n) splitting and merging, even on sorted data, and copies items to an extra array.
   - c) Quick sort with the usual first/last-element pivot does very badly on nearly sorted data; the splits become uneven and it moves toward O(n²).
   - d) Heap sort first rebuilds the array into a heap, which destroys the existing order, and then does O(n log n) work.

   **Remember for the exam**

   | Input type | Best choice among common sorts |
   |---|---|
   | Nearly sorted | Insertion sort or optimized Bubble sort, O(n) |
   | Already sorted | Insertion / Bubble finish in O(n); Quick sort (first pivot) hits O(n²) |
   | Large random data | Quick sort (average), Merge or Heap sort (guaranteed) |

   - Best case of Bubble sort is O(n) only with the "no swap → stop" flag.

   </details>

20. **Which of the following algorithm implementations is similar to that of an insertion sort?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   (a) Binary heap  
   (b) Quick sort  
   (c) Merge sort  
   (d) Radix sort

   answer: a — Binary heap  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Binary heap.** Inserting into a binary heap works like one step of insertion sort: the new item is placed at the end and then moved up step by step, using a temporary variable, until it reaches its correct place.

   In **insertion sort**, the next element is held in a temporary variable (the *key*). Larger elements in the sorted part are shifted one place to the right, and the key is dropped into the gap that is left.

   A **binary heap** is a complete binary tree stored in an array, where each parent is larger (max-heap) or smaller (min-heap) than its children. To insert a value, you put it in the next free slot at the end of the array and then *sift it up*: while it is larger than its parent, the parent moves down and the new item moves up. This is the same "hold the item, shift the others, place it in the gap" idea, done along the path from the leaf to the root.

   ![Inserting 15 into a max heap: 15 is added at the end, then moved up past 3 and 10 until it becomes the root](images/data-structure-max-heap-insertion.png)
   *Figure: Insertion in a max heap (sift-up). Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (b) Quick sort partitions the array around a pivot; it is divide and conquer.
   - (c) Merge sort splits the array and merges halves; it is divide and conquer.
   - (d) Radix sort sorts digit by digit without comparing whole keys.

   **Remember for the exam**

   - Heap insertion: O(log n) worst case (height of the tree). Delete max/min: O(log n). Build heap from n items: O(n).
   - In the array form, the parent of index i is at (i − 1)/2; children are at 2i + 1 and 2i + 2.
   - Heap sort is closer to **selection sort**: it repeatedly takes out the largest item.

   </details>

21. **The complexity of Bubble sort algorithm is-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

   answer: C — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) O(n²).** Bubble sort makes up to n − 1 passes, and each pass makes up to n − 1 comparisons, so its average and worst-case time is O(n²).

   Bubble sort compares each pair of neighbouring elements and swaps them if they are in the wrong order. After pass 1 the largest item sits at the end; after pass 2 the second largest is in place, and so on. The comparisons are:

   $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2} \approx \frac{n^2}{2}$

   Dropping constants and smaller terms gives **O(n²)**. Only the optimized version (stop when a pass makes no swap) on an already sorted array finishes in O(n), and that is the best case, not "the complexity".

   **Why the other options are wrong**

   - A) O(n) is only the best case of optimized bubble sort on sorted input.
   - B) O(log n) is binary search; no sort can look at all n items in less than O(n).
   - D) O(n log n) is the time of Merge, Heap and (average) Quick sort.

   **Remember for the exam**

   | Bubble sort | Value |
   |---|---|
   | Best case | O(n) (sorted input, with early-exit flag) |
   | Average / Worst | O(n²) |
   | Comparisons (no early exit) | n(n − 1)/2 |
   | Swaps, worst case | n(n − 1)/2 (reverse order) |
   | Extra space | O(1), in-place |
   | Stable? | Yes |

   </details>

22. **Which of the following is not a stable sorting algorithm in its typical implementation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
    A) Selection Sort  
    B) Quick Sort  
    C) Merge sort  
    D) Insertion Sort

   answer: B — Quick Sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Quick Sort.** Quick Sort's partition step swaps elements that are far apart, so two equal keys can end up in the opposite order. This is the answer the standard (GeeksforGeeks) version of this question gives.

   A **stable** sort keeps items with equal keys in the same relative order they had in the input. Example: sort students by marks; if Rahim (80) came before Karim (80), a stable sort keeps Rahim before Karim. This matters when you sort by one field after another.

   In Quick Sort's partition, an element can jump over many others, including an equal one, in a single swap. So the original order of equal keys is lost.

   Note: typical Selection Sort is **also unstable**, because it swaps the minimum with the first unsorted element, which can move an equal element behind its twin (e.g. [4a, 4b, 1] → [1, 4b, 4a]). So option A is also technically correct; Quick Sort is the expected answer because it is the textbook example.

   **Why the other options are wrong**

   - A) Selection Sort is also unstable (see the note above), but it is not the key's intended answer.
   - C) Merge sort is stable: when two front items are equal, it takes the one from the left half first.
   - D) Insertion Sort is stable: it stops shifting when it meets an equal item, so it never passes it.

   **Remember for the exam**

   | Stable | Not stable |
   |---|---|
   | Bubble, Insertion, Merge, Counting, Radix, Bucket, Tim sort | Selection, Quick, Heap, Shell |

   - Any unstable sort can be made stable by comparing (key, original index), at the cost of extra space.

   </details>

23. **You have to sort 1GB of data with only 100MB of available main memory. Which sorting technique will be more appropriate?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1013]*  
    A) Heap sort  
    B) Insertion sort  
    C) Quick sort  
    D) Merge sort

   answer: D — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Merge sort.** When data (1 GB) is bigger than main memory (100 MB), we must use **external sorting**, and the standard external sort is external merge sort.

   **External sorting** means sorting data that does not fit in RAM and must stay on disk. Disk is slow, especially for jumping around (random access), so the method must read and write data in long sequential runs. External merge sort works in two phases:

   - **Run phase:** read about 100 MB at a time (about 10 chunks), sort each chunk in RAM, and write it back to disk as a sorted *run*.
   - **Merge phase:** do a k-way merge of the 10 sorted runs. Keep only the front part of each run in memory, repeatedly pick the smallest front item (often with a min-heap), and write it to the output file.

   Merging only reads each run from start to end, so it suits disk storage perfectly.

   **Why the other options are wrong**

   - A) Heap sort jumps between parent and child positions all over the array; on disk that means very slow random reads.
   - B) Insertion sort is O(n²) and shifts data constantly; impossible on 1 GB.
   - C) Quick sort's partition swaps items across the whole data set, which also needs random access to the full 1 GB.

   **Remember for the exam**

   - External sorting → **Merge sort** (k-way merge with a min-heap).
   - Internal sorting = all data fits in RAM; external = it does not.
   - Linked list → Merge sort; little extra memory → Heap sort.
   - External merge sort time is O(N log N) overall; the real cost is counted in disk I/O passes.

   </details>

24. **Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the worst-case complexity of sorting n numbers using randomized quicksort?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*  
    A) O(n)  
    B) O(n²)  
    C) O (n log n)  
    D) O(n!)

   answer: B — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) O(n²).** A random pivot makes bad splits very unlikely, but it cannot rule them out, so the worst case is still O(n²). The expected time is O(n log n).

   Quicksort's speed depends on the pivot. A good pivot splits the array into two similar halves: about log n levels, O(n log n). The worst pivot is the smallest or largest element: one side is empty, the other has n − 1 items. If that happens at every step, the work is n + (n−1) + … + 1 = n(n+1)/2, which is O(n²).

   In normal quicksort with the first or last element as pivot, a sorted array causes this every time. **Randomized quicksort** picks the pivot at random, so no fixed input is always bad. However, with very bad luck the random choice can still be the minimum or maximum at every step. The probability is tiny, but the worst-case bound remains O(n²).

   **Why the other options are wrong**

   - A) O(n) is impossible for a comparison sort; it is even below the Ω(n log n) lower bound.
   - C) O(n log n) is the **expected** (average) time, not the worst case.
   - D) O(n!) is the number of possible orderings of n items, not quicksort's running time.

   **Remember for the exam**

   - Randomized quicksort: expected O(n log n), worst O(n²), expected comparisons about 1.39 n log₂ n.
   - Worst-case recurrence: T(n) = T(n−1) + O(n) = O(n²). Best: T(n) = 2T(n/2) + O(n) = O(n log n).
   - To guarantee O(n log n), use the median-of-medians pivot or switch to Heap sort (Introsort does this).

   </details>

25. **Bubble sort algorithm sorts n data items using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) O(n²) Comparisons  
    B) O(n) Comparisons  
    C) O(n log n) Comparisons  
    D) O(n) Comparisons

   answer: A — O(n²) Comparisons  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) O(n²) Comparisons.** Bubble sort compares neighbouring pairs in n − 1 passes, which adds up to n(n − 1)/2 comparisons, that is O(n²).

   Count the comparisons of plain Bubble sort on n items:

   - pass 1: n − 1 comparisons (the largest item reaches the end),
   - pass 2: n − 2 comparisons,
   - …
   - last pass: 1 comparison.

   Total = (n − 1) + (n − 2) + … + 1 = **n(n − 1)/2 ≈ n²/2**. In Big-O we drop the constant 1/2 and the smaller term, so it is **O(n²)**. With the early-exit flag, a sorted input needs only one pass (n − 1 comparisons), but the average and worst cases are still O(n²).

   **Why the other options are wrong**

   - B) and D) O(n) comparisons happen only in the best case (already sorted, with the early-exit flag). (These two options are printed the same.)
   - C) O(n log n) comparisons belong to Merge sort, Heap sort and average Quick sort.

   **Remember for the exam**

   | Sort | Comparisons (worst) | Swaps (worst) |
   |---|---|---|
   | Bubble | n(n−1)/2 | n(n−1)/2 |
   | Selection | n(n−1)/2 (always) | n − 1 |
   | Insertion | n(n−1)/2 | n(n−1)/2 shifts |
   | Merge | about n log₂ n | – (copies) |

   - Bubble, Selection and Insertion sort are the "quadratic" O(n²) sorts.
   - Lower bound for any comparison sort: Ω(n log n) comparisons.

   </details>

26. **Quicksort can be categorized as:** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
    A) Brute force technique  
    B) Divide and conquer  
    C) Greedy algorithm  
    D) Dynamic programming

   answer: B — Divide and conquer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Divide and conquer.** Quicksort splits the array around a pivot into two smaller parts, sorts each part recursively, and needs no work to combine them.

   **Divide and conquer** breaks a problem into smaller sub-problems of the same kind, solves them recursively, and combines the results. Quicksort follows it like this:

   - **Divide:** choose a *pivot* and *partition* the array so that smaller items are on its left and larger items on its right. The pivot is now in its final position.
   - **Conquer:** sort the left part and the right part recursively.
   - **Combine:** nothing to do, because both parts are sorted in place around the pivot.

   ![Quick sort on 10, 30, 40, 90, 80 with pivot 40: the left part 10, 30 and the right part 90, 80 are sorted by recursive calls](images/algorithm-quick-sort-partition-recursion.webp)
   *Figure: Quick sort partitions around the pivot and recurses on both sides. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - A) Brute force tries every possibility (e.g. checking all n! orderings); quicksort does not.
   - C) A greedy algorithm makes one locally best choice and never revisits it (e.g. Huffman, Kruskal); quicksort recursively splits instead.
   - D) Dynamic programming stores answers to overlapping sub-problems in a table; quicksort's sub-problems do not overlap.

   **Remember for the exam**

   | | Quick sort | Merge sort |
   |---|---|---|
   | Hard step | Divide (partition) | Combine (merge) |
   | Easy step | Combine (nothing) | Divide (cut in middle) |
   | Worst time | O(n²) | O(n log n) |
   | In-place / Stable | Yes / No | No / Yes |

   - Other divide and conquer algorithms: Binary search, Strassen's matrix multiplication, closest pair of points.

   </details>

27. **The complexity of the bubble sort algorithm is:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028], [ICB Assistant Programmer 2017 nipu bhai mcq 1031], [nipu bhai mcq 727]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n log n)

   answer: c — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) O(n²).** Bubble sort uses two nested loops over the array, giving about n²/2 comparisons, so its average and worst-case time is O(n²).

   Bubble sort repeatedly walks through the array and swaps neighbouring items that are in the wrong order. The outer loop runs up to n − 1 passes. The inner loop compares up to n − 1 pairs in each pass. Two nested loops over n items mean the work grows with n × n. The exact count is n(n − 1)/2 comparisons, which is O(n²).

   The optimized version keeps a flag; if a pass makes no swap, the array is sorted and it stops. On an already sorted array this gives the **best case O(n)**. But when an exam asks "the complexity of bubble sort", it means the average/worst case, O(n²).

   **Why the other options are wrong**

   - (a) O(n) is only the best case (sorted input, optimized version).
   - (b) O(log n) is binary search; a sort must at least look at all n items.
   - (d) O(n log n) is the time of Merge, Heap and average Quick sort.

   **Remember for the exam**

   | Complexity class | Sorts |
   |---|---|
   | O(n + k) | Counting sort (integer keys in a small range) |
   | O(n log n) | Merge, Heap, Quick (average) |
   | O(n²) | Bubble, Selection, Insertion, Quick (worst) |

   - Bubble sort is stable and in-place; it is mainly taught for learning, not used for large data.

   </details>

28. **The complexity of Bubble sort algorithm is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

   answer: C — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) O(n²).** Bubble sort's average and worst-case running time is O(n²) because it compares every neighbouring pair in up to n − 1 passes.

   Bubble sort works with two nested loops. The inner loop goes through the array and swaps any two neighbours that are out of order, so the largest remaining item "bubbles" to the end. The outer loop repeats this up to n − 1 times. Total comparisons = (n−1) + (n−2) + … + 1 = n(n−1)/2, which grows like n², so the time is **O(n²)**.

   If the array is already sorted and the code stops when a pass makes no swap, it needs only one pass, O(n). That is the best case only.

   **Why the other options are wrong**

   - A) O(n) is the best case of optimized bubble sort, not its general complexity.
   - B) O(log n) is the time of binary search.
   - D) O(n log n) is the time of efficient sorts such as Merge sort and Heap sort.

   **Remember for the exam**

   | Bubble sort | |
   |---|---|
   | Best | O(n) |
   | Average | O(n²) |
   | Worst | O(n²) (reverse-sorted input) |
   | Space | O(1) |
   | Stable / In-place | Yes / Yes |
   | Passes needed (worst) | n − 1 |

   </details>

29. **Which is the slowest algorithm?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
    A) Bubble Sort  
    B) Quick sort  
    C) Heap sort  
    D) None

   answer: A — Bubble Sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Bubble Sort.** Bubble sort takes O(n²) time on average, while Quick sort and Heap sort take O(n log n), so Bubble sort is the slowest here.

   The speed of a sort is compared by how its running time grows with the input size n:

   - **Bubble sort** compares neighbouring items in up to n − 1 passes: O(n²) average and worst. It also makes many swaps, one per inversion.
   - **Quick sort** partitions around a pivot: O(n log n) average, O(n²) only in a rare worst case.
   - **Heap sort** uses a max-heap: O(n log n) in every case.

   For n = 1,000,000, n² is 10¹² steps, but n log₂ n is only about 2 × 10⁷ steps. That is why O(n²) sorts are much slower on large data.

   **Why the other options are wrong**

   - B) Quick sort is usually the fastest general-purpose sort in practice.
   - C) Heap sort is guaranteed O(n log n), much faster than O(n²) for large n.
   - D) "None" is wrong because Bubble sort is clearly the slowest of the three.

   **Remember for the exam**

   | Order of growth (slow → fast) | Example sorts |
   |---|---|
   | O(n²) | Bubble, Selection, Insertion |
   | O(n log n) | Merge, Heap, Quick (average) |
   | O(n + k) | Counting sort |

   - Among the O(n²) sorts, Insertion sort is usually fastest in practice and Bubble sort slowest.
   - Bogo sort (random shuffle until sorted) is a joke algorithm, even slower: expected O(n × n!).

   </details>

30. **__________sort uses a divide and conquer approach.** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Insertion  
   (b) Quick  
   (c) Bubble  
   (d) Selection

   answer: b — Quick  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Quick.** Quick sort divides the array around a pivot and sorts the parts recursively, which is the divide and conquer approach.

   **Divide and conquer** has three steps: divide the problem into smaller sub-problems, conquer (solve) them recursively, and combine the results. Quick sort fits this:

   - **Divide:** pick a pivot and partition the array: items smaller than the pivot go left, larger items go right.
   - **Conquer:** recursively quick-sort the left part and the right part.
   - **Combine:** no extra work; the parts are already in the right places in the same array.

   With good pivots, each level halves the problem, giving O(n log n) on average.

   **Why the other options are wrong**

   - (a) Insertion sort builds the sorted part one item at a time; it is an incremental method, not divide and conquer.
   - (c) Bubble sort repeatedly swaps neighbouring items in passes; nothing is divided.
   - (d) Selection sort repeatedly picks the minimum; also a simple iterative method.

   **Remember for the exam**

   - Divide and conquer sorts: **Quick sort, Merge sort**. Also divide and conquer: Binary search, Strassen's matrix multiplication, Karatsuba multiplication, Tower of Hanoi.
   - Quick sort recurrence (good split): T(n) = 2T(n/2) + O(n) → O(n log n).
   - Binary search recurrence: T(n) = T(n/2) + O(1) → O(log n).
   - Insertion sort is sometimes called a "decrease and conquer" (incremental) method.

   </details>

## Graph Algorithms (26)

1. **Which algorithm explores a graph level by level?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DFS  
   B) BFS  
   C) Greedy search  
   D) Backtracking

   answer: B — BFS  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) BFS.** Breadth-First Search visits the start vertex, then all its neighbours (level 1), then their neighbours (level 2), and so on, using a FIFO queue.

   **BFS** starts at a source vertex and puts it in a **queue** (First In, First Out). It repeatedly removes the front vertex, visits it, and adds all of its unvisited neighbours to the back of the queue. A *visited* array stops it from visiting a vertex twice. Because of the queue, every vertex at distance 1 is visited before any vertex at distance 2, so the graph is explored **level by level**.

   ![An undirected graph with vertices 0 to 4: 0 is joined to 1 and 2, 1 to 2, and 2 to 3 and 4](images/algorithm-bfs-example-undirected-graph.webp)
   *Figure: Example graph for BFS. Source: GeeksforGeeks.*

   BFS from vertex 0 on this graph:

   | Level | Vertices |
   |---|---|
   | 0 | 0 |
   | 1 | 1, 2 |
   | 2 | 3, 4 |

   BFS order: 0, 1, 2, 3, 4.

   **Why the other options are wrong**

   - A) DFS (Depth-First Search) goes as deep as possible along one path before backtracking; it uses a stack, not a queue.
   - C) Greedy search always follows the node that looks best by a heuristic, not level by level.
   - D) Backtracking builds a solution step by step and undoes the last choice when it fails; it explores depth-first.

   **Remember for the exam**

   | | BFS | DFS |
   |---|---|---|
   | Data structure | Queue (FIFO) | Stack (LIFO) / recursion |
   | Order | Level by level | Deep first, then backtrack |
   | Shortest path in unweighted graph | Yes | No |
   | Time (adjacency list) | O(V + E) | O(V + E) |
   | Tree version | Level-order traversal | Pre/In/Post-order traversal |

   - DFS is used for topological sort, cycle detection and strongly connected components; BFS for shortest paths and bipartite checking.

   </details>

2. **Which algorithm is most suitable for finding the shortest path between two vertices in an unweighted graph?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Prim's algorithm  
   (b) Depth-First Search (DFS)  
   (c) Breadth-First Search (BFS)  
   (d) Kruskal's algorithm

   answer: c — Breadth-First Search (BFS)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Breadth-First Search (BFS).** In an unweighted graph every edge "costs" the same, so the shortest path is simply the path with the fewest edges, and BFS finds exactly that.

   **Why BFS works:** BFS (Breadth-First Search) starts at the source and visits vertices *level by level* using a **queue** (a First-In-First-Out list). First it visits all vertices 1 edge away, then all vertices 2 edges away, and so on. So the first time BFS reaches a vertex, it has reached it by the smallest possible number of edges. If we store each vertex's *parent* (the vertex we came from), we can walk back from the destination and rebuild the shortest path. It runs in O(V + E) time, where V is the number of vertices and E the number of edges.

   **Why the other options are wrong:**
   - **(a) Prim's algorithm** builds a Minimum Spanning Tree (MST), a tree that connects all vertices with the least total edge weight. It does not find a path between two vertices.
   - **(b) DFS** (Depth-First Search) goes deep along one branch first. The first path it finds to a vertex can be very long.
   - **(d) Kruskal's algorithm** also builds an MST, not a shortest path.

   **Remember for the exam:**

   | Algorithm | Problem it solves | Negative edges? | Time |
   |---|---|---|---|
   | BFS | Single-source shortest path, **unweighted** graph | Not applicable | O(V + E) |
   | Dijkstra | Single-source shortest path, **non-negative** weights | No | O((V + E) log V) with a min-heap |
   | Bellman-Ford | Single-source shortest path, any weights | Yes, and detects negative cycles | O(V · E) |
   | Floyd-Warshall | **All-pairs** shortest paths | Yes (no negative cycles) | O(V³) |
   | Prim / Kruskal | Minimum Spanning Tree (not shortest path) | — | O(E log V) |

   - BFS uses a **queue**; DFS uses a **stack** (or recursion).
   - "Unweighted shortest path = BFS = queue = O(V + E)".

   </details>

3. **Which algorithm finds the shortest paths from a single source in a graph with non-negative edge weights?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Prim's algorithm  
   (b) Kruskal's algorithm  
   (c) Dijkstra's algorithm  
   (d) Binary search

   answer: c — Dijkstra's algorithm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Dijkstra's algorithm.** Dijkstra's algorithm finds the shortest distance from one source vertex to every other vertex when all edge weights are zero or positive.

   **How it works:** Dijkstra is a *greedy* algorithm (it always takes the best-looking choice right now). It keeps a distance value for every vertex: 0 for the source and infinity (∞) for the rest. In each step it picks the unvisited vertex with the **smallest** current distance, marks it as final, and *relaxes* its edges. Relaxing an edge u → v means: if `dist[u] + weight(u, v) < dist[v]`, update `dist[v]`. A min-priority queue (min-heap) is used to pick the smallest vertex quickly.

   ![Weighted undirected graph with six numbered vertices; the source vertex 1 has distance 0 and all other vertices start at infinity, ready for Dijkstra's algorithm](images/algorithm-dijkstra-six-vertex-example-graph.gif)
   *Figure: Dijkstra's algorithm starts with distance 0 at the source and ∞ elsewhere. Source: Wikimedia Commons.*

   Negative weights break it: once a vertex is marked final, Dijkstra never looks at it again, but a negative edge found later could make a cheaper route to it.

   **Why the other options are wrong:**
   - **(a) Prim's** and **(b) Kruskal's** build a Minimum Spanning Tree, not shortest paths.
   - **(d) Binary search** finds a value in a sorted array; it is not a graph algorithm.

   **Remember for the exam:**

   | Algorithm | Problem it solves | Negative edges? | Time |
   |---|---|---|---|
   | BFS | Single-source shortest path, **unweighted** graph | Not applicable | O(V + E) |
   | Dijkstra | Single-source shortest path, **non-negative** weights | No | O((V + E) log V) with a min-heap |
   | Bellman-Ford | Single-source shortest path, any weights | Yes, and detects negative cycles | O(V · E) |
   | Floyd-Warshall | **All-pairs** shortest paths | Yes (no negative cycles) | O(V³) |
   | Prim / Kruskal | Minimum Spanning Tree (not shortest path) | — | O(E log V) |

   - Dijkstra = greedy; Bellman-Ford and Floyd-Warshall = dynamic programming.

   </details>

4. **Which algorithm is commonly used to find strongly connected components in a directed graph?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) Prim's algorithm  
   (b) Kruskal's algorithm  
   (c) Tarjan's algorithm  
   (d) A\\* search

   answer: c — Tarjan's algorithm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Tarjan's algorithm.** Tarjan's algorithm finds all the strongly connected components of a directed graph with a single DFS pass, in linear time O(V + E).

   **What is an SCC?** In a directed graph, a *strongly connected component* (SCC) is a largest group of vertices in which every vertex can reach every other vertex by following the arrows.

   ![Directed graph with seven vertices split into two strongly connected components: vertices 1, 2, 3, 4 in one circle and vertices 5, 6, 7 in the other](images/data-structure-strongly-connected-components.webp)
   *Figure: A directed graph with two strongly connected components. Source: GeeksforGeeks.*

   **How Tarjan works:** It runs DFS and gives every vertex a *discovery time* and a *low-link value* (the earliest discovery time reachable from it). Visited vertices are kept on a stack. When a vertex's low-link equals its own discovery time, it is the "root" of an SCC, so all vertices above it on the stack are popped out as one component.

   **Why the other options are wrong:**
   - **(a) Prim's** and **(b) Kruskal's** find a Minimum Spanning Tree of a weighted undirected graph.
   - **(d) A\* search** finds one best path from a start to a goal using a heuristic (a smart guess of the remaining cost).

   **Remember for the exam:**
   - SCC algorithms: **Tarjan** (one DFS) and **Kosaraju** (two DFS passes, the second on the reversed graph). Both O(V + E).
   - SCCs exist only in **directed** graphs. An undirected graph has *connected components* instead.
   - Directed graph is **strongly connected** if there is a path both ways between every pair; **weakly connected** if it is connected after ignoring arrow directions.
   - Tarjan's name is also on other algorithms (bridges, articulation points), all based on DFS low-link values.

   </details>

5. **Which algorithm finds the shortest paths in a weighted graph with non-negative edge weights?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) BFS  
   (b) Dijkstra  
   (c) DFS  
   (d) Prim

   answer: b — Dijkstra  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Dijkstra.** Dijkstra's algorithm finds the shortest paths from one source vertex to all other vertices in a weighted graph whose edge weights are all non-negative.

   **Why it is right:** Dijkstra is a greedy algorithm. It keeps a tentative distance for every vertex, repeatedly picks the unvisited vertex with the smallest distance, fixes that distance as final, and updates (relaxes) its neighbours. This greedy choice is safe only because a non-negative edge can never make a path shorter. That is why Dijkstra strictly needs non-negative weights; with a negative edge it can give a wrong answer.

   **Why the other options are wrong:**
   - **(a) BFS** finds shortest paths only when all edges have the same weight (an unweighted graph). It counts edges, not weights.
   - **(c) DFS** explores deep first and gives no shortest-path guarantee at all.
   - **(d) Prim** builds a Minimum Spanning Tree. An MST minimises the total weight of the tree, which is not the same as the shortest path between two vertices.

   **Remember for the exam:**
   - Dijkstra with a binary min-heap: **O((V + E) log V)**; with a simple array: **O(V²)**.
   - Negative weights → **Bellman-Ford** (O(V·E)), which can also detect a negative cycle.
   - All pairs → **Floyd-Warshall** (O(V³)).
   - Unweighted graph → **BFS** (O(V + E)).
   - Dijkstra works on both directed and undirected graphs.

   </details>

6. **(b) Write a real-life example where Depth-First Search (DFS) performs more efficiently than Breadth-First Search (BFS). Why is DFS better in that situation?** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 234]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Model answer: Solving a maze (or a Sudoku / N-Queens puzzle) by backtracking.** DFS is better here because it follows one path to the end and only has to remember that one path, while BFS must remember every partial path of a whole level at once.

   *Depth-First Search (DFS)* goes as deep as possible along one branch, and when it hits a dead end it goes back (*backtracks*) and tries the next branch. It uses a stack (or recursion). *Breadth-First Search (BFS)* explores level by level, all nodes at distance 1, then distance 2, and so on. It uses a queue.

   Real-life example: a robot or a game character trying to find **any** way out of a large maze.
   - DFS walks down one corridor. If it is blocked, it steps back to the last junction and tries another corridor. Memory needed is only the current path, about O(depth).
   - BFS would keep every open corridor of every level in its queue. In a wide maze this is O(width) of the search tree, which can be huge.
   - The exit is often deep in the maze, so DFS also tends to reach it sooner than BFS, which first finishes all shallow levels.

   So DFS wins when memory is limited, the goal is deep, and any solution is fine (not the shortest one).

   **Remember for the exam**

   | Point | DFS | BFS |
   |---|---|---|
   | Data structure | Stack / recursion | Queue |
   | Memory | O(depth) | O(width) |
   | Shortest path in unweighted graph | Not guaranteed | Guaranteed |
   | Typical uses | Backtracking, topological sort, cycle detection, maze/puzzle solving | Shortest path, level-order traversal, nearest neighbour search |

   </details>

7. **Which search algorithm expands nodes level by level before moving deeper? [ কোন সার্চ অ্যালগরিদমটি নোডগুলোকে স্তর (level) অনুযায়ী প্রসারিত করে তারপর গভীরে যায়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 217]]*  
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

8. **A Hamiltonian Cycle must visit:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) all edges once  
   (b) some vertices  
   (c) only leaves  
   (d) All vertices once

   answer: d — All vertices once  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) All vertices once.** A Hamiltonian cycle visits every vertex of the graph exactly once and then returns to the starting vertex.

   **Why it is right:** A *cycle* is a path that ends where it started. A *Hamiltonian* cycle is a special cycle that passes through **each vertex exactly one time** (only the start vertex is repeated, at the end). It does not need to use every edge. A graph that has such a cycle is called a *Hamiltonian graph*.

   ![Undirected graph with five vertices 0 to 4 where the cycle 0-1-2-4-3-0 visits every vertex once](images/algorithm-hamiltonian-cycle-example.webp)
   *Figure: In this graph, 0 → 1 → 2 → 4 → 3 → 0 is a Hamiltonian cycle. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) all edges once** describes an **Eulerian** circuit, not a Hamiltonian one.
   - **(b) some vertices** is wrong; a Hamiltonian cycle must cover *all* vertices.
   - **(c) only leaves** is meaningless here; leaves are vertices of degree 1 in a tree, and a tree has no cycle at all.

   **Remember for the exam:**

   | Term | Covers | Returns to start? | Difficulty |
   |---|---|---|---|
   | Hamiltonian path | every **vertex** once | No | NP-complete |
   | Hamiltonian cycle | every **vertex** once | Yes | NP-complete |
   | Euler path | every **edge** once | No | Easy: 0 or 2 odd-degree vertices |
   | Euler circuit | every **edge** once | Yes | Easy: all degrees even (connected graph) |

   - The Travelling Salesman Problem asks for the *cheapest* Hamiltonian cycle.
   - Hamiltonian cycle is usually solved by **backtracking**.

   </details>

9. **Find the shortest path.** *[Bangladesh Power Development Board Post: Assistant Engineer (ICT); Date: 10 May, 2024; Exam Taker: BUET MCQ:60, Dept:40 [bitbox it book 395-396]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** The graph for this question is missing, so the exact path cannot be given. Shortest-path questions like this are solved with **Dijkstra's algorithm**, shown below on a sample graph.

   **Dijkstra's algorithm** finds the shortest distance from one starting vertex (the *source*) to every other vertex in a graph whose edge weights are not negative. It works greedily:

   Step 1: Set the source's distance to 0 and every other vertex to ∞.
   Step 2: Pick the unvisited vertex with the smallest distance and mark it visited.
   Step 3: For each neighbour, if (distance of current vertex + edge weight) is smaller than the neighbour's distance, update it. This update is called *relaxation*.
   Step 4: Repeat Steps 2–3 until all vertices are visited.

   ![Undirected weighted graph with six numbered vertices, source vertex 1 and target vertex 5, used to show Dijkstra's algorithm](images/algorithm-dijkstra-six-vertex-example-graph.gif)
   *Figure: Dijkstra's algorithm on a six-vertex graph. Source: Wikimedia Commons.*

   Worked example on this graph, source = 1:

   | Visit | Vertex | Distances after relaxing (2, 3, 4, 5, 6) |
   |---|---|---|
   | 1st | 1 (0) | 7, 9, ∞, ∞, 14 |
   | 2nd | 2 (7) | 7, 9, 22, ∞, 14 |
   | 3rd | 3 (9) | 7, 9, 20, ∞, 11 |
   | 4th | 6 (11) | 7, 9, 20, 20, 11 |
   | 5th | 4 (20) | 7, 9, 20, 20, 11 |
   | 6th | 5 (20) | done |

   Shortest path 1 → 5 is **1 → 3 → 6 → 5**, cost 9 + 2 + 9 = **20**.

   **Remember for the exam**

   | Algorithm | Finds | Negative edges? | Time |
   |---|---|---|---|
   | Dijkstra | single-source shortest path | no | $O((V+E)\log V)$ with a heap |
   | Bellman-Ford | single-source shortest path | yes, detects negative cycles | $O(VE)$ |
   | Floyd-Warshall | all-pairs shortest path | yes (no negative cycle) | $O(V^3)$ |
   | BFS | shortest path in unweighted graph | — | $O(V+E)$ |

   </details>

10. **What is the number of edges in a complete graph with 5 nodes?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) 1  
   b) 4  
   c) 5  
   d) 10

   answer: d — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 10.** A complete graph with n vertices has n(n − 1)/2 edges, so for n = 5 it has 5 × 4 / 2 = 10 edges.

   **Why it is right:** A *complete graph* (written $K_n$) is a simple undirected graph in which every pair of distinct vertices is joined by exactly one edge.

   Step 1: Each of the 5 vertices connects to the other 4, giving 5 × 4 = 20 edge-ends.

   Step 2: Every edge has two ends, so each edge was counted twice. Divide by 2: 20 / 2 = **10**.

   ![Complete graph K5: five vertices, each joined to the other four, giving ten edges](images/data-structure-complete-graph-k5.png)
   *Figure: The complete graph K5 has 10 edges. Source: Wikimedia Commons.*

   Another way: the number of ways to choose 2 vertices out of 5 is $\binom{5}{2} = 10$.

   **Why the other options are wrong:**
   - **(a) 1, (b) 4, (c) 5** are far too small. 4 is the degree of each vertex, not the number of edges.

   **Remember for the exam:**

   | n | Edges n(n−1)/2 | Degree of each vertex |
   |---|---|---|
   | 3 | 3 | 2 |
   | 4 | 6 | 3 |
   | 5 | 10 | 4 |
   | 6 | 15 | 5 |
   | 10 | 45 | 9 |

   - Complete **directed** graph: n(n − 1) edges (one each way).
   - Spanning trees of $K_n$ (Cayley's formula): $n^{n-2}$.

   </details>

11. **What is the maximum number of possible nonzero values in an adjacency matrix of a simple graph with n vertices?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) n(n-1)/2  
   (b) n(n+1)/2  
   (c) n(n-1)  
   (d) n(n+1)

   answer: c — n(n-1)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) n(n−1).** An n × n adjacency matrix has n² cells; in a simple graph the n diagonal cells are always 0, so at most n² − n = n(n − 1) cells can be nonzero.

   **Why it is right:** An *adjacency matrix* is an n × n table where cell A[i][j] is 1 if there is an edge from vertex i to vertex j, and 0 otherwise. A *simple graph* has no self-loops (no edge from a vertex to itself) and no repeated edges.

   - No self-loops → every diagonal cell A[i][i] is 0. That removes n cells.
   - Every other cell can be 1. The complete graph $K_n$ fills all of them.
   - In an undirected graph each edge appears **twice** (A[i][j] and A[j][i]), so $K_n$ with n(n − 1)/2 edges fills 2 × n(n − 1)/2 = n(n − 1) cells.

   ![Adjacency matrix of a 5-vertex undirected graph: a symmetric 5 by 5 grid of 0s and 1s with zeros on the diagonal](images/data-structure-adjacency-matrix-example.png)
   *Figure: Adjacency matrix of a small undirected graph. Notice the zero diagonal and the symmetry. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) n(n−1)/2** is the maximum number of **edges** of an undirected simple graph, not the number of nonzero cells (each edge fills two cells).
   - **(b) n(n+1)/2** counts the upper triangle *including* the diagonal; the diagonal must be zero.
   - **(d) n(n+1)** is more than n², so it is impossible.

   **Remember for the exam:**
   - Adjacency matrix space: **O(V²)**; adjacency list space: **O(V + E)**.
   - Undirected graph → symmetric matrix. Directed graph → may not be symmetric.
   - Row sum of vertex i (undirected, no loops) = degree of i.
   - Matrix is good for dense graphs and O(1) edge checks; list is good for sparse graphs.

   </details>

12. **In which of the following graphs can we apply topological sort?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Undirected Cyclic graph  
   (খ) Directed Cyclic graph  
   (গ) Undirected Acyclic graph  
   (ঘ) Directed Acyclic graph

   answer: ঘ — Directed Acyclic graph  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Directed Acyclic graph.** A topological sort can be done only on a Directed Acyclic Graph (DAG), a graph whose edges have directions and which contains no cycle.

   **Why it is right:** A *topological sort* is a straight-line ordering of the vertices such that for every directed edge u → v, u comes before v. Think of tasks: if task u must finish before task v, u must appear first in the list.

   - The graph must be **directed**, because "u before v" only makes sense when an edge has a direction.
   - The graph must be **acyclic**, because in a cycle like a → b → c → a, vertex a must come before b, b before c, and c before a. No order can satisfy all three, so no topological sort exists.

   **Why the other options are wrong:**
   - **Undirected Cyclic graph**: no directions and also has a cycle.
   - **Directed Cyclic graph**: the cycle makes an ordering impossible.
   - **Undirected Acyclic graph** (a tree or forest): the edges have no direction, so "before/after" is undefined.

   **Remember for the exam:**
   - Topological sort exists **if and only if** the graph is a DAG.
   - Two methods: **DFS-based** (push a vertex to a stack after all its neighbours finish, then pop) and **Kahn's algorithm** (BFS-based; repeatedly remove a vertex with in-degree 0).
   - Time complexity: **O(V + E)**.
   - A DAG can have **more than one** valid topological order.
   - If Kahn's algorithm cannot remove all vertices, the graph has a cycle.
   - Uses: task scheduling, course prerequisites, build/compile order (e.g. `make`), resolving package dependencies.

   </details>

13. **In which of the following graphs can we apply topological sort?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 173], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Undirected Cyclic graph  
   (b) Directed Cyclic graph  
   (c) Undirected Acyclic graph  
   (d) Directed Aylic graph

   answer: d — Directed Aylic graph  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Directed Acyclic graph.** Topological sorting is possible only in a Directed Acyclic Graph (DAG). (The option is printed as "Aylic", a typo for "Acyclic".)

   **Why it is right:** A *topological sort* lists the vertices in a line so that for every directed edge u → v, vertex u appears before vertex v. It is like ordering tasks so that every task comes after the tasks it depends on.

   ![Directed acyclic graph with edges 0 to 1, 1 to 2, 3 to 2 and 3 to 4](images/algorithm-topological-sort-dag-example.webp)
   *Figure: A DAG. One valid topological order is 3, 4, 0, 1, 2; another is 0, 3, 1, 4, 2. Source: GeeksforGeeks.*

   - **Directed** is needed because an undirected edge has no "from" and "to", so "u before v" has no meaning.
   - **Acyclic** is needed because in a cycle a → b → a, a must come before b and b before a at the same time, which is impossible.

   **Why the other options are wrong:**
   - **(a) Undirected Cyclic graph**: no direction and has a cycle.
   - **(b) Directed Cyclic graph**: the cycle blocks any valid order.
   - **(c) Undirected Acyclic graph**: acyclic, but its edges have no direction.

   **Remember for the exam:**
   - Topological sort exists **if and only if** the graph is a DAG.
   - Two methods: **DFS-based** (push a vertex to a stack after all its neighbours finish, then pop) and **Kahn's algorithm** (BFS-based; repeatedly remove a vertex with in-degree 0).
   - Time complexity: **O(V + E)**.
   - A DAG can have **more than one** valid topological order.
   - If Kahn's algorithm cannot remove all vertices, the graph has a cycle.
   - Uses: task scheduling, course prerequisites, build/compile order (e.g. `make`), resolving package dependencies.

   </details>

14. **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   a) 4  
   b) 8  
   c) 16  
   d) 1

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 16.** By Cayley's formula, a complete graph on 4 vertices has $4^{4-2} = 16$ spanning trees, and if all edges have equal weight, every one of them is a minimum spanning tree.

   **Why it is right:** A *spanning tree* of a connected graph is a tree that includes **all** the vertices and uses exactly n − 1 edges, with no cycle. A *Minimum Spanning Tree* (MST) is a spanning tree whose total edge weight is as small as possible.

   *Cayley's formula* says that the complete graph $K_n$ (every pair of vertices joined) has $n^{n-2}$ different spanning trees. For n = 4: $4^{4-2} = 4^2 = 16$.

   How many of these are *minimum*? If all edge weights are different, the MST is unique (only 1). But the question asks for the **maximum** possible. That happens when every edge has the **same** weight: then all 16 spanning trees have the same total weight, so all 16 are MSTs.

   ![All labelled trees on 2, 3 and 4 vertices: 1 tree for 2 vertices, 3 trees for 3 vertices and 16 trees for 4 vertices](images/data-structure-cayley-labeled-trees-2-4.png)
   *Figure: Cayley's formula in pictures. Four labelled vertices give 16 different trees. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **4** is the number of vertices (also the number of spanning trees of a 4-cycle), not of $K_4$.
   - **8** has no basis in the formula.
   - **1** is the number of MSTs only when all edge weights are distinct, which is the *minimum*, not the maximum.

   **Remember for the exam:**

   | n | Spanning trees of $K_n$ = $n^{n-2}$ |
   |---|---|
   | 2 | 1 |
   | 3 | 3 |
   | 4 | 16 |
   | 5 | 125 |
   | 6 | 1296 |

   - A spanning tree of n vertices always has **n − 1 edges**.
   - Distinct edge weights → MST is **unique**.
   - MST algorithms: **Kruskal** (sort edges, add if no cycle, uses Union-Find) and **Prim** (grow one tree from a start vertex, uses a min-heap); both greedy, O(E log V).

   </details>

15. **Which of the following data structures is more suitable for graph representation in Floyd Warshall Algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. Adjacency Matrix  
   b. Adjacency List  
   c. Incidence Matrix  
   d. Incidence List

   answer: a — Adjacency Matrix  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. Adjacency Matrix.** Floyd-Warshall keeps a distance for every pair of vertices and reads/updates `dist[i][j]` again and again, so a 2-D matrix with O(1) access is the natural representation.

   **Why it is right:** The *Floyd-Warshall algorithm* finds the shortest path between **every pair** of vertices (all-pairs shortest path). It is a dynamic programming algorithm with three nested loops:

   ```c
   for (k = 0; k < V; k++)
       for (i = 0; i < V; i++)
           for (j = 0; j < V; j++)
               if (dist[i][k] + dist[k][j] < dist[i][j])
                   dist[i][j] = dist[i][k] + dist[k][j];
   ```

   At step k, it checks whether going through vertex k gives a shorter route from i to j. Every step needs the weight between *any* two vertices instantly. An *adjacency matrix* (a V × V table where cell [i][j] stores the edge weight, or ∞ if no edge) gives that in O(1) time, and the matrix itself becomes the distance table. The algorithm stores all V² distances anyway, so a matrix wastes nothing.

   **Why the other options are wrong:**
   - **b. Adjacency List** stores only neighbours. Finding the weight of edge (i, j) means scanning a list, which is slow inside a triple loop.
   - **c. Incidence Matrix** is a V × E table of vertex–edge membership; finding the edge between i and j needs a search.
   - **d. Incidence List** has the same problem as the adjacency list.

   **Remember for the exam:**
   - Time **O(V³)**, space **O(V²)**. Works with negative edges but **not** negative cycles.
   - Negative cycle check: after the algorithm, if any `dist[i][i] < 0`, a negative cycle exists.
   - Best for **dense** graphs, because its cost does not depend on the number of edges.
   - Single source instead of all pairs → Dijkstra (non-negative) or Bellman-Ford (negative allowed).
   - Warshall's algorithm (same loop shape, with OR/AND) computes the **transitive closure**.

   </details>

16. **In the following graph, determine the cost of the shortest path between node 1 to node 4.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*  
   a. 0  
   b. 4  
   c. -5  
   d. ∞

   answer: c — -5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. -5.** The path 1 → 3 → 4 costs 2 + (−7) = −5, which is lower than the only other path 1 → 2 → 4, which costs 3 + 1 = 4.

   **Why it is right:** The *cost* of a path is the sum of the weights of its edges. The shortest path is the one with the smallest total cost, even if that total is negative. From the figure, there are two ways to go from node 1 to node 4:

   | Path | Cost |
   |---|---|
   | 1 → 3 → 4 | 2 + (−7) = **−5** |
   | 1 → 2 → 4 | 3 + 1 = 4 |

   −5 is smaller than 4, so the shortest path cost is **−5**. The graph has a negative *edge* but no negative *cycle* (a loop whose total weight is below zero), so the shortest path is well defined.

   **Why the other options are wrong:**
   - **0** is the cost from a node to itself, not from 1 to 4.
   - **4** is the cost of the other path, 1 → 2 → 4, which is longer.
   - **∞ / −∞**: ∞ would mean node 4 is unreachable; −∞ would mean a negative cycle lets the cost drop forever. Neither is true here.

   **Remember for the exam:**
   - **Dijkstra fails with negative edges**, because it fixes a vertex's distance too early.
   - **Bellman-Ford** handles negative edges: it relaxes all edges V − 1 times, O(V·E). One more round that still improves a distance means a **negative cycle** exists.
   - **Floyd-Warshall** also allows negative edges (all pairs, O(V³)).
   - In an **undirected** graph, one negative edge already forms a negative cycle (go back and forth on it).

   </details>

17. **To implement Dijkstra's shortest path algorithm on unweighted graphs so that it runs in linear time, the data structure to be used is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*  
   a. Queue  
   b. Stack  
   c. Heap  
   d. B-Tree

   answer: a — Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. Queue.** On an unweighted graph, Dijkstra's priority queue can be replaced by a simple FIFO queue, which turns the algorithm into BFS and makes it run in linear time O(V + E).

   **Why it is right:** Normal Dijkstra uses a *priority queue* (a min-heap) to pick the vertex with the smallest distance, which costs O(log V) per operation, giving O((V + E) log V) in total.

   In an *unweighted* graph every edge has the same weight (think of it as 1). Then vertices are discovered in increasing order of distance automatically: all vertices at distance 1, then all at distance 2, and so on. A plain FIFO **queue** (First-In-First-Out) already gives them out in the right order, so no heap is needed. Each insert and remove is O(1), and the whole run is **O(V + E)**, which is linear time. Dijkstra with a queue on an unweighted graph is exactly **Breadth-First Search (BFS)**.

   **Why the other options are wrong:**
   - **Stack** (Last-In-First-Out) gives Depth-First Search, which does not find shortest paths.
   - **Heap** works, but each operation costs O(log V), so the total is not linear.
   - **B-Tree** is a balanced search tree for disk-based storage such as database indexes; it is not used here.

   **Remember for the exam:**

   | Graph type | Shortest-path method | Data structure | Time |
   |---|---|---|---|
   | Unweighted | BFS | Queue | O(V + E) |
   | Weights 0 or 1 | 0-1 BFS | Deque | O(V + E) |
   | Non-negative weights | Dijkstra | Min-heap (priority queue) | O((V + E) log V) |
   | Negative weights | Bellman-Ford | Arrays | O(V·E) |

   - This is GATE CS 2006, and the official answer is Queue.

   </details>

18. **Which of the following statements is/are TRUE for an undirected graph?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*  
   P: Number of odd degree vertices is even  
   Q: Sum of degrees of all vertices is even  
   a. P Only  
   b. Q Only  
   c. Both P and Q  
   d. Neither P nor Q

   answer: c — Both P and Q  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Both P and Q.** Both statements follow from the *Handshaking Lemma*: in any undirected graph the sum of all vertex degrees equals twice the number of edges.

   **Why it is right:** The *degree* of a vertex is the number of edges touching it. Every edge has two ends, so each edge adds 1 to the degree of **two** vertices (a self-loop adds 2 to one vertex). Therefore:

   $$\sum \deg(v) = 2 \times |E|$$

   - **Q is true:** 2 × |E| is always an even number, so the degree sum is even.
   - **P is true:** Split the sum into even-degree vertices and odd-degree vertices. The even-degree part is even. Since the total is even, the odd-degree part must also be even. A sum of odd numbers is even only when there is an **even count** of them. So the number of odd-degree vertices is even.

   ![Undirected graph whose vertices are labelled with their degrees 1, 3, 3, 2, 2, 5 and 0, including a self-loop](images/data-structure-vertex-degrees-loop.svg)
   *Figure: Degrees add up to 16 = 2 × 8 edges, and there are four odd-degree vertices (1, 3, 3, 5), an even count. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **a. P only** and **b. Q only** each miss one true statement.
   - **d. Neither** is wrong because both are proved above.

   **Remember for the exam:**
   - Sum of degrees = **2E**. Example: a graph with 10 edges has degree sum 20.
   - A graph with an **odd number of odd-degree vertices cannot exist**.
   - Directed graph: sum of in-degrees = sum of out-degrees = E.
   - Euler circuit: all degrees even; Euler path: exactly 0 or 2 odd-degree vertices.
   - $K_n$: every vertex has degree n − 1, so degree sum = n(n − 1).

   </details>

19. **To implement Dijkstra's shortest path algorithm on unweighted graph is so that it runs in linear time, the data structure to be used is-** *[Combined 6 Bank Assistant Programmer 2021 nipu bhai mcq 163], [nipu bhai mcq clouditorg exam]*  
   (a) Queue  
   (b) Stack  
   (c) Heap  
   (d) B-Tree

   answer: a — Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Queue.** On an unweighted graph, Dijkstra's priority queue can be replaced by a simple FIFO queue, which turns the algorithm into BFS and makes it run in linear time O(V + E).

   **Why it is right:** Normal Dijkstra uses a *priority queue* (a min-heap) to pick the vertex with the smallest distance, which costs O(log V) per operation, giving O((V + E) log V) in total.

   In an *unweighted* graph every edge has the same weight (think of it as 1). Then vertices are discovered in increasing order of distance automatically: all vertices at distance 1, then all at distance 2, and so on. A plain FIFO **queue** (First-In-First-Out) already gives them out in the right order, so no heap is needed. Each insert and remove is O(1), and the whole run is **O(V + E)**, which is linear time. Dijkstra with a queue on an unweighted graph is exactly **Breadth-First Search (BFS)**.

   **Why the other options are wrong:**
   - **Stack** (Last-In-First-Out) gives Depth-First Search, which does not find shortest paths.
   - **Heap** works, but each operation costs O(log V), so the total is not linear.
   - **B-Tree** is a balanced search tree for disk-based storage such as database indexes; it is not used here.

   **Remember for the exam:**

   | Graph type | Shortest-path method | Data structure | Time |
   |---|---|---|---|
   | Unweighted | BFS | Queue | O(V + E) |
   | Weights 0 or 1 | 0-1 BFS | Deque | O(V + E) |
   | Non-negative weights | Dijkstra | Min-heap (priority queue) | O((V + E) log V) |
   | Negative weights | Bellman-Ford | Arrays | O(V·E) |

   - This is GATE CS 2006, and the official answer is Queue.

   </details>

20. **In the following graph, determine the cost of the shortest path between node 1 to node 4** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
    ```
    (1)
    2/   \3
    v     v
    (3)   (2)
    |-7   |1
    v     v
    (4)
    ```
    a) 0  
    b) 4  
    c) -5  
    d) -∞

   answer: c — -5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) -5.** Following the figure, the path 1 → 3 → 4 costs 2 + (−7) = −5, which beats the path 1 → 2 → 4 with cost 3 + 1 = 4.

   **Why it is right:** The *cost* of a path is the sum of the weights of its edges. The shortest path is the one with the smallest total cost, even if that total is negative. From the figure, there are two ways to go from node 1 to node 4:

   | Path | Cost |
   |---|---|
   | 1 → 3 → 4 | 2 + (−7) = **−5** |
   | 1 → 2 → 4 | 3 + 1 = 4 |

   −5 is smaller than 4, so the shortest path cost is **−5**. The graph has a negative *edge* but no negative *cycle* (a loop whose total weight is below zero), so the shortest path is well defined.

   **Why the other options are wrong:**
   - **0** is the cost from a node to itself, not from 1 to 4.
   - **4** is the cost of the other path, 1 → 2 → 4, which is longer.
   - **∞ / −∞**: ∞ would mean node 4 is unreachable; −∞ would mean a negative cycle lets the cost drop forever. Neither is true here.

   **Remember for the exam:**
   - **Dijkstra fails with negative edges**, because it fixes a vertex's distance too early.
   - **Bellman-Ford** handles negative edges: it relaxes all edges V − 1 times, O(V·E). One more round that still improves a distance means a **negative cycle** exists.
   - **Floyd-Warshall** also allows negative edges (all pairs, O(V³)).
   - In an **undirected** graph, one negative edge already forms a negative cycle (go back and forth on it).

   </details>

21. **Suppose you have compiled undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 163], [nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 1

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 16.** The question means a *complete* undirected graph with 4 nodes ("compiled" is a typo). By Cayley's formula it has $4^{4-2} = 16$ spanning trees, and if all edges have equal weight, all 16 are minimum spanning trees.

   **Why it is right:** A *spanning tree* of a connected graph is a tree that includes **all** the vertices and uses exactly n − 1 edges, with no cycle. A *Minimum Spanning Tree* (MST) is a spanning tree whose total edge weight is as small as possible.

   *Cayley's formula* says that the complete graph $K_n$ (every pair of vertices joined) has $n^{n-2}$ different spanning trees. For n = 4: $4^{4-2} = 4^2 = 16$.

   How many of these are *minimum*? If all edge weights are different, the MST is unique (only 1). But the question asks for the **maximum** possible. That happens when every edge has the **same** weight: then all 16 spanning trees have the same total weight, so all 16 are MSTs.

   ![All labelled trees on 2, 3 and 4 vertices: 1 tree for 2 vertices, 3 trees for 3 vertices and 16 trees for 4 vertices](images/data-structure-cayley-labeled-trees-2-4.png)
   *Figure: Cayley's formula in pictures. Four labelled vertices give 16 different trees. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **4** is the number of vertices (also the number of spanning trees of a 4-cycle), not of $K_4$.
   - **8** has no basis in the formula.
   - **1** is the number of MSTs only when all edge weights are distinct, which is the *minimum*, not the maximum.

   **Remember for the exam:**

   | n | Spanning trees of $K_n$ = $n^{n-2}$ |
   |---|---|
   | 2 | 1 |
   | 3 | 3 |
   | 4 | 16 |
   | 5 | 125 |
   | 6 | 1296 |

   - A spanning tree of n vertices always has **n − 1 edges**.
   - Distinct edge weights → MST is **unique**.
   - MST algorithms: **Kruskal** (sort edges, add if no cycle, uses Union-Find) and **Prim** (grow one tree from a start vertex, uses a min-heap); both greedy, O(E log V).

   </details>

22. **Which algorithm will be the most efficient to find out the shortest path between two given nodes in an undirected weighted graph?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
    a) Breadth First Search  
    b) Depth First Search  
    c) Dijkstra's algorithm  
    d) Floyd-Warshall algorithm

   answer: c — Dijkstra's algorithm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Dijkstra's algorithm.** For one pair of nodes in a weighted graph (with non-negative weights, as normal road-like weights are), Dijkstra's algorithm is the most efficient choice among the options.

   **Why it is right:** Dijkstra's algorithm starts at the source, always expands the closest unvisited vertex next, and updates neighbour distances (called *relaxing* edges). With a min-heap it runs in O((V + E) log V). For a single target, it can even **stop early** as soon as the target vertex is taken out of the heap, because its distance is then final. An undirected weighted graph is handled by treating each edge as two directed edges with the same weight.

   **Why the other options are wrong:**
   - **a) BFS** minimises the *number of edges*, not the total weight. In a weighted graph a path with more edges can be cheaper, so BFS can give the wrong answer.
   - **b) DFS** gives no shortest-path guarantee at all.
   - **d) Floyd-Warshall** computes shortest paths between **all** pairs in O(V³). It gives the right answer, but doing all that work for one pair is wasteful, so it is not the most efficient.

   **Remember for the exam:**
   - One source, non-negative weights → **Dijkstra**.
   - One source, negative weights allowed → **Bellman-Ford**.
   - All pairs → **Floyd-Warshall** (or run Dijkstra from every vertex on sparse graphs).
   - Unweighted → **BFS**.
   - With a good distance estimate (heuristic) to the goal → **A\*** search, an extension of Dijkstra.
   - Dijkstra and Prim look similar (both use a min-heap), but Prim builds an MST, not shortest paths.

   </details>

23. **Which of the following techniques/algorithms cannot be used to detect cycles in an undirected and unweighted graph?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) Disjoint Set Data Structure  
   b) Breadth First Search  
   c) Depth First Search  
   d) Floyd-Warshall algorithm

   answer: d — Floyd-Warshall algorithm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Floyd-Warshall algorithm.** Floyd-Warshall is an all-pairs shortest-path algorithm; it is not a method for detecting cycles in an undirected, unweighted graph, while the other three are standard cycle-detection methods.

   **Why it is right:** A *cycle* is a path that starts and ends at the same vertex without reusing an edge.
   - **DFS (Depth-First Search):** while exploring, if we meet a neighbour that is already visited and is **not the parent** we came from, we have found a cycle.
   - **BFS (Breadth-First Search):** the same parent check, but using a queue instead of recursion.
   - **Disjoint Set (Union-Find):** start with every vertex in its own set. For each edge (u, v), if u and v are already in the same set, this edge closes a cycle; otherwise merge (union) their sets. This is the same check Kruskal's algorithm uses.

   **Floyd-Warshall** fills a table of shortest distances between all pairs. Its only cycle use is finding a *negative-weight* cycle in a weighted directed graph (a negative value on the diagonal). In an undirected, unweighted graph every edge u–v already looks like a tiny "cycle" u → v → u, so the diagonal check tells us nothing useful.

   **Why the other options are wrong:**
   - **a) Disjoint Set**, **b) BFS** and **c) DFS** can all detect cycles in an undirected graph, so they are not the answer.

   **Remember for the exam:**

   | Graph | Cycle detection method | Key idea |
   |---|---|---|
   | Undirected | DFS / BFS | visited neighbour that is not the parent |
   | Undirected | Union-Find | both ends of an edge already in the same set |
   | Directed | DFS with colours / recursion stack | a **back edge** to a vertex still on the stack |
   | Directed | Kahn's topological sort | not all vertices get removed |
   | Weighted, negative cycle | Bellman-Ford / Floyd-Warshall | distance still improves / negative diagonal |

   - DFS/BFS cycle detection runs in O(V + E).

   </details>

24. **A graph having an edge from each vertex to every other vertex is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
    A) Tightly connected  
    B) Strongly connected  
    C) Weakly connected  
    D) Loosely connected

   answer: B — Strongly connected  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Strongly connected** (the printed key). If every vertex has an edge to every other vertex, you can reach any vertex from any other vertex, so the graph is strongly connected. The precise textbook name for such a graph is a **complete graph**, which is not among the options.

   **Why it is right:** A directed graph is *strongly connected* when there is a directed path from every vertex to every other vertex. In the graph described here, every vertex has a **direct edge** to every other vertex. A direct edge is the shortest possible path, so every vertex can reach every other one in a single step. The graph therefore meets the definition of strongly connected. Of the four options, it is the only standard graph-theory term that correctly describes this graph.

   Note on the alternative: this question is copied from a popular online MCQ set (Sanfoundry, "Directed Graph" section). That set's key is A) *Tightly connected*. But "tightly connected" is not a term defined in graph-theory textbooks. Also, "strongly connected" is a wider idea: a strongly connected graph only needs a *path* between vertices, not a direct edge. For example, the cycle 1 → 2 → 3 → 1 is strongly connected, but 1 has no direct edge to 3. So, if your exam copies that online set, expect its key to be A.

   **Why the other options are wrong:**
   - **A) Tightly connected**: not a standard graph-theory term; it appears only in that online MCQ set's answer key.
   - **C) Weakly connected**: a directed graph that is connected only after you ignore the arrow directions. That is far weaker than an edge between every pair.
   - **D) Loosely connected**: not a standard graph-theory term.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Complete graph $K_n$ | every pair of vertices has a direct edge; n(n − 1)/2 edges if undirected, n(n − 1) if directed |
   | Connected (undirected) | a path exists between every pair of vertices |
   | Strongly connected (directed) | a directed path exists from every vertex to every other vertex |
   | Weakly connected (directed) | connected only after ignoring edge directions |
   | Strongly connected component | largest strongly connected part of a graph; found by Kosaraju's or Tarjan's algorithm |

   - Every complete directed graph is strongly connected, but a strongly connected graph need not be complete.

   </details>

25. **The degree of any vertex of a graph is:** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
    A) Number of Vertices in a Graph  
    B) Number of vertices incident with the Vertex  
    C) Number of Vertices Adjacent to The Vertex  
    D) Number of edges incident to the vertex of the graph

   answer: D — Number of edges incident to the vertex of the graph  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Number of edges incident to the vertex of the graph.** The degree of a vertex is the number of edges that touch it (are *incident* to it), with a self-loop counted twice.

   **Why it is right:** An edge is *incident* to a vertex when the vertex is one of the edge's two ends. The *degree* deg(v) counts these edges. A *self-loop* (an edge from v back to v) has both ends at v, so it adds **2** to the degree. This convention keeps the Handshaking Lemma true: the sum of all degrees equals twice the number of edges.

   **Why the other options are wrong:**
   - **A) Number of vertices in a graph** is the *order* of the graph, not the degree of one vertex.
   - **B) Number of vertices incident with the vertex** mixes up the words: edges are incident to vertices; vertices are *adjacent* to each other.
   - **C) Number of vertices adjacent to the vertex** counts *neighbours*. In a simple graph this equals the degree, but with multiple edges or self-loops it does not. For example, a vertex joined to one neighbour by two parallel edges has degree 2 but only 1 adjacent vertex. So the exact definition is the edge count.

   **Remember for the exam:**
   - Sum of all degrees = **2 × number of edges** (Handshaking Lemma), so the number of odd-degree vertices is always even.
   - Directed graph: **in-degree** = edges coming in, **out-degree** = edges going out; total degree = in + out.
   - Degree 0 → *isolated* vertex; degree 1 → *pendant* (leaf) vertex.
   - In $K_n$, every vertex has degree n − 1.
   - A graph where all vertices have the same degree k is called *k-regular*.

   </details>

26. **The algorithm is used to find the shortest path in a positive weighted graph.** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) Prim’s  
   (b) Kruskal’s  
   (c) Dijkstra’s  
   (d) DFS

   answer: c — Dijkstra’s  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Dijkstra's.** Dijkstra's algorithm finds the shortest path from a source vertex to every other vertex when all edge weights are positive (or zero).

   **Why it is right:** Dijkstra keeps a tentative distance for each vertex (0 for the source, ∞ for the rest). It repeatedly picks the unvisited vertex with the smallest distance, makes that distance final, and *relaxes* its edges: if going through this vertex gives a neighbour a shorter distance, update it. Because weights are positive, a distance that has been made final can never be improved later. That is exactly why the question says "positive weighted graph".

   **Why the other options are wrong:**
   - **(a) Prim's** and **(b) Kruskal's** build a *Minimum Spanning Tree*, a tree that connects all vertices with minimum total weight. The path between two vertices inside an MST is not always the shortest path.
   - **(d) DFS** explores one branch deeply and does not guarantee the shortest path.

   **Remember for the exam:**

   | Algorithm | Problem it solves | Negative edges? | Time |
   |---|---|---|---|
   | BFS | Single-source shortest path, **unweighted** graph | Not applicable | O(V + E) |
   | Dijkstra | Single-source shortest path, **non-negative** weights | No | O((V + E) log V) with a min-heap |
   | Bellman-Ford | Single-source shortest path, any weights | Yes, and detects negative cycles | O(V · E) |
   | Floyd-Warshall | **All-pairs** shortest paths | Yes (no negative cycles) | O(V³) |
   | Prim / Kruskal | Minimum Spanning Tree (not shortest path) | — | O(E log V) |

   </details>

## Searching Algorithms (22)

1. **Consider a sorted array containing 1024 elements. Approximately how many comparisons are required in the worst case for binary search?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) 10  
   (b) 32  
   (c) 512  
   (d) 1024

   answer: a — 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 10.** Binary search halves the search range after every comparison, so for n = 1024 = 2¹⁰ it needs about $\log_2 1024 = 10$ comparisons in the worst case.

   **Why it is right:** *Binary search* works on a sorted array. It compares the target with the middle element. If they are equal, it stops. If the target is smaller, it keeps only the left half; if larger, only the right half. Every comparison cuts the range in half:

   1024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1

   That is 10 halvings, so about **10** comparisons, which is $\log_2 n$. (Counted exactly, the worst case is $\lfloor \log_2 n \rfloor + 1 = 11$ comparisons, because one last check is made on the final single element. The question says "approximately", and 10 is the closest option.)

   ![Binary search for 7 in a sorted array of ten numbers: each step checks the middle element and discards half of the array](images/algorithm-binary-search-steps.webp)
   *Figure: Binary search discards half of the remaining array at every step. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) 32** is $\sqrt{1024}$, the step size of *jump search*, not binary search.
   - **(c) 512** is n/2, the average for *linear search*.
   - **(d) 1024** is n, the worst case of *linear search*.

   **Remember for the exam:**
   - Binary search: best O(1), average and worst **O(log n)**; space O(1) iterative, O(log n) recursive.
   - Quick values: n = 1000 → about 10; n = 10⁶ → about 20; n = 10⁹ → about 30 comparisons.
   - Needs **sorted** data and **random access** (array).
   - Mid formula that avoids overflow: `mid = low + (high - low) / 2`.

   </details>

2. **Which searching algorithm requires sorted data?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Linear  
    খ) Binary  
    গ) Sequential  
    ঘ) Hash

   answer: খ — Binary  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Binary.** Binary search works only on sorted data, because it decides which half to throw away by comparing the target with the middle element.

   **Why it is right:** Binary search looks at the middle element. If the target is smaller, it continues in the left half; if larger, in the right half. This decision is correct **only if** all smaller values are on the left and all larger values are on the right, which is true only when the data is sorted. On unsorted data it may discard the half that holds the target.

   **Why the other options are wrong:**
   - **Linear** search checks elements one by one from the start, so it works on any order.
   - **Sequential** search is just another name for linear search.
   - **Hash** search uses a hash function to jump straight to a bucket; it needs a hash table, not sorted data.

   **Remember for the exam:**

   | Search | Needs sorted data? | Worst-case time |
   |---|---|---|
   | Linear / Sequential | No | O(n) |
   | Binary | Yes | O(log n) |
   | Interpolation | Yes (and evenly spread) | O(n), average O(log log n) |
   | Jump | Yes | O(√n) |
   | Hashing | No (needs hash table) | O(1) average, O(n) worst |

   </details>

3. **Which one is an example of a palindrome?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Argentina  
    খ) Brazil  
    গ) 1234321  
    ঘ) 1024

   answer: গ — 1234321  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 1234321.** A palindrome reads the same forwards and backwards, and 1234321 reversed is still 1234321.

   **Why it is right:** A *palindrome* is a word, number or sequence that stays the same when you reverse it. Check 1234321 by comparing digits from both ends: 1 = 1, 2 = 2, 3 = 3, and the middle digit 4 stands alone. Every pair matches, so it is a palindrome.

   **Why the other options are wrong:**
   - **Argentina** reversed is "anitnegra".
   - **Brazil** reversed is "lizarb".
   - **1024** reversed is 4201.

   **Remember for the exam:**
   - Two-pointer check: put one pointer at the start and one at the end, compare, move both inward. Time O(n), extra space O(1).
   - For a number: reverse it with `rev = rev * 10 + n % 10; n = n / 10;` and compare `rev` with the original.
   - A **stack** can also check a palindrome: push all characters, then pop them; the popped order is the reverse.
   - Examples: "madam", "level", "racecar", 121, 12321.

   </details>

4. **What are the advantages of Linear Search over Binary Search?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) The array is ordered.  
   (b) Less number of comparison  
   (c) less time and space complexity  
   (d) Linear search can be used irrespective of whether the array is sorted or not

   answer: d — Linear search can be used irrespective of whether the array is sorted or not  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Linear search can be used irrespective of whether the array is sorted or not.** Linear search has no precondition on the data, while binary search works only on sorted data.

   **Why it is right:** *Linear search* (also called sequential search) checks the elements one by one from the start until it finds the target or reaches the end. It never uses the order of the elements, so it works on sorted and unsorted arrays alike. It also works on a linked list, where you cannot jump straight to the middle. *Binary search* needs the data to be sorted and needs random access to the middle element. If the data is unsorted and you search only once, sorting first (O(n log n)) costs more than one linear search (O(n)).

   **Why the other options are wrong:**
   - **(a) The array is ordered** is a requirement of **binary** search, not an advantage of linear search.
   - **(b) Less number of comparisons** is false: linear search needs up to n comparisons, binary search only about log₂ n.
   - **(c) Less time and space complexity** is false: linear search is O(n) time vs O(log n) for binary; both use O(1) extra space (iterative).

   **Remember for the exam:**

   | Point | Linear search | Binary search |
   |---|---|---|
   | Data must be sorted? | No | Yes |
   | Worst-case time | O(n) | O(log n) |
   | Best case | O(1) | O(1) |
   | Works on linked list? | Yes | Not efficiently |
   | Approach | Sequential | Divide and conquer |

   </details>

5. **Linear search is also called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) Random Search  
   b) Sequential search  
   c) Perfect search  
   d) None

   answer: b — Sequential search  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Sequential search.** Linear search is also called sequential search because it checks the elements in sequence, one after another.

   **Why it is right:** Linear search starts at the first element and compares each element with the target in order. It stops when it finds a match (and returns the position) or when it reaches the end (target not found). Because it moves through the list step by step in sequence, it is called *sequential search*. It works on sorted or unsorted data and on arrays or linked lists.

   **Why the other options are wrong:**
   - **a) Random search** is not another name for linear search; linear search does not pick positions at random.
   - **c) Perfect search** is not a standard algorithm name.
   - **d) None** is wrong because "sequential search" is the correct alternative name.

   **Remember for the exam:**
   - Time: best **O(1)** (first element), average and worst **O(n)**.
   - Space: **O(1)** extra.
   - Average comparisons for a successful search: about (n + 1)/2.
   - *Sentinel linear search* puts the target at the end of the array to remove the "end of array" check in each step.
   - Binary search is also called *half-interval search* or *logarithmic search*.

   </details>

6. **Which of the following is not the required condition for a binary search algorithm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) The list must be sorted  
   (b) There should be direct access to the middle element in any sub list  
   (c) There must be a mechanism to delete and/or insert elements in the list.  
   (d) Number values should only be present

   answer: c — There must be a mechanism to delete and/or insert elements in the list.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) There must be a mechanism to delete and/or insert elements in the list.** Binary search only reads the list; it never inserts or deletes, so an insert/delete mechanism is not a requirement.

   **Why it is right:** Binary search repeatedly compares the target with the middle element and throws away half of the list. For that it needs only two things:
   - **The list must be sorted**, so that one comparison tells us which half can hold the target.
   - **Direct (random) access to the middle element** of any sub-list, so that finding the middle takes O(1). That is why binary search suits arrays, not linked lists.

   Inserting or deleting elements is a separate job of the data structure. Binary search works perfectly on a fixed, read-only sorted array.

   **Why the other options are wrong:**
   - **(a) The list must be sorted** is a real requirement.
   - **(b) Direct access to the middle element** is a real requirement.
   - **(d) Number values should only be present** is also not truly required, because binary search works on any data that can be compared and sorted, such as strings in dictionary order. However, the standard answer key for this question is (c), since (d) looks like an extra line added to the original question whose fourth option was "None of the above".

   **Remember for the exam:**
   - Binary search: O(log n) time, O(1) space (iterative).
   - On a linked list, finding the middle costs O(n), so binary search loses its advantage.
   - Sorted array: search O(log n), but insert/delete O(n) because elements must be shifted.
   - For fast search **and** fast insert/delete, use a balanced BST (AVL, Red-Black): O(log n) for all three.

   </details>

7. **What is the worst case time complexity of linear search algorithm?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) O(1)  
   (খ) O(n)  
   (গ) O(log n)  
   (ঘ) O(n²)

   answer: খ — O(n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) O(n).** In the worst case, linear search must compare the target with all n elements, so its worst-case time is O(n).

   **Why it is right:** Linear search checks elements one by one from the start. The worst case happens when the target is the **last** element or is **not in the list at all**. Then every one of the n elements is checked, giving n comparisons, which is O(n). The time grows in a straight line with the input size, which is where the name "linear" comes from.

   **Why the other options are wrong:**
   - **O(1)** is the **best** case, when the target is the very first element.
   - **O(log n)** is the worst case of **binary** search on sorted data.
   - **O(n²)** is the worst case of simple sorting algorithms like bubble, selection and insertion sort, not of a single search.

   **Remember for the exam:**

   | Algorithm | Best | Average | Worst |
   |---|---|---|---|
   | Linear search | O(1) | O(n) | O(n) |
   | Binary search | O(1) | O(log n) | O(log n) |
   | Hash table lookup | O(1) | O(1) | O(n) |
   | BST search | O(1) | O(log n) | O(n) (skewed tree) |
   | Balanced BST (AVL) | O(1) | O(log n) | O(log n) |

   - Linear search uses O(1) extra space.

   </details>

8. **Which of the following search algorithm requires less memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) Optimal Search  
   (খ) Breadth-First Search  
   (গ) Depth First Search  
   (ঘ) Linear Search

   answer: গ — Depth First Search  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Depth First Search.** Among these search strategies, DFS needs the least memory, because it stores only the current path from the start node, not a whole level of nodes like BFS.

   **Why it is right:** This is an Artificial Intelligence search question, where a problem is solved by searching a tree of states.
   - **DFS (Depth-First Search)** goes deep along one branch and backtracks. It keeps only the nodes on the current path (plus their unexplored siblings) on a **stack**. Memory is **O(b·d)**, where b is the branching factor (children per node) and d is the depth. This grows only *linearly* with depth.
   - **BFS (Breadth-First Search)** explores level by level with a **queue**. It must hold an entire level in memory, which is **O(b^d)** nodes. This grows *exponentially*, so BFS usually runs out of memory first.

   **Why the other options are wrong:**
   - **Optimal Search** is not one algorithm. Optimal methods such as uniform-cost search or A\* keep large frontiers in memory, like BFS.
   - **Breadth-First Search** needs the most memory, as explained above.
   - **Linear Search** is a simple array search, not a state-space search strategy; it is not what this AI comparison is about.

   **Remember for the exam:**

   | Strategy | Complete? | Optimal? | Space |
   |---|---|---|---|
   | BFS | Yes (finite b) | Yes (equal step costs) | O(b^d) |
   | DFS | No (infinite depth) | No | O(b·m), m = max depth |
   | Depth-limited | No | No | O(b·l) |
   | Iterative deepening DFS | Yes | Yes (equal step costs) | O(b·d) |
   | Uniform cost | Yes | Yes | large, like BFS |

   - Iterative deepening combines BFS's completeness with DFS's low memory.

   </details>

9. **Which searching algorithm can take O (1) time to find a data from a list?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Tree search  
   b) Linear Search  
   c) Binary Search  
   d) Hashing

   answer: d — Hashing  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Hashing.** Hashing can find an item in O(1) time on average, because a hash function jumps straight to the place where the item is stored.

   **Why it is right:** In hashing, a *hash function* turns the search key into an array index. For example, with `h(key) = key % 10`, the key 47 goes to slot 7. To search for 47 later, we compute `h(47) = 7` again and look at slot 7 directly. No scanning and no halving is needed, so the time does not grow with the number of items. This is called *constant time*, written O(1).

   When two keys land on the same slot, it is called a *collision*. Collisions are handled by chaining or open addressing. With many collisions the worst case can become O(n), but with a good hash function the average stays O(1).

   ![Keys go into a hash function, which maps each key to an index in the hash table](images/data-structure-hashing-components.webp)
   *Figure: Components of hashing — key, hash function and hash table. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Tree search:** a balanced binary search tree takes O(log n); an unbalanced one can take O(n).
   - **(b) Linear search:** checks items one by one, O(n).
   - **(c) Binary search:** halves the list each step, O(log n).

   **Remember for the exam:**
   - Hashing: average O(1) search, insert and delete; worst case O(n).
   - Collision handling: *separate chaining* (linked list per slot) and *open addressing* (linear probing, quadratic probing, double hashing).
   - *Load factor* α = number of keys / table size. Lower α means fewer collisions.
   - Linear O(n) > Binary O(log n) > Hashing O(1) — from slowest to fastest search.

   </details>

10. **In binary search, what is the average number of comparison required for search an element in a list if the number of elements is n–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2/n  
   b) n  
   c) log2n  
   d) n - 1

   answer: c — log2n  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) log₂n.** Binary search cuts the search range in half after every comparison, so it needs about log₂n comparisons.

   **Why it is right:** *Binary search* works on a sorted list. It compares the target with the middle item. If the target is smaller, it keeps only the left half; if larger, only the right half. So the range shrinks like this:

   n → n/2 → n/4 → … → 1

   After k comparisons the range has n/2ᵏ items. It becomes 1 item when n/2ᵏ = 1, that is k = log₂n. The exact average for a successful search is a little less (about log₂n − 1), but its order is log₂n, and that is the only option that fits.

   ![Binary search for 7 in a sorted array: low, middle and high move and half the array is discarded each step](images/algorithm-binary-search-steps.webp)
   *Figure: Binary search discards half of the array at each step. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 2/n:** gets smaller as n grows, which is impossible for a search.
   - **(b) n:** this is the worst case of linear search.
   - **(d) n − 1:** also a linear count, not binary search.

   **Remember for the exam:**

   | Search | Needs sorted data? | Best | Average | Worst |
   |---|---|---|---|---|
   | Linear search | No | O(1) | O(n) | O(n) |
   | Binary search | Yes | O(1) | O(log n) | O(log n) |
   | Hashing | No (needs a hash table) | O(1) | O(1) | O(n) |

   - Binary search space: O(1) iterative, O(log n) recursive (call stack).
   - Max comparisons in binary search = $\lceil \log_2(n+1) \rceil$.
   - Binary search needs **random access** (an array), so it is not efficient on a linked list.

   </details>

11. **The Average-case Time Complexity of the binary search algorithm is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 933]*  
   (a) O(n/2 logn)  
   (b) O(n log n)  
   (c) O(log n)  
   (d) O(1)

   answer: c — O(log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) O(log n).** On average, binary search finishes in O(log n) time because each comparison throws away half of the remaining items.

   **Why it is right:** *Time complexity* tells how the running time grows as the input size n grows. Binary search looks at the middle of a sorted array. If it is not the target, half of the array is ignored from then on. A range of n items can be halved only about log₂n times before one item is left. So both the average case and the worst case are O(log n). The best case is O(1), when the very first middle item is the target.

   Example: for n = 1,000,000, binary search needs about 20 comparisons, while linear search needs about 500,000 on average.

   **Why the other options are wrong:**
   - **(a) O(n/2 log n):** not a standard bound for any search; it grows faster than linear.
   - **(b) O(n log n):** the time of good sorting algorithms like merge sort, not of searching.
   - **(d) O(1):** only the best case of binary search, and the average case of hashing.

   **Remember for the exam:**

   | Search | Needs sorted data? | Best | Average | Worst |
   |---|---|---|---|---|
   | Linear search | No | O(1) | O(n) | O(n) |
   | Binary search | Yes | O(1) | O(log n) | O(log n) |
   | Hashing | No (needs a hash table) | O(1) | O(1) | O(n) |

   - Binary search space: O(1) iterative, O(log n) recursive (call stack).
   - Max comparisons in binary search = $\lceil \log_2(n+1) \rceil$.
   - Binary search needs **random access** (an array), so it is not efficient on a linked list.

   </details>

12. **The binary search algorithm is used to search for a given item when items are sorted. If the number of items is 1 million, which of the following is the closest to the maximum number of comparisons required to find the item.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) 15  
   (b) 20  
   (c) 25  
   (d) 30

   answer: b — 20  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 20.** Binary search needs at most about log₂n comparisons, and log₂(1,000,000) ≈ 19.93, which rounds up to 20.

   **Why it is right:** Each comparison in binary search halves the number of items still in play. So the question is: how many times can we halve 1,000,000 before only one item is left?

   - Step 1: $\log_2(10^6) = 6 \times \log_2 10 = 6 \times 3.32 \approx 19.93$
   - Step 2: the count must be a whole number, so we round up: 20.
   - Step 3 (check with powers of 2): $2^{19} = 524{,}288$ is less than 1,000,000, but $2^{20} = 1{,}048{,}576$ is more. So 20 halvings are enough, and 19 are not.

   So the maximum number of comparisons is 20.

   **Why the other options are wrong:**
   - **(a) 15:** $2^{15} = 32{,}768$, far too small for a million items.
   - **(c) 25 and (d) 30:** $2^{25}$ ≈ 33 million and $2^{30}$ ≈ 1 billion; more comparisons than needed.

   **Remember for the exam:**

   | n | Max comparisons (binary search) |
   |---|---|
   | 1,000 | 10 |
   | 1,000,000 | 20 |
   | 1,000,000,000 | 30 |

   - Quick rule: $2^{10} \approx 1000$, so every factor of 1000 adds about 10 comparisons.
   - Formula: max comparisons = $\lceil \log_2(n+1) \rceil$.
   - Linear search on the same million items: up to 1,000,000 comparisons.

   </details>

13. **Suppose you searching student data using student number as the key. Which of following arrangement of the student data is suited for binary search?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 942]*  
    a. Student data are arranged in the positions indicated by the student numbers hash values.  
    b. Student data are arranged randomly irrespective of the student numbers.  
    c. Student data are arranged in ascending order of student numbers.  
    d. Student data are arranged in the order of the cell addresses of the student numbers' locations.

   answer: c — Student data are arranged in ascending order of student numbers.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Student data are arranged in ascending order of student numbers.** Binary search only works when the data are sorted by the search key.

   **Why it is right:** The *search key* is the value we look for — here, the student number. Binary search compares the target number with the middle record. If the target is smaller, it goes left; if larger, it goes right. This decision is correct only if all smaller student numbers are on the left and all larger ones on the right. That is exactly what "sorted in ascending order of student number" guarantees. The data must also be stored where any position can be reached directly (an array), so the middle can be found in one step.

   **Why the other options are wrong:**
   - **(a) Arranged by hash values:** this is a *hash table*. It is searched by computing the hash again, not by binary search. Hash order is not sorted order.
   - **(b) Random order:** with no order, going "left" or "right" means nothing; only linear search works.
   - **(d) Order of cell addresses:** memory addresses have no link to the size of the student number, so the data are still not sorted by the key.

   **Remember for the exam:**
   - Binary search pre-conditions: (i) data **sorted** by the key, (ii) **random access** (array).
   - Unsorted data → linear search, O(n), or sort first in O(n log n).
   - Hash-arranged data → hashing, average O(1).
   - Binary search on a linked list is slow because finding the middle takes O(n).

   </details>

14. **The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*  
    a. Θ(n)  
    b. Θ(log n)  
    c. Θ(log*n)  
    d. Θ(1)

   answer: b — Θ(log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Θ(log n).** Two binary searches are enough to count how many times a value appears in a sorted array, so the answer is Θ(log n).

   **Why it is right:** An element that appears more than n/2 times is called a *majority element*. In a sorted array, equal values sit next to each other in one block. A block longer than n/2 must cover the middle index. So:

   - Step 1: the only possible candidate is `x = A[n/2]` — one look, O(1).
   - Step 2: use binary search to find the **first** index of x — O(log n).
   - Step 3: check whether `A[first + n/2]` is also x (or use a second binary search for the last index). If yes, x appears more than n/2 times.

   Total work is O(log n). GATE CS 2008 asked this exact question, and its official answer is Θ(log n). We cannot go below log n, because finding where a block starts in a sorted array is itself a search problem.

   **Why the other options are wrong:**
   - **(a) Θ(n):** a plain scan works, but it ignores the sorted order, so it is not the minimum.
   - **(c) Θ(log* n):** log-star grows far slower than log n; no comparison method can find a block boundary that fast.
   - **(d) Θ(1):** checking `A[n/2]` gives only a candidate; we still need to count it.

   **Remember for the exam:**
   - First/last occurrence of x in a sorted array: binary search, O(log n).
   - Count of x in a sorted array = last − first + 1, still O(log n).
   - Majority element in an **unsorted** array: Boyer–Moore voting algorithm, O(n) time, O(1) space.

   </details>

15. **Which of the following operations is not O(1) for an array of sorted data. You may assume that array elements are distinct.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
    a. Find the ith largest element  
    b. Delete an element  
    c. Find the ith smallest element  
    d. All of the above

   answer: b — Delete an element  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Delete an element.** Deleting from a sorted array needs shifting of the elements after it, so it takes O(n) time, not O(1).

   **Why it is right:** An *array* stores items in consecutive memory cells, so any index can be read in O(1) time. When the array is sorted (smallest first) and the elements are distinct:

   - the i-th smallest element is simply `A[i-1]` — O(1);
   - the i-th largest element is simply `A[n-i]` — O(1).

   But to **delete** an element, we must first find it and then close the gap. Every element after it moves one place left to keep the array sorted and without holes. In the worst case (deleting the first element) that is n − 1 moves, so deletion is O(n).

   **Why the other options are wrong:**
   - **(a) Find the i-th largest:** direct index `A[n-i]`, O(1).
   - **(c) Find the i-th smallest:** direct index `A[i-1]`, O(1).
   - **(d) All of the above:** wrong, because (a) and (c) are O(1).

   **Remember for the exam:**

   | Operation on a sorted array | Time |
   |---|---|
   | Access by index, min, max, i-th smallest/largest | O(1) |
   | Search | O(log n) (binary search) |
   | Insert / delete (keep it sorted) | O(n) (shifting) |

   - On an **unsorted** array, finding the i-th smallest takes O(n) on average (quickselect).
   - On a linked list, delete after you hold the node is O(1), but access by index is O(n).

   </details>

16. **The order of the binary search algorithm is** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 151]*  
   (a) n  
   (b) n²  
   (c) nlog(n)  
   (d) log(n)

   answer: d — log(n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) log(n).** Binary search halves the search range at every step, so its order of growth is log n.

   **Why it is right:** The *order* of an algorithm means how its running time grows with input size n (Big-O). Binary search works on a sorted array. It checks the middle element and then keeps only one half. After one step n items become n/2, after two steps n/4, and so on. The range reaches one item after about log₂n steps. So the order is O(log n).

   **Why the other options are wrong:**
   - **(a) n:** this is linear search.
   - **(b) n²:** this is the order of simple sorts like bubble sort or selection sort.
   - **(c) n log(n):** this is the order of merge sort, heap sort and average quick sort.

   **Remember for the exam:**

   | Search | Needs sorted data? | Best | Average | Worst |
   |---|---|---|---|---|
   | Linear search | No | O(1) | O(n) | O(n) |
   | Binary search | Yes | O(1) | O(log n) | O(log n) |
   | Hashing | No (needs a hash table) | O(1) | O(1) | O(n) |

   - Binary search space: O(1) iterative, O(log n) recursive (call stack).
   - Max comparisons in binary search = $\lceil \log_2(n+1) \rceil$.
   - Binary search needs **random access** (an array), so it is not efficient on a linked list.

   </details>

17. **The average number of key comparisons done in a successful sequential search in a list of length n, it is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1014]*  
    A) log n  
    B) (n+1)/2  
    C) (n-1)/2  
    D) n/2

   answer: B — (n+1)/2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) (n+1)/2.** In a successful linear search each position is equally likely, so the average number of comparisons is (1 + 2 + … + n)/n = (n+1)/2.

   **Why it is right:** *Sequential search* (linear search) compares the key with item 1, then item 2, and so on, until it finds it. "Successful" means the key is surely in the list. If the key is at position i, the search makes exactly i comparisons. With every position equally likely:

   - Step 1: total comparisons over all positions = 1 + 2 + … + n = n(n+1)/2
   - Step 2: average = [n(n+1)/2] ÷ n = **(n+1)/2**

   Example: n = 9 → average = 10/2 = 5 comparisons.

   **Why the other options are wrong:**
   - **(A) log n:** that is binary search on sorted data.
   - **(C) (n−1)/2:** one less than the true sum; it comes from counting positions from 0.
   - **(D) n/2:** only an approximation for large n; the exact value is (n+1)/2.

   **Remember for the exam:**

   | Linear search case | Comparisons |
   |---|---|
   | Best (key at first position) | 1 |
   | Average, successful | (n+1)/2 |
   | Unsuccessful (key not present) | n |
   | Worst, successful | n |

   - Order of all these except best case: O(n).

   </details>

18. **The complexity of Binary search algorithm is-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

   answer: B — O(log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) O(log n).** Binary search removes half of the remaining items with each comparison, so its time complexity is O(log n).

   **Why it is right:** Binary search needs a sorted array. It looks at the middle item. If the target is smaller, it searches only the left half; if larger, only the right half. Halving n again and again reaches 1 after about log₂n steps. *log₂n* simply means "how many times can n be divided by 2 before it becomes 1". For n = 1,000 that is about 10; for n = 1,000,000 it is about 20.

   **Why the other options are wrong:**
   - **(A) O(n):** linear search.
   - **(C) O(n²):** bubble, selection and insertion sort (worst case).
   - **(D) O(n log n):** merge sort and heap sort.

   **Remember for the exam:**

   | Search | Needs sorted data? | Best | Average | Worst |
   |---|---|---|---|---|
   | Linear search | No | O(1) | O(n) | O(n) |
   | Binary search | Yes | O(1) | O(log n) | O(log n) |
   | Hashing | No (needs a hash table) | O(1) | O(1) | O(n) |

   - Binary search space: O(1) iterative, O(log n) recursive (call stack).
   - Max comparisons in binary search = $\lceil \log_2(n+1) \rceil$.
   - Binary search needs **random access** (an array), so it is not efficient on a linked list.

   </details>

19. **The time complexity of binary search is -----** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1018]*  
    A) constant  
    B) quadratic  
    C) exponent  
    D) logarithmic

   answer: D — logarithmic  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (D) logarithmic.** Binary search runs in O(log n) time, and O(log n) is called *logarithmic* time.

   **Why it is right:** Each comparison in binary search cuts the sorted search range in half. The number of halvings needed to go from n items to 1 item is log₂n. A running time that grows like log n is called logarithmic. It grows very slowly: doubling the input adds only one more step. Even for n = 10⁹ items, binary search needs only about 30 comparisons.

   **Why the other options are wrong:**
   - **(A) constant, O(1):** time does not depend on n at all, e.g. array access by index or hashing (average).
   - **(B) quadratic, O(n²):** e.g. bubble sort.
   - **(C) exponential, O(2ⁿ):** e.g. naive recursive Fibonacci or brute-force subset search.

   **Remember for the exam (slowest growth first):**

   | Name | Big-O | Example |
   |---|---|---|
   | Constant | O(1) | Array index access, hashing (avg) |
   | Logarithmic | O(log n) | Binary search |
   | Linear | O(n) | Linear search |
   | Linearithmic | O(n log n) | Merge sort, heap sort |
   | Quadratic | O(n²) | Bubble sort, selection sort |
   | Exponential | O(2ⁿ) | Naive recursive Fibonacci |
   | Factorial | O(n!) | Brute-force TSP |

   </details>

20. **When the linear search used?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
    A) When the list has only few elements.  
    B) When performing a single search in an unordered list  
    C) Used all the time  
    D) When the list has only a few elements and when performing a single search in an unordered list

   answer: D — When the list has only a few elements and when performing a single search in an unordered list  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (D) When the list has only a few elements and when performing a single search in an unordered list.** Linear search is the practical choice in both of these cases, so the option that names both is correct.

   **Why it is right:** *Linear search* checks the items one by one from the start. It is O(n), but it is very simple and it does **not** need sorted data.

   - **Few elements:** for a small list, n and log n are almost the same, so the extra work of sorting and binary search gives no real benefit.
   - **One search in an unordered list:** binary search would first need sorting, which costs O(n log n). That is more than a single linear search, which costs O(n). Sorting pays off only when many searches will follow.

   The standard description (for example, Wikipedia's article on linear search) gives exactly these two situations.

   **Why the other options are wrong:**
   - **(A) and (B):** each is true but only half of the answer; (D) includes both.
   - **(C) Used all the time:** wrong; for large sorted data binary search (O(log n)) or hashing (O(1)) is much faster.

   **Remember for the exam:**
   - Linear search: works on unsorted data and on linked lists; best O(1), average and worst O(n).
   - Binary search: needs sorted data and random access; O(log n).
   - Many searches on the same data → sort once, then use binary search; or build a hash table.
   - *Sentinel linear search* puts the key at the end to remove one comparison per step.

   </details>

21. **Binary search worst time complexity is-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
    a. O(n)  
    b. O(log n)  
    c. O(1)  
    d. O(n²)

   answer: b — O(log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) O(log n).** Even in the worst case, binary search needs only about log₂n comparisons, because each comparison halves the remaining range.

   **Why it is right:** The *worst case* is the input that makes an algorithm do the most work. For binary search, that happens when the target is found only at the last possible step, or is not in the array at all. Even then, the range goes n → n/2 → n/4 → … → 1, which takes at most $\lceil \log_2(n+1) \rceil$ comparisons. So the worst case is O(log n).

   **Why the other options are wrong:**
   - **(a) O(n):** the worst case of linear search, which may check every item.
   - **(c) O(1):** the **best** case of binary search (target at the first middle).
   - **(d) O(n²):** worst case of simple sorts and quick sort; not a search.

   **Remember for the exam:**

   | Search | Needs sorted data? | Best | Average | Worst |
   |---|---|---|---|---|
   | Linear search | No | O(1) | O(n) | O(n) |
   | Binary search | Yes | O(1) | O(log n) | O(log n) |
   | Hashing | No (needs a hash table) | O(1) | O(1) | O(n) |

   - Binary search space: O(1) iterative, O(log n) recursive (call stack).
   - Max comparisons in binary search = $\lceil \log_2(n+1) \rceil$.
   - Binary search needs **random access** (an array), so it is not efficient on a linked list.

   </details>

22. **For s sorted linear array, which is the fastest algorithm to find the location?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
    a. Linear search  
    b. Binary search  
    c. Quick search  
    d. Selection search

   answer: b — Binary search  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Binary search.** For a sorted array, binary search is the fastest of the given methods, at O(log n).

   **Why it is right:** When an array is sorted, we can use the order. Binary search compares the key with the middle element and throws away the half that cannot hold the key. After about log₂n steps the location is found (or proven absent). Linear search ignores the order and takes O(n). For 1,000,000 items that is about 20 steps against up to 1,000,000 steps.

   **Why the other options are wrong:**
   - **(a) Linear search:** works, but O(n); it does not use the sorted order.
   - **(c) Quick search:** not a standard name for an array search method. "Quick" usually refers to quick sort, which sorts data; it does not find a location.
   - **(d) Selection search:** not a standard search method. "Selection" refers to selection sort or the selection problem (finding the k-th smallest).

   **Remember for the exam:**
   - Sorted array → binary search, O(log n).
   - *Interpolation search* on sorted, evenly spread data: average O(log log n), worst O(n).
   - *Jump search* on sorted data: O(√n).
   - *Exponential search*: O(log i) where i is the target's position; good for unbounded lists.
   - Hashing gives average O(1) but needs a hash table, not just a sorted array.

   </details>

## Dynamic Programming & Greedy (15)

1. **For coin denominations (1, 3, 4) and a target of 6, which statement is correct?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 770]*  
   (a) The greedy method and the optimal solution both use 2 coins  
   (b) The greedy method uses 3 coins, but the optimal solution uses 2 coins  
   (c) The greedy method uses 2 coins, but the optimal solution uses 3 coins  
   (d) The greedy method and the optimal solution both use 3 coins 24

   answer: b — The greedy method uses 3 coins, but the optimal solution uses 2 coins  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) The greedy method uses 3 coins, but the optimal solution uses 2 coins.** Greedy picks 4 + 1 + 1, while the best answer is 3 + 3.

   **Why it is right:** A *greedy method* makes the choice that looks best right now and never changes it. For coin change, that means "always take the largest coin that still fits".

   - Step 1 (greedy): take 4 → remaining 2.
   - Step 2: 3 and 4 do not fit, take 1 → remaining 1.
   - Step 3: take 1 → remaining 0. **Greedy total = 3 coins (4 + 1 + 1).**
   - Step 4 (optimal): 3 + 3 = 6. **Optimal total = 2 coins.**

   The early greedy choice of 4 forced two 1-coins later. This shows that greedy does not always give the best (optimal) answer. The correct general method is *dynamic programming*: `dp[x] = 1 + min(dp[x − c])` over all coins c, which gives dp[6] = 2.

   **Why the other options are wrong:**
   - **(a):** greedy does not use 2 coins here; it uses 3.
   - **(c):** reversed; the optimal answer can never use more coins than greedy.
   - **(d):** the optimal answer is 2 coins, not 3.

   **Remember for the exam:**
   - Greedy coin change is optimal for *canonical* systems like {1, 2, 5, 10, 20, 50, 100}, but not for arbitrary ones like {1, 3, 4}.
   - Minimum-coin problem in general → dynamic programming, O(n × amount).
   - Greedy is optimal only when the problem has the *greedy choice property* and *optimal substructure*.

   </details>

2. **Which algorithmic technique is commonly used to solve the 0/1 Knapsack problem optimally when the capacity is a manageable integer?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Greedy selection by value-to-weight ratio  
   (b) Dynamic programming  
   (c) Depth-first search without pruning  
   (d) Binary search

   answer: b — Dynamic programming  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Dynamic programming.** The 0/1 knapsack problem is solved optimally with a dynamic programming table of size n × W, which is practical when the capacity W is a manageable integer.

   **Why it is right:** In the *0/1 knapsack* problem, each item has a weight and a value. You either take an item whole (1) or leave it (0), and the total weight must not exceed capacity W. *Dynamic programming (DP)* solves it by filling a table:

   `dp[i][w] = max(dp[i-1][w], value[i] + dp[i-1][w - weight[i]])`

   Each cell answers a small question ("best value using the first i items with capacity w") and reuses earlier answers. This takes O(n × W) time. It is called *pseudo-polynomial* because it depends on the number W, so it is fast only when W is not huge.

   **Why the other options are wrong:**
   - **(a) Greedy by value/weight ratio:** optimal for *fractional* knapsack, where items can be cut; for 0/1 it can miss the best answer.
   - **(c) DFS without pruning:** tries all 2ⁿ subsets; correct but exponential, not the usual method.
   - **(d) Binary search:** a searching technique; it does not choose items.

   **Remember for the exam:**

   | Problem | Technique |
   |---|---|
   | 0/1 knapsack | Dynamic programming, O(nW) |
   | Fractional knapsack | Greedy (value/weight), O(n log n) |
   | Longest common subsequence | Dynamic programming |
   | Matrix chain multiplication | Dynamic programming |
   | Huffman coding, activity selection | Greedy |

   - 0/1 knapsack is NP-complete in general; the DP is pseudo-polynomial.

   </details>

3. **Which dynamic programming approach starts solving from the smallest sub problems?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Greedy approach  
   (b) Recursive approach  
   (c) Top-down approach  
   (d) Bottom-up approach

   answer: d — Bottom-up approach  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Bottom-up approach.** The bottom-up approach (also called *tabulation*) starts with the smallest subproblems and builds up to the answer of the big problem.

   **Why it is right:** *Dynamic programming (DP)* breaks a problem into smaller subproblems and stores their answers so they are never solved twice. There are two ways to do this:

   - **Bottom-up (tabulation):** fill a table starting from the base cases. For Fibonacci: set `F[0] = 0`, `F[1] = 1`, then compute `F[2]`, `F[3]`, … up to `F[n]` in a loop. The smallest problems are solved first.
   - **Top-down (memoization):** start from the big problem `F(n)`, call recursion for smaller ones, and save each result in a cache the first time it is computed.

   So the approach that starts from the smallest subproblems is bottom-up.

   **Why the other options are wrong:**
   - **(a) Greedy approach:** a different technique that makes one locally best choice per step; it is not a DP style.
   - **(b) Recursive approach:** recursion is how top-down DP is written; it begins from the large problem.
   - **(c) Top-down approach:** begins from the original big problem and moves down to smaller ones.

   **Remember for the exam:**

   | | Top-down (memoization) | Bottom-up (tabulation) |
   |---|---|---|
   | Style | Recursive + cache | Iterative + table |
   | Starts from | The full problem | The base cases |
   | Solves | Only needed subproblems | All subproblems in order |
   | Overhead | Recursion stack | No recursion |

   </details>

4. **Random search is algorithm.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) a greedy  
   (b) a local optimization  
   (c) an optimal  
   (d) a global optimization

   answer: d — a global optimization  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) a global optimization.** Random search samples candidate points at random from the whole search space, so it is classed as a global optimization method.

   **Why it is right:** *Optimization* means finding the input that gives the best (lowest or highest) value of a function. A *local* method improves a solution by looking only at nearby points, so it can get stuck in a *local optimum* — a point that is best only in its neighbourhood. A *global* method tries to find the best point over the entire space.

   Pure random search picks points uniformly at random across the full range, keeps the best one seen so far, and needs no gradient (it is *derivative-free*). Because every region of the space can be sampled, it is not trapped by one valley, and with enough samples it approaches the global optimum. Survey papers on random search algorithms describe them as global optimization methods.

   **Why the other options are wrong:**
   - **(a) a greedy:** a greedy algorithm always takes the best-looking next step; random search chooses points at random.
   - **(b) a local optimization:** describes hill climbing or gradient descent, which only move to nearby better points.
   - **(c) an optimal:** random search does not guarantee the optimal answer in finite time; it only gets closer with more samples.

   **Remember for the exam:**
   - Local search methods: hill climbing, gradient descent — can get stuck in local optima.
   - Global / stochastic methods: random search, simulated annealing, genetic algorithms, particle swarm.
   - Random-restart hill climbing = random search + local hill climbing.

   </details>

5. **Which one of the following algorithm design techniques is used in finding all pairs of shortest distances in a graph?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)], [nipu bhai mcq 164]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Greedy  
   (d) Divide and Conquer

   answer: a — Dynamic programming  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Dynamic programming.** The all-pairs shortest path problem is solved by the Floyd–Warshall algorithm, which is a dynamic programming algorithm.

   **Why it is right:** The *all-pairs shortest path* problem asks for the shortest distance between **every** pair of vertices in a weighted graph. Floyd–Warshall solves it by allowing intermediate vertices one at a time. For each vertex k, it checks whether going through k makes the path from i to j shorter:

   `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`

   Each step reuses the answers computed for the earlier values of k. Reusing stored answers of smaller subproblems is the core idea of *dynamic programming*. The algorithm runs in O(V³) time and O(V²) space, and it handles negative edges (but not negative cycles).

   **Why the other options are wrong:**
   - **(b) Backtracking:** tries choices and undoes them; used for N-Queens and Sudoku, not shortest paths.
   - **(c) Greedy:** used by Dijkstra for **single-source** shortest paths, not the classic all-pairs method.
   - **(d) Divide and conquer:** splits into independent subproblems (merge sort, quick sort); not Floyd–Warshall.

   **Remember for the exam:**

   | Algorithm | Problem | Technique | Time |
   |---|---|---|---|
   | Dijkstra | Single source, no negative edges | Greedy | O((V+E) log V) |
   | Bellman–Ford | Single source, negative edges OK | Dynamic programming | O(VE) |
   | Floyd–Warshall | All pairs | Dynamic programming | O(V³) |
   | Johnson's | All pairs, sparse graphs | Bellman–Ford + Dijkstra | O(V² log V + VE) |

   </details>

6. **Which algorithm used in memoization?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) Dynamic Programming  
   (b) Backtraking  
   (c) Static Programming  
   (d) Xtreme Programming

   answer: a — Dynamic Programming  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Dynamic Programming.** Memoization is the top-down form of dynamic programming: it stores the result of each subproblem so it never has to be computed again.

   **Why it is right:** *Memoization* means "write it down in a memo". When a recursive function solves a subproblem for the first time, it saves the result in a cache (an array or a hash map). Next time the same subproblem appears, the function returns the saved value at once. This is useful only when the same subproblems come up again and again — the *overlapping subproblems* property that *dynamic programming (DP)* is built on. For example, naive recursive Fibonacci recomputes `fib(3)` many times; with memoization each `fib(k)` is computed once, so time falls from O(2ⁿ) to O(n).

   **Why the other options are wrong:**
   - **(b) Backtracking:** builds a solution step by step and undoes bad choices; it does not depend on storing subproblem answers.
   - **(c) Static Programming:** not an algorithm design technique.
   - **(d) Xtreme Programming:** a software development method (agile), not an algorithm technique.

   **Remember for the exam:**
   - DP needs two properties: *overlapping subproblems* and *optimal substructure*.
   - Memoization = top-down DP (recursion + cache). Tabulation = bottom-up DP (loop + table).
   - Fibonacci: naive recursion O(2ⁿ) → with memoization O(n).
   - DP examples: Fibonacci, 0/1 knapsack, LCS, matrix chain multiplication, Floyd–Warshall, Bellman–Ford.
   - Divide and conquer subproblems are independent, so they need no memo table (merge sort, quick sort).

   </details>

7. **Which of the following is an example of dynamic programming approach?** *[NPCBL 2023 nipu bhai mcq 143]*  
   (a) Fibonacci series  
   (b) Tower of Hanoi  
   (c) Dijkstra sortest path  
   (d) None of this

   answer: a — Fibonacci series  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Fibonacci series.** Computing Fibonacci numbers is the classic example of dynamic programming, because the same smaller Fibonacci values are needed again and again.

   **Why it is right:** *Dynamic programming (DP)* is used when a problem has *overlapping subproblems* (the same small problem appears many times) and *optimal substructure* (the answer is built from answers of smaller problems). Fibonacci has both: `F(n) = F(n-1) + F(n-2)`. Plain recursion for `F(5)` computes `F(3)` twice and `F(2)` three times. DP stores each `F(k)` once (in a table or cache), so the work drops from O(2ⁿ) to O(n).

   **Why the other options are wrong:**
   - **(b) Tower of Hanoi:** solved by plain recursion (divide into "move n−1, move 1, move n−1"); the subproblems do not repeat with the same answer to reuse, so it is not a DP example. It needs 2ⁿ − 1 moves.
   - **(c) Dijkstra shortest path:** a *greedy* algorithm; it always picks the nearest unvisited vertex.
   - **(d) None of this:** wrong, since (a) is correct.

   **Remember for the exam:**
   - DP needs two properties: *overlapping subproblems* and *optimal substructure*.
   - Memoization = top-down DP (recursion + cache). Tabulation = bottom-up DP (loop + table).
   - Fibonacci: naive recursion O(2ⁿ) → with memoization O(n).
   - DP examples: Fibonacci, 0/1 knapsack, LCS, matrix chain multiplication, Floyd–Warshall, Bellman–Ford.
   - Divide and conquer subproblems are independent, so they need no memo table (merge sort, quick sort).

   </details>

8. **Which of the following is an example of dynamic programming approach?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Fibonacci Series  
   b) Tower of Hanoi  
   c) Dijkstra Shortest Path  
   d) None of the above

   answer: a — Fibonacci Series  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Fibonacci Series.** Fibonacci is the textbook example of dynamic programming because its plain recursion solves the same subproblems many times.

   **Why it is right:** *Dynamic programming (DP)* stores the answer to every subproblem and reuses it. It helps when two properties hold:

   - *Overlapping subproblems* — the same small problem is needed again and again.
   - *Optimal substructure* — the full answer is built from the answers of smaller problems.

   Fibonacci uses `F(n) = F(n-1) + F(n-2)`. The tree below shows that computing `fib(5)` by plain recursion computes `fib(3)` twice and `fib(2)` three times. DP computes each value once, either top-down with *memoization* or bottom-up with a table, so the time falls from O(2ⁿ) to O(n).

   ![Recursion tree of fib(5) where fib(3) and fib(2) are computed more than once, highlighted as overlapping subproblems](images/algorithm-dp-fibonacci-recursion-tree.webp)
   *Figure: Recursion tree for fib(5); the shaded parts are the same subproblem solved twice. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Tower of Hanoi:** a pure recursion / divide-and-conquer example, with 2ⁿ − 1 moves; there is no stored answer to reuse.
   - **(c) Dijkstra Shortest Path:** a *greedy* algorithm that always picks the closest unvisited vertex.
   - **(d) None of the above:** wrong, since (a) is correct.

   **Remember for the exam:**
   - DP needs two properties: *overlapping subproblems* and *optimal substructure*.
   - Memoization = top-down DP (recursion + cache). Tabulation = bottom-up DP (loop + table).
   - Fibonacci: naive recursion O(2ⁿ) → with memoization O(n).
   - DP examples: Fibonacci, 0/1 knapsack, LCS, matrix chain multiplication, Floyd–Warshall, Bellman–Ford.
   - Divide and conquer subproblems are independent, so they need no memo table (merge sort, quick sort).

   </details>

9. **Which of the following technique uses memoization?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Greedy algorithms  
   b) Dynamic Programming  
   c) Divide and Conquer approach  
   d) None of them

   answer: b — Dynamic Programming  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Dynamic Programming.** Memoization — saving the result of each subproblem the first time it is solved — is the top-down way of doing dynamic programming.

   **Why it is right:** Dynamic programming is useful when the same subproblems appear many times. *Memoization* keeps a cache. Before solving a subproblem, the function checks the cache; if the answer is there, it returns it at once, otherwise it computes it and stores it. This turns many exponential recursive solutions into polynomial ones. DP has two styles: *top-down* (recursion + memoization) and *bottom-up* (iteration + table, called tabulation).

   **Why the other options are wrong:**
   - **(a) Greedy algorithms:** make one locally best choice per step and never look back, so there is nothing to memoize.
   - **(c) Divide and Conquer:** splits the problem into *independent* subproblems (e.g. merge sort's two halves). Each subproblem is solved once anyway, so a memo table gives no benefit.
   - **(d) None of them:** wrong, since (b) is correct.

   **Remember for the exam:**
   - DP needs two properties: *overlapping subproblems* and *optimal substructure*.
   - Memoization = top-down DP (recursion + cache). Tabulation = bottom-up DP (loop + table).
   - Fibonacci: naive recursion O(2ⁿ) → with memoization O(n).
   - DP examples: Fibonacci, 0/1 knapsack, LCS, matrix chain multiplication, Floyd–Warshall, Bellman–Ford.
   - Divide and conquer subproblems are independent, so they need no memo table (merge sort, quick sort).

   </details>

10. **Which of the following techniques is popular for Data Compression?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) Alpha-Beta pruning  
   b) Checksum  
   c) Huffman Coding  
   d) Red Black Tree

   answer: c — Huffman Coding  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Huffman Coding.** Huffman coding is a popular **lossless** data compression method: it gives short bit codes to frequent characters and long codes to rare ones.

   Normal text uses a fixed number of bits per character (8 bits in ASCII). Huffman coding instead builds a **variable-length** code from the character frequencies. It is a **greedy algorithm**: put every character in a min-heap (priority queue) by frequency, then repeatedly take the two smallest, join them under a new node whose weight is their sum, and put it back. The last node left is the root of the Huffman tree. Reading the path from the root (left = 0, right = 1) gives each character's code.

   ![Huffman tree for a:5, b:9, c:12, d:13, e:16, f:45; f gets the 1-bit code 0 while a gets the 4-bit code 1100](images/algorithm-huffman-tree-codes.png)
   *Figure: Huffman tree and the codes read from it. Source: GeeksforGeeks.*

   The codes are **prefix codes**: no code is the start of another, so the bit stream can be decoded without separators.

   **Why the other options are wrong**

   - a) Alpha-Beta pruning skips useless branches in game-tree search (Minimax); it is an AI technique.
   - b) A checksum is used for **error detection**, not compression.
   - d) A Red-Black tree is a self-balancing binary search tree for fast search, insert and delete.

   **Remember for the exam**

   - Huffman coding: greedy, lossless, prefix-free codes, time O(n log n) for n distinct characters.
   - Used inside ZIP/DEFLATE, JPEG and MP3 (as the final entropy-coding stage).
   - Other lossless methods: Run-Length Encoding (RLE), LZW (GIF), Arithmetic coding. Lossy: JPEG, MP3, MPEG.

   </details>

11. **An algorithm which is use previous step for calculation-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) Brute force  
   B) divide and conquer  
   C) Dynamic programming  
   D) All the above

   answer: C — Dynamic programming  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (C) Dynamic programming.** Dynamic programming computes each step from the stored results of previous steps instead of recomputing them.

   **Why it is right:** In *dynamic programming (DP)* a big problem is broken into smaller subproblems. Their answers are kept in a table, and each new entry is calculated from entries already filled. For example, Fibonacci in DP is `dp[i] = dp[i-1] + dp[i-2]`: step i uses the results of steps i−1 and i−2. The same idea appears in knapsack (`dp[i][w]` uses row i−1) and in Floyd–Warshall (each round uses the distances of the previous round). Using previous results is what makes DP fast.

   **Why the other options are wrong:**
   - **(A) Brute force:** tries every possible answer and checks each one; it does not build on stored earlier results.
   - **(B) Divide and conquer:** splits into independent parts, solves each part separately, then combines; parts do not reuse each other's results.
   - **(D) All the above:** wrong, because (A) and (B) do not reuse previous steps.

   **Remember for the exam:**

   | Technique | Key idea | Examples |
   |---|---|---|
   | Brute force | Try all possibilities | Linear search, naive string matching |
   | Divide and conquer | Split into independent parts, combine | Merge sort, quick sort, binary search |
   | Greedy | Best local choice, never undo | Dijkstra, Prim, Kruskal, Huffman |
   | Dynamic programming | Store and reuse subproblem results | Fibonacci, knapsack, LCS, Floyd–Warshall |
   | Backtracking | Try, and undo bad choices | N-Queens, Sudoku |

   </details>

12. **Dynamic programming approach is used to solve-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. Dijkstra Algorithm  
   b. Kruskal's Algorithm  
   c. Prim's Algorithm  
   d. None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) None of these.** Dijkstra's, Kruskal's and Prim's algorithms are all *greedy* algorithms, not dynamic programming.

   **Why it is right:** A *greedy* algorithm makes the best-looking choice at each step and never changes it. All three listed algorithms work this way:

   - **Dijkstra (single-source shortest path):** each step picks the unvisited vertex with the smallest known distance.
   - **Kruskal (minimum spanning tree):** each step adds the lightest edge that does not form a cycle.
   - **Prim (minimum spanning tree):** each step adds the lightest edge that connects the tree to a new vertex.

   *Dynamic programming (DP)*, in contrast, stores and reuses answers of overlapping subproblems. Since none of the three is a DP algorithm, the answer is "None of these".

   **Why the other options are wrong:**
   - **(a) Dijkstra:** greedy (needs non-negative edge weights).
   - **(b) Kruskal:** greedy, uses sorting of edges plus a union-find structure.
   - **(c) Prim:** greedy, grows one tree using a priority queue.

   **Remember for the exam:**

   | Algorithm | Technique | Purpose |
   |---|---|---|
   | Dijkstra | Greedy | Single-source shortest path |
   | Prim, Kruskal | Greedy | Minimum spanning tree |
   | Bellman–Ford | Dynamic programming | Single source, negative edges allowed |
   | Floyd–Warshall | Dynamic programming | All-pairs shortest path |
   | Huffman coding | Greedy | Optimal prefix codes |

   </details>

13. **In Huffman coding, the algorithm repeatedly picks two nodes and merges those. These two nodes are:** *[49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) with the highest frequency  
   (b) with the lowest frequency  
   (c) one highest and one lowest frequency  
   (d) picked arbitrarily

   answer: b — with the lowest frequency  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) with the lowest frequency.** Huffman coding always takes the two nodes with the smallest frequencies and merges them into a new node.

   **Why it is right:** *Huffman coding* is a greedy method that gives short binary codes to frequent characters and long codes to rare ones. The steps are:

   - Step 1: make a leaf node for every character with its frequency and put all nodes in a *min-heap* (a priority queue that always gives the smallest item first).
   - Step 2: remove the two nodes with the **lowest** frequencies.
   - Step 3: make a new internal node whose frequency is their sum, with the two nodes as children, and put it back in the heap.
   - Step 4: repeat until one node (the root) is left. Label left edges 0 and right edges 1 to read each code.

   In the figure, frequencies 5, 9, 12, 13, 16, 45 merge as 5+9=14, 12+13=25, 14+16=30, 25+30=55, 45+55=100. Rare characters end up deep in the tree (long codes); the most frequent one, f (45), gets the 1-bit code 0.

   ![Huffman tree built from frequencies 5, 9, 12, 13, 16 and 45 with 0 and 1 edge labels](images/algorithm-huffman-tree-codes.png)
   *Figure: Huffman tree and codes for six characters. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) highest frequency:** merging frequent characters first would push them deep and give them long codes — the opposite of the goal.
   - **(c) one highest and one lowest:** not the Huffman rule; it does not give minimum total code length.
   - **(d) arbitrarily:** the choice is fixed by the greedy rule, not random.

   **Remember for the exam:**
   - Huffman coding is a **greedy** algorithm; it produces *prefix codes* (no code is a prefix of another).
   - Time complexity: O(n log n) with a min-heap, for n characters.
   - Used in lossless compression (ZIP/DEFLATE, JPEG, MP3 entropy stage).

   </details>

14. **Which of the following is not a characteristic of problems suited for Dynamic Programming (SP means sub problems)?** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) Overlapping SP  
   (b) Optimal substructure  
   (c) Independent SP  
   (d) Repeated computation of SP

   answer: c — Independent SP  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Independent SP.** Dynamic programming is useful only when subproblems overlap; when subproblems are independent, there is nothing to reuse and divide and conquer is the right tool.

   **Why it is right:** *Dynamic programming (DP)* saves the answer of each *subproblem* (SP) and reuses it. A problem is suited to DP when:

   - **Overlapping subproblems:** the same subproblem appears many times (e.g. `fib(3)` inside `fib(5)` appears twice).
   - **Optimal substructure:** the best answer to the whole problem is built from best answers to subproblems (e.g. a shortest path is made of shortest sub-paths).
   - **Repeated computation of SP:** this is just another way of saying the subproblems overlap; it is exactly the waste DP removes by storing results.

   *Independent* subproblems share nothing, so each is solved only once anyway. Storing the answers gives no saving. Merge sort is the classic example: its two halves are independent, so it uses divide and conquer, not DP.

   **Why the other options are wrong:**
   - **(a) Overlapping SP:** a core DP property.
   - **(b) Optimal substructure:** the second core DP property.
   - **(d) Repeated computation of SP:** this is what makes DP worthwhile; DP avoids it by storing results.

   **Remember for the exam:**

   | | Divide and conquer | Dynamic programming | Greedy |
   |---|---|---|---|
   | Subproblems | Independent | Overlapping | One choice per step |
   | Stores results? | No | Yes (memo/table) | No |
   | Example | Merge sort | Fibonacci, LCS, 0/1 knapsack | Huffman, Prim |

   </details>

15. **Greedy methods guarantee an optimal solution when:** *[49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) Overlapping sub problems exist  
   (b) problems have optimal substructure and greedy choice property  
   (c) divide and conquer can be applied

   answer: b — problems have optimal substructure and greedy choice property  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) problems have optimal substructure and greedy choice property.** A greedy algorithm is guaranteed to be optimal only when both of these properties hold.

   **Why it is right:** A *greedy* algorithm picks the choice that looks best right now and never goes back. That is safe only if:

   - **Greedy choice property:** a globally optimal solution can always be reached by making the locally best choice first. In other words, the greedy first step is part of some best solution.
   - **Optimal substructure:** after making that choice, the rest of the problem is a smaller problem of the same kind, and its best solution combined with the choice gives the best overall solution.

   Examples where both hold: activity selection, fractional knapsack, Huffman coding, Prim's and Kruskal's MST. Where the greedy choice property fails (0/1 knapsack, coin change with coins {1, 3, 4}), greedy can give a wrong answer.

   **Why the other options are wrong:**
   - **(a) Overlapping subproblems exist:** this is the signal for *dynamic programming*, not a guarantee for greedy.
   - **(c) Divide and conquer can be applied:** a different technique with independent subproblems; it says nothing about greedy correctness.

   **Remember for the exam:**
   - Greedy = optimal substructure **+** greedy choice property.
   - DP = optimal substructure **+** overlapping subproblems.
   - Fractional knapsack → greedy works; 0/1 knapsack → greedy fails, use DP.
   - Greedy is usually faster than DP, but correct only for specific problems.

   </details>

## Algorithm Design Paradigms (9)

### Algorithm Design Paradigms (5)

1. **Which of the following belongs to the algorithm paradigm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Minimum & Maximum problem  
   (b) Knapsack problem  
   (c) Selection problem  
   (d) Merge sort

   answer: d — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Merge sort.** Merge sort is an algorithm built on the *divide and conquer* paradigm, while the other options are names of problems, not algorithms.

   **Why it is right:** An *algorithm paradigm* (or design technique) is a general strategy for designing algorithms, such as divide and conquer, greedy, dynamic programming or backtracking. Merge sort is a direct use of divide and conquer:

   - **Divide:** split the array into two halves.
   - **Conquer:** sort each half recursively.
   - **Combine:** merge the two sorted halves into one sorted array.

   It runs in O(n log n) time in every case and uses O(n) extra space.

   ![Merge sort splits an unsorted array into single elements and merges them back in sorted order](images/algorithm-divide-and-conquer-merge-sort-working.webp)
   *Figure: Working of divide and conquer, shown with merge sort. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Minimum & Maximum problem:** a problem (find the smallest and largest items); it can be solved by divide and conquer, but it is not itself an algorithm of the paradigm.
   - **(b) Knapsack problem:** a problem; it is solved by greedy (fractional) or DP (0/1).
   - **(c) Selection problem:** a problem (find the k-th smallest item); solved by quickselect or median of medians.

   **Remember for the exam:**
   - Divide and conquer: merge sort, quick sort, binary search, Strassen's matrix multiplication, min–max finding, Karatsuba multiplication.
   - Merge sort recurrence: T(n) = 2T(n/2) + O(n) → O(n log n).
   - Merge sort is *stable* but not *in-place*; quick sort is in-place but not stable.

   </details>

2. **Quick sort algorithm is an example of –** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Greedy approach  
   (খ) Improved binary search  
   (গ) Dynamic programming  
   (ঘ) Divide and conquer

   answer: ঘ — Divide and conquer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Divide and conquer.** Quick sort splits the array around a pivot and sorts the two parts separately, which is the divide and conquer technique.

   **Why it is right:** *Divide and conquer* solves a problem in three steps: divide it into smaller independent parts, solve each part recursively, and combine the results. Quick sort does this:

   - **Divide:** pick a *pivot* element and *partition* the array so smaller items go to its left and larger items to its right.
   - **Conquer:** quick-sort the left part and the right part recursively.
   - **Combine:** nothing to do — after partitioning, the parts are already in the right place.

   Its average time is O(n log n). The worst case is O(n²), which happens when the pivot is always the smallest or largest item (for example, an already sorted array with the first element as pivot).

   **Why the other options are wrong:**
   - **(ক) Greedy approach:** greedy makes one locally best choice and never undoes it (Huffman, Prim); quick sort does not work that way.
   - **(খ) Improved binary search:** binary search finds an item in sorted data; quick sort arranges data. They share only the idea of splitting.
   - **(গ) Dynamic programming:** DP stores answers of overlapping subproblems; quick sort's two parts are independent and nothing is reused.

   **Remember for the exam:**

   | Sort | Best | Average | Worst | Stable? | In-place? |
   |---|---|---|---|---|---|
   | Quick sort | O(n log n) | O(n log n) | O(n²) | No | Yes |
   | Merge sort | O(n log n) | O(n log n) | O(n log n) | Yes | No |
   | Heap sort | O(n log n) | O(n log n) | O(n log n) | No | Yes |

   - Both quick sort and merge sort are divide and conquer; quick sort does its work in the *divide* step, merge sort in the *combine* step.

   </details>

3. **Travelling Salesperson Problem is an example of-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) Polynomial time  
   (খ) NP Complete  
   (গ) NP  
   (ঘ) NP-Hard

   answer: ঘ — NP-Hard  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) NP-Hard.** The Travelling Salesperson Problem (TSP) asks for the shortest tour that visits every city once and comes back to the start. This optimisation problem is NP-Hard.

   **Why it is right**

   A problem is **NP-Hard** when every problem in NP can be converted (reduced) to it in polynomial time. So it is at least as hard as the hardest problems in NP. An NP-Hard problem does not have to be inside NP itself.

   TSP has two forms:

   - **Optimisation form** – "find the cheapest tour". Its answer is a tour, not a yes/no, so it is not in NP. It is **NP-Hard**.
   - **Decision form** – "is there a tour of cost at most K?". This is in NP (a given tour is easy to check) and also NP-Hard, so it is **NP-Complete**.

   Since every NP-Complete problem is also NP-Hard, "NP-Hard" is true for both forms. That makes it the safest answer. No polynomial-time algorithm is known for TSP; brute force tries all $(n-1)!/2$ tours.

   ![Venn diagram of the complexity classes P, NP, NP-complete and NP-hard, for both the P not equal to NP and the P equal to NP cases](images/algorithm-p-np-np-complete-np-hard-diagram.png)
   *Figure: How P, NP, NP-Complete and NP-Hard relate. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - **(ক) Polynomial time** – no polynomial-time algorithm for TSP is known.
   - **(খ) NP Complete** – true only for the yes/no (decision) version; the problem as usually stated is NP-Hard. Some keys pick this, so read the question wording.
   - **(গ) NP** – the optimisation form is not a yes/no problem, so it is not in NP.

   **Remember for the exam**

   | Class | Meaning | Example |
   |---|---|---|
   | P | solved in polynomial time | sorting, shortest path (Dijkstra) |
   | NP | answer checked in polynomial time | Sudoku, SAT |
   | NP-Complete | in NP **and** NP-Hard | SAT (first one, Cook's theorem), 3-SAT, vertex cover, Hamiltonian cycle, decision TSP |
   | NP-Hard | at least as hard as NP; may be outside NP | optimisation TSP, Halting problem |

   - P ⊆ NP. Whether P = NP is still unsolved.
   - TSP with dynamic programming (Held–Karp) runs in $O(n^2 2^n)$.

   </details>

4. **Which of the following algorithms can not be designed without recursion?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) Fibonacci series  
   (খ) Tower of Hanoi  
   (গ) None of (ক) and (খ)  
   (ঘ) Both (ক) and (খ)

   answer: গ — None of (ক) and (খ)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) None of (ক) and (খ).** Both the Fibonacci series and the Tower of Hanoi can be written without recursion, using loops (and a stack if needed).

   **Why it is right**

   *Recursion* means a function calls itself. Each call is stored on the **call stack** (a memory area that remembers where each call must return). Anything recursion does, a program can also do with a loop plus its own explicit stack. So in theory any recursive algorithm has an iterative (loop-based) version.

   - **Fibonacci:** keep two variables, `prev` and `curr`, and update them in a loop. This is even faster than plain recursion, which recomputes the same values again and again.

   ```c
   int a = 0, b = 1, t;
   for (int i = 2; i <= n; i++) { t = a + b; a = b; b = t; }
   ```

   - **Tower of Hanoi:** an iterative version moves the smallest disk in a fixed cycle and makes the only other legal move in between, or simulates the calls with an explicit stack. It still needs $2^n - 1$ moves.

   **Why the other options are wrong**

   - **(ক) Fibonacci series** – a simple loop computes it.
   - **(খ) Tower of Hanoi** – an iterative solution exists.
   - **(ঘ) Both** – wrong, because neither one needs recursion.

   **Remember for the exam**

   - Recursion uses the stack data structure (LIFO). Too deep recursion gives a *stack overflow*.
   - Every recursive function needs a **base case**, or it never stops.
   - Tower of Hanoi with n disks needs $2^n - 1$ moves; recurrence $T(n) = 2T(n-1) + 1$.
   - Naive recursive Fibonacci is $O(2^n)$; the loop version is $O(n)$.
   - *Tail recursion* (recursive call is the last statement) can be turned into a loop by the compiler.
   - The Ackermann function is the classic example that is not *primitive recursive*, but even it can be computed with loops and an explicit stack.

   </details>

5. **Divide and Conquer method is used in-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. Merge sort  
   b. Bubble sort  
   c. Quick sort  
   d. Both a & c

   answer: d — Both a & c  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. Both a & c.** Merge sort and Quick sort both break the array into smaller parts, sort each part recursively and then join the results. That is the Divide and Conquer method.

   **Why it is right**

   *Divide and Conquer* solves a problem in three steps:

   - **Divide** – split the problem into smaller sub-problems of the same type.
   - **Conquer** – solve each sub-problem, usually by recursion.
   - **Combine** – join the sub-answers into the final answer.

   **Merge sort** splits the array into two halves, sorts each half, then *merges* the two sorted halves. Most work happens in the combine step.

   **Quick sort** picks a *pivot* element and *partitions* the array so smaller items go left and larger items go right, then sorts each side. Most work happens in the divide step, and the combine step is empty.

   ![Merge sort example: an unsorted array is divided into halves down to single elements, then merged back into a sorted array](images/algorithm-divide-and-conquer-merge-sort-working.webp)
   *Figure: Divide, conquer and merge steps of merge sort. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a. Merge sort** alone and **c. Quick sort** alone are each only half of the answer.
   - **b. Bubble sort** – it just compares neighbours and swaps them, pass after pass. There is no splitting into sub-problems.

   **Remember for the exam**

   | Algorithm | Paradigm | Time |
   |---|---|---|
   | Merge sort | Divide & Conquer | $O(n \log n)$ in all cases |
   | Quick sort | Divide & Conquer | average $O(n \log n)$, worst $O(n^2)$ |
   | Binary search | Divide & Conquer (decrease & conquer) | $O(\log n)$ |
   | Strassen's matrix multiplication | Divide & Conquer | $O(n^{2.81})$ |
   | Bubble / Insertion / Selection sort | simple iterative | $O(n^2)$ |

   - Merge sort recurrence: $T(n) = 2T(n/2) + O(n)$.
   - Other D&C examples: Karatsuba multiplication, closest pair of points, Quickhull.

   </details>

### Algorithm Fundamentals & Definition (4)

1. **The step-by-step instruction that solve a problem is called:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) an algorithm  
   B) a list  
   C) a plan  
   D) a sequential structure

   answer: A — an algorithm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) an algorithm.** An algorithm is a finite list of clear, step-by-step instructions that solves a problem.

   **Why it is right**

   Before writing a program, a programmer first decides the exact steps that turn the input into the answer. That ordered set of steps is the **algorithm**. For example, "find the largest of n numbers" can be solved by: take the first number as the largest; compare it with each next number; if a number is bigger, keep it as the new largest; at the end, print the largest.

   An algorithm can be written in plain English, as **pseudocode** (program-like text), or as a **flowchart** (a picture of the steps).

   **Why the other options are wrong**

   - **B) a list** – just a collection of items; it says nothing about solving a problem.
   - **C) a plan** – a general idea, not a precise set of steps a computer can follow.
   - **D) a sequential structure** – one of the three control structures (sequence, selection, repetition) used inside programs, not the name for the whole solution.

   **Remember for the exam** – the five properties of an algorithm (Knuth):

   | Property | Meaning |
   |---|---|
   | Input | zero or more inputs |
   | Output | at least one output |
   | Definiteness | every step is clear, with one meaning |
   | Finiteness | it stops after a limited number of steps |
   | Effectiveness | every step is simple enough to actually carry out |

   - An algorithm that never stops is not an algorithm (it breaks finiteness).
   - The word comes from the Persian mathematician **Al-Khwarizmi**.

   </details>

2. **The step by step instruction that solved a problem are called ________.** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of the above

   answer: A — An algorithm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) An algorithm.** The step-by-step instructions that solve a problem are called an algorithm.

   **Why it is right**

   An **algorithm** is a finite set of well-defined steps that takes some input and produces the required output. "Well-defined" means each step has only one meaning, so anyone (or any computer) following it gets the same result. A program is simply an algorithm written in a programming language.

   Ways to write an algorithm:

   - **Natural language** – plain English sentences.
   - **Pseudocode** – informal, program-like text with no strict grammar.
   - **Flowchart** – a diagram with shapes and arrows.

   **Why the other options are wrong**

   - **B) A list** – a list only stores items; it does not describe how to solve anything.
   - **C) A plan** – too general; a plan need not be precise or finite.
   - **D) None of the above** – wrong, because option A is correct.

   **Remember for the exam**

   - Properties: input, output, definiteness, finiteness, effectiveness.
   - Algorithm vs program: an algorithm is language-independent; a program is written in a specific language and runs on a machine.
   - One of the oldest known algorithms is **Euclid's algorithm** for the GCD (about 300 BC).
   - "Algorithm" comes from the name of **Al-Khwarizmi**.
   - Efficiency of an algorithm is measured by **time complexity** and **space complexity**.

   </details>

3. **The step by step instructions that solve a problem are called?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of them

   answer: A — An algorithm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) An algorithm.** A finite, ordered set of clear steps that solves a problem is called an algorithm.

   **Why it is right**

   An algorithm is like a recipe. A recipe lists the ingredients (input), the exact steps in order, and the dish you get at the end (output). In the same way, an algorithm lists exact steps that turn input into output and always finishes.

   Example – algorithm to add two numbers:

   - Step 1: Start.
   - Step 2: Read numbers A and B.
   - Step 3: Set SUM = A + B.
   - Step 4: Print SUM.
   - Step 5: Stop.

   A good algorithm is **correct** (gives the right answer for every valid input), **efficient** (uses little time and memory) and **clear**.

   **Why the other options are wrong**

   - **B) A list** – only a collection of data, with no steps.
   - **C) A plan** – a rough idea, not precise instructions.
   - **D) None of them** – wrong, since A is the correct term.

   **Remember for the exam**

   - Five properties: input, output, definiteness, finiteness, effectiveness.
   - Algorithm → written as pseudocode or a flowchart → coded as a program.
   - Efficiency is measured with **Big-O notation** for time and space.
   - Common design methods: divide and conquer, greedy, dynamic programming, backtracking, branch and bound.

   </details>

4. **What is the name given to the sequence of steps which a computer follows?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Instructions  
   b. Algorithms  
   c. Flowcharts  
   d. Debugging

   answer: b — Algorithms  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Algorithms.** The ordered sequence of steps that a computer follows to solve a problem is called an algorithm.

   **Why it is right**

   A single command such as "add A and B" is one **instruction**. When many instructions are arranged in the right order so that together they solve a full problem, that sequence is the **algorithm**. The computer runs it step by step from start to finish.

   **Why the other options are wrong**

   - **a. Instructions** – each instruction is only one step; the question asks for the name of the whole sequence.
   - **c. Flowcharts** – a flowchart is a *picture* of an algorithm made with standard symbols. It represents the steps; it is not the steps themselves.
   - **d. Debugging** – the process of finding and fixing errors (bugs) in a program.

   **Remember for the exam** – flowchart symbols:

   | Symbol | Shape | Use |
   |---|---|---|
   | Terminal | oval | start / stop |
   | Process | rectangle | calculation or action |
   | Decision | diamond | yes/no question |
   | Input/Output | parallelogram | read or print |
   | Flow line | arrow | order of steps |
   | Connector | small circle | joins parts of a chart |

   - **Pseudocode** = algorithm written as informal program-like text.
   - **Program** = algorithm written in a programming language.
   - **Bug** = error in a program; **debugging** = removing it.

   </details>

## Complexity & Analysis (9)

1. **Which sorting algorithm has an average time complexity of O(nlog n)?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

   answer: c — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Merge sort.** Merge sort keeps halving the array and then merges the halves, so its average (and worst) time is $O(n \log n)$.

   **Why it is right**

   Merge sort splits the array into two halves again and again until each part has one element. That takes about $\log_2 n$ levels. At every level, merging all the parts together touches each of the n elements once, so each level costs $O(n)$. Total work = $n \times \log n$, that is $O(n \log n)$. Its recurrence is $T(n) = 2T(n/2) + n$. The split is always even, so best, average and worst cases are all $O(n \log n)$.

   **Why the other options are wrong**

   - **(a) Bubble sort** – compares neighbours in up to n passes, so average $O(n^2)$.
   - **(b) Selection sort** – always scans the rest of the array to find the minimum, so $O(n^2)$ in every case.
   - **(d) Linear search** – a searching method, not a sorting one; it takes $O(n)$.

   **Remember for the exam**

   | Algorithm | Best | Average | Worst | Extra space | Stable? |
   |---|---|---|---|---|---|
   | Bubble sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | yes |
   | Selection sort | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | no |
   | Insertion sort | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | yes |
   | Merge sort | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | yes |
   | Quick sort | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ | no |
   | Heap sort | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ | no |

   - No comparison-based sort can beat $O(n \log n)$ in the worst case.

   </details>

2. **What is the time complexity of binary search?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
    ক) O(n)  
    খ) O(n^2)  
    গ) O(\log n)  
    ঘ) O(1)

   answer: গ — O(\log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) O(log n).** Binary search cuts the search range in half at every step, so it needs only about $\log_2 n$ steps.

   **Why it is right**

   *Binary search* works on a **sorted** array. It looks at the middle element:

   - if it equals the key, the search ends;
   - if the key is smaller, it searches only the left half;
   - if the key is larger, it searches only the right half.

   After each step the range shrinks: n → n/2 → n/4 → … → 1. The number of halvings needed is $\log_2 n$. For 1,024 elements that is only 10 comparisons; for about one million elements, only 20. Its recurrence is $T(n) = T(n/2) + 1$, which solves to $O(\log n)$.

   **Why the other options are wrong**

   - **(ক) O(n)** – this is linear search, which may check every element.
   - **(খ) O(n^2)** – this is the time of simple sorts like bubble sort, not of a search.
   - **(ঘ) O(1)** – only the **best case** of binary search (key found at the first middle). Average and worst cases are $O(\log n)$.

   **Remember for the exam**

   | Case / item | Binary search | Linear search |
   |---|---|---|
   | Best case | $O(1)$ | $O(1)$ |
   | Average case | $O(\log n)$ | $O(n)$ |
   | Worst case | $O(\log n)$ | $O(n)$ |
   | Needs sorted data? | yes | no |
   | Extra space | $O(1)$ iterative, $O(\log n)$ recursive | $O(1)$ |

   - Binary search follows the divide (decrease) and conquer idea.
   - Searching in a balanced BST is also $O(\log n)$; in a skewed BST it becomes $O(n)$.
   - Middle index: `mid = low + (high - low) / 2` avoids integer overflow.

   </details>

3. **_____ method is often used to prove lower bounds in sorting.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) Recursion tree  
   (b) Master theorem  
   (c) Decision tree  
   (d) Dynamic programming

   answer: c — Decision tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Decision tree.** The decision tree model is used to prove that any comparison-based sort needs at least $\Omega(n \log n)$ comparisons in the worst case.

   **Why it is right**

   A *lower bound* is the minimum work that **every** possible algorithm must do. To find it for sorting, we draw the sort as a **decision tree**:

   - each internal node is one comparison, such as "is x < y?";
   - each branch is the yes/no result;
   - each leaf is one final sorted order.

   n distinct items can be arranged in $n!$ ways, and the sort must be able to output any of them, so the tree needs at least $n!$ leaves. A binary tree of height h has at most $2^h$ leaves. So $2^h \ge n!$, which gives $h \ge \log_2(n!)$. Using Stirling's approximation, $\log_2(n!) \approx n \log_2 n$. The height is the worst-case number of comparisons, so the worst case is $\Omega(n \log n)$.

   ![Decision tree in which every internal node is a comparison x < y with two branches](images/algorithm-sorting-lower-bound-decision-tree.png)
   *Figure: Each node of the decision tree is one comparison; each root-to-leaf path is one run of the sort. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Recursion tree** – used to *solve recurrences* (find the running time of one algorithm), not to bound all algorithms.
   - **(b) Master theorem** – a formula for recurrences of the form $T(n) = aT(n/b) + f(n)$; again for one algorithm.
   - **(d) Dynamic programming** – a design technique for building algorithms, not a proof method.

   **Remember for the exam**

   - Lower bound of comparison sorting = $\Omega(n \log n)$, so Merge sort and Heap sort are *asymptotically optimal*.
   - Non-comparison sorts escape this bound: Counting sort $O(n + k)$, Radix sort $O(d(n + k))$, Bucket sort $O(n)$ average.
   - To sort 3 elements: $3! = 6$ leaves, so at least $\lceil \log_2 6 \rceil = 3$ comparisons are needed in the worst case.
   - Recursion tree, substitution and the Master theorem are the three ways to solve recurrences.

   </details>

4. **Which of the following runs the fastest?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) O(log(n))  
   (b) O(n)  
   (c) O(n \\* log(n))  
   (d) O()

   answer: a — O(log(n))  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) O(log(n)).** Among the readable options, $O(\log n)$ grows the slowest, so that algorithm finishes fastest for large n.

   **Why it is right**

   Big-O notation tells how the running time grows as the input size n grows. A function that grows more slowly means fewer steps, so a faster algorithm for big inputs. Compare the options for n = 1,024:

   | Big-O | Steps for n = 1,024 |
   |---|---|
   | $O(\log n)$ | 10 |
   | $O(n)$ | 1,024 |
   | $O(n \log n)$ | 10,240 |

   $O(\log n)$ is the clear winner. Note: option (d) is printed as "O()", which is incomplete. If the paper meant $O(1)$ (constant time), then (d) would be even faster, because constant time does not grow at all. With the options as printed, (a) is the answer.

   ![Graph comparing the growth of 1, log n, square root of n, n, n log n, n squared, 2 to the n, and n factorial](images/algorithm-big-o-growth-rates-comparison.png)
   *Figure: Growth of common complexity functions; lower curves are faster. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - **(b) O(n)** – grows in a straight line with n; slower than $\log n$.
   - **(c) O(n log n)** – grows faster than n, so it is slower still.
   - **(d) O()** – not a valid complexity as printed.

   **Remember for the exam** – order from fastest to slowest:

   $$O(1) < O(\log n) < O(\sqrt{n}) < O(n) < O(n \log n) < O(n^2) < O(n^3) < O(2^n) < O(n!) < O(n^n)$$

   - $O(1)$: array access by index, stack push/pop.
   - $O(\log n)$: binary search, balanced BST search.
   - $O(n)$: linear search; $O(n \log n)$: merge sort, heap sort.
   - $O(n^2)$: bubble, selection, insertion sort; $O(2^n)$: naive recursive Fibonacci.

   </details>

5. **The time taken by NP-class sorting algorithm is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) O (1)  
   (b) O (log n)  
   (c) O(n²)  
   (d) O(n)

   answer: c — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) O(n²)** (as per the exam key). The question's wording is non-standard: sorting is actually a **P** problem, and simple sorting algorithms take polynomial time $O(n^2)$.

   **Why it is right**

   Complexity classes group problems by how hard they are:

   - **P** – problems that can be **solved** in polynomial time, such as $O(n)$, $O(n^2)$ or $O(n^3)$.
   - **NP** – problems whose answer can be **checked** in polynomial time. Every P problem is also in NP (P ⊆ NP).

   Sorting is solved in polynomial time, so it is in P, and therefore also in NP. There is no special "NP-class sorting algorithm". The examiner most likely wanted the typical polynomial time of a basic sort (bubble, selection, insertion), which is $O(n^2)$. Among the options, $O(n^2)$ is the only time that a general sorting algorithm can actually have.

   **Why the other options are wrong**

   - **(a) O(1)** – a sort must at least look at every element, so it cannot be constant time.
   - **(b) O(log n)** – less than n; you cannot even read all n items in that time.
   - **(d) O(n)** – possible only for special non-comparison sorts (e.g. counting sort on a small range), not for sorting in general. Comparison sorts need at least $\Omega(n \log n)$.

   **Remember for the exam**

   | Class | Meaning | Examples |
   |---|---|---|
   | P | solved in polynomial time | sorting, searching, shortest path, MST |
   | NP | answer verified in polynomial time | SAT, Sudoku, subset sum |
   | NP-Complete | in NP and NP-Hard | 3-SAT, vertex cover, Hamiltonian cycle |
   | NP-Hard | at least as hard as every NP problem | optimisation TSP, Halting problem |

   - Bubble / selection / insertion sort: $O(n^2)$; merge / heap sort: $O(n \log n)$.
   - P ⊆ NP; whether P = NP is still an open question.

   </details>

6. **The Θ notation in asymptotic evaluation represents—** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Best case  
   b) Base case  
   c) Average case  
   d) Worst case

   answer: c — Average case  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Average case.** Θ (Theta) gives a *tight bound* – the running time is bounded from above and below by the same function – and exam keys (and GeeksforGeeks) link it to average-case analysis.

   **Why it is right**

   There are three main asymptotic notations. They describe how the running time grows as input size n grows:

   - **Big-O (O)** – an *upper bound*: the time grows **no faster** than f(n). Linked to the **worst case**.
   - **Omega (Ω)** – a *lower bound*: the time grows **at least** as fast as f(n). Linked to the **best case**.
   - **Theta (Θ)** – a *tight bound*: the time grows **exactly** like f(n), up to constant factors. Formally, $c_1 \cdot g(n) \le f(n) \le c_2 \cdot g(n)$ for large n. Linked to the **average case**.

   Strictly speaking, Θ is about how tight the bound is, not about which case is used – you can give a Θ bound for the worst case too (e.g. insertion sort is $\Theta(n^2)$ in the worst case). But in exam MCQs the standard match is O → worst, Ω → best, Θ → average.

   ![Graph of Theta notation: f(n) stays between c1 times g(n) below and c2 times g(n) above after n0](images/algorithm-theta-notation-tight-bound.png)
   *Figure: Θ notation – f(n) is squeezed between two multiples of g(n). Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **a) Best case** – usually described with Ω (lower bound).
   - **b) Base case** – this is the stopping condition of a recursive function, not an asymptotic notation idea.
   - **d) Worst case** – usually described with Big-O (upper bound).

   **Remember for the exam**

   | Notation | Bound | Usual case | Analogy |
   |---|---|---|---|
   | O | upper | worst | ≤ |
   | Ω | lower | best | ≥ |
   | Θ | tight (both) | average | = |
   | o (little-o) | strict upper | – | < |
   | ω (little-omega) | strict lower | – | > |

   - If $f(n) = O(g(n))$ and $f(n) = \Omega(g(n))$, then $f(n) = \Theta(g(n))$.
   - Merge sort is $\Theta(n \log n)$ in every case.

   </details>

7. **What is time complexity of Huffman coding?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016], [nipu bhai mcq clouditorg exam]*  
   A) O(n)  
   B) O(n log n)  
   C) O(n (log n)²)  
   D) O(n²)

   answer: B — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) O(n log n).** Huffman coding builds its tree with a min-heap: it does about n heap operations, and each one costs $O(\log n)$, so the total is $O(n \log n)$ (n = number of unique characters).

   **Why it is right**

   *Huffman coding* is a **greedy** algorithm for lossless data compression. It gives short binary codes to frequent characters and long codes to rare ones. The steps:

   - Step 1: Make a leaf node for every character with its frequency and put all of them in a **min-heap** (a tree that always keeps the smallest value at the top). Building the heap: $O(n)$.
   - Step 2: Remove the two nodes with the smallest frequencies (two *extract-min* operations, $O(\log n)$ each).
   - Step 3: Join them under a new node whose frequency is their sum, and insert it back ($O(\log n)$).
   - Step 4: Repeat until one node (the root) is left. This takes $n - 1$ rounds.

   Total: $(n - 1) \times O(\log n) = O(n \log n)$. Reading the codes: left edge = 0, right edge = 1.

   ![Huffman tree for characters a to f with frequencies 5, 9, 12, 13, 16 and 45; left edges are 0 and right edges are 1](images/algorithm-huffman-tree-codes.png)
   *Figure: A Huffman tree – the most frequent character f gets the shortest code 0. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **A) O(n)** – possible only if the frequencies are **already sorted** (two-queue method); the general algorithm is $O(n \log n)$.
   - **C) O(n (log n)²)** – too high; each round needs only a constant number of $O(\log n)$ heap operations.
   - **D) O(n²)** – this would happen only with an unsorted list searched linearly each round, not with a heap.

   **Remember for the exam**

   - Huffman coding = greedy method; gives an optimal **prefix code** (no code is the prefix of another).
   - Invented by David A. Huffman (1952). Used in ZIP/DEFLATE, JPEG and MP3.
   - Number of internal nodes in the tree = n − 1.
   - Other greedy algorithms: Prim's and Kruskal's MST, Dijkstra, fractional knapsack, activity selection.

   </details>

8. **Two main measures for the efficiency of an algorithm are?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1035]*  
   A) Processor and memory  
   B) complexity and capacity  
   C) Time and space  
   D) Data and space

   answer: C — Time and space  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Time and space.** The efficiency of an algorithm is measured by how much **time** it takes and how much **memory (space)** it uses, both as a function of the input size n.

   **Why it is right**

   - **Time complexity** – how the number of basic steps grows as n grows. It is written with Big-O, e.g. $O(n)$ or $O(n \log n)$. We count steps instead of seconds, because seconds depend on the machine.
   - **Space complexity** – how much memory the algorithm needs as n grows. It includes the input plus **auxiliary space** (extra memory such as temporary arrays or the recursion stack).

   The two often trade against each other (*time–space trade-off*). For example, dynamic programming stores old results in a table – it uses more memory but saves a lot of time.

   **Why the other options are wrong**

   - **A) Processor and memory** – these are hardware parts, not measures of an algorithm.
   - **B) Complexity and capacity** – "complexity" is the general idea, and "capacity" is a storage term; neither is the pair of measures.
   - **D) Data and space** – "data" is the input, not a measure of efficiency.

   **Remember for the exam**

   | Algorithm | Time | Auxiliary space |
   |---|---|---|
   | Linear search | $O(n)$ | $O(1)$ |
   | Binary search (iterative) | $O(\log n)$ | $O(1)$ |
   | Bubble sort | $O(n^2)$ | $O(1)$ (in-place) |
   | Merge sort | $O(n \log n)$ | $O(n)$ |
   | Quick sort | $O(n \log n)$ average | $O(\log n)$ stack |

   - *In-place* algorithm = uses only $O(1)$ extra space.
   - Analysis done before coding (on the algorithm) is *a priori*; measuring the running program is *a posteriori*.

   </details>

9. **What will be the time complexity of the following algorithm?** *[49th Special BCS (Computer Science) nipu bhai mcq 829]*  
   ```c
   sum = 0;
   for(i = 1; i <= n; i = i*2) for(j = 1; j <= n; j + + ) sum + = i*j;
   ```

   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n log n)

   answer: d — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) O(n log n).** The outer loop doubles `i` each time, so it runs about $\log_2 n$ times; the inner loop runs n times for each of those; total $n \log n$.

   **Why it is right**

   The code (`j + +` and `sum + =` are typos for `j++` and `sum +=`):

   ```c
   sum = 0;
   for (i = 1; i <= n; i = i * 2)
       for (j = 1; j <= n; j++)
           sum += i * j;
   ```

   Step 1 – outer loop: `i` takes the values 1, 2, 4, 8, … while `i <= n`. After k rounds, $i = 2^k$. The loop stops when $2^k > n$, so it runs $\lfloor \log_2 n \rfloor + 1$ times, which is $O(\log n)$.

   Step 2 – inner loop: `j` goes from 1 to n in steps of 1, so it runs exactly n times. It does **not** depend on `i`.

   Step 3 – total: the statement `sum += i * j` runs $n \times (\lfloor \log_2 n \rfloor + 1)$ times. Example: for n = 8, the outer loop runs for i = 1, 2, 4, 8 (4 times) and the inner loop 8 times each, so 32 steps = $8 \times (3 + 1)$. Dropping constants gives $O(n \log n)$.

   **Why the other options are wrong**

   - **(a) O(n)** – ignores the outer loop's $\log n$ rounds.
   - **(b) O(log n)** – counts only the outer loop and ignores the inner loop.
   - **(c) O(n²)** – would be right only if the outer loop also went up by 1 (`i++`).

   **Remember for the exam**

   | Loop pattern | Complexity |
   |---|---|
   | `for (i=1; i<=n; i++)` | $O(n)$ |
   | `for (i=1; i<=n; i*=2)` or `i/=2` | $O(\log n)$ |
   | two nested `i++` loops up to n | $O(n^2)$ |
   | outer `i*=2`, inner `j` to n | $O(n \log n)$ |
   | outer `i++`, inner `j*=2` up to n | $O(n \log n)$ |
   | outer `i*=2`, inner `j` up to `i` | $O(n)$ (1+2+4+…+n ≈ 2n) |
   | `for (i=1; i*i<=n; i++)` | $O(\sqrt{n})$ |

   </details>

## NP-Completeness & Computability (1)

1. **Travelling Salesperson Problem is an example of-** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 173], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Polynomial-time  
   (b) NP-Complete  
   (c) NP  
   (d) NP-Hard

   answer: b — NP-Complete  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) NP-Complete.** The Travelling Salesperson Problem (TSP) - find the shortest route that visits every city exactly once and comes back home - is the textbook example of an NP-Complete problem, when it is asked as a yes/no (decision) question.

   **Why it is right**

   - **NP** is the class of yes/no problems whose answer can be *checked* in polynomial time, if someone gives you a proposed solution.
   - A problem is **NP-Hard** if every NP problem can be reduced to it in polynomial time, so it is at least as hard as anything in NP.
   - A problem is **NP-Complete** if it is both in NP and NP-Hard.

   Textbooks such as CLRS state TSP as a decision problem: "Is there a tour of cost at most K?" This version is in NP, because a given tour can be checked quickly (visit every city once, add up the costs, compare with K). It is also NP-Hard, because the Hamiltonian cycle problem can be reduced to it in polynomial time. So it is **NP-Complete**, and that is the answer most keys give.

   **A note on the other key.** If TSP is read as an *optimisation* problem ("find the shortest tour"), it is not a yes/no question, so it is not in NP and is called **NP-Hard**. GeeksforGeeks, for example, proves "TSP is NP-Hard". Both labels appear in exam keys; the same question from this exam is keyed NP-Hard in another source of this bank. Since every NP-Complete problem is also NP-Hard, (d) is not false either, but the standard name for TSP's class is NP-Complete.

   **Why the other options are wrong**

   - **(a) Polynomial-time** - no polynomial-time algorithm for TSP is known.
   - **(c) NP** - true for the decision version, but it does not show the full class; NP also contains easy problems (everything in P).
   - **(d) NP-Hard** - correct for the optimisation version, but not the standard classification asked here.

   **Remember for the exam**

   - Brute-force TSP checks $(n-1)!/2$ tours; Held–Karp dynamic programming takes $O(n^2 2^n)$.
   - First NP-Complete problem: **SAT** (Cook–Levin theorem, 1971).
   - Classic NP-Complete problems: 3-SAT, vertex cover, clique, Hamiltonian cycle, subset sum, graph colouring (k ≥ 3), 0/1 knapsack (decision).
   - The **Halting problem** is NP-Hard but not in NP (it is undecidable).
   - If any NP-Complete problem gets a polynomial algorithm, then P = NP.

   </details>
