<!-- TOC START -->
**Table of Contents** — 8 subtopics · 171 questions

- [Stack & Queue (57)](#stack--queue-57)
- [Tree & Binary Search Tree (39)](#tree--binary-search-tree-39)
- [Data Structure Basics (29)](#data-structure-basics-29)
  - [Core Data Structure Concepts (28)](#core-data-structure-concepts-28)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Linked List (16)](#linked-list-16)
- [Data Structures & Algorithms (12)](#data-structures--algorithms-12)
  - [Core Data Structures & Algorithms Concepts (11)](#core-data-structures--algorithms-concepts-11)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Graphs & Graph Theory (8)](#graphs--graph-theory-8)
- [Priority Queue & Heap (6)](#priority-queue--heap-6)
- [Hashing & Hash Tables (4)](#hashing--hash-tables-4)

<!-- TOC END -->

---

## Stack & Queue (57)

1. **What data structure would you mostly likely see in non recursive implementation of a recursive algorithm?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Stack  
   (b) Linked List  
   (c) Tree  
   (d) Queue

   answer: a — Stack  
   explanation: Recursion is implemented by the call stack, so when you rewrite a recursive algorithm without recursion you keep your own explicit stack to remember the pending work — for example in iterative tree traversal or iterative DFS.

2. **Which data structure follows the LIFO principle?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Queue  
   (b) Stack  
   (c) Linked list  
   (d) Tree

   answer: a — Queue  
   explanation: A stack is the Last-In-First-Out structure: the item pushed last is popped first, like a pile of plates. NOTE: the book keys option (a), Queue, but a queue is First-In-First-Out — the correct answer here is Stack.

3. **Which data structure is commonly used in Breadth-First Search (BFS)?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Stack  
   (b) Queue  
   (c) Heap  
   (d) Hash table

   answer: b — Queue  
   explanation: BFS → Queue DFS → Stack

4. **A Stack is called-** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Last In First Out  
    খ) First In Last Out  
    গ) Last In Last Out  
    ঘ) First In First Out

    answer: ক — Last In First Out  
    explanation: `Stack` ডেটা স্ট্রাকচার `LIFO` (Last In First Out) নীতিতে কাজ করে — অর্থাৎ সর্বশেষে প্রবেশ করা উপাদানটি সর্বপ্রথম বের হয়।

5. **Which data structure follows the FIFO Principles?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Stack  
    খ) Queue  
    গ) Tree  
    ঘ) Graph

    answer: খ — Queue  
    explanation: `Queue` ডেটা স্ট্রাকচার `FIFO` (First In First Out) নীতি অনুসরণ করে — অর্থাৎ যে উপাদানটি প্রথমে প্রবেশ করে সেটিই প্রথমে বের হয়।

6. **The data structure required to check whether an expression contains a balanced parenthesis is?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Array

   answer: a — Stack
   explanation: A stack matches each closing bracket with the latest unmatched opening bracket.

7. **The data structure required to check whether an expression contains balanced parenthesis is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021], [nipu bhai mcq 729]*  
   A) Stack  
   B) Queue  
   C) Array  
   D) Tree

   answer: A — Stack  
   explanation: Opening brackets are pushed and each closing bracket must match the one popped, so a stack checks balance.

8. **Which data structure is generally used for implementing recursion?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Array

   answer: a — Stack  
   explanation: Recursion is a programming technique in which a function calls itself repeatedly until a base condition is satisfied. In recursion, the stack is used to store information about each function call. When a function is called, the operating system stores the following information: ▪ Return address ▪ Local variables ▪ Parameters These items are pushed onto the stack so that after the function finishes execution, the program can return to the previous function call and continue its execution correctly.

9. **The following postfix expression is evaluated where A-4, B-3, C-5, and D = 6. What is its result?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   A B 2 −+ D B − C −

   (a) – 5  
   (b) 0  
   (c) 3  
   (d) 403

   answer: a — – 5  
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

10. **In the breadth first search, which of the following should be used?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Stack  
   (b) Queue  
   (c) Heap  
   (d) Linked list

   answer: b — Queue  
   explanation: BFS uses a queue (FIFO) to visit nodes level by level.

11. **Which one of the following is an application of Stack Data Structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Managing function calls  
   (b) The stock span problem  
   (c) Arithmetic expression evaluation  
   (d) All of the above

   answer: d — All of the above  
   explanation: A stack drives the function call stack, the stock span problem and postfix expression evaluation, so all three are stack applications.

12. **The minimum number of stacks needed to implement a queue is** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: One stack holds incoming items and the second reverses them for removal, which turns LIFO behaviour into FIFO.

13. **The minimum number of stacks needed to implement a queue is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2

14. **In data structure use recursion?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Stack

   answer: Stack  
   explanation: Every recursive call pushes a new activation record with its parameters and return address onto the call stack.

15. **What is the prefix conversion of the expression \text{A}+(\text{B}-\text{C})*\text{D}?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** +\text{A}*-\text{BCD}

   answer: +A*-BCD  
   explanation: A+(B-C)*D becomes +(A, *( -(B,C), D)), which written in prefix is +A*-BCD.

16. **What is the prefix form of the expression A + (B - C) * D?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: + A * - B C D**

   Convert the innermost part first, following precedence:

   - (B - C) → `- B C`
   - (B - C) * D → `* - B C D`
   - A + [ ... ] → `+ A * - B C D`

   So the prefix (Polish) expression is **+A*-BCD**.

17. **In which data structures is recursion used?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Trees and graphs (also heaps)**

   Recursion fits structures that contain smaller copies of themselves. A tree's subtrees are trees, so traversals (inorder, preorder, postorder) are written recursively; graph DFS and heap operations (heapify) are also commonly recursive. Recursion itself is carried out by the computer using a stack (the call stack).

18. **Which data structure allows insertion and deletion of elements from both ends?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Deque  
   (b) Queue  
   (c) Stack  
   (d) Linked list

   answer: a — Deque  
   explanation: A double-ended queue supports insertion and deletion at both the front and the rear.

