<!-- TOC START -->
**Table of Contents** — 15 subtopics · 177 questions

- [Sorting Algorithms & Complexity (53)](#sorting-algorithms--complexity-53)
- [Graph Algorithms (Shortest Path & Minimum Spanning Tree) (22)](#graph-algorithms-shortest-path--minimum-spanning-tree-22)
- [Searching Algorithms (19)](#searching-algorithms-19)
- [Graph Traversal Algorithms (BFS & DFS) (18)](#graph-traversal-algorithms-bfs--dfs-18)
- [Algorithm Analysis & Asymptotic Complexity (18)](#algorithm-analysis--asymptotic-complexity-18)
- [Dynamic Programming & Greedy Algorithms (9)](#dynamic-programming--greedy-algorithms-9)
- [Graph Theory & Isomorphism (7)](#graph-theory--isomorphism-7)
- [Dynamic Programming (7)](#dynamic-programming-7)
- [Greedy Algorithms (Fractional Knapsack) (6)](#greedy-algorithms-fractional-knapsack-6)
- [Searching & Graph Algorithms (6)](#searching--graph-algorithms-6)
  - [Number Theory Programs (Prime Numbers) (2)](#number-theory-programs-prime-numbers-2)
  - [Graph Algorithms (MST) (1)](#graph-algorithms-mst-1)
  - [Searching Algorithms (1)](#searching-algorithms-1)
  - [General Knowledge (1)](#general-knowledge-1)
  - [Binary Search Tree Construction (1)](#binary-search-tree-construction-1)
- [Graph Representation (Adjacency Matrix vs List) (4)](#graph-representation-adjacency-matrix-vs-list-4)
- [Divide and Conquer & Matrix Multiplication (3)](#divide-and-conquer--matrix-multiplication-3)
- [Heap & Priority Queue (2)](#heap--priority-queue-2)
- [Huffman Coding & Data Compression (2)](#huffman-coding--data-compression-2)
- [NP-Completeness & Complexity Reduction (1)](#np-completeness--complexity-reduction-1)

<!-- TOC END -->

---

## Sorting Algorithms & Complexity (53)

1. Explain the **QuickSort** algorithm with an example. Analyze its best-case, average-case, and worst-case time complexities. *[Officer (IT) 31 Jul 2026 bscs 03 (ET: N/A)]*

2. (a) Algorithm এর Computational Complexity এর মধ্যে পার্থক্য
   (b) Bubble sort algorithm প্রয়োগ করে নিম্ন লিখিত সংখ্যানুক্রমিক এবং বর্ণানুক্রমিক ক্রমানুসারে সাজানোর ধাপসমূহ প্রদর্শন করে দেখান: *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

3. **Explain the Quick Sort algorithm with a suitable example. Under what conditions does Quick Sort exhibit its worst-case time complexity, and why does this situation occur?** *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1420 (ET: E-Zone)]*

4. **Sort this array using merge sort 12, 45, 23, 6, 80, 20.** *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)]*

5. **Write the Best case, worst case and average case time complexity for the following sorting algorithms.** *[DPDC Assistant Manager (ICT) 27.06.2025 CMPCT 1365 (ET: BUET)]*

| Algorithms | Best Case | Worst Case | Average Case |
|---|---|---|---|
| Selection sort |  |  |  |
| Insertion sort |  |  |  |
| Merge sort |  |  |  |
| Quick sort |  |  |  |
| Heap sort |  |  |  |

6. **Analyze the following C function and determine its Big O Time Complexity and Space Complexity. Explain your reasoning.** *[DPDC Junior Assistant Manager 27.06.2025 BTBX 83-84 (ET: BUET)]*
\#include <stdio.h>

void findDuplicates(int arr[], int n) \{

    // Outer loop to pick an element

    for (int i = 0; i < n; i++) \{

        // Inner loop to compare it with the rest of the elements

        for (int j = i + 1; j < n; j++) \{

            if (arr[i] == arr[j]) \{

                printf("Duplicate found: %d\\n", arr[i]);

            \}

        \}

    \}

\}

7. **(b) What is heap sort? Build a heap tree from the following list of numbers: [44, 30, 50, 22, 60, 55, 70, 55].** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 67 (ET: BPSC)]*

8. **(b) Write down the selection sort algorithm. Find out the best case, average case, and worst case time completely.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1448 (ET: N/A)]*

9. **Sort the following array using Insertion sort. 14, 33, 27, 10, 35, 19, 48, 44.** *[BREB Assistant Programmer (AP) 21.02.2025 CMPCT 1334 (ET: N/A)]*

10. **What is the worst-case time and space complexity of quicksort? Briefly explain how this worst-case behavior can occur.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 CMPCT 428 (ET: BIBM)]*

11. **Why Quick sort worst complexity in O(n^2)? Explain with example.** *[BKSP Assistant Programmer 13.07.2024 CMPCT 1458 (ET: N/A)]*

12. **In a quicksort algorithm taking the first element as a pivot element. Now Analyze the time complexity of the quicksort algorithm when all services of the quicks sort algorithm are already sorted.** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 CMPCT 1455 (ET: BUET)]*

13. **Apply the Merge Sort algorithm using the divide and conquer approach to sort the following list of numbers: 5, 1, 6, 3, 7, 2, 8, and 4.** *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 438 (ET: JOCL)]*

14. **(খ) Bubble sort algorithm ব্যবহার করে নিচের সংখ্যাগুলো sort করুন। প্রতিটি ধাপ প্রদর্শন করতে হবে।** *[Passport Office Assistant Programmer 2024 (ET: N/A)]*
13, 14, 23, 4, 6

15. **Which short uses divide and conquer technique?** *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

16. **Fastest sorting algorithms?** *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

17. **(a) The complexity of merge sort is T(n) = 2T\left(\frac{n}{2}\right) + n. Explain how the above equation is derived?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 479 (ET: N/A)]*

18. **Sort the following data using merge sort. Also mention best and worst case of the algorithm.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 CMPCT 459 (ET: BUET)]*

19. **Write a liner algorithm two sorted item merge. Why this algorithm takes O(n) time complexity?** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 CMPCT 591 (ET: BUET)]*

20. **Bubble sort, Quick sort and Merge sort algorithm এর Worst case complexity নির্ণয় কর।** *[BTCL Junior Assistant Manager 2022 CMPCT 640 (ET: BUET)]*

21. **Write down the pseudocode of quick sort algorithm through recursive algorithm. Express the arrange complexity off this algorithm.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 667 (ET: N/A)]*

22. **How many member of swapping is needed to sort the number sequence 5, 8, 3, 6, 2 in ascending order using bubble sort.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 672 (ET: N/A)]*

23. **(a) How the quick sort is implemented? What is the complexity of quick sort?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 892, 895 (ET: N/A)]*

24. **(b) Difference between Heap Sort and Merge Sort.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 885 (ET: N/A)]*

25. **(i) Bubble sort Algorithm লিখুন। এ অ্যালগরিদমটির Time Complexity বের করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 783 (ET: N/A)]*

26. **(a) Compaire and contrast between Quick sort and Merge sort in terms of their time and space complexity.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 793 (ET: N/A)]*

27. **Analize and compare the Quick-sort and Merge-sort algorithms in term of their time and space complexity.** *[BPSC Assistant Programmer (Ministry of Health) 2021 CMPCT 915 (ET: N/A)]*

28. **Insertion sort is a simple sorting algorithm. Write a program to sort some given numbers using insertion sort algorithm.** *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 989-990 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

29. **Bubble Sort কীভাবে কাজ করে উদাহরণসহ বুঝিয়ে লিখুন?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 CMPCT 1021 (ET: N/A)]*

30. **Selection Sort টেকনিক ব্যবহার করে নিম্নোক্ত ডাটা গুলোকে সর্টিং করুন। 45, 72, 80, 65, 84, 52, 37** *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1039-1040 (ET: DPI)]*

31. **(গ) উদাহরনসহ Bubble sort algorithm লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1076-1077 (ET: N/A)]*

