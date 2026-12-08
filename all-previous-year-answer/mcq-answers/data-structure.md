<!-- TOC START -->
**Table of Contents** — 8 subtopics · 401 questions

- [Tree & Binary Search Tree (113)](#tree--binary-search-tree-113)
  - [Previous Year Questions (27)](#previous-year-questions-27)
  - [Practice Questions (86)](#practice-questions-86)
- [Stack & Queue (103)](#stack--queue-103)
  - [Previous Year Questions (40)](#previous-year-questions-40)
  - [Practice Questions (63)](#practice-questions-63)
- [Data Structure Basics (57)](#data-structure-basics-57)
  - [Core Data Structure Concepts (56)](#core-data-structure-concepts-56)
    - [Previous Year Questions (27)](#previous-year-questions-27-1)
    - [Practice Questions (29)](#practice-questions-29)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
    - [Previous Year Questions (1)](#previous-year-questions-1)
- [Linked List (36)](#linked-list-36)
  - [Previous Year Questions (14)](#previous-year-questions-14)
  - [Practice Questions (22)](#practice-questions-22)
- [Hashing & Hash Tables (30)](#hashing--hash-tables-30)
  - [Previous Year Questions (3)](#previous-year-questions-3)
  - [Practice Questions (27)](#practice-questions-27)
- [Graphs & Graph Theory (30)](#graphs--graph-theory-30)
  - [Practice Questions (30)](#practice-questions-30)
- [Priority Queue & Heap (20)](#priority-queue--heap-20)
  - [Previous Year Questions (4)](#previous-year-questions-4)
  - [Practice Questions (16)](#practice-questions-16)
- [Data Structures & Algorithms (12)](#data-structures--algorithms-12)
  - [Core Data Structures & Algorithms Concepts (11)](#core-data-structures--algorithms-concepts-11)
    - [Previous Year Questions (11)](#previous-year-questions-11)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1-1)
    - [Previous Year Questions (1)](#previous-year-questions-1-1)

<!-- TOC END -->

---

## Tree & Binary Search Tree (113)

### Previous Year Questions (27)

1. **Which traversal of a Binary Search Tree (BST) visits the nodes in ascending order?** *[Senior Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Preorder Traversal  
   (b) Preorder Inorder  
   (c) Level-order Traversal  
   (d) Inorder Traversal

   answer: d — Inorder Traversal
   explanation: Left, root, right visits BST keys in ascending order.

2. **Which traversal method is used to visit nodes in a tree?** *[Senior Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Deque  
   (b) BFS  
   (c) Queue  
   (d) Stack

   answer: b — BFS
   explanation: BFS (level-order) is a traversal method; the others are data structures.

3. **Given a binary tree with root 10, left subtree rooted at 5, and right subtree rooted at 15, which of the following is the post-order traversal?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) 10, 5, 15  
   (b) 5, 15, 10  
   (c) 15, 5, 10  
   (d) 5, 10, 15

   answer: b — 5, 15, 10
   explanation: Postorder is left, right, root: 5, 15, 10.

4. **Which of the following represents the post-order traversal of a binary tree?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122]*  
   (a) 2, 3, 4, 7, 8, 10, 13, 15, 18  
   (b) 2, 4, 8, 7, 3, 15, 18, 13, 10  
   (c) 10,3, 2, 7, 4, 8, 13, 18, 15  
   (d) 10, 3, 13, 2, 7, 18, 4, 8, 15

   answer: b — 2, 4, 8, 7, 3, 15, 18, 13, 10

5. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  
   explanation: In-order traversal of any binary search tree always produces the keys in ascending order, whatever the insertion sequence.

6. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  
   explanation: With 60 as root the values smaller than it are 25, 15, 30, 13 and 18 — five nodes in the left subtree.

7. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: A full binary tree with 11 nodes has 5 internal nodes; chaining them one per level makes the tree as tall as possible, giving height 5.

8. **Level order traversal of a rooted tree can be done by starting from root and performing-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  
   explanation: Level order visits every node of one depth before moving deeper, which is BFS using a queue.

9. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5

10. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3

11. **What is the minimum node for binary tree?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** For a binary tree, max node = [2^{\text{h}} + 1] and min node = [2\text{h} + 1].

   answer: For height h, maximum nodes = 2^(h+1) - 1 and minimum nodes = h + 1  
   explanation: A perfect tree fills every level, while the minimum case is a single chain with one node per level.

12. **In a complete k-ary tree, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) (n-1)k+1  
   (b) nk  
   (c) n(k-1)  
   (d) n(k-1)+1

   answer: d — n(k-1)+1  
   explanation: The n internal nodes have nk children in total, and n of those are themselves internal, so the leaves number nk - n + 1 = n(k-1)+1.

13. **Access time of the symbolic table will be logarithmic if it is implemented by-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Linear list  
   (b) Search tree  
   (c) Hash table  
   (d) Self organization list

   answer: b — Search tree  
   explanation: A balanced search tree halves the search space at each level, giving O(log n) access; a linear list is O(n) and a hash table is O(1).

14. **Which data structure is suitable to represent hierarchical relationship between elements?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Stack  
   b) Queue  
   c) List  
   d) Tree

   answer: d — Tree  
   explanation: A tree's parent-child links directly represent a hierarchy.

15. **How many children does a binary tree have?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 2  
   b) 0  
   c) 0 or 1 or 2  
   d) Any number of children

   answer: c — 0 or 1 or 2  
   explanation: In a binary tree each node may have no child, one child or at most two children.

16. **A B* tree can contain a maximum of 7 pointers in a node. What is the minimum number keys in leaves?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 6  
   b) 3  
   c) 4  
   d) 7

   answer: b — 3  
   explanation: With a maximum of 7 pointers the order is 7, so each node holds at most 6 keys and at least ceil(7/2)-1 = 3.

17. **The Post-order traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1, The In-order traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. What is the height of the above binary tree?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*  
   a. 2  
   b. 3  
   c. 4  
   d. 1

   answer: c — 4  
   explanation: Rebuilding from the traversals gives the chain 1 → 2 → 4 → 6 → 8, so the deepest node sits at level 4.

18. **The pre order traversal of binary tree is 40, 20, 10, 30, 60, 50, 70. Which one of the is the post-order traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)]*  
   a) 10,20,30,40,50,60,70  
   b) 10,30,20,50,70,60,40  
   c) 40,20,60,10,30,50,70  
   d) 70,50,60,30,10,20,40

   answer: b — 10,30,20,50,70,60,40  
   explanation: The preorder shows 40 as root with {20,10,30} on the left and {60,50,70} on the right; post-order visits left, right, then root.

19. **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 180 (ET: N/A)]*  
   a) Pre-order traversal  
   b) In-order traversal  
   c) Post-order traversal  
   d) BFS traversal

   answer: b — In-order traversal  
   explanation: In-order on a BST visits left subtree, node, right subtree, which yields the keys in ascending order.

20. **If we represent a binary tree using array, what will be the children of node “n”-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) 2n & 2n+1  
   b) 2n & 2-n  
   c) (n+1)2  
   d) 2n & 2n-1

   answer: a — 2n & 2n+1  
   explanation: With 1-based array indexing the children of node n sit at 2n and 2n+1, and the parent at n/2.

21. **In which tree structure left to right subtree height differs not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Binary tree  
   b) BST  
   c) AVL tree  
   d) Binary Heap

   answer: c — AVL tree  
   explanation: An AVL tree keeps the balance factor of every node within -1 to +1 and rotates whenever an insertion or deletion breaks that.

22. **Maximum how many nodes can be placed in a binary Tree of N levels?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) 2^N  
   b) 2^N - 1  
   c) 2^{N-1} - 1  
   d) N^2

   answer: b — 2^N - 1  
   explanation: Level i holds at most 2^(i-1) nodes, and summing over N levels gives 2^N - 1.

23. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Leaf  
   B) Internal node  
   C) Root  
   D) Outside

   answer: C — Root  
   explanation: In a max-heap every parent is at least as large as its children, so the largest value ends up at the root.

24. **Complete Binary tree যার height n, তার মধ্যে node কতটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) n  
   B) 2^n  
   C) 2^{n-1}  
   D) 2^{n+1}-1

   answer: D — 2^{n+1}-1  
   explanation: A tree of height n has n+1 levels, and a full tree holds 1+2+4+...+2ⁿ = 2^(n+1) - 1 nodes.

25. **Complete Binary tree height n তার মধ্যে node কতটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 114]*  
   (a) n  
   (b) 2ⁿ  
   (c) 2ⁿ⁻¹  
   (d) 2ⁿ⁺¹ − 1

   answer: d — 2ⁿ⁺¹ − 1

26. **Binary Search Tree-এর Time complexity কত?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) O(n)  
   B) O(n \log n)  
   C) O(\log n)  
   D) O(n^2)

   answer: C — O(log n)  
   explanation: Search, insert and delete each follow one root-to-leaf path, which is O(log n) in a balanced BST.

27. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) The left child is always lesser than its parent  
   B) The right child is always greater than its parent  
   C) The left and right subtrees should also be binary search trees  
   D) In order sequence gives decreasing order of elements

   answer: D — In order sequence gives decreasing order of elements  
   explanation: In-order traversal of a BST gives increasing order, not decreasing, so this statement is false.

### Practice Questions (86)

1. **Which of the following is not an advantage of trees?** *[nipu bhai mcq 111]*  
   (a) Hierarchical structure  
   (b) Faster search  
   (c) Router algorithms  
   (d) Undo/Redo operations in a notepad

   answer: d — Undo/Redo operations in a notepad
   explanation: Undo/redo is done with stacks, not trees; trees give a hierarchy, faster search and are used in routing algorithms.

2. **A binary tree T has n leaf nodes. The number of nodes of degree 2 in T is** *[nipu bhai mcq 113]*  
   (a) log₂n  
   (b) n − 1  
   (c) n  
   (d) 2ⁿ

   answer: b — n − 1
   explanation: In any binary tree, the number of nodes with two children is one less than the number of leaves: n − 1.

3. **Which of the following statements is false?** *[nipu bhai mcq 114]*  
   (a) A tree with n nodes has (n − 1) edges.  
   (b) A labeled rooted binary tree can be uniquely constructed given its post order and preorder traversal results.  
   (c) A complete binary tree with n internal nodes has (n + 1) leaves.  
   (d) The maximum number of nodes in a binary tree of height h is (2ʰ⁺¹ − 1).

   answer: b — A labeled rooted binary tree can be uniquely constructed given its post order and preorder traversal results.
   explanation: Preorder and postorder together do not fix a binary tree uniquely (a single child could be left or right); inorder is needed with one of them.

4. **In tree construction, which one will be suitable and efficient data structure?** *[nipu bhai mcq 116]*  
   (a) array  
   (b) linked list  
   (c) stack  
   (d) queue

   answer: b — linked list
   explanation: A linked representation (nodes with child pointers) grows and shrinks easily and wastes no space for missing children.

5. **How many children does a binary tree have?** *[nipu bhai mcq 116], [nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) any number of children  
   (c) 0 or 1 or 2  
   (d) 0 or 1

   answer: c — 0 or 1 or 2
   explanation: Each node in a binary tree has at most two children, so it can have 0, 1 or 2.

6. **Can a tree stored in an array using either one of inorder or post order or pre order traversals be again reformed?** *[nipu bhai mcq 116]*  
   (a) Yes just traverse through the array and form the tree  
   (b) No we need one more traversal to form a tree  
   (c) No in case of sparse trees  
   (d) Yes by using both inorder and array elements

   answer: b — No we need one more traversal to form a tree
   explanation: One traversal alone cannot fix the shape of a tree; inorder together with preorder or postorder is needed.

7. **In the balanced binary tree in the figure given below, how many nodes will become unbalanced when a node is inserted as a child of the node "g"?** *[nipu bhai mcq 117]*  
   (a) 1  
   (b) 3  
   (c) 7  
   (d) 8

   answer: b — 3
   explanation: Inserting under g raises the heights along the path from g to the root, and three ancestors on that path end up with a balance factor of ±2 (per the figure).

8. **Which of the following sequences denotes the post order traversal sequence of the tree of above question?** *[nipu bhai mcq 117]*  
   (a) fegcbdba  
   (b) gcbdafe  
   (c) gcdbfea  
   (d) fedgcba

   answer: c — gcdbfea
   explanation: Postorder visits the left subtree, then the right subtree, then the root; for the tree in the figure this gives gcdbfea.

9. **A binary search tree is generated by inserting in order of the following integers: 50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24. The number of nodes in the left subtree and right subtree of the root respectively is** *[nipu bhai mcq 117]*  
   (a) (4, 7)  
   (b) (7, 4)  
   (c) (8, 3)  
   (d) (3, 8)

   answer: b — (7, 4)
   explanation: Values smaller than 50 (15, 5, 20, 3, 8, 37, 24) go left — 7 nodes; larger ones (62, 58, 91, 60) go right — 4 nodes.

