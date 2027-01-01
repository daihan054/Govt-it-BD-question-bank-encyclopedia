<!-- TOC START -->
**Table of Contents** — 6 subtopics · 106 questions

- [Sorting Algorithms (27)](#sorting-algorithms-27)
- [Graph Algorithms (25)](#graph-algorithms-25)
- [Searching Algorithms (22)](#searching-algorithms-22)
- [Dynamic Programming & Greedy (14)](#dynamic-programming--greedy-14)
- [Complexity & Analysis (10)](#complexity--analysis-10)
- [Algorithm Design Paradigms (8)](#algorithm-design-paradigms-8)
  - [Algorithm Design Paradigms (5)](#algorithm-design-paradigms-5)
  - [Algorithm Fundamentals & Definition (3)](#algorithm-fundamentals--definition-3)

<!-- TOC END -->

---

## Sorting Algorithms (27)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are its average-case and worst-case time complexities?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 154], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 877]*  
   (a) O(n log n), O(n)  
   (b) O(n log n), O(n²)  
   (c) O(n log n), O(n³)  
   (d) O(nlogn), O(2n)

   answer: b — O(n log n), O(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) O(n log n), O(n²)।** সাধারণত random pivot মোটামুটি ভালো ভাগ করে, তাই কাজ দ্রুত হয়; কিন্তু ভাগ্য খুব খারাপ হলে প্রতিবার বাজে ভাগ হয়, তখন কাজ অনেক বেড়ে যায়।

   **আগে বেসিকটা বুঝি**

   - **Quicksort** একটি sorting algorithm, মানে সংখ্যাগুলোকে ছোট থেকে বড় সাজানোর নিয়ম।
   - সে array থেকে একটি element বেছে নেয়। এর নাম **pivot**। এরপর pivot-এর চেয়ে ছোটগুলো বামে, বড়গুলো ডানে রাখে। এই কাজের নাম **partition**।
   - তারপর বাম অংশ আর ডান অংশে একই কাজ আবার করে।
   - **Randomized** quicksort মানে pivot-টি এলোমেলোভাবে (random) বাছা হয়। বাকি সব একই।
   - `O(...)` বলে দেয়, n (মোট element) বাড়লে সময় কী হারে বাড়ে।

   ![বামে ভালো pivot: 8 থেকে 4, 2, 1; ডানে খারাপ pivot: 8 থেকে 7, 6, 5 হয়ে 1](images/algorithm-quicksort-good-bad-pivot-0001.svg)
   *বামে মাত্র 3 বার ভাগ করতে হয়েছে, ডানে 7 বার। Pivot-এর কারণেই এই পার্থক্য।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একবার partition করতে প্রতিটি element-কে pivot-এর সঙ্গে মেলাতে হয়। তাই একটি level-এ কাজ প্রায় n।
   - ধাপ ২ (average case): pivot মাঝামাঝি পড়লে array বারবার প্রায় অর্ধেক হয়। n-কে অর্ধেক করতে করতে 1-এ আসতে প্রায় log₂ n বার লাগে। মোট কাজ = n × log n, অর্থাৎ **O(n log n)**।
   - ধাপ ৩ (worst case): pivot প্রতিবার সবচেয়ে ছোট বা সবচেয়ে বড় element হলে একপাশ খালি থাকে, অন্যপাশে মাত্র একটি কমে। মোট কাজ = n + (n−1) + ... + 1, যা প্রায় n²/2, অর্থাৎ **O(n²)**।

   Random pivot এই খারাপ অবস্থাকে খুব বিরল করে, কিন্তু অসম্ভব করে না। তাই worst case O(n²)-ই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Worst case কখনো average-এর চেয়ে ভালো হতে পারে না, তাই O(n) অসম্ভব।
   - (c) O(n³) অনেক বেশি। সবচেয়ে খারাপ ভাগেও কাজ n²-এর বেশি হারে বাড়ে না।
   - (d) O(2n) মানে আসলে O(n), কারণ Big-O-তে ধ্রুব সংখ্যা 2 বাদ যায়। তাই (a)-এর মতোই ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   | Pivot | Average | Worst |
   |---|---|---|
   | প্রথম বা শেষ element | O(n log n) | O(n²), যেমন আগে থেকে sorted input-এ |
   | Random | O(n log n) | O(n²), তবে খুব বিরল |
   | Median-of-medians | O(n log n) | O(n log n) |

   - Quicksort-এর worst case-এর সূত্র: T(n) = T(n−1) + O(n)।
   - Quicksort in-place (আলাদা array লাগে না), কিন্তু stable নয়।
   - গড়ে recursion-এর জন্য O(log n) stack space লাগে।

   </blockquote>
   </details>

2. **Which of the following correctly describes the Bubble Sort algorithm?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 154], [NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 881]*  
   (a) It repeatedly selects the smallest element and swaps it with the first unsorted element.  
   (b) It divides the list into halves recursively and merges sorted halves  
   (c) It repeatedly compares adjacent elements and swaps them if out of order.  
   (d) It inserts each element into its correct position in the sorted part of the array.

   answer: c — It repeatedly compares adjacent elements and swaps them if out of order.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) It repeatedly compares adjacent elements and swaps them if out of order।** Bubble Sort শুধু পাশাপাশি দুটি element দেখে, আর ক্রম ভুল থাকলে তাদের জায়গা বদলায়।

   **আগে বেসিকটা বুঝি**

   - **Adjacent elements** মানে পাশাপাশি থাকা দুটি element।
   - **Swap** মানে দুটির জায়গা অদলবদল করা।
   - **Pass** মানে array-এর শুরু থেকে শেষ পর্যন্ত একবার হেঁটে যাওয়া।

   Bubble Sort প্রতিটি pass-এ একই কাজ করে: বামেরটি ডানেরটির চেয়ে বড় হলে swap। এতে সবচেয়ে বড় সংখ্যাটি পানির বুদবুদের (bubble) মতো ভেসে শেষ মাথায় চলে যায়। নামটা এখান থেকেই।

   **এবার প্রশ্নটা সমাধান করি**

   `[5, 1, 4, 2]` দিয়ে প্রথম pass দেখুন:

   | ধাপ | কোন দুটি | সিদ্ধান্ত | Array |
   |---|---|---|---|
   | ১ | 5 ও 1 | 5 বড়, swap | 1, 5, 4, 2 |
   | ২ | 5 ও 4 | 5 বড়, swap | 1, 4, 5, 2 |
   | ৩ | 5 ও 2 | 5 বড়, swap | 1, 4, 2, **5** |

   সবচেয়ে বড় 5 শেষে পৌঁছে গেছে। পরের pass-এ 4 নিজের জায়গা পাবে। এই "পাশাপাশি দেখো, ভুল হলে swap করো" কথাটিই অপশন (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) সবচেয়ে ছোটটি খুঁজে সামনে আনা হলো **Selection Sort**।
   - (b) অর্ধেক করে ভাগ করা, তারপর জোড়া লাগানো হলো **Merge Sort**।
   - (d) প্রতিটি element-কে বামের sorted অংশে ঠিক জায়গায় ঢোকানো হলো **Insertion Sort**।

   **পরীক্ষার জন্য মনে রাখুন**

   | Sort | চেনার উপায় | Best | Worst | Stable |
   |---|---|---|---|---|
   | Bubble | adjacent swap | O(n) | O(n²) | হ্যাঁ |
   | Selection | minimum খোঁজা | O(n²) | O(n²) | না |
   | Insertion | ঠিক জায়গায় ঢোকানো | O(n) | O(n²) | হ্যাঁ |
   | Merge | ভাগ করে merge | O(n log n) | O(n log n) | হ্যাঁ |

   - Bubble Sort-এর O(n) best case পেতে শর্ত আছে: কোনো pass-এ swap না হলে থেমে যেতে হবে।
   - **Stable** মানে সমান মানের element-দের আগের ক্রম ঠিক থাকে।
   - Bubble, Selection ও Insertion তিনটিই O(1) বাড়তি জায়গায় কাজ করে।

   </blockquote>
   </details>

3. **How many swaps are required in bubble sort when N elements are sorted in reverse order?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 154], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 882]*  
   (a) N(N-1)/2  
   (b) N²/2  
   (c) N(N-1)  
   (d) N

   answer: a — N(N-1)/2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) N(N-1)/2।** উল্টো সাজানো array-তে প্রতিটি জোড়ার ক্রমই ভুল, আর প্রতিটি ভুল জোড়া ঠিক করতে একটি করে swap লাগে।

   **আগে বেসিকটা বুঝি**

   - **Bubble sort** পাশাপাশি দুটি element দেখে; বামেরটি বড় হলে **swap** (জায়গা বদল) করে।
   - **Reverse order** মানে বড় থেকে ছোট সাজানো, যেমন `[4, 3, 2, 1]`। আমরা চাই ছোট থেকে বড়, তাই এটাই সবচেয়ে খারাপ অবস্থা।
   - বড় সংখ্যা ছোট সংখ্যার আগে বসে থাকলে সেই জোড়াকে বলে **inversion**। পাশাপাশি একটি swap ঠিক একটি inversion দূর করে।

   **এবার প্রশ্নটা সমাধান করি**

   N = 4 ধরে হাতে করে দেখি:

   | Pass | শুরুতে | শেষে | Swap |
   |---|---|---|---|
   | 1 | 4, 3, 2, 1 | 3, 2, 1, **4** | 3 |
   | 2 | 3, 2, 1, 4 | 2, 1, **3, 4** | 2 |
   | 3 | 2, 1, 3, 4 | 1, **2, 3, 4** | 1 |

   - ধাপ ১: মোট swap = 3 + 2 + 1 = 6।
   - ধাপ ২: N টি element হলে প্রথম pass-এ N−1টি, তারপর N−2টি, এভাবে শেষে 1টি swap হয়।
   - ধাপ ৩: এই যোগফলের সূত্র:

   $$(N-1) + (N-2) + \dots + 1 = \frac{N(N-1)}{2}$$

   মিলিয়ে নিন: N = 4 হলে 4 × 3 / 2 = 6। হাতের হিসাবের সঙ্গে মিলে গেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) N²/2 কাছাকাছি, কিন্তু ঠিক নয়। N = 4 হলে 8 আসে, অথচ আসল উত্তর 6।
   - (c) N(N−1) ঠিক দ্বিগুণ। এতে প্রতিটি জোড়া দুবার গোনা হয়।
   - (d) N খুবই কম। N = 4 হলেও 4টি swap-এ কাজ শেষ হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bubble sort-এর swap সংখ্যা = inversion-এর সংখ্যা।
   - Sorted array-তে swap 0টি, reverse array-তে N(N−1)/2টি।
   - আগে থামার ব্যবস্থা না থাকলে bubble sort-এর comparison সব input-এ N(N−1)/2।
   - Insertion sort-এ element সরানোর সংখ্যাও inversion-এর সমান।
   - Selection sort-এ সর্বোচ্চ N−1টি swap লাগে।

   </blockquote>
   </details>

4. **In the worst case, the number of comparisons in the Insertion sort algorithm is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) n(n + 1)  
   (b) n loge n  
   (c) n(n - 1) / 2  
   (d) n(n - 1) / 4

   answer: c — n(n - 1) / 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) n(n - 1) / 2।** সবচেয়ে খারাপ অবস্থায় প্রতিটি নতুন element-কে তার আগের সবগুলোর সঙ্গে তুলনা করতে হয়।

   **আগে বেসিকটা বুঝি**

   **Insertion sort** হাতে তাস সাজানোর মতো। বাম দিকের অংশ সাজানো থাকে। ডান থেকে একটি নতুন element (এর নাম **key**) তুলে নিয়ে বামে সরাতে সরাতে ঠিক জায়গায় ঢোকানো হয়।

   ![23, 1, 10, 5, 2 array-তে insertion sort: প্রতি pass-এ পরের element বামের sorted অংশে ঢুকছে](images/algorithm-insertion-sort-passes.png)
   *প্রতি pass-এ ডানের সবুজ অংশটি একটি করে বড় হচ্ছে; ওটাই sorted অংশ। Source: GeeksforGeeks.*

   **Comparison** মানে দুটি element-এর কোনটি বড়, তা একবার দেখা। **Worst case** মানে যে input-এ কাজ সবচেয়ে বেশি। Insertion sort-এর জন্য সেটি উল্টো সাজানো array, কারণ তখন প্রতিটি key তার বামের সবার চেয়ে ছোট, তাই একদম সামনে পর্যন্ত যেতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   `[4, 3, 2, 1]`, অর্থাৎ n = 4:

   | Pass | Key | কাদের সঙ্গে তুলনা | Comparison | ফল |
   |---|---|---|---|---|
   | 1 | 3 | 4 | 1 | 3, 4, 2, 1 |
   | 2 | 2 | 4, 3 | 2 | 2, 3, 4, 1 |
   | 3 | 1 | 4, 3, 2 | 3 | 1, 2, 3, 4 |

   - ধাপ ১: মোট = 1 + 2 + 3 = 6।
   - ধাপ ২: n টি element হলে শেষ key-কে n−1টির সঙ্গে তুলনা করতে হয়। মোট = 1 + 2 + ... + (n−1)।
   - ধাপ ৩: এই যোগফল = **n(n−1)/2**। n = 4 বসালে 4 × 3 / 2 = 6, মিলে গেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) n(n+1) অনেক বেশি; n = 4 হলে 20 হয়, অথচ লাগে 6।
   - (b) n logₑ n ধরনের হিসাব merge sort-এর মতো দ্রুত sort-এর।
   - (d) n(n−1)/4 হলো এলোমেলো input-এ **average**-এর কাছাকাছি মান। গড়ে key-কে অর্ধেক পথ যেতে হয়, তাই worst case-এর অর্ধেক।

   **পরীক্ষার জন্য মনে রাখুন**

   | Case | Input | Comparison | Time |
   |---|---|---|---|
   | Best | আগে থেকেই sorted | n − 1 | O(n) |
   | Average | এলোমেলো | প্রায় n²/4 | O(n²) |
   | Worst | উল্টো সাজানো | n(n−1)/2 | O(n²) |

   - Insertion sort stable ও in-place।
   - প্রায় সাজানো data-তে এটি খুব দ্রুত (**adaptive**)।
   - Data একটি একটি করে এলেও সাজাতে পারে (**online**)।

   </blockquote>
   </details>

5. **Which sorting algorithm below is not comparison based?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 859]*  
   (a) Merge sort  
   (b) Heap sort  
   (c) Counting sort  
   (d) Quick sort

   answer: c — Counting sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Counting sort।** Counting sort দুটি element-এর মধ্যে কে বড়, তা কখনো দেখে না; শুধু গোনে কোন মান কতবার আছে।

   **আগে বেসিকটা বুঝি**

   **Comparison based** sort মানে যে sort বারবার প্রশ্ন করে: "a কি b-এর চেয়ে ছোট?" উত্তর শুনে সে ঠিক করে কে আগে বসবে।

   **Counting sort** অন্য পথে চলে। মানগুলো ছোট পূর্ণসংখ্যা হলে সে প্রতিটি সম্ভাব্য মানের জন্য একটি করে ঘর রাখে, আর সেই ঘরে গুনে রাখে মানটি কতবার এসেছে।

   **এবার প্রশ্নটা সমাধান করি**

   `[2, 0, 2, 1, 0, 2]` সাজাই। মানগুলো 0 থেকে 2, তাই ঘর লাগবে 3টি:

   | মান | 0 | 1 | 2 |
   |---|---|---|---|
   | কতবার আছে | 2 | 1 | 3 |

   - ধাপ ১: একবার পুরো array পড়ে উপরের গণনা পেয়েছি।
   - ধাপ ২: এবার গণনা দেখে লিখি: দুটি 0, একটি 1, তিনটি 2।
   - ধাপ ৩: ফল `[0, 0, 1, 2, 2, 2]`।

   কোথাও "কে বড়" প্রশ্নটি করতে হয়নি। তাই এটি **non-comparison** sort।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Merge sort দুই sorted অংশের সামনের element দুটি তুলনা করে ছোটটি নেয়।
   - (b) Heap sort parent আর child তুলনা করে।
   - (d) Quick sort প্রতিটি element-কে pivot-এর সঙ্গে তুলনা করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Non-comparison sort | Time | কীভাবে কাজ করে |
   |---|---|---|
   | Counting sort | O(n + k) | প্রতিটি মান গোনে |
   | Radix sort | O(d × (n + b)) | এক এক digit ধরে সাজায় |
   | Bucket sort | গড়ে O(n) | মানগুলোকে ভাগে ভাগে (bucket) রাখে |

   - এখানে k = মানের পরিসর, d = digit-এর সংখ্যা, b = base (যেমন 10)।
   - যেকোনো comparison sort-এর worst case-এ অন্তত n log n হারে তুলনা লাগে: **Ω(n log n)**। Non-comparison sort এই সীমায় বাঁধা নয়।
   - k খুব বড় হলে counting sort লাভজনক নয়, কারণ তত বড় count array লাগে।
   - Counting sort-কে stable করে লেখা যায়, আর radix sort সেটিই ব্যবহার করে।

   </blockquote>
   </details>

6. **Which sorting algorithm guarantees O(n log n) time complexity in the worst case?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 889]*  
   (a) Quick Sort  
   (b) Bubble Sort  
   (c) Merge Sort  
   (d) Insertion Sort

   answer: c — Merge Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Merge Sort।** Merge Sort সবসময় array-কে ঠিক মাঝখানে ভাগ করে, তাই data যেমনই হোক সময় O(n log n)-ই থাকে।

   **আগে বেসিকটা বুঝি**

   - **Worst case** মানে যে input-এ algorithm সবচেয়ে বেশি সময় নেয়। "Guarantee" মানে সবচেয়ে খারাপ input-এও কথা রাখবে।
   - O(n log n) মানে মোট কাজ প্রায় n × log₂ n। n = 8 হলে log₂ 8 = 3, কারণ 8-কে তিনবার অর্ধেক করলে 1 হয় (8, 4, 2, 1)।

   Merge Sort তিনটি কাজ করে: array-কে দুই ভাগ করে, প্রতি ভাগ আলাদা সাজায়, তারপর দুই sorted ভাগ জোড়া দেয় (**merge**)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ভাগ হয় মাঝখান থেকে। কোন সংখ্যা বড় বা ছোট, ভাগ করার সময় তা দেখাই হয় না। তাই কোনো input ভাগটিকে খারাপ করতে পারে না।
   - ধাপ ২: প্রতিবার অর্ধেক হয় বলে level হয় প্রায় log₂ n টি।
   - ধাপ ৩: প্রতি level-এ সব মিলিয়ে n টি element merge করতে হয়, কাজ O(n)।
   - ধাপ ৪: মোট = O(n) × log n = **O(n log n)**; best, average, worst তিনটিতেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Quick Sort গড়ে O(n log n), কিন্তু pivot বারবার খারাপ পড়লে O(n²) হয়ে যায়। তাই guarantee নেই।
   - (b) Bubble Sort-এর worst case O(n²)।
   - (d) Insertion Sort উল্টো সাজানো input-এ O(n²)।

   **পরীক্ষার জন্য মনে রাখুন**

   | Sort | Best | Average | Worst | বাড়তি জায়গা |
   |---|---|---|---|---|
   | Merge | n log n | n log n | n log n | O(n) |
   | Heap | n log n | n log n | n log n | O(1) |
   | Quick | n log n | n log n | n² | O(log n) |
   | Bubble, Insertion | n | n² | n² | O(1) |
   | Selection | n² | n² | n² | O(1) |

   - **Merge ও Heap Sort** দুটিই O(n log n) guarantee করে।
   - দুটির পার্থক্য: Merge Sort stable, Heap Sort in-place।
   - Merge Sort-এর recurrence: T(n) = 2T(n/2) + O(n)।

   </blockquote>
   </details>

7. **Which of the following sorting algorithms can be used to sort a random linked list with minimum time complexity?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Assistant Programmer 09.02.2024 CMPCT 20 (ET: BIBM)], [Combined Bank Officer (IT) 2024 NPU PreliAna 123], [NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 901], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 506 (ET: ANZA)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 347 (ET: ANZA)]*  
   (a) Insertion sort  
   (b) Quick sort  
   (c) Heap sort  
   (d) Merge sort

   answer: d — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Merge sort।** Linked list-এ শুধু একটার পর একটা node ধরে হাঁটা যায়, আর merge sort-এর ঠিক এটুকুই লাগে।

   **আগে বেসিকটা বুঝি**

   **Linked list** হলো কিছু **node**-এর শিকল। প্রতিটি node-এ থাকে একটি মান আর পরের node-এর ঠিকানা (**pointer**)। তাই মাঝের কোনো node-এ সরাসরি যাওয়া যায় না, শুরু (**head**) থেকে হেঁটে যেতে হয়।

   ![Array-তে index দিয়ে সরাসরি যাওয়া যায়, linked list-এ head থেকে এক এক node পার হতে হয়](images/algorithm-array-vs-linked-list-access-0007.svg)
   *উপরে সবুজ ঘরে এক লাফে, নিচে একই মানে পৌঁছাতে চারটি তীর পার হতে হয়েছে।*

   Array-র মতো যেকোনো ঘরে সরাসরি যাওয়াকে বলে **random access**। Linked list-এ এটি নেই।

   **এবার প্রশ্নটা সমাধান করি**

   Merge sort linked list-এ এভাবে চলে:

   - ধাপ ১ (ভাগ): দুটি pointer চালাই। একটি এক ঘর করে, অন্যটি দুই ঘর করে এগোয়। দ্রুতটি শেষে পৌঁছালে ধীরটি থাকে মাঝখানে। সেখানে list কেটে দুই ভাগ করি।
   - ধাপ ২ (সাজানো): প্রতি ভাগে একই কাজ আবার করি।
   - ধাপ ৩ (merge): দুই sorted list-এর সামনের node দুটি তুলনা করে ছোটটি জোড়া দিই। শুধু pointer বদলায়, নতুন array লাগে না।

   কোথাও লাফ দিয়ে মাঝের node-এ যেতে হয়নি। তাই সময় সব ক্ষেত্রেই **O(n log n)**, যা অপশনগুলোর মধ্যে সবচেয়ে ভালো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Insertion sort linked list-এ চলে, কিন্তু এলোমেলো data-তে O(n²)।
   - (b) Quick sort-এর partition array-র index ধরে লাফানোর সুবিধা নেয়; list-এ সেটি নেই। Worst case-ও O(n²)।
   - (c) Heap sort-কে বারবার `2i+1` নম্বর ঘরে যেতে হয়। List-এ প্রতিবার হেঁটে যেতে হবে, তাই খুব ধীর।

   **পরীক্ষার জন্য মনে রাখুন**

   - Linked list সাজাতে → **Merge sort**। Memory-তে থাকা array সাজাতে সাধারণত → Quick sort।
   - Array-তে merge sort-এর O(n) বাড়তি জায়গা লাগে; linked list-এ শুধু recursion-এর O(log n) stack।
   - RAM-এ ধরে না এমন বড় data (**external sorting**) → Merge sort।
   - মাঝের node বের করতে: slow pointer 1 ধাপ, fast pointer 2 ধাপ।

   </blockquote>
   </details>

8. **What is the complexity of Merge sort?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 25 (ET: BIBM)]*  
   (a) O(n² log n)  
   (b) O(n log n)  
   (c) O(n²)  
   (d) O(n)

   answer: b — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) O(n log n)।** Merge sort array-কে বারবার অর্ধেক করে, আর প্রতি level-এ সব element একবার করে জোড়া দেয়।

   **আগে বেসিকটা বুঝি**

   **Merge sort**-এর নিয়ম দুটি:

   - Array-কে অর্ধেক করতে থাকো, যতক্ষণ না প্রতিটি টুকরায় মাত্র একটি element থাকে।
   - তারপর দুটি করে sorted টুকরা জোড়া দাও (**merge**)। জোড়া দেওয়ার সময় দুই টুকরার সামনের element দুটি দেখে ছোটটি আগে নাও।

   **Complexity** বলে, element-এর সংখ্যা n বাড়লে কাজ কী হারে বাড়ে।

   ![8টি element-এর merge sort: তিনবার ভাগ, তারপর তিনবার merge; প্রতি merge level-এ 8টি element](images/algorithm-merge-sort-levels-0008.svg)
   *নিচের তিনটি সবুজ সারি দেখুন: প্রতিটিতে মোট 8টি element জোড়া দেওয়া হচ্ছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ছবিতে n = 8। ভাগ হয়েছে 8 → 4 → 2 → 1, অর্থাৎ 3 বার। আর log₂ 8 = 3।
   - ধাপ ২: প্রতিটি merge level-এ মোট 8টি element ছুঁতে হয়েছে।
   - ধাপ ৩: মোট কাজ = 8 × 3 = 24।
   - ধাপ ৪: সাধারণভাবে n টি element, log₂ n টি level। মোট = n × log n = **O(n log n)**।

   ভাগ সবসময় মাঝখানে হয়। তাই data আগে থেকে sorted বা উল্টো, যা-ই হোক, এই হিসাব বদলায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(n² log n) merge sort-এর কাজের চেয়ে অনেক বেশি।
   - (c) O(n²) হলো bubble, selection ও insertion sort-এর সময় (quick sort-এর worst case-ও)।
   - (d) O(n) সময়ে কোনো comparison sort সব input সাজাতে পারে না; worst case-এ অন্তত n log n হারে তুলনা লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Merge sort: best, average, worst সবই O(n log n)।
   - Array-তে বাড়তি জায়গা **O(n)**, তাই in-place নয়; তবে **stable**।
   - Merge sort: T(n) = 2T(n/2) + O(n) → O(n log n)।
   - Binary search: T(n) = T(n/2) + O(1) → O(log n)।
   - Quick sort worst case: T(n) = T(n−1) + O(n) → O(n²)।

   </blockquote>
   </details>

9. **Which of the following sort algorithms has execution time that is least dependent on initial ordering of the input?** *[BREB Assistant Programmer 2023 CMPCT 32 (ET: N/A)]*  
   (a) Merge Sort  
   (b) Insertion Sort  
   (c) Selection Sort  
   (d) Quick Sort

   answer: c — Selection Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Selection Sort।** Input সাজানো হোক বা এলোমেলো, Selection Sort ঠিক একই সংখ্যক তুলনা করে।

   **আগে বেসিকটা বুঝি**

   - **Initial ordering** মানে শুরুতে data কেমন সাজানো ছিল: আগে থেকেই sorted, উল্টো, নাকি এলোমেলো।
   - **Least dependent** মানে এই শুরুর অবস্থার ওপর সময় সবচেয়ে কম নির্ভর করে।
   - **Selection Sort** প্রতি pass-এ বাকি অংশের সবচেয়ে ছোট element খুঁজে সামনে আনে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সবচেয়ে ছোটটি খুঁজতে বাকি অংশের সবাইকে দেখতে হয়। মাঝপথে থামা যায় না, কারণ শেষেরটিই হয়তো সবচেয়ে ছোট।
   - ধাপ ২: তাই প্রথম pass-এ n−1টি, পরের pass-এ n−2টি তুলনা, শেষে 1টি।
   - ধাপ ৩: মোট n(n−1)/2। Input আগে থেকে sorted থাকলেও এই সংখ্যা একটুও কমে না।

   **একটি বিতর্ক জেনে রাখুন:** ISRO CS 2020 পরীক্ষায় একই প্রশ্নের প্রচলিত উত্তর **Merge Sort**, কারণ সেটিও সব input-এ O(n log n)। দুটির পক্ষেই যুক্তি আছে:

   | | সময় বাড়ার হার | তুলনার সঠিক সংখ্যা (n = 8) |
   |---|---|---|
   | Selection Sort | সবসময় O(n²) | সবসময় 28 |
   | Merge Sort | সবসময় O(n log n) | input ভেদে 12 থেকে 17 |

   Merge Sort-এ এক ভাগ আগে শেষ হলে বাকিটা তুলনা ছাড়াই বসে যায়, তাই সংখ্যাটি একটু বদলায়। এই প্রশ্নের দেওয়া উত্তর Selection Sort। অপশন বা উৎস ISRO-র মতো হলে Merge Sort উত্তরটির কথাও মাথায় রাখবেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Merge Sort-এর হার বদলায় না, তবে তুলনার সংখ্যা সামান্য বদলায় (উপরের বিতর্ক দেখুন)।
   - (b) Insertion Sort sorted input-এ O(n), উল্টো input-এ O(n²)। পার্থক্য বিশাল।
   - (d) Quick Sort সাধারণত O(n log n), কিন্তু প্রথম বা শেষ element pivot হলে sorted input-এ O(n²)।

   **পরীক্ষার জন্য মনে রাখুন**

   - Input-এর ক্রমে সময়ের হার বদলায় না: Selection, Merge, Heap।
   - Input-এর ক্রমে সময় বদলায়: Insertion, Bubble (আগে থামার ব্যবস্থা থাকলে), Quick।
   - প্রায় sorted input-এ যে sort দ্রুত হয়, তাকে **adaptive** বলে, যেমন Insertion।
   - Selection Sort-এ swap সবচেয়ে কম, সর্বোচ্চ n−1টি।

   </blockquote>
   </details>

10. **Which of the following sorting algorithms is a divide and conquer algorithm?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 41 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   a) merge sort  
   b) Bubble sort  
   c) Insertion sort  
   d) Counting sort

   answer: a — merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) merge sort।** Merge sort সমস্যাটিকে ভাগ করে, ছোট ভাগগুলো সমাধান করে, তারপর জোড়া দেয়; এটাই divide and conquer।

   **আগে বেসিকটা বুঝি**

   বড় কাজ একবারে কঠিন লাগলে আমরা ছোট ছোট ভাগে করি। Algorithm-এ এই কৌশলের নাম **divide and conquer**। এর তিন ধাপ:

   - **Divide:** সমস্যাকে একই রকম ছোট সমস্যায় ভাগ করা।
   - **Conquer:** ছোটগুলো একই নিয়মে সমাধান করা (**recursion**, মানে নিজেকেই আবার ডাকা)।
   - **Combine:** ছোট উত্তরগুলো মিলিয়ে বড় উত্তর বানানো।

   **এবার প্রশ্নটা সমাধান করি**

   ![70, 20, 30, 50, 60, 10, 40 array ভাগ হয়ে একা element হচ্ছে, তারপর merge হয়ে sorted হচ্ছে](images/algorithm-divide-and-conquer-merge-sort-working.webp)
   *উপরের অর্ধেকে ভাগ হচ্ছে, নিচের অর্ধেকে জোড়া লাগছে। Source: GeeksforGeeks.*

   Merge sort-কে তিন ধাপের সঙ্গে মেলাই:

   - ধাপ ১, divide: array-কে মাঝখানে কেটে দুই ভাগ।
   - ধাপ ২, conquer: দুই ভাগকে আলাদা করে merge sort দিয়েই সাজানো।
   - ধাপ ৩, combine: দুই sorted ভাগকে merge করে একটি sorted array।

   তিনটিই মিলেছে, তাই উত্তর merge sort।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Bubble sort পাশাপাশি element swap করে; কিছু ভাগ করে না।
   - (c) Insertion sort একটি একটি করে element ঠিক জায়গায় ঢোকায়; ভাগ করে না।
   - (d) Counting sort কোন মান কতবার আছে, তা গোনে; এটি non-comparison sort।

   **পরীক্ষার জন্য মনে রাখুন**

   | কৌশল | উদাহরণ |
   |---|---|
   | Divide and conquer | Merge sort, Quick sort, Binary search, Strassen, Karatsuba |
   | Greedy | Huffman coding, Prim, Kruskal, Dijkstra |
   | Dynamic programming | 0/1 knapsack, LCS, Floyd-Warshall, matrix chain multiplication |

   - Merge sort: ভাগ করা সহজ, আসল কাজ জোড়া দেওয়ায়।
   - Quick sort: আসল কাজ ভাগ করায় (partition), জোড়া দেওয়ার কিছু নেই।

   </blockquote>
   </details>

11. **If we have a very small amount of additional memory, but a large number of items to sort, which of the following sorting algorithm should we use?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) Merge sort  
   (খ) Heap sort  
   (গ) Bubble sort  
   (ঘ) Bogo sort

   answer: খ — Heap sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Heap sort।** Heap sort আলাদা array ছাড়াই মূল array-র ভেতরে সাজায়, আবার অনেক item হলেও দ্রুত।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে দুটি শর্ত:

   - "Very small additional memory": data ছাড়া বাড়তি জায়গা প্রায় নেই। এমন sort-কে বলে **in-place**।
   - "Large number of items": item অনেক, তাই ধীর O(n²) sort চলবে না।

   **Heap sort** array-কেই একটি **max-heap** হিসেবে দেখে। Max-heap এমন একটি tree, যেখানে প্রতিটি parent তার child-দের চেয়ে বড় বা সমান। তাই সবচেয়ে বড়টি সবসময় একদম উপরে।

   ![90, 70, 60, 20, 50 একবার tree হিসেবে, একবার array হিসেবে; সবচেয়ে বড় 90 index 0-তে](images/algorithm-heap-array-tree-0011.svg)
   *Tree-টি শুধু কল্পনা; memory-তে আছে ডানের ওই একটি array।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: array-র ভেতরেই element অদলবদল করে max-heap বানাই।
   - ধাপ ২: উপরের সবচেয়ে বড়টিকে শেষ ঘরের সঙ্গে swap করি। সে নিজের আসল জায়গা পেয়ে গেল।
   - ধাপ ৩: বাকি অংশকে আবার heap বানাই। এতে O(log n) সময় লাগে।
   - ধাপ ৪: n বার করলে সব সাজানো। সময় **O(n log n)**, বাড়তি জায়গা **O(1)**।

   দুটি শর্তই পূরণ হলো।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Merge sort দ্রুত, কিন্তু array merge করতে O(n) বাড়তি জায়গা চায়। প্রথম শর্ত ভাঙে।
   - (গ) Bubble sort-এর জায়গা কম লাগে, কিন্তু O(n²)। দ্বিতীয় শর্ত ভাঙে।
   - (ঘ) Bogo sort এলোমেলো করতে থাকে যতক্ষণ না ভাগ্যক্রমে সাজানো হয়। এটি মজার উদাহরণ মাত্র, গড়ে n × n! হারে সময় লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   | কী দরকার | কোন sort |
   |---|---|
   | কম memory + নিশ্চিত O(n log n) | Heap sort |
   | Stable + নিশ্চিত O(n log n) | Merge sort |
   | Array-তে বাস্তবে সাধারণত দ্রুত | Quick sort |
   | ছোট বা প্রায় sorted data | Insertion sort |
   | সবচেয়ে কম swap | Selection sort |

   - Heap sort in-place, কিন্তু stable নয়।
   - n টি item থেকে heap বানাতে মোট O(n) সময় লাগে।

   </blockquote>
   </details>