19. **Find the output of the following prefix expression *+2-2 \text{ } 1/4 \text{ } 2+-531** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) 2  
   b) 12  
   c) 10  
   d) 4

   answer: d — 4  
   explanation: Evaluating the prefix expression gives *( +(2, -(2,1)), /(4, +(-(5,3),1)) ) = 3 × (4/3) = 4; the printed string carries a stray extra operand from OCR. 

20. **Which Data structure is needed to convert infix notation to postfix notation?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Branch  
   b) Tree  
   c) Queue  
   d) Stack

   answer: d — Stack  
   explanation: The shunting-yard algorithm holds operators on a stack and pops them according to precedence while producing postfix output.

21. **Find the value of the following prefix expression: * + 2 - 2 1 / - 4 2 + - 5 3 1** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 913]*  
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

22. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) stack  
   (খ) Linked list  
   (গ) Queue  
   (ঘ) Graph

   answer: ক — stack  
   explanation: A stack removes the most recently added element first, which is Last In First Out.

23. **A stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Last in First Out  
   (খ) First in Last Out  
   (গ) Last In Last Out  
   (ঘ) First in Frist Out

   answer: ক — Last in First Out  
   explanation: The last item pushed onto a stack is the first one popped off.

24. **A Stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) Last In First Out  
   (b) First In Last Out  
   (c) Last In Last Out  
   (d) First In First Out

   answer: a — Last In First Out  
   explanation: A stack adds and removes items at the same end (the top), so the last item pushed is the first one popped: **LIFO (Last In First Out)**. "First In Last Out" (FILO) describes the same behaviour, but LIFO is the standard name. First In First Out (FIFO) describes a queue.

25. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Stack  
   (b) Linked list  
   (c) Queue  
   (d) Graph

   answer: a — Stack  
   explanation: A **stack** is Last In, First Out (LIFO): the item pushed last is the first one popped, like a pile of plates.

   A queue is the opposite (FIFO, First In First Out). A linked list and a graph have no fixed LIFO/FIFO access rule.

26. **An example of a hierarchical data structure is ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) Array  
   (খ) Link list  
   (গ) Tree  
   (ঘ) Ring

   answer: গ — Tree  
   explanation: A tree stores parent-child links, which is exactly a hierarchical relationship.

27. **What is postfix expression of the string, a+(b-c)*d?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) abc-d*+  
   b) abcd - *+  
   c) ad* bc -  
   d) abc – d+*

   answer: a — abc-d*+  
   explanation: (b-c) becomes bc-, multiplying by d gives bc-d*, and adding a in front gives abc-d*+.

28. **Which of the following data structures can be used both as Stack and Queue?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   a. Vector  
   b. Hash Table  
   c. Deque  
   d. Binary Search Tree

   answer: c — Deque  
   explanation: A deque allows insert and delete at both ends, so restricting it to one end gives a stack and to opposite ends gives a queue.

29. **In a shop, customers are provided the service as a first come first serve policy. But some special customers can be served at any time based on their importance. Which data structure most fits this scenario?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 941]*  
   a. Stack  
   b. Queue  
   c. Priority Queue  
   d. Dequeue

   answer: c — Priority Queue  
   explanation: A priority queue serves in arrival order by default but lets higher-priority items jump ahead.

30. **Suppose you are implementing a Queue of size N using a non-circular linked list having a front and a rear pointer as shown in the figure. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. Which one of the following is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively on this data structure?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 175 (ET: N/A)]*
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

31. **What will be the state of a queue after executing the following operation?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   push(1), push(2), pop(), push(4), push(5), pop()  
   a) 2, 5  
   b) 2, 4  
   c) 4, 5  
   d) 1, 4

   answer: c — 4, 5  
   explanation: A queue removes from the front: the first pop takes 1 and the second takes 2, leaving 4 and 5.

32. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) \theta(n)  
   b) \theta(n \log n)  
   c) \theta(1)  
   d) \theta(n^2)

   answer: d — θ(n²)  
   explanation: Each new element may have to be compared past every element already in the list, giving 1+2+...+n comparisons.

33. **LIFO data structure কোনটি ?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 106], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 123], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) Queue  
   (b) Stack  
   (c) File  
   (d) কোনটি নয়

   answer: b — Stack

34. **নিচের কোনটি valid postfix expression?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 107]*  
   (a) a\*b(c + d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

   answer: b — abc\*+de-+

35. **নিচের কোনটি valid postfix expression?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) a\*b(c+(d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

   answer: b — abc\*+de-+

36. **Which one is the characteristics of Stack ADT?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 959], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 990]*  
   a) Sequential Index  
   b) Last-In-First Out  
   c) First-In-First Out  
   d) Key indexing

   answer: b — Last-In-First Out  
   explanation: A stack's defining property is that the most recently pushed element is removed first.

37. **A queue of size N is implemented using a non-circular singly linked list with a front and a rear pointer. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. What is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1003]*  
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

38. **What will be the state of the stack after executing the following operations?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*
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

39. **The term push and pop are related to the-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) array  
   B) stacks  
   C) lists  
   D) All of these

   answer: B — stacks  
   explanation: Push and pop are the insert and delete operations of a stack.

40. **Pushing an element into stack already having five elements and stack size of 5. Result in** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 124]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

   answer: a — Overflow

41. **Pushing an element into stack already having five elements and stack size of 5 then stack becomes-** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1022], [nipu bhai mcq 729]*  
   A) Overflow  
   B) Crash  
   C) Underflow  
   D) User flow

   answer: A — Overflow  
   explanation: Pushing onto a stack that is already at its maximum size causes stack overflow.

42. **The term push and pop related to** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 124], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   (a) Array  
   (b) list  
   (c) stack  
   (d) all of this

   answer: c — stack  
   explanation: **Push** (add on top) and **pop** (remove from top) are the two basic operations of a **stack**, which follows LIFO (last in, first out).

43. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank (IT/ICT) 2018 nipu bhai mcq 124], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1027]*  
   (a) Array  
   (b) Stack  
   (c) Queue  
   (d) Tree

   answer: b — Stack  
   explanation: Recursion is managed with a **stack** (the call stack). Each recursive call pushes a new frame with its parameters and local variables, and each return pops it, so the last call made is the first to finish (LIFO).

44. **Which of the following name does not related to stacks?** *[ICB Assistant Programmer 2017, HBFC & KB Assistant Programmer 2018 nipu bhai mcq 124], [ICB Assistant Programmer 2017 nipu bhai mcq 1032]*  
   (a) FIFO List  
   (b) LIFO List  
   (c) Piles  
   (d) Push Down List

   answer: a — FIFO List  
   explanation: A stack is an ordered list where insertion (`push`) and removal (`pop`) happen only at one end, the **top**, just like a pile of objects.

   - A stack is **LIFO** (Last In First Out), also called FILO.
   - It is also known as a pile or a push-down list.
   - Overflow happens when it is full and underflow when it is empty.

   **FIFO** (First In First Out) describes a queue, not a stack.

45. **Which data structure allow deleting data elements front and inserting at rear from both end?** *[ICB Assistant Programmer 2017 nipu bhai mcq 123]*  
   (a) Stack  
   (b) Queue  
   (c) Dequeue  
   (d) Binary search tree

   answer: c — Dequeue

46. **The data structure required to evaluate a postfix expression is?** *[ICB Assistant Programmer 2017 nipu bhai mcq 124]*  
   (a) Stack  
   (b) Queue  
   (c) Array  
   (d) Tree

   answer: a — Stack

47. **The data structure required to evaluate a postfix expression is** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) Queue  
   (b) Stack  
   (c) Array  
   (d) linked-list

   answer: b — Stack  
   explanation: To evaluate postfix, scan left to right: push each operand onto a **stack**; when an operator comes, pop the top two operands, apply the operator and push the result. The final value left on the stack is the answer.

48. **Which data structure allows deleting data elements from the front and inserting at the rear?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Stacks  
   (b) Queues  
   (c) Dequeue  
   (d) Binary search tree

   answer: b — Queues  
   explanation: A queue is an ordered list where new items are added at one end, called the **rear**, and items are removed from the other end, called the **front**. So it works as FIFO (First In, First Out). A stack inserts and deletes at the same end (top). A dequeue (double-ended queue) allows insertion and deletion at both ends, so it is not limited to front-delete/rear-insert.

49. **Find the correct arranged data after stack operation push (1), push (2), pop, push (1), push (2), pop, pop, pop, push (2), pop.** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
   A) 2 2 1 1 2  
   B) 2 2 1 2 1  
   C) 2 2 2 2 1  
   D) 2 2 2 1 2

   answer: A — 2 2 1 1 2  
   explanation: Each pop returns the current top: 2, then 2, then 1, then 1, and finally 2.

50. **Stack operations are** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 124]*  
   (a) delete, insertion  
   (b) insertion, delete  
   (c) push, pop  
   (d) pop, raer

   answer: c — push, pop

51. **Which is correct for stack?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   A) FIFO  
   B) LIFO  
   C) Both A, B  
   D) None

   answer: B — LIFO  
   explanation: A stack removes elements in the reverse order they were added.

52. **Find the correct arranged data after stack operation?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 124], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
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

53. **Stack operations are—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   A) delete, insertion  
   B) insertion, delete  
   C) push, pop  
   D) pop, push

   answer: C — push, pop  
   explanation: Push inserts on the top of the stack and pop removes from the top.

54. **For BFS of a graph, we should use:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) queue  
   (b) stack  
   (c) priority queue  
   (d) stack

   answer: a — queue  
   explanation: BFS uses a queue (FIFO → First In, First Out). DFS uses stack(LIFO→Last In First Out). Priority queue: A priority queue is a specialized abstract data type that functions like a regular queue, but with a critical distinction: each element is associated with a priority value.

55. **The space complexity of a recursive algorithm is mainly due to:** *[49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) Input size  
   (b) Output size  
   (c) Variables inside loops  
   (d) Function call stack

   answer: d — Function call stack  
   explanation: Space Complexity is the total amount of memory space required by an algorithm to run to completion. Whenever a recursive function calls itself, the computer must remember where it left off in the previous call. This "memory" is stored in a special data structure called the Function Call Stack, which tracks all active function executions.

56. **To solve a problem using recursion we should use a:** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) Linked list  
   (b) stack  
   (c) queue  
   (d) array

   answer: b — stack  
   explanation: Recursion works by calling functions within functions, and each function call needs to remember its state (local variables, return address, etc.). Each recursive function call is stored in a \*\*stack\*\*, called the \*\*call stack\*\*. A new function call → \*\*Push\*\* Function returns → \*\*Pop\*\*

57. **Which data structure allows insertion at one end and deletion at the other end?** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) Stack  
   (b) Tree  
   (c) Queue  
   (d) Graph

   answer: c — Queue  
   explanation: A Queue follows FIFO (First-In-First-Out) principle: Insertion → at the rear (one end) Deletion → from the front (other end)

## Tree & Binary Search Tree (39)

1. **Keys 8, 3, 10, 1, 6, 14 are inserted in this order into an initially empty BST. The preorder traversal is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 770]*  
   (a) 1, 3, 6, 8, 10, 14  
   (b) 8, 3, 1, 6, 10, 14  
   (c) 1, 6, 3, 14, 10, 8  
   (d) 8, 3, 10, 1, 6, 14

   answer: b — 8, 3, 1, 6, 10, 14  
   explanation: Preorder follows: Root → Left → Right = 8, 3, 1, 6, 10, 14 ``` 8 / \ 3 10 / \ \ 1 6 14 ```