10. **A binary search tree contains the values 1, 2, 3, 4, 5, 6, 7, 8. The tree is traversed in pre-order and the values are printed out. Which of the following sequences is a valid output?** *[nipu bhai mcq 117], [nipu bhai mcq clouditorg exam]*  
   (a) 53124786  
   (b) 53126487  
   (c) 53241678  
   (d) None of these

   answer: d — None of these
   explanation: In each option some value appears in the wrong subtree for a BST preorder (e.g. 7 8 6 puts 6 after 8 in 7's subtree), so none is valid.

11. **A complete n-ary tree is one in which every node has 0 or n sons. If x is the number of internal nodes of a complete n-ary tree, the number of leaves in it is given by** *[nipu bhai mcq 118]*  
   (a) x(n − 1) + 1  
   (b) xn − 1  
   (c) xn + 1  
   (d) x(n + 1)

   answer: a — x(n − 1) + 1
   explanation: Each internal node adds n children, so total nodes = xn + 1, and leaves = xn + 1 − x = x(n − 1) + 1.

12. **Consider the following nested representation of binary trees: (X Y Z) indicates Y and Z are the left and right subtrees, respectively, of node X. Note that Y and Z may be NULL, or further nested. Which of the following represents a valid binary tree?** *[nipu bhai mcq 118]*  
   (a) (1 2 (4 5 6 7))  
   (b) (1 ((2 3 4) 5 6) 7)  
   (c) (1 (2 (3 4)) (5 (6 7))  
   (d) (1(2 3 NULL) (4 5))

   answer: c — (1 (2 (3 4)) (5 (6 7))
   explanation: Only (c) gives every node exactly a left and a right part in the (X Y Z) form with matching brackets.

13. **Let LASTPOST, LASTIN and LASTPRE denote the last vertex visited in a post order, in order and preorder traversal. Respectively, of a complete binary tree. Which of the following is always true?** *[nipu bhai mcq 118]*  
   (a) LASTIN = LASTPOST  
   (b) LASTIN = LASTPRE  
   (c) LASTPRE = LASTPOST  
   (d) None of the above

   answer: d — None of the above
   explanation: If the last internal node on the right has only a left child, inorder ends at that node but preorder ends at its child, so none of the equalities always holds.

14. **The number of leaf nodes in a rooted tree of n nodes, with each node having 0 or 3 children is** *[nipu bhai mcq 118]*  
   (a) n/2  
   (b) (n-1)/2  
   (c) (n+1)/2  
   (d) ceil((2n+1)/3)

   answer: d — ceil((2n+1)/3)
   explanation: With 0 or 3 children, n = 3i + 1 for i internal nodes, so leaves = n − i = (2n + 1)/3.

15. **Let T(n) be the number of different binary search trees on n distinct elements. Then T(n)= Σ T(k − 1) T(x), where x is** *[nipu bhai mcq 119]*  
   (a) n − k + 1  
   (b) n − k  
   (c) n − k − 1  
   (d) n − k − 2

   answer: b — n − k
   explanation: With key k at the root, the left subtree holds k − 1 keys and the right subtree n − k keys.

16. **A data structure is required for storing a set of integers such that each of the following operations can be done in O(logn) time, where n is the number of elements in the set.** *[nipu bhai mcq 119]*  
   1. Deletion of the smallest element.

   2. Insertion of an element if it is not already present in the set.

   Which of the following data structures can be used for this purpose?

   (a) A heap can be used but not a balanced binary search tree  
   (b) A balanced binary search tree can be used but not a heap  
   (c) Both balanced binary search tree and heap can be used  
   (d) Neither balanced binary search tree nor heap. can be used

   answer: b — A balanced binary search tree can be used but not a heap
   explanation: Checking whether the element is already present needs a search, which takes O(log n) in a balanced BST but O(n) in a heap.

17. **The following numbers are inserted into an empty binary search tree in the given order: 10, 1, 3, 5, 15, 12, 16. What is the height of the binary search tree (the height is the maximum distance of a leaf node from the root)?** *[nipu bhai mcq 119], [nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 6

   answer: b — 3
   explanation: Inserting 10, 1, 3, 5 makes the path 10 → 1 → 3 → 5, which has 3 edges; the 15 side is shorter.

18. **Level order traversal of a rooted tree can be done by starting from the root and performing** *[nipu bhai mcq 127]*  
   (a) Preorder traversal  
   (b) Inorder traversal  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search
   explanation: Level order visits nodes level by level, which is exactly breadth-first search.

19. **The maximum number of nodes in a binary tree of height $h$ is:** *[nipu bhai mcq 127]*  
   (a) $2^h - 1$  
   (b) $2^{h+1} - 1$  
   (c) $h^2 - 1$  
   (d) None of these

   answer: b — $2^{h+1} - 1$
   explanation: Levels 0 to h hold at most 1 + 2 + … + 2ʰ = 2ʰ⁺¹ − 1 nodes.

20. **In a full binary tree, every non-leaf node has:** *[nipu bhai mcq 127]*  
   (a) Only left child  
   (b) Only right child  
   (c) Either 0 or 2 children  
   (d) Exactly 3 children

   answer: c — Either 0 or 2 children
   explanation: In a full (strict) binary tree every node has 0 or 2 children; non-leaf nodes have exactly 2.

21. **The numbers 1, 2,..., n are inserted in a binary search tree in some order. In the resulting tree, the right subtree of the root contains p nodes. The first number to be inserted in the tree must be** *[nipu bhai mcq 127]*  
   (a) p  
   (b) p+1  
   (c) n - p  
   (d) n – p + 1

   answer: c — n - p
   explanation: The root is the first number inserted; the p numbers larger than it are n − p + 1, …, n, so the root is n − p.

22. **A binary search tree contains the numbers 1,2, 3, 4, 5, 6, 7, 8. When the tree is traversed in preorder and the values in each node printed out, the sequence of values obtained is 5, 3, 1, 2, 4, 6, 8, 7. If the tree is traversed in post order, the sequence obtained would be** *[nipu bhai mcq 128]*  
   (a) 8, 7, 6, 5, 4, 3, 2, 1  
   (b) 1, 2, 3, 4, 8, 7, 6, 5  
   (c) 2, 1, 4, 3, 6, 7, 8, 5  
   (d) 2, 1, 4, 3, 7, 8, 6,5

   answer: d — 2, 1, 4, 3, 7, 8, 6,5
   explanation: The preorder 5 3 1 2 4 6 8 7 gives left subtree {3,1,2,4} and right {6,8,7}; postorder lists children first: 2 1 4 3 7 8 6 5.

23. **How many distinct binary search trees can be created out of 4 distinct keys?** *[nipu bhai mcq 128]*  
   (a) 5  
   (b) 14  
   (c) 24  
   (d) 35

   answer: b — 14
   explanation: The number of BSTs with n keys is the Catalan number: for n = 4 it is 14.

24. **In a complete k-ary, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is** *[nipu bhai mcq 128]*  
   (a) n k  
   (b) (n – 1) k + 1  
   (c) n(k – 1) + 1  
   (d) n(k – 1)

   answer: c — n(k – 1) + 1
   explanation: Total nodes = nk + 1 (each internal node has k children plus the root), so leaves = nk + 1 − n = n(k − 1) + 1.

25. **In a binary tree, the number of internal nodes of degree 1 is 5, and the number of internal nodes of degree 2 is 10. The number of leaf nodes in the binary tree is** *[nipu bhai mcq 128]*  
   (a) 10  
   (b) 11  
   (c) 12  
   (d) 15

   answer: b — 11
   explanation: In a binary tree, leaves = (nodes of degree 2) + 1 = 10 + 1 = 11; degree-1 nodes do not change this.

26. **The inorder and preorder traversal of a binary tree are "dbeafcg" and "abdecfg" respectively. The postorder traversal of the binary tree is** *[nipu bhai mcq 128]*  
   (a) debfgca  
   (b) edbgfca  
   (c) edbfgca  
   (d) defgbca

   answer: a — debfgca
   explanation: Preorder starts with a (root); inorder splits it into dbe (left) and fcg (right). Building the tree gives postorder d e b f g c a.

27. **How many distinct BSTS can be constructed with 3 distinct keys?** *[nipu bhai mcq 128]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 9

   answer: b — 5
   explanation: The number of BSTs with 3 keys is the Catalan number C₃ = 5.

28. **What is the maximum height of any AVL-tree with 7 nodes? Assume that the height of a tree with a single node is 0** *[nipu bhai mcq 128]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3
   explanation: The fewest nodes for AVL height h are 1, 2, 4, 7 for h = 0, 1, 2, 3, so 7 nodes can reach height 3.

29. **The height of a tree with a single node is:** *[nipu bhai mcq 128]*  
   (a) 0  
   (b) 1  
   (c) -1  
   (d) Infinite

   answer: a — 0
   explanation: Height counts edges on the longest root-to-leaf path; a single node has no edges, so height 0.

30. **We are given a set of n distinct elements and an unlabeled binary tree with n nodes. In how many ways can we populate the tree with the given. set so that it becomes a binary search tree?** *[nipu bhai mcq 128]*  
   (a) 0  
   (b) 1  
   (c) n!  
   (d) $\frac{{}^{2n}C_{o}}{(n+1)}$

   answer: b — 1
   explanation: The in-order of the fixed tree shape must be the sorted order of the keys, so there is exactly one way.

31. **Which of the following is not a type of binary tree?** *[nipu bhai mcq 128]*  
   (a) Full Binary Tree  
   (b) Complete Binary Tree  
   (c) Skewed Binary Tree  
   (d) Circular Binary Tree

   answer: d — Circular Binary Tree
   explanation: Full, complete and skewed are standard kinds of binary tree; "circular binary tree" is not one.

32. **The height of a tree is the length of the longest root-to-leaf path in it. The maximum and minimum number of nodes in a binary tree of height 5 are** *[nipu bhai mcq 129]*  
   (a) 63 and 6, respectively  
   (b) 64 and 5, respectively  
   (c) 32 and 6, respectively  
   (d) 31 and 5, respectively

   answer: a — 63 and 6, respectively
   explanation: Height 5 means 6 levels: at most 2⁶ − 1 = 63 nodes, and at least 6 nodes (a single path).

33. **While inserting the elements 71, 65, 84, 69, 67, 83 in an empty Binary Search Tree (BST) in the sequence shown, the element in the lowest level is** *[nipu bhai mcq 129]*  
   (a) 65  
   (b) 67  
   (c) 69  
   (d) 83

   answer: b — 67
   explanation: 71 is the root; 65 goes left, 84 right, 69 right of 65, 67 left of 69 (depth 3) and 83 left of 84 (depth 2), so 67 is lowest.

34. **A complete binary tree of level 5 has how many nodes? (Assume root node at level 0)** *[nipu bhai mcq 129]*  
   (a) 15  
   (b) 25  
   (c) 63  
   (d) 33

   answer: c — 63
   explanation: A full tree with levels 0 to 5 has 2⁶ − 1 = 63 nodes.

35. **How many child nodes does each node of K-ary Tree contain?** *[nipu bhai mcq 131]*  
   (a) 2  
   (b) 3  
   (c) more than k  
   (d) at most k

   answer: d — at most k
   explanation: In a k-ary tree each node has at most k children.

36. **What maximum difference in heights between the leafs of a AVL tree is possible?** *[nipu bhai mcq 132]*  
   (a) log(n) where n is the number of nodes  
   (b) n where n is the number of nodes  
   (c) 0 or 1  
   (d) atmost 1

   answer: a — log(n) where n is the number of nodes
   explanation: AVL limits the height difference of a node's two subtrees to 1, but leaves at different depths can differ by up to about log n levels.

37. **Associative arrays can be implemented using ______** *[nipu bhai mcq 132]*  
   (a) B-tree  
   (b) A doubly linked list  
   (c) A single linked list  
   (d) A self-balancing binary search tree

   answer: d — A self-balancing binary search tree
   explanation: A self-balancing BST keeps keys ordered with O(log n) insert, delete and look-up, which suits an associative array (map).

38. **Which one of the following data structures are preferred in database-system implementation?** *[nipu bhai mcq 132]*  
   (a) AVL tree  
   (b) B tree  
   (c) B+ tree  
   (d) Splay tree

   answer: c — B+ tree
   explanation: B+ trees keep all data in linked leaves and have high fan-out, which reduces disk reads and supports range queries — ideal for databases.

39. **A binary search tree contains the values -1, 2, 3, 4, 5, 6, 7 and 8. The tree is traversed in preorder and the values are printed out. Which of the following sequences is a valid output?** *[nipu bhai mcq 157]*  
   (a) 5 3 1 2 4 7 8 6  
   (b) 5 3 1 2 6 4 8 7  
   (c) 5 3 2 4 1 6 7 8  
   (d) 5 3 1 2 4 7 6 8

   answer: d — 5 3 1 2 4 7 6 8
   explanation: 5 is the root; 3 1 2 4 is a valid left subtree and 7 6 8 a valid right subtree (6 < 7 < 8).

40. **A binary search tree is generated by inserting in order the following integers: 50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24. The number of nodes in the left subtree and right subtree of the root respectively is** *[nipu bhai mcq 164]*  
   (a) (4, 7)  
   (b) (7, 4)  
   (c) (8, 3)  
   (d) (3, 8)

   answer: b — (7, 4)
   explanation: Values smaller than 50 (15, 5, 20, 3, 8, 37, 24) go left — 7 nodes; larger ones (62, 58, 91, 60) go right — 4 nodes.

41. **A B-tree of order 4 is built from scratch by 10 successive insertions. What is the maximum number of node splitting operations that may take place?** *[nipu bhai mcq 164]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5
   explanation: A node of an order-4 B-tree holds at most 3 keys; with the worst insertion order, 10 insertions can cause up to 5 splits.

42. **A binary tree in which every non-leaf node has non-empty left and right subtrees is called a strictly binary tree. Such a tree with 10 leaf nodes** *[nipu bhai mcq 167]*  
   (a) Cannot have more than 19 nodes  
   (b) Has exactly 19 nodes  
   (c) Has exactly 17 nodes  
   (d) Cannot have more than 17 nodes

   answer: b — Has exactly 19 nodes
   explanation: A strictly binary tree with L leaves has L − 1 internal nodes, so 10 + 9 = 19 nodes.

43. **A complete binary tree with n non-leaf nodes contains** *[nipu bhai mcq 169]*  
   (a) log$_2$ n nodes  
   (b) n + 1 nodes  
   (c) 2n + 1 nodes  
   (d) 2n + 1 nodes

   answer: d — 2n + 1 nodes
   explanation: Each of the n non-leaf nodes has 2 children, so there are n + 1 leaves and 2n + 1 nodes in total.

44. **If a node has K children in B tree, then the node contains exactly ______keys.** *[nipu bhai mcq 170]*  
   (a) K$^2$  
   (b) K – 1  
   (c) K+1  
   (d) $\sqrt{K}$

   answer: b — K – 1
   explanation: In a B-tree, a node with K children holds K − 1 keys separating them.

45. **Consider the following tree: If this tree is used for sorting, then a new number8 should be place as the** *[nipu bhai mcq 171]*  
   (a) Left child of the node labeled 30  
   (b) Right child of the node labeled 5  
   (c) Right child of the node labeled 30  
   (d) Left child of the node labeled 10

   answer: d — Left child of the node labeled 10
   explanation: Following the BST rule (smaller to the left) from the root in the figure, 8 ends up as the left child of 10.

46. **The order of a B-tree is defined as the** *[nipu bhai mcq 172]*  
   (a) Minimum number of keys in a non root node  
   (b) Maximum number of keys in non root node  
   (c) none of this  
   (d) Maximum number of pointers in any node

   answer: d — Maximum number of pointers in any node
   explanation: The order of a B-tree is the maximum number of children (pointers) a node can have.

47. **The depth of a perfect binary tree with 'n' nodes is (log is to the base two)** *[nipu bhai mcq 172]*  
   (a) log(n+ 1) – 1  
   (b) log(n)  
   (c) log(n – 1)+1  
   (d) log(n) + 1

   answer: a — log(n+ 1) – 1
   explanation: A perfect binary tree of depth d has n = 2^(d+1) − 1 nodes, so d = log₂(n + 1) − 1.

48. **Preorder is same as** *[nipu bhai mcq 172]*  
   (a) Depth-first order  
   (b) Breadth-first order  
   (c) Topological order  
   (d) Linear order

   answer: a — Depth-first order
   explanation: Preorder visits a node and then goes deep into its subtrees, which is depth-first order.

49. **Which of the following traversal techniques lists the nodes of a binary search tree in ascending order?** *[nipu bhai mcq 172]*  
   (a) Post-order  
   (b) In-order  
   (c) Pre-order  
   (d) None of these

   answer: b — In-order
   explanation: In-order (left, root, right) lists a BST's keys in ascending order.

50. **The number of possible binary search trees with 3 nodes is** *[nipu bhai mcq 172]*  
   (a) 12  
   (b) 13  
   (c) 5  
   (d) 15

   answer: c — 5
   explanation: The number of BSTs with 3 keys is the Catalan number C₃ = 5.

51. **A binary tree has n leaf nodes. The maximum numbers of nodes of degree 2 in this tree is** *[nipu bhai mcq 172]*  
   (a) log$_2$$^n$  
   (b) n – 1  
   (c) n  
   (d) 20

   answer: b — n – 1
   explanation: In any binary tree the nodes of degree 2 are one fewer than the leaves: n − 1.

52. **Each non root node in a B-tree of order n contains at least** *[nipu bhai mcq 173]*  
   (a) $\frac{(n+1)}{2}$ keys  
   (b) $\frac{n(n+1)}{2}$ keys  
   (c) $\frac{(n-1)}{2}$  
   (d) $\frac{n(n-1)}{2}$

   answer: c — $\frac{(n-1)}{2}$
   explanation: With order n meaning at most n children, a non-root node has at least ⌈n/2⌉ children and so about (n − 1)/2 keys.

53. **A tree with n nodes has how many edges?** *[nipu bhai mcq clouditorg exam]*  
   (a) n  
   (b) n - 1  
   (c) n + 1  
   (d) 2n

   answer: b — n - 1
   explanation: Every node except the root has exactly one parent edge.

54. **A node that has no child is called a** *[nipu bhai mcq clouditorg exam]*  
   (a) leaf  
   (b) root  
   (c) parent  
   (d) sibling

   answer: a — leaf
   explanation: Leaf nodes are at the bottom.

55. **Inorder traversal of a Binary Search Tree gives** *[nipu bhai mcq clouditorg exam]*  
   (a) descending order  
   (b) random order  
   (c) level order  
   (d) ascending sorted order

   answer: d — ascending sorted order
   explanation: Left, Root, Right gives sorted output.

56. **In a BST, the left subtree of a node contains** *[nipu bhai mcq clouditorg exam]*  
   (a) values larger than the node  
   (b) only equal values  
   (c) values smaller than the node  
   (d) random values

   answer: c — values smaller than the node
   explanation: Left is smaller, right is larger.

57. **Worst-case search time in a skewed BST is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n log n)

   answer: b — O(n)
   explanation: A skewed tree is like a linked list.

58. **What is the minimum possible height of a binary tree with 31 nodes (height of a single node = 0)?** *[nipu bhai mcq clouditorg exam]*  
   (a) 15  
   (b) 3  
   (c) 5  
   (d) 4

   answer: d — 4
   explanation: A complete tree holds up to 2^(h+1) - 1 nodes, so h = 4 gives exactly 31.

59. **A binary tree has preorder 1 2 4 5 3 6 and inorder 4 2 5 1 6 3. Its postorder traversal is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4 5 2 6 3 1  
   (b) 4 5 2 3 6 1  
   (c) 5 4 2 6 3 1  
   (d) 4 2 5 6 3 1

   answer: a — 4 5 2 6 3 1
   explanation: Root 1; left subtree (2,4,5), right subtree (3,6). Postorder: 4 5 2, then 6 3, then 1.

60. **Keys 8, 3, 10, 1, 6, 14, 4, 7, 13 are inserted into an empty BST. What is the inorder successor of 6?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 10  
   (c) 8  
   (d) 7

   answer: d — 7
   explanation: The inorder sequence is 1 3 4 6 7 8 10 13 14; the successor of 6 is 7.

61. **For the BST built from 8, 3, 10, 1, 6, 14, 4, 7, 13, what is its height (the maximum number of edges from the root to a leaf)?** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 2  
   (c) 5  
   (d) 4

   answer: a — 3
   explanation: The longest path is 8 → 3 → 6 → 4 (3 edges).

62. **In the BST built from 8, 3, 10, 1, 6, 14, 4, 7, 13, node 3 is deleted and replaced by its inorder successor. The new left child of the root is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 6  
   (c) 4  
   (d) 7

   answer: c — 4
   explanation: The inorder successor of 3 is the smallest key in its right subtree, which is 4.

63. **Keys 10, 20, 30 are inserted into an empty AVL tree. Which rotation restores balance?** *[nipu bhai mcq clouditorg exam]*  
   (a) Left-right double rotation  
   (b) Right-left double rotation  
   (c) Single left rotation (RR case)  
   (d) Single right rotation

   answer: c — Single left rotation (RR case)
   explanation: Inserting increasing keys makes a right-heavy chain; a single left rotation makes 20 the root.

64. **Keys 30, 10, 20 are inserted into an empty AVL tree. Which rotation restores balance?** *[nipu bhai mcq clouditorg exam]*  
   (a) No rotation needed  
   (b) Single right rotation  
   (c) Left-right double rotation  
   (d) Single left rotation

   answer: c — Left-right double rotation
   explanation: 20 is inserted as the right child of 10, which is the left child of 30: an LR case.

65. **The minimum number of nodes in an AVL tree of height 6 (single node has height 0) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 20  
   (c) 33  
   (d) 64

   answer: c — 33
   explanation: N(h) = N(h-1) + N(h-2) + 1: 1, 2, 4, 7, 12, 20, 33.

66. **In a B-tree of order 5, the minimum number of keys in a non-root node is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 4  
   (c) 2  
   (d) 3

   answer: c — 2
   explanation: A non-root node has at least ceil(5/2) = 3 children, hence at least 2 keys.

67. **A recursive inorder traversal of a completely skewed BST with n nodes uses how much call-stack space?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(log n)  
   (b) O(1)  
   (c) O(n²)  
   (d) O(n)

   answer: d — O(n)
   explanation: Recursion depth equals the height of the tree, which is n for a skewed tree.

68. **A binary search tree is generated by inserting in order the integers 45, 20, 60, 10, 30, 55, 80, 5, 15, 25, 35, 70. The number of nodes in the left subtree and right subtree of the root respectively is** *[nipu bhai mcq clouditorg exam]*  
   (a) (6, 5)  
   (b) (7, 4)  
   (c) (8, 3)  
   (d) (4, 7)

   answer: b — (7, 4)
   explanation: Keys less than 45 form the left subtree (7 nodes: 20,10,30,5,15,25,35) and the others form the right subtree (4 nodes: 60,55,80,70).

69. **The following numbers are inserted into an empty binary search tree in the given order: 15, 4, 6, 9, 12, 30, 22, 40. What is the height of the tree (the maximum distance of a leaf node from the root)?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 3  
   (c) 5  
   (d) 6

   answer: a — 4
   explanation: The longest path is 15 → 4 → 6 → 9 → 12, which has 4 edges.

70. **A complete 4-ary tree is one in which every node has 0 or 4 children. If it has 6 internal nodes, the number of leaves is** *[nipu bhai mcq clouditorg exam]*  
   (a) 19  
   (b) 18  
   (c) 23  
   (d) 24

   answer: a — 19
   explanation: Leaves = (n-1) x i + 1 = 3 x 6 + 1 = 19.

71. **A binary tree in which every non-leaf node has non-empty left and right subtrees is called a strictly binary tree. Such a tree with 12 leaf nodes has exactly** *[nipu bhai mcq clouditorg exam]*  
   (a) 23 nodes  
   (b) 24 nodes  
   (c) 22 nodes  
   (d) 12 nodes

   answer: a — 23 nodes
   explanation: A strictly binary tree with n leaves has 2n - 1 nodes = 23.

72. **A binary tree T has 15 leaf nodes. The number of nodes of degree 2 in T is** *[nipu bhai mcq clouditorg exam]*  
   (a) 15  
   (b) 16  
   (c) 14  
   (d) 7

   answer: c — 14
   explanation: In a binary tree, the number of degree-2 nodes is always one less than the number of leaves: 15 - 1 = 14.

73. **The number of possible binary search trees with 4 nodes is** *[nipu bhai mcq clouditorg exam]*  
   (a) 24  
   (b) 16  
   (c) 10  
   (d) 14

   answer: d — 14
   explanation: The count is the Catalan number C4 = C(8,4)/5 = 14.

74. **What is the minimum height of a binary search tree with 16 nodes? (Height is counted in edges, with the root at height 0.)** *[nipu bhai mcq clouditorg exam]*  
   (a) 16  
   (b) 4  
   (c) 3  
   (d) None of these

   answer: b — 4
   explanation: Levels 0 to 3 can hold at most 1 + 2 + 4 + 8 = 15 nodes, so the 16th node needs level 4. The minimum height is floor(log2 16) = 4.

75. **A binary tree is stored in an array with 1-based indexing. Where is the right child of the node at position 10?** *[nipu bhai mcq clouditorg exam]*  
   (a) 9  
   (b) 21  
   (c) 11  
   (d) 20

   answer: b — 21
   explanation: With 1-based indexing, the right child of node i is at 2i + 1 = 21. The left child is at 2i = 20 and the parent is at floor(i/2) = 5.

76. **Searching a binary search tree takes O(log n) time in the best case. What is the worst case?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(n²)

   answer: c — O(n)
   explanation: If keys are inserted in sorted order, the tree becomes skewed like a linked list with height n - 1, so a search may have to visit all n nodes.

77. **A binary tree is stored in an array X with 1-based indexing: the root is at X[1], and for a node at X[i] the left child is at X[2i] and the right child at X[2i + 1]. To be able to store any binary tree with n vertices, the minimum size of X must be** *[nipu bhai mcq clouditorg exam]*  
   (a) log2 n  
   (b) n  
   (c) 2n + 1  
   (d) 2^n - 1

   answer: d — 2^n - 1
   explanation: The worst case is a skewed tree where every node has only a right child. The nodes then sit at indices 1, 3, 7, 15, ..., so the n-th node lands at index 2^n - 1.

78. **How many different binary trees can be formed with 3 unlabelled nodes?** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 5  
   (c) 4  
   (d) 3

   answer: b — 5
   explanation: The number of binary tree shapes with n nodes is the Catalan number C(n) = (2n)! / ((n+1)! n!). For n = 3 this is 720 / (24 × 6) = 5.

79. **How many distinct Binary Search Trees can be created with 3 distinct keys?** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5
   explanation: The number of distinct BSTs is given by the Catalan number (2n)! / ((n+1)!n!). For n=3, it is 6! / (4! \* 3!) = 720 / 144 = 5.

80. **What is the height of a perfectly balanced binary tree with 15 nodes?** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: a — 3
   explanation: 15 = 2^4 - 1, so height is 3 if root starts at level 0.

81. **What is the total number of NULL pointers in a standard Binary Tree containing N nodes?** *[nipu bhai mcq clouditorg exam]*  
   (a) N  
   (b) N - 1  
   (c) N + 1  
   (d) 2N

   answer: c — N + 1
   explanation: Every node has 2 pointers, meaning 2N total pointers. Since N-1 pointers are used to connect the N nodes, the remaining NULL pointers are 2N - (N - 1) = N + 1.

82. **Which traversal uses a queue internally?** *[nipu bhai mcq clouditorg exam]*  
   (a) DFS  
   (b) Inorder  
   (c) Level Order  
   (d) Postorder

   answer: c — Level Order
   explanation: Level order traversal processes nodes level by level using a queue.

83. **If the pre-order traversal sequence of a Binary Search Tree is given, what other traversal sequence can be deduced automatically?** *[nipu bhai mcq clouditorg exam]*  
   (a) Post-order  
   (b) In-order  
   (c) Level-order  
   (d) None of the above

   answer: b — In-order
   explanation: The in-order traversal of any Binary Search Tree is always a sorted (ascending) sequence of its elements. Therefore, sorting the pre-order elements automatically gives the in-order traversal.

84. **Which data structure is commonly used for autocomplete?** *[nipu bhai mcq clouditorg exam]*  
   (a) Trie  
   (b) Heap  
   (c) Stack  
   (d) Queue

   answer: a — Trie
   explanation: Trie stores prefixes efficiently.

85. **In an AVL tree, what are the permitted values for the balance factor of any node?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0, 1  
   (b) -1, 0, 1  
   (c) -2, -1, 0, 1, 2  
   (d) Any integer

   answer: b — -1, 0, 1
   explanation: The balance factor is the height of the left subtree minus the height of the right subtree. In an AVL tree, this difference must be strictly -1, 0, or 1 to remain balanced.

86. **Are all Full Binary Trees also Complete Binary Trees?** *[nipu bhai mcq clouditorg exam]*  
   (a) Yes, always  
   (b) No, a full binary tree is not necessarily complete  
   (c) Only if all leaf nodes are at the same level  
   (d) Only if the tree has an odd number of nodes

   answer: b — No, a full binary tree is not necessarily complete
   explanation: A Full Binary Tree has nodes with either 0 or 2 children. A Complete Binary Tree requires all levels to be fully filled except possibly the last, which must be filled left to right. They are distinct structural concepts.

## Stack & Queue (103)

### Previous Year Questions (40)

1. **A Stack is called-** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Last In First Out  
    খ) First In Last Out  
    গ) Last In Last Out  
    ঘ) First In First Out

    answer: ক — Last In First Out  
    explanation: `Stack` ডেটা স্ট্রাকচার `LIFO` (Last In First Out) নীতিতে কাজ করে — অর্থাৎ সর্বশেষে প্রবেশ করা উপাদানটি সর্বপ্রথম বের হয়।

