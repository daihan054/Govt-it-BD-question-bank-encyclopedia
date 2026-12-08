<!-- TOC START -->
**Table of Contents** — 9 subtopics · 310 questions

- [Sorting Algorithms (78)](#sorting-algorithms-78)
  - [Sorting Algorithms (77)](#sorting-algorithms-77)
    - [Previous Year Questions (22)](#previous-year-questions-22)
    - [Practice Questions (55)](#practice-questions-55)
  - [Off-topic / Misplaced (Data Compression) (1)](#off-topic--misplaced-data-compression-1)
    - [Previous Year Questions (1)](#previous-year-questions-1)
- [Graph Algorithms (62)](#graph-algorithms-62)
  - [Previous Year Questions (17)](#previous-year-questions-17)
  - [Practice Questions (45)](#practice-questions-45)
- [Complexity & Analysis (43)](#complexity--analysis-43)
  - [Previous Year Questions (5)](#previous-year-questions-5)
  - [Practice Questions (38)](#practice-questions-38)
- [Dynamic Programming & Greedy (43)](#dynamic-programming--greedy-43)
  - [Previous Year Questions (7)](#previous-year-questions-7)
  - [Practice Questions (36)](#practice-questions-36)
- [Algorithm Design Paradigms (37)](#algorithm-design-paradigms-37)
  - [Algorithm Design Paradigms (26)](#algorithm-design-paradigms-26)
    - [Previous Year Questions (5)](#previous-year-questions-5-1)
    - [Practice Questions (21)](#practice-questions-21)
  - [Algorithm Fundamentals & Definition (11)](#algorithm-fundamentals--definition-11)
    - [Previous Year Questions (4)](#previous-year-questions-4)
    - [Practice Questions (7)](#practice-questions-7)
- [Searching Algorithms (34)](#searching-algorithms-34)
  - [Previous Year Questions (21)](#previous-year-questions-21)
  - [Practice Questions (13)](#practice-questions-13)
- [NP-Completeness & Computability (6)](#np-completeness--computability-6)
  - [Previous Year Questions (1)](#previous-year-questions-1-1)
  - [Practice Questions (5)](#practice-questions-5)
- [String Matching & Computational Geometry (4)](#string-matching--computational-geometry-4)
  - [Practice Questions (4)](#practice-questions-4)
- [Parallel Algorithms & Speedup (3)](#parallel-algorithms--speedup-3)
  - [Practice Questions (3)](#practice-questions-3)

<!-- TOC END -->

---

## Sorting Algorithms (78)

### Sorting Algorithms (77)

#### Previous Year Questions (22)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are its average-case and worst-case time complexities?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154], [nipu bhai mcq clouditorg exam]*  
   (a) O(n log n), O(n)  
   (b) O(n log n), O(n²)  
   (c) O(n log n), O(n³)  
   (d) O(nlogn), O(2n)

2. **Which of the following correctly describes the Bubble Sort algorithm?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154], [nipu bhai mcq clouditorg exam]*  
   (a) It repeatedly selects the smallest element and swaps it with the first unsorted element.  
   (b) It divides the list into halves recursively and merges sorted halves  
   (c) It repeatedly compares adjacent elements and swaps them if out of order.  
   (d) It inserts each element into its correct position in the sorted part of the array.

3. **How many swaps are required in bubble sort when N elements are sorted in reverse order?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154]*  
   (a) N(N-1)/2  
   (b) N²/2  
   (c) N(N-1)  
   (d) N

4. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam]*  
   (a) Insertion sort  
   (b) Quick sort  
   (c) Heap sort  
   (d) Merge sort

5. **What is the complexity of Merge sort?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) O(n^2 \log n)  
   (b) O(n \log n)  
   (c) O(n^2)  
   (d) O(n)

6. **Which of the following sorting algorithms is a divide and conquer algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*  
   a) merge sort  
   b) Bubble sort  
   c) Insertion sort  
   d) Counting sort

7. **Which of the following sort algorithms has execution time that is least dependent on initial ordering of the input?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Merge Sort  
   (b) Insertion Sort  
   (c) Selection Sort  
   (d) Quick Sort

8. **If we have a very small amount of additional memory, but a large number of items to sort, which of the following sorting algorithm should we use?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*  
   (ক) Merge sort  
   (খ) Heap sort  
   (গ) Bubble sort  
   (ঘ) Bogo sort

9. **Which is correct characteristic of Selection Sort?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Time complexity O(n)  
   b) Not Comparison-based sorting algorithm  
   c) Time complexity O(n²)  
   d) It is not in place sort

10. **Which is correct for Merge sort–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Time complexity, O(n²)  
   b) Time complexity, O (n log n)  
   c) Time complexity, O (log n)  
   d) Not stable sort

11. **Which of the following is not an in-place algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Insertion sort  
   b. Selection sort  
   c. Merge sort  
   d. Heap sort

12. **An inversion in an array A[] is a pair (A[i], A[j]) such that A[i]>A[j] and i<j. An array will have maximum number of inversions if it is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Sorted in increasing order  
   b. Sorted in decreasing order  
   c. Sorted in alternate fashion  
   d. Both A and B

13. **Given a sequence, S= {1, 2, 3, 8, 15, 10}; which of the following algorithms will be the fastest to sort this sequence in ascending order?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*  
    a) Bubble sort  
    b) Merge sort  
    c) Quick sort  
    d) Heap sort

14. **কোন Algorithm টি দ্রুত sorting করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 124], [BPSC Assistant Programmer 2020 nipu bhai mcq 155]*  
   A) Bubble sort  
   B) Selection sort  
   C) Quick sort  
   D) Insertion sort

15. **Which of the following is not a stable sorting algorithm in its typical implementation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
   A) Selection Sort  
   B) Quick Sort  
   C) Marge sort  
   D) Insertion Sort

16. **You have to sort 1GB of data with only 100MB of available main memory. Which sorting technique will be more appropriate?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
   A) Heap sort  
   B) Insertion sort  
   C) Quick sort  
   D) Marge sort

17. **Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the worst-case complexity of sorting n numbers using randomized quicksort?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
   A) \text{O(n)}  
   B) \text{O(n}^2)  
   C) \text{O (n log n)}  
   D) \text{O(n!)}

18. **The complexity of Bubble sort algorithm is-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

19. **Bubble sort algorithm sorts n data items using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) O(n^2) Comparisons  
   B) O(n) Comparisons  
   C) O(n \log n) Comparisons  
   D) O(n) Comparisons

20. **Quicksort can be categorized as:** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) Brute force technique  
   B) Divide and conquer  
   C) Greedy algorithm  
   D) Dynamic programming

21. **The complexity of Bubble sort algorithm is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) O(n)  
   B) O(\text{long } n)  
   C) O(n^2)  
   D) O(n \log n)

22. **Which is the slowest algorithm?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
   A) Bubble Sort  
   B) Quick sort  
   C) Heap sort  
   D) None

#### Practice Questions (55)

1. **The binary tree sort implemented using a self–balancing binary search tree takes ____ time is worst case.** *[nipu bhai mcq 132]*  
   (a) O(nlogn)  
   (b) O(n)  
   (c) O(n²)  
   (d) O(logn)

2. **Sorting is useful for** *[nipu bhai mcq 151]*  
   (a) Report generation  
   (b) Minimizing the storage needed and responding to queries easily  
   (c) Making searching easier and efficient  
   (d) Both a and c

3. **Which of the following sorting algorithms is the fastest for sorting small arrays?** *[nipu bhai mcq 154]*  
   (a) Quick sort  
   (b) Shell sort  
   (c) Insertion sort  
   (d) Heap sort

4. **Which of the following sorting algorithm does not use recursion?** *[nipu bhai mcq 154]*  
   (a) bottom up merge sort  
   (b) merge sort  
   (c) heap sort  
   (d) quick sort

5. **Which of the following sorting algorithms is the fastest?** *[nipu bhai mcq 154]*  
   (a) Merge sort  
   (b) Shell sort  
   (c) Insertion sort  
   (d) Quick sort

6. **For merging two sorted lists of sizes m and n into a sorted list of size m+ n. Find out the time complexity of this merging process.** *[nipu bhai mcq 155]*  
   (a) O(m)  
   (b) O(n)  
   (c) O(m + n)  
   (d) O(log(m) + log(n))

7. **A machine needs a minimum of 100 sec to sort 1000 names by quick sort. The minimum time needed to sort 100 names will be approximately** *[nipu bhai mcq 155], [nipu bhai mcq 170]*  
   (a) 50.2 sec  
   (b) 6.7 sec  
   (c) 72.7 sec  
   (d) 11.2 sec

8. **A machine took 200 sec to sort 200 names, using bubble sort. In 800 sec, it can approximately sort.** *[nipu bhai mcq 155]*  
   (a) 400 names  
   (b) 800 names  
   (c) 750 names  
   (d) 900 names

9. **Which sort will operate in quadratic time relative to the number of elements in the array (on the average)?** *[nipu bhai mcq 155]*  
   (a) Quick sort  
   (b) Bubble sort  
   (c) Heap sort  
   (d) Merge sort

