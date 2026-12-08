<!-- TOC START -->
**Table of Contents** — 9 subtopics · 310 questions

- [Sorting Algorithms (78)](#sorting-algorithms-78)
  - [Sorting Algorithms (77)](#sorting-algorithms-77)
    - [Previous Year Questions (22)](#previous-year-questions-22)
    - [Practice Questions (55)](#practice-questions-55)
  - [Off-topic / Misplaced (Data Compression) (1)](#off-topic--misplaced-data-compression-1)
    - [Previous Year Questions (1)](#previous-year-questions-1)
- [Graph Algorithms (62)](#graph-algorithms-62)
  - [Previous Year Questions (17)](#previous-year-questions-17)
  - [Practice Questions (45)](#practice-questions-45)
- [Complexity & Analysis (43)](#complexity--analysis-43)
  - [Previous Year Questions (5)](#previous-year-questions-5)
  - [Practice Questions (38)](#practice-questions-38)
- [Dynamic Programming & Greedy (43)](#dynamic-programming--greedy-43)
  - [Previous Year Questions (7)](#previous-year-questions-7)
  - [Practice Questions (36)](#practice-questions-36)
- [Algorithm Design Paradigms (37)](#algorithm-design-paradigms-37)
  - [Algorithm Design Paradigms (26)](#algorithm-design-paradigms-26)
    - [Previous Year Questions (5)](#previous-year-questions-5-1)
    - [Practice Questions (21)](#practice-questions-21)
  - [Algorithm Fundamentals & Definition (11)](#algorithm-fundamentals--definition-11)
    - [Previous Year Questions (4)](#previous-year-questions-4)
    - [Practice Questions (7)](#practice-questions-7)
- [Searching Algorithms (34)](#searching-algorithms-34)
  - [Previous Year Questions (21)](#previous-year-questions-21)
  - [Practice Questions (13)](#practice-questions-13)
- [NP-Completeness & Computability (6)](#np-completeness--computability-6)
  - [Previous Year Questions (1)](#previous-year-questions-1-1)
  - [Practice Questions (5)](#practice-questions-5)
- [String Matching & Computational Geometry (4)](#string-matching--computational-geometry-4)
  - [Practice Questions (4)](#practice-questions-4)
- [Parallel Algorithms & Speedup (3)](#parallel-algorithms--speedup-3)
  - [Practice Questions (3)](#practice-questions-3)

<!-- TOC END -->

---

## Sorting Algorithms (78)

### Sorting Algorithms (77)

#### Previous Year Questions (22)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are its average-case and worst-case time complexities?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154], [nipu bhai mcq clouditorg exam]*  
   (a) O(n log n), O(n)  
   (b) O(n log n), O(n²)  
   (c) O(n log n), O(n³)  
   (d) O(nlogn), O(2n)

   answer: b — O(n log n), O(n²)
   explanation: Random pivots give O(n log n) on average, but the worst case is still O(n^2).

2. **Which of the following correctly describes the Bubble Sort algorithm?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154], [nipu bhai mcq clouditorg exam]*  
   (a) It repeatedly selects the smallest element and swaps it with the first unsorted element.  
   (b) It divides the list into halves recursively and merges sorted halves  
   (c) It repeatedly compares adjacent elements and swaps them if out of order.  
   (d) It inserts each element into its correct position in the sorted part of the array.

   answer: c — It repeatedly compares adjacent elements and swaps them if out of order.
   explanation: Bubble sort repeatedly compares adjacent elements and swaps them if they are out of order.

3. **How many swaps are required in bubble sort when N elements are sorted in reverse order?** *[Senior Officer (IT) 2025 (2022 based) nipu bhai mcq 154]*  
   (a) N(N-1)/2  
   (b) N²/2  
   (c) N(N-1)  
   (d) N

   answer: a — N(N-1)/2

4. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?** *[Combined Bank Officer (IT) 04.10.2024 compact it 15 (ET: BIBM)], [Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 123], [nipu bhai mcq clouditorg exam]*  
   (a) Insertion sort  
   (b) Quick sort  
   (c) Heap sort  
   (d) Merge sort

   answer: d — Merge sort  
   explanation: Linked List সর্ট করার জন্য Merge sort সবচেয়ে কার্যকর কারণ এটি random access (নির্দিষ্ট index-এ সরাসরি যাওয়া) ছাড়াই শুধু pointer পরিবর্তন করে কাজ করে — Linked list-এ pointer manipulation O(1) তাই merge step খুব efficient। এর Time Complexity সব ক্ষেত্রে O(n log n) এবং Linked list-এ এটি O(1) extra space-এ কাজ করে (array-র মতো auxiliary array দরকার হয় না, কারণ nodes পুনর্বিন্যাস করলেই হয়)। Quick sort ও Heap sort-এ random access দরকার পড়ে — Quick sort-এ pivot selection এবং partition, Heap sort-এ heap-ification-এ index-based access দরকার হয় — যা Linked list-এ O(n) সময় নেয়, তাই এরা Linked list-এ কম দক্ষ।

5. **What is the complexity of Merge sort?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) O(n² log n)  
   (b) O(n log n)  
   (c) O(n²)  
   (d) O(n)

   answer: b — O(n log n)  
   explanation: Merge sort-এর Time Complexity সব ক্ষেত্রে (Best, Average ও Worst case) সমানভাবে O(n log n) — এটাই এর বিশেষত্ব। কারণ: প্রতিটি recursion level-এ n টি element merge করতে O(n) সময় লাগে, আর array-টি সম্পূর্ণ বিভক্ত হতে log n টি level তৈরি হয়; তাই মোট = O(n) × O(log n) = O(n log n)। Space Complexity হলো O(n) কারণ merge step-এ একটি auxiliary array লাগে। এটি Stable sort এবং Linked list-এর জন্য আদর্শ। Quick sort average-এ O(n log n) কিন্তু worst-case-এ O(n²) — Merge sort-এর সুবিধা হলো এটি সবসময় O(n log n) নিশ্চিত করে।

6. **Which of the following sorting algorithms is a divide and conquer algorithm?** *[NPCBL Executive Trainee (Software) 2023 compact it 41 (ET: N/A)]*  
   a) merge sort  
   b) Bubble sort  
   c) Insertion sort  
   d) Counting sort

   answer: a — merge sort  
   explanation: Merge sort হলো একটি Divide and Conquer (ভাগ করো এবং জয় করো) অ্যালগরিদমের ক্লাসিক উদাহরণ — এটি তিনটি ধাপে কাজ করে: (১) Divide: array-কে মাঝামাঝি ভেঙে দুই ভাগ করা, (২) Conquer: প্রতিটি অর্ধেক পুনরাবৃত্তিমূলকভাবে (recursively) সর্ট করা, (৩) Combine/Merge: দুটি সর্ট করা অর্ধেক একত্রিত করে সম্পূর্ণ সর্ট করা array তৈরি করা। Bubble sort ও Insertion sort হলো comparison-based iterative algorithms (কোনো divide নেই), আর Counting sort একটি non-comparison integer sorting algorithm। মনে রাখার টিপস: Divide and Conquer ব্যবহার করে Merge sort, Quick sort, Binary search।

7. **Which of the following sort algorithms has execution time that is least dependent on initial ordering of the input?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Merge Sort  
   (b) Insertion Sort  
   (c) Selection Sort  
   (d) Quick Sort

   answer: c — Selection Sort  
   explanation: Selection sort-এর execution time ইনপুটের initial ordering-এর উপর সবচেয়ে কম নির্ভরশীল, কারণ এটি সর্বদা একই পদ্ধতিতে কাজ করে — প্রতিটি pass-এ unsorted অংশের সম্পূর্ণ array scan করে সবচেয়ে ছোট element খোঁজে এবং সঠিক জায়গায় রাখে। ইনপুট sorted হোক বা না হোক, এটি সবসময় n(n-1)/2 টি comparison করে, তাই Best, Average ও Worst case সবই O(n²)। Insertion sort-এর Best case O(n) (already sorted), Bubble sort-ও O(n) best case, আর Quick sort worst case O(n²) হয় যখন সবচেয়ে ছোট বা বড় element pivot হয় — তাই এরা সবাই initial ordering-এ প্রভাবিত হয়।

8. **If we have a very small amount of additional memory, but a large number of items to sort, which of the following sorting algorithm should we use?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*  
   (ক) Merge sort  
   (খ) Heap sort  
   (গ) Bubble sort  
   (ঘ) Bogo sort

   answer: খ — Heap sort  
   explanation: Heap sort হলো আদর্শ in-place sorting algorithm যা O(1) extra space-এ কাজ করে — এটি মূল array-র মধ্যেই Max-Heap বা Min-Heap তৈরি করে এবং একে একে বড় element সরিয়ে sort করে, কোনো বাড়তি array দরকার হয় না। একই সাথে এর Time Complexity সব ক্ষেত্রে O(n log n) যা বড় dataset-এর জন্য দক্ষ। Merge sort-এ O(n) extra space লাগে (আলাদা auxiliary array), Bubble sort O(n²) হওয়ায় large data-র জন্য অদক্ষ, আর Bogo sort random shuffle করে তাই এটি প্র্যাক্টিক্যাল নয়। তাই "কম memory + বড় data" = Heap sort।

9. **Which is correct characteristic of Selection Sort?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Time complexity O(n)  
   b) Not Comparison-based sorting algorithm  
   c) Time complexity O(n²)  
   d) It is not in place sort

   answer: c — Time complexity O(n²)  
   explanation: Selection sort-এর Time Complexity হলো O(n²) সব ক্ষেত্রে (Best, Average ও Worst case), কারণ n টি element sort করতে এটি n-1 pass নেয় এবং প্রতিটি pass-এ unsorted অংশের সব elements স্ক্যান করে minimum খোঁজে। মোট comparison সংখ্যা = (n-1) + (n-2) + ... + 1 = n(n-1)/2 = O(n²)। এটি একটি comparison-based (দুটি element তুলনা করে কাজ করে), in-place (extra memory O(1)) এবং unstable (সমান element-এর relative order পরিবর্তন হতে পারে) sorting algorithm। Selection sort-এর বিশেষত্ব হলো swap সংখ্যা মাত্র O(n) — প্রতিটি pass-এ সর্বোচ্চ ১টি swap।

10. **Which is correct for Merge sort–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Time complexity, O(n²)  
   b) Time complexity, O (n log n)  
   c) Time complexity, O (log n)  
   d) Not stable sort

   answer: b — Time complexity, O (n log n)  
   explanation: Merge sort-এর Time Complexity সব ক্ষেত্রে O(n log n) এবং এটি একটি Stable sort অ্যালগরিদম — stable মানে হলো সমান মানের দুটি element sort-এর পরেও তাদের original relative order বজায় রাখে (যেমন: যদি দুটি '5' থাকে, sort-এর পরে যেটি আগে ছিল সেটি আগেই থাকবে)। এটি Divide and Conquer paradigm ব্যবহার করে। Merge sort-এর সুবিধা: guaranteed O(n log n), stable, Linked list-এর জন্য সেরা, large external data sort-এর জন্য আদর্শ। অসুবিধা: O(n) extra space দরকার। মনে রাখুন: "Merge sort = stable + O(n log n) সবসময়"।

11. **Which of the following is not an in-place algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Insertion sort  
   b. Selection sort  
   c. Merge sort  
   d. Heap sort

   answer: c — Merge sort  
   explanation: In-place algorithm হলো যে algorithm sort করার সময় ইনপুট array ছাড়া কোনো উল্লেখযোগ্য extra memory ব্যবহার করে না (সাধারণত O(1) বা O(log n) extra space)। Insertion sort, Selection sort ও Heap sort — সবাই in-place কারণ এরা মূল array-র মধ্যেই swap ও re-arrangement করে। কিন্তু Merge sort-এ দুটি অর্ধেক merge করার সময় একটি temporary auxiliary array দরকার হয়, যা O(n) extra space নেয় — তাই এটি in-place নয়। এই কারণেই memory-constrained system-এ Merge sort-এর চেয়ে Heap sort পছন্দ করা হয়।

12. **An inversion in an array A[] is a pair (A[i], A[j]) such that A[i]>A[j] and i<j. An array will have maximum number of inversions if it is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Sorted in increasing order  
   b. Sorted in decreasing order  
   c. Sorted in alternate fashion  
   d. Both A and B

   answer: b — Sorted in decreasing order  
   explanation: Inversion হলো এমন একটি pair (i, j) যেখানে i < j কিন্তু A[i] > A[j], অর্থাৎ বড় সংখ্যাটি ছোটটির আগে আছে — এটি একটি "disorder" পরিমাপ করে। যখন array সম্পূর্ণ decreasing order-এ থাকে (যেমন: [5, 4, 3, 2, 1]), তখন প্রতিটি element তার পরের সব elements-এর চেয়ে বড়, তাই প্রতিটি pair-ই একটি inversion হয়। মোট inversion সংখ্যা = n(n-1)/2 যা maximum সম্ভব। Increasing order-এ inversion = 0 (already sorted)। Inversion গণনা একটি গুরুত্বপূর্ণ concept কারণ Bubble sort-এ swap সংখ্যা = inversion সংখ্যা, এবং Merge sort দিয়ে O(n log n)-এ inversion count করা যায়।

13. **Given a sequence, S= {1, 2, 3, 8, 15, 10}; which of the following algorithms will be the fastest to sort this sequence in ascending order?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*  
    a) Bubble sort  
    b) Merge sort  
    c) Quick sort  
    d) Heap sort

    answer: a — Bubble sort  
    explanation: দেওয়া sequence {1, 2, 3, 8, 15, 10} প্রায় sorted — শুধু শেষের দিকে ছোট ব্যতিক্রম (15 এবং 10 জায়গামতো নেই)। এই almost-sorted ছোট ডেটার জন্য Bubble sort সবচেয়ে দ্রুত কারণ: (১) ডেটা ছোট তাই n² complexity কোনো সমস্যা নয়, (২) Bubble sort-এর optimized version একটি pass-এ কোনো swap না হলে বন্ধ হয়ে যায় — এখানে মাত্র ১-২ pass-এই সম্পন্ন হবে, (৩) Merge sort ও Quick sort-এ recursion overhead আছে। বড় এবং unsorted ডেটায় Merge sort/Quick sort দ্রুততর, কিন্তু ছোট ও প্রায়-সর্টিত ডেটায় Insertion sort বা Bubble sort বাস্তবে দ্রুততর।

14. **কোন Algorithm টি দ্রুত sorting করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 124], [BPSC Assistant Programmer 2020 nipu bhai mcq 155]*  
    A) Bubble sort  
    B) Selection sort  
    C) Quick sort  
    D) Insertion sort

    answer: C — Quick sort  
    explanation: দেওয়া অপশনগুলোর মধ্যে Quick sort সাধারণত সবচেয়ে দ্রুত কারণ এর Average case Time Complexity O(n log n) এবং এর in-place nature ও excellent cache locality বাস্তব পারফরম্যান্সে বড় ভূমিকা রাখে — একই O(n log n)-এর Merge sort-এর চেয়েও Quick sort real-world-এ প্রায়শই দ্রুত কারণ cache miss কম হয়। Bubble sort, Selection sort ও Insertion sort — তিনটিই O(n²) average case, তাই বড় ডেটায় অনেক ধীর। Quick sort-এর worst case O(n²) হয় যখন pivot সবসময় সবচেয়ে ছোট বা বড় element হয়, কিন্তু random pivot বা median-of-three দিয়ে এটি এড়ানো যায়।

15. **Which of the following is not a stable sorting algorithm in its typical implementation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
    A) Selection Sort  
    B) Quick Sort  
    C) Merge sort  
    D) Insertion Sort

    answer: B — Quick Sort  
    explanation: Stable sorting algorithm মানে যেখানে সমান key-এর দুটি element sort-এর পরেও তাদের আগের relative order বজায় রাখে। Merge sort stable (merge step-এ equal element-এ left-half-কে priority দেওয়া হয়) এবং Insertion sort stable (সমান element shift করার সময় pass করে দেয়), কিন্তু Selection sort unstable (দূরবর্তী swap সমান element-এর order নষ্ট করতে পারে) এবং Quick sort unstable (partition step-এ দূরবর্তী swap করা হয় যা সমান element-এর order পরিবর্তন করে)। মনে রাখুন: "Stable sorts = Merge sort, Insertion sort, Bubble sort, Counting sort, Radix sort"।

16. **You have to sort 1GB of data with only 100MB of available main memory. Which sorting technique will be more appropriate?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
    A) Heap sort  
    B) Insertion sort  
    C) Quick sort  
    D) Merge sort

    answer: D — Merge sort  
    explanation: যখন sort করার data (1 GB) মূল RAM (100 MB) এর চেয়ে অনেক বড়, তখন External Sorting দরকার হয় — সম্পূর্ণ data একসাথে memory-তে রাখা সম্ভব নয়। External Merge Sort-এ: প্রথমে data-কে 100 MB-র chunk-এ ভাগ করে প্রতিটি chunk memory-তে load করে sort করে disk-এ লেখা হয়, তারপর সেই sorted chunk-গুলো পর্যায়ক্রমে merge করা হয় — এই process Merge sort-এর sequential access pattern-এর সাথে disk I/O-র জন্য আদর্শ। Heap sort ও Quick sort disk-এ random access করতে হয় যা অত্যন্ত ধীর। "External sorting = Merge sort" এই সংযোগ মনে রাখা গুরুত্বপূর্ণ।

17. **Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the worst-case complexity of sorting n numbers using randomized quicksort?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
    A) O(n)  
    B) O(n²)  
    C) O (n log n)  
    D) O(n!)

    answer: B — O(n²)  
    explanation: Randomized Quick sort-এ pivot র‍্যান্ডমভাবে বেছে নেওয়া হয় যাতে worst-case (সবসময় সবচেয়ে ছোট বা বড় pivot বেছে নেওয়া) এর সম্ভাবনা কমানো যায়। এর Expected (গড়) Time Complexity O(n log n)। কিন্তু theoretically worst-case তখনও O(n²) কারণ সম্ভাবনা যাই হোক, যদি সব random choice-ই খারাপ pivot বেছে নেয় (খুবই unlikely কিন্তু theoretically সম্ভব), তাহলে প্রতিবার সবচেয়ে unbalanced partition হবে। Standard Quick sort-এর worst case O(n²) randomly এড়াতে Randomized Quick sort ব্যবহার হয়, কিন্তু এর theoretic worst-case bound এখনও O(n²) রয়ে যায়।

18. **The complexity of Bubble sort algorithm is-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

    answer: C — O(n²)  
    explanation: Bubble sort এর কাজ হলো পাশাপাশি দুটি element compare করা এবং বড়টিকে ডানে পাঠানো (bubble up করা) — এটি n-1 টি pass নেয় এবং প্রতিটি pass-এ n-1, n-2, ... 1 টি comparison হয়, মোট comparison = n(n-1)/2 ≈ O(n²)। Average ও Worst case উভয়ই O(n²)। Best case (already sorted) O(n) যদি optimized version ব্যবহার করা হয় (no-swap early exit)। Bubble sort-এ Swap সংখ্যাও O(n²) হতে পারে তাই এটি Insertion sort-এর চেয়েও slow। Bubble sort মূলত শিক্ষামূলক উদ্দেশ্যে পড়ানো হয়, বাস্তবে কম ব্যবহৃত হয়।

19. **Bubble sort algorithm sorts n data items using?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) O(n²) Comparisons  
    B) O(n) Comparisons  
    C) O(n log n) Comparisons  
    D) O(n) Comparisons

    answer: A — O(n²) Comparisons  
    explanation: Bubble sort-এ n টি item sort করতে মোট comparison সংখ্যা হিসাব করা হয়: প্রথম pass-এ n-1 comparison, দ্বিতীয় pass-এ n-2, ... শেষ pass-এ 1 comparison। মোট = (n-1) + (n-2) + ... + 1 = n(n-1)/2 ≈ n²/2 = O(n²)। এই কারণেই Bubble sort large dataset-এ অদক্ষ। প্রতিটি comparison-এ একটি potential swap হয় তাই swap সংখ্যাও worst case-এ O(n²)। মনে রাখুন: Bubble sort, Selection sort ও Insertion sort — তিনটিই O(n²) comparison ব্যবহার করে, এরা সবাই "quadratic sorting algorithms"।

