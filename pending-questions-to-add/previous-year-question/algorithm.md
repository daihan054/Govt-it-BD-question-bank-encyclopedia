<!-- TOC START -->
**Table of Contents** — 2 subtopics · 4 questions

MCQ **previous-year questions** for **Algorithm**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Sorting Algorithms (2)](#sorting-algorithms-2)
- [Complexity & Analysis (2)](#complexity--analysis-2)

<!-- TOC END -->

---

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

## Complexity & Analysis (2)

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
