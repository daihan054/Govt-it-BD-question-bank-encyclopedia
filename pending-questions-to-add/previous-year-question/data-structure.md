<!-- TOC START -->
**Table of Contents** — 7 subtopics · 146 questions

MCQ **previous-year questions** for **Data Structure**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Stack & Queue (42)](#stack--queue-42)
- [Tree & Binary Search Tree (41)](#tree--binary-search-tree-41)
- [Graphs & Graph Theory (20)](#graphs--graph-theory-20)
- [Data Structure Basics (20)](#data-structure-basics-20)
- [Linked List (12)](#linked-list-12)
- [Priority Queue & Heap (9)](#priority-queue--heap-9)
- [Hashing & Hash Tables (2)](#hashing--hash-tables-2)

<!-- TOC END -->

---

## Stack & Queue (42)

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

15. **The following postfix expression is evaluated where A = 4, B = 3, C = 5 and D = 6. What is its result?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*
   ```
   A B 2 * + D B - C * -
   ```

   (a) −3  
   (b) 0  
   (c) −5  
   (d) 403

   answer: c — −5  
   explanation: Substitute the values and evaluate with a stack, left to right:

   ```
   4 3 2 * + 6 3 - 5 * -
   = 4 6 + 6 3 - 5 * -     (3 * 2 = 6)
   = 10 6 3 - 5 * -        (4 + 6 = 10)
   = 10 3 5 * -            (6 - 3 = 3)
   = 10 15 -               (3 * 5 = 15)
   = -5                    (10 - 15)
   ```

   The result is **−5**.

16. **Which one of the following is an application of the stack data structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Managing function calls  
   (b) The stock span problem  
   (c) Arithmetic expression evaluation  
   (d) All of the above

   answer: d — All of the above  
   explanation:

   - Runtime environments use a stack (the call stack) to manage function calls and recursion.
   - The stock span problem finds how many consecutive days just before a given day had a price lower than or equal to that day's price. A stack solves it in O(n).
   - Compilers and calculators use stacks to evaluate arithmetic expressions and to convert them (for example, infix to postfix or prefix).

   All three are stack applications, so the answer is **All of the above**.

17. **The minimum number of stacks needed to implement a queue is —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: A queue needs **2** stacks: one stack receives new elements (enqueue = push), and when a dequeue is needed, elements are moved to the second stack, which reverses their order so the oldest element is on top (dequeue = pop). One stack alone gives LIFO order, not FIFO.

18. **What is the prefix form of the expression A + (B - C) * D?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: + A * - B C D**

   Convert the innermost part first, following precedence:

   - (B - C) → `- B C`
   - (B - C) * D → `* - B C D`
   - A + [ ... ] → `+ A * - B C D`

   So the prefix (Polish) expression is **+A*-BCD**.

19. **Which data structure is needed to convert infix notation to postfix notation?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Branch  
   (b) Tree  
   (c) Queue  
   (d) Stack

   answer: d — Stack  
   explanation: The conversion uses a **stack** to hold operators and parentheses. Operands go straight to the output, while operators wait on the stack until an operator of lower precedence (or a closing parenthesis) arrives, then they are popped to the output. A queue or tree does not give this last-in-first-out behaviour.

20. **Find the value of the following prefix expression: * + 2 - 2 1 / - 4 2 + - 5 3 1** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) 2  
   (b) 12  
   (c) 10  
   (d) 4

   answer: a — 2  
   explanation: Split the prefix expression into its two operands of `*`:

   - `+ 2 - 2 1` = 2 + (2 − 1) = **3**
   - `/ - 4 2 + - 5 3 1` = (4 − 2) / ((5 − 3) + 1) = 2 / 3

   Result = 3 × (2/3) = **2**.

   (The same value is found by scanning right to left with a stack: push operands, and for each operator pop two values, apply it, and push the result.)

21. **A Stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) Last In First Out  
   (b) First In Last Out  
   (c) Last In Last Out  
   (d) First In First Out

   answer: a — Last In First Out  
   explanation: A stack adds and removes items at the same end (the top), so the last item pushed is the first one popped: **LIFO (Last In First Out)**. "First In Last Out" (FILO) describes the same behaviour, but LIFO is the standard name. First In First Out (FIFO) describes a queue.

22. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Stack  
   (b) Linked list  
   (c) Queue  
   (d) Graph

   answer: a — Stack  
   explanation: A **stack** is Last In, First Out (LIFO): the item pushed last is the first one popped, like a pile of plates.

   A queue is the opposite (FIFO, First In First Out). A linked list and a graph have no fixed LIFO/FIFO access rule.

23. **Which of the following data structures can be used both as a Stack and a Queue?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   (a) Vector  
   (b) Hash Table  
   (c) Deque  
   (d) Binary Search Tree

   answer: c — Deque  
   explanation: A **deque** (double-ended queue) is a special queue in which insertion and deletion can be done at both the front and the rear.

   - Insert and delete at the **same** end → it behaves like a **stack** (LIFO).
   - Insert at one end and delete at the other → it behaves like a **queue** (FIFO).

   A hash table and a binary search tree organise data by key, not by arrival order.

24. **What is the postfix expression of the string a+(b-c)*d?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957]*  
   (a) abc-d*+  
   (b) abcd-*+  
   (c) ad*bc-  
   (d) abc-d+*

   answer: a — abc-d*+  
   explanation: Convert with an operator stack (operands go straight to the output):

   | Symbol scanned | Stack | Output |
   |---|---|---|
   | a |  | a |
   | + | + | a |
   | ( | + ( | a |
   | b | + ( | a b |
   | - | + ( - | a b |
   | c | + ( - | a b c |
   | ) | + | a b c - |
   | * | + * | a b c - |
   | d | + * | a b c - d |
   | end | (pop all) | a b c - d * + |

   `*` has higher precedence than `+`, so it is pushed on top of `+` and popped first.

   Postfix = **abc-d*+**.

25. **Which one is the characteristic of a Stack ADT?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959]*  
   (a) Sequential Index  
   (b) Last In First Out  
   (c) First In First Out  
   (d) Key Indexing

   answer: b — Last In First Out  
   explanation: A stack is an Abstract Data Type (ADT) that allows all data operations (push and pop) at **one end only**, called the top. At any time we can access only the top element, so the item inserted last is removed first: **LIFO (Last In First Out)**.

   FIFO (First In First Out) is the characteristic of a queue.

26. **A queue of size N is implemented using a non-circular singly linked list with a front and a rear pointer. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. What is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973]*  
   (a) O(1), O(1)  
   (b) O(1), O(n)  
   (c) O(n), O(1)  
   (d) O(n), O(n)

   answer: b — O(1), O(n)  
   explanation: **Enqueue (insert at the front)** takes constant time, Θ(1), because only two pointers change:

   ```
   Create a node P
   P->data = data
   P->next = head
   head = P
   ```

   **Dequeue (delete at the rear)** needs the *second-last* node, so that its `next` can be set to NULL. In a singly linked list we cannot go backwards from the rear node, so we must walk the list from the head:

   ```
   temp = head
   while (temp->next->next != NULL)
       temp = temp->next
   temp->next = NULL
   rear = temp
   ```

   This traversal takes Θ(n) on every dequeue. So the answer is **O(1), O(n)**.

27. **What is the postfix expression of the string a+(b-c)*d?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   (a) abc-d*+  
   (b) abcd*+  
   (c) ad*bc-  
   (d) abc-d+*

   answer: a — abc-d*+  
   explanation: Convert step by step, inner brackets first:

   - (b-c) becomes bc-
   - (b-c)*d becomes bc-d*
   - a + (that) becomes abc-d*+

   So the postfix form is abc-d*+.

28. **Which one is the characteristic of a Stack ADT?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*  
   (a) Sequential Index  
   (b) Last In First Out  
   (c) First In First Out  
   (d) Key Indexing

   answer: b — Last In First Out  
   explanation: A stack is Last In First Out (LIFO): the element pushed last is popped first, because insertion and removal happen only at the top. First In First Out (FIFO) is the characteristic of a queue.

29. **What will be the state of the stack after executing the following operations?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*
   push(1), push(2), pop(), push(4), push(5), pop()

   (a) 2, 5  
   (b) 2, 4  
   (c) 4, 5  
   (d) 1, 4

   answer: d — 1, 4  
   explanation: Trace the stack (bottom → top):

   - push(1) → [1]
   - push(2) → [1, 2]
   - pop() → removes 2 → [1]
   - push(4) → [1, 4]
   - push(5) → [1, 4, 5]
   - pop() → removes 5 → [1, 4]

   So the stack holds **1, 4**.

30. **Suppose you are implementing a queue of size N using a non-circular singly linked list having a front and a rear pointer. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. Which one of the following is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively, on this data structure?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1003]*  
   (a) O(1), O(1)  
   (b) O(1), O(n)  
   (c) O(n), O(1)  
   (d) O(n), O(n)

   answer: b — O(1), O(n)  
   explanation: **Enqueue (insert at front)** takes constant time, Θ(1), because only a couple of pointers change:

   ```
   P = new node
   P->data = data
   P->next = head
   head = P
   ```

   **Dequeue (delete at rear)** needs the address of the **second-last** node so that its `next` can be set to NULL. In a singly linked list we cannot move backwards from the rear, so we must walk from the head:

   ```
   temp = head;
   while (temp->next->next != NULL)
       temp = temp->next;
   temp->next = NULL;
   rear = temp;
   ```

   This walk visits the whole list, so dequeue takes Θ(n). The answer is **O(1), O(n)**.

31. **The terms push and pop are related to the** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   (a) array  
   (b) stacks  
   (c) lists  
   (d) All of these

   answer: b — stacks  
   explanation: **Push** adds an item to the top of a **stack**, and **pop** removes the item from the top. A stack works in LIFO (Last In, First Out) order.

32. **The data structure required to check whether an expression contains balanced parentheses is:** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) Stack  
   (b) Queue  
   (c) Array  
   (d) Tree

   answer: a — Stack  
   explanation: A **stack** is used. Scan the expression: push every opening bracket, and for every closing bracket pop the top and check that it matches. The expression is balanced if every closing bracket matches and the stack is empty at the end. Stacks are also used for tracking local variables at run time and in compiler syntax analysis.

33. **Pushing an element into a stack that already has five elements and a stack size of 5 results in:** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

   answer: a — Overflow  
   explanation: The stack is already full, so pushing one more element causes **overflow**. Underflow is the opposite: trying to pop from an empty stack.

34. **The terms push and pop are related to:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Array  
   (b) List  
   (c) Stack  
   (d) All of these

   answer: c — Stack  
   explanation: **Push** (add on top) and **pop** (remove from top) are the two basic operations of a **stack**, which follows LIFO (last in, first out).

35. **Which of these data structures is used by the operating system to manage recursion in Java?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Array  
   (b) Stack  
   (c) Queue  
   (d) Tree

   answer: b — Stack  
   explanation: Recursion is managed with a **stack** (the call stack). Each recursive call pushes a new frame with its parameters and local variables, and each return pops it, so the last call made is the first to finish (LIFO).

36. **Which of the following names does not relate to stacks?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1032]*  
   (a) FIFO list  
   (b) LIFO list  
   (c) Piles  
   (d) Push-down lists

   answer: a — FIFO list  
   explanation: A stack is an ordered list where insertion (`push`) and removal (`pop`) happen only at one end, the **top**, just like a pile of objects.

   - A stack is **LIFO** (Last In First Out), also called FILO.
   - It is also known as a pile or a push-down list.
   - Overflow happens when it is full and underflow when it is empty.

   **FIFO** (First In First Out) describes a queue, not a stack.

37. **The data structure required to evaluate a postfix expression is** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) Queue  
   (b) Stack  
   (c) Array  
   (d) linked-list

   answer: b — Stack  
   explanation: To evaluate postfix, scan left to right: push each operand onto a **stack**; when an operator comes, pop the top two operands, apply the operator and push the result. The final value left on the stack is the answer.

38. **Which data structure allows deleting data elements from the front and inserting at the rear?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Stacks  
   (b) Queues  
   (c) Dequeue  
   (d) Binary search tree

   answer: b — Queues  
   explanation: A queue is an ordered list where new items are added at one end, called the **rear**, and items are removed from the other end, called the **front**. So it works as FIFO (First In, First Out). A stack inserts and deletes at the same end (top). A dequeue (double-ended queue) allows insertion and deletion at both ends, so it is not limited to front-delete/rear-insert.

39. **The terms push and pop are related to:** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   (a) Array  
   (b) Lists  
   (c) Stacks  
   (d) All of the above

   answer: c — Stacks  
   explanation: In a **stack**, PUSH and POP are the two main operations. Push inserts an element on the top of the stack and pop removes the element from the top.

40. **Which is correct for a stack?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   (a) FIFO  
   (b) LIFO  
   (c) Both  
   (d) None

   answer: b — LIFO  
   explanation: A stack is a linear data structure that follows the **LIFO (Last In, First Out)** principle: the last element added is the first one to be removed. FIFO is the rule of a queue.

41. **Find the correctly arranged data after the stack operations push(1), push(2), pop, push(1), push(2), pop, pop, pop, push(2).** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) 2 2 1 1 2  
   (b) 2 2 1 2 1  
   (c) 2 2 2 2 1  
   (d) 2 2 2 1 2

   answer: a — 2 2 1 1 2  
   explanation: Trace the stack (top on the right) and write down each popped value:

   | Operation | Stack | Output so far |
   |---|---|---|
   | push(1) | 1 | |
   | push(2) | 1, 2 | |
   | pop | 1 | 2 |
   | push(1) | 1, 1 | 2 |
   | push(2) | 1, 1, 2 | 2 |
   | pop | 1, 1 | 2, 2 |
   | pop | 1 | 2, 2, 1 |
   | pop | empty | 2, 2, 1, 1 |
   | push(2) | 2 | 2, 2, 1, 1 |

   The popped values are 2, 2, 1, 1, and the last push leaves 2 in the stack. So the data in order is **2 2 1 1 2**.

42. **Stack operations are:** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) delete, insertion  
   (b) insertion, delete  
   (c) push, pop  
   (d) pop, push

   answer: c — push, pop  
   explanation: The two basic stack operations are named **push** (insert an element on the top) and **pop** (remove the top element). They are always listed as "push and pop", because an element must be pushed before it can be popped.

