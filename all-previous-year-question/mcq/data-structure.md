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

2. **Which data structure follows the FIFO Principles?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
   ক) Stack  
   খ) Queue  
   গ) Tree  
   ঘ) Graph

3. **The data structure required to check whether an expression contains a balanced parenthesis is?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Array

4. **Which data structure is generally used for implementing recursion?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Array

5. **Which one of the following is an application of Stack Data Structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) Managing function calls  
   (b) The stock span problem  
   (c) Arithmetic expression evaluation  
   (d) All of the above

6. **The following postfix expression is evaluated where A-4, B-3, C-5, and D = 6. What is its result?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122]*  
   A B 2 −+ D B − C −

   (a) – 5  
   (b) 0  
   (c) 3  
   (d) 403

7. **The minimum number of stacks needed to implement a queue is** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

8. **The minimum number of stacks needed to implement a queue is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

9. **In data structure use recursion?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Stack

10. **What is the prefix conversion of the expression \text{A}+(\text{B}-\text{C})*\text{D}?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** +\text{A}*-\text{BCD}

11. **Which data structure allows insertion and deletion of elements from both ends?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Deque  
   (b) Queue  
   (c) Stack  
   (d) Linked list

12. **Which Data structure is needed to convert infix notation to postfix notation?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) Branch  
   b) Tree  
   c) Queue  
   d) Stack

13. **Find the output of the following prefix expression *+2-2 \text{ } 1/4 \text{ } 2+-531** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)]*  
   a) 2  
   b) 12  
   c) 10  
   d) 4

14. **An example of a hierarchical data structure is ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Array  
   (খ) Link list  
   (গ) Tree  
   (ঘ) Ring

15. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) stack  
   (খ) Linked list  
   (গ) Queue  
   (ঘ) Graph

16. **A stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Last in First Out  
   (খ) First in Last Out  
   (গ) Last In Last Out  
   (ঘ) First in Frist Out

17. **What is postfix expression of the string, a+(b-c)*d?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) abc-d*+  
   b) abcd - *+  
   c) ad* bc -  
   d) abc – d+*

18. **In a shop, customers are provided the service as a first come first serve policy. But some special customers can be served at any time based on their importance. Which data structure most fits this scenario?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. Stack  
   b. Queue  
   c. Priority Queue  
   d. Dequeue

19. **Which of the following data structures can be used both as Stack and Queue?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Vector  
   b. Hash Table  
   c. Deque  
   d. Binary Search Tree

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

21. **Which one is the characteristics of Stack ADT?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) Sequential Index  
   b) Last-In-First Out  
   c) First-In-First Out  
   d) Key indexing

22. **What will be the state of a queue after executing the following operation?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   push(1), push(2), pop(), push(4), push(5), pop()  
   a) 2, 5  
   b) 2, 4  
   c) 4, 5  
   d) 1, 4

23. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) \theta(n)  
   b) \theta(n \log n)  
   c) \theta(1)  
   d) \theta(n^2)

24. **LIFO data structure কোনটি ?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 106], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 123], [BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) Queue  
   (b) Stack  
   (c) File  
   (d) কোনটি নয়

25. **নিচের কোনটি valid postfix expression?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 107]*  
   (a) a\*b(c + d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

26. **নিচের কোনটি valid postfix expression?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) a\*b(c+(d)  
   (b) abc\*+de-+  
   (c) +ab  
   (d) a+b-c

27. **The term push and pop are related to the-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*  
   A) array  
   B) stacks  
   C) lists  
   D) All of these

28. **The data structure required to check whether an expression contains balanced parenthesis is-** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   A) Stack  
   B) Queue  
   C) Array  
   D) Tree

29. **Pushing an element into stack already having five elements and stack size of 5 then stack becomes-** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
   A) Overflow  
   B) Crash  
   C) Underflow  
   D) User flow

30. **Which of the following name does not related to stacks?** *[ICB Assistant Programmer 2017, HBFC & KB Assistant Programmer 2018 nipu bhai mcq 124]*  
   (a) FIFO List  
   (b) LIFO List  
   (c) Piles  
   (d) Push Down List