2. **Which traversal of a binary search tree visits keys in ascending order?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 782]*  
   (a) Preorder  
   (b) Postorder  
   (c) Inorder  
   (d) Level order

   answer: c — Inorder  
   explanation: Inorder traversal of a Binary Search Tree (BST) visits nodes in the following order: Left → Root → Right (LVR) Since all keys in the left subtree are smaller than the root and all keys in the right subtree are larger, inorder traversal visits the keys in ascending order. ``` 8 / \ 3 10 / \ 1 6 ``` Inorder Traversal: Left → Root → Right 1 → 3 → 6 → 8 → 10

3. **Which traversal of a Binary Search Tree (BST) visits the nodes in ascending order?** *[Senior Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 802]*  
   (a) Preorder Traversal  
   (b) Preorder Inorder  
   (c) Level-order Traversal  
   (d) Inorder Traversal

   answer: d — Inorder Traversal
   explanation: Left, root, right visits BST keys in ascending order.

4. **Which traversal method is used to visit nodes in a tree?** *[Senior Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Deque  
   (b) BFS  
   (c) Queue  
   (d) Stack

   answer: b — BFS
   explanation: BFS (level-order) is a traversal method; the others are data structures.

5. **Which of the following represents the post-order traversal of a binary tree?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) 2, 3, 4, 7, 8, 10, 13, 15, 18  
   (b) 2, 4, 8, 7, 3, 15, 18, 13, 10  
   (c) 10,3, 2, 7, 4, 8, 13, 18, 15  
   (d) 10, 3, 13, 2, 7, 18, 4, 8, 15

   answer: b — 2, 4, 8, 7, 3, 15, 18, 13, 10  
   explanation: Post-order visits **Left → Right → Root**, so the root (10) always comes last.

   - Left subtree of 10 (rooted at 3): 2, then subtree 7 → 4, 8, 7, then 3 → **2, 4, 8, 7, 3**
   - Right subtree of 10 (rooted at 13): subtree 18 → 15, 18, then 13 → **15, 18, 13**
   - Root: **10**

   Result: 2, 4, 8, 7, 3, 15, 18, 13, 10.

   The other options are the in-order (a), pre-order (c) and level-order (d) traversals of the same tree.

6. **Given a binary tree with root 10, left subtree rooted at 5, and right subtree rooted at 15, which of the following is the post-order traversal?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) 10, 5, 15  
   (b) 5, 15, 10  
   (c) 15, 5, 10  
   (d) 5, 10, 15

   answer: b — 5, 15, 10
   explanation: Postorder is left, right, root: 5, 15, 10.

7. **Which traversal will you perform to sort the elements of a binary search tree?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Preorder  
   (b) Postorder  
   (c) Inorder  
   (d) Level order

   answer: c — Inorder  
   explanation: Inorder traversal of a Binary Search Tree (BST) visits elements in ascending sorted order.

8. **A tree with K leaves has at least** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) K  
   (b) K – 1  
   (c) K + 1  
   (d) 2K

   answer: c — K + 1  
   explanation: Each leaf needs at least one internal vertex to attach to, so a tree with K leaves has at least K + 1 vertices in all (for K ≥ 2) — the K leaves plus one internal vertex joining them.

9. **Which case a suffix tree is useful for?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) Fast string search  
   (b) Minimum out  
   (c) Sorting numbers  
   (d) Graph coloring

   answer: a — Fast string search  
   explanation: A suffix tree stores every suffix of a string, so after it is built a pattern can be found in time proportional to the pattern's length. That makes it the structure for fast string searching and for substring problems.

10. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 901]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  
   explanation: In-order traversal of any binary search tree always produces the keys in ascending order, whatever the insertion sequence.

11. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  
   explanation: With 60 as root the values smaller than it are 25, 15, 30, 13 and 18 — five nodes in the left subtree.

12. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  
   explanation: A full binary tree with 11 nodes has 5 internal nodes; chaining them one per level makes the tree as tall as possible, giving height 5.

13. **Level order traversal of a rooted tree can be done by starting from root and performing-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  
   explanation: Level order visits every node of one depth before moving deeper, which is BFS using a queue.

14. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5

15. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3

16. **What is the minimum node for binary tree?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** For a binary tree, max node = [2^{\text{h}} + 1] and min node = [2\text{h} + 1].

   answer: For height h, maximum nodes = 2^(h+1) - 1 and minimum nodes = h + 1  
   explanation: A perfect tree fills every level, while the minimum case is a single chain with one node per level.

17. **What is the minimum number of nodes in a binary tree of height h?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: h + 1**

   A binary tree has the fewest nodes when every level holds only one node (a skewed tree, like a chain). If the height h is counted in edges, there are h + 1 levels, so the minimum number of nodes is **h + 1**. (If height is counted as the number of levels, the minimum is simply h.)

18. **In a complete k-ary tree, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)], [nipu bhai mcq 128]*  
   (a) (n-1)k+1  
   (b) nk  
   (c) n(k-1)  
   (d) n(k-1)+1

   answer: d — n(k-1)+1  
   explanation: The n internal nodes have nk children in total, and n of those are themselves internal, so the leaves number nk - n + 1 = n(k-1)+1.

19. **Access time of the symbolic table will be logarithmic if it is implemented by-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)], [nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) Linear list  
   (b) Search tree  
   (c) Hash table  
   (d) Self organization list

   answer: b — Search tree  
   explanation: A balanced search tree halves the search space at each level, giving O(log n) access; a linear list is O(n) and a hash table is O(1).

20. **Which data structure is suitable to represent hierarchical relationship between elements?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Stack  
   b) Queue  
   c) List  
   d) Tree

   answer: d — Tree  
   explanation: A tree's parent-child links directly represent a hierarchy.

21. **How many children does a binary tree have?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) 2  
   b) 0  
   c) 0 or 1 or 2  
   d) Any number of children

   answer: c — 0 or 1 or 2  
   explanation: In a binary tree each node may have no child, one child or at most two children.

