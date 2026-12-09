<!-- TOC START -->
**Table of Contents** — 7 subtopics · 63 questions

MCQ **previous-year questions** for **Data Structure**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Tree & Binary Search Tree (17)](#tree--binary-search-tree-17)
- [Stack & Queue (14)](#stack--queue-14)
- [Graphs & Graph Theory (14)](#graphs--graph-theory-14)
- [Data Structure Basics (7)](#data-structure-basics-7)
- [Priority Queue & Heap (6)](#priority-queue--heap-6)
- [Linked List (4)](#linked-list-4)
- [Hashing & Hash Tables (1)](#hashing--hash-tables-1)

<!-- TOC END -->

---

## Tree & Binary Search Tree (17)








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

7. **Which traversal of a binary search tree visits keys in ascending order?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 782]*  
   (a) Preorder  
   (b) Postorder  
   (c) Inorder  
   (d) Level order

   answer: c — Inorder  
   explanation: Inorder traversal of a Binary Search Tree (BST) visits nodes in the following order: Left → Root → Right (LVR) Since all keys in the left subtree are smaller than the root and all keys in the right subtree are larger, inorder traversal visits the keys in ascending order. ``` 8 / \ 3 10 / \ 1 6 ``` Inorder Traversal: Left → Root → Right 1 → 3 → 6 → 8 → 10

8. **Which algorithm is commonly used for classification?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) K-means  
   (b) Decision tree  
   (c) PCA  
   (d) Apriori

   answer: b — Decision tree  
   explanation: Decision tree → A supervised learning algorithm widely used for both classification and regression tasks. It splits data into tree-like branches based on feature conditions to assign predefined class labels. K-means→ An unsupervised learning algorithm used for clustering data into groups based on similarity, not for classifying data into predefined labels. PCA (Principal Component Analysis) → An unsupervised technique used for dimensionality reduction and feature extraction. Apriori → An unsupervised learning algorithm used for association rule mining to find frequent itemsets in transactional datasets.

9. **Which traversal of a Binary Search Tree (BST) visits the nodes in ascending order?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 802]*  
   (a) Preorder Traversal  
   (b) Preorder Inorder  
   (c) Level-order Traversal  
   (d) Inorder Traversal

   answer: d — Inorder Traversal  
   explanation: A Binary Search Tree (BST)- তে প্রতিটি node-এর ক্ষেত্রে: Left subtree \< Root \< Right subtree Inorder traversal- এর sequence হলো: Left → Root → Right তাই BST-তে Inorder Traversal করলে nodes ascending (sorted) order-এ পাওয়া যায়। \*\*Example:\*\* ``` 50 / \ 30 70 / \ / \ 20 40 60 80 ``` \*\*Inorder:\*\* 20 → 30 → 40 → 50 → 60 → 70 → 80 - এটি ascending order। Shortcut- | BST Traversal | Pattern | Result | |---|---|---| | Preorder | Root → Left → Right | Sorted নয় | | Inorder | Left → Root → Right | Ascending order | | Postorder | Left → Right → Root | Sorted নয় | | Level-order | Level by level | Sorted নয় |

10. **Which traversal method is used to visit nodes in a tree?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Deque  
   (b) BFS  
   (c) Queue  
   (d) Stack

   answer: b — BFS  
   explanation: BFS (Breadth-First Search) is a fundamental \*\*traversal method\*\* used to systematically explore or visit all the nodes in a tree or graph level by level. When applied to a tree, it is also known as level-order traversal.

11. **Using —— order we can delete tree nodes in such a way that a child node is deleted before its parent.** *[49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Pre  
   (b) Post  
   (c) In  
   (d) None

   answer: b — Post  
   explanation: Preorder : Root->Left->Right Inorder : Left → Root → Right Postorder : Left → Right → Root Post-order traversal (Left-Right-Root) is the ideal method for deleting tree nodes because it ensures all children are removed before their parent.

12. **Alpha-Beta pruning can:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) change the final minimax result  
   (b) Only reduces the number of nodes evaluated  
   (c) increase the depth of the tree

   answer: b — Only reduces the number of nodes evaluated  
   explanation: Alpha-Beta pruning is an optimization of the Minimax algorithm used in game trees. It eliminates branches that cannot affect the final decision, thus reducing the number of nodes evaluated. It does NOT change the final minimax result; the outcome remains the same as plain minimax. It does not increase depth or branching factor; it only improves efficiency.

13. **Which one is true for a B + tree?** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) Internal nodes store only actual data  
   (b) Leaf nodes store actual data  
   (c) Does not maintain sorted data  
   (d) Retrieval of data is slower

   answer: b — Leaf nodes store actual data  
   explanation: \*\*In a B + tree:\*\* Internal nodes store keys only to guide searches. Leaf nodes store the actual data records. Data in leaf nodes is sorted, which allows fast sequential access. Retrieval is generally fast due to balanced tree structure.

14. **Which traversal will you perform to sort the elements of a binary search tree?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Preorder  
   (b) Postorder  
   (c) Inorder  
   (d) Level order

   answer: c — Inorder  
   explanation: Inorder traversal of a Binary Search Tree (BST) visits elements in ascending sorted order.

15. **A tree with K leaves has at least** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) K  
   (b) K – 1  
   (c) K + 1  
   (d) 2K

   answer: c — K + 1  
   explanation: Each leaf needs at least one internal vertex to attach to, so a tree with K leaves has at least K + 1 vertices in all (for K ≥ 2) — the K leaves plus one internal vertex joining them.

16. **Which case a suffix tree is useful for?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) Fast string search  
   (b) Minimum out  
   (c) Sorting numbers  
   (d) Graph coloring

   answer: a — Fast string search  
   explanation: A suffix tree stores every suffix of a string, so after it is built a pattern can be found in time proportional to the pattern's length. That makes it the structure for fast string searching and for substring problems.

17. **_____ method is often used to prove lower bounds in sorting.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) Recursion tree  
   (b) Master theorem  
   (c) Decision tree  
   (d) Dynamic programming

   answer: c — Decision tree  
   explanation: The decision tree (comparison tree) model is used to prove the Ω(n log n) lower bound for comparison sorting: a tree with n! leaves must have height at least log₂(n!) ≈ n log₂ n.

