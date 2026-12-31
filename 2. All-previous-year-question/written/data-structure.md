<!-- TOC START -->
**Table of Contents** — 10 subtopics · 124 questions

- [Tree (31)](#tree-31)
- [Stack (23)](#stack-23)
  - [Stack Operations & Expression Conversion (18)](#stack-operations--expression-conversion-18)
  - [Stack vs Queue / LIFO vs FIFO Comparison (5)](#stack-vs-queue--lifo-vs-fifo-comparison-5)
- [Linked List (18)](#linked-list-18)
  - [Linked List Fundamentals & Operations (12)](#linked-list-fundamentals--operations-12)
  - [Array vs Linked List Comparison (6)](#array-vs-linked-list-comparison-6)
- [Binary Search Tree (BST) (13)](#binary-search-tree-bst-13)
- [Priority Queues & Heaps (Min/Max Heap) (10)](#priority-queues--heaps-minmax-heap-10)
- [Data Structure Fundamentals (9)](#data-structure-fundamentals-9)
- [Hashing & Hash Tables (8)](#hashing--hash-tables-8)
- [Queue (7)](#queue-7)
- [Tree Data Structures (BST, AVL, B-Tree, Heaps) (3)](#tree-data-structures-bst-avl-b-tree-heaps-3)
- [Linear Data Structures (Arrays, Stacks, Queues, Linked Lists) (2)](#linear-data-structures-arrays-stacks-queues-linked-lists-2)

<!-- TOC END -->

---

## Tree (31)

1. **Given the following traversal sequences of a binary tree - Postorder: 4, 3, 5, 1, 7, 6, 2 and Reference (Inorder) Order: 4, 3, 1, 5, 2, 7, 6 - construct the binary tree using the given Postorder and Reference Order sequences.** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

2. In BSCPL, all branches manage their records using a preorder traversal system, while data collection follows an inorder traversal system. The branches report their management sequence as 1, 5, 7, 6, 3, 4, 2, whereas the corresponding data collection sequence is 7, 5, 6, 1, 4, 3, 2. Based on these two traversal sequences, construct the complete binary tree representing the branch hierarchy and show the tree clearly. [BSCCPL AME 21-08-2026 (BUET)]

3. Define the following terms used in tree data structures: (i) Tree, (ii) Leaf Node, (iii) Internal Node, and (iv) Height of a Tree. Provide a suitable example to illustrate each term. [SO IT 25-07-2026]

4. **You have to right the traversal order for the new algorithm which will traverse the following tree right child first, then left child and finally the root.** *[DPDC Assistant Manager (ICT) 27.06.2025 CMPCT 1363 (ET: BUET)]*

5. **(ক) Binary Tree কী? Binary Tree Traversing এর পদ্ধতিসমূহ আলোচনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 410 (ET: N/A)]*

6. **You are given a binary tree (a, b, c, d, e, f, g, h, i) nodes. The post order of the binary tree is: a b f c h d e g i nodes. Now draw the binary tree and show the array representation of this binary tree.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 CMPCT 1457 (ET: BUET)]*

7. **Proper binary tree is one more node is Internal node prove it.** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 CMPCT 416 (ET: BUET)]*

8. **Inserting data to BST. Print the tree in post order traversal. Delete one of the node and redraw the valid BST again.** *[PGCB Assistant Engineer (CSE) 17.05.2024 CMPCT 400 (ET: BUET)]*

9. **Consider the two given arrays as pre[]={1,2,4,8,9,5,3,6,7} and post[]={8,9,4,5,2,6,7,3,1}; Draw a binary tree from above array.** *[BPDB Assistant Engineer (CSE) 10.05.2024 CMPCT 390 (ET: BUET)]*

10. **How to represent binary tree using array?** *[BGDCL Assistant Manager (CSE) 15.03.2024 CMPCT 378 (ET: BUET)]*

11. **6.12 Define the following terms used in tree data structures: (i) Tree, (ii) Leaf Node, (iii) Internal Node, and (iv) Height of a Tree. Provide a suitable example to illustrate each term.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

12. **What is the minimum number of nodes in a binary tree?** *[BCC Assistant Programmer 11.11.2023 CMPCT 544 (ET: N/A)]*

13. **(b) Draw a binary tree of 15 elements in (a) Preorder (b) In-order (c) Post order traversals.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 485 (ET: N/A)]*

14. **Explain binary tree with example.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 CMPCT 501 (ET: N/A)]*

15. **What is Pre-order and Post order?** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 CMPCT 502 (ET: N/A)]*

16. **Explain with example Post order traversal.** *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 CMPCT 508 (ET: N/A)]*

17. **(ক) B-tree data structure কী? এর প্রয়োগ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 604 (ET: N/A)]*

18. **(গ) নিচের ছবির Tree এর Inorder, Preorder এবং Postorder Traversal লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 622 (ET: N/A)]*

19. **Write a Pseudocode of postorder by recursion and generate postorder, preorder inorder from the tree.** *[BIWTA; Assistant Programmer 25.11.2022 CMPCT 762 (ET: N/A)]*

20. **X = (a^2 - 5b).(7a + b^5) এক্সপ্রেশনটিকে tree stracture-এ অঙ্কন করুন?** *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 698 (ET: DPI)]*

21. **Write C++ function that will invert mirror a binary tree.** *[BICIC Assistant Programmer 2022 CMPCT 630 (ET: BUET)]*

22. **Mathematically derive the maximum and minimum height of a binary tree consisting of n nodes. Note that the height of a tree with a single node is considered as 1.** *[RAKUB Programmer (PO) 12.10.2021 CMPCT 849-850 (ET: N/A)]*

23. **(b) Draw a binary tree of 5 elements. Now list out the elements in (i) Pre-order (ii) Post order and (iii) Inorder traversal of the tree.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 792 (ET: N/A)]*

24. **(iii) Maximum and Minimum no of Nodes for a binary tree of height 7 where the root is considered as height 0.** *[NESCO Assistant Manager (ICT) 2021 CMPCT 908 (ET: BUET)]*

25. **Construct a full binary tree from the given inorder and preorder traversal as follows:** *[BAUST Assistant Programmer 2021 CMPCT 917 (ET: N/A)]*
   Inorder: B A D C F E J H K G I
   Preorder: A B C D E F G H J K I

26. **Preorder and In-order sequence is given, Draw the binary tree and write a procedure sum Nodes (Node* root) to find out summation of all nodes of that tree.** *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 925-926 (ET: CTI)]*
   In order: 20, 30, 35, 40, 45, 50, 55, 65, 70
   Preorder: 50, 40, 30, 20, 35, 45, 65, 55, 70

27. **Making binary a tree from the given expression: 3 + ((5+9)*2)** *[BMA Signal Assistant Engineer (Computer) 2021 CMPCT 932 (ET: BUET)]*

28. **Evaluate the prefix and postfix notation with binary tree evaluation and find out its final value.** *[DESCO Assistant Engineer (CSE) 2019 CMPCT 1119 (ET: BUET)]*

29. **Pre-order and Post-order are given bellow, draw the graph.** *[Combined Bank Senior Officer (IT) 31.01.2022]*

   Pre-order: a, b, e, j, k, n, o, p ,f, c, d, g ,l, m ,h,i;
   Post-order: j, n, o, p, k, é, f, b, c, l, m, g, h, i, d, a;

30. **2. (b) Develop a tree from this inorder sequence DBEAFC. Also construct preorder sequence from the constructed tree. (3+5 marks)** *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

31. **4(c)Construct an expression tree for the following expression : 4** *[46th BCS Computer Science (971) (ET: BPSC)]*

   (a+b)/(a*b-c)+d

## Stack (23)

### Stack Operations & Expression Conversion (18)

1. **Explain the push and pop operations of the stack.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1448 (ET: N/A)]*

2. **Implementation of Stack using two Queues?** *[BCIC Assistant Programmer 14.02.2025 CMPCT 1326 (ET: BUET)]*

3. **Convert the infix expression P = 12 / (7 - 3) + 2 to postfix expression and evaluate it.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 CMPCT 420 (ET: BIBM)]*