22. **A B* tree can contain a maximum of 7 pointers in a node. What is the minimum number keys in leaves?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) 6  
   b) 3  
   c) 4  
   d) 7

   answer: c — 4  
   explanation: The book marks (b), but the correct answer is (c) 4.

   A maximum of 7 pointers in a node means the order of the B* tree is n = 7. A B* tree keeps every non-root node at least **two-thirds full**, so a leaf holds at most n − 1 = 6 keys and at least ⌊(2n − 1)/3⌋ keys:

   ⌊(2 × 7 − 1)/3⌋ = ⌊13/3⌋ = **4**

   The answer 3 would be the minimum for an ordinary B-tree of order 7 (⌈7/2⌉ − 1 = 3), which is only half full.

23. **The Post-order traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1, The In-order traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. What is the height of the above binary tree?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946]*  
   a. 2  
   b. 3  
   c. 4  
   d. 1

   answer: c — 4  
   explanation: Rebuilding from the traversals gives the chain 1 → 2 → 4 → 6 → 8, so the deepest node sits at level 4.

24. **The pre order traversal of binary tree is 40, 20, 10, 30, 60, 50, 70. Which one of the is the post-order traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)]*  
   a) 10,20,30,40,50,60,70  
   b) 10,30,20,50,70,60,40  
   c) 40,20,60,10,30,50,70  
   d) 70,50,60,30,10,20,40

   answer: b — 10,30,20,50,70,60,40  
   explanation: The preorder shows 40 as root with {20,10,30} on the left and {60,50,70} on the right; post-order visits left, right, then root.

25. **In which tree structure left to right subtree height differs not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Binary tree  
   b) BST  
   c) AVL tree  
   d) Binary Heap

   answer: c — AVL tree  
   explanation: An AVL tree keeps the balance factor of every node within -1 to +1 and rotates whenever an insertion or deletion breaks that.

26. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Leaf  
   B) Internal node  
   C) Root  
   D) Outside

   answer: C — Root  
   explanation: In a max-heap every parent is at least as large as its children, so the largest value ends up at the root.

27. **Complete Binary tree যার height n, তার মধ্যে node কতটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) n  
   B) 2^n  
   C) 2^{n-1}  
   D) 2^{n+1}-1

   answer: D — 2^{n+1}-1  
   explanation: A tree of height n has n+1 levels, and a full tree holds 1+2+4+...+2ⁿ = 2^(n+1) - 1 nodes.

28. **Complete Binary tree height n তার মধ্যে node কতটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 114]*  
   (a) n  
   (b) 2ⁿ  
   (c) 2ⁿ⁻¹  
   (d) 2ⁿ⁺¹ − 1

   answer: d — 2ⁿ⁺¹ − 1

29. **In which tree structure do the heights of the left and right subtrees differ by not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) Binary tree  
   (b) Binary Search Tree  
   (c) AVL tree  
   (d) Binary Heap

   answer: c — AVL tree  
   explanation: An AVL tree is a self-balancing Binary Search Tree in which, for every node, the heights of the left and right subtrees differ by at most one. This difference is called the balance factor and can only be −1, 0 or 1. A plain binary tree or BST has no such rule.

30. **If we represent a binary tree using array, what will be the children of node “n”-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) 2n & 2n+1  
   b) 2n & 2-n  
   c) (n+1)2  
   d) 2n & 2n-1

   answer: a — 2n & 2n+1  
   explanation: With 1-based array indexing the children of node n sit at 2n and 2n+1, and the parent at n/2.

31. **Maximum how many nodes can be placed in a binary Tree of N levels?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) 2^N  
   b) 2^N - 1  
   c) 2^{N-1} - 1  
   d) N^2

   answer: b — 2^N - 1  
   explanation: Level i holds at most 2^(i-1) nodes, and summing over N levels gives 2^N - 1.

32. **The preorder traversal of a binary search tree is 40, 20, 10, 30, 60, 50. Which one is the postorder traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1003]*  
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

33. **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 180 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) Pre-order traversal  
   b) In-order traversal  
   c) Post-order traversal  
   d) BFS traversal

   answer: b — In-order traversal  
   explanation: In-order on a BST visits left subtree, node, right subtree, which yields the keys in ascending order.

34. **Binary Search Tree-এর Time complexity কত?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) O(n)  
   B) O(n \log n)  
   C) O(\log n)  
   D) O(n^2)

   answer: C — O(log n)  
   explanation: Search, insert and delete each follow one root-to-leaf path, which is O(log n) in a balanced BST.

35. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) The left child is always lesser than its parent  
   B) The right child is always greater than its parent  
   C) The left and right subtrees should also be binary search trees  
   D) In order sequence gives decreasing order of elements

   answer: D — In order sequence gives decreasing order of elements  
   explanation: In-order traversal of a BST gives increasing order, not decreasing, so this statement is false.

36. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) The left child is always lesser than its parent  
   (b) The right child is always greater than its parent  
   (c) The left and right subtrees should also be binary search trees  
   (d) Either the left or the right subtree should be a binary search tree, but not both

   answer: d — Either the left or the right subtree should be a binary search tree, but not both  
   explanation: In a BST, every left child (and left subtree) is smaller than the parent, every right child (and right subtree) is greater, and **both** subtrees must themselves be BSTs. So statement (d), which says only one subtree is a BST, is false.

37. **Using —— order we can delete tree nodes in such a way that a child node is deleted before its parent.** *[49th Special BCS (Computer Science) nipu bhai mcq 833]*  
   (a) Pre  
   (b) Post  
   (c) In  
   (d) None

   answer: b — Post  
   explanation: Preorder : Root->Left->Right Inorder : Left → Root → Right Postorder : Left → Right → Root Post-order traversal (Left-Right-Root) is the ideal method for deleting tree nodes because it ensures all children are removed before their parent.

38. **Which one is true for a B + tree?** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) Internal nodes store only actual data  
   (b) Leaf nodes store actual data  
   (c) Does not maintain sorted data  
   (d) Retrieval of data is slower

   answer: b — Leaf nodes store actual data  
   explanation: \*\*In a B + tree:\*\* Internal nodes store keys only to guide searches. Leaf nodes store the actual data records. Data in leaf nodes is sorted, which allows fast sequential access. Retrieval is generally fast due to balanced tree structure.