32. **(ক) নিম্নের সংখ্যাগুলোকে ঊর্ধ্বক্রমানুসারে সাজানোর জন্য Bubble Sort কিভাবে কাজ করবে তা ধাপে ধাপে প্রদর্শন করুন। 5, 8, 3, 6, 2** *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1087 (ET: N/A)]*

33. **(ক) Selection sort পদ্ধতির Algorithm লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1087-1088 (ET: N/A)]*

34. **(খ) ৭ জন ছাত্রের পরীক্ষার প্রাপ্ত Marks দেওয়া আছে: 45, 72, 80, 65, 84, 52, 37 Selection short ব্যবহার করে নম্বরগুলো নিম্নক্রমানুযায়ী সাজানোর প্রক্রিয়া ধাপে ধাপে লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1088 (ET: N/A)]*

35. **(ক) Heap sort কিভাবে কাজ করে? উদাহরণসহ দেখান।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1088 (ET: N/A)]*

36. **Describe four types sorting algorithm with example.** *[Combined Bank Senior Officer (IT/ICT) 2019 CMPCT 1114-1115 (ET: DU)]*

37. **Sorting the value with radix sort: 608, 5, 768, 298, 576, 975, 90, 80** *[DESCO Assistant Engineer (CSE) 2019 CMPCT 1117-1118 (ET: BUET)]*