4. **Correct of correct parentheses if it is written proper show matched if it does not show unmatched.** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 CMPCT 418 (ET: BUET)]*

5. **Prefix Conversion A+ B * C+D expression?** *[BCC Assistant Programmer 11.11.2023 CMPCT 545 (ET: N/A)]*

6. **Push(200), Push(500), Push(100), S= Pop(). What is the value of S after the Operation?** *[BAPEX Assistant General Manager (ICT) 20.01.2023 CMPCT 463 (ET: BUET)]*

7. **Expalin: Infix, Prefix, Postfix notation.** *[BTCL Junior Assistant Manager 2022 CMPCT 639 (ET: BUET)]*

8. **Write a programme in C/C++/Java to check whether an expression balanced parenthesis or not. Sample input/output:** *[RAKUB Programmer (PO) 12.10.2021 CMPCT 845-846 (ET: N/A)]*
```text
Input: [0]{[00]0}
Output: Balanced
Input: [())
Output: Not Balanced
```

9. **(খ) Stack এর operation গুলি সংক্ষেপে বর্ণনা করুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 772 (ET: N/A)]*

10. **(ক) নিম্নলিখিত Expression টি evaluate করুন: 3\;2 * 2 \uparrow 5\;3 - 8\;4 / * -** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 774 (ET: N/A)]*