20. **Quicksort can be categorized as:** *[Combined 3 Bank Assistant Programmer 2018 compact it 231 (ET: N/A)]*  
    A) Brute force technique  
    B) Divide and conquer  
    C) Greedy algorithm  
    D) Dynamic programming

    answer: B — Divide and conquer  
    explanation: Quick sort Divide and Conquer paradigm ব্যবহার করে — এটি তিনটি ধাপে কাজ করে: (১) Divide: একটি pivot element বেছে নিয়ে array-কে দুই ভাগে ভাগ করে — pivot-এর বাম দিকে ছোট ও ডান দিকে বড় elements রাখা হয় (partition step), (২) Conquer: দুই অর্ধেককে recursively sort করা, (৩) Combine: কোনো extra combine step নেই কারণ partition step-এই সব সঠিক জায়গায় আসে। Merge sort-ও Divide and Conquer, কিন্তু পার্থক্য হলো Merge sort-এ Combine step (merge) কঠিন এবং Divide step সহজ, Quick sort-এ Divide step (partition) কঠিন এবং Combine step নেই।

21. **The complexity of Bubble sort algorithm is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

    answer: C — O(n²)  
    explanation: Bubble sort-এর Average ও Worst case Time Complexity O(n²) কারণ nested loop ব্যবহার করে প্রতিটি element প্রতিটি অন্য element-এর সাথে compare করে। Best case O(n) তখনই হয় যখন array ইতিমধ্যে sorted এবং algorithm "no swap occurred this pass" detect করে early exit নেয় (optimized version)। Sorting algorithm-গুলোর complexity তুলনা: O(n) — Counting/Radix sort (specific cases), O(n log n) — Merge/Quick/Heap sort, O(n²) — Bubble/Insertion/Selection sort। পরীক্ষায় complexity জিজ্ঞেস করলে এই তিনটি ক্যাটাগরি মনে রাখুন।

22. **Which is the slowest algorithm?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
    A) Bubble Sort  
    B) Quick sort  
    C) Heap sort  
    D) None

    answer: A — Bubble Sort  
    explanation: অপশনগুলোর মধ্যে Bubble sort সবচেয়ে ধীরগতির কারণ এর Average ও Worst case Time Complexity O(n²) এবং এটি অনেক বেশি swap করে (Quick sort ও Heap sort-এর তুলনায়)। Quick sort Average case-এ O(n log n) এবং Heap sort সব ক্ষেত্রে O(n log n) — তারা অনেক দ্রুত। এছাড়া Bubble sort-এর cache performance খারাপ এবং practical constant factor বড়। অপশনে যদি Insertion sort থাকত, সেটিও O(n²) কিন্তু Bubble sort-এর চেয়ে কিছুটা দ্রুত কারণ Insertion sort-এ comparison ও swap সংখ্যা generally কম। Bubble sort মূলত educational purpose-এ পড়ানো হয়।

#### Practice Questions (55)

1. **The binary tree sort implemented using a self–balancing binary search tree takes ____ time is worst case.** *[nipu bhai mcq 132]*  
   (a) O(nlogn)  
   (b) O(n)  
   (c) O(n²)  
   (d) O(logn)

   answer: a — O(nlogn)
   explanation: Inserting n items into a self-balancing BST costs O(log n) each, and the in-order walk is O(n), so the worst case is O(n log n).

2. **Sorting is useful for** *[nipu bhai mcq 151]*  
   (a) Report generation  
   (b) Minimizing the storage needed and responding to queries easily  
   (c) Making searching easier and efficient  
   (d) Both a and c

   answer: d — Both a and c
   explanation: Sorted data makes searching (e.g. binary search) fast and also helps in producing ordered reports, so both (a) and (c) are uses of sorting.

3. **Which of the following sorting algorithms is the fastest for sorting small arrays?** *[nipu bhai mcq 154]*  
   (a) Quick sort  
   (b) Shell sort  
   (c) Insertion sort  
   (d) Heap sort

   answer: c — Insertion sort
   explanation: For a small array the low overhead of insertion sort beats the recursive algorithms, so it is the fastest in practice.

4. **Which of the following sorting algorithm does not use recursion?** *[nipu bhai mcq 154]*  
   (a) bottom up merge sort  
   (b) merge sort  
   (c) heap sort  
   (d) quick sort

   answer: a, c — bottom up merge sort; heap sort
   explanation: Bottom-up merge sort works with loops over run sizes and heap sort uses a loop with sift-down, so neither needs recursion.

5. **Which of the following sorting algorithms is the fastest?** *[nipu bhai mcq 154]*  
   (a) Merge sort  
   (b) Shell sort  
   (c) Insertion sort  
   (d) Quick sort

   answer: d — Quick sort
   explanation: Quick sort has a small constant factor and good cache use, so on average it is the fastest of these.

6. **For merging two sorted lists of sizes m and n into a sorted list of size m+ n. Find out the time complexity of this merging process.** *[nipu bhai mcq 155]*  
   (a) O(m)  
   (b) O(n)  
   (c) O(m + n)  
   (d) O(log(m) + log(n))

   answer: c — O(m + n)
   explanation: Each comparison puts one element into the output, so at most m + n steps are needed: O(m + n).

7. **A machine needs a minimum of 100 sec to sort 1000 names by quick sort. The minimum time needed to sort 100 names will be approximately** *[nipu bhai mcq 155], [nipu bhai mcq 170]*  
   (a) 50.2 sec  
   (b) 6.7 sec  
   (c) 72.7 sec  
   (d) 11.2 sec

   answer: b — 6.7 sec
   explanation: Quick sort takes time ∝ n log n. 100 × (100 log 100)/(1000 log 1000) = 100 × 200/3000 ≈ 6.7 sec.

8. **A machine took 200 sec to sort 200 names, using bubble sort. In 800 sec, it can approximately sort.** *[nipu bhai mcq 155]*  
   (a) 400 names  
   (b) 800 names  
   (c) 750 names  
   (d) 900 names

   answer: a — 400 names
   explanation: Bubble sort takes time ∝ n². Four times the time allows √4 = 2 times the names, so 2 × 200 = 400 names.

9. **Which sort will operate in quadratic time relative to the number of elements in the array (on the average)?** *[nipu bhai mcq 155]*  
   (a) Quick sort  
   (b) Bubble sort  
   (c) Heap sort  
   (d) Merge sort

   answer: b — Bubble sort
   explanation: Bubble sort is O(n²) even on average; quick, heap and merge sort are O(n log n) on average.

10. **If one uses straight two-way merge sort algorithm to sort the following elements in ascending order: 20, 47, 15,8,9,4, 40, 30, 12, 17 Then the order of these elements after the 2nd pass of the algorithm is** *[nipu bhai mcq 156]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17
   explanation: Pass 1 merges pairs: (20,47)(8,15)(4,9)(30,40)(12,17). Pass 2 merges runs of 2: (8,15,20,47)(4,9,30,40)(12,17).

11. **The way a card game player arranges his cards as he picks them up one by one, is an example of** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Merge sort

   answer: c — Insertion sort
   explanation: A card player picks one card at a time and inserts it into its right place among the cards already held — this is insertion sort.

12. **You want to check whether a given set of items is sorted. Which of the following sorting methods will be the most efficient if it is already is sorted order?** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Merge sort

   answer: a, c — Bubble sort; Insertion sort
   explanation: On already sorted input, bubble sort (with a swap flag) and insertion sort finish in one pass, O(n).

13. **Which of the following sorting methods will be the best if number of swapping done, is the only measure of efficiency?** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Quick sort

   answer: b — Selection sort
   explanation: Selection sort makes at most n − 1 swaps, the fewest among these methods.

14. **You are asked to sort 15 randomly generated numbers. You should prefer** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Insertion sort  
   (d) Heap sort

   answer: c — Insertion sort
   explanation: For a small input like 15 numbers, insertion sort is simple and fast with little overhead.

15. **As part of the maintenance work, you are entrusted with the work of rearranging the library books in a shelf in proper order, at the end of each day. The ideal choice will be** *[nipu bhai mcq 156]*  
   (a) Bubble sort  
   (b) Insertion sort  
   (c) Selection sort  
   (d) Heap sort

   answer: b — Insertion sort
   explanation: The shelf is almost sorted each day, and insertion sort runs in nearly O(n) time on nearly sorted data.

16. **Which of the following algorithms exhibits the unnatural behaviour that, minimum number of comparisons are needed if the list to be sorted is in the reverse order and maximum number of comparisons are needed if they are already in sorted order?** *[nipu bhai mcq 156]*  
   (a) Heap sort  
   (b) Radix sort  
   (c) Binary insertion sort  
   (d) There can't be any such sorting method

   answer: c — Binary insertion sort
   explanation: Binary insertion sort searches the insert position with binary search; on sorted input every search goes to the deepest end, so the comparisons are highest there and lowest for reverse order.

17. **Which of the following algorithm design technique is used in the quick sort algorithm?** *[nipu bhai mcq 156]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Divide and conquer  
   (d) Greedy method

   answer: c — Divide and conquer
   explanation: Quick sort divides the array around a pivot, sorts the two parts recursively and combines them — divide and conquer.

18. **Which of the following also called "diminishing increment sort"?** *[nipu bhai mcq 157]*  
   (a) Quick sort  
   (b) Heap sort  
   (c) Merge sort  
   (d) Shell sort

   answer: d — Shell sort
   explanation: Shell sort sorts with a gap that keeps getting smaller, so it is called diminishing increment sort.

19. **Which of the following is useful in increment quick sort?** *[nipu bhai mcq 157]*  
   (a) Stack  
   (b) Set  
   (c) List  
   (d) Queue

   answer: a — Stack
   explanation: A non-recursive (iterative) quick sort keeps the bounds of the sub-arrays still to be sorted on a stack.

20. **Following algorithm (s) can be used to sort n integers in the range [1... n³] in O(n) time?** *[nipu bhai mcq 157]*  
   (a) Heap sort  
   (b) Quick sort  
   (c) Merge sort  
   (d) Radix sort

   answer: d — Radix sort
   explanation: Numbers in the range 1…n³ have only 3 digits in base n, so radix sort finishes in 3 passes of O(n) each.

21. **For merging two sorted lists of sizes m and n into a sorted list of size m + n, we required comparisons of** *[nipu bhai mcq 157]*  
   (a) O(m)  
   (b) O(n)  
   (c) O(m+ n)  
   (d) O(log m + log n)

   answer: c — O(m+ n)
   explanation: Each comparison places one element in the merged list, so at most m + n comparisons are needed: O(m + n).

22. **Quicksort is run on two inputs shown below to sort in ascending order:** *[nipu bhai mcq 158]*  
   (i) 1, 2, 3... n

   (ii) n, n – 1, n – 2, n,

   Let C₁, and C₂, be the number of comparisons made for the inputs (i) and (ii) respectively. Then,

   (a) C₁< C₂  
   (b) C₁> C₂  
   (c) C₁= C₂  
   (d) We cannot say anything for arbitrary n

   answer: c — C₁= C₂
   explanation: With the first element as pivot, both a sorted and a reverse-sorted input give the worst-case split, so both need n(n − 1)/2 comparisons.

23. **A sorting technique is called stable if** *[nipu bhai mcq 158]*  
   (a) It takes O(nlogn) time  
   (b) It maintains the relative order of occurrence of non-distinct elements  
   (c) It uses divide and conquer paradigm  
   (d) It takes O(n) space

   answer: b — It maintains the relative order of occurrence of non-distinct elements
   explanation: A stable sort keeps equal elements in the same relative order they had in the input.

24. **If one uses straight two-way merge sort algorithm to sort the following elements ascending order: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17 Then the order of these elements after sect pass of the algorithm is** *[nipu bhai mcq 158]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17
   explanation: Pass 1 merges pairs: (20,47)(8,15)(4,9)(30,40)(12,17). Pass 2 merges runs of 2: (8,15,20,47)(4,9,30,40)(12,17).

25. **The number of swap's needed to sort numbers 8,22,7,9,31, 5, 13 in ascending order using bubble sort is** *[nipu bhai mcq 158]*  
   (a) 11  
   (b) 12  
   (c) 13  
   (d) 10

   answer: d — 10
   explanation: Bubble sort makes one swap per inversion. Inversions: 8→2, 22→4, 7→1, 9→1, 31→2, total 10.

26. **Given two sorted list of size 'm' and 'n' respective. The number of comparisons needed in the worst case by the merge sort algorithm will be** *[nipu bhai mcq 158]*  
   (a) m × n  
   (b) maximum of m, n  
   (c) minimum of m, n  
   (d) m + n – 1

   answer: d — m + n – 1
   explanation: In the worst case the two lists interleave, so every element except the last needs a comparison: m + n − 1.

27. **Quick Sort relies on which key element to partition an array into smaller and larger subsets?** *[nipu bhai mcq 159]*  
   (a) Median  
   (b) Midpoint  
   (c) Pivot  
   (d) Minimum element

   answer: c — Pivot
   explanation: Quick sort picks a pivot and puts smaller elements on one side and larger elements on the other.

28. **one uses straight two-way merge sort algorithm to sort the following elements in ascending order: 20, 47, 15, 8, 9, 4, 40, 30, 12, 17 Then the order of these elements after second pass of the algorithm is** *[nipu bhai mcq 171]*  
   (a) 8, 9, 15, 20, 47, 4, 12, 17, 30, 40  
   (b) 8, 15, 20, 47, 4, 9, 30, 40, 12, 17  
   (c) 15, 20, 47, 4, 8, 9, 12, 30, 40, 17  
   (d) 4, 8, 9, 15, 20, 47, 12, 17, 30, 40

   answer: b — 8, 15, 20, 47, 4, 9, 30, 40, 12, 17
   explanation: Pass 1 merges pairs: (20,47)(8,15)(4,9)(30,40)(12,17). Pass 2 merges runs of 2: (8,15,20,47)(4,9,30,40)(12,17).

29. **Consider the following sorting algorithms: 1. Quicksort, 2. Heapsort, 3. Mergesort Which of them perform in least time in the worst case?** *[nipu bhai mcq 171]*  
   (a) 1 and 2 only  
   (b) 2 and 3 only  
   (c) 3 only  
   (d) 1, 2 and 3

   answer: b — 2 and 3 only
   explanation: Heap sort and merge sort are O(n log n) in the worst case, while quick sort is O(n²) in the worst case.

30. **What is the advantage of counting sort over quick sort?** *[nipu bhai mcq 174]*  
   (a) counting sort has lesser time complexity when range is comparable to number of input elements  
   (b) counting sort has lesser space complexity  
   (c) counting sort is not a comparison based sorting technique  
   (d) it has no advantage

   answer: a — counting sort has lesser time complexity when range is comparable to number of input elements
   explanation: Counting sort runs in O(n + k); when the range k is close to n this is linear, faster than quick sort's O(n log n).

31. **Which of the following sorting algorithms is closely related to shell sort?** *[nipu bhai mcq 174]*  
   (a) Selection sort  
   (b) Merge sort  
   (c) Insertion sort  
   (d) Bucket sort

   answer: c — Insertion sort
   explanation: Shell sort is a generalisation of insertion sort that first compares elements far apart.

32. **Which of the following is not true about comparison-based sorting algorithms?** *[nipu bhai mcq 174]*  
   (a) The minimum possible time complexity of a comparison-based sorting algorithm is O(n(log(n)) for a random input array  
   (b) Any comparison based sorting algorithm can be made stable by using position as a criteria when two elements are compared  
   (c) Counting Sort is not a comparison based sorting algorithm  
   (d) Heap Sort is not a comparison based sorting algorithm.

   answer: d — Heap Sort is not a comparison based sorting algorithm.
   explanation: Heap sort compares elements to build and fix the heap, so it is a comparison-based sort; statement (d) is false.

33. **The worst-case time complexity of Quick Sort occurs when:** *[nipu bhai mcq 175]*  
   (a) The pivot is always the middle element  
   (b) The pivot divides the array into two equal parts  
   (c) The pivot is always the smallest or largest element  
   (d) The array is already sorted

   answer: c — The pivot is always the smallest or largest element
   explanation: If the pivot is always the smallest or largest element, one side is empty each time, giving O(n²).

34. **Who invented the shell sort algorithm?** *[nipu bhai mcq 178]*  
   (a) John Von Neumann  
   (b) Donald Shell  
   (c) Tony Hoare  
   (d) Alan Shell

   answer: b — Donald Shell
   explanation: Shell sort is named after Donald L. Shell, who published it in 1959.

35. **Shell sort algorithm is an example of?** *[nipu bhai mcq 178]*  
   (a) External sorting  
   (b) Internal sorting  
   (c) In-place sorting  
   (d) Bottom-up sorting

   answer: b — Internal sorting
   explanation: Shell sort works on data held in main memory, so it is an internal sorting algorithm.

36. **The number of swaps bubble sort performs on 5, 1, 4, 2, 8 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4
   explanation: Swaps equal the number of inversions: (5,1), (5,4), (5,2), (4,2) = 4.

37. **The number of element shifts insertion sort needs for 4, 3, 2, 1 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 10  
   (c) 4  
   (d) 3

   answer: a — 6
   explanation: A reversed list of 4 has 4 x 3 / 2 = 6 inversions.

38. **Selection sort is run on 64, 25, 12, 22, 11. The array after two passes is** *[nipu bhai mcq clouditorg exam]*  
   (a) 12, 11, 25, 22, 64  
   (b) 11, 12, 22, 25, 64  
   (c) 11, 25, 12, 22, 64  
   (d) 11, 12, 25, 22, 64

   answer: d — 11, 12, 25, 22, 64
   explanation: Pass 1 puts 11 first; pass 2 puts 12 second.

39. **Lomuto partition with the last element as pivot is applied to 10, 80, 30, 90, 40, 50, 70. The final index of the pivot 70 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4
   explanation: Four elements (10, 30, 40, 50) are smaller than 70, so 70 lands at index 4.

40. **What is the minimum number of comparisons any comparison-based algorithm needs, in the worst case, to sort 5 distinct elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 7  
   (c) 5  
   (d) 8

   answer: b — 7
   explanation: ceil(log₂ 5!) = ceil(log₂ 120) = 7.

41. **Which input makes quick sort with the last element as pivot run in O(n²) time?** *[nipu bhai mcq clouditorg exam]*  
   (a) An already sorted array  
   (b) A random array  
   (c) An array of distinct random values  
   (d) An array with a perfect median pivot

   answer: a — An already sorted array
   explanation: Every partition is maximally unbalanced on sorted input.

42. **A machine needs a minimum of 120 sec to sort 2000 names by quick sort. The minimum time needed to sort 200 names will be approximately** *[nipu bhai mcq clouditorg exam]*  
   (a) 24 sec  
   (b) 6.0 sec  
   (c) 8.4 sec  
   (d) 12 sec

   answer: c — 8.4 sec
   explanation: Time ∝ n log2 n. T = 120 x (200 x log2 200)/(2000 x log2 2000) ≈ 120 x 1528.8/21931.6 ≈ 8.4 sec.

43. **A machine took 100 sec to sort 100 names using bubble sort. In 400 sec, it can approximately sort** *[nipu bhai mcq clouditorg exam]*  
   (a) 150 names  
   (b) 400 names  
   (c) 200 names  
   (d) 300 names

   answer: c — 200 names
   explanation: 100 names need 100x99/2 = 4950 comparisons in 100 s, so 400 s allow 19800; n(n-1)/2 = 19800 gives n ≈ 200.

44. **The number of swaps needed to sort the numbers 9, 3, 12, 5, 20, 1, 14 in ascending order using bubble sort is** *[nipu bhai mcq clouditorg exam]*  
   (a) 7  
   (b) 11  
   (c) 9  
   (d) 13

   answer: c — 9
   explanation: Bubble sort performs exactly one swap per inversion; counting inversions gives this value.

45. **How many swaps are required in bubble sort when N = 12 elements are sorted from reverse order?** *[nipu bhai mcq clouditorg exam]*  
   (a) 144  
   (b) 66  
   (c) 132  
   (d) 12

   answer: b — 66
   explanation: Reverse order has N(N-1)/2 inversions = 12 x 11 / 2 = 66.

46. **If one uses straight two-way merge sort to sort 31, 7, 22, 15, 4, 18, 50, 9, 26, 12 in ascending order, the order of the elements after the 2nd pass is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4, 7, 9, 15, 18, 22, 31, 50, 12, 26  
   (b) 7, 22, 31, 4, 15, 18, 50, 9, 12, 26  
   (c) 7, 15, 22, 31, 4, 9, 18, 50, 12, 26  
   (d) 7, 31, 15, 22, 4, 18, 9, 50, 12, 26

   answer: c — 7, 15, 22, 31, 4, 9, 18, 50, 12, 26
   explanation: Pass 1 merges adjacent pairs; pass 2 merges adjacent sorted runs of 2 into runs of 4 (the last run of 2 stays as it is).

47. **Given two sorted lists of sizes m = 12 and n = 9, the number of comparisons needed in the worst case to merge them is** *[nipu bhai mcq clouditorg exam]*  
   (a) 108  
   (b) 21  
   (c) 9  
   (d) 20

   answer: d — 20
   explanation: Each comparison outputs one element and the last one is copied without comparison: m + n - 1 = 20.

48. **What is the worst-case time complexity of merge sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n log n)  
   (b) O(log n)  
   (c) O(n^2)  
   (d) O(n)

   answer: a — O(n log n)
   explanation: Merge sort always divides in half and merges in linear time.