10. **If one uses straight two-way merge sort algorithm to sort the following elements in ascending order: 20, 47, 15,8,9,4, 40, 30, 12, 17 Then the order of these elements after the 2nd pass of the algorithm is** *[nipu bhai mcq 156]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

11. **The way a card game player arranges his cards as he picks them up one by one, is an example of** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Merge sort

12. **You want to check whether a given set of items is sorted. Which of the following sorting methods will be the most efficient if it is already is sorted order?** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Merge sort

13. **Which of the following sorting methods will be the best if number of swapping done, is the only measure of efficiency?** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Quick sort

14. **You are asked to sort 15 randomly generated numbers. You should prefer** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Heap sort

15. **As part of the maintenance work, you are entrusted with the work of rearranging the library books in a shelf in proper order, at the end of each day. The ideal choice will be** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Insertion sort  
   (c) Selection sort  
   (d) Heap sort

16. **Which of the following algorithms exhibits the unnatural behaviour that, minimum number of comparisons are needed if the list to be sorted is in the reverse order and maximum number of comparisons are needed if they are already in sorted order?** *[nipu bhai mcq 156]*  
   (a) Heap sort  
   (b) Radix sort  
   (c) Binary insertion sort  
   (d) There can't be any such sorting method

17. **Which of the following algorithm design technique is used in the quick sort algorithm?** *[nipu bhai mcq 156]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Divide and conquer  
   (d) Greedy method

18. **Which of the following also called "diminishing increment sort"?** *[nipu bhai mcq 157]*  
   (a) Quick sort  
   (b) Heap sort  
   (c) Merge sort  
   (d) Shell sort

19. **Which of the following is useful in increment quick sort?** *[nipu bhai mcq 157]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

20. **Following algorithm (s) can be used to sort n integers in the range [1... n³] in O(n) time?** *[nipu bhai mcq 157]*  
   (a) Heap sort  
   (b) Quick sort  
   (c) Merge sort  
   (d) Radix sort

21. **For merging two sorted lists of sizes m and n into a sorted list of size m + n, we required comparisons of** *[nipu bhai mcq 157]*  
   (a) O(m)  
   (b) O(n)  
   (c) O(m+ n)  
   (d) O(log m + log n)

22. **Quicksort is run on two inputs shown below to sort in ascending order:** *[nipu bhai mcq 158]*  
   (i) 1, 2, 3... n

   (ii) n, n – 1, n – 2, n,

   Let C₁, and C₂, be the number of comparisons made for the inputs (i) and (ii) respectively. Then,

   (a) C₁< C₂  
   (b) C₁> C₂  
   (c) C₁= C₂  
   (d) We cannot say anything for arbitrary n

23. **A sorting technique is called stable if** *[nipu bhai mcq 158]*  
   (a) It takes O(nlogn) time  
   (b) It maintains the relative order of occurrence of non-distinct elements  
   (c) It uses divide and conquer paradigm  
   (d) It takes O(n) space

24. **If one uses straight two-way merge sort algorithm to sort the following elements ascending order: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17 Then the order of these elements after sect pass of the algorithm is** *[nipu bhai mcq 158]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

25. **The number of swap's needed to sort numbers 8,22,7,9,31, 5, 13 in ascending order using bubble sort is** *[nipu bhai mcq 158]*  
   (a) 11  
   (b) 12  
   (c) 13  
   (d) 10

26. **Given two sorted list of size 'm' and 'n' respective. The number of comparisons needed in the worst case by the merge sort algorithm will be** *[nipu bhai mcq 158]*  
   (a) m × n  
   (b) maximum of m, n  
   (c) minimum of m, n  
   (d) m + n – 1

27. **Quick Sort relies on which key element to partition an array into smaller and larger subsets?** *[nipu bhai mcq 159]*  
   (a) Median  
   (b) Midpoint  
   (c) Pivot  
   (d) Minimum element

28. **one uses straight two-way merge sort algorithm to sort the following elements in ascending order: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17 Then the order of these elements after second pass of the algorithm is** *[nipu bhai mcq 171]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

29. **Consider the following sorting algorithms: 1. Quicksort, 2. Heapsort, 3. Mergesort Which of them perform in least time in the worst case?** *[nipu bhai mcq 171]*  
   (a) 1 and 2 only  
   (b) 2 and 3 only  
   (c) 3 only  
   (d) 1, 2 and 3

30. **What is the advantage of counting sort over quick sort?** *[nipu bhai mcq 174]*  
   (a) counting sort has lesser time complexity when range is comparable to number of input elements  
   (b) counting sort has lesser space complexity  
   (c) counting sort is not a comparison based sorting technique  
   (d) it has no advantage

31. **Which of the following sorting algorithms is closely related to shell sort?** *[nipu bhai mcq 174]*  
   (a) Selection sort  
   (b) Merge sort  
   (c) Insertion sort  
   (d) Bucket sort

32. **Which of the following is not true about comparison-based sorting algorithms?** *[nipu bhai mcq 174]*  
   (a) The minimum possible time complexity of a comparison-based sorting algorithm is O(n(log(n)) for a random input array  
   (b) Any comparison based sorting algorithm can be made stable by using position as a criteria when two elements are compared  
   (c) Counting Sort is not a comparison based sorting algorithm  
   (d) Heap Sort is not a comparison based sorting algorithm.

33. **The worst-case time complexity of Quick Sort occurs when:** *[nipu bhai mcq 175]*  
   (a) The pivot is always the middle element  
   (b) The pivot divides the array into two equal parts  
   (c) The pivot is always the smallest or largest element  
   (d) The array is already sorted

34. **Who invented the shell sort algorithm?** *[nipu bhai mcq 178]*  
   (a) John Von Neumann  
   (b) Donald Shell  
   (c) Tony Hoare  
   (d) Alan Shell

35. **Shell sort algorithm is an example of?** *[nipu bhai mcq 178]*  
   (a) External sorting  
   (b) Internal sorting  
   (c) In-place sorting  
   (d) Bottom-up sorting

36. **The number of swaps bubble sort performs on 5, 1, 4, 2, 8 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

37. **The number of element shifts insertion sort needs for 4, 3, 2, 1 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 10  
   (c) 4  
   (d) 3

38. **Selection sort is run on 64, 25, 12, 22, 11. The array after two passes is** *[nipu bhai mcq clouditorg exam]*  
   (a) 12, 11, 25, 22, 64  
   (b) 11, 12, 22, 25, 64  
   (c) 11, 25, 12, 22, 64  
   (d) 11, 12, 25, 22, 64

39. **Lomuto partition with the last element as pivot is applied to 10, 80, 30, 90, 40, 50, 70. The final index of the pivot 70 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

40. **What is the minimum number of comparisons any comparison-based algorithm needs, in the worst case, to sort 5 distinct elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 7  
   (c) 5  
   (d) 8

41. **Which input makes quick sort with the last element as pivot run in O(n²) time?** *[nipu bhai mcq clouditorg exam]*  
   (a) An already sorted array  
   (b) A random array  
   (c) An array of distinct random values  
   (d) An array with a perfect median pivot

42. **A machine needs a minimum of 120 sec to sort 2000 names by quick sort. The minimum time needed to sort 200 names will be approximately** *[nipu bhai mcq clouditorg exam]*  
   (a) 24 sec  
   (b) 6.0 sec  
   (c) 8.4 sec  
   (d) 12 sec

43. **A machine took 100 sec to sort 100 names using bubble sort. In 400 sec, it can approximately sort** *[nipu bhai mcq clouditorg exam]*  
   (a) 150 names  
   (b) 400 names  
   (c) 200 names  
   (d) 300 names

44. **The number of swaps needed to sort the numbers 9, 3, 12, 5, 20, 1, 14 in ascending order using bubble sort is** *[nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 11  
   (c) 9  
   (d) 13

45. **How many swaps are required in bubble sort when N = 12 elements are sorted from reverse order?** *[nipu bhai mcq clouditorg exam]*  
   (a) 144  
   (b) 66  
   (c) 132  
   (d) 12

46. **If one uses straight two-way merge sort to sort 31, 7, 22, 15, 4, 18, 50, 9, 26, 12 in ascending order, the order of the elements after the 2nd pass is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4, 7, 9, 15, 18, 22, 31, 50, 12, 26  
   (b) 7, 22, 31, 4, 15, 18, 50, 9, 12, 26  
   (c) 7, 15, 22, 31, 4, 9, 18, 50, 12, 26  
   (d) 7, 31, 15, 22, 4, 18, 9, 50, 12, 26

47. **Given two sorted lists of sizes m = 12 and n = 9, the number of comparisons needed in the worst case to merge them is** *[nipu bhai mcq clouditorg exam]*  
   (a) 108  
   (b) 21  
   (c) 9  
   (d) 20

48. **What is the worst-case time complexity of merge sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n log n)  
   (b) O(log n)  
   (c) O(n^2)  
   (d) O(n)

49. **What is the worst-case time complexity of quick sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n^2)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(log n)

