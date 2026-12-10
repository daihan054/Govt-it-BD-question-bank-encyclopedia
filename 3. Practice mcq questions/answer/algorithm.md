<!-- TOC START -->
**Table of Contents** — 9 subtopics · 262 questions

MCQ **practice questions** for **Algorithm** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Sorting Algorithms (68)](#sorting-algorithms-68)
- [Complexity & Analysis (52)](#complexity--analysis-52)
- [Graph Algorithms (46)](#graph-algorithms-46)
- [Dynamic Programming & Greedy (39)](#dynamic-programming--greedy-39)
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
   explanation: Inserting n items into a self-balancing BST costs O(log n) each, and the in-order walk is O(n), so the worst case is O(n log n).

2. **Sorting is useful for** *[nipu bhai mcq 151]*  
   (a) Report generation  
   (b) Minimizing the storage needed and responding to queries easily  
   (c) Making searching easier and efficient  
   (d) Both a and c

   answer: d — Both a and c
   explanation: Sorted data makes searching (e.g. binary search) fast and also helps in producing ordered reports, so both (a) and (c) are uses of sorting.

3. **Which of the following sorting algorithms is the fastest for sorting small arrays?** *[nipu bhai mcq 154]*  
   (a) Quick sort  
   (b) Shell sort  
   (c) Insertion sort  
   (d) Heap sort

   answer: c — Insertion sort
   explanation: For a small array the low overhead of insertion sort beats the recursive algorithms, so it is the fastest in practice.

4. **Which of the following sorting algorithm does not use recursion?** *[nipu bhai mcq 154]*  
   (a) bottom up merge sort  
   (b) merge sort  
   (c) heap sort  
   (d) quick sort

   answer: a, c — bottom up merge sort; heap sort
   explanation: Bottom-up merge sort works with loops over run sizes and heap sort uses a loop with sift-down, so neither needs recursion.

5. **Which of the following sorting algorithms is the fastest?** *[nipu bhai mcq 154]*  
   (a) Merge sort  
   (b) Shell sort  
   (c) Insertion sort  
   (d) Quick sort

   answer: d — Quick sort
   explanation: Quick sort has a small constant factor and good cache use, so on average it is the fastest of these.

6. **For merging two sorted lists of sizes m and n into a sorted list of size m+ n. Find out the time complexity of this merging process.** *[nipu bhai mcq 155]*  
   (a) O(m)  
   (b) O(n)  
   (c) O(m + n)  
   (d) O(log(m) + log(n))

   answer: c — O(m + n)
   explanation: Each comparison puts one element into the output, so at most m + n steps are needed: O(m + n).

7. **A machine needs a minimum of 100 sec to sort 1000 names by quick sort. The minimum time needed to sort 100 names will be approximately** *[nipu bhai mcq 155], [nipu bhai mcq 170]*  
   (a) 50.2 sec  
   (b) 6.7 sec  
   (c) 72.7 sec  
   (d) 11.2 sec

   answer: b — 6.7 sec
   explanation: Quick sort takes time ∝ n log n. 100 × (100 log 100)/(1000 log 1000) = 100 × 200/3000 ≈ 6.7 sec.

8. **A machine took 200 sec to sort 200 names, using bubble sort. In 800 sec, it can approximately sort.** *[nipu bhai mcq 155]*  
   (a) 400 names  
   (b) 800 names  
   (c) 750 names  
   (d) 900 names

   answer: a — 400 names
   explanation: Bubble sort takes time ∝ n². Four times the time allows √4 = 2 times the names, so 2 × 200 = 400 names.

9. **Which sort will operate in quadratic time relative to the number of elements in the array (on the average)?** *[nipu bhai mcq 155]*  
   (a) Quick sort  
   (b) Bubble sort  
   (c) Heap sort  
   (d) Merge sort

   answer: b — Bubble sort
   explanation: Bubble sort is O(n²) even on average; quick, heap and merge sort are O(n log n) on average.

10. **If one uses straight two-way merge sort algorithm to sort the following elements in ascending order: 20, 47, 15,8,9,4, 40, 30, 12, 17 Then the order of these elements after the 2nd pass of the algorithm is** *[nipu bhai mcq 156]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17
   explanation: Pass 1 merges pairs: (20,47)(8,15)(4,9)(30,40)(12,17). Pass 2 merges runs of 2: (8,15,20,47)(4,9,30,40)(12,17).

11. **The way a card game player arranges his cards as he picks them up one by one, is an example of** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Merge sort

   answer: c — Insertion sort
   explanation: A card player picks one card at a time and inserts it into its right place among the cards already held — this is insertion sort.

12. **You want to check whether a given set of items is sorted. Which of the following sorting methods will be the most efficient if it is already is sorted order?** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Merge sort

   answer: a, c — Bubble sort; Insertion sort
   explanation: On already sorted input, bubble sort (with a swap flag) and insertion sort finish in one pass, O(n).

13. **Which of the following sorting methods will be the best if number of swapping done, is the only measure of efficiency?** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Quick sort

   answer: b — Selection sort
   explanation: Selection sort makes at most n − 1 swaps, the fewest among these methods.

14. **You are asked to sort 15 randomly generated numbers. You should prefer** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Heap sort

   answer: c — Insertion sort
   explanation: For a small input like 15 numbers, insertion sort is simple and fast with little overhead.

15. **As part of the maintenance work, you are entrusted with the work of rearranging the library books in a shelf in proper order, at the end of each day. The ideal choice will be** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Insertion sort  
   (c) Selection sort  
   (d) Heap sort

   answer: b — Insertion sort
   explanation: The shelf is almost sorted each day, and insertion sort runs in nearly O(n) time on nearly sorted data.

16. **Which of the following algorithms exhibits the unnatural behaviour that, minimum number of comparisons are needed if the list to be sorted is in the reverse order and maximum number of comparisons are needed if they are already in sorted order?** *[nipu bhai mcq 156]*  
   (a) Heap sort  
   (b) Radix sort  
   (c) Binary insertion sort  
   (d) There can't be any such sorting method

   answer: c — Binary insertion sort
   explanation: Binary insertion sort searches the insert position with binary search; on sorted input every search goes to the deepest end, so the comparisons are highest there and lowest for reverse order.

17. **Which of the following algorithm design technique is used in the quick sort algorithm?** *[nipu bhai mcq 156]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Divide and conquer  
   (d) Greedy method

   answer: c — Divide and conquer
   explanation: Quick sort divides the array around a pivot, sorts the two parts recursively and combines them — divide and conquer.

18. **Which of the following also called "diminishing increment sort"?** *[nipu bhai mcq 157]*  
   (a) Quick sort  
   (b) Heap sort  
   (c) Merge sort  
   (d) Shell sort

   answer: d — Shell sort
   explanation: Shell sort sorts with a gap that keeps getting smaller, so it is called diminishing increment sort.

19. **Which of the following is useful in increment quick sort?** *[nipu bhai mcq 157]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

   answer: a — Stack
   explanation: A non-recursive (iterative) quick sort keeps the bounds of the sub-arrays still to be sorted on a stack.

20. **Following algorithm (s) can be used to sort n integers in the range [1... n³] in O(n) time?** *[nipu bhai mcq 157]*  
   (a) Heap sort  
   (b) Quick sort  
   (c) Merge sort  
   (d) Radix sort

   answer: d — Radix sort
   explanation: Numbers in the range 1…n³ have only 3 digits in base n, so radix sort finishes in 3 passes of O(n) each.

21. **For merging two sorted lists of sizes m and n into a sorted list of size m + n, we required comparisons of** *[nipu bhai mcq 157]*  
   (a) O(m)  
   (b) O(n)  
   (c) O(m+ n)  
   (d) O(log m + log n)

   answer: c — O(m+ n)
   explanation: Each comparison places one element in the merged list, so at most m + n comparisons are needed: O(m + n).

22. **Quicksort is run on two inputs shown below to sort in ascending order:** *[nipu bhai mcq 158]*  
   (i) 1, 2, 3... n

   (ii) n, n – 1, n – 2, n,

   Let C₁, and C₂, be the number of comparisons made for the inputs (i) and (ii) respectively. Then,

   (a) C₁< C₂  
   (b) C₁> C₂  
   (c) C₁= C₂  
   (d) We cannot say anything for arbitrary n

   answer: c — C₁= C₂
   explanation: With the first element as pivot, both a sorted and a reverse-sorted input give the worst-case split, so both need n(n − 1)/2 comparisons.

23. **A sorting technique is called stable if** *[nipu bhai mcq 158]*  
   (a) It takes O(nlogn) time  
   (b) It maintains the relative order of occurrence of non-distinct elements  
   (c) It uses divide and conquer paradigm  
   (d) It takes O(n) space

   answer: b — It maintains the relative order of occurrence of non-distinct elements
   explanation: A stable sort keeps equal elements in the same relative order they had in the input.

24. **If one uses straight two-way merge sort algorithm to sort the following elements ascending order: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17 Then the order of these elements after sect pass of the algorithm is** *[nipu bhai mcq 158]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17
   explanation: Pass 1 merges pairs: (20,47)(8,15)(4,9)(30,40)(12,17). Pass 2 merges runs of 2: (8,15,20,47)(4,9,30,40)(12,17).

25. **The number of swap's needed to sort numbers 8,22,7,9,31, 5, 13 in ascending order using bubble sort is** *[nipu bhai mcq 158]*  
   (a) 11  
   (b) 12  
   (c) 13  
   (d) 10

   answer: d — 10
   explanation: Bubble sort makes one swap per inversion. Inversions: 8→2, 22→4, 7→1, 9→1, 31→2, total 10.

26. **Given two sorted list of size 'm' and 'n' respective. The number of comparisons needed in the worst case by the merge sort algorithm will be** *[nipu bhai mcq 158]*  
   (a) m × n  
   (b) maximum of m, n  
   (c) minimum of m, n  
   (d) m + n – 1

   answer: d — m + n – 1
   explanation: In the worst case the two lists interleave, so every element except the last needs a comparison: m + n − 1.

27. **Quick Sort relies on which key element to partition an array into smaller and larger subsets?** *[nipu bhai mcq 159]*  
   (a) Median  
   (b) Midpoint  
   (c) Pivot  
   (d) Minimum element

   answer: c — Pivot
   explanation: Quick sort picks a pivot and puts smaller elements on one side and larger elements on the other.

28. **one uses straight two-way merge sort algorithm to sort the following elements in ascending order: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17 Then the order of these elements after second pass of the algorithm is** *[nipu bhai mcq 171]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17
   explanation: Pass 1 merges pairs: (20,47)(8,15)(4,9)(30,40)(12,17). Pass 2 merges runs of 2: (8,15,20,47)(4,9,30,40)(12,17).

29. **Consider the following sorting algorithms: 1. Quicksort, 2. Heapsort, 3. Mergesort Which of them perform in least time in the worst case?** *[nipu bhai mcq 171]*  
   (a) 1 and 2 only  
   (b) 2 and 3 only  
   (c) 3 only  
   (d) 1, 2 and 3

   answer: b — 2 and 3 only
   explanation: Heap sort and merge sort are O(n log n) in the worst case, while quick sort is O(n²) in the worst case.

30. **What is the advantage of counting sort over quick sort?** *[nipu bhai mcq 174]*  
   (a) counting sort has lesser time complexity when range is comparable to number of input elements  
   (b) counting sort has lesser space complexity  
   (c) counting sort is not a comparison based sorting technique  
   (d) it has no advantage

   answer: a — counting sort has lesser time complexity when range is comparable to number of input elements
   explanation: Counting sort runs in O(n + k); when the range k is close to n this is linear, faster than quick sort's O(n log n).

31. **Which of the following sorting algorithms is closely related to shell sort?** *[nipu bhai mcq 174]*  
   (a) Selection sort  
   (b) Merge sort  
   (c) Insertion sort  
   (d) Bucket sort

   answer: c — Insertion sort
   explanation: Shell sort is a generalisation of insertion sort that first compares elements far apart.

32. **Which of the following is not true about comparison-based sorting algorithms?** *[nipu bhai mcq 174], [nipu bhai mcq 734]*  
   (a) The minimum possible time complexity of a comparison-based sorting algorithm is O(n(log(n)) for a random input array  
   (b) Any comparison based sorting algorithm can be made stable by using position as a criteria when two elements are compared  
   (c) Counting Sort is not a comparison based sorting algorithm  
   (d) Heap Sort is not a comparison based sorting algorithm.

   answer: d — Heap Sort is not a comparison based sorting algorithm.
   explanation: Heap sort compares elements to build and fix the heap, so it is a comparison-based sort; statement (d) is false.

33. **The worst-case time complexity of Quick Sort occurs when:** *[nipu bhai mcq 175]*  
   (a) The pivot is always the middle element  
   (b) The pivot divides the array into two equal parts  
   (c) The pivot is always the smallest or largest element  
   (d) The array is already sorted

   answer: c — The pivot is always the smallest or largest element
   explanation: If the pivot is always the smallest or largest element, one side is empty each time, giving O(n²).

34. **Who invented the shell sort algorithm?** *[nipu bhai mcq 178]*  
   (a) John Von Neumann  
   (b) Donald Shell  
   (c) Tony Hoare  
   (d) Alan Shell

   answer: b — Donald Shell
   explanation: Shell sort is named after Donald L. Shell, who published it in 1959.

35. **Shell sort algorithm is an example of?** *[nipu bhai mcq 178]*  
   (a) External sorting  
   (b) Internal sorting  
   (c) In-place sorting  
   (d) Bottom-up sorting

   answer: b — Internal sorting
   explanation: Shell sort works on data held in main memory, so it is an internal sorting algorithm.

36. **The number of swaps bubble sort performs on 5, 1, 4, 2, 8 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4
   explanation: Swaps equal the number of inversions: (5,1), (5,4), (5,2), (4,2) = 4.

37. **The number of element shifts insertion sort needs for 4, 3, 2, 1 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 10  
   (c) 4  
   (d) 3

   answer: a — 6
   explanation: A reversed list of 4 has 4 x 3 / 2 = 6 inversions.

38. **Selection sort is run on 64, 25, 12, 22, 11. The array after two passes is** *[nipu bhai mcq clouditorg exam]*  
   (a) 12, 11, 25, 22, 64  
   (b) 11, 12, 22, 25, 64  
   (c) 11, 25, 12, 22, 64  
   (d) 11, 12, 25, 22, 64

   answer: d — 11, 12, 25, 22, 64
   explanation: Pass 1 puts 11 first; pass 2 puts 12 second.

39. **Lomuto partition with the last element as pivot is applied to 10, 80, 30, 90, 40, 50, 70. The final index of the pivot 70 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4
   explanation: Four elements (10, 30, 40, 50) are smaller than 70, so 70 lands at index 4.

40. **What is the minimum number of comparisons any comparison-based algorithm needs, in the worst case, to sort 5 distinct elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 7  
   (c) 5  
   (d) 8

   answer: b — 7
   explanation: ceil(log₂ 5!) = ceil(log₂ 120) = 7.

41. **Which input makes quick sort with the last element as pivot run in O(n²) time?** *[nipu bhai mcq clouditorg exam]*  
   (a) An already sorted array  
   (b) A random array  
   (c) An array of distinct random values  
   (d) An array with a perfect median pivot

   answer: a — An already sorted array
   explanation: Every partition is maximally unbalanced on sorted input.

42. **A machine needs a minimum of 120 sec to sort 2000 names by quick sort. The minimum time needed to sort 200 names will be approximately** *[nipu bhai mcq clouditorg exam]*  
   (a) 24 sec  
   (b) 6.0 sec  
   (c) 8.4 sec  
   (d) 12 sec

   answer: c — 8.4 sec
   explanation: Time ∝ n log2 n. T = 120 x (200 x log2 200)/(2000 x log2 2000) ≈ 120 x 1528.8/21931.6 ≈ 8.4 sec.

43. **A machine took 100 sec to sort 100 names using bubble sort. In 400 sec, it can approximately sort** *[nipu bhai mcq clouditorg exam]*  
   (a) 150 names  
   (b) 400 names  
   (c) 200 names  
   (d) 300 names

   answer: c — 200 names
   explanation: 100 names need 100x99/2 = 4950 comparisons in 100 s, so 400 s allow 19800; n(n-1)/2 = 19800 gives n ≈ 200.

44. **The number of swaps needed to sort the numbers 9, 3, 12, 5, 20, 1, 14 in ascending order using bubble sort is** *[nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 11  
   (c) 9  
   (d) 13

   answer: c — 9
   explanation: Bubble sort performs exactly one swap per inversion; counting inversions gives this value.

45. **How many swaps are required in bubble sort when N = 12 elements are sorted from reverse order?** *[nipu bhai mcq clouditorg exam]*  
   (a) 144  
   (b) 66  
   (c) 132  
   (d) 12

   answer: b — 66
   explanation: Reverse order has N(N-1)/2 inversions = 12 x 11 / 2 = 66.

46. **If one uses straight two-way merge sort to sort 31, 7, 22, 15, 4, 18, 50, 9, 26, 12 in ascending order, the order of the elements after the 2nd pass is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4, 7, 9, 15, 18, 22, 31, 50, 12, 26  
   (b) 7, 22, 31, 4, 15, 18, 50, 9, 12, 26  
   (c) 7, 15, 22, 31, 4, 9, 18, 50, 12, 26  
   (d) 7, 31, 15, 22, 4, 18, 9, 50, 12, 26

   answer: c — 7, 15, 22, 31, 4, 9, 18, 50, 12, 26
   explanation: Pass 1 merges adjacent pairs; pass 2 merges adjacent sorted runs of 2 into runs of 4 (the last run of 2 stays as it is).

47. **Given two sorted lists of sizes m = 12 and n = 9, the number of comparisons needed in the worst case to merge them is** *[nipu bhai mcq clouditorg exam]*  
   (a) 108  
   (b) 21  
   (c) 9  
   (d) 20

   answer: d — 20
   explanation: Each comparison outputs one element and the last one is copied without comparison: m + n - 1 = 20.

48. **What is the worst-case time complexity of merge sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n log n)  
   (b) O(log n)  
   (c) O(n^2)  
   (d) O(n)

   answer: a — O(n log n)
   explanation: Merge sort always divides in half and merges in linear time.

49. **What is the worst-case time complexity of quick sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n^2)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(log n)

   answer: a — O(n^2)
   explanation: Poor pivot choices (e.g. an already sorted array) lead to quadratic time.

50. **Which of the following in-place sorting algorithms needs the minimum number of swaps?** *[nipu bhai mcq clouditorg exam]*  
   (a) Quick sort  
   (b) Insertion sort  
   (c) Heap sort  
   (d) Selection sort

   answer: d — Selection sort
   explanation: Selection sort does at most one swap per pass, so at most n - 1 swaps in total. The other algorithms can need O(n²) or O(n log n) swaps.

51. **Which of the following sorting algorithms has the lowest worst-case time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Merge sort  
   (b) Bubble sort  
   (c) Quick sort  
   (d) Selection sort

   answer: a — Merge sort
   explanation: Merge sort is O(n log n) in every case. Bubble sort and selection sort are O(n²), and quick sort is also O(n²) in the worst case when the pivots are chosen badly.

52. **What is the best-case complexity of Merge Sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(n²)

   answer: c — O(n log n)
   explanation: Merge Sort always divides and merges, giving O(n log n).

53. **Which sorting algorithm is stable?** *[nipu bhai mcq clouditorg exam]*  
   (a) Heap Sort  
   (b) Quick Sort  
   (c) Merge Sort  
   (d) Selection Sort

   answer: c — Merge Sort
   explanation: Merge Sort preserves relative order of equal elements.

54. **Which sorting algorithm has the best average-case time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Bubble Sort  
   (b) Selection Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort
   explanation: Merge Sort has average-case O(n log n), better than O(n^2) options.

55. **Which sorting algorithm repeatedly swaps adjacent elements if they are in wrong order?** *[nipu bhai mcq clouditorg exam]*  
   (a) Selection Sort  
   (b) Bubble Sort  
   (c) Quick Sort  
   (d) Merge Sort

   answer: b — Bubble Sort
   explanation: Bubble Sort compares adjacent pairs and swaps if needed.

56. **For randomized quicksort (random pivot), the average-case and worst-case time complexities are** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) O(n log n) and O(n²)  
   (b) O(n log n) and O(n)  
   (c) O(n²) and O(n³)  
   (d) O(n) and O(n²)

   answer: a — O(n log n) and O(n²)  
   explanation: Random pivots make bad splits unlikely, but the worst case is still quadratic.

57. **How many swaps does bubble sort need to sort 3, 1, 2 in ascending order?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 1  
   (b) 6  
   (c) 2  
   (d) 3

   answer: c — 2  
   explanation: Swaps equal the number of inversions: (3,1) and (3,2) = 2.

58. **Which sorting algorithm is the best choice for an almost sorted array?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Merge sort  
   (b) Selection sort  
   (c) Heap sort  
   (d) Insertion sort

   answer: d — Insertion sort  
   explanation: Insertion sort runs in O(n + number of inversions), which is nearly linear for almost sorted data.

59. **A machine needs 150 sec to sort 3000 names by quick sort. The time needed to sort 300 names is approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 5 sec  
   (b) 10.7 sec  
   (c) 30 sec  
   (d) 15 sec

   answer: b — 10.7 sec  
   explanation: Time ∝ n log₂ n. T = 150 x (300 log₂300)/(3000 log₂3000) ≈ 10.7 sec.

60. **A machine took 100 sec to sort 100 names using bubble sort. In 900 sec, it can sort approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 300 names  
   (b) 900 names  
   (c) 200 names  
   (d) 600 names

   answer: a — 300 names  
   explanation: 4950 comparisons take 100 s, so 900 s allow 44550; n(n-1)/2 = 44550 gives n ≈ 300.

61. **The number of swaps bubble sort needs to sort 7, 3, 9, 2, 8, 1 in ascending order is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 9  
   (b) 11  
   (c) 10  
   (d) 15

   answer: c — 10  
   explanation: Swaps equal the number of inversions: 7→(3,2,1) = 3, 3→(2,1) = 2, 9→(2,8,1) = 3, 2→(1) = 1, 8→(1) = 1; total 10.

62. **The maximum number of comparisons needed to merge two sorted lists of sizes 14 and 11 is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 24  
   (b) 154  
   (c) 11  
   (d) 25

   answer: a — 24  
   explanation: m + n - 1 = 14 + 11 - 1 = 24.

63. **Which sorting algorithm is a comparison-based sort and typically uses a divide-and-conquer approach?** *[nipu bhai mcq 735]*  
   (a) Bubble Sort  
   (b) Selection Sort  
   (c) Insertion Sort  
   (d) Quick Sort

   answer: d — Quick Sort  
   explanation: Quick Sort, like Merge Sort, is a divide-and-conquer algorithm.

64. **Merge Sort is generally stable, while standard Quick Sort is generally not stable.** *[nipu bhai mcq 735]*  
   Which of the following options is correct? [nipu bhai mcq 735]

   (a) 1, 2 and 3 only  
   (b) 1, 2, 3 and 5 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3, 4 and 5

   answer: b — 1, 2, 3 and 5 only  
   explanation: 1 → True: Merge Sort = O(n log n) worst case. 2 → True: Poor pivot selection can make Quick Sort O(n²). 3 → True: Already sorted input gives Insertion Sort O(n). 4 → False: Selection Sort is O(n²), not O(n log n). 5 → True: Merge Sort is stable; standard Quick Sort is generally unstable. 24. An array contains n elements. Consider the following statements: 1. Binary Search requires the array to be sorted. 2. The worst-case time complexity of Binary Search is O(log n).

65. **Which of the following sorting algorithms is typically NOT considered 'in-place'?** *[nipu bhai mcq 734]*  
   (a) Selection Sort  
   (b) Heap Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort  
   explanation: Merge Sort generally requires O(N) auxiliary space for merging, making it not truly in-place.

66. **Which of the following sorting algorithms is considered 'stable'?** *[nipu bhai mcq 735]*  
   (a) Quick Sort  
   (b) Heap Sort  
   (c) Insertion Sort  
   (d) Selection Sort

   answer: c — Insertion Sort  
   explanation: A stable sorting algorithm preserves the relative order of equal elements. Insertion Sort is stable.

67. **Assume that we use Bubble Sort to sort n distinct elements in ascending order. When does the best case of Bubble Sort occur?** *[nipu bhai mcq 734]*  
   (a) When elements are sorted in ascending order  
   (b) When elements are sorted in descending order  
   (c) When elements are not sorted by any order  
   (d) There is no best case for Bubble Sort. It always takes O(n\\*n) time

   answer: a — When elements are sorted in ascending order  
   explanation: In the best-case scenario, the array is already sorted, but just in case, bubble sort performs O(n) comparisons. As a result, the time complexity of bubble sort in the best-case scenario is O(n). Hence Option(a) is the correct answer.

68. **Merge Sort follows the divide-and-conquer strategy.** *[nipu bhai mcq 736]*  
   Which of the following is correct? [nipu bhai mcq 736]

   (a) 1, 2 and 4 only  
   (b) 1, 2, 4 and 5 only  
   (c) 2, 3 and 5 only  
   (d) 1, 2, 3, 4 and 5

   answer: b — 1, 2, 4 and 5 only  
   explanation: 1 → True: Binary Search works on sorted data. 2 → True: Each step approximately halves the search space. 3 → False: Insertion Sort on an already sorted array takes O(n). 4 → True: Counting Sort has O(n + k) complexity and is useful when k is not excessively large. 5 → True: Merge Sort divides the problem into smaller subproblems and combines their solutions. 25. \*\*Consider the following statements:\*\* 1. A file system may be preferable to a DBMS when only a single user needs to access relatively simple data.

## Complexity & Analysis (52)

1. **The Complexity of an algorithm depends upon ________** *[nipu bhai mcq 143]*  
   (a) Time only  
   (b) Space only  
   (c) Both Time and Space  
   (d) None of the mentioned

   answer: c — Both Time and Space
   explanation: Complexity is measured both as time (running time) and as space (memory used).

2. **Which of the following best describes time complexity?** *[nipu bhai mcq 144], [nipu bhai mcq clouditorg exam]*  
   (a) The amount of memory an algorithm uses.  
   (b) The number of lines of code in an algorithm.  
   (c) The rate at which the runtime of an algorithm grows as the input size increases.  
   (d) The actual execution time of an algorithm on a specific machine.

   answer: c — The rate at which the runtime of an algorithm grows as the input size increases.
   explanation: Time complexity describes how the running time grows as the input size n grows, independent of a particular machine.

3. **Which of the following case does not exist in complexity theory?** *[nipu bhai mcq 144], [nipu bhai mcq 726]*  
   (a) Best case  
   (b) Worst case  
   (c) Average case  
   (d) Null case

   answer: d — Null case
   explanation: Complexity analysis uses best, worst and average cases; there is no "null case".

4. **The order of an algorithm that finds whether a given Boolean function of 'n' variables, produces a 1 is** *[nipu bhai mcq 145]*  
   (a) Constant  
   (b) Logarithmic  
   (c) Linear  
   (d) Exponential

   answer: d — Exponential
   explanation: In the worst case all 2ⁿ input combinations must be tried, which is exponential.

5. **The concept of order (Big O) is important because-** *[nipu bhai mcq 145]*  
   (a) It can be used to decide the best algorithm that solves a given problem  
   (b) It determines the maximum size of a problem that can be solved in a given amount of time  
   (c) it is the lower bound of the growth rate of algorithm  
   (d) Both (a) and (b) above

   answer: d — Both (a) and (b) above
   explanation: Big O lets us compare algorithms and estimate the largest input size solvable in a given time; it is an upper bound, not a lower bound.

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
   explanation: For large n, f(n) = n² and g(n) = n² + 5n, so both are O(n²) and O(n³), and O(f(n)) = O(g(n)); all four statements hold.

7. **Suppose f, g, h, k: N→ N. If f= O(h) and g = O(k), then** *[nipu bhai mcq 145]*  
   (a) f+g= O(h+ k)  
   (b) fg = O(hk)  
   (c) Both (a) and (b) above  
   (d) None of the above

   answer: c — Both (a) and (b) above
   explanation: If f ≤ c₁h and g ≤ c₂k for large n, then f + g ≤ max(c₁, c₂)(h + k) and fg ≤ c₁c₂hk, so both hold.

8. **Each of the function $2^{\sqrt{n}}$ and $n^{\log n}$ has a growth rate....than that of any polynomial.** *[nipu bhai mcq 146]*  
   (a) Greater  
   (b) Less  
   (c) Equal to  
   (d) Uncertain

   answer: a — Greater
   explanation: Both 2^√n and n^(log n) grow faster than any nᶜ, because their exponents (√n and log² n in base 2) grow faster than c log n.

9. **Time complexity of an algorithm T(n), where n is the input size is given by** *[nipu bhai mcq 146]*  
   $$T(n) = T(n-1) + 1/n, \quad \text{if } n > 1$$

   $$= 1, \quad \text{otherwise}$$

   The order of this algorithm is

   (a) log n  
   (b) n  
   (c) n²  
   (d) nⁿ

   answer: a — log n
   explanation: Unrolling gives T(n) = 1 + 1/2 + 1/3 + … + 1/n, the harmonic series, which is Θ(log n).

10. **The recurrence relation:** *[nipu bhai mcq 146]*  
   T(1) = 2

   $T(n) = 3T\left(\frac{n}{4}\right) + n$, has the solution T(n) equal to

   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) None of these

   answer: a — O(n)
   explanation: By the Master theorem a = 3, b = 4: n^(log₄3) ≈ n^0.79 is smaller than f(n) = n, so T(n) = Θ(n).

11. **Solve the recurrence relation to find:** *[nipu bhai mcq 147]*  
   T(n), $T(n) = 4T\left(\frac{n}{2}\right) + n$

   (a) Θ(log₂n)  
   (b) Θ(n²)  
   (c) Θ(n² log₂n)  
   (d) None of these

   answer: b — Θ(n²)
   explanation: By the Master theorem a = 4, b = 2: n^(log₂4) = n² dominates f(n) = n, so T(n) = Θ(n²).

12. **Let T(n) be the function defined by T(1) = 1,** *[nipu bhai mcq 147]*  
   $T(n) = T\left(\frac{n}{2}\right) + \sqrt{n}$ for n≥2

   Which of the following statements is true?

   (a) T(n) = O(√n)  
   (b) T(n) = O(n)  
   (c) T(n) = O(log n)  
   (d) None of these

   answer: a — T(n) = O(√n)
   explanation: The sum √n + √(n/2) + √(n/4) + … is a geometric series with sum about 3.4√n, so T(n) = O(√n).

13. **Solve $T(n) = 4T\left(\frac{n}{2}\right) + n^2$** *[nipu bhai mcq 147]*  
   (a) Θ(n²)  
   (b) (n²log₂n)  
   (c) Θ(n²log₂n)  
   (d) None of these

   answer: b — (n²log₂n)
   explanation: By the Master theorem a = 4, b = 2: n^(log₂4) = n² equals f(n), so T(n) = Θ(n² log n) (options b and c state the same bound).

14. **Solve $T(n) = 2T\left(\frac{n}{2}\right) + n^3$** *[nipu bhai mcq 148]*  
   (a) Θ(n³)  
   (b) Θ (n³log₂n)  
   (c) Θ(nlogn₂n)  
   (d) None of these

   answer: a — Θ(n³)
   explanation: By the Master theorem a = 2, b = 2: n^(log₂2) = n is smaller than f(n) = n³, so T(n) = Θ(n³).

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
   explanation: f(n) = 3n^√n = 3 · 2^(√n log₂ n) = 3g(n), so f(n) is O(g(n)).

16. **f(n) = 3n² + 4n+ 2 which will be the exact value for f(n)?** *[nipu bhai mcq 148]*  
   (a) θ(n²)  
   (b) O(n)  
   (c) O(n³)  
   (d) O(n4)

   answer: a — θ(n²)
   explanation: The highest-order term 3n² decides the growth, so f(n) = Θ(n²).

17. **Consider the following two functions:** *[nipu bhai mcq 148]*  
   $$g_1(n) = \begin{cases} n^3 & \text{for } 0 \le n \le 10{,}000 \\ n^2 & \text{for } n \ge 10{,}000 \end{cases}$$

   $$g_2(n) = \begin{cases} n & \text{for } 0 \le n \le 100 \\ n^3 & \text{for } n > 100 \end{cases}$$

   Which of the following is true?

   (a) g₁(n) is O(g₂ (n))  
   (b) g₁(n) is O(n³)  
   (c) g₂(n) is O(g₁ (n))  
   (d) g₂(n) is O(n)

   answer: a — g₁(n) is O(g₂ (n))
   explanation: For large n, g₁(n) = n² and g₂(n) = n³, and n² ≤ n³, so g₁(n) is O(g₂(n)).

18. **Which one of the following is true?** *[nipu bhai mcq 149]*  
   1. a.n = O(n²) (small oh) a≥0

   2. a.n²=O(n²) (big oh) a > 0

   3. a.n²≠ O(n²) (small oh) a > 0

   (a) Only 1 and 2 are correct  
   (b) Only 1 is correct  
   (c) 1 and 3 are correct only  
   (d) All are correct

   answer: d — All are correct
   explanation: a·n grows strictly slower than n², so a·n = o(n²); a·n² = O(n²) is true for any a > 0; and a·n² is not o(n²) because the ratio stays a. All three statements are correct.

19. **1. $\frac{1}{2}n^2 = \omega(n)$, 2. $\frac{1}{2}n^2 = \omega(n^2)$** *[nipu bhai mcq 149]*  
   Which of the following is true?

   (a) 1 is correct  
   (b) 2 is correct  
   (c) 1 and 2 both are correct  
   (d) None of these

   answer: a — 1 is correct
   explanation: n²/2 grows strictly faster than n, so it is ω(n); but n²/2 is not ω(n²) because the ratio stays 1/2.

20. **f(n) = O(g(n)) If and only if** *[nipu bhai mcq 149]*  
   (a) g(n) = O(f(n))  
   (b) g(n) = ω(f(n))  
   (c) g(n) = Ω(f(n))  
   (d) None of these

   answer: c — g(n) = Ω(f(n))
   explanation: f ≤ c·g for large n is the same as g ≥ (1/c)·f, so f = O(g) exactly when g = Ω(f).

21. **Let T(n) be the function defined by T(1)= 1, $T(n) = 2T\left(\left\lfloor\frac{n}{2}\right\rfloor\right) + \sqrt{n}$ for n≥2. Which of the following statements is true?** *[nipu bhai mcq 158]*  
   (a) T(n) = O(√n)  
   (b) T(n) = O(n)  
   (c) T(n) = O(log n)  
   (d) None of these

   answer: b — T(n) = O(n)
   explanation: By the Master theorem a = 2, b = 2: n^(log₂2) = n dominates f(n) = √n, so T(n) = Θ(n) = O(n).

22. **Consider the polynominal p(x) = a₀ + a₁x+a₂x²+a₃x³, where aᵢ≠ 0, ∀ᵢ. The minimum number of multiplications needed to evaluate p on an input x is** *[nipu bhai mcq 163]*  
   (a) 3  
   (b) 4  
   (c) 6  
   (d) 9

   answer: a — 3
   explanation: Horner's rule writes p(x) = a₀ + x(a₁ + x(a₂ + x·a₃)), which needs only 3 multiplications.

23. **Consider the following recurrence:** *[nipu bhai mcq 169]*  
   T(n) = 2T (√n)+1,T(1)=1

   Which one of the following is true?

   (a) T(n) Θ(log log n)  
   (b) T(n) = Θ(log n)  
   (c) T(n)=Θ(√n)  
   (d) T(n) = Θ(n)

   answer: b — T(n) = Θ(log n)
   explanation: Put n = 2^m: S(m) = 2S(m/2) + 1, which is Θ(m). Since m = log n, T(n) = Θ(log n).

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
   explanation: Each call makes two calls on n − 1, so T(n) = 2T(n − 1) + 1, which gives O(2ⁿ).

25. **Consider the following algorithm for calculating the nth Fibonacci number: function fib(n): if n <= 1 return n else return fib(n-1) + fib(n-2). What is the time complexity of this algorithm?** *[nipu bhai mcq 174]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n$^2$)  
   (d) O(2$^n$)

   answer: d — O(2$^n$)
   explanation: Naive recursive Fibonacci recomputes the same values again and again; the call tree grows like 2ⁿ (more precisely about 1.618ⁿ).

26. **In Big O notation, what does O(log n) typically represent?** *[nipu bhai mcq 174]*  
   (a) The time complexity of binary search  
   (b) The time complexity of linear search  
   (c) The space complexity of sorting algorithms  
   (d) The space complexity of hashing

   answer: a — The time complexity of binary search
   explanation: Binary search halves the search range each step, so it needs about log n steps.

27. **The time complexity of f(n) = 3n² + 10n + 5 is** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³)  
   (b) Θ(n²)  
   (c) Θ(10n)  
   (d) Θ(n)

   answer: b — Θ(n²)
   explanation: The dominant term is n²; constants are ignored.