## Stack & Queue (14)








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

6. **What data structure would you mostly likely see in non recursive implementation of a recursive algorithm?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Stack  
   (b) Linked List  
   (c) Tree  
   (d) Queue

   answer: a — Stack  
   explanation: Recursion is implemented by the call stack, so when you rewrite a recursive algorithm without recursion you keep your own explicit stack to remember the pending work — for example in iterative tree traversal or iterative DFS.

7. **Which data structure follows the LIFO principle?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Queue  
   (b) Stack  
   (c) Linked list  
   (d) Tree

   answer: a — Queue  
   explanation: A stack is the Last-In-First-Out structure: the item pushed last is popped first, like a pile of plates. NOTE: the book keys option (a), Queue, but a queue is First-In-First-Out — the correct answer here is Stack.

8. **Which data structure is commonly used in Breadth-First Search (BFS)?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Stack  
   (b) Queue  
   (c) Heap  
   (d) Hash table

   answer: b — Queue  
   explanation: BFS → Queue DFS → Stack

9. **For BFS of a graph, we should use:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) queue  
   (b) stack  
   (c) priority queue  
   (d) stack

   answer: a — queue  
   explanation: BFS uses a queue (FIFO → First In, First Out). DFS uses stack(LIFO→Last In First Out). Priority queue: A priority queue is a specialized abstract data type that functions like a regular queue, but with a critical distinction: each element is associated with a priority value.

10. **The space complexity of a recursive algorithm is mainly due to:** *[49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) Input size  
   (b) Output size  
   (c) Variables inside loops  
   (d) Function call stack

   answer: d — Function call stack  
   explanation: Space Complexity is the total amount of memory space required by an algorithm to run to completion. Whenever a recursive function calls itself, the computer must remember where it left off in the previous call. This "memory" is stored in a special data structure called the Function Call Stack, which tracks all active function executions.

11. **To solve a problem using recursion we should use a:** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) Linked list  
   (b) stack  
   (c) queue  
   (d) array

   answer: b — stack  
   explanation: Recursion works by calling functions within functions, and each function call needs to remember its state (local variables, return address, etc.). Each recursive function call is stored in a \*\*stack\*\*, called the \*\*call stack\*\*. A new function call → \*\*Push\*\* Function returns → \*\*Pop\*\*

12. **Which data structure allows insertion at one end and deletion at the other end?** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) Stack  
   (b) Tree  
   (c) Queue  
   (d) Graph

   answer: c — Queue  
   explanation: A Queue follows FIFO (First-In-First-Out) principle: Insertion → at the rear (one end) Deletion → from the front (other end)

13. **In the breadth first search, which of the following should be used?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Stack  
   (b) Queue  
   (c) Heap  
   (d) Linked list

   answer: b — Queue  
   explanation: BFS uses a queue (FIFO) to visit nodes level by level.

