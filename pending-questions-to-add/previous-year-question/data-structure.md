<!-- TOC START -->
**Table of Contents** — 6 subtopics · 19 questions

MCQ **previous-year questions** for **Data Structure**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Tree & Binary Search Tree (6)](#tree--binary-search-tree-6)
- [Stack & Queue (5)](#stack--queue-5)
- [Linked List (3)](#linked-list-3)
- [Priority Queue & Heap (3)](#priority-queue--heap-3)
- [Graphs & Graph Theory (1)](#graphs--graph-theory-1)
- [Data Structure Basics (1)](#data-structure-basics-1)

<!-- TOC END -->

---

## Tree & Binary Search Tree (6)



1. **Which one is a supervised learning algorithm?** *[49th Special BCS nipu bhai mcq 688]*  
   (a) K-means  
   (b) Decision Tree  
   (c) Apriori  
   (d) DBSCAN

   answer: b — Decision Tree  
   explanation: Decision Tree is a supervised learning algorithm because it uses labeled data. K-means and DBSCAN are unsupervised clustering algorithms. Apriori is an association rule mining algorithm.

2. **To represent hierarchical relationships between elements, which data structure is suitable?** *[nipu bhai mcq 731]*  
   (a) Graph  
   (b) Tree  
   (c) Dequeue  
   (d) Priority

   answer: b — Tree  
   explanation: A tree stores data as a root with branches of children, which is exactly the shape of a hierarchy — like a company's organisation chart or a file system's folders. A graph is more general and has no single root, while a queue and a priority queue are linear.

3. **Tree is more suitable for represent hierarchical relationships. Its store data hierarchically in memory.** *[nipu bhai mcq 731]*  
   Evaluate the following and choose the correct answer.
   a/b+c\*d where a=4, b=2, c=2, d=1. [nipu bhai mcq 731]

   (a) 1  
   (b) 4  
   (c) 5  
   (d) 2

   answer: b — 4  
   explanation: \\* and / have higher priority. Hence, they are evaluated first. Then, + is evaluated. Hence, 2+2=4.

4. **The following numbers are inserted into an empty binary search tree in the given order: 10, 1, 3, 5, 15, 12, 16. What is the height of the binary search tree (the height is the maximum distance of a leaf node from the root)?** *[nipu bhai mcq 732]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 6

   answer: b — 3  
   explanation: ``` 10 / \ 1 15 \ / \ 3 12 16 \ 5 ``` So, height of the tree is 3, option (B) is correct.

5. **A binary search tree (BST) is constructed by inserting the following sequence of keys one by one into an initially empty BST:** *[nipu bhai mcq 762]*  
   15, 10, 20, 8, 12, 18, 25
   **What is the post-order traversal sequence of the resulting binary search tree?**
   **Options:** [nipu bhai mcq 762]

   (a) 8, 12, 10, 18, 25, 20, 15  
   (b) 8, 10, 12, 15, 18, 20, 25  
   (c) 15, 10, 8, 12, 20, 18, 25  
   (d) 8, 12, 18, 25, 10, 20, 15

   answer: a — 8, 12, 10, 18, 25, 20, 15  
   explanation: i. Tree Construction: Insert 15 (Root) Insert 10 (Left child of 15), 20 (Right child of 15) Insert 8 (Left child of 10), 12 (Right child of 10) Insert 18 (Left child of 20), 25 (Right child of 20) ii. Structure: Root: 15 Left subtree root: 10 (Children: Left 8 , Right 12 ) Right subtree root: 20 (Children: Left 18 , Right 25 ) iii. Post-order Traversal (Left, Right, Root): Left Subtree of 15 → Left (8), Right (12), Root (10) → [8, 12, 10] Right Subtree of 15 →Left (18), Right (25), Root (20) → [18, 25, 20] Root → [15] Combined Post-order: 8, 12, 10, 18, 25, 20, 15

6. **Keys 8, 3, 10, 1, 6, 14 are inserted in this order into an initially empty BST. The preorder traversal is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 770]*  
   (a) 1, 3, 6, 8, 10, 14  
   (b) 8, 3, 1, 6, 10, 14  
   (c) 1, 6, 3, 14, 10, 8  
   (d) 8, 3, 10, 1, 6, 14

   answer: b — 8, 3, 1, 6, 10, 14  
   explanation: Preorder follows: Root → Left → Right = 8, 3, 1, 6, 10, 14 ``` 8 / \ 3 10 / \ \ 1 6 14 ```

## Stack & Queue (5)



1. **____ replaces the page that has not been used for the longest time:** *[49th Special BCS nipu bhai mcq 572], [49th Special BCS nipu bhai mcq 582]*  
   (a) MRU  
   (b) LRU  
   (c) FIFO  
   (d) LIFO

   answer: b — LRU  
   explanation: LRU (Least Recently Used) evicts the page that has gone unreferenced for the longest time, on the assumption that what has not been used lately will not be needed soon.

2. **Circular Queue is also known as ______** *[nipu bhai mcq 731]*  
   (a) Ring Buffer  
   (b) Square Buffer  
   (c) Rectangle Buffer  
   (d) Curve Buffer

   answer: a — Ring Buffer  
   explanation: The another name of the circular queue is Ring buffer.

3. **If the elements “A”, “B”, “C” and “D” are placed in a queue and are deleted one at a time, in what order will they be removed?** *[nipu bhai mcq 731]*  
   (a) ABCD  
   (b) DCBA  
   (c) DCAB  
   (d) ABDC

   answer: a — ABCD  
   explanation: Queue follows FIFO approach. i.e. First in First Out Approach. So, the order of removal elements are ABCD.

4. **The infix expression A + (B - C)\\* D is correctly represented in prefix notation as** *[nipu bhai mcq 732]*  
   (a) A + B − C \\* D  
   (b) + A \\* − B C D  
   (c) A B C − D \\* +  
   (d) A + B C − D \\*

   answer: b — + A \\* − B C D  
   explanation: Given Expression = A + (B - C)\\* D \*\*Prefix Notation:\*\* A + (- B C) \\* D A + (\\* - B C D) + A \\* - B C D Option(B) is correct.

5. **Which of the following statements is true ?** *[nipu bhai mcq 751]*  
   (a) ROM is a Read / Write memory  
   (b) PC points to the last instruction that was executed  
   (c) Stack works on the principle of LIFO  
   (d) All of above

   answer: c — Stack works on the principle of LIFO  
   explanation: A stack is last-in-first-out: the item pushed most recently is the first one popped. The other two statements are wrong — ROM is read-only, and the program counter points to the next instruction, not the last one executed.

## Linked List (3)


1. **The concatenation of two list can performed in O(1) time. Which of the following variation of linked list can be used?** *[nipu bhai mcq 731]*  
   (a) Singly linked list  
   (b) Doubly linked list  
   (c) Circular doubly linked list  
   (d) Array implementation of list

   answer: c — Circular doubly linked list  
   explanation: We can easily concatenate two lists in O (1) time using singly or doubly linked list, provided that we have a pointer to the last node at least one of the lists. But in case of circular doubly linked lists, we will break the link in both the lists and hook them together. Thus circular doubly linked list concatenates two lists in O (1) time.

2. **Linked list is considered as an example of ___________ type of memory allocation.** *[nipu bhai mcq 731]*  
   (a) Dynamic  
   (b) Static  
   (c) Compile time  
   (d) Heap

   answer: a — Dynamic  
   explanation: As memory is allocated at the run time.

3. **What differentiates a circular linked list from a normal linked list?** *[nipu bhai mcq 731]*  
   (a) You cannot have the ‘next’ pointer point to null in a circular linked list  
   (b) It is faster to traverse the circular linked list  
   (c) You may or may not have the ‘next’ pointer point to null in a circular linked list  
   (d) Head node is known in circular linked list

   answer: c — You may or may not have the ‘next’ pointer point to null in a circular linked list  
   explanation: The ‘next’ pointer points to null only when the list is empty, otherwise it points to the head of the list. Every node in circular linked list can be a starting point(head).

## Priority Queue & Heap (3)


1. **Which of the following is not true about comparison-based sorting algorithms?** *[nipu bhai mcq 734]*  
   (a) The minimum possible time complexity of a comparison-based sorting algorithm is O(n(log(n)) for a random input array  
   (b) Any comparison based sorting algorithm can be made stable by using position as a criteria when two elements are compared  
   (c) Counting Sort is not a comparison based sorting algorithm  
   (d) Heap Sort is not a comparison based sorting algorithm.

   answer: d — Heap Sort is not a comparison based sorting algorithm.  
   explanation: Heap Sort is a comparison-based sorting algorithm, as it relies on comparing elements to maintain the heap property. Hence, the statement “Heap Sort is not a comparison-based sorting algorithm” is false, making it the correct answer.

2. **Which of the following sorting algorithms is typically NOT considered 'in-place'?** *[nipu bhai mcq 734]*  
   (a) Selection Sort  
   (b) Heap Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort  
   explanation: Merge Sort generally requires O(N) auxiliary space for merging, making it not truly in-place.

3. **Which of the following sorting algorithms is considered 'stable'?** *[nipu bhai mcq 735]*  
   (a) Quick Sort  
   (b) Heap Sort  
   (c) Insertion Sort  
   (d) Selection Sort

   answer: c — Insertion Sort  
   explanation: A stable sorting algorithm preserves the relative order of equal elements. Insertion Sort is stable.

## Graphs & Graph Theory (1)


1. **In the ....... traversal we process all of a vertex’s descendants before we move to an adjacent vertex.** *[nipu bhai mcq 732]*  
   (a) Depth Limited  
   (b) With First  
   (c) Breadth First  
   (d) Depth First

   answer: d — Depth First  
   explanation: Depth-first search is an algorithm for traversing or searching tree or graph data structures. The algorithm starts at the root node and explores as far as possible along each branch before backtracking.

## Data Structure Basics (1)


1. **Merge Sort is generally stable, while standard Quick Sort is generally not stable.** *[nipu bhai mcq 735]*  
   Which of the following options is correct? [nipu bhai mcq 735]

   (a) 1, 2 and 3 only  
   (b) 1, 2, 3 and 5 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3, 4 and 5

   answer: b — 1, 2, 3 and 5 only  
   explanation: 1 → True: Merge Sort = O(n log n) worst case. 2 → True: Poor pivot selection can make Quick Sort O(n²). 3 → True: Already sorted input gives Insertion Sort O(n). 4 → False: Selection Sort is O(n²), not O(n log n). 5 → True: Merge Sort is stable; standard Quick Sort is generally unstable. 24. An array contains n elements. Consider the following statements: 1. Binary Search requires the array to be sorted. 2. The worst-case time complexity of Binary Search is O(log n).