38. **(a) Write down the Merge sort algorithm. What is the time complexity of this algorithm?** *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1125-1127 (ET: N/A)]*

39. **Marge sort Algorithm ব্যবহার করে নিম্নের Data গুলো sorting করুন। [3, 13, 25, 7, 15, 2, 5, 35]** *[NPCBL Junior Technical Engineer 2019 CMPCT 1148 (ET: BUET)]*

40. **Explain the Quick Sort algorithm with a suitable example. What is the worst-case time complexity, and in which scenario does it occur?** *[Senior Officer (IT) 17.10.2015 BTBX 220]*

41. **Explain the time complexity of merge sort. Best Case, Average Case, Worst Case.** *[Combined Bank Assistant Programmer 22.05.2026]*

42. **Explain the logic of "Bubble Sort". Why is it considered inefficient for large datasets compared to Merge Sort?** *[Combined Bank Assistant Programmer 17.01.2026]*

43. **8. a) Why is Merge Sort preferred over Quick Sort in certain applications, despite having higher space complexity?** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 (ET: BPSC)]*

44. **8. b) Suppose you have a list of items: 41, 25, 87, 57, 80, 79, 19, 36, 42, 7. Using Quick Sort algorithm sort this list. You should explain each step.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 (ET: BPSC)]*

45. **3. (b) Sort the following list of elements using radix sort strategy: 321, 150, 235, 65, 573, 789, 928, 542. (5 marks)** *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

46. **3: Bubble Sort কী? এর Best, Average এবং Worst Case Time Complexity লিখ।** *[Dhaka Electric Supply Company PLC Sub- Assistant Engineer (Computer) 15.05.2026]*

47. **৪. নিচের Algorithm গুলোর Worst case Complexity এর লিখ।** *[Bakhrabad Gas Distribution Company Limited Sub Assistant Engineer (CSE) 19.11.2021 (ET: BUET)]*

   Bubble Sort, Quick Sort, Merge Sort, Selection Sort, Insertion sort

48. **Which is the fastest sorting algorithm among Bubble, Selection, Quick and Insertion Sort?** *[BKKB Assistant Programmer 21.08.2026]*

49. **For an ascending order array, which algorithm to use? (Insertion Sort, Selection Sort, Bubble Sort)** *[BCIC Assistant Programmer 14.02.2025 (ET: BUET)]*

50. **2(b) Write a bubble sort algorithm to sort a given list in ascending order. 5** *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

51. **Write Merge short function.** *[Combined 3 Bank AE (IT)/ AHME/ SO 24.12.2021 (ET: ANZA)]*

52. **1.(c) বাবল সর্ট, ইনসারশন সর্ট, মার্জ সর্ট, কুইক সর্টের Worst Case Complexity লিখুন।** *[EGCB Sub-Assistant Engineer (ICT) 2022 (ET: BUET)]*

53. **4(c) For the following values, show step-by-step operations of the quick sort Algorithm. [45, 15, 60, 30, 75, 20]** *[47th BCS Computer Science (971) (ET: BPSC)]*

## Graph Algorithms (Shortest Path & Minimum Spanning Tree) (22)

1. **Which algorithm is used to find the shortest path from a single source vertex to all other vertices in a weighted graph? Which algorithm is used to find the shortest path in a graph containing negative edge weights?** *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)]*

2. **A pathfinding robot is searching for shortest path. Which algorithm you will select? Why? Write the steps how your chosen algorithm works.** *[DPDC Assistant Manager (ICT) 27.06.2025 CMPCT 1365 (ET: BUET)]*

3. **(a) Apply the Kruskal's algorithm for the following graph to find out the cost of the minimum spanning Tree (MST).** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1356 (ET: N/A)]*

4. **Find the shortest path from following graph starts from:** *[BPDB Assistant Engineer (CSE) 10.05.2024 CMPCT 394 (ET: BUET)]*

5. **Shortest path বের করা : Dijkstra's Algorithm** *[BTCL - Junior Assistant Manager ( Technical) 05.04.2024 CMPCT 383 (ET: BUET)]*

6. **How to find single source shortest path from negative weighted cycle. Justify and how you find it is negative weighted graph.** *[Petrobangla Assistant Manager (IT) 16.09.2022 CMPCT 713 (ET: BUET)]*