## Tree & Binary Search Tree (41)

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

18. **Which of the following represents the post-order traversal of the binary tree below?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*
   ```
             10
           /    \
          3      13
         / \       \
        2   7       18
           / \     /
          4   8   15
   ```

   (a) 2, 3, 4, 7, 8, 10, 13, 15, 18  
   (b) 2, 4, 8, 7, 3, 15, 18, 13, 10  
   (c) 10, 3, 2, 7, 4, 8, 13, 18, 15  
   (d) 10, 3, 13, 2, 7, 18, 4, 8, 15

   answer: b — 2, 4, 8, 7, 3, 15, 18, 13, 10  
   explanation: Post-order visits **Left → Right → Root**, so the root (10) always comes last.

   - Left subtree of 10 (rooted at 3): 2, then subtree 7 → 4, 8, 7, then 3 → **2, 4, 8, 7, 3**
   - Right subtree of 10 (rooted at 13): subtree 18 → 15, 18, then 13 → **15, 18, 13**
   - Root: **10**

   Result: 2, 4, 8, 7, 3, 15, 18, 13, 10.

   The other options are the in-order (a), pre-order (c) and level-order (d) traversals of the same tree.

19. **Given a binary tree with root 10, left subtree rooted at 5, and right subtree rooted at 15, which of the following is the post-order traversal?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) 10, 5, 15  
   (b) 5, 15, 10  
   (c) 15, 5, 10  
   (d) 5, 10, 15

   answer: b — 5, 15, 10  
   explanation: Post-order visits **Left → Right → Root**: left child 5, right child 15, then root 10 → **5, 15, 10**.

   10, 5, 15 is pre-order and 5, 10, 15 is in-order.

20. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 901]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  
   explanation: **Build the tree:** 7 is the root; 5 goes left of 7; 1 left of 5; 8 right of 7; 3 right of 1; 6 right of 5; 0 left of 1; 9 right of 8; 4 right of 3; 2 left of 3.

   ```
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

   **In-order traversal** visits left subtree, root, right subtree. In a BST this always gives the keys in sorted (ascending) order: **0 1 2 3 4 5 6 7 8 9**. Option (c) is the pre-order and option (b) is the post-order sequence.

21. **A binary search tree is constructed by inserting the numbers 60, 25, 72, 15, 30, 68, 13, 18 in order. The number of nodes in the left subtree of the root is —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  
   explanation: The first number inserted, **60**, becomes the root. In a BST every key smaller than the root goes into its left subtree, and every larger key into its right subtree (whether or not the tree is balanced). The keys smaller than 60 are 25, 15, 30, 13 and 18, so the left subtree has **5** nodes; 72 and 68 go to the right subtree.

22. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: Every node has 0 or 2 children, so this is a full binary tree. To make it as tall as possible, each level should have just one internal node, whose other child is a leaf. Each extra level then adds 2 nodes:

   - height 0: 1 node, height 1: 3 nodes, height 2: 5 nodes, …, so $n = 2h + 1$.
   - For n = 11: $h_{max} = \frac{n-1}{2} = \frac{11-1}{2} = 5$ (height counted in edges).

23. **Level order traversal of a rooted tree can be done by starting from the root and performing —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  
   explanation: Level order traversal visits every node at level k before any node at level k + 1. That is exactly **breadth first search** (BFS), which uses a queue.

   ```
             1
           /   \
          2 --> 3          level k
         / \   / \
        4-->5-->6-->7      level k + 1
   ```

24. **What is the minimum number of nodes in a binary tree of height h?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: h + 1**

   A binary tree has the fewest nodes when every level holds only one node (a skewed tree, like a chain). If the height h is counted in edges, there are h + 1 levels, so the minimum number of nodes is **h + 1**. (If height is counted as the number of levels, the minimum is simply h.)

25. **Which data structure is suitable to represent a hierarchical relationship between elements?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Tree

   answer: d — Tree  
   explanation: A **tree** has a root and parent–child links, so it naturally shows a hierarchy (for example a folder structure or an organisation chart). Stacks, queues and lists are linear: each element has only one next element.

26. **How many children does a node of a binary tree have?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) 2  
   (b) 0  
   (c) 0 or 1 or 2  
   (d) Any number of children

   answer: c — 0 or 1 or 2  
   explanation: In a binary tree each node can have **at most two** children. So a node may have 0 children (a leaf), 1 child or 2 children. "Any number of children" describes a general (n-ary) tree.

27. **A B* tree can contain a maximum of 7 pointers in a node. What is the minimum number of keys in leaves?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) 6  
   (b) 3  
   (c) 4  
   (d) 7

   answer: c — 4  
   explanation: The book marks (b), but the correct answer is (c) 4.

   A maximum of 7 pointers in a node means the order of the B* tree is n = 7. A B* tree keeps every non-root node at least **two-thirds full**, so a leaf holds at most n − 1 = 6 keys and at least ⌊(2n − 1)/3⌋ keys:

   ⌊(2 × 7 − 1)/3⌋ = ⌊13/3⌋ = **4**

   The answer 3 would be the minimum for an ordinary B-tree of order 7 (⌈7/2⌉ − 1 = 3), which is only half full.

28. **An example of a hierarchical data structure is-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) Array  
   (b) Link list  
   (c) Tree  
   (d) Ring

   answer: c — Tree  
   explanation: A **tree** stores data in levels (root, children, grandchildren …), so it is hierarchical. Arrays, linked lists and rings (circular lists) are linear data structures.

29. **The postorder traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1. The inorder traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. What is the height of the binary tree?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: a — 4  
   explanation: Build the tree from the two traversals:

   - The last node in postorder, **1**, is the root. In inorder, (8, 6, 9, 4, 7, 2, 5) is left of 1 and (3) is right of it.
   - Left part, postorder (8, 9, 6, 7, 4, 5, 2): root **2**; inorder gives left (8, 6, 9, 4, 7) and right (5).
   - Postorder (8, 9, 6, 7, 4): root **4**; left (8, 6, 9), right (7).
   - Postorder (8, 9, 6): root **6**, with left child 8 and right child 9.

   ```text
                 1
                / \
               2   3
              / \
             4   5
            / \
           6   7
          / \
         8   9
   ```

   The longest root-to-leaf path is 1 → 2 → 4 → 6 → 8, which has 4 edges, so the height is **4**.

30. **In which tree structure do the heights of the left and right subtrees differ by not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*  
   (a) Binary tree  
   (b) Binary Search Tree  
   (c) AVL tree  
   (d) Binary Heap

   answer: c — AVL tree  
   explanation: An AVL tree is a self-balancing Binary Search Tree in which, for every node, the heights of the left and right subtrees differ by at most one. This difference is called the balance factor and can only be −1, 0 or 1. A plain binary tree or BST has no such rule.

31. **If we represent a binary tree using an array, what will be the children nodes of node n?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957]*  
   (a) 2n & 2n+1  
   (b) 2n & 2-n  
   (c) (n+1)/2 & n/2  
   (d) 2n & 2n-1

   answer: a — 2n & 2n+1  
   explanation: When a binary tree is stored in an array with the root at index **1**:

   - left child of node n is at index **2n**,
   - right child of node n is at index **2n + 1**,
   - parent of node n is at index ⌊n/2⌋.

   Example: the root (1) has children at 2 and 3; node 2 has children at 4 and 5.

   (If the root is stored at index 0 instead, the children are at 2n + 1 and 2n + 2.)

32. **Maximum how many nodes can be placed at level N of a binary tree (root at level 0)?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   (a) $2^N$  
   (b) $2^{N-1}$  
   (c) $2^{N-1}-1$  
   (d) $N^2$

   answer: a — $2^N$  
   explanation: Each node has at most 2 children, so the number of nodes can double at every level: level 0 has 1 node, level 1 has 2, level 2 has 4, so level N has at most **$2^N$** nodes. (If the root is counted as level 1, it becomes $2^{N-1}$; and a whole tree of height N has at most $2^{N+1}-1$ nodes.)

33. **The preorder traversal of a binary search tree is 40, 20, 10, 30, 60, 50. Which one is the postorder traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973]*  
   (a) 30, 50, 60, 70  
   (b) 10, 30, 20, 50, 60, 40  
   (c) 60, 30, 70  
   (d) 70, 50, 30, 10, 20, 40

   answer: b — 10, 30, 20, 50, 60, 40  
   explanation:

   - **Inorder traversal:** Left → Root → Right
   - **Preorder traversal:** Root → Left → Right
   - **Postorder traversal:** Left → Right → Root

   In preorder the first value, 40, is the root. Values smaller than 40 (20, 10, 30) form the left subtree and larger ones (60, 50) the right subtree. Building the BST gives:

   ```
           40
          /  \
        20    60
       /  \   /
     10   30 50
   ```

   Postorder: left subtree (10, 30, 20), right subtree (50, 60), then root (40) → **10, 30, 20, 50, 60, 40**.

34. **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977]*  
   (a) Pre-order traversal  
   (b) Post-order traversal  
   (c) In-order traversal  
   (d) BFS traversal

   answer: c — In-order traversal  
   explanation: In a BST, every value in the left subtree is smaller than the node and every value in the right subtree is larger. In-order traversal visits left subtree, then node, then right subtree, so it always outputs the values in ascending order. Pre-order, post-order and BFS do not guarantee sorted output.

35. **In which tree structure does the height of the left and right subtrees differ by not more than 1?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) Binary Tree  
   (b) Binary Search Tree  
   (c) AVL Tree  
   (d) Binary Heap

   answer: c — AVL Tree  
   explanation: An AVL tree is a self-balancing Binary Search Tree in which, for every node, the heights of the left and right subtrees differ by at most one. A plain binary tree or BST has no such height rule.

36. **If we represent a binary tree using an array, what will be the children of node "n"?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   (a) 2n & 2n+1  
   (b) 2n & 2-n  
   (c) (n+1)/2 & n/2  
   (d) 2n & 2n-1

   answer: a — 2n & 2n+1  
   explanation: With 1-based array indexing, the left child of node n is at 2n and the right child is at 2n + 1 (the parent is at n/2). In the tree below, node 3 has children 6 = 2×3 and 7 = 2×3 + 1.

   ```text
            (1)
           /   \
        (2)     (3)
       /  \     /  \
     (4)  (5) (6)  (7)
   ```

37. **The pre-order traversal of a binary search tree is 40, 20, 10, 30, 60, 50. Which one is the post-order traversal of the tree?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1003]*  
   (a) 30, 50, 60, 70  
   (b) 10, 30, 20, 50, 60, 40  
   (c) 60, 30, 70  
   (d) 70, 50, 30, 10, 20, 40

   answer: b — 10, 30, 20, 50, 60, 40  
   explanation: To build a binary tree from a traversal, we also need the in-order sequence. For a **binary search tree** the in-order traversal is always the values in ascending order: 10, 20, 30, 40, 50, 60.

   Using pre-order 40, 20, 10, 30, 60, 50 with that in-order, the tree is:

   ```
           40
          /  \
        20    60
       /  \   /
      10  30 50
   ```

   Post-order visits left subtree, then right subtree, then the root: **10, 30, 20, 50, 60, 40**.

38. **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   (a) Pre-order traversal  
   (b) Post-order traversal  
   (c) In-order traversal  
   (d) BFS traversal

   answer: c — In-order traversal  
   explanation: In a BST, every left subtree holds smaller values and every right subtree holds larger values. **In-order** traversal visits left subtree, then the node, then right subtree, so it always outputs the values in ascending order.

39. **The maximum number of binary trees that can be formed with three unlabeled nodes is** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) 1  
   (b) 3  
   (c) 5  
   (d) 4

   answer: c — 5  
   explanation: The number of binary trees with n unlabeled nodes is the Catalan number:

   $$\frac{^{2n}C_n}{n+1}$$

   For n = 3: $^{6}C_3$ / (3 + 1) = 20 / 4 = **5**.

40. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) The left child is always lesser than its parent  
   (b) The right child is always greater than its parent  
   (c) The left and right subtrees should also be binary search trees  
   (d) Either the left or the right subtree should be a binary search tree, but not both

   answer: d — Either the left or the right subtree should be a binary search tree, but not both  
   explanation: In a BST, every left child (and left subtree) is smaller than the parent, every right child (and right subtree) is greater, and **both** subtrees must themselves be BSTs. So statement (d), which says only one subtree is a BST, is false.

41. **To represent hierarchical relationship between elements, which data structure is suitable?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   (a) Deque  
   (b) Priority  
   (c) Tree  
   (d) Graph

   answer: c — Tree  
   explanation: A **tree** has a root, parents and children, so it naturally shows a hierarchy (like a family tree or folder structure). A deque and a priority queue are linear structures, and a general graph has no fixed parent-child order.

## Graphs & Graph Theory (20)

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

15. **What is the number of edges in a complete graph with 5 nodes?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) 1  
   (b) 4  
   (c) 5  
   (d) 10

   answer: d — 10  
   explanation: In a complete graph every pair of vertices is joined by one edge, so the number of edges is n(n − 1)/2.

   For n = 5: 5 × 4 / 2 = **10**.

16. **What is the maximum number of possible nonzero values in an adjacency matrix of a simple graph with n vertices?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
   (a) n(n-1)/2  
   (b) n(n+1)/2  
   (c) n(n-1)  
   (d) n(n+1)

   answer: c — n(n-1)  
   explanation: The book marks (a), but the correct answer is (c) n(n − 1).

   The adjacency matrix has n × n entries. A simple graph has no self-loops, so all n diagonal entries are always 0. Every other entry can be 1 (when the graph is complete), so the maximum number of nonzero values is n² − n = **n(n − 1)**.

   n(n − 1)/2 is the maximum number of *edges* of an undirected graph; each such edge fills two symmetric entries of the matrix.

17. **Which of the following statements is/are true for an undirected graph?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 944]*
   - P: The number of odd-degree vertices is even.
   - Q: The sum of degrees of all vertices is even.

   (a) P only  
   (b) Q only  
   (c) Both P and Q  
   (d) Neither P nor Q

   answer: c — Both P and Q  
   explanation: **Q is true:** in an undirected graph each edge adds 1 to the degree of both its ends, so it increases the sum of degrees by 2. Therefore, sum of degrees = 2 × (number of edges), which is always even (handshaking lemma).

   **P is true:** sum of odd degrees + sum of even degrees = 2 × (number of edges). So sum of odd degrees = 2 × (number of edges) − sum of even degrees, and the right-hand side is even because the difference of two even numbers is even. A sum of odd numbers is even only when there is an even count of them, so the number of odd-degree vertices is even.

   **Example:**

   ```text
   A +-----------------+ B

     | \               |
     |    \            |
     |       \         |
     |          \      |
     |             \   |
   D +-----------------+ C
   ```

   Degrees: A = 3, B = 2, C = 3, D = 2. There are 2 odd-degree vertices (A and C), an even number, and the sum of degrees is 3 + 2 + 3 + 2 = 10, which is even. So both P and Q hold.

18. **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Trees (MST) you can form?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 1

   answer: c — 16  
   explanation: By Cayley's formula, a complete graph with n nodes has $n^{n-2}$ spanning trees. For n = 4: $4^{4-2} = 4^2 = 16$.

   If all edges have equal weight (or the graph is unweighted), every one of these spanning trees is a minimum spanning tree, so the maximum is 16.

19. **A graph having an edge from each vertex to every other vertex is called:** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022]*  
   (a) Tightly connected  
   (b) Strongly connected  
   (c) Weakly connected  
   (d) Loosely connected

   answer: a — Tightly connected  
   explanation: A graph in which every vertex has an edge to every other vertex is a **complete graph**, which this terminology calls **tightly connected**. A *strongly connected* directed graph only needs a path (possibly through other vertices) between every pair, not a direct edge, so it is a weaker condition.

20. **The degree of any vertex of a graph is:** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   (a) Number of vertices in a graph  
   (b) Number of vertices incident with the vertex  
   (c) Number of vertices adjacent to the vertex  
   (d) Number of edges incident to the vertex of the graph

   answer: d — Number of edges incident to the vertex of the graph  
   explanation: The book marks (b), but incidence is a relation between a vertex and an **edge**, not between two vertices. The **degree** of a vertex is the number of **edges incident** to it, i.e. the edges that have that vertex as an endpoint (a self-loop counts twice). An easy way to find it: draw a small circle around the vertex and count the edges that cross the circle.

## Data Structure Basics (20)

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

8. **In which data structures is recursion used?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Trees and graphs (also heaps)**

   Recursion fits structures that contain smaller copies of themselves. A tree's subtrees are trees, so traversals (inorder, preorder, postorder) are written recursively; graph DFS and heap operations (heapify) are also commonly recursive. Recursion itself is carried out by the computer using a stack (the call stack).

9. **What is the access methodology in arrays?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 940]*  
   (a) Sequential  
   (b) Random  
   (c) Relational  
   (d) Stochastic

   answer: b — Random  
   explanation: An array is a contiguous block of elements that you reach directly by their index. It is called **random access** because you can access any element you want, whenever you want, no matter which elements you accessed before or will access after: `a[i]` is found at *base address + i × element size* in O(1) time.

   By comparison, in a linked list the key to reach an element (usually a pointer to it) is stored in the previous node, so you cannot jump around; you must move **sequentially**, node after node, until you reach the one you want.

10. **Which of the following operations is not O(1) for an array of sorted data? You may assume that the array elements are distinct.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   (a) Find the largest element  
   (b) Delete an element  
   (c) Find the smallest element  
   (d) All of the above

   answer: b — Delete an element  
   explanation: In a sorted array the smallest element is at the first index and the largest at the last index, so finding either is O(1).

   **Deleting** an element is O(n) in the worst case, because after removing it you must shift all the elements to its right one place to the left to keep the array sorted and contiguous. For example, deleting the first element shifts all n − 1 others.

11. **Which of the following data structures is non-linear?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) Strings  
   (b) Lists  
   (c) Stacks  
   (d) None of these

   answer: d — None of these  
   explanation: Strings, lists and stacks are all **linear** data structures: their elements are arranged one after another in a sequence. Non-linear data structures are those where an element can connect to many others, such as **trees and graphs**. None of these are in the options, so the answer is "None of these".

12. **An n×n array v is defined as follows: v[i, j] = i - j for all i, j with 1 ≤ i ≤ n and 1 ≤ j ≤ n. The sum of the elements of the array v is** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) 0  
   (b) n-1  
   (c) n²-3n+2  
   (d) n²(n+1)/2

   answer: a — 0  
   explanation: For every element v[i, j] = i - j there is a matching element v[j, i] = j - i, and the two cancel out. The diagonal elements are v[i, i] = 0. So the total sum is **0**.

   Algebraically: sum of i over all cells = n · n(n+1)/2, and sum of j over all cells is the same, so their difference is 0.

13. **The operation of processing each element in the list is known as:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Sorting  
   (b) Merging  
   (c) Inserting  
   (d) Traversal

   answer: d — Traversal  
   explanation: **Traversal** means visiting (processing) each element of a data structure exactly once, for example to print or sum them. Sorting arranges elements, merging joins two lists, and inserting adds one element.

14. **Which of the following data structures are indexed structures?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Linear array  
   (b) Linked list  
   (c) Both a and b  
   (d) None

   answer: a — Linear array  
   explanation: A **linear array** is an indexed structure: any element can be reached directly by its index, like `A[5]`, in O(1) time. A linked list has no index; you must follow pointers from the head.

15. **An array contains the following letters: Color = {E, L, E, C, T, I, O, N}. The value of the variable E = 3. Color[E] points to which value?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) E  
   (b) C  
   (c) T  
   (d) 1

   answer: b — C  
   explanation: Array indexes start at 0: Color[0] = E, Color[1] = L, Color[2] = E, Color[3] = C. Since E = 3, Color[E] = Color[3] = **C**.

16. **Two-dimensional arrays are also called** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   (a) table arrays  
   (b) matrix arrays  
   (c) both a and b  
   (d) None of the above

   answer: c — both a and b  
   explanation: The elements of a 2D array are arranged in rows and columns, like a table or a matrix, so it is called both a table array and a matrix array. For example `int a[3][4]` has 3 rows and 4 columns.

17. **The smallest index of an array is called its** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   (a) Lower Bound  
   (b) Upper Bound  
   (c) Range  
   (d) Extraction

   answer: a — Lower Bound  
   explanation: The smallest index of an array is its **lower bound** and the largest index is its **upper bound**. In C/Java the lower bound is 0. The range is the set of indexes from lower bound to upper bound.

18. **Which of the following data structures is a linear type?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Strings  
   (b) Lists  
   (c) Queues  
   (d) All of the above

   answer: d — All of the above  
   explanation: A linear data structure stores its elements one after another in a sequence, so they are visited in order. Arrays, strings, linked lists, stacks and queues are all linear. Trees (binary tree, B-tree, B+ tree) and graphs are non-linear. Since strings, lists and queues are all linear, the answer is **All of the above**.

19. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) Linked list  
   (b) Array  
   (c) Graph  
   (d) None

   answer: c — Graph  
   explanation: Linked lists, arrays, stacks and queues are **linear** data structures: their elements are arranged one after another in a sequence. A **graph** is **non-linear**, because one node can connect to many other nodes in any pattern.

20. **When new data are to be inserted into a data structure, but there is no available space; this situation is usually called -----** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   (a) underflow  
   (b) overflow  
   (c) houseful  
   (d) saturated

   answer: b — overflow  
   explanation: **Overflow** happens when a data structure (like a fixed-size array or a full stack) is at its maximum capacity and cannot take more elements. **Underflow** is the opposite: trying to remove data from a structure that is already empty.

## Linked List (12)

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

5. **What is the worst-case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Θ(n)  
   (b) O(n log n)  
   (c) $\Theta(n^2)$  
   (d) Θ(1)

   answer: c — $\Theta(n^2)$  
   explanation: To keep the list sorted, each new element must be placed in its correct position, and finding that position can take a walk through the whole list. In the worst case the i-th insertion scans i nodes, so the total is 1 + 2 + ... + n = n(n+1)/2, which is **$\Theta(n^2)$**. A linked list has no random access, so binary search cannot bring it down to O(n log n).

6. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) $\log_2 n$  
   (b) $\frac{n}{2}$  
   (c) n  
   (d) $\log_2 n - 1$

   answer: c — n  
   explanation: A singly linked list has no random access, so it can only be searched linearly from the head. In the worst case (the element is the last node or is not present) every node is compared once, giving **n** comparisons. Log-time search would need random access like binary search on an array.

7. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(1)  
   (d) $O(n^2)$

   answer: d — $O(n^2)$  
   explanation: The list must stay sorted after **every** insertion. To insert the k-th element, you must walk the list to find its correct place, which takes up to k steps in the worst case (a linked list has no random access, so binary search is impossible).

   Total work = 1 + 2 + … + n = n(n + 1)/2 = **O(n²)**.

   O(n log n) would be possible only if the list needed to be sorted just once at the end (e.g. by merge sort), not after each insertion.

8. **What does the following function do for a given linked list with the first node as head?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946]*
   ```c
   void fun1(struct node* head) {
       if (head == NULL) return;
       fun1(head->next);
       printf("%d ", head->data);
   }
   ```

   (a) Prints all nodes of the linked list.  
   (b) Prints all nodes of the linked list in reverse order.  
   (c) Prints alternate nodes of the linked list.  
   (d) Prints alternate nodes in reverse order.

   answer: b — Prints all nodes of the linked list in reverse order.  
   explanation: The function first calls itself on `head->next` and only **after** that call returns does it print `head->data`. So the recursion goes all the way to the end of the list, and the nodes are printed while the calls return, from the last node back to the first.

   Example: for 1 → 2 → 3 the output is `3 2 1`, i.e. all nodes in **reverse order**. If `printf` came before the recursive call, the list would print in normal order.

9. **Suppose you want to insert n elements into an empty linked list while maintaining sorted order. What is the worst-case complexity?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   (a) Θ(n)  
   (b) Θ(n log n)  
   (c) Θ(1)  
   (d) Θ(n²)

   answer: d — Θ(n²)  
   explanation: Each insertion must walk the list to find the right place, which costs Θ(n) in the worst case. Doing this for n elements costs 1 + 2 + … + n = **Θ(n²)**.

10. **What is the time complexity to count the number of elements in a linked list?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n log n)

   answer: b — O(n)  
   explanation: To count the elements you must start at the head and visit every node until you reach NULL, so for n nodes you do n steps. The time complexity is **O(n)**. (It would be O(1) only if the list kept a separate size counter.)

11. **Which one is less costly for an insertion operation at a particular position?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   (a) Array  
   (b) queue  
   (c) link list  
   (d) stack

   answer: c — link list  
   explanation: The book marks (a), but inserting into an array at a given position means shifting all later elements one place, which costs O(n). In a **linked list**, once you are at the position you only change two pointers (O(1)), with no shifting. Queues and stacks only allow insertion at one end.

12. **A linked list can be implemented by using?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Array  
   (b) Pointers  
   (c) Both a and b  
   (d) None of the above

   answer: c — Both a and b  
   explanation: A linked list can be implemented with **both** arrays and pointers. The usual way uses pointers: each node holds the data and a pointer to the next node. It can also be built inside an array, where each element stores the data and the *index* of the next element (a "cursor" or static linked list).

## Priority Queue & Heap (9)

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

7. **Which data structure is preferred for implementing a priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*  
   (a) Heap Tree  
   (b) Graph  
   (c) Stack  
   (d) Table

   answer: a — Heap Tree  
   explanation: A **heap** (usually a binary heap) is the preferred and most efficient structure for a priority queue: the highest-priority element is always at the root, so it can be read in O(1), and insert / delete take O(log n).

   A stack is LIFO and cannot order items by priority.

8. **What is the best way to implement a priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) Array  
   (b) Linked List  
   (c) Heap  
   (d) Stack

   answer: c — Heap  
   explanation: A **binary heap** is the standard way to build a priority queue. It gives O(log n) insert and delete-max/min and O(1) peek. An unsorted array or linked list needs O(n) to find the top-priority item, a sorted one needs O(n) to insert, and a stack only gives last-in-first-out order.

9. **In a shop, customers are served on a first-come-first-served basis, but some special customers can be served at any time based on their importance. Which data structure best fits this scenario?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   (a) Stack  
   (b) Queue  
   (c) Priority Queue  
   (d) Deque

   answer: c — Priority Queue  
   explanation: A **priority queue** is a special type of queue in which each element has a priority and is served according to that priority. If elements have the same priority, they are served in the order they arrived.

   **Difference between a priority queue and a normal queue:** a normal queue follows the strict **first-in-first-out** rule, while a priority queue removes elements **on the basis of priority**, so the most important element is removed first. That matches ordinary customers waiting in line while special customers can jump ahead.

## Hashing & Hash Tables (2)

1. **The average search time for a hash table using separate chaining with a load factor α is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) O (1 + α)  
   (b) O (α2)  
   (c) O (log α)  
   (d) O (α)

   answer: a — O (1 + α)  
   explanation: With separate chaining the expected chain length is the load factor α, so an average search costs one hash computation plus a walk of α entries — O(1 + α).

2. **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 901]*  
   (a) 0.0125  
   (b) 1.25  
   (c) 80  
   (d) 8000

   answer: c — 80  
   explanation: The load factor is the number of stored elements divided by the number of slots:

   $$\text{Load Factor} = \frac{\text{Number of Elements}}{\text{Number of Slots}} = \frac{2000}{25} = 80$$

   A load factor above 1 is possible with chaining, where each slot holds a list of elements.
