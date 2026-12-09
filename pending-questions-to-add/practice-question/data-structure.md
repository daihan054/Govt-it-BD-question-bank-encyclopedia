<!-- TOC START -->
**Table of Contents** — 6 subtopics · 36 questions

MCQ **practice questions** for **Data Structure**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Stack & Queue (13)](#stack--queue-13)
- [Data Structure Basics (10)](#data-structure-basics-10)
- [Tree & Binary Search Tree (7)](#tree--binary-search-tree-7)
- [Graphs & Graph Theory (4)](#graphs--graph-theory-4)
- [Hashing & Hash Tables (1)](#hashing--hash-tables-1)
- [Linked List (1)](#linked-list-1)

<!-- TOC END -->

---

## Stack & Queue (13)







1. **Suppose that a process is in 'BLOCKED' state waiting for some I/O service. When the service is completed, it goes to the** *[nipu bhai mcq 545]*  
   (a) RUNNING state  
   (b) READY state  
   (c) SUSPENDED state  
   (d) TERMINATED state

   answer: b — READY state  
   explanation: When process in blocked state waiting for some I/O services, whenever the services is completed it goes in the ready queue of the ready state.

2. **A FIFO replacement algorithm associates with each page the** *[nipu bhai mcq 570]*  
   (a) time it was brought into memory  
   (b) size of the page in memory  
   (c) page after and before it  
   (d) all of the mentioned

   answer: a — time it was brought into memory  
   explanation: FIFO records, for each page, the time it was brought into memory, and evicts the one that has been resident longest.

3. **Suppose that the head of a moving head disk with 192 tracks, numbered 0 to 191, is currently serving a request at track 80 and has just finished at track 62. The queue of the request is kept in the FIFO order: 119, 58, 114, 28, 111, 55, 103, 30, 75. What is the total number of tracks traversed by head movements needed to satisfy these request for the Elevator disk-scheduling algorithms?** *[nipu bhai mcq 579]*  
   (a) 143  
   (b) 130  
   (c) 177  
   (d) 547

   answer: d — 547  
   explanation: Total number of tracks traversed ⇒ (119 – 80) + (119 – 58) + (114 – 58) + (114 – 28) + (111 – 28) + (111 – 55) + (103 – 55) + (103 – 30) + (75 – 30) ⇒ 39 + 61 + 56 + 86 + 83 + 56 + 48 + 73 + 45 ⇒ 547 tracks

4. **The processes that are residing in main memory and are ready and waiting to execute are kept on a list called ________** *[nipu bhai mcq 584]*  
   (a) job queue  
   (b) ready queue  
   (c) execution queue  
   (d) process queue

   answer: b — ready queue  
   explanation: Processes in main memory that are ready and waiting for the CPU are held on the ready queue. The job queue holds all processes in the system.

5. **Ready queue contains:** *[nipu bhai mcq 585]*  
   (a) Blocked processes  
   (b) Terminated processes  
   (c) I/O-bound processes  
   (d) Ready-to-run processes

   answer: d — Ready-to-run processes  
   explanation: The ready queue contains processes that are prepared to run, but the CPU is currently busy with other tasks.

6. **Bounded capacity and Unbounded capacity queues are referred to as ________** *[nipu bhai mcq 590]*  
   (a) Programmed buffering  
   (b) Automatic buffering  
   (c) User defined buffering  
   (d) No buffering

   answer: b — Automatic buffering  
   explanation: Bounded capacity and Unbounded capacity queues are referred to as Automatic buffering. Buffer capacity of the Bounded capacity queue is finite length and buffer capacity of the Unbounded queue is infinite.

7. **Which of the following data structures is linear type?** *[nipu bhai mcq 728]*  
   (a) Stack  
   (b) Graph  
   (c) Trees  
   (d) Binary tree

   answer: a — Stack  
   explanation: Examples of linear data structures are List, Queue, Stack, Array etc. Examples of non linear data structure are Graph, Map, Tree.

8. **Process of inserting an element in stack is called ______** *[nipu bhai mcq 728]*  
   (a) Create  
   (b) Push  
   (c) Evaluation  
   (d) Pop

   answer: b — Push  
   explanation: Push operation allows users to insert elements in stack. If stack is filled completely and trying to perform push operation stack – overflow can happen.

9. **In a stack, if a user tries to remove an element from empty stack it is called ______** *[nipu bhai mcq 728]*  
   (a) Underflow  
   (b) Empty collection  
   (c) Overflow  
   (d) Garbage Collection

   answer: a — Underflow  
   explanation: Underflow occurs when the user performs a pop operation on an empty stack. Overflow occurs when the stack is full and the user performs a push operation. Garbage Collection is used to recover the memory occupied by objects that are no longer used.

10. **What is the value of the postfix expression 6 3 2 4 + – \\*:** *[nipu bhai mcq 729]*  
   (a) 1  
   (b) 40  
   (c) 74  
   (d) -18

   answer: d — -18  
   explanation: Postfix Expression is (6+(3-(2\\*4))) which results -18 as output.

11. **The data structure required to check whether an expression contains balanced parenthesis is?** *[nipu bhai mcq 729]*  
   (a) Stack  
   (b) Queue  
   (c) Array  
   (d) Tree

   answer: a — Stack  
   explanation: Stack check the balances parenthesis which is correct or not

12. **Stack A has the entries a, b, c (with a on top). Stack B is empty. An entry popped out of stack A can be printed immediately or pushed to stack B. An entry popped out of the stack B can be only be printed. In this arrangement, which of the following permutations of a, b, c are not possible?** *[nipu bhai mcq 729]*  
   (a) b a c  
   (b) b c a  
   (c) c a b  
   (d) a b c

   answer: c — c a b  
   explanation: \*\*Solution:\*\* Pop a from stack A Push a to stack B Pop b from stack A Push b to stack B Print c from stack A Now, printing a will not be possible. 143. Consider the following sequence of operations on an empty stack. Push(54); push(52); pop(); push(55); push(62); s=pop(); Consider the following sequence of operations on an empty queue. enqueue(21);enqueue(24);dequeue();enqueue(28);enqueue(32);q=dequeue(); The value of s+q is ______. [nipu bhai mcq 729] a) 86 b) 68 c) 24 d) 94 Ans: a Stack Push(54) → [54] Push(52) → [54, 52] Pop() → removes 52 Push(55) → [54, 55] Push(62) → [54, 55, 62] s = Pop() → s = 62 Queue Enqueue(21) → [21] Enqueue(24) → [21, 24] Dequeue() → removes 21 Enqueue(28) → [24, 28] Enqueue(32) → [24, 28, 32] q = Dequeue() → q = 24 Therefore, s + q = 62 + 24 = 86 144. Consider the following operation performed on a stack of size 5. Push(1); Pop(); Push(2); Push(3); Pop(); Push(4); Pop(); Pop(); Push(5); After the completion of all operation, the number of elements present in stack are [nipu bhai mcq 730] a) 1 b) 2 c) 3 d) 4 Ans: a