7. **Find the minimum spanning tree:** *[DESCO Assistant Engineer (CSE) 10.09.2022 CMPCT 700 (ET: BUET)]*

8. **Find the Minimum Spanning Tree of the following graph using Kruskal's algorithm.** *[RAKUB Programmer (PO) 12.10.2021 CMPCT 847-849 (ET: N/A)]*

9. **Shortest path algorithm (Djikstra's algorithm)** *[BPDB Assistant Engineer (CSE) 2021 CMPCT 817 (ET: BUET)]*

10. **Find out minimum spanning tree from a given graph using krushkal algorithm.** *[Sonali Bank Ltd. Officer IT 2021 CMPCT 908 (ET: N/A)]*

11. **Consider the following graph: Now find the minimum spanning tree using Kruskal's algorithm.** *[BAUST Assistant Programmer 2021 CMPCT 920 (ET: N/A)]*

12. **Several substations of SGFL Company exist in different places of the city. You have to travel from one substation to another. Write an algorithm to travel using the shortest path between two substations for SGFL Company.** *[SGFL Assistant General Engineer 2021 CMPCT 935-936 (ET: BUET)]*

13. **Shortest Path Algorithm.** *[Janata Bank Assistant System Administrator 2021 CMPCT 940 (ET: N/A)]*

14. **How to Determine the weighted graph has negative cycle?** *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1006-1007 (ET: DU)]*

15. **নিচের Graph থেকে যে কোন একটি algorithm ব্যবহার করে sortest path বের করার পদ্ধতি ব্যাখ্যা কর।** *[Sundharban Gas Assistant Programmer 2020 CMPCT 1048 (ET: N/A)]*

16. **S1, S2, S3, S4, S5 are five nodes and a value on lines denotes the cost to transmit power. (i) Draw a graph to find the shortest path to transmit power. (ii) Calculates the average cost.** *[NESCO Assistant Manager (MIS & ICT) 2018 CMPCT 1177 (ET: N/A)]*

17. **1(b)How can a graph be represented? Explain Prim's algorithm with an example. 4+4 = 8** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

18. **Is bellman ford a greedy algorithm ? Can all pair shortest paths (with negative cycles) be done in O(V<sup>3</sup>)?** *[Sonali & Janata Bank Ltd. Assistant Database Administrator 2022 (ET: CTI)]*

19. **3(c) Write an algorithm to find out the second best minimum spanning tree (MST) from a graph.** *[47th BCS Computer Science (971) (ET: BPSC)]*

20. **6(c) Find the minimum spanning tree of the following graph using Prim's algorithm:** *[46th BCS Computer Science (971) (ET: BPSC)]*

      ![Weighted undirected graph with nine vertices a to i and the edges a-b 4, a-h 8, b-c 8, c-d 7, d-e 9, d-f 14, e-f 10, f-g 2, g-h 1, h-i 5 and i-g 6](images/algorithm-46bcs-prim-mst-graph.webp)

21. **2. (c) What is a balanced binary tree? How do Dijkstra's algorithms work for the shortest path finding problem? (3+5 marks)** *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

22. **4.(a) Find the shortest path from a to z from the given figure.** *[BTCL - Junior Assistant Manager ( Technical) 05.04.2024 (ET: BUET)]*

   ![Weighted graph with vertices a, b, c, d, e and z and edge weights ab 4, ac 2, bc 1, bd 5, cd 8, ce 10, de 2, dz 6 and ez 3](images/algorithm-shortest-path-a-to-z-graph.png)

## Searching Algorithms (19)

1. An array contains one million sorted integers. Which searching algorithm would you choose to find a given element? Justify your answer. [SO IT 25-07-2026]

2. **What is the complexity of Binary algorithm?** *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

3. **Write down the Pseudo Code for recursive binary search algorithm. Use the following function definition: binarySearch(array, target, low, high).** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 CMPCT 1338 (ET: N/A)]*

4. **6.14 An array contains one million sorted integers. Which searching algorithm would you choose to find a given element? Justify your answer.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

5. **Explain Algorithm of Binary search.** *[BEPZA Programmer 03.11.2023 CMPCT 562 (ET: N/A)]*

6. **Binary search using recursive function.** *[Teletalk Assistant Manager (IT) 2023 CMPCT 466 (ET: N/A)]*

7. **(খ) Linear Search এবং Binary Search এর মধ্যে পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 605 (ET: N/A)]*

8. **Write a C/C++ program for binary search.** *[Petrobangla Assistant Manager (IT) 16.09.2022 CMPCT 712 (ET: BUET)]*