14. **The data structure required to check whether an expression contains a balanced parenthesis is?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Array

   answer: a — Stack  
   explanation: Stack : Push opening brackets and pop on closing brackets to check balance. Queue: Follows FIFO, not suitable for matching pairs. Tree: Used for hierarchical data, not for parentheses checking. Array: Can store elements, but does not efficiently handle nested matching.

## Graphs & Graph Theory (14)







1. **In the ....... traversal we process all of a vertex’s descendants before we move to an adjacent vertex.** *[nipu bhai mcq 732]*  
   (a) Depth Limited  
   (b) With First  
   (c) Breadth First  
   (d) Depth First

   answer: d — Depth First  
   explanation: Depth-first search is an algorithm for traversing or searching tree or graph data structures. The algorithm starts at the root node and explores as far as possible along each branch before backtracking.

2. **A tree has exactly three vertices of degree 3, and every other vertex is a leaf (degree 1). The total number of vertices is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) 8  
   (b) 6  
   (c) 7  
   (d) 9

   answer: a — 8  
   explanation: For a tree with n vertices: Sum of degrees = 2(n−1) There are 3 vertices of degree 3 and x vertices of degree 1. Therefore, 3(3) + x(1) = 2(3+x−1) → 9 + x = 2(2 + x) → x = 5 Find the total number of vertices n = 3 + x → n = 3 + 5 = 8

3. **A control-flow graph (one connected component) has 14 edges and 11 nodes. Its cyclomatic complexity is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5  
   explanation: Cyclomatic Complexity = Edges − Nodes + 2 × Connected Components. V(G) = E − N + 2P = 14 − 11 + 2(1) = 3 + 2 = 5

4. **Which algorithm is most suitable for finding the shortest path between two vertices in an unweighted graph?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Prim's algorithm  
   (b) Depth-First Search (DFS)  
   (c) Breadth-First Search (BFS)  
   (d) Kruskal's algorithm

   answer: c — Breadth-First Search (BFS)  
   explanation: BFS (Breadth-First Search) is the most suitable algorithm for finding the shortest path between two vertices in an unweighted graph. DFS: Explores deeply before backtracking. Dijkstra's Algorithm: Shortest path in a weighted graph with non-negative edge weights. Floyd-Warshall: Shortest paths between all pairs of vertices.

5. **Which algorithm finds the shortest paths from a single source in a graph with non-negative edge weights?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Prim's algorithm  
   (b) Kruskal's algorithm  
   (c) Dijkstra's algorithm  
   (d) Binary search

   answer: c — Dijkstra's algorithm  
   explanation: Dijkstra's algorithm finds the shortest paths from a single source vertex to all other reachable vertices in a graph with non-negative edge weights.

6. **What is the maximum number of edges in a simple undirected graph with n vertices?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) (n²)  
   (b) (n (n − 1) / 2)  
   (c) (n (n + 1) / 2)  
   (d) (2n)

   answer: b — (n (n − 1) / 2)  
   explanation: In a simple undirected graph at most one edge joins any pair of distinct vertices and there are no self loops, so the maximum is the number of vertex pairs: C(n,2) = n(n−1)/2, reached by the complete graph Kn.

7. **Which algorithm is commonly used to find strongly connected components in a directed graph?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 778]*  
   (a) Prim's algorithm  
   (b) Kruskal's algorithm  
   (c) Tarjan's algorithm  
   (d) A\\* search

   answer: c — Tarjan's algorithm  
   explanation: Tarjan's Algorithm: Finds Strongly Connected Components (SCCs) in a directed graph. Prim's Algorithm: Finds a Minimum Spanning Tree (MST) in a weighted graph. Kruskal's Algorithm: Finds a Minimum Spanning Tree using edge sorting. A\\*: Finds an optimal path using cost and heuristic estimates.

8. **Which algorithm finds the shortest paths in a weighted graph with non-negative edge weights?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) BFS  
   (b) Dijkstra  
   (c) DFS  
   (d) Prim

   answer: b — Dijkstra  
   explanation: Dijkstra’s algorithm finds the shortest paths from a source vertex to all other vertices in a weighted graph with non-negative edge weights. It relies on a greedy approach that assumes adding an edge never decreases the path distance, which is why it strictly requires non-negative edge weights to guarantee correctness.

9. **A complete graph of n vertices has edges.** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) n  
   (b) n(n + 1)/2  
   (c) n(n−1)/2  
   (d) n²

   answer: c — n(n−1)/2  
   explanation: One node connect with all others nodes if node =10. Node 1 connects with other 9 node need 9. So total edge N(N-1)/2