49. **What is the worst-case time complexity of quick sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n^2)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(log n)

   answer: a — O(n^2)
   explanation: Poor pivot choices (e.g. an already sorted array) lead to quadratic time.

50. **Which of the following in-place sorting algorithms needs the minimum number of swaps?** *[nipu bhai mcq clouditorg exam]*  
   (a) Quick sort  
   (b) Insertion sort  
   (c) Heap sort  
   (d) Selection sort

   answer: d — Selection sort
   explanation: Selection sort does at most one swap per pass, so at most n - 1 swaps in total. The other algorithms can need O(n²) or O(n log n) swaps.

51. **Which of the following sorting algorithms has the lowest worst-case time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Merge sort  
   (b) Bubble sort  
   (c) Quick sort  
   (d) Selection sort

   answer: a — Merge sort
   explanation: Merge sort is O(n log n) in every case. Bubble sort and selection sort are O(n²), and quick sort is also O(n²) in the worst case when the pivots are chosen badly.

52. **What is the best-case complexity of Merge Sort?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(n²)

   answer: c — O(n log n)
   explanation: Merge Sort always divides and merges, giving O(n log n).

53. **Which sorting algorithm is stable?** *[nipu bhai mcq clouditorg exam]*  
   (a) Heap Sort  
   (b) Quick Sort  
   (c) Merge Sort  
   (d) Selection Sort

   answer: c — Merge Sort
   explanation: Merge Sort preserves relative order of equal elements.

54. **Which sorting algorithm has the best average-case time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) Bubble Sort  
   (b) Selection Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort
   explanation: Merge Sort has average-case O(n log n), better than O(n^2) options.

55. **Which sorting algorithm repeatedly swaps adjacent elements if they are in wrong order?** *[nipu bhai mcq clouditorg exam]*  
   (a) Selection Sort  
   (b) Bubble Sort  
   (c) Quick Sort  
   (d) Merge Sort

   answer: b — Bubble Sort
   explanation: Bubble Sort compares adjacent pairs and swaps if needed.

### Off-topic / Misplaced (Data Compression) (1)

#### Previous Year Questions (1)

1. **Which of the following techniques is popular for Data Compression?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*  
   a) Alpha-Beta pruning  
   b) Checksum  
   c) Huffman Coding  
   d) Red Black Tree

   answer: c — Huffman Coding  
   explanation: Huffman Coding হলো সবচেয়ে জনপ্রিয় Lossless Data Compression টেকনিক যা Greedy algorithm ব্যবহার করে optimal prefix-free binary code তৈরি করে। মূল ধারণা: বেশি ব্যবহৃত character-কে ছোট binary code দাও এবং কম ব্যবহৃতকে লম্বা code দাও — যেমন 'e' অনেক বার থাকলে তাকে '01' দাও, বিরল 'z'কে '10110' দাও। এটি min-heap/priority queue দিয়ে Huffman tree তৈরি করে O(n log n)-এ কাজ করে। JPEG, MP3, ZIP, PDF-এ Huffman coding ব্যবহৃত হয়। Alpha-Beta pruning হলো game tree search-এর pruning technique, Checksum হলো error detection, Red Black Tree হলো self-balancing BST — এগুলো compression নয়।

## Graph Algorithms (62)

### Previous Year Questions (17)

1. **Which algorithm explores a graph level by level?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DFS  
   B) BFS  
   C) Greedy search  
   D) Backtracking

   answer: B — BFS  
   explanation: Breadth-First Search explores neighboring nodes level by level and typically uses a FIFO queue.

2. **What is the maximum number of possible nonzero values in an adjacency matrix of a simple graph with n vertices?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   (a) n(n-1)/2  
   (b) n(n+1)/2  
   (c) n(n-1)  
   (d) n(n+1)

   answer: c — n(n-1)  
   explanation: Simple graph-এ কোনো self-loop নেই (কোনো vertex নিজের সাথে connected নয়) তাই adjacency matrix-এর diagonal-এর n টি cell সবসময় 0। মোট cell সংখ্যা n×n = n², diagonal cell বাদ দিলে n² - n = n(n-1) cell বাকি থাকে — এই প্রতিটিতে nonzero value থাকতে পারে। Directed graph-এ তাই maximum nonzero = n(n-1)। Undirected graph-এ যদিও A[i][j] = A[j][i] তাই unique edges সর্বোচ্চ n(n-1)/2, কিন্তু adjacency matrix-এ উভয় দিকে 1 থাকে তাই matrix-এর nonzero cells সর্বোচ্চ n(n-1)।

3. **What is the number of edges in a complete graph with 5 nodes?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) 1  
   b) 4  
   c) 5  
   d) 10

   answer: d — 10  
   explanation: Complete graph K_n-এ প্রতিটি vertex অন্য সব vertices-এর সাথে connected — মোট edge সংখ্যা = n(n-1)/2। n=5 হলে: 5×(5-1)/2 = 5×4/2 = 10। সূত্রটি বোঝার কারণ: প্রতিটি vertex বাকি (n-1) টির সাথে connected, মোট n(n-1), কিন্তু প্রতিটি edge দুইবার গণনা হয় তাই 2 দিয়ে ভাগ। মনে রাখুন: K₃ = 3 edges (triangle), K₄ = 6 edges, K₅ = 10 edges, K₆ = 15 edges।

4. **In which of the following graphs can we apply topological sort?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Undirected Cyclic graph  
   (খ) Directed Cyclic graph  
   (গ) Undirected Acyclic graph  
   (ঘ) Directed Acyclic graph

   answer: ঘ — Directed Acyclic graph  
   explanation: Topological Sort হলো Directed Acyclic Graph (DAG)-এর vertices-এর একটি linear ordering যেখানে প্রতিটি directed edge (u, v)-এ u সবসময় v-এর আগে আসে। এটি শুধুমাত্র DAG-এ সম্ভব কারণ: (১) Directed থাকা দরকার — কোন দিকে যাবে তা নির্দিষ্ট থাকতে হবে, (২) Acyclic থাকা দরকার — cycle থাকলে কোনটিকে আগে রাখব তা নির্ধারণ করা অসম্ভব। Application: task scheduling, course prerequisite, build system, compilation order। DFS-এ back edge না পেলে graph DAG এবং topological sort সম্ভব। Kahn's algorithm বা DFS উভয়দিয়েই করা যায়।

5. **In which of the following graphs can we apply topological sort?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 173]*  
   (a) Undirected Cyclic graph  
   (b) Directed Cyclic graph  
   (c) Undirected Acyclic graph  
   (d) Directed Aylic graph

   answer: d — Directed Aylic graph

6. **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 180 (ET: N/A)]*  
   a) 4  
   b) 8  
   c) 16  
   d) 1

   answer: c — 16  
   explanation: Cayley's formula অনুযায়ী, n vertex-এর labeled complete graph K_n-এ মোট spanning tree সংখ্যা = n^(n-2)। n=4 হলে: 4^(4-2) = 4² = 16 টি spanning tree। যদি সব edges-এর weight সমান হয়, তাহলে সব 16 টি spanning tree-ই Minimum Spanning Tree (MST) কারণ সব একই total weight-এর। MST হলো সেই spanning tree যার মোট edge weight সর্বনিম্ন। Kruskal's এবং Prim's algorithm দিয়ে MST বের করা হয়।

7. **Which of the following data structures is more suitable for graph representation in Floyd Warshall Algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 84 (ET: N/A)]*  
   a. Adjacency Matrix  
   b. Adjacency List  
   c. Incidence Matrix  
   d. Incidence List

   answer: a — Adjacency Matrix  
   explanation: Floyd-Warshall Algorithm সব pair-এর মধ্যে shortest path বের করে — প্রতিটি iteration-এ dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) আপডেট করতে হয় যেখানে i, j, k যেকোনো vertex হতে পারে। এই operation-এ i-থেকে-j-র distance O(1)-এ পাওয়া যায় শুধু Adjacency Matrix-এ (2D array-এ direct index access)। Adjacency List-এ i-থেকে-j-র edge আছে কিনা check করতে O(V) সময় লাগবে। তাই Floyd-Warshall-এ Adjacency Matrix আদর্শ। এর overall complexity O(V³) — তিনটি nested loop (i, j, k)।

8. **In the following graph, determine the cost of the shortest path between node 1 to node 4.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)]*  
   a. 0  
   b. 4  
   c. -5  
   d. ∞

   answer: c — -5  
   explanation: Graph-এ negative weight edge থাকলে shortest path negative হতে পারে। এই প্রশ্নে 1→3→4 path-এর cost = 2 + (-7) = -5, আর 1→2→4 path-এর cost = 3 + 1 = 4। তাই minimum cost path হলো -5। Negative weight edge-এ Dijkstra's algorithm ব্যর্থ হয়, তাই Bellman-Ford algorithm ব্যবহার করতে হয় যা negative edges handle করতে পারে। Negative cycle (চক্রের মোট weight ঋণাত্মক) থাকলে shortest path -∞ হয় — কারণ cycle দিয়ে বারবার যাওয়া যাবে।

9. **To implement Dijkstra's shortest path algorithm on unweighted graphs so that it runs in linear time, the data structure to be used is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*  
   a. Queue  
   b. Stack  
   c. Heap  
   d. B-Tree

   answer: a — Queue  
   explanation: Unweighted graph-এ সব edges-এর weight সমান (ধরা হয় 1), তাই Dijkstra's algorithm BFS-এর সমতুল্য হয়ে যায় — প্রতিটি hop সমান cost। BFS একটি FIFO Queue ব্যবহার করে এবং unweighted graph-এ O(V+E) linear time-এ shortest path দেয়। Weighted graph-এ Priority Queue (min-heap) দরকার হয় — O(E log V)। Stack ব্যবহার হয় DFS-এ, Heap ব্যবহার হয় weighted Dijkstra-তে, B-Tree ব্যবহার হয় database indexing-এ। মনে রাখুন: "Unweighted shortest path = BFS = Queue = O(V+E)"।

10. **Which of the following statements is/are TRUE for an undirected graph?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   P: Number of odd degree vertices is even  
   Q: Sum of degrees of all vertices is even  
   a. P Only  
   b. Q Only  
   c. Both P and Q  
   d. Neither P nor Q

   answer: c — Both P and Q  
   explanation: এটি Graph Theory-র Handshaking Lemma: একটি undirected graph-এ প্রতিটি edge দুটি vertex-এর degree-এ অবদান রাখে, তাই সব vertices-এর degree-এর যোগফল = 2 × (edge সংখ্যা) — সবসময় even (P: Q সত্য)। যেহেতু sum even, তাই odd-degree vertices-এর সংখ্যাও অবশ্যই even হতে হবে (even সংখ্যক odd numbers যোগ করলেই even হয়) — তাই P সত্য। Application: কোনো graph-এ odd-degree vertex-এর সংখ্যা কখনও odd হবে না — এটি যেকোনো graph problem verify করতে ব্যবহৃত হয়।

11. **To implement Dijkstra's shortest path algorithm on unweighted graph is so that it runs in linear time, the data structure to be used is-** *[Combined 6 Bank Assistant Programmer 2021 nipu bhai mcq 163]*  
   (a) Queue  
   (b) Stack  
   (c) Heap  
   (d) B-Tree

   answer: a — Queue

12. **Which of the following techniques/algorithms cannot be used to detect cycles in an undirected and unweighted graph?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)]*  
   a) Disjoint Set Data Structure  
   b) Breadth First Search  
   c) Depth First Search  
   d) Floyd-Warshall algorithm

   answer: d — Floyd-Warshall algorithm  
   explanation: Floyd-Warshall Algorithm হলো একটি Dynamic Programming algorithm যা weighted directed graph-এ all-pairs shortest path বের করে — এটি cycle detection-এর জন্য ডিজাইন করা হয়নি এবং unweighted undirected graph-এ cycle detect করতে পারে না। অন্যদিকে: DFS দিয়ে cycle detect করা যায় — DFS-এ যদি কোনো back edge পাওয়া যায় (already visited vertex-এ ফিরে আসলে) তাহলে cycle আছে; BFS দিয়েও cross edge check করে cycle বের করা যায়; Disjoint Set (Union-Find) দিয়ে Kruskal's algorithm-এর মতো edge add করতে করতে যদি দুই endpoint একই component-এ থাকে তাহলে cycle আছে।

13. **In the following graph, determine the cost of the shortest path between node 1 to node 4** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*
    ```
    (1)
    2/   \3
    v     v
    (3)   (2)
    |-7   |1
    v     v
    (4)
    ```
    a) 0  
    b) 4  
    c) -5  
    d) -∞

    answer: c — -5  
    explanation: Graph থেকে দুটি path বিশ্লেষণ: Path ১: 1→3→4, cost = 2 + (-7) = -5; Path ২: 1→2→4, cost = 3 + 1 = 4। Shortest path হলো সর্বনিম্ন cost-এর path, তাই -5 < 4, সঠিক উত্তর -5। Negative weight edge (-7) থাকলেও যদি negative cycle না থাকে তাহলে shortest path সুনির্দিষ্ট। এই ধরনের negative weight সহ graph-এ Bellman-Ford algorithm ব্যবহার করতে হয়, Dijkstra's নয় (Dijkstra negative weight handle করতে পারে না)।

14. **Which algorithm will be the most efficient to find out the shortest path between two given nodes in an undirected weighted graph?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 156 (ET: DU)]*  
    a) Breadth First Search  
    b) Depth First Search  
    c) Dijkstra's algorithm  
    d) Floyd-Warshall algorithm

    answer: c — Dijkstra's algorithm  
    explanation: Non-negative weighted graph-এ single-source shortest path বের করার জন্য Dijkstra's algorithm সবচেয়ে দক্ষ — Priority Queue (min-heap) দিয়ে O(E log V) complexity-তে কাজ করে। BFS শুধুমাত্র unweighted graph-এ shortest path দেয় (weighted-এ incorrect result দেবে কারণ সে hop count minimize করে, weight নয়)। DFS কোনোভাবেই shortest path guarantee করে না। Floyd-Warshall সব pair-এর shortest path দেয় O(V³)-তে — দুটি নির্দিষ্ট node-এর জন্য এটি overkill। তাই "two nodes, weighted, non-negative = Dijkstra's"।

15. **Suppose you have compiled undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 163]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 1

   answer: c — 16

16. **A graph having an edge from each vertex to every other vertex is called:** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
    A) Tightly connected  
    B) Strongly connected  
    C) Weakly connected  
    D) Loosely connected

    answer: B — Strongly connected  
    explanation: Strongly Connected graph-এ প্রতিটি vertex থেকে অন্য প্রতিটি vertex-এ পৌঁছানো যায় — এটি directed graph-এর ক্ষেত্রে বলা হয়। "Edge from each vertex to every other vertex" মানে Complete graph যা strongly connected। Directed graph-এ: Strongly connected = উভয় দিকে path আছে; Weakly connected = undirected version-এ connected কিন্তু directed হিসেবে হয়তো নয়। Undirected graph-এর ক্ষেত্রে শুধু "connected" বলা হয়, strongly/weakly শব্দ directed graph-এ ব্যবহৃত হয়। Tightly connected ও Loosely connected standard graph theory terms নয়।

17. **The degree of any vertex of a graph is:** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
    A) Number of Vertices in a Graph  
    B) Number of vertices incident with the Vertex  
    C) Number of Vertices Adjacent to The Vertex  
    D) Number of edges incident to the vertex of the graph

    answer: D — Number of edges incident to the vertex of the graph  
    explanation: Graph-এ কোনো vertex-এর Degree হলো সেই vertex-এ যতটি edge যুক্ত (incident) আছে তার সংখ্যা। Undirected graph-এ self-loop (নিজের সাথে নিজের edge) থাকলে তা degree-এ 2 যোগ করে। Directed graph-এ in-degree (আসা edge) ও out-degree (যাওয়া edge) আলাদাভাবে গণনা করা হয়। Adjacent vertex মানে যে vertex-এর সাথে edge আছে — option C adjacent vertex সংখ্যা বলছে যা simple graph-এ degree-এর সমান হলেও সংজ্ঞাগতভাবে edge count-ই degree। Handshaking Lemma: সব vertices-এর degree-এর সমষ্টি = 2 × edge সংখ্যা।

### Practice Questions (45)

1. **Which traversal method uses a queue?** *[nipu bhai mcq 122]*  
   (a) DFS  
   (b) BFS  
   (c) Dijkstra  
   (d) Prim

   answer: b — BFS
   explanation: BFS visits nodes level by level using a FIFO queue; DFS uses a stack.

2. **In a depth-first traversal of a graph G with n vertices, k edges are marked as tree edges. The number of connected components in G is** *[nipu bhai mcq 129]*  
   (a) k  
   (b) k + 1  
   (c) n – k – 1  
   (d) n – k

   answer: d — n – k
   explanation: A DFS forest with k tree edges on n vertices has n − k trees, and each tree is one connected component.

3. **Which traversal method is used in Topological Sorting?** *[nipu bhai mcq 129]*  
   (a) BFS  
   (b) DFS  
   (c) Inorder  
   (d) Level-order

   answer: b — DFS
   explanation: Topological order is the reverse of DFS finishing times, so DFS is the usual method.

4. **What is the largest integer m such that every simple connected graph with n vertices and n edges contains at least m different spanning trees?** *[nipu bhai mcq 129]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) n

   answer: c — 3
   explanation: A connected graph with n edges has exactly one cycle; the smallest possible cycle has 3 edges and removing any one of them gives a spanning tree, so at least 3.

5. **The most efficient algorithm for finding the number of connected components in an undirected graph on n vertices and medges has time complexity.** *[nipu bhai mcq 129]*  
   (a) Θ(n)  
   (b) Θ(m)  
   (c) Θ(m + n)  
   (d) Θ(mn)

   answer: c — Θ(m + n)
   explanation: One BFS/DFS over all vertices and edges counts the components in Θ(m + n).

6. **Let G of be a graph with n vertices and medges. What is the tightest upper bound on the running time of Depth First Search on G, when G is represented as an adjacency matrix?** *[nipu bhai mcq 130]*  
   (a) Θ(n)  
   (b) Θ(n + m)  
   (c) Θ(n²)  
   (d) Θ(m²)

   answer: c — Θ(n²)
   explanation: With an adjacency matrix, DFS must scan a whole row of n entries for each of the n vertices: Θ(n²).

7. **Which one of the following statements is false?** *[nipu bhai mcq 157]*  
   (a) Optimal binary search tree construction can be performed efficiently using dynamic programming.  
   (b) Breadth-first search cannot be used to find connected components of a graph.  
   (c) Given the prefix and postfix walks over a binary tree, the binary tree cannot be uniquely constructed.  
   (d) Depth-first search can be used to find connected components of a graph.

   answer: b — Breadth-first search cannot be used to find connected components of a graph.
   explanation: BFS started from each unvisited vertex finds one component per start, so it can find connected components; (b) is false.

8. **Which of the following algorithms solves the all pair shortest path problem?** *[nipu bhai mcq 161]*  
   (a) Dijkstra's algorithm  
   (b) Floyd's algorithm  
   (c) Prim's algorithm  
   (d) Warshall's algorithm

   answer: b — Floyd's algorithm
   explanation: The Floyd (Floyd–Warshall) algorithm finds shortest paths between all pairs of vertices in O(n³).

9. **Consider the graph in figure:** *[nipu bhai mcq 161]*  
   Which of the following is a valid topological sorting?

   (a) ABCD  
   (b) B A C D  
   (c) BADC  
   (d) ABDC

   answer: d — ABDC
   explanation: In a topological order every vertex comes before the vertices its edges point to; for the graph in the figure, ABDC satisfies every edge.

10. **Kruskal's algorithm for finding a minimum spanning tree of a weighted graph G with vertices and m edges has the time complexity of** *[nipu bhai mcq 161]*  
   (a) O(n²)  
   (b) O(mn)  
   (c) O(m+ n)  
   (d) O(mlogn)

   answer: d — O(mlogn)
   explanation: Sorting the m edges takes O(m log m) = O(m log n), and union-find operations are almost constant, so O(m log n).