28. **The time complexity of: for (i = 1; i \< n; i \*= 2) { ... } is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(√n)  
   (c) O(log n)  
   (d) O(n log n)

   answer: c — O(log n)
   explanation: i doubles every iteration, so the loop runs about log₂ n times.

29. **The time complexity of: for (i = 1; i \<= n; i++) for (j = 1; j \<= n; j += i) { ... } is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n log n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n)

   answer: a — O(n log n)
   explanation: The inner loop runs n/i times, and n(1 + 1/2 + ... + 1/n) = O(n log n).

30. **Solve T(n) = 2T(n/2) + n².** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n² log n)  
   (d) Θ(n log n)

   answer: a — Θ(n²)
   explanation: n^(log₂ 2) = n grows slower than f(n) = n², so f(n) dominates.

31. **Solve T(n) = 4T(n/2) + n log n.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³)  
   (b) Θ(n² log n)  
   (c) Θ(n²)  
   (d) Θ(n log n)

   answer: c — Θ(n²)
   explanation: n log n is polynomially smaller than n^(log₂ 4) = n², so Θ(n²).

32. **Solve T(n) = 9T(n/3) + n^2.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n log n)  
   (c) Θ(n² log n)  
   (d) Θ(n³)

   answer: c — Θ(n² log n)
   explanation: Here n^(log_3 9) = n² matches f(n) = n², so the Master theorem gives Θ(n² log n).

