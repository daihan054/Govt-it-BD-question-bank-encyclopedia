<!-- TOC START -->
**Table of Contents** — 7 subtopics · 314 questions

MCQ **practice questions** for **Data Structure** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Tree & Binary Search Tree (95)](#tree--binary-search-tree-95)
- [Stack & Queue (79)](#stack--queue-79)
- [Graphs & Graph Theory (37)](#graphs--graph-theory-37)
- [Data Structure Basics (33)](#data-structure-basics-33)
- [Hashing & Hash Tables (29)](#hashing--hash-tables-29)
- [Linked List (24)](#linked-list-24)
- [Priority Queue & Heap (17)](#priority-queue--heap-17)

<!-- TOC END -->

---

## Tree & Binary Search Tree (95)

1. **Which of the following is not an advantage of trees?** *[nipu bhai mcq 111]*  
   (a) Hierarchical structure  
   (b) Faster search  
   (c) Router algorithms  
   (d) Undo/Redo operations in a notepad

   answer: d — Undo/Redo operations in a notepad  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Undo/Redo operations in a notepad.** Undo/redo is done with a **stack**, not a tree, so it is not an advantage of trees.

   A **tree** is a non-linear data structure. It has one top node called the **root**, and every other node hangs below a parent. This shape is perfect for data that has levels, like folders inside folders.

   Undo/redo works on "last in, first out": the last change you made is the first one you undo. That is exactly how a **stack** behaves. Text editors keep two stacks, one for undo and one for redo.

   **Why the other options are real advantages of trees:**
   - (a) Hierarchical structure — trees show parent–child levels naturally (file systems, organisation charts, HTML DOM).
   - (b) Faster search — a balanced binary search tree finds a key in O(log n) time, much faster than O(n) in a list.
   - (c) Router algorithms — routers use tree-like structures (tries, spanning trees) to store and look up routes.

   **Remember for the exam:**

   | Task | Best data structure |
   |---|---|
   | Undo/redo, function calls, bracket matching | Stack |
   | Printer queue, BFS, CPU scheduling | Queue |
   | File system, DOM, organisation chart | Tree |
   | Fast search with order (O(log n)) | Balanced BST (AVL, Red-Black) |
   | Prefix search, autocomplete, IP routing | Trie |
   | Priority queue | Heap |

   </blockquote>
   </details>

2. **A binary tree T has n leaf nodes. The number of nodes of degree 2 in T is** *[nipu bhai mcq 113]*  
   (a) log₂n  
   (b) n − 1  
   (c) n  
   (d) 2ⁿ

   answer: b — n − 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n − 1.** In every binary tree, the number of nodes with two children is always one less than the number of leaves.

   Let us prove it simply. Call the number of leaves $n_0$, nodes with one child $n_1$, and nodes with two children $n_2$.

   - Total nodes $N = n_0 + n_1 + n_2$.
   - Every node except the root has exactly one edge coming into it, so edges $= N - 1$.
   - Edges also equal the number of children: $n_1 + 2n_2$.

   So $n_0 + n_1 + n_2 - 1 = n_1 + 2n_2$, which gives $n_0 = n_2 + 1$. If the leaves are $n$, then nodes of degree 2 $= n - 1$.

   **Why the other options are wrong:**
   - (a) log₂n — that is roughly the height of a balanced tree, not a node count.
   - (c) n — that would need $n_0 = n_2$, which never happens.
   - (d) 2ⁿ — far too large; it grows exponentially.

   **Remember for the exam:**
   - $n_0 = n_2 + 1$ in any binary tree (nodes with one child do not change this).
   - A tree with N nodes has N − 1 edges.
   - A full binary tree with i internal nodes has i + 1 leaves and 2i + 1 nodes in total.
   - Maximum nodes at level k (root at level 0) = 2ᵏ.

   </blockquote>
   </details>

3. **Which of the following statements is false?** *[nipu bhai mcq 114]*  
   (a) A tree with n nodes has (n − 1) edges.  
   (b) A labeled rooted binary tree can be uniquely constructed given its post order and preorder traversal results.  
   (c) A complete binary tree with n internal nodes has (n + 1) leaves.  
   (d) The maximum number of nodes in a binary tree of height h is (2ʰ⁺¹ − 1).

   answer: b — A labeled rooted binary tree can be uniquely constructed given its post order and preorder traversal results.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b).** Preorder and postorder together do **not** fix a binary tree uniquely, so statement (b) is false.

   Look at a tiny example: a root A with one child B. If B is the **left** child, preorder is A B and postorder is B A. If B is the **right** child, preorder is still A B and postorder is still B A. Two different trees give the same two traversals. The problem is that preorder and postorder cannot tell left from right when a node has only one child.

   To rebuild a binary tree uniquely you need **inorder** plus one of preorder, postorder or level order. Inorder tells you what is on the left and what is on the right of each root.

   **Why the other statements are true:**
   - (a) A tree with n nodes has n − 1 edges — every node except the root has one parent edge.
   - (c) A complete (full, strict) binary tree with n internal nodes has n + 1 leaves — from leaves = (nodes of degree 2) + 1.
   - (d) Maximum nodes in a binary tree of height h (root at height 0) is 2ʰ⁺¹ − 1.

   **Remember for the exam:**

   | Traversal pair | Unique binary tree? |
   |---|---|
   | Inorder + Preorder | Yes |
   | Inorder + Postorder | Yes |
   | Inorder + Level order | Yes |
   | Preorder + Postorder | No (only for a full binary tree) |
   | Any single traversal | No (except BST: preorder alone is enough) |

   </blockquote>
   </details>

4. **In tree construction, which one will be suitable and efficient data structure?** *[nipu bhai mcq 116]*  
   (a) array  
   (b) linked list  
   (c) stack  
   (d) queue

   answer: b — linked list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) linked list.** A linked (pointer-based) representation is the usual and most efficient way to build a general tree.

   In a linked representation every node is a small record with the data and pointers to its children, for example `left` and `right` in a binary tree. New nodes are created only when needed and linked in, so the tree can grow and shrink at run time.

   An array works well only for **complete** binary trees (like heaps), where node i has children at 2i + 1 and 2i + 2. For other shapes, an array leaves many empty slots. A skewed tree of height h would need about 2ʰ⁺¹ slots for only h + 1 nodes.

   **Why the other options are wrong:**
   - (a) array — fine for complete trees and heaps, but wastes space for sparse or skewed trees and cannot grow easily.
   - (c) stack — used to *traverse* a tree (iterative DFS), not to build or store it.
   - (d) queue — used for level-order traversal (BFS), not to store the tree.

   **Remember for the exam:**
   - Linked representation: node = data + left pointer + right pointer.
   - Array representation (0-based): left child = 2i + 1, right child = 2i + 2, parent = ⌊(i − 1)/2⌋.
   - Array representation (1-based): left = 2i, right = 2i + 1, parent = ⌊i/2⌋.
   - Heaps are almost always stored in arrays because a heap is a complete binary tree.

   </blockquote>
   </details>

5. **How many children does a binary tree have?** *[nipu bhai mcq 116], [nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) any number of children  
   (c) 0 or 1 or 2  
   (d) 0 or 1

   answer: c — 0 or 1 or 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 0 or 1 or 2.** In a binary tree each node can have **at most two** children, so a node may have none, one or two.

   The word "binary" means two. Each node has two possible slots: a **left child** and a **right child**. Either slot may be empty.

   - A node with 0 children is a **leaf**.
   - A node with 1 or 2 children is an **internal node**.

   **Why the other options are wrong:**
   - (a) 2 — "exactly 2" describes the internal nodes of a *full* binary tree, not every binary tree.
   - (b) any number of children — that is a general (n-ary) tree.
   - (d) 0 or 1 — that would make every tree a simple chain (a skewed tree).

   **Remember for the exam:**

   | Tree type | Children per node |
   |---|---|
   | Binary tree | 0, 1 or 2 |
   | Full / strict binary tree | 0 or 2 |
   | Ternary tree | at most 3 |
   | n-ary (k-ary) tree | at most n |
   | B-tree of order m | at most m children |
   | Skewed tree | 0 or 1 (all on one side) |

   </blockquote>
   </details>

6. **Can a tree stored in an array using either one of inorder or post order or pre order traversals be again reformed?** *[nipu bhai mcq 116]*  
   (a) Yes just traverse through the array and form the tree  
   (b) No we need one more traversal to form a tree  
   (c) No in case of sparse trees  
   (d) Yes by using both inorder and array elements

   answer: b — No we need one more traversal to form a tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) No, we need one more traversal to form a tree.** A single traversal does not tell us the shape of the tree, so we cannot rebuild it from that alone.

   A traversal only lists the nodes in some order. Many different tree shapes can produce exactly the same list. For example, the inorder sequence `1 2 3` fits a right-skewed tree, a left-skewed tree and a balanced tree with 2 at the root.

   To rebuild a binary tree uniquely, we need **inorder** together with **preorder** or **postorder**. Preorder (or postorder) tells us which node is the root, and inorder tells us which nodes are in the left and right subtrees of that root.

   **Why the other options are wrong:**
   - (a) Just traversing the array is not enough, because the array holds only one ordering.
   - (c) The problem is not limited to sparse trees; it happens for most trees.
   - (d) "Inorder and the array" is still one traversal; we need a second, different one.

   **Remember for the exam:**
   - Inorder + preorder → unique tree. Inorder + postorder → unique tree.
   - Preorder + postorder → unique only if the tree is **full** (every node has 0 or 2 children).
   - For a **BST**, preorder or postorder alone is enough, because inorder is simply the sorted order of keys.
   - In preorder the first element is the root; in postorder the last element is the root.

   </blockquote>
   </details>

7. **In the balanced binary tree in the figure given below, how many nodes will become unbalanced when a node is inserted as a child of the node "g"?** *[nipu bhai mcq 117]*  
   (a) 1  
   (b) 3  
   (c) 7  
   (d) 8

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3.** After the new node is added below g, three ancestors on the path to the root get a balance factor of ±2.

   The figure is missing from this entry. In the original GATE 1996 question the tree is: a is the root with children b and e; b has children c and d; c has a left child g; e has a child f. (This matches the postorder `gcdbfea` in the next question.)

   The **balance factor** of a node is height(left subtree) − height(right subtree). An AVL tree needs it to be −1, 0 or +1 at every node.

   Insert a new node x as a child of g. Only the nodes on the path x → g → c → b → a can change. Using height = number of nodes on the longest downward path:

   - g: left = 1, right = 0 → +1 (fine)
   - c: left = 2 (g, x), right = 0 → **+2 (unbalanced)**
   - b: left = 3 (c), right = 1 (d) → **+2 (unbalanced)**
   - a: left = 4 (b), right = 2 (e, f) → **+2 (unbalanced)**

   So 3 nodes (c, b, a) become unbalanced.

   **Why the other options are wrong:** 1 counts only the lowest unbalanced node; 7 and 8 count nodes that are not even on the insertion path.

   **Remember for the exam:**
   - After an insertion, only ancestors of the new node can become unbalanced.
   - Fixing the **lowest** unbalanced ancestor with one rotation (single or double) balances the whole tree again.
   - Rotation cases: LL → right rotation, RR → left rotation, LR → left then right, RL → right then left.

   </blockquote>
   </details>

8. **Which of the following sequences denotes the post order traversal sequence of the tree of above question?** *[nipu bhai mcq 117]*  
   (a) fegcbdba  
   (b) gcbdafe  
   (c) gcdbfea  
   (d) fedgcba

   answer: c — gcdbfea  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) gcdbfea.** Postorder visits the left subtree, then the right subtree, and the root last.

   The tree from the previous question (GATE 1996 figure) is: a → (b, e); b → (c, d); c → (g); e → (f).

   Postorder works bottom-up, step by step:
   - Left subtree of a is rooted at b. Inside it, first c's subtree: g, then c. Then d. Then b. So: **g c d b**.
   - Right subtree of a is rooted at e: f, then e. So: **f e**.
   - Finally the root: **a**.

   Joined together: `g c d b f e a`.

   **Why the other options are wrong:**
   - (a) fegcbdba — repeats b and starts on the right side.
   - (b) gcbdafe — puts b before d and a in the middle; the root must be last in postorder.
   - (d) fedgcba — starts from the right subtree, which is reverse thinking, not postorder.

   **Remember for the exam:**

   | Traversal | Order | First / last node |
   |---|---|---|
   | Preorder | Root, Left, Right | first = root |
   | Inorder | Left, Root, Right | gives sorted order in a BST |
   | Postorder | Left, Right, Root | last = root |
   | Level order | level by level (BFS) | first = root |

   - Postorder is used to delete a tree and to evaluate expression trees (it gives postfix).

   </blockquote>
   </details>

9. **A binary search tree is generated by inserting in order of the following integers: 50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24. The number of nodes in the left subtree and right subtree of the root respectively is** *[nipu bhai mcq 117]*  
   (a) (4, 7)  
   (b) (7, 4)  
   (c) (8, 3)  
   (d) (3, 8)

   answer: b — (7, 4)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (7, 4).** The first key, 50, becomes the root; every smaller key goes into its left subtree and every larger key into its right subtree.

   In a **binary search tree (BST)**, for every node, all keys in the left subtree are smaller and all keys in the right subtree are larger. The first inserted value is always the root, and it never moves.

   Sort the remaining keys around 50:
   - Smaller than 50: 15, 5, 20, 3, 8, 37, 24 → **7 nodes** in the left subtree.
   - Larger than 50: 62, 58, 91, 60 → **4 nodes** in the right subtree.

   You do not even need to draw the whole tree; just count keys below and above the root.

   ![Three valid binary search trees: every left child is smaller and every right child is larger than its parent](images/data-structure-valid-bst-examples.webp)
   *Figure: Examples of valid BSTs — smaller keys to the left, larger keys to the right. Source: GeeksforGeeks.*

   **Why the other options are wrong:** (a) (4, 7) swaps the sides; (c) (8, 3) and (d) (3, 8) miscount the keys.

   **Remember for the exam:**
   - Root of a BST = the first key inserted.
   - Inorder traversal of a BST gives the keys in sorted (ascending) order.
   - Search, insert, delete: O(h); O(log n) if balanced, O(n) if skewed (e.g. keys inserted in sorted order).
   - Number of nodes in the left subtree of root = number of keys smaller than the root.

   </blockquote>
   </details>

10. **A binary search tree contains the values 1, 2, 3, 4, 5, 6, 7, 8. The tree is traversed in pre-order and the values are printed out. Which of the following sequences is a valid output?** *[nipu bhai mcq 117], [nipu bhai mcq clouditorg exam]*  
   (a) 53124786  
   (b) 53126487  
   (c) 53241678  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** Each printed sequence breaks the BST preorder rule somewhere.

   In **preorder** (Root, Left, Right) of a BST, after the root comes the whole block of keys smaller than the root, and then the whole block of larger keys. Inside each block the same rule applies again. Once you move into a node's right part, no smaller key may appear later.

   Check each option:
   - (a) 5 3 1 2 4 7 8 6 — right part of 5 is 7 8 6. Root 7, then 8 starts 7's right part, so 6 (< 7) cannot come after 8. **Invalid.**
   - (b) 5 3 1 2 6 4 8 7 — left part of 5 must be all keys < 5, but after 3 1 2 comes 6 and then 4. 4 < 5 appears after we have already moved to the right of 5. **Invalid.**
   - (c) 5 3 2 4 1 6 7 8 — inside 3's subtree, 2 is the left part and 4 starts the right part; then 1 (< 3) appears after it. **Invalid.**

   So none of them is a valid preorder.

   **Remember for the exam:**
   - Preorder of a BST alone is enough to rebuild it, because inorder = sorted keys.
   - Quick test: walk through the sequence keeping a "lower bound"; once you go right of a node, all later keys in that part must be bigger than that node.
   - GATE 2008 asked the valid version: 5 3 1 2 4 7 6 8 is a valid preorder of this BST.

   </blockquote>
   </details>

11. **A complete n-ary tree is one in which every node has 0 or n sons. If x is the number of internal nodes of a complete n-ary tree, the number of leaves in it is given by** *[nipu bhai mcq 118]*  
   (a) x(n − 1) + 1  
   (b) xn − 1  
   (c) xn + 1  
   (d) x(n + 1)

   answer: a — x(n − 1) + 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) x(n − 1) + 1.** In a complete n-ary tree, each internal node has exactly n children, so leaves = x(n − 1) + 1.

   Here "complete n-ary tree" means every node has either 0 children (a leaf) or exactly n children (an internal node).

   Count the nodes two ways:
   - Every internal node gives n children, so the number of children is xn. Every node except the root is somebody's child, so total nodes $T = xn + 1$.
   - Total nodes are also internal + leaves: $T = x + L$.

   So $L = xn + 1 - x = x(n - 1) + 1$.

   Check with a binary tree (n = 2): leaves = x + 1. This matches the well-known rule "leaves = internal nodes + 1" for a full binary tree.

   ![A general tree where grey nodes are internal nodes and green nodes are leaf nodes](images/data-structure-tree-root-internal-leaf-nodes.webp)
   *Figure: Root, internal nodes (with children) and leaf nodes (no children) in a tree. Source: GeeksforGeeks.*

   **Why the other options are wrong:** (b) xn − 1, (c) xn + 1 and (d) x(n + 1) do not give x + 1 when n = 2, so they fail the simple binary check. Note that xn + 1 is the **total** number of nodes, not the leaves.

   **Remember for the exam:**
   - Full n-ary tree with x internal nodes: total = nx + 1, leaves = (n − 1)x + 1.
   - Full binary tree: leaves = x + 1, total = 2x + 1.
   - Ternary (0 or 3 children): leaves = 2x + 1, total = 3x + 1.

   </blockquote>
   </details>

12. **Consider the following nested representation of binary trees: (X Y Z) indicates Y and Z are the left and right subtrees, respectively, of node X. Note that Y and Z may be NULL, or further nested. Which of the following represents a valid binary tree?** *[nipu bhai mcq 118]*  
   (a) (1 2 (4 5 6 7))  
   (b) (1 ((2 3 4) 5 6) 7)  
   (c) (1 (2 (3 4)) (5 (6 7))  
   (d) (1(2 3 NULL) (4 5))

   answer: c — (1 (2 (3 4)) (5 (6 7))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c).** This is the only option where each node is written as one group of three — the node, then its left part, then its right part.

   The rule is: `(X Y Z)` means X is a node, Y is its left subtree and Z is its right subtree. So every bracket must hold **exactly three** items, and brackets must balance.

   In the original GATE CS 2000 paper option (c) is `(1 (2 3 4)(5 6 7))`: root 1, left subtree (2 3 4) — node 2 with children 3 and 4 — and right subtree (5 6 7) — node 5 with children 6 and 7. Every group has three items, so it is a valid binary tree. (The version printed here has its brackets slightly garbled, but it is meant to be this option.)

   **Why the other options are wrong:**
   - (a) `(1 2 (4 5 6 7))` — the inner bracket has four items, which the (X Y Z) form does not allow.
   - (b) `(1 ((2 3 4) 5 6) 7)` — the brackets do not match the three-item form (an extra group appears where a node label should be).
   - (d) `(1 (2 3 NULL) (4 5))` — the group (4 5) has only two items. It would be valid as (4 5 NULL).

   **Remember for the exam:**
   - Every node in this notation = node, left, right — always three slots, with NULL for an empty child.
   - A leaf can be written just as its label (like 3), or as (3 NULL NULL).
   - Same idea is used for writing expression trees in prefix form: (+ a b).

   </blockquote>
   </details>

13. **Let LASTPOST, LASTIN and LASTPRE denote the last vertex visited in a post order, in order and preorder traversal. Respectively, of a complete binary tree. Which of the following is always true?** *[nipu bhai mcq 118]*  
   (a) LASTIN = LASTPOST  
   (b) LASTIN = LASTPRE  
   (c) LASTPRE = LASTPOST  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** For a complete binary tree, none of the three equalities is true in every case.

   What is the last node visited in each traversal?
   - **Postorder** (Left, Right, Root) always ends at the **root**.
   - **Inorder** (Left, Root, Right) ends at the **rightmost node** — keep going right from the root until there is no right child.
   - **Preorder** (Root, Left, Right) ends at the last leaf of the rightmost branch.

   Counter-example: root a with children b and c; b has children d and e; c has only a left child f (this is a complete binary tree, because the last level is filled from the left).
   - Postorder ends at **a**.
   - Inorder: ... a f c, so it ends at **c**.
   - Preorder: a b d e c f, so it ends at **f**.

   All three are different, so (a), (b) and (c) can all fail. LASTIN = LASTPRE holds for a *full/perfect* tree, but not always for a complete one. GeeksforGeeks and GATE Overflow give (d) for GATE CS 2000.

   **Why the other options are wrong:**
   - (a) LASTIN = LASTPOST — postorder ends at the root, inorder does not (unless the root has no right child).
   - (b) LASTIN = LASTPRE — fails in the example above (c ≠ f).
   - (c) LASTPRE = LASTPOST — preorder ends at a leaf, postorder at the root.

   **Remember for the exam:**
   - First in preorder = root; last in postorder = root.
   - First in inorder = leftmost node; last in inorder = rightmost node.
   - In a BST, last in inorder = the maximum key.

   </blockquote>
   </details>

14. **The number of leaf nodes in a rooted tree of n nodes, with each node having 0 or 3 children is** *[nipu bhai mcq 118]*  
   (a) n/2  
   (b) (n-1)/2  
   (c) (n+1)/2  
   (d) ceil((2n+1)/3)

   answer: d — ceil((2n+1)/3)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ⌈(2n + 1)/3⌉.** When every node has 0 or 3 children, the number of leaves is (2n + 1)/3.

   Let i be the number of internal nodes (nodes with 3 children) and L the number of leaves.

   - Each internal node has 3 children, so there are 3i children. Every node except the root is a child: $n = 3i + 1$, so $i = (n - 1)/3$.
   - Leaves: $L = n - i = n - \frac{n-1}{3} = \frac{2n + 1}{3}$.

   Because n = 3i + 1, the value (2n + 1)/3 is always a whole number, so the ceiling does not change anything. Example: root with 3 leaf children → n = 4, L = (8 + 1)/3 = 3. Correct.

   **Why the other options are wrong:**
   - (a) n/2 — for n = 4 gives 2, but there are 3 leaves.
   - (b) (n − 1)/2 — gives 1.5 for n = 4.
   - (c) (n + 1)/2 — this is the rule for a **full binary** tree (0 or 2 children), not for 0 or 3.

   **Remember for the exam:**

   | Every node has | Total nodes n | Leaves |
   |---|---|---|
   | 0 or 2 children | 2i + 1 | i + 1 = (n + 1)/2 |
   | 0 or 3 children | 3i + 1 | 2i + 1 = (2n + 1)/3 |
   | 0 or k children | ki + 1 | (k − 1)i + 1 |

   </blockquote>
   </details>

15. **Let T(n) be the number of different binary search trees on n distinct elements. Then T(n)= Σ T(k − 1) T(x), where x is** *[nipu bhai mcq 119]*  
   (a) n − k + 1  
   (b) n − k  
   (c) n − k − 1  
   (d) n − k − 2

   answer: b — n − k  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n − k.** If key k is the root, the left subtree gets the k − 1 smaller keys and the right subtree gets the n − k larger keys.

   Count all BSTs on keys 1, 2, ..., n by choosing the root:
   - Pick key k as the root (k can be 1 to n).
   - Keys 1 to k − 1 must go to the left: they form any BST on k − 1 keys → T(k − 1) ways.
   - Keys k + 1 to n must go to the right: n − k keys → T(n − k) ways.
   - Left and right choices are independent, so multiply.

   $$T(n) = \sum_{k=1}^{n} T(k-1)\,T(n-k), \quad T(0) = 1$$

   This recurrence gives the **Catalan numbers**: 1, 1, 2, 5, 14, 42, ...

   **Why the other options are wrong:** (a) n − k + 1 counts key k twice; (c) n − k − 1 and (d) n − k − 2 lose some keys. Only n − k keys are bigger than k.

   **Remember for the exam:**
   - Number of BSTs with n distinct keys = Catalan number $C_n = \frac{1}{n+1}\binom{2n}{n}$.
   - n = 1, 2, 3, 4, 5 → 1, 2, 5, 14, 42.
   - Number of **unlabelled binary tree shapes** with n nodes = also $C_n$.
   - Number of **labelled binary trees** with n nodes = $C_n \times n!$.

   </blockquote>
   </details>

16. **A data structure is required for storing a set of integers such that each of the following operations can be done in O(logn) time, where n is the number of elements in the set.** *[nipu bhai mcq 119]*  
   1. Deletion of the smallest element.

   2. Insertion of an element if it is not already present in the set.

   Which of the following data structures can be used for this purpose?

   (a) A heap can be used but not a balanced binary search tree  
   (b) A balanced binary search tree can be used but not a heap  
   (c) Both balanced binary search tree and heap can be used  
   (d) Neither balanced binary search tree nor heap. can be used

   answer: b — A balanced binary search tree can be used but not a heap  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A balanced binary search tree can be used but not a heap.** Both operations take O(log n) in a balanced BST, but "insert only if not already present" needs a search, which costs O(n) in a heap.

   Check each operation:

   | Operation | Balanced BST (AVL / Red-Black) | Min-heap |
   |---|---|---|
   | Delete the smallest | go to leftmost node and delete: O(log n) | remove root: O(log n) |
   | Search "is x present?" | O(log n) | O(n) — a heap is not ordered left to right |
   | Insert | O(log n) | O(log n) |

   The second operation is really "search, then insert". A heap only keeps parent ≤ children; it gives no rule to decide whether x is in the left or right part, so it may have to look at every element. That makes the second operation O(n) for a heap.

   **Why the other options are wrong:**
   - (a) and (c) — the heap fails the duplicate check in O(log n).
   - (d) — the balanced BST does both in O(log n).

   **Remember for the exam:**
   - Heap: find-min O(1), delete-min O(log n), insert O(log n), search O(n), build-heap O(n).
   - Balanced BST: search, insert, delete, min, max all O(log n); inorder gives sorted order.
   - Unbalanced BST: worst case O(n) (skewed tree).

   </blockquote>
   </details>

17. **The following numbers are inserted into an empty binary search tree in the given order: 10, 1, 3, 5, 15, 12, 16. What is the height of the binary search tree (the height is the maximum distance of a leaf node from the root)?** *[nipu bhai mcq 119], [nipu bhai mcq clouditorg exam], [nipu bhai mcq 732]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 6

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3.** The longest root-to-leaf path is 10 → 1 → 3 → 5, which has 3 edges.

   Insert the keys one by one into an empty BST:
   - 10 → root.
   - 1 < 10 → left child of 10.
   - 3 < 10, 3 > 1 → right child of 1.
   - 5 < 10, 5 > 1, 5 > 3 → right child of 3.
   - 15 > 10 → right child of 10.
   - 12 > 10, 12 < 15 → left child of 15.
   - 16 > 10, 16 > 15 → right child of 15.

   ```
           10
          /  \
         1    15
          \   / \
           3 12  16
            \
             5
   ```

   Height = maximum number of edges from root to a leaf. Path 10–1–3–5 has 3 edges; the 15 side has only 2. So height = 3.

   **Why the other options are wrong:** (a) 2 is the height of the right side only; (c) 4 counts nodes instead of edges; (d) 6 would need a completely skewed tree.

   **Remember for the exam:**
   - Height as **edges**: single node = 0. Height as **nodes/levels**: single node = 1. Read the question's definition.
   - Inserting keys in sorted order makes a skewed BST of height n − 1.
   - Minimum height of a binary tree with n nodes = ⌈log₂(n + 1)⌉ − 1.

   </blockquote>
   </details>

18. **Level order traversal of a rooted tree can be done by starting from the root and performing** *[nipu bhai mcq 127]*  
   (a) Preorder traversal  
   (b) Inorder traversal  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Breadth first search.** Level-order traversal visits the tree level by level, which is exactly what BFS does.

   **Level-order traversal** visits the root first, then all nodes at depth 1 from left to right, then all nodes at depth 2, and so on. **Breadth-first search (BFS)** does the same on a graph: it visits all neighbours of a node before going deeper. A tree is a special graph, so BFS from the root gives the level order.

   BFS uses a **queue**: put the root in; then repeatedly take a node out, visit it, and add its children to the back of the queue.

   ![Tree traversal techniques: depth-first traversals (inorder, preorder, postorder) and breadth-first traversal (level order)](images/data-structure-tree-traversal-techniques.webp)
   *Figure: Inorder, preorder and postorder are depth-first; level order is breadth-first. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Preorder, (b) Inorder — these are **depth-first** traversals; they go down one branch fully before the next.
   - (c) Depth-first search — the opposite idea; it uses a stack (or recursion), not a queue.

   **Remember for the exam:**

   | Traversal | Category | Helper structure |
   |---|---|---|
   | Preorder / Inorder / Postorder | DFS | Stack or recursion |
   | Level order | BFS | Queue |

   - Time for any traversal of n nodes: O(n).

   </blockquote>
   </details>

19. **The maximum number of nodes in a binary tree of height $h$ is:** *[nipu bhai mcq 127]*  
   (a) $2^h - 1$  
   (b) $2^{h+1} - 1$  
   (c) $h^2 - 1$  
   (d) None of these

   answer: b — $2^{h+1} - 1$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) $2^{h+1} - 1$.** Here height counts edges, so the levels are 0, 1, ..., h, and a full tree of that height has $2^{h+1} - 1$ nodes.

   A binary tree has at most 1 node at level 0, 2 nodes at level 1, 4 at level 2, and $2^k$ nodes at level k. If the height is h (root at level 0), the levels go from 0 to h. Add them:

   $$1 + 2 + 4 + \dots + 2^h = 2^{h+1} - 1$$

   This maximum is reached by a **perfect binary tree**, where every level is completely full.

   **Why the other options are wrong:**
   - (a) $2^h - 1$ — this is the answer only if height is counted in **levels** (single node = height 1). Watch the definition in the question.
   - (c) $h^2 - 1$ — grows far too slowly; the real growth is exponential.

   **Remember for the exam:**

   | Height definition | Max nodes | Min nodes |
   |---|---|---|
   | Edges (single node h = 0) | 2ʰ⁺¹ − 1 | h + 1 |
   | Levels (single node h = 1) | 2ʰ − 1 | h |

   - Maximum nodes at level k (root at level 0) = 2ᵏ.
   - Minimum height for n nodes = ⌈log₂(n + 1)⌉ − 1 (edges).

   </blockquote>
   </details>

20. **In a full binary tree, every non-leaf node has:** *[nipu bhai mcq 127]*  
   (a) Only left child  
   (b) Only right child  
   (c) Either 0 or 2 children  
   (d) Exactly 3 children

   answer: c — Either 0 or 2 children  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Either 0 or 2 children.** A full binary tree is one where every node has 0 or 2 children — so every non-leaf node has exactly two.

   A **full binary tree** (also called a **strict** or **proper** binary tree) does not allow a node with only one child. Leaves have 0 children, and all other nodes have exactly 2. Option (c) states this rule for the tree as a whole; for a non-leaf node in particular, the number is 2.

   ![A full binary tree in which every node has either zero or two children](images/data-structure-full-binary-tree.webp)
   *Figure: Full binary tree — 12 and 8 have two children each; 5, 11 and 18 have none. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Only left child, (b) only right child — those describe **skewed** trees.
   - (d) Exactly 3 children — that is a ternary tree, not a binary tree.

   **Remember for the exam:**

   | Type | Rule |
   |---|---|
   | Full / strict | every node has 0 or 2 children |
   | Complete | all levels full except possibly the last, which is filled from the left |
   | Perfect | all internal nodes have 2 children and all leaves are at the same level |
   | Skewed | every node has only one child (left or right) |
   | Balanced | heights of left and right subtrees differ by at most 1 |

   - Full binary tree: leaves = internal nodes + 1; total nodes = 2 × internal + 1 (always odd).

   </blockquote>
   </details>

21. **The numbers 1, 2,..., n are inserted in a binary search tree in some order. In the resulting tree, the right subtree of the root contains p nodes. The first number to be inserted in the tree must be** *[nipu bhai mcq 127]*  
   (a) p  
   (b) p+1  
   (c) n - p  
   (d) n – p + 1

   answer: c — n - p  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) n − p.** The first number inserted becomes the root, and exactly the p largest numbers end up in its right subtree.

   In a BST the first key inserted is the root and never moves. All keys larger than the root go to its right subtree.

   The keys are 1, 2, ..., n. If the right subtree has p nodes, then exactly p keys are larger than the root. Those are the top p numbers: n − p + 1, n − p + 2, ..., n. So the root must be the number just below them: **n − p**.

   Check: n = 5, p = 2. Root must be 3; keys larger than 3 are 4 and 5, which is 2 keys. Correct.

   **Why the other options are wrong:**
   - (a) p — only correct by chance when p = n/2.
   - (b) p + 1 — would have n − p − 1 keys on the right, not p.
   - (d) n − p + 1 — that is the smallest key **in** the right subtree, not the root.

   **Remember for the exam:**
   - Root of a BST = first inserted key.
   - Keys 1..n with root r: left subtree has r − 1 nodes, right subtree has n − r nodes.
   - So right subtree size p gives r = n − p; left subtree size q gives r = q + 1.

   </blockquote>
   </details>

22. **A binary search tree contains the numbers 1,2, 3, 4, 5, 6, 7, 8. When the tree is traversed in preorder and the values in each node printed out, the sequence of values obtained is 5, 3, 1, 2, 4, 6, 8, 7. If the tree is traversed in post order, the sequence obtained would be** *[nipu bhai mcq 128]*  
   (a) 8, 7, 6, 5, 4, 3, 2, 1  
   (b) 1, 2, 3, 4, 8, 7, 6, 5  
   (c) 2, 1, 4, 3, 6, 7, 8, 5  
   (d) 2, 1, 4, 3, 7, 8, 6,5

   answer: d — 2, 1, 4, 3, 7, 8, 6,5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2, 1, 4, 3, 7, 8, 6, 5.** Rebuild the BST from the preorder, then list it Left, Right, Root.

   **Step 1: Build the tree from the preorder 5, 3, 1, 2, 4, 6, 8, 7.**
   - 5 is the root (first in preorder).
   - Keys smaller than 5 (3, 1, 2, 4) form the left subtree; larger (6, 8, 7) form the right subtree.
   - Left: 3 is its root; 1 goes left of 3 and 2 goes right of 1; 4 goes right of 3.
   - Right: 6 is its root; 8 goes right of 6; 7 goes left of 8.

   ```
             5
           /   \
          3     6
         / \     \
        1   4     8
         \       /
          2     7
   ```

   **Step 2: Postorder (Left, Right, Root).**
   - Left subtree of 5: 2, 1, 4, 3
   - Right subtree of 5: 7, 8, 6
   - Root: 5

   Result: **2 1 4 3 7 8 6 5**.

   **Why the other options are wrong:** (a) is just descending order; (b) mixes inorder ideas; (c) puts 6 before 7 and 8, but 6 is their parent, so it must come after them.

   **Remember for the exam:**
   - For a BST, inorder = sorted keys, so preorder (or postorder) alone fixes the tree.
   - Postorder always ends with the root; preorder always starts with it.

   </blockquote>
   </details>

23. **How many distinct binary search trees can be created out of 4 distinct keys?** *[nipu bhai mcq 128]*  
   (a) 5  
   (b) 14  
   (c) 24  
   (d) 35

   answer: b — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 14.** The number of distinct BSTs on n keys is the nth Catalan number, and C₄ = 14.

   Choose each key as the root and multiply the counts of the left and right subtrees (T(0) = T(1) = 1, T(2) = 2, T(3) = 5):

   - Root = 1st key: T(0) × T(3) = 1 × 5 = 5
   - Root = 2nd key: T(1) × T(2) = 1 × 2 = 2
   - Root = 3rd key: T(2) × T(1) = 2 × 1 = 2
   - Root = 4th key: T(3) × T(0) = 5 × 1 = 5

   Total = 5 + 2 + 2 + 5 = **14**.

   Formula: $C_n = \dfrac{1}{n+1}\binom{2n}{n}$, so $C_4 = \dfrac{1}{5}\binom{8}{4} = \dfrac{70}{5} = 14$.

   **Why the other options are wrong:** (a) 5 is for 3 keys; (c) 24 = 4! counts insertion orders (many orders give the same tree); (d) 35 is not a Catalan number.

   **Remember for the exam:**

   | n | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|---|
   | Cₙ (BSTs / tree shapes) | 1 | 1 | 2 | 5 | 14 | 42 | 132 |

   - Labelled binary trees with n nodes = Cₙ × n!.

   </blockquote>
   </details>

24. **In a binary tree, the number of internal nodes of degree 1 is 5, and the number of internal nodes of degree 2 is 10. The number of leaf nodes in the binary tree is** *[nipu bhai mcq 128]*  
   (a) 10  
   (b) 11  
   (c) 12  
   (d) 15

   answer: b — 11  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 11.** In any binary tree, leaves = (nodes of degree 2) + 1 = 10 + 1 = 11.

   Use the edge-counting proof:
   - Let $n_0, n_1, n_2$ be the counts of nodes with 0, 1 and 2 children. Here $n_1 = 5$, $n_2 = 10$.
   - Total nodes $N = n_0 + 5 + 10$.
   - Edges $= N - 1$, and also edges $= 1 \cdot n_1 + 2 \cdot n_2 = 5 + 20 = 25$.
   - So $N = 26$ and $n_0 = 26 - 15 = 11$.

   The nodes with one child (degree 1) do not affect the number of leaves at all. They only make some paths longer.

   **Why the other options are wrong:**
   - (a) 10 — forgets the "+ 1".
   - (c) 12 — adds one too many.
   - (d) 15 — wrongly adds the 5 degree-1 nodes to the 10.

   **Remember for the exam:**
   - $n_0 = n_2 + 1$ (binary tree).
   - General tree: $n_0 = 1 + \sum_{k \ge 2} (k - 1) n_k$, where $n_k$ = nodes with k children.
   - Example: ternary tree — leaves = 2 × (nodes with 3 children) + (nodes with 2 children) + 1.

   </blockquote>
   </details>

25. **The inorder and preorder traversal of a binary tree are "dbeafcg" and "abdecfg" respectively. The postorder traversal of the binary tree is** *[nipu bhai mcq 128]*  
   (a) debfgca  
   (b) edbgfca  
   (c) edbfgca  
   (d) defgbca

   answer: a — debfgca  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) debfgca.** Use preorder to find each root and inorder to split left from right, then read the tree in postorder.

   **Step 1:** Preorder `a b d e c f g` starts with **a**, so a is the root. In inorder `d b e a f c g`, the part before a (`d b e`) is the left subtree and the part after (`f c g`) is the right subtree.

   **Step 2:** Left subtree: next in preorder is **b**. In `d b e`, d is left of b and e is right of b.

   **Step 3:** Right subtree: next in preorder is **c**. In `f c g`, f is left of c and g is right of c.

   ```
           a
         /   \
        b     c
       / \   / \
      d   e f   g
   ```

   **Step 4:** Postorder (Left, Right, Root): d e b, f g c, a → **debfgca**.

   ![A seven-node binary tree with its inorder, preorder, postorder and level-order sequences](images/data-structure-tree-traversals-example.webp)
   *Figure: The same tree listed in inorder, preorder, postorder and level order. Source: GeeksforGeeks.*

   **Why the other options are wrong:** (b) and (c) put e before d (but d is the left child); (d) puts f and g before b.

   **Remember for the exam:**
   - Preorder: first element = root. Postorder: last element = root.
   - Inorder splits the remaining nodes into left and right subtrees.
   - Inorder + preorder (or + postorder) gives a unique binary tree.

   </blockquote>
   </details>

26. **How many distinct BSTS can be constructed with 3 distinct keys?** *[nipu bhai mcq 128], [nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 9

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 5.** With 3 keys, the number of BSTs is the Catalan number C₃ = 5.

   Take keys 1, 2, 3 and try each as the root:
   - Root 1: keys 2, 3 on the right → 2 shapes (1–2–3 chain, or 1 with 3 and 3's left child 2).
   - Root 2: 1 on the left and 3 on the right → 1 shape.
   - Root 3: keys 1, 2 on the left → 2 shapes.

   Total = 2 + 1 + 2 = **5**.

   Formula: $C_3 = \dfrac{1}{4}\binom{6}{3} = \dfrac{20}{4} = 5$.

   **Why the other options are wrong:**
   - (a) 4 — misses one shape.
   - (c) 6 = 3! — counts insertion orders; orders 2-1-3 and 2-3-1 give the same tree, so there are fewer trees than orders.
   - (d) 9 — no basis.

   **Remember for the exam:**
   - BSTs with n keys = unlabelled binary trees with n nodes = Cₙ: 1, 1, 2, 5, 14, 42.
   - Binary trees with n labelled nodes = Cₙ × n! (for n = 3: 5 × 6 = 30).
   - Only one of those 30 labelled trees is a BST for each shape.

   </blockquote>
   </details>

27. **What is the maximum height of any AVL-tree with 7 nodes? Assume that the height of a tree with a single node is 0** *[nipu bhai mcq 128]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3.** The fewest nodes needed for an AVL tree of height h are 1, 2, 4, 7 for h = 0, 1, 2, 3 — so 7 nodes are enough for height 3 but not for height 4.

   An **AVL tree** is a self-balancing BST. At every node the heights of the left and right subtrees differ by at most 1.

   To make the tallest possible AVL tree with few nodes, give one subtree height h − 1 and the other height h − 2. So the minimum number of nodes is:

   $$N(h) = N(h-1) + N(h-2) + 1,\quad N(0) = 1,\; N(1) = 2$$

   - N(2) = 2 + 1 + 1 = 4
   - N(3) = 4 + 2 + 1 = 7
   - N(4) = 7 + 4 + 1 = 12

   7 nodes can build height 3. Height 4 needs at least 12 nodes. So the maximum height is **3**.

   ![An AVL tree with the balance factor written above every node, each being -1, 0 or +1](images/data-structure-avl-tree-balance-factors.webp)
   *Figure: An AVL tree — every node's balance factor is −1, 0 or +1. Source: GeeksforGeeks.*

   **Why the other options are wrong:** (a) 2 is the *minimum* height of 7 nodes (a perfect tree), not the maximum; (c) 4 and (d) 5 need 12 and 20 nodes.

   **Remember for the exam:**
   - Balance factor = height(left) − height(right) ∈ {−1, 0, +1}.
   - AVL height is at most about 1.44 log₂ n, so search, insert, delete are O(log n).
   - Min nodes N(h): 1, 2, 4, 7, 12, 20, 33 (Fibonacci-like).

   </blockquote>
   </details>

28. **The height of a tree with a single node is:** *[nipu bhai mcq 128]*  
   (a) 0  
   (b) 1  
   (c) -1  
   (d) Infinite

   answer: a — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0.** Height is the number of edges on the longest path from the root down to a leaf; a single node has no edges, so its height is 0.

   Common definitions:
   - **Depth** of a node = number of edges from the root to that node. The root has depth 0.
   - **Height** of a node = number of edges on the longest path from that node down to a leaf. A leaf has height 0.
   - **Height of a tree** = height of its root.

   A tree with only one node: the root is also a leaf, so its height is 0.

   **Why the other options are wrong:**
   - (b) 1 — this is the answer only if height is counted in **levels/nodes**; some books do this, but the standard (GATE, CLRS, GeeksforGeeks) definition counts edges.
   - (c) −1 — this is the height of an **empty** tree (no nodes at all) by the edge definition.
   - (d) Infinite — makes no sense for a finite tree.

   **Remember for the exam:**

   | Tree | Height (edges) | Height (levels) |
   |---|---|---|
   | Empty tree | −1 | 0 |
   | Single node | 0 | 1 |
   | Root with one child | 1 | 2 |

   - Depth of root = 0; level of root = 0 (some books say 1).

   </blockquote>
   </details>

29. **We are given a set of n distinct elements and an unlabeled binary tree with n nodes. In how many ways can we populate the tree with the given. set so that it becomes a binary search tree?** *[nipu bhai mcq 128]*  
   (a) 0  
   (b) 1  
   (c) n!  
   (d) $\frac{{}^{2n}C_{o}}{(n+1)}$

   answer: b — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1.** For a fixed tree shape, there is exactly one way to place n distinct keys so that it becomes a BST.

   The key fact: **inorder traversal of a BST lists its keys in sorted order.**

   The tree shape is fixed, so its inorder order of positions is also fixed (first position, second position, ...). For the tree to be a BST, the smallest key must go in the first inorder position, the second smallest in the second, and so on. There is no choice anywhere, so there is exactly **one** way.

   Example: a root with a left child (2 nodes) and keys {10, 20}. Inorder positions are: left child, then root. So 10 must be the left child and 20 the root. Only one filling works.

   **Why the other options are wrong:**
   - (a) 0 — there is always at least one way (the sorted filling).
   - (c) n! — that counts **all** fillings; only one of them follows the BST rule.
   - (d) $\frac{1}{n+1}\binom{2n}{n}$ — the Catalan number counts different **shapes**, but here the shape is already given.

   **Remember for the exam:**
   - Fixed shape + distinct keys → exactly 1 BST.
   - Different shapes for n keys → Cₙ BSTs.
   - Fixed shape + distinct keys, any binary tree (not BST) → n! fillings.

   </blockquote>
   </details>

30. **Which of the following is not a type of binary tree?** *[nipu bhai mcq 128]*  
   (a) Full Binary Tree  
   (b) Complete Binary Tree  
   (c) Skewed Binary Tree  
   (d) Circular Binary Tree

   answer: d — Circular Binary Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Circular Binary Tree.** Full, complete and skewed binary trees are standard types; "circular binary tree" is not a recognised type.

   Binary trees are classified by **number of children** and by **how complete the levels are**:
   - **Full (strict)** — every node has 0 or 2 children.
   - **Complete** — every level is full except maybe the last, and the last level is filled from left to right (heaps are complete).
   - **Perfect** — every internal node has 2 children and all leaves are on the same level.
   - **Skewed (degenerate)** — every node has only one child, so the tree looks like a linked list.
   - **Balanced** — left and right subtree heights differ by at most 1 at every node (AVL, Red-Black).

   ![Left-skewed and right-skewed binary trees, where every node has only one child on the same side](images/data-structure-skewed-binary-tree.webp)
   *Figure: Left-skewed and right-skewed binary trees. Source: GeeksforGeeks.*

   "Circular" is a word used for **linked lists** (circular linked list) and **queues** (circular queue), not for a type of binary tree. (A *threaded* binary tree reuses null pointers, but it is still not called "circular".)

   **Why the other options are wrong:** (a), (b) and (c) are all real binary tree types.

   **Remember for the exam:**

   | Type | Key property |
   |---|---|
   | Perfect, height h | exactly 2ʰ⁺¹ − 1 nodes |
   | Complete | stored in an array without gaps (heap) |
   | Skewed | height n − 1, search O(n) |
   | Threaded | null links point to inorder predecessor/successor |
   | Circular | linked list / queue, not a tree type |

   </blockquote>
   </details>

31. **The height of a tree is the length of the longest root-to-leaf path in it. The maximum and minimum number of nodes in a binary tree of height 5 are** *[nipu bhai mcq 129]*  
   (a) 63 and 6, respectively  
   (b) 64 and 5, respectively  
   (c) 32 and 6, respectively  
   (d) 31 and 5, respectively

   answer: a — 63 and 6, respectively  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 63 and 6, respectively.** Height 5 (counted in edges) means 6 levels: at most 2⁶ − 1 = 63 nodes, and at least 6 nodes in a single chain.

   The question defines height as the **length** of the longest root-to-leaf path, which means the number of **edges**. So a tree of height 5 has levels 0, 1, 2, 3, 4, 5 — that is 6 levels.

   - **Maximum nodes:** fill every level completely. Level k holds 2ᵏ nodes, so 1 + 2 + 4 + 8 + 16 + 32 = **63** = 2⁵⁺¹ − 1.
   - **Minimum nodes:** put just one node on each level, like a chain (a skewed tree). That needs **6** nodes.

   **Why the other options are wrong:**
   - (b) 64 and 5 — 64 is 2⁶, one too many; 5 nodes can only make height 4.
   - (c) 32 and 6 — 32 is only the number of nodes on the last level.
   - (d) 31 and 5 — these are the values for height 4.

   **Remember for the exam:**

   | Height h (edges) | Max nodes 2ʰ⁺¹ − 1 | Min nodes h + 1 |
   |---|---|---|
   | 0 | 1 | 1 |
   | 3 | 15 | 4 |
   | 4 | 31 | 5 |
   | 5 | 63 | 6 |

   - If height is counted in levels instead, max = 2ʰ − 1 and min = h.

   </blockquote>
   </details>

32. **While inserting the elements 71, 65, 84, 69, 67, 83 in an empty Binary Search Tree (BST) in the sequence shown, the element in the lowest level is** *[nipu bhai mcq 129]*  
   (a) 65  
   (b) 67  
   (c) 69  
   (d) 83

   answer: b — 67  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 67.** After all insertions, 67 sits at depth 3, deeper than any other key.

   Insert the keys one by one into an empty BST (smaller goes left, larger goes right):
   - 71 → root (depth 0).
   - 65 < 71 → left of 71 (depth 1).
   - 84 > 71 → right of 71 (depth 1).
   - 69: < 71, > 65 → right of 65 (depth 2).
   - 67: < 71, > 65, < 69 → left of 69 (depth 3).
   - 83: > 71, < 84 → left of 84 (depth 2).

   ```
             71
            /  \
          65    84
            \   /
            69 83
            /
          67
   ```

   The lowest level is depth 3, and only 67 is there.

   **Why the other options are wrong:** (a) 65 is at depth 1; (c) 69 and (d) 83 are at depth 2.

   **Remember for the exam:**
   - Each new key always becomes a **leaf**; existing nodes never move in a plain BST insert.
   - To place a key, compare it at every node from the root down.
   - The depth of a key depends on the insertion order, not just on the set of keys.

   </blockquote>
   </details>

33. **A complete binary tree of level 5 has how many nodes? (Assume root node at level 0)** *[nipu bhai mcq 129]*  
   (a) 15  
   (b) 25  
   (c) 63  
   (d) 33

   answer: c — 63  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 63.** Levels 0 to 5 completely filled hold 2⁶ − 1 = 63 nodes.

   With the root at level 0, a tree "of level 5" has levels 0, 1, 2, 3, 4 and 5. If every level is full, the node count is:

   $$2^0 + 2^1 + 2^2 + 2^3 + 2^4 + 2^5 = 1 + 2 + 4 + 8 + 16 + 32 = 63$$

   The question expects every level to be full. Strictly, that is a **perfect** binary tree. A *complete* binary tree may have its last level only partly filled (from the left), so it could have anything from 32 to 63 nodes. Among the options, only 63 fits.

   **Why the other options are wrong:**
   - (a) 15 — that is for levels 0 to 3.
   - (b) 25 and (d) 33 — not of the form 2ᵏ − 1, so they cannot be a full tree.

   **Remember for the exam:**
   - Perfect binary tree with levels 0..L: 2ᴸ⁺¹ − 1 nodes, 2ᴸ leaves.
   - Complete binary tree of height h: between 2ʰ and 2ʰ⁺¹ − 1 nodes.
   - Nodes on level k: at most 2ᵏ.

   </blockquote>
   </details>

34. **How many child nodes does each node of K-ary Tree contain?** *[nipu bhai mcq 131]*  
   (a) 2  
   (b) 3  
   (c) more than k  
   (d) at most k

   answer: d — at most k  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) at most k.** In a k-ary tree every node can have up to k children, and possibly fewer.

   A **k-ary tree** (also called an n-ary or m-way tree) is a rooted tree where each node has **no more than k** children.
   - k = 2 gives a **binary tree** (0, 1 or 2 children).
   - k = 3 gives a **ternary tree**.

   A **full** k-ary tree is a special case where every node has either 0 or exactly k children.

   **Why the other options are wrong:**
   - (a) 2 and (b) 3 — those are just the values for binary and ternary trees, not the general rule.
   - (c) more than k — a node can never have more than k children in a k-ary tree.

   **Remember for the exam:**
   - Full k-ary tree with i internal nodes: total nodes = ki + 1, leaves = (k − 1)i + 1.
   - Max nodes in a k-ary tree of height h: (kʰ⁺¹ − 1)/(k − 1).
   - B-tree of order m is an m-way search tree: at most m children, at most m − 1 keys per node.

   </blockquote>
   </details>

35. **What maximum difference in heights between the leafs of a AVL tree is possible?** *[nipu bhai mcq 132]*  
   (a) log(n) where n is the number of nodes  
   (b) n where n is the number of nodes  
   (c) 0 or 1  
   (d) atmost 1

   answer: a — log(n) where n is the number of nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) log(n), where n is the number of nodes.** AVL only limits the height difference between the two subtrees of each node; leaves at very different depths can still differ by about log n levels.

   An **AVL tree** keeps the **balance factor** (left height − right height) of every node at −1, 0 or +1. This rule is local: it compares the two subtrees of one node.

   It does not force all leaves to be near the same depth. Think of the "thinnest" AVL tree (a Fibonacci tree): on one side the subtree heights drop by 1 at each step, on the other by 2. The shallowest leaf can be about half as deep as the deepest leaf. Since the height is O(log n), the difference between leaf depths can grow to roughly log n — not just 0 or 1.

   **Why the other options are wrong:**
   - (b) n — that only happens in a skewed tree, which AVL never allows.
   - (c) 0 or 1 and (d) at most 1 — these confuse the balance factor of a node with the depth difference between leaves.

   **Remember for the exam:**
   - Balance factor ∈ {−1, 0, +1} at every node.
   - AVL height ≤ about 1.44 log₂(n + 2), so search, insert, delete = O(log n).
   - Insertion needs at most one (single or double) rotation; deletion may need O(log n) rotations.

   </blockquote>
   </details>

36. **Associative arrays can be implemented using ______** *[nipu bhai mcq 132]*  
   (a) B-tree  
   (b) A doubly linked list  
   (c) A single linked list  
   (d) A self-balancing binary search tree

   answer: d — A self-balancing binary search tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A self-balancing binary search tree.** It stores key–value pairs in sorted order and gives O(log n) insert, delete and lookup, which is exactly what an associative array needs.

   An **associative array** (also called a **map** or **dictionary**) stores pairs of (key, value) and lets you find a value by its key, like `phone["Rahim"]`.

   The two standard ways to build one are:
   - a **hash table** — average O(1) operations, keys not in order (Python `dict`, Java `HashMap`, C++ `unordered_map`);
   - a **self-balancing BST** such as a Red-Black or AVL tree — O(log n) worst case, keys kept sorted (Java `TreeMap`, C++ `std::map`).

   **Why the other options are wrong:**
   - (b) doubly and (c) singly linked lists — they work but need O(n) to find a key, so they are not an efficient choice.
   - (a) B-tree — it is used for disk-based indexes in databases and file systems; for an in-memory associative array the standard textbook answer is a self-balancing BST.

   **Remember for the exam:**

   | Implementation | Search | Ordered keys? | Example |
   |---|---|---|---|
   | Hash table | O(1) average, O(n) worst | No | `HashMap`, `dict` |
   | Self-balancing BST | O(log n) | Yes | `TreeMap`, `std::map` |
   | Linked list | O(n) | No | — |
   | B / B+ tree | O(log n), few disk reads | Yes | database index |

   </blockquote>
   </details>

37. **Which one of the following data structures are preferred in database-system implementation?** *[nipu bhai mcq 132]*  
   (a) AVL tree  
   (b) B tree  
   (c) B+ tree  
   (d) Splay tree

   answer: c — B+ tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) B+ tree.** Databases prefer B+ trees because they keep the tree very short and link all the data in their leaves, so lookups and range queries need very few disk reads.

   A **B+ tree** is a variant of the B-tree:
   - **Internal nodes** hold only keys (used as signposts), so many keys fit in one disk block. This makes the tree very wide and very short (high **fan-out**).
   - **All records (or pointers to them) are in the leaves**, and the leaves are linked together like a list.

   Because of the linked leaves, a range query such as `WHERE salary BETWEEN 20000 AND 30000` finds the first leaf and then just walks along the leaf list. This is why MySQL (InnoDB), PostgreSQL, Oracle and most file systems use B+ trees for indexes.

   **Why the other options are wrong:**
   - (a) AVL tree — binary, so it is tall; each level may be a separate disk read.
   - (b) B tree — good, but data sits in internal nodes too, so fan-out is lower and range scans are harder.
   - (d) Splay tree — in-memory self-adjusting tree; no guarantee per operation and not disk-friendly.

   **Remember for the exam:**

   | Feature | B-tree | B+ tree |
   |---|---|---|
   | Data in internal nodes | Yes | No (keys only) |
   | Leaves linked | No | Yes |
   | Range query | slower | fast |
   | Duplicate keys in internal nodes | No | Yes (copies of leaf keys) |

   </blockquote>
   </details>

38. **A binary search tree contains the values -1, 2, 3, 4, 5, 6, 7 and 8. The tree is traversed in preorder and the values are printed out. Which of the following sequences is a valid output?** *[nipu bhai mcq 157]*  
   (a) 5 3 1 2 4 7 8 6  
   (b) 5 3 1 2 6 4 8 7  
   (c) 5 3 2 4 1 6 7 8  
   (d) 5 3 1 2 4 7 6 8

   answer: d — 5 3 1 2 4 7 6 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 5 3 1 2 4 7 6 8.** It is the only sequence where every key stays inside the correct subtree for a BST preorder.

   (The "−1" in the question is a misprint for 1; the keys are 1 to 8.)

   Preorder is Root, Left, Right. For a BST this means: the root, then all keys smaller than it, then all keys larger than it — and the same rule inside each part.

   Check (d): 5 is the root. Smaller part: 3 1 2 4 → 3 is its root, then 1 (with 2 to its right), then 4 on the right of 3. Larger part: 7 6 8 → 7 is its root, 6 on its left, 8 on its right. Every step is legal.

   ```
           5
         /   \
        3     7
       / \   / \
      1   4 6   8
       \
        2
   ```

   **Why the other options are wrong:**
   - (a) 5 3 1 2 4 7 8 6 — after 8 (right of 7), 6 (< 7) cannot appear.
   - (b) 5 3 1 2 6 4 8 7 — 4 (< 5) appears after we moved to the right part of 5.
   - (c) 5 3 2 4 1 6 7 8 — 1 (< 3) appears after 4, which is in 3's right part.

   **Remember for the exam:**
   - A BST is rebuilt uniquely from its preorder alone (inorder = sorted keys).
   - In preorder, the first key is the root and the first key greater than the root starts the right subtree.

   </blockquote>
   </details>

39. **A binary search tree is generated by inserting in order the following integers: 50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24. The number of nodes in the left subtree and right subtree of the root respectively is** *[nipu bhai mcq 164]*  
   (a) (4, 7)  
   (b) (7, 4)  
   (c) (8, 3)  
   (d) (3, 8)

   answer: b — (7, 4)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (7, 4).** The first key, 50, is the root; 7 keys are smaller than 50 and 4 keys are larger.

   In a BST the first inserted key is the root, and it never moves. Every key smaller than the root ends up somewhere in the left subtree, and every larger key in the right subtree.

   - Smaller than 50: 15, 5, 20, 3, 8, 37, 24 → **7** nodes.
   - Larger than 50: 62, 58, 91, 60 → **4** nodes.

   So the answer is (7, 4). There is no need to draw the full tree; just count.

   **Why the other options are wrong:** (a) reverses the two sides; (c) and (d) miscount the keys.

   **Remember for the exam:**
   - Left subtree size of the root = number of keys smaller than the root.
   - Inorder traversal of a BST gives the keys in ascending order.
   - Search, insert and delete in a BST take O(h): O(log n) if balanced, O(n) if skewed.

   </blockquote>
   </details>

40. **A B-tree of order 4 is built from scratch by 10 successive insertions. What is the maximum number of node splitting operations that may take place?** *[nipu bhai mcq 164]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 5.** In the worst insertion order, 10 insertions into an order-4 B-tree can cause 5 node splits.

   A **B-tree of order 4** allows at most 4 children, so at most **3 keys** per node. When a 4th key enters a full node, the node **splits**: the middle key moves up to the parent, and the rest form two nodes. If the root splits, the tree grows one level taller.

   Worst case (GATE 2009), inserting keys so that splits happen as often as possible:
   - Keys 1–3 fill the root. Key 4 → **split 1** (new root is created).
   - Each leaf can then take more keys; with a careful order, keys 6, 8 and 10 each overflow a leaf → **splits 2, 3, 4**.
   - One of those splits pushes a key into a full root, so the root splits too → **split 5**.

   So at most **5** splits can happen.

   ![A B-tree child node y with five keys being split by moving its middle key 80 up into the parent x and creating a new node z](images/data-structure-b-tree-node-split.webp)
   *Figure: Splitting a full B-tree node — the middle key moves up and the node becomes two nodes. Source: GeeksforGeeks.*

   **Why the other options are wrong:** (a) 3 and (b) 4 are possible counts but not the maximum; (d) 6 is not reachable with only 10 keys.

   **Remember for the exam:**
   - Order m: max m children, max m − 1 keys; non-root min ⌈m/2⌉ children.
   - A split moves the median key up; the tree grows only at the **root**, so all leaves stay at the same depth.

   </blockquote>
   </details>

41. **A binary tree in which every non-leaf node has non-empty left and right subtrees is called a strictly binary tree. Such a tree with 10 leaf nodes** *[nipu bhai mcq 167]*  
   (a) Cannot have more than 19 nodes  
   (b) Has exactly 19 nodes  
   (c) Has exactly 17 nodes  
   (d) Cannot have more than 17 nodes

   answer: b — Has exactly 19 nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Has exactly 19 nodes.** In a strictly binary tree, internal nodes = leaves − 1, so 10 leaves give 9 internal nodes and 19 nodes in total.

   A **strictly (full) binary tree** has every non-leaf node with exactly 2 children.

   Count the edges two ways:
   - Every node except the root has one parent edge: edges = N − 1.
   - Every internal node gives 2 edges: edges = 2i.

   So N − 1 = 2i. Also N = i + L. Solving: L = i + 1, so i = L − 1 = 9 and **N = 2L − 1 = 19**. The number is fixed — not "at most".

   ![A full binary tree where every node has either two children or none](images/data-structure-full-binary-tree.webp)
   *Figure: Full (strictly) binary tree — 3 leaves, 2 internal nodes, 5 nodes in total (2 × 3 − 1). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) "Cannot have more than 19" — true but weaker; the count is exactly 19.
   - (c) and (d) 17 — miscalculation.

   **Remember for the exam:**
   - Strictly binary tree with L leaves: 2L − 1 nodes, L − 1 internal nodes.
   - With i internal nodes: 2i + 1 nodes, i + 1 leaves.
   - The total number of nodes is always odd.

   </blockquote>
   </details>

42. **A complete binary tree with n non-leaf nodes contains** *[nipu bhai mcq 169]*  
   (a) log$_2$ n nodes  
   (b) n + 1 nodes  
   (c) 2n + 1 nodes  
   (d) 2n + 1 nodes

   answer: d — 2n + 1 nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2n + 1 nodes** (options (c) and (d) are printed the same). Each of the n non-leaf nodes has 2 children, giving n + 1 leaves and 2n + 1 nodes.

   Here "complete binary tree" is used in the older sense of a **full/strict** binary tree: every non-leaf node has exactly 2 children.

   - n non-leaf nodes → 2n child links → 2n nodes are children of someone.
   - Add the root (nobody's child): total = **2n + 1**.
   - Leaves = total − non-leaf = n + 1.

   **Why the other options are wrong:**
   - (a) log₂ n nodes — far too small; log₂ n is about the **height** of a balanced tree.
   - (b) n + 1 — that is the number of **leaves**, not all nodes.
   - (c) is printed exactly like (d), so it is the same value (a misprint in the book).

   **Remember for the exam:**
   - Full binary tree: N = 2i + 1, L = i + 1, N = 2L − 1.
   - In any binary tree: leaves = (nodes with 2 children) + 1.
   - Many old exam papers say "complete" when they mean "full/strict".

   </blockquote>
   </details>

43. **If a node has K children in B tree, then the node contains exactly ______keys.** *[nipu bhai mcq 170]*  
   (a) K$^2$  
   (b) K – 1  
   (c) K+1  
   (d) $\sqrt{K}$

   answer: b — K – 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) K − 1.** In a B-tree, a node with K children holds exactly K − 1 keys, which act as dividers between the children.

   Think of the keys as fence posts and the children as the gaps between them. In a node, the keys are sorted: k₁ < k₂ < ... . The first child holds keys smaller than k₁, the next child holds keys between k₁ and k₂, and so on, and the last child holds keys larger than the last key. So K children need K − 1 separating keys.

   Example: a node with keys [35, 65] has 3 children: (< 35), (35–65), (> 65).

   ![A B-tree of order 5 with root 100, internal nodes 35 65 and 130 180, and sorted leaf nodes below](images/data-structure-b-tree-order-5-example.png)
   *Figure: A B-tree — each internal node with 2 keys has 3 children. Source: GeeksforGeeks.*

   **Why the other options are wrong:** (a) K², (c) K + 1 and (d) √K do not match the "one key between every two children" rule.

   **Remember for the exam:**
   - B-tree of order m: at most m children and m − 1 keys per node.
   - Non-root internal node: at least ⌈m/2⌉ children, so at least ⌈m/2⌉ − 1 keys.
   - Root: at least 2 children (unless it is a leaf).
   - All leaves are at the same level.

   </blockquote>
   </details>

44. **Consider the following tree: If this tree is used for sorting, then a new number8 should be place as the** *[nipu bhai mcq 171]*  
   (a) Left child of the node labeled 30  
   (b) Right child of the node labeled 5  
   (c) Right child of the node labeled 30  
   (d) Left child of the node labeled 10

   answer: d — Left child of the node labeled 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Left child of the node labeled 10.** "Used for sorting" means the tree is a binary search tree, so 8 is placed by comparing it from the root down.

   The figure is missing from this entry. In the usual version of this question, the root is 30, its left child is 5, and 5 has a right child 10 (with 30's right side holding larger keys such as 39).

   Insert 8 using the BST rule (smaller → left, larger → right):
   - 8 < 30 → go to the left child, 5.
   - 8 > 5 → go to the right child, 10.
   - 8 < 10 → 10 has no left child, so 8 becomes the **left child of 10**.

   A BST is "used for sorting" because an **inorder traversal** of it lists the keys in ascending order (this is called *tree sort*).

   **Why the other options are wrong:**
   - (a) and (c) children of 30 — 30's children already exist; 8 must keep going down.
   - (b) right child of 5 — that place is already taken by 10, so 8 must move on to 10.

   **Remember for the exam:**
   - A new key always becomes a leaf in a BST.
   - Tree sort: build a BST, then inorder traversal → O(n log n) average, O(n²) worst (skewed).

   </blockquote>
   </details>

45. **The order of a B-tree is defined as the** *[nipu bhai mcq 172]*  
   (a) Minimum number of keys in a non root node  
   (b) Maximum number of keys in non root node  
   (c) none of this  
   (d) Maximum number of pointers in any node

   answer: d — Maximum number of pointers in any node  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Maximum number of pointers in any node.** In the common (Knuth) definition, the order of a B-tree is the maximum number of children — that is, child pointers — a node may have.

   A B-tree of order m:
   - Each node has **at most m children** (m child pointers) and **at most m − 1 keys**.
   - Each non-root internal node has **at least ⌈m/2⌉ children**.
   - The root has at least 2 children unless it is a leaf.
   - All leaves are on the same level.

   So "order 5" means a node can have up to 5 children and 4 keys.

   Some older books (Bayer and McCreight, Comer) define the order as the **minimum** number of keys in a non-root node instead. That is why exam questions sometimes disagree. The standard exam key, and the one most textbooks follow, is the maximum number of children (pointers).

   **Why the other options are wrong:**
   - (a) Minimum number of keys — the older alternative definition, not the one expected here.
   - (b) Maximum number of keys — that is m − 1, one less than the order.
   - (c) none of these — (d) is correct.

   **Remember for the exam:**

   | Order m | Max keys | Max children | Min children (non-root) |
   |---|---|---|---|
   | 3 | 2 | 3 | 2 |
   | 4 | 3 | 4 | 2 |
   | 5 | 4 | 5 | 3 |

   </blockquote>
   </details>

46. **The depth of a perfect binary tree with 'n' nodes is (log is to the base two)** *[nipu bhai mcq 172]*  
   (a) log(n+ 1) – 1  
   (b) log(n)  
   (c) log(n – 1)+1  
   (d) log(n) + 1

   answer: a — log(n+ 1) – 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) log(n + 1) − 1.** A perfect binary tree of depth d has n = 2ᵈ⁺¹ − 1 nodes; solving for d gives d = log₂(n + 1) − 1.

   A **perfect binary tree** has every internal node with 2 children and all leaves on the same level. With the root at depth 0:

   $$n = 1 + 2 + 4 + \dots + 2^d = 2^{d+1} - 1$$

   So $n + 1 = 2^{d+1}$, which gives $d + 1 = \log_2(n + 1)$, and $d = \log_2(n + 1) - 1$.

   Check: n = 7 (root, 2 children, 4 grandchildren). log₂ 8 − 1 = 3 − 1 = 2. The depth is indeed 2.

   **Why the other options are wrong:**
   - (b) log(n) — for n = 7 gives 2.8, not a whole number.
   - (c) log(n − 1) + 1 — for n = 7 gives 3.58.
   - (d) log(n) + 1 — for n = 7 gives 3.8.

   **Remember for the exam:**
   - Perfect binary tree of depth d: nodes 2ᵈ⁺¹ − 1, leaves 2ᵈ, internal nodes 2ᵈ − 1.
   - Minimum height of any binary tree with n nodes: ⌈log₂(n + 1)⌉ − 1.
   - Height of a complete binary tree (heap) with n nodes: ⌊log₂ n⌋.

   </blockquote>
   </details>

47. **Preorder is same as** *[nipu bhai mcq 172]*  
   (a) Depth-first order  
   (b) Breadth-first order  
   (c) Topological order  
   (d) Linear order

   answer: a — Depth-first order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Depth-first order.** Preorder visits a node and then goes as deep as possible into its left subtree before coming back — that is depth-first order.

   **Depth-first search (DFS)** goes down one branch all the way to a leaf before it backtracks. Preorder (Root, Left, Right) does exactly this: it prints the node the moment it first reaches it, then dives into the left child, then the left child's left child, and so on. So the preorder sequence is the order in which DFS **discovers** the nodes.

   ![Tree traversal techniques: depth-first traversals (inorder, preorder, postorder) and breadth-first traversal (level order)](images/data-structure-tree-traversal-techniques.webp)
   *Figure: Preorder, inorder and postorder are all depth-first; level order is breadth-first. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Breadth-first order — that is **level order**, which visits level by level using a queue.
   - (c) Topological order — an ordering of a DAG where each edge goes from earlier to later; it is not a tree traversal.
   - (d) Linear order — not a traversal name.

   **Remember for the exam:**
   - Preorder = DFS discovery order; postorder = DFS finishing order.
   - DFS uses a stack (or recursion); BFS uses a queue.
   - Preorder of an expression tree gives **prefix** (Polish) notation; postorder gives **postfix**; inorder gives **infix**.

   </blockquote>
   </details>

48. **Which of the following traversal techniques lists the nodes of a binary search tree in ascending order?** *[nipu bhai mcq 172]*  
   (a) Post-order  
   (b) In-order  
   (c) Pre-order  
   (d) None of these

   answer: b — In-order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) In-order.** In-order traversal (Left, Root, Right) of a BST lists the keys in ascending order.

   In a **binary search tree**, every key in a node's left subtree is smaller than the node, and every key in its right subtree is larger. In-order first visits everything on the left (all smaller keys), then the node, then everything on the right (all larger keys). Applying this at every node prints the keys from smallest to largest.

   Example: BST with root 8, left 3, right 10 → in-order gives 3, 8, 10.

   **Why the other options are wrong:**
   - (a) Post-order (Left, Right, Root) — prints the root last, so it is not sorted.
   - (c) Pre-order (Root, Left, Right) — prints the root first.
   - (d) None of these — in-order does it.

   **Remember for the exam:**
   - In-order of a BST = ascending order. Reverse in-order (Right, Root, Left) = descending order.
   - k-th smallest key = k-th node in in-order.
   - Checking whether a binary tree is a BST: do in-order and check that the sequence is strictly increasing.
   - Tree sort = insert all keys into a BST, then in-order traversal.

   </blockquote>
   </details>

49. **The number of possible binary search trees with 3 nodes is** *[nipu bhai mcq 172]*  
   (a) 12  
   (b) 13  
   (c) 5  
   (d) 15

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 5.** The number of BSTs with 3 distinct keys is the Catalan number C₃ = 5.

   Take keys 1, 2, 3 and choose each as the root:
   - Root 1: keys 2 and 3 go right → 2 shapes.
   - Root 2: 1 on the left, 3 on the right → 1 shape.
   - Root 3: keys 1 and 2 go left → 2 shapes.

   Total = 2 + 1 + 2 = **5**.

   Formula: $C_n = \dfrac{1}{n+1}\binom{2n}{n}$, so $C_3 = \dfrac{1}{4} \times 20 = 5$.

   **Why the other options are wrong:** (a) 12, (b) 13 and (d) 15 are not Catalan numbers. 3! = 6 would count insertion orders, and even that is more than the number of distinct trees.

   **Remember for the exam:**

   | Keys n | 1 | 2 | 3 | 4 | 5 |
   |---|---|---|---|---|---|
   | BSTs (Cₙ) | 1 | 2 | 5 | 14 | 42 |

   - Recurrence: T(n) = Σ T(k − 1) · T(n − k), k = 1..n.
   - Unlabelled binary tree shapes with n nodes = Cₙ; labelled binary trees = Cₙ × n!.

   </blockquote>
   </details>

50. **A binary tree has n leaf nodes. The maximum numbers of nodes of degree 2 in this tree is** *[nipu bhai mcq 172]*  
   (a) log$_2$$^n$  
   (b) n – 1  
   (c) n  
   (d) 20

   answer: b — n – 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n − 1.** In every binary tree, nodes of degree 2 = leaves − 1, so with n leaves there are exactly n − 1 such nodes (and that is also the maximum).

   Let $n_0$ = leaves, $n_1$ = nodes with one child, $n_2$ = nodes with two children.
   - Total nodes = $n_0 + n_1 + n_2$; edges = total − 1.
   - Edges also = $n_1 + 2n_2$.
   - So $n_0 + n_1 + n_2 - 1 = n_1 + 2n_2$, which gives $n_2 = n_0 - 1$.

   With $n_0 = n$ leaves, $n_2 = n - 1$, no matter how many single-child nodes there are.

   **Why the other options are wrong:**
   - (a) log₂ n — that is about the height of a balanced tree, not a node count.
   - (c) n — would need as many 2-child nodes as leaves, which is impossible.
   - (d) "20" — looks like a misprint (probably 2n); either way it is wrong.

   **Remember for the exam:**
   - $n_0 = n_2 + 1$ in any binary tree.
   - Full binary tree with n leaves: n − 1 internal nodes, 2n − 1 nodes in total.
   - Nodes with one child do not change the number of leaves.

   </blockquote>
   </details>

51. **Each non root node in a B-tree of order n contains at least** *[nipu bhai mcq 173]*  
   (a) $\frac{(n+1)}{2}$ keys  
   (b) $\frac{n(n+1)}{2}$ keys  
   (c) $\frac{(n-1)}{2}$  
   (d) $\frac{n(n-1)}{2}$

   answer: c — $\frac{(n-1)}{2}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) (n − 1)/2 keys.** In a B-tree of order n, each non-root node has at least ⌈n/2⌉ children, so it holds at least about (n − 1)/2 keys.

   A B-tree of order n (maximum n children per node) has these rules:
   - Maximum keys in a node = n − 1.
   - Every non-root internal node has at least ⌈n/2⌉ children.
   - A node with c children has c − 1 keys, so the minimum keys = ⌈n/2⌉ − 1.

   For odd n, ⌈n/2⌉ − 1 = (n + 1)/2 − 1 = **(n − 1)/2** exactly. For example, order 5: at least 2 keys and at most 4 keys per non-root node. This means every node is always at least about half full, which keeps the tree short.

   **Why the other options are wrong:**
   - (a) (n + 1)/2 keys — that is the minimum number of **children** (pointers), not keys.
   - (b) n(n + 1)/2 and (d) n(n − 1)/2 — these grow like n², more than a node can even hold.

   **Remember for the exam:**

   | Order n | Max keys | Min keys (non-root) | Min children (non-root) |
   |---|---|---|---|
   | 3 | 2 | 1 | 2 |
   | 5 | 4 | 2 | 3 |
   | 7 | 6 | 3 | 4 |

   - The root may have as few as 1 key.

   </blockquote>
   </details>

52. **A node that has no child is called a** *[nipu bhai mcq clouditorg exam]*  
   (a) leaf  
   (b) root  
   (c) parent  
   (d) sibling

   answer: a — leaf  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) leaf.** A node with no children is called a leaf (or external / terminal) node.

   Basic tree words:
   - **Root** — the top node; it has no parent.
   - **Parent** — a node that has at least one child.
   - **Child** — a node directly below another node.
   - **Siblings** — nodes with the same parent.
   - **Leaf** — a node with no children; it sits at the bottom of a branch.
   - **Internal node** — any node with at least one child.

   ![A general tree showing the root, internal nodes in grey and leaf nodes in green](images/data-structure-tree-root-internal-leaf-nodes.webp)
   *Figure: Root, internal nodes and leaf nodes in a tree. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) root — the root has no **parent**; it usually has children.
   - (c) parent — by definition a parent has at least one child.
   - (d) sibling — describes nodes sharing a parent; a sibling may or may not have children.

   **Remember for the exam:**
   - Degree of a node = number of its children; a leaf has degree 0.
   - Degree of a tree = the largest degree of any node.
   - Depth = edges from root to the node; height = edges from the node to its deepest leaf.
   - A tree with N nodes has N − 1 edges.

   </blockquote>
   </details>

53. **Inorder traversal of a Binary Search Tree gives** *[nipu bhai mcq clouditorg exam]*  
   (a) descending order  
   (b) random order  
   (c) level order  
   (d) ascending sorted order

   answer: d — ascending sorted order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ascending sorted order.** Inorder (Left, Root, Right) of a BST prints the smaller keys first, then the node, then the larger keys — so the output is sorted.

   In a BST, the left subtree holds smaller keys and the right subtree holds larger keys. Inorder visits the left subtree completely, then the node, then the right subtree. Doing this at every node prints the keys from smallest to largest.

   Example: for the BST built from 8, 3, 10, 1, 6, inorder gives 1, 3, 6, 8, 10.

   **Why the other options are wrong:**
   - (a) descending order — that comes from **reverse** inorder (Right, Root, Left).
   - (b) random order — BST structure guarantees a fixed sorted output.
   - (c) level order — that is a separate traversal (BFS), done with a queue.

   **Remember for the exam:**
   - Inorder of BST → ascending; reverse inorder → descending.
   - First node in inorder = minimum key (leftmost node); last = maximum key (rightmost node).
   - Inorder successor of a node with a right child = leftmost node of its right subtree.

   </blockquote>
   </details>

54. **In a BST, the left subtree of a node contains** *[nipu bhai mcq clouditorg exam]*  
   (a) values larger than the node  
   (b) only equal values  
   (c) values smaller than the node  
   (d) random values

   answer: c — values smaller than the node  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) values smaller than the node.** By the BST property, every key in the left subtree is smaller than the node, and every key in the right subtree is larger.

   A **binary search tree** follows one rule at **every** node:
   - all keys in the **left** subtree < node's key,
   - all keys in the **right** subtree > node's key,
   - both subtrees are BSTs too.

   This rule lets us search like binary search: compare with the node, then throw away one half and go left or right.

   ![The BST built from 8, 3, 10, 1, 6, 14, 4, 7, 13 — every left subtree has smaller keys and every right subtree has larger keys](images/data-structure-bst-8-3-10-example.png)
   *Figure: A binary search tree; for example, 3's left subtree has 1 and its right subtree has 6, 4, 7. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) larger values — those go to the **right** subtree.
   - (b) only equal values — standard BSTs keep distinct keys; duplicates, if allowed, are placed by a fixed convention.
   - (d) random values — that would break the search rule.

   **Remember for the exam:**
   - Minimum key = leftmost node; maximum key = rightmost node.
   - Search / insert / delete: O(h) — O(log n) balanced, O(n) skewed.
   - Inorder traversal of a BST is sorted.

   </blockquote>
   </details>

55. **Worst-case search time in a skewed BST is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n log n)

   answer: b — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(n).** A skewed BST is basically a linked list, so a search may have to visit all n nodes.

   A **skewed BST** forms when keys are inserted in sorted (or reverse-sorted) order. For example, inserting 10, 20, 30, 40 makes every new key the right child of the previous one. The height becomes n − 1. A search for the deepest key compares with every node on the way down, which is **n comparisons** → O(n).

   ![Left-skewed and right-skewed binary trees where each node has only one child](images/data-structure-skewed-binary-tree.webp)
   *Figure: Skewed trees look like linked lists, so search time is O(n). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) O(1) — only possible if the key is always at the root.
   - (c) O(log n) — that is the time for a **balanced** BST.
   - (d) O(n log n) — the time to **build** a balanced BST or to sort, not to do one search.

   **Remember for the exam:**

   | Operation | Balanced BST | Skewed BST |
   |---|---|---|
   | Search | O(log n) | O(n) |
   | Insert | O(log n) | O(n) |
   | Delete | O(log n) | O(n) |

   - Self-balancing trees (AVL, Red-Black) keep height O(log n) and avoid this worst case.

   </blockquote>
   </details>

56. **What is the minimum possible height of a binary tree with 31 nodes (height of a single node = 0)?** *[nipu bhai mcq clouditorg exam]*  
   (a) 15  
   (b) 3  
   (c) 5  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4.** A binary tree of height h holds at most 2ʰ⁺¹ − 1 nodes; for h = 4 that is exactly 31, so 31 nodes fit in height 4.

   To make the height as small as possible, fill every level completely. With height h (single node = 0):

   $$\text{max nodes} = 2^{h+1} - 1$$

   - h = 3 → at most 15 nodes (not enough for 31).
   - h = 4 → at most 31 nodes. ✔

   So the minimum height is **4**, and the tree is a perfect binary tree. Formula: minimum height = ⌈log₂(n + 1)⌉ − 1 = ⌈log₂ 32⌉ − 1 = 5 − 1 = 4.

   **Why the other options are wrong:**
   - (a) 15 — that is the height of a tree with only 16 nodes in a chain; not the minimum for 31.
   - (b) 3 — only 15 nodes fit.
   - (c) 5 — this is the number of **levels**, not the height in edges.

   **Remember for the exam:**
   - Minimum height with n nodes = ⌈log₂(n + 1)⌉ − 1.
   - Maximum height with n nodes = n − 1 (skewed tree).
   - Perfect tree sizes: 1, 3, 7, 15, 31, 63, 127 (heights 0 to 6).

   </blockquote>
   </details>

57. **A binary tree has preorder 1 2 4 5 3 6 and inorder 4 2 5 1 6 3. Its postorder traversal is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4 5 2 6 3 1  
   (b) 4 5 2 3 6 1  
   (c) 5 4 2 6 3 1  
   (d) 4 2 5 6 3 1

   answer: a — 4 5 2 6 3 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 4 5 2 6 3 1.** Use preorder to find each root and inorder to split left and right, then read the tree in postorder.

   **Step 1:** Preorder `1 2 4 5 3 6` starts with **1** → root. In inorder `4 2 5 1 6 3`, the keys before 1 (`4 2 5`) form the left subtree; those after (`6 3`) form the right subtree.

   **Step 2:** Left subtree: next in preorder is **2**. In `4 2 5`, 4 is left of 2 and 5 is right of 2.

   **Step 3:** Right subtree: next in preorder is **3**. In `6 3`, 6 is left of 3.

   ```
           1
         /   \
        2     3
       / \   /
      4   5 6
   ```

   **Step 4:** Postorder (Left, Right, Root): 4 5 2, then 6 3, then 1 → **4 5 2 6 3 1**.

   ![A seven-node binary tree with its inorder, preorder, postorder and level-order sequences](images/data-structure-tree-traversals-example.webp)
   *Figure: Inorder, preorder, postorder and level order of one tree. Source: GeeksforGeeks.*

   **Why the other options are wrong:** (b) puts 3 before 6, but 6 is 3's child and must come first; (c) puts 5 before 4; (d) puts 2 before 5.

   **Remember for the exam:**
   - Preorder: first = root. Postorder: last = root.
   - Inorder + preorder (or postorder) → unique binary tree.

   </blockquote>
   </details>

58. **Keys 8, 3, 10, 1, 6, 14, 4, 7, 13 are inserted into an empty BST. What is the inorder successor of 6?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 10  
   (c) 8  
   (d) 7

   answer: d — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 7.** The inorder sequence is 1 3 4 6 7 8 10 13 14, and the key just after 6 is 7.

   The **inorder successor** of a node is the next node in inorder traversal — in a BST, the next larger key.

   Two rules to find it without listing everything:
   - If the node has a **right subtree**, the successor is the **leftmost** node of that right subtree.
   - If it has no right subtree, go up to the nearest ancestor for which this node lies in the **left** subtree.

   Node 6 has a right child 7, and 7 has no left child, so the successor is **7**.

   ![The BST built from 8, 3, 10, 1, 6, 14, 4, 7, 13](images/data-structure-bst-8-3-10-example.png)
   *Figure: The BST from this question — node 6 has children 4 and 7. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) 4 — that is the inorder **predecessor** of 6 (largest key in its left subtree).
   - (b) 10 — comes much later in the inorder sequence.
   - (c) 8 — the successor of 7, not of 6.

   **Remember for the exam:**
   - Successor = leftmost node of the right subtree (if it exists).
   - Predecessor = rightmost node of the left subtree (if it exists).
   - Deleting a node with two children replaces it with its inorder successor (or predecessor).

   </blockquote>
   </details>

59. **For the BST built from 8, 3, 10, 1, 6, 14, 4, 7, 13, what is its height (the maximum number of edges from the root to a leaf)?** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 2  
   (c) 5  
   (d) 4

   answer: a — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3.** The longest root-to-leaf paths, 8 → 3 → 6 → 4 (or 7) and 8 → 10 → 14 → 13, each have 3 edges.

   Build the BST by inserting 8, 3, 10, 1, 6, 14, 4, 7, 13:
   - 8 is the root; 3 left of 8; 10 right of 8.
   - 1 left of 3; 6 right of 3; 14 right of 10.
   - 4 left of 6; 7 right of 6; 13 left of 14.

   ```
             8
           /   \
          3     10
         / \      \
        1   6      14
           / \     /
          4   7   13
   ```

   Height = number of edges on the longest path from the root to a leaf. Paths 8–3–6–4, 8–3–6–7 and 8–10–14–13 each have **3 edges**.

   **Why the other options are wrong:**
   - (b) 2 — that is the depth of 1, 6 and 14, not the deepest leaves.
   - (c) 5 and (d) 4 — too large; there are only 4 levels (0 to 3).

   **Remember for the exam:**
   - Height in edges: single node = 0. Height in levels: single node = 1.
   - Number of levels = height (edges) + 1.
   - Height of a BST depends on insertion order: sorted input → height n − 1.

   </blockquote>
   </details>

60. **In the BST built from 8, 3, 10, 1, 6, 14, 4, 7, 13, node 3 is deleted and replaced by its inorder successor. The new left child of the root is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 6  
   (c) 4  
   (d) 7

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** Node 3 has two children, so it is replaced by its inorder successor — the smallest key in its right subtree, which is 4.

   The BST from 8, 3, 10, 1, 6, 14, 4, 7, 13: node 3 has left child 1 and right subtree {6, 4, 7}.

   **Deleting a node from a BST — three cases:**
   - **Leaf** — just remove it.
   - **One child** — replace the node with its child.
   - **Two children** — copy the **inorder successor** (leftmost node of the right subtree) into the node, then delete the successor from its old place.

   For node 3: go to its right child 6, then as far left as possible → **4**. Put 4 in place of 3 and remove the old 4 (a leaf). Now the root 8 has left child **4**, with children 1 and 6; 6 keeps its right child 7.

   ```
           8
         /   \
        4     10
       / \      \
      1   6      14
           \     /
            7   13
   ```

   **Why the other options are wrong:**
   - (a) 1 — that is the inorder **predecessor** of 3; it would be used only if the question said "predecessor".
   - (b) 6 — 6 is the right child, not the smallest key in the right subtree.
   - (d) 7 — larger than 4, so it is not the successor.

   **Remember for the exam:**
   - Two-child delete: use inorder successor (min of right subtree) or predecessor (max of left subtree).
   - The successor never has a left child, so removing it is always an easy case.

   </blockquote>
   </details>

61. **Keys 10, 20, 30 are inserted into an empty AVL tree. Which rotation restores balance?** *[nipu bhai mcq clouditorg exam]*  
   (a) Left-right double rotation  
   (b) Right-left double rotation  
   (c) Single left rotation (RR case)  
   (d) Single right rotation

   answer: c — Single left rotation (RR case)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Single left rotation (RR case).** Inserting 10, 20, 30 makes a chain going right; node 10 becomes right-heavy, and one left rotation fixes it.

   Insert step by step:
   - 10 → root.
   - 20 > 10 → right child of 10.
   - 30 > 20 → right child of 20.

   Now node 10 has left height 0 and right height 2, so its **balance factor** is −2. The new key went into the **R**ight subtree of the **R**ight child → this is the **RR case**.

   Fix: a **single left rotation** at 10. Node 20 moves up to become the root, 10 becomes its left child and 30 stays its right child:

   ```
    10                 20
      \               /  \
       20     ==>   10    30
         \
          30
   ```

   **Why the other options are wrong:**
   - (a) Left-right and (b) right-left double rotations are for zig-zag shapes (LR, RL), not a straight line.
   - (d) Single right rotation fixes the mirror case (LL), e.g. inserting 30, 20, 10.

   **Remember for the exam:**

   | Case | Where the new key went | Fix |
   |---|---|---|
   | LL | left child's left subtree | single right rotation |
   | RR | right child's right subtree | single left rotation |
   | LR | left child's right subtree | left rotation on child, then right rotation |
   | RL | right child's left subtree | right rotation on child, then left rotation |

   - Straight line → single rotation; zig-zag → double rotation.

   </blockquote>
   </details>

62. **Keys 30, 10, 20 are inserted into an empty AVL tree. Which rotation restores balance?** *[nipu bhai mcq clouditorg exam]*  
   (a) No rotation needed  
   (b) Single right rotation  
   (c) Left-right double rotation  
   (d) Single left rotation

   answer: c — Left-right double rotation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Left-right double rotation.** 20 goes to the right of 10, which is the left child of 30 — a zig-zag shape, the LR case.

   Insert step by step:
   - 30 → root.
   - 10 < 30 → left child of 30.
   - 20: < 30, > 10 → right child of 10.

   Node 30 now has left height 2 and right height 0 (balance factor +2). The new key is in the **R**ight subtree of the **L**eft child → **LR case**.

   Fix in two steps:
   - **Left rotation at 10** — 20 moves up and 10 becomes its left child. Now the shape is a straight line 30 → 20 → 10 (an LL case).
   - **Right rotation at 30** — 20 becomes the root with children 10 and 30.

   ```
      30            30            20
     /             /             /  \
   10      ==>   20      ==>   10    30
     \          /
      20      10
   ```

   **Why the other options are wrong:**
   - (a) No rotation — 30 is unbalanced (+2), so a fix is needed.
   - (b) Single right rotation at 30 would make 10 the root with 20 under 30 — still unbalanced.
   - (d) Single left rotation is for the RR case.

   **Remember for the exam:**

   | Case | Where the new key went | Fix |
   |---|---|---|
   | LL | left child's left subtree | single right rotation |
   | RR | right child's right subtree | single left rotation |
   | LR | left child's right subtree | left rotation on child, then right rotation |
   | RL | right child's left subtree | right rotation on child, then left rotation |

   </blockquote>
   </details>

63. **The minimum number of nodes in an AVL tree of height 6 (single node has height 0) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 20  
   (c) 33  
   (d) 64

   answer: c — 33  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 33.** The minimum number of nodes in an AVL tree of height h follows N(h) = N(h − 1) + N(h − 2) + 1, which gives 33 for h = 6.

   To build the "thinnest" AVL tree of height h, make one subtree as thin as possible with height h − 1 and the other with height h − 2 (the most the AVL rule allows), plus the root:

   $$N(h) = N(h-1) + N(h-2) + 1,\quad N(0) = 1,\ N(1) = 2$$

   | h | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|---|
   | N(h) | 1 | 2 | 4 | 7 | 12 | 20 | **33** |

   **Why the other options are wrong:**
   - (a) 32 — one short; it would not allow height 6.
   - (b) 20 — that is N(5).
   - (d) 64 — close to the **maximum** for height 5; the maximum for height 6 is 2⁷ − 1 = 127.

   **Remember for the exam:**
   - N(h) = F(h + 3) − 1 where F is the Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, 21, 34 ...): N(6) = 34 − 1 = 33.
   - Maximum nodes of height h = 2ʰ⁺¹ − 1 (perfect tree).
   - Maximum height with n nodes ≈ 1.44 log₂ n → AVL operations are O(log n).

   </blockquote>
   </details>

64. **In a B-tree of order 5, the minimum number of keys in a non-root node is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 4  
   (c) 2  
   (d) 3

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** A non-root node in a B-tree of order 5 must have at least ⌈5/2⌉ = 3 children, so it holds at least 3 − 1 = 2 keys.

   Rules for a B-tree of order m (m = maximum children):
   - Max children = m = 5 → max keys = m − 1 = **4**.
   - Non-root internal node: min children = ⌈m/2⌉ = 3 → min keys = **2**.
   - The root can have as few as 1 key (2 children).
   - All leaves are on the same level.

   These rules keep every node at least half full, so the tree stays short and each disk read brings in many keys.

   ![A B-tree of order 5 with root 100, internal nodes 35 65 and 130 180, and sorted leaf nodes below](images/data-structure-b-tree-order-5-example.png)
   *Figure: A B-tree of order 5 — every non-root node has between 2 and 4 keys. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 1 — only the **root** may have just 1 key.
   - (b) 4 — that is the **maximum** number of keys.
   - (d) 3 — that is the minimum number of **children**, not keys.

   **Remember for the exam:**

   | Order m | Max keys | Min keys (non-root) |
   |---|---|---|
   | 3 | 2 | 1 |
   | 4 | 3 | 1 |
   | 5 | 4 | 2 |
   | 6 | 5 | 2 |

   </blockquote>
   </details>

65. **A recursive inorder traversal of a completely skewed BST with n nodes uses how much call-stack space?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(log n)  
   (b) O(1)  
   (c) O(n²)  
   (d) O(n)

   answer: d — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) O(n).** Recursion goes as deep as the tree is tall, and a completely skewed tree with n nodes has height n − 1.

   Each recursive call to `inorder(node)` stays on the **call stack** until the calls for its children return. So the maximum number of calls waiting at the same time equals the **height + 1** of the tree.

   - Balanced tree: height ≈ log₂ n → stack space O(log n).
   - Completely skewed tree (like a linked list): height = n − 1 → stack space **O(n)**.

   The question asks about the skewed case, so the answer is O(n).

   **Why the other options are wrong:**
   - (a) O(log n) — only for a balanced tree.
   - (b) O(1) — needs a special method such as **Morris traversal** (threaded tree), not normal recursion.
   - (c) O(n²) — far too much; each node is on the stack at most once.

   **Remember for the exam:**

   | Traversal method | Time | Extra space |
   |---|---|---|
   | Recursive DFS (in/pre/post) | O(n) | O(h) |
   | Iterative with explicit stack | O(n) | O(h) |
   | Morris (threaded) | O(n) | O(1) |
   | Level order with queue | O(n) | O(w), w = max width |

   </blockquote>
   </details>

66. **A binary search tree is generated by inserting in order the integers 45, 20, 60, 10, 30, 55, 80, 5, 15, 25, 35, 70. The number of nodes in the left subtree and right subtree of the root respectively is** *[nipu bhai mcq clouditorg exam]*  
   (a) (6, 5)  
   (b) (7, 4)  
   (c) (8, 3)  
   (d) (4, 7)

   answer: b — (7, 4)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (7, 4).** 45 is the first key, so it is the root; 7 keys are smaller and 4 are larger.

   The first inserted key becomes the root and stays there. Every smaller key ends up in the left subtree and every larger key in the right subtree.

   - Smaller than 45: 20, 10, 30, 5, 15, 25, 35 → **7**.
   - Larger than 45: 60, 55, 80, 70 → **4**.

   Total = 1 + 7 + 4 = 12, matching the 12 keys given.

   **Why the other options are wrong:** (a) (6, 5), (c) (8, 3) and (d) (4, 7) do not match the count of keys below and above 45.

   **Remember for the exam:**
   - Root = first inserted key.
   - Left subtree size = number of keys smaller than the root.
   - Inorder of the BST = all 12 keys in ascending order.
   - Insertion order changes the shape, not which keys lie on each side of the root.

   </blockquote>
   </details>

67. **The following numbers are inserted into an empty binary search tree in the given order: 15, 4, 6, 9, 12, 30, 22, 40. What is the height of the tree (the maximum distance of a leaf node from the root)?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 3  
   (c) 5  
   (d) 6

   answer: a — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 4.** The keys 15, 4, 6, 9, 12 form a path 15 → 4 → 6 → 9 → 12 with 4 edges.

   Insert step by step:
   - 15 → root.
   - 4 < 15 → left of 15.
   - 6: < 15, > 4 → right of 4.
   - 9: < 15, > 4, > 6 → right of 6.
   - 12: < 15, > 4, > 6, > 9 → right of 9.
   - 30 > 15 → right of 15.
   - 22: > 15, < 30 → left of 30.
   - 40: > 15, > 30 → right of 30.

   ```
           15
          /  \
         4    30
          \   / \
           6 22  40
            \
             9
              \
               12
   ```

   Height = longest root-to-leaf path in edges = 15–4–6–9–12 = **4**.

   **Why the other options are wrong:** (b) 3 stops one level early; (c) 5 counts nodes on the path instead of edges; (d) 6 is not reachable with these keys.

   **Remember for the exam:**
   - Keys inserted in increasing order (like 4, 6, 9, 12) build a right-leaning chain and increase height.
   - Height in edges: single node = 0.

   </blockquote>
   </details>

68. **A complete 4-ary tree is one in which every node has 0 or 4 children. If it has 6 internal nodes, the number of leaves is** *[nipu bhai mcq clouditorg exam]*  
   (a) 19  
   (b) 18  
   (c) 23  
   (d) 24

   answer: a — 19  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 19.** In a full 4-ary tree, leaves = (4 − 1) × internal + 1 = 3 × 6 + 1 = 19.

   Every internal node has exactly 4 children.
   - Children in total = 4 × 6 = 24. Every node except the root is a child, so total nodes = 24 + 1 = **25**.
   - Leaves = total − internal = 25 − 6 = **19**.

   General rule for a full k-ary tree with i internal nodes: total = ki + 1 and leaves = (k − 1)i + 1.

   **Why the other options are wrong:**
   - (b) 18 — forgets the "+ 1" (the root).
   - (c) 23 and (d) 24 — 24 is the number of child slots, not leaves.

   **Remember for the exam:**

   | Tree (0 or k children) | Total nodes | Leaves |
   |---|---|---|
   | Binary (k = 2) | 2i + 1 | i + 1 |
   | Ternary (k = 3) | 3i + 1 | 2i + 1 |
   | 4-ary (k = 4) | 4i + 1 | 3i + 1 |

   </blockquote>
   </details>

69. **A binary tree in which every non-leaf node has non-empty left and right subtrees is called a strictly binary tree. Such a tree with 12 leaf nodes has exactly** *[nipu bhai mcq clouditorg exam]*  
   (a) 23 nodes  
   (b) 24 nodes  
   (c) 22 nodes  
   (d) 12 nodes

   answer: a — 23 nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 23 nodes.** A strictly binary tree with L leaves always has L − 1 internal nodes, so 12 + 11 = 23 nodes.

   In a **strictly (full) binary tree** every non-leaf node has exactly two children.

   Proof in two lines:
   - Edges = N − 1 (each non-root node has one parent edge).
   - Edges = 2 × (internal nodes) (each internal node gives 2 edges).

   So N − 1 = 2(N − L), which gives **N = 2L − 1 = 2 × 12 − 1 = 23**.

   **Why the other options are wrong:**
   - (b) 24 = 2L — one too many; the total is always odd.
   - (c) 22 — miscount.
   - (d) 12 — only the leaves.

   **Remember for the exam:**
   - Strictly binary tree: N = 2L − 1, internal = L − 1.
   - 10 leaves → 19 nodes, 12 leaves → 23, 13 leaves → 25.
   - Any binary tree: leaves = (nodes with 2 children) + 1.

   </blockquote>
   </details>

70. **A binary tree T has 15 leaf nodes. The number of nodes of degree 2 in T is** *[nipu bhai mcq clouditorg exam]*  
   (a) 15  
   (b) 16  
   (c) 14  
   (d) 7

   answer: c — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 14.** In any binary tree, the nodes with two children are always one fewer than the leaves: 15 − 1 = 14.

   Let $n_0$, $n_1$, $n_2$ be the counts of nodes with 0, 1 and 2 children.
   - Total nodes $N = n_0 + n_1 + n_2$, and edges = N − 1.
   - Edges also = $n_1 + 2n_2$.
   - So $n_0 = n_2 + 1$, i.e. $n_2 = n_0 - 1 = 14$.

   This holds for **every** binary tree, whatever the number of one-child nodes.

   **Why the other options are wrong:**
   - (a) 15 and (b) 16 — would break $n_0 = n_2 + 1$.
   - (d) 7 — about half the leaves; that is the number of parents of leaves in a perfect tree, not degree-2 nodes.

   **Remember for the exam:**
   - $n_0 = n_2 + 1$ (binary tree).
   - Full binary tree with L leaves: L − 1 internal nodes, 2L − 1 nodes.
   - A tree with N nodes has N − 1 edges.

   </blockquote>
   </details>

71. **The number of possible binary search trees with 4 nodes is** *[nipu bhai mcq clouditorg exam]*  
   (a) 24  
   (b) 16  
   (c) 10  
   (d) 14

   answer: d — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 14.** The number of BSTs on 4 distinct keys is the Catalan number C₄ = 14.

   Pick each key as the root and multiply the counts of its left and right subtrees (T(0) = T(1) = 1, T(2) = 2, T(3) = 5):

   - Root = 1: T(0)·T(3) = 5
   - Root = 2: T(1)·T(2) = 2
   - Root = 3: T(2)·T(1) = 2
   - Root = 4: T(3)·T(0) = 5

   Total = **14**. Formula: $C_4 = \frac{1}{5}\binom{8}{4} = \frac{70}{5} = 14$.

   **Why the other options are wrong:**
   - (a) 24 = 4! — counts insertion **orders**; many orders produce the same tree.
   - (b) 16 and (c) 10 — not Catalan numbers.

   **Remember for the exam:**

   | n | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|
   | Cₙ | 1 | 2 | 5 | 14 | 42 | 132 |

   - Same numbers count unlabelled binary tree shapes with n nodes.

   </blockquote>
   </details>

72. **What is the minimum height of a binary search tree with 16 nodes? (Height is counted in edges, with the root at height 0.)** *[nipu bhai mcq clouditorg exam]*  
   (a) 16  
   (b) 4  
   (c) 3  
   (d) None of these

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4.** Heights 0 to 3 can hold at most 15 nodes, so a 16th node forces height 4.

   A binary tree of height h (edges) holds at most 2ʰ⁺¹ − 1 nodes:
   - h = 3 → at most 15 nodes.
   - h = 4 → at most 31 nodes.

   16 > 15, so the minimum height is **4**. Formula: ⌈log₂(n + 1)⌉ − 1 = ⌈log₂ 17⌉ − 1 = 5 − 1 = 4 (or ⌊log₂ n⌋ = ⌊log₂ 16⌋ = 4).

   **Why the other options are wrong:**
   - (a) 16 — larger than even the maximum height (15) of a 16-node tree.
   - (c) 3 — only 15 nodes fit.
   - (d) None of these — (b) is correct.

   **Remember for the exam:**
   - Minimum height with n nodes = ⌊log₂ n⌋ (edges).
   - Maximum height with n nodes = n − 1 (skewed tree).
   - Nodes 8–15 → min height 3; nodes 16–31 → min height 4.

   </blockquote>
   </details>

73. **A binary tree is stored in an array with 1-based indexing. Where is the right child of the node at position 10?** *[nipu bhai mcq clouditorg exam]*  
   (a) 9  
   (b) 21  
   (c) 11  
   (d) 20

   answer: b — 21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 21.** With 1-based array indexing, the children of the node at index i are at 2i and 2i + 1, so the right child of node 10 is at 21.

   Storing a binary tree in an array (root at index 1):
   - **Left child** of i → 2i
   - **Right child** of i → 2i + 1
   - **Parent** of i → ⌊i/2⌋

   For i = 10: left child = 20, **right child = 21**, parent = 5.

   This layout is how a **binary heap** is stored — no pointers are needed, because the positions are worked out with simple arithmetic.

   **Why the other options are wrong:**
   - (a) 9 and (c) 11 — the neighbours (siblings/cousins) in the array, not children.
   - (d) 20 — the **left** child.

   **Remember for the exam:**

   | Indexing | Left child | Right child | Parent |
   |---|---|---|---|
   | 1-based | 2i | 2i + 1 | ⌊i/2⌋ |
   | 0-based | 2i + 1 | 2i + 2 | ⌊(i − 1)/2⌋ |

   - In a heap with n elements (1-based), leaves are at indices ⌊n/2⌋ + 1 to n.

   </blockquote>
   </details>

74. **Searching a binary search tree takes O(log n) time in the best case. What is the worst case?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(n²)

   answer: c — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(n).** If keys are inserted in sorted order the BST becomes a straight chain, and a search may have to check all n nodes.

   Search in a BST starts at the root and moves left or right at each step, so it takes O(h) time, where h is the height.
   - **Balanced** BST: h ≈ log₂ n → O(log n).
   - **Skewed** BST (inserting 1, 2, 3, 4, 5 in that order): h = n − 1 → **O(n)**, just like searching a linked list.

   ![Left-skewed and right-skewed binary trees where each node has only one child](images/data-structure-skewed-binary-tree.webp)
   *Figure: A skewed BST behaves like a linked list, so search is O(n). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) O(1) — only if the key is at the root.
   - (b) O(n log n) — the cost of building or sorting, not of a single search.
   - (d) O(n²) — a search visits each node at most once.

   **Remember for the exam:**
   - BST worst case (search/insert/delete) = O(n); AVL and Red-Black trees guarantee O(log n).
   - Best case of any BST search = O(1) (key at root).

   </blockquote>
   </details>

75. **A binary tree is stored in an array X with 1-based indexing: the root is at X[1], and for a node at X[i] the left child is at X[2i] and the right child at X[2i + 1]. To be able to store any binary tree with n vertices, the minimum size of X must be** *[nipu bhai mcq clouditorg exam]*  
   (a) log2 n  
   (b) n  
   (c) 2n + 1  
   (d) 2^n - 1

   answer: d — 2^n - 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2ⁿ − 1.** The worst case is a right-skewed tree: the nodes land at indices 1, 3, 7, 15, ..., so the n-th node needs index 2ⁿ − 1.

   With the rule "left child at 2i, right child at 2i + 1", the array size depends on the tree's **shape**, not just on n.

   Worst case: every node has only a **right** child.
   - Root at index 1.
   - Its right child at 2(1) + 1 = 3.
   - Next at 2(3) + 1 = 7, then 15, 31, ...

   The k-th node sits at index 2ᵏ − 1. To store any tree with n nodes, the array must reach index **2ⁿ − 1**. This is GATE CS 2006.

   **Why the other options are wrong:**
   - (a) log₂ n — too small even for one level.
   - (b) n — enough only for a **complete** binary tree (like a heap).
   - (c) 2n + 1 — enough for some shapes, but not for a right-skewed tree.

   **Remember for the exam:**
   - Array (sequential) representation suits complete binary trees; it wastes space for skewed or sparse trees.
   - Linked representation uses exactly n nodes and 2n pointers, n + 1 of them NULL.

   </blockquote>
   </details>

76. **How many different binary trees can be formed with 3 unlabelled nodes?** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 5  
   (c) 4  
   (d) 3

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 5.** The number of different shapes of a binary tree with n unlabelled nodes is the Catalan number; C₃ = 5.

   With 3 nodes, one is the root and the other 2 are split between its left and right subtrees:
   - 2 on the left, 0 on the right → 2 shapes (left-left chain, left-right zig-zag).
   - 1 on the left, 1 on the right → 1 shape (balanced).
   - 0 on the left, 2 on the right → 2 shapes.

   Total = 2 + 1 + 2 = **5**. Formula: $C_n = \frac{(2n)!}{(n+1)!\,n!} = \frac{720}{24 \times 6} = 5$.

   **Why the other options are wrong:** (a) 1, (c) 4 and (d) 3 each miss some shapes.

   **Remember for the exam:**
   - Unlabelled binary trees with n nodes = Cₙ (1, 2, 5, 14, 42).
   - Labelled binary trees with n nodes = Cₙ × n! (for n = 3: 30).
   - BSTs with n distinct keys = Cₙ (labels are forced by the shape).

   </blockquote>
   </details>

77. **What is the height of a perfectly balanced binary tree with 15 nodes?** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: a — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3.** A perfect binary tree with 15 = 2⁴ − 1 nodes has 4 levels (0 to 3), so its height is 3.

   A perfectly balanced (perfect) binary tree with height h has 2ʰ⁺¹ − 1 nodes:
   - h = 3 → 2⁴ − 1 = **15** nodes ✔
   - The levels hold 1, 2, 4, 8 nodes = 15.

   Height counted in edges (root at level 0) = 3. Formula: h = log₂(n + 1) − 1 = log₂ 16 − 1 = 3.

   **Why the other options are wrong:**
   - (b) 4 — this is the number of **levels**; it is the height only if a single node counts as height 1.
   - (c) 5 and (d) 6 — too tall for 15 nodes in a perfect tree.

   **Remember for the exam:**

   | Nodes | 1 | 3 | 7 | 15 | 31 | 63 |
   |---|---|---|---|---|---|---|
   | Height (edges) | 0 | 1 | 2 | 3 | 4 | 5 |

   - Perfect tree of height h: 2ʰ leaves and 2ʰ − 1 internal nodes.

   </blockquote>
   </details>

78. **What is the total number of NULL pointers in a standard Binary Tree containing N nodes?** *[nipu bhai mcq clouditorg exam]*  
   (a) N  
   (b) N - 1  
   (c) N + 1  
   (d) 2N

   answer: c — N + 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) N + 1.** N nodes have 2N child pointers, N − 1 of them are used as edges, and the remaining N + 1 are NULL.

   In the linked representation, each node has two pointers: `left` and `right`.
   - Total pointers = **2N**.
   - A tree with N nodes has **N − 1** edges, and each edge uses one pointer.
   - NULL pointers = 2N − (N − 1) = **N + 1**.

   Example: a single node has 2 NULL pointers (N + 1 = 2). A root with two leaf children: 3 nodes, 4 NULL pointers.

   **Why the other options are wrong:**
   - (a) N and (b) N − 1 — N − 1 is the number of **used** pointers (edges).
   - (d) 2N — the total number of pointers, used and unused.

   **Remember for the exam:**
   - More than half of all pointers in a binary tree are NULL.
   - **Threaded binary trees** reuse these N + 1 NULL pointers to point to the inorder predecessor/successor, so inorder traversal needs no stack.
   - Edges in any tree = N − 1.

   </blockquote>
   </details>

79. **Which traversal uses a queue internally?** *[nipu bhai mcq clouditorg exam]*  
   (a) DFS  
   (b) Inorder  
   (c) Level Order  
   (d) Postorder

   answer: c — Level Order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Level Order.** Level-order traversal visits nodes level by level, and a queue (first in, first out) keeps them in exactly that order.

   How it works:
   - Put the root in the queue.
   - Repeat until the queue is empty: take the front node out, visit it, and add its left and right children to the back of the queue.

   Because children are added to the back, all nodes of one level are visited before any node of the next level. This is **breadth-first search (BFS)** on a tree.

   ![Tree traversal techniques: depth-first (inorder, preorder, postorder) and breadth-first (level order)](images/data-structure-tree-traversal-techniques.webp)
   *Figure: Level order is the breadth-first traversal; the other three are depth-first. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) DFS, (b) Inorder and (d) Postorder — all depth-first; they use a **stack** (or recursion, which uses the call stack).

   **Remember for the exam:**

   | Algorithm | Data structure used |
   |---|---|
   | BFS / level order | Queue |
   | DFS / preorder / inorder / postorder | Stack (or recursion) |
   | Dijkstra / Prim | Priority queue (min-heap) |
   | Topological sort (Kahn's) | Queue |

   </blockquote>
   </details>

80. **If the pre-order traversal sequence of a Binary Search Tree is given, what other traversal sequence can be deduced automatically?** *[nipu bhai mcq clouditorg exam]*  
   (a) Post-order  
   (b) In-order  
   (c) Level-order  
   (d) None of the above

   answer: b — In-order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) In-order.** In-order of any BST is just its keys in ascending order, so sorting the preorder sequence directly gives the in-order sequence.

   The BST property makes in-order traversal (Left, Root, Right) list keys from smallest to largest. So for a BST you never need to look at the tree to know the in-order: just sort the keys.

   Example: preorder 50, 30, 20, 40, 70 → sorted → in-order 20, 30, 40, 50, 70.

   Going further, preorder + in-order together fix the tree completely, so postorder and level order can then be worked out too — but that needs rebuilding the tree first. The one that follows **automatically** (just by sorting) is in-order.

   **Why the other options are wrong:**
   - (a) Post-order and (c) Level-order — they can be found only after reconstructing the tree; they are not obtained directly.
   - (d) None of the above — in-order is obtained directly.

   **Remember for the exam:**
   - BST: preorder alone (or postorder alone) is enough to rebuild the tree.
   - General binary tree: you need in-order plus one other traversal.
   - Rebuilding a BST from preorder can be done in O(n) using value bounds.

   </blockquote>
   </details>

81. **Which data structure is commonly used for autocomplete?** *[nipu bhai mcq clouditorg exam]*  
   (a) Trie  
   (b) Heap  
   (c) Stack  
   (d) Queue

   answer: a — Trie  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Trie.** A trie stores words character by character along paths, so all words sharing a prefix sit in one subtree — perfect for autocomplete.

   A **trie** (prefix tree) is a tree where each edge stands for one character. A word is a path from the root. Words with the same beginning share the same path.

   For autocomplete, walk down the trie following the letters the user has typed (O(length of prefix)). Then list every word in the subtree below that node — those are all the suggestions.

   ![A trie storing the words and, ant, dad and do; words with the same prefix share a path from the root](images/data-structure-trie-example.png)
   *Figure: A trie — "and" and "ant" share the path a → n. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Heap — finds the minimum or maximum fast, but cannot search by prefix.
   - (c) Stack and (d) Queue — linear structures with no way to group words by prefix.

   **Remember for the exam:**
   - Trie search / insert time = O(L), where L is the word length (independent of how many words are stored).
   - Uses: autocomplete, spell checkers, IP routing (longest prefix match), dictionary lookups.
   - Downside: high memory use (many pointers per node); a compressed trie (radix tree) saves space.

   </blockquote>
   </details>

82. **In an AVL tree, what are the permitted values for the balance factor of any node?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0, 1  
   (b) -1, 0, 1  
   (c) -2, -1, 0, 1, 2  
   (d) Any integer

   answer: b — -1, 0, 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) −1, 0, 1.** The balance factor (left height − right height) of every AVL node must be −1, 0 or +1.

   - **+1** — left subtree one level taller.
   - **0** — both subtrees equally tall.
   - **−1** — right subtree one level taller.

   If an insertion or deletion makes any node's balance factor **+2 or −2**, the tree is rebalanced with a rotation.

   ![AVL tree after inserting 10: node 30 gets balance factor +2, an LL case](images/data-structure-avl-ll-case-imbalance.webp)
   *Figure: After inserting 10, node 30 has balance factor +2 — not allowed. Source: GeeksforGeeks.*

   ![The same AVL tree after a right rotation at 30: every balance factor is now between -1 and +1](images/data-structure-avl-after-right-rotation.webp)
   *Figure: A right rotation at 30 brings every balance factor back to −1, 0 or +1. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 0, 1 — would forbid right-heavy nodes, which AVL allows.
   - (c) −2 to 2 — ±2 means the node is unbalanced and must be fixed.
   - (d) Any integer — that is an ordinary BST with no balance guarantee.

   **Remember for the exam:**
   - AVL = Adelson-Velsky and Landis (1962), the first self-balancing BST.
   - Red-Black trees are less strictly balanced (longest path ≤ 2 × shortest), so they rotate less on insert/delete.

   </blockquote>
   </details>

83. **Are all Full Binary Trees also Complete Binary Trees?** *[nipu bhai mcq clouditorg exam]*  
   (a) Yes, always  
   (b) No, a full binary tree is not necessarily complete  
   (c) Only if all leaf nodes are at the same level  
   (d) Only if the tree has an odd number of nodes

   answer: b — No, a full binary tree is not necessarily complete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) No, a full binary tree is not necessarily complete.** "Full" is about how many children each node has; "complete" is about how the levels are filled. One does not imply the other.

   - **Full binary tree** — every node has 0 or 2 children.
   - **Complete binary tree** — every level is completely filled except possibly the last, and the last level is filled from the **left**.

   A full tree that is not complete: root A with children B and C; only C has children (D and E). Every node has 0 or 2 children (full), but the last level has nodes only under C, with gaps on the left, so it is not complete.

   A complete tree that is not full: root with only a left child. The last level is filled from the left (complete), but the root has 1 child (not full).

   **Why the other options are wrong:**
   - (a) Yes, always — the example above disproves it.
   - (c) If all leaves are at the same level, a full tree is **perfect** and therefore complete — but that is a special case, not the general answer to the question.
   - (d) An odd node count is true of every full tree, but it does not make it complete.

   **Remember for the exam:**

   | Type | Full? | Complete? |
   |---|---|---|
   | Perfect | Yes | Yes |
   | Heap | not always | Yes |
   | Full but uneven | Yes | No |

   - Every perfect tree is both full and complete.

   </blockquote>
   </details>

84. **Keys 8, 3, 10, 1, 6 are inserted into an empty BST. Its inorder traversal is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 10, 8, 6, 3, 1  
   (b) 8, 3, 1, 6, 10  
   (c) 1, 3, 6, 8, 10  
   (d) 1, 6, 3, 10, 8

   answer: c — 1, 3, 6, 8, 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1, 3, 6, 8, 10.** Inorder traversal of a BST lists its keys in ascending order.

   Build the BST: 8 is the root; 3 goes left; 10 goes right; 1 goes left of 3; 6 goes right of 3.

   ```
         8
        / \
       3   10
      / \
     1   6
   ```

   Inorder = Left, Root, Right: 1, 3, 6, 8, 10 — simply the keys sorted.

   **Why the other options are wrong:**
   - (a) 10, 8, 6, 3, 1 — descending order (reverse inorder).
   - (b) 8, 3, 1, 6, 10 — this is the **preorder**.
   - (d) 1, 6, 3, 10, 8 — this is the **postorder**.

   **Remember for the exam:**
   - Preorder: Root, Left, Right. Inorder: Left, Root, Right. Postorder: Left, Right, Root.
   - For a BST, inorder is always sorted — a quick way to check any answer.

   </blockquote>
   </details>

85. **Keys 12, 5, 18, 2, 9, 15, 20, 1 are inserted into an empty BST. How many nodes are in the left subtree of the root?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 3  
   (b) 7  
   (c) 4  
   (d) 5

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** 12 is the root; the keys smaller than 12 (5, 2, 9, 1) all go into its left subtree.

   In a BST the first inserted key is the root. Count the keys on each side:
   - Smaller than 12: 5, 2, 9, 1 → **4 nodes** (left subtree).
   - Larger than 12: 18, 15, 20 → 3 nodes (right subtree).

   ```
           12
          /  \
         5    18
        / \   / \
       2   9 15  20
      /
     1
   ```

   **Why the other options are wrong:**
   - (a) 3 — that is the size of the right subtree.
   - (b) 7 — all nodes except the root.
   - (d) 5 — miscount.

   **Remember for the exam:**
   - Left subtree size of the root = number of keys smaller than the root.
   - Depth of 1 here is 3, so the tree height is 3.

   </blockquote>
   </details>

86. **A binary tree has root 20, left child 10 and right child 30. Its post-order traversal is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 30, 10, 20  
   (b) 10, 30, 20  
   (c) 20, 10, 30  
   (d) 10, 20, 30

   answer: b — 10, 30, 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 10, 30, 20.** Postorder visits the left child, then the right child, and the root last.

   The tree is: root 20, left child 10, right child 30.

   - Left subtree: **10**
   - Right subtree: **30**
   - Root: **20**

   Postorder = 10, 30, 20.

   ![A seven-node binary tree with its inorder, preorder, postorder and level-order sequences](images/data-structure-tree-traversals-example.webp)
   *Figure: The four standard traversals of one tree. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 30, 10, 20 — visits right before left.
   - (c) 20, 10, 30 — this is **preorder** (and also level order here).
   - (d) 10, 20, 30 — this is **inorder**.

   **Remember for the exam:**
   - The root is **first** in preorder, **in the middle** in inorder, and **last** in postorder.
   - Postorder is used to delete a tree and to get the postfix form of an expression tree.

   </blockquote>
   </details>

87. **Keys 25, 10, 12, 15, 30, 28, 35 are inserted into an empty BST. What is its height (maximum distance of a leaf from the root)?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 2  
   (b) 6  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.** The longest path is 25 → 10 → 12 → 15, which has 3 edges.

   Insert step by step:
   - 25 → root.
   - 10 < 25 → left of 25.
   - 12: < 25, > 10 → right of 10.
   - 15: < 25, > 10, > 12 → right of 12.
   - 30 > 25 → right of 25.
   - 28: > 25, < 30 → left of 30.
   - 35: > 25, > 30 → right of 30.

   ```
           25
          /  \
        10    30
          \   / \
          12 28  35
            \
             15
   ```

   Height = longest root-to-leaf path in edges = **3** (25–10–12–15).

   **Why the other options are wrong:** (a) 2 is the right side only; (b) 6 would need a full chain; (d) 4 counts nodes instead of edges.

   **Remember for the exam:**
   - Height (edges) of a single node = 0.
   - Increasing keys (10, 12, 15) inserted one after another form a right chain and raise the height.

   </blockquote>
   </details>

88. **Keys 50, 30, 70, 20, 40, 60, 80, 35 are inserted into an empty BST. Its preorder traversal is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 50, 30, 20, 35, 40, 70, 60, 80  
   (b) 20, 35, 40, 30, 60, 80, 70, 50  
   (c) 50, 30, 20, 40, 35, 70, 60, 80  
   (d) 50, 30, 70, 20, 40, 60, 80, 35

   answer: c — 50, 30, 20, 40, 35, 70, 60, 80  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 50, 30, 20, 40, 35, 70, 60, 80.** 35 ends up as the left child of 40, and preorder lists Root, Left, Right.

   Build the BST:
   - 50 root; 30 left; 70 right.
   - 20 left of 30; 40 right of 30.
   - 60 left of 70; 80 right of 70.
   - 35: < 50, > 30, < 40 → **left child of 40**.

   ```
             50
           /    \
         30      70
        /  \    /  \
      20   40  60   80
           /
          35
   ```

   Preorder (Root, Left, Right): 50, then the left subtree 30, 20, 40, 35, then the right subtree 70, 60, 80.

   **Why the other options are wrong:**
   - (a) puts 35 before 40, but 40 is 35's parent, so 40 must come first.
   - (b) is the **postorder** (20, 35, 40, 30, 60, 80, 70, 50).
   - (d) is just the insertion order (and the level order would be 50, 30, 70, 20, 40, 60, 80, 35).

   **Remember for the exam:**
   - Preorder of a BST always starts with the root (the first inserted key).
   - Inorder here = 20, 30, 35, 40, 50, 60, 70, 80 (sorted).

   </blockquote>
   </details>

89. **The minimum number of nodes in an AVL tree of height 4 (a single node has height 0) is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 7  
   (b) 20  
   (c) 12  
   (d) 16

   answer: c — 12  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 12.** The minimum node count of an AVL tree satisfies N(h) = N(h − 1) + N(h − 2) + 1; for h = 4 it is 12.

   The thinnest AVL tree of height h has one subtree of height h − 1 and the other of height h − 2, each also as thin as possible:

   | h | 0 | 1 | 2 | 3 | 4 |
   |---|---|---|---|---|---|
   | N(h) | 1 | 2 | 4 | 7 | **12** |

   N(4) = N(3) + N(2) + 1 = 7 + 4 + 1 = 12.

   **Why the other options are wrong:**
   - (a) 7 — that is N(3).
   - (b) 20 — that is N(5).
   - (d) 16 — no special meaning here; the maximum for height 4 is 31.

   **Remember for the exam:**
   - N(h) = F(h + 3) − 1 (Fibonacci): 1, 2, 4, 7, 12, 20, 33, 54.
   - So a tree with 12 nodes can be at most height 4; with 11 nodes, at most height 3.
   - AVL height ≤ about 1.44 log₂ n.

   </blockquote>
   </details>

90. **A strictly binary tree (every node has 0 or 2 children) has 13 leaves. The total number of nodes is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 13  
   (b) 25  
   (c) 26  
   (d) 24

   answer: b — 25  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 25.** A strictly binary tree with L leaves has 2L − 1 nodes: 2 × 13 − 1 = 25.

   In a strictly (full) binary tree every non-leaf node has exactly two children.
   - Internal nodes = leaves − 1 = 12.
   - Total nodes = leaves + internal = 13 + 12 = **25**.

   Why it works: edges = N − 1 and also edges = 2 × internal, so N − 1 = 2(N − L), giving N = 2L − 1.

   ![A full binary tree where every node has either two children or none](images/data-structure-full-binary-tree.webp)
   *Figure: Full binary tree — 3 leaves and 2 internal nodes, 5 nodes in all (2 × 3 − 1). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 13 — leaves only.
   - (c) 26 = 2L — the total is always odd in a full binary tree.
   - (d) 24 — miscount.

   **Remember for the exam:**
   - Full binary tree: N = 2L − 1 = 2i + 1, L = i + 1.
   - The number of nodes in a full binary tree is always odd.

   </blockquote>
   </details>

91. **The preorder traversal of a BST is 7, 3, 1, 5, 9, 8. Its postorder traversal is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 1, 5, 3, 9, 8, 7  
   (b) 1, 5, 3, 8, 9, 7  
   (c) 1, 3, 5, 7, 8, 9  
   (d) 5, 1, 3, 8, 9, 7

   answer: b — 1, 5, 3, 8, 9, 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 5, 3, 8, 9, 7.** Rebuild the BST from the preorder list, then read it Left → Right → Root.

   In **preorder** (Root → Left → Right) the first value is always the root. In a **BST** (binary search tree), every key smaller than a node goes to its left and every larger key goes to its right. So we can split the list:

   - Root = **7**.
   - Keys smaller than 7: 3, 1, 5 → left subtree. Its root is 3 (first in the list), with 1 on its left and 5 on its right.
   - Keys larger than 7: 9, 8 → right subtree. Its root is 9, and 8 < 9 goes to the left of 9.

   ```
           7
          / \
         3   9
        / \  /
       1  5 8
   ```

   **Postorder** visits Left → Right → Root:
   - Left subtree of 7 → 1, 5, 3
   - Right subtree of 7 → 8, 9
   - Root → 7

   Result: **1, 5, 3, 8, 9, 7**.

   **Why the other options are wrong:**
   - (a) puts 9 before 8, but 8 is the child of 9, so 8 must come first.
   - (c) 1, 3, 5, 7, 8, 9 is the **inorder** (sorted) order, not postorder.
   - (d) puts 5 before 1, but 1 is the left child and is visited first.

   **Remember for the exam:**

   | Traversal | Order | Special fact |
   |---|---|---|
   | Preorder | Root, Left, Right | first value = root |
   | Inorder | Left, Root, Right | gives a BST's keys in sorted order |
   | Postorder | Left, Right, Root | last value = root |

   - For a BST, preorder alone (or postorder alone) is enough to rebuild the tree, because inorder is just the sorted keys.
   - For a general binary tree you need inorder plus one of preorder/postorder.

   </blockquote>
   </details>

92. **In a binary tree with n nodes, every node has an odd number of descendants. Every node is considered to be its own descendant. What is the number of nodes in the tree that have exactly one child?** *[nipu bhai mcq 658]*  
   (a) 0  
   (b) 1  
   (c) (n – 1)/2  
   (d) n – 1

   answer: a — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0.** If a node had exactly one child, its descendant count would be even, which the question forbids.

   Here a node's **descendants** are the node itself plus every node below it. Let us count for each possible kind of node:

   - **Leaf** (no child): descendants = 1 (only itself). 1 is odd, so this is allowed.
   - **One child**: descendants = 1 + (child's count). The child's count is odd, and 1 + odd = **even**. Not allowed.
   - **Two children**: descendants = 1 + odd + odd = **odd**. Allowed.

   So every node must have either 0 or 2 children. A tree like this is called a **full binary tree** (also called a strict or proper binary tree). It has no node with exactly one child, so the answer is **0**.

   ![A full binary tree where every node has either 0 or 2 children](images/data-structure-full-binary-tree.webp)
   *Figure: A full binary tree — every node has 0 or 2 children. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) 1 — even one such node would have an even descendant count.
   - (c) (n − 1)/2 — this is the number of **internal nodes** in a full binary tree, not one-child nodes.
   - (d) n − 1 — this is the number of **edges** in any tree with n nodes.

   **Remember for the exam (full binary tree with n nodes):**
   - n is always odd.
   - Internal nodes I = (n − 1)/2, leaves L = (n + 1)/2.
   - L = I + 1.
   - Any tree with n nodes has n − 1 edges.

   </blockquote>
   </details>

93. **To represent hierarchical relationships between elements, which data structure is suitable?** *[nipu bhai mcq 731]*  
   (a) Graph  
   (b) Tree  
   (c) Dequeue  
   (d) Priority

   answer: b — Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Tree.** A tree is a non-linear, hierarchical data structure: one root at the top, and every other node has exactly one parent.

   A **hierarchy** is a "parent → child" relationship, like a company chart (CEO → managers → staff) or folders on a computer (C: → Users → Documents). A **tree** matches this shape exactly:
   - The **root** is the top node and has no parent.
   - Every other node has one **parent** and zero or more **children**.
   - A node with no children is a **leaf**.

   ![A general tree showing the root, internal nodes and leaf nodes](images/data-structure-tree-root-internal-leaf-nodes.webp)
   *Figure: A tree with its root, internal nodes and leaves. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Graph — a graph can join any node to any node and can have cycles. It has no single root, so it does not show a clean hierarchy.
   - (c) Deque — a double-ended queue is a **linear** structure; items sit one after another in a line.
   - (d) Priority (queue) — also linear; it only orders items by priority.

   **Remember for the exam:**
   - Linear structures: array, linked list, stack, queue, deque.
   - Non-linear structures: tree, graph.
   - A tree with n nodes has n − 1 edges and no cycles.
   - Real uses of trees: file systems, organisation charts, HTML DOM, database indexes (B-tree / B+ tree), expression trees.

   </blockquote>
   </details>

94. **Tree is more suitable for represent hierarchical relationships. Its store data hierarchically in memory.** *[nipu bhai mcq 731]*  
   Evaluate the following and choose the correct answer.
   a/b+c\*d where a=4, b=2, c=2, d=1. [nipu bhai mcq 731]

   (a) 1  
   (b) 4  
   (c) 5  
   (d) 2

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4.** With a = 4, b = 2, c = 2, d = 1: a/b + c*d = 4/2 + 2*1 = 2 + 2 = 4.

   Note: the bold stem is only a statement about trees; the real question is the expression below it.

   An expression is evaluated using **operator precedence** (which operator runs first) and **associativity** (the direction for equal precedence):
   - `*` and `/` have **higher** precedence than `+` and `-`.
   - `*` and `/` have equal precedence, so they run left to right.

   Step 1: a / b = 4 / 2 = 2
   Step 2: c * d = 2 * 1 = 2
   Step 3: 2 + 2 = **4**

   **Why the other options are wrong:**
   - (a) 1 — this comes from wrongly doing `+` first: 4 / (2 + 2) * 1 = 1.
   - (c) 5 — no valid order of the operators gives 5.
   - (d) 2 — this is only one part, a/b (or c*d), not the full sum.

   **Remember for the exam:**
   - Precedence (high to low): `^` → `*` `/` `%` → `+` `-`.
   - `^` is right-associative; `*`, `/`, `+`, `-` are left-associative.
   - The same expression in postfix is `a b / c d * +`, and in prefix is `+ / a b * c d`.
   - A stack is used to evaluate postfix expressions and to convert infix to postfix.

   </blockquote>
   </details>

95. **A binary search tree (BST) is constructed by inserting the following sequence of keys one by one into an initially empty BST:** *[nipu bhai mcq 762]*  
   15, 10, 20, 8, 12, 18, 25
   **What is the post-order traversal sequence of the resulting binary search tree?**
   **Options:** [nipu bhai mcq 762]

   (a) 8, 12, 10, 18, 25, 20, 15  
   (b) 8, 10, 12, 15, 18, 20, 25  
   (c) 15, 10, 8, 12, 20, 18, 25  
   (d) 8, 12, 18, 25, 10, 20, 15

   answer: a — 8, 12, 10, 18, 25, 20, 15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 8, 12, 10, 18, 25, 20, 15.** Build the BST, then visit Left → Right → Root.

   Insert the keys one by one (smaller goes left, larger goes right):
   - 15 → root.
   - 10 < 15 → left of 15; 20 > 15 → right of 15.
   - 8 < 10 → left of 10; 12 > 10 → right of 10.
   - 18 < 20 → left of 20; 25 > 20 → right of 20.

   ```
             15
           /    \
         10      20
        /  \    /  \
       8   12  18  25
   ```

   **Postorder** = left subtree, right subtree, then the root:
   - Left subtree of 15 → 8, 12, 10
   - Right subtree of 15 → 18, 25, 20
   - Root → 15

   Result: **8, 12, 10, 18, 25, 20, 15**.

   ![A binary tree with its inorder, preorder, postorder and level-order traversals](images/data-structure-tree-traversals-example.webp)
   *Figure: The four common traversals of one binary tree. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) is the **inorder** traversal (sorted order of a BST).
   - (c) 15, 10, 8, 12, 20, 18, 25 is the **preorder** traversal.
   - (d) visits 18, 25 before 10 and 20, which mixes the two subtrees.

   **Remember for the exam:**
   - Postorder always ends with the root; preorder always starts with it.
   - Inorder of any BST is the keys in ascending order.
   - Level order of this tree: 15, 10, 20, 8, 12, 18, 25.

   </blockquote>
   </details>

## Stack & Queue (79)

1. **Consider the implementation of the stack using partially filled array. What goes wrong, if we try to store the top of the stack at location [0] and the bottom of the stack at the last position of the array:** *[nipu bhai mcq 106]*  
   (a) Both push and pop would require non-linear time  
   (b) Both push and pop would require linear time  
   (c) The stack could not be used to check balanced parenthesis  
   (d) The stack could not be used to evaluate postfix expression.

   answer: b — Both push and pop would require linear time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Both push and pop would require linear time.** If the top is fixed at index [0], every push and every pop must shift all the other elements by one place.

   A **stack** is a LIFO (Last In, First Out) structure. Push adds on top; pop removes from top. In the normal array design the bottom is at index 0 and a variable `top` moves up and down. Then:
   - push: `top++`, store the value → **O(1)**.
   - pop: read the value, `top--` → **O(1)**.

   Now suppose the top must always be at index [0]:
   - **push** — the new item must go into [0], so all n current items first move one place right. That is n moves → **O(n)**.
   - **pop** — after taking [0], the remaining items move one place left to fill the gap → **O(n)**.

   O(n) is called **linear time**, because the work grows in direct proportion to n.

   **Why the other options are wrong:**
   - (a) Non-linear time — the shifting is exactly n steps, so it is linear, not quadratic or worse.
   - (c) and (d) — the stack still behaves correctly as LIFO. It can still check balanced parentheses and evaluate postfix; it is just slower.

   **Remember for the exam:**

   | Stack operation | Array (top at end) | Linked list (top at head) |
   |---|---|---|
   | push | O(1) | O(1) |
   | pop | O(1) | O(1) |
   | peek / top | O(1) | O(1) |
   | search | O(n) | O(n) |

   - In a linked-list stack, the top must be the **head**; using the tail would make pop O(n) in a singly linked list.

   </blockquote>
   </details>

2. **The following sequence of operations is performed on a stack: PUSH (10), PUSH (20), POP, PUSH (10), PUSH (20), POP, POP, POP, PUSH (20), POP The sequence of values popped out is:** *[nipu bhai mcq 106]*  
   (a) 20, 10, 20, 10, 20  
   (b) 20, 20, 10, 10, 20  
   (c) 10, 20, 20, 10, 20  
   (d) 20, 20, 10, 20, 10

   answer: b — 20, 20, 10, 10, 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 20, 20, 10, 10, 20.** A stack is LIFO (Last In, First Out), so each POP removes the item pushed most recently.

   Trace the stack (bottom → top) after each operation:

   | Operation | Stack after it | Popped |
   |---|---|---|
   | PUSH(10) | 10 | |
   | PUSH(20) | 10, 20 | |
   | POP | 10 | **20** |
   | PUSH(10) | 10, 10 | |
   | PUSH(20) | 10, 10, 20 | |
   | POP | 10, 10 | **20** |
   | POP | 10 | **10** |
   | POP | empty | **10** |
   | PUSH(20) | 20 | |
   | POP | empty | **20** |

   Popped sequence: **20, 20, 10, 10, 20**.

   ![Push adds an element on the top of the stack and pop removes the top element](images/data-structure-stack-push-pop.jpg)
   *Figure: Push and pop both work only at the top of a stack. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 20, 10, 20, 10, 20 — the second pop comes right after PUSH(20), so it must be 20, not 10.
   - (c) 10, 20, 20, 10, 20 — the first pop must be 20, the last item pushed.
   - (d) 20, 20, 10, 20, 10 — the fourth pop takes the last 10, and only then is 20 pushed again.

   **Remember for the exam:**
   - push, pop and peek (top) all take O(1) time.
   - **Overflow** = push on a full stack; **underflow** = pop on an empty stack.
   - Fast trick for these traces: write the stack contents after every step, like the table above.

   </blockquote>
   </details>

3. **Which of the following permutations can be obtained in the output (in the same order) using a stack assuming that the input is the sequence 1, 2, 3, 4, 5 in that order?** *[nipu bhai mcq 106]*  
   (a) 3, 4, 5, 1, 2  
   (b) 3, 4, 5, 2, 1  
   (c) 1, 5, 2, 3, 4  
   (d) 5, 4, 3, 1, 2

   answer: b — 3, 4, 5, 2, 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3, 4, 5, 2, 1.** Push 1, 2, 3 → pop 3; push 4 → pop 4; push 5 → pop 5; then pop 2 and pop 1.

   The input arrives in the fixed order 1, 2, 3, 4, 5. At any moment we may **push** the next input item, or **pop** the top of the stack to the output. The key rule: once a number is output, every smaller number still on the stack must come out in **decreasing** order (the one pushed later comes out first).

   Check each option:
   - (b) 3, 4, 5, 2, 1 → push 1, 2, 3, pop **3**; push 4, pop **4**; push 5, pop **5**; stack now holds 1, 2 (2 on top) → pop **2**, pop **1**. Works.
   - (a) 3, 4, 5, 1, 2 — after 5, the stack holds 1 under 2. 2 is on top, so 1 cannot come out before 2.
   - (c) 1, 5, 2, 3, 4 — to output 5 we must push 2, 3, 4 first. Then 4 is on top, so the next pop is 4, not 2.
   - (d) 5, 4, 3, 1, 2 — after 5, 4, 3 the stack holds 1, 2 with 2 on top, so 1 cannot come before 2.

   **Remember for the exam:**
   - Impossible pattern: a number x, then later a smaller a, then later b with a < b < x. For example 3 … 1 … 2 can never be produced.
   - With n distinct inputs, the number of different stack output orders is the **Catalan number** C(n) = (2n)! / ((n+1)! n!). For n = 3 it is 5; for n = 4 it is 14; for n = 5 it is 42.
   - Reverse order (5, 4, 3, 2, 1) and same order (1, 2, 3, 4, 5) are always possible.

   </blockquote>
   </details>

4. **The best data structure to check whether an arithmetic expression has balanced parentheses is a** *[nipu bhai mcq 106]*  
   (a) queue  
   (b) stack  
   (c) tree  
   (d) list

   answer: b — stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) stack.** Push every opening bracket; when a closing bracket comes, pop and check that it matches. The expression is balanced only if the stack is empty at the end.

   Brackets must close in the **reverse** order in which they opened. In `[ { ( ) } ]` the last bracket opened, `(`, is the first one closed. "Last opened, first closed" is exactly **LIFO** (Last In, First Out), the rule of a stack.

   The algorithm:
   - Scan the expression from left to right.
   - If the character is `(`, `{` or `[`, **push** it.
   - If it is `)`, `}` or `]`: if the stack is empty → unbalanced. Otherwise **pop** and check the pair matches.
   - At the end, an **empty stack** means balanced.

   Example: `{ ( ] }` → push `{`, push `(`, then `]` pops `(` → mismatch → unbalanced.

   **Why the other options are wrong:**
   - (a) queue — FIFO (First In, First Out) would compare the *first* opened bracket with the first closer, which is the wrong pair.
   - (c) tree — a hierarchical structure; not needed for this simple matching.
   - (d) list — a plain list has no built-in LIFO rule.

   **Remember for the exam:**
   - Time O(n), extra space O(n) in the worst case.
   - If only one kind of bracket `( )` is used, a simple counter is enough (+1 for `(`, −1 for `)`, never below 0, end at 0).
   - Other stack uses: function calls / recursion, undo, browser back, infix → postfix, postfix evaluation, DFS.

   </blockquote>
   </details>

5. **Which of the following is essential for converting an infix expression to the postfix form efficiently?** *[nipu bhai mcq 106], [nipu bhai mcq clouditorg exam]*  
   (a) An operator stack  
   (b) An operand stack  
   (c) An operator stack and an operand stack  
   (d) A parse tree

   answer: a — An operator stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) An operator stack.** In infix-to-postfix conversion, operands go straight to the output; only operators (and the `(` bracket) wait on a stack.

   **Infix** puts the operator between operands (`A + B`). **Postfix** puts it after (`A B +`). To convert, scan the infix expression from left to right:
   - **Operand** (a letter or number) → write it to the output at once.
   - `(` → push it on the stack.
   - `)` → pop operators to the output until the matching `(` is found; throw both brackets away.
   - **Operator** → while the operator on top of the stack has higher precedence (or equal precedence and is left-associative), pop it to the output. Then push the new operator.
   - At the end, pop everything left on the stack to the output.

   So only **one** stack, holding operators, is needed. The order of operands never changes between infix and postfix, so they never need storing.

   **Why the other options are wrong:**
   - (b) An operand stack — this is what you need to **evaluate** a postfix expression, not to convert to it.
   - (c) Both stacks — needed only if you convert and evaluate an infix expression in one pass.
   - (d) A parse tree — an expression tree can also produce postfix (by postorder traversal), but it is not essential and is not the efficient standard method.

   **Remember for the exam:**

   | Task | Stack holds |
   |---|---|
   | Infix → postfix | operators and `(` |
   | Evaluate postfix | operands (numbers) |
   | Evaluate prefix | operands, scanning right to left |

   - Both conversion and evaluation run in O(n) time.
   - Postfix = Reverse Polish Notation; prefix = Polish Notation.

   </blockquote>
   </details>

6. **The postfix expression for the infix expression A + B \* (C+D)/F+D\*E is** *[nipu bhai mcq 106], [nipu bhai mcq clouditorg exam]*  
   (a) AB + CD + \*F/D + E\*  
   (b) ABCD + \*F/+DE\*+  
   (c) A \*B+ CD/F \*DE++  
   (d) A + BCD/F\* DE++

   answer: b — ABCD + \*F/+DE\*+  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ABCD + \*F/+DE\*+.** Convert the brackets first, then apply precedence (`*`, `/` before `+`) and left-to-right order.

   Infix: `A + B * (C + D) / F + D * E`

   Step 1: The bracket comes first: `(C + D)` → `CD+`.
   Step 2: `*` and `/` have equal precedence and are left-associative, so `B * (C+D) / F` is `(B * (C+D)) / F` → `B CD+ *` then `F /` → `BCD+*F/`.
   Step 3: `D * E` → `DE*`.
   Step 4: The two `+` are applied left to right: `(A + [B…/F]) + [D*E]`.
   - `A + BCD+*F/` → `ABCD+*F/+`
   - then `+ DE*` → `ABCD+*F/+DE*+`

   Answer: **A B C D + \* F / + D E \* +**, which is option (b) with spaces.

   **Why the other options are wrong:**
   - (a) `AB+CD+*F/D+E*` — adds A and B first, ignoring that `*` binds tighter than `+`.
   - (c) `A*B+CD/F*DE++` — has operators between operands, so it is not even valid postfix.
   - (d) `A+BCD/F*DE++` — starts with `A+`, again not postfix form.

   **Remember for the exam:**
   - In postfix, operands keep their original order (A, B, C, D, F, D, E here); only operators move.
   - Quick check: a valid postfix of n operands with binary operators has n − 1 operators, and every prefix of it has more operands than operators.
   - Prefix (Polish) of the same expression: `+ + A / * B + C D F * D E`.

   </blockquote>
   </details>

7. **An item that is read as input can be either pushed to a stack and later popped and printed, or printed directly. Which of the following will be the output if the input is the sequence of items:- 1, 2, 3, 4, 5?** *[nipu bhai mcq 107]*  
   (a) 3, 4, 5, 1, 2  
   (b) 3, 4, 5, 2, 1  
   (c) 1, 5, 2, 3, 4  
   (d) 5, 4, 3, 1, 2

   answer: b — 3, 4, 5, 2, 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3, 4, 5, 2, 1.** Push 1 and 2, print 3, 4 and 5 directly, then pop 2 and 1.

   Each input item (in order 1, 2, 3, 4, 5) may either be **printed straight away** or **pushed** on a stack to be popped and printed later. Items still on the stack come out in **reverse** order of pushing, because a stack is LIFO (Last In, First Out).

   - (b) 3, 4, 5, 2, 1 → push 1, push 2, print 3, print 4, print 5, pop **2**, pop **1**. Works.
   - (a) 3, 4, 5, 1, 2 — 1 and 2 must both wait on the stack; 2 is on top, so 2 must come out before 1.
   - (c) 1, 5, 2, 3, 4 — to print 5 second, items 2, 3, 4 must be on the stack; the next pop gives 4, not 2.
   - (d) 5, 4, 3, 1, 2 — after 5, 4, 3 the stack still holds 1 and 2 with 2 on top, so 1 cannot come before 2.

   Printing directly is the same as "push then pop at once", so the possible outputs are the same as for an ordinary stack permutation question.

   **Remember for the exam:**
   - Rule of thumb: after any number x is output, the smaller numbers still waiting must come out in **decreasing** order.
   - Impossible pattern: an output where some x is followed later by a, then b, with a < b < x (like 3 … 1 … 2).
   - Number of possible stack permutations of n items = Catalan number: 1, 2, 5, 14, 42 for n = 1…5.

   </blockquote>
   </details>

8. **The best data structure to check whether an arithmetic expression has balanced parentheses is a** *[nipu bhai mcq 107]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) List

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Stack.** Brackets close in the reverse order they open, which is the LIFO (Last In, First Out) rule of a stack.

   How it works:
   - Scan the expression from left to right.
   - On an opening bracket `(`, `{`, `[` → **push** it.
   - On a closing bracket → if the stack is empty, it is unbalanced; otherwise **pop** and check that the pair matches (`(` with `)`, `{` with `}`, `[` with `]`).
   - At the end, the expression is balanced only if the stack is **empty**.

   Example: `( a + [ b * c ] )` → push `(`, push `[`, `]` pops `[` (match), `)` pops `(` (match), stack empty → balanced.
   Example: `( a + b ]` → push `(`, then `]` pops `(` → mismatch → unbalanced.

   **Why the other options are wrong:**
   - (a) Queue — FIFO (First In, First Out) would match the first opener with the first closer, which is wrong for nested brackets.
   - (c) Tree — a hierarchical structure; far more than this task needs.
   - (d) List — has no built-in "last in, first out" rule.

   **Remember for the exam:**
   - Time O(n); space O(n) in the worst case (all openers).
   - Three ways to fail: wrong pair, closer with an empty stack, or openers left on the stack at the end.
   - Other stack applications: recursion, undo/redo, browser back button, infix → postfix, postfix evaluation, DFS.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) (ii), (iii) are true.** Statements (i) and (iv) swap the jobs of stacks and queues; (ii) and (iii) are true (GATE CSE 1996 answer key).

   Check each statement:
   - **(i) False.** First-In-First-Out (FIFO) is the rule of a **queue**. A stack follows Last-In-First-Out (LIFO).
   - **(ii) True.** A **linked list** can insert or delete a node by changing a few pointers, without shifting other items. An array must shift elements for most insertions and deletions, and it has a fixed size. So for most basic list operations (insert, delete, grow) a linked list is more efficient.
   - **(iii) True.** In a **linear array** queue with two indices (front and rear), the rear keeps moving right. Slots freed at the front are never reused, so the queue can say "full" while space is still empty. A **circular array** wraps the rear back to index 0, so every slot is reused.
   - **(iv) False.** LIFO is supported by **stacks**, not queues.

   **Why the other options are wrong:**
   - (b) includes (i), which is false.
   - (c) includes (iv), which is false.
   - (d) includes (iv), which is false.

   **Remember for the exam:**

   | Structure | Rule | Main uses |
   |---|---|---|
   | Stack | LIFO | recursion, undo, expression conversion, DFS |
   | Queue | FIFO | CPU scheduling, printer jobs, BFS |
   | Circular queue | FIFO, wraps around | buffers, reuses freed slots |
   | Deque | insert/delete at both ends | sliding window, undo + redo |

   - Circular queue next index: `rear = (rear + 1) % size`.

   </blockquote>
   </details>

10. **A program attempts to generate as many permutations as possible of the string, 'abcd' by pushing the characters a, b, c, d in the same order onto a stack, but it may pop off the top character at any time. Which one of the following strings cannot be generated using this program?** *[nipu bhai mcq 107]*  
   (a) abcd  
   (b) dcba  
   (c) cbad  
   (d) cabd

   answer: d — cabd  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) cabd.** To output c first, a and b must already be on the stack with b on top of a, so a can never come out before b.

   The characters are pushed in the order a, b, c, d, and we may pop the top at any time. Check each option:

   - (a) **abcd** → push a, pop; push b, pop; push c, pop; push d, pop. Possible.
   - (b) **dcba** → push a, b, c, d, then pop four times. Possible.
   - (c) **cbad** → push a, b, c, pop c; pop b; pop a; push d, pop d. Possible.
   - (d) **cabd** → push a, b, c, pop c. The stack now holds a (bottom) and b (top). The next output must be **b** (or d after pushing it), never a. So **cabd is impossible**.

   **Remember for the exam:**
   - Once an item is popped, every earlier item still on the stack must come out in **reverse** order of pushing.
   - Impossible pattern: x … a … b where a and b were both pushed before x and a was pushed before b (here c … a … b).
   - Number of valid stack permutations of n items is the Catalan number: for n = 4 it is **14** out of 4! = 24 orders.
   - Reverse order (dcba) and the original order (abcd) are always possible.

   </blockquote>
   </details>

11. **The following postfix expression with single digit operands in evaluated using a stack 8 2 3^ / 2 3 \* + 5 1\* − Note that ^ is the exponentiation operator. The top two elements of the stack after the first\* is evaluated are** *[nipu bhai mcq 108]*  
   (a) 6, 1  
   (b) 5, 7  
   (c) 3, 2  
   (d) 1, 5

   answer: a — 6, 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 6, 1.** After the first `*`, the stack holds 1 at the bottom and 6 on top.

   To **evaluate a postfix expression**, scan left to right: push every number; when an operator comes, pop two numbers, apply the operator (second-popped *op* first-popped), and push the result.

   Expression: `8 2 3 ^ / 2 3 * + 5 1 * -`

   | Token | Action | Stack (bottom → top) |
   |---|---|---|
   | 8 | push | 8 |
   | 2 | push | 8, 2 |
   | 3 | push | 8, 2, 3 |
   | ^ | 2 ^ 3 = 8 | 8, 8 |
   | / | 8 / 8 = 1 | 1 |
   | 2 | push | 1, 2 |
   | 3 | push | 1, 2, 3 |
   | * (first) | 2 * 3 = 6 | **1, 6** |
   | + | 1 + 6 = 7 | 7 |
   | 5 1 * | 5 * 1 = 5 | 7, 5 |
   | − | 7 − 5 = 2 | 2 |

   Right after the first `*`, the top is 6 and the element below it is 1 → **6, 1**. (The final value is 2.)

   **Why the other options are wrong:**
   - (b) 5, 7 — this is the stack after the **second** `*`.
   - (c) 3, 2 — these are the top two **before** the first `*` is applied.
   - (d) 1, 5 — never the top two at any step.

   **Remember for the exam:**
   - Postfix evaluation uses a stack of **operands**; time O(n).
   - Order matters for `-`, `/` and `^`: the first popped is the **right** operand.
   - Prefix is evaluated the same way but scanning from **right to left**.

   </blockquote>
   </details>

12. **What can we say about the array representation of a circular queue when it contains only one element?** *[nipu bhai mcq 108]*  
   (a) Front = Rear = Null  
   (b) Front = Rear + 1  
   (c) Front = Rear = −1  
   (d) Front = Rear ≠ Null

   answer: d — Front = Rear ≠ Null  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Front = Rear ≠ Null.** With exactly one element, front and rear both point to that same valid slot.

   A **circular queue** is a queue stored in an array where the last index wraps back to index 0. Two indices track it:
   - **front** — the position of the first (oldest) element.
   - **rear** — the position of the last (newest) element.

   Common conventions:
   - **Empty queue:** front = rear = −1 (or NULL for pointers).
   - **One element:** the only element is both first and last, so front = rear, and that value is a real index (not −1 / NULL).
   - **Full queue:** (rear + 1) % size == front.

   ![Circular queue after the first enqueue: element 14 is at index 0 and front points to it](images/data-structure-circular-queue-single-element.webp)
   *Figure: After the first enqueue, the single element sits at index 0, and front and rear both refer to it. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Front = Rear = Null — this means the queue is **empty**.
   - (b) Front = Rear + 1 — this pattern describes a **full** queue (or an empty one in some designs), never a single element.
   - (c) Front = Rear = −1 — again the **empty** state.

   **Remember for the exam:**
   - Enqueue: `rear = (rear + 1) % size`. Dequeue: `front = (front + 1) % size`.
   - After deleting the last remaining element, reset front = rear = −1.
   - Circular queues fix the wasted-space problem of a simple linear array queue.

   </blockquote>
   </details>

13. **Stack is useful for implementing** *[nipu bhai mcq 108]*  
   (a) radix sort  
   (b) breadth first search  
   (c) recursion  
   (d) None

   answer: c — recursion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) recursion.** Every function call is pushed on the **call stack** and popped when it returns, so recursion works on a stack.

   When a function calls itself, the computer must remember where to come back to and the local variables of each unfinished call. It saves this information in a block called an **activation record** (or stack frame) and pushes it on the call stack. The most recent call always finishes first, which is LIFO (Last In, First Out). That is exactly a stack.

   Example: `fact(3)` calls `fact(2)`, which calls `fact(1)`. The frames are pushed 3, 2, 1 and popped 1, 2, 3 as the answers return.

   Any recursive program can also be rewritten as a loop that uses an explicit stack.

   **Why the other options are wrong:**
   - (a) Radix sort — puts numbers into buckets digit by digit; the buckets work like **queues** (FIFO).
   - (b) Breadth First Search (BFS) — visits nodes level by level and uses a **queue**.
   - (d) None — wrong, since (c) is correct.

   **Remember for the exam:**

   | Uses a stack | Uses a queue |
   |---|---|
   | recursion / function calls | BFS |
   | DFS (Depth First Search) | CPU scheduling (Round Robin) |
   | infix → postfix, postfix evaluation | printer / I/O buffers |
   | balanced brackets, undo | radix sort buckets |

   - Too-deep recursion fills the call stack → **stack overflow**.

   </blockquote>
   </details>

14. **Reverse polish notation is often called** *[nipu bhai mcq 108]*  
   (a) postfix  
   (b) prefix  
   (c) infix  
   (d) None

   answer: a — postfix  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) postfix.** Reverse Polish Notation (RPN) writes the operator after its operands, e.g. `A B +`.

   The Polish mathematician **Jan Łukasiewicz** introduced a notation that puts the operator **before** the operands (`+ A B`). This is called **Polish notation** or **prefix**. Writing the operator **after** the operands is the reverse, so it is called **Reverse Polish Notation**, or **postfix**.

   Postfix needs no brackets and no precedence rules, because the order of the tokens already fixes the order of operations. A computer can evaluate it in one left-to-right pass with a stack.

   Example: infix `(A + B) * C` → postfix `A B + C *` → prefix `* + A B C`.

   **Why the other options are wrong:**
   - (b) prefix — that is plain **Polish** notation, not reverse.
   - (c) infix — the normal human form with the operator in the middle (`A + B`).
   - (d) None — wrong, since (a) is correct.

   **Remember for the exam:**

   | Notation | Other name | Form |
   |---|---|---|
   | Infix | — | A + B |
   | Prefix | Polish notation | + A B |
   | Postfix | Reverse Polish notation | A B + |

   - Postfix is evaluated left to right with a stack; prefix right to left.
   - RPN was used in HP calculators and in stack-based machines/bytecode.

   </blockquote>
   </details>

15. **Consider the following operations performed on a stack of size 5 : Push (a); Pop() ; Push(b); Push(c); Pop(); Push(d); Pop();Pop(); Push (e) Which of the following statements is correct?** *[nipu bhai mcq 108]*  
   (a) Underflow occurs  
   (b) Stack operations are performed smoothly  
   (c) Overflow occurs  
   (d) None of the above

   answer: b — Stack operations are performed smoothly  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Stack operations are performed smoothly.** The stack never holds more than 2 items and is never popped while empty.

   Two error cases exist for a stack:
   - **Overflow** — pushing onto a stack that is already full (here, already holding 5 items).
   - **Underflow** — popping from an empty stack.

   Trace (stack size = 5):

   | Operation | Stack (bottom → top) | Items |
   |---|---|---|
   | Push(a) | a | 1 |
   | Pop() | empty | 0 |
   | Push(b) | b | 1 |
   | Push(c) | b, c | 2 |
   | Pop() | b | 1 |
   | Push(d) | b, d | 2 |
   | Pop() | b | 1 |
   | Pop() | empty | 0 |
   | Push(e) | e | 1 |

   Every Pop() happens when at least one item is present, and the count never goes near 5. So there is no error.

   **Why the other options are wrong:**
   - (a) Underflow — no pop is done on an empty stack.
   - (c) Overflow — the maximum number of items is 2, well below 5.
   - (d) None of the above — wrong, because (b) is true.

   **Remember for the exam:**
   - Array stack: empty when `top == -1`, full when `top == size - 1`.
   - Check `isFull()` before push and `isEmpty()` before pop.
   - Number of items at any time = pushes so far − pops so far.

   </blockquote>
   </details>

16. **In an empty queue rear and front can be initialized as** *[nipu bhai mcq 110]*  
   (a) rear = front = −1  
   (b) rear = front = 1  
   (c) rear=0 front= −1  
   (d) rear = −1, front = 0

   answer: a — rear = front = −1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) rear = front = −1.** −1 is not a valid array index, so it clearly marks "no element yet". (Some books instead use front = 0, rear = −1; the standard MCQ answer is (a).)

   A **queue** stored in an array uses two indices:
   - **front** — index of the first element (the next to be removed).
   - **rear** — index of the last element (where the newest was added).

   When the queue is empty, there is no first or last element, so both are set to a value outside the array, −1. Then:
   - **First enqueue:** set front = rear = 0 and store the item at index 0.
   - **Later enqueues:** rear = rear + 1.
   - **Dequeue:** front = front + 1; if the queue becomes empty, reset front = rear = −1.

   **Why the other options are wrong:**
   - (b) rear = front = 1 — index 1 is a real slot, so it would look like the queue already holds an element there.
   - (c) rear = 0, front = −1 — rear points to a real slot while front says "nothing"; this is inconsistent.
   - (d) rear = −1, front = 0 — a convention used in some books, but not the usual answer to this question.

   **Remember for the exam:**

   | State | Condition (front = rear = −1 convention) |
   |---|---|
   | Empty | front == −1 |
   | One element | front == rear (≠ −1) |
   | Full (linear) | rear == size − 1 |
   | Full (circular) | (rear + 1) % size == front |

   - Enqueue happens at the **rear**, dequeue at the **front**.

   </blockquote>
   </details>

17. **Deque is called** *[nipu bhai mcq 110]*  
   (a) double ended queue  
   (b) single ended queue  
   (c) an operation  
   (d) None of these

   answer: a — double ended queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) double ended queue.** A deque (pronounced "deck") lets you insert and delete at **both** the front and the rear.

   A normal queue adds only at the rear and removes only from the front. A **deque** removes that limit: both ends can add and remove. So it can act like a stack (use one end) or like a queue (add at one end, remove at the other).

   ![A deque where elements can be added and removed at both the front and the rear](images/data-structure-deque.webp)
   *Figure: Insertion and deletion are allowed at both ends of a deque. Source: GeeksforGeeks.*

   Main operations: `insertFront`, `insertRear`, `deleteFront`, `deleteRear`, `getFront`, `getRear` — each takes O(1) time with a circular array or a doubly linked list.

   **Why the other options are wrong:**
   - (b) single ended queue — that describes a stack-like structure, the opposite of a deque.
   - (c) an operation — a deque is a data structure, not a single operation.
   - (d) None of these — wrong, since (a) is correct.

   **Remember for the exam:**

   | Type | Insert | Delete |
   |---|---|---|
   | Input-restricted deque | rear only | both ends |
   | Output-restricted deque | both ends | front only |
   | Simple queue | rear | front |
   | Stack | top | top |

   - Uses: sliding-window maximum, palindrome checking, undo/redo history, the A-Steal job scheduling algorithm.
   - In C++ it is `std::deque`; in Java `ArrayDeque`; in Python `collections.deque`.

   </blockquote>
   </details>

18. **A priority queue Q is used to implement a stack that stores characters. PUSH (C) is implemented INSERT (Q, C, K) where K is an appropriate integer key chosen by the implementation. POP is implemented as DELETE MIN(Q). For a sequence of operations, the keys chosen are in** *[nipu bhai mcq 110]*  
   (a) Non-increasing order  
   (b) Non-decreasing order  
   (c) Strictly increasing order  
   (d) Strictly decreasing order

   answer: d — Strictly decreasing order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Strictly decreasing order.** DELETE-MIN must always return the item pushed last, so every new push needs a key smaller than all keys already in Q.

   A **priority queue** returns items by key, not by arrival time. Here POP = DELETE-MIN, so the item with the **smallest key** leaves first. A stack must return the **most recently pushed** item first (LIFO). To make these agree:

   - The newest item must have the smallest key.
   - So each new PUSH must use a key **smaller** than every key already present.
   - Over the whole sequence, the keys therefore go down every time: **strictly decreasing**.

   Example: PUSH(x) with K = 10, PUSH(y) with K = 9, PUSH(z) with K = 8. DELETE-MIN returns z (8), then y (9), then x (10) — LIFO order, as a stack should.

   **Why the other options are wrong:**
   - (a) Non-increasing — allows **equal** keys. With a tie, DELETE-MIN may return either item, so LIFO is not guaranteed.
   - (b) Non-decreasing — newer items would have larger keys, so the **oldest** comes out first. That is a queue, not a stack.
   - (c) Strictly increasing — gives FIFO, i.e. a **queue**.

   **Remember for the exam:**

   | Want to build | With DELETE-MIN, keys must be | With DELETE-MAX, keys must be |
   |---|---|---|
   | Stack (LIFO) | strictly decreasing | strictly increasing |
   | Queue (FIFO) | strictly increasing | strictly decreasing |

   - A priority queue is usually built with a **binary heap**: insert and delete-min take O(log n).

   </blockquote>
   </details>

19. **Suppose a stack implementation supports an instruction REVERSE, which reverses the order of elements on the stack, in addition to the PUSH and POP instructions. Which one of the following statements is TRUE with respect to this modified stack?** *[nipu bhai mcq 111]*  
   (a) A queue cannot be implemented using this stack  
   (b) A queue can be implemented where ENQUEUE takes a single instruction and DEQUEUE takes a sequence of two instructions.  
   (c) A queue can be implemented where ENQUEUE takes a sequence of three instructions and DEQUEUE takes a single instruction.  
   (d) A queue can be implemented where both ENQUEUE and DEQUEUE take a single instruction each.

   answer: c — A queue can be implemented where ENQUEUE takes a sequence of three instructions and DEQUEUE takes a single instruction.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ENQUEUE takes three instructions and DEQUEUE takes one.** ENQUEUE = REVERSE, PUSH, REVERSE; DEQUEUE = POP. (GATE CSE 2014.)

   A **queue** needs the oldest item to leave first (FIFO). A stack only lets us reach the top. The trick is to keep the **oldest item on top** at all times.

   - **ENQUEUE(x):**
     - REVERSE → the newest item moves to the top, the oldest to the bottom.
     - PUSH(x) → x goes on top, next to the other new items.
     - REVERSE → order flips back: the oldest is on top again, and x is now at the **bottom**.
   - **DEQUEUE:** the oldest item is on top, so one **POP** removes it.

   Example: enqueue 1, 2, 3. The stack (bottom → top) becomes 3, 2, 1. POP gives 1, then 2, then 3 — FIFO.

   **Why the other options are wrong:**
   - (a) A queue *can* be built, as shown above.
   - (b) If ENQUEUE is a single PUSH, the newest is on top. DEQUEUE then needs REVERSE, POP, REVERSE — **three** instructions, not two.
   - (d) One instruction each is impossible: a single PUSH puts the newest on top, and a single POP removes the newest — that is LIFO, not FIFO.

   **Remember for the exam:**
   - The mirror design also works: ENQUEUE = PUSH (1 instruction), DEQUEUE = REVERSE, POP, REVERSE (3 instructions).
   - Without REVERSE, a queue needs **two stacks**; amortized cost of each operation is O(1).
   - A stack can be built from two queues too (push or pop becomes O(n)).

   </blockquote>
   </details>

20. **The result evaluating the postfix expression 10 5 + 60 6/\* 8 – is** *[nipu bhai mcq 111]*  
   (a) 284  
   (b) 213  
   (c) 142  
   (d) 71

   answer: c — 142  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 142.** Evaluate left to right with a stack: (10 + 5) × (60 / 6) − 8 = 15 × 10 − 8 = 142.

   To evaluate **postfix**, push each number. When an operator appears, pop two numbers, apply the operator (second-popped op first-popped), and push the result.

   Expression: `10 5 + 60 6 / * 8 -`

   | Token | Action | Stack (bottom → top) |
   |---|---|---|
   | 10 | push | 10 |
   | 5 | push | 10, 5 |
   | + | 10 + 5 = 15 | 15 |
   | 60 | push | 15, 60 |
   | 6 | push | 15, 60, 6 |
   | / | 60 / 6 = 10 | 15, 10 |
   | * | 15 × 10 = 150 | 150 |
   | 8 | push | 150, 8 |
   | − | 150 − 8 = 142 | **142** |

   **Why the other options are wrong:**
   - (a) 284 = 2 × 142, (b) 213 = 1.5 × 142, (d) 71 = 142 / 2 — none of them matches any correct step.

   **Remember for the exam:**
   - The infix form here is `(10 + 5) * (60 / 6) - 8`.
   - For `-` and `/`, the **first** number popped is the **right** operand: `a b -` means a − b.
   - At the end, exactly one value must remain on the stack; otherwise the expression is invalid.

   </blockquote>
   </details>

21. **The initial configuration of a queue is a, b, c, d, ('a' is in the front end). To get the configuration d. c. b. a. one needs a minimum of** *[nipu bhai mcq 111]*  
   (a) 2 deletions and 3 additions.  
   (b) 3 deletions and 2 additions  
   (c) 3 deletions and 3 additions  
   (d) 3 deletions and 4 additions

   answer: c — 3 deletions and 3 additions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3 deletions and 3 additions.** Delete a, b, c (leaving d), then add them back in the order c, b, a.

   A **queue** deletes only from the **front** and adds only at the **rear** (FIFO, First In First Out).

   Start: front → `a, b, c, d` ← rear

   Step 1: Delete a, b, c (3 deletions) and keep them aside in a temporary store such as a stack. The queue now holds only `d`.
   Step 2: Add c, then b, then a at the rear (3 additions). Popping the stack gives exactly c, b, a.

   Result: front → `d, c, b, a` ← rear.

   Why not fewer? d is already in place, so it never needs to move. But a, b and c are all in the wrong positions, and the only way to move an item in a queue is to delete it from the front and add it at the rear. So each of the three needs one deletion and one addition.

   **Why the other options are wrong:**
   - (a) 2 deletions and 3 additions — you cannot add back more items than you removed.
   - (b) 3 deletions and 2 additions — one item would be lost; the queue would have only 3 elements.
   - (d) 3 deletions and 4 additions — one extra addition would make 5 elements.

   **Remember for the exam:**
   - To reverse a whole queue: dequeue everything onto a **stack**, then pop everything back into the queue — O(n).
   - With only queue rotations (delete then add the same item), the cyclic order never changes, so a full reversal needs extra storage.
   - Number of additions always equals number of deletions if the queue keeps its size.

   </blockquote>
   </details>

22. **If the sequence of operations: push(1), push(2). pop. push(1), push (2), pop, pop, pop, push (2). pop, are performed on a stack, the sequence of popped out values are** *[nipu bhai mcq 111]*  
   (a) 2, 2, 1, 1, 2  
   (b) 2, 2, 1, 2, 2  
   (c) 2, 1, 2, 2, 1  
   (d) 2, 1, 2, 2, 2

   answer: a — 2, 2, 1, 1, 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2, 2, 1, 1, 2.** Each pop removes the most recently pushed value (LIFO).

   Trace the stack (bottom → top):

   | Operation | Stack after it | Popped |
   |---|---|---|
   | push(1) | 1 | |
   | push(2) | 1, 2 | |
   | pop | 1 | **2** |
   | push(1) | 1, 1 | |
   | push(2) | 1, 1, 2 | |
   | pop | 1, 1 | **2** |
   | pop | 1 | **1** |
   | pop | empty | **1** |
   | push(2) | 2 | |
   | pop | empty | **2** |

   Popped values: **2, 2, 1, 1, 2**.

   **Why the other options are wrong:**
   - (b) 2, 2, 1, 2, 2 — the fourth pop removes the last 1, before 2 is pushed again.
   - (c) 2, 1, 2, 2, 1 — the second pop comes right after push(2), so it must be 2.
   - (d) 2, 1, 2, 2, 2 — same mistake in the second pop.

   **Remember for the exam:**
   - Stack = LIFO (Last In, First Out); push and pop are O(1).
   - Pop on an empty stack = **underflow**; push on a full stack = **overflow**.
   - Always write the stack after every step; these questions are pure bookkeeping.

   </blockquote>
   </details>

23. **The postfix equivalent of the prefix \* + ab – c d is** *[nipu bhai mcq 125]*  
   (a) ab + cd – \*  
   (b) ab cd + – \*  
   (c) ab + cd \* –  
   (d) ab + – cd \*

   answer: a — ab + cd – \*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ab + cd – \*.** The prefix `* + a b - c d` means (a + b) * (c − d), and its postfix is `ab+cd-*`.

   **Prefix** puts the operator before its two operands; **postfix** puts it after. To convert, read the prefix expression and group each operator with the next two complete operands:

   - `+ a b` → a + b → postfix `ab+`
   - `- c d` → c − d → postfix `cd-`
   - `* (+ a b) (- c d)` → (a + b) * (c − d) → postfix `ab+ cd- *`

   Result: **ab+cd−\***.

   A stack method also works: scan the prefix from **right to left**; push operands; on an operator, pop two strings X (top) and Y, and push `X Y op`.
   - d, c pushed → `-` gives `cd-`
   - b, a pushed → `+` gives `ab+`
   - `*` pops `ab+` and `cd-` → `ab+cd-*`

   **Why the other options are wrong:**
   - (b) `abcd+-*` means a * (b − (c + d)) — a different expression.
   - (c) `ab+cd*-` means (a + b) − (c * d) — operators swapped.
   - (d) `ab+-cd*` is not valid postfix: `-` has only one operand ready.

   **Remember for the exam:**
   - Operands keep the same order (a, b, c, d) in infix, prefix and postfix; only operators move.
   - Prefix → postfix: scan right to left with a stack. Postfix → prefix: scan left to right.
   - Infix of this expression: (a + b) * (c − d).

   </blockquote>
   </details>

24. **Stacks cannot be used to** *[nipu bhai mcq 125]*  
   (a) Evaluate an arithmetic expression in postfix form.  
   (b) Implement recursion.  
   (c) Convert a given arithmetic expression in infix form to its equivalent postfix form.  
   (d) Allocate resources (like CPU) by the operating system.

   answer: d — Allocate resources (like CPU) by the operating system.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Allocate resources (like CPU) by the operating system.** CPU and other resource allocation is done with **queues**, not stacks.

   An operating system keeps processes that are waiting for the CPU in a **ready queue**. Processes are served in an order such as FIFO (First In, First Out), Round Robin or by priority. A stack serves the **newest** request first (LIFO), which would let new processes keep pushing old ones aside and cause unfair waiting (starvation). So queues are used for resource allocation.

   The other three tasks are classic stack uses:
   - (a) **Postfix evaluation** — push operands; on an operator, pop two, compute, push the result.
   - (b) **Recursion** — each call's local data (its stack frame) is pushed on the call stack and popped on return.
   - (c) **Infix → postfix conversion** — operators wait on a stack until their precedence allows output.

   So "stacks cannot be used to" fits only (d).

   **Remember for the exam:**

   | Stack (LIFO) uses | Queue (FIFO) uses |
   |---|---|
   | recursion, function calls | CPU scheduling, ready queue |
   | expression evaluation / conversion | printer spooling, disk I/O requests |
   | balanced brackets | BFS (Breadth First Search) |
   | DFS, undo, browser back | keyboard buffer, network packets |

   </blockquote>
   </details>

25. **The postfix expression for the infix expression: A + B\* (C + D)/F+ D\*E is:** *[nipu bhai mcq 125]*  
   (a) AB + CD + \*F/D + E\*  
   (b) ABCD + \*F/ + DE\* +  
   (c) A\*B + CD? F\* DE ++  
   (d) F\*DE ++

   answer: b — ABCD + \*F/ + DE\* +  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ABCD + \*F/ + DE\* +.** Handle the bracket, then `*` and `/` left to right, then the two `+` left to right.

   Infix: `A + B * (C + D) / F + D * E`

   Step 1: Bracket first: `C + D` → `CD+`.
   Step 2: `*` and `/` have the same precedence and are left-associative: `(B * (C+D)) / F` → `BCD+*` then `F/` → `BCD+*F/`.
   Step 3: `D * E` → `DE*`.
   Step 4: The two `+` signs, left to right: `(A + BCD+*F/) + DE*` → `ABCD+*F/+` then `DE*+`.

   Result: **A B C D + \* F / + D E \* +**.

   Using the operator stack (operands go straight to the output):

   | Read | Output so far | Stack |
   |---|---|---|
   | A | A | |
   | + | A | + |
   | B | AB | + |
   | * | AB | + * |
   | ( C + D ) | ABCD+ | + * |
   | / | ABCD+* | + / |
   | F | ABCD+*F | + / |
   | + | ABCD+*F/+ | + |
   | D * E | ABCD+*F/+DE | + * |
   | end | ABCD+*F/+DE*+ | |

   **Why the other options are wrong:**
   - (a) adds A and B first, ignoring that `*` and `/` bind tighter than `+`.
   - (c) has operators between operands (and a stray `?`), so it is not valid postfix.
   - (d) `F*DE++` drops A, B, C and D completely.

   **Remember for the exam:**
   - Precedence: `^` (right-associative) > `*` `/` > `+` `-` (left-associative).
   - On equal precedence with a left-associative operator, pop the stack first, then push.
   - Operands never change their order in the conversion.

   </blockquote>
   </details>

26. **Stack is useful for implementing** *[nipu bhai mcq 125]*  
   (a) Recursion  
   (b) Breadth first search  
   (c) Depth first search  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (c).** Recursion and Depth First Search (DFS) both depend on a stack, because both must "go deep first and come back later".

   A **stack** is a linear data structure that follows **LIFO** (Last In, First Out): the item added last is removed first. When a function calls itself (**recursion**), the system pushes a *stack frame* (the function's local variables and return address) onto the **call stack**. When the call finishes, its frame is popped and control returns to the caller. **DFS** explores one path of a graph as far as it can, then *backtracks*. It remembers the vertices still to visit on a stack — either an explicit stack, or the call stack when DFS is written recursively.

   - **(a) Recursion** — correct, but not complete alone.
   - **(b) Breadth first search** — wrong. BFS visits level by level, so it uses a **queue** (FIFO), not a stack.
   - **(c) Depth first search** — correct, but not complete alone.

   **Remember for the exam**

   | Task | Data structure used |
   |---|---|
   | Recursion / function calls | Stack (call stack) |
   | DFS of a graph or tree | Stack |
   | BFS / level-order traversal | Queue |
   | Infix to postfix, postfix evaluation | Stack |
   | Balanced parentheses check | Stack |
   | CPU scheduling, printer spooling | Queue |
   | Undo in an editor, browser Back button | Stack |

   </blockquote>
   </details>

27. **Which of the following is useful in implementing quick sort?** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Stack.** Quick sort is a divide-and-conquer algorithm, and its pending sub-arrays are kept on a stack.

   Quick sort picks a **pivot**, puts smaller elements on its left and larger ones on its right (**partition**), and then sorts the left part and the right part separately. In the normal recursive version, these pending jobs live on the **call stack**. In the **iterative** (non-recursive) version, the programmer creates an auxiliary stack and pushes the start and end index (`l`, `h`) of each sub-array that still needs sorting. The loop pops a pair, partitions it, and pushes the new left and right pairs. This continues until the stack is empty.

   - **(b) Set** — wrong. A set only stores unique values; it has no order of "pending work".
   - **(c) List** — wrong. A plain list gives no LIFO control over which part to sort next.
   - **(d) Queue** — wrong. Queues are typical for BFS and scheduling, not for the standard quick sort.

   **Remember for the exam**

   - Any recursive algorithm can be made iterative with an explicit **stack**.
   - Quick sort: average $O(n \log n)$, worst $O(n^2)$ (bad pivot, e.g. already sorted input with first/last element as pivot).
   - Quick sort is **in-place** and **not stable**; merge sort is stable but needs $O(n)$ extra space.
   - Recursion depth of quick sort: $O(\log n)$ on average, $O(n)$ in the worst case.

   </blockquote>
   </details>

28. **The following sequence of operations is performed on a stack, PUSH(10), PUSH (20), POP, PUSH (10), PUSH (20), POP, POP, POP, PUSH(20), POP The sequence of values popped out is** *[nipu bhai mcq 126]*  
   (a) 10, 10, 20, 10, 20  
   (b) 20, 20, 10, 10, 20  
   (c) 10, 20, 20, 10, 20  
   (d) 20, 20, 10, 20, 10

   answer: b — 20, 20, 10, 10, 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 20, 20, 10, 10, 20.** A POP always removes the value currently at the top of the stack.

   Simulate the stack step by step (the top is on the right):

   | Operation | Stack after it | Popped |
   |---|---|---|
   | PUSH(10) | 10 | |
   | PUSH(20) | 10, 20 | |
   | POP | 10 | **20** |
   | PUSH(10) | 10, 10 | |
   | PUSH(20) | 10, 10, 20 | |
   | POP | 10, 10 | **20** |
   | POP | 10 | **10** |
   | POP | empty | **10** |
   | PUSH(20) | 20 | |
   | POP | empty | **20** |

   So the popped sequence is 20, 20, 10, 10, 20.

   - **(a) 10, 10, 20, 10, 20** — wrong. The first POP cannot give 10, because 20 is on top.
   - **(c) 10, 20, 20, 10, 20** — wrong for the same reason.
   - **(d) 20, 20, 10, 20, 10** — wrong. The fourth POP happens when only 10s are left in the stack.

   **Remember for the exam**

   - Stack = **LIFO**. PUSH adds at the top, POP removes from the top, PEEK/TOP reads the top without removing it.
   - POP on an empty stack = **underflow**; PUSH on a full stack = **overflow**.
   - All stack operations (push, pop, peek, isEmpty) take $O(1)$ time.
   - For such questions, always draw the stack after every operation — it avoids silly mistakes.

   </blockquote>
   </details>

29. **The post fix form A + (B\* C) is** *[nipu bhai mcq 126]*  
   (a) ABC + \*  
   (b) AB + C\*  
   (c) AB\* C +  
   (d) AB\* C+

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options. The postfix form of A + (B * C) is `ABC*+`.**

   In **postfix** (Reverse Polish) notation, an operator is written *after* its two operands. To convert by hand, first convert the part that is evaluated first, then work outward:

   - The brackets make B * C happen first → `BC*`.
   - Then A is added to that result → A + (BC*) → `ABC*+`.

   So the answer is `A B C * +`. The brackets here change nothing, because `*` already has higher precedence than `+`; A + B * C also gives `ABC*+`.

   - **(a) ABC+\*** — wrong. This means A * (B + C): the + is applied to B and C first.
   - **(b) AB+C\*** — wrong. This is (A + B) * C.
   - **(c) AB\*C+** and **(d) AB\*C+** — wrong (they are the same string). This is (A * B) + C.

   **Remember for the exam**

   | Infix | Postfix | Prefix |
   |---|---|---|
   | A + B * C | ABC*+ | +A*BC |
   | (A + B) * C | AB+C* | *+ABC |
   | A * B + C | AB*C+ | +*ABC |
   | A * (B + C) | ABC+* | *A+BC |

   - The order of the operands never changes between infix, postfix and prefix; only the operators move.
   - Postfix and prefix need no brackets and no precedence rules.
   - Infix → postfix conversion uses a **stack of operators**.

   </blockquote>
   </details>

30. **The post fix form of (A + B) \* C is** *[nipu bhai mcq 126]*  
   (a) AB + C\*  
   (b) ABC\* +  
   (c) ABC\* C+  
   (d) ABC + \*

   answer: a — AB + C\*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) AB+C\*.** The bracket makes A + B happen first, and its result is then multiplied by C.

   **Postfix** notation writes each operator right after its two operands. Convert from the innermost part outward:

   - (A + B) → `AB+`
   - (A + B) * C → `AB+`, then `C`, then `*` → `AB+C*`

   You can check it by evaluating with a stack: push A, push B, `+` pops both and pushes A+B, push C, `*` pops both and pushes (A+B)*C. That is exactly the original expression.

   - **(b) ABC\*+** — wrong. This is A + B * C (no brackets).
   - **(c) ABC\*C+** — wrong. It uses C twice, so it is not a valid conversion.
   - **(d) ABC+\*** — wrong. This is A * (B + C).

   **Remember for the exam**

   - Precedence (high → low): `^` or `$` (power, right to left), then `*` `/` `%` (left to right), then `+` `-` (left to right).
   - Brackets override precedence: whatever is inside is converted first.
   - (A + B) * C → postfix `AB+C*`, prefix `*+ABC`.
   - Postfix is evaluated with a stack of **operands**; infix → postfix conversion uses a stack of **operators**.

   </blockquote>
   </details>

31. **The post fix form of A$ B * C – D + E/F/ (G + H) is** *[nipu bhai mcq 126]*  
   (a) AB $ C * D – EF/GH +/+  
   (b) AB$ C – D + EF/GH +  
   (c) AB $ C+ D – EF/GH –/+  
   (d) AB $ C – D* EF/GH++

   answer: a — AB $ C * D – EF/GH +/+  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) AB$C\*D–EF/GH+/+.** Here `$` means exponent (power), which has the highest precedence.

   Work it out step by step, using normal precedence: `$` first, then `*` and `/` (left to right), then `+` and `-` (left to right). So the expression is read as ((A $ B) * C − D) + ((E / F) / (G + H)).

   ```text
   Step 1: A $ B                  -> AB$
   Step 2: (A$B) * C              -> AB$C*
   Step 3: (A$B*C) - D            -> AB$C*D-
   Step 4: E / F                  -> EF/
   Step 5: G + H (bracket)        -> GH+
   Step 6: (E/F) / (G+H)          -> EF/GH+/
   Step 7: left part + right part -> AB$C*D-EF/GH+/+
   ```

   So the full postfix is `AB$C*D-EF/GH+/+`, which is option (a).

   - **(b) AB$C–D+EF/GH+** — wrong. The `*` is missing and there are too few operators.
   - **(c) AB$C+D–EF/GH–/+** — wrong. It uses `+` where `*` should be and `-` where `+` should be.
   - **(d) AB$C–D\*EF/GH++** — wrong. The operators are in the wrong places, so it means a different expression.

   **Remember for the exam**

   - A valid postfix string with n operands has exactly n − 1 binary operators. Count them to reject wrong options fast.
   - `$` or `^` (power) is right-associative: A $ B $ C = A $ (B $ C) → `ABC$$`.
   - `*`, `/`, `+`, `-` are left-associative: A / B / C = (A / B) / C → `AB/C/`.

   </blockquote>
   </details>

32. **The postfix form of A – B/(C*D$E) is** *[nipu bhai mcq 126], [nipu bhai mcq clouditorg exam]*  
   (a) ABCDE$*/–  
   (b) AB/C*DE$  
   (c) ABCDE$ –/*  
   (d) ABCDE/–*$

   answer: a — ABCDE$*/–  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ABCDE$\*/–.** Inside the bracket the power `$` is done first, then `*`, then `/`, and the subtraction is done last.

   Fully bracket the expression first: A − (B / (C * (D $ E))). Then convert from the inside out:

   ```text
   D $ E                 -> DE$
   C * (D$E)             -> CDE$*
   B / (C*D$E)           -> BCDE$*/
   A - (B/(C*D$E))       -> ABCDE$*/-
   ```

   So the postfix form is `ABCDE$*/-`. The operands A, B, C, D, E keep their original order, and the operators appear in the order they are evaluated.

   - **(b) AB/C\*DE$** — wrong. It has only three operators for five operands, and the `-` is missing.
   - **(c) ABCDE$–/\*** — wrong. It does the subtraction before the division and multiplication.
   - **(d) ABCDE/–\*$** — wrong. The `$` must be applied first (right after D and E), not last.

   **Remember for the exam**

   | Form of A − B/(C*D$E) | Result |
   |---|---|
   | Postfix | ABCDE$*/− |
   | Prefix | −A/B*C$DE |

   - Postfix: operator **after** its operands. Prefix: operator **before** its operands.
   - In postfix, the operator evaluated first appears first; in prefix, the operator evaluated **last** (the main operator) appears first.

   </blockquote>
   </details>

33. **The prefix form of A – B/(C*D$ E) is** *[nipu bhai mcq 126]*  
   (a) –/\* AB(C – D)  
   (b) – ABCD* DE$  
   (c) – A/B C$DE  
   (d) –A/BC* $DE

   answer: c — – A/B C$DE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) – A/B C$DE**, which is the prefix form `-A/B*C$DE` with the `*` lost in printing.

   In **prefix** (Polish) notation, each operator is written *before* its two operands. Fully bracket the expression first: A − (B / (C * (D $ E))). Then convert from the inside out:

   ```text
   D $ E                 -> $DE
   C * (D$E)             -> *C$DE
   B / (C*D$E)           -> /B*C$DE
   A - (B/(C*D$E))       -> -A/B*C$DE
   ```

   The main operator (the one done last, `-`) comes first. A machine method from GeeksforGeeks: reverse the infix string (swapping `(` and `)`), convert it to postfix, then reverse the result.

   ![Flow showing infix to prefix conversion: reverse the infix expression, convert it to postfix, then reverse the postfix to get the prefix](images/data-structure-infix-to-prefix-conversion.png)
   *Figure: Infix to prefix by the reverse–postfix–reverse method. Source: GeeksforGeeks.*

   - **(a) –/\*AB(C–D)** — wrong. It has brackets and a `-` that is not in the expression.
   - **(b) –ABCD\*DE$** — wrong. D appears twice; operators are misplaced.
   - **(d) –A/BC\*$DE** — wrong. `/BC*...` would mean B / C, but B must be divided by the whole product C * (D $ E).

   **Remember for the exam**

   | Infix | Prefix | Postfix |
   |---|---|---|
   | A − B/(C*D$E) | −A/B*C$DE | ABCDE$*/− |
   | (A + B) * (C − D) | *+AB−CD | AB+CD−* |
   | A + B * C | +A*BC | ABC*+ |

   - Prefix is evaluated by scanning **right to left** with an operand stack; postfix is scanned **left to right**.

   </blockquote>
   </details>

34. **The prefix of (A + B)** *[nipu bhai mcq 126]*  
   (a) + – AB (C – D)  
   (b) A – BCDE $*/–  
   (c) \*+ AB – CD  
   (d) \*AB + CD

   answer: c — \*+ AB – CD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) \*+AB–CD.** The question is cut off in print; from the options, the full expression is (A + B) * (C − D), and its prefix form is `*+AB-CD`.

   In **prefix** notation the operator comes before its operands. Convert each bracket, then the main operator:

   - (A + B) → `+AB`
   - (C − D) → `-CD`
   - (A + B) * (C − D) → `*` + `+AB` + `-CD` → `*+AB-CD`

   The main operator `*` is evaluated last, so in prefix it is written first.

   - **(a) + – AB (C – D)** — wrong. Prefix never needs brackets, and the operators are wrong.
   - **(b) A – BCDE $\*/–** — wrong. It contains E and `$`, which belong to a different expression.
   - **(d) \*AB + CD** — wrong. `*AB` means A * B and `+CD` means C + D, so the operators are attached to the wrong operands.

   **Remember for the exam**

   | Infix | Prefix | Postfix |
   |---|---|---|
   | (A + B) * (C − D) | *+AB−CD | AB+CD−* |
   | (A + B) * C | *+ABC | AB+C* |
   | A + B * C | +A*BC | ABC*+ |

   - Quick check: in prefix, the **first** symbol is always the operator evaluated **last**.
   - Postfix of the same expression: `AB+CD-*` (the main operator is the last symbol).

   </blockquote>
   </details>

35. **What is the post fix form of the following prefix – A/B* C$DE** *[nipu bhai mcq 126]*  
   (a) ABCDE $*/–  
   (b) ABC + \* –  
   (c) ABC\* ED\*/  
   (d) AB + \* CD –

   answer: a — ABCDE $*/–  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ABCDE$\*/–.** The prefix `-A/B*C$DE` means A − (B / (C * (D $ E))), and that expression in postfix is `ABCDE$*/-`.

   To convert **prefix → postfix**, scan the prefix string from **right to left** with a stack of strings:

   - If the symbol is an operand, push it.
   - If it is an operator, pop two strings `op1` (top) and `op2`, and push `op1 op2 operator`.

   ```text
   Read E  -> push E                      stack: E
   Read D  -> push D                      stack: E, D
   Read $  -> pop D, E, push DE$          stack: DE$
   Read C  -> push C                      stack: DE$, C
   Read *  -> pop C, DE$, push CDE$*      stack: CDE$*
   Read B  -> push B                      stack: CDE$*, B
   Read /  -> pop B, CDE$*, push BCDE$*/  stack: BCDE$*/
   Read A  -> push A                      stack: BCDE$*/, A
   Read -  -> pop A, BCDE$*/, push ABCDE$*/-
   ```

   The final string is `ABCDE$*/-`.

   - **(b) ABC+\*–** — wrong. Only three operands; D and E are missing.
   - **(c) ABC\*ED\*/** — wrong. E and D are swapped and `$` is missing.
   - **(d) AB+\*CD–** — wrong. The operators are not even in the original expression.

   **Remember for the exam**

   - Prefix → postfix: scan **right to left**, result = `op1 op2 operator`.
   - Postfix → prefix: scan **left to right**, result = `operator op1 op2`.
   - Converting between forms never changes the order of the operands (A B C D E stay in order).

   </blockquote>
   </details>

36. **Deque is called** *[nipu bhai mcq 127]*  
   (a) Double ended queue  
   (b) Single ended queue  
   (c) An operation  
   (d) None of the above.

   answer: a — Double ended queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Double ended queue.** A *deque* (pronounced "deck") lets you insert and delete at **both** ends — front and rear.

   A normal **queue** follows FIFO (First In, First Out): you insert at the rear and delete from the front only. A **deque** is a general version of the queue. It supports four main operations: `insertFront`, `insertRear`, `deleteFront` and `deleteRear`, each in $O(1)$ time. Because of this, a deque can behave like a stack (use only one end) or like a queue (insert at one end, delete at the other).

   ![A deque drawn as a row of boxes with arrows showing that elements can be added and removed at both the front and the rear](images/data-structure-deque.webp)
   *Figure: Deque — insertion and deletion at both ends. Source: GeeksforGeeks.*

   - **(b) Single ended queue** — wrong. There is no such standard structure; a deque has two open ends.
   - **(c) An operation** — wrong. A deque is a data structure, not an operation.
   - **(d) None of the above** — wrong, because (a) is correct.

   **Remember for the exam**

   | Type | Insert | Delete |
   |---|---|---|
   | Simple queue | Rear | Front |
   | Circular queue | Rear (wraps around) | Front (wraps around) |
   | Input-restricted deque | One end only | Both ends |
   | Output-restricted deque | Both ends | One end only |
   | Priority queue | Any order | Highest (or lowest) priority first |

   - C++ has `std::deque`; Java has `ArrayDeque`; Python has `collections.deque`.
   - Sliding-window maximum problems are solved with a deque.

   </blockquote>
   </details>

37. **The correct pop function is** *[nipu bhai mcq 127]*  
   (a) S → arr [(S → top) – –];  
   (b) S → arr (S → top)]:  
   (c) S → arr [S → top]:  
   (d) None of the above

   answer: a — S → arr [(S → top) – –];  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) `S->arr[(S->top)--];`** Pop must return the top element **and** move `top` down by one; only option (a) does both.

   In an array stack, `S` is a pointer to a structure that holds the array `arr` and an index `top` (the position of the top element). The **post-decrement** `(S->top)--` first gives the current value of `top` to the array index, and only then subtracts 1. So the expression reads the top element and removes it in one step:

   ```c
   int pop(struct Stack *S) {
       if (S->top == -1) {          /* stack is empty: underflow */
           printf("Underflow\n");
           return -1;
       }
       return S->arr[(S->top)--];   /* read arr[top], then top = top - 1 */
   }
   ```

   - **(b) `S->arr(S->top)]`** — wrong. Bad syntax (round bracket instead of square), and `top` is never decreased.
   - **(c) `S->arr[S->top]`** — wrong. It only *peeks* at the top; the element is not removed because `top` does not change.
   - **(d) None of the above** — wrong, because (a) is correct.

   **Remember for the exam**

   - Push: `S->arr[++(S->top)] = x;` — **pre**-increment, so `top` moves up first, then the value is stored.
   - Pop: `return S->arr[(S->top)--];` — **post**-decrement, read first, then move down.
   - Empty stack: `top == -1`. Full stack: `top == MAX - 1`.
   - Peek: `return S->arr[S->top];` (no change to `top`).

   </blockquote>
   </details>

38. **In an empty queue, rear and front can be initialized as** *[nipu bhai mcq 127]*  
   (a) rear = front = –1  
   (b) rear = front = 1  
   (c) rear = 0, front = –1  
   (d) rear = –1, front = 0

   answer: a — rear = front = –1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) rear = front = –1.** The usual textbook convention marks an empty array queue by setting both indexes to −1, a value that is not a valid array position.

   In an array **queue**, `front` is the index of the first element and `rear` is the index of the last element. When the queue has no elements, neither index points to real data, so both are set to −1. The code then works like this:

   - **isEmpty:** `front == -1` (some versions also treat `front > rear` as empty).
   - **Enqueue:** if the queue is empty, set `front = 0`; then `rear = rear + 1` and store the item at `arr[rear]`.
   - **Dequeue:** read `arr[front]`; if `front == rear` (it was the only item), reset both to −1, else `front = front + 1`.

   A few books use other starting values (for example `front = 0, rear = -1`), but the standard answer to this MCQ is −1 for both.

   - **(b) rear = front = 1** — wrong. Index 1 is a valid position, so it would look like the queue holds data.
   - **(c) rear = 0, front = –1** — wrong. `rear = 0` would claim there is a last element at index 0.
   - **(d) rear = –1, front = 0** — a variant some books use, but not the standard convention this question expects.

   **Remember for the exam**

   - Empty queue: `front = rear = -1`. Full linear queue: `rear == MAX - 1`.
   - Only one element: `front == rear` (and not −1).
   - A linear array queue wastes the space before `front`; a **circular queue** fixes this with `rear = (rear + 1) % MAX`.
   - Circular queue full: `(rear + 1) % MAX == front`.

   </blockquote>
   </details>

39. **A stack follows which principle?** *[nipu bhai mcq clouditorg exam]*  
   (a) LIFO  
   (b) FIFO  
   (c) Random access  
   (d) Priority order

   answer: a — LIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) LIFO.** A stack follows *Last In, First Out*: the element pushed last is the first one popped.

   A **stack** is a linear data structure where insertion (**push**) and deletion (**pop**) happen at the same end, called the **top**. Think of a pile of plates: you put a new plate on top and you also take the top plate first. So if you push A, B, C in that order, the first pop returns C.

   ![Stack diagram: push places C on top of B and A, and pop removes C from the top](images/data-structure-stack-push-pop-lifo.webp)
   *Figure: Push and pop both happen at the top of a stack. Source: GeeksforGeeks.*

   - **(b) FIFO** — wrong. First In, First Out is the rule of a **queue**.
   - **(c) Random access** — wrong. That is a property of arrays (any index in $O(1)$); a stack only lets you reach the top.
   - **(d) Priority order** — wrong. That describes a **priority queue**, which removes the highest-priority item.

   **Remember for the exam**

   | Structure | Principle | Insert | Delete |
   |---|---|---|---|
   | Stack | LIFO (= FILO) | Top | Top |
   | Queue | FIFO (= LILO) | Rear | Front |
   | Deque | Both ends | Front/Rear | Front/Rear |
   | Priority queue | By priority | Anywhere | Highest priority |

   - Stack operations: push, pop, peek/top, isEmpty, isFull — all $O(1)$.
   - Pop on empty stack → **underflow**; push on full stack → **overflow**.

   </blockquote>
   </details>

40. **The value of the postfix expression 2 3 + 4 \* is** *[nipu bhai mcq clouditorg exam]*  
   (a) 14  
   (b) 24  
   (c) 9  
   (d) 20

   answer: d — 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 20.** The postfix `2 3 + 4 *` means (2 + 3) * 4 = 20.

   To evaluate **postfix**, scan left to right with a stack. Push every number. When you meet an operator, pop the top two numbers (the first popped is the **right** operand), apply the operator, and push the result back.

   | Read | Action | Stack |
   |---|---|---|
   | 2 | push | 2 |
   | 3 | push | 2, 3 |
   | + | pop 3 and 2, push 2 + 3 | 5 |
   | 4 | push | 5, 4 |
   | * | pop 4 and 5, push 5 * 4 | 20 |

   The single value left on the stack, 20, is the answer.

   - **(a) 14** — wrong. That is 2 + 3 * 4, ignoring the postfix order.
   - **(b) 24** — wrong. That is 2 * 3 * 4.
   - **(c) 9** — wrong. That is 2 + 3 + 4.

   **Remember for the exam**

   - Postfix evaluation: scan **left to right**, operand stack, time $O(n)$.
   - For `-` and `/` the order matters: pop `b` first, then `a`, and compute `a - b` or `a / b`.
   - At the end, exactly one value must be left on the stack; otherwise the expression is invalid.
   - Prefix evaluation is the same idea but scans **right to left**, and the first popped is the **left** operand.

   </blockquote>
   </details>

41. **A circular queue uses an array of size 8. The front is at index 6 and the rear (last element) is at index 1. How many elements are in the queue?** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 3  
   (c) 6  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4.** The elements sit at indexes 6, 7, 0 and 1, because the circular queue wraps from the last index back to 0.

   A **circular queue** treats the array as a ring: after the last index (here 7) comes index 0 again. Moving forward is done with `index = (index + 1) % size`. Here `front = 6` is the first element and `rear = 1` is the last element, so the occupied slots are:

   ```text
   index:  0   1   2   3   4   5   6   7
           X   X   .   .   .   .   X   X
               ^rear               ^front
   ```

   Count with the formula used when `rear` is the index of the last element:

   $count = (rear - front + size) \bmod size + 1 = (1 - 6 + 8) \bmod 8 + 1 = 3 + 1 = 4$

   - **(a) 5** — wrong. That counts one slot too many.
   - **(b) 3** — wrong. That forgets the "+1" (it counts the gaps, not the elements).
   - **(c) 6** — wrong. That is the front index, not a count; only the four slots 6, 7, 0 and 1 are filled.

   **Remember for the exam**

   - Next position: `rear = (rear + 1) % size`, `front = (front + 1) % size`.
   - Full (one-slot-empty method): `(rear + 1) % size == front`; such a queue holds at most `size - 1` items.
   - Empty: `front == -1` (or a separate `count == 0`).
   - Circular queue fixes the wasted space of a simple array queue.

   </blockquote>
   </details>

42. **The value of the postfix expression 5 6 2 + \* 12 4 / - is** *[nipu bhai mcq clouditorg exam]*  
   (a) 42  
   (b) 40  
   (c) 27  
   (d) 37

   answer: d — 37  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 37.** The postfix `5 6 2 + * 12 4 / -` means 5 * (6 + 2) − 12 / 4 = 40 − 3 = 37.

   Evaluate **postfix** left to right with a stack. Push numbers; on an operator, pop two values (first popped = right operand), compute, push the result.

   | Read | Action | Stack |
   |---|---|---|
   | 5 | push | 5 |
   | 6 | push | 5, 6 |
   | 2 | push | 5, 6, 2 |
   | + | 6 + 2 = 8 | 5, 8 |
   | * | 5 * 8 = 40 | 40 |
   | 12 | push | 40, 12 |
   | 4 | push | 40, 12, 4 |
   | / | 12 / 4 = 3 | 40, 3 |
   | - | 40 − 3 = 37 | 37 |

   - **(a) 42** — wrong. That is 5 * 8 + 2 or a mis-ordered step.
   - **(b) 40** — wrong. That stops before subtracting 12 / 4.
   - **(c) 27** — wrong. It does not match any correct order of the operations.

   **Remember for the exam**

   - Postfix evaluation uses an **operand stack** and runs in $O(n)$.
   - Order of the two popped values: first pop = **right** operand. So `12 4 /` is 12 / 4, not 4 / 12.
   - The maximum stack size here is 3 — such "maximum stack size" questions are also common.

   </blockquote>
   </details>

43. **If the numbers 1, 2, 3, 4 are pushed in this order and pops may occur at any time, how many different pop orders are possible?** *[nipu bhai mcq clouditorg exam]*  
   (a) 16  
   (b) 24  
   (c) 14  
   (d) 10

   answer: c — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 14.** The number of different pop orders (stack permutations) for n items pushed in a fixed order is the n-th **Catalan number**, and $C_4 = 14$.

   Each valid run is a sequence of n pushes and n pops where, at any point, you never pop more than you have pushed. Counting such sequences gives the Catalan number:

   $C_n = \dfrac{1}{n+1}\binom{2n}{n}, \quad C_4 = \dfrac{1}{5}\binom{8}{4} = \dfrac{70}{5} = 14$

   Out of the 4! = 24 possible orders, only 14 can come out of one stack. The other 10 are impossible — for example 3, 1, 2, 4: after popping 3, the top of the stack is 2, so 1 cannot come out next.

   - **(a) 16** — wrong. This is $2^4$, not a stack count.
   - **(b) 24** — wrong. This is 4!, the count of *all* orders, including impossible ones.
   - **(d) 10** — wrong. This is the number of orders a stack **cannot** produce (24 − 14).

   **Remember for the exam**

   | n | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|
   | Catalan $C_n$ | 1 | 2 | 5 | 14 | 42 | 132 |

   The same Catalan numbers also count:

   - distinct binary search trees with n keys,
   - distinct binary tree shapes with n nodes,
   - valid strings of n pairs of balanced parentheses.

   </blockquote>
   </details>

44. **A queue is implemented using two stacks. The amortised cost of dequeue is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(log n)  
   (b) O(n²)  
   (c) O(n)  
   (d) O(1)

   answer: d — O(1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) O(1).** With two stacks, each element is moved from the input stack to the output stack at most once, so the cost per dequeue, averaged over many operations, is constant.

   The usual method keeps two stacks, `s1` (input) and `s2` (output):

   - **Enqueue(x):** push x onto `s1` — $O(1)$.
   - **Dequeue():** if `s2` is empty, pop **every** element from `s1` and push it onto `s2` (this reverses the order, so the oldest element comes to the top). Then pop from `s2`.

   One single dequeue can cost $O(n)$, when a full transfer happens. But each element is pushed and popped at most twice in its whole life (once in `s1`, once in `s2`). So n operations cost $O(n)$ in total, which is **amortized $O(1)$** per operation. *Amortized* means the average cost per operation over a long sequence, even in the worst case sequence.

   - **(a) O(log n)** — wrong. No tree or halving is involved.
   - **(b) O(n²)** — wrong. Even the costly transfer is only linear.
   - **(c) O(n)** — wrong as an *amortized* bound; O(n) is the **worst case of a single** dequeue.

   **Remember for the exam**

   | Method | Enqueue | Dequeue |
   |---|---|---|
   | Costly enqueue (move all before push) | O(n) | O(1) |
   | Costly dequeue (transfer when s2 empty) | O(1) | O(n) worst, O(1) amortized |

   - A stack can also be built with two queues (push or pop becomes O(n)).
   - Minimum number of stacks needed to make a queue: **2**.

   </blockquote>
   </details>

45. **The following sequence of operations is performed on a stack: PUSH(5), PUSH(8), POP, PUSH(3), PUSH(9), POP, POP, POP, PUSH(7), POP. The sequence of values popped out is:** *[nipu bhai mcq clouditorg exam]*  
   (a) 8, 9, 5, 3, 7  
   (b) 9, 8, 3, 5, 7  
   (c) 8, 9, 3, 5, 7  
   (d) 8, 3, 9, 5, 7

   answer: c — 8, 9, 3, 5, 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8, 9, 3, 5, 7.** Every POP removes the value at the top of the stack at that moment.

   Simulate it (the top is on the right):

   | Operation | Stack after it | Popped |
   |---|---|---|
   | PUSH(5) | 5 | |
   | PUSH(8) | 5, 8 | |
   | POP | 5 | **8** |
   | PUSH(3) | 5, 3 | |
   | PUSH(9) | 5, 3, 9 | |
   | POP | 5, 3 | **9** |
   | POP | 5 | **3** |
   | POP | empty | **5** |
   | PUSH(7) | 7 | |
   | POP | empty | **7** |

   The popped values in order are 8, 9, 3, 5, 7.

   - **(a) 8, 9, 5, 3, 7** — wrong. 3 is above 5, so 3 must come out before 5.
   - **(b) 9, 8, 3, 5, 7** — wrong. 9 is not pushed until after the first POP, which returns 8.
   - **(d) 8, 3, 9, 5, 7** — wrong. 9 is on top of 3, so 9 comes out first.

   **Remember for the exam**

   - Stack = **LIFO**: the most recent push is always the next pop.
   - If the stack is empty and POP is called → **underflow**.
   - Tip: in such questions, a value pushed later can never leave after a value pushed earlier that is still below it.

   </blockquote>
   </details>

46. **Which of the following permutations can be obtained in the output (in the same order) using a stack, assuming the input is the sequence 1, 2, 3, 4, 5 in that order?** *[nipu bhai mcq clouditorg exam]*  
   (a) 5, 3, 4, 1, 2  
   (b) 4, 1, 2, 3, 5  
   (c) 3, 1, 2, 4, 5  
   (d) 2, 3, 5, 4, 1

   answer: d — 2, 3, 5, 4, 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2, 3, 5, 4, 1.** It can be produced by pushing 1 to 5 in order and popping at the right moments; the other three orders are impossible.

   A **stack permutation** is an output order you can get when the input 1, 2, 3, 4, 5 is pushed in that fixed order and pops can happen at any time. Trace option (d):

   ```text
   push 1, push 2, pop -> 2        stack: 1
   push 3, pop         -> 3        stack: 1
   push 4, push 5, pop -> 5        stack: 1, 4
   pop                 -> 4        stack: 1
   pop                 -> 1        stack: empty
   Output: 2, 3, 5, 4, 1
   ```

   Simple rule: once you pop a number x, every smaller number still in the stack must come out in **decreasing** order, because they are stacked with the largest on top.

   - **(a) 5, 3, 4, 1, 2** — wrong. After 5 is popped the stack is 1, 2, 3, 4 with 4 on top, so 3 cannot come before 4.
   - **(b) 4, 1, 2, 3, 5** — wrong. After 4 is popped, 3 is on top, so 1 cannot come out next.
   - **(c) 3, 1, 2, 4, 5** — wrong. After 3 is popped, 2 is on top, so 1 cannot come out next.

   **Remember for the exam**

   - A permutation is impossible with one stack if it contains the pattern **"3-1-2"** in relative order (a big number, then the smallest, then the middle one), e.g. 3 … 1 … 2.
   - Number of possible stack permutations of n items = Catalan number: 1, 2, 5, 14, 42 for n = 1 to 5.
   - With a **queue** instead of a stack, only one output order is possible (the same as the input).

   </blockquote>
   </details>

47. **The result of evaluating the postfix expression 12 3 + 40 8 / \* 5 - is** *[nipu bhai mcq clouditorg exam]*  
   (a) 60  
   (b) 70  
   (c) 85  
   (d) 75

   answer: b — 70  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 70.** The postfix `12 3 + 40 8 / * 5 -` means (12 + 3) * (40 / 8) − 5 = 15 * 5 − 5 = 70.

   Evaluate **postfix** from left to right with a stack. Push every number; on an operator, pop two values (the first popped is the **right** operand), apply it, and push the result.

   | Read | Action | Stack |
   |---|---|---|
   | 12 | push | 12 |
   | 3 | push | 12, 3 |
   | + | 12 + 3 = 15 | 15 |
   | 40 | push | 15, 40 |
   | 8 | push | 15, 40, 8 |
   | / | 40 / 8 = 5 | 15, 5 |
   | * | 15 * 5 = 75 | 75 |
   | 5 | push | 75, 5 |
   | - | 75 − 5 = 70 | 70 |

   - **(a) 60** — wrong. That would need 15 * 4, a wrong division.
   - **(c) 85** — wrong. That adds 10 instead of subtracting 5.
   - **(d) 75** — wrong. That stops before the final `5 -`.

   **Remember for the exam**

   - Postfix evaluation uses an **operand stack**; infix → postfix uses an **operator stack**.
   - Pop order matters for `-` and `/`: `40 8 /` = 40 / 8 = 5.
   - Time $O(n)$ for an expression of n tokens; no brackets or precedence are needed in postfix.

   </blockquote>
   </details>

48. **The postfix expression for the infix expression A \* B + (C - D) / F \* E is** *[nipu bhai mcq clouditorg exam]*  
   (a) AB\*C-DF/E\*+  
   (b) AB\*CD-F/E\*+  
   (c) ABCD-\*F/E\*+  
   (d) AB\*CD-/FE\*+

   answer: b — AB\*CD-F/E\*+  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) AB\*CD-F/E\*+.** With brackets made clear, the expression is (A * B) + (((C − D) / F) * E).

   Rules used: the bracket (C − D) is done first; `*` and `/` have higher precedence than `+`; `*` and `/` are **left-associative**, so (C − D) / F * E means ((C − D) / F) * E.

   ```text
   A * B                 -> AB*
   (C - D)               -> CD-
   (C - D) / F           -> CD-F/
   ((C - D) / F) * E     -> CD-F/E*
   (A*B) + (...)         -> AB*CD-F/E*+
   ```

   With the stack algorithm: operands go straight to the output; an operator first pops every operator on the stack with higher or equal precedence (for left-associative operators), then is pushed; `(` is pushed and `)` pops until `(`; at the end, all remaining operators are popped.

   - **(a) AB\*C-DF/E\*+** — wrong. `C-` means the `-` is applied before D is read, so C − D is lost.
   - **(c) ABCD-\*F/E\*+** — wrong. This multiplies A by (B with C − D), which is a different expression.
   - **(d) AB\*CD-/FE\*+** — wrong. It means (A * B) / (C − D) + F * E, a different expression.

   **Remember for the exam**

   - Equal precedence + left-associative (`* /`, `+ -`) → evaluate left to right.
   - `^` is right-associative: A ^ B ^ C → `ABC^^`.
   - Infix → postfix with a stack runs in $O(n)$.

   </blockquote>
   </details>

49. **The initial configuration of a queue is p, q, r, s, t (p is at the front). To get the configuration t, s, r, q, p one needs a minimum of** *[nipu bhai mcq clouditorg exam]*  
   (a) 4 deletions and 4 additions  
   (b) 3 deletions and 4 additions  
   (c) 5 deletions and 5 additions  
   (d) 4 deletions and 3 additions

   answer: a — 4 deletions and 4 additions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 4 deletions and 4 additions.** To bring t to the front, the four elements in front of it (p, q, r, s) must be deleted, and each of them must be added back — 4 deletions and 4 additions.

   A **queue** allows deletion only at the **front** and addition only at the **rear**. Start: front → p, q, r, s, t. Target: t, s, r, q, p.

   - t is last, but it must become first. The only way is to delete everything in front of it: p, q, r, s → **4 deletions**. Keep them aside in a stack (LIFO), so they come back in reverse.
   - Now the queue holds only t. Add back s, r, q, p in that order (popping them from the stack) → **4 additions**.

   ```text
   Delete p, q, r, s      queue: t          stack (top last): p, q, r, s
   Add s                  queue: t, s
   Add r                  queue: t, s, r
   Add q                  queue: t, s, r, q
   Add p                  queue: t, s, r, q, p
   ```

   Fewer operations are impossible: every element in front of t must leave (4 deletions), and every element that leaves must return (4 additions).

   - **(b) 3 deletions and 4 additions** — wrong. The counts must be equal, since no element is lost or created.
   - **(c) 5 deletions and 5 additions** — wrong. t never needs to move, so 5 of each is more than the minimum.
   - **(d) 4 deletions and 3 additions** — wrong. One element would be lost.

   **Remember for the exam**

   - The classic version: queue a, b, c, d → d, c, b, a needs **3 deletions and 3 additions**. In general, n elements need n − 1 of each.
   - Reversing a queue needs extra storage, usually a **stack** (or recursion).
   - Queue: insert at rear (enqueue), delete at front (dequeue), FIFO.

   </blockquote>
   </details>

50. **Which data structure follows the FIFO principle?** *[nipu bhai mcq clouditorg exam]*  
   (a) Queue  
   (b) Binary tree  
   (c) Stack  
   (d) Graph

   answer: a — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Queue.** A queue follows FIFO — *First In, First Out* — so the element inserted first is removed first.

   A **queue** works like a line of people at a ticket counter. New people join at the back (**rear**) and the person at the front is served first. Adding is called **enqueue**, removing is called **dequeue**. A **stack** is the opposite: insertion and deletion happen at the same end (the top), so it is LIFO.

   ![Comparison of stack and queue: in a stack push and pop happen at the top (last in, first out); in a queue enqueue happens at the rear and dequeue at the front (first in, first out)](images/data-structure-stack-vs-queue.webp)
   *Figure: Stack (LIFO) vs queue (FIFO). Source: GeeksforGeeks.*

   - **(b) Binary tree** — wrong. A tree is a hierarchical structure; it has no FIFO rule (though BFS on a tree *uses* a queue).
   - **(c) Stack** — wrong. A stack is LIFO.
   - **(d) Graph** — wrong. A graph is a set of vertices and edges with no insertion-order rule.

   **Remember for the exam**

   | | Stack | Queue |
   |---|---|---|
   | Principle | LIFO | FIFO |
   | Insert | push (top) | enqueue (rear) |
   | Delete | pop (top) | dequeue (front) |
   | Pointers | top | front, rear |
   | Used in | recursion, DFS, undo, expression evaluation | BFS, CPU scheduling, printer spooling, buffers |

   </blockquote>
   </details>

51. **Which of the following applications may use a stack?** *[nipu bhai mcq clouditorg exam]*  
   (a) A parenthesis balancing program  
   (b) Keeping track of local variables at run time  
   (c) Syntax analyzer for a compiler  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Bracket matching, run-time local variables and compiler syntax analysis all rely on a stack.

   - **Parenthesis balancing:** scan the text; push every opening bracket; on a closing bracket, pop and check that it matches. If the stack is empty at the end, the brackets are balanced.
   - **Local variables at run time:** each function call creates an **activation record** (stack frame) holding its parameters, local variables and return address. It is pushed on the **call stack** when the function starts and popped when it returns.
   - **Syntax analyzer (parser):** a compiler's parser, for example an LR or LL parser, keeps grammar symbols and states on a stack to handle nested structures like `if` inside `while` inside a function.

   ![Applications of stacks: function calls, recursion, undo/redo, syntax parsing and memory management](images/data-structure-applications-of-stack.webp)
   *Figure: Common applications of a stack. Source: GeeksforGeeks.*

   - **(a), (b), (c) alone** — each is correct, but choosing only one leaves out the other two valid uses.

   **Remember for the exam**

   | Uses a stack | Uses a queue |
   |---|---|
   | Function calls and recursion | BFS |
   | Balanced parentheses | CPU / disk scheduling |
   | Infix → postfix, postfix evaluation | Printer spooling |
   | Undo / redo, browser Back | Keyboard and I/O buffers |
   | DFS, backtracking (maze, N-Queens) | Call-centre waiting lines |
   | Parsing in compilers | Round Robin scheduling |

   </blockquote>
   </details>

52. **What is the maximum number of parentheses on the stack at any one time when a balancing algorithm analyzes ((())(())(()))?** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.** The deepest nesting in `((())(())(()))` is 3 levels, so at most three `(` are on the stack together.

   The **balancing algorithm** scans left to right: push every `(`, and pop one `(` for every `)`. The stack size at any moment equals the current nesting depth.

   ```text
   Char:   (  (  (  )  )  (  (  )  )  (  (  )  )  )
   Size:   1  2  3  2  1  2  3  2  1  2  3  2  1  0
   ```

   The size reaches 3 three times and never goes higher. It ends at 0, so the string is balanced.

   - **(a) 1** — wrong. Two `(` are pushed before any `)` arrives.
   - **(b) 2** — wrong. Three `(` are pushed at the start before the first `)`.
   - **(d) 4** — wrong. No point in the string has four unmatched `(`.

   **Remember for the exam**

   - Maximum stack size = maximum nesting depth of the brackets.
   - The string is balanced only if the stack never underflows (a `)` with an empty stack) **and** is empty at the end.
   - For mixed brackets `( ) { } [ ]`, the popped opening bracket must be the same type as the closing one.
   - Time $O(n)$, extra space $O(n)$ in the worst case.

   </blockquote>
   </details>

53. **Evaluate the postfix expression: 6 9 2 + \* 12 3 / -** *[nipu bhai mcq clouditorg exam]*  
   (a) 66  
   (b) 83  
   (c) 62  
   (d) None of these

   answer: c — 62  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 62.** The postfix `6 9 2 + * 12 3 / -` means 6 * (9 + 2) − 12 / 3 = 66 − 4 = 62.

   Evaluate **postfix** left to right with a stack. Push numbers; on an operator pop two values (first popped = right operand), compute, push the result.

   | Read | Action | Stack |
   |---|---|---|
   | 6 | push | 6 |
   | 9 | push | 6, 9 |
   | 2 | push | 6, 9, 2 |
   | + | 9 + 2 = 11 | 6, 11 |
   | * | 6 * 11 = 66 | 66 |
   | 12 | push | 66, 12 |
   | 3 | push | 66, 12, 3 |
   | / | 12 / 3 = 4 | 66, 4 |
   | - | 66 − 4 = 62 | 62 |

   - **(a) 66** — wrong. That stops before subtracting 12 / 3.
   - **(b) 83** — wrong. It does not come from any correct order of the operations.
   - **(d) None of these** — wrong, because 62 is listed.

   **Remember for the exam**

   - Postfix evaluation: operand stack, left-to-right scan, $O(n)$ time.
   - Pop order: the first value popped is the **right** operand (`12 3 /` = 12 / 3).
   - Infix form of this postfix: 6 * (9 + 2) − 12 / 3.

   </blockquote>
   </details>

54. **What is the prefix form of [a + (b - c)] \* [(d - e) / (f + g - h)]?** *[nipu bhai mcq clouditorg exam]*  
   (a) \* + a - b c - / d e - + f g h  
   (b) \* + a - b c / - d e - + f g h  
   (c) \* + a - b c / - e d + - f g h  
   (d) \* + a b - c / - e d + - f g h

   answer: b — \* + a - b c / - d e - + f g h  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) \* + a - b c / - d e - + f g h.** Convert each part to **prefix** (operator before operands), then join them under the main operator `*`.

   ```text
   b - c                    -> - b c
   a + (b - c)              -> + a - b c
   d - e                    -> - d e
   f + g - h = (f + g) - h  -> - + f g h      (left-associative)
   (d - e) / (f + g - h)    -> / - d e - + f g h
   [...] * [...]            -> * + a - b c / - d e - + f g h
   ```

   The key point is f + g − h. `+` and `-` have equal precedence and are **left-associative**, so it means (f + g) − h, whose prefix is `- + f g h`.

   - **(a) \* + a - b c - / d e - + f g h** — wrong. It puts `-` before `/`, which means a subtraction of a division; the main operator of the right part is `/`.
   - **(c) \* + a - b c / - e d + - f g h** — wrong. It writes `- e d` (e − d, operands swapped) and `+ - f g h` (f + (g − h) with wrong operators).
   - **(d) \* + a b - c / - e d + - f g h** — wrong. `+ a b` means a + b, which is not a + (b − c).

   **Remember for the exam**

   - Prefix: the **first** operator is the one evaluated **last** (here `*`).
   - Operands keep their order (a b c d e f g h) in every notation.
   - Left-associative chain: a − b + c → prefix `+ - a b c`, postfix `a b - c +`.
   - Right-associative power: a ^ b ^ c → prefix `^ a ^ b c`, postfix `a b c ^ ^`.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** The real popped sequence is 20, 20, 10, 10, 20, and none of options (a)–(c) shows it.

   Simulate the stack (the top is on the right):

   | Operation | Stack after it | Popped |
   |---|---|---|
   | PUSH(10) | 10 | |
   | PUSH(20) | 10, 20 | |
   | POP | 10 | **20** |
   | PUSH(10) | 10, 10 | |
   | PUSH(20) | 10, 10, 20 | |
   | POP | 10, 10 | **20** |
   | POP | 10 | **10** |
   | POP | empty | **10** |
   | PUSH(20) | 20 | |
   | POP | empty | **20** |

   So the sequence of popped values is 20, 20, 10, 10, 20.

   - **(a) 20, 10, 20, 10, 20** — wrong. The second POP happens right after PUSH(20), so it must return 20, not 10.
   - **(b) 10, 20, 10, 10, 20** — wrong. The first POP returns 20, the value on top.
   - **(c) 10, 20, 20, 10, 20** — wrong for the same reason.

   **Remember for the exam**

   - Stack = **LIFO**; POP returns the most recently pushed value still in the stack.
   - A POP right after a PUSH(x) always returns x.
   - Draw the stack after every step; most wrong options come from popping the bottom instead of the top.

   </blockquote>
   </details>

56. **Assume +, - and \* are left-associative and ^ is right-associative, with precedence ^ > \* > + = -. What is the postfix form of a + b \* c - d ^ e ^ f?** *[nipu bhai mcq clouditorg exam]*  
   (a) ab+c\*def^^-  
   (b) abc\*+de^f^-  
   (c) abc\*+def^^-  
   (d) abc\*def^^-+

   answer: c — abc\*+def^^-  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) abc\*+def^^-.** `b * c` is done first, then `a + (b*c)`, and because `^` is right-associative, `d ^ e ^ f` means `d ^ (e ^ f)`, which becomes `def^^`.

   In **postfix** notation (also called *Reverse Polish notation*) an operator is written *after* its two operands, so `x + y` becomes `x y +`. To convert, we first put brackets that show the real order of work, then write each bracket in postfix.

   - *Precedence* decides which operator works first: `^` is highest, then `*`, then `+` and `-` (equal).
   - *Associativity* decides the order when two operators of the same level are next to each other. Left-associative means work from the left; right-associative means work from the right.

   Step 1: Fully bracket the expression: `(a + (b * c)) - (d ^ (e ^ f))`. The `+` and `-` are equal, so the left one (`+`) goes first.

   Step 2: `b * c` → `bc*`, so `a + (b*c)` → `abc*+`.

   Step 3: `e ^ f` → `ef^`, so `d ^ (e^f)` → `def^^`.

   Step 4: Join with the last operator `-`: `abc*+` `def^^` `-` → `abc*+def^^-`.

   **Why the other options are wrong:**
   - (a) `ab+c*...` adds `a + b` first, ignoring that `*` has higher precedence.
   - (b) `de^f^` means `(d ^ e) ^ f`, which treats `^` as left-associative.
   - (d) `abc*def^^-+` means `a + ((b*c) - ...)`, which breaks the left-to-right rule for `+` and `-`.

   **Remember for the exam:**

   | Operator | Precedence | Associativity |
   |---|---|---|
   | `^` | highest | right to left |
   | `*`, `/` | middle | left to right |
   | `+`, `-` | lowest | left to right |

   - Infix → postfix conversion uses **one stack** for operators; operands go straight to the output.
   - A postfix expression needs no brackets, and its operand order is the same as in infix.
   - This exact question is GATE CS 2004.

   </blockquote>
   </details>

57. **In a circular queue of size 'n', which condition indicates that the queue is full? (Assume 'front' and 'rear' are initialized to 0)** *[nipu bhai mcq clouditorg exam]*  
   (a) front == rear  
   (b) (rear + 1) % n == front  
   (c) rear == n - 1  
   (d) front == (rear + 1) % n

   answer: b — (rear + 1) % n == front  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (rear + 1) % n == front.** In an array circular queue that keeps one slot empty, the queue is full when the slot just after `rear` is `front`. Note that option (d) is the very same test written the other way round, so (d) is also logically correct; the book's key gives (b).

   A **circular queue** is a queue stored in an array where the last index wraps around to index 0. The `%` (modulo) operator does the wrap: from index `n - 1`, `(rear + 1) % n` gives 0.

   The problem is that `front == rear` is used to mean *empty*. If we let the array fill completely, `rear` would also come back to `front` when full, and we could not tell empty from full. So the standard design leaves **one slot unused**:
   - **Empty:** `front == rear`
   - **Full:** `(rear + 1) % n == front`

   So a queue made with an array of size `n` holds at most `n - 1` items in this design.

   **Why the other options are wrong:**
   - (a) `front == rear` is the **empty** condition, not full.
   - (c) `rear == n - 1` is the full test of a *simple linear* queue; in a circular queue `rear` can wrap to 0, so it does not work.
   - (d) Same equation as (b), just with the sides swapped, so it is not really wrong; the question has two equivalent options.

   **Remember for the exam:**

   | Queue type | Empty | Full |
   |---|---|---|
   | Linear queue (array) | `front > rear` or `front == -1` | `rear == n - 1` |
   | Circular queue (one slot left empty) | `front == rear` | `(rear + 1) % n == front` |
   | Circular queue with a `count` variable | `count == 0` | `count == n` |

   - Next position in a circular queue: `rear = (rear + 1) % n`.
   - Number of items: `(rear - front + n) % n` (when `rear` points just past the last item).
   - This is GATE CS 2012.

   </blockquote>
   </details>

58. **Which data structure allows insertion/deletion at both ends?** *[nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Deque  
   (c) Heap  
   (d) Trie

   answer: b — Deque  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Deque.** A deque (*double-ended queue*, said "deck") lets you insert and delete at **both** the front and the rear.

   A normal queue adds at the rear and removes from the front. A stack adds and removes only at the top. A deque joins both ideas: it has four main operations, `insertFront`, `insertRear`, `deleteFront` and `deleteRear`, and each takes O(1) time. It is usually built with a circular array or a doubly linked list.

   ![A deque with arrows showing that elements can be added and removed at both the front and the rear](images/data-structure-deque.webp)
   *Figure: In a deque, insertion and deletion are allowed at both ends. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Stack: insertion and deletion happen at **one** end only (the top).
   - (c) Heap: a tree-based structure where you insert anywhere and delete only the root (max or min).
   - (d) Trie: a tree used to store strings by their characters; it has no "ends".

   **Remember for the exam:**
   - **Input-restricted deque:** insert at one end only, delete at both ends.
   - **Output-restricted deque:** delete at one end only, insert at both ends.
   - A deque can act as **both** a stack and a queue.
   - Uses: sliding-window maximum, palindrome check, undo/redo lists, the A-Steal job scheduling algorithm.

   </blockquote>
   </details>

59. **What is the result of evaluating the postfix expression: 5 3 + 8 2 / - ?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 6  
   (c) 8  
   (d) 12

   answer: a — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 4.** The expression means `(5 + 3) - (8 / 2)` = 8 − 4 = 4.

   To evaluate a **postfix** expression we scan it from left to right with one stack:
   - If the token is a number (operand), push it.
   - If the token is an operator, pop two values, apply the operator, and push the result. The **first** value popped is the **right** operand.

   | Token | Action | Stack (bottom → top) |
   |---|---|---|
   | 5 | push | 5 |
   | 3 | push | 5, 3 |
   | + | pop 3 and 5, 5 + 3 = 8 | 8 |
   | 8 | push | 8, 8 |
   | 2 | push | 8, 8, 2 |
   | / | pop 2 and 8, 8 / 2 = 4 | 8, 4 |
   | − | pop 4 and 8, 8 − 4 = 4 | 4 |

   The last value left on the stack, 4, is the answer.

   **Why the other options are wrong:**
   - (b) 6, (c) 8 and (d) 12 come from applying an operator in the wrong order (for example 4 − 8 or 8 + 4) or skipping the division.

   **Remember for the exam:**
   - Postfix evaluation: scan **left to right**, one operand stack, time O(n).
   - Prefix evaluation: scan **right to left**, one operand stack.
   - For `-` and `/` the order matters: result = (second popped) op (first popped).
   - At the end exactly one value must be left on the stack; otherwise the expression was invalid.

   </blockquote>
   </details>

60. **If you implement a Queue using two Stacks, what is the amortized time complexity of the enqueue operation? (Assuming enqueue pushes directly to Stack 1)** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n^2)

   answer: a — O(1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(1).** If enqueue just pushes the new item onto Stack 1, it does one push, which is constant time.

   A **queue** is FIFO (first in, first out) but a **stack** is LIFO (last in, first out). With two stacks we can still build a queue. In the common "costly dequeue" method:
   - **Enqueue(x):** push `x` onto Stack 1. Cost O(1).
   - **Dequeue():** if Stack 2 is empty, pop every item from Stack 1 and push it onto Stack 2 (this reverses the order, so the oldest item comes to the top). Then pop from Stack 2.

   A single dequeue can cost O(n) when the transfer happens. But each item is moved from Stack 1 to Stack 2 **at most once** in its life. So over many operations the average (*amortized*) cost of dequeue is also O(1).

   **Why the other options are wrong:**
   - (b) O(n): this is the enqueue cost only in the *other* method ("costly enqueue"), where every enqueue moves all items over and back.
   - (c) O(log n): no tree or halving step is involved.
   - (d) O(n²): no operation does nested loops over the items.

   **Remember for the exam:**

   | Method | Enqueue | Dequeue |
   |---|---|---|
   | Costly enqueue | O(n) | O(1) |
   | Costly dequeue | O(1) | O(1) amortized, O(n) worst case |

   - Minimum stacks needed to make a queue: **2**.
   - Minimum queues needed to make a stack: **2** (or 1 queue with rotation).
   - *Amortized* time = total cost of a long sequence of operations divided by the number of operations.

   </blockquote>
   </details>

61. **The value of the postfix expression 4 5 + 3 \* is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 19  
   (b) 23  
   (c) 27  
   (d) 17

   answer: c — 27  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 27.** `4 5 + 3 *` means `(4 + 5) × 3` = 9 × 3 = 27.

   In **postfix** notation each operator comes after its two operands. We evaluate it from left to right with a stack: push numbers, and when an operator comes, pop two numbers, apply it, and push the answer.

   | Token | Action | Stack |
   |---|---|---|
   | 4 | push | 4 |
   | 5 | push | 4, 5 |
   | + | 4 + 5 = 9 | 9 |
   | 3 | push | 9, 3 |
   | * | 9 × 3 = 27 | 27 |

   **Why the other options are wrong:**
   - (a) 19 = 4 + 5 × 3, which treats it as infix with normal precedence. Postfix has no precedence; the order is fixed by position.
   - (b) 23 and (d) 17 do not come from any valid reading of the expression.

   **Remember for the exam:**
   - Postfix → infix: `4 5 + 3 *` = `(4 + 5) * 3`; prefix of the same is `* + 4 5 3`.
   - Postfix and prefix never need brackets.
   - Postfix is evaluated left to right; prefix is evaluated right to left.

   </blockquote>
   </details>

62. **The value of the postfix expression 9 3 / 4 2 \* + 6 - is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 11  
   (b) 14  
   (c) 8  
   (d) 5

   answer: d — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 5.** The expression means `((9 / 3) + (4 * 2)) - 6` = (3 + 8) − 6 = 5.

   Evaluate the **postfix** expression from left to right with a stack. For each operator, pop two values; the first popped is the right operand.

   | Token | Action | Stack |
   |---|---|---|
   | 9, 3 | push | 9, 3 |
   | / | 9 / 3 = 3 | 3 |
   | 4, 2 | push | 3, 4, 2 |
   | * | 4 × 2 = 8 | 3, 8 |
   | + | 3 + 8 = 11 | 11 |
   | 6 | push | 11, 6 |
   | − | 11 − 6 = 5 | 5 |

   **Why the other options are wrong:**
   - (a) 11 is the value **before** the last step (it forgets `- 6`).
   - (b) 14 and (c) 8 come from popping in the wrong order or applying the wrong operator.

   **Remember for the exam:**
   - The most stack depth needed here is 3, reached after pushing 4 and 2.
   - Order matters for `-` and `/`: compute (lower value) op (top value).
   - The postfix evaluation algorithm runs in O(n) time with one stack.

   </blockquote>
   </details>

63. **The operations PUSH(4), PUSH(7), POP, PUSH(2), POP, PUSH(9), POP, POP are performed on an empty stack. The values popped, in order, are** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 4, 7, 2, 9  
   (b) 7, 9, 2, 4  
   (c) 7, 2, 9, 4  
   (d) 7, 2, 4, 9

   answer: c — 7, 2, 9, 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 7, 2, 9, 4.** A stack is LIFO (last in, first out), so each POP removes the most recent item still in the stack.

   | Operation | Stack (bottom → top) | Popped |
   |---|---|---|
   | PUSH(4) | 4 | |
   | PUSH(7) | 4, 7 | |
   | POP | 4 | **7** |
   | PUSH(2) | 4, 2 | |
   | POP | 4 | **2** |
   | PUSH(9) | 4, 9 | |
   | POP | 4 | **9** |
   | POP | empty | **4** |

   The 4 was pushed first, so it stays at the bottom and comes out last.

   **Why the other options are wrong:**
   - (a) 4, 7, 2, 9 is the FIFO order of a **queue**, not a stack.
   - (b) 7, 9, 2, 4 pops 9 before it was even pushed.
   - (d) 7, 2, 4, 9 pops 4 while 9 is still on top of it.

   **Remember for the exam:**
   - PUSH adds at the **top**; POP removes from the **top**; both take O(1).
   - POP on an empty stack = **underflow**; PUSH on a full stack = **overflow**.
   - To trace such questions, always draw the stack after every step.

   </blockquote>
   </details>

64. **A circular queue uses an array of size 6. The front is at index 4 and the rear (last element) is at index 1. How many elements does it hold?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 3  
   (b) 2  
   (c) 4  
   (d) 5

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** The items sit at indexes 4, 5, 0 and 1, because the queue wraps from the end of the array back to index 0.

   In a **circular queue** the array of size `n` is treated like a ring: after index `n - 1` comes index 0. Here `front` = 4 (first item) and `rear` = 1 (last item), so the items go 4 → 5 → wrap → 0 → 1.

   | Index | 0 | 1 | 2 | 3 | 4 | 5 |
   |---|---|---|---|---|---|---|
   | Used? | yes | yes (rear) | no | no | yes (front) | yes |

   When `rear` points to the **last item** (as here), the formula is:

   $$count = (rear - front + n) \bmod n + 1 = (1 - 4 + 6) \bmod 6 + 1 = 3 + 1 = 4$$

   Adding `n` before `mod` keeps the value positive when `rear` has wrapped below `front`.

   **Why the other options are wrong:**
   - (a) 3 forgets the `+ 1`, so it counts the gaps between front and rear instead of the items.
   - (b) 2 counts only indexes 0 and 1 (after the wrap).
   - (d) 5 has no basis in the positions.

   **Remember for the exam:**
   - If `rear` = index of the last item: count = `(rear - front + n) % n + 1`.
   - If `rear` = index just **after** the last item: count = `(rear - front + n) % n`.
   - Move forward with `i = (i + 1) % n`.
   - Circular queues avoid the wasted space of a linear array queue.

   </blockquote>
   </details>

65. **How many stacks are required for evaluation of prefix expression?** *[nipu bhai mcq 732]*  
   (a) one  
   (b) two  
   (c) three  
   (d) four

   answer: a — one  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) one.** A prefix expression is evaluated with a **single stack** of operands, scanning from right to left. The book key says "two", copied from a quiz site that imagines one stack for numbers and one for operators, but the standard algorithm never needs a second stack.

   In **prefix** notation (also called *Polish notation*) the operator comes **before** its two operands, for example `+ 5 3`. The algorithm:
   - Scan the expression from **right to left**.
   - If the token is an operand, push it on the stack.
   - If the token is an operator, pop two operands, apply the operator, and push the result. Here the **first** value popped is the **left** operand.
   - At the end, the only value on the stack is the answer.

   Example: `- * 2 3 4` → read 4, 3, 2 (push them), then `*` gives 2 × 3 = 6, then `-` gives 6 − 4 = 2.

   Operators are used the moment they are read, so they never need to be stored. That is why one stack is enough. GATE CS 2002 also asks this and its answer is one stack.

   **Why the other options are wrong:**
   - (b) two: a second stack (for operators) is only needed when evaluating an **infix** expression directly.
   - (c) three and (d) four: no standard algorithm uses these.

   **Remember for the exam:**

   | Task | Stacks needed | Scan direction |
   |---|---|---|
   | Evaluate postfix | 1 (operands) | left → right |
   | Evaluate prefix | 1 (operands) | right → left |
   | Infix → postfix | 1 (operators) | left → right |
   | Evaluate infix directly | 2 (operands + operators) | left → right |

   </blockquote>
   </details>

66. **While evaluating a prefix expression, the string is read from?** *[nipu bhai mcq 732]*  
   (a) left to right  
   (b) right to left  
   (c) center to right  
   (d) center to left to right

   answer: b — right to left  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) right to left.** In prefix form the operands come **after** their operator, so reading from the right lets us push the operands first and meet the operator when both operands are ready.

   In **prefix** notation the operator is written before its operands: `+ 5 3` means 5 + 3. If we read from the left, we meet `+` before we know what to add. Reading from the right solves this:
   - Operand → push it on a stack.
   - Operator → pop two operands, apply the operator, push the result.

   Example: `* + 2 3 4` (that is, (2 + 3) × 4).

   | Token (right → left) | Stack |
   |---|---|
   | 4 | 4 |
   | 3 | 4, 3 |
   | 2 | 4, 3, 2 |
   | + | pop 2, 3 → 5; stack 4, 5 |
   | * | pop 5, 4 → 20; stack 20 |

   **Why the other options are wrong:**
   - (a) left to right is the direction for **postfix** evaluation.
   - (c) and (d): there is no "center" scanning in any standard expression algorithm.

   **Remember for the exam:**
   - Postfix: scan left → right; first popped = **right** operand.
   - Prefix: scan right → left; first popped = **left** operand.
   - Both need only one stack and O(n) time.
   - Another way: reverse the prefix string and scan it left to right.

   </blockquote>
   </details>

67. **Which of the following data structures is linear type?** *[nipu bhai mcq 728]*  
   (a) Stack  
   (b) Graph  
   (c) Trees  
   (d) Binary tree

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Stack.** A stack stores its items one after another in a single line, so it is a **linear** data structure.

   A **linear data structure** keeps its elements in a sequence: every element has at most one previous and one next element, and you can visit all of them in one pass. A **non-linear data structure** arranges elements in levels or a network, so one element can link to many others.

   ![Tree diagram splitting data structures into linear (array, stack, queue, linked list) and non-linear (graphs, trees)](images/data-structure-linear-vs-non-linear.png)
   *Figure: Linear and non-linear data structures. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Graph: a node can connect to any number of other nodes, so it is non-linear.
   - (c) Trees: data is stored in a hierarchy (parent and children), so it is non-linear.
   - (d) Binary tree: a kind of tree in which each node has up to two children; still non-linear.

   **Remember for the exam:**

   | Linear | Non-linear |
   |---|---|
   | Array, Stack, Queue, Linked list, Deque | Tree, Binary tree, Heap, Graph, Trie |
   | Single level | Multiple levels |
   | All items visited in one run | Needs special traversals (DFS, BFS, inorder...) |
   | Easier to implement | Harder to implement |

   - Stack = LIFO, Queue = FIFO; both are linear.
   - A heap is stored in an array but is logically a tree, so it counts as non-linear.

   </blockquote>
   </details>

68. **Process of inserting an element in stack is called ______** *[nipu bhai mcq 728]*  
   (a) Create  
   (b) Push  
   (c) Evaluation  
   (d) Pop

   answer: b — Push  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Push.** Push means adding a new element on the **top** of a stack.

   A **stack** is a linear data structure where insertion and deletion happen only at one end, called the **top**. It follows *LIFO* (last in, first out): the item added last is removed first, like a pile of plates.

   ![Left: element C is pushed onto a stack holding A and B; right: C is popped off the top](images/data-structure-stack-push-pop.jpg)
   *Figure: Push adds an item at the top; pop removes the top item. Source: GeeksforGeeks.*

   If the stack is already full (for example a fixed-size array) and we still push, we get a **stack overflow**.

   **Why the other options are wrong:**
   - (a) Create: means building a new, empty stack, not inserting into it.
   - (c) Evaluation: is an *application* of a stack (for example evaluating a postfix expression), not an operation.
   - (d) Pop: removes the top element; it is the opposite of push.

   **Remember for the exam:**

   | Operation | What it does | Time |
   |---|---|---|
   | push(x) | insert x at the top | O(1) |
   | pop() | remove the top item | O(1) |
   | peek() / top() | read the top item without removing it | O(1) |
   | isEmpty() | check if stack has no items | O(1) |

   - Push on a full stack → **overflow**; pop on an empty stack → **underflow**.
   - Array stack: `top = -1` means empty; `top = n - 1` means full.

   </blockquote>
   </details>

69. **In a stack, if a user tries to remove an element from empty stack it is called ______** *[nipu bhai mcq 728]*  
   (a) Underflow  
   (b) Empty collection  
   (c) Overflow  
   (d) Garbage Collection

   answer: a — Underflow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Underflow.** Trying to POP (remove) from a stack that has no elements is called **stack underflow**.

   A stack only allows removal from its top. When the stack is empty there is no top element, so a pop cannot return anything. Good code checks `isEmpty()` (or `top == -1` in an array stack) before popping and reports "underflow" instead of crashing.

   **Why the other options are wrong:**
   - (b) Empty collection: this just describes a stack with no items; it is not the name of the error.
   - (c) Overflow: happens in the opposite case, when you PUSH onto a stack that is already **full**.
   - (d) Garbage collection: an automatic memory-management process (in Java, C#, Python) that frees objects no longer used; it has nothing to do with stack operations.

   **Remember for the exam:**

   | Situation | Stack | Queue |
   |---|---|---|
   | Insert into a full structure | Overflow (push) | Overflow (enqueue) |
   | Remove from an empty structure | Underflow (pop) | Underflow (dequeue) |

   - Array stack: empty when `top == -1`, full when `top == MAX - 1`.
   - A linked-list stack never overflows unless the system runs out of memory, but it can still underflow.
   - In recursion, too many nested calls fill the **call stack** and cause a "stack overflow" error.

   </blockquote>
   </details>

70. **What is the value of the postfix expression 6 3 2 4 + – \\*:** *[nipu bhai mcq 729]*  
   (a) 1  
   (b) 40  
   (c) 74  
   (d) -18

   answer: d — -18  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) -18.** The expression means `6 * (3 - (2 + 4))` = 6 × (3 − 6) = 6 × (−3) = −18.

   Evaluate the **postfix** expression from left to right with a stack: push each number; for an operator, pop two numbers (first popped = right operand), apply it, and push the result.

   | Token | Action | Stack |
   |---|---|---|
   | 6 | push | 6 |
   | 3 | push | 6, 3 |
   | 2 | push | 6, 3, 2 |
   | 4 | push | 6, 3, 2, 4 |
   | + | 2 + 4 = 6 | 6, 3, 6 |
   | − | 3 − 6 = −3 | 6, −3 |
   | * | 6 × (−3) = −18 | −18 |

   Note: the old key wrote the infix form as `6 + (3 - (2 * 4))`, which has the operators in the wrong places, even though it gave the right number.

   **Why the other options are wrong:**
   - (a) 1, (b) 40 and (c) 74 come from applying the operators to the wrong pairs of numbers, or popping operands in the wrong order (for example 6 − 3 instead of 3 − 6).

   **Remember for the exam:**
   - In postfix, the operator acts on the **two most recent** values on the stack.
   - For `-` and `/`: answer = (value below) op (value on top).
   - Converting back: `6 3 2 4 + - *` → `6 * (3 - (2 + 4))`.

   </blockquote>
   </details>

71. **Stack A has the entries a, b, c (with a on top). Stack B is empty. An entry popped out of stack A can be printed immediately or pushed to stack B. An entry popped out of the stack B can be only be printed. In this arrangement, which of the following permutations of a, b, c are not possible?** *[nipu bhai mcq 729]*  
   (a) b a c  
   (b) b c a  
   (c) c a b  
   (d) a b c

   answer: c — c a b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) c a b.** To print `c` first, both `a` and `b` must already be in stack B with `b` on top, so after `c` the next print must be `b`, never `a`.

   The rules are: pop from stack A, then either print it at once or push it on stack B. Items in stack B can only be popped and printed. Stack A holds `a` (top), `b`, `c` (bottom), and both are LIFO stacks.

   Check each option:
   - (a) **b a c** — pop `a` → push to B; pop `b` → print; pop `a` from B → print; pop `c` → print. Possible.
   - (b) **b c a** — pop `a` → push to B; pop `b` → print; pop `c` → print; pop `a` from B → print. Possible.
   - (c) **c a b** — `c` is at the bottom of A, so `a` and `b` must leave A first. Neither may be printed yet, so both go into B: `a` first, then `b`. Stack B is now `a` (bottom), `b` (top). After printing `c`, B can only give `b` and then `a`, so the output is `c b a`. Printing `a` right after `c` is **impossible**.
   - (d) **a b c** — pop and print each item directly from A. Possible.

   **Remember for the exam:**
   - Stack B reverses the order of whatever goes into it, so items "held back" come out in reverse.
   - With n distinct items pushed in a fixed order and popped at any time, the number of possible output orders is the **Catalan number** $C_n = \frac{1}{n+1}\binom{2n}{n}$; for n = 3 that is 5 of the 6 orders.
   - For input order 1, 2, 3 the one impossible output is 3, 1, 2 — the same pattern as `c a b` here.

   </blockquote>
   </details>

72. **A linear list of elements in which deletion can be done from one end (front) and insertion can take place only at the other end (rear) is known as a ?** *[nipu bhai mcq 730]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) Linked list

   answer: a — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Queue.** A queue inserts at one end (the **rear**) and deletes from the other end (the **front**), so the first item added is the first one removed.

   A **queue** follows *FIFO* (first in, first out), just like a line of people at a ticket counter: new people join at the back and the person at the front is served first. The two main operations are **enqueue** (insert at rear) and **dequeue** (delete from front), both O(1).

   ![Stack with push and pop at the same end (top) compared with a queue that enqueues at the rear and dequeues at the front](images/data-structure-stack-vs-queue.webp)
   *Figure: Stack (one open end, LIFO) versus queue (two ends, FIFO). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Stack: insertion and deletion both happen at the **same** end (the top), so it is LIFO.
   - (c) Tree: a non-linear, hierarchical structure; it has no front or rear.
   - (d) Linked list: allows insertion and deletion at **any** position, not only at fixed ends.

   **Remember for the exam:**

   | Structure | Insert at | Delete from | Order |
   |---|---|---|---|
   | Stack | top | top | LIFO |
   | Queue | rear | front | FIFO |
   | Deque | both ends | both ends | either |
   | Priority queue | anywhere | highest-priority item | by priority |

   - Queue uses: CPU scheduling, printer spooling, BFS in graphs, keyboard buffer.
   - Removing from an empty queue = underflow; adding to a full queue = overflow.

   </blockquote>
   </details>

73. **Circular Queue is also known as ______** *[nipu bhai mcq 731]*  
   (a) Ring Buffer  
   (b) Square Buffer  
   (c) Rectangle Buffer  
   (d) Curve Buffer

   answer: a — Ring Buffer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Ring Buffer.** A circular queue is also called a **ring buffer** (or *circular buffer* / *cyclic buffer*) because its last slot connects back to its first slot, forming a ring.

   In a plain array queue, once `rear` reaches the last index you cannot add more items, even if the front part of the array has become free after deletions. A circular queue fixes this by wrapping the index around with modulo: `next = (i + 1) % n`. So freed slots at the front are reused.

   ![A ring of equal slots showing the idea of a circular buffer whose end joins its start](images/data-structure-circular-buffer-ring.svg)
   *Figure: A circular buffer pictured as a ring of slots. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (b) Square Buffer, (c) Rectangle Buffer and (d) Curve Buffer are not real data-structure names.

   **Remember for the exam:**
   - Other names: ring buffer, circular buffer, cyclic buffer.
   - Full (one slot kept empty): `(rear + 1) % n == front`; empty: `front == rear`.
   - Advantage over a linear array queue: no wasted space after deletions.
   - Uses: keyboard buffers, audio/video streaming, network packet buffers, CPU round-robin scheduling.

   </blockquote>
   </details>

74. **If the elements “A”, “B”, “C” and “D” are placed in a queue and are deleted one at a time, in what order will they be removed?** *[nipu bhai mcq 731]*  
   (a) ABCD  
   (b) DCBA  
   (c) DCAB  
   (d) ABDC

   answer: a — ABCD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ABCD.** A queue is FIFO (first in, first out), so items leave in exactly the order they came in.

   When A, B, C, D are enqueued one by one, A is at the **front** and D is at the **rear**. Each dequeue removes the front item:
   - dequeue → A (queue: B C D)
   - dequeue → B (queue: C D)
   - dequeue → C (queue: D)
   - dequeue → D (queue: empty)

   **Why the other options are wrong:**
   - (b) DCBA is the order a **stack** (LIFO) would give.
   - (c) DCAB and (d) ABDC do not match FIFO or LIFO; no simple queue produces them.

   **Remember for the exam:**
   - Queue → removal order = insertion order (FIFO).
   - Stack → removal order = reverse of insertion order (LIFO).
   - A queue built from two stacks still gives FIFO order, because the second stack reverses the reversal.
   - In a **priority queue**, order depends on priority, not on arrival time.

   </blockquote>
   </details>

75. **The infix expression A + (B - C)\\* D is correctly represented in prefix notation as** *[nipu bhai mcq 732]*  
   (a) A + B − C \\* D  
   (b) + A \\* − B C D  
   (c) A B C − D \\* +  
   (d) A + B C − D \\*

   answer: b — + A \\* − B C D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) + A \* − B C D.** In **prefix** form each operator is written before its two operands, and the conversion follows the brackets and precedence of the infix expression.

   Step 1: Show the real order of work with brackets: `A + ((B - C) * D)`. The bracket `(B - C)` is done first, then `* D`, then `A +`.

   Step 2: Convert the innermost part: `B - C` → `- B C`.

   Step 3: Multiply by D: `(- B C) * D` → `* - B C D`.

   Step 4: Add A in front: `A + (* - B C D)` → `+ A * - B C D`.

   Check by evaluating right to left: `- B C` gives (B − C), then `*` with D gives (B − C) × D, then `+` with A gives A + (B − C) × D. It matches.

   **Why the other options are wrong:**
   - (a) `A + B − C * D` is still infix, and it has even lost the brackets.
   - (c) `A B C − D * +` is the **postfix** form of the same expression, not prefix.
   - (d) `A + B C − D *` mixes infix and postfix; it is not a valid form.

   **Remember for the exam:**

   | Form | `A + (B - C) * D` becomes |
   |---|---|
   | Infix | `A + (B - C) * D` |
   | Prefix (Polish) | `+ A * - B C D` |
   | Postfix (Reverse Polish) | `A B C - D * +` |

   - In all three forms the **operands keep the same order** (A, B, C, D); only the operators move.
   - A quick way to get prefix: reverse the infix (swap brackets), convert to postfix, then reverse the result.

   </blockquote>
   </details>

76. **Which of the following statements is true ?** *[nipu bhai mcq 751]*  
   (a) ROM is a Read / Write memory  
   (b) PC points to the last instruction that was executed  
   (c) Stack works on the principle of LIFO  
   (d) All of above

   answer: c — Stack works on the principle of LIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Stack works on the principle of LIFO.** A stack removes the item that was added last, so it is *Last In, First Out*.

   Only (c) is true, so (d) "All of above" is also false. Let us check each statement:
   - A **stack** allows insertion (push) and deletion (pop) at one end only, the top. The newest item is always on top, so it leaves first. True.
   - **ROM** (Read-Only Memory) can only be read during normal use; its contents are written once at the factory. The read/write memory is **RAM**. So (a) is false.
   - The **PC** (Program Counter) is a CPU register that holds the address of the **next** instruction to be fetched, not the last one executed. So (b) is false.

   **Why the other options are wrong:**
   - (a) ROM is read-only, not read/write.
   - (b) The PC points to the next instruction.
   - (d) Cannot be correct because (a) and (b) are false.

   **Remember for the exam:**

   | Item | Key fact |
   |---|---|
   | Stack | LIFO; push/pop at the top |
   | Queue | FIFO; insert at rear, delete at front |
   | RAM | read/write, volatile |
   | ROM | read-only, non-volatile |
   | PC | address of the next instruction |
   | IR (Instruction Register) | holds the instruction now being executed |
   | SP (Stack Pointer) | address of the top of the stack in memory |

   </blockquote>
   </details>

77. **Consider the following sequence of operations on an empty stack. Push(54); push(52); pop(); push(55); push(62); s=pop(); Consider the following sequence of operations on an empty queue. enqueue(21); enqueue(24); dequeue(); enqueue(28); enqueue(32); q=dequeue(); The value of s+q is ______.** *[nipu bhai mcq 729]*  
   (a) 86  
   (b) 68  
   (c) 24  
   (d) 94  

   answer: a — 86  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 86.** The stack gives back the last item pushed, so s = 62. The queue gives back the oldest item still waiting, so q = 24. So s + q = 62 + 24 = 86.

   A **stack** follows LIFO (Last In, First Out). `push` puts an item on the top and `pop` takes the item from the top. A **queue** follows FIFO (First In, First Out). `enqueue` adds an item at the rear (back) and `dequeue` removes the item at the front.

   **Stack trace:**

   | Operation | Stack (bottom → top) |
   |---|---|
   | push(54) | 54 |
   | push(52) | 54, 52 |
   | pop() | 54 (52 removed) |
   | push(55) | 54, 55 |
   | push(62) | 54, 55, 62 |
   | s = pop() | 54, 55 → **s = 62** |

   **Queue trace:**

   | Operation | Queue (front → rear) |
   |---|---|
   | enqueue(21) | 21 |
   | enqueue(24) | 21, 24 |
   | dequeue() | 24 (21 removed) |
   | enqueue(28) | 24, 28 |
   | enqueue(32) | 24, 28, 32 |
   | q = dequeue() | 28, 32 → **q = 24** |

   ![Stack with push and pop at the same end (LIFO) compared with a queue that inserts at the rear and deletes at the front (FIFO)](images/data-structure-stack-vs-queue.webp)
   *Figure: Stack (LIFO) vs queue (FIFO). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) 68 — no correct trace gives this value; it is just 86 with the digits swapped.
   - (c) 24 — this is only q; the value of s was left out.
   - (d) 94 — you get this if you treat the queue like a stack and take q = 32 (62 + 32).

   **Remember for the exam:**
   - Stack: insert and delete at the **same end** (top). Queue: insert at the **rear**, delete at the **front**.
   - push, pop, enqueue and dequeue all take O(1) time.
   - Pop on an empty stack = **underflow**; push on a full stack = **overflow**.
   - Quick trick: a stack pop returns the **newest** item still inside; a queue dequeue returns the **oldest** item still inside.
   - Stack uses: recursion, undo, balanced brackets, DFS. Queue uses: BFS, CPU scheduling, printer jobs.

   </blockquote>
   </details>

78. **Consider the following operation performed on a stack of size 5. Push(1); Pop(); Push(2); Push(3); Pop(); Push(4); Pop(); Pop(); Push(5); After the completion of all operation, the number of elements present in stack are** *[nipu bhai mcq 730]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4  

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1.** After all nine operations, only the element 5 is left in the stack.

   A **stack** is a LIFO (Last In, First Out) list. `Push` puts an element on the top, and `Pop` removes the element on the top. Let us trace it step by step:

   | Step | Operation | Stack (bottom → top) | Count |
   |---|---|---|---|
   | Step 1 | Push(1) | 1 | 1 |
   | Step 2 | Pop() | empty (1 removed) | 0 |
   | Step 3 | Push(2) | 2 | 1 |
   | Step 4 | Push(3) | 2, 3 | 2 |
   | Step 5 | Pop() | 2 (3 removed) | 1 |
   | Step 6 | Push(4) | 2, 4 | 2 |
   | Step 7 | Pop() | 2 (4 removed) | 1 |
   | Step 8 | Pop() | empty (2 removed) | 0 |
   | Step 9 | Push(5) | 5 | **1** |

   Shortcut: there are 5 pushes and 4 pops, so 5 − 4 = 1 element remains. This shortcut works only because no Pop was done on an empty stack. The stack never holds more than 2 elements, so its size limit of 5 is never reached.

   **Why the other options are wrong:**
   - (b) 2 — this is the largest size the stack reaches in the middle (after Step 4 and Step 6), not the size at the end.
   - (c) 3 — the stack never holds 3 elements at any point.
   - (d) 4 — this is the number of Pop operations, not the number of elements left.

   **Remember for the exam:**
   - **Underflow**: Pop on an empty stack. **Overflow**: Push on a full stack.
   - Here there is no underflow and no overflow, so all operations run smoothly (the book asks the same sequence with letters a–e in another question).
   - Elements left = pushes − pops, as long as no underflow happened.
   - Push, Pop and Peek (look at the top without removing it) all take O(1) time.

   </blockquote>
   </details>

79. **Consider the following statements:** *[nipu bhai mcq 730]*  
   (i) First-in-first out types of computations are efficiently supported by STACKS.  
   (ii) Implementing LISTS on linked lists is more efficient than implementing LISTS on an array for almost all the basic LIST operations.  
   (iii) Implementing QUEUES on a circular array is more efficient than implementing QUEUES on a linear array with two indices.  
   (iv) Last-in-first-out type of computations are efficiently supported by QUEUES.  
   Which of the following is correct?  
   (a) (ii) is true  
   (b) (i) and (ii) are true  
   (c) (iii) is true  
   (d) (ii) and (iv) are true  

   answer: c — (iii) is true  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) (iii) is true.** Statement (iii) is true without any doubt, (i) and (iv) are clearly false, and (ii) is only partly true, so (c) is the safest choice here.

   Check each statement:
   - **(i) False.** First-In-First-Out (FIFO) is the rule of a **queue**. A **stack** follows Last-In-First-Out (LIFO).
   - **(ii) Only partly true.** A **linked list** stores items in nodes joined by pointers. It can insert or delete a node by changing a few pointers, with no shifting, and it can grow without a fixed size. But an **array** reaches any item by its index in O(1) time, while a linked list must walk node by node, which takes O(n). So a linked list is not better for *every* basic operation.
   - **(iii) True.** A queue on a **linear array** with two indices (front and rear) keeps moving the rear to the right. Slots freed at the front are never used again, so the queue can report "full" while empty slots exist. A **circular array** wraps the index back to 0 with `rear = (rear + 1) % size`, so every slot is reused.
   - **(iv) False.** LIFO is supported by **stacks**, not queues.

   **Why the other options are wrong:**
   - (a) (ii) is true — (ii) is not fully true, because arrays win at access by index.
   - (b) includes (i), which is false.
   - (d) includes (iv), which is false.

   Note: this is GATE CSE 1996. The original paper printed the option "(ii) and (iii) are true", and its key accepted (ii) as true. In this version that option is missing, so (c) is the answer the book key gives.

   **Remember for the exam:**

   | Structure | Rule | Main uses |
   |---|---|---|
   | Stack | LIFO | recursion, undo, expression conversion, DFS |
   | Queue | FIFO | CPU scheduling, printer jobs, BFS |
   | Circular queue | FIFO, wraps around | buffers; reuses freed slots |

   | Operation | Array | Linked list |
   |---|---|---|
   | Access by index | O(1) | O(n) |
   | Insert/delete at a known place | O(n) (shifting) | O(1) |
   | Size | fixed | grows as needed |

   </blockquote>
   </details>

## Graphs & Graph Theory (37)

1. **What is the maximum number of edges in a simple graph with 5 vertices?** *[nipu bhai mcq 121], [nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 10  
   (c) 15  
   (d) 20

   answer: b — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 10.** A simple graph with n vertices has at most n(n − 1)/2 edges, and for n = 5 that is 5 × 4 / 2 = 10.

   A **simple graph** has no self-loops (an edge from a vertex to itself) and no parallel edges (two edges between the same pair). So each pair of different vertices can have **at most one** edge. The number of pairs from n vertices is "n choose 2":

   $$\binom{n}{2} = \frac{n(n-1)}{2} = \frac{5 \times 4}{2} = 10$$

   The graph that reaches this maximum is the **complete graph** $K_5$, where every vertex joins every other vertex.

   ![Complete graph K5: five vertices with every pair joined, giving 10 edges](images/data-structure-complete-graph-k5.png)
   *Figure: The complete graph K5 has all 10 possible edges. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) 5 is just the number of vertices (it is the edge count of a 5-cycle).
   - (c) 15 = 5 × 6 / 2, which wrongly uses n(n + 1)/2 (that counts self-loops too).
   - (d) 20 = 5 × 4, which counts each edge twice, like a **directed** graph with both directions.

   **Remember for the exam:**

   | Graph on n vertices | Maximum edges |
   |---|---|
   | Simple undirected | n(n − 1)/2 |
   | Simple directed | n(n − 1) |
   | Tree | exactly n − 1 |
   | Complete bipartite $K_{m,n}$ | m × n |

   - Each vertex in $K_n$ has degree n − 1.
   - Number of simple graphs possible on n labelled vertices: $2^{n(n-1)/2}$.

   </blockquote>
   </details>

2. **A graph in which every pair of vertices is connected by an edge is called:** *[nipu bhai mcq 121]*  
   (a) Null Graph  
   (b) Bipartite Graph  
   (c) Complete Graph  
   (d) Directed Graph

   answer: c — Complete Graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Complete Graph.** A complete graph joins **every** pair of distinct vertices with exactly one edge.

   The complete graph on n vertices is written $K_n$. Because every vertex is joined to all the others:
   - each vertex has degree n − 1, so $K_n$ is **(n − 1)-regular**;
   - it has n(n − 1)/2 edges, the most a simple graph can have.

   For example, $K_4$ has 4 × 3 / 2 = 6 edges.

   **Why the other options are wrong:**
   - (a) Null graph: has vertices but **no** edges at all — the opposite of complete.
   - (b) Bipartite graph: vertices split into two groups and edges go only **between** the groups, so vertices in the same group are never joined.
   - (d) Directed graph: just means each edge has a direction; it says nothing about every pair being joined.

   **Remember for the exam:**

   | Graph type | Key property |
   |---|---|
   | Null graph | no edges |
   | Complete graph $K_n$ | every pair joined; n(n − 1)/2 edges |
   | Regular graph | every vertex has the same degree |
   | Bipartite graph | two groups, edges only between groups |
   | Complete bipartite $K_{m,n}$ | every vertex of one group joined to every vertex of the other; m × n edges |
   | Cycle graph $C_n$ | n vertices in a ring; n edges |

   - $K_5$ and $K_{3,3}$ are the two basic **non-planar** graphs (Kuratowski's theorem).

   </blockquote>
   </details>

3. **What is the degree of a vertex?** *[nipu bhai mcq 121]*  
   (a) Number of vertices in the graph  
   (b) Number of edges connected to the vertex  
   (c) Number of cycles in the graph  
   (d) Number of paths from the vertex

   answer: b — Number of edges connected to the vertex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Number of edges connected to the vertex.** The degree of a vertex v, written deg(v), counts the edges that touch v.

   An edge that touches a vertex is said to be *incident* on it. So degree = number of incident edges. Special cases:
   - A **self-loop** (an edge from v back to v) adds **2** to the degree, because both of its ends touch v.
   - A vertex with degree 0 is an **isolated vertex**.
   - A vertex with degree 1 is a **pendant** (or leaf) vertex.

   In a **directed** graph the degree splits into two parts:
   - *in-degree* = number of edges coming **into** the vertex;
   - *out-degree* = number of edges going **out** of it.

   **Why the other options are wrong:**
   - (a) Number of vertices in the graph is called the **order** of the graph.
   - (c) Number of cycles is a property of the whole graph, not of one vertex.
   - (d) Number of paths from a vertex is not a standard measure and can be very large.

   **Remember for the exam:**
   - Handshaking lemma: sum of all degrees = 2 × number of edges.
   - The number of odd-degree vertices is always **even**.
   - Directed graph: sum of in-degrees = sum of out-degrees = number of edges.
   - Every vertex of $K_n$ has degree n − 1; in a k-regular graph every vertex has degree k.

   </blockquote>
   </details>

4. **In any undirected graph, the sum of all vertex degrees equals:** *[nipu bhai mcq 121]*  
   (a) Number of vertices  
   (b) Number of edges  
   (c) Twice the number of edges  
   (d) Square of the number of edges

   answer: c — Twice the number of edges  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Twice the number of edges.** Every edge has two ends, and each end adds 1 to the degree of the vertex it touches, so the degrees add up to 2 × edges.

   This is called the **handshaking lemma**. Think of a party: if each handshake is an edge, every handshake is counted by **two** people. Written as a formula:

   $$\sum_{v \in V} \deg(v) = 2|E|$$

   ![Graph with seven vertices labelled by their degrees 1, 3, 3, 2, 2, 5 and 0, including a self-loop at the degree-5 vertex](images/data-structure-vertex-degrees-loop.svg)
   *Figure: Each vertex is labelled with its degree. Source: Wikimedia Commons.*

   Check with the figure: 1 + 3 + 3 + 2 + 2 + 5 + 0 = 16. The graph has 8 edges (7 normal edges plus 1 self-loop), and 2 × 8 = 16. The self-loop adds 2 to its vertex, which is why that vertex shows degree 5.

   **Why the other options are wrong:**
   - (a) Number of vertices: the figure has 7 vertices but the degree sum is 16.
   - (b) Number of edges: this counts each edge only once, but each edge has two ends.
   - (d) Square of the edges: 8² = 64, far too large; the sum grows linearly with edges.

   **Remember for the exam:**
   - Degree sum is always **even**, so the number of odd-degree vertices is **even**.
   - Number of edges = (sum of degrees) / 2. Example: 10 vertices each of degree 3 → 30 / 2 = 15 edges.
   - A graph where every vertex has odd degree must have an even number of vertices.
   - Directed graph: sum of in-degrees = sum of out-degrees = |E|.

   </blockquote>
   </details>

5. **A tree with n vertices contains how many edges?** *[nipu bhai mcq 121], [nipu bhai mcq clouditorg exam]*  
   (a) n  
   (b) n+1  
   (c) n−1  
   (d) 2n

   answer: c — n−1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) n − 1.** Every tree with n vertices has exactly n − 1 edges.

   A **tree** is a graph that is **connected** (there is a path between every pair of vertices) and **acyclic** (it has no cycle). Why n − 1 edges? Build the tree one vertex at a time: start with 1 vertex and 0 edges. Each new vertex is joined by exactly one edge to the tree so far. After adding the other n − 1 vertices, we have used n − 1 edges.

   - With fewer than n − 1 edges the graph cannot be connected.
   - With more than n − 1 edges it must contain a cycle.

   **Why the other options are wrong:**
   - (a) n edges: one extra edge always creates exactly one cycle, so it is no longer a tree.
   - (b) n + 1 edges: even more edges, so at least two cycles.
   - (d) 2n edges: far too many; such a graph is full of cycles.

   **Remember for the exam:**
   - Any two of these three facts make a graph a tree: connected, acyclic, has n − 1 edges.
   - In a tree there is exactly **one** path between any two vertices.
   - A **forest** (a group of k separate trees) on n vertices has n − k edges.
   - A **spanning tree** of a connected graph with n vertices also has n − 1 edges.
   - Number of labelled trees on n vertices (Cayley's formula): $n^{n-2}$.

   </blockquote>
   </details>

6. **Which graph contains no cycles?** *[nipu bhai mcq 121]*  
   (a) Complete Graph  
   (b) Tree  
   (c) Directed Graph  
   (d) Multigraph

   answer: b — Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Tree.** A tree is defined as a connected graph with **no cycles**, so it is the only option that is always acyclic.

   A **cycle** is a path that starts and ends at the same vertex without repeating any edge. A tree has exactly one path between any two vertices; if there were a cycle, there would be two different paths between some pair, so a tree can never have one.

   **Why the other options are wrong:**
   - (a) Complete graph: every pair is joined, so with 3 or more vertices it is full of cycles (any three vertices form a triangle).
   - (c) Directed graph: may or may not contain cycles. Only a special kind, the **DAG** (Directed Acyclic Graph), is guaranteed to have none.
   - (d) Multigraph: allows parallel edges between the same two vertices, and two parallel edges already form a cycle.

   **Remember for the exam:**

   | Graph | Has cycles? |
   |---|---|
   | Tree | never (connected + acyclic) |
   | Forest | never (acyclic, may be disconnected) |
   | DAG | never (directed + acyclic) |
   | Complete graph $K_n$, n ≥ 3 | always |
   | Cycle graph $C_n$ | exactly one cycle |

   - A tree with n vertices has n − 1 edges; adding any one edge creates exactly one cycle.
   - Cycle detection: DFS in O(V + E); topological sort exists only for a DAG.

   </blockquote>
   </details>

7. **A graph whose vertices can be divided into two disjoint sets such that no two vertices in the same set are adjacent is called:** *[nipu bhai mcq 122]*  
   (a) Complete Graph  
   (b) Bipartite Graph  
   (c) Regular Graph  
   (d) Planar Graph

   answer: b — Bipartite Graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Bipartite Graph.** In a bipartite graph the vertices form two separate groups, and every edge goes from one group to the other, never inside a group.

   Formally, a graph G = (V, E) is **bipartite** if V can be split into two *disjoint* sets U and W (no vertex is in both) so that each edge has one end in U and the other in W.

   ![Bipartite graph with vertex set U = {V1, V2, V3} on the left and V = {V4, V5, V6, V7} on the right, with every edge crossing between the sets](images/data-structure-bipartite-graph.webp)
   *Figure: A bipartite graph; all edges cross from set U to set V. Source: GeeksforGeeks.*

   A simple test: a graph is bipartite **if and only if** it has no cycle of odd length. You can check this with BFS by colouring vertices with two colours so that no edge joins two vertices of the same colour.

   **Why the other options are wrong:**
   - (a) Complete graph: every pair is joined, so vertices in the same group would be adjacent.
   - (c) Regular graph: every vertex has the same degree; this says nothing about two groups.
   - (d) Planar graph: can be drawn on a plane with no edges crossing; again unrelated to two groups.

   **Remember for the exam:**
   - Bipartite ⇔ 2-colourable ⇔ no odd-length cycle.
   - Every tree is bipartite; every even cycle is bipartite; an odd cycle (like a triangle) is not.
   - Complete bipartite graph $K_{m,n}$ has m × n edges; $K_{3,3}$ is non-planar.
   - Uses: job–applicant matching, maximum matching problems.

   </blockquote>
   </details>

8. **A graph is a collection of:** *[nipu bhai mcq 129]*  
   (a) Nodes and edges  
   (b) Trees and edges  
   (c) Arrays and linked lists  
   (d) Stacks and queues

   answer: a — Nodes and edges  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Nodes and edges.** A graph G = (V, E) is made of a set of vertices V (also called nodes) and a set of edges E, where each edge joins a pair of vertices.

   A **graph** is a non-linear data structure used to show connections between things. The vertices are the things (cities, people, computers) and the edges are the links between them (roads, friendships, cables). Edges can be:
   - **undirected** (two-way) or **directed** (one-way, drawn as arrows);
   - **weighted** (they carry a number like distance or cost) or unweighted.

   **Why the other options are wrong:**
   - (b) Trees and edges: a tree is itself a special kind of graph, not a building block of one.
   - (c) Arrays and linked lists: these are ways to **store** a graph in memory (adjacency matrix, adjacency list), not what a graph is.
   - (d) Stacks and queues: these are used in graph **traversals** (DFS uses a stack, BFS uses a queue), not parts of a graph.

   **Remember for the exam:**

   | Representation | Space | Best for |
   |---|---|---|
   | Adjacency matrix | O(V²) | dense graphs, fast edge check O(1) |
   | Adjacency list | O(V + E) | sparse graphs |

   - BFS uses a **queue**; DFS uses a **stack** (or recursion). Both take O(V + E) with an adjacency list.
   - A tree is a connected graph with no cycles.

   </blockquote>
   </details>

9. **In a connected graph with n vertices and n – 1 edges, the graph must be:** *[nipu bhai mcq 129]*  
   (a) A tree  
   (b) A DAG  
   (c) A cycle  
   (d) A complete graph

   answer: a — A tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A tree.** A connected graph with n vertices and exactly n − 1 edges can have no cycle, so it is a tree.

   A **tree** is a graph that is connected and has no cycle. Two facts work together here:
   - A connected graph on n vertices needs **at least** n − 1 edges.
   - If a connected graph had a cycle, we could delete one edge of that cycle and it would stay connected. Then it would be connected with fewer than n − 1 edges, which is impossible.

   So a connected graph with exactly n − 1 edges must be acyclic, and connected + acyclic = tree.

   **Why the other options are wrong:**
   - (b) A DAG: a DAG is a **directed** acyclic graph; the question is about an ordinary (undirected) connected graph. Also, a DAG does not need to be connected or have n − 1 edges.
   - (c) A cycle: a cycle on n vertices has **n** edges, not n − 1.
   - (d) A complete graph: has n(n − 1)/2 edges, which equals n − 1 only when n ≤ 2.

   **Remember for the exam:**
   For a graph with n vertices, any **two** of these imply the third, and then it is a tree:
   - it is connected;
   - it has no cycle;
   - it has n − 1 edges.

   Other tree facts:
   - Exactly one path between any two vertices.
   - Removing any edge disconnects it; adding any edge creates exactly one cycle.
   - A spanning tree of any connected graph with n vertices has n − 1 edges.

   </blockquote>
   </details>

10. **Which of the following abstract data types can be used to represent a many to many relation?** *[nipu bhai mcq 131]*  
   (a) Tree  
   (b) Stack  
   (c) Graph  
   (d) Queue

   answer: c — Graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Graph.** In a graph, any vertex can be joined to any number of other vertices, so it can show a *many-to-many* relation.

   A *relation* tells us which items are linked. In a many-to-many relation, one item can be linked to many items, and each of those can also be linked to many items. Example: students and courses. One student takes many courses, and one course has many students. A graph stores items as *vertices* (nodes) and links as *edges*. There is no rule about how many edges a vertex may have, so a graph fits this relation naturally.

   **Why the other options are wrong:**
   - **(a) Tree** – every node except the root has exactly one parent. That is a *one-to-many* (parent to children) relation.
   - **(b) Stack** – a linear list where items are added and removed at one end (LIFO). Each item has at most one item before and after it.
   - **(d) Queue** – also linear (FIFO). It shows order, not many-to-many links.

   **Remember for the exam:**

   | Data structure | Relation it models | Type |
   |---|---|---|
   | Array, linked list, stack, queue | one-to-one (each item has one next item) | Linear |
   | Tree | one-to-many (one parent, many children) | Non-linear, hierarchical |
   | Graph | many-to-many | Non-linear, network |

   - A tree is a special graph: connected, no cycle, and n − 1 edges for n nodes.
   - Graphs are used for road maps, social networks, computer networks and web links.

   </blockquote>
   </details>

11. **The eccentricity of node labeled 5 in the graph in the figure** *[nipu bhai mcq 167]*  
   (a) 6  
   (b) 7  
   (c) 3  
   (d) 4

   answer: b — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 7 (book's key).** The *eccentricity* of a vertex is its largest shortest-path distance to any other vertex. In the book's figure, the vertex farthest from node 5 is 7 steps away.

   **How to find eccentricity:**
   - *Distance* d(u, v) is the number of edges on the shortest path from u to v.
   - From the given vertex, find the distance to every other vertex. A BFS (breadth-first search) from that vertex gives all these distances in one run.
   - The largest of these distances is the eccentricity: e(v) = max d(v, u) over all u.

   So eccentricity asks: "How far is the farthest vertex from me?" A vertex at the edge of the graph has a large eccentricity. A vertex in the middle has a small one.

   **Note:** The figure for this question is missing from this bank, so the value 7 is taken from the book's answer key. The method above is what you use on any figure given in the exam.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Distance d(u, v) | Edges on the shortest path from u to v |
   | Eccentricity e(v) | Largest distance from v to any vertex |
   | Radius | Smallest eccentricity in the graph |
   | Diameter | Largest eccentricity in the graph |
   | Center | Vertex (or vertices) whose eccentricity equals the radius |
   | Periphery | Vertices whose eccentricity equals the diameter |

   - For any connected graph: radius ≤ diameter ≤ 2 × radius.
   - In a tree, the center is always one vertex or two adjacent vertices.

   </blockquote>
   </details>

12. **The center of the graph in above questions is the node labeled** *[nipu bhai mcq 167]*  
   (a) 1  
   (b) 3  
   (c) 2  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4 (book's key).** The *center* of a graph is the vertex with the smallest eccentricity. In the book's figure that vertex is node 4.

   **What the center means:**
   - The *eccentricity* of a vertex is the distance to the vertex farthest from it.
   - Find the eccentricity of every vertex. The smallest value is called the *radius* of the graph.
   - Every vertex whose eccentricity equals the radius is in the *center*. It is the "middle" of the graph: from there, the farthest vertex is as close as possible.

   A real-life use: if you want to build a fire station so that the farthest house is as near as possible, you put it at the center of the road graph.

   **Note:** The figure for this question is missing from this bank, so node 4 is taken from the book's answer key. In the exam, compute the eccentricity of each vertex and pick the smallest.

   **Remember for the exam:**
   - Center = minimum eccentricity. Periphery = maximum eccentricity.
   - Radius = minimum eccentricity. Diameter = maximum eccentricity.
   - A graph can have more than one center vertex.
   - A tree has a center of exactly one vertex or two adjacent vertices. You find it by removing all leaves again and again until one or two vertices remain.
   - Eccentricity of every vertex can be found by running BFS from each vertex, O(V × (V + E)) in total for an unweighted graph.

   </blockquote>
   </details>

13. **Consider the graph in:** *[nipu bhai mcq 168]*  
   Which of the following is a valid strong component?

   (a) a, c, d  
   (b) a, b, d  
   (c) b, c, d  
   (d) a, b, c

   answer: d — a, b, c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) a, b, c (book's key).** In the book's figure, a, b and c lie on one directed cycle, so each of them can reach the other two. That makes them a strongly connected component.

   A *directed graph* has edges with a direction (arrows). A *strongly connected component* (SCC) is a largest group of vertices in which every vertex can reach every other vertex by following the arrows. "Largest" means you cannot add one more vertex and keep this property. A directed cycle such as a → b → c → a is the simplest example: going round the cycle takes you from any vertex to any other.

   The other three sets each include d. In the book's figure, d cannot both reach and be reached from the other vertices, so any set containing d fails the "every vertex reaches every other" test.

   ![Directed graph with seven vertices split into two strongly connected components: {1, 2, 3, 4} and {5, 6, 7}](images/data-structure-strongly-connected-components.webp)
   *Figure: Each dotted circle is one strongly connected component. Source: GeeksforGeeks.*

   **Note:** The figure for this question is missing from this bank; the answer follows the book's key.

   **Remember for the exam:**
   - SCCs exist only in **directed** graphs. In undirected graphs we just say *connected components*.
   - Every vertex belongs to exactly one SCC. A single vertex can be an SCC by itself.
   - If you shrink each SCC to one node, the result is a DAG (directed acyclic graph).
   - Algorithms: **Kosaraju** (two DFS passes, second on the reversed graph) and **Tarjan** (one DFS with low-link values). Both run in O(V + E).
   - Reversing every edge does not change the SCCs.

   </blockquote>
   </details>

14. **The minimum number of colors needed to color a graph having n (> 3) vertices and 2 edges is** *[nipu bhai mcq 168]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** A graph with only 2 edges cannot contain a cycle at all, so it is bipartite, and every bipartite graph with at least one edge needs exactly 2 colours.

   *Graph colouring* means giving each vertex a colour so that the two ends of every edge get different colours. The smallest number of colours needed is the *chromatic number*, written χ(G).

   **Why 2 is enough and needed:**
   - The smallest cycle needs 3 edges (a triangle). With only 2 edges, there is no cycle, so the graph is a *forest* (a set of trees) plus isolated vertices.
   - A tree can always be coloured with 2 colours: colour the levels alternately.
   - Since the graph has at least one edge, its two ends must differ, so 1 colour is not enough.

   **Why the other options are wrong:**
   - **(a) 4** and **(b) 3** – these are needed only when the graph has odd cycles or dense parts; 2 edges cannot form even a triangle.
   - **(d) 1** – one colour works only for a graph with no edges at all.

   **Remember for the exam:**

   | Graph | Chromatic number |
   |---|---|
   | No edges (null graph) | 1 |
   | Tree or forest with ≥ 1 edge | 2 |
   | Bipartite graph with ≥ 1 edge | 2 |
   | Cycle with even length | 2 |
   | Cycle with odd length | 3 |
   | Complete graph Kₙ | n |
   | Any planar graph | at most 4 (Four Colour Theorem) |

   </blockquote>
   </details>

15. **The number of edges in a regular graph of degree d and n vertices is** *[nipu bhai mcq 168]*  
   (a) Maximum of n, d  
   (b) n + d  
   (c) nd  
   (d) nd/2

   answer: d — nd/2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) nd/2.** Each of the n vertices has degree d, so the degrees add up to nd. Every edge is counted twice in that sum (once at each end), so the number of edges is nd/2.

   A *regular graph* is a graph where every vertex has the same degree. If that degree is d, it is called *d-regular*. The *degree* of a vertex is the number of edges touching it.

   **Step-by-step:**
   - Sum of all degrees = n × d.
   - **Handshaking lemma:** sum of all degrees = 2 × (number of edges), because each edge has two ends.
   - So 2E = nd, which gives **E = nd/2**.

   Example: a cycle of 5 vertices is 2-regular, so E = 5 × 2 / 2 = 5. The complete graph K₄ is 3-regular, so E = 4 × 3 / 2 = 6.

   **Why the other options are wrong:**
   - **(a) max(n, d)**, **(b) n + d** – these do not come from any counting rule.
   - **(c) nd** – this counts every edge twice.

   **Remember for the exam:**
   - Handshaking lemma: Σ deg(v) = 2E, so the degree sum is always even.
   - The number of odd-degree vertices is always even.
   - A d-regular graph on n vertices exists only if nd is even (for example, no 3-regular graph on 5 vertices).
   - The complete graph Kₙ is (n − 1)-regular, so it has n(n − 1)/2 edges.
   - A cycle Cₙ is 2-regular and has n edges.

   </blockquote>
   </details>

16. **The maximum number of edges in n-nodes undirected graph without self loops is** *[nipu bhai mcq 169], [nipu bhai mcq 658]*  
   (a) n$^2$  
   (b) $\frac{n(n-1)}{2}$  
   (c) n – 1  
   (d) $\frac{(n+1)(n)}{2}$

   answer: b — $\frac{n(n-1)}{2}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n(n − 1)/2.** In a simple undirected graph, each pair of different vertices can have at most one edge, and there are n(n − 1)/2 such pairs.

   A *self loop* is an edge from a vertex to itself. Without self loops and without parallel edges, every edge is fixed by choosing 2 different vertices. The number of ways to choose 2 out of n is the combination:

   $\binom{n}{2} = \frac{n(n-1)}{2}$

   A graph that has all these edges is the *complete graph* Kₙ. Example: n = 5 gives 5 × 4 / 2 = 10 edges.

   **Why the other options are wrong:**
   - **(a) n²** – this counts ordered pairs and includes self loops; it is the size of the adjacency matrix, not the edge count.
   - **(c) n − 1** – that is the number of edges in a tree, the *minimum* for a connected graph.
   - **(d) n(n + 1)/2** – this is the count if self loops were allowed (n(n − 1)/2 pairs + n loops).

   **Remember for the exam:**

   | Graph type (n vertices) | Maximum edges |
   |---|---|
   | Simple undirected | n(n − 1)/2 |
   | Simple directed (no self loops) | n(n − 1) |
   | Undirected with self loops | n(n + 1)/2 |
   | Tree | exactly n − 1 |
   | Simple planar (n ≥ 3) | 3n − 6 |

   - Number of possible simple graphs on n labelled vertices = 2^(n(n − 1)/2).

   </blockquote>
   </details>

17. **The minimum number of edges in a connected cyclic graph on n vertices is** *[nipu bhai mcq 173]*  
   (a) n – 1  
   (b) n  
   (c) n + 1  
   (d) None of these

   answer: b — n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) n.** A connected graph on n vertices needs at least n − 1 edges, and with exactly n − 1 it is a tree, which has no cycle. Adding one more edge always creates a cycle, so the minimum for a connected *cyclic* graph is n.

   **Key ideas:**
   - *Connected* means there is a path between every pair of vertices.
   - *Cyclic* means the graph has at least one cycle (a path that starts and ends at the same vertex).
   - A *tree* is a connected graph with no cycle. A tree on n vertices always has exactly n − 1 edges.
   - If you add any extra edge between two vertices of a tree, there is now a second path between them, so a cycle appears.

   Example: with 4 vertices, a path A–B–C–D has 3 edges and no cycle. Add the edge D–A and you get a 4-cycle with 4 edges. You cannot make a connected graph with a cycle using only 3 edges on 4 vertices.

   **Why the other options are wrong:**
   - **(a) n − 1** – this is exactly a tree, which has no cycle.
   - **(c) n + 1** – possible, but not the minimum.
   - **(d) None of these** – n is correct.

   **Remember for the exam:**
   - Connected graph: minimum edges = n − 1 (a tree).
   - Tree + 1 edge = exactly one cycle (a *unicyclic* graph).
   - A connected graph with E edges and V vertices has E − V + 1 independent cycles (the *cyclomatic number*).
   - A forest with k trees on n vertices has n − k edges.

   </blockquote>
   </details>

18. **Graph edges (undirected): A-B, A-C, B-D, C-D, D-E. Neighbours are visited alphabetically. The BFS order from A is** *[nipu bhai mcq clouditorg exam]*  
   (a) A D B C E  
   (b) A B C D E  
   (c) A B D C E  
   (d) A C B D E

   answer: b — A B C D E  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A B C D E.** BFS visits vertices level by level: first A, then all neighbours of A (B, C), then their new neighbours (D), then E.

   *Breadth-first search* (BFS) uses a **queue** (first in, first out). It takes a vertex from the front, and adds all its unvisited neighbours to the back. Here, neighbours are added in alphabetical order.

   Adjacency (alphabetical): A: B, C · B: A, D · C: A, D · D: B, C, E · E: D

   **Trace:**

   | Step | Remove from queue | Unvisited neighbours added | Queue after | Visited order |
   |---|---|---|---|---|
   | Start | – | A | [A] | – |
   | Step 1 | A | B, C | [B, C] | A |
   | Step 2 | B | D | [C, D] | A B |
   | Step 3 | C | none (D already seen) | [D] | A B C |
   | Step 4 | D | E | [E] | A B C D |
   | Step 5 | E | none | [] | A B C D E |

   **Why the other options are wrong:**
   - **(a) A D B C E** – D is not a neighbour of A, so it cannot come second.
   - **(c) A B D C E** – this goes deep from B to D before C; that is DFS, not BFS.
   - **(d) A C B D E** – C comes before B, which breaks the alphabetical rule.

   **Remember for the exam:**
   - BFS → queue, level-order, finds the shortest path (fewest edges) in an unweighted graph.
   - DFS → stack (or recursion), goes deep first, then backtracks.
   - Both take O(V + E) time with an adjacency list, O(V²) with an adjacency matrix.
   - BFS on a tree gives the *level-order traversal*.

   </blockquote>
   </details>

19. **For the same graph (A-B, A-C, B-D, C-D, D-E, alphabetical neighbours), the DFS order from A is** *[nipu bhai mcq clouditorg exam]*  
   (a) A B D C E  
   (b) A C D B E  
   (c) A B C D E  
   (d) A B D E C

   answer: a — A B D C E  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A B D C E.** DFS goes as deep as it can first: A → B → D → C. C has no unvisited neighbour, so it backtracks to D and then visits E.

   *Depth-first search* (DFS) uses a **stack**, usually the call stack of recursion. At each vertex it moves to the first unvisited neighbour (alphabetical here). When a vertex has no unvisited neighbour, it *backtracks* (goes back) to the previous vertex.

   Adjacency (alphabetical): A: B, C · B: A, D · C: A, D · D: B, C, E · E: D

   **Trace:**
   - Visit **A**. First unvisited neighbour is B.
   - Visit **B**. Its neighbours are A (visited) and D. Go to D.
   - Visit **D**. Its neighbours are B (visited), C, E. First unvisited is C.
   - Visit **C**. Its neighbours A and D are visited. Backtrack to D.
   - Back at D, next unvisited neighbour is E. Visit **E**.
   - Order: **A B D C E**.

   **Why the other options are wrong:**
   - **(b) A C D B E** – goes to C first, but B comes before C alphabetically.
   - **(c) A B C D E** – this is the BFS order (level by level).
   - **(d) A B D E C** – at D, C comes before E alphabetically, so C must be visited first.

   **Remember for the exam:**

   | | BFS | DFS |
   |---|---|---|
   | Data structure | Queue (FIFO) | Stack (LIFO) / recursion |
   | Order | Level by level | Deep first, then backtrack |
   | Shortest path (unweighted) | Yes | No |
   | Uses | Shortest path, level order | Topological sort, cycle detection, SCC |
   | Time (adjacency list) | O(V + E) | O(V + E) |

   </blockquote>
   </details>

20. **A graph has 1000 vertices and 2000 edges. Which representation is more space efficient?** *[nipu bhai mcq clouditorg exam]*  
   (a) Both use equal space  
   (b) Adjacency list  
   (c) Incidence matrix only  
   (d) Adjacency matrix

   answer: b — Adjacency list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Adjacency list.** An adjacency list needs space for V + E entries, about 1,000 + 2 × 2,000 = 5,000. An adjacency matrix needs V² = 1,000,000 cells.

   **The two common ways to store a graph:**
   - **Adjacency matrix** – a V × V table. Cell [i][j] is 1 if there is an edge from i to j, else 0. It always uses V² cells, even if most of them are 0.
   - **Adjacency list** – an array of V lists. List i holds only the actual neighbours of vertex i. In an undirected graph each edge appears twice (once in each end's list), so the space is O(V + 2E) = O(V + E).

   Here the graph is *sparse*: 2,000 edges is tiny compared with the maximum possible 1000 × 999 / 2 ≈ 500,000. So almost all matrix cells would be 0, wasting memory. The list stores only the edges that really exist.

   ![Adjacency matrix of a 5-vertex undirected graph, a 5 by 5 grid of 0s and 1s](images/data-structure-adjacency-matrix-example.png)
   *Figure: Adjacency matrix of a small graph. Source: GeeksforGeeks.*

   ![Adjacency list of the same 5-vertex graph, each vertex pointing to a linked list of its neighbours](images/data-structure-adjacency-list-example.png)
   *Figure: Adjacency list of the same graph. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Both equal** – 1,000,000 cells vs about 5,000 entries.
   - **(c) Incidence matrix** – a V × E table, 1,000 × 2,000 = 2,000,000 cells, even worse.
   - **(d) Adjacency matrix** – O(V²), good only for dense graphs.

   **Remember for the exam:**

   | Operation | Adjacency matrix | Adjacency list |
   |---|---|---|
   | Space | O(V²) | O(V + E) |
   | Check if edge (u, v) exists | O(1) | O(degree of u) |
   | Find all neighbours of u | O(V) | O(degree of u) |
   | Best for | Dense graphs | Sparse graphs |

   </blockquote>
   </details>

21. **An undirected graph has degree sequence 3, 3, 2, 2, 2. How many edges does it have?** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 12  
   (c) 7  
   (d) 5

   answer: a — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 6.** The degrees add up to 3 + 3 + 2 + 2 + 2 = 12. Each edge adds 2 to this sum, so the number of edges is 12 / 2 = 6.

   The *degree* of a vertex is the number of edges touching it. A *degree sequence* lists the degrees of all vertices.

   **Handshaking lemma:** In any undirected graph, the sum of all degrees equals twice the number of edges:

   $\sum \deg(v) = 2E$

   The reason is simple: each edge has two ends, and each end adds 1 to the degree of one vertex.

   **Step-by-step:**
   - Sum = 3 + 3 + 2 + 2 + 2 = 12
   - 2E = 12
   - E = 6

   A possible graph: a 5-cycle (5 edges, every vertex has degree 2) plus one chord between two vertices, which raises those two to degree 3. That is 6 edges.

   **Why the other options are wrong:**
   - **(b) 12** – this is the degree sum; it forgets to divide by 2.
   - **(c) 7** and **(d) 5** – would give degree sums of 14 and 10, not 12.

   **Remember for the exam:**
   - Degree sum is always even.
   - The number of odd-degree vertices is always even (here two vertices have odd degree 3).
   - A sequence with an odd sum can never be a degree sequence.
   - In a directed graph: sum of in-degrees = sum of out-degrees = E.
   - To check if a sequence can be a simple graph, use the *Havel–Hakimi* test.

   </blockquote>
   </details>

22. **The DAG has edges A→B, A→C, B→D, C→D. How many valid topological orders does it have?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 1

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2.** A must come first and D must come last. B and C have no edge between them, so they can appear in either order: **A B C D** and **A C B D**.

   A *topological order* (topological sort) of a DAG (directed acyclic graph) is a list of all vertices such that for every edge u → v, u comes before v. It is like a list of tasks where each task appears after the tasks it depends on.

   **Working it out:**
   - A has no incoming edge, and edges go A → B and A → C, so A must be first.
   - D has edges coming from B and C, so D must come after both, i.e. last.
   - Between B and C there is no edge, so there is no rule about their order.
   - So there are 2! = 2 orders: A B C D and A C B D.

   **Why the other options are wrong:**
   - **(b) 3** and **(c) 4** – only B and C are free to swap; no other order follows all the edges.
   - **(d) 1** – a DAG has exactly one topological order only when it has a path through all vertices (a Hamiltonian path), which this graph does not have (no B–C edge).

   **Remember for the exam:**
   - Topological sort exists **only for DAGs**. A graph with a cycle has none.
   - Two methods, both O(V + E): **Kahn's algorithm** (BFS, repeatedly remove a vertex with in-degree 0, uses a queue) and **DFS-based** (push a vertex to a stack after all its descendants finish, then reverse).
   - If Kahn's algorithm cannot remove all vertices, the graph has a cycle.
   - Uses: task scheduling, course prerequisites, build order (make files), compilers.

   </blockquote>
   </details>

23. **A graph contains a cycle of length 5. Which statement is true?** *[nipu bhai mcq clouditorg exam]*  
   (a) It is not bipartite  
   (b) It has no spanning tree  
   (c) It is bipartite  
   (d) It is a tree

   answer: a — It is not bipartite  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It is not bipartite.** A graph is bipartite if and only if it has no odd-length cycle. A cycle of length 5 is odd, so the graph cannot be bipartite.

   A *bipartite graph* is a graph whose vertices can be split into two groups, U and V, so that every edge goes from U to V. No edge joins two vertices of the same group. This is the same as saying the graph can be coloured with 2 colours.

   **Why an odd cycle breaks it:** Walk round the cycle and colour the vertices alternately: red, blue, red, blue, red. In a 5-cycle the 5th vertex is red, and it is joined back to the 1st vertex, which is also red. Two neighbours share a colour, so 2 colours are not enough.

   ![Bipartite graph: two groups U and V, with every edge going from a vertex in U to a vertex in V](images/data-structure-bipartite-graph-two-sets.png)
   *Figure: A bipartite graph; edges only go between the two groups. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **(b) It has no spanning tree** – every connected graph has a spanning tree, cycle or not.
   - **(c) It is bipartite** – impossible with an odd cycle.
   - **(d) It is a tree** – a tree has no cycle at all.

   **Remember for the exam:**
   - Bipartite ⇔ no odd cycle ⇔ 2-colourable.
   - Every tree is bipartite. Every even cycle is bipartite.
   - Test it with BFS or DFS by colouring neighbours with the opposite colour, in O(V + E).
   - Complete bipartite graph K(m, n) has m × n edges. A bipartite graph on n vertices has at most n²/4 edges.

   </blockquote>
   </details>

24. **What is the maximum number of edges in a simple graph with 8 vertices?** *[nipu bhai mcq clouditorg exam]*  
   (a) 56  
   (b) 64  
   (c) 8  
   (d) 28

   answer: d — 28  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 28.** A simple graph on n vertices can have at most n(n − 1)/2 edges. For n = 8: 8 × 7 / 2 = 28.

   A *simple graph* has no self loops (edge from a vertex to itself) and no parallel edges (two edges between the same pair). So each edge is just a choice of 2 different vertices, and every pair can be used at most once:

   $\binom{8}{2} = \frac{8 \times 7}{2} = 28$

   The graph that uses all 28 edges is the *complete graph* K₈.

   **Why the other options are wrong:**
   - **(a) 56** – that is 8 × 7, the maximum for a *directed* graph (each pair can have two edges, one each way).
   - **(b) 64** – that is 8², the number of cells in the adjacency matrix, including self loops.
   - **(c) 8** – far too few; even a cycle on 8 vertices has 8 edges.

   **Remember for the exam:**

   | n | Max edges n(n − 1)/2 |
   |---|---|
   | 4 | 6 |
   | 5 | 10 |
   | 6 | 15 |
   | 7 | 21 |
   | 8 | 28 |
   | 10 | 45 |

   - Directed simple graph: n(n − 1). Tree: n − 1. Planar simple graph: 3n − 6.

   </blockquote>
   </details>

25. **The number of spanning trees for a complete graph with six vertices is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1296  
   (b) 216  
   (c) 36  
   (d) 720

   answer: a — 1296  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1296.** By Cayley's formula, the complete graph Kₙ has n^(n − 2) spanning trees. For n = 6: 6⁴ = 1296.

   A *spanning tree* of a connected graph is a tree that contains **all** its vertices and only some of its edges, with no cycle. A *complete graph* Kₙ has an edge between every pair of vertices.

   **Cayley's formula:** the number of different trees on n labelled vertices is n^(n − 2). Since Kₙ contains every possible edge, every such tree is a spanning tree of Kₙ.

   **Calculation:** 6^(6 − 2) = 6⁴ = 6 × 6 × 6 × 6 = 36 × 36 = **1296**.

   **Why the other options are wrong:**
   - **(b) 216** – that is 6³, using the wrong power.
   - **(c) 36** – that is 6², again the wrong power.
   - **(d) 720** – that is 6! (6 factorial), not related to spanning trees.

   **Remember for the exam:**

   | n | Spanning trees of Kₙ = n^(n − 2) |
   |---|---|
   | 3 | 3 |
   | 4 | 16 |
   | 5 | 125 |
   | 6 | 1296 |

   - Every spanning tree of a graph with V vertices has exactly V − 1 edges.
   - A tree has exactly 1 spanning tree (itself). A cycle Cₙ has n spanning trees.
   - For a general graph, use *Kirchhoff's matrix-tree theorem*.
   - Complete bipartite K(m, n) has m^(n − 1) × n^(m − 1) spanning trees.

   </blockquote>
   </details>

26. **Which data structure is used to traverse a graph by breadth-first search (BFS)?** *[nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

   answer: d — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Queue.** BFS visits vertices level by level, and a queue (first in, first out) makes sure the vertices found first are processed first.

   *Breadth-first search* (BFS) starts at one vertex, visits all its neighbours, then all the neighbours of those neighbours, and so on. To keep this "nearest first" order, it needs a structure where the oldest added item comes out first. That is exactly a *queue*.

   **How BFS uses the queue:**
   - Put the start vertex in the queue and mark it visited.
   - Remove the front vertex. Add each of its unvisited neighbours to the back and mark them visited.
   - Repeat until the queue is empty.

   Because all vertices at distance 1 enter the queue before any vertex at distance 2, the traversal moves outward one level at a time.

   **Why the other options are wrong:**
   - **(a) Stack** – last in, first out. It makes the search go deep first; that is DFS.
   - **(b) Set** – can store visited vertices, but has no order, so it cannot control the traversal.
   - **(c) List** – a general container; the BFS rule needs the FIFO behaviour of a queue specifically.

   **Remember for the exam:**
   - BFS → Queue. DFS → Stack (or recursion).
   - Level-order traversal of a tree → Queue.
   - BFS finds the shortest path (fewest edges) in an unweighted graph.
   - Dijkstra's algorithm → priority queue (min-heap).
   - Time: O(V + E) with adjacency list, O(V²) with adjacency matrix.

   </blockquote>
   </details>

27. **What is the maximum number of edges in a spanning tree of a connected graph with 'V' vertices and 'E' edges?** *[nipu bhai mcq clouditorg exam]*  
   (a) V  
   (b) V - 1  
   (c) E - 1  
   (d) V + E

   answer: b — V - 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) V − 1.** Every spanning tree of a connected graph with V vertices has exactly V − 1 edges, no matter how many edges E the original graph has. So V − 1 is both the maximum and the minimum.

   A *spanning tree* is a subgraph that includes **all V vertices**, is **connected**, and has **no cycle**. Any tree on V vertices has exactly V − 1 edges:
   - With fewer than V − 1 edges, some vertex is cut off, so it is not connected.
   - With more than V − 1 edges, a cycle appears, so it is not a tree.

   So the number of edges in a spanning tree depends only on V, not on E.

   ![All labelled trees on 2, 3 and 4 vertices; each tree on n vertices has n minus 1 edges](images/data-structure-cayley-labeled-trees-2-4.png)
   *Figure: All trees on 2, 3 and 4 labelled vertices. Each has exactly n − 1 edges. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **(a) V** – V edges on V vertices always form a cycle.
   - **(c) E − 1** – depends on the original graph, but a spanning tree's size does not.
   - **(d) V + E** – more edges than the graph even has.

   **Remember for the exam:**
   - Spanning tree: V vertices, V − 1 edges, no cycle, connected.
   - Edges to remove from a connected graph to get a spanning tree = E − V + 1.
   - Only connected graphs have spanning trees. A disconnected graph has a *spanning forest*.
   - *Minimum spanning tree* (MST): the spanning tree with the least total edge weight; found by **Kruskal's** or **Prim's** algorithm.
   - Kₙ has n^(n − 2) spanning trees (Cayley's formula).

   </blockquote>
   </details>

28. **In a connected bipartite graph, what is the minimum length of an odd cycle?** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 1  
   (d) Odd cycles do not exist

   answer: d — Odd cycles do not exist  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Odd cycles do not exist.** A bipartite graph never contains a cycle of odd length, so there is no "minimum odd cycle" to measure.

   A *bipartite graph* splits its vertices into two groups so that every edge goes between the groups, never inside one group.

   **Why every cycle must be even:** Walk along any cycle. Each edge takes you from one group to the other. To come back to your starting vertex, you must be in your starting group again, which needs an even number of steps. So every cycle in a bipartite graph has even length (4, 6, 8, …).

   The rule also works backwards: if a graph has no odd cycle, it is bipartite. So "bipartite" and "no odd cycle" mean the same thing.

   **Why the other options are wrong:**
   - **(a) 3** – a triangle is an odd cycle; a graph with a triangle is not bipartite.
   - **(b) 5** – also odd, so also impossible.
   - **(c) 1** – a cycle of length 1 is a self loop, which joins a vertex to its own group; not allowed.

   **Remember for the exam:**
   - Bipartite ⇔ no odd cycle ⇔ 2-colourable (chromatic number 2 if it has an edge).
   - Shortest possible cycle in a bipartite graph = 4.
   - All trees, all even cycles and all grid graphs are bipartite.
   - K(m, n) = complete bipartite graph, m × n edges. K(3, 3) is non-planar.
   - Check with BFS/DFS 2-colouring in O(V + E).

   </blockquote>
   </details>

29. **A complete graph with 4 vertices has how many distinct spanning trees?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 24

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 16.** By Cayley's formula, the complete graph Kₙ has n^(n − 2) spanning trees. For n = 4: 4² = 16.

   A *spanning tree* uses all the vertices of a graph and just enough edges (V − 1) to connect them without a cycle. The *complete graph* K₄ has 4 vertices and all 6 possible edges.

   **Cayley's formula:** the number of trees on n labelled vertices is n^(n − 2). Because K₄ has every possible edge, every one of these trees is a spanning tree of K₄.

   **Calculation:** 4^(4 − 2) = 4² = **16**.

   You can also see it in the figure: the bottom part shows all 16 trees on 4 labelled vertices. Each has 3 edges.

   ![All labelled trees on 2, 3 and 4 vertices: 1 tree, 3 trees and 16 trees](images/data-structure-cayley-labeled-trees-2-4.png)
   *Figure: All trees on 2, 3 and 4 labelled vertices (1, 3 and 16 of them). Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **(a) 4** – that is 4¹, the wrong power.
   - **(b) 8** – no formula gives 8 here.
   - **(d) 24** – that is 4! (factorial), not related.

   **Remember for the exam:**
   - Kₙ → n^(n − 2) spanning trees: K₃ = 3, K₄ = 16, K₅ = 125, K₆ = 1296.
   - Each spanning tree has n − 1 edges.
   - For other graphs, use *Kirchhoff's matrix-tree theorem* (determinant of the Laplacian with one row and column removed).
   - A cycle Cₙ has n spanning trees (remove any one edge).

   </blockquote>
   </details>

30. **Which graph traversal can detect cycles in an undirected graph using parent tracking?** *[nipu bhai mcq clouditorg exam]*  
   (a) BFS  
   (b) DFS  
   (c) Both BFS and DFS  
   (d) None

   answer: c — Both BFS and DFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both BFS and DFS.** In an undirected graph, both traversals can find a cycle by remembering each vertex's *parent* (the vertex it was reached from).

   **The idea:** In an undirected graph, every edge u–v is seen from both ends. So when we stand at v, we always see u (its parent) as an already visited neighbour. That is not a cycle; it is the same edge. But if v has a visited neighbour that is **not** its parent, then there are two different paths to that neighbour, which means a cycle.

   **DFS version:** Call DFS(v, parent). For each neighbour w of v: if w is not visited, call DFS(w, v). If w is visited and w ≠ parent, a cycle is found.

   **BFS version:** Store the parent of each vertex when you add it to the queue. When you take v from the queue and see a neighbour w that is already visited and w ≠ parent[v], a cycle is found.

   Both run in O(V + E) time.

   **Why the other options are wrong:**
   - **(a) BFS only** and **(b) DFS only** – each is incomplete; both work.
   - **(d) None** – both clearly can do it.

   **Remember for the exam:**

   | Graph | How to detect a cycle |
   |---|---|
   | Undirected | BFS or DFS with parent tracking; or Union-Find (Disjoint Set) |
   | Directed | DFS with a *recursion stack* (a back edge means a cycle); or Kahn's topological sort (if not all vertices are removed, there is a cycle) |

   - Parent tracking does **not** work for directed graphs; there you need the recursion-stack (colour) method.
   - A connected undirected graph with E ≥ V has a cycle.

   </blockquote>
   </details>

31. **What is the maximum number of edges in a simple graph with 6 vertices?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 15  
   (b) 6  
   (c) 12  
   (d) 30

   answer: a — 15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 15.** A simple graph on n vertices has at most n(n − 1)/2 edges. For n = 6: 6 × 5 / 2 = 15.

   A *simple graph* has no self loops and no two edges between the same pair of vertices. So each edge is a pair of 2 different vertices, and the number of such pairs is:

   $\binom{6}{2} = \frac{6 \times 5}{2} = 15$

   The graph with all 15 edges is the complete graph K₆.

   **Why the other options are wrong:**
   - **(b) 6** – that is just the number of vertices (a 6-cycle has 6 edges, but more are possible).
   - **(c) 12** – no formula gives 12 here.
   - **(d) 30** – that is 6 × 5, the maximum for a *directed* graph, where u → v and v → u count separately.

   **Remember for the exam:**
   - Undirected simple: n(n − 1)/2. Directed simple: n(n − 1).
   - Tree: n − 1. Simple planar (n ≥ 3): at most 3n − 6 (12 for n = 6).
   - Complete graph Kₙ is (n − 1)-regular; K₆ has degree 5 at each vertex, and 6 × 5 / 2 = 15 by the handshaking lemma.

   </blockquote>
   </details>

32. **Which data structure is used for Breadth First Traversal of a graph?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Queue  
   (b) Stack  
   (c) Array  
   (d) Tree

   answer: a — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Queue.** Breadth-first traversal visits vertices level by level, and a queue (first in, first out) keeps them in that order.

   In BFS, we start at one vertex, visit all its neighbours, then the neighbours' neighbours, and so on. The vertices found first must be expanded first. A *queue* does exactly this: items leave in the same order they entered (FIFO).

   **Steps:** put the start vertex in the queue → take the front vertex → add its unvisited neighbours to the back → repeat until the queue is empty. A *visited* array stops a vertex from entering the queue twice.

   **Why the other options are wrong:**
   - **(b) Stack** – last in, first out; gives depth-first traversal (DFS).
   - **(c) Array** – can store the graph or the visited flags, but it does not give the FIFO order by itself.
   - **(d) Tree** – BFS can *produce* a BFS tree, but it is not the helper structure used to run the traversal.

   **Remember for the exam:**

   | Traversal / algorithm | Helper data structure |
   |---|---|
   | BFS, level-order traversal | Queue |
   | DFS, preorder/inorder/postorder (iterative) | Stack |
   | Dijkstra, Prim | Priority queue (min-heap) |
   | Kruskal | Disjoint set (Union-Find) |
   | Topological sort (Kahn) | Queue |

   </blockquote>
   </details>

33. **A non-planar graph with minimum number of vertices has** *[nipu bhai mcq 658]*  
   (a) 9 edges, 6 vertices  
   (b) 6 edges, 4 vertices  
   (c) 10 edges, 5 vertices  
   (d) 9 edges, 5 vertices

   answer: c — 10 edges, 5 vertices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 10 edges, 5 vertices.** The non-planar graph with the fewest vertices is K₅, the complete graph on 5 vertices, which has 5 × 4 / 2 = 10 edges.

   A *planar graph* can be drawn on paper with no two edges crossing. **Kuratowski's theorem** says a graph is non-planar if and only if it contains (a subdivision of) **K₅** or **K₃,₃**. These two are the smallest non-planar graphs:
   - **K₅** – 5 vertices, 10 edges. Fewest **vertices**.
   - **K₃,₃** – 6 vertices, 9 edges. Fewest **edges**.

   Every graph with 4 or fewer vertices is planar (even K₄ can be drawn without crossings). So 5 is the smallest number of vertices, and the only non-planar graph on 5 vertices is K₅ itself.

   Quick check with the planar bound: a simple planar graph has E ≤ 3V − 6. For V = 5 that is 9, but K₅ has 10 edges, so it cannot be planar.

   ![Complete graph K5: five vertices, each joined to all four others](images/data-structure-complete-graph-k5.png)
   *Figure: K₅, 5 vertices and 10 edges. Source: Wikimedia Commons.*

   ![Utility graph K3,3: two groups of three vertices, each vertex joined to all three in the other group](images/data-structure-utility-graph-k33.png)
   *Figure: K₃,₃, 6 vertices and 9 edges. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **(a) 9 edges, 6 vertices** – that is K₃,₃: non-planar with the fewest *edges*, but it has more vertices than K₅.
   - **(b) 6 edges, 4 vertices** – that is K₄, which is planar.
   - **(d) 9 edges, 5 vertices** – K₅ minus one edge, which is planar.

   **Remember for the exam:**
   - Euler's formula for connected planar graphs: V − E + F = 2.
   - Simple planar: E ≤ 3V − 6. Planar with no triangle: E ≤ 2V − 4 (this proves K₃,₃ is non-planar).
   - Every planar graph can be coloured with 4 colours.

   </blockquote>
   </details>

34. **The degree sequence of a simple graph is the sequence of the degrees of the nodes in the graph in decreasing order. Which of the following sequences can not be the degree sequence of any graph?** *[nipu bhai mcq 658]*  
   I. 7.6.5.4.4.3.2.1
   II. 6.6.6.6.3.3.2.2
   III. 7, 6, 6, 4, 4, 3, 2, 2
   IV 8.7.7.6, 4.2.1.1

   (a) I and II  
   (b) III and IV  
   (c) IV only  
   (d) II and IV

   answer: d — II and IV  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) II and IV.** Sequence IV has a vertex of degree 8 in a graph of only 8 vertices, which is impossible. Sequence II fails the Havel–Hakimi test. Sequences I and III pass, so they are valid.

   A *degree sequence* is *graphical* if some simple graph (no loops, no parallel edges) has exactly those degrees. Two quick checks:
   - The sum must be even (handshaking lemma).
   - In a graph with n vertices, no degree can be more than n − 1.

   **Havel–Hakimi test:** remove the largest degree d, subtract 1 from the next d degrees, re-sort, and repeat. If you reach all zeros, the sequence is graphical. If a value goes negative or there are not enough vertices, it is not.

   **IV: 8, 7, 7, 6, 4, 2, 1, 1** – 8 vertices, so max degree is 7. Degree 8 is impossible. ✗

   **II: 6, 6, 6, 6, 3, 3, 2, 2** (sum 34, even)
   - Remove 6 → 5, 5, 5, 2, 2, 1, 2 → sort: 5, 5, 5, 2, 2, 2, 1
   - Remove 5 → 4, 4, 1, 1, 1, 1
   - Remove 4 → 3, 0, 0, 0, 1 → sort: 3, 1, 0, 0, 0
   - Remove 3 → 0, −1, −1 → negative. ✗

   **I: 7, 6, 5, 4, 4, 3, 2, 1**
   - Remove 7 → 5, 4, 3, 3, 2, 1, 0
   - Remove 5 → 3, 2, 2, 1, 0, 0
   - Remove 3 → 1, 1, 0, 0, 0
   - Remove 1 → 0, 0, 0, 0 → all zeros. ✓

   **III: 7, 6, 6, 4, 4, 3, 2, 2**
   - Remove 7 → 5, 5, 3, 3, 2, 1, 1
   - Remove 5 → 4, 2, 2, 1, 0, 1 → sort: 4, 2, 2, 1, 1, 0
   - Remove 4 → 1, 1, 0, 0, 0
   - Remove 1 → 0, 0, 0, 0 → all zeros. ✓

   **Why the other options are wrong:** (a), (b) and (c) each either mark a valid sequence (I or III) as invalid, or miss II.

   **Remember for the exam:**
   - Odd degree sum → never graphical.
   - Max degree ≥ n → never graphical (for a simple graph).
   - Number of odd-degree vertices is always even.
   - Havel–Hakimi and Erdős–Gallai are the two standard tests.

   </blockquote>
   </details>

35. **In the ....... traversal we process all of a vertex’s descendants before we move to an adjacent vertex.** *[nipu bhai mcq 732]*  
   (a) Depth Limited  
   (b) With First  
   (c) Breadth First  
   (d) Depth First

   answer: d — Depth First  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Depth First.** Depth-first traversal goes as deep as possible from a vertex, finishing all its descendants, before it moves to the next adjacent vertex.

   In *depth-first search* (DFS), you start at a vertex and follow one edge to an unvisited neighbour, then from there to another unvisited neighbour, and so on. Only when you reach a dead end do you *backtrack* (go back) and try the next neighbour. So the whole sub-part below a vertex (its *descendants*) is finished before its sibling is touched. DFS uses a stack, often the recursion call stack.

   **Why the other options are wrong:**
   - **(a) Depth Limited** – a variant of DFS that stops at a fixed depth (used in AI search); not the general traversal the question describes.
   - **(b) With First** – not a real traversal; a misprint.
   - **(c) Breadth First** – does the opposite: it visits all adjacent vertices (one level) before going deeper.

   **Remember for the exam:**

   | | Depth First (DFS) | Breadth First (BFS) |
   |---|---|---|
   | Rule | Go deep, then backtrack | Visit all neighbours, then next level |
   | Data structure | Stack / recursion | Queue |
   | Tree equivalent | Preorder, inorder, postorder | Level-order |
   | Typical uses | Topological sort, cycle detection, SCC, maze solving | Shortest path in unweighted graph, nearest neighbours |
   | Time | O(V + E) | O(V + E) |

   </blockquote>
   </details>

36. **The data structure required for Breadth First Traversal on a graph is?** *[nipu bhai mcq 730]*  
   (a) Stack  
   (b) Array  
   (c) Queue  
   (d) Tree

   answer: c — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Queue.** Breadth-first traversal must process vertices in the order they were discovered, which is the first-in, first-out (FIFO) rule of a queue.

   **How it works:** BFS takes the starting vertex first. Then it adds all its unvisited neighbours. The neighbour that was added first must be the next one expanded, so that the search moves outward one level at a time. A *queue* gives exactly this order: insert at the rear (*enqueue*), remove from the front (*dequeue*). A *visited* array makes sure no vertex is added twice.

   Example: start at A with neighbours B and C. Queue = [B, C]. B comes out first and adds its new neighbours behind C. So all vertices at distance 1 are handled before any at distance 2.

   **Why the other options are wrong:**
   - **(a) Stack** – LIFO; the newest vertex is expanded first, which makes the search go deep. That is DFS.
   - **(b) Array** – can store data, but by itself does not enforce FIFO order.
   - **(d) Tree** – BFS builds a BFS tree as output; it is not the working structure.

   **Remember for the exam:**
   - BFS → Queue; DFS → Stack.
   - BFS gives the shortest path (fewest edges) in an unweighted graph.
   - Queue = FIFO, Stack = LIFO.
   - A circular queue reuses empty slots at the front, so it wastes no space, unlike a simple linear array queue.
   - BFS time: O(V + E) with adjacency list; O(V²) with adjacency matrix.

   </blockquote>
   </details>

37. **Which one of the following is TRUE for any smole connected undirected graph with more mar 2 vertices** *[nipu bhai mcq 658]*  
   (a) No two vertices have the same degree  
   (b) At least two vertices have the same degree  
   (c) At least three vertices have the same degree  
   (d) All vertices have the same degree

   answer: b — At least two vertices have the same degree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) At least two vertices have the same degree.** In a connected simple graph with n > 2 vertices, every degree is between 1 and n − 1. That is only n − 1 possible values for n vertices, so by the pigeonhole principle two vertices must share a degree.

   **Step-by-step:**
   - *Simple* graph: no self loops and no parallel edges, so a vertex can have at most n − 1 neighbours. Degree ≤ n − 1.
   - *Connected* graph: every vertex has at least one edge (no isolated vertex). Degree ≥ 1.
   - So each degree is one of 1, 2, …, n − 1: that is n − 1 "boxes".
   - We have n vertices ("pigeons") to put into n − 1 boxes.
   - *Pigeonhole principle:* if more items than boxes, some box gets at least two items. So at least two vertices have the same degree.

   Example: the path A–B–C has degrees 1, 2, 1. A and C share degree 1.

   **Why the other options are wrong:**
   - **(a) No two vertices have the same degree** – this is exactly what the proof shows is impossible.
   - **(c) At least three vertices have the same degree** – not always; the path A–B–C has only two vertices with equal degree.
   - **(d) All vertices have the same degree** – true only for regular graphs; the path A–B–C is a counter-example.

   **Remember for the exam:**
   - This result holds for **every** simple graph with n ≥ 2, even a disconnected one: degrees 0 and n − 1 cannot both appear.
   - Handshaking lemma: Σ deg = 2E; the number of odd-degree vertices is even.
   - Connected graph minimum edges = n − 1; simple graph maximum edges = n(n − 1)/2.

   </blockquote>
   </details>

## Data Structure Basics (33)

1. **An array of similar data types which themselves are a collection of dissimilar data type are ----** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Trees  
   (c) Array of Structure  
   (d) All of the mentioned

   answer: c — Array of Structure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Array of Structure.** An array holds many items of the **same** type. If that type is a structure, and a structure holds members of **different** types, the result is an array of structures.

   **Key terms:**
   - An *array* is a collection of elements of the same data type, stored one after another in memory and accessed by index.
   - A *structure* (`struct` in C) is a user-defined type that groups members of different data types under one name.

   So "an array of similar data types (all are the same struct) which themselves are a collection of dissimilar data types (the struct's members)" is an **array of structures**.

   ```c
   struct Student {
       int roll;
       char name[20];
       float cgpa;
   };

   struct Student s[50];
   s[0].roll = 1;
   ```

   Here `s` is one array of 50 `Student` elements. Each element holds an `int`, a `char` array and a `float`.

   **Why the other options are wrong:**
   - **(a) Stack** – a LIFO structure; the definition does not describe it.
   - **(b) Trees** – a hierarchical non-linear structure of nodes.
   - **(d) All of the mentioned** – only (c) matches.

   **Remember for the exam:**
   - Array → same (homogeneous) data types. Structure → different (heterogeneous) data types.
   - Structure members get separate memory; size ≥ sum of member sizes (padding may add bytes).
   - Union members share one memory location; size = size of the largest member.
   - A structure can contain an array (`char name[20]`), and an array can contain structures.
   - Access a member with `.` for a variable and `->` for a pointer.

   </blockquote>
   </details>

2. **Which of the following expressions accesses the (i, j)$^{th}$ entry of a (m × n) matrix stored in column major form?** *[nipu bhai mcq 125]*  
   (a) n × (i – 1) + j  
   (b) m × (j – 1) + i  
   (c) m × (n – j) + j  
   (d) n × (m – i) + j

   answer: b — m × (j – 1) + i  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) m × (j − 1) + i.** In column-major order the matrix is stored one column after another. Before column j there are j − 1 full columns of m elements each, and then element (i, j) is the i-th one in its own column.

   In memory, a 2-D matrix must be laid out in one straight line. There are two ways:
   - *Row-major order* – store row 1, then row 2, and so on (used by C, C++, Java).
   - *Column-major order* – store column 1, then column 2, and so on (used by Fortran, MATLAB).

   **Working it out for an m × n matrix (m rows, n columns), indices starting at 1:**
   - Each column has **m** elements (one per row).
   - Columns 1 to j − 1 come before column j: that is m × (j − 1) elements.
   - Inside column j, element (i, j) is at place i.
   - Position = **m × (j − 1) + i**.

   Example: in a 3 × 4 matrix, element (2, 3) is at 3 × (3 − 1) + 2 = 8. Check: column 1 = places 1–3, column 2 = places 4–6, column 3 starts at 7, so row 2 of it is place 8. ✓

   ![Row-major order goes across each row; column-major order goes down each column](images/data-structure-row-column-major-order.png)
   *Figure: Row-major vs column-major order. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **(a) n × (i − 1) + j** – this is the **row-major** position.
   - **(c) m × (n − j) + j** and **(d) n × (m − i) + j** – not valid address formulas.

   **Remember for the exam:**

   | Order | Position of (i, j), 1-based | Address with base B, element size w |
   |---|---|---|
   | Row-major | n(i − 1) + j | B + w[n(i − 1) + (j − 1)] |
   | Column-major | m(j − 1) + i | B + w[m(j − 1) + (i − 1)] |

   - With 0-based indices: row-major = i × n + j, column-major = j × m + i.

   </blockquote>
   </details>

3. **The process of accessing data stored in tape is similar to manipulating data on a** *[nipu bhai mcq 125]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Heap

   answer: c — List  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) List.** A tape is a *sequential-access* device: to reach a record you must pass over every record before it. A list (especially a linked list) is accessed the same way — you start at the head and walk node by node.

   **Why it is right**

   *Sequential access* means the data can only be visited in one fixed order. Magnetic tape is the classic example of sequential-access storage. To read record 50, the tape head must first move past records 1 to 49. A linked list works the same way: each node only knows the address of the next node, so to reach the 50th node you must follow 49 links from the head. That is why textbooks call the linked list the standard example of a sequential-access data structure.

   **Why the other options are wrong**

   - **(a) Stack** — you can only touch the top item (LIFO). Tape lets you move forward through all records, not just the last one written. (Some quiz sites give "stack" for a similar "serial access memory" question, but "list" is the better match here.)
   - **(b) Set** — a set is an unordered group of unique values; it has no fixed reading order.
   - **(d) Heap** — a heap is a tree-shaped priority structure where you always remove the smallest or largest item; it has nothing to do with reading in order.

   **Remember for the exam**

   | Storage / structure | Access type | Time to reach the k-th item |
   |---|---|---|
   | Magnetic tape | Sequential | O(k) |
   | Linked list | Sequential | O(k) |
   | Array | Random (direct) | O(1) |
   | RAM | Random | O(1) |
   | Hard disk | Direct (semi-random) | seek + rotation |

   - Sequential access = must go in order; random access = jump straight to any position by its address or index.

   </blockquote>
   </details>

4. **Sparse matrices have** *[nipu bhai mcq 132]*  
   (a) Many zero entries  
   (b) Many non-zero entries  
   (c) Higher dimension  
   (d) None of the above

   answer: a — Many zero entries  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Many zero entries.** A *sparse matrix* is a matrix in which most of the elements are 0.

   **Why it is right**

   A matrix with m rows and n columns has m × n cells. If only a few of those cells hold a non-zero value, storing the whole matrix wastes memory on zeros. So we call it *sparse* and store only the non-zero values, together with their row and column positions. This saves both memory and processing time, because operations can skip the zeros.

   **Why the other options are wrong**

   - **(b) Many non-zero entries** — that is the opposite; such a matrix is called a *dense* matrix.
   - **(c) Higher dimension** — sparseness is about how many zeros there are, not about the number of rows, columns or dimensions.
   - **(d) None of the above** — wrong, because (a) is correct.

   **Remember for the exam**

   - Sparse matrix → mostly zeros; dense matrix → mostly non-zeros.
   - Common storage methods: **triplet / array representation** (row, column, value for each non-zero), **linked list representation** (one node per non-zero), and formats such as CSR (Compressed Sparse Row).
   - Triplet storage needs 3 × (number of non-zeros) values, so it only saves space when non-zeros are fewer than about one-third of all cells.
   - Special sparse matrices: **diagonal**, **tridiagonal**, **lower triangular**, **upper triangular**.

   </blockquote>
   </details>

5. **In which of the following cases, linked list implementations of sparse matrices consume the same memory space as the conventional way of storing the entire array? (Assume all data-types need the same amount of storage.)** *[nipu bhai mcq 168]*  
   (a) 5 x 6 matrix with 9 non-zero entries  
   (b) 5 x 6 matrix with 8 non-zero entries  
   (c) 6 x 5 matrix with 8 non-zero entries  
   (d) 6 x 5 matrix with 9 non-zero entries

   answer: c — 6 x 5 matrix with 8 non-zero entries  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 6 x 5 matrix with 8 non-zero entries.** In the linked list model used by this question, a matrix needs one head pointer per row plus 3 fields for every non-zero entry, and only 6 + 3 × 8 = 30 equals the 6 × 5 = 30 cells of the full array.

   **Why it is right**

   The conventional way stores every cell, so an m × n matrix needs m × n memory units. Here every option has 30 cells.

   In the row-wise linked list form, each row has a *head pointer* that points to the first non-zero node of that row. Each node stores 3 fields: the **column number**, the **value**, and a **link** to the next node in the same row (the row number is known from which list the node is in). So:

   Linked memory = (number of rows) + 3 × (number of non-zero entries)

   - **6 × 5, 8 entries:** 6 + 3 × 8 = 6 + 24 = **30** → same as 30 cells ✔
   - **6 × 5, 9 entries:** 6 + 27 = 33 → more than 30
   - **5 × 6, 8 entries:** 5 + 24 = 29 → less than 30
   - **5 × 6, 9 entries:** 5 + 27 = 32 → more than 30

   **Why the other options are wrong**

   - **(a)** 5 × 6 with 9 entries needs 32 units, not 30.
   - **(b)** 5 × 6 with 8 entries needs 29 units, not 30.
   - **(d)** 6 × 5 with 9 entries needs 33 units, not 30.

   **Remember for the exam**

   - Full (conventional) storage of an m × n matrix = m × n units.
   - Triplet (array) storage = 3 × k units for k non-zeros (some books add a 3-value header row).
   - Linked storage adds link fields, so it saves space only when the matrix is really sparse.
   - The answer depends on the node layout the book assumes; this question assumes row heads + (column, value, link) nodes.

   </blockquote>
   </details>

6. **How many real links are required to store a sparse matrix of 10 rows, 10 columns, and 15 non-zero entries, (Pick the closest answer)** *[nipu bhai mcq 168]*  
   (a) 15  
   (b) 20  
   (c) 50  
   (d) 100

   answer: a — 15  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 15.** A *real link* is a link that actually points to a node (not a NULL link). With 15 non-zero entries there are 15 nodes, and each node is reached by exactly one real link, so about 15 real links are needed.

   **Why it is right**

   In the linked list form of a sparse matrix, only the non-zero entries get a node. Here there are 15 non-zero entries, so there are 15 nodes. In a row-wise list, each node is pointed to either by its row's head pointer (if it is the first node of the row) or by the previous node in the same row. So each of the 15 nodes has exactly one incoming real link. The last node of each row has a NULL link, and a NULL link is not a real link because it points to nothing. Total real links = 15.

   **Why the other options are wrong**

   - **(b) 20** — this would mean extra links that point to nothing useful; links only exist for actual nodes.
   - **(c) 50** — some sites reason "half of 100 cells", but links depend on the 15 non-zero entries, not on the matrix size.
   - **(d) 100** — that is the number of cells in the full 10 × 10 matrix, which the linked form exists to avoid.

   **Remember for the exam**

   - Linked storage keeps nodes only for non-zero entries.
   - Row-wise list: about 1 real link per non-zero entry.
   - Orthogonal (cross) list: each node is in a row list and a column list, so about 2 links per entry (here it would be about 30).
   - NULL links (end of a list) are not counted as real links.

   </blockquote>
   </details>

7. **An Abstract Data Type (ADT) is** *[nipu bhai mcq 86]*  
   (a) Same as an abstract class  
   (b) A data type that cannot be instantiated  
   (c) A data type for which only the operations defined on it can be used, but none else  
   (d) All of the above

   answer: c — A data type for which only the operations defined on it can be used, but none else  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A data type for which only the operations defined on it can be used, but none else.** An *Abstract Data Type (ADT)* is defined by what it does — its operations — and hides how it is built.

   **Why it is right**

   An ADT describes a type only by its set of values and the operations allowed on them. For example, a **Stack ADT** allows only `push`, `pop`, `peek` and `isEmpty`. A user of the stack cannot reach into the middle of it, even if it is built on an array inside. This hiding of the inner details is called *abstraction* (or *encapsulation*). The implementation can change from an array to a linked list, and programs using the ADT keep working because they only use the defined operations.

   **Why the other options are wrong**

   - **(a) Same as an abstract class** — an abstract class is an object-oriented language feature (Java, C++). It is one possible way to *implement* an ADT, but the two ideas are not the same.
   - **(b) A data type that cannot be instantiated** — that describes an abstract class, not an ADT. An ADT is a specification; you can create stacks and queues from it.
   - **(d) All of the above** — wrong because (a) and (b) are wrong.

   **Remember for the exam**

   | ADT | Main operations | Order rule |
   |---|---|---|
   | Stack | push, pop, peek | LIFO |
   | Queue | enqueue, dequeue, front | FIFO |
   | List | insert, remove, get | by position |
   | Priority queue | insert, deleteMin/Max | by priority |

   - ADT = **what** (operations); data structure = **how** (actual implementation).

   </blockquote>
   </details>

8. **What is a data structure?** *[nipu bhai mcq 98]*  
   (a) A programming language  
   (b) A collection of algorithms  
   (c) A way to store and organize data  
   (d) A type of computer hardware

   answer: c — A way to store and organize data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A way to store and organize data.** A *data structure* is a way of arranging data in memory so it can be used (searched, inserted, deleted, sorted) efficiently.

   **Why it is right**

   Programs work with lots of data. How that data is arranged decides how fast the program runs. For example, an array lets you jump to any element by index, a linked list makes insertion easy, and a hash table makes searching very fast. Each of these is a data structure: a planned layout of data plus the rules for working with it.

   **Why the other options are wrong**

   - **(a) A programming language** — languages like C or Java are tools used to *build* data structures.
   - **(b) A collection of algorithms** — an algorithm is a step-by-step method to solve a problem; algorithms *use* data structures but are not the same thing.
   - **(d) A type of computer hardware** — data structures are a software idea, not a physical part.

   **Remember for the exam**

   | Type | Meaning | Examples |
   |---|---|---|
   | Linear | items in a sequence | array, linked list, stack, queue |
   | Non-linear | items in a hierarchy or network | tree, graph |
   | Static | fixed size | array |
   | Dynamic | size changes at run time | linked list |
   | Primitive | built into the language | int, char, float |
   | Non-primitive | built from primitives | array, list, tree |

   - Program = Algorithm + Data Structure (Niklaus Wirth).

   </blockquote>
   </details>

9. **Abstract Data Type (ADT) specifies** *[nipu bhai mcq 99]*  
   (a) The components, their structural relationship  
   (b) The list of operations that are allowed to be performed  
   (c) Both (a) and (b)  
   (d) None of the above

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** An *Abstract Data Type (ADT)* specifies its components (the data) with their structural relationship, and the list of operations allowed on them.

   **Why it is right**

   An ADT is a logical description of a type. It tells two things:

   - **What data it holds and how the items relate** — for example, a queue holds items in a line, where one item is at the front and one at the rear.
   - **What operations are allowed** — for a queue, `enqueue` (add at the rear) and `dequeue` (remove from the front).

   It does **not** say how these are coded in memory. That is left to the implementation, which may use an array or a linked list. Because an ADT needs both parts to be complete, the answer is "both".

   **Why the other options are wrong**

   - **(a) alone** — only the components and relationships, without operations, would not tell a user what they can do with the type.
   - **(b) alone** — only the operations, without the data they act on, is incomplete.
   - **(d) None of the above** — wrong, since both (a) and (b) are part of an ADT.

   **Remember for the exam**

   - ADT = data + operations, with the implementation hidden.
   - ADT says **what**; the data structure says **how**.
   - The same ADT can have many implementations: a Stack ADT can be built using an array or a linked list.
   - Hiding the implementation is called *abstraction* or *information hiding*.

   </blockquote>
   </details>

10. **Let A be a two-dimensional array declared as follows:** *[nipu bhai mcq 99]*  
   A: array [1... 10] [1.....15] of integer;
   Assuming that each integer takes one memory location. The array is stored in row-major order and the first element of the array is stored at a location 100, what is the address of the element A[i][j]?

   (a) 15i + j + 84  
   (b) 15j + i + 84  
   (c) 10i + j + 89  
   (d) 10j + i + 89

   answer: a — 15i + j + 84  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 15i + j + 84.** In row-major order, A[i][j] comes after (i − 1) full rows of 15 elements and (j − 1) elements of its own row, so its address is 100 + 15(i − 1) + (j − 1) = 15i + j + 84.

   **Why it is right**

   *Row-major order* means the array is stored row by row: all of row 1 first, then all of row 2, and so on. C and C++ use row-major order.

   The general formula for an array A[LR..UR][LC..UC] is:

   Address of A[i][j] = B + W × ((i − LR) × N + (j − LC))

   where B = base address, W = size of one element, N = number of columns, LR and LC = lower bounds of the row and column.

   Here B = 100, W = 1, N = 15 (columns 1 to 15), LR = LC = 1:

   - Address = 100 + 1 × ((i − 1) × 15 + (j − 1))
   - = 100 + 15i − 15 + j − 1
   - = **15i + j + 84**

   Check: A[1][1] → 15 + 1 + 84 = 100 ✔ (the first element).

   ![Diagram showing row-major order walking across each row one by one, and column-major order walking down each column one by one](images/data-structure-row-and-column-major-order.png)
   *Figure: Row-major order (top) vs column-major order (bottom). Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - **(b) 15j + i + 84** — swaps i and j; this would be a column-style formula with the wrong row count.
   - **(c) 10i + j + 89** — uses 10 (the number of rows) as the row length; in row-major order you multiply by the number of **columns**.
   - **(d) 10j + i + 89** — this is the **column-major** formula: 100 + 10(j − 1) + (i − 1).

   **Remember for the exam**

   | Order | Address of A[i][j] | Used by |
   |---|---|---|
   | Row-major | B + W[(i − LR)·N + (j − LC)] | C, C++, Java, Python (NumPy default) |
   | Column-major | B + W[(j − LC)·M + (i − LR)] | Fortran, MATLAB |

   - N = number of columns, M = number of rows.
   - 1-D array: Address of A[i] = B + W × (i − LB).

   </blockquote>
   </details>

11. **In a compact single dimensional array representation for lower triangular matrices (i.e all the elements above the diagonal are zero of size n x n, non-zero elements (i.e. elements o the lower triangle of each row) are stored one after another, starting from the first row, the index o the (i, j)th element of the lower triangular matrix in this new representation is:** *[nipu bhai mcq 100]*  
   (a) i + j  
   (b) i + j - 1  
   (c) (j - 1) + i(i - 1)/2  
   (d) i + j(j - 1)/2

   answer: c — (j - 1) + i(i - 1)/2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) (j − 1) + i(i − 1)/2.** Before row i begin the rows 1 to i − 1, which hold 1 + 2 + … + (i − 1) = i(i − 1)/2 elements; inside row i, element (i, j) has j − 1 elements before it.

   **Why it is right**

   A *lower triangular matrix* has all zeros above the main diagonal. So row 1 has 1 useful element, row 2 has 2, row 3 has 3, and so on. To save space, we keep only these elements in a single 1-D array, row after row.

   Count how many elements come before (i, j):

   - All earlier rows: 1 + 2 + … + (i − 1) = **i(i − 1)/2**
   - Earlier elements in row i: (i, 1) … (i, j − 1) = **j − 1**

   So the position (counting from 0) is **i(i − 1)/2 + (j − 1)**.

   Check with i = 3, j = 2: earlier rows hold 1 + 2 = 3 elements, plus 1 element before it in row 3, giving index 4. Formula: 3 × 2/2 + 1 = 4 ✔

   **Why the other options are wrong**

   - **(a) i + j** and **(b) i + j − 1** — they ignore how many full rows were already stored, so different elements clash (e.g., (3,1) and (2,2) both give i + j = 4).
   - **(d) i + j(j − 1)/2** — this uses j for the triangle count; it is the formula for an *upper* triangular matrix stored column by column, not a lower triangular matrix stored row by row.

   **Remember for the exam**

   - Non-zero elements in an n × n lower (or upper) triangular matrix = n(n + 1)/2.
   - Lower triangular, row-major, 1-based index: i(i − 1)/2 + j.
   - Lower triangular, column-major: the count uses the columns before j instead.
   - Tridiagonal matrix: non-zeros = 3n − 2.

   </blockquote>
   </details>

12. **Suppose you are given an array s[1...n] and a procedure reverse (s, i. j) which reverses the order of elements in between positions i and j (both inclusive). What does the following sequence do, where 1 ≤ k ≤ n:** *[nipu bhai mcq 100]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Rotates s left by k positions.** Reverse the first k elements, reverse the rest, then reverse the whole array — this is the well-known *reversal algorithm* for left rotation.

   **Why it is right**

   *Left rotation by k* means each element moves k places to the left, and the first k elements wrap around to the end. Think of the array as two blocks: A = first k elements, B = the remaining n − k elements. We want to turn AB into BA.

   - Step 1: reverse(A) gives A^r B
   - Step 2: reverse(B) gives A^r B^r
   - Step 3: reverse the whole thing: (A^r B^r)^r = B A ✔

   Example from GeeksforGeeks with s = {1, 2, 3, 4, 5, 6, 7} and k = 2:

   | Step | Call | Array |
   |---|---|---|
   | Start | — | 1 2 3 4 5 6 7 |
   | Step 1 | reverse(s, 1, 2) | 2 1 3 4 5 6 7 |
   | Step 2 | reverse(s, 3, 7) | 2 1 7 6 5 4 3 |
   | Step 3 | reverse(s, 1, 7) | 3 4 5 6 7 1 2 |

   The result is the array rotated left by 2.

   ![Two blocks after the first two reversals: first block 2 1 and second block 7 6 5 4 3](images/data-structure-array-rotation-reversed-blocks.png)
   *Figure: After reversing each block separately (k = 2); one more full reversal finishes the rotation. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) Leaves s unchanged** — only true for k = n (or k = 0); in general the order changes.
   - **(c) Reverses all elements of s** — the full reversal in Step 3 undoes the two earlier reversals inside each block, so the result is not a plain reversal.
   - **(d) None of the above** — wrong, because (a) is correct.

   **Remember for the exam**

   - Reversal algorithm: O(n) time, O(1) extra space.
   - Right rotation by k: reverse the whole array first, then reverse the first k and the last n − k.
   - Rotating by k is the same as rotating by k mod n.

   </blockquote>
   </details>

13. **A program P reads in 500 integers in the range (0, 100) representing the scores of 500 students. If prints the frequency of each score above 50, what would be the best way for P to store the frequencies?** *[nipu bhai mcq 100]*  
   (a) An array of 50 numbers  
   (b) An array of 100 numbers  
   (c) An array of 500 numbers  
   (d) A dynamically allocated array of 550 numbers

   answer: a — An array of 50 numbers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) An array of 50 numbers.** Only the scores above 50 — that is 51 to 100 — need a counter, and there are exactly 50 such scores.

   **Why it is right**

   This is a *counting* (frequency) problem. The idea is to keep one counter for each possible score and add 1 to it every time that score is read. We do not need to store the 500 scores themselves, only the counts.

   Scores above 50 are 51, 52, …, 100 → 100 − 51 + 1 = **50 values**. So an array `freq[50]` is enough. Map each score to an index by subtracting 51: score 51 → index 0, score 100 → index 49.

   ```c
   int freq[50] = {0};
   for (int k = 0; k < 500; k++) {
       int score = read_score();
       if (score > 50)
           freq[score - 51]++;
   }
   ```

   **Why the other options are wrong**

   - **(b) 100 numbers** — wastes space on scores 0 to 50, which are never printed.
   - **(c) 500 numbers** — this is the number of students; the array size should depend on how many *different scores* we count, not how many inputs we read.
   - **(d) A dynamically allocated array of 550** — far too big, and dynamic allocation is not needed when the size is known in advance.

   **Remember for the exam**

   - Frequency array size = number of distinct values to count (range size), not the number of inputs.
   - Index = value − smallest value (here score − 51).
   - This is the idea behind *counting sort*: O(n + k) time, where k is the range of values.

   </blockquote>
   </details>

14. **Let A be a square matrix of size n x n. Consider the following pseudo code. What is the expected output?** *[nipu bhai mcq 101]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The matrix A itself.** The code swaps A[i][j] with A[j][i], but because both loops run over all of 1..n, every pair is swapped twice — once at (i, j) and again at (j, i) — so everything returns to its first place.

   **Why it is right**

   Look at what one pass of the inner body does:

   ```c
   Temp    = A[i][j] + C;   // Temp holds old A[i][j] + 100
   A[i][j] = A[j][i];       // A[i][j] gets old A[j][i]
   A[j][i] = Temp - C;      // A[j][i] gets old A[i][j]
   ```

   Adding C and then subtracting C cancels out, so these three lines just **swap** A[i][j] and A[j][i].

   Now trace the loops:

   - When (i, j) = (1, 2): A[1][2] and A[2][1] are swapped.
   - Later, when (i, j) = (2, 1): the same two cells are swapped again → back to the original.
   - Diagonal cells (i = j): the element is swapped with itself → no change.

   Every off-diagonal pair is swapped exactly twice, so the final matrix printed is the original A. (The second loop header `for 1 to n` is a typo for `for i = 1 to n`; it just prints the matrix.)

   **Why the other options are wrong**

   - **(b) Transpose of A** — you would get the transpose only if j ran from i + 1 to n (or 1 to i − 1), so each pair is swapped once.
   - **(c) Adding 100 / subtracting 100** — C is added and then removed in the same step, so no value changes by 100.
   - **(d) None of the above** — wrong, because (a) is correct.

   **Remember for the exam**

   - Transpose in place: `for i = 1 to n`, `for j = i+1 to n`, swap A[i][j] and A[j][i].
   - Swapping a pair twice returns the original values.
   - This question is GATE CS 2014 (Set 3).

   </blockquote>
   </details>

15. **If an array is declared as int A[-3..5], then total number of elements in the array is:** *[nipu bhai mcq 102]*  
   (a) 7  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 9.** The number of elements in an array with lower bound LB and upper bound UB is UB − LB + 1, so here it is 5 − (−3) + 1 = 9.

   **Why it is right**

   Some languages (like Pascal) let you choose any lower bound for an index, even a negative one. The indexes here are −3, −2, −1, 0, 1, 2, 3, 4, 5. Counting them gives 9. The formula gives the same answer without listing them:

   Number of elements = UB − LB + 1 = 5 − (−3) + 1 = 5 + 3 + 1 = **9**

   **Why the other options are wrong**

   - **(a) 7** — comes from 5 + 3 − 1: it subtracts 1 instead of adding 1.
   - **(b) 8** — this is UB − LB without the "+1", so it forgets to count one end.
   - **(d) 10** — one too many.

   **Remember for the exam**

   - Length = UB − LB + 1 (do not forget the +1).
   - 1-D address: Address of A[i] = B + W × (i − LB).
   - In C, the lower bound is always 0, so `int a[n]` has indexes 0 to n − 1.
   - 2-D array A[LR..UR][LC..UC] has (UR − LR + 1) × (UC − LC + 1) elements.

   </blockquote>
   </details>

16. **Record in C is called—** *[nipu bhai mcq 102]*  
   (a) structure  
   (b) union  
   (c) array  
   (d) linked list

   answer: a — structure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) structure.** A *record* is a group of related fields of possibly different types, and in C it is made with the `struct` keyword.

   **Why it is right**

   A record keeps all the facts about one thing together — for example, a student's roll, name and CGPA. In Pascal and COBOL it is called a *record*; in C it is called a *structure*.

   ```c
   struct Student {
       int   roll;
       char  name[30];
       float cgpa;
   };
   ```

   Each field is accessed by name, e.g. `s.roll` or `p->roll` through a pointer.

   **Why the other options are wrong**

   - **(b) union** — a union also groups fields, but all fields share the same memory, so only one field holds a valid value at a time. It is not a normal record.
   - **(c) array** — an array holds many values of the **same** type, accessed by index, not by field name.
   - **(d) linked list** — a linked list is a chain of nodes; each node is usually *built* from a structure, but the list itself is not a record.

   **Remember for the exam**

   | Feature | structure | union |
   |---|---|---|
   | Memory | sum of all members (plus padding) | size of the largest member |
   | Members valid at once | all | only one |
   | Keyword | `struct` | `union` |

   - Member access: `.` for a variable, `->` for a pointer.

   </blockquote>
   </details>

17. **The array is a ___ data structure and a linked list is a ___ data structure?** *[nipu bhai mcq 102]*  
   (a) static, static  
   (b) dynamic, static  
   (c) static, dynamic  
   (d) dynamic, dynamic

   answer: c — static, dynamic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) static, dynamic.** An array's size is fixed when it is created (static), while a linked list can grow or shrink while the program runs (dynamic).

   **Why it is right**

   When you declare `int a[10];`, memory for exactly 10 integers is reserved in one block. You cannot add an 11th element later without creating a new array. That fixed size makes the array a *static* data structure.

   A linked list is made of nodes. Each node is created with `malloc` (or `new`) only when it is needed and freed when it is removed. The list size changes at run time, so it is a *dynamic* data structure.

   **Why the other options are wrong**

   - **(a) static, static** — a linked list is not fixed in size.
   - **(b) dynamic, static** — this is the reverse of the truth.
   - **(d) dynamic, dynamic** — a plain array has a fixed size. (A *dynamic array* such as C++ `vector` exists, but it is a different structure built on top of arrays.)

   **Remember for the exam**

   | Point | Array | Linked list |
   |---|---|---|
   | Size | fixed (static) | changes (dynamic) |
   | Memory | contiguous | scattered nodes |
   | Access k-th item | O(1) random access | O(n) sequential |
   | Insert/delete in middle | O(n) shifting | O(1) once the position is found |
   | Extra memory | none | a pointer per node |

   </blockquote>
   </details>

18. **An integer array a[10] (0-indexed) starts at address 2000 and each int takes 4 bytes. What is the address of a[7]?** *[nipu bhai mcq clouditorg exam]*  
   (a) 2028  
   (b) 2024  
   (c) 2036  
   (d) 2032

   answer: a — 2028  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2028.** For a 0-indexed 1-D array, Address of a[i] = Base + i × size, so a[7] is at 2000 + 7 × 4 = 2028.

   **Why it is right**

   Array elements sit next to each other in memory. a[0] starts at the base address 2000. Each `int` takes 4 bytes, so every next element starts 4 bytes later:

   | Element | a[0] | a[1] | a[2] | … | a[7] |
   |---|---|---|---|---|---|
   | Address | 2000 | 2004 | 2008 | … | 2028 |

   Address of a[7] = 2000 + 7 × 4 = 2000 + 28 = **2028**.

   **Why the other options are wrong**

   - **(b) 2024** — that is a[6] (2000 + 6 × 4).
   - **(c) 2036** — that is a[9], the last element.
   - **(d) 2032** — that is a[8]; it comes from counting 8 elements instead of 7 (a mistake of treating the array as 1-indexed).

   **Remember for the exam**

   - 0-indexed: Address = B + i × W.
   - General lower bound LB: Address = B + (i − LB) × W.
   - Total memory of `int a[10]` with 4-byte int = 10 × 4 = 40 bytes, from 2000 to 2039.
   - Because the address is computed with one formula, array access is O(1).

   </blockquote>
   </details>

19. **int m[5][6] is stored in row-major order starting at address 1000, and each element takes 2 bytes (0-indexed). The address of m[3][4] is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1036  
   (b) 1052  
   (c) 1044  
   (d) 1028

   answer: c — 1044  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1044.** In row-major order, m[3][4] comes after 3 full rows of 6 elements plus 4 elements, so its address is 1000 + (3 × 6 + 4) × 2 = 1044.

   **Why it is right**

   *Row-major order* stores the matrix row by row: all of row 0, then row 1, and so on. For a 0-indexed array with N columns:

   Address of m[i][j] = B + (i × N + j) × W

   Here B = 1000, N = 6 columns, W = 2 bytes, i = 3, j = 4.

   - Elements before m[3][4] = 3 × 6 + 4 = 22
   - Bytes before it = 22 × 2 = 44
   - Address = 1000 + 44 = **1044**

   **Why the other options are wrong**

   - **(a) 1036** — 18 elements × 2; it forgets the 4 elements in row 3 before column 4.
   - **(b) 1052** — this is 1000 + 26 × 2, so it counts 26 elements before m[3][4]; the correct count is only 22.
   - **(d) 1028** — this is 1000 + 14 × 2, so it counts only 14 elements before m[3][4] instead of 22.

   Column-major check, just to compare: 1000 + (4 × 5 + 3) × 2 = 1046, which is not an option either, so row-major gives the only listed match.

   **Remember for the exam**

   - Row-major (0-based): B + (i × N + j) × W, N = number of columns.
   - Column-major (0-based): B + (j × M + i) × W, M = number of rows.
   - Size of `int m[5][6]` with 2-byte int = 30 × 2 = 60 bytes.
   - C stores 2-D arrays in row-major order.

   </blockquote>
   </details>

20. **A 100 x 100 sparse matrix has 50 non-zero entries stored in triplet form (row, column, value). How many values are stored (ignoring any header)?** *[nipu bhai mcq clouditorg exam]*  
   (a) 150  
   (b) 100  
   (c) 10000  
   (d) 50

   answer: a — 150  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 150.** In triplet form every non-zero entry is stored as three values — row, column and value — so 50 entries need 50 × 3 = 150 values.

   **Why it is right**

   A *sparse matrix* has mostly zeros. Instead of storing all 100 × 100 = 10,000 cells, the *triplet* (or *array*) representation keeps one record per non-zero entry:

   (row, column, value)

   So the memory needed is 3 × (number of non-zeros) = 3 × 50 = **150** values. Many books add one extra header triple (total rows, total columns, number of non-zeros), which would make it 153, but the question says to ignore any header.

   ![A 4 by 5 sparse matrix converted into a table with three rows: Row, Column and Value, one column per non-zero entry](images/data-structure-sparse-matrix-triplet-representation.png)
   *Figure: Triplet (array) representation of a sparse matrix. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) 100** — that is 2 × 50; it forgets one of the three fields.
   - **(c) 10000** — that is the full matrix, exactly what triplet form avoids.
   - **(d) 50** — stores only the values and loses their positions, so the matrix could not be rebuilt.

   **Remember for the exam**

   - Triplet storage = 3k values (k = non-zeros), or 3(k + 1) with a header row.
   - It saves space only when 3k < m × n, i.e., when fewer than one-third of the cells are non-zero.
   - Linked list representation: each node has row, column, value and next → 4 fields per non-zero.

   </blockquote>
   </details>

21. **char a[50][80]; Assuming byte addressing and that the array starts at address 0, the address of a[20][30] is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1030  
   (b) 1630  
   (c) 2030  
   (d) 1600

   answer: b — 1630  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1630.** C stores 2-D arrays in row-major order, so a[20][30] comes after 20 full rows of 80 chars plus 30 chars: (20 × 80 + 30) × 1 = 1630.

   **Why it is right**

   `char a[50][80]` has 50 rows and 80 columns. Each `char` takes 1 byte, and the array starts at address 0.

   Row-major formula (0-based): Address = B + (i × N + j) × W

   - B = 0, N = 80 columns, W = 1, i = 20, j = 30
   - Elements before a[20][30] = 20 × 80 + 30 = 1600 + 30 = 1630
   - Address = 0 + 1630 × 1 = **1630**

   **Why the other options are wrong**

   - **(a) 1030** — uses 50 (the number of rows) as the row length: 20 × 50 + 30. In row-major you multiply by the number of **columns**.
   - **(c) 2030** — no correct formula gives this; it looks like 20 × 100 + 30.
   - **(d) 1600** — this is the start of row 20, i.e., the address of a[20][0]; it forgets the 30 columns.

   **Remember for the exam**

   - Row-major (C, C++): B + (i × N + j) × W.
   - Column-major (Fortran): B + (j × M + i) × W; here it would be 30 × 50 + 20 = 1520.
   - Total size of `char a[50][80]` = 4000 bytes (addresses 0 to 3999).

   </blockquote>
   </details>

22. **Let A be a two-dimensional array declared as A: array [1..8][1..12] of integer. Each integer takes one memory location, the array is stored in row-major order and the first element is at location 200. The address of A[i][j] is** *[nipu bhai mcq clouditorg exam]*  
   (a) 8i + j + 191  
   (b) 12i + j + 187  
   (c) 12j + i + 187  
   (d) 8j + i + 191

   answer: b — 12i + j + 187  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 12i + j + 187.** In row-major order with 12 columns and both bounds starting at 1, Address = 200 + (i − 1) × 12 + (j − 1) = 12i + j + 187.

   **Why it is right**

   The array A[1..8][1..12] has 8 rows and **12 columns**. Row-major order stores row 1 fully, then row 2, and so on. Each element takes 1 memory location and the base address is 200.

   Formula: Address = B + W × ((i − LR) × N + (j − LC))

   - = 200 + 1 × ((i − 1) × 12 + (j − 1))
   - = 200 + 12i − 12 + j − 1
   - = **12i + j + 187**

   Check: A[1][1] = 12 + 1 + 187 = 200 ✔ (the first element). A[2][1] = 24 + 1 + 187 = 212, which is 12 places later — one full row ✔.

   **Why the other options are wrong**

   - **(a) 8i + j + 191** — multiplies by 8, the number of rows; row-major needs the number of columns.
   - **(c) 12j + i + 187** — swaps the roles of i and j.
   - **(d) 8j + i + 191** — this is the **column-major** formula: 200 + (j − 1) × 8 + (i − 1).

   **Remember for the exam**

   - Row-major → multiply the row offset by the number of **columns** (N).
   - Column-major → multiply the column offset by the number of **rows** (M).
   - Always check your formula with the first element: it must give the base address.

   </blockquote>
   </details>

23. **If an array is declared as int A[-5..4], then the total number of elements in the array is** *[nipu bhai mcq clouditorg exam]*  
   (a) 8  
   (b) 10  
   (c) 11  
   (d) 9

   answer: b — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 10.** Number of elements = UB − LB + 1 = 4 − (−5) + 1 = 10.

   **Why it is right**

   The valid indexes are −5, −4, −3, −2, −1, 0, 1, 2, 3, 4. That is 5 negative indexes, the index 0, and 4 positive indexes: 5 + 1 + 4 = 10. The formula gives it directly:

   Length = UB − LB + 1 = 4 + 5 + 1 = **10**

   The "+1" is needed because both ends (−5 and 4) are included.

   **Why the other options are wrong**

   - **(a) 8** — comes from 4 + 5 − 1: it subtracts 1 instead of adding 1.
   - **(c) 11** — one too many.
   - **(d) 9** — this is UB − LB without the "+1", so one end is not counted.

   **Remember for the exam**

   - Length = UB − LB + 1.
   - Address of A[i] = B + W × (i − LB).
   - For A[−5..4] with base 1000 and 2-byte elements, A[0] is at 1000 + 2 × (0 − (−5)) = 1010.

   </blockquote>
   </details>

24. **Given an array S[1..8] = [1,2,3,4,5,6,7,8] and the sequence reverse(S,1,3); reverse(S,4,8); reverse(S,1,8); what does S contain afterwards?** *[nipu bhai mcq clouditorg exam]*  
   (a) [8,7,6,5,4,3,2,1]  
   (b) [6,7,8,1,2,3,4,5]  
   (c) [3,2,1,8,7,6,5,4]  
   (d) [4,5,6,7,8,1,2,3]

   answer: d — [4,5,6,7,8,1,2,3]  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) [4,5,6,7,8,1,2,3].** The three reversals (first 3, then the rest, then everything) rotate the array left by 3 positions.

   **Why it is right**

   Trace each call step by step (S is 1-indexed):

   | Step | Call | S after the step |
   |---|---|---|
   | Start | — | 1 2 3 4 5 6 7 8 |
   | Step 1 | reverse(S, 1, 3) | **3 2 1** 4 5 6 7 8 |
   | Step 2 | reverse(S, 4, 8) | 3 2 1 **8 7 6 5 4** |
   | Step 3 | reverse(S, 1, 8) | 4 5 6 7 8 1 2 3 |

   This is the *reversal algorithm* for left rotation: with blocks A = first k elements and B = the rest, reversing A, then B, then the whole array turns AB into BA. Here k = 3, so the first three elements 1, 2, 3 move to the end.

   **Why the other options are wrong**

   - **(a) [8,7,6,5,4,3,2,1]** — this is a plain full reversal, which would need only the last call.
   - **(b) [6,7,8,1,2,3,4,5]** — this is a *right* rotation by 3 (or left by 5).
   - **(c) [3,2,1,8,7,6,5,4]** — this is the state after Step 2; it forgets the final full reversal.

   **Remember for the exam**

   - reverse(1, k); reverse(k+1, n); reverse(1, n) → left rotate by k.
   - reverse(1, n); reverse(1, k); reverse(k+1, n) → right rotate by k.
   - Time O(n), extra space O(1).

   </blockquote>
   </details>

25. **What is the amortized complexity of push_back in dynamic array/vector?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n log n)

   answer: a — O(1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(1).** A single `push_back` is usually O(1); only when the array is full does it copy everything (O(n)). Because the capacity doubles each time, those costly copies are rare, so the average (amortized) cost per push is O(1).

   **Why it is right**

   A *dynamic array* (C++ `vector`, Java `ArrayList`, Python `list`) keeps a hidden capacity. When it is full and a new element comes, it:

   - allocates a new block, usually **double** the size,
   - copies all old elements to the new block,
   - adds the new element.

   *Amortized* cost means the total cost of a long series of operations divided by the number of operations. With doubling, copies happen at sizes 1, 2, 4, 8, …, n. Their total is 1 + 2 + 4 + … + n < 2n. So n pushes cost less than n + 2n = 3n steps in total, which is **O(1) per push** on average.

   **Why the other options are wrong**

   - **(b) O(log n)** — the number of resizes is about log n, but that is not the cost per push.
   - **(c) O(n)** — that is the *worst case* of one single push (when a resize happens), not the amortized cost.
   - **(d) O(n log n)** — no step in push_back sorts or does a log-factor job.

   **Remember for the exam**

   | Operation on dynamic array | Time |
   |---|---|
   | Access by index | O(1) |
   | push_back (amortized) | O(1) |
   | push_back (worst single call) | O(n) |
   | Insert/delete in the middle | O(n) |
   | pop_back | O(1) |

   - Growing by a fixed amount (e.g., +10) instead of doubling makes push_back O(n) amortized.

   </blockquote>
   </details>

26. **Which of the following highly uses the concept of an array?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Search tree  
   (b) Caching  
   (c) Spatial locality  
   (d) Scheduling of Processes

   answer: c — Spatial locality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Spatial locality.** Array elements are stored in neighbouring memory locations, so reading one element and then the next is the textbook example of *spatial locality*.

   **Why it is right**

   *Locality of reference* is the habit of programs to use memory addresses that are close together. *Spatial locality* means: if a program uses one address now, it will probably use the **nearby** addresses soon.

   An array is the clearest case. When a loop reads a[0], a[1], a[2], …, it walks through consecutive memory. The CPU cache loads a whole block (cache line) at once, so after a[0] is fetched, the next few elements are already in the cache. That makes array loops very fast.

   **Why the other options are wrong**

   - **(a) Binary search tree** — usually built with nodes and pointers scattered in memory; it is not based on the array idea.
   - **(b) Caching** — caching *benefits* from spatial locality, but caching in general works with any data, not specifically arrays.
   - **(d) Scheduling of processes** — the OS uses queues and priority structures for this, not an array concept in particular.

   **Remember for the exam**

   | Locality | Meaning | Example |
   |---|---|---|
   | Spatial | nearby addresses used soon | traversing an array |
   | Temporal | same address used again soon | a loop counter variable, loop instructions |

   - Arrays are cache-friendly; linked lists are less cache-friendly because nodes are scattered.
   - In C, traversing a 2-D array row by row (row-major) gives better spatial locality than column by column.

   </blockquote>
   </details>

27. **What is an array?** *[nipu bhai mcq 720]*  
   (a) An array is a collection of variables that are of the dissimilar data type.  
   (b) An array is a collection of variables that are of the same data type.  
   (c) An array is not a collection of variables that are of the same data type.  
   (d) None of the above.

   answer: b — An array is a collection of variables that are of the same data type.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) An array is a collection of variables that are of the same data type.** All elements of an array share one type and one name, and each is reached by its index.

   **Why it is right**

   An *array* groups many values of the **same** data type under a single name. The elements are stored one after another in memory, and each one is reached by its position, called the *index*. In C, `int marks[5];` creates 5 integers named `marks[0]` to `marks[4]`. Because every element has the same size, the address of any element can be computed from the base address and the index, which makes access fast.

   **Why the other options are wrong**

   - **(a) dissimilar data type** — mixing types is what a *structure* (record) is for, not an array.
   - **(c) not a collection of the same data type** — this is the opposite of the definition.
   - **(d) None of the above** — wrong, because (b) is correct.

   **Remember for the exam**

   - Array = homogeneous (same type), contiguous memory, fixed size, index-based access.
   - In C, Java and Python the first index is 0.
   - Array name in C gives the base address (address of the first element).
   - Structure = heterogeneous (different types), accessed by field name.
   - Access time O(1); insertion or deletion in the middle O(n).

   </blockquote>
   </details>

28. **An array elements are always stored in ________ memory locations.** *[nipu bhai mcq 720]*  
   (a) Sequential  
   (b) Random  
   (c) Sequential and Random  
   (d) None of the above

   answer: a — Sequential  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Sequential.** Array elements are always stored in consecutive (contiguous) memory locations, one right after another.

   **Why it is right**

   When an array is created, the system reserves one continuous block of memory for it. Element 0 sits at the *base address*, element 1 sits right after it, and so on. For example, with base address 1000 and 4-byte integers, `a[0]` is at 1000, `a[1]` at 1004, `a[2]` at 1008.

   Because the elements are side by side and all the same size, the address of any element is found by one formula:

   Address of a[i] = Base + i × (size of one element)

   This is why arrays give fast *random access*: any element can be reached in O(1) time without visiting the others.

   **Why the other options are wrong**

   - **(b) Random** — the *access* is random, but the *storage* is not scattered. Scattered nodes describe a linked list.
   - **(c) Sequential and Random** — storage cannot be both; it is only contiguous.
   - **(d) None of the above** — wrong, because (a) is correct.

   **Remember for the exam**

   - Storage: contiguous (sequential locations). Access: random (direct by index).
   - Linked list: nodes scattered in memory, access is sequential.
   - Contiguous storage gives good spatial locality, so arrays are cache-friendly.

   </blockquote>
   </details>

29. **Which of the following best distinguishes a subarray from a subsequence of a 1-D array?** *[nipu bhai mcq 722]*  
   (a) Subarrays preserve the original order, subsequences need not.  
   (b) Subarrays are contiguous slices, subsequences can skip elements.  
   (c) All subarrays are subsequences, but not all subsequences are subarrays.  
   (d) Both b and c.

   answer: d — Both b and c.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both b and c.** A subarray is a contiguous block of the array, while a subsequence may skip elements; therefore every subarray is a subsequence, but not every subsequence is a subarray.

   **Why it is right**

   Take the array [1, 2, 3, 4].

   - A *subarray* is a **contiguous** part: [2, 3] or [1, 2, 3]. No gaps are allowed.
   - A *subsequence* is made by deleting zero or more elements while **keeping the original order**: [1, 3] or [2, 4] are subsequences, but they are not subarrays because they skip elements.

   Since a subarray is just a subsequence that happens to have no gaps, every subarray is also a subsequence. The reverse is not true. So statements (b) and (c) are both correct.

   **Why the other options are wrong**

   - **(a)** — wrong, because a subsequence also keeps the original order. [3, 1] is **not** a subsequence of [1, 2, 3, 4]. The real difference is contiguity, not order.
   - **(b) alone** and **(c) alone** — each is true, but choosing only one leaves out the other true statement; option (d) covers both.

   **Remember for the exam**

   | Term | Contiguous? | Keeps order? | Count for n elements (non-empty) |
   |---|---|---|---|
   | Subarray / substring | yes | yes | n(n + 1)/2 |
   | Subsequence | no | yes | 2^n − 1 |
   | Subset | no | order does not matter | 2^n − 1 |

   - Classic problems: maximum subarray sum (Kadane's algorithm), longest common subsequence (LCS).

   </blockquote>
   </details>

30. **Which of the following data structure can’t store the nonhomogeneous data elements?** *[nipu bhai mcq 728]*  
   (a) Arrays  
   (b) Stacks  
   (c) Records  
   (d) None of the above

   answer: a — Arrays  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Arrays.** An array can hold elements of only one data type, so it cannot store non-homogeneous (mixed-type) data.

   **Why it is right**

   *Homogeneous* means "all of the same type"; *non-homogeneous* (heterogeneous) means "of different types". An array is homogeneous by definition: `int a[10]` can hold only integers. This rule is what lets the computer find any element with Base + i × size — every element must be the same size.

   To keep different types together, such as a student's roll (int), name (string) and CGPA (float), we use a *record* (a `struct` in C).

   **Why the other options are wrong**

   - **(b) Stacks** — a stack is an ADT; it can be built on records or object references, so its elements can be anything the programmer defines.
   - **(c) Records** — records are made exactly for mixed-type data; each field can have its own type.
   - **(d) None of the above** — wrong, because arrays cannot store mixed types.

   **Remember for the exam**

   | Structure | Element types | Access |
   |---|---|---|
   | Array | same (homogeneous) | by index |
   | Record / struct | different (heterogeneous) | by field name |
   | Union | different, but one at a time | by field name |

   - An *array of structures* is the usual way to store many mixed-type records, e.g. `struct Student s[100];`.

   </blockquote>
   </details>

31. **Elements in an array are accessed ______** *[nipu bhai mcq 728]*  
   (a) randomly  
   (b) sequentially  
   (c) exponentially  
   (d) logarithmically

   answer: a — randomly  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) randomly.** Any array element can be reached directly by its index in O(1) time, without passing through the others — this is called *random access*.

   **Why it is right**

   *Random access* (also called *direct access*) means you can jump straight to any position. An array allows this because its elements are stored side by side and all have the same size. The computer finds `a[i]` with one calculation:

   Address of a[i] = Base address + i × (size of one element)

   So reading `a[0]` or `a[999]` takes the same time.

   **Why the other options are wrong**

   - **(b) sequentially** — sequential access (visiting items one after another from the start) describes a linked list or a magnetic tape, not an array.
   - **(c) exponentially** and **(d) logarithmically** — these are not access methods; they describe growth rates of running time.

   **Remember for the exam**

   | Structure | Access type | Time to reach the i-th item |
   |---|---|---|
   | Array | random | O(1) |
   | Linked list | sequential | O(n) |
   | Binary search on a sorted array | — | O(log n) to *search* a value |

   - Do not confuse *accessing by index* (O(1)) with *searching for a value* (O(n) linear, O(log n) binary on a sorted array).

   </blockquote>
   </details>

32. **Which in-place procedure deletes the element at index k from a 1D array of length n (shifting remaining)?** *[nipu bhai mcq 722]*  
   (a) Swap A[k] with A[n−1], then reduce length by 1  
   (b) For i from k to n−2, set A[i] = A[i+1]  
   (c) Mark A[k] as null  
   (d) Reverse subarray [k..n−1]

   answer: b — For i from k to n−2, set A[i] = A[i+1]  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) For i from k to n−2, set A[i] = A[i+1].** This shifts every element after index k one step left, which removes A[k] while keeping the order of the rest; then the length is reduced by 1.

   **Why it is right**

   Deleting from the middle of an array leaves a gap. To close it, each later element moves one place left:

   ```c
   for (int i = k; i <= n - 2; i++)
       A[i] = A[i + 1];
   n = n - 1;
   ```

   Example: A = [10, 20, 30, 40, 50], delete k = 1 (the 20).

   - i = 1: A[1] = A[2] → [10, 30, 30, 40, 50]
   - i = 2: A[2] = A[3] → [10, 30, 40, 40, 50]
   - i = 3: A[3] = A[4] → [10, 30, 40, 50, 50]
   - Reduce the length to 4 → [10, 30, 40, 50]

   The loop stops at n − 2 because A[i + 1] must stay inside the array (the last valid index is n − 1).

   **Why the other options are wrong**

   - **(a) Swap with the last element** — this does delete in O(1), but it changes the order of the elements, so it is not "shifting the remaining" as asked.
   - **(c) Mark A[k] as null** — the slot is still there; nothing is shifted and the length does not change.
   - **(d) Reverse subarray [k..n−1]** — this only reorders the elements; nothing is removed.

   **Remember for the exam**

   | Array operation | Time |
   |---|---|
   | Delete at index k (with shifting) | O(n − k), worst O(n) |
   | Delete last element | O(1) |
   | Insert at index k (shift right) | O(n) |
   | Access by index | O(1) |

   - Insertion shifts **right** starting from the end; deletion shifts **left** starting from k.

   </blockquote>
   </details>

33. **What are the advantages of arrays?** *[nipu bhai mcq 728]*  
   (a) Objects of mixed data types can be stored  
   (b) Elements in an array cannot be sorted  
   (c) Index of first element of an array is 1  
   (d) Easier to store elements of same data type

   answer: d — Easier to store elements of same data type  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Easier to store elements of same data type.** An array is built to hold many values of one data type, one after another in memory.

   An *array* is a collection of elements of the **same data type** stored in **contiguous** (side-by-side) memory locations. Because every element has the same size, the computer can find any element directly with one formula: `address = base + index × size`. This is why reading `arr[i]` takes O(1) time (constant time, no matter how big the array is).

   ![An integer array of 12 elements stored side by side in memory, with addresses 200, 204, 208 and index 0 to 11 under each element](images/data-structure-array-contiguous-memory.webp)
   *Figure: An array stores its elements in contiguous memory, indexed from 0. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) A normal array cannot mix data types; a `struct` or a class is used for that.
   - (b) Array elements can be sorted easily (bubble sort, quick sort and others work on arrays).
   - (c) In C, C++, Java and Python the first index is 0, not 1. Even if it were true, it would not be an "advantage".

   **Remember for the exam**
   - Access by index: O(1). Search in an unsorted array: O(n). Binary search on a sorted array: O(log n).
   - Insert or delete in the middle: O(n), because elements must be shifted.
   - A static array has a **fixed size**; unused cells waste memory, and it cannot grow.
   - Name of the array = address of the first element (base address).
   - Address of `A[i]` = Base + i × (size of one element), for 0-based indexing.
   - Arrays give good cache performance because elements are next to each other.

   </blockquote>
   </details>

## Hashing & Hash Tables (29)

1. **Which of the following statement(s) is TRUE?** *[nipu bhai mcq 129]*  
   I. A hash function takes a message of arbitrary length and generates a fixed length code.

   II. A hash function takes a message of fixed length and generates a code of variable length.

   III. A hash function may give the same hash value for distinct messages.

   (a) I only  
   (b) II and III only  
   (c) I and III only  
   (d) II only

   answer: c — I and III only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) I and III only.** A hash function turns input of any length into a fixed-length output, and two different inputs can sometimes give the same output.

   A *hash function* takes a message (or key) of **any length** and produces a short **fixed-length** value called the *hash value*, *hash code* or *digest*. For example, SHA-256 always gives 256 bits, whether the input is one letter or a whole book. So statement I is true.

   The number of possible inputs is endless, but the number of possible outputs is limited (fixed length). So some different inputs **must** share the same hash value. This is called a *collision* (pigeonhole principle). So statement III is true.

   **Why the other options are wrong**
   - Statement II is false: a hash function accepts input of any length, and its output length is fixed, not variable. So (b) "II and III" and (d) "II only" are wrong.
   - (a) "I only" misses statement III, which is also true.

   **Remember for the exam**
   - Output length is fixed: MD5 = 128 bits, SHA-1 = 160 bits, SHA-256 = 256 bits.
   - A good cryptographic hash is **one-way** (cannot get the input back from the hash).
   - It should be **collision resistant**: it is very hard to find two inputs with the same hash.
   - Small change in input gives a very different hash (*avalanche effect*).
   - In a hash table, collisions are handled by **chaining** or **open addressing**.

   </blockquote>
   </details>

2. **An advantage of chained hash table (external hashing) over the open addressing scheme is** *[nipu bhai mcq 130]*  
   (a) Worst case complexity of search operations is less  
   (b) Space used is less  
   (c) Deletion is easier  
   (d) None of the above

   answer: c — Deletion is easier  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Deletion is easier.** In chaining you just remove the node from a linked list; in open addressing a deleted slot must be specially marked.

   In *chaining* (also called *external hashing* or *separate chaining*), every slot of the table holds a linked list. All keys that hash to the same slot are stored in that list. To delete a key, you go to its slot and unlink it from the list, just like deleting from any linked list.

   In *open addressing* (closed hashing), all keys live inside the table itself. A key that collided may sit a few slots away from its home slot. If you simply empty a slot, a later search may stop at that empty slot and wrongly report "not found" for a key stored further along. So deleted slots are marked as "deleted" (a *tombstone*). Search skips over them, while insert may reuse them. This makes deletion more complex.

   **Why the other options are wrong**
   - (a) Worst-case search is O(n) in both schemes, so it is not less in chaining.
   - (b) Chaining uses **more** space, because each node needs an extra pointer.
   - (d) Wrong, because (c) is a real advantage.

   **Remember for the exam**

   | Point | Chaining | Open addressing |
   |---|---|---|
   | Where keys live | Linked lists outside the table | Inside the table |
   | Load factor α | Can be more than 1 | Must stay below 1 |
   | Deletion | Easy | Needs "deleted" markers |
   | Cache performance | Poor | Better |
   | Extra space | Pointers | None |

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 and 2 only.** The function `x mod 10` keeps only the last digit of each number, so we just look at last digits.

   Work out each hash value:

   | Key | x mod 10 |
   |---|---|
   | 4322 | 2 |
   | 1334 | 4 |
   | 1471 | 1 |
   | 9679 | 9 |
   | 1989 | 9 |
   | 6171 | 1 |
   | 6173 | 3 |
   | 4199 | 9 |

   - Statement 1: 9679, 1989 and 4199 all end in 9, so they hash to 9. **True.**
   - Statement 2: 1471 and 6171 both end in 1, so they hash to 1. **True.**
   - Statement 3: The values are 1, 2, 3, 4 and 9, not all the same. **False.**
   - Statement 4: Some keys share a value (collisions), so not all are different. **False.**

   **Why the other options are wrong**
   - (a) and (b) each miss one true statement.
   - (d) picks statements 3 and 4, which are both false.

   **Remember for the exam**
   - `k mod 10` = last digit; `k mod 100` = last two digits.
   - This is the *division method*: h(k) = k mod m. A **prime** m spreads keys better than a power of 10 or 2.
   - Two different keys with the same hash value is called a *collision*.
   - Keys that hash to the same slot are called *synonyms*.

   </blockquote>
   </details>

4. **A hash table contains 10 buckets and uses linear probing to resolve collisions. The key values are integers and the hash function used is key % 10. If the values 43, 165, 62, 123, 142 are inserted in the table, in what location would the key value 142 be inserted?** *[nipu bhai mcq 130]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 6

   answer: d — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 6.** Key 142 hashes to slot 2, and slots 2, 3, 4 and 5 are already full, so linear probing places it in slot 6.

   *Linear probing* is an open addressing method. If the home slot `h(k)` is full, it tries `h(k)+1`, then `h(k)+2`, and so on (wrapping around with mod), until it finds an empty slot.

   Step-by-step with h(k) = k % 10:
   - 43 → 3 (empty) → slot **3**
   - 165 → 5 (empty) → slot **5**
   - 62 → 2 (empty) → slot **2**
   - 123 → 3 (full) → 4 (empty) → slot **4**
   - 142 → 2 (full) → 3 (full) → 4 (full) → 5 (full) → 6 (empty) → slot **6**

   ![Linear probing example with hash function key mod 5: keys 50, 70, 76, 85, 93 fill slots 0 to 4, each colliding key moving to the next free slot](images/data-structure-linear-probing-example.webp)
   *Figure: Linear probing moves a colliding key to the next free slot. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) 2 is the home slot, but 62 is already there.
   - (b) 3 is taken by 43.
   - (c) 4 is taken by 123.

   **Remember for the exam**
   - Linear probing: $(h(k) + i) \bmod m$, i = 0, 1, 2, …
   - Quadratic probing: $(h(k) + i^2) \bmod m$.
   - Double hashing: $(h_1(k) + i \cdot h_2(k)) \bmod m$.
   - Linear probing suffers from *primary clustering* (long runs of filled slots), but has the best cache performance.

   </blockquote>
   </details>

5. **What is the main advantage of using a hash table?** *[nipu bhai mcq 130]*  
   (a) Faster sorting  
   (b) Constant time search on average  
   (c) Memory efficiency  
   (d) Simple implementation

   answer: b — Constant time search on average  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Constant time search on average.** A hash table computes where a key lives, so it can find it in O(1) time on average.

   A *hash table* stores key–value pairs in an array. A *hash function* turns the key into an array index. To search, we compute the index once and look in that slot directly, instead of scanning many elements. If the hash function spreads keys well and the table is not too full, search, insert and delete all take **O(1) average time**.

   ![Components of hashing: keys go into a hash function, which maps each key to an index in the hash table that holds the value](images/data-structure-hashing-components.webp)
   *Figure: Key, hash function and hash table. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) A hash table keeps no order among keys, so it does not help with sorting.
   - (c) It is not especially memory efficient; it usually keeps empty slots (load factor below 1) to stay fast.
   - (d) It is not simpler than an array or a linked list; you also need a hash function and collision handling.

   **Remember for the exam**

   | Operation | Average | Worst case |
   |---|---|---|
   | Search | O(1) | O(n) |
   | Insert | O(1) | O(n) |
   | Delete | O(1) | O(n) |

   - Worst case happens when many keys collide into the same slot.
   - *Load factor* α = n / m (keys / slots). Smaller α means fewer collisions.
   - Used in dictionaries, symbol tables of compilers, caches and database indexing.

   </blockquote>
   </details>

6. **Consider the hash table of size seven, with starting index zero, and a hash function (3r + 4) mod 7. Assuming the has table is initially empty, which of the following is the contents of the table when the sequence 1, 3, 8, 10 is inserted into the table using closed hashing? Note that- denotes an empty location in the table (b) 1, 8, 10, –, –, –, 3** *[nipu bhai mcq 130]*  
   (a) 8, –, –, –, –, –, 10  
   (b) 1, 8, 10, –, –, –, 3  
   (c) 1, –, –, –, –, –, 3  
   (d) 1, 10, 8, –, –, –, 3

   answer: b — 1, 8, 10, –, –, –, 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 8, 10, –, –, –, 3.** With h(r) = (3r + 4) mod 7 and linear probing, the keys end up in slots 0, 1, 2 and 6.

   *Closed hashing* is another name for *open addressing*: every key is stored inside the table itself. When a slot is full, we probe the next slot (linear probing), wrapping around after the last index.

   Step-by-step (table indices 0 to 6):
   - 1 → (3·1 + 4) mod 7 = 7 mod 7 = **0** → slot 0
   - 3 → (9 + 4) mod 7 = 13 mod 7 = **6** → slot 6
   - 8 → (24 + 4) mod 7 = 28 mod 7 = **0** → full → slot **1**
   - 10 → (30 + 4) mod 7 = 34 mod 7 = **6** → full → wrap to 0 (full) → 1 (full) → slot **2**

   Final table: index 0 = 1, 1 = 8, 2 = 10, 3–5 empty, 6 = 3.

   **Why the other options are wrong**
   - (a) Puts 8 at slot 0, but key 1 reached slot 0 first.
   - (c) Leaves out keys 8 and 10, which must be stored.
   - (d) Swaps 8 and 10; 8 was inserted earlier, so it takes slot 1.

   **Remember for the exam**
   - Closed hashing = open addressing (keys inside the table).
   - Open hashing = separate chaining (keys in outside linked lists).
   - Always wrap around with mod m when probing past the last index.
   - Insertion order matters: an earlier key takes the free slot first.

   </blockquote>
   </details>

7. **Consider a hash table of size 11 that uses open addressing with linear probing. Let /(k) k mod 11 be the hash function used. A sequence of records with keys 43 36 92 87 11 4 71 13 14 is inserted into an initially empty hash table, the bins of which are indexed from zero to ten. What is the index of the bin into which the last record is inserted?** *[nipu bhai mcq 130]*  
   (a) 3  
   (b) 4  
   (c) 6  
   (d) 7

   answer: d — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 7.** The last key, 14, hashes to slot 3, and slots 3, 4, 5 and 6 are already full, so it goes to slot 7.

   The table has 11 slots (0 to 10). h(k) = k mod 11, and *linear probing* checks the next slot each time there is a collision.

   | Key | k mod 11 | Probes | Final slot |
   |---|---|---|---|
   | 43 | 10 | — | 10 |
   | 36 | 3 | — | 3 |
   | 92 | 4 | — | 4 |
   | 87 | 10 | 10 full → wrap to 0 | 0 |
   | 11 | 0 | 0 full → 1 | 1 |
   | 4 | 4 | 4 full → 5 | 5 |
   | 71 | 5 | 5 full → 6 | 6 |
   | 13 | 2 | — | 2 |
   | 14 | 3 | 3, 4, 5, 6 full → 7 | **7** |

   **Why the other options are wrong**
   - (a) 3 is the home slot of 14, but 36 is already there.
   - (b) 4 holds 92.
   - (c) 6 holds 71.

   **Remember for the exam**
   - After the last index (10), linear probing wraps to index 0.
   - A run of filled slots grows and grows: this is *primary clustering*, the main weakness of linear probing.
   - Number of probes for 14 here = 5 (slots 3, 4, 5, 6, 7).

   </blockquote>
   </details>

8. **Consider a hash table with 9 slots. The hash function is h(k) = k mod 9. The collisions are resolved by chaining. The following 9 keys are inserted in the order: 5, 28, 19, 15, 20, 33, 12, 17, 10 The maximum, minimum, and average chain lengths in the hash table, respectively, are** *[nipu bhai mcq 130]*  
   (a) 3.0, and 1  
   (b) 3, 3, and 3  
   (c) 4, 0, and 1  
   (d) 3,0, and 2

   answer: a — 3.0, and 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3, 0 and 1.** The longest chain has 3 keys, some slots are empty (length 0), and the average is 9 keys / 9 slots = 1.

   In *chaining*, each slot holds a linked list of all keys that hash to it. The *chain length* of a slot is the number of keys in its list.

   h(k) = k mod 9:
   - 5 → 5, 28 → 1, 19 → 1, 15 → 6, 20 → 2, 33 → 6, 12 → 3, 17 → 8, 10 → 1

   | Slot | Keys | Length |
   |---|---|---|
   | 0 | — | 0 |
   | 1 | 28, 19, 10 | 3 |
   | 2 | 20 | 1 |
   | 3 | 12 | 1 |
   | 4 | — | 0 |
   | 5 | 5 | 1 |
   | 6 | 15, 33 | 2 |
   | 7 | — | 0 |
   | 8 | 17 | 1 |

   - Maximum = 3 (slot 1), Minimum = 0 (slots 0, 4, 7), Average = 9 / 9 = **1**.

   **Why the other options are wrong**
   - (b) 3, 3, 3 would need every slot to have 3 keys (27 keys).
   - (c) The maximum is 3, not 4.
   - (d) The average is 1, not 2.

   **Remember for the exam**
   - Average chain length = load factor α = n / m.
   - Expected search time in chaining = O(1 + α).
   - Worst case = all keys in one chain = O(n).

   </blockquote>
   </details>

9. **Consider a hash table with 100 slots. Collisions are resolved using chaining. Assuming simple uniform hashing, what is the probability that the first 3 slots are unfilled after the first 3 insertions?** *[nipu bhai mcq 131]*  
   (a) $(97 \times 97 \times 97)/100^3$  
   (b) $(99 \times 98 \times 97)/100^3$  
   (c) $(97 \times 96 \times 95)/100^3$  
   (d) $(97 \times 96 \times 95)/(3! \times 100^3)$

   answer: a — $(97 \times 97 \times 97)/100^3$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) $(97 \times 97 \times 97)/100^3$.** Each of the 3 keys must avoid the first 3 slots, and each has 97 safe slots out of 100.

   *Simple uniform hashing* means every key is equally likely to go to any of the 100 slots, independently of the other keys. With *chaining*, a key can go to a slot that is already used (it is just added to that slot's list), so the number of safe slots does **not** drop after each insertion.

   - Chance that one key misses slots 0, 1 and 2 = 97 / 100.
   - The 3 insertions are independent, so we multiply:

   $$P = \frac{97}{100} \times \frac{97}{100} \times \frac{97}{100} = \frac{97^3}{100^3}$$

   **Why the other options are wrong**
   - (b) $(99 \times 98 \times 97)/100^3$ is the chance that the 3 keys go to 3 **different** slots (no collision), a different question.
   - (c) $(97 \times 96 \times 95)$ wrongly assumes each key removes a slot. In chaining, a filled slot can still take more keys.
   - (d) Dividing by 3! has no reason here; the order of insertion is already fixed.

   **Remember for the exam**
   - Probability that one key goes to a given slot = 1/m.
   - Probability that n keys all avoid k given slots = $((m-k)/m)^n$.
   - Probability of no collision among n keys = $\frac{m(m-1)\cdots(m-n+1)}{m^n}$ (birthday-problem style).

   </blockquote>
   </details>

10. **A hash function f defined as f(key) key mod 7, with linear probing, is used to insert the keys 37, 38, 72, 48, 98, 11, 56, into a table indexed from 0 to 6. What will be the location of key 11?** *[nipu bhai mcq 131]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 5.** Key 11 hashes to slot 4, which is already taken by 72, so linear probing moves it to slot 5.

   h(key) = key mod 7, table indices 0 to 6, *linear probing* (try the next slot on a collision):

   | Key | key mod 7 | Probes | Final slot |
   |---|---|---|---|
   | 37 | 2 | — | 2 |
   | 38 | 3 | — | 3 |
   | 72 | 2 | 2 full → 3 full → 4 | 4 |
   | 48 | 6 | — | 6 |
   | 98 | 0 | — | 0 |
   | 11 | 4 | 4 full → 5 | **5** |
   | 56 | 0 | 0 full → 1 | 1 |

   **Why the other options are wrong**
   - (a) Slot 3 holds 38.
   - (b) Slot 4 is the home slot of 11, but 72 was placed there earlier.
   - (d) Slot 6 holds 48, and 11 never reaches it.

   **Remember for the exam**
   - In linear probing, a key that collided (like 72) occupies another key's home slot; this causes more collisions later. This growth of filled runs is *primary clustering*.
   - After all 7 keys, the table is full (load factor α = 7/7 = 1). An open addressing table cannot take any more keys.

   </blockquote>
   </details>

11. **Which among the following is the best technique to handle collision?** *[nipu bhai mcq 131]*  
   (a) Quadratic probing  
   (b) Linear probing  
   (c) Double hashing  
   (d) Separate chaining

   answer: a — Quadratic probing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer (as keyed by the source MCQ bank): (a) Quadratic probing.** It removes the *primary clustering* problem of linear probing. The question is loosely worded, because no collision method is best in every case.

   When two keys hash to the same slot, we get a *collision*. *Open addressing* methods find another free slot inside the table:
   - *Linear probing* checks h, h+1, h+2, … Filled slots join into long runs. A new key landing anywhere in the run must walk to its end. This is called **primary clustering**.
   - *Quadratic probing* checks h, h+1², h+2², h+3², … The jumps grow, so keys spread out and long runs do not form. It still has milder **secondary clustering**: keys with the same home slot follow the same probe path.

   That is why the source quiz calls quadratic probing the best choice among these options.

   **Why the other options are wrong (by the key)**
   - (b) Linear probing is the simplest, but it suffers most from primary clustering.
   - (c) Double hashing removes both kinds of clustering, but it needs a second hash function and more computing time. Many textbooks rate it the best open addressing method, which is why this question is ambiguous.
   - (d) Separate chaining needs extra memory for linked-list pointers and has poor cache performance.

   **Remember for the exam**

   | Method | Probe sequence | Clustering | Cache performance |
   |---|---|---|---|
   | Linear probing | h + i | Primary | Best |
   | Quadratic probing | h + i² | Secondary | Medium |
   | Double hashing | h₁ + i·h₂ | Almost none | Poor |
   | Separate chaining | linked list per slot | None | Poor |

   </blockquote>
   </details>

12. **An advantage of chained hash table over the open addressing scheme is** *[nipu bhai mcq 131]*  
   (a) Worst case complexity of search operation is less  
   (b) Space used is less  
   (c) Deletion easier  
   (d) None of the above

   answer: c — Deletion easier  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Deletion easier.** In a chained hash table you just unlink the key from its list; open addressing needs special "deleted" markers.

   A *chained hash table* (separate chaining) keeps a linked list at every slot. All keys that hash to a slot sit in that slot's list. Deleting a key is the same as deleting a node from a linked list.

   In *open addressing*, all keys are stored in the table itself, and a key may sit away from its home slot after probing. If a slot is simply emptied, a search for a key stored after it will stop early at the empty slot and fail. So the slot must be marked "deleted" (a *tombstone*): search passes over it, insert can reuse it. This extra work makes deletion harder.

   **Why the other options are wrong**
   - (a) Worst-case search is O(n) for both methods.
   - (b) Chaining uses more space, because every node stores a pointer.
   - (d) Wrong, because easier deletion is a real advantage.

   **Remember for the exam**
   - Chaining: table never "fills up"; load factor α can exceed 1.
   - Open addressing: α must be less than 1; needs a good probing method.
   - Chaining = *open hashing*; open addressing = *closed hashing*.
   - Open addressing has better cache performance; chaining has easier deletion.

   </blockquote>
   </details>

13. **The goal of hashing is to produce a search that takes** *[nipu bhai mcq 131]*  
   (a) O(1) time  
   (b) O(n2) time  
   (c) O(log n) time  
   (d) O(n log n) time

   answer: a — O(1) time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(1) time.** Hashing computes the position of a key directly, so the goal is to find it in constant time.

   In *hashing*, a *hash function* converts a key into an index of an array called the *hash table*. To search, we compute that index once and look in that slot. The time does not depend on how many keys are stored, so it is O(1). This holds **on average**, when the hash function spreads keys well and the table is not too full. When many keys collide, search can become O(n) in the worst case.

   **Why the other options are wrong**
   - (b) O(n²) is the time of slow sorting methods like bubble sort, not a search goal.
   - (c) O(log n) is the time of binary search or a balanced BST search. Hashing tries to beat this.
   - (d) O(n log n) is the time of good comparison sorts like merge sort.

   **Remember for the exam**

   | Search method | Time |
   |---|---|
   | Linear search | O(n) |
   | Binary search (sorted array) | O(log n) |
   | Balanced BST (AVL, Red-Black) | O(log n) |
   | Hashing (average) | O(1) |
   | Hashing (worst case) | O(n) |

   - Load factor α = n/m; keeping α small keeps hashing close to O(1).

   </blockquote>
   </details>

14. **What is the hash function used in Double Hashing?** *[nipu bhai mcq 131]*  
   (a) (h1(k) – i\*h2(k))mod m  
   (b) h1(k) + h2(k)  
   (c) (h1(k) + i\*h2(k))mod m  
   (d) (h1(k) + h2(k))mod m

   answer: c — (h1(k) + i\*h2(k))mod m  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) $(h_1(k) + i \cdot h_2(k)) \bmod m$.** Double hashing starts at $h_1(k)$ and jumps by a step of $h_2(k)$ on each collision.

   *Double hashing* is an open addressing method that uses **two** hash functions:
   - $h_1(k)$ gives the first (home) slot.
   - $h_2(k)$ gives the **step size** for later probes.
   - On the i-th probe (i = 0, 1, 2, …) we try slot $(h_1(k) + i \cdot h_2(k)) \bmod m$.

   Because the step size depends on the key, two keys with the same home slot usually follow different paths. This removes both primary and secondary clustering. $h_2(k)$ must never be 0, otherwise the probe stays on the same slot.

   ![Double hashing example: table of size 7, key 72 collides at slot 2 and moves to slot 5 using h1(72) + 1 times h2(72), where h2(k) = 1 + (k mod 5)](images/data-structure-double-hashing-example.webp)
   *Figure: Double hashing places key 72 at slot (2 + 1 × 3) mod 7 = 5. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Uses minus instead of plus; this is not the standard formula.
   - (b) Has no probe number i and no mod m, so it gives one fixed position only.
   - (d) Has no i, so every probe gives the same slot.

   **Remember for the exam**
   - A common choice: $h_2(k) = R - (k \bmod R)$, where R is a prime smaller than m.
   - Table size m should be prime so every slot can be reached.
   - Double hashing: least clustering, but poor cache performance and extra computation.

   </blockquote>
   </details>

15. **Which of the following techniques offer better cache performance?** *[nipu bhai mcq 131]*  
   (a) Quadratic probing  
   (b) Linear probing  
   (c) Double hashing  
   (d) Rehashing

   answer: b — Linear probing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Linear probing.** Linear probing checks slots that sit next to each other in memory, so they are usually already in the CPU cache.

   A *cache* is a small, very fast memory near the CPU. When the CPU reads one memory location, it also loads nearby locations (a *cache line*) into the cache. So reading neighbouring addresses is very fast. This idea is called *locality of reference*.

   *Linear probing* tries h, h+1, h+2, … — neighbouring array cells. After the first slot is loaded, the next few are often already in the cache. This gives the **best cache performance** among the probing methods.

   **Why the other options are wrong**
   - (a) Quadratic probing jumps by 1, 4, 9, 16 … slots, so probes soon leave the cache line. Its cache performance is in the middle.
   - (c) Double hashing jumps by a key-dependent step and visits scattered slots. It has the **poorest** cache performance.
   - (d) Rehashing means building a bigger table and inserting all keys again; it is not a probing method and is slow.

   **Remember for the exam**

   | Method | Cache performance | Clustering |
   |---|---|---|
   | Linear probing | Best | Primary clustering |
   | Quadratic probing | Medium | Secondary clustering |
   | Double hashing | Poor | Almost none |
   | Separate chaining | Poor (linked nodes) | None |

   </blockquote>
   </details>

16. **The average search time of hashing with linear probing will be less if the load factor** *[nipu bhai mcq 166]*  
   (a) Is far less than one  
   (b) Equals one  
   (c) Is far greater than one  
   (d) None of these

   answer: a — Is far less than one  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Is far less than one.** A small load factor means the table is mostly empty, so collisions are rare and probe sequences are short.

   The *load factor* α = n / m, where n is the number of stored keys and m is the number of slots. In *linear probing* every key is stored inside the table, so α can be at most 1.

   When α is small (say 0.2), most slots are empty, so a new key usually finds its home slot free. When α gets close to 1, long runs of filled slots form and a search may walk through many of them. Knuth's analysis of linear probing gives the expected probes for a successful search as about $\frac{1}{2}\left(1 + \frac{1}{1-\alpha}\right)$. This number grows very fast as α nears 1.

   **Why the other options are wrong**
   - (b) α = 1 means the table is full; searches become very slow and no new key fits.
   - (c) α greater than 1 is impossible for linear probing, because there are more keys than slots.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**
   - α = n / m.
   - Open addressing: α ≤ 1 always; keep α around 0.5–0.7 in practice.
   - Separate chaining: α can be more than 1; expected search time is O(1 + α).
   - When α crosses a limit, the table is *rehashed* into a bigger table (usually about double the size).

   </blockquote>
   </details>

17. **A hash table can store a maximum of 10 records. Currently there are records in locations 1, 3, 4, 7,8,9,10. The probability of a new record going into location 2, with a hash function resolving collisions by linear probing is** *[nipu bhai mcq 166]*  
   (a) 0.6  
   (b) 0.1  
   (c) 0.2  
   (d) 0.5

   answer: a — 0.6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0.6.** A new record reaches location 2 if it hashes to 2 itself, or to any full location in the run just before 2 (7, 8, 9, 10 and 1, wrapping around).

   The table has slots 1 to 10. Full: 1, 3, 4, 7, 8, 9, 10. Empty: 2, 5, 6. Each record is equally likely to hash to any of the 10 slots (probability 1/10 each). With *linear probing*, a record that lands on a full slot moves forward one slot at a time, wrapping from 10 back to 1, until it finds an empty slot.

   Check each home slot:
   - 2 → empty → stays at **2**
   - 1 → full → 2 → lands at **2**
   - 10 → full → 1 full → lands at **2**
   - 9 → 10, 1 full → lands at **2**
   - 8 → 9, 10, 1 full → lands at **2**
   - 7 → 8, 9, 10, 1 full → lands at **2**
   - 3 → 4 full → lands at 5 (not 2)
   - 4 → lands at 5; 5 → 5; 6 → 6

   So 6 home slots (7, 8, 9, 10, 1, 2) lead to location 2. Probability = 6/10 = **0.6**.

   **Why the other options are wrong**
   - (b) 0.1 counts only slot 2 itself and ignores probing.
   - (c) 0.2 counts only slots 1 and 2 and forgets the wrap-around from 10 to 1.
   - (d) 0.5 misses one of the slots in the run.

   **Remember for the exam**
   - Probability an empty slot gets the next key = (1 + length of the full run just before it) / m.
   - This is why big clusters grow even bigger: *primary clustering*.

   </blockquote>
   </details>

18. **Consider a hashing function that resolves collision by quadratic probing. Assume the address space is indexed from 1 to 8. Which of the following locations will never be probed if a collision occurs at position 4?** *[nipu bhai mcq 166]*  
   (a) 4  
   (b) 5  
   (c) 8  
   (d) 2

   answer: d — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2.** Quadratic probing from position 4 only ever reaches positions 4, 5 and 8, so location 2 is never probed.

   *Quadratic probing* tries $(h + i^2) \bmod m$ for i = 0, 1, 2, … Here h = 4 and m = 8. With addresses 1 to 8, a result of 0 after mod 8 means location 8.

   | i | 4 + i² | mod 8 | Location |
   |---|---|---|---|
   | 0 | 4 | 4 | 4 |
   | 1 | 5 | 5 | 5 |
   | 2 | 8 | 0 | 8 |
   | 3 | 13 | 5 | 5 |
   | 4 | 20 | 4 | 4 |
   | 5 | 29 | 5 | 5 |
   | 6 | 40 | 0 | 8 |
   | 7 | 53 | 5 | 5 |

   The pattern repeats: only 4, 5 and 8 are ever visited.

   **Why the other options are wrong**
   - (a) 4 is the starting (home) position, so it is probed.
   - (b) 5 is the first probe (4 + 1).
   - (c) 8 is the second probe (4 + 4 = 8).

   **Remember for the exam**
   - Quadratic probing may **not** visit every slot. That is a known weakness.
   - If m is prime and the table is at most half full (α ≤ 0.5), quadratic probing is guaranteed to find an empty slot.
   - Quadratic probing removes primary clustering but still has *secondary clustering*.

   </blockquote>
   </details>

19. **A hash table has space for 100 records. What is the probability of collision before the table is 10% full?** *[nipu bhai mcq 166]*  
   (a) 0.45  
   (b) 0.5  
   (c) 0.3  
   (d) 0.34 (approximately)

   answer: a — 0.45  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer (standard key): (a) 0.45.** Ten records fill 10% of the table. Record k collides with chance (k − 1)/100, and the key adds these chances: (0 + 1 + 2 + … + 9)/100 = 45/100 = 0.45.

   A *collision* happens when a new record hashes to a slot that is already used. Assume each record is equally likely to go to any of the 100 slots. 10% of 100 is 10 records.

   - 1st record: table empty, chance of collision = 0/100
   - 2nd record: 1 slot used, chance = 1/100
   - 3rd record: chance = 2/100
   - …
   - 10th record: chance = 9/100

   The usual textbook answer adds these:

   $$\frac{0 + 1 + 2 + \dots + 9}{100} = \frac{45}{100} = 0.45$$

   Note: this sum is a quick estimate (an upper bound). The exact "birthday problem" value is $1 - \frac{100 \times 99 \times \dots \times 91}{100^{10}} \approx 0.37$. MCQ answer keys use the 0.45 method, so choose 0.45.

   **Why the other options are wrong**
   - (b) 0.5 does not come from either method.
   - (c) 0.3 is too low for both methods.
   - (d) 0.34 is not produced by the standard method; the exact value is about 0.37, not 0.34.

   **Remember for the exam**
   - Quick method for n records in m slots: $\frac{1 + 2 + \dots + (n-1)}{m} = \frac{n(n-1)}{2m}$.
   - Exact chance of **no** collision: $\frac{m(m-1)\cdots(m-n+1)}{m^n}$.
   - Same idea as the *birthday paradox*: collisions appear much earlier than people expect.

   </blockquote>
   </details>

20. **A hash function randomly distributes records one by one in a space that can hold x number of records. The probability that the m$^{th}$ record is the first record to result in collision is** *[nipu bhai mcq 166]*  
   (a) (x – 1) (x – 2)...(x – (m – 2))(m – 1)/X$^{m-1}$  
   (b) (x – 1)(x – 2)...(x – (m – 1))(m – 1)/X$^{m-1}$  
   (c) (x – 1)(x – 2)...(x – (m – 2))(m – 1)/X$^{m}$  
   (d) (x – 1)(x – 2)...(x – (m – 2))(m – 1)/X$^{m}$

   answer: a — (x – 1) (x – 2)...(x – (m – 2))(m – 1)/X$^{m-1}$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) $(x-1)(x-2)\cdots(x-(m-2))(m-1)/x^{m-1}$.** The first m − 1 records must all land in different places, and the m-th record must land in one of those m − 1 used places.

   Each record goes to any of the x places with equal chance (1/x per place), independently.

   - Record 1: any place, probability $x/x = 1$.
   - Record 2 must avoid 1 used place: $(x-1)/x$.
   - Record 3 must avoid 2 used places: $(x-2)/x$.
   - …
   - Record m − 1 must avoid m − 2 used places: $(x-(m-2))/x$.
   - Record m must **hit** one of the m − 1 used places: $(m-1)/x$.

   Multiply them:

   $$P = \frac{(x-1)(x-2)\cdots(x-(m-2))\,(m-1)}{x^{m-1}}$$

   The denominator has m − 1 factors of x (records 2 to m), because record 1 contributed $x/x = 1$.

   **Why the other options are wrong**
   - (b) The product goes up to (x − (m − 1)), one factor too many; that would mean record m also avoided collision.
   - (c) and (d) Divide by $x^m$, which counts one x too many.

   **Remember for the exam**
   - Probability of no collision in the first n records = $\frac{x(x-1)\cdots(x-n+1)}{x^n}$.
   - "First collision at record m" = (no collision in first m − 1) × ((m − 1)/x).
   - Same reasoning as the *birthday problem*.

   </blockquote>
   </details>

21. **Keys 10, 17, 24, 5, 12 are inserted into a hash table of size 7 using h(k) = k mod 7 with chaining. The length of the longest chain is** *[nipu bhai mcq clouditorg exam]*  
   (a) 5  
   (b) 3  
   (c) 4  
   (d) 2

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3.** Keys 10, 17 and 24 all give 3 when divided by 7, so slot 3 has a chain of 3 keys.

   In *chaining*, every slot holds a linked list (a *chain*). All keys that hash to the same slot go into that list.

   h(k) = k mod 7:
   - 10 mod 7 = 3
   - 17 mod 7 = 3
   - 24 mod 7 = 3
   - 5 mod 7 = 5
   - 12 mod 7 = 5

   | Slot | Chain | Length |
   |---|---|---|
   | 3 | 10 → 17 → 24 | **3** |
   | 5 | 5 → 12 | 2 |
   | others | empty | 0 |

   **Why the other options are wrong**
   - (a) 5 would need all five keys in one slot; 5 and 12 go to slot 5.
   - (c) 4 is more than any slot has.
   - (d) 2 is the length of the chain at slot 5, not the longest.

   **Remember for the exam**
   - Keys that differ by a multiple of m (here 10, 17, 24 differ by 7) always collide under k mod m.
   - Average chain length = load factor α = n/m = 5/7 here.
   - Searching a chain of length L takes O(L) time.

   </blockquote>
   </details>

22. **A table of size 10 uses h(k) = k mod 10 with linear probing. After inserting 27, 18, 29, 28, 39 in order, key 39 is stored at index** *[nipu bhai mcq clouditorg exam]*  
   (a) 9  
   (b) 0  
   (c) 1  
   (d) 2

   answer: c — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1.** Key 39 hashes to 9; slots 9 and 0 are already full, so linear probing wraps around and places it at index 1.

   h(k) = k mod 10, indices 0 to 9, *linear probing* with wrap-around:

   | Key | k mod 10 | Probes | Final index |
   |---|---|---|---|
   | 27 | 7 | — | 7 |
   | 18 | 8 | — | 8 |
   | 29 | 9 | — | 9 |
   | 28 | 8 | 8 full → 9 full → wrap to 0 | 0 |
   | 39 | 9 | 9 full → 0 full → 1 | **1** |

   **Why the other options are wrong**
   - (a) 9 is the home slot of 39, but 29 is there.
   - (b) 0 was taken by 28 just before.
   - (d) 2 is never reached, because index 1 is free.

   **Remember for the exam**
   - Linear probing formula: $(h(k) + i) \bmod m$. The mod makes the search wrap from the last index back to 0.
   - Keys from different home slots (28 from 8, 39 from 9) join the same run — this is *primary clustering*.

   </blockquote>
   </details>

23. **A hash table can store a maximum of 10 records (locations 1 to 10). Currently there are records in locations 2, 3, 5, 6, 7, 8 and 9. The probability of a new record going into location 4, with collisions resolved by linear probing, is** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.2  
   (b) 0.1  
   (c) 0.6  
   (d) 0.3

   answer: d — 0.3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 0.3.** A new record ends at location 4 only if it hashes to 2, 3 or 4, which is 3 out of 10 locations.

   Full: 2, 3, 5, 6, 7, 8, 9. Empty: 1, 4, 10. Every record is equally likely to hash to any of the 10 locations. With *linear probing*, a record that hits a full location moves forward one place at a time.

   Check the home locations:
   - 4 → empty → stays at **4**
   - 3 → full → 4 → lands at **4**
   - 2 → full → 3 full → lands at **4**
   - 1 → empty → stays at 1 (not 4)
   - 5, 6, 7, 8, 9 → move forward to 10
   - 10 → stays at 10

   So 3 home locations (2, 3, 4) lead to location 4. Probability = 3/10 = **0.3**.

   **Why the other options are wrong**
   - (a) 0.2 forgets one of the slots in the run (2 or 3).
   - (b) 0.1 counts only location 4 itself.
   - (c) 0.6 is the chance for location 10 (homes 5 to 10), not location 4.

   **Remember for the exam**
   - Chance for an empty slot = (1 + length of the full run just before it) / m.
   - Here: run before 4 is {2, 3} → (1 + 2)/10 = 0.3; run before 10 is {5,…,9} → (1 + 5)/10 = 0.6.
   - Big runs attract more keys and grow bigger: *primary clustering*.

   </blockquote>
   </details>

24. **A hash table has space for 80 records. What is the probability of collision before the table is 10% full?** *[nipu bhai mcq clouditorg exam]*  
   (a) 0.35  
   (b) 0.1  
   (c) 0.28  
   (d) 0.5

   answer: a — 0.35  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0.35.** 10% of 80 is 8 records. Record k collides with chance (k − 1)/80, and the standard method adds these: (1 + 2 + … + 7)/80 = 28/80 = 0.35.

   A *collision* happens when a new record hashes to a slot that is already used. Assume each record goes to any of the 80 slots with equal chance.

   - 1st record: chance of collision = 0/80
   - 2nd record: 1 slot used → 1/80
   - 3rd record: 2/80
   - …
   - 8th record: 7/80

   Standard textbook method (the same one used in the classic "100 records, 10% full → 0.45" question):

   $$\frac{1 + 2 + \dots + 7}{80} = \frac{28}{80} = 0.35$$

   Note: this sum is a quick estimate. The exact value $1 - \frac{80 \times 79 \times \dots \times 73}{80^8}$ is about 0.30, but exam keys use the sum method.

   **Why the other options are wrong**
   - (b) 0.1 is only the "10% full" figure, not a probability of collision.
   - (c) 0.28 comes from 28/100, dividing by the wrong table size.
   - (d) 0.5 does not come from any standard method.

   **Remember for the exam**
   - Quick formula: $\frac{n(n-1)}{2m}$ for n records in m slots. Here $\frac{8 \times 7}{2 \times 80} = 0.35$.
   - For 100 slots and 10 records: $\frac{10 \times 9}{200} = 0.45$.

   </blockquote>
   </details>

25. **Which collision resolution method uses linked lists?** *[nipu bhai mcq clouditorg exam]*  
   (a) Linear Probing  
   (b) Quadratic Probing  
   (c) Chaining  
   (d) Rehashing

   answer: c — Chaining  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Chaining.** In chaining, every slot of the hash table points to a linked list that holds all keys hashed to that slot.

   *Separate chaining* handles a collision by not moving the key anywhere else. If two keys hash to the same slot, the second key is simply added to the linked list (the *chain*) of that slot. To search, we go to the slot and walk through its list.

   ![Separate chaining with hash function key mod 5: slot 2 holds 12 linked to 22, and slot 0 holds 15](images/data-structure-separate-chaining-example.webp)
   *Figure: Keys 12 and 22 both hash to slot 2 and are kept in one linked list. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Linear probing is open addressing: it stores the key in the next free slot of the same table, no linked list.
   - (b) Quadratic probing is also open addressing: it jumps by 1², 2², 3² … slots.
   - (d) Rehashing means building a larger table and inserting all keys again when the table gets too full.

   **Remember for the exam**
   - Chaining = *open hashing* = *external hashing*.
   - Open addressing (linear, quadratic, double hashing) = *closed hashing*.
   - Chaining: load factor α can be more than 1; table never fills up; deletion is easy.
   - Expected search time with chaining = O(1 + α); worst case O(n).
   - Java 8+ `HashMap` turns a long chain into a balanced tree (Red-Black tree).

   </blockquote>
   </details>

26. **What is the worst-case time complexity of searching for an element in a Hash Table that uses chaining for collision resolution?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n log n)

   answer: c — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(n).** In the worst case every key hashes to the same slot, so the table becomes one long linked list that must be searched one by one.

   With *chaining*, each slot holds a linked list of the keys that hash to it. Normally the keys are spread out, the lists are short, and search is O(1) on average. But if the hash function is bad (or we are unlucky), all n keys may land in **one** slot. Then searching means walking a list of n nodes, which is O(n).

   **Why the other options are wrong**
   - (a) O(1) is the **average** case, not the worst case.
   - (b) O(log n) needs a balanced tree in each slot; a plain linked-list chain does not give it.
   - (d) O(n log n) is the time of sorting, not of one search.

   **Remember for the exam**

   | Case | Search time (chaining) |
   |---|---|
   | Average | O(1 + α) |
   | Worst | O(n) |
   | Worst, if each chain is a balanced BST | O(log n) |

   - α = n/m is the *load factor*.
   - Java 8+ `HashMap` converts a long chain into a Red-Black tree to keep the worst case O(log n).
   - Open addressing also has O(n) worst-case search.

   </blockquote>
   </details>

27. **Which data structure gives O(1) average search time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Tree  
   (b) Hash Table  
   (c) Linked List  
   (d) Queue

   answer: b — Hash Table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Hash Table.** A hash table computes the slot of a key directly, so it finds the key in O(1) time on average.

   A *hash table* uses a *hash function* to turn a key into an array index. Searching means computing the index and checking that slot (and its short chain or probe sequence). If the keys are spread evenly and the load factor is small, the work does not grow with n, so the average time is O(1).

   **Why the other options are wrong**
   - (a) Binary Tree: a general binary tree may need O(n); even a balanced BST needs O(log n).
   - (c) Linked List: must be scanned node by node, O(n).
   - (d) Queue: is not made for searching; finding an item needs O(n).

   **Remember for the exam**

   | Data structure | Average search |
   |---|---|
   | Unsorted array / linked list | O(n) |
   | Sorted array (binary search) | O(log n) |
   | Balanced BST (AVL, Red-Black) | O(log n) |
   | Unbalanced BST | O(log n) average, O(n) worst |
   | Hash table | O(1) average, O(n) worst |

   </blockquote>
   </details>

28. **A hash table of size 7 uses h(k) = k mod 7 with linear probing. After inserting 15, 22, 8, 29, 1 in this order, at which index is key 1 stored?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 1  
   (b) 6  
   (c) 5  
   (d) 4

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 5.** All five keys hash to slot 1, so linear probing pushes each new key one place further; key 1 ends at index 5.

   h(k) = k mod 7, indices 0 to 6, *linear probing*:

   | Key | k mod 7 | Probes | Final index |
   |---|---|---|---|
   | 15 | 1 | — | 1 |
   | 22 | 1 | 1 full → 2 | 2 |
   | 8 | 1 | 1, 2 full → 3 | 3 |
   | 29 | 1 | 1, 2, 3 full → 4 | 4 |
   | 1 | 1 | 1, 2, 3, 4 full → 5 | **5** |

   **Why the other options are wrong**
   - (a) 1 is the home slot of key 1, but 15 is already there.
   - (b) 6 is never reached, because index 5 is free.
   - (d) 4 is taken by 29.

   **Remember for the exam**
   - All these keys differ by multiples of 7, so they share one home slot — the worst case for k mod 7.
   - The i-th key with the same home slot needs i probes in linear probing; total probes grow like 1 + 2 + … + n.
   - This long run of filled slots is *primary clustering*.

   </blockquote>
   </details>

29. **A hash table of length 10 uses open addressing with hash function h(k)=k mod 10, and linear probing. After inserting 6 values into an empty hash table, the table is as shown below.** *[nipu bhai mcq 733]*  
   | 0 | |
   |---|---|
   | 1 | |
   | 2 | 42 |
   | 3 | 23 |
   | 4 | 34 |
   | 5 | 52 |
   | 6 | 46 |
   | 7 | 33 |
   | 8 | |
   | 9 | |
   Which one of the following choices gives a possible order in which the key values could have been inserted in the table?

   (a) 46, 42, 34, 52, 23, 33  
   (b) 34, 42, 23, 52, 33, 46  
   (c) 46, 34, 42, 23, 52, 33  
   (d) 42, 46, 33, 23, 34, 52

   answer: c — 46, 34, 42, 23, 52, 33  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 46, 34, 42, 23, 52, 33.** Inserting this order with h(k) = k mod 10 and linear probing builds exactly the given table.

   Home slots: 42 → 2, 23 → 3, 34 → 4, 52 → 2, 46 → 6, 33 → 3. In the table, 42, 23, 34 and 46 sit in their home slots. But 52 sits at 5 (home 2) and 33 at 7 (home 3). So:
   - 42, 23 and 34 must be inserted **before** 52, so that 52 is pushed to 5.
   - 42, 23, 34, 52 and 46 must all be inserted **before** 33, so that 33 is pushed past 3, 4, 5, 6 to 7.

   Trace option (c):
   - 46 → 6, 34 → 4, 42 → 2, 23 → 3
   - 52 → 2 full, 3 full, 4 full → **5**
   - 33 → 3, 4, 5, 6 full → **7**

   Result: 2 = 42, 3 = 23, 4 = 34, 5 = 52, 6 = 46, 7 = 33. It matches.

   **Why the other options are wrong**
   - (a) 52 comes before 23, so 52 takes slot 3 and 23 is pushed to 5.
   - (b) 33 comes before 46, so 33 takes slot 6 and 46 is pushed to 7.
   - (d) 33 comes before 23 and 34, so 33 takes slot 3 and the rest shift.

   **Remember for the exam**
   - A key found in its home slot was inserted before any key that probed past that slot.
   - A key that probed must come **after** every key sitting in the slots it skipped.
   - Quick check trick: for each displaced key, list the slots it jumped over; those keys must appear earlier in the order.

   </blockquote>
   </details>

## Linked List (24)

1. **In the worst case, the number of comparisons needed to search singly linked list of length n for a given element is** *[nipu bhai mcq 104]*  
   (a) log₂n  
   (b) O(n²)  
   (c) log₂n − 1  
   (d) n

   answer: d — n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) n.** In the worst case, the item is at the last node or is not in the list at all, so you must compare it with every one of the n nodes.

   A singly linked list has no index. You can only start at the head and follow the `next` links one node at a time. This is called *linear search* (checking items one by one). If the key sits in the last node, or is missing, you visit all n nodes and make n comparisons. So the worst case is n comparisons, which is O(n) time.

   **Why the other options are wrong:**
   - (a) log₂n — this is the cost of *binary search*, which needs jumping to the middle. A linked list cannot jump.
   - (b) O(n²) — far too high; one pass over the list is enough.
   - (c) log₂n − 1 — again a binary-search style count; it does not apply here.

   **Remember for the exam:**

   | Operation on a singly linked list | Time |
   |---|---|
   | Search (worst case) | O(n), n comparisons |
   | Access k-th element | O(k), worst O(n) |
   | Insert / delete at head | O(1) |
   | Insert at tail (no tail pointer) | O(n) |
   | Insert at tail (with tail pointer) | O(1) |

   - Best case of search: 1 comparison (key is at the head).
   - Average case of a successful search: about (n + 1)/2 comparisons.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The elements in the list are sorted in non-decreasing order of data value.** This is GATE CS 2003. In the original question the last part is `f(p->next)`, a recursive call, so the function checks every pair of neighbouring nodes.

   The correct original code is:

   ```c
   int f(struct item *p)
   {
       return ((p == NULL) || (p->next == NULL) ||
               ((p->data <= p->next->data) && f(p->next)));
   }
   ```

   How it works, step by step:
   - If the list is empty (`p == NULL`), it returns 1. An empty list counts as sorted.
   - If only one node is left (`p->next == NULL`), it returns 1. One element is always sorted.
   - Otherwise it checks `p->data <= p->next->data` (this node is not bigger than the next one) **and** calls itself on the rest of the list.
   - `&&` and `||` *short-circuit*: they stop as soon as the result is known. So the first pair that is out of order makes the whole answer 0.

   Because the test is `<=`, equal neighbours are allowed. "Each value is less than or equal to the next" is exactly the meaning of **non-decreasing order**, e.g. 2 → 5 → 5 → 9.

   Note: the printed code shows `(p->next)` instead of `f(p->next)`. That looks like a transcription slip; with it, only the first two nodes would be compared, and the question would have no correct option.

   **Why the other options are wrong:**
   - (a) Empty or one-element lists do return 1, but so do longer sorted lists, so "if and only if" fails.
   - (c) Non-increasing means each value ≥ the next; the code tests `<=`, the opposite.
   - (d) A list like 5 → 5 → 5 returns 1, even though all values are the same.

   **Remember for the exam:**
   - `<=` between neighbours → non-decreasing (ascending, duplicates allowed).
   - `<` between neighbours → strictly increasing.
   - `>=` → non-increasing; `>` → strictly decreasing.
   - This check runs in O(n) time; the recursive version also uses O(n) stack space.

   </blockquote>
   </details>

3. **In a circularly linked list organization, insertion of a record involves the modification of** *[nipu bhai mcq 125]*  
   (a) No pointer  
   (b) 1 pointer  
   (c) 2 pointers  
   (d) 3 pointers

   answer: c — 2 pointers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2 pointers.** To insert a new node into a circular linked list, you set the new node's `next` to its successor and change the predecessor's `next` to point to the new node. That is two pointer changes.

   A *circular linked list* is a linked list in which the last node's `next` does not hold NULL. It points back to the first node, so the nodes form a ring. Suppose we insert a new node X between node B and node C:

   - Step 1: `X->next = B->next;` — X now points to C.
   - Step 2: `B->next = X;` — B now points to X.

   Only these two links change. The order matters: if you do Step 2 first, you lose the address of C. This is the GATE CS 1987 question, and the standard answer is two pointers.

   ![Inserting node 5 between nodes 2 and 3 in a circular linked list: the link from 2 to 3 is cut, 2 now points to 5 and 5 points to 3](images/data-structure-circular-linked-list-insert-at-position.webp)
   *Figure: Insertion at a given position in a circular linked list. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) No pointer — the new node must be linked in, so at least one link must change.
   - (b) 1 pointer — changing only B's link would leave X's `next` empty, and the rest of the ring would be lost.
   - (d) 3 pointers — that is not needed for a singly circular list; a doubly linked list needs 4 changes.

   **Remember for the exam:**

   | List type | Pointers changed for an insert in the middle |
   |---|---|
   | Singly linked | 2 |
   | Circular singly linked | 2 |
   | Doubly linked | 4 (two `next`, two `prev`) |

   - In a circular list, insert at the front is O(1) if you keep a pointer to the **last** node, because `last->next` is the first node.

   </blockquote>
   </details>

4. **Linked lists is not suitable for implementing** *[nipu bhai mcq 125]*  
   (a) Insertion sort  
   (b) Binary search  
   (c) Radix sort  
   (d) Polynomial manipulation

   answer: b — Binary search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Binary search.** Binary search must jump straight to the middle element again and again. A linked list cannot jump; it has to walk from the head, so binary search loses its speed.

   Binary search works on a sorted array. Each step looks at the middle item and throws away half of the remaining items. On an array, reaching the middle takes O(1) time because of *random access* (you can reach any index directly). On a linked list, reaching the middle means following links one by one, which takes O(n) time. Doing that in each of the log n steps makes binary search on a linked list O(n log n) for a simple version, which is even worse than a plain linear search.

   **Why the other options are wrong:**
   - (a) Insertion sort — it only moves forward and inserts nodes; linked lists do this well, with no shifting of elements.
   - (c) Radix sort — it puts items into buckets, and buckets are often made as linked lists (queues).
   - (d) Polynomial manipulation — each term (coefficient, power) is stored as a node; adding and multiplying polynomials with linked lists is a classic textbook use.

   **Remember for the exam:**

   | Feature | Array | Linked list |
   |---|---|---|
   | Random access | Yes, O(1) | No, O(n) |
   | Binary search | O(log n) | Not suitable |
   | Insert/delete at known place | O(n) (shifting) | O(1) (change links) |
   | Memory | Contiguous | Scattered, extra pointer per node |

   - A *skip list* (a linked list with extra express links) allows O(log n) search.

   </blockquote>
   </details>

5. **Which of the following operations is performed more efficiently by double linked list than by linear linked list?** *[nipu bhai mcq 126]*  
   (a) Deleting nodes whose location is given.  
   (b) Searching an unsorted list for a given item.  
   (c) Inserting a node after the node with a given location.  
   (d) Traversing the list to process each node.

   answer: a — Deleting nodes whose location is given.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Deleting nodes whose location is given.** In a doubly linked list, each node knows its previous node, so a node can be removed in O(1) time once you have a pointer to it. A singly linked list must first walk from the head to find the previous node.

   A *doubly linked list* (DLL) is a list where each node has two links: `next` (to the following node) and `prev` (to the one before). To delete a node `p` in a DLL you only fix its neighbours:

   ```c
   p->prev->next = p->next;
   p->next->prev = p->prev;
   free(p);
   ```

   No search is needed. In a *singly linked list*, nodes only have `next`. To delete `p`, you must change the `next` of the node before `p`, and to find that node you must traverse from the head. That takes O(n) time.

   ![Deleting node 2 from a doubly linked list: node 1's next now points to node 3, and node 3's prev points back to node 1](images/data-structure-doubly-linked-list-delete-at-position.webp)
   *Figure: Deleting a node from a doubly linked list. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Searching an unsorted list — both lists must check nodes one by one, O(n).
   - (c) Inserting after a given node — both lists do it in O(1) by changing the links after that node.
   - (d) Traversing every node — both take O(n).

   **Remember for the exam:**
   - DLL advantages: delete a given node in O(1), insert **before** a given node in O(1), traverse both ways.
   - DLL costs: one extra pointer per node (more memory) and more links to update.
   - Deleting a node in a DLL changes 2 pointers; inserting changes 4.

   </blockquote>
   </details>

6. **If we want to find last node of a linked list then the correct coding is** *[nipu bhai mcq 126]*  
   (a) if (temp → link!= NULL) temp = temp → link  
   (b) if (temp→ data = Num) temp = temp → link  
   (c) while (temp → link!= NULL) temp = temp → link  
   (d) while (temp → link!= data) temp temp → link

   answer: c — while (temp → link!= NULL) temp = temp → link  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) `while (temp → link != NULL) temp = temp → link`.** This loop keeps moving forward as long as the current node has a next node, so it stops exactly on the last node.

   To find the last node, start a pointer `temp` at the head and move it one node at a time. The last node is the only node whose `link` (its `next` pointer) is NULL. So the rule is: "while there is a next node, go to it".

   ```c
   struct node *temp = head;
   while (temp->link != NULL)
       temp = temp->link;
   /* temp now points to the last node */
   ```

   A `while` loop repeats, so it can cross any number of nodes. When the loop ends, `temp->link` is NULL, which means `temp` is on the last node. (This assumes the list is not empty; if `head` is NULL, check that first.)

   **Why the other options are wrong:**
   - (a) `if` runs only once, so it moves at most one step; it cannot reach the last node of a long list.
   - (b) It uses `=` (assignment) instead of `==`, compares data instead of links, and is also only an `if`.
   - (d) It compares a link with `data`, which makes no sense, and the assignment is broken (`temp temp → link`).

   **Remember for the exam:**
   - `while (temp != NULL)` → visits every node and ends with `temp` = NULL (used for printing or counting).
   - `while (temp->link != NULL)` → ends **on** the last node (used for insert at end).
   - Finding the last node takes O(n) time unless you store a separate tail pointer.

   </blockquote>
   </details>

7. **In linked list data is stored in** *[nipu bhai mcq 126]*  
   (a) Adjacent location  
   (b) Different location in memory  
   (c) Neither (a) nor (b)  
   (d) None of the above

   answer: b — Different location in memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Different location in memory.** The nodes of a linked list can be placed anywhere in memory. Each node stores the address of the next node, and those links join them in order.

   When a program creates a node with `malloc()` (or `new`), the memory manager gives back any free block. So node 1 may be at one address and node 2 somewhere completely different. The list keeps its order through the pointer in each node, not through physical position. This is called *non-contiguous* storage (not side by side).

   An array is the opposite: its elements are stored in *contiguous* (adjacent) memory locations. That is why an array allows direct indexing, and a linked list does not.

   **Why the other options are wrong:**
   - (a) Adjacent location — this describes an array, not a linked list.
   - (c) Neither (a) nor (b) — wrong, because (b) is true.
   - (d) None of the above — wrong for the same reason.

   **Remember for the exam:**

   | Point | Array | Linked list |
   |---|---|---|
   | Storage | Contiguous | Non-contiguous |
   | Size | Fixed (static array) | Grows and shrinks at run time |
   | Access | Direct by index | Sequential from head |
   | Extra memory | None | One pointer per node |
   | Memory area (in C) | Stack or static | Heap (via `malloc`) |

   </blockquote>
   </details>

8. **---- is called self referential structure** *[nipu bhai mcq 126]*  
   (a) Linked list  
   (b) Stack  
   (c) Queue  
   (d) Graph

   answer: a — Linked list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Linked list.** A linked list node contains a pointer to another node of the same structure type. A structure that points to its own type is called a *self-referential structure*.

   In C, a *structure* (`struct`) groups related fields together. A self-referential structure has at least one member that is a pointer to the same structure type:

   ```c
   struct node {
       int data;
       struct node *next;   /* points to another struct node */
   };
   ```

   A structure cannot hold a full copy of itself (its size would be infinite), but it can hold a *pointer* to itself, because a pointer has a fixed size. These pointers let nodes connect to each other, which is how linked lists are built.

   **Why the other options are wrong:**
   - (b) Stack — it is an abstract rule (Last In, First Out). It can be built with an array or a linked list; the term "self-referential" is about the node structure.
   - (c) Queue — also an abstract rule (First In, First Out), not a self-referential structure by itself.
   - (d) Graph — a graph can be stored with self-referential nodes too, but the textbook answer to this question is the linked list, the basic example.

   **Remember for the exam:**
   - Self-referential structures are used for linked lists, trees (left and right child pointers) and graph adjacency lists.
   - Singly linked node: 1 self-pointer; doubly linked node: 2 (`prev`, `next`); binary tree node: 2 (`left`, `right`).
   - The struct tag (`node`) is needed so the pointer can name its own type.

   </blockquote>
   </details>

9. **Correct declaration of linked list is** *[nipu bhai mcq 127]*  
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

   answer: a —   

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a).** It is the only option that uses `struct node` correctly, both as the structure name and as the type of the link pointer: `struct node * link`.

   In C, when you write `struct node { ... }`, the type's full name is `struct node`. The word `node` alone is not a type unless you create it with `typedef`. So a pointer to the same structure must be written as:

   ```c
   struct node
   {
       int data;
       struct node *link;
   };
   ```

   Note: option (a) as printed has two typing slips — a colon `:` after `link` instead of a semicolon, and no `;` after the closing brace. Every option has some slip, but (a) is the only one with the right structure idea, which is what the question tests.

   **Why the other options are wrong:**
   - (b) `struct node*` is not a valid way to start a structure definition, and `node * link` uses `node` without `struct`.
   - (c) `node * link` is wrong in C because `node` is not a type name without `typedef`.
   - (d) `struct node"` has a stray quote character, which is a syntax error.

   **Remember for the exam:**
   - With `typedef` you can drop the word `struct`:

   ```c
   typedef struct node {
       int data;
       struct node *link;
   } Node;
   ```

   - Inside the braces you must still write `struct node *` because the alias `Node` does not exist yet.
   - In C++, `node *link;` is allowed, because a struct name is already a type name there.
   - Every structure definition ends with `};`.

   </blockquote>
   </details>

10. **Which of the following is not good for linked list?** *[nipu bhai mcq 127]*  
   (a) Sorting  
   (b) Queues  
   (c) Binary reach  
   (d) None of these

   answer: c — Binary reach  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Binary reach** (a misprint of *binary search*). Binary search needs fast access to the middle element, and a linked list can reach the middle only by walking node by node.

   Binary search works by comparing the key with the middle item of a sorted collection and then searching only one half. This is fast (O(log n)) only when the middle can be reached in O(1) time, which arrays allow through indexing. A linked list has no index, so finding the middle costs O(n) each time. The speed advantage disappears, and a simple linear search is just as good.

   **Why the other options are wrong:**
   - (a) Sorting — linked lists can be sorted well; *merge sort* is the preferred sort for linked lists because it needs no random access.
   - (b) Queues — linked lists are a very good way to build queues: insert at the rear and delete at the front, both in O(1).
   - (d) None of these — wrong, because (c) is not suitable.

   **Remember for the exam:**
   - Good uses of linked lists: stacks, queues, polynomial arithmetic, adjacency lists of graphs, hash table chaining, insertion sort, radix sort buckets.
   - Poor uses: binary search, anything needing random access by index (like `a[i]`).
   - Best sort for a linked list: merge sort, O(n log n).

   </blockquote>
   </details>

11. **If we want to make the above function a last node then we want to have** *[nipu bhai mcq 127]*  
   (a) temp → data = NULL  
   (b) temp → link = NULL  
   (c) \*q → link = NULL  
   (d) None of the above

   answer: b — temp → link = NULL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) `temp → link = NULL`.** A node becomes the last node of a singly linked list when its link (next pointer) is set to NULL.

   In a singly linked list, each node has a `data` part and a `link` part. The `link` holds the address of the next node. The end of the list is marked by a node whose `link` is NULL, meaning "there is no next node". So, after creating a new node `temp` that is to be added at the end, we write:

   ```c
   temp->data = num;
   temp->link = NULL;   /* temp is now the last node */
   ```

   Then the old last node's link is set to `temp`.

   Note: the question says "the above function", which refers to code that is not printed here. The answer still follows from the general rule.

   **Why the other options are wrong:**
   - (a) `temp → data = NULL` — it changes the stored value, not the link. The data part has nothing to do with being last.
   - (c) `*q → link = NULL` — `*q` is usually the head pointer; setting the head's link to NULL would cut off the rest of the list.
   - (d) None of the above — wrong, because (b) is right.

   **Remember for the exam:**
   - Last node of a singly list: `link == NULL`.
   - Last node of a circular list: `link == head`.
   - Empty list: `head == NULL`.
   - Doubly linked list: first node's `prev == NULL`, last node's `next == NULL`.

   </blockquote>
   </details>

12. **void function (struct node \*\*q, int num)** *[nipu bhai mcq 131]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Beginning.** The new node is linked to the current first node (`temp → link = *q`), and then the head pointer is moved to the new node (`*q = temp`). So the new node becomes the first node.

   Here `q` is a pointer to the head pointer (`struct node **q`). Passing the address of the head lets the function change the head itself. Trace it:

   - Step 1: `temp = malloc(...)` creates a new node.
   - Step 2: `temp → data = num` stores the value.
   - Step 3: `temp → link = *q` makes the new node point to the old first node.
   - Step 4: `*q = temp` makes the head point to the new node.

   Example: list 2 → 3 → 4 and num = 1. After the call the list is 1 → 2 → 3 → 4. No traversal happens, so this runs in O(1) time.

   ![Insertion at the front of a singly linked list: the new node 1 points to old first node 2, and head is moved to node 1](images/data-structure-singly-linked-list-insert-at-front.webp)
   *Figure: Inserting a node at the beginning of a linked list. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) End — inserting at the end needs a loop to reach the last node and sets the new node's link to NULL.
   - (c) Middle — inserting in the middle needs a pointer to the node after which you insert.
   - (d) None of the above — wrong, because (a) is correct.

   **Remember for the exam:**

   | Insert position | Steps | Time |
   |---|---|---|
   | Beginning | new→link = head; head = new | O(1) |
   | End (no tail pointer) | walk to last; last→link = new; new→link = NULL | O(n) |
   | After a given node p | new→link = p→link; p→link = new | O(1) |

   - `struct node **q` (double pointer) is used because the head pointer itself must change.

   </blockquote>
   </details>

13. **The concatenation of two lists is to be performed in O(1) time. Which of the following implementations of a list could be used?** *[nipu bhai mcq 101], [nipu bhai mcq 731]*  
   (a) Singly linked list  
   (b) Doubly linked list  
   (c) Circular doubly linked list  
   (d) Array implementation of list

   answer: c — Circular doubly linked list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Circular doubly linked list.** From its head, a circular doubly linked list reaches its last node in one step (`head->prev`). So two lists can be joined by changing a fixed number of pointers, which is O(1) time.

   To *concatenate* two lists means to attach list B after the end of list A. To do this you need the last node of A. In a circular doubly linked list, the last node is just `A->prev`, so you do not walk through the list. The joining steps are:

   ```c
   lastA = A->prev;   lastB = B->prev;
   lastA->next = B;   B->prev = lastA;
   lastB->next = A;   A->prev = lastB;
   ```

   Only four links change, no matter how long the lists are. This is GATE CS 1997, and the answer is the circular doubly linked list.

   **Why the other options are wrong:**
   - (a) Singly linked list — with only a head pointer, you must walk to the last node of A, which takes O(n).
   - (b) Doubly linked list — the same problem: without a tail pointer, finding the end of A still takes O(n).
   - (d) Array — joining two arrays means copying elements into a bigger array, which takes O(n).

   **Remember for the exam:**
   - Circular singly linked list with a pointer to the **last** node also joins in O(1).
   - In a circular doubly linked list: first node = `head`, last node = `head->prev`.
   - Concatenation, insert at end and delete at end are all O(1) in a circular doubly linked list.
   - No node in a circular list holds NULL.

   </blockquote>
   </details>

14. **The address field of linked list** *[nipu bhai mcq 103]*  
   (a) contains address of the next node  
   (b) address of next pointer  
   (c) may contain NULL value  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (c).** The address (link) field of a node stores the address of the next node, and in the last node it holds NULL.

   Each node of a singly linked list has two parts:
   - the *data field*, which stores the value;
   - the *address field* (also called the link or next field), which stores where the next node is in memory.

   For every node except the last, the address field contains the next node's address. The last node has no next node, so its address field is set to NULL. NULL is a special value meaning "points to nothing". That is how a program knows it has reached the end of the list.

   **Why the other options are wrong:**
   - (a) It is true but incomplete; the address field may also be NULL.
   - (b) "Address of next pointer" — the field stores the address of the next **node**, not the address of a pointer.
   - (c) It is true but incomplete; usually the field holds a real address.

   **Remember for the exam:**
   - Node = data part + link part.
   - Last node: `link = NULL` (singly list), or `link = head` (circular list).
   - Doubly linked node: `prev` + data + `next`; the first node's `prev` and the last node's `next` are NULL.
   - Following a NULL link (dereferencing NULL) crashes the program.

   </blockquote>
   </details>

15. **A list can be initialized to the empty list by which operation?** *[nipu bhai mcq 103]*  
   (a) List = 1  
   (b) List = 0  
   (c) List = Null  
   (d) None of these

   answer: c — List = Null  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) List = Null.** An empty list has no nodes, so its head pointer is set to NULL.

   A linked list is reached through one pointer, the *head*, which stores the address of the first node. When the list is first created, there is no first node yet, so the head must point to nothing. In C we write:

   ```c
   struct node *list = NULL;   /* empty list */
   ```

   Every list function then checks `if (list == NULL)` to see whether the list is empty. Inserting the first node changes `list` from NULL to that node's address.

   **Why the other options are wrong:**
   - (a) List = 1 — 1 is not a valid address; using it as a pointer would crash the program.
   - (b) List = 0 — in C a constant 0 used as a pointer does act as a null pointer, but the standard textbook answer is `NULL`, which states the meaning clearly.
   - (d) None of these — wrong, because (c) is correct.

   **Remember for the exam:**
   - Empty list: `head == NULL`.
   - List with one node: `head != NULL` and `head->next == NULL`.
   - Empty circular list: `last == NULL`.
   - Empty queue (linked): `front == NULL` (and `rear == NULL`).
   - Empty stack (linked): `top == NULL`.

   </blockquote>
   </details>

16. **In a circular linked list organization, insertion of a record involves modification of** *[nipu bhai mcq 103]*  
   (a) One pointer  
   (b) Two pointers  
   (c) Multiple pointers  
   (d) No pointer

   answer: b — Two pointers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Two pointers.** To add a node to a circular linked list, the new node's `next` must point to its successor, and the predecessor's `next` must point to the new node: two changes.

   In a *circular linked list*, the last node points back to the first node instead of NULL. Inserting new node X after node B:

   - Step 1: `X->next = B->next;` (X points to the node after B)
   - Step 2: `B->next = X;` (B now points to X)

   These two links are enough for an insertion anywhere in the ring. This is the GATE CS 1987 question, and the accepted answer is two pointers.

   ![A new node 5 is inserted between nodes 2 and 3 of a circular linked list by changing two next links](images/data-structure-circular-linked-list-insert-at-position.webp)
   *Figure: Insertion in a circular linked list. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) One pointer — the new node's own link would still be unset, so the ring would break.
   - (c) Multiple pointers — more than two are not needed for a singly circular list.
   - (d) No pointer — a node cannot join the list without any link changing.

   **Remember for the exam:**
   - Singly or circular singly insert: 2 pointer changes. Doubly linked insert: 4.
   - Delete in a singly or circular list: 1 pointer change (the predecessor's `next`).
   - Delete in a doubly linked list: 2 pointer changes.
   - In a circular list you can start traversal from any node; stop when you come back to the start.

   </blockquote>
   </details>

17. **Linked lists are not suitable data structures of which one of the following problems?** *[nipu bhai mcq 103]*  
   (a) Insertion sort  
   (b) Binary search  
   (c) Radix sort  
   (d) Polynomial manipulation

   answer: b — Binary search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Binary search.** Binary search keeps jumping to the middle of the data. A linked list can only be walked from the head, so finding the middle costs O(n) every time and the method loses its O(log n) speed.

   *Binary search* checks the middle of a sorted collection and then keeps only the half where the key can be. It needs *random access*, meaning reaching any position directly. Arrays give this (`a[mid]` is O(1)); linked lists do not. On a linked list, reaching `mid` means following `mid` links. So binary search on a linked list is no faster than linear search, and usually slower.

   **Why the other options are wrong:**
   - (a) Insertion sort — it walks forward and splices nodes in place; a linked list avoids the element shifting that arrays need.
   - (c) Radix sort — items are put into digit buckets, and the buckets are commonly linked lists (queues).
   - (d) Polynomial manipulation — each term is a node (coefficient, exponent, next), a standard linked list application.

   **Remember for the exam:**
   - Binary search needs: sorted data + random access → array.
   - Binary search time on an array: O(log n); on a linked list: O(n) or worse.
   - Linked list applications: polynomials, sparse matrices, stacks, queues, hash chaining, graph adjacency lists.
   - Merge sort is the best sort for a linked list.

   </blockquote>
   </details>

18. **What are the time and extra space needed to reverse a singly linked list of n nodes iteratively?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(log n) time, O(1) space  
   (b) O(n) time, O(1) space  
   (c) O(n) time, O(n) space  
   (d) O(n²) time, O(1) space

   answer: b — O(n) time, O(1) space  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(n) time, O(1) space.** The iterative method walks the list once and reverses each link in place using only three pointers.

   To *reverse* a list means the last node becomes the first, and every link points the other way. The iterative method keeps three pointers: `prev` (the part already reversed), `curr` (the node being handled) and `next` (to remember the rest of the list).

   ```c
   struct node *prev = NULL, *curr = head, *next;
   while (curr != NULL) {
       next = curr->next;   /* save the rest */
       curr->next = prev;   /* reverse this link */
       prev = curr;         /* move prev forward */
       curr = next;         /* move curr forward */
   }
   head = prev;
   ```

   Each node is visited once → O(n) time. Only three extra pointers are used, whatever the size of the list → O(1) extra space.

   **Why the other options are wrong:**
   - (a) O(log n) time — every link must be changed, so you cannot do better than touching all n nodes.
   - (c) O(n) space — that is the cost of copying into a new list or using a stack, not the in-place method.
   - (d) O(n²) time — no nested loop is needed.

   **Remember for the exam:**

   | Method | Time | Extra space |
   |---|---|---|
   | Iterative, 3 pointers | O(n) | O(1) |
   | Recursive | O(n) | O(n) (call stack) |
   | Using a stack | O(n) | O(n) |

   - After the loop, `prev` points to the new head.

   </blockquote>
   </details>

19. **Which technique detects a cycle in a linked list using O(1) extra space?** *[nipu bhai mcq clouditorg exam]*  
   (a) Huffman coding  
   (b) Dijkstra's algorithm  
   (c) Floyd's tortoise and hare  
   (d) Kadane's algorithm

   answer: c — Floyd's tortoise and hare  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Floyd's tortoise and hare.** It moves one pointer by one step and another by two steps. If the list has a cycle, the fast pointer catches up with the slow pointer inside the loop. It needs only two pointers, so the extra space is O(1).

   A *cycle* (loop) in a linked list means some node's `next` points back to an earlier node, so the list never reaches NULL. Floyd's algorithm works like this:

   - `slow` (the tortoise) moves 1 node per step.
   - `fast` (the hare) moves 2 nodes per step.
   - If `fast` reaches NULL, there is no cycle.
   - If `slow == fast` at some point, there is a cycle.

   Inside the loop the gap between them shrinks by one node each step, so they must meet. Time is O(n) and extra space is O(1).

   ![Slow and fast pointers moving through a linked list a-b-c-d where d points back to b; they meet inside the loop](images/data-structure-floyd-cycle-slow-fast-pointers.jpg)
   *Figure: Floyd's cycle detection with slow and fast pointers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Huffman coding — a greedy method for data compression that builds a code tree.
   - (b) Dijkstra's algorithm — finds shortest paths in a weighted graph.
   - (d) Kadane's algorithm — finds the maximum-sum subarray of an array.

   **Remember for the exam:**

   | Cycle detection method | Time | Extra space |
   |---|---|---|
   | Floyd (slow/fast pointers) | O(n) | O(1) |
   | Hashing visited nodes | O(n) | O(n) |

   - To find the loop's start: after they meet, move one pointer to head; move both one step at a time; they meet at the loop's first node.
   - The same slow/fast idea finds the middle of a list in one pass.

   </blockquote>
   </details>

20. **Where does this function insert the new node in a linked list?** *[nipu bhai mcq clouditorg exam]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) At the beginning.** The new node first points to the current first node (`temp->link = *q`), then the head pointer is changed to the new node (`*q = temp`). So the new node becomes the head.

   Trace the function on the list 20 → 30 with `num = 10`:

   - `temp = malloc(sizeof(struct node));` creates an empty node.
   - `temp->data = 10;` stores the value.
   - `temp->link = *q;` the new node points to 20, the old first node.
   - `*q = temp;` the head now points to the new node.

   Result: 10 → 20 → 30. The parameter `struct node **q` is the *address of the head pointer*. Using a double pointer lets the function change the caller's head. If the list was empty (`*q == NULL`), the new node's link becomes NULL and it becomes the only node, which is still correct. No loop is used, so the time is O(1).

   **Why the other options are wrong:**
   - (b) At the end — that needs a loop to reach the last node and sets `temp->link = NULL`.
   - (c) In the middle — that needs a pointer to a node in the list after which to insert.
   - (d) None of these — wrong, because (a) is correct.

   **Remember for the exam:**
   - Insert at beginning: O(1). Insert at end without a tail pointer: O(n).
   - A stack built on a linked list pushes at the beginning, so push is O(1).
   - If the function took `struct node *q` (single pointer), changing `q` would not change the caller's head; that is why `**q` is used.

   </blockquote>
   </details>

21. **What is the time complexity of deleting a specific node from a Doubly Linked List, given a pointer directly to that node?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n log n)

   answer: a — O(1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) O(1).** A node of a doubly linked list knows both its previous and next node, so you can unlink it by changing a fixed number of pointers, with no traversal.

   A *doubly linked list* stores two links in each node: `prev` and `next`. Given a pointer `p` to the node to delete:

   ```c
   if (p->prev) p->prev->next = p->next;   /* left neighbour skips p */
   else         head = p->next;            /* p was the head */
   if (p->next) p->next->prev = p->prev;   /* right neighbour skips p */
   free(p);
   ```

   These steps take the same time for a list of 5 nodes or 5 million nodes, so the time is constant, O(1). In a singly linked list, the node before `p` is not known, so you would first walk from the head, O(n).

   ![Deleting node 2 from a doubly linked list by linking node 1 directly to node 3 in both directions](images/data-structure-doubly-linked-list-delete-at-position.webp)
   *Figure: Deleting a node from a doubly linked list. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) O(n) — that is the cost when you must search for the node, or in a singly linked list.
   - (c) O(log n) — no halving is involved; linked lists do not support binary search.
   - (d) O(n log n) — this is a sorting cost, not a single deletion.

   **Remember for the exam:**

   | Operation (pointer to node given) | Singly | Doubly |
   |---|---|---|
   | Delete that node | O(n) | O(1) |
   | Insert after it | O(1) | O(1) |
   | Insert before it | O(n) | O(1) |
   | Search by value | O(n) | O(n) |

   </blockquote>
   </details>

22. **Linked lists are not suitable to for the implementation of?** *[nipu bhai mcq 731]*  
   (a) Insertion sort  
   (b) Radix sort  
   (c) Polynomial manipulation  
   (d) Binary search

   answer: d — Binary search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Binary search.** Binary search needs direct access to the middle element. A linked list can only be read node by node from the head, so reaching the middle costs O(n) and binary search loses its benefit.

   Binary search halves the search range at every step, giving O(log n) time on a sorted **array**, because `a[mid]` is reached in O(1). This direct access by index is called *random access*. A linked list does not have it: to get to the middle node you must follow about n/2 links. Repeating that at every step makes binary search on a linked list slower than a simple linear search, which is O(n).

   **Why the other options are wrong:**
   - (a) Insertion sort — it inserts each element into the sorted part; with a linked list this only needs link changes, no shifting.
   - (b) Radix sort — digits are distributed into buckets, which are naturally built as linked queues.
   - (c) Polynomial manipulation — each term is stored as a node (coefficient, exponent); adding polynomials means merging two lists.

   **Remember for the exam:**
   - Linked lists support only *sequential access*; arrays support *random access*.
   - Binary search on an array: O(log n). On a linked list: no gain; use linear search, O(n).
   - A skip list adds express links to a linked list and gives O(log n) search.

   </blockquote>
   </details>

23. **Linked list is considered as an example of ___________ type of memory allocation.** *[nipu bhai mcq 731]*  
   (a) Dynamic  
   (b) Static  
   (c) Compile time  
   (d) Heap

   answer: a — Dynamic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Dynamic.** Linked list nodes are created and freed while the program runs, using `malloc()`/`free()` in C or `new`/`delete` in C++. Getting memory at run time is called *dynamic memory allocation*.

   There are two main ways to get memory:
   - *Static (compile-time) allocation* — the size is fixed when the program is compiled, as in `int a[100];`.
   - *Dynamic (run-time) allocation* — memory is requested while the program runs, in whatever amount is needed.

   A linked list does not know in advance how many nodes it will have. Each time a new item arrives, a new node is created with `malloc`, and when an item is removed its node is released with `free`. So the list grows and shrinks at run time; this is the classic example of dynamic allocation.

   **Why the other options are wrong:**
   - (b) Static — static memory has a fixed size decided before the program runs; a linked list's size changes.
   - (c) Compile time — this is the same as static allocation.
   - (d) Heap — the heap is the *memory area* where dynamic memory comes from, not the *type* of allocation. The question asks for the type, so "dynamic" is the answer.

   **Remember for the exam:**

   | Function (C) | Job |
   |---|---|
   | `malloc(size)` | allocate a block, contents not cleared |
   | `calloc(n, size)` | allocate n blocks, set to zero |
   | `realloc(p, size)` | resize an existing block |
   | `free(p)` | release the block |

   - Forgetting `free` causes a *memory leak*.

   </blockquote>
   </details>

24. **What differentiates a circular linked list from a normal linked list?** *[nipu bhai mcq 731]*  
   (a) You cannot have the ‘next’ pointer point to null in a circular linked list  
   (b) It is faster to traverse the circular linked list  
   (c) You may or may not have the ‘next’ pointer point to null in a circular linked list  
   (d) Head node is known in circular linked list

   answer: c — You may or may not have the ‘next’ pointer point to null in a circular linked list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) You may or may not have the 'next' pointer point to null in a circular linked list.** This is the answer given in the standard MCQ banks (Sanfoundry). Their reason: in a circular list the last node points back to the first node, and the head is NULL only when the list is empty; also, any node can serve as the starting point.

   A *circular linked list* is a linked list in which the last node's `next` points to the first node instead of NULL. So the nodes form a closed ring:

   - In a normal (linear) linked list, the last node's `next` is NULL, which marks the end.
   - In a circular list, a non-empty list has no NULL `next` at all. You stop a traversal when you come back to the starting node.

   Note: option (a) is also close to the truth for a non-empty list, so this question is a little ambiguous; the key follows the standard source, which counts the empty-list case.

   **Why the other options are wrong:**
   - (a) It ignores the empty case, so the standard key does not accept it.
   - (b) Traversal is not faster; visiting n nodes is O(n) in both lists.
   - (d) The head node is known in both kinds of list; it is not a difference.

   **Remember for the exam:**
   - Circular list: no beginning or end; any node can be the start.
   - Keep a pointer to the **last** node: then both the first node (`last->next`) and the last node are reached in O(1).
   - Uses: round-robin CPU scheduling, multiplayer turn order, circular buffers.
   - Traversal loop: `do { ... p = p->next; } while (p != head);`

   </blockquote>
   </details>

## Priority Queue & Heap (17)

1. **What is the prototype of a priority queue?** *[nipu bhai mcq 111], [nipu bhai mcq clouditorg exam]*  
   (a) Time sharing system  
   (b) Batch processing system  
   (c) Multitasking  
   (d) None of these

   answer: a — Time sharing system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Time sharing system.** Classic data structure textbooks (Lipschutz, Schaum's Outline) call the time-sharing system the *prototype* (the model example) of a priority queue. Programs with higher priority run first, and programs with equal priority wait in a normal queue.

   A *priority queue* is a collection where every element has a *priority*. Elements are removed by priority, not by arrival time:
   - The element with the highest priority is processed first.
   - Two elements with the same priority are processed in the order they arrived (first come, first served).

   A time-sharing operating system works exactly this way. Many users' jobs wait for the CPU. The scheduler picks a high-priority job before a low-priority one, and among jobs with the same priority it serves them in order. That is why the textbook uses it as the model of a priority queue.

   **Why the other options are wrong:**
   - (b) Batch processing system — jobs are mostly run one after another in the order they are submitted, which is a plain queue model.
   - (c) Multitasking — this describes running many tasks together, not the rule for choosing which goes first.
   - (d) None of these — wrong, because (a) is the textbook answer.

   **Remember for the exam:**
   - Priority queue implementations: unsorted array/list (insert O(1), delete-max O(n)), sorted list (insert O(n), delete O(1)), **binary heap** (both O(log n)).
   - Applications: CPU scheduling, Dijkstra's and Prim's algorithms, Huffman coding, interrupt handling, event simulation.
   - Ascending priority queue removes the smallest first; descending removes the largest first.

   </blockquote>
   </details>

2. **Binary heap data structure look like** *[nipu bhai mcq 116], [nipu bhai mcq clouditorg exam]*  
   (a) Tree  
   (b) Complete binary tree  
   (c) Graph  
   (d) None of these

   answer: b — Complete binary tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Complete binary tree.** A binary heap is always a complete binary tree: every level is completely filled except possibly the last, and the last level is filled from left to right.

   A *binary heap* is a tree with two rules:
   - **Shape rule:** it is a *complete binary tree*.
   - **Order rule:** in a *min-heap* every parent is ≤ its children; in a *max-heap* every parent is ≥ its children.

   Because the tree is complete, it has no gaps, so it can be stored neatly in an array. For a node at index i (starting from 0), the left child is at 2i + 1, the right child at 2i + 2, and the parent at (i − 1)/2. No pointers are needed. The height of a heap with n nodes is ⌊log₂ n⌋.

   ![A min-heap stored in the array [1, 3, 6, 5, 9, 8] and drawn as a complete binary tree with index numbers](images/data-structure-binary-heap-array-representation.webp)
   *Figure: Array and tree views of a binary heap. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Tree — true but too general; not every tree is a heap. The key point is that it is a *complete binary* tree.
   - (c) Graph — every tree is a graph, but this does not describe the heap's shape.
   - (d) None of these — wrong, because (b) is correct.

   **Remember for the exam:**

   | Heap operation | Time |
   |---|---|
   | Find min (min-heap) / max (max-heap) | O(1) |
   | Insert | O(log n) |
   | Delete root | O(log n) |
   | Build heap from n items | O(n) |
   | Heap sort | O(n log n) |

   - Leaves are at array indices ⌊n/2⌋ to n − 1 (0-based).

   </blockquote>
   </details>

3. **In a heap with n elements with the smallest element at the root, the 7th smallest element can be found in time.** *[nipu bhai mcq 118]*  
   (a) θ(nlogn)  
   (b) θ(n)  
   (c) θ(logn)  
   (d) θ(1)

   answer: d — θ(1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) θ(1).** In a min-heap, the 7th smallest element can only be in the top 7 levels. Those levels hold at most 1 + 2 + 4 + 8 + 16 + 32 + 64 = 127 nodes, a fixed number that does not depend on n. So the search takes constant time. This is GATE CS 2003.

   A *min-heap* is a complete binary tree in which every parent is ≤ its children. So moving down any path, values never get smaller. Why must the 7th smallest be within the first 7 levels? A node at level k (root = level 1) has k − 1 ancestors, and each ancestor is smaller than or equal to it. So a node at level 8 or deeper has at least 7 smaller elements above it; it can be at best the 8th smallest.

   So we only need to look at the top 127 nodes (for example, run a small selection on them). 127 is a constant, so the time is θ(1), whatever the size of the heap.

   **Why the other options are wrong:**
   - (a) θ(n log n) — this is the cost of sorting the whole heap, far more than needed.
   - (b) θ(n) — this would be scanning every element; we only need the top levels.
   - (c) θ(log n) — this is the cost of one insert or delete, but we do not modify the heap here.

   **Remember for the exam:**
   - Smallest in a min-heap: θ(1) (the root).
   - k-th smallest for a **fixed constant** k: θ(1).
   - k-th smallest for a general k: O(k log k) using a helper priority queue.
   - Largest in a min-heap: θ(n) — it is somewhere among the leaves.

   </blockquote>
   </details>

4. **Which of the following is not an application of priority queue?** *[nipu bhai mcq 125]*  
   (a) Huffman codes  
   (b) Interrupt handling in operating system  
   (c) Undo operation in text editors  
   (d) Bayesian spam filter

   answer: c — Undo operation in text editors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Undo operation in text editors.** Undo must reverse the most recent action first. That is "Last In, First Out", which is the rule of a **stack**, not a priority queue.

   A *priority queue* removes elements by importance (priority), not by order of arrival. A *stack* removes the element added most recently (LIFO, Last In First Out). A text editor saves each action on a stack. Pressing Undo pops the latest action and reverses it. Redo is usually a second stack.

   **Why the other options are wrong (they really do use priority queues):**
   - (a) Huffman codes — Huffman's algorithm repeatedly removes the two least frequent symbols, which is done with a min-priority queue.
   - (b) Interrupt handling — the operating system serves the interrupt with the highest priority first.
   - (d) Bayesian spam filter — emails can be ranked and handled by their spam probability score; standard MCQ banks list it as a priority-queue application.

   **Remember for the exam:**

   | Data structure | Order | Typical uses |
   |---|---|---|
   | Stack | LIFO | Undo/redo, function calls, expression evaluation, DFS, browser back button |
   | Queue | FIFO | Printer spooling, BFS, CPU round robin, buffers |
   | Priority queue | By priority | Huffman coding, Dijkstra, Prim, interrupts, job scheduling, event simulation |
   | Deque | Both ends | Sliding window, palindrome check |

   </blockquote>
   </details>

5. **In a binary max heap containing n numbers, the smallest element can be found in time** *[nipu bhai mcq 128], [nipu bhai mcq clouditorg exam]*  
   (a) θ(n)  
   (b) θ (log n)  
   (c) θ(log log n)  
   (d) θ (1)

   answer: a — θ(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) θ(n).** In a max-heap the smallest element must be a leaf, and about half of all nodes are leaves. You have to check every leaf, which is about n/2 comparisons, so the time is θ(n). This is GATE CS 2006.

   A *max-heap* is a complete binary tree in which every parent is ≥ its children. So the largest value is at the root, but the heap gives no order among nodes at the same level, or between different branches. The smallest element cannot have a child (its child would have to be even smaller), so it must be a *leaf* (a node with no children).

   In a heap with n nodes, the leaves are the last ⌈n/2⌉ nodes of the array. Any one of them could be the smallest, so all must be compared. That takes about n/2 steps, which is θ(n).

   ![Three valid max-heaps, each with the largest value at the root and the small values at the leaves](images/data-structure-valid-max-heaps.webp)
   *Figure: Valid max-heaps; the smallest value is always one of the leaves. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) θ(log n) — that is the height of the heap, but the minimum is not on a known path.
   - (c) θ(log log n) — no structure lets us binary-search among the leaves.
   - (d) θ(1) — only the **largest** element is θ(1) in a max-heap (it is the root).

   **Remember for the exam:**

   | Query | Max-heap | Min-heap |
   |---|---|---|
   | Find max | θ(1) | θ(n) |
   | Find min | θ(n) | θ(1) |
   | Delete root | θ(log n) | θ(log n) |

   - Number of leaves in a heap of n nodes: ⌈n/2⌉.

   </blockquote>
   </details>

6. **Consider the process of inserting an element into a Max Heap, where the Max Heap is represented by an array. Suppose we perform a binary search on the path from the new leaf to the root to find the position for the newly inserted element, the number of comparisons performed is** *[nipu bhai mcq 128]*  
   (a) θ (logn)  
   (b) θ (log₂ log₂n)  
   (c) θ (n)  
   (d) θ (nlog₂n)

   answer: b — θ (log₂ log₂n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) θ(log₂ log₂ n).** The path from a new leaf up to the root has about log n nodes, and these values are already in sorted order. Binary search on a sorted list of log n items takes log(log n) comparisons. This is GATE CS 2007.

   When you insert into a *max-heap* stored in an array, the new element goes into the next free leaf. It then moves up until its parent is larger. Notice that along any leaf-to-root path, the values are sorted: each parent ≥ its child. The height of a heap with n elements is about log₂ n, so this path holds about log₂ n elements.

   *Binary search* on k sorted items needs about log₂ k comparisons. Here k = log₂ n, so the number of comparisons is log₂(log₂ n), which is θ(log log n). In an array we can jump to any ancestor directly (the ancestor j levels up is at index i / 2ʲ with 1-based indexing), so binary search is possible.

   Note: this reduces only the **comparisons**. The elements on the path still have to be shifted down to make room, which takes θ(log n) moves, so total insert time stays θ(log n).

   **Why the other options are wrong:**
   - (a) θ(log n) — that is the comparison count of the normal sift-up method, without binary search.
   - (c) θ(n) — that would be a linear scan of the whole heap.
   - (d) θ(n log n) — that is the cost of building a heap by n inserts or of heap sort, not a single insert.

   **Remember for the exam:**
   - Heap height = ⌊log₂ n⌋.
   - Normal insert: θ(log n) comparisons and moves.
   - Insert with binary search on the path: θ(log log n) comparisons, θ(log n) moves.
   - In a 1-based array: parent of i = ⌊i/2⌋, children = 2i and 2i + 1.

   </blockquote>
   </details>

7. **A priority queue is implemented as a Max-Heap Initially, it has 5 elements. The level-order traversal of the heap is: 10, 8, 5, 3, 2. Two new elements 1 and 7 are inserted into the heap in that order. The level-order traversal of the heap after the insertion of the elements is:** *[nipu bhai mcq 129]*  
   (a) 10, 8, 7, 3, 2, 1, 5  
   (b) 10, 8, 7, 2, 3, 1, 5  
   (c) 10, 8, 7, 1, 2, 3, 5  
   (d) 10, 8, 7, 5, 3, 2, 1

   answer: a — 10, 8, 7, 3, 2, 1, 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 10, 8, 7, 3, 2, 1, 5.** In a max-heap, a new element is put in the next free spot of the last level and then moved up (swapped with its parent) while it is bigger than its parent.

   A *max-heap* is a complete binary tree where every parent is greater than or equal to its children. In the array form (0-based), the parent of index i is at index (i − 1) / 2, rounded down.

   Start: `[10, 8, 5, 3, 2]`. So 10 is the root, 8 and 5 are its children, and 3 and 2 are the children of 8.

   Step 1: Insert 1 at index 5. Its parent is index 2, which holds 5. Since 1 < 5, nothing moves. Heap: `[10, 8, 5, 3, 2, 1]`.

   Step 2: Insert 7 at index 6. Its parent is index 2, which holds 5. Since 7 > 5, swap them. Heap: `[10, 8, 7, 3, 2, 1, 5]`.

   Step 3: 7 is now at index 2. Its parent is the root 10. Since 7 < 10, stop.

   Final level order: **10, 8, 7, 3, 2, 1, 5**. This is a GATE CS 2014 (Set 2) question.

   **Why the other options are wrong:**
   - (b) swaps 3 and 2, but the subtree of 8 was never touched.
   - (c) puts 1 under 8, which is not the next free position.
   - (d) is just the elements in sorted order; a heap is not a sorted array.

   **Remember for the exam:**
   - Insert = add at the end + *sift-up* (also called heapify-up or percolate-up). Cost: O(log n).
   - Delete max = move the last element to the root + *sift-down*. Cost: O(log n).
   - Get max (peek) = read the root. Cost: O(1).
   - Array formulas (0-based): left = 2i + 1, right = 2i + 2, parent = ⌊(i − 1)/2⌋.
   - Array formulas (1-based): left = 2i, right = 2i + 1, parent = ⌊i/2⌋.

   </blockquote>
   </details>

8. **Consider the following array of elements (89, 19, 50, 17, 12, 15, 2, 5, 7, 11, 6, 9, 100). The minimum number of interchanges needed to convert it into a max-heap is** *[nipu bhai mcq 129]*  
   (a) 4  
   (b) 5  
   (c) 2  
   (d) 3

   answer: d — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 3.** Only one element, 100, is out of place. It has to climb from the bottom of the tree to the root, and that takes exactly 3 swaps.

   A *max-heap* needs every parent to be greater than or equal to its children. Place the array in a tree, using 1-based index i with children at 2i and 2i + 1:

   | Index | Value | Children (values) | OK? |
   |---|---|---|---|
   | 1 | 89 | 19, 50 | yes |
   | 2 | 19 | 17, 12 | yes |
   | 3 | 50 | 15, 2 | yes |
   | 4 | 17 | 5, 7 | yes |
   | 5 | 12 | 11, 6 | yes |
   | 6 | 15 | 9, 100 | **no** |

   Only 100 (index 13) breaks the rule. Fix it by moving it up:

   - Swap 1: 100 with its parent 15 (index 6).
   - Swap 2: 100 with its parent 50 (index 3).
   - Swap 3: 100 with its parent 89 (index 1). Now 100 is the root.

   After this, every parent is again bigger than its children (for example, 89 now sits above 50 and 2, and 50 sits above 9 and 15). The bottom-up build-heap method also does exactly these 3 swaps. This is a GATE CS 2015 (Set 3) question.

   **Why the other options are wrong:**
   - (a) 4 and (b) 5 count swaps that are not needed; every other parent–child pair already obeys the rule.
   - (c) 2 is not enough; after two swaps 100 is still below 89.

   **Remember for the exam:**
   - In a heap of n nodes, the leaves are at indices ⌊n/2⌋ + 1 to n (1-based). Build-heap starts heapify at index ⌊n/2⌋ and goes back to 1.
   - The number of swaps for one element moving up is at most the tree height, ⌊log₂ n⌋.
   - Build-heap (bottom-up) takes O(n) time; inserting n elements one by one takes O(n log n).

   </blockquote>
   </details>

9. **Insert 60 into the max-heap array [50, 30, 40, 10, 20]. The resulting array is** *[nipu bhai mcq clouditorg exam]*  
   (a) [60, 30, 40, 10, 20, 50]  
   (b) [50, 30, 40, 10, 20, 60]  
   (c) [60, 50, 40, 10, 20, 30]  
   (d) [60, 30, 50, 10, 20, 40]

   answer: d — [60, 30, 50, 10, 20, 40]  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) [60, 30, 50, 10, 20, 40].** The new value 60 goes to the end of the array and then moves up, swapping with each smaller parent, until it reaches the root.

   In a *max-heap*, every parent must be greater than or equal to its children. To insert, we first keep the tree *complete* (put the new item in the next free slot) and then fix the order by *sift-up*. In a 0-based array, the parent of index i is index ⌊(i − 1)/2⌋.

   Step 1: Put 60 at index 5 → `[50, 30, 40, 10, 20, 60]`.

   Step 2: Parent of index 5 is index 2 (value 40). 60 > 40, so swap → `[50, 30, 60, 10, 20, 40]`.

   Step 3: Parent of index 2 is index 0 (value 50). 60 > 50, so swap → `[60, 30, 50, 10, 20, 40]`.

   Step 4: 60 is at the root, so stop.

   ![Insertion in a max-heap: the new element is added at the last free position and swapped upward with smaller parents until the heap property holds](images/data-structure-max-heap-insertion.png)
   *Figure: Inserting 15 into a max-heap — add at the end, then heapify up. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) moves 60 to the root but leaves 50 at the end; 50 should have gone down only one level, into the old place of 40.
   - (b) just appends 60 and never fixes the heap; 60 sits below 40, which breaks the rule.
   - (c) moves 30 to the end, but 60's path to the root never passed through index 1 (30).

   **Remember for the exam:**
   - Insert in a heap: O(log n) worst case, because the element climbs at most the height of the tree.
   - Only the nodes on the path from the new leaf to the root can change.
   - Min-heap insert is the same, but the new item moves up while it is *smaller* than its parent.

   </blockquote>
   </details>

10. **The time to build a binary heap from n unsorted elements using bottom-up heapify is** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n log n)  
   (b) Θ(n²)  
   (c) Θ(n)  
   (d) Θ(log n)

   answer: c — Θ(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Θ(n).** Bottom-up heap construction (Floyd's method) runs in linear time, because most nodes sit near the bottom and can only sink a few levels.

   *Bottom-up heapify* works like this: treat the array as a complete binary tree, then call *heapify* (sift-down) on each non-leaf node, from the last one (index ⌊n/2⌋) back to the root. Heapify on a node of height h costs O(h).

   A quick look says "n/2 calls × O(log n) each = O(n log n)". That bound is true but not tight. The tighter count is:

   - About n/2 nodes are leaves (height 0) — no work.
   - About n/4 nodes have height 1 — at most 1 swap each.
   - About n/8 nodes have height 2 — at most 2 swaps each, and so on.

   Total work ≈ n × (1/4 + 2/8 + 3/16 + …) = n × Σ h / 2^(h+1). This series adds up to a small constant (≤ 1), so the total is **O(n)**. Since every element must at least be looked at once, it is also Ω(n), so it is **Θ(n)**.

   **Why the other options are wrong:**
   - (a) Θ(n log n) is the cost of building a heap by inserting elements one at a time (top-down), not bottom-up heapify.
   - (b) Θ(n²) is far too slow; no heap method needs this.
   - (d) Θ(log n) is the cost of one insert or one delete, not of building the whole heap.

   **Remember for the exam:**

   | Operation | Time |
   |---|---|
   | Build heap (bottom-up) | O(n) |
   | Build heap by n inserts | O(n log n) |
   | Insert / delete root | O(log n) |
   | Peek max (max-heap) | O(1) |
   | Heap sort | O(n log n), in-place, not stable |
   | Heapify one node at height h | O(h) |

   </blockquote>
   </details>

11. **Merging k sorted lists with a total of n elements using a min-heap takes** *[nipu bhai mcq clouditorg exam]*  
   (a) O(k log n)  
   (b) O(n log k)  
   (c) O(nk)  
   (d) O(n log n)

   answer: b — O(n log k)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) O(n log k).** The min-heap never holds more than k items, so each heap step costs O(log k), and there are n such steps — one for each element.

   How the method works:

   - Put the first element of each of the k sorted lists into a *min-heap* (a heap where the smallest value is at the root). The heap now has k items.
   - Repeat n times: remove the smallest item (the root) and write it to the output. Then insert the next element from the same list that item came from, if any.

   Each remove and each insert on a heap of size k costs O(log k). Every one of the n elements is inserted once and removed once, so the total is O(n log k). Building the first heap of k items costs only O(k), which is smaller. Extra space is O(k) for the heap.

   **Why the other options are wrong:**
   - (a) O(k log n) is too small; we must output all n elements, so the time is at least O(n).
   - (c) O(nk) is the cost of the naive method: for each output element, scan the fronts of all k lists to find the smallest.
   - (d) O(n log n) is the cost of putting all n elements together and sorting them again; it ignores that the lists are already sorted. Since k ≤ n, O(n log k) is better or equal.

   **Remember for the exam:**
   - This is called a *k-way merge*. External sorting uses it to merge sorted runs on disk.
   - Divide and conquer (merge the lists in pairs, like merge sort) also gives O(n log k).
   - Merging just 2 sorted lists of total size n takes O(n).
   - Related heap tricks: k-th largest element with a min-heap of size k → O(n log k); sorting a "k-sorted" (nearly sorted) array → O(n log k).

   </blockquote>
   </details>

12. **An unordered list is used as a priority queue with n nodes. How many nodes must be examined for an insertion and for a deletion?** *[nipu bhai mcq clouditorg exam]*  
   (a) One node, n/2 nodes  
   (b) n nodes, n nodes  
   (c) One node, n nodes  
   (d) n/2 nodes, n/2 nodes

   answer: c — One node, n nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) One node, n nodes.** With an unordered list, a new item can be dropped anywhere (for example at the front), but removing the highest-priority item means searching the whole list for it.

   A *priority queue* is a queue where each item has a priority, and the item with the highest priority is removed first. It can be built in several ways. In an *unordered* (unsorted) linked list, the items are kept in no special order:

   - **Insertion:** just add the new node at the head. Only one node is touched → O(1).
   - **Deletion (remove the highest-priority item):** we do not know where that item is. So we must look at all n nodes to find it → O(n).

   **Why the other options are wrong:**
   - (a) "One node, n/2 nodes" — n/2 is an average-case idea for a sorted list search; to find the maximum in an unordered list you must check every node, not half.
   - (b) "n nodes, n nodes" — insertion does not need a scan in an unordered list.
   - (d) "n/2, n/2" — this matches neither operation.

   **Remember for the exam:**

   | Implementation | Insert | Delete highest priority |
   |---|---|---|
   | Unordered list / array | O(1) — 1 node | O(n) — n nodes |
   | Ordered (sorted) list | O(n) — find the right place | O(1) — take the front |
   | Binary heap | O(log n) | O(log n) |
   | Balanced BST | O(log n) | O(log n) |

   - An ordered list is the mirror case: insertion examines up to n nodes, deletion examines one.
   - The binary heap is the usual choice because both operations are O(log n).

   </blockquote>
   </details>

13. **Which of the following is the max-heap property, where A is the heap array and i is an index?** *[nipu bhai mcq clouditorg exam]*  
   (a) A[parent(i)] ≤ A[i]  
   (b) A[parent(i)] \< A[i]  
   (c) A[parent(i)] ≥ A[i]  
   (d) A[parent(i)] > A[i]

   answer: c — A[parent(i)] ≥ A[i]  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A[parent(i)] ≥ A[i].** In a max-heap, every node except the root has a value that is less than or equal to its parent's value.

   This is the *max-heap property* as written in CLRS (Introduction to Algorithms): for every node i other than the root, A[parent(i)] ≥ A[i]. Because of this rule, the largest value is always at the root, and every path from the root down to a leaf goes in non-increasing order. The sign is "≥" and not ">" because a heap may hold equal values (duplicates); a parent and child with the same value are allowed.

   ![Table comparing max-heap and min-heap: insert, extract, heapify, root element, use case and property](images/data-structure-max-heap-vs-min-heap.webp)
   *Figure: Max-heap vs min-heap — the max-heap keeps parent ≥ children, the min-heap keeps parent ≤ children. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A[parent(i)] ≤ A[i] is the *min-heap* property (parent is the smaller one).
   - (b) A[parent(i)] < A[i] is a strict min-heap rule; it is the wrong direction and also forbids duplicates.
   - (d) A[parent(i)] > A[i] has the right direction but is too strict, because it does not allow a child equal to its parent.

   **Remember for the exam:**
   - Max-heap: root = maximum. Min-heap: root = minimum.
   - 1-based index: parent(i) = ⌊i/2⌋, left(i) = 2i, right(i) = 2i + 1.
   - 0-based index: parent(i) = ⌊(i − 1)/2⌋, left(i) = 2i + 1, right(i) = 2i + 2.
   - A heap has no rule between left and right siblings — unlike a binary search tree.
   - A sorted array in descending order is always a max-heap; ascending order is always a min-heap.

   </blockquote>
   </details>

14. **A heap is a** *[nipu bhai mcq clouditorg exam]*  
   (a) Complete binary tree  
   (b) Full binary tree  
   (c) Strictly binary tree  
   (d) B-tree

   answer: a — Complete binary tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Complete binary tree.** A binary heap is always a complete binary tree: all levels are full except maybe the last, and the last level is filled from left to right.

   A *complete binary tree* has no gaps when you read it level by level. This shape is what makes a heap so handy. Because there are no holes, the tree can be stored in a plain array without any pointers: the root is at index 0, and the children of index i are at 2i + 1 and 2i + 2. It also keeps the height at ⌊log₂ n⌋, so insert and delete stay O(log n).

   ![A complete binary tree with nodes A, B, D, E, F, G and the same tree stored level by level in an array at indices 0 to 5](images/data-structure-complete-binary-tree-array.png)
   *Figure: A complete binary tree and its array form — levels are stored left to right with no gaps. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) *Full binary tree* means every node has 0 or 2 children. A heap can have one node with only a left child (in the figure, D has only one child, G), so a heap need not be full.
   - (c) *Strictly binary tree* is another name for a full binary tree, so it is wrong for the same reason.
   - (d) *B-tree* is a multi-way balanced search tree used for disk-based indexes in databases; it is not a heap.

   **Remember for the exam:**

   | Tree type | Rule |
   |---|---|
   | Full / strictly binary | every node has 0 or 2 children |
   | Complete | all levels full except the last, which fills left to right |
   | Perfect | all internal nodes have 2 children, all leaves on the same level; has 2^(h+1) − 1 nodes |
   | Heap | complete binary tree + heap-order property |

   - Height of a heap with n nodes = ⌊log₂ n⌋.
   - Number of leaves in a heap of n nodes = ⌈n/2⌉.

   </blockquote>
   </details>

15. **What is the worst-case time complexity of inserting a new element into a heap of n elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n)  
   (b) Θ(log n)  
   (c) Θ(n log n)  
   (d) Θ(n²)

   answer: b — Θ(log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Θ(log n).** The new element starts at the bottom and may have to climb all the way to the root, and a heap with n elements has height ⌊log₂ n⌋.

   How insertion works in a binary heap (say a max-heap):

   - Put the new element in the next free position, so the tree stays a *complete binary tree*.
   - *Sift-up* (also called heapify-up or percolate-up): while the new element is bigger than its parent, swap them.

   Each swap moves the element one level up and costs O(1). In the worst case (when the new element is the largest of all) it climbs from the leaf level to the root. A complete binary tree with n nodes has height ⌊log₂ n⌋, so the worst case is Θ(log n) swaps. The best case is O(1), when no swap is needed, and the average case is also O(1) for random inputs.

   **Why the other options are wrong:**
   - (a) Θ(n) would mean visiting every node, but insertion only follows one leaf-to-root path.
   - (c) Θ(n log n) is the time to insert n elements one by one, or to run heap sort — not one insert.
   - (d) Θ(n²) is unrelated to any heap operation.

   **Remember for the exam:**

   | Heap operation | Worst-case time |
   |---|---|
   | Insert | O(log n) |
   | Delete max / min (extract root) | O(log n) |
   | Peek max / min (root) | O(1) |
   | Increase / decrease key | O(log n) |
   | Search any element | O(n) |
   | Build heap from n items | O(n) |

   </blockquote>
   </details>

16. **What is the time complexity to find the minimum element in a Max-Heap?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n log n)

   answer: c — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) O(n).** In a max-heap the minimum must be a leaf, but there are about n/2 leaves and the heap gives no order among them, so we have to check them all.

   Why the minimum is a leaf: in a *max-heap*, every parent is greater than or equal to its children. So any node that has a child cannot be the smallest — its child is smaller or equal. The minimum must therefore be a *leaf* (a node with no children).

   How many leaves? A heap with n nodes has ⌈n/2⌉ leaves. In a 0-based array they sit at indices ⌊n/2⌋ to n − 1. The heap property says nothing about how leaves compare with each other, so we must scan all of them. That is about n/2 comparisons, which is still **O(n)** (constants are dropped in Big-O).

   **Why the other options are wrong:**
   - (a) O(1) is the time to find the *maximum* in a max-heap (it is the root), or the minimum in a min-heap.
   - (b) O(log n) is the time for insert or delete-root; there is no single path that leads to the minimum.
   - (d) O(n log n) is the time for heap sort; a simple scan is enough here.

   **Remember for the exam:**
   - Max in max-heap → O(1); min in max-heap → O(n).
   - Min in min-heap → O(1); max in min-heap → O(n).
   - Leaves of an n-node heap: indices ⌊n/2⌋ … n − 1 (0-based), or ⌊n/2⌋ + 1 … n (1-based).
   - Searching for any given value in a heap is O(n), because a heap is not a search tree.
   - To get both min and max in O(1), use a *min-max heap* or keep two heaps.

   </blockquote>
   </details>

17. **Insert 1 into the min-heap array [2, 5, 8, 9, 6, 10]. The resulting array is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) [1, 5, 2, 9, 6, 10, 8]  
   (b) [1, 2, 8, 9, 6, 10, 5]  
   (c) [1, 5, 8, 9, 6, 10, 2]  
   (d) [2, 5, 8, 9, 6, 10, 1]

   answer: a — [1, 5, 2, 9, 6, 10, 8]  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) [1, 5, 2, 9, 6, 10, 8].** The new value 1 is added at the end and then moves up past every larger parent; since it is the smallest, it ends at the root.

   In a *min-heap*, every parent is less than or equal to its children, so the smallest value is the root. Insertion keeps the tree complete (add at the next free slot) and then does *sift-up*: swap with the parent while the new value is smaller. In a 0-based array, parent(i) = ⌊(i − 1)/2⌋.

   Step 1: Add 1 at index 6 → `[2, 5, 8, 9, 6, 10, 1]`.

   Step 2: Parent of index 6 is index 2 (value 8). 1 < 8, so swap → `[2, 5, 1, 9, 6, 10, 8]`.

   Step 3: Parent of index 2 is index 0 (value 2). 1 < 2, so swap → `[1, 5, 2, 9, 6, 10, 8]`.

   Step 4: 1 is the root, so stop.

   Check: 1 ≤ 5 and 2; 5 ≤ 9 and 6; 2 ≤ 10 and 8. Every parent is smaller than its children, so it is a valid min-heap.

   **Why the other options are wrong:**
   - (b) moves 5 to the end, but 1's path to the root goes through index 2 (value 8), not index 1 (value 5).
   - (c) leaves 8 in place and sends 2 to the end; 2 should only move down one level, to index 2.
   - (d) just appends 1 without fixing the heap, so 1 sits below 8.

   **Remember for the exam:**
   - Only nodes on the path from the new leaf to the root can move during insert.
   - Insert costs O(log n); the number of swaps is at most the height ⌊log₂ n⌋.
   - Min-heap is used for Dijkstra's and Prim's algorithms, and for merging k sorted lists.
   - Delete-min: move the last element to the root, then sift it down by swapping with the *smaller* child.

   </blockquote>
   </details>