11. **Let G be an undirected connected graph with distinct edge weights. Let e_max be the edge with maximum weight and e_min the edge with minimum weight. Which of the following statements is false?** *[nipu bhai mcq 162]*  
   (a) Every minimum spanning tree of G must contain e_min  
   (b) If e_max is in a minimum spanning tree, then its removal must disconnect G  
   (c) No minimum spanning tree contains e_max  
   (d) G has a unique minimum spanning tree

   answer: c — No minimum spanning tree contains e_max
   explanation: If e_max is a bridge it must be in every spanning tree, so "No minimum spanning tree contains e_max" is false. Statement (b) is true: an e_max inside an MST must be a bridge.

12. **Consider the undirected graph below:** *[nipu bhai mcq 162]*  
   Using Prim's algorithm to construct a minimum spanning tree starting with node A, which one of the following sequences of edges represents a possible order in which the edges would be added to construct the minimum spanning tree?

   (a) (E,G), (C,F), (F,G), (A,D), (A,B), (A,C)  
   (b) (A,D), (A,B), (A,C), (C,F), (G,E), (F,G)  
   (c) (A,B), (A,D), (D,F), (F,G), (G,E), (F,C)  
   (d) (A,D), (A,B), (D,F), (F,C), (F,G), (G,E)

   answer: d — (A,D), (A,B), (D,F), (F,C), (F,G), (G,E)
   explanation: Prim's algorithm always adds the lightest edge leaving the current tree; only sequence (d) follows that rule from A.

13. **In the following table, the left column contains the names of standard graph algorithms and the right column contains the time complexities of the algorithms. Match each algorithm with its time complexity.** *[nipu bhai mcq 162]*  
   List-I

   1. Bellman-Ford algorithm

   2. Kruskal's algorithm

   3. Floyd-Warshall algorithm

   4. Topological sorting

   List-II

   A. O(mlog n)

   B. O(n³)

   C. O(nm)

   D. O(n + m)

   (a) 1-C, 2-A, 3-B, 4-D  
   (b) 1-B, 2-D, 3-C, 4-A  
   (c) 1-C, 2-D, 3-A, 4-B  
   (d) 1-B, 2-A, 3-C, 4-D

   answer: a — 1-C, 2-A, 3-B, 4-D
   explanation: Bellman-Ford is O(nm), Kruskal is O(m log n), Floyd-Warshall is O(n³) and topological sort is O(n + m).

14. **Let G(V, E) an undirected graph with positive edge weights. Dijkstra's single source-shortest path algorithm can be implemented using the binary heap data structure with time complexity?** *[nipu bhai mcq 163]*  
   (a) O(|V|²)  
   (b) O(|E|+|V|log |V|)  
   (c) O(|V|log|V|)  
   (d) O(|E| + |V| ) log |V|)

   answer: d — O(|E| + |V| ) log |V|)
   explanation: With a binary heap every vertex extraction and every edge relaxation costs O(log |V|), giving O((|E| + |V|) log |V|). O(|E| + |V| log |V|) needs a Fibonacci heap.

15. **Consider a weighted complete graph G on the vertex set {v₁, v₂, ... vₙ} such that the weight of the edge (vᵢ, vⱼ) is 2|ᵢ – ⱼ|. The weight of a minimum spanning tree of G is** *[nipu bhai mcq 163]*  
   (a) n – 1  
   (b) 2n – 2  
   (c) $\binom{n}{2}$  
   (d) n²

   answer: b — 2n – 2
   explanation: The cheapest edges join consecutive vertices with weight 2|i − j| = 2; n − 1 such edges form a spanning tree of weight 2n − 2.

16. **Which one of the following statements is false?** *[nipu bhai mcq 168]*  
   (a) Optimal binary search tree construction can be performed efficiently using dynamic programming.  
   (b) Breadth-first search cannot be used to find connected components of a graph  
   (c) Given the prefix and postfix walks of a binary tree. the binary tree cannot be uniquely reconstructed.  
   (d) Depth-first search can be used to find the connected components of a graph.

   answer: b — Breadth-first search cannot be used to find connected components of a graph
   explanation: BFS started from each unvisited vertex finds one component per start, so it can find connected components; (b) is false.

17. **The number of spanning trees for a complete graph with seven vertices is** *[nipu bhai mcq 170]*  
   (a) 2$^5$  
   (b) 7$^5$  
   (c) 3$^5$  
   (d) 2$^2$×5

   answer: b — 7$^5$
   explanation: By Cayley's formula a complete graph Kₙ has n^(n−2) spanning trees: 7⁵ for n = 7.

18. **What type of graph edges does Dijkstra's Algorithm not handle correctly?** *[nipu bhai mcq 174]*  
   (a) Parallel edges  
   (b) Negative weights  
   (c) Zero-weight edges  
   (d) All of the above

   answer: b — Negative weights
   explanation: Dijkstra's algorithm fixes a vertex's distance once it is picked, which is wrong when a later negative edge could make it shorter.

19. **The data structure primarily used to implement Dijkstra's Algorithm is ____.** *[nipu bhai mcq 176]*  
   (a) Stack  
   (b) ArrayList  
   (c) Priority Queue  
   (d) Linked List

   answer: c — Priority Queue
   explanation: Dijkstra's algorithm repeatedly takes the vertex with the smallest tentative distance, which a priority queue (min-heap) gives quickly.

20. **The best-case time complexity of Dijkstra's Algorithm is ____.** *[nipu bhai mcq 176]*  
   (a) O(V^2)  
   (b) O(E + V)  
   (c) O(V + E log V)  
   (d) O(E log V)

   answer: d — O(E log V)
   explanation: With a binary-heap priority queue Dijkstra's algorithm runs in O(E log V).

21. **One of the best applications of Dijkstra's Algorithm is____.** *[nipu bhai mcq 176]*  
   (a) Google Maps  
   (b) Predicting weather patterns  
   (c) Sorting a list of numbers  
   (d) None of the above

   answer: a — Google Maps
   explanation: Map and navigation apps like Google Maps use shortest-path algorithms such as Dijkstra's to find routes.

22. **What is the primary goal of Kruskal's Algorithm?** *[nipu bhai mcq 176]*  
   (a) To find the shortest path between two vertices  
   (b) To find the minimum spanning tree for a connected weighted graph  
   (c) To sort all edges of a graph in descending order  
   (d) To traverse a graph using a depth-first search

   answer: b — To find the minimum spanning tree for a connected weighted graph
   explanation: Kruskal's algorithm builds a minimum spanning tree by adding the cheapest edges that do not form a cycle.

23. **Kruskal algorithm is considered a ____.** *[nipu bhai mcq 177]*  
   (a) Greedy algorithm  
   (b) Brute force approach  
   (c) Two-pointer approach  
   (d) None of the above

   answer: a — Greedy algorithm
   explanation: Kruskal's algorithm always takes the cheapest safe edge next, which is a greedy choice.

24. **What happens if adding an edge creates a cycle in the spanning tree?** *[nipu bhai mcq 177]*  
   (a) The edge is added to the spanning tree  
   (b) The algorithm restarts  
   (c) The edge is discarded  
   (d) The edge's weight is increased

   answer: c — The edge is discarded
   explanation: A spanning tree must have no cycle, so an edge that would close a cycle is skipped.

25. **In BFS, what condition indicates the presence of a cycle in an undirected graph?** *[nipu bhai mcq 177]*  
   (a) If a node is visited twice during traversal.  
   (b) If the graph is connected.  
   (c) If the graph has more edges than vertices.  
   (d) If a node has no adjacent nodes.

   answer: a — If a node is visited twice during traversal.
   explanation: In an undirected graph, reaching an already visited node that is not the parent of the current node means there is a cycle.

26. **Fill in the blank: BFS is particularly useful for finding the ____ in an unweighted graph.** *[nipu bhai mcq 177]*  
   (a) Shortest path  
   (b) Longest path  
   (c) Minimal spanning tree  
   (d) Maximum flow

   answer: a — Shortest path
   explanation: BFS explores by levels, so the first time it reaches a node it has used the fewest edges: the shortest path in an unweighted graph.

27. **Which of the following is NOT an application of Breadth-First Search (BFS)?** *[nipu bhai mcq 177]*  
   (a) Shortest path finding in an unweighted graph  
   (b) Topological sorting in a directed acyclic graph  
   (c) Level order traversal of a binary tree  
   (d) Finding the minimum spanning tree

   answer: d — Finding the minimum spanning tree
   explanation: A minimum spanning tree is found with Prim's or Kruskal's algorithm, not BFS; the others are BFS applications (Kahn's topological sort uses a queue too).

28. **What is the primary purpose of the Floyd-Warshall algorithm?** *[nipu bhai mcq 177]*  
   (a) To find the shortest path from a single source to all other nodes  
   (b) To find the shortest path from a single source to a single destination  
   (c) To find the shortest paths between all pairs of nodes  
   (d) To find the longest paths between all pairs of nodes

   answer: c — To find the shortest paths between all pairs of nodes
   explanation: Floyd-Warshall computes the shortest path between every pair of vertices.

29. **Which algorithm is commonly used for finding the shortest path in a graph with negative edge weights?** *[nipu bhai mcq 177]*  
   (a) Dijkstra's Algorithm  
   (b) Bellman-Ford Algorithm  
   (c) Kruskal's Algorithm  
   (d) Prim's Algorithm

   answer: b — Bellman-Ford Algorithm
   explanation: Bellman-Ford relaxes all edges V − 1 times and works with negative weights, and it can also detect negative cycles.

30. **Prim's algorithm starts with an arbitrary vertex and grows the MST by adding the ____ edge that connects a vertex in the MST to a vertex outside the MST.** *[nipu bhai mcq 177]*  
   (a) Longest  
   (b) Shortest  
   (c) Heaviest  
   (d) Lightest

   answer: d — Lightest
   explanation: Prim's algorithm always adds the minimum-weight (lightest) edge that crosses from the tree to a vertex outside it.

31. **What is the time complexity of Kruskal's algorithm?** *[nipu bhai mcq 178]*  
   (a) O(log V)  
   (b) O(E log V)  
   (c) O(E$^2$)  
   (d) O(V log E)

   answer: b — O(E log V)
   explanation: Sorting the E edges dominates and takes O(E log E) = O(E log V).

32. **How many times the for loop in the Bellman Ford Algorithm gets executed?** *[nipu bhai mcq 179]*  
   (a) V times  
   (b) V-1  
   (c) E  
   (d) E-1

   answer: b — V-1
   explanation: A shortest path has at most V − 1 edges, so Bellman-Ford relaxes all edges V − 1 times.

33. **Prim's algorithm is also known as ______** *[nipu bhai mcq 179]*  
   (a) Dijkstra–Scholten algorithm  
   (b) Borůvka's algorithm  
   (c) Floyd–Warshall algorithm  
   (d) DJP Algorithm

   answer: d — DJP Algorithm
   explanation: Prim's algorithm was found by Jarník, Prim and Dijkstra, so it is also called the DJP algorithm.

34. **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Trees (MST) you can form?** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 8  
   (c) 16  
   (d) 1

   answer: c — 16
   explanation: K4 has 4^(4-2) = 16 spanning trees, and all of them are MSTs if all edge weights are equal.

35. **Undirected weighted graph: AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3. The weight of its minimum spanning tree is** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 13  
   (c) 12  
   (d) 11

   answer: d — 11
   explanation: Kruskal picks AC(1), BC(2), DE(3), BD(5) = 11.

36. **In the same graph (AB=4, AC=1, BC=2, BD=5, CD=8, CE=10, DE=3), the shortest distance from A to E is** *[nipu bhai mcq clouditorg exam]*  
   (a) 11  
   (b) 10  
   (c) 12  
   (d) 13

   answer: a — 11
   explanation: A → C → B → D → E = 1 + 2 + 5 + 3 = 11 (A → C → E also costs 11).

37. **Prim's algorithm with a binary heap and adjacency lists runs in** *[nipu bhai mcq clouditorg exam]*  
   (a) O(V³)  
   (b) O(E log V)  
   (c) O(V + E)  
   (d) O(E²)

   answer: b — O(E log V)
   explanation: Each edge may cause a heap decrease-key/insert costing O(log V).

38. **Kahn's algorithm for topological sorting repeatedly removes vertices with in-degree zero using a** *[nipu bhai mcq clouditorg exam]*  
   (a) Priority queue by weight  
   (b) Hash table of paths  
   (c) Queue  
   (d) Stack of edges

   answer: c — Queue
   explanation: Vertices with in-degree 0 are processed in queue order, giving O(V + E).

39. **Dijkstra's algorithm is used to find:** *[nipu bhai mcq clouditorg exam]*  
   (a) Maximum flow  
   (b) Topological order  
   (c) Minimum spanning tree  
   (d) Single-source shortest paths with non-negative weights

   answer: d — Single-source shortest paths with non-negative weights
   explanation: It computes the shortest paths from one source to all other vertices when edge weights are non-negative.

40. **Which is the odd one out?** *[nipu bhai mcq clouditorg exam]*  
   (a) Prim's minimum spanning tree algorithm  
   (b) Kruskal's minimum spanning tree algorithm  
   (c) Floyd-Warshall all-pairs shortest path algorithm  
   (d) Dijkstra's single-source shortest path algorithm

   answer: c — Floyd-Warshall all-pairs shortest path algorithm
   explanation: Floyd-Warshall uses dynamic programming. Prim's, Kruskal's and Dijkstra's algorithms are all greedy.

41. **What is the time complexity of depth-first search (DFS) on a graph stored as an adjacency list? (V = number of vertices, E = number of edges)** *[nipu bhai mcq clouditorg exam]*  
   (a) O(V)  
   (b) O(V + E)  
   (c) O(E)  
   (d) O(V × E)

   answer: b — O(V + E)
   explanation: DFS visits every vertex once and examines every edge once (twice for an undirected graph), so the total work is O(V + E).

42. **To run Dijkstra's shortest path algorithm on an unweighted graph in linear time, which data structure should be used?** *[nipu bhai mcq clouditorg exam]*  
   (a) Queue  
   (b) Stack  
   (c) Heap  
   (d) B-tree

   answer: a — Queue
   explanation: When every edge has the same weight, breadth-first search with a FIFO queue already processes vertices in order of distance, giving O(V + E). A heap (priority queue) is needed only for weighted graphs.

43. **Which algorithm is used to find shortest path in weighted graph without negative edges?** *[nipu bhai mcq clouditorg exam]*  
   (a) DFS  
   (b) BFS  
   (c) Dijkstra  
   (d) Prim

   answer: c — Dijkstra
   explanation: Dijkstra finds shortest paths when all edge weights are non-negative.

44. **Dijkstra's shortest path algorithm is NOT guaranteed to work correctly for graphs that contain:** *[nipu bhai mcq clouditorg exam]*  
   (a) Cycles  
   (b) Directed edges  
   (c) Negative weight edges  
   (d) Self-loops

   answer: c — Negative weight edges
   explanation: Dijkstra's algorithm assumes that once a node's shortest path is finalized, it cannot be improved. Negative weight edges can violate this assumption, leading to incorrect results.

45. **Which algorithm finds Minimum Spanning Tree?** *[nipu bhai mcq clouditorg exam]*  
   (a) Kruskal  
   (b) Dijkstra  
   (c) Bellman-Ford  
   (d) Floyd-Warshall

   answer: a — Kruskal
   explanation: Kruskal is a classic MST algorithm.

## Complexity & Analysis (43)

### Previous Year Questions (5)

1. **What is the time complexity of binary search?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) O(n)  
    খ) O(n^2)  
    গ) O(\log n)  
    ঘ) O(1)

    answer: গ — O(\log n)  
    explanation: Binary Search প্রতিটি ধাপে search space অর্ধেক করে ফেলে, তাই এর worst-case এবং average-case time complexity হলো $O(\log n)$।

2. **The time taken by NP-class sorting algorithm is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) O (1)  
   (b) O (log n)  
   (c) O(n²)  
   (d) O(n)

   answer: c — O(n²)  
   explanation: এই প্রশ্নের wording non-standard — sorting আসলে P class-এর (polynomial time-এ solve হয়)। Exam key অনুযায়ী উত্তর O(n²)। Complexity class সম্পর্কে মূল ধারণা: P = polynomial time-এ solve করা যায় এমন problems (easy), NP = polynomial time-এ verify করা যায় কিন্তু solve করা সহজ নাও হতে পারে, NP-Complete = সব NP problems এতে reduce হয় (TSP, 3-SAT, Graph Coloring), NP-Hard = NP-Complete-এর মতো কঠিন বা বেশি। Sorting (Bubble, Merge, Quick) সব P class — সহজে polynomial time-এ solve হয়।

3. **The Θ notation in asymptotic evaluation represents—** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Best case  
   b) Base case  
   c) Average case  
   d) Worst case

   answer: c — Average case  
   explanation: Asymptotic notation তিনটি: O (Big-O) = upper bound বা Worst case complexity, Ω (Omega) = lower bound বা Best case complexity, Θ (Theta) = tight bound যেখানে upper ও lower bound একই — এটি Average case represent করে বলে exam-এ ধরা হয়। Θ(f(n)) মানে algorithm টি ঠিক f(n) rate-এ grow করে — best case ও worst case উভয়ই f(n) growth দেয়। উদাহরণ: Merge sort Θ(n log n) কারণ best/average/worst সব case-ই n log n। Quick sort Θ(n²) worst case কিন্তু expected Θ(n log n) — তাই Quick sort-এর tight bound নেই।

4. **What is time complexity of Huffman coding?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) O(n)  
   B) O(n log n)  
   C) O(n (log n)²)  
   D) O(n²)

   answer: B — O(n log n)  
   explanation: Huffman Coding Algorithm-এর Time Complexity O(n log n) যেখানে n হলো unique character/symbol সংখ্যা। এটি min-heap (priority queue) ব্যবহার করে Huffman tree তৈরি করে: প্রতিটি step-এ সবচেয়ে কম frequency-র দুটি node extract করা হয় (O(log n) each) এবং নতুন combined node insert করা হয় (O(log n))। মোট n-1 টি iteration, প্রতিটি O(log n), তাই total O(n log n)। Greedy algorithm-এর উদাহরণ। Huffman tree-র optimality: এটি prove করা যায় যে এই greedy approach সবসময় minimum total encoding length (optimal prefix-free code) দেয়।

5. **Two main measures for the efficiency of an algorithm are?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
   A) Processor and memory  
   B) complexity and capacity  
   C) Time and space  
   D) Data and space

   answer: C — Time and space  
   explanation: Algorithm-এর efficiency দুটি মূল dimension দিয়ে পরিমাপ করা হয়: (১) Time Complexity — algorithm কতটুকু সময় নেয়, input size n-এর function হিসেবে express করা হয় Big-O notation-এ (যেমন O(n log n), O(n²)); (২) Space Complexity — algorithm কতটুকু memory ব্যবহার করে, auxiliary space সহ। এই দুটি প্রায়শই trade-off — বেশি memory ব্যবহার করলে সময় কমানো যায় (Dynamic Programming memoization) অথবা বেশি সময় নিয়ে memory বাঁচানো যায় (in-place algorithms)। "Processor" processing unit, "capacity" storage term — এরা algorithm efficiency measurement term নয়।

### Practice Questions (38)

1. **The Complexity of an algorithm depends upon ________** *[nipu bhai mcq 143]*  
   (a) Time only  
   (b) Space only  
   (c) Both Time and Space  
   (d) None of the mentioned

   answer: c — Both Time and Space
   explanation: Complexity is measured both as time (running time) and as space (memory used).

2. **Which of the following best describes time complexity?** *[nipu bhai mcq 144]*  
   (a) The amount of memory an algorithm uses.  
   (b) The number of lines of code in an algorithm.  
   (c) The rate at which the runtime of an algorithm grows as the input size increases.  
   (d) The actual execution time of an algorithm on a specific machine.

   answer: c — The rate at which the runtime of an algorithm grows as the input size increases.
   explanation: Time complexity describes how the running time grows as the input size n grows, independent of a particular machine.

3. **Which of the following case does not exist in complexity theory?** *[nipu bhai mcq 144]*  
   (a) Best case  
   (b) Worst case  
   (c) Average case  
   (d) Null case

   answer: d — Null case
   explanation: Complexity analysis uses best, worst and average cases; there is no "null case".