9. **(ক) Linear Search অ্যালগরিদম কী? এই অ্যালগরিদম এর best case এবং wrose case complexity বর্ণনা করুন।** *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 772 (ET: N/A)]*

10. **(a) Write a program in C/C++/Java to perform binary search on a list of integer members.** *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 791 (ET: N/A)]*

11. **যে কোন একটা array নাও, সেই array থেকে একটি সংখ্যার binary search করার step গুলো লিখ এবং এর time complexity কত হবে তা বের কর।** *[DPDC ( Technical part) Junior Assistant Manager (ICT) 2020 CMPCT 973-974 (ET: BUET)]*

12. **(খ) Binary Search কিভাবে করা হয়? উদাহরণসহ দেখান।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1087 (ET: N/A)]*

13. **(ক) Liner search কী? উহার সুবিধা ও অসুবিধা গুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1088-1089 (ET: N/A)]*

14. **What is algorithm? Write down the algorithm to find out the second highest element in an n-element array.** *[ICT Ministry Assistant Programmer 2017 CMPCT 1236 (ET: N/A)]*

15. **Describe step-by-step how Binary Search locates a target value in a sorted array. Why does it fail if the array is unsorted?** *[Combined Bank Assistant Programmer 17.01.2026]*

16. **Linear Search (Searching Algorithm) which is used to find whether a given number is present in an array and if it is present then at what location is occurs (Using any programming language). Or, Write Linear Search implementation program.** *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

17. **Write pseudo code of Binary Search algorithm. 5** *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

18. **2(a) Write an algorithm for finding the k-th smallest element in an array of n elements. Analyze the complexity of your algorithm. 4+4 = 8** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

19. **What is a Linked List? What is searching? Explain Binary Search.** *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*

## Graph Traversal Algorithms (BFS & DFS) (18)

1. **Why DFS better than BFS, Explain?** *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)]*

2. **Write an Algorithm to detect a cycle in a directed graph.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 CMPCT 1336 (ET: N/A)]*

3. **What are the BFS and DFS value for the Binary tree from the following figure?** *[BIWTA Assistant Engineer (CSE) 24.02.2023 CMPCT 459 (ET: BUET)]*

4. **What are BFS and DFS for Binary Tree?** *[BAPEX Assistant General Manager (ICT) 20.01.2023 CMPCT 464 (ET: BUET)]*

5. **(খ) BFS ও DFS এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 604 (ET: N/A)]*

6. **অথবা, (ক) BFS অ্যালগরিদম উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 622 (ET: N/A)]*

7. **(খ) Node A থেকে শুরু করে নিম্নোক্ত গ্রাফটির DFS Traversal লিখুন।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 622 (ET: N/A)]*

8. **(b) What are the main limitation of Depth First Search (DFS)? Is there any way to solve these issues?** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 687 (ET: N/A)]*

9. **Difference between depth first and breadth first search.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 682 (ET: N/A)], [Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

10. **DFS complexity (Approximate)** *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 CMPCT 718 (ET: N/A)]*

11. **(c) Between Depths first search (DFS) and Breath first search (BFS). Which one is faster? Which one requires more memory?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 887 (ET: N/A)]*

12. **Draw BFS and DFS tree starting node A-** *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 CMPCT 878 (ET: BUET)]*

13. **True false (DFS/ Directed graph related) [হুবহু প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[RAKUB Maintenance Engineer (PO) 05.10.2021 CMPCT 858 (ET: N/A)]*

14. **Follow alphabetical ordering while considering the order of nodes traversed. (Find BFS and DFS)** *[Titas Gas Assistant Engineer (CSE) 2021 CMPCT 823 (ET: BUET)]*

15. **Topological sorting for Directed Acyclic Graph (DAG) is a linear ordering of vertices such that for every directed edge u v, vertex u comes before v in the ordering. Topological Sorting for a graph is not possible if the graph is not a DAG. Now write a C/C++ Program with the following Input and Output. Input: 5 2, 5 0, 4 0, 4 1, 2 3, 3 1 Output: 5 4 2 3 1 0** *[6 Banks & Financial Institutions Assistant Programmer 2021 CMPCT 831-833 (ET: N/A)]*

16. **Find the time and space complexity of BFS which has branch 4 branch and the target at level 5? If cpu can explore 10000 nodes per second find the time required and if the memory 1KB find the required memory.** *[NRCC Assistant Programmer 2021 CMPCT 931 (ET: N/A)]*

17. **Run the BFS algorithm from vertex 1 and draw the BFS tree.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1033-1034 (ET: BUET)]*