31. **The term push and pop related to** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 124]*  
   (a) Array  
   (b) list  
   (c) stack  
   (d) all of this

32. **Which of these data types is used by operating system to manage the Recursion in Java?** *[Combined Bank (IT/ICT) 2018 nipu bhai mcq 124]*  
   (a) Array  
   (b) Stack  
   (c) Queue  
   (d) Tree

33. **Pushing an element into stack already having five elements and stack size of 5. Result in** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 124]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

34. **Which data structure allow deleting data elements front and inserting at rear from both end?** *[ICB Assistant Programmer 2017 nipu bhai mcq 123]*  
   (a) Stack  
   (b) Queue  
   (c) Dequeue  
   (d) Binary search tree

35. **The data structure required to evaluate a postfix expression is?** *[ICB Assistant Programmer 2017 nipu bhai mcq 124]*  
   (a) Stack  
   (b) Queue  
   (c) Array  
   (d) Tree

36. **Which is correct for stack?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)]*  
   A) FIFO  
   B) LIFO  
   C) Both A, B  
   D) None

37. **Find the correct arranged data after stack operation push (1), push (2), pop, push (1), push (2), pop, pop, pop, push (2), pop.** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
   A) 2 2 1 1 2  
   B) 2 2 1 2 1  
   C) 2 2 2 2 1  
   D) 2 2 2 1 2

38. **Stack operations are—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) delete, insertion  
   B) insertion, delete  
   C) push, pop  
   D) pop, push

39. **Find the correct arranged data after stack operation?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 124]*  
   push(1) , push(2) , pop, push(1) , push(2) , pop, pop, pop, push(2)

   (a) 2 2 1 1  
   (b) 2 2 1 2 1  
   (c) 2 2 2 2 1  
   (d) 2 2 2 1 2

40. **Stack operations are** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 124]*  
   (a) delete, insertion  
   (b) insertion, delete  
   (c) push, pop  
   (d) pop, raer

## Data Structure Basics (28)

### Core Data Structure Concepts (27)

1. **Which of the following is a non linear data structure?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Array  
   (b) Graph  
   (c) Queue  
   (d) Linked list

2. **Which data Structure is suitable to represent hierarchical relationship between elements?** *[NPCBL 2023 nipu bhai mcq 98]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Tree

3. **Which of the data structure is linear type?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) Tree  
   b) Binary Tree  
   c) Queue  
   d) Graph

4. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) various type data  
   B) Only pointer type data  
   C) Classes data  
   D) Same type many data

5. **LIFO data structure কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) File  
   D) কোনটি নয়

6. **Linked list এ ন্যূনতম দুইটি field থাকে। একটি হচ্ছে data field, তবে অন্যটি কি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) Pointer to char  
   B) Node  
   C) Pointer to node  
   D) Null

7. **নিচের কোনটি একটি valid postfix expression?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 189 (ET: N/A)]*  
   A) a*b(c+d)  
   B) abc*+de-+  
   C) +ab  
   D) a+b-c

8. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 111]*  
   (a) various type data  
   (b) Only pointer type data  
   (c) Same type many data  
   (d) Classes data

9. **Which of the following data structure is non-linear type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam]*  
   A) Strings  
   B) Lists  
   C) Stacks  
   D) None of these

10. **The maximum number of binary trees that can be formed with three unlabeled nodes is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [nipu bhai mcq clouditorg exam]*  
   A) 1  
   B) 3  
   C) 5  
   D) 4

11. **নিচের কোনটি দিয়ে Graph represent করা যায়?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Adjacency list  
   D) Pointer

12. **Which one is less costly for insertion at a particular position?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Array  
   B) Queue  
   C) Link List  
   D) Stack

13. **Which data structure required evaluating a postfix expression is?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 237 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Link List  
   D) Array

14. **Link List can be implemented by using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Array  
   B) Pointer  
   C) Both A and B  
   D) None of above