4. **The order of an algorithm that finds whether a given Boolean function of 'n' variables, produces a 1 is** *[nipu bhai mcq 145]*  
   (a) Constant  
   (b) Logarithmic  
   (c) Linear  
   (d) Exponential

   answer: d — Exponential
   explanation: In the worst case all 2ⁿ input combinations must be tried, which is exponential.

5. **The concept of order (Big O) is important because-** *[nipu bhai mcq 145]*  
   (a) It can be used to decide the best algorithm that solves a given problem  
   (b) It determines the maximum size of a problem that can be solved in a given amount of time  
   (c) it is the lower bound of the growth rate of algorithm  
   (d) Both (a) and (b) above

   answer: d — Both (a) and (b) above
   explanation: Big O lets us compare algorithms and estimate the largest input size solvable in a given time; it is an upper bound, not a lower bound.

6. **Consider the following two functions:** *[nipu bhai mcq 145]*  
   $$f(n) = \begin{cases} n^3, & \text{if } 0 \le n < 10{,}000 \\ n^2, & \text{otherwise} \end{cases}$$

   $$g(n) = \begin{cases} n, & \text{if } 0 \le n < 100 \\ n^2 + 5n, & \text{otherwise} \end{cases}$$

   Which of the following is/are true?

   1. f(n) is O(n³)

   2. g(n) is O(n³)

   3. O(f(n)) is same as O(g(n))

   4. g(n) is O(n²)

   (a) 3 and 4  
   (b) 1, 2 and 3  
   (c) 1, 2 and 4  
   (d) All of these

   answer: d — All of these
   explanation: For large n, f(n) = n² and g(n) = n² + 5n, so both are O(n²) and O(n³), and O(f(n)) = O(g(n)); all four statements hold.

7. **Suppose f, g, h, k: N→ N. If f= O(h) and g = O(k), then** *[nipu bhai mcq 145]*  
   (a) f+g= O(h+ k)  
   (b) fg = O(hk)  
   (c) Both (a) and (b) above  
   (d) None of the above

   answer: c — Both (a) and (b) above
   explanation: If f ≤ c₁h and g ≤ c₂k for large n, then f + g ≤ max(c₁, c₂)(h + k) and fg ≤ c₁c₂hk, so both hold.

8. **Each of the function $2^{\sqrt{n}}$ and $n^{\log n}$ has a growth rate....than that of any polynomial.** *[nipu bhai mcq 146]*  
   (a) Greater  
   (b) Less  
   (c) Equal to  
   (d) Uncertain

   answer: a — Greater
   explanation: Both 2^√n and n^(log n) grow faster than any nᶜ, because their exponents (√n and log² n in base 2) grow faster than c log n.

9. **Time complexity of an algorithm T(n), where n is the input size is given by** *[nipu bhai mcq 146]*  
   $$T(n) = T(n-1) + 1/n, \quad \text{if } n > 1$$

   $$= 1, \quad \text{otherwise}$$

   The order of this algorithm is

   (a) log n  
   (b) n  
   (c) n²  
   (d) nⁿ

   answer: a — log n
   explanation: Unrolling gives T(n) = 1 + 1/2 + 1/3 + … + 1/n, the harmonic series, which is Θ(log n).

10. **The recurrence relation:** *[nipu bhai mcq 146]*  
   T(1) = 2

   $T(n) = 3T\left(\frac{n}{4}\right) + n$, has the solution T(n) equal to

   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) None of these

   answer: a — O(n)
   explanation: By the Master theorem a = 3, b = 4: n^(log₄3) ≈ n^0.79 is smaller than f(n) = n, so T(n) = Θ(n).

11. **Solve the recurrence relation to find:** *[nipu bhai mcq 147]*  
   T(n), $T(n) = 4T\left(\frac{n}{2}\right) + n$

   (a) Θ(log₂n)  
   (b) Θ(n²)  
   (c) Θ(n² log₂n)  
   (d) None of these

   answer: b — Θ(n²)
   explanation: By the Master theorem a = 4, b = 2: n^(log₂4) = n² dominates f(n) = n, so T(n) = Θ(n²).

12. **Let T(n) be the function defined by T(1) = 1,** *[nipu bhai mcq 147]*  
   $T(n) = T\left(\frac{n}{2}\right) + \sqrt{n}$ for n≥2

   Which of the following statements is true?

   (a) T(n) = O(√n)  
   (b) T(n) = O(n)  
   (c) T(n) = O(log n)  
   (d) None of these

   answer: a — T(n) = O(√n)
   explanation: The sum √n + √(n/2) + √(n/4) + … is a geometric series with sum about 3.4√n, so T(n) = O(√n).

13. **Solve $T(n) = 4T\left(\frac{n}{2}\right) + n^2$** *[nipu bhai mcq 147]*  
   (a) Θ(n²)  
   (b) (n²log₂n)  
   (c) Θ(n²log₂n)  
   (d) None of these

   answer: b — (n²log₂n)
   explanation: By the Master theorem a = 4, b = 2: n^(log₂4) = n² equals f(n), so T(n) = Θ(n² log n) (options b and c state the same bound).

14. **Solve $T(n) = 2T\left(\frac{n}{2}\right) + n^3$** *[nipu bhai mcq 148]*  
   (a) Θ(n³)  
   (b) Θ (n³log₂n)  
   (c) Θ(nlogn₂n)  
   (d) None of these

   answer: a — Θ(n³)
   explanation: By the Master theorem a = 2, b = 2: n^(log₂2) = n is smaller than f(n) = n³, so T(n) = Θ(n³).

15. **Consider the following functions:** *[nipu bhai mcq 148]*  
   $f(n) = 3n^{\sqrt{n}}$

   $g(n) = 2^{\sqrt{n}\log_2 n}$

   h(n)= n!

   Which of the following is true?

   (a) h(n) is O(F(n))  
   (b) h(n) is O(F(n))  
   (c) g(n) is not O(F(n))  
   (d) f(n) is O(g(n))

   answer: d — f(n) is O(g(n))
   explanation: f(n) = 3n^√n = 3 · 2^(√n log₂ n) = 3g(n), so f(n) is O(g(n)).

16. **f(n) = 3n² + 4n+ 2 which will be the exact value for f(n)?** *[nipu bhai mcq 148]*  
   (a) θ(n²)  
   (b) O(n)  
   (c) O(n³)  
   (d) O(n4)

   answer: a — θ(n²)
   explanation: The highest-order term 3n² decides the growth, so f(n) = Θ(n²).

17. **Consider the following two functions:** *[nipu bhai mcq 148]*  
   $$g_1(n) = \begin{cases} n^3 & \text{for } 0 \le n \le 10{,}000 \\ n^2 & \text{for } n \ge 10{,}000 \end{cases}$$

   $$g_2(n) = \begin{cases} n & \text{for } 0 \le n \le 100 \\ n^3 & \text{for } n > 100 \end{cases}$$

   Which of the following is true?

   (a) g₁(n) is O(g₂ (n))  
   (b) g₁(n) is O(n³)  
   (c) g₂(n) is O(g₁ (n))  
   (d) g₂(n) is O(n)

   answer: a — g₁(n) is O(g₂ (n))
   explanation: For large n, g₁(n) = n² and g₂(n) = n³, and n² ≤ n³, so g₁(n) is O(g₂(n)).

18. **Which one of the following is true?** *[nipu bhai mcq 149]*  
   1. a.n = O(n²) (small oh) a≥0

   2. a.n²=O(n²) (big oh) a > 0

   3. a.n²≠ O(n²) (small oh) a > 0

   (a) Only 1 and 2 are correct  
   (b) Only 1 is correct  
   (c) 1 and 3 are correct only  
   (d) All are correct

   answer: d — All are correct
   explanation: a·n grows strictly slower than n², so a·n = o(n²); a·n² = O(n²) is true for any a > 0; and a·n² is not o(n²) because the ratio stays a. All three statements are correct.

19. **1. $\frac{1}{2}n^2 = \omega(n)$, 2. $\frac{1}{2}n^2 = \omega(n^2)$** *[nipu bhai mcq 149]*  
   Which of the following is true?

   (a) 1 is correct  
   (b) 2 is correct  
   (c) 1 and 2 both are correct  
   (d) None of these

   answer: a — 1 is correct
   explanation: n²/2 grows strictly faster than n, so it is ω(n); but n²/2 is not ω(n²) because the ratio stays 1/2.

20. **f(n) = O(g(n)) If and only if** *[nipu bhai mcq 149]*  
   (a) g(n) = O(f(n))  
   (b) g(n) = ω(f(n))  
   (c) g(n) = Ω(f(n))  
   (d) None of these

   answer: c — g(n) = Ω(f(n))
   explanation: f ≤ c·g for large n is the same as g ≥ (1/c)·f, so f = O(g) exactly when g = Ω(f).

21. **Let T(n) be the function defined by T(1)= 1, $T(n) = 2T\left(\left\lfloor\frac{n}{2}\right\rfloor\right) + \sqrt{n}$ for n≥2. Which of the following statements is true?** *[nipu bhai mcq 158]*  
   (a) T(n) = O(√n)  
   (b) T(n) = O(n)  
   (c) T(n) = O(log n)  
   (d) None of these

   answer: b — T(n) = O(n)
   explanation: By the Master theorem a = 2, b = 2: n^(log₂2) = n dominates f(n) = √n, so T(n) = Θ(n) = O(n).

22. **Consider the polynominal p(x) = a₀ + a₁x+a₂x²+a₃x³, where aᵢ≠ 0, ∀ᵢ. The minimum number of multiplications needed to evaluate p on an input x is** *[nipu bhai mcq 163]*  
   (a) 3  
   (b) 4  
   (c) 6  
   (d) 9

   answer: a — 3
   explanation: Horner's rule writes p(x) = a₀ + x(a₁ + x(a₂ + x·a₃)), which needs only 3 multiplications.

23. **Consider the following recurrence:** *[nipu bhai mcq 169]*  
   T(n) = 2T (√n)+1,T(1)=1

   Which one of the following is true?

   (a) T(n) Θ(log log n)  
   (b) T(n) = Θ(log n)  
   (c) T(n)=Θ(√n)  
   (d) T(n) = Θ(n)

   answer: b — T(n) = Θ(log n)
   explanation: Put n = 2^m: S(m) = 2S(m/2) + 1, which is Θ(m). Since m = log n, T(n) = Θ(log n).

24. **The time complexity of the following C function is (assume n > 0)** *[nipu bhai mcq 170]*  
   ```c
   int recursive (int n)
   {
       if (n == 1) return (1);
       else
       return (recursive (n – 1)+ recursive (n – 1));
   }
   ```

   (a) O(n)  
   (b) O(n logn)  
   (c) O(n$^2$)  
   (d) O(2$^n$)

   answer: d — O(2$^n$)
   explanation: Each call makes two calls on n − 1, so T(n) = 2T(n − 1) + 1, which gives O(2ⁿ).

25. **Consider the following algorithm for calculating the nth Fibonacci number: function fib(n): if n <= 1 return n else return fib(n-1) + fib(n-2). What is the time complexity of this algorithm?** *[nipu bhai mcq 174]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n$^2$)  
   (d) O(2$^n$)

   answer: d — O(2$^n$)
   explanation: Naive recursive Fibonacci recomputes the same values again and again; the call tree grows like 2ⁿ (more precisely about 1.618ⁿ).

26. **In Big O notation, what does O(log n) typically represent?** *[nipu bhai mcq 174]*  
   (a) The time complexity of binary search  
   (b) The time complexity of linear search  
   (c) The space complexity of sorting algorithms  
   (d) The space complexity of hashing

   answer: a — The time complexity of binary search
   explanation: Binary search halves the search range each step, so it needs about log n steps.

27. **The time complexity of f(n) = 3n² + 10n + 5 is** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³)  
   (b) Θ(n²)  
   (c) Θ(10n)  
   (d) Θ(n)

   answer: b — Θ(n²)
   explanation: The dominant term is n²; constants are ignored.

28. **The time complexity of: for (i = 1; i \< n; i \*= 2) { ... } is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(√n)  
   (c) O(log n)  
   (d) O(n log n)

   answer: c — O(log n)
   explanation: i doubles every iteration, so the loop runs about log₂ n times.

29. **The time complexity of: for (i = 1; i \<= n; i++) for (j = 1; j \<= n; j += i) { ... } is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n log n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n)

   answer: a — O(n log n)
   explanation: The inner loop runs n/i times, and n(1 + 1/2 + ... + 1/n) = O(n log n).

30. **Solve T(n) = 2T(n/2) + n².** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n² log n)  
   (d) Θ(n log n)

   answer: a — Θ(n²)
   explanation: n^(log₂ 2) = n grows slower than f(n) = n², so f(n) dominates.

31. **Solve T(n) = 4T(n/2) + n log n.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³)  
   (b) Θ(n² log n)  
   (c) Θ(n²)  
   (d) Θ(n log n)

   answer: c — Θ(n²)
   explanation: n log n is polynomially smaller than n^(log₂ 4) = n², so Θ(n²).

32. **Solve T(n) = 9T(n/3) + n^2.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n log n)  
   (c) Θ(n² log n)  
   (d) Θ(n³)

   answer: c — Θ(n² log n)
   explanation: Here n^(log_3 9) = n² matches f(n) = n², so the Master theorem gives Θ(n² log n).

33. **Solve T(n) = 3T(n/2) + n³.** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n³ log n)  
   (b) Θ(n²)  
   (c) Θ(n^1.58)  
   (d) Θ(n³)

   answer: d — Θ(n³)
   explanation: n^(log_2 3) ≈ n^1.58 is smaller than n³, so f(n) dominates: Θ(n³).

34. **Solve T(n) = 8T(n/2) + n².** *[nipu bhai mcq clouditorg exam]*  
   (a) Θ(n²)  
   (b) Θ(n³)  
   (c) Θ(n⁴)  
   (d) Θ(n² log n)

   answer: b — Θ(n³)
   explanation: n^(log_2 8) = n³ is larger than n², so T(n) = Θ(n³).

35. **An element of an array X is called a leader if it is greater than all elements to its right. The best algorithm to find all leaders** *[nipu bhai mcq clouditorg exam]*  
   (a) Solves it in linear time using a left-to-right pass  
   (b) Solves it in linear time using a right-to-left pass  
   (c) Solves it using divide and conquer in Θ(n log n) time  
   (d) Solves it in Θ(n²) time

   answer: b — Solves it in linear time using a right-to-left pass
   explanation: Scan from the right end while keeping the largest value seen so far. Any element greater than that maximum is a leader, and the maximum is then updated. One pass gives O(n).

36. **Consider this C fragment, where i, j and n are integers:** *[nipu bhai mcq clouditorg exam]*  
   ```c
   for (i = n, j = 0; i > 0; i /= 2, j += i);
   Let val(j) be the value of j after the loop ends. Which is true?
   ```
   (a) val(j) = Θ(log n)  
   (b) val(j) = Θ(√n)  
   (c) val(j) = Θ(n)  
   (d) val(j) = Θ(n log n)

   answer: c — val(j) = Θ(n)
   explanation: Each iteration halves i and then adds it to j, so j = n/2 + n/4 + n/8 + ... + 1, a geometric series just under n. The loop runs about log n times, but j sums the values of i, so val(j) = Θ(n).

37. **Which best describes time complexity?** *[nipu bhai mcq clouditorg exam]*  
   (a) The amount of memory used by an algorithm  
   (b) The number of steps an algorithm takes as input size increases  
   (c) The size of the input data  
   (d) The execution time in seconds

   answer: b — The number of steps an algorithm takes as input size increases
   explanation: Time complexity measures growth of operation count with input size.

38. **What is the time complexity of the nested for-loop code?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(n²)  
   (d) O(log n)

   answer: c — O(n²)
   explanation: The two nested loops each run n times, so the time complexity is O(n²).

## Dynamic Programming & Greedy (43)

### Previous Year Questions (7)

1. **Which one of the following algorithm design techniques is used in finding all pairs of shortest distances in a graph?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 28 (ET: BIBM)], [nipu bhai mcq 164]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Greedy  
   (d) Divide and Conquer

   answer: a — Dynamic programming  
   explanation: All-pairs shortest path বের করার জন্য Floyd-Warshall Algorithm ব্যবহার হয় যা Dynamic Programming-এর উপর ভিত্তি করে কাজ করে — এটি intermediate vertex k = 0 থেকে n-1 পর্যন্ত বিবেচনা করে dist[i][j] ক্রমাগত আপডেট করে: dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j])। প্রতিটি subproblem (i,j,k)-র সমাধান পূর্ববর্তী ছোট subproblem-এর ফলাফলের উপর নির্ভর করে — এটি DP-র hallmark। Greedy — Dijkstra (single source), Kruskal/Prim (MST); Divide and Conquer — Merge sort; Backtracking — N-Queens।

2. **Which of the following is an example of dynamic programming approach?** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Fibonacci Series  
   b) Tower of Hanoi  
   c) Dijkstra Shortest Path  
   d) None of the above

   answer: a — Fibonacci Series  
   explanation: Dynamic Programming (DP) দুটি মূল property-র উপর নির্ভর করে: (১) Overlapping Subproblems — একই subproblem বারবার solve করতে হয়, (২) Optimal Substructure — সমস্যার optimal solution ছোট subproblem-গুলোর optimal solution থেকে তৈরি। Fibonacci Series-এ F(n) = F(n-1) + F(n-2) — F(3) calculate করতে F(2) লাগে, F(4) calculate করতেও F(2) লাগে — এটি overlapping subproblem। DP-তে এই পুনরাবৃত্তি এড়াতে memoization (top-down) বা tabulation (bottom-up) ব্যবহার হয়। Tower of Hanoi recursion, Dijkstra greedy — উভয়ই DP নয়।

3. **Which algorithm used in memoization?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) Dynamic Programming  
   (b) Backtraking  
   (c) Static Programming  
   (d) Xtreme Programming

   answer: a — Dynamic Programming  
   explanation: Memoization হলো Dynamic Programming-এর top-down approach — যখন কোনো subproblem প্রথমবার solve করা হয়, তার result একটি cache (সাধারণত hash map বা array) -এ সংরক্ষণ করা হয়; পরবর্তীবার একই subproblem আসলে cache থেকে সরাসরি result নেওয়া হয়, পুনরায় compute করতে হয় না। এতে exponential recursive complexity polynomial-এ নামিয়ে আনা যায়। উদাহরণ: Fibonacci-র naive recursion O(2^n), memoization দিয়ে O(n)। Backtracking ভুল পথে গেলে ফিরে আসে, DP overlapping subproblems store করে।

4. **Which of the following is an example of dynamic programming approach?** *[NPCBL 2023 nipu bhai mcq 143]*  
   (a) Fibonacci series  
   (b) Tower of Hanoi  
   (c) Dijkstra sortest path  
   (d) None of this

   answer: a — Fibonacci series

5. **Which of the following technique uses memoization?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Greedy algorithms  
   b) Dynamic Programming  
   c) Divide and Conquer approach  
   d) None of them

   answer: b — Dynamic Programming  
   explanation: Dynamic Programming-এ memoization ব্যবহার করা হয় overlapping subproblems-এর পুনরাবৃত্তি এড়াতে — একবার compute করা result store করে পরে reuse করা হয়। DP-এর দুটি implementation: Top-down (Memoization) — recursive + cache, Bottom-up (Tabulation) — iterative + table fill। Greedy algorithm প্রতিটি step-এ locally optimal choice নেয়, কোনো backtrack বা store করে না। Divide and Conquer-এ subproblems independent (overlapping নয়) তাই memoization দরকার হয় না — Merge sort-এ একই subarray দুবার sort করা হয় না। "Memoization = DP" মনে রাখুন।

6. **An algorithm which is use previous step for calculation-** *[Combined 3 Bank Assistant Programmer 2018 compact it 230 (ET: N/A)]*  
   A) Brute force  
   B) divide and conquer  
   C) Dynamic programming  
   D) All the above

   answer: C — Dynamic programming  
   explanation: Dynamic Programming-এর মূল বৈশিষ্ট্য হলো এটি পূর্ববর্তী step বা subproblem-এর result ব্যবহার করে বর্তমান step calculate করে — এটিকে "using previously computed results" বলা হয়। উদাহরণ: DP table-এ dp[n] = dp[n-1] + dp[n-2] (Fibonacci), বা shortest path table-এ dist[i][j] পূর্ববর্তী dist values থেকে update হয়। Brute force সব possibilities exhaustively চেষ্টা করে (previous result store করে না), Divide and Conquer independent subproblems solve করে (previous results reuse করে না)। DP = "previous computed values store করে পরে use করা"।