2. **Which data structure follows the FIFO Principles?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Stack  
    খ) Queue  
    গ) Tree  
    ঘ) Graph

    answer: খ — Queue  
    explanation: `Queue` ডেটা স্ট্রাকচার `FIFO` (First In First Out) নীতি অনুসরণ করে — অর্থাৎ যে উপাদানটি প্রথমে প্রবেশ করে সেটিই প্রথমে বের হয়।

3. **The data structure required to check whether an expression contains a balanced parenthesis is?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Array

   answer: a — Stack
   explanation: A stack matches each closing bracket with the latest unmatched opening bracket.

4. **Which data structure is generally used for implementing recursion?** *[Officer (IT) 2026 nipu bhai mcq 122]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Array

   answer: a — Stack

5. **Which one of the following is an application of Stack Data Structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) Managing function calls  
   (b) The stock span problem  
   (c) Arithmetic expression evaluation  
   (d) All of the above

   answer: d — All of the above  
   explanation: A stack drives the function call stack, the stock span problem and postfix expression evaluation, so all three are stack applications.

6. **The following postfix expression is evaluated where A-4, B-3, C-5, and D = 6. What is its result?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122]*  
   A B 2 −+ D B − C −

   (a) – 5  
   (b) 0  
   (c) 3  
   (d) 403

   answer: a — – 5

7. **The minimum number of stacks needed to implement a queue is** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: One stack holds incoming items and the second reverses them for removal, which turns LIFO behaviour into FIFO.

8. **The minimum number of stacks needed to implement a queue is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2

9. **In data structure use recursion?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Stack

   answer: Stack  
   explanation: Every recursive call pushes a new activation record with its parameters and return address onto the call stack.

10. **What is the prefix conversion of the expression \text{A}+(\text{B}-\text{C})*\text{D}?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** +\text{A}*-\text{BCD}

   answer: +A*-BCD  
   explanation: A+(B-C)*D becomes +(A, *( -(B,C), D)), which written in prefix is +A*-BCD.

11. **Which data structure allows insertion and deletion of elements from both ends?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Deque  
   (b) Queue  
   (c) Stack  
   (d) Linked list

   answer: a — Deque  
   explanation: A double-ended queue supports insertion and deletion at both the front and the rear.

12. **Which Data structure is needed to convert infix notation to postfix notation?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) Branch  
   b) Tree  
   c) Queue  
   d) Stack

   answer: d — Stack  
   explanation: The shunting-yard algorithm holds operators on a stack and pops them according to precedence while producing postfix output.

13. **Find the output of the following prefix expression *+2-2 \text{ } 1/4 \text{ } 2+-531** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) 2  
   b) 12  
   c) 10  
   d) 4

   answer: d — 4  
   explanation: Evaluating the prefix expression gives *( +(2, -(2,1)), /(4, +(-(5,3),1)) ) = 3 × (4/3) = 4; the printed string carries a stray extra operand from OCR. 

14. **An example of a hierarchical data structure is ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Array  
   (খ) Link list  
   (গ) Tree  
   (ঘ) Ring

   answer: গ — Tree  
   explanation: A tree stores parent-child links, which is exactly a hierarchical relationship.

15. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) stack  
   (খ) Linked list  
   (গ) Queue  
   (ঘ) Graph

   answer: ক — stack  
   explanation: A stack removes the most recently added element first, which is Last In First Out.

16. **A stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Last in First Out  
   (খ) First in Last Out  
   (গ) Last In Last Out  
   (ঘ) First in Frist Out

   answer: ক — Last in First Out  
   explanation: The last item pushed onto a stack is the first one popped off.

17. **What is postfix expression of the string, a+(b-c)*d?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) abc-d*+  
   b) abcd - *+  
   c) ad* bc -  
   d) abc – d+*

   answer: a — abc-d*+  
   explanation: (b-c) becomes bc-, multiplying by d gives bc-d*, and adding a in front gives abc-d*+.

18. **In a shop, customers are provided the service as a first come first serve policy. But some special customers can be served at any time based on their importance. Which data structure most fits this scenario?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. Stack  
   b. Queue  
   c. Priority Queue  
   d. Dequeue

   answer: c — Priority Queue  
   explanation: A priority queue serves in arrival order by default but lets higher-priority items jump ahead.

19. **Which of the following data structures can be used both as Stack and Queue?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Vector  
   b. Hash Table  
   c. Deque  
   d. Binary Search Tree

   answer: c — Deque  
   explanation: A deque allows insert and delete at both ends, so restricting it to one end gives a stack and to opposite ends gives a queue.

20. **Suppose you are implementing a Queue of size N using a non-circular linked list having a front and a rear pointer as shown in the figure. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. Which one of the following is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively on this data structure?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 175 (ET: N/A)]*
   ```
   +---+---+    +---+---+               +---+---+
   -->|   | --+--->|   | --+----.........->|   | / |
   +---+---+    +---+---+               +---+---+
   ^                                    ^
   |                                    |
   head                                 tail
   ```
   a) \theta(1), \theta(1)  
   b) \theta(1), \theta(n)  
   c) \theta(n), \theta(1)  
   d) \theta(n), \theta(n)

   answer: b — θ(1), θ(n)  
   explanation: Inserting at the head is constant time, but deleting the tail of a singly linked list needs a walk to the previous node, which is θ(n).

21. **Which one is the characteristics of Stack ADT?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) Sequential Index  
   b) Last-In-First Out  
   c) First-In-First Out  
   d) Key indexing

   answer: b — Last-In-First Out  
   explanation: A stack's defining property is that the most recently pushed element is removed first.

22. **What will be the state of a queue after executing the following operation?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   push(1), push(2), pop(), push(4), push(5), pop()  
   a) 2, 5  
   b) 2, 4  
   c) 4, 5  
   d) 1, 4

   answer: c — 4, 5  
   explanation: A queue removes from the front: the first pop takes 1 and the second takes 2, leaving 4 and 5.

23. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) \theta(n)  
   b) \theta(n \log n)  
   c) \theta(1)  
   d) \theta(n^2)

   answer: d — θ(n²)  
   explanation: Each new element may have to be compared past every element already in the list, giving 1+2+...+n comparisons.

24. **LIFO data structure কোনটি ?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 106], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 123], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) Queue  
   (b) Stack  
   (c) File  
   (d) কোনটি নয়

   answer: b — Stack

25. **নিচের কোনটি valid postfix expression?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 107]*  
   (a) a\*b(c + d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

   answer: b — abc\*+de-+

26. **নিচের কোনটি valid postfix expression?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) a\*b(c+(d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

   answer: b — abc\*+de-+

27. **The term push and pop are related to the-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*  
   A) array  
   B) stacks  
   C) lists  
   D) All of these

   answer: B — stacks  
   explanation: Push and pop are the insert and delete operations of a stack.

28. **The data structure required to check whether an expression contains balanced parenthesis is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) Stack  
   B) Queue  
   C) Array  
   D) Tree

   answer: A — Stack  
   explanation: Opening brackets are pushed and each closing bracket must match the one popped, so a stack checks balance.

29. **Pushing an element into stack already having five elements and stack size of 5 then stack becomes-** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) Overflow  
   B) Crash  
   C) Underflow  
   D) User flow

   answer: A — Overflow  
   explanation: Pushing onto a stack that is already at its maximum size causes stack overflow.

30. **Which of the following name does not related to stacks?** *[ICB Assistant Programmer 2017, HBFC & KB Assistant Programmer 2018 nipu bhai mcq 124]*  
   (a) FIFO List  
   (b) LIFO List  
   (c) Piles  
   (d) Push Down List

   answer: a — FIFO List

31. **The term push and pop related to** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 124]*  
   (a) Array  
   (b) list  
   (c) stack  
   (d) all of this

   answer: c — stack

32. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank (IT/ICT) 2018 nipu bhai mcq 124]*  
   (a) Array  
   (b) Stack  
   (c) Queue  
   (d) Tree

   answer: b — Stack

33. **Pushing an element into stack already having five elements and stack size of 5. Result in** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 124]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

   answer: a — Overflow

34. **Which data structure allow deleting data elements front and inserting at rear from both end?** *[ICB Assistant Programmer 2017 nipu bhai mcq 123]*  
   (a) Stack  
   (b) Queue  
   (c) Dequeue  
   (d) Binary search tree

   answer: c — Dequeue

35. **The data structure required to evaluate a postfix expression is?** *[ICB Assistant Programmer 2017 nipu bhai mcq 124]*  
   (a) Stack  
   (b) Queue  
   (c) Array  
   (d) Tree

   answer: a — Stack

36. **Which is correct for stack?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)]*  
   A) FIFO  
   B) LIFO  
   C) Both A, B  
   D) None

   answer: B — LIFO  
   explanation: A stack removes elements in the reverse order they were added.

37. **Find the correct arranged data after stack operation push (1), push (2), pop, push (1), push (2), pop, pop, pop, push (2), pop.** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
   A) 2 2 1 1 2  
   B) 2 2 1 2 1  
   C) 2 2 2 2 1  
   D) 2 2 2 1 2

   answer: A — 2 2 1 1 2  
   explanation: Each pop returns the current top: 2, then 2, then 1, then 1, and finally 2.

38. **Stack operations are—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) delete, insertion  
   B) insertion, delete  
   C) push, pop  
   D) pop, push

   answer: C — push, pop  
   explanation: Push inserts on the top of the stack and pop removes from the top.

39. **Find the correct arranged data after stack operation?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 124]*  
   push(1) , push(2) , pop, push(1) , push(2) , pop, pop, pop, push(2)

   (a) 2 2 1 1  
   (b) 2 2 1 2 1  
   (c) 2 2 2 2 1  
   (d) 2 2 2 1 2

   answer: a — 2 2 1 1  
   explanation:
   
   | Operation | Stack | Pop Sequence |
   |---|---|---|
   | Push 1 | 1 | |
   | Push 2 | 1, 2 | |
   | Pop | 1 | 2 |
   | Push 1 | 1, 1 | |
   | Push 2 | 1, 1, 2 | |
   | Pop | 1, 1 | 2, 2 |
   | Pop | 1 | 2, 2, 1 |
   | Pop | Empty | 2, 2, 1, 1 |
   | Push 2 | 2 | |
   | Pop | Empty | 2, 2, 1, 1, 2 |

40. **Stack operations are** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 124]*  
   (a) delete, insertion  
   (b) insertion, delete  
   (c) push, pop  
   (d) pop, raer

   answer: c — push, pop

### Practice Questions (63)

1. **Consider the implementation of the stack using partially filled array. What goes wrong, if we try to store the top of the stack at location [0] and the bottom of the stack at the last position of the array:** *[nipu bhai mcq 106]*  
   (a) Both push and pop would require non-linear time  
   (b) Both push and pop would require linear time  
   (c) The stack could not be used to check balanced parenthesis  
   (d) The stack could not be used to evaluate postfix expression.

   answer: b — Both push and pop would require linear time
   explanation: With the top at index 0, every push or pop must shift all other elements by one place, which takes linear time.

2. **The following sequence of operations is performed on a stack: PUSH (10), PUSH (20), POP, PUSH (10), PUSH (20), POP, POP, POP, PUSH (20), POP The sequence of values popped out is:** *[nipu bhai mcq 106]*  
   (a) 20, 10, 20, 10, 20  
   (b) 20, 20, 10, 10, 20  
   (c) 10, 20, 20, 10, 20  
   (d) 20, 20, 10, 20, 10

   answer: b — 20, 20, 10, 10, 20
   explanation: Pops happen at the top: 20, then 20, 10, 10, and finally 20.

3. **Which of the following permutations can be obtained in the output (in the same order) using a stack assuming that the input is the sequence 1, 2, 3, 4, 5 in that order?** *[nipu bhai mcq 106]*  
   (a) 3, 4, 5, 1, 2  
   (b) 3, 4, 5, 2, 1  
   (c) 1, 5, 2, 3, 4  
   (d) 5, 4, 3, 1, 2

   answer: b — 3, 4, 5, 2, 1
   explanation: Push 1, 2, 3, pop 3; push 4, pop 4; push 5, pop 5; then pop 2 and 1 — giving 3, 4, 5, 2, 1.