33. **Solve T(n) = 3T(n/2) + n³.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³ log n)  
   (b) Θ(n²)  
   (c) Θ(n^1.58)  
   (d) Θ(n³)

   answer: d — Θ(n³)
   explanation: n^(log_2 3) ≈ n^1.58 is smaller than n³, so f(n) dominates: Θ(n³).

34. **Solve T(n) = 8T(n/2) + n².** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n⁴)  
   (d) Θ(n² log n)

   answer: b — Θ(n³)
   explanation: n^(log_2 8) = n³ is larger than n², so T(n) = Θ(n³).

35. **An element of an array X is called a leader if it is greater than all elements to its right. The best algorithm to find all leaders** *[nipu bhai mcq clouditorg exam]*  
   (a) Solves it in linear time using a left-to-right pass  
   (b) Solves it in linear time using a right-to-left pass  
   (c) Solves it using divide and conquer in Θ(n log n) time  
   (d) Solves it in Θ(n²) time

   answer: b — Solves it in linear time using a right-to-left pass
   explanation: Scan from the right end while keeping the largest value seen so far. Any element greater than that maximum is a leader, and the maximum is then updated. One pass gives O(n).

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
   explanation: Each iteration halves i and then adds it to j, so j = n/2 + n/4 + n/8 + ... + 1, a geometric series just under n. The loop runs about log n times, but j sums the values of i, so val(j) = Θ(n).