10. **The algorithm is used to find the shortest path in a positive weighted graph.** *[49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) Prim’s  
   (b) Kruskal’s  
   (c) Dijkstra’s  
   (d) DFS

   answer: c — Dijkstra’s  
   explanation: Dijkstra’s algorithm finds the shortest path from a source to all other vertices in a graph with positive edge weights. Prim’s and Kruskal’s → for minimum spanning tree, not shortest path. DFS → explores paths but doesn’t guarantee the shortest.

11. **For a connected acyclic graph with v vertices and e edges we have:** *[49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) v = e  
   (b) v = e + 1  
   (c) v = e + 2  
   (d) v + 1 = e

   answer: b — v = e + 1  
   explanation: We Know, a connected acyclic graph number of edges e = v - 1 so, v=e + 1; Connected means → every vertex is reachable from every other vertex. Acyclic means → it has no cycle. We Know, a connected acyclic graph number of edges e = v - 1 so, vertices v = e + 1;

12. **The number of edges in a complete bipartite graph, $K_{mn}$ is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) mn  
   (b) m + n  
   (c) $m^2 + n^2$  
   (d) m! n!

   answer: a — mn  
   explanation: A complete bipartite graph Km,n K_{m,n} has two sets of vertices: ▪ First set → \*\*m vertices\*\* ▪ Second set → \*\*n vertices\*\* Every vertex in the first set is connected to \*\*every vertex in the second set.\*\* Therefore, Number of edges, $K_{mn}$ = mn

13. **The characteristic polynomial of adjacency matrix is used to study:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) chromatic number directly  
   (b) Graph spectra  
   (c) connectivity only  
   (d) planarity

   answer: b — Graph spectra  
   explanation: The characteristic polynomial of the adjacency matrix gives its eigenvalues, and the set of those eigenvalues is the graph spectrum — the subject of spectral graph theory.

14. **A simple connected planar graph with V >= 3 vertices, E edges and F faces satisfies:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) E \<= 3V - 6  
   (b) E >= 3V  
   (c) V + E = F  
   (d) F \<= V − 2

   answer: a — E \<= 3V - 6  
   explanation: For a simple connected planar graph with V ≥ 3, Euler's formula V − E + F = 2 together with the fact that every face is bounded by at least three edges gives E ≤ 3V − 6. That is why K5, with V = 5 and E = 10 > 9, cannot be planar.

## Data Structure Basics (7)







1. **Merge Sort is generally stable, while standard Quick Sort is generally not stable.** *[nipu bhai mcq 735]*  
   Which of the following options is correct? [nipu bhai mcq 735]

   (a) 1, 2 and 3 only  
   (b) 1, 2, 3 and 5 only  
   (c) 2, 3 and 4 only  
   (d) 1, 2, 3, 4 and 5

   answer: b — 1, 2, 3 and 5 only  
   explanation: 1 → True: Merge Sort = O(n log n) worst case. 2 → True: Poor pivot selection can make Quick Sort O(n²). 3 → True: Already sorted input gives Insertion Sort O(n). 4 → False: Selection Sort is O(n²), not O(n log n). 5 → True: Merge Sort is stable; standard Quick Sort is generally unstable. 24. An array contains n elements. Consider the following statements: 1. Binary Search requires the array to be sorted. 2. The worst-case time complexity of Binary Search is O(log n).

2. **Consider a sorted array containing 1024 elements. Approximately how many comparisons are required in the worst case for binary search?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 776]*  
   (a) 10  
   (b) 32  
   (c) 512  
   (d) 1024

   answer: a — 10  
   explanation: Binary Search has time complexity O(logn) Given, n = 1024 so, log₂(1024) = 10

3. **__________sort uses a divide and conquer approach.** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) Insertion  
   (b) Quick  
   (c) Bubble  
   (d) Selection

   answer: b — Quick  
   explanation: Quick sort uses a divide and conquer approach: 1\. Divide: Pick a pivot and partition the array into elements less than and greater than the pivot. 2\. Conquer: Recursively sort the two partitions. 3\. Combine: Merge partitions (implicitly done as arrays are sorted in place).

4. **Which one is correct to declare & initialize array in C?** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) int arr(5) = {1,2,3,4,5};  
   (b) int arr[5] = {1,2,3,4,5};  
   (c) int arr() = 1,2,3,4,5;  
   (d) Array arr(5) = {1,2,3,4,5};

   answer: b — int arr[5] = {1,2,3,4,5};  
   explanation: In C an array is declared with square brackets and initialised with a brace-enclosed list: `int arr[5] = {1,2,3,4,5};`. Round brackets are for function calls, and the list must be inside braces.

