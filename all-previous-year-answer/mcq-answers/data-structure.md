<!-- TOC START -->
**Table of Contents** — 7 subtopics · 128 questions

- [Stack & Queue (40)](#stack--queue-40)
- [Data Structure Basics (28)](#data-structure-basics-28)
  - [Core Data Structure Concepts (27)](#core-data-structure-concepts-27)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Tree & Binary Search Tree (27)](#tree--binary-search-tree-27)
- [Linked List (14)](#linked-list-14)
- [Data Structures & Algorithms (12)](#data-structures--algorithms-12)
  - [Core Data Structures & Algorithms Concepts (11)](#core-data-structures--algorithms-concepts-11)
  - [Off-topic / Misplaced Content (1)](#off-topic--misplaced-content-1)
- [Priority Queue & Heap (4)](#priority-queue--heap-4)
- [Hashing & Hash Tables (3)](#hashing--hash-tables-3)

<!-- TOC END -->

---

## Stack & Queue (40)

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

4. **Which data structure is generally used for implementing recursion?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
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

28. **The data structure required to check whether an expression contains balanced parenthesis is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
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

## Data Structure Basics (28)

### Core Data Structure Concepts (27)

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

### Off-topic / Misplaced Content (1)

1. **Which is correct?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)]*  
   A) <body color= 'yello'>  
   B) <body bgcolor= 'yello'>  
   C) <body background> yellow<body>  
   D) <body background= 'yellow'>

   answer: B — <body bgcolor= 'yello'>  
   explanation: The background colour of a page is set with the bgcolor attribute of the body tag.

## Tree & Binary Search Tree (27)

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

## Linked List (14)

1. **What is the time complexity used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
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

## Priority Queue & Heap (4)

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

## Hashing & Hash Tables (3)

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