11. **Write a C/C++ program to check Balanced parentheses in an Expression.** *[6 Banks & Financial Institutions Assistant Programmer 2021 CMPCT 830-831 (ET: N/A)]*

12. **১০. কোনটি ক্ষেত্রে আইটেম সংযোজন ও বিয়োজন একই প্রান্তে হয়।** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 941 (ET: N/A)]*

13. **Write a Program to check for balanced parenthesis in an expression.** *[Janata Bank Ltd Senior Officer ( Assistant Network Engineer) 2020 CMPCT 1011 (ET: N/A)]*

14. **Stack এর ক্ষেত্রে Data PUSH করার Procedure লিখুন।** *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1038 (ET: DPI)]*

15. **Write prefix and postfix notations from the statement like $((A+B)*C-(D-E)^F)$** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 1264 (ET: N/A)]*

16. **4(b) With the help of a stack, convert the following Infix Expression to Postfix Expression. Show stack contents at each step. (A+B) * (C-D) / E** *[47th BCS Computer Science (971) (ET: BPSC)]*

17. **3. (a) Stepwise show the transformation of the following infix expression into postfix expression by applying stack: ((5+6)*2)/(9-3). (5 marks)** *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

18. **Reverse polish notation এর মাধ্যমে গাণিতিক বিশ্লেষণ করঃ (7+1)*(6+(3-2)).** *[Jalalabad Gas Transmission and Distribution System Ltd Sub Assistant Engineer (Computer) 17.09.2021 (ET: BUET)]*

### Stack vs Queue / LIFO vs FIFO Comparison (5)

1. **(খ) Stack ও Queue এর মধ্যে পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 410 (ET: N/A)]*

2. **Difference between Stack and Queue. Write about 2 problems solved by stack and queue.** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 297 (ET: BIBM)]*

3. **Write down the difference between Stack and Queue.** *[DESCO Sub-Assistant Engineer 20.05.2023 CMPCT 581 (ET: DESCO)], [Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 CMPCT 499 (ET: N/A)]*

4. **(খ) Stack এবং Queue Data Structure সমূহের তুলনামূলক আলোচনা করুন।** *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 CMPCT 706 (ET: N/A)]*

5. **Difference between LIFO and FIFO in data structure.** *[SPCB Sub-Assistant Programmer 2022 CMPCT 740 (ET: N/A)]*

## Linked List (18)

### Linked List Fundamentals & Operations (12)

1. **Explain with proper example of singly linked list.** *[DESCO Sub-Assistant Engineer 20.06.2025 CMPCT 1358 (ET: BUET)]*