39. **In an array-based implementation of a complete binary tree, what is the index of the left child of a node at index i (assuming zero-based indexing)?** *[49th Special BCS (Computer Science) nipu bhai mcq 835]*  
   (a) 2i  
   (b) 2i + 1  
   (c) i + 1  
   (d) i - 1

   answer: b — 2i + 1  
   explanation: In a complete binary tree stored in an array (zero-based indexing): If a node is at index i: Left child index = 2i + 1 Right child index = 2i + 2 Parent index = ceil (i - 1) / 2 In a complete binary tree, we must complete the current level entirely from left to right before moving down to a new level. Nodes in a complete binary tree can have 1 or 2 children, though the single child must always be a left child because while inserting data we can not insert data as right child of a parent if there is no left child of that parent, we must need to insert the left child first. A complete binary tree can be implemented very easily using array as a complete binary tree contains absolutely no gaps. Assuming a 0-indexed array for a complete binary tree, if a node is at index i, then its left child will be at 2i + 1 index and right child will be at 2i + 2 index.

## Data Structure Basics (29)

### Core Data Structure Concepts (28)

1. **Which of the following is a non linear data structure?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Array  
   (b) Graph  
   (c) Queue  
   (d) Linked list

   answer: b — Graph  
   explanation: A graph connects each node to many others with no single sequence, so it is non-linear; arrays, queues and linked lists are linear.

2. **Which data Structure is suitable to represent hierarchical relationship between elements?** *[NPCBL 2023 nipu bhai mcq 98], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Tree

   answer: d — Tree  
   explanation: A **tree** has a root and parent–child links, so it naturally shows a hierarchy (for example a folder structure or an organisation chart). Stacks, queues and lists are linear: each element has only one next element.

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

9. **নিচের কোনটি দিয়ে Graph represent করা যায়?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Adjacency list  
   D) Pointer

   answer: C — Adjacency list  
   explanation: A graph is stored either as an adjacency matrix or, more compactly for sparse graphs, as an adjacency list.

10. **The maximum number of binary trees that can be formed with three unlabeled nodes is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) 1  
   B) 3  
   C) 5  
   D) 4

   answer: C — 5  
   explanation: The number of distinct binary trees on n unlabelled nodes is the Catalan number, and for n = 3 that is 5.

11. **Which of the following data structure is non-linear type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) Strings  
   B) Lists  
   C) Stacks  
   D) None of these

   answer: D — None of these  
   explanation: Strings, lists and stacks are all linear structures; the non-linear ones are trees and graphs.

12. **Which data structure required evaluating a postfix expression is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Link List  
   D) Array

   answer: B — Stack  
   explanation: Operands are pushed and each operator pops the top two values, so postfix evaluation needs a stack.

13. **Which following data structure is linear type?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Strings  
   B) Lists  
   C) Queue  
   D) All of above

   answer: D — All of above  
   explanation: Strings, lists and queues all store elements in one sequence, so all three are linear.

14. **An array contains the following letters, Color = {E, L, E, C, T, I, O, N}. The value of the variable, E=3, Color[E] points to which value?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) E  
   B) C  
   C) T  
   D) 1

   answer: B — C  
   explanation: Indexing starts at 0, so Color[3] is the fourth letter of {E, L, E, C, T, I, O, N}, which is C.

15. **The term push and pop related to -** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Array  
   B) list  
   C) stack  
   D) all of this

   answer: C — stack  
   explanation: Push adds an item to the top of a stack and pop removes it.

16. **The operation of processing each element in the list is known as-----** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) Sorting  
   B) Merging  
   C) Inserting  
   D) Traversal

   answer: D — Traversal  
   explanation: Visiting and processing every element of a structure exactly once is called traversal.

17. **Which of the following data structure are index structures?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) linear array  
   B) link list  
   C) both a and b  
   D) none

   answer: A — linear array  
   explanation: A **linear array** is an indexed structure: any element can be reached directly by its index, like `A[5]`, in O(1) time. A linked list has no index; you must follow pointers from the head.

18. **Which one is less costly for insertion at a particular position?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1033]*  
   A) Array  
   B) Queue  
   C) Link List  
   D) Stack

   answer: C — Link List  
   explanation: Inserting into a linked list only rewires two pointers, while an array must shift every following element.

19. **Link List can be implemented by using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   A) Array  
   B) Pointer  
   C) Both A and B  
   D) None of above

   answer: C — Both A and B  
   explanation: A linked list is normally built with pointers and dynamic nodes, but it can also be simulated in an array using index values as links.

20. **Which data structure is used for indexing?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) Binary tree  
   B) B+ tree  
   C) Stack  
   D) Link List

   answer: B — B+ tree  
   explanation: A B+ tree keeps all the keys in sorted leaf nodes linked together, which suits both range scans and single lookups, so databases use it for indexes.

21. **Which of the following data structures is a linear type?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Strings  
   (b) Lists  
   (c) Queues  
   (d) All of the above

   answer: d — All of the above  
   explanation: A linear data structure stores its elements one after another in a sequence, so they are visited in order. Arrays, strings, linked lists, stacks and queues are all linear. Trees (binary tree, B-tree, B+ tree) and graphs are non-linear. Since strings, lists and queues are all linear, the answer is **All of the above**.

22. **The Term push and Pop is related to the** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) Array  
   B) Lists  
   C) Stacks  
   D) All of the above

   answer: C — Stacks  
   explanation: Push and pop are the two basic stack operations.

23. **Which of the following data structure is non-linear type?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) String  
   B) Lists  
   C) Stacks  
   D) None

   answer: D — None  
   explanation: Strings, lists and stacks are linear structures, so none of them is non-linear.

24. **The operation of processing each element in the list is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Traversal  
   B) Merging  
   C) Inserting  
   D) Sorting

   answer: A — Traversal  
   explanation: Traversal means visiting every element of the list once to process it.

25. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 98]*  
   (a) linked list  
   (b) array  
   (c) graph  
   (d) None

   answer: c — graph

26. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   A) Linked list  
   B) array  
   C) graph  
   D) None

   answer: C — graph  
   explanation: A graph has no single sequence of elements, so it is non-linear; arrays and linked lists are linear.

27. **To represent hierarchical relationship between element, which data Structure is suitable?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   A) Desuetude  
   B) Priority  
   C) Tree  
   D) Graph

   answer: C — Tree  
   explanation: A tree naturally models parent-child relationships, which is exactly a hierarchy.

28. **When a new data is inserted into a data structure, but there is no available space; this situation is usually called ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) underflow  
   B) overflow  
   C) houseful  
   D) saturated

   answer: B — overflow  
   explanation: Trying to insert into a full structure with no free space is called overflow; removing from an empty one is underflow.

### Off-topic / Misplaced Content (1)

1. **Which is correct?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   A) <body color= 'yello'>  
   B) <body bgcolor= 'yello'>  
   C) <body background> yellow<body>  
   D) <body background= 'yellow'>

   answer: B — <body bgcolor= 'yello'>  
   explanation: The background colour of a page is set with the bgcolor attribute of the body tag.

## Linked List (16)

1. **What is the term commonly used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 103], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O($n^2$)

   answer: a — O(1)  
   explanation: It is also called head insertion. newNode ⇒ next = head; head = newNode; It takes constant time O(1), because we don’t need to travel through the list.

2. **What is the time complexity used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n²)

   answer: a — O(1)
   explanation: Only the new node's pointer and the head pointer change.

3. **What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) \Theta(n)  
   (b) \Theta(n \log n)  
   (c) \Theta(n^2)  
   (d) \Theta(1)

   answer: c — Θ(n²)  
   explanation: Each of the n insertions may have to walk past every element already stored, giving 1+2+...+n comparisons.

4. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 900]*  
   (a) \log(2*n)  
   (b) \frac{n}{2}  
   (c) n  
   (d) \log(2*n)-1

   answer: c — n  
   explanation: A linked list can only be searched sequentially, so in the worst case all n nodes are compared.

5. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node Q from the list?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [nipu bhai mcq 104]*  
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

10. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
   a. \theta(n)  
   b. \theta(n\log n)  
   c. \theta(1)  
   d. \theta(n^2)

   answer: d — θ(n²)  
   explanation: Keeping the list sorted means each insertion may scan the whole list built so far, which sums to O(n²).

11. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(1)  
   (d) $O(n^2)$

   answer: d — $O(n^2)$  
   explanation: The list must stay sorted after **every** insertion. To insert the k-th element, you must walk the list to find its correct place, which takes up to k steps in the worst case (a linked list has no random access, so binary search is impossible).

   Total work = 1 + 2 + … + n = n(n + 1)/2 = **O(n²)**.

   O(n log n) would be possible only if the list needed to be sorted just once at the end (e.g. by merge sort), not after each insertion.

12. **What does following function do for a given Linked List with first node as head?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946]*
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

13. **Linked list এর ন্যূনতম দুইটি field থাকে একটি হচ্ছে data field,তবে অন্যটি কি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 103]*  
   (a) Pointer to char  
   (b) Node  
   (c) Pointer  
   (d) node

   answer: c — Pointer

14. **Suppose you want to insert n elements into an empty linked list while maintaining sorted order. What is the worst-case complexity?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 994]*  
   (a) Θ(n)  
   (b) Θ(n log n)  
   (c) Θ(1)  
   (d) Θ(n²)

   answer: d — Θ(n²)  
   explanation: Each insertion must walk the list to find the right place, which costs Θ(n) in the worst case. Doing this for n elements costs 1 + 2 + … + n = **Θ(n²)**.

15. **Link list can be implement using?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Array  
   B) Pointers  
   C) Both A & B  
   D) None of these

   answer: C — Both A & B  
   explanation: A linked list is normally built from pointers and dynamic nodes, but it can also be simulated in an array using indices as links.

16. **What is the time complexity to count the number of elements in the linked list?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1020]*  
   A) O(1)  
   B) O(n)  
   C) O(\log n)  
   D) O(n \log n)

   answer: B — O(n)  
   explanation: There is no stored size, so counting requires walking every node once.

## Data Structures & Algorithms (12)

### Core Data Structures & Algorithms Concepts (11)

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

1. **Which OS concept allows multiple processes to run simultaneously? [ কোন OS concept একাধিক process একসাথে চলার অনুমতি দেয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) Multithreading  
   (b) Multiprocessing  
   (c) Multilevel Queue  
   (d) Time slicing

   answer: b — Multiprocessing  
   explanation: Multiprocessing uses more than one CPU or core so processes genuinely run at the same instant, rather than merely interleaving.

## Graphs & Graph Theory (8)

1. **A tree has exactly three vertices of degree 3, and every other vertex is a leaf (degree 1). The total number of vertices is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 771]*  
   (a) 8  
   (b) 6  
   (c) 7  
   (d) 9

   answer: a — 8  
   explanation: For a tree with n vertices: Sum of degrees = 2(n−1) There are 3 vertices of degree 3 and x vertices of degree 1. Therefore, 3(3) + x(1) = 2(3+x−1) → 9 + x = 2(2 + x) → x = 5 Find the total number of vertices n = 3 + x → n = 3 + 5 = 8

2. **What is the maximum number of edges in a simple undirected graph with n vertices?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) (n²)  
   (b) (n (n − 1) / 2)  
   (c) (n (n + 1) / 2)  
   (d) (2n)

   answer: b — (n (n − 1) / 2)  
   explanation: In a simple undirected graph at most one edge joins any pair of distinct vertices and there are no self loops, so the maximum is the number of vertex pairs: C(n,2) = n(n−1)/2, reached by the complete graph Kn.