12. **Which is correct characteristic of Selection Sort?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)]*  
   a) Time complexity O(n)  
   b) Not Comparison-based sorting algorithm  
   c) Time complexity O(n²)  
   d) It is not in place sort

   answer: c — Time complexity O(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Time complexity O(n²)।** Selection Sort প্রতি pass-এ বাকি পুরো অংশ খুঁজে দেখে, তাই n বাড়লে কাজ n²-এর হারে বাড়ে।

   **আগে বেসিকটা বুঝি**

   **Selection Sort**-এর নিয়ম: বাকি অংশের সবচেয়ে ছোট element-টি **select** (বাছাই) করো, তারপর সামনের ঘরের সঙ্গে swap করো।

   `[4, 2, 3, 1]` সাজাই:

   | Pass | সবচেয়ে ছোট | Comparison | Array |
   |---|---|---|---|
   | 1 | 1 | 3 | **1**, 2, 3, 4 |
   | 2 | 2 | 2 | **1, 2**, 3, 4 |
   | 3 | 3 | 1 | **1, 2, 3**, 4 |

   খেয়াল করুন, প্রথম pass-এর পরই array সাজানো হয়ে গেছে। তবু Selection Sort তা টের পায় না, বাকি pass-ও চালায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 4টি element-এ তুলনা 3 + 2 + 1 = 6টি।
   - ধাপ ২: n টি element-এ তুলনা:

   $$(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2}$$

   - ধাপ ৩: এখানে সবচেয়ে বড় অংশ n²/2। Big-O-তে ধ্রুব সংখ্যা ও ছোট অংশ বাদ যায়, তাই **O(n²)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(n) নয়। Sorted input-এও সে সব তুলনা করে।
   - (b) এটি অবশ্যই comparison-based, কারণ তুলনা করেই সবচেয়ে ছোটটি খোঁজে।
   - (d) এটি in-place। একই array-তে swap করে, বাড়তি জায়গা O(1)।

   **পরীক্ষার জন্য মনে রাখুন**

   - Best, average, worst তিনটিতেই O(n²)।
   - Pass লাগে n−1টি, swap সর্বোচ্চ n−1টি। তাই যেখানে লেখা (write) ব্যয়বহুল, সেখানে কাজে লাগে।
   - **Stable নয়।** যেমন `[4a, 4b, 1]`-এ 4a আর 1 swap হলে হয় `[1, 4b, 4a]`; দুই 4-এর ক্রম উল্টে গেল।

   </blockquote>
   </details>

13. **Which is correct for Merge sort–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)]*  
   a) Time complexity, O(n²)  
   b) Time complexity, O (n log n)  
   c) Time complexity, O (log n)  
   d) Not stable sort

   answer: b — Time complexity, O (n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Time complexity, O (n log n)।** Merge sort অর্ধেক করে ভাগ করে আর প্রতি level-এ n টি element জোড়া দেয়, তাই সময় n × log n হারে বাড়ে।

   **আগে বেসিকটা বুঝি**

   Merge sort-এর আসল কাজ হলো **merge**: দুটি sorted টুকরাকে মিলিয়ে একটি sorted টুকরা বানানো। `[2, 7]` আর `[3, 5]` merge করি:

   | ধাপ | সামনের দুটি | কোনটি নিই | ফল |
   |---|---|---|---|
   | ১ | 2 ও 3 | 2 | 2 |
   | ২ | 7 ও 3 | 3 | 2, 3 |
   | ৩ | 7 ও 5 | 5 | 2, 3, 5 |
   | ৪ | 7 একা | 7 | 2, 3, 5, 7 |

   প্রতিটি element একবার করে বসেছে। তাই n টি element merge করতে O(n) সময়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: array অর্ধেক হতে হতে 1-এ নামতে প্রায় log₂ n বার ভাগ লাগে।
   - ধাপ ২: প্রতি level-এ merge-এর কাজ O(n)।
   - ধাপ ৩: মোট **O(n log n)**; best, average, worst সবখানে।

   অপশনে stability-র কথাও আছে। **Stable** মানে সমান মানের element-দের আগের ক্রম ঠিক থাকা। Merge করার সময় দুই পাশে সমান মান পেলে বামেরটি আগে নেওয়া হয়, তাই ক্রম বদলায় না। অর্থাৎ merge sort stable।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(n²) হলো bubble, selection, insertion sort-এর সময়।
   - (c) O(log n) binary search-এর সময়। সাজাতে হলে অন্তত সব element একবার দেখতেই হয়।
   - (d) "Not stable" ভুল; প্রচলিত merge sort stable।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Merge sort |
   |---|---|
   | Time | সব case-এ O(n log n) |
   | বাড়তি জায়গা (array) | O(n) |
   | Stable | হ্যাঁ |
   | In-place | না |
   | কৌশল | Divide and conquer |

   - কাজে লাগে linked list আর RAM-এর চেয়ে বড় data সাজাতে।
   - Stable: Bubble, Insertion, Merge, Counting, Radix। Stable নয়: Selection, Quick, Heap।

   </blockquote>
   </details>

14. **An inversion in an array A[] is a pair (A[i], A[j]) such that A[i]>A[j] and i<j. An array will have maximum number of inversions if it is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 944]*  
   a. Sorted in increasing order  
   b. Sorted in decreasing order  
   c. Sorted in alternate fashion  
   d. Both A and B

   answer: b — Sorted in decreasing order  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Sorted in decreasing order।** বড় থেকে ছোট সাজানো array-তে সামনের প্রতিটি element পেছনের সবার চেয়ে বড়, তাই প্রতিটি জোড়াই inversion।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের সংজ্ঞাটি সহজ করে বলি। `A[i]` আর `A[j]` দুটি element, আর `i<j` মানে A[i] আগে বসেছে। যদি আগেরটি পরেরটির চেয়ে বড় হয় (`A[i]>A[j]`), তবে জোড়াটি একটি **inversion**। অর্থাৎ inversion মানে "উল্টো ক্রমে বসা জোড়া"।

   ছোট থেকে বড় সাজানোর হিসাবে inversion যত বেশি, array তত বেশি এলোমেলো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `[1, 2, 3, 4]` নিই। কোনো বড় সংখ্যা ছোটর আগে নেই, তাই inversion 0টি।
   - ধাপ ২: `[4, 3, 2, 1]` নিই। এবার গুনি:

   | Element | তার পরে থাকা ছোট element | সংখ্যা |
   |---|---|---|
   | 4 | 3, 2, 1 | 3 |
   | 3 | 2, 1 | 2 |
   | 2 | 1 | 1 |

   - ধাপ ৩: মোট 3 + 2 + 1 = 6। আর 4টি element থেকে জোড়া বানানো যায় 4 × 3 / 2 = 6টি। মানে সব জোড়াই inversion, এর বেশি হওয়া সম্ভব নয়।

   তাই decreasing order-এ inversion সর্বোচ্চ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Increasing order-এ inversion 0টি, অর্থাৎ সবচেয়ে কম।
   - (c) একান্তর সাজানো array, যেমন `[2, 1, 4, 3]`-এ কিছু জোড়া উল্টো থাকে (এখানে মাত্র 2টি), সব নয়।
   - (d) A-তে সর্বনিম্ন আর B-তে সর্বোচ্চ, তাই দুটি একসঙ্গে ঠিক হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - সর্বোচ্চ inversion = n(n−1)/2, সর্বনিম্ন = 0।
   - এলোমেলো array-তে গড়ে n(n−1)/4টি।
   - Bubble sort-এর swap সংখ্যা = inversion-এর সংখ্যা।
   - Merge sort একটু বদলে O(n log n) সময়ে inversion গোনা যায়।
   - চর্চা: `[2, 4, 1, 3, 5]`-এ inversion 3টি: (2,1), (4,1), (4,3)।

   </blockquote>
   </details>

15. **Which of the following is not an in-place algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 944]*  
   a. Insertion sort  
   b. Selection sort  
   c. Merge sort  
   d. Heap sort

   answer: c — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Merge sort।** Merge করার সময় merge sort আলাদা একটি array-তে element copy করে, তাই তার অনেক বাড়তি জায়গা লাগে।

   **আগে বেসিকটা বুঝি**

   **In-place algorithm** মানে যে algorithm data-র নিজের জায়গাতেই কাজ সেরে ফেলে। দু-একটি temporary variable লাগতে পারে, কিন্তু n বাড়লেও বাড়তি জায়গা বাড়ে না। একে লেখা হয় **O(1)** extra space।

   ঘর গোছানোর মতো ভাবুন: জিনিসপত্র ঘরের ভেতরেই সরিয়ে গোছালে in-place। পাশের আরেকটি খালি ঘর লাগলে in-place নয়।

   **এবার প্রশ্নটা সমাধান করি**

   `[2, 7]` আর `[3, 5]` merge করে `[2, 3, 5, 7]` বানাতে চাই।

   - ধাপ ১: সামনের 2 আর 3 তুলনা করে 2 নিলাম।
   - ধাপ ২: এরপর 3 বসাতে হবে দ্বিতীয় ঘরে। কিন্তু মূল array-র দ্বিতীয় ঘরে তখনও 7 বসে আছে। সরাসরি লিখলে 7 হারিয়ে যাবে।
   - ধাপ ৩: তাই ফলটি আলাদা একটি array-তে লেখা হয়, পরে copy করে ফেরত আনা হয়।
   - ধাপ ৪: n টি element-এর জন্য আলাদা array-ও n ঘরের। বাড়তি জায়গা **O(n)**, তাই in-place নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Insertion sort একই array-তে element সরায়; লাগে শুধু একটি temporary variable।
   - (b) Selection sort একই array-তে swap করে।
   - (d) Heap sort array-কেই heap বানায়, আলাদা array নেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Sort | In-place | Stable | বাড়তি জায়গা |
   |---|---|---|---|
   | Bubble, Insertion | হ্যাঁ | হ্যাঁ | O(1) |
   | Selection, Heap | হ্যাঁ | না | O(1) |
   | Quick | সাধারণত হ্যাঁ ধরা হয় | না | O(log n) stack |
   | Merge | **না** | হ্যাঁ | O(n) |
   | Counting | **না** | হ্যাঁ | O(n + k) |

   - Linked list-এ merge sort করলে আলাদা array লাগে না।
   - নিশ্চিত O(n log n) আর in-place দুটোই চাইলে: Heap sort।

   </blockquote>
   </details>

16. **কোন Algorithm টি দ্রুত sorting করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 124], [BPSC Assistant Programmer 2020 NPU PreliAna 155]*  
    A) Bubble sort  
    B) Selection sort  
    C) Quick sort  
    D) Insertion sort

   answer: C — Quick sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Quick sort।** Quick sort গড়ে O(n log n) সময় নেয়, আর বাকি তিনটি নেয় O(n²)। তাই data বেশি হলে quick sort অনেক দ্রুত।

   **আগে বেসিকটা বুঝি**

   কোন sort দ্রুত, তা বোঝা যায় n (মোট element) বাড়লে কাজ কত বাড়ে তা দেখে:

   | n | n × log₂ n (প্রায়) | n² |
   |---|---|---|
   | 8 | 24 | 64 |
   | 1024 | 10,240 | 10,48,576 |

   n = 1024 হলেই O(n²) sort-এর কাজ প্রায় 100 গুণ বেশি।

   **এবার প্রশ্নটা সমাধান করি**

   Quick sort কেন কম কাজ করে:

   - ধাপ ১: একটি element-কে **pivot** ধরে। ছোটগুলো তার বামে, বড়গুলো ডানে পাঠায়। একে বলে **partition**।
   - ধাপ ২: এখন pivot নিজের আসল জায়গায়। বামের কাউকে আর ডানের কারও সঙ্গে তুলনা করতে হবে না। এখানেই প্রচুর কাজ বেঁচে যায়।
   - ধাপ ৩: দুই পাশে আলাদা করে একই কাজ চলে। Pivot মোটামুটি মাঝামাঝি পড়লে প্রায় log n বার ভাগ, প্রতিবার O(n) কাজ, মোট **O(n log n)**।

   Bubble, selection আর insertion sort এমন ভাগ করে না, তাই অনেক বেশি তুলনা করতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Bubble sort গড়ে O(n²), সঙ্গে প্রচুর swap।
   - (B) Selection sort সবসময় O(n²), sorted data-তেও।
   - (D) Insertion sort গড়ে O(n²)। শুধু ছোট বা প্রায় sorted data-তে দ্রুত।

   **পরীক্ষার জন্য মনে রাখুন**

   | Sort | Average | Worst |
   |---|---|---|
   | Quick | n log n | n² |
   | Merge | n log n | n log n |
   | Heap | n log n | n log n |
   | Bubble, Selection, Insertion | n² | n² |

   - "সাধারণভাবে দ্রুত" বললে Quick sort; "worst case-এও O(n log n)" বললে Merge বা Heap sort।
   - Quick sort-এর worst case এড়াতে random pivot বা median-of-three নেওয়া হয়।

   </blockquote>
   </details>

17. **Given a sequence, S= {1, 2, 3, 8, 15, 10}; which of the following algorithms will be the fastest to sort this sequence in ascending order?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967]*  
    a) Bubble sort  
    b) Merge sort  
    c) Quick sort  
    d) Heap sort

   answer: a — Bubble sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Bubble sort।** List-টি প্রায় সাজানোই আছে, শুধু শেষের 15 আর 10 উল্টো; bubble sort একটি swap-এই তা ঠিক করে থেমে যায়।

   **আগে বেসিকটা বুঝি**

   `S = {1, 2, 3, 8, 15, 10}` ভালো করে দেখুন। 1, 2, 3, 8 ঠিক জায়গাতেই আছে।

   **Bubble sort** পাশাপাশি দুটি element দেখে, উল্টো থাকলে swap করে। এর উন্নত রূপে একটি নিয়ম থাকে: পুরো এক **pass**-এ (একবার শুরু থেকে শেষ) কোনো swap না হলে বুঝে নেয় array সাজানো, আর থেমে যায়।

   যে sort প্রায় সাজানো data পেলে তাড়াতাড়ি শেষ করে, তাকে বলে **adaptive**।

   **এবার প্রশ্নটা সমাধান করি**

   | Pass | কী দেখল | Swap | Array |
   |---|---|---|---|
   | 1 | (1,2), (2,3), (3,8), (8,15), (15,10) | 1টি | 1, 2, 3, 8, 10, 15 |
   | 2 | (1,2), (2,3), (3,8), (8,10) | 0টি, তাই থামো | 1, 2, 3, 8, 10, 15 |

   - ধাপ ১: প্রথম pass-এ 5টি তুলনা, 1টি swap।
   - ধাপ ২: দ্বিতীয় pass-এ 4টি তুলনা, swap নেই।
   - ধাপ ৩: মোট 9টি তুলনা আর মাত্র 1টি swap। এমন data-তে কাজ বাড়ে O(n) হারে।

   একটি কথা সৎভাবে জেনে রাখুন: মাত্র 6টি element-এ merge sort-ও 7টি তুলনায় কাজ সারে। কিন্তু তাকে সব ভাগ, recursion আর আলাদা array-তে copy করতেই হয়। প্রশ্নকর্তা আসলে জানতে চান, **প্রায় sorted** data-র সুবিধা কে নিতে পারে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Merge sort data সাজানো থাকলেও পুরো O(n log n) কাজ করে।
   - (c) Quick sort-এ প্রথম বা শেষ element pivot হলে প্রায় sorted data-তে ভাগ অসমান হয়, সময় O(n²)-এর দিকে যায়।
   - (d) Heap sort আগে heap বানাতে গিয়ে সাজানো ক্রমটাই ভেঙে ফেলে, তারপর O(n log n) কাজ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রায় sorted data → **Insertion sort** বা উন্নত **Bubble sort**, O(n)-এর কাছাকাছি।
   - এলোমেলো বড় data → Quick, Merge বা Heap sort।
   - আগে থামার নিয়ম না থাকলে bubble sort sorted data-তেও O(n²)।

   </blockquote>
   </details>

18. **Which of the following algorithm implementations is similar to that of an insertion sort?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1002]*  
   (a) Binary heap  
   (b) Quick sort  
   (c) Merge sort  
   (d) Radix sort

   answer: a — Binary heap  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Binary heap।** Binary heap-এ নতুন element ঢোকানো হয় শেষে রেখে, তারপর ঠিক জায়গা না পাওয়া পর্যন্ত সরিয়ে সরিয়ে; insertion sort-ও এভাবেই element ঢোকায়।

   **আগে বেসিকটা বুঝি**

   - **Insertion sort:** বামের অংশ সাজানো। নতুন element-টি (**key**) হাতে তুলে নিই। তার চেয়ে বড়গুলো এক ঘর করে সরে, ফাঁকা জায়গায় key বসে।
   - **Binary heap:** এমন একটি tree, যা array-তে রাখা হয়। **Max-heap**-এ প্রতিটি parent তার child-দের চেয়ে বড় বা সমান।

   **এবার প্রশ্নটা সমাধান করি**

   ![Max heap-এ 15 ঢোকানো: প্রথমে একদম শেষে বসে, পরে 3 ও 10-কে নামিয়ে নিজে উপরে ওঠে](images/data-structure-max-heap-insertion.png)
   *কালো ঘরের 15 কীভাবে উপরে উঠল, দেখুন। Source: GeeksforGeeks.*

   - ধাপ ১: 15 বসল প্রথম খালি জায়গায়, অর্থাৎ শেষে।
   - ধাপ ২: তার parent 3, যা 15-এর চেয়ে ছোট। তাই 3 নিচে নামল, 15 উপরে উঠল।
   - ধাপ ৩: এবার parent 10, সেটিও ছোট। 10 নামল, 15 একদম উপরে (root) উঠল।

   মিলিয়ে দেখি:

   | | Insertion sort | Heap-এ insert |
   |---|---|---|
   | কোন পথে চলে | sorted অংশ ধরে বামে | child থেকে parent ধরে উপরে |
   | কাকে সরায় | বড় element-দের | ছোট parent-দের |
   | কখন থামে | ঠিক জায়গা পেলে | ঠিক জায়গা পেলে |

   "হাতে ধরো, অন্যদের সরাও, ফাঁকায় বসাও": দুই জায়গায় একই কৌশল। প্রশ্নটির ভাষা একটু অস্পষ্ট, তবে মিলটি এই insert করার ধরনে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Quick sort pivot ধরে array ভাগ করে।
   - (c) Merge sort অর্ধেক করে ভাগ করে, তারপর জোড়া দেয়।
   - (d) Radix sort digit ধরে ধরে সাজায়, পুরো মান তুলনা করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Heap-এ insert ও সবচেয়ে বড়টি delete: দুটিই O(log n)। n টি item থেকে heap বানানো: O(n)।
   - Index 0 থেকে শুরু হলে i-এর parent = (i−1)/2, child = 2i+1 ও 2i+2।
   - **Heap sort** কিন্তু **selection sort**-এর মতো: বারবার সবচেয়ে বড়টি বেছে নেয়।

   </blockquote>
   </details>

19. **Which of the following is not a stable sorting algorithm in its typical implementation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1013]*  
    A) Selection Sort  
    B) Quick Sort  
    C) Merge sort  
    D) Insertion Sort

   answer: B — Quick Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Quick Sort।** Quick Sort দূরের দুটি element-এর জায়গা বদলায়, তাই সমান মানের দুটি element-এর আগের ক্রম উল্টে যেতে পারে।

   **আগে বেসিকটা বুঝি**

   **Stable** sort মানে সমান মানের element-গুলো শুরুতে যে ক্রমে ছিল, সাজানোর পরেও সেই ক্রমে থাকে।

   ধরুন, নম্বর ধরে ছাত্র সাজাচ্ছেন। শুরুতে Rahim (80) ছিল Karim (80)-এর আগে:

   | শুরুতে | Stable sort | Stable নয়, এমন sort |
   |---|---|---|
   | Rahim 80 | Salma 70 | Salma 70 |
   | Karim 80 | Rahim 80 | Karim 80 |
   | Salma 70 | Karim 80 | Rahim 80 |

   দুটিই নম্বর অনুযায়ী ঠিক, কিন্তু শেষেরটিতে Rahim আর Karim উল্টে গেছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Quick Sort **partition** করার সময় ছোটগুলোকে pivot-এর বামে, বড়গুলোকে ডানে পাঠায়।
   - ধাপ ২: এজন্য একটি element এক swap-এ অনেক ঘর লাফিয়ে যেতে পারে, মাঝে সমান মানের কেউ থাকলেও।
   - ধাপ ৩: তাই ক্রমের নিশ্চয়তা নেই, অর্থাৎ stable নয়।

   **প্রশ্নটির একটি দুর্বলতা:** সাধারণ Selection Sort-ও **stable নয়**। যেমন `[4a, 4b, 1]`-এ 4a আর 1 swap হলে হয় `[1, 4b, 4a]`। তাই অপশন (A)-ও আসলে ঠিক। প্রশ্নকর্তার দেওয়া উত্তর Quick Sort, পরীক্ষায় এমন প্রশ্নে সেটিই বাছুন।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Selection Sort-ও stable নয় (উপরে দেখুন), তবে দেওয়া উত্তর এটি নয়।
   - (C) Merge sort-এ দুই পাশে সমান মান পেলে বামেরটি আগে নেওয়া হয়, তাই stable।
   - (D) Insertion Sort সমান মান পেলে থেমে যায়, তাকে টপকায় না, তাই stable।

   **পরীক্ষার জন্য মনে রাখুন**

   | Stable | Stable নয় |
   |---|---|
   | Bubble, Insertion, Merge, Counting, Radix | Selection, Quick, Heap, Shell |

   - এই তালিকা প্রচলিত রূপের জন্য; কোড বদলে অন্য রকমও লেখা যায়।
   - মানের সঙ্গে শুরুর index-ও তুলনা করলে যেকোনো sort-কে stable বানানো যায়, তবে বাড়তি জায়গা লাগে।

   </blockquote>
   </details>

20. **You have to sort 1GB of data with only 100MB of available main memory. Which sorting technique will be more appropriate?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1013]*  
    A) Heap sort  
    B) Insertion sort  
    C) Quick sort  
    D) Merge sort

   answer: D — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Merge sort।** Data RAM-এর চেয়ে 10 গুণ বড়, তাই টুকরা টুকরা করে সাজিয়ে পরে জোড়া দিতে হবে; merge sort ঠিক এই কাজটিই করে।

   **আগে বেসিকটা বুঝি**

   - **Main memory** মানে RAM। CPU যে data নিয়ে কাজ করবে, তা RAM-এ আনতে হয়।
   - এখানে RAM মাত্র 100MB, data 1GB। একবারে সব আনা যাবে না, বাকিটা থাকবে disk-এ।
   - এমন অবস্থায় সাজানোকে বলে **external sorting**। আর সব data RAM-এ ধরলে **internal sorting**।
   - Disk-এ এদিক-ওদিক লাফিয়ে পড়া খুব ধীর; পরপর পড়ে যাওয়া তুলনায় অনেক দ্রুত।

   **এবার প্রশ্নটা সমাধান করি**

   ![1 GB data-র 100 MB করে টুকরা RAM-এ sort হয়ে sorted run হচ্ছে, তারপর সব run merge হয়ে sorted 1 GB](images/algorithm-external-merge-sort-0020.svg)
   *বাম থেকে ডানে দেখুন: টুকরা, sorted run, তারপর একসঙ্গে merge।*

   - ধাপ ১: 1GB-কে 100MB করে ভাগ করলে প্রায় 1000 / 100 = 10টি টুকরা।
   - ধাপ ২: প্রতিটি টুকরা RAM-এ এনে সাজিয়ে disk-এ ফেরত লিখি। প্রতিটি sorted টুকরার নাম **run**।
   - ধাপ ৩: 10টি run-এর শুধু সামনের অল্প অংশ RAM-এ আনি। সামনের element-গুলোর মধ্যে সবচেয়ে ছোটটি নিয়ে ফলাফলে লিখি, বারবার।

   প্রতিটি run শুরু থেকে শেষ পর্যন্ত পরপর পড়া হয়, disk-এ লাফাতে হয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Heap sort parent আর child-এর মধ্যে লাফায়; disk-এ তা খুব ধীর।
   - (B) Insertion sort O(n²), আর বারবার data সরায়। এত বড় data-তে চলবে না।
   - (C) সাধারণ quick sort-এর partition ধরে নেয় পুরো data হাতের কাছে (RAM-এ) আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - External sorting → **Merge sort** (external merge sort)।
   - একসঙ্গে k টি run জোড়া দেওয়াকে বলে **k-way merge**; সবচেয়ে ছোটটি খুঁজতে min-heap লাগে।
   - External sorting-এ আসল খরচ disk থেকে পড়া-লেখা (I/O)।
   - Linked list → Merge sort; কম বাড়তি memory → Heap sort।

   </blockquote>
   </details>

21. **Randomized quicksort is an extension of quicksort where the pivot is chosen randomly. What is the worst-case complexity of sorting n numbers using randomized quicksort?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1014]*  
    A) O(n)  
    B) O(n²)  
    C) O (n log n)  
    D) O(n!)

   answer: B — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) O(n²)।** Pivot random হলেও ভাগ্য খুব খারাপ হলে প্রতিবার সবচেয়ে বাজে pivot পড়তে পারে, তখন সময় O(n²)।

   **আগে বেসিকটা বুঝি**

   Quicksort একটি **pivot** বেছে ছোটগুলো বামে, বড়গুলো ডানে রাখে, তারপর দুই পাশে একই কাজ করে।

   - Pivot মাঝামাঝি পড়লে দুই পাশ প্রায় সমান। কাজ তাড়াতাড়ি শেষ।
   - Pivot সবচেয়ে ছোট বা সবচেয়ে বড় হলে একপাশ খালি। পুরো একটি partition করে মাত্র একটি element কমল।

   সাধারণ quicksort-এ প্রথম element pivot হলে sorted array-তে প্রতিবারই এই খারাপ অবস্থা হয়। **Randomized** quicksort এলোমেলো pivot নেয়, যাতে কোনো নির্দিষ্ট input সবসময় খারাপ না হয়।

   **এবার প্রশ্নটা সমাধান করি**

   "Worst case" মানে সবচেয়ে খারাপ যা ঘটতে পারে, তার সম্ভাবনা যত কমই হোক। n = 5 ধরি, প্রতিবার সবচেয়ে ছোটটি pivot পড়ল:

   | ধাপ | বাকি element | এই ধাপে কাজ (প্রায়) |
   |---|---|---|
   | ১ | 5 | 5 |
   | ২ | 4 | 4 |
   | ৩ | 3 | 3 |
   | ৪ | 2 | 2 |
   | ৫ | 1 | 1 |

   মোট 5 + 4 + 3 + 2 + 1 = 15। সাধারণভাবে:

   $$n + (n-1) + \dots + 1 = \frac{n(n+1)}{2}$$

   এখানে বড় অংশটি n²/2, তাই **O(n²)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(n) সময়ে কোনো comparison sort সব input সাজাতে পারে না।
   - (C) O(n log n) হলো **expected** বা গড় সময়। প্রশ্ন worst case-এর, এটাই ফাঁদ।
   - (D) O(n!) হলো n টি element কতভাবে সাজানো যায় তার সংখ্যা, quicksort-এর সময় নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Randomized quicksort: expected O(n log n), worst O(n²)।
   - গড়ে তুলনা লাগে প্রায় 2n ln n, যা প্রায় 1.39 n log₂ n।
   - Worst case: T(n) = T(n−1) + O(n)। Best case: T(n) = 2T(n/2) + O(n)।
   - Worst case-ও O(n log n) চাইলে median-of-medians pivot, অথবা **introsort** (খারাপ দেখলে heap sort-এ চলে যায়)।

   </blockquote>
   </details>

22. **The complexity of Bubble sort algorithm is-** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 217 (ET: AUST)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1028], [ICB Assistant Programmer 2017 NPU PreliAna 1031], [NPU PreliAna 727]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

   answer: C — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) O(n²)।** Bubble sort বারবার পুরো array ঘুরে পাশাপাশি element তুলনা করে, তাই n দ্বিগুণ হলে কাজ প্রায় চারগুণ হয়।

   **আগে বেসিকটা বুঝি**

   - **Complexity** বলে, element-এর সংখ্যা n বাড়লে কাজ কী হারে বাড়ে।
   - **Bubble sort** পাশাপাশি দুটি element দেখে, বামেরটি বড় হলে জায়গা বদলায়। একবার শেষ পর্যন্ত গেলে তাকে বলে এক **pass**।
   - প্রতি pass-এ বাকিদের মধ্যে সবচেয়ে বড়টি শেষে পৌঁছায়, তাই পরের pass-এ একটি element কম দেখতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 5টি element হলে তুলনা লাগে 4 + 3 + 2 + 1 = 10টি।
   - ধাপ ২: n টি element হলে:

   $$(n-1) + (n-2) + \dots + 1 = \frac{n(n-1)}{2}$$

   - ধাপ ৩: গুণ করলে n²/2 − n/2। n বড় হলে n²/2-ই আসল অংশ।
   - ধাপ ৪: Big-O-তে ধ্রুব সংখ্যা 1/2 আর ছোট অংশ বাদ যায়, থাকে **O(n²)**।

   প্রশ্নে best, average বা worst কিছু বলা না থাকলে সাধারণত average বা worst case ধরা হয়। Bubble sort-এ দুটিই O(n²)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(n) শুধু best case: array আগে থেকেই sorted, আর swap না হলে থামার নিয়ম আছে।
   - (B) O(log n) হলো binary search-এর সময়। সাজাতে গেলে অন্তত সব element দেখতে হয়।
   - (D) O(n log n) হলো merge sort, heap sort আর গড়ে quick sort-এর সময়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Bubble sort | মান |
   |---|---|
   | Best | O(n), আগে থামার নিয়ম থাকলে |
   | Average, Worst | O(n²) |
   | সর্বোচ্চ তুলনা ও swap | n(n−1)/2 |
   | বাড়তি জায়গা | O(1) |
   | Stable, In-place | দুটিই হ্যাঁ |

   </blockquote>
   </details>

23. **Bubble sort algorithm sorts n data items using?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 235 (ET: N/A)]*  
    A) O(n²) Comparisons  
    B) O(n) Comparisons  
    C) O(n log n) Comparisons  
    D) O(n) Comparisons

   answer: A — O(n²) Comparisons  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) O(n²) Comparisons।** Bubble sort প্রতি pass-এ পাশাপাশি জোড়াগুলো তুলনা করে, আর সব pass মিলিয়ে তুলনার সংখ্যা n²-এর হারে বাড়ে।

   **আগে বেসিকটা বুঝি**

   **Comparison** মানে "এই দুটির মধ্যে কোনটি বড়?" একবার দেখা। Bubble sort-এ দুটি loop থাকে:

   ```c
   for (i = 0; i < n - 1; i++)
       for (j = 0; j < n - 1 - i; j++)
           if (a[j] > a[j + 1])   // একটি comparison
               swap(a[j], a[j + 1]);
   ```

   - বাইরের loop বলে কততম pass চলছে।
   - ভেতরের loop পাশাপাশি দুটি করে element তুলনা করে।
   - `- i` আছে, কারণ আগের pass-গুলোতে শেষের i টি element জায়গা পেয়ে গেছে।

   **এবার প্রশ্নটা সমাধান করি**

   n = 4 ধরে ভেতরের loop কতবার চলে, দেখি:

   | i | j-এর মান | Comparison |
   |---|---|---|
   | 0 | 0, 1, 2 | 3 |
   | 1 | 0, 1 | 2 |
   | 2 | 0 | 1 |

   - ধাপ ১: মোট 3 + 2 + 1 = 6 = 4 × 3 / 2।
   - ধাপ ২: n-এর জন্য সূত্র **n(n−1)/2**, যা প্রায় n²/2।
   - ধাপ ৩: ধ্রুব 1/2 বাদ দিলে **O(n²)** comparisons।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) O(n) তুলনা লাগে শুধু best case-এ: array আগে থেকেই sorted, আর swap না হলে থামার নিয়ম আছে।
   - (C) O(n log n) তুলনা লাগে merge sort, heap sort আর গড়ে quick sort-এ।
   - (D) এটি (B)-এর হুবহু একই লেখা, ছাপার ভুল হতে পারে। একই কারণে ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   | Sort | Comparison (worst) | Swap বা সরানো (worst) |
   |---|---|---|
   | Bubble | n(n−1)/2 | n(n−1)/2 |
   | Selection | n(n−1)/2, সবসময় | n−1 |
   | Insertion | n(n−1)/2 | n(n−1)/2 |
   | Merge | প্রায় n log₂ n | copy করে |

   - একটির ভেতর আরেকটি loop, দুটিই n-এর ওপর নির্ভর করে চললে সাধারণত O(n²)।
   - যেকোনো comparison sort-এর worst case-এর নিচের সীমা Ω(n log n)।

   </blockquote>
   </details>

24. **Quicksort can be categorized as:** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1022]*  
    A) Brute force technique  
    B) Divide and conquer  
    C) Greedy algorithm  
    D) Dynamic programming

   answer: B — Divide and conquer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Divide and conquer।** Quicksort pivot দিয়ে array-কে দুই ভাগ করে, তারপর দুই ভাগ আলাদা করে সাজায়।

   **আগে বেসিকটা বুঝি**

   অপশনগুলো চারটি আলাদা সমস্যা সমাধানের কৌশল:

   | কৌশল | সহজ কথায় |
   |---|---|
   | Brute force | সব সম্ভাবনা একে একে চেষ্টা করা |
   | Divide and conquer | বড় কাজ একই ধরনের ছোট কাজে ভাগ করা |
   | Greedy | প্রতি ধাপে তখন যা সবচেয়ে ভালো, তা-ই নেওয়া |
   | Dynamic programming | ছোট উত্তর লিখে রেখে আবার ব্যবহার করা |

   **এবার প্রশ্নটা সমাধান করি**

   ![10, 30, 40, 90, 80 array-তে pivot 40; বামে 10, 30 এবং ডানে 90, 80 আলাদা করে সাজানো হবে](images/algorithm-quick-sort-partition-recursion.webp)
   *মাঝের 40 হলো pivot, সে নিজের জায়গায় বসে গেছে। Source: GeeksforGeeks.*

   - ধাপ ১ (divide): 40-এর চেয়ে ছোট 10, 30 বামে; বড় 90, 80 ডানে।
   - ধাপ ২ (conquer): বাম আর ডান অংশে আবার quicksort চালাই। ডানের 90, 80 হয়ে যায় 80, 90।
   - ধাপ ৩ (combine): কিছু করতে হয় না। বামের সবাই 40-এর ছোট, ডানের সবাই বড়, তাই পুরো array-ই সাজানো: 10, 30, 40, 80, 90।

   ভাগ করো, ছোট অংশ সমাধান করো: এটাই divide and conquer।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Brute force হলে সব রকম সাজানো ক্রম চেষ্টা করতে হতো; quicksort তা করে না।
   - (C) Greedy-র উদাহরণ Huffman coding, Kruskal, Prim, Dijkstra।
   - (D) Dynamic programming-এ একই ছোট সমস্যা বারবার আসে। Quicksort-এর দুই ভাগ সম্পূর্ণ আলাদা, তাই লিখে রাখার কিছু নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Quick sort | Merge sort |
   |---|---|---|
   | আসল পরিশ্রম | ভাগ করায় | জোড়া দেওয়ায় |
   | Worst time | O(n²) | O(n log n) |
   | Stable | না | হ্যাঁ |
   | Array-তে আলাদা জায়গা | O(log n) stack | O(n) |

   - আরও divide and conquer: Binary search, Strassen-এর matrix multiplication, closest pair of points।

   </blockquote>
   </details>

25. **The complexity of Bubble sort algorithm is-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

   answer: C — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) O(n²)।** Bubble sort-এ একটি loop-এর ভেতরে আরেকটি loop চলে, দুটিই প্রায় n বার, তাই কাজ প্রায় n × n।

   **আগে বেসিকটা বুঝি**

   Bubble sort-কে দুই ভাগে ভাবুন:

   - **ভেতরের কাজ:** array-র শুরু থেকে শেষ পর্যন্ত হেঁটে পাশাপাশি দুটি element দেখা, উল্টো থাকলে জায়গা বদলানো। এতে একটি element (বাকিদের মধ্যে সবচেয়ে বড়) শেষে ঠিক জায়গা পায়।
   - **বাইরের কাজ:** ভেতরের কাজটি বারবার করা, কারণ প্রতিবারে নিশ্চিতভাবে একটি element-ই ঠিক জায়গায় বসে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি element ছাড়া বাকি সবাইকে বসাতে সর্বোচ্চ n−1 বার হাঁটতে হয়।
   - ধাপ ২: প্রথমবার হাঁটতে n−1টি তুলনা, পরেরবার n−2টি, শেষে 1টি।
   - ধাপ ৩: যোগফল n(n−1)/2। n দশগুণ হলে কী হয় দেখুন:

   | n | তুলনা n(n−1)/2 |
   |---|---|
   | 10 | 45 |
   | 100 | 4,950 |
   | 1000 | 4,99,500 |

   n দশগুণ হলে কাজ প্রায় 100 গুণ, মানে 10²। এই বাড়ার হারকেই লেখা হয় **O(n²)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(n) হলে n দশগুণে কাজও দশগুণ হতো। এটি শুধু sorted input-এ, আগে থামার নিয়ম থাকলে।
   - (B) O(log n) হলো binary search-এর সময়।
   - (D) O(n log n) হলো merge sort ও heap sort-এর সময়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bubble sort: Best O(n), Average O(n²), Worst O(n²)।
   - Worst case হয় উল্টো সাজানো input-এ; তখন pass লাগে n−1টি।
   - বাড়তি জায়গা O(1), তাই in-place; আর stable-ও।
   - Bubble, Selection, Insertion: তিনটিরই গড় সময় O(n²)।

   </blockquote>
   </details>

26. **Which is the slowest algorithm?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 244 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1045]*  
    A) Bubble Sort  
    B) Quick sort  
    C) Heap sort  
    D) None

   answer: A — Bubble Sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Bubble Sort।** Bubble sort গড়ে O(n²) সময় নেয়, আর quick sort ও heap sort নেয় O(n log n); তাই bubble sort সবচেয়ে ধীর।

   **আগে বেসিকটা বুঝি**

   Algorithm-এর গতি মাপা হয় ঘড়ি দিয়ে নয়, কাজ বাড়ার হার দিয়ে:

   - O(n²): n দ্বিগুণ হলে কাজ প্রায় 4 গুণ।
   - O(n log n): n দ্বিগুণ হলে কাজ দ্বিগুণের সামান্য বেশি।

   তাই data যত বড়, O(n²) তত পিছিয়ে পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি 10 লাখ (10⁶) element সাজাতে হবে:

   | Sort | গড় সময় | আনুমানিক ধাপ |
   |---|---|---|
   | Bubble | O(n²) | 10⁶ × 10⁶ = 10¹² |
   | Quick | O(n log n) | 10⁶ × 20 = 2 × 10⁷ |
   | Heap | O(n log n) | 10⁶ × 20 = 2 × 10⁷ |

   - ধাপ ১: 20 এসেছে log₂ 10⁶ থেকে, কারণ 2²⁰ প্রায় 10 লাখ।
   - ধাপ ২: 10¹² ÷ (2 × 10⁷) = 50,000। মানে bubble sort-এর কাজ প্রায় পঞ্চাশ হাজার গুণ বেশি।

   Bubble sort ধীর কারণ সে শুধু পাশাপাশি swap করে। দূরের element-কে নিজের জায়গায় যেতে এক ঘর এক ঘর করে এগোতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Quick sort বাস্তবে সাধারণত সবচেয়ে দ্রুতগুলোর একটি। O(n²) হয় শুধু বিরল worst case-এ।
   - (C) Heap sort worst case-এও O(n log n)।
   - (D) "None" নয়, কারণ তিনটির মধ্যে bubble sort স্পষ্টভাবেই সবচেয়ে ধীর।

   **পরীক্ষার জন্য মনে রাখুন**

   | হার | Sort |
   |---|---|
   | O(n²) | Bubble, Selection, Insertion |
   | O(n log n) | Merge, Heap, Quick (গড়ে) |
   | O(n + k) | Counting |

   - O(n²) দলের মধ্যে বাস্তবে সাধারণত Insertion তুলনামূলক দ্রুত, Bubble সবচেয়ে ধীর।

   </blockquote>
   </details>

27. **__________sort uses a divide and conquer approach.** *[49th Special BCS (Computer Science) NPU PreliAna 842]*  
   (a) Insertion  
   (b) Quick  
   (c) Bubble  
   (d) Selection

   answer: b — Quick  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Quick।** Quick sort array-কে দুই ভাগে ভাগ করে প্রতিটি ভাগ আলাদা সাজায়, আর এটাই divide and conquer।

   **আগে বেসিকটা বুঝি**

   **Divide and conquer** মানে "ভাগ করো, জয় করো"। বড় সমস্যাকে একই রকম ছোট সমস্যায় ভাগ করা হয়, ছোটগুলো সমাধান করা হয়, তারপর উত্তরগুলো মেলানো হয়।

   শূন্যস্থানে তাই এমন sort বসবে, যে array-কে ভাগ করে কাজ করে।

   **এবার প্রশ্নটা সমাধান করি**

   `[6, 2, 9, 4]`-কে quick sort দিয়ে সাজাই। **Pivot** (যাকে ধরে ভাগ হয়) নিলাম 4:

   - ধাপ ১, divide: 4-এর ছোট হলো 2, বড় হলো 6 আর 9। সাজালে: `[2]` 4 `[6, 9]`।
   - ধাপ ২, conquer: বামে একটি মাত্র element, সাজানোই আছে। ডানে 6, 9-ও একই নিয়মে সাজানো হলো।
   - ধাপ ৩, combine: কিছু করতে হলো না। উত্তর `[2, 4, 6, 9]`।

   ভাগ করার ধাপটি থাকায় এটি divide and conquer।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Insertion sort একটি করে element নিয়ে sorted অংশে ঢোকায়; সমস্যা ভাগ করে না।
   - (c) Bubble sort পাশাপাশি element swap করে করে পুরো array ঘোরে।
   - (d) Selection sort বারবার সবচেয়ে ছোটটি খুঁজে সামনে আনে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Divide and conquer sort দুটি: **Quick sort** ও **Merge sort**।
   - এই দলের আরও algorithm: Binary search, Strassen, Karatsuba, closest pair of points।
   - Quick sort (ভালো ভাগ): T(n) = 2T(n/2) + O(n) → O(n log n)।
   - Binary search: T(n) = T(n/2) + O(1) → O(log n)।

   </blockquote>
   </details>