2. **Explain the difference between a singly linked list and a doubly linked list data structure.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 CMPCT 426 (ET: BIBM)]*

3. **(ক) Linked list কী? উহার প্রকারভেদ চিত্রসহ বর্ণনা করুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 408 (ET: N/A)]*

4. **অথবা, (ক) Linked List কী? উদাহরণসহ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 604 (ET: N/A)]*

5. **What is a linked list? Given the algorithm to create a linked list and show an example graphically.** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 636 (ET: N/A)]*

6. **Write a programme in C/C++/Java/Paython you are given a linked list. Write a recursive function to print the linked list in reverse order for example 1>2>3>4 output should be 4>3>2>1.** *[RAKUB Programmer (PO) 12.10.2021 CMPCT 851-852 (ET: N/A)]*

7. **Linked list, doubly linked list and circular linked list explains with diagram.** *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1004-1005 (ET: DU)]*

8. **In a doubly linked list write the function of Traversing from the tail.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1032 (ET: BUET)]*

9. **(খ) Linked list কী?** *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1076 (ET: N/A)]*

10. **4. (b) Write a simple program to delete an arbitrary node from a list. (6 marks)** *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

11. **1 (b) Explain insertion of an item into a singly linked list data structure. 5 marks** *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

12. **2. (a) Distinguish between Circular Linked List and Stack with necessary examples. (4 marks)** *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

### Array vs Linked List Comparison (6)

1. **(a) Compare array and linked list with necessary diagram.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 485 (ET: N/A)]*

2. **(খ) উদাহরণসহ Array এবং Linked List এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 622 (ET: N/A)]*

3. **(b) Explain the advantages and disadvantages of Linked lists over arrays.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 692 (ET: N/A)]*

4. **(a) What are the differences between linked list and array data structure?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 887 (ET: N/A)], [Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

5. **(a) Computer and contrast between array and linked list.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 792 (ET: N/A)]*

6. **(ii) For which data structure operations, Linked List is better than Array? (Insert, Delete, Search).** *[NESCO Assistant Manager (ICT) 2021 CMPCT 908 (ET: BUET)]*

## Binary Search Tree (BST) (13)

1. **Given the following sequence of integers, construct a Binary Search Tree (BST) by inserting the elements in the order given: 50, 30, 70, 20, 40, 60, 80, 35. Draw the resulting BST and determine its inorder, preorder, and postorder traversal sequences.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

2. **Given a post order data strings of a binaray search tree. Find pre-order and in-order of this this tree and draw the binary search tree.** *[BKSP Assistant Programmer 13.07.2024 CMPCT 1457 (ET: N/A)]*

3. **Given item- 40, 45, 80, 90, 50, 70. Draw Heap and Binary search tree (BST).** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 CMPCT 590 (ET: BUET)]*

4. **(খ) Binary Search tree উহার অপারেশনগুলো বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 604 (ET: N/A)]*

5. **(a) Draw the binary search tree for the following elements and write the output of In-order, Preorder and Postorder traversal. 1, 2, 3, 4, 5** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 692 (ET: N/A)]*

6. **Construct a Binary Search tree, then post order, ....... (Approximate)** *[MGMCL Assistant Manager (ICT) 20.05.2022 CMPCT 649 (ET: BUET)]*

7. **Construct a BST from Pre-order and In-order: Pre: 1587493 In: 8571943** *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 CMPCT 867 (ET: BUET)]*

8. **Write an algorithm to find a node in a binary search tree.** *[Palli Sanchay Bank Assistant Programmer 2018 CMPCT 1168 (ET: N/A)]*

9. **Complexity of BST (Binary Search Tree) best and worst case.** *[Pubali Bank Ltd. Senior Officer (SD) 2018 CMPCT 1175 (ET: N/A)]*

10. **What is Binary Search Tree? Explain the complexity of BST?** *[Bangladesh Development Bank Senior Officer (IT) 2017 CMPCT 1217 (ET: N/A)]*