15. **Which following data structure is linear type?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Strings  
   B) Lists  
   C) Queue  
   D) All of above

16. **An array contains the following letters, Color = {E, L, E, C, T, I, O, N}. The value of the variable, E=3, Color[E] points to which value?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) E  
   B) C  
   C) T  
   D) 1

17. **The operation of processing each element in the list is known as-----** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Sorting  
   B) Merging  
   C) Inserting  
   D) Traversal

18. **Which of the following data structure are index structures?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) linear array  
   B) link list  
   C) both a and b  
   D) none

19. **The term push and pop related to -** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Array  
   B) list  
   C) stack  
   D) all of this

20. **Which data structure is used for indexing?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) Binary tree  
   B) B+ tree  
   C) Stack  
   D) Link List

21. **The Term push and Pop is related to the** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) Array  
   B) Lists  
   C) Stacks  
   D) All of the above

22. **Which of the following data structure is non-linear type?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) String  
   B) Lists  
   C) Stacks  
   D) None

23. **The operation of processing each element in the list is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Traversal  
   B) Merging  
   C) Inserting  
   D) Sorting

24. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 compact it 246 (ET: N/A)]*  
   A) Linked list  
   B) array  
   C) graph  
   D) None

25. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 98]*  
   (a) linked list  
   (b) array  
   (c) graph  
   (d) None

26. **When a new data is inserted into a data structure, but there is no available space; this situation is usually called ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) underflow  
   B) overflow  
   C) houseful  
   D) saturated

27. **To represent hierarchical relationship between element, which data Structure is suitable?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 260 (ET: N/A)]*  
   A) Desuetude  
   B) Priority  
   C) Tree  
   D) Graph

### Off-topic / Misplaced Content (1)

1. **Which is correct?** *[Bangladesh Bank Assistant Programmer 2016 compact it 243 (ET: N/A)]*  
   A) <body color= 'yello'>  
   B) <body bgcolor= 'yello'>  
   C) <body background> yellow<body>  
   D) <body background= 'yellow'>

## Tree & Binary Search Tree (27)

1. **Which traversal of a Binary Search Tree (BST) visits the nodes in ascending order?** *[Senior Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Preorder Traversal  
   (b) Preorder Inorder  
   (c) Level-order Traversal  
   (d) Inorder Traversal

2. **Which traversal method is used to visit nodes in a tree?** *[Senior Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Deque  
   (b) BFS  
   (c) Queue  
   (d) Stack

3. **Given a binary tree with root 10, left subtree rooted at 5, and right subtree rooted at 15, which of the following is the post-order traversal?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) 10, 5, 15  
   (b) 5, 15, 10  
   (c) 15, 5, 10  
   (d) 5, 10, 15

4. **Which of the following represents the post-order traversal of a binary tree?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 122]*  
   (a) 2, 3, 4, 7, 8, 10, 13, 15, 18  
   (b) 2, 4, 8, 7, 3, 15, 18, 13, 10  
   (c) 10,3, 2, 7, 4, 8, 13, 18, 15  
   (d) 10, 3, 13, 2, 7, 18, 4, 8, 15

5. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

6. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

7. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [nipu bhai mcq clouditorg exam]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

8. **Level order traversal of a rooted tree can be done by starting from root and performing-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

9. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

10. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 123]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

11. **What is the minimum node for binary tree?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** For a binary tree, max node = [2^{\text{h}} + 1] and min node = [2\text{h} + 1].

12. **In a complete k-ary tree, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) (n-1)k+1  
   (b) nk  
   (c) n(k-1)  
   (d) n(k-1)+1

13. **Access time of the symbolic table will be logarithmic if it is implemented by-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)]*  
   (a) Linear list  
   (b) Search tree  
   (c) Hash table  
   (d) Self organization list

14. **Which data structure is suitable to represent hierarchical relationship between elements?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Stack  
   b) Queue  
   c) List  
   d) Tree

15. **How many children does a binary tree have?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 2  
   b) 0  
   c) 0 or 1 or 2  
   d) Any number of children