## Graph Algorithms (25)

1. **Which algorithm explores a graph level by level?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DFS  
   B) BFS  
   C) Greedy search  
   D) Backtracking

   answer: B — BFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) BFS।** BFS আগে শুরুর কাছের সব vertex দেখে, তারপর তার পরের স্তর, এভাবে level ধরে এগোয়।

   **আগে বেসিকটা বুঝি**

   - **Graph** হলো কিছু বিন্দু (**vertex**) আর তাদের জোড়া লাগানো রেখা (**edge**)।
   - **Level** মানে শুরুর vertex থেকে সবচেয়ে কম কয়টি edge পার হতে হয়।
   - **BFS** = Breadth-First Search। Breadth মানে চওড়া, অর্থাৎ আগে পাশে ছড়ায়, পরে গভীরে যায়। পানিতে ঢিল ফেললে ঢেউ যেমন গোল হয়ে ছড়ায়, তেমন।

   ![0 থেকে 4 নম্বর vertex-এর graph; level 0-এ 0, level 1-এ 1 ও 2, level 2-এ 3 ও 4](images/algorithm-bfs-levels-0028.svg)
   *রঙিন স্তরগুলো দেখুন: একটি স্তর শেষ না করে BFS নিচে নামে না।*

   **এবার প্রশ্নটা সমাধান করি**

   BFS একটি **queue** ব্যবহার করে। Queue মানে লাইন: যে আগে ঢোকে, সে আগে বের হয় (**FIFO**)।

   | ধাপ | বের হলো | নতুন ঢুকল | Queue-তে আছে |
   |---|---|---|---|
   | শুরু | - | 0 | 0 |
   | ১ | 0 | 1, 2 | 1, 2 |
   | ২ | 1 | নেই | 2 |
   | ৩ | 2 | 3, 4 | 3, 4 |
   | ৪ | 3 | নেই | 4 |
   | ৫ | 4 | নেই | খালি |

   ক্রম: 0, তারপর 1, 2, তারপর 3, 4। ঠিক level by level।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) DFS এক পথ ধরে যত গভীরে পারে যায়, আটকে গেলে ফিরে আসে।
   - (C) Greedy search যে node-কে তখন সবচেয়ে ভালো মনে হয়, সেদিকে যায়; level মানে না।
   - (D) Backtracking এক পথে এগোয়, ব্যর্থ হলে শেষ সিদ্ধান্ত বাতিল করে ফেরে। চলার ধরন DFS-এর মতো।

   **পরীক্ষার জন্য মনে রাখুন**

   | | BFS | DFS |
   |---|---|---|
   | Data structure | Queue | Stack বা recursion |
   | চলার ধরন | Level by level | আগে গভীরে |
   | Unweighted shortest path | দেয় | নিশ্চয়তা নেই |
   | Time (adjacency list) | O(V + E) | O(V + E) |

   - Tree-তে BFS-ই হলো level-order traversal।
   - DFS-এর কাজ: topological sort, cycle detection, strongly connected components।

   </blockquote>
   </details>

2. **Which algorithm is most suitable for finding the shortest path between two vertices in an unweighted graph?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 777]*  
   (a) Prim's algorithm  
   (b) Depth-First Search (DFS)  
   (c) Breadth-First Search (BFS)  
   (d) Kruskal's algorithm

   answer: c — Breadth-First Search (BFS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Breadth-First Search (BFS)।** Unweighted graph-এ সব edge সমান, তাই যে পথে edge সবচেয়ে কম সেটিই shortest; BFS ঠিক সেই পথটিই খুঁজে পায়।

   **আগে বেসিকটা বুঝি**

   - **Weighted graph**-এ প্রতিটি edge-এ একটি সংখ্যা থাকে, যেমন রাস্তার দূরত্ব। **Unweighted**-এ সংখ্যা নেই, সব edge-এর দাম সমান।
   - তাই unweighted graph-এ "shortest path" মানে শুধু **কম edge**-এর পথ।

   ![S থেকে T যাওয়ার দুটি পথ: S-A-B-T তে 3টি edge, S-C-T তে 2টি edge](images/algorithm-bfs-fewest-edges-0029.svg)
   *সবুজ পথে 2টি edge, লাল পথে 3টি। সবুজটিই shortest।*

   **এবার প্রশ্নটা সমাধান করি**

   BFS দূরত্ব ধরে ধরে ছড়ায়। ছবিতে S থেকে শুরু করলে:

   - ধাপ ১: দূরত্ব 1-এ পায় A আর C।
   - ধাপ ২: দূরত্ব 2-এ পায় B (A হয়ে) আর **T** (C হয়ে)।
   - ধাপ ৩: T প্রথমবার পাওয়া গেল দূরত্ব 2-এ। এর কম দূরত্বের সবাইকে আগেই দেখা হয়ে গেছে, সেখানে T ছিল না। তাই 2-ই সবচেয়ে ছোট।

   কোন vertex থেকে এসেছি (**parent**) লিখে রাখলে T → C → S ধরে পিছিয়ে পুরো পথটিও পাওয়া যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Prim's algorithm **Minimum Spanning Tree** বানায়: সব vertex-কে সবচেয়ে কম মোট খরচে জোড়া দেয়। দুই vertex-এর পথ খোঁজে না।
   - (b) DFS এক পথ ধরে গভীরে যায়। ছবিতে সে আগে S-A-B-T পেয়ে যেতে পারে, যা shortest নয়।
   - (d) Kruskal's algorithm-ও Minimum Spanning Tree বানায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Algorithm | কোন সমস্যা | Time |
   |---|---|---|
   | BFS | Unweighted shortest path | O(V + E) |
   | Dijkstra | Weight ঋণাত্মক নয়, এক source | O((V + E) log V) |
   | Bellman-Ford | ঋণাত্মক weight-ও চলে, এক source | O(V × E) |
   | Floyd-Warshall | সব জোড়ার shortest path | O(V³) |

   - BFS → **queue**, DFS → **stack**।

   </blockquote>
   </details>

3. **Which algorithm finds the shortest paths from a single source in a graph with non-negative edge weights?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 777]*  
   (a) Prim's algorithm  
   (b) Kruskal's algorithm  
   (c) Dijkstra's algorithm  
   (d) Binary search

   answer: c — Dijkstra's algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Dijkstra's algorithm।** এক জায়গা থেকে বাকি সব জায়গার সবচেয়ে কম খরচের পথ বের করতে Dijkstra ব্যবহার হয়, যদি কোনো weight ঋণাত্মক না হয়।

   **আগে বেসিকটা বুঝি**

   - **Single source** মানে শুরু একটি নির্দিষ্ট vertex থেকে।
   - **Edge weight** মানে ওই edge পার হওয়ার খরচ বা দূরত্ব। **Non-negative** মানে 0 বা তার বেশি।
   - **Dijkstra**-র কৌশল: এখন পর্যন্ত যার দূরত্ব সবচেয়ে কম, তাকে চূড়ান্ত করো। তারপর তার প্রতিবেশীদের দূরত্ব কমানো যায় কি না দেখো। এই কমানোর নাম **relaxation**।

   **এবার প্রশ্নটা সমাধান করি**

   ![A, B, C, D-র weighted graph; A থেকে shortest পথ A-C-B-D, দূরত্ব যথাক্রমে 0, 1, 3, 8](images/algorithm-dijkstra-abcd-0030.svg)
   *লাল সংখ্যা হলো A থেকে সবচেয়ে কম দূরত্ব, সবুজ রেখা সেই পথ।*

   A থেকে শুরু। ∞ মানে এখনও পথ জানা নেই:

   | চূড়ান্ত হলো | B | C | D | কী ঘটল |
   |---|---|---|---|---|
   | A (0) | 4 | 1 | ∞ | A-র প্রতিবেশী B ও C |
   | C (1) | 3 | 1 | 9 | C হয়ে B = 1 + 2, D = 1 + 8 |
   | B (3) | 3 | 1 | 8 | B হয়ে D = 3 + 5, যা 9-এর কম |
   | D (8) | 3 | 1 | 8 | শেষ |

   খেয়াল করুন, A থেকে B সরাসরি 4, কিন্তু C ঘুরে গেলে 3।

   ঋণাত্মক weight থাকলে সমস্যা হয়। Dijkstra একবার দূরত্ব চূড়ান্ত করলে আর বদলায় না, অথচ পরে ঋণাত্মক edge পথটিকে আরও সস্তা করে দিতে পারত।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Prim's সব vertex জুড়ে Minimum Spanning Tree বানায়, shortest path নয়।
   - (b) Kruskal's-ও Minimum Spanning Tree বানায়।
   - (d) Binary search sorted array-তে মান খোঁজে, graph-এর algorithm নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Dijkstra = **greedy**; min-heap দিয়ে O((V + E) log V)।
   - ঋণাত্মক weight → Bellman-Ford, O(V × E)।
   - সব জোড়া → Floyd-Warshall, O(V³)।
   - Weight নেই → BFS, O(V + E)।

   </blockquote>
   </details>

4. **Which algorithm is commonly used to find strongly connected components in a directed graph?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 778]*  
   (a) Prim's algorithm  
   (b) Kruskal's algorithm  
   (c) Tarjan's algorithm  
   (d) A\\* search

   answer: c — Tarjan's algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Tarjan's algorithm।** Tarjan's algorithm একবার DFS চালিয়েই directed graph-এর সব strongly connected component বের করে।

   **আগে বেসিকটা বুঝি**

   - **Directed graph**-এ edge-এর দিক থাকে, একমুখী রাস্তার মতো।
   - **Strongly connected component (SCC)** হলো vertex-দের এমন সবচেয়ে বড় দল, যেখানে যে কেউ তীর ধরে দলের যে কারও কাছে যেতে পারে, আবার ফিরেও আসতে পারে।

   ![সাতটি vertex-এর directed graph; 1, 2, 3, 4 এক বৃত্তে আর 5, 6, 7 আরেক বৃত্তে](images/data-structure-strongly-connected-components.webp)
   *বাম বৃত্ত থেকে ডানে যাওয়ার তীর আছে, কিন্তু ফেরার তীর নেই; তাই দুটি আলাদা SCC। Source: GeeksforGeeks.*

   ছবিতে 1 → 2 → 3 → 4 → 1 ঘুরে আসা যায়, তাই এরা এক দল। 5 → 6 → 7 → 5-ও এক দল।

   **এবার প্রশ্নটা সমাধান করি**

   Tarjan কীভাবে দল চেনে, সহজ করে বলি:

   - ধাপ ১: DFS চালিয়ে প্রতিটি vertex-কে একটি ক্রমিক নম্বর দেয় (**discovery time**)।
   - ধাপ ২: প্রতিটি vertex থেকে সবচেয়ে আগের কোন নম্বরে ফেরা যায়, তা রাখে (**low-link**)।
   - ধাপ ৩: যে vertex থেকে নিজের চেয়ে আগে ফেরা যায় না, সে একটি দলের শুরু। Stack থেকে সে পর্যন্ত সবাইকে তুলে নিলেই একটি SCC।

   একবার DFS-ই যথেষ্ট, তাই সময় O(V + E)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Prim's Minimum Spanning Tree বানায়, তা-ও undirected weighted graph-এ।
   - (b) Kruskal's-ও Minimum Spanning Tree-র।
   - (d) A\* search শুরু থেকে লক্ষ্যে যাওয়ার একটি ভালো পথ খোঁজে, সামনে আর কত খরচ তার আন্দাজ (**heuristic**) ধরে।

   **পরীক্ষার জন্য মনে রাখুন**

   - SCC-র দুটি algorithm: **Tarjan** (একবার DFS) ও **Kosaraju** (দুবার DFS, দ্বিতীয়বার উল্টো তীরের graph-এ)। দুটিই O(V + E)।
   - SCC ধারণাটি **directed** graph-এর জন্য; undirected-এ বলা হয় connected component।
   - দিক বাদ দিলে তবেই সব জোড়া থাকে, এমন graph হলো **weakly connected**।

   </blockquote>
   </details>

5. **Which algorithm finds the shortest paths in a weighted graph with non-negative edge weights?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 786]*  
   (a) BFS  
   (b) Dijkstra  
   (c) DFS  
   (d) Prim

   answer: b — Dijkstra  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Dijkstra।** Weight আছে, কিন্তু কোনোটি ঋণাত্মক নয়, এমন graph-এ shortest path-এর জন্য Dijkstra-ই মানানসই।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের দুটি শব্দ ধরলেই উত্তর পাওয়া যায়:

   - **Weighted graph:** প্রতিটি edge-এর একটি খরচ আছে, যেমন ঢাকা থেকে কুমিল্লা 100 km।
   - **Non-negative weights:** কোনো খরচ 0-র কম নয়।

   **Shortest path** এখানে সবচেয়ে কম **মোট খরচের** পথ, সবচেয়ে কম edge-এর পথ নয়।

   **এবার প্রশ্নটা সমাধান করি**

   ছোট উদাহরণ: A থেকে C সরাসরি গেলে 10। আর A থেকে B 3, B থেকে C 4।

   | পথ | Edge | মোট খরচ |
   |---|---|---|
   | A → C | 1 | 10 |
   | A → B → C | 2 | 3 + 4 = **7** |

   - ধাপ ১: Dijkstra শুরুতে লেখে B = 3, C = 10।
   - ধাপ ২: সবচেয়ে কম দূরত্বের B-কে চূড়ান্ত করে। কারণ অন্য পথে ঘুরে এলে খরচ বাড়বে বা সমান থাকবে, কমবে না। এজন্যই non-negative শর্তটি লাগে।
   - ধাপ ৩: B হয়ে C-র খরচ 7, যা 10-এর কম। তাই C = 7।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) BFS শুধু edge গোনে। উপরের উদাহরণে সে 1 edge-এর A → C বেছে নিত, যার খরচ 10।
   - (c) DFS গভীরে যেতে থাকে; পথ পেলেও সেটি সবচেয়ে ছোট, এমন নিশ্চয়তা নেই।
   - (d) Prim সব vertex-কে কম মোট খরচে জোড়া দেয় (Minimum Spanning Tree)। দুটি vertex-এর মাঝের shortest path আলাদা জিনিস।

   **পরীক্ষার জন্য মনে রাখুন**

   - Weight নেই → **BFS**।
   - Weight আছে, ঋণাত্মক নয় → **Dijkstra**।
   - ঋণাত্মক weight আছে → **Bellman-Ford**; negative cycle-ও ধরে।
   - সব জোড়া দরকার → **Floyd-Warshall**।
   - Dijkstra-র সময়: min-heap দিয়ে O((V + E) log V), সাধারণ array দিয়ে O(V²)।
   - এটি directed ও undirected দুই graph-এই চলে।

   </blockquote>
   </details>

6. **(b) Write a real-life example where Depth-First Search (DFS) performs more efficiently than Breadth-First Search (BFS). Why is DFS better in that situation?** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 234]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: maze (গোলকধাঁধা) থেকে বের হওয়ার যেকোনো একটি পথ খোঁজা।** এখানে DFS ভালো, কারণ সে একবারে একটি পথ ধরে চলে আর শুধু সেই পথটুকুই মনে রাখে।

   **আগে বেসিকটা বুঝি**

   - **DFS** (Depth-First Search): এক পথ ধরে যত দূর যাওয়া যায় যায়। আটকে গেলে শেষ মোড়ে ফিরে (**backtrack**) অন্য পথ ধরে। এতে লাগে **stack** বা recursion।
   - **BFS** (Breadth-First Search): আগে 1 ধাপ দূরের সব জায়গা দেখে, তারপর 2 ধাপ দূরের সব। এতে লাগে **queue**।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন, একটি robot বড় maze-এ আটকে আছে। যেকোনো একটি বের হওয়ার পথ পেলেই চলবে।

   - ধাপ ১: DFS একটি করিডর ধরে হাঁটে। বন্ধ পেলে শেষ মোড়ে ফিরে অন্য করিডর ধরে। মানুষও maze-এ এভাবেই চলে।
   - ধাপ ২: DFS-কে মনে রাখতে হয় শুধু বর্তমান পথ। Memory লাগে প্রায় O(depth)।
   - ধাপ ৩: BFS-কে একই সঙ্গে সব খোলা করিডরের মাথা queue-তে রাখতে হয়। Memory লাগে প্রায় O(width)।

   হিসাব করে দেখি। প্রতি মোড়ে 2টি পথ, আর বের হওয়ার পথ 20 ধাপ গভীরে:

   | | কী মনে রাখতে হয় | পরিমাণ |
   |---|---|---|
   | DFS | একটি পথ, সঙ্গে প্রতি মোড়ের বাকি শাখা | কয়েক দশক |
   | BFS | 20 নম্বর level-এর সব মাথা | 2²⁰, প্রায় 10 লাখ |

   **কখন DFS ভালো:** memory কম, সমাধান অনেক গভীরে, আর যেকোনো একটি সমাধান হলেই চলে। Sudoku ও N-Queens একই কারণে DFS ধরনের backtracking দিয়ে করা হয়।

   **কখন DFS ভালো নয়:** সবচেয়ে **ছোট** পথ চাইলে। তখন BFS দরকার।

   **পরীক্ষার জন্য মনে রাখুন**

   | | DFS | BFS |
   |---|---|---|
   | Data structure | Stack | Queue |
   | Memory | O(depth) | O(width) |
   | Shortest path (unweighted) | নিশ্চয়তা নেই | নিশ্চিত |
   | ব্যবহার | Maze, puzzle, topological sort, cycle detection | Shortest path, level-order traversal |

   - Written উত্তরে তিনটি কথা লিখুন: উদাহরণ, memory-র যুক্তি, আর "যেকোনো একটি সমাধান যথেষ্ট"।

   </blockquote>
   </details>

7. **Which search algorithm expands nodes level by level before moving deeper? [ কোন সার্চ অ্যালগরিদমটি নোডগুলোকে স্তর (level) অনুযায়ী প্রসারিত করে তারপর গভীরে যায়?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 217]*  
   (a) DFS  
   (b) BFS  
   (c) Hill climbing  
   (d) A\*

   answer: b — BFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) BFS।** BFS একটি স্তরের সব node দেখা শেষ করে তবেই পরের গভীর স্তরে যায়।

   **আগে বেসিকটা বুঝি**

   - **Node expand করা** মানে node-টি দেখা এবং তার প্রতিবেশীদের পরে দেখার তালিকায় তোলা।
   - **Level** মানে শুরুর node থেকে দূরত্ব। শুরু = level 0, তার প্রতিবেশীরা = level 1।

   ![Level 0-এ 0, level 1-এ 1 ও 2, level 2-এ 3 ও 4 দেখানো graph](images/algorithm-bfs-levels-0028.svg)
   *উপরের স্তর শেষ হলে তবেই নিচের স্তর শুরু হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   BFS কেন স্তর ভাঙে না? কারণ তার তালিকাটি একটি **queue**, মানে আগে এলে আগে সুযোগ।

   - ধাপ ১: 0 দেখা হলো। তার প্রতিবেশী 1, 2 লাইনে দাঁড়াল।
   - ধাপ ২: 1 দেখা হলো। তার নতুন কোনো প্রতিবেশী নেই।
   - ধাপ ৩: 2 দেখা হলো। এবার 3, 4 লাইনের **পেছনে** দাঁড়াল।
   - ধাপ ৪: 3, তারপর 4।

   Level 2-এর node সবসময় level 1-এর পেছনে দাঁড়ায়, তাই আগে সুযোগ পায় না। ক্রম: **0, 1, 2, 3, 4**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DFS উল্টো কাজ করে: আগে গভীরে যায়, পরে ফিরে পাশের node দেখে।
   - (c) Hill climbing প্রতিবার সবচেয়ে ভালো প্রতিবেশীর দিকে সরে। আশপাশে আর ভালো কিছু না পেলে থেমে যায়, স্তর ধরে খোঁজে না।
   - (d) A\* যে node-এর `f(n) = g(n) + h(n)` সবচেয়ে কম, তাকে আগে নেয়। g = এ পর্যন্ত খরচ, h = লক্ষ্য পর্যন্ত আনুমানিক খরচ।

   **পরীক্ষার জন্য মনে রাখুন**

   | | BFS | DFS |
   |---|---|---|
   | Data structure | Queue | Stack |
   | Memory | বেশি (পুরো একটি level) | কম (একটি পথ) |
   | সমাধান থাকলে পাবেই? | হ্যাঁ, শাখা সীমিত হলে | অসীম গভীর graph-এ নিশ্চয়তা নেই |
   | Time | O(V + E) | O(V + E) |

   - BFS ও DFS হলো **uninformed** search; A\* হলো **informed** search, কারণ সে heuristic ব্যবহার করে।

   </blockquote>
   </details>

8. **A Hamiltonian Cycle must visit:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 854]*  
   (a) all edges once  
   (b) some vertices  
   (c) only leaves  
   (d) All vertices once

   answer: d — All vertices once  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All vertices once।** Hamiltonian cycle প্রতিটি vertex-এ ঠিক একবার যায়, তারপর শুরুর জায়গায় ফিরে আসে।

   **আগে বেসিকটা বুঝি**

   - **Vertex** হলো graph-এর বিন্দু, যেমন শহর। **Edge** হলো দুই বিন্দুর মাঝের রাস্তা।
   - **Cycle** মানে এমন পথ, যা যেখানে শুরু সেখানেই শেষ।
   - **Hamiltonian cycle** মানে সব শহর একবার করে ঘুরে বাড়ি ফেরা। সব রাস্তা ব্যবহার করা জরুরি নয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![0 থেকে 4 নম্বর vertex-এর graph, যেখানে 0-1-2-4-3-0 একটি Hamiltonian cycle](images/algorithm-hamiltonian-cycle-example.webp)
   *আঙুল দিয়ে 0 → 1 → 2 → 4 → 3 → 0 পথটি অনুসরণ করুন। Source: GeeksforGeeks.*

   - ধাপ ১: পথে vertex এসেছে 0, 1, 2, 4, 3। পাঁচটিই আছে, প্রতিটি একবার।
   - ধাপ ২: শেষে 0-তে ফিরেছি, তাই এটি cycle। শুধু শুরুর vertex-টি শেষে আবার আসে।
   - ধাপ ৩: 1-3 আর 1-4 edge দুটি ব্যবহারই হয়নি। তবু এটি Hamiltonian, কারণ শর্ত vertex নিয়ে, edge নিয়ে নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) সব **edge** একবার করে পার হলে সেটি **Euler circuit**। এটাই প্রশ্নের মূল ফাঁদ।
   - (b) কিছু vertex নয়, সব vertex-এ যেতে হবে।
   - (c) Leaf হলো tree-র এমন vertex যার মাত্র একটি edge। Tree-তে কোনো cycle-ই থাকে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | কী একবার করে | শুরুতে ফেরে? |
   |---|---|---|
   | Hamiltonian path | সব vertex | না |
   | Hamiltonian cycle | সব vertex | হ্যাঁ |
   | Euler path | সব edge | না |
   | Euler circuit | সব edge | হ্যাঁ |

   - মনে রাখার কৌশল: **E**uler = **E**dge।
   - Euler circuit চেনা সহজ: graph connected, আর সব vertex-এর degree জোড়।
   - Hamiltonian cycle আছে কি না বের করা **NP-complete**।
   - Travelling Salesman Problem সবচেয়ে সস্তা Hamiltonian cycle খোঁজে।

   </blockquote>
   </details>

9. **Find the shortest path.** *[BPDB Assistant Engineer (ICT) 10.05.2024 BTBX 395-396 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: প্রশ্নের graph-টি ছাপা নেই, তাই নির্দিষ্ট পথ বলা সম্ভব নয়।** তবে এমন প্রশ্ন Dijkstra's algorithm দিয়ে করা হয়; নিচে একটি নমুনা graph-এ পুরো নিয়মটি দেখানো হলো।

   **আগে বেসিকটা বুঝি**

   - Graph-এর প্রতিটি **edge**-এর একটি **weight** (দূরত্ব বা খরচ) থাকে।
   - **Shortest path** হলো যে পথের weight-গুলোর যোগফল সবচেয়ে কম।
   - **Dijkstra's algorithm** প্রতিবার সবচেয়ে কাছের vertex-টি চূড়ান্ত করে, তারপর তার প্রতিবেশীদের দূরত্ব কমানো যায় কি না দেখে। Weight ঋণাত্মক হলে এটি চলে না।

   ![ছয়টি vertex-এর weighted graph; 1 থেকে 5-এর shortest path 1-3-6-5 সবুজে, মোট 20](images/algorithm-dijkstra-six-vertex-path-0036.svg)
   *আমরা 1 থেকে 5 পর্যন্ত যাব। সবুজ পথটিই শেষে উত্তর হবে।*

   **এবার প্রশ্নটা সমাধান করি**

   শুরুতে 1-এর দূরত্ব 0, বাকি সবার ∞ (এখনও অজানা)। টেবিলের প্রতি row-তে একটি vertex চূড়ান্ত হয়:

   | চূড়ান্ত | 2 | 3 | 4 | 5 | 6 | কী বদলাল |
   |---|---|---|---|---|---|---|
   | 1 (0) | 7 | 9 | ∞ | ∞ | 14 | 1-এর প্রতিবেশী 2, 3, 6 |
   | 2 (7) | 7 | 9 | 22 | ∞ | 14 | 4 = 7 + 15 |
   | 3 (9) | 7 | 9 | 20 | ∞ | 11 | 4 = 9 + 11, 6 = 9 + 2 |
   | 6 (11) | 7 | 9 | 20 | 20 | 11 | 5 = 11 + 9 |
   | 4 (20) | 7 | 9 | 20 | 20 | 11 | 5 = 20 + 6 = 26, কমেনি |
   | 5 (20) | 7 | 9 | 20 | 20 | 11 | শেষ |

   পথ বের করতে পেছনে হাঁটুন: 5 এসেছে 6 থেকে, 6 এসেছে 3 থেকে, 3 এসেছে 1 থেকে। তাই পথ **1 → 3 → 6 → 5**, খরচ 9 + 2 + 9 = **20**।

   **পরীক্ষার জন্য মনে রাখুন**

   - খাতায় ঠিক এমন টেবিল আঁকুন, ভুল কম হয়।
   - নতুন দূরত্ব = চূড়ান্ত vertex-এর দূরত্ব + edge-এর weight; পুরোনোটির চেয়ে কম হলে তবেই বদলান।

   | Algorithm | কখন | Time |
   |---|---|---|
   | Dijkstra | ঋণাত্মক weight নেই | O((V + E) log V) |
   | Bellman-Ford | ঋণাত্মক weight আছে | O(V × E) |
   | Floyd-Warshall | সব জোড়ার পথ | O(V³) |
   | BFS | Weight নেই | O(V + E) |

   </blockquote>
   </details>

10. **What is the number of edges in a complete graph with 5 nodes?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) 1  
   b) 4  
   c) 5  
   d) 10

   answer: d — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 10।** Complete graph-এ প্রতিটি node বাকি সবার সঙ্গে সরাসরি যুক্ত, আর 5টি node থেকে আলাদা 10টি জোড়া হয়।

   **আগে বেসিকটা বুঝি**

   - **Node** (বা vertex) হলো graph-এর বিন্দু, **edge** হলো দুই বিন্দুর সংযোগ।
   - **Complete graph** মানে প্রতিটি জোড়া node-এর মাঝে ঠিক একটি edge আছে। n টি node-এর complete graph-কে লেখা হয় $K_n$।

   ভাবুন, 5 জন মানুষ সবাই সবার সঙ্গে একবার করে হাত মেলাল। কয়বার হাত মেলানো হলো? প্রশ্নটি আসলে এটাই।

   ![Complete graph K5: পাঁচটি vertex, প্রতিটি বাকি চারটির সঙ্গে যুক্ত](images/data-structure-complete-graph-k5.png)
   *যেকোনো একটি vertex ধরে দেখুন, সেখান থেকে 4টি রেখা বেরিয়েছে। Source: Wikimedia Commons.*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি node থেকে 4টি edge। 5টি node-এ 5 × 4 = 20।
   - ধাপ ২: কিন্তু A-B আর B-A একই edge। তাই প্রতিটি edge দুবার গোনা হয়েছে।
   - ধাপ ৩: 20 / 2 = **10**।

   সাধারণ সূত্র:

   $$\text{edges} = \frac{n(n-1)}{2}$$

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1টি edge হয় শুধু 2টি node-এর complete graph-এ।
   - (b) 4 হলো একটি node-এর **degree**, মানে তার সঙ্গে লাগা edge। সবার মোট নয়।
   - (c) 5 হলো node-এর সংখ্যা। 5টি edge-এ শুধু একটি পঞ্চভুজ হয়, কোনাকুনি রেখাগুলো বাদ থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   | n | Edge | প্রতিটির degree |
   |---|---|---|
   | 3 | 3 | 2 |
   | 4 | 6 | 3 |
   | 5 | 10 | 4 |
   | 6 | 15 | 5 |
   | 10 | 45 | 9 |

   - Directed হলে দুই দিকের edge আলাদা, তাই n(n−1)টি।
   - $K_n$-এর spanning tree $n^{n-2}$টি (Cayley's formula)।

   </blockquote>
   </details>

11. **What is the maximum number of possible nonzero values in an adjacency matrix of a simple graph with n vertices?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   (a) n(n-1)/2  
   (b) n(n+1)/2  
   (c) n(n-1)  
   (d) n(n+1)

   answer: c — n(n-1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) n(n-1)।** Matrix-এ মোট n × n ঘর, তার মধ্যে কোনাকুনি n টি ঘর সবসময় 0; বাকি সব ঘর 1 হতে পারে।

   **আগে বেসিকটা বুঝি**

   - **Adjacency matrix** হলো একটি table, যা বলে কোন vertex কার সঙ্গে যুক্ত। Row i আর column j-র ঘরে 1 মানে i থেকে j-তে edge আছে, 0 মানে নেই।
   - **Simple graph**-এ কোনো vertex নিজের সঙ্গে নিজে যুক্ত থাকে না (**self-loop** নেই), আর একই জোড়ার মাঝে একাধিক edge থাকে না।

   **এবার প্রশ্নটা সমাধান করি**

   সবচেয়ে বেশি 1 পেতে সবাইকে সবার সঙ্গে জুড়ে দিই। n = 4 হলে:

   | | A | B | C | D |
   |---|---|---|---|---|
   | **A** | **0** | 1 | 1 | 1 |
   | **B** | 1 | **0** | 1 | 1 |
   | **C** | 1 | 1 | **0** | 1 |
   | **D** | 1 | 1 | 1 | **0** |

   - ধাপ ১: মোট ঘর 4 × 4 = 16।
   - ধাপ ২: A-A, B-B, C-C, D-D ঘরে 0, কারণ self-loop নেই। এই কোনাকুনি ঘরগুলোর নাম **diagonal**। এগুলো 4টি।
   - ধাপ ৩: Nonzero ঘর 16 − 4 = 12 = 4 × 3।
   - ধাপ ৪: সাধারণভাবে n² − n = **n(n−1)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) n(n−1)/2 হলো undirected graph-এর সর্বোচ্চ **edge** সংখ্যা। কিন্তু A-B edge-টি table-এ দুবার আসে: A-B ঘরে আর B-A ঘরে। তাই nonzero ঘর দ্বিগুণ। এটাই মূল ফাঁদ।
   - (b) n(n+1)/2 হলো diagonal-সহ অর্ধেক table, n = 4 হলে 10; আসল সংখ্যা 12।
   - (d) n(n+1) মোট ঘর n²-এর চেয়েও বেশি, তাই অসম্ভব।

   **পরীক্ষার জন্য মনে রাখুন**

   - Adjacency matrix-এর জায়গা O(V²), adjacency list-এর O(V + E)।
   - Undirected graph-এর matrix **symmetric**: diagonal-এর দুই পাশ আয়নার মতো এক।
   - একটি row-এর যোগফল = ওই vertex-এর degree (undirected simple graph)।
   - অনেক edge (dense) হলে matrix, কম edge (sparse) হলে list ভালো।

   </blockquote>
   </details>

12. **In which of the following graphs can we apply topological sort?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 46 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 173], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) Undirected Cyclic graph  
   (খ) Directed Cyclic graph  
   (গ) Undirected Acyclic graph  
   (ঘ) Directed Acyclic graph

   answer: ঘ — Directed Acyclic graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) Directed Acyclic graph।** "কোনটার আগে কোনটা" সাজাতে হলে edge-এর দিক থাকতে হবে, আর ঘুরে আসার কোনো চক্র থাকা চলবে না।

   **আগে বেসিকটা বুঝি**

   - **Directed** graph-এ প্রতিটি edge-এর দিক থাকে: u → v।
   - **Cycle** মানে তীর ধরে হেঁটে আবার শুরুর জায়গায় ফেরা। **Acyclic** মানে এমন চক্র নেই।
   - দুটি মিলে **Directed Acyclic Graph**, ছোট করে **DAG**।
   - **Topological sort** মানে vertex-গুলোকে এমন এক সারিতে সাজানো, যাতে u → v থাকলে u সবসময় v-এর আগে আসে।

   ![কোর্সের তীর: C Programming থেকে Data Structure, Data Structure ও Math থেকে Algorithm](images/algorithm-topological-order-courses-0039.svg)
   *তীর মানে "আগে এটি পড়তে হবে"। নিচের সারিতে কোনো তীরই ভাঙেনি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: দিক কেন লাগবে? "C Programming — Data Structure" শুধু রেখা হলে কোনটি আগে, বোঝা যায় না। তাই graph **directed** হতে হবে।
   - ধাপ ২: Cycle থাকলে কী হয়? ধরুন a → b → c → a। তাহলে a আসবে b-এর আগে, b আসবে c-এর আগে, আবার c আসবে a-এর আগে। একসঙ্গে তিনটি মানা অসম্ভব। তাই **acyclic** হতে হবে।
   - ধাপ ৩: দুই শর্ত পূরণ করে শুধু Directed Acyclic graph।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Undirected Cyclic: দিকও নেই, আবার cycle-ও আছে।
   - (খ) Directed Cyclic: দিক আছে, কিন্তু cycle সাজানো অসম্ভব করে দেয়।
   - (গ) Undirected Acyclic: cycle নেই, কিন্তু দিক না থাকায় আগে-পরে ঠিক করা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Topological sort সম্ভব **যদি এবং কেবল যদি** graph-টি DAG হয়।
   - একটি DAG-এর একাধিক সঠিক order থাকতে পারে। ছবিতে Math সবার আগে দিলেও চলত।
   - দুটি পদ্ধতি: **DFS**-ভিত্তিক, আর **Kahn's algorithm** (যার দিকে কোনো তীর আসে না, অর্থাৎ in-degree 0, তাকে আগে নেয়)।
   - সময় O(V + E)।
   - Kahn's algorithm-এ সব vertex বের না হলে বুঝবেন cycle আছে।
   - ব্যবহার: task scheduling, course prerequisite, software build-এর ক্রম।

   </blockquote>
   </details>

13. **Suppose you have a complete undirected graph with 4 nodes. What is the maximum number of Minimum Spanning Tree (MST) you can form?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 180 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 163], [NPU PreliAna clouditorg exam]*  
   a) 4  
   b) 8  
   c) 16  
   d) 1

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 16।** 4টি node-এর complete graph থেকে 16টি আলাদা spanning tree বানানো যায়, আর সব edge-এর weight সমান হলে সবগুলোই minimum হয়।

   **আগে বেসিকটা বুঝি**

   - **Complete undirected graph:** প্রতিটি জোড়া node সরাসরি যুক্ত। 4টি node-এ edge আছে 4 × 3 / 2 = 6টি।
   - **Spanning tree:** ওই edge-গুলোর কয়েকটি নিয়ে সব node-কে এমনভাবে জোড়া, যাতে কোনো cycle (ঘুরে ফেরার চক্র) না থাকে। 4টি node জুড়তে ঠিক 3টি edge লাগে।
   - **Minimum Spanning Tree (MST):** যে spanning tree-র edge-গুলোর weight-এর যোগফল সবচেয়ে কম।

   **এবার প্রশ্নটা সমাধান করি**

   আগে হাতে গুনি, মোট কয়টি spanning tree হয়:

   - ধাপ ১: 6টি edge থেকে 3টি বাছা যায় (6 × 5 × 4) / (3 × 2 × 1) = 20 ভাবে।
   - ধাপ ২: এর মধ্যে কিছু বাছাইয়ে ত্রিভুজ হয়ে যায়, মানে cycle। তখন চতুর্থ node বাদ পড়ে। 4টি node থেকে 3টি নিয়ে ত্রিভুজ হয় 4টি।
   - ধাপ ৩: তাই spanning tree = 20 − 4 = **16**।

   সূত্রটির নাম **Cayley's formula**: n টি node-এর complete graph-এ spanning tree $n^{n-2}$টি। এখানে $4^{4-2} = 4^2 = 16$, মিলে গেছে।

   - ধাপ ৪: প্রশ্ন বলছে "maximum number of MST"। সব edge-এর weight সমান হলে প্রতিটি tree-র যোগফলও সমান, তাই 16টির সবগুলোই MST।

   ![2, 3 ও 4টি vertex-এর সব tree; 4টি vertex-এ মোট 16টি](images/data-structure-cayley-labeled-trees-2-4.png)
   *4টি vertex-এর অংশে 16টি আলাদা tree গুনে দেখতে পারেন। Source: Wikimedia Commons.*

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 4 হলো node-এর সংখ্যা, tree-র নয়।
   - (b) 8 কোনো হিসাবেই আসে না; সূত্র দেয় 4², 4 × 2 নয়।
   - (d) 1টি MST হয় যখন সব edge-এর weight আলাদা। কিন্তু প্রশ্ন সর্বোচ্চ সংখ্যা চেয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | n | Spanning tree $n^{n-2}$ |
   |---|---|
   | 3 | 3 |
   | 4 | 16 |
   | 5 | 125 |

   - n টি node-এর spanning tree-তে সবসময় n−1টি edge।
   - সব weight আলাদা হলে MST একটিই।
   - MST বের করার algorithm: **Kruskal** ও **Prim**, দুটিই greedy।

   </blockquote>
   </details>

