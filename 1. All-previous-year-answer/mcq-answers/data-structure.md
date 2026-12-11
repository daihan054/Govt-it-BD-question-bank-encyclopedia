<!-- TOC START -->
**Table of Contents** — 8 subtopics · 180 questions

- [Stack & Queue (58)](#stack--queue-58)
- [Tree & Binary Search Tree (43)](#tree--binary-search-tree-43)
- [Data Structure Basics (28)](#data-structure-basics-28)
- [Linked List (20)](#linked-list-20)
- [Data Structures & Algorithms (11)](#data-structures--algorithms-11)
- [Graphs & Graph Theory (8)](#graphs--graph-theory-8)
- [Priority Queue & Heap (6)](#priority-queue--heap-6)
- [Hashing & Hash Tables (6)](#hashing--hash-tables-6)

<!-- TOC END -->

---

## Stack & Queue (58)

1. **What data structure would you mostly likely see in non recursive implementation of a recursive algorithm?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Stack  
   (b) Linked List  
   (c) Tree  
   (d) Queue

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Stack.** When you remove recursion from an algorithm, you need your own *stack* to remember the work that is still waiting to be done.

   A *recursive* function is a function that calls itself. Each call must remember its parameters, local variables and the place to return to. The computer keeps this information on the *call stack*. The call that started last must finish first, which is exactly the LIFO (Last In First Out) rule of a stack.

   So, when we write the same algorithm without recursion (a *non-recursive* or *iterative* version), we create an explicit stack ourselves. We push the pending items and pop them one by one. Iterative DFS (Depth First Search) and iterative inorder/preorder tree traversal all work this way.

   **Why the other options are wrong:**
   - **(b) Linked list** – it only stores items; it has no built-in "last pending call first" rule.
   - **(c) Tree** – trees are often *processed* by recursion, but a tree does not *replace* recursion.
   - **(d) Queue** – a queue is FIFO; it gives level-order (BFS) behaviour, not the order of nested calls.

   **Remember for the exam:**
   - Recursion is implemented with a **stack** (the call stack).
   - Each call pushes an *activation record* (parameters, local variables, return address).
   - Too deep recursion fills the call stack and causes a **stack overflow**.
   - Iterative DFS → stack; BFS → queue.
   - Tail recursion can be turned into a simple loop with no stack at all.

   </details>

2. **Which data structure follows the LIFO principle?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Queue  
   (b) Stack  
   (c) Linked list  
   (d) Tree

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Stack.** A stack follows LIFO (Last In First Out): the item added last is the first one removed.

   A *stack* is a linear data structure where both insertion (called **push**) and deletion (called **pop**) happen at only one end, called the **top**. Think of a pile of plates: you put a new plate on top, and you also take a plate from the top. So the plate you placed last comes out first.

   ![Stack with push and pop at the same end (LIFO) compared with a queue that inserts at the rear and removes from the front (FIFO)](images/data-structure-stack-vs-queue.webp)
   *Figure: Stack (LIFO) vs Queue (FIFO). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Queue** – the key given in the book, but it is wrong. A queue is FIFO (First In First Out): insertion at the rear, deletion at the front.
   - **(c) Linked list** – a general list; you can insert or delete anywhere, so it has no fixed LIFO rule.
   - **(d) Tree** – a hierarchical (parent–child) structure, not a LIFO structure.

   **Remember for the exam:**

   | Structure | Rule | Insert / delete happen at | Real-life picture |
   |---|---|---|---|
   | Stack | LIFO (Last In First Out) | the same end, the *top* | pile of plates |
   | Queue | FIFO (First In First Out) | rear (insert), front (delete) | line at a ticket counter |
   | Deque | both | both ends | a line where people can join or leave at either end |
   | Priority queue | highest priority first | removal by priority | hospital emergency room |

   - LIFO is also written FILO (First In Last Out); both describe a stack.
   - Stack operations push, pop and peek (top) all take O(1) time.

   </details>

3. **Which data structure is commonly used in Breadth-First Search (BFS)?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Stack  
   (b) Queue  
   (c) Heap  
   (d) Hash table

   answer: b — Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Queue.** Breadth-First Search (BFS) uses a queue so that it visits a graph level by level.

   *BFS* is a way to visit every vertex (node) of a graph. It starts at a source vertex, visits all its direct neighbours first, then the neighbours of those neighbours, and so on. To keep this "nearest first" order, BFS puts newly found vertices at the rear of a *queue* (FIFO – First In First Out) and always takes the next vertex from the front. BFS also keeps a *visited* array so it does not visit a vertex twice.

   ![Undirected graph with vertices 0, 1, 2, 3 and 4; edges 0-1, 0-2, 1-2, 2-3 and 2-4](images/algorithm-bfs-example-undirected-graph.webp)
   *Figure: Example graph for BFS. Source: GeeksforGeeks.*

   | Step | Take from front | Add to rear | Queue after |
   |---|---|---|---|
   | start | – | 0 | [0] |
   | Step 1 | 0 | 1, 2 | [1, 2] |
   | Step 2 | 1 | – (0, 2 already seen) | [2] |
   | Step 3 | 2 | 3, 4 | [3, 4] |
   | Step 4 | 3, then 4 | – | [ ] |

   BFS order from 0: **0 1 2 3 4**.

   **Why the other options are wrong:**
   - **(a) Stack** – LIFO; it makes the search go deep first, which is DFS (Depth-First Search).
   - **(c) Heap** – used in Dijkstra's and Prim's algorithms (priority queue), not plain BFS.
   - **(d) Hash table** – may store "visited" marks, but it does not decide the visiting order.

   **Remember for the exam:**
   - BFS → **queue**; DFS → **stack** (or recursion).
   - Both take **O(V + E)** time with an adjacency list (V = vertices, E = edges).
   - BFS finds the **shortest path in an unweighted graph**.
   - Level-order traversal of a tree is BFS on a tree.

   </details>

4. **A Stack is called-** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Last In First Out  
    খ) First In Last Out  
    গ) Last In Last Out  
    ঘ) First In First Out

   answer: ক — Last In First Out  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Last In First Out.** A stack is called a LIFO structure because the element pushed last is popped first.

   A *stack* allows insertion (**push**) and deletion (**pop**) at only one end, the **top**. In the picture below, A, B and C are pushed in that order. C sits on top, so C is the first to come out when we pop.

   ![Push puts C on top of B and A; pop removes C first from the top of the stack](images/data-structure-stack-push-pop-lifo.webp)
   *Figure: Push and pop on a stack – the last item in (C) is the first item out. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(খ) First In Last Out** – this describes the same behaviour (FILO), but the standard name used in books and exams is LIFO. When both appear, choose LIFO.
   - **(গ) Last In Last Out** – not a real data-structure rule.
   - **(ঘ) First In First Out** – FIFO is the rule of a **queue**.

   **Remember for the exam:**
   - Stack = LIFO = FILO; Queue = FIFO = LILO.
   - Main stack operations: `push`, `pop`, `peek`/`top`, `isEmpty` – all O(1).
   - Popping an empty stack → **underflow**; pushing into a full stack → **overflow**.
   - Uses: function calls and recursion, undo, browser back button, expression conversion and evaluation, bracket matching.

   </details>

5. **Which data structure follows the FIFO Principles?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Stack  
    খ) Queue  
    গ) Tree  
    ঘ) Graph

   answer: খ — Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Queue.** A queue follows FIFO (First In First Out): the element that enters first leaves first.

   A *queue* is a linear data structure with two ends. New elements are added at the **rear** (this is called **enqueue**), and elements are removed from the **front** (this is called **dequeue**). It works like a line of people at a bank counter: the person who came first is served first.

   **Why the other options are wrong:**
   - **(ক) Stack** – follows LIFO (Last In First Out); the newest item leaves first.
   - **(গ) Tree** – a hierarchical (parent–child) structure; it has no FIFO rule.
   - **(ঘ) Graph** – a set of vertices joined by edges; it has no FIFO rule either (though BFS on a graph *uses* a queue).

   **Remember for the exam:**

   | Queue type | Key point |
   |---|---|
   | Simple (linear) queue | insert at rear, delete at front |
   | Circular queue | rear wraps around to reuse empty space at the start |
   | Priority queue | element with the highest priority leaves first |
   | Deque | insert and delete at both ends |

   - Enqueue and dequeue take O(1) time.
   - Uses: CPU and printer scheduling, BFS, buffering of data, call-center waiting lines.

   </details>

6. **The data structure required to check whether an expression contains a balanced parenthesis is?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Array

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Stack.** A stack lets us match every closing bracket with the most recent unmatched opening bracket.

   An expression has *balanced parentheses* when every opening bracket `(`, `{`, `[` has a matching closing bracket of the same type, in the correct order. The algorithm:

   - Scan the expression from left to right.
   - On an opening bracket, **push** it onto the stack.
   - On a closing bracket, if the stack is empty, it is not balanced. Otherwise **pop** the top and check that it is the same type.
   - At the end, the expression is balanced only if the stack is empty.

   The most recent open bracket must close first. That is LIFO behaviour, so a stack is the natural fit. For example, `{[()]}` is balanced, while `([)]` is not.

   **Why the other options are wrong:**
   - **(b) Queue** – FIFO; it would compare a closing bracket with the *oldest* opening bracket, which is wrong.
   - **(c) Tree** – not needed for simple bracket checking.
   - **(d) Array** – an array can be used to *build* a stack, but the required logical structure is the stack.

   **Remember for the exam:**
   - Balanced parentheses check: **O(n)** time, **O(n)** extra space for the stack.
   - If there is only one bracket type, a simple counter is enough.
   - Other stack jobs: infix → postfix conversion, postfix evaluation, function calls, undo.

   </details>

7. **The data structure required to check whether an expression contains balanced parenthesis is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021], [nipu bhai mcq 729]*  
   A) Stack  
   B) Queue  
   C) Array  
   D) Tree

   answer: A — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Stack.** Opening brackets are pushed on a stack, and each closing bracket must match the bracket popped from the top.

   A string has *balanced parentheses* when each opening bracket has a closing bracket of the same type and they are properly nested. The last bracket opened must be the first one closed. This "last in, first out" order is exactly what a *stack* gives.

   Steps of the algorithm:
   - Read the characters one by one.
   - Opening bracket → push.
   - Closing bracket → stack empty means unbalanced; otherwise pop and compare the types.
   - End of string → balanced only if the stack is empty.

   Example: `[()]` → push `[`, push `(`, `)` pops `(` (match), `]` pops `[` (match), stack empty → balanced.

   **Why the other options are wrong:**
   - **B) Queue** – FIFO; it pairs a closing bracket with the oldest open one, so `([])` would fail.
   - **C) Array** – only a storage area; the needed behaviour is the stack.
   - **D) Tree** – used for parsing whole expressions (expression trees), not for this simple check.

   **Remember for the exam:**
   - Time O(n), space O(n).
   - `{[()]}` balanced; `([)]` and `((` not balanced.
   - Compilers use a stack-based check like this during syntax analysis.

   </details>

8. **Which data structure is generally used for implementing recursion?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Array

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Stack.** Every function call, including a recursive one, is stored on the call stack.

   *Recursion* means a function calls itself until a *base condition* stops it. Each call needs its own copy of parameters and local variables, and it must know where to return. When a function is called, an **activation record** (also called a *stack frame*) holding the return address, parameters and local variables is pushed onto the stack. When the call ends, its frame is popped and control goes back to the caller. The deepest call finishes first, so the order is LIFO.

   ```c
   int fact(int n) {
       if (n <= 1) return 1;
       return n * fact(n - 1);
   }
   ```

   For `fact(3)`, frames are pushed in the order fact(3), fact(2), fact(1) and popped in the order fact(1), fact(2), fact(3).

   ![Applications of stacks: function calls, recursion, undo/redo, syntax parsing and memory management](images/data-structure-applications-of-stack.webp)
   *Figure: Common applications of stacks. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Queue** – FIFO; it would finish the first call first, which breaks nested calls.
   - **(c) List** – a general container with no LIFO rule.
   - **(d) Array** – can be used to build a stack, but the structure used for recursion is the stack itself.

   **Remember for the exam:**
   - Infinite or very deep recursion → **stack overflow**.
   - Every recursive program can be written iteratively using an explicit stack.
   - Memory: local variables and frames → stack; `malloc`/`new` objects → heap.

   </details>

9. **The following postfix expression is evaluated where A-4, B-3, C-5, and D = 6. What is its result?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   A B 2 −+ D B − C −

   (a) – 5  
   (b) 0  
   (c) 3  
   (d) 403

   answer: a — – 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) −5.** The printed expression lost its `*` signs; the intended postfix expression is `A B 2 * + D B - C * -`, which gives −5.

   A *postfix* (Reverse Polish) expression puts each operator after its two operands. We evaluate it with a stack: scan from left to right, push each operand, and when an operator comes, pop two values, apply the operator (second-popped *op* first-popped) and push the result.

   With A = 4, B = 3, C = 5, D = 6:

   ```
   Token  Action              Stack
   4      push                4
   3      push                4 3
   2      push                4 3 2
   *      3 * 2 = 6           4 6
   +      4 + 6 = 10          10
   6      push                10 6
   3      push                10 6 3
   -      6 - 3 = 3           10 3
   5      push                10 3 5
   *      3 * 5 = 15          10 15
   -      10 - 15 = -5        -5
   ```

   In infix form this is (A + B × 2) − (D − B) × C = 10 − 15 = −5.

   **Why the other options are wrong:**
   - **(b) 0**, **(c) 3**, **(d) 403** – none of these is the value of the expression; they are distractors that catch slips such as popping the operands of `-` in the wrong order.

   **Remember for the exam:**
   - Postfix: scan **left to right**; prefix: scan **right to left**.
   - For `-` and `/`, order matters: result = (second popped) op (first popped).
   - Postfix needs no brackets and no precedence rules – that is why compilers use it.

   </details>

10. **The following postfix expression is evaluated where A = 14, B = 3, C = 5, and D = 6. What is its result? [ নিচের postfix expression টি evaluate করো, যেখানে A = 4, B = 3, C = 5, D = 6] A B C \\times + D B - C \\times -** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 214]]*  
   (a) -3  
   (b) 0  
   (c) 14  
   (d) 403

   answer: c — 14  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 14.** Evaluating `A B C × + D B − C × −` with A = 14, B = 3, C = 5, D = 6 means $(A + B\times C) - (D - B)\times C = (14 + 15) - (3 \times 5) = 29 - 15 = 14$.

   **How postfix evaluation works:** In *postfix* (Reverse Polish) notation the operator comes **after** its two operands, so no brackets are needed. We use a stack:

   - Read the expression from left to right.
   - Operand → push it on the stack.
   - Operator → pop the top value (right operand), then pop the next value (left operand), compute `left op right`, and push the result.
   - At the end, the single value on the stack is the answer.

   **Step-by-step trace:**

   | Token | Action | Stack (bottom → top) |
   |---|---|---|
   | A | push 14 | 14 |
   | B | push 3 | 14, 3 |
   | C | push 5 | 14, 3, 5 |
   | × | 3 × 5 = 15 | 14, 15 |
   | + | 14 + 15 = 29 | 29 |
   | D | push 6 | 29, 6 |
   | B | push 3 | 29, 6, 3 |
   | − | 6 − 3 = 3 | 29, 3 |
   | C | push 5 | 29, 3, 5 |
   | × | 3 × 5 = 15 | 29, 15 |
   | − | 29 − 15 = 14 | **14** |

   Note: the Bengali line of the question says A = 4. With A = 4 the result would be 4, which is not an option, so A = 14 (the English line) is the intended value.

   **Why the other options are wrong:** −3, 0 and 403 come from popping operands in the wrong order or applying operators in the wrong sequence.

   **Remember for the exam:**

   | Notation | Example of $(A+B)\times C$ |
   |---|---|
   | Infix | `(A + B) * C` |
   | Prefix (Polish) | `* + A B C` |
   | Postfix (Reverse Polish) | `A B + C *` |

   - Postfix evaluation and infix-to-postfix conversion both use a **stack**; time is O(n).
   - For `−` and `/`, order matters: second popped − first popped.

   </details>

11. **In the breadth first search, which of the following should be used?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Stack  
   (b) Queue  
   (c) Heap  
   (d) Linked list

   answer: b — Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Queue.** BFS uses a queue so that vertices are visited in order of their distance from the start.

   *Breadth-First Search (BFS)* explores a graph level by level: first the start vertex, then all its neighbours, then their neighbours, and so on. A *queue* is FIFO (First In First Out). Vertices discovered earlier (closer to the start) are added earlier, so they also come out earlier. This keeps the visit order level by level.

   Algorithm in short:
   - Mark the source as visited and enqueue it.
   - While the queue is not empty: dequeue a vertex, process it, and enqueue every unvisited neighbour after marking it visited.

   **Why the other options are wrong:**
   - **(a) Stack** – LIFO; it takes the newest vertex first, so the search goes deep – that is DFS.
   - **(c) Heap** – a priority queue; used in Dijkstra's shortest path and Prim's MST.
   - **(d) Linked list** – can store the adjacency list, but it does not control the visiting order.

   **Remember for the exam:**

   | | BFS | DFS |
   |---|---|---|
   | Data structure | Queue | Stack / recursion |
   | Visit order | level by level | go deep, then backtrack |
   | Shortest path in unweighted graph | yes | no |
   | Time (adjacency list) | O(V + E) | O(V + E) |
   | Tree version | level-order traversal | preorder / inorder / postorder |

   </details>

12. **Which one of the following is an application of Stack Data Structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Managing function calls  
   (b) The stock span problem  
   (c) Arithmetic expression evaluation  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) All of the above.** Managing function calls, the stock span problem and arithmetic expression evaluation are all solved with a stack.

   A *stack* is a LIFO (Last In First Out) structure. Any job where the most recent item must be handled first fits a stack:

   - **Managing function calls** – each call pushes a frame (return address, parameters, local variables) onto the call stack; the frame is popped when the function returns.
   - **Stock span problem** – the *span* of a day's stock price is the number of consecutive days just before it (including that day) whose price was less than or equal to it. A stack keeps the indexes of earlier higher prices, so each day is pushed and popped at most once, giving O(n) time.
   - **Arithmetic expression evaluation** – infix is first converted to postfix with an operator stack, and the postfix form is then evaluated with an operand stack.

   ![Applications of stacks: function calls, recursion, undo/redo, syntax parsing and memory management](images/data-structure-applications-of-stack.webp)
   *Figure: Common applications of stacks. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a)**, **(b)** and **(c)** are each correct alone, so choosing just one of them is incomplete.

   **Remember for the exam:**
   - Stack uses: recursion, undo/redo, browser back button, balanced brackets, infix → postfix/prefix, postfix evaluation, DFS, backtracking (maze, N-Queens), Tower of Hanoi.
   - Queue uses: BFS, CPU/printer scheduling, buffers, call-center lines.
   - Next greater element and stock span are classic "monotonic stack" problems.

   </details>

13. **The minimum number of stacks needed to implement a queue is** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2.** Two stacks are enough: one takes new items, and the other reverses them so the oldest item comes out first.

   A *stack* is LIFO (Last In First Out) but a *queue* is FIFO (First In First Out). Pushing items into one stack and then popping them all into a second stack reverses their order. After this reversal, the item that entered first is on top of the second stack, so popping from it gives FIFO order.

   The popular "costly dequeue" method:
   - **Enqueue(x):** push x onto stack `s1`.
   - **Dequeue():** if `s2` is empty, pop every item from `s1` and push it onto `s2`. Then pop from `s2`.

   Example: enqueue 1, 2, 3 → `s1` = [1, 2, 3] (3 on top). Dequeue → move all to `s2` = [3, 2, 1] (1 on top) → pop 1. The first item in is the first item out.

   **Why the other options are wrong:**
   - **(a) 1** – one stack alone cannot reach its bottom item without extra storage (only possible if recursion's call stack secretly acts as the second stack).
   - **(c) 3**, **(d) 4** – they would work, but the question asks for the *minimum*.

   **Remember for the exam:**

   | Method | Enqueue | Dequeue |
   |---|---|---|
   | Costly enqueue (move all to s2, push, move back) | O(n) | O(1) |
   | Costly dequeue (push to s1; pop from s2, refill s2 only when empty) | O(1) | amortized O(1), worst O(n) |

   - A queue can also be built with **one stack + recursion**, but then the call stack acts as the hidden second stack.
   - Reverse problem: a stack needs **2 queues** (or 1 queue with rotation).
   - Minimum number of queues to implement a priority queue: **2** (a common follow-up MCQ).

   </details>

14. **The minimum number of stacks needed to implement a queue is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2.** A queue needs at least two stacks: one to receive items and one to reverse their order for removal.

   A *queue* removes the oldest item first (FIFO), while a *stack* removes the newest item first (LIFO). If we pour the contents of one stack into another, the order is reversed, and the oldest item ends up on top. That reversal is what turns LIFO into FIFO.

   Steps (costly dequeue method):
   - **Enqueue:** push onto `s1` – O(1).
   - **Dequeue:** if `s2` is empty, move all items from `s1` to `s2`; then pop from `s2`. Each item is moved only once, so the average (amortized) cost is O(1).

   **Why the other options are wrong:**
   - **(a) 1** – a single stack only exposes its newest item, so it cannot give FIFO order by itself.
   - **(c) 3** and **(d) 4** – more stacks also work, but they are not the minimum.

   **Remember for the exam:**

   | Method | Enqueue | Dequeue |
   |---|---|---|
   | Costly enqueue (move all to s2, push, move back) | O(n) | O(1) |
   | Costly dequeue (push to s1; pop from s2, refill s2 only when empty) | O(1) | amortized O(1), worst O(n) |

   - A queue can also be built with **one stack + recursion**, but then the call stack acts as the hidden second stack.
   - Reverse problem: a stack needs **2 queues** (or 1 queue with rotation).
   - Minimum number of queues to implement a priority queue: **2** (a common follow-up MCQ).

   </details>

15. **In data structure use recursion?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Stack

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Stack.** Recursion is implemented with a stack, called the *call stack* or *runtime stack*.

   *Recursion* is when a function calls itself until a *base case* (a stopping condition) is reached. Every call needs to remember its own parameters, local variables and the address to return to. This bundle is called an *activation record* or *stack frame*. On each call, a new frame is pushed onto the stack. When the call finishes, its frame is popped, and the caller continues from where it stopped. The last call made is the first to finish, which is the LIFO (Last In First Out) rule of a stack.

   ```c
   void count(int n) {
       if (n == 0) return;
       count(n - 1);
       printf("%d ", n);
   }
   ```

   `count(3)` pushes frames for 3, 2, 1, 0; they are popped in the order 0, 1, 2, 3, so it prints `1 2 3`.

   **Remember for the exam:**
   - Data structure for recursion → **stack**; for BFS → **queue**; for DFS → **stack**.
   - No base case, or too deep recursion → **stack overflow**.
   - Any recursive algorithm can be made non-recursive by using an explicit stack.
   - Recursion uses O(depth) extra stack memory.

   </details>

16. **What is the prefix conversion of the expression \text{A}+(\text{B}-\text{C})*\text{D}?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** +\text{A}*-\text{BCD}

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: + A * − B C D.** Convert the part with the highest priority first, then work outwards.

   In *prefix* notation (also called *Polish notation*), each operator is written **before** its two operands. To convert, follow normal precedence: brackets first, then `*` and `/`, then `+` and `−`.

   - Step 1: the bracket `(B − C)` → `− B C`
   - Step 2: `(B − C) * D` → `* − B C D`
   - Step 3: `A + [ … ]` → `+ A * − B C D`

   Check by reading it back: `+` takes A and the block `* − B C D`; `*` takes `− B C` and D; so the value is A + (B − C) × D, the same as the original.

   **Remember for the exam:**

   | Form | Operator position | A + (B − C) * D |
   |---|---|---|
   | Infix | between operands | A + (B − C) * D |
   | Prefix (Polish) | before operands | + A * − B C D |
   | Postfix (Reverse Polish) | after operands | A B C − D * + |

   - Prefix and postfix need no brackets.
   - Infix → postfix uses an **operator stack**.
   - Infix → prefix trick: reverse the infix (swap `(` and `)`), convert to postfix, then reverse the result.
   - Preorder traversal of the expression tree gives prefix; postorder gives postfix.

   </details>

17. **What is the prefix form of the expression A + (B - C) * D?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: + A * − B C D.** Brackets first, then multiplication, then addition, writing each operator in front of its operands.

   *Prefix* notation (*Polish notation*) places the operator before its operands, so `A + B` becomes `+ A B`. To convert an infix expression by hand, follow the normal order of operations and convert one sub-expression at a time:

   - Step 1: `(B − C)` → `− B C`
   - Step 2: `(B − C) * D` → `* − B C D` (`*` has higher precedence than `+`)
   - Step 3: `A + (…)` → `+ A * − B C D`

   Another way is the *expression tree*: the root is `+`, its left child is A, and its right child is `*` with children `−` (B, C) and D. A preorder walk (root, left, right) of this tree gives `+ A * − B C D`.

   **Remember for the exam:**

   | Form | Operator position | A + (B − C) * D |
   |---|---|---|
   | Infix | between operands | A + (B − C) * D |
   | Prefix (Polish) | before operands | + A * − B C D |
   | Postfix (Reverse Polish) | after operands | A B C − D * + |

   - Prefix and postfix need no brackets.
   - Infix → postfix uses an **operator stack**.
   - Infix → prefix trick: reverse the infix (swap `(` and `)`), convert to postfix, then reverse the result.
   - Preorder traversal of the expression tree gives prefix; postorder gives postfix.

   </details>

18. **In which data structures is recursion used?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Stack** – recursion is carried out using a stack (the call stack). If the question means "which structures are naturally processed by recursion", the answer would be trees and graphs; but the standard exam answer is stack.

   *Recursion* is a technique where a function calls itself on a smaller version of the problem until it reaches a *base case*. Each pending call is saved as a *stack frame* (return address, parameters, local variables). New calls are pushed and finished calls are popped, in LIFO (Last In First Out) order. So the data structure that makes recursion possible is the **stack**.

   On the other side, some data structures are *recursive in shape*, so recursive code fits them well:
   - A **tree**: each subtree is itself a tree, so inorder, preorder and postorder traversals are written recursively.
   - A **graph**: DFS (Depth-First Search) is usually written recursively.
   - A **linked list**: the rest of the list after the head is again a list.

   **Remember for the exam:**
   - Data structure *used to implement* recursion → **stack**.
   - Recursive traversals of a tree use O(h) stack space, where h is the tree height.
   - Too many nested calls → **stack overflow**.
   - Recursion can always be replaced by a loop + explicit stack.

   </details>

19. **Which data structure allows insertion and deletion of elements from both ends?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Deque  
   (b) Queue  
   (c) Stack  
   (d) Linked list

   answer: a — Deque  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Deque.** A deque (double-ended queue) allows insertion and deletion at both the front and the rear.

   A *deque* (pronounced "deck") is a generalised queue. A normal queue adds only at the rear and removes only from the front. A deque removes this limit: you can add or remove at **either end**. Its four main operations are `insertFront`, `insertRear`, `deleteFront` and `deleteRear`, each taking O(1) time when it is built with a doubly linked list or a circular array.

   ![Deque: elements can be added and removed at both the front and the rear](images/data-structure-deque.webp)
   *Figure: Deque – insert and delete at both ends. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Queue** – insert only at the rear, delete only at the front (FIFO).
   - **(c) Stack** – insert and delete only at one end, the top (LIFO).
   - **(d) Linked list** – you *can* insert or delete anywhere, but "both ends" as the defining rule is the deque; a linked list is just one way to build it.

   **Remember for the exam:**
   - **Input-restricted deque:** insert at one end only, delete at both ends.
   - **Output-restricted deque:** delete at one end only, insert at both ends.
   - A deque can act as both a **stack** (use one end) and a **queue** (insert at one end, delete at the other).
   - Uses: sliding-window maximum, palindrome checking, undo history with a size limit.

   </details>

20. **Find the output of the following prefix expression *+2-2 \text{ } 1/4 \text{ } 2+-531** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) 2  
   b) 12  
   c) 10  
   d) 4

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) 2.** The printed string dropped one `-` sign; the real expression is `* + 2 - 2 1 / - 4 2 + - 5 3 1`, and its value is 2.

   As printed, `* + 2 - 2 1 / 4 2 + - 5 3 1` is not a valid prefix expression – it has one operand too many, so no value can be found from it. The same exam's question appears elsewhere with the missing `-` in front of `4 2`, and that is the version solved here.

   In *prefix* notation (Polish notation) the operator comes **before** its operands. To evaluate with a stack, scan from **right to left**: push each number; when you meet an operator, pop two values – the first popped is the **left** operand – apply the operator and push the result.

   Splitting by structure:
   - `+ 2 - 2 1` = 2 + (2 − 1) = **3**
   - `/ - 4 2 + - 5 3 1` = (4 − 2) / ((5 − 3) + 1) = 2 / 3
   - `*` of the two = 3 × 2/3 = **2**

   ```
   Expression: * + 2 - 2 1 / - 4 2 + - 5 3 1
   Scan right to left:
   1        push            [1]
   3        push            [1 3]
   5        push            [1 3 5]
   -        5 - 3 = 2       [1 2]
   +        2 + 1 = 3       [3]
   2        push            [3 2]
   4        push            [3 2 4]
   -        4 - 2 = 2       [3 2]
   /        2 / 3 = 2/3     [2/3]
   1        push            [2/3 1]
   2        push            [2/3 1 2]
   -        2 - 1 = 1       [2/3 1]
   2        push            [2/3 1 2]
   +        2 + 1 = 3       [2/3 3]
   *        3 * 2/3 = 2     [2]
   ```

   **Why the other options are wrong:**
   - **b) 12**, **c) 10** – not the value of the expression; they come from grouping the tokens wrongly.
   - **d) 4** – the old key; it comes from guessing the broken string as `/ 4 (+ (- 5 3) 1)`, which drops a number instead of restoring the missing `-`.

   **Remember for the exam:**
   - Prefix: scan **right to left**; postfix: scan **left to right**.
   - In prefix, the **first** popped value is the **left** operand; in postfix, the **second** popped value is the left operand.
   - Both evaluations take O(n) time with one stack.
   - Prefix = Polish notation; postfix = Reverse Polish notation (RPN).

   </details>

21. **Which Data structure is needed to convert infix notation to postfix notation?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Branch  
   b) Tree  
   c) Queue  
   d) Stack

   answer: d — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Stack.** Infix-to-postfix conversion holds the operators on a stack until their correct place in the output is known.

   In *infix* notation the operator sits between operands (`A + B`); in *postfix* it comes after them (`A B +`). The standard method (Dijkstra's *shunting-yard* algorithm) scans the infix expression from left to right:

   - Operand → write it straight to the output.
   - `(` → push onto the stack.
   - `)` → pop and output operators until `(` is found; discard the brackets.
   - Operator → while the top of the stack has higher precedence (or equal precedence and the operator is left-associative), pop it to the output; then push the new operator.
   - End → pop all remaining operators to the output.

   Example: `A + B * C` → `A B C * +`, because `*` stays on the stack above `+` and is popped first.

   **Why the other options are wrong:**
   - **a) Branch** – not a data structure at all.
   - **b) Tree** – an expression tree *can* produce postfix by postorder traversal, but the standard conversion algorithm uses a stack.
   - **c) Queue** – FIFO; it cannot hold back a lower-precedence operator while a higher one is output first.

   **Remember for the exam:**
   - Infix → postfix: **operator stack**. Postfix evaluation: **operand stack**.
   - Precedence: `^` > `* /` > `+ -`; `^` is right-associative.
   - `(A + B) * C` → `A B + C *`; `A + B * C` → `A B C * +`.
   - Conversion runs in O(n) time.

   </details>

22. **Find the value of the following prefix expression: * + 2 - 2 1 / - 4 2 + - 5 3 1** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) 2  
   (b) 12  
   (c) 10  
   (d) 4

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 2.** The expression splits into `(2 + (2 − 1)) × ((4 − 2) / ((5 − 3) + 1))` = 3 × 2/3 = 2.

   In *prefix* notation (Polish notation) the operator is written **before** its operands, so `* X Y` means X × Y. The easiest way to evaluate it is with a stack, scanning from **right to left**: push each number; on an operator, pop two values (the first popped is the **left** operand), apply the operator, and push the answer.

   Splitting by structure:
   - `+ 2 - 2 1` = 2 + (2 − 1) = **3**
   - `/ - 4 2 + - 5 3 1` = (4 − 2) / ((5 − 3) + 1) = **2/3**
   - `*` → 3 × 2/3 = **2**

   ```
   Expression: * + 2 - 2 1 / - 4 2 + - 5 3 1
   Scan right to left:
   1        push            [1]
   3        push            [1 3]
   5        push            [1 3 5]
   -        5 - 3 = 2       [1 2]
   +        2 + 1 = 3       [3]
   2        push            [3 2]
   4        push            [3 2 4]
   -        4 - 2 = 2       [3 2]
   /        2 / 3 = 2/3     [2/3]
   1        push            [2/3 1]
   2        push            [2/3 1 2]
   -        2 - 1 = 1       [2/3 1]
   2        push            [2/3 1 2]
   +        2 + 1 = 3       [2/3 3]
   *        3 * 2/3 = 2     [2]
   ```

   **Why the other options are wrong:**
   - **(b) 12**, **(c) 10** – not the value of the expression; they come from grouping the tokens wrongly.
   - **(d) 4** – comes from a wrong grouping such as 4 / 3 × 3 (dropping the `- 4 2` sub-expression).

   **Remember for the exam:**
   - Prefix: scan **right to left**; postfix: scan **left to right**.
   - In prefix, the **first** popped value is the **left** operand; in postfix, the **second** popped value is the left operand.
   - Both evaluations take O(n) time with one stack.
   - Prefix = Polish notation; postfix = Reverse Polish notation (RPN).

   </details>

23. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) stack  
   (খ) Linked list  
   (গ) Queue  
   (ঘ) Graph

   answer: ক — stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) stack.** In a stack, the most recently added element is removed first – Last In First Out (LIFO).

   A *stack* has only one open end, called the **top**. Adding an item is called **push**, and removing one is called **pop**; both happen at the top. So whatever went in last is sitting on top and comes out first, just like the top book in a pile of books.

   **Why the other options are wrong:**
   - **(খ) Linked list** – items can be added or removed at any position; it has no fixed LIFO rule (though a stack can be built from a linked list).
   - **(গ) Queue** – follows FIFO (First In First Out).
   - **(ঘ) Graph** – a set of vertices and edges; it has no access-order rule.

   **Remember for the exam:**

   | Structure | Rule | Insert / delete happen at | Real-life picture |
   |---|---|---|---|
   | Stack | LIFO (Last In First Out) | the same end, the *top* | pile of plates |
   | Queue | FIFO (First In First Out) | rear (insert), front (delete) | line at a ticket counter |
   | Deque | both | both ends | a line where people can join or leave at either end |
   | Priority queue | highest priority first | removal by priority | hospital emergency room |

   - Stack overflow = push on a full stack; underflow = pop on an empty stack.

   </details>

24. **A stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Last in First Out  
   (খ) First in Last Out  
   (গ) Last In Last Out  
   (ঘ) First in Frist Out

   answer: ক — Last in First Out  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Last in First Out.** The last item pushed onto a stack is the first item popped, so a stack is called LIFO.

   A *stack* is a linear data structure where insertion (**push**) and deletion (**pop**) both happen at one end, the **top**. Because of this, the newest element always leaves first.

   **Why the other options are wrong:**
   - **(খ) First in Last Out** – this is the same behaviour seen from the other side (FILO), but the standard and expected name is LIFO.
   - **(গ) Last In Last Out** – not the rule of any standard data structure.
   - **(ঘ) First in First Out** – FIFO describes a **queue**.

   **Remember for the exam:**
   - Stack: LIFO / FILO. Queue: FIFO / LILO.
   - Push, pop and peek all run in O(1) time.
   - Common stack uses: recursion, undo, back button, bracket matching, expression conversion.

   </details>

25. **A Stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) Last In First Out  
   (b) First In Last Out  
   (c) Last In Last Out  
   (d) First In First Out

   answer: a — Last In First Out  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Last In First Out.** A stack adds and removes items at the same end (the top), so the last item pushed is the first one popped – LIFO.

   A *stack* works like a stack of plates in a cafeteria: a new plate is put on top, and the plate taken is also from the top. In data-structure terms, putting an item on top is **push** and taking it off is **pop**. Since both work on the top, the newest item always leaves first.

   **Why the other options are wrong:**
   - **(b) First In Last Out** – describes the same behaviour (FILO), but LIFO is the standard name, so (a) is the best answer.
   - **(c) Last In Last Out** – no standard structure works this way.
   - **(d) First In First Out** – FIFO is the rule of a **queue**.

   **Remember for the exam:**
   - Stack = LIFO; Queue = FIFO; Priority queue = highest priority out first; Deque = both ends.
   - `peek`/`top` reads the top item without removing it.
   - A stack can be built with an array (fixed size) or a linked list (grows as needed).

   </details>

26. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Stack  
   (b) Linked list  
   (c) Queue  
   (d) Graph

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Stack.** A stack is Last In First Out (LIFO): the item pushed last is the first one popped.

   A *stack* allows insertion (**push**) and deletion (**pop**) only at its **top**. So the most recent item is always the next to leave. A simple real-life example is the undo button: the last change you made is the first one undone.

   **Why the other options are wrong:**
   - **(b) Linked list** – you can insert or delete at any position; it has no LIFO rule.
   - **(c) Queue** – the opposite rule, FIFO (First In First Out).
   - **(d) Graph** – vertices connected by edges; there is no LIFO or FIFO order.

   **Remember for the exam:**

   | Structure | Rule | Insert / delete happen at | Real-life picture |
   |---|---|---|---|
   | Stack | LIFO (Last In First Out) | the same end, the *top* | pile of plates |
   | Queue | FIFO (First In First Out) | rear (insert), front (delete) | line at a ticket counter |
   | Deque | both | both ends | a line where people can join or leave at either end |
   | Priority queue | highest priority first | removal by priority | hospital emergency room |

   - DFS uses a stack; BFS uses a queue.

   </details>

27. **An example of a hierarchical data structure is ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) Array  
   (খ) Link list  
   (গ) Tree  
   (ঘ) Ring

   answer: গ — Tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Tree.** A tree stores data as parent–child links, which is a hierarchical relationship.

   A *hierarchical* data structure arranges data in levels, like a family tree or a company's chain of command. A *tree* has one top node called the **root**. Every other node has exactly one **parent** and may have several **children**. Nodes with no children are called **leaves**. A computer's folder system is a good example: a folder contains sub-folders, which contain more sub-folders and files.

   **Why the other options are wrong:**
   - **(ক) Array** – a linear structure; elements sit one after another in a single row.
   - **(খ) Link list** – also linear; each node points only to the next node.
   - **(ঘ) Ring** – a ring (circular list or ring network) is a closed loop, not a hierarchy.

   **Remember for the exam:**

   | Linear | Non-linear |
   |---|---|
   | Array, linked list, stack, queue | Tree, graph |
   | one element after another | one element can link to many |

   - A tree with n nodes has exactly **n − 1 edges**.
   - Hierarchical database model and XML/HTML DOM are tree-shaped.
   - A tree is a connected graph with no cycles.

   </details>

28. **What is postfix expression of the string, a+(b-c)*d?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) abc-d*+  
   b) abcd - *+  
   c) ad* bc -  
   d) abc – d+*

   answer: a — abc-d*+  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) abc-d*+.** Convert the bracket first, then the multiplication, then the addition.

   In *postfix* notation (Reverse Polish notation) each operator is written **after** its operands, so `x + y` becomes `x y +`. Follow normal precedence: brackets first, then `*`, then `+`.

   - Step 1: `(b − c)` → `b c −`
   - Step 2: `(b − c) * d` → `b c − d *`
   - Step 3: `a + (…)` → `a b c − d * +`

   Check by evaluating with a stack (left to right): push a, b, c; `−` makes (b − c); push d; `*` makes (b − c)·d; `+` makes a + (b − c)·d. That is the original expression.

   **Why the other options are wrong:**
   - **b) abcd − *+** – means a + b·(c − d); the `−` is applied to c and d instead of b and c.
   - **c) ad* bc −** – leaves two values on the stack (a·d and b − c) with no operator to join them, so it is not even a complete expression.
   - **d) abc – d+*** – means a·((b − c) + d); it adds before multiplying, which breaks precedence.

   **Remember for the exam:**

   | Infix | Postfix | Prefix |
   |---|---|---|
   | a + (b − c) * d | a b c − d * + | + a * − b c d |
   | (a + b) * c | a b + c * | * + a b c |
   | a + b * c | a b c * + | + a * b c |

   - Infix → postfix uses an **operator stack**.
   - Operand order never changes between infix, prefix and postfix – only the operators move.

   </details>

29. **Which of the following data structures can be used both as Stack and Queue?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   a. Vector  
   b. Hash Table  
   c. Deque  
   d. Binary Search Tree

   answer: c — Deque  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Deque.** A deque allows insertion and deletion at both ends, so it can behave like a stack or like a queue.

   A *deque* (double-ended queue) supports four basic operations in O(1) time: insert at front, insert at rear, delete at front and delete at rear.

   - **Used as a stack:** insert and delete at the **same** end (for example, insert rear + delete rear) → LIFO.
   - **Used as a queue:** insert at one end and delete at the **other** (insert rear + delete front) → FIFO.

   This is why many libraries build their stack and queue on top of a deque – for example, C++ `std::stack` and `std::queue` use `std::deque` by default, and Python's `collections.deque` is often used as both.

   **Why the other options are wrong:**
   - **a. Vector** – a dynamic array; adding/removing at the back is fast (stack-like), but removing from the front costs O(n), so it is a poor queue.
   - **b. Hash Table** – stores key–value pairs with no order, so neither LIFO nor FIFO.
   - **d. Binary Search Tree** – keeps items in sorted order, not in insertion order.

   **Remember for the exam:**
   - **Input-restricted deque:** insertion at one end only.
   - **Output-restricted deque:** deletion at one end only.
   - Deque uses: sliding-window maximum, palindrome check, work-stealing schedulers.
   - Deque can be built with a doubly linked list or a circular array.

   </details>

30. **In a shop, customers are provided the service as a first come first serve policy. But some special customers can be served at any time based on their importance. Which data structure most fits this scenario?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. Stack  
   b. Queue  
   c. Priority Queue  
   d. Dequeue

   answer: c — Priority Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Priority Queue.** A priority queue serves elements by priority, and among equal priorities it can keep arrival (first come, first served) order.

   A *priority queue* is a queue where each element carries a **priority**. The element with the highest priority is removed first, no matter when it arrived. In this shop, ordinary customers all have the same normal priority, so they are served in arrival order. A special customer gets a higher priority and is served next, even if others came earlier. That is exactly a priority queue's behaviour.

   A priority queue is usually built with a **binary heap**: insertion and removal of the top element take O(log n) time, and reading the top element takes O(1).

   **Why the other options are wrong:**
   - **a. Stack** – LIFO; the last customer would be served first, which is unfair and not the stated rule.
   - **b. Queue** – strict FIFO; it cannot let a special customer jump ahead.
   - **d. Dequeue (deque)** – allows insertion/removal at both ends, but it has no notion of importance; it cannot place a customer by priority.

   **Remember for the exam:**
   - Max-priority queue → max-heap; min-priority queue → min-heap.
   - Uses: CPU scheduling by priority, Dijkstra's shortest path, Prim's MST, Huffman coding, hospital emergency rooms.
   - Minimum number of queues to implement a priority queue: **2** (one for data, one for priorities).

   </details>

31. **Suppose you are implementing a Queue of size N using a non-circular linked list having a front and a rear pointer as shown in the figure. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. Which one of the following is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively on this data structure?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 175 (ET: N/A)]*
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

   answer: b — \theta(1), \theta(n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) θ(1), θ(n).** Inserting at the head takes constant time, but deleting the tail of a singly linked list needs a walk to the second-last node, which takes θ(n). This is GATE CSE 2018, and the official key is (b).

   Here the list is *singly linked* and *non-circular*: each node points only to the **next** node, and the last node points to NULL. We keep two pointers, `head` and `tail`.

   - **Enqueue at the head:** create a node, set its `next` to the current `head`, and move `head` to it. Only a few pointer changes, so **θ(1)**.
   - **Dequeue at the tail:** we can read the tail node at once, but to remove it we must set the **second-last** node's `next` to NULL and move `tail` there. A singly linked list has no backward link, so we must walk from `head` to reach the second-last node. That walk visits about n nodes, so **θ(n)**.

   ![Standard queue as a linked list: front pointer at the first node where dequeue happens, rear pointer at the last node where enqueue happens](images/data-structure-queue-linked-list-front-rear.webp)
   *Figure: The usual design – enqueue at the rear, dequeue at the front – makes both operations O(1). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a) θ(1), θ(1)** – possible only with the usual design shown above, or with a doubly linked list; not with the design given in the question.
   - **c) θ(n), θ(1)** – the costs are swapped; inserting at the head is cheap.
   - **d) θ(n), θ(n)** – enqueue does not need any traversal.

   **Remember for the exam:**

   | Singly linked list with head + tail | Time |
   |---|---|
   | Insert at head | O(1) |
   | Insert at tail | O(1) |
   | Delete at head | O(1) |
   | Delete at tail | O(n) |

   - So a queue should **insert at the tail and delete at the head** to make both O(1).
   - With a doubly linked list, deleting the tail is also O(1).

   </details>

32. **What will be the state of a queue after executing the following operation?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   push(1), push(2), pop(), push(4), push(5), pop()  
   a) 2, 5  
   b) 2, 4  
   c) 4, 5  
   d) 1, 4

   answer: c — 4, 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 4, 5.** A queue is FIFO (First In, First Out), so every `pop()` (dequeue) removes the element that came in **first**, not the last one.

   A **queue** is a linear data structure with two ends. New items join at the **rear**; items leave from the **front**, like people in a ticket line. Here `push` means enqueue and `pop` means dequeue.

   Trace (front on the left):

   | Operation | Queue after it | Removed |
   |---|---|---|
   | push(1) | 1 | |
   | push(2) | 1, 2 | |
   | pop() | 2 | 1 |
   | push(4) | 2, 4 | |
   | push(5) | 2, 4, 5 | |
   | pop() | 4, 5 | 2 |

   So the queue finally holds **4, 5**.

   ![Stack with push and pop at the same top end (LIFO) compared with a queue that enqueues at the rear and dequeues at the front (FIFO)](images/data-structure-stack-vs-queue.webp)
   *Figure: Stack vs queue. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a) 2, 5** — mixes the orders; 2 is removed by the second pop.
   - **b) 2, 4** — this would need 5 to be removed, which only happens if the last item leaves first.
   - **d) 1, 4** — this is the answer for a **stack** (LIFO), where each pop removes the newest item.

   **Remember for the exam:**

   | Feature | Stack | Queue |
   |---|---|---|
   | Order | LIFO (Last In, First Out) | FIFO (First In, First Out) |
   | Insert | `push` at the **top** | `enqueue` at the **rear** |
   | Delete | `pop` from the **top** | `dequeue` from the **front** |
   | Ends used | one end | two ends |
   | Used in | recursion, undo, postfix evaluation, DFS | BFS, CPU scheduling, printer jobs |

   - Same operations on a stack give **1, 4**; on a queue they give **4, 5**. Exams ask both versions.

   </details>

33. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) \theta(n)  
   b) \theta(n \log n)  
   c) \theta(1)  
   d) \theta(n^2)

   answer: d — \theta(n^2)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) θ(n²).** To keep the list sorted, each new element must be placed in its right position, and finding that position in a linked list can mean walking past every node already there.

   A **linked list** has no random access: to reach the k-th node you must start at the head and follow `next` pointers one by one. So inserting one element into a sorted list of size k costs up to **k** steps (the actual pointer change is θ(1); the *search* is the slow part).

   In the worst case (for example, when the elements arrive in increasing order and each must go to the end), the total work is:

   $$0 + 1 + 2 + \dots + (n-1) = \frac{n(n-1)}{2} = \theta(n^2)$$

   This is exactly how **insertion sort** behaves, which is why the answer matches insertion sort's worst case.

   **Why the other options are wrong:**
   - **a) θ(n)** — that is the cost of **one** insertion in the worst case, not n insertions.
   - **b) θ(n log n)** — would need a fast search such as binary search, which a linked list cannot do (no index access).
   - **c) θ(1)** — only inserting at the head **without** keeping order is θ(1).

   **Remember for the exam:**

   | Operation on a singly linked list | Time |
   |---|---|
   | Insert at head | O(1) |
   | Insert at tail (no tail pointer) | O(n) |
   | Search for a key | O(n) |
   | Insert one item in sorted position | O(n) |
   | Build a sorted list of n items by insertion | O(n²) |
   | Merge sort on a linked list | O(n log n) |

   - Binary search on a linked list does not help, because reaching the middle node itself takes O(n).

   </details>

34. **LIFO data structure কোনটি ?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 106], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 123], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) Queue  
   (b) Stack  
   (c) File  
   (d) কোনটি নয়

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Stack.** A stack is the LIFO (Last In, First Out) data structure: the item added last is the first one removed.

   A **stack** works like a pile of plates. You put a new plate on the **top** (`push`) and you also take a plate from the top (`pop`). So the plate you placed last comes out first. Both operations happen at the same single end, called the **top**.

   ![Pushing C on top of a stack holding A and B, then popping C back off from the top](images/data-structure-stack-push-pop-lifo.webp)
   *Figure: Push and pop both work on the top of a stack. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Queue** — a queue is FIFO (First In, First Out): the first item added leaves first.
   - **(c) File** — a file is storage on disk, not an ordering rule for insert/delete.
   - **(d) None of these** — wrong, because Stack is LIFO.

   **Remember for the exam:**
   - Stack = **LIFO** = also called **FILO** (First In, Last Out).
   - Queue = **FIFO** = also called **LILO**.
   - Other names for a stack: **pile**, **push-down list**.
   - Adding to a full stack → **overflow**; removing from an empty stack → **underflow**.
   - Stack uses: function calls and recursion, undo, expression (postfix) evaluation, balanced-parentheses check, DFS.

   </details>

35. **নিচের কোনটি valid postfix expression?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 107]*  
   (a) a\*b(c + d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

   answer: b — abc\*+de-+  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) `abc*+de-+`.** In postfix form every operator comes right after its two operands, and this string can be evaluated with a stack leaving exactly one result.

   A **postfix** expression (also called *Reverse Polish Notation*) writes the operator **after** its two operands: `a+b` becomes `ab+`. It needs no brackets. A postfix string is valid if, reading left to right, every operator finds at least two operands waiting, and exactly one value is left at the end.

   Check `abc*+de-+` with a stack:

   | Read | Action | Stack |
   |---|---|---|
   | a, b, c | push operands | a, b, c |
   | `*` | pop c, b → push (b*c) | a, (b*c) |
   | `+` | pop → push a+(b*c) | a+b*c |
   | d, e | push | a+b*c, d, e |
   | `-` | pop e, d → push (d-e) | a+b*c, (d-e) |
   | `+` | pop → push result | (a+b*c)+(d-e) |

   One value is left, so the expression is valid. Its infix form is `(a + b*c) + (d - e)`.

   **Why the other options are wrong:**
   - **(a)** has brackets and the operator placed between operands; postfix never needs brackets.
   - **(c) `+ab`** — the operator comes **first**, so this is **prefix** (Polish) notation, not postfix.
   - **(d) `a+b-c`** — operators sit between operands, so this is **infix** notation.

   **Remember for the exam:**

   | Notation | Form | Example of a+b*c |
   |---|---|---|
   | Infix | operand operator operand | `a+b*c` |
   | Prefix (Polish) | operator first | `+a*bc` |
   | Postfix (Reverse Polish) | operator last | `abc*+` |

   - Infix → postfix conversion and postfix evaluation both use a **stack**.
   - In a valid postfix string, number of operands = number of binary operators + 1 (here 5 operands, 4 operators).

   </details>

36. **নিচের কোনটি valid postfix expression?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) a\*b(c+(d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

   answer: b — abc\*+de-+  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) `abc*+de-+`.** It is the only option where every operator comes after its two operands, so a stack evaluates it cleanly to one result.

   A **postfix** expression (also called *Reverse Polish Notation*) writes the operator **after** its two operands: `a+b` becomes `ab+`. It needs no brackets. A postfix string is valid if, reading left to right, every operator finds at least two operands waiting, and exactly one value is left at the end.

   Check `abc*+de-+` with a stack:

   | Read | Action | Stack |
   |---|---|---|
   | a, b, c | push operands | a, b, c |
   | `*` | pop c, b → push (b*c) | a, (b*c) |
   | `+` | pop → push a+(b*c) | a+b*c |
   | d, e | push | a+b*c, d, e |
   | `-` | pop e, d → push (d-e) | a+b*c, (d-e) |
   | `+` | pop → push result | (a+b*c)+(d-e) |

   One value is left, so the expression is valid. Its infix form is `(a + b*c) + (d - e)`.

   **Why the other options are wrong:**
   - **(a) `a*b(c+(d)`** has brackets (and an unbalanced one) and the operator placed between operands; postfix never needs brackets.
   - **(c) `+ab`** — the operator comes **first**, so this is **prefix** (Polish) notation, not postfix.
   - **(d) `a+b-c`** — operators sit between operands, so this is **infix** notation.

   **Remember for the exam:**

   | Notation | Form | Example of a+b*c |
   |---|---|---|
   | Infix | operand operator operand | `a+b*c` |
   | Prefix (Polish) | operator first | `+a*bc` |
   | Postfix (Reverse Polish) | operator last | `abc*+` |

   - Infix → postfix conversion and postfix evaluation both use a **stack**.
   - In a valid postfix string, number of operands = number of binary operators + 1 (here 5 operands, 4 operators).

   </details>

37. **Which one is the characteristics of Stack ADT?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*  
   a) Sequential Index  
   b) Last-In-First Out  
   c) First-In-First Out  
   d) Key indexing

   answer: b — Last-In-First Out  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Last-In-First Out.** The defining property of the Stack ADT is LIFO: the element pushed most recently is the first one popped.

   An **ADT** (Abstract Data Type) describes *what* a data type does — its operations and rules — without saying *how* it is built in memory. The **Stack ADT** is defined by these operations:
   - `push(x)` — put x on the top.
   - `pop()` — remove and return the top element.
   - `peek()` / `top()` — look at the top element without removing it.
   - `isEmpty()` / `isFull()` — check the state.

   Because both insert and delete work only at the top, the last element in is always the first element out. A stack can be built with an array (fixed size) or a linked list (dynamic size); the ADT stays the same.

   **Why the other options are wrong:**
   - **a) Sequential Index** — this describes indexed file organisation, not a stack.
   - **c) First-In-First Out** — this is the rule of a **queue**.
   - **d) Key indexing** — this describes hashing or direct-address tables, where a key gives the position.

   **Remember for the exam:**

   | ADT | Rule | Main operations |
   |---|---|---|
   | Stack | LIFO | push, pop, peek |
   | Queue | FIFO | enqueue, dequeue, front |
   | Deque | insert/delete at both ends | addFront, addRear, removeFront, removeRear |
   | Priority Queue | highest priority out first | insert, extractMax/Min |

   - push, pop and peek all take **O(1)** time.

   </details>

38. **A queue of size N is implemented using a non-circular singly linked list with a front and a rear pointer. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. What is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1003]*  
   (a) O(1), O(1)  
   (b) O(1), O(n)  
   (c) O(n), O(1)  
   (d) O(n), O(n)

   answer: b — O(1), O(n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) O(1), O(n).** Inserting at the front of a singly linked list only changes a couple of pointers, but deleting the last node needs the node *before* it, and the only way to find that node is to walk from the head.

   This is GATE CSE 2018's question, and the official key is (b).

   **Enqueue — insert at the front: θ(1).**

   ```c
   newNode->next = head;
   head = newNode;
   ```

   No loop, so the time does not depend on N.

   **Dequeue — delete at the rear: θ(n).** We do have a `rear` pointer, so we can reach the last node at once. But to delete it we must set the **second-last** node's `next` to NULL and move `rear` back to it. In a **singly** linked list each node points only forward, so we cannot step back from `rear`. We must start from the head:

   ```c
   temp = head;
   while (temp->next != rear)
       temp = temp->next;
   temp->next = NULL;
   free(rear);
   rear = temp;
   ```

   This loop visits about N nodes on every dequeue.

   **Why the other options are wrong:**
   - **(a) O(1), O(1)** — possible only if we enqueue at the rear and dequeue at the front (the normal design), or use a doubly linked list. Not with this design.
   - **(c) O(n), O(1)** — reverses the two costs; front insertion is the cheap one here.
   - **(d) O(n), O(n)** — front insertion never needs a traversal.

   **Remember for the exam:**

   | Design (singly linked list with front and rear pointers) | Enqueue | Dequeue |
   |---|---|---|
   | Enqueue at rear, dequeue at front (standard) | O(1) | O(1) |
   | Enqueue at front, dequeue at rear (this question) | O(1) | O(n) |
   | Doubly linked list, either way | O(1) | O(1) |

   - In a singly linked list, deleting the **last** node is O(n) even with a tail pointer; deleting the **first** node is O(1).

   </details>

39. **What will be the state of the stack after executing the following operations?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*
   push(1), push(2), pop(), push(4), push(5), pop()

   (a) 2, 5  
   (b) 2, 4  
   (c) 4, 5  
   (d) 1, 4

   answer: d — 1, 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 1, 4.** A stack is LIFO, so each `pop()` removes the element pushed most recently.

   Trace the stack (bottom → top):

   | Operation | Stack after it | Popped |
   |---|---|---|
   | push(1) | 1 | |
   | push(2) | 1, 2 | |
   | pop() | 1 | 2 |
   | push(4) | 1, 4 | |
   | push(5) | 1, 4, 5 | |
   | pop() | 1, 4 | 5 |

   So the stack finally holds **1, 4** (1 at the bottom, 4 on top).

   **Why the other options are wrong:**
   - **(a) 2, 5** — these are exactly the two elements that were popped, not the ones left.
   - **(b) 2, 4** — 2 was removed by the first pop.
   - **(c) 4, 5** — this is the result for a **queue** (FIFO), where each pop removes the oldest item.

   **Remember for the exam:**
   - Same operation list → stack leaves **1, 4**, queue leaves **4, 5**. Read the question carefully to see which one is asked.
   - For a stack, the **pop sequence** here is 2, 5.
   - To trace quickly, write the stack as a row and always add/remove at the right end.
   - Pop on an empty stack = **underflow**; push on a full stack = **overflow**.

   </details>

40. **The term push and pop are related to the-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) array  
   B) stacks  
   C) lists  
   D) All of these

   answer: B — stacks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) stacks.** Push and pop are the names of the insert and delete operations of a stack.

   A **stack** is a linear data structure where insertion and deletion happen at only one end, called the **top**.
   - **push** — add an element on the top.
   - **pop** — remove the element from the top.

   Because both happen at the top, the stack is LIFO (Last In, First Out).

   ![Pushing C on top of a stack holding A and B, then popping C back off from the top](images/data-structure-stack-push-pop-lifo.webp)
   *Figure: Push and pop both work on the top of a stack. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **A) array** — an array uses index access (`a[i] = x`), insert and delete at any position; it has no push/pop rule. An array can *implement* a stack, but the terms belong to the stack.
   - **C) lists** — a linked list uses insert/delete at head, tail or any position.
   - **D) All of these** — wrong because only the stack defines push and pop as its basic operations.

   **Remember for the exam:**

   | Structure | Insert | Delete |
   |---|---|---|
   | Stack | push | pop |
   | Queue | enqueue | dequeue |
   | Deque | push_front / push_back | pop_front / pop_back |

   - `peek()` or `top()` reads the top element without removing it.

   </details>

41. **Pushing an element into stack already having five elements and stack size of 5. Result in** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 124]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

   answer: a — Overflow  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Overflow.** Adding an element to a stack that is already full (5 of 5) is called stack overflow.

   **Stack overflow** is the error that happens when we try to `push` onto a stack that is already full. Here the stack's maximum size is 5 and it already holds 5 elements, so there is no free slot for the 6th one.

   In an array-based stack this is checked with `top == MAX - 1` (0-based index). If true, push must report overflow instead of writing past the array.

   **Why the other options are wrong:**
   - **(b) Crash** — not a data-structure term; a well-written stack reports overflow instead of crashing.
   - **(c) Underflow** — happens on `pop` from an **empty** stack, the opposite case.
   - **(d) User flow** — not a real term.

   **Remember for the exam:**

   | Condition | Name | Check (array stack, size MAX) |
   |---|---|---|
   | push on a full stack | **Overflow** | `top == MAX - 1` |
   | pop on an empty stack | **Underflow** | `top == -1` |

   - A queue has the same two errors: enqueue on a full queue = overflow, dequeue on an empty queue = underflow.
   - In a program, very deep or endless recursion fills the call stack and gives a **stack overflow** error.

   </details>

42. **Pushing an element into stack already having five elements and stack size of 5 then stack becomes-** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022], [nipu bhai mcq 729]*  
   A) Overflow  
   B) Crash  
   C) Underflow  
   D) User flow

   answer: A — Overflow  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Overflow.** The stack already holds its maximum of 5 elements, so pushing one more causes a stack overflow.

   **Stack overflow** is the error that happens when we try to `push` onto a stack that is already full. Here the stack's maximum size is 5 and it already holds 5 elements, so there is no free slot for the 6th one.

   In an array-based stack this is checked with `top == MAX - 1` (0-based index). If true, push must report overflow instead of writing past the array.

   **Why the other options are wrong:**
   - **B) Crash** — not a data-structure term for this condition.
   - **C) Underflow** — happens when we `pop` from an **empty** stack.
   - **D) User flow** — not a real term.

   **Remember for the exam:**

   | Condition | Name | Check (array stack, size MAX) |
   |---|---|---|
   | push on a full stack | **Overflow** | `top == MAX - 1` |
   | pop on an empty stack | **Underflow** | `top == -1` |

   - A queue has the same two errors: enqueue on a full queue = overflow, dequeue on an empty queue = underflow.
   - In a program, very deep or endless recursion fills the call stack and gives a **stack overflow** error.

   </details>

43. **The term push and pop related to** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 124], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   (a) Array  
   (b) list  
   (c) stack  
   (d) all of this

   answer: c — stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) stack.** Push (add on top) and pop (remove from top) are the two basic operations of a stack.

   A **stack** is a linear data structure where insertion and deletion happen at only one end, called the **top**.
   - **push** — add an element on the top.
   - **pop** — remove the element from the top.

   Because both happen at the top, the stack is LIFO (Last In, First Out).

   **Why the other options are wrong:**
   - **(a) Array** — accessed by index; insertion and deletion can be at any position.
   - **(b) list** — a linked list inserts and deletes at head, tail or any node.
   - **(d) all of this** — wrong, because push/pop are the stack's own operations. An array or list can be *used to build* a stack, but the terms belong to the stack.

   **Remember for the exam:**
   - Stack: push / pop / peek, LIFO.
   - Queue: enqueue / dequeue, FIFO.
   - All three stack operations take **O(1)** time.
   - Push on full → overflow; pop on empty → underflow.

   </details>

44. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank (IT/ICT) 2018 nipu bhai mcq 124], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Array  
   (b) Stack  
   (c) Queue  
   (d) Tree

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Stack.** Every method call, including each recursive call, is stored as a frame on the **call stack**, and returns happen in LIFO order.

   When a method is called, Java (the JVM) creates a **stack frame** — a block holding the method's parameters, local variables and the return address (where to continue after the call). The frame is **pushed** onto the call stack. When the method returns, its frame is **popped**.

   In recursion, `f(3)` calls `f(2)`, which calls `f(1)`. The frames pile up as f(3), f(2), f(1). The last call, `f(1)`, finishes first, then `f(2)`, then `f(3)` — exactly LIFO. If the recursion never stops, the stack fills up and Java throws `StackOverflowError`.

   ![Applications of stacks: function calls, recursion, undo/redo, syntax parsing and memory management](images/data-structure-applications-of-stack.webp)
   *Figure: Common applications of a stack. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Array** — fixed size and no built-in last-in-first-out rule for calls.
   - **(c) Queue** — FIFO would finish the *first* call first, but the first call is waiting for the later ones to return.
   - **(d) Tree** — a recursion *tree* is a drawing used to analyse calls; it is not the structure that manages them at run time.

   **Remember for the exam:**
   - Recursion and function calls → **stack** (call stack).
   - Java: method frames and local variables live on the **stack**; objects live on the **heap**.
   - Endless recursion → `StackOverflowError` in Java.
   - Any recursive algorithm can be rewritten as a loop with an explicit stack.
   - The extra space used by recursion = O(maximum recursion depth).

   </details>

45. **Which of the following name does not related to stacks?** *[ICB Assistant Programmer 2017, HBFC & KB Assistant Programmer 2018 nipu bhai mcq 124], [ICB Assistant Programmer 2017 nipu bhai mcq 1032]*  
   (a) FIFO List  
   (b) LIFO List  
   (c) Piles  
   (d) Push Down List

   answer: a — FIFO List  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) FIFO List.** FIFO (First In, First Out) is the rule of a **queue**; a stack follows the opposite rule, LIFO.

   A **stack** is an ordered list where both insertion (`push`) and deletion (`pop`) happen at one end only, the **top**. Because of this it has several names, all of which appear in textbooks and exams:
   - **LIFO list** — Last In, First Out.
   - **FILO list** — First In, Last Out (same meaning).
   - **Pile** — like a pile of books or plates.
   - **Push-down list** — items are "pushed down" as new ones go on top.

   **Why the other options are wrong (they are real names of a stack):**
   - **(b) LIFO List** — the main rule of a stack.
   - **(c) Piles** — an older name for a stack.
   - **(d) Push Down List** — another standard name for a stack.

   **Remember for the exam:**

   | Other name | Structure |
   |---|---|
   | LIFO, FILO, pile, push-down list | Stack |
   | FIFO, LILO, waiting line | Queue |
   | Double-ended queue | Deque |

   - A machine that has a stack added to a finite automaton is a **pushdown automaton (PDA)** — the name comes from the push-down list.

   </details>

46. **Which data structure allow deleting data elements front and inserting at rear from both end?** *[ICB Assistant Programmer 2017 nipu bhai mcq 123]*  
   (a) Stack  
   (b) Queue  
   (c) Dequeue  
   (d) Binary search tree

   answer: c — Dequeue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Dequeue.** The question asks for insertion and deletion "from both end", and the structure that allows insert and delete at **both** ends is the deque (double-ended queue).

   A **deque** (pronounced "deck", sometimes written *dequeue*) is a generalised queue. It supports four operations: insert at front, insert at rear, delete from front and delete from rear. So it can act as a stack (use one end only) or as a queue (insert at rear, delete at front).

   ![Deque where elements can be added and removed at both the front and the rear](images/data-structure-deque.webp)
   *Figure: A deque allows insert and delete at both ends. Source: GeeksforGeeks.*

   Note: without the words "from both end", the question "deleting from the front and inserting at the rear" describes a plain **queue**. The words "both end" here point to the deque.

   **Why the other options are wrong:**
   - **(a) Stack** — insert and delete happen only at one end (top).
   - **(b) Queue** — insert only at the rear, delete only at the front; it does not allow both operations at both ends.
   - **(d) Binary search tree** — a non-linear structure; it has no front or rear.

   **Remember for the exam:**

   | Deque type | Insert | Delete |
   |---|---|---|
   | Input-restricted deque | one end only | both ends |
   | Output-restricted deque | both ends | one end only |

   - A deque can implement both a stack and a queue.
   - All four deque operations take O(1) time with a doubly linked list or a circular array.

   </details>