50. **Which of the following in-place sorting algorithms needs the minimum number of swaps?** *[nipu bhai mcq clouditorg exam]*  
   (a) Quick sort  
   (b) Insertion sort  
   (c) Heap sort  
   (d) Selection sort

51. **Which of the following sorting algorithms has the lowest worst-case time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Merge sort  
   (b) Bubble sort  
   (c) Quick sort  
   (d) Selection sort

52. **What is the best-case complexity of Merge Sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(n²)

53. **Which sorting algorithm is stable?** *[nipu bhai mcq clouditorg exam]*  
   (a) Heap Sort  
   (b) Quick Sort  
   (c) Merge Sort  
   (d) Selection Sort

54. **Which sorting algorithm has the best average-case time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Bubble Sort  
   (b) Selection Sort  
   (c) Merge Sort  
   (d) Insertion Sort

55. **Which sorting algorithm repeatedly swaps adjacent elements if they are in wrong order?** *[nipu bhai mcq clouditorg exam]*  
   (a) Selection Sort  
   (b) Bubble Sort  
   (c) Quick Sort  
   (d) Merge Sort

### Off-topic / Misplaced (Data Compression) (1)

#### Previous Year Questions (1)

1. **Which of the following techniques is popular for Data Compression?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*  
   a) Alpha-Beta pruning  
   b) Checksum  
   c) Huffman Coding  
   d) Red Black Tree

## Graph Algorithms (62)

### Previous Year Questions (17)

1. **Which algorithm explores a graph level by level?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DFS  
   B) BFS  
   C) Greedy search  
   D) Backtracking

2. **What is the maximum number of possible nonzero values in an adjacency matrix of a simple graph with n vertices?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   (a) n(n-1)/2  
   (b) n(n+1)/2  
   (c) n(n-1)  
   (d) n(n+1)

3. **What is the number of edges in a complete graph with 5 nodes?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 1  
   b) 4  
   c) 5  
   d) 10

4. **In which of the following graphs can we apply topological sort?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Undirected Cyclic graph  
   (খ) Directed Cyclic graph  
   (গ) Undirected Acyclic graph  
   (ঘ) Directed Acyclic graph

5. **In which of the following graphs can we apply topological sort?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 173]*  
   (a) Undirected Cyclic graph  
   (b) Directed Cyclic graph  
   (c) Undirected Acyclic graph  
   (d) Directed Aylic graph

6. **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) 4  
   b) 8  
   c) 16  
   d) 1

7. **Which of the following data structures is more suitable for graph representation in Floyd Warshall Algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. Adjacency Matrix  
   b. Adjacency List  
   c. Incidence Matrix  
   d. Incidence List

8. **In the following graph, determine the cost of the shortest path between node 1 to node 4.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*  
   a. 0  
   b. 4  
   c. -5  
   d. \infty

9. **To implement Dijkstra's shortest path algorithm on unweighted graphs so that it runs in linear time, the data structure to be used is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*  
   a. Queue  
   b. Stack  
   c. Heap  
   d. B-Tree

10. **Which of the following statements is/are TRUE for an undirected graph?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   P: Number of odd degree vertices is even  
   Q: Sum of degrees of all vertices is even  
   a. P Only  
   b. Q Only  
   c. Both P and Q  
   d. Neither P nor Q

11. **To implement Dijkstra's shortest path algorithm on unweighted graph is so that it runs in linear time, the data structure to be used is-** *[Combined 6 Bank Assistant Programmer 2021 nipu bhai mcq 163]*  
   (a) Queue  
   (b) Stack  
   (c) Heap  
   (d) B-Tree

12. **Which of the following techniques/algorithms cannot be used to detect cycles in an undirected and unweighted graph?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)]*  
   a) Disjoint Set Data Structure  
   b) Breadth First Search  
   c) Depth First Search  
   d) Floyd-Warshall algorithm

13. **In the following graph, determine the cost of the shortest path between node 1 to node 4** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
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
   d) -\infty

14. **Which algorithm will be the most efficient to find out the shortest path between two given nodes in an undirected weighted graph?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*  
   a) Breadth First Search  
   b) Depth First Search  
   c) Dijkstra’s algorithm  
   d) Floyd-Warshall algorithm

15. **Suppose you have compiled undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 163]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 1

16. **A graph having an edge from each vertex to every other vertex is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) Tightly connected  
   B) Strongly connected  
   C) Weakly connected  
   D) Loosely connected

17. **The degree of any vertex of a graph is:** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
   A) Number of Vertices in a Graph  
   B) Number of vertices incident with the Vertex  
   C) Number of Vertices Adjacent to The Vertex  
   D) Number of edges incident to the vertex of the graph

### Practice Questions (45)

1. **Which traversal method uses a queue?** *[nipu bhai mcq 122]*  
   (a) DFS  
   (b) BFS  
   (c) Dijkstra  
   (d) Prim

2. **In a depth-first traversal of a graph G with n vertices, k edges are marked as tree edges. The number of connected components in G is** *[nipu bhai mcq 129]*  
   (a) k  
   (b) k + 1  
   (c) n – k – 1  
   (d) n – k

3. **Which traversal method is used in Topological Sorting?** *[nipu bhai mcq 129]*  
   (a) BFS  
   (b) DFS  
   (c) Inorder  
   (d) Level-order

4. **What is the largest integer m such that every simple connected graph with n vertices and n edges contains at least m different spanning trees?** *[nipu bhai mcq 129]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) n

5. **The most efficient algorithm for finding the number of connected components in an undirected graph on n vertices and medges has time complexity.** *[nipu bhai mcq 129]*  
   (a) Θ(n)  
   (b) Θ(m)  
   (c) Θ(m + n)  
   (d) Θ(mn)

6. **Let G of be a graph with n vertices and medges. What is the tightest upper bound on the running time of Depth First Search on G, when G is represented as an adjacency matrix?** *[nipu bhai mcq 130]*  
   (a) Θ(n)  
   (b) Θ(n + m)  
   (c) Θ(n²)  
   (d) Θ(m²)

7. **Which one of the following statements is false?** *[nipu bhai mcq 157]*  
   (a) Optimal binary search tree construction can be performed efficiently using dynamic programming.  
   (b) Breadth-first search cannot be used to find connected components of a graph.  
   (c) Given the prefix and postfix walks over a binary tree, the binary tree cannot be uniquely constructed.  
   (d) Depth-first search can be used to find connected components of a graph.

8. **Which of the following algorithms solves the all pair shortest path problem?** *[nipu bhai mcq 161]*  
   (a) Dijkstra's algorithm  
   (b) Floyd's algorithm  
   (c) Prim's algorithm  
   (d) Warshall's algorithm

9. **Consider the graph in figure:** *[nipu bhai mcq 161]*  
   Which of the following is a valid topological sorting?

   (a) ABCD  
   (b) B A C D  
   (c) BADC  
   (d) ABDC

10. **Kruskal's algorithm for finding a minimum spanning tree of a weighted graph G with vertices and m edges has the time complexity of** *[nipu bhai mcq 161]*  
   (a) O(n²)  
   (b) O(mn)  
   (c) O(m+ n)  
   (d) O(mlogn)

11. **Let G be an undirected connected graph with distinct edge weights. Let e_max be the edge with maximum weight and e_min the edge with minimum weight. Which of the following statements is false?** *[nipu bhai mcq 162]*  
   (a) Every minimum spanning tree of G must contain e_min  
   (b) If e_max is in a minimum spanning tree, then its removal must disconnect G  
   (c) No minimum spanning tree contains e_max  
   (d) G has a unique minimum spanning tree

12. **Consider the undirected graph below:** *[nipu bhai mcq 162]*  
   Using Prim's algorithm to construct a minimum spanning tree starting with node A, which one of the following sequences of edges represents a possible order in which the edges would be added to construct the minimum spanning tree?

   (a) (E,G), (C,F), (F,G), (A,D), (A,B), (A,C)  
   (b) (A,D), (A,B), (A,C), (C,F), (G,E), (F,G)  
   (c) (A,B), (A,D), (D,F), (F,G), (G,E), (F,C)  
   (d) (A,D), (A,B), (D,F), (F,C), (F,G), (G,E)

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

14. **Let G(V, E) an undirected graph with positive edge weights. Dijkstra's single source-shortest path algorithm can be implemented using the binary heap data structure with time complexity?** *[nipu bhai mcq 163]*  
   (a) O(|V|²)  
   (b) O(|E|+|V|log |V|)  
   (c) O(|V|log|V|)  
   (d) O(|E| + |V| ) log |V|)

15. **Consider a weighted complete graph G on the vertex set {v₁, v₂, ... vₙ} such that the weight of the edge (vᵢ, vⱼ) is 2|ᵢ – ⱼ|. The weight of a minimum spanning tree of G is** *[nipu bhai mcq 163]*  
   (a) n – 1  
   (b) 2n – 2  
   (c) $\binom{n}{2}$  
   (d) n²