14. **Which of the following data structures is more suitable for graph representation in Floyd Warshall Algorithm?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 941]*  
   a. Adjacency Matrix  
   b. Adjacency List  
   c. Incidence Matrix  
   d. Incidence List

   answer: a — Adjacency Matrix  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Adjacency Matrix।** Floyd-Warshall বারবার যেকোনো দুই vertex-এর দূরত্ব জানতে চায়, আর matrix-এ সেটি এক দেখাতেই পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **Floyd-Warshall** graph-এর **সব জোড়া** vertex-এর মাঝের shortest path বের করে।
   - **Adjacency matrix** একটি table। Row i, column j-র ঘরে থাকে i থেকে j-র weight। সরাসরি edge না থাকলে ∞।
   - **Adjacency list**-এ প্রতিটি vertex-এর পাশে শুধু তার প্রতিবেশীদের তালিকা থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   Algorithm-টির মূল প্রশ্ন একটাই: "i থেকে j যেতে মাঝে k ঘুরে গেলে কি খরচ কমে?"

   ```c
   for (k = 0; k < V; k++)
       for (i = 0; i < V; i++)
           for (j = 0; j < V; j++)
               if (dist[i][k] + dist[k][j] < dist[i][j])
                   dist[i][j] = dist[i][k] + dist[k][j];
   ```

   উদাহরণ: i থেকে j সরাসরি 10, i থেকে k 3, k থেকে j 4। তাহলে 3 + 4 = 7, যা 10-এর কম, তাই `dist[i][j]` হবে 7।

   - ধাপ ১: ভেতরের লাইনে তিনটি দূরত্ব লাগছে: `dist[i][k]`, `dist[k][j]`, `dist[i][j]`।
   - ধাপ ২: লাইনটি চলে V × V × V বার। তাই প্রতিটি দূরত্ব O(1) সময়ে পাওয়া জরুরি। Matrix-এ index দিলেই পাওয়া যায়।
   - ধাপ ৩: Algorithm-এর ফলও সব জোড়ার দূরত্ব, মানে V × V ঘরের table। তাই matrix-টিই শুরু, আবার সেটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Adjacency List-এ i-j edge আছে কি না জানতে তালিকা ধরে খুঁজতে হয়, যা ধীর।
   - (c) Incidence Matrix-এর row vertex, column edge। দুটি vertex-এর দূরত্ব সরাসরি থাকে না।
   - (d) Incidence List-এও একই অসুবিধা, খুঁজে বের করতে হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Time **O(V³)**, space **O(V²)**। কৌশল: **dynamic programming**।
   - ঋণাত্মক edge চলে, কিন্তু **negative cycle** থাকলে চলে না।
   - শেষে কোনো `dist[i][i]` ঋণাত্মক হলে বুঝবেন negative cycle আছে।
   - Edge অনেক বেশি (**dense** graph) হলে বেশি মানানসই।
   - Warshall's algorithm একই তিন loop দিয়ে **transitive closure** (কে কার কাছে পৌঁছাতে পারে) বের করে।

   </blockquote>
   </details>

15. **In the following graph, determine the cost of the shortest path between node 1 to node 4.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 85 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 942], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 989]*  
   a. 0  
   b. 4  
   c. -5  
   d. ∞

   answer: c — -5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) -5।** 1 থেকে 3 হয়ে 4-এ গেলে মোট খরচ 2 + (−7) = −5, যা অন্য পথের চেয়ে কম।

   **আগে বেসিকটা বুঝি**

   - Graph-এর প্রতিটি **edge**-এর গায়ে লেখা সংখ্যাটি তার **weight** বা খরচ।
   - একটি পথের **cost** হলো সেই পথের সব edge-এর weight-এর যোগফল।
   - **Shortest path** মানে যার cost সবচেয়ে কম। Weight ঋণাত্মকও হতে পারে; তখন ওই edge পার হলে মোট খরচ কমে যায়।

   প্রশ্নের ছবিটি এখানে ছাপা নেই। একই প্রশ্ন অন্য পরীক্ষায় ছবিসহ এসেছে, সেই graph-টি এমন:

   ![1 থেকে 3 weight 2, 3 থেকে 4 weight -7, 1 থেকে 2 weight 3, 2 থেকে 4 weight 1](images/algorithm-negative-edge-paths-0042.svg)
   *সবুজ পথটি দেখুন: 1 → 3 → 4।*

   **এবার প্রশ্নটা সমাধান করি**

   1 থেকে 4-এ যাওয়ার পথ মাত্র দুটি, তাই দুটিই হিসাব করি:

   | পথ | হিসাব | Cost |
   |---|---|---|
   | 1 → 3 → 4 | 2 + (−7) | **−5** |
   | 1 → 2 → 4 | 3 + 1 | 4 |

   - ধাপ ১: −5 আর 4-এর মধ্যে −5 ছোট।
   - ধাপ ২: তীর ধরে ঘুরে ঘুরে খরচ বারবার কমানোর মতো কোনো **negative cycle** নেই। তাই −5-ই শেষ উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0 হলো কোনো node থেকে নিজের কাছেই থাকার খরচ।
   - (b) 4 হলো 1 → 2 → 4 পথের খরচ, যা সবচেয়ে কম নয়।
   - (d) ∞ মানে 4-এ পৌঁছানোর কোনো পথই নেই। এখানে দুটি পথ আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ঋণাত্মক edge থাকলে **Dijkstra**-র ওপর ভরসা করা যায় না; সে দূরত্ব আগেভাগে চূড়ান্ত করে ফেলে।
   - তখন ব্যবহার করুন **Bellman-Ford**: সব edge V−1 বার দেখে, সময় O(V × E)।
   - এরপর আরও একবার দেখে দূরত্ব কমলে বুঝবেন negative cycle আছে।
   - **Floyd-Warshall**-ও ঋণাত্মক edge সামলায়, সব জোড়ার জন্য।
   - Undirected graph-এ একটি ঋণাত্মক edge মানেই negative cycle, কারণ সেটি ধরে বারবার যাওয়া-আসা করা যায়।

   </blockquote>
   </details>

16. **Which of the following statements is/are TRUE for an undirected graph?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 944]*  
   P: Number of odd degree vertices is even  
   Q: Sum of degrees of all vertices is even  
   a. P Only  
   b. Q Only  
   c. Both P and Q  
   d. Neither P nor Q

   answer: c — Both P and Q  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Both P and Q।** প্রতিটি edge-এর দুটি মাথা, তাই সব degree-র যোগফল সবসময় জোড়; আর সেখান থেকেই P-ও সত্য হয়।

   **আগে বেসিকটা বুঝি**

   - **Undirected graph:** edge-এর কোনো দিক নেই, দুই দিকেই যাওয়া যায়।
   - **Degree:** একটি vertex-এ কয়টি edge এসে লেগেছে।
   - **Odd degree** মানে degree বিজোড়: 1, 3, 5...

   ছোট একটি graph নিই: A-B, B-C, B-D, অর্থাৎ 3টি edge।

   | Vertex | A | B | C | D | যোগফল |
   |---|---|---|---|---|---|
   | Degree | 1 | 3 | 1 | 1 | 6 |

   3টি edge, যোগফল 6 = 2 × 3। এটা কাকতালীয় নয়।

   **এবার প্রশ্নটা সমাধান করি**

   **Q: সব degree-র যোগফল জোড়।**

   - ধাপ ১: A-B edge-টি A-র degree 1 বাড়ায়, B-র degree-ও 1 বাড়ায়। মানে প্রতিটি edge যোগফলে 2 যোগ করে।
   - ধাপ ২: তাই যোগফল = 2 × edge সংখ্যা, যা সবসময় জোড়। **Q সত্য।**

   **P: বিজোড় degree-র vertex জোড় সংখ্যক।**

   - ধাপ ৩: জোড় degree-গুলোর যোগফল জোড়। মোট যোগফলও জোড়। তাই বিজোড় degree-গুলোর যোগফলও জোড় হতে হবে।
   - ধাপ ৪: বিজোড় সংখ্যা জোড় সংখ্যক বার যোগ করলে তবেই জোড় হয় (1 + 3 = 4, কিন্তু 1 + 3 + 1 = 5)। তাই **P সত্য।** উদাহরণে বিজোড় degree-র vertex 4টি: A, B, C, D।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শুধু P বললে Q বাদ পড়ে, অথচ Q-ও প্রমাণিত।
   - (b) শুধু Q বললে P বাদ পড়ে।
   - (d) দুটিই সত্য, তাই "Neither" ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - এর নাম **Handshaking Lemma**:

   $$\sum \deg(v) = 2 \times |E|$$

   - 10টি edge হলে degree-র যোগফল 20।
   - একটি vertex-এর নিজের সঙ্গে edge (**self-loop**) তার degree 2 বাড়ায়।
   - 3টি বিজোড় degree-র vertex আছে, এমন graph হতে পারে না।
   - Directed graph-এ মোট in-degree = মোট out-degree = edge সংখ্যা।

   </blockquote>
   </details>

17. **To implement Dijkstra's shortest path algorithm on unweighted graphs so that it runs in linear time, the data structure to be used is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 86 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 944], [Combined 6 Bank Assistant Programmer 2021 NPU PreliAna 163], [NPU PreliAna clouditorg exam]*  
   a. Queue  
   b. Stack  
   c. Heap  
   d. B-Tree

   answer: a — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Queue।** Unweighted graph-এ কাছের vertex আগে আর দূরেরটি পরে আপনাআপনিই আসে, তাই সাধারণ একটি লাইন (queue) রাখলেই চলে।

   **আগে বেসিকটা বুঝি**

   - **Dijkstra** প্রতিবার এমন vertex চায়, যার দূরত্ব এখন সবচেয়ে কম।
   - Weight আলাদা আলাদা হলে সবচেয়ে কমটি খুঁজতে **min-heap** লাগে। Heap-এ প্রতিবার ঢোকানো বা বের করার খরচ O(log V)।
   - **Unweighted graph**-এ সব edge সমান, ধরুন প্রতিটি 1।
   - **Queue** মানে লাইন: আগে এলে আগে বের হয়। ঢোকানো আর বের করা দুটিই O(1)।
   - **Linear time** মানে O(V + E): প্রতিটি vertex ও edge-এ শুধু নির্দিষ্ট অল্প কাজ।

   **এবার প্রশ্নটা সমাধান করি**

   S-এর সঙ্গে A, B যুক্ত; A-র সঙ্গে C, আর B-র সঙ্গে D যুক্ত:

   | ধাপ | বের হলো | Queue (দূরত্বসহ) |
   |---|---|---|
   | শুরু | - | S(0) |
   | ১ | S | A(1), B(1) |
   | ২ | A | B(1), C(2) |
   | ৩ | B | C(2), D(2) |

   - Queue-তে দূরত্বগুলো দেখুন: সবসময় ছোট থেকে বড় সাজানো। নতুন vertex-এর দূরত্ব ঠিক 1 বেশি, তাই সে পেছনে বসলেই ক্রম ঠিক থাকে।
   - তাই সবচেয়ে কমটি খুঁজতে হয় না, সামনেরটিই সবচেয়ে কম।
   - প্রতি কাজ O(1), মোট **O(V + E)**।

   এভাবে চালালে Dijkstra আসলে **BFS** হয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Stack-এ শেষেরটি আগে বের হয়। সেটি DFS-এর চলা, shortest path-এর নিশ্চয়তা নেই।
   - (c) Heap দিলে উত্তর ঠিক আসে, কিন্তু প্রতি কাজে O(log V) লাগে, তাই linear থাকে না। এটাই ফাঁদ।
   - (d) B-Tree লাগে database index-এর মতো disk-এ রাখা data খুঁজতে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Graph | পদ্ধতি | Data structure | Time |
   |---|---|---|---|
   | Weight নেই | BFS | Queue | O(V + E) |
   | ঋণাত্মক নয়, এমন weight | Dijkstra | Min-heap | O((V + E) log V) |
   | ঋণাত্মক weight | Bellman-Ford | Array | O(V × E) |

   - প্রশ্নটি GATE CS 2006 থেকে নেওয়া, সেখানেও উত্তর Queue।

   </blockquote>
   </details>

18. **In the following graph, determine the cost of the shortest path between node 1 to node 4** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 167 (ET: N/A)]*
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) -5।** 1 → 3 → 4 পথে মোট খরচ 2 + (−7) = −5, আর অন্য পথটির খরচ 4।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের ছবিটি আগে পড়তে শিখি:

   - গোল বন্ধনীর সংখ্যা `(1)`, `(2)`, `(3)`, `(4)` হলো **node**-এর নাম।
   - রেখার পাশের সংখ্যা `2`, `3`, `-7`, `1` হলো ওই পথের **weight** বা খরচ।
   - `v` চিহ্ন মানে তীর নিচের দিকে, অর্থাৎ graph-টি **directed** (একমুখী)।

   ![1 থেকে 3 weight 2, 3 থেকে 4 weight -7, 1 থেকে 2 weight 3, 2 থেকে 4 weight 1](images/algorithm-negative-edge-paths-0042.svg)
   *একই graph পরিষ্কার করে আঁকা; সবুজ পথটি সবচেয়ে সস্তা।*

   ছবি থেকে চারটি edge পেলাম: 1→3 (2), 1→2 (3), 3→4 (−7), 2→4 (1)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 1 থেকে বের হওয়ার রাস্তা দুটি: 3-এর দিকে, অথবা 2-এর দিকে।
   - ধাপ ২: 3 হয়ে গেলে 2 + (−7) = **−5**।
   - ধাপ ৩: 2 হয়ে গেলে 3 + 1 = **4**।
   - ধাপ ৪: −5 সংখ্যাটি 4-এর চেয়ে ছোট, তাই shortest path-এর cost **−5**।

   ঋণাত্মক খরচ দেখে ঘাবড়াবেন না। ভাবুন, 3 থেকে 4 গেলে 7 টাকা ফেরত পাচ্ছেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0 হতো যদি 1 থেকে 1-এই থাকতাম।
   - (b) 4 হলো 1 → 2 → 4 পথের খরচ, সবচেয়ে কম নয়।
   - (d) −∞ হতো যদি **negative cycle** থাকত, মানে এমন চক্র যা ঘুরলেই খরচ কমে, যতবার ইচ্ছা। এখানে সব তীর নিচের দিকে, কোনো চক্রই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - ঋণাত্মক edge থাকা আর negative cycle থাকা এক কথা নয়। শুধু edge ঋণাত্মক হলে shortest path বের করা যায়।
   - Negative cycle-এ পড়লে cost −∞, অর্থাৎ shortest path-এর মানে থাকে না।
   - পৌঁছানোর পথ না থাকলে cost ∞।
   - ঋণাত্মক edge → **Bellman-Ford** (এক source) বা **Floyd-Warshall** (সব জোড়া); **Dijkstra** নয়।

   </blockquote>
   </details>

19. **Which algorithm will be the most efficient to find out the shortest path between two given nodes in an undirected weighted graph?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 965]*  
    a) Breadth First Search  
    b) Depth First Search  
    c) Dijkstra's algorithm  
    d) Floyd-Warshall algorithm

   answer: c — Dijkstra's algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Dijkstra's algorithm।** Weight আছে আর মাত্র দুটি node-এর পথ দরকার; Dijkstra ঠিক উত্তর দেয়, বাড়তি কাজও কম করে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের শর্তগুলো আলাদা করি:

   - **Two given nodes:** একটি নির্দিষ্ট শুরু, একটি নির্দিষ্ট শেষ। সব জোড়ার উত্তর লাগবে না।
   - **Undirected:** রাস্তা দুই দিকেই চলে। প্রতিটি edge-কে দুই দিকের দুটি তীর ভাবলেই হয়।
   - **Weighted:** edge-এর খরচ আলাদা, যেমন রাস্তার দূরত্ব।
   - **Most efficient:** সঠিক উত্তর দেবে, আবার সময়ও কম নেবে।

   প্রশ্নে বলা নেই, তবে ধরে নিতে হবে weight ঋণাত্মক নয়।

   **এবার প্রশ্নটা সমাধান করি**

   দুটি প্রশ্ন করে বাছাই করি:

   | Algorithm | Weighted-এ ঠিক উত্তর? | কতটা কাজ |
   |---|---|---|
   | BFS | না, শুধু edge গোনে | O(V + E) |
   | DFS | না | O(V + E) |
   | Dijkstra | হ্যাঁ | O((V + E) log V) |
   | Floyd-Warshall | হ্যাঁ | O(V³) |

   - ধাপ ১: ভুল উত্তর দিতে পারে বলে BFS ও DFS বাদ।
   - ধাপ ২: বাকি দুটির মধ্যে Dijkstra সাধারণত অনেক কম কাজ করে।
   - ধাপ ৩: Dijkstra-তে আরেকটি সুবিধা আছে। গন্তব্য node চূড়ান্ত হলেই থেমে যাওয়া যায়, কারণ তার দূরত্ব আর কমবে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) BFS সবচেয়ে কম **edge**-এর পথ দেয়। কিন্তু 1টি edge-এর খরচ 10, আর 2টি edge-এর খরচ 3 + 4 = 7 হতে পারে।
   - (b) DFS যে পথ আগে পায় সেটিই ধরে; সবচেয়ে ছোট হবে, এমন নিশ্চয়তা নেই।
   - (d) Floyd-Warshall সঠিক, কিন্তু **সব জোড়ার** পথ বের করে। একটি জোড়ার জন্য এত কাজ অপচয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক source, weight ঋণাত্মক নয় → **Dijkstra**।
   - এক source, ঋণাত্মক weight আছে → **Bellman-Ford**।
   - সব জোড়া → **Floyd-Warshall**।
   - Weight নেই → **BFS**।
   - গন্তব্য কত দূরে তার ভালো আন্দাজ (heuristic) থাকলে → **A\***, যা Dijkstra-রই উন্নত রূপ।

   </blockquote>
   </details>

20. **Which of the following techniques/algorithms cannot be used to detect cycles in an undirected and unweighted graph?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1007]*  
   a) Disjoint Set Data Structure  
   b) Breadth First Search  
   c) Depth First Search  
   d) Floyd-Warshall algorithm

   answer: d — Floyd-Warshall algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Floyd-Warshall algorithm।** Floyd-Warshall সব জোড়ার shortest path বের করার জন্য তৈরি; বাকি তিনটি undirected graph-এ cycle ধরার পরিচিত উপায়।

   **আগে বেসিকটা বুঝি**

   - **Cycle** মানে একটি vertex থেকে বেরিয়ে, একই edge দুবার না মাড়িয়ে, আবার সেখানেই ফেরা। যেমন A-B, B-C, C-A।
   - **Undirected** মানে edge-এর দিক নেই, **unweighted** মানে edge-এ কোনো খরচ লেখা নেই।
   - খেয়াল করুন, A-B edge ধরে গিয়ে সেটি ধরেই ফেরা cycle নয়।

   **এবার প্রশ্নটা সমাধান করি**

   A-B, B-C, C-A ত্রিভুজে **Disjoint Set** দিয়ে cycle ধরি। শুরুতে সবাই আলাদা দলে:

   | Edge | দুই মাথা কি একই দলে? | ফল |
   |---|---|---|
   | A-B | না | এক দল: {A, B}, {C} |
   | B-C | না | এক দল: {A, B, C} |
   | C-A | **হ্যাঁ** | Cycle পাওয়া গেল |

   **DFS বা BFS** দিয়ে: ঘুরতে ঘুরতে এমন প্রতিবেশী পেলাম যাকে আগেই দেখেছি, আর সে আমার **parent** (যেখান থেকে এসেছি) নয়। তাহলে তার কাছে যাওয়ার আরেকটি পথ আছে, মানে cycle।

   **Floyd-Warshall** কেন পারে না? সে শুধু **negative cycle** ধরতে পারে, যখন কোনো vertex থেকে নিজের দূরত্ব 0-র কম হয়ে যায়। Unweighted graph-এ কোনো ঋণাত্মক খরচ নেই, তাই cycle থাকলেও এই সংকেত আসে না।

   **বাকি অপশনগুলো কেন ভুল**

   প্রশ্ন চেয়েছে "কোনটি পারে **না**"। এগুলো পারে, তাই উত্তর নয়:

   - (a) Disjoint Set পারে, উপরের টেবিলেই দেখলেন। Kruskal's algorithm এটিই ব্যবহার করে।
   - (b) BFS পারে, parent মনে রেখে।
   - (c) DFS পারে, একইভাবে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Graph | Cycle ধরার উপায় |
   |---|---|
   | Undirected | DFS, BFS (parent ছাড়া দেখা প্রতিবেশী), Disjoint Set |
   | Directed | DFS-এ **back edge**, অথবা Kahn's algorithm-এ সব vertex বের না হওয়া |
   | Weighted, negative cycle | Bellman-Ford, Floyd-Warshall |

   - DFS বা BFS দিয়ে cycle ধরতে সময় O(V + E)।
   - Disjoint Set-এর আরেক নাম **Union-Find**।

   </blockquote>
   </details>

21. **A graph having an edge from each vertex to every other vertex is called:** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1022]*  
    A) Tightly connected  
    B) Strongly connected  
    C) Weakly connected  
    D) Loosely connected

   answer: B — Strongly connected  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Strongly connected।** প্রতিটি vertex থেকে বাকি সবার কাছে সরাসরি edge থাকলে যেকোনো জায়গা থেকে যেকোনো জায়গায় যাওয়া যায়, আর একেই বলে strongly connected।

   **আগে বেসিকটা বুঝি**

   **Directed graph**-এ edge একমুখী রাস্তার মতো। তাই "যাওয়া যায়" আর "ফেরা যায়" আলাদা প্রশ্ন।

   - **Strongly connected:** তীর মেনে চলেই যেকোনো vertex থেকে যেকোনো vertex-এ যাওয়া যায়।
   - **Weakly connected:** তীরের দিক ভুলে গেলে সবাই যুক্ত, কিন্তু দিক মানলে সব জায়গায় যাওয়া যায় না।

   ![বামে 1-2-3-1 ঘুরে আসা যায়, strongly connected; ডানে 3 থেকে বের হওয়ার তীর নেই, weakly connected](images/algorithm-strong-weak-connected-0048.svg)
   *শুধু 1 ও 3-এর মাঝের তীরটির দিক আলাদা, তাতেই দুটি graph দুই রকম।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের graph-এ প্রতিটি vertex থেকে বাকি সবার দিকে সরাসরি edge আছে।
   - ধাপ ২: সরাসরি edge মানে এক ধাপেই পৌঁছানো যায়। তাই যেকোনো জোড়ায় যাওয়া আর ফেরা দুটিই সম্ভব।
   - ধাপ ৩: Strongly connected-এর শর্ত পুরোপুরি মিলে গেল।

   **একটি কথা জেনে রাখুন:** এমন graph-এর সবচেয়ে নিখুঁত নাম **complete graph**, কিন্তু সেটি অপশনে নেই। Strongly connected হতে সরাসরি edge লাগে না, শুধু পথ থাকলেই হয়। ছবির বাম graph-এ 1 থেকে 3-এ সরাসরি তীর নেই, তবু সেটি strongly connected। দেওয়া চারটি নামের মধ্যে (B)-ই একমাত্র ঠিক বর্ণনা।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Tightly connected graph theory-র প্রচলিত কোনো নাম নয়।
   - (C) Weakly connected অনেক দুর্বল শর্ত; এখানে প্রতিটি জোড়ায় সরাসরি edge আছে।
   - (D) Loosely connected-ও প্রচলিত নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | মানে |
   |---|---|
   | Complete graph | প্রতিটি জোড়ায় সরাসরি edge |
   | Connected (undirected) | প্রতিটি জোড়ায় পথ আছে |
   | Strongly connected (directed) | তীর মেনে প্রতিটি জোড়ায় যাওয়া-আসা যায় |
   | Weakly connected (directed) | দিক বাদ দিলে তবেই যুক্ত |

   - Complete graph-এর edge: undirected হলে n(n−1)/2, directed হলে n(n−1)।
   - সব complete directed graph strongly connected, কিন্তু উল্টোটি সবসময় সত্য নয়।
   - Strongly connected component বের করে **Tarjan** ও **Kosaraju** algorithm।

   </blockquote>
   </details>

22. **The degree of any vertex of a graph is:** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1052]*  
    A) Number of Vertices in a Graph  
    B) Number of vertices incident with the Vertex  
    C) Number of Vertices Adjacent to The Vertex  
    D) Number of edges incident to the vertex of the graph

   answer: D — Number of edges incident to the vertex of the graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Number of edges incident to the vertex of the graph।** একটি vertex-এ যতগুলো edge এসে লেগেছে, সেটিই তার degree।

   **আগে বেসিকটা বুঝি**

   - **Vertex** হলো graph-এর বিন্দু, **edge** হলো দুই বিন্দুর সংযোগ।
   - **Incident** মানে "লেগে আছে"। Edge-টির এক মাথা vertex-এ থাকলে বলি edge-টি ওই vertex-এ incident।
   - **Adjacent** মানে "প্রতিবেশী"। দুটি vertex-এর মাঝে edge থাকলে তারা adjacent।

   মনে রাখুন: edge হয় incident, vertex হয় adjacent। প্রশ্নের অপশনগুলো এই দুটি শব্দ নিয়েই খেলেছে।

   ![A ও B-এর মাঝে দুটি edge, B ও C-এর মাঝে একটি, আর C-তে একটি self-loop](images/algorithm-vertex-degree-loop-0049.svg)
   *B-তে তিনটি রেখা লেগেছে, তাই B-র degree 3। অথচ প্রতিবেশী মাত্র A আর C।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: B-তে লেগে থাকা edge গুনি: A-র দিকে 2টি, C-র দিকে 1টি। **Degree = 3**।
   - ধাপ ২: B-র প্রতিবেশী vertex গুনি: A আর C, অর্থাৎ 2টি। Degree-র সঙ্গে মিলল না।
   - ধাপ ৩: তাই degree-র ঠিক সংজ্ঞা edge গোনা, প্রতিবেশী গোনা নয়।
   - ধাপ ৪: C-তে একটি **self-loop** আছে (নিজের সঙ্গে নিজের edge)। এর দুটি মাথাই C-তে, তাই degree-তে 2 যোগ হয়: 1 + 2 = 3।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Graph-এর মোট vertex সংখ্যাকে বলে graph-এর **order**; একটি vertex-এর degree নয়।
   - (B) Vertex কখনো vertex-এ "incident" হয় না, শব্দটিই ভুল জায়গায় বসেছে।
   - (C) প্রতিবেশীর সংখ্যা simple graph-এ degree-র সমান হয়, কিন্তু একই জোড়ায় একাধিক edge বা self-loop থাকলে মেলে না। উপরের B তার প্রমাণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - সব degree-র যোগফল = 2 × edge সংখ্যা (**Handshaking Lemma**)। ছবিতে 2 + 3 + 3 = 8 = 2 × 4।
   - Directed graph-এ **in-degree** = ঢোকা edge, **out-degree** = বের হওয়া edge।
   - Degree 0 হলে **isolated** vertex, degree 1 হলে **pendant** vertex।
   - n টি vertex-এর complete graph-এ প্রতিটির degree n−1।

   </blockquote>
   </details>

23. **The algorithm is used to find the shortest path in a positive weighted graph.** *[49th Special BCS (Computer Science) NPU PreliAna 843]*  
   (a) Prim’s  
   (b) Kruskal’s  
   (c) Dijkstra’s  
   (d) DFS

   answer: c — Dijkstra’s  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Dijkstra’s।** সব weight ধনাত্মক হলে একটি vertex থেকে বাকিদের shortest path বের করার পরিচিত algorithm হলো Dijkstra।

   **আগে বেসিকটা বুঝি**

   - **Positive weighted graph:** প্রতিটি edge-এ একটি খরচ লেখা, আর সব খরচ 0-র বেশি। রাস্তার দূরত্ব যেমন কখনো ঋণাত্মক হয় না।
   - **Shortest path:** যে পথে মোট খরচ সবচেয়ে কম।

   Google Maps-এর মতো ভাবুন: এক জায়গা থেকে আরেক জায়গায় সবচেয়ে কম দূরত্বের রাস্তা চাই।

   **এবার প্রশ্নটা সমাধান করি**

   S থেকে শুরু। Edge: S-X = 2, S-Y = 6, X-Y = 3।

   - ধাপ ১: S-এর দূরত্ব 0। প্রতিবেশী দেখে পেলাম X = 2, Y = 6।
   - ধাপ ২: সবচেয়ে কম X = 2, তাই X চূড়ান্ত। Weight ধনাত্মক বলে Y ঘুরে X-এ এলে খরচ 6-এর বেশিই হবে, 2-এর কম হওয়া অসম্ভব।
   - ধাপ ৩: X হয়ে Y-এর দূরত্ব 2 + 3 = 5, যা 6-এর কম। তাই Y = 5।
   - ধাপ ৪: Y চূড়ান্ত। Shortest path S → X → Y, cost 5।

   ধাপ ২-এর যুক্তিটিই বলে দেয়, প্রশ্নে "positive" কথাটি কেন আছে: ঋণাত্মক edge থাকলে চূড়ান্ত করা দূরত্ব পরে ভুল প্রমাণিত হতে পারত।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Prim’s বানায় **Minimum Spanning Tree**: সব vertex-কে সবচেয়ে কম মোট খরচে জোড়া দেয়।
   - (b) Kruskal’s-ও Minimum Spanning Tree বানায়। এই tree-র ভেতরে দুই vertex-এর পথ সবসময় shortest হয় না।
   - (d) DFS এক পথ ধরে গভীরে যায়, খরচের হিসাবই রাখে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রশ্নে যা থাকবে | উত্তর |
   |---|---|
   | Positive বা non-negative weight, shortest path | Dijkstra |
   | Negative weight | Bellman-Ford |
   | All pairs | Floyd-Warshall |
   | Unweighted | BFS |
   | Minimum spanning tree | Prim বা Kruskal |

   - Dijkstra **greedy** algorithm; min-heap দিয়ে O((V + E) log V)।
   - Prim আর Dijkstra দেখতে একই রকম, কিন্তু Prim দেখে একটি edge-এর খরচ, Dijkstra দেখে source থেকে মোট দূরত্ব।

   </blockquote>
   </details>

24. **Which is an MST (Minimum Spanning Tree) algorithm?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Bellman-Ford algorithm  
   B. Kruskal's algorithm  
   C. Floyd-Warshall algorithm  
   D. Dijkstra's algorithm

   answer: B — Kruskal's algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Kruskal's algorithm।** Kruskal সবচেয়ে সস্তা edge আগে নিয়ে নিয়ে Minimum Spanning Tree বানায়; বাকি তিনটি shortest path-এর algorithm।

   **আগে বেসিকটা বুঝি**

   ধরুন, কয়েকটি গ্রামকে বিদ্যুতের তার দিয়ে জুড়তে হবে, সবচেয়ে কম তার খরচ করে।

   - **Spanning tree:** সব vertex (গ্রাম) যুক্ত, কিন্তু কোনো cycle নেই, মানে বাড়তি তার নেই। V টি vertex-এ ঠিক V−1টি edge।
   - **Minimum Spanning Tree (MST):** যে spanning tree-তে মোট weight (তার) সবচেয়ে কম।

   **এবার প্রশ্নটা সমাধান করি**

   Kruskal-এর নিয়ম: edge-গুলো ছোট থেকে বড় সাজাও। একে একে নাও, তবে cycle হলে বাদ দাও।

   ![A, B, C, D-র graph; সবুজ edge A-B 1, B-C 2, C-D 4 মিলে MST, মোট 7](images/algorithm-kruskal-mst-abcd-0051.svg)
   *ভাঙা রেখার edge দুটি বাদ পড়েছে।*

   | Edge | Weight | Cycle হয়? | সিদ্ধান্ত |
   |---|---|---|---|
   | A-B | 1 | না | নিলাম |
   | B-C | 2 | না | নিলাম |
   | A-C | 3 | হ্যাঁ (A-B-C-A) | বাদ |
   | C-D | 4 | না | নিলাম, 3টি হয়ে গেল, শেষ |

   4টি vertex-এ 3টি edge, মোট 1 + 2 + 4 = **7**। Cycle হয় কি না দ্রুত বুঝতে **Union-Find** (Disjoint Set) ব্যবহার হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Bellman-Ford এক source থেকে shortest path বের করে, ঋণাত্মক weight-সহ।
   - (C) Floyd-Warshall সব জোড়ার shortest path বের করে।
   - (D) Dijkstra এক source থেকে shortest path বের করে, weight ঋণাত্মক না হলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Algorithm | কাজ | কৌশল | Time |
   |---|---|---|---|
   | Kruskal | MST | Greedy | O(E log E) |
   | Prim | MST | Greedy | O(E log V), binary heap |
   | Dijkstra | এক source | Greedy | O((V + E) log V) |
   | Bellman-Ford | এক source | Dynamic programming | O(V × E) |
   | Floyd-Warshall | সব জোড়া | Dynamic programming | O(V³) |

   - Kruskal পুরো graph থেকে সস্তা edge বাছে; Prim একটি vertex থেকে শুরু করে tree বড় করে।
   - সব edge-এর weight আলাদা হলে MST একটিই।
   - Graph connected না হলে Kruskal আলাদা আলাদা tree দেয় (**forest**)।

   </blockquote>
   </details>

25. **In DFS on a directed graph, what indicates a cycle?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. A forward edge  
   B. A tree edge  
   C. A cross edge  
   D. A back edge

   answer: D — A back edge  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) A back edge।** Back edge একটি vertex থেকে তার নিজের পূর্বপুরুষের কাছে ফিরে যায়, তাই পথটি ঘুরে একটি cycle হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   - **DFS** এক পথ ধরে গভীরে যায়, আটকে গেলে ফিরে আসে।
   - DFS যে edge দিয়ে নতুন vertex খুঁজে পায়, সেগুলো মিলে একটি **DFS tree** হয়।
   - এই tree-তে কারও উপরের দিকে যারা আছে, তারা তার **ancestor** (পূর্বপুরুষ); নিচের দিকে যারা, তারা **descendant** (বংশধর)।
   - **Directed graph**-এর **cycle** মানে তীর ধরে হেঁটে আবার শুরুর জায়গায় ফেরা।

   ![DFS tree-তে কালো tree edge, লাল back edge C থেকে A, নীল forward edge A থেকে D, বাদামি cross edge E থেকে D](images/algorithm-dfs-back-edge-0052.svg)
   *লাল তীরটি নিচ থেকে উপরে ফিরেছে। শুধু এটিই চক্র তৈরি করেছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: DFS গেল A → B → C।
   - ধাপ ২: C থেকে একটি তীর A-র দিকে। A এখনও শেষ হয়নি, আমরা তার পথেই আছি।
   - ধাপ ৩: তাহলে A → B → C → A ঘুরে এলাম। এটাই cycle।

   DFS রং দিয়ে এটি চেনে। একটি edge দিয়ে যে vertex-এ পৌঁছালাম, তার অবস্থা দেখুন:

   | Vertex-এর অবস্থা | Edge-এর নাম | Cycle? |
   |---|---|---|
   | White: আগে দেখা হয়নি | Tree edge | না |
   | **Gray: কাজ চলছে, বর্তমান পথেই আছে** | **Back edge** | **হ্যাঁ** |
   | Black: কাজ শেষ, আমার descendant | Forward edge | না |
   | Black: কাজ শেষ, অন্য শাখার | Cross edge | না |

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Forward edge উপর থেকে নিচের descendant-এ যায়, শুধু একটি শর্টকাট। ফেরার পথ দেয় না।
   - (B) Tree edge দিয়ে নতুন vertex পাওয়া যায়; শুধু এগুলো মিলে tree হয়, আর tree-তে cycle নেই।
   - (C) Cross edge অন্য শাখার শেষ হয়ে যাওয়া vertex-এ যায়; সেখান থেকে ফেরার পথ থাকলে সে তখনও শেষ হতো না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Directed graph-এ cycle আছে **যদি এবং কেবল যদি** DFS-এ back edge পাওয়া যায়।
   - Back edge না থাকলে graph-টি **DAG**, তখন topological sort করা যায়।
   - Undirected graph-এর DFS-এ শুধু tree edge আর back edge হয়।
   - Self-loop (নিজের দিকে তীর)-ও back edge।
   - DFS-এর সময় O(V + E), adjacency list-এ; adjacency matrix-এ O(V²)।

   </blockquote>
   </details>

## Searching Algorithms (22)