4. **The best data structure to check whether an arithmetic expression has balanced parentheses is a** *[nipu bhai mcq 106]*  
   (a) queue  
   (b) stack  
   (c) tree  
   (d) list

   answer: b — stack
   explanation: Push each opening bracket and pop it when the matching closing bracket comes; the stack must be empty at the end.

5. **Which of the following is essential for converting an infix expression to the postfix form efficiently?** *[nipu bhai mcq 106]*  
   (a) An operator stack  
   (b) An operand stack  
   (c) An operator stack and an operand stack  
   (d) A parse tree

   answer: a — An operator stack
   explanation: The infix-to-postfix algorithm keeps operators on a stack until operators of lower precedence or a ")" come; operands go straight to the output.

6. **The postfix expression for the infix expression A + B \* (C+D)/F+D\*E is** *[nipu bhai mcq 106]*  
   (a) AB + CD + \*F/D + E\*  
   (b) ABCD + \*F/+DE\*+  
   (c) A \*B+ CD/F \*DE++  
   (d) A + BCD/F\* DE++

   answer: b — ABCD + \*F/+DE\*+
   explanation: B * (C + D) / F becomes BCD+*F/, then add A, then D*E: ABCD+*F/+DE*+.

7. **An item that is read as input can be either pushed to a stack and later popped and printed, or printed directly. Which of the following will be the output if the input is the sequence of items:- 1, 2, 3, 4, 5?** *[nipu bhai mcq 107]*  
   (a) 3, 4, 5, 1, 2  
   (b) 3, 4, 5, 2, 1  
   (c) 1, 5, 2, 3, 4  
   (d) 5, 4, 3, 1, 2

   answer: b — 3, 4, 5, 2, 1
   explanation: Push 1, 2, 3, pop 3; push 4, pop 4; push 5, pop 5; then pop 2 and 1 — giving 3, 4, 5, 2, 1.

8. **The best data structure to check whether an arithmetic expression has balanced parentheses is a** *[nipu bhai mcq 107]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) List

   answer: b — Stack
   explanation: Push each opening bracket and pop it when the matching closing bracket comes; the stack must be empty at the end.

9. **Consider the following statements:** *[nipu bhai mcq 107]*  
   (i) First-in-first out types of computations is efficiently supported by STACKS.

   (ii) Implementing LISTS on linked lists is more efficient than implementing LISTS on an array for almost all the basic LIST operations.

   (iii) Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices.

   (iv) Last-in-first-out type of computations is efficiently supported by QUEUES.

   (a) (ii), (iii) are true  
   (b) (i), (ii) are true  
   (c) (iii), (iv) are true  
   (d) (ii), (iv) are true

   answer: a — (ii), (iii) are true
   explanation: Stacks support LIFO and queues support FIFO, so (i) and (iv) are false; linked lists suit lists and a circular array suits queues, so (ii) and (iii) are true.

10. **A program attempts to generate as many permutations as possible of the string, 'abcd' by pushing the characters a, b, c, d in the same order onto a stack, but it may pop off the top character at any time. Which one of the following strings cannot be generated using this program?** *[nipu bhai mcq 107]*  
   (a) abcd  
   (b) dcba  
   (c) cbad  
   (d) cabd

   answer: d — cabd
   explanation: To output c first, a and b must still be on the stack with b above a, so a cannot come out before b; "cabd" is impossible.

11. **The following postfix expression with single digit operands in evaluated using a stack 8 2 3^ / 2 3 \* + 5 1\* − Note that ^ is the exponentiation operator. The top two elements of the stack after the first\* is evaluated are** *[nipu bhai mcq 108]*  
   (a) 6, 1  
   (b) 5, 7  
   (c) 3, 2  
   (d) 1, 5

   answer: a — 6, 1
   explanation: 2 3 ^ = 8, 8 / 8 = 1, then 2 3 * = 6; after the first * the stack holds 1 and 6 (top 6).

12. **What can we say about the array representation of a circular queue when it contains only one element?** *[nipu bhai mcq 108]*  
   (a) Front = Rear = Null  
   (b) Front = Rear + 1  
   (c) Front = Rear = −1  
   (d) Front = Rear ≠ Null

   answer: d — Front = Rear ≠ Null
   explanation: With exactly one element, front and rear point to the same valid index.

13. **Stack is useful for implementing** *[nipu bhai mcq 108]*  
   (a) radix sort  
   (b) breadth first search  
   (c) recursion  
   (d) None

   answer: c — recursion
   explanation: Function calls and returns follow LIFO order, so recursion is implemented with a stack.

14. **Reverse polish notation is often called** *[nipu bhai mcq 108]*  
   (a) postfix  
   (b) prefix  
   (c) infix  
   (d) None

   answer: a — postfix
   explanation: Reverse Polish notation writes operators after their operands, i.e. postfix.

15. **Consider the following operations performed on a stack of size 5 : Push (a); Pop() ; Push(b); Push(c); Pop(); Push(d); Pop();Pop(); Push (e) Which of the following statements is correct?** *[nipu bhai mcq 108]*  
   (a) Underflow occurs  
   (b) Stack operations are performed smoothly  
   (c) Overflow occurs  
   (d) None of the above

   answer: b — Stack operations are performed smoothly
   explanation: The stack never holds more than 2 items and is never popped when empty, so there is no overflow or underflow.

16. **In an empty queue rear and front can be initialized as** *[nipu bhai mcq 110]*  
   (a) rear = front = −1  
   (b) rear = front = 1  
   (c) rear=0 front= −1  
   (d) rear = −1, front = 0

   answer: a — rear = front = −1
   explanation: A common convention is front = rear = −1 for an empty queue.

17. **Deque is called** *[nipu bhai mcq 110]*  
   (a) double ended queue  
   (b) single ended queue  
   (c) an operation  
   (d) None of these

   answer: a — double ended queue
   explanation: A deque allows insertion and deletion at both ends, hence double-ended queue.

18. **A priority queue Q is used to implement a stack that stores characters. PUSH (C) is implemented INSERT (Q, C, K) where K is an appropriate integer key chosen by the implementation. POP is implemented as DELETE MIN(Q). For a sequence of operations, the keys chosen are in** *[nipu bhai mcq 110]*  
   (a) Non-increasing order  
   (b) Non-decreasing order  
   (c) Strictly increasing order  
   (d) Strictly decreasing order

   answer: d — Strictly decreasing order
   explanation: DELETE-MIN must return the most recently pushed item, so each new push needs a smaller key: strictly decreasing.

19. **Suppose a stack implementation supports an instruction REVERSE, which reverses the order of elements on the stack, in addition to the PUSH and POP instructions. Which one of the following statements is TRUE with respect to this modified stack?** *[nipu bhai mcq 111]*  
   (a) A queue cannot be implemented using this stack  
   (b) A queue can be implemented where ENQUEUE takes a single instruction and DEQUEUE takes a sequence of two instructions.  
   (c) A queue can be implemented where ENQUEUE takes a sequence of three instructions and DEQUEUE takes a single instruction.  
   (d) A queue can be implemented where both ENQUEUE and DEQUEUE take a single instruction each.

   answer: c — A queue can be implemented where ENQUEUE takes a sequence of three instructions and DEQUEUE takes a single instruction.
   explanation: ENQUEUE = REVERSE, PUSH, REVERSE (puts the item at the bottom); DEQUEUE = POP takes the oldest item from the top.

20. **The result evaluating the postfix expression 10 5 + 60 6/\* 8 – is** *[nipu bhai mcq 111]*  
   (a) 284  
   (b) 213  
   (c) 142  
   (d) 71

   answer: c — 142
   explanation: 10 + 5 = 15, 60 / 6 = 10, 15 × 10 = 150, 150 − 8 = 142.

21. **The initial configuration of a queue is a, b, c, d, ('a' is in the front end). To get the configuration d. c. b. a. one needs a minimum of** *[nipu bhai mcq 111]*  
   (a) 2 deletions and 3 additions.  
   (b) 3 deletions and 2 additions  
   (c) 3 deletions and 3 additions  
   (d) 3 deletions and 4 additions

   answer: c — 3 deletions and 3 additions
   explanation: Removing a, b, c and adding them back in the right order (as per the book's model) needs at least 3 deletions and 3 additions.

22. **If the sequence of operations: push(1), push(2). pop. push(1), push (2), pop, pop, pop, push (2). pop, are performed on a stack, the sequence of popped out values are** *[nipu bhai mcq 111]*  
   (a) 2, 2, 1, 1, 2  
   (b) 2, 2, 1, 2, 2  
   (c) 2, 1, 2, 2, 1  
   (d) 2, 1, 2, 2, 2

   answer: a — 2, 2, 1, 1, 2
   explanation: Pops happen at the top: 2, then 2, 1, 1, and finally 2.

23. **The postfix equivalent of the prefix \* + ab – c d is** *[nipu bhai mcq 125]*  
   (a) ab + cd – \*  
   (b) ab cd + – \*  
   (c) ab + cd \* –  
   (d) ab + – cd \*

   answer: a — ab + cd – \*
   explanation: * + a b − c d means (a + b) * (c − d), whose postfix is ab+cd−*.

24. **Stacks cannot be used to** *[nipu bhai mcq 125]*  
   (a) Evaluate an arithmetic expression in postfix form.  
   (b) Implement recursion.  
   (c) Convert a given arithmetic expression in infix form to its equivalent postfix form.  
   (d) Allocate resources (like CPU) by the operating system.

   answer: d — Allocate resources (like CPU) by the operating system.
   explanation: CPU scheduling by the OS uses queues; stacks are used for postfix evaluation, recursion and infix-to-postfix conversion.

25. **The postfix expression for the infix expression: A + B\* (C + D)/F+ D\*E is:** *[nipu bhai mcq 125]*  
   (a) AB + CD + \*F/D + E\*  
   (b) ABCD + \*F/ + DE\* +  
   (c) A\*B + CD? F\* DE ++  
   (d) F\*DE ++

   answer: b — ABCD + \*F/ + DE\* +
   explanation: B * (C + D) / F becomes BCD+*F/, then add A, then D*E: ABCD+*F/+DE*+.

26. **Stack is useful for implementing** *[nipu bhai mcq 125]*  
   (a) Recursion  
   (b) Breadth first search  
   (c) Depth first search  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)
   explanation: Both recursion (call stack) and depth-first search (explicit or recursive stack) use stacks.

27. **Which of the following is useful in implementing quick sort?** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

   answer: a — Stack
   explanation: A stack holds the sub-array bounds for non-recursive quick sort (or the recursion uses the call stack).

28. **The following sequence of operations is performed on a stack, PUSH(10), PUSH (20), POP, PUSH (10), PUSH (20), POP, POP, POP, PUSH(20), POP The sequence of values popped out is** *[nipu bhai mcq 126]*  
   (a) 10, 10, 20, 10, 20  
   (b) 20, 20, 10, 10, 20  
   (c) 10, 20, 20, 10, 20  
   (d) 20, 20, 10, 20, 10

   answer: b — 20, 20, 10, 10, 20
   explanation: Pops happen at the top: 20, then 20, 10, 10, and finally 20.

29. **The post fix form A + (B\* C) is** *[nipu bhai mcq 126]*  
   (a) ABC + \*  
   (b) AB + C\*  
   (c) AB\* C +  
   (d) AB\* C+

   answer: None of the options — the correct postfix is ABC * +
   explanation: B * C is done first, giving BC*, then A is added: the correct postfix is ABC*+, which none of the printed options shows exactly.

30. **The post fix form of (A + B) \* C is** *[nipu bhai mcq 126]*  
   (a) AB + C\*  
   (b) ABC\* +  
   (c) ABC\* C+  
   (d) ABC + \*

   answer: a — AB + C\*
   explanation: A + B is done first (AB+), then multiplied by C: AB+C*.

31. **The post fix form of A$ B * C – D + E/F/ (G + H) is** *[nipu bhai mcq 126]*  
   (a) AB $ C * D – EF/GH +/+  
   (b) AB$ C – D + EF/GH +  
   (c) AB $ C+ D – EF/GH –/+  
   (d) AB $ C – D* EF/GH++

   answer: a — AB $ C * D – EF/GH +/+
   explanation: $ (power) is done first: AB$, then *C, −D; E/F/(G+H) gives EF/GH+/; the final + joins them: AB$C*D−EF/GH+/+.

32. **The postfix form of A – B/(C*D$E) is** *[nipu bhai mcq 126], [nipu bhai mcq clouditorg exam]*  
   (a) ABCDE$*/–  
   (b) AB/C*DE$  
   (c) ABCDE$ –/*  
   (d) ABCDE/–*$

   answer: a — ABCDE$*/–
   explanation: D$E first, then C*(…), then B/(…), then A − (…): ABCDE$*/−.

33. **The prefix form of A – B/(C*D$ E) is** *[nipu bhai mcq 126]*  
   (a) –/\* AB(C – D)  
   (b) – ABCD* DE$  
   (c) – A/B C$DE  
   (d) –A/BC* $DE

   answer: c — – A/B C$DE
   explanation: The prefix form is −A/B*C$DE; option (c) is this expression with the * missing in print.

34. **The prefix of (A + B)** *[nipu bhai mcq 126]*  
   (a) + – AB (C – D)  
   (b) A – BCDE $*/–  
   (c) \*+ AB – CD  
   (d) \*AB + CD

   answer: c — \*+ AB – CD
   explanation: (A + B) * (C − D) in prefix is *+AB−CD.

35. **What is the post fix form of the following prefix – A/B* C$DE** *[nipu bhai mcq 126]*  
   (a) ABCDE $*/–  
   (b) ABC + \* –  
   (c) ABC\* ED\*/  
   (d) AB + \* CD –

   answer: a — ABCDE $*/–
   explanation: −A/B*C$DE means A − (B / (C * (D $ E))), whose postfix is ABCDE$*/−.

36. **Deque is called** *[nipu bhai mcq 127]*  
   (a) Double ended queue  
   (b) Single ended queue  
   (c) An operation  
   (d) None of the above.

   answer: a — Double ended queue
   explanation: A deque allows insertion and deletion at both ends, hence double-ended queue.

37. **The correct pop function is** *[nipu bhai mcq 127]*  
   (a) S → arr [(S → top) – –];  
   (b) S → arr (S → top)]:  
   (c) S → arr [S → top]:  
   (d) None of the above

   answer: a — S → arr [(S → top) – –];
   explanation: Pop returns the top element and then decrements top: arr[(top)−−].

38. **In an empty queue, rear and front can be initialized as** *[nipu bhai mcq 127]*  
   (a) rear = front = –1  
   (b) rear = front = 1  
   (c) rear = 0, front = –1  
   (d) rear = –1, front = 0

   answer: a — rear = front = –1
   explanation: A common convention is front = rear = −1 for an empty queue.

39. **A stack follows which principle?** *[nipu bhai mcq clouditorg exam]*  
   (a) LIFO  
   (b) FIFO  
   (c) Random access  
   (d) Priority order

   answer: a — LIFO
   explanation: Last In, First Out.

40. **The value of the postfix expression 2 3 + 4 \* is** *[nipu bhai mcq clouditorg exam]*  
   (a) 14  
   (b) 24  
   (c) 9  
   (d) 20

   answer: d — 20
   explanation: (2 + 3) x 4 = 20. Stack is used to evaluate postfix.

41. **A circular queue uses an array of size 8. The front is at index 6 and the rear (last element) is at index 1. How many elements are in the queue?** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 3  
   (c) 6  
   (d) 4

   answer: d — 4
   explanation: Count = (rear - front + size) mod size + 1 = (1 - 6 + 8) mod 8 + 1 = 4.

42. **The value of the postfix expression 5 6 2 + \* 12 4 / - is** *[nipu bhai mcq clouditorg exam]*  
   (a) 42  
   (b) 40  
   (c) 27  
   (d) 37

   answer: d — 37
   explanation: 6+2 = 8; 5 x 8 = 40; 12/4 = 3; 40 - 3 = 37.

43. **If the numbers 1, 2, 3, 4 are pushed in this order and pops may occur at any time, how many different pop orders are possible?** *[nipu bhai mcq clouditorg exam]*  
   (a) 16  
   (b) 24  
   (c) 14  
   (d) 10

   answer: c — 14
   explanation: The number of stack permutations of n items is the Catalan number C4 = 14.

44. **A queue is implemented using two stacks. The amortised cost of dequeue is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(log n)  
   (b) O(n²)  
   (c) O(n)  
   (d) O(1)

   answer: d — O(1)
   explanation: Each element is moved between the stacks at most once.

45. **The following sequence of operations is performed on a stack: PUSH(5), PUSH(8), POP, PUSH(3), PUSH(9), POP, POP, POP, PUSH(7), POP. The sequence of values popped out is:** *[nipu bhai mcq clouditorg exam]*  
   (a) 8, 9, 5, 3, 7  
   (b) 9, 8, 3, 5, 7  
   (c) 8, 9, 3, 5, 7  
   (d) 8, 3, 9, 5, 7

   answer: c — 8, 9, 3, 5, 7
   explanation: Simulate the stack: pops return 8, then 9, then 3, then 5, then 7.

46. **Which of the following permutations can be obtained in the output (in the same order) using a stack, assuming the input is the sequence 1, 2, 3, 4, 5 in that order?** *[nipu bhai mcq clouditorg exam]*  
   (a) 5, 3, 4, 1, 2  
   (b) 4, 1, 2, 3, 5  
   (c) 3, 1, 2, 4, 5  
   (d) 2, 3, 5, 4, 1

   answer: d — 2, 3, 5, 4, 1
   explanation: 2,3,5,4,1 is obtainable (push 1,2 pop 2; push 3 pop 3; push 4,5 pop 5,4; pop 1). In the others, an element that was pushed earlier would have to be popped before a later one on top of it.

47. **The result of evaluating the postfix expression 12 3 + 40 8 / \* 5 - is** *[nipu bhai mcq clouditorg exam]*  
   (a) 60  
   (b) 70  
   (c) 85  
   (d) 75

   answer: b — 70
   explanation: 12+3 = 15; 40/8 = 5; 15 x 5 = 75; 75 - 5 = 70.