37. **What is the time complexity of the nested for-loop code?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(n²)  
   (d) O(log n)

   answer: c — O(n²)
   explanation: The two nested loops each run n times, so the time complexity is O(n²).

38. **Solve T(n) = 2T(n/2) + n.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Θ(n log n)  
   (b) Θ(n²)  
   (c) Θ(log n)  
   (d) Θ(n)

   answer: a — Θ(n log n)  
   explanation: n^(log₂2) = n matches f(n) = n, so the Master theorem gives Θ(n log n).

39. **Solve T(n) = 4T(n/2) + n².** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n log n)  
   (d) Θ(n² log n)

   answer: d — Θ(n² log n)  
   explanation: n^(log₂ 4) = n² matches f(n) = n², so T(n) = Θ(n² log n).

40. **How is time complexity measured?** *[nipu bhai mcq 726]*  
   (a) By counting the number of statements in an algorithm  
   (b) By counting the number of primitive operations performed by the algorithm on a given input size  
   (c) By counting the size of data input to the algorithm  
   (d) None of the above

   answer: b — By counting the number of primitive operations performed by the algorithm on a given input size  
   explanation: Time complexity is measured by counting the primitive operations — comparisons, assignments, arithmetic steps — that the algorithm performs for an input of size n, not by counting the lines of code. That count is then expressed in Big-O form.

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
   explanation: The outer loop runs n times and, for each of those, the inner loop runs m times, so the body is reached n × m times. Nested loops multiply, which gives O(nm); loops placed one after another would add, giving O(n + m).

42. **Algorithm A and B have a worst-case running time of O(n)O(n)O(n) and O(logn)O(log n)O(logn), respectively. Therefore, algorithm B always runs faster than the algorithm A.** *[nipu bhai mcq 726]*  
   (a) True  
   (b) False

   answer: b — False  
   explanation: First, this is a worst-case characterization. In the best case, algorithm A might run faster than B. Secondly, due to the leading multiplicative constants that are omitted in the asymptotic analysis might mean that algorithm A runs faster than B for small input sizes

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
   explanation: If you notice, j keeps doubling till it is less than or equal to n. Number of times, we can double a number till it is less than n would be log(n). Let’s take the examples here. for n = 16, j = 2, 4, 8, 16 for n = 32, j = 2, 4, 8, 16, 32 So, j would run for O(log n) steps. i runs for n/2 steps. So, total steps = O(n/ 2 \\* log (n)) = O(n\\*logn)

44. **Which is used to measure the Time complexity of an algorithm Big O notation?** *[nipu bhai mcq 727]*  
   (a) describes limiting behaviour of the function  
   (b) characterises a function based on growth of function  
   (c) upper bound on growth rate of the function  
   (d) all of the mentioned

   answer: d — all of the mentioned  
   explanation: Big O notation describes limiting behaviour, and also gives upper bound on growth rate of a function.

45. **If for an algorithm time complexity is given by O(n) then the complexity of it is** *[nipu bhai mcq 727]*  
   (a) constant  
   (b) linear  
   (c) exponential  
   (d) none of the mentioned

   answer: b — linear  
   explanation: The growth rate of that function will be linear.

46. **If for an algorithm time complexity is given by O((³⁄₂)ⁿ) then complexity will be** *[nipu bhai mcq 727]*  
   (a) constant  
   (b) quardratic  
   (c) exponential  
   (d) none of the mentioned

   answer: c — exponential  
   explanation: The growth rate of that function will be exponential therefore complexity will be exponential.

47. **The time complexity of binary search is given by ______** *[nipu bhai mcq 728]*  
   (a) constant  
   (b) quardratic  
   (c) exponential  
   (d) none of the mentioned

   answer: d — none of the mentioned  
   explanation: It is O(log₂n), therefore complexity will be logarithmic.

48. **Which one in the following is false?** *[nipu bhai mcq 735]*  
   (a) Merge Sort is often used in combination with Insertion Sort to form hybrid sorting algorithms  
   (b) Worst case time complexity is T(N) = T(N-1) + O(N)  
   (c) Counting Sort is efficient when the range of input values (k) is not significantly larger than N.  
   (d) Space complexity of binary search is O(n).

   answer: d — Space complexity of binary search is O(n).  
   explanation: a) True — Merge Sort can be combined with Insertion Sort in hybrid sorting algorithms to improve performance for small subarrays. b) True — For algorithms such as Selection Sort, the recurrence can be expressed as T(N) = T(N-1) + O(N), giving O(N²). c) True — Counting Sort is efficient when the range k of input values is not much larger than N. d) False — Binary Search has O(log n) time complexity. Its auxiliary space is O(1) for the iterative version and O(log n) for the recursive version—not O(n).

49. **The space factor when determining the efficiency of algorithm is measured by** *[nipu bhai mcq 728]*  
   (a) Counting the maximum memory needed by the algorithm  
   (b) Counting the minimum memory needed by the algorithm  
   (c) Counting the average memory needed by the algorithm  
   (d) Counting the maximum disk space needed by the algorithm

   answer: a — Counting the maximum memory needed by the algorithm  
   explanation: Space efficiency is judged by the maximum amount of memory the algorithm needs at any moment while it runs — the peak requirement — because that is what the machine must actually provide.

50. **Which of the following best describes the useful criterion for comparing the efficiency of algorithms?** *[nipu bhai mcq 726]*  
   (a) Time  
   (b) Memory  
   (c) Both of the above  
   (d) None of the above

   answer: c — Both of the above  
   explanation: Efficiency is judged on two resources: the time an algorithm takes and the memory (space) it needs. A fast algorithm that needs huge memory may be useless, so both criteria matter.

51. **Which of the following does NOT belong to the family of notations?** *[nipu bhai mcq 726]*  
   (a) Big (O)  
   (b) Big (Ω)  
   (c) Big (θ)  
   (d) Big (⋈)

   answer: d — Big (⋈)  
   explanation: The asymptotic notation family is Big-O (upper bound), Big-Omega (lower bound) and Big-Theta (tight bound), along with small-o and small-omega. “Big ⋈” is not a notation at all.

52. **Which of the following covers the ‘worst’ case scenario?** *[nipu bhai mcq 726]*  
   (a) Big (O)  
   (b) Big (Ω)  
   (c) Big (θ)  
   (d) All of the above

   answer: d — All of the above  
   explanation: One can use any of the notations to represent the worst-case scenario.

## Graph Algorithms (46)

1. **Which traversal method uses a queue?** *[nipu bhai mcq 122]*  
   (a) DFS  
   (b) BFS  
   (c) Dijkstra  
   (d) Prim

   answer: b — BFS
   explanation: BFS visits nodes level by level using a FIFO queue; DFS uses a stack.

2. **In a depth-first traversal of a graph G with n vertices, k edges are marked as tree edges. The number of connected components in G is** *[nipu bhai mcq 129]*  
   (a) k  
   (b) k + 1  
   (c) n – k – 1  
   (d) n – k

   answer: d — n – k
   explanation: A DFS forest with k tree edges on n vertices has n − k trees, and each tree is one connected component.

3. **Which traversal method is used in Topological Sorting?** *[nipu bhai mcq 129]*  
   (a) BFS  
   (b) DFS  
   (c) Inorder  
   (d) Level-order

   answer: b — DFS
   explanation: Topological order is the reverse of DFS finishing times, so DFS is the usual method.

4. **What is the largest integer m such that every simple connected graph with n vertices and n edges contains at least m different spanning trees?** *[nipu bhai mcq 129]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) n

   answer: c — 3
   explanation: A connected graph with n edges has exactly one cycle; the smallest possible cycle has 3 edges and removing any one of them gives a spanning tree, so at least 3.

5. **The most efficient algorithm for finding the number of connected components in an undirected graph on n vertices and medges has time complexity.** *[nipu bhai mcq 129]*  
   (a) Θ(n)  
   (b) Θ(m)  
   (c) Θ(m + n)  
   (d) Θ(mn)

   answer: c — Θ(m + n)
   explanation: One BFS/DFS over all vertices and edges counts the components in Θ(m + n).

6. **Let G of be a graph with n vertices and medges. What is the tightest upper bound on the running time of Depth First Search on G, when G is represented as an adjacency matrix?** *[nipu bhai mcq 130]*  
   (a) Θ(n)  
   (b) Θ(n + m)  
   (c) Θ(n²)  
   (d) Θ(m²)

   answer: c — Θ(n²)
   explanation: With an adjacency matrix, DFS must scan a whole row of n entries for each of the n vertices: Θ(n²).

7. **Which one of the following statements is false?** *[nipu bhai mcq 157]*  
   (a) Optimal binary search tree construction can be performed efficiently using dynamic programming.  
   (b) Breadth-first search cannot be used to find connected components of a graph.  
   (c) Given the prefix and postfix walks over a binary tree, the binary tree cannot be uniquely constructed.  
   (d) Depth-first search can be used to find connected components of a graph.

   answer: b — Breadth-first search cannot be used to find connected components of a graph.
   explanation: BFS started from each unvisited vertex finds one component per start, so it can find connected components; (b) is false.

8. **Which of the following algorithms solves the all pair shortest path problem?** *[nipu bhai mcq 161]*  
   (a) Dijkstra's algorithm  
   (b) Floyd's algorithm  
   (c) Prim's algorithm  
   (d) Warshall's algorithm

   answer: b — Floyd's algorithm
   explanation: The Floyd (Floyd–Warshall) algorithm finds shortest paths between all pairs of vertices in O(n³).

9. **Consider the graph in figure:** *[nipu bhai mcq 161]*  
   Which of the following is a valid topological sorting?

   (a) ABCD  
   (b) B A C D  
   (c) BADC  
   (d) ABDC

   answer: d — ABDC
   explanation: In a topological order every vertex comes before the vertices its edges point to; for the graph in the figure, ABDC satisfies every edge.

10. **Kruskal's algorithm for finding a minimum spanning tree of a weighted graph G with vertices and m edges has the time complexity of** *[nipu bhai mcq 161]*  
   (a) O(n²)  
   (b) O(mn)  
   (c) O(m+ n)  
   (d) O(mlogn)

   answer: d — O(mlogn)
   explanation: Sorting the m edges takes O(m log m) = O(m log n), and union-find operations are almost constant, so O(m log n).