18. **Compare BFS & DFS with examples** *[Combined Bank Assistant Programmer 22.05.2026]*

## Algorithm Analysis & Asymptotic Complexity (18)

1. **What is a parameterized algorithm, and how does it improve code reusability and efficiency?** *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)]*

2. **Analyze the time and space complexity of the following code:** *[46th BCS Computer Science (971) (ET: BPSC)]*
```python
for i in N:
    for j in M:

```
*[DPDC Junior Assistant Manager (JAM) 27.06.2025 CMPCT 1440 (ET: BUET)]*

3. **What is complexity of Algorithm? Categorize complexity of Algorihm.** *[BKSP Assistant Programmer 13.07.2024 CMPCT 1458 (ET: N/A)]*

4. **(ক) Algorithm-এর Computational Complexity এর সংজ্ঞা লিখুন।** *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

5. **Including Time and Space complexity....** *[RAKUB Assistant Network System Engineer 03.11.2023 CMPCT 553 (ET: BIBM)]*

6. **What is complexity? Find the Complexity from code and explain.** *[NPCBL Executive Trainee (Software) 26.05.2023 CMPCT 501 (ET: IBA)]*

7. **What is Big O and Big Omega?** *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 CMPCT 498 (ET: N/A)]*

8. **(খ) অ্যালগরিদমের complexity বলতে কী বোঝায়? কয়েকটি Sorting algorithm এর complexity উল্লেখ করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 606 (ET: N/A)]*

9. **Recurrence equation of binary search and solve it.** *[Petrobangla Assistant Manager (IT) 16.09.2022 CMPCT 714 (ET: BUET)]*

10. **Find out Best case, Worst case complexity of Binary search, Quick sort, Depth First Search.** *[RPGCL Assistant Manager (ICT) 2022 CMPCT 653 (ET: BUET)]*

11. **Data structure: Complexity O(N^2). [Full question collect সম্ভব হয় নি]** *[RAKUB Programmer (PO) 12.10.2021 CMPCT 853 (ET: N/A)]*

12. **Solve the recurrence relation: T(n) = 3T(n-1) + 2, T(1) = 1.** *[BPSC Assistant Programmer (Ministry of Health) 2021 CMPCT 915 (ET: N/A)]*

13. **There are no well-defined standards for writing algorithms. Efficiency of an algorithm depends on several factors. Similarly, complexity of an algorithm also depends of several factors. Describe the algorithm complexity factors.** *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 983-984 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)], [Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

14. **Write an algorithm which complexity is O(logn).** *[DESCO Sub-Assistant Engineer (CSE) 2019 CMPCT 1122 (ET: BUET)]*

15. **Find time and space complexity like below pseudo code.** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 1266 (ET: N/A)]*
```c
for(i=0; i<n;i++)
for(j=0; j<n;j++)
for(k=0; k<n;k++)
count++;
```

16. **Determine the time complexity of a given function (nested loop).** *[Combined Bank Senior Officer (IT) 31.01.2022]*

   ```
   Slow_solution(n){
   result = 0;
   for i in to (n){
   for j in to (i+ 1){
   result +=1;)
   return result;}
   ```

17. **Short higher to lower time complexity n^100 vs 2^n vs logn vs n!** *[EGCB Assistant Engineer (ICT) 2022 (ET: BUET)]*

18. **7 (a) What do you mean by complexity of an algorithm? Briefly explain. 5 marks** *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## Dynamic Programming & Greedy Algorithms (9)

1. **State the Principle of Optimality in Dynamic Programming. How does it distinguish Dynamic Programming from Greedy Algorithms?** *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1420 (ET: E-Zone)]*

2. **(খ) Greedy Method ও Dynamic Algorithm এর মধ্যে পার্থক্য লিখুন।** *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 411 (ET: N/A)]*

3. **(a) How does dynamic programming relate with divide and conquer approach?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 484 (ET: N/A)]*

4. **(b) Does greedy algorithm always achieve optimal solution? If not, when does greedy approach achieve optimal solution?** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 485 (ET: N/A)]*

5. **Write down the difference between Divide and Conquer and Dynamic Programming.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 CMPCT 505 (ET: N/A)]*

6. **Write the name of Algorithm: (a) Matrix multiplication (b) Knapsack is _____** *[NWPGCL Assistant Engineer (IT) 03.12.2021 CMPCT 879-880 (ET: BUET)]*

7. **Both the algorithm the Divide and Conquer and Dynamic Programming solve a problem by breaking it into smaller problem instances and by solving them. What are the difference between there two techniques?** *[BCC Assistant Programmer 12.02.2021 CMPCT 813 (ET: BUET)]*