7. **Dynamic programming approach is used to solve-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. Dijkstra Algorithm  
   b. Kruskal's Algorithm  
   c. Prim's Algorithm  
   d. None of these

   answer: d — None of these  
   explanation: Dijkstra, Kruskal ও Prim — তিনটিই Greedy Algorithm-এর উদাহরণ, Dynamic Programming নয়। Dijkstra: প্রতিটি step-এ সবচেয়ে কম distance-এর unvisited vertex বেছে নেয় (greedy choice), Kruskal: সবচেয়ে কম weight-এর edge cycle না করলে নেয় (greedy), Prim: current tree-র সাথে সবচেয়ে কম weight-এর edge যোগ করে (greedy)। Dynamic Programming shortest path algorithm: Floyd-Warshall (all-pairs) এবং Bellman-Ford (negative edges handle করে)। মনে রাখুন: "Dijkstra/Kruskal/Prim = Greedy; Floyd-Warshall/Bellman-Ford = DP"।

### Practice Questions (36)

1. **An algorithm which uses the past results and uses them to find the new results is ____** *[nipu bhai mcq 143]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Dynamic programming algorithms  
   (d) None of the mentioned

   answer: c — Dynamic programming algorithms
   explanation: Dynamic programming stores the results of sub-problems and reuses them to build new results.

2. **6 files F1, F2, F3, F4, F5 and F6 have 100, 200, 50, 80, 120, 150 records respectively. In what order should they be stored so as to optimize access. Assume each file is accessed with the same frequency.** *[nipu bhai mcq 161]*  
   (a) F3, F4, F1, F5, F6, F2  
   (b) F2, F6, F5, F1, F4, F3  
   (c) F1, F2, F3, F4, F5, F6  
   (d) Ordering is immaterial as all files are accessed with the same frequency.

   answer: a — F3, F4, F1, F5, F6, F2
   explanation: To minimise the average access time on sequential storage, store the smallest files first: 50, 80, 100, 120, 150, 200.

3. **Six files F1, F2, F3, F4, F5 and F6 have 100, 200, 50, 80, 120, 150 records respectively. In what order should they be stored so as to optimize access. Assume each file is accessed with the same frequency** *[nipu bhai mcq 170]*  
   (a) F3, F4, F1, F5, F6, F2  
   (b) F2, F6, F5, F1, F4, F3  
   (c) F1, F2, F3, F4, F5, F6  
   (d) Ordering is immaterial as all files are accessed with the same frequency.

   answer: a — F3, F4, F1, F5, F6, F2
   explanation: To minimise the average access time on sequential storage, store the smallest files first: 50, 80, 100, 120, 150, 200.

4. **The Knapsack Problem can be solved using which technique(s)?** *[nipu bhai mcq 174]*  
   (a) Dynamic Programming  
   (b) Greedy Algorithm  
   (c) Both a and b  
   (d) Backtracking only

   answer: c — Both a and b
   explanation: The 0/1 knapsack is solved by dynamic programming and the fractional knapsack by the greedy method.

5. **Which of the following problems is best solved using Dynamic Programming?** *[nipu bhai mcq 175]*  
   (a) Binary Search  
   (b) Fibonacci Sequence  
   (c) Kruskal's MST  
   (d) Depth First Search

   answer: b — Fibonacci Sequence
   explanation: Fibonacci has overlapping sub-problems (F(n−1) and F(n−2) share work), which DP solves in O(n).

6. **Dynamic Programming is mainly used when the problem has:** *[nipu bhai mcq 175]*  
   (a) Only Greedy choice property  
   (b) Only Optimal substructure  
   (c) Both Optimal substructure and Overlapping subproblems  
   (d) None of the above

   answer: c — Both Optimal substructure and Overlapping subproblems
   explanation: DP needs optimal substructure (the best answer is built from best sub-answers) and overlapping sub-problems (the same sub-problems repeat).

7. **Which of the following problems can be solved using Dynamic Programming?** *[nipu bhai mcq 175]*  
   (a) Longest Common Subsequence  
   (b) Matrix Chain Multiplication  
   (c) 0/1 Knapsack  
   (d) All of the above

   answer: d — All of the above
   explanation: LCS, matrix chain multiplication and 0/1 knapsack are all classic dynamic programming problems.

8. **Time complexity of Dynamic Programming solution for Matrix Chain Multiplication is:** *[nipu bhai mcq 175]*  
   (a) O(n$^2$)  
   (b) O(n$^3$)  
   (c) O(n log n)  
   (d) O(2$^n$)

   answer: b — O(n$^3$)
   explanation: The DP fills an n × n table, and each entry tries up to n split points, giving O(n³).

9. **Which of the following statements about DP is NOT true?** *[nipu bhai mcq 175]*  
   (a) DP can be implemented using recursion + memoization  
   (b) DP can be implemented using iterative tabulation  
   (c) DP is always faster than Greedy algorithms  
   (d) DP uses extra memory to save solutions to subproblems

   answer: c — DP is always faster than Greedy algorithms
   explanation: DP is not always faster than greedy; greedy algorithms are usually faster when they work, while DP uses more time and memory.

10. **Bellman-Ford Algorithm can be considered a DP algorithm because:** *[nipu bhai mcq 175]*  
   (a) It uses Greedy choices  
   (b) It solves subproblems and reuses solutions  
   (c) It only works with DAGs  
   (d) None of the above

   answer: b — It solves subproblems and reuses solutions
   explanation: Bellman-Ford builds the shortest paths using at most i edges from those using at most i − 1 edges, reusing earlier results.

11. **In Huffman coding, data in a tree always occur?** *[nipu bhai mcq 175]*  
   (a) roots  
   (b) leaves  
   (c) left sub trees  
   (d) right sub trees

   answer: b — leaves
   explanation: In a Huffman tree every symbol is stored at a leaf, so no code is a prefix of another.

12. **Which of the following algorithms is based on the Greedy method?** *[nipu bhai mcq 176]*  
   (a) Dijkstra's Algorithm  
   (b) Kruskal's Algorithm  
   (c) Prim's Algorithm  
   (d) All of the above

   answer: d — All of the above
   explanation: Dijkstra, Kruskal and Prim each make the best local choice at every step, so all are greedy algorithms.

13. **Huffman Coding is an example of which technique?** *[nipu bhai mcq 176]*  
   (a) Dynamic Programming  
   (b) Backtracking  
   (c) Greedy Algorithm  
   (d) Divide and Conquer

   answer: c — Greedy Algorithm
   explanation: Huffman coding repeatedly merges the two least frequent nodes, a greedy choice.

14. **Which problem CANNOT be solved using Greedy Algorithm always?** *[nipu bhai mcq 176]*  
   (a) Minimum Spanning Tree (MST)  
   (b) Fractional Knapsack Problem  
   (c) 0/1 Knapsack Problem  
   (d) Job Sequencing Problem

   answer: c — 0/1 Knapsack Problem
   explanation: Greedy by value/weight ratio can fail for 0/1 knapsack because items cannot be split; it needs dynamic programming.

15. **In Job Sequencing with Deadlines (Greedy), the main goal is to:** *[nipu bhai mcq 176]*  
   (a) Minimize the completion time  
   (b) Maximize profit  
   (c) Minimize number of jobs  
   (d) Minimize job deadlines

   answer: b — Maximize profit
   explanation: Each job gives a profit if finished before its deadline; the greedy method picks jobs to maximise the total profit.

16. **Which property is necessary for Greedy Algorithms to work correctly?** *[nipu bhai mcq 176]*  
   (a) Overlapping Subproblems  
   (b) Optimal Substructure + Greedy Choice Property  
   (c) Backtracking Property  
   (d) Divide and Conquer Property

   answer: b — Optimal Substructure + Greedy Choice Property
   explanation: Greedy works when a locally best choice can lead to a global optimum (greedy-choice property) and the optimum contains optimal sub-solutions (optimal substructure).

17. **The Fractional Knapsack Problem using Greedy method has time complexity:** *[nipu bhai mcq 176]*  
   (a) O(n log n)  
   (b) O(n$^2$)  
   (c) O(nW)  
   (d) O(2$^n$)

   answer: a — O(n log n)
   explanation: Sorting items by value/weight ratio takes O(n log n), and filling the knapsack then takes O(n).

18. **Which type of algorithm is Huffman Coding?** *[nipu bhai mcq 177]*  
   (a) Greedy  
   (b) Backtracking  
   (c) Divide and Conquer  
   (d) Dynamic Programming

   answer: a — Greedy
   explanation: Huffman coding always merges the two lowest-frequency nodes first, which is a greedy choice.

19. **Which of the following algorithms is the best approach for solving Huffman codes?** *[nipu bhai mcq 179]*  
   (a) exhaustive search  
   (b) greedy algorithm  
   (c) brute force algorithm  
   (d) divide and conquer algorithm

   answer: b — greedy algorithm
   explanation: Huffman coding is built with a greedy algorithm that merges the two least frequent nodes at each step.

20. **Activities (start, finish): (1,4), (3,5), (0,6), (5,7), (3,9), (5,9), (8,11), (6,10), (8,12), (2,14), (12,16). The maximum number of mutually compatible activities is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 4  
   (d) 6

   answer: c — 4
   explanation: Greedy by earliest finish picks (1,4), (5,7), (8,11), (12,16).

21. **Huffman coding is applied to frequencies a:5, b:9, c:12, d:13, e:16, f:45. The total weighted code length (sum of frequency x code length) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 232  
   (b) 210  
   (c) 245  
   (d) 224

   answer: d — 224
   explanation: Lengths: f=1, c=d=e=3, a=b=4, giving 45 + 36 + 39 + 48 + 20 + 36 = 224.

22. **Fractional knapsack: items (value, weight) = (60,10), (100,20), (120,30) and capacity 50. The maximum value is** *[nipu bhai mcq clouditorg exam]*  
   (a) 200  
   (b) 240  
   (c) 220  
   (d) 280

   answer: b — 240
   explanation: Take items 1 and 2 fully and 2/3 of item 3: 60 + 100 + 80 = 240.

23. **0/1 knapsack with the same items (60,10), (100,20), (120,30) and capacity 50 has maximum value** *[nipu bhai mcq clouditorg exam]*  
   (a) 220  
   (b) 160  
   (c) 180  
   (d) 240

   answer: a — 220
   explanation: The best subset is items 2 and 3: 100 + 120 = 220.

24. **Coins of {1, 3, 4} are available. The minimum number of coins needed to make 6 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 1  
   (b) 2  
   (c) 4  
   (d) 3

   answer: b — 2
   explanation: 3 + 3 = 6 uses only two coins, whereas the greedy choice (4+1+1) needs three.

25. **The length of the longest common subsequence of ABCBDAB and BDCABA is** *[nipu bhai mcq clouditorg exam]*  
   (a) 6  
   (b) 3  
   (c) 5  
   (d) 4

   answer: d — 4
   explanation: One LCS is BCBA (length 4).

26. **The minimum edit distance between "sunday" and "saturday" is** *[nipu bhai mcq clouditorg exam]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 5

   answer: b — 3
   explanation: Insert 'a' and 't', and replace 'n' with 'r'.

27. **The length of the longest increasing subsequence of 10, 9, 2, 5, 3, 7, 101, 18 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 3  
   (b) 5  
   (c) 6  
   (d) 4

   answer: d — 4
   explanation: For example 2, 3, 7, 18 (or 2, 5, 7, 101).

28. **Matrices A (10x20), B (20x30), C (30x40) are multiplied. The minimum number of scalar multiplications is** *[nipu bhai mcq clouditorg exam]*  
   (a) 24000  
   (b) 18000  
   (c) 20000  
   (d) 32000

   answer: b — 18000
   explanation: (AB)C costs 6000 + 12000 = 18000; A(BC) costs 24000 + 8000 = 32000.

29. **A problem has both optimal substructure and overlapping sub-problems. Which technique is most appropriate?** *[nipu bhai mcq clouditorg exam]*  
   (a) Divide and conquer  
   (b) Brute force  
   (c) Randomised algorithm  
   (d) Dynamic programming

   answer: d — Dynamic programming
   explanation: Overlapping sub-problems let DP store and reuse results; optimal substructure lets them be combined.

30. **You have coins of denominations 1, 3 and 4. A greedy algorithm always picks the largest coin that is not greater than the remaining sum. For which sum does the greedy algorithm give an optimal answer?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 6  
   (c) 14  
   (d) 100

   answer: d — 100
   explanation: 100 = 25 coins of 4, which is optimal. For 6, greedy uses 4+1+1 (3 coins) but 3+3 needs 2. For 10, greedy uses 4+4+1+1 (4 coins) but 4+3+3 needs 3. For 14, greedy uses 4+4+4+1+1 (5 coins) but 4+4+3+3 needs 4.

31. **Dijkstra's algorithm is a prime example of** *[nipu bhai mcq clouditorg exam]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Branch and bound  
   (d) Greedy algorithm

   answer: d — Greedy algorithm
   explanation: At each step Dijkstra's algorithm picks the unvisited vertex with the smallest known distance and never reconsiders that choice. Making the locally best choice at each stage is the greedy approach.

32. **What is the time complexity of Huffman Coding?** *[nipu bhai mcq clouditorg exam]*  
   (a) O(N)  
   (b) O(NlogN)  
   (c) O(N(logN)^2)  
   (d) O(N^2)

   answer: b — O(NlogN)
   explanation: Huffman coding uses a priority queue, leading to a complexity of O(N log N).

33. **Which algorithmic approach does the Floyd-Warshall algorithm use to find the all-pairs shortest path?** *[nipu bhai mcq clouditorg exam]*  
   (a) Greedy Method  
   (b) Divide and Conquer  
   (c) Dynamic Programming  
   (d) Backtracking

   answer: c — Dynamic Programming
   explanation: The Floyd-Warshall algorithm breaks the problem down into smaller subproblems and stores their results (tabulation), which is the core principle of Dynamic Programming.

34. **Which technique stores solutions of overlapping subproblems?** *[nipu bhai mcq clouditorg exam]*  
   (a) Greedy  
   (b) Backtracking  
   (c) Dynamic Programming  
   (d) Divide and Conquer

   answer: c — Dynamic Programming
   explanation: Dynamic Programming uses memoization/tabulation.

35. **What is the main idea of Dynamic Programming?** *[nipu bhai mcq clouditorg exam]*  
   (a) Divide problem into unrelated subproblems  
   (b) Solve problems using recursion only  
   (c) Solve overlapping subproblems and store results  
   (d) Use greedy choice at every step

   answer: c — Solve overlapping subproblems and store results
   explanation: DP stores solved overlapping subproblems to avoid recomputation.

36. **Which problem is typically solved using Dynamic Programming?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Search  
   (b) Merge Sort  
   (c) Fibonacci Series  
   (d) Linear Search

   answer: c — Fibonacci Series
   explanation: Fibonacci has overlapping subproblems, making DP effective.

## Algorithm Design Paradigms (37)

### Algorithm Design Paradigms (26)

#### Previous Year Questions (5)

1. **Which of the following belongs to the algorithm paradigm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Minimum & Maximum problem  
   (b) Knapsack problem  
   (c) Selection problem  
   (d) Merge sort

   answer: d — Merge sort  
   explanation: Algorithm paradigm হলো problem solve করার একটি সাধারণ কৌশল বা পদ্ধতি (যেমন Divide and Conquer, Greedy, Dynamic Programming)। Merge sort হলো Divide and Conquer paradigm-এর একটি concrete algorithm implementation। Option (a) Minimum & Maximum finding একটি problem, (b) Knapsack problem একটি optimization problem, (c) Selection problem-ও একটি problem — এরা সবাই problem, paradigm বা algorithm নয়। Algorithm paradigm-এর উদাহরণ: Divide and Conquer (Merge sort, Quick sort, Binary search), Greedy (Dijkstra, Kruskal, Huffman), Dynamic Programming (Floyd-Warshall, Fibonacci)।

2. **Quick sort algorithm is an example of –** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Greedy approach  
   (খ) Improved binary search  
   (গ) Dynamic programming  
   (ঘ) Divide and conquer

   answer: ঘ — Divide and conquer  
   explanation: Quick sort হলো Divide and Conquer paradigm-এর একটি উদাহরণ — (১) Divide: একটি pivot বেছে array-কে দুই ভাগে partition করা (pivot-এর বাম দিকে ছোট, ডান দিকে বড়), (২) Conquer: দুই অর্ধেককে recursively sort করা, (৩) Combine: কোনো extra step নেই। Greedy approach-এ প্রতিটি step-এ locally optimal choice নেওয়া হয় (যেমন Huffman, Dijkstra) — Quick sort locally optimal choice নেয় না। Dynamic Programming-এ overlapping subproblems এবং memoization থাকে — Quick sort-এ নেই। Divide and Conquer-এ subproblems independent (overlapping নয়)।

3. **Travelling Salesperson Problem is an example of-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) Polynomial time  
   (খ) NP Complete  
   (গ) NP  
   (ঘ) NP-Hard

   answer: ঘ — NP-Hard  
   explanation: Travelling Salesman Problem (TSP)-এর optimization version (সবচেয়ে ছোট tour খোঁজা) হলো NP-Hard। NP-Hard মানে এটি কমপক্ষে NP-Complete-এর মতো কঠিন কিন্তু নিজে NP-তে নাও থাকতে পারে। TSP-এর decision version ("cost ≤ k-এর কোনো tour আছে কি?") হলো NP-Complete (NP-Hard ও NP উভয়)। সহজ ব্যাখ্যা: TSP-র জন্য কোনো polynomial time algorithm জানা নেই, n বাড়লে complexity exponentially বাড়ে। Polynomial time = P class (সহজ সমাধানযোগ্য), NP = polynomial time-এ verify করা যায়, NP-Complete = NP-তে আছে ও NP-Hard, NP-Hard = সব NP problems এতে reduce করা যায়।

4. **Which of the following algorithms can not be designed without recursion?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) Fibonacci series  
   (খ) Tower of Hanoi  
   (গ) None of (ক) and (খ)  
   (ঘ) Both (ক) and (খ)

   answer: গ — None of (ক) and (খ)  
   explanation: যেকোনো recursive algorithm-কে iterative equivalently implement করা যায় — হয় explicit loop দিয়ে অথবা explicit stack data structure দিয়ে (কারণ recursion নিজেই call stack ব্যবহার করে)। Fibonacci series একটি simple loop দিয়ে: F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2) — prev ও curr variable রেখে iterate করলেই হয়। Tower of Hanoi-ও iterative করা যায় explicit stack দিয়ে (bit manipulation trick দিয়েও)। তাই "recursion ছাড়া করা যাবে না" এমন কোনো algorithm নেই — সব recursive algorithm-ই iterative equivalent আছে।

5. **Divide and Conquer method is used in-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
   a. Merge sort  
   b. Bubble sort  
   c. Quick sort  
   d. Both a & c

   answer: d — Both a & c  
   explanation: Merge sort এবং Quick sort উভয়ই Divide and Conquer paradigm ব্যবহার করে: Merge sort array-কে মাঝামাঝি দুই ভাগে divide করে, recursively sort করে, তারপর merge করে; Quick sort pivot দিয়ে partition করে (divide), recursively দুই অংশ sort করে। Bubble sort Divide and Conquer নয় — এটি iterative algorithm যা পাশাপাশি elements compare ও swap করে, কোনো divide step নেই। Divide and Conquer algorithms: Merge sort, Quick sort, Binary search, Strassen's matrix multiplication, Karatsuba multiplication।

#### Practice Questions (21)

1. **An algorithm in which we divide the problem into subproblems and then we combine the subsolutions to form a solution to is known as ____________** *[nipu bhai mcq 142]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Greedy Algorithm  
   (d) None of the mentioned

   answer: b — Divide and Conquer
   explanation: Divide and conquer splits a problem into sub-problems, solves them and combines the sub-solutions.

2. **An algorithm which tries all the possibilities until a satisfactory result is found and is generally time consuming ________** *[nipu bhai mcq 143]*  
   (a) Brute Force  
   (b) Divide and Conquer  
   (c) Dynamic programming algorithms  
   (d) None of the mentioned

   answer: a — Brute Force
   explanation: Brute force tries every possibility until it finds a solution, which is usually slow.

3. **For a recursive algorithm ________** *[nipu bhai mcq 143]*  
   (a) a base case is necessary and is solved without recursion.  
   (b) a base case is not necessary  
   (c) doesnot solve a base case directly  
   (d) none of the mentioned

   answer: a — a base case is necessary and is solved without recursion.
   explanation: Recursion must stop somewhere, so a base case that is solved directly (without recursion) is necessary.