11. **Let G be an undirected connected graph with distinct edge weights. Let e_max be the edge with maximum weight and e_min the edge with minimum weight. Which of the following statements is false?** *[nipu bhai mcq 162]*  
   (a) Every minimum spanning tree of G must contain e_min  
   (b) If e_max is in a minimum spanning tree, then its removal must disconnect G  
   (c) No minimum spanning tree contains e_max  
   (d) G has a unique minimum spanning tree

   answer: c — No minimum spanning tree contains e_max
   explanation: If e_max is a bridge it must be in every spanning tree, so "No minimum spanning tree contains e_max" is false. Statement (b) is true: an e_max inside an MST must be a bridge.

12. **Consider the undirected graph below:** *[nipu bhai mcq 162]*  
   Using Prim's algorithm to construct a minimum spanning tree starting with node A, which one of the following sequences of edges represents a possible order in which the edges would be added to construct the minimum spanning tree?

   (a) (E,G), (C,F), (F,G), (A,D), (A,B), (A,C)  
   (b) (A,D), (A,B), (A,C), (C,F), (G,E), (F,G)  
   (c) (A,B), (A,D), (D,F), (F,G), (G,E), (F,C)  
   (d) (A,D), (A,B), (D,F), (F,C), (F,G), (G,E)

   answer: d — (A,D), (A,B), (D,F), (F,C), (F,G), (G,E)
   explanation: Prim's algorithm always adds the lightest edge leaving the current tree; only sequence (d) follows that rule from A.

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
   explanation: Bellman-Ford is O(nm), Kruskal is O(m log n), Floyd-Warshall is O(n³) and topological sort is O(n + m).

14. **Let G(V, E) an undirected graph with positive edge weights. Dijkstra's single source-shortest path algorithm can be implemented using the binary heap data structure with time complexity?** *[nipu bhai mcq 163]*  
   (a) O(|V|²)  
   (b) O(|E|+|V|log |V|)  
   (c) O(|V|log|V|)  
   (d) O(|E| + |V| ) log |V|)

   answer: d — O(|E| + |V| ) log |V|)
   explanation: With a binary heap every vertex extraction and every edge relaxation costs O(log |V|), giving O((|E| + |V|) log |V|). O(|E| + |V| log |V|) needs a Fibonacci heap.

15. **Consider a weighted complete graph G on the vertex set {v₁, v₂, ... vₙ} such that the weight of the edge (vᵢ, vⱼ) is 2|ᵢ – ⱼ|. The weight of a minimum spanning tree of G is** *[nipu bhai mcq 163]*  
   (a) n – 1  
   (b) 2n – 2  
   (c) $\binom{n}{2}$  
   (d) n²

   answer: b — 2n – 2
   explanation: The cheapest edges join consecutive vertices with weight 2|i − j| = 2; n − 1 such edges form a spanning tree of weight 2n − 2.

16. **Which one of the following statements is false?** *[nipu bhai mcq 168]*  
   (a) Optimal binary search tree construction can be performed efficiently using dynamic programming.  
   (b) Breadth-first search cannot be used to find connected components of a graph  
   (c) Given the prefix and postfix walks of a binary tree. the binary tree cannot be uniquely reconstructed.  
   (d) Depth-first search can be used to find the connected components of a graph.

   answer: b — Breadth-first search cannot be used to find connected components of a graph
   explanation: BFS started from each unvisited vertex finds one component per start, so it can find connected components; (b) is false.

17. **The number of spanning trees for a complete graph with seven vertices is** *[nipu bhai mcq 170]*  
   (a) 2$^5$  
   (b) 7$^5$  
   (c) 3$^5$  
   (d) 2$^2$×5

   answer: b — 7$^5$
   explanation: By Cayley's formula a complete graph Kₙ has n^(n−2) spanning trees: 7⁵ for n = 7.

18. **What type of graph edges does Dijkstra's Algorithm not handle correctly?** *[nipu bhai mcq 174]*  
   (a) Parallel edges  
   (b) Negative weights  
   (c) Zero-weight edges  
   (d) All of the above

   answer: b — Negative weights
   explanation: Dijkstra's algorithm fixes a vertex's distance once it is picked, which is wrong when a later negative edge could make it shorter.

19. **The data structure primarily used to implement Dijkstra's Algorithm is ____.** *[nipu bhai mcq 176]*  
   (a) Stack  
   (b) ArrayList  
   (c) Priority Queue  
   (d) Linked List

   answer: c — Priority Queue
   explanation: Dijkstra's algorithm repeatedly takes the vertex with the smallest tentative distance, which a priority queue (min-heap) gives quickly.

20. **The best-case time complexity of Dijkstra's Algorithm is ____.** *[nipu bhai mcq 176]*  
   (a) O(V^2)  
   (b) O(E + V)  
   (c) O(V + E log V)  
   (d) O(E log V)

   answer: d — O(E log V)
   explanation: With a binary-heap priority queue Dijkstra's algorithm runs in O(E log V).

21. **One of the best applications of Dijkstra's Algorithm is____.** *[nipu bhai mcq 176]*  
   (a) Google Maps  
   (b) Predicting weather patterns  
   (c) Sorting a list of numbers  
   (d) None of the above

   answer: a — Google Maps
   explanation: Map and navigation apps like Google Maps use shortest-path algorithms such as Dijkstra's to find routes.

22. **What is the primary goal of Kruskal's Algorithm?** *[nipu bhai mcq 176]*  
   (a) To find the shortest path between two vertices  
   (b) To find the minimum spanning tree for a connected weighted graph  
   (c) To sort all edges of a graph in descending order  
   (d) To traverse a graph using a depth-first search

   answer: b — To find the minimum spanning tree for a connected weighted graph
   explanation: Kruskal's algorithm builds a minimum spanning tree by adding the cheapest edges that do not form a cycle.

23. **Kruskal algorithm is considered a ____.** *[nipu bhai mcq 177]*  
   (a) Greedy algorithm  
   (b) Brute force approach  
   (c) Two-pointer approach  
   (d) None of the above

   answer: a — Greedy algorithm
   explanation: Kruskal's algorithm always takes the cheapest safe edge next, which is a greedy choice.

24. **What happens if adding an edge creates a cycle in the spanning tree?** *[nipu bhai mcq 177]*  
   (a) The edge is added to the spanning tree  
   (b) The algorithm restarts  
   (c) The edge is discarded  
   (d) The edge's weight is increased

   answer: c — The edge is discarded
   explanation: A spanning tree must have no cycle, so an edge that would close a cycle is skipped.

25. **In BFS, what condition indicates the presence of a cycle in an undirected graph?** *[nipu bhai mcq 177]*  
   (a) If a node is visited twice during traversal.  
   (b) If the graph is connected.  
   (c) If the graph has more edges than vertices.  
   (d) If a node has no adjacent nodes.

   answer: a — If a node is visited twice during traversal.
   explanation: In an undirected graph, reaching an already visited node that is not the parent of the current node means there is a cycle.

26. **Fill in the blank: BFS is particularly useful for finding the ____ in an unweighted graph.** *[nipu bhai mcq 177]*  
   (a) Shortest path  
   (b) Longest path  
   (c) Minimal spanning tree  
   (d) Maximum flow

   answer: a — Shortest path
   explanation: BFS explores by levels, so the first time it reaches a node it has used the fewest edges: the shortest path in an unweighted graph.