16. **Which one of the following statements is false?** *[nipu bhai mcq 168]*  
   (a) Optimal binary search tree construction can be performed efficiently using dynamic programming.  
   (b) Breadth-first search cannot be used to find connected components of a graph  
   (c) Given the prefix and postfix walks of a binary tree. the binary tree cannot be uniquely reconstructed.  
   (d) Depth-first search can be used to find the connected components of a graph.

17. **The number of spanning trees for a complete graph with seven vertices is** *[nipu bhai mcq 170]*  
   (a) 2$^5$  
   (b) 7$^5$  
   (c) 3$^5$  
   (d) 2$^2$×5

18. **What type of graph edges does Dijkstra's Algorithm not handle correctly?** *[nipu bhai mcq 174]*  
   (a) Parallel edges  
   (b) Negative weights  
   (c) Zero-weight edges  
   (d) All of the above

19. **The data structure primarily used to implement Dijkstra's Algorithm is ____.** *[nipu bhai mcq 176]*  
   (a) Stack  
   (b) ArrayList  
   (c) Priority Queue  
   (d) Linked List

20. **The best-case time complexity of Dijkstra's Algorithm is ____.** *[nipu bhai mcq 176]*  
   (a) O(V^2)  
   (b) O(E + V)  
   (c) O(V + E log V)  
   (d) O(E log V)

21. **One of the best applications of Dijkstra's Algorithm is____.** *[nipu bhai mcq 176]*  
   (a) Google Maps  
   (b) Predicting weather patterns  
   (c) Sorting a list of numbers  
   (d) None of the above

22. **What is the primary goal of Kruskal's Algorithm?** *[nipu bhai mcq 176]*  
   (a) To find the shortest path between two vertices  
   (b) To find the minimum spanning tree for a connected weighted graph  
   (c) To sort all edges of a graph in descending order  
   (d) To traverse a graph using a depth-first search

23. **Kruskal algorithm is considered a ____.** *[nipu bhai mcq 177]*  
   (a) Greedy algorithm  
   (b) Brute force approach  
   (c) Two-pointer approach  
   (d) None of the above

24. **What happens if adding an edge creates a cycle in the spanning tree?** *[nipu bhai mcq 177]*  
   (a) The edge is added to the spanning tree  
   (b) The algorithm restarts  
   (c) The edge is discarded  
   (d) The edge's weight is increased

25. **In BFS, what condition indicates the presence of a cycle in an undirected graph?** *[nipu bhai mcq 177]*  
   (a) If a node is visited twice during traversal.  
   (b) If the graph is connected.  
   (c) If the graph has more edges than vertices.  
   (d) If a node has no adjacent nodes.

26. **Fill in the blank: BFS is particularly useful for finding the ____ in an unweighted graph.** *[nipu bhai mcq 177]*  
   (a) Shortest path  
   (b) Longest path  
   (c) Minimal spanning tree  
   (d) Maximum flow

27. **Which of the following is NOT an application of Breadth-First Search (BFS)?** *[nipu bhai mcq 177]*  
   (a) Shortest path finding in an unweighted graph  
   (b) Topological sorting in a directed acyclic graph  
   (c) Level order traversal of a binary tree  
   (d) Finding the minimum spanning tree

28. **What is the primary purpose of the Floyd-Warshall algorithm?** *[nipu bhai mcq 177]*  
   (a) To find the shortest path from a single source to all other nodes  
   (b) To find the shortest path from a single source to a single destination  
   (c) To find the shortest paths between all pairs of nodes  
   (d) To find the longest paths between all pairs of nodes

29. **Which algorithm is commonly used for finding the shortest path in a graph with negative edge weights?** *[nipu bhai mcq 177]*  
   (a) Dijkstra's Algorithm  
   (b) Bellman-Ford Algorithm  
   (c) Kruskal's Algorithm  
   (d) Prim's Algorithm

30. **Prim's algorithm starts with an arbitrary vertex and grows the MST by adding the ____ edge that connects a vertex in the MST to a vertex outside the MST.** *[nipu bhai mcq 177]*  
   (a) Longest  
   (b) Shortest  
   (c) Heaviest  
   (d) Lightest

31. **What is the time complexity of Kruskal's algorithm?** *[nipu bhai mcq 178]*  
   (a) O(log V)  
   (b) O(E log V)  
   (c) O(E$^2$)  
   (d) O(V log E)

32. **How many times the for loop in the Bellman Ford Algorithm gets executed?** *[nipu bhai mcq 179]*  
   (a) V times  
   (b) V-1  
   (c) E  
   (d) E-1

33. **Prim's algorithm is also known as ______** *[nipu bhai mcq 179]*  
   (a) Dijkstra–Scholten algorithm  
   (b) Borůvka's algorithm  
   (c) Floyd–Warshall algorithm  
   (d) DJP Algorithm

34. **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Trees (MST) you can form?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 1

35. **Undirected weighted graph: AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3. The weight of its minimum spanning tree is** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 13  
   (c) 12  
   (d) 11

36. **In the same graph (AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3), the shortest distance from A to E is** *[nipu bhai mcq clouditorg exam]*  
   (a) 11  
   (b) 10  
   (c) 12  
   (d) 13

37. **Prim's algorithm with a binary heap and adjacency lists runs in** *[nipu bhai mcq clouditorg exam]*  
   (a) O(V³)  
   (b) O(E log V)  
   (c) O(V + E)  
   (d) O(E²)

38. **Kahn's algorithm for topological sorting repeatedly removes vertices with in-degree zero using a** *[nipu bhai mcq clouditorg exam]*  
   (a) Priority queue by weight  
   (b) Hash table of paths  
   (c) Queue  
   (d) Stack of edges

39. **Dijkstra's algorithm is used to find:** *[nipu bhai mcq clouditorg exam]*  
   (a) Maximum flow  
   (b) Topological order  
   (c) Minimum spanning tree  
   (d) Single-source shortest paths with non-negative weights

40. **Which is the odd one out?** *[nipu bhai mcq clouditorg exam]*  
   (a) Prim's minimum spanning tree algorithm  
   (b) Kruskal's minimum spanning tree algorithm  
   (c) Floyd-Warshall all-pairs shortest path algorithm  
   (d) Dijkstra's single-source shortest path algorithm

41. **What is the time complexity of depth-first search (DFS) on a graph stored as an adjacency list? (V = number of vertices, E = number of edges)** *[nipu bhai mcq clouditorg exam]*  
   (a) O(V)  
   (b) O(V + E)  
   (c) O(E)  
   (d) O(V × E)

42. **To run Dijkstra's shortest path algorithm on an unweighted graph in linear time, which data structure should be used?** *[nipu bhai mcq clouditorg exam]*  
   (a) Queue  
   (b) Stack  
   (c) Heap  
   (d) B-tree

43. **Which algorithm is used to find shortest path in weighted graph without negative edges?** *[nipu bhai mcq clouditorg exam]*  
   (a) DFS  
   (b) BFS  
   (c) Dijkstra  
   (d) Prim

44. **Dijkstra's shortest path algorithm is NOT guaranteed to work correctly for graphs that contain:** *[nipu bhai mcq clouditorg exam]*  
   (a) Cycles  
   (b) Directed edges  
   (c) Negative weight edges  
   (d) Self-loops

45. **Which algorithm finds Minimum Spanning Tree?** *[nipu bhai mcq clouditorg exam]*  
   (a) Kruskal  
   (b) Dijkstra  
   (c) Bellman-Ford  
   (d) Floyd-Warshall

## Complexity & Analysis (43)

### Previous Year Questions (5)

1. **What is the time complexity of binary search?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) O(n)  
   খ) O(n^2)  
   গ) O(\log n)  
   ঘ) O(1)

2. **The time taken by NP-class sorting algorithm is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) O (1)  
   (b) O (\log n)  
   (c) O(n^2)  
   (d) O(n)

3. **The Θ notation in asymptotic evaluation represents—** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Best case  
   b) Base case  
   c) Average case  
   d) Worst case

4. **What is time complexity of Huffman coding?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) O(n)  
   B) O(n log n)  
   C) O(n (log n)^2)  
   D) O(n^2)

5. **Two main measures for the efficiency of an algorithm are?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) Processor and memory  
   B) complexity and capacity  
   C) Time and space  
   D) Data and space

### Practice Questions (38)

1. **The Complexity of an algorithm depends upon ________** *[nipu bhai mcq 143]*  
   (a) Time only  
   (b) Space only  
   (c) Both Time and Space  
   (d) None of the mentioned

2. **Which of the following best describes time complexity?** *[nipu bhai mcq 144]*  
   (a) The amount of memory an algorithm uses.  
   (b) The number of lines of code in an algorithm.  
   (c) The rate at which the runtime of an algorithm grows as the input size increases.  
   (d) The actual execution time of an algorithm on a specific machine.

3. **Which of the following case does not exist in complexity theory?** *[nipu bhai mcq 144]*  
   (a) Best case  
   (b) Worst case  
   (c) Average case  
   (d) Null case

4. **The order of an algorithm that finds whether a given Boolean function of 'n' variables, produces a 1 is** *[nipu bhai mcq 145]*  
   (a) Constant  
   (b) Logarithmic  
   (c) Linear  
   (d) Exponential

