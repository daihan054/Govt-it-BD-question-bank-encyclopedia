<!-- TOC START -->
**Table of Contents** — 9 subtopics · 261 questions

MCQ **practice questions** for **Algorithm** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Sorting Algorithms (68)](#sorting-algorithms-68)
- [Complexity & Analysis (52)](#complexity--analysis-52)
- [Graph Algorithms (46)](#graph-algorithms-46)
- [Dynamic Programming & Greedy (38)](#dynamic-programming--greedy-38)
- [Algorithm Design Paradigms (29)](#algorithm-design-paradigms-29)
- [Searching Algorithms (15)](#searching-algorithms-15)
- [NP-Completeness & Computability (6)](#np-completeness--computability-6)
- [String Matching & Computational Geometry (4)](#string-matching--computational-geometry-4)
- [Parallel Algorithms & Speedup (3)](#parallel-algorithms--speedup-3)

<!-- TOC END -->

---

## Sorting Algorithms (68)

1. **The binary tree sort implemented using a self–balancing binary search tree takes ____ time is worst case.** *[nipu bhai mcq 132]*  
   (a) O(nlogn)  
   (b) O(n)  
   (c) O(n²)  
   (d) O(logn)

   answer: a — O(nlogn)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(nlogn).** With a self-balancing BST, every insert costs O(log n) even in the worst case, so n inserts cost O(n log n), and the final walk adds only O(n).

   **Tree sort** works in two steps. First, insert every element into a *binary search tree* (BST), a tree where each left child is smaller and each right child is larger than its parent. Second, do an *in-order traversal* (left, root, right), which prints the elements in sorted order.

   With a plain BST, sorted input builds a tree that looks like a linked list. Each insert then costs O(n), and the whole sort becomes O(n²). A *self-balancing* BST, such as an AVL tree or a Red-Black tree, keeps its height near log n after every insert. So each insert is O(log n) and the worst case drops to O(n log n).

   **Why the other options are wrong:**
   - (b) O(n): a comparison-based sort cannot beat O(n log n) in the worst case.
   - (c) O(n²): this is the worst case of tree sort with a plain, unbalanced BST.
   - (d) O(logn): this is the cost of one insert, not of sorting all n items.

   **Remember for the exam:**

   | Tree sort with | Average | Worst |
   |---|---|---|
   | Plain BST | O(n log n) | O(n²) (sorted input) |
   | AVL / Red-Black tree | O(n log n) | O(n log n) |

   - In-order traversal of any BST gives the keys in ascending order.
   - Tree sort needs O(n) extra space for the tree nodes.
   - Lower bound for any comparison sort: Ω(n log n).

   </blockquote>
   </details>

2. **Sorting is useful for** *[nipu bhai mcq 151]*  
   (a) Report generation  
   (b) Minimizing the storage needed and responding to queries easily  
   (c) Making searching easier and efficient  
   (d) Both a and c

   answer: d — Both a and c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both a and c.** Sorting helps to produce ordered reports and makes searching easier and faster.

   *Sorting* means arranging data in a fixed order, such as ascending or descending. Once data is sorted, two big benefits follow:
   - **Faster searching.** On a sorted array we can use *binary search*, which halves the search range at each step and needs only O(log n) comparisons instead of the O(n) of linear search.
   - **Report generation.** Reports such as merit lists, phone directories or sales by date must be printed in order, so the data is sorted first.

   **Why the other options are wrong:**
   - (a) Report generation: true, but only part of the answer.
   - (b) Minimizing storage: sorting only rearranges items; it does not reduce the space they need.
   - (c) Easier searching: true, but only part of the answer.

   **Remember for the exam:**
   - Binary search works only on sorted data: O(log n).
   - Linear search works on any data: O(n).
   - Sorting also makes it easy to find duplicates, the minimum, the maximum and the median.
   - Internal sorting: all data fits in main memory. External sorting: data is on disk (e.g. external merge sort).

   </blockquote>
   </details>

3. **Which of the following sorting algorithms is the fastest for sorting small arrays?** *[nipu bhai mcq 154]*  
   (a) Quick sort  
   (b) Shell sort  
   (c) Insertion sort  
   (d) Heap sort

   answer: c — Insertion sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Insertion sort.** For a small array, insertion sort is the fastest in practice because it has very little overhead.

   *Insertion sort* takes one element at a time and slides it left into its correct place among the elements already sorted. Its worst case is O(n²), but for small n (say, fewer than 10–20 items) this hardly matters. What matters is the constant work per step, and insertion sort has almost none: no recursion, no extra arrays, no pivot choice. That is why real libraries switch to insertion sort for small pieces. For example, *Timsort* and *Introsort* both use insertion sort on small sub-arrays.

   **Why the other options are wrong:**
   - (a) Quick sort: O(n log n) on average, but recursion and partitioning cost more than they save on tiny inputs.
   - (b) Shell sort: an improved insertion sort for medium arrays; its gap passes are wasted work on small arrays.
   - (d) Heap sort: building and fixing the heap has a large constant factor.

   **Remember for the exam:**

   | Situation | Best choice |
   |---|---|
   | Small array | Insertion sort |
   | Nearly sorted array | Insertion sort (close to O(n)) |
   | Large random array (in memory) | Quick sort |
   | Worst case must be O(n log n) | Merge sort / Heap sort |
   | Fewest swaps | Selection sort |
   | Data on disk | External merge sort |

   </blockquote>
   </details>

4. **Which of the following sorting algorithm does not use recursion?** *[nipu bhai mcq 154]*  
   (a) bottom up merge sort  
   (b) merge sort  
   (c) heap sort  
   (d) quick sort

   answer: a — bottom up merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) bottom up merge sort.** Bottom-up merge sort is built from plain loops, so it needs no recursion at all.

   *Recursion* means a function calls itself. Normal (*top-down*) merge sort splits the array in half again and again with recursive calls. *Bottom-up merge sort* (also called iterative merge sort) works the other way round:
   - Step 1: Treat every single element as a sorted run of size 1.
   - Step 2: Merge neighbouring runs of size 1 into runs of size 2.
   - Step 3: Merge runs of size 2 into runs of size 4, then 8, and so on, until one run covers the whole array.

   Two nested loops (one for the run size, one for the position) do all the work. Time stays O(n log n) and extra space stays O(n).

   **Why the other options are wrong:**
   - (b) merge sort: the standard version is top-down and recursive.
   - (c) heap sort: its *heapify* step is normally written recursively (GeeksforGeeks' code calls `heapify` inside itself). It *can* be rewritten with a loop, but the standard answer to this question is bottom-up merge sort only.
   - (d) quick sort: it calls itself on the left and right parts after partitioning.

   **Remember for the exam:**
   - Any recursive sort can be made iterative by using an explicit **stack** (e.g. iterative quick sort keeps sub-array bounds on a stack).
   - Bottom-up merge sort needs no stack, because run boundaries are computed directly.
   - Heap sort: O(n log n) in all cases, in-place, not stable.
   - Merge sort: O(n log n) in all cases, O(n) extra space, stable.

   </blockquote>
   </details>

5. **Which of the following sorting algorithms is the fastest?** *[nipu bhai mcq 154]*  
   (a) Merge sort  
   (b) Shell sort  
   (c) Insertion sort  
   (d) Quick sort

   answer: d — Quick sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Quick sort.** On average, quick sort is the fastest general-purpose sorting algorithm in practice.

   *Quick sort* picks a *pivot* element, moves smaller items to its left and larger items to its right (this step is called *partitioning*), then sorts both sides the same way. Its average time is O(n log n), like merge sort, but it is usually faster in real runs because:
   - it sorts *in place*, so it needs no extra array;
   - its inner loop is very simple, so the hidden constant factor is small;
   - it reads memory in order, which uses the CPU cache well.

   Its worst case is O(n²) (for example, sorted input with the first element as pivot), but a random or median-of-three pivot makes that very unlikely.

   **Why the other options are wrong:**
   - (a) Merge sort: O(n log n) always, but it copies data into an extra O(n) array, which costs time.
   - (b) Shell sort: about O(n^1.25) to O(n^1.5) on average, slower than O(n log n) for large n.
   - (c) Insertion sort: O(n²) on average; fast only for small or nearly sorted arrays.

   **Remember for the exam:**

   | Algorithm | Best | Average | Worst | Extra space | Stable |
   |---|---|---|---|---|---|
   | Quick | n log n | n log n | n² | O(log n) | No |
   | Merge | n log n | n log n | n log n | O(n) | Yes |
   | Heap | n log n | n log n | n log n | O(1) | No |
   | Insertion | n | n² | n² | O(1) | Yes |
   | Shell | n log n | ~n^1.25 | n² | O(1) | No |

   </blockquote>
   </details>

6. **For merging two sorted lists of sizes m and n into a sorted list of size m+ n. Find out the time complexity of this merging process.** *[nipu bhai mcq 155]*  
   (a) O(m)  
   (b) O(n)  
   (c) O(m + n)  
   (d) O(log(m) + log(n))

   answer: c — O(m + n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(m + n).** Merging walks through both lists once, and every step moves one element to the output, so the total work is m + n steps.

   The *merge* step keeps one pointer at the front of each sorted list. At every step it compares the two front elements, copies the smaller one to the output, and moves that pointer forward. When one list runs out, the rest of the other list is copied directly. Each element is copied exactly once, so the time is proportional to m + n.

   Example: merge `[1, 4, 9]` (m = 3) and `[2, 3, 10, 12]` (n = 4). Output: 1, 2, 3, 4, 9, then copy 10, 12. Seven elements were placed, so the work is 7 = m + n.

   **Why the other options are wrong:**
   - (a) O(m) and (b) O(n): each ignores the elements of the other list, which also must be copied.
   - (d) O(log m + log n): logarithmic time is possible for a search, but merging must touch every element.

   **Remember for the exam:**
   - Comparisons in the worst case: **m + n − 1** (the lists interleave).
   - Comparisons in the best case: **min(m, n)** (all of one list is smaller).
   - Merge sort uses this merge at every level: n work per level × log n levels = O(n log n).
   - The merge needs O(m + n) extra space for the output array.

   </blockquote>
   </details>

7. **A machine needs a minimum of 100 sec to sort 1000 names by quick sort. The minimum time needed to sort 100 names will be approximately** *[nipu bhai mcq 155], [nipu bhai mcq 170]*  
   (a) 50.2 sec  
   (b) 6.7 sec  
   (c) 72.7 sec  
   (d) 11.2 sec

   answer: b — 6.7 sec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 6.7 sec.** Quick sort's best-case (minimum) time grows as n log n, so we scale 100 sec by the ratio of n log n values.

   The *minimum* (best case) time of quick sort happens when every pivot splits the array into two equal halves. Then the time is $T(n) = c \cdot n \log n$, where c is a constant for this machine. Using base-10 logs (any base gives the same ratio):

   - Step 1: For 1000 names, $1000 \times \log 1000 = 1000 \times 3 = 3000$ units take 100 sec.
   - Step 2: For 100 names, $100 \times \log 100 = 100 \times 2 = 200$ units.
   - Step 3: Time = $100 \times \frac{200}{3000} = \frac{20000}{3000} \approx 6.67$ sec.

   So the answer is about **6.7 sec**.

   **Why the other options are wrong:**
   - (a) 50.2 sec, (c) 72.7 sec: far too large; one-tenth of the input cannot take half the time for an n log n algorithm.
   - (d) 11.2 sec: does not match any correct n log n ratio (a pure linear scale would give 10 sec).

   **Remember for the exam:**

   | Growth | How to scale time when n changes |
   |---|---|
   | O(n) | multiply by n₂/n₁ |
   | O(n log n) | multiply by (n₂ log n₂)/(n₁ log n₁) |
   | O(n²) | multiply by (n₂/n₁)² |

   - Quick sort best/average: O(n log n); worst: O(n²).
   - Use the same log base in the top and bottom of the ratio; the base cancels out.

   </blockquote>
   </details>

8. **A machine took 200 sec to sort 200 names, using bubble sort. In 800 sec, it can approximately sort.** *[nipu bhai mcq 155]*  
   (a) 400 names  
   (b) 800 names  
   (c) 750 names  
   (d) 900 names

   answer: a — 400 names  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 400 names.** Bubble sort takes time proportional to n², so 4 times the time sorts only √4 = 2 times as many names.

   *Bubble sort* compares neighbouring items and swaps them if they are in the wrong order, pass after pass. It needs about n² steps, so we write $T(n) = c \cdot n^2$.

   - Step 1: From the given data, $c \times 200^2 = 200$ sec, so $c = \frac{200}{40000} = \frac{1}{200}$.
   - Step 2: In 800 sec, $\frac{n^2}{200} = 800$, so $n^2 = 160000$.
   - Step 3: $n = \sqrt{160000} = 400$ names.

   Shortcut: the time grew 800/200 = 4 times, so n grows √4 = 2 times: 200 × 2 = 400.

   **Why the other options are wrong:**
   - (b) 800 names: this assumes time grows linearly (O(n)), which is not true for bubble sort.
   - (c) 750 and (d) 900 names: these do not satisfy n² ∝ time; 900 names would need (900/200)² × 200 ≈ 4050 sec.

   **Remember for the exam:**
   - O(n²) sorts (bubble, selection, insertion): double n means 4 times the time.
   - O(n log n) sorts: double n means a little more than 2 times the time.
   - O(n) work: double n means double the time.
   - Bubble sort: best case O(n) with a "no swap" flag; average and worst O(n²); stable; in-place.

   </blockquote>
   </details>

9. **Which sort will operate in quadratic time relative to the number of elements in the array (on the average)?** *[nipu bhai mcq 155]*  
   (a) Quick sort  
   (b) Bubble sort  
   (c) Heap sort  
   (d) Merge sort

   answer: b — Bubble sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Bubble sort.** Bubble sort needs about n²/2 comparisons even on average, so its average time is quadratic, O(n²).

   *Quadratic time* means the running time grows with the square of the input size n: double the input and the time becomes about four times larger. Bubble sort compares each pair of neighbours in every pass and needs up to n − 1 passes. On random data, about half of all pairs are out of order, so it does O(n²) swaps and comparisons on average.

   **Why the other options are wrong:**
   - (a) Quick sort: average O(n log n). It becomes O(n²) only in its worst case, not on average.
   - (c) Heap sort: O(n log n) in all cases.
   - (d) Merge sort: O(n log n) in all cases.

   **Remember for the exam:**

   | Algorithm | Best | Average | Worst |
   |---|---|---|---|
   | Bubble | O(n) (with swap flag) | O(n²) | O(n²) |
   | Selection | O(n²) | O(n²) | O(n²) |
   | Insertion | O(n) | O(n²) | O(n²) |
   | Quick | O(n log n) | O(n log n) | O(n²) |
   | Merge | O(n log n) | O(n log n) | O(n log n) |
   | Heap | O(n log n) | O(n log n) | O(n log n) |

   - Selection sort is O(n²) even in the best case.

   </blockquote>
   </details>

10. **If one uses straight two-way merge sort algorithm to sort the following elements in ascending order: 20, 47, 15,8,9,4, 40, 30, 12, 17 Then the order of these elements after the 2nd pass of the algorithm is** *[nipu bhai mcq 156]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17.** Straight two-way merge sort first merges single elements into sorted pairs, then merges pairs into sorted runs of four.

   *Straight two-way merge sort* is the bottom-up (iterative) form of merge sort. In pass k it merges neighbouring sorted runs of length $2^{k-1}$ into runs of length $2^k$. A run left without a partner is carried over unchanged.

   Input: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17

   - Step 1 (pass 1, runs of 1 into runs of 2): (20, 47) (8, 15) (4, 9) (30, 40) (12, 17)
   - Step 2 (pass 2, runs of 2 into runs of 4):
     - (20, 47) + (8, 15) gives (8, 15, 20, 47)
     - (4, 9) + (30, 40) gives (4, 9, 30, 40)
     - (12, 17) has no partner, so it stays (12, 17)

   After pass 2: **8, 15, 20, 47, 4, 9, 30, 40, 12, 17**, which is option (b).

   **Why the other options are wrong:**
   - (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40: its first run of five numbers is not what any pass of runs of 4 can make.
   - (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17: groups the input in threes, which is not two-way merging.
   - (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40: has a sorted run of 6, which no pass of a two-way merge produces (pass 3 would give runs of 8).

   **Remember for the exam:**
   - Number of passes for n elements: ⌈log₂ n⌉. For n = 10 that is 4 passes.
   - Pass 3 here gives 4, 8, 9, 15, 20, 30, 40, 47, 12, 17; pass 4 gives the fully sorted list.
   - Merge sort: O(n log n) in every case, O(n) extra space, stable.
   - Each pass does O(n) work, because every element is copied once.

   </blockquote>
   </details>

11. **The way a card game player arranges his cards as he picks them up one by one, is an example of** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Merge sort

   answer: c — Insertion sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Insertion sort.** A card player takes one new card at a time and slides it into its correct place among the cards already in hand, which is exactly how insertion sort works.

   *Insertion sort* splits the array into two parts: a sorted part on the left and an unsorted part on the right. At each step it picks the first unsorted element (the "new card") and shifts larger sorted elements one place right until it finds the right gap, then drops the element there. After the last element is inserted, the whole array is sorted.

   Example with cards 7, 3, 9, 1:
   - Pick 3: insert before 7, giving 3, 7 | 9, 1
   - Pick 9: already in place, giving 3, 7, 9 | 1
   - Pick 1: shift 9, 7, 3 right and insert, giving 1, 3, 7, 9

   **Why the other options are wrong:**
   - (a) Bubble sort: repeatedly swaps neighbouring items across the whole list; no player does that.
   - (b) Selection sort: scans all remaining items to find the smallest first; a player does not look at future cards.
   - (d) Merge sort: splits the list into halves and merges them; not how cards are picked one by one.

   **Remember for the exam:**
   - Insertion sort is an *online* algorithm: it can sort items as they arrive.
   - Best case O(n) (already sorted), worst and average O(n²).
   - Stable and in-place, needs O(1) extra space.
   - Real-life links: playing cards → insertion sort; picking the smallest each time → selection sort; heavy bubbles rising → bubble sort.

   </blockquote>
   </details>

12. **You want to check whether a given set of items is sorted. Which of the following sorting methods will be the most efficient if it is already is sorted order?** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Merge sort

   answer: c — Insertion sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Insertion sort.** On already sorted input, insertion sort makes only n − 1 comparisons and no shifts, so it finishes in linear time, O(n).

   In *insertion sort*, each new element is compared with the last element of the sorted part. If the input is already sorted, that single comparison shows the element is already in place, so nothing moves. For n elements this costs n − 1 comparisons in total, which is exactly the work needed just to check that a list is sorted. This best case comes from the basic algorithm itself; no extra trick is needed.

   Note: *bubble sort* can also stop after one pass, but only if it is written with an extra "swapped" flag that ends the sort when a pass makes no swap. Without that flag it still runs all n − 1 passes, which is O(n²). Some books accept both answers; the standard single answer is insertion sort.

   **Why the other options are wrong:**
   - (a) Bubble sort: O(n) only with the swap-flag optimisation; the plain version is O(n²).
   - (b) Selection sort: always scans the whole unsorted part to find the minimum, so it is O(n²) even on sorted input.
   - (d) Merge sort: always divides and merges, so it is O(n log n) no matter what.

   **Remember for the exam:**

   | Algorithm | On sorted input |
   |---|---|
   | Insertion sort | O(n), best case |
   | Bubble sort (with flag) | O(n) |
   | Selection sort | O(n²) |
   | Merge / Heap sort | O(n log n) |
   | Quick sort (first/last pivot) | O(n²), worst case |

   </blockquote>
   </details>

13. **Which of the following sorting methods will be the best if number of swapping done, is the only measure of efficiency?** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Quick sort

   answer: b — Selection sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Selection sort.** Selection sort makes at most n − 1 swaps, which is the fewest among these methods.

   *Selection sort* works in passes. In each pass it scans the unsorted part, finds the smallest element, and swaps it once into the first unsorted position. So every pass makes at most one swap, and there are n − 1 passes. Even though it makes O(n²) comparisons, its swaps are only O(n). This makes it useful when writing to memory is costly, for example on flash memory (EEPROM) where each write wears the chip.

   **Why the other options are wrong:**
   - (a) Bubble sort: swaps once for every *inversion* (pair out of order), which can be n(n − 1)/2 swaps.
   - (c) Insertion sort: shifts elements once per inversion, also up to O(n²) moves.
   - (d) Quick sort: does O(n log n) swaps on average during partitioning.

   **Remember for the exam:**

   | Algorithm | Comparisons (worst) | Swaps/moves (worst) |
   |---|---|---|
   | Selection | O(n²) | O(n), at most n − 1 |
   | Bubble | O(n²) | O(n²) |
   | Insertion | O(n²) | O(n²) |
   | Quick | O(n²) | O(n²) |

   - Bubble sort swaps = number of inversions in the array.
   - *Cycle sort* makes the theoretical minimum number of memory writes.
   - Selection sort is not stable in its usual form.

   </blockquote>
   </details>

14. **You are asked to sort 15 randomly generated numbers. You should prefer** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Heap sort

   answer: c — Insertion sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Insertion sort.** For a small input like 15 numbers, insertion sort is the simple and fast choice because it has almost no overhead.

   When n is small, the big-O class matters less than the constant work per step. *Insertion sort* (insert each new item into its place among the sorted items before it) uses only a simple loop, no recursion and no extra memory. For 15 items it usually beats more complex algorithms. That is why library sorts such as *Timsort* and *Introsort* hand small sub-arrays over to insertion sort.

   **Why the other options are wrong:**
   - (a) Bubble sort: also O(n²), but it makes many more swaps than insertion sort, so it is slower in practice.
   - (b) Selection sort: always does about n²/2 comparisons, even when the data is partly sorted.
   - (d) Heap sort: O(n log n), but building and fixing the heap costs more than it saves for just 15 items.

   **Remember for the exam:**
   - Small n → insertion sort.
   - Nearly sorted data → insertion sort (close to O(n)).
   - Large random data in memory → quick sort.
   - Guaranteed O(n log n) worst case → merge sort or heap sort.
   - Minimum number of swaps → selection sort.
   - Integers in a small range → counting sort / radix sort.

   </blockquote>
   </details>

15. **As part of the maintenance work, you are entrusted with the work of rearranging the library books in a shelf in proper order, at the end of each day. The ideal choice will be** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Insertion sort  
   (c) Selection sort  
   (d) Heap sort

   answer: b — Insertion sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Insertion sort.** The shelf is almost in order at the end of each day, and insertion sort runs in nearly O(n) time on nearly sorted data.

   Only a few books are put back in the wrong place during a day, so the shelf is *nearly sorted*. In *insertion sort*, an element already in its place costs just one comparison, and a misplaced book only moves a short distance to its correct slot. The total work is O(n + d), where d is the number of *inversions* (pairs that are out of order). With few misplaced books, d is small, so the job is almost linear. This also matches how a librarian works: take a misplaced book and slide it into its gap.

   **Why the other options are wrong:**
   - (a) Bubble sort: may need several full passes to move one far-away book home, and it swaps far more often.
   - (c) Selection sort: always O(n²), because it scans the whole unsorted part every time, even when the shelf is almost sorted.
   - (d) Heap sort: O(n log n) always; it rebuilds order from scratch and cannot use the existing order.

   **Remember for the exam:**
   - Insertion sort time = O(n + number of inversions).
   - Algorithms that run faster on partly sorted input are called *adaptive*: insertion, bubble (with flag), Timsort.
   - Non-adaptive: selection sort, heap sort, merge sort.
   - Quick sort with the first element as pivot is at its **worst** on sorted input.

   </blockquote>
   </details>

16. **Which of the following algorithms exhibits the unnatural behaviour that, minimum number of comparisons are needed if the list to be sorted is in the reverse order and maximum number of comparisons are needed if they are already in sorted order?** *[nipu bhai mcq 156]*  
   (a) Heap sort  
   (b) Radix sort  
   (c) Binary insertion sort  
   (d) There can't be any such sorting method

   answer: c — Binary insertion sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Binary insertion sort.** It finds each insert position with *binary search*, and the binary search takes slightly more comparisons when the new item belongs at the far right end (sorted input) than at the far left end (reverse input).

   *Binary insertion sort* is insertion sort with one change: instead of comparing the new element with the sorted items one by one, it uses binary search on the sorted part to find where it goes. Binary search picks the middle position `mid = (low + high) / 2` (rounded down). Because of the rounding down, the right half is never smaller than the left half.
   - On **sorted** input, every new element is the largest so far, so the search always goes right, into the bigger half. This gives the most comparisons.
   - On **reverse** input, every new element is the smallest so far, so the search always goes left, into the smaller half. This gives the fewest comparisons.

   A quick check of the GeeksforGeeks version for n = 10 gives 41 comparisons on sorted input and 35 on reverse input. This is the "unnatural" behaviour: the easy input costs more. (The exact numbers depend on how the binary search is written.)

   **Why the other options are wrong:**
   - (a) Heap sort: builds a heap first, so its comparisons do not follow this pattern.
   - (b) Radix sort: makes no comparisons at all; it sorts digit by digit.
   - (d) Such a method exists, as shown above.

   **Remember for the exam:**
   - Binary insertion sort: comparisons O(n log n), but element shifts are still O(n²), so total time is O(n²).
   - Plain insertion sort: n − 1 comparisons on sorted input (best), n(n − 1)/2 on reverse input (worst).
   - Binary search needs a sorted range and takes O(log n) comparisons.

   </blockquote>
   </details>

17. **Which of the following algorithm design technique is used in the quick sort algorithm?** *[nipu bhai mcq 156]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Divide and conquer  
   (d) Greedy method

   answer: c — Divide and conquer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Divide and conquer.** Quick sort splits the array around a pivot, sorts the two parts separately, and the parts together form the sorted array.

   *Divide and conquer* is a design technique with three steps: **divide** the problem into smaller sub-problems, **conquer** each sub-problem (usually by recursion), and **combine** the answers. Quick sort maps to these steps like this:
   - Divide: choose a *pivot* and partition the array, so smaller items go left and larger items go right.
   - Conquer: quick sort the left part and the right part recursively.
   - Combine: nothing to do; once both parts are sorted, the whole array is sorted.

   **Why the other options are wrong:**
   - (a) Dynamic programming: stores answers of overlapping sub-problems in a table; quick sort's sub-problems do not overlap.
   - (b) Backtracking: tries choices and undoes them on failure (e.g. N-Queens); quick sort never undoes a step.
   - (d) Greedy method: makes the best local choice at each step (e.g. Kruskal's algorithm); quick sort does not.

   **Remember for the exam:**

   | Technique | Typical examples |
   |---|---|
   | Divide and conquer | Quick sort, merge sort, binary search, Strassen's matrix multiplication |
   | Greedy | Kruskal, Prim, Dijkstra, Huffman coding, fractional knapsack |
   | Dynamic programming | 0/1 knapsack, LCS, Floyd–Warshall, Bellman–Ford, matrix chain |
   | Backtracking | N-Queens, sudoku, graph colouring, Hamiltonian cycle |

   - Merge sort does its real work in the **combine** step; quick sort does it in the **divide** (partition) step.

   </blockquote>
   </details>

18. **Which of the following also called "diminishing increment sort"?** *[nipu bhai mcq 157]*  
   (a) Quick sort  
   (b) Heap sort  
   (c) Merge sort  
   (d) Shell sort

   answer: d — Shell sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Shell sort.** Shell sort sorts elements that are a fixed *gap* apart and keeps making the gap smaller, so it is also called *diminishing increment sort*.

   *Shell sort* was proposed by Donald Shell in 1959 as an improvement of insertion sort. Plain insertion sort moves an element only one position at a time, which is slow when an item is far from its place. Shell sort fixes this:
   - Step 1: Pick a large gap, e.g. n/2, and insertion-sort the elements that are that gap apart.
   - Step 2: Make the gap smaller (n/4, n/8, ...). The gap is the "increment", and it keeps diminishing.
   - Step 3: Finish with gap 1, which is a normal insertion sort on an almost sorted array, so it is fast.

   **Why the other options are wrong:**
   - (a) Quick sort: is called *partition-exchange sort*.
   - (b) Heap sort: uses a binary heap; it has no shrinking gap.
   - (c) Merge sort: splits and merges halves; it has no gap sequence.

   **Remember for the exam:**
   - Shell sort is a generalisation of insertion sort.
   - Time depends on the gap sequence: worst O(n²) with gaps n/2, n/4, ...; about O(n^1.25)–O(n^1.5) on average.
   - In-place (O(1) extra space) and **not stable**.
   - Other names: quick sort = partition-exchange sort; bubble sort = sinking sort; merge sort uses the merge step of two sorted lists.

   </blockquote>
   </details>

19. **Which of the following is useful in increment quick sort?** *[nipu bhai mcq 157]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Stack.** An iterative (non-recursive) quick sort keeps the start and end indexes of the sub-arrays still waiting to be sorted on a stack.

   Here "increment quick sort" means the *iterative* version of quick sort. Normal quick sort is recursive: after partitioning, it calls itself on the left part and the right part. Every recursive call is stored on the program's *call stack*. To remove recursion, we create our own stack and do the same job by hand:
   - Step 1: Push the pair (low, high) for the whole array.
   - Step 2: Pop a pair, partition that range around a pivot.
   - Step 3: Push the (low, high) pairs of the left and right parts if they have more than one element.
   - Step 4: Repeat until the stack is empty.

   A stack is right because it is *LIFO* (Last In, First Out), exactly the order recursion uses.

   **Why the other options are wrong:**
   - (b) Set: stores unique items with no order; it cannot remember which range to process next.
   - (c) List: a general container; it does not give the LIFO order by itself.
   - (d) Queue: FIFO; it would still work but processes ranges in a different order and is not the standard answer.

   **Remember for the exam:**
   - Recursion is implemented with a stack; any recursive algorithm can be rewritten with an explicit stack.
   - Pushing the larger part first and sorting the smaller part first keeps the stack size O(log n).
   - DFS uses a stack; BFS uses a queue.

   </blockquote>
   </details>

20. **Following algorithm (s) can be used to sort n integers in the range [1... n³] in O(n) time?** *[nipu bhai mcq 157]*  
   (a) Heap sort  
   (b) Quick sort  
   (c) Merge sort  
   (d) Radix sort

   answer: d — Radix sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Radix sort.** Written in base n, every number in the range [1 ... n³] has only 3 digits, so radix sort needs just 3 passes of O(n) each.

   *Radix sort* sorts numbers digit by digit, from the least significant digit to the most significant one. Each pass uses a stable *counting sort* on that digit. Its time is O(d × (n + b)), where d is the number of digits and b is the base.

   The trick is to pick base b = n:
   - Step 1: Subtract 1 from every number so the range becomes 0 to n³ − 1.
   - Step 2: In base n, these numbers have exactly 3 digits, so d = 3.
   - Step 3: Each counting-sort pass costs O(n + n) = O(n).
   - Step 4: Total = 3 × O(n) = **O(n)**. Add 1 back to every number at the end.

   **Why the other options are wrong:**
   - (a) Heap sort, (b) Quick sort, (c) Merge sort: all are *comparison sorts*, and no comparison sort can beat Ω(n log n) in the worst case.
   - Plain counting sort is also not enough: its count array would need n³ cells, so it would take O(n³) time.

   **Remember for the exam:**
   - Range 0 to n² − 1: radix sort with base n, 2 passes, O(n).
   - Range 0 to n^k − 1: k passes, O(k·n).
   - Counting sort: O(n + k), good only when the range k is about the size of n.
   - Linear-time (non-comparison) sorts: counting sort, radix sort, bucket sort (bucket sort is O(n) on average for uniform data).

   </blockquote>
   </details>

21. **For merging two sorted lists of sizes m and n into a sorted list of size m + n, we required comparisons of** *[nipu bhai mcq 157]*  
   (a) O(m)  
   (b) O(n)  
   (c) O(m+ n)  
   (d) O(log m + log n)

   answer: c — O(m+ n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(m+ n).** Every comparison places one element into the merged list, so there are at most m + n − 1 comparisons, which is O(m + n).

   To *merge* two sorted lists, keep a pointer at the front of each. Compare the two front elements, move the smaller one to the output, and advance that pointer. When one list becomes empty, copy the rest of the other list without any comparison.

   Because each comparison outputs one element, and the very last element never needs a comparison, the worst case is **m + n − 1** comparisons. That grows linearly with m + n.

   Example: `[1, 3, 5]` and `[2, 4, 6]` interleave fully: 1, 2, 3, 4, 5 are each placed after one comparison (5 comparisons), and 6 is copied for free. So 3 + 3 − 1 = 5 comparisons.

   **Why the other options are wrong:**
   - (a) O(m) and (b) O(n): each ignores one of the two lists.
   - (d) O(log m + log n): that is the cost of searching, not merging; merging must look at the elements.

   **Remember for the exam:**
   - Worst-case comparisons: m + n − 1.
   - Best-case comparisons: min(m, n) (one whole list is smaller than the other's first element).
   - Merging k sorted lists with a min-heap: O(N log k), where N is the total number of elements.
   - Merge sort's total cost: n per level × log n levels = O(n log n).

   </blockquote>
   </details>

22. **Quicksort is run on two inputs shown below to sort in ascending order:** *[nipu bhai mcq 158]*  
   (i) 1, 2, 3... n

   (ii) n, n – 1, n – 2, n,

   Let C₁, and C₂, be the number of comparisons made for the inputs (i) and (ii) respectively. Then,

   (a) C₁< C₂  
   (b) C₁> C₂  
   (c) C₁= C₂  
   (d) We cannot say anything for arbitrary n

   answer: c — C₁= C₂  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) C₁= C₂.** With the first element as pivot (the GATE 1996 version of this question), both the sorted and the reverse-sorted input give the worst possible split, so both make n(n − 1)/2 comparisons.

   Quick sort compares every element of the current range with the *pivot*. When the pivot is the smallest or the largest item of its range, the partition is as unbalanced as possible: one side is empty and the other side has all the remaining items.
   - Input (i) 1, 2, 3, ..., n: the first element is always the smallest, so each pass removes just one element.
   - Input (ii) n, n − 1, ..., 1: the first element is always the largest, so again each pass removes just one element.

   In both cases the comparisons are:

   $(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2}$

   So C₁ = C₂, and both are O(n²). (The question as printed does not state the pivot rule; the standard answer assumes the first element.)

   **Why the other options are wrong:**
   - (a) C₁ < C₂ and (b) C₁ > C₂: both inputs hit the same worst case, so neither is larger.
   - (d) We can say something: the counts are equal for every n.

   **Remember for the exam:**
   - Quick sort worst case O(n²): already sorted or reverse-sorted input with first/last element as pivot; also all elements equal (with the basic partition).
   - Best and average case: O(n log n), when the pivot splits the range near the middle.
   - Fixes: random pivot or median-of-three pivot.
   - Recurrence for the worst case: T(n) = T(n − 1) + n.

   </blockquote>
   </details>

23. **A sorting technique is called stable if** *[nipu bhai mcq 158]*  
   (a) It takes O(nlogn) time  
   (b) It maintains the relative order of occurrence of non-distinct elements  
   (c) It uses divide and conquer paradigm  
   (d) It takes O(n) space

   answer: b — It maintains the relative order of occurrence of non-distinct elements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It maintains the relative order of occurrence of non-distinct elements.** A *stable* sort keeps items with equal keys in the same order they had in the input.

   "Non-distinct elements" means elements with the same key. Suppose students are already sorted by name, and we now sort them by marks. Rahim (80) appears before Karim (80) in the input. A stable sort guarantees Rahim still comes before Karim in the output. This matters when we sort by several keys one after another, as radix sort does.

   **Why the other options are wrong:**
   - (a) O(n log n) time: speed has nothing to do with stability; heap sort is O(n log n) and unstable.
   - (c) Divide and conquer: merge sort (stable) and quick sort (unstable) both use it.
   - (d) O(n) space: extra space is not what defines stability; insertion sort is stable with O(1) space.

   **Remember for the exam:**

   | Stable | Not stable |
   |---|---|
   | Bubble sort | Selection sort |
   | Insertion sort | Quick sort |
   | Merge sort | Heap sort |
   | Counting sort | Shell sort |
   | Radix sort (if its digit sort is stable) | |

   - Any unstable sort can be made stable by using the original index as a tie-breaker, at the cost of extra space.
   - *In-place* is a different idea: it means O(1) (or very small) extra memory.

   </blockquote>
   </details>

24. **If one uses straight two-way merge sort algorithm to sort the following elements ascending order: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17 Then the order of these elements after sect pass of the algorithm is** *[nipu bhai mcq 158]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17.** Straight two-way merge sort first merges single elements into sorted pairs, then merges pairs into sorted runs of four.

   *Straight two-way merge sort* is the bottom-up (iterative) form of merge sort. In pass k it merges neighbouring sorted runs of length $2^{k-1}$ into runs of length $2^k$. A run left without a partner is carried over unchanged.

   Input: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17

   - Step 1 (pass 1, runs of 1 into runs of 2): (20, 47) (8, 15) (4, 9) (30, 40) (12, 17)
   - Step 2 (pass 2, runs of 2 into runs of 4):
     - (20, 47) + (8, 15) gives (8, 15, 20, 47)
     - (4, 9) + (30, 40) gives (4, 9, 30, 40)
     - (12, 17) has no partner, so it stays (12, 17)

   After pass 2: **8, 15, 20, 47, 4, 9, 30, 40, 12, 17**, which is option (b).

   **Why the other options are wrong:**
   - (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40: its first run of five numbers is not what any pass of runs of 4 can make.
   - (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17: groups the input in threes, which is not two-way merging.
   - (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40: has a sorted run of 6, which no pass of a two-way merge produces (pass 3 would give runs of 8).

   **Remember for the exam:**
   - Number of passes for n elements: ⌈log₂ n⌉. For n = 10 that is 4 passes.
   - Pass 3 here gives 4, 8, 9, 15, 20, 30, 40, 47, 12, 17; pass 4 gives the fully sorted list.
   - Merge sort: O(n log n) in every case, O(n) extra space, stable.
   - Each pass does O(n) work, because every element is copied once.

   </blockquote>
   </details>

25. **The number of swap's needed to sort numbers 8,22,7,9,31, 5, 13 in ascending order using bubble sort is** *[nipu bhai mcq 158]*  
   (a) 11  
   (b) 12  
   (c) 13  
   (d) 10

   answer: d — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 10.** Bubble sort swaps only neighbouring items that are out of order, and each swap fixes exactly one *inversion*, so the number of swaps equals the number of inversions in the list.

   An *inversion* is a pair of positions (i, j) with i < j but a[i] > a[j], i.e. a bigger number standing before a smaller one. Count, for each number, how many smaller numbers come after it in 8, 22, 7, 9, 31, 5, 13:

   | Number | Smaller numbers after it | Count |
   |---|---|---|
   | 8 | 7, 5 | 2 |
   | 22 | 7, 9, 5, 13 | 4 |
   | 7 | 5 | 1 |
   | 9 | 5 | 1 |
   | 31 | 5, 13 | 2 |
   | 5 | none | 0 |
   | 13 | none | 0 |

   Total = 2 + 4 + 1 + 1 + 2 = **10 swaps**.

   Checking by tracing the passes:

   | Pass | Swaps made | List after the pass |
   |---|---|---|
   | 1 | 22↔7, 22↔9, 31↔5, 31↔13 (4) | 8, 7, 9, 22, 5, 13, 31 |
   | 2 | 8↔7, 22↔5, 22↔13 (3) | 7, 8, 9, 5, 13, 22, 31 |
   | 3 | 9↔5 (1) | 7, 8, 5, 9, 13, 22, 31 |
   | 4 | 8↔5 (1) | 7, 5, 8, 9, 13, 22, 31 |
   | 5 | 7↔5 (1) | 5, 7, 8, 9, 13, 22, 31 |

   Total = 4 + 3 + 1 + 1 + 1 = 10 swaps, which matches the inversion count.

   **Why the other options are wrong:**
   - (a) 11, (b) 12, (c) 13: these overcount; there are only 10 inverted pairs, and bubble sort never makes a swap that does not remove one.

   **Remember for the exam:**
   - Bubble sort swaps = insertion sort shifts = number of inversions.
   - Maximum inversions (reverse-sorted list) = n(n − 1)/2.
   - Selection sort swaps ≤ n − 1, no matter the input.
   - Inversions can be counted in O(n log n) with a modified merge sort.

   </blockquote>
   </details>

26. **Given two sorted list of size 'm' and 'n' respective. The number of comparisons needed in the worst case by the merge sort algorithm will be** *[nipu bhai mcq 158]*  
   (a) m × n  
   (b) maximum of m, n  
   (c) minimum of m, n  
   (d) m + n – 1

   answer: d — m + n – 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) m + n – 1.** In the worst case the two lists interleave, so every element except the very last one needs a comparison before it is placed.

   During a *merge*, each comparison sends exactly one element to the output. Comparisons stop when one list is empty; the leftovers of the other list are copied with no comparison. The worst case is when both lists run out at almost the same time, which happens when their values alternate. Then m + n − 1 elements are placed by comparisons and only the last one is copied free.

   Example: `[1, 3, 5]` (m = 3) and `[2, 4, 6]` (n = 3).
   - Compare 1–2, 3–2, 3–4, 5–4, 5–6: 5 comparisons output 1, 2, 3, 4, 5.
   - 6 is copied without a comparison.
   - Total = 5 = 3 + 3 − 1.

   **Why the other options are wrong:**
   - (a) m × n: that would be comparing every element of one list with every element of the other; merging never needs that.
   - (b) maximum of m, n: too few; with interleaved lists almost every element needs a comparison.
   - (c) minimum of m, n: this is the **best** case (e.g. every item of the shorter list is smaller than the first item of the longer list).

   **Remember for the exam:**
   - Merge comparisons: best min(m, n), worst m + n − 1.
   - Merge time and extra space: O(m + n).
   - Merge sort on n items: O(n log n) time, O(n) space, stable.
   - Two-way merge passes over n items: ⌈log₂ n⌉.

   </blockquote>
   </details>

27. **Quick Sort relies on which key element to partition an array into smaller and larger subsets?** *[nipu bhai mcq 159]*  
   (a) Median  
   (b) Midpoint  
   (c) Pivot  
   (d) Minimum element

   answer: c — Pivot  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Pivot.** Quick sort picks one element called the *pivot* and partitions the array so that smaller elements go to its left and larger elements go to its right.

   *Partitioning* is the heart of quick sort. After one partition step, the pivot sits in its final sorted position. Then quick sort repeats the same work on the left part and on the right part. The choice of pivot decides the speed:
   - A pivot near the middle value splits the array evenly, giving O(n log n).
   - A pivot that is always the smallest or largest (e.g. first element on sorted input) gives O(n²).

   **Why the other options are wrong:**
   - (a) Median: the true median is the ideal pivot, but finding it costs extra time; quick sort does not require it. The general term is pivot.
   - (b) Midpoint: the middle *position* may be chosen as the pivot, but the element used for partitioning is still called the pivot.
   - (d) Minimum element: choosing the minimum gives the worst split, one empty side.

   **Remember for the exam:**

   | Pivot choice | Note |
   |---|---|
   | First or last element | Simple; O(n²) on sorted/reverse input |
   | Random element | Expected O(n log n) on any input |
   | Median-of-three (first, middle, last) | Avoids the sorted-input worst case |
   | True median (median of medians) | Guarantees O(n log n), but high constant |

   - Partition schemes: **Lomuto** (last element as pivot) and **Hoare** (fewer swaps on average).
   - Quick sort is in-place and not stable.

   </blockquote>
   </details>

28. **one uses straight two-way merge sort algorithm to sort the following elements in ascending order: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17 Then the order of these elements after second pass of the algorithm is** *[nipu bhai mcq 171]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17.** Straight two-way merge sort first merges single elements into sorted pairs, then merges pairs into sorted runs of four.

   *Straight two-way merge sort* is the bottom-up (iterative) form of merge sort. In pass k it merges neighbouring sorted runs of length $2^{k-1}$ into runs of length $2^k$. A run left without a partner is carried over unchanged.

   Input: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17

   - Step 1 (pass 1, runs of 1 into runs of 2): (20, 47) (8, 15) (4, 9) (30, 40) (12, 17)
   - Step 2 (pass 2, runs of 2 into runs of 4):
     - (20, 47) + (8, 15) gives (8, 15, 20, 47)
     - (4, 9) + (30, 40) gives (4, 9, 30, 40)
     - (12, 17) has no partner, so it stays (12, 17)

   After pass 2: **8, 15, 20, 47, 4, 9, 30, 40, 12, 17**, which is option (b).

   **Why the other options are wrong:**
   - (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40: its first run of five numbers is not what any pass of runs of 4 can make.
   - (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17: groups the input in threes, which is not two-way merging.
   - (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40: has a sorted run of 6, which no pass of a two-way merge produces (pass 3 would give runs of 8).

   **Remember for the exam:**
   - Number of passes for n elements: ⌈log₂ n⌉. For n = 10 that is 4 passes.
   - Pass 3 here gives 4, 8, 9, 15, 20, 30, 40, 47, 12, 17; pass 4 gives the fully sorted list.
   - Merge sort: O(n log n) in every case, O(n) extra space, stable.
   - Each pass does O(n) work, because every element is copied once.

   </blockquote>
   </details>

29. **Consider the following sorting algorithms: 1. Quicksort, 2. Heapsort, 3. Mergesort Which of them perform in least time in the worst case?** *[nipu bhai mcq 171]*  
   (a) 1 and 2 only  
   (b) 2 and 3 only  
   (c) 3 only  
   (d) 1, 2 and 3

   answer: b — 2 and 3 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2 and 3 only.** Heap sort and merge sort both run in O(n log n) even in the worst case, while quick sort falls to O(n²) in its worst case.

   The *worst case* is the input that makes an algorithm work the hardest.
   - **Quicksort** depends on the pivot. If every pivot is the smallest or largest item (e.g. sorted input with the first element as pivot), each partition removes only one element, giving n(n − 1)/2 comparisons, i.e. O(n²).
   - **Heapsort** builds a heap in O(n), then removes the maximum n times, each removal costing O(log n). Total O(n log n) for every input.
   - **Mergesort** always splits into two halves and merges with O(n) work per level, over log n levels. Total O(n log n) for every input.

   **Why the other options are wrong:**
   - (a) 1 and 2 only: includes quicksort, whose worst case is O(n²).
   - (c) 3 only: leaves out heapsort, which is also O(n log n) in the worst case.
   - (d) 1, 2 and 3: again wrongly includes quicksort.

   **Remember for the exam:**

   | Algorithm | Best | Average | Worst | Space | Stable |
   |---|---|---|---|---|---|
   | Quicksort | n log n | n log n | n² | O(log n) | No |
   | Heapsort | n log n | n log n | n log n | O(1) | No |
   | Mergesort | n log n | n log n | n log n | O(n) | Yes |

   - Heapsort = guaranteed O(n log n) **and** in-place.
   - Mergesort = guaranteed O(n log n) **and** stable, but needs O(n) extra space.
   - *Introsort* switches from quicksort to heapsort to avoid the O(n²) worst case.

   </blockquote>
   </details>

30. **What is the advantage of counting sort over quick sort?** *[nipu bhai mcq 174]*  
   (a) counting sort has lesser time complexity when range is comparable to number of input elements  
   (b) counting sort has lesser space complexity  
   (c) counting sort is not a comparison based sorting technique  
   (d) it has no advantage

   answer: a — counting sort has lesser time complexity when range is comparable to number of input elements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) counting sort has lesser time complexity when range is comparable to number of input elements.** Counting sort runs in O(n + k); when the range k is about n, that is O(n), faster than quick sort's O(n log n).

   *Counting sort* does not compare elements. Instead it counts how many times each value appears:
   - Step 1: Make a count array of size k (the range of values) and count each value.
   - Step 2: Turn the counts into running totals (prefix sums), which tell each value's final position.
   - Step 3: Walk the input from the end and place each item at its position. Walking from the end keeps the sort *stable*.

   Time and extra space are both O(n + k). So it shines only when k is small, close to n. If the values span a huge range (say 1 to 10⁹ for 100 items), the count array becomes enormous.

   **Why the other options are wrong:**
   - (b) lesser space complexity: false; counting sort needs O(n + k) extra space, while quick sort needs only O(log n) for recursion.
   - (c) not a comparison-based technique: this is a true *fact*, but by itself it is not the advantage; the advantage is the faster running time it makes possible.
   - (d) it has no advantage: wrong, because of (a).

   **Remember for the exam:**
   - Counting sort: O(n + k) time, O(n + k) space, stable, works on integers (or keys that map to small integers).
   - Radix sort uses counting sort on each digit: O(d(n + b)).
   - Comparison sorts cannot beat Ω(n log n); counting, radix and bucket sort escape this bound because they do not compare.
   - Counting sort does not work directly on floating-point numbers.

   </blockquote>
   </details>

31. **Which of the following sorting algorithms is closely related to shell sort?** *[nipu bhai mcq 174]*  
   (a) Selection sort  
   (b) Merge sort  
   (c) Insertion sort  
   (d) Bucket sort

   answer: c — Insertion sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Insertion sort.** Shell sort is an improved version of insertion sort. It runs insertion sort on elements that are far apart first, then on closer and closer elements.

   Plain insertion sort moves an element only one position at a time. If a small value sits at the far end of the array, it needs many single steps to reach the front. Shell sort fixes this with a **gap** (the distance between two compared elements). It first sorts elements that are `gap` positions apart, for example `n/2`, then halves the gap again and again. Each round is just an insertion sort on the "gapped" sub-lists. The last round always uses gap = 1, which is ordinary insertion sort, but by then the array is almost sorted, so it finishes fast.

   ```c
   for (gap = n/2; gap > 0; gap /= 2)
       for (i = gap; i < n; i++) {
           temp = a[i];
           for (j = i; j >= gap && a[j-gap] > temp; j -= gap)
               a[j] = a[j-gap];
           a[j] = temp;
       }
   ```

   **Why the other options are wrong:**

   - (a) Selection sort picks the minimum each pass; it has no gap idea.
   - (b) Merge sort divides the array and merges halves; it is a divide-and-conquer sort.
   - (d) Bucket sort spreads values into buckets; it is not even a pure comparison sort.

   **Remember for the exam:**

   - Inventor: Donald L. Shell, 1959. Also called *diminishing increment sort*.
   - In-place, internal, **not stable**.
   - Time depends on the gap sequence: worst case $O(n^2)$ with Shell's gaps (n/2, n/4, ...); better sequences (Knuth: 1, 4, 13, 40, ...) give about $O(n^{1.5})$ or less.
   - Shell sort with gap = 1 is exactly insertion sort.

   </blockquote>
   </details>

32. **Which of the following is not true about comparison-based sorting algorithms?** *[nipu bhai mcq 174], [nipu bhai mcq 734]*  
   (a) The minimum possible time complexity of a comparison-based sorting algorithm is O(n(log(n)) for a random input array  
   (b) Any comparison based sorting algorithm can be made stable by using position as a criteria when two elements are compared  
   (c) Counting Sort is not a comparison based sorting algorithm  
   (d) Heap Sort is not a comparison based sorting algorithm.

   answer: d — Heap Sort is not a comparison based sorting algorithm.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d).** The statement "Heap Sort is not a comparison based sorting algorithm" is false. Heap sort decides everything by comparing keys, so it *is* comparison-based.

   A **comparison-based sort** learns the order of the data only by comparing two elements at a time (`a < b`?). Heap sort builds a max-heap and repeatedly fixes it with *heapify*, and heapify works by comparing a parent with its children. So heap sort belongs to the same family as bubble, insertion, selection, merge and quick sort.

   **Why the other statements are true (so they are not the answer):**

   - (a) True. Any comparison sort can be drawn as a decision tree with n! leaves, so its height is at least $\log_2(n!) = \Omega(n \log n)$. No comparison sort can beat $O(n \log n)$ in general.
   - (b) True. If two keys are equal, we can compare their original positions as a tie-breaker. Then equal elements keep their input order, which is what **stable** means. This is how quick sort or heap sort can be made stable.
   - (c) True. Counting sort counts how many times each value occurs and uses those counts as positions. It never compares two elements.

   **Remember for the exam:**

   | Comparison-based | Not comparison-based |
   |---|---|
   | Bubble, Selection, Insertion | Counting sort |
   | Merge, Quick, Heap | Radix sort |
   | Shell sort | Bucket sort |

   - Lower bound for comparison sorts: $\Omega(n \log n)$.
   - Non-comparison sorts can run in linear time, e.g. counting sort $O(n + k)$, where k is the range of values.

   </blockquote>
   </details>

33. **The worst-case time complexity of Quick Sort occurs when:** *[nipu bhai mcq 175]*  
   (a) The pivot is always the middle element  
   (b) The pivot divides the array into two equal parts  
   (c) The pivot is always the smallest or largest element  
   (d) The array is already sorted

   answer: c — The pivot is always the smallest or largest element  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The pivot is always the smallest or largest element.** Then one side of every partition is empty, the problem shrinks by only one element each time, and quick sort takes $O(n^2)$ time.

   Quick sort picks a **pivot**, then **partitions** the array: smaller elements go to the left of the pivot and larger ones to the right. It then sorts both sides recursively. The work at each level is about n comparisons.

   - Good case: the pivot splits the array into two halves. There are about $\log n$ levels, so the total is $O(n \log n)$.
   - Bad case: the pivot is the smallest or largest value. One side gets n - 1 elements, the other gets 0. There are n levels and the total is $(n-1) + (n-2) + \dots + 1 = n(n-1)/2 = O(n^2)$.

   **Why the other options are wrong:**

   - (a) A middle pivot usually gives a balanced split, so it is not the worst case.
   - (b) Two equal parts is the *best* case, $O(n \log n)$.
   - (d) A sorted array causes the worst case only when the first or last element is the pivot. With a middle or random pivot, sorted input is fine. So (d) is one example, while (c) is the real reason.

   **Remember for the exam:**

   | Case | When it happens | Time |
   |---|---|---|
   | Best | pivot splits into equal halves | $O(n \log n)$ |
   | Average | random input | $O(n \log n)$ |
   | Worst | pivot is always min or max | $O(n^2)$ |

   - Worst-case recurrence: $T(n) = T(n-1) + O(n)$. Best-case recurrence: $T(n) = 2T(n/2) + O(n)$.
   - Fixes: random pivot, or median-of-three pivot.
   - Quick sort is in-place and **not stable**. Inventor: Tony Hoare (1959).

   </blockquote>
   </details>

34. **Who invented the shell sort algorithm?** *[nipu bhai mcq 178]*  
   (a) John Von Neumann  
   (b) Donald Shell  
   (c) Tony Hoare  
   (d) Alan Shell

   answer: b — Donald Shell  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Donald Shell.** Shell sort is named after Donald L. Shell, who published it in 1959 in the journal *Communications of the ACM*.

   Shell sort is an improved insertion sort. It first compares and moves elements that are far apart (a big *gap*), then keeps reducing the gap until it becomes 1. The name "Shell" is the inventor's surname; it has nothing to do with a shell program.

   **Why the other options are wrong:**

   - (a) John von Neumann invented **merge sort** (1945).
   - (c) Tony Hoare invented **quick sort** (1959).
   - (d) "Alan Shell" is a made-up name used as a trap.

   **Remember for the exam:**

   | Algorithm | Inventor |
   |---|---|
   | Shell sort | Donald Shell (1959) |
   | Quick sort | Tony Hoare (1959) |
   | Merge sort | John von Neumann (1945) |
   | Heap sort | J. W. J. Williams (1964) |
   | Radix sort (punched-card machine) | Herman Hollerith |

   </blockquote>
   </details>

35. **Shell sort algorithm is an example of?** *[nipu bhai mcq 178]*  
   (a) External sorting  
   (b) Internal sorting  
   (c) In-place sorting  
   (d) Bottom-up sorting

   answer: b — Internal sorting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Internal sorting.** Shell sort keeps the whole array in main memory (RAM) while sorting, and that is the meaning of an internal sort.

   Sorting algorithms are split into two groups by *where the data lives*:

   - **Internal sorting**: all data fits in main memory, and the algorithm can access any element directly. Bubble, insertion, selection, shell, quick and heap sort are all internal.
   - **External sorting**: the data is too big for RAM, so it stays on disk or tape and is brought in piece by piece. External merge sort is the classic example.

   Shell sort jumps between positions that are `gap` apart, for example `a[i]` and `a[i - gap]`. Such random access is only cheap when the data is in memory, so shell sort is an internal sort.

   **Why the other options are wrong:**

   - (a) External sorting is for data stored on disk; shell sort does not work that way.
   - (c) Shell sort does sort in place (it needs only O(1) extra space), so this is also a true property. But the question-bank key and the usual classification answer it as an example of *internal* sorting.
   - (d) Bottom-up sorting describes things like bottom-up merge sort, which merges runs of size 1, 2, 4, ... Shell sort does not build the result that way.

   **Remember for the exam:**

   - Internal sort: data in RAM. External sort: data on disk, usually done with external (k-way) merge sort.
   - In-place: needs only O(1) extra memory (bubble, insertion, selection, shell, heap, quick).
   - Not in-place: merge sort needs O(n) extra space.
   - Shell sort: internal, in-place, **not stable**.

   </blockquote>
   </details>

36. **The number of swaps bubble sort performs on 5, 1, 4, 2, 8 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4.** Bubble sort swaps only adjacent pairs that are out of order, and each swap fixes exactly one **inversion**. The list 5, 1, 4, 2, 8 has 4 inversions, so it needs 4 swaps.

   An **inversion** is a pair of positions (i, j) with i < j but a[i] > a[j], that is, a bigger number standing before a smaller one. Here they are (5,1), (5,4), (5,2) and (4,2).

   Trace of bubble sort:

   | Pass | Swaps made | Array after pass |
   |---|---|---|
   | Pass 1 | 5↔1, 5↔4, 5↔2 (3 swaps) | 1, 4, 2, 5, 8 |
   | Pass 2 | 4↔2 (1 swap) | 1, 2, 4, 5, 8 |
   | Pass 3 | none, so stop | 1, 2, 4, 5, 8 |

   Total swaps = 3 + 1 = **4**.

   **Why the other options are wrong:**

   - (a) 3 counts only the first pass.
   - (c) 5 and (d) 6 are more than the number of inversions; bubble sort never swaps a pair that is already in order.

   **Remember for the exam:**

   - Bubble sort swaps = insertion sort shifts = number of inversions.
   - Reverse-sorted list of n elements: $n(n-1)/2$ inversions (the maximum).
   - Sorted list: 0 inversions; optimized bubble sort (with a "swapped" flag) then takes $O(n)$.
   - Bubble sort: worst/average $O(n^2)$, stable, in-place.

   </blockquote>
   </details>

37. **The number of element shifts insertion sort needs for 4, 3, 2, 1 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 10  
   (c) 4  
   (d) 3

   answer: a — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 6.** Insertion sort shifts an element once for every larger element in front of it. For 4, 3, 2, 1 that is the number of inversions, $4 \times 3 / 2 = 6$.

   **Insertion sort** takes the next element (the *key*) and shifts the larger elements of the sorted part one place right until the key fits. Each shift removes one **inversion** (a bigger element standing before a smaller one).

   | Step | Key | Shifts | Array after step |
   |---|---|---|---|
   | Step 1 | 3 | 1 (4 moves right) | 3, 4, 2, 1 |
   | Step 2 | 2 | 2 (4 and 3 move right) | 2, 3, 4, 1 |
   | Step 3 | 1 | 3 (4, 3, 2 move right) | 1, 2, 3, 4 |

   Total = 1 + 2 + 3 = **6** shifts.

   **Why the other options are wrong:**

   - (b) 10 is $1+2+3+4$, which wrongly counts a shift for the first element.
   - (c) 4 is just n, the number of elements.
   - (d) 3 is the number of insertion steps (n - 1), not shifts.

   **Remember for the exam:**

   - Reverse-sorted input is the worst case: $n(n-1)/2$ shifts and comparisons, so $O(n^2)$.
   - Already sorted input is the best case: 0 shifts, n - 1 comparisons, so $O(n)$.
   - Insertion sort is stable, in-place, online (can sort data as it arrives) and best for small or almost sorted data.

   </blockquote>
   </details>

38. **Selection sort is run on 64, 25, 12, 22, 11. The array after two passes is** *[nipu bhai mcq clouditorg exam]*  
   (a) 12, 11, 25, 22, 64  
   (b) 11, 12, 22, 25, 64  
   (c) 11, 25, 12, 22, 64  
   (d) 11, 12, 25, 22, 64

   answer: d — 11, 12, 25, 22, 64  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 11, 12, 25, 22, 64.** Selection sort puts the smallest remaining element in its final place on each pass, so after two passes only the first two positions are fixed.

   **Selection sort** works like this: in pass i, find the minimum of the unsorted part and swap it with the first element of that part. Only one swap happens per pass.

   | Pass | Unsorted part | Minimum | Swap | Array after pass |
   |---|---|---|---|---|
   | Pass 1 | 64, 25, 12, 22, 11 | 11 | 64 ↔ 11 | 11, 25, 12, 22, 64 |
   | Pass 2 | 25, 12, 22, 64 | 12 | 25 ↔ 12 | 11, 12, 25, 22, 64 |

   **Why the other options are wrong:**

   - (a) 12, 11, ... puts 12 before 11, so even pass 1 is wrong.
   - (b) 11, 12, 22, 25, 64 is the fully sorted array; that needs pass 3 as well.
   - (c) 11, 25, 12, 22, 64 is the array after only **one** pass.

   **Remember for the exam:**

   - Selection sort: always $n(n-1)/2$ comparisons, so $O(n^2)$ in best, average and worst case.
   - At most n - 1 swaps, the fewest among simple sorts.
   - In-place and **not stable** (a long-distance swap can jump over an equal key).
   - After k passes, the first k elements are the k smallest, in final order.

   </blockquote>
   </details>

39. **Lomuto partition with the last element as pivot is applied to 10, 80, 30, 90, 40, 50, 70. The final index of the pivot 70 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4.** In Lomuto partition the pivot ends up right after all elements smaller than it. Four elements (10, 30, 40, 50) are smaller than 70, so 70 lands at index 4 (0-based).

   **Lomuto partition** takes the last element as the pivot. An index `i` marks the end of the "smaller than pivot" area. A second index `j` scans the array; whenever `a[j] < pivot`, `i` moves forward and `a[i]` and `a[j]` are swapped. At the end, the pivot is swapped into position `i + 1`.

   ```c
   int partition(int a[], int low, int high) {
       int pivot = a[high], i = low - 1;
       for (int j = low; j < high; j++)
           if (a[j] < pivot) { i++; swap(&a[i], &a[j]); }
       swap(&a[i + 1], &a[high]);
       return i + 1;
   }
   ```

   Trace with pivot = 70:

   | j | a[j] | Action | Array |
   |---|---|---|---|
   | 0 | 10 | 10 < 70, i = 0 | 10, 80, 30, 90, 40, 50, 70 |
   | 2 | 30 | i = 1, swap 80 and 30 | 10, 30, 80, 90, 40, 50, 70 |
   | 4 | 40 | i = 2, swap 80 and 40 | 10, 30, 40, 90, 80, 50, 70 |
   | 5 | 50 | i = 3, swap 90 and 50 | 10, 30, 40, 50, 80, 90, 70 |
   | end | | swap a[4] and pivot | 10, 30, 40, 50, **70**, 90, 80 |

   **Why the other options are wrong:**

   - (a) 3 would mean only three smaller elements.
   - (c) 5 and (d) 6 would put larger elements (80, 90) to the left of the pivot.

   **Remember for the exam:**

   - Final pivot index = low + (number of elements smaller than the pivot).
   - Lomuto: last element as pivot, simple, more swaps. Hoare: two pointers from both ends, fewer swaps.
   - Quick sort with last-element pivot is $O(n^2)$ on sorted or reverse-sorted input.

   </blockquote>
   </details>

40. **What is the minimum number of comparisons any comparison-based algorithm needs, in the worst case, to sort 5 distinct elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 7  
   (c) 5  
   (d) 8

   answer: b — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 7.** Any comparison sort needs at least $\lceil \log_2 n! \rceil$ comparisons in the worst case. For 5 elements this is $\lceil \log_2 120 \rceil = \lceil 6.91 \rceil = 7$.

   This comes from the **decision tree** model. Every comparison has two outcomes (yes or no), so a comparison sort can be drawn as a binary tree. Each leaf is one possible final order. Five distinct elements can be arranged in $5! = 120$ ways, so the tree needs at least 120 leaves. A binary tree of height h has at most $2^h$ leaves:

   - $2^6 = 64 < 120$, so 6 comparisons are not enough.
   - $2^7 = 128 \ge 120$, so at least 7 comparisons are needed.

   This lower bound is also reachable: the Ford-Johnson (merge-insertion) method sorts any 5 elements with exactly 7 comparisons.

   **Why the other options are wrong:**

   - (a) 10 is $\binom{5}{2}$, comparing every pair; that is more than needed.
   - (c) 5 comparisons give only $2^5 = 32$ outcomes, far fewer than 120 orders.
   - (d) 8 is what simple binary insertion sort uses; it works, but it is not the minimum.

   **Remember for the exam:**

   | n | n! | Minimum comparisons $\lceil \log_2 n! \rceil$ |
   |---|---|---|
   | 3 | 6 | 3 |
   | 4 | 24 | 5 |
   | 5 | 120 | 7 |
   | 6 | 720 | 10 |

   - In general $\log_2 n! = \Theta(n \log n)$, so no comparison sort beats $O(n \log n)$.
   - Finding the minimum (or maximum) of n elements needs n - 1 comparisons; finding both needs about $\lceil 3n/2 \rceil - 2$.

   </blockquote>
   </details>

41. **Which input makes quick sort with the last element as pivot run in O(n²) time?** *[nipu bhai mcq clouditorg exam]*  
   (a) An already sorted array  
   (b) A random array  
   (c) An array of distinct random values  
   (d) An array with a perfect median pivot

   answer: a — An already sorted array  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) An already sorted array.** With the last element as pivot, a sorted array makes the pivot the largest value every time. One side of each partition is empty, so quick sort takes $O(n^2)$ time.

   Take 1, 2, 3, 4, 5. The pivot is 5, every other element is smaller, so the partition gives a left part of 4 elements and an empty right part. Next the pivot is 4, and the same thing repeats. The comparisons add up to $(n-1) + (n-2) + \dots + 1 = n(n-1)/2$, which is $O(n^2)$. The recurrence is $T(n) = T(n-1) + O(n)$.

   **Why the other options are wrong:**

   - (b) A random array usually gives fairly balanced splits, so the expected time is $O(n \log n)$.
   - (c) Distinct random values are just another random input; still $O(n \log n)$ on average.
   - (d) A median pivot splits the array into two equal halves, which is the **best** case, $O(n \log n)$.

   **Remember for the exam:**

   - Last (or first) element as pivot: sorted **and** reverse-sorted input both give $O(n^2)$.
   - All-equal elements also give $O(n^2)$ with the simple Lomuto scheme.
   - Random pivot or median-of-three pivot avoids this on sorted input.
   - Best/average: $O(n \log n)$; worst: $O(n^2)$; extra space: $O(\log n)$ stack on average.

   </blockquote>
   </details>

42. **A machine needs a minimum of 120 sec to sort 2000 names by quick sort. The minimum time needed to sort 200 names will be approximately** *[nipu bhai mcq clouditorg exam]*  
   (a) 24 sec  
   (b) 6.0 sec  
   (c) 8.4 sec  
   (d) 12 sec

   answer: c — 8.4 sec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8.4 sec.** The minimum (best-case) time of quick sort grows like $n \log n$, so we scale 120 sec by the ratio of $n \log_2 n$ values.

   **Step 1:** Write the time as $T(n) = k \cdot n \log_2 n$, where k is a constant for this machine.

   **Step 2:** For 2000 names: $2000 \times \log_2 2000 \approx 2000 \times 10.966 \approx 21932$.

   **Step 3:** For 200 names: $200 \times \log_2 200 \approx 200 \times 7.644 \approx 1529$.

   **Step 4:** $T(200) = 120 \times \dfrac{1529}{21932} \approx 120 \times 0.0697 \approx 8.4$ sec.

   The base of the logarithm does not matter, because it cancels in the ratio.

   **Why the other options are wrong:**

   - (a) 24 sec is $120/5$; it shrinks the time far too little for a list ten times smaller.
   - (b) 6.0 sec does not match the $n \log n$ ratio.
   - (d) 12 sec is $120/10$, which assumes the time is linear in n and ignores the log factor.

   **Remember for the exam:**

   - Quick sort / merge sort / heap sort: scale by $n \log n$.
   - Bubble / insertion / selection sort: scale by $n^2$ (double n, four times the time).
   - Classic version: 100 sec for 1000 names, so 100 names take about **6.7 sec**.
   - Reducing n by a factor of 10 cuts an $n \log n$ time by a bit **more** than 10.

   </blockquote>
   </details>

43. **A machine took 100 sec to sort 100 names using bubble sort. In 400 sec, it can approximately sort** *[nipu bhai mcq clouditorg exam]*  
   (a) 150 names  
   (b) 400 names  
   (c) 200 names  
   (d) 300 names

   answer: c — 200 names  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 200 names.** Bubble sort takes time proportional to $n^2$. Four times the time (400 / 100) allows $\sqrt{4} = 2$ times the names, so about 200.

   Bubble sort compares about $n(n-1)/2$ pairs.

   **Step 1:** 100 names need $100 \times 99 / 2 = 4950$ comparisons, done in 100 sec.

   **Step 2:** In 400 sec the machine can do $4 \times 4950 = 19800$ comparisons.

   **Step 3:** Solve $n(n-1)/2 = 19800$, so $n(n-1) = 39600$. Since $200 \times 199 = 39800$, n is about **200**.

   **Why the other options are wrong:**

   - (a) 150 names need only about $150^2 / 100^2 = 2.25$ times the time, i.e. about 225 sec.
   - (b) 400 names assumes linear time; bubble sort is quadratic, so 400 names would need about 1600 sec.
   - (d) 300 names would need about 9 times the time, i.e. about 900 sec.

   **Remember for the exam:**

   | Time growth | Time multiplied by k lets n grow by |
   |---|---|
   | $O(n)$ | k |
   | $O(n^2)$ (bubble, insertion, selection) | $\sqrt{k}$ |
   | $O(n^3)$ | $\sqrt[3]{k}$ |
   | $O(n \log n)$ (merge, quick, heap) | a bit less than k |

   </blockquote>
   </details>

44. **The number of swaps needed to sort the numbers 9, 3, 12, 5, 20, 1, 14 in ascending order using bubble sort is** *[nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 11  
   (c) 9  
   (d) 13

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 9.** Bubble sort makes one swap for each **inversion** (a pair where a bigger number comes before a smaller one). The list 9, 3, 12, 5, 20, 1, 14 has 9 inversions.

   **Counting inversions:** for each element, count the smaller elements to its right.

   | Element | Smaller elements to its right | Count |
   |---|---|---|
   | 9 | 3, 5, 1 | 3 |
   | 3 | 1 | 1 |
   | 12 | 5, 1 | 2 |
   | 5 | 1 | 1 |
   | 20 | 1, 14 | 2 |
   | 1 | none | 0 |
   | 14 | none | 0 |

   Total = 3 + 1 + 2 + 1 + 2 = **9**.

   **Checking by tracing bubble sort:**

   - Pass 1: 3, 9, 5, 12, 1, 14, 20 (4 swaps)
   - Pass 2: 3, 5, 9, 1, 12, 14, 20 (2 swaps)
   - Pass 3: 3, 5, 1, 9, 12, 14, 20 (1 swap)
   - Pass 4: 3, 1, 5, 9, 12, 14, 20 (1 swap)
   - Pass 5: 1, 3, 5, 9, 12, 14, 20 (1 swap)

   4 + 2 + 1 + 1 + 1 = 9 swaps.

   **Why the other options are wrong:**

   - (a) 7, (b) 11 and (d) 13 do not match the inversion count; bubble sort swaps exactly once per inversion, never more or less.

   **Remember for the exam:**

   - Swaps in bubble sort = shifts in insertion sort = number of inversions.
   - Maximum inversions for n elements = $n(n-1)/2$ (reverse order).
   - Number of bubble sort **passes** is a different question: here it needed 5 passes with swaps, plus one more to confirm with the swapped-flag version.

   </blockquote>
   </details>

45. **How many swaps are required in bubble sort when N = 12 elements are sorted from reverse order?** *[nipu bhai mcq clouditorg exam]*  
   (a) 144  
   (b) 66  
   (c) 132  
   (d) 12

   answer: b — 66  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 66.** A reverse-sorted list has the most inversions possible, $N(N-1)/2$. Bubble sort makes one swap per inversion, so $12 \times 11 / 2 = 66$ swaps.

   In a list sorted in reverse (for example 12, 11, ..., 1), **every** pair of elements is in the wrong order. The number of pairs among N elements is $\binom{N}{2} = N(N-1)/2$. Each bubble sort swap exchanges two neighbours that are out of order and removes exactly one inversion, so it needs exactly that many swaps.

   You can also see it pass by pass: pass 1 makes 11 swaps, pass 2 makes 10, and so on down to 1. So $11 + 10 + \dots + 1 = 66$.

   **Why the other options are wrong:**

   - (a) 144 is $N^2$; it counts every ordered pair, including an element with itself.
   - (c) 132 is $N(N-1)$; it counts each pair twice.
   - (d) 12 is just N.

   **Remember for the exam:**

   | Input | Bubble sort swaps | Comparisons (no early stop) |
   |---|---|---|
   | Sorted | 0 | $n(n-1)/2$ |
   | Reverse sorted | $n(n-1)/2$ | $n(n-1)/2$ |

   - With the "swapped" flag, sorted input needs only one pass: n - 1 comparisons, $O(n)$.
   - Selection sort on the same input needs at most n - 1 swaps.

   </blockquote>
   </details>

46. **If one uses straight two-way merge sort to sort 31, 7, 22, 15, 4, 18, 50, 9, 26, 12 in ascending order, the order of the elements after the 2nd pass is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4, 7, 9, 15, 18, 22, 31, 50, 12, 26  
   (b) 7, 22, 31, 4, 15, 18, 50, 9, 12, 26  
   (c) 7, 15, 22, 31, 4, 9, 18, 50, 12, 26  
   (d) 7, 31, 15, 22, 4, 18, 9, 50, 12, 26

   answer: c — 7, 15, 22, 31, 4, 9, 18, 50, 12, 26  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 7, 15, 22, 31, 4, 9, 18, 50, 12, 26.** Straight two-way merge sort works bottom-up: pass 1 merges runs of size 1 into sorted runs of 2, and pass 2 merges those into sorted runs of 4.

   **Straight (bottom-up) two-way merge sort** treats every element as a sorted run of length 1. Each pass merges neighbouring runs two at a time, so the run length doubles: 1 → 2 → 4 → 8 → ... A run left without a partner is copied as it is.

   **Step 1 (pass 1, runs of 2):**

   | Pair | Merged |
   |---|---|
   | 31, 7 | 7, 31 |
   | 22, 15 | 15, 22 |
   | 4, 18 | 4, 18 |
   | 50, 9 | 9, 50 |
   | 26, 12 | 12, 26 |

   Array: 7, 31, 15, 22, 4, 18, 9, 50, 12, 26

   **Step 2 (pass 2, runs of 4):**

   - (7, 31) + (15, 22) → 7, 15, 22, 31
   - (4, 18) + (9, 50) → 4, 9, 18, 50
   - (12, 26) has no partner, so it stays 12, 26

   Array: **7, 15, 22, 31, 4, 9, 18, 50, 12, 26**

   **Why the other options are wrong:**

   - (a) is the array after pass 3 (runs of 8).
   - (b) is not the result of any straight two-way pass; its second group of four, 4, 15, 18, 50, should be 4, 9, 18, 50.
   - (d) is the array after pass 1 only.

   **Remember for the exam:**

   - Number of passes = $\lceil \log_2 n \rceil$; here $\lceil \log_2 10 \rceil = 4$.
   - Each pass does $O(n)$ work, so the total is $O(n \log n)$ in every case.
   - Merge sort is stable, but needs $O(n)$ extra space, so it is not in-place.

   </blockquote>
   </details>

47. **Given two sorted lists of sizes m = 12 and n = 9, the number of comparisons needed in the worst case to merge them is** *[nipu bhai mcq clouditorg exam]*  
   (a) 108  
   (b) 21  
   (c) 9  
   (d) 20

   answer: d — 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 20.** Merging two sorted lists of sizes m and n takes at most $m + n - 1 = 12 + 9 - 1 = 20$ comparisons.

   The **merge** step keeps one pointer in each list. It compares the two front elements, copies the smaller one to the output and moves that pointer forward. So **every comparison outputs exactly one element**.

   When one list becomes empty, the rest of the other list is copied with no comparisons at all. In the worst case the two lists run out at almost the same time: only the very last element is left, and it is copied without a comparison. So at most $m + n - 1$ elements are output by comparisons.

   - Worst case example: the values of the two lists alternate, like A = 1, 3, 5, ... and B = 2, 4, 6, ...
   - Best case: every element of the smaller list is smaller than the first element of the other list. Then only $\min(m, n) = 9$ comparisons are needed.

   **Why the other options are wrong:**

   - (a) 108 is $m \times n$, which would compare every element of one list with every element of the other.
   - (b) 21 is $m + n$; the last element never needs a comparison.
   - (c) 9 is $\min(m, n)$, the **best** case, not the worst.

   **Remember for the exam:**

   | Case | Comparisons to merge sizes m and n |
   |---|---|
   | Worst | $m + n - 1$ |
   | Best | $\min(m, n)$ |

   - Merging k sorted lists optimally uses a min-heap: $O(N \log k)$ for N total elements.
   - Merge step time: $O(m + n)$.

   </blockquote>
   </details>

48. **What is the worst-case time complexity of merge sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n log n)  
   (b) O(log n)  
   (c) O(n^2)  
   (d) O(n)

   answer: a — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(n log n).** Merge sort always splits the array into two halves and merges them in linear time, whatever the input looks like, so even its worst case is $O(n \log n)$.

   **Merge sort** is a *divide and conquer* algorithm:

   - **Divide:** split the array into two halves.
   - **Conquer:** sort each half recursively.
   - **Combine:** merge the two sorted halves into one sorted array, which takes $O(n)$ time.

   The recurrence is $T(n) = 2T(n/2) + O(n)$. Halving gives about $\log_2 n$ levels, and each level does $O(n)$ merge work, so the total is $O(n \log n)$. The split is always in the middle, so no input can make it unbalanced.

   **Why the other options are wrong:**

   - (b) $O(\log n)$ is the time of binary search; no sort can read n elements in less than $O(n)$.
   - (c) $O(n^2)$ is the worst case of bubble, insertion, selection and quick sort, not merge sort.
   - (d) $O(n)$ is impossible for a comparison sort in the worst case; the lower bound is $\Omega(n \log n)$.

   **Remember for the exam:**

   | Algorithm | Best | Average | Worst | Extra space | Stable |
   |---|---|---|---|---|---|
   | Merge sort | $n \log n$ | $n \log n$ | $n \log n$ | $O(n)$ | Yes |
   | Heap sort | $n \log n$ | $n \log n$ | $n \log n$ | $O(1)$ | No |
   | Quick sort | $n \log n$ | $n \log n$ | $n^2$ | $O(\log n)$ | No |

   </blockquote>
   </details>

49. **What is the worst-case time complexity of quick sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n^2)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(log n)

   answer: a — O(n^2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(n²).** Quick sort hits $O(n^2)$ when the pivot is always the smallest or largest element, for example a sorted array with the last element as pivot.

   Quick sort picks a **pivot** and partitions the array around it. If the pivot is always an extreme value, one part is empty and the other has n - 1 elements. The array shrinks by just one element per level, giving n levels of linear work: $(n-1) + (n-2) + \dots + 1 = n(n-1)/2$ comparisons. The recurrence is $T(n) = T(n-1) + O(n) = O(n^2)$.

   **Why the other options are wrong:**

   - (b) $O(n \log n)$ is quick sort's **best and average** case, not the worst.
   - (c) $O(n)$ is impossible for a comparison sort on general input.
   - (d) $O(\log n)$ is the average recursion depth (stack space), not the running time.

   **Remember for the exam:**

   - Best case: pivot splits evenly, $T(n) = 2T(n/2) + O(n) = O(n \log n)$.
   - Worst-case triggers with a first/last pivot: sorted, reverse-sorted, or all-equal input.
   - Randomized pivot: expected $O(n \log n)$, but the worst case is still $O(n^2)$.
   - Quick sort is usually the fastest in practice, is in-place and **not stable**.

   </blockquote>
   </details>

50. **Which of the following in-place sorting algorithms needs the minimum number of swaps?** *[nipu bhai mcq clouditorg exam]*  
   (a) Quick sort  
   (b) Insertion sort  
   (c) Heap sort  
   (d) Selection sort

   answer: d — Selection sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Selection sort.** Selection sort makes at most one swap per pass, so it needs at most n - 1 swaps in total, which is $O(n)$. That is the fewest among these in-place sorts.

   **Selection sort** finds the minimum of the unsorted part and swaps it straight into its final position. Each element is moved directly to where it belongs, so there is no repeated shuffling. It still does $n(n-1)/2$ comparisons, but the number of writes is very small. This makes selection sort useful when writing to memory is costly, for example on flash memory.

   **Why the other options are wrong:**

   - (a) Quick sort swaps during every partition, about $O(n \log n)$ swaps on average and up to $O(n^2)$.
   - (b) Insertion sort moves an element once per inversion, up to $n(n-1)/2$ moves, which is $O(n^2)$.
   - (c) Heap sort swaps many times while building and fixing the heap, about $O(n \log n)$ swaps.

   **Remember for the exam:**

   | Algorithm | Swaps (worst case) | Comparisons |
   |---|---|---|
   | Selection sort | $n - 1$ | $n(n-1)/2$ always |
   | Bubble sort | $n(n-1)/2$ | $n(n-1)/2$ |
   | Insertion sort | $n(n-1)/2$ shifts | $n(n-1)/2$ |

   - This is a GATE CS 2006 question; the answer is selection sort.
   - Cycle sort makes the theoretical minimum number of memory writes.

   </blockquote>
   </details>

51. **Which of the following sorting algorithms has the lowest worst-case time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Merge sort  
   (b) Bubble sort  
   (c) Quick sort  
   (d) Selection sort

   answer: a — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Merge sort.** Merge sort is $O(n \log n)$ even in the worst case. The other three are $O(n^2)$ in the worst case.

   **Worst-case time** is the longest time an algorithm can take on any input of size n. Merge sort always splits the array in the middle and merges in linear time, so no input can slow it down: $T(n) = 2T(n/2) + O(n) = O(n \log n)$.

   **Why the other options are wrong:**

   - (b) Bubble sort compares neighbours again and again; worst case (reverse order) is $O(n^2)$.
   - (c) Quick sort is fast on average, $O(n \log n)$, but a bad pivot (always the smallest or largest) gives $O(n^2)$.
   - (d) Selection sort always scans the rest of the array for the minimum: $O(n^2)$ in every case.

   **Remember for the exam:**

   | Algorithm | Worst case |
   |---|---|
   | Merge sort, Heap sort | $O(n \log n)$ |
   | Quick sort | $O(n^2)$ |
   | Bubble, Insertion, Selection | $O(n^2)$ |
   | Shell sort (Shell's gaps) | $O(n^2)$ |
   | Counting sort | $O(n + k)$ |

   - If the question says "worst case $O(n \log n)$ **and** in-place", the answer is heap sort.

   </blockquote>
   </details>

52. **What is the best-case complexity of Merge Sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(n²)

   answer: c — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(n log n).** Merge sort does the same splitting and merging for every input, even an already sorted one, so its best case is also $O(n \log n)$.

   Merge sort divides the array into halves until each piece has one element, which gives about $\log_2 n$ levels. At each level it merges all pieces, touching all n elements. The standard algorithm never checks "is this already sorted?", so it does this full work even on sorted input. Hence best = average = worst = $O(n \log n)$.

   **Why the other options are wrong:**

   - (a) $O(n)$ is the best case of insertion sort and optimized bubble sort on sorted input, not of standard merge sort. (A *natural* merge sort variant, such as Timsort, can reach $O(n)$ on sorted data, but that is a different algorithm.)
   - (b) $O(\log n)$ is less than the time needed just to read n elements.
   - (d) $O(n^2)$ is never reached by merge sort.

   **Remember for the exam:**

   | Algorithm | Best case |
   |---|---|
   | Insertion sort | $O(n)$ |
   | Bubble sort (with swapped flag) | $O(n)$ |
   | Selection sort | $O(n^2)$ |
   | Merge sort | $O(n \log n)$ |
   | Quick sort | $O(n \log n)$ |
   | Heap sort | $O(n \log n)$ |

   </blockquote>
   </details>

53. **Which sorting algorithm is stable?** *[nipu bhai mcq clouditorg exam]*  
   (a) Heap Sort  
   (b) Quick Sort  
   (c) Merge Sort  
   (d) Selection Sort

   answer: c — Merge Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Merge Sort.** Merge sort is **stable**: when two elements have equal keys, they come out in the same order as they went in.

   **Stability** matters when we sort records by one field. For example, if students are first sorted by name and then sorted by marks with a stable sort, students with equal marks stay in name order.

   Merge sort is stable because, during merging, when the two front elements are equal, it takes the one from the **left** half first (it uses `<=`). The left element was earlier in the original array, so the original order is kept.

   **Why the other options are wrong:**

   - (a) Heap sort moves the root to the end of the array, which can jump an element past an equal one. Not stable.
   - (b) Quick sort partitions by long-distance swaps, which can reverse equal elements. Not stable.
   - (d) Selection sort swaps the minimum with the first unsorted element; that swap can jump over an equal key. Not stable.

   **Remember for the exam:**

   | Stable | Not stable |
   |---|---|
   | Bubble sort | Selection sort |
   | Insertion sort | Quick sort |
   | Merge sort | Heap sort |
   | Counting sort, Radix sort | Shell sort |

   - Any unstable comparison sort can be made stable by using the original position as a tie-breaker.
   - Radix sort needs a stable sort (usually counting sort) for each digit.

   </blockquote>
   </details>

54. **Which sorting algorithm has the best average-case time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Bubble Sort  
   (b) Selection Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Merge Sort.** Merge sort runs in $O(n \log n)$ on average. Bubble, selection and insertion sort all take $O(n^2)$ on average.

   The **average case** is the expected time over all possible inputs of size n. For large n, $n \log n$ grows much more slowly than $n^2$. For example, with n = 1000: $n \log_2 n \approx 10{,}000$, while $n^2 = 1{,}000{,}000$, about 100 times more.

   Merge sort splits the array into halves, sorts them recursively and merges them in linear time. That gives $O(n \log n)$ for any input, so also on average.

   **Why the other options are wrong:**

   - (a) Bubble sort swaps neighbours; a random array has about $n^2/4$ inversions, so $O(n^2)$.
   - (b) Selection sort always does $n(n-1)/2$ comparisons, so $O(n^2)$.
   - (d) Insertion sort shifts once per inversion, about $n^2/4$ on average, so $O(n^2)$.

   **Remember for the exam:**

   | Average case $O(n \log n)$ | Average case $O(n^2)$ |
   |---|---|
   | Merge sort | Bubble sort |
   | Quick sort | Selection sort |
   | Heap sort | Insertion sort |

   - Quick sort usually runs fastest in practice because of small constants and good cache use, even though merge sort has the better worst case.

   </blockquote>
   </details>

55. **Which sorting algorithm repeatedly swaps adjacent elements if they are in wrong order?** *[nipu bhai mcq clouditorg exam]*  
   (a) Selection Sort  
   (b) Bubble Sort  
   (c) Quick Sort  
   (d) Merge Sort

   answer: b — Bubble Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Bubble Sort.** Bubble sort walks through the list, compares each pair of **adjacent** (neighbouring) elements, and swaps them when they are in the wrong order.

   After the first pass, the largest element has "bubbled up" to the last position, like a bubble rising in water. Each later pass places the next largest element. If a pass makes no swap, the list is sorted and an optimized version stops early.

   ```c
   for (i = 0; i < n - 1; i++)
       for (j = 0; j < n - 1 - i; j++)
           if (a[j] > a[j + 1])
               swap(&a[j], &a[j + 1]);
   ```

   **Why the other options are wrong:**

   - (a) Selection sort finds the minimum of the unsorted part and swaps it into place, usually with a non-adjacent element.
   - (c) Quick sort partitions around a pivot with long-distance swaps.
   - (d) Merge sort does not swap at all; it splits the array and merges sorted halves.

   **Remember for the exam:**

   - Other names: sinking sort, exchange sort.
   - Worst/average $O(n^2)$; best $O(n)$ with a "swapped" flag on sorted input.
   - Stable and in-place, $O(1)$ extra space.
   - Number of swaps = number of inversions.
   - **Cocktail shaker sort** is bubble sort that passes left-to-right and right-to-left alternately.

   </blockquote>
   </details>

56. **For randomized quicksort (random pivot), the average-case and worst-case time complexities are** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) O(n log n) and O(n²)  
   (b) O(n log n) and O(n)  
   (c) O(n²) and O(n³)  
   (d) O(n) and O(n²)

   answer: a — O(n log n) and O(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(n log n) and O(n²).** A random pivot makes bad splits very unlikely, so the expected time is $O(n \log n)$. But it is still possible to pick the smallest or largest element every time, so the worst case stays $O(n^2)$.

   **Randomized quick sort** chooses the pivot at a random position instead of always the first or last element. This removes the dependence on the input: a sorted or reverse-sorted array is no longer a special bad case. On average the pivot lands somewhere in the middle, splits are reasonably balanced, and the expected number of comparisons is about $1.39\, n \log_2 n$.

   However, randomness only makes bad luck rare, it does not forbid it. If every random pick happens to be an extreme value, each partition removes just one element and the time is $n(n-1)/2 = O(n^2)$.

   **Why the other options are wrong:**

   - (b) A worst case of $O(n)$ is impossible; even reading and partitioning needs more than that.
   - (c) The average is not $O(n^2)$, and nothing in quick sort reaches $O(n^3)$.
   - (d) The average is not $O(n)$; a comparison sort needs $\Omega(n \log n)$ on average.

   **Remember for the exam:**

   | Pivot choice | Average | Worst | Bad inputs |
   |---|---|---|---|
   | First or last element | $O(n \log n)$ | $O(n^2)$ | sorted, reverse sorted |
   | Random element | $O(n \log n)$ expected | $O(n^2)$ (very unlikely) | none in particular |
   | Median-of-medians | $O(n \log n)$ | $O(n \log n)$ | none, but slow in practice |

   - Randomized quick sort is a **Las Vegas** algorithm: always correct, running time is random.

   </blockquote>
   </details>

57. **How many swaps does bubble sort need to sort 3, 1, 2 in ascending order?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 1  
   (b) 6  
   (c) 2  
   (d) 3

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** Bubble sort makes one swap per **inversion** (a bigger number standing before a smaller one). The list 3, 1, 2 has two inversions, (3,1) and (3,2), so it needs 2 swaps.

   Trace:

   | Pass | Comparison | Action | Array |
   |---|---|---|---|
   | Pass 1 | 3 vs 1 | swap | 1, 3, 2 |
   | Pass 1 | 3 vs 2 | swap | 1, 2, 3 |
   | Pass 2 | 1 vs 2 | no swap, stop | 1, 2, 3 |

   Total swaps = **2**.

   **Why the other options are wrong:**

   - (a) 1 would fix only one of the two inversions.
   - (b) 6 is $3!$, the number of possible orders of 3 elements.
   - (d) 3 is $n(n-1)/2$, the swaps needed for the reverse list 3, 2, 1, not for 3, 1, 2.

   **Remember for the exam:**

   - Bubble sort swaps = number of inversions; maximum $n(n-1)/2$.
   - For 3 elements: 3, 2, 1 needs 3 swaps; 2, 3, 1 and 3, 1, 2 need 2; 1, 3, 2 and 2, 1, 3 need 1; 1, 2, 3 needs 0.

   </blockquote>
   </details>

58. **Which sorting algorithm is the best choice for an almost sorted array?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Merge sort  
   (b) Selection sort  
   (c) Heap sort  
   (d) Insertion sort

   answer: d — Insertion sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Insertion sort.** Insertion sort runs in $O(n + d)$ time, where d is the number of inversions. An almost sorted array has very few inversions, so insertion sort finishes in nearly linear time.

   **Insertion sort** takes each element and shifts it left past larger elements until it fits. If the element is already in the right place, the inner loop stops after one comparison. So on sorted input it does only n - 1 comparisons and no shifts, which is $O(n)$. When only a few elements are out of place, only a few shifts are needed. Sorts that run faster on nearly sorted input are called **adaptive**.

   **Why the other options are wrong:**

   - (a) Merge sort always does $O(n \log n)$ work; it does not benefit from sorted input.
   - (b) Selection sort always scans the whole unsorted part: $O(n^2)$ even on sorted input.
   - (c) Heap sort builds a heap, which destroys the existing order, and then takes $O(n \log n)$.

   **Remember for the exam:**

   | Situation | Best choice |
   |---|---|
   | Almost sorted data | Insertion sort |
   | Small arrays (about 10–20 items) | Insertion sort |
   | Swaps / writes are costly | Selection sort |
   | Guaranteed $O(n \log n)$ and stable | Merge sort |
   | Guaranteed $O(n \log n)$ and in-place | Heap sort |
   | Fast on average in memory | Quick sort |

   - Timsort (Python, Java) uses insertion sort for small runs for this reason.

   </blockquote>
   </details>

59. **A machine needs 150 sec to sort 3000 names by quick sort. The time needed to sort 300 names is approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 5 sec  
   (b) 10.7 sec  
   (c) 30 sec  
   (d) 15 sec

   answer: b — 10.7 sec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 10.7 sec.** Quick sort's time grows like $n \log n$, so we scale 150 sec by the ratio of $n \log_2 n$ values for 300 and 3000.

   **Step 1:** Write the time as $T(n) = k \cdot n \log_2 n$, where k is a constant for the machine.

   **Step 2:** For 3000 names: $3000 \times \log_2 3000 \approx 3000 \times 11.551 \approx 34652$.

   **Step 3:** For 300 names: $300 \times \log_2 300 \approx 300 \times 8.229 \approx 2469$.

   **Step 4:** $T(300) = 150 \times \dfrac{2469}{34652} \approx 150 \times 0.0712 \approx 10.7$ sec.

   The log base does not matter, because it cancels in the ratio.

   **Why the other options are wrong:**

   - (a) 5 sec would mean the time drops by 30 times, which is more than $n \log n$ allows.
   - (c) 30 sec is $150/5$; the time drops far too little.
   - (d) 15 sec is $150/10$, which treats quick sort as linear and ignores the log factor.

   **Remember for the exam:**

   - $n \log n$ sorts (quick, merge, heap): when n drops by 10 times, time drops by a little **more** than 10 times.
   - $n^2$ sorts (bubble, insertion, selection): when n drops by 10 times, time drops by 100 times.
   - Classic GATE/ISRO version: 100 sec for 1000 names, so 100 names take about 6.7 sec.

   </blockquote>
   </details>

60. **A machine took 100 sec to sort 100 names using bubble sort. In 900 sec, it can sort approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 300 names  
   (b) 900 names  
   (c) 200 names  
   (d) 600 names

   answer: a — 300 names  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 300 names.** Bubble sort's time grows like $n^2$. Nine times the time (900 / 100) allows $\sqrt{9} = 3$ times the names, so about 300.

   Bubble sort does about $n(n-1)/2$ comparisons.

   **Step 1:** 100 names need $100 \times 99 / 2 = 4950$ comparisons, done in 100 sec.

   **Step 2:** In 900 sec the machine can do $9 \times 4950 = 44550$ comparisons.

   **Step 3:** Solve $n(n-1)/2 = 44550$, so $n(n-1) = 89100$. Since $300 \times 299 = 89700$, n is about **300**.

   **Why the other options are wrong:**

   - (b) 900 names assumes linear time; for bubble sort, 900 names would need about 81 times the time, i.e. 8100 sec.
   - (c) 200 names need only about 4 times the time, i.e. about 400 sec.
   - (d) 600 names would need about 36 times the time, i.e. about 3600 sec.

   **Remember for the exam:**

   | Time allowed (vs 100 sec for 100 names) | Names bubble sort can sort |
   |---|---|
   | 400 sec (×4) | about 200 |
   | 900 sec (×9) | about 300 |
   | 1600 sec (×16) | about 400 |

   - For $O(n^2)$ algorithms: new n = old n × $\sqrt{\text{time ratio}}$.

   </blockquote>
   </details>

61. **The number of swaps bubble sort needs to sort 7, 3, 9, 2, 8, 1 in ascending order is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 9  
   (b) 11  
   (c) 10  
   (d) 15

   answer: c — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 10.** Bubble sort swaps only two *adjacent* (side-by-side) elements that are in the wrong order, and every such swap fixes exactly one *inversion*, so the number of swaps equals the number of inversions in the list.

   An **inversion** is a pair of positions (i, j) with i < j but A[i] > A[j]. A sorted list has 0 inversions.

   **Count the inversions in 7, 3, 9, 2, 8, 1** (for each element, count the smaller elements to its right):

   | Element | Smaller elements on its right | Inversions |
   |---|---|---|
   | 7 | 3, 2, 1 | 3 |
   | 3 | 2, 1 | 2 |
   | 9 | 2, 8, 1 | 3 |
   | 2 | 1 | 1 |
   | 8 | 1 | 1 |
   | 1 | none | 0 |
   | **Total** | | **10** |

   **Check by running bubble sort pass by pass:**

   - Pass 1: 3 7 2 8 1 9 — 4 swaps
   - Pass 2: 3 2 7 1 8 9 — 2 swaps
   - Pass 3: 2 3 1 7 8 9 — 2 swaps
   - Pass 4: 2 1 3 7 8 9 — 1 swap
   - Pass 5: 1 2 3 7 8 9 — 1 swap

   Total = 4 + 2 + 2 + 1 + 1 = **10**.

   **Why the other options are wrong**

   - **(a) 9** and **(b) 11** — off by one; the list has exactly 10 inversions.
   - **(d) 15** — this is n(n−1)/2 for n = 6, the swaps needed only for a fully reversed list (worst case).

   **Remember for the exam**

   - Bubble sort swaps = insertion sort shifts = number of inversions.
   - Maximum inversions (reverse-sorted list) = n(n−1)/2; minimum (sorted list) = 0.
   - Comparisons in plain bubble sort = n(n−1)/2 in every case; with a "swapped" flag the best case is n−1 comparisons, O(n).
   - Inversions can be counted in O(n log n) time with a modified merge sort.

   </blockquote>
   </details>

62. **The maximum number of comparisons needed to merge two sorted lists of sizes 14 and 11 is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 24  
   (b) 154  
   (c) 11  
   (d) 25

   answer: a — 24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 24.** Merging two sorted lists of sizes m and n needs at most **m + n − 1** comparisons, so 14 + 11 − 1 = 24.

   **Why it is right**

   The standard *merge* step (the one used inside merge sort) keeps one pointer in each list. In each step it compares the two front elements and moves the smaller one to the output. So **every comparison places exactly one element**.

   In the worst case the two lists "interleave" until the very end, so both lists still have elements until only one element is left. That last element needs no comparison — it is simply copied. So the worst case places m + n − 1 elements by comparison:

   $14 + 11 - 1 = 24$

   **Why the other options are wrong**

   - **(b) 154** — this is 14 × 11, the comparisons for comparing every pair, which merging never needs.
   - **(c) 11** — this is min(m, n), the **minimum** (best case) comparisons, when one whole list is smaller than the first element of the other.
   - **(d) 25** — this is m + n, the number of elements, not comparisons.

   **Remember for the exam**

   | Quantity when merging sorted lists of size m and n | Value |
   |---|---|
   | Maximum (worst-case) comparisons | m + n − 1 |
   | Minimum (best-case) comparisons | min(m, n) |
   | Time of one merge | O(m + n) |
   | Extra space of array merge | O(m + n) |

   - Merging two lists of size n each: worst case 2n − 1 comparisons.
   - Merge sort total time: O(n log n) in best, average and worst case.

   </blockquote>
   </details>

63. **Which sorting algorithm is a comparison-based sort and typically uses a divide-and-conquer approach?** *[nipu bhai mcq 735]*  
   (a) Bubble Sort  
   (b) Selection Sort  
   (c) Insertion Sort  
   (d) Quick Sort

   answer: d — Quick Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Quick Sort.** Quick Sort is a comparison-based sort that uses the **divide-and-conquer** approach: it splits the array around a *pivot* and then sorts the two parts recursively.

   **Why it is right**

   *Divide and conquer* means: break a problem into smaller sub-problems, solve each one (usually by recursion), then combine the answers. Quick Sort does this:

   - **Divide:** pick a pivot element and *partition* the array so that smaller elements go to its left and larger ones to its right.
   - **Conquer:** sort the left part and the right part recursively.
   - **Combine:** nothing extra is needed — the array is already in order.

   It is *comparison-based* because it decides the order only by comparing two elements (is A[i] < pivot?).

   **Why the other options are wrong**

   - **(a) Bubble Sort** — repeatedly swaps adjacent elements in passes; no splitting into sub-problems.
   - **(b) Selection Sort** — repeatedly selects the minimum and puts it in place; an iterative method.
   - **(c) Insertion Sort** — inserts each element into the sorted part one by one; an incremental method.

   **Remember for the exam**

   | Algorithm | Approach | Worst case | Average | Stable? |
   |---|---|---|---|---|
   | Quick Sort | Divide and conquer | O(n²) | O(n log n) | No |
   | Merge Sort | Divide and conquer | O(n log n) | O(n log n) | Yes |
   | Heap Sort | Uses a heap | O(n log n) | O(n log n) | No |
   | Bubble / Insertion | Simple, in-place | O(n²) | O(n²) | Yes |
   | Selection | Simple, in-place | O(n²) | O(n²) | No |

   - Other divide-and-conquer algorithms: Binary Search, Strassen's matrix multiplication, Karatsuba multiplication.
   - Quick Sort's O(n²) worst case happens with a bad pivot (for example, always the first element on sorted input).

   </blockquote>
   </details>

64. **Merge Sort is generally stable, while standard Quick Sort is generally not stable.** *[nipu bhai mcq 735]*  
   Which of the following options is correct? [nipu bhai mcq 735]

   (a) 1, 2 and 3 only  
   (b) 1, 2, 3 and 5 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3, 4 and 5

   answer: b — 1, 2, 3 and 5 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 2, 3 and 5 only.** Statements 1, 2, 3 and 5 are true; statement 4 is false because Selection Sort takes O(n²), not O(n log n).

   Note: the list of numbered statements was lost when this question was copied — only statement 5 ("Merge Sort is generally stable, while standard Quick Sort is generally not stable") survives in the question line. From the original source the five statements were:

   - **Statement 1 — True.** Merge Sort runs in O(n log n) even in the worst case, because it always splits the array in half and merging each level costs O(n).
   - **Statement 2 — True.** Quick Sort can become O(n²) with a poor pivot choice, for example when the pivot is always the smallest or largest element, so each partition removes only one element.
   - **Statement 3 — True.** Insertion Sort on an already sorted array takes O(n): each new element is compared once and stays where it is.
   - **Statement 4 — False.** Selection Sort always scans the whole unsorted part to find the minimum, so it does n(n−1)/2 comparisons: O(n²) in every case.
   - **Statement 5 — True.** A *stable* sort keeps equal elements in their original relative order. Merge Sort is stable; standard Quick Sort is not, because partitioning can jump equal elements past each other.

   **Why the other options are wrong**

   - **(a)** leaves out statement 5, which is true.
   - **(c)** includes statement 4 (false) and leaves out statement 1 (true).
   - **(d)** includes statement 4, which is false.

   **Remember for the exam**

   | Algorithm | Best | Worst | Stable? | In-place? |
   |---|---|---|---|---|
   | Merge Sort | O(n log n) | O(n log n) | Yes | No (O(n) extra) |
   | Quick Sort | O(n log n) | O(n²) | No | Yes |
   | Insertion Sort | O(n) | O(n²) | Yes | Yes |
   | Selection Sort | O(n²) | O(n²) | No | Yes |
   | Heap Sort | O(n log n) | O(n log n) | No | Yes |

   </blockquote>
   </details>

65. **Which of the following sorting algorithms is typically NOT considered 'in-place'?** *[nipu bhai mcq 734]*  
   (a) Selection Sort  
   (b) Heap Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Merge Sort.** The usual array version of Merge Sort needs an extra temporary array of size O(n) to merge two halves, so it is **not in-place**.

   **Why it is right**

   An **in-place** sorting algorithm sorts the data inside the same array, using only a small, constant amount of extra memory, O(1) (a few variables). It may move elements around, but it does not copy the array.

   Merge Sort splits the array into two halves, sorts each half, and then *merges* them. During merging it copies elements into a temporary array, because writing straight into the original array would overwrite values that are still needed. That temporary array grows with n, so the extra space is **O(n)**. GeeksforGeeks calls such algorithms *out-place* (not in-place).

   **Why the other options are wrong**

   - **(a) Selection Sort** — only swaps elements inside the array; O(1) extra space.
   - **(b) Heap Sort** — builds the heap inside the same array; O(1) extra space.
   - **(d) Insertion Sort** — shifts elements inside the array; O(1) extra space.

   **Remember for the exam**

   | Algorithm | Extra space | In-place? |
   |---|---|---|
   | Bubble, Selection, Insertion | O(1) | Yes |
   | Heap Sort | O(1) | Yes |
   | Quick Sort | O(log n) recursion stack | Yes (treated as in-place) |
   | Merge Sort (arrays) | O(n) | No |
   | Counting Sort | O(k) | No |
   | Radix / Bucket Sort | O(n + k) | No |

   - Merge Sort on a **linked list** can be done with O(1) extra space (only pointers change).
   - Heap Sort is the classic answer for "O(n log n) worst case **and** in-place".

   </blockquote>
   </details>

66. **Which of the following sorting algorithms is considered 'stable'?** *[nipu bhai mcq 735]*  
   (a) Quick Sort  
   (b) Heap Sort  
   (c) Insertion Sort  
   (d) Selection Sort

   answer: c — Insertion Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Insertion Sort.** Insertion Sort never moves an element past an equal element, so equal keys stay in their original order — it is a **stable** sort.

   **Why it is right**

   A sorting algorithm is **stable** if two items with the same key appear in the output in the same relative order as in the input. Example: sort students by marks; if Rina (80) came before Karim (80) in the input, a stable sort keeps Rina before Karim.

   Insertion Sort takes each new element and shifts the larger elements of the sorted part one step right, stopping as soon as it meets an element that is **not greater** (≤). So an element never jumps over an equal one, and the original order of equal keys is kept.

   **Why the other options are wrong**

   - **(a) Quick Sort** — partitioning swaps elements over long distances, so equal elements can change order. Not stable.
   - **(b) Heap Sort** — moving the root to the end and re-heapifying can reorder equal keys. Not stable.
   - **(d) Selection Sort** — swapping the minimum with the first unsorted element can push an equal element behind another. Example: 4a, 4b, 1 → after the first swap 1, 4b, 4a. Not stable.

   **Remember for the exam**

   | Stable | Not stable |
   |---|---|
   | Bubble Sort | Selection Sort |
   | Insertion Sort | Quick Sort |
   | Merge Sort | Heap Sort |
   | Counting Sort | Shell Sort |
   | Radix Sort (if its inner sort is stable) | |

   - Stability matters when sorting records by more than one key (sort by name, then stably by department).
   - Radix Sort **needs** a stable inner sort (usually Counting Sort) to work correctly.

   </blockquote>
   </details>

67. **Assume that we use Bubble Sort to sort n distinct elements in ascending order. When does the best case of Bubble Sort occur?** *[nipu bhai mcq 734]*  
   (a) When elements are sorted in ascending order  
   (b) When elements are sorted in descending order  
   (c) When elements are not sorted by any order  
   (d) There is no best case for Bubble Sort. It always takes O(n\\*n) time

   answer: a — When elements are sorted in ascending order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) When elements are sorted in ascending order.** If the array is already sorted, the optimized Bubble Sort makes one pass with no swaps, sees that nothing changed, and stops — this takes O(n) time.

   **Why it is right**

   Bubble Sort compares each pair of neighbours and swaps them if they are in the wrong order. After every pass the largest remaining element "bubbles" to the end.

   The common (optimized) version keeps a flag called `swapped`. If a whole pass makes **no swap**, the array must already be sorted, so the algorithm stops early.

   When the input is already in ascending order (the order we want), the first pass does n − 1 comparisons and 0 swaps, the flag stays false, and the algorithm ends. So the best case is **O(n)**.

   **Why the other options are wrong**

   - **(b) Descending order** — this is the **worst** case: every comparison causes a swap, giving n(n−1)/2 swaps and O(n²) time.
   - **(c) Not sorted by any order** — a random order is the **average** case, still O(n²).
   - **(d) No best case** — wrong for the optimized version with the `swapped` flag, which gives an O(n) best case. (Only the plain version without the flag always takes O(n²).)

   **Remember for the exam**

   | Case of Bubble Sort | Input | Comparisons | Swaps | Time |
   |---|---|---|---|---|
   | Best (with flag) | Already sorted | n − 1 | 0 | O(n) |
   | Average | Random | about n²/2 | about n²/4 | O(n²) |
   | Worst | Reverse sorted | n(n−1)/2 | n(n−1)/2 | O(n²) |

   - Bubble Sort is stable and in-place, with O(1) extra space.
   - Insertion Sort also has an O(n) best case on sorted input; Selection Sort does not (always O(n²)).

   </blockquote>
   </details>

68. **Merge Sort follows the divide-and-conquer strategy.** *[nipu bhai mcq 736]*  
   Which of the following is correct? [nipu bhai mcq 736]

   (a) 1, 2 and 4 only  
   (b) 1, 2, 4 and 5 only  
   (c) 2, 3 and 5 only  
   (d) 1, 2, 3, 4 and 5

   answer: b — 1, 2, 4 and 5 only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 2, 4 and 5 only.** Statements 1, 2, 4 and 5 are true; statement 3 is false because Insertion Sort on an already sorted array takes only O(n), not O(n²).

   Note: the numbered statements were lost when this question was copied — only statement 5 ("Merge Sort follows the divide-and-conquer strategy") survives in the question line. From the original source the five statements were:

   - **Statement 1 — True.** Binary Search works only on sorted data, because it throws away half of the array after comparing with the middle element.
   - **Statement 2 — True.** Each step of Binary Search roughly halves the search space, so it takes O(log n) steps.
   - **Statement 3 — False.** It claimed a bad (quadratic) time for Insertion Sort on an already sorted array. In fact each element is compared once with its left neighbour and stays put, so it takes **O(n)** — Insertion Sort's best case.
   - **Statement 4 — True.** Counting Sort runs in O(n + k), where k is the range of key values, so it is useful when k is not much larger than n.
   - **Statement 5 — True.** Merge Sort is divide and conquer: it splits the array into halves, sorts each half recursively, and merges the sorted halves.

   **Why the other options are wrong**

   - **(a)** leaves out statement 5, which is true.
   - **(c)** includes statement 3 (false) and leaves out statements 1 and 4 (true).
   - **(d)** includes statement 3, which is false.

   **Remember for the exam**

   | Algorithm | Time | Key condition |
   |---|---|---|
   | Binary Search | O(log n) | Array must be sorted |
   | Linear Search | O(n) | Works on any array |
   | Insertion Sort | O(n) best, O(n²) worst | Fast on nearly sorted data |
   | Counting Sort | O(n + k) | Small integer key range k; not comparison-based |
   | Merge Sort | O(n log n) all cases | Divide and conquer, stable, O(n) extra space |

   </blockquote>
   </details>

## Complexity & Analysis (52)

1. **The Complexity of an algorithm depends upon ________** *[nipu bhai mcq 143]*  
   (a) Time only  
   (b) Space only  
   (c) Both Time and Space  
   (d) None of the mentioned

   answer: c — Both Time and Space  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both Time and Space.** The complexity of an algorithm is measured in two ways: how much **time** it takes and how much **memory (space)** it needs, both as functions of the input size n.

   **Why it is right**

   - **Time complexity** tells how the number of basic steps (comparisons, additions, assignments) grows as the input size n grows. It is not the clock time on one computer.
   - **Space complexity** tells how much memory the algorithm needs as n grows — the input itself plus any *auxiliary space* (extra arrays, recursion stack, variables).

   A full analysis looks at both, because one can often be traded for the other. For example, Merge Sort is fast, O(n log n), but uses O(n) extra memory, while Heap Sort has the same time with only O(1) extra memory.

   **Why the other options are wrong**

   - **(a) Time only** — ignores memory use, which is the other half of complexity.
   - **(b) Space only** — ignores running time, the most commonly studied measure.
   - **(d) None of the mentioned** — wrong, because (c) is correct.

   **Remember for the exam**

   - Both are usually written in asymptotic notation: O (upper bound), Ω (lower bound), Θ (tight bound).
   - Space complexity = input space + auxiliary space.
   - Common growth order (slow to fast): O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).
   - Time–space trade-off: using more memory (for example a hash table or memoization) often reduces running time.

   </blockquote>
   </details>

2. **Which of the following best describes time complexity?** *[nipu bhai mcq 144], [nipu bhai mcq clouditorg exam]*  
   (a) The amount of memory an algorithm uses.  
   (b) The number of lines of code in an algorithm.  
   (c) The rate at which the runtime of an algorithm grows as the input size increases.  
   (d) The actual execution time of an algorithm on a specific machine.

   answer: c — The rate at which the runtime of an algorithm grows as the input size increases.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The rate at which the runtime of an algorithm grows as the input size increases.** Time complexity is about the **growth** of the running time with n, not the seconds measured on a particular computer.

   **Why it is right**

   *Time complexity* counts how many basic operations an algorithm performs as a function of the input size n, and describes how fast that count grows. Constant factors and small terms are dropped, so an algorithm doing 3n + 5 steps is simply O(n). Because it counts steps instead of seconds, the result is the same on a slow laptop or a fast server. That makes it a fair way to compare algorithms.

   **Why the other options are wrong**

   - **(a) Memory used** — that is **space** complexity, not time complexity.
   - **(b) Number of lines of code** — a short program can run for a very long time (for example, a two-line loop running 2ⁿ times), so code length says nothing about speed.
   - **(d) Actual execution time on a specific machine** — this depends on the CPU, compiler, language and system load. Time complexity is deliberately machine-independent.

   **Remember for the exam**

   | Notation | Name | Example |
   |---|---|---|
   | O(1) | Constant | Accessing an array element |
   | O(log n) | Logarithmic | Binary search |
   | O(n) | Linear | Linear search |
   | O(n log n) | Linearithmic | Merge sort |
   | O(n²) | Quadratic | Bubble sort |
   | O(2ⁿ) | Exponential | Trying all subsets |

   - Big O = upper bound (usually the worst case), Ω = lower bound, Θ = tight bound.

   </blockquote>
   </details>

3. **Which of the following case does not exist in complexity theory?** *[nipu bhai mcq 144], [nipu bhai mcq 726]*  
   (a) Best case  
   (b) Worst case  
   (c) Average case  
   (d) Null case

   answer: d — Null case  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Null case.** Complexity analysis studies only three cases — best, worst and average. There is no "null case".

   **Why it is right**

   For the same input size n, an algorithm can take a different number of steps depending on how the input looks. So we analyse three cases:

   - **Best case** — the input on which the algorithm does the **least** work. Example: in linear search, the key is the first element → 1 comparison, O(1).
   - **Worst case** — the input on which it does the **most** work. Example: the key is last or absent → n comparisons, O(n).
   - **Average case** — the expected work over all possible inputs (assuming some probability distribution). For linear search, about n/2 comparisons → O(n).

   "Null case" is not a term used in complexity theory.

   **Why the other options are wrong**

   - **(a) Best case**, **(b) Worst case**, **(c) Average case** — all three are real, standard cases of analysis, so none of them is the answer.

   **Remember for the exam**

   | Algorithm | Best | Average | Worst |
   |---|---|---|---|
   | Linear search | O(1) | O(n) | O(n) |
   | Binary search | O(1) | O(log n) | O(log n) |
   | Insertion sort | O(n) | O(n²) | O(n²) |
   | Quick sort | O(n log n) | O(n log n) | O(n²) |
   | Merge sort | O(n log n) | O(n log n) | O(n log n) |

   - The worst case is used most, because it gives a guarantee for every input.
   - Do not confuse cases with notations: best/worst/average are **inputs**; O/Ω/Θ are **bounds**. Each case can be described with any notation.

   </blockquote>
   </details>

4. **The order of an algorithm that finds whether a given Boolean function of 'n' variables, produces a 1 is** *[nipu bhai mcq 145]*  
   (a) Constant  
   (b) Logarithmic  
   (c) Linear  
   (d) Exponential

   answer: d — Exponential  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Exponential.** A Boolean function of n variables has 2ⁿ input combinations, and in the worst case the algorithm must try all of them to find one that gives 1, so it takes O(2ⁿ) time.

   **Why it is right**

   A *Boolean function* takes n inputs, each 0 or 1, and outputs 0 or 1. Its *truth table* has one row for every possible input combination:

   - n = 1 → 2 rows, n = 2 → 4 rows, n = 3 → 8 rows, … in general **2ⁿ rows**.

   To decide whether the function ever produces 1 (this is the *satisfiability* question), a general algorithm has to evaluate the function on the input combinations one by one. In the worst case — when the function is always 0, or the only 1 is in the last row — it checks all 2ⁿ rows. The number of steps doubles each time one variable is added, which is **exponential** growth. No polynomial-time algorithm is known for this problem in general (it is the SAT problem, which is NP-complete).

   **Why the other options are wrong**

   - **(a) Constant** — the work clearly grows with n.
   - **(b) Logarithmic** — that would mean checking only about log n rows, which cannot guarantee finding the 1.
   - **(c) Linear** — checking only n rows covers a tiny part of the 2ⁿ rows.

   **Remember for the exam**

   - Rows in a truth table of n variables = 2ⁿ.
   - Number of different Boolean functions of n variables = 2^(2ⁿ) (e.g. 16 for n = 2).
   - SAT (Boolean satisfiability) was the first problem proved NP-complete (Cook–Levin theorem).
   - Exponential O(2ⁿ) grows faster than any polynomial O(nᵏ).

   </blockquote>
   </details>

5. **The concept of order (Big O) is important because-** *[nipu bhai mcq 145]*  
   (a) It can be used to decide the best algorithm that solves a given problem  
   (b) It determines the maximum size of a problem that can be solved in a given amount of time  
   (c) it is the lower bound of the growth rate of algorithm  
   (d) Both (a) and (b) above

   answer: d — Both (a) and (b) above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b) above.** Big O lets us compare algorithms to choose the best one, and it also tells us how large an input we can handle in a given time. It is an **upper** bound, not a lower bound.

   **Why it is right**

   *Big O notation* describes the **upper bound** on how fast an algorithm's running time grows with input size n: f(n) = O(g(n)) means f(n) ≤ c·g(n) for some constant c and all large n.

   - **Statement (a) is true:** if algorithm A is O(n log n) and algorithm B is O(n²) for the same problem, A will be faster for large inputs, so Big O helps decide the best algorithm.
   - **Statement (b) is true:** if we know the order, we can estimate the largest n that finishes in a time limit. Suppose a computer does 10⁸ steps per second. In one second an O(n) algorithm can handle about n = 10⁸, an O(n²) algorithm only about n = 10⁴, and an O(2ⁿ) algorithm only about n = 26.

   **Why the other options are wrong**

   - **(a)** and **(b)** alone — each is true, but each is only half of the full answer.
   - **(c) Lower bound of the growth rate** — false. Big O is an **upper** bound; the lower bound is Big Omega (Ω).

   **Remember for the exam**

   | Notation | Meaning | Like |
   |---|---|---|
   | O(g) | Upper bound | f ≤ g |
   | Ω(g) | Lower bound | f ≥ g |
   | Θ(g) | Tight bound (both) | f = g |
   | o(g) | Strict upper bound | f < g |
   | ω(g) | Strict lower bound | f > g |

   - Big O ignores constant factors and lower-order terms: 5n² + 3n + 7 = O(n²).

   </blockquote>
   </details>

6. **Consider the following two functions:** *[nipu bhai mcq 145]*  
   $$f(n) = \begin{cases} n^3, & \text{if } 0 \le n < 10{,}000 \\ n^2, & \text{otherwise} \end{cases}$$

   $$g(n) = \begin{cases} n, & \text{if } 0 \le n < 100 \\ n^2 + 5n, & \text{otherwise} \end{cases}$$

   Which of the following is/are true?

   1. f(n) is O(n³)

   2. g(n) is O(n³)

   3. O(f(n)) is same as O(g(n))

   4. g(n) is O(n²)

   (a) 3 and 4  
   (b) 1, 2 and 3  
   (c) 1, 2 and 4  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** Big O depends only on large n. For large n, f(n) = n² and g(n) = n² + 5n, so both are Θ(n²); therefore all four statements are true.

   **Why it is right**

   f(n) = O(h(n)) means: there are constants c > 0 and n₀ such that f(n) ≤ c·h(n) for **every n ≥ n₀**. Values for small n do not matter — we can choose n₀ beyond them.

   - For n ≥ 10,000: f(n) = n².
   - For n ≥ 100: g(n) = n² + 5n ≤ 2n² (when n ≥ 5).

   Now check each statement (take n₀ = 10,000):

   - **Statement 1: f(n) is O(n³)** — n² ≤ n³. True.
   - **Statement 2: g(n) is O(n³)** — n² + 5n ≤ 2n³. True.
   - **Statement 3: O(f(n)) is the same as O(g(n))** — f and g are both Θ(n²) (each is within a constant factor of the other), so the set of functions bounded by f equals the set bounded by g. True.
   - **Statement 4: g(n) is O(n²)** — n² + 5n ≤ 2n². True.

   **Why the other options are wrong**

   - **(a) 3 and 4**, **(b) 1, 2 and 3**, **(c) 1, 2 and 4** — each leaves out at least one statement that is true. The n³ part of f(n) only lives in the finite range n < 10,000, which Big O ignores.

   **Remember for the exam**

   - Asymptotic notation looks only at the behaviour for n ≥ n₀; any finite starting range can be ignored.
   - Big O need not be tight: n² is O(n²), O(n³) and O(2ⁿ) — all true.
   - If f = Θ(g), then O(f) = O(g) as sets.
   - Drop lower-order terms and constants: n² + 5n = Θ(n²).

   </blockquote>
   </details>

7. **Suppose f, g, h, k: N→ N. If f= O(h) and g = O(k), then** *[nipu bhai mcq 145]*  
   (a) f+g= O(h+ k)  
   (b) fg = O(hk)  
   (c) Both (a) and (b) above  
   (d) None of the above

   answer: c — Both (a) and (b) above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b) above.** Big O is closed under addition and multiplication: if f = O(h) and g = O(k), then f + g = O(h + k) and f·g = O(h·k).

   **Why it is right**

   f = O(h) means there are constants c₁ and n₁ with f(n) ≤ c₁·h(n) for all n ≥ n₁. Similarly g(n) ≤ c₂·k(n) for all n ≥ n₂. Take n₀ = max(n₁, n₂). All functions here map naturals to naturals, so they are non-negative.

   **Sum rule (option a):**

   $f + g \le c_1 h + c_2 k \le \max(c_1, c_2)\,(h + k)$

   So f + g = O(h + k) with constant max(c₁, c₂).

   **Product rule (option b):** multiplying two non-negative inequalities,

   $f \cdot g \le (c_1 h)(c_2 k) = (c_1 c_2)\, h k$

   So f·g = O(h·k) with constant c₁c₂.

   Example: f = 3n = O(n), g = 2n² = O(n²). Then f + g = 2n² + 3n = O(n + n²) = O(n²), and f·g = 6n³ = O(n³).

   **Why the other options are wrong**

   - **(a)** or **(b)** alone is incomplete — both rules hold.
   - **(d) None of the above** — wrong, since both rules are true.

   **Remember for the exam**

   - Sum rule: O(h) + O(k) = O(max(h, k)) — the bigger term wins. Used for **sequential** code blocks.
   - Product rule: O(h)·O(k) = O(h·k). Used for **nested** loops (O(n) loop inside O(n) loop → O(n²)).
   - Constant rule: c·f = O(f) for any constant c > 0.
   - Transitivity: f = O(g) and g = O(h) ⟹ f = O(h).
   - Big O is **not** closed under subtraction or division in general.

   </blockquote>
   </details>

8. **Each of the function $2^{\sqrt{n}}$ and $n^{\log n}$ has a growth rate....than that of any polynomial.** *[nipu bhai mcq 146]*  
   (a) Greater  
   (b) Less  
   (c) Equal to  
   (d) Uncertain

   answer: a — Greater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Greater.** Both $2^{\sqrt{n}}$ and $n^{\log n}$ are *super-polynomial*: they grow faster than nᶜ for every fixed constant c.

   **Why it is right**

   A neat trick for comparing growth rates is to write every function as a power of 2 and compare the exponents (all logs base 2):

   | Function | Written as 2^(…) | Exponent |
   |---|---|---|
   | Any polynomial nᶜ | 2^(c log n) | c · log n |
   | $n^{\log n}$ | 2^((log n)²) | (log n)² |
   | $2^{\sqrt{n}}$ | 2^(√n) | √n |

   For a fixed c:

   - (log n)² grows faster than c·log n, because their ratio (log n)/c goes to infinity.
   - √n grows faster than c·log n, because any positive power of n beats a logarithm.

   So both exponents eventually exceed the polynomial's exponent, and both functions eventually exceed every polynomial. They are still slower than true exponential 2ⁿ, so they sit **between** polynomial and exponential growth.

   **Why the other options are wrong**

   - **(b) Less** — the opposite of what the exponent comparison shows.
   - **(c) Equal to** — no single polynomial can match them, since they beat every nᶜ.
   - **(d) Uncertain** — the comparison is fully determined for large n.

   **Remember for the exam**

   - Growth order: log n < √n < n < n log n < n² < n^(log n) < 2^(√n) < 2ⁿ < n! < nⁿ.
   - Between the two: 2^(√n) grows faster than n^(log n), since √n beats (log n)².
   - Taking log of both functions is the standard trick for comparing growth rates.

   </blockquote>
   </details>

9. **Time complexity of an algorithm T(n), where n is the input size is given by** *[nipu bhai mcq 146]*  
   $$T(n) = T(n-1) + 1/n, \quad \text{if } n > 1$$

   $$= 1, \quad \text{otherwise}$$

   The order of this algorithm is

   (a) log n  
   (b) n  
   (c) n²  
   (d) nⁿ

   answer: a — log n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) log n.** Unrolling the recurrence gives T(n) = 1 + 1/2 + 1/3 + … + 1/n, the *harmonic series*, which grows like ln n. So T(n) = Θ(log n).

   **Why it is right**

   Expand the recurrence step by step (the *substitution* or *iteration* method):

   - T(n) = T(n−1) + 1/n
   - = T(n−2) + 1/(n−1) + 1/n
   - = T(n−3) + 1/(n−2) + 1/(n−1) + 1/n
   - … continue until T(1) = 1:
   - T(n) = 1 + 1/2 + 1/3 + … + 1/n = Hₙ

   Hₙ is called the n-th **harmonic number**. Comparing the sum with the area under the curve 1/x (from 1 to n) shows

   $\ln n < H_n \le 1 + \ln n$

   so Hₙ ≈ ln n + 0.577, which is Θ(log n). (The base of the log only changes a constant factor.)

   **Why the other options are wrong**

   - **(b) n** — that would be the answer to T(n) = T(n−1) + 1, where each step adds 1. Here each step adds only 1/n, which keeps getting smaller.
   - **(c) n²** — that is the answer to T(n) = T(n−1) + n.
   - **(d) nⁿ** — far too large; nothing here multiplies.

   **Remember for the exam**

   | Recurrence | Solution |
   |---|---|
   | T(n) = T(n−1) + 1 | Θ(n) |
   | T(n) = T(n−1) + 1/n | Θ(log n) |
   | T(n) = T(n−1) + n | Θ(n²) |
   | T(n) = T(n−1) + log n | Θ(n log n) |
   | T(n) = 2T(n−1) + 1 | Θ(2ⁿ) |
   | T(n) = T(n/2) + 1 | Θ(log n) |

   </blockquote>
   </details>

10. **The recurrence relation:** *[nipu bhai mcq 146]*  
   T(1) = 2

   $T(n) = 3T\left(\frac{n}{4}\right) + n$, has the solution T(n) equal to

   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) None of these

   answer: a — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(n).** By the Master theorem with a = 3, b = 4 and f(n) = n, the term f(n) = n is polynomially larger than n^(log₄3) ≈ n^0.79, so Case 3 applies and T(n) = Θ(n).

   **Why it is right**

   The *Master theorem* solves recurrences of the form T(n) = a·T(n/b) + f(n), where a ≥ 1 sub-problems of size n/b are solved and f(n) is the extra work at each level. Compare f(n) with n^(log_b a):

   - Here a = 3, b = 4, so n^(log₄3) ≈ n^0.79.
   - f(n) = n = n^1, and 1 > 0.79, so f(n) is bigger by a power of n (ε ≈ 0.21).
   - **Regularity check** for Case 3: a·f(n/b) = 3·(n/4) = (3/4)n ≤ c·n with c = 3/4 < 1. ✓

   So the root's work dominates and **T(n) = Θ(f(n)) = Θ(n)**, which is O(n). The base value T(1) = 2 only changes a constant.

   Intuition: the work per level is n, (3/4)n, (9/16)n, … — a shrinking geometric series whose sum is at most 4n.

   **Why the other options are wrong**

   - **(b) O(log n)** — too small; the very first call already does n work.
   - **(c) O(n²)** — a valid but not the tightest bound; the standard answer is the tight one, O(n) (Θ(n)).
   - **(d) None of these** — wrong because (a) is correct.

   **Remember for the exam**

   | Case | Condition | Result |
   |---|---|---|
   | Case 1 | f(n) = O(n^(log_b a − ε)) | Θ(n^(log_b a)) |
   | Case 2 | f(n) = Θ(n^(log_b a)) | Θ(n^(log_b a) · log n) |
   | Case 3 | f(n) = Ω(n^(log_b a + ε)) and a·f(n/b) ≤ c·f(n), c < 1 | Θ(f(n)) |

   - Merge sort: 2T(n/2) + n → Θ(n log n) (Case 2).
   - Binary search: T(n/2) + 1 → Θ(log n) (Case 2).

   </blockquote>
   </details>

11. **Solve the recurrence relation to find:** *[nipu bhai mcq 147]*  
   T(n), $T(n) = 4T\left(\frac{n}{2}\right) + n$

   (a) Θ(log₂n)  
   (b) Θ(n²)  
   (c) Θ(n² log₂n)  
   (d) None of these

   answer: b — Θ(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Θ(n²).** By the Master theorem with a = 4, b = 2, the term n^(log₂4) = n² is larger than f(n) = n, so Case 1 applies and T(n) = Θ(n²).

   **Why it is right**

   For T(n) = a·T(n/b) + f(n), compare f(n) with n^(log_b a):

   - a = 4, b = 2 → n^(log₂4) = **n²**.
   - f(n) = n = O(n^(2 − ε)) with ε = 1, so f(n) is polynomially **smaller**.

   This is **Case 1**: the many leaves of the recursion tree do most of the work, so T(n) = Θ(n^(log_b a)) = **Θ(n²)**.

   Check with a recursion tree: level i has 4ⁱ sub-problems of size n/2ⁱ, so the work at level i is 4ⁱ·(n/2ⁱ) = 2ⁱ·n. This grows each level, and the last level (i = log₂ n) has n² leaves. The sum n(1 + 2 + 4 + … + n) ≈ 2n², which is Θ(n²).

   **Why the other options are wrong**

   - **(a) Θ(log₂n)** — far too small; there are n² leaves alone.
   - **(c) Θ(n² log₂n)** — this is the answer for T(n) = 4T(n/2) + **n²** (Case 2), when f(n) matches n^(log_b a).
   - **(d) None of these** — wrong because (b) is correct.

   **Remember for the exam**

   | Recurrence | n^(log_b a) | Case | Answer |
   |---|---|---|---|
   | 4T(n/2) + n | n² | 1 | Θ(n²) |
   | 4T(n/2) + n² | n² | 2 | Θ(n² log n) |
   | 4T(n/2) + n³ | n² | 3 | Θ(n³) |
   | 2T(n/2) + n | n | 2 | Θ(n log n) |
   | 8T(n/2) + n² | n³ | 1 | Θ(n³) |

   </blockquote>
   </details>

12. **Let T(n) be the function defined by T(1) = 1,** *[nipu bhai mcq 147]*  
   $T(n) = T\left(\frac{n}{2}\right) + \sqrt{n}$ for n≥2

   Which of the following statements is true?

   (a) T(n) = O(√n)  
   (b) T(n) = O(n)  
   (c) T(n) = O(log n)  
   (d) None of these

   answer: a — T(n) = O(√n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) T(n) = O(√n).** Here a = 1, b = 2, so n^(log₂1) = n⁰ = 1, which is much smaller than f(n) = √n. Case 3 of the Master theorem gives T(n) = Θ(√n).

   **Why it is right**

   **Master theorem:** T(n) = a·T(n/b) + f(n) with a = 1, b = 2, f(n) = √n = n^0.5.

   - n^(log_b a) = n^0 = 1.
   - f(n) = n^0.5 is bigger than 1 by a power of n (ε = 0.5).
   - Regularity: a·f(n/b) = √(n/2) = (1/√2)·√n ≤ 0.71·√n, and 0.71 < 1. ✓

   So **T(n) = Θ(√n)**, which is O(√n).

   **Unrolling check** (take n = 2ᵏ):

   $T(n) = \sqrt{n} + \sqrt{n/2} + \sqrt{n/4} + \dots + \sqrt{2} + T(1)$

   This is a geometric series with ratio 1/√2 ≈ 0.71. Its sum is at most

   $\sqrt{n} \cdot \frac{1}{1 - 1/\sqrt{2}} \approx 3.41\sqrt{n}$

   which is Θ(√n). The first term dominates because each later term shrinks by a fixed factor.

   **Why the other options are wrong**

   - **(b) T(n) = O(n)** — true as a loose upper bound, but not the tight answer the question wants; (a) is the best bound among the options.
   - **(c) T(n) = O(log n)** — too small; the very first call already costs √n, which grows faster than log n.
   - **(d) None of these** — wrong because (a) is correct.

   **Remember for the exam**

   | Recurrence | Answer |
   |---|---|
   | T(n/2) + 1 | Θ(log n) |
   | T(n/2) + √n | Θ(√n) |
   | T(n/2) + n | Θ(n) |
   | 2T(n/2) + √n | Θ(n) |
   | 2T(n/2) + n | Θ(n log n) |

   </blockquote>
   </details>

13. **Solve $T(n) = 4T\left(\frac{n}{2}\right) + n^2$** *[nipu bhai mcq 147]*  
   (a) Θ(n²)  
   (b) (n²log₂n)  
   (c) Θ(n²log₂n)  
   (d) None of these

   answer: c — Θ(n²log₂n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Θ(n²log₂n).** With a = 4, b = 2, n^(log₂4) = n², which is exactly equal to f(n) = n². This is Case 2 of the Master theorem, so T(n) = Θ(n² log n).

   **Why it is right**

   For T(n) = a·T(n/b) + f(n):

   - a = 4, b = 2 → n^(log_b a) = n^(log₂4) = **n²**.
   - f(n) = n² = Θ(n^(log_b a)).

   When the two match, every level of the recursion tree does the same amount of work, and there are about log₂n levels. That is **Case 2**: T(n) = Θ(n^(log_b a) · log n) = **Θ(n² log n)**.

   Recursion-tree check: level i has 4ⁱ sub-problems of size n/2ⁱ, each costing (n/2ⁱ)². Work at level i = 4ⁱ · n²/4ⁱ = **n²**. With log₂n + 1 levels, the total is n²(log₂n + 1) = Θ(n² log n).

   Note on options: (b) "(n²log₂n)" states the same bound but is missing the Θ symbol (a printing error). Option (c) is the correctly written one, so it is chosen here; if your answer key says (b), it means the same bound.

   **Why the other options are wrong**

   - **(a) Θ(n²)** — misses the log n factor that comes from adding n² at each of the log n levels.
   - **(d) None of these** — wrong because the bound Θ(n² log n) is listed.

   **Remember for the exam**

   | Case | Compare f(n) with n^(log_b a) | Result |
   |---|---|---|
   | 1 | f is polynomially smaller | Θ(n^(log_b a)) |
   | 2 | f is equal (same order) | Θ(n^(log_b a) log n) |
   | 3 | f is polynomially larger (+ regularity) | Θ(f(n)) |

   - Extended Case 2: if f(n) = Θ(n^(log_b a) logᵏ n), then T(n) = Θ(n^(log_b a) log^(k+1) n).
   - Example: 2T(n/2) + n log n → Θ(n log² n).

   </blockquote>
   </details>

14. **Solve $T(n) = 2T\left(\frac{n}{2}\right) + n^3$** *[nipu bhai mcq 148]*  
   (a) Θ(n³)  
   (b) Θ (n³log₂n)  
   (c) Θ(nlogn₂n)  
   (d) None of these

   answer: a — Θ(n³)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Θ(n³).** With a = 2, b = 2, n^(log₂2) = n, and f(n) = n³ is polynomially larger. Case 3 of the Master theorem gives T(n) = Θ(f(n)) = Θ(n³).

   **Why it is right**

   For T(n) = a·T(n/b) + f(n):

   - a = 2, b = 2 → n^(log_b a) = n^(log₂2) = **n**.
   - f(n) = n³ = Ω(n^(1 + ε)) with ε = 2, so f(n) is much **larger**.
   - **Regularity condition:** a·f(n/b) = 2·(n/2)³ = n³/4 ≤ c·n³ with c = 1/4 < 1. ✓

   This is **Case 3**: the work at the root dominates, so T(n) = Θ(n³).

   Recursion-tree view: level i has 2ⁱ sub-problems of size n/2ⁱ, so the work at level i is 2ⁱ·(n/2ⁱ)³ = n³/4ⁱ. The total n³(1 + 1/4 + 1/16 + …) ≤ (4/3)n³, which is Θ(n³).

   **Why the other options are wrong**

   - **(b) Θ(n³log₂n)** — a log factor appears only in Case 2, when every level does equal work. Here the work shrinks by 4 at each level.
   - **(c) Θ(n log₂n)** — this is the answer for 2T(n/2) + **n** (merge sort), not for f(n) = n³.
   - **(d) None of these** — wrong because (a) is correct.

   **Remember for the exam**

   | Recurrence | n^(log_b a) | Case | Answer |
   |---|---|---|---|
   | 2T(n/2) + 1 | n | 1 | Θ(n) |
   | 2T(n/2) + n | n | 2 | Θ(n log n) |
   | 2T(n/2) + n² | n | 3 | Θ(n²) |
   | 2T(n/2) + n³ | n | 3 | Θ(n³) |

   - In Case 3, always check the regularity condition a·f(n/b) ≤ c·f(n) for some c < 1; for polynomial f(n) it always holds.

   </blockquote>
   </details>

15. **Consider the following functions:** *[nipu bhai mcq 148]*  
   $f(n) = 3n^{\sqrt{n}}$

   $g(n) = 2^{\sqrt{n}\log_2 n}$

   h(n)= n!

   Which of the following is true?

   (a) h(n) is O(F(n))  
   (b) h(n) is O(F(n))  
   (c) g(n) is not O(F(n))  
   (d) f(n) is O(g(n))

   answer: d — f(n) is O(g(n))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) f(n) is O(g(n)).** Since $2^{\log_2 n} = n$, we get $g(n) = 2^{\sqrt{n}\log_2 n} = n^{\sqrt{n}}$, so f(n) = 3n^√n = 3·g(n). A constant multiple of g is O(g).

   **Why it is right**

   Simplify g(n) using the rule 2^(a·b) = (2^b)^a:

   $g(n) = 2^{\sqrt{n}\,\log_2 n} = \left(2^{\log_2 n}\right)^{\sqrt{n}} = n^{\sqrt{n}}$

   So f(n) = 3·n^√n = 3·g(n). By definition, f(n) = O(g(n)) if f(n) ≤ c·g(n) for some constant c and large n. Take c = 3 and it holds for every n. (In fact f = Θ(g): they differ only by the constant 3.)

   **Why the other options are wrong**

   - **(a) and (b) "h(n) is O(f(n))"** — false. (These two options were printed the same; in the original GATE CS 2000 question they were "h(n) is O(f(n))" and "h(n) is O(g(n))".) h(n) = n! grows faster than n^√n: by Stirling's formula log(n!) ≈ n log n, while log(n^√n) = √n log n, and n log n is much bigger. So n! is neither O(f) nor O(g).
   - **(c) g(n) is not O(f(n))** — false, because g(n) = f(n)/3 ≤ f(n), so g(n) **is** O(f(n)).

   **Remember for the exam**

   - Useful identities: $2^{\log_2 n} = n$, $a^{\log_b c} = c^{\log_b a}$, $n^{\log n} = 2^{(\log n)^2}$.
   - Constant factors never change the order: 3g(n) = Θ(g(n)).
   - Stirling: n! ≈ √(2πn)·(n/e)ⁿ, so log(n!) = Θ(n log n).
   - Growth order: n^√n < 2ⁿ < n! < nⁿ.

   </blockquote>
   </details>

16. **f(n) = 3n² + 4n+ 2 which will be the exact value for f(n)?** *[nipu bhai mcq 148]*  
   (a) θ(n²)  
   (b) O(n)  
   (c) O(n³)  
   (d) O(n4)

   answer: a — θ(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) θ(n²).** In 3n² + 4n + 2 the highest-power term n² decides the growth, and the function is bounded above **and** below by constant multiples of n², so the exact (tight) bound is Θ(n²).

   **Why it is right**

   *Big Theta (Θ)* gives a **tight** bound: f(n) = Θ(g(n)) if there are positive constants c₁, c₂ and n₀ such that

   $c_1 \cdot g(n) \le f(n) \le c_2 \cdot g(n)$ for all n ≥ n₀.

   For f(n) = 3n² + 4n + 2 and g(n) = n²:

   - Lower bound: 3n² ≤ 3n² + 4n + 2 for all n ≥ 1, so c₁ = 3.
   - Upper bound: 3n² + 4n + 2 ≤ 3n² + 4n² + 2n² = 9n² for n ≥ 1, so c₂ = 9.

   Both hold, so f(n) = Θ(n²). The question asks for the "exact" value, and Θ is the exact (tight) notation.

   **Why the other options are wrong**

   - **(b) O(n)** — false; n² grows faster than any c·n, so f(n) is not bounded above by n.
   - **(c) O(n³)** — true but **not exact**; it is a loose upper bound.
   - **(d) O(n⁴)** — also true but even looser; not exact.

   **Remember for the exam**

   - For a polynomial of degree k with positive leading coefficient: f(n) = Θ(nᵏ).
   - Drop constants and lower-order terms: 5n³ + 100n² + 7 = Θ(n³).
   - Θ(g) means both O(g) and Ω(g) hold.
   - f(n) = 3n² + 4n + 2 is O(n²), O(n³), Ω(n²), Ω(n), Θ(n²) — but not Θ(n³) and not O(n).

   </blockquote>
   </details>

17. **Consider the following two functions:** *[nipu bhai mcq 148]*  
   $$g_1(n) = \begin{cases} n^3 & \text{for } 0 \le n \le 10{,}000 \\ n^2 & \text{for } n \ge 10{,}000 \end{cases}$$

   $$g_2(n) = \begin{cases} n & \text{for } 0 \le n \le 100 \\ n^3 & \text{for } n > 100 \end{cases}$$

   Which of the following is true?

   (a) g₁(n) is O(g₂ (n))  
   (b) g₁(n) is O(n³)  
   (c) g₂(n) is O(g₁ (n))  
   (d) g₂(n) is O(n)

   answer: a — g₁(n) is O(g₂ (n))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) g₁(n) is O(g₂(n)).** For large n, g₁(n) = n² and g₂(n) = n³, and n² ≤ n³, so g₁ is O(g₂). Note that option (b), g₁(n) is O(n³), is also true; the official GATE CS 1994 key marks both (a) and (b).

   **Why it is right**

   Big O only cares about behaviour for large n (all n ≥ some n₀). The pieces for small n are a finite range and can be ignored:

   - For n ≥ 10,000: g₁(n) = **n²**.
   - For n > 100: g₂(n) = **n³**.

   Take n₀ = 10,000. Then g₁(n) = n² ≤ n³ = g₂(n), so with c = 1, g₁(n) = O(g₂(n)). It does not matter that g₁ is larger than g₂ for 100 < n < 10,000 — that range is finite.

   **Why the other options are wrong (or not chosen)**

   - **(b) g₁(n) is O(n³)** — actually **also true**: g₁(n) ≤ n³ for every n ≥ 0. This was a multiple-correct question in GATE CS 1994 (answer: a and b). In a single-answer exam, (a) is the expected answer.
   - **(c) g₂(n) is O(g₁(n))** — false: n³ ≤ c·n² would need n ≤ c, which fails for large n.
   - **(d) g₂(n) is O(n)** — false: n³ grows much faster than n.

   **Remember for the exam**

   - Asymptotic notation ignores any finite initial range of n; only the "eventual" definition matters.
   - f = O(g) needs f(n) ≤ c·g(n) for all n ≥ n₀, for **some** c > 0 and n₀.
   - A function can be O of many functions: n² is O(n²), O(n³), O(2ⁿ).
   - If f = O(g) and g is not O(f), then f grows strictly slower: f = o(g).

   </blockquote>
   </details>

18. **Which one of the following is true?** *[nipu bhai mcq 149]*  
   1. a.n = O(n²) (small oh) a≥0

   2. a.n²=O(n²) (big oh) a > 0

   3. a.n²≠ O(n²) (small oh) a > 0

   (a) Only 1 and 2 are correct  
   (b) Only 1 is correct  
   (c) 1 and 3 are correct only  
   (d) All are correct

   answer: d — All are correct  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All are correct.** a·n grows strictly slower than n² (so it is little-o of n²), a·n² is within a constant of n² (so it is Big-O but **not** little-o of n²). All three statements are true.

   **Why it is right**

   - **Big O (O):** f(n) = O(g(n)) if f(n) ≤ c·g(n) for **some** constant c > 0 and all large n. It allows equal growth.
   - **Little o (o):** f(n) = o(g(n)) if f(n) < c·g(n) for **every** c > 0 and large n. Equivalent limit test: f(n)/g(n) → 0. It means f grows **strictly** slower than g.

   Check each statement:

   - **Statement 1: a·n = o(n²), a ≥ 0** — (a·n)/n² = a/n → 0 as n → ∞. True (also for a = 0).
   - **Statement 2: a·n² = O(n²), a > 0** — a·n² ≤ c·n² with c = a. True.
   - **Statement 3: a·n² ≠ o(n²), a > 0** — (a·n²)/n² = a, which stays a constant and does not go to 0. So a·n² is **not** o(n²). True.

   **Why the other options are wrong**

   - **(a) Only 1 and 2**, **(b) Only 1**, **(c) 1 and 3** — each leaves out at least one statement that is true.

   **Remember for the exam**

   | If lim f(n)/g(n) is… | Then |
   |---|---|
   | 0 | f = o(g) and f = O(g) |
   | a constant c > 0 | f = Θ(g), so O and Ω, but not o or ω |
   | ∞ | f = ω(g) and f = Ω(g) |

   - Little o is like "<", Big O is like "≤", Θ is like "=", Ω is like "≥", little ω is like ">".
   - f = o(g) always implies f = O(g), but not the other way round.
   - No function is o of itself: f(n) ≠ o(f(n)).

   </blockquote>
   </details>

19. **1. $\frac{1}{2}n^2 = \omega(n)$, 2. $\frac{1}{2}n^2 = \omega(n^2)$** *[nipu bhai mcq 149]*  
   Which of the following is true?

   (a) 1 is correct  
   (b) 2 is correct  
   (c) 1 and 2 both are correct  
   (d) None of these

   answer: a — 1 is correct  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1 is correct.** n²/2 grows strictly faster than n, so it is ω(n). But n²/2 grows at the same rate as n² (the ratio is 1/2), so it is **not** ω(n²).

   **Why it is right**

   *Little omega (ω)* is a **strict** lower bound: f(n) = ω(g(n)) if, for **every** constant c > 0, f(n) > c·g(n) for all large n. The easy limit test is:

   $f(n) = \omega(g(n)) \iff \lim_{n \to \infty} \frac{f(n)}{g(n)} = \infty$

   - **Statement 1:** $\frac{n^2/2}{n} = \frac{n}{2} \to \infty$. So $\frac{1}{2}n^2 = \omega(n)$. **True.**
   - **Statement 2:** $\frac{n^2/2}{n^2} = \frac{1}{2}$, a constant, not ∞. So $\frac{1}{2}n^2$ is **not** ω(n²). **False.** (It is Ω(n²) and Θ(n²), but those allow equal growth; ω does not.)

   **Why the other options are wrong**

   - **(b) 2 is correct** — statement 2 is false, as shown above.
   - **(c) 1 and 2 both are correct** — fails because statement 2 is false.
   - **(d) None of these** — wrong because statement 1 is true.

   **Remember for the exam**

   | Notation | Meaning | Limit of f/g |
   |---|---|---|
   | f = o(g) | f grows strictly slower | 0 |
   | f = O(g) | f grows no faster | finite |
   | f = Θ(g) | same growth | constant > 0 |
   | f = Ω(g) | f grows no slower | > 0 (or ∞) |
   | f = ω(g) | f grows strictly faster | ∞ |

   - f = ω(g) if and only if g = o(f).
   - No function is ω of itself: f(n) ≠ ω(f(n)).

   </blockquote>
   </details>

20. **f(n) = O(g(n)) If and only if** *[nipu bhai mcq 149]*  
   (a) g(n) = O(f(n))  
   (b) g(n) = ω(f(n))  
   (c) g(n) = Ω(f(n))  
   (d) None of these

   answer: c — g(n) = Ω(f(n))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) g(n) = Ω(f(n)).** Big O and Big Omega are mirror images: "f grows no faster than g" means exactly the same as "g grows no slower than f".

   **Why it is right**

   - f(n) = O(g(n)) means: there are constants c > 0 and n₀ with **f(n) ≤ c·g(n)** for all n ≥ n₀.
   - g(n) = Ω(f(n)) means: there are constants c' > 0 and n₀ with **g(n) ≥ c'·f(n)** for all n ≥ n₀.

   Divide the first inequality by c: g(n) ≥ (1/c)·f(n). That is exactly the second one with c' = 1/c. The steps also work backwards, so the two statements are equivalent — this is the **transpose symmetry** property:

   $f(n) = O(g(n)) \iff g(n) = \Omega(f(n))$

   Example: n = O(n²), and n² = Ω(n).

   **Why the other options are wrong**

   - **(a) g(n) = O(f(n))** — not implied. n = O(n²), but n² is not O(n).
   - **(b) g(n) = ω(f(n))** — too strong. ω means strictly faster growth. If f = g = n, then f = O(g) but g is not ω(f).
   - **(d) None of these** — wrong because (c) is correct.

   **Remember for the exam**

   | Property | Statement |
   |---|---|
   | Transpose symmetry | f = O(g) ⟺ g = Ω(f) |
   | Transpose symmetry (strict) | f = o(g) ⟺ g = ω(f) |
   | Symmetry (Θ only) | f = Θ(g) ⟺ g = Θ(f) |
   | Reflexivity | f = O(f), f = Ω(f), f = Θ(f) |
   | Transitivity | f = O(g), g = O(h) ⟹ f = O(h) |

   - Little o and little ω are **not** reflexive: f ≠ o(f).

   </blockquote>
   </details>

21. **Let T(n) be the function defined by T(1)= 1, $T(n) = 2T\left(\left\lfloor\frac{n}{2}\right\rfloor\right) + \sqrt{n}$ for n≥2. Which of the following statements is true?** *[nipu bhai mcq 158]*  
   (a) T(n) = O(√n)  
   (b) T(n) = O(n)  
   (c) T(n) = O(log n)  
   (d) None of these

   answer: b — T(n) = O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) T(n) = O(n).** With a = 2, b = 2, n^(log₂2) = n is polynomially larger than f(n) = √n, so Case 1 of the Master theorem gives T(n) = Θ(n), which is O(n).

   **Why it is right**

   For T(n) = a·T(n/b) + f(n):

   - a = 2, b = 2 → n^(log_b a) = **n**.
   - f(n) = √n = n^0.5 = O(n^(1 − ε)) with ε = 0.5, so f(n) is polynomially **smaller**.

   This is **Case 1**: the leaves of the recursion tree dominate, so T(n) = Θ(n^(log_b a)) = **Θ(n)**. The floor ⌊n/2⌋ does not change the asymptotic answer.

   Recursion-tree check: level i has 2ⁱ calls, each costing √(n/2ⁱ). Work at level i = 2ⁱ·√(n/2ⁱ) = √n·(√2)ⁱ. This grows level by level; the last level (i = log₂n) has n leaves costing T(1) = 1 each. The geometric sum is about √n·√n·(constant) = Θ(n).

   **Why the other options are wrong**

   - **(a) T(n) = O(√n)** — that is the answer for T(n) = T(n/2) + √n, which has only **one** recursive call. With two calls, the n leaves alone cost n.
   - **(c) T(n) = O(log n)** — far too small.
   - **(d) None of these** — wrong because (b) is correct.

   **Remember for the exam**

   | Recurrence | Case | Answer |
   |---|---|---|
   | 2T(n/2) + 1 | 1 | Θ(n) |
   | 2T(n/2) + √n | 1 | Θ(n) |
   | 2T(n/2) + log n | 1 | Θ(n) |
   | 2T(n/2) + n | 2 | Θ(n log n) |
   | T(n/2) + √n | 3 | Θ(√n) |

   - This exact question appeared in GATE IT 2005 and UGC NET Dec 2012 with answer O(n).

   </blockquote>
   </details>

22. **Consider the polynominal p(x) = a₀ + a₁x+a₂x²+a₃x³, where aᵢ≠ 0, ∀ᵢ. The minimum number of multiplications needed to evaluate p on an input x is** *[nipu bhai mcq 163]*  
   (a) 3  
   (b) 4  
   (c) 6  
   (d) 9

   answer: a — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3.** Using *Horner's rule*, p(x) = a₀ + x(a₁ + x(a₂ + x·a₃)), which needs only 3 multiplications (and 3 additions).

   **Why it is right**

   **Horner's rule** (Horner's method) evaluates a polynomial by repeatedly factoring out x, so that powers of x are never computed separately:

   $p(x) = a_0 + a_1x + a_2x^2 + a_3x^3 = a_0 + x\,(a_1 + x\,(a_2 + x \cdot a_3))$

   Evaluate from the inside out:

   - Step 1: t = a₃ · x — 1st multiplication
   - Step 2: t = (a₂ + t) · x — 2nd multiplication
   - Step 3: t = (a₁ + t) · x — 3rd multiplication
   - Step 4: p = a₀ + t — only an addition

   Total: **3 multiplications** and 3 additions. Because all aᵢ ≠ 0, no term can be skipped, and Horner's rule is known to be optimal for evaluating a general polynomial.

   **Why the other options are wrong**

   - **(b) 4** — more than needed. Even reusing powers (x², then x³ = x²·x, then a₁x, a₂x², a₃x³) costs 5; Horner's rule needs only 3.
   - **(c) 6** — this is the fully naive count: a₁·x (1) + a₂·x·x (2) + a₃·x·x·x (3) = 6.
   - **(d) 9** — no reasonable method needs this many.

   **Remember for the exam**

   | Method for a degree-n polynomial | Multiplications | Additions |
   |---|---|---|
   | Naive (each power from scratch) | n(n+1)/2 | n |
   | Reuse previous power | 2n − 1 | n |
   | Horner's rule | n | n |

   - Horner's rule runs in O(n) time with O(1) extra space.
   - This question appeared in GATE CS 2006 (answer 3).

   </blockquote>
   </details>

23. **Consider the following recurrence:** *[nipu bhai mcq 169]*  
   T(n) = 2T (√n)+1,T(1)=1

   Which one of the following is true?

   (a) T(n) Θ(log log n)  
   (b) T(n) = Θ(log n)  
   (c) T(n)=Θ(√n)  
   (d) T(n) = Θ(n)

   answer: b — T(n) = Θ(log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) T(n) = Θ(log n).** Change the variable with $n = 2^m$. The recurrence then becomes the simple form $S(m) = 2S(m/2) + 1$, which solves to $\Theta(m)$, and $m = \log n$.

   A square root inside a recurrence is hard to handle directly. The trick is a **change of variable**: replace $n$ by a power of 2 so that the square root turns into a halving.

   Step 1: Let $n = 2^m$, so $m = \log_2 n$ and $\sqrt{n} = 2^{m/2}$.

   Step 2: The recurrence becomes $T(2^m) = 2T(2^{m/2}) + 1$.

   Step 3: Call $S(m) = T(2^m)$. Then $S(m) = 2S(m/2) + 1$.

   Step 4: Use the Master theorem on $S$: $a = 2$, $b = 2$, so $m^{\log_2 2} = m$. The extra work $f(m) = 1$ is much smaller than $m$ (Case 1), so $S(m) = \Theta(m)$.

   Step 5: Put $m$ back: $T(n) = \Theta(\log n)$.

   **Why the other options are wrong:**

   - (a) Θ(log log n) is the answer for $T(n) = T(\sqrt{n}) + 1$ (one recursive call, not two).
   - (c) Θ(√n) and (d) Θ(n) are far too large; the input shrinks to its square root at every level, so there are very few levels.

   **Remember for the exam:**

   | Recurrence | Substitute $n = 2^m$ | Answer |
   |---|---|---|
   | $T(n) = T(\sqrt{n}) + 1$ | $S(m) = S(m/2) + 1$ | Θ(log log n) |
   | $T(n) = 2T(\sqrt{n}) + 1$ | $S(m) = 2S(m/2) + 1$ | Θ(log n) |
   | $T(n) = 2T(\sqrt{n}) + \log n$ | $S(m) = 2S(m/2) + m$ | Θ(log n · log log n) |

   </blockquote>
   </details>

24. **The time complexity of the following C function is (assume n > 0)** *[nipu bhai mcq 170]*  
   ```c
   int recursive (int n)
   {
       if (n == 1) return (1);
       else
       return (recursive (n – 1)+ recursive (n – 1));
   }
   ```

   (a) O(n)  
   (b) O(n logn)  
   (c) O(n$^2$)  
   (d) O(2$^n$)

   answer: d — O(2$^n$)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) O(2ⁿ).** Every call with value n makes **two** calls with value n − 1, so the number of calls doubles at each level of recursion.

   Write the running time as a recurrence (an equation that defines T(n) using smaller inputs). Each call does a constant amount of its own work, call it c, plus two calls on n − 1:

   $T(n) = 2T(n-1) + c$, with $T(1) = c$.

   Expand it:

   - $T(n) = 2T(n-1) + c$
   - $= 4T(n-2) + 2c + c$
   - $= 2^{k}T(n-k) + c(2^{k-1} + \dots + 2 + 1)$

   When $k = n - 1$ we reach $T(1)$, so $T(n) \approx 2^{n-1}c + 2^{n-1}c = O(2^n)$. Picture the recursion tree: level 0 has 1 call, level 1 has 2 calls, level 2 has 4 calls, and so on for about n levels. The total is $1 + 2 + 4 + \dots + 2^{n-1} = 2^n - 1$ calls.

   This question is GATE CS 2004, and the official answer is O(2ⁿ).

   **Why the other options are wrong:**

   - (a) O(n) would be right only if the function called itself **once**, e.g. `return 2 * recursive(n - 1);`.
   - (b) O(n log n) and (c) O(n²) do not match any doubling pattern; the call count doubles every level.

   **Remember for the exam:**

   | Recurrence | Typical code | Complexity |
   |---|---|---|
   | $T(n) = T(n-1) + c$ | one call on n − 1 (factorial) | O(n) |
   | $T(n) = 2T(n-1) + c$ | two calls on n − 1 (this question, Tower of Hanoi) | O(2ⁿ) |
   | $T(n) = T(n-1) + T(n-2) + c$ | naive Fibonacci | O(2ⁿ), tight ≈ O(1.618ⁿ) |
   | $T(n) = T(n-1) + n$ | selection-sort style | O(n²) |

   </blockquote>
   </details>

25. **Consider the following algorithm for calculating the nth Fibonacci number: function fib(n): if n <= 1 return n else return fib(n-1) + fib(n-2). What is the time complexity of this algorithm?** *[nipu bhai mcq 174]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n$^2$)  
   (d) O(2$^n$)

   answer: d — O(2$^n$)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) O(2ⁿ).** The naive recursive `fib` calls itself twice for every n > 1, and it solves the same smaller problems again and again, so the number of calls grows exponentially.

   The running time follows the recurrence $T(n) = T(n-1) + T(n-2) + O(1)$. Each call branches into two more calls, so the recursion tree has about n levels and roughly doubles in width at each level. A simple upper bound is therefore $O(2^n)$.

   The bound can be made tighter. Solving the characteristic equation $x^2 = x + 1$ gives $x = \frac{1+\sqrt{5}}{2} \approx 1.618$ (the **golden ratio**). So the exact growth is about $\Theta(1.618^n)$. Among the given options, O(2ⁿ) is the correct choice because 1.618ⁿ is also bounded above by 2ⁿ.

   Why is it so slow? To get `fib(5)` it computes `fib(3)` twice, `fib(2)` three times, and so on. This repeated work is called **overlapping subproblems**.

   **Why the other options are wrong:**

   - (a) O(n) is the time of the **iterative** or **memoized** (dynamic programming) version, not this naive one.
   - (b) O(log n) is the time of the matrix-exponentiation method.
   - (c) O(n²) does not match the branching recursion at all.

   **Remember for the exam:**

   | Method for Fibonacci | Time | Extra space |
   |---|---|---|
   | Naive recursion | O(2ⁿ) (tight ≈ 1.618ⁿ) | O(n) stack |
   | Memoization (top-down DP) | O(n) | O(n) |
   | Tabulation (bottom-up DP) | O(n) | O(n), or O(1) with two variables |
   | Matrix exponentiation | O(log n) | O(log n) or O(1) |

   </blockquote>
   </details>

26. **In Big O notation, what does O(log n) typically represent?** *[nipu bhai mcq 174]*  
   (a) The time complexity of binary search  
   (b) The time complexity of linear search  
   (c) The space complexity of sorting algorithms  
   (d) The space complexity of hashing

   answer: a — The time complexity of binary search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The time complexity of binary search.** Binary search cuts the search range in half at every step, so it needs only about $\log_2 n$ steps.

   **O(log n)** (logarithmic time) means the work grows very slowly as the input grows. It usually appears when an algorithm throws away a constant fraction of the input at each step. Binary search on a **sorted** array is the classic example: compare the target with the middle element, then keep only the left half or the right half. After k steps only $n/2^k$ elements remain, and this reaches 1 when $k = \log_2 n$. For 1,000,000 elements that is only about 20 comparisons.

   **Why the other options are wrong:**

   - (b) Linear search checks elements one by one, so it is O(n).
   - (c) Sorting algorithms need different space: merge sort O(n), heap sort O(1), quick sort O(log n) on average for the stack. "Sorting" in general is not O(log n) space.
   - (d) A hash table stores every key, so its space is O(n).

   **Remember for the exam:**

   | Complexity | Name | Example |
   |---|---|---|
   | O(1) | constant | array access by index, hash lookup (average) |
   | O(log n) | logarithmic | binary search, search in a balanced BST |
   | O(n) | linear | linear search, finding max |
   | O(n log n) | linearithmic | merge sort, heap sort |
   | O(n²) | quadratic | bubble, insertion, selection sort |
   | O(2ⁿ) | exponential | naive recursive Fibonacci |

   </blockquote>
   </details>

27. **The time complexity of f(n) = 3n² + 10n + 5 is** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³)  
   (b) Θ(n²)  
   (c) Θ(10n)  
   (d) Θ(n)

   answer: b — Θ(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Θ(n²).** In a polynomial, the term with the highest power decides the growth, and constant multipliers are ignored.

   **Big-Theta (Θ)** gives a *tight bound*: the function grows at the same rate as the bound, both from above and from below. For $f(n) = 3n^2 + 10n + 5$:

   - When n is large, $3n^2$ is much bigger than $10n$ and $5$. For n = 1000: $3n^2 = 3{,}000{,}000$, while $10n = 10{,}000$.
   - So drop the lower-order terms ($10n + 5$) and the constant factor (3). What remains is $n^2$.
   - Formally, for $n \ge 1$: $3n^2 \le f(n) \le 18n^2$, so $f(n) = \Theta(n^2)$.

   **Why the other options are wrong:**

   - (a) Θ(n³) grows faster than f(n); n³ is an upper bound (O), but not a tight one.
   - (c) Θ(10n) is just Θ(n), and (d) Θ(n) is too small; f(n) grows faster than any linear function.

   **Remember for the exam:**

   - Rule 1: Keep only the dominant (fastest-growing) term.
   - Rule 2: Drop constant multipliers: $5n^2 \rightarrow n^2$.
   - A polynomial of degree k is always Θ(nᵏ).
   - Growth order: $1 < \log n < \sqrt{n} < n < n\log n < n^2 < n^3 < 2^n < n!$
   - O = upper bound, Ω = lower bound, Θ = both (tight).

   </blockquote>
   </details>

28. **The time complexity of: for (i = 1; i \< n; i \*= 2) { ... } is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(√n)  
   (c) O(log n)  
   (d) O(n log n)

   answer: c — O(log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(log n).** The loop variable doubles every time (`i *= 2`), so it reaches n after only about $\log_2 n$ iterations.

   Trace the values of `i`: 1, 2, 4, 8, 16, ... After k iterations, $i = 2^k$. The loop stops when $2^k \ge n$, which means $k = \log_2 n$. For n = 1024 the body runs only 10 times.

   A good rule: when the loop variable is **multiplied or divided** by a constant each time, the loop is logarithmic. When it is **increased or decreased** by a constant, the loop is linear.

   **Why the other options are wrong:**

   - (a) O(n) would need `i++` (adding 1 each time).
   - (b) O(√n) appears for loops like `for (i = 1; i * i <= n; i++)`.
   - (d) O(n log n) needs an extra outer loop that runs n times around this one.

   **Remember for the exam:**

   | Loop update | Iterations |
   |---|---|
   | `i++` or `i += c` | O(n) |
   | `i *= 2` or `i /= 2` | O(log n) |
   | `i *= k` | O(logₖ n) |
   | `i * i <= n` with `i++` | O(√n) |
   | `i = i * i` (starting at 2) | O(log log n) |

   </blockquote>
   </details>

29. **The time complexity of: for (i = 1; i \<= n; i++) for (j = 1; j \<= n; j += i) { ... } is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n log n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n)

   answer: a — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(n log n).** For a fixed `i`, the inner loop jumps in steps of `i`, so it runs about $n/i$ times. Adding this over all i gives $n(1 + \frac{1}{2} + \dots + \frac{1}{n})$, and that sum is about $n \ln n$.

   Count the inner-loop runs for each value of `i`:

   - i = 1: j = 1, 2, 3, ..., n → n times
   - i = 2: j = 1, 3, 5, ... → n/2 times
   - i = 3: → n/3 times
   - ...
   - i = n: → 1 time

   Total $= n + \frac{n}{2} + \frac{n}{3} + \dots + \frac{n}{n} = n \cdot H_n$.

   $H_n = 1 + \frac{1}{2} + \dots + \frac{1}{n}$ is called the **harmonic series**, and it grows like $\ln n$. So the total work is $O(n \log n)$.

   **Why the other options are wrong:**

   - (b) O(log n) ignores that the outer loop alone already runs n times.
   - (c) O(n²) would be true only if the inner loop always ran n times (`j++`). Here the step grows with i, so later rounds are short.
   - (d) O(n) is too small; the harmonic sum adds an extra log n factor.

   **Remember for the exam:**

   - $1 + 2 + \dots + n = n(n+1)/2 = O(n^2)$ (arithmetic series)
   - $1 + 2 + 4 + \dots + n = O(n)$ (geometric series)
   - $1 + \frac{1}{2} + \frac{1}{3} + \dots + \frac{1}{n} = O(\log n)$ (harmonic series)
   - The same harmonic pattern explains why the Sieve of Eratosthenes is fast: it is $O(n \log\log n)$ because it only loops over primes.

   </blockquote>
   </details>

30. **Solve T(n) = 2T(n/2) + n².** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n² log n)  
   (d) Θ(n log n)

   answer: a — Θ(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Θ(n²).** Here $n^{\log_2 2} = n$, and the extra work $f(n) = n^2$ is polynomially larger than that, so Case 3 of the Master theorem applies and the answer is $\Theta(f(n)) = \Theta(n^2)$.

   The **Master theorem** solves divide-and-conquer recurrences of the form $T(n) = aT(n/b) + f(n)$. Here *a* is the number of subproblems, *n/b* is the size of each, and *f(n)* is the work done outside the recursive calls.

   Step 1: $a = 2$, $b = 2$, $f(n) = n^2$.

   Step 2: $n^{\log_b a} = n^{\log_2 2} = n^1 = n$.

   Step 3: Compare: $n^2$ is bigger than $n$ by a factor of $n^1$ (polynomially bigger). That is Case 3.

   Step 4: Check the regularity condition: $a f(n/b) = 2(n/2)^2 = n^2/2 \le \frac{1}{2} n^2$. It holds with $c = 1/2 < 1$.

   Step 5: $T(n) = \Theta(n^2)$.

   Intuition: the top level of the recursion tree does $n^2$ work, the next level $n^2/2$, then $n^2/4$, and so on. This is a decreasing geometric series, so the root's work dominates.

   **Why the other options are wrong:**

   - (b) Θ(n³) is too large; nothing in the recurrence produces a cube.
   - (c) Θ(n² log n) would need Case 2 (f(n) equal to $n^{\log_b a}$), which is not the case here.
   - (d) Θ(n log n) is the answer for $T(n) = 2T(n/2) + n$ (merge sort).

   **Remember for the exam — Master theorem** for $T(n) = aT(n/b) + f(n)$ with $a \ge 1$, $b > 1$. First compute $n^{\log_b a}$ and compare it with $f(n)$:

   | Case | Condition | Answer |
   |---|---|---|
   | 1 | $f(n)$ is polynomially **smaller** than $n^{\log_b a}$ | $\Theta(n^{\log_b a})$ |
   | 2 | $f(n) = \Theta(n^{\log_b a} \log^k n)$, $k \ge 0$ | $\Theta(n^{\log_b a} \log^{k+1} n)$ |
   | 3 | $f(n)$ is polynomially **larger**, and $a f(n/b) \le c f(n)$ for some $c < 1$ | $\Theta(f(n))$ |

   Common examples: binary search $T(n) = T(n/2) + 1 \rightarrow \Theta(\log n)$; merge sort $T(n) = 2T(n/2) + n \rightarrow \Theta(n\log n)$; Strassen $T(n) = 7T(n/2) + n^2 \rightarrow \Theta(n^{2.81})$; Karatsuba $T(n) = 3T(n/2) + n \rightarrow \Theta(n^{1.58})$.

   </blockquote>
   </details>

31. **Solve T(n) = 4T(n/2) + n log n.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³)  
   (b) Θ(n² log n)  
   (c) Θ(n²)  
   (d) Θ(n log n)

   answer: c — Θ(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Θ(n²).** Here $n^{\log_2 4} = n^2$, and the extra work $f(n) = n\log n$ is polynomially smaller than $n^2$, so Case 1 of the Master theorem gives $\Theta(n^2)$.

   Step 1: $a = 4$ subproblems, each of size $n/b$ with $b = 2$, and $f(n) = n\log n$.

   Step 2: $n^{\log_b a} = n^{\log_2 4} = n^2$.

   Step 3: Compare: $n\log n$ grows slower than $n^{2-\epsilon}$ for, say, $\epsilon = 0.5$ (because $n \log n < n^{1.5}$ for large n). So $f(n)$ is polynomially smaller. That is Case 1.

   Step 4: $T(n) = \Theta(n^{\log_b a}) = \Theta(n^2)$.

   Intuition: the recursion tree has $4^{\log_2 n} = n^2$ leaves. The leaves do most of the work; the extra $n\log n$ at each node is too small to matter.

   **Why the other options are wrong:**

   - (a) Θ(n³) is too large.
   - (b) Θ(n² log n) is Case 2, which needs $f(n) = \Theta(n^2)$; here $f(n)$ is much smaller.
   - (d) Θ(n log n) is just $f(n)$; Case 3 would need $f(n)$ to be larger than $n^2$.

   **Remember for the exam — Master theorem** for $T(n) = aT(n/b) + f(n)$ with $a \ge 1$, $b > 1$. First compute $n^{\log_b a}$ and compare it with $f(n)$:

   | Case | Condition | Answer |
   |---|---|---|
   | 1 | $f(n)$ is polynomially **smaller** than $n^{\log_b a}$ | $\Theta(n^{\log_b a})$ |
   | 2 | $f(n) = \Theta(n^{\log_b a} \log^k n)$, $k \ge 0$ | $\Theta(n^{\log_b a} \log^{k+1} n)$ |
   | 3 | $f(n)$ is polynomially **larger**, and $a f(n/b) \le c f(n)$ for some $c < 1$ | $\Theta(f(n))$ |

   Common examples: binary search $T(n) = T(n/2) + 1 \rightarrow \Theta(\log n)$; merge sort $T(n) = 2T(n/2) + n \rightarrow \Theta(n\log n)$; Strassen $T(n) = 7T(n/2) + n^2 \rightarrow \Theta(n^{2.81})$; Karatsuba $T(n) = 3T(n/2) + n \rightarrow \Theta(n^{1.58})$.

   </blockquote>
   </details>

32. **Solve T(n) = 9T(n/3) + n^2.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n log n)  
   (c) Θ(n² log n)  
   (d) Θ(n³)

   answer: c — Θ(n² log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Θ(n² log n).** Here $n^{\log_3 9} = n^2$, which is exactly the same as $f(n) = n^2$. That is Case 2 of the Master theorem, so we multiply by one extra $\log n$.

   Step 1: $a = 9$, $b = 3$, $f(n) = n^2$.

   Step 2: $n^{\log_b a} = n^{\log_3 9} = n^2$ (because $3^2 = 9$).

   Step 3: Compare: $f(n) = \Theta(n^2)$ is the same order as $n^{\log_b a}$. That is Case 2 with $k = 0$.

   Step 4: $T(n) = \Theta(n^{2} \log n)$.

   Intuition: in the recursion tree each level does the same total work, $n^2$. Level 0: one node with $n^2$. Level 1: 9 nodes, each $(n/3)^2 = n^2/9$, total $n^2$. There are $\log_3 n$ levels, so the total is $n^2 \log n$.

   **Why the other options are wrong:**

   - (a) Θ(n²) forgets the $\log n$ factor that comes from equal work on every level.
   - (b) Θ(n log n) is the merge-sort answer and is too small here.
   - (d) Θ(n³) is too large; no level does more than $n^2$ work.

   **Remember for the exam — Master theorem** for $T(n) = aT(n/b) + f(n)$ with $a \ge 1$, $b > 1$. First compute $n^{\log_b a}$ and compare it with $f(n)$:

   | Case | Condition | Answer |
   |---|---|---|
   | 1 | $f(n)$ is polynomially **smaller** than $n^{\log_b a}$ | $\Theta(n^{\log_b a})$ |
   | 2 | $f(n) = \Theta(n^{\log_b a} \log^k n)$, $k \ge 0$ | $\Theta(n^{\log_b a} \log^{k+1} n)$ |
   | 3 | $f(n)$ is polynomially **larger**, and $a f(n/b) \le c f(n)$ for some $c < 1$ | $\Theta(f(n))$ |

   Common examples: binary search $T(n) = T(n/2) + 1 \rightarrow \Theta(\log n)$; merge sort $T(n) = 2T(n/2) + n \rightarrow \Theta(n\log n)$; Strassen $T(n) = 7T(n/2) + n^2 \rightarrow \Theta(n^{2.81})$; Karatsuba $T(n) = 3T(n/2) + n \rightarrow \Theta(n^{1.58})$.

   </blockquote>
   </details>

33. **Solve T(n) = 3T(n/2) + n³.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³ log n)  
   (b) Θ(n²)  
   (c) Θ(n^1.58)  
   (d) Θ(n³)

   answer: d — Θ(n³)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Θ(n³).** Here $n^{\log_2 3} \approx n^{1.58}$, and $f(n) = n^3$ is polynomially larger, so Case 3 of the Master theorem gives $\Theta(f(n)) = \Theta(n^3)$.

   Step 1: $a = 3$, $b = 2$, $f(n) = n^3$.

   Step 2: $n^{\log_b a} = n^{\log_2 3} \approx n^{1.585}$.

   Step 3: Compare: $n^3$ is bigger than $n^{1.585}$ by a polynomial factor (about $n^{1.4}$). That is Case 3.

   Step 4: Regularity check: $a f(n/b) = 3(n/2)^3 = \frac{3}{8}n^3 \le c\,n^3$ with $c = 3/8 < 1$. It holds.

   Step 5: $T(n) = \Theta(n^3)$.

   Intuition: the root does $n^3$ work and each lower level does only $3/8$ of the level above, so the root dominates.

   **Why the other options are wrong:**

   - (a) Θ(n³ log n) would need Case 2 (equal work on every level), which is not the case.
   - (b) Θ(n²) is smaller than the root's own $n^3$ work, so it cannot be right.
   - (c) Θ(n^1.58) is $n^{\log_2 3}$; it would be the answer only if $f(n)$ were smaller (Case 1), e.g. Karatsuba's $3T(n/2) + n$.

   **Remember for the exam — Master theorem** for $T(n) = aT(n/b) + f(n)$ with $a \ge 1$, $b > 1$. First compute $n^{\log_b a}$ and compare it with $f(n)$:

   | Case | Condition | Answer |
   |---|---|---|
   | 1 | $f(n)$ is polynomially **smaller** than $n^{\log_b a}$ | $\Theta(n^{\log_b a})$ |
   | 2 | $f(n) = \Theta(n^{\log_b a} \log^k n)$, $k \ge 0$ | $\Theta(n^{\log_b a} \log^{k+1} n)$ |
   | 3 | $f(n)$ is polynomially **larger**, and $a f(n/b) \le c f(n)$ for some $c < 1$ | $\Theta(f(n))$ |

   Common examples: binary search $T(n) = T(n/2) + 1 \rightarrow \Theta(\log n)$; merge sort $T(n) = 2T(n/2) + n \rightarrow \Theta(n\log n)$; Strassen $T(n) = 7T(n/2) + n^2 \rightarrow \Theta(n^{2.81})$; Karatsuba $T(n) = 3T(n/2) + n \rightarrow \Theta(n^{1.58})$.

   </blockquote>
   </details>

34. **Solve T(n) = 8T(n/2) + n².** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n⁴)  
   (d) Θ(n² log n)

   answer: b — Θ(n³)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Θ(n³).** Here $n^{\log_2 8} = n^3$, and $f(n) = n^2$ is polynomially smaller, so Case 1 of the Master theorem gives $\Theta(n^3)$.

   Step 1: $a = 8$, $b = 2$, $f(n) = n^2$.

   Step 2: $n^{\log_b a} = n^{\log_2 8} = n^3$ (because $2^3 = 8$).

   Step 3: Compare: $n^2 = O(n^{3-\epsilon})$ with $\epsilon = 1$. So $f(n)$ is polynomially smaller. That is Case 1.

   Step 4: $T(n) = \Theta(n^3)$.

   This is exactly the recurrence of **simple divide-and-conquer matrix multiplication**: split each $n \times n$ matrix into four $n/2 \times n/2$ blocks, do 8 block multiplications, and add the blocks in $O(n^2)$. The result, $\Theta(n^3)$, is no faster than the normal triple loop. **Strassen's algorithm** reduces 8 multiplications to 7, giving $T(n) = 7T(n/2) + n^2 = \Theta(n^{\log_2 7}) \approx \Theta(n^{2.81})$.

   **Why the other options are wrong:**

   - (a) Θ(n²) is only $f(n)$; it ignores the work of the $n^3$ leaves.
   - (c) Θ(n⁴) is too large.
   - (d) Θ(n² log n) is Case 2, which needs $f(n) = \Theta(n^{\log_b a})$.

   **Remember for the exam — Master theorem** for $T(n) = aT(n/b) + f(n)$ with $a \ge 1$, $b > 1$. First compute $n^{\log_b a}$ and compare it with $f(n)$:

   | Case | Condition | Answer |
   |---|---|---|
   | 1 | $f(n)$ is polynomially **smaller** than $n^{\log_b a}$ | $\Theta(n^{\log_b a})$ |
   | 2 | $f(n) = \Theta(n^{\log_b a} \log^k n)$, $k \ge 0$ | $\Theta(n^{\log_b a} \log^{k+1} n)$ |
   | 3 | $f(n)$ is polynomially **larger**, and $a f(n/b) \le c f(n)$ for some $c < 1$ | $\Theta(f(n))$ |

   Common examples: binary search $T(n) = T(n/2) + 1 \rightarrow \Theta(\log n)$; merge sort $T(n) = 2T(n/2) + n \rightarrow \Theta(n\log n)$; Strassen $T(n) = 7T(n/2) + n^2 \rightarrow \Theta(n^{2.81})$; Karatsuba $T(n) = 3T(n/2) + n \rightarrow \Theta(n^{1.58})$.

   </blockquote>
   </details>

35. **An element of an array X is called a leader if it is greater than all elements to its right. The best algorithm to find all leaders** *[nipu bhai mcq clouditorg exam]*  
   (a) Solves it in linear time using a left-to-right pass  
   (b) Solves it in linear time using a right-to-left pass  
   (c) Solves it using divide and conquer in Θ(n log n) time  
   (d) Solves it in Θ(n²) time

   answer: b — Solves it in linear time using a right-to-left pass  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Solves it in linear time using a right-to-left pass.** Scan the array from the right end and keep the largest value seen so far. Any element bigger than that running maximum is a leader. One pass is enough, so the time is O(n).

   A **leader** is an element that is greater than every element to its right. The rightmost element is always a leader, because nothing is to its right.

   The right-to-left method:

   Step 1: Set `maxRight` = last element, and print it (it is a leader).

   Step 2: Move left one element at a time. If the current element is greater than `maxRight`, it is a leader: print it and set `maxRight` to it.

   Step 3: Stop at the first element.

   Example: `[16, 17, 4, 3, 5, 2]`. From the right: 2 (leader, max = 2), 5 > 2 (leader, max = 5), 3 no, 4 no, 17 > 5 (leader, max = 17), 16 no. Leaders: 17, 5, 2. Time O(n), extra space O(1).

   **Why the other options are wrong:**

   - (a) A left-to-right pass does not know the elements to the right yet, so one forward pass cannot decide who is a leader.
   - (c) Divide and conquer works, but Θ(n log n) is slower than the best possible O(n).
   - (d) Θ(n²) is the brute-force method (for each element, check everything to its right). It is correct but not the best.

   **Remember for the exam:**

   - Brute force: two nested loops, O(n²) time, O(1) space.
   - Best: right-to-left scan with a running maximum, O(n) time, O(1) extra space.
   - The same "scan from the right with a running max/min" idea solves *next greater element* style problems (often with a stack).

   </blockquote>
   </details>

36. **Consider this C fragment, where i, j and n are integers:** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = n, j = 0; i > 0; i /= 2, j += i);
   Let val(j) be the value of j after the loop ends. Which is true?
   ```
   (a) val(j) = Θ(log n)  
   (b) val(j) = Θ(√n)  
   (c) val(j) = Θ(n)  
   (d) val(j) = Θ(n log n)

   answer: c — val(j) = Θ(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) val(j) = Θ(n).** The loop halves `i` and then adds the new `i` to `j`. So `j` collects $n/2 + n/4 + n/8 + \dots$, a geometric series whose sum is just under n.

   Note the semicolon right after the `for(...)`: the loop **body is empty**. All the work happens in the update part `i /= 2, j += i`. The comma operator runs the two parts left to right, so `i` is halved first and then added to `j`.

   Trace for n = 16:

   | Step | i after `i /= 2` | j after `j += i` |
   |---|---|---|
   | start | 16 | 0 |
   | 1 | 8 | 8 |
   | 2 | 4 | 12 |
   | 3 | 2 | 14 |
   | 4 | 1 | 15 |
   | 5 | 0 | 15 → loop ends since i = 0 |

   So $j = 15 = n - 1$. In general $j = n/2 + n/4 + \dots + 1 < n$, and $j \ge n/2$. Hence val(j) = Θ(n).

   This is GATE CS 2006, and the official answer is (C).

   **Why the other options are wrong:**

   - (a) Θ(log n) is the **number of iterations**, not the value of j. j adds the values of i, which are large at first.
   - (b) Θ(√n) has no link to this halving pattern.
   - (d) Θ(n log n) would need about log n additions each of size n, but the added values shrink by half every time.

   **Remember for the exam:**

   - Geometric series with ratio 1/2: $n + n/2 + n/4 + \dots \le 2n = O(n)$.
   - Number of times n can be halved before reaching 0 or 1: about $\log_2 n$.
   - Do not confuse "how many times the loop runs" with "what value a variable ends with".

   </blockquote>
   </details>

37. **What is the time complexity of the nested for-loop code?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(n²)  
   (d) O(log n)

   answer: c — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(n²)** — assuming the usual code where both loops run n times. The code itself is missing from the question, but the standard version is:

   ```c
   for (int i = 0; i < n; i++)
       for (int j = 0; j < n; j++)
           sum++;
   ```

   For each of the n values of `i`, the inner loop runs n times. So the statement `sum++` runs $n \times n = n^2$ times, and the time complexity is O(n²).

   Nested loops **multiply** their counts. Loops written one after the other **add** their counts.

   **Why the other options are wrong:**

   - (a) O(n) is a single loop.
   - (b) O(n log n) needs an inner loop that doubles or halves its variable (`j *= 2`).
   - (d) O(log n) is a single loop that doubles or halves.

   **Remember for the exam:**

   | Loop structure | Complexity |
   |---|---|
   | one loop to n | O(n) |
   | two loops one after another (n and m) | O(n + m) |
   | two nested loops, both to n | O(n²) |
   | nested, outer to n, inner to m | O(n·m) |
   | nested, inner `j < i` | n(n−1)/2 = O(n²) |
   | nested, inner `j *= 2` | O(n log n) |
   | three nested loops to n | O(n³) |

   </blockquote>
   </details>

38. **Solve T(n) = 2T(n/2) + n.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Θ(n log n)  
   (b) Θ(n²)  
   (c) Θ(log n)  
   (d) Θ(n)

   answer: a — Θ(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Θ(n log n).** Here $n^{\log_2 2} = n$, which is exactly the same as $f(n) = n$. That is Case 2 of the Master theorem, so the answer is $\Theta(n \log n)$.

   This is the recurrence of **merge sort**: split the array into 2 halves ($a = 2$, $b = 2$), sort each half recursively, then merge the two halves in linear time ($f(n) = n$).

   Step 1: $a = 2$, $b = 2$, $f(n) = n$.

   Step 2: $n^{\log_b a} = n^{\log_2 2} = n$.

   Step 3: $f(n) = \Theta(n)$ matches it. Case 2 with $k = 0$.

   Step 4: $T(n) = \Theta(n \log n)$.

   Intuition: every level of the recursion tree does a total of n work (merging), and there are $\log_2 n$ levels.

   **Why the other options are wrong:**

   - (b) Θ(n²) is the answer for $T(n) = T(n-1) + n$ (unbalanced split, like quick sort's worst case).
   - (c) Θ(log n) is binary search: $T(n) = T(n/2) + 1$.
   - (d) Θ(n) is $T(n) = 2T(n/2) + 1$ (e.g. finding max by divide and conquer), or $T(n) = T(n/2) + n$.

   **Remember for the exam — Master theorem** for $T(n) = aT(n/b) + f(n)$ with $a \ge 1$, $b > 1$. First compute $n^{\log_b a}$ and compare it with $f(n)$:

   | Case | Condition | Answer |
   |---|---|---|
   | 1 | $f(n)$ is polynomially **smaller** than $n^{\log_b a}$ | $\Theta(n^{\log_b a})$ |
   | 2 | $f(n) = \Theta(n^{\log_b a} \log^k n)$, $k \ge 0$ | $\Theta(n^{\log_b a} \log^{k+1} n)$ |
   | 3 | $f(n)$ is polynomially **larger**, and $a f(n/b) \le c f(n)$ for some $c < 1$ | $\Theta(f(n))$ |

   Common examples: binary search $T(n) = T(n/2) + 1 \rightarrow \Theta(\log n)$; merge sort $T(n) = 2T(n/2) + n \rightarrow \Theta(n\log n)$; Strassen $T(n) = 7T(n/2) + n^2 \rightarrow \Theta(n^{2.81})$; Karatsuba $T(n) = 3T(n/2) + n \rightarrow \Theta(n^{1.58})$.

   </blockquote>
   </details>

39. **Solve T(n) = 4T(n/2) + n².** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n log n)  
   (d) Θ(n² log n)

   answer: d — Θ(n² log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Θ(n² log n).** Here $n^{\log_2 4} = n^2$, which equals $f(n) = n^2$. That is Case 2 of the Master theorem, so the answer gets one extra log factor: $\Theta(n^2 \log n)$.

   Step 1: $a = 4$, $b = 2$, $f(n) = n^2$.

   Step 2: $n^{\log_b a} = n^{\log_2 4} = n^2$ (because $2^2 = 4$).

   Step 3: $f(n) = \Theta(n^2)$ is the same order. Case 2 with $k = 0$.

   Step 4: $T(n) = \Theta(n^2 \log n)$.

   Intuition: level 0 does $n^2$ work. Level 1 has 4 nodes of size n/2, each doing $(n/2)^2 = n^2/4$, total $n^2$. Every level does $n^2$, and there are $\log_2 n$ levels.

   **Why the other options are wrong:**

   - (a) Θ(n²) forgets the $\log n$ levels; it would be right for $4T(n/2) + n$ (Case 1).
   - (b) Θ(n³) would need $f(n) = n^3$ or $a = 8$.
   - (c) Θ(n log n) is merge sort's $2T(n/2) + n$.

   **Remember for the exam — Master theorem** for $T(n) = aT(n/b) + f(n)$ with $a \ge 1$, $b > 1$. First compute $n^{\log_b a}$ and compare it with $f(n)$:

   | Case | Condition | Answer |
   |---|---|---|
   | 1 | $f(n)$ is polynomially **smaller** than $n^{\log_b a}$ | $\Theta(n^{\log_b a})$ |
   | 2 | $f(n) = \Theta(n^{\log_b a} \log^k n)$, $k \ge 0$ | $\Theta(n^{\log_b a} \log^{k+1} n)$ |
   | 3 | $f(n)$ is polynomially **larger**, and $a f(n/b) \le c f(n)$ for some $c < 1$ | $\Theta(f(n))$ |

   Common examples: binary search $T(n) = T(n/2) + 1 \rightarrow \Theta(\log n)$; merge sort $T(n) = 2T(n/2) + n \rightarrow \Theta(n\log n)$; Strassen $T(n) = 7T(n/2) + n^2 \rightarrow \Theta(n^{2.81})$; Karatsuba $T(n) = 3T(n/2) + n \rightarrow \Theta(n^{1.58})$.

   </blockquote>
   </details>

40. **How is time complexity measured?** *[nipu bhai mcq 726]*  
   (a) By counting the number of statements in an algorithm  
   (b) By counting the number of primitive operations performed by the algorithm on a given input size  
   (c) By counting the size of data input to the algorithm  
   (d) None of the above

   answer: b — By counting the number of primitive operations performed by the algorithm on a given input size  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) By counting the number of primitive operations performed by the algorithm on a given input size.** Time complexity is a count of basic steps as a function of the input size n, not a count of lines or seconds.

   A **primitive operation** is a basic step that takes constant time: an assignment, a comparison, an arithmetic operation, an array access, a function return. We count how many such operations the algorithm does for an input of size n, get a function like $3n + 2$, and then keep only its growth rate, O(n).

   We do not measure time in seconds, because seconds depend on the computer, the compiler and the load on the machine. Counting operations gives a **machine-independent** measure.

   **Why the other options are wrong:**

   - (a) Counting statements (lines) is wrong because one line inside a loop may run n times, while ten lines outside a loop run once.
   - (c) The input size is the *variable* (n) of the complexity function, not the measure itself.
   - (d) Option (b) is correct, so "None of the above" is wrong.

   **Remember for the exam:**

   - Time complexity = number of primitive operations as a function of n.
   - Space complexity = amount of memory needed as a function of n (input space + auxiliary space).
   - Results are written in asymptotic notation: O (upper bound), Ω (lower bound), Θ (tight bound).
   - Analysis is usually done for the **worst case**, because it gives a guarantee for every input.

   </blockquote>
   </details>

41. **What is the Big O time complexity of the following?** *[nipu bhai mcq 726]*  
   ```c
   for(var i=0;i<n;i++)
   for(var j=0;j<m;j++)
   ```

   (a) O(n)  
   (b) O(m)  
   (c) O(nm)  
   (d) O(n+m)

   answer: c — O(nm)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(nm).** The outer loop runs n times, and for each of those runs the inner loop runs m times. So the inner body executes $n \times m$ times.

   ```c
   for (var i = 0; i < n; i++)      // runs n times
       for (var j = 0; j < m; j++)  // runs m times for EACH i
           ;                        // body runs n * m times
   ```

   Nested loops **multiply** their counts. Because n and m are two different inputs, we must keep both in the answer; we cannot merge them into a single n.

   **Why the other options are wrong:**

   - (a) O(n) counts only the outer loop.
   - (b) O(m) counts only the inner loop.
   - (d) O(n + m) is the answer when the two loops are written **one after the other**, not one inside the other.

   **Remember for the exam:**

   | Code shape | Complexity |
   |---|---|
   | loop n, then (separately) loop m | O(n + m) |
   | loop n with loop m inside it | O(n·m) |
   | loop n with loop n inside it | O(n²) |
   | both inputs equal (m = n) | O(n·m) becomes O(n²) |

   - Keep separate variables separate: an algorithm on an $n \times m$ grid is O(nm), not O(n²).

   </blockquote>
   </details>

42. **Algorithm A and B have a worst-case running time of O(n)O(n)O(n) and O(logn)O(log n)O(logn), respectively. Therefore, algorithm B always runs faster than the algorithm A.** *[nipu bhai mcq 726]*  
   (a) True  
   (b) False

   answer: b — False  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) False.** Big-O describes how running time **grows** for large inputs in the worst case. It does not promise that one algorithm is faster on every input.

   There are two reasons why B, with O(log n), is not *always* faster than A, with O(n):

   - **Hidden constants.** Big-O ignores constant factors. If A takes $2n$ steps and B takes $1000\log_2 n$ steps, then for n = 1000 A needs 2,000 steps while B needs about 10,000 steps. A is faster here. B only wins after n becomes large enough.
   - **Worst case only.** The bounds describe the worst-case input. On many inputs A may finish much earlier than its worst case (for example, a linear search that finds the target at the first position).

   Asymptotic analysis says: *beyond some input size $n_0$*, B's worst case is better than A's worst case. It says nothing about small inputs or about best and average cases.

   **Why the other option is wrong:**

   - (a) True would need "always", for every input size and every input. Big-O cannot guarantee that.

   **Remember for the exam:**

   - Big-O compares growth rates for **large n**, not exact speeds.
   - For small n, a "worse" algorithm can be faster: this is why fast libraries use insertion sort (O(n²)) for small subarrays inside merge sort or quick sort.
   - Formal meaning: $f(n) = O(g(n))$ if $f(n) \le c\,g(n)$ for all $n \ge n_0$.

   </blockquote>
   </details>

43. **What is the time complexity of following code:** *[nipu bhai mcq 727]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(n log n).** The outer loop runs about n/2 times, and the inner loop doubles `j`, so it runs about $\log_2 n$ times. Total work $= \frac{n}{2} \times \log n = O(n \log n)$.

   Step 1 — outer loop: `i` goes from n/2 to n, which is $n/2 + 1$ iterations, i.e. O(n).

   Step 2 — inner loop: `j` takes the values 2, 4, 8, 16, ... up to n. For n = 16: j = 2, 4, 8, 16 (4 times). For n = 32: j = 2, 4, 8, 16, 32 (5 times). So it runs about $\log_2 n$ times.

   Step 3 — the inner loop does not depend on `i`, so multiply: $\frac{n}{2} \cdot \log_2 n = O(n \log n)$.

   The statement `k = k + n / 2` is a constant-time operation, so it adds nothing extra.

   Careful: GATE CS 2013 used the same code but asked for the **value of k**. Each of the $\frac{n}{2}\log n$ steps adds $n/2$ to k, so the value of k is $\Theta(n^2 \log n)$. The *time*, however, is only O(n log n). Read the question carefully.

   **Why the other options are wrong:**

   - (a) O(n) ignores the log n inner loop.
   - (c) O(n²) would need an inner loop with `j++`.
   - (d) O(n² log n) is the final **value of k**, not the running time.

   **Remember for the exam:**

   - Loop that doubles/halves → log n iterations.
   - Loop from n/2 to n → still O(n) iterations (constants are dropped).
   - Independent nested loops multiply.

   </blockquote>
   </details>

44. **Which is used to measure the Time complexity of an algorithm Big O notation?** *[nipu bhai mcq 727]*  
   (a) describes limiting behaviour of the function  
   (b) characterises a function based on growth of function  
   (c) upper bound on growth rate of the function  
   (d) all of the mentioned

   answer: d — all of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the mentioned.** Big O notation describes the limiting behaviour of a function, it classifies functions by their growth rate, and it gives an upper bound on that growth rate. All three statements are true.

   **Big O notation** says how fast a function grows when its input becomes very large. Formally, $f(n) = O(g(n))$ if there are constants $c > 0$ and $n_0$ such that $f(n) \le c \cdot g(n)$ for all $n \ge n_0$.

   Look at each statement:

   - (a) "Describes limiting behaviour" — true. It looks at what happens as n tends to infinity, ignoring small inputs.
   - (b) "Characterises a function based on growth" — true. Functions such as $3n^2 + 5$ and $n^2$ belong to the same class, O(n²), because they grow at the same rate.
   - (c) "Upper bound on growth rate" — true. $f(n)$ never grows faster than $c \cdot g(n)$ after $n_0$.

   So option (d) is correct.

   **Remember for the exam:**

   | Notation | Meaning | Used for (usually) |
   |---|---|---|
   | O (Big-O) | upper bound, $f \le c\,g$ | worst case |
   | Ω (Big-Omega) | lower bound, $f \ge c\,g$ | best case |
   | Θ (Big-Theta) | tight bound, both | exact growth / average case |
   | o (little-o) | strictly smaller growth | — |
   | ω (little-omega) | strictly larger growth | — |

   </blockquote>
   </details>

45. **If for an algorithm time complexity is given by O(n) then the complexity of it is** *[nipu bhai mcq 727]*  
   (a) constant  
   (b) linear  
   (c) exponential  
   (d) none of the mentioned

   answer: b — linear  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) linear.** O(n) means the running time grows in direct proportion to the input size: double n and the time roughly doubles.

   If an algorithm is O(n), its work is at most $c \cdot n$ for large n. Its graph against n is a straight line, which is why it is called **linear**. A typical example is **linear search**: in the worst case it looks at each of the n elements once.

   **Why the other options are wrong:**

   - (a) Constant time is O(1): the work does not change with n.
   - (c) Exponential time is like O(2ⁿ): the work doubles each time n grows by just 1.
   - (d) "None of the mentioned" is wrong because (b) is correct.

   **Remember for the exam:**

   | Big-O | Name | Example |
   |---|---|---|
   | O(1) | constant | array index access |
   | O(log n) | logarithmic | binary search |
   | O(n) | linear | linear search, traversing a list |
   | O(n log n) | linearithmic | merge sort, heap sort |
   | O(n²) | quadratic | bubble sort |
   | O(n³) | cubic | simple matrix multiplication |
   | O(2ⁿ) | exponential | naive Fibonacci, all subsets |
   | O(n!) | factorial | all permutations (brute-force TSP) |

   </blockquote>
   </details>

46. **If for an algorithm time complexity is given by O((³⁄₂)ⁿ) then complexity will be** *[nipu bhai mcq 727]*  
   (a) constant  
   (b) quardratic  
   (c) exponential  
   (d) none of the mentioned

   answer: c — exponential  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) exponential.** In $(3/2)^n$ the input n is in the **exponent**, and the base 1.5 is greater than 1. Any function of the form $b^n$ with $b > 1$ is exponential.

   A function is **exponential** when n appears as the power: $2^n$, $3^n$, $(1.5)^n$. Each time n grows by 1, the work is multiplied by the base. For $(3/2)^n$, adding 1 to n multiplies the time by 1.5. This grows faster than any polynomial such as $n^2$ or $n^{10}$ once n is large enough.

   **Why the other options are wrong:**

   - (a) Constant means O(1); here the time clearly depends on n.
   - (b) Quadratic means $n^2$: n is the base and 2 is the power. In $(3/2)^n$ it is the other way round.
   - (d) "None of the mentioned" is wrong because (c) fits.

   **Remember for the exam:**

   - Polynomial: $n^k$ (n in the base) — e.g. $n^2$, $n^3$.
   - Exponential: $b^n$ with $b > 1$ (n in the power) — e.g. $2^n$, $1.5^n$, $1.618^n$ (naive Fibonacci).
   - If $0 < b < 1$, then $b^n$ shrinks towards 0, so it is O(1).
   - Order: $n^{100} < 1.01^n < 2^n < n! < n^n$ for very large n.

   </blockquote>
   </details>

47. **The time complexity of binary search is given by ______** *[nipu bhai mcq 728]*  
   (a) constant  
   (b) quardratic  
   (c) exponential  
   (d) none of the mentioned

   answer: d — none of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) none of the mentioned.** Binary search runs in $O(\log_2 n)$ time, which is **logarithmic**. Logarithmic is not one of the listed options (constant, quadratic, exponential), so "none of the mentioned" is correct.

   **Binary search** works on a sorted array. It compares the target with the middle element. If they are equal, it stops. If the target is smaller, it continues in the left half; otherwise in the right half. Each comparison halves the remaining range: n, n/2, n/4, ..., 1. That takes about $\log_2 n$ steps.

   **Why the other options are wrong:**

   - (a) Constant (O(1)) is only the **best case**, when the middle element is the target on the first try. The question asks for the general (worst/average) complexity.
   - (b) Quadratic (O(n²)) is much slower; it belongs to bubble or insertion sort.
   - (c) Exponential is far slower still.

   **Remember for the exam:**

   | Binary search | Value |
   |---|---|
   | Best case | O(1) |
   | Average / worst case | O(log n) |
   | Space (iterative) | O(1) |
   | Space (recursive) | O(log n) call stack |
   | Recurrence | $T(n) = T(n/2) + 1$ |
   | Requirement | array must be sorted; random access needed |

   </blockquote>
   </details>

48. **Which one in the following is false?** *[nipu bhai mcq 735]*  
   (a) Merge Sort is often used in combination with Insertion Sort to form hybrid sorting algorithms  
   (b) Worst case time complexity is T(N) = T(N-1) + O(N)  
   (c) Counting Sort is efficient when the range of input values (k) is not significantly larger than N.  
   (d) Space complexity of binary search is O(n).

   answer: d — Space complexity of binary search is O(n).  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Space complexity of binary search is O(n).** This statement is false. Binary search needs only O(1) extra space when written with a loop, and O(log n) when written recursively, never O(n).

   Binary search keeps just a few variables: `low`, `high` and `mid`. The iterative version uses the same few variables no matter how big the array is, so its auxiliary space (extra memory beyond the input) is O(1). The recursive version adds one stack frame per halving step, and there are only about $\log_2 n$ such steps, so it uses O(log n) stack space.

   **Why the other statements are true (so they are not the answer):**

   - (a) True. Hybrid sorts such as **Timsort** combine merge sort with insertion sort, because insertion sort is fast on very small subarrays.
   - (b) True. $T(N) = T(N-1) + O(N)$ is the worst-case recurrence of **Quick Sort** (when the pivot is always the smallest or largest element). It solves to O(N²). The option does not name the algorithm, but this is the standard reading.
   - (c) True. **Counting Sort** runs in O(N + k), where k is the range of values. It is efficient only when k is not much larger than N.

   **Remember for the exam:**

   | Algorithm | Time (worst) | Extra space |
   |---|---|---|
   | Binary search (iterative) | O(log n) | O(1) |
   | Binary search (recursive) | O(log n) | O(log n) |
   | Merge sort | O(n log n) | O(n) |
   | Quick sort | O(n²), average O(n log n) | O(log n) average stack |
   | Counting sort | O(n + k) | O(n + k) |
   | Heap sort | O(n log n) | O(1) |

   </blockquote>
   </details>

49. **The space factor when determining the efficiency of algorithm is measured by** *[nipu bhai mcq 728]*  
   (a) Counting the maximum memory needed by the algorithm  
   (b) Counting the minimum memory needed by the algorithm  
   (c) Counting the average memory needed by the algorithm  
   (d) Counting the maximum disk space needed by the algorithm

   answer: a — Counting the maximum memory needed by the algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Counting the maximum memory needed by the algorithm.** The space factor is the largest amount of memory the algorithm needs at any moment while it runs, because the computer must be able to supply that peak amount.

   The efficiency of an algorithm is judged by two factors:

   - **Time factor** — measured by counting the number of key operations (such as comparisons in sorting).
   - **Space factor** — measured by counting the **maximum** memory the algorithm needs.

   Space complexity includes the memory for the input and the **auxiliary space** (extra memory such as temporary variables, extra arrays and the recursion stack). If an algorithm needs 10 KB most of the time but 1 MB at one point, the machine must have 1 MB available, so the maximum is what counts.

   **Why the other options are wrong:**

   - (b) The minimum memory says nothing about whether the algorithm can actually finish; it might need much more later.
   - (c) The average memory may hide a large peak that the machine cannot provide.
   - (d) Space complexity is about main memory (RAM) used during execution, not disk storage.

   **Remember for the exam:**

   - Time factor → count key operations; space factor → count maximum memory.
   - Space complexity = input space + auxiliary space.
   - Recursion uses stack space: depth d gives O(d) extra space.
   - Examples: merge sort O(n) extra, heap sort O(1), iterative binary search O(1).

   </blockquote>
   </details>

50. **Which of the following best describes the useful criterion for comparing the efficiency of algorithms?** *[nipu bhai mcq 726]*  
   (a) Time  
   (b) Memory  
   (c) Both of the above  
   (d) None of the above

   answer: c — Both of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both of the above.** Algorithms are compared on **time** (how many steps they take) and **memory** (how much space they need). Both are important.

   **Time complexity** tells us how the number of operations grows with the input size n. **Space complexity** tells us how the memory requirement grows with n. A very fast algorithm can still be useless if it needs more memory than the machine has, and a memory-saving algorithm can be useless if it takes years to finish.

   Often there is a **time–space trade-off**: we can make an algorithm faster by using more memory, or save memory by doing more work. For example, storing already-computed Fibonacci values (memoization) cuts the time from exponential to O(n), but it uses O(n) extra memory.

   **Why the other options are wrong:**

   - (a) Time alone ignores memory limits.
   - (b) Memory alone ignores how long the algorithm runs.
   - (d) "None of the above" is wrong because (c) is correct.

   **Remember for the exam:**

   - The two main measures of efficiency: time complexity and space complexity.
   - Both are expressed with asymptotic notation (O, Ω, Θ) as functions of n.
   - They are machine-independent: we count operations and memory units, not seconds or bytes on a specific computer.
   - Examples of trade-off: hash tables (more memory, O(1) average lookup), dynamic programming (tables save repeated work).

   </blockquote>
   </details>

51. **Which of the following does NOT belong to the family of notations?** *[nipu bhai mcq 726]*  
   (a) Big (O)  
   (b) Big (Ω)  
   (c) Big (θ)  
   (d) Big (⋈)

   answer: d — Big (⋈)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Big (⋈).** The asymptotic notation family is Big-O, Big-Omega (Ω), Big-Theta (Θ), little-o and little-omega (ω). "Big ⋈" is not an asymptotic notation at all.

   **Asymptotic notations** describe how a function grows when the input size n becomes very large. They let us compare algorithms without worrying about the exact machine or constant factors.

   - **Big-O, O(g(n))** — upper bound: f(n) grows no faster than g(n).
   - **Big-Omega, Ω(g(n))** — lower bound: f(n) grows at least as fast as g(n).
   - **Big-Theta, Θ(g(n))** — tight bound: f(n) grows at the same rate as g(n).

   The symbol ⋈ ("bowtie") is used in database relational algebra for the **join** operation, not in algorithm analysis.

   **Why the other options are wrong:**

   - (a), (b) and (c) are the three main members of the asymptotic notation family, so they do belong.

   **Remember for the exam:**

   | Notation | Bound | Number analogy |
   |---|---|---|
   | O | upper (≤) | a ≤ b |
   | Ω | lower (≥) | a ≥ b |
   | Θ | tight (=) | a = b |
   | o | strict upper (<) | a < b |
   | ω | strict lower (>) | a > b |

   - $f = \Theta(g)$ if and only if $f = O(g)$ and $f = \Omega(g)$.

   </blockquote>
   </details>

52. **Which of the following covers the ‘worst’ case scenario?** *[nipu bhai mcq 726]*  
   (a) Big (O)  
   (b) Big (Ω)  
   (c) Big (θ)  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A *case* (worst, best, average) and a *notation* (O, Ω, Θ) are two different ideas. The worst-case running time is one function of n, and we can describe that function with any of the three notations.

   First fix the **case**: the worst case is the input of size n that makes the algorithm take the longest. For insertion sort this is a reverse-sorted array, and the time is about $n^2/2$ steps.

   Then choose a **notation** to describe that function:

   - Big-O: the worst case of insertion sort is O(n²) — it is at most of order n².
   - Big-Ω: the worst case of insertion sort is Ω(n²) — it is at least of order n².
   - Big-Θ: so the worst case of insertion sort is Θ(n²) — exactly of order n².

   All three are true statements about the worst case, which is why the intended answer is "All of the above".

   **A note on ambiguity:** many textbooks and exam keys simplify this to "Big O = worst case, Big Ω = best case, Big Θ = average case". That shortcut is common because Big O, an upper bound, is most often used to give a worst-case guarantee. If an exam gives only the three notations without "All of the above", choose **Big O**.

   **Why the single options are incomplete:**

   - (a), (b) and (c) are each valid on their own, so picking only one leaves out the others.

   **Remember for the exam:**

   | Common exam shortcut | Notation | Meaning |
   |---|---|---|
   | Worst case | Big O | upper bound |
   | Best case | Big Ω | lower bound |
   | Average / tight | Big Θ | both bounds |

   - Example cases: linear search — best O(1), worst O(n); quick sort — best/average O(n log n), worst O(n²).

   </blockquote>
   </details>

## Graph Algorithms (46)

1. **Which traversal method uses a queue?** *[nipu bhai mcq 122]*  
   (a) DFS  
   (b) BFS  
   (c) Dijkstra  
   (d) Prim

   answer: b — BFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) BFS.** Breadth-First Search (BFS) keeps the nodes it still has to visit in a *queue*, a First-In-First-Out (FIFO) list.

   **Why it is right:** BFS starts at one node, visits all its neighbours, then all the neighbours of those neighbours, and so on. It explores the graph *level by level*. To keep this order, every newly found node is added to the back of a queue, and the next node to visit is always taken from the front. The node found first is processed first, which is exactly how a queue behaves.

   **Why the other options are wrong:**
   - (a) DFS goes as deep as possible along one path before coming back. It uses a *stack* (or recursion, which uses the call stack).
   - (c) Dijkstra's algorithm is a shortest-path algorithm. It uses a *priority queue* (min-heap), not a plain queue.
   - (d) Prim's algorithm builds a minimum spanning tree. It also uses a *priority queue* to pick the lightest edge.

   **Remember for the exam:**

   | Algorithm | Data structure | Key use |
   |---|---|---|
   | BFS | Queue (FIFO) | Shortest path in unweighted graph, level-order traversal |
   | DFS | Stack / recursion (LIFO) | Topological sort, cycle detection, connected components |
   | Dijkstra | Priority queue (min-heap) | Single-source shortest path, non-negative weights |
   | Prim | Priority queue (min-heap) | Minimum spanning tree |
   | Kruskal | Disjoint set (union-find) | Minimum spanning tree |

   - BFS and DFS both run in O(V + E) with an adjacency list and O(V²) with an adjacency matrix.
   - Level-order traversal of a tree is BFS on a tree.

   </blockquote>
   </details>

2. **In a depth-first traversal of a graph G with n vertices, k edges are marked as tree edges. The number of connected components in G is** *[nipu bhai mcq 129]*  
   (a) k  
   (b) k + 1  
   (c) n – k – 1  
   (d) n – k

   answer: d — n – k  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) n – k.** In an undirected graph, each connected component becomes one tree of the DFS forest, and a tree with p vertices has p − 1 edges. So n vertices and k tree edges give n − k trees, that is, n − k components.

   **Why it is right:** A *tree edge* is an edge that DFS uses to reach a new, unvisited vertex. When DFS runs on the whole graph, it restarts from every unvisited vertex, so it builds a *DFS forest* with one tree per connected component.

   Suppose the graph has c components with $p_1, p_2, \dots, p_c$ vertices. Each tree has $p_i - 1$ edges. Adding them up:

   $k = (p_1 - 1) + (p_2 - 1) + \dots + (p_c - 1) = n - c$

   So $c = n - k$.

   Quick check: 5 vertices, all connected, gives 4 tree edges, so 5 − 4 = 1 component. 5 isolated vertices give 0 tree edges, so 5 − 0 = 5 components.

   **Why the other options are wrong:**
   - (a) k is the number of tree edges, not the number of trees.
   - (b) k + 1 mixes up edges and vertices of a single tree.
   - (c) n – k – 1 is one less than the true count; for a connected graph it gives 0.

   **Remember for the exam:**
   - A tree with n vertices has exactly n − 1 edges.
   - A forest with n vertices and c trees has n − c edges.
   - DFS on an undirected graph gives only *tree edges* and *back edges*; a back edge means a cycle.
   - DFS on a directed graph gives tree, back, forward and cross edges.
   - Number of connected components can be found with BFS or DFS in O(V + E).

   </blockquote>
   </details>

3. **Which traversal method is used in Topological Sorting?** *[nipu bhai mcq 129]*  
   (a) BFS  
   (b) DFS  
   (c) Inorder  
   (d) Level-order

   answer: b — DFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DFS.** The classic topological sort runs Depth-First Search and lists the vertices in reverse order of their finishing times.

   **Why it is right:** A *topological sort* is a linear order of the vertices of a *Directed Acyclic Graph* (DAG, a directed graph with no cycle) such that for every edge u → v, u comes before v. In DFS, a vertex "finishes" only after all the vertices it can reach have finished. So if we push each vertex onto a stack when it finishes and then pop them all, every vertex comes out before the vertices it points to. This is the DFS-based method found in standard textbooks.

   A second method, *Kahn's algorithm*, uses a queue and repeatedly removes vertices with in-degree 0. It is BFS-like, but the standard answer to this question is DFS.

   **Why the other options are wrong:**
   - (a) BFS alone does not give a topological order; only the special queue-based Kahn's algorithm does.
   - (c) Inorder is a binary tree traversal, not a graph algorithm.
   - (d) Level-order is BFS on a tree and does not respect edge directions in a DAG.

   **Remember for the exam:**
   - Topological sort exists **only for a DAG**. If the graph has a cycle, no topological order exists.
   - Time complexity: O(V + E).
   - A DAG can have more than one valid topological order.
   - Kahn's algorithm: in-degree + queue. DFS method: finishing time + stack.
   - Uses: task scheduling, build systems, course prerequisites, resolving symbol dependencies in linkers.

   </blockquote>
   </details>

4. **What is the largest integer m such that every simple connected graph with n vertices and n edges contains at least m different spanning trees?** *[nipu bhai mcq 129]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) n

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.** A connected graph with n vertices and n edges has exactly one cycle. The smallest cycle in a simple graph has 3 edges, and removing any one of them gives a different spanning tree, so there are always at least 3 spanning trees. (GATE IT 2007.)

   **Why it is right:** A *spanning tree* is a subgraph that includes every vertex, is connected, and has no cycle. A spanning tree of n vertices has exactly n − 1 edges. Our graph has n edges, which is one edge too many. So it contains exactly one cycle, and to get a spanning tree we must delete exactly one edge from that cycle.

   - If the cycle has length L, there are exactly L ways to delete one edge, so exactly L spanning trees.
   - In a *simple* graph (no self-loops, no parallel edges), the shortest possible cycle is a triangle, so L ≥ 3.
   - A graph that is a triangle with a path hanging off it has exactly 3 spanning trees. So 3 is reachable, and the largest m that always works is 3.

   **Why the other options are wrong:**
   - (a) 1 and (b) 2 are true lower bounds but not the *largest*; every such graph has at least 3.
   - (d) n holds only when the whole graph is one big cycle; a triangle with a tail has fewer than n spanning trees.

   **Remember for the exam:**
   - Tree on n vertices: n − 1 edges, no cycle, connected.
   - Connected graph with n vertices and n edges: exactly one cycle (a *unicyclic* graph).
   - Cycle graph $C_n$ has exactly n spanning trees.
   - Complete graph $K_n$ has $n^{n-2}$ spanning trees (Cayley's formula).

   </blockquote>
   </details>

5. **The most efficient algorithm for finding the number of connected components in an undirected graph on n vertices and medges has time complexity.** *[nipu bhai mcq 129]*  
   (a) Θ(n)  
   (b) Θ(m)  
   (c) Θ(m + n)  
   (d) Θ(mn)

   answer: c — Θ(m + n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Θ(m + n).** Run BFS or DFS from every vertex that is not yet visited. Each run marks one whole component, so counting the runs gives the number of components. Every vertex and every edge is touched a constant number of times, so the time is Θ(m + n).

   **Why it is right:** A *connected component* is a largest group of vertices where every vertex can reach every other. The method:
   - Mark all n vertices as unvisited.
   - Loop over the vertices. When you meet an unvisited vertex, increase the counter by 1 and start a BFS or DFS from it to mark its whole component.

   With an adjacency list, the loop costs O(n) and the traversals together look at each edge twice (once from each end) in an undirected graph, costing O(m). We cannot do better, because we must at least read every vertex and edge once. So the tight bound is Θ(m + n).

   **Why the other options are wrong:**
   - (a) Θ(n) ignores the edges; a dense graph has far more edges than vertices.
   - (b) Θ(m) ignores isolated vertices; a graph with no edges still has n components to count.
   - (d) Θ(mn) is the cost of a naive method, not the most efficient one.

   **Remember for the exam:**
   - BFS / DFS with adjacency list: O(V + E). With adjacency matrix: O(V²).
   - Union-Find (disjoint set) can also count components, in almost linear time.
   - Strongly connected components in a directed graph: Kosaraju's or Tarjan's algorithm, also O(V + E).

   </blockquote>
   </details>

6. **Let G of be a graph with n vertices and medges. What is the tightest upper bound on the running time of Depth First Search on G, when G is represented as an adjacency matrix?** *[nipu bhai mcq 130]*  
   (a) Θ(n)  
   (b) Θ(n + m)  
   (c) Θ(n²)  
   (d) Θ(m²)

   answer: c — Θ(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Θ(n²).** With an adjacency matrix, DFS must scan a full row of n entries to find the neighbours of each vertex. It does this for all n vertices, so the total time is n × n = Θ(n²), no matter how many edges there are. (GATE CS 2014.)

   **Why it is right:** An *adjacency matrix* is an n × n table where entry [i][j] is 1 if there is an edge from vertex i to vertex j. To list the neighbours of vertex i, we have to check every column of row i, even the zeros. DFS visits each of the n vertices once and checks its row once, so it reads all n² cells. With an *adjacency list*, by contrast, each vertex stores only its real neighbours, so DFS reads only the m edges, giving Θ(n + m).

   **Why the other options are wrong:**
   - (a) Θ(n) is too small; even reading one row per vertex already costs n per vertex.
   - (b) Θ(n + m) is the time for an adjacency **list**, not a matrix.
   - (d) Θ(m²) has no relation to how DFS works; m can be as large as n², which would make this n⁴.

   **Remember for the exam:**

   | Representation | Space | BFS / DFS time | Check edge (u, v) |
   |---|---|---|---|
   | Adjacency matrix | O(V²) | O(V²) | O(1) |
   | Adjacency list | O(V + E) | O(V + E) | O(degree of u) |

   - Matrix is good for *dense* graphs; list is good for *sparse* graphs.
   - A complete graph has m = n(n − 1)/2 edges, so for it both bounds become O(n²).

   </blockquote>
   </details>

7. **Which one of the following statements is false?** *[nipu bhai mcq 157]*  
   (a) Optimal binary search tree construction can be performed efficiently using dynamic programming.  
   (b) Breadth-first search cannot be used to find connected components of a graph.  
   (c) Given the prefix and postfix walks over a binary tree, the binary tree cannot be uniquely constructed.  
   (d) Depth-first search can be used to find connected components of a graph.

   answer: b — Breadth-first search cannot be used to find connected components of a graph.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b).** The false statement is "Breadth-first search cannot be used to find connected components of a graph". BFS can find them: start a BFS from any unvisited vertex, and every vertex it reaches is in the same component. Repeat from the next unvisited vertex until none are left.

   **Why it is right:** The question asks for the **false** statement. Both BFS and DFS reach exactly the vertices that are connected to the start vertex. So each run of either traversal marks one *connected component* (a largest set of vertices where every vertex can reach every other). Counting the runs gives the number of components, in O(V + E) time. Therefore (b) is false and (d) is true.

   **Why the other options are true (so not the answer):**
   - (a) True. An *Optimal Binary Search Tree* (a BST with the smallest expected search cost for given key frequencies) is a standard dynamic programming problem, solved in O(n³), or O(n²) with Knuth's speed-up.
   - (c) True. Preorder (prefix) and postorder (postfix) walks together do not fix a general binary tree. For example, a root with only a left child and a root with only a right child give the same preorder and the same postorder. A tree can be uniquely built only if one of the walks is inorder (or the tree is *full*, where each node has 0 or 2 children).
   - (d) True. DFS finds connected components in the same way as BFS.

   **Remember for the exam:**
   - Unique binary tree reconstruction: Inorder + Preorder, or Inorder + Postorder, or Inorder + Level-order. Preorder + Postorder works only for a full binary tree.
   - Components in an undirected graph: BFS, DFS or Union-Find. Strongly connected components in a directed graph: Kosaraju's or Tarjan's algorithm.
   - Classic DP problems: Optimal BST, Matrix Chain Multiplication, 0/1 Knapsack, Longest Common Subsequence, Floyd-Warshall.

   </blockquote>
   </details>

8. **Which of the following algorithms solves the all pair shortest path problem?** *[nipu bhai mcq 161]*  
   (a) Dijkstra's algorithm  
   (b) Floyd's algorithm  
   (c) Prim's algorithm  
   (d) Warshall's algorithm

   answer: b — Floyd's algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Floyd's algorithm.** Floyd's algorithm, usually called the *Floyd-Warshall algorithm*, finds the shortest distance between **every pair** of vertices in a weighted graph in O(V³) time.

   **Why it is right:** The *all-pairs shortest path* problem asks for the shortest distance from every vertex to every other vertex. Floyd-Warshall solves it with *dynamic programming* (building the answer from smaller sub-answers). It keeps a V × V distance table. Then, for each vertex k in turn, it checks every pair (i, j): is going i → k → j shorter than the current i → j distance? If yes, it updates the table. Three nested loops over V vertices give O(V³). It allows negative edge weights, but not negative cycles.

   **Why the other options are wrong:**
   - (a) Dijkstra's algorithm is a *single-source* shortest path algorithm: one start vertex to all others.
   - (c) Prim's algorithm finds a minimum spanning tree, not shortest paths.
   - (d) Warshall's algorithm computes the *transitive closure* (whether a path exists from i to j, yes or no), not the shortest distance. Floyd adapted it for distances.

   **Remember for the exam:**

   | Algorithm | Problem | Time | Negative edges? |
   |---|---|---|---|
   | Dijkstra | Single source | O((V + E) log V) | No |
   | Bellman-Ford | Single source | O(VE) | Yes, detects negative cycles |
   | Floyd-Warshall | All pairs | O(V³) | Yes, but no negative cycles |
   | Johnson | All pairs (sparse) | O(V² log V + VE) | Yes |
   | Warshall | Transitive closure | O(V³) | Not about weights |

   </blockquote>
   </details>

9. **Consider the graph in figure:** *[nipu bhai mcq 161]*  
   Which of the following is a valid topological sorting?

   (a) ABCD  
   (b) B A C D  
   (c) BADC  
   (d) ABDC

   answer: d — ABDC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ABDC.** In a *topological sort*, for every directed edge u → v, u must appear before v. The usual version of this figure has vertices A, B, C, D and edges A→B, A→C, B→C, B→D and D→C. Only ABDC keeps every edge pointing forward.

   **Why it is right:** A topological order exists only for a *Directed Acyclic Graph* (DAG, a directed graph with no cycle). Check each edge against ABDC:

   | Edge | Position in A B D C | OK? |
   |---|---|---|
   | A → B | A(1) before B(2) | Yes |
   | A → C | A(1) before C(4) | Yes |
   | B → C | B(2) before C(4) | Yes |
   | B → D | B(2) before D(3) | Yes |
   | D → C | D(3) before C(4) | Yes |

   A is the only vertex with in-degree 0 (no incoming edge), so A must be first. After removing A, only B has in-degree 0; after B, only D; then C. So ABDC is in fact the only valid order.

   **Why the other options are wrong:**
   - (a) ABCD puts C before D, but the edge D → C needs D first.
   - (b) BACD puts B before A, breaking A → B.
   - (c) BADC also puts B before A, breaking A → B.

   **Remember for the exam:**
   - Topological sort works only on a DAG; a cycle makes it impossible.
   - A DAG can have several valid orders; it has exactly one when the order forms a path through all vertices (a *Hamiltonian path*).
   - Methods: DFS + reverse finishing order, or Kahn's algorithm (repeatedly remove in-degree-0 vertices using a queue).
   - Time: O(V + E).

   </blockquote>
   </details>

10. **Kruskal's algorithm for finding a minimum spanning tree of a weighted graph G with vertices and m edges has the time complexity of** *[nipu bhai mcq 161]*  
   (a) O(n²)  
   (b) O(mn)  
   (c) O(m+ n)  
   (d) O(mlogn)

   answer: d — O(mlogn)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) O(m log n).** Kruskal's algorithm first sorts the m edges by weight, which costs O(m log m). Since m ≤ n², log m ≤ 2 log n, so O(m log m) = O(m log n). The union-find checks after sorting are almost constant per edge, so sorting dominates.

   **Why it is right:** Kruskal's algorithm builds a *Minimum Spanning Tree* (MST, the cheapest set of edges that connects all vertices without a cycle):
   - Step 1: Sort all edges from lightest to heaviest — O(m log m).
   - Step 2: Take edges one by one. Use a *disjoint-set (union-find)* structure to check if the two ends are already in the same tree. If not, add the edge and join the two sets; if yes, skip it because it would make a cycle.
   - Step 3: Stop after n − 1 edges are added.

   With union by rank and path compression, each find/union is nearly O(1), so step 2 costs about O(m α(n)), where α is the very slow-growing inverse Ackermann function. Total: O(m log n).

   **Why the other options are wrong:**
   - (a) O(n²) is the time of Prim's algorithm with an adjacency matrix, not Kruskal.
   - (b) O(mn) is far too slow; it would mean doing a full graph search for every edge.
   - (c) O(m + n) is linear time; Kruskal cannot beat the sorting cost in general.

   **Remember for the exam:**

   | MST algorithm | Time | Idea |
   |---|---|---|
   | Kruskal | O(E log E) = O(E log V) | Sort edges + union-find |
   | Prim (adjacency matrix) | O(V²) | Grow one tree |
   | Prim (binary heap) | O(E log V) | Grow one tree with min-heap |
   | Prim (Fibonacci heap) | O(E + V log V) | Best for dense graphs |

   - Kruskal is better for sparse graphs; Prim with a matrix is better for dense graphs.
   - Both are greedy algorithms.

   </blockquote>
   </details>

11. **Let G be an undirected connected graph with distinct edge weights. Let e_max be the edge with maximum weight and e_min the edge with minimum weight. Which of the following statements is false?** *[nipu bhai mcq 162]*  
   (a) Every minimum spanning tree of G must contain e_min  
   (b) If e_max is in a minimum spanning tree, then its removal must disconnect G  
   (c) No minimum spanning tree contains e_max  
   (d) G has a unique minimum spanning tree

   answer: c — No minimum spanning tree contains e_max  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) "No minimum spanning tree contains e_max" is false.** If e_max is a *bridge* (the only edge joining two parts of the graph), then every spanning tree, including the minimum one, must use it. (GATE CS 2000.)

   **Why it is right:** A *Minimum Spanning Tree* (MST) connects all vertices with the smallest total edge weight and no cycle. Think of a graph where vertex X is joined to the rest only by one edge, and that edge happens to be the heaviest. Any spanning tree must reach X, so it must include that heaviest edge. So e_max can be in an MST, and statement (c) is false.

   **Why the other statements are true:**
   - (a) True. *Cut property*: the lightest edge crossing any cut is in every MST. e_min is the lightest edge of the whole graph, so it is the lightest across the cut that separates its two ends. With distinct weights it is in every MST.
   - (b) True. *Cycle property*: the heaviest edge on any cycle is never in an MST (with distinct weights). So if e_max is in the MST, it lies on no cycle, which means it is a bridge, and removing it disconnects G.
   - (d) True. When all edge weights are distinct, the MST is unique.

   **Remember for the exam:**
   - Cut property: lightest edge across a cut → in the MST.
   - Cycle property: heaviest edge on a cycle → not in the MST.
   - Distinct weights → exactly one MST. Equal weights → there may be several MSTs, but they all have the same total weight.
   - A bridge is in every spanning tree.
   - An MST of n vertices has n − 1 edges.

   </blockquote>
   </details>

12. **Consider the undirected graph below:** *[nipu bhai mcq 162]*  
   Using Prim's algorithm to construct a minimum spanning tree starting with node A, which one of the following sequences of edges represents a possible order in which the edges would be added to construct the minimum spanning tree?

   (a) (E,G), (C,F), (F,G), (A,D), (A,B), (A,C)  
   (b) (A,D), (A,B), (A,C), (C,F), (G,E), (F,G)  
   (c) (A,B), (A,D), (D,F), (F,G), (G,E), (F,C)  
   (d) (A,D), (A,B), (D,F), (F,C), (F,G), (G,E)

   answer: d — (A,D), (A,B), (D,F), (F,C), (F,G), (G,E)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) (A,D), (A,B), (D,F), (F,C), (F,G), (G,E).** Prim's algorithm grows a single tree from A and, at each step, adds the lightest edge that joins a tree vertex to a vertex outside the tree. Only sequence (d) follows this rule on the graph below. (GATE IT 2004.)

   ![Undirected weighted graph with vertices A to G; edge weights A-B 10, A-C 22, A-D 7, B-C 30, B-E 49, C-D 26, C-E 10, C-F 4, D-F 22, E-G 2, F-G 5](images/algorithm-prim-mst-gate-it-2004-graph.png)
   *Figure: The graph used in this question. Source: GeeksforGeeks.*

   **Tracing Prim's algorithm from A:**

   | Step | Tree so far | Cheapest crossing edges | Edge added |
   |---|---|---|---|
   | Step 1 | {A} | A-D 7, A-B 10, A-C 22 | (A,D) 7 |
   | Step 2 | {A, D} | A-B 10, A-C 22, D-F 22, D-C 26 | (A,B) 10 |
   | Step 3 | {A, B, D} | A-C 22, D-F 22 (tie), D-C 26, B-C 30 | (D,F) 22 — tie with (A,C) |
   | Step 4 | {A, B, D, F} | F-C 4, F-G 5 | (F,C) 4 |
   | Step 5 | {A, B, C, D, F} | F-G 5, C-E 10 | (F,G) 5 |
   | Step 6 | {A, B, C, D, F, G} | G-E 2 | (G,E) 2 |

   Total weight = 7 + 10 + 22 + 4 + 5 + 2 = 50. This is exactly sequence (d).

   **Why the other options are wrong:**
   - (a) Starts with (E,G), which does not touch A. Prim's always grows one connected tree from the start vertex; that is Kruskal-style.
   - (b) After (A,C), the next edge C-F (4) is right, but then it adds (G,E) while G is not yet in the tree, so the tree breaks into two pieces.
   - (c) Starts with (A,B) 10, but (A,D) 7 is lighter, so Prim's must pick (A,D) first.

   **Remember for the exam:**
   - Prim: grows **one tree**, picks the lightest edge leaving the tree. Kruskal: picks the lightest edge anywhere that makes no cycle, so it can build a forest first.
   - When weights tie, more than one valid order exists, but the total MST weight is the same.
   - Prim's time: O(V²) with a matrix, O(E log V) with a binary heap.

   </blockquote>
   </details>

13. **In the following table, the left column contains the names of standard graph algorithms and the right column contains the time complexities of the algorithms. Match each algorithm with its time complexity.** *[nipu bhai mcq 162]*  
   List-I

   1. Bellman-Ford algorithm

   2. Kruskal's algorithm

   3. Floyd-Warshall algorithm

   4. Topological sorting

   List-II

   A. O(mlog n)

   B. O(n³)

   C. O(nm)

   D. O(n + m)

   (a) 1-C, 2-A, 3-B, 4-D  
   (b) 1-B, 2-D, 3-C, 4-A  
   (c) 1-C, 2-D, 3-A, 4-B  
   (d) 1-B, 2-A, 3-C, 4-D

   answer: a — 1-C, 2-A, 3-B, 4-D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1-C, 2-A, 3-B, 4-D.** Bellman-Ford is O(nm), Kruskal is O(m log n), Floyd-Warshall is O(n³) and topological sorting is O(n + m), where n is the number of vertices and m the number of edges.

   **Why it is right:**
   - **Bellman-Ford → O(nm):** it relaxes all m edges, n − 1 times. *Relaxing* an edge u → v means checking whether going through u gives a shorter distance to v.
   - **Kruskal → O(m log n):** sorting m edges costs O(m log m) = O(m log n); union-find checks are almost free.
   - **Floyd-Warshall → O(n³):** three nested loops over n vertices to try every vertex k as a middle point for every pair (i, j).
   - **Topological sort → O(n + m):** it is one DFS (or Kahn's algorithm), visiting every vertex and edge once.

   **Why the other options are wrong:**
   - (b) Gives Bellman-Ford O(n³) and Kruskal O(n + m); both are wrong.
   - (c) Gives Floyd-Warshall O(m log n) and topological sort O(n³); both are wrong.
   - (d) Swaps Bellman-Ford and Floyd-Warshall.

   **Remember for the exam:**

   | Algorithm | Time (V vertices, E edges) |
   |---|---|
   | BFS / DFS / Topological sort | O(V + E) |
   | Dijkstra (binary heap) | O((V + E) log V) |
   | Dijkstra (array / matrix) | O(V²) |
   | Bellman-Ford | O(VE) |
   | Floyd-Warshall | O(V³) |
   | Kruskal | O(E log V) |
   | Prim (binary heap) | O(E log V) |

   </blockquote>
   </details>

14. **Let G(V, E) an undirected graph with positive edge weights. Dijkstra's single source-shortest path algorithm can be implemented using the binary heap data structure with time complexity?** *[nipu bhai mcq 163]*  
   (a) O(|V|²)  
   (b) O(|E|+|V|log |V|)  
   (c) O(|V|log|V|)  
   (d) O(|E| + |V| ) log |V|)

   answer: d — O(|E| + |V| ) log |V|)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) O((|E| + |V|) log |V|).** With a binary heap, Dijkstra's algorithm does |V| extract-min operations and up to |E| decrease-key operations. Each heap operation costs O(log |V|), so the total is O((|E| + |V|) log |V|). (GATE CS 2005.)

   **Why it is right:** Dijkstra's algorithm finds the shortest path from one source to all other vertices when edge weights are non-negative. It keeps unfinished vertices in a *priority queue*; a *binary heap* is a common way to build one.
   - Extract-min: taken once per vertex, |V| times, each O(log |V|).
   - Decrease-key (after relaxing an edge and finding a shorter distance): at most once per edge, |E| times, each O(log |V|).
   - Total: O(|V| log |V| + |E| log |V|) = O((|E| + |V|) log |V|).

   For a connected graph |E| ≥ |V| − 1, so this is often written as O(|E| log |V|).

   **Why the other options are wrong:**
   - (a) O(|V|²) is the time with a simple array or adjacency matrix, not a binary heap.
   - (b) O(|E| + |V| log |V|) needs a *Fibonacci heap*, where decrease-key costs O(1) amortized.
   - (c) O(|V| log |V|) ignores the edge relaxations completely.

   **Remember for the exam:**

   | Dijkstra implementation | Time |
   |---|---|
   | Array / adjacency matrix | O(V²) |
   | Binary heap | O((V + E) log V) |
   | Fibonacci heap | O(E + V log V) |

   - Dijkstra is a greedy algorithm and fails with negative edge weights.
   - For dense graphs (E close to V²), the simple O(V²) version can be faster than the heap version.

   </blockquote>
   </details>

15. **Consider a weighted complete graph G on the vertex set {v₁, v₂, ... vₙ} such that the weight of the edge (vᵢ, vⱼ) is 2|ᵢ – ⱼ|. The weight of a minimum spanning tree of G is** *[nipu bhai mcq 163]*  
   (a) n – 1  
   (b) 2n – 2  
   (c) $\binom{n}{2}$  
   (d) n²

   answer: b — 2n – 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2n – 2.** The cheapest edges in this graph join neighbouring vertices $v_i$ and $v_{i+1}$, each with weight 2|i − (i+1)| = 2. The path $v_1 - v_2 - \dots - v_n$ uses n − 1 such edges and connects every vertex, so the MST weight is 2(n − 1) = 2n − 2. (GATE CS 2006.)

   **Why it is right:** A *Minimum Spanning Tree* (MST) connects all n vertices with n − 1 edges and the least total weight. Here every edge weight is 2|i − j|, and since i ≠ j, the smallest possible weight of any edge is 2 (when |i − j| = 1).
   - Any spanning tree needs n − 1 edges.
   - Every edge weighs at least 2, so any spanning tree weighs at least 2(n − 1).
   - The path through consecutive vertices reaches this lower bound exactly.

   So 2n − 2 is both possible and the minimum. Example: n = 4 gives edges $v_1v_2$, $v_2v_3$, $v_3v_4$, each 2, total 6 = 2(4) − 2.

   **Why the other options are wrong:**
   - (a) n – 1 is the number of edges in the MST, not its weight; each edge weighs 2, not 1.
   - (c) $\binom{n}{2}$ is the number of edges in the complete graph, not the MST weight.
   - (d) n² is far too large and does not match any tree.

   **Remember for the exam:**
   - Any spanning tree on n vertices has exactly n − 1 edges.
   - A complete graph $K_n$ has n(n − 1)/2 edges and $n^{n-2}$ spanning trees.
   - A related GATE 2020 version with weight |i − j| on 100 vertices gives MST weight 99.

   </blockquote>
   </details>

16. **Which one of the following statements is false?** *[nipu bhai mcq 168]*  
   (a) Optimal binary search tree construction can be performed efficiently using dynamic programming.  
   (b) Breadth-first search cannot be used to find connected components of a graph  
   (c) Given the prefix and postfix walks of a binary tree. the binary tree cannot be uniquely reconstructed.  
   (d) Depth-first search can be used to find the connected components of a graph.

   answer: b — Breadth-first search cannot be used to find connected components of a graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b).** The false statement is "Breadth-first search cannot be used to find connected components of a graph". BFS can find them: start a BFS from any unvisited vertex, and every vertex it reaches is in the same component. Repeat from the next unvisited vertex until none are left.

   **Why it is right:** The question asks for the **false** statement. Both BFS and DFS reach exactly the vertices that are connected to the start vertex. So each run of either traversal marks one *connected component* (a largest set of vertices where every vertex can reach every other). Counting the runs gives the number of components, in O(V + E) time. Therefore (b) is false and (d) is true.

   **Why the other options are true (so not the answer):**
   - (a) True. An *Optimal Binary Search Tree* (a BST with the smallest expected search cost for given key frequencies) is a standard dynamic programming problem, solved in O(n³), or O(n²) with Knuth's speed-up.
   - (c) True. Preorder (prefix) and postorder (postfix) walks together do not fix a general binary tree. For example, a root with only a left child and a root with only a right child give the same preorder and the same postorder. A tree can be uniquely built only if one of the walks is inorder (or the tree is *full*, where each node has 0 or 2 children).
   - (d) True. DFS finds connected components in the same way as BFS.

   **Remember for the exam:**
   - Unique binary tree reconstruction: Inorder + Preorder, or Inorder + Postorder, or Inorder + Level-order. Preorder + Postorder works only for a full binary tree.
   - Components in an undirected graph: BFS, DFS or Union-Find. Strongly connected components in a directed graph: Kosaraju's or Tarjan's algorithm.
   - Classic DP problems: Optimal BST, Matrix Chain Multiplication, 0/1 Knapsack, Longest Common Subsequence, Floyd-Warshall.

   </blockquote>
   </details>

17. **The number of spanning trees for a complete graph with seven vertices is** *[nipu bhai mcq 170]*  
   (a) 2$^5$  
   (b) 7$^5$  
   (c) 3$^5$  
   (d) 2$^2$×5

   answer: b — 7$^5$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 7⁵.** By *Cayley's formula*, a complete graph $K_n$ has $n^{n-2}$ different spanning trees. For n = 7 this is $7^{7-2} = 7^5 = 16807$.

   **Why it is right:** A *complete graph* $K_n$ has an edge between every pair of its n vertices. A *spanning tree* picks n − 1 of those edges so that all vertices are connected and there is no cycle. Cayley's formula counts how many such trees exist on n labelled vertices: $n^{n-2}$.

   Quick checks:
   - $K_3$ (a triangle): $3^1 = 3$ spanning trees — remove any one of the 3 edges.
   - $K_4$: $4^2 = 16$ spanning trees.
   - $K_7$: $7^5 = 16807$.

   **Why the other options are wrong:**
   - (a) 2⁵ = 32 uses the wrong base.
   - (c) 3⁵ = 243 uses the wrong base.
   - (d) 2² × 5 = 20 has no relation to the formula.

   **Remember for the exam:**
   - Spanning trees of $K_n$: $n^{n-2}$ (Cayley).
   - Edges in $K_n$: n(n − 1)/2. For $K_7$: 21 edges.
   - Edges in any spanning tree of n vertices: n − 1.
   - Spanning trees of a cycle $C_n$: n.
   - Spanning trees of complete bipartite $K_{m,n}$: $m^{n-1} \cdot n^{m-1}$.
   - For a general graph, the count comes from *Kirchhoff's matrix-tree theorem*.

   </blockquote>
   </details>

18. **What type of graph edges does Dijkstra's Algorithm not handle correctly?** *[nipu bhai mcq 174]*  
   (a) Parallel edges  
   (b) Negative weights  
   (c) Zero-weight edges  
   (d) All of the above

   answer: b — Negative weights  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Negative weights.** Dijkstra's algorithm marks a vertex as "done" as soon as it is taken out of the priority queue and never looks at it again. A negative edge found later could make a shorter path to that vertex, so Dijkstra can give a wrong answer.

   **Why it is right:** Dijkstra's algorithm is *greedy*: at each step it picks the unfinished vertex with the smallest known distance and treats that distance as final. This is safe only if adding more edges can never make a path shorter, which is true when all weights are zero or positive. With a negative edge, a longer-looking path can end up cheaper, and the "final" distance may be wrong.

   Small example: edges S→A = 2, S→B = 5, B→A = −4. Dijkstra finalizes A with distance 2 first, but the real shortest path S→B→A costs 5 − 4 = 1.

   **Why the other options are wrong:**
   - (a) Parallel edges (two edges between the same pair) cause no problem; the cheaper one simply wins during relaxation.
   - (c) Zero-weight edges are fine, because they never make a path shorter than an already finalized one.
   - (d) Since (a) and (c) are handled correctly, "All of the above" is wrong.

   **Remember for the exam:**
   - Negative edges → use **Bellman-Ford**, O(VE). It also detects negative cycles.
   - All-pairs with negative edges (no negative cycle) → **Floyd-Warshall**, O(V³).
   - With a *negative cycle* reachable from the source, shortest paths are undefined; no algorithm can give them.
   - Dijkstra with a binary heap: O((V + E) log V).

   </blockquote>
   </details>

19. **The data structure primarily used to implement Dijkstra's Algorithm is ____.** *[nipu bhai mcq 176]*  
   (a) Stack  
   (b) ArrayList  
   (c) Priority Queue  
   (d) Linked List

   answer: c — Priority Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Priority Queue.** At every step Dijkstra's algorithm needs the unvisited vertex with the smallest tentative distance. A *priority queue*, usually built as a *min-heap*, gives that vertex quickly in O(log V) time.

   **Why it is right:** A *priority queue* is a collection where each item has a priority, and the item with the highest priority (here, the smallest distance) is always removed first. Dijkstra's algorithm works like this:
   - Put the source in the priority queue with distance 0.
   - Remove the vertex with the smallest distance.
   - *Relax* its edges: if going through it gives a neighbour a shorter distance, update that distance and push the neighbour into the queue.
   - Repeat until the queue is empty.

   With a binary min-heap, each insert or remove costs O(log V), so the whole algorithm runs in O((V + E) log V).

   **Why the other options are wrong:**
   - (a) A stack returns the most recently added item (LIFO), not the smallest distance. It is used by DFS.
   - (b) An ArrayList could store distances, but finding the minimum means scanning the whole list, O(V) each time.
   - (d) A linked list has the same problem: finding the minimum is a slow linear scan.

   **Remember for the exam:**

   | Algorithm | Main data structure |
   |---|---|
   | BFS | Queue |
   | DFS | Stack / recursion |
   | Dijkstra | Priority queue (min-heap) |
   | Prim | Priority queue (min-heap) |
   | Kruskal | Disjoint set (union-find) |
   | Floyd-Warshall | 2-D distance matrix |

   </blockquote>
   </details>

20. **The best-case time complexity of Dijkstra's Algorithm is ____.** *[nipu bhai mcq 176]*  
   (a) O(V^2)  
   (b) O(E + V)  
   (c) O(V + E log V)  
   (d) O(E log V)

   answer: d — O(E log V)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) O(E log V).** With the usual binary-heap priority queue, Dijkstra's algorithm runs in O(E log V) on a connected graph, and even in the best case it still has to do heap operations for the vertices and edges, so the bound stays O(E log V).

   **Why it is right:** Dijkstra's algorithm takes each of the V vertices out of a min-heap once and may update the distance of a neighbour once for each of the E edges. Each heap operation costs O(log V). This gives O((V + E) log V). In a connected graph E ≥ V − 1, so the V term is absorbed and the bound is written as O(E log V). Analyses of Dijkstra note that the binary-heap version has the same O(E log V) form in the best and worst case; the cases differ only in how many decrease-key updates happen.

   This question is loosely worded: "best case" usually means a particular input, but here it is meant as the best standard implementation taught in most courses.

   **Why the other options are wrong:**
   - (a) O(V²) is the simple array / adjacency-matrix version, which is slower on sparse graphs.
   - (b) O(E + V) is only a lower bound (you must read the whole graph); Dijkstra cannot reach it because it has to keep vertices in sorted order of distance.
   - (c) O(V + E log V) is not a standard bound for Dijkstra; the Fibonacci-heap bound is O(E + V log V), with the log on the V term.

   **Remember for the exam:**

   | Implementation | Time |
   |---|---|
   | Array / adjacency matrix | O(V²) |
   | Binary heap | O((V + E) log V) ≈ O(E log V) |
   | Fibonacci heap | O(E + V log V) |

   - Space: O(V) for distances plus the graph.
   - Works only with non-negative edge weights.

   </blockquote>
   </details>

21. **One of the best applications of Dijkstra's Algorithm is____.** *[nipu bhai mcq 176]*  
   (a) Google Maps  
   (b) Predicting weather patterns  
   (c) Sorting a list of numbers  
   (d) None of the above

   answer: a — Google Maps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Google Maps.** Map and GPS navigation apps must find the shortest or fastest route between two places on a road network. This is a *shortest path* problem, which is exactly what Dijkstra's algorithm solves.

   **Why it is right:** A road map can be modelled as a *weighted graph*: places (junctions) are vertices, roads are edges, and the edge weight is the distance or travel time. Dijkstra's algorithm finds the cheapest path from a start vertex to every other vertex, as long as weights are not negative, which is always true for distances and times. Real navigation systems use faster versions built on the same idea, such as A* search, but Dijkstra's algorithm is the classic textbook example.

   **Why the other options are wrong:**
   - (b) Predicting weather patterns uses statistical and physics-based models, not shortest paths.
   - (c) Sorting a list of numbers uses sorting algorithms such as merge sort or quick sort.
   - (d) "None of the above" is wrong because (a) is a real application.

   **Remember for the exam:**
   - Applications of Dijkstra's algorithm: GPS / map routing, network routing protocols such as **OSPF** (Open Shortest Path First, a link-state protocol), finding the cheapest flight connections, robot path planning.
   - Distance-vector routing protocols such as **RIP** are based on the Bellman-Ford idea instead.
   - A* search = Dijkstra + a *heuristic* (a guess of the remaining distance) to reach the goal faster.
   - Dijkstra is greedy and does not work with negative edge weights.

   </blockquote>
   </details>

22. **What is the primary goal of Kruskal's Algorithm?** *[nipu bhai mcq 176]*  
   (a) To find the shortest path between two vertices  
   (b) To find the minimum spanning tree for a connected weighted graph  
   (c) To sort all edges of a graph in descending order  
   (d) To traverse a graph using a depth-first search

   answer: b — To find the minimum spanning tree for a connected weighted graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To find the minimum spanning tree for a connected weighted graph.** Kruskal's algorithm picks edges from lightest to heaviest and keeps each one that does not form a cycle, until it has a tree that connects every vertex with the least total weight.

   **Why it is right:** A *spanning tree* of a connected graph includes every vertex, has no cycle, and has exactly V − 1 edges. A *Minimum Spanning Tree* (MST) is the spanning tree whose total edge weight is the smallest. Kruskal's steps:
   - Sort all edges by weight, smallest first.
   - Take the next edge. If its two ends are already connected (checked with a *union-find* structure), skip it because it would make a cycle; otherwise add it.
   - Stop when V − 1 edges are chosen.

   **Why the other options are wrong:**
   - (a) Shortest path between two vertices is solved by Dijkstra, Bellman-Ford or BFS (unweighted), not Kruskal. An MST does not always contain the shortest path between two given vertices.
   - (c) Kruskal sorts edges in *ascending* order, and sorting is only a step, not the goal.
   - (d) Kruskal does not do a depth-first traversal.

   **Remember for the exam:**
   - MST algorithms: **Kruskal**, **Prim**, **Borůvka**. All are greedy.
   - Kruskal: edge-based, uses sorting + disjoint set, O(E log V), good for sparse graphs.
   - Prim: vertex-based, grows one tree, O(V²) with a matrix or O(E log V) with a heap, good for dense graphs.
   - An MST has V − 1 edges. If the graph is not connected, Kruskal gives a *minimum spanning forest*.

   </blockquote>
   </details>

23. **Kruskal algorithm is considered a ____.** *[nipu bhai mcq 177]*  
   (a) Greedy algorithm  
   (b) Brute force approach  
   (c) Two-pointer approach  
   (d) None of the above

   answer: a — Greedy algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Greedy algorithm.** At each step Kruskal's algorithm takes the cheapest edge that does not form a cycle, without ever going back to change that choice. Making the best local choice at each step is the definition of a *greedy* algorithm.

   **Why it is right:** A *greedy algorithm* builds a solution piece by piece and always picks the option that looks best right now. For many problems this fails, but for the Minimum Spanning Tree it is proven to give the best overall answer, thanks to the *cut property*: the lightest edge crossing any division of the vertices into two groups is always safe to add. Kruskal sorts the edges and greedily adds the lightest safe one, using a union-find structure to detect cycles.

   **Why the other options are wrong:**
   - (b) Brute force would try all possible spanning trees; a complete graph of n vertices has $n^{n-2}$ of them, which is far too many.
   - (c) Two-pointer is an array technique (two indices moving toward each other), unrelated to MSTs.
   - (d) "None of the above" is wrong because (a) is correct.

   **Remember for the exam:**

   | Greedy algorithms | Dynamic programming algorithms |
   |---|---|
   | Kruskal, Prim (MST) | Floyd-Warshall |
   | Dijkstra (shortest path) | Bellman-Ford |
   | Huffman coding | 0/1 Knapsack |
   | Fractional knapsack | Longest Common Subsequence |
   | Activity selection | Matrix Chain Multiplication |

   - Two properties make greedy work: *greedy-choice property* and *optimal substructure*.

   </blockquote>
   </details>

24. **What happens if adding an edge creates a cycle in the spanning tree?** *[nipu bhai mcq 177]*  
   (a) The edge is added to the spanning tree  
   (b) The algorithm restarts  
   (c) The edge is discarded  
   (d) The edge's weight is increased

   answer: c — The edge is discarded  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The edge is discarded.** A spanning tree must not contain any cycle. So in Kruskal's algorithm, if adding an edge would close a cycle, that edge is simply skipped and the algorithm moves on to the next edge.

   **Why it is right:** A *cycle* is a path that starts and ends at the same vertex. A tree has no cycle by definition. Kruskal's algorithm checks every edge in order of weight using a *disjoint-set (union-find)* structure:
   - `find(u)` tells which group (tree) vertex u belongs to.
   - If `find(u) == find(v)`, u and v are already connected, so the edge (u, v) would make a cycle: discard it.
   - Otherwise, add the edge and `union(u, v)` to merge the two groups.

   The discarded edge is never looked at again, because a heavier edge that makes a cycle can never be part of the MST.

   **Why the other options are wrong:**
   - (a) Adding it would create a cycle, so the result would no longer be a tree.
   - (b) The algorithm does not restart; it just continues with the next edge.
   - (d) Edge weights are input data and are never changed by the algorithm.

   **Remember for the exam:**
   - Kruskal stops after selecting V − 1 edges.
   - Cycle check uses union-find; with *union by rank* and *path compression*, each operation is nearly O(1).
   - *Cycle property*: the heaviest edge on any cycle is never in the MST (when weights are distinct).
   - Prim's algorithm avoids cycles differently: it only adds edges from the tree to a vertex *not yet* in the tree.

   </blockquote>
   </details>

25. **In BFS, what condition indicates the presence of a cycle in an undirected graph?** *[nipu bhai mcq 177]*  
   (a) If a node is visited twice during traversal.  
   (b) If the graph is connected.  
   (c) If the graph has more edges than vertices.  
   (d) If a node has no adjacent nodes.

   answer: a — If a node is visited twice during traversal.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) If a node is visited twice during traversal.** In BFS on an undirected graph, a cycle exists if we reach a neighbour that is **already visited and is not the parent** of the current node. That means there are two different paths to the same node, which is a cycle. Option (a) is the loose wording of this rule.

   **Why it is right:** BFS (Breadth-First Search) explores level by level with a queue. We store each node together with its *parent* — the node from which we discovered it. When we look at the neighbours of the current node:
   - If a neighbour is unvisited, mark it visited, record its parent, and add it to the queue.
   - If a neighbour is already visited **and** is not the parent, we have found a second route to it, so the graph has a cycle.

   The parent check is needed because in an undirected graph every edge u–v appears in both u's and v's lists; seeing the parent again is not a cycle.

   **Why the other options are wrong:**
   - (b) A connected graph can be a tree, which has no cycle.
   - (c) More edges than vertices does guarantee a cycle, but this is a counting fact (any graph with E ≥ V has a cycle), not a condition BFS checks during traversal.
   - (d) A node with no neighbours is an isolated vertex; it says nothing about cycles.

   **Remember for the exam:**
   - Undirected graph cycle detection: BFS or DFS with parent check, or union-find. Time O(V + E).
   - Directed graph cycle detection: DFS with a recursion stack (a *back edge* means a cycle), or Kahn's algorithm (if not all vertices get removed, there is a cycle).
   - A tree with V vertices has V − 1 edges and no cycle.

   </blockquote>
   </details>

26. **Fill in the blank: BFS is particularly useful for finding the ____ in an unweighted graph.** *[nipu bhai mcq 177]*  
   (a) Shortest path  
   (b) Longest path  
   (c) Minimal spanning tree  
   (d) Maximum flow

   answer: a — Shortest path  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Shortest path.** BFS explores a graph level by level: first all nodes 1 edge away, then 2 edges away, and so on. So the first time BFS reaches a node, it has used the fewest possible edges — the shortest path in an *unweighted* graph.

   **Why it is right:** In an *unweighted graph* every edge counts as 1, so the shortest path is the one with the fewest edges. BFS uses a queue, so all nodes at distance d are processed before any node at distance d + 1. When a node is first discovered, its distance is set to (parent's distance + 1), and that value is already the smallest possible. Running time is O(V + E).

   **Why the other options are wrong:**
   - (b) Longest path is a hard problem (NP-hard) in general graphs; BFS does not solve it.
   - (c) A minimum spanning tree is found with Prim's or Kruskal's algorithm. In an unweighted graph any BFS tree is a spanning tree, but the term MST is used for weighted graphs.
   - (d) Maximum flow is solved by Ford-Fulkerson / Edmonds-Karp. Edmonds-Karp uses BFS inside it, but BFS alone does not find maximum flow.

   **Remember for the exam:**

   | Graph type | Shortest path algorithm |
   |---|---|
   | Unweighted | BFS, O(V + E) |
   | Weights 0 or 1 | 0-1 BFS with a deque |
   | Non-negative weights | Dijkstra |
   | Negative weights | Bellman-Ford |
   | All pairs | Floyd-Warshall |
   | DAG | Topological sort + relax, O(V + E) |

   </blockquote>
   </details>

27. **Which of the following is NOT an application of Breadth-First Search (BFS)?** *[nipu bhai mcq 177]*  
   (a) Shortest path finding in an unweighted graph  
   (b) Topological sorting in a directed acyclic graph  
   (c) Level order traversal of a binary tree  
   (d) Finding the minimum spanning tree

   answer: d — Finding the minimum spanning tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Finding the minimum spanning tree.** A Minimum Spanning Tree (MST) of a weighted graph is found with Prim's or Kruskal's algorithm, which choose edges by weight. Plain BFS ignores weights, so it is not the tool for this job.

   **Why it is right:** BFS (Breadth-First Search) visits nodes level by level using a queue, treating every edge the same. Its standard uses depend only on the number of edges, not their weights:
   - (a) Shortest path in an unweighted graph — the first time BFS reaches a node, it has used the fewest edges.
   - (b) Topological sorting — *Kahn's algorithm* is a BFS-style method: put all vertices with in-degree 0 into a queue, remove them one by one, and lower the in-degree of their neighbours.
   - (c) Level-order traversal of a binary tree is exactly BFS on a tree.

   An MST needs the cheapest total weight, so it needs a greedy choice by weight. (In a graph where every edge has the same weight, any BFS tree happens to be an MST, but that is a special case.)

   **Remember for the exam:**
   - BFS applications: shortest path (unweighted), level-order traversal, connected components, bipartite check, cycle detection, web crawlers, peer-to-peer networks, social network "friends within k steps", Edmonds-Karp max flow.
   - DFS applications: topological sort, strongly connected components, detecting cycles, finding bridges and articulation points, maze solving.
   - MST algorithms: Prim, Kruskal, Borůvka.

   </blockquote>
   </details>

28. **What is the primary purpose of the Floyd-Warshall algorithm?** *[nipu bhai mcq 177]*  
   (a) To find the shortest path from a single source to all other nodes  
   (b) To find the shortest path from a single source to a single destination  
   (c) To find the shortest paths between all pairs of nodes  
   (d) To find the longest paths between all pairs of nodes

   answer: c — To find the shortest paths between all pairs of nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) To find the shortest paths between all pairs of nodes.** The Floyd-Warshall algorithm fills a V × V table where entry [i][j] ends up as the shortest distance from vertex i to vertex j, for every pair at once.

   **Why it is right:** Floyd-Warshall is a *dynamic programming* algorithm (it builds the full answer from smaller answers). It starts with the direct edge weights (∞ if there is no edge, 0 on the diagonal). Then it lets each vertex k act as a possible middle stop:

   ```text
   for k in 1..V:
       for i in 1..V:
           for j in 1..V:
               dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
   ```

   Three nested loops give O(V³) time and O(V²) space. It works with negative edge weights but not with negative cycles; a negative value on the diagonal (dist[i][i] < 0) reveals a negative cycle.

   **Why the other options are wrong:**
   - (a) Single source to all others is the job of Dijkstra or Bellman-Ford.
   - (b) Single source to single destination is usually solved with Dijkstra (stopping early) or A* search.
   - (d) Longest paths are not what Floyd-Warshall computes; longest simple path is NP-hard in general.

   **Remember for the exam:**
   - Floyd-Warshall: all pairs, O(V³), dynamic programming, handles negative edges.
   - Warshall's algorithm: the same triple loop with AND/OR, gives *transitive closure* (reachability).
   - Johnson's algorithm: all pairs, better for sparse graphs, uses Bellman-Ford + Dijkstra.
   - Running Dijkstra from every vertex also gives all pairs, but only with non-negative weights.

   </blockquote>
   </details>

29. **Which algorithm is commonly used for finding the shortest path in a graph with negative edge weights?** *[nipu bhai mcq 177]*  
   (a) Dijkstra's Algorithm  
   (b) Bellman-Ford Algorithm  
   (c) Kruskal's Algorithm  
   (d) Prim's Algorithm

   answer: b — Bellman-Ford Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Bellman-Ford Algorithm.** Bellman-Ford finds single-source shortest paths even when some edges have negative weights, and it can also tell if the graph has a negative cycle.

   **Why it is right:** Bellman-Ford *relaxes* every edge again and again. Relaxing an edge u → v with weight w means: if dist[u] + w < dist[v], set dist[v] = dist[u] + w. A shortest simple path has at most V − 1 edges, so repeating the relaxation of all edges V − 1 times is enough to get every correct distance. Unlike Dijkstra, it never "locks" a vertex early, so a negative edge found later can still fix a distance. After V − 1 rounds, one more round is done: if any distance still decreases, a *negative cycle* (a cycle whose total weight is below zero) exists. Time: O(V·E).

   **Why the other options are wrong:**
   - (a) Dijkstra's algorithm finalizes a vertex as soon as it is picked, so a later negative edge can make its answer wrong.
   - (c) Kruskal's algorithm finds a minimum spanning tree, not shortest paths.
   - (d) Prim's algorithm also finds a minimum spanning tree.

   **Remember for the exam:**

   | | Dijkstra | Bellman-Ford |
   |---|---|---|
   | Negative edges | No | Yes |
   | Detects negative cycle | No | Yes |
   | Method | Greedy | Dynamic programming (relax V − 1 times) |
   | Time | O((V + E) log V) | O(VE) |

   - Distance-vector routing protocols such as RIP are based on Bellman-Ford; OSPF uses Dijkstra.
   - Floyd-Warshall also handles negative edges, for all pairs.

   </blockquote>
   </details>

30. **Prim's algorithm starts with an arbitrary vertex and grows the MST by adding the ____ edge that connects a vertex in the MST to a vertex outside the MST.** *[nipu bhai mcq 177]*  
   (a) Longest  
   (b) Shortest  
   (c) Heaviest  
   (d) Lightest

   answer: d — Lightest  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Lightest.** Prim's algorithm grows the Minimum Spanning Tree (MST) by always adding the minimum-weight, or *lightest*, edge that joins a vertex already in the tree to a vertex not yet in the tree.

   **Why it is right:** Prim's algorithm keeps two groups of vertices: those already in the tree and those outside. The edges between the two groups form a *cut*. By the *cut property*, the lightest edge crossing a cut is always safe to add to an MST. So Prim's steps are:
   - Start from any vertex.
   - Among all edges from the tree to an outside vertex, pick the lightest one and add it with its new vertex.
   - Repeat until all V vertices are in the tree (V − 1 edges).

   A priority queue (min-heap) is used to find the lightest crossing edge fast, giving O(E log V); with an adjacency matrix and simple arrays it is O(V²).

   **Why the other options are wrong:**
   - (a) Longest edge would increase the total weight, the opposite of the goal.
   - (b) "Shortest" is sometimes used loosely for "smallest weight", but the standard textbook term is the *light* (lightest) edge, so (d) is the precise answer.
   - (c) Heaviest edge is the opposite of what Prim chooses.

   **Remember for the exam:**
   - Prim: vertex-based, one growing tree, good for dense graphs.
   - Kruskal: edge-based, sorts all edges, may build a forest first, good for sparse graphs.
   - Both are greedy and give the same total MST weight.
   - Prim's algorithm is very similar to Dijkstra's; the difference is that Prim's key is the single edge weight, while Dijkstra's key is the total distance from the source.

   </blockquote>
   </details>

31. **What is the time complexity of Kruskal's algorithm?** *[nipu bhai mcq 178]*  
   (a) O(log V)  
   (b) O(E log V)  
   (c) O(E$^2$)  
   (d) O(V log E)

   answer: b — O(E log V)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(E log V).** The slowest step of Kruskal's algorithm is sorting the E edges by weight, which costs O(E log E), and O(E log E) is the same as O(E log V).

   **Kruskal's algorithm** builds a *minimum spanning tree* (MST), a set of edges that connects all vertices with the smallest total weight and no cycle. It works in three steps:
   - Sort all edges from lightest to heaviest.
   - Take the edges one by one. Add an edge if it does not form a cycle; skip it if it does.
   - Stop when the tree has V − 1 edges.

   The cycle check uses a *Disjoint Set Union* (DSU, also called union-find) structure. With path compression and union by rank, each check is almost O(1). So sorting dominates: O(E log E).

   Why is O(E log E) equal to O(E log V)? A simple graph has at most V² edges, so log E ≤ log V² = 2 log V. The constant 2 disappears in Big-O.

   **Why the other options are wrong:**
   - (a) O(log V): far too small; just reading all edges already takes O(E).
   - (c) O(E²): this would mean comparing every edge with every other edge, which Kruskal never does.
   - (d) O(V log E): it ignores the E edges that must be sorted.

   **Remember for the exam:**

   | Algorithm | Problem | Time |
   |---|---|---|
   | Kruskal | MST | O(E log E) = O(E log V) |
   | Prim (binary heap) | MST | O(E log V) |
   | Prim (adjacency matrix) | MST | O(V²) |
   | Dijkstra (binary heap) | Single-source shortest path | O((V + E) log V) |
   | Bellman-Ford | Single-source, negative edges allowed | O(VE) |

   - Kruskal is greedy and works edge by edge; it suits *sparse* graphs (few edges).
   - Space used by Kruskal: O(V + E).

   </blockquote>
   </details>

32. **How many times the for loop in the Bellman Ford Algorithm gets executed?** *[nipu bhai mcq 179]*  
   (a) V times  
   (b) V-1  
   (c) E  
   (d) E-1

   answer: b — V-1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) V-1.** Bellman-Ford relaxes every edge V − 1 times, because a shortest path without a cycle can have at most V − 1 edges.

   **Bellman-Ford** finds the shortest distance from one source vertex to every other vertex. It also works when some edges have *negative weights*.

   The key operation is *relaxation*. For an edge u → v with weight w, if `dist[u] + w < dist[v]`, we update `dist[v] = dist[u] + w`. In other words, we check whether going through u gives a shorter way to reach v.

   The main loop runs V − 1 times, and each pass relaxes all E edges. After pass i, every shortest path that uses at most i edges is correct. A simple path through V vertices uses at most V − 1 edges, so V − 1 passes are enough.

   After the main loop, the algorithm makes **one extra pass**. If any distance still gets smaller, the graph has a *negative weight cycle* (a cycle whose total weight is below zero), and no shortest path exists.

   **Why the other options are wrong:**
   - (a) V times: the V-th pass is only the extra check for a negative cycle, not part of the main loop.
   - (c) E: the inner loop runs over the E edges, but the outer loop runs V − 1 times.
   - (d) E-1: the number of passes depends on the vertices, not on the edges.

   **Remember for the exam:**
   - Time complexity: O(V × E). Space: O(V).
   - It can detect a negative weight cycle; Dijkstra cannot.
   - It is treated as a *dynamic programming* algorithm: the answer for "at most i edges" is built from the answer for "at most i − 1 edges".
   - Dijkstra is faster, O((V + E) log V), but needs non-negative weights.

   </blockquote>
   </details>

33. **Prim's algorithm is also known as ______** *[nipu bhai mcq 179]*  
   (a) Dijkstra–Scholten algorithm  
   (b) Borůvka's algorithm  
   (c) Floyd–Warshall algorithm  
   (d) DJP Algorithm

   answer: d — DJP Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) DJP Algorithm.** Prim's algorithm was found by three people separately — Jarník (1930), Prim (1957) and Dijkstra (1959) — so it is also called the DJP algorithm.

   **Prim's algorithm** builds a *minimum spanning tree* (MST) — the cheapest set of edges that connects every vertex without forming a cycle. It starts from any one vertex. At each step it adds the cheapest edge that joins a vertex already in the tree to a vertex not yet in the tree. This "pick the cheapest now" rule makes it a *greedy* algorithm.

   The Czech mathematician Vojtěch Jarník described the method first, in 1930. Robert Prim rediscovered it in 1957, and Edsger Dijkstra published it again in 1959. So books call it Jarník's algorithm, the Prim–Jarník algorithm, the Prim–Dijkstra algorithm, or the **DJP algorithm**.

   **Why the other options are wrong:**
   - (a) Dijkstra–Scholten algorithm: a method for detecting when a distributed computation has finished; it has nothing to do with MSTs.
   - (b) Borůvka's algorithm: a different MST algorithm (1926). It grows many trees at once and joins them.
   - (c) Floyd–Warshall algorithm: an all-pairs shortest path algorithm based on dynamic programming.

   **Remember for the exam:**

   | Algorithm | Also called / note |
   |---|---|
   | Prim | Jarník, Prim–Jarník, DJP; grows one tree vertex by vertex |
   | Kruskal | Sorts edges; uses union-find to avoid cycles |
   | Borůvka | Oldest MST method (1926); also called Sollin's algorithm |
   | Dijkstra | Shortest paths, not MST; its structure is very close to Prim's |

   - Prim and Kruskal both give an MST with V − 1 edges.
   - Prim suits *dense* graphs; Kruskal suits *sparse* graphs.

   </blockquote>
   </details>

34. **Undirected weighted graph: AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3. The weight of its minimum spanning tree is** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 13  
   (c) 12  
   (d) 11

   answer: d — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 11.** Kruskal's algorithm picks AC (1), BC (2), DE (3) and BD (5), and 1 + 2 + 3 + 5 = 11.

   A *minimum spanning tree* (MST) connects all vertices with the smallest possible total weight and no cycle. The graph has 5 vertices (A, B, C, D, E), so the MST has exactly 5 − 1 = 4 edges.

   **Kruskal's method, step by step.** Sort the edges by weight: AC=1, BC=2, DE=3, AB=4, BD=5, CD=8, CE=10.

   | Step | Edge | Weight | Decision | Groups after the step |
   |---|---|---|---|---|
   | Step 1 | AC | 1 | take | {A,C} {B} {D} {E} |
   | Step 2 | BC | 2 | take | {A,B,C} {D} {E} |
   | Step 3 | DE | 3 | take | {A,B,C} {D,E} |
   | Step 4 | AB | 4 | skip — A and B are already joined (cycle A-B-C) | same |
   | Step 5 | BD | 5 | take | {A,B,C,D,E} |

   We now have 4 edges, so we stop. Total = 1 + 2 + 3 + 5 = **11**.

   **Why the other options are wrong:**
   - (a) 10: this is AC + BC + DE + AB (1 + 2 + 3 + 4), but AB closes the cycle A-B-C and D, E are left cut off, so it is not a tree.
   - (b) 13: this is a heavier tree, for example AC + AB + DE + BD (1 + 4 + 3 + 5), which uses AB instead of the cheaper BC.
   - (c) 12: no correct run of Kruskal or Prim gives 12; the minimum is 11.

   **Remember for the exam:**
   - An MST of a connected graph with V vertices always has V − 1 edges.
   - Kruskal: sort edges, take the cheapest that makes no cycle. Prim: grow one tree from a start vertex. Both give the same total weight.
   - If all edge weights are different, the MST is unique.
   - The MST is not the same as a shortest-path tree. Here the MST weight is 11, and by coincidence the shortest distance A → E is also 11.

   </blockquote>
   </details>

35. **In the same graph (AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3), the shortest distance from A to E is** *[nipu bhai mcq clouditorg exam]*  
   (a) 11  
   (b) 10  
   (c) 12  
   (d) 13

   answer: a — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 11.** The shortest distance from A to E is 11, reached either by A → C → E (1 + 10) or by A → C → B → D → E (1 + 2 + 5 + 3).

   We use **Dijkstra's algorithm**, which finds shortest distances from one source when all edge weights are non-negative. It always picks the unvisited vertex with the smallest known distance, fixes it, and then *relaxes* (tries to improve) its neighbours.

   Edges: AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3.

   | Step | Fix vertex | A | B | C | D | E |
   |---|---|---|---|---|---|---|
   | Start | — | 0 | ∞ | ∞ | ∞ | ∞ |
   | Step 1 | A (0) | 0 | 4 | 1 | ∞ | ∞ |
   | Step 2 | C (1) | 0 | min(4, 1+2) = 3 | 1 | 1+8 = 9 | 1+10 = 11 |
   | Step 3 | B (3) | 0 | 3 | 1 | min(9, 3+5) = 8 | 11 |
   | Step 4 | D (8) | 0 | 3 | 1 | 8 | min(11, 8+3) = 11 |
   | Step 5 | E (11) | 0 | 3 | 1 | 8 | 11 |

   So dist(A, E) = **11**. Two different paths give the same cost, so the distance is still 11.

   **Why the other options are wrong:**
   - (b) 10: this is only the weight of the single edge CE; you still need AC (1) to reach C first.
   - (c) 12 and (d) 13: these are costs of longer paths, for example A → B → D → E = 4 + 5 + 3 = 12.

   **Remember for the exam:**
   - Dijkstra needs all edge weights ≥ 0.
   - Each step fixes the vertex with the smallest current distance — a *greedy* choice.
   - Time: O(V²) with a simple array, O((V + E) log V) with a binary heap.
   - A shortest-path tree and a minimum spanning tree are different things; do not mix the two questions.

   </blockquote>
   </details>

36. **Prim's algorithm with a binary heap and adjacency lists runs in** *[nipu bhai mcq clouditorg exam]*  
   (a) O(V³)  
   (b) O(E log V)  
   (c) O(V + E)  
   (d) O(E²)

   answer: b — O(E log V)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(E log V).** With a binary heap, every edge can trigger one heap update that costs O(log V), so the total is O(E log V).

   **Prim's algorithm** grows a *minimum spanning tree* (MST) from one start vertex. At each step it adds the cheapest edge that connects the tree to a new vertex. To find that cheapest edge fast, we keep the waiting vertices in a *min-heap* (a priority queue where the smallest key is always on top).

   Cost of the steps with an adjacency list and a binary heap:
   - **Extract-min:** done V times, each O(log V) → O(V log V).
   - **Decrease-key / insert:** when we add a vertex, we look at all its edges. Over the whole run each edge is looked at a constant number of times, and each update costs O(log V) → O(E log V).

   Total = O((V + E) log V). For a connected graph E ≥ V − 1, so this is written as **O(E log V)**.

   **Why the other options are wrong:**
   - (a) O(V³): too slow; even a very naive Prim does not reach this.
   - (c) O(V + E): this is the cost of BFS or DFS, which do not need a priority queue.
   - (d) O(E²): no step of Prim compares every edge with every other edge.

   **Remember for the exam:**

   | Prim's implementation | Time |
   |---|---|
   | Adjacency matrix + simple array | O(V²) — best for dense graphs |
   | Adjacency list + binary heap | O(E log V) |
   | Adjacency list + Fibonacci heap | O(E + V log V) |

   - Prim is a *greedy* algorithm, like Kruskal and Dijkstra.
   - Dijkstra with a binary heap has the same O((V + E) log V) shape, because its code is almost the same as Prim's.

   </blockquote>
   </details>

37. **Kahn's algorithm for topological sorting repeatedly removes vertices with in-degree zero using a** *[nipu bhai mcq clouditorg exam]*  
   (a) Priority queue by weight  
   (b) Hash table of paths  
   (c) Queue  
   (d) Stack of edges

   answer: c — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Queue.** Kahn's algorithm keeps every vertex whose in-degree is 0 in a queue, takes them out one by one, and so builds the topological order in O(V + E) time.

   A *topological sort* of a *directed acyclic graph* (DAG — a directed graph with no cycle) is an ordering of the vertices where, for every edge u → v, u comes before v. Think of tasks and their prerequisites.

   The *in-degree* of a vertex is the number of edges coming into it. A vertex with in-degree 0 has no prerequisite left, so it can go next.

   **Kahn's algorithm:**
   - Step 1: Count the in-degree of every vertex.
   - Step 2: Put all vertices with in-degree 0 into a queue.
   - Step 3: Remove a vertex from the queue and add it to the answer. For each of its neighbours, reduce the in-degree by 1. If a neighbour's in-degree becomes 0, put it in the queue.
   - Step 4: Repeat until the queue is empty.

   If the answer has fewer than V vertices at the end, the graph has a cycle and no topological order exists.

   **Why the other options are wrong:**
   - (a) Priority queue by weight: topological sort does not use edge weights. (A priority queue is used only if you want, for example, the smallest-numbered order.)
   - (b) Hash table of paths: Kahn's algorithm never stores paths.
   - (d) Stack of edges: the DFS method for topological sort uses a stack of *vertices*, not edges; Kahn's method uses a queue.

   **Remember for the exam:**
   - Kahn's algorithm is the BFS-style method; the other method uses DFS and pushes a vertex onto a stack after all its descendants are finished.
   - Both methods run in O(V + E).
   - Topological sort exists only for a DAG.
   - A DAG can have more than one valid topological order.
   - Kahn's algorithm also detects a cycle.

   </blockquote>
   </details>

38. **Dijkstra's algorithm is used to find:** *[nipu bhai mcq clouditorg exam]*  
   (a) Maximum flow  
   (b) Topological order  
   (c) Minimum spanning tree  
   (d) Single-source shortest paths with non-negative weights

   answer: d — Single-source shortest paths with non-negative weights  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Single-source shortest paths with non-negative weights.** Dijkstra's algorithm finds the shortest distance from one start vertex to all other vertices, as long as no edge weight is negative.

   *Single-source* means there is one starting vertex (the source). Dijkstra keeps a distance value for every vertex, starting with 0 for the source and ∞ (infinity) for the others. At each step it picks the unvisited vertex with the smallest distance and marks it as final. Then it *relaxes* the edges leaving that vertex: if going through it gives a shorter route to a neighbour, the neighbour's distance is updated.

   Because it always takes the best-looking choice at the moment, Dijkstra is a **greedy** algorithm. This only works when weights are non-negative; a negative edge could make a "final" distance wrong later.

   **Why the other options are wrong:**
   - (a) Maximum flow: solved by Ford–Fulkerson or Edmonds–Karp.
   - (b) Topological order: found by Kahn's algorithm or DFS.
   - (c) Minimum spanning tree: found by Prim's or Kruskal's algorithm.

   **Remember for the exam:**

   | Problem | Algorithm |
   |---|---|
   | Single-source shortest path, weights ≥ 0 | Dijkstra |
   | Single-source shortest path, negative edges allowed | Bellman-Ford |
   | All-pairs shortest path | Floyd-Warshall |
   | Shortest path in an unweighted graph | BFS |
   | Minimum spanning tree | Prim, Kruskal |
   | Maximum flow | Ford–Fulkerson / Edmonds–Karp |

   - Dijkstra time: O(V²) with an array; O((V + E) log V) with a binary heap.
   - Dijkstra was published by Edsger W. Dijkstra in 1959.

   </blockquote>
   </details>

39. **Which is the odd one out?** *[nipu bhai mcq clouditorg exam]*  
   (a) Prim's minimum spanning tree algorithm  
   (b) Kruskal's minimum spanning tree algorithm  
   (c) Floyd-Warshall all-pairs shortest path algorithm  
   (d) Dijkstra's single-source shortest path algorithm

   answer: c — Floyd-Warshall all-pairs shortest path algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Floyd-Warshall all-pairs shortest path algorithm.** Floyd-Warshall is a *dynamic programming* algorithm, while Prim's, Kruskal's and Dijkstra's algorithms are all *greedy* algorithms.

   A **greedy** algorithm makes the best-looking choice at each step and never goes back on it:
   - Prim adds the cheapest edge that touches the growing tree.
   - Kruskal adds the cheapest edge in the whole graph that makes no cycle.
   - Dijkstra fixes the vertex with the smallest current distance.

   **Dynamic programming** (DP) solves a big problem by solving smaller *overlapping* sub-problems, storing their answers in a table, and reusing them. Floyd-Warshall keeps a V × V distance table. For each vertex k, it asks for every pair (i, j): "Is going through k shorter?" and updates `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`.

   There is a second difference too: Floyd-Warshall finds shortest paths between **all pairs** of vertices, while the other three work from one start point (or build one tree).

   **Why the other options are wrong:**
   - (a) Prim's MST: greedy.
   - (b) Kruskal's MST: greedy.
   - (d) Dijkstra's single-source shortest path: greedy.

   **Remember for the exam:**

   | Algorithm | Technique | Time |
   |---|---|---|
   | Prim | Greedy | O(E log V) |
   | Kruskal | Greedy | O(E log E) |
   | Dijkstra | Greedy | O((V + E) log V) |
   | Bellman-Ford | Dynamic programming | O(VE) |
   | Floyd-Warshall | Dynamic programming | O(V³) |

   - Floyd-Warshall works with negative edges but not with negative cycles.
   - Its space need is O(V²) for the distance table.

   </blockquote>
   </details>

40. **What is the time complexity of depth-first search (DFS) on a graph stored as an adjacency list? (V = number of vertices, E = number of edges)** *[nipu bhai mcq clouditorg exam]*  
   (a) O(V)  
   (b) O(V + E)  
   (c) O(E)  
   (d) O(V × E)

   answer: b — O(V + E)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(V + E).** DFS visits each vertex once and looks at each edge a constant number of times, so the total work is O(V + E).

   **Depth-first search (DFS)** goes as deep as possible along one path before it backs up and tries another path. It uses a stack, either an explicit one or the recursion call stack, and a `visited` array so that no vertex is processed twice.

   In an *adjacency list*, each vertex stores a list of its neighbours. When DFS visits a vertex, it scans only that vertex's list.
   - Each vertex is visited once → O(V).
   - All the lists together contain E entries for a directed graph and 2E for an undirected graph (each edge is stored at both ends) → O(E).

   Adding them gives **O(V + E)**.

   **Why the other options are wrong:**
   - (a) O(V): ignores the time spent scanning edges.
   - (c) O(E): ignores vertices that have no edges; they are still visited.
   - (d) O(V × E): this would mean scanning every edge for every vertex, which DFS never does.

   **Remember for the exam:**

   | Traversal | Adjacency list | Adjacency matrix | Data structure used |
   |---|---|---|---|
   | DFS | O(V + E) | O(V²) | Stack / recursion |
   | BFS | O(V + E) | O(V²) | Queue |

   - With an adjacency matrix, finding the neighbours of one vertex takes O(V), so the total becomes O(V²).
   - Space for DFS: O(V) for the visited array and the stack.
   - Uses of DFS: cycle detection, topological sort, connected components, finding bridges and articulation points.
   - BFS gives shortest paths in an unweighted graph; DFS does not.

   </blockquote>
   </details>

41. **Which algorithm is used to find shortest path in weighted graph without negative edges?** *[nipu bhai mcq clouditorg exam]*  
   (a) DFS  
   (b) BFS  
   (c) Dijkstra  
   (d) Prim

   answer: c — Dijkstra  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Dijkstra.** Dijkstra's algorithm finds the shortest paths from one source vertex in a weighted graph when no edge weight is negative.

   In a *weighted graph*, every edge has a number (cost, distance or time). The shortest path is the one with the smallest total weight, not the one with the fewest edges.

   Dijkstra starts with distance 0 at the source and ∞ everywhere else. It repeatedly picks the unvisited vertex with the smallest distance, marks it as final, and *relaxes* its edges — that is, it updates a neighbour's distance if the route through this vertex is shorter. This greedy rule is correct only when all weights are ≥ 0.

   **Why the other options are wrong:**
   - (a) DFS: explores deep paths first and ignores weights; it does not give shortest paths.
   - (b) BFS: gives shortest paths only in an *unweighted* graph (or when all weights are equal), because it counts edges, not weights.
   - (d) Prim: builds a minimum spanning tree, which connects all vertices cheaply; it is not a shortest-path algorithm.

   **Remember for the exam:**

   | Graph type | Shortest path algorithm |
   |---|---|
   | Unweighted | BFS — O(V + E) |
   | Weighted, weights ≥ 0 | Dijkstra — O((V + E) log V) with a heap |
   | Weighted, negative edges allowed | Bellman-Ford — O(VE) |
   | All pairs | Floyd-Warshall — O(V³) |
   | DAG (directed acyclic graph) | Topological sort + relaxation — O(V + E) |

   - Dijkstra cannot detect negative cycles; Bellman-Ford can.

   </blockquote>
   </details>

42. **Dijkstra's shortest path algorithm is NOT guaranteed to work correctly for graphs that contain:** *[nipu bhai mcq clouditorg exam]*  
   (a) Cycles  
   (b) Directed edges  
   (c) Negative weight edges  
   (d) Self-loops

   answer: c — Negative weight edges  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Negative weight edges.** Dijkstra marks a vertex's distance as final and never looks at it again, but a negative edge found later can make that "final" distance smaller, so the result can be wrong.

   Dijkstra is a *greedy* algorithm. At each step it takes the unvisited vertex with the smallest distance and fixes it. This is safe only if adding more edges to a path can never make it shorter. With non-negative weights that is true. With a negative edge it is false.

   **Small example.** Edges: S → A = 2, S → B = 5, B → A = −10.
   - Dijkstra fixes A first with distance 2, because 2 < 5.
   - Later it reaches B (distance 5), but A is already fixed.
   - The real shortest distance to A is 5 + (−10) = −5, so Dijkstra's answer of 2 is wrong.

   **Why the other options are wrong:**
   - (a) Cycles: Dijkstra works fine on graphs with cycles, as long as weights are non-negative.
   - (b) Directed edges: Dijkstra works on both directed and undirected graphs.
   - (d) Self-loops: a self-loop with a non-negative weight never shortens any path, so Dijkstra simply ignores its effect.

   **Remember for the exam:**
   - For graphs with negative edges, use **Bellman-Ford** (O(VE)); it also detects negative cycles.
   - If the graph has a *negative cycle* (a cycle with total weight below 0), no shortest path exists at all.
   - Floyd-Warshall handles negative edges (but not negative cycles) for all pairs.
   - Adding the same constant to every edge to remove negatives does **not** fix the problem, because paths with more edges get penalised more.

   </blockquote>
   </details>

43. **Which algorithm finds Minimum Spanning Tree?** *[nipu bhai mcq clouditorg exam]*  
   (a) Kruskal  
   (b) Dijkstra  
   (c) Bellman-Ford  
   (d) Floyd-Warshall

   answer: a — Kruskal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Kruskal.** Kruskal's algorithm builds a minimum spanning tree by taking the cheapest edges one by one, skipping any edge that would form a cycle.

   A *spanning tree* of a connected graph uses all the vertices and exactly V − 1 edges, with no cycle. A *minimum spanning tree* (MST) is the spanning tree with the smallest total edge weight. It is used for designing cheap networks, such as cables, roads or pipelines.

   **Kruskal's steps:**
   - Step 1: Sort all edges by weight, smallest first.
   - Step 2: Pick the next edge. If its two ends are already connected, skip it (it would make a cycle). Otherwise add it.
   - Step 3: Stop when V − 1 edges have been added.

   The cycle check uses a *union-find* (disjoint set) structure.

   **Why the other options are wrong:**
   - (b) Dijkstra: single-source shortest paths, not MST.
   - (c) Bellman-Ford: single-source shortest paths with negative edges allowed.
   - (d) Floyd-Warshall: shortest paths between all pairs of vertices.

   **Remember for the exam:**

   | MST algorithm | Idea | Time |
   |---|---|---|
   | Kruskal | Sort edges, add cheapest that makes no cycle | O(E log E) |
   | Prim | Grow one tree from a start vertex | O(E log V) with a heap |
   | Borůvka | Each component picks its cheapest outgoing edge | O(E log V) |

   - All three are greedy algorithms.
   - An MST has V − 1 edges; if all weights are distinct, the MST is unique.
   - The number of spanning trees of a complete graph with n vertices is n^(n−2) (Cayley's formula).

   </blockquote>
   </details>

44. **The number of spanning trees of the complete graph with 5 vertices is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 125  
   (b) 25  
   (c) 60  
   (d) 120

   answer: a — 125  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 125.** By Cayley's formula, a complete graph with n vertices has $n^{n-2}$ spanning trees, so with n = 5 we get $5^{3} = 125$.

   A *complete graph* $K_n$ has an edge between every pair of its n vertices. A *spanning tree* uses all n vertices and exactly n − 1 of the edges, with no cycle.

   **Cayley's formula** says the number of different (labelled) spanning trees of $K_n$ is $n^{n-2}$. Check with small cases:
   - n = 2: $2^0 = 1$ tree (the single edge).
   - n = 3: $3^1 = 3$ trees (drop any one side of the triangle).
   - n = 4: $4^2 = 16$ trees.
   - n = 5: $5^3 = 125$ trees.

   **Why the other options are wrong:**
   - (b) 25: this is $5^2$; the power must be n − 2 = 3, not 2.
   - (c) 60: this is $5!/2$, which counts something else (for example, the number of Hamiltonian paths in $K_5$).
   - (d) 120: this is 5!, the number of ways to arrange 5 vertices in a row.

   **Remember for the exam:**
   - Spanning trees of $K_n$ = $n^{n-2}$ (Cayley).
   - Edges in $K_n$ = n(n − 1)/2; for $K_5$ that is 10.
   - Edges in any spanning tree of an n-vertex graph = n − 1.
   - For a graph that is not complete, count spanning trees with *Kirchhoff's matrix-tree theorem* (any cofactor of the Laplacian matrix).
   - Spanning trees of a complete bipartite graph $K_{m,n}$ = $m^{n-1} \cdot n^{m-1}$.

   </blockquote>
   </details>

45. **Undirected weighted graph: AB=7, AC=9, AF=14, BC=10, BD=15, CD=11, CF=2, DE=6, EF=9. The shortest distance from A to E is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 21  
   (b) 24  
   (c) 20  
   (d) 22

   answer: c — 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 20.** Running Dijkstra's algorithm from A gives dist(E) = 20, using the path A → C → F → E = 9 + 2 + 9.

   This graph is the well-known example from the Wikipedia article on Dijkstra's algorithm, with A=1, B=2, C=3, D=4, E=5, F=6.

   ![Weighted undirected graph with six vertices numbered 1 to 6 and edge weights 7, 9, 14, 10, 15, 11, 2, 6 and 9, used to show Dijkstra's algorithm](images/algorithm-dijkstra-six-vertex-example-graph.gif)
   *Figure: The same graph with vertices numbered 1–6 (A=1, B=2, C=3, D=4, E=5, F=6). Source: Wikimedia Commons.*

   Dijkstra fixes the closest unvisited vertex each time and *relaxes* (tries to improve) its neighbours.

   | Step | Fix | A | B | C | D | E | F |
   |---|---|---|---|---|---|---|---|
   | Start | — | 0 | ∞ | ∞ | ∞ | ∞ | ∞ |
   | Step 1 | A (0) | 0 | 7 | 9 | ∞ | ∞ | 14 |
   | Step 2 | B (7) | 0 | 7 | min(9, 17) = 9 | 7+15 = 22 | ∞ | 14 |
   | Step 3 | C (9) | 0 | 7 | 9 | min(22, 9+11) = 20 | ∞ | min(14, 9+2) = 11 |
   | Step 4 | F (11) | 0 | 7 | 9 | 20 | 11+9 = 20 | 11 |
   | Step 5 | D or E (20) | 0 | 7 | 9 | 20 | min(20, 26) = 20 | 11 |

   So the shortest distance from A to E is **20**.

   **Why the other options are wrong:**
   - (a) 21: no path gives 21.
   - (b) 24: no path gives 24; for example A → F → E is 14 + 9 = 23, and A → C → D → E is 9 + 11 + 6 = 26.
   - (d) 22: this is the distance A → B → D (7 + 15) to D, not to E.

   **Remember for the exam:**
   - The direct edge is not always the shortest: A → F costs 14, but A → C → F costs only 11.
   - Dijkstra needs non-negative weights; it is greedy.
   - Shortest path tree ≠ minimum spanning tree.

   </blockquote>
   </details>

46. **For the same graph (AB=7, AC=9, AF=14, BC=10, BD=15, CD=11, CF=2, DE=6, EF=9), the weight of the minimum spanning tree is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 38  
   (b) 31  
   (c) 35  
   (d) 33

   answer: d — 33  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 33.** Kruskal's algorithm picks CF (2), DE (6), AB (7), AC (9) and EF (9), and 2 + 6 + 7 + 9 + 9 = 33.

   A *minimum spanning tree* (MST) joins all vertices with the least total weight and no cycle. There are 6 vertices (A to F), so the MST has 6 − 1 = 5 edges.

   ![Weighted undirected graph with six vertices numbered 1 to 6 and edge weights 7, 9, 14, 10, 15, 11, 2, 6 and 9](images/algorithm-dijkstra-six-vertex-example-graph.gif)
   *Figure: The same graph with vertices numbered 1–6 (A=1, B=2, C=3, D=4, E=5, F=6). Source: Wikimedia Commons.*

   **Kruskal, step by step.** Sorted edges: CF=2, DE=6, AB=7, AC=9, EF=9, BC=10, CD=11, AF=14, BD=15.

   | Step | Edge | Weight | Decision | Groups after the step |
   |---|---|---|---|---|
   | Step 1 | CF | 2 | take | {C,F} |
   | Step 2 | DE | 6 | take | {C,F} {D,E} |
   | Step 3 | AB | 7 | take | {C,F} {D,E} {A,B} |
   | Step 4 | AC | 9 | take | {A,B,C,F} {D,E} |
   | Step 5 | EF | 9 | take | {A,B,C,D,E,F} |

   Five edges are chosen, so we stop. Total = 2 + 6 + 7 + 9 + 9 = **33**. (The next edges BC, CD, AF, BD would all make cycles.)

   **Why the other options are wrong:**
   - (a) 38: a heavier spanning tree, not the minimum one.
   - (b) 31: smaller than the true minimum; no 5 edges that connect all six vertices without a cycle add up to 31.
   - (c) 35: you get this if you join {D,E} to the rest with CD (11) instead of the cheaper EF (9): 2 + 6 + 7 + 9 + 11 = 35.

   **Remember for the exam:**
   - An MST on V vertices always has V − 1 edges.
   - Kruskal and Prim always give the same MST weight; the edges may differ only when weights tie (here AC and EF are both 9, but both are needed).
   - MST weight (33) and shortest path A → E (20) answer different questions.

   </blockquote>
   </details>

## Dynamic Programming & Greedy (38)

1. **An algorithm which uses the past results and uses them to find the new results is ____** *[nipu bhai mcq 143]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Dynamic programming algorithms  
   (d) None of the mentioned

   answer: c — Dynamic programming algorithms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Dynamic programming algorithms.** Dynamic programming saves the answers of smaller sub-problems (past results) and reuses them to build the answers of bigger ones (new results).

   **Dynamic programming (DP)** is useful when the same small sub-problem appears again and again. Instead of solving it each time, DP solves it once, stores the answer in a table (or array), and looks it up next time. There are two ways to do this:
   - **Memoization (top-down):** write the normal recursive solution, but store each result the first time it is computed.
   - **Tabulation (bottom-up):** fill a table starting from the smallest cases and move up to the final answer.

   Example: Fibonacci with DP computes `F[i] = F[i-1] + F[i-2]` using the two values already stored, so it runs in O(n) instead of the O(2^n) of plain recursion.

   **Why the other options are wrong:**
   - (a) Brute Force: tries every possible answer and does not reuse earlier results.
   - (b) Divide and Conquer: splits a problem into *independent* sub-problems (as in merge sort), so there is nothing to reuse.
   - (d) None of the mentioned: wrong, because DP matches the description.

   **Remember for the exam:**

   | Technique | Sub-problems | Reuses results? | Example |
   |---|---|---|---|
   | Divide and Conquer | Independent | No | Merge sort, quick sort, binary search |
   | Dynamic Programming | Overlapping | Yes (table) | Fibonacci, LCS, 0/1 knapsack |
   | Greedy | One choice per step | No | Prim, Kruskal, Huffman |
   | Brute Force | All possibilities | No | Trying every permutation |

   - DP needs two properties: *optimal substructure* and *overlapping sub-problems*.
   - The term "dynamic programming" was introduced by Richard Bellman in the 1950s.

   </blockquote>
   </details>

2. **6 files F1, F2, F3, F4, F5 and F6 have 100, 200, 50, 80, 120, 150 records respectively. In what order should they be stored so as to optimize access. Assume each file is accessed with the same frequency.** *[nipu bhai mcq 161]*  
   (a) F3, F4, F1, F5, F6, F2  
   (b) F2, F6, F5, F1, F4, F3  
   (c) F1, F2, F3, F4, F5, F6  
   (d) Ordering is immaterial as all files are accessed with the same frequency.

   answer: a — F3, F4, F1, F5, F6, F2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) F3, F4, F1, F5, F6, F2.** To make the average access time smallest, store the files in increasing order of size: 50 (F3), 80 (F4), 100 (F1), 120 (F5), 150 (F6), 200 (F2).

   This is the classic **optimal storage on tapes** problem. On a tape (sequential storage), to read a file you must first pass over every file stored before it. So the time to reach file k = the sum of the sizes of all files from the start up to and including file k.

   If every file is used equally often, the *mean retrieval time* (MRT) is the average of these sums. A short file placed early is counted in every later sum, so it costs little. A long file placed early adds a big number to every later sum. So the **greedy** rule is: put the **smallest file first**. Sorting takes O(n log n).

   **Check with numbers:**
   - Order (a): running sums 50, 130, 230, 350, 500, 700 → total 1960 → MRT ≈ 326.7.
   - Order (c): running sums 100, 300, 350, 430, 550, 700 → total 2430 → MRT = 405.
   - Order (b): running sums 200, 350, 470, 570, 650, 700 → total 2940 → MRT = 490.

   Order (a) gives the smallest total.

   **Why the other options are wrong:**
   - (b) F2, F6, F5, F1, F4, F3: this is the largest-first order — the worst choice.
   - (c) F1 … F6: the given order is not sorted, so it wastes time.
   - (d) The order matters a lot, as the sums above show.

   **Remember for the exam:**
   - Optimal storage on tapes = greedy, sort by length ascending, O(n log n).
   - If files have different access frequencies, sort by the ratio length ÷ frequency in ascending order.
   - Same idea: *Shortest Job First* (SJF) CPU scheduling gives the minimum average waiting time.

   </blockquote>
   </details>

3. **Six files F1, F2, F3, F4, F5 and F6 have 100, 200, 50, 80, 120, 150 records respectively. In what order should they be stored so as to optimize access. Assume each file is accessed with the same frequency** *[nipu bhai mcq 170]*  
   (a) F3, F4, F1, F5, F6, F2  
   (b) F2, F6, F5, F1, F4, F3  
   (c) F1, F2, F3, F4, F5, F6  
   (d) Ordering is immaterial as all files are accessed with the same frequency.

   answer: a — F3, F4, F1, F5, F6, F2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) F3, F4, F1, F5, F6, F2.** Store the files from smallest to largest — 50 (F3), 80 (F4), 100 (F1), 120 (F5), 150 (F6), 200 (F2) — to get the minimum average access time.

   On sequential storage such as a tape, reading a file means passing over every file stored before it. So the cost of reaching a file = its own size + the sizes of all files before it. When all files are used equally often, we want the sum of these costs to be as small as possible.

   A file near the front is included in the cost of every file after it. So the front positions should hold the **smallest** files. This greedy rule is called **optimal storage on tapes**, and it is solved just by sorting the sizes in ascending order.

   **Quick check:**
   - Order (a): running sums 50, 130, 230, 350, 500, 700 → total 1960.
   - Order (c): running sums 100, 300, 350, 430, 550, 700 → total 2430.
   - Order (b): running sums 200, 350, 470, 570, 650, 700 → total 2940.

   The smallest total, 1960, comes from order (a). The mean retrieval time is 1960 ÷ 6 ≈ 326.7.

   **Why the other options are wrong:**
   - (b) This is largest-first, which gives the biggest total.
   - (c) This keeps the original order, which is not sorted.
   - (d) Order clearly changes the total, so it is not immaterial.

   **Remember for the exam:**
   - Technique: greedy. Time: O(n log n) for sorting.
   - With different access frequencies, sort by length ÷ frequency (smallest first).
   - The same idea gives the minimum average waiting time in SJF (Shortest Job First) scheduling.
   - With several tapes, place the sorted files on the tapes in round-robin fashion.

   </blockquote>
   </details>

4. **The Knapsack Problem can be solved using which technique(s)?** *[nipu bhai mcq 174]*  
   (a) Dynamic Programming  
   (b) Greedy Algorithm  
   (c) Both a and b  
   (d) Backtracking only

   answer: c — Both a and b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both a and b.** The 0/1 knapsack problem is solved with dynamic programming, and the fractional knapsack problem is solved with the greedy method.

   In the **knapsack problem**, you have a bag that can hold a maximum weight W and n items, each with a weight and a value. You want the highest total value that fits in the bag. There are two main versions:

   - **Fractional knapsack:** you may take part of an item (for example, half a bag of rice). Here the **greedy** method works. Sort items by value ÷ weight (value per kg), take the best ones fully, and take a fraction of the next one to fill the bag. Time: O(n log n).
   - **0/1 knapsack:** each item is either taken whole (1) or left (0). Greedy can fail here. **Dynamic programming** builds a table `dp[i][w]` = best value using the first i items with capacity w. Time: O(n × W).

   **Why the other options are wrong:**
   - (a) Dynamic Programming alone: true for 0/1 knapsack, but it misses the greedy solution for the fractional version.
   - (b) Greedy Algorithm alone: works only for the fractional version.
   - (d) Backtracking only: backtracking (and branch and bound) can solve 0/1 knapsack, but it is not the only way, and it is slower than DP in general.

   **Remember for the exam:**

   | Version | Best method | Time | Greedy optimal? |
   |---|---|---|---|
   | Fractional knapsack | Greedy by value/weight | O(n log n) | Yes |
   | 0/1 knapsack | Dynamic programming | O(n·W) | No |

   - 0/1 knapsack is NP-complete; O(n·W) is called *pseudo-polynomial* time because it depends on the number W, not on its length in bits.
   - Other methods for 0/1 knapsack: backtracking, branch and bound.

   </blockquote>
   </details>

5. **Which of the following problems is best solved using Dynamic Programming?** *[nipu bhai mcq 175], [nipu bhai mcq clouditorg exam]*  
   (a) Binary Search  
   (b) Fibonacci Sequence  
   (c) Kruskal's MST  
   (d) Depth First Search

   answer: b — Fibonacci Sequence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Fibonacci Sequence.** Computing Fibonacci numbers has overlapping sub-problems, so dynamic programming stores each value once and brings the time down from exponential to O(n).

   The Fibonacci rule is F(n) = F(n − 1) + F(n − 2), with F(0) = 0 and F(1) = 1. Plain recursion recomputes the same values again and again. For example, F(5) calls F(3) twice and F(2) three times. The number of calls grows like 2^n.

   **Dynamic programming (DP)** fixes this by saving each answer:

   ```c
   int fib(int n) {
       int f[n + 2];
       f[0] = 0;
       f[1] = 1;
       for (int i = 2; i <= n; i++)
           f[i] = f[i - 1] + f[i - 2];
       return f[n];
   }
   ```

   Each value is computed once, so the time is O(n). Keeping only the last two values even cuts the space to O(1).

   **Why the other options are wrong:**
   - (a) Binary Search: a divide and conquer method; each step throws half away, and no sub-problem repeats.
   - (c) Kruskal's MST: a greedy algorithm.
   - (d) Depth First Search: a graph traversal that visits each vertex once; there is nothing to store and reuse.

   **Remember for the exam:**

   | Problem | Usual technique |
   |---|---|
   | Fibonacci, LCS, matrix chain, 0/1 knapsack | Dynamic programming |
   | Binary search, merge sort, quick sort | Divide and conquer |
   | Kruskal, Prim, Dijkstra, Huffman | Greedy |
   | N-Queens, sudoku | Backtracking |

   - Plain recursive Fibonacci: O(2^n) time. DP Fibonacci: O(n) time.

   </blockquote>
   </details>

6. **Dynamic Programming is mainly used when the problem has:** *[nipu bhai mcq 175]*  
   (a) Only Greedy choice property  
   (b) Only Optimal substructure  
   (c) Both Optimal substructure and Overlapping subproblems  
   (d) None of the above

   answer: c — Both Optimal substructure and Overlapping subproblems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both Optimal substructure and Overlapping subproblems.** Dynamic programming fits a problem when its best answer is built from the best answers of smaller parts, and those smaller parts repeat.

   The two properties mean:
   - **Optimal substructure:** the optimal solution of the whole problem contains optimal solutions of its sub-problems. Example: if the shortest path from A to C passes through B, then its A-to-B part is also a shortest path.
   - **Overlapping sub-problems:** the same smaller problem is needed many times. Example: in Fibonacci, F(3) is needed to compute both F(4) and F(5).

   DP uses the first property to write a *recurrence* (a formula for the big answer in terms of smaller ones). It uses the second property to save time, by storing each sub-answer in a table and reusing it.

   **Why the other options are wrong:**
   - (a) Only Greedy choice property: this is what a greedy algorithm needs, not DP.
   - (b) Only Optimal substructure: without overlapping sub-problems there is nothing to reuse, so plain divide and conquer is enough (for example, merge sort).
   - (d) None of the above: wrong, because (c) is correct.

   **Remember for the exam:**

   | Technique | Needs |
   |---|---|
   | Dynamic programming | Optimal substructure + overlapping sub-problems |
   | Greedy | Optimal substructure + greedy-choice property |
   | Divide and conquer | Independent (non-overlapping) sub-problems |

   - Two ways to write DP: memoization (top-down, recursion + cache) and tabulation (bottom-up, loops + table).
   - Longest *simple* path does not have optimal substructure, so DP cannot solve it directly.

   </blockquote>
   </details>

7. **Which of the following problems can be solved using Dynamic Programming?** *[nipu bhai mcq 175]*  
   (a) Longest Common Subsequence  
   (b) Matrix Chain Multiplication  
   (c) 0/1 Knapsack  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Longest Common Subsequence, Matrix Chain Multiplication and 0/1 Knapsack all have optimal substructure and overlapping sub-problems, so all three are classic dynamic programming problems.

   **Dynamic programming (DP)** stores the answers of smaller sub-problems in a table and reuses them. Each of the three problems fits this pattern:

   - **Longest Common Subsequence (LCS):** find the longest sequence of characters that appears in the same order (not necessarily side by side) in two strings. Table `L[i][j]` = LCS length of the first i characters of X and the first j characters of Y. Time O(m × n).
   - **Matrix Chain Multiplication (MCM):** find the bracketing that multiplies a chain of matrices with the fewest scalar multiplications. Table `m[i][j]` = minimum cost for matrices i to j. Time O(n³).
   - **0/1 Knapsack:** choose whole items to get the most value within a weight limit W. Table `dp[i][w]`. Time O(n × W).

   **Why the other options are wrong:**
   - (a), (b), (c) alone: each is correct, but picking just one ignores the other two, which are also DP problems.

   **Remember for the exam:**

   | DP problem | Time |
   |---|---|
   | Fibonacci | O(n) |
   | LCS of lengths m, n | O(m·n) |
   | Matrix chain (n matrices) | O(n³) |
   | 0/1 knapsack | O(n·W) |
   | Floyd-Warshall | O(V³) |
   | Bellman-Ford | O(V·E) |
   | Edit distance | O(m·n) |

   - LCS of "ABCBDAB" and "BDCABA" has length 4 (for example "BCBA").

   </blockquote>
   </details>

8. **Time complexity of Dynamic Programming solution for Matrix Chain Multiplication is:** *[nipu bhai mcq 175]*  
   (a) O(n$^2$)  
   (b) O(n$^3$)  
   (c) O(n log n)  
   (d) O(2$^n$)

   answer: b — O(n$^3$)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(n$^3$).** The DP fills about n²/2 table cells, and for each cell it tries up to n split points, so the total work is O(n³).

   In **Matrix Chain Multiplication** (MCM), we are given matrices A1, A2, …, An and want to put brackets so that the total number of scalar multiplications is smallest. The answer (the product) is the same for every bracketing, but the cost is not.

   Let `m[i][j]` be the minimum cost to multiply matrices i to j. Matrix k has size `p[k-1] × p[k]`. The DP rule is:

   ```c
   m[i][i] = 0;
   m[i][j] = min over k from i to j-1 of
             m[i][k] + m[k+1][j] + p[i-1] * p[k] * p[j];
   ```

   Counting the work:
   - There are about n²/2 pairs (i, j) → O(n²) cells.
   - For each cell we try up to n values of k → O(n).
   - Total = O(n²) × O(n) = **O(n³)** time and O(n²) space for the table.

   **Why the other options are wrong:**
   - (a) O(n²): this is only the number of table cells; it ignores the loop over k.
   - (c) O(n log n): only the special Hu–Shing algorithm reaches this; it is not the standard DP.
   - (d) O(2ⁿ): this is roughly the cost of plain recursion without storing results (the number of bracketings grows exponentially, as the Catalan numbers).

   **Remember for the exam:**
   - Multiplying a p × q matrix by a q × r matrix costs p·q·r scalar multiplications.
   - Example: A(10×30), B(30×5), C(5×60). (AB)C = 1500 + 3000 = 4500, while A(BC) = 9000 + 18000 = 27000.
   - Number of ways to bracket n matrices = Catalan number C(n−1).
   - MCM is a DP problem, like LCS (O(mn)) and 0/1 knapsack (O(nW)).

   </blockquote>
   </details>

9. **Which of the following statements about DP is NOT true?** *[nipu bhai mcq 175]*  
   (a) DP can be implemented using recursion + memoization  
   (b) DP can be implemented using iterative tabulation  
   (c) DP is always faster than Greedy algorithms  
   (d) DP uses extra memory to save solutions to subproblems

   answer: c — DP is always faster than Greedy algorithms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DP is always faster than Greedy algorithms.** This statement is false. When a greedy method works, it is usually faster than DP, because greedy makes one choice per step while DP solves and stores many sub-problems.

   A **greedy algorithm** picks the best-looking option at each step and never changes it. It does little work, but it gives the correct (optimal) answer only for some problems, such as fractional knapsack, MST or Huffman coding.

   **Dynamic programming (DP)** looks at all relevant sub-problems and stores their answers, so it always finds the optimal answer when the problem has optimal substructure and overlapping sub-problems. The price is more time and more memory. Example: Dijkstra (greedy) runs in O((V + E) log V), while Bellman-Ford (DP) needs O(V·E).

   **Why the other options are true (so not the answer):**
   - (a) Recursion + memoization is the *top-down* way to write DP.
   - (b) Iterative tabulation is the *bottom-up* way to write DP.
   - (d) DP keeps a table or cache of sub-problem answers, which uses extra memory.

   **Remember for the exam:**

   | Point | Greedy | Dynamic programming |
   |---|---|---|
   | Choice | One locally best choice per step | Considers all sub-problem choices |
   | Optimal answer guaranteed? | Only for some problems | Yes, when DP applies |
   | Speed | Usually faster | Usually slower |
   | Memory | Little | Extra table / cache |
   | Examples | Fractional knapsack, Prim, Huffman | 0/1 knapsack, LCS, Floyd-Warshall |

   - Memoization = top-down; tabulation = bottom-up.

   </blockquote>
   </details>

10. **Bellman-Ford Algorithm can be considered a DP algorithm because:** *[nipu bhai mcq 175]*  
   (a) It uses Greedy choices  
   (b) It solves subproblems and reuses solutions  
   (c) It only works with DAGs  
   (d) None of the above

   answer: b — It solves subproblems and reuses solutions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It solves subproblems and reuses solutions.** Bellman-Ford finds the shortest paths that use at most i edges by reusing the shortest paths that use at most i − 1 edges, which is the core idea of dynamic programming.

   **Dynamic programming (DP)** breaks a problem into smaller sub-problems, solves each one once, stores the answer, and builds bigger answers from the stored ones.

   In **Bellman-Ford**, the sub-problem is: "What is the shortest distance from the source to v using at most i edges?" Call it `d_i(v)`. Then

   ```text
   d_i(v) = min( d_(i-1)(v),  min over edges u -> v of  d_(i-1)(u) + w(u, v) )
   ```

   Each round uses the answers of the previous round. After V − 1 rounds, `d(v)` is the true shortest distance, because a simple path has at most V − 1 edges. This "build from stored smaller answers" pattern is exactly DP. The algorithm runs in O(V·E).

   **Why the other options are wrong:**
   - (a) It uses Greedy choices: that describes Dijkstra, which fixes the closest vertex and never revisits it. Bellman-Ford revisits every edge in every round.
   - (c) It only works with DAGs: Bellman-Ford works on any directed graph, even with cycles and negative edges.
   - (d) None of the above: wrong, because (b) is correct.

   **Remember for the exam:**
   - Bellman-Ford: O(V·E), handles negative edges, detects negative cycles with one extra round.
   - Floyd-Warshall is also DP: O(V³), all pairs.
   - Dijkstra is greedy: O((V + E) log V), needs non-negative weights.
   - Distance-vector routing protocols such as RIP are based on Bellman-Ford.

   </blockquote>
   </details>

11. **In Huffman coding, data in a tree always occur?** *[nipu bhai mcq 175]*  
   (a) roots  
   (b) leaves  
   (c) left sub trees  
   (d) right sub trees

   answer: b — leaves  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) leaves.** In a Huffman tree every character (data symbol) is stored at a leaf node, and the internal nodes hold only the sum of frequencies.

   **Huffman coding** is a lossless compression method. It gives short bit codes to frequent characters and long codes to rare ones. It builds a binary tree from the bottom up:
   - Make a leaf node for each character, holding its frequency.
   - Repeatedly join the two nodes with the smallest frequencies under a new internal node whose value is their sum.
   - Stop when only one node, the root, is left.

   The code of a character is the path from the root to its leaf: left edge = 0, right edge = 1.

   ![Huffman tree for characters a to f with frequencies 5, 9, 12, 13, 16 and 45; every character sits at a leaf and edges are labelled 0 and 1](images/algorithm-huffman-tree-codes.png)
   *Figure: Final Huffman tree. Codes: f = 0, c = 100, d = 101, a = 1100, b = 1101, e = 111. Source: GeeksforGeeks.*

   Because characters sit only at leaves, no code is the start (*prefix*) of another code. This *prefix property* lets the decoder read the bits without any separator.

   **Why the other options are wrong:**
   - (a) roots: the root holds the total frequency (100 in the figure), not a character.
   - (c) left sub trees and (d) right sub trees: characters appear on both sides; what matters is that they are always at the leaves.

   **Remember for the exam:**
   - Huffman coding is a *greedy* algorithm. Time: O(n log n) with a min-heap, for n distinct characters.
   - It produces a *prefix code* (prefix-free code).
   - The most frequent character gets the shortest code.
   - A Huffman tree is a *full* binary tree: every internal node has exactly two children, so n leaves give n − 1 internal nodes.

   </blockquote>
   </details>

12. **Which of the following algorithms is based on the Greedy method?** *[nipu bhai mcq 176]*  
   (a) Dijkstra's Algorithm  
   (b) Kruskal's Algorithm  
   (c) Prim's Algorithm  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Dijkstra's, Kruskal's and Prim's algorithms each make the best-looking choice at every step and never undo it, so all three are greedy algorithms.

   A **greedy algorithm** builds the answer piece by piece. At each step it takes the option that looks best right now (the *greedy choice*) and never goes back. This gives the optimal answer only for problems with the greedy-choice property and optimal substructure.

   The greedy choice in each algorithm:
   - **Dijkstra:** fix the unvisited vertex with the smallest known distance from the source.
   - **Kruskal:** add the lightest remaining edge that does not form a cycle.
   - **Prim:** add the lightest edge that connects the current tree to a new vertex.

   **Why the other options are wrong:**
   - (a), (b), (c) alone: each is greedy, but choosing only one leaves out the other two, which are greedy as well.

   **Remember for the exam:**

   | Greedy algorithm | Problem |
   |---|---|
   | Dijkstra | Single-source shortest path (weights ≥ 0) |
   | Prim, Kruskal, Borůvka | Minimum spanning tree |
   | Huffman coding | Optimal prefix code (compression) |
   | Fractional knapsack | Maximise value; items can be split |
   | Activity selection | Most non-overlapping activities (pick earliest finish) |
   | Job sequencing with deadlines | Maximise profit |

   - **Not** greedy: Bellman-Ford and Floyd-Warshall (dynamic programming), 0/1 knapsack (dynamic programming), merge sort (divide and conquer).

   </blockquote>
   </details>

13. **Huffman Coding is an example of which technique?** *[nipu bhai mcq 176]*  
   (a) Dynamic Programming  
   (b) Backtracking  
   (c) Greedy Algorithm  
   (d) Divide and Conquer

   answer: c — Greedy Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Greedy Algorithm.** Huffman coding always joins the two least frequent nodes first — the best local choice at that moment — so it is a greedy algorithm.

   **Huffman coding** builds an optimal *prefix code*: a set of bit codes in which no code is the beginning of another. Frequent characters get short codes, and rare characters get long ones, so the total number of bits is as small as possible.

   The steps:
   - Put every character into a *min-heap* (a priority queue that always gives the smallest item first), keyed by frequency.
   - Take out the two smallest nodes, join them under a new node whose frequency is their sum, and put the new node back.
   - Repeat until one node is left; that node is the root.
   - Read each code from the root: left = 0, right = 1.

   At every step the algorithm makes one fixed choice — merge the two smallest — and never changes it later. That is exactly the greedy approach, and for this problem it is proved to give the optimal code.

   **Why the other options are wrong:**
   - (a) Dynamic Programming: Huffman does not fill a table of sub-problem answers.
   - (b) Backtracking: Huffman never tries a choice and then undoes it.
   - (d) Divide and Conquer: Huffman builds the tree bottom-up by merging; it does not split the problem into independent halves.

   **Remember for the exam:**
   - Inventor: David A. Huffman, 1952.
   - Time: O(n log n) for n distinct characters, using a min-heap.
   - Characters are stored only at leaf nodes, which gives the prefix property.
   - Used inside JPEG, MP3, ZIP (DEFLATE) and other compression formats.
   - Other greedy algorithms: Prim, Kruskal, Dijkstra, fractional knapsack, activity selection.

   </blockquote>
   </details>

14. **Which problem CANNOT be solved using Greedy Algorithm always?** *[nipu bhai mcq 176]*  
   (a) Minimum Spanning Tree (MST)  
   (b) Fractional Knapsack Problem  
   (c) 0/1 Knapsack Problem  
   (d) Job Sequencing Problem

   answer: c — 0/1 Knapsack Problem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 0/1 Knapsack Problem.** In 0/1 knapsack an item must be taken whole or left out, so picking by best value-per-weight can miss the best total; it needs dynamic programming.

   A **greedy algorithm** takes the best-looking choice at each step and never reconsiders it. For the knapsack, the usual greedy rule is: take items in order of value ÷ weight.

   **Counter-example.** Capacity W = 50.

   | Item | Weight | Value | Value/Weight |
   |---|---|---|---|
   | A | 10 | 60 | 6 |
   | B | 20 | 100 | 5 |
   | C | 30 | 120 | 4 |

   - Greedy takes A, then B (weight 30, value 160). C (30) no longer fits. Total = **160**.
   - The best choice is B + C (weight 50). Total = **220**.

   So greedy fails for 0/1 knapsack. **Dynamic programming** fills a table `dp[i][w]` and always finds 220, in O(n × W) time.

   **Why the other options are wrong (greedy does work for them):**
   - (a) Minimum Spanning Tree: Prim's and Kruskal's greedy algorithms always give an optimal MST.
   - (b) Fractional Knapsack: items can be split, so filling the bag by best value/weight is always optimal. In the example above, greedy takes A, B and 20/30 of C → 60 + 100 + 80 = 240.
   - (d) Job Sequencing with deadlines: sorting jobs by profit and placing each in the latest free slot before its deadline is optimal.

   **Remember for the exam:**

   | Problem | Greedy optimal? | Method |
   |---|---|---|
   | Fractional knapsack | Yes | Greedy, O(n log n) |
   | 0/1 knapsack | No | DP, O(n·W) |
   | MST | Yes | Prim / Kruskal |
   | Activity selection | Yes | Earliest finish time first |
   | Coin change (any coin set) | Not always | DP |

   </blockquote>
   </details>

15. **In Job Sequencing with Deadlines (Greedy), the main goal is to:** *[nipu bhai mcq 176]*  
   (a) Minimize the completion time  
   (b) Maximize profit  
   (c) Minimize number of jobs  
   (d) Minimize job deadlines

   answer: b — Maximize profit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Maximize profit.** In Job Sequencing with Deadlines, every job earns a profit only if it is finished on or before its deadline, and the goal is to pick and order jobs so that the total profit is as large as possible.

   **How it works.** Each job takes one unit of time, and the machine can do only one job at a time. A *deadline* is the last time slot by which the job must finish. The greedy method works like this:

   - Sort all jobs by profit, highest first.
   - Take each job in that order and put it in the **latest free slot** on or before its deadline.
   - If no such slot is free, skip the job.

   Choosing the most profitable job first is the *greedy choice*: the best-looking option right now.

   **Why the other options are wrong:**

   - (a) Minimizing completion time is a different scheduling goal (for example, Shortest Job First in CPU scheduling).
   - (c) The algorithm tries to fit in as many *profitable* jobs as possible, not as few jobs as possible.
   - (d) Deadlines are fixed inputs. The algorithm cannot change them.

   **Remember for the exam:**

   | Item | Fact |
   |---|---|
   | Strategy | Greedy |
   | Sort key | Profit, descending |
   | Slot rule | Latest free slot on or before the deadline |
   | Time (simple version) | $O(n^2)$ |
   | Faster version | Disjoint Set (Union-Find), close to $O(n \log n)$ |
   | Each job takes | 1 unit of time |

   </blockquote>
   </details>

16. **Which property is necessary for Greedy Algorithms to work correctly?** *[nipu bhai mcq 176]*  
   (a) Overlapping Subproblems  
   (b) Optimal Substructure + Greedy Choice Property  
   (c) Backtracking Property  
   (d) Divide and Conquer Property

   answer: b — Optimal Substructure + Greedy Choice Property  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Optimal Substructure + Greedy Choice Property.** A greedy algorithm gives the correct (optimal) answer only when the problem has both of these properties.

   **What the two properties mean:**

   - **Greedy Choice Property:** making the best local choice at each step (the choice that looks best right now) can lead to the best overall answer. You never need to go back and undo a choice.
   - **Optimal Substructure:** the best solution of the whole problem contains the best solutions of its smaller sub-problems.

   If a problem has both, you can make one greedy choice, then solve the smaller problem that is left in the same way. Fractional knapsack, activity selection and Huffman coding are classic examples. The 0/1 knapsack does **not** have the greedy choice property, so greedy can fail there.

   **Why the other options are wrong:**

   - (a) Overlapping subproblems is the mark of **Dynamic Programming**, not greedy.
   - (c) Backtracking is a separate technique that tries choices and undoes them. It is not a property a greedy algorithm needs.
   - (d) Divide and conquer is a separate design method, not a requirement for greedy.

   **Remember for the exam:**

   | Technique | Needs |
   |---|---|
   | Greedy | Greedy choice property + optimal substructure |
   | Dynamic Programming | Overlapping subproblems + optimal substructure |
   | Divide and Conquer | Independent (non-overlapping) subproblems |

   - Optimal substructure is shared by both Greedy and DP.
   - Greedy never revisits a choice; DP compares many choices and stores results.

   </blockquote>
   </details>

17. **The Fractional Knapsack Problem using Greedy method has time complexity:** *[nipu bhai mcq 176]*  
   (a) O(n log n)  
   (b) O(n$^2$)  
   (c) O(nW)  
   (d) O(2$^n$)

   answer: a — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(n log n).** The greedy fractional knapsack sorts the items by value-per-weight ratio, and sorting is the most expensive step.

   **How the algorithm works:**

   - Step 1: For each item, compute the ratio value / weight. This is $O(n)$.
   - Step 2: Sort the items by this ratio, largest first. This is $O(n \log n)$.
   - Step 3: Walk through the sorted list. Take whole items while they fit. When an item does not fit, take only the fraction that fills the bag, then stop. This is $O(n)$.

   Total: $O(n) + O(n \log n) + O(n) = O(n \log n)$. In "fractional" knapsack you are allowed to take part of an item, which is why the greedy choice works here.

   **Why the other options are wrong:**

   - (b) $O(n^2)$ would only happen if you used a slow sort like bubble sort; the standard answer uses an $O(n \log n)$ sort.
   - (c) $O(nW)$ is the time of the **0/1 knapsack** solved with Dynamic Programming ($W$ = capacity).
   - (d) $O(2^n)$ is brute force: trying every subset of items.

   **Remember for the exam:**

   | Problem | Method | Time |
   |---|---|---|
   | Fractional knapsack | Greedy (sort by ratio) | $O(n \log n)$ |
   | 0/1 knapsack | Dynamic Programming | $O(nW)$ (pseudo-polynomial) |
   | 0/1 knapsack | Brute force | $O(2^n)$ |

   - Greedy is optimal for fractional knapsack but **not** for 0/1 knapsack.
   - 0/1 knapsack is NP-hard (its decision version is NP-complete).

   </blockquote>
   </details>

18. **Which type of algorithm is Huffman Coding?** *[nipu bhai mcq 177]*  
   (a) Greedy  
   (b) Backtracking  
   (c) Divide and Conquer  
   (d) Dynamic Programming

   answer: a — Greedy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Greedy.** Huffman coding builds its tree by always joining the two nodes with the smallest frequencies, and it never changes that choice later. That is a greedy strategy.

   **How Huffman coding works.** It is a lossless data compression method. Characters that appear often get short binary codes, and rare characters get longer codes.

   - Put every character in a min-priority queue (min-heap), keyed by its frequency.
   - Remove the two smallest nodes and join them under a new node whose frequency is their sum.
   - Put the new node back into the queue.
   - Repeat until only one node is left. That node is the root of the Huffman tree.
   - Reading the tree: left edge = 0, right edge = 1.

   **Why the other options are wrong:**

   - (b) Backtracking tries choices and undoes them; Huffman never undoes a merge.
   - (c) Divide and conquer splits a problem into parts; Huffman builds the tree bottom-up by merging.
   - (d) Dynamic Programming stores answers of overlapping subproblems; Huffman does not need a table.

   **Remember for the exam:**

   - Time complexity: $O(n \log n)$ with a min-heap ($n$ = number of distinct characters).
   - If the frequencies are already sorted, it can be done in $O(n)$ with two queues.
   - Huffman codes are **prefix codes**: no code is the beginning of another code, so decoding is never ambiguous.
   - Compression type: **lossless**.
   - Other greedy algorithms: Prim, Kruskal, Dijkstra, activity selection, fractional knapsack, job sequencing.

   </blockquote>
   </details>

19. **Which of the following algorithms is the best approach for solving Huffman codes?** *[nipu bhai mcq 179]*  
   (a) exhaustive search  
   (b) greedy algorithm  
   (c) brute force algorithm  
   (d) divide and conquer algorithm

   answer: b — greedy algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) greedy algorithm.** The standard way to build Huffman codes is the greedy method: at every step, merge the two least frequent nodes.

   **Why greedy is the best approach here.** Huffman coding has the *greedy choice property*: putting the two rarest characters deepest in the tree is always safe, because they cost the least when given long codes. After merging them, the smaller problem that remains is solved the same way (*optimal substructure*). So the greedy method gives an optimal prefix code in $O(n \log n)$ time, using a min-heap.

   **Why the other options are wrong:**

   - (a) Exhaustive search tries every possible code tree. It also finds the best tree, but the number of trees grows exponentially, so it is far too slow.
   - (c) Brute force is the same idea as exhaustive search: correct but very slow.
   - (d) Divide and conquer splits the input into independent halves. Huffman instead merges nodes bottom-up, so it does not fit this pattern.

   **Remember for the exam:**

   | Fact | Value |
   |---|---|
   | Design technique | Greedy |
   | Data structure used | Min-heap (priority queue) |
   | Time | $O(n \log n)$ |
   | Code type | Prefix code (variable length) |
   | Compression | Lossless |
   | Inventor | David A. Huffman (1952) |
   | Total bits | $\sum$ (frequency × code length) |

   </blockquote>
   </details>

20. **Activities (start, finish): (1,4), (3,5), (0,6), (5,7), (3,9), (5,9), (8,11), (6,10), (8,12), (2,14), (12,16). The maximum number of mutually compatible activities is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 4  
   (d) 6

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** Sorting the activities by finish time and always picking the next one that starts after the last chosen one finishes gives (1,4), (5,7), (8,11), (12,16).

   **Activity selection** means choosing the largest number of activities that do not overlap (*mutually compatible*), when only one can run at a time. The greedy rule is: **always pick the activity that finishes earliest**, because it leaves the most time for the rest.

   Step 1: Sort by finish time:

   (1,4), (3,5), (0,6), (5,7), (3,9), (5,9), (6,10), (8,11), (8,12), (2,14), (12,16)

   Step 2: Scan the list:

   | Activity | Start ≥ last finish? | Action | Last finish |
   |---|---|---|---|
   | (1,4) | first one | pick | 4 |
   | (3,5), (0,6) | 3, 0 < 4 | skip | 4 |
   | (5,7) | 5 ≥ 4 | pick | 7 |
   | (3,9), (5,9), (6,10) | all < 7 | skip | 7 |
   | (8,11) | 8 ≥ 7 | pick | 11 |
   | (8,12), (2,14) | 8, 2 < 11 | skip | 11 |
   | (12,16) | 12 ≥ 11 | pick | 16 |

   Four activities are chosen, so the answer is 4.

   **Why the other options are wrong:**

   - (a) 3 is too few; the greedy scan above already finds 4 that do not overlap.
   - (b) 5 and (d) 6 are impossible: the earliest-finish greedy rule is proven optimal, so no larger compatible set exists.

   **Remember for the exam:**

   - Sort key: **finish time** (not start time, not duration).
   - Time: $O(n \log n)$ for sorting, then $O(n)$ for the scan.
   - Two activities are compatible if one starts at or after the other finishes.
   - Greedy gives the optimal answer for this problem.

   </blockquote>
   </details>

21. **Huffman coding is applied to frequencies a:5, b:9, c:12, d:13, e:16, f:45. The total weighted code length (sum of frequency x code length) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 232  
   (b) 210  
   (c) 245  
   (d) 224

   answer: d — 224  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 224.** Building the Huffman tree gives code lengths f = 1, c = d = e = 3, a = b = 4, so the total is 45×1 + (12+13+16)×3 + (5+9)×4 = 224.

   **Building the tree (always merge the two smallest):**

   | Step | Merge | New node |
   |---|---|---|
   | 1 | a(5) + b(9) | 14 |
   | 2 | c(12) + d(13) | 25 |
   | 3 | 14 + e(16) | 30 |
   | 4 | 25 + 30 | 55 |
   | 5 | f(45) + 55 | 100 (root) |

   ![Huffman tree for a:5, b:9, c:12, d:13, e:16, f:45 with root 100, f as the left child of the root, and 0/1 labels on the edges](images/algorithm-huffman-tree-codes.png)
   *Figure: Final Huffman tree with edge labels. Source: GeeksforGeeks.*

   **Code lengths and total:**

   | Char | Freq | Code | Length | Freq × Length |
   |---|---|---|---|---|
   | f | 45 | 0 | 1 | 45 |
   | c | 12 | 100 | 3 | 36 |
   | d | 13 | 101 | 3 | 39 |
   | e | 16 | 111 | 3 | 48 |
   | a | 5 | 1100 | 4 | 20 |
   | b | 9 | 1101 | 4 | 36 |
   | | | | **Total** | **224** |

   **Shortcut:** the total weighted length also equals the sum of all merge values: 14 + 25 + 30 + 55 + 100 = 224.

   **Why the other options are wrong:** 210, 232 and 245 do not match any correct Huffman tree for these frequencies. A fixed-length 3-bit code would need 100 × 3 = 300 bits, so Huffman saves 76 bits.

   **Remember for the exam:**

   - Weighted path length = $\sum$ (freq × depth) = sum of internal node values.
   - Average code length = 224 / 100 = 2.24 bits per character.
   - Most frequent character gets the shortest code.

   </blockquote>
   </details>

22. **Fractional knapsack: items (value, weight) = (60,10), (100,20), (120,30) and capacity 50. The maximum value is** *[nipu bhai mcq clouditorg exam]*  
   (a) 200  
   (b) 240  
   (c) 220  
   (d) 280

   answer: b — 240  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 240.** Taking items 1 and 2 fully and 2/3 of item 3 gives 60 + 100 + 80 = 240.

   **Fractional knapsack** lets you take part of an item. The greedy rule is: sort items by **value per unit weight** (ratio), then fill the bag from the highest ratio down.

   Step 1: Compute ratios:

   | Item | Value | Weight | Ratio (value/weight) |
   |---|---|---|---|
   | 1 | 60 | 10 | 6 |
   | 2 | 100 | 20 | 5 |
   | 3 | 120 | 30 | 4 |

   Step 2: Fill the bag (capacity 50):

   - Take item 1 fully: weight used 10, value 60.
   - Take item 2 fully: weight used 30, value 160.
   - Only 20 units are left, but item 3 weighs 30. Take 20/30 = 2/3 of it: value = 120 × 2/3 = 80.
   - Total value = 160 + 80 = **240**. The bag is now full.

   **Why the other options are wrong:**

   - (a) 200 and (c) 220 leave value on the table; 220 is the **0/1** knapsack answer, where items cannot be split.
   - (d) 280 would need all three items (60 weight), which exceeds the capacity of 50.

   **Remember for the exam:**

   | | Fractional knapsack | 0/1 knapsack |
   |---|---|---|
   | Can split items? | Yes | No |
   | Method | Greedy by ratio | Dynamic Programming |
   | Time | $O(n \log n)$ | $O(nW)$ |
   | Answer for this data | 240 | 220 |

   </blockquote>
   </details>

23. **0/1 knapsack with the same items (60,10), (100,20), (120,30) and capacity 50 has maximum value** *[nipu bhai mcq clouditorg exam]*  
   (a) 220  
   (b) 160  
   (c) 180  
   (d) 240

   answer: a — 220  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 220.** In 0/1 knapsack each item is taken whole or not at all; the best choice is items 2 and 3 (weights 20 + 30 = 50, values 100 + 120 = 220).

   **0/1 knapsack** means you cannot cut an item. With only three items, we can check every subset that fits in capacity 50:

   | Items taken | Total weight | Total value |
   |---|---|---|
   | 1 | 10 | 60 |
   | 2 | 20 | 100 |
   | 3 | 30 | 120 |
   | 1 + 2 | 30 | 160 |
   | 1 + 3 | 40 | 180 |
   | 2 + 3 | 50 | **220** |
   | 1 + 2 + 3 | 60 | too heavy |

   The best is 220. Notice that the greedy "highest ratio first" method would pick items 1 and 2 first (160) and then item 3 would not fit, giving only 160. This shows that **greedy fails for 0/1 knapsack**, so Dynamic Programming is used instead.

   **Why the other options are wrong:**

   - (b) 160 is what the greedy ratio method gets; it is not optimal.
   - (c) 180 is items 1 + 3; it is valid but smaller.
   - (d) 240 is the **fractional** knapsack answer, which needs cutting item 3.

   **Remember for the exam:**

   - DP recurrence: $K[i][w] = \max(K[i-1][w],\ v_i + K[i-1][w - w_i])$ when $w_i \le w$.
   - Time $O(nW)$, space $O(nW)$ (can be reduced to $O(W)$ with a 1-D array).
   - $O(nW)$ is called *pseudo-polynomial* because it depends on the value of $W$.
   - 0/1 knapsack is NP-hard; fractional knapsack is solved by greedy.

   </blockquote>
   </details>

24. **Coins of {1, 3, 4} are available. The minimum number of coins needed to make 6 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 4  
   (d) 3

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2.** Using 3 + 3 = 6 needs only two coins, which is the minimum.

   **Minimum coin change** asks for the smallest number of coins that add up to a target amount. Dynamic Programming solves it by building answers for every amount from 0 up to the target:

   $dp[x] = 1 + \min(dp[x - c])$ over every coin $c \le x$, with $dp[0] = 0$.

   | Amount | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|---|
   | Min coins | 0 | 1 | 2 | 1 | 1 | 2 | **2** |

   For 6: $dp[6] = 1 + \min(dp[5], dp[3], dp[2]) = 1 + \min(2, 1, 2) = 2$. The coins are 3 + 3.

   **Greedy fails here.** The greedy method takes the largest coin first: 4, then 1, then 1 = **3 coins**. That is worse than 2. So {1, 3, 4} is a coin system where greedy is not optimal.

   **Why the other options are wrong:**

   - (a) 1 is impossible; there is no coin of value 6.
   - (c) 4 is more than needed (for example 3 + 1 + 1 + 1).
   - (d) 3 is the greedy answer (4 + 1 + 1), not the minimum.

   **Remember for the exam:**

   - A coin system where greedy always gives the minimum is called **canonical** (for example 1, 2, 5, 10, 20, 50, 100).
   - For non-canonical systems like {1, 3, 4}, use DP.
   - DP time: $O(n \times V)$, where $n$ = number of coin types and $V$ = target amount.

   </blockquote>
   </details>

25. **The length of the longest common subsequence of ABCBDAB and BDCABA is** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 3  
   (c) 5  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4.** One longest common subsequence of ABCBDAB and BDCABA is BCBA, which has length 4.

   **What is an LCS?** A *subsequence* is formed by deleting some characters without changing the order of the rest (characters need not be next to each other). The *longest common subsequence* (LCS) is the longest such sequence found in both strings.

   **Checking BCBA:**

   - In ABCBDAB: A **B** **C** **B** D **A** B → B, C, B, A appear in order.
   - In BDCABA: **B** D **C** A **B** **A** → B, C, B, A appear in order.

   Other LCSs of the same length are BCAB and BDAB. No common subsequence of length 5 exists; the DP table (this is the classic example from the CLRS textbook) gives a final value of 4.

   **DP recurrence** (X of length m, Y of length n):

   - If $X[i] = Y[j]$: $L[i][j] = L[i-1][j-1] + 1$
   - Else: $L[i][j] = \max(L[i-1][j],\ L[i][j-1])$
   - Answer is $L[m][n]$.

   **Why the other options are wrong:**

   - (a) 6 and (c) 5 are too long; the DP table never reaches them.
   - (b) 3 is too short; BCBA already has length 4.

   **Remember for the exam:**

   - LCS time and space: $O(m \times n)$.
   - LCS is a Dynamic Programming problem (overlapping subproblems + optimal substructure).
   - Subsequence ≠ substring: a substring must be contiguous.
   - Another standard example: LCS of ABCDGH and AEDFHR is ADH (length 3).

   </blockquote>
   </details>

26. **The minimum edit distance between "sunday" and "saturday" is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3.** Converting "sunday" to "saturday" needs three operations: insert 'a', insert 't', and replace 'n' with 'r'.

   **What is edit distance?** The *edit distance* (also called *Levenshtein distance*) is the smallest number of single-character operations needed to turn one string into another. The allowed operations are **insert**, **delete** and **replace**, each costing 1.

   **Working it out.** Both words start with "s" and end with "day", so only the middle part must change: "un" → "atur".

   | Step | Operation | Result |
   |---|---|---|
   | Start | | sunday |
   | Step 1 | Insert 'a' after 's' | saunday |
   | Step 2 | Insert 't' after 'a' | satunday |
   | Step 3 | Replace 'n' with 'r' | saturday |

   "un" has 2 letters and "atur" has 4, so at least 2 insertions are needed. The 'n' does not match 'r', so one more operation is needed. 3 is the minimum, and the DP table confirms it.

   **Why the other options are wrong:**

   - (a) 4 and (d) 5 use more operations than necessary.
   - (c) 2 is not enough: two insertions fix the length but still leave 'n' where 'r' should be.

   **Remember for the exam:**

   - DP recurrence: if characters match, $D[i][j] = D[i-1][j-1]$; else $D[i][j] = 1 + \min(\text{insert}, \text{delete}, \text{replace})$.
   - Time and space: $O(m \times n)$.
   - Edit distance is used in spell checkers and DNA comparison.
   - Hamming distance allows only replacements and needs equal-length strings.

   </blockquote>
   </details>

27. **The length of the longest increasing subsequence of 10, 9, 2, 5, 3, 7, 101, 18 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 6  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4.** The longest strictly increasing subsequence of 10, 9, 2, 5, 3, 7, 101, 18 has length 4, for example 2, 3, 7, 18 or 2, 5, 7, 101.

   **What is LIS?** The *Longest Increasing Subsequence* is the longest group of elements, taken in their original order (not necessarily next to each other), where each element is larger than the one before it.

   **DP method.** Let $L[i]$ = length of the LIS that ends at element $i$. Then $L[i] = 1 + \max(L[j])$ for all $j < i$ with $a[j] < a[i]$ (or 1 if none).

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   |---|---|---|---|---|---|---|---|---|
   | Value | 10 | 9 | 2 | 5 | 3 | 7 | 101 | 18 |
   | L[i] | 1 | 1 | 1 | 2 | 2 | 3 | 4 | 4 |

   - 5 can follow 2 → 2. 3 can follow 2 → 2.
   - 7 can follow 5 or 3 → 3.
   - 101 can follow 7 → 4. 18 can follow 7 → 4.

   The largest value is 4.

   **Why the other options are wrong:**

   - (a) 3 is too short; 2, 5, 7, 101 has four elements.
   - (b) 5 and (c) 6 are impossible; the DP table never goes above 4.

   **Remember for the exam:**

   - Simple DP: $O(n^2)$ time.
   - Faster method using binary search ("patience sorting"): $O(n \log n)$.
   - LIS can also be found as the LCS of the array and its sorted copy.
   - Subsequence keeps order but may skip elements.

   </blockquote>
   </details>

28. **Matrices A (10x20), B (20x30), C (30x40) are multiplied. The minimum number of scalar multiplications is** *[nipu bhai mcq clouditorg exam]*  
   (a) 24000  
   (b) 18000  
   (c) 20000  
   (d) 32000

   answer: b — 18000  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 18000.** Multiplying as (AB)C costs 6000 + 12000 = 18000, which is less than A(BC) at 32000.

   **Rule.** Multiplying a $p \times q$ matrix by a $q \times r$ matrix needs $p \times q \times r$ scalar multiplications, and the result is $p \times r$. Matrix multiplication is associative, so the order of brackets does not change the answer, but it changes the cost.

   **Order 1: (AB)C**

   - AB: $10 \times 20 \times 30 = 6000$ → result is 10×30.
   - (AB)C: $10 \times 30 \times 40 = 12000$.
   - Total = **18000**.

   **Order 2: A(BC)**

   - BC: $20 \times 30 \times 40 = 24000$ → result is 20×40.
   - A(BC): $10 \times 20 \times 40 = 8000$.
   - Total = 32000.

   The minimum is 18000.

   **Why the other options are wrong:**

   - (a) 24000 is only the cost of BC, not a full order.
   - (c) 20000 matches no bracket order.
   - (d) 32000 is the cost of A(BC), the worse order.

   **Remember for the exam:**

   - Matrix Chain Multiplication is a **Dynamic Programming** problem.
   - Dimensions are given as an array $p = [10, 20, 30, 40]$; matrix $i$ is $p[i-1] \times p[i]$.
   - DP recurrence: $m[i][j] = \min_{i \le k < j} (m[i][k] + m[k+1][j] + p_{i-1} p_k p_j)$.
   - Time $O(n^3)$, space $O(n^2)$.
   - Number of ways to bracket $n$ matrices is the Catalan number $C_{n-1}$.

   </blockquote>
   </details>

29. **A problem has both optimal substructure and overlapping sub-problems. Which technique is most appropriate?** *[nipu bhai mcq clouditorg exam]*  
   (a) Divide and conquer  
   (b) Brute force  
   (c) Randomised algorithm  
   (d) Dynamic programming

   answer: d — Dynamic programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Dynamic programming.** When a problem has optimal substructure and overlapping sub-problems, Dynamic Programming is the right choice.

   **Why.**

   - *Optimal substructure* means the best answer to the big problem is built from best answers to smaller problems.
   - *Overlapping sub-problems* means the same smaller problem appears again and again.

   Dynamic Programming (DP) solves each small problem **once** and stores its answer in a table or cache. When the same problem comes again, it just looks up the answer. This turns many exponential recursions into polynomial-time algorithms. For example, naive recursive Fibonacci takes $O(2^n)$ time, but DP takes $O(n)$.

   **Why the other options are wrong:**

   - (a) Divide and conquer also splits a problem, but its sub-problems are **independent** (do not overlap). With overlapping sub-problems it would solve the same thing many times.
   - (b) Brute force tries every possible answer; it ignores both properties and is very slow.
   - (c) A randomised algorithm uses random choices; it is not built around these two properties.

   **Remember for the exam:**

   | Technique | Key property |
   |---|---|
   | Dynamic Programming | Overlapping subproblems + optimal substructure |
   | Greedy | Greedy choice + optimal substructure |
   | Divide and Conquer | Independent subproblems |

   - DP styles: **memoization** (top-down, recursion + cache) and **tabulation** (bottom-up, table filled in a loop).
   - Classic DP problems: 0/1 knapsack, LCS, LIS, edit distance, matrix chain multiplication, Floyd-Warshall, Bellman-Ford.

   </blockquote>
   </details>

30. **You have coins of denominations 1, 3 and 4. A greedy algorithm always picks the largest coin that is not greater than the remaining sum. For which sum does the greedy algorithm give an optimal answer?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 6  
   (c) 14  
   (d) 100

   answer: d — 100  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 100.** For 100, greedy takes 25 coins of 4, and no answer can use fewer than 100 ÷ 4 = 25 coins, so greedy is optimal there.

   **Greedy coin change** always takes the biggest coin that fits. With coins {1, 3, 4} this does not always give the fewest coins. Check each option:

   | Sum | Greedy picks | Greedy count | Best possible | Best count | Greedy optimal? |
   |---|---|---|---|---|---|
   | 6 | 4 + 1 + 1 | 3 | 3 + 3 | 2 | No |
   | 10 | 4 + 4 + 1 + 1 | 4 | 4 + 3 + 3 | 3 | No |
   | 14 | 4 + 4 + 4 + 1 + 1 | 5 | 4 + 4 + 3 + 3 | 4 | No |
   | 100 | 4 × 25 | 25 | 4 × 25 | 25 | **Yes** |

   Why 100 works: the largest coin is 4, so any answer needs at least $\lceil 100/4 \rceil = 25$ coins. Greedy uses exactly 25 with no remainder, so it cannot be beaten.

   Notice the pattern: greedy goes wrong when the remainder after taking 4s is 2 (it then uses 1 + 1 instead of swapping a 4 for 3 + 3).

   **Why the other options are wrong:**

   - (a) 10, (b) 6 and (c) 14 all leave a remainder of 2 after the 4s, so greedy uses extra 1-coins.

   **Remember for the exam:**

   - A coin system where greedy is always optimal is called **canonical**.
   - {1, 3, 4} is **not** canonical; use Dynamic Programming for it.
   - DP rule: $dp[x] = 1 + \min(dp[x-c])$ for each coin $c \le x$.

   </blockquote>
   </details>

31. **Dijkstra's algorithm is a prime example of** *[nipu bhai mcq clouditorg exam]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Branch and bound  
   (d) Greedy algorithm

   answer: d — Greedy algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Greedy algorithm.** At each step Dijkstra's algorithm picks the unvisited vertex with the smallest known distance and fixes it for good. Taking the best choice right now, and never changing it, is the greedy approach.

   **How Dijkstra works.** It finds the shortest path from one source vertex to all other vertices (*single-source shortest path*) in a graph with **non-negative** edge weights.

   - Set distance of the source to 0 and all others to infinity.
   - Pick the unvisited vertex with the smallest distance (greedy choice) and mark it as done.
   - *Relax* its edges: if going through it gives a shorter path to a neighbour, update that neighbour's distance.
   - Repeat until all vertices are done.

   **Why the other options are wrong:**

   - (a) Dynamic programming fits Bellman-Ford and Floyd-Warshall, which build answers from stored subproblem results.
   - (b) Backtracking tries choices and undoes them; Dijkstra never undoes a finalised vertex.
   - (c) Branch and bound is used for optimisation problems such as the 0/1 knapsack or TSP, by pruning a search tree.

   **Remember for the exam:**

   | Algorithm | Problem | Technique | Negative edges? |
   |---|---|---|---|
   | Dijkstra | Single-source | Greedy | No |
   | Bellman-Ford | Single-source | Dynamic Programming | Yes (detects negative cycles) |
   | Floyd-Warshall | All-pairs | Dynamic Programming | Yes (no negative cycles) |
   | Prim / Kruskal | Minimum spanning tree | Greedy | Yes |

   - Dijkstra with a binary heap: $O((V + E) \log V)$.

   </blockquote>
   </details>

32. **Which algorithmic approach does the Floyd-Warshall algorithm use to find the all-pairs shortest path?** *[nipu bhai mcq clouditorg exam]*  
   (a) Greedy Method  
   (b) Divide and Conquer  
   (c) Dynamic Programming  
   (d) Backtracking

   answer: c — Dynamic Programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Dynamic Programming.** Floyd-Warshall finds the shortest path between every pair of vertices by reusing the answers it stored for smaller subproblems, which is Dynamic Programming.

   **How it works.** It keeps a distance matrix $dist[i][j]$. Then it allows the vertices one by one as possible "middle stops". When vertex $k$ is allowed, it checks for every pair:

   $dist[i][j] = \min(dist[i][j],\ dist[i][k] + dist[k][j])$

   So the answer "using middle vertices 1..k" is built from the stored answer "using middle vertices 1..k-1". Storing and reusing these results is exactly the DP idea.

   ```c
   for (k = 0; k < V; k++)
       for (i = 0; i < V; i++)
           for (j = 0; j < V; j++)
               if (dist[i][k] + dist[k][j] < dist[i][j])
                   dist[i][j] = dist[i][k] + dist[k][j];
   ```

   **Why the other options are wrong:**

   - (a) Greedy is Dijkstra's approach; Floyd-Warshall does not lock in a single best choice per step.
   - (b) Divide and conquer splits a problem into independent halves; Floyd-Warshall's subproblems overlap.
   - (d) Backtracking explores and undoes choices; Floyd-Warshall just fills a table.

   **Remember for the exam:**

   - Problem: **all-pairs** shortest path.
   - Time $O(V^3)$, space $O(V^2)$.
   - Works with negative edge weights, but not with negative cycles (a negative value on the diagonal reveals one).
   - Also used to find the transitive closure of a graph (Warshall's algorithm).

   </blockquote>
   </details>

33. **Which technique stores solutions of overlapping subproblems?** *[nipu bhai mcq clouditorg exam]*  
   (a) Greedy  
   (b) Backtracking  
   (c) Dynamic Programming  
   (d) Divide and Conquer

   answer: c — Dynamic Programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Dynamic Programming.** Dynamic Programming saves the answer of each subproblem the first time it is solved, so overlapping subproblems are never solved twice.

   **The idea.** Many problems, when solved recursively, ask the same smaller question many times. For example, Fibonacci(5) needs Fibonacci(3) twice and Fibonacci(2) three times. DP stores each answer and reuses it. There are two ways to store:

   - **Memoization (top-down):** write the normal recursion, but keep a cache. Before computing, check if the answer is already in the cache.
   - **Tabulation (bottom-up):** fill a table in a loop, starting from the smallest subproblems up to the full problem.

   **Why the other options are wrong:**

   - (a) Greedy makes one choice per step and never looks back; it does not store subproblem answers.
   - (b) Backtracking tries choices and undoes them; it does not cache results.
   - (d) Divide and Conquer solves **independent** subproblems, so it has nothing to reuse.

   **Remember for the exam:**

   | | Memoization | Tabulation |
   |---|---|---|
   | Direction | Top-down | Bottom-up |
   | Uses | Recursion + cache | Loop + table |
   | Solves | Only needed subproblems | All subproblems |
   | Risk | Deep recursion stack | None from recursion |

   - DP needs: overlapping subproblems + optimal substructure.
   - Naive Fibonacci $O(2^n)$ → DP Fibonacci $O(n)$.

   </blockquote>
   </details>

34. **What is the main idea of Dynamic Programming?** *[nipu bhai mcq clouditorg exam]*  
   (a) Divide problem into unrelated subproblems  
   (b) Solve problems using recursion only  
   (c) Solve overlapping subproblems and store results  
   (d) Use greedy choice at every step

   answer: c — Solve overlapping subproblems and store results  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Solve overlapping subproblems and store results.** Dynamic Programming breaks a problem into smaller subproblems that repeat, solves each one once, and stores the result for reuse.

   **Why this saves time.** Without storage, a recursive solution keeps solving the same subproblems again and again, which often takes exponential time. DP keeps a table (or cache), so each subproblem is solved only once. For example, computing the 40th Fibonacci number with plain recursion makes hundreds of millions of calls, but DP needs only 40 steps.

   A problem suits DP when it has:

   - **Overlapping subproblems:** the same smaller problem comes up many times.
   - **Optimal substructure:** the best answer is built from the best answers of smaller problems.

   **Why the other options are wrong:**

   - (a) Unrelated (independent) subproblems describe **Divide and Conquer**, not DP.
   - (b) DP does not need recursion at all; tabulation uses plain loops. Recursion alone, without storing results, is not DP.
   - (d) Making the locally best choice at each step is the **Greedy** method.

   **Remember for the exam:**

   - DP was introduced by **Richard Bellman** in the 1950s.
   - Two styles: memoization (top-down) and tabulation (bottom-up).
   - DP trades extra memory for less time.
   - Classic DP problems: Fibonacci, 0/1 knapsack, LCS, LIS, edit distance, matrix chain multiplication, coin change, Floyd-Warshall, Bellman-Ford.

   </blockquote>
   </details>

35. **Which of the following is a greedy algorithm?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Floyd-Warshall algorithm  
   (b) Merge sort  
   (c) Bellman-Ford algorithm  
   (d) Kruskal's algorithm

   answer: d — Kruskal's algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Kruskal's algorithm.** Kruskal's algorithm builds a minimum spanning tree by always picking the smallest-weight edge that does not form a cycle. This "take the cheapest safe option now" rule is greedy.

   **How Kruskal works.** A *minimum spanning tree* (MST) connects all vertices of a weighted graph using the least total edge weight and no cycles.

   - Sort all edges by weight, smallest first.
   - Take edges one by one. Add an edge if it does not form a cycle with the edges already chosen.
   - A *Disjoint Set* (Union-Find) structure is used to check for cycles quickly.
   - Stop when $V - 1$ edges have been added.

   **Why the other options are wrong:**

   - (a) Floyd-Warshall (all-pairs shortest path) is **Dynamic Programming**.
   - (b) Merge sort is **Divide and Conquer**.
   - (c) Bellman-Ford (single-source shortest path with negative edges) is **Dynamic Programming**.

   **Remember for the exam:**

   | Algorithm | Technique |
   |---|---|
   | Kruskal, Prim | Greedy (MST) |
   | Dijkstra | Greedy (shortest path) |
   | Huffman, activity selection, fractional knapsack | Greedy |
   | Bellman-Ford, Floyd-Warshall | Dynamic Programming |
   | Merge sort, quick sort, binary search | Divide and Conquer |

   - Kruskal time: $O(E \log E)$, which equals $O(E \log V)$.
   - Kruskal works edge by edge; Prim grows one tree vertex by vertex.

   </blockquote>
   </details>

36. **The length of the longest common subsequence of ABCDGH and AEDFHR is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 4  
   (b) 5  
   (c) 2  
   (d) 3

   answer: d — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 3.** The longest common subsequence of ABCDGH and AEDFHR is ADH, which has length 3.

   **What is an LCS?** A *subsequence* keeps the original order of characters but may skip some. The *longest common subsequence* (LCS) is the longest subsequence that appears in both strings.

   **Finding it:**

   - In ABCDGH: **A** B C **D** G **H** → A, D, H in order.
   - In AEDFHR: **A** E **D** F **H** R → A, D, H in order.

   Can we get 4? The only letters both strings share are A, D and H (B, C, G appear only in the first; E, F, R only in the second). So no common subsequence can be longer than 3. The answer is ADH, length 3. This is the standard GeeksforGeeks example.

   **Why the other options are wrong:**

   - (a) 4 and (b) 5 are impossible: the two strings share only three letters.
   - (c) 2 is too short: ADH has three letters.

   **Remember for the exam:**

   - DP recurrence: if $X[i] = Y[j]$, $L[i][j] = L[i-1][j-1] + 1$; otherwise $L[i][j] = \max(L[i-1][j], L[i][j-1])$.
   - Time and space: $O(m \times n)$; space can be reduced to $O(\min(m, n))$ if only the length is needed.
   - Another classic example: LCS of ABCBDAB and BDCABA has length 4 (e.g. BCBA).
   - LCS is used in the `diff` tool and in DNA sequence comparison.

   </blockquote>
   </details>

37. **0/1 knapsack: weights {2,3,4,5}, values {3,4,5,6} and capacity 5. The maximum value is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 8  
   (b) 6  
   (c) 9  
   (d) 7

   answer: d — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 7.** Taking the items of weight 2 and 3 fills the capacity of 5 exactly and gives value 3 + 4 = 7, which beats every other choice.

   **0/1 knapsack** means each item is taken whole or left out. With capacity 5, list every subset that fits:

   | Items (weight, value) | Total weight | Total value |
   |---|---|---|
   | (2, 3) | 2 | 3 |
   | (3, 4) | 3 | 4 |
   | (4, 5) | 4 | 5 |
   | (5, 6) | 5 | 6 |
   | (2, 3) + (3, 4) | 5 | **7** |
   | (2, 3) + (4, 5) | 6 | too heavy |

   The best value is 7.

   **Why the other options are wrong:**

   - (a) 8 would need, for example, weights 2 + 4 (value 3 + 5), but that is 6 units, more than the capacity.
   - (b) 6 is the single item of weight 5; it is valid but smaller.
   - (c) 9 would need weights 3 + 4 (value 4 + 5) = 7 units, which does not fit.

   **Remember for the exam:**

   - DP recurrence: $K[i][w] = \max(K[i-1][w],\ v_i + K[i-1][w - w_i])$ if $w_i \le w$, else $K[i-1][w]$.
   - Time $O(nW)$; it is *pseudo-polynomial* because it depends on the size of $W$.
   - Greedy by value/weight ratio is **not** guaranteed optimal for 0/1 knapsack (it is for fractional knapsack).
   - 0/1 knapsack is NP-hard in general.

   </blockquote>
   </details>

38. **Huffman coding is applied to frequencies 3, 5, 7, 9, 12. The total weighted code length (sum of frequency x code length) is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 76  
   (b) 80  
   (c) 72  
   (d) 84

   answer: b — 80  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 80.** Merging the two smallest nodes each time gives merge values 8, 15, 21 and 36, and their sum 8 + 15 + 21 + 36 = 80 equals the total weighted code length.

   **Building the Huffman tree** (always merge the two smallest):

   | Step | Queue before | Merge | New node |
   |---|---|---|---|
   | Step 1 | 3, 5, 7, 9, 12 | 3 + 5 | 8 |
   | Step 2 | 7, 8, 9, 12 | 7 + 8 | 15 |
   | Step 3 | 9, 12, 15 | 9 + 12 | 21 |
   | Step 4 | 15, 21 | 15 + 21 | 36 (root) |

   **Check with code lengths (depths):**

   | Frequency | Depth | Freq × Depth |
   |---|---|---|
   | 3 | 3 | 9 |
   | 5 | 3 | 15 |
   | 7 | 2 | 14 |
   | 9 | 2 | 18 |
   | 12 | 2 | 24 |
   | | **Total** | **80** |

   Both methods give 80. The shortcut works because each merge adds one bit to every character below it, so the sum of all internal node values equals $\sum$ (frequency × code length).

   **Why the other options are wrong:** 72, 76 and 84 do not match the Huffman tree. A fixed-length 3-bit code would need 36 × 3 = 108 bits, so 80 is the optimal (smallest) total.

   **Remember for the exam:**

   - Total bits = sum of all internal (merged) node values.
   - Average code length = 80 / 36 ≈ 2.22 bits per symbol.
   - Huffman is greedy, uses a min-heap, and runs in $O(n \log n)$.

   </blockquote>
   </details>

## Algorithm Design Paradigms (29)

1. **An algorithm in which we divide the problem into subproblems and then we combine the subsolutions to form a solution to is known as ____________** *[nipu bhai mcq 142]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Greedy Algorithm  
   (d) None of the mentioned

   answer: b — Divide and Conquer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Divide and Conquer.** Divide and Conquer splits a problem into smaller subproblems, solves each one, and then combines their solutions into the answer for the whole problem.

   **The three steps of Divide and Conquer:**

   - **Divide:** break the problem into smaller subproblems of the same type.
   - **Conquer:** solve each subproblem, usually by recursion. Very small subproblems are solved directly (the *base case*).
   - **Combine:** join the sub-solutions to get the final answer.

   Example: merge sort divides the array into two halves, sorts each half recursively, and combines them by merging two sorted lists.

   **Why the other options are wrong:**

   - (a) Brute force tries every possible answer; it does not split and combine.
   - (c) Greedy makes the best local choice at each step and never splits the problem into parts to combine later.
   - (d) "None of the mentioned" is wrong because option (b) is correct.

   **Remember for the exam:**

   | Algorithm | Recurrence | Time |
   |---|---|---|
   | Binary search | $T(n) = T(n/2) + O(1)$ | $O(\log n)$ |
   | Merge sort | $T(n) = 2T(n/2) + O(n)$ | $O(n \log n)$ |
   | Quick sort | average $2T(n/2) + O(n)$ | $O(n \log n)$ avg, $O(n^2)$ worst |
   | Strassen's matrix multiplication | $7T(n/2) + O(n^2)$ | $O(n^{2.81})$ |

   - Divide and Conquer subproblems are **independent**; if they overlap, use Dynamic Programming.
   - Recurrences of this kind are solved with the **Master Theorem**.

   </blockquote>
   </details>

2. **An algorithm which tries all the possibilities until a satisfactory result is found and is generally time consuming ________** *[nipu bhai mcq 143]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Dynamic programming algorithms  
   (d) None of the mentioned

   answer: a — Brute Force  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Brute Force.** A brute force algorithm tries every possible candidate one by one until it finds one that works, so it is usually very slow.

   **What brute force means.** It is the simplest, most direct way to solve a problem: list all possible solutions and check each one. It does not use any clever trick to skip candidates. Because of this it is guaranteed to find the answer (if one exists), but the number of candidates often grows very fast, for example $n!$ orderings or $2^n$ subsets.

   Example: to crack a 4-digit PIN by brute force, try 0000, 0001, ... up to 9999 (10,000 tries).

   **Why the other options are wrong:**

   - (b) Divide and conquer splits the problem into smaller parts and combines them; it does not test every possibility.
   - (c) Dynamic programming stores subproblem answers to avoid repeated work, so it is much faster than trying everything.
   - (d) "None of the mentioned" is wrong because (a) fits.

   **Remember for the exam:**

   | Technique | Key idea |
   |---|---|
   | Brute force / exhaustive search | Try every possibility |
   | Backtracking | Build step by step, undo a choice when it fails (prunes dead branches) |
   | Branch and bound | Like backtracking, but uses bounds to prune for optimisation problems |
   | Greedy | Best local choice at each step |
   | Dynamic Programming | Store and reuse subproblem answers |

   - Examples of brute force: linear search, naive string matching ($O(mn)$), trying all routes in TSP ($O(n!)$).

   </blockquote>
   </details>

3. **For a recursive algorithm ________** *[nipu bhai mcq 143]*  
   (a) a base case is necessary and is solved without recursion.  
   (b) a base case is not necessary  
   (c) doesnot solve a base case directly  
   (d) none of the mentioned

   answer: a — a base case is necessary and is solved without recursion.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) a base case is necessary and is solved without recursion.** A recursive algorithm must have a base case, a simple input whose answer is returned directly, so that the chain of calls eventually stops.

   **How recursion works.** A *recursive* function solves a problem by calling itself on a smaller input. Every recursive function has two parts:

   - **Base case:** the smallest input, answered directly with no further call.
   - **Recursive case:** the function calls itself with a smaller input that moves toward the base case.

   ```c
   int fact(int n) {
       if (n == 0) return 1;
       return n * fact(n - 1);
   }
   ```

   Here `n == 0` is the base case. Without it, `fact` would keep calling itself forever. Each call uses space on the *call stack*, so the program would eventually crash with a **stack overflow**.

   **Why the other options are wrong:**

   - (b) Without a base case the recursion never ends, so it is necessary.
   - (c) The base case must be solved directly; if it also recursed, the calls would never stop.
   - (d) "None of the mentioned" is wrong because (a) is correct.

   **Remember for the exam:**

   - Missing or unreachable base case → infinite recursion → stack overflow.
   - Recursion uses a **stack** (LIFO) to keep track of calls.
   - *Tail recursion*: the recursive call is the last operation; compilers can optimise it into a loop.
   - Every recursive algorithm can be rewritten as an iterative one using an explicit stack.

   </blockquote>
   </details>

4. **Match the following with respect to algorithm paradigms:** *[nipu bhai mcq 143]*  
   List-I

   A. Merge sort

   B. Huffman coding

   C. Optimal polygon triangulation

   D. Subset sum problem

   List-II

   1. Dynamic programming

   2. Greedy approach

   3. Divide and conquer

   4. Backtracking

   Codes:

   | | A | B | C | D |
   |---|---|---|---|---|
   | a) | 3 | 1 | 2 | 4 |
   | b) | 2 | 1 | 4 | 3 |
   | c) | 2 | 1 | 3 | 4 |
   | d) | 3 | 2 | 1 | 4 |

   answer: D — Subset sum problem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A-3, B-2, C-1, D-4.** Merge sort is divide and conquer, Huffman coding is greedy, optimal polygon triangulation is dynamic programming, and subset sum is solved by backtracking.

   **Matching each item:**

   | List-I | Technique | Code | Reason |
   |---|---|---|---|
   | A. Merge sort | Divide and conquer | 3 | Splits the array in halves, sorts each, then merges |
   | B. Huffman coding | Greedy approach | 2 | Always merges the two lowest-frequency nodes |
   | C. Optimal polygon triangulation | Dynamic programming | 1 | Uses a table of best costs for sub-polygons, like matrix chain multiplication |
   | D. Subset sum problem | Backtracking | 4 | Builds a subset item by item and backs out when the sum overshoots |

   So the code is A-3, B-2, C-1, D-4, which is row (d).

   **Why the other options are wrong:**

   - (a) gives Huffman coding to DP and triangulation to greedy, which is reversed.
   - (b) and (c) call merge sort greedy and Huffman coding DP; both are wrong.

   **Note:** subset sum can also be solved with dynamic programming in $O(n \times \text{sum})$ time. But here code 1 (DP) is already needed for polygon triangulation, and backtracking is the textbook method listed for subset sum, so D-4 is the intended match.

   **Remember for the exam:**

   | Technique | Classic examples |
   |---|---|
   | Divide and conquer | Merge sort, quick sort, binary search, Strassen |
   | Greedy | Huffman, Prim, Kruskal, Dijkstra, fractional knapsack, activity selection |
   | Dynamic programming | Matrix chain, polygon triangulation, LCS, 0/1 knapsack, Floyd-Warshall |
   | Backtracking | N-Queens, subset sum, sudoku, graph colouring, Hamiltonian cycle |

   </blockquote>
   </details>

5. **Merge sort uses** *[nipu bhai mcq 157]*  
   (a) Divide and conquer strategy  
   (b) Backtracking approach  
   (c) Heuristic search  
   (d) Greedy approach

   answer: a — Divide and conquer strategy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Divide and conquer strategy.** Merge sort splits the array into two halves, sorts each half recursively, and merges the two sorted halves, which is the divide and conquer method.

   **How merge sort works:**

   - **Divide:** split the array at the middle into two halves.
   - **Conquer:** sort each half by calling merge sort on it. A one-element array is already sorted (base case).
   - **Combine:** merge the two sorted halves into one sorted array by repeatedly taking the smaller front element.

   Example: [38, 27, 43, 3] → [38, 27] and [43, 3] → [27, 38] and [3, 43] → merge → [3, 27, 38, 43].

   **Why the other options are wrong:**

   - (b) Backtracking tries choices and undoes them (e.g. N-Queens); merge sort never undoes anything.
   - (c) Heuristic search uses rules of thumb to guess good paths (e.g. A*); merge sort is exact.
   - (d) Greedy makes one best local choice per step; merge sort splits and merges instead.

   **Remember for the exam:**

   | Property | Merge sort |
   |---|---|
   | Time (best, average, worst) | $O(n \log n)$ in all cases |
   | Recurrence | $T(n) = 2T(n/2) + O(n)$ |
   | Extra space | $O(n)$ (not in-place for arrays) |
   | Stable? | Yes |
   | Good for | Linked lists, external sorting of huge files |

   - Quick sort is also divide and conquer, but it is in-place and its worst case is $O(n^2)$.

   </blockquote>
   </details>

6. **What is the main idea behind the Divide and Conquer approach?** *[nipu bhai mcq 159]*  
   (a) Iteratively solving a problem.  
   (b) Dividing a problem into smaller subproblems, solving them independently, and combining the solutions.  
   (c) Using a greedy approach to find the optimal solution.  
   (d) Sorting elements in ascending order.

   answer: b — Dividing a problem into smaller subproblems, solving them independently, and combining the solutions.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Dividing a problem into smaller subproblems, solving them independently, and combining the solutions.** That sentence is the definition of the divide and conquer approach.

   **The idea.** A big problem is often easier to solve when broken into smaller pieces of the same kind. Divide and conquer has three steps:

   - **Divide:** split the problem into smaller subproblems.
   - **Conquer:** solve each subproblem on its own, usually by recursion. Tiny subproblems are solved directly (base case).
   - **Combine:** join the answers of the subproblems into the answer for the original problem.

   The subproblems are **independent**, meaning they do not share work. That is the key difference from Dynamic Programming, where subproblems overlap and their answers are stored for reuse.

   **Why the other options are wrong:**

   - (a) Solving iteratively (with loops) is a coding style, not the idea of divide and conquer, which is normally recursive.
   - (c) Using a greedy approach is a different design technique.
   - (d) Sorting in ascending order is one task that divide and conquer can do (merge sort), not the idea itself.

   **Remember for the exam:**

   - Examples: binary search, merge sort, quick sort, Strassen's matrix multiplication, Karatsuba multiplication, closest pair of points.
   - Running time is written as a recurrence like $T(n) = aT(n/b) + f(n)$ and solved with the **Master Theorem**.
   - Binary search: $O(\log n)$; merge sort: $O(n \log n)$.
   - Independent subproblems → Divide and Conquer; overlapping subproblems → Dynamic Programming.

   </blockquote>
   </details>

7. **Which problem is NOT typically solved using Divide and Conquer?** *[nipu bhai mcq 160]*  
   (a) Quick Sort  
   (b) Linear Search  
   (c) Merge Sort  
   (d) Binary Search

   answer: b — Linear Search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Linear Search.** Linear search just checks the items one by one from the start. It never splits the problem into smaller parts, so it is not a divide and conquer algorithm.

   *Divide and conquer* is a design method with three steps:
   - **Divide:** break the problem into smaller sub-problems of the same type.
   - **Conquer:** solve each sub-problem, usually by recursion (a function calling itself).
   - **Combine:** join the small answers into the answer for the whole problem.

   Linear search has none of these steps. It is a simple *brute force* (try everything) method that takes O(n) time.

   **Why the other options are wrong:**
   - (a) Quick Sort: divides the array around a pivot and sorts both parts recursively.
   - (c) Merge Sort: splits the array into two halves, sorts them and merges them.
   - (d) Binary Search: looks at the middle item and then works on only one half. It is often listed as divide and conquer (some books call it *decrease and conquer*).

   **Remember for the exam:**

   | Algorithm | Technique | Time |
   |---|---|---|
   | Linear search | Brute force | O(n) |
   | Binary search | Divide (decrease) and conquer | O(log n) |
   | Merge sort | Divide and conquer | O(n log n) |
   | Quick sort | Divide and conquer | O(n log n) avg, O(n²) worst |
   | Bubble / Selection sort | Brute force (comparison) | O(n²) |

   </blockquote>
   </details>

8. **Divide and Conquer algorithms generally have which time complexity?** *[nipu bhai mcq 160]*  
   (a) O(n²)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(n!)

   answer: c — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(n log n).** The classic divide and conquer algorithms, such as merge sort, split the input into two halves and do linear work at each level, which gives O(n log n).

   A divide and conquer algorithm is usually described by a *recurrence*, an equation that gives the running time in terms of smaller inputs: $T(n) = aT(n/b) + f(n)$. Here *a* is the number of sub-problems, *n/b* is the size of each one, and *f(n)* is the cost of dividing and combining.

   For merge sort, $T(n) = 2T(n/2) + O(n)$. The array is halved about log n times, so there are log n levels, and each level does O(n) work to merge. Total: O(n log n). This is the result exams expect for the "typical" divide and conquer algorithm.

   Note: not every divide and conquer algorithm is O(n log n). Binary search is O(log n) and Strassen's method is about O(n^2.81). The question asks about the general or typical case.

   **Why the other options are wrong:**
   - (a) O(n²): this is typical of simple brute force sorts like bubble sort.
   - (b) O(log n): true only for binary search, which keeps just one half.
   - (d) O(n!): this is the cost of trying every permutation, e.g. brute force TSP.

   **Remember for the exam:**

   | Recurrence | Example | Result |
   |---|---|---|
   | T(n) = T(n/2) + c | Binary search | O(log n) |
   | T(n) = 2T(n/2) + n | Merge sort | O(n log n) |
   | T(n) = 3T(n/2) + n | Karatsuba | O(n^1.59) |
   | T(n) = 7T(n/2) + n² | Strassen | O(n^2.81) |

   </blockquote>
   </details>

9. **What is a common disadvantage of Divide and Conquer algorithms?** *[nipu bhai mcq 160]*  
   (a) Simple implementation  
   (b) High memory usage for recursion  
   (c) Always unstable  
   (d) Cannot sort arrays

   answer: b — High memory usage for recursion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) High memory usage for recursion.** Divide and conquer algorithms are usually recursive, and every recursive call takes space on the call stack. Some, like merge sort, also need extra arrays.

   When a function calls itself, the computer saves the state of each call (its variables and return address) on the *call stack*. A deep recursion therefore uses a lot of memory, and if the stack runs out we get a *stack overflow*. On top of that, many divide and conquer algorithms store intermediate results. Merge sort, for example, needs an extra array of size n for merging.

   There is also time overhead: splitting the problem and joining the results costs extra work, which makes divide and conquer slower than a simple loop for very small inputs.

   **Why the other options are wrong:**
   - (a) Simple implementation: this would be an advantage, not a disadvantage (and recursive code is often harder, not simpler).
   - (c) Always unstable: false. Merge sort is a divide and conquer algorithm and it is stable.
   - (d) Cannot sort arrays: false. Merge sort and quick sort are divide and conquer sorting algorithms.

   **Remember for the exam:**
   - Advantages: efficient on large inputs, easy to run in parallel (sub-problems are independent), good use of cache memory.
   - Disadvantages: recursion stack space, extra memory for intermediate results, overhead on small inputs, can be hard to design.
   - Merge sort extra space: O(n). Quick sort stack space: O(log n) average, O(n) worst.
   - If sub-problems overlap, divide and conquer recomputes them; use dynamic programming instead.

   </blockquote>
   </details>

10. **Algorithm design technique used in quick sort algorithm is** *[nipu bhai mcq 169]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Divide and conquer  
   (d) Greedy method

   answer: c — Divide and conquer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Divide and conquer.** Quick sort picks a *pivot*, splits the array into elements smaller and larger than the pivot, and then sorts each part recursively.

   Quick sort follows the three divide and conquer steps:
   - **Divide:** the *partition* step puts the pivot in its final place, with smaller items on its left and larger items on its right.
   - **Conquer:** quick sort is called again on the left part and on the right part.
   - **Combine:** nothing to do. Once both parts are sorted, the whole array is sorted.

   This is the opposite of merge sort, where dividing is trivial (just cut in half) and the real work is in combining (merging).

   **Why the other options are wrong:**
   - (a) Dynamic programming: stores answers of overlapping sub-problems; quick sort's two parts do not overlap.
   - (b) Backtracking: tries choices and undoes them on failure, as in N-Queens; quick sort never undoes anything.
   - (d) Greedy method: makes the best local choice at each step, as in Prim's or Kruskal's MST; quick sort does not.

   **Remember for the exam:**

   | Point | Quick sort |
   |---|---|
   | Technique | Divide and conquer |
   | Best / Average | O(n log n) |
   | Worst | O(n²) (e.g. already sorted input with first or last element as pivot) |
   | In-place? | Yes |
   | Stable? | No |
   | Hard work done in | Divide (partition) step |

   </blockquote>
   </details>

11. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 171]*  
   List-I

   A. All pairs shortest path

   B. Quick sort

   C. Minimum weight spanning tree

   D. Connected Components

   List-II

   1. Greedy

   2. Depth-first search

   3. Dynamic programming

   4. Divide and conquer

   Codes:

   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | 2 | 4 | 1 | 3 |
   | (b) | 3 | 4 | 1 | 2 |
   | (c) | 3 | 4 | 2 | 1 |
   | (d) | 4 | 1 | 2 | 3 |

   answer: B — Quick sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A-3, B-4, C-1, D-2.** All pairs shortest path is solved by dynamic programming, quick sort by divide and conquer, minimum spanning tree by a greedy method, and connected components by depth-first search.

   - **A. All pairs shortest path → 3 (Dynamic programming).** The *Floyd-Warshall* algorithm finds the shortest path between every pair of vertices. It builds answers step by step, reusing stored results: $d[i][j] = \min(d[i][j],\ d[i][k] + d[k][j])$. Reusing stored answers of overlapping sub-problems is dynamic programming.
   - **B. Quick sort → 4 (Divide and conquer).** It partitions the array around a pivot and sorts the two parts recursively.
   - **C. Minimum weight spanning tree → 1 (Greedy).** Prim's and Kruskal's algorithms always pick the cheapest safe edge next.
   - **D. Connected components → 2 (Depth-first search).** Start a DFS from any unvisited vertex; every vertex it reaches is in the same component. Repeat from the next unvisited vertex. This takes O(V + E).

   **Why the other options are wrong:**
   - (a) puts A with DFS and D with dynamic programming, which is swapped.
   - (c) puts C with DFS and D with greedy, which is swapped.
   - (d) puts A with divide and conquer and B with greedy, both wrong.

   **Remember for the exam:**

   | Problem | Algorithm | Technique |
   |---|---|---|
   | All pairs shortest path | Floyd-Warshall, O(V³) | Dynamic programming |
   | Single source shortest path | Dijkstra | Greedy |
   | Single source, negative edges | Bellman-Ford | Dynamic programming |
   | MST | Prim, Kruskal | Greedy |
   | Connected components / cycle detection | DFS or BFS | Graph traversal |

   </blockquote>
   </details>

12. **Which of the following is NOT based on Divide and Conquer?** *[nipu bhai mcq 175]*  
   (a) Binary Search  
   (b) Strassen's Matrix Multiplication  
   (c) Euclidean Algorithm for GCD  
   (d) Dijkstra's Algorithm

   answer: d — Dijkstra's Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Dijkstra's Algorithm.** Dijkstra's algorithm is a *greedy* algorithm. At each step it picks the unvisited vertex with the smallest known distance and fixes it. It never splits the graph into smaller sub-problems.

   A *greedy* algorithm makes the choice that looks best right now and never goes back to change it. Dijkstra does exactly this: it keeps a set of vertices whose shortest distance is final, and each step it adds the closest remaining vertex and updates (relaxes) its neighbours.

   **Why the other options are wrong (they are divide and conquer style):**
   - (a) Binary Search: checks the middle element and then works on one half only.
   - (b) Strassen's Matrix Multiplication: splits each matrix into four blocks and uses 7 recursive block multiplications.
   - (c) Euclidean Algorithm for GCD: uses $\gcd(a, b) = \gcd(b, a \bmod b)$, so each step reduces the problem to one smaller problem. Strictly, many books call this *decrease and conquer* (one smaller sub-problem) rather than divide and conquer, but among these options Dijkstra is clearly the one that is not.

   **Remember for the exam:**
   - Dijkstra: greedy, single source shortest path, fails with negative edge weights, O((V + E) log V) with a binary heap.
   - Bellman-Ford: dynamic programming, handles negative edges, O(VE).
   - Other greedy algorithms: Prim, Kruskal, Huffman coding, fractional knapsack, activity selection.
   - Other divide and conquer algorithms: merge sort, quick sort, Karatsuba, closest pair of points, FFT.

   </blockquote>
   </details>

13. **Strassen's Matrix Multiplication algorithm improves over classical matrix multiplication by:** *[nipu bhai mcq 175]*  
   (a) Using Greedy strategy  
   (b) Reducing number of recursive multiplications  
   (c) Avoiding recursion  
   (d) Using hashing

   answer: b — Reducing number of recursive multiplications  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Reducing number of recursive multiplications.** Strassen's method multiplies two matrices using only 7 multiplications of half-size blocks instead of the usual 8, at the cost of a few extra additions.

   The *classical* method multiplies two n × n matrices with three nested loops, which takes O(n³) time. A simple divide and conquer version splits each matrix into four n/2 × n/2 blocks and needs 8 block multiplications: $T(n) = 8T(n/2) + O(n^2)$, which is still O(n³).

   Volker Strassen (1969) found a clever set of 7 products (p1 to p7). The four blocks of the answer are then built from these products using only additions and subtractions. Since adding matrices is cheap (O(n²)) and multiplying is expensive, saving one multiplication at every level of recursion adds up:
   $T(n) = 7T(n/2) + O(n^2) = O(n^{\log_2 7}) \approx O(n^{2.81})$.

   ![Strassen's method: the seven products p1 to p7 computed from the blocks a, b, c, d and e, f, g, h, and how they combine into the four blocks of the result](images/algorithm-strassen-seven-products.webp)
   *Figure: Strassen's seven products for a 2×2 block multiplication. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Using Greedy strategy: Strassen is divide and conquer, not greedy.
   - (c) Avoiding recursion: it depends on recursion.
   - (d) Using hashing: hashing plays no part in it.

   **Remember for the exam:**

   | Method | Block multiplications | Time |
   |---|---|---|
   | Classical (3 loops) | - | O(n³) |
   | Simple divide and conquer | 8 | O(n³) |
   | Strassen | 7 | O(n^2.81) |

   - Strassen has large hidden constants, uses extra memory, and is less accurate for floating point, so the classical method is often faster for small matrices.

   </blockquote>
   </details>

14. **Which property makes a problem suitable for Divide and Conquer?** *[nipu bhai mcq 176]*  
   (a) Overlapping subproblems  
   (b) Subproblems can be solved independently  
   (c) Uses heuristic  
   (d) Always optimal solution

   answer: b — Subproblems can be solved independently  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Subproblems can be solved independently.** Divide and conquer works best when the problem breaks into smaller parts that do not share work, so each part can be solved on its own and then combined.

   In merge sort, the left half and the right half of the array have nothing in common. Sorting one does not help or affect sorting the other. This independence is what makes divide and conquer efficient, and it also means the parts can be solved in parallel on different processors.

   If the sub-problems *overlap* (the same smaller problem comes up again and again), plain divide and conquer solves the same thing many times and wastes time. The naive recursive Fibonacci, where fib(3) is computed many times inside fib(5), is the standard example. For such problems we use *dynamic programming*, which stores each answer once and reuses it.

   **Why the other options are wrong:**
   - (a) Overlapping subproblems: this is the sign of dynamic programming, not divide and conquer.
   - (c) Uses heuristic: a *heuristic* is a rule of thumb used in AI search (e.g. A*); it is not the defining property here.
   - (d) Always optimal solution: this is about optimization methods; divide and conquer is a way to structure a solution, not a promise of optimality.

   **Remember for the exam:**

   | Property | Divide and conquer | Dynamic programming | Greedy |
   |---|---|---|---|
   | Sub-problems | Independent | Overlapping | One choice per step |
   | Stores answers? | No | Yes (memo / table) | No |
   | Approach | Top-down recursion | Top-down or bottom-up | Local best choice |
   | Example | Merge sort | Floyd-Warshall, 0/1 knapsack | Prim, Huffman |

   - Dynamic programming needs two properties: *optimal substructure* and *overlapping sub-problems*.

   </blockquote>
   </details>

15. **Branch and Bound is mainly used for solving:** *[nipu bhai mcq 178]*  
   (a) Sorting problems  
   (b) Optimization problems  
   (c) String matching problems  
   (d) Graph traversal problems

   answer: b — Optimization problems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Optimization problems.** Branch and bound is used to find the *best* solution (minimum cost or maximum profit) among a very large number of possible solutions.

   An *optimization problem* asks for the best answer, not just any valid answer. Branch and bound solves it like this:
   - **Branch:** split the set of possible solutions into smaller sets, forming a *state space tree*.
   - **Bound:** for each node, compute a *bound*, the best value any solution below that node could possibly reach.
   - **Prune:** if a node's bound is already worse than the best complete solution found so far, cut off that whole branch and never explore it.

   Pruning skips huge parts of the tree, so the search is much faster than trying everything, even though the worst case is still exponential.

   **Why the other options are wrong:**
   - (a) Sorting problems: solved directly by sorting algorithms such as merge sort or quick sort.
   - (c) String matching problems: solved by KMP, Rabin-Karp, Boyer-Moore and similar.
   - (d) Graph traversal problems: solved by BFS and DFS; branch and bound may use such a search, but its purpose is optimization.

   **Remember for the exam:**

   | Point | Backtracking | Branch and bound |
   |---|---|---|
   | Problem type | Decision (find any / all valid answers) | Optimization (find the best) |
   | Tree search | Mostly DFS | BFS, DFS or least-cost (best first) |
   | Pruning rule | Constraint is broken | Bound is worse than best so far |
   | Examples | N-Queens, sum of subsets, graph colouring | TSP, 0/1 knapsack, job assignment |

   - Kinds of branch and bound: FIFO (queue), LIFO (stack) and LC (least cost, priority queue).

   </blockquote>
   </details>

16. **Which of the following is typically solved using Branch and Bound?** *[nipu bhai mcq 178]*  
   (a) TSP (Travelling Salesman Problem)  
   (b) Minimum Spanning Tree  
   (c) Fibonacci Series  
   (d) DFS Traversal

   answer: a — TSP (Travelling Salesman Problem)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) TSP (Travelling Salesman Problem).** TSP is a hard optimization problem with a huge number of possible tours, and branch and bound is the classic exact method for it.

   In the *Travelling Salesman Problem*, a salesman must visit every city exactly once and come back to the start, using the shortest total distance. With n cities there are (n−1)!/2 different tours, so checking them all is impossible for large n. TSP is *NP-hard*, meaning no fast (polynomial time) algorithm is known.

   Branch and bound builds tours step by step. For each partial tour it computes a *lower bound* on the cost of any full tour that starts this way (for example, with the *reduced cost matrix* method). If that bound is already larger than the best complete tour found so far, the branch is cut off. This removes most of the search space.

   **Why the other options are wrong:**
   - (b) Minimum Spanning Tree: solved exactly and quickly by greedy algorithms (Prim, Kruskal).
   - (c) Fibonacci Series: computed with simple recursion or dynamic programming.
   - (d) DFS Traversal: DFS is itself a basic graph traversal, not a problem needing branch and bound.

   **Remember for the exam:**

   | TSP solved by | Time | Note |
   |---|---|---|
   | Brute force | O(n!) | Try every tour |
   | Dynamic programming (Held-Karp) | O(n² · 2ⁿ) | Exact |
   | Branch and bound | Exponential worst case, fast in practice | Exact, uses pruning |
   | Nearest neighbour (greedy) | O(n²) | Approximate only |

   - Other branch and bound problems: 0/1 knapsack, job assignment, 8-puzzle.

   </blockquote>
   </details>

17. **What is the objective of tower of hanoi puzzle?** *[nipu bhai mcq 179]*  
   (a) To move all disks to some other rod by following rules  
   (b) To divide the disks equally among the three rods by following rules  
   (c) To move all disks to some other rod in random order  
   (d) To divide the disks equally among three rods in random order

   answer: a — To move all disks to some other rod by following rules  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) To move all disks to some other rod by following rules.** The puzzle starts with all disks stacked on one rod, largest at the bottom, and the goal is to move the whole stack to another rod while obeying the rules.

   The *Tower of Hanoi* has three rods and n disks of different sizes. The rules are:
   - Move only one disk at a time.
   - Only the top disk of a rod can be moved.
   - A larger disk may never be placed on top of a smaller disk.

   The recursive solution is a classic example of recursion and divide and conquer thinking: move the top n−1 disks to the helper rod, move the largest disk to the target rod, then move the n−1 disks on top of it.

   ![A wooden Tower of Hanoi puzzle with eight disks stacked on the left rod and two empty rods](images/algorithm-tower-of-hanoi-puzzle.jpeg)
   *Figure: Tower of Hanoi with eight disks. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (b) Dividing disks equally among three rods is not the goal.
   - (c) Moving disks in random order breaks the rule that a bigger disk never goes on a smaller one.
   - (d) Equal division in random order is wrong on both counts.

   **Remember for the exam:**
   - Recurrence: $T(n) = 2T(n-1) + 1$, with $T(1) = 1$.
   - Minimum moves: $2^n - 1$. So 3 disks → 7 moves, 4 disks → 15, 5 disks → 31, 64 disks → $2^{64} - 1$.
   - Time complexity: O(2ⁿ). Space (recursion stack): O(n).
   - The largest disk moves only once; the smallest disk moves every other move.

   </blockquote>
   </details>

18. **Which Divide and Conquer algorithm is used to multiply large numbers faster than O(n$^2$)?** *[nipu bhai mcq 179]*  
   (a) Rabin-Karp  
   (b) Karatsuba Algorithm  
   (c) Bellman-Ford  
   (d) Prim's Algorithm

   answer: b — Karatsuba Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Karatsuba Algorithm.** Karatsuba multiplies two large n-digit numbers using 3 half-size multiplications instead of 4, which brings the time down from O(n²) to about O(n^1.59).

   The school method multiplies every digit of one number with every digit of the other, which takes O(n²). Karatsuba (1960) splits each number into a high half and a low half: $X = X_h \cdot 10^{m} + X_l$ and $Y = Y_h \cdot 10^{m} + Y_l$. Normally we would need four products: $X_hY_h$, $X_hY_l$, $X_lY_h$, $X_lY_l$.

   The trick is that the middle part can be found from one extra product:
   $X_hY_l + X_lY_h = (X_h + X_l)(Y_h + Y_l) - X_hY_h - X_lY_l$.
   So only three multiplications are needed. The recurrence is $T(n) = 3T(n/2) + O(n)$, which gives $O(n^{\log_2 3}) \approx O(n^{1.585})$.

   **Why the other options are wrong:**
   - (a) Rabin-Karp: a string matching algorithm that uses hashing.
   - (c) Bellman-Ford: a single source shortest path algorithm based on dynamic programming.
   - (d) Prim's Algorithm: a greedy algorithm for the minimum spanning tree.

   **Remember for the exam:**

   | Algorithm | Multiplies | Sub-products | Time |
   |---|---|---|---|
   | School method | Numbers | - | O(n²) |
   | Karatsuba | Numbers | 3 (instead of 4) | O(n^1.59) |
   | Strassen | Matrices | 7 (instead of 8) | O(n^2.81) |
   | FFT based (Schönhage-Strassen) | Numbers | - | O(n log n log log n) |

   </blockquote>
   </details>

19. **Which algorithm uses divide and conquer?** *[nipu bhai mcq clouditorg exam]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

   answer: c — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Merge sort.** Merge sort splits the list into two halves, sorts each half recursively, and then merges the two sorted halves into one sorted list.

   Merge sort is the textbook example of *divide and conquer*:
   - **Divide:** cut the array in the middle into two halves.
   - **Conquer:** sort each half by calling merge sort again, until a part has only one element (a single element is already sorted).
   - **Combine:** *merge* the two sorted halves by repeatedly taking the smaller front element of the two.

   ![Merge sort on the array 70 20 30 50 60 10 40: the array is divided down to single elements, then merged back up into the sorted array 10 20 30 40 50 60 70](images/algorithm-divide-and-conquer-merge-sort-working.webp)
   *Figure: Divide, conquer and merge steps of merge sort. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Bubble sort: repeatedly swaps neighbouring items that are out of order; it never divides the list.
   - (b) Selection sort: repeatedly finds the minimum and puts it at the front; no division.
   - (d) Linear search: checks items one by one; no division.

   **Remember for the exam:**

   | Sort | Technique | Best | Worst | Stable | Extra space |
   |---|---|---|---|---|---|
   | Merge sort | Divide and conquer | O(n log n) | O(n log n) | Yes | O(n) |
   | Quick sort | Divide and conquer | O(n log n) | O(n²) | No | O(log n) |
   | Bubble sort | Comparison / swapping | O(n) | O(n²) | Yes | O(1) |
   | Selection sort | Comparison | O(n²) | O(n²) | No | O(1) |

   - Merge sort recurrence: $T(n) = 2T(n/2) + O(n)$.
   - Merge sort is the usual choice for linked lists and external sorting.

   </blockquote>
   </details>

20. **The number of distinct solutions of the 6-Queens problem is** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 2  
   (c) 4  
   (d) 92

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** On a 6 × 6 board there are exactly 4 ways to place 6 queens so that no two attack each other.

   The *N-Queens problem* asks us to place N queens on an N × N chessboard so that no two queens share a row, a column or a diagonal. It is the classic example of *backtracking*: place a queen in the first row, move to the next row, and if no safe square is left, go back (backtrack) and move the previous queen.

   For N = 6 the search finds 4 solutions. They are all mirror images or rotations of one basic pattern, so there is only 1 *fundamental* (unique up to symmetry) solution. One of them, written as the column of the queen in rows 1 to 6, is (2, 4, 6, 1, 3, 5).

   Note that 6 queens has fewer solutions than 5 queens. The count does not always grow with N.

   **Why the other options are wrong:**
   - (a) 10: this is the count for N = 5.
   - (b) 2: this is the count for N = 4.
   - (d) 92: this is the count for the classic 8-Queens puzzle.

   **Remember for the exam:**

   | N | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
   |---|---|---|---|---|---|---|---|---|
   | All solutions | 1 | 0 | 0 | 2 | 10 | 4 | 40 | 92 |
   | Fundamental (unique) | 1 | 0 | 0 | 1 | 2 | 1 | 6 | 12 |

   - 4-Queens solutions: (2, 4, 1, 3) and (3, 1, 4, 2).
   - Technique: backtracking. Time: about O(N!).

   </blockquote>
   </details>

21. **Match algorithms with techniques: Prim, Floyd-Warshall, Mergesort, Hamiltonian circuit** *[nipu bhai mcq clouditorg exam]*  
   (a) P-ii, Q-iii, R-iv, S-i  
   (b) P-iii, Q-ii, R-i, S-iv  
   (c) P-i, Q-ii, R-iii, S-iv  
   (d) P-iii, Q-iv, R-i, S-ii

   answer: a — P-ii, Q-iii, R-iv, S-i  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) P-ii, Q-iii, R-iv, S-i.** Prim's algorithm is greedy, Floyd-Warshall is dynamic programming, merge sort is divide and conquer, and finding a Hamiltonian circuit uses backtracking.

   This question comes from GATE CSE 2015 (Set 1). The printed question has lost List-II. In the original, it is: (i) Backtracking, (ii) Greedy method, (iii) Dynamic programming, (iv) Divide and conquer, with P = Prim, Q = Floyd-Warshall, R = Mergesort, S = Hamiltonian circuit.

   - **P. Prim's MST → ii (Greedy).** At every step it adds the cheapest edge that joins the tree to a new vertex.
   - **Q. Floyd-Warshall → iii (Dynamic programming).** It finds all pairs shortest paths by reusing a table: $d[i][j] = \min(d[i][j],\ d[i][k] + d[k][j])$.
   - **R. Mergesort → iv (Divide and conquer).** Split in halves, sort each, merge.
   - **S. Hamiltonian circuit → i (Backtracking).** A *Hamiltonian circuit* visits every vertex exactly once and returns to the start. We extend the path one vertex at a time and backtrack when we get stuck.

   **Why the other options are wrong:**
   - (b) puts Prim with dynamic programming and mergesort with backtracking.
   - (c) puts Prim with backtracking and Floyd-Warshall with greedy.
   - (d) puts Floyd-Warshall with divide and conquer and the Hamiltonian circuit with greedy.

   **Remember for the exam:**

   | Technique | Classic algorithms |
   |---|---|
   | Greedy | Prim, Kruskal, Dijkstra, Huffman, fractional knapsack |
   | Dynamic programming | Floyd-Warshall, Bellman-Ford, 0/1 knapsack, LCS, matrix chain |
   | Divide and conquer | Merge sort, quick sort, binary search, Strassen, Karatsuba |
   | Backtracking | N-Queens, Hamiltonian circuit, sum of subsets, graph colouring |
   | Branch and bound | TSP, 0/1 knapsack, job assignment |

   </blockquote>
   </details>

22. **The word ____________comes from the name of a Persian mathematician Abu Ja'far Mohammed ibn-i Musa al Khowarizmi.** *[nipu bhai mcq 142]*  
   (a) Flowchart  
   (b) Flow  
   (c) Algorithm  
   (d) Syntax

   answer: c — Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Algorithm.** The word "algorithm" comes from the Latin form of the name of the 9th-century Persian scholar Muhammad ibn Musa al-Khwarizmi.

   Al-Khwarizmi worked at the House of Wisdom in Baghdad around 780–850 CE. His book on calculating with Hindu-Arabic numerals was translated into Latin, and his name became *Algoritmi* or *algorismus*. At first "algorism" meant the rules of arithmetic with these numerals. Over time the word changed to "algorithm" and came to mean any step-by-step method for solving a problem. His other famous book, *al-Jabr*, gave us the word "algebra".

   **Why the other options are wrong:**
   - (a) Flowchart: an English compound word for a diagram of steps; not from al-Khwarizmi.
   - (b) Flow: an ordinary English word.
   - (d) Syntax: comes from Greek *syntaxis*, meaning "arrangement".

   **Remember for the exam:**
   - Algorithm → from al-Khwarizmi; Algebra → from his book *al-Jabr*.
   - An *algorithm* is a finite set of clear steps that solves a problem.
   - Ways to write an algorithm: plain steps (natural language), *pseudocode*, and *flowchart*.
   - Al-Khwarizmi is often called the "father of algebra".

   </blockquote>
   </details>

23. **An Algorithm is ____________** *[nipu bhai mcq 142]*  
   (a) A procedure for solving a problem  
   (b) A problem  
   (c) A real life mathematical problem  
   (d) None of the mentioned

   answer: a — A procedure for solving a problem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A procedure for solving a problem.** An algorithm is a finite, step-by-step procedure that takes some input and produces the required output.

   Think of a cooking recipe: it lists clear steps in order, and if you follow them you get the dish. An algorithm is the same idea for computing. For example, "to find the largest number in a list, look at each number and remember the biggest one seen so far" is an algorithm. It does not depend on any programming language; a program is just an algorithm written in a language the computer understands.

   **Why the other options are wrong:**
   - (b) A problem: the algorithm is the method that solves a problem, not the problem itself.
   - (c) A real life mathematical problem: again, this is a problem, not a solution method.
   - (d) None of the mentioned: wrong, because (a) is correct.

   **Remember for the exam (characteristics of an algorithm, from Knuth):**
   - **Input:** zero or more inputs.
   - **Output:** at least one output.
   - **Definiteness:** every step is clear and has only one meaning.
   - **Finiteness:** it must stop after a finite number of steps.
   - **Effectiveness:** every step is simple enough to be carried out exactly.
   - An algorithm's quality is measured by *time complexity* (how long it runs) and *space complexity* (how much memory it uses).

   </blockquote>
   </details>

24. **Which category does the Euclidean Algorithm for GCD fall under?** *[nipu bhai mcq 177]*  
   (a) Graph Algorithm  
   (b) Mathematical Algorithm  
   (c) Greedy Algorithm  
   (d) Divide and Conquer

   answer: b — Mathematical Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Mathematical Algorithm.** Euclid's algorithm finds the greatest common divisor (GCD) of two numbers. It is a number theory method, so it is classed as a mathematical algorithm.

   The *GCD* of two numbers is the largest number that divides both of them. Euclid's algorithm uses one simple rule: $\gcd(a, b) = \gcd(b, a \bmod b)$, and $\gcd(a, 0) = a$. Example: gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = gcd(6, 0) = 6.

   Each step replaces the pair with a smaller pair until the remainder becomes 0. It runs in O(log min(a, b)) steps. Books and tutorial sites (such as GeeksforGeeks) list it under mathematical or number theory algorithms, together with sieve of Eratosthenes, modular exponentiation and Euler's totient.

   **Why the other options are wrong:**
   - (a) Graph Algorithm: it works on numbers, not on vertices and edges.
   - (c) Greedy Algorithm: there is no choice of a "best option" at each step; the rule is fixed.
   - (d) Divide and Conquer: each step makes just one smaller problem (this is sometimes called *decrease and conquer*), not several sub-problems to combine.

   **Remember for the exam:**
   - $\gcd(a, b) \times \text{lcm}(a, b) = a \times b$, so $\text{lcm}(a, b) = a \times b / \gcd(a, b)$.
   - Extended Euclid also finds x, y with $ax + by = \gcd(a, b)$; used to find the modular inverse in RSA.
   - Euclid's algorithm time: O(log min(a, b)). The worst case input is two consecutive Fibonacci numbers.

   </blockquote>
   </details>

25. **Which of the following is a characteristic of an efficient algorithm?** *[nipu bhai mcq 178]*  
   (a) Uses minimal CPU time  
   (b) Uses minimal memory  
   (c) Is easy to implement  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A good, efficient algorithm runs fast (little CPU time), uses little memory, and is practical to implement.

   *Efficiency* of an algorithm is mainly measured in two ways:
   - **Time complexity:** how the running time grows as the input size n grows, written with Big-O, e.g. O(n log n).
   - **Space complexity:** how much extra memory it needs as n grows, e.g. O(1) or O(n).

   Besides these, a practical algorithm should also be simple enough to code, test and maintain, because a very complex method is costly to build and easy to get wrong. Option (c) is a matter of practicality rather than strict efficiency, but the book and the standard MCQ answer count all three, so "All of the above" is expected.

   **Why the other options are not the best answer:**
   - (a), (b) and (c) are each true, but each covers only one part; (d) includes them all.

   **Remember for the exam:**
   - Often there is a *time-space trade-off*: using more memory (e.g. a hash table or a DP table) can save time.
   - Order of growth, fastest to slowest: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).
   - Big-O = upper bound (worst case), Big-Omega (Ω) = lower bound, Big-Theta (Θ) = tight bound.
   - Other properties of any algorithm: input, output, definiteness, finiteness, effectiveness.

   </blockquote>
   </details>

26. **What is the primary purpose of pseudo code?** *[nipu bhai mcq 178]*  
   (a) To document algorithms in natural language  
   (b) To compile and execute algorithms  
   (c) To debug code  
   (d) To optimize algorithms

   answer: a — To document algorithms in natural language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) To document algorithms in natural language.** Pseudocode describes the steps of an algorithm in simple, English-like statements so that people can read and understand the logic easily.

   *Pseudocode* ("pseudo" means "not real") looks a bit like a program but follows no strict language rules. It mixes plain English with common programming ideas such as IF, ELSE, WHILE and FOR. For example:

   ```text
   SET max TO first item
   FOR each item in list
       IF item > max THEN SET max TO item
   PRINT max
   ```

   Because it has no fixed syntax, a computer cannot compile or run it. Its job is to plan and explain an algorithm before writing real code, and to share the idea with others regardless of which programming language they use.

   **Why the other options are wrong:**
   - (b) To compile and execute algorithms: pseudocode cannot be compiled or run.
   - (c) To debug code: debugging is done on real code with a debugger.
   - (d) To optimize algorithms: optimization is done by analysing and changing the algorithm, not by writing it in pseudocode.

   **Remember for the exam:**

   | Way to express an algorithm | Form | Runs on a computer? |
   |---|---|---|
   | Natural language steps | Plain sentences | No |
   | Pseudocode | Structured English-like text | No |
   | Flowchart | Diagram with standard symbols | No |
   | Program | Code in a programming language | Yes |

   - Flowchart symbols: oval = start/end, rectangle = process, diamond = decision, parallelogram = input/output.

   </blockquote>
   </details>

27. **Euclid's algorithm is used for finding ______** *[nipu bhai mcq 179]*  
   (a) GCD of two numbers  
   (b) GCD of more than three numbers  
   (c) LCM of two numbers  
   (d) LCM of more than two numbers

   answer: a — GCD of two numbers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) GCD of two numbers.** Euclid's algorithm finds the greatest common divisor (GCD) of two numbers by repeated division.

   The *GCD* (also called HCF, highest common factor) of two numbers is the largest number that divides both exactly. Euclid noticed that the GCD does not change if we replace the larger number by its remainder when divided by the smaller one. So:

   $\gcd(a, b) = \gcd(b,\ a \bmod b)$, and stop when the second number is 0.

   Example: gcd(60, 25) → gcd(25, 10) → gcd(10, 5) → gcd(5, 0) = **5**.

   It is fast: the number of steps is O(log min(a, b)).

   **Why the other options are wrong:**
   - (b) GCD of more than three numbers: Euclid's algorithm itself works on a pair. For more numbers we apply it again and again, gcd(a, b, c) = gcd(gcd(a, b), c), but that is a use of it, not its definition.
   - (c) LCM of two numbers: LCM is found *from* the GCD, as lcm(a, b) = a × b / gcd(a, b); Euclid's algorithm itself returns the GCD.
   - (d) LCM of more than two numbers: same reason as (c).

   **Remember for the exam:**
   - Older subtraction form: gcd(a, b) = gcd(a − b, b) when a > b; the modulo form is faster.
   - gcd(a, 0) = a; gcd(a, b) = 1 means a and b are *coprime*.
   - Extended Euclidean algorithm finds x, y such that $ax + by = \gcd(a, b)$; used for modular inverse (RSA).
   - Worst case: consecutive Fibonacci numbers (Lamé's theorem).

   </blockquote>
   </details>

28. **Which of the following counts the number of integers between 1 and N, which are relatively prime to N?** *[nipu bhai mcq 179]*  
   (a) Euler's totient function  
   (b) Catalan numbers  
   (c) Factorial of a number  
   (d) Fibonacci series

   answer: a — Euler's totient function  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Euler's totient function.** Euler's totient function, written φ(N), counts how many integers from 1 to N are *relatively prime* (coprime) to N.

   Two numbers are *relatively prime* when their GCD is 1, that is, they share no common factor other than 1. Example: φ(9). The numbers 1 to 9 coprime to 9 are 1, 2, 4, 5, 7, 8, so φ(9) = 6.

   There is a formula using the distinct prime factors p of N:
   $\varphi(N) = N \prod_{p \mid N} \left(1 - \frac{1}{p}\right)$.
   For N = 12 = 2² × 3: φ(12) = 12 × (1/2) × (2/3) = 4 (the numbers 1, 5, 7, 11).

   **Why the other options are wrong:**
   - (b) Catalan numbers: count structures such as the number of different binary search trees with n keys, or valid bracket strings: 1, 1, 2, 5, 14, 42, ...
   - (c) Factorial of a number: n! = 1 × 2 × ... × n, the number of ways to arrange n items.
   - (d) Fibonacci series: 0, 1, 1, 2, 3, 5, 8, ..., where each term is the sum of the two before it.

   **Remember for the exam:**
   - φ(p) = p − 1 when p is prime (e.g. φ(7) = 6).
   - φ(p^k) = p^k − p^(k−1) (e.g. φ(8) = 4).
   - If gcd(a, b) = 1, then φ(a·b) = φ(a)·φ(b). For two primes p, q: φ(pq) = (p − 1)(q − 1), used in RSA.
   - φ(1) = 1. Sum of φ(d) over all divisors d of n equals n.
   - Euler's theorem: $a^{\varphi(n)} \equiv 1 \pmod n$ when gcd(a, n) = 1.

   </blockquote>
   </details>

29. **Which of the following algorithms uses divide and conquer?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

   answer: c — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Merge sort.** Merge sort is the standard example of divide and conquer: it splits the list in half, sorts each half recursively and merges the sorted halves.

   *Divide and conquer* solves a problem in three steps: **divide** it into smaller sub-problems, **conquer** each by recursion, and **combine** the answers. In merge sort:
   - Divide: split the array at the middle.
   - Conquer: merge sort each half until each piece has one element.
   - Combine: merge two sorted pieces by always taking the smaller front element.

   Because the array is halved log n times and each level does O(n) merging work, merge sort always takes O(n log n), even in the worst case.

   **Why the other options are wrong:**
   - (a) Bubble sort: keeps swapping adjacent out-of-order items; no splitting. O(n²).
   - (b) Selection sort: keeps selecting the minimum of the unsorted part; no splitting. O(n²).
   - (d) Linear search: checks each item in turn; brute force. O(n).

   **Remember for the exam:**
   - Divide and conquer algorithms: merge sort, quick sort, binary search, Strassen's matrix multiplication, Karatsuba multiplication, closest pair of points, FFT, Tower of Hanoi (recursive solution).
   - Not divide and conquer: bubble, selection and insertion sort, linear search, Dijkstra (greedy), Floyd-Warshall (dynamic programming).
   - Merge sort: stable, not in-place, O(n) extra space. Quick sort: in-place, not stable, worst case O(n²).

   </blockquote>
   </details>

## Searching Algorithms (15)

1. **Where is linear searching used?** *[nipu bhai mcq 150]*  
   (a) Used all the time  
   (b) When the list has only a few elements  
   (c) When performing a single search in an unordered list  
   (d) When the list has only a few elements and when performing a single search in an unordered list

   answer: d — When the list has only a few elements and when performing a single search in an unordered list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) When the list has only a few elements and when performing a single search in an unordered list.** Linear search is the right choice in both of these cases.

   *Linear search* (also called sequential search) starts at the first element and compares each element with the target until it finds it or reaches the end. It needs no preparation and works on any list, sorted or not. Its cost is O(n).

   - **Few elements:** for a short list, n is so small that O(n) is fast. Faster methods add extra work (and code) that is not worth it.
   - **A single search in an unordered list:** binary search needs a sorted list. Sorting first costs O(n log n), which is more than one O(n) linear search. Sorting only pays off when you will search the same list many times.

   **Why the other options are wrong:**
   - (a) Used all the time: wrong; for large lists searched many times, binary search or hashing is much faster.
   - (b) and (c) are each correct, but only partly; (d) includes both.

   **Remember for the exam:**

   | Point | Linear search | Binary search |
   |---|---|---|
   | Needs sorted data? | No | Yes |
   | Best case | O(1) | O(1) |
   | Average / worst | O(n) | O(log n) |
   | Works on linked list? | Yes, easily | Not efficiently |
   | Avg comparisons (successful) | (n + 1)/2 | about log₂ n |

   </blockquote>
   </details>

2. **The recurrence relation that arises in relation with the complexity of binary search is** *[nipu bhai mcq 151]*  
   (a) T(n) = T(n/2)+k, where k is a constant  
   (b) T(n) = 2T(n/2)+k, where k is a constant  
   (c) T(n) = T(n/2) + log(n)  
   (d) T(n) = T(n/2) + n

   answer: a — T(n) = T(n/2)+k, where k is a constant  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) T(n) = T(n/2) + k, where k is a constant.** Binary search does a constant amount of work (one comparison with the middle element) and then continues in only one half of the array.

   A *recurrence relation* expresses the running time T(n) for input size n in terms of the time for smaller inputs. In binary search on a sorted array:
   - Compare the target with the middle element. This takes constant time k.
   - If they are equal, stop. If the target is smaller, search the left half; otherwise search the right half.

   Only **one** half of size n/2 is searched next, so $T(n) = T(n/2) + k$.

   Solving it: $T(n) = T(n/4) + 2k = T(n/8) + 3k = \dots = T(1) + k \log_2 n$, so binary search is **O(log n)**.

   ![Binary search for 7 in the sorted array -5 -2 0 1 2 4 5 6 7 10: low, middle and high move inward and half of the array is discarded at each step](images/algorithm-binary-search-steps.webp)
   *Figure: Binary search discarding half of the array at each step. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) T(n) = 2T(n/2) + k: this means both halves are searched; it solves to O(n) (e.g. finding the maximum by divide and conquer).
   - (c) T(n) = T(n/2) + log n: solves to O(log² n); binary search does not do log n work per step.
   - (d) T(n) = T(n/2) + n: solves to O(n); binary search does not scan the array at each step.

   **Remember for the exam:**

   | Recurrence | Solution | Example |
   |---|---|---|
   | T(n) = T(n/2) + c | O(log n) | Binary search |
   | T(n) = 2T(n/2) + c | O(n) | Tree traversal, max by D&C |
   | T(n) = 2T(n/2) + n | O(n log n) | Merge sort |
   | T(n) = T(n−1) + c | O(n) | Linear search (recursive) |
   | T(n) = T(n−1) + n | O(n²) | Selection / insertion sort |

   </blockquote>
   </details>

3. **Which of the following searching algorithm is fastest?** *[nipu bhai mcq 154]*  
   (a) binary search  
   (b) linear search  
   (c) jump search  
   (d) all are equally fast

   answer: a — binary search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) binary search.** Among these, binary search is fastest. It takes O(log n) time, compared with O(√n) for jump search and O(n) for linear search.

   - **Linear search** checks every element one by one: O(n).
   - **Jump search** works on a sorted array. It jumps ahead in blocks of size m, finds the block that may hold the target, then does a linear search inside that block. The best block size is $m = \sqrt{n}$, which gives O(√n).
   - **Binary search** works on a sorted array and cuts the search range in half at every step: O(log n).

   For n = 1,000,000: linear search may need 1,000,000 comparisons, jump search about 2,000, and binary search only about 20.

   So the order from fastest to slowest is: binary search > jump search > linear search.

   **Why the other options are wrong:**
   - (b) linear search: slowest of the three, O(n).
   - (c) jump search: O(√n), between linear and binary. Its only edge is that it moves backward only once, which helps when going back is costly.
   - (d) all are equally fast: their complexities are clearly different.

   **Remember for the exam:**

   | Search | Needs sorted? | Time |
   |---|---|---|
   | Linear | No | O(n) |
   | Jump | Yes | O(√n) |
   | Binary | Yes | O(log n) |
   | Interpolation | Yes, uniformly spread | O(log log n) avg, O(n) worst |
   | Exponential | Yes | O(log n) |
   | Hashing | No (needs hash table) | O(1) average |

   </blockquote>
   </details>

4. **Which of the following is the average number of key comparisons done by sequential search in the successful case?** *[nipu bhai mcq 155]*  
   (a) $\frac{(n+1)}{2}$  
   (b) $\frac{n}{2}$  
   (c) (n + 1)  
   (d) 2n

   answer: a — $\frac{(n+1)}{2}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) (n+1)/2.** If the target is equally likely to be at any of the n positions, sequential search needs on average (n + 1)/2 comparisons to find it.

   *Sequential (linear) search* compares the target with the elements in order. If the target is at position i, it takes exactly i comparisons. Each position 1, 2, ..., n has the same chance 1/n. So the average is:

   $\text{Average} = \frac{1 + 2 + 3 + \dots + n}{n} = \frac{n(n+1)/2}{n} = \frac{n+1}{2}$

   Example: n = 9. Positions 1 to 9 cost 1 to 9 comparisons. Sum = 45, average = 45/9 = 5 = (9 + 1)/2.

   **Why the other options are wrong:**
   - (b) n/2: close, but it misses the +1; it would be correct only if counting started at 0.
   - (c) n + 1: this is the cost of an unsuccessful search when a *sentinel* (an extra copy of the key at the end) is used, not the average successful case.
   - (d) 2n: more than the total number of elements; never needed.

   **Remember for the exam:**

   | Case (linear search, n items) | Comparisons |
   |---|---|
   | Best (target at first position) | 1 |
   | Worst successful (target at last position) | n |
   | Average successful | (n + 1)/2 |
   | Unsuccessful | n |

   - Time complexity is O(n) in the average and worst cases.

   </blockquote>
   </details>

5. **The average successful search time taken by balanced binary search on a sorted array of 10 items is** *[nipu bhai mcq 159]*  
   (a) 2.6  
   (b) 2.7  
   (c) 2.8  
   (d) 2.9

   answer: d — 2.9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2.9.** Each of the 10 items is found after 1, 2, 3 or 4 comparisons. The total is 29 comparisons, so the average is 29/10 = 2.9.

   Binary search on a sorted array behaves like a *balanced binary search tree*. The first middle element is the root (found in 1 comparison), the next middles are at level 2 (2 comparisons), and so on.

   Take positions 1 to 10 and use mid = ⌊(low + high)/2⌋:

   | Comparisons | Positions found | Items | Total |
   |---|---|---|---|
   | 1 | 5 | 1 | 1 |
   | 2 | 2, 8 | 2 | 4 |
   | 3 | 1, 3, 6, 9 | 4 | 12 |
   | 4 | 4, 7, 10 | 3 | 12 |
   | **Sum** | | **10** | **29** |

   Step 1: the first middle is position 5.
   Step 2: the left part 1–4 has middle 2; the right part 6–10 has middle 8.
   Step 3: the middles of 1–1, 3–4, 6–7 and 9–10 are 1, 3, 6, 9.
   Step 4: the remaining positions 4, 7, 10 each take a fourth comparison.

   Average successful search = 29 / 10 = **2.9**.

   **Why the other options are wrong:**
   - (a) 2.6, (b) 2.7 and (c) 2.8 all come from miscounting the number of items at the last level.

   **Remember for the exam:**
   - Worst case comparisons for binary search = ⌊log₂ n⌋ + 1; for n = 10 that is 4.
   - Average successful comparisons are a little less than log₂ n (log₂ 10 ≈ 3.32).
   - Level k of the tree holds at most $2^{k-1}$ items.

   </blockquote>
   </details>

6. **The searching technique in which there are no unnecessary comparisons is called.** *[nipu bhai mcq 159]*  
   (a) Binary searching  
   (b) Sequential searching  
   (c) Hashing  
   (d) None of these

   answer: c — Hashing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Hashing.** In hashing, the position of a key is calculated directly from the key, so we go straight to the right place without comparing against other keys.

   *Hashing* uses a *hash function* h(key) that turns a key into an index of a table, called a *hash table*. Example: with h(k) = k mod 10, the key 47 goes to slot 7. To search for 47, we compute h(47) = 7 and look only in slot 7. We do not scan the other items, so no unnecessary comparisons are made, and the average search time is O(1), whatever the size of the data.

   The ideal case breaks when two keys map to the same slot, called a *collision*. Collisions are handled by *chaining* (a linked list in each slot) or *open addressing* (linear probing, quadratic probing, double hashing). In the worst case, when many keys collide, search can fall to O(n).

   **Why the other options are wrong:**
   - (a) Binary searching: compares the key with many middle elements, about log₂ n comparisons.
   - (b) Sequential searching: compares the key with element after element, up to n comparisons.
   - (d) None of these: wrong, because hashing fits.

   **Remember for the exam:**

   | Search | Average | Worst |
   |---|---|---|
   | Linear | O(n) | O(n) |
   | Binary | O(log n) | O(log n) |
   | Hashing | O(1) | O(n) (many collisions) |

   - *Load factor* α = number of keys / table size; keep it low for fast hashing.
   - Common hash functions: division (k mod m), mid-square, folding, multiplication.

   </blockquote>
   </details>

7. **The average number of key comparisons required for a successful search for sequential search on n items is** *[nipu bhai mcq 169]*  
   (a) $\frac{n}{2}$  
   (b) $\frac{n-1}{2}$  
   (c) $\frac{n+1}{2}$  
   (d) None of these

   answer: c — $\frac{n+1}{2}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) (n+1)/2.** If every one of the n positions is equally likely to hold the key, a successful sequential search needs (n + 1)/2 comparisons on average.

   In *sequential search*, finding the key at position i takes exactly i comparisons. Adding up all the cases and dividing by n gives the average:

   $\frac{1 + 2 + \dots + n}{n} = \frac{n(n+1)}{2n} = \frac{n+1}{2}$

   Example: n = 5. The costs are 1, 2, 3, 4, 5, total 15, average 15/5 = 3 = (5 + 1)/2.

   So, on average, sequential search looks at about half the list before it finds the key.

   **Why the other options are wrong:**
   - (a) n/2: drops the +1; the smallest cost is 1 comparison, not 0.
   - (b) (n−1)/2: too small; this would mean the first position costs 0 comparisons.
   - (d) None of these: wrong, because (c) is correct.

   **Remember for the exam:**
   - Linear search: best 1, worst n, average successful (n + 1)/2, unsuccessful n comparisons.
   - If the key may also be absent with probability q, average = q·n + (1 − q)(n + 1)/2.
   - Binary search average successful comparisons for n = 10 is 2.9; worst case is ⌊log₂ n⌋ + 1.
   - Linear search works on unsorted lists and linked lists; binary search needs a sorted array.

   </blockquote>
   </details>

8. **For a linear search in an unsorted array of n elements, what is the average case time complexity?** *[nipu bhai mcq 174]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n^2)

   answer: b — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(n).** In an unsorted array the key can be anywhere, so on average linear search checks about half of the array, which is n/2 comparisons, and n/2 grows like n.

   **Linear search** (also called sequential search) starts at the first element and compares each element with the key, one by one, until it finds the key or reaches the end. If every position is equally likely, the key is found after 1, 2, 3, ... or n comparisons, and the average is $(n+1)/2$. Big-O ignores constant factors like 1/2, so $(n+1)/2$ is still O(n).

   **Why the other options are wrong:**

   - (a) O(1) is only the **best case**, when the key is the very first element.
   - (c) O(log n) is binary search, which needs a **sorted** array.
   - (d) O(n²) would mean comparing every element with every other element; linear search never does that.

   **Remember for the exam:**

   | Case | Linear search | Binary search (sorted array) |
   |---|---|---|
   | Best | O(1) — key at first position | O(1) — key at the middle |
   | Average | O(n) — about $(n+1)/2$ comparisons | O(log n) |
   | Worst | O(n) — key last or absent | O(log n) — about $\lfloor \log_2 n \rfloor + 1$ comparisons |
   | Needs sorted data? | No | Yes |
   | Extra space | O(1) | O(1) iterative |

   </blockquote>
   </details>

9. **Time complexity of binary search is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(1)

   answer: b — O(log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(log n).** Binary search throws away half of the remaining elements after every comparison, so it needs only about $\log_2 n$ steps.

   **Binary search** works on a **sorted** array. It looks at the middle element. If the middle equals the key, the search ends. If the key is larger, it searches only the right half; if smaller, only the left half. Each step halves the search range: n, n/2, n/4, ... 1. The number of halvings until one element is left is $\log_2 n$. Its recurrence is $T(n) = T(n/2) + O(1)$, which solves to O(log n).

   ![Binary search on a sorted array of 10 numbers searching for 7: low, middle and high pointers move and the discarded half is crossed out at each step](images/algorithm-binary-search-steps.webp)
   *Figure: Binary search halves the range at each step. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) O(n) is linear search, which checks elements one by one.
   - (c) O(n log n) is the cost of good sorting algorithms like merge sort, not of one search.
   - (d) O(1) is only the best case (the key is the first middle element), not the general time complexity.

   **Remember for the exam:**

   - Binary search needs **sorted** data and **random access** (an array), so it is poor on a linked list.
   - Best case O(1); average and worst case O(log n).
   - Space: O(1) iterative, O(log n) recursive (call stack).
   - Maximum comparisons for n elements: $\lfloor \log_2 n \rfloor + 1$ (e.g. 1024 elements → 11).
   - Recurrence: $T(n) = T(n/2) + c$.
   - Safe middle formula: `mid = low + (high - low) / 2` (avoids integer overflow).

   </blockquote>
   </details>

10. **What is the maximum number of comparisons binary search makes on a sorted array of 4096 elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) 11  
   (b) 4096  
   (c) 12  
   (d) 13

   answer: d — 13  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 13.** The worst-case number of comparisons in binary search is $\lfloor \log_2 n \rfloor + 1$. For n = 4096 that is $12 + 1 = 13$.

   Binary search on a sorted array can be drawn as a **decision tree**: the root is the first middle element, its two children are the middles of the two halves, and so on. Each level of the tree costs one comparison. The worst case is a key that sits at the deepest level (or is absent), so the answer is the height of the tree plus one.

   Step 1: $4096 = 2^{12}$, so $\log_2 4096 = 12$.

   Step 2: Halving the range 12 times takes it from 4096 down to 1 element: 4096 → 2048 → 1024 → ... → 2 → 1.

   Step 3: One more comparison is needed on that last single element. Total = $12 + 1 = 13$.

   **Why the other options are wrong:**

   - (a) 11 is too small; that is the worst case for an array of 1024 to 2047 elements.
   - (b) 4096 is the worst case of **linear** search, not binary search.
   - (c) 12 counts only the halvings and forgets the final comparison on the last element.

   **Remember for the exam:**

   | n | Worst-case comparisons $\lfloor \log_2 n \rfloor + 1$ |
   |---|---|
   | 100 | 7 |
   | 1000 | 10 |
   | 1024 | 11 |
   | 4096 | 13 |
   | 1,000,000 | 20 |

   - Linear search worst case for the same n is n comparisons.
   - Some books count a three-way compare (<, =, >) as two comparisons; then the worst case is about $2\log_2 n$. Exams normally use $\lfloor \log_2 n \rfloor + 1$.

   </blockquote>
   </details>

11. **The average successful search time taken by binary search on a sorted array of 14 items (balanced search tree, comparisons per level) is approximately** *[nipu bhai mcq clouditorg exam]*  
   (a) 3.6  
   (b) 3.0  
   (c) 3.21  
   (d) 3.4

   answer: c — 3.21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.21.** In the binary search tree of 14 items the levels hold 1, 2, 4 and 7 items, and an item on level k costs k comparisons, so the average is $45/14 \approx 3.21$.

   Binary search can be drawn as a **decision tree**. The first middle element is the root (level 1, found with 1 comparison). The middles of the two halves are level 2 (2 comparisons each), and so on. For a successful search, every item is assumed equally likely, so we average the comparison cost over all items.

   Step 1: Fill the levels. A full tree has 1, 2, 4, 8 nodes per level. With only 14 items, the first three levels take $1 + 2 + 4 = 7$ items and the last level gets the remaining $14 - 7 = 7$.

   Step 2: Total comparisons = $1\times1 + 2\times2 + 4\times3 + 7\times4 = 1 + 4 + 12 + 28 = 45$.

   Step 3: Average = $45 / 14 = 3.214... \approx 3.21$.

   **Why the other options are wrong:**

   - (a) 3.6, (b) 3.0 and (d) 3.4 do not match the level-by-level count; 3.0 would need many more items on the upper levels, and 3.4 or 3.6 would need more items on a fifth level, which does not exist for 14 items.

   **Remember for the exam:**

   - Average successful comparisons = (sum of level × nodes on that level) ÷ n.
   - For n = 15 (a perfect tree 1, 2, 4, 8): $(1 + 4 + 12 + 32)/15 = 49/15 \approx 3.27$.
   - For n = 7 (1, 2, 4): $(1 + 4 + 12)/7 = 17/7 \approx 2.43$.
   - Average successful binary search is about $\log_2 n - 1$ for large n, still O(log n).
   - Worst case = number of levels = $\lfloor \log_2 n \rfloor + 1$ (4 for n = 14).

   </blockquote>
   </details>

12. **Which is the average number of key comparisons done by sequential search in the successful case for n = 99 items?** *[nipu bhai mcq clouditorg exam]*  
   (a) 49  
   (b) 99  
   (c) 100  
   (d) 50

   answer: d — 50  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 50.** For a successful sequential search, the average number of key comparisons is $(n+1)/2$, so for n = 99 it is $(99+1)/2 = 50$.

   **Sequential (linear) search** compares the key with the 1st, 2nd, 3rd ... element in order. If the key is at position i, the search makes exactly i comparisons. In the successful case every one of the n positions is equally likely, so the average is:

   $$\frac{1 + 2 + \dots + n}{n} = \frac{n(n+1)/2}{n} = \frac{n+1}{2}$$

   Putting n = 99: $\frac{99 + 1}{2} = 50$.

   **Why the other options are wrong:**

   - (a) 49 is $(n-1)/2$; it forgets that the first position already costs 1 comparison, not 0.
   - (b) 99 is the **worst** case (key in the last position), not the average.
   - (c) 100 is $n + 1$; it forgets to divide by 2.

   **Remember for the exam:**

   | Linear search, n items | Comparisons |
   |---|---|
   | Best case (key first) | 1 |
   | Average, successful | $(n+1)/2$ |
   | Worst, successful (key last) | n |
   | Unsuccessful (key absent) | n |

   - Example: n = 100 → average successful = 50.5; n = 999 → 500.
   - All of these are O(n) except the best case, which is O(1).

   </blockquote>
   </details>

13. **Which search works efficiently on sorted linked list?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Search  
   (b) Linear Search  
   (c) Jump Search  
   (d) Hash Search

   answer: b — Linear Search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Linear Search.** A linked list has no random access, so you cannot jump to the middle node in one step; walking node by node with linear search is the practical choice, at O(n).

   A **linked list** stores items in nodes, and each node only knows the address of the next node. To reach the k-th node you must start at the head and follow k links. Binary search depends on jumping straight to the middle element. On a linked list, just finding the middle costs O(n) every time, so binary search loses its whole advantage. GeeksforGeeks notes that binary search on a singly linked list is not efficient unless a special structure like a **skip list** is used.

   **Why the other options are wrong:**

   - (a) Binary Search needs O(1) access to the middle. On a linked list that access costs O(n), so it is not efficient (overall no better than linear).
   - (c) Jump Search also needs to jump ahead by √n positions directly; on a list each jump means walking √n links, so it gives no real gain.
   - (d) Hash Search needs a separate hash table; it is not a way of searching the linked list itself, and it ignores the sorted order.

   **Remember for the exam:**

   - Binary search needs two things: **sorted data** and **random access** (array).
   - Searching a linked list (sorted or not): O(n).
   - Skip list: a sorted linked list with extra "express" levels, giving O(log n) average search.
   - Binary search tree (BST): gives O(log n) search on average for linked, sorted data.
   - Jump search on an array: O(√n), best jump size √n.

   </blockquote>
   </details>

14. **The Worst case occur in linear search algorithm when ______** *[nipu bhai mcq 727]*  
   (a) Item is somewhere in the middle of the array  
   (b) Item is not in the array at all  
   (c) Item is the last element in the array  
   (d) Item is the last element in the array or is not there at all

   answer: d — Item is the last element in the array or is not there at all  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Item is the last element in the array or is not there at all.** In both of these situations linear search has to compare the key with every one of the n elements, which is the maximum work.

   **Linear search** checks elements from the first to the last and stops as soon as it finds the key. The work therefore depends on where the key is:

   - If the key is the **last** element, the search makes n comparisons before it finds it.
   - If the key is **not present**, the search still compares with all n elements before it can say "not found".

   Both cases cost n comparisons, so both are the worst case, O(n).

   **Why the other options are wrong:**

   - (a) An item in the middle needs only about n/2 comparisons; this is close to the **average** case, not the worst.
   - (b) "Not in the array at all" is a worst case, but it is only half of the full answer.
   - (c) "Last element" is also a worst case, but again only half of the answer; option (d) covers both.

   **Remember for the exam:**

   | Case | When it happens | Comparisons | Time |
   |---|---|---|---|
   | Best | Key is the first element | 1 | O(1) |
   | Average | Key equally likely anywhere | $(n+1)/2$ | O(n) |
   | Worst | Key is last, or absent | n | O(n) |

   - Binary search worst case: key absent or at the deepest level of its decision tree, $\lfloor \log_2 n \rfloor + 1$ comparisons.

   </blockquote>
   </details>

15. **Match the following:** *[nipu bhai mcq 734]*  
   | List - I | List - II |
   |---|---|
   | (a) Sequential Search | (i) Dynamic programming principle |
   | (b)Branch - and - bound | (ii) repeatedly double index |
   | (c) Exponential Search | (iii) O(LogN) |
   | (d) Binary Search | (iv)O(N) |
   | | (a) | (b) | (c) | (d) |
   |---|---|---|---|---|
   | (1) | (i) | (iv) | (iii) | (ii) |
   | (2) | (iv) | (i) | (ii) | (iii) |
   | (3) | (i) | (iv) | (ii) | (iii) |
   | (4) | (iv) | (ii) | (i) | (iii) |

   (a) (1)  
   (b) (2)  
   (c) (3)  
   (d) (4)

   answer: b — (2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (2).** The correct matching is Sequential Search – (iv) O(N), Branch-and-bound – (i) dynamic programming principle, Exponential Search – (ii) repeatedly double index, Binary Search – (iii) O(log N). That is row (2): (iv), (i), (ii), (iii).

   Match each item one by one:

   - **Sequential search** checks the elements one after another, so in the worst case it looks at all N elements: **O(N)** → (iv).
   - **Branch-and-bound** explores partial solutions (partial paths) and cuts off any branch whose bound shows it cannot beat the best answer found so far. The dynamic programming idea, "keep only the best way to reach the same state", is used to discard repeated partial paths → (i).
   - **Exponential search** first finds a range by checking index 1, 2, 4, 8, 16 ... (it **repeatedly doubles the index**) until it passes the key, then runs binary search inside that range → (ii).
   - **Binary search** halves a sorted range each step: **O(log N)** → (iii).

   **Why the other options are wrong:**

   - (a) row (1) gives sequential search the dynamic programming principle and binary search the doubling step; both are wrong.
   - (c) row (3) gives sequential search (i) and branch-and-bound O(N); wrong.
   - (d) row (4) swaps branch-and-bound and exponential search.

   **Remember for the exam:**

   | Search | Needs sorted? | Time | Key idea |
   |---|---|---|---|
   | Linear / sequential | No | O(n) | Check one by one |
   | Binary | Yes | O(log n) | Halve the range |
   | Jump | Yes | O(√n) | Jump √n steps, then linear |
   | Interpolation | Yes, uniform data | O(log log n) avg, O(n) worst | Guess position from value |
   | Exponential | Yes | O(log n) | Double the index, then binary search; good for unbounded lists |

   </blockquote>
   </details>

## NP-Completeness & Computability (6)

1. **A problem in NP is NP-complete if** *[nipu bhai mcq 164]*  
   (a) It can be reduced to the 3-SAT problem in polynomial time.  
   (b) The 3-SAT problem can be reduced to it in polynomial time.  
   (c) It can be reduced to any other problem in NP in polynomial time.  
   (d) Some problem in NP can be reduced to it in polynomial time.

   answer: b — The 3-SAT problem can be reduced to it in polynomial time.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The 3-SAT problem can be reduced to it in polynomial time.** 3-SAT is a known NP-complete problem, so if 3-SAT reduces to a problem X that is in NP, then X is at least as hard as every NP problem, which makes X NP-complete.

   A **polynomial-time reduction** from A to B (written A ≤p B) is a fast way to turn any input of A into an input of B with the same yes/no answer. It means "B is at least as hard as A". A problem is **NP-complete** when two things hold: it is in **NP** (a proposed solution can be checked in polynomial time), and it is **NP-hard** (every NP problem reduces to it). Because every NP problem already reduces to 3-SAT, reducing 3-SAT to X passes that hardness on to X.

   **Why the other options are wrong:**

   - (a) Reducing X **to** 3-SAT only shows X is no harder than 3-SAT. Every NP problem, even easy ones in P, reduces to 3-SAT.
   - (c) Reducing X to another NP problem again shows only that X is easy enough, not hard.
   - (d) "Some" NP problem reducing to X proves nothing; a problem in P could be that "some" problem.

   **Remember for the exam:**

   - To prove X is NP-complete: (i) show X ∈ NP, and (ii) reduce a **known** NP-complete problem **to** X.
   - Direction rule: known hard problem → new problem.
   - First NP-complete problem: SAT (Cook–Levin theorem, 1971).
   - Classic NP-complete problems: SAT, 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, Subset Sum, 3-Colouring, TSP (decision version).
   - 2-SAT is in P; 3-SAT is NP-complete.

   </blockquote>
   </details>

2. **For problems X and Y, Y is NP-complete and X reduces to Y in polynomial time. Which of the following is TRUE?** *[nipu bhai mcq 165]*  
   (a) If X can be solved in polynomial time, then so can Y  
   (b) X is NP-complete  
   (c) X is NP-hard  
   (d) X is in NP, but not necessarily NP-complete

   answer: d — X is in NP, but not necessarily NP-complete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) X is in NP, but not necessarily NP-complete.** "X reduces to Y" only tells us that X is no harder than Y. Since Y is in NP, X can be solved by an NP procedure, but nothing makes X hard.

   A **polynomial-time reduction** X ≤p Y means any input of X can be converted quickly into an input of Y with the same answer. So a fast solver for Y also solves X. Here Y is **NP-complete**, which means Y is in NP and every NP problem reduces to Y. Using Y's verifier after the reduction gives X a polynomial-time verifier, so X is in NP. But to call X **NP-hard**, some known NP-complete problem would have to reduce **to X**, and we are told nothing like that. This is GATE IT 2008, and the standard answer is (d).

   **Why the other options are wrong:**

   - (a) The direction is reversed. A fast algorithm for X says nothing about Y, because Y was not reduced to X. (A fast algorithm for Y would solve X.)
   - (b) X is NP-complete only if X is also NP-hard, which is not given.
   - (c) X is NP-hard only if an NP-hard problem reduces to X; here the reduction goes the other way.

   **Remember for the exam:**

   | Given | Conclusion |
   |---|---|
   | A ≤p B and B ∈ P | A ∈ P |
   | A ≤p B and B ∈ NP | A ∈ NP |
   | A ≤p B and A is NP-hard | B is NP-hard |
   | A ≤p B and A ∉ P | B ∉ P |
   | A ≤p B and A is NP-complete, B ∈ NP | B is NP-complete |

   - Hardness flows **forward** along the arrow; easiness flows **backward**.

   </blockquote>
   </details>

3. **Let $\pi_A$ be a problem that belongs to the class NP. Then which one of the following is TRUE?** *[nipu bhai mcq 165]*  
   (a) There is no polynomial time algorithm for A  
   (b) If A can be solved deterministically in polynomial time, then P = NP  
   (c) If A NP-hard, then it is NP-complete  
   (d) may be undecidable

   answer: c — If A NP-hard, then it is NP-complete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) If πA is NP-hard, then it is NP-complete.** NP-complete is exactly "in NP and NP-hard". πA is already given to be in NP, so if it is also NP-hard it satisfies both conditions.

   **NP** is the class of decision problems whose "yes" answers can be checked in polynomial time (or solved in polynomial time by a non-deterministic machine). **NP-hard** problems are those to which every NP problem reduces; they are at least as hard as everything in NP. The set NP-complete is the overlap (intersection) of NP and NP-hard. This question is GATE CS 2009, and the standard answer is (c).

   **Why the other options are wrong:**

   - (a) Every problem in P is also in NP, so many NP problems (like sorting-type decision problems) do have polynomial-time algorithms.
   - (b) Solving πA in polynomial time proves P = NP only if πA is NP-complete. A problem in P is in NP too, and solving it fast proves nothing.
   - (d) Every NP problem can be solved by brute force over all certificates, so it is always **decidable**. Undecidable problems, like the Halting Problem, are not in NP.

   **Remember for the exam:**

   - P ⊆ NP (whether P = NP is still unknown).
   - NP-complete = NP ∩ NP-hard.
   - If any one NP-complete problem is solved in polynomial time, then P = NP.
   - NP-hard problems need not be in NP; some (like the Halting Problem) are not even decidable.
   - To show X is NP-hard: reduce a known NP-hard problem **to** X.

   </blockquote>
   </details>

4. **Which of the following problems can be solved in polynomial time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Deciding whether a graph is 2-colourable  
   (b) Deciding whether a graph is 3-colourable  
   (c) Hamiltonian cycle  
   (d) 3-SAT

   answer: a — Deciding whether a graph is 2-colourable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Deciding whether a graph is 2-colourable.** A graph is 2-colourable exactly when it is **bipartite**, and that can be checked with a simple BFS or DFS in O(V + E) time.

   A graph is **k-colourable** if every vertex can get one of k colours so that no edge joins two vertices of the same colour. For k = 2, run BFS: give the start vertex colour 0, give each neighbour the opposite colour, and continue. If you ever find an edge whose two ends have the same colour, the graph is not 2-colourable. Each vertex and edge is handled once, so the time is O(V + E), which is polynomial. A graph is bipartite (2-colourable) if and only if it has **no odd-length cycle**.

   **Why the other options are wrong:**

   - (b) 3-colourability is **NP-complete**; no polynomial algorithm is known.
   - (c) Deciding whether a graph has a **Hamiltonian cycle** (a cycle visiting every vertex exactly once) is NP-complete.
   - (d) **3-SAT** (satisfiability of a formula with 3 literals per clause) is NP-complete; it is the standard starting point for NP-completeness proofs.

   **Remember for the exam:**

   | Easy (in P) | Hard (NP-complete) |
   |---|---|
   | 2-colouring (bipartite check) | 3-colouring |
   | 2-SAT | 3-SAT |
   | Euler circuit (all degrees even) | Hamiltonian cycle |
   | Shortest path (Dijkstra) | Longest simple path |
   | Minimum spanning tree | Travelling Salesman (decision) |
   | Maximum matching | Clique, Vertex Cover, Subset Sum |

   </blockquote>
   </details>

5. **If problem A is polynomial-time reducible to problem B and B is in P, then** *[nipu bhai mcq clouditorg exam]*  
   (a) A is NP-complete  
   (b) A is in P  
   (c) A is undecidable  
   (d) B is NP-hard

   answer: b — A is in P  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A is in P.** If A reduces to B in polynomial time and B has a polynomial-time algorithm, then A can be solved by "convert, then solve B", and the total time is still polynomial.

   A **polynomial-time reduction** A ≤p B is a fast procedure that turns any input x of A into an input f(x) of B so that the answer for x in A equals the answer for f(x) in B. To solve A:

   Step 1: Compute f(x). This takes polynomial time, and f(x) has polynomial size.

   Step 2: Run B's polynomial algorithm on f(x).

   A polynomial of a polynomial is still a polynomial, so A is solved in polynomial time. In short, **A is no harder than B**.

   **Why the other options are wrong:**

   - (a) Nothing forces A to be NP-complete; an easy problem in P can always reduce to another problem in P.
   - (c) A problem solvable in polynomial time is certainly **decidable**, so A cannot be undecidable.
   - (d) B is in P; it would be NP-hard only if P = NP, which is not known and not implied here.

   **Remember for the exam:**

   - A ≤p B means "A is no harder than B".
   - B ∈ P ⇒ A ∈ P (easiness flows backward).
   - A NP-hard ⇒ B NP-hard (hardness flows forward).
   - A ∉ P ⇒ B ∉ P (contrapositive of the first rule).
   - B ∈ NP ⇒ A ∈ NP.

   </blockquote>
   </details>

6. **Which of the following is true about NP-Complete and NP-Hard problems.** *[nipu bhai mcq 735]*  
   (a) If we want to prove that a problem X is NP-Hard, we take a known NP-Hard problem Y and reduce Y to X  
   (b) The first problem that was proved as NP-complete was the circuit satisfiability problem.  
   (c) NP-complete is a subset of NP Hard  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** All three statements match the GeeksforGeeks NP-completeness notes, and GeeksforGeeks marks "All of the above" as the answer to this quiz question.

   ![Two Euler diagrams: when P is not equal to NP, P sits inside NP, and NP-complete is the overlap of NP with the larger NP-hard region; when P equals NP, P, NP and NP-complete coincide inside NP-hard](images/algorithm-p-np-np-complete-np-hard-diagram.png)
   *Figure: How P, NP, NP-complete and NP-hard relate. Source: Wikimedia Commons.*

   Check each statement:

   - **(a) True.** To prove X is **NP-hard** (at least as hard as every NP problem), take a problem Y already known to be NP-hard and give a polynomial-time reduction **from Y to X**. Then any fast solver for X would also solve Y. Reducing in the other direction is a very common mistake.
   - **(b) True as GeeksforGeeks states it.** Stephen Cook (1971) and Leonid Levin proved the first NP-completeness result. It is usually stated for **SAT** (Boolean satisfiability), and many textbooks prove it first for **Circuit-SAT** and then reduce Circuit-SAT to SAT. Some books therefore say "SAT" and some say "circuit satisfiability"; both refer to the same founding result.
   - **(c) True.** NP-complete = NP ∩ NP-hard, so every NP-complete problem is NP-hard. The reverse is false: the Halting Problem is NP-hard but not in NP.

   Since (a), (b) and (c) are all true, (d) is correct.

   **Remember for the exam:**

   | Class | Meaning | Example |
   |---|---|---|
   | P | Solvable in polynomial time | Sorting, shortest path |
   | NP | Yes-answer checkable in polynomial time | Everything in P, SAT, Clique |
   | NP-complete | In NP and NP-hard | SAT, 3-SAT, Vertex Cover, Hamiltonian Cycle |
   | NP-hard | Every NP problem reduces to it; may be outside NP | TSP optimisation, Halting Problem |

   - Proof recipe for NP-completeness: show X ∈ NP, then reduce a known NP-complete problem to X.

   </blockquote>
   </details>

## String Matching & Computational Geometry (4)

1. **Which of the following is NOT a string matching algorithm?** *[nipu bhai mcq 178]*  
   (a) Rabin-Karp  
   (b) Knuth-Morris-Pratt (KMP)  
   (c) Boyer-Moore  
   (d) Kruskal's Algorithm

   answer: d — Kruskal's Algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Kruskal's Algorithm.** Kruskal's algorithm finds a **minimum spanning tree** of a weighted graph; it has nothing to do with finding a pattern inside a text.

   **String matching** (pattern searching) means finding every place where a short string, the **pattern** (length m), occurs inside a longer string, the **text** (length n). Rabin-Karp, KMP and Boyer-Moore are all famous string matching algorithms. Kruskal's algorithm, in contrast, sorts the edges of a graph by weight and adds the cheapest edge that does not form a cycle, until it has a spanning tree.

   **Why the other options are wrong:**

   - (a) **Rabin-Karp** compares a hash of the pattern with a rolling hash of each text window.
   - (b) **KMP** (Knuth-Morris-Pratt) uses a prefix table (LPS array) so it never moves backward in the text.
   - (c) **Boyer-Moore** compares from the right end of the pattern and uses the bad-character and good-suffix rules to skip ahead.

   All three are string matching algorithms, so they are not the answer.

   **Remember for the exam:**

   | Algorithm | Key idea | Time |
   |---|---|---|
   | Naive | Try every shift | O((n − m + 1)·m), i.e. O(nm) |
   | Rabin-Karp | Hashing (rolling hash) | O(n + m) average, O(nm) worst |
   | KMP | Prefix function / LPS array | O(n + m) |
   | Boyer-Moore | Right-to-left, bad character + good suffix | Often sub-linear in practice |
   | Finite automaton | Build a DFA for the pattern | O(n) matching after building |
   | Z-algorithm | Z-array of pattern + separator + text | O(n + m) |

   </blockquote>
   </details>

2. **Rabin-Karp algorithm uses which technique for matching?** *[nipu bhai mcq 178]*  
   (a) Dynamic Programming  
   (b) Hashing  
   (c) Divide and Conquer  
   (d) Greedy

   answer: b — Hashing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Hashing.** Rabin-Karp turns the pattern and each text window into a number (a **hash value**) and compares the numbers first; only when the hashes are equal does it compare the characters.

   **How it works:** Let the pattern have length m and the text length n. Rabin-Karp computes the hash of the pattern once. Then it slides a window of length m across the text. A **rolling hash** lets it update the window's hash in O(1) time when the window moves one step: remove the leftmost character's contribution and add the new rightmost character. If the window hash differs from the pattern hash, the window cannot match. If the hashes are equal, it checks the characters one by one, because two different strings can share a hash. Such a false alarm is called a **spurious hit**.

   **Why the other options are wrong:**

   - (a) Dynamic Programming solves overlapping subproblems with a table (e.g. LCS, edit distance); Rabin-Karp does not build such a table.
   - (c) Divide and Conquer splits the input into halves and combines results (e.g. merge sort); Rabin-Karp scans left to right.
   - (d) Greedy makes the best local choice each step (e.g. Kruskal, Huffman); that is not how Rabin-Karp decides matches.

   **Remember for the exam:**

   - Rabin-Karp time: O(n + m) average and best, **O(nm) worst** (when spurious hits happen at almost every window).
   - Hash is computed modulo a prime q to keep numbers small.
   - Main strength: searching for **many patterns** at once, and plagiarism detection.
   - KMP uses a prefix (LPS) table, not hashing, and is O(n + m) even in the worst case.

   </blockquote>
   </details>

3. **Which of the following is solved using computational geometry algorithms?** *[nipu bhai mcq 178]*  
   (a) Convex Hull Problem  
   (b) Longest Common Subsequence  
   (c) Matrix Chain Multiplication  
   (d) Dijkstra's Algorithm

   answer: a — Convex Hull Problem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Convex Hull Problem.** Finding the convex hull of a set of points is the classic problem of **computational geometry**, the branch of algorithms that works with points, lines and polygons.

   The **convex hull** of a set of points is the smallest convex polygon that contains all the points. Picture the points as nails on a board and stretch a rubber band around all of them; the shape the band takes is the convex hull.

   ![Left: a scattered set of points; right: the same points with the convex hull drawn as a green polygon through the outermost points](images/algorithm-convex-hull.jpg)
   *Figure: A set of points and its convex hull. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (b) **Longest Common Subsequence** is a string problem solved with dynamic programming.
   - (c) **Matrix Chain Multiplication** finds the cheapest order of multiplying matrices; it is a dynamic programming problem.
   - (d) **Dijkstra's Algorithm** finds shortest paths in a weighted graph; it is a greedy graph algorithm.

   **Remember for the exam:**

   | Convex hull algorithm | Time |
   |---|---|
   | Graham's scan | O(n log n) |
   | Jarvis march (gift wrapping) | O(nh), h = points on the hull; O(n²) worst |
   | Quickhull | O(n log n) average, O(n²) worst |
   | Divide and conquer / Monotone chain | O(n log n) |

   - Other computational geometry problems: closest pair of points (O(n log n)), line segment intersection, point in polygon, Voronoi diagram.
   - Basic tool: the **orientation test** (cross product) tells whether three points turn left, turn right or are collinear.

   </blockquote>
   </details>

4. **The time complexity of Graham's Scan for Convex Hull is:** *[nipu bhai mcq 178]*  
   (a) O(n$^2$)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(log n)

   answer: b — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(n log n).** Graham's scan spends O(n log n) time sorting the points by angle, and the scan after the sort takes only O(n), so sorting decides the total.

   **How Graham's scan works:**

   Step 1: Pick the point with the lowest y-coordinate (leftmost if there is a tie) as the starting point. This takes O(n).

   Step 2: Sort the other points by the **polar angle** they make with the starting point. This takes O(n log n).

   Step 3: Walk through the sorted points using a **stack**. For each new point, while the top two stack points and the new point make a **clockwise (right) turn**, pop the top point, because it cannot be on the hull. Then push the new point. Each point is pushed once and popped at most once, so this step is O(n).

   Total: $O(n) + O(n \log n) + O(n) = O(n \log n)$.

   **Why the other options are wrong:**

   - (a) O(n²) is the worst case of **Jarvis march** (gift wrapping) and Quickhull, not of Graham's scan.
   - (c) O(n) is only the scan step; it ignores the sorting step.
   - (d) O(log n) is too small; every point must at least be looked at once, which already costs O(n).

   **Remember for the exam:**

   - Graham's scan uses a **stack** and the cross-product orientation test.
   - Jarvis march: O(nh), where h is the number of hull points; better than Graham only when h is very small (h < log n).
   - Lower bound for convex hull: Ω(n log n) in the comparison model, so Graham's scan is optimal in the worst case.
   - Monotone chain (Andrew's algorithm): sorts by x-coordinate, also O(n log n).

   </blockquote>
   </details>

## Parallel Algorithms & Speedup (3)

1. **Which of the following problems is often solved using parallel algorithms?** *[nipu bhai mcq 178]*  
   (a) Matrix Multiplication  
   (b) Fibonacci Series  
   (c) Linear Search  
   (d) Bubble Sort

   answer: a — Matrix Multiplication  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Matrix Multiplication.** Every entry of the result matrix can be computed independently of the others, so the work splits naturally across many processors.

   A **parallel algorithm** divides a problem into parts that different processors work on **at the same time**. It helps only when the parts do not depend on each other. In $C = A \times B$, each entry $C[i][j]$ is the dot product of row i of A and column j of B. No entry needs any other entry of C, so with $n^2$ processors all entries can be computed at once. This is why matrix multiplication is a standard example in parallel computing (and why GPUs are so good at it).

   **Why the other options are wrong:**

   - (b) **Fibonacci series** computed in the usual way is a chain: F(n) needs F(n−1) and F(n−2) first, so the steps are naturally sequential.
   - (c) **Linear search** can be split, but it is already a very cheap O(n) task, so it is not the usual showcase of parallel algorithms.
   - (d) **Bubble sort** compares neighbours in a sequence of dependent passes; it is not a typical parallel algorithm (its parallel cousin is odd-even transposition sort).

   **Remember for the exam:**

   - **Speedup** = sequential time ÷ parallel time.
   - **Efficiency** = speedup ÷ number of processors.
   - **Amdahl's law**: the serial (non-parallel) part limits the maximum speedup.
   - Typical parallel problems: matrix multiplication, parallel prefix sum, parallel merge sort, image processing, Monte Carlo simulation.
   - Classic models: PRAM (Parallel Random Access Machine) with EREW, CREW and CRCW variants; Flynn's classes SISD, SIMD, MISD, MIMD.

   </blockquote>
   </details>

2. **Speedup in parallel algorithms is defined as:** *[nipu bhai mcq 178]*  
   (a) Ratio of parallel time / sequential time  
   (b) Ratio of sequential time / parallel time  
   (c) Parallel time × Sequential time  
   (d) Parallel time – Sequential time

   answer: b — Ratio of sequential time / parallel time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Ratio of sequential time / parallel time.** Speedup tells how many times faster the parallel program is, so it is $S = T_{sequential} / T_{parallel}$.

   If a job takes 100 seconds on one processor and 25 seconds on four processors, the speedup is $100 / 25 = 4$. A larger speedup means a bigger gain. The ideal case, called **linear speedup**, is a speedup equal to the number of processors p. In practice, communication between processors and serial parts of the program keep the speedup below p.

   **Why the other options are wrong:**

   - (a) Parallel time ÷ sequential time is the upside-down ratio. It would be less than 1 for a good parallel program, which does not express "how many times faster".
   - (c) A product of the two times has no meaning as a performance measure.
   - (d) A difference gives the time saved in seconds, not how many times faster the program runs.

   **Remember for the exam:**

   | Measure | Formula | Meaning |
   |---|---|---|
   | Speedup | $S = T_s / T_p$ | How many times faster |
   | Efficiency | $E = S / p$ | How well each processor is used (ideal = 1) |
   | Cost | $p \times T_p$ | Total processor-time used |
   | Amdahl's law | $S = \frac{1}{(1 - f) + f/p}$ | f = parallel fraction; max speedup $1/(1 - f)$ |

   - Speedup greater than p is called **superlinear** speedup (rare, often due to cache effects).

   </blockquote>
   </details>

3. **Amdahl's Law is related to:** *[nipu bhai mcq 179]*  
   (a) Maximum flow problem  
   (b) Limit of speedup in parallel computing  
   (c) String matching  
   (d) Sorting

   answer: b — Limit of speedup in parallel computing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Limit of speedup in parallel computing.** Amdahl's law says that the part of a program that must run serially puts a hard ceiling on how much faster the program can become, no matter how many processors you add.

   Suppose a fraction f of the program can run in parallel and the rest, $1 - f$, must run serially. With p processors, the speedup is:

   $$S(p) = \frac{1}{(1 - f) + \frac{f}{p}}$$

   As p grows very large, $f/p$ goes to 0, so the speedup can never exceed $\frac{1}{1 - f}$. For example, if 90% of the program is parallel (f = 0.9), the maximum speedup is $1 / 0.1 = 10$, even with thousands of processors.

   ![Amdahl's law graph: speedup against number of processors for parallel portions of 50, 75, 90 and 95 percent, each curve flattening at 2, 4, 10 and 20](images/algorithm-amdahls-law-speedup-graph.png)
   *Figure: Speedup curves flatten out because of the serial part. Source: Wikimedia Commons.*

   **Why the other options are wrong:**

   - (a) Maximum flow is a graph problem, solved by Ford-Fulkerson or Edmonds-Karp.
   - (c) String matching is solved by KMP, Rabin-Karp and similar algorithms.
   - (d) Sorting is a separate topic; Amdahl's law is not a sorting rule.

   **Remember for the exam:**

   - Amdahl's law (Gene Amdahl, 1967): fixed problem size; maximum speedup $= 1/(\text{serial fraction})$.
   - Example: 50% parallel → max 2×; 75% → 4×; 95% → 20×.
   - **Gustafson's law**: problem size grows with the number of processors, so scaled speedup $= (1 - f) + f \cdot p$ can keep increasing.
   - Amdahl's law is also used for any single improvement: overall speedup $= \frac{1}{(1 - F) + F/S}$, where F is the fraction improved and S its speedup.

   </blockquote>
   </details>