27. **Which of the following is NOT an application of Breadth-First Search (BFS)?** *[nipu bhai mcq 177]*  
   (a) Shortest path finding in an unweighted graph  
   (b) Topological sorting in a directed acyclic graph  
   (c) Level order traversal of a binary tree  
   (d) Finding the minimum spanning tree

   answer: d — Finding the minimum spanning tree
   explanation: A minimum spanning tree is found with Prim's or Kruskal's algorithm, not BFS; the others are BFS applications (Kahn's topological sort uses a queue too).

28. **What is the primary purpose of the Floyd-Warshall algorithm?** *[nipu bhai mcq 177]*  
   (a) To find the shortest path from a single source to all other nodes  
   (b) To find the shortest path from a single source to a single destination  
   (c) To find the shortest paths between all pairs of nodes  
   (d) To find the longest paths between all pairs of nodes

   answer: c — To find the shortest paths between all pairs of nodes
   explanation: Floyd-Warshall computes the shortest path between every pair of vertices.

29. **Which algorithm is commonly used for finding the shortest path in a graph with negative edge weights?** *[nipu bhai mcq 177]*  
   (a) Dijkstra's Algorithm  
   (b) Bellman-Ford Algorithm  
   (c) Kruskal's Algorithm  
   (d) Prim's Algorithm

   answer: b — Bellman-Ford Algorithm
   explanation: Bellman-Ford relaxes all edges V − 1 times and works with negative weights, and it can also detect negative cycles.

30. **Prim's algorithm starts with an arbitrary vertex and grows the MST by adding the ____ edge that connects a vertex in the MST to a vertex outside the MST.** *[nipu bhai mcq 177]*  
   (a) Longest  
   (b) Shortest  
   (c) Heaviest  
   (d) Lightest

   answer: d — Lightest
   explanation: Prim's algorithm always adds the minimum-weight (lightest) edge that crosses from the tree to a vertex outside it.

31. **What is the time complexity of Kruskal's algorithm?** *[nipu bhai mcq 178]*  
   (a) O(log V)  
   (b) O(E log V)  
   (c) O(E$^2$)  
   (d) O(V log E)

   answer: b — O(E log V)
   explanation: Sorting the E edges dominates and takes O(E log E) = O(E log V).

32. **How many times the for loop in the Bellman Ford Algorithm gets executed?** *[nipu bhai mcq 179]*  
   (a) V times  
   (b) V-1  
   (c) E  
   (d) E-1

   answer: b — V-1
   explanation: A shortest path has at most V − 1 edges, so Bellman-Ford relaxes all edges V − 1 times.

33. **Prim's algorithm is also known as ______** *[nipu bhai mcq 179]*  
   (a) Dijkstra–Scholten algorithm  
   (b) Borůvka's algorithm  
   (c) Floyd–Warshall algorithm  
   (d) DJP Algorithm

   answer: d — DJP Algorithm
   explanation: Prim's algorithm was found by Jarník, Prim and Dijkstra, so it is also called the DJP algorithm.

34. **Undirected weighted graph: AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3. The weight of its minimum spanning tree is** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 13  
   (c) 12  
   (d) 11

   answer: d — 11
   explanation: Kruskal picks AC(1), BC(2), DE(3), BD(5) = 11.

35. **In the same graph (AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3), the shortest distance from A to E is** *[nipu bhai mcq clouditorg exam]*  
   (a) 11  
   (b) 10  
   (c) 12  
   (d) 13

   answer: a — 11
   explanation: A → C → B → D → E = 1 + 2 + 5 + 3 = 11 (A → C → E also costs 11).

36. **Prim's algorithm with a binary heap and adjacency lists runs in** *[nipu bhai mcq clouditorg exam]*  
   (a) O(V³)  
   (b) O(E log V)  
   (c) O(V + E)  
   (d) O(E²)

   answer: b — O(E log V)
   explanation: Each edge may cause a heap decrease-key/insert costing O(log V).

37. **Kahn's algorithm for topological sorting repeatedly removes vertices with in-degree zero using a** *[nipu bhai mcq clouditorg exam]*  
   (a) Priority queue by weight  
   (b) Hash table of paths  
   (c) Queue  
   (d) Stack of edges

   answer: c — Queue
   explanation: Vertices with in-degree 0 are processed in queue order, giving O(V + E).

38. **Dijkstra's algorithm is used to find:** *[nipu bhai mcq clouditorg exam]*  
   (a) Maximum flow  
   (b) Topological order  
   (c) Minimum spanning tree  
   (d) Single-source shortest paths with non-negative weights

   answer: d — Single-source shortest paths with non-negative weights
   explanation: It computes the shortest paths from one source to all other vertices when edge weights are non-negative.

39. **Which is the odd one out?** *[nipu bhai mcq clouditorg exam]*  
   (a) Prim's minimum spanning tree algorithm  
   (b) Kruskal's minimum spanning tree algorithm  
   (c) Floyd-Warshall all-pairs shortest path algorithm  
   (d) Dijkstra's single-source shortest path algorithm

   answer: c — Floyd-Warshall all-pairs shortest path algorithm
   explanation: Floyd-Warshall uses dynamic programming. Prim's, Kruskal's and Dijkstra's algorithms are all greedy.

40. **What is the time complexity of depth-first search (DFS) on a graph stored as an adjacency list? (V = number of vertices, E = number of edges)** *[nipu bhai mcq clouditorg exam]*  
   (a) O(V)  
   (b) O(V + E)  
   (c) O(E)  
   (d) O(V × E)

   answer: b — O(V + E)
   explanation: DFS visits every vertex once and examines every edge once (twice for an undirected graph), so the total work is O(V + E).

41. **Which algorithm is used to find shortest path in weighted graph without negative edges?** *[nipu bhai mcq clouditorg exam]*  
   (a) DFS  
   (b) BFS  
   (c) Dijkstra  
   (d) Prim

   answer: c — Dijkstra
   explanation: Dijkstra finds shortest paths when all edge weights are non-negative.

42. **Dijkstra's shortest path algorithm is NOT guaranteed to work correctly for graphs that contain:** *[nipu bhai mcq clouditorg exam]*  
   (a) Cycles  
   (b) Directed edges  
   (c) Negative weight edges  
   (d) Self-loops

   answer: c — Negative weight edges
   explanation: Dijkstra's algorithm assumes that once a node's shortest path is finalized, it cannot be improved. Negative weight edges can violate this assumption, leading to incorrect results.

43. **Which algorithm finds Minimum Spanning Tree?** *[nipu bhai mcq clouditorg exam]*  
   (a) Kruskal  
   (b) Dijkstra  
   (c) Bellman-Ford  
   (d) Floyd-Warshall

   answer: a — Kruskal
   explanation: Kruskal is a classic MST algorithm.

44. **The number of spanning trees of the complete graph with 5 vertices is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 125  
   (b) 25  
   (c) 60  
   (d) 120

   answer: a — 125  
   explanation: Cayley's formula: n^(n-2) = 5³ = 125.

45. **Undirected weighted graph: AB=7, AC=9, AF=14, BC=10, BD=15, CD=11, CF=2, DE=6, EF=9. The shortest distance from A to E is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 21  
   (b) 24  
   (c) 20  
   (d) 22

   answer: c — 20  
   explanation: A → C → F → E = 9 + 2 + 9 = 20.

46. **For the same graph (AB=7, AC=9, AF=14, BC=10, BD=15, CD=11, CF=2, DE=6, EF=9), the weight of the minimum spanning tree is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 38  
   (b) 31  
   (c) 35  
   (d) 33

   answer: d — 33  
   explanation: Kruskal picks CF(2), DE(6), AB(7), EF(9), AC(9) = 33.

## Dynamic Programming & Greedy (39)

1. **An algorithm which uses the past results and uses them to find the new results is ____** *[nipu bhai mcq 143]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Dynamic programming algorithms  
   (d) None of the mentioned

   answer: c — Dynamic programming algorithms
   explanation: Dynamic programming stores the results of sub-problems and reuses them to build new results.

2. **6 files F1, F2, F3, F4, F5 and F6 have 100, 200, 50, 80, 120, 150 records respectively. In what order should they be stored so as to optimize access. Assume each file is accessed with the same frequency.** *[nipu bhai mcq 161]*  
   (a) F3, F4, F1, F5, F6, F2  
   (b) F2, F6, F5, F1, F4, F3  
   (c) F1, F2, F3, F4, F5, F6  
   (d) Ordering is immaterial as all files are accessed with the same frequency.

   answer: a — F3, F4, F1, F5, F6, F2
   explanation: To minimise the average access time on sequential storage, store the smallest files first: 50, 80, 100, 120, 150, 200.

3. **Six files F1, F2, F3, F4, F5 and F6 have 100, 200, 50, 80, 120, 150 records respectively. In what order should they be stored so as to optimize access. Assume each file is accessed with the same frequency** *[nipu bhai mcq 170]*  
   (a) F3, F4, F1, F5, F6, F2  
   (b) F2, F6, F5, F1, F4, F3  
   (c) F1, F2, F3, F4, F5, F6  
   (d) Ordering is immaterial as all files are accessed with the same frequency.

   answer: a — F3, F4, F1, F5, F6, F2
   explanation: To minimise the average access time on sequential storage, store the smallest files first: 50, 80, 100, 120, 150, 200.

4. **The Knapsack Problem can be solved using which technique(s)?** *[nipu bhai mcq 174]*  
   (a) Dynamic Programming  
   (b) Greedy Algorithm  
   (c) Both a and b  
   (d) Backtracking only

   answer: c — Both a and b
   explanation: The 0/1 knapsack is solved by dynamic programming and the fractional knapsack by the greedy method.

5. **Which of the following problems is best solved using Dynamic Programming?** *[nipu bhai mcq 175], [nipu bhai mcq clouditorg exam]*  
   (a) Binary Search  
   (b) Fibonacci Sequence  
   (c) Kruskal's MST  
   (d) Depth First Search

   answer: b — Fibonacci Sequence
   explanation: Fibonacci has overlapping sub-problems (F(n−1) and F(n−2) share work), which DP solves in O(n).

6. **Dynamic Programming is mainly used when the problem has:** *[nipu bhai mcq 175]*  
   (a) Only Greedy choice property  
   (b) Only Optimal substructure  
   (c) Both Optimal substructure and Overlapping subproblems  
   (d) None of the above

   answer: c — Both Optimal substructure and Overlapping subproblems
   explanation: DP needs optimal substructure (the best answer is built from best sub-answers) and overlapping sub-problems (the same sub-problems repeat).

7. **Which of the following problems can be solved using Dynamic Programming?** *[nipu bhai mcq 175]*  
   (a) Longest Common Subsequence  
   (b) Matrix Chain Multiplication  
   (c) 0/1 Knapsack  
   (d) All of the above

   answer: d — All of the above
   explanation: LCS, matrix chain multiplication and 0/1 knapsack are all classic dynamic programming problems.

8. **Time complexity of Dynamic Programming solution for Matrix Chain Multiplication is:** *[nipu bhai mcq 175]*  
   (a) O(n$^2$)  
   (b) O(n$^3$)  
   (c) O(n log n)  
   (d) O(2$^n$)

   answer: b — O(n$^3$)
   explanation: The DP fills an n × n table, and each entry tries up to n split points, giving O(n³).

9. **Which of the following statements about DP is NOT true?** *[nipu bhai mcq 175]*  
   (a) DP can be implemented using recursion + memoization  
   (b) DP can be implemented using iterative tabulation  
   (c) DP is always faster than Greedy algorithms  
   (d) DP uses extra memory to save solutions to subproblems

   answer: c — DP is always faster than Greedy algorithms
   explanation: DP is not always faster than greedy; greedy algorithms are usually faster when they work, while DP uses more time and memory.

10. **Bellman-Ford Algorithm can be considered a DP algorithm because:** *[nipu bhai mcq 175]*  
   (a) It uses Greedy choices  
   (b) It solves subproblems and reuses solutions  
   (c) It only works with DAGs  
   (d) None of the above

   answer: b — It solves subproblems and reuses solutions
   explanation: Bellman-Ford builds the shortest paths using at most i edges from those using at most i − 1 edges, reusing earlier results.

11. **In Huffman coding, data in a tree always occur?** *[nipu bhai mcq 175]*  
   (a) roots  
   (b) leaves  
   (c) left sub trees  
   (d) right sub trees

   answer: b — leaves
   explanation: In a Huffman tree every symbol is stored at a leaf, so no code is a prefix of another.

12. **Which of the following algorithms is based on the Greedy method?** *[nipu bhai mcq 176]*  
   (a) Dijkstra's Algorithm  
   (b) Kruskal's Algorithm  
   (c) Prim's Algorithm  
   (d) All of the above

   answer: d — All of the above
   explanation: Dijkstra, Kruskal and Prim each make the best local choice at every step, so all are greedy algorithms.

13. **Huffman Coding is an example of which technique?** *[nipu bhai mcq 176]*  
   (a) Dynamic Programming  
   (b) Backtracking  
   (c) Greedy Algorithm  
   (d) Divide and Conquer

   answer: c — Greedy Algorithm
   explanation: Huffman coding repeatedly merges the two least frequent nodes, a greedy choice.

14. **Which problem CANNOT be solved using Greedy Algorithm always?** *[nipu bhai mcq 176]*  
   (a) Minimum Spanning Tree (MST)  
   (b) Fractional Knapsack Problem  
   (c) 0/1 Knapsack Problem  
   (d) Job Sequencing Problem

   answer: c — 0/1 Knapsack Problem
   explanation: Greedy by value/weight ratio can fail for 0/1 knapsack because items cannot be split; it needs dynamic programming.

15. **In Job Sequencing with Deadlines (Greedy), the main goal is to:** *[nipu bhai mcq 176]*  
   (a) Minimize the completion time  
   (b) Maximize profit  
   (c) Minimize number of jobs  
   (d) Minimize job deadlines

   answer: b — Maximize profit
   explanation: Each job gives a profit if finished before its deadline; the greedy method picks jobs to maximise the total profit.

16. **Which property is necessary for Greedy Algorithms to work correctly?** *[nipu bhai mcq 176]*  
   (a) Overlapping Subproblems  
   (b) Optimal Substructure + Greedy Choice Property  
   (c) Backtracking Property  
   (d) Divide and Conquer Property

   answer: b — Optimal Substructure + Greedy Choice Property
   explanation: Greedy works when a locally best choice can lead to a global optimum (greedy-choice property) and the optimum contains optimal sub-solutions (optimal substructure).

17. **The Fractional Knapsack Problem using Greedy method has time complexity:** *[nipu bhai mcq 176]*  
   (a) O(n log n)  
   (b) O(n$^2$)  
   (c) O(nW)  
   (d) O(2$^n$)

   answer: a — O(n log n)
   explanation: Sorting items by value/weight ratio takes O(n log n), and filling the knapsack then takes O(n).

18. **Which type of algorithm is Huffman Coding?** *[nipu bhai mcq 177]*  
   (a) Greedy  
   (b) Backtracking  
   (c) Divide and Conquer  
   (d) Dynamic Programming

   answer: a — Greedy
   explanation: Huffman coding always merges the two lowest-frequency nodes first, which is a greedy choice.

19. **Which of the following algorithms is the best approach for solving Huffman codes?** *[nipu bhai mcq 179]*  
   (a) exhaustive search  
   (b) greedy algorithm  
   (c) brute force algorithm  
   (d) divide and conquer algorithm

   answer: b — greedy algorithm
   explanation: Huffman coding is built with a greedy algorithm that merges the two least frequent nodes at each step.

20. **Activities (start, finish): (1,4), (3,5), (0,6), (5,7), (3,9), (5,9), (8,11), (6,10), (8,12), (2,14), (12,16). The maximum number of mutually compatible activities is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 4  
   (d) 6

   answer: c — 4
   explanation: Greedy by earliest finish picks (1,4), (5,7), (8,11), (12,16).

21. **Huffman coding is applied to frequencies a:5, b:9, c:12, d:13, e:16, f:45. The total weighted code length (sum of frequency x code length) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 232  
   (b) 210  
   (c) 245  
   (d) 224

   answer: d — 224
   explanation: Lengths: f=1, c=d=e=3, a=b=4, giving 45 + 36 + 39 + 48 + 20 + 36 = 224.

22. **Fractional knapsack: items (value, weight) = (60,10), (100,20), (120,30) and capacity 50. The maximum value is** *[nipu bhai mcq clouditorg exam]*  
   (a) 200  
   (b) 240  
   (c) 220  
   (d) 280

   answer: b — 240
   explanation: Take items 1 and 2 fully and 2/3 of item 3: 60 + 100 + 80 = 240.

23. **0/1 knapsack with the same items (60,10), (100,20), (120,30) and capacity 50 has maximum value** *[nipu bhai mcq clouditorg exam]*  
   (a) 220  
   (b) 160  
   (c) 180  
   (d) 240

   answer: a — 220
   explanation: The best subset is items 2 and 3: 100 + 120 = 220.

24. **Coins of {1, 3, 4} are available. The minimum number of coins needed to make 6 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 4  
   (d) 3

   answer: b — 2
   explanation: 3 + 3 = 6 uses only two coins, whereas the greedy choice (4+1+1) needs three.

25. **The length of the longest common subsequence of ABCBDAB and BDCABA is** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 3  
   (c) 5  
   (d) 4

   answer: d — 4
   explanation: One LCS is BCBA (length 4).

26. **The minimum edit distance between "sunday" and "saturday" is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 5

   answer: b — 3
   explanation: Insert 'a' and 't', and replace 'n' with 'r'.

27. **The length of the longest increasing subsequence of 10, 9, 2, 5, 3, 7, 101, 18 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 6  
   (d) 4

   answer: d — 4
   explanation: For example 2, 3, 7, 18 (or 2, 5, 7, 101).

28. **Matrices A (10x20), B (20x30), C (30x40) are multiplied. The minimum number of scalar multiplications is** *[nipu bhai mcq clouditorg exam]*  
   (a) 24000  
   (b) 18000  
   (c) 20000  
   (d) 32000

   answer: b — 18000
   explanation: (AB)C costs 6000 + 12000 = 18000; A(BC) costs 24000 + 8000 = 32000.

29. **A problem has both optimal substructure and overlapping sub-problems. Which technique is most appropriate?** *[nipu bhai mcq clouditorg exam]*  
   (a) Divide and conquer  
   (b) Brute force  
   (c) Randomised algorithm  
   (d) Dynamic programming

   answer: d — Dynamic programming
   explanation: Overlapping sub-problems let DP store and reuse results; optimal substructure lets them be combined.

30. **You have coins of denominations 1, 3 and 4. A greedy algorithm always picks the largest coin that is not greater than the remaining sum. For which sum does the greedy algorithm give an optimal answer?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 6  
   (c) 14  
   (d) 100

   answer: d — 100
   explanation: 100 = 25 coins of 4, which is optimal. For 6, greedy uses 4+1+1 (3 coins) but 3+3 needs 2. For 10, greedy uses 4+4+1+1 (4 coins) but 4+3+3 needs 3. For 14, greedy uses 4+4+4+1+1 (5 coins) but 4+4+3+3 needs 4.

31. **Dijkstra's algorithm is a prime example of** *[nipu bhai mcq clouditorg exam]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Branch and bound  
   (d) Greedy algorithm

   answer: d — Greedy algorithm
   explanation: At each step Dijkstra's algorithm picks the unvisited vertex with the smallest known distance and never reconsiders that choice. Making the locally best choice at each stage is the greedy approach.

32. **What is the time complexity of Huffman Coding?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(N)  
   (b) O(NlogN)  
   (c) O(N(logN)^2)  
   (d) O(N^2)

   answer: b — O(NlogN)
   explanation: Huffman coding uses a priority queue, leading to a complexity of O(N log N).

33. **Which algorithmic approach does the Floyd-Warshall algorithm use to find the all-pairs shortest path?** *[nipu bhai mcq clouditorg exam]*  
   (a) Greedy Method  
   (b) Divide and Conquer  
   (c) Dynamic Programming  
   (d) Backtracking

   answer: c — Dynamic Programming
   explanation: The Floyd-Warshall algorithm breaks the problem down into smaller subproblems and stores their results (tabulation), which is the core principle of Dynamic Programming.

34. **Which technique stores solutions of overlapping subproblems?** *[nipu bhai mcq clouditorg exam]*  
   (a) Greedy  
   (b) Backtracking  
   (c) Dynamic Programming  
   (d) Divide and Conquer

   answer: c — Dynamic Programming
   explanation: Dynamic Programming uses memoization/tabulation.

35. **What is the main idea of Dynamic Programming?** *[nipu bhai mcq clouditorg exam]*  
   (a) Divide problem into unrelated subproblems  
   (b) Solve problems using recursion only  
   (c) Solve overlapping subproblems and store results  
   (d) Use greedy choice at every step

   answer: c — Solve overlapping subproblems and store results
   explanation: DP stores solved overlapping subproblems to avoid recomputation.

36. **Which of the following is a greedy algorithm?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Floyd-Warshall algorithm  
   (b) Merge sort  
   (c) Bellman-Ford algorithm  
   (d) Kruskal's algorithm

   answer: d — Kruskal's algorithm  
   explanation: Kruskal's algorithm repeatedly picks the smallest-weight edge that does not form a cycle.

37. **The length of the longest common subsequence of ABCDGH and AEDFHR is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 4  
   (b) 5  
   (c) 2  
   (d) 3

   answer: d — 3  
   explanation: The LCS is ADH, of length 3.

38. **0/1 knapsack: weights {2,3,4,5}, values {3,4,5,6} and capacity 5. The maximum value is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 8  
   (b) 6  
   (c) 9  
   (d) 7

   answer: d — 7  
   explanation: Taking items of weight 2 and 3 gives 3 + 4 = 7, better than the single item of weight 5 (value 6).

39. **Huffman coding is applied to frequencies 3, 5, 7, 9, 12. The total weighted code length (sum of frequency x code length) is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 76  
   (b) 80  
   (c) 72  
   (d) 84

   answer: b — 80  
   explanation: Merge costs: 3+5 = 8, 7+8 = 15, 9+12 = 21, 15+21 = 36; the total is 8 + 15 + 21 + 36 = 80.

## Algorithm Design Paradigms (29)

1. **An algorithm in which we divide the problem into subproblems and then we combine the subsolutions to form a solution to is known as ____________** *[nipu bhai mcq 142]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Greedy Algorithm  
   (d) None of the mentioned

   answer: b — Divide and Conquer
   explanation: Divide and conquer splits a problem into sub-problems, solves them and combines the sub-solutions.

2. **An algorithm which tries all the possibilities until a satisfactory result is found and is generally time consuming ________** *[nipu bhai mcq 143]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Dynamic programming algorithms  
   (d) None of the mentioned

   answer: a — Brute Force
   explanation: Brute force tries every possibility until it finds a solution, which is usually slow.

3. **For a recursive algorithm ________** *[nipu bhai mcq 143]*  
   (a) a base case is necessary and is solved without recursion.  
   (b) a base case is not necessary  
   (c) doesnot solve a base case directly  
   (d) none of the mentioned

   answer: a — a base case is necessary and is solved without recursion.
   explanation: Recursion must stop somewhere, so a base case that is solved directly (without recursion) is necessary.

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

   answer: d
   explanation: Merge sort is divide and conquer (3), Huffman coding is greedy (2), optimal polygon triangulation is dynamic programming (1) and subset sum uses backtracking (4).

5. **Merge sort uses** *[nipu bhai mcq 157]*  
   (a) Divide and conquer strategy  
   (b) Backtracking approach  
   (c) Heuristic search  
   (d) Greedy approach

   answer: a — Divide and conquer strategy
   explanation: Merge sort divides the array into halves, sorts each half and merges them — divide and conquer.

6. **What is the main idea behind the Divide and Conquer approach?** *[nipu bhai mcq 159]*  
   (a) Iteratively solving a problem.  
   (b) Dividing a problem into smaller subproblems, solving them independently, and combining the solutions.  
   (c) Using a greedy approach to find the optimal solution.  
   (d) Sorting elements in ascending order.

   answer: b — Dividing a problem into smaller subproblems, solving them independently, and combining the solutions.
   explanation: Divide and conquer breaks a problem into smaller sub-problems, solves each one, and combines their answers.

7. **Which problem is NOT typically solved using Divide and Conquer?** *[nipu bhai mcq 160]*  
   (a) Quick Sort  
   (b) Linear Search  
   (c) Merge Sort  
   (d) Binary Search

   answer: b — Linear Search
   explanation: Linear search simply checks the elements one by one; it does not divide the problem.

8. **Divide and Conquer algorithms generally have which time complexity?** *[nipu bhai mcq 160]*  
   (a) O(n²)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(n!)

   answer: c — O(n log n)
   explanation: Typical divide and conquer algorithms such as merge sort split into halves and do linear work per level, giving O(n log n).

9. **What is a common disadvantage of Divide and Conquer algorithms?** *[nipu bhai mcq 160]*  
   (a) Simple implementation  
   (b) High memory usage for recursion  
   (c) Always unstable  
   (d) Cannot sort arrays

   answer: b — High memory usage for recursion
   explanation: Recursive calls use stack space and sometimes extra arrays, so memory use can be high.

10. **Algorithm design technique used in quick sort algorithm is** *[nipu bhai mcq 169]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Divide and conquer  
   (d) Greedy method

   answer: c — Divide and conquer
   explanation: Quick sort divides the array around a pivot and solves the parts recursively — divide and conquer.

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

   answer: b
   explanation: All pairs shortest path uses dynamic programming (3), quick sort is divide and conquer (4), MST uses greedy (1), and connected components use DFS (2).

12. **Which of the following is NOT based on Divide and Conquer?** *[nipu bhai mcq 175]*  
   (a) Binary Search  
   (b) Strassen's Matrix Multiplication  
   (c) Euclidean Algorithm for GCD  
   (d) Dijkstra's Algorithm

   answer: d — Dijkstra's Algorithm
   explanation: Dijkstra's algorithm is a greedy algorithm; binary search, Strassen's method and (in its recursive form) Euclid's GCD reduce the problem into smaller parts.

13. **Strassen's Matrix Multiplication algorithm improves over classical matrix multiplication by:** *[nipu bhai mcq 175]*  
   (a) Using Greedy strategy  
   (b) Reducing number of recursive multiplications  
   (c) Avoiding recursion  
   (d) Using hashing

   answer: b — Reducing number of recursive multiplications
   explanation: Strassen's method multiplies 2×2 blocks with 7 recursive multiplications instead of 8, giving O(n^2.81) instead of O(n³).

14. **Which property makes a problem suitable for Divide and Conquer?** *[nipu bhai mcq 176]*  
   (a) Overlapping subproblems  
   (b) Subproblems can be solved independently  
   (c) Uses heuristic  
   (d) Always optimal solution

   answer: b — Subproblems can be solved independently
   explanation: Divide and conquer works when the sub-problems do not overlap and can be solved independently; overlapping sub-problems call for dynamic programming.

15. **Branch and Bound is mainly used for solving:** *[nipu bhai mcq 178]*  
   (a) Sorting problems  
   (b) Optimization problems  
   (c) String matching problems  
   (d) Graph traversal problems

   answer: b — Optimization problems
   explanation: Branch and bound searches for the best (minimum or maximum) solution and cuts off branches whose bound cannot beat the best found so far.

16. **Which of the following is typically solved using Branch and Bound?** *[nipu bhai mcq 178]*  
   (a) TSP (Travelling Salesman Problem)  
   (b) Minimum Spanning Tree  
   (c) Fibonacci Series  
   (d) DFS Traversal

   answer: a — TSP (Travelling Salesman Problem)
   explanation: TSP is an optimisation problem with a huge search space, which branch and bound prunes using cost bounds.

17. **What is the objective of tower of hanoi puzzle?** *[nipu bhai mcq 179]*  
   (a) To move all disks to some other rod by following rules  
   (b) To divide the disks equally among the three rods by following rules  
   (c) To move all disks to some other rod in random order  
   (d) To divide the disks equally among three rods in random order

   answer: a — To move all disks to some other rod by following rules
   explanation: The goal is to move the whole stack of disks to another rod, moving one disk at a time and never putting a larger disk on a smaller one.

18. **Which Divide and Conquer algorithm is used to multiply large numbers faster than O(n$^2$)?** *[nipu bhai mcq 179]*  
   (a) Rabin-Karp  
   (b) Karatsuba Algorithm  
   (c) Bellman-Ford  
   (d) Prim's Algorithm

   answer: b — Karatsuba Algorithm
   explanation: Karatsuba's algorithm multiplies two n-digit numbers with 3 half-size multiplications instead of 4, giving about O(n^1.585).

19. **Which algorithm uses divide and conquer?** *[nipu bhai mcq clouditorg exam]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

   answer: c — Merge sort
   explanation: Merge sort splits the list, sorts the parts and merges.

20. **The number of distinct solutions of the 6-Queens problem is** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 2  
   (c) 4  
   (d) 92

   answer: c — 4
   explanation: The numbers of solutions for n = 4, 5, 6, 8 are 2, 10, 4, 92.

21. **Match algorithms with techniques: Prim, Floyd-Warshall, Mergesort, Hamiltonian circuit** *[nipu bhai mcq clouditorg exam]*  
   (a) P-ii, Q-iii, R-iv, S-i  
   (b) P-iii, Q-ii, R-i, S-iv  
   (c) P-i, Q-ii, R-iii, S-iv  
   (d) P-iii, Q-iv, R-i, S-ii

   answer: a — P-ii, Q-iii, R-iv, S-i
   explanation: Prim is Greedy, Floyd-Warshall is Dynamic Programming, Mergesort is Divide and Conquer, Hamiltonian is Backtracking.

22. **The word ____________comes from the name of a Persian mathematician Abu Ja'far Mohammed ibn-i Musa al Khowarizmi.** *[nipu bhai mcq 142]*  
   (a) Flowchart  
   (b) Flow  
   (c) Algorithm  
   (d) Syntax

   answer: c — Algorithm
   explanation: The word "algorithm" comes from the name of the Persian mathematician al-Khwarizmi.

23. **An Algorithm is ____________** *[nipu bhai mcq 142]*  
   (a) A procedure for solving a problem  
   (b) A problem  
   (c) A real life mathematical problem  
   (d) None of the mentioned

   answer: a — A procedure for solving a problem
   explanation: An algorithm is a finite, step-by-step procedure for solving a problem.

24. **Which category does the Euclidean Algorithm for GCD fall under?** *[nipu bhai mcq 177]*  
   (a) Graph Algorithm  
   (b) Mathematical Algorithm  
   (c) Greedy Algorithm  
   (d) Divide and Conquer

   answer: b — Mathematical Algorithm
   explanation: Euclid's algorithm finds the GCD with the rule gcd(a, b) = gcd(b, a mod b), a number-theory (mathematical) algorithm.

25. **Which of the following is a characteristic of an efficient algorithm?** *[nipu bhai mcq 178]*  
   (a) Uses minimal CPU time  
   (b) Uses minimal memory  
   (c) Is easy to implement  
   (d) All of the above

   answer: d — All of the above
   explanation: An efficient algorithm uses little time and memory and should also be practical to implement.

26. **What is the primary purpose of pseudo code?** *[nipu bhai mcq 178]*  
   (a) To document algorithms in natural language  
   (b) To compile and execute algorithms  
   (c) To debug code  
   (d) To optimize algorithms

   answer: a — To document algorithms in natural language
   explanation: Pseudo code describes an algorithm's steps in plain, language-like form so people can read it; it is not compiled or run.

27. **Euclid's algorithm is used for finding ______** *[nipu bhai mcq 179]*  
   (a) GCD of two numbers  
   (b) GCD of more than three numbers  
   (c) LCM of two numbers  
   (d) LCM of more than two numbers

   answer: a — GCD of two numbers
   explanation: Euclid's algorithm computes the greatest common divisor of two numbers by repeated division (gcd(a, b) = gcd(b, a mod b)).

28. **Which of the following counts the number of integers between 1 and N, which are relatively prime to N?** *[nipu bhai mcq 179]*  
   (a) Euler's totient function  
   (b) Catalan numbers  
   (c) Factorial of a number  
   (d) Fibonacci series

   answer: a — Euler's totient function
   explanation: Euler's totient function φ(N) counts the integers from 1 to N that are coprime to N.

29. **Which of the following algorithms uses divide and conquer?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

   answer: c — Merge sort  
   explanation: Merge sort splits the list, sorts the parts and merges them.

## Searching Algorithms (15)

1. **Where is linear searching used?** *[nipu bhai mcq 150]*  
   (a) Used all the time  
   (b) When the list has only a few elements  
   (c) When performing a single search in an unordered list  
   (d) When the list has only a few elements and when performing a single search in an unordered list

   answer: d — When the list has only a few elements and when performing a single search in an unordered list
   explanation: Linear search suits a short list, or a single search in an unsorted list where sorting first would cost more.

2. **The recurrence relation that arises in relation with the complexity of binary search is** *[nipu bhai mcq 151]*  
   (a) T(n) = T(n/2)+k, where k is a constant  
   (b) T(n) = 2T(n/2)+k, where k is a constant  
   (c) T(n) = T(n/2) + log(n)  
   (d) T(n) = T(n/2) + n

   answer: a — T(n) = T(n/2)+k, where k is a constant
   explanation: Binary search does a constant amount of work and then searches one half: T(n) = T(n/2) + k.

3. **Which of the following searching algorithm is fastest?** *[nipu bhai mcq 154]*  
   (a) binary search  
   (b) linear search  
   (c) jump search  
   (d) all are equally fast

   answer: a — binary search
   explanation: Binary search is O(log n), faster than jump search O(√n) and linear search O(n).

4. **Which of the following is the average number of key comparisons done by sequential search in the successful case?** *[nipu bhai mcq 155]*  
   (a) $\frac{(n+1)}{2}$  
   (b) $\frac{n}{2}$  
   (c) (n + 1)  
   (d) 2n

   answer: a — $\frac{(n+1)}{2}$
   explanation: The target is equally likely at positions 1…n, so the average number of comparisons is (1 + 2 + … + n)/n = (n + 1)/2.

5. **The average successful search time taken by balanced binary search on a sorted array of 10 items is** *[nipu bhai mcq 159]*  
   (a) 2.6  
   (b) 2.7  
   (c) 2.8  
   (d) 2.9

   answer: d — 2.9
   explanation: In a balanced search tree of 10 items: 1 item at 1 comparison, 2 at 2, 4 at 3, 3 at 4. (1 + 4 + 12 + 12)/10 = 2.9.

6. **The searching technique in which there are no unnecessary comparisons is called.** *[nipu bhai mcq 159]*  
   (a) Binary searching  
   (b) Sequential searching  
   (c) Hashing  
   (d) None of these

   answer: c — Hashing
   explanation: Hashing computes the position of a key directly from the key, so ideally no extra comparisons are made.

7. **The average number of key comparisons required for a successful search for sequential search on n items is** *[nipu bhai mcq 169]*  
   (a) $\frac{n}{2}$  
   (b) $\frac{n-1}{2}$  
   (c) $\frac{n+1}{2}$  
   (d) None of these

   answer: c — $\frac{n+1}{2}$
   explanation: The target is equally likely at positions 1…n, so the average number of comparisons is (1 + 2 + … + n)/n = (n + 1)/2.

8. **For a linear search in an unsorted array of n elements, what is the average case time complexity?** *[nipu bhai mcq 174]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n^2)

   answer: b — O(n)
   explanation: On average linear search checks about n/2 elements, which is O(n).