13. **A linear list of elements in which deletion can be done from one end (front) and insertion can take place only at the other end (rear) is known as a ?** *[nipu bhai mcq 730]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) Linked list

   answer: a — Queue  
   explanation: Linear list of elements in which deletion is done at front side and insertion at rear side is called Queue. In stack we will delete the last entered element first.

## Data Structure Basics (10)

1. **UNIVAC is** *[nipu bhai mcq 713]*  
   (a) Universal Automatic Computer  
   (b) Universal Array Computer  
   (c) Unique Automatic Computer  
   (d) Unvalued Automatic Computer

   answer: a — Universal Automatic Computer  
   explanation: UNIVAC (Universal Automatic Computer) is a line of electronic digital stored-program computers starting with the products of the Eckert–Mauchly Computer Corporation. Later the name was applied to a division of the Remington Rand company and successor organizations.

2. **VGA is** *[nipu bhai mcq 715]*  
   (a) Video Graphics Array  
   (b) Visual Graphics Array  
   (c) Volatile Graphics Array  
   (d) Video Graphics Adapter

   answer: a — Video Graphics Array  
   explanation: Short for Video Graphics Adapter or Video Graphics Array, VGA is a popular display standard developed by IBM and introduced in 1987. VGA provides 640 x 480 resolution color display screens with a refresh rate of 60 Hz and 16 colors displayed at a time. If the resolution is lowered to 320 x 200, 256 colors are shown