47. **The data structure required to evaluate a postfix expression is?** *[ICB Assistant Programmer 2017 nipu bhai mcq 124]*  
   (a) Stack  
   (b) Queue  
   (c) Array  
   (d) Tree

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Stack.** Postfix evaluation pushes operands on a stack and, at each operator, pops the two most recent operands — a LIFO job.

   To evaluate a postfix expression, scan it from left to right:
   - If the symbol is an **operand** (a number), push it on the stack.
   - If it is an **operator**, pop the top two values, apply the operator (second-popped *op* first-popped), and push the result.
   - At the end, the single value left on the stack is the answer.

   Example: `2 3 1 * + 9 -`

   | Read | Stack (bottom → top) |
   |---|---|
   | 2, 3, 1 | 2, 3, 1 |
   | `*` | 2, 3 (3*1=3) |
   | `+` | 5 (2+3) |
   | 9 | 5, 9 |
   | `-` | -4 (5-9) |

   Result = **-4**. The operator always works on the most recent operands, which is why a LIFO structure is needed.

   **Why the other options are wrong:**
   - **(b) Queue** — FIFO would give the *oldest* operands to the operator, which is wrong.
   - **(c) Array** — an array alone has no LIFO rule (a stack may be built on one, but the required structure is the stack).
   - **(d) Tree** — an *expression tree* can represent the expression, but evaluating a postfix string uses a stack.

   **Remember for the exam:**
   - Postfix evaluation → **stack of operands**.
   - Infix → postfix conversion → **stack of operators**.
   - Both run in **O(n)** time for an expression of length n.
   - Prefix evaluation also uses a stack, but scans from **right to left**.
   - Postfix needs no brackets and no precedence rules while evaluating.

   </details>

48. **The data structure required to evaluate a postfix expression is** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) Queue  
   (b) Stack  
   (c) Array  
   (d) linked-list

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Stack.** Operands are pushed onto a stack, and each operator pops the two most recent operands and pushes the result back.

   To evaluate a postfix expression, scan it from left to right:
   - If the symbol is an **operand** (a number), push it on the stack.
   - If it is an **operator**, pop the top two values, apply the operator (second-popped *op* first-popped), and push the result.
   - At the end, the single value left on the stack is the answer.

   Example: `2 3 1 * + 9 -`

   | Read | Stack (bottom → top) |
   |---|---|
   | 2, 3, 1 | 2, 3, 1 |
   | `*` | 2, 3 (3*1=3) |
   | `+` | 5 (2+3) |
   | 9 | 5, 9 |
   | `-` | -4 (5-9) |

   Result = **-4**. The operator always works on the most recent operands, which is why a LIFO structure is needed.

   **Why the other options are wrong:**
   - **(a) Queue** — FIFO hands the operator the *oldest* values, which gives wrong results.
   - **(c) Array** — just storage; it has no LIFO rule by itself.
   - **(d) linked-list** — can be used to build a stack, but the structure the algorithm needs is the stack.

   **Remember for the exam:**
   - Postfix evaluation → **stack of operands**.
   - Infix → postfix conversion → **stack of operators**.
   - Both run in **O(n)** time for an expression of length n.
   - Prefix evaluation also uses a stack, but scans from **right to left**.
   - Postfix needs no brackets and no precedence rules while evaluating.

   </details>

49. **Which data structure allows deleting data elements from the front and inserting at the rear?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Stacks  
   (b) Queues  
   (c) Dequeue  
   (d) Binary search tree

   answer: b — Queues  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Queues.** A queue adds new elements at the **rear** and removes elements from the **front**, so it is FIFO (First In, First Out).

   A **queue** works like a line at a bank counter: the person who came first is served first. Its two main operations are:
   - **enqueue** — insert at the rear.
   - **dequeue** — delete from the front.

   ![Stack with push and pop at the same top end (LIFO) compared with a queue that enqueues at the rear and dequeues at the front (FIFO)](images/data-structure-stack-vs-queue.webp)
   *Figure: Stack vs queue. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Stacks** — insert and delete happen at the same end (top).
   - **(c) Dequeue** — a deque (double-ended queue) allows insert *and* delete at **both** ends. It can do front-delete and rear-insert, but it is not the structure defined by that rule; the standard answer is the queue.
   - **(d) Binary search tree** — non-linear; it has no front or rear.

   **Remember for the exam:**

   | Structure | Insert at | Delete from | Rule |
   |---|---|---|---|
   | Stack | top | top | LIFO |
   | Queue | rear | front | FIFO |
   | Deque | front or rear | front or rear | both |
   | Priority queue | anywhere (by priority) | highest priority | priority |

   - A **circular queue** reuses empty slots at the start of the array, fixing the wasted space of a simple array queue.
   - BFS, CPU scheduling (Round Robin) and printer spooling use queues.

   </details>

50. **Find the correct arranged data after stack operation push (1), push (2), pop, push (1), push (2), pop, pop, pop, push (2), pop.** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
   A) 2 2 1 1 2  
   B) 2 2 1 2 1  
   C) 2 2 2 2 1  
   D) 2 2 2 1 2

   answer: A — 2 2 1 1 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 2 2 1 1 2.** The "arranged data" is the order in which values come out of the stack; each pop returns the current top (LIFO).

   | Operation | Stack (bottom → top) | Popped value |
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

   Reading the popped values in order gives **2, 2, 1, 1, 2**.

   **Why the other options are wrong:**
   - **B) 2 2 1 2 1** — the fourth pop removes the bottom 1, not 2, because the stack then holds only that 1.
   - **C) 2 2 2 2 1** — only two 2s are popped before the stack empties.
   - **D) 2 2 2 1 2** — the third pop removes 1, not 2.

   **Remember for the exam:**
   - Write the stack as a row and add/remove only at the right end.
   - Count check: number of pops must not exceed the number of pushes at any point, or underflow happens.
   - If the last `pop` is missing (as in another version of this question), the sequence is **2 2 1 1**.
   - For a queue, the same operations would pop 1, 2, 1, 2, 2 (oldest first).

   </details>

51. **Stack operations are** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 124]*  
   (a) delete, insertion  
   (b) insertion, delete  
   (c) push, pop  
   (d) pop, raer

   answer: c — push, pop  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) push, pop.** The two basic stack operations are **push** (insert on top) and **pop** (remove from top).

   Options (a) and (b) describe insertion and deletion in general, but every data structure has those. The special names that belong to the stack are push and pop, so (c) is the best answer.

   **Why the other options are wrong:**
   - **(a) delete, insertion** and **(b) insertion, delete** — generic words, not the stack's named operations.
   - **(d) pop, raer** — "rear" is a pointer of a **queue**, not a stack operation.

   **Remember for the exam:**
   - Stack: `push`, `pop`, `peek/top`, `isEmpty`, `isFull` — all O(1).
   - Queue: `enqueue` at rear, `dequeue` at front.
   - Push on full → overflow; pop on empty → underflow.

   </details>

52. **Which is correct for stack?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   A) FIFO  
   B) LIFO  
   C) Both A, B  
   D) None

   answer: B — LIFO  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) LIFO.** A stack is Last In, First Out: the element added most recently is removed first.

   In a stack, both push and pop work on the same end (the top). So elements leave in the **reverse** of the order in which they came in. Push 1, 2, 3 and then pop three times → you get 3, 2, 1.

   **Why the other options are wrong:**
   - **A) FIFO** — First In, First Out is the rule of a **queue**.
   - **C) Both A, B** — a structure cannot follow both orders at once (a deque can *behave* like either, but a stack cannot).
   - **D) None** — wrong, because LIFO is correct.

   **Remember for the exam:**
   - Stack = LIFO = FILO; Queue = FIFO = LILO.
   - Reversing a string or list is a classic stack use.
   - Other stack uses: recursion (call stack), undo, browser back button, postfix evaluation, parentheses matching, DFS.

   </details>

53. **Find the correct arranged data after stack operation?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 124], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   push(1) , push(2) , pop, push(1) , push(2) , pop, pop, pop, push(2)

   (a) 2 2 1 1  
   (b) 2 2 1 2 1  
   (c) 2 2 2 2 1  
   (d) 2 2 2 1 2

   answer: a — 2 2 1 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 2 2 1 1.** Here the operation list ends with `push(2)` and has **no** final pop, so only four values come out of the stack: 2, 2, 1, 1.

   Each pop returns the current top (LIFO):

   | Operation | Stack (bottom → top) | Popped value |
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

   Popped values in order: **2, 2, 1, 1**. The last `push(2)` leaves 2 sitting in the stack; it is not popped.

   **Why the other options are wrong:**
   - **(b) 2 2 1 2 1** and **(d) 2 2 2 1 2** — they have five values, but only four pops happen; the order is also wrong.
   - **(c) 2 2 2 2 1** — only two 2s are popped.

   **Remember for the exam:**
   - Another version of this question adds a final `pop`; then the answer is **2 2 1 1 2**. Count the pops before choosing.
   - After these operations the stack still holds **2**.
   - Pops can never outnumber pushes at any moment; that would be underflow.

   </details>

54. **Stack operations are—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   A) delete, insertion  
   B) insertion, delete  
   C) push, pop  
   D) pop, push

   answer: C — push, pop  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) push, pop.** Push inserts an element on the top of the stack and pop removes the element from the top.

   **Why the other options are wrong:**
   - **A) delete, insertion** and **B) insertion, delete** — generic words used for every data structure; they are not the stack's own operation names.
   - **D) pop, push** — names the same two operations, but in the reverse of the standard textbook order "push and pop". The meaning is the same, so this is a weak distractor, but C is the standard answer.

   **Remember for the exam:**
   - Stack: `push`, `pop`, `peek` — LIFO, each O(1).
   - Queue: `enqueue`, `dequeue` — FIFO.
   - Push on full → overflow; pop on empty → underflow.

   </details>

55. **For BFS of a graph, we should use:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) queue  
   (b) stack  
   (c) priority queue  
   (d) stack

   answer: a — queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) queue.** BFS (Breadth-First Search) visits a graph level by level, and a FIFO queue makes sure nodes found earlier (closer to the start) are processed first.

   **BFS** starts at a source vertex, visits all its neighbours, then the neighbours' neighbours, and so on. Steps:
   - Put the source in the queue and mark it visited.
   - Remove the front vertex, then add each unvisited neighbour to the rear and mark it.
   - Repeat until the queue is empty.

   Because the queue is FIFO, every vertex at distance 1 is processed before any vertex at distance 2. This is also why BFS finds the **shortest path** (fewest edges) in an unweighted graph.

   **Why the other options are wrong:**
   - **(b)/(d) stack** — a stack (LIFO) goes deep first; that gives **DFS**, not BFS. (Options b and d are printed the same.)
   - **(c) priority queue** — removes by priority, not arrival order; it is used in **Dijkstra's** and **Prim's** algorithms.

   **Remember for the exam:**

   | Algorithm | Data structure |
   |---|---|
   | BFS | Queue |
   | DFS | Stack (or recursion) |
   | Dijkstra, Prim | Priority queue (min-heap) |
   | Kruskal | Disjoint set (union-find) |
   | Topological sort | Queue (Kahn) or stack (DFS) |

   - BFS and DFS both take **O(V + E)** time with an adjacency list.

   </details>

56. **The space complexity of a recursive algorithm is mainly due to:** *[49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) Input size  
   (b) Output size  
   (c) Variables inside loops  
   (d) Function call stack

   answer: d — Function call stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Function call stack.** Every recursive call that has not finished yet keeps its own frame on the call stack, so the extra memory grows with the recursion depth.

   **Space complexity** is the total memory an algorithm needs while it runs. When a function calls itself, the computer must remember the caller's parameters, local variables and return address until the inner call returns. These are kept in a **stack frame** on the **function call stack**. If the deepest chain of calls is d calls long, about d frames sit on the stack at once, so the space is **O(d)**.

   Example: `fact(n)` calls `fact(n-1)` ... down to `fact(1)`, so n frames are alive together → **O(n)** space, even though no array is used.

   **Why the other options are wrong:**
   - **(a) Input size** — input memory is usually not counted as the extra (auxiliary) space of recursion.
   - **(b) Output size** — the output is often one number; it does not explain recursive space.
   - **(c) Variables inside loops** — that applies to iterative code; recursion's main cost is the stacked frames.

   **Remember for the exam:**

   | Recursion | Max depth | Stack space |
   |---|---|---|
   | Factorial / linear recursion | n | O(n) |
   | Binary search (recursive) | log n | O(log n) |
   | Fibonacci (naive) | n | O(n) |
   | Merge sort | log n (+ O(n) merge array) | O(n) total |

   - An iterative version with a loop usually needs only **O(1)** extra space.
   - Tail recursion can be turned into a loop by some compilers, saving stack space.

   </details>

57. **To solve a problem using recursion we should use a:** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) Linked list  
   (b) stack  
   (c) queue  
   (d) array

   answer: b — stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) stack.** Recursion is handled by a stack: each call is pushed on the call stack and popped when it returns, so the latest call finishes first (LIFO).

   Every function call needs to remember its own state — parameters, local variables and the return address. This state is stored as a **frame**:
   - A new call → **push** a frame.
   - A call returns → **pop** its frame and continue the caller.

   The deepest (last) call is always the first to finish, which is exactly the stack's LIFO rule. A recursive algorithm can also be rewritten as a loop that uses an explicit stack.

   ![Applications of stacks: function calls, recursion, undo/redo, syntax parsing and memory management](images/data-structure-applications-of-stack.webp)
   *Figure: Common applications of a stack. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Linked list** — a general storage structure with no LIFO rule of its own.
   - **(c) queue** — FIFO would finish the first call first, but the first call is waiting for the later ones.
   - **(d) array** — fixed storage with index access; no built-in LIFO behaviour.

   **Remember for the exam:**
   - Recursion / function calls / DFS / backtracking → **stack**.
   - Too deep recursion → **stack overflow**.
   - Extra space of recursion = O(maximum depth).
   - Every recursion needs a **base case**, or it never stops.

   </details>

58. **Which data structure allows insertion at one end and deletion at the other end?** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) Stack  
   (b) Tree  
   (c) Queue  
   (d) Graph

   answer: c — Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Queue.** A queue inserts at one end (the **rear**) and deletes from the other end (the **front**), which gives FIFO order.

   Think of a queue at a ticket counter: new people join at the back, and the person at the front is served and leaves. The two operations are:
   - **enqueue** — add at the rear.
   - **dequeue** — remove from the front.

   So the element that entered first is the first to leave (FIFO — First In, First Out).

   **Why the other options are wrong:**
   - **(a) Stack** — insertion and deletion happen at the **same** end (top), LIFO.
   - **(b) Tree** — a non-linear, hierarchical structure; it has no two ends.
   - **(d) Graph** — non-linear; nodes are joined by edges, with no front/rear.

   **Remember for the exam:**

   | Structure | Insert | Delete |
   |---|---|---|
   | Stack | top | same end (top) |
   | Queue | rear | other end (front) |
   | Deque | both ends | both ends |
   | Circular queue | rear (wraps around) | front (wraps around) |

   - In a circular array queue of size n, it is full when `(rear + 1) % n == front`.
   - Queue uses: BFS, CPU and printer scheduling, buffers.

   </details>

## Tree & Binary Search Tree (43)

1. **Keys 8, 3, 10, 1, 6, 14 are inserted in this order into an initially empty BST. The preorder traversal is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 770]*  
   (a) 1, 3, 6, 8, 10, 14  
   (b) 8, 3, 1, 6, 10, 14  
   (c) 1, 6, 3, 14, 10, 8  
   (d) 8, 3, 10, 1, 6, 14

   answer: b — 8, 3, 1, 6, 10, 14  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 8, 3, 1, 6, 10, 14.** Preorder visits Root → Left → Right, so for this BST it gives 8, 3, 1, 6, 10, 14.

   **Step 1: build the BST.** In a **binary search tree (BST)**, smaller keys go to the left and larger keys go to the right.
   - 8 → root.
   - 3 < 8 → left of 8.
   - 10 > 8 → right of 8.
   - 1 < 8, 1 < 3 → left of 3.
   - 6 < 8, 6 > 3 → right of 3.
   - 14 > 8, 14 > 10 → right of 10.

   ```text
           8
         /   \
        3     10
       / \      \
      1   6      14
   ```

   **Step 2: preorder (Root, Left, Right).** Visit 8, then the whole left subtree (3, 1, 6), then the right subtree (10, 14) → **8, 3, 1, 6, 10, 14**.

   ![Binary tree 1 to 7 with its inorder, preorder, postorder and level order traversal sequences](images/data-structure-tree-traversals-example.webp)
   *Figure: The four common tree traversals on one tree. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 1, 3, 6, 8, 10, 14** — this is the **inorder** traversal (sorted order).
   - **(c) 1, 6, 3, 14, 10, 8** — this is the **postorder** traversal (root last).
   - **(d) 8, 3, 10, 1, 6, 14** — this is the **level-order** (BFS) traversal, and also just the insertion order.

   **Remember for the exam:**

   | Traversal | Order | Result for this tree |
   |---|---|---|
   | Preorder | Root, Left, Right | 8 3 1 6 10 14 |
   | Inorder | Left, Root, Right | 1 3 6 8 10 14 |
   | Postorder | Left, Right, Root | 1 6 3 14 10 8 |
   | Level order | level by level | 8 3 10 1 6 14 |

   - The first key of preorder and the last key of postorder is always the root.
   - Inorder of a BST is always sorted ascending.

   </details>

2. **Which traversal of a binary search tree visits keys in ascending order?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 782]*  
   (a) Preorder  
   (b) Postorder  
   (c) Inorder  
   (d) Level order

   answer: c — Inorder  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Inorder.** Inorder traversal (Left → Root → Right) of a BST visits the keys in ascending order.

   In a **binary search tree (BST)**, every key in a node's left subtree is smaller than the node, and every key in its right subtree is larger. **Inorder** traversal visits **Left → Root → Right**. So it always prints all the smaller keys first, then the node, then all the larger keys. Applying this at every node gives the keys in **ascending (sorted) order**.

   ![Binary search tree with root 8, left subtree 3, 1, 6, 4, 7 and right subtree 10, 14, 13](images/data-structure-bst-8-3-10-example.png)
   *Figure: A binary search tree; its inorder traversal is 1, 3, 4, 6, 7, 8, 10, 13, 14. Source: Wikimedia Commons.*

   For the tree above, inorder gives 1, 3, 4, 6, 7, 8, 10, 13, 14 — sorted.

   **Why the other options are wrong:**
   - **(a) Preorder** — visits the root first, so the root (a middle value) comes before smaller keys.
   - **(b) Postorder** — visits the root last, so the order is not sorted.
   - **(d) Level order** — goes level by level from the top, so the root comes first; not sorted.

   **Remember for the exam:**

   | Traversal | Order | Special use |
   |---|---|---|
   | Inorder | Left, Root, Right | BST → sorted ascending |
   | Preorder | Root, Left, Right | copy a tree, prefix expression |
   | Postorder | Left, Right, Root | delete a tree, postfix expression |
   | Level order | level by level (queue) | BFS of a tree |

   - Reverse inorder (Right, Root, Left) gives **descending** order.
   - Every traversal takes O(n) time.
   - Inorder + preorder (or inorder + postorder) uniquely rebuild a binary tree.

   </details>

3. **Which traversal of a Binary Search Tree (BST) visits the nodes in ascending order?** *[Senior Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 802]*  
   (a) Preorder Traversal  
   (b) Preorder Inorder  
   (c) Level-order Traversal  
   (d) Inorder Traversal

   answer: d — Inorder Traversal  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Inorder Traversal.** Inorder visits Left → Root → Right, and in a BST that order is exactly ascending order of keys.

   In a **binary search tree (BST)**, every key in a node's left subtree is smaller than the node, and every key in its right subtree is larger. **Inorder** traversal visits **Left → Root → Right**. So it always prints all the smaller keys first, then the node, then all the larger keys. Applying this at every node gives the keys in **ascending (sorted) order**.

   Example: for a BST with root 8, left child 3 (children 1 and 6) and right child 10 (right child 14), inorder gives **1, 3, 6, 8, 10, 14**.

   **Why the other options are wrong:**
   - **(a) Preorder Traversal** — root first, so the root comes before the smaller keys.
   - **(b) Preorder Inorder** — a garbled option that names two traversals; it is not one valid traversal.
   - **(c) Level-order Traversal** — goes level by level from the root; not sorted.

   **Remember for the exam:**

   | Traversal | Order | Special use |
   |---|---|---|
   | Inorder | Left, Root, Right | BST → sorted ascending |
   | Preorder | Root, Left, Right | copy a tree, prefix expression |
   | Postorder | Left, Right, Root | delete a tree, postfix expression |
   | Level order | level by level (queue) | BFS of a tree |

   - Reverse inorder (Right, Root, Left) gives **descending** order.
   - Every traversal takes O(n) time.
   - Inorder + preorder (or inorder + postorder) uniquely rebuild a binary tree.

   </details>

4. **Which traversal method is used to visit nodes in a tree?** *[Senior Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Deque  
   (b) BFS  
   (c) Queue  
   (d) Stack

   answer: b — BFS  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) BFS.** BFS (Breadth First Search) is a *traversal method*: a rule for the order in which we visit every node of a tree. Deque, Queue and Stack are *data structures*, not traversal methods.

   To **traverse** a tree means to visit each node exactly once. There are two big families of tree traversal:

   - **Depth First Traversal (DFS)** goes deep along one branch first. It has three forms: inorder, preorder and postorder.
   - **Breadth First Traversal (BFS)**, also called **level order traversal**, visits all nodes of one level (depth) before going to the next level.

   ![Tree traversal techniques: depth first traversal (inorder, preorder, postorder) and breadth first traversal (level order)](images/data-structure-tree-traversal-techniques.webp)
   *Figure: Types of tree traversal. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Deque** — a double-ended queue, a data structure where you can add or remove at both ends.
   - **(c) Queue** — a FIFO (First In, First Out) data structure. BFS *uses* a queue as a helper, but the queue itself is not the traversal.
   - **(d) Stack** — a LIFO (Last In, First Out) data structure. DFS can *use* a stack, but a stack is not a traversal.

   **Remember for the exam**

   | Traversal | Order | Helper structure |
   |---|---|---|
   | Preorder | Root → Left → Right | stack / recursion |
   | Inorder | Left → Root → Right | stack / recursion |
   | Postorder | Left → Right → Root | stack / recursion |
   | Level order (BFS) | level by level, left to right | queue |

   - Inorder of a BST gives the keys in sorted (ascending) order.
   - Every traversal visits n nodes, so each takes O(n) time.

   </details>

5. **Which of the following represents the post-order traversal of a binary tree?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) 2, 3, 4, 7, 8, 10, 13, 15, 18  
   (b) 2, 4, 8, 7, 3, 15, 18, 13, 10  
   (c) 10,3, 2, 7, 4, 8, 13, 18, 15  
   (d) 10, 3, 13, 2, 7, 18, 4, 8, 15

   answer: b — 2, 4, 8, 7, 3, 15, 18, 13, 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2, 4, 8, 7, 3, 15, 18, 13, 10.** Post-order visits **Left → Right → Root**, so the root of the whole tree always comes last. Only option (b) ends with the root 10 and follows that rule everywhere.

   The options are four traversals of the same binary search tree (BST). Option (a) is sorted, so it is the inorder list, and option (c) starts with the root, so it is the preorder list. Building the BST from preorder 10, 3, 2, 7, 4, 8, 13, 18, 15 gives:

   ```text
             10
           /    \
          3      13
         / \       \
        2   7       18
           / \     /
          4   8   15
   ```

   Now apply post-order step by step:

   - Left subtree of 10 (root 3): first 2, then the subtree of 7 gives 4, 8, 7, then 3 → **2, 4, 8, 7, 3**
   - Right subtree of 10 (root 13): subtree of 18 gives 15, 18, then 13 → **15, 18, 13**
   - Finally the root → **10**

   Why the other options are wrong:

   - **(a)** 2, 3, 4, 7, 8, 10, 13, 15, 18 is the **inorder** list (sorted, as always for a BST).
   - **(c)** 10, 3, 2, 7, 4, 8, 13, 18, 15 is the **preorder** list (root first).
   - **(d)** 10, 3, 13, 2, 7, 18, 4, 8, 15 is the **level-order** list (level by level).

   ![A sample binary tree with its inorder, preorder, postorder and level order traversal sequences](images/data-structure-tree-traversals-example.webp)
   *Figure: The four traversals of one small tree. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Preorder: **first** element is the root. Postorder: **last** element is the root.
   - Inorder of a BST is always sorted ascending.
   - Preorder + inorder, or postorder + inorder, fixes a unique binary tree. Preorder + postorder alone does not (unless the tree is full).

   </details>

6. **Given a binary tree with root 10, left subtree rooted at 5, and right subtree rooted at 15, which of the following is the post-order traversal?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) 10, 5, 15  
   (b) 5, 15, 10  
   (c) 15, 5, 10  
   (d) 5, 10, 15

   answer: b — 5, 15, 10  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5, 15, 10.** Post-order visits the **left subtree, then the right subtree, then the root**, so the root 10 comes last.

   The tree looks like this:

   ```text
        10
       /  \
      5    15
   ```

   Post-order: left child 5 → right child 15 → root 10 = **5, 15, 10**.

   Why the other options are wrong:

   - **(a) 10, 5, 15** — root first, then left, then right. This is **preorder**.
   - **(c) 15, 5, 10** — right before left. No standard traversal does this (it is a "reverse" order).
   - **(d) 5, 10, 15** — left, root, right. This is **inorder**.

   **Remember for the exam**

   | Traversal | Rule | Result for this tree |
   |---|---|---|
   | Preorder | Root, Left, Right | 10, 5, 15 |
   | Inorder | Left, Root, Right | 5, 10, 15 |
   | Postorder | Left, Right, Root | 5, 15, 10 |
   | Level order | level by level | 10, 5, 15 |

   - The name tells you where the **root** goes: *pre* = before, *in* = in the middle, *post* = after.
   - Postorder is used to delete a tree (children are freed before the parent) and to get the postfix form of an expression tree.

   </details>

7. **** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 233]]*  
    (a) Given the following traversals of a binary tree: Preorder: 3, 9, 20, 17, 6. In order: 9, 3, 17, 20, 6. Determine whether a binary tree can be constructed from the given traversals. If possible, construct the tree.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Yes, the tree can be built, and it is unique.** Root is 3, its left child is 9, its right child is 20, and 20 has 17 on the left and 6 on the right.

   A *preorder* traversal visits Root, then Left subtree, then Right subtree. An *inorder* traversal visits Left, then Root, then Right. So preorder tells us **which node is the root**, and inorder tells us **which nodes go left and which go right** of that root. With both, a binary tree with distinct values can always be rebuilt in exactly one way.

   Step 1: The first preorder value is 3, so 3 is the root.
   Step 2: In inorder `9, 3, 17, 20, 6`, the value 9 is left of 3 and `17, 20, 6` are right of 3.
   Step 3: Left subtree has one node, 9. The rest of preorder is `20, 17, 6`, so 20 is the root of the right subtree.
   Step 4: In inorder `17, 20, 6`, 17 is left of 20 and 6 is right of 20.

   ```text
           3
          / \
         9   20
            /  \
          17    6
   ```

   Check: preorder of this tree = 3, 9, 20, 17, 6 and inorder = 9, 3, 17, 20, 6. Both match.

   **Remember for the exam**
   - Preorder + Inorder → unique binary tree. Postorder + Inorder → unique binary tree.
   - Preorder + Postorder alone → not unique in general (unique only for a *full* binary tree, where every node has 0 or 2 children).
   - Inorder alone, preorder alone or postorder alone → never enough.
   - First element of preorder = root; last element of postorder = root.
   - Inorder of a Binary Search Tree is always in sorted order.

   </details>

8. **Which traversal will you perform to sort the elements of a binary search tree?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Preorder  
   (b) Postorder  
   (c) Inorder  
   (d) Level order

   answer: c — Inorder  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Inorder.** Inorder traversal of a Binary Search Tree visits the keys in **ascending (sorted) order**.

   A **Binary Search Tree (BST)** is a binary tree where, for every node, all keys in the left subtree are smaller and all keys in the right subtree are larger. **Inorder** traversal visits **Left → Root → Right**. So it first prints all smaller keys (left side), then the node itself, then all larger keys (right side). Doing this at every node gives a fully sorted list. Inserting n keys into a BST and then reading them inorder is the idea behind **tree sort**.

   Why the other options are wrong:

   - **(a) Preorder** (Root, Left, Right) — the root comes first, before smaller keys, so the list is not sorted.
   - **(b) Postorder** (Left, Right, Root) — the root comes last, after larger keys, so the list is not sorted.
   - **(d) Level order** — visits level by level from the top; it mixes small and large keys.

   **Remember for the exam**

   - Inorder of a BST = ascending order. **Reverse inorder** (Right, Root, Left) = descending order.
   - If an inorder traversal of a binary tree is not sorted, the tree is **not** a valid BST — a common way to check a BST.
   - Smallest key in a BST: go left until you can't. Largest key: go right until you can't.
   - Search, insert and delete in a BST take O(h) time, where h is the height: O(log n) if balanced, O(n) if skewed.

   </details>

9. **A tree with K leaves has at least** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) K  
   (b) K – 1  
   (c) K + 1  
   (d) 2K

   answer: c — K + 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) K + 1.** The question means: a tree with K leaves has at least **K + 1 vertices (nodes)**. The smallest such tree is a *star*: one centre vertex joined to all K leaves.

   A **tree** is a connected graph with no cycles. A **leaf** is a vertex of degree 1 (only one edge). The K leaves cannot be joined to each other directly: two leaves joined only to each other would already be the whole tree. So, once K ≥ 3, there must be at least one more vertex that is *not* a leaf to connect them. The star graph uses exactly one such centre vertex:

   ```text
         L1   L2
           \ /
      L3 -- C -- L4      K = 4 leaves, 1 centre → 5 = K + 1 vertices
   ```

   So the fewest vertices possible is K + 1.

   Why the other options are wrong:

   - **(a) K** — only the leaves; nothing would join them. (The one exception is the tiny tree of a single edge, where K = 2 and both ends are leaves.)
   - **(b) K – 1** — fewer vertices than leaves, which is impossible.
   - **(d) 2K** — possible for some trees, but it is not the *minimum*; the star has only K + 1.

   The question text is cut off ("at least ..."); the standard reading is "vertices", and the bound K + 1 holds for K ≥ 3.

   **Remember for the exam**

   - A tree with n vertices has exactly **n − 1 edges**.
   - Every tree with n ≥ 2 vertices has **at least 2 leaves**.
   - A tree whose maximum degree is k has at least **k leaves**.
   - In a full binary tree, leaves = internal nodes + 1.
   - Sum of all degrees = 2 × edges = 2(n − 1).

   </details>

10. **Which case a suffix tree is useful for?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) Fast string search  
   (b) Minimum out  
   (c) Sorting numbers  
   (d) Graph coloring

   answer: a — Fast string search  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Fast string search.** A suffix tree stores all suffixes of a text, so once it is built, any pattern of length m can be found in **O(m)** time, no matter how long the text is.

   A **suffix** is any ending part of a string. For "banana" the suffixes are banana, anana, nana, ana, na, a. A **suffix tree** is a *compressed trie* (a tree for strings where each path from the root spells characters) that holds every suffix of the text. "Compressed" means chains of nodes with only one child are merged into one edge to save space. Every substring of the text is the start (prefix) of some suffix, so to check whether a pattern appears, we just walk down from the root following the pattern's characters.

   Why the other options are wrong:

   - **(b) Minimum out** — not a real data-structure problem; a heap is what finds a minimum quickly.
   - **(c) Sorting numbers** — done with sorting algorithms (merge sort, quick sort) or a BST/heap, not a suffix tree.
   - **(d) Graph coloring** — a graph problem, solved with greedy or backtracking algorithms.

   **Remember for the exam**

   | Structure | Main use |
   |---|---|
   | Suffix tree | pattern search in O(m), longest repeated substring, longest common substring, longest palindrome |
   | Suffix array | sorted array of suffix start positions; a space-saving cousin of the suffix tree |
   | Trie (prefix tree) | dictionary lookup, autocomplete, prefix search |
   | Heap | quick min / max, priority queue |

   - A suffix tree can be built in **linear time** with **Ukkonen's algorithm**.
   - Other string-matching methods: KMP and Z-algorithm (O(n + m)), Rabin-Karp (hashing).

   </details>

11. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 901]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 0 1 2 3 4 5 6 7 8 9.** The in-order traversal of **any** binary search tree lists its keys in ascending order, whatever order they were inserted in.

   A **binary search tree (BST)** keeps smaller keys on the left and larger keys on the right of every node. In-order traversal visits **Left → Root → Right**, so it always reads the keys from smallest to largest. We do not even need to draw the tree. Still, here is the tree after inserting 7, 5, 1, 8, 3, 6, 0, 9, 4, 2:

   ```text
               7
             /   \
            5     8
           / \     \
          1   6     9
         / \
        0   3
           / \
          2   4
   ```

   Reading Left → Root → Right gives **0 1 2 3 4 5 6 7 8 9**.

   Why the other options are wrong:

   - **(a) 9 8 6 4 2 3 0 1 5 7** — not sorted and not any standard traversal of this tree.
   - **(b) 0 2 4 3 1 6 5 9 8 7** — this is the **post-order** traversal (root 7 is last).
   - **(c) 7 5 1 0 3 2 4 6 8 9** — this is the **pre-order** traversal (root 7 is first). For a BST, pre-order is also the same as the order in which you could re-insert keys to rebuild the same tree.

   **Remember for the exam**

   - BST in-order = sorted ascending. This is a GATE classic (GATE CS 2003).
   - Pre-order: root first. Post-order: root last.
   - Insertion order decides the **shape** of a BST, but never its in-order result.
   - Sorted input (1, 2, 3, …) builds a skewed BST of height n − 1, making search O(n).

   </details>

12. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5.** The first number, 60, becomes the root. Every later number smaller than 60 goes into the left subtree: 25, 15, 30, 13 and 18 — that is **5 nodes**.

   In a **binary search tree (BST)**, each new key is compared with the root: smaller keys go left, larger keys go right, and the same rule repeats at each node until an empty spot is found. Inserting 60, 25, 72, 15, 30, 68, 13, 18 gives:

   ```text
                60
              /    \
            25      72
           /  \    /
         15    30 68
        /  \
      13    18
   ```

   - Left subtree of 60 (keys < 60): 25, 15, 30, 13, 18 → **5 nodes**
   - Right subtree of 60 (keys > 60): 72, 68 → 2 nodes

   Why the other options are wrong:

   - **(a) 4** — misses one of the five smaller keys (often 18 or 13 is forgotten).
   - **(c) 6** — would wrongly count a larger key or the root itself.
   - **(d) 8** — that is the total number of nodes in the whole tree.

   **Remember for the exam**

   - Shortcut: the size of the left subtree of the root = how many keys are smaller than the first key inserted.
   - In-order of this BST: 13, 15, 18, 25, 30, 60, 68, 72 (sorted).
   - Height of this tree is 3 (edges on the path 60 → 25 → 15 → 13).
   - Leaves here: 13, 18, 30, 68.

   </details>

13. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 5.** A binary tree where every node has 0 or 2 children is a **full binary tree**. With 11 nodes it has 5 internal nodes and 6 leaves, and the tallest shape puts one internal node on each level, giving height **5** (counted in edges).

   In a **full binary tree** (also called a *proper* or *strictly* binary tree), the number of leaves L and internal nodes I always satisfy **L = I + 1**. With n = 11 nodes: I + (I + 1) = 11, so I = 5 and L = 6.

   To make the tree as tall as possible, each internal node keeps one leaf child and one internal child, forming a long "spine":

   ```text
   level 0          o
                   / \
   level 1        o   L
                 / \
   level 2      o   L
               / \
   level 3    o   L
             / \
   level 4  o   L
           / \
   level 5 L   L
   ```

   Count: 5 internal nodes (levels 0–4) + 6 leaves = 11 nodes. The longest root-to-leaf path has **5 edges**, so the height is 5. In general the maximum height is **(n − 1) / 2**.

   ![A full binary tree where every node has either zero or two children](images/data-structure-full-binary-tree.webp)
   *Figure: A full binary tree: every node has 0 or 2 children. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) 2** — too short; 11 nodes cannot even fit in a tree of height 2 (it holds at most 7).
   - **(b) 3** — this is the **minimum** height (log₂ 11 rounded down), the bushiest shape, not the maximum.
   - **(c) 4** — still one level short of the chain shape above.

   **Remember for the exam**

   - Full binary tree: leaves = internal + 1, total nodes n = 2I + 1 (always odd).
   - Max height of a full binary tree with n nodes = (n − 1)/2; min height = ⌊log₂ n⌋.
   - If height is counted in **levels** instead of edges, add 1 (here it would be 6).

   </details>

14. **Level order traversal of a rooted tree can be done by starting from root and performing-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Breadth first search.** Level order traversal visits all nodes at depth 0, then all at depth 1, then depth 2, and so on. That is exactly **Breadth First Search (BFS)** started from the root.

   BFS explores a tree (or graph) "wide before deep". It uses a **queue** (First In, First Out):

   - Step 1: put the root in the queue.
   - Step 2: take out the front node, visit it, and add its children (left, then right) to the back of the queue.
   - Step 3: repeat until the queue is empty.

   Because children always join the back of the queue, every node on one level is visited before any node on the next level. The time is O(n) for n nodes.

   Why the other options are wrong:

   - **(a) Deep search** — not a standard algorithm name.
   - **(b) Root search** — not a standard algorithm name either.
   - **(c) Depth first search** — DFS goes as deep as possible along one branch first. It gives preorder, inorder or postorder, not level order.

   **Remember for the exam**

   | | BFS | DFS |
   |---|---|---|
   | Helper structure | Queue | Stack (or recursion) |
   | Tree traversal | Level order | Preorder, inorder, postorder |
   | Finds in unweighted graph | Shortest path (fewest edges) | — |
   | Typical uses | shortest path, web crawler, peer-to-peer search | cycle detection, topological sort, maze solving |

   </details>

15. **Level order traversal of a rooted tree can be done by starting from root and performing—[ একটি রুটেড ট্রির লেভেল অর্ডার ট্রাভার্সাল (Level order traversal) নিচের কোনটি সম্পাদন করে করা যায়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Breadth first search.** Level order traversal visits the root, then all nodes at depth 1, then all at depth 2, and so on, which is exactly how breadth first search (BFS) explores.

   **BFS** visits nodes "level by level", using a **queue** (first in, first out):

   - Step 1: Put the root in the queue.
   - Step 2: Take the front node out, visit it, and add its children to the back of the queue.
   - Step 3: Repeat until the queue is empty.

   Because children always join behind the nodes already waiting, every node of one level is visited before any node of the next level.

   ![A binary tree with root 5; level 1: 12, 13; level 2: 7, 14, 2; level 3: 17, 23, 27, 3, 8, 11](images/computer-fundamental-level-order-traversal-tree.jpg)
   *Figure: Example tree for level order traversal. Source: GeeksforGeeks.*

   For this tree, level order (BFS) gives: **5, 12, 13, 7, 14, 2, 17, 23, 27, 3, 8, 11**.

   Why the other options are wrong:

   - **(a) Deep search** – not a standard traversal name.
   - **(b) Root search** – not a standard traversal name either.
   - **(c) Depth first search** – DFS goes down one branch to the bottom before trying the next branch; it gives preorder, inorder or postorder, not level order.

   **Remember for the exam**

   | Traversal | Order | Data structure |
   |---|---|---|
   | Level order (BFS) | Level by level | Queue |
   | Preorder (DFS) | Root, Left, Right | Stack / recursion |
   | Inorder (DFS) | Left, Root, Right (gives sorted order in a BST) | Stack / recursion |
   | Postorder (DFS) | Left, Right, Root | Stack / recursion |

   - Time for every traversal: O(n). BFS also finds shortest paths in unweighted graphs.

   </details>

16. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree.The binary search tree uses the usual ordering on natural numbers.What is the in-order traversal sequence of the resultant tree?[ যদি ৭, ৫, ১, ৮, ৩, ৬, ০, ৯, ৪, ২ সংখ্যাগুলো এই ক্রম অনুযায়ী একটি খালি বাইনারি সার্চ ট্রিতে (BST) প্রবেশ করানো হয়, তবে ইন-অর্ডার ট্রাভার্সাল (In-order traversal) সিকোয়েন্স কী হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 0 1 2 3 4 5 6 7 8 9.** In-order traversal of any binary search tree always visits the keys in ascending (sorted) order.

   A *binary search tree (BST)* keeps every smaller key in the left subtree and every larger key in the right subtree of a node. *In-order traversal* means: visit the left subtree, then the node, then the right subtree. Because left is always smaller and right is always larger, this order prints the keys from smallest to largest. So we do not even need to draw the tree: the answer is the inserted keys sorted.

   For practice, inserting 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 gives this tree:

   ```text
               7
             /   \
            5     8
           / \     \
          1   6     9
         / \
        0   3
           / \
          2   4
   ```

   In-order (left, root, right) on it gives 0 1 2 3 4 5 6 7 8 9.

   **Why the other options are wrong:**
   - **(a) 9 8 6 4 2 3 0 1 5 7:** not sorted, so it cannot be an in-order traversal of a BST.
   - **(b) 0 2 4 3 1 6 5 9 8 7:** this is the **post-order** traversal of the tree above.
   - **(c) 7 5 1 0 3 2 4 6 8 9:** this is the **pre-order** traversal of the tree above.

   **Remember for the exam:**

   | Traversal | Order | On a BST gives |
   |---|---|---|
   | In-order | Left, Root, Right | Sorted ascending order |
   | Pre-order | Root, Left, Right | Root comes first |
   | Post-order | Left, Right, Root | Root comes last |
   | Level-order | Level by level (BFS) | Root, then each level |

   - Pre-order or post-order alone can rebuild a BST, because in-order is just the sorted keys.

   </details>

17. **A binary search tree is constructed by inserting the numbers: 60, 25, 72, 15, 30, 68, 13, 18 in order. The number of nodes in the left sub tree is [ ৬০, ২৫, ৭২, ১৫, ৩০, ৬৮, ১৩, ১৮ এই সংখ্যাগুলো দিয়ে একটি BST তৈরি করলে বাম সাব-ট্রিতে (Left sub tree) কতটি নোড থাকবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5.** The root is 60; every key smaller than 60 (25, 15, 30, 13, 18) goes into its left subtree, so the left subtree has 5 nodes.

   In a *binary search tree (BST)*, a new key is compared with the root: if it is smaller it goes left, if larger it goes right, and this repeats until an empty place is found. The first key inserted (60) becomes the root and never moves.

   Inserting 60, 25, 72, 15, 30, 68, 13, 18 in order:

   ```text
                60
              /    \
            25      72
           /  \    /
         15   30  68
        /  \
      13   18
   ```

   - Left subtree of 60: 25, 15, 30, 13, 18 → **5 nodes**.
   - Right subtree of 60: 72, 68 → 2 nodes.
   - Shortcut: count the keys smaller than the root.

   **Why the other options are wrong:**
   - **(a) 4:** misses one of the smaller keys (often 18 or 13).
   - **(c) 6:** counts the root itself as part of its left subtree.
   - **(d) 8:** that is the total number of nodes in the whole tree.

   **Remember for the exam:**
   - Left subtree size of the root = number of keys smaller than the first inserted key.
   - Height of this tree = 3 (edges on the longest path 60 → 25 → 15 → 13).
   - In-order traversal of a BST gives sorted order: 13 15 18 25 30 60 68 72.
   - Inserting keys already in sorted order makes a skewed BST of height n − 1.

   </details>

18. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 5.** The first key, 60, is the root. The keys smaller than 60 — 25, 15, 30, 13 and 18 — all go into its left subtree, so the left subtree has **5 nodes**.

   In a **binary search tree (BST)**, each new key starts at the root and moves left if it is smaller or right if it is larger, until it finds an empty place. Inserting 60, 25, 72, 15, 30, 68, 13, 18 in order builds:

   ```text
                60
              /    \
            25      72
           /  \    /
         15    30 68
        /  \
      13    18
   ```

   - Left subtree of 60: 25, 15, 30, 13, 18 → **5 nodes**
   - Right subtree of 60: 72, 68 → 2 nodes

   Why the other options are wrong:

   - **(a) 4** — one of the smaller keys has been missed.
   - **(c) 6** — counts one key too many (for example the root).
   - **(d) 8** — the size of the whole tree, not of the left subtree.

   **Remember for the exam**

   - Quick trick: left-subtree size of the root = number of later keys smaller than the first key.
   - In-order of this BST is sorted: 13, 15, 18, 25, 30, 60, 68, 72.
   - Pre-order (same as insertion order rebuilding the tree): 60, 25, 15, 13, 18, 30, 72, 68.
   - Post-order: 13, 18, 15, 30, 25, 68, 72, 60.

   </details>

19. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 5.** (The given answer "b — 3" is wrong; 3 is the *minimum* height.) A tree where each node has 0 or 2 children is a **full binary tree**. With 11 nodes it has 5 internal nodes, and the tallest shape puts one internal node per level, giving height **5**.

   In a **full binary tree** (every node has either zero or two children), leaves = internal nodes + 1. So with 11 nodes: internal I and leaves I + 1, and I + (I + 1) = 11 gives **I = 5, leaves = 6**.

   To get the **maximum** height, make a "spine": each internal node has one leaf child and one internal child.

   ```text
   level 0          o
                   / \
   level 1        o   L
                 / \
   level 2      o   L
               / \
   level 3    o   L
             / \
   level 4  o   L
           / \
   level 5 L   L
   ```

   That uses 5 internal nodes + 6 leaves = 11 nodes, and the deepest leaf is 5 edges below the root. So the height is **5**. General formula: max height = **(n − 1)/2** = (11 − 1)/2 = 5.

   Why the other options are wrong:

   - **(a) 2** — a binary tree of height 2 holds at most 7 nodes, so 11 nodes cannot fit.
   - **(b) 3** — this is the **minimum** possible height (⌊log₂ 11⌋ = 3), the bushiest shape; the question asks for the maximum.
   - **(c) 4** — one level short of the spine shape above.

   **Remember for the exam**

   - Full binary tree with n nodes: internal = (n − 1)/2, leaves = (n + 1)/2, n is always odd.
   - Max height = (n − 1)/2, min height = ⌊log₂ n⌋.
   - If height is counted in levels instead of edges, add 1.

   </details>

20. **What is the minimum node for binary tree?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** For a binary tree, max node = [2^{\text{h}} + 1] and min node = [2\text{h} + 1].

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: for a binary tree of height h, the minimum number of nodes is h + 1** (and the maximum is 2^(h+1) − 1), taking height as the number of edges on the longest root-to-leaf path. The formulas printed in the "Ans" line above (2^h + 1 and 2h + 1) are not correct.

   **Height** of a tree is the number of edges on the longest path from the root down to a leaf. A single node has height 0.

   - **Minimum nodes:** a tree of height h must have at least one node on each of its h + 1 levels (level 0 to level h). The thinnest tree is a *skewed* tree — a single chain — with exactly one node per level, so it has **h + 1** nodes.
   - **Maximum nodes:** a *perfect* binary tree fills every level. Level i holds 2^i nodes, so the total is 1 + 2 + 4 + … + 2^h = **2^(h+1) − 1**.

   Example for h = 3: minimum 4 nodes (a chain), maximum 15 nodes (all levels full).

   Why the printed formulas are wrong:

   - **2^h + 1** — for h = 1 it gives 3, which happens to be right, but for h = 2 it gives 5 instead of 7.
   - **2h + 1** — that is the minimum for a **full** binary tree (every node has 0 or 2 children), not for an ordinary binary tree. For h = 2 a plain chain needs only 3 nodes.

   **Remember for the exam**

   | Height convention | Min nodes | Max nodes |
   |---|---|---|
   | h counted in edges (root height 0) | h + 1 | 2^(h+1) − 1 |
   | h counted in levels (root height 1) | h | 2^h − 1 |

   - Minimum height for n nodes = ⌊log₂ n⌋; maximum height = n − 1 (a skewed tree).
   - Maximum nodes on level i = 2^i.

   </details>

21. **What is the minimum number of nodes in a binary tree of height h?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: h + 1.** A binary tree of height h has the fewest nodes when it is a straight chain (a *skewed* tree), with one node on each of its h + 1 levels.

   **Height** means the number of edges on the longest path from the root to a leaf, so a single node has height 0. A tree of height h therefore has levels 0, 1, 2, …, h — that is h + 1 levels. Every level must contain at least one node, otherwise the path could not reach depth h. A tree where each node has only one child (all left, or all right) puts exactly one node on each level, so it uses the smallest possible number: **h + 1** nodes.

   ![Left-skewed and right-skewed binary trees where each node has only one child, forming a chain](images/data-structure-skewed-binary-tree.webp)
   *Figure: Skewed binary trees — one node per level, the minimum-node shape. Source: GeeksforGeeks.*

   If a book defines height as the number of **levels** (root at height 1), the same chain gives a minimum of simply **h** nodes. Always check which convention the question uses.

   **Remember for the exam**

   | Height convention | Min nodes | Max nodes |
   |---|---|---|
   | edges (root height 0) | h + 1 | 2^(h+1) − 1 |
   | levels (root height 1) | h | 2^h − 1 |

   - A skewed tree is the worst case for a BST: search becomes O(n), like a linked list.
   - For a **full** binary tree (0 or 2 children) of height h, the minimum is 2h + 1 nodes.
   - Minimum height of a binary tree with n nodes = ⌊log₂ n⌋.

   </details>

22. **In a complete k-ary tree, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)], [nipu bhai mcq 128]*  
   (a) (n-1)k+1  
   (b) nk  
   (c) n(k-1)  
   (d) n(k-1)+1

   answer: d — n(k-1)+1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) n(k−1) + 1.** Every internal node gives k children, so there are nk child slots. Every node except the root is somebody's child, so the tree has nk + 1 nodes in total. Taking away the n internal nodes leaves **nk + 1 − n = n(k − 1) + 1** leaves.

   A **complete k-ary tree** here means every internal (non-leaf) node has exactly k children. Let's count step by step:

   - Step 1: the n internal nodes have **n × k** children altogether.
   - Step 2: every node except the root is a child of exactly one node, so total nodes = **nk + 1**.
   - Step 3: leaves = total nodes − internal nodes = nk + 1 − n = **n(k − 1) + 1**.

   Quick check with a binary tree (k = 2): leaves = n(2 − 1) + 1 = n + 1. That is the well-known rule "leaves = internal nodes + 1" for a full binary tree. With n = 3 and k = 2, there are 4 leaves, which matches.

   Why the other options are wrong:

   - **(a) (n−1)k + 1** — equals nk − k + 1; for k = 2, n = 1 it gives 1 leaf, but a root with 2 children has 2 leaves.
   - **(b) nk** — counts all children, but n − 1 of those children are internal nodes, not leaves.
   - **(c) n(k−1)** — forgets the "+1" that comes from the root not being anyone's child.

   **Remember for the exam**

   - Full k-ary tree with n internal nodes: total nodes = nk + 1, leaves = n(k − 1) + 1.
   - Full binary tree: leaves L = I + 1, total = 2I + 1.
   - This is a GATE CS 2007 question.

   </details>

23. **Access time of the symbolic table will be logarithmic if it is implemented by-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)], [nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) Linear list  
   (b) Search tree  
   (c) Hash table  
   (d) Self organization list

   answer: b — Search tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Search tree.** A balanced search tree cuts the remaining entries roughly in half at every step, so a lookup takes **O(log n)** time — logarithmic.

   A **symbol table** is a data structure a compiler uses to store information about every identifier (variable, function, class name): its type, scope, memory location and so on. The compiler looks names up in it again and again, so the access time matters. The four classic ways to build it:

   | Implementation | Lookup time | Note |
   |---|---|---|
   | Linear list (array / linked list) | O(n) | easy to code, slow |
   | Self-organizing list | O(n) worst case | moves recently used names to the front |
   | Search tree (balanced BST, AVL, etc.) | **O(log n)** | keeps names in sorted order |
   | Hash table | O(1) on average | most common in real compilers |

   Why the other options are wrong:

   - **(a) Linear list** — each search may scan the whole list: linear, O(n).
   - **(c) Hash table** — the average access time is constant, O(1), not logarithmic (O(n) only in the worst case with many collisions).
   - **(d) Self-organization list** — still a list, so the worst case remains O(n); it only helps when the same names are used often.

   **Remember for the exam**

   - The symbol table is built and used in almost every compiler phase, starting from lexical analysis.
   - Hash table = fastest average lookup; search tree = logarithmic and keeps keys ordered.
   - A plain (unbalanced) BST can become a chain, so its worst case is O(n); balancing (AVL, red-black) keeps it O(log n).

   </details>

24. **Which data structure is suitable to represent hierarchical relationship between elements?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Stack  
   b) Queue  
   c) List  
   d) Tree

   answer: d — Tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Tree.** A tree stores data as parent–child links, which is exactly what a **hierarchy** is (one boss with many staff, one folder with many sub-folders).

   A **tree** is a *non-linear* data structure. It has one top node called the **root**. Every other node has exactly one **parent** and may have zero or more **children**. Nodes with no children are **leaves**. Because each element can branch into many below it, a tree naturally shows levels of rank or containment.

   Real examples of hierarchies stored as trees:

   - File system: folders inside folders.
   - Organisation chart: CEO → managers → staff.
   - HTML/XML document (the DOM tree).
   - Family tree, table of contents of a book.

   Why the other options are wrong:

   - **a) Stack** — linear, LIFO (Last In, First Out); one element after another, no branching.
   - **b) Queue** — linear, FIFO (First In, First Out); also no parent–child relation.
   - **c) List** — linear sequence; each element has only a next (and maybe previous) neighbour.

   **Remember for the exam**

   | Data structure | Type | Represents |
   |---|---|---|
   | Array, list, stack, queue | Linear | sequence of items |
   | Tree | Non-linear | hierarchy (one parent per node) |
   | Graph | Non-linear | network (any node can link to any node) |

   - A tree with n nodes has exactly n − 1 edges and no cycles.

   </details>

25. **How many children does a binary tree have?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) 2  
   b) 0  
   c) 0 or 1 or 2  
   d) Any number of children

   answer: c — 0 or 1 or 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 0 or 1 or 2.** In a binary tree each node can have **at most two** children, so a node may have no child, one child, or two children.

   A **binary tree** is a tree in which every node has at most two children, called the **left child** and the **right child**. "At most two" is the key phrase:

   - A node with **0** children is a **leaf**.
   - A node with **1** child has only a left or only a right child.
   - A node with **2** children has both.

   Why the other options are wrong:

   - **a) 2** — this describes only one special kind of node; if every node had exactly 2 children the tree would never end. (A *full* binary tree allows 0 or 2, never 1.)
   - **b) 0** — that is only the leaf nodes.
   - **d) Any number of children** — that is a general tree (or an n-ary tree), not a binary tree.

   **Remember for the exam**

   | Type of binary tree | Rule |
   |---|---|
   | Full (strict / proper) | every node has 0 or 2 children |
   | Complete | all levels full except maybe the last, which is filled from the left |
   | Perfect | all internal nodes have 2 children and all leaves are on the same level |
   | Skewed | every node has only one child (a chain) |
   | Balanced (e.g. AVL) | left and right subtree heights differ by at most 1 |

   - Maximum nodes on level i = 2^i (root at level 0).

   </details>

26. **A B* tree can contain a maximum of 7 pointers in a node. What is the minimum number keys in leaves?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) 6  
   b) 3  
   c) 4  
   d) 7

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 4.** A node with at most 7 pointers can hold at most 6 keys. A B* tree keeps every non-root node at least **two-thirds full**, and two-thirds of 6 keys is **4**.

   A **B-tree** is a balanced search tree used for disk-based indexes; each node holds many keys. A node with p child pointers holds p − 1 keys, so here the **order** is 7 and the maximum is 6 keys per node.

   - In an ordinary **B-tree**, every non-root node must be at least **half full**: minimum keys = ⌈7/2⌉ − 1 = 3.
   - A **B\* tree** is a variant that, before splitting a full node, first shares keys with a neighbouring sibling, and splits two full nodes into three. Because of this, every non-root node stays at least **2/3 full**.

   So the minimum keys in a B* tree leaf = ⌊(2 × 7 − 1)/3⌋ = ⌊13/3⌋ = **4** (the same as 2/3 of 6).

   Why the other options are wrong:

   - **a) 6** — the **maximum** number of keys (7 − 1), not the minimum.
   - **b) 3** — the minimum for an ordinary B-tree of order 7 (only half full). Some answer keys print this, but it ignores the B* two-thirds rule.
   - **d) 7** — the number of pointers; a node can never hold as many keys as pointers.

   **Remember for the exam**

   | Tree | Minimum fill of non-root nodes | Data stored in |
   |---|---|---|
   | B-tree | 1/2 full (⌈m/2⌉ children) | all nodes |
   | B+ tree | 1/2 full | leaves only; leaves are linked for range queries |
   | B* tree | 2/3 full | all nodes; shares keys with siblings before splitting |

   - Order m: at most m children and m − 1 keys per node.

   </details>

27. **The Post-order traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1, The In-order traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. What is the height of the above binary tree?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946]*  
   a. 2  
   b. 3  
   c. 4  
   d. 1

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. 4.** Rebuilding the tree from its post-order and in-order lists gives the root-to-leaf path 1 → 2 → 4 → 6 → 8 (or 9). That path has 4 edges, so the height is **4**.

   **Key idea:** the **last** element of a post-order list is the root. Find that root in the in-order list: everything to its left is the left subtree, everything to its right is the right subtree. Repeat on each part.

   - Step 1: post-order ends with **1** → root = 1. In-order 8, 6, 9, 4, 7, 2, 5 | **1** | 3 → left part {8,6,9,4,7,2,5}, right part {3}.
   - Step 2: left part's post-order is 8, 9, 6, 7, 4, 5, **2** → root = 2. In-order 8, 6, 9, 4, 7 | **2** | 5.
   - Step 3: next post-order 8, 9, 6, 7, **4** → root = 4. In-order 8, 6, 9 | **4** | 7.
   - Step 4: post-order 8, 9, **6** → root = 6, with left child 8 and right child 9.

   ```text
   level 0            1
                    /   \
   level 1         2     3
                 /   \
   level 2      4     5
               / \
   level 3    6   7
             / \
   level 4  8   9
   ```

   The deepest nodes, 8 and 9, are at level 4. Height = number of edges on the longest root-to-leaf path = **4**.

   Why the other options are wrong:

   - **a. 2** and **b. 3** — too small; they stop before reaching nodes 8 and 9.
   - **d. 1** — that would be a root with only children and no grandchildren.

   **Remember for the exam**

   - Post-order: root is **last**. Pre-order: root is **first**. In-order splits left and right.
   - In-order + pre-order, or in-order + post-order, gives a **unique** binary tree.
   - If height is counted in levels instead of edges, this tree would be 5.

   </details>

28. **The pre order traversal of binary tree is 40, 20, 10, 30, 60, 50, 70. Which one of the is the post-order traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)]*  
   a) 10,20,30,40,50,60,70  
   b) 10,30,20,50,70,60,40  
   c) 40,20,60,10,30,50,70  
   d) 70,50,60,30,10,20,40

   answer: b — 10,30,20,50,70,60,40  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 10, 30, 20, 50, 70, 60, 40.** Treating the tree as a binary search tree (as the values suggest), the root 40 has {20, 10, 30} on the left and {60, 50, 70} on the right. Post-order visits Left → Right → Root.

   In **pre-order** (Root → Left → Right) the first value is the root, so the root is **40**. For a **binary search tree (BST)**, smaller keys go left and larger keys go right. Working the same way inside each part:

   - Left part 20, 10, 30 → root 20, left child 10, right child 30.
   - Right part 60, 50, 70 → root 60, left child 50, right child 70.

   ```text
             40
           /    \
         20      60
        /  \    /  \
      10   30  50   70
   ```

   **Post-order** (Left → Right → Root): left subtree 10, 30, 20 → right subtree 50, 70, 60 → root 40 = **10, 30, 20, 50, 70, 60, 40**.

   Note: the question says "binary tree"; pre-order alone fixes the tree only when we also know it is a BST, which is the intended reading.

   Why the other options are wrong:

   - **a) 10, 20, 30, 40, 50, 60, 70** — sorted, so this is the **in-order** list.
   - **c) 40, 20, 60, 10, 30, 50, 70** — the **level-order** list (level by level).
   - **d) 70, 50, 60, 30, 10, 20, 40** — puts the right subtree first; not post-order.

   **Remember for the exam**

   - Pre-order of a BST alone is enough to rebuild it, because in-order is just the sorted keys.
   - Post-order: root last; pre-order: root first; in-order of a BST: sorted.

   </details>

29. **In which tree structure left to right subtree height differs not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Binary tree  
   b) BST  
   c) AVL tree  
   d) Binary Heap

   answer: c — AVL tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) AVL tree.** In an AVL tree, for **every** node, the heights of the left and right subtrees differ by at most 1. This difference is called the **balance factor**.

   An **AVL tree** (named after its inventors Adelson-Velsky and Landis) is a **self-balancing binary search tree**. For each node:

   Balance factor = height(left subtree) − height(right subtree), and it must be **−1, 0 or +1**.

   After an insertion or deletion, if any node's balance factor becomes +2 or −2, the tree fixes itself with **rotations**. This keeps the height about log n, so search, insert and delete all take **O(log n)** time.

   ![An AVL tree with the balance factor written above each node, all values being -1, 0 or +1](images/data-structure-avl-tree-balance-factors.webp)
   *Figure: An AVL tree with balance factors on each node. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **a) Binary tree** — only limits children to two; heights can differ by any amount.
   - **b) BST** — orders keys (left < root < right) but has no balance rule; inserting sorted keys makes a chain of height n − 1.
   - **d) Binary Heap** — a complete binary tree with a heap order (parent ≥ or ≤ children); its rule is about values and shape, not a balance factor on every node.

   **Remember for the exam**

   | Imbalance case | Fix |
   |---|---|
   | LL (left-left) | single right rotation |
   | RR (right-right) | single left rotation |
   | LR (left-right) | left rotation, then right rotation |
   | RL (right-left) | right rotation, then left rotation |

   - Other self-balancing trees: red-black tree, splay tree, B-tree.
   - AVL is more strictly balanced than red-black, so lookups are slightly faster but insertions need more rotations.

   </details>

30. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Leaf  
   B) Internal node  
   C) Root  
   D) Outside

   answer: C — Root  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Root.** In a max-heap every parent is greater than or equal to its children, so the largest value always sits at the **root** (the top node).

   A **max-heap** is a **complete binary tree** (all levels full except possibly the last, which is filled from the left) that follows the **heap property**: the value of each node is ≥ the values of its children. If you start at any node and walk upward, the values only get bigger or stay the same. So the very top node, the root, must hold the maximum. That is why finding the maximum in a max-heap takes **O(1)** time — just read the root.

   ![Three valid max-heaps, each with its largest value 8 at the root](images/data-structure-valid-max-heaps.webp)
   *Figure: Valid max-heaps — the largest key is always at the root. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **A) Leaf** — leaves are at the bottom; in a max-heap the *smallest* value is somewhere among the leaves.
   - **B) Internal node** — an internal node other than the root always has a parent that is at least as big.
   - **D) Outside** — every element of a heap is stored inside the tree; nothing is outside.

   **Remember for the exam**

   | | Max-heap | Min-heap |
   |---|---|---|
   | Rule | parent ≥ children | parent ≤ children |
   | Root holds | maximum | minimum |
   | Smallest / largest is in | a leaf (min) | a leaf (max) |

   - Get max/min: O(1). Insert or delete root: O(log n). Build heap from n items: O(n).
   - Heaps are used for heap sort (O(n log n)) and priority queues.

   </details>

31. **Complete Binary tree যার height n, তার মধ্যে node কতটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) n  
   B) 2^n  
   C) 2^{n-1}  
   D) 2^{n+1}-1

   answer: D — 2^{n+1}-1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 2^{n+1}-1.** A completely filled binary tree of height n has levels 0 to n, holding 1, 2, 4, …, 2^n nodes, which add up to **2^(n+1) − 1**.

   A binary tree of height n has n + 1 levels (level 0 to level n), when height is counted in edges. Level i can hold at most 2^i nodes. When every level is completely full:

   $1 + 2 + 4 + \dots + 2^n = 2^{n+1} - 1$

   For example, height 2 → 1 + 2 + 4 = 7 = 2³ − 1.

   Strictly, a **complete** binary tree only needs every level full except possibly the last, which is filled from the left. So it can have anywhere from 2^n to 2^(n+1) − 1 nodes. The question intends the fully filled case (a *perfect* binary tree), so the expected answer is the maximum, 2^(n+1) − 1.

   Why the other options are wrong:

   - **A) n** — one node per level; that is a skewed tree (and even that would have n + 1 nodes).
   - **B) 2^n** — this is the number of nodes on the **last level** alone (level n), or the minimum for a complete tree.
   - **C) 2^(n−1)** — the node count of level n − 1 only.

   **Remember for the exam**

   | Quantity (height h in edges) | Formula |
   |---|---|
   | Max nodes on level i | 2^i |
   | Max nodes in tree of height h | 2^(h+1) − 1 |
   | Min nodes in tree of height h | h + 1 |
   | Leaves of a perfect tree of height h | 2^h |
   | Height of a complete tree with N nodes | ⌊log₂ N⌋ |

   - If height is counted in levels (root = 1), max nodes = 2^h − 1.

   </details>

32. **Complete Binary tree height n তার মধ্যে node কতটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 114]*  
   (a) n  
   (b) 2ⁿ  
   (c) 2ⁿ⁻¹  
   (d) 2ⁿ⁺¹ − 1

   answer: d — 2ⁿ⁺¹ − 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 2ⁿ⁺¹ − 1.** A completely filled binary tree of height n has levels 0 to n, holding 1, 2, 4, …, 2^n nodes, which add up to **2^(n+1) − 1**.

   A binary tree of height n has n + 1 levels (level 0 to level n), when height is counted in edges. Level i can hold at most 2^i nodes. When every level is completely full:

   $1 + 2 + 4 + \dots + 2^n = 2^{n+1} - 1$

   For example, height 2 → 1 + 2 + 4 = 7 = 2³ − 1.

   Strictly, a **complete** binary tree only needs every level full except possibly the last, which is filled from the left. So it can have anywhere from 2^n to 2^(n+1) − 1 nodes. The question intends the fully filled case (a *perfect* binary tree), so the expected answer is the maximum, 2^(n+1) − 1.

   Why the other options are wrong:

   - **(a) n** — one node per level; that is a skewed tree (and even that would have n + 1 nodes).
   - **(b) 2^n** — this is the number of nodes on the **last level** alone (level n), or the minimum for a complete tree.
   - **(c) 2^(n−1)** — the node count of level n − 1 only.

   **Remember for the exam**

   | Quantity (height h in edges) | Formula |
   |---|---|
   | Max nodes on level i | 2^i |
   | Max nodes in tree of height h | 2^(h+1) − 1 |
   | Min nodes in tree of height h | h + 1 |
   | Leaves of a perfect tree of height h | 2^h |
   | Height of a complete tree with N nodes | ⌊log₂ N⌋ |

   - If height is counted in levels (root = 1), max nodes = 2^h − 1.

   </details>