48. **The postfix expression for the infix expression A \* B + (C - D) / F \* E is** *[nipu bhai mcq clouditorg exam]*  
   (a) AB\*C-DF/E\*+  
   (b) AB\*CD-F/E\*+  
   (c) ABCD-\*F/E\*+  
   (d) AB\*CD-/FE\*+

   answer: b — AB\*CD-F/E\*+
   explanation: Apply precedence and left-associativity: A\*B, (C-D)/F, then (C-D)/F\*E, and finally the addition.

49. **The initial configuration of a queue is p, q, r, s, t (p is at the front). To get the configuration t, s, r, q, p one needs a minimum of** *[nipu bhai mcq clouditorg exam]*  
   (a) 4 deletions and 4 additions  
   (b) 3 deletions and 4 additions  
   (c) 5 deletions and 5 additions  
   (d) 4 deletions and 3 additions

   answer: a — 4 deletions and 4 additions
   explanation: Deleting p,q,r,s and re-adding s,r,q,p behind t reverses the order: 4 deletions and 4 additions.

50. **Which data structure follows the FIFO principle?** *[nipu bhai mcq clouditorg exam]*  
   (a) Queue  
   (b) Binary tree  
   (c) Stack  
   (d) Graph

   answer: a — Queue
   explanation: A queue removes the element that was inserted first.

51. **Which of the following applications may use a stack?** *[nipu bhai mcq clouditorg exam]*  
   (a) A parenthesis balancing program  
   (b) Keeping track of local variables at run time  
   (c) Syntax analyzer for a compiler  
   (d) All of the above

   answer: d — All of the above
   explanation: Bracket matching pushes open brackets onto a stack, function calls keep their local variables in stack frames on the call stack, and parsers use a stack to handle nested structure. All three use a stack.

52. **What is the maximum number of parentheses on the stack at any one time when a balancing algorithm analyzes ((())(())(()))?** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3
   explanation: Each '(' is pushed and each ')' pops one. The stack size goes 1, 2, 3, 2, 1, 2, 3, 2, 1, 2, 3, 2, 1, 0, so the maximum is 3.

53. **Evaluate the postfix expression: 6 9 2 + \* 12 3 / -** *[nipu bhai mcq clouditorg exam]*  
   (a) 66  
   (b) 83  
   (c) 62  
   (d) None of these

   answer: c — 62
   explanation: 9 2 + = 11, then 6 11 \* = 66. Next 12 3 / = 4. Finally 66 4 - = 62.

54. **What is the prefix form of [a + (b - c)] \* [(d - e) / (f + g - h)]?** *[nipu bhai mcq clouditorg exam]*  
   (a) \* + a - b c - / d e - + f g h  
   (b) \* + a - b c / - d e - + f g h  
   (c) \* + a - b c / - e d + - f g h  
   (d) \* + a b - c / - e d + - f g h

   answer: b — \* + a - b c / - d e - + f g h
   explanation: a + (b - c) becomes + a - b c. (d - e) becomes - d e. f + g - h is (f + g) - h, which becomes - + f g h. The division gives / - d e - + f g h, and the whole expression is \* + a - b c / - d e - + f g h.

55. **The following operations are performed on an empty stack:** *[nipu bhai mcq clouditorg exam]*  
   ```text
   PUSH(10), PUSH(20), POP, PUSH(10), PUSH(20), POP, POP, POP, PUSH(20), POP
   What is the sequence of popped values?
   ```
   (a) 20, 10, 20, 10, 20  
   (b) 10, 20, 10, 10, 20  
   (c) 10, 20, 20, 10, 20  
   (d) None of these

   answer: d — None of these
   explanation: The first POP returns 20. After pushing 10 and 20 again, the next three POPs return 20, 10, 10. The last POP returns 20. The sequence 20, 20, 10, 10, 20 matches none of the options.

56. **Assume +, - and \* are left-associative and ^ is right-associative, with precedence ^ > \* > + = -. What is the postfix form of a + b \* c - d ^ e ^ f?** *[nipu bhai mcq clouditorg exam]*  
   (a) ab+c\*def^^-  
   (b) abc\*+de^f^-  
   (c) abc\*+def^^-  
   (d) abc\*def^^-+

   answer: c — abc\*+def^^-
   explanation: ^ is right-associative, so d ^ e ^ f = d ^ (e ^ f), giving def^^. b \* c gives bc\*. + and - are left-associative, so the expression is (a + b\*c) - (d^e^f), which gives abc\*+ followed by def^^-.

57. **What is the postfix form of A + B \* (C + D) / F + D \* E?** *[nipu bhai mcq clouditorg exam]*  
   (a) AB+CD+\*F/D+E\*  
   (b) ABCD+\*F/+DE\*+  
   (c) A\*B+CD/F\*DE++  
   (d) A+\*BCD/F\*DE++

   answer: b — ABCD+\*F/+DE\*+
   explanation: B \* (C + D) gives BCD+\*, and dividing by F gives BCD+\*F/. Adding A gives ABCD+\*F/+. Adding D \* E (DE\*) last gives ABCD+\*F/+DE\*+.

58. **Which of the following is essential for converting an infix expression to postfix form efficiently?** *[nipu bhai mcq clouditorg exam]*  
   (a) An operator stack  
   (b) An operand stack  
   (c) Both an operator stack and an operand stack  
   (d) A parse tree

   answer: a — An operator stack
   explanation: During conversion, operands go straight to the output. Only operators and parentheses have to wait, and they wait on a stack. An operand stack is needed to evaluate a postfix expression, not to produce one.

59. **In a circular queue of size 'n', which condition indicates that the queue is full? (Assume 'front' and 'rear' are initialized to 0)** *[nipu bhai mcq clouditorg exam]*  
   (a) front == rear  
   (b) (rear + 1) % n == front  
   (c) rear == n - 1  
   (d) front == (rear + 1) % n

   answer: b — (rear + 1) % n == front
   explanation: In a standard circular queue implementation using arrays, the queue is full when the next position of 'rear' equals 'front', which is (rear + 1) % n == front.

60. **Which data structure is best for implementing recursion?** *[nipu bhai mcq clouditorg exam]*  
   (a) Queue  
   (b) Stack  
   (c) Heap  
   (d) Linked List

   answer: b — Stack
   explanation: Recursion uses the call stack internally.

61. **Which data structure allows insertion/deletion at both ends?** *[nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Deque  
   (c) Heap  
   (d) Trie

   answer: b — Deque
   explanation: Deque supports operations at front and rear.

62. **What is the result of evaluating the postfix expression: 5 3 + 8 2 / - ?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 12

   answer: a — 4
   explanation: Using a stack: Push 5, Push 3, Pop both and add (5+3=8), Push 8. Push 8, Push 2, Pop both and divide (8/2=4), Push 4. Pop 4 and 8, subtract (8-4=4). Result is 4.

63. **If you implement a Queue using two Stacks, what is the amortized time complexity of the enqueue operation? (Assuming enqueue pushes directly to Stack 1)** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n^2)

   answer: a — O(1)
   explanation: If enqueue simply pushes the element onto Stack 1, the operation takes O(1) time. The expensive O(n) operation of moving elements between stacks only happens during a dequeue.

## Data Structure Basics (57)

### Core Data Structure Concepts (56)

#### Previous Year Questions (27)

1. **Which of the following is a non linear data structure?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Array  
   (b) Graph  
   (c) Queue  
   (d) Linked list

   answer: b — Graph  
   explanation: A graph connects each node to many others with no single sequence, so it is non-linear; arrays, queues and linked lists are linear.

2. **Which data Structure is suitable to represent hierarchical relationship between elements?** *[NPCBL 2023 nipu bhai mcq 98]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Tree

   answer: d — Tree

3. **Which of the data structure is linear type?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) Tree  
   b) Binary Tree  
   c) Queue  
   d) Graph

   answer: c — Queue  
   explanation: A queue stores elements one after another in a single sequence, which makes it linear; trees and graphs are non-linear.

4. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) various type data  
   B) Only pointer type data  
   C) Classes data  
   D) Same type many data

   answer: D — Same type many data  
   explanation: An array is a fixed collection of elements that must all be of the same data type, stored in contiguous memory.

5. **LIFO data structure কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) File  
   D) কোনটি নয়

   answer: B — Stack  
   explanation: A stack is Last In First Out — the item pushed most recently is the first one popped.

6. **Linked list এ ন্যূনতম দুইটি field থাকে। একটি হচ্ছে data field, তবে অন্যটি কি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Pointer to char  
   B) Node  
   C) Pointer to node  
   D) Null

   answer: C — Pointer to node  
   explanation: Each node stores its data plus a pointer holding the address of the next node.

7. **নিচের কোনটি একটি valid postfix expression?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) a*b(c+d)  
   B) abc*+de-+  
   C) +ab  
   D) a+b-c

   answer: B — abc*+de-+  
   explanation: Scanning it on a stack works out cleanly: b*c, then a+(b*c), then d-e, and finally the two are added — every operator finds its two operands.

8. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 111]*  
   (a) various type data  
   (b) Only pointer type data  
   (c) Same type many data  
   (d) Classes data

   answer: c — Same type many data

9. **Which of the following data structure is non-linear type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam]*  
   A) Strings  
   B) Lists  
   C) Stacks  
   D) None of these

   answer: D — None of these  
   explanation: Strings, lists and stacks are all linear structures; the non-linear ones are trees and graphs.

10. **The maximum number of binary trees that can be formed with three unlabeled nodes is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [nipu bhai mcq clouditorg exam]*  
   A) 1  
   B) 3  
   C) 5  
   D) 4

   answer: C — 5  
   explanation: The number of distinct binary trees on n unlabelled nodes is the Catalan number, and for n = 3 that is 5.

11. **নিচের কোনটি দিয়ে Graph represent করা যায়?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Adjacency list  
   D) Pointer

   answer: C — Adjacency list  
   explanation: A graph is stored either as an adjacency matrix or, more compactly for sparse graphs, as an adjacency list.

12. **Which one is less costly for insertion at a particular position?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Array  
   B) Queue  
   C) Link List  
   D) Stack

   answer: C — Link List  
   explanation: Inserting into a linked list only rewires two pointers, while an array must shift every following element.

13. **Which data structure required evaluating a postfix expression is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Link List  
   D) Array

   answer: B — Stack  
   explanation: Operands are pushed and each operator pops the top two values, so postfix evaluation needs a stack.

14. **Link List can be implemented by using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Array  
   B) Pointer  
   C) Both A and B  
   D) None of above

   answer: C — Both A and B  
   explanation: A linked list is normally built with pointers and dynamic nodes, but it can also be simulated in an array using index values as links.

15. **Which following data structure is linear type?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Strings  
   B) Lists  
   C) Queue  
   D) All of above

   answer: D — All of above  
   explanation: Strings, lists and queues all store elements in one sequence, so all three are linear.

16. **An array contains the following letters, Color = {E, L, E, C, T, I, O, N}. The value of the variable, E=3, Color[E] points to which value?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) E  
   B) C  
   C) T  
   D) 1

   answer: B — C  
   explanation: Indexing starts at 0, so Color[3] is the fourth letter of {E, L, E, C, T, I, O, N}, which is C.

17. **The operation of processing each element in the list is known as-----** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Sorting  
   B) Merging  
   C) Inserting  
   D) Traversal

   answer: D — Traversal  
   explanation: Visiting and processing every element of a structure exactly once is called traversal.

18. **Which of the following data structure are index structures?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) linear array  
   B) link list  
   C) both a and b  
   D) none

   answer: C — both a and b  
   explanation: A linear array is indexed by position and a linked list can be used to build index structures, so both qualify.

19. **The term push and pop related to -** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Array  
   B) list  
   C) stack  
   D) all of this

   answer: C — stack  
   explanation: Push adds an item to the top of a stack and pop removes it.

20. **Which data structure is used for indexing?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Binary tree  
   B) B+ tree  
   C) Stack  
   D) Link List

   answer: B — B+ tree  
   explanation: A B+ tree keeps all the keys in sorted leaf nodes linked together, which suits both range scans and single lookups, so databases use it for indexes.

21. **The Term push and Pop is related to the** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) Array  
   B) Lists  
   C) Stacks  
   D) All of the above

   answer: C — Stacks  
   explanation: Push and pop are the two basic stack operations.

22. **Which of the following data structure is non-linear type?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) String  
   B) Lists  
   C) Stacks  
   D) None

   answer: D — None  
   explanation: Strings, lists and stacks are linear structures, so none of them is non-linear.

23. **The operation of processing each element in the list is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Traversal  
   B) Merging  
   C) Inserting  
   D) Sorting

   answer: A — Traversal  
   explanation: Traversal means visiting every element of the list once to process it.

24. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) Linked list  
   B) array  
   C) graph  
   D) None

   answer: C — graph  
   explanation: A graph has no single sequence of elements, so it is non-linear; arrays and linked lists are linear.

25. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 98]*  
   (a) linked list  
   (b) array  
   (c) graph  
   (d) None

   answer: c — graph

26. **When a new data is inserted into a data structure, but there is no available space; this situation is usually called ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) underflow  
   B) overflow  
   C) houseful  
   D) saturated

   answer: B — overflow  
   explanation: Trying to insert into a full structure with no free space is called overflow; removing from an empty one is underflow.

27. **To represent hierarchical relationship between element, which data Structure is suitable?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) Desuetude  
   B) Priority  
   C) Tree  
   D) Graph

   answer: C — Tree  
   explanation: A tree naturally models parent-child relationships, which is exactly a hierarchy.

#### Practice Questions (29)

1. **An array of similar data types which themselves are a collection of dissimilar data type are ----** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Trees  
   (c) Array of Structure  
   (d) All of the mentioned

   answer: c — Array of Structure
   explanation: Each array element is a structure (which holds members of different types), so it is an array of structures.

2. **Which of the following expressions accesses the (i, j)$^{th}$ entry of a (m × n) matrix stored in column major form?** *[nipu bhai mcq 125]*  
   (a) n × (i – 1) + j  
   (b) m × (j – 1) + i  
   (c) m × (n – j) + j  
   (d) n × (m – i) + j

   answer: b — m × (j – 1) + i
   explanation: In column-major order the j − 1 full columns before column j hold m(j − 1) elements, so (i, j) is at position m(j − 1) + i.

3. **The process of accessing data stored in tape is similar to manipulating data on a** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Heap

   answer: c — List
   explanation: Tape data is read one record after another in order, just like walking through a (linked) list.

4. **The smallest element of an array's index is called its** *[nipu bhai mcq 126]*  
   (a) Lower bound  
   (b) Upper bound  
   (c) Range  
   (d) Extraction

   answer: a — Lower bound
   explanation: The smallest index of an array is its lower bound; the largest is its upper bound.

5. **Sparse matrices have** *[nipu bhai mcq 132]*  
   (a) Many zero entries  
   (b) Many non-zero entries  
   (c) Higher dimension  
   (d) None of the above

   answer: a — Many zero entries
   explanation: A sparse matrix is one in which most of the entries are zero.

6. **In which of the following cases, linked list implementations of sparse matrices consume the same memory space as the conventional way of storing the entire array? (Assume all data-types need the same amount of storage.)** *[nipu bhai mcq 168]*  
   (a) 5 x 6 matrix with 9 non-zero entries  
   (b) 5 x 6 matrix with 8 non-zero entries  
   (c) 6 x 5 matrix with 8 non-zero entries  
   (d) 6 x 5 matrix with 9 non-zero entries

   answer: c — 6 x 5 matrix with 8 non-zero entries
   explanation: The linked form stores extra fields (row, column, link) for every non-zero entry, so only a small number of non-zero entries uses the same space as all 30 cells; the book's key gives the 6 × 5 matrix with 8 entries.