5. **How will you declare an array (Arr) of four pointers to float?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) float Arr[4];  
   (b) (float) Arr[4];  
   (c) float \\*Arr[4];  
   (d) Ptr (float) Arr[4];

   answer: c — float \\*Arr[4];  
   explanation: Due to operator precedence, array subscript brackets `[]` bind tighter than the pointer dereference operator `\*`. Therefore, `float \*Arr[4];` declares `Arr` as an array of 4 elements, where each element is a pointer to a `float`. ```c float \*Arr[4]; ``` This means: - Arr → an \*\*array\*\* - [4] → contains \*\*4 elements\*\* - \\* → each element is a \*\*pointer\*\* - float → each pointer points to a \*\*float\*\* So: Arr[0] → float pointer Arr[1] → float pointer Arr[2] → float pointer Arr[3] → float pointer \*\*Remember:\*\* ```c float Arr[4]; → Array of 4 floats float \*Arr[4]; → Array of 4 pointers to float float (\*Arr)[4]; → Pointer to an array of 4 floats ```

6. **A programmable logic array is mainly used for:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) Custom sequential circuits  
   (b) Memory  
   (c) Custom combinational circuits  
   (d) Fixed logic

   answer: c — Custom combinational circuits  
   explanation: A PLA consists of programmable AND gates followed by programmable OR gates. Because it lacks feedback paths or memory storage elements (like flip-flops), it is specifically designed to implement customized sum-of-products combinational logic functions. \*\*A PLA contains:\*\* ▪ Programmable AND array ▪ Programmable OR array

7. **Which dynamic programming approach starts solving from the smallest sub problems?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Greedy approach  
   (b) Recursive approach  
   (c) Top-down approach  
   (d) Bottom-up approach

   answer: d — Bottom-up approach  
   explanation: Bottom-up starts from smallest subproblems. (a) Greedy makes the best choice at each step. (b) In DP recursion is commonly used for Top-down approach. (c) Top-down starts with the big problem and breaks it into smaller problems. (d) Bottom-up starts from the smallest/simple problems and gradually builds the answer to the bigger problem.

## Priority Queue & Heap (6)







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

4. **Which data structure is most suitable for implementing a priority queue efficiently?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Heap  
   (b) Stack  
   (c) Ordinary array only  
   (d) Linked list only

   answer: a — Heap  
   explanation: The binary heap (or simply heap) is the most suitable and widely used data structure for implementing a priority queue efficiently.

5. **For a n-element min-Heap:** *[49th Special BCS (Computer Science) nipu bhai mcq 828]*  
   (a) The smallest element can be found anywhere in the heap  
   (b) It is a type of binary search tree  
   (c) Accessing an arbitrary element is an O(n) operation  
   (d) The largest element is always at the root

   answer: c — Accessing an arbitrary element is an O(n) operation  
   explanation: Min-Heap property: In a min-Heap, the smallest element is always at the root (not anywhere in the heap). So (a) is incorrect. \*\*Heap vs. BST:\*\* A heap is a complete binary tree but not a binary search tree. In a BST, left \\< root \\< right, but heaps only enforce parent ≤ children. So (b) is incorrect. If we want to find a specific element, we may need to search the entire heap, which takes O(n) time. Largest element in min-Heap: The largest element is not at the root; it could be anywhere among the leaves. So (d) is incorrect.

6. **Which sorting algorithm below is not comparison based?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) Merge sort  
   (b) Heap sort  
   (c) Counting sort  
   (d) Quick sort

   answer: c — Counting sort  
   explanation: Counting Sort is not comparison-based. It sorts elements by counting the frequency of each value rather than comparing elements. \*\*Non-comparison sorting:\*\* Counting Sort, Radix Sort, Bucket Sort.

## Linked List (4)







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

4. **What is the term commonly used for inserting a new node at the beginning of a singly linked list?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n²)

   answer: a — O(1)  
   explanation: It is also called head insertion. newNode ⇒ next = head; head = newNode; It takes constant time O(1), because we don’t need to travel through the list.

## Hashing & Hash Tables (1)

1. **The average search time for a hash table using separate chaining with a load factor α is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) O (1 + α)  
   (b) O (α2)  
   (c) O (log α)  
   (d) O (α)

   answer: a — O (1 + α)  
   explanation: With separate chaining the expected chain length is the load factor α, so an average search costs one hash computation plus a walk of α entries — O(1 + α).