3. **What is an array?** *[nipu bhai mcq 720]*  
   (a) An array is a collection of variables that are of the dissimilar data type.  
   (b) An array is a collection of variables that are of the same data type.  
   (c) An array is not a collection of variables that are of the same data type.  
   (d) None of the above.

   answer: b — An array is a collection of variables that are of the same data type.  
   explanation: An array is a group of variables of the same data type stored one after another under a single name, each reached by its index. Mixing different types in one array is not allowed — for that you use a structure.

4. **What is right way to Initialization array?** *[nipu bhai mcq 720]*  
   (a) int num[6] = { 2, 4, 12, 5, 45, 5 } ;  
   (b) int n{} = { 2, 4, 12, 5, 45, 5 } ;  
   (c) int n{6} = { 2, 4, 12 } ;  
   (d) int n(6) = { 2, 4, 12, 5, 45, 5 } ;

   answer: a — int num[6] = { 2, 4, 12, 5, 45, 5 } ;  
   explanation: `int num[6] = { 2, 4, 12, 5, 45, 5 };` is the valid form: square brackets give the size and a brace-enclosed list gives the initial values. Braces or round brackets in place of `[ ]` are not legal C.

5. **An array elements are always stored in ________ memory locations.** *[nipu bhai mcq 720]*  
   (a) Sequential  
   (b) Random  
   (c) Sequential and Random  
   (d) None of the above

   answer: a — Sequential  
   explanation: The elements of an array are always placed in consecutive (sequential) memory locations. That is exactly why the address of any element can be worked out from the base address and the index, which makes indexing so fast.

6. **Which of the following best distinguishes a subarray from a subsequence of a 1-D array?** *[nipu bhai mcq 722]*  
   (a) Subarrays preserve the original order, subsequences need not.  
   (b) Subarrays are contiguous slices, subsequences can skip elements.  
   (c) All subarrays are subsequences, but not all subsequences are subarrays.  
   (d) Both b and c.

   answer: d — Both b and c.  
   explanation: A subarray is always contiguous — it includes elements in a continuous block. A subsequence allows skipping elements but still preserves order. Every subarray is also a subsequence, but not every subsequence is a subarray.

7. **In C, if you pass an array as an argument to a function, what actually gets passed?** *[nipu bhai mcq 723]*  
   (a) Value of elements in array  
   (b) First element of the array  
   (c) Base address of the array  
   (d) Address of the last element of array

   answer: c — Base address of the array  
   explanation: The statement 'C' is correct. When we pass an array as a function argument, the base address of the array will be passed.

8. **What is the output of the following code?** *[nipu bhai mcq 724]*  
   ```c
   #include <stdio.h>
   int main() {
   int a[2][3] = {
   {1, 2, 3},
   {4, 5, 6}
   };
   int (*p)[3] = a;
   printf("%d %d %d", **p, *(*(p + 1) + 2), *(*p + 1));
   return 0;
   }
   ```

   (a) 1 5 21 5 2  
   (b) 1 6 21 6 2  
   (c) 4 6 24 6 2  
   (d) 1 6 31 6 3

   answer: b — 1 6 21 6 2  
   explanation: Here, int (\\*p)[3] = a; means p is a pointer to an array of 3 integers. So, p points to the first row of the 2D array. The array is: a[0][0] = 1, a[0][1] = 2, a[0][2] = 3 a[1][0] = 4, a[1][1] = 5, a[1][2] = 6 Now, \\*\\*p means first row, first element. So, \\*\\*p = a[0][0] = 1 Next, ((p + 1) + 2) Here, p + 1 moves to the second row. So, \\*(p + 1) represents row 1. Then, \\*(p + 1) + 2\\* points to a[1][2] So, ((p + 1) + 2) = a[1][2] = 6 Next, \\*(\\*p + 1) Here, \\*p represents the first row. So, \\*p + 1 points to a[0][1] Therefore, \\*(\\*p + 1) = a[0][1] = 2 \*\*Output : 1 6 2\*\*