9. **Time complexity of binary search is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(1)

   answer: b — O(log n)
   explanation: The search range is halved each step.

10. **What is the maximum number of comparisons binary search makes on a sorted array of 4096 elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) 11  
   (b) 4096  
   (c) 12  
   (d) 13

   answer: d — 13
   explanation: floor(log₂ 4096) + 1 = 13.

11. **The average successful search time taken by binary search on a sorted array of 14 items (balanced search tree, comparisons per level) is approximately** *[nipu bhai mcq clouditorg exam]*  
   (a) 3.6  
   (b) 3.0  
   (c) 3.21  
   (d) 3.4

   answer: c — 3.21
   explanation: The levels hold 1, 2, 4, 7 nodes: (1x1 + 2x2 + 4x3 + 7x4)/14 = 45/14 ≈ 3.21.

12. **Which is the average number of key comparisons done by sequential search in the successful case for n = 99 items?** *[nipu bhai mcq clouditorg exam]*  
   (a) 49  
   (b) 99  
   (c) 100  
   (d) 50

   answer: d — 50
   explanation: The average is (n+1)/2 = (99+1)/2 = 50.

13. **Which search works efficiently on sorted linked list?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Search  
   (b) Linear Search  
   (c) Jump Search  
   (d) Hash Search

   answer: b — Linear Search
   explanation: Binary search is inefficient due to no random access; linear search is practical.