7. **How many real links are required to store a sparse matrix of 10 rows, 10 columns, and 15 non-zero entries, (Pick the closest answer)** *[nipu bhai mcq 168]*  
   (a) 15  
   (b) 20  
   (c) 50  
   (d) 100

   answer: a — 15
   explanation: Roughly one link per non-zero entry is needed to chain the 15 entries, so about 15 links (book's key).

8. **An Abstract Data Type (ADT) is** *[nipu bhai mcq 86]*  
   (a) Same as an abstract class  
   (b) A data type that cannot be instantiated  
   (c) A data type for which only the operations defined on it can be used, but none else  
   (d) All of the above

   answer: c — A data type for which only the operations defined on it can be used, but none else
   explanation: An ADT is defined by its operations; users can only work with it through those operations and cannot see how it is implemented.

9. **What is a data structure?** *[nipu bhai mcq 98]*  
   (a) A programming language  
   (b) A collection of algorithms  
   (c) A way to store and organize data  
   (d) A type of computer hardware

   answer: c — A way to store and organize data
   explanation: A data structure is a way of storing and organising data so it can be used efficiently.

10. **Abstract Data Type (ADT) specifies** *[nipu bhai mcq 99]*  
   (a) The components, their structural relationship  
   (b) The list of operations that are allowed to be performed  
   (c) Both (a) and (b)  
   (d) None of the above

   answer: c — Both (a) and (b)
   explanation: An ADT specifies the components with their relationships and the set of operations allowed on them.

11. **Let A be a two-dimensional array declared as follows:** *[nipu bhai mcq 99]*  
   A: array [1... 10] [1.....15] of integer;
   Assuming that each integer takes one memory location. The array is stored in row-major order and the first element of the array is stored at a location 100, what is the address of the element A[i][j]?

   (a) 15i + j + 84  
   (b) 15j + i + 84  
   (c) 10i + j + 89  
   (d) 10j + i + 89

   answer: a — 15i + j + 84
   explanation: Row-major: address = 100 + (i − 1) × 15 + (j − 1) = 15i + j + 84.

12. **In a compact single dimensional array representation for lower triangular matrices (i.e all the elements above the diagonal are zero of size n x n, non-zero elements (i.e. elements o the lower triangle of each row) are stored one after another, starting from the first row, the index o the (i, j)th element of the lower triangular matrix in this new representation is:** *[nipu bhai mcq 100]*  
   (a) i + j  
   (b) i + j - 1  
   (c) (j - 1) + i(i - 1)/2  
   (d) i + j(j - 1)/2

   answer: c — (j - 1) + i(i - 1)/2
   explanation: Rows 1 to i − 1 hold 1 + 2 + … + (i − 1) = i(i − 1)/2 elements, and (i, j) comes j − 1 places later in row i.

13. **An n \* n array v is defined as follows:** *[nipu bhai mcq 100]*  
   V[i, j] = i - j for all i, j, 1 ≤ i ≤ n, 1 ≤ j ≤ n
   The sum of the elements of the array v is

   (a) 0  
   (b) n - 1  
   (c) $n^2 - 3n + 2$  
   (d) $n^2(n + 1)/2$

   answer: a — 0
   explanation: Every entry i − j is cancelled by the opposite entry j − i, so the total is 0.

14. **Suppose you are given an array s[1...n] and a procedure reverse (s, i. j) which reverses the order of elements in between positions i and j (both inclusive). What does the following sequence do, where 1 ≤ k ≤ n:** *[nipu bhai mcq 100]*  
   ```c
   reverse (s, 1, k);
   reverse (s, k + 1, n);
   reverse (s, 1, n);
   ```

   (a) Rotates s left by k positions  
   (b) Leaves s unchanged  
   (c) Reverses all elements of s  
   (d) None of the above

   answer: a — Rotates s left by k positions
   explanation: Reversing the first k, then the rest, then the whole array moves the first k elements to the end: a left rotation by k.

15. **A program P reads in 500 integers in the range (0, 100) representing the scores of 500 students. If prints the frequency of each score above 50, what would be the best way for P to store the frequencies?** *[nipu bhai mcq 100]*  
   (a) An array of 50 numbers  
   (b) An array of 100 numbers  
   (c) An array of 500 numbers  
   (d) A dynamically allocated array of 550 numbers

   answer: a — An array of 50 numbers
   explanation: Only scores 51 to 100 are needed, so an array of 50 counters is enough.

16. **Let A be a square matrix of size n x n. Consider the following pseudo code. What is the expected output?** *[nipu bhai mcq 101]*  
   ```c
   C = 100;
   for i = 1 to n do
       for j = 1 to n do
       {
           Temp = A[i][j] + C;
           A[i][j] = A[j][i];
           A[j][i] = Temp - C;
       }
   for 1 to n do
       for j = 1 to n do
           output (A[i][j]);
   ```

   (a) The matrix A itself  
   (b) Transpose of the matrix A  
   (c) Adding 100 to the upper diagonal elements and subtracting 100 from lower diagonal elements of A  
   (d) None of the above

   answer: a — The matrix A itself
   explanation: Every pair (i, j) is swapped twice (once at (i, j) and once at (j, i)), so the matrix returns to its original form.

17. **If an array is declared as int A[-3..5], then total number of elements in the array is:** *[nipu bhai mcq 102]*  
   (a) 7  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9
   explanation: Indices −3 to 5 give 5 − (−3) + 1 = 9 elements.

18. **Record in C is called—** *[nipu bhai mcq 102]*  
   (a) structure  
   (b) union  
   (c) array  
   (d) linked list

   answer: a — structure
   explanation: A record (a group of related fields) is represented in C by a structure.

19. **The array is a ___ data structure and a linked list is a ___ data structure?** *[nipu bhai mcq 102]*  
   (a) static, static  
   (b) dynamic, static  
   (c) static, dynamic  
   (d) dynamic, dynamic

   answer: c — static, dynamic
   explanation: An array has a fixed size set when it is created (static); a linked list grows and shrinks at run time (dynamic).

20. **An integer array a[10] (0-indexed) starts at address 2000 and each int takes 4 bytes. What is the address of a[7]?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2028  
   (b) 2024  
   (c) 2036  
   (d) 2032

   answer: a — 2028
   explanation: Address = 2000 + 7 x 4 = 2028.

21. **int m[5][6] is stored in row-major order starting at address 1000, and each element takes 2 bytes (0-indexed). The address of m[3][4] is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1036  
   (b) 1052  
   (c) 1044  
   (d) 1028

   answer: c — 1044
   explanation: Address = 1000 + (3 x 6 + 4) x 2 = 1044.

22. **A 100 x 100 sparse matrix has 50 non-zero entries stored in triplet form (row, column, value). How many values are stored (ignoring any header)?** *[nipu bhai mcq clouditorg exam]*  
   (a) 150  
   (b) 100  
   (c) 10000  
   (d) 50

   answer: a — 150
   explanation: Each non-zero entry needs 3 values: 50 x 3 = 150.

23. **char a[50][80]; Assuming byte addressing and that the array starts at address 0, the address of a[20][30] is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1030  
   (b) 1630  
   (c) 2030  
   (d) 1600

   answer: b — 1630
   explanation: Address = (i x columns + j) x size = (20 x 80 + 30) x 1 = 1630.

24. **Let A be a two-dimensional array declared as A: array [1..8][1..12] of integer. Each integer takes one memory location, the array is stored in row-major order and the first element is at location 200. The address of A[i][j] is** *[nipu bhai mcq clouditorg exam]*  
   (a) 8i + j + 191  
   (b) 12i + j + 187  
   (c) 12j + i + 187  
   (d) 8j + i + 191

   answer: b — 12i + j + 187
   explanation: Address = 200 + (i-1) x 12 + (j-1) = 12i + j + 187.

25. **If an array is declared as int A[-5..4], then the total number of elements in the array is** *[nipu bhai mcq clouditorg exam]*  
   (a) 8  
   (b) 10  
   (c) 11  
   (d) 9

   answer: b — 10
   explanation: Number of elements = UB - LB + 1 = 4 - (-5) + 1 = 10.

26. **Given an array S[1..8] = [1,2,3,4,5,6,7,8] and the sequence reverse(S,1,3); reverse(S,4,8); reverse(S,1,8); what does S contain afterwards?** *[nipu bhai mcq clouditorg exam]*  
   (a) [8,7,6,5,4,3,2,1]  
   (b) [6,7,8,1,2,3,4,5]  
   (c) [3,2,1,8,7,6,5,4]  
   (d) [4,5,6,7,8,1,2,3]

   answer: d — [4,5,6,7,8,1,2,3]
   explanation: The three reversals rotate the array left by k = 3 positions.

27. **An n x n array v is defined as follows: v[i, j] = i-j for all i, j, 1 \<= i, j \<= n. The sum of the elements of the array v is** *[nipu bhai mcq clouditorg exam]*  
   (a) 0  
   (b) n-1  
   (c) n^2 - 3n + 2  
   (d) n^2 (n+1)/2

   answer: a — 0
   explanation: Since v[i,j] = i-j and v[j,i] = j-i, every element has a corresponding negative, resulting in a total sum of zero.

28. **What is the amortized complexity of push_back in dynamic array/vector?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n log n)

   answer: a — O(1)
   explanation: Occasional resizing happens, but average insertion is O(1).

29. **Which of the following highly uses the concept of an array?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Search tree  
   (b) Caching  
   (c) Spatial locality  
   (d) Scheduling of Processes

   answer: c — Spatial locality
   explanation: Array elements are contiguous in memory, which matches spatial locality.

### Off-topic / Misplaced Content (1)

#### Previous Year Questions (1)

1. **Which is correct?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)]*  
   A) <body color= 'yello'>  
   B) <body bgcolor= 'yello'>  
   C) <body background> yellow<body>  
   D) <body background= 'yellow'>

   answer: B — <body bgcolor= 'yello'>  
   explanation: The background colour of a page is set with the bgcolor attribute of the body tag.

## Linked List (36)

### Previous Year Questions (14)

1. **What is the time complexity used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n²)

   answer: a — O(1)
   explanation: Only the new node's pointer and the head pointer change.

2. **What is the term commonly used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 103]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O($n^2$)

   answer: a — O(1)

3. **What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) \Theta(n)  
   (b) \Theta(n \log n)  
   (c) \Theta(n^2)  
   (d) \Theta(1)

   answer: c — Θ(n²)  
   explanation: Each of the n insertions may have to walk past every element already stored, giving 1+2+...+n comparisons.

4. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) \log(2*n)  
   (b) \frac{n}{2}  
   (c) n  
   (d) \log(2*n)-1

   answer: c — n  
   explanation: A linked list can only be searched sequentially, so in the worst case all n nodes are compared.

5. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node Q from the list?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) O(n)  
   (B) O(log2 n)  
   (C) O(logn)  
   (D) O(1)

   answer: D — O(1)  
   explanation: Copy the next node's data into x and unlink that next node, which takes constant time (this trick fails only for the last node).

6. **In a doubly linked list, the number of pointers affected for an insertion operation will be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

   answer: D — None of these  
   explanation: Inserting in the middle of a doubly linked list changes 4 pointers — the new node's prev and next, plus one link in each neighbour — and 4 is not offered.

7. **The time required to search an element in a linked list of length n is-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) O (log n)  
   (B) O (n)  
   (C) O (1)  
   (D) O (n^2)

   answer: B — O (n)  
   explanation: There is no random access in a linked list, so searching means traversing up to n nodes.

8. **The minimum number of fields with each node of doubly linked list is** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) 1  
   (B) 2  
   (C) 3  
   (D) 4

   answer: C — 3  
   explanation: A doubly linked node holds the data, a pointer to the previous node and a pointer to the next node.

9. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 122]*  
   (a) log(2\*n)  
   (b) n/2  
   (c) n  
   (d) log(2\*n) − 1

   answer: c — n

10. **What does following function do for a given Linked List with first node as head?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*
   ```c
   void fun1(struct node* head) {
   if (head == NULL)
   return;
   fun1(head->next);
   printf("%d",head->data);
   }
   ```
   a. Prints all nodes of linked lists  
   b. Prints all nodes of linked list in reverse order  
   c. Prints alternate nodes of Linked List  
   d. Prints alternate nodes in reverse order

   answer: b — Prints all nodes of linked list in reverse order  
   explanation: The function recurses to the end of the list first and prints on the way back, so the last node is printed first.

11. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
   a. \theta(n)  
   b. \theta(n\log n)  
   c. \theta(1)  
   d. \theta(n^2)

   answer: d — θ(n²)  
   explanation: Keeping the list sorted means each insertion may scan the whole list built so far, which sums to O(n²).

12. **Linked list এর ন্যূনতম দুইটি field থাকে একটি হচ্ছে data field,তবে অন্যটি কি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 103]*  
   (a) Pointer to char  
   (b) Node  
   (c) Pointer  
   (d) node

   answer: c — Pointer

13. **Link list can be implement using?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Array  
   B) Pointers  
   C) Both A & B  
   D) None of these

   answer: C — Both A & B  
   explanation: A linked list is normally built from pointers and dynamic nodes, but it can also be simulated in an array using indices as links.

14. **What is the time complexity to count the number of elements in the linked list?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) O(1)  
   B) O(n)  
   C) O(\log n)  
   D) O(n \log n)

   answer: B — O(n)  
   explanation: There is no stored size, so counting requires walking every node once.

### Practice Questions (22)

1. **In the worst case, the number of comparisons needed to search singly linked list of length n for a given element is** *[nipu bhai mcq 104]*  
   (a) log₂n  
   (b) O(n²)  
   (c) log₂n − 1  
   (d) n

   answer: d — n
   explanation: In the worst case the element is at the end or absent, so all n nodes must be compared.

2. **Consider the function defined below:** *[nipu bhai mcq 104]*  
   ```c
   struct item
   {
       int data;
       struct item* next;
   };
   int f(struct item *p)
   {
       return((p == NULL)||(p → next == NULL)||
       ((p→data <= p→ next→ data)&& (p→next)));
   }
   ```

   For a given linked list p, the function f returns 1 if and only if

   (a) The list is empty or has exactly one element.  
   (b) The elements in the list are sorted in non-decreasing order of data value.  
   (c) The elements in the list are sorted in non-increasing order of data value.  
   (d) Not all elements in the list have the same data value

   answer: b — The elements in the list are sorted in non-decreasing order of data value.
   explanation: In the original recursive version, f returns 1 only if every node's data is ≤ the next node's, i.e. the list is in non-decreasing order.

3. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best-known algorithm to delete the node x from the list?** *[nipu bhai mcq 104]*  
   (a) O(n)  
   (b) O(logn)  
   (c) O(log²n)  
   (d) O(1)

   answer: d — O(1)  
   explanation: Copy the next node's data into x and unlink that next node, which takes constant time (the trick fails only if x is the last node, but x is an intermediate node).

4. **In a circularly linked list organization, insertion of a record involves the modification of** *[nipu bhai mcq 125]*  
   (a) No pointer  
   (b) 1 pointer  
   (c) 2 pointers  
   (d) 3 pointers

   answer: c — 2 pointers
   explanation: The new node's link is set to the next node and the previous node's link is set to the new node: 2 pointers.

5. **Linked lists is not suitable for implementing** *[nipu bhai mcq 125]*  
   (a) Insertion sort  
   (b) Binary search  
   (c) Radix sort  
   (d) Polynomial manipulation

   answer: b — Binary search
   explanation: Binary search needs direct access to the middle element, which a linked list does not give.

6. **Which of the following operations is performed more efficiently by double linked list than by linear linked list?** *[nipu bhai mcq 126]*  
   (a) Deleting nodes whose location is given.  
   (b) Searching an unsorted list for a given item.  
   (c) Inserting a node after the node with a given location.  
   (d) Traversing the list to process each node.

   answer: a — Deleting nodes whose location is given.
   explanation: With a node's location known, a doubly linked list can reach its previous node directly and delete it in O(1); a singly linked list must search for the previous node.

7. **If we want to find last node of a linked list then the correct coding is** *[nipu bhai mcq 126]*  
   (a) if (temp → link!= NULL) temp = temp → link  
   (b) if (temp→ data = Num) temp = temp → link  
   (c) while (temp → link!= NULL) temp = temp → link  
   (d) while (temp → link!= data) temp temp → link

   answer: c — while (temp → link!= NULL) temp = temp → link
   explanation: Keep moving forward while the current node has a next node; it stops at the last node, whose link is NULL.

8. **In linked list data is stored in** *[nipu bhai mcq 126]*  
   (a) Adjacent location  
   (b) Different location in memory  
   (c) Neither (a) nor (b)  
   (d) None of the above

   answer: b — Different location in memory
   explanation: Linked list nodes can be anywhere in memory; links connect them.

9. **---- is called self referential structure** *[nipu bhai mcq 126]*  
   (a) Linked list  
   (b) Stack  
   (c) Queue  
   (d) Graph

   answer: a — Linked list
   explanation: A linked list node contains a pointer to a node of its own type, so it is a self-referential structure.

10. **Correct declaration of linked list is** *[nipu bhai mcq 127]*  
   (a)  
   ```c
   struct node
   {
   int data;
   struct node * link:
   }
   ```
   (b)  
   ```c
   struct node*
   {
   int data:
   node * link;
   }
   ```
   (c)  
   ```c
   struct node
   {
   int data;
   node * link;
   }
   ```
   (d)  
   ```c
   struct node"
   {
   int data;
   struct node * link;
   }
   ```

   answer: a
   explanation: Inside the structure the pointer must be written as struct node * because the type name is struct node.

11. **Which of the following is not good for linked list?** *[nipu bhai mcq 127]*  
   (a) Sorting  
   (b) Queues  
   (c) Binary reach  
   (d) None of these

   answer: c — Binary reach
   explanation: Binary search needs random access to the middle element, which a linked list cannot give efficiently.

12. **If we want to make the above function a last node then we want to have** *[nipu bhai mcq 127]*  
   (a) temp → data = NULL  
   (b) temp → link = NULL  
   (c) \*q → link = NULL  
   (d) None of the above

   answer: b — temp → link = NULL
   explanation: The last node of a list has its link field set to NULL.

13. **void function (struct node \*\*q, int num)** *[nipu bhai mcq 131]*  
   ```c
   {
       struct node * temp;
       temp = malloc(size of (struct node));
       temp → data = num;
       temp → link = *q
       *q = temp;
   }
   ```

   This is the function for inserting an element in the linked list at,

   (a) Beginning  
   (b) End  
   (c) Middle  
   (d) None of the above

   answer: a — Beginning
   explanation: The new node points to the old first node and *q (the head) is set to the new node, so it is inserted at the beginning.

14. **The concatenation of two lists is to be performed in O(1) time. Which of the following implementations of a list could be used?** *[nipu bhai mcq 101]*  
   (a) Singly linked list  
   (b) Doubly linked list  
   (c) Circular doubly linked list  
   (d) Array implementation of list

   answer: c — Circular doubly linked list
   explanation: In a circular doubly linked list both ends are known from the head, so two lists can be joined by changing a few pointers in O(1).

15. **The address field of linked list** *[nipu bhai mcq 103]*  
   (a) contains address of the next node  
   (b) address of next pointer  
   (c) may contain NULL value  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)
   explanation: The link field holds the address of the next node, and in the last node it is NULL.

16. **A list can be initialized to the empty list by which operation?** *[nipu bhai mcq 103]*  
   (a) List = 1  
   (b) List = 0  
   (c) List = Null  
   (d) None of these

   answer: c — List = Null
   explanation: An empty list has no nodes, so its head pointer is set to NULL.

17. **In a circular linked list organization, insertion of a record involves modification of** *[nipu bhai mcq 103]*  
   (a) One pointer  
   (b) Two pointers  
   (c) Multiple pointers  
   (d) No pointer

   answer: b — Two pointers
   explanation: The new node's link and the previous node's link must change: 2 pointers.

18. **Linked lists are not suitable data structures of which one of the following problems?** *[nipu bhai mcq 103]*  
   (a) Insertion sort  
   (b) Binary search  
   (c) Radix sort  
   (d) Polynomial manipulation

   answer: b — Binary search
   explanation: Binary search needs direct access to the middle element, which a linked list does not give.

19. **What are the time and extra space needed to reverse a singly linked list of n nodes iteratively?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(log n) time, O(1) space  
   (b) O(n) time, O(1) space  
   (c) O(n) time, O(n) space  
   (d) O(n²) time, O(1) space

   answer: b — O(n) time, O(1) space
   explanation: One pass with three pointers (prev, curr, next) reverses the links in place.

20. **Which technique detects a cycle in a linked list using O(1) extra space?** *[nipu bhai mcq clouditorg exam]*  
   (a) Huffman coding  
   (b) Dijkstra's algorithm  
   (c) Floyd's tortoise and hare  
   (d) Kadane's algorithm

   answer: c — Floyd's tortoise and hare
   explanation: Two pointers moving at different speeds meet if a cycle exists.