11. **Explain operation of Binary Search Tree.** *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

12. **For BST of 1D which represented by an array, insert a data by using int insertData (const int *arr, int x); Write a function insert node in bst.** *[NPCBL Executive Trainee (IT) 2022 (ET: BUET)]*

13. **Answer the following question:** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 (ET: N/A)]*

   In-order: 10, 20, 40, 50, 60, 70, 90, 100
   Pre-order: 50, 20, 10, 40, 70, 60, 90, 100
   (i) Construct a BST from the following sequence.
   (ii) Write pseudocode the sum of all nodes.

## Priority Queues & Heaps (Min/Max Heap) (10)

1. **Max Heap Operation [a-j] show heap.** *[Combined Bank Assistant Programmer 09.06.2023 CMPCT 497 (ET: N/A)]*

2. **Max heap:** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 CMPCT 476 (ET: N/A)]*

3. **অথবা, (ক) Heap data structure কী? কোন ক্ষেত্রে Heap ব্যবহার করা হয়?** *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 606 (ET: N/A)]*

4. **Write down the properties of Max heap. Also write down the heapsort algorithm.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 686 (ET: N/A)]*

5. **Given an array of 6 elements: \{15, 19, 10, 7, 17, 16\}. Draw heap tree and again draw the tree after deletion of element 7 from this tree.** *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 863 (ET: BUET)]*

6. **Binary tree টিকে heapify করুন যেন maximum heap -এ রূপান্তরিত হয়:** *[NACTAR Assistant Instructor (ICT) 2020 CMPCT 991 (ET: N/A)]*

7. **Heapify the MAX heap tree.** *[PGCB Sub-Assistant Engineer (CSE) 2020 CMPCT 1043, 1045 (ET: BUET)]*

8. **Draw (max/min) heap binay tree using 11 nodes.** *[DESCO Sub-Assistant Engineer (CSE) 2019 CMPCT 1121 (ET: BUET)]*

9. **4(d) Construct a min-heap for the following array of numbers.** *[46th BCS Computer Science (971) (ET: BPSC)]*

      | 0 | 1 | 2 | 3 | 4 | 5 |
      |---|---|---|---|---|---|
      | 7 | 2 | 9 | 4 | 5 | 3 |

10. **1(a)What is heap? Explain how heap property is maintained in binary tree. 3+5 = 8** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

## Data Structure Fundamentals (9)

1. **(ক) ডাটা স্ট্রাকচার কী? Linear এবং non-linear data structures উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 621 (ET: N/A)]*

2. **Linear Data Structure এবং Non Linear Data Structure বলতে কি বুঝায়?** *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1040 (ET: DPI)]*

3. **What are the operations performed on a data structure? What is Prefix, Postfix and Infix operation?** *[Sonali & Janata Bank Officer (IT/ICT) 2019 CMPCT 1105 (ET: AUST)]*

4. **(b) Implement Array List using following integer value and show operational method of the following: 52, 50, 27, 66, 82.** *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1139 (ET: N/A)]*
   i) Insert data into array list
   ii) Remove 27 from array list
   iii) Insert 99 into 2nd position
   iv) Show array list

5. **What is linear and Non-linear data structure? Write an example of data structure which represents logarithmic complexity?** *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1150 (ET: KUET)]*

6. **Difference between linear and nonlinear data structure.** *[Palli Sanchay Bank Assistant Database Administrator 2018 CMPCT 1169 (ET: N/A)]*

7. **4(a) Differentiate between linear and non-linear data structures. Explain their use cases. 3** *[46th BCS Computer Science (971) (ET: BPSC)]*

8. **4 (b) Consider a 2-D array, A stored with row-major organization. If its base address starts with value 1000, and every element of that array requires 4 bytes of space. answer the following questions: 9** *[46th BCS Computer Science (971) (ET: BPSC)]*

      i) Write a formula to calculate the address of the element A [1] [1], where i is row and j is column.
      ii) What will be the address of the element if f = 2 and 3 in a 5 x 8 array.
      iii) Transform the equation if the array is organized in the column-major way.