33. **In which tree structure do the heights of the left and right subtrees differ by not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) Binary tree  
   (b) Binary Search Tree  
   (c) AVL tree  
   (d) Binary Heap

   answer: c — AVL tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) AVL tree.** An AVL tree requires that, at **every** node, the heights of the left and right subtrees differ by no more than 1.

   An **AVL tree** (from its inventors Adelson-Velsky and Landis, 1962) is the first **self-balancing binary search tree**. For each node it stores a **balance factor**:

   Balance factor = height(left subtree) − height(right subtree) ∈ {−1, 0, +1}

   When an insertion or deletion makes some balance factor +2 or −2, the tree repairs itself with **rotations** (LL, RR, LR, RL). Because the tree stays balanced, its height is O(log n), so search, insert and delete all run in **O(log n)** time, even in the worst case.

   Why the other options are wrong:

   - **(a) Binary tree** — only says each node has at most two children; no height rule.
   - **(b) Binary Search Tree** — keeps left < root < right ordering, but it can become badly unbalanced (sorted input gives a chain), making search O(n).
   - **(d) Binary Heap** — a complete binary tree with parent ≥ (or ≤) children; it controls value order and shape, not a per-node height difference.

   **Remember for the exam**

   | Tree | Balance rule | Search (worst) |
   |---|---|---|
   | BST | none | O(n) |
   | AVL | height difference ≤ 1 at every node | O(log n) |
   | Red-black | longest path ≤ 2 × shortest path | O(log n) |
   | Splay | none, but recently used keys move to root | O(log n) amortised |

   - Minimum nodes in an AVL tree of height h: N(h) = N(h−1) + N(h−2) + 1.

   </details>

34. **If we represent a binary tree using array, what will be the children of node “n”-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) 2n & 2n+1  
   b) 2n & 2-n  
   c) (n+1)2  
   d) 2n & 2n-1

   answer: a — 2n & 2n+1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) 2n & 2n+1.** When a binary tree is stored in an array starting at index 1, the node at index n has its **left child at 2n** and its **right child at 2n + 1**.

   In the **array representation**, the tree is stored level by level, left to right: the root goes in index 1, its two children in 2 and 3, their children in 4, 5, 6, 7, and so on. Because each level doubles in size, simple arithmetic gives the links — no pointers are needed:

   - Left child of n = **2n**
   - Right child of n = **2n + 1**
   - Parent of n = **⌊n/2⌋**

   Example: root A at index 1 → children at 2 and 3. Node at index 3 → children at 6 and 7, parent at 1.

   If the array starts at index **0** instead, the formulas shift by one: left = 2i + 1, right = 2i + 2, parent = ⌊(i − 1)/2⌋. The figure below uses 0-based indexing.

   ![A binary heap stored in an array with 0-based indices, showing left child at 2i+1, right child at 2i+2 and parent at (i-1)/2](images/data-structure-binary-heap-array-representation.webp)
   *Figure: Array representation of a binary tree (0-based indices). Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **b) 2n & 2-n** — 2 − n becomes zero or negative for most nodes, which is not a valid index.
   - **c) (n+1)2** — a single position, but a node has two children.
   - **d) 2n & 2n-1** — 2n − 1 is a position on the parent's own side (for n = 2 it is 3, the sibling of node 2), not a child.

   **Remember for the exam**

   | Indexing | Left child | Right child | Parent |
   |---|---|---|---|
   | 1-based | 2n | 2n + 1 | ⌊n/2⌋ |
   | 0-based | 2i + 1 | 2i + 2 | ⌊(i − 1)/2⌋ |

   - Array form suits **complete** trees (heaps) with no gaps; a skewed tree wastes a lot of space.

   </details>

35. **Maximum how many nodes can be placed in a binary Tree of N levels?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) 2^N  
   b) 2^N - 1  
   c) 2^{N-1} - 1  
   d) N^2

   answer: b — 2^N - 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) 2^N - 1.** If the levels are counted 1 to N, level i can hold at most 2^(i−1) nodes, and filling all N levels gives 1 + 2 + 4 + … + 2^(N−1) = **2^N − 1** nodes.

   In a binary tree each node has at most 2 children, so each level can hold at most twice as many nodes as the level above it:

   | Level | Max nodes |
   |---|---|
   | 1 (root) | 1 |
   | 2 | 2 |
   | 3 | 4 |
   | N | 2^(N−1) |

   Adding them up is a geometric series: $1 + 2 + 4 + \dots + 2^{N-1} = 2^N - 1$. For example, 3 levels → 1 + 2 + 4 = 7 = 2³ − 1. A tree where all N levels are completely full is called a **perfect binary tree**.

   Why the other options are wrong:

   - **a) 2^N** — one more than possible; that is the number of nodes on the next level (level N + 1).
   - **c) 2^{N-1} - 1** — the maximum for N − 1 levels, one level short.
   - **d) N^2** — a square, not a doubling pattern; for N = 3 it gives 9, but only 7 nodes fit.

   **Remember for the exam**

   - With N **levels** (root = level 1): max nodes = 2^N − 1, max on level i = 2^(i−1).
   - With **height h** in edges (root height 0): max nodes = 2^(h+1) − 1, max on level i = 2^i.
   - Minimum levels for n nodes = ⌈log₂(n + 1)⌉.
   - A perfect binary tree with N levels has 2^(N−1) leaves.

   </details>

36. **The preorder traversal of a binary search tree is 40, 20, 10, 30, 60, 50. Which one is the postorder traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1003]*  
   (a) 30, 50, 60, 70  
   (b) 10, 30, 20, 50, 60, 40  
   (c) 60, 30, 70  
   (d) 70, 50, 30, 10, 20, 40

   answer: b — 10, 30, 20, 50, 60, 40  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 10, 30, 20, 50, 60, 40.** The first pre-order value, 40, is the root. Building the BST and visiting Left → Right → Root gives 10, 30, 20, 50, 60, 40.

   Quick reminder of the three depth-first traversals:

   - **Inorder:** Left → Root → Right
   - **Preorder:** Root → Left → Right
   - **Postorder:** Left → Right → Root

   In a **binary search tree (BST)**, smaller keys go left and larger keys go right. From pre-order 40, 20, 10, 30, 60, 50:

   - Root = **40**. Keys < 40 (20, 10, 30) form the left subtree; keys > 40 (60, 50) form the right subtree.
   - Left subtree: root 20, left child 10, right child 30.
   - Right subtree: root 60, left child 50.

   ```text
           40
          /  \
        20    60
       /  \   /
     10   30 50
   ```

   Post-order: left subtree (10, 30, 20) → right subtree (50, 60) → root (40) = **10, 30, 20, 50, 60, 40**.

   Why the other options are wrong:

   - **(a) 30, 50, 60, 70** — only four values, and 70 is not even in the tree.
   - **(c) 60, 30, 70** — three values, again with 70, which is not in the tree.
   - **(d) 70, 50, 30, 10, 20, 40** — contains 70 and misses 60; not a traversal of this tree.

   **Remember for the exam**

   - Pre-order of a BST is enough to rebuild it (in-order is just the sorted keys).
   - Post-order: root last. Pre-order: root first. In-order of a BST: sorted ascending.
   - In-order here: 10, 20, 30, 40, 50, 60.

   </details>

37. **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 180 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) Pre-order traversal  
   b) In-order traversal  
   c) Post-order traversal  
   d) BFS traversal

   answer: b — In-order traversal  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) In-order traversal.** In-order visits **Left → Node → Right**. In a BST the left side holds smaller keys and the right side larger keys, so in-order prints the integers in ascending order.

   A **Binary Search Tree (BST)** has this rule at every node: all keys in the left subtree are smaller, and all keys in the right subtree are larger. In-order traversal first finishes the whole left subtree (all smaller values), then prints the node, then the whole right subtree (all larger values). Since this happens at every node, the output is fully sorted. For example, a BST with root 8, left child 3 and right child 10 gives 3, 8, 10.

   Why the other options are wrong:

   - **a) Pre-order traversal** — prints the root first, before the smaller keys, so the list is not sorted.
   - **c) Post-order traversal** — prints the root last, after the larger keys, so the list is not sorted.
   - **d) BFS traversal** — level order prints top levels first, mixing small and large keys.

   **Remember for the exam**

   | Want | Traversal on a BST |
   |---|---|
   | Ascending order | In-order (L, Root, R) |
   | Descending order | Reverse in-order (R, Root, L) |
   | Copy / rebuild the tree | Pre-order |
   | Delete the tree safely | Post-order |

   - k-th smallest element of a BST: stop the in-order traversal at the k-th visited node.
   - Building a BST from n keys and reading it in-order is **tree sort**: O(n log n) on average, O(n²) worst case.

   </details>

38. **Binary Search Tree-এর Time complexity কত?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) O(n)  
   B) O(n \log n)  
   C) O(\log n)  
   D) O(n^2)

   answer: C — O(\log n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) O(log n).** In a balanced Binary Search Tree, search, insert and delete each walk down one path from the root to a leaf, and that path is only about log n nodes long.

   A **Binary Search Tree (BST)** is a binary tree where every key in the left subtree of a node is smaller than the node, and every key in the right subtree is greater. So at each node you compare once and go either left or right. You throw away about half of the remaining tree at every step, just like binary search on a sorted array. The number of steps equals the **height** of the tree. For a balanced tree with n nodes, the height is about log₂ n, so the cost is O(log n).

   The question does not say "worst case". If keys are inserted in sorted order, the BST becomes a **skewed tree** (a straight line), its height becomes n, and the cost becomes O(n). Exams that ask simply "time complexity of BST" expect the average/balanced answer, O(log n).

   **Why the other options are wrong:**
   - **A) O(n)** — this is only the worst case (skewed tree), not the usual answer.
   - **B) O(n log n)** — this is the cost of building a BST from n keys (n inserts × log n each) or of sorting, not of one operation.
   - **D) O(n²)** — this is the worst case of building a skewed BST with n inserts, not one operation.

   **Remember for the exam:**

   | Operation | Average / balanced BST | Worst case (skewed BST) | AVL / Red-Black tree |
   |---|---|---|---|
   | Search | O(log n) | O(n) | O(log n) |
   | Insert | O(log n) | O(n) | O(log n) |
   | Delete | O(log n) | O(n) | O(log n) |
   | Inorder traversal | O(n) | O(n) | O(n) |

   - Self-balancing trees (AVL, Red-Black) keep the height O(log n), so they guarantee O(log n) even in the worst case.
   - Inorder traversal of a BST gives the keys in sorted (increasing) order.

   </details>

39. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) The left child is always lesser than its parent  
   B) The right child is always greater than its parent  
   C) The left and right subtrees should also be binary search trees  
   D) In order sequence gives decreasing order of elements

   answer: D — In order sequence gives decreasing order of elements  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) In order sequence gives decreasing order of elements.** This statement is false, because the inorder traversal of a BST gives the keys in **increasing** (ascending) order.

   A **Binary Search Tree (BST)** follows three rules at every node: the left child (and the whole left subtree) holds smaller keys, the right child (and the whole right subtree) holds larger keys, and both subtrees are themselves BSTs. **Inorder traversal** visits Left → Root → Right. Since everything on the left is smaller and everything on the right is larger, this order visits the keys from smallest to largest.

   For the BST below, inorder gives 1, 3, 4, 6, 7, 8, 10, 13, 14 — increasing order.

   ![A binary search tree with root 8, left subtree 3 with children 1 and 6 (6 has children 4 and 7), and right subtree 10 with child 14 and grandchild 13](images/data-structure-bst-8-3-10-example.png)
   *Figure: A binary search tree whose inorder traversal is 1 3 4 6 7 8 10 13 14. Source: Wikimedia Commons.*

   **Why the other options are wrong (they are all true statements):**
   - **A)** The left child is smaller than its parent — this is the BST rule.
   - **B)** The right child is greater than its parent — also the BST rule.
   - **C)** Both left and right subtrees must also be BSTs — true; the rule applies at every node.

   **Remember for the exam:**
   - Inorder of a BST = sorted ascending order. Reverse inorder (Right → Root → Left) = descending order.
   - The smallest key is the leftmost node; the largest key is the rightmost node.
   - A BST normally does not allow duplicate keys.
   - Preorder (Root → Left → Right) is used to copy a tree; postorder (Left → Right → Root) is used to delete a tree.

   </details>

40. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) The left child is always lesser than its parent  
   (b) The right child is always greater than its parent  
   (c) The left and right subtrees should also be binary search trees  
   (d) Either the left or the right subtree should be a binary search tree, but not both

   answer: d — Either the left or the right subtree should be a binary search tree, but not both  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Either the left or the right subtree should be a binary search tree, but not both.** This is false, because in a BST **both** subtrees of every node must themselves be BSTs.

   A **Binary Search Tree (BST)** is defined recursively. For every node: all keys in its left subtree are smaller, all keys in its right subtree are larger, and the left and right subtrees are BSTs too. "Recursively" means the same rule is checked again at each child, then at each grandchild, all the way down. If even one subtree breaks the rule, the whole tree is not a BST. So a statement saying "only one of the subtrees is a BST" contradicts the definition.

   ![Three valid binary search trees: a full tree rooted at 8, a single node 10, and a left-skewed chain 10-5-2-1](images/data-structure-valid-bst-examples.webp)
   *Figure: Examples of valid BSTs — even a single node or a skewed chain is a BST. Source: GeeksforGeeks.*

   **Why the other options are wrong (they are true statements):**
   - **(a)** Left child smaller than parent — a basic BST rule.
   - **(b)** Right child greater than parent — a basic BST rule.
   - **(c)** Both subtrees must be BSTs — exactly the recursive definition.

   **Remember for the exam:**
   - Inorder traversal of a BST gives keys in increasing order — a quick way to check if a tree is a BST.
   - Checking only "left child < parent < right child" is not enough; every key in the whole left subtree must be smaller than the node.
   - An empty tree and a single-node tree are both valid BSTs.
   - Search/insert/delete: O(log n) on average, O(n) in the worst case (skewed tree).

   </details>

41. **Using —— order we can delete tree nodes in such a way that a child node is deleted before its parent.** *[49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Pre  
   (b) Post  
   (c) In  
   (d) None

   answer: b — Post  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Post.** Postorder traversal visits both children before the parent, so when it is used for deletion, every child is deleted before its parent.

   **Traversal** means visiting every node of a tree once. The three depth-first orders differ only in *when* the root is visited:
   - **Preorder:** Root → Left → Right
   - **Inorder:** Left → Root → Right
   - **Postorder:** Left → Right → Root

   To free a tree's memory safely, a node must not be deleted while we still need its pointers to reach its children. Postorder solves this: it finishes the whole left subtree and the whole right subtree first, and only then deletes the node. If we deleted the root first (preorder), we would lose the links to its children and leak their memory.

   ![A binary tree 1 with children 2 and 3, and leaves 4, 5, 6, 7, with its inorder, preorder, postorder and level-order sequences](images/data-structure-tree-traversals-example.webp)
   *Figure: Postorder for this tree is 4 5 2 6 7 3 1 — the root 1 comes last. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Pre** — the parent is visited first, so it would be deleted before its children.
   - **(c) In** — the parent is visited between its two subtrees, so it is deleted before its right subtree.
   - **(d) None** — wrong, because postorder does the job.

   **Remember for the exam:**

   | Traversal | Order | Common use |
   |---|---|---|
   | Preorder | Root, Left, Right | Copy a tree; get prefix expression |
   | Inorder | Left, Root, Right | Sorted order from a BST; infix expression |
   | Postorder | Left, Right, Root | Delete a tree; postfix expression |
   | Level order | Level by level (uses a queue) | BFS, print by levels |

   </details>

42. **Which one is true for a B + tree?** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) Internal nodes store only actual data  
   (b) Leaf nodes store actual data  
   (c) Does not maintain sorted data  
   (d) Retrieval of data is slower

   answer: b — Leaf nodes store actual data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Leaf nodes store actual data.** In a B+ tree, all data records (or pointers to them) are kept in the leaf nodes; internal nodes keep only keys that guide the search.

   A **B+ tree** is a balanced, multi-way search tree used by databases and file systems for indexing. It has two kinds of nodes:
   - **Internal nodes** hold only keys and child pointers. They work like signposts that tell the search which way to go.
   - **Leaf nodes** hold the keys together with the actual data (or pointers to the records). All leaves are at the same level, are kept in sorted order, and are linked to the next leaf like a linked list.

   Because internal nodes carry no data, many keys fit in one node, so the tree stays short and few disk reads are needed. Because the leaves are sorted and linked, a range query ("all keys from 20 to 60") just walks along the leaf chain.

   ![A B+ tree with root keys 30, 50, 70 and four sorted leaf nodes 10-28, 31-48, 51-68 and 71-92](images/data-structure-b-plus-tree-sorted-leaves.webp)
   *Figure: A B+ tree — the root only guides the search; all keys live in the sorted leaves. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a)** Internal nodes store only keys for guiding the search, not actual data.
   - **(c)** A B+ tree always keeps its keys in sorted order.
   - **(d)** Retrieval is fast (O(log n) with very few disk reads), not slow.

   **Remember for the exam:**

   | Feature | B-tree | B+ tree |
   |---|---|---|
   | Where data is stored | Internal and leaf nodes | Only leaf nodes |
   | Leaves linked? | No | Yes (linked list of leaves) |
   | Range / sequential access | Slower | Fast |
   | Search ends at | Any node | Always a leaf |
   | Main use | General search trees | Database and file-system indexing |

   </details>

43. **In an array-based implementation of a complete binary tree, what is the index of the left child of a node at index i (assuming zero-based indexing)?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) 2i  
   (b) 2i + 1  
   (c) i + 1  
   (d) i - 1

   answer: b — 2i + 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2i + 1.** With zero-based indexing, the root is at index 0, its left child at 1 and right child at 2, so the left child of node i is always at 2i + 1.

   A **complete binary tree** is a binary tree in which every level is fully filled, except possibly the last, and the last level is filled from left to right. Because it has no gaps, we can store it in an array level by level (top to bottom, left to right) and find any child or parent with simple arithmetic — no pointers needed.

   Check with the figure: A is at 0, so its children are at 2·0+1 = 1 (B) and 2·0+2 = 2 (D). B is at 1, so its children are at 3 (E) and 4 (F). D is at 2, so its left child is at 5 (G).

   ![A complete binary tree A, B, D, E, F, G and the same tree stored in an array at indexes 0 to 5](images/data-structure-complete-binary-tree-array.png)
   *Figure: A complete binary tree stored level by level in an array. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 2i** — this is the left child only with **one-based** indexing (root at index 1).
   - **(c) i + 1** — this is just the next array cell, not the child.
   - **(d) i − 1** — this points backwards; it is not the child or the parent.

   **Remember for the exam:**

   | Relation | 0-based (root at 0) | 1-based (root at 1) |
   |---|---|---|
   | Left child | 2i + 1 | 2i |
   | Right child | 2i + 2 | 2i + 1 |
   | Parent | floor((i − 1) / 2) | floor(i / 2) |

   - A binary heap uses exactly this array layout.
   - Leaves of a complete tree with n nodes (0-based) are at indexes floor(n/2) to n − 1.

   </details>

## Data Structure Basics (28)

1. **Which of the following is a non linear data structure?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Array  
   (b) Graph  
   (c) Queue  
   (d) Linked list

   answer: b — Graph  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Graph.** In a graph, a node can connect to many other nodes in any pattern, so its elements do not form one single sequence — that makes it non-linear.

   A **linear data structure** keeps its elements in a single line: each element has at most one element before it and one after it, so you can visit all of them in one pass. A **non-linear data structure** arranges elements on several levels or in a network, where one element can be linked to many others. A **graph** is a set of vertices (nodes) joined by edges, and each vertex can have any number of neighbours, so it is non-linear.

   ![Classification of data structures: linear (array, stack, queue, linked list) and non-linear (graphs, trees)](images/data-structure-linear-vs-non-linear.png)
   *Figure: Linear vs non-linear data structures. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Array** — elements sit one after another in memory; linear.
   - **(c) Queue** — elements wait in a single line (FIFO); linear.
   - **(d) Linked list** — each node points to the next one, forming a chain; linear.

   **Remember for the exam:**

   | Linear | Non-linear |
   |---|---|
   | Array, string, stack, queue, linked list | Tree, graph, heap, trie |
   | Single level | Multiple levels / network |
   | All elements visited in one run | Cannot be visited in one simple run |
   | Easier to implement | Harder to implement |

   </details>

2. **Which data Structure is suitable to represent hierarchical relationship between elements?** *[NPCBL 2023 nipu bhai mcq 98], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Tree

   answer: d — Tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Tree.** A tree has one root and parent–child links, so it naturally shows a hierarchy — one item above, several items below.

   A **hierarchical relationship** is a "boss–subordinate" or "folder–subfolder" kind of link, where each item has one parent and can have many children. A **tree** is built exactly this way: the top node is the **root**, every other node has exactly one **parent**, a node can have many **children**, and nodes with no children are **leaves**. Real examples are a computer's folder structure, an organisation chart, the HTML DOM, and a family tree.

   **Why the other options are wrong:**
   - **(a) Stack** — a linear list where you add and remove only at the top (LIFO); no parent–child idea.
   - **(b) Queue** — a linear list where you add at the rear and remove at the front (FIFO).
   - **(c) List** — a simple sequence; each element has just one next element.

   **Remember for the exam:**
   - Hierarchy → **Tree**. Network / many-to-many links (roads, social network) → **Graph**.
   - Undo / function calls / expression evaluation → **Stack**. Scheduling / BFS / printer jobs → **Queue**.
   - A tree with n nodes has exactly n − 1 edges and no cycles.
   - Database indexes use B-trees / B+ trees; dictionaries / autocomplete use a **trie**.

   </details>

3. **Which of the data structure is linear type?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) Tree  
   b) Binary Tree  
   c) Queue  
   d) Graph

   answer: c — Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Queue.** A queue stores elements one after another in a single line, so it is a linear data structure.

   In a **linear data structure**, each element has at most one element before it and one after it, so all elements can be visited in a single pass. A **queue** works like a line of people at a ticket counter: new elements join at the **rear** and leave from the **front**. This rule is called **FIFO** (First In, First Out). Since the elements form one straight sequence, a queue is linear.

   **Why the other options are wrong:**
   - **a) Tree** — elements are arranged on several levels (parent–child), so it is non-linear.
   - **b) Binary Tree** — a tree where each node has at most two children; still non-linear.
   - **d) Graph** — vertices can connect to many others in any pattern; non-linear.

   **Remember for the exam:**
   - Linear: array, string, linked list, stack, queue, deque.
   - Non-linear: tree, binary tree, BST, heap, graph, trie.
   - Queue operations: **enqueue** (insert at rear) and **dequeue** (remove from front).
   - Variants of queue: circular queue, deque (double-ended), priority queue.

   </details>

4. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) various type data  
   B) Only pointer type data  
   C) Classes data  
   D) Same type many data

   answer: D — Same type many data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Same type many data.** An array is a collection of many elements that are all of the **same data type**, stored in contiguous (side-by-side) memory locations.

   An **array** keeps its elements in one continuous block of memory. Because every element is the same type, every element has the same size. So the computer can find any element directly with a formula: address of `A[i]` = base address + i × (size of one element). This is why arrays give **O(1) random access** by index. For example, `int marks[5];` holds five integers and nothing else.

   **Why the other options are wrong:**
   - **A) various type data** — mixing types (int, char, float) together is done with a **structure** (`struct`) or class, not an array.
   - **B) Only pointer type data** — an array *can* hold pointers, but it is not limited to them; it can hold int, char, float, etc.
   - **C) Classes data** — an array can hold objects of one class, but "classes data" does not describe what an array is.

   **Remember for the exam:**
   - Array = homogeneous (same type) + contiguous memory + fixed size (in C).
   - Structure = heterogeneous (different types grouped together).
   - Indexing starts at 0 in C, C++, Java and Python.
   - Access by index: O(1). Insert or delete in the middle: O(n), because elements must be shifted.

   </details>

5. **LIFO data structure কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) File  
   D) কোনটি নয়

   answer: B — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Stack.** A stack follows LIFO (Last In, First Out): the element added last is the first one removed.

   A **stack** is like a pile of plates. You put a new plate on the top (**push**) and you also take a plate from the top (**pop**). So the plate you put last is the first one you take out. The only open end of a stack is called its **top**.

   ![A stack with A, B, C: push places C on top, and pop removes C first](images/data-structure-stack-push-pop-lifo.webp)
   *Figure: Push and pop both happen at the top of the stack, giving LIFO order. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **A) Queue** — follows FIFO (First In, First Out): the first element added is the first removed.
   - **C) File** — a file is a storage unit on disk, not a LIFO data structure.
   - **D) কোনটি নয় (none of these)** — wrong, because the stack is LIFO.

   **Remember for the exam:**

   | | Stack | Queue |
   |---|---|---|
   | Order | LIFO | FIFO |
   | Insert | push (at top) | enqueue (at rear) |
   | Delete | pop (from top) | dequeue (from front) |
   | Uses | function calls, recursion, undo, expression evaluation, DFS | CPU scheduling, printer queue, BFS |

   - Trying to pop from an empty stack = **underflow**; pushing onto a full stack = **overflow**.

   </details>

6. **Linked list এ ন্যূনতম দুইটি field থাকে। একটি হচ্ছে data field, তবে অন্যটি কি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Pointer to char  
   B) Node  
   C) Pointer to node  
   D) Null

   answer: C — Pointer to node  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Pointer to node.** Each linked-list node has a **data** field and a **link** field, and the link field is a pointer that holds the address of the next node.

   A **linked list** is a chain of nodes that are not stored side by side in memory. To keep the chain together, every node remembers where the next node is. So a node of a singly linked list has two parts: the data it stores, and a pointer to the next node of the same type. The last node's pointer is `NULL`, which marks the end of the list.

   ```c
   struct Node {
       int data;
       struct Node *next;
   };
   ```

   Here `next` is a "pointer to node" — a pointer to another `struct Node`.

   **Why the other options are wrong:**
   - **A) Pointer to char** — a char pointer cannot point to the next node; it points to a character.
   - **B) Node** — a node cannot contain a whole node inside itself; it stores only the address of the next node.
   - **D) Null** — NULL is just the *value* stored in the last node's pointer, not the name of the field.

   **Remember for the exam:**
   - Singly linked list node: data + next.
   - Doubly linked list node: prev + data + next (three fields).
   - Circular linked list: the last node points back to the first node instead of NULL.
   - The first node is reached through a `head` pointer; access to the k-th node is O(n).

   </details>

7. **নিচের কোনটি একটি valid postfix expression?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) a*b(c+d)  
   B) abc*+de-+  
   C) +ab  
   D) a+b-c

   answer: B — abc*+de-+  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) abc*+de-+.** In postfix (Reverse Polish) notation every operator comes **after** its two operands, and this expression evaluates cleanly on a stack, leaving exactly one result.

   **Postfix notation** writes an operator after its operands: `a+b` becomes `ab+`. It needs no brackets. To check or evaluate it, scan left to right with a **stack**: push each operand; when you meet an operator, pop the top two values, apply the operator, and push the result. The expression is valid if every operator finds two operands and exactly one value is left at the end.

   | Symbol read | Action | Stack after |
   |---|---|---|
   | a, b, c | push | a, b, c |
   | * | pop c, b → push (b*c) | a, (b*c) |
   | + | pop → push a+(b*c) | (a+b*c) |
   | d, e | push | (a+b*c), d, e |
   | - | pop e, d → push (d-e) | (a+b*c), (d-e) |
   | + | pop → push final result | (a+b*c)+(d-e) |

   One value is left, so the expression is valid. Its infix form is `a + b*c + (d - e)`.

   **Why the other options are wrong:**
   - **A) a*b(c+d)** — has brackets and operators between operands; it is an (incomplete) infix form.
   - **C) +ab** — operator comes first; that is **prefix** (Polish) notation.
   - **D) a+b-c** — operators sit between operands; that is **infix** notation.

   **Remember for the exam:**
   - Infix: `a+b` · Prefix: `+ab` · Postfix: `ab+`.
   - Postfix and prefix need no brackets and no precedence rules.
   - Converting infix to postfix and evaluating postfix both use a **stack**, in O(n) time.

   </details>

8. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 111]*  
   (a) various type data  
   (b) Only pointer type data  
   (c) Same type many data  
   (d) Classes data

   answer: c — Same type many data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Same type many data.** An array stores many values of one single data type in contiguous (side-by-side) memory locations.

   An **array** is a fixed-size collection of **homogeneous** elements — "homogeneous" means all elements are of the same type, such as all `int` or all `char`. Because every element has the same size and they sit next to each other, the address of any element can be calculated directly from its index. That is why `A[i]` is reached in O(1) time.

   ```c
   int roll[4] = {11, 12, 13, 14};
   ```

   **Why the other options are wrong:**
   - **(a) various type data** — grouping different types together is the job of a `struct` (structure) or class.
   - **(b) Only pointer type data** — an array can hold pointers, but also int, float, char and so on.
   - **(d) Classes data** — not a definition of an array; an array may hold objects, but always of one type.

   **Remember for the exam:**
   - Array: homogeneous, contiguous, fixed size (in C), index from 0.
   - Structure: heterogeneous (mixed types).
   - Address of `A[i]` = base address + i × size of one element.
   - Access O(1); insertion or deletion in the middle O(n) because of shifting.

   </details>

9. **নিচের কোনটি দিয়ে Graph represent করা যায়?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Adjacency list  
   D) Pointer

   answer: C — Adjacency list  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Adjacency list.** A graph is stored in memory either as an **adjacency matrix** or as an **adjacency list**; of the options, only the adjacency list is a graph representation.

   A **graph** is a set of vertices (nodes) joined by edges. To store it, we must remember which vertex is connected to which.
   - An **adjacency list** keeps, for every vertex, a list of its neighbouring vertices. For example, if vertex 0 is joined to 1 and 4, then list[0] = {1, 4}. It uses O(V + E) space, where V is the number of vertices and E the number of edges, so it is best for **sparse** graphs (few edges).
   - An **adjacency matrix** is a V × V table where cell [i][j] is 1 if there is an edge from i to j, else 0. It uses O(V²) space, but checking one edge takes O(1).

   **Why the other options are wrong:**
   - **A) Queue** — used *inside* BFS (breadth-first search) to visit a graph, but it does not store the graph.
   - **B) Stack** — used *inside* DFS (depth-first search), not to represent the graph.
   - **D) Pointer** — pointers may be used to build the lists, but "pointer" by itself is not a graph representation.

   **Remember for the exam:**

   | | Adjacency matrix | Adjacency list |
   |---|---|---|
   | Space | O(V²) | O(V + E) |
   | Check if edge (u, v) exists | O(1) | O(degree of u) |
   | Best for | Dense graphs | Sparse graphs |

   - BFS uses a **queue**; DFS uses a **stack** (or recursion).
   - Other representations: incidence matrix, edge list.

   </details>

10. **The maximum number of binary trees that can be formed with three unlabeled nodes is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) 1  
   B) 3  
   C) 5  
   D) 4

   answer: C — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) 5.** The number of different binary tree shapes with n unlabeled nodes is the n-th **Catalan number**, and for n = 3 it is 5.

   **Unlabeled** means the nodes have no names, so only the *shape* of the tree matters. The formula is:

   C(n) = (2n)! / ((n + 1)! × n!)

   For n = 3: C(3) = 6! / (4! × 3!) = 720 / (24 × 6) = 720 / 144 = **5**.

   You can also list them. Put one node at the root; the other two nodes are split between the left and right subtrees:
   - 2 on the left, 0 on the right → 2 shapes (left-left chain, left-right zigzag)
   - 1 on the left, 1 on the right → 1 shape (a balanced tree)
   - 0 on the left, 2 on the right → 2 shapes (right-right chain, right-left zigzag)

   Total = 2 + 1 + 2 = 5.

   ```text
       o        o        o        o          o
      /        /        / \        \          \
     o        o        o   o        o          o
    /          \                     \        /
   o            o                     o      o
   ```

   **Why the other options are wrong:**
   - **A) 1, B) 3, D) 4** — they miss some of the five shapes shown above.

   **Remember for the exam:**

   | n (nodes) | 1 | 2 | 3 | 4 | 5 |
   |---|---|---|---|---|---|
   | Unlabeled binary trees (Catalan) | 1 | 2 | 5 | 14 | 42 |
   | Labeled binary trees = Catalan × n! | 1 | 4 | 30 | 336 | 5040 |

   - The number of different BSTs with n distinct keys is also the Catalan number (5 for 3 keys).
   - Labeled trees (any shape, not only binary) with n nodes: n^(n−2) (Cayley's formula).

   </details>

11. **Which of the following data structure is non-linear type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) Strings  
   B) Lists  
   C) Stacks  
   D) None of these

   answer: D — None of these  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None of these.** Strings, lists and stacks all keep their elements in one single sequence, so all three are linear; none of them is non-linear.

   A **non-linear data structure** arranges elements on several levels or as a network, so one element can be connected to many others — trees and graphs are the standard examples. A **linear data structure** stores elements one after another, each with at most one previous and one next element.
   - A **string** is a sequence of characters, usually stored as a character array — linear.
   - A **list** (array list or linked list) holds items in order — linear.
   - A **stack** holds items in a single pile with access at the top — linear.

   Since none of A, B, C is non-linear, the answer is "None of these".

   **Why the other options are wrong:**
   - **A) Strings** — a straight sequence of characters; linear.
   - **B) Lists** — a straight sequence of items; linear.
   - **C) Stacks** — a straight pile with one open end (LIFO); linear.

   **Remember for the exam:**
   - Linear: array, string, linked list, stack, queue, deque.
   - Non-linear: tree, binary tree, BST, heap, graph, trie.
   - Linear structures can be traversed in one pass; non-linear ones need tree/graph traversals (DFS, BFS).

   </details>