1. **Consider a sorted array containing 1024 elements. Approximately how many comparisons are required in the worst case for binary search?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 776]*  
   (a) 10  
   (b) 32  
   (c) 512  
   (d) 1024

   answer: a — 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 10।** Binary search প্রতি তুলনায় অর্ধেক element বাদ দেয়, আর 1024-কে 10 বার অর্ধেক করলে 1টি বাকি থাকে।

   **আগে বেসিকটা বুঝি**

   **Binary search** সাজানো (**sorted**) array-তে মান খোঁজে। Dictionary-তে শব্দ খোঁজার মতো: মাঝখানে খুলে দেখি, শব্দটি আগে না পরে। তারপর বাকি অর্ধেক আর দেখিই না।

   ![Sorted array-তে binary search: প্রতিবার মাঝের element দেখে অর্ধেক বাদ যাচ্ছে](images/algorithm-binary-search-steps.webp)
   *প্রতি ধাপে খোঁজার জায়গা কীভাবে অর্ধেক হচ্ছে, দেখুন। Source: GeeksforGeeks.*

   **Worst case** মানে মানটি একদম শেষে গিয়ে পাওয়া যায়, অথবা array-তে নেই।

   **এবার প্রশ্নটা সমাধান করি**

   1024টি element থেকে শুরু করে প্রতিবার অর্ধেক করি:

   | তুলনা | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | বাকি থাকে (প্রায়) | 512 | 256 | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |

   - ধাপ ১: 10 বার অর্ধেক করতেই 1টি element বাকি।
   - ধাপ ২: "কতবার অর্ধেক করলে 1 হয়", এর গাণিতিক নামই log₂। এখানে 2¹⁰ = 1024, তাই log₂ 1024 = **10**।

   **সূক্ষ্ম কথা:** একদম নিখুঁত হিসাবে worst case ⌊log₂ n⌋ + 1 = 11টি তুলনা, কারণ শেষ একটি element-ও মিলিয়ে দেখতে হয়। প্রশ্নে "approximately" আছে, আর অপশনে 11 নেই, তাই উত্তর 10।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 32 হলো √1024। এটি **jump search**-এর লাফের আকার, binary search-এর নয়।
   - (c) 512 হলো n/2। Linear search-এ গড়ে প্রায় এত তুলনা লাগে।
   - (d) 1024 হলো n। Linear search-এর worst case, মানে একে একে সবাইকে দেখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Binary search: best O(1), average ও worst **O(log n)**।
   - দ্রুত হিসাব: n = 1000 → প্রায় 10, n = 10 লাখ → প্রায় 20, n = 100 কোটি → প্রায় 30।
   - n দ্বিগুণ হলে মাত্র 1টি তুলনা বাড়ে।
   - শর্ত: data **sorted** হতে হবে, আর যেকোনো ঘরে সরাসরি যাওয়া যেতে হবে (array)।
   - মাঝের index: `mid = low + (high - low) / 2`; এভাবে লিখলে বড় সংখ্যায় overflow হয় না।

   </blockquote>
   </details>

2. **Which searching algorithm requires sorted data?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Linear  
    খ) Binary  
    গ) Sequential  
    ঘ) Hash

   answer: খ — Binary  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Binary।** Binary search মাঝের মান দেখে অর্ধেক data বাদ দেয়, আর data সাজানো না থাকলে এভাবে বাদ দেওয়া নিরাপদ নয়।

   **আগে বেসিকটা বুঝি**

   - **Searching** মানে অনেকগুলো মানের মধ্যে একটি নির্দিষ্ট মান খোঁজা। যাকে খুঁজছি তাকে বলে **target** বা **key**।
   - **Sorted data** মানে সাজানো data, যেমন ছোট থেকে বড়: 3, 7, 12, 18।
   - **Binary search** dictionary-তে শব্দ খোঁজার মতো। মাঝখানে খুলে দেখি, শব্দটি আগে না পরে। তারপর শুধু সেই অর্ধেকে খুঁজি।

   **এবার প্রশ্নটা সমাধান করি**

   ![সাজানো 7টি মানে 31 খোঁজা: মাঝে 18 দেখে বাম অর্ধেক বাদ, তারপর 31 পাওয়া গেল](images/algorithm-binary-search-two-steps-0054.svg)
   *মাত্র দুইবার দেখেই 31 পাওয়া গেছে।*

   - ধাপ ১: মাঝের মান 18। আমরা খুঁজছি 31, যা 18-এর চেয়ে বড়।
   - ধাপ ২: data সাজানো, তাই 18-এর বামে সবাই 18-এর চেয়ে ছোট। সেখানে 31 থাকতেই পারে না। বাম দিক বাদ।
   - ধাপ ৩: এবার এলোমেলো data ধরুন: 18, 7, 40, **25**, 3, 31, 12। খুঁজছি 40। মাঝে 25, 40 বড়, তাই ডানে গেলাম। অথচ 40 ছিল বামে! খোঁজা ব্যর্থ।

   তাই binary search-এর প্রথম শর্তই হলো sorted data।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Linear search প্রথম থেকে একটি একটি করে দেখে। তাই data যেভাবেই থাকুক, কাজ করে।
   - (গ) Sequential search আসলে linear search-এরই আরেক নাম।
   - (ঘ) Hash search একটি হিসাব (hash function) করে সরাসরি মানটির জায়গায় যায়। এর জন্য hash table লাগে, sorted data নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Search | Sorted data লাগে? | Worst case সময় |
   |---|---|---|
   | Linear / Sequential | না | O(n) |
   | Binary | হ্যাঁ | O(log n) |
   | Jump | হ্যাঁ | O(√n) |
   | Interpolation | হ্যাঁ, মানগুলো সমানভাবে ছড়ানো হলে ভালো | O(n), তখন গড়ে O(log log n) |
   | Hashing | না | O(n), গড়ে O(1) |

   </blockquote>
   </details>

3. **Which one is an example of a palindrome?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Argentina  
    খ) Brazil  
    গ) 1234321  
    ঘ) 1024

   answer: গ — 1234321  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) 1234321।** এই সংখ্যাটি সামনে থেকে পড়লেও যা, পেছন থেকে পড়লেও তা-ই।

   **আগে বেসিকটা বুঝি**

   **Palindrome** মানে এমন শব্দ বা সংখ্যা, যাকে উল্টে লিখলেও বদলায় না। যেমন "madam" উল্টালে আবার "madam", আর 121 উল্টালে আবার 121।

   **এবার প্রশ্নটা সমাধান করি**

   সহজ নিয়ম: দুই মাথা থেকে একটি করে অঙ্ক নিন, মিলিয়ে দেখুন, তারপর ভেতরের দিকে এগোন। 1234321-এ:

   | ধাপ | বাম দিকের অঙ্ক | ডান দিকের অঙ্ক | মিলেছে? |
   |---|---|---|---|
   | ১ | 1 | 1 | হ্যাঁ |
   | ২ | 2 | 2 | হ্যাঁ |
   | ৩ | 3 | 3 | হ্যাঁ |
   | ৪ | 4 (মাঝে একা) | | মেলানোর দরকার নেই |

   সব জোড়া মিলেছে, তাই এটি palindrome। Program-এ ঠিক এভাবেই দুই মাথায় দুটি pointer (কোন ঘরে আছি তার চিহ্ন) রেখে পরীক্ষা করা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Argentina: প্রথম অক্ষর A, শেষ অক্ষরও a। কিন্তু পরের জোড়া r আর n মেলে না।
   - (খ) Brazil: প্রথম অক্ষর B, শেষ অক্ষর l। শুরুতেই মেলে না।
   - (ঘ) 1024 উল্টালে 4201 হয়, যা আলাদা সংখ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুই pointer দিয়ে পরীক্ষা: সময় O(n), বাড়তি memory O(1)। এখানে n হলো অক্ষর বা অঙ্কের সংখ্যা।
   - সংখ্যা উল্টানোর code: `rev = rev * 10 + n % 10; n = n / 10;` যতক্ষণ `n > 0`। শেষে `rev` আর আসল সংখ্যা সমান হলে palindrome।
   - **Stack** দিয়েও করা যায়, কারণ stack থেকে অক্ষর উল্টো ক্রমে বের হয়।
   - আরও উদাহরণ: level, racecar, 12321।

   </blockquote>
   </details>

4. **What are the advantages of Linear Search over Binary Search?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 888]*  
   (a) The array is ordered.  
   (b) Less number of comparison  
   (c) less time and space complexity  
   (d) Linear search can be used irrespective of whether the array is sorted or not

   answer: d — Linear search can be used irrespective of whether the array is sorted or not  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Linear search can be used irrespective of whether the array is sorted or not।** Array সাজানো থাকুক বা না থাকুক, linear search কাজ করে। Binary search পারে শুধু সাজানো array-তে।

   **আগে বেসিকটা বুঝি**

   **Array** হলো পাশাপাশি রাখা অনেকগুলো মান। তার মধ্যে একটি মান খোঁজার দুটি পরিচিত উপায়:

   - **Linear search:** প্রথম ঘর থেকে শুরু করে একটি একটি করে মেলানো।
   - **Binary search:** মাঝের ঘর দেখে অর্ধেক বাদ দেওয়া, তারপর বাকি অর্ধেকে একই কাজ। এর জন্য array **sorted** (সাজানো) হতেই হয়।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে চাওয়া হয়েছে, কোথায় linear search **এগিয়ে**।

   - ধাপ ১: এলোমেলো array নিন: 40, 12, 31, 7, 25। খুঁজছি 7।
   - ধাপ ২: Linear search দেখে 40, 12, 31, তারপর 7। চতুর্থ তুলনায় পেয়ে গেল। ক্রম নিয়ে তার কোনো মাথাব্যথা নেই।
   - ধাপ ৩: Binary search মাঝে 31 দেখবে। 7 ছোট, তাই বামে (40, 12) যাবে এবং 7 আর পাবে না। আগে sort না করলে এটি অচল।

   তাই linear search-এর সুবিধা হলো, এর কোনো পূর্বশর্ত নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Array ordered থাকা binary search-এর **শর্ত**, linear search-এর সুবিধা নয়।
   - (b) তুলনা কম লাগে binary search-এ (প্রায় log₂n)। Linear search-এ সর্বোচ্চ n বার লাগে।
   - (c) সময়ে linear search পিছিয়ে: O(n) বনাম O(log n)। আর বাড়তি memory দুটিরই O(1), তাই সেখানেও এটি এগিয়ে নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | Linear search | Binary search |
   |---|---|---|
   | Sorted data লাগে? | না | হ্যাঁ |
   | Best case | O(1) | O(1) |
   | Worst case | O(n) | O(log n) |
   | Linked list-এ | চলে | সুবিধার নয়, মাঝে লাফ দেওয়া যায় না |

   - এলোমেলো data-তে মাত্র একবার খুঁজলে linear search-ই লাভজনক। Sort করতেই O(n log n) লেগে যায়।

   </blockquote>
   </details>

5. **Linear search is also called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 8 (ET: BIBM)]*  
   a) Random Search  
   b) Sequential search  
   c) Perfect search  
   d) None

   answer: b — Sequential search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Sequential search।** এই search একটির পর একটি ঘর ক্রম ধরে দেখে, আর "sequential" মানেই পরপর।

   **আগে বেসিকটা বুঝি**

   ধরুন, এক সারি বাক্সের একটিতে আপনার চাবি আছে। কোনটিতে আছে জানেন না। তাহলে প্রথম বাক্স খুলবেন, না পেলে দ্বিতীয়টি, তারপর তৃতীয়টি। **Linear search** ঠিক এই কাজই করে: list-এর প্রথম element (একটি মান) থেকে শুরু করে একে একে মেলায়। মিলে গেলে থামে, না মিললে শেষ পর্যন্ত যায়।

   **মনে রাখার সহজ উপায়**

   - **Linear** এসেছে line থেকে: সরলরেখা ধরে এগোনো।
   - **Sequential** এসেছে sequence থেকে: ক্রম মেনে একটির পর একটি।

   দুটি নাম একই কাজের কথা বলে, তাই linear search = sequential search।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Random search এলোমেলোভাবে জায়গা বেছে দেখে। Linear search কখনো ক্রম ভাঙে না।
   - (c) Perfect search নামে কোনো প্রচলিত search algorithm নেই।
   - (d) সঠিক নামটি (b)-তে আছে, তাই None হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Best case O(1): প্রথম ঘরেই পাওয়া গেল। Worst case O(n): শেষ ঘরে আছে অথবা একেবারেই নেই।
   - সফল খোঁজায় গড়ে (n + 1)/2 বার তুলনা লাগে।
   - Data sorted না হলেও চলে, linked list-এও চলে। বাড়তি memory O(1)।
   - Binary search-এর অন্য নাম **half-interval search** ও **logarithmic search**। এটিও প্রশ্নে আসে।

   </blockquote>
   </details>

6. **Which of the following is not the required condition for a binary search algorithm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 25 (ET: BIBM)]*  
   (a) The list must be sorted  
   (b) There should be direct access to the middle element in any sub list  
   (c) There must be a mechanism to delete and/or insert elements in the list.  
   (d) Number values should only be present

   answer: c — There must be a mechanism to delete and/or insert elements in the list.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) There must be a mechanism to delete and/or insert elements in the list।** Binary search শুধু list-টি পড়ে, কিছু ঢোকায় না বা মোছে না। তাই insert বা delete করার ব্যবস্থা লাগে না।

   **আগে বেসিকটা বুঝি**

   **Binary search** এভাবে চলে: মাঝের মান দেখো, target তার চেয়ে ছোট না বড় বোঝো, ভুল অর্ধেক বাদ দাও, আবার মাঝে দেখো। এই এক লাইন থেকেই তার দুটি প্রয়োজন বের হয়:

   - "ভুল অর্ধেক বাদ" দিতে হলে list **sorted** (সাজানো) হতে হবে।
   - "মাঝের মান দেখো" বলতে হলে মাঝের ঘরে **সরাসরি** যাওয়ার উপায় চাই। একে বলে **direct access** বা random access। Array-তে `A[mid]` লিখলেই মাঝে যাওয়া যায়।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে "**not** the required condition", অর্থাৎ কোনটি **লাগে না**।

   - ধাপ ১: (a) sorted list লাগে। (b) মাঝের ঘরে সরাসরি যাওয়াও লাগে।
   - ধাপ ২: পুরো কাজে কোথাও নতুন মান ঢোকানো বা পুরনো মান মোছা নেই। বদলানো যায় না এমন list-এও binary search চলে।
   - ধাপ ৩: তাই (c) দরকারি শর্ত নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) এটি সত্যিই লাগে। না সাজানো list-এ ভুল অর্ধেক বাদ পড়তে পারে।
   - (b) এটিও লাগে। Linked list-এ মাঝে যেতে একটি একটি করে হাঁটতে হয়, তাই লাভ হারিয়ে যায়।
   - (d) কড়াভাবে দেখলে এটিও দরকারি শর্ত নয়, কারণ সাজানো নামের list-এও binary search চলে। তবে (c)-ই এই প্রশ্নের দেওয়া উত্তর, কারণ সেটি search-এর কাজের একেবারে বাইরের বিষয়। অপশন (d)-টি এখানে দুর্বলভাবে লেখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Binary search-এর দুই শর্ত: **sorted data** আর **random access**।
   - সময় O(log n), loop দিয়ে লিখলে বাড়তি memory O(1)।
   - Sorted array-তে search দ্রুত, কিন্তু insert ও delete O(n), কারণ অন্য মানগুলো সরাতে হয়।
   - Search, insert, delete তিনটিই O(log n)-এ চাইলে balanced BST (যেমন AVL tree)।

   </blockquote>
   </details>

7. **What is the worst case time complexity of linear search algorithm?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 55 (ET: N/A)]*  
   (ক) O(1)  
   (খ) O(n)  
   (গ) O(log n)  
   (ঘ) O(n²)

   answer: খ — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) O(n)।** সবচেয়ে খারাপ অবস্থায় linear search-কে সবগুলো element-ই দেখতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Linear search** প্রথম element থেকে শুরু করে একটি একটি করে মেলায়।
   - **n** মানে মোট কয়টি element আছে।
   - **Time complexity** বলে, n বাড়লে কাজের পরিমাণ কী হারে বাড়ে। `O(n)` মানে কাজ n-এর সঙ্গে সমান তালে বাড়ে: data দ্বিগুণ হলে কাজও দ্বিগুণ।
   - **Worst case** মানে সবচেয়ে খারাপ কপাল, যখন সবচেয়ে বেশি কাজ করতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন array হলো 8, 3, 9, 5, 2, অর্থাৎ n = 5।

   | কী খুঁজছি | কয়বার তুলনা | অবস্থা |
   |---|---|---|
   | 8 | 1 | best case, প্রথমেই পেলাম |
   | 9 | 3 | মাঝামাঝি |
   | 2 | 5 | worst case, একদম শেষে |
   | 7 | 5 | worst case, নেই, তবু সব দেখতে হলো |

   5টি element-এ সর্বোচ্চ 5 বার। তাহলে n টিতে সর্বোচ্চ n বার, অর্থাৎ **O(n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) O(1) হলো linear search-এর **best case**, যখন প্রথম ঘরেই মান পাওয়া যায়।
   - (গ) O(log n) হলো binary search-এর worst case। সেখানে প্রতিবার অর্ধেক বাদ যায়, এখানে যায় মাত্র একটি।
   - (ঘ) O(n²) দেখা যায় bubble sort-এর মতো সাধারণ sorting-এ। একবার খুঁজতে কেউ n × n বার দেখে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Search | Best | Average | Worst |
   |---|---|---|---|
   | Linear search | O(1) | O(n) | O(n) |
   | Binary search | O(1) | O(log n) | O(log n) |
   | Hash table | O(1) | O(1) | O(n) |
   | BST | O(1) | O(log n) | O(n), tree একদিকে হেলে গেলে |

   - Linear search-এর বাড়তি memory O(1)।

   </blockquote>
   </details>

8. **Which of the following search algorithm requires less memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) Optimal Search  
   (খ) Breadth-First Search  
   (গ) Depth First Search  
   (ঘ) Linear Search

   answer: গ — Depth First Search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) Depth First Search।** DFS একবারে শুধু একটি পথ মনে রাখে, তাই tree বা graph খোঁজার সময় এর memory কম লাগে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি AI-এর search নিয়ে। সেখানে সমস্যাকে একটি **tree** হিসেবে ভাবা হয়: উপরে শুরু, নিচে নানা সম্ভাবনা। প্রতিটি বিন্দু একটি **node**। খোঁজার সময় কিছু node মনে রাখতে হয়, "এগুলো পরে দেখব" বলে। সেটাই memory খরচ।

   - **BFS** (Breadth-First Search) এক level শেষ করে পরের level-এ যায়।
   - **DFS** (Depth-First Search) একটি পথ ধরে একেবারে নিচে যায়, তারপর ফিরে এসে অন্য পথ ধরে।

   ![একই tree-তে BFS-এর শেষ level-এর 8টি node মনে রাখা, আর DFS-এর এক পথের পাশে মোট 4টি node](images/algorithm-bfs-dfs-memory-0060.svg)
   *রঙিন node-গুলো memory-তে আছে। DFS-এ হলুদটি এখন দেখা হচ্ছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন প্রতিটি node-এর b টি সন্তান আর গভীরতা d। ছবিতে b = 2, d = 3।
   - ধাপ ২: BFS-কে পুরো শেষ level রাখতে হয়: 2 × 2 × 2 = 8টি। সাধারণভাবে bᵈ, যা বিস্ফোরকের মতো বাড়ে।
   - ধাপ ৩: DFS রাখে এক পথের node আর তাদের পাশের অদেখা node, প্রায় b × d টি।
   - ধাপ ৪: b = 10, d = 5 হলে BFS-এর শেষ level-এ 1,00,000 node, DFS-এ আনুমানিক 50টি। তাই DFS।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Optimal Search কোনো একটি নির্দিষ্ট algorithm নয়। সেরা উত্তর খোঁজা uniform-cost search বা A* সাধারণত অনেক node মনে রাখে।
   - (খ) BFS-এ memory লাগে সবচেয়ে বেশি, O(bᵈ)।
   - (ঘ) Linear search শুধু array-তে খোঁজে, আর তার বাড়তি memory মাত্র O(1)। এই হিসেবে অপশনটি বিভ্রান্তিকর। কিন্তু প্রশ্নের তুলনা tree/graph search নিয়ে, তাই দেওয়া উত্তর DFS।

   **পরীক্ষার জন্য মনে রাখুন**

   | | BFS | DFS |
   |---|---|---|
   | কী দিয়ে চলে | queue | stack বা recursion |
   | Memory | O(bᵈ) | O(b × m), m = সর্বোচ্চ গভীরতা |
   | কম edge-এর পথ নিশ্চিত? | হ্যাঁ | না |

   - **Iterative deepening DFS** দুটির ভালো দিক নেয়: memory DFS-এর মতো কম, আবার কাছের উত্তর আগে পায়।

   </blockquote>
   </details>

9. **Which searching algorithm can take O (1) time to find a data from a list?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) Tree search  
   b) Linear Search  
   c) Binary Search  
   d) Hashing

   answer: d — Hashing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Hashing।** Hashing একটি ছোট হিসাব করে জেনে যায় মানটি কোথায় আছে, তারপর সরাসরি সেখানে যায়।

   **আগে বেসিকটা বুঝি**

   - **O(1) time** মানে data 10টি হোক বা 10 লাখ, সময় মোটামুটি একই। একে **constant time** বলে।
   - **Hash table** হলো নম্বর দেওয়া অনেকগুলো ঘর। প্রতিটি ঘর একটি **slot**।
   - **Hash function** একটি নিয়ম, যা key (যে মান রাখব বা খুঁজব) থেকে slot-এর নম্বর বের করে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন নিয়মটি হলো: key-কে 10 দিয়ে ভাগ করলে যা ভাগশেষ থাকে, সেটাই slot নম্বর।

   ![key 47 থেকে 47 % 10 = 7 হিসাব করে সরাসরি hash table-এর slot 7-এ যাওয়া](images/algorithm-hash-slot-seven-0061.svg)
   *মাঝের হিসাবটি দেখুন। অন্য কোনো slot খুলতেই হয়নি।*

   - ধাপ ১: 47 রাখার সময় হিসাব করি 47 % 10 = 7, তাই রাখি slot 7-এ।
   - ধাপ ২: পরে 47 খুঁজতে গেলে আবার একই হিসাব: 7।
   - ধাপ ৩: সোজা slot 7 খুলি। একটি হিসাব, একটি দেখা, শেষ। তাই O(1)।

   দুটি key একই slot-এ পড়তে পারে, যেমন 47 আর 57। এর নাম **collision**। খুব বেশি collision হলে সময় O(n) পর্যন্ত যায়, তবে ভালো hash function-এ গড়ে O(1)-ই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Tree search উপর থেকে নিচে নামে, তাই balanced tree-তেও O(log n) লাগে।
   - (b) Linear search একটি একটি করে দেখে, O(n)।
   - (c) Binary search প্রতিবার অর্ধেক বাদ দেয়, O(log n)। কপাল ভালো হলে প্রথম দেখাতেই মেলে, কিন্তু সেটি শুধু best case।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hashing-এ search, insert, delete: গড়ে O(1), worst case O(n)।
   - Collision সামলানোর দুই উপায়: **chaining** (এক slot-এ linked list) এবং **open addressing** (অন্য খালি slot খোঁজা: linear probing, quadratic probing, double hashing)।
   - **Load factor** α = key-এর সংখ্যা ÷ slot-এর সংখ্যা। α কম হলে collision-ও কম।
   - দ্রুত থেকে ধীর: Hashing O(1), Binary O(log n), Linear O(n)।

   </blockquote>
   </details>

10. **In binary search, what is the average number of comparison required for search an element in a list if the number of elements is n–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) 2/n  
   b) n  
   c) log2n  
   d) n - 1

   answer: c — log2n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) log2n।** প্রতি তুলনায় অর্ধেক element বাদ যায়, তাই n যত বড়ই হোক, তুলনা লাগে অল্প কয়েকটি।

   **আগে বেসিকটা বুঝি**

   - **Binary search** সাজানো list-এর মাঝের মান দেখে। Target ছোট হলে বাম অর্ধেক রাখে, বড় হলে ডান অর্ধেক।
   - **Comparison** মানে target-কে একটি element-এর সঙ্গে একবার মেলানো।
   - **log₂n** ভয়ের কিছু নয়। এর মানে: n-কে কতবার 2 দিয়ে ভাগ করলে 1 হয়। যেমন 16 → 8 → 4 → 2 → 1, চারবার। তাই log₂16 = 4।

   ![16টি ঘর প্রতি ধাপে অর্ধেক হয়ে 8, 4, 2, 1 হওয়া](images/algorithm-halving-sixteen-0062.svg)
   *চারবার অর্ধেক করতেই 16 থেকে 1।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: শুরুতে n টি element। একবার তুলনার পর n/2, দুইবারের পর n/4, k বারের পর n/2ᵏ।
   - ধাপ ২: 1টি বাকি থাকলে n/2ᵏ = 1, অর্থাৎ 2ᵏ = n। তাই k = log₂n।
   - ধাপ ৩: এটি তো শেষ পর্যন্ত যাওয়ার হিসাব। গড়ে কি অনেক কম? না। 7টি element ধরুন: 1টি পাওয়া যায় 1 তুলনায়, 2টি 2 তুলনায়, 4টি 3 তুলনায়। গড় = (1 + 4 + 12)/7 ≈ 2.43, আর log₂7 ≈ 2.81।

   বেশির ভাগ element শেষ দিকেই পাওয়া যায়, তাই গড়ও log₂n-এর কাছাকাছি। অপশনের মধ্যে এটিই মেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2/n মানে n বাড়লে তুলনা কমে 1-এরও নিচে নামবে, যা অসম্ভব।
   - (b) n হলো linear search-এর worst case।
   - (d) n - 1 হয় যদি প্রতি তুলনায় মাত্র একটি element বাদ যেত।

   **পরীক্ষার জন্য মনে রাখুন**

   - Binary search-এ best O(1), average O(log n), worst O(log n)।
   - সর্বোচ্চ তুলনা = ⌊log₂n⌋ + 1। যেমন n = 16 হলে 5।
   - Memory: loop দিয়ে O(1), recursion দিয়ে O(log n)।
   - Linear search-এ সফল খোঁজার গড় তুলনা (n + 1)/2।

   </blockquote>
   </details>

11. **The Average-case Time Complexity of the binary search algorithm is-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 933]*  
   (a) O(n/2 logn)  
   (b) O(n log n)  
   (c) O(log n)  
   (d) O(1)

   answer: c — O(log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) O(log n)।** গড়পড়তা খোঁজাতেও binary search প্রতি ধাপে অর্ধেক data বাদ দিয়ে এগোয়, তাই অল্প ধাপেই শেষ হয়।

   **আগে বেসিকটা বুঝি**

   একই algorithm-এর সময় data অনুযায়ী বদলায়। তাই তিন অবস্থার কথা বলা হয়:

   - **Best case:** সবচেয়ে ভালো কপাল।
   - **Average case:** সব সম্ভাবনার গড়।
   - **Worst case:** সবচেয়ে খারাপ কপাল।

   **Binary search** সাজানো array-র মাঝের মান দেখে, তারপর যে অর্ধেকে target থাকতে পারে শুধু সেখানে যায়। `O(log n)` মানে, n দ্বিগুণ হলেও কাজ বাড়ে মাত্র একটি ধাপ।

   **এবার প্রশ্নটা সমাধান করি**

   7টি element-এর সাজানো array নিন এবং প্রতিটিকে একবার করে খুঁজুন:

   | কোন element | কয়টি | কয় তুলনায় মেলে |
   |---|---|---|
   | একদম মাঝেরটি | 1 | 1 |
   | দুই অর্ধেকের মাঝের দুটি | 2 | 2 |
   | বাকিগুলো | 4 | 3 |

   - ধাপ ১: মোট তুলনা = 1×1 + 2×2 + 4×3 = 17।
   - ধাপ ২: গড় = 17 ÷ 7 ≈ 2.43। সর্বোচ্চ ছিল 3।
   - ধাপ ৩: দেখুন, গড় আর সর্বোচ্চ প্রায় সমান, কারণ অর্ধেকের বেশি element শেষ ধাপেই পাওয়া যায়। n যত বড় হোক, এই সম্পর্ক থাকে। তাই average case-ও **O(log n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(n/2 logn)-এ ধ্রুব সংখ্যা 1/2 বাদ দিলে O(n log n) হয়। একবার খুঁজতে এত কাজ লাগে না।
   - (b) O(n log n) হলো merge sort বা heap sort-এর সময়, খোঁজার নয়।
   - (d) O(1) শুধু binary search-এর **best case**, যখন মাঝের প্রথম মানটিই target।

   **পরীক্ষার জন্য মনে রাখুন**

   | Search | Best | Average | Worst |
   |---|---|---|---|
   | Linear | O(1) | O(n) | O(n) |
   | Binary | O(1) | O(log n) | O(log n) |
   | Hashing | O(1) | O(1) | O(n) |

   - প্রশ্নে best, average না worst, আগে দাগ দিয়ে নিন। Binary search-এ শুধু best case আলাদা।

   </blockquote>
   </details>

12. **The binary search algorithm is used to search for a given item when items are sorted. If the number of items is 1 million, which of the following is the closest to the maximum number of comparisons required to find the item.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 934]*  
   (a) 15  
   (b) 20  
   (c) 25  
   (d) 30

   answer: b — 20  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 20।** 10 লাখ item-কে 20 বার অর্ধেক করলেই আর কিছু বাকি থাকে না।

   **আগে বেসিকটা বুঝি**

   - **Binary search** চলে সাজানো item-এ। প্রতি তুলনায় মাঝের item দেখে অর্ধেক বাদ দেয়।
   - **1 million** = 10 লাখ = 1,000,000।
   - **Maximum comparison** মানে সবচেয়ে খারাপ অবস্থায় কয়বার মেলাতে হবে।

   তাই আসল প্রশ্নটি হলো: 1,000,000-কে কতবার অর্ধেক করা যায়?

   **এবার প্রশ্নটা সমাধান করি**

   উল্টো দিক থেকে ভাবুন। 1 থেকে শুরু করে প্রতিবার দ্বিগুণ করলে কতবারে 10 লাখ ছাড়াই?

   | কতবার দ্বিগুণ | পাওয়া গেল |
   |---|---|
   | 10 | 2¹⁰ = 1,024 (প্রায় এক হাজার) |
   | 19 | 2¹⁹ = 524,288 (10 লাখের কম) |
   | 20 | 2²⁰ = 1,048,576 (10 লাখের বেশি) |

   - ধাপ ১: 19 ধাপ যথেষ্ট নয়, কারণ 524,288 < 1,000,000।
   - ধাপ ২: 20 ধাপে 10 লাখ ঢেকে যায়।
   - ধাপ ৩: সূত্রেও তা-ই: log₂(1,000,000) ≈ 19.93। তুলনা ভগ্নাংশ হয় না, তাই **20**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 15 বার অর্ধেক করলে সর্বোচ্চ 32,767টি item সামলানো যায়, 10 লাখ নয়।
   - (c) 25 লাগে প্রায় 3 কোটি 35 লাখ item-এ (2²⁵)।
   - (d) 30 লাগে প্রায় 100 কোটি item-এ (2³⁰)।

   **পরীক্ষার জন্য মনে রাখুন**

   - Shortcut: 2¹⁰ ≈ 1000। তাই এক হাজারে 10, দশ লাখে 20, একশ কোটিতে 30 তুলনা।
   - সূত্র: সর্বোচ্চ তুলনা = ⌊log₂n⌋ + 1, যা ⌈log₂(n + 1)⌉-এর সমান।
   - একই 10 লাখ item-এ linear search-এর সর্বোচ্চ 10 লাখ তুলনা লাগতে পারে।

   </blockquote>
   </details>

13. **Suppose you searching student data using student number as the key. Which of following arrangement of the student data is suited for binary search?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 85 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 183 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 942]*  
    a. Student data are arranged in the positions indicated by the student numbers hash values.  
    b. Student data are arranged randomly irrespective of the student numbers.  
    c. Student data are arranged in ascending order of student numbers.  
    d. Student data are arranged in the order of the cell addresses of the student numbers' locations.

   answer: c — Student data are arranged in ascending order of student numbers.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Student data are arranged in ascending order of student numbers।** যে মান ধরে খুঁজব, data সেই মান অনুযায়ী সাজানো থাকলেই binary search চলে।

   **আগে বেসিকটা বুঝি**

   - **Key** মানে যে মান দিয়ে খুঁজছি। এখানে key হলো student number (roll-এর মতো)।
   - **Ascending order** মানে ছোট থেকে বড়: 101, 105, 109।
   - **Binary search** মাঝের record দেখে ঠিক করে বামে যাবে না ডানে। এই সিদ্ধান্ত তখনই ঠিক, যখন ছোট নম্বর সব বামে আর বড় নম্বর সব ডানে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন সাজানো নম্বর: 101, 105, 109, 114, 120। খুঁজছি 114।

   - ধাপ ১: মাঝে 109। 114 বড়, তাই ডানে যাই। বামের তিনটি নিশ্চিন্তে বাদ, কারণ সেগুলো 109 বা তার কম।
   - ধাপ ২: ডানে আছে 114, 120। প্রথমেই 114 মিলে গেল।

   "নিশ্চিন্তে বাদ" দেওয়ার এই সুবিধা দেয় শুধু (c)-র মতো key ধরে সাজানো data।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Hash value অনুযায়ী রাখা মানে **hash table**। যেমন `% 10` নিয়মে 120 যাবে 0 নম্বর ঘরে আর 101 যাবে 1 নম্বর ঘরে। বড়টি আগে চলে এল, তাই ক্রম নেই। সেখানে hashing দিয়ে খোঁজে।
   - (b) এলোমেলো data-তে বাম বা ডান বলে কিছু বোঝা যায় না। শুধু linear search চলবে।
   - (d) Cell address মানে memory-তে ঘরের ঠিকানা। ঠিকানার ক্রম মানেই নম্বরের ক্রম নয়, তাই key অনুযায়ী সাজানো হলো না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Binary search-এর শর্ত: (১) key অনুযায়ী **sorted**, (২) মাঝের ঘরে সরাসরি যাওয়া যায়, যেমন array।
   - Descending (বড় থেকে ছোট) সাজালেও চলে, শুধু বাম-ডানের নিয়ম উল্টে নিতে হয়।
   - এলোমেলো data → linear search, O(n)। Hash অনুযায়ী data → hashing, গড়ে O(1)।

   </blockquote>
   </details>

14. **The minimum number of comparisons required to determine if an integer appears more than n/2 times in a sorted array of n integers is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 921], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 947]*  
    a. Θ(n)  
    b. Θ(log n)  
    c. Θ(log*n)  
    d. Θ(1)

   answer: b — Θ(log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Θ(log n)।** সাজানো array-তে একই মান পাশাপাশি থাকে, তাই binary search দিয়ে মানটির শুরু খুঁজলেই বোঝা যায় সে অর্ধেকের বেশি জায়গা নিয়েছে কি না।

   **আগে বেসিকটা বুঝি**

   - যে মান n/2 বারের **বেশি** আসে, তাকে **majority element** বলে। 9টির মধ্যে অন্তত 5টি একই হলে সেটি majority।
   - Array **sorted** হলে একই মানগুলো একসঙ্গে একটি দল হয়ে বসে।
   - অর্ধেকের বেশি লম্বা দলকে যেখানেই বসান, মাঝের ঘর সে ঢাকবেই।
   - **Θ(log n)** মানে কাজ প্রায় log n, তার চেয়ে মূলত কমও নয়, বেশিও নয়।

   ![sorted array 2,3,3,3,3,3,8,9,9; মাঝের ঘর index 4-এ 3, প্রথম 3 index 1-এ, আর index 5-এও 3](images/algorithm-majority-block-0066.svg)
   *তিনটি তীর দেখুন: মাঝের ঘর, প্রথম 3, আর তার 4 ঘর পরের ঘর।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: মাঝের ঘরে আছে 3। Majority কেউ হলে সে 3-ই হবে। খরচ O(1)।
   - ধাপ ২: Binary search দিয়ে **প্রথম** 3 কোথায় খুঁজি: index 1। খরচ O(log n)।
   - ধাপ ৩: ⌊9/2⌋ = 4। Index 1 + 4 = 5-এ যাই। সেখানেও 3, মানে index 1 থেকে 5 পর্যন্ত অন্তত 5টি 3 আছে। তাই 3 majority। খরচ O(1)।

   মোট খরচ ধাপ ২-এর সমান, **Θ(log n)**। দলটির শুরু কোথায় তা খুঁজতেই log n তুলনা লাগে, তাই এর নিচে নামা যায় না। প্রশ্নটি GATE CS 2008-এর একটি প্রশ্নের অনুরূপ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Θ(n) হয় সব ঘর গুনলে। উত্তর মেলে, কিন্তু minimum নয়, কারণ সাজানো থাকার সুবিধা নেওয়া হয়নি।
   - (c) log*n (log star) প্রায় বাড়েই না, এমন ছোট। এত কম তুলনায় দলের শুরু খোঁজা যায় না।
   - (d) Θ(1)-এ শুধু মাঝের মানটি জানা যায়। সেটি কয়বার আছে, তা জানা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Sorted array-তে x কতবার আছে = শেষ index − প্রথম index + 1। দুটি binary search, O(log n)।
   - Sorted **নয়** এমন array-তে majority খুঁজতে **Boyer–Moore voting**: O(n) সময়, O(1) memory।

   </blockquote>
   </details>

15. **Which of the following operations is not O(1) for an array of sorted data. You may assume that array elements are distinct.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 88 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 945]*  
    a. Find the ith largest element  
    b. Delete an element  
    c. Find the ith smallest element  
    d. All of the above

   answer: b — Delete an element  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Delete an element।** একটি element মুছলে তার পরের সবাইকে এক ঘর করে সরতে হয়, তাই এটি O(1) নয়।

   **আগে বেসিকটা বুঝি**

   - **Array**-র ঘরগুলো পাশাপাশি, আর প্রতিটির নম্বর আছে, যাকে **index** বলে। গোনা শুরু 0 থেকে।
   - Index জানা থাকলে যেকোনো ঘরে এক লাফে যাওয়া যায়। এটাই **O(1)**: n যত বড় হোক, সময় একই।
   - **Sorted** ও **distinct** মানে সাজানো এবং কোনো মান দুবার নেই।
   - "ith smallest" মানে ছোটর দিক থেকে i নম্বর, "ith largest" মানে বড়র দিক থেকে i নম্বর।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন A = 10, 20, 30, 40, 50 (n = 5)।

   - ধাপ ১: 2য় smallest = A[2−1] = A[1] = 20। শুধু একবার দেখা, O(1)।
   - ধাপ ২: 2য় largest = A[5−2] = A[3] = 40। এটিও O(1)।
   - ধাপ ৩: এবার 20 মুছি। মাঝে ফাঁকা ঘর রাখা চলবে না, তাই 30, 40, 50 এক ঘর করে বামে আসে।

   ![20 মোছার পর 30, 40 ও 50 এক ঘর করে বামে সরে আসে](images/algorithm-sorted-array-delete-shift-0067.svg)
   *তীরগুলো গুনুন: একটি মান মুছতে 3টি মান সরাতে হলো।*

   - ধাপ ৪: প্রথমটি মুছলে n − 1 টিকেই সরতে হয়। তাই worst case-এ **O(n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ith largest থাকে সরাসরি A[n−i]-তে, তাই O(1)।
   - (c) ith smallest থাকে সরাসরি A[i−1]-তে, তাই O(1)।
   - (d) (a) আর (c) দুটিই O(1), তাই "All of the above" হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Sorted array-তে কাজ | সময় |
   |---|---|
   | Index ধরে পড়া, minimum, maximum, ith smallest/largest | O(1) |
   | একটি মান খোঁজা | O(log n), binary search |
   | Insert বা delete | O(n), সরানোর কারণে |

   - একদম শেষের element মুছলে কাউকে সরতে হয় না, সেটি O(1)। কিন্তু সাধারণ delete-এ worst case ধরা হয়।

   </blockquote>
   </details>

16. **The order of the binary search algorithm is** *[BPSC Assistant Network Engineer 2019 NPU PreliAna 151]*  
   (a) n  
   (b) n²  
   (c) nlog(n)  
   (d) log(n)

   answer: d — log(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) log(n)।** Binary search প্রতি ধাপে খোঁজার এলাকা অর্ধেক করে, তাই কাজ বাড়ে log(n) হারে।

   **আগে বেসিকটা বুঝি**

   - Algorithm-এর **order** মানে, n (মোট element) বাড়লে কাজ কোন হারে বাড়ে। একেই Big-O দিয়ে লেখা হয়।
   - **log(n)** মানে n-কে কতবার অর্ধেক করলে 1-এ পৌঁছাই। 8 → 4 → 2 → 1, তিনবার। তাই log₂8 = 3।
   - **Binary search** সাজানো array-র মাঝের মান দেখে অর্ধেক বাদ দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   কোন order-এ কত কাজ, n বাড়িয়ে দেখলেই পার্থক্য চোখে পড়ে:

   | n | log₂n | n log₂n | n² |
   |---|---|---|---|
   | 8 | 3 | 24 | 64 |
   | 16 | 4 | 64 | 256 |
   | 1,024 | 10 | 10,240 | 1,048,576 |

   - ধাপ ১: n = 8 থেকে 16 হলো, মানে দ্বিগুণ।
   - ধাপ ২: Binary search-এ প্রথম দেখাতেই 16 আবার 8-এর মধ্যে নেমে আসে। তাই কাজ বাড়ল মাত্র একটি ধাপ।
   - ধাপ ৩: দ্বিগুণে এক ধাপ বাড়া, এটাই log(n)-এর চরিত্র। টেবিলে 3 থেকে 4 হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) n হলো linear search-এর order। সেখানে এক তুলনায় মাত্র একটি element বাদ যায়।
   - (b) n² হলো bubble sort বা selection sort-এর order।
   - (c) nlog(n) হলো merge sort ও heap sort-এর order। এগুলো সাজায়, খোঁজে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Recurrence (নিজেকে দিয়ে লেখা সূত্র): T(n) = T(n/2) + 1, যার সমাধান O(log n)।
   - Best case O(1), average ও worst O(log n)।
   - Big-O-তে log-এর base না লিখলেও চলে, কারণ base বদলালে শুধু একটি ধ্রুব সংখ্যার গুণ বদলায়।
   - এই সুবিধা পেতে array sorted থাকতে হবে।

   </blockquote>
   </details>