5. **The concept of order (Big O) is important because-** *[nipu bhai mcq 145]*  
   (a) It can be used to decide the best algorithm that solves a given problem  
   (b) It determines the maximum size of a problem that can be solved in a given amount of time  
   (c) it is the lower bound of the growth rate of algorithm  
   (d) Both (a) and (b) above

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

7. **Suppose f, g, h, k: N→ N. If f= O(h) and g = O(k), then** *[nipu bhai mcq 145]*  
   (a) f+g= O(h+ k)  
   (b) fg = O(hk)  
   (c) Both (a) and (b) above  
   (d) None of the above

8. **Each of the function $2^{\sqrt{n}}$ and $n^{\log n}$ has a growth rate....than that of any polynomial.** *[nipu bhai mcq 146]*  
   (a) Greater  
   (b) Less  
   (c) Equal to  
   (d) Uncertain

9. **Time complexity of an algorithm T(n), where n is the input size is given by** *[nipu bhai mcq 146]*  
   $$T(n) = T(n-1) + 1/n, \quad \text{if } n > 1$$

   $$= 1, \quad \text{otherwise}$$

   The order of this algorithm is

   (a) log n  
   (b) n  
   (c) n²  
   (d) nⁿ

10. **The recurrence relation:** *[nipu bhai mcq 146]*  
   T(1) = 2

   $T(n) = 3T\left(\frac{n}{4}\right) + n$, has the solution T(n) equal to

   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) None of these

11. **Solve the recurrence relation to find:** *[nipu bhai mcq 147]*  
   T(n), $T(n) = 4T\left(\frac{n}{2}\right) + n$

   (a) Θ(log₂n)  
   (b) Θ(n²)  
   (c) Θ(n² log₂n)  
   (d) None of these

12. **Let T(n) be the function defined by T(1) = 1,** *[nipu bhai mcq 147]*  
   $T(n) = T\left(\frac{n}{2}\right) + \sqrt{n}$ for n≥2

   Which of the following statements is true?

   (a) T(n) = O(√n)  
   (b) T(n) = O(n)  
   (c) T(n) = O(log n)  
   (d) None of these

13. **Solve $T(n) = 4T\left(\frac{n}{2}\right) + n^2$** *[nipu bhai mcq 147]*  
   (a) Θ(n²)  
   (b) (n²log₂n)  
   (c) Θ(n²log₂n)  
   (d) None of these

14. **Solve $T(n) = 2T\left(\frac{n}{2}\right) + n^3$** *[nipu bhai mcq 148]*  
   (a) Θ(n³)  
   (b) Θ (n³log₂n)  
   (c) Θ(nlogn₂n)  
   (d) None of these

15. **Consider the following functions:** *[nipu bhai mcq 148]*  
   $f(n) = 3n^{\sqrt{n}}$

   $g(n) = 2^{\sqrt{n}\log_2 n}$

   h(n)= n!

   Which of the following is true?

   (a) h(n) is O(F(n))  
   (b) h(n) is O(F(n))  
   (c) g(n) is not O(F(n))  
   (d) f(n) is O(g(n))

16. **f(n) = 3n² + 4n+ 2 which will be the exact value for f(n)?** *[nipu bhai mcq 148]*  
   (a) θ(n²)  
   (b) O(n)  
   (c) O(n³)  
   (d) O(n4)

17. **Consider the following two functions:** *[nipu bhai mcq 148]*  
   $$g_1(n) = \begin{cases} n^3 & \text{for } 0 \le n \le 10{,}000 \\ n^2 & \text{for } n \ge 10{,}000 \end{cases}$$

   $$g_2(n) = \begin{cases} n & \text{for } 0 \le n \le 100 \\ n^3 & \text{for } n > 100 \end{cases}$$

   Which of the following is true?

   (a) g₁(n) is O(g₂ (n))  
   (b) g₁(n) is O(n³)  
   (c) g₂(n) is O(g₁ (n))  
   (d) g₂(n) is O(n)

18. **Which one of the following is true?** *[nipu bhai mcq 149]*  
   1. a.n = O(n²) (small oh) a≥0

   2. a.n²=O(n²) (big oh) a > 0

   3. a.n²≠ O(n²) (small oh) a > 0

   (a) Only 1 and 2 are correct  
   (b) Only 1 is correct  
   (c) 1 and 3 are correct only  
   (d) All are correct

19. **1. $\frac{1}{2}n^2 = \omega(n)$, 2. $\frac{1}{2}n^2 = \omega(n^2)$** *[nipu bhai mcq 149]*  
   Which of the following is true?

   (a) 1 is correct  
   (b) 2 is correct  
   (c) 1 and 2 both are correct  
   (d) None of these

20. **f(n) = O(g(n)) If and only if** *[nipu bhai mcq 149]*  
   (a) g(n) = O(f(n))  
   (b) g(n) = ω(f(n))  
   (c) g(n) = Ω(f(n))  
   (d) None of these

21. **Let T(n) be the function defined by T(1)= 1, $T(n) = 2T\left(\left\lfloor\frac{n}{2}\right\rfloor\right) + \sqrt{n}$ for n≥2. Which of the following statements is true?** *[nipu bhai mcq 158]*  
   (a) T(n) = O(√n)  
   (b) T(n) = O(n)  
   (c) T(n) = O(log n)  
   (d) None of these

22. **Consider the polynominal p(x) = a₀ + a₁x+a₂x²+a₃x³, where aᵢ≠ 0, ∀ᵢ. The minimum number of multiplications needed to evaluate p on an input x is** *[nipu bhai mcq 163]*  
   (a) 3  
   (b) 4  
   (c) 6  
   (d) 9

23. **Consider the following recurrence:** *[nipu bhai mcq 169]*  
   T(n) = 2T (√n)+1,T(1)=1

   Which one of the following is true?

   (a) T(n) Θ(log log n)  
   (b) T(n) = Θ(log n)  
   (c) T(n)=Θ(√n)  
   (d) T(n) = Θ(n)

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

25. **Consider the following algorithm for calculating the nth Fibonacci number: function fib(n): if n <= 1 return n else return fib(n-1) + fib(n-2). What is the time complexity of this algorithm?** *[nipu bhai mcq 174]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n$^2$)  
   (d) O(2$^n$)

26. **In Big O notation, what does O(log n) typically represent?** *[nipu bhai mcq 174]*  
   (a) The time complexity of binary search  
   (b) The time complexity of linear search  
   (c) The space complexity of sorting algorithms  
   (d) The space complexity of hashing

27. **The time complexity of f(n) = 3n² + 10n + 5 is** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³)  
   (b) Θ(n²)  
   (c) Θ(10n)  
   (d) Θ(n)

28. **The time complexity of: for (i = 1; i \< n; i \*= 2) { ... } is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(√n)  
   (c) O(log n)  
   (d) O(n log n)

29. **The time complexity of: for (i = 1; i \<= n; i++) for (j = 1; j \<= n; j += i) { ... } is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n log n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n)

30. **Solve T(n) = 2T(n/2) + n².** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n² log n)  
   (d) Θ(n log n)

31. **Solve T(n) = 4T(n/2) + n log n.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³)  
   (b) Θ(n² log n)  
   (c) Θ(n²)  
   (d) Θ(n log n)

32. **Solve T(n) = 9T(n/3) + n^2.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n log n)  
   (c) Θ(n² log n)  
   (d) Θ(n³)

33. **Solve T(n) = 3T(n/2) + n³.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³ log n)  
   (b) Θ(n²)  
   (c) Θ(n^1.58)  
   (d) Θ(n³)

34. **Solve T(n) = 8T(n/2) + n².** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n⁴)  
   (d) Θ(n² log n)

35. **An element of an array X is called a leader if it is greater than all elements to its right. The best algorithm to find all leaders** *[nipu bhai mcq clouditorg exam]*  
   (a) Solves it in linear time using a left-to-right pass  
   (b) Solves it in linear time using a right-to-left pass  
   (c) Solves it using divide and conquer in Θ(n log n) time  
   (d) Solves it in Θ(n²) time