4. **Match the following with respect to algorithm paradigms:** *[nipu bhai mcq 143]*  
   List-I

   A. Merge sort

   B. Huffman coding

   C. Optimal polygon triangulation

   D. Subset sum problem

   List-II

   1. Dynamic programming

   2. Greedy approach

   3. Divide and conquer

   4. Backtracking

   Codes:

   | | A | B | C | D |
   |---|---|---|---|---|
   | a) | 3 | 1 | 2 | 4 |
   | b) | 2 | 1 | 4 | 3 |
   | c) | 2 | 1 | 3 | 4 |
   | d) | 3 | 2 | 1 | 4 |

   answer: d
   explanation: Merge sort is divide and conquer (3), Huffman coding is greedy (2), optimal polygon triangulation is dynamic programming (1) and subset sum uses backtracking (4).

5. **Merge sort uses** *[nipu bhai mcq 157]*  
   (a) Divide and conquer strategy  
   (b) Backtracking approach  
   (c) Heuristic search  
   (d) Greedy approach

   answer: a — Divide and conquer strategy
   explanation: Merge sort divides the array into halves, sorts each half and merges them — divide and conquer.

6. **What is the main idea behind the Divide and Conquer approach?** *[nipu bhai mcq 159]*  
   (a) Iteratively solving a problem.  
   (b) Dividing a problem into smaller subproblems, solving them independently, and combining the solutions.  
   (c) Using a greedy approach to find the optimal solution.  
   (d) Sorting elements in ascending order.

   answer: b — Dividing a problem into smaller subproblems, solving them independently, and combining the solutions.
   explanation: Divide and conquer breaks a problem into smaller sub-problems, solves each one, and combines their answers.

7. **Which problem is NOT typically solved using Divide and Conquer?** *[nipu bhai mcq 160]*  
   (a) Quick Sort  
   (b) Linear Search  
   (c) Merge Sort  
   (d) Binary Search

   answer: b — Linear Search
   explanation: Linear search simply checks the elements one by one; it does not divide the problem.

8. **Divide and Conquer algorithms generally have which time complexity?** *[nipu bhai mcq 160]*  
   (a) O(n²)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(n!)

   answer: c — O(n log n)
   explanation: Typical divide and conquer algorithms such as merge sort split into halves and do linear work per level, giving O(n log n).

9. **What is a common disadvantage of Divide and Conquer algorithms?** *[nipu bhai mcq 160]*  
   (a) Simple implementation  
   (b) High memory usage for recursion  
   (c) Always unstable  
   (d) Cannot sort arrays

   answer: b — High memory usage for recursion
   explanation: Recursive calls use stack space and sometimes extra arrays, so memory use can be high.

10. **Algorithm design technique used in quick sort algorithm is** *[nipu bhai mcq 169]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Divide and conquer  
   (d) Greedy method

   answer: c — Divide and conquer
   explanation: Quick sort divides the array around a pivot and solves the parts recursively — divide and conquer.

11. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 171]*  
   List-I

   A. All pairs shortest path

   B. Quick sort

   C. Minimum weight spanning tree

   D. Connected Components

   List-II

   1. Greedy

   2. Depth-first search

   3. Dynamic programming

   4. Divide and conquer

   Codes:

   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | 2 | 4 | 1 | 3 |
   | (b) | 3 | 4 | 1 | 2 |
   | (c) | 3 | 4 | 2 | 1 |
   | (d) | 4 | 1 | 2 | 3 |

   answer: b
   explanation: All pairs shortest path uses dynamic programming (3), quick sort is divide and conquer (4), MST uses greedy (1), and connected components use DFS (2).

12. **Which of the following is NOT based on Divide and Conquer?** *[nipu bhai mcq 175]*  
   (a) Binary Search  
   (b) Strassen's Matrix Multiplication  
   (c) Euclidean Algorithm for GCD  
   (d) Dijkstra's Algorithm

   answer: d — Dijkstra's Algorithm
   explanation: Dijkstra's algorithm is a greedy algorithm; binary search, Strassen's method and (in its recursive form) Euclid's GCD reduce the problem into smaller parts.

13. **Strassen's Matrix Multiplication algorithm improves over classical matrix multiplication by:** *[nipu bhai mcq 175]*  
   (a) Using Greedy strategy  
   (b) Reducing number of recursive multiplications  
   (c) Avoiding recursion  
   (d) Using hashing

   answer: b — Reducing number of recursive multiplications
   explanation: Strassen's method multiplies 2×2 blocks with 7 recursive multiplications instead of 8, giving O(n^2.81) instead of O(n³).

14. **Which property makes a problem suitable for Divide and Conquer?** *[nipu bhai mcq 176]*  
   (a) Overlapping subproblems  
   (b) Subproblems can be solved independently  
   (c) Uses heuristic  
   (d) Always optimal solution

   answer: b — Subproblems can be solved independently
   explanation: Divide and conquer works when the sub-problems do not overlap and can be solved independently; overlapping sub-problems call for dynamic programming.

15. **Branch and Bound is mainly used for solving:** *[nipu bhai mcq 178]*  
   (a) Sorting problems  
   (b) Optimization problems  
   (c) String matching problems  
   (d) Graph traversal problems

   answer: b — Optimization problems
   explanation: Branch and bound searches for the best (minimum or maximum) solution and cuts off branches whose bound cannot beat the best found so far.

16. **Which of the following is typically solved using Branch and Bound?** *[nipu bhai mcq 178]*  
   (a) TSP (Travelling Salesman Problem)  
   (b) Minimum Spanning Tree  
   (c) Fibonacci Series  
   (d) DFS Traversal

   answer: a — TSP (Travelling Salesman Problem)
   explanation: TSP is an optimisation problem with a huge search space, which branch and bound prunes using cost bounds.

17. **What is the objective of tower of hanoi puzzle?** *[nipu bhai mcq 179]*  
   (a) To move all disks to some other rod by following rules  
   (b) To divide the disks equally among the three rods by following rules  
   (c) To move all disks to some other rod in random order  
   (d) To divide the disks equally among three rods in random order

   answer: a — To move all disks to some other rod by following rules
   explanation: The goal is to move the whole stack of disks to another rod, moving one disk at a time and never putting a larger disk on a smaller one.

18. **Which Divide and Conquer algorithm is used to multiply large numbers faster than O(n$^2$)?** *[nipu bhai mcq 179]*  
   (a) Rabin-Karp  
   (b) Karatsuba Algorithm  
   (c) Bellman-Ford  
   (d) Prim's Algorithm

   answer: b — Karatsuba Algorithm
   explanation: Karatsuba's algorithm multiplies two n-digit numbers with 3 half-size multiplications instead of 4, giving about O(n^1.585).

19. **Which algorithm uses divide and conquer?** *[nipu bhai mcq clouditorg exam]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

   answer: c — Merge sort
   explanation: Merge sort splits the list, sorts the parts and merges.

20. **The number of distinct solutions of the 6-Queens problem is** *[nipu bhai mcq clouditorg exam]*  
   (a) 10  
   (b) 2  
   (c) 4  
   (d) 92

   answer: c — 4
   explanation: The numbers of solutions for n = 4, 5, 6, 8 are 2, 10, 4, 92.

21. **Match algorithms with techniques: Prim, Floyd-Warshall, Mergesort, Hamiltonian circuit** *[nipu bhai mcq clouditorg exam]*  
   (a) P-ii, Q-iii, R-iv, S-i  
   (b) P-iii, Q-ii, R-i, S-iv  
   (c) P-i, Q-ii, R-iii, S-iv  
   (d) P-iii, Q-iv, R-i, S-ii

   answer: a — P-ii, Q-iii, R-iv, S-i
   explanation: Prim is Greedy, Floyd-Warshall is Dynamic Programming, Mergesort is Divide and Conquer, Hamiltonian is Backtracking.

### Algorithm Fundamentals & Definition (11)

#### Previous Year Questions (4)

1. **The step-by-step instruction that solve a problem is called:** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) an algorithm  
   B) a list  
   C) a plan  
   D) a sequential structure

   answer: A — an algorithm  
   explanation: Algorithm হলো একটি finite (সীমিত), well-defined (সুনির্দিষ্ট) step-by-step instruction-এর sequence যা একটি নির্দিষ্ট problem সমাধান করে বা computation সম্পন্ন করে। Algorithm-এর পাঁচটি মূল বৈশিষ্ট্য: (১) Input — কিছু input নেয়, (২) Output — অন্তত একটি output দেয়, (৩) Definiteness — প্রতিটি step স্পষ্টভাবে সংজ্ঞায়িত, (৪) Finiteness — সীমিত সংখ্যক step-এ শেষ হয়, (৫) Effectiveness — প্রতিটি step practical ও executable। "A list" শুধু তথ্যের সংকলন, "a plan" সুনির্দিষ্ট steps ছাড়া, "sequential structure" programming construct।

2. **The step by step instruction that solved a problem are called ________.** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of the above

   answer: A — An algorithm  
   explanation: Problem সমাধানের জন্য সুনির্দিষ্ট ধাপে ধাপে নির্দেশনার সমষ্টিকে Algorithm বলা হয়। Computer science-এ algorithm-কে বিভিন্নভাবে express করা যায়: Pseudocode (informal programming language), Flowchart (graphical representation), বা actual programming language-এ। বিখ্যাত algorithms: Euclidean GCD algorithm (খ্রিস্টপূর্ব ৩০০ — ইতিহাসের প্রথম algorithm-গুলোর একটি), Bubble sort, Dijkstra's shortest path। "Algorithm" নামটি এসেছে পারস্য গণিতবিদ Al-Khwarizmi-এর নাম থেকে।

3. **The step by step instructions that solve a problem are called?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of them

   answer: A — An algorithm  
   explanation: Algorithm হলো একটি finite sequence of well-defined, computer-implementable instructions যা একটি নির্দিষ্ট computation বা problem সমাধান করে। একটি ভালো algorithm হতে হলে: correct (সঠিক output দেয়), efficient (time ও space কম লাগে), ও clear (সুবোধ্য)। Algorithm analysis করতে Big-O notation ব্যবহার করা হয় যা worst case complexity express করে। Programming এর মূল ভিত্তি হলো algorithm — যেকোনো program লেখার আগে algorithm design করা হয়।

4. **What is the name given to the sequence of steps which a computer follows?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Instructions  
   b. Algorithms  
   c. Flowcharts  
   d. Debugging

   answer: b — Algorithms  
   explanation: Computer যে sequence of steps follow করে problem সমাধান করে তাকে Algorithm বলে। Instructions হলো individual একটি নির্দেশনা, algorithm হলো সেই instructions-এর ordered sequence। Flowchart হলো algorithm-কে graphically diagram আকারে represent করার পদ্ধতি (diamond = decision, rectangle = process, oval = start/end) — এটি algorithm-এর visual representation, algorithm নিজে নয়। Debugging হলো program-এর error খোঁজা ও ঠিক করার প্রক্রিয়া। Algorithm = "what to do and in what order"।

#### Practice Questions (7)

1. **The word ____________comes from the name of a Persian mathematician Abu Ja'far Mohammed ibn-i Musa al Khowarizmi.** *[nipu bhai mcq 142]*  
   (a) Flowchart  
   (b) Flow  
   (c) Algorithm  
   (d) Syntax

   answer: c — Algorithm
   explanation: The word "algorithm" comes from the name of the Persian mathematician al-Khwarizmi.

2. **An Algorithm is ____________** *[nipu bhai mcq 142]*  
   (a) A procedure for solving a problem  
   (b) A problem  
   (c) A real life mathematical problem  
   (d) None of the mentioned

   answer: a — A procedure for solving a problem
   explanation: An algorithm is a finite, step-by-step procedure for solving a problem.

3. **Which category does the Euclidean Algorithm for GCD fall under?** *[nipu bhai mcq 177]*  
   (a) Graph Algorithm  
   (b) Mathematical Algorithm  
   (c) Greedy Algorithm  
   (d) Divide and Conquer

   answer: b — Mathematical Algorithm
   explanation: Euclid's algorithm finds the GCD with the rule gcd(a, b) = gcd(b, a mod b), a number-theory (mathematical) algorithm.

4. **Which of the following is a characteristic of an efficient algorithm?** *[nipu bhai mcq 178]*  
   (a) Uses minimal CPU time  
   (b) Uses minimal memory  
   (c) Is easy to implement  
   (d) All of the above

   answer: d — All of the above
   explanation: An efficient algorithm uses little time and memory and should also be practical to implement.

5. **What is the primary purpose of pseudo code?** *[nipu bhai mcq 178]*  
   (a) To document algorithms in natural language  
   (b) To compile and execute algorithms  
   (c) To debug code  
   (d) To optimize algorithms

   answer: a — To document algorithms in natural language
   explanation: Pseudo code describes an algorithm's steps in plain, language-like form so people can read it; it is not compiled or run.

6. **Euclid's algorithm is used for finding ______** *[nipu bhai mcq 179]*  
   (a) GCD of two numbers  
   (b) GCD of more than three numbers  
   (c) LCM of two numbers  
   (d) LCM of more than two numbers

   answer: a — GCD of two numbers
   explanation: Euclid's algorithm computes the greatest common divisor of two numbers by repeated division (gcd(a, b) = gcd(b, a mod b)).

7. **Which of the following counts the number of integers between 1 and N, which are relatively prime to N?** *[nipu bhai mcq 179]*  
   (a) Euler's totient function  
   (b) Catalan numbers  
   (c) Factorial of a number  
   (d) Fibonacci series

   answer: a — Euler's totient function
   explanation: Euler's totient function φ(N) counts the integers from 1 to N that are coprime to N.

## Searching Algorithms (34)

### Previous Year Questions (21)

1. **Which searching algorithm requires sorted data?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Linear  
    খ) Binary  
    গ) Sequential  
    ঘ) Hash

    answer: খ — Binary  
    explanation: `Binary Search` অ্যালগরিদম কাজ করার জন্য ডেটা অবশ্যই আগে থেকে sorted (সাজানো) থাকতে হয়। Linear বা Sequential search unsorted ডেটাতেও কাজ করে।

2. **Which one is an example of a palindrome?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Argentina  
    খ) Brazil  
    গ) 1234321  
    ঘ) 1024

    answer: গ — 1234321  
    explanation: যে শব্দ বা সংখ্যা সামনে থেকে ও পেছন থেকে পড়লে একই থাকে তাকে palindrome বলে। `1234321` উল্টো করে লিখলেও `1234321` হয়, তাই এটি একটি palindrome।

3. **What are the advantages of Linear Search over Binary Search?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*  
   (a) The array is ordered.  
   (b) Less number of comparison  
   (c) less time and space complexity  
   (d) Linear search can be used irrespective of whether the array is sorted or not

   answer: d — Linear search can be used irrespective of whether the array is sorted or not  
   explanation: Linear search-এর সবচেয়ে বড় সুবিধা হলো এটি sorted এবং unsorted উভয় প্রকার list-এ কাজ করে — কোনো pre-condition নেই। Binary search ব্যবহার করতে হলে অবশ্যই data আগে sort করা থাকতে হবে, যদি data unsorted হয় তাহলে Binary search প্রযোজ্য নয়। Linear search O(n) হলেও, যদি data unsorted থাকে বা একবারই search করতে হয় তাহলে sort (O(n log n)) করে তারপর Binary search করার চেয়ে সরাসরি Linear search করা বেশি দক্ষ। এছাড়া Linked list-এ Binary search কার্যকর নয় কারণ random access নেই, কিন্তু Linear search সেখানেও কাজ করে।

4. **Linear search is also called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) Random Search  
   b) Sequential search  
   c) Perfect search  
   d) None

   answer: b — Sequential search  
   explanation: Linear search-কে Sequential search বলা হয় কারণ এটি list-এর প্রথম element থেকে শুরু করে একে একে (sequentially) প্রতিটি element পরীক্ষা করে লক্ষ্য element খোঁজে। যদি element খুঁজে পায় তাহলে সেই position return করে, না পেলে শেষ পর্যন্ত গিয়ে "not found" জানায়। এর Time Complexity: Best case O(1) (প্রথম element-এই পেলে), Worst case O(n) (শেষে আছে বা নেই), Average case O(n/2) = O(n)। Space Complexity O(1)। এটি sorted বা unsorted যেকোনো data structure-এ কাজ করে এবং implementation সহজ।

5. **Which of the following is not the required condition for a binary search algorithm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) The list must be sorted  
   (b) There should be direct access to the middle element in any sub list  
   (c) There must be a mechanism to delete and/or insert elements in the list.  
   (d) Number values should only be present

   answer: c — There must be a mechanism to delete and/or insert elements in the list  
   explanation: Binary search-এর জন্য দুটি মূল শর্ত: (১) List অবশ্যই sorted থাকতে হবে — কারণ এটি middle element-এর সাথে তুলনা করে সিদ্ধান্ত নেয় কোন অর্ধেকে যাবে, (২) Middle element-এ direct (random) access থাকতে হবে — তাই array-এ ভালো কাজ করে কিন্তু Linked list-এ কম কার্যকর। Insert/Delete mechanism Binary search-এর কোনো requirement নয় — এটি শুধু read/search করে, কোনো modification করে না। Option (d) ভুল কারণ Binary search numbers ছাড়াও যেকোনো comparable data-তে কাজ করে (যেমন: strings alphabetically sorted হলে)।

6. **What is the worst case time complexity of linear search algorithm?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) O(1)  
   (খ) O(n)  
   (গ) O(log n)  
   (ঘ) O(n²)

   answer: খ — O(n)  
   explanation: Linear search-এর Worst case হলো যখন target element list-এর একদম শেষে থাকে অথবা list-এ মোটেও নেই — তখন সবগুলো n টি element পরীক্ষা করতে হয়, তাই Worst case Time Complexity O(n)। Best case O(1) (প্রথম element-এই পাওয়া গেলে), Average case O(n/2) = O(n)। Space complexity O(1) কারণ কোনো extra memory লাগে না। Binary search-এর Worst case O(log n), তাই Binary search Linear search-এর চেয়ে দ্রুত — কিন্তু sorted data-র শর্ত আছে। যদি "unsorted data, একটিমাত্র search" বলে, তাহলে Linear search-ই একমাত্র option।

7. **Which of the following search algorithm requires less memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*  
   (ক) Optimal Search  
   (খ) Breadth-First Search  
   (গ) Depth First Search  
   (ঘ) Linear Search

   answer: গ — Depth First Search  
   explanation: DFS (Depth First Search) BFS-এর চেয়ে কম memory ব্যবহার করে কারণ DFS শুধু current path (root থেকে current node পর্যন্ত) stack-এ রাখে — এর Space Complexity O(d) যেখানে d হলো graph-এর depth বা height। BFS-এ পুরো current level-এর সব nodes queue-এ রাখতে হয় — wide graph-এ এটি exponentially বড় হয়ে O(w) space নেয় যেখানে w হলো সর্বোচ্চ width। উদাহরণ: binary tree-তে DFS স্ট্যাকে সর্বোচ্চ O(h) nodes থাকে কিন্তু BFS-এ leaf level-এ n/2 nodes queue-এ থাকতে পারে। তাই "less memory = DFS"।

8. **Which searching algorithm can take O (1) time to find a data from a list?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Tree search  
   b) Linear Search  
   c) Binary Search  
   d) Hashing

   answer: d — Hashing  
   explanation: Hashing একমাত্র searching technique যা Average case-এ O(1) সময়ে data খুঁজে পায়। Hash function ইনপুট key-কে directly একটি array index-এ map করে — কোনো comparison বা traversal ছাড়াই সরাসরি সেই slot-এ যাওয়া যায়। উদাহরণ: dictionary বা Python-এর dict, Hash table। Collision (দুটি key একই slot-এ) হলে worst case O(n) হতে পারে কিন্তু average case O(1)। Linear search O(n), Binary search O(log n), Tree search O(log n) — কেউই O(1) দিতে পারে না। মনে রাখুন: "O(1) search = Hashing"।

9. **In binary search, what is the average number of comparison required for search an element in a list if the number of elements is n–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) 2/n  
   b) n  
   c) log2n  
   d) n - 1

   answer: c — log2n  
   explanation: Binary search প্রতিটি comparison-এ search space অর্ধেক করে দেয় — প্রথম comparison-এ n element → n/2, দ্বিতীয়তে → n/4, ... এভাবে k-তম comparison-এ n/2^k element থাকে। যখন 1 টি element বাকি থাকে: n/2^k = 1 → k = log₂n। তাই Average এবং Worst case উভয়েই প্রায় log₂n comparison লাগে। উদাহরণ: 1024 element-এ Binary search সর্বোচ্চ log₂1024 = 10 comparison করে, কিন্তু Linear search 1024 comparison করতে পারে। এই লগারিদমিক growth-ই Binary search-কে large data-তে এত efficient করে।