9. **The Worst case occur in linear search algorithm when ______** *[nipu bhai mcq 727]*  
   (a) Item is somewhere in the middle of the array  
   (b) Item is not in the array at all  
   (c) Item is the last element in the array  
   (d) Item is the last element in the array or is not there at all

   answer: d — Item is the last element in the array or is not there at all  
   explanation: The Worst case occur in linear search algorithm when Item is the last element in the array or is not there at all.

10. **Which of the following data structure can’t store the nonhomogeneous data elements?** *[nipu bhai mcq 728]*  
   (a) Arrays  
   (b) Stacks  
   (c) Records  
   (d) None of the above

   answer: a — Arrays  
   explanation: An array stores elements of one single data type, so it cannot hold non-homogeneous (mixed-type) data. A record (structure) is built exactly for mixed types, and a stack can be implemented over any element type.

## Tree & Binary Search Tree (7)






1. **Which of the following is a hierarchical file organization?** *[nipu bhai mcq 590]*  
   (a) Single-level directory  
   (b) Two-level directory  
   (c) Tree-structured directory  
   (d) None of the above

   answer: c — Tree-structured directory  
   explanation: A tree-structured directory allows directories and subdirectories in a hierarchical manner, making file management easier.

2. **Which of the following symbols table implementation is based on the property of locality of reference?** *[nipu bhai mcq 617], [nipu bhai mcq 628]*  
   (a) Hash table  
   (b) Search tree  
   (c) Self-organizing list  
   (d) Linear list

   answer: c — Self-organizing list  
   explanation: A self-organizing list is a list that reorders its element based on some self-organizing heuristic to improve average access time. It takes nearly constant time for element access in the best case.

3. **Consider a syntax directed translation scheme. If the value of an attribute of a node is a function of the attributes of its children, then the attribute is called a** *[nipu bhai mcq 622], [nipu bhai mcq 632]*  
   (a) Canonical attribute  
   (b) Synthesized attribute  
   (c) Inherited attribute  
   (d) None of the above

   answer: a — Canonical attribute  
   explanation: A synthesized attribute is an attribute of the non- terminal on the left-hand-side of a production. These attributes represent information that is being passed yp by the parse tree.

4. **In a binary tree with n nodes, every node has an odd number of descendants. Every node is considered to be its own descendant. What is the number of nodes in the tree that have exactly one child?** *[nipu bhai mcq 658]*  
   (a) 0  
   (b) 1  
   (c) (n – 1)/2  
   (d) n – 1

   answer: a — 0  
   explanation: Suppose some node had exactly one child. Its descendant count would be 1 (itself) plus the descendant count of that one child, and the child's count is odd, so the node's count would be even — which breaks the given condition that every node has an odd number of descendants. Hence no such node can exist and the answer is 0.

5. **Which algorithm is commonly used for image classification in supervised learning?** *[nipu bhai mcq 693]*  
   (a) Linear regression  
   (b) Decision tree  
   (c) k-Nearest Neighbors (k-NN)  
   (d) All of the above

   answer: d — All of the above  
   explanation: Linear regression (for regression tasks), decision trees, and k-NN can all be applied in image classification depending on feature representation.