16. **A B* tree can contain a maximum of 7 pointers in a node. What is the minimum number keys in leaves?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 6  
   b) 3  
   c) 4  
   d) 7

17. **The Post-order traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1, The In-order traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. What is the height of the above binary tree?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*  
   a. 2  
   b. 3  
   c. 4  
   d. 1

18. **The pre order traversal of binary tree is 40, 20, 10, 30, 60, 50, 70. Which one of the is the post-order traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)]*  
   a) 10,20,30,40,50,60,70  
   b) 10,30,20,50,70,60,40  
   c) 40,20,60,10,30,50,70  
   d) 70,50,60,30,10,20,40

19. **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 180 (ET: N/A)]*  
   a) Pre-order traversal  
   b) In-order traversal  
   c) Post-order traversal  
   d) BFS traversal

20. **If we represent a binary tree using array, what will be the children of node “n”-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) 2n & 2n+1  
   b) 2n & 2-n  
   c) (n+1)2  
   d) 2n & 2n-1

21. **In which tree structure left to right subtree height differs not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 168 (ET: N/A)]*  
   a) Binary tree  
   b) BST  
   c) AVL tree  
   d) Binary Heap

22. **Maximum how many nodes can be placed in a binary Tree of N levels?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)]*  
   a) 2^N  
   b) 2^N - 1  
   c) 2^{N-1} - 1  
   d) N^2

23. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Leaf  
   B) Internal node  
   C) Root  
   D) Outside

24. **Complete Binary tree যার height n, তার মধ্যে node কতটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) n  
   B) 2^n  
   C) 2^{n-1}  
   D) 2^{n+1}-1

25. **Complete Binary tree height n তার মধ্যে node কতটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 114]*  
   (a) n  
   (b) 2ⁿ  
   (c) 2ⁿ⁻¹  
   (d) 2ⁿ⁺¹ − 1

26. **Binary Search Tree-এর Time complexity কত?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) O(n)  
   B) O(n \log n)  
   C) O(\log n)  
   D) O(n^2)

27. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*  
   A) The left child is always lesser than its parent  
   B) The right child is always greater than its parent  
   C) The left and right subtrees should also be binary search trees  
   D) In order sequence gives decreasing order of elements

## Linked List (14)

1. **What is the time complexity used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O(n²)

2. **What is the term commonly used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 nipu bhai mcq 103]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O($n^2$)

3. **What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) \Theta(n)  
   (b) \Theta(n \log n)  
   (c) \Theta(n^2)  
   (d) \Theta(1)

4. **In the worst case, the number of comparisons needed to search a singly linked list oflength n for a given element is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) \log(2*n)  
   (b) \frac{n}{2}  
   (c) n  
   (d) \log(2*n)-1

5. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node Q from the list?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) O(n)  
   (B) O(log2 n)  
   (C) O(logn)  
   (D) O(1)

6. **In a doubly linked list, the number of pointers affected for an insertion operation will be-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

7. **The time required to search an element in a linked list of length n is-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)]*  
   (A) O (log n)  
   (B) O (n)  
   (C) O (1)  
   (D) O (n^2)

8. **The minimum number of fields with each node of doubly linked list is** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) 1  
   (B) 2  
   (C) 3  
   (D) 4

9. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 122]*  
   (a) log(2\*n)  
   (b) n/2  
   (c) n  
   (d) log(2\*n) − 1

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

11. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
   a. \theta(n)  
   b. \theta(n\log n)  
   c. \theta(1)  
   d. \theta(n^2)

12. **Linked list এর ন্যূনতম দুইটি field থাকে একটি হচ্ছে data field,তবে অন্যটি কি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 103]*  
   (a) Pointer to char  
   (b) Node  
   (c) Pointer  
   (d) node

13. **Link list can be implement using?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Array  
   B) Pointers  
   C) Both A & B  
   D) None of these

14. **What is the time complexity to count the number of elements in the linked list?** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
   A) O(1)  
   B) O(n)  
   C) O(\log n)  
   D) O(n \log n)