3. **The number of edges in a complete bipartite graph, $K_{mn}$ is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) mn  
   (b) m + n  
   (c) $m^2 + n^2$  
   (d) m! n!

   answer: a — mn  
   explanation: A complete bipartite graph Km,n K_{m,n} has two sets of vertices: ▪ First set → \*\*m vertices\*\* ▪ Second set → \*\*n vertices\*\* Every vertex in the first set is connected to \*\*every vertex in the second set.\*\* Therefore, Number of edges, $K_{mn}$ = mn

4. **The characteristic polynomial of adjacency matrix is used to study:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) chromatic number directly  
   (b) Graph spectra  
   (c) connectivity only  
   (d) planarity

   answer: b — Graph spectra  
   explanation: The characteristic polynomial of the adjacency matrix gives its eigenvalues, and the set of those eigenvalues is the graph spectrum — the subject of spectral graph theory.

5. **A simple connected planar graph with V >= 3 vertices, E edges and F faces satisfies:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) E \<= 3V - 6  
   (b) E >= 3V  
   (c) V + E = F  
   (d) F \<= V − 2

   answer: a — E \<= 3V - 6  
   explanation: For a simple connected planar graph with V ≥ 3, Euler's formula V − E + F = 2 together with the fact that every face is bounded by at least three edges gives E ≤ 3V − 6. That is why K5, with V = 5 and E = 10 > 9, cannot be planar.

6. **A complete graph of n vertices has edges.** *[49th Special BCS (Computer Science) nipu bhai mcq 842]*  
   (a) n  
   (b) n(n + 1)/2  
   (c) n(n−1)/2  
   (d) n²

   answer: c — n(n−1)/2  
   explanation: One node connect with all others nodes if node =10. Node 1 connects with other 9 node need 9. So total edge N(N-1)/2

7. **For a connected acyclic graph with v vertices and e edges we have:** *[49th Special BCS (Computer Science) nipu bhai mcq 846]*  
   (a) v = e  
   (b) v = e + 1  
   (c) v = e + 2  
   (d) v + 1 = e

   answer: b — v = e + 1  
   explanation: We Know, a connected acyclic graph number of edges e = v - 1 so, v=e + 1; Connected means → every vertex is reachable from every other vertex. Acyclic means → it has no cycle. We Know, a connected acyclic graph number of edges e = v - 1 so, vertices v = e + 1;

8. **The chromatic index of a bipartite graph with at least one edge is:** *[49th Special BCS (Computer Science) nipu bhai mcq 830]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  
   explanation: \*\*Bipartite Graphs\*\* The chromatic number of a bipartite graph (with at least 1 edge) is 2. [Figure: bipartite graph diagram]

## Priority Queue & Heap (6)

1. **Which data structure is most suitable for implementing a priority queue efficiently?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 777]*  
   (a) Heap  
   (b) Stack  
   (c) Ordinary array only  
   (d) Linked list only

   answer: a — Heap  
   explanation: The binary heap (or simply heap) is the most suitable and widely used data structure for implementing a priority queue efficiently.

2. **Which data structure is preferred for Priority Queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 884]*  
   (a) Heap Tree  
   (b) Graph  
   (c) Stack  
   (d) Table

   answer: a — Heap Tree  
   explanation: A binary heap keeps the highest-priority element at the root and supports insert and extract in O(log n).

3. **What is the best way to implement priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) Array  
   (b) Linked List  
   (c) Heap  
   (d) Stack

   answer: c — Heap  
   explanation: A heap gives O(log n) insertion and O(log n) removal of the top element, beating the O(n) of an array or list.

4. **In the priority queue, insertion and deletion take place at –** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Front and rear end  
   b) Only at the front end  
   c) Only at the rear end  
   d) Any position

   answer: a — Front and rear end  
   explanation: New elements enter at the rear and are positioned by priority, while removal always takes the highest-priority element from the front.

5. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 118]*  
   (a) Leaf  
   (b) Internal node  
   (c) Root  
   (d) Outside

   answer: c — Root

6. **For a n-element min-Heap:** *[49th Special BCS (Computer Science) nipu bhai mcq 828]*  
   (a) The smallest element can be found anywhere in the heap  
   (b) It is a type of binary search tree  
   (c) Accessing an arbitrary element is an O(n) operation  
   (d) The largest element is always at the root

   answer: c — Accessing an arbitrary element is an O(n) operation  
   explanation: Min-Heap property: In a min-Heap, the smallest element is always at the root (not anywhere in the heap). So (a) is incorrect. \*\*Heap vs. BST:\*\* A heap is a complete binary tree but not a binary search tree. In a BST, left \\< root \\< right, but heaps only enforce parent ≤ children. So (b) is incorrect. If we want to find a specific element, we may need to search the entire heap, which takes O(n) time. Largest element in min-Heap: The largest element is not at the root; it could be anywhere among the leaves. So (d) is incorrect.

## Hashing & Hash Tables (4)

1. **What data structure is often results in a time-space tradeoff by using extra memory to speed up operations?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Arrays  
   (b) Hash tables  
   (c) Stacks  
   (d) Queues

   answer: b — Hash tables
   explanation: Hash tables use extra memory to give near O(1) lookups.

2. **The average search time for a hash table using separate chaining with a load factor α is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) O (1 + α)  
   (b) O (α2)  
   (c) O (log α)  
   (d) O (α)

   answer: a — O (1 + α)  
   explanation: With separate chaining the expected chain length is the load factor α, so an average search costs one hash computation plus a walk of α entries — O(1 + α).

3. **Which of the following symbol table implementation is best suited if access time is to be minimum?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 902]*  
   (a) Linear list  
   (b) Linked list  
   (c) Hash table  
   (d) Self-organizing list

   answer: c — Hash table  
   explanation: A hash function computes the slot directly, giving average O(1) access, far faster than scanning a list.

4. **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 901]*  
   (a) 0.012506  
   (b) 1.25  
   (c) 80  
   (d) 8000

   answer: c — 80  
   explanation: Load factor is elements divided by slots, so 2000 ÷ 25 = 80.