14. **The Worst case occur in linear search algorithm when ______** *[nipu bhai mcq 727]*  
   (a) Item is somewhere in the middle of the array  
   (b) Item is not in the array at all  
   (c) Item is the last element in the array  
   (d) Item is the last element in the array or is not there at all

   answer: d — Item is the last element in the array or is not there at all  
   explanation: The Worst case occur in linear search algorithm when Item is the last element in the array or is not there at all.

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
   explanation: Sequential Search takes O(N) time complexity for doing the search operation. For branch and bound search Dynamic programming principle can be used to discard redundant partial paths. In Exponential Search, we repeatedly double the index until either i is greater than or equal to the length of the array or the value at index i is greater than or equal to the target value x. Binary Search takes O(LogN) time complexity for doing the search operation. So, option (B) is correct.

## NP-Completeness & Computability (6)

1. **A problem in NP is NP-complete if** *[nipu bhai mcq 164]*  
   (a) It can be reduced to the 3-SAT problem in polynomial time.  
   (b) The 3-SAT problem can be reduced to it in polynomial time.  
   (c) It can be reduced to any other problem in NP in polynomial time.  
   (d) Some problem in NP can be reduced to it in polynomial time.

   answer: b — The 3-SAT problem can be reduced to it in polynomial time.
   explanation: A problem in NP is NP-complete if a known NP-complete problem such as 3-SAT reduces to it in polynomial time.

2. **For problems X and Y, Y is NP-complete and X reduces to Y in polynomial time. Which of the following is TRUE?** *[nipu bhai mcq 165]*  
   (a) If X can be solved in polynomial time, then so can Y  
   (b) X is NP-complete  
   (c) X is NP-hard  
   (d) X is in NP, but not necessarily NP-complete

   answer: d — X is in NP, but not necessarily NP-complete
   explanation: X reducing to Y (which is in NP) only shows that X is in NP; it does not make X NP-hard or NP-complete.

3. **Let $\pi_A$ be a problem that belongs to the class NP. Then which one of the following is TRUE?** *[nipu bhai mcq 165]*  
   (a) There is no polynomial time algorithm for A  
   (b) If A can be solved deterministically in polynomial time, then P = NP  
   (c) If A NP-hard, then it is NP-complete  
   (d) may be undecidable

   answer: c — If A NP-hard, then it is NP-complete
   explanation: NP-complete means in NP and NP-hard; since A is already in NP, being NP-hard makes it NP-complete.

4. **Which of the following problems can be solved in polynomial time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Deciding whether a graph is 2-colourable  
   (b) Deciding whether a graph is 3-colourable  
   (c) Hamiltonian cycle  
   (d) 3-SAT

   answer: a — Deciding whether a graph is 2-colourable
   explanation: 2-colourability is bipartiteness, checkable with BFS in O(V + E); the others are NP-complete.

5. **If problem A is polynomial-time reducible to problem B and B is in P, then** *[nipu bhai mcq clouditorg exam]*  
   (a) A is NP-complete  
   (b) A is in P  
   (c) A is undecidable  
   (d) B is NP-hard

   answer: b — A is in P
   explanation: Solve A by reducing it to B and calling B's polynomial algorithm.

6. **Which of the following is true about NP-Complete and NP-Hard problems.** *[nipu bhai mcq 735]*  
   (a) If we want to prove that a problem X is NP-Hard, we take a known NP-Hard problem Y and reduce Y to X  
   (b) The first problem that was proved as NP-complete was the circuit satisfiability problem.  
   (c) NP-complete is a subset of NP Hard  
   (d) All of the above

   answer: d — All of the above  
   explanation: 23. Consider the following statements about sorting algorithms: 1. Merge Sort has O(n log n) worst-case time complexity. 2. Standard Quick Sort can have O(n²) worst-case time complexity.

## String Matching & Computational Geometry (4)

1. **Which of the following is NOT a string matching algorithm?** *[nipu bhai mcq 178]*  
   (a) Rabin-Karp  
   (b) Knuth-Morris-Pratt (KMP)  
   (c) Boyer-Moore  
   (d) Kruskal's Algorithm

   answer: d — Kruskal's Algorithm
   explanation: Kruskal's algorithm finds a minimum spanning tree; Rabin-Karp, KMP and Boyer-Moore are string matching algorithms.

2. **Rabin-Karp algorithm uses which technique for matching?** *[nipu bhai mcq 178]*  
   (a) Dynamic Programming  
   (b) Hashing  
   (c) Divide and Conquer  
   (d) Greedy

   answer: b — Hashing
   explanation: Rabin-Karp compares a rolling hash of the pattern with hashes of text windows, and checks characters only when the hashes match.

3. **Which of the following is solved using computational geometry algorithms?** *[nipu bhai mcq 178]*  
   (a) Convex Hull Problem  
   (b) Longest Common Subsequence  
   (c) Matrix Chain Multiplication  
   (d) Dijkstra's Algorithm

   answer: a — Convex Hull Problem
   explanation: Convex hull is a classic computational geometry problem; the others are DP or graph problems.

4. **The time complexity of Graham's Scan for Convex Hull is:** *[nipu bhai mcq 178]*  
   (a) O(n$^2$)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(log n)

   answer: b — O(n log n)
   explanation: Graham's scan first sorts the points by angle in O(n log n), then builds the hull in O(n).

## Parallel Algorithms & Speedup (3)

1. **Which of the following problems is often solved using parallel algorithms?** *[nipu bhai mcq 178]*  
   (a) Matrix Multiplication  
   (b) Fibonacci Series  
   (c) Linear Search  
   (d) Bubble Sort

   answer: a — Matrix Multiplication
   explanation: Matrix multiplication splits naturally into independent parts that many processors can compute at the same time.

2. **Speedup in parallel algorithms is defined as:** *[nipu bhai mcq 178]*  
   (a) Ratio of parallel time / sequential time  
   (b) Ratio of sequential time / parallel time  
   (c) Parallel time × Sequential time  
   (d) Parallel time – Sequential time

   answer: b — Ratio of sequential time / parallel time
   explanation: Speedup = sequential time ÷ parallel time; it shows how many times faster the parallel version is.

3. **Amdahl's Law is related to:** *[nipu bhai mcq 179]*  
   (a) Maximum flow problem  
   (b) Limit of speedup in parallel computing  
   (c) String matching  
   (d) Sorting

   answer: b — Limit of speedup in parallel computing
   explanation: Amdahl's law says the serial part of a program limits the maximum speedup possible with parallel processors.