## Data Structures & Algorithms (12)

### Core Data Structures & Algorithms Concepts (11)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are the average-case and worst-case time complexities? [ যখন একটি অ্যারে randomized quicksort ব্যবহার করে sort করা হয় (pivot র‍্যান্ডমভাবে নির্বাচন করা হয়), তখন এর average-case এবং worst-case time complexity কী হবে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 216]]*  
   (a) O(n \\log n), O(n)  
   (b) O(n \\log n), O(n^2)  
   (c) O(n), O(n \\log n)  
   (d) O(n^2), O(n^2)

2. **Which of the following is not a linear data structure? [ নিচের কোনটি linear data structure নয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) Linked List

3. **The minimum number of stacks needed to implement a queue is—[ একটি কিউ (Queue) ইমপ্লিমেন্ট করার জন্য সর্বনিম্ন কয়টি স্ট্যাক (Stack) প্রয়োজন? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 506]]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

4. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be—[ ১১টি নোড বিশিষ্ট একটি বাইনারি ট্রিতে প্রতিটি নোডের হয় ০ অথবা ২টি চাইল্ড আছে। এই ট্রির সর্বোচ্চ উচ্চতা (Height) কত হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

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

6. **BIDS published many Monographs every year. Now write an algorithm to sort them.** *[Bangladesh Institute of Development Studies Programmer; Date: 06 July, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 485]]*

7. **a) একটি Stack এ 1, 2, 2, 3, 3, 3 push করা হলো। এরপর পর পর দুইবার pop করা হলো। এর পর আবারো pop করা হলে কোন সংখ্যা বের হবে।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

8. **b) মনে কর একটি Sorted array রয়েছে। সেখান থেকে একটি সংখ্যা খুঁজে বের করতে হবে যা minimum সময় নিবে তখন তুমি কোন সার্চিং Algorithm ব্যবহার করবে?** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

9. **How can you multiply two square 16\*16 matrices on a computer processor that can only handle 8\*8 matrix multiplications? Write an algorithm for this problem?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 380]]*

10. **How can a binary tree be represented using an array, and how are the positions of the left and right children determined based on the index of the parent node?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381]]*

11. **Which data structure follows FIFO (First In First Out) principle? [ কোন ডেটা স্ট্রাকচার FIFO (First In First Out) নীতি মেনে চলে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Stack  
   (B) Queue  
   (C) Tree  
   (D) Graph

### Off-topic / Misplaced Content (1)

1. **Which OS concept allows multiple processes to run simultaneously? [ কোন OS concept একাধিক process একসাথে চলার অনুমতি দেয়?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 219]]*  
   (a) Multithreading  
   (b) Multiprocessing  
   (c) Multilevel Queue  
   (d) Time slicing

## Priority Queue & Heap (4)

1. **Which data structure is preferred for Priority Queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)]*  
   (a) Heap Tree  
   (b) Graph  
   (c) Stack  
   (d) Table

2. **What is the best way to implement priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) Array  
   (b) Linked List  
   (c) Heap  
   (d) Stack

3. **In the priority queue, insertion and deletion take place at –** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Front and rear end  
   b) Only at the front end  
   c) Only at the rear end  
   d) Any position

4. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 118]*  
   (a) Leaf  
   (b) Internal node  
   (c) Root  
   (d) Outside

## Hashing & Hash Tables (3)

1. **What data structure is often results in a time-space tradeoff by using extra memory to speed up operations?** *[Officer (IT) 2026 nipu bhai mcq 122], [nipu bhai mcq clouditorg exam]*  
   (a) Arrays  
   (b) Hash tables  
   (c) Stacks  
   (d) Queues

2. **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is-** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)]*  
   (a) 0.012506  
   (b) 1.25  
   (c) 80  
   (d) 8000

3. **Which of the following symbol table implementation is best suited if access time is to be minimum?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam]*  
   (a) Linear list  
   (b) Linked list  
   (c) Hash table  
   (d) Self-organizing list