12. **Which data structure required evaluating a postfix expression is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Link List  
   D) Array

   answer: B — Stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Stack.** To evaluate a postfix expression, operands are pushed onto a stack and each operator pops the top two operands, so a stack is required.

   In **postfix** notation, the operator comes after its operands, e.g. `2 3 4 * +`. The algorithm scans left to right:
   - If the symbol is an operand (number), **push** it.
   - If it is an operator, **pop** two values, apply the operator (second popped value op first popped value), and **push** the result.
   - At the end, the single value left on the stack is the answer.

   Example `2 3 4 * +`: push 2, 3, 4 → `*` pops 4 and 3, pushes 12 → `+` pops 12 and 2, pushes 14. Answer = 14. Each symbol is handled once, so the time is O(n).

   **Why the other options are wrong:**
   - **A) Queue** — FIFO order would give the oldest operand, not the most recent ones the operator needs.
   - **C) Link List** — can be used to *build* a stack, but the required behaviour is the stack (LIFO).
   - **D) Array** — same: it can store a stack, but the data structure the algorithm needs is a stack.

   **Remember for the exam:**
   - Infix → postfix conversion: uses a stack (for operators).
   - Postfix evaluation: uses a stack (for operands).
   - Prefix evaluation: also a stack, but scan **right to left**.
   - Other stack uses: function calls / recursion, undo, bracket matching, DFS, backtracking.

   </details>

13. **Which following data structure is linear type?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Strings  
   B) Lists  
   C) Queue  
   D) All of above

   answer: D — All of above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) All of above.** Strings, lists and queues all store their elements one after another in a single sequence, so every one of them is linear.

   A **linear data structure** is one where each element has at most one element before it and one after it, so you can visit all elements in one straight pass.
   - A **string** is a sequence of characters (stored like a char array).
   - A **list** (array list or linked list) keeps items in order.
   - A **queue** keeps items in a line, adding at the rear and removing from the front (FIFO).

   All three fit the definition, so "All of above" is correct.

   **Why the other options are wrong:**
   - **A) Strings, B) Lists, C) Queue** — each is correct on its own, but choosing only one ignores that the other two are linear as well.

   **Remember for the exam:**
   - Linear: array, string, linked list, stack, queue, deque.
   - Non-linear: tree, graph, heap, trie.
   - Linear structures sit on a single level; non-linear ones have multiple levels or many-to-many links.

   </details>

14. **An array contains the following letters, Color = {E, L, E, C, T, I, O, N}. The value of the variable, E=3, Color[E] points to which value?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) E  
   B) C  
   C) T  
   D) 1

   answer: B — C  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) C.** Array indexes start at 0, so `Color[3]` is the fourth element of {E, L, E, C, T, I, O, N}, which is **C**.

   In C, C++, Java and most languages, the first element of an array is at index **0**. The variable `E` holds the value 3, so `Color[E]` means `Color[3]`.

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   |---|---|---|---|---|---|---|---|---|
   | Value | E | L | E | **C** | T | I | O | N |

   ```c
   char Color[] = {'E','L','E','C','T','I','O','N'};
   int E = 3;
   printf("%c", Color[E]);   /* prints C */
   ```

   Note: if a textbook used one-based indexing (first element at index 1), `Color[3]` would be E. The standard zero-based answer is C.

   **Why the other options are wrong:**
   - **A) E** — that is the letter at index 0 or 2 (or index 3 under one-based counting), not index 3 in zero-based counting.
   - **C) T** — T is at index 4.
   - **D) 1** — the array holds letters, not numbers; the value at an index is a letter.

   **Remember for the exam:**
   - An array of n elements has indexes 0 to n − 1.
   - `A[i]` is the (i + 1)-th element.
   - Address of `A[i]` = base address + i × size of one element.
   - Accessing `A[n]` is out of bounds.

   </details>

15. **The term push and pop related to -** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Array  
   B) list  
   C) stack  
   D) all of this

   answer: C — stack  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) stack.** Push and pop are the two basic operations of a stack: push adds an element on top, pop removes the top element.

   A **stack** is a linear data structure that follows **LIFO** (Last In, First Out). All insertions and deletions happen at one end only, called the **top**.
   - **push(x):** place x on the top of the stack.
   - **pop():** remove and return the top element.
   - **peek()/top():** look at the top element without removing it.
   - **isEmpty():** check whether the stack is empty.

   All of these take O(1) time.

   **Why the other options are wrong:**
   - **A) Array** — elements are accessed by index; its basic operations are read/write at an index, not push/pop. An array can be *used to build* a stack.
   - **B) list** — lists talk about insert and delete at any position.
   - **D) all of this** — push/pop are the defining terms of a stack only.

   **Remember for the exam:**
   - Stack → push / pop, LIFO. Queue → enqueue / dequeue, FIFO.
   - Pop on an empty stack = **underflow**; push on a full stack = **overflow**.
   - Stack uses: function calls and recursion, undo/redo, bracket matching, infix-to-postfix conversion, DFS.

   </details>

16. **The operation of processing each element in the list is known as-----** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) Sorting  
   B) Merging  
   C) Inserting  
   D) Traversal

   answer: D — Traversal  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Traversal.** Traversal means visiting every element of a data structure exactly once so that it can be processed (printed, counted, updated and so on).

   **Traversing** a list means starting at the first element and moving to each next element until the end. For an array, a simple loop from index 0 to n − 1 does it; for a linked list, we start at `head` and follow the `next` pointers until we reach `NULL`. It takes O(n) time because each element is visited once.

   ```c
   for (int i = 0; i < n; i++)
       printf("%d ", A[i]);   /* traversal of an array */
   ```

   **Why the other options are wrong:**
   - **A) Sorting** — arranging elements in a certain order (ascending or descending).
   - **B) Merging** — combining two lists (often sorted) into one.
   - **C) Inserting** — adding a new element to the structure.

   **Remember for the exam — basic data-structure operations:**

   | Operation | Meaning |
   |---|---|
   | Traversal | Visit each element once |
   | Searching | Find the location of a given element |
   | Insertion | Add a new element |
   | Deletion | Remove an element |
   | Sorting | Arrange elements in order |
   | Merging | Combine two lists into one |

   - Tree traversals: preorder, inorder, postorder, level order. Graph traversals: BFS and DFS.

   </details>

17. **Which of the following data structure are index structures?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) linear array  
   B) link list  
   C) both a and b  
   D) none

   answer: A — linear array  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) linear array.** A linear array is an indexed structure: any element can be reached directly by its index, like `A[5]`, in O(1) time. A linked list has no index.

   An **index structure** (indexed structure) is one where each element has a position number, its **index**, and you can jump straight to any position. In a **linear array**, the elements sit side by side in memory, so the computer calculates the address directly: address of `A[i]` = base address + i × element size. That is called **random access**.

   A **linked list** works differently. Its nodes are scattered in memory, and each node only knows where the next node is. To reach the 5th node you must start at `head` and follow 4 links. This is **sequential access**, O(n) time, so a linked list is not an indexed structure.

   **Why the other options are wrong:**
   - **B) link list** — accessed by following pointers from the head, not by index.
   - **C) both a and b** — wrong because the linked list is not indexed.
   - **D) none** — wrong because the linear array is indexed.

   **Remember for the exam:**

   | | Array | Linked list |
   |---|---|---|
   | Access | Random, by index, O(1) | Sequential, O(n) |
   | Memory | Contiguous | Scattered nodes linked by pointers |
   | Size | Fixed (in C) | Grows and shrinks at run time |
   | Insert/delete in middle | O(n), needs shifting | O(1) once the position is known |

   </details>

18. **Which one is less costly for insertion at a particular position?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) Array  
   B) Queue  
   C) Link List  
   D) Stack

   answer: C — Link List  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Link List.** Inserting into a linked list at a known position only changes two pointers, while an array must shift every later element one place to make room.

   In an **array**, elements sit next to each other in memory. To insert a new value at position k, every element from k to the end must move one step to the right first. In the worst case (insert at the front) that is n moves, so the cost is **O(n)**. A fixed-size array may also be full.

   In a **linked list**, nodes are joined by pointers. To insert a new node after a node `p`, you only do:

   ```c
   newNode->next = p->next;
   p->next = newNode;
   ```

   No other element moves, so the insertion itself is **O(1)**. (Finding the position may still need a walk from the head.)

   **Why the other options are wrong:**
   - **A) Array** — needs shifting of elements, O(n).
   - **B) Queue** — only allows insertion at the rear, not at any chosen position.
   - **D) Stack** — only allows insertion at the top, not at any chosen position.

   **Remember for the exam:**

   | Operation | Array | Linked list |
   |---|---|---|
   | Access k-th element | O(1) | O(n) |
   | Insert / delete at the front | O(n) | O(1) |
   | Insert / delete at a known middle position | O(n) | O(1) |
   | Extra memory | None | One pointer per node |

   - Frequent access → use an array. Frequent insertion/deletion → use a linked list.

   </details>

19. **Link List can be implemented by using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   A) Array  
   B) Pointer  
   C) Both A and B  
   D) None of above

   answer: C — Both A and B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Both A and B.** A linked list is usually built with pointers to dynamically created nodes, but it can also be built inside an array, where each element stores an array index as its "next" link.

   **Pointer implementation (dynamic):** each node is created at run time with `malloc` (C) or `new` (C++/Java), and stores its data plus a pointer to the next node. The list can grow as long as memory is available.

   **Array implementation (static):** we take an array of nodes, and each node stores its data and the **index** of the next node instead of a memory address. A special value such as −1 means "no next node" (like NULL). This is useful when a language has no pointers, or when we want to manage memory ourselves.

   ```c
   struct Node { int data; int next; };   /* next = index of next node */
   struct Node pool[100];
   ```

   **Why the other options are wrong:**
   - **A) Array** — correct by itself, but it ignores the more common pointer method.
   - **B) Pointer** — correct by itself, but it ignores the array method.
   - **D) None of above** — wrong, because both methods work.

   **Remember for the exam:**
   - Stacks and queues can also be implemented using either an array or a linked list.
   - Dynamic (pointer) linked list: size changes at run time, extra memory for each pointer.
   - Static (array) linked list: size is limited by the array, links are indexes, end marker is often −1.
   - Singly linked node: data + next. Doubly linked node: prev + data + next.

   </details>

20. **Which data structure is used for indexing?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) Binary tree  
   B) B+ tree  
   C) Stack  
   D) Link List

   answer: B — B+ tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) B+ tree.** Databases and file systems use the B+ tree for indexing, because it stays short and balanced and keeps all keys in sorted, linked leaf nodes.

   An **index** is an extra structure that lets a database find a row quickly without reading the whole table, like the index at the back of a book. A **B+ tree** is a balanced multi-way search tree:
   - Each node can hold many keys, so the tree is very short (often 3–4 levels even for millions of rows). Fewer levels means fewer disk reads.
   - Internal nodes store only keys to guide the search; the leaf nodes store the keys with pointers to the actual records.
   - All leaves are at the same level, in sorted order, and linked to each other, so **range queries** (e.g. salary between 20,000 and 50,000) are fast.

   Search, insert and delete all take O(log n).

   **Why the other options are wrong:**
   - **A) Binary tree** — each node has at most two children, so the tree becomes tall and needs many disk reads; it is not kept balanced.
   - **C) Stack** — LIFO access only; it cannot search by key.
   - **D) Link List** — searching needs a full O(n) walk.

   **Remember for the exam:**
   - MySQL (InnoDB), PostgreSQL, Oracle and most file systems use B+ trees (or close variants) for indexes.
   - B-tree: data in all nodes. B+ tree: data only in leaves, leaves linked.
   - Hash index: very fast for exact match (=), but no range queries.
   - Clustered index decides the physical order of rows; a table can have only one.

   </details>

21. **Which of the following data structures is a linear type?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Strings  
   (b) Lists  
   (c) Queues  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) All of the above.** Strings, lists and queues all store their elements in a single sequence, so all three are linear data structures.

   A **linear data structure** keeps elements one after another, so each element has at most one previous and one next element, and all of them can be visited in one pass.
   - A **string** is a sequence of characters, stored like a character array.
   - A **list** (array list or linked list) keeps its items in a fixed order.
   - A **queue** is a line where items join at the rear and leave from the front (FIFO — First In, First Out).

   Since each of them is linear, the best answer is "All of the above".

   **Why the other options are wrong:**
   - **(a) Strings, (b) Lists, (c) Queues** — each one is linear, but picking only one leaves out the other two, which are also linear.

   **Remember for the exam:**

   | Linear | Non-linear |
   |---|---|
   | Array, string, linked list, stack, queue, deque | Tree, binary tree, BST, heap, graph, trie |
   | Single level | Multiple levels / network |
   | Traversed in one run | Needs DFS / BFS or tree traversals |

   </details>

22. **The Term push and Pop is related to the** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) Array  
   B) Lists  
   C) Stacks  
   D) All of the above

   answer: C — Stacks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Stacks.** Push (insert at the top) and pop (remove from the top) are the two basic operations of a stack.

   A **stack** is a linear data structure with only one open end, called the **top**. Elements are added and removed from that same end, so the last element pushed is the first one popped — this is **LIFO** (Last In, First Out). Think of a stack of books: you put a book on top and you take the top book off.

   Example: push 10, push 20, push 30 → pop gives 30, then 20, then 10.

   **Why the other options are wrong:**
   - **A) Array** — accessed by index; push/pop are not its basic operations (though an array can be used to build a stack).
   - **B) Lists** — general lists insert and delete at any position, not only at the top.
   - **D) All of the above** — push and pop belong to the stack specifically.

   **Remember for the exam:**

   | Structure | Insert | Delete | Order |
   |---|---|---|---|
   | Stack | push (top) | pop (top) | LIFO |
   | Queue | enqueue (rear) | dequeue (front) | FIFO |
   | Deque | both ends | both ends | either |

   - Stack underflow = pop on empty stack; overflow = push on full stack.
   - All stack operations (push, pop, peek) are O(1).

   </details>

23. **Which of the following data structure is non-linear type?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) String  
   B) Lists  
   C) Stacks  
   D) None

   answer: D — None  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None.** String, lists and stacks are all linear data structures, so none of them is non-linear.

   A **non-linear data structure** places elements on several levels or in a network, where one element can link to many others. The standard examples are **trees** and **graphs**. A **linear data structure** keeps elements in one sequence.
   - **String** — a sequence of characters; linear.
   - **Lists** — items kept one after another (array list or linked list); linear.
   - **Stacks** — items piled in one line, accessed at the top (LIFO); linear.

   **Why the other options are wrong:**
   - **A) String** — characters in a single row; linear.
   - **B) Lists** — elements in a single chain; linear.
   - **C) Stacks** — elements in a single pile; linear.

   **Remember for the exam:**
   - Non-linear: tree, binary tree, BST, AVL tree, heap, B-tree, trie, graph.
   - Linear: array, string, linked list, stack, queue, deque.
   - Tree = hierarchy (one parent per node); graph = network (any links, cycles allowed).

   </details>

24. **The operation of processing each element in the list is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Traversal  
   B) Merging  
   C) Inserting  
   D) Sorting

   answer: A — Traversal  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Traversal.** Processing each element of a list exactly once — for example, to print it or add it to a total — is called traversal.

   **Traversal** is the most basic operation on any data structure. For an array, it is a loop over indexes 0 to n − 1. For a linked list, it starts at the `head` node and follows the `next` pointers until it reaches `NULL`. Every element is visited once, so traversal takes O(n) time.

   ```c
   struct Node *p = head;
   while (p != NULL) {
       printf("%d ", p->data);
       p = p->next;
   }
   ```

   **Why the other options are wrong:**
   - **B) Merging** — combining two lists into one list.
   - **C) Inserting** — adding a new element.
   - **D) Sorting** — putting the elements in ascending or descending order.

   **Remember for the exam:**
   - Basic operations: traversal, searching, insertion, deletion, sorting, merging.
   - Linear search is a traversal that stops when the key is found.
   - Tree traversals: preorder, inorder, postorder (DFS) and level order (BFS).
   - Graph traversals: BFS uses a queue; DFS uses a stack.

   </details>

25. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 98]*  
   (a) linked list  
   (b) array  
   (c) graph  
   (d) None

   answer: c — graph  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) graph.** A graph is a *non-linear* data structure, because its elements are not arranged one after another in a single line.

   A **linear data structure** keeps its elements in a sequence. Every element has at most one element before it and one after it, so you can visit all of them in one straight pass. A **non-linear data structure** connects an element to many others, so the data spreads over several levels or forms a network. A **graph** is a set of *vertices* (points) joined by *edges* (links). One vertex can be linked to any number of other vertices, so there is no single "next" element.

   ![Data structures divided into linear (array, stack, queue, linked list) and non-linear (graphs, trees)](images/data-structure-linear-vs-non-linear.png)
   *Figure: Linear vs non-linear data structures. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) linked list** — nodes are joined one after another by pointers, so it is linear.
   - **(b) array** — elements sit side by side in memory, so it is linear.
   - **(d) None** — wrong, because graph is non-linear.

   **Remember for the exam**

   | Linear | Non-linear |
   |---|---|
   | Array, Stack, Queue, Linked List | Tree, Graph (also Heap, Trie — they are trees) |
   | Single level | Many levels / network |
   | Visited in one pass | Needs special traversal (BFS, DFS, inorder ...) |
   | Easier to implement | Harder to implement |

   </details>

26. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   A) Linked list  
   B) array  
   C) graph  
   D) None

   answer: C — graph  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) graph.** A graph is non-linear, because each vertex can connect to many other vertices instead of to just one "next" element.

   In a **linear** data structure the elements form a single sequence: first, second, third, and so on. An **array** stores them in neighbouring memory cells, and a **linked list** joins them with pointers, one node after another. A **graph** is made of *vertices* (nodes) and *edges* (connections). A vertex may have zero, one or many neighbours, so the data forms a network, not a line. That is why a graph is called **non-linear**.

   Why the other options are wrong:
   - **A) Linked list** — each node points to the next node, so the order is a single line. Linear.
   - **B) array** — elements are stored in a row with index 0, 1, 2 ... Linear.
   - **D) None** — wrong, because graph is not linear.

   **Remember for the exam**
   - Linear: array, linked list, stack, queue.
   - Non-linear: tree, graph.
   - A tree is a special graph: connected, with no cycle, and with exactly *n − 1* edges for *n* nodes.
   - Linear structures can be traversed in one run; non-linear ones need BFS / DFS or tree traversals.

   </details>

27. **To represent hierarchical relationship between element, which data Structure is suitable?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   A) Desuetude  
   B) Priority  
   C) Tree  
   D) Graph

   answer: C — Tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Tree.** A tree stores data in parent–child form, which is exactly what a *hierarchy* (levels of "above" and "below") means.

   A **tree** starts with one top node called the **root**. Each node can have **children** below it, and every node except the root has exactly one **parent** above it. A node with no children is a **leaf**. Because of this shape, a tree is the natural choice for any data with levels: a company's chain of command, folders inside folders in a file system, or the HTML DOM of a web page.

   ![A tree with root 15, internal nodes in grey and leaf nodes in green](images/data-structure-tree-root-internal-leaf-nodes.webp)
   *Figure: Root, internal nodes and leaf nodes of a tree. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) Desuetude** — this is an English word meaning "no longer in use". It is not a data structure.
   - **B) Priority** — a *priority queue* orders items by importance, not by parent–child levels.
   - **D) Graph** — a graph models general networks (roads, friendships) where links can form cycles and there is no single top. It has no built-in hierarchy.

   **Remember for the exam**
   - Root: top node, no parent. Leaf: node with no child.
   - A tree with *n* nodes has exactly *n − 1* edges.
   - Height of a tree = length of the longest path from the root to a leaf.
   - Hierarchy → Tree; network → Graph; FIFO → Queue; LIFO → Stack.

   </details>

28. **When a new data is inserted into a data structure, but there is no available space; this situation is usually called ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) underflow  
   B) overflow  
   C) houseful  
   D) saturated

   answer: B — overflow  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) overflow.** Trying to insert data into a structure that is already full, with no free space left, is called **overflow**.

   Many data structures, like an array-based stack or queue, have a fixed size. When every slot is used and the program still tries to add an item, there is nowhere to put it. This error condition is called **overflow**. The opposite case — trying to remove an item from a structure that is empty — is called **underflow**.

   Why the other options are wrong:
   - **A) underflow** — this happens on *deletion* from an *empty* structure, not on insertion into a full one.
   - **C) houseful** — not a data structure term.
   - **D) saturated** — used in electronics and chemistry, not as the standard name for this condition.

   **Remember for the exam**

   | Condition | When it happens | Stack check (array of size MAX) |
   |---|---|---|
   | Overflow | insert (push / enqueue) when full | `top == MAX - 1` |
   | Underflow | delete (pop / dequeue) when empty | `top == -1` |

   - A linked list overflows only when the system runs out of free memory (`malloc` returns `NULL`).
   - In a simple linear queue, "full" can be reported even when front slots are free; a **circular queue** fixes this waste.

   </details>

## Linked List (20)

1. **What is the term commonly used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 103], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O($n^2$)

   answer: a — O(1)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) O(1).** Inserting a new node at the beginning of a singly linked list (called **head insertion**) takes constant time, because only two pointers change, no matter how long the list is.

   A **singly linked list** is a chain of *nodes*. Each node holds some data and a pointer called `next` to the following node. The variable `head` points to the first node. To add a node at the front:

   ```c
   newNode->next = head;   /* new node points to the old first node */
   head = newNode;         /* head now points to the new node */
   ```

   We never walk through the list, so the work is the same for 5 nodes or 5 million nodes. Work that does not grow with the input size is written **O(1)**, or *constant time*. (The question says "term", but all the options are time complexities; the expected answer is O(1).)

   ![Inserting node 1 in front of the list 2, 3, 4 and moving head to it](images/data-structure-singly-linked-list-insert-at-front.webp)
   *Figure: Insertion at the beginning of a singly linked list. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) O(log n)** — needs halving the data each step, as in binary search. Not needed here.
   - **(c) O(n)** — that is the cost of inserting at the *end* when there is no tail pointer, because we must walk to the last node.
   - **(d) O(n²)** — far too slow for a single insertion.

   **Remember for the exam**

   | Operation on singly linked list | Time |
   |---|---|
   | Insert at beginning | O(1) |
   | Insert at end (no tail pointer) | O(n) |
   | Insert at end (with tail pointer) | O(1) |
   | Search / access k-th node | O(n) |
   | Delete first node | O(1) |

   </details>

2. **What is the time complexity used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n²)

   answer: a — O(1)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) O(1).** Adding a node at the start of a singly linked list changes only the new node's `next` pointer and the `head` pointer, so it takes constant time.

   In a singly linked list, `head` always points to the first node. To insert at the front, we make the new node point to the current first node, and then move `head` to the new node. These are two fixed steps. They do not depend on how many nodes the list has, so the time is **O(1)** (*constant time*). This is one big advantage of a linked list over an array: inserting at the front of an array needs every element shifted one place right, which is O(n).

   Why the other options are wrong:
   - **(b) O(log n)** — no halving of the data happens here.
   - **(c) O(n)** — this is for inserting at the end without a tail pointer, or at the front of an *array*.
   - **(d) O(n²)** — no nested loop is involved.

   **Remember for the exam**
   - Linked list: insert/delete at the **front** = O(1); **search** = O(n); **access k-th element** = O(n).
   - Array: access by index = O(1); insert/delete at the front = O(n) (shifting).
   - A **stack** built on a linked list pushes and pops at the head, so both are O(1).

   </details>

3. **What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) \Theta(n)  
   (b) \Theta(n \log n)  
   (c) \Theta(n^2)  
   (d) \Theta(1)

   answer: c — \Theta(n^2)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Θ(n²).** To keep the list sorted, each new element must be placed in its correct position, and finding that position may need a walk over all elements already in the list.

   A linked list has no *random access*: you cannot jump to the middle, so binary search is not possible. To insert the k-th element you start at `head` and move node by node until you find the right place. In the worst case (for example, the numbers arrive in increasing order, so each one goes to the end) you pass every node already stored.

   Step 1: 1st insert → 0 comparisons. 2nd → 1. 3rd → 2. ... n-th → n − 1.
   Step 2: Total = 0 + 1 + 2 + … + (n − 1) = n(n − 1)/2.
   Step 3: n(n − 1)/2 grows like n², so the worst case is **Θ(n²)**.

   *Θ (theta)* means the bound is tight: the time grows exactly like n², not slower and not faster.

   Why the other options are wrong:
   - **(a) Θ(n)** — that would need each insertion in O(1), which is only true when order does not matter (insert at head).
   - **(b) Θ(n log n)** — possible only if you first insert all items in any order and then sort once (for example with merge sort), not when the list stays sorted after every insertion.
   - **(d) Θ(1)** — impossible; just touching n elements already takes at least n steps.

   **Remember for the exam**

   | Task on a linked list | Worst case |
   |---|---|
   | Insert one item into a sorted list of size k | Θ(k) |
   | Build a sorted list by n such insertions | Θ(n²) |
   | Insert at head, order not needed | Θ(1) each, Θ(n) total |
   | Sort an existing list with merge sort | Θ(n log n) |
   | Search for a value | Θ(n) |

   </details>

4. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) \log(2*n)  
   (b) \frac{n}{2}  
   (c) n  
   (d) \log(2*n)-1

   answer: c — n  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) n.** A singly linked list can only be searched one node at a time from the head, so in the worst case all n nodes are compared.

   To search, we start at `head` and compare each node's data with the key, then follow the `next` pointer. We cannot jump to the middle, because nodes are scattered in memory and each node knows only where the next one is. The worst case happens when the key is in the **last** node, or is **not in the list at all**. Then every one of the n nodes is compared once, giving **n comparisons**, which is O(n). This is called **linear search**.

   Why the other options are wrong:
   - **(a) log(2n)** — logarithmic counts come from binary search, which needs random access (an array). Not possible here.
   - **(b) n/2** — this is close to the *average* number of comparisons when the key is present, not the worst case.
   - **(d) log(2n) − 1** — again a binary-search style count; does not apply.

   **Remember for the exam**

   | Search | Data needed | Worst-case comparisons |
   |---|---|---|
   | Linear search (list or array) | any order | n |
   | Linear search, average (key present) | any order | about n/2 |
   | Binary search | sorted **array** | about ⌈log₂(n + 1)⌉ |

   - Binary search on a linked list gives no speed-up, because reaching the middle node itself takes O(n).

   </details>

5. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is—[ 'n' দৈর্ঘ্যের একটি সিংগলি লিঙ্কড লিস্টে (Singly Linked List) কোনো নির্দিষ্ট উপাদান খোঁজার জন্য ওর্স্ট কেসে (Worst case) কতটি তুলনার প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) \\log_2 n  
   (b) n/2  
   (c) n  
   (d) \\log(2^\{\*n\}) - 1

   answer: c — n  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) n.** A singly linked list can only be walked one node at a time from the head, so in the worst case every one of the n nodes is compared.

   A *singly linked list* is a chain of nodes where each node stores data and a pointer to the next node. There is no index, so you cannot jump to the middle the way you can in an array. Searching therefore must be a *linear search*: start at the head, compare, move to `next`, compare again, and so on.

   The worst case happens when the wanted element is the **last** node or is **not in the list at all**. Then all n nodes are compared, so the worst-case cost is n comparisons, i.e. O(n). This is GATE CS 2002, and its key is n.

   Why the others are wrong:
   - **(a) $\log_2 n$:** the cost of *binary search*, which needs random access to the middle element; a linked list does not give that even when it is sorted.
   - **(b) n/2:** roughly the *average* number of comparisons when the element is present, not the worst case.
   - **(d) $\log(2^n) - 1$:** this simplifies to n − 1, which is one comparison short of the worst case.

   **Remember for the exam**

   | Operation | Array | Singly linked list |
   |---|---|---|
   | Access k-th element | O(1) | O(n) |
   | Search (unsorted) | O(n) | O(n) |
   | Search (sorted) | O(log n) with binary search | still O(n) |
   | Insert at head | O(n) | O(1) |
   | Delete given node pointer | O(n) | O(n) (need previous node) |

   </details>

6. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node Q from the list?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [nipu bhai mcq 104]*  
   (A) O(n)  
   (B) O(log2 n)  
   (C) O(logn)  
   (D) O(1)

   answer: D — O(1)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (D) O(1).** Because x is an *intermediate* node, it always has a next node. We copy that next node's data into x and then remove the next node, which takes constant time.

   Normally, to delete a node from a singly linked list, we change the `next` pointer of the node **before** it. With only a pointer `Q` to x, finding the node before x means walking from the head, which costs O(n). The *best known* algorithm avoids that walk:

   ```c
   struct node *temp = Q->next;   /* the node after x */
   Q->data = temp->data;          /* copy its data into x */
   Q->next = temp->next;          /* skip over temp */
   free(temp);                    /* delete temp */
   ```

   Now the list looks exactly as if x had been removed. Only a fixed number of steps are done, so the time is **O(1)**. The trick fails only for the **last** node (it has no next node), and the question rules that out by saying "intermediate".

   A note on ambiguity: this is a GATE 2004 question, and some answer keys give O(n) because they insist the original node object must be unlinked (which needs its predecessor). Most solutions accept O(1) as the best known method.

   Why the other options are wrong:
   - **(A) O(n)** — that is the cost of the simple method that searches for the previous node.
   - **(B) O(log₂ n)** and **(C) O(log n)** — no halving happens in a linked list; these are binary-search costs.

   **Remember for the exam**

   | Delete in a list | Singly linked | Doubly linked |
   |---|---|---|
   | Given pointer to the node (not last) | O(1) with copy trick | O(1) using `prev` |
   | Given pointer to the last node | O(n) | O(1) |
   | Given only the key (value) | O(n) | O(n) |
   | First node | O(1) | O(1) |

   </details>

7. **In a doubly linked list, the number of pointers affected for an insertion operation will be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

   answer: D — None of these  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (D) None of these.** Inserting a node in the middle of a doubly linked list changes **4** pointers, and 4 is not among the printed numbers.

   A **doubly linked list** is a list where every node has two pointers: `prev` (to the node before) and `next` (to the node after). Suppose we insert a new node N between node A and node B:

   ```c
   N->prev = A;      /* pointer 1 */
   N->next = B;      /* pointer 2 */
   A->next = N;      /* pointer 3 */
   B->prev = N;      /* pointer 4 */
   ```

   So 4 pointers are affected. At the very beginning or end of the list, one neighbour is missing, so 3 pointer fields are set (plus `head` or `tail` is moved). In every case the count is never 5, 0 or 1.

   ![Node 3 inserted between nodes 2 and 4; prev and next links redrawn on both sides](images/c-programming-doubly-linked-list-insert-after-node.webp)
   *Figure: Insertion after a given node in a doubly linked list. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(A) 5** — there are only two neighbours and two pointers in the new node, so at most 4 links change.
   - **(B) 0** — a new node must be linked in, so some pointers always change.
   - **(C) 1** — one pointer is not enough; both directions must be fixed.

   **Remember for the exam**

   | Insertion | Singly linked list | Doubly linked list |
   |---|---|---|
   | In the middle | 2 pointers | 4 pointers |
   | At the beginning | 2 (new `next` + head) | 3 + head |
   | Deletion in the middle | 1 pointer | 2 pointers |

   </details>

8. **The time required to search an element in a linked list of length n is-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) O (log n)  
   (B) O (n)  
   (C) O (1)  
   (D) O (n^2)

   answer: B — O (n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) O(n).** A linked list must be searched node by node from the head, so in the worst case all n nodes are checked.

   In an array, element i is found directly by its index. A linked list has no index. Each node only stores the address of the next node, so to reach a node you must follow the chain from the start. Searching for a value means comparing node 1, then node 2, and so on. If the value is at the end, or missing, you visit all n nodes. Time that grows in direct proportion to n is written **O(n)**, or *linear time*.

   Why the other options are wrong:
   - **(A) O(log n)** — this is binary search on a sorted *array*; a linked list cannot jump to the middle.
   - **(C) O(1)** — constant time is possible only for direct access, as with an array index or a hash table.
   - **(D) O(n²)** — a single search never needs a nested loop.

   **Remember for the exam**

   | Operation | Array | Linked list |
   |---|---|---|
   | Access k-th element | O(1) | O(n) |
   | Search a value | O(n) (O(log n) if sorted) | O(n) even if sorted |
   | Insert / delete at front | O(n) | O(1) |
   | Memory | contiguous, fixed size | scattered, grows as needed |

   </details>