9. **3 (b) Suppose you are given an array of 100 integer elements in a 16-bit processor. The base address of the array is 2000H (say). Now answer the following: (i) Find the amount of memory space required in order to store the array. (ii) Find the address of 50th element of the array. 4 marks** *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## Hashing & Hash Tables (8)

1. **(b) What is hash table? What are the advantages of using hash table.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 65-66 (ET: BPSC)]*

2. **(b) What is hash table? What are the advantages of using hash table?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1356 (ET: N/A)]*

3. **Consider a hash table of size 13 strong entries with integer keys. Suppose the hash function is h(k) = k \bmod 13. Insert in the given order entries with keys 10, 3, 6, 16, 17, 19 in to the hash table using linear probing to resolve collisions. Show all the work.** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 434 (ET: BIBM)]*

4. **অথবা, Hashing বলতে কী বোঝায়? Hash ফাংশন গঠনের জন্যে যে কোনো তিনটি পদ্ধতি বিস্তারিত লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 623 (ET: N/A)]*

5. **Separate chaining hash function math.** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 CMPCT 663 (ET: N/A)]*

6. **Given Hash function h(x) = x\%11. Find the location of keys 22, 44, 73, 55, 18, 8, 31, 32. Use linear probing as collision resolution technique.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 859 (ET: N/A)]*

7. **You are giving to store a set of objects and you want to use a data structure. Where the expected running time to search an item is O(1). Which data structure is suitable to serve your purpose?** *[BCC Assistant Programmer 12.02.2021 CMPCT 815 (ET: BUET)]*

8. **4.(b) হ্যাশিং কি? তিনটি হ্যাশিং টেকনিকের নাম লিখ।** *[BTCL - Junior Assistant Manager ( Technical) 05.04.2024 (ET: BUET)]*

## Queue (7)

1. Why is a **Circular Queue** preferred over a **Linear Queue** in many operating systems? Explain with one example. [SO IT 25-07-2026]

2. **FIFO is used which data structure?** *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1452 (ET: N/A)]*

3. **6.6 Why is a Circular Queue preferred over a Linear Queue in many operating systems? Explain with one example.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

4. **What is a Circular Queue? Describe its implementation.** *[BDCCL Assistant Engineer (Network) 2022 CMPCT 743 (ET: N/A)]*

5. **Circular Queue and Priority Queue কীভাবে কাজ করে?** *[NESCO Junior Assistant Manager (ICT) 2021 CMPCT 912-913 (ET: BUET)]*

6. **Queue is an abstract data structure. A queue is open at both its ends. One end is always used to insert data (enqueue) and the other is used to remove data (dequeue). Write the steps of Enqueue Operation of Queue.** *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 983 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

7. **You have two stacks. Explain the logic required to implement a Queue (FIFO) using only these two stacks.** *[Combined Bank Assistant Programmer 17.01.2026]*

## Tree Data Structures (BST, AVL, B-Tree, Heaps) (3)

1. **Compare an Interface and an Abstract Class in OOP. (05)** *[BREB Assistant Programmer 21.12.2025 BTBX 314]*

2. **Explain Abstraction with a simple code example.** *[Senior Officer (IT) 17.10.2015 BTBX 228-229]*

3. **In a B+ tree, each node can have a maximum of 4 child pointers (order m = 4).From height 0 to height 2 (where height 0 is the root), what is the maximum number of keys that can be stored across all nodes in the tree?** *[Combined Bank Assistant Programmer 22.05.2026]*

## Linear Data Structures (Arrays, Stacks, Queues, Linked Lists) (2)

1. **Different data structures are used based on how data needs to be accessed and processed. Compare Stack and Queue in terms of how they handle data. Then, provide two real-life scenarios — one where a Stack is the most appropriate solution, and one where a Queue would be more effective.** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 355 (ET: ANZA)]*

2. **(a) Compare Stack and Queue in context with data structure. [5 marks]** *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 333-334 (ET: BPSC)]*