8. **Greedy algorithm উদাহরণসহ ব্যাখ্যা করুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1080 (ET: N/A)]*

9. **(খ) Greedy Algorithm কাকে বলে? দুটি এমন সমস্যা বর্ণনা করুন যা Greedy Algorithm দিয়ে সমাধান করা যায়।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1088 (ET: N/A)]*

## Graph Theory & Isomorphism (7)

1. **Determine whether the following pair of graphs are isomorphic, and justify your answer in one sentence.** *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1419 (ET: E-Zone)]*

2. **(b) Define the following terms- (i) Chromatic number (ii) Bipartite Graph (iii) Clique** *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 488 (ET: N/A)]*

3. **(খ) দেখান যে, n সংখ্যক vertex এর একটি tree এর ঠিক n-1 সংখ্যক edge আছে।** *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 623 (ET: N/A)]*

4. **(b) Define Eulerian path. What are the necessary and sufficient conditions for the Eulerian path? Expalin.** *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 690 (ET: N/A)]*

5. **(c) What is a strongly connected graph?** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 895 (ET: N/A)]*

6. **True False with explanation about Graph related (Two).** *[Sonali Bank Ltd. Officer IT 2021 CMPCT 910 (ET: N/A)]*

7. **State whether the following are True or False:** *[6 Banks & Financial Institutions Assistant Programmer 2021 (ET: N/A)]*
   a) Back edge in DAG
   b) Extra edge in DAG
   c) Strongly connected component
   d) Unique path on different weight on graph

## Dynamic Programming (7)

1. A communication link is established from Cox’s Bazar to Kuakata through a sequence of stations M_1, M_2, M_3, \dots, M_n. Each location can have at most one repeater, and the distance between consecutive locations is given by P_i > 0. For reliable communication, two selected repeater stations must be at least K kilometers apart. Using Dynamic Programming, determine the maximum number of repeaters that can be installed while maintaining the required minimum distance between any two selected stations. [BSCCPL AME 21-08-2026 (BUET)]

2. **The maximum subarray is the task of finding a contiguous subarray with the largest sum within a given one dimentional array of numbers. Suppose the array is: A: [-2, 1, -3, -1, 2, 1, -5, 4]** *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 448 (ET: BUET)]*

3. **What is Dynamic programming? Explain with example.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 CMPCT 474 (ET: N/A)]*

4. **Write down the Algorithm for determining Fibonacci number through dynamic programming.** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 665 (ET: N/A)]*

5. **What will be the time and space complexity of the above algorithm?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 665 (ET: N/A)]*

6. **6(b) What are the required properties to apply dynamic programming? Consider you are given 9 a set of coins of different denominations and an amount in integer. Write an algorithm using dynamic programming that calculates how many coins can make the given amount? If you can not make the amount, the algorithm outputs -1. 9** *[46th BCS Computer Science (971) (ET: BPSC)]*

      for example -
      Coins = {1, 2, 5}
      Amount = 11
      Output = 3,
      explanation: Coin 5+ 5 + 1 can make 11.

7. **8. (a) Explain the properties of dynamic programming. (4 marks)** *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

## Greedy Algorithms (Fractional Knapsack) (6)

1. (a) Vector এবং Raster graphics এর মধ্যে প্রধান পার্থক্য গুলি লেখ।
   (b)

| Item | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Value | 18 | 2.5 | 12 | 14 | 20 |
| Weight | 4 | 3 | 1 | 2 | 5 |

**অনুসারে প্রাপ্ত fractional knapsack সমস্যা সমাধান একটি চিত্রানুপাতে উত্তর লেখ।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

2. **(খ) নিচের সারণীটি বিবেচনা করুন:** *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

| Item | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Value | 20 | 15 | 12 | 14 | 20 |
| Weight | 4 | 3 | 2 | 2 | 5 |

একজন ব্যক্তি fractional knapsack ব্যবহার করে একটি থলি পূর্ণ করতে চান।
i) থলির সর্বোচ্চ ধারণক্ষমতা 25 হলে, এতে সবচেয়ে বেশি মোট কত ওজনের বস্তু (item) রাখা যাবে?
ii) বস্তুগুলো থলিতে রাখার ক্রম কী হবে?

3. **BPDB can provide service one customer at a time. BPDB want to provide service multiple customers at same time. If n number of customer at a time requesting for service with the time slot [start, end]. If two customers requesting for the same time slot then only one customer can receive the service. Write an algorithm such that BPDB can provide service maximum number of customer at a time.** *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 453 (ET: BUET)]*