9. **The minimum number of fields with each node of doubly linked list is** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) 1  
   (B) 2  
   (C) 3  
   (D) 4

   answer: C — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (C) 3.** Each node of a doubly linked list needs at least three fields: the **data**, a pointer to the **previous** node and a pointer to the **next** node.

   A *field* is one part of a node (one member of the structure). In a singly linked list a node has two fields: data and `next`. A doubly linked list adds a backward link, `prev`, so that we can move in both directions. In C it looks like this:

   ```c
   struct node {
       int data;            /* field 1 */
       struct node *prev;   /* field 2 */
       struct node *next;   /* field 3 */
   };
   ```

   The first node's `prev` and the last node's `next` are `NULL`.

   Why the other options are wrong:
   - **(A) 1** — data alone cannot link nodes together.
   - **(B) 2** — data + one pointer is a *singly* linked list node.
   - **(D) 4** — more fields are allowed, but the **minimum** is 3.

   **Remember for the exam**

   | List type | Minimum fields per node | Extra cost |
   |---|---|---|
   | Singly linked list | 2 (data, next) | — |
   | Doubly linked list | 3 (prev, data, next) | one more pointer per node |
   | Circular linked list | 2 (last node's next points to head) | — |

   - A **XOR linked list** squeezes `prev` and `next` into one field (`prev XOR next`), a memory-saving trick.

   </details>

10. **The time required to search an element in a linked list of length n is— [ n দৈর্ঘ্যের লিঙ্কড লিস্টে কোনো এলিমেন্ট সার্চ করার সময় কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
   (A) O(log n)  
   (B) O(n)  
   (C) O(1)  
   (D) O(n^2)

   answer: B — O(n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) O(n).** In the worst case you must visit every one of the n nodes, one after another, to find an element (or learn it is absent), so the search takes linear time.

   A **linked list** is a chain of nodes. Each node holds data and a pointer (address) to the next node. There is no index-based access: to reach the 5th node, you must start at the head and follow 4 pointers. So searching is a **linear search**:

   ```c
   struct Node *search(struct Node *head, int key) {
       while (head != NULL) {          /* up to n steps */
           if (head->data == key) return head;
           head = head->next;
       }
       return NULL;
   }
   ```

   Even if the list is sorted, **binary search does not help**, because you cannot jump to the middle node in O(1).

   **Why the other options are wrong**

   - (A) O(log n) — needs random access to the middle element (arrays, balanced BSTs).
   - (C) O(1) — only for accessing the head, or for hash-table lookup on average.
   - (D) O(n²) — no single search needs to compare each pair of nodes.

   **Remember for the exam**

   | Operation | Array | Singly linked list |
   |---|---|---|
   | Access k-th element | O(1) | O(n) |
   | Search (unsorted) | O(n) | O(n) |
   | Search (sorted) | O(log n) binary search | O(n) |
   | Insert at beginning | O(n) | O(1) |
   | Insert at end | O(1) amortised | O(n), or O(1) with a tail pointer |
   | Delete a given node | O(n) | O(n) to find it, O(1) to unlink |

   </details>

11. **The minimum number of fields with each node of doubly linked list is [ ডাবলি লিঙ্কড লিস্টের প্রতিটি নোডে ন্যূনতম ফিল্ড সংখ্যা কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 348]]*  
   (A) 1  
   (B) 2  
   (C) 3  
   (D) 4

   answer: C — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (C) 3.** Each node of a doubly linked list needs at least three fields: the **data**, a pointer to the **previous** node and a pointer to the **next** node.

   A **doubly linked list** is a list where each node is linked in both directions. That is why it can be walked forward and backward.

   | prev | data | next |
   |---|---|---|
   | address of previous node (NULL for the first node) | the stored value | address of next node (NULL for the last node) |

   ```c
   struct Node {
       int data;             /* field 1 */
       struct Node *prev;    /* field 2 */
       struct Node *next;    /* field 3 */
   };
   ```

   **Why the other options are wrong**

   - (A) 1 — a node with only data cannot link to anything.
   - (B) 2 — data + next is a **singly** linked list node.
   - (D) 4 — not the minimum; an extra field is not needed.

   **Remember for the exam**

   | List type | Fields per node | Notes |
   |---|---|---|
   | Singly linked | 2 (data, next) | forward only |
   | Doubly linked | 3 (data, prev, next) | both directions; delete a known node in O(1) |
   | Circular singly | 2 | last node points back to the head |
   | Circular doubly | 3 | head's prev points to last, last's next points to head |
   | XOR linked list | 2 (data, prev XOR next) | memory-saving doubly linked list |

   - A doubly linked list uses more memory per node than a singly linked one, but deletion and reverse traversal are easier.

   </details>

12. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node x from the list? [ সিংগলি লিঙ্কড লিস্ট থেকে একটি নোড (x) ডিলিট করার ওর্স্ট-কেস টাইম কমপ্লেক্সিটি কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
   (A) O(n)  
   (B) O(log2 n)  
   (C) O(log n)  
   (D) O(1)

   answer: D — O(1)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (D) O(1).** Because x is an *intermediate* node (it always has a next node), we can copy the next node's data into x and then unlink that next node. This takes a fixed number of steps, whatever the list length.

   In a **singly linked list**, each node has data and one pointer, `next`, to the following node. Normally, to delete a node you must change the `next` pointer of the node *before* it, and finding that previous node means walking from the head P, which takes O(n). But here we are given a pointer Q directly to x, and x is not the last node. So we use the "copy and skip" trick:

   ```c
   struct Node *temp = Q->next;   /* the node after x */
   Q->data = temp->data;          /* copy its data into x */
   Q->next = temp->next;          /* skip over it */
   free(temp);                    /* delete the old next node */
   ```

   After this, the list looks exactly as if x had been removed. These four statements take constant time, **O(1)**.

   Why the other options are wrong:

   - **(A) O(n)** – this is the cost of the ordinary method that walks from the head to find x's predecessor. It is needed only when x is the *last* node, which the question rules out by saying "intermediate".
   - **(B) O(log₂ n)** and **(C) O(log n)** – a linked list has no random access or ordering to support binary-search-like steps, so logarithmic time does not apply.

   **Remember for the exam**

   | Operation on singly linked list | Time |
   |---|---|
   | Insert / delete at head | O(1) |
   | Delete a given intermediate node (copy trick) | O(1) |
   | Delete last node / node needing predecessor | O(n) |
   | Search for a value | O(n) |
   | Access k-th element | O(n) |
   | Delete given node in a **doubly** linked list | O(1) (has a `prev` pointer) |

   </details>

13. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 122]*  
   (a) log(2\*n)  
   (b) n/2  
   (c) n  
   (d) log(2\*n) − 1

   answer: c — n  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) n.** Searching a singly linked list is a linear search from the head, so the worst case compares all n nodes.

   A singly linked list gives no shortcut to the middle element. You compare the first node, follow its `next` pointer, compare the second node, and continue. The worst case is when the wanted element is the last node or is not present. Then each of the n nodes is compared exactly once, so the number of comparisons is **n**.

   Why the other options are wrong:
   - **(a) log(2n)** and **(d) log(2n) − 1** — logarithmic counts come from binary search, which needs direct access to the middle element. A linked list cannot do that cheaply.
   - **(b) n/2** — this is about the *average* when the element is present, not the worst case.

   **Remember for the exam**
   - Worst case of linear search: n comparisons. Best case: 1 comparison (key at the head).
   - Average for a successful linear search: (n + 1)/2 comparisons.
   - Binary search on a sorted array: worst case about log₂ n comparisons, but it does not work efficiently on a linked list.

   </details>

14. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
   a. \theta(n)  
   b. \theta(n\log n)  
   c. \theta(1)  
   d. \theta(n^2)

   answer: d — \theta(n^2)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. θ(n²).** Keeping the list sorted after every insertion means each insert may scan the whole list built so far, and these scans add up to about n²/2 steps.

   Think of it as *insertion sort* done on a linked list. For each new value, you start at the head and move forward until you find the first node larger than the value, then link the new node in. The worst case is when each new value belongs at the end (for example, input already in increasing order):

   Step 1: inserting the k-th value walks past k − 1 nodes.
   Step 2: total = 0 + 1 + 2 + … + (n − 1) = n(n − 1)/2.
   Step 3: this grows like n², so the time is **θ(n²)**.

   You cannot use binary search to find the place faster, because a linked list has no direct access to its middle node.

   Why the other options are wrong:
   - **a. θ(n)** — that needs O(1) per insertion, which is true only if order is ignored.
   - **b. θ(n log n)** — achievable only by inserting all items first and sorting once (merge sort), not by keeping order at each step.
   - **c. θ(1)** — inserting n items can never take constant total time.

   **Remember for the exam**

   | Task on a linked list | Worst case |
   |---|---|
   | Insert one item into a sorted list of size k | Θ(k) |
   | Build a sorted list by n such insertions | Θ(n²) |
   | Insert at head, order not needed | Θ(1) each, Θ(n) total |
   | Sort an existing list with merge sort | Θ(n log n) |
   | Search for a value | Θ(n) |

   </details>

15. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(1)  
   (d) $O(n^2)$

   answer: d — $O(n^2)$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) $O(n^2)$.** The list must stay sorted after every insertion, and finding each element's correct place may need a walk over the whole list, so the total work is about n²/2.

   A linked list has no random access, so the only way to find where a new value belongs is to start at the head and move node by node. In the worst case each new value goes to the end of the list:

   Step 1: the 1st insert walks 0 nodes, the 2nd walks 1, the 3rd walks 2, ..., the n-th walks n − 1.
   Step 2: total = 0 + 1 + … + (n − 1) = n(n − 1)/2.
   Step 3: dropping constants and smaller terms, this is **O(n²)**.

   This is exactly how *insertion sort* behaves on a linked list.

   Why the other options are wrong:
   - **(a) O(n)** — only true if every insert is O(1), for example inserting at the head with no ordering.
   - **(b) O(n log n)** — possible only when you sort once at the end (for example with merge sort), not when the list must be sorted after each insert.
   - **(c) O(1)** — inserting n elements cannot be done in constant time.

   **Remember for the exam**

   | Task on a linked list | Worst case |
   |---|---|
   | Insert one item into a sorted list of size k | Θ(k) |
   | Build a sorted list by n such insertions | Θ(n²) |
   | Insert at head, order not needed | Θ(1) each, Θ(n) total |
   | Sort an existing list with merge sort | Θ(n log n) |
   | Search for a value | Θ(n) |

   </details>

16. **What does following function do for a given Linked List with first node as head?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946]*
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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Prints all nodes of linked list in reverse order.** The function first calls itself on the next node and prints the current node only after that call returns, so the last node is printed first.

   *Recursion* means a function calling itself. Here `fun1(head)` does nothing when `head` is `NULL` (this is the *base case*, where recursion stops). Otherwise it first calls `fun1(head->next)` and only then prints `head->data`. Trace it on the list `1 → 2 → 3 → 4`:

   - `fun1(1)` calls `fun1(2)`, which calls `fun1(3)`, which calls `fun1(4)`, which calls `fun1(NULL)` and returns.
   - Now the calls finish in reverse order: `fun1(4)` prints `4`, then `fun1(3)` prints `3`, then `2`, then `1`.

   Output: `4321`. (We compiled and ran this exact function; it printed `4321`.) The printf has no space, so the numbers appear joined together, but every node is printed, in reverse order.

   Why the other options are wrong:
   - **a. Prints all nodes** — that needs the printf *before* the recursive call; then the order would be 1 2 3 4.
   - **c. Prints alternate nodes** — that needs a jump of two, like `fun1(head->next->next)`; here the call moves one node at a time.
   - **d. Prints alternate nodes in reverse order** — wrong for the same reason; no node is skipped.

   **Remember for the exam**
   - Print **before** the recursive call → forward order. Print **after** → reverse order.
   - Time O(n); extra space O(n) for the call stack (one frame per node).
   - A recursive call on `head->next->next` with print before and after → prints alternate nodes forward and then backward (another common MCQ).

   </details>

17. **Linked list এর ন্যূনতম দুইটি field থাকে একটি হচ্ছে data field,তবে অন্যটি কি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 103]*  
   (a) Pointer to char  
   (b) Node  
   (c) Pointer  
   (d) node

   answer: c — Pointer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Pointer.** Every linked list node has at least two fields: a **data field** that stores the value and a **pointer field** (the *link*) that stores the address of the next node.

   A *linked list* is a chain of separate memory blocks called *nodes*. Since the nodes are not stored side by side like an array, each node must remember where the next node is. That address is kept in a **pointer**, often named `next`. The last node's pointer is `NULL`, which marks the end of the list.

   ```c
   struct node {
       int data;            /* data field */
       struct node *next;   /* pointer (link) field */
   };
   ```

   Why the other options are wrong:
   - **(a) Pointer to char** — the link must point to the next *node*, not to a character.
   - **(b) Node** and **(d) node** — the whole structure is the node; a node is not a field inside itself. (These two options are the same word printed twice.)

   **Remember for the exam**
   - Singly linked node: data + next (2 fields). Doubly linked node: prev + data + next (3 fields).
   - The first node is pointed to by `head`; the last node's `next` is `NULL`.
   - In a circular linked list, the last node's `next` points back to the first node.

   </details>

18. **Suppose you want to insert n elements into an empty linked list while maintaining sorted order. What is the worst-case complexity?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   (a) Θ(n)  
   (b) Θ(n log n)  
   (c) Θ(1)  
   (d) Θ(n²)

   answer: d — Θ(n²)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Θ(n²).** Each insertion must walk the list to find the right place, which can cost up to the current list size, and adding these walks over n inserts gives about n²/2 steps.

   A linked list allows only *sequential access*: to reach a node you start at the head and follow pointers. So to keep the list sorted, every new value is compared with nodes from the start until its position is found. If the values arrive in increasing order, every value goes to the end:

   Step 1: walks of length 0, 1, 2, …, n − 1.
   Step 2: sum = n(n − 1)/2.
   Step 3: so the time is **Θ(n²)** — *Θ* meaning the growth is exactly of order n².

   Why the other options are wrong:
   - **(a) Θ(n)** — would need constant-time inserts, which is only possible when order does not matter.
   - **(b) Θ(n log n)** — needs binary search to find the position, which a linked list cannot do quickly; or a single sort at the end, which is a different task.
   - **(c) Θ(1)** — n insertions cannot take constant total time.

   **Remember for the exam**

   | Task on a linked list | Worst case |
   |---|---|
   | Insert one item into a sorted list of size k | Θ(k) |
   | Build a sorted list by n such insertions | Θ(n²) |
   | Insert at head, order not needed | Θ(1) each, Θ(n) total |
   | Sort an existing list with merge sort | Θ(n log n) |
   | Search for a value | Θ(n) |

   </details>

19. **Link list can be implement using?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Array  
   B) Pointers  
   C) Both A & B  
   D) None of these

   answer: C — Both A & B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Both A & B.** A linked list is usually built with **pointers** and dynamically allocated nodes, but it can also be built inside an **array**, where each element stores the *index* of the next element instead of a memory address.

   **Pointer method (dynamic):** each node is created with `malloc` (C) or `new` (C++/Java) and holds a pointer to the next node. The list can grow until memory runs out.

   **Array method (static linked list):** we keep an array of records; each record has a `data` field and an integer `next` field that holds the index of the next record (−1 means end). A variable `head` keeps the index of the first record. Insertion and deletion only change these index links, just like pointers. This is useful in languages without pointers (such as old FORTRAN) or when memory must be fixed in advance.

   | Index | data | next |
   |---|---|---|
   | 0 | 10 | 2 |
   | 1 | 30 | −1 |
   | 2 | 20 | 1 |

   With `head = 0`, the list reads 10 → 20 → 30.

   Why the other options are wrong:
   - **A) Array** alone and **B) Pointers** alone — each is only half the truth; both methods work.
   - **D) None of these** — wrong, since both methods are valid.

   **Remember for the exam**
   - Array-based (static) linked list: fixed maximum size, decided in advance.
   - Pointer-based (dynamic) linked list: grows and shrinks at run time.
   - Stacks and queues can also be implemented with either an array or a linked list.

   </details>

20. **What is the time complexity to count the number of elements in the linked list?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) O(1)  
   B) O(n)  
   C) O(\log n)  
   D) O(n \log n)

   answer: B — O(n)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) O(n).** A plain linked list does not store its size, so to count its elements we must visit every node once.

   To count, we start at `head`, add 1 for each node, and follow the `next` pointer until we reach `NULL`:

   ```c
   int count = 0;
   for (struct node *p = head; p != NULL; p = p->next)
       count++;
   ```

   The loop runs once per node, so for n nodes it runs n times. Time that grows in direct proportion to n is **O(n)**.

   Why the other options are wrong:
   - **A) O(1)** — only possible if the list keeps a separate `size` variable that is updated on every insert and delete (as some library lists do). A basic linked list does not.
   - **C) O(log n)** — there is no way to skip half of the nodes.
   - **D) O(n log n)** — counting needs only one pass, not sorting-like work.

   **Remember for the exam**
   - Length of linked list: O(n) iteratively (O(1) extra space) or recursively (O(n) stack space).
   - Find the middle node in one pass: use slow and fast pointers (fast moves 2 steps, slow 1).
   - Length of an array: O(1), because its size is known.

   </details>

## Data Structures & Algorithms (11)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are the average-case and worst-case time complexities? [ যখন একটি অ্যারে randomized quicksort ব্যবহার করে sort করা হয় (pivot র‍্যান্ডমভাবে নির্বাচন করা হয়), তখন এর average-case এবং worst-case time complexity কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*  
   (a) O(n \\log n), O(n)  
   (b) O(n \\log n), O(n^2)  
   (c) O(n), O(n \\log n)  
   (d) O(n^2), O(n^2)

   answer: b — O(n \\log n), O(n^2)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) O(n log n), O(n²).** Picking the pivot at random makes balanced splits likely, so the *expected* (average) time is O(n log n); but a very unlucky series of random picks can still choose the smallest or largest element every time, giving O(n²).

   **Quicksort** picks one element as the *pivot*, puts smaller elements on its left and larger ones on its right (this step is called *partitioning*, and costs O(n)), and then sorts the two sides recursively. Its speed depends on how evenly the pivot splits the array:

   - Good split (near the middle): the problem halves each time, about log n levels, each costing O(n) → **O(n log n)**.
   - Worst split (pivot is the minimum or maximum): one side is empty, so n levels of O(n) work → **O(n²)**.

   In plain quicksort with the first or last element as pivot, an already sorted array always triggers the worst case. **Randomized quicksort** chooses the pivot randomly, so no fixed input can force bad splits. The worst case is now very unlikely, but it is still *possible*, so it stays O(n²).

   Why the other options are wrong:
   - **(a) O(n log n), O(n)** — O(n) is too fast for a comparison sort's worst case; the lower bound for comparison sorting is Ω(n log n).
   - **(c) O(n), O(n log n)** — the average is not linear, and the worst case is not n log n.
   - **(d) O(n²), O(n²)** — the average case is O(n log n), not O(n²).

   **Remember for the exam**

   | Algorithm | Best | Average | Worst | Stable? |
   |---|---|---|---|---|
   | Quick sort (also randomized) | n log n | n log n | n² | No |
   | Merge sort | n log n | n log n | n log n | Yes |
   | Heap sort | n log n | n log n | n log n | No |
   | Insertion sort | n | n² | n² | Yes |

   - Quicksort is *in-place* (only O(log n) extra stack space on average).

   </details>

2. **Which of the following is not a linear data structure? [ নিচের কোনটি linear data structure নয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) Linked List

   answer: c — Tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Tree.** A tree arranges data in levels — a root, its children, their children and so on — so it is a **non-linear** data structure.

   In a **linear** data structure, each element has at most one predecessor (the one before) and one successor (the one after), so all elements lie on a single line. Queue, stack and linked list all work this way. In a **tree**, one node can have several children, so the data branches out into many levels instead of forming a single line.

   ![Data structures divided into linear (array, stack, queue, linked list) and non-linear (graphs, trees)](images/data-structure-linear-vs-non-linear.png)
   *Figure: Linear vs non-linear data structures. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Queue** — elements stand in one line; insert at the rear, remove from the front (FIFO, *First In First Out*). Linear.
   - **(b) Stack** — elements are piled one on another; insert and remove at the top (LIFO, *Last In First Out*). Linear.
   - **(d) Linked List** — each node points to the next one in a chain. Linear.

   **Remember for the exam**
   - Linear: array, stack, queue, linked list. Non-linear: tree, graph.
   - Heap, BST, AVL tree, B-tree and trie are all trees, so they are non-linear too.
   - Linear structures can be traversed in one pass; trees need traversals such as inorder, preorder, postorder or level order.

   </details>

3. **The minimum number of stacks needed to implement a queue is—[ একটি কিউ (Queue) ইমপ্লিমেন্ট করার জন্য সর্বনিম্ন কয়টি স্ট্যাক (Stack) প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2.** A queue removes the *oldest* item first (FIFO), but a stack removes the *newest* item first (LIFO). Passing the items through a second stack reverses their order, which turns LIFO into FIFO.

   Call the stacks S1 and S2.

   - **Enqueue (add) x:** push x onto S1.
   - **Dequeue (remove):** if S2 is empty, pop every item from S1 and push it onto S2. Now the oldest item is on top of S2. Pop it from S2.

   Example: enqueue 1, 2, 3 → S1 = [1, 2, 3] (3 on top). Dequeue → move all to S2 = [3, 2, 1] (1 on top) → pop gives **1**, the first item that came in. That is correct queue behaviour.

   Each item is moved from S1 to S2 at most once, so enqueue is O(1) and dequeue is O(1) on average (*amortized*), though a single dequeue can take O(n) when the transfer happens.

   Why the other options are wrong:
   - **(a) 1** — one plain stack alone cannot give FIFO order. (A single stack plus *recursion* can, but recursion secretly uses the function-call stack as the second stack.)
   - **(c) 3** and **(d) 4** — more stacks work but are not needed; the question asks for the minimum.

   **Remember for the exam**

   | Implement | Minimum needed |
   |---|---|
   | Queue using stacks | 2 stacks |
   | Stack using queues | 2 queues (or 1 queue with rotation) |
   | Priority queue | heap (best choice) |

   - Method "costly enqueue": enqueue O(n), dequeue O(1). Method "costly dequeue": enqueue O(1), dequeue amortized O(1).

   </details>

4. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be—[ ১১টি নোড বিশিষ্ট একটি বাইনারি ট্রিতে প্রতিটি নোডের হয় ০ অথবা ২টি চাইল্ড আছে। এই ট্রির সর্বোচ্চ উচ্চতা (Height) কত হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 5.** A binary tree where every node has 0 or 2 children is a **full binary tree**. With 11 nodes it has 5 internal nodes, and the tallest shape puts one internal node on each level, giving height 5.

   A **full binary tree** (also called a *proper* or *strict* binary tree) is one where each node has either no child (a *leaf*) or exactly two children (an *internal node*). For such a tree, if I is the number of internal nodes:

   - leaves L = I + 1
   - total nodes n = 2I + 1

   So for n = 11: I = (11 − 1)/2 = **5** internal nodes and L = 6 leaves.

   To make the tree as **tall** as possible, at every level let one child be a leaf and the other child be the next internal node, like a long chain:

   | Level | Nodes on this level |
   |---|---|
   | 0 | root (internal) |
   | 1 | 1 internal + 1 leaf |
   | 2 | 1 internal + 1 leaf |
   | 3 | 1 internal + 1 leaf |
   | 4 | 1 internal + 1 leaf |
   | 5 | 2 leaves |

   Total = 1 + 2 + 2 + 2 + 2 + 2 = 11 nodes. The longest root-to-leaf path has **5 edges**, so the height is 5. In general, the maximum height of a full binary tree with n nodes is (n − 1)/2.

   ![A full binary tree: every node has either zero or two children](images/data-structure-full-binary-tree.webp)
   *Figure: A full binary tree; the left side keeps growing while the right child is a leaf. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) 2** — too small; even a perfect tree of height 2 holds only 7 nodes.
   - **(b) 3** — this is the *minimum* height (a nearly perfect tree), not the maximum.
   - **(c) 4** — a full binary tree with height 4 in the chain shape uses only 2(4) + 1 = 9 nodes; with 11 nodes the chain reaches height 5, so 4 is not the maximum.

   Height here is counted in edges (a single root has height 0). If height were counted in nodes, the answer would be 6, which is not offered.

   **Remember for the exam**
   - Full binary tree: L = I + 1, n = 2I + 1, max height = (n − 1)/2.
   - Any binary tree of height h (edges) has at most 2^(h+1) − 1 nodes.
   - Minimum height for n nodes = ⌈log₂(n + 1)⌉ − 1.

   </details>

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

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) It fails whenever the array contains only negative numbers.** The variable `max` starts at 0. If every element is negative, no element is ever greater than 0, so the method wrongly returns 0, a value that is not even in the array.

   Trace it with `a = {-3, -7, -1}`:

   - `max = 0`
   - `-3 > 0`? No. `-7 > 0`? No. `-1 > 0`? No.
   - returns **0** — but the real maximum is −1.

   Now with a mix, `a = {-4, 9, -2}`: `9 > 0`, so `max` becomes 9, and the answer is correct. So a negative number alone does not break it; only an all-negative array does. (We ran the method in Java: `{-3,-7,-1}` gave 0, `{-4,9,-2}` gave 9, `{5,0,2}` gave 5, `{9,3,1}` gave 9.)

   The fix is to start from the first element instead of a guessed value:

   ```java
   int max = a[0];
   for (int i = 1; i < a.length; i++)
       if (a[i] > max) max = a[i];
   ```

   Why the other options are wrong:
   - **(a) contains a 0** — a 0 is never greater than 0, and any positive value still wins, so the result is right.
   - **(b) contains a negative number** — not *whenever*: if at least one element is positive (or 0), the result is right.
   - **(d) first element is the largest** — if it is positive, it replaces 0 in the first step and stays; the answer is right.

   **Remember for the exam**
   - Always start a max/min search from `a[0]` (or `Integer.MIN_VALUE` / `Integer.MAX_VALUE`), never from 0.
   - Finding the max of n elements needs n − 1 comparisons and O(n) time.
   - Finding both max and min together needs only about 3n/2 comparisons (compare in pairs).

   </details>

6. **BIDS published many Monographs every year. Now write an algorithm to sort them.** *[Bangladesh Institute of Development Studies Programmer; Date: 06 July, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 485]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: sort the monographs with merge sort, keyed on the chosen field (for example title, author or year).** Merge sort always runs in O(n log n) time and is *stable*, so it suits a large list of publication records.

   **The idea (divide and conquer).** *Divide and conquer* means: break a big problem into smaller copies, solve those, then combine the answers. Merge sort splits the list into two halves, sorts each half the same way, and then **merges** the two sorted halves into one sorted list. A list of one item is already sorted, so the splitting stops there.

   ![Array 70 30 50 10 split into single items and merged back into 10 30 50 70](images/data-structure-merge-sort-divide-and-merge.webp)
   *Figure: Merge sort — divide, then conquer and merge. Source: GeeksforGeeks.*

   **Algorithm** (each monograph M has a key such as `M.title`):

   ```text
   MERGE-SORT(A, low, high)
       if low < high
           mid = (low + high) / 2
           MERGE-SORT(A, low, mid)
           MERGE-SORT(A, mid + 1, high)
           MERGE(A, low, mid, high)

   MERGE(A, low, mid, high)
       copy A[low..mid] into L and A[mid+1..high] into R
       i = 0, j = 0, k = low
       while i < size(L) and j < size(R)
           if L[i].key <= R[j].key      // "<=" keeps equal keys in order (stable)
               A[k] = L[i]; i = i + 1
           else
               A[k] = R[j]; j = j + 1
           k = k + 1
       copy any items left in L, then any left in R, into A
   ```

   Step 1: read all monograph records of the year into array A (n records).
   Step 2: call `MERGE-SORT(A, 0, n − 1)`.
   Step 3: print or store A — it is now in order of the chosen key.

   **Why merge sort here:**
   - Time is O(n log n) in the best, average and worst case — no bad inputs.
   - It is **stable**: two monographs with the same key keep their original order, so you can sort by year and then by title cleanly.
   - It also works for data too large for memory (*external sorting*), which helps if the collection grows over many years.

   **Remember for the exam**
   - Merge sort: O(n log n) always, O(n) extra space, stable, not in-place.
   - Quick sort: O(n log n) average but O(n²) worst, in-place, not stable.
   - Recurrence of merge sort: T(n) = 2T(n/2) + O(n).

   </details>

7. **a) একটি Stack এ 1, 2, 2, 3, 3, 3 push করা হলো। এরপর পর পর দুইবার pop করা হলো। এর পর আবারো pop করা হলে কোন সংখ্যা বের হবে।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: 3.** A stack is LIFO (*Last In, First Out*): the item pushed last comes out first. After pushing 1, 2, 2, 3, 3, 3, the top three items are all 3, so the first, second and third pops all return 3.

   A **stack** works like a pile of plates. **push** puts an item on the top, and **pop** removes the item from the top. Let us trace it (top is on the right):

   | Operation | Stack after it | Value returned |
   |---|---|---|
   | push 1, 2, 2, 3, 3, 3 | 1, 2, 2, 3, 3, 3 | — |
   | pop (1st) | 1, 2, 2, 3, 3 | 3 |
   | pop (2nd) | 1, 2, 2, 3 | 3 |
   | pop (3rd) | 1, 2, 2 | **3** |

   So the third pop gives **3**. A fourth pop would give 2.

   **Remember for the exam**
   - Stack = LIFO; Queue = FIFO (*First In, First Out*). The same pushes into a queue would give 1, 2, 2 on three removals.
   - push and pop are both O(1).
   - Pop on an empty stack = **underflow**; push on a full array stack = **overflow**.
   - Uses of stacks: function calls, undo, expression evaluation (postfix), bracket matching, DFS.

   </details>

8. **b) মনে কর একটি Sorted array রয়েছে। সেখান থেকে একটি সংখ্যা খুঁজে বের করতে হবে যা minimum সময় নিবে তখন তুমি কোন সার্চিং Algorithm ব্যবহার করবে?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: Binary search.** On a sorted array, binary search finds a number in O(log n) time, which is the fastest of the standard comparison-based searches.

   **How it works.** Look at the **middle** element.
   - If it equals the target, stop — found.
   - If the target is smaller, it can only be in the left half, so throw the right half away.
   - If the target is larger, throw the left half away.

   Repeat on the half that is left. Each step cuts the search area in half, so for n elements it needs at most about log₂ n steps. For 1,000,000 numbers that is only about 20 comparisons, while linear search (checking one by one) may need 1,000,000.

   ```c
   int binarySearch(int a[], int n, int x) {
       int low = 0, high = n - 1;
       while (low <= high) {
           int mid = low + (high - low) / 2;
           if (a[mid] == x) return mid;
           if (a[mid] < x) low = mid + 1;
           else high = mid - 1;
       }
       return -1;   /* not found */
   }
   ```

   Two conditions must hold: the data must be **sorted**, and we must be able to jump to the middle element directly (an **array**, not a linked list).

   **Remember for the exam**

   | Search | Needs sorted data? | Best | Worst |
   |---|---|---|---|
   | Linear search | No | O(1) | O(n) |
   | Binary search | Yes (array) | O(1) | O(log n) |
   | Hashing | No | O(1) | O(n) |

   - `mid = low + (high - low) / 2` avoids integer overflow of `(low + high) / 2`.

   </details>

9. **How can you multiply two square 16\*16 matrices on a computer processor that can only handle 8\*8 matrix multiplications? Write an algorithm for this problem?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 380]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: split each 16×16 matrix into four 8×8 blocks and use block matrix multiplication.** The product then needs eight 8×8 multiplications (which the processor can do) and four 8×8 additions.

   **Idea.** A big matrix can be cut into smaller square pieces called *blocks* (or *sub-matrices*). Block matrices are multiplied with the same row-times-column rule as ordinary numbers, only each "number" is now an 8×8 matrix. Write

   $A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}$, $B = \begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix}$, where each $A_{ij}$ and $B_{ij}$ is 8×8.

   Then $C = A \times B$ has four 8×8 blocks:

   - $C_{11} = A_{11}B_{11} + A_{12}B_{21}$
   - $C_{12} = A_{11}B_{12} + A_{12}B_{22}$
   - $C_{21} = A_{21}B_{11} + A_{22}B_{21}$
   - $C_{22} = A_{21}B_{12} + A_{22}B_{22}$

   **Algorithm**

   ```text
   BLOCK-MULTIPLY(A, B)            // A, B are 16x16
       for i = 1 to 2
           for j = 1 to 2
               C[i][j] = 8x8 zero matrix
               for k = 1 to 2
                   P = MULTIPLY8x8(A[i][k], B[k][j])   // done by the processor
                   C[i][j] = C[i][j] + P               // 8x8 element-wise addition
       combine C11, C12, C21, C22 into one 16x16 matrix C
       return C
   ```

   Step 1: split A and B into 8×8 blocks, using rows/columns 1–8 and 9–16.
   Step 2: run the loop — 2 × 2 × 2 = **8** calls to the 8×8 multiplier.
   Step 3: add the pairs of products (4 block additions, each just 64 element additions).
   Step 4: place the four result blocks back into the 16×16 matrix C.

   Check: each element of C still sums 16 products (8 from each of two blocks), exactly as in normal multiplication, so the answer is the same.

   **Remember for the exam**
   - Block (divide-and-conquer) method: 8 sub-multiplications, T(n) = 8T(n/2) + O(n²) = O(n³).
   - **Strassen's method** uses only **7** sub-multiplications: T(n) = 7T(n/2) + O(n²) = O(n^2.81).
   - Normal multiplication of two n×n matrices: n³ scalar multiplications (16³ = 4096 here).

   </details>

10. **How can a binary tree be represented using an array, and how are the positions of the left and right children determined based on the index of the parent node?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: store the nodes level by level (top to bottom, left to right) in an array. With 1-based indexing, a parent at index i has its left child at 2i, its right child at 2i + 1, and its own parent at ⌊i/2⌋.** With 0-based indexing the same rules become 2i + 1, 2i + 2 and ⌊(i − 1)/2⌋.

   **How it works.** A *binary tree* is a tree where each node has at most two children. Instead of storing pointers, we can put the nodes in one array in *level order*: the root first, then the two nodes of level 1, then the four nodes of level 2, and so on. Because every level is exactly twice as wide as the one above it, the position of any child can be computed from the parent's position with simple arithmetic. No pointer memory is needed.

   ![Binary heap shown as a tree and as an array, with index labels 0 to 5 and the 2i+1, 2i+2, (i-1)/2 formulas](images/data-structure-binary-heap-array-representation.webp)
   *Figure: Array representation of a binary tree (0-based). Source: GeeksforGeeks.*

   Example with 0-based indexing: the node at index 1 has its left child at 2(1) + 1 = 3, its right child at 2(1) + 2 = 4, and its parent at (1 − 1)/2 = 0.

   **When it is a good choice.** It is ideal for a *complete binary tree* (every level full except maybe the last, which is filled from the left), such as a binary heap, because no array cell is wasted. For a skewed or sparse tree, many cells stay empty, so a linked (pointer) representation is better.

   **Remember for the exam**

   | Item | 1-based (root at 1) | 0-based (root at 0) |
   |---|---|---|
   | Left child of i | 2i | 2i + 1 |
   | Right child of i | 2i + 1 | 2i + 2 |
   | Parent of i | ⌊i/2⌋ | ⌊(i − 1)/2⌋ |

   - A tree of height h needs an array of size up to 2^(h+1) − 1.
   - A right-skewed tree of n nodes can need about 2^n − 1 cells, which is the worst case for wasted space.
   - Heaps and heap sort always use this array form.

   </details>