21. **Where does this function insert the new node in a linked list?** *[nipu bhai mcq clouditorg exam]*  
   ```c
   void insert(struct node **q, int num) {
     struct node *temp;
     temp = malloc(sizeof(struct node));
     temp->data = num;
     temp->link = *q;
     *q = temp;
   }
   ```
   (a) At the beginning  
   (b) At the end  
   (c) In the middle  
   (d) None of these

   answer: a — At the beginning
   explanation: The new node's link points to the current first node (\*q), and then \*q is changed to point to the new node, so the new node becomes the head of the list.

22. **What is the time complexity of deleting a specific node from a Doubly Linked List, given a pointer directly to that node?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n log n)

   answer: a — O(1)
   explanation: Because it is a doubly linked list, you have direct access to the previous node. Thus, you can update the pointers of the surrounding nodes in O(1) constant time without traversing.

## Hashing & Hash Tables (30)

### Previous Year Questions (3)

1. **What data structure is often results in a time-space tradeoff by using extra memory to speed up operations?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Arrays  
   (b) Hash tables  
   (c) Stacks  
   (d) Queues

   answer: b — Hash tables
   explanation: Hash tables use extra memory to give near O(1) lookups.

2. **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 0.012506  
   (b) 1.25  
   (c) 80  
   (d) 8000

   answer: c — 80  
   explanation: Load factor is elements divided by slots, so 2000 ÷ 25 = 80.

3. **Which of the following symbol table implementation is best suited if access time is to be minimum?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam]*  
   (a) Linear list  
   (b) Linked list  
   (c) Hash table  
   (d) Self-organizing list

   answer: c — Hash table  
   explanation: A hash function computes the slot directly, giving average O(1) access, far faster than scanning a list.

### Practice Questions (27)

1. **Which of the following statement(s) is TRUE?** *[nipu bhai mcq 129]*  
   I. A hash function takes a message of arbitrary length and generates a fixed length code.

   II. A hash function takes a message of fixed length and generates a code of variable length.

   III. A hash function may give the same hash value for distinct messages.

   (a) I only  
   (b) II and III only  
   (c) I and III only  
   (d) II only

   answer: c — I and III only
   explanation: A hash function maps input of any length to a fixed-length value, and different inputs can give the same hash (a collision).

2. **An advantage of chained hash table (external hashing) over the open addressing scheme is** *[nipu bhai mcq 130]*  
   (a) Worst case complexity of search operations is less  
   (b) Space used is less  
   (c) Deletion is easier  
   (d) None of the above

   answer: c — Deletion is easier
   explanation: In chaining a key is simply removed from its list; in open addressing deletion needs special markers so searches still work.

3. **Given the following input (4322, 1334, 1471, 9679, 1989, 6171, 6173, 4199) and the hash function x mod 10, which of the following statements are true?** *[nipu bhai mcq 130]*  
   1. 9679, 1989, 4199 hash to the same value

   2. 1471, 6171 hash to the same value

   3. All elements hash to the same value

   4. Each element hashes to a different value

   (a) 1 only  
   (b) 2 only  
   (c) 1 and 2 only  
   (d) 3 and 4 only

   answer: c — 1 and 2 only
   explanation: x mod 10 keeps the last digit: 9679, 1989 and 4199 all give 9, and 1471 and 6171 both give 1.

4. **A hash table contains 10 buckets and uses linear probing to resolve collisions. The key values are integers and the hash function used is key % 10. If the values 43, 165, 62, 123, 142 are inserted in the table, in what location would the key value 142 be inserted?** *[nipu bhai mcq 130]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 6

   answer: d — 6
   explanation: 43 → 3, 165 → 5, 62 → 2, 123 → 3 (taken) → 4, 142 → 2, 3, 4 and 5 are taken, so it goes to 6.

5. **What is the main advantage of using a hash table?** *[nipu bhai mcq 130]*  
   (a) Faster sorting  
   (b) Constant time search on average  
   (c) Memory efficiency  
   (d) Simple implementation

   answer: b — Constant time search on average
   explanation: A hash table finds an item in O(1) time on average.

6. **Consider the hash table of size seven, with starting index zero, and a hash function (3r + 4) mod 7. Assuming the has table is initially empty, which of the following is the contents of the table when the sequence 1, 3, 8, 10 is inserted into the table using closed hashing? Note that- denotes an empty location in the table (b) 1, 8, 10, –, –, –, 3** *[nipu bhai mcq 130]*  
   (a) 8, –, –, –, –, –, 10  
   (b) 1, 8, 10, –, –, –, 3  
   (c) 1, –, –, –, –, –, 3  
   (d) 1, 10, 8, –, –, –, 3

   answer: b — 1, 8, 10, –, –, –, 3
   explanation: h(1) = 0, h(3) = 6, h(8) = 0 → 1, h(10) = 6 → 0 → 1 → 2. Table: 1, 8, 10, –, –, –, 3.

7. **Consider a hash table of size 11 that uses open addressing with linear probing. Let /(k) k mod 11 be the hash function used. A sequence of records with keys 43 36 92 87 11 4 71 13 14 is inserted into an initially empty hash table, the bins of which are indexed from zero to ten. What is the index of the bin into which the last record is inserted?** *[nipu bhai mcq 130]*  
   (a) 3  
   (b) 4  
   (c) 6  
   (d) 7

   answer: d — 7
   explanation: 43→10, 36→3, 92→4, 87→0, 11→1, 4→5, 71→6, 13→2, and 14 hashes to 3 but 3–6 are full, so it goes to 7.

8. **Consider a hash table with 9 slots. The hash function is h(k) = k mod 9. The collisions are resolved by chaining. The following 9 keys are inserted in the order: 5, 28, 19, 15, 20, 33, 12, 17, 10 The maximum, minimum, and average chain lengths in the hash table, respectively, are** *[nipu bhai mcq 130]*  
   (a) 3.0, and 1  
   (b) 3, 3, and 3  
   (c) 4, 0, and 1  
   (d) 3,0, and 2

   answer: a — 3.0, and 1
   explanation: The slots get 5→5, 28/19/10→1, 15/33→6, 20→2, 12→3, 17→8; the longest chain is 3, some slots are empty (0), average 9/9 = 1.

9. **Consider a hash table with 100 slots. Collisions are resolved using chaining. Assuming simple uniform hashing, what is the probability that the first 3 slots are unfilled after the first 3 insertions?** *[nipu bhai mcq 131]*  
   (a) $(97 \times 97 \times 97)/100^3$  
   (b) $(99 \times 98 \times 97)/100^3$  
   (c) $(97 \times 96 \times 95)/100^3$  
   (d) $(97 \times 96 \times 95)/(3! \times 100^3)$

   answer: a — $(97 \times 97 \times 97)/100^3$
   explanation: Each key must land in one of the other 97 slots, independently, so the probability is (97/100)³ = 97 × 97 × 97 / 100³.

10. **A hash function f defined as f(key) key mod 7, with linear probing, is used to insert the keys 37, 38, 72, 48, 98, 11, 56, into a table indexed from 0 to 6. What will be the location of key 11?** *[nipu bhai mcq 131]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5
   explanation: 37→2, 38→3, 72→2→3→4, 48→6, 98→0, 11→4 (taken) → 5.

11. **Which among the following is the best technique to handle collision?** *[nipu bhai mcq 131]*  
   (a) Quadratic probing  
   (b) Linear probing  
   (c) Double hashing  
   (d) Separate chaining

   answer: a — Quadratic probing
   explanation: Book's key: quadratic probing reduces primary clustering compared with linear probing (double hashing and chaining are also strong choices).

12. **An advantage of chained hash table over the open addressing scheme is** *[nipu bhai mcq 131]*  
   (a) Worst case complexity of search operation is less  
   (b) Space used is less  
   (c) Deletion easier  
   (d) None of the above

   answer: c — Deletion easier
   explanation: In chaining a key is simply removed from its list; in open addressing deletion needs special markers so searches still work.

13. **The goal of hashing is to produce a search that takes** *[nipu bhai mcq 131]*  
   (a) O(1) time  
   (b) O(n2) time  
   (c) O(log n) time  
   (d) O(n log n) time

   answer: a — O(1) time
   explanation: Hashing aims to locate a key directly, in O(1) time on average.

14. **What is the hash function used in Double Hashing?** *[nipu bhai mcq 131]*  
   (a) (h1(k) – i\*h2(k))mod m  
   (b) h1(k) + h2(k)  
   (c) (h1(k) + i\*h2(k))mod m  
   (d) (h1(k) + h2(k))mod m

   answer: c — (h1(k) + i\*h2(k))mod m
   explanation: Double hashing uses the i-th probe (h₁(k) + i·h₂(k)) mod m, so the step size depends on the key.

15. **Which of the following techniques offer better cache performance?** *[nipu bhai mcq 131]*  
   (a) Quadratic probing  
   (b) Linear probing  
   (c) Double hashing  
   (d) Rehashing

   answer: b — Linear probing
   explanation: Linear probing checks neighbouring slots, which are often in the same cache line.

16. **The average search time of hashing with linear probing will be less if the load factor** *[nipu bhai mcq 166]*  
   (a) Is far less than one  
   (b) Equals one  
   (c) Is far greater than one  
   (d) None of these

   answer: a — Is far less than one
   explanation: The lower the load factor (fewer keys than slots), the fewer collisions and the shorter the probe sequences.

17. **A hash table can store a maximum of 10 records. Currently there are records in locations 1, 3, 4, 7,8,9,10. The probability of a new record going into location 2, with a hash function resolving collisions by linear probing is** *[nipu bhai mcq 166]*  
   (a) 0.6  
   (b) 0.1  
   (c) 0.2  
   (d) 0.5

   answer: a — 0.6
   explanation: A key goes to slot 2 if it hashes to 2 or to any occupied slot just before it (7, 8, 9, 10, 1), 6 slots out of 10, so 0.6.

18. **Consider a hashing function that resolves collision by quadratic probing. Assume the address space is indexed from 1 to 8. Which of the following locations will never be probed if a collision occurs at position 4?** *[nipu bhai mcq 166]*  
   (a) 4  
   (b) 5  
   (c) 8  
   (d) 2

   answer: d — 2
   explanation: Probes from 4 go to 4 + 1, 4 + 4, 4 + 9 … (mod 8): 5, 8, 5, 4 …; slot 2 is never reached.

19. **A hash table has space for 100 records. What is the probability of collision before the table is 10% full?** *[nipu bhai mcq 166]*  
   (a) 0.45  
   (b) 0.5  
   (c) 0.3  
   (d) 0.34 (approximately)

   answer: d — 0.34 (approximately)
   explanation: The chance of no collision in the first 10 insertions is (100 × 99 × … × 91)/100¹⁰ ≈ 0.63, so a collision has probability ≈ 0.37, closest to 0.34.

20. **A hash function randomly distributes records one by one in a space that can hold x number of records. The probability that the m$^{th}$ record is the first record to result in collision is** *[nipu bhai mcq 166]*  
   (a) (x – 1) (x – 2)...(x – (m – 2))(m – 1)/X$^{m-1}$  
   (b) (x – 1)(x – 2)...(x – (m – 1))(m – 1)/X$^{m-1}$  
   (c) (x – 1)(x – 2)...(x – (m – 2))(m – 1)/X$^{m}$  
   (d) (x – 1)(x – 2)...(x – (m – 2))(m – 1)/X$^{m}$

   answer: a — (x – 1) (x – 2)...(x – (m – 2))(m – 1)/X$^{m-1}$
   explanation: The first m − 1 records must all go to different places and the m-th must hit one of the m − 1 used places: (x − 1)…(x − (m − 2))(m − 1)/x^(m−1).

21. **Keys 10, 17, 24, 5, 12 are inserted into a hash table of size 7 using h(k) = k mod 7 with chaining. The length of the longest chain is** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 3  
   (c) 4  
   (d) 2

   answer: b — 3
   explanation: 10, 17 and 24 all map to slot 3; 5 and 12 map to slot 5.

22. **A table of size 10 uses h(k) = k mod 10 with linear probing. After inserting 27, 18, 29, 28, 39 in order, key 39 is stored at index** *[nipu bhai mcq clouditorg exam]*  
   (a) 9  
   (b) 0  
   (c) 1  
   (d) 2

   answer: c — 1
   explanation: 28 wraps to index 0 after 8 and 9 are full; 39 then probes 9, 0 and settles at 1.

23. **A hash table can store a maximum of 10 records (locations 1 to 10). Currently there are records in locations 2, 3, 5, 6, 7, 8 and 9. The probability of a new record going into location 4, with collisions resolved by linear probing, is** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.2  
   (b) 0.1  
   (c) 0.6  
   (d) 0.3

   answer: d — 0.3
   explanation: A new record lands in location 4 if it hashes to 2, 3 or 4, so the probability is 3/10 = 0.3.

24. **A hash table has space for 80 records. What is the probability of collision before the table is 10% full?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.35  
   (b) 0.1  
   (c) 0.28  
   (d) 0.5

   answer: a — 0.35
   explanation: 10% of 80 is 8 records, so (1+2+...+7)/80 = 28/80 = 0.35.

25. **Which collision resolution method uses linked lists?** *[nipu bhai mcq clouditorg exam]*  
   (a) Linear Probing  
   (b) Quadratic Probing  
   (c) Chaining  
   (d) Rehashing

   answer: c — Chaining
   explanation: Chaining stores collided elements in linked lists/buckets.

26. **What is the worst-case time complexity of searching for an element in a Hash Table that uses chaining for collision resolution?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n log n)

   answer: c — O(n)
   explanation: In the worst case, all elements might hash to the same index, forming a single linked list. Searching through this chain takes O(n) time.

27. **Which data structure gives O(1) average search time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Tree  
   (b) Hash Table  
   (c) Linked List  
   (d) Queue

   answer: b — Hash Table
   explanation: Hash tables provide average constant-time lookup.

## Graphs & Graph Theory (30)

### Practice Questions (30)