17. **The average number of key comparisons done in a successful sequential search in a list of length n, it is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1014]*  
    A) log n  
    B) (n+1)/2  
    C) (n-1)/2  
    D) n/2

   answer: B — (n+1)/2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) (n+1)/2।** Key প্রথমে থাকলে 1 বার, শেষে থাকলে n বার মেলাতে হয়। গড় পড়ে ঠিক মাঝখানে।

   **আগে বেসিকটা বুঝি**

   - **Sequential search** (বা linear search) প্রথম থেকে একটি একটি করে মেলায়।
   - **Key comparison** মানে যাকে খুঁজছি তাকে একটি element-এর সঙ্গে একবার মেলানো।
   - **Successful** মানে key-টি list-এ আছেই।
   - **Average** বের করতে ধরা হয়, key যেকোনো জায়গায় থাকার সম্ভাবনা সমান।

   **এবার প্রশ্নটা সমাধান করি**

   আগে n = 5 দিয়ে হাতে গুনি:

   | Key কোথায় | তুলনা |
   |---|---|
   | 1ম | 1 |
   | 2য় | 2 |
   | 3য় | 3 |
   | 4র্থ | 4 |
   | 5ম | 5 |

   - ধাপ ১: মোট = 1 + 2 + 3 + 4 + 5 = 15।
   - ধাপ ২: গড় = 15 ÷ 5 = 3। আর (5 + 1)/2 = 3। মিলে গেল।
   - ধাপ ৩: এবার যেকোনো n-এর জন্য। 1 থেকে n পর্যন্ত যোগফল n(n+1)/2। একে n দিয়ে ভাগ করলে

   $$\frac{n(n+1)/2}{n} = \frac{n+1}{2}$$

   **বাকি অপশনগুলো কেন ভুল**

   - (A) log n binary search-এর হিসাব, যেখানে প্রতিবার অর্ধেক বাদ যায়।
   - (C) (n-1)/2 আসে 0 থেকে গুনলে। এটি key-এর **আগে** গড়ে কতটি element আছে তা বলে, কিন্তু key-এর নিজের তুলনাটি বাদ পড়ে।
   - (D) n/2 কাছাকাছি মান, সঠিক নয়। n = 5-এ এটি 2.5 দেয়, অথচ আসল গড় 3।

   **পরীক্ষার জন্য মনে রাখুন**

   | Linear search | তুলনা |
   |---|---|
   | Best (প্রথমেই) | 1 |
   | Average, successful | (n+1)/2 |
   | Worst, successful (শেষে) | n |
   | Unsuccessful (নেই) | n |

   - (n+1)/2-কে Big-O-তে লিখলে O(n), কারণ 1/2 আর +1 বাদ যায়।

   </blockquote>
   </details>

18. **The complexity of Binary search algorithm is-** *[Combined Bank Senior Officer (IT) 2018 CMPCT 221 (ET: DU)], [Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 235 (ET: N/A)]*  
    A) O(n)  
    B) O(log n)  
    C) O(n²)  
    D) O(n log n)

   answer: B — O(log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) O(log n)।** প্রতি তুলনায় বাকি element অর্ধেক হয়ে যায়, তাই ধাপ লাগে খুব কম।

   **আগে বেসিকটা বুঝি**

   একটি খেলা ভাবুন। আমি 1 থেকে 100-র মধ্যে একটি সংখ্যা মনে রেখেছি। আপনি 50 বললেন, আমি বললাম "আরও বড়"। এক কথায় 1 থেকে 50 সব বাদ! **Binary search** ঠিক এই বুদ্ধিতে চলে, তবে সাজানো array-তে।

   **Complexity** বলতে এখানে time complexity: n টি element থাকলে মোটামুটি কত ধাপ লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   100টি সংখ্যার খেলাটি শেষ পর্যন্ত খেলি, সবচেয়ে খারাপ কপাল ধরে:

   | প্রশ্ন নম্বর | তার পরে সর্বোচ্চ কত বাকি |
   |---|---|
   | 1 | 50 |
   | 2 | 25 |
   | 3 | 12 |
   | 4 | 6 |
   | 5 | 3 |
   | 6 | 1 |
   | 7 | 0, পাওয়া গেছে |

   - ধাপ ১: 100-র জন্য 7 প্রশ্নই যথেষ্ট।
   - ধাপ ২: 2⁶ = 64 আর 2⁷ = 128, অর্থাৎ log₂100 ≈ 6.64। উপরের পূর্ণ সংখ্যাটি 7।
   - ধাপ ৩: তাই n টির জন্য ধাপ প্রায় log₂n, অর্থাৎ **O(log n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(n) হলো linear search। খেলায় সেটি হতো "1? 2? 3?..." করে 100 পর্যন্ত জিজ্ঞাসা করা।
   - (C) O(n²) হলো bubble sort-এর মতো সাধারণ sorting-এর সময়।
   - (D) O(n log n) হলো merge sort ও heap sort-এর সময়।

   **পরীক্ষার জন্য মনে রাখুন**

   - শুধু "complexity" বললে সাধারণত worst case ধরুন: binary search-এ O(log n)।
   - Best case O(1), মাঝের প্রথম মানটিই মিলে গেলে।
   - Data sorted না থাকলে এই হিসাব খাটে না।
   - মাঝের index-এর নিরাপদ সূত্র: `mid = low + (high - low) / 2`। এতে `low + high` খুব বড় হয়ে overflow হয় না।

   </blockquote>
   </details>

19. **The time complexity of binary search is -----** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1018]*  
    A) constant  
    B) quadratic  
    C) exponent  
    D) logarithmic

   answer: D — logarithmic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) logarithmic।** Binary search-এর সময় O(log n), আর log n হারে বাড়াকেই বলে logarithmic।

   **আগে বেসিকটা বুঝি**

   এই প্রশ্নে Big-O চিহ্ন নয়, তার **নাম** চাওয়া হয়েছে। Time complexity মানে n (মোট data) বাড়লে সময় কী হারে বাড়ে। n দ্বিগুণ হলে কী হয়, তা দিয়ে নামগুলো সহজে চেনা যায়:

   | নাম | Big-O | n দ্বিগুণ হলে কাজ |
   |---|---|---|
   | constant | O(1) | একই থাকে |
   | logarithmic | O(log n) | একটি ধাপ বাড়ে |
   | linear | O(n) | দ্বিগুণ হয় |
   | quadratic | O(n²) | 4 গুণ হয় |
   | exponential | O(2ⁿ) | আগের কাজের বর্গ হয়ে যায় |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Binary search সাজানো list-এর মাঝের মান দেখে অর্ধেক বাদ দেয়।
   - ধাপ ২: তাই list দ্বিগুণ হলে শুধু একবার বেশি অর্ধেক করতে হয়। যেমন 1,000 item-এ 10 তুলনা, 2,000-এ 11।
   - ধাপ ৩: টেবিলে "একটি ধাপ বাড়ে" কার পাশে? **logarithmic**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) constant হলে 10টি আর 10 কোটি data-তে একই সময় লাগত। এটি array-তে index ধরে পড়ার সময়।
   - (B) quadratic হলো bubble sort-এর মতো algorithm, যেখানে loop-এর ভেতরে loop থাকে।
   - (C) অপশনে "exponent" লেখা, বোঝানো হয়েছে exponential। এটি সরল recursion-এ Fibonacci বের করার মতো খুব ধীর কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - দ্রুত থেকে ধীর: constant, logarithmic, linear, linearithmic (n log n), quadratic, cubic, exponential, factorial।
   - Logarithmic আর exponential পরস্পরের উল্টো: 2¹⁰ = 1024, আর log₂1024 = 10।
   - Merge sort ও heap sort হলো linearithmic, O(n log n)।
   - Balanced BST-তে খোঁজাও logarithmic।

   </blockquote>
   </details>

20. **When the linear search used?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1022]*  
    A) When the list has only few elements.  
    B) When performing a single search in an unordered list  
    C) Used all the time  
    D) When the list has only a few elements and when performing a single search in an unordered list

   answer: D — When the list has only a few elements and when performing a single search in an unordered list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) When the list has only a few elements and when performing a single search in an unordered list।** ছোট list আর এলোমেলো list-এ মাত্র একবার খোঁজা, এই দুই জায়গাতেই linear search সবচেয়ে সুবিধার।

   **আগে বেসিকটা বুঝি**

   - **Linear search** প্রথম থেকে একটি একটি করে মেলায়। খুব সহজ, আর কোনো প্রস্তুতি লাগে না।
   - **Binary search** অনেক দ্রুত, কিন্তু আগে list-কে **sort** (সাজানো) করতে হয়। সেই প্রস্তুতিরও খরচ আছে।
   - **Unordered list** মানে এলোমেলো list।

   তাই প্রশ্নটি আসলে হলো: কখন প্রস্তুতির খরচ করা পোষায় না?

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১ (ছোট list): 5টি element-এ linear search-এর সর্বোচ্চ 5 তুলনা, binary search-এর 3। পার্থক্য এত কম যে সহজটাই ভালো।
   - ধাপ ২ (একবার খোঁজা): ধরুন এলোমেলো 1,000 element।

   | উপায় | আনুমানিক কাজ |
   |---|---|
   | সোজা linear search | সর্বোচ্চ 1,000 |
   | আগে sort, তারপর binary search | প্রায় 1,000 × 10 + 10 = 10,010 |

   একবারের জন্য sort করা মানে মশা মারতে কামান। Linear search জিতল।

   - ধাপ ৩: দুটি কারণই সত্যি, আর (D)-তে দুটিই আছে। তাই পূর্ণ উত্তর (D)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) সত্যি, কিন্তু অর্ধেক কথা। দ্বিতীয় কারণটি নেই।
   - (B) এটিও সত্যি, কিন্তু প্রথম কারণটি নেই।
   - (C) সব সময় নয়। বড় ও সাজানো list-এ, অথবা একই list-এ বারবার খুঁজলে linear search অনেক ধীর।

   **পরীক্ষার জন্য মনে রাখুন**

   - একই data-তে **অনেকবার** খুঁজলে একবার sort করে binary search, অথবা hash table।
   - দুটি অপশন আলাদাভাবে সত্যি হলে, আর একটি অপশনে দুটিই থাকলে, সেই সম্মিলিত অপশনটিই নিন।
   - Linear search: best O(1), average ও worst O(n)। Linked list-এও চলে।
   - Sorting-এর খরচ সাধারণত O(n log n), যা একবার linear search-এর O(n)-এর চেয়ে বেশি।

   </blockquote>
   </details>

21. **Binary search worst time complexity is-** *[DESCO Assistant Engineer (CSE) 2016 CMPCT 256 (ET: N/A)]*  
    a. O(n)  
    b. O(log n)  
    c. O(1)  
    d. O(n²)

   answer: b — O(log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) O(log n)।** কপাল সবচেয়ে খারাপ হলেও binary search প্রতি ধাপে অর্ধেক বাদ দেয়, তাই ধাপ log n-এর বেশি বাড়ে না।

   **আগে বেসিকটা বুঝি**

   - **Worst case** মানে যে অবস্থায় algorithm-কে সবচেয়ে বেশি কাজ করতে হয়।
   - Binary search-এ worst case হয় দুইভাবে: target একদম শেষ ধাপে মেলে, অথবা target array-তে নেই-ই।
   - `low` ও `high` হলো এখন যে অংশে খুঁজছি তার দুই মাথা, `mid` তার মাঝখান।

   **এবার প্রশ্নটা সমাধান করি**

   সাজানো array: 5, 11, 17, 23, 29, 35, 41, 47 (n = 8, index 0 থেকে 7)। খুঁজছি 50, যা এতে নেই।

   | ধাপ | low | high | mid | A[mid] | সিদ্ধান্ত |
   |---|---|---|---|---|---|
   | ১ | 0 | 7 | 3 | 23 | 50 বড়, ডানে যাই |
   | ২ | 4 | 7 | 5 | 35 | 50 বড়, ডানে যাই |
   | ৩ | 6 | 7 | 6 | 41 | 50 বড়, ডানে যাই |
   | ৪ | 7 | 7 | 7 | 47 | 50 বড়, আর কিছু নেই |

   - 8টি element-এ সবচেয়ে খারাপ অবস্থায় 4 বার দেখা লাগল।
   - হিসাব: log₂8 = 3, সঙ্গে শেষ একটি ঘর দেখার জন্য 1। মোট 4।
   - n যত বড় হোক, এই সংখ্যা ⌊log₂n⌋ + 1। তাই worst case **O(log n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(n) হলো linear search-এর worst case। সেটি হলে এখানে 8 বার দেখা লাগত।
   - (c) O(1) হলো binary search-এর **best case**। প্রথম mid-এই মান মিলে গেলে, যেমন 23 খুঁজলে।
   - (d) O(n²) হলো bubble sort বা quick sort-এর worst case। এগুলো sorting।

   **পরীক্ষার জন্য মনে রাখুন**

   - Binary search-এ average আর worst দুটিই O(log n), best O(1)।
   - Quick sort-এর worst O(n²), merge sort-এর worst O(n log n)।
   - BST-তে খোঁজার worst case O(n), কারণ tree একদিকে হেলে যেতে পারে। Array-র binary search-এ এই ঝামেলা নেই।

   </blockquote>
   </details>

22. **For s sorted linear array, which is the fastest algorithm to find the location?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
    a. Linear search  
    b. Binary search  
    c. Quick search  
    d. Selection search

   answer: b — Binary search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Binary search।** Array আগে থেকেই সাজানো, আর সেই সুবিধাটি কাজে লাগায় binary search।

   **আগে বেসিকটা বুঝি**

   - প্রশ্নের "For s sorted" আসলে "For **a** sorted", ছাপার ভুল।
   - **Linear array** মানে সাধারণ এক সারির array (one-dimensional)। এখানে "linear" শব্দটি দেখে linear search ভাববেন না।
   - **Sorted** মানে মানগুলো ছোট থেকে বড় (বা উল্টো) সাজানো।
   - **Find the location** মানে মানটি কোন index-এ (কত নম্বর ঘরে) আছে তা বের করা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশনে সত্যিকারের search আছে দুটি: linear আর binary।
   - ধাপ ২: দুটির সর্বোচ্চ কাজ মিলিয়ে দেখি:

   | মোট element | Linear search | Binary search |
   |---|---|---|
   | 100 | 100 | 7 |
   | 1,000 | 1,000 | 10 |
   | 1,000,000 | 1,000,000 | 20 |

   - ধাপ ৩: Binary search প্রতিবার মাঝের মান দেখে অর্ধেক বাদ দেয় বলেই এত কম লাগে। এর একটিই শর্ত, array sorted হতে হবে। প্রশ্নে সেই শর্ত দেওয়া আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Linear search-ও উত্তর দেবে, কিন্তু সাজানো থাকার সুবিধা নেয় না। তাই ধীর, O(n)।
   - (c) Quick search array-তে খোঁজার প্রচলিত নাম নয়। নামটি **quick sort**-এর মতো শোনায়, যা সাজানোর algorithm।
   - (d) Selection search-ও তেমনই, আসল নাম **selection sort**। সেটিও সাজায়, খোঁজে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Sorted" শব্দটি দেখলে প্রথমেই binary search, O(log n)।
   - Sorted এবং মানগুলো সমান ব্যবধানে ছড়ানো হলে **interpolation search** আরও দ্রুত: গড়ে O(log log n), worst O(n)।
   - **Jump search:** sorted array-তে লাফিয়ে লাফিয়ে খোঁজা, O(√n)।
   - Hashing গড়ে O(1), তবে আলাদা hash table বানাতে হয়।

   </blockquote>
   </details>

## Dynamic Programming & Greedy (14)

1. **For coin denominations (1, 3, 4) and a target of 6, which statement is correct?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 770]*  
   (a) The greedy method and the optimal solution both use 2 coins  
   (b) The greedy method uses 3 coins, but the optimal solution uses 2 coins  
   (c) The greedy method uses 2 coins, but the optimal solution uses 3 coins  
   (d) The greedy method and the optimal solution both use 3 coins 24

   answer: b — The greedy method uses 3 coins, but the optimal solution uses 2 coins  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) The greedy method uses 3 coins, but the optimal solution uses 2 coins।** Greedy নেয় 4 + 1 + 1, অথচ 3 + 3 দিলে দুটি coin-ই যথেষ্ট।

   **আগে বেসিকটা বুঝি**

   - **Coin denominations (1, 3, 4)** মানে আপনার কাছে 1, 3 আর 4 টাকার coin আছে, যত ইচ্ছা ততটি।
   - **Target 6** মানে মোট 6 টাকা বানাতে হবে, যত কম coin-এ পারা যায়।
   - **Greedy method** "লোভী" পদ্ধতি: এই মুহূর্তে যেটি সবচেয়ে ভালো লাগে সেটি নেয়, পরে আর ফিরে তাকায় না। এখানে মানে, যত বড় coin ধরে সেটিই আগে নাও।
   - **Optimal solution** মানে সত্যিকারের সেরা উত্তর।

   **এবার প্রশ্নটা সমাধান করি**

   ![6 বানাতে greedy নেয় 4, 1, 1 (3টি coin), আর সেরা উপায় 3, 3 (2টি coin)](images/algorithm-coin-greedy-vs-optimal-0075.svg)
   *দুই সারির দৈর্ঘ্য সমান, কিন্তু নিচেরটিতে coin কম।*

   - ধাপ ১ (greedy): সবচেয়ে বড় coin 4 নিল। বাকি 6 − 4 = 2।
   - ধাপ ২: 2-এর জন্য 3 বা 4 বেশি বড়। তাই 1 নিল, বাকি 1।
   - ধাপ ৩: আবার 1 নিল, বাকি 0। মোট **3টি** coin।
   - ধাপ ৪ (optimal): 3 + 3 = 6, মোট **2টি** coin। একটি coin দিয়ে 6 হয় না, তাই 2-ই সবচেয়ে কম।

   শুরুতে 4 নেওয়াটা ভালো মনে হয়েছিল, কিন্তু সেটাই পরে দুটি 1 নিতে বাধ্য করল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Greedy 2টিতে পারেনি, তার লেগেছে 3টি।
   - (c) উল্টো বলা হয়েছে। Optimal মানে সবচেয়ে কম, তাই সে কখনো greedy-র চেয়ে বেশি coin নিতে পারে না।
   - (d) Optimal লাগে 2টি, 3টি নয়। (অপশনের শেষের "24" সংখ্যাটি ছাপার ভুল।)

   **পরীক্ষার জন্য মনে রাখুন**

   - {1, 3, 4} ও 6 হলো greedy ব্যর্থ হওয়ার বিখ্যাত উদাহরণ।
   - 1, 5, 10, 25-এর মতো coin-এ greedy সব সময় সেরা উত্তর দেয়। এমন সেটকে **canonical** বলে।
   - যেকোনো coin-এর জন্য নিশ্চিত উপায় **dynamic programming**: `dp[x] = 1 + min(dp[x - c])`, এখানে c প্রতিটি coin।
   - Greedy তখনই নিশ্চিত, যখন **greedy choice property** ও **optimal substructure** দুটিই থাকে।

   </blockquote>
   </details>

2. **Which algorithmic technique is commonly used to solve the 0/1 Knapsack problem optimally when the capacity is a manageable integer?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 777]*  
   (a) Greedy selection by value-to-weight ratio  
   (b) Dynamic programming  
   (c) Depth-first search without pruning  
   (d) Binary search

   answer: b — Dynamic programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Dynamic programming।** ছোট ছোট capacity-র সেরা উত্তর টেবিলে জমিয়ে রেখে শেষে পুরো ব্যাগের সেরা উত্তর পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **Knapsack** মানে ব্যাগ। প্রতিটি জিনিসের একটি **weight** (ওজন) ও একটি **value** (দাম) আছে। ব্যাগ নিতে পারে সর্বোচ্চ W ওজন, একে বলে **capacity**। লক্ষ্য, মোট দাম যেন সবচেয়ে বেশি হয়।
   - **0/1** মানে প্রতিটি জিনিস হয় পুরো নেব (1), নয় একেবারেই নেব না (0)। কেটে অর্ধেক নেওয়া যাবে না।
   - **Dynamic programming (DP)** মানে ছোট সমস্যার উত্তর লিখে রাখা, পরে দরকার হলে আবার না কষে সেখান থেকে নেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন W = 4 এবং তিনটি জিনিস:

   | জিনিস | weight | value | value ÷ weight |
   |---|---|---|---|
   | A | 3 | 7 | 2.33 |
   | B | 2 | 4 | 2 |
   | C | 2 | 4 | 2 |

   - ধাপ ১ (greedy): ratio বেশি বলে আগে A। বাকি জায়গা 1, আর কিছু ঢোকে না। মোট দাম 7।
   - ধাপ ২ (সেরা): B + C নিলে ওজন 4, দাম 8। Greedy ঠকল।
   - ধাপ ৩ (DP): প্রতিটি জিনিসের জন্য দুটি পথ মেলায়, "নিলাম" আর "নিলাম না", আর বড়টি টেবিলে লেখে:

   `dp[i][w] = max(dp[i-1][w], value[i] + dp[i-1][w - weight[i]])`

   - ধাপ ৪: টেবিলে n × W টি ঘর, তাই সময় O(nW)। W অনেক বড় হলে টেবিলও বিশাল হয়। এজন্যই প্রশ্নে "capacity is a manageable integer" বলা আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Ratio ধরে greedy সেরা উত্তর দেয় **fractional** knapsack-এ, যেখানে জিনিস কেটে নেওয়া যায়। 0/1-এ ভুল হতে পারে, উপরে দেখলেন।
   - (c) Pruning (অকাজের পথ ছাঁটা) ছাড়া DFS সব 2ⁿ সম্ভাবনা দেখে। উত্তর ঠিক, কিন্তু ভীষণ ধীর।
   - (d) Binary search সাজানো data-তে মান খোঁজে, জিনিস বাছাই করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - 0/1 knapsack → DP, O(nW)। Fractional knapsack → greedy, O(n log n)।
   - O(nW)-কে **pseudo-polynomial** বলে, কারণ সময় W-এর মানের উপর নির্ভর করে।
   - DP-র আরও উদাহরণ: LCS, matrix chain multiplication, Floyd–Warshall।

   </blockquote>
   </details>

3. **Which dynamic programming approach starts solving from the smallest sub problems?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 866]*  
   (a) Greedy approach  
   (b) Recursive approach  
   (c) Top-down approach  
   (d) Bottom-up approach

   answer: d — Bottom-up approach  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Bottom-up approach।** নিচ থেকে, মানে সবচেয়ে ছোট সমস্যা থেকে শুরু করে ধাপে ধাপে বড়টিতে ওঠে বলেই এর নাম bottom-up।

   **আগে বেসিকটা বুঝি**

   **Dynamic programming (DP)** বড় সমস্যাকে ছোট ছোট **subproblem**-এ ভাগ করে এবং প্রতিটির উত্তর লিখে রাখে, যাতে একই হিসাব দুবার না করতে হয়। কাজটি দুই দিক থেকে করা যায়:

   - **Bottom-up:** আগে ছোটগুলো, শেষে বড়টি। টেবিল ভরা হয় বলে এর আরেক নাম **tabulation**।
   - **Top-down:** বড়টি দিয়ে শুরু, দরকার পড়লে ছোটটিকে ডাকা। উত্তর জমিয়ে রাখার এই কৌশলের নাম **memoization**।

   **এবার প্রশ্নটা সমাধান করি**

   Fibonacci-তে প্রতিটি সংখ্যা আগের দুটির যোগফল। F(5) বের করি bottom-up উপায়ে:

   | ধাপ | হিসাব | টেবিল |
   |---|---|---|
   | ১ | F(0), F(1) জানা | 0, 1 |
   | ২ | F(2) = 1 + 0 | 0, 1, 1 |
   | ৩ | F(3) = 1 + 1 | 0, 1, 1, 2 |
   | ৪ | F(4) = 2 + 1 | 0, 1, 1, 2, 3 |
   | ৫ | F(5) = 3 + 2 | 0, 1, 1, 2, 3, 5 |

   শুরুটা হয়েছে সবচেয়ে ছোট F(0), F(1) দিয়ে। প্রশ্নে ঠিক এটাই চাওয়া: "starts solving from the smallest sub problems"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Greedy approach আলাদা কৌশল। সে প্রতি ধাপে তখনকার সেরা মনে হওয়া জিনিসটি নেয়। এটি DP-র কোনো ধরন নয়।
   - (b) Recursive approach-এ function নিজেকে ডাকে, শুরু হয় বড় সমস্যা দিয়ে। Top-down DP এভাবেই লেখা হয়।
   - (c) Top-down শুরু করে F(5) থেকে, তারপর নামে F(4), F(3)-এ। দিকটা উল্টো।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Top-down | Bottom-up |
   |---|---|---|
   | অন্য নাম | memoization | tabulation |
   | কী দিয়ে লেখা | recursion + জমানো উত্তর | loop + টেবিল |
   | শুরু | মূল বড় সমস্যা | সবচেয়ে ছোট সমস্যা |
   | কতগুলো subproblem | শুধু যেগুলো লাগে | সাধারণত সবগুলো |
   | Recursion stack | লাগে | লাগে না |

   </blockquote>
   </details>

4. **Random search is algorithm.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 859]*  
   (a) a greedy  
   (b) a local optimization  
   (c) an optimal  
   (d) a global optimization

   answer: d — a global optimization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) a global optimization।** Random search পুরো এলাকা জুড়ে এলোমেলো জায়গা পরীক্ষা করে, শুধু আশপাশে আটকে থাকে না।

   **আগে বেসিকটা বুঝি**

   - **Optimization** মানে সবচেয়ে ভালো মান খোঁজা, যেমন সবচেয়ে কম খরচ বা সবচেয়ে বেশি লাভ।
   - **Local optimum** মানে শুধু নিজের আশপাশের মধ্যে সেরা।
   - **Global optimum** মানে পুরো এলাকার মধ্যে সেরা।

   ![একটি ঢেউখেলানো রেখা: সবুজ বিন্দু পুরো এলাকার সবচেয়ে নিচু global optimum, লাল বিন্দু local optimum](images/algorithm-local-global-optimum-0078.svg)
   *লাল গর্তে দাঁড়িয়ে চারপাশে তাকালে মনে হবে এটাই সবচেয়ে নিচু। আসল সবচেয়ে নিচু জায়গা কিন্তু সবুজটি।*

   **এবার প্রশ্নটা সমাধান করি**

   Random search-এর কাজ খুব সোজা:

   - ধাপ ১: পুরো এলাকা থেকে এলোমেলো একটি বিন্দু নেয় এবং তার মান দেখে।
   - ধাপ ২: আবার এলোমেলো আরেকটি নেয়। আগেরটির চেয়ে ভালো হলে সেটি মনে রাখে।
   - ধাপ ৩: নির্দিষ্ট সংখ্যক বার এমন করে, শেষে সেরাটি দেয়।

   পরের বিন্দু আগেরটির কাছে হতে হবে, এমন নিয়ম নেই। তাই লাল গর্তে পড়লেও পরেরবার সবুজ গর্তে গিয়ে পড়তে পারে। চেষ্টা যত বাড়ে, global optimum-এর কাছে পৌঁছানোর সম্ভাবনা তত বাড়ে। এ কারণেই একে global optimization পদ্ধতি ধরা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Greedy প্রতি ধাপে তখনকার সেরা দেখে বেছে নেয়। Random search বাছে এলোমেলোভাবে।
   - (b) Local optimization শুধু কাছের ভালো বিন্দুতে সরে, যেমন **hill climbing** বা gradient descent। এরা লাল গর্তে আটকে যেতে পারে।
   - (c) "Optimal" বললে নিশ্চিত সেরা উত্তরের দাবি হয়। Random search সীমিত চেষ্টায় সেই নিশ্চয়তা দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Local পদ্ধতি: hill climbing, gradient descent।
   - Global পদ্ধতি: random search, simulated annealing, genetic algorithm, particle swarm optimization।
   - Random search-এর জন্য derivative (ঢালের হিসাব) লাগে না, তাই একে **derivative-free** বলে।
   - দুর্বলতা: variable-এর সংখ্যা বাড়লে ভালো বিন্দু পেতে অনেক বেশি চেষ্টা লাগে।

   </blockquote>
   </details>

5. **Which one of the following algorithm design techniques is used in finding all pairs of shortest distances in a graph?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 28 (ET: BIBM)], [NPU PreliAna 164]*  
   (a) Dynamic programming  
   (b) Backtracking  
   (c) Greedy  
   (d) Divide and Conquer

   answer: a — Dynamic programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Dynamic programming।** সব জোড়ার shortest path বের করার পরিচিত algorithm Floyd–Warshall, আর সেটি আগের ধাপের জমানো দূরত্ব ব্যবহার করে চলে।

   **আগে বেসিকটা বুঝি**

   - **Graph** হলো কিছু বিন্দু (**vertex**) আর তাদের জোড়া দেওয়া রেখা (**edge**)। ভাবুন, শহর আর রাস্তা। Edge-এর সংখ্যাটি রাস্তার দূরত্ব।
   - **All pairs shortest path** মানে প্রতিটি শহর থেকে প্রতিটি শহরের সবচেয়ে কম দূরত্ব, শুধু একটি শহর থেকে নয়।
   - **Dynamic programming (DP)** মানে আগের ছোট সমস্যার উত্তর জমিয়ে রেখে পরেরটিতে ব্যবহার করা।

   **এবার প্রশ্নটা সমাধান করি**

   Floyd–Warshall একটি প্রশ্নই বারবার করে: "মাঝে k শহর হয়ে গেলে কি পথ ছোট হয়?"

   ![i থেকে j সরাসরি 10, কিন্তু k হয়ে 3 + 4 = 7](images/algorithm-floyd-warshall-via-k-0079.svg)
   *লাল সরাসরি পথের চেয়ে সবুজ ঘুরপথ ছোট।*

   - ধাপ ১: i থেকে j-র জানা দূরত্ব 10।
   - ধাপ ২: k হয়ে গেলে 3 + 4 = 7। ছোট, তাই টেবিলে 10 কেটে 7 লেখা হয়।
   - ধাপ ৩: সূত্র: `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`
   - ধাপ ৪: প্রতিটি k-এর জন্য সব i, j জোড়ায় এটি করা হয়। আগের k-গুলোর উত্তর টেবিলেই থাকে, সেগুলোই আবার কাজে লাগে। জমানো উত্তর ব্যবহার করা মানেই DP।

   তিনটি loop (k, i, j), প্রতিটি V বার, তাই সময় O(V³)। V হলো vertex-এর সংখ্যা।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Backtracking একটি পথ চেষ্টা করে, না হলে ফিরে আসে। ব্যবহার N-Queens বা Sudoku-তে।
   - (c) Greedy ব্যবহার করে Dijkstra, তবে সেটি **একটি** শুরুর vertex থেকে (single source)।
   - (d) Divide and conquer আলাদা আলাদা ভাগে কাজ করে, যেমন merge sort।

   **পরীক্ষার জন্য মনে রাখুন**

   | Algorithm | কী বের করে | কৌশল |
   |---|---|---|
   | Dijkstra | এক vertex থেকে সবার দূরত্ব | Greedy |
   | Bellman–Ford | এক vertex থেকে, negative edge থাকলেও | DP |
   | Floyd–Warshall | সব জোড়ার দূরত্ব | DP |

   - Floyd–Warshall: সময় O(V³), memory O(V²)। Negative edge চলে, negative cycle চলে না।

   </blockquote>
   </details>

6. **Which algorithm used in memoization?** *[BREB Assistant Programmer 2023 CMPCT 31 (ET: N/A)]*  
   (a) Dynamic Programming  
   (b) Backtraking  
   (c) Static Programming  
   (d) Xtreme Programming

   answer: a — Dynamic Programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Dynamic Programming।** Memoization মানে একবার বের করা উত্তর লিখে রাখা, আর dynamic programming-এর মূল বুদ্ধিই সেটি।

   **আগে বেসিকটা বুঝি**

   **Memoization** শব্দটি এসেছে "memo" থেকে, মানে ছোট নোট। বানানটি খেয়াল করুন, memo**r**ization নয়। কাজটি এমন:

   - কোনো ছোট সমস্যা প্রথমবার সমাধান হলে উত্তরটি নোটে লেখা হয়।
   - একই সমস্যা আবার এলে আর হিসাব নয়, নোট দেখে উত্তর দেওয়া হয়।

   **Dynamic programming (DP)** এমন সমস্যার কৌশল, যেখানে একই ছোট সমস্যা বারবার আসে।

   **এবার প্রশ্নটা সমাধান করি**

   Fibonacci-র code-এ memoization দেখি:

   ```c
   long long memo[100];          // শুরুতে সব 0, মানে "এখনও জানি না"
   long long fib(int n) {
       if (n <= 1) return n;
       if (memo[n] != 0) return memo[n];      // নোটে আছে, ফেরত দাও
       return memo[n] = fib(n-1) + fib(n-2);  // হিসাব করে নোটে লেখো
   }
   ```

   - ধাপ ১: `fib(5)` ডাকে `fib(4)`-কে, সে ডাকে `fib(3)`-কে। `fib(3)`-এর উত্তর 2, নোটে লেখা হলো।
   - ধাপ ২: পরে `fib(5)` আবার `fib(3)` চাইলে নোট থেকেই 2 মেলে।
   - ধাপ ৩: প্রতিটি মান একবারই হিসাব হয়, তাই সময় O(2ⁿ) থেকে নেমে O(n)।

   এই পদ্ধতিটিই **top-down dynamic programming**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) অপশনে "Backtraking" লেখা, হবে Backtracking। এটি এক পথ চেষ্টা করে ব্যর্থ হলে ফিরে আসে, উত্তর জমিয়ে রাখা এর মূল কৌশল নয়।
   - (c) Static Programming নামে কোনো প্রচলিত algorithm কৌশল নেই। Dynamic-এর উল্টো শব্দ দিয়ে বিভ্রান্ত করা হয়েছে।
   - (d) Xtreme Programming (XP) হলো software বানানোর একটি agile পদ্ধতি, algorithm নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Memoization = top-down DP = recursion + জমানো উত্তর।
   - Tabulation = bottom-up DP = loop + টেবিল।
   - DP-র দুই শর্ত: **overlapping subproblems** ও **optimal substructure**।

   </blockquote>
   </details>