6. **Which deep learning model is most suitable for sequential data like text or speech?** *[nipu bhai mcq 694]*  
   (a) CNN  
   (b) RNN  
   (c) Decision Tree  
   (d) Random Forest

   answer: b — RNN  
   explanation: RNNs are designed to handle sequential data, maintaining memory of previous inputs.

7. **Which of the following is a generative AI application?** *[nipu bhai mcq 694]*  
   (a) ChatGPT  
   (b) Random Forest  
   (c) k-Means Clustering  
   (d) Decision Tree

   answer: a — ChatGPT  
   explanation: Generative AI creates new content and ChatGPT generates human-like text.

## Graphs & Graph Theory (4)






1. **The resource allocation graph is not applicable to a resource allocation system ________** *[nipu bhai mcq 589]*  
   (a) with multiple instances of each resource type  
   (b) with a single instance of each resource type  
   (c) single & multiple instances of each resource type  
   (d) none of the mentioned

   answer: a — with multiple instances of each resource type  
   explanation: A resource allocation graph detects deadlock reliably only with a single instance of each resource type; with multiple instances a cycle no longer proves deadlock, so the graph does not apply.

2. **A non-planar graph with minimum number of vertices has** *[nipu bhai mcq 658]*  
   (a) 9 edges, 6 vertices  
   (b) 6 edges, 4 vertices  
   (c) 10 edges, 5 vertices  
   (d) 9 edges, 5 vertices

   answer: c — 10 edges, 5 vertices  
   explanation: The smallest non-planar graph is K5, the complete graph on 5 vertices, which has 5 × 4 / 2 = 10 edges. By Kuratowski's theorem every non-planar graph contains a K5 or a K3,3; K3,3 needs 6 vertices, so K5 with its 5 vertices and 10 edges is the minimum.

3. **Maximum number of edges in a n-node undirected graph without self loops is** *[nipu bhai mcq 658]*  
   (a) n²  
   (b) n(n – 1)/2  
   (c) n – 1  
   (d) (n + 1)(n)/2

   answer: b — n(n – 1)/2  
   explanation: In a simple undirected graph with no self loops, every pair of distinct vertices can carry at most one edge, so the maximum number of edges is the number of pairs you can pick from n vertices: C(n, 2) = n(n − 1)/2. That maximum is reached by the complete graph Kn.

4. **The degree sequence of a simple graph is the sequence of the degrees of the nodes in the graph in decreasing order. Which of the following sequences can not be the degree sequence of any graph?** *[nipu bhai mcq 658]*  
   I. 7.6.5.4.4.3.2.1
   II. 6.6.6.6.3.3.2.2
   III. 7, 6, 6, 4, 4, 3, 2, 2
   IV 8.7.7.6, 4.2.1.1

   (a) I and II  
   (b) III and IV  
   (c) IV only  
   (d) II and IV

   answer: d — II and IV  
   explanation: Sequence IV (8, 7, 7, 6, 4, 2, 1, 1) is impossible because it lists 8 vertices while claiming a vertex of degree 8 — in a simple graph on 8 vertices no degree can exceed 7. Sequence II (6, 6, 6, 6, 3, 3, 2, 2) also fails: each of the four degree-6 vertices can use at most 3 edges inside that group of four, so each still needs 3 edges going to the other four vertices, demanding 12 edge-ends there, while those four vertices offer only 3 + 3 + 2 + 2 = 10. Sequences I and III are both realisable, so the answer is II and IV.

## Hashing & Hash Tables (1)








1. **Which process converts plaintext into ciphertext?** *[nipu bhai mcq 520]*  
   (a) Decryption  
   (b) Encryption  
   (c) Hashing only  
   (d) Routing

   answer: b — Encryption  
   explanation: Encryption transforms plaintext into ciphertext.

## Linked List (1)

1. **Elements in an array are accessed ______** *[nipu bhai mcq 728]*  
   (a) randomly  
   (b) sequentially  
   (c) exponentially  
   (d) logarithmically

   answer: a — randomly  
   explanation: Elements in an array are accessed randomly. In Linked lists, elements are accessed sequentially.