1. **What is the maximum number of edges in a simple graph with 5 vertices?** *[nipu bhai mcq 121], [nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 10  
   (c) 15  
   (d) 20

   answer: b — 10
   explanation: A simple graph with n vertices has at most n(n − 1)/2 edges: 5 × 4/2 = 10.

2. **A graph in which every pair of vertices is connected by an edge is called:** *[nipu bhai mcq 121]*  
   (a) Null Graph  
   (b) Bipartite Graph  
   (c) Complete Graph  
   (d) Directed Graph

   answer: c — Complete Graph
   explanation: In a complete graph every pair of distinct vertices is joined by an edge.

3. **What is the degree of a vertex?** *[nipu bhai mcq 121]*  
   (a) Number of vertices in the graph  
   (b) Number of edges connected to the vertex  
   (c) Number of cycles in the graph  
   (d) Number of paths from the vertex

   answer: b — Number of edges connected to the vertex
   explanation: The degree of a vertex is the number of edges touching it.

4. **In any undirected graph, the sum of all vertex degrees equals:** *[nipu bhai mcq 121]*  
   (a) Number of vertices  
   (b) Number of edges  
   (c) Twice the number of edges  
   (d) Square of the number of edges

   answer: c — Twice the number of edges
   explanation: Each edge adds 1 to the degree of both its ends, so the degrees add up to 2 × edges.

5. **A tree with n vertices contains how many edges?** *[nipu bhai mcq 121]*  
   (a) n  
   (b) n+1  
   (c) n−1  
   (d) 2n

   answer: c — n−1
   explanation: A tree on n vertices always has n − 1 edges.

6. **Which graph contains no cycles?** *[nipu bhai mcq 121]*  
   (a) Complete Graph  
   (b) Tree  
   (c) Directed Graph  
   (d) Multigraph

   answer: b — Tree
   explanation: A tree is a connected graph with no cycles.

7. **A graph whose vertices can be divided into two disjoint sets such that no two vertices in the same set are adjacent is called:** *[nipu bhai mcq 122]*  
   (a) Complete Graph  
   (b) Bipartite Graph  
   (c) Regular Graph  
   (d) Planar Graph

   answer: b — Bipartite Graph
   explanation: In a bipartite graph the vertices split into two sets and every edge goes between the sets.

8. **A graph is a collection of:** *[nipu bhai mcq 129]*  
   (a) Nodes and edges  
   (b) Trees and edges  
   (c) Arrays and linked lists  
   (d) Stacks and queues

   answer: a — Nodes and edges
   explanation: A graph G = (V, E) is a set of vertices (nodes) and a set of edges between them.

9. **In a connected graph with n vertices and n – 1 edges, the graph must be:** *[nipu bhai mcq 129]*  
   (a) A tree  
   (b) A DAG  
   (c) A cycle  
   (d) A complete graph

   answer: a — A tree
   explanation: A connected graph with n vertices and n − 1 edges has no cycle, so it is a tree.

10. **Which of the following abstract data types can be used to represent a many to many relation?** *[nipu bhai mcq 131]*  
   (a) Tree  
   (b) Stack  
   (c) Graph  
   (d) Queue

   answer: c — Graph
   explanation: In a graph any vertex can connect to many others, which represents a many-to-many relation.

11. **The eccentricity of node labeled 5 in the graph in the figure** *[nipu bhai mcq 167]*  
   (a) 6  
   (b) 7  
   (c) 3  
   (d) 4

   answer: b — 7
   explanation: Eccentricity is the largest shortest-path distance from the vertex to any other vertex; for node 5 in the figure it is 7 (book's key).

12. **The center of the graph in above questions is the node labeled** *[nipu bhai mcq 167]*  
   (a) 1  
   (b) 3  
   (c) 2  
   (d) 4

   answer: d — 4
   explanation: The center is the vertex with the smallest eccentricity; in the figure that is node 4.

13. **Consider the graph in:** *[nipu bhai mcq 168]*  
   Which of the following is a valid strong component?

   (a) a, c, d  
   (b) a, b, d  
   (c) b, c, d  
   (d) a, b, c

   answer: d — a, b, c
   explanation: In a strong component every vertex can reach every other; in the figure a, b and c form such a cycle.

14. **The minimum number of colors needed to color a graph having n (> 3) vertices and 2 edges is** *[nipu bhai mcq 168]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: c — 2
   explanation: With only 2 edges there is no odd cycle, so the graph is bipartite and 2 colours are enough.

15. **The number of edges in a regular graph of degree d and n vertices is** *[nipu bhai mcq 168]*  
   (a) Maximum of n, d  
   (b) n + d  
   (c) nd  
   (d) nd/2

   answer: d — nd/2
   explanation: n vertices each of degree d give total degree nd, and each edge counts twice, so nd/2 edges.

16. **The maximum number of edges in n-nodes undirected graph without self loops is** *[nipu bhai mcq 169]*  
   (a) n$^2$  
   (b) $\frac{n(n-1)}{2}$  
   (c) n – 1  
   (d) $\frac{(n+1)(n)}{2}$

   answer: b — $\frac{n(n-1)}{2}$
   explanation: Each pair of distinct vertices can have one edge: n(n − 1)/2.

17. **The minimum number of edges in a connected cyclic graph on n vertices is** *[nipu bhai mcq 173]*  
   (a) n – 1  
   (b) n  
   (c) n + 1  
   (d) None of these

   answer: b — n
   explanation: A connected graph needs n − 1 edges; one more edge creates a cycle, so the minimum is n.

18. **Graph edges (undirected): A-B, A-C, B-D, C-D, D-E. Neighbours are visited alphabetically. The BFS order from A is** *[nipu bhai mcq clouditorg exam]*  
   (a) A D B C E  
   (b) A B C D E  
   (c) A B D C E  
   (d) A C B D E

   answer: b — A B C D E
   explanation: BFS visits A, then its neighbours B and C, then D, then E.

19. **For the same graph (A-B, A-C, B-D, C-D, D-E, alphabetical neighbours), the DFS order from A is** *[nipu bhai mcq clouditorg exam]*  
   (a) A B D C E  
   (b) A C D B E  
   (c) A B C D E  
   (d) A B D E C

   answer: a — A B D C E
   explanation: DFS goes A → B → D → C (neighbour of D), backtracks to D and visits E.

20. **A graph has 1000 vertices and 2000 edges. Which representation is more space efficient?** *[nipu bhai mcq clouditorg exam]*  
   (a) Both use equal space  
   (b) Adjacency list  
   (c) Incidence matrix only  
   (d) Adjacency matrix

   answer: b — Adjacency list
   explanation: The list needs O(V + E) space, the matrix O(V²) = 1,000,000 cells.

21. **An undirected graph has degree sequence 3, 3, 2, 2, 2. How many edges does it have?** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 12  
   (c) 7  
   (d) 5

   answer: a — 6
   explanation: The sum of degrees is 12 = 2E, so E = 6.

22. **The DAG has edges A→B, A→C, B→D, C→D. How many valid topological orders does it have?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 1

   answer: a — 2
   explanation: A comes first, D last, and B and C can be in either order: ABCD and ACBD.

23. **A graph contains a cycle of length 5. Which statement is true?** *[nipu bhai mcq clouditorg exam]*  
   (a) It is not bipartite  
   (b) It has no spanning tree  
   (c) It is bipartite  
   (d) It is a tree

   answer: a — It is not bipartite
   explanation: A graph is bipartite iff it has no odd cycle.

24. **What is the maximum number of edges in a simple graph with 8 vertices?** *[nipu bhai mcq clouditorg exam]*  
   (a) 56  
   (b) 64  
   (c) 8  
   (d) 28

   answer: d — 28
   explanation: Maximum edges = n(n-1)/2 = 8 x 7 / 2 = 28.

25. **The number of spanning trees for a complete graph with six vertices is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1296  
   (b) 216  
   (c) 36  
   (d) 720

   answer: a — 1296
   explanation: Cayley's formula: n^(n-2) = 6^4 = 1296.

26. **Which data structure is used to traverse a graph by breadth-first search (BFS)?** *[nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

   answer: d — Queue
   explanation: BFS visits vertices level by level. A FIFO queue makes sure vertices discovered first are processed first. Depth-first search uses a stack instead.

27. **What is the maximum number of edges in a spanning tree of a connected graph with 'V' vertices and 'E' edges?** *[nipu bhai mcq clouditorg exam]*  
   (a) V  
   (b) V - 1  
   (c) E - 1  
   (d) V + E

   answer: b — V - 1
   explanation: A spanning tree is an acyclic connected subgraph. For any connected graph with V vertices, every spanning tree will have exactly V - 1 edges, regardless of how many edges the original graph had.

28. **In a connected bipartite graph, what is the minimum length of an odd cycle?** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 1  
   (d) Odd cycles do not exist

   answer: d — Odd cycles do not exist
   explanation: A fundamental property of bipartite graphs is that they cannot contain any odd-length cycles. All cycles in a bipartite graph must be of even length.

29. **A complete graph with 4 vertices has how many distinct spanning trees?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 24

   answer: c — 16
   explanation: According to Cayley's formula, the number of spanning trees in a complete graph with 'n' vertices is n^(n-2). For n=4, it is 4^(4-2) = 4^2 = 16.

30. **Which graph traversal can detect cycles in an undirected graph using parent tracking?** *[nipu bhai mcq clouditorg exam]*  
   (a) BFS  
   (b) DFS  
   (c) Both BFS and DFS  
   (d) None

   answer: c — Both BFS and DFS
   explanation: Both BFS and DFS can detect cycles with parent tracking.

## Priority Queue & Heap (20)

### Previous Year Questions (4)

1. **Which data structure is preferred for Priority Queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*  
   (a) Heap Tree  
   (b) Graph  
   (c) Stack  
   (d) Table

   answer: a — Heap Tree  
   explanation: A binary heap keeps the highest-priority element at the root and supports insert and extract in O(log n).

2. **What is the best way to implement priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) Array  
   (b) Linked List  
   (c) Heap  
   (d) Stack

   answer: c — Heap  
   explanation: A heap gives O(log n) insertion and O(log n) removal of the top element, beating the O(n) of an array or list.

3. **In the priority queue, insertion and deletion take place at –** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Front and rear end  
   b) Only at the front end  
   c) Only at the rear end  
   d) Any position

   answer: a — Front and rear end  
   explanation: New elements enter at the rear and are positioned by priority, while removal always takes the highest-priority element from the front.

4. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 118]*  
   (a) Leaf  
   (b) Internal node  
   (c) Root  
   (d) Outside

   answer: c — Root

### Practice Questions (16)

1. **What is the prototype of a priority queue?** *[nipu bhai mcq 111], [nipu bhai mcq clouditorg exam]*  
   (a) Time sharing system  
   (b) Batch processing system  
   (c) Multitasking  
   (d) None of these

   answer: a — Time sharing system
   explanation: A time-sharing system serves jobs by priority, the typical model of a priority queue.

2. **Binary heap data structure look like** *[nipu bhai mcq 116], [nipu bhai mcq clouditorg exam]*  
   (a) Tree  
   (b) Complete binary tree  
   (c) Graph  
   (d) None of these

   answer: b — Complete binary tree
   explanation: A binary heap is stored as a complete binary tree (all levels full except possibly the last, filled from the left).

3. **In a heap with n elements with the smallest element at the root, the 7th smallest element can be found in time.** *[nipu bhai mcq 118]*  
   (a) θ(nlogn)  
   (b) θ(n)  
   (c) θ(logn)  
   (d) θ(1)

   answer: d — θ(1)
   explanation: The 7th smallest element lies within the top 7 levels, so it can be found by examining a constant number of nodes: Θ(1).

4. **Which of the following is not an application of priority queue?** *[nipu bhai mcq 125]*  
   (a) Huffman codes  
   (b) Interrupt handling in operating system  
   (c) Undo operation in text editors  
   (d) Bayesian spam filter

   answer: c — Undo operation in text editors
   explanation: Undo uses a stack; Huffman coding, interrupt handling and spam filters use priority ordering.

5. **In a binary max heap containing n numbers, the smallest element can be found in time** *[nipu bhai mcq 128], [nipu bhai mcq clouditorg exam]*  
   (a) θ(n)  
   (b) θ (log n)  
   (c) θ(log log n)  
   (d) θ (1)

   answer: a — θ(n)
   explanation: The smallest element is one of the leaves (about n/2 of them), so all leaves must be checked: Θ(n).

6. **Consider the process of inserting an element into a Max Heap, where the Max Heap is represented by an array. Suppose we perform a binary search on the path from the new leaf to the root to find the position for the newly inserted element, the number of comparisons performed is** *[nipu bhai mcq 128]*  
   (a) θ (logn)  
   (b) θ (log₂ log₂n)  
   (c) θ (n)  
   (d) θ (nlog₂n)

   answer: b — θ (log₂ log₂n)
   explanation: The path from the new leaf to the root has log n elements in sorted order; binary search on it takes Θ(log log n) comparisons.

7. **A priority queue is implemented as a Max-Heap Initially, it has 5 elements. The level-order traversal of the heap is: 10, 8, 5, 3, 2. Two new elements 1 and 7 are inserted into the heap in that order. The level-order traversal of the heap after the insertion of the elements is:** *[nipu bhai mcq 129]*  
   (a) 10, 8, 7, 3, 2, 1, 5  
   (b) 10, 8, 7, 2, 3, 1, 5  
   (c) 10, 8, 7, 1, 2, 3, 5  
   (d) 10, 8, 7, 5, 3, 2, 1

   answer: a — 10, 8, 7, 3, 2, 1, 5
   explanation: Insert 1 as the child of 5 (no swap); insert 7 as the other child of 5, then swap 7 with 5: 10, 8, 7, 3, 2, 1, 5.

8. **Consider the following array of elements (89, 19, 50, 17, 12, 15, 2, 5, 7, 11, 6, 9, 100). The minimum number of interchanges needed to convert it into a max-heap is** *[nipu bhai mcq 129]*  
   (a) 4  
   (b) 5  
   (c) 2  
   (d) 3

   answer: d — 3
   explanation: Building the max-heap needs only 3 swaps: 100 with 15, 100 with 50, and 100 with 89.

9. **Insert 60 into the max-heap array [50, 30, 40, 10, 20]. The resulting array is** *[nipu bhai mcq clouditorg exam]*  
   (a) [60, 30, 40, 10, 20, 50]  
   (b) [50, 30, 40, 10, 20, 60]  
   (c) [60, 50, 40, 10, 20, 30]  
   (d) [60, 30, 50, 10, 20, 40]

   answer: d — [60, 30, 50, 10, 20, 40]
   explanation: 60 is placed at the end, swaps with its parent 40, and then with 50.

10. **The time to build a binary heap from n unsorted elements using bottom-up heapify is** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n log n)  
   (b) Θ(n²)  
   (c) Θ(n)  
   (d) Θ(log n)

   answer: c — Θ(n)
   explanation: Most nodes are near the leaves and sift down only a few levels.

11. **Merging k sorted lists with a total of n elements using a min-heap takes** *[nipu bhai mcq clouditorg exam]*  
   (a) O(k log n)  
   (b) O(n log k)  
   (c) O(nk)  
   (d) O(n log n)

   answer: b — O(n log k)
   explanation: Each of the n elements costs O(log k) heap work.

12. **An unordered list is used as a priority queue with n nodes. How many nodes must be examined for an insertion and for a deletion?** *[nipu bhai mcq clouditorg exam]*  
   (a) One node, n/2 nodes  
   (b) n nodes, n nodes  
   (c) One node, n nodes  
   (d) n/2 nodes, n/2 nodes

   answer: c — One node, n nodes
   explanation: Insertion can put the new node anywhere, such as the front, so only one node is touched. Deletion must remove the highest-priority element, so the whole list of n nodes has to be scanned to find it.

13. **Which of the following is the max-heap property, where A is the heap array and i is an index?** *[nipu bhai mcq clouditorg exam]*  
   (a) A[parent(i)] ≤ A[i]  
   (b) A[parent(i)] \< A[i]  
   (c) A[parent(i)] ≥ A[i]  
   (d) A[parent(i)] > A[i]

   answer: c — A[parent(i)] ≥ A[i]
   explanation: In a max-heap every parent is at least as large as its children. ≥ is used rather than > so that duplicate values are allowed. A[parent(i)] ≤ A[i] is the min-heap property.

14. **A heap is a** *[nipu bhai mcq clouditorg exam]*  
   (a) Complete binary tree  
   (b) Full binary tree  
   (c) Strictly binary tree  
   (d) B-tree

   answer: a — Complete binary tree
   explanation: A heap is a complete binary tree: every level is full except possibly the last, which is filled from left to right. This is what lets a heap be stored compactly in an array.

15. **What is the worst-case time complexity of inserting a new element into a heap of n elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n)  
   (b) Θ(log n)  
   (c) Θ(n log n)  
   (d) Θ(n²)

   answer: b — Θ(log n)
   explanation: The new element is placed in the next free position and then moved up (sift-up) while it is larger than its parent. It can move up at most the height of the tree, which is log n.

16. **What is the time complexity to find the minimum element in a Max-Heap?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n log n)

   answer: c — O(n)
   explanation: In a Max-Heap, the minimum element must be at one of the leaf nodes. Finding it requires scanning all leaf nodes, which takes O(n) time.

## Data Structures & Algorithms (12)

### Core Data Structures & Algorithms Concepts (11)

#### Previous Year Questions (11)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are the average-case and worst-case time complexities? [ যখন একটি অ্যারে randomized quicksort ব্যবহার করে sort করা হয় (pivot র‍্যান্ডমভাবে নির্বাচন করা হয়), তখন এর average-case এবং worst-case time complexity কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*  
   (a) O(n \\log n), O(n)  
   (b) O(n \\log n), O(n^2)  
   (c) O(n), O(n \\log n)  
   (d) O(n^2), O(n^2)

   answer: b — O(n log n), O(n²)  
   explanation: A random pivot makes balanced splits likely, giving O(n log n) on average, but an unlucky run of extreme pivots still degrades to O(n²).

2. **Which of the following is not a linear data structure? [ নিচের কোনটি linear data structure নয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) Linked List

   answer: c — Tree  
   explanation: A tree branches into children rather than following one sequence, so it is non-linear.

3. **The minimum number of stacks needed to implement a queue is—[ একটি কিউ (Queue) ইমপ্লিমেন্ট করার জন্য সর্বনিম্ন কয়টি স্ট্যাক (Stack) প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: Two stacks are enough: push onto the first, and when removing, pour it into the second so the order reverses into FIFO.

4. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be—[ ১১টি নোড বিশিষ্ট একটি বাইনারি ট্রিতে প্রতিটি নোডের হয় ০ অথবা ২টি চাইল্ড আছে। এই ট্রির সর্বোচ্চ উচ্চতা (Height) কত হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: 11 nodes in a full binary tree means 5 internal nodes, and putting one internal node per level stretches the height to 5.

5. **The following method, which is intended to find the maximum element of the integer array, is incorrect.[ অ্যারের সর্বোচ্চ মান খুঁজে বের করার নিচের মেথডটি ভুল কেন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 511-512]]*  
    ```java
    public int max(int[] a) {
        int max = 0;
        for(int i = 0; i < a.length; i++) {
            if(a[i] > max)
                max = a[i];
        }
        return max;
    }
    ```
    (a) It fails whenever the array contains a 0
    (b) It fails whenever the array contains a negative number
    (c) It fails whenever the array contains only negative numbers
    (d) It fails whenever the first element of the array is the largest

   answer: c — It fails whenever the array contains only negative numbers  
   explanation: max starts at 0, so if every element is below 0 no element ever beats it and the method wrongly returns 0; it should start from a[0].

6. **BIDS published many Monographs every year. Now write an algorithm to sort them.** *[Bangladesh Institute of Development Studies Programmer; Date: 06 July, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 485]]*

   answer: Use merge sort on the monograph records, keyed on the chosen field (title, author or year)  
   explanation: Read the records into an array, split recursively until single elements remain, then merge sorted halves back together — guaranteed O(n log n) and stable, so equal keys keep their original order.

7. **a) একটি Stack এ 1, 2, 2, 3, 3, 3 push করা হলো। এরপর পর পর দুইবার pop করা হলো। এর পর আবারো pop করা হলে কোন সংখ্যা বের হবে।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

   answer: 3  
   explanation: The stack holds 1,2,2,3,3,3 with the last 3 on top; two pops remove two 3s and the third pop returns the remaining 3.

8. **b) মনে কর একটি Sorted array রয়েছে। সেখান থেকে একটি সংখ্যা খুঁজে বের করতে হবে যা minimum সময় নিবে তখন তুমি কোন সার্চিং Algorithm ব্যবহার করবে?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

   answer: Binary search  
   explanation: On sorted data binary search halves the range at every step, finding the value in O(log n) instead of the O(n) of a linear scan.

9. **How can you multiply two square 16\*16 matrices on a computer processor that can only handle 8\*8 matrix multiplications? Write an algorithm for this problem?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 380]]*

   answer: Split each 16×16 matrix into four 8×8 blocks and use block multiplication  
   explanation: With A = [[A11,A12],[A21,A22]] and B likewise, C11 = A11B11 + A12B21, C12 = A11B12 + A12B22, C21 = A21B11 + A22B21, C22 = A21B12 + A22B22 — eight 8×8 multiplications and four 8×8 additions.

10. **How can a binary tree be represented using an array, and how are the positions of the left and right children determined based on the index of the parent node?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381]]*

   answer: Store the tree level by level in the array; for a parent at index i (1-based), left child = 2i, right child = 2i+1 and parent = i/2  
   explanation: With 0-based indexing the formulas become 2i+1 and 2i+2, and the parent is (i-1)/2; the scheme suits complete trees such as heaps because no space is wasted.

11. **Which data structure follows FIFO (First In First Out) principle? [ কোন ডেটা স্ট্রাকচার FIFO (First In First Out) নীতি মেনে চলে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Stack  
   (B) Queue  
   (C) Tree  
   (D) Graph

   answer: B — Queue  
   explanation: A queue removes from the front in the same order items were added at the rear.

### Off-topic / Misplaced Content (1)

#### Previous Year Questions (1)

1. **Which OS concept allows multiple processes to run simultaneously? [ কোন OS concept একাধিক process একসাথে চলার অনুমতি দেয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) Multithreading  
   (b) Multiprocessing  
   (c) Multilevel Queue  
   (d) Time slicing

   answer: b — Multiprocessing  
   explanation: Multiprocessing uses more than one CPU or core so processes genuinely run at the same instant, rather than merely interleaving.