7. **Which of the following is an example of dynamic programming approach?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912], [NPCBL 2023 NPU PreliAna 143]*  
   a) Fibonacci Series  
   b) Tower of Hanoi  
   c) Dijkstra Shortest Path  
   d) None of the above

   answer: a — Fibonacci Series  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Fibonacci Series।** Fibonacci বের করতে একই ছোট হিসাব বারবার লাগে, তাই উত্তর জমিয়ে রাখার কৌশল এখানে দারুণ কাজে দেয়।

   **আগে বেসিকটা বুঝি**

   - **Fibonacci series:** 0, 1, 1, 2, 3, 5, 8 ... প্রতিটি সংখ্যা আগের দুটির যোগফল। লেখা হয় F(n) = F(n−1) + F(n−2)।
   - **Dynamic programming (DP):** ছোট সমস্যার উত্তর লিখে রাখা, যাতে একই হিসাব আবার না করতে হয়।

   DP কাজে লাগে যখন একই ছোট সমস্যা বারবার আসে। একে বলে **overlapping subproblems**।

   **এবার প্রশ্নটা সমাধান করি**

   জমিয়ে না রেখে শুধু recursion দিয়ে (function নিজেকে ডেকে) `fib(5)` বের করলে কী হয় দেখুন:

   ![fib(5)-এর call tree: fib(3) দুবার আর fib(2) তিনবার এসেছে](images/algorithm-fib5-repeated-calls-0081.svg)
   *হলুদ আর সবুজ ঘর গুনুন। একই হিসাব কতবার হচ্ছে!*

   - ধাপ ১: `fib(3)` হিসাব হলো 2 বার, `fib(2)` 3 বার। মোট 15টি call।
   - ধাপ ২: n বাড়লে এই পুনরাবৃত্তি ভীষণ বাড়ে, সময় হয় O(2ⁿ)।
   - ধাপ ৩: DP প্রতিটি `fib(k)` একবার বের করে লিখে রাখে। তখন কাজ নেমে আসে O(n)-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Tower of Hanoi হলো recursion ও divide and conquer-এর উদাহরণ। এতে 2ⁿ − 1টি move সত্যিই দিতে হয়, উত্তর জমিয়ে move কমানো যায় না।
   - (c) Dijkstra-কে **greedy** algorithm ধরা হয়। সে প্রতিবার সবচেয়ে কাছের না দেখা vertex বেছে নেয়।
   - (d) (a) ঠিক, তাই "None" নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - DP-র দুই শর্ত: overlapping subproblems আর optimal substructure (বড় উত্তর ছোট উত্তর দিয়ে গড়া যায়)।
   - DP-র উদাহরণ: Fibonacci, 0/1 knapsack, LCS, matrix chain multiplication, Floyd–Warshall, Bellman–Ford।
   - Greedy-র উদাহরণ: Dijkstra, Prim, Kruskal, Huffman coding।
   - Divide and conquer-এর উদাহরণ: merge sort, quick sort, binary search।

   </blockquote>
   </details>

8. **Which of the following technique uses memoization?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) Greedy algorithms  
   b) Dynamic Programming  
   c) Divide and Conquer approach  
   d) None of them

   answer: b — Dynamic Programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Dynamic Programming।** ছোট সমস্যার উত্তর লিখে রেখে পরে আবার ব্যবহার করাই memoization, আর এটি dynamic programming-এর একটি রূপ।

   **আগে বেসিকটা বুঝি**

   ধরুন, পরীক্ষার হলে 17 × 23 একবার কষে পেলেন 391। পরের অঙ্কে আবার 17 × 23 লাগল। আবার কষবেন, না খাতার আগের পাতা দেখবেন? খাতা দেখে নেওয়াটাই **memoization**। Program-এ এই খাতাকে বলে **cache**।

   লাভ হয় শুধু তখন, যখন **একই** ছোট হিসাব আবার আসে।

   **এবার প্রশ্নটা সমাধান করি**

   তিনটি কৌশলে ছোট হিসাবগুলো আবার আসে কি না, মিলিয়ে দেখি:

   | কৌশল | ছোট সমস্যাগুলো কেমন | Memo দরকার? |
   |---|---|---|
   | Greedy | প্রতি ধাপে একটি পছন্দ, পেছনে তাকায় না | না |
   | Divide and Conquer | আলাদা আলাদা, একটি অন্যটির মতো নয় | না |
   | Dynamic Programming | একই সমস্যা বারবার আসে | হ্যাঁ |

   তাই memoization মানায় **Dynamic Programming**-এ। DP এভাবে লেখাকে **top-down** পদ্ধতি বলে: বড় সমস্যা দিয়ে শুরু, নিচে নামতে নামতে উত্তর জমানো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Greedy তখনকার সেরা জিনিসটি নিয়ে এগিয়ে যায়। জমিয়ে রেখে আবার দেখার কিছু নেই।
   - (c) Divide and Conquer-এ যেমন merge sort: বাম অর্ধেক আর ডান অর্ধেক আলাদা data। একটির উত্তর অন্যটিতে লাগে না।
   - (d) (b) ঠিক, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Memoization → top-down, recursion। Tabulation → bottom-up, loop।
   - একই ছোট সমস্যা বারবার আসার নাম **overlapping subproblems**।
   - Fibonacci: সাধারণ recursion O(2ⁿ), memoization দিলে O(n)।
   - Memoization-এ সময় বাঁচে, কিন্তু memory বেশি লাগে। একে বলে **time–space trade-off**।

   </blockquote>
   </details>

9. **Which of the following techniques is popular for Data Compression?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 965]*  
   a) Alpha-Beta pruning  
   b) Checksum  
   c) Huffman Coding  
   d) Red Black Tree

   answer: c — Huffman Coding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Huffman Coding।** যে অক্ষর বেশি আসে তাকে ছোট code দিয়ে Huffman coding file-এর size কমায়।

   **আগে বেসিকটা বুঝি**

   - **Data compression** মানে একই তথ্য কম জায়গায় রাখা, যেমন ZIP file।
   - Computer-এ প্রতিটি অক্ষর 0 আর 1 দিয়ে লেখা হয়। এক একটি 0 বা 1 হলো এক **bit**। সাধারণ text-এ সব অক্ষর সমান bit নেয়, বেশি আসুক বা কম।
   - **Huffman coding** বলে: যে অক্ষর বারবার আসে তাকে ছোট code দাও, যে কম আসে তাকে লম্বা code দাও।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন একটি লেখায় 100টি অক্ষর, মাত্র ছয় রকম:

   | অক্ষর | f | e | d | c | b | a |
   |---|---|---|---|---|---|---|
   | কতবার আছে | 45 | 16 | 13 | 12 | 9 | 5 |
   | Huffman code | 0 | 111 | 101 | 100 | 1101 | 1100 |

   ![ছয়টি অক্ষরের Huffman tree; f-এর code 0, a-এর code 1100](images/algorithm-huffman-tree-six-letters-0086.svg)
   *উপর থেকে অক্ষর পর্যন্ত রেখার 0 আর 1 পরপর পড়লেই code পাওয়া যায়।*

   - ধাপ ১: সবাইকে সমান code দিলে 6 রকমের জন্য 3 bit করে লাগে। মোট 100 × 3 = 300 bit।
   - ধাপ ২: Huffman-এ মোট = 45×1 + (16+13+12)×3 + (9+5)×4 = 45 + 123 + 56 = 224 bit।
   - ধাপ ৩: একই লেখা, 76 bit কম। এটাই compression।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Alpha-Beta pruning দাবার মতো খেলায় computer-এর অকাজের চাল হিসাব করা বাদ দেয়। এটি AI-এর বিষয়।
   - (b) Checksum দিয়ে ধরা হয় data পাঠানোর পথে বদলে গেছে কি না। এটি error detection।
   - (d) Red Black Tree একটি balanced binary search tree। কাজ দ্রুত খোঁজা, insert ও delete।

   **পরীক্ষার জন্য মনে রাখুন**

   - Huffman coding **lossless**: খুললে হুবহু আগের data ফেরত আসে।
   - এটি **greedy** algorithm, সময় O(n log n)।
   - এটি **prefix code** বানায়: কোনো code অন্য code-এর শুরু নয়, তাই মাঝে ফাঁক ছাড়াই পড়া যায়।
   - ব্যবহার: ZIP/gzip-এর DEFLATE, PNG, JPEG, MP3-এর একটি ধাপ।
   - আরও lossless পদ্ধতি: Run-Length Encoding (RLE), LZW, arithmetic coding।

   </blockquote>
   </details>

10. **An algorithm which is use previous step for calculation-** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1019]*  
   A) Brute force  
   B) divide and conquer  
   C) Dynamic programming  
   D) All the above

   answer: C — Dynamic programming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Dynamic programming।** এই কৌশলে আগের ধাপের জমানো ফল দিয়ে পরের ধাপের হিসাব হয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের ভাষা একটু এলোমেলো। বলতে চেয়েছে: কোন algorithm **আগের ধাপের ফল** ব্যবহার করে হিসাব করে?

   **Dynamic programming (DP)** বড় সমস্যাকে ছোট ধাপে ভাগ করে। প্রতিটি ধাপের উত্তর টেবিলে লেখে। নতুন ধাপ শুরু থেকে কষে না, টেবিল থেকে আগের উত্তর তুলে নেয়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি সিঁড়ি ভাবুন। একবারে 1 ধাপ বা 2 ধাপ ওঠা যায়। 5 নম্বর ধাপে কত উপায়ে ওঠা যায়?

   5 নম্বরে আসা যায় শুধু 4 থেকে (এক লাফ) বা 3 থেকে (দুই লাফ)। তাই উপায়(5) = উপায়(4) + উপায়(3)। একই নিয়মে:

   | ধাপ | হিসাব | উপায় |
   |---|---|---|
   | 1 | শুধু 1 | 1 |
   | 2 | 1+1 অথবা 2 | 2 |
   | 3 | 2 + 1 | 3 |
   | 4 | 3 + 2 | 5 |
   | 5 | 5 + 3 | 8 |

   3 নম্বর থেকে প্রতিটি সারি উপরের দুই সারির উত্তর যোগ করে পাওয়া। "Previous step" ব্যবহার বলতে ঠিক এটাই বোঝায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Brute force সব সম্ভাবনা একে একে পরীক্ষা করে। আগের ফল জমিয়ে কাজে লাগায় না।
   - (B) Divide and conquer সমস্যাকে আলাদা ভাগে ভাঙে, প্রতিটি আলাদা সমাধান করে জোড়া দেয়। এক ভাগের ফল অন্য ভাগের হিসাবে লাগে না।
   - (D) (A) আর (B) ভুল, তাই "All the above" হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | কৌশল | এক কথায় | উদাহরণ |
   |---|---|---|
   | Brute force | সব চেষ্টা করো | linear search |
   | Divide and conquer | ভাগ করো, জোড়া দাও | merge sort, quick sort |
   | Greedy | এখনকার সেরাটি নাও | Dijkstra, Prim, Huffman |
   | Dynamic programming | আগের ফল জমাও, আবার ব্যবহার করো | Fibonacci, knapsack, LCS |
   | Backtracking | ভুল হলে ফিরে এসো | N-Queens, Sudoku |

   </blockquote>
   </details>

11. **Dynamic programming approach is used to solve-** *[DESCO Assistant Engineer (CSE) 2016 CMPCT 256 (ET: N/A)]*  
   a. Dijkstra Algorithm  
   b. Kruskal's Algorithm  
   c. Prim's Algorithm  
   d. None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) None of these।** Dijkstra, Kruskal আর Prim তিনটিই greedy algorithm, একটিও dynamic programming নয়।

   **আগে বেসিকটা বুঝি**

   - **Greedy:** প্রতি ধাপে তখনকার সবচেয়ে ভালো জিনিসটি নেয়, আর পরে সেটি বদলায় না।
   - **Dynamic programming (DP):** ছোট সমস্যার উত্তর টেবিলে জমায়, তারপর সেগুলো মিলিয়ে বড় উত্তর বানায়।

   আর দুটি শব্দ লাগবে। **Shortest path** মানে দুই জায়গার সবচেয়ে ছোট পথ। **Minimum spanning tree (MST)** মানে সব vertex-কে (বিন্দুকে) সবচেয়ে কম মোট খরচে জোড়া দেওয়া, কোনো চক্র না রেখে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি algorithm প্রতি ধাপে কী করে, সেটি দেখলেই কৌশল ধরা পড়ে:

   | Algorithm | কাজ | প্রতি ধাপে কী নেয় |
   |---|---|---|
   | Dijkstra | shortest path | সবচেয়ে **কাছের** না দেখা vertex |
   | Kruskal | MST | সবচেয়ে **কম** খরচের edge, যাতে চক্র না হয় |
   | Prim | MST | এখনকার tree থেকে বের হওয়া সবচেয়ে **কম** খরচের edge |

   - ধাপ ১: তিনটিতেই "সবচেয়ে কাছের" বা "সবচেয়ে কম" জিনিসটি তখনই নেওয়া হচ্ছে।
   - ধাপ ২: নেওয়ার পর কেউ সিদ্ধান্ত বদলায় না। এটি greedy-র চিহ্ন।
   - ধাপ ৩: তাহলে DP একটিও নয়, উত্তর **None of these**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Dijkstra greedy। এ কারণেই negative edge থাকলে এটি ভুল উত্তর দিতে পারে।
   - (b) Kruskal greedy। আগে সব edge খরচ অনুযায়ী সাজায়, তারপর একটি একটি করে নেয়।
   - (c) Prim greedy। একটি vertex থেকে শুরু করে tree বড় করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Shortest path-এর মধ্যে DP হলো **Bellman–Ford** (এক vertex থেকে) আর **Floyd–Warshall** (সব জোড়া)।
   - Greedy তালিকা: Dijkstra, Prim, Kruskal, Huffman coding, fractional knapsack, activity selection।
   - DP তালিকা: Fibonacci, 0/1 knapsack, LCS, matrix chain multiplication, Bellman–Ford, Floyd–Warshall।

   </blockquote>
   </details>

12. **In Huffman coding, the algorithm repeatedly picks two nodes and merges those. These two nodes are:** *[49th Special BCS (Computer Science) NPU PreliAna 832]*  
   (a) with the highest frequency  
   (b) with the lowest frequency  
   (c) one highest and one lowest frequency  
   (d) picked arbitrarily

   answer: b — with the lowest frequency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) with the lowest frequency।** যারা সবচেয়ে কম আসে তাদের আগে জোড়া দিলে তারা tree-র নিচে চলে যায় এবং লম্বা code পায়, আর সেটাই আমরা চাই।

   **আগে বেসিকটা বুঝি**

   - **Huffman coding** data ছোট করার পদ্ধতি। বেশি আসা অক্ষর পায় ছোট code, কম আসা অক্ষর পায় লম্বা code।
   - **Frequency** মানে অক্ষরটি কতবার এসেছে।
   - এর জন্য একটি **tree** বানানো হয়। প্রতিটি ঘর বা বিন্দু একটি **node**। উপর থেকে অক্ষর পর্যন্ত নামতে যত ধাপ, code তত bit লম্বা।

   **এবার প্রশ্নটা সমাধান করি**

   ছয়টি অক্ষর: a:5, b:9, c:12, d:13, e:16, f:45। প্রতিবার সবচেয়ে ছোট দুটি নিয়ে যোগ করি:

   | ধাপ | সবচেয়ে ছোট দুটি | নতুন node | এখন যা আছে |
   |---|---|---|---|
   | ১ | 5, 9 | 14 | 12, 13, 14, 16, 45 |
   | ২ | 12, 13 | 25 | 14, 16, 25, 45 |
   | ৩ | 14, 16 | 30 | 25, 30, 45 |
   | ৪ | 25, 30 | 55 | 45, 55 |
   | ৫ | 45, 55 | 100 | 100 (শেষ) |

   ![Huffman tree: a:5 ও b:9 সবচেয়ে নিচে, f:45 সবচেয়ে উপরে](images/algorithm-huffman-tree-six-letters-0086.svg)
   *সবচেয়ে কম আসা a আর b সবচেয়ে নিচে, code 4 bit। সবচেয়ে বেশি আসা f-এর code মাত্র 1 bit।*

   যারা আগে জোড়া লাগে, তারা পরের প্রতিটি জোড়ায় আরও এক ধাপ নিচে নামে। তাই আগে জোড়া দিতে হয় **সবচেয়ে কম** frequency-র দুটিকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) বেশি আসা অক্ষর আগে জুড়লে তারা নিচে নেমে লম্বা code পেত। তাতে file বড় হতো।
   - (c) একটি বেশি ও একটি কম নিলে বেশি আসাটিও নিচে নেমে যেত।
   - (d) ইচ্ছামতো নিলে সবচেয়ে ছোট মোট দৈর্ঘ্য নিশ্চিত হয় না। (দুটির frequency সমান হলে যেকোনোটি নেওয়া যায়।)

   **পরীক্ষার জন্য মনে রাখুন**

   - n টি অক্ষরে জোড়া দিতে হয় n − 1 বার। এখানে 6 অক্ষরে 5 বার।
   - সবচেয়ে ছোট দুটি দ্রুত পেতে **min-heap** (priority queue) লাগে। মোট সময় O(n log n)।
   - কৌশল **greedy**, ফল **prefix code**, compression **lossless**।

   </blockquote>
   </details>

13. **Which of the following is not a characteristic of problems suited for Dynamic Programming (SP means sub problems)?** *[49th Special BCS (Computer Science) NPU PreliAna 843]*  
   (a) Overlapping SP  
   (b) Optimal substructure  
   (c) Independent SP  
   (d) Repeated computation of SP

   answer: c — Independent SP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Independent SP।** ছোট সমস্যাগুলো একে অন্যের থেকে আলাদা হলে জমানো উত্তর আর কাজে লাগে না, তাই dynamic programming-এর লাভ থাকে না।

   **আগে বেসিকটা বুঝি**

   - **SP** = **subproblem**, মানে বড় সমস্যা ভেঙে পাওয়া ছোট সমস্যা।
   - **Dynamic programming (DP)** প্রতিটি SP-র উত্তর লিখে রাখে, পরে আবার লাগলে সেখান থেকে নেয়।
   - **Overlapping SP** মানে একই SP বারবার আসে।
   - **Optimal substructure** মানে বড় সমস্যার সেরা উত্তর ছোটগুলোর সেরা উত্তর দিয়ে গড়া যায়।
   - **Independent SP** মানে প্রতিটি SP আলাদা, একটির মধ্যে অন্যটি আসে না।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে "**not** a characteristic", অর্থাৎ কোনটি DP-র বৈশিষ্ট্য **নয়**। দুটি উদাহরণ তুলনা করি:

   | | Fibonacci F(5) | Merge sort |
   |---|---|---|
   | ছোট সমস্যা | F(4), F(3) ... | বাম অর্ধেক, ডান অর্ধেক |
   | একই SP আবার আসে? | হ্যাঁ, F(3) দুবার লাগে | না, দুই অর্ধেকে আলাদা data |
   | উত্তর জমিয়ে লাভ? | আছে | নেই |
   | মানানসই কৌশল | Dynamic programming | Divide and conquer |

   Merge sort-এর SP গুলো independent, আর সেখানে DP লাগে না। তাই **independent SP** DP-র নয়, divide and conquer-এর বৈশিষ্ট্য।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Overlapping SP হলো DP-র প্রথম মূল শর্ত।
   - (b) Optimal substructure হলো দ্বিতীয় মূল শর্ত।
   - (d) Repeated computation মানে একই হিসাব বারবার হওয়া। এটি overlapping SP-রই ফল, আর এই অপচয় বাঁচাতেই DP।

   **পরীক্ষার জন্য মনে রাখুন**

   - DP = overlapping subproblems + optimal substructure।
   - Greedy = greedy choice property + optimal substructure।
   - Divide and conquer = independent subproblems।
   - "not" শব্দটি প্রশ্নে থাকলে আগে গোল দাগ দিন। তা না হলে (a) দেখেই ভুল হয়ে যায়।

   </blockquote>
   </details>

14. **Greedy methods guarantee an optimal solution when:** *[49th Special BCS (Computer Science) NPU PreliAna 846]*  
   (a) Overlapping sub problems exist  
   (b) problems have optimal substructure and greedy choice property  
   (c) divide and conquer can be applied

   answer: b — problems have optimal substructure and greedy choice property  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) problems have optimal substructure and greedy choice property।** এই দুটি গুণ থাকলেই বারবার "এখনকার সেরাটি" নিয়েও শেষে সত্যিকারের সেরা উত্তরে পৌঁছানো যায়।

   **আগে বেসিকটা বুঝি**

   **Greedy method** প্রতি ধাপে তখন যেটি সবচেয়ে ভালো মনে হয় সেটি নেয়, আর পেছনে ফেরে না। এটি দ্রুত, কিন্তু সব সমস্যায় সেরা উত্তর দেয় না। দেয় শুধু দুটি গুণ থাকলে:

   - **Greedy choice property:** এখনকার সেরাটি নিলেও ক্ষতি নেই, কারণ অন্তত একটি সেরা সমাধানে সেটি থাকে।
   - **Optimal substructure:** একটি নেওয়ার পর বাকি অংশ একই রকম ছোট সমস্যা, আর তার সেরা উত্তর জুড়লে পুরোটার সেরা উত্তর হয়।

   **এবার প্রশ্নটা সমাধান করি**

   একই "10 kg ব্যাগ" দিয়ে দুই অবস্থা দেখি। জিনিস: A (6 kg, 60 টাকা), B (5 kg, 45 টাকা), C (5 kg, 45 টাকা)। প্রতি kg দাম A-তে 10, B ও C-তে 9।

   - ধাপ ১ (কেটে নেওয়া যায়, **fractional** knapsack): আগে A পুরোটা, তারপর B থেকে 4 kg। দাম 60 + 36 = 96। এর বেশি সম্ভব নয়। Greedy সফল।
   - ধাপ ২ (কাটা যায় না, **0/1** knapsack): Greedy নেয় A, বাকি 4 kg-তে কিছুই ঢোকে না। দাম 60। অথচ B + C নিলে 90! Greedy ব্যর্থ।
   - ধাপ ৩: দ্বিতীয় ক্ষেত্রে "দামি জিনিস আগে নিলে ক্ষতি নেই" কথাটি আর খাটেনি। মানে **greedy choice property** নেই।

   তাই নিশ্চয়তার জন্য দুটি গুণই চাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Overlapping sub problems (একই ছোট সমস্যা বারবার আসা) হলো **dynamic programming** ব্যবহারের লক্ষণ, greedy-র নিশ্চয়তা নয়।
   - (c) Divide and conquer আলাদা কৌশল: ভাগ করো, আলাদা সমাধান করো, জোড়া দাও। এটি চললেই greedy ঠিক হবে, এমন নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Greedy সেরা উত্তর দেয়: fractional knapsack, activity selection, Huffman coding, Prim, Kruskal, Dijkstra (negative edge না থাকলে)।
   - Greedy ব্যর্থ হতে পারে: 0/1 knapsack, {1, 3, 4} coin দিয়ে 6 বানানো।
   - Optimal substructure greedy ও DP **দুটিতেই** লাগে। পার্থক্য দ্বিতীয় শর্তে।

   </blockquote>
   </details>

## Complexity & Analysis (10)

1. **Which sorting algorithm has an average time complexity of O(nlog n)?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 776]*  
   (a) Bubble sort  
   (b) Selection sort  
   (c) Merge sort  
   (d) Linear search

   answer: c — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Merge sort।** Merge sort array-কে বারবার অর্ধেক করে, তারপর সাজিয়ে জোড়া দেয়, আর এতে কাজ লাগে O(n log n)।

   **আগে বেসিকটা বুঝি**

   - **Sorting** মানে মানগুলো সাজানো, যেমন ছোট থেকে বড়।
   - **n** হলো মোট element। **log n** মানে n-কে কতবার অর্ধেক করলে 1 হয়। যেমন 8 → 4 → 2 → 1, তাই log₂8 = 3।
   - **O(n log n)** মানে মোট কাজ মোটামুটি n × log n।
   - **Average** মানে সাধারণ, গড়পড়তা data-তে।

   **এবার প্রশ্নটা সমাধান করি**

   8টি element-এ merge sort-এর জোড়া দেওয়ার অংশ দেখি:

   | Level | কী জোড়া লাগে | এই level-এ কাজ |
   |---|---|---|
   | ১ | 1টি + 1টি = 2টির দল (চার জোড়া) | 8 |
   | ২ | 2টি + 2টি = 4টির দল (দুই জোড়া) | 8 |
   | ৩ | 4টি + 4টি = 8টি | 8 |

   - ধাপ ১: প্রতি level-এ সব 8টি element একবার করে নাড়াচাড়া হয়।
   - ধাপ ২: Level আছে 3টি, কারণ log₂8 = 3।
   - ধাপ ৩: মোট কাজ 8 × 3 = 24। তাই n টিতে n × log n, অর্থাৎ **O(n log n)**।

   ভাগ সব সময় ঠিক মাঝখানে হয়, data যেমনই হোক। তাই best, average, worst তিনটিই O(n log n)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Bubble sort পাশাপাশি দুটি মিলিয়ে অদলবদল করে, বারবার পুরো array ঘোরে। গড়ে O(n²)।
   - (b) Selection sort প্রতিবার বাকি অংশ থেকে সবচেয়ে ছোটটি খোঁজে। সব অবস্থায় O(n²)।
   - (d) Linear search sorting-ই নয়, এটি খোঁজার algorithm, O(n)।

   **পরীক্ষার জন্য মনে রাখুন**

   | Sort | Best | Average | Worst |
   |---|---|---|---|
   | Bubble (আগেভাগে থামার ব্যবস্থাসহ), Insertion | O(n) | O(n²) | O(n²) |
   | Selection | O(n²) | O(n²) | O(n²) |
   | Merge, Heap | O(n log n) | O(n log n) | O(n log n) |
   | Quick | O(n log n) | O(n log n) | O(n²) |

   - Merge sort **stable** (সমান মানের আগের ক্রম ঠিক রাখে), তবে O(n) বাড়তি memory লাগে।

   </blockquote>
   </details>

2. **What is the time complexity of binary search?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
    ক) O(n)  
    খ) O(n^2)  
    গ) O(\log n)  
    ঘ) O(1)

   answer: গ — O(\log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) O(log n)।** প্রতি ধাপে অর্ধেক element বাদ যায়, তাই n অনেক বড় হলেও ধাপ লাগে হাতেগোনা।

   **আগে বেসিকটা বুঝি**

   - **Time complexity** বলে, data বাড়লে সময় কী হারে বাড়ে।
   - **Binary search** সাজানো array-তে মাঝের মান দেখে। মিলে গেলে শেষ। Target ছোট হলে বাম অর্ধেক, বড় হলে ডান অর্ধেক।
   - অপশনের `O(\log n)` আসলে O(log n)। `\log` গণিত লেখার code, ছাপায় থেকে গেছে।

   **এবার প্রশ্নটা সমাধান করি**

   1,024টি element-এ প্রতি তুলনার পর সর্বোচ্চ কত বাকি থাকে, মোটামুটি হিসাবে:

   1024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1

   - ধাপ ১: তীর গুনুন, 10টি। মানে 10 বার অর্ধেক করতেই 1-এ নামল।
   - ধাপ ২: 2¹⁰ = 1024, তাই log₂1024 = 10। দুটি সংখ্যা একই।
   - ধাপ ৩: Data 1,024 গুণ বেড়ে 10 লাখের ঘরে গেলেও অর্ধেক করা লাগে মাত্র 20 বার। এই ধীর বৃদ্ধিই **O(log n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) O(n) হলো linear search। সেখানে 1,024টির জন্য সর্বোচ্চ 1,024 তুলনা লাগে।
   - (খ) O(n^2) মানে O(n²), bubble sort-এর মতো সাধারণ sorting-এর সময়।
   - (ঘ) O(1) শুধু best case, যখন মাঝের প্রথম মানটিই target। সাধারণভাবে complexity বললে worst case ধরা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Binary search | Linear search |
   |---|---|---|
   | Best | O(1) | O(1) |
   | Average | O(log n) | O(n) |
   | Worst | O(log n) | O(n) |
   | Sorted লাগে? | হ্যাঁ | না |

   - Recurrence: T(n) = T(n/2) + 1। "একবার দেখি, তারপর অর্ধেকে একই কাজ।"
   - বাড়তি memory: loop দিয়ে O(1), recursion দিয়ে O(log n)।

   </blockquote>
   </details>

3. **_____ method is often used to prove lower bounds in sorting.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) Recursion tree  
   (b) Master theorem  
   (c) Decision tree  
   (d) Dynamic programming

   answer: c — Decision tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Decision tree।** Sorting-এর প্রতিটি তুলনাকে tree-র একটি প্রশ্ন হিসেবে আঁকলে বোঝা যায়, এর চেয়ে কম তুলনায় সাজানো কেন অসম্ভব।

   **আগে বেসিকটা বুঝি**

   - **Lower bound** মানে ন্যূনতম সীমা: যত চালাক algorithm-ই হোক, এর কম কাজে পারবে না।
   - **Comparison sort** মানে যে sorting শুধু "a কি b-এর চেয়ে ছোট?" এমন প্রশ্ন করে সাজায়, যেমন merge sort, quick sort।
   - **Decision tree** হলো হ্যাঁ/না প্রশ্নের tree। উপর থেকে শুরু, উত্তর অনুযায়ী বামে বা ডানে নামা। একদম শেষের ঘরকে **leaf** বলে, সেখানে থাকে চূড়ান্ত ফল।

   ![a, b, c সাজানোর decision tree: উপরে a < b প্রশ্ন, নিচে 6টি সবুজ leaf-এ 6 রকম ক্রম](images/algorithm-decision-tree-three-items-0091.svg)
   *নীল ঘর = একটি তুলনা, সবুজ ঘর = একটি সাজানো ফল।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 3টি মান সাজানোর ক্রম হতে পারে 3! = 3 × 2 × 1 = 6 রকম। তাই leaf লাগবে অন্তত 6টি।
   - ধাপ ২: প্রতি প্রশ্নে মাত্র দুটি পথ। 2 প্রশ্নে সর্বোচ্চ 2² = 4টি leaf, 3 প্রশ্নে 2³ = 8টি। 6টির জন্য 2 প্রশ্ন যথেষ্ট নয়, **অন্তত 3টি** চাই।
   - ধাপ ৩: n টি মানে leaf লাগে n! টি। Tree-র উচ্চতা h হলে 2ʰ ≥ n!, অর্থাৎ h ≥ log₂(n!)।
   - ধাপ ৪: log₂(n!) বাড়ে n log n হারে। তাই worst case-এ যেকোনো comparison sort-এর অন্তত **Ω(n log n)** তুলনা লাগে। Ω চিহ্নটি "অন্তত" বোঝায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Recursion tree দিয়ে **একটি** recursive algorithm-এর সময় হিসাব করা হয়। সব sorting-এর সীমা প্রমাণ হয় না।
   - (b) Master theorem হলো T(n) = aT(n/b) + f(n) ধরনের সূত্র দ্রুত সমাধানের নিয়ম।
   - (d) Dynamic programming algorithm বানানোর কৌশল, প্রমাণের পদ্ধতি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Comparison sort-এর lower bound: Ω(n log n)। Merge sort আর heap sort এই সীমা ছোঁয়।
   - Counting sort O(n + k) আর radix sort O(d(n + k)) এই সীমার বাইরে, কারণ এরা দুটি মানের তুলনা করে সাজায় না।
   - n টি মানের decision tree-তে leaf অন্তত n! টি।

   </blockquote>
   </details>

4. **Which of the following runs the fastest?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 857]*  
   (a) O(log(n))  
   (b) O(n)  
   (c) O(n \\* log(n))  
   (d) O()

   answer: a — O(log(n))  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) O(log(n))।** পড়া যায় এমন অপশনগুলোর মধ্যে log n সবচেয়ে ধীরে বাড়ে, তাই এই algorithm-ই সবচেয়ে কম ধাপে শেষ হয়।

   **আগে বেসিকটা বুঝি**

   - **Big-O**, যেমন O(n), বলে data (n) বাড়লে কাজের ধাপ কী হারে বাড়ে।
   - এখানে একটি উল্টো কথা মাথায় রাখুন: ধাপ যত **ধীরে বাড়ে**, algorithm তত **দ্রুত**।
   - **log(n)** মানে n-কে কতবার অর্ধেক করলে 1 হয়।

   **এবার প্রশ্নটা সমাধান করি**

   n = 1,024 বসিয়ে দেখি:

   | অপশন | হিসাব | মোটামুটি ধাপ |
   |---|---|---|
   | O(log(n)) | log₂1024 | 10 |
   | O(n) | 1024 | 1,024 |
   | O(n * log(n)) | 1024 × 10 | 10,240 |

   - ধাপ ১: সবচেয়ে কম ধাপ 10, তাই O(log(n)) সবচেয়ে দ্রুত।
   - ধাপ ২: অপশন (d) ছাপা হয়েছে `O()`, ভেতরে কিছু নেই। এটি অসম্পূর্ণ, তাই বাদ।

   সাবধান: আসল প্রশ্নপত্রে (d) যদি **O(1)** হয়ে থাকে, তবে সেটিই সবচেয়ে দ্রুত হতো। কারণ O(1)-এ n যতই বাড়ুক, সময় একই থাকে। ছাপা অবস্থায় (a)-ই ঠিক।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) O(n)-এ data দ্বিগুণ হলে কাজও দ্বিগুণ। যেমন linear search।
   - (c) O(n * log(n)) এমনকি O(n)-এর চেয়েও বেশি। যেমন merge sort।
   - (d) O()-এর ভেতরে কোনো রাশি নেই, তাই এর মানে করা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   দ্রুত থেকে ধীর, এই ক্রমটি মুখস্থ রাখুন:

   $$O(1) < O(\log n) < O(\sqrt{n}) < O(n) < O(n \log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$

   - O(1): array-তে index ধরে পড়া। O(log n): binary search।
   - O(n): linear search। O(n log n): merge sort, heap sort।
   - O(n²): bubble sort। O(2ⁿ): সরল recursion-এ Fibonacci।

   </blockquote>
   </details>

5. **The time taken by NP-class sorting algorithm is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 25 (ET: BIBM)]*  
   (a) O (1)  
   (b) O (log n)  
   (c) O(n²)  
   (d) O(n)

   answer: c — O(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) O(n²)।** প্রশ্নের ভাষা ত্রুটিপূর্ণ, তবে bubble sort-এর মতো সাধারণ sorting-এর সময় O(n²), আর অপশনের মধ্যে সেটিই মানানসই।

   **আগে বেসিকটা বুঝি**

   - **Polynomial time** মানে সময় n, n², n³ এমন কোনো ঘাতের মধ্যে থাকে। এগুলোকে "সামলানো যায়" ধরা হয়।
   - **P class:** যে সমস্যা polynomial time-এ **সমাধান** করা যায়।
   - **NP class:** যে সমস্যার উত্তর হাতে পেলে তা ঠিক কি না, polynomial time-এ **যাচাই** করা যায়।
   - যা দ্রুত সমাধান করা যায়, তা দ্রুত যাচাইও করা যায়। তাই P-এর সব সমস্যা NP-এর ভেতরেও পড়ে।

   NP মানে "Not Polynomial" নয়, এটি একটি প্রচলিত ভুল। পুরো নাম **Nondeterministic Polynomial**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Merge sort O(n log n), bubble sort O(n²)। দুটিই polynomial-এর মধ্যে, তাই sorting আসলে **P**-এর সমস্যা।
   - ধাপ ২: "NP-class sorting algorithm" নামে আলাদা কোনো দল নেই। প্রশ্নকর্তা সম্ভবত সাধারণ sorting-এর polynomial সময় বোঝাতে চেয়েছেন।
   - ধাপ ৩: Bubble, selection ও insertion sort-এ মোটামুটি loop-এর ভেতরে loop থাকে, দুটিই প্রায় n বার। তাই n × n = n²।

   এ কারণে দেওয়া উত্তর **O(n²)**। তবে মনে রাখবেন, এটি অনুমাননির্ভর; প্রশ্নটি তত্ত্বগতভাবে ঠিকভাবে লেখা নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(1) অসম্ভব। সাজাতে হলে অন্তত প্রতিটি মান একবার দেখতে হয়।
   - (b) O(log n) n-এর চেয়েও কম। এত কম সময়ে সব মান পড়াই যায় না।
   - (d) O(n) পারে শুধু বিশেষ কিছু sort, যেমন ছোট পরিসরের সংখ্যায় counting sort, অথবা আগে থেকে সাজানো data-য় insertion sort।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | মানে | উদাহরণ |
   |---|---|---|
   | P | দ্রুত সমাধান হয় | sorting, searching, MST |
   | NP | উত্তর দ্রুত যাচাই হয় | Sudoku, subset sum |
   | NP-Complete | NP-এর সবচেয়ে কঠিন দল | SAT, 3-SAT, vertex cover |

   - P ⊆ NP নিশ্চিত। P = NP কি না, আজও অজানা।
   - তুলনা করে সাজানো algorithm worst case-এ O(n log n)-এর চেয়ে ভালো হতে পারে না।

   </blockquote>
   </details>