4. **You are given a set of activities with their starting time s[] and finishing time f[].** *[RAKUB Programmer (PO) 12.10.2021 CMPCT 852 (ET: N/A)]*

5. **What is the difference between the cost increased in the greedy algorithm and the optimal cost? Show your calculation. [Full question collect সম্ভব হয় নি]** *[RAKUB Programmer (PO) 12.10.2021 CMPCT 853 (ET: N/A)]*

6. **Given n jobs starting time n[] and duration d[], print maximum number of jobs that don't overlap between each other.** *[6 Banks & Financial Institutions Assistant Programmer 2021 CMPCT 834 (ET: N/A)]*

## Searching & Graph Algorithms (6)

### Number Theory Programs (Prime Numbers) (2)

1. **Write a C/C++/ Java Program to Print the prime number from 1 to n^\{th\}** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 351 (ET: ANZA)]*, *[NSDA Assistant Programmer 10.03.2024 BTBX 378-379 (ET: NSDA)]*

2. **Write a program that check a number is prime number.** *[ICB Asset Management Company Ltd. Assistant Programmer 01.01.2024 BTBX 320-321 (ET: FBS, DU)]*

### Graph Algorithms (MST) (1)

1. **(a) Apply the Krushkal's algorithm for the following graph to find out the cost of the Minimum Spanning Tree (MST).** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 67 (ET: BPSC)]*

### Searching Algorithms (1)

1. **You are given a sorted array of integers. Write an algorithm using Binary Search to search for a given key element in the array. If the element is found, return its index; otherwise, return -1.** *[ICB Asset Management Company Ltd. Assistant Programmer 01.01.2024 BTBX 319 (ET: FBS, DU)]*

### General Knowledge (1)

1. **BIMSTEC কী? এর সদস্য রাষ্ট্রসমূহের নাম লিখ।** *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 331 (ET: BPSC)]*

### Binary Search Tree Construction (1)

1. **Construct a Binary Search tree using the following set of data: 45, 9, 5, 19, 23, 19, 46, 2, 12, 10.** *[BR-Powergen Assistant Engineer 29.03.2024 BTBX 384 (ET: BUET)]*

## Graph Representation (Adjacency Matrix vs List) (4)

1. **Problem solved more efficiently in adjacency list representation then adjacency matrix representation and problem solved more effective in adjacency matrix adjacency list.** *[Combined Bank Assistant Programmer 09.06.2023 CMPCT 495 (ET: N/A)]*

2. **Given an adjacency list representation for a complete binary tree on 7 vertices. Given an equivalent adjacency matrix representation. Assume that vertices are numbered from 1 to 7 as in a binary heap.** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 437 (ET: BIBM)]*

3. **(b) How a graph can be represented? Explain with example.** *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1125-1127 (ET: N/A)], [NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

4. **নিম্নে উল্লেখিত Graph- এর Adjacency Metrix এবং Adjacency List বের করুন।** *[NPCBL Junior Technical Engineer 2019 CMPCT 1148-1149 (ET: BUET)]*

## Divide and Conquer & Matrix Multiplication (3)

1. **You have given two 16 \times 16 metrics but your processor support 8 \times 8 matrices how can you multiply write algorithm?** *[BGDCL Assistant Manager (CSE) 15.03.2024 CMPCT 378 (ET: BUET)]*

2. **(খ) Divide and Conquer technique কী? একটি সমস্যা বর্ণনা করুন যা Divide and Conquer Technique এ সমাধান করা যায়।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1089 (ET: N/A)]*

3. **Write an algorithm for matrix multiplication.** *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1151 (ET: KUET)]*

## Heap & Priority Queue (2)

1. **Construction of Min Heap: Given Value 12, 29, 33, 56, 66, 99, 100, and 344** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT 1321 (ET: DU)]*

2. **Describe, and estimate the costs of, a procedure to insert a new item into an existing binary max-heap.** *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 CMPCT 427 (ET: BIBM)]*

## Huffman Coding & Data Compression (2)

1. **Huffman encoding draw huffman tree. Given word “CONNECTION”.** *[NPCBL Executive Trainee (IT) 2022 CMPCT 645 (ET: BUET)]*

2. **4(a) For the frequencies given below, construct a Huffman Tree and compute Average Code Length. {A:5, B:9, C:12, D:13, E:16, F:45}** *[47th BCS Computer Science (971) (ET: BPSC)]*

## NP-Completeness & Complexity Reduction (1)

1. **A reduces to B Polynomial time. Which is better and why?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 CMPCT 418 (ET: BUET)]*