10. **The Average-case Time Complexity of the binary search algorithm is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) O(n/2 logn)  
   (b) O(n log n)  
   (c) O(log n)  
   (d) O(1)

   answer: c — O(log n)  
   explanation: Binary search-এর Time Complexity তিনটি case-এ: Best case O(1) (target প্রথম middle-এ পাওয়া গেলে), Average case O(log n) এবং Worst case O(log n) — average ও worst case একই কারণ প্রতিটি comparison-এ exactly অর্ধেক search space বাদ পড়ে। Space Complexity O(1) iterative version-এ, O(log n) recursive version-এ (call stack)। Binary search শুধুমাত্র sorted, random access collection-এ কাজ করে। n = 1,000,000-এ Binary search log₂(10⁶) ≈ 20 comparison, Linear search 500,000 average comparison — পার্থক্য বিশাল।

11. **The binary search algorithm is used to search for a given item when items are sorted. If the number of items is 1 million, which of the following is the closest to the maximum number of comparisons required to find the item.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) 15  
   (b) 20  
   (c) 25  
   (d) 30

   answer: b — 20  
   explanation: Binary search-এর maximum comparisons = ⌈log₂n⌉। n = 1,000,000 হলে: log₂(1,000,000) = log₂(10⁶) = 6 × log₂(10) = 6 × 3.3219 ≈ 19.93 ≈ 20। তাই সর্বোচ্চ ২০টি comparison লাগবে। এটি Binary search-এর শক্তি প্রমাণ করে — ১ মিলিয়ন ডেটা থেকেও মাত্র ২০ বার তুলনা করে যেকোনো element খোঁজা যায়। তুলনামূলকভাবে Linear search-এ worst case ১,০০০,০০০ comparison লাগত। 2^20 = 1,048,576 > 1,000,000 — এই হিসেবটি মনে রাখলে log₂(10⁶) ≈ 20 সহজে মনে থাকবে।

12. **Suppose you searching student data using student number as the key. Which of following arrangement of the student data is suited for binary search?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 85 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
    a. Student data are arranged in the positions indicated by the student numbers hash values.  
    b. Student data are arranged randomly irrespective of the student numbers.  
    c. Student data are arranged in ascending order of student numbers.  
    d. Student data are arranged in the order of the cell addresses of the student numbers' locations.

    answer: c — Student data are arranged in ascending order of student numbers  
    explanation: Binary search-এর একমাত্র mandatory condition হলো data অবশ্যই search key অনুযায়ী sorted থাকতে হবে। student number (key) অনুযায়ী ascending order-এ arranged থাকলে Binary search কাজ করতে পারবে — middle student number-এর সাথে target compare করে বাম বা ডান অর্ধেকে যাবে। Random arrangement-এ Binary search কাজ করে না। Hash value-অনুযায়ী arrangement Hash table structure, sorted order নয়। Cell address-অনুযায়ী arrangement এও sorted binary key নয়। মনে রাখুন: "Binary search = sorted data অবশ্যই"।

13. **Which of the following operations is not O(1) for an array of sorted data. You may assume that array elements are distinct.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)]*  
    a. Find the ith largest element  
    b. Delete an element  
    c. Find the ith smallest element  
    d. All of the above

    answer: b — Delete an element  
    explanation: Sorted array-এ: (১) i-th smallest element = A[i-1] — O(1) direct index access, (২) i-th largest element = A[n-i] — O(1) direct index access, কারণ sorted হওয়ায় position থেকে সরাসরি বলা যায়। কিন্তু Delete operation O(1) নয় — array থেকে element মুছলে পরবর্তী সব elements একধাপ বামে shift করতে হয় (sorted order বজায় রাখতে), যার Time Complexity O(n)। এটি array-র fundamental limitation — search দ্রুত, কিন্তু insertion/deletion ধীর। Linked list-এ deletion O(1) কিন্তু random access O(n)।

14. **The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)]*  
    a. Θ(n)  
    b. Θ(log n)  
    c. Θ(log*n)  
    d. Θ(1)

    answer: b — Θ(log n)  
    explanation: Sorted array-এ কোনো element n/2 এর বেশি বার থাকলে সে অবশ্যই middle position n/2-তে থাকবে (pigeonhole principle)। তাই: (১) A[n/2] check করো এটি candidate কিনা — O(1), (২) Binary search দিয়ে এই candidate-এর প্রথম occurrence খোঁজো — O(log n), (৩) Binary search দিয়ে শেষ occurrence খোঁজো — O(log n), (৪) count = (last - first + 1) > n/2 কিনা confirm করো। মোট complexity Θ(log n)। Linear scan (Θ(n)) করার দরকার নেই কারণ sorted array-র structure exploit করা যাচ্ছে।

15. **The average number of key comparisons done in a successful sequential search in a list of length n, it is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 204 (ET: AUST)]*  
    A) log n  
    B) (n+1)/2  
    C) (n-1)/2  
    D) n/2

    answer: B — (n+1)/2  
    explanation: Successful sequential (linear) search-এ target element list-এর 1st, 2nd, ... n-th যেকোনো position-এ সমান সম্ভাবনায় থাকতে পারে। যদি element position 1-এ থাকে: 1 comparison, position 2-এ: 2 comparison, ... position n-এ: n comparison। Average = (1+2+3+...+n)/n = n(n+1)/2 ÷ n = (n+1)/2। উদাহরণ: n=10 হলে average = (10+1)/2 = 5.5 comparison। Option (n-1)/2 হবে যদি element সবসময় পাওয়া না-ও যেতে পারে, আর n/2 হলো approximation — exact answer (n+1)/2।

16. **The order of the binary search algorithm is** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 151]*  
   (a) n  
   (b) n²  
   (c) nlog(n)  
   (d) log(n)

   answer: d — log(n)

17. **The complexity of Binary search algorithm is-** *[Combined Bank Senior Officer (IT) 2018 compact it 221 (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 compact it 235 (ET: N/A)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

    answer: B — O(log n)  
    explanation: Binary search প্রতিটি step-এ search space অর্ধেক করে দেয় বলে এর Time Complexity O(log n) — এটি logarithmic growth। log₂n মানে n দুই দিয়ে কতবার ভাগ করলে 1 পাওয়া যায়। উদাহরণ: n=1000 → log₂1000 ≈ 10, n=1000000 → log₂1000000 ≈ 20। এটি searching algorithm-গুলোর মধ্যে (Hashing বাদে) সবচেয়ে দ্রুত — O(n) Linear search এর চেয়ে much faster। মনে রাখুন: Binary search = O(log n) time, O(1) space (iterative)।

18. **The time complexity of binary search is -----** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*  
    A) constant  
    B) quadratic  
    C) exponent  
    D) logarithmic

    answer: D — logarithmic  
    explanation: Binary search-এর Time Complexity O(log n) — এটি logarithmic growth যা প্রতিটি step-এ problem size অর্ধেক হওয়ার ফলাফল। বিভিন্ন complexity শ্রেণী: Constant O(1), Logarithmic O(log n), Linear O(n), Linearithmic O(n log n), Quadratic O(n²), Exponential O(2^n)। Binary search logarithmic তাই n বড় হলেও খুব দ্রুত — n = 10⁹ হলেও মাত্র log₂(10⁹) ≈ 30 steps। Quadratic (n²) হলে 10⁹ data-তে 10¹⁸ operations লাগত যা impractical। Logarithmic হলো search algorithms-এর জন্য excellent complexity।

19. **When the linear search used?** *[Combined 3 Bank Assistant Programmer 2018 compact it 233 (ET: N/A)]*  
    A) When the list has only few elements.  
    B) When performing a single search in an unordered list  
    C) Used all the time  
    D) When the list has only a few elements and when performing a single search in an unordered list

    answer: D — When the list has only a few elements and when performing a single search in an unordered list  
    explanation: Linear search দুটি ক্ষেত্রে সবচেয়ে উপযুক্ত: (১) List ছোট হলে — ছোট list-এ O(n) এবং O(log n) practical পার্থক্য নগণ্য, তাই sort করার overhead নেওয়ার কোনো কারণ নেই, (২) Unsorted list-এ একটিমাত্র search করতে হলে — Binary search-এর জন্য আগে sort (O(n log n)) করতে হবে কিন্তু একটিমাত্র search-এর জন্য এই overhead ন্যায়সঙ্গত নয়, সরাসরি Linear search O(n)-এ করা বেশি দক্ষ। তাই option A ও B উভয়ই সঠিক, তাই সবচেয়ে complete answer D।

20. **Binary search worst time complexity is-** *[DESCO Assistant Engineer (CSE) 2016 compact it 256 (ET: N/A)]*  
    a. O(n)  
    b. O(log n)  
    c. O(1)  
    d. O(n²)

    answer: b — O(log n)  
    explanation: Binary search-এর Worst case হলো যখন target element list-এ নেই বা একদম শেষ element হয় — তখনও সর্বোচ্চ ⌈log₂n⌉ comparison লাগে। প্রতিটি comparison-এ search space অর্ধেক হয়, তাই worst case-এও O(log n) ছাড়িয়ে যায় না। Linear search-এর worst case O(n) কারণ সব n element চেক করতে হয়। Binary search-এর O(log n) worst case guarantee করে যা এটিকে large sorted dataset-এ ideal করে। O(1) তখনই হত যদি সবসময় প্রথম middle-এই element পাওয়া যেত (best case)।

21. **For s sorted linear array, which is the fastest algorithm to find the location?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
    a. Linear search  
    b. Binary search  
    c. Quick search  
    d. Selection search

    answer: b — Binary search  
    explanation: Sorted array-এ সবচেয়ে দ্রুত search algorithm হলো Binary search — O(log n) complexity। Sorted থাকলে Binary search তার sorted structure exploit করে প্রতিটি comparison-এ অর্ধেক data বাদ দিতে পারে, যা Linear search O(n)-এর চেয়ে অনেক দ্রুত। "Quick search" এবং "Selection search" সুনির্দিষ্ট standard searching algorithm নয়। Hashing O(1) দেয় কিন্তু সেটি এই অপশনে নেই। মনে রাখুন: "Sorted array + search = Binary search সবচেয়ে দ্রুত"।

### Practice Questions (13)

1. **Where is linear searching used?** *[nipu bhai mcq 150]*  
   (a) Used all the time  
   (b) When the list has only a few elements  
   (c) When performing a single search in an unordered list  
   (d) When the list has only a few elements and when performing a single search in an unordered list

   answer: d — When the list has only a few elements and when performing a single search in an unordered list
   explanation: Linear search suits a short list, or a single search in an unsorted list where sorting first would cost more.

2. **The recurrence relation that arises in relation with the complexity of binary search is** *[nipu bhai mcq 151]*  
   (a) T(n) = T(n/2)+k, where k is a constant  
   (b) T(n) = 2T(n/2)+k, where k is a constant  
   (c) T(n) = T(n/2) + log(n)  
   (d) T(n) = T(n/2) + n

   answer: a — T(n) = T(n/2)+k, where k is a constant
   explanation: Binary search does a constant amount of work and then searches one half: T(n) = T(n/2) + k.

3. **Which of the following searching algorithm is fastest?** *[nipu bhai mcq 154]*  
   (a) binary search  
   (b) linear search  
   (c) jump search  
   (d) all are equally fast

   answer: a — binary search
   explanation: Binary search is O(log n), faster than jump search O(√n) and linear search O(n).

4. **Which of the following is the average number of key comparisons done by sequential search in the successful case?** *[nipu bhai mcq 155]*  
   (a) $\frac{(n+1)}{2}$  
   (b) $\frac{n}{2}$  
   (c) (n + 1)  
   (d) 2n

   answer: a — $\frac{(n+1)}{2}$
   explanation: The target is equally likely at positions 1…n, so the average number of comparisons is (1 + 2 + … + n)/n = (n + 1)/2.

5. **The average successful search time taken by balanced binary search on a sorted array of 10 items is** *[nipu bhai mcq 159]*  
   (a) 2.6  
   (b) 2.7  
   (c) 2.8  
   (d) 2.9

   answer: d — 2.9
   explanation: In a balanced search tree of 10 items: 1 item at 1 comparison, 2 at 2, 4 at 3, 3 at 4. (1 + 4 + 12 + 12)/10 = 2.9.

6. **The searching technique in which there are no unnecessary comparisons is called.** *[nipu bhai mcq 159]*  
   (a) Binary searching  
   (b) Sequential searching  
   (c) Hashing  
   (d) None of these

   answer: c — Hashing
   explanation: Hashing computes the position of a key directly from the key, so ideally no extra comparisons are made.

7. **The average number of key comparisons required for a successful search for sequential search on n items is** *[nipu bhai mcq 169]*  
   (a) $\frac{n}{2}$  
   (b) $\frac{n-1}{2}$  
   (c) $\frac{n+1}{2}$  
   (d) None of these

   answer: c — $\frac{n+1}{2}$
   explanation: The target is equally likely at positions 1…n, so the average number of comparisons is (1 + 2 + … + n)/n = (n + 1)/2.

8. **For a linear search in an unsorted array of n elements, what is the average case time complexity?** *[nipu bhai mcq 174]*  
   (a) O(1)  
   (b) O(n)  
   (c) O(log n)  
   (d) O(n^2)

   answer: b — O(n)
   explanation: On average linear search checks about n/2 elements, which is O(n).

9. **Time complexity of binary search is** *[nipu bhai mcq clouditorg exam]*  
   (a) O(n)  
   (b) O(log n)  
   (c) O(n log n)  
   (d) O(1)

   answer: b — O(log n)
   explanation: The search range is halved each step.

10. **What is the maximum number of comparisons binary search makes on a sorted array of 4096 elements?** *[nipu bhai mcq clouditorg exam]*  
   (a) 11  
   (b) 4096  
   (c) 12  
   (d) 13

   answer: d — 13
   explanation: floor(log₂ 4096) + 1 = 13.

11. **The average successful search time taken by binary search on a sorted array of 14 items (balanced search tree, comparisons per level) is approximately** *[nipu bhai mcq clouditorg exam]*  
   (a) 3.6  
   (b) 3.0  
   (c) 3.21  
   (d) 3.4

   answer: c — 3.21
   explanation: The levels hold 1, 2, 4, 7 nodes: (1x1 + 2x2 + 4x3 + 7x4)/14 = 45/14 ≈ 3.21.

12. **Which is the average number of key comparisons done by sequential search in the successful case for n = 99 items?** *[nipu bhai mcq clouditorg exam]*  
   (a) 49  
   (b) 99  
   (c) 100  
   (d) 50

   answer: d — 50
   explanation: The average is (n+1)/2 = (99+1)/2 = 50.

13. **Which search works efficiently on sorted linked list?** *[nipu bhai mcq clouditorg exam]*  
   (a) Binary Search  
   (b) Linear Search  
   (c) Jump Search  
   (d) Hash Search

   answer: b — Linear Search
   explanation: Binary search is inefficient due to no random access; linear search is practical.

## NP-Completeness & Computability (6)

### Previous Year Questions (1)

1. **Travelling Salesperson Problem is an example of-** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 173]*  
   (a) Polynomial-time  
   (b) NP-Complete  
   (c) NP  
   (d) NP-Hard

   answer: b — NP-Complete

### Practice Questions (5)

1. **A problem in NP is NP-complete if** *[nipu bhai mcq 164]*  
   (a) It can be reduced to the 3-SAT problem in polynomial time.  
   (b) The 3-SAT problem can be reduced to it in polynomial time.  
   (c) It can be reduced to any other problem in NP in polynomial time.  
   (d) Some problem in NP can be reduced to it in polynomial time.

   answer: b — The 3-SAT problem can be reduced to it in polynomial time.
   explanation: A problem in NP is NP-complete if a known NP-complete problem such as 3-SAT reduces to it in polynomial time.

2. **For problems X and Y, Y is NP-complete and X reduces to Y in polynomial time. Which of the following is TRUE?** *[nipu bhai mcq 165]*  
   (a) If X can be solved in polynomial time, then so can Y  
   (b) X is NP-complete  
   (c) X is NP-hard  
   (d) X is in NP, but not necessarily NP-complete

   answer: d — X is in NP, but not necessarily NP-complete
   explanation: X reducing to Y (which is in NP) only shows that X is in NP; it does not make X NP-hard or NP-complete.

3. **Let $\pi_A$ be a problem that belongs to the class NP. Then which one of the following is TRUE?** *[nipu bhai mcq 165]*  
   (a) There is no polynomial time algorithm for A  
   (b) If A can be solved deterministically in polynomial time, then P = NP  
   (c) If A NP-hard, then it is NP-complete  
   (d) may be undecidable

   answer: c — If A NP-hard, then it is NP-complete
   explanation: NP-complete means in NP and NP-hard; since A is already in NP, being NP-hard makes it NP-complete.

4. **Which of the following problems can be solved in polynomial time?** *[nipu bhai mcq clouditorg exam]*  
   (a) Deciding whether a graph is 2-colourable  
   (b) Deciding whether a graph is 3-colourable  
   (c) Hamiltonian cycle  
   (d) 3-SAT

   answer: a — Deciding whether a graph is 2-colourable
   explanation: 2-colourability is bipartiteness, checkable with BFS in O(V + E); the others are NP-complete.

5. **If problem A is polynomial-time reducible to problem B and B is in P, then** *[nipu bhai mcq clouditorg exam]*  
   (a) A is NP-complete  
   (b) A is in P  
   (c) A is undecidable  
   (d) B is NP-hard

   answer: b — A is in P
   explanation: Solve A by reducing it to B and calling B's polynomial algorithm.

## String Matching & Computational Geometry (4)

### Practice Questions (4)

1. **Which of the following is NOT a string matching algorithm?** *[nipu bhai mcq 178]*  
   (a) Rabin-Karp  
   (b) Knuth-Morris-Pratt (KMP)  
   (c) Boyer-Moore  
   (d) Kruskal's Algorithm

   answer: d — Kruskal's Algorithm
   explanation: Kruskal's algorithm finds a minimum spanning tree; Rabin-Karp, KMP and Boyer-Moore are string matching algorithms.

2. **Rabin-Karp algorithm uses which technique for matching?** *[nipu bhai mcq 178]*  
   (a) Dynamic Programming  
   (b) Hashing  
   (c) Divide and Conquer  
   (d) Greedy

   answer: b — Hashing
   explanation: Rabin-Karp compares a rolling hash of the pattern with hashes of text windows, and checks characters only when the hashes match.

3. **Which of the following is solved using computational geometry algorithms?** *[nipu bhai mcq 178]*  
   (a) Convex Hull Problem  
   (b) Longest Common Subsequence  
   (c) Matrix Chain Multiplication  
   (d) Dijkstra's Algorithm

   answer: a — Convex Hull Problem
   explanation: Convex hull is a classic computational geometry problem; the others are DP or graph problems.

4. **The time complexity of Graham's Scan for Convex Hull is:** *[nipu bhai mcq 178]*  
   (a) O(n$^2$)  
   (b) O(n log n)  
   (c) O(n)  
   (d) O(log n)

   answer: b — O(n log n)
   explanation: Graham's scan first sorts the points by angle in O(n log n), then builds the hull in O(n).

## Parallel Algorithms & Speedup (3)

### Practice Questions (3)

1. **Which of the following problems is often solved using parallel algorithms?** *[nipu bhai mcq 178]*  
   (a) Matrix Multiplication  
   (b) Fibonacci Series  
   (c) Linear Search  
   (d) Bubble Sort

   answer: a — Matrix Multiplication
   explanation: Matrix multiplication splits naturally into independent parts that many processors can compute at the same time.

2. **Speedup in parallel algorithms is defined as:** *[nipu bhai mcq 178]*  
   (a) Ratio of parallel time / sequential time  
   (b) Ratio of sequential time / parallel time  
   (c) Parallel time × Sequential time  
   (d) Parallel time – Sequential time

   answer: b — Ratio of sequential time / parallel time
   explanation: Speedup = sequential time ÷ parallel time; it shows how many times faster the parallel version is.

3. **Amdahl's Law is related to:** *[nipu bhai mcq 179]*  
   (a) Maximum flow problem  
   (b) Limit of speedup in parallel computing  
   (c) String matching  
   (d) Sorting

   answer: b — Limit of speedup in parallel computing
   explanation: Amdahl's law says the serial part of a program limits the maximum speedup possible with parallel processors.