6. **The Θ notation in asymptotic evaluation represents—** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)]*  
   a) Best case  
   b) Base case  
   c) Average case  
   d) Worst case

   answer: c — Average case  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Average case।** পরীক্ষার প্রচলিত মিল হলো: O worst case, Ω best case, আর Θ average case।

   **আগে বেসিকটা বুঝি**

   **Asymptotic notation** দিয়ে বলা হয়, n (input-এর size) অনেক বড় হলে algorithm-এর সময় কী হারে বাড়ে। তিনটি চিহ্নের তিন রকম কাজ:

   - **O** (Big-O): উপরের সীমা। "সময় এর চেয়ে বেশি হারে বাড়বে না।"
   - **Ω** (Omega): নিচের সীমা। "সময় অন্তত এই হারে বাড়বে।"
   - **Θ** (Theta): দুই দিকের সীমা একসঙ্গে। "সময় ঠিক এই হারেই বাড়বে।" একে বলে **tight bound**।

   ![f(n) রেখাটি কিছুদূর পর থেকে উপরের c2·g(n) আর নিচের c1·g(n)-এর মাঝখানে থাকে](images/algorithm-theta-between-two-curves-0094.svg)
   *ডান দিকে দেখুন: নীল f(n) লাল আর সবুজ রেখার মাঝে আটকে আছে। এটাই Θ(g(n))।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: O উপরের সীমা, তাই "সবচেয়ে খারাপ হলে কত" অর্থাৎ worst case-এর সঙ্গে মেলানো হয়।
   - ধাপ ২: Ω নিচের সীমা, তাই best case-এর সঙ্গে।
   - ধাপ ৩: Θ এই দুইয়ের মাঝখানে, তাই অনেক বই ও GeeksforGeeks একে **average case**-এর সঙ্গে মেলায়। প্রশ্নের উত্তরও তা-ই।

   কড়া সংজ্ঞায় কিন্তু Θ কোনো case বোঝায় না, বোঝায় সীমাটি দুই দিক থেকেই আঁটসাঁট। যেমন insertion sort-এর worst case-কেও Θ(n²) লেখা একদম ঠিক। MCQ-তে উপরের প্রচলিত মিলটিই ধরুন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Best case মেলানো হয় Ω-এর সঙ্গে।
   - (b) Base case হলো recursion থামার শর্ত, যেমন `if (n == 0) return 1;`। Asymptotic notation-এর বিষয় নয়।
   - (d) Worst case মেলানো হয় Big-O-এর সঙ্গে।

   **পরীক্ষার জন্য মনে রাখুন**

   | চিহ্ন | সীমা | প্রচলিত মিল | তুলনা |
   |---|---|---|---|
   | O | উপরের (upper) | worst | ≤ |
   | Ω | নিচের (lower) | best | ≥ |
   | Θ | দুই দিকের (tight) | average | = |

   - একই g(n) দিয়ে O আর Ω দুটিই সত্যি হলে Θ-ও সত্যি।
   - সংজ্ঞা: বড় n-এর জন্য c₁·g(n) ≤ f(n) ≤ c₂·g(n)।

   </blockquote>
   </details>

7. **What is time complexity of Huffman coding?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 207 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1016], [NPU PreliAna clouditorg exam]*  
   A) O(n)  
   B) O(n log n)  
   C) O(n (log n)²)  
   D) O(n²)

   answer: B — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) O(n log n)।** প্রায় n বার জোড়া দিতে হয়, আর প্রতিবার সবচেয়ে ছোট দুটি খুঁজে নিতে লাগে log n।

   **আগে বেসিকটা বুঝি**

   - **Huffman coding** data ছোট করে: বেশি আসা অক্ষরকে ছোট code, কম আসা অক্ষরকে লম্বা code দেয়।
   - এখানে **n** মানে আলাদা অক্ষর কত রকম, লেখাটি কত বড় তা নয়।
   - **Min-heap** এমন একটি tree, যার মাথায় সব সময় সবচেয়ে ছোট মান থাকে। সেখান থেকে একটি বের করতে বা নতুন একটি ঢোকাতে O(log n) সময় লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   Huffman বারবার একই কাজ করে: সবচেয়ে কম frequency-র (কতবার এসেছে) দুটি নাও, যোগ করো, যোগফল ফেরত রাখো। 6টি অক্ষর 5, 9, 12, 13, 16, 45 হলে:

   5+9=14, 12+13=25, 14+16=30, 25+30=55, 45+55=100

   - ধাপ ১: 6টি অক্ষরে জোড়া লাগল 5 বার। তাই n টিতে **n − 1** বার।
   - ধাপ ২: প্রতিবার heap-এ কাজ তিনটি: দুবার সবচেয়ে ছোটটি বের করা, একবার যোগফল ঢোকানো। প্রতিটি O(log n)।
   - ধাপ ৩: মোট = (n − 1) × 3 × log n। Big-O-তে 3 আর −1 বাদ যায়, থাকে **O(n log n)**।
   - ধাপ ৪: শুরুতে heap বানাতে O(n) লাগে, যা এর চেয়ে ছোট। তাই উত্তর বদলায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(n) সম্ভব শুধু তখন, যখন frequency গুলো **আগে থেকেই সাজানো**। তখন দুটি queue দিয়ে করা যায়। সাধারণ প্রশ্নে সেটি ধরা হয় না।
   - (C) O(n (log n)²) বেশি। প্রতিবার heap-এ কাজ মাত্র তিনটি, log n টি নয়।
   - (D) O(n²) হতো heap না নিয়ে প্রতিবার পুরো list ঘেঁটে সবচেয়ে ছোট দুটি খুঁজলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Huffman coding-এর complexity" মানে min-heap ধরে O(n log n)।
   - n টি অক্ষর হলে tree-তে leaf n টি, ভেতরের node n − 1 টি, মোট 2n − 1 টি।
   - কৌশল: **greedy**। ফল: **prefix code**, মানে কোনো code অন্য code-এর শুরু নয়।
   - আবিষ্কারক David A. Huffman, 1952 সালে প্রকাশিত।

   </blockquote>
   </details>

8. **Two main measures for the efficiency of an algorithm are?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 235 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1035]*  
   A) Processor and memory  
   B) complexity and capacity  
   C) Time and space  
   D) Data and space

   answer: C — Time and space  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Time and space।** একটি algorithm কত দ্রুত চলে আর কত memory নেয়, এই দুই দিয়েই তার দক্ষতা মাপা হয়।

   **আগে বেসিকটা বুঝি**

   রান্নার কথা ভাবুন। দুটি রেসিপির তুলনা করলে দুটি প্রশ্ন আসে: কত সময় লাগবে, আর রান্নাঘরে কত জায়গা লাগবে। Algorithm-এর বেলাতেও তা-ই:

   - **Time complexity:** n (input-এর size) বাড়লে কাজের ধাপ কী হারে বাড়ে। সেকেন্ডে মাপা হয় না, কারণ একই program দ্রুত computer-এ কম সময় নেয়। তাই ধাপ গোনা হয়।
   - **Space complexity:** n বাড়লে memory কী হারে বেশি লাগে।

   **মনে রাখার সহজ উপায়**

   একই কাজ দুই উপায়ে করে দেখি। এলোমেলো একটি array-তে কোনো সংখ্যা দুবার আছে কি না বের করতে হবে:

   | উপায় | সময় | বাড়তি memory |
   |---|---|---|
   | প্রতিটিকে বাকি সবার সঙ্গে মেলানো | O(n²) | O(1) |
   | যা দেখলাম hash table-এ লিখে রাখা | গড়ে O(n) | O(n) |

   দ্বিতীয়টি দ্রুত, কিন্তু জায়গা বেশি নেয়। একটিতে লাভ করতে গিয়ে অন্যটিতে খরচ করা, এর নাম **time–space trade-off**। দুটি মাপ একসঙ্গে দেখতে হয় বলেই উত্তর **time and space**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Processor আর memory হলো hardware, algorithm-এর মাপ নয়।
   - (B) Complexity হলো মাপার সাধারণ নাম (time ও space দুটিরই complexity হয়)। Capacity মানে ধারণক্ষমতা, এটি algorithm-এর মাপ নয়।
   - (D) Data হলো input। Space ঠিক আছে, কিন্তু time বাদ পড়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Auxiliary space** মানে input ছাড়া বাড়তি যতটা memory লাগে।
   - **In-place** algorithm-এ বাড়তি memory খুব কম লাগে, যেমন bubble sort-এ O(1)।
   - Merge sort: সময় O(n log n), বাড়তি memory O(n)।
   - Binary search (loop দিয়ে): সময় O(log n), বাড়তি memory O(1)।

   </blockquote>
   </details>

9. **What will be the time complexity of the following algorithm?** *[49th Special BCS (Computer Science) NPU PreliAna 829]*  
   ```c
   sum = 0;
   for(i = 1; i <= n; i = i*2) for(j = 1; j <= n; j + + ) sum + = i*j;
   ```

   (a) O(n)  
   (b) O(log n)  
   (c) O(n²)  
   (d) O(n log n)

   answer: d — O(n log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) O(n log n)।** বাইরের loop চলে প্রায় log n বার, আর প্রতিবার ভেতরের loop চলে পুরো n বার।

   **আগে বেসিকটা বুঝি**

   Code-টি পরিষ্কার করে লিখলে এমন (ছাপায় `j + +` আর `sum + =` হয়ে গেছে, হবে `j++` ও `sum +=`):

   ```c
   sum = 0;
   for (i = 1; i <= n; i = i * 2)      // বাইরের loop
       for (j = 1; j <= n; j++)        // ভেতরের loop
           sum += i * j;
   ```

   - **বাইরের loop:** `i = i * 2`, মানে i প্রতিবার **দ্বিগুণ** হয়: 1, 2, 4, 8 ...
   - **ভেতরের loop:** `j++`, মানে j প্রতিবার 1 করে বাড়ে: 1, 2, 3 ... n।
   - বাইরের loop **একবার** ঘুরলে ভেতরেরটি **পুরোটা** ঘুরে শেষ হয়।

   **এবার প্রশ্নটা সমাধান করি**

   n = 8 ধরে হাতে চালাই:

   | বাইরের ঘোরা | i | ভেতরের loop কয়বার |
   |---|---|---|
   | ১ | 1 | 8 |
   | ২ | 2 | 8 |
   | ৩ | 4 | 8 |
   | ৪ | 8 | 8 |
   | থামে | 16 | 16 > 8, আর ঢোকে না |

   - ধাপ ১: বাইরের loop ঘুরল 4 বার। log₂8 = 3, তার সঙ্গে i = 1-এর জন্য আরও 1। সাধারণভাবে প্রায় log₂n + 1 বার।
   - ধাপ ২: ভেতরের loop প্রতিবার n বার, i যা-ই হোক।
   - ধাপ ৩: মোট = 4 × 8 = 32, অর্থাৎ n × (log₂n + 1)।
   - ধাপ ৪: Big-O-তে ছোট অংশ বাদ দিলে থাকে **O(n log n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(n) ধরলে শুধু ভেতরের loop গোনা হয়, বাইরেরটি বাদ পড়ে।
   - (b) O(log n) ধরলে শুধু বাইরেরটি গোনা হয়।
   - (c) O(n²) হতো যদি বাইরের loop-এও `i++` থাকত। দুটি loop দেখেই n² লিখে ফেলা এখানে সবচেয়ে সাধারণ ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   | Loop | Complexity |
   |---|---|
   | `i++`, n পর্যন্ত | O(n) |
   | `i = i*2` বা `i = i/2` | O(log n) |
   | `i++`-এর ভেতরে `j++`, দুটিই n পর্যন্ত | O(n²) |
   | `i = i*2`-এর ভেতরে `j++`, n পর্যন্ত | O(n log n) |
   | `i = i*2`-এর ভেতরে `j++`, **i** পর্যন্ত | O(n), কারণ 1+2+4+...+n ≈ 2n |

   </blockquote>
   </details>

10. **A quadratic (O(n²)) algorithm processes 1,000 elements in 30 seconds. How many elements can it process in 2 minutes?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 2,000  
   B. 4,000  
   C. 16,000  
   D. 1,414

   answer: A — 2,000  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 2,000।** সময় 4 গুণ পেলেও quadratic algorithm-এ data মাত্র 2 গুণ বাড়ানো যায়।

   **আগে বেসিকটা বুঝি**

   - **Quadratic, O(n²)** মানে কাজ বাড়ে n-এর **বর্গ** হারে। n হলো element-এর সংখ্যা।
   - কেন বর্গ? এমন algorithm-এ সাধারণত প্রতিটি element-কে বাকি সবার সঙ্গে মেলানো হয়, যেমন bubble sort। তাই কাজ প্রায় n × n।

   Data বাড়লে কাজ কত গুণ হয়, দেখুন:

   | Data কত গুণ | কাজ (সময়) কত গুণ |
   |---|---|
   | 1 | 1 |
   | 2 | 2 × 2 = 4 |
   | 3 | 3 × 3 = 9 |
   | 4 | 4 × 4 = 16 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: দুই সময় একই এককে আনি। 2 minutes = 120 seconds।
   - ধাপ ২: সময় কত গুণ হলো? 120 ÷ 30 = **4 গুণ**।
   - ধাপ ৩: টেবিলে সময় 4 গুণের পাশে data **2 গুণ** (√4 = 2)।
   - ধাপ ৪: আগে ছিল 1,000, এখন 1,000 × 2 = **2,000**।

   মিলিয়ে দেখি: data 2 গুণ, তাই সময় 30 × 4 = 120 seconds = 2 minutes। ঠিক আছে।

   সূত্রে লিখলে:

   $$n_{new} = n_{old} \times \sqrt{\frac{t_{new}}{t_{old}}} = 1000 \times \sqrt{\frac{120}{30}} = 2000$$

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 4,000 আসে সময় 4 গুণ তাই data-ও 4 গুণ ধরলে। সেটি O(n)-এর হিসাব। O(n²)-এ 4,000-এর জন্য লাগত 30 × 16 = 480 seconds, অর্থাৎ 8 minutes।
   - (C) 16,000 আসে বর্গমূল না করে উল্টো বর্গ করলে: 4² = 16 গুণ।
   - (D) 1,414 = 1,000 × √2। সময় 2 গুণ (1 minute) হলে এটি ঠিক হতো। "2 minutes"-কে "2 গুণ" ভাবলে এই ভুল হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Complexity | সময় 4 গুণ হলে data | Data 2 গুণ হলে সময় |
   |---|---|---|
   | O(n) | 4 গুণ | 2 গুণ |
   | O(n²) | 2 গুণ | 4 গুণ |
   | O(n³) | প্রায় 1.59 গুণ | 8 গুণ |
   | O(2ⁿ) | মাত্র 2টি বেশি (n + 2) | আগের কাজের বর্গ |

   - আগে একক মেলান (minute না second), তারপর অনুপাত, তারপর বর্গমূল।

   </blockquote>
   </details>

## Algorithm Design Paradigms (8)

### Algorithm Design Paradigms (5)

1. **Which of the following belongs to the algorithm paradigm?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 26 (ET: BIBM)]*  
   (a) Minimum & Maximum problem  
   (b) Knapsack problem  
   (c) Selection problem  
   (d) Merge sort

   answer: d — Merge sort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Merge sort।** Merge sort একটি আসল algorithm, যা divide and conquer paradigm মেনে তৈরি; বাকি তিনটি হলো সমস্যার নাম।

   **আগে বেসিকটা বুঝি**

   - **Problem** (সমস্যা) বলে **কী** করতে হবে। যেমন "সবচেয়ে বড় সংখ্যাটি বের করো"।
   - **Algorithm** বলে **কীভাবে** করতে হবে, ধাপে ধাপে।
   - **Algorithm paradigm** হলো algorithm বানানোর সাধারণ কৌশল, যা দিয়ে অনেক algorithm তৈরি হয়। পরিচিত কয়েকটি: divide and conquer, greedy, dynamic programming, backtracking।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনকে জিজ্ঞাসা করি: এটি "কী করতে হবে", না "কীভাবে করতে হবে"?

   | অপশন | কী বোঝায় | ধরন |
   |---|---|---|
   | Minimum & Maximum problem | সবচেয়ে ছোট ও বড় মান বের করো | সমস্যা |
   | Knapsack problem | ব্যাগে সবচেয়ে বেশি দামের জিনিস ভরো | সমস্যা |
   | Selection problem | k-তম ছোট মানটি বের করো | সমস্যা |
   | Merge sort | ভাগ করো, সাজাও, জোড়া দাও | **algorithm** |

   Merge sort-এর তিন ধাপ হুবহু divide and conquer paradigm-এর তিন ধাপ:

   - **Divide:** array-কে দুই অর্ধেকে ভাগ করা।
   - **Conquer:** প্রতিটি অর্ধেক আলাদা সাজানো।
   - **Combine:** দুই সাজানো অর্ধেক জোড়া দিয়ে একটি সাজানো array বানানো।

   তাই paradigm-এর সঙ্গে সরাসরি মেলে (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) এটি সমস্যা। সমাধান loop দিয়েও হয়, divide and conquer দিয়েও হয়।
   - (b) এটিও সমস্যা। 0/1 হলে dynamic programming, fractional হলে greedy দিয়ে সমাধান হয়।
   - (c) এটিও সমস্যা। সমাধান করে quickselect-এর মতো algorithm।

   **পরীক্ষার জন্য মনে রাখুন**

   - অপশনের শেষে "problem" শব্দটি থাকলে সেটি সাধারণত সমস্যার নাম, algorithm নয়।
   - Divide and conquer: merge sort, quick sort, binary search, Strassen's matrix multiplication।
   - Greedy: Prim, Kruskal, Dijkstra, Huffman coding।
   - Merge sort-এর সূত্র T(n) = 2T(n/2) + O(n), সময় O(n log n)।

   </blockquote>
   </details>

2. **Quick sort algorithm is an example of –** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 54 (ET: N/A)]*  
   (ক) Greedy approach  
   (খ) Improved binary search  
   (গ) Dynamic programming  
   (ঘ) Divide and conquer

   answer: ঘ — Divide and conquer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) Divide and conquer।** Quick sort array-কে দুই ভাগ করে, তারপর প্রতিটি ভাগ আলাদা সাজায়।

   **আগে বেসিকটা বুঝি**

   **Divide and conquer** মানে "ভাগ করো, জয় করো"। বড় সমস্যাকে একই রকম ছোট ভাগে ভাঙা হয়, প্রতিটি ভাগ আলাদা সমাধান করা হয়, শেষে ফলগুলো জোড়া লাগে।

   **Quick sort**-এ দুটি শব্দ জানতে হবে:

   - **Pivot:** array থেকে বেছে নেওয়া একটি মান, যাকে মাপকাঠি ধরা হয়।
   - **Partition:** pivot-এর ছোটগুলো বামে আর বড়গুলো ডানে সরানো।

   **এবার প্রশ্নটা সমাধান করি**

   ![7,2,9,4,8,1,5 থেকে pivot 5 দিয়ে বামে 2,4,1 আর ডানে 8,7,9; শেষে সাজানো array](images/algorithm-quicksort-pivot-partition-0100.svg)
   *মাঝের সারিতে সবুজ 5 দেখুন। সে তার শেষ জায়গায় বসে গেছে, আর নড়বে না।*

   - ধাপ ১ (**divide**): pivot 5। ছোট 2, 4, 1 গেল বামে, বড় 8, 7, 9 গেল ডানে।
   - ধাপ ২ (**conquer**): বাম ভাগ আর ডান ভাগে একই কাজ আবার করা হয়, যতক্ষণ না একটি করে মান থাকে।
   - ধাপ ৩ (**combine**): আলাদা কিছু করতে হয় না। বাম, pivot, ডান পাশাপাশি থাকলেই পুরো array সাজানো।

   ভাগ, আলাদা সমাধান, জোড়া, তিনটিই মিলল। তাই divide and conquer।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Greedy প্রতি ধাপে তখনকার সেরা মনে হওয়া জিনিসটি নেয়, যেমন Prim বা Huffman। Quick sort সমস্যা ভাঙে, সেরা বাছে না।
   - (খ) Binary search সাজানো data-তে মান **খোঁজে**। Quick sort data **সাজায়**। একটি অন্যটির উন্নত রূপ নয়।
   - (গ) Dynamic programming-এ একই ছোট সমস্যা বারবার আসে বলে উত্তর জমানো হয়। Quick sort-এর দুই ভাগে আলাদা data, জমানোর কিছু নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Quick sort | Merge sort |
   |---|---|---|
   | Average | O(n log n) | O(n log n) |
   | Worst | O(n²) | O(n log n) |
   | Stable? | না | হ্যাঁ |
   | In-place? | হ্যাঁ | না, O(n) বাড়তি memory |

   - Worst case হয় pivot বারবার সবচেয়ে ছোট বা সবচেয়ে বড় মান হলে, যেমন সাজানো array-তে প্রথম element-কে pivot নিলে।

   </blockquote>
   </details>

3. **Which of the following algorithms can not be designed without recursion?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 46 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) Fibonacci series  
   (খ) Tower of Hanoi  
   (গ) None of (ক) and (খ)  
   (ঘ) Both (ক) and (খ)

   answer: গ — None of (ক) and (খ)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) None of (ক) and (খ)।** Fibonacci আর Tower of Hanoi দুটিই recursion ছাড়া, শুধু loop দিয়ে লেখা যায়।

   **আগে বেসিকটা বুঝি**

   - **Recursion** মানে একটি function নিজেকেই ডাকে।
   - **Iteration** মানে loop (`for`, `while`) দিয়ে একই কাজ বারবার করা।
   - Recursion চলার সময় computer কোথায় ফিরতে হবে তা একটি **stack**-এ লিখে রাখে। সেই stack আমরা নিজেরাও বানাতে পারি। তাই recursion দিয়ে যা হয়, loop আর stack দিয়েও তা হয়।

   প্রশ্নে জানতে চেয়েছে, কোনটি recursion ছাড়া **করা যায় না**।

   **এবার প্রশ্নটা সমাধান করি**

   **ধাপ ১, Fibonacci:** প্রতিটি সংখ্যা আগের দুটির যোগফল। দুটি variable-ই যথেষ্ট:

   ```c
   int a = 0, b = 1;
   for (int i = 2; i <= n; i++) { int t = a + b; a = b; b = t; }
   ```

   n = 5 হলে b হয় 1, 2, 3, 5। কোনো recursion নেই।

   **ধাপ ২, Tower of Hanoi:** তিনটি খুঁটি A, B, C। সব disk A থেকে C-তে নিতে হবে, একবারে একটি, আর ছোটর উপর বড় রাখা যাবে না। Loop-এর নিয়ম: একবার সবচেয়ে ছোট disk-টি ঘুরিয়ে সরাও, পরেরবার বাকি যে একটিমাত্র বৈধ চাল আছে সেটি দাও। 3টি disk-এ:

   | চাল | কোন disk | কোথায় |
   |---|---|---|
   | ১ | 1 (সবচেয়ে ছোট) | A → C |
   | ২ | 2 | A → B |
   | ৩ | 1 | C → B |
   | ৪ | 3 | A → C |
   | ৫ | 1 | B → A |
   | ৬ | 2 | B → C |
   | ৭ | 1 | A → C |

   ছোট disk সব সময় একই ক্রমে ঘুরছে: A → C → B → A। মোট 7 = 2³ − 1 চাল।

   **ধাপ ৩:** দুটিই recursion ছাড়া হলো। তাই "করা যায় না" এমন একটিও নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Fibonacci সাধারণ loop-এই হয়, আর সরল recursion-এর চেয়ে দ্রুতও।
   - (খ) Hanoi recursion-এ ছোট করে লেখা যায়, তবে recursion বাধ্যতামূলক নয়।
   - (ঘ) দুটির কোনোটির জন্যই recursion অপরিহার্য নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Tower of Hanoi-তে n disk-এ চাল 2ⁿ − 1। সূত্র T(n) = 2T(n−1) + 1।
   - Fibonacci: সরল recursion O(2ⁿ), loop O(n)।
   - Recursion-এ **base case** (থামার শর্ত) না থাকলে **stack overflow** হয়।

   </blockquote>
   </details>

4. **Travelling Salesperson Problem is an example of-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 173], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) Polynomial time  
   (খ) NP Complete  
   (গ) NP  
   (ঘ) NP-Hard

   answer: ঘ — NP-Hard  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) NP-Hard।** সবচেয়ে ছোট ভ্রমণপথ বের করার এই সমস্যার কোনো দ্রুত সমাধান আজও জানা নেই, আর এটি NP-এর সবচেয়ে কঠিন সমস্যাগুলোর মতোই কঠিন।

   **আগে বেসিকটা বুঝি**

   **Travelling Salesperson Problem (TSP):** একজন বিক্রেতা কয়েকটি শহরে যাবেন। প্রতিটি শহরে একবার, শেষে শুরুর শহরে ফেরা। মোট পথ সবচেয়ে ছোট হতে হবে।

   এবার চারটি শব্দ:

   - **P:** polynomial time-এ (যেমন n² বা n³ সময়ে) **সমাধান** করা যায়।
   - **NP:** হ্যাঁ/না ধরনের সমস্যা, যার "হ্যাঁ" উত্তর দ্রুত **যাচাই** করা যায়।
   - **NP-Hard:** NP-এর প্রতিটি সমস্যার চেয়ে অন্তত সমান কঠিন। নিজে NP-তে না-ও থাকতে পারে।
   - **NP-Complete:** একই সঙ্গে NP-তে আছে এবং NP-Hard।

   ![NP আর NP-Hard দুটি এলাকা; মাঝের মিলিত অংশে NP-Complete ও TSP decision, ডানে NP-Hard-এ সবচেয়ে ছোট tour বের করা](images/algorithm-tsp-np-hard-regions-0102.svg)
   *TSP ছবিতে দুই জায়গায় আছে। দুটি জায়গাই লাল NP-Hard এলাকার ভেতরে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: TSP-র সাধারণ রূপ: "সবচেয়ে ছোট পথ **বের করো**"। এর উত্তর হ্যাঁ/না নয়, একটি পথ। তাই এটি NP বা NP-Complete-এর সংজ্ঞায় পড়ে না। এটি **NP-Hard**।
   - ধাপ ২: আরেকটি রূপ: "K দূরত্বের মধ্যে কোনো পথ **আছে কি**?" এর উত্তর হ্যাঁ/না। একে **decision version** বলে, আর এটি NP-Complete।
   - ধাপ ৩: প্রশ্নে decision কথাটি নেই, তাই সাধারণ রূপ ধরে উত্তর NP-Hard।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) TSP-র কোনো polynomial time algorithm জানা নেই।
   - (খ) NP Complete শুধু decision version-এর জন্য ঠিক। অনেক বইয়ে ঢিলেঢালাভাবে TSP-কে NP-Complete লেখা থাকে, তাই প্রশ্নের ভাষা খেয়াল করুন।
   - (গ) "সবচেয়ে ছোট পথ বের করো" হ্যাঁ/না প্রশ্ন নয়, তাই NP-তে নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - অপশনে দুটিই থাকলে: "shortest tour" বা শুধু TSP → **NP-Hard**; "decision version" → **NP-Complete**।
   - সব পথ দেখলে (n−1)!/2 রকম পথ পরীক্ষা করতে হয় (যাওয়া-আসার দূরত্ব সমান হলে)।
   - Dynamic programming দিয়ে **Held–Karp**: O(n² · 2ⁿ)। ভালো, তবু polynomial নয়।
   - প্রথম প্রমাণিত NP-Complete সমস্যা SAT (Cook, 1971)।

   </blockquote>
   </details>

5. **Divide and Conquer method is used in-** *[DESCO Assistant Engineer (CSE) 2016 CMPCT 256 (ET: N/A)]*  
   a. Merge sort  
   b. Bubble sort  
   c. Quick sort  
   d. Both a & c

   answer: d — Both a & c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Both a & c।** Merge sort আর quick sort দুটিই array ভেঙে ছোট করে, আলাদা সাজায়, তারপর পুরোটা পায়।

   **আগে বেসিকটা বুঝি**

   **Divide and Conquer**-এর তিন ধাপ:

   - **Divide:** সমস্যাকে একই রকম ছোট ভাগে ভাঙা।
   - **Conquer:** প্রতিটি ভাগ আলাদা সমাধান করা।
   - **Combine:** ভাগগুলোর ফল জোড়া দেওয়া।

   কোনো algorithm-এ সমস্যাকে এভাবে **ভাঙা** হচ্ছে কি না, সেটিই দেখার বিষয়।

   **এবার প্রশ্নটা সমাধান করি**

   একই array 6, 3, 8, 2 দুই উপায়ে সাজাই:

   ![বামে merge sort 6,3 ও 8,2-তে ভেঙে সাজিয়ে জোড়া দেয়; ডানে quick sort pivot 6 দিয়ে 3,2 ও 8-এ ভাগ করে](images/algorithm-merge-vs-quick-split-0103.svg)
   *দুই দিকেই "divide" আর "sort" আছে। শুধু merge-এর কাজটি বাম দিকে বাড়তি।*

   - ধাপ ১ (merge sort): চোখ বন্ধ করে ঠিক মাঝখানে ভাঙে। আসল খাটুনি শেষে, দুই সাজানো ভাগ **merge** করতে।
   - ধাপ ২ (quick sort): একটি মানকে **pivot** ধরে, ছোটগুলো একপাশে, বড়গুলো অন্যপাশে নেয়। আসল খাটুনি শুরুতে, ভাঙার সময়। শেষে জোড়ার কাজ প্রায় নেই।
   - ধাপ ৩: দুটিই ভাঙে ও আলাদা সমাধান করে। তাই দুটিই Divide and Conquer।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Merge sort ঠিক, কিন্তু একা নয়। Quick sort বাদ পড়ে যায়।
   - (b) Bubble sort পাশাপাশি দুটি মান মিলিয়ে দরকার হলে অদলবদল করে, বারবার পুরো array ঘোরে। কোথাও ভাগ করে না।
   - (c) Quick sort ঠিক, কিন্তু merge sort বাদ পড়ে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Algorithm | কৌশল | সময় |
   |---|---|---|
   | Merge sort | Divide and Conquer | সব অবস্থায় O(n log n) |
   | Quick sort | Divide and Conquer | গড়ে O(n log n), worst O(n²) |
   | Binary search | Divide and Conquer (এক ভাগ বাদ দেয়) | O(log n) |
   | Strassen's matrix multiplication | Divide and Conquer | প্রায় O(n^2.81) |
   | Bubble, selection, insertion sort | ভাগ করে না | worst O(n²) |

   </blockquote>
   </details>

### Algorithm Fundamentals & Definition (3)

1. **The step-by-step instruction that solve a problem is called:** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 217 (ET: N/A)]*  
   A) an algorithm  
   B) a list  
   C) a plan  
   D) a sequential structure

   answer: A — an algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) an algorithm।** কোনো সমস্যা সমাধানের পরিষ্কার ধাপে ধাপে নির্দেশকেই algorithm বলে।

   **আগে বেসিকটা বুঝি**

   চা বানানোর কথা ভাবুন: পানি গরম করুন, চা-পাতা দিন, ছেঁকে নিন, পরিবেশন করুন। ধাপগুলো পরিষ্কার, ক্রম ঠিক, আর একসময় শেষ হয়। **Algorithm**-ও এমনই, তবে সাধারণত computer দিয়ে সমাধান করা সমস্যার জন্য।

   **মনে রাখার সহজ উপায়**

   একটি ছোট algorithm দেখি, তিনটি সংখ্যা 7, 12, 9-এর মধ্যে সবচেয়ে বড়টি বের করা:

   - ধাপ ১: প্রথম সংখ্যা 7-কে আপাতত "সবচেয়ে বড়" ধরো।
   - ধাপ ২: 12 কি 7-এর চেয়ে বড়? হ্যাঁ। এখন সবচেয়ে বড় 12।
   - ধাপ ৩: 9 কি 12-এর চেয়ে বড়? না। কিছু বদলায় না।
   - ধাপ ৪: সংখ্যা শেষ। উত্তর 12।

   এই চারটি ধাপের পুরো তালিকাটিই algorithm। প্রশ্নে "step-by-step instruction" আর "solve a problem" কথা দুটি একসঙ্গে দেখলেই উত্তর algorithm।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) List মানে কিছু জিনিসের তালিকা, যেমন বাজারের ফর্দ। এতে সমাধানের ধাপ থাকতে হবে, এমন কথা নেই।
   - (C) Plan মানে মোটামুটি পরিকল্পনা। এর ধাপ এত নিখুঁত না-ও হতে পারে যে computer মেনে চলতে পারবে।
   - (D) Sequential structure হলো program-এর একটি গঠন, যেখানে লাইনগুলো পরপর চলে। এটি algorithm-এর একটি অংশ হতে পারে, পুরোটির নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   Donald Knuth-এর বলা algorithm-এর পাঁচ বৈশিষ্ট্য:

   | বৈশিষ্ট্য | মানে |
   |---|---|
   | Input | শূন্য বা তার বেশি input |
   | Output | অন্তত একটি ফল |
   | Definiteness | প্রতিটি ধাপের একটিই মানে |
   | Finiteness | সীমিত ধাপে শেষ হয় |
   | Effectiveness | প্রতিটি ধাপ বাস্তবে করা যায় |

   - Algorithm শব্দটি এসেছে গণিতবিদ **al-Khwarizmi**-র নাম থেকে।
   - Program-এর তিন গঠন: sequence, selection (`if`), repetition (loop)।

   </blockquote>
   </details>

2. **The step by step instruction that solved a problem are called ________.** *[Combined Bank Maintenance Engineer 2018 CMPCT 228 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) An algorithm  
   B) A list  
   C) A plan  
   D) None of the above

   answer: A — An algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) An algorithm।** সমস্যা সমাধানের নির্দিষ্ট ও পরিষ্কার ধাপগুলোর নাম algorithm।

   **আগে বেসিকটা বুঝি**

   কাউকে বাসার পথ বোঝানোর সময় আপনি বলেন: "মোড় থেকে ডানে যান, দ্বিতীয় গলিতে ঢুকুন, তিন নম্বর বাড়ি।" প্রতিটি ধাপ পরিষ্কার, আর শেষে পৌঁছানো যায়। সমস্যা সমাধানের এমন ধাপের সেটকেই **algorithm** বলে।

   Algorithm আর **program** এক নয়। Algorithm হলো বুদ্ধিটা, program হলো সেই বুদ্ধি C বা Python-এর মতো কোনো ভাষায় লেখা।

   **মনে রাখার সহজ উপায়**

   ইতিহাসের খুব পুরনো একটি algorithm হলো **Euclid's algorithm** (খ্রিষ্টপূর্ব 300 সালের দিকে)। এটি দুটি সংখ্যার GCD (গসাগু) বের করে। 48 আর 18 দিয়ে দেখি:

   - ধাপ ১: 48-কে 18 দিয়ে ভাগ, ভাগশেষ 12।
   - ধাপ ২: 18-কে 12 দিয়ে ভাগ, ভাগশেষ 6।
   - ধাপ ৩: 12-কে 6 দিয়ে ভাগ, ভাগশেষ 0। থামো।
   - ধাপ ৪: শেষ ভাজক 6, এটাই GCD।

   নির্দিষ্ট ধাপ, নির্দিষ্ট ক্রম, নিশ্চিত শেষ। এ কারণেই "step by step instruction" মানে algorithm।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) List শুধু কিছু জিনিসকে একসঙ্গে রাখে, সমাধানের নিয়ম বলে না।
   - (C) Plan একটি সাধারণ পরিকল্পনা। প্রতিটি ধাপ নিখুঁত হবে বা নিশ্চিত শেষ হবে, এমন শর্ত নেই।
   - (D) (A) ঠিক, তাই "None of the above" নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   Algorithm প্রকাশ করার উপায়:

   | উপায় | কেমন |
   |---|---|
   | Natural language | সাধারণ ভাষায় ধাপ লেখা |
   | Pseudocode | program-এর মতো দেখতে, কিন্তু কোনো ভাষার কড়া নিয়ম নেই |
   | Flowchart | ছবি, বাক্স আর তীর দিয়ে |

   - Algorithm কোনো programming language-এর উপর নির্ভর করে না, program করে।
   - ভালো algorithm মাপা হয় **time complexity** ও **space complexity** দিয়ে।
   - যে ধাপ কখনো থামে না, তা algorithm নয়, কারণ **finiteness** নেই।

   </blockquote>
   </details>

3. **What is the name given to the sequence of steps which a computer follows?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Instructions  
   b. Algorithms  
   c. Flowcharts  
   d. Debugging

   answer: b — Algorithms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Algorithms।** Computer যে ধাপগুলো পরপর মেনে একটি কাজ শেষ করে, সেই পুরো ক্রমটির নাম algorithm।

   **আগে বেসিকটা বুঝি**

   - **Instruction** মানে একটিমাত্র আদেশ, যেমন "দুটি সংখ্যা যোগ করো"।
   - **Algorithm** মানে অনেক instruction ঠিক ক্রমে সাজানো, যাতে একটি পুরো সমস্যার সমাধান হয়।
   - **Flowchart** মানে সেই algorithm-এর ছবি।

   তুলনা করলে: instruction হলো সিঁড়ির একটি ধাপ, algorithm হলো পুরো সিঁড়ি, আর flowchart হলো সিঁড়ির নকশা।

   **এবার প্রশ্নটা সমাধান করি**

   একটি সংখ্যা জোড় না বিজোড়, তার algorithm: n নিন, 2 দিয়ে ভাগ করুন, ভাগশেষ 0 হলে "Even", না হলে "Odd" লিখুন। ছবিতে আঁকলে:

   ![Start, n নেওয়া, n % 2 == 0 কি না প্রশ্ন, হ্যাঁ হলে Even, না হলে Odd, তারপর Stop](images/algorithm-flowchart-even-odd-0106.svg)
   *ছবিটি flowchart, আর ছবির ভেতরে যে ধাপগুলো বলা আছে সেগুলো মিলে algorithm।*

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে "**sequence** of steps", একটি ধাপ নয়, ধাপের ক্রম।
   - ধাপ ২: ধাপের ক্রমের নাম **algorithm**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Instructions কাছাকাছি, তাই ফাঁদ। কিন্তু এটি আলাদা আলাদা আদেশ বোঝায়, সমাধানের পুরো ক্রমের নাম নয়।
   - (c) Flowchart ধাপগুলোকে **দেখায়**, নিজে ধাপ নয়।
   - (d) Debugging মানে program-এর ভুল (**bug**) খুঁজে ঠিক করা।

   **পরীক্ষার জন্য মনে রাখুন**

   | Flowchart-এর আকৃতি | কাজ |
   |---|---|
   | Oval | শুরু ও শেষ (Start / Stop) |
   | Parallelogram | input নেওয়া বা output দেখানো |
   | Rectangle | হিসাব বা কাজ (process) |
   | Diamond | হ্যাঁ/না সিদ্ধান্ত (decision) |
   | Arrow | কোন দিকে যেতে হবে |

   - Program = algorithm-কে কোনো programming language-এ লেখা রূপ।
   - Pseudocode = algorithm-এর program-এর মতো দেখতে লেখা খসড়া।

   </blockquote>
   </details>