11. **Which data structure follows FIFO (First In First Out) principle? [ কোন ডেটা স্ট্রাকচার FIFO (First In First Out) নীতি মেনে চলে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Stack  
   (B) Queue  
   (C) Tree  
   (D) Graph

   answer: B — Queue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) Queue.** A queue removes items in the same order they were added, so the first item in is the first item out (FIFO).

   A *queue* works like a line of people at a bank counter. New items join at the back, called the **rear**, using the *enqueue* operation. Items leave from the front, called the **front**, using the *dequeue* operation. Because nobody can jump the line, the oldest item always leaves first.

   ![Side-by-side picture of a stack (push and pop at one end) and a queue (enqueue at rear, dequeue at front)](images/data-structure-stack-vs-queue.webp)
   *Figure: Stack vs queue. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(A) Stack:** adds and removes at the same end (the *top*), so the last item in comes out first. That is LIFO, not FIFO.
   - **(C) Tree:** a hierarchical, non-linear structure with a root and child nodes. It has no fixed in/out order.
   - **(D) Graph:** a set of vertices joined by edges. It has no FIFO rule either (though BFS on a graph *uses* a queue).

   **Remember for the exam**

   | Structure | Order | Insert at | Delete at |
   |---|---|---|---|
   | Stack | LIFO | Top | Top |
   | Queue | FIFO | Rear | Front |
   | Deque | Both | Both ends | Both ends |
   | Priority queue | By priority | By priority | Highest priority first |

   - BFS uses a queue; DFS uses a stack (or recursion).
   - CPU scheduling (FCFS), printer spooling and keyboard buffers use queues.

   </details>

## Graphs & Graph Theory (8)

1. **A tree has exactly three vertices of degree 3, and every other vertex is a leaf (degree 1). The total number of vertices is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) 8  
   (b) 6  
   (c) 7  
   (d) 9

   answer: a — 8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 8.** Using the rule "sum of degrees = 2 × number of edges" and the fact that a tree with n vertices has n − 1 edges, we get 5 leaves, so 3 + 5 = 8 vertices.

   **Facts used**
   - *Handshaking lemma:* the degrees of all vertices add up to twice the number of edges, because each edge touches two vertices.
   - A *tree* is a connected graph with no cycle. A tree with n vertices always has exactly n − 1 edges.
   - A *leaf* is a vertex of degree 1.

   **Step-by-step**

   Step 1: Let x be the number of leaves. Then the total number of vertices is n = 3 + x.

   Step 2: Sum of degrees = 3 × 3 + x × 1 = 9 + x.

   Step 3: Number of edges = n − 1 = (3 + x) − 1 = 2 + x, so the sum of degrees must be 2(2 + x) = 4 + 2x.

   Step 4: Set them equal: 9 + x = 4 + 2x, so x = 5.

   Step 5: n = 3 + 5 = **8**.

   Check: degrees sum = 9 + 5 = 14, edges = 8 − 1 = 7, and 2 × 7 = 14. Correct.

   **Why the other options are wrong**
   - **(b) 6** gives only 3 leaves; degree sum 12 would need 6 edges, but 6 vertices give only 5.
   - **(c) 7** gives 4 leaves; degree sum 13 is odd, which is impossible.
   - **(d) 9** gives 6 leaves; degree sum 15 is odd, also impossible.

   **Remember for the exam**
   - Tree with n vertices: n − 1 edges, at least 2 leaves (if n ≥ 2).
   - Quick shortcut: leaves = 2 + Σ (d − 2) over all vertices of degree d ≥ 3. Here 2 + 3 × (3 − 2) = 5 leaves.
   - A forest with n vertices and k trees has n − k edges.
   - In any graph, the number of odd-degree vertices is even.

   </details>

2. **What is the maximum number of edges in a simple undirected graph with n vertices?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) (n²)  
   (b) (n (n − 1) / 2)  
   (c) (n (n + 1) / 2)  
   (d) (2n)

   answer: b — (n (n − 1) / 2)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) n(n − 1)/2.** In a simple undirected graph each pair of different vertices can be joined by at most one edge, and there are n(n − 1)/2 such pairs.

   A *simple graph* has no *self-loop* (an edge from a vertex to itself) and no *parallel edges* (two edges between the same pair). So the most edges you can have is one edge for every pair of vertices. The number of ways to choose 2 vertices out of n is C(n, 2) = n(n − 1)/2. The graph that reaches this maximum is the *complete graph* $K_n$.

   Example: with 4 vertices, 4 × 3 / 2 = 6 edges.

   **Why the other options are wrong**
   - **(a) n²:** counts ordered pairs and self-pairs, which a simple undirected graph does not allow.
   - **(c) n(n + 1)/2:** this is 1 + 2 + … + n; it would include self-loops.
   - **(d) 2n:** grows too slowly; for example $K_6$ has 15 edges, which is more than 2 × 6 = 12.

   **Remember for the exam**

   | Graph with n vertices | Maximum edges |
   |---|---|
   | Simple undirected | n(n − 1)/2 |
   | Simple directed (no loops) | n(n − 1) |
   | Directed with self-loops | n² |
   | Tree (connected, minimum) | n − 1 |
   | Simple planar (n ≥ 3) | 3n − 6 |

   - Number of simple undirected graphs on n labelled vertices = 2^(n(n−1)/2).

   </details>

3. **The number of edges in a complete bipartite graph, $K_{mn}$ is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) mn  
   (b) m + n  
   (c) $m^2 + n^2$  
   (d) m! n!

   answer: a — mn  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) mn.** In $K_{m,n}$ every one of the m vertices on one side is joined to every one of the n vertices on the other side, so there are m × n edges.

   A *bipartite graph* splits its vertices into two groups so that every edge goes from one group to the other; no edge joins two vertices of the same group. A *complete bipartite graph* $K_{m,n}$ has **all** possible cross edges. Each of the m left vertices sends one edge to each of the n right vertices, giving m × n edges in total.

   ![The complete bipartite graph K3,3: three vertices on top, each joined to all three vertices on the bottom](images/data-structure-utility-graph-k33.png)
   *Figure: $K_{3,3}$ has 3 × 3 = 9 edges. Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - **(b) m + n:** this is the number of **vertices** of $K_{m,n}$, not edges.
   - **(c) m² + n²:** has no meaning here; edges never join vertices on the same side.
   - **(d) m! n!:** counts arrangements (permutations), not edges.

   **Remember for the exam**
   - $K_{m,n}$: vertices = m + n, edges = mn.
   - $K_{1,n}$ is called a *star* graph.
   - $K_{3,3}$ (the "utility graph") and $K_5$ are the two basic **non-planar** graphs (Kuratowski's theorem).
   - Chromatic number of any bipartite graph with at least one edge = 2.
   - A graph is bipartite if and only if it has no odd-length cycle.
   - Max edges in a bipartite graph on n vertices = ⌊n²/4⌋ (achieved by $K_{n/2,n/2}$).

   </details>

4. **The characteristic polynomial of adjacency matrix is used to study:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) chromatic number directly  
   (b) Graph spectra  
   (c) connectivity only  
   (d) planarity

   answer: b — Graph spectra  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Graph spectra.** The roots of the characteristic polynomial of the adjacency matrix are its eigenvalues, and the list of these eigenvalues is called the *spectrum* of the graph.

   The *adjacency matrix* A of a graph with n vertices is an n × n table where entry (i, j) is 1 if vertices i and j are joined, and 0 otherwise. Its *characteristic polynomial* is det(xI − A). The values of x that make this polynomial zero are the *eigenvalues* of A. The set of eigenvalues (with repeats) is the *graph spectrum*, and the area of maths that studies it is **spectral graph theory**. The spectrum does not depend on how you number the vertices, so it is a property of the graph itself.

   **Why the other options are wrong**
   - **(a) chromatic number directly:** the chromatic number is studied through colourings and the *chromatic polynomial*, a different polynomial. Eigenvalues only give bounds, not the value directly.
   - **(c) connectivity only:** the spectrum (especially of the Laplacian matrix) tells about connectivity, but also about many other things, so "only" is wrong.
   - **(d) planarity:** planarity is tested with Euler's formula and Kuratowski's theorem, not with the characteristic polynomial.

   **Remember for the exam**
   - Adjacency matrix of a simple undirected graph is symmetric, so all its eigenvalues are real.
   - Sum of eigenvalues = trace of A = 0 (no self-loops).
   - *Cospectral* graphs have the same spectrum but need not be isomorphic.
   - Chromatic polynomial P(G, k) counts proper colourings with k colours; it is not the characteristic polynomial.
   - Number of zero eigenvalues of the Laplacian = number of connected components.

   </details>

5. **A simple connected planar graph with V >= 3 vertices, E edges and F faces satisfies:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) E \<= 3V - 6  
   (b) E >= 3V  
   (c) V + E = F  
   (d) F \<= V − 2

   answer: a — E \<= 3V - 6  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) E ≤ 3V − 6.** Every simple connected planar graph with at least 3 vertices obeys this edge limit, which comes from Euler's formula.

   A *planar graph* can be drawn on paper with no two edges crossing. The drawing splits the plane into regions called *faces* (the outside region counts too).

   **Where the bound comes from**

   Step 1: Euler's formula for a connected planar graph: V − E + F = 2.

   Step 2: In a simple graph every face is surrounded by at least 3 edges, and each edge touches at most 2 faces. So 3F ≤ 2E, i.e. F ≤ 2E/3.

   Step 3: Put this into Euler's formula: 2 = V − E + F ≤ V − E + 2E/3, which gives E ≤ 3V − 6.

   Example: $K_5$ has V = 5, E = 10, but 3(5) − 6 = 9. Since 10 > 9, $K_5$ is not planar.

   **Why the other options are wrong**
   - **(b) E ≥ 3V:** the opposite direction; planar graphs have *few* edges, not many.
   - **(c) V + E = F:** wrong form of Euler's formula; the correct one is V − E + F = 2.
   - **(d) F ≤ V − 2:** a triangulated graph has F = 2V − 4, which is more than V − 2, so this is false.

   **Remember for the exam**
   - Euler's formula: V − E + F = 2 (connected planar graph).
   - Simple planar, V ≥ 3: E ≤ 3V − 6.
   - Planar with no triangle (e.g. bipartite): E ≤ 2V − 4. This shows $K_{3,3}$ (V = 6, E = 9 > 8) is not planar.
   - Every simple planar graph has a vertex of degree ≤ 5.
   - Kuratowski: a graph is planar if and only if it has no subdivision of $K_5$ or $K_{3,3}$.
   - Four colour theorem: every planar graph can be coloured with 4 colours.

   </details>

6. **A complete graph of n vertices has edges.** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) n  
   (b) n(n + 1)/2  
   (c) n(n−1)/2  
   (d) n²

   answer: c — n(n−1)/2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) n(n − 1)/2.** In a complete graph every vertex is joined to every other vertex exactly once, so the number of edges equals the number of vertex pairs.

   A *complete graph* $K_n$ is a simple graph in which each pair of different vertices has an edge. Each vertex connects to the other n − 1 vertices, so the sum of all degrees is n(n − 1). Every edge is counted twice in that sum (once from each end), so the number of edges is n(n − 1)/2.

   Example: $K_5$ has 5 × 4 / 2 = 10 edges; $K_{10}$ has 10 × 9 / 2 = 45 edges.

   **Why the other options are wrong**
   - **(a) n:** that is the number of vertices, not edges (it is the edge count of a cycle $C_n$).
   - **(b) n(n + 1)/2:** counts each vertex paired with itself too, i.e. self-loops, which a complete graph does not have.
   - **(d) n²:** counts ordered pairs including self-pairs; far too many.

   **Remember for the exam**
   - $K_n$: every vertex has degree n − 1.
   - $K_n$ needs n colours (chromatic number = n).
   - $K_n$ is planar only for n ≤ 4; $K_5$ is the smallest non-planar complete graph.
   - Number of spanning trees of $K_n$ = n^(n−2) (Cayley's formula).
   - Complete directed graph (no loops): n(n − 1) edges.

   </details>

7. **For a connected acyclic graph with v vertices and e edges we have:** *[49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) v = e  
   (b) v = e + 1  
   (c) v = e + 2  
   (d) v + 1 = e

   answer: b — v = e + 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) v = e + 1.** A connected graph with no cycle is a *tree*, and a tree with v vertices always has e = v − 1 edges, so v = e + 1.

   - *Connected* means there is a path between every pair of vertices.
   - *Acyclic* means the graph has no cycle (no closed loop of edges).

   A connected acyclic graph is exactly the definition of a **tree**. Think of building it: start with one vertex and no edges. Each time you add a new vertex, you need exactly one new edge to attach it; a second edge would create a cycle, and no edge would leave it disconnected. So vertices always stay one ahead of edges: v = e + 1.

   Example: a path a–b–c–d has 4 vertices and 3 edges.

   **Why the other options are wrong**
   - **(a) v = e:** a connected graph with as many edges as vertices has exactly one cycle, so it is not acyclic.
   - **(c) v = e + 2:** with this few edges the graph cannot be connected (it would be a forest of 2 trees).
   - **(d) v + 1 = e:** more edges than a tree allows, so there must be cycles.

   **Remember for the exam**
   - Tree: connected + acyclic; e = v − 1; exactly one path between any two vertices.
   - Forest with k trees: e = v − k.
   - Adding any edge to a tree creates exactly one cycle; removing any edge disconnects it.
   - Every tree with v ≥ 2 has at least 2 leaves.
   - A spanning tree of a connected graph with v vertices has v − 1 edges.

   </details>

8. **The chromatic index of a bipartite graph with at least one edge is:** *[49th Special BCS (Computer Science) nipu bhai mcq 830]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 2 — the answer the setter intended, but read the note.** The figure 2 is the *chromatic number* (vertex colouring) of a bipartite graph with at least one edge. Strictly, the *chromatic index* (edge colouring) of a bipartite graph equals its maximum degree Δ, which is 2 only when Δ = 2.

   **Two different colouring numbers**
   - *Chromatic number* χ(G): the least number of colours for the **vertices** so that joined vertices get different colours.
   - *Chromatic index* χ′(G): the least number of colours for the **edges** so that edges sharing a vertex get different colours.

   A *bipartite graph* has its vertices split into two sets, with every edge going across. Colour one set red and the other blue: no edge joins two same-coloured vertices. With at least one edge you cannot use just 1 colour, so χ = 2 for every such graph. That fixed value of 2 is what the question is testing.

   For edges, König's theorem says χ′ = Δ for every bipartite graph. For example, the star $K_{1,4}$ has Δ = 4, so it needs 4 edge colours. So "chromatic index" in the question is a slip for "chromatic number".

   **Why the other options are wrong (as intended)**
   - **(a) 1:** one colour works only when there are no edges.
   - **(c) 3 / (d) 4:** never needed for the vertices of a bipartite graph; 3 is needed only when there is an odd cycle (e.g. a triangle).

   **Remember for the exam**

   | Graph | Chromatic number | Chromatic index |
   |---|---|---|
   | Bipartite (≥ 1 edge) | 2 | Δ (König) |
   | Tree with n ≥ 2 | 2 | Δ |
   | Even cycle $C_{2k}$ | 2 | 2 |
   | Odd cycle $C_{2k+1}$ | 3 | 3 |
   | Complete graph $K_n$ | n | n − 1 (n even), n (n odd) |

   - Vizing's theorem: any simple graph has χ′ = Δ or Δ + 1.
   - A graph is bipartite if and only if it has no odd cycle.

   </details>

## Priority Queue & Heap (6)

1. **Which data structure is most suitable for implementing a priority queue efficiently?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Heap  
   (b) Stack  
   (c) Ordinary array only  
   (d) Linked list only

   answer: a — Heap  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Heap.** A binary heap keeps the highest-priority item at the root and does both insert and delete-top in O(log n) time, which makes it the standard way to build a priority queue.

   A *priority queue* is a queue in which every item has a priority, and the item with the highest priority leaves first, not the oldest one. A *binary heap* is a complete binary tree stored in an array where every parent is ≥ its children (max-heap) or ≤ its children (min-heap). So the top-priority item is always at the root: peek is O(1). Inserting adds the item at the end and moves it up; deleting the top moves the last item to the root and moves it down. Both walks follow one path of height log n.

   **Why the other options are wrong**
   - **(b) Stack:** removes the *latest* item (LIFO), ignoring priority.
   - **(c) Ordinary array only:** an unsorted array needs O(n) to find the top item; a sorted array needs O(n) to insert.
   - **(d) Linked list only:** the same problem; a sorted list needs O(n) to insert in the right place.

   **Remember for the exam**

   | Implementation | Insert | Get top | Delete top |
   |---|---|---|---|
   | Unsorted array/list | O(1) | O(n) | O(n) |
   | Sorted array/list | O(n) | O(1) | O(1) |
   | Binary heap | O(log n) | O(1) | O(log n) |
   | Balanced BST | O(log n) | O(log n) | O(log n) |

   - Building a heap from n items: O(n). Heap sort: O(n log n).
   - Uses: Dijkstra, Prim, Huffman coding, CPU scheduling.

   </details>

2. **Which data structure is preferred for Priority Queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*  
   (a) Heap Tree  
   (b) Graph  
   (c) Stack  
   (d) Table

   answer: a — Heap Tree  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Heap Tree.** A heap keeps the most important item at the root, so you can read it in O(1) and insert or remove in O(log n). That is why the heap is the preferred structure for a priority queue.

   A *priority queue* serves items by priority, not by arrival time. A *heap* is a complete binary tree with the *heap property*: in a max-heap each parent is larger than or equal to its children, in a min-heap smaller than or equal. Because of this rule the top-priority item is always at the root. After an insert or delete, the heap fixes itself by moving one item up or down a single path, which has length about log n. A heap is usually stored in a plain array, so it also saves memory.

   **Why the other options are wrong**
   - **(b) Graph:** a general network of vertices and edges; it has no built-in "highest first" order.
   - **(c) Stack:** gives back the most recently added item (LIFO), not the highest-priority one.
   - **(d) Table:** a plain table must be scanned in O(n) to find the top item.

   **Remember for the exam**
   - Max-heap → max-priority queue; min-heap → min-priority queue.
   - Heap height = ⌊log₂ n⌋.
   - Insert = add at end + *heapify up* (bubble up); extract = swap root with last + *heapify down*.
   - Other heap types: binomial heap, Fibonacci heap (decrease-key in O(1) amortized, used in fast Dijkstra).
   - Java `PriorityQueue` and C++ `priority_queue` are heap-based.

   </details>

3. **What is the best way to implement priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) Array  
   (b) Linked List  
   (c) Heap  
   (d) Stack

   answer: c — Heap  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Heap.** A heap gives O(log n) insertion and O(log n) removal of the top item, with O(1) access to it, which beats every option based on a plain array, list or stack.

   A *priority queue* must always hand out the item with the highest (or lowest) priority. With a plain array or list you face a trade-off: keep it unsorted and finding the top costs O(n), or keep it sorted and inserting costs O(n). A *binary heap* avoids both costs. It is a complete binary tree where each parent beats its children in priority, so the winner always sits at the root. Fixing the order after a change takes only one walk up or down the tree, about log n steps.

   **Why the other options are wrong**
   - **(a) Array:** possible, but one of insert or delete costs O(n).
   - **(b) Linked List:** same O(n) problem; a sorted linked list must be walked to find the insert position.
   - **(d) Stack:** only gives the last-pushed item; it cannot order by priority.

   **Remember for the exam**

   | Operation on binary heap | Time |
   |---|---|
   | Find max/min (peek) | O(1) |
   | Insert | O(log n) |
   | Extract max/min | O(log n) |
   | Build heap from n items | O(n) |
   | Search arbitrary item | O(n) |

   - For array index i (0-based): left = 2i + 1, right = 2i + 2, parent = ⌊(i − 1)/2⌋.
   - Priority queues are used in Dijkstra's shortest path, Prim's MST, Huffman coding and event simulation.

   </details>

4. **In the priority queue, insertion and deletion take place at –** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Front and rear end  
   b) Only at the front end  
   c) Only at the rear end  
   d) Any position

   answer: d — Any position  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Any position.** In a priority queue an item is placed by its priority, not at a fixed end, and the item removed is the one with the highest priority, wherever it sits. So insertion and deletion are not tied to the front or rear.

   A normal *queue* is strict: insert at the rear, delete at the front (FIFO). A *priority queue* changes the rule. Every item has a *priority* value, and the highest-priority item is served first.
   - In a **sorted list** implementation, a new item is inserted in the middle, at whatever spot keeps the list in priority order.
   - In an **unsorted list** implementation, the item is added anywhere (usually the end), but deletion must find and remove the highest-priority item, which can be at any position.
   - In a **heap**, the new item moves up to its correct level, and after removing the root the last item moves down.

   In every case the positions depend on priorities, so the textbook MCQ answer is "any position".

   **Why the other options are wrong**
   - **a) Front and rear end:** describes an ordinary FIFO queue (insert at rear, delete at front), or a deque if both ends are allowed.
   - **b) Only at the front end:** describes neither; only deletion is at the front in a normal queue.
   - **c) Only at the rear end:** a normal queue inserts at the rear but never deletes there.

   **Remember for the exam**

   | Structure | Insertion | Deletion |
   |---|---|---|
   | Stack | Top | Top |
   | Linear queue | Rear | Front |
   | Circular queue | Rear (wraps around) | Front |
   | Deque | Both ends | Both ends |
   | Input-restricted deque | One end | Both ends |
   | Output-restricted deque | Both ends | One end |
   | Priority queue | By priority (any position) | Highest priority (any position) |

   - Two kinds: ascending (smallest first) and descending (largest first) priority queue.
   - Items with equal priority are served in FIFO order.

   </details>

5. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 118]*  
   (a) Leaf  
   (b) Internal node  
   (c) Root  
   (d) Outside

   answer: c — Root  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Root.** In a max-heap every parent is greater than or equal to its children, so the largest value always ends up at the root.

   A *max-heap* is a *complete binary tree* (all levels full except possibly the last, which is filled from the left) that obeys the *max-heap property*: the value of each node is ≥ the values of its children. Follow any path from a leaf up to the top: the values never decrease. So the top node, the *root*, holds the biggest value in the whole heap. That is why reading the maximum of a max-heap takes only O(1) time.

   ![Three valid max-heaps, each with the largest value 8 at the root](images/data-structure-valid-max-heaps.webp)
   *Figure: In every valid max-heap the largest key (8) is at the root. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) Leaf:** leaves hold the smaller values in a max-heap; in a **min**-heap the largest value is in one of the leaves.
   - **(b) Internal node:** an internal node (other than the root) always has a parent that is at least as large.
   - **(d) Outside:** every element of a heap is stored inside the tree (or its array).

   **Remember for the exam**

   | | Max-heap | Min-heap |
   |---|---|---|
   | Root holds | Largest | Smallest |
   | Rule | Parent ≥ children | Parent ≤ children |
   | Largest element | Root | Some leaf |
   | Used in | Heap sort (ascending), max-priority queue | Dijkstra, Prim, min-priority queue |

   - Root of a heap is at index 0 (or 1 in 1-based arrays).
   - Extract-max: O(log n); find-max: O(1); build-heap: O(n).
   - A heap is **not** a binary search tree.

   </details>

6. **For a n-element min-Heap:** *[49th Special BCS (Computer Science) nipu bhai mcq 828]*  
   (a) The smallest element can be found anywhere in the heap  
   (b) It is a type of binary search tree  
   (c) Accessing an arbitrary element is an O(n) operation  
   (d) The largest element is always at the root

   answer: c — Accessing an arbitrary element is an O(n) operation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Accessing an arbitrary element is an O(n) operation.** A heap only orders parents against their children, so it gives no left/right rule to guide a search; finding a given value may mean checking every node.

   A *min-heap* is a complete binary tree in which each parent is ≤ its children. This one rule keeps the smallest item at the root, but it says nothing about how the left and right subtrees compare. So, unlike a binary search tree, you cannot decide "go left" or "go right" when looking for a value. In the worst case you must look at all n items, which is **O(n)** time.

   **Why the other options are wrong**
   - **(a) The smallest element can be found anywhere:** no; in a min-heap it is always at the root, found in O(1).
   - **(b) It is a type of binary search tree:** no; a BST needs left < root < right, while a heap only needs parent ≤ children. For example, the left child of the root may be larger than the right child.
   - **(d) The largest element is always at the root:** that is true for a **max**-heap. In a min-heap the largest element is in one of the leaves (roughly the last ⌈n/2⌉ positions of the array).

   **Remember for the exam**

   | Operation on min-heap | Time |
   |---|---|
   | Find minimum | O(1) |
   | Insert | O(log n) |
   | Delete minimum | O(log n) |
   | Search arbitrary value | O(n) |
   | Find maximum | O(n), but only among leaves |
   | Build heap | O(n) |

   - Leaves of an n-element heap (0-based array) are at indices ⌊n/2⌋ to n − 1.
   - Heap sort: O(n log n) in all cases, in-place, not stable.

   </details>

## Hashing & Hash Tables (6)

1. **What data structure is often results in a time-space tradeoff by using extra memory to speed up operations?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Arrays  
   (b) Hash tables  
   (c) Stacks  
   (d) Queues

   answer: b — Hash tables  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Hash tables.** A hash table deliberately keeps more slots than items, spending extra memory so that search, insert and delete run in about O(1) time on average. That is a classic *time-space tradeoff*.

   A *time-space tradeoff* means you use more memory to save time, or accept more time to save memory. A *hash table* stores each key in an array slot chosen by a *hash function* (a formula that turns the key into an index). To keep *collisions* (two keys landing on the same slot) rare, the table is kept partly empty: the *load factor* (items ÷ slots) is usually held below about 0.7, and the table is resized when it gets too full. That unused space is the price paid for near-constant-time lookups.

   **Why the other options are wrong**
   - **(a) Arrays:** a plain array uses exactly the memory needed; searching an unsorted array still costs O(n).
   - **(c) Stacks:** use no extra memory to speed things up; they only allow access to the top.
   - **(d) Queues:** same as stacks; access is only at the front and rear, with no speed-for-space trade.

   **Remember for the exam**
   - Hash table average search/insert/delete: O(1); worst case (all keys collide): O(n).
   - Collision handling: *separate chaining* (a list per slot) or *open addressing* (linear probing, quadratic probing, double hashing).
   - Other time-space tradeoff examples: lookup tables, caching, memoization in dynamic programming, indexes in databases.
   - Linear probing suffers from *primary clustering*; quadratic probing from *secondary clustering*.

   </details>

2. **The average search time for a hash table using separate chaining with a load factor α is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) O (1 + α)  
   (b) O (α2)  
   (c) O (log α)  
   (d) O (α)

   answer: a — O (1 + α)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) O(1 + α).** With separate chaining, a search computes the hash once (the "1") and then walks a chain whose average length is the load factor α.

   *Separate chaining* is a way to handle *collisions* (two keys hashing to the same slot): every slot holds a linked list, and all keys that land there are stored in that list. The *load factor* α = n / m, where n is the number of keys and m is the number of slots. If the hash function spreads keys evenly (*simple uniform hashing*), each list has about α keys on average.

   ![Separate chaining: a 5-slot table where keys 12 and 22 share slot 2 in a linked list](images/data-structure-separate-chaining-example.webp)
   *Figure: Separate chaining keeps colliding keys in a list at the same slot. Source: GeeksforGeeks.*

   So a search costs: O(1) to compute the hash and reach the slot, plus O(α) to scan that list. Total: **O(1 + α)**. If α stays constant (for example, the table grows when it fills), search is O(1).

   **Why the other options are wrong**
   - **(b) O(α²):** nothing is compared pairwise; each key in the chain is checked once.
   - **(c) O(log α):** chains are plain linked lists, not sorted trees, so there is no halving.
   - **(d) O(α):** misses the constant cost of computing the hash; when α is near 0 the search still takes O(1), not "zero" time.

   **Remember for the exam**
   - Load factor α = n / m; with chaining α can be greater than 1.
   - Unsuccessful search (chaining): Θ(1 + α); successful search: Θ(1 + α/2) on average.
   - Worst case (all keys in one chain): O(n).
   - Open addressing needs α < 1; expected probes for an unsuccessful search ≈ 1/(1 − α).

   </details>

3. **Which of the following symbol table implementation is best suited if access time is to be minimum?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) Linear list  
   (b) Linked list  
   (c) Hash table  
   (d) Self-organizing list

   answer: c — Hash table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Hash table.** A hash table jumps straight to the slot for a name using a hash function, so lookups take O(1) time on average, which is the fastest of the options.

   A *symbol table* is a data structure the compiler uses to record every identifier (variable, function, class name) with its details, such as type, scope and memory address. The compiler looks things up in it all the time, so access speed matters. In a *hash table* the identifier's name is passed through a *hash function* that gives an array index directly. No scanning is needed, so the average cost of insert and lookup is O(1). This is why most real compilers use hashing for the symbol table.

   **Why the other options are wrong**
   - **(a) Linear list:** names must be scanned one by one; lookup is O(n).
   - **(b) Linked list:** the same O(n) scanning cost, plus pointer overhead.
   - **(d) Self-organizing list:** moves recently used names toward the front, which helps a little in practice, but the worst case is still O(n).

   **Remember for the exam**

   | Symbol table implementation | Insert | Lookup |
   |---|---|---|
   | Linear list (unsorted array) | O(1) | O(n) |
   | Linked list | O(1) | O(n) |
   | Self-organizing list | O(1) | O(n) worst, better on average |
   | Binary search tree | O(log n) avg | O(log n) avg |
   | Hash table | O(1) avg | O(1) avg |

   - The symbol table is used by almost every phase of the compiler, from lexical analysis to code generation.
   - Scope handling is often done with a stack of hash tables, one per block.

   </details>

4. **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 901]*  
   (a) 0.012506  
   (b) 1.25  
   (c) 80  
   (d) 8000

   answer: c — 80  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 80.** Load factor = number of elements ÷ number of slots = 2000 ÷ 25 = 80.

   The *load factor* (written α) tells how full a hash table is. It is the average number of elements per slot:

   $\alpha = \dfrac{n}{m}$, where n = number of stored elements and m = number of slots.

   Here n = 2000 and m = 25, so α = 2000 / 25 = **80**. A load factor greater than 1 is possible only with *separate chaining*, where each slot holds a linked list; here each list has 80 elements on average.

   **Why the other options are wrong**
   - **(a) 0.012506:** close to 25 ÷ 2000 = 0.0125, i.e. the formula turned upside down (slots ÷ elements).
   - **(b) 1.25:** has no valid derivation from these numbers.
   - **(d) 8000:** not elements ÷ slots; it does not match any correct use of the formula.

   **Remember for the exam**
   - α = n / m.
   - Separate chaining: α can be > 1; average search time O(1 + α).
   - Open addressing (linear/quadratic probing, double hashing): α must stay below 1, since each slot holds one key.
   - Many libraries resize (rehash) the table when α passes about 0.75 (Java `HashMap` default).
   - Smaller α → fewer collisions, faster search, but more wasted memory.

   </details>

5. **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is—[ একটি হ্যাশ টেবিলে ২৫টি স্লট আছে এবং এতে ২০০০টি এলিমেন্ট জমা রাখা হয়। ওই হ্যাশ টেবিলের লোড ফ্যাক্টর (Load factor) কত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a)  
   0. 012506  
   (b)  
   1. 25  
   (c) 80  
   (d) 8000

   answer: c — 80  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 80.** Load factor α = number of stored elements ÷ number of slots = 2000 ÷ 25 = 80.

   A *hash table* stores keys in an array of *slots* (also called buckets). The *load factor* (α) tells how full the table is on average:

   $\alpha = n / m$

   where n is the number of elements and m is the number of slots. Here n = 2000 and m = 25, so α = 2000 / 25 = **80**. With *chaining* (each slot keeps a linked list of its keys), α = 80 means each chain holds about 80 keys on average. This is GATE CS 2015, and its key is 80.

   Why the others are wrong:
   - **(a) 0.0125:** this is 25 ÷ 2000, the ratio turned upside down.
   - **(b) 1.25:** has no link to these numbers.
   - **(d) 8000:** not a ratio of the given values (it looks like a multiplication error).

   **Remember for the exam**
   - With chaining, α can be greater than 1; with *open addressing* (linear/quadratic probing, double hashing), α must stay ≤ 1 because each slot holds one key.
   - Average successful search with chaining: about $1 + \alpha/2$; unsuccessful: about $1 + \alpha$.
   - Many libraries *rehash* (double the table size) when α passes a limit, e.g. 0.75 in Java's HashMap.
   - A good hash function spreads keys evenly to keep chains short.

   </details>

6. **Which of the following symbol table implementation is best suited if access time is to be minimum?[ যদি অ্যাক্সেস টাইম সর্বনিম্ন করতে হয়, তবে সিম্বল টেবিল (Symbol table) ইমপ্লিমেন্টেশনের জন্য কোনটি সবচেয়ে উপযুক্ত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) Linear list  
   (b) Linked list  
   (c) Hash table  
   (d) Self-organizing list

   answer: c — Hash table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Hash table.** A hash table finds an identifier in O(1) average time, which is the fastest of the given options.

   A *symbol table* is a data structure a compiler uses to store every identifier (variable, function, class name) with its details, such as type, scope and memory location. The compiler looks up this table again and again during lexical analysis, parsing, semantic analysis and code generation, so fast lookup matters.

   In a hash table, a *hash function* turns the identifier's name into an array index. The compiler jumps straight to that slot instead of scanning, so insert and search take constant time on average.

   Why the others are wrong:
   - **(a) Linear list:** an array searched from start to end; lookup is O(n).
   - **(b) Linked list:** same sequential search; lookup is O(n).
   - **(d) Self-organizing list:** moves recently used entries to the front, which helps a little in practice, but its worst case is still O(n).

   **Remember for the exam**

   | Symbol table implementation | Insert | Lookup |
   |---|---|---|
   | Linear list (array) | O(1) | O(n) |
   | Linked list | O(1) | O(n) |
   | Binary search tree | O(log n) avg | O(log n) avg |
   | Hash table | O(1) avg | O(1) avg |

   - The symbol table is created and first filled by the lexical analyzer and used by all later phases.
   - Scope handling often uses a stack of hash tables, one per block.

   </details>