36. **Consider this C fragment, where i, j and n are integers:** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = n, j = 0; i > 0; i /= 2, j += i);
   Let val(j) be the value of j after the loop ends. Which is true?
   ```
   (a) val(j) = Θ(log n)  
   (b) val(j) = Θ(√n)  
   (c) val(j) = Θ(n)  
   (d) val(j) = Θ(n log n)

37. **Which best describes time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) The amount of memory used by an algorithm  
   (b) The number of steps an algorithm takes as input size increases  
   (c) The size of the input data  
   (d) The execution time in seconds

38. **What is the time complexity of the nested for-loop code?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(n²)  
   (d) O(log n)

## Dynamic Programming & Greedy (43)

### Previous Year Questions (7)

1. **Which one of the following algorithm design techniques is used in finding all pairs of shortest distances in a graph?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)], [nipu bhai mcq 164]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Greedy  
   (d) Divide and Conquer

2. **Which of the following is an example of dynamic programming approach?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Fibonacci Series  
   b) Tower of Hanoi  
   c) Dijkstra Shortest Path  
   d) None of the above

3. **Which algorithm used in memoization?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) Dynamic Programming  
   (b) Backtraking  
   (c) Static Programming  
   (d) Xtreme Programming

4. **Which of the following is an example of dynamic programming approach?** *[NPCBL 2023 nipu bhai mcq 143]*  
   (a) Fibonacci series  
   (b) Tower of Hanoi  
   (c) Dijkstra sortest path  
   (d) None of this

5. **Which of the following technique uses memoization?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Greedy algorithms  
   b) Dynamic Programming  
   c) Divide and Conquer approach  
   d) None of them

6. **An algorithm which is use previous step for calculation-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*  
   A) Brute force  
   B) divide and conquer  
   C) Dynamic programming  
   D) All the above

7. **Dynamic programming approach is used to solve-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. Dijkstra Algorithm  
   b. Kruskal’s Algorithm  
   c. Prim’s Algorithm  
   d. None of these

### Practice Questions (36)

1. **An algorithm which uses the past results and uses them to find the new results is ____** *[nipu bhai mcq 143]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Dynamic programming algorithms  
   (d) None of the mentioned

2. **6 files F1, F2, F3, F4, F5 and F6 have 100, 200, 50, 80, 120, 150 records respectively. In what order should they be stored so as to optimize access. Assume each file is accessed with the same frequency.** *[nipu bhai mcq 161]*  
   (a) F3, F4, F1, F5, F6, F2  
   (b) F2, F6, F5, F1, F4, F3  
   (c) F1, F2, F3, F4, F5, F6  
   (d) Ordering is immaterial as all files are accessed with the same frequency.

3. **Six files F1, F2, F3, F4, F5 and F6 have 100, 200, 50, 80, 120, 150 records respectively. In what order should they be stored so as to optimize access. Assume each file is accessed with the same frequency** *[nipu bhai mcq 170]*  
   (a) F3, F4, F1, F5, F6, F2  
   (b) F2, F6, F5, F1, F4, F3  
   (c) F1, F2, F3, F4, F5, F6  
   (d) Ordering is immaterial as all files are accessed with the same frequency.

4. **The Knapsack Problem can be solved using which technique(s)?** *[nipu bhai mcq 174]*  
   (a) Dynamic Programming  
   (b) Greedy Algorithm  
   (c) Both a and b  
   (d) Backtracking only

5. **Which of the following problems is best solved using Dynamic Programming?** *[nipu bhai mcq 175]*  
   (a) Binary Search  
   (b) Fibonacci Sequence  
   (c) Kruskal's MST  
   (d) Depth First Search

6. **Dynamic Programming is mainly used when the problem has:** *[nipu bhai mcq 175]*  
   (a) Only Greedy choice property  
   (b) Only Optimal substructure  
   (c) Both Optimal substructure and Overlapping subproblems  
   (d) None of the above

7. **Which of the following problems can be solved using Dynamic Programming?** *[nipu bhai mcq 175]*  
   (a) Longest Common Subsequence  
   (b) Matrix Chain Multiplication  
   (c) 0/1 Knapsack  
   (d) All of the above

8. **Time complexity of Dynamic Programming solution for Matrix Chain Multiplication is:** *[nipu bhai mcq 175]*  
   (a) O(n$^2$)  
   (b) O(n$^3$)  
   (c) O(n log n)  
   (d) O(2$^n$)

9. **Which of the following statements about DP is NOT true?** *[nipu bhai mcq 175]*  
   (a) DP can be implemented using recursion + memoization  
   (b) DP can be implemented using iterative tabulation  
   (c) DP is always faster than Greedy algorithms  
   (d) DP uses extra memory to save solutions to subproblems

10. **Bellman-Ford Algorithm can be considered a DP algorithm because:** *[nipu bhai mcq 175]*  
   (a) It uses Greedy choices  
   (b) It solves subproblems and reuses solutions  
   (c) It only works with DAGs  
   (d) None of the above

11. **In Huffman coding, data in a tree always occur?** *[nipu bhai mcq 175]*  
   (a) roots  
   (b) leaves  
   (c) left sub trees  
   (d) right sub trees

12. **Which of the following algorithms is based on the Greedy method?** *[nipu bhai mcq 176]*  
   (a) Dijkstra's Algorithm  
   (b) Kruskal's Algorithm  
   (c) Prim's Algorithm  
   (d) All of the above

13. **Huffman Coding is an example of which technique?** *[nipu bhai mcq 176]*  
   (a) Dynamic Programming  
   (b) Backtracking  
   (c) Greedy Algorithm  
   (d) Divide and Conquer

14. **Which problem CANNOT be solved using Greedy Algorithm always?** *[nipu bhai mcq 176]*  
   (a) Minimum Spanning Tree (MST)  
   (b) Fractional Knapsack Problem  
   (c) 0/1 Knapsack Problem  
   (d) Job Sequencing Problem

15. **In Job Sequencing with Deadlines (Greedy), the main goal is to:** *[nipu bhai mcq 176]*  
   (a) Minimize the completion time  
   (b) Maximize profit  
   (c) Minimize number of jobs  
   (d) Minimize job deadlines

16. **Which property is necessary for Greedy Algorithms to work correctly?** *[nipu bhai mcq 176]*  
   (a) Overlapping Subproblems  
   (b) Optimal Substructure + Greedy Choice Property  
   (c) Backtracking Property  
   (d) Divide and Conquer Property

17. **The Fractional Knapsack Problem using Greedy method has time complexity:** *[nipu bhai mcq 176]*  
   (a) O(n log n)  
   (b) O(n$^2$)  
   (c) O(nW)  
   (d) O(2$^n$)

18. **Which type of algorithm is Huffman Coding?** *[nipu bhai mcq 177]*  
   (a) Greedy  
   (b) Backtracking  
   (c) Divide and Conquer  
   (d) Dynamic Programming

19. **Which of the following algorithms is the best approach for solving Huffman codes?** *[nipu bhai mcq 179]*  
   (a) exhaustive search  
   (b) greedy algorithm  
   (c) brute force algorithm  
   (d) divide and conquer algorithm

20. **Activities (start, finish): (1,4), (3,5), (0,6), (5,7), (3,9), (5,9), (8,11), (6,10), (8,12), (2,14), (12,16). The maximum number of mutually compatible activities is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 4  
   (d) 6

21. **Huffman coding is applied to frequencies a:5, b:9, c:12, d:13, e:16, f:45. The total weighted code length (sum of frequency x code length) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 232  
   (b) 210  
   (c) 245  
   (d) 224

22. **Fractional knapsack: items (value, weight) = (60,10), (100,20), (120,30) and capacity 50. The maximum value is** *[nipu bhai mcq clouditorg exam]*  
   (a) 200  
   (b) 240  
   (c) 220  
   (d) 280

23. **0/1 knapsack with the same items (60,10), (100,20), (120,30) and capacity 50 has maximum value** *[nipu bhai mcq clouditorg exam]*  
   (a) 220  
   (b) 160  
   (c) 180  
   (d) 240

24. **Coins of {1, 3, 4} are available. The minimum number of coins needed to make 6 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 4  
   (d) 3

25. **The length of the longest common subsequence of ABCBDAB and BDCABA is** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 3  
   (c) 5  
   (d) 4

26. **The minimum edit distance between "sunday" and "saturday" is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 5

27. **The length of the longest increasing subsequence of 10, 9, 2, 5, 3, 7, 101, 18 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 6  
   (d) 4

28. **Matrices A (10x20), B (20x30), C (30x40) are multiplied. The minimum number of scalar multiplications is** *[nipu bhai mcq clouditorg exam]*  
   (a) 24000  
   (b) 18000  
   (c) 20000  
   (d) 32000

29. **A problem has both optimal substructure and overlapping sub-problems. Which technique is most appropriate?** *[nipu bhai mcq clouditorg exam]*  
   (a) Divide and conquer  
   (b) Brute force  
   (c) Randomised algorithm  
   (d) Dynamic programming

30. **You have coins of denominations 1, 3 and 4. A greedy algorithm always picks the largest coin that is not greater than the remaining sum. For which sum does the greedy algorithm give an optimal answer?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 6  
   (c) 14  
   (d) 100

31. **Dijkstra's algorithm is a prime example of** *[nipu bhai mcq clouditorg exam]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Branch and bound  
   (d) Greedy algorithm

32. **What is the time complexity of Huffman Coding?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(N)  
   (b) O(NlogN)  
   (c) O(N(logN)^2)  
   (d) O(N^2)

33. **Which algorithmic approach does the Floyd-Warshall algorithm use to find the all-pairs shortest path?** *[nipu bhai mcq clouditorg exam]*  
   (a) Greedy Method  
   (b) Divide and Conquer  
   (c) Dynamic Programming  
   (d) Backtracking

34. **Which technique stores solutions of overlapping subproblems?** *[nipu bhai mcq clouditorg exam]*  
   (a) Greedy  
   (b) Backtracking  
   (c) Dynamic Programming  
   (d) Divide and Conquer

35. **What is the main idea of Dynamic Programming?** *[nipu bhai mcq clouditorg exam]*  
   (a) Divide problem into unrelated subproblems  
   (b) Solve problems using recursion only  
   (c) Solve overlapping subproblems and store results  
   (d) Use greedy choice at every step

36. **Which problem is typically solved using Dynamic Programming?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Search  
   (b) Merge Sort  
   (c) Fibonacci Series  
   (d) Linear Search

## Algorithm Design Paradigms (37)

### Algorithm Design Paradigms (26)

#### Previous Year Questions (5)

1. **Which of the following belongs to the algorithm paradigm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Minimum & Maximum problem  
   (b) Knapsack problem  
   (c) Selection problem  
   (d) Merge sort

2. **Quick sort algorithm is an example of –** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Greedy approach  
   (খ) Improved binary search  
   (গ) Dynamic programming  
   (ঘ) Divide and conquer

3. **Travelling Salesperson Problem is an example of-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) Polynomial time  
   (খ) NP Complete  
   (গ) NP  
   (ঘ) NP-Hard

4. **Which of the following algorithms can not be designed without recursion?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Fibonacci series  
   (খ) Tower of Hanoi  
   (গ) None of (ক) and (খ)  
   (ঘ) Both (ক) and (খ)

5. **Divide and Conquer method is used in-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. Merge sort  
   b. Bubble sort  
   c. Quick sort  
   d. Both a & c

#### Practice Questions (21)

1. **An algorithm in which we divide the problem into subproblems and then we combine the subsolutions to form a solution to is known as ____________** *[nipu bhai mcq 142]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Greedy Algorithm  
   (d) None of the mentioned

2. **An algorithm which tries all the possibilities until a satisfactory result is found and is generally time consuming ________** *[nipu bhai mcq 143]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Dynamic programming algorithms  
   (d) None of the mentioned

3. **For a recursive algorithm ________** *[nipu bhai mcq 143]*  
   (a) a base case is necessary and is solved without recursion.  
   (b) a base case is not necessary  
   (c) doesnot solve a base case directly  
   (d) none of the mentioned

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

5. **Merge sort uses** *[nipu bhai mcq 157]*  
   (a) Divide and conquer strategy  
   (b) Backtracking approach  
   (c) Heuristic search  
   (d) Greedy approach

6. **What is the main idea behind the Divide and Conquer approach?** *[nipu bhai mcq 159]*  
   (a) Iteratively solving a problem.  
   (b) Dividing a problem into smaller subproblems, solving them independently, and combining the solutions.  
   (c) Using a greedy approach to find the optimal solution.  
   (d) Sorting elements in ascending order.

7. **Which problem is NOT typically solved using Divide and Conquer?** *[nipu bhai mcq 160]*  
   (a) Quick Sort  
   (b) Linear Search  
   (c) Merge Sort  
   (d) Binary Search

8. **Divide and Conquer algorithms generally have which time complexity?** *[nipu bhai mcq 160]*  
   (a) O(n²)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(n!)

9. **What is a common disadvantage of Divide and Conquer algorithms?** *[nipu bhai mcq 160]*  
   (a) Simple implementation  
   (b) High memory usage for recursion  
   (c) Always unstable  
   (d) Cannot sort arrays

10. **Algorithm design technique used in quick sort algorithm is** *[nipu bhai mcq 169]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Divide and conquer  
   (d) Greedy method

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

12. **Which of the following is NOT based on Divide and Conquer?** *[nipu bhai mcq 175]*  
   (a) Binary Search  
   (b) Strassen's Matrix Multiplication  
   (c) Euclidean Algorithm for GCD  
   (d) Dijkstra's Algorithm

13. **Strassen's Matrix Multiplication algorithm improves over classical matrix multiplication by:** *[nipu bhai mcq 175]*  
   (a) Using Greedy strategy  
   (b) Reducing number of recursive multiplications  
   (c) Avoiding recursion  
   (d) Using hashing

14. **Which property makes a problem suitable for Divide and Conquer?** *[nipu bhai mcq 176]*  
   (a) Overlapping subproblems  
   (b) Subproblems can be solved independently  
   (c) Uses heuristic  
   (d) Always optimal solution

15. **Branch and Bound is mainly used for solving:** *[nipu bhai mcq 178]*  
   (a) Sorting problems  
   (b) Optimization problems  
   (c) String matching problems  
   (d) Graph traversal problems

16. **Which of the following is typically solved using Branch and Bound?** *[nipu bhai mcq 178]*  
   (a) TSP (Travelling Salesman Problem)  
   (b) Minimum Spanning Tree  
   (c) Fibonacci Series  
   (d) DFS Traversal

17. **What is the objective of tower of hanoi puzzle?** *[nipu bhai mcq 179]*  
   (a) To move all disks to some other rod by following rules  
   (b) To divide the disks equally among the three rods by following rules  
   (c) To move all disks to some other rod in random order  
   (d) To divide the disks equally among three rods in random order

18. **Which Divide and Conquer algorithm is used to multiply large numbers faster than O(n$^2$)?** *[nipu bhai mcq 179]*  
   (a) Rabin-Karp  
   (b) Karatsuba Algorithm  
   (c) Bellman-Ford  
   (d) Prim's Algorithm

19. **Which algorithm uses divide and conquer?** *[nipu bhai mcq clouditorg exam]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

20. **The number of distinct solutions of the 6-Queens problem is** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 2  
   (c) 4  
   (d) 92

21. **Match algorithms with techniques: Prim, Floyd-Warshall, Mergesort, Hamiltonian circuit** *[nipu bhai mcq clouditorg exam]*  
   (a) P-ii, Q-iii, R-iv, S-i  
   (b) P-iii, Q-ii, R-i, S-iv  
   (c) P-i, Q-ii, R-iii, S-iv  
   (d) P-iii, Q-iv, R-i, S-ii

### Algorithm Fundamentals & Definition (11)

#### Previous Year Questions (4)

1. **The step-by-step instruction that solve a problem is called:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) an algorithm  
   B) a list  
   C) a plan  
   D) a sequential structure

2. **The step by step instruction that solved a problem are called ________.** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of the above

3. **The step by step instructions that solve a problem are called?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of them

4. **What is the name given to the sequence of steps which a computer follows?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Instructions  
   b. Algorithms  
   c. Flowcharts  
   d. Debugging

#### Practice Questions (7)

1. **The word ____________comes from the name of a Persian mathematician Abu Ja'far Mohammed ibn-i Musa al Khowarizmi.** *[nipu bhai mcq 142]*  
   (a) Flowchart  
   (b) Flow  
   (c) Algorithm  
   (d) Syntax

2. **An Algorithm is ____________** *[nipu bhai mcq 142]*  
   (a) A procedure for solving a problem  
   (b) A problem  
   (c) A real life mathematical problem  
   (d) None of the mentioned

3. **Which category does the Euclidean Algorithm for GCD fall under?** *[nipu bhai mcq 177]*  
   (a) Graph Algorithm  
   (b) Mathematical Algorithm  
   (c) Greedy Algorithm  
   (d) Divide and Conquer

4. **Which of the following is a characteristic of an efficient algorithm?** *[nipu bhai mcq 178]*  
   (a) Uses minimal CPU time  
   (b) Uses minimal memory  
   (c) Is easy to implement  
   (d) All of the above

5. **What is the primary purpose of pseudo code?** *[nipu bhai mcq 178]*  
   (a) To document algorithms in natural language  
   (b) To compile and execute algorithms  
   (c) To debug code  
   (d) To optimize algorithms

6. **Euclid's algorithm is used for finding ______** *[nipu bhai mcq 179]*  
   (a) GCD of two numbers  
   (b) GCD of more than three numbers  
   (c) LCM of two numbers  
   (d) LCM of more than two numbers

7. **Which of the following counts the number of integers between 1 and N, which are relatively prime to N?** *[nipu bhai mcq 179]*  
   (a) Euler's totient function  
   (b) Catalan numbers  
   (c) Factorial of a number  
   (d) Fibonacci series

## Searching Algorithms (34)

### Previous Year Questions (21)

1. **Which searching algorithm requires sorted data?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) Linear  
   খ) Binary  
   গ) Sequential  
   ঘ) Hash

2. **Which one is an example of a palindrome?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) Argentina  
   খ) Brazil  
   গ) 1234321  
   ঘ) 1024

3. **What are the advantages of Linear Search over Binary Search?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*  
   (a) The array is ordered.  
   (b) Less number of comparison  
   (c) less time and space complexity  
   (d) Linear search can be used irrespective of whether the array is sorted or not

4. **Linear search is also called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) Random Search  
   b) Sequential search  
   c) Perfect search  
   d) None

5. **Which of the following is not the required condition for a binary search algorithm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) The list must be sorted  
   (b) There should be direct access to the middle element in any sub list  
   (c) There must be a mechanism to delete and/or insert elements in the list.  
   (d) Number values should only be present

6. **What is the worst case time complexity of linear search algorithm?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) O(1)  
   (খ) O(n)  
   (গ) O(\log n)  
   (ঘ) O(n^2)

7. **Which of the following search algorithm requires less memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*  
   (ক) Optimal Search  
   (খ) Breadth-First Search  
   (গ) Depth First Search  
   (ঘ) Linear Search

8. **Which searching algorithm can take O (1) time to find a data from a list?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Tree search  
   b) Linear Search  
   c) Binary Search  
   d) Hashing

9. **In binary search, what is the average number of comparison required for search an element in a list if the number of elements is n–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2/n  
   b) n  
   c) log2n  
   d) n - 1

10. **The Average-case Time Complexity of the binary search algorithm is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) O(n/2 logn)  
   (b) O(n log n)  
   (c) O(log n)  
   (d) O(1)

11. **The binary search algorithm is used to search for a given item when items are sorted. If the number of items is 1 million, which of the following is the closest to the maximum number of comparisons required to find the item.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) 15  
   (b) 20  
   (c) 25  
   (d) 30

12. **Suppose you searching student data using student number as the key. Which of following arrangement of the student data is suited for binary search?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
   a. Student data are arranged in the positions indicated by the student numbers hash values.  
   b. Student data are arranged randomly irrespective of the student numbers.  
   c. Student data are arranged in ascending order of student numbers.  
   d. Student data are arranged in the order of the cell addresses of the student numbers' locations.

13. **Which of the following operations is not O(1) for an array of sorted data. You may assume that array elements are distinct.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
   a. Find the ith largest element  
   b. Delete an element  
   c. Find the ith smallest element  
   d. All of the above

14. **The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*  
   a. \Theta(n)  
   b. \Theta(\log n)  
   c. \Theta(\log*n)  
   d. \Theta(1)

15. **The average number of key comparisons done in a successful sequential search in a list of length n, it is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
   A) \log n  
   B) (n+1)/2  
   C) (n-1)/2  
   D) n/2

16. **The order of the binary search algorithm is** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 151]*  
   (a) n  
   (b) n²  
   (c) nlog(n)  
   (d) log(n)

17. **The complexity of Binary search algorithm is-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) O(n)  
   B) O(\log n)  
   C) O(n^2)  
   D) O(n \log n)

18. **The time complexity of binary search is -----** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*  
   A) constant  
   B) quadratic  
   C) exponent  
   D) logarithmic

19. **When the linear search used?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) When the list has only few elements.  
   B) When performing a single search in an unordered list  
   C) Used all the time  
   D) When the list has only a few elements and when performing a single search in an unordered list

20. **Binary search worst time complexity is-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. O(n)  
   b. O(\log n)  
   c. O(1)  
   d. O(n^2)

21. **For s sorted linear array, which is the fastest algorithm to find the location?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Linear search  
   b. Binary search  
   c. Quick search  
   d. Selection search

### Practice Questions (13)

1. **Where is linear searching used?** *[nipu bhai mcq 150]*  
   (a) Used all the time  
   (b) When the list has only a few elements  
   (c) When performing a single search in an unordered list  
   (d) When the list has only a few elements and when performing a single search in an unordered list

2. **The recurrence relation that arises in relation with the complexity of binary search is** *[nipu bhai mcq 151]*  
   (a) T(n) = T(n/2)+k, where k is a constant  
   (b) T(n) = 2T(n/2)+k, where k is a constant  
   (c) T(n) = T(n/2) + log(n)  
   (d) T(n) = T(n/2) + n

3. **Which of the following searching algorithm is fastest?** *[nipu bhai mcq 154]*  
   (a) binary search  
   (b) linear search  
   (c) jump search  
   (d) all are equally fast

4. **Which of the following is the average number of key comparisons done by sequential search in the successful case?** *[nipu bhai mcq 155]*  
   (a) $\frac{(n+1)}{2}$  
   (b) $\frac{n}{2}$  
   (c) (n + 1)  
   (d) 2n

5. **The average successful search time taken by balanced binary search on a sorted array of 10 items is** *[nipu bhai mcq 159]*  
   (a) 2.6  
   (b) 2.7  
   (c) 2.8  
   (d) 2.9

6. **The searching technique in which there are no unnecessary comparisons is called.** *[nipu bhai mcq 159]*  
   (a) Binary searching  
   (b) Sequential searching  
   (c) Hashing  
   (d) None of these

7. **The average number of key comparisons required for a successful search for sequential search on n items is** *[nipu bhai mcq 169]*  
   (a) $\frac{n}{2}$  
   (b) $\frac{n-1}{2}$  
   (c) $\frac{n+1}{2}$  
   (d) None of these

8. **For a linear search in an unsorted array of n elements, what is the average case time complexity?** *[nipu bhai mcq 174]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n^2)

9. **Time complexity of binary search is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(1)

10. **What is the maximum number of comparisons binary search makes on a sorted array of 4096 elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) 11  
   (b) 4096  
   (c) 12  
   (d) 13

11. **The average successful search time taken by binary search on a sorted array of 14 items (balanced search tree, comparisons per level) is approximately** *[nipu bhai mcq clouditorg exam]*  
   (a) 3.6  
   (b) 3.0  
   (c) 3.21  
   (d) 3.4

12. **Which is the average number of key comparisons done by sequential search in the successful case for n = 99 items?** *[nipu bhai mcq clouditorg exam]*  
   (a) 49  
   (b) 99  
   (c) 100  
   (d) 50

13. **Which search works efficiently on sorted linked list?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Search  
   (b) Linear Search  
   (c) Jump Search  
   (d) Hash Search

## NP-Completeness & Computability (6)

### Previous Year Questions (1)

1. **Travelling Salesperson Problem is an example of-** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 173]*  
   (a) Polynomial-time  
   (b) NP-Complete  
   (c) NP  
   (d) NP-Hard

### Practice Questions (5)

1. **A problem in NP is NP-complete if** *[nipu bhai mcq 164]*  
   (a) It can be reduced to the 3-SAT problem in polynomial time.  
   (b) The 3-SAT problem can be reduced to it in polynomial time.  
   (c) It can be reduced to any other problem in NP in polynomial time.  
   (d) Some problem in NP can be reduced to it in polynomial time.

2. **For problems X and Y, Y is NP-complete and X reduces to Y in polynomial time. Which of the following is TRUE?** *[nipu bhai mcq 165]*  
   (a) If X can be solved in polynomial time, then so can Y  
   (b) X is NP-complete  
   (c) X is NP-hard  
   (d) X is in NP, but not necessarily NP-complete

3. **Let $\pi_A$ be a problem that belongs to the class NP. Then which one of the following is TRUE?** *[nipu bhai mcq 165]*  
   (a) There is no polynomial time algorithm for A  
   (b) If A can be solved deterministically in polynomial time, then P = NP  
   (c) If A NP-hard, then it is NP-complete  
   (d) may be undecidable

4. **Which of the following problems can be solved in polynomial time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Deciding whether a graph is 2-colourable  
   (b) Deciding whether a graph is 3-colourable  
   (c) Hamiltonian cycle  
   (d) 3-SAT

5. **If problem A is polynomial-time reducible to problem B and B is in P, then** *[nipu bhai mcq clouditorg exam]*  
   (a) A is NP-complete  
   (b) A is in P  
   (c) A is undecidable  
   (d) B is NP-hard

## String Matching & Computational Geometry (4)

### Practice Questions (4)

1. **Which of the following is NOT a string matching algorithm?** *[nipu bhai mcq 178]*  
   (a) Rabin-Karp  
   (b) Knuth-Morris-Pratt (KMP)  
   (c) Boyer-Moore  
   (d) Kruskal's Algorithm

2. **Rabin-Karp algorithm uses which technique for matching?** *[nipu bhai mcq 178]*  
   (a) Dynamic Programming  
   (b) Hashing  
   (c) Divide and Conquer  
   (d) Greedy

3. **Which of the following is solved using computational geometry algorithms?** *[nipu bhai mcq 178]*  
   (a) Convex Hull Problem  
   (b) Longest Common Subsequence  
   (c) Matrix Chain Multiplication  
   (d) Dijkstra's Algorithm

4. **The time complexity of Graham's Scan for Convex Hull is:** *[nipu bhai mcq 178]*  
   (a) O(n$^2$)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(log n)

## Parallel Algorithms & Speedup (3)

### Practice Questions (3)

1. **Which of the following problems is often solved using parallel algorithms?** *[nipu bhai mcq 178]*  
   (a) Matrix Multiplication  
   (b) Fibonacci Series  
   (c) Linear Search  
   (d) Bubble Sort

2. **Speedup in parallel algorithms is defined as:** *[nipu bhai mcq 178]*  
   (a) Ratio of parallel time / sequential time  
   (b) Ratio of sequential time / parallel time  
   (c) Parallel time × Sequential time  
   (d) Parallel time – Sequential time

3. **Amdahl's Law is related to:** *[nipu bhai mcq 179]*  
   (a) Maximum flow problem  
   (b) Limit of speedup in parallel computing  
   (c) String matching  
   (d) Sorting
