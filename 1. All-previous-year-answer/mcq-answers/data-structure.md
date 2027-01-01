<!-- TOC START -->
**Table of Contents** — 8 subtopics · 157 questions

- [Stack & Queue (51)](#stack--queue-51)
- [Tree & Binary Search Tree (39)](#tree--binary-search-tree-39)
- [Data Structure Basics (27)](#data-structure-basics-27)
- [Linked List (13)](#linked-list-13)
- [Data Structures & Algorithms (8)](#data-structures--algorithms-8)
- [Graphs & Graph Theory (8)](#graphs--graph-theory-8)
- [Priority Queue & Heap (7)](#priority-queue--heap-7)
- [Hashing & Hash Tables (4)](#hashing--hash-tables-4)

<!-- TOC END -->

---

## Stack & Queue (51)

1. **What data structure would you mostly likely see in non recursive implementation of a recursive algorithm?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 775]*  
   (a) Stack  
   (b) Linked List  
   (c) Tree  
   (d) Queue

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Stack।** Recursion বাদ দিলে "কোন কাজগুলো এখনও বাকি" সেটা নিজেকেই মনে রাখতে হয়, আর সেই কাজটা করে stack।

   **আগে বেসিকটা বুঝি**

   - **Recursive algorithm**: যে function সমস্যাটা একটু ছোট করে নিজেই নিজেকে আবার ডাকে।
   - **Non-recursive (iterative) algorithm**: একই কাজ, কিন্তু নিজেকে না ডেকে loop দিয়ে করা।
   - **Stack**: থাকে থাকে রাখা থালার মতো। যেটা শেষে রাখবেন, সেটাই আগে তুলবেন। এই নিয়মের নাম LIFO (Last In First Out)।

   ধরুন `fact(3)` ডাকল `fact(2)`-কে, সে ডাকল `fact(1)`-কে। `fact(1)` শেষ না হওয়া পর্যন্ত বাকি দুজন অপেক্ষায় থাকে। কে কোথায় থেমে আছে, computer সেটা জমা রাখে **call stack** নামের একটি stack-এ:

   ![fact(3), fact(2), fact(1) একে একে stack-এ ঢোকে এবং উল্টো order-এ বের হয়](images/data-structure-call-stack-fact3-0006.svg)
   *দেখুন, সবার শেষে ঢোকা fact(1) সবার আগে বের হচ্ছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Recursion চললে call stack-টা computer নিজে থেকেই চালায়, আমরা টের পাই না।
   - ধাপ ২: Recursion তুলে loop লিখলে ওই সুবিধা আর থাকে না। অথচ বাকি কাজগুলো মনে রাখার দরকার থেকেই যায়।
   - ধাপ ৩: তাই code-এ নিজেরাই একটি stack বানাই। বাকি কাজ push করি (উপরে রাখি), আর একটা একটা করে pop করি (উপর থেকে তুলি)।

   যেমন tree-র inorder traversal বা graph-এর DFS recursion ছাড়া লিখলে সাধারণত code-এ একটি stack দেখা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Linked List শুধু data জমা রাখে। "শেষেরটা আগে" এমন কোনো নিয়ম এর নিজের নেই।
   - (c) Tree-র উপর recursion চালানো হয়, কিন্তু recursion-এর বদলি হিসেবে tree বসানো যায় না।
   - (d) Queue-তে যে আগে আসে সে আগে বের হয়। Recursion-এ দরকার ঠিক উল্টোটা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Recursion চলে **stack** দিয়ে; recursion সরালেও লাগে stack।
   - প্রতিটি call-এর জন্য stack-এ একটি **activation record** (stack frame) বসে: parameter, local variable ও ফেরার address।
   - অনেক গভীর recursion হলে জায়গা শেষ হয়ে যায়: **stack overflow**।
   - Tail recursion (নিজেকে ডাকাটাই শেষ কাজ) সাধারণ loop দিয়েই লেখা যায়, আলাদা stack লাগে না।
   - DFS-এ stack, BFS-এ queue।

   </blockquote>
   </details>

2. **Which data structure follows the LIFO principle?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 775]*  
   (a) Queue  
   (b) Stack  
   (c) Linked list  
   (d) Tree

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Stack।** Stack-এ যে জিনিস সবার শেষে ঢোকে, সেটাই সবার আগে বের হয়।

   **আগে বেসিকটা বুঝি**

   **LIFO** মানে Last In First Out: শেষে এলে আগে বের হওয়া।

   এক গাদা থালার কথা ভাবুন। নতুন থালা রাখেন উপরে, নেওয়ার সময়ও উপর থেকেই নেন। তাই শেষে রাখা থালাটাই প্রথমে হাতে আসে। **Stack** ঠিক এমন একটি data structure। এর খোলা মুখ একটাই, নাম **top**।

   - **push** = top-এ নতুন element রাখা
   - **pop** = top থেকে element তুলে নেওয়া

   ![A, B, C push করার পর pop করলে C বের হয়](images/data-structure-stack-push-pop-0004.svg)
   *সবুজ ঘরটি top। C শেষে ঢুকেছে, pop করলে C-ই আগে বেরিয়েছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: LIFO হতে হলে ঢোকা আর বের হওয়া একই মুখ দিয়ে হতে হবে।
   - ধাপ ২: চারটি option-এর মধ্যে শুধু stack-এ ঢোকা ও বের হওয়া দুটোই top দিয়ে। তাই উত্তর stack।

   একটি বইয়ে এই প্রশ্নের উত্তর Queue ছাপা আছে। সেটা ভুল, কারণ queue চলে উল্টো নিয়মে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Queue হলো FIFO (First In First Out)। ticket counter-এর লাইনের মতো, যে আগে আসে সে আগে যায়।
   - (c) Linked list-এ শুরু, শেষ বা মাঝখান, যেকোনো জায়গায় ঢোকানো ও মোছা যায়। তাই LIFO বাধ্যতামূলক নয়।
   - (d) Tree-তে data থাকে parent ও child হিসেবে স্তরে স্তরে। এখানে আগে-পরে বের হওয়ার নিয়ম নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Structure | নিয়ম | ঢোকে | বের হয় |
   |---|---|---|---|
   | Stack | LIFO | top | top |
   | Queue | FIFO | rear | front |
   | Deque | দুটোই সম্ভব | দুই মাথা | দুই মাথা |
   | Priority queue | যার priority বেশি সে আগে | যেকোনো সময় | সবচেয়ে বেশি priority |

   - LIFO আর FILO (First In Last Out) একই কথা, দুটোই stack।
   - push, pop, peek (শুধু top দেখা) প্রতিটির সময় O(1), মানে element যতই থাকুক সময় একই।

   </blockquote>
   </details>

3. **Which data structure is commonly used in Breadth-First Search (BFS)?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 777]*  
   (a) Stack  
   (b) Queue  
   (c) Heap  
   (d) Hash table

   answer: b — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Queue।** BFS কাছের node আগে দেখে, দূরের node পরে। Queue এই order-টা নিজে থেকেই ধরে রাখে।

   **আগে বেসিকটা বুঝি**

   - **Graph** = কিছু বিন্দু আর তাদের জোড়া দেওয়া কিছু দাগ। বিন্দুকে বলে **vertex** বা node, দাগকে বলে **edge**।
   - **BFS** (Breadth-First Search) = graph-এর সব node ঘুরে দেখার একটি উপায়। প্রথমে শুরুর node, তারপর তার সব প্রতিবেশী, তারপর প্রতিবেশীদের প্রতিবেশী।
   - **Queue** = লাইনের মতো data structure। নতুনরা দাঁড়ায় পেছনে (rear), বের হয় সামনে থেকে (front)। যে আগে আসে সে আগে যায় (FIFO)।

   ![পাঁচটি node-এর graph তিনটি level-এ ভাগ করা: 0, তারপর 1 ও 2, তারপর 3 ও 4](images/data-structure-bfs-levels-0003.svg)
   *BFS উপর থেকে নিচে এক level শেষ করে পরের level-এ যায়।*

   **এবার প্রশ্নটা সমাধান করি**

   ছবির graph-এ 0 থেকে BFS চালাই। একই node যেন দুবার না ঢোকে, তাই দেখা node-গুলো চিহ্ন দিয়ে রাখা হয় (visited)।

   | ধাপ | সামনে থেকে বের হলো | পেছনে ঢুকল | Queue এখন |
   |---|---|---|---|
   | শুরু | | 0 | 0 |
   | ১ | 0 | 1, 2 | 1, 2 |
   | ২ | 1 | নতুন কেউ নেই | 2 |
   | ৩ | 2 | 3, 4 | 3, 4 |
   | ৪ | 3 | নতুন কেউ নেই | 4 |
   | ৫ | 4 | নতুন কেউ নেই | খালি |

   বের হওয়ার order: **0, 1, 2, 3, 4**। দেখুন, 1 আর 2 আগে লাইনে দাঁড়িয়েছে, তাই 3 আর 4-এর আগে বের হয়েছে। এভাবেই queue level ধরে রাখে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stack শেষে পাওয়া node আগে দেয়, তাই এক পথ ধরে গভীরে চলে যায়। সেটা DFS (Depth-First Search)।
   - (c) Heap লাগে Dijkstra ও Prim-এর মতো algorithm-এ, যেখানে সবচেয়ে ছোট মান আগে তুলতে হয়।
   - (d) Hash table দিয়ে "এই node দেখা হয়েছে কি না" রাখা যায়, কিন্তু কে আগে যাবে সেটা ঠিক করা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - BFS → **queue**; DFS → **stack** বা recursion।
   - Adjacency list ব্যবহার করলে দুটোরই সময় **O(V + E)**। V = vertex-এর সংখ্যা, E = edge-এর সংখ্যা।
   - Edge-এ weight না থাকলে BFS **shortest path** দেয় (সবচেয়ে কম edge-এর পথ)।
   - Tree-র level-order traversal আসলে BFS।

   </blockquote>
   </details>

4. **A Stack is called-** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Last In First Out  
    খ) First In Last Out  
    গ) Last In Last Out  
    ঘ) First In First Out

   answer: ক — Last In First Out  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Last In First Out।** Stack-এ শেষে রাখা element আগে বের হয়, তাই এর নাম LIFO।

   **আগে বেসিকটা বুঝি**

   **Stack** এমন একটি data structure, যার শুধু একটি মুখ খোলা। সেই মুখের নাম **top**। নতুন element এখানেই রাখতে হয় (**push**), তুলতেও হয় এখান থেকেই (**pop**)। বইয়ের গাদার মতো: নিচের বই টেনে বের করা যায় না, আগে উপরেরটা সরাতে হয়।

   ![A, B, C push করার পর pop করলে C বের হয়](images/data-structure-stack-push-pop-0004.svg)
   *চারটি ছবি বাম থেকে ডানে দেখুন। সবুজ ঘরটি top।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: A, B, C পরপর push করলাম। শেষে (Last) ঢুকল C, তাই C উপরে।
   - ধাপ ২: এবার pop করলে প্রথমে (First) বের হলো C।
   - ধাপ ৩: যে Last In, সে-ই First Out। তাই নাম **Last In First Out**।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) First In Last Out আসলে একই ঘটনা উল্টো দিক থেকে বলা: A প্রথমে ঢুকেছে, বের হবে সবার শেষে। কথাটা ভুল নয়, তবে বই ও পরীক্ষায় stack-এর প্রচলিত নাম LIFO। দুটোই option-এ থাকলে LIFO বাছুন।
   - (গ) Last In Last Out মানে যে শেষে আসে সে শেষে যায়। এটা queue-এর নিয়মের আরেক রূপ।
   - (ঘ) First In First Out (FIFO) হলো **queue**-এর নিয়ম।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack = LIFO = FILO; Queue = FIFO = LILO।
   - মূল operation: `push`, `pop`, `peek` (top দেখা, তোলা নয়), `isEmpty`। প্রতিটি O(1)।
   - খালি stack-এ pop = **underflow**; ভরা stack-এ push = **overflow**।
   - ব্যবহার: function call, recursion, undo, browser-এর back button, bracket মেলানো, expression হিসাব করা।

   </blockquote>
   </details>

5. **Which data structure follows the FIFO Principles?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Stack  
    খ) Queue  
    গ) Tree  
    ঘ) Graph

   answer: খ — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Queue।** Queue-তে যে আগে ঢোকে, সে-ই আগে বের হয়।

   **আগে বেসিকটা বুঝি**

   **FIFO** মানে First In First Out: আগে এলে আগে যাওয়া। Bank counter-এর লাইন ভাবুন। নতুন মানুষ দাঁড়ায় পেছনে, সেবা পায় সামনের জন।

   **Queue** সেই লাইনেরই data structure। এর দুই মাথা:

   - **rear** (পেছন): এখানে নতুন element ঢোকে। কাজটির নাম **enqueue**।
   - **front** (সামনে): এখান থেকে element বের হয়। কাজটির নাম **dequeue**।

   ![A, B, C, D-র queue: front থেকে A বের হয়, rear দিয়ে নতুন element ঢোকে](images/data-structure-queue-front-rear-0005.svg)
   *A সবার আগে এসেছে, তাই front-এ আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: A, B, C, D এই order-এ ঢুকল। A থাকল front-এ, D থাকল rear-এ।
   - ধাপ ২: dequeue করলে বের হবে A, তারপর B, C, D।
   - ধাপ ৩: ঢোকার order আর বের হওয়ার order একই। এটাই FIFO, আর এটাই queue।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Stack-এ ঢোকা ও বের হওয়া একই মুখ দিয়ে, তাই শেষেরটা আগে যায় (LIFO)।
   - (গ) Tree-তে data সাজানো থাকে parent-child হিসেবে স্তরে স্তরে। কোনো front বা rear নেই।
   - (ঘ) Graph হলো কিছু node আর তাদের সংযোগ। Graph-এ BFS চালাতে queue লাগে ঠিকই, কিন্তু graph নিজে FIFO নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Queue-এর ধরন | মূল কথা |
   |---|---|
   | Linear queue | rear-এ ঢোকে, front থেকে বের হয় |
   | Circular queue | শেষ ঘরের পর আবার প্রথম ঘর, তাই খালি জায়গা কাজে লাগে |
   | Priority queue | যার priority বেশি, সে আগে বের হয় |
   | Deque | দুই মাথাতেই ঢোকানো ও বের করা যায় |

   - enqueue ও dequeue দুটোই O(1)।
   - ব্যবহার: CPU scheduling, printer-এর কাজের লাইন, BFS, data buffer।

   </blockquote>
   </details>

6. **Which data structure is generally used for implementing recursion?** *[Officer (IT) 2026 NPU PreliAna 122], [NPU PreliAna clouditorg exam], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 867]*  
   (a) Stack  
   (b) Queue  
   (c) List  
   (d) Array

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Stack।** Function নিজেকে ডাকলে প্রতিটি অসমাপ্ত call একটি stack-এ জমা থাকে।

   **আগে বেসিকটা বুঝি**

   **Recursion** মানে একটি function নিজেই নিজেকে ডাকে, যতক্ষণ না থামার শর্ত (**base case**) আসে। যেমন 3-এর factorial (3 × 2 × 1):

   ```c
   int fact(int n) {
       if (n <= 1) return 1;
       return n * fact(n - 1);
   }
   ```

   `if (n <= 1)` হলো থামার শর্ত। না থামলে function একটি ছোট সংখ্যা দিয়ে নিজেকে আবার ডাকে।

   প্রতিটি call-এর নিজের কিছু তথ্য থাকে: `n`-এর মান, local variable, আর কাজ শেষে কোথায় ফিরতে হবে। এই তথ্যের প্যাকেটকে বলে **stack frame** বা **activation record**।

   **এবার প্রশ্নটা সমাধান করি**

   ![fact(3), fact(2), fact(1) একে একে stack-এ ঢোকে এবং উল্টো order-এ বের হয়](images/data-structure-call-stack-fact3-0006.svg)
   *বাম থেকে ডানে দেখুন: তিনটি push, তারপর pop শুরু।*

   - ধাপ ১: `fact(3)` শুরু হলো। তার দরকার `fact(2)`, তাই সে অপেক্ষায় থাকল।
   - ধাপ ২: `fact(2)`-এর দরকার `fact(1)`, তাই সে-ও অপেক্ষায়।
   - ধাপ ৩: `fact(1)` থামার শর্ত পেয়ে 1 ফেরত দিল। তার frame আগে pop হলো।
   - ধাপ ৪: `fact(2)` দিল 2 × 1 = 2, শেষে `fact(3)` দিল 3 × 2 = 6।

   যে শেষে ডাকা হয়েছে, সে আগে শেষ হয়েছে। এটাই LIFO (Last In First Out), মানে stack-এর নিয়ম।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Queue আগেরটা আগে ছাড়ে। তাহলে `fact(3)`-কে আগে শেষ হতে হতো, অথচ সে তো `fact(2)`-এর উত্তরের অপেক্ষায়।
   - (c) List সাধারণ একটি তালিকা, শেষেরটা আগে বের করার কোনো নিয়ম এতে নেই।
   - (d) Array দিয়ে stack বানানো যায়, কিন্তু recursion-এ যে নিয়মটা লাগে সেটা stack-এর।

   **পরীক্ষার জন্য মনে রাখুন**

   - Base case না থাকলে বা recursion বেশি গভীর হলে **stack overflow**।
   - Function call-এর frame ও local variable থাকে stack memory-তে; `malloc` বা `new` দিয়ে নেওয়া জায়গা থাকে heap-এ।
   - যেকোনো recursive program নিজের বানানো stack আর loop দিয়েও লেখা যায়।

   </blockquote>
   </details>

7. **The data structure required to check whether an expression contains balanced parenthesis is-** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 231 (ET: N/A)], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 865], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1021], [NPU PreliAna 729], [Officer (IT) 2026 NPU PreliAna 122], [NPU PreliAna clouditorg exam]*  
   A) Stack  
   B) Queue  
   C) Array  
   D) Tree

   answer: A — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Stack।** যে bracket সবার শেষে খোলা হয়, সেটাই সবার আগে বন্ধ হতে হয়। এই নিয়মটা stack-এর।

   **আগে বেসিকটা বুঝি**

   **Balanced parenthesis** মানে দুটি শর্ত ঠিক থাকা:

   - প্রতিটি খোলা bracket-এর জন্য একই ধরনের একটি বন্ধ bracket আছে।
   - তারা একে অন্যের ভেতরে ঠিকভাবে বসেছে, আড়াআড়ি নয়। `{[()]}` ঠিক আছে, কিন্তু `([)]` ঠিক নেই।

   **Stack** হলো থালার গাদার মতো data structure: শেষে রাখা জিনিস আগে তোলা হয় (LIFO)। উপরে রাখাকে বলে push, উপর থেকে তোলাকে বলে pop।

   **এবার প্রশ্নটা সমাধান করি**

   নিয়মটা সহজ। বাম থেকে ডানে পড়ুন। খোলা bracket পেলে push করুন। বন্ধ bracket পেলে pop করে দেখুন জোড়া মেলে কি না। `[()]` দিয়ে দেখি:

   | পড়লাম | কাজ | Stack (ডান দিকে top) |
   |---|---|---|
   | `[` | push | `[` |
   | `(` | push | `[ (` |
   | `)` | pop করে `(` পেলাম, মিলেছে | `[` |
   | `]` | pop করে `[` পেলাম, মিলেছে | খালি |

   শেষে stack খালি, তাই expression-টি balanced।

   তিনভাবে ভুল ধরা পড়ে:

   - জোড়া মেলে না, যেমন `([)]`
   - বন্ধ bracket এল কিন্তু stack খালি, যেমন `)`
   - পড়া শেষ, অথচ stack-এ কিছু রয়ে গেছে, যেমন `((`

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Queue আগে খোলা bracket আগে দেয়। `([])`-তে `]` এলে সে দেবে `(`, তাই ঠিক expression-কেও ভুল বলবে।
   - (C) Array শুধু জায়গা। Array-তে stack বানানো যায়, কিন্তু কাজের নিয়মটা stack-এর।
   - (D) Tree পুরো expression-এর গঠন দেখাতে কাজে লাগে, এই সহজ মিল দেখার জন্য দরকার নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - n টি অক্ষরের জন্য সময় O(n), কারণ প্রতিটি অক্ষর একবার পড়া হয়। Stack-এর জন্য জায়গা সবচেয়ে বেশি O(n)।
   - Compiler code-এর bracket ঠিক আছে কি না দেখতে এই ধারণাই ব্যবহার করে।
   - একই ধরনের প্রশ্ন: infix থেকে postfix করা, postfix হিসাব করা, recursion, undo; সবগুলোর উত্তর stack।

   </blockquote>
   </details>

8. **The following postfix expression is evaluated where A-4, B-3, C-5, and D = 6. What is its result?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 122], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 875]*  
   A B 2 −+ D B − C −

   (a) – 5  
   (b) 0  
   (c) 3  
   (d) 403

   answer: a — – 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) – 5।** Expression-এর হারানো `*` চিহ্নগুলো বসিয়ে হিসাব করলে মান হয় −5।

   **আগে বেসিকটা বুঝি**

   আমরা সাধারণত লিখি `3 + 4`, চিহ্নটা মাঝখানে। **Postfix** লেখায় চিহ্ন বসে দুই সংখ্যার **পরে**: `3 4 +`।

   - **Operand** = যার উপর কাজ হয় (সংখ্যা বা A, B)
   - **Operator** = কাজের চিহ্ন (`+`, `-`, `*`)

   **প্রশ্নের misprint:** ছাপা আছে `A B 2 −+ D B − C −`। এভাবে হিসাব শেষ করা যায় না, কারণ `*` চিহ্ন ছাপায় হারিয়ে গেছে। আসল expression হওয়ার কথা:

   `A B 2 * + D B - C * -`

   এখানে A = 4, B = 3, C = 5, D = 6। প্রশ্নের "A-4" মানে A = 4।

   **এবার প্রশ্নটা সমাধান করি**

   Postfix হিসাব হয় **stack** দিয়ে (শেষে রাখা জিনিস আগে তোলা হয়)। বাম থেকে ডানে পড়ুন। সংখ্যা পেলে stack-এ রাখুন (push)। Operator পেলে উপরের দুটি সংখ্যা তুলুন (pop), হিসাব করে ফল আবার রাখুন। যে সংখ্যা **পরে** তোলা হয়, সেটা বসে বাম পাশে।

   | পড়লাম | কাজ | Stack (ডান দিকে top) |
   |---|---|---|
   | A | 4 রাখি | 4 |
   | B | 3 রাখি | 4, 3 |
   | 2 | 2 রাখি | 4, 3, 2 |
   | `*` | 3 × 2 = 6 | 4, 6 |
   | `+` | 4 + 6 = 10 | 10 |
   | D | 6 রাখি | 10, 6 |
   | B | 3 রাখি | 10, 6, 3 |
   | `-` | 6 − 3 = 3 | 10, 3 |
   | C | 5 রাখি | 10, 3, 5 |
   | `*` | 3 × 5 = 15 | 10, 15 |
   | `-` | 10 − 15 = −5 | **−5** |

   মিলিয়ে দেখি, সাধারণ নিয়মে: (A + B × 2) − (D − B) × C = (4 + 6) − (3 × 5) = 10 − 15 = −5।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 0, (c) 3, (d) 403: ঠিক করা expression থেকে এর কোনোটাই আসে না। শুধু মাঝপথে `6 − 3` করলে 3 পাওয়া যায়, কিন্তু হিসাব সেখানে শেষ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Postfix পড়তে হয় **বাম থেকে ডানে**, prefix পড়তে হয় **ডান থেকে বামে**।
   - `-` ও `/`-এ order জরুরি: ফল = (পরে তোলা) operator (আগে তোলা)।
   - Postfix-এ bracket বা precedence-এর (কোনটা আগে) নিয়ম লাগে না।
   - সব শেষে stack-এ ঠিক **একটি** সংখ্যা থাকবে। বেশি থাকলে expression-এ ভুল আছে।

   </blockquote>
   </details>

9. **The following postfix expression is evaluated where A = 14, B = 3, C = 5, and D = 6. What is its result? [ নিচের postfix expression টি evaluate করো, যেখানে A = 4, B = 3, C = 5, D = 6] A B C \\times + D B - C \\times -** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 214]*  
   (a) -3  
   (b) 0  
   (c) 14  
   (d) 403

   answer: c — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 14।** A = 14 ধরে expression-টি ধাপে ধাপে হিসাব করলে শেষে 14 পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   **Postfix** মানে operator (চিহ্ন) বসে দুই সংখ্যার **পরে**। `A B +` মানে A + B। প্রশ্নের `\times` লেখাটা আসলে গুণ চিহ্ন ×। তাই expression-টি:

   `A B C × + D B - C × -`

   মানগুলো: B = 3, C = 5, D = 6। A নিয়ে একটু গোলমাল আছে: ইংরেজি লাইনে **A = 14**, বাংলা লাইনে A = 4। A = 4 ধরলে ফল আসে 4, যা কোনো option-এ নেই। তাই A = 14 ধরতে হবে।

   হিসাবের জন্য লাগে **stack**, মানে এমন একটি গাদা যেখানে শেষে রাখা সংখ্যা আগে তোলা হয়।

   - সংখ্যা পেলে গাদার উপরে রাখুন (push)।
   - Operator পেলে উপরের দুটি তুলুন (pop)। প্রথমে তোলা সংখ্যা বসে **ডানে**, পরে তোলা সংখ্যা বসে **বামে**। ফল আবার রাখুন।

   **এবার প্রশ্নটা সমাধান করি**

   | পড়লাম | কাজ | Stack (ডান দিকে top) |
   |---|---|---|
   | A | 14 রাখি | 14 |
   | B | 3 রাখি | 14, 3 |
   | C | 5 রাখি | 14, 3, 5 |
   | × | 3 × 5 = 15 | 14, 15 |
   | + | 14 + 15 = 29 | 29 |
   | D | 6 রাখি | 29, 6 |
   | B | 3 রাখি | 29, 6, 3 |
   | - | 6 − 3 = 3 | 29, 3 |
   | C | 5 রাখি | 29, 3, 5 |
   | × | 3 × 5 = 15 | 29, 15 |
   | - | 29 − 15 = 14 | **14** |

   সাধারণভাবে লিখলে: $(A + B \times C) - (D - B) \times C = 29 - 15 = 14$।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) -3 আর (b) 0: দেওয়া মান বসিয়ে ঠিকভাবে হিসাব করলে এগুলো আসে না। `D B -`-কে উল্টো করে 3 − 6 ধরলে মাঝখানে −3 দেখা যায়, কিন্তু সেটা ভুল order।
   - (d) 403 অনেক বড়। এখানে সবচেয়ে বড় মাঝের মানই 29।

   **পরীক্ষার জন্য মনে রাখুন**

   | লেখার ধরন | (A + B) × C কেমন দেখায় |
   |---|---|
   | Infix (চিহ্ন মাঝে) | `(A + B) * C` |
   | Prefix বা Polish (চিহ্ন আগে) | `* + A B C` |
   | Postfix বা Reverse Polish (চিহ্ন পরে) | `A B + C *` |

   - Postfix হিসাব করা আর infix থেকে postfix করা, দুটোতেই লাগে **stack**। সময় O(n)।
   - `-` ও `/`-এর বেলায়: (পরে তোলা) operator (আগে তোলা)।

   </blockquote>
   </details>

10. **In the breadth first search, which of the following should be used?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 848]*  
   (a) Stack  
   (b) Queue  
   (c) Heap  
   (d) Linked list

   answer: b — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Queue।** BFS-এ যে node আগে পাওয়া যায়, তাকে আগে দেখতে হয়। Queue ঠিক এভাবেই কাজ করে।

   **আগে বেসিকটা বুঝি**

   **Breadth First Search (BFS)** হলো graph ঘুরে দেখার একটি উপায়। পুকুরে ঢিল ফেললে ঢেউ যেমন আগে কাছে, পরে দূরে ছড়ায়, BFS-ও তেমন। শুরুর node থেকে আগে 1 ধাপ দূরের সবাই, তারপর 2 ধাপ দূরের সবাই।

   **Queue** হলো লাইনের মতো data structure: পেছনে ঢোকা, সামনে থেকে বের হওয়া। আগে এলে আগে যাওয়া, মানে FIFO।

   **এবার প্রশ্নটা সমাধান করি**

   BFS চলে এভাবে:

   - ধাপ ১: শুরুর node-কে "দেখা হয়েছে" চিহ্ন দিয়ে queue-তে রাখি।
   - ধাপ ২: সামনের node বের করি। তার যেসব প্রতিবেশী এখনও দেখা হয়নি, তাদের চিহ্ন দিয়ে পেছনে দাঁড় করাই।
   - ধাপ ৩: Queue খালি না হওয়া পর্যন্ত ধাপ ২ চালাই।

   ধরুন S-এর প্রতিবেশী A ও B, আর A-র আরেক প্রতিবেশী C। S বের হলে লাইনে দাঁড়ায় A, B। তারপর A বের হলে C দাঁড়ায় B-এর **পেছনে**। তাই কাছের B আগে দেখা হয়, দূরের C পরে। Order: S, A, B, C।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stack হলে C শেষে ঢুকে B-এর আগেই বের হয়ে যেত। তাতে search গভীরে চলে যায়, সেটাই DFS।
   - (c) Heap দেয় সবচেয়ে ছোট বা বড় মান, আগে আসা মান নয়। কাজে লাগে Dijkstra ও Prim-এ।
   - (d) Linked list দিয়ে graph জমা রাখা যায় (adjacency list), এমনকি queue-ও বানানো যায়। কিন্তু BFS-এর order ঠিক করে queue-এর নিয়ম।

   **পরীক্ষার জন্য মনে রাখুন**

   | | BFS | DFS |
   |---|---|---|
   | Data structure | Queue | Stack বা recursion |
   | চলার ধরন | level ধরে ধরে | এক পথে গভীরে, তারপর ফেরা |
   | Weight ছাড়া graph-এ shortest path | দেয় | নিশ্চিত নয় |
   | সময় (adjacency list) | O(V + E) | O(V + E) |
   | Tree-তে মিল | level-order | preorder, inorder, postorder |

   </blockquote>
   </details>

11. **Which one of the following is an application of Stack Data Structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) Managing function calls  
   (b) The stock span problem  
   (c) Arithmetic expression evaluation  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All of the above।** তিনটি কাজেই "শেষে আসা জিনিস আগে লাগবে", তাই তিনটিতেই stack ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   **Stack** হলো থালার গাদার মতো data structure। শেষে রাখা জিনিস আগে তোলা হয়। এই নিয়মকে বলে LIFO (Last In First Out)। উপরে রাখা = push, উপর থেকে তোলা = pop।

   কোনো কাজে stack লাগবে কি না বুঝতে একটি প্রশ্ন করুন: "সবচেয়ে নতুন জিনিসটাই কি আগে দরকার?" উত্তর হ্যাঁ হলে stack।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১, **function call:** `main` ডাকল `f`-কে, `f` ডাকল `g`-কে। শেষে ডাকা `g` আগে শেষ হবে, তারপর `f`। তাই প্রতিটি call-এর তথ্য **call stack**-এ রাখা হয়।
   - ধাপ ২, **arithmetic expression:** `2 3 4 * +`-এ `*` পেলে লাগে শেষে পড়া দুটি সংখ্যা, 3 আর 4। তাই সংখ্যা রাখা হয় stack-এ।
   - ধাপ ৩, **stock span problem:** একটি share-এর আজকের দাম পরপর কত দিন ধরে (আজসহ) আগের দামের সমান বা বেশি, সেটাই আজকের **span**। যেমন:

   | দিন | 1 | 2 | 3 | 4 | 5 |
   |---|---|---|---|---|---|
   | দাম | 100 | 80 | 60 | 70 | 75 |
   | Span | 1 | 1 | 1 | 2 | 3 |

   দিন 5-এর দাম 75। পেছনে গেলে 70 আর 60 ছোট, কিন্তু 80 বড়, তাই থামলাম। দিন 3, 4, 5 মিলে span = 3। বারবার পেছনে না হেঁটে stack-এ শুধু দরকারি আগের দিনগুলো রাখা হয়। প্রতিটি দিন একবার push আর বড়জোর একবার pop হয়, তাই মোট সময় O(n)।

   তিনটিই stack-এর কাজ, তাই উত্তর (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Function call সামলানো ঠিক, কিন্তু একা এটা অসম্পূর্ণ উত্তর।
   - (b) Stock span-ও ঠিক, তবে বাকি দুটি বাদ পড়ে যায়।
   - (c) Expression হিসাবও ঠিক, একইভাবে অসম্পূর্ণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack-এর ব্যবহার: recursion, undo/redo, back button, bracket মেলানো, infix থেকে postfix, DFS, backtracking (maze, N-Queens)।
   - Queue-এর ব্যবহার: BFS, CPU scheduling, printer-এর লাইন, buffer।
   - Stock span আর next greater element একই ধাঁচের সমস্যা, দুটোই stack দিয়ে O(n)-এ হয়।

   </blockquote>
   </details>

12. **The minimum number of stacks needed to implement a queue is** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 900], [Combined Bank Officer (IT) 2024 NPU PreliAna 123], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 506 (ET: ANZA)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2।** একটি stack-এ রাখলে order উল্টে যায়; আরেকটি stack-এ ঢাললে আবার সোজা হয়। তাই দুটি stack লাগে।

   **আগে বেসিকটা বুঝি**

   - **Stack**: শেষে ঢোকা জিনিস আগে বের হয় (LIFO)। থালার গাদার মতো।
   - **Queue**: আগে ঢোকা জিনিস আগে বের হয় (FIFO)। Ticket-এর লাইনের মতো।

   আমরা চাই বাইরে থেকে queue-এর মতো আচরণ, কিন্তু ভেতরে ব্যবহার করব শুধু stack। Queue-তে ঢোকানোকে বলে **enqueue**, বের করাকে **dequeue**।

   **এবার প্রশ্নটা সমাধান করি**

   1, 2, 3 পরপর ঢোকাই। Queue হলে আগে 1 বের হওয়ার কথা।

   ![s1-এ 3, 2, 1 উপর থেকে নিচে; s2-তে ঢালার পর 1 উপরে চলে আসে](images/data-structure-queue-two-stacks-0012.svg)
   *সবুজ 1-কে অনুসরণ করুন: s1-এ সবার নিচে, s2-তে সবার উপরে।*

   - ধাপ ১: তিনটিই `s1`-এ push করি। 1 পড়ে যায় সবার নিচে, তাই সরাসরি তোলা যায় না।
   - ধাপ ২: `s1` থেকে একটা একটা করে তুলে `s2`-তে রাখি। আগে যায় 3, তারপর 2, শেষে 1। এখন 1 উপরে।
   - ধাপ ৩: `s2` থেকে pop করি। বের হলো 1, মানে যে আগে ঢুকেছিল সে-ই। Queue হয়ে গেল।
   - ধাপ ৪: পরের dequeue-তে `s2` থেকে সরাসরি 2 পাওয়া যাবে। `s2` খালি হলে তবেই আবার `s1` থেকে ঢালতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1: একটি stack-এ নিচের element-এ পৌঁছাতে উপরেরগুলো কোথাও সরিয়ে রাখতে হয়, সেই জায়গা নেই। Recursion দিয়ে একটি stack-এ করা যায় বটে, কিন্তু তখন computer-এর call stack-ই চুপিচুপি দ্বিতীয় stack হয়ে কাজ করে।
   - (c) 3 আর (d) 4 দিয়েও করা যায়, কিন্তু প্রশ্নে চেয়েছে **minimum**, মানে সবচেয়ে কম।

   **পরীক্ষার জন্য মনে রাখুন**

   | পদ্ধতি | Enqueue | Dequeue |
   |---|---|---|
   | উপরের পদ্ধতি (dequeue-এর সময় ঢালা) | O(1) | গড়ে O(1), সবচেয়ে খারাপ হলে O(n) |
   | Enqueue-এর সময়ই সাজিয়ে রাখা | O(n) | O(1) |

   - গড়ে O(1) কেন: প্রতিটি element জীবনে একবারই `s1` থেকে `s2`-তে যায়। একে বলে **amortized O(1)**।
   - উল্টো প্রশ্ন, queue দিয়ে stack বানাতে কয়টি queue লাগে? MCQ-তে প্রচলিত উত্তর **2**। তবে একটি queue বারবার ঘুরিয়েও করা যায়।

   </blockquote>
   </details>

13. **In data structure use recursion?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Stack

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Stack।** Recursion-এর প্রতিটি অসমাপ্ত call একটি stack-এ জমা থাকে, তাই recursion চলে stack-এর উপর।

   **আগে বেসিকটা বুঝি**

   **Recursion** মানে function নিজেই নিজেকে ডাকে। থামার জন্য একটি শর্ত থাকে, তার নাম **base case**। নিচের function-টি দেখুন:

   ```c
   void count(int n) {
       if (n == 0) return;
       count(n - 1);
       printf("%d ", n);
   }
   ```

   - `if (n == 0) return;` হলো থামার শর্ত।
   - `count(n - 1);` মানে আগে ছোট সংখ্যার কাজ শেষ করো।
   - `printf` চলে তার **পরে**, যখন ভেতরের call ফিরে আসে।

   **Stack** হলো থালার গাদা: শেষে রাখা জিনিস আগে তোলা হয় (LIFO)। প্রতিটি call-এর তথ্য (parameter, local variable, ফেরার address) এক প্যাকেটে ভরে এই গাদায় রাখা হয়। প্যাকেটটির নাম **stack frame**।

   **এবার প্রশ্নটা সমাধান করি**

   `count(3)` ডাকলে:

   | ধাপ | কী হলো | অপেক্ষায় থাকা call (ডান দিকে top) | Output |
   |---|---|---|---|
   | ১ | `count(3)` ডাকল `count(2)`-কে | 3 | |
   | ২ | `count(2)` ডাকল `count(1)`-কে | 3, 2 | |
   | ৩ | `count(1)` ডাকল `count(0)`-কে | 3, 2, 1 | |
   | ৪ | `count(0)` ফিরে এল, এবার 1-এর print | 3, 2 | 1 |
   | ৫ | 2-এর print | 3 | 1 2 |
   | ৬ | 3-এর print | খালি | 1 2 3 |

   `count(3)` আগে শুরু হয়েও শেষ হলো সবার পরে। শেষে আসা আগে যাচ্ছে, এটাই stack।

   **পরীক্ষার জন্য মনে রাখুন**

   - Recursion → **stack**; DFS → **stack**; BFS → **queue**।
   - এই stack-এর নাম **call stack** বা runtime stack।
   - Base case না থাকলে frame জমতেই থাকে, শেষে হয় **stack overflow**।
   - বাড়তি memory লাগে recursion যত গভীর তত, মানে O(depth)।
   - যেকোনো recursive algorithm নিজের বানানো stack দিয়ে recursion ছাড়াও লেখা যায়।

   </blockquote>
   </details>

14. **What is the prefix conversion of the expression \text{A}+(\text{B}-\text{C})*\text{D}?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** +\text{A}*-\text{BCD}

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: + A * − B C D।** যে অংশের হিসাব আগে হয়, সেটা আগে বদলাই, তারপর বাইরের দিকে যাই।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের `\text{A}` লেখাটা ছাপার চিহ্নমাত্র, আসলে শুধু A। তাই expression-টি হলো `A + (B - C) * D`।

   - A, B, C, D হলো **operand** (যাদের নিয়ে হিসাব)।
   - `+`, `-`, `*` হলো **operator** (হিসাবের চিহ্ন)।

   একই হিসাব তিনভাবে লেখা যায়, শুধু operator-এর জায়গা বদলায়:

   | নাম | Operator কোথায় | A আর B-এর যোগ |
   |---|---|---|
   | Infix | মাঝখানে | `A + B` |
   | **Prefix** | আগে | `+ A B` |
   | Postfix | পরে | `A B +` |

   কোন হিসাব আগে হবে তার নিয়ম: আগে bracket, তারপর `*` ও `/`, শেষে `+` ও `-`।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আগে bracket: `(B - C)`। চিহ্ন সামনে আনলে হয় `- B C`। এই পুরোটাকে এখন একটি জিনিস X ধরুন।
   - ধাপ ২: বাকি রইল `A + X * D`। এখানে `*` আগে: `X * D` হয় `* X D`। X-এর জায়গায় মূল লেখা বসালে `* - B C D`।
   - ধাপ ৩: শেষে যোগ। `A + Y` হয় `+ A Y`, যেখানে Y হলো `* - B C D`। ফল: **`+ A * - B C D`**।

   মিলিয়ে দেখি A = 1, B = 5, C = 3, D = 4 দিয়ে। মূল expression: 1 + (5 − 3) × 4 = 9। Prefix-এ: `- 5 3` = 2, `* 2 4` = 8, `+ 1 8` = 9। মিলে গেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `A + (B - C) * D`: prefix `+ A * - B C D`, postfix `A B C - D * +`।
   - তিন রূপেই A, B, C, D-র order একই থাকে, শুধু operator সরে।
   - Prefix ও postfix-এ bracket লাগে না।
   - Prefix-এর আরেক নাম **Polish notation**, postfix-এর নাম **Reverse Polish notation**।
   - Prefix-এর প্রথম চিহ্ন হলো যে হিসাব সবার **শেষে** হয়, এখানে `+`। Option বাদ দিতে এটা দারুণ কাজে লাগে।

   </blockquote>
   </details>

15. **What is the prefix form of the expression A + (B - C) * D?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: + A * − B C D।** Prefix-এ প্রতিটি চিহ্ন তার দুই অংশের সামনে বসে; ছবি এঁকে পড়লেই উত্তরটা পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   আমরা লিখি `A + B`, চিহ্ন মাঝখানে। এর নাম infix। **Prefix** মানে চিহ্ন আগে: `+ A B`।

   `A + (B - C) * D`-তে হিসাবের order হলো: আগে bracket-এর `B - C`, তারপর `* D`, সবার শেষে `A +`।

   এই order-টা **expression tree** নামের ছবিতে আঁকা যায়। যে হিসাব সবার শেষে হয়, সেই চিহ্ন বসে সবার উপরে (root)। প্রতিটি চিহ্নের নিচে থাকে তার বাম ও ডান অংশ।

   ![A + (B - C) * D-এর expression tree: উপরে +, তার বামে A, ডানে *, তার নিচে - ও D](images/data-structure-expression-tree-0015.svg)
   *উপরের + সবার শেষে হিসাব হয়, নিচের − সবার আগে।*

   **এবার প্রশ্নটা সমাধান করি**

   Prefix পেতে tree পড়তে হয় **preorder**-এ: আগে নিজে, তারপর বাম দিক, তারপর ডান দিক।

   - ধাপ ১: উপর থেকে শুরু: `+`
   - ধাপ ২: তার বামে: `A`
   - ধাপ ৩: তার ডানে `*`
   - ধাপ ৪: `*`-এর বামে `-`, আর `-`-এর নিচে `B`, `C`
   - ধাপ ৫: `*`-এর ডানে `D`

   পরপর লিখলে: **`+ A * - B C D`**।

   ছবি ছাড়াও করা যায়: `(B - C)` → `- B C`, তারপর `* - B C D`, তারপর `+ A * - B C D`। একই উত্তর।

   **পরীক্ষার জন্য মনে রাখুন**

   - একই tree **preorder** পড়লে prefix, **postorder** (বাম, ডান, নিজে) পড়লে postfix: `A B C - D * +`।
   - **Inorder** পড়লে infix, তবে bracket নিজে বসাতে হয়।
   - Tree-তে operand থাকে সব সময় leaf-এ (একদম নিচে), operator থাকে ভেতরে।
   - Bracket-এর ভেতরের চিহ্ন tree-র নিচের দিকে যায়, কারণ তার হিসাব আগে হয়।
   - Infix থেকে postfix বা prefix করার algorithm-এ লাগে operator রাখার **stack**।

   </blockquote>
   </details>

16. **In which data structures is recursion used?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Stack।** Recursion-এ যেসব call শেষ হয়নি, সেগুলো stack-এ জমা থাকে।

   **আগে বেসিকটা বুঝি**

   **Recursion** হলো একটি function-এর নিজেকে ডাকা। প্রতিবার সে সমস্যাটা একটু ছোট করে, শেষে থামার শর্তে (**base case**) পৌঁছায়।

   **Stack** হলো এমন data structure, যেখানে শেষে রাখা জিনিস আগে বের হয় (LIFO)। যেমন বইয়ের গাদা।

   প্রশ্নের ভাষা একটু অস্পষ্ট, দুভাবে পড়া যায়:

   - **Recursion চালাতে** কোন data structure লাগে? উত্তর stack। পরীক্ষায় এটাই চাওয়া হয়।
   - কোন data structure-এর **উপর recursion লেখা সুবিধার**? তাহলে উত্তর হতো tree ও graph।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `f(3)` ডাকল `f(2)`-কে। `f(3)`-এর মান আর কোথায় ফিরতে হবে, সেটা stack-এ রাখা হলো (push)।
   - ধাপ ২: `f(2)` ডাকল `f(1)`-কে। `f(2)`-এর তথ্যও তার উপরে রাখা হলো।
   - ধাপ ৩: `f(1)` শেষ হতেই উপরের তথ্যটা তোলা হলো (pop), মানে `f(2)` আবার চালু।
   - ধাপ ৪: তারপর `f(3)`। শেষে রাখা আগে উঠল, ঠিক stack-এর নিয়মে।

   **দ্বিতীয় অর্থটাও জেনে রাখুন।** কিছু structure-এর গঠনটাই recursive, মানে ছোট অংশ দেখতে পুরোটার মতো:

   - **Tree**: প্রতিটি শাখাও একটি ছোট tree। তাই inorder, preorder, postorder সহজে recursion-এ লেখা যায়।
   - **Graph**: DFS সাধারণত recursion দিয়ে লেখে।
   - **Linked list**: প্রথম node বাদ দিলে বাকিটাও একটি list।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Recursion implement করতে কোন data structure?" → **stack**।
   - Tree-তে recursive traversal-এ stack-এর জায়গা লাগে O(h), h = tree-র height।
   - বেশি গভীর recursion → **stack overflow**।
   - Loop আর নিজের বানানো stack দিয়ে recursion বাদ দেওয়া যায়।

   </blockquote>
   </details>

17. **Which data structure allows insertion and deletion of elements from both ends?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 26 (ET: BIBM)]*  
   (a) Deque  
   (b) Queue  
   (c) Stack  
   (d) Linked list

   answer: a — Deque  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Deque।** Deque-এর দুই মাথাই খোলা; দুদিক দিয়েই ঢোকানো যায়, দুদিক দিয়েই বের করা যায়।

   **আগে বেসিকটা বুঝি**

   **Deque**-এর পুরো নাম **Double-Ended Queue**, উচ্চারণ "ডেক"। Double-ended মানে দুই মাথাওয়ালা।

   সাধারণ queue হলো একমুখী লাইন: পেছনে (rear) ঢোকা, সামনে (front) দিয়ে বের হওয়া। Deque-এ এই বাধা নেই।

   ![Deque: front ও rear দুই দিকেই insert ও delete-এর তীর](images/data-structure-deque-both-ends-0017.svg)
   *দুই পাশে দুটি করে তীর দেখুন: সবুজ মানে ঢোকা, লাল মানে বের হওয়া।*

   তাই deque-এর operation চারটি: `insertFront`, `insertRear`, `deleteFront`, `deleteRear`।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি option-এ কোন কোন মাথা খোলা, মিলিয়ে দেখি:

   | Structure | ঢোকে | বের হয় |
   |---|---|---|
   | Stack | শুধু top | শুধু top |
   | Queue | শুধু rear | শুধু front |
   | **Deque** | front ও rear | front ও rear |

   প্রশ্নে চাওয়া হয়েছে "insertion and deletion from **both ends**"। শুধু deque মেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Queue-তে এক মাথায় শুধু ঢোকা, অন্য মাথায় শুধু বের হওয়া।
   - (c) Stack-এ সব কাজ এক মাথায়, নাম top।
   - (d) Linked list-এ যেকোনো জায়গায় ঢোকানো ও মোছা যায়, মাঝখানেও। "দুই মাথা" এর পরিচয় নয়। Linked list দিয়ে বরং deque বানানো যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Input-restricted deque**: ঢোকানো এক মাথায়, বের করা দুই মাথায়।
   - **Output-restricted deque**: বের করা এক মাথায়, ঢোকানো দুই মাথায়।
   - একই মাথা ব্যবহার করলে deque হয় **stack**, দুই মাথা ভাগ করে ব্যবহার করলে হয় **queue**।
   - Doubly linked list বা circular array দিয়ে বানালে চারটি operation-ই O(1)।
   - **Dequeue** শব্দটি সাবধানে পড়ুন: কখনো deque বোঝায়, আবার queue থেকে element বের করাকেও বলে dequeue।

   </blockquote>
   </details>

18. **Find the output of the following prefix expression *+2-2 \text{ } 1/4 \text{ } 2+-531** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)]*  
   a) 2  
   b) 12  
   c) 10  
   d) 4

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 2।** ছাপায় হারানো একটি `-` চিহ্ন বসিয়ে হিসাব করলে expression-টির মান 2 হয়।

   **আগে বেসিকটা বুঝি**

   **Prefix** লেখায় চিহ্ন (operator) বসে তার দুই সংখ্যার **আগে**। `- 5 3` মানে 5 − 3 = 2। এর আরেক নাম Polish notation।

   **প্রশ্নের misprint:** ছাপা আছে `*+2-2 1/4 2+-531`। আলাদা করে লিখলে `* + 2 - 2 1 / 4 2 + - 5 3 1`। একটু গুনে দেখুন:

   - সংখ্যা: 2, 2, 1, 4, 2, 5, 3, 1 = 8টি
   - চিহ্ন: `*`, `+`, `-`, `/`, `+`, `-` = 6টি

   ঠিক expression-এ চিহ্ন থাকে সংখ্যার চেয়ে **একটি কম**, মানে 7টি থাকার কথা। অর্থাৎ একটি চিহ্ন হারিয়েছে। একই পরীক্ষার প্রশ্নটি অন্য জায়গায় পুরো ছাপা আছে, সেখানে `4 2`-এর আগে একটি `-` আছে:

   `* + 2 - 2 1 / - 4 2 + - 5 3 1`

   **এবার প্রশ্নটা সমাধান করি**

   একটি চিহ্নের ঠিক পরে দুটি সংখ্যা পেলেই হিসাব করে ফেলুন। ছবিতে নিচ থেকে উপরে দেখুন:

   ![Prefix expression-টির tree; বাম অংশের মান 3, ডান অংশের মান 2/3, উপরে ফল 2](images/data-structure-prefix-tree-0018.svg)
   *প্রতিটি চিহ্নের পাশে লেখা আছে ওই অংশের মান।*

   - ধাপ ১: `- 2 1` = 2 − 1 = 1, তাই `+ 2 1` = 3। এটা বাম অংশ।
   - ধাপ ২: `- 4 2` = 4 − 2 = 2। এটা ভাগের উপরের সংখ্যা।
   - ধাপ ৩: `- 5 3` = 2, তাই `+ 2 1` = 3। এটা ভাগের নিচের সংখ্যা।
   - ধাপ ৪: `/ 2 3` = 2/3। এটা ডান অংশ।
   - ধাপ ৫: `* 3 2/3` = 3 × 2/3 = **2**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 12 আর (c) 10: ঠিক করা expression থেকে এই মান আসে না।
   - (d) 4: পুরোনো উত্তরে এটাই ছিল। হারানো `-` না বসিয়ে `4 2`-এর 2 বাদ দিলে ভাগটা হয় 4/3, আর 3 × 4/3 = 4। কিন্তু প্রশ্নের একটি সংখ্যা ফেলে দেওয়া ঠিক নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Prefix হিসাব করতে stack নিয়ে **ডান থেকে বামে** পড়ুন, postfix **বাম থেকে ডানে**।
   - Prefix-এ আগে তোলা সংখ্যাটি বসে **বামে**; postfix-এ আগে তোলা সংখ্যাটি বসে **ডানে**।
   - যাচাই: দুই সংখ্যার operator হলে, operator-এর সংখ্যা = operand-এর সংখ্যা − 1।
   - n টি অংশের জন্য সময় O(n)।

   </blockquote>
   </details>

19. **Which Data structure is needed to convert infix notation to postfix notation?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) Branch  
   b) Tree  
   c) Queue  
   d) Stack

   answer: d — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Stack।** Infix থেকে postfix করার সময় operator-গুলোকে একটু অপেক্ষায় রাখতে হয়, আর সেই অপেক্ষার জায়গা হলো stack।

   **আগে বেসিকটা বুঝি**

   - **Infix**: চিহ্ন মাঝখানে, `A + B`। আমরা যেভাবে লিখি।
   - **Postfix**: চিহ্ন পরে, `A B +`। Computer-এর জন্য সুবিধার, কারণ bracket লাগে না।
   - **Operator** হলো `+`, `*` এর মতো চিহ্ন, **operand** হলো A, B।
   - **Precedence** মানে কোন চিহ্নের কাজ আগে হবে। `^` সবার আগে, তারপর `*` ও `/`, তারপর `+` ও `-`।
   - **Stack** হলো গাদা: শেষে রাখা জিনিস আগে তোলা হয় (LIFO)।

   **এবার প্রশ্নটা সমাধান করি**

   `A + B * C`-কে postfix করি। নিয়ম: operand পেলে সোজা output-এ। Operator পেলে stack-এ, তবে stack-এর উপরে যদি আরও জোরালো (বা সমান জোরের) চিহ্ন থাকে, আগে সেটাকে output-এ পাঠান।

   | পড়লাম | কাজ | Stack | Output |
   |---|---|---|---|
   | A | output-এ | খালি | A |
   | `+` | stack-এ রাখি | `+` | A |
   | B | output-এ | `+` | A B |
   | `*` | `*` বেশি জোরালো, তাই `+`-এর উপরে বসে | `+ *` | A B |
   | C | output-এ | `+ *` | A B C |
   | শেষ | উপর থেকে সব তুলি | খালি | A B C * + |

   ফল: `A B C * +`। দেখুন, `+` আগে এসেও অপেক্ষা করল, পরে আসা `*` আগে বের হলো। শেষে আসা আগে যাওয়া মানেই stack।

   Bracket থাকলে: `(` পেলে stack-এ রাখুন, `)` পেলে `(` না আসা পর্যন্ত চিহ্ন তুলে output-এ দিন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Branch কোনো data structure-ই নয়। Tree-র শাখাকে branch বলে, আর program-এর শর্তভিত্তিক পথকেও।
   - (b) Tree: expression tree-কে postorder পড়লে postfix পাওয়া যায়, তবে প্রচলিত conversion algorithm চলে stack দিয়ে।
   - (c) Queue আগে আসা চিহ্ন আগে ছাড়ত, তাহলে `+` বের হতো `*`-এর আগে। ফল ভুল হতো।

   **পরীক্ষার জন্য মনে রাখুন**

   - এই পদ্ধতির নাম **shunting-yard algorithm**, বানিয়েছেন Edsger Dijkstra।
   - Conversion-এর সময় stack-এ থাকে **operator**; postfix হিসাবের সময় থাকে **operand**।
   - `(A + B) * C` → `A B + C *`; `A + B * C` → `A B C * +`।
   - সময় O(n)।

   </blockquote>
   </details>

20. **Find the value of the following prefix expression: * + 2 - 2 1 / - 4 2 + - 5 3 1** *[NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   (a) 2  
   (b) 12  
   (c) 10  
   (d) 4

   answer: a — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 2।** বাম অংশের মান 3, ডান অংশের মান 2/3, আর দুটো গুণ করলে 2।

   **আগে বেসিকটা বুঝি**

   **Prefix** মানে চিহ্ন আগে, সংখ্যা পরে। `* X Y` মানে X × Y, আর `- 4 2` মানে 4 − 2। এর আরেক নাম Polish notation।

   `* + 2 - 2 1 / - 4 2 + - 5 3 1`-এর প্রথম চিহ্ন `*`। তাই পুরোটা হলো (একটি অংশ) × (আরেকটি অংশ):

   - বাম অংশ: `+ 2 - 2 1`
   - ডান অংশ: `/ - 4 2 + - 5 3 1`

   ![Prefix expression-টির tree; বাম অংশের মান 3, ডান অংশের মান 2/3, উপরে ফল 2](images/data-structure-prefix-tree-0018.svg)
   *নিচের সংখ্যা থেকে উপরে উঠতে উঠতে হিসাব মেলান।*

   **এবার প্রশ্নটা সমাধান করি**

   হাতে হিসাব:

   - বাম: 2 + (2 − 1) = 3
   - ডান: (4 − 2) / ((5 − 3) + 1) = 2/3
   - গুণ: 3 × 2/3 = **2**

   Computer এটা করে stack দিয়ে (শেষে রাখা সংখ্যা আগে তোলা হয়)। **ডান থেকে বামে** পড়ে। সংখ্যা পেলে রাখে। চিহ্ন পেলে দুটি সংখ্যা তোলে, আগে তোলাটা বসায় বামে।

   | পড়ল | হিসাব | Stack (ডান দিকে top) |
   |---|---|---|
   | 1, 3, 5 | তিনটিই রাখে | 1, 3, 5 |
   | `-` | 5 − 3 = 2 | 1, 2 |
   | `+` | 2 + 1 = 3 | 3 |
   | 2, 4 | দুটোই রাখে | 3, 2, 4 |
   | `-` | 4 − 2 = 2 | 3, 2 |
   | `/` | 2 / 3 | 2/3 |
   | 1, 2 | দুটোই রাখে | 2/3, 1, 2 |
   | `-` | 2 − 1 = 1 | 2/3, 1 |
   | 2 | রাখে | 2/3, 1, 2 |
   | `+` | 2 + 1 = 3 | 2/3, 3 |
   | `*` | 3 × 2/3 = 2 | **2** |

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 12 আর (c) 10: ঠিক নিয়মে ভাগ করলে এই মান আসে না; চিহ্নের সঙ্গে ভুল সংখ্যা জুড়লে তবেই অন্য মান আসে।
   - (d) 4: ডান অংশে `- 4 2`-কে শুধু 4 ধরলে হয় 3 × 4/3 = 4। কিন্তু 4 থেকে 2 বিয়োগ করতে হবে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Prefix: **ডান থেকে বামে**, আগে তোলা সংখ্যা **বামে** বসে।
   - Postfix: **বাম থেকে ডানে**, আগে তোলা সংখ্যা **ডানে** বসে।
   - ভাগ এখানে সাধারণ গণিতের ভাগ। C-এর মতো integer ভাগ ধরলে 2/3 হতো 0, আর উত্তর option-এ থাকত না।
   - দুটোতেই লাগে একটি stack, সময় O(n)।

   </blockquote>
   </details>

21. **An example of a hierarchical data structure is ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 46 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) Array  
   (খ) Link list  
   (গ) Tree  
   (ঘ) Ring

   answer: গ — Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) Tree।** Tree-তে data থাকে উপর-নিচ স্তরে, ঠিক বংশতালিকার মতো।

   **আগে বেসিকটা বুঝি**

   **Hierarchical** মানে স্তরে স্তরে সাজানো: উপরে একজন, তার নিচে কয়েকজন, তাদের নিচে আরও কয়েকজন। যেমন অফিসে প্রধান, তাঁর নিচে manager, তাঁদের নিচে কর্মী।

   **Tree** এমনই একটি data structure। Computer-এর folder দেখলেই বোঝা যায়:

   ![Documents folder-এর নিচে Job ও Photos, তাদের নিচে CV, Admit ও Eid](images/data-structure-folder-tree-0021.svg)
   *উপর থেকে নিচে তিনটি স্তর দেখুন।*

   - **Root** = একদম উপরের node। এর উপরে কেউ নেই।
   - **Parent** ও **child** = ঠিক উপরের আর ঠিক নিচের node। Job-এর parent হলো Documents।
   - **Leaf** = যার কোনো child নেই, যেমন CV।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Data structure দুই রকম। **Linear**: একটার পর একটা, এক লাইনে। **Non-linear**: একটার সঙ্গে কয়েকটা জোড়া থাকতে পারে।
   - ধাপ ২: স্তর বানাতে একটির নিচে কয়েকটি বসাতে হয়, তাই লাগবে non-linear structure।
   - ধাপ ৩: Option-এর মধ্যে parent-child সম্পর্ক আছে শুধু tree-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Array হলো পাশাপাশি এক সারি ঘর। এটা linear, উপর-নিচ নেই।
   - (খ) Link list-ও linear। প্রতিটি node শুধু পরের node-এর ঠিকানা জানে।
   - (ঘ) Ring হলো গোল হয়ে জোড়া থাকা, শেষেরটা আবার প্রথমটার সঙ্গে যুক্ত। এতে কেউ উপরে বা নিচে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Linear | Non-linear |
   |---|---|
   | Array, linked list, stack, queue | Tree, graph |

   - n টি node-এর tree-তে edge থাকে ঠিক **n − 1**টি। ছবিতে 6টি node, 5টি দাগ।
   - Root ছাড়া প্রতিটি node-এর parent ঠিক একজন।
   - Tree-তে কোনো cycle (ঘুরে একই জায়গায় ফেরার পথ) থাকে না।
   - Hierarchical database ও HTML DOM-ও tree-র মতো সাজানো।

   </blockquote>
   </details>

22. **Which of the following data structures follows the LIFO principle?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 46 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) stack  
   (খ) Linked list  
   (গ) Queue  
   (ঘ) Graph

   answer: ক — stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) stack।** Stack-এ সবার শেষে রাখা element-টাই সবার আগে বের হয়।

   **আগে বেসিকটা বুঝি**

   **LIFO** = Last In First Out। Last In মানে শেষে ঢুকেছে, First Out মানে আগে বের হবে।

   টেবিলে বইয়ের গাদা ভাবুন। নতুন বই রাখেন উপরে। একটা নিতে হলে উপরেরটাই আগে নেন। **Stack** ঠিক এভাবে চলে। এর একটাই খোলা মুখ, **top**। Top-এ রাখাকে বলে **push**, তোলাকে বলে **pop**।

   **এবার প্রশ্নটা সমাধান করি**

   | কাজ | Stack (ডান দিকে top) | বের হলো |
   |---|---|---|
   | push(10) | 10 | |
   | push(20) | 10, 20 | |
   | push(30) | 10, 20, 30 | |
   | pop() | 10, 20 | 30 |
   | pop() | 10 | 20 |

   30 শেষে ঢুকেছিল, আগে বের হলো। তাই LIFO নিয়ম মানে stack।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Linked list-এ শুরু, মাঝখান বা শেষ, যেকোনো জায়গায় কাজ করা যায়। তবে linked list দিয়ে stack বানানো যায়, যদি শুধু এক মাথা ব্যবহার করেন।
   - (গ) Queue চলে FIFO নিয়মে: আগে এলে আগে যাওয়া।
   - (ঘ) Graph হলো node আর edge-এর জাল। কে আগে বের হবে, এমন নিয়ম এতে নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack = LIFO = FILO; Queue = FIFO = LILO।
   - Deque দুই মাথাতেই কাজ করে; priority queue-তে যার priority বেশি সে আগে যায়।
   - ভরা stack-এ push = **overflow**; খালি stack-এ pop = **underflow**।
   - মনে রাখার ছবি: stack = থালার গাদা, queue = ticket-এর লাইন।

   </blockquote>
   </details>

23. **A stack is also called-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) Last in First Out  
   (খ) First in Last Out  
   (গ) Last In Last Out  
   (ঘ) First in Frist Out

   answer: ক — Last in First Out  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Last in First Out।** Stack-এর আরেক নাম LIFO, কারণ শেষে ঢোকা element আগে বের হয়।

   **আগে বেসিকটা বুঝি**

   **Stack** হলো একমুখী বাক্সের মতো data structure। ঢোকানো (**push**) আর বের করা (**pop**), দুটোই হয় এক মুখ দিয়ে। মুখটির নাম **top**।

   একটি সরু কৌটায় তিনটি বল ফেলুন: লাল, নীল, সবুজ। এবার বের করতে গেলে আগে পাবেন সবুজ, কারণ সেটাই উপরে। লাল বের হবে সবার শেষে।

   **মনে রাখার সহজ উপায়**

   নামটা দুই ভাগে পড়ুন:

   - **Last In** = সবুজ বল শেষে ঢুকেছে
   - **First Out** = সবুজ বল আগে বের হলো

   একই ঘটনা লাল বলের দিক থেকে বললে হয় First In Last Out (FILO)। তাই LIFO আর FILO আসলে একই নিয়মের দুই নাম।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) First in Last Out অর্থের দিক থেকে ঠিক, stack-এর আরেক নামও বটে। কিন্তু বই ও পরীক্ষায় প্রচলিত নাম LIFO, তাই উত্তর (ক)।
   - (গ) Last In Last Out মানে শেষে এলে শেষে যাওয়া। সেটা queue-এর আচরণ।
   - (ঘ) First in First Out হলো queue-এর নিয়ম। প্রশ্নে "Frist" বানানটি ছাপার ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack: LIFO বা FILO। Queue: FIFO বা LILO।
   - Stack-এর আরও নাম: pile, push-down list।
   - push, pop, peek প্রতিটি O(1)।
   - LIFO আর FILO দুটোই option-এ থাকলে **LIFO** বাছুন।

   </blockquote>
   </details>

24. **What is postfix expression of the string, a+(b-c)*d?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988]*  
   a) abc-d*+  
   b) abcd - *+  
   c) ad* bc -  
   d) abc – d+*

   answer: a — abc-d*+  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) abc-d*+।** আগে bracket-এর বিয়োগ, তারপর গুণ, শেষে যোগ; এই order-এ চিহ্নগুলো পেছনে বসালেই উত্তর।

   **আগে বেসিকটা বুঝি**

   **Postfix** মানে চিহ্ন (operator) বসে দুই অংশের **পরে**। `x + y` হয় `x y +`। এর আরেক নাম Reverse Polish notation।

   `a+(b-c)*d`-তে কোন হিসাব কখন হয়:

   - আগে bracket: `b - c`
   - তারপর গুণ: তার সঙ্গে `* d`
   - শেষে যোগ: `a +`

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `(b - c)` → `bc-`। এটাকে একটি জিনিস ধরুন, নাম X।
   - ধাপ ২: `X * d` → `X d *` → `bc-d*`। এটাকে ধরুন Y।
   - ধাপ ৩: `a + Y` → `a Y +` → **`abc-d*+`**।

   সংখ্যা বসিয়ে যাচাই করি: a = 1, b = 5, c = 3, d = 4। মূল expression = 1 + (5 − 3) × 4 = 9। Postfix `1 5 3 - 4 * +`: 5 − 3 = 2, তারপর 2 × 4 = 8, তারপর 1 + 8 = 9। মিলেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `abcd - *+` মানে a + b × (c − d)। এখানে বিয়োগ হয়ে গেছে c আর d-এর মধ্যে।
   - (c) `ad* bc -` শেষে দুটি আলাদা মান রেখে দেয়, a × d আর b − c। এদের জোড়ার কোনো চিহ্ন নেই, তাই expression অসম্পূর্ণ।
   - (d) `abc – d+*` মানে a × ((b − c) + d)। এখানে যোগ হয়ে গেছে গুণের আগে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Infix | Postfix | Prefix |
   |---|---|---|
   | a + (b − c) * d | `abc-d*+` | `+a*-bcd` |
   | (a + b) * c | `ab+c*` | `*+abc` |
   | a + b * c | `abc*+` | `+a*bc` |

   - অক্ষরের order তিন রূপেই এক থাকে: a, b, c, d। অক্ষরের order বদলে গেলে (যেমন option c) সেই option আগেই বাদ।
   - Postfix-এর **শেষ** চিহ্ন হলো যে হিসাব সবার শেষে হয়, এখানে `+`।
   - Computer এই conversion করে operator রাখার **stack** দিয়ে।

   </blockquote>
   </details>

25. **Which of the following data structures can be used both as Stack and Queue?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 945]*  
   a. Vector  
   b. Hash Table  
   c. Deque  
   d. Binary Search Tree

   answer: c — Deque  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Deque।** Deque-এর দুই মাথাই খোলা, তাই ইচ্ছামতো stack-এর মতোও চালানো যায়, queue-এর মতোও।

   **আগে বেসিকটা বুঝি**

   - **Stack**: ঢোকা আর বের হওয়া **একই** মাথায়। শেষে এলে আগে যায় (LIFO)।
   - **Queue**: এক মাথায় ঢোকা, **অন্য** মাথায় বের হওয়া। আগে এলে আগে যায় (FIFO)।
   - **Deque** (Double-Ended Queue, উচ্চারণ "ডেক"): সামনে (front) ও পেছনে (rear), দুই মাথাতেই ঢোকানো ও বের করা যায়।

   ![Deque: front ও rear দুই দিকেই insert ও delete-এর তীর](images/data-structure-deque-both-ends-0017.svg)
   *চারটি কাজের মধ্যে কোন দুটি বেছে নেবেন, তার উপর নির্ভর করে এটি stack হবে নাকি queue।*

   **এবার প্রশ্নটা সমাধান করি**

   1, 2, 3 পরপর rear-এ ঢোকালাম। Deque এখন 1, 2, 3।

   | কীভাবে চালাই | আগে বের হয় | আচরণ |
   |---|---|---|
   | Rear-এ ঢুকাই, **rear** থেকেই বের করি | 3 (শেষে ঢোকা) | Stack |
   | Rear-এ ঢুকাই, **front** থেকে বের করি | 1 (আগে ঢোকা) | Queue |

   একই deque, শুধু বের করার মাথা বদলে দুই রকম আচরণ পেলাম।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Vector হলো এমন array, যা দরকারে বড় হয়। শেষে ঢোকানো-বের করা দ্রুত, তাই stack হিসেবে চলে। কিন্তু সামনে থেকে একটা বের করলে বাকি সবাইকে এক ঘর সরাতে হয়, O(n)। তাই queue হিসেবে ভালো নয়।
   - (b) Hash Table key ধরে মান খুঁজে দেয়। কে আগে ঢুকেছে সেই order রাখে না।
   - (d) Binary Search Tree মান ছোট-বড় হিসেবে সাজায়, ঢোকার order হিসেবে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - C++-এ `std::stack` ও `std::queue` ভেতরে সাধারণত `std::deque`-ই ব্যবহার করে (default)।
   - Input-restricted deque: ঢোকানো এক মাথায়। Output-restricted deque: বের করা এক মাথায়।
   - Deque বানানো যায় doubly linked list বা circular array দিয়ে; দুই মাথার কাজই O(1)।
   - অন্য ব্যবহার: sliding window maximum, palindrome পরীক্ষা।

   </blockquote>
   </details>

26. **In a shop, customers are provided the service as a first come first serve policy. But some special customers can be served at any time based on their importance. Which data structure most fits this scenario?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 84 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 917], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 941]*  
   a. Stack  
   b. Queue  
   c. Priority Queue  
   d. Dequeue

   answer: c — Priority Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Priority Queue।** সাধারণ customer আসার order-এ সেবা পায়, কিন্তু গুরুত্বপূর্ণ কেউ এলে সে আগে যায়; এটাই priority queue-এর নিয়ম।

   **আগে বেসিকটা বুঝি**

   - সাধারণ **queue**: যে আগে আসে, সে আগে যায় (FIFO)। কেউ লাইন ভাঙতে পারে না।
   - **Priority queue**: প্রত্যেকের সঙ্গে একটি গুরুত্বের মান থাকে, তার নাম **priority**। যার priority বেশি, সে আগে বের হয়, যখনই আসুক।

   হাসপাতালের emergency বিভাগ ভালো উদাহরণ। সাধারণ রোগী লাইনে থাকে, কিন্তু মারাত্মক আহত কেউ এলে ডাক্তার তাকেই আগে দেখেন।

   **এবার প্রশ্নটা সমাধান করি**

   দোকানে দুটি নিয়ম একসঙ্গে চলছে:

   ![আসার order A, B, C, V; সেবা পাওয়ার order V, A, B, C](images/data-structure-priority-queue-shop-0026.svg)
   *সবুজ V বিশেষ customer: শেষে এসেও আগে সেবা পেল।*

   - ধাপ ১: A, B, C সাধারণ customer, সবার priority সমান। তাই তারা আসার order-এ সেবা পায়, "first come first serve"।
   - ধাপ ২: V বিশেষ customer, priority বেশি। এসেই সবার আগে চলে যায়, "based on importance"।
   - ধাপ ৩: দুই নিয়মই একসঙ্গে সামলাতে পারে শুধু priority queue।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stack-এ শেষে আসা জন আগে সেবা পেত। তাহলে আগে আসা সাধারণ customer বসেই থাকত।
   - (b) Queue প্রথম নিয়মটা মানে, কিন্তু বিশেষ customer-কে সামনে আনতে পারে না।
   - (d) Dequeue এখানে deque (দুই মাথার queue)। কাউকে সামনে ঢোকানো যায়, কিন্তু কার গুরুত্ব কত তা সে বোঝে না। কয়েকজন বিশেষ customer এলে তাদের মধ্যে কে আগে, সেটাও ঠিক করতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Priority queue সাধারণত **binary heap** দিয়ে বানানো হয়। ঢোকানো ও বের করা O(log n), শুধু সবার আগেরটা দেখা O(1)।
   - বড় মান আগে চাইলে max-heap, ছোট মান আগে চাইলে min-heap।
   - সমান priority-তে আসার order রাখতে চাইলে heap-এ আসার নম্বরও সঙ্গে রাখতে হয়, নিজে থেকে এটা নিশ্চিত থাকে না।
   - ব্যবহার: priority scheduling, Dijkstra, Prim, Huffman coding।

   </blockquote>
   </details>

27. **Suppose you are implementing a Queue of size N using a non-circular linked list having a front and a rear pointer as shown in the figure. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. Which one of the following is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively on this data structure?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 175 (ET: N/A)]*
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
   <blockquote>

   **সঠিক উত্তর: (b) \theta(1), \theta(n)।** Head-এ নতুন node বসানো এক মুহূর্তের কাজ, কিন্তু tail মুছতে গেলে শুরু থেকে প্রায় পুরো list হাঁটতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Linked list** = অনেকগুলো **node**, একটির সঙ্গে আরেকটি জোড়া। প্রতিটি node-এ থাকে একটি মান আর **পরের** node-এর ঠিকানা (`next` pointer)।
   - **Singly** = শুধু সামনে যাওয়া যায়, পেছনে ফেরার ঠিকানা নেই। **Non-circular** = শেষ node-এর পরে কিছু নেই (NULL)।
   - **head** প্রথম node দেখায়, **tail** শেষ node দেখায়।
   - **Enqueue** = ঢোকানো, **dequeue** = বের করা।
   - `\theta(1)` মানে element যতই হোক, সময় একই। `\theta(n)` মানে element দ্বিগুণ হলে সময়ও প্রায় দ্বিগুণ।

   খেয়াল করুন, এই প্রশ্নে নিয়মটা উল্টো: ঢোকে **head**-এ, বের হয় **tail** থেকে।

   **এবার প্রশ্নটা সমাধান করি**

   **Enqueue (head-এ):**

   - ধাপ ১: নতুন node বানিয়ে তার `next`-এ পুরোনো head বসাই।
   - ধাপ ২: head-কে নতুন node-এ আনি। শেষ। List লম্বা হোক বা ছোট, কাজ এটুকুই। তাই $\theta(1)$।

   **Dequeue (tail থেকে):**

   ![A, B, C, D-র singly linked list; D মুছতে হলে head থেকে হেঁটে C-তে আসতে হয়](images/data-structure-singly-list-delete-tail-0027.svg)
   *লাল D মুছতে হবে, কিন্তু বদলাতে হবে সবুজ C-কে।*

   - ধাপ ১: D মুছলে C হবে নতুন শেষ node। তাই C-এর `next`-এ NULL বসাতে হবে।
   - ধাপ ২: tail থেকে D পাই, কিন্তু D জানে না তার আগে কে আছে।
   - ধাপ ৩: তাই head থেকে A, B, C করে হেঁটে আসতে হয়। n টি node হলে প্রায় n ধাপ। তাই $\theta(n)$।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) দুটোই $\theta(1)$ হতো যদি tail-এ ঢোকাতাম আর head থেকে বের করতাম, কিংবা list-টা doubly হতো।
   - (c) খরচ দুটি উল্টে গেছে। Head-এ বসাতে হাঁটতে হয় না।
   - (d) Enqueue-তে কোনো হাঁটা নেই, তাই $\theta(n)$ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Singly linked list (head ও tail দুটোই আছে) | সময় |
   |---|---|
   | Head-এ ঢোকানো | O(1) |
   | Tail-এ ঢোকানো | O(1) |
   | Head মোছা | O(1) |
   | Tail মোছা | **O(n)** |

   - তাই ভালো queue বানাতে **tail-এ ঢোকান, head থেকে বের করুন**।
   - Doubly linked list-এ আগের node-এর ঠিকানাও থাকে, তাই tail মোছাও O(1)।
   - প্রশ্নটি GATE CSE 2018-এর, উত্তর সেখানেও এটাই।

   </blockquote>
   </details>

28. **What will be the state of a queue after executing the following operation?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)]*  
   push(1), push(2), pop(), push(4), push(5), pop()  
   a) 2, 5  
   b) 2, 4  
   c) 4, 5  
   d) 1, 4

   answer: c — 4, 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 4, 5।** Queue থেকে আগে আসা 1 আর 2 বের হয়ে যায়, থেকে যায় 4 আর 5।

   **আগে বেসিকটা বুঝি**

   **Queue** হলো লাইনের মতো data structure। নতুনরা দাঁড়ায় পেছনে (**rear**), বের হয় সামনের জন (**front**)। আগে এলে আগে যাওয়া, মানে FIFO।

   প্রশ্নে `push` আর `pop` লেখা আছে। এগুলো stack-এর পরিচিত শব্দ, তবে প্রশ্নে বলা আছে **queue**। তাই এখানে:

   - `push(x)` = x-কে লাইনের পেছনে দাঁড় করানো (enqueue)
   - `pop()` = লাইনের সামনের জনকে বের করা (dequeue)

   **এবার প্রশ্নটা সমাধান করি**

   | কাজ | Queue (বামে front) | বের হলো |
   |---|---|---|
   | push(1) | 1 | |
   | push(2) | 1, 2 | |
   | pop() | 2 | 1 |
   | push(4) | 2, 4 | |
   | push(5) | 2, 4, 5 | |
   | pop() | 4, 5 | 2 |

   শেষে queue-তে আছে **4, 5**। দুটি pop আগে আসা দুজনকে নিয়ে গেছে, 1 আর 2।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2, 5: 2 তো দ্বিতীয় pop-এ বের হয়ে গেছে।
   - (b) 2, 4: 5-কে এখনও কেউ বের করেনি, আর 2 আছে ধরা ভুল।
   - (d) 1, 4: এটা **stack**-এর উত্তর, যেখানে প্রতিবার সবচেয়ে নতুনটা বের হয় (আগে 2, পরে 5)।

   **পরীক্ষার জন্য মনে রাখুন**

   - একই operation: queue হলে থাকে **4, 5**, stack হলে থাকে **1, 4**। দুটো প্রশ্নই পরীক্ষায় এসেছে, তাই আগে দেখুন কোনটা চেয়েছে।
   - Queue-এর shortcut: যতটি pop, শুরু থেকে ততটি element কেটে দিন। এখানে 1, 2, 4, 5 থেকে প্রথম দুটি কাটলে থাকে 4, 5। (মাঝপথে queue খালি থাকা অবস্থায় pop না হলে এটা চলে।)
   - Queue-এর আসল শব্দ enqueue ও dequeue; stack-এর push ও pop।

   </blockquote>
   </details>

29. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 184 (ET: N/A)]*  
   a) \theta(n)  
   b) \theta(n \log n)  
   c) \theta(1)  
   d) \theta(n^2)

   answer: d — \theta(n^2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) \theta(n^2)।** প্রতিটি নতুন element-এর ঠিক জায়গা খুঁজতে list-এর শুরু থেকে হাঁটতে হয়, আর n বার হাঁটলে মোট কাজ n²-এর মতো বাড়ে।

   **আগে বেসিকটা বুঝি**

   - **Linked list** = একটির সঙ্গে আরেকটি জোড়া node। Array-র মতো সরাসরি "5 নম্বর ঘরে" যাওয়া যায় না, শুরু থেকে একটা একটা করে এগোতে হয়।
   - **Sorted order বজায় রেখে** মানে প্রতিবার ঢোকানোর পরও list ছোট থেকে বড় সাজানো থাকবে।
   - **Worst case** = সবচেয়ে বেশি কাজ লাগে এমন পরিস্থিতি।

   একটি element ঢোকাতে দুটি কাজ: জায়গা **খোঁজা** (ধীর) আর pointer **জোড়া** (এক মুহূর্ত)। খরচ আসে খোঁজা থেকে।

   **এবার প্রশ্নটা সমাধান করি**

   ছোট উদাহরণ নিই: 10, 20, 30, 40 এই order-এ আসছে। প্রতিবার নতুন সংখ্যাটা সবচেয়ে বড়, তাই একদম শেষ পর্যন্ত হাঁটতে হয়।

   | ঢোকাচ্ছি | আগে থেকে আছে | কয়টি পার হতে হলো |
   |---|---|---|
   | 10 | খালি | 0 |
   | 20 | 10 | 1 |
   | 30 | 10, 20 | 2 |
   | 40 | 10, 20, 30 | 3 |

   4টির জন্য মোট 0 + 1 + 2 + 3 = 6। একইভাবে n টির জন্য:

   $$0 + 1 + 2 + \dots + (n-1) = \frac{n(n-1)}{2}$$

   n = 4 বসালে 4 × 3 / 2 = 6, মিলে গেল। বড় n-এ এটা n²-এর তালে বাড়ে, তাই $\theta(n^2)$।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) $\theta(n)$ হলো **একটি** element ঢোকানোর worst case। এখানে ঢোকাতে হবে n টি।
   - (b) $\theta(n \log n)$ হতো যদি জায়গাটা দ্রুত খোঁজা যেত, যেমন binary search দিয়ে। কিন্তু linked list-এ মাঝখানে সরাসরি যাওয়া যায় না।
   - (c) $\theta(1)$ হলো একটি element শুধু head-এ বসানোর সময়, যেখানে order ঠিক রাখার চিন্তা নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - পদ্ধতিটা আসলে **insertion sort**, তার worst case-ও $\theta(n^2)$।
   - Sorted list-এ **একটি** ঢোকানো O(n), **n টি** ঢোকানো O(n²)। প্রশ্নে কোনটা চেয়েছে দেখুন।
   - Linked list-এ খোঁজা O(n), head-এ ঢোকানো O(1)।
   - আগে সব element ঢুকিয়ে পরে merge sort করলে O(n log n)-এ সাজানো যায়, কিন্তু প্রশ্নে প্রতি ধাপে sorted রাখতে বলা হয়েছে।

   </blockquote>
   </details>

30. **Which one is the characteristics of Stack ADT?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 167 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 959], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 984], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 990]*  
   a) Sequential Index  
   b) Last-In-First Out  
   c) First-In-First Out  
   d) Key indexing

   answer: b — Last-In-First Out  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Last-In-First Out।** Stack-এর পরিচয়ই হলো শেষে রাখা element আগে বের হওয়া।

   **আগে বেসিকটা বুঝি**

   **ADT** মানে **Abstract Data Type**। এটা বলে একটি data type দিয়ে **কী কী করা যাবে**, কিন্তু ভেতরে **কীভাবে** বানানো তা বলে না। TV-র remote-এর মতো: button চাপলে কী হবে জানেন, ভেতরের circuit জানতে হয় না।

   **Stack ADT**-র button-গুলো:

   - `push(x)`: x-কে সবার উপরে (**top**) রাখো
   - `pop()`: উপরেরটা তুলে নাও
   - `peek()`: উপরেরটা শুধু দেখো
   - `isEmpty()`: খালি কি না বলো

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: রাখা আর তোলা, দুটো কাজই হয় top-এ।
   - ধাপ ২: push(5), push(8) করলে 8 থাকে উপরে।
   - ধাপ ৩: pop() করলে 8 পাওয়া যায়, যেটা শেষে ঢুকেছিল।

   তাই stack-এর বৈশিষ্ট্য **Last-In-First-Out (LIFO)**। ভেতরে array থাকুক বা linked list, এই নিয়ম বদলায় না। বদলালে সেটা আর stack থাকে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Sequential Index মানে index ধরে পরপর data খোঁজা। এটা file সাজানোর পদ্ধতির কথা। Stack-এ index দিয়ে মাঝখানে যাওয়া যায় না।
   - (c) First-In-First Out হলো queue ADT-র বৈশিষ্ট্য।
   - (d) Key indexing মানে key থেকে সরাসরি জায়গা বের করা, যেমন hash table-এ হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ADT | নিয়ম | মূল operation |
   |---|---|---|
   | Stack | LIFO | push, pop, peek |
   | Queue | FIFO | enqueue, dequeue |
   | Priority queue | বেশি priority আগে | insert, extract max বা min |

   - push, pop, peek প্রতিটি O(1)।
   - Array দিয়ে বানালে stack ভরে যেতে পারে (overflow)। Linked list দিয়ে বানালে নির্দিষ্ট সীমা নেই, memory থাকা পর্যন্ত বাড়ে।

   </blockquote>
   </details>

31. **A queue of size N is implemented using a non-circular singly linked list with a front and a rear pointer. The enqueue operation inserts a new node at the front and the dequeue operation deletes a node from the rear. What is the time complexity of the most efficient implementation of the enqueue and dequeue operations, respectively?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1003]*  
   (a) O(1), O(1)  
   (b) O(1), O(n)  
   (c) O(n), O(1)  
   (d) O(n), O(n)

   answer: b — O(1), O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) O(1), O(n)।** সামনে নতুন node জোড়া দিতে হাঁটতে হয় না, কিন্তু শেষ node মুছতে তার আগের node খুঁজতে পুরো list হাঁটতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Singly linked list**: প্রতিটি node শুধু **পরের** node-এর ঠিকানা জানে। একমুখী রাস্তার মতো, পেছনে ফেরা যায় না।
   - `front` pointer দেখায় প্রথম node, `rear` pointer দেখায় শেষ node।
   - **O(1)** মানে সব সময় একই পরিমাণ কাজ। **O(n)** মানে node যত বাড়ে, কাজ তত বাড়ে।

   এই queue-টি একটু অদ্ভুত: নতুন node ঢোকে `front`-এ, পুরোনো node বের হয় `rear` থেকে। সাধারণত উল্টোটা করা হয়।

   **এবার প্রশ্নটা সমাধান করি**

   **ঢোকানো (enqueue):**

   ```c
   newNode->next = front;   // নতুন node পুরোনো প্রথম node-কে ধরল
   front = newNode;         // এখন নতুনটাই প্রথম
   ```

   মাত্র দুটি কাজ, কোনো loop নেই। তাই **O(1)**।

   **বের করা (dequeue):** শেষ node ফেললে তার আগেরটাই নতুন শেষ node হবে। সেটা খুঁজতে শুরু থেকে হাঁটতে হয়:

   ```c
   temp = front;
   while (temp->next != rear)   // rear-এর ঠিক আগের node পর্যন্ত হাঁটো
       temp = temp->next;
   temp->next = NULL;           // এটাই এখন শেষ node
   free(rear);
   rear = temp;
   ```

   ![A, B, C, D-র singly linked list; D মুছতে হলে head থেকে হেঁটে C-তে আসতে হয়](images/data-structure-singly-list-delete-tail-0027.svg)
   *4টি node-এ `temp` A থেকে B, B থেকে C, মোট 2 বার এগোয়। N টি node-এ N − 2 বার।*

   N বড় হলে loop-ও তত লম্বা, তাই **O(n)**। (Queue-তে একটিই node থাকলে সেটা আলাদা করে সামলাতে হয়।)

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(1), O(1): স্বাভাবিক নিয়মে (rear-এ ঢোকা, front থেকে বের হওয়া) বা doubly linked list হলে সম্ভব।
   - (c) O(n), O(1): সহজ কাজটাকে কঠিন আর কঠিনটাকে সহজ ধরা হয়েছে।
   - (d) O(n), O(n): সামনে ঢোকাতে কোনো loop লাগে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | নকশা | Enqueue | Dequeue |
   |---|---|---|
   | rear-এ ঢোকে, front থেকে বের হয় | O(1) | O(1) |
   | front-এ ঢোকে, rear থেকে বের হয় (এই প্রশ্ন) | O(1) | O(n) |
   | Doubly linked list, যেদিক দিয়েই হোক | O(1) | O(1) |

   - মূল কথা: singly linked list-এ **শেষ node মোছা O(n)**, `rear` pointer থাকলেও।
   - শেষে **ঢোকানো** কিন্তু O(1), কারণ তখন আগের node লাগে না।

   </blockquote>
   </details>

32. **What will be the state of the stack after executing the following operations?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991]*
   push(1), push(2), pop(), push(4), push(5), pop()

   (a) 2, 5  
   (b) 2, 4  
   (c) 4, 5  
   (d) 1, 4

   answer: d — 1, 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 1, 4।** Stack থেকে প্রতিবার সবচেয়ে নতুনটা বের হয়, তাই 2 আর 5 চলে যায়, থেকে যায় 1 আর 4।

   **আগে বেসিকটা বুঝি**

   **Stack** হলো থালার গাদা। সব কাজ হয় উপরে (**top**):

   - `push(x)` = x-কে উপরে রাখা
   - `pop()` = উপরেরটা তুলে ফেলা। কোনটা তুলবেন তা বলতে হয় না, সব সময় উপরেরটাই ওঠে।

   তাই শেষে রাখা জিনিস আগে ওঠে (LIFO)।

   **এবার প্রশ্নটা সমাধান করি**

   কাগজে stack-কে শুইয়ে লিখুন, ডান দিকটাকে top ধরুন। যোগ-বিয়োগ শুধু ডান পাশে হবে।

   | কাজ | Stack (ডান দিকে top) | বের হলো |
   |---|---|---|
   | push(1) | 1 | |
   | push(2) | 1, 2 | |
   | pop() | 1 | 2 |
   | push(4) | 1, 4 | |
   | push(5) | 1, 4, 5 | |
   | pop() | 1, 4 | 5 |

   শেষে stack-এ থাকল **1, 4**। নিচে 1, উপরে 4।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2, 5 হলো যে দুটি **বের হয়ে গেছে**, যা রয়ে গেছে তা নয়।
   - (b) 2, 4: প্রথম pop-এই 2 চলে গেছে।
   - (c) 4, 5 হলো **queue**-এর উত্তর। সেখানে আগে আসা 1 আর 2 বের হতো।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্ন দুই রকম হতে পারে: "stack-এ কী **আছে**" (1, 4) আর "কী কী **বের হলো**" (2, 5)।
   - একই operation queue-তে চালালে থাকে 4, 5।
   - যাচাই: 4টি push আর 2টি pop, তাই থাকবে 4 − 2 = 2টি element।
   - Shortcut: প্রতিটি pop তার ঠিক আগের, এখনও না-কাটা push-কে কেটে দেয়।

   </blockquote>
   </details>

33. **The term push and pop are related to the-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) array  
   B) stacks  
   C) lists  
   D) All of these

   answer: B — stacks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) stacks।** Push আর pop হলো stack-এ element রাখা ও তোলার নিজস্ব নাম।

   **আগে বেসিকটা বুঝি**

   **Stack** এমন data structure, যার শুধু এক মাথায় কাজ হয়। মাথাটির নাম **top**।

   - **push** মানে ঠেলে দেওয়া: নতুন element top-এ বসে।
   - **pop** মানে টুক করে বেরিয়ে আসা: top-এর element উঠে আসে।

   ![A, B, C push করার পর pop করলে C বের হয়](images/data-structure-stack-push-pop-0004.svg)
   *প্রতিটি push-এ গাদা উঁচু হয়, pop-এ নিচু হয়।*

   **মনে রাখার সহজ উপায়**

   প্রায় একই কাজের নাম একেক structure-এ একেক রকম। নাম দেখেই structure চেনা যায়:

   | Structure | ঢোকানো | বের করা |
   |---|---|---|
   | **Stack** | push | pop |
   | Queue | enqueue | dequeue |
   | Array, linked list | insert | delete |

   প্রশ্নে push ও pop, তাই stack।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Array-তে কাজ হয় index দিয়ে, যেমন `a[2] = 7`। Array দিয়ে stack বানানো যায়, তবে push-pop শব্দ দুটি stack-এর।
   - (C) List-এ যেকোনো জায়গায় insert ও delete করা যায়। শুধু এক মাথায় করার বাধা নেই।
   - (D) All of these ঠিক নয়, কারণ মূল সংজ্ঞায় push-pop আছে শুধু stack-এর।

   **পরীক্ষার জন্য মনে রাখুন**

   - `peek()` বা `top()` উপরের element শুধু দেখায়, তোলে না।
   - Stack চলে LIFO নিয়মে: শেষে push করা element আগে pop হয়।
   - push, pop দুটোই O(1)।
   - কিছু programming language-এ list বা array-রও `push`/`pop` নামের function আছে। সেগুলো তাকে stack-এর মতো ব্যবহারের জন্যই; তত্ত্বের প্রশ্নে উত্তর stack।

   </blockquote>
   </details>

34. **Pushing an element into stack already having five elements and stack size of 5. Result in** *[Combined Bank Assistant Programmer 2018 NPU PreliAna 124]*  
   (a) Overflow  
   (b) Crash  
   (c) Underflow  
   (d) User flow

   answer: a — Overflow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Overflow।** Stack-এ জায়গা 5টি, আর 5টিই ভরা। আরেকটি রাখতে গেলে জায়গা থাকে না, একেই বলে overflow।

   **আগে বেসিকটা বুঝি**

   - **Stack** হলো গাদার মতো data structure, সব কাজ উপরের মাথায় (**top**)।
   - **Push** = উপরে নতুন element রাখা। **Pop** = উপর থেকে তোলা।
   - **Stack size 5** মানে সবচেয়ে বেশি 5টি element রাখা যাবে।

   ভরা গ্লাসে আরও পানি ঢাললে যা হয়, ভরা stack-এ push করলেও তা-ই: উপচে পড়া, ইংরেজিতে **overflow**।

   ![বামে 5টি ঘর ভরা stack-এ push করলে overflow; ডানে খালি stack-এ pop করলে underflow](images/data-structure-stack-overflow-underflow-0034.svg)
   *বামের stack-এ f বসার জায়গা নেই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আছে 5টি element, জায়গাও 5টি। তাই খালি ঘর = 5 − 5 = 0।
   - ধাপ ২: নতুন একটি push করতে চাই, মানে 6 নম্বর element।
   - ধাপ ৩: রাখার জায়গা নেই, তাই ফল **overflow**।

   Code-এ এটা আগে পরীক্ষা করা হয়। Array-র ঘর গোনা হয় 0 থেকে, তাই 5 ঘরের শেষটি 4 নম্বর। `top == 4` হলেই stack ভরা। সাধারণভাবে `top == MAX - 1`।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Crash মানে program হঠাৎ বন্ধ হয়ে যাওয়া। ভালো program আগে পরীক্ষা করে overflow জানিয়ে দেয়, crash করে না।
   - (c) Underflow উল্টো ঘটনা: **খালি** stack থেকে pop করতে চাওয়া।
   - (d) User flow data structure-এর কোনো শব্দ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ঘটনা | নাম | পরীক্ষা (array stack) |
   |---|---|---|
   | ভরা stack-এ push | Overflow | `top == MAX - 1` |
   | খালি stack-এ pop | Underflow | `top == -1` |

   - Queue-তেও একই নাম: ভরা queue-তে enqueue = overflow, খালি queue-তে dequeue = underflow।
   - থামার শর্ত ছাড়া recursion চললে call stack ভরে গিয়ে হয় **stack overflow** error।

   </blockquote>
   </details>

35. **Pushing an element into stack already having five elements and stack size of 5 then stack becomes-** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 233 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1022], [NPU PreliAna 729]*  
   A) Overflow  
   B) Crash  
   C) Underflow  
   D) User flow

   answer: A — Overflow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Overflow।** Stack আগে থেকেই পুরো ভরা, তাই আরেকটি element push করলে overflow হয়।

   **আগে বেসিকটা বুঝি**

   5 তাকের একটি আলমারি ভাবুন, প্রতিটি তাকে একটি করে বাক্স। এখন 6 নম্বর বাক্স কোথায় রাখবেন? জায়গা নেই।

   **Stack**-ও তেমন, যদি তার আকার আগে থেকে ঠিক করা থাকে। এখানে আকার 5। **Push** মানে উপরে নতুন element রাখা, **top** মানে সবচেয়ে উপরের element-এর জায়গা।

   **এবার প্রশ্নটা সমাধান করি**

   Array দিয়ে বানানো stack-এ `top` কীভাবে বাড়ে দেখি। খালি অবস্থায় `top = -1`, আর ঘর গোনা শুরু 0 থেকে।

   | কতটি element আছে | `top` | Push করা যাবে? |
   |---|---|---|
   | 0 | -1 | হ্যাঁ |
   | 1 | 0 | হ্যাঁ |
   | 4 | 3 | হ্যাঁ |
   | **5** | **4** | **না, overflow** |

   প্রশ্নে element 5টি, তাই `top = 4`, যা শেষ ঘর। এর পরে আর ঘর নেই। তাই push করলে **overflow**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Crash হলো program বন্ধ হয়ে যাওয়া, stack-এর কোনো অবস্থার নাম নয়।
   - (C) Underflow হয় stack **খালি** থাকলে, যখন pop করার কিছুই নেই। এখানে stack ভরা।
   - (D) User flow মানানসই কোনো শব্দ নয়, শুধু "flow" দিয়ে বিভ্রান্ত করতে দেওয়া।

   **পরীক্ষার জন্য মনে রাখুন**

   - Overflow = উপচে পড়া, হয় push-এর সময়। Underflow = নিচে কিছুই নেই, হয় pop-এর সময়।
   - ভরা কি না: `top == MAX - 1`। খালি কি না: `top == -1`।
   - Linked list দিয়ে বানানো stack-এর নির্দিষ্ট আকার নেই, তাই computer-এর memory শেষ না হলে overflow হয় না।
   - খেয়াল করুন: 5 ঘরের stack-এ 5 নম্বর element রাখা যায়, overflow হয় 6 নম্বরে।

   </blockquote>
   </details>

36. **Which of the following name does not related to stacks?** *[ICB Assistant Programmer 2017, HBFC & KB Assistant Programmer 2018 NPU PreliAna 124], [ICB Assistant Programmer 2017 NPU PreliAna 1032]*  
   (a) FIFO List  
   (b) LIFO List  
   (c) Piles  
   (d) Push Down List

   answer: a — FIFO List  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) FIFO List।** FIFO হলো queue-এর নিয়ম, তাই এটা stack-এর নাম হতে পারে না।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে **not** অর্থে জিজ্ঞেস করা হয়েছে: কোন নামটি stack-এর **নয়**। তাই যে তিনটি stack-এর নাম, সেগুলো বাদ যাবে।

   **Stack** হলো এমন তালিকা, যার শুধু এক মাথায় (**top**) রাখা ও তোলা হয়। এই স্বভাব থেকেই তার নানা নাম এসেছে।

   **মনে রাখার সহজ উপায়**

   | নাম | কেন এই নাম |
   |---|---|
   | **LIFO list** | Last In First Out: শেষে ঢোকা আগে বের হয় |
   | **FILO list** | First In Last Out: একই কথা উল্টো দিক থেকে |
   | **Pile** | ইংরেজিতে pile মানে গাদা, যেমন বইয়ের গাদা |
   | **Push-down list** | নতুনটা উপরে বসে পুরোনোগুলোকে নিচে ঠেলে দেয় |

   **FIFO** মানে First In First Out, আগে এলে আগে যাওয়া। এটা ticket-এর লাইনের নিয়ম, মানে **queue**। তাই বেমানান নামটি FIFO List।

   **বাকি অপশনগুলো কেন ভুল**

   এই তিনটি আসলেই stack-এর নাম, তাই উত্তর হবে না:

   - (b) LIFO List: stack-এর মূল নিয়ম থেকেই নেওয়া নাম।
   - (c) Piles: গাদা, stack-এর পুরোনো নাম।
   - (d) Push Down List: বইয়ে ব্যবহৃত আরেক নাম।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack = LIFO = FILO = pile = push-down list।
   - Queue = FIFO = LILO।
   - Deque = double-ended queue।
   - **Pushdown automaton (PDA)** হলো stack-ওয়ালা একটি তাত্ত্বিক machine। নামের "pushdown" মানেই stack।

   </blockquote>
   </details>

37. **Which data structure allow deleting data elements front and inserting at rear from both end?** *[ICB Assistant Programmer 2017 NPU PreliAna 123]*  
   (a) Stack  
   (b) Queue  
   (c) Dequeue  
   (d) Binary search tree

   answer: c — Dequeue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Dequeue।** প্রশ্নে "from both end" বলা আছে; দুই মাথাতেই কাজ করা যায় শুধু deque-এ।

   **আগে বেসিকটা বুঝি**

   এখানে **Dequeue** লেখা হয়েছে **deque** বোঝাতে, মানে Double-Ended Queue বা দুই মাথার queue।

   - **front** = সামনের মাথা, **rear** = পেছনের মাথা।
   - সাধারণ queue: ঢোকে শুধু rear-এ, বের হয় শুধু front থেকে।
   - Deque: front ও rear, দুই মাথাতেই ঢোকানো ও বের করা যায়।

   ![Deque: front ও rear দুই দিকেই insert ও delete-এর তীর](images/data-structure-deque-both-ends-0017.svg)
   *দুই মাথাতেই ঢোকা ও বের হওয়ার তীর আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের ইংরেজি একটু এলোমেলো, তাই ভাগ করে পড়ি:

   - ধাপ ১: "deleting data elements front and inserting at rear": শুধু এটুকু থাকলে উত্তর হতো **queue**।
   - ধাপ ২: "from **both end**": এই শেষ অংশ বলছে দুই মাথার কথা।
   - ধাপ ৩: Queue দুই মাথায় দুই কাজ করতে পারে না, deque পারে। তাই উত্তর deque, এখানে লেখা Dequeue।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stack-এর এক মাথাই খোলা (top)।
   - (b) Queue-তে front থেকে শুধু বের হয়, rear-এ শুধু ঢোকে। "both end" শর্ত মেলে না।
   - (d) Binary search tree-তে data স্তরে স্তরে সাজানো থাকে, front বা rear নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | ঢোকানো | বের করা |
   |---|---|---|
   | Input-restricted deque | এক মাথায় | দুই মাথায় |
   | Output-restricted deque | দুই মাথায় | এক মাথায় |

   - একই বছরের আরেকটি প্রশ্নে "both end" কথাটা নেই। সেখানে উত্তর **Queue**। শব্দ দুটি খুঁজে দেখুন।
   - Deque দিয়ে stack আর queue দুটোই বানানো যায়।
   - `dequeue` শব্দের আরেক অর্থ queue থেকে element বের করা।

   </blockquote>
   </details>

38. **The data structure required to evaluate a postfix expression is?** *[ICB Assistant Programmer 2017 NPU PreliAna 124]*  
   (a) Stack  
   (b) Queue  
   (c) Array  
   (d) Tree

   answer: a — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Stack।** Postfix-এ operator পেলে সদ্য পড়া দুটি সংখ্যাই লাগে, আর সদ্য রাখা জিনিস আগে দেয় stack।

   **আগে বেসিকটা বুঝি**

   **Postfix expression**-এ চিহ্ন বসে সংখ্যার পরে: `3 1 *` মানে 3 × 1।

   - **Operand** = সংখ্যা, **operator** = `+`, `-`, `*` এর মতো চিহ্ন।
   - **Evaluate** করা মানে হিসাব করে শেষ মান বের করা।
   - **Stack** = গাদা, শেষে রাখা জিনিস আগে তোলা হয় (LIFO)।

   **এবার প্রশ্নটা সমাধান করি**

   `2 3 1 * + 9 -` হিসাব করে দেখি stack কেন লাগে। সংখ্যা পেলে রাখি, চিহ্ন পেলে উপরের দুটি তুলে হিসাব করে ফল আবার রাখি।

   | পড়লাম | কাজ | Stack (ডান দিকে top) |
   |---|---|---|
   | 2, 3, 1 | তিনটিই রাখি | 2, 3, 1 |
   | `*` | 3 × 1 = 3 | 2, 3 |
   | `+` | 2 + 3 = 5 | 5 |
   | 9 | রাখি | 5, 9 |
   | `-` | 5 − 9 = −4 | **−4** |

   `*` পাওয়ার সময় 2 সবার আগে রাখা ছিল, কিন্তু লাগল শেষের দুটি, 3 আর 1। 2 অপেক্ষা করল। "নতুনটা আগে, পুরোনোটা পরে", ঠিক stack-এর কাজ।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Queue দিত সবচেয়ে পুরোনো দুটি, 2 আর 3। তাহলে `*`-এ হতো 2 × 3, ভুল হিসাব।
   - (c) Array শুধু রাখার জায়গা। Array দিয়ে stack বানানো যায়, কিন্তু "শেষেরটা আগে" নিয়মটা stack-এর।
   - (d) Tree দিয়ে expression-এর ছবি আঁকা যায় (expression tree), তবে postfix সরাসরি হিসাব করতে tree লাগে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Postfix হিসাব → stack-এ থাকে **operand**।
   - Infix থেকে postfix বানানো → stack-এ থাকে **operator**।
   - বিয়োগ ও ভাগে সাবধান: পরে তোলা সংখ্যা বসে বামে। উপরের উদাহরণে 5 − 9, উল্টোটা নয়।
   - n টি অংশের জন্য সময় O(n), কারণ প্রতিটি একবার পড়া হয়।

   </blockquote>
   </details>

39. **The data structure required to evaluate a postfix expression is** *[ICB Assistant Programmer 2017 NPU PreliAna 1034]*  
   (a) Queue  
   (b) Stack  
   (c) Array  
   (d) linked-list

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Stack।** সংখ্যাগুলো stack-এ জমা রাখা হয়, আর প্রতিটি চিহ্ন উপরের দুটি সংখ্যা তুলে নিয়ে হিসাব করে।

   **আগে বেসিকটা বুঝি**

   আমরা লিখি `5 + 3`। **Postfix**-এ লিখি `5 3 +`, মানে আগে সংখ্যা, পরে চিহ্ন। সুবিধা হলো bracket লাগে না, বাম থেকে ডানে একবার পড়লেই হিসাব শেষ।

   কিন্তু সংখ্যা পড়ার সময় জানি না কোন চিহ্ন আসবে। তাই সংখ্যাগুলো কোথাও জমা রাখতে হয়। সেই জায়গা হলো **stack**, যেখানে শেষে রাখা জিনিস আগে তোলা যায়। রাখাকে বলে push, তোলাকে pop।

   **এবার প্রশ্নটা সমাধান করি**

   `8 2 / 3 +` দিয়ে দেখি (সাধারণ লেখায় 8 / 2 + 3):

   | পড়লাম | কাজ | Stack (ডান দিকে top) |
   |---|---|---|
   | 8 | push | 8 |
   | 2 | push | 8, 2 |
   | `/` | আগে pop হলো 2, পরে 8। হিসাব 8 / 2 = 4, push | 4 |
   | 3 | push | 4, 3 |
   | `+` | 4 + 3 = 7, push | **7** |

   ফল 7। নিয়মটা এক লাইনে: **সংখ্যা হলে রাখো, চিহ্ন হলে দুটি তোলো আর ফল রাখো।**

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Queue আগে রাখা সংখ্যা আগে দেয়। লম্বা expression-এ চিহ্নের ঠিক আগের দুটি সংখ্যা তখন পাওয়া যায় না।
   - (c) Array হলো পাশাপাশি ঘর। Stack বানাতে কাজে লাগে, কিন্তু নিজে কোনো order ঠিক করে না।
   - (d) linked-list দিয়েও stack বানানো যায়, তবে algorithm-টির দরকার stack-এর নিয়ম।

   **পরীক্ষার জন্য মনে রাখুন**

   - হিসাব শেষে stack-এ ঠিক **একটি** সংখ্যা থাকে, সেটাই উত্তর।
   - ফল = (পরে তোলা) চিহ্ন (আগে তোলা)। `8 2 /` মানে 8 / 2, কখনোই 2 / 8 নয়।
   - Prefix হিসাবেও stack লাগে, তবে পড়তে হয় **ডান থেকে বামে**।
   - Infix থেকে postfix করতেও stack লাগে, সেখানে রাখা হয় চিহ্ন।
   - সময় O(n)।

   </blockquote>
   </details>

40. **Which data structure allows deleting data elements from the front and inserting at the rear?** *[ICB Assistant Programmer 2017 NPU PreliAna 1037]*  
   (a) Stacks  
   (b) Queues  
   (c) Dequeue  
   (d) Binary search tree

   answer: b — Queues  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Queues।** সামনে থেকে বের হওয়া আর পেছনে ঢোকা, এটাই queue-এর সংজ্ঞা।

   **আগে বেসিকটা বুঝি**

   বাসের ticket counter-এর লাইন ভাবুন। নতুন মানুষ দাঁড়ায় সবার পেছনে। Ticket পেয়ে বের হয় সামনের জন। মাঝখানে কেউ ঢোকে না।

   **Queue** এই লাইনের মতোই data structure:

   - **rear** = পেছনের মাথা। এখানে element ঢোকে, কাজটির নাম **enqueue**।
   - **front** = সামনের মাথা। এখান থেকে element বের হয়, কাজটির নাম **dequeue**।

   ![A, B, C, D-র queue: front থেকে A বের হয়, rear দিয়ে নতুন element ঢোকে](images/data-structure-queue-front-rear-0005.svg)
   *নীল মাথা দিয়ে বের হওয়া, সবুজ মাথা দিয়ে ঢোকা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "deleting from the **front**" মানে সামনে থেকে মোছা, যা dequeue।
   - ধাপ ২: "inserting at the **rear**" মানে পেছনে ঢোকানো, যা enqueue।
   - ধাপ ৩: দুই কাজ দুই আলাদা মাথায়, আর প্রতিটি মাথায় একটিই কাজ। এটা queue।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stacks: ঢোকা আর বের হওয়া দুটোই একই মাথায়, top-এ।
   - (c) Dequeue এখানে deque (দুই মাথার queue)। এতে প্রশ্নের কাজ দুটি করা যায়, কিন্তু উল্টো দুটিও করা যায়। প্রশ্নে শুধু একদিকের নিয়ম বলা, তাই queue-ই ঠিক উত্তর।
   - (d) Binary search tree-তে front বা rear বলে কিছু নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক মাথায় সব = stack; দুই মাথায় ভাগ করা = queue; দুই মাথায় সব = deque।
   - প্রশ্নে "**both ends**" থাকলে উত্তর deque, না থাকলে queue।
   - Array দিয়ে সাধারণ queue বানালে সামনের খালি ঘর নষ্ট হয়। **Circular queue** সেই ঘর আবার ব্যবহার করে।
   - ব্যবহার: BFS, Round Robin scheduling, printer-এর কাজের লাইন।

   </blockquote>
   </details>

41. **Stack operations are** *[Sonali Bank Ltd. Assistant Programmer 2016 NPU PreliAna 124]*  
   (a) delete, insertion  
   (b) insertion, delete  
   (c) push, pop  
   (d) pop, raer

   answer: c — push, pop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) push, pop।** Stack-এ রাখার নাম push, আর তোলার নাম pop।

   **আগে বেসিকটা বুঝি**

   **Stack** হলো থালার গাদার মতো data structure। কাজ হয় শুধু উপরের মাথায়, যার নাম **top**। সেখানে দুটি মূল কাজ:

   - **push(x)**: x-কে গাদার উপরে রাখা।
   - **pop()**: গাদার উপরেরটা তুলে নেওয়া।

   যেমন push(4), push(9), তারপর pop() করলে 9 উঠে আসে, থেকে যায় 4।

   **মনে রাখার সহজ উপায়**

   প্রায় সব data structure-এই element ঢোকানো আর মোছা যায়। কিন্তু stack-এ এই দুটি কাজের **নিজস্ব নাম** আছে: ঢোকানো = push, মোছা = pop। প্রশ্নে "stack operations" চাইলে এই নিজস্ব নামই লিখতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) delete, insertion আর (b) insertion, delete: সাধারণ শব্দ, array বা linked list-এর বেলাতেও চলে। Stack-এর আলাদা পরিচয় এতে নেই।
   - (d) pop, raer: "raer" সম্ভবত "rear"-এর ছাপার ভুল। Rear হলো queue-এর পেছনের মাথা, কোনো operation নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack-এর অন্য operation: `peek` বা `top` (উপরেরটা দেখা), `isEmpty`, `isFull`।
   - সবগুলোর সময় O(1), কারণ শুধু উপরের element নিয়ে কাজ।
   - Queue-এর operation: `enqueue` (rear-এ), `dequeue` (front থেকে)।
   - ভরা stack-এ push → overflow; খালি stack-এ pop → underflow।

   </blockquote>
   </details>

42. **Which is correct for stack?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 243 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1044]*  
   A) FIFO  
   B) LIFO  
   C) Both A, B  
   D) None

   answer: B — LIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) LIFO।** Stack-এ সবার শেষে রাখা element সবার আগে বের হয়।

   **আগে বেসিকটা বুঝি**

   দুটি সংক্ষিপ্ত রূপ আগে খুলে দেখি:

   - **LIFO** = Last In First Out: শেষে ঢুকলে আগে বের হয়।
   - **FIFO** = First In First Out: আগে ঢুকলে আগে বের হয়।

   **Stack** হলো থালার গাদার মতো। রাখা (**push**) আর তোলা (**pop**), দুটোই হয় উপরের মাথায়, যার নাম **top**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: push করি 1, 2, 3। গাদায় নিচে 1, উপরে 3।
   - ধাপ ২: পরপর তিনবার pop করি। বের হয় 3, 2, 1।
   - ধাপ ৩: ঢোকার order ছিল 1, 2, 3, আর বের হওয়ার order ঠিক উল্টো। শেষে ঢোকা 3 আগে বের হলো, তাই LIFO।

   এই উল্টে দেওয়ার গুণটাই কাজে লাগে লেখা উল্টাতে: `CAT`-এর অক্ষরগুলো push করে একে একে pop করলে পাবেন `TAC`।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) FIFO হলো queue-এর নিয়ম, ticket-এর লাইনের মতো।
   - (C) Both A, B: একই গাদায় আগেরটা আগে আর শেষেরটা আগে, দুটো একসঙ্গে হতে পারে না।
   - (D) None ঠিক নয়, কারণ LIFO option-এ আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack = LIFO = FILO (First In Last Out)।
   - Queue = FIFO = LILO।
   - Stack-এর ব্যবহার: recursion, undo, back button, postfix হিসাব, bracket মেলানো, DFS।
   - Queue-এর ব্যবহার: BFS, CPU scheduling, printer-এর লাইন।

   </blockquote>
   </details>

43. **Stack operations are—** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 245 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1045]*  
   A) delete, insertion  
   B) insertion, delete  
   C) push, pop  
   D) pop, push

   answer: C — push, pop  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) push, pop।** Stack-এর দুটি মূল কাজ হলো push (উপরে রাখা) ও pop (উপর থেকে তোলা)।

   **আগে বেসিকটা বুঝি**

   **Stack** মানে গাদা, যেমন একটার উপর একটা রাখা বই। এখানে শুধু উপরের মাথায় (**top**) কাজ করা যায়।

   - নতুন বই উপরে রাখলেন = **push**
   - উপরের বইটা তুলে নিলেন = **pop**

   নিচের বই সরাসরি টানা যায় না। তাই শেষে রাখা বই আগে ওঠে, এই নিয়মের নাম LIFO (Last In First Out)।

   **মনে রাখার সহজ উপায়**

   আগে রাখতে হয়, তারপর তোলা যায়। খালি গাদা থেকে তো কিছু তোলা সম্ভব নয়। তাই স্বাভাবিক order: আগে **push**, পরে **pop**। বইয়েও সব সময় "push and pop" লেখা থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) delete, insertion আর (B) insertion, delete: এগুলো সাধারণ শব্দ, সব data structure-এর বেলায় চলে। Stack-এর নিজস্ব operation-এর নাম নয়।
   - (D) pop, push: নাম দুটি আসলে ঠিকই আছে, শুধু order উল্টো। অর্থে তেমন তফাত নেই, তাই option-টি দুর্বল। প্রচলিত order-এ লেখা (C)-ই গ্রহণ করা হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - `push` ও `pop` ছাড়াও stack-এ আছে `peek` (উপরেরটা শুধু দেখা), `isEmpty`, `isFull`।
   - প্রতিটির সময় O(1)।
   - Queue-এর জোড়া হলো `enqueue` ও `dequeue`।
   - Pop করলে element সরে যায়, peek করলে থেকে যায়।

   </blockquote>
   </details>

44. **Find the correct arranged data after stack operation push (1), push (2), pop, push (1), push (2), pop, pop, pop, push (2), pop.** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 244 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 124], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1045]*  
   A) 2 2 1 1 2  
   B) 2 2 1 2 1  
   C) 2 2 2 2 1  
   D) 2 2 2 1 2

   answer: A — 2 2 1 1 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 2 2 1 1 2।** প্রতিটি pop-এ যে সংখ্যা বের হয়, সেগুলো পরপর লিখলে এই তালিকা পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   **Stack** হলো গাদা, সব কাজ উপরে (**top**):

   - `push(1)` = 1-কে উপরে রাখো।
   - `pop` = উপরেরটা তুলে নাও। কোনটা উঠবে তা লেখা থাকে না, সব সময় **উপরেরটা**।

   প্রশ্নের "arranged data" মানে stack-এ কী রয়ে গেল তা নয়। শেষে stack তো খালিই থাকে। চাওয়া হয়েছে **বের হওয়া সংখ্যাগুলোর order**। Option-এ 5টি করে সংখ্যা, আর প্রশ্নেও pop আছে 5টি, তাতে এটা মেলে।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | কাজ | Stack (ডান দিকে top) | বের হলো |
   |---|---|---|---|
   | ১ | push(1) | 1 | |
   | ২ | push(2) | 1, 2 | |
   | ৩ | pop | 1 | **2** |
   | ৪ | push(1) | 1, 1 | |
   | ৫ | push(2) | 1, 1, 2 | |
   | ৬ | pop | 1, 1 | **2** |
   | ৭ | pop | 1 | **1** |
   | ৮ | pop | খালি | **1** |
   | ৯ | push(2) | 2 | |
   | ১০ | pop | খালি | **2** |

   শেষ কলামটা উপর থেকে নিচে পড়ুন: **2 2 1 1 2**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 2 2 1 2 1: চতুর্থ pop-এর সময় stack-এ ছিল শুধু একটি 1, তাই 2 বের হওয়া সম্ভব নয়।
   - (C) 2 2 2 2 1: মোট push-ই হয়েছে তিনটি 2, চারটি 2 বের হবে কীভাবে?
   - (D) 2 2 2 1 2: তৃতীয় pop-এর সময় উপরে ছিল 1, 2 নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack-কে শুইয়ে লিখুন, যোগ-বিয়োগ শুধু ডান মাথায় করুন।
   - দ্রুত বাদ দেওয়ার উপায়: push হয়েছে 1, 2, 1, 2, 2, মানে দুটি 1 ও তিনটি 2। Option (C)-তে এই গণনা মেলে না।
   - এই প্রশ্নের আরেক রূপে শেষের `pop` নেই, সেখানে উত্তর হয় 2 2 1 1।
   - একই কাজ queue-তে করলে বের হতো 1 2 1 2 2, মানে যে order-এ ঢুকেছে সেই order-এ।

   </blockquote>
   </details>

45. **For BFS of a graph, we should use:** *[49th Special BCS (Computer Science) NPU PreliAna 831]*  
   (a) queue  
   (b) stack  
   (c) priority queue  
   (d) stack

   answer: a — queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) queue।** BFS আগে পাওয়া node আগে দেখে, আর queue থেকে আগে ঢোকা জিনিসই আগে বের হয়।

   **আগে বেসিকটা বুঝি**

   - **Graph** = কিছু node (vertex) আর তাদের জোড়া দেওয়া দাগ (edge)। যেমন বন্ধুদের network: প্রতিটি মানুষ node, প্রতিটি বন্ধুত্ব edge।
   - **BFS** (Breadth-First Search) = আগে কাছের সবাইকে দেখা, তারপর দূরের। বন্ধুদের network-এ: আগে আপনার সব বন্ধু, তারপর বন্ধুর বন্ধু।
   - **Queue** = লাইন, আগে এলে আগে যায় (FIFO)।

   **এবার প্রশ্নটা সমাধান করি**

   ![পাঁচটি node-এর graph তিনটি level-এ ভাগ করা: 0, তারপর 1 ও 2, তারপর 3 ও 4](images/data-structure-bfs-levels-0003.svg)
   *0 হলো শুরু, নীল দুটি এক ধাপ দূরে, কমলা দুটি দুই ধাপ দূরে।*

   - ধাপ ১: 0-কে লাইনে দাঁড় করাই। Queue: 0।
   - ধাপ ২: 0 বের হলো, তার প্রতিবেশী 1 ও 2 পেছনে দাঁড়াল। Queue: 1, 2।
   - ধাপ ৩: 1 বের হলো, নতুন কেউ নেই। তারপর 2 বের হলো, 3 ও 4 দাঁড়াল। Queue: 3, 4।
   - ধাপ ৪: 3, তারপর 4 বের হলো।

   Order: 0, 1, 2, 3, 4। দুই ধাপ দূরের কেউ এক ধাপ দূরের কারও আগে বের হতে পারেনি, কারণ সে লাইনে দাঁড়িয়েছে পরে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) ও (d) দুটোতেই stack ছাপা আছে। Stack নতুন পাওয়া node আগে দেয়, তাই এক পথে গভীরে চলে যায়। সেটা **DFS**।
   - (c) priority queue দেয় সবচেয়ে কম (বা বেশি) মানের node, আগে আসা node নয়। এটা লাগে Dijkstra ও Prim-এ।

   **পরীক্ষার জন্য মনে রাখুন**

   | Algorithm | যা ব্যবহার করে |
   |---|---|
   | BFS | Queue |
   | DFS | Stack বা recursion |
   | Dijkstra, Prim | Priority queue (min-heap) |
   | Kruskal | Disjoint set (union-find) |

   - Weight ছাড়া graph-এ BFS shortest path দেয়।
   - Adjacency list-এ BFS ও DFS দুটোরই সময় O(V + E)।

   </blockquote>
   </details>

46. **The space complexity of a recursive algorithm is mainly due to:** *[49th Special BCS (Computer Science) NPU PreliAna 836]*  
   (a) Input size  
   (b) Output size  
   (c) Variables inside loops  
   (d) Function call stack

   answer: d — Function call stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Function call stack।** Recursion-এ অনেকগুলো অসমাপ্ত call একসঙ্গে memory দখল করে থাকে, আর সেগুলো থাকে call stack-এ।

   **আগে বেসিকটা বুঝি**

   - **Space complexity** = algorithm চলার সময় কতটা memory লাগে, আর input বড় হলে সেটা কীভাবে বাড়ে।
   - **Recursive algorithm** = যে function নিজেকে নিজে ডাকে।
   - **Function call stack** = যেখানে অসমাপ্ত call-গুলোর তথ্য একটার উপর একটা জমা থাকে। প্রতিটি call-এর প্যাকেটকে বলে **stack frame**। এতে থাকে parameter, local variable আর কোথায় ফিরতে হবে।

   ![fact(3), fact(2), fact(1) একে একে stack-এ ঢোকে এবং উল্টো order-এ বের হয়](images/data-structure-call-stack-fact3-0006.svg)
   *তৃতীয় ছবিতে তিনটি frame একসঙ্গে আছে। Memory সবচেয়ে বেশি লাগে তখনই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `fact(3)` অপেক্ষা করে `fact(2)`-এর জন্য, সে অপেক্ষা করে `fact(1)`-এর জন্য। একসঙ্গে frame 3টি।
   - ধাপ ২: `fact(100)` হলে একসঙ্গে frame হতো 100টি। `fact(n)` হলে n টি।
   - ধাপ ৩: তাই function-এ কোনো array না থাকলেও memory লাগে O(n)। এই memory আসছে **call stack** থেকে।

   মূল কথা: মোট কতগুলো call হলো তা নয়, **একসঙ্গে** সবচেয়ে বেশি কতগুলো call অপেক্ষায় থাকে (recursion-এর depth), সেটাই গুরুত্বপূর্ণ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Input size: input রাখার জায়গা recursion ছাড়াও লাগে। Input বড় হলে depth বাড়তে পারে, কিন্তু বাড়তি জায়গাটা খায় call stack।
   - (b) Output size: `fact(n)`-এর output মাত্র একটি সংখ্যা, তবু memory O(n)।
   - (c) Variables inside loops: loop-এর variable প্রতিবার একই জায়গা ব্যবহার করে, তাই জমে না। আর এটা recursion-এর বৈশিষ্ট্যও নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Recursion | সবচেয়ে বেশি depth | Stack-এর জায়গা |
   |---|---|---|
   | Factorial | n | O(n) |
   | Binary search | log n | O(log n) |
   | সাধারণ Fibonacci | n | O(n), যদিও সময় exponential |

   - Merge sort-এ stack লাগে O(log n), কিন্তু merge করার বাড়তি array-র জন্য মোট O(n)।
   - একই কাজ loop দিয়ে করলে factorial-এ বাড়তি memory লাগে মাত্র O(1)।

   </blockquote>
   </details>

47. **To solve a problem using recursion we should use a:** *[49th Special BCS (Computer Science) NPU PreliAna 841]*  
   (a) Linked list  
   (b) stack  
   (c) queue  
   (d) array

   answer: b — stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) stack।** Recursion-এ শেষে ডাকা function আগে শেষ হয়, আর এই "শেষেরটা আগে" নিয়মটা stack-এর।

   **আগে বেসিকটা বুঝি**

   **Recursion** মানে বড় সমস্যাকে একই ধরনের ছোট সমস্যায় ভাঙা, আর function-টির নিজেকেই আবার ডাকা।

   যেমন 1 থেকে 3 পর্যন্ত যোগ: `sum(3)` = 3 + `sum(2)`, আবার `sum(2)` = 2 + `sum(1)`, আর `sum(1)` = 1। এখানে `sum(1)`-এ থামা হয়, তাই এটা **base case**।

   **Stack** হলো থালার গাদা: শেষে রাখা জিনিস আগে ওঠে (LIFO)।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | কী হচ্ছে | অপেক্ষায় (ডান দিকে top) |
   |---|---|---|
   | ১ | `sum(3)`-এর লাগবে `sum(2)` | sum(3) |
   | ২ | `sum(2)`-এর লাগবে `sum(1)` | sum(3), sum(2) |
   | ৩ | `sum(1)` দিল 1 | sum(3), sum(2) |
   | ৪ | `sum(2)` = 2 + 1 = 3 | sum(3) |
   | ৫ | `sum(3)` = 3 + 3 = 6 | খালি |

   অপেক্ষার তালিকায় `sum(2)` পরে ঢুকেছে, কিন্তু আগে বেরিয়েছে। এটাই stack। Computer নিজেই এই তালিকা রাখে, নাম **call stack**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Linked list অনেকগুলো node-এর শিকল। শেষেরটা আগে দিতেই হবে, এমন নিয়ম এর নেই।
   - (c) queue আগে ঢোকা `sum(3)`-কে আগে শেষ করতে চাইত, অথচ তার উত্তরের জন্য `sum(2)` আগে দরকার।
   - (d) array হলো index দেওয়া ঘরের সারি। Stack বানাতে কাজে লাগে, নিজে LIFO নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Recursion, function call, DFS, backtracking → **stack**।
   - প্রতিটি recursion-এ **base case** চাই, নইলে থামবে না, হবে stack overflow।
   - বাড়তি memory = O(recursion-এর সবচেয়ে বেশি depth)।
   - প্রশ্নে "recursion" দেখলে স্বাভাবিক উত্তর stack, ভাষা যেভাবেই ঘোরানো হোক।

   </blockquote>
   </details>

48. **Which data structure allows insertion at one end and deletion at the other end?** *[49th Special BCS (Computer Science) NPU PreliAna 844]*  
   (a) Stack  
   (b) Tree  
   (c) Queue  
   (d) Graph

   answer: c — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Queue।** Queue-তে এক মাথা দিয়ে element ঢোকে, আর অন্য মাথা দিয়ে বের হয়।

   **আগে বেসিকটা বুঝি**

   একমুখী tunnel ভাবুন। গাড়ি ঢোকে এক মুখে, বের হয় অন্য মুখে। ভেতরে overtake করা যায় না, তাই যে আগে ঢুকেছে সে আগে বের হয়।

   **Queue** ঠিক তেমন:

   - ঢোকার মুখ = **rear**, কাজের নাম enqueue
   - বের হওয়ার মুখ = **front**, কাজের নাম dequeue

   ![A, B, C, D-র queue: front থেকে A বের হয়, rear দিয়ে নতুন element ঢোকে](images/data-structure-queue-front-rear-0005.svg)
   *ডান মাথায় ঢোকা, বাম মাথায় বের হওয়া।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "insertion at **one end**" মানে ঢোকানো এক মাথায়, সেটা rear।
   - ধাপ ২: "deletion at the **other end**" মানে মোছা অন্য মাথায়, সেটা front।
   - ধাপ ৩: দুই মাথা আলাদা হওয়ায় আগে ঢোকা element আগে বের হয় (FIFO)। এটাই queue।

   "other end" কথাটাই চাবি। এখানে "same end" থাকলে উত্তর হতো stack।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stack-এ দুটো কাজই **একই** মাথায় (top)।
   - (b) Tree-তে data থাকে parent-child স্তরে, দুটি মাথা বলে কিছু নেই।
   - (d) Graph হলো node আর edge-এর জাল, এখানেও দুই মাথা নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রশ্নে যা লেখা | উত্তর |
   |---|---|
   | Same end | Stack |
   | One end, other end | Queue |
   | Both ends | Deque |

   - Array দিয়ে বানানো circular queue-তে n টি ঘর থাকলে প্রচলিত ভরা-পরীক্ষা: `(rear + 1) % n == front`। এই পদ্ধতিতে একটি ঘর খালি রাখা হয়, যাতে ভরা আর খালি অবস্থা আলাদা করা যায়।
   - ব্যবহার: BFS, CPU scheduling, printer-এর লাইন, buffer।

   </blockquote>
   </details>

49. **Evaluate the postfix expression: 2 3 4 * + 5 -** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 14  
   B. 15  
   C. -9  
   D. 9

   answer: D — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 9।** আগে 3 × 4 = 12, তারপর 2 + 12 = 14, শেষে 14 − 5 = 9।

   **আগে বেসিকটা বুঝি**

   **Postfix**-এ চিহ্ন বসে দুই সংখ্যার **পরে**। `3 4 *` মানে 3 × 4। এর আরেক নাম Reverse Polish Notation (RPN)। এতে bracket লাগে না, কোন হিসাব আগে তা লেখার order থেকেই বোঝা যায়।

   হিসাব করতে লাগে **stack**, মানে গাদা, যেখানে শেষে রাখা সংখ্যা আগে তোলা হয়। নিয়ম দুটি:

   - সংখ্যা পেলে গাদার উপরে রাখুন (**push**)।
   - চিহ্ন পেলে দুটি সংখ্যা তুলুন (**pop**)। প্রথমে তোলা সংখ্যা **ডানে**, পরে তোলা সংখ্যা **বামে** বসিয়ে হিসাব করুন। ফল আবার রাখুন।

   **এবার প্রশ্নটা সমাধান করি**

   `2 3 4 * + 5 -` বাম থেকে ডানে পড়ি:

   | পড়লাম | কাজ | Stack (ডান দিকে top) |
   |---|---|---|
   | 2 | রাখি | 2 |
   | 3 | রাখি | 2, 3 |
   | 4 | রাখি | 2, 3, 4 |
   | `*` | 4 ও 3 তুলি: 3 × 4 = 12 | 2, 12 |
   | `+` | 12 ও 2 তুলি: 2 + 12 = 14 | 14 |
   | 5 | রাখি | 14, 5 |
   | `-` | 5 ও 14 তুলি: 14 − 5 = 9 | **9** |

   গাদায় একটিই সংখ্যা রইল, 9। সাধারণ লেখায় এটা (2 + 3 × 4) − 5।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 14 হলো `+` পর্যন্ত ফল। শেষের `5 -` বাদ পড়ে গেছে।
   - (B) 15 আসে (2 + 3) × 4 − 5 করলে। কিন্তু expression-এ `*` আগে, `+` পরে।
   - (C) -9 আসে শেষ ধাপে উল্টো করে 5 − 14 করলে। আগে তোলা 5 ডানে বসবে, বামে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | চিহ্ন কোথায় | (2 + 3) × 4 |
   |---|---|---|
   | Infix | মাঝে | `(2 + 3) * 4` |
   | Prefix (Polish) | আগে | `* + 2 3 4` |
   | Postfix (Reverse Polish) | পরে | `2 3 + 4 *` |

   - `-` ও `/`-এ order ভুল করলেই ভুল উত্তর। যোগ ও গুণে order বদলালে সমস্যা নেই।
   - Postfix পড়ুন বাম থেকে ডানে, prefix ডান থেকে বামে।
   - সময় O(n)।
   - নিজে করুন: `5 6 2 + * 12 4 / -` = 5 × 8 − 3 = 37।

   </blockquote>
   </details>

50. **Which of the following is an application of Queue data structure?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 (ET: DU)]*  
   A) Expression evaluation  
   B) Function call management  
   C) CPU scheduling  
   D) Undo operation

   answer: C — CPU scheduling

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) CPU scheduling।** CPU-র জন্য অপেক্ষায় থাকা process-গুলো লাইনে দাঁড়ায়, আর লাইনের data structure হলো queue।

   **আগে বেসিকটা বুঝি**

   - **Queue**: আগে এলে আগে যায় (FIFO, First In First Out)। Bank-এর লাইনের মতো।
   - **Stack**: শেষে এলে আগে যায় (LIFO, Last In First Out)। থালার গাদার মতো।
   - **Process** = চলমান program। **CPU scheduling** = কোন process কখন CPU পাবে, operating system-এর সেই সিদ্ধান্ত।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি option-এ একটি প্রশ্ন করি: "কোনটা আগে দরকার, পুরোনোটা নাকি নতুনটা?"

   | কাজ | আগে দরকার | তাই |
   |---|---|---|
   | Expression evaluation | সদ্য পড়া সংখ্যা | Stack |
   | Function call | শেষে ডাকা function | Stack |
   | **CPU scheduling** | আগে আসা process | **Queue** |
   | Undo | শেষের কাজটা | Stack |

   Process-রা যে লাইনে দাঁড়ায় তার নাম **ready queue**:

   ![P1, P2, P3-এর ready queue; সামনে থেকে P1 CPU পায়, সময় শেষ হলে আবার পেছনে যায়](images/data-structure-ready-queue-cpu-0050.svg)
   *সবুজ P1 সামনে আছে, তাই আগে CPU পাবে।*

   **Round Robin** পদ্ধতিতে প্রতিটি process অল্প একটু সময় পায়। কাজ বাকি থাকলে আবার লাইনের পেছনে দাঁড়ায়। তাই সবাই পালা করে সুযোগ পায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Expression evaluation: postfix হিসাব ও infix থেকে postfix করা, দুটোতেই লাগে stack।
   - (B) Function call management: শেষে ডাকা function আগে ফেরে, তাই **call stack**।
   - (D) Undo operation: সবার শেষে করা কাজটা আগে ফেরাতে হয়, তাই stack।

   **পরীক্ষার জন্য মনে রাখুন**

   | Stack-এর ব্যবহার | Queue-এর ব্যবহার |
   |---|---|
   | Recursion, function call | CPU scheduling |
   | Undo, browser-এর back button | Printer spooling |
   | Expression, bracket মেলানো | BFS |
   | DFS, backtracking | Buffer, web server-এর request |

   - Priority অনুযায়ী scheduling হলে লাগে **priority queue**। সেটাও queue পরিবারেরই একটি রূপ।

   </blockquote>
   </details>

51. **Which data structure is best suited for implementing a scheduler in an operating system?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 (ET: DU)]*  
   A) Stack  
   B) Queue  
   C) Heap  
   D) Tree

   answer: B — Queue

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Queue।** Scheduler-এর কাছে process-রা লাইনে অপেক্ষা করে, আর লাইন সামলানোর স্বাভাবিক data structure হলো queue।

   **আগে বেসিকটা বুঝি**

   - **Process** = চলমান program, যেমন browser বা গান চালানোর app।
   - **Scheduler** = operating system-এর যে অংশ ঠিক করে এবার কোন process CPU পাবে।
   - **Queue** = আগে এলে আগে যায় (FIFO)। ঢোকে পেছনে (rear), বের হয় সামনে (front)।

   CPU-র একটি core এক মুহূর্তে একটি process চালায়, অথচ চলতে চায় অনেকে। তাই বাকিদের কোথাও অপেক্ষা করাতে হয়। সেই জায়গার নাম **ready queue**।

   **এবার প্রশ্নটা সমাধান করি**

   ![P1, P2, P3-এর ready queue; সামনে থেকে P1 CPU পায়, সময় শেষ হলে আবার পেছনে যায়](images/data-structure-ready-queue-cpu-0050.svg)
   *কমলা রেখাটি দেখুন: সময় শেষ হলে process আবার লাইনের পেছনে।*

   - ধাপ ১: নতুন process এসে ready queue-এর পেছনে দাঁড়ায়।
   - ধাপ ২: CPU খালি হলে scheduler সামনের process-কে নেয়।
   - ধাপ ৩: সময় ফুরালেও কাজ বাকি থাকলে সে আবার পেছনে যায় (Round Robin)। এভাবে সবাই সুযোগ পায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Stack হলে সবচেয়ে নতুন process আগে চলত। নতুন process আসতেই থাকলে পুরোনোটা কখনোই সুযোগ পেত না। একে বলে **starvation**।
   - (C) Heap দিয়ে **priority queue** বানানো হয়, যেখানে গুরুত্বপূর্ণ process আগে যায়। বিশেষ কিছু scheduling-এ এটা লাগে, কিন্তু সাধারণ উত্তর queue।
   - (D) Tree মূলত স্তরে সাজানো data-র জন্য। বাস্তবে কিছু scheduler ভেতরে tree রাখে, যেমন Linux-এর CFS রাখে red-black tree। তবে পাঠ্যবইয়ের উত্তর queue।

   **পরীক্ষার জন্য মনে রাখুন**

   | Scheduling | পেছনের data structure |
   |---|---|
   | FCFS (First Come First Served) | সাধারণ FIFO queue |
   | Round Robin | Circular queue-র মতো ঘোরা ready queue |
   | Priority, SJF (ছোট কাজ আগে) | Priority queue |
   | Multilevel queue | কয়েকটি আলাদা queue |

   - **Ready queue**: memory-তে আছে, CPU-র অপেক্ষায়। **Device queue**: disk বা printer-এর মতো যন্ত্রের অপেক্ষায়।
   - Queue-তে আসলে থাকে process-এর তথ্যের কার্ড, **PCB** (Process Control Block)।
   - Short-term scheduler = CPU scheduler, ready queue থেকে process বাছে।

   </blockquote>
   </details>

## Tree & Binary Search Tree (39)

1. **Keys 8, 3, 10, 1, 6, 14 are inserted in this order into an initially empty BST. The preorder traversal is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 770]*  
   (a) 1, 3, 6, 8, 10, 14  
   (b) 8, 3, 1, 6, 10, 14  
   (c) 1, 6, 3, 14, 10, 8  
   (d) 8, 3, 10, 1, 6, 14

   answer: b — 8, 3, 1, 6, 10, 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 8, 3, 1, 6, 10, 14।** আগে tree-টা বানিয়ে নিয়ে "নিজে, বাম, ডান" order-এ পড়লে এই তালিকা পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **Binary tree**: প্রতিটি node-এর নিচে সবচেয়ে বেশি দুটি child থাকে, বাম (left) ও ডান (right)। সবার উপরের node হলো **root**।
   - **BST** (Binary Search Tree): একটি বাড়তি নিয়ম আছে। **ছোট মান যায় বামে, বড় মান যায় ডানে।**
   - **Key** = node-এ রাখা মান।
   - **Traversal** = সব node একবার করে ঘুরে দেখা। **Preorder** মানে আগে (pre) নিজে, তারপর বাম অংশ, তারপর ডান অংশ।

   **এবার প্রশ্নটা সমাধান করি**

   **প্রথমে tree বানাই।** প্রতিটি key root থেকে শুরু করে নিজের জায়গা খোঁজে:

   | Key | পথ | বসল |
   |---|---|---|
   | 8 | tree খালি | root |
   | 3 | 8-এর চেয়ে ছোট | 8-এর বামে |
   | 10 | 8-এর চেয়ে বড় | 8-এর ডানে |
   | 1 | 8-এর ছোট, 3-এর ছোট | 3-এর বামে |
   | 6 | 8-এর ছোট, 3-এর বড় | 3-এর ডানে |
   | 14 | 8-এর বড়, 10-এর বড় | 10-এর ডানে |

   ![8 root; বামে 3 ও তার নিচে 1, 6; ডানে 10 ও তার নিচে 14; পাশে preorder-এর ক্রম লেখা](images/data-structure-bst-preorder-0052.svg)
   *লাল সংখ্যাগুলো ধরে এগোন: (1) থেকে (6)।*

   **এবার preorder পড়ি:**

   - ধাপ ১: নিজে: **8**
   - ধাপ ২: 8-এর পুরো বাম অংশ। সেখানেও একই নিয়ম: নিজে **3**, বাম **1**, ডান **6**।
   - ধাপ ৩: 8-এর পুরো ডান অংশ: নিজে **10**, বামে কেউ নেই, ডান **14**।

   ফল: **8, 3, 1, 6, 10, 14**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1, 3, 6, 8, 10, 14 হলো **inorder** (বাম, নিজে, ডান)। BST-তে এটা সব সময় ছোট থেকে বড় সাজানো।
   - (c) 1, 6, 3, 14, 10, 8 হলো **postorder** (বাম, ডান, নিজে)। Root 8 সবার শেষে।
   - (d) 8, 3, 10, 1, 6, 14 হলো **level order** (উপর থেকে নিচে, এক সারি করে)। এখানে ঢোকানোর order-ও এটাই।

   **পরীক্ষার জন্য মনে রাখুন**

   - নামেই ইঙ্গিত: **pre** = root আগে, **in** = root মাঝে, **post** = root শেষে। বাম সব সময় ডানের আগে।
   - Preorder-এর **প্রথম** মান আর postorder-এর **শেষ** মান হলো root।
   - BST-র inorder = ছোট থেকে বড় সাজানো তালিকা। তাই tree না এঁকেও (a)-কে inorder বলে চেনা যায়।
   - Level order করতে লাগে queue, বাকি তিনটিতে recursion বা stack।

   </blockquote>
   </details>

2. **Which traversal of a binary search tree visits keys in ascending order?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 782]*  
   (a) Preorder  
   (b) Postorder  
   (c) Inorder  
   (d) Level order

   answer: c — Inorder  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Inorder।** Inorder আগে ছোটগুলো, তারপর নিজেকে, তারপর বড়গুলো দেখে, তাই key আসে ছোট থেকে বড়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের তিনটি শব্দ আগে চিনে নিই:

   - **Binary search tree (BST):** এমন tree, যার প্রতিটি node-এর left দিকে সব **ছোট** key, আর right দিকে সব **বড়** key। Key মানে node-এ লেখা মান।
   - **Traversal:** tree-এর প্রতিটি node একবার করে ঘুরে দেখা। কোন ক্রমে ঘুরব, তার আলাদা আলাদা নিয়ম আছে।
   - **Ascending order:** ছোট থেকে বড় ক্রম।

   **Inorder**-এর নিয়ম: আগে Left subtree, তারপর Root (নিজে), তারপর Right subtree। Subtree মানে কোনো child ও তার নিচের পুরো অংশ।

   ![Root 8-এর একটি BST; প্রতিটি node সোজা নিচে নামালে পাওয়া যায় 1, 3, 4, 6, 7, 8, 10, 13, 14](images/data-structure-bst-inorder-shadow-0053.svg)
   *প্রতিটি node-এর সোজা নিচে তাকান। বাম থেকে ডানে পড়লেই inorder পাওয়া যায়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Root 8। Inorder আগে যায় left subtree-তে, যেখানে সব key 8-এর চেয়ে ছোট। পাওয়া যায় 1, 3, 4, 6, 7।
   - ধাপ ২: এরপর নিজে: 8।
   - ধাপ ৩: শেষে right subtree, যেখানে সব key 8-এর চেয়ে বড়: 10, 13, 14।
   - ধাপ ৪: প্রতিটি ছোট subtree-তেও একই নিয়ম চলে। তাই পুরো তালিকা হয় 1, 3, 4, 6, 7, 8, 10, 13, 14, একদম সাজানো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Preorder আগে root দেখে (Root, Left, Right)। এখানে 8 চলে আসে 1-এর আগে।
   - (b) Postorder root দেখে সবার শেষে (Left, Right, Root)। এখানে 8 আসে 14-এর পরে।
   - (d) Level order উপরের level থেকে নিচে নামে: 8, 3, 10, ...। এটা সাজানো নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Traversal | ক্রম | কাজে লাগে |
   |---|---|---|
   | Inorder | Left, Root, Right | BST থেকে sorted তালিকা |
   | Preorder | Root, Left, Right | tree copy করা, prefix expression |
   | Postorder | Left, Right, Root | tree মুছে ফেলা, postfix expression |
   | Level order | এক level করে নিচে | queue দিয়ে BFS |

   - উল্টো inorder (Right, Root, Left) দিলে **descending** order, মানে বড় থেকে ছোট।
   - n টি node থাকলে প্রতিটি traversal-এ সময় লাগে O(n)।

   </blockquote>
   </details>

3. **Which traversal of a Binary Search Tree (BST) visits the nodes in ascending order?** *[Senior Officer (IT) 2026 NPU PreliAna 122], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 802]*  
   (a) Preorder Traversal  
   (b) Preorder Inorder  
   (c) Level-order Traversal  
   (d) Inorder Traversal

   answer: d — Inorder Traversal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Inorder Traversal।** BST-তে বামে ছোট আর ডানে বড় মান থাকে, আর inorder ঠিক বাম থেকে ডানেই পড়ে।

   **আগে বেসিকটা বুঝি**

   **Binary Search Tree (BST)** একটি সাজানো tree। প্রতিটি node-এর সর্বোচ্চ দুটি child, আর নিয়ম হলো: left দিকের সব মান ছোট, right দিকের সব মান বড়।

   একটি ছোট BST:

   ```text
           8
          / \
         3   10
        / \    \
       1   6    14
   ```

   **Traversal** মানে সব node ঘুরে দেখা। নামের প্রথম অংশ বলে দেয় **root কখন** দেখা হবে:

   - **Pre**order: root আগে (Root, Left, Right)
   - **In**order: root মাঝখানে (Left, Root, Right)
   - **Post**order: root শেষে (Left, Right, Root)

   **এবার প্রশ্নটা সমাধান করি**

   উপরের tree-তে inorder চালাই:

   - ধাপ ১: 8-এর left subtree হলো 3, 1, 6। সেখানেও আগে left (1), তারপর root (3), তারপর right (6)। পেলাম **1, 3, 6**।
   - ধাপ ২: এবার root: **8**।
   - ধাপ ৩: Right subtree: 10-এর left নেই, তাই আগে 10, তারপর 14। পেলাম **10, 14**।
   - ধাপ ৪: সব মিলিয়ে 1, 3, 6, 8, 10, 14। এটাই ascending order (ছোট থেকে বড়)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Preorder এখানে দেয় 8, 3, 1, 6, 10, 14। শুরুতেই 8, তাই সাজানো নয়।
   - (b) "Preorder Inorder" দুটি আলাদা traversal-এর নাম একসাথে লেখা। এ নামে কোনো একক traversal নেই; সম্ভবত ছাপার ভুল।
   - (c) Level-order উপরের level থেকে পড়ে: 8, 3, 10, 1, 6, 14। এটাও সাজানো নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - BST + inorder = ascending order। BST + উল্টো inorder (Right, Root, Left) = descending order।
   - সাধারণ binary tree-তে inorder সাজানো না-ও হতে পারে। সাজানো হওয়ার কারণ BST-এর নিয়ম।
   - Level order-এ লাগে **queue**; বাকি তিনটিতে লাগে **stack** বা recursion।
   - Inorder-এর সাথে preorder বা postorder জানা থাকলে binary tree-টি একভাবেই আঁকা যায়।

   </blockquote>
   </details>

4. **Which traversal method is used to visit nodes in a tree?** *[Senior Officer (IT) 2026 NPU PreliAna 122], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 821]*  
   (a) Deque  
   (b) BFS  
   (c) Queue  
   (d) Stack

   answer: b — BFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) BFS।** চারটির মধ্যে শুধু BFS-ই node ঘোরার একটি পদ্ধতি, বাকি তিনটি data রাখার কাঠামো।

   **আগে বেসিকটা বুঝি**

   দুটি জিনিস আলাদা করে চিনুন:

   - **Data structure:** data রাখার পাত্র। যেমন stack, queue, deque।
   - **Traversal method:** কোন ক্রমে সব node দেখব, সেই **নিয়ম**। যেমন BFS, DFS।

   Tree ঘোরার বড় দুটি নিয়ম:

   - **BFS (Breadth First Search):** আগে এক level-এর সব node, তারপর পরের level। এর আরেক নাম **level order traversal**।
   - **DFS (Depth First Search):** একটি branch ধরে যত গভীরে পারা যায় যাওয়া, তারপর ফিরে এসে অন্য branch। Preorder, inorder, postorder এই দলের।

   ![একই আকারের দুটি tree; বামেরটিতে BFS-এর ক্রম level ধরে 1 থেকে 7, ডানেরটিতে DFS-এর ক্রম branch ধরে](images/data-structure-bfs-vs-dfs-order-0055.svg)
   *Node-এর ভেতরের সংখ্যা মানে সেটি কত নম্বরে দেখা হলো।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চাইছে "traversal **method**", অর্থাৎ ঘোরার নিয়ম।
   - ধাপ ২: Deque, Queue, Stack নিয়ম নয়, এগুলো data structure।
   - ধাপ ৩: তাই উত্তর **BFS**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Deque (double-ended queue) এমন queue, যার দুই মাথা দিয়েই ঢোকানো ও বের করা যায়।
   - (c) Queue BFS-কে **সাহায্য** করে: কোন node-এর পালা পরে আসবে, তা লাইনে রাখে। কিন্তু queue নিজে traversal নয়।
   - (d) Stack একইভাবে DFS-কে সাহায্য করে, নিজে traversal নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Traversal | সাহায্যকারী data structure |
   |---|---|
   | BFS / level order | queue |
   | DFS (preorder, inorder, postorder) | stack বা recursion |

   - দুটোতেই প্রতিটি node একবার দেখা হয়, তাই n টি node-এর tree-তে সময় O(n)।
   - Unweighted graph-এ সবচেয়ে কম edge-এর পথ বের করতে BFS লাগে।

   </blockquote>
   </details>

5. **Which of the following represents the post-order traversal of a binary tree?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 122], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 880]*  
   (a) 2, 3, 4, 7, 8, 10, 13, 15, 18  
   (b) 2, 4, 8, 7, 3, 15, 18, 13, 10  
   (c) 10,3, 2, 7, 4, 8, 13, 18, 15  
   (d) 10, 3, 13, 2, 7, 18, 4, 8, 15

   answer: b — 2, 4, 8, 7, 3, 15, 18, 13, 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2, 4, 8, 7, 3, 15, 18, 13, 10।** Post-order-এ root আসে সবার শেষে, আর শুধু এই তালিকাই root 10 দিয়ে শেষ হয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে tree-এর ছবি নেই, শুধু চারটি তালিকা আছে। আসলে চারটিই **একই tree**-কে চার নিয়মে ঘোরার ফল। নিয়মগুলো:

   - **Preorder:** Root, Left, Right। Root সবার **আগে**।
   - **Inorder:** Left, Root, Right। Binary search tree হলে ফল ছোট থেকে বড় সাজানো।
   - **Postorder:** Left, Right, Root। Root সবার **শেষে**।
   - **Level order:** উপর থেকে এক level করে নিচে। এখানেও root আগে।

   (a) পুরো সাজানো, তাই ওটা একটি binary search tree-এর inorder। (c) শুরু হয়েছে 10 দিয়ে, তাই root হলো 10।

   **এবার প্রশ্নটা সমাধান করি**

   (c)-র preorder 10, 3, 2, 7, 4, 8, 13, 18, 15 থেকে tree আঁকি। প্রতিটি মান root-এর চেয়ে ছোট হলে left-এ, বড় হলে right-এ যায়।

   ![Root 10-এর BST; লাল সংখ্যায় postorder-এর ক্রম, 2 প্রথমে আর 10 নবম](images/data-structure-bst-postorder-nine-0056.svg)
   *লাল সংখ্যা ধরে 1 থেকে 9 পর্যন্ত চোখ চালান। Root 10-এর পালা সবার শেষে।*

   - ধাপ ১: আগে left subtree (root 3)। তার left হলো 2, তাই **2**।
   - ধাপ ২: 3-এর right হলো 7। 7-এর দুই child আগে, তারপর 7 নিজে: **4, 8, 7**। এরপর **3**।
   - ধাপ ৩: এবার right subtree (root 13)। তার নিচে 18, আর 18-এর নিচে 15। নিচ থেকে উপরে: **15, 18, 13**।
   - ধাপ ৪: সবশেষে root **10**।
   - ফল: 2, 4, 8, 7, 3, 15, 18, 13, 10।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ছোট থেকে বড় সাজানো, তাই এটা **inorder**।
   - (c) Root 10 দিয়ে শুরু, তারপর পুরো left অংশ: এটা **preorder**।
   - (d) 10, তারপর 3 ও 13, তারপর 2, 7, 18: এক level করে নামছে, তাই এটা **level order**।

   **পরীক্ষার জন্য মনে রাখুন**

   - দ্রুত চেনার উপায়: তালিকার **শেষে** root থাকলে postorder, **শুরুতে** থাকলে preorder বা level order।
   - BST-এর inorder সবসময় ascending।
   - Inorder-এর সাথে preorder বা postorder থাকলে tree নিশ্চিতভাবে আঁকা যায়। শুধু preorder + postorder দিয়ে সাধারণত যায় না, যদি না tree-টি full হয় (প্রতিটি node-এর 0 বা 2 child)।

   </blockquote>
   </details>

6. **Given a binary tree with root 10, left subtree rooted at 5, and right subtree rooted at 15, which of the following is the post-order traversal?** *[Senior Officer (IT) 2025 (2022 based) NPU PreliAna 122], [NPU PreliAna clouditorg exam], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 882]*  
   (a) 10, 5, 15  
   (b) 5, 15, 10  
   (c) 15, 5, 10  
   (d) 5, 10, 15

   answer: b — 5, 15, 10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 5, 15, 10।** Post-order-এ আগে left, তারপর right, আর root সবার শেষে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের কথাগুলো ছবিতে বসাই। Root মানে সবার উপরের node, এখানে 10। তার left-এ 5, right-এ 15:

   ```text
         10
        /  \
       5    15
   ```

   **Traversal** মানে সব node একবার করে দেখা। তিনটি নিয়মেই left আসে right-এর আগে। বদলায় শুধু **root-এর জায়গা**, আর নামই সেটা বলে দেয়:

   - **pre** = আগে: Root, Left, Right
   - **in** = মাঝে: Left, Root, Right
   - **post** = পরে: Left, Right, Root

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Left subtree: এতে শুধু **5**।
   - ধাপ ২: Right subtree: এতে শুধু **15**।
   - ধাপ ৩: সবশেষে root: **10**।
   - ফল: 5, 15, 10।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 10, 5, 15: root আগে এসেছে, তাই এটা **preorder**। এই tree-তে level order-ও একই।
   - (c) 15, 5, 10: right এসেছে left-এর আগে। প্রচলিত তিনটি নিয়মের কোনোটিতেই তা হয় না।
   - (d) 5, 10, 15: root মাঝে, তাই এটা **inorder**। মানগুলো সাজানো দেখে অনেকে ভুল করে এটা দাগান।

   **পরীক্ষার জন্য মনে রাখুন**

   | নিয়ম | এই tree-তে ফল |
   |---|---|
   | Preorder | 10, 5, 15 |
   | Inorder | 5, 10, 15 |
   | Postorder | 5, 15, 10 |
   | Level order | 10, 5, 15 |

   - Postorder-এর শেষ মান = root; preorder-এর প্রথম মান = root।
   - Postorder কাজে লাগে tree মুছতে (child আগে, parent পরে) আর expression tree থেকে postfix বের করতে।

   </blockquote>
   </details>

7. **** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 233]*  
    (a) Given the following traversals of a binary tree: Preorder: 3, 9, 20, 17, 6. In order: 9, 3, 17, 20, 6. Determine whether a binary tree can be constructed from the given traversals. If possible, construct the tree.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: হ্যাঁ, tree-টি বানানো যায়, আর তা একভাবেই।** Preorder বলে দেয় কে root, inorder বলে দেয় কে কোন পাশে।

   **আগে বেসিকটা বুঝি**

   এটি আসলে written ধাঁচের প্রশ্ন, option-এ শুধু প্রশ্নের কথাটাই ছাপা হয়েছে। দেওয়া আছে:

   - **Preorder:** 3, 9, 20, 17, 6। নিয়ম: Root, Left, Right। তাই যেকোনো অংশের **প্রথম** মানটিই সেই অংশের root।
   - **Inorder:** 9, 3, 17, 20, 6। নিয়ম: Left, Root, Right। তাই root-এর **বামে** যারা আছে তারা left subtree, **ডানে** যারা আছে তারা right subtree।

   একটি থেকে root, অন্যটি থেকে ভাগ। দুটো মিলালেই পুরো tree পাওয়া যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Preorder-এর প্রথম মান 3, তাই root = **3**।
   - ধাপ ২: Inorder-এ 3-এর বামে শুধু 9, ডানে 17, 20, 6। তাই left subtree = {9}, right subtree = {17, 20, 6}।
   - ধাপ ৩: Left-এ একটিই node, তাই 3-এর left child = **9**।
   - ধাপ ৪: Preorder-এ 3 আর 9 বাদ দিলে থাকে 20, 17, 6। প্রথমটি 20, তাই right subtree-এর root = **20**।
   - ধাপ ৫: Inorder-এর 17, 20, 6 অংশে 20-এর বামে 17, ডানে 6। তাই 20-এর left child **17**, right child **6**।

   ![Root 3, left child 9, right child 20; 20-এর left child 17 ও right child 6](images/data-structure-build-tree-pre-in-0058.svg)
   *তৈরি হওয়া tree।*

   **মিলিয়ে দেখি:** এই tree-এর preorder = 3, 9, 20, 17, 6 এবং inorder = 9, 3, 17, 20, 6। দুটোই প্রশ্নের সাথে মেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Inorder + preorder দিলে একটিমাত্র tree হয় (মানগুলো আলাদা হলে)। Inorder + postorder দিলেও তা-ই।
   - Postorder দেওয়া থাকলে root খুঁজবেন **শেষ** মানে।
   - Preorder + postorder দিয়ে সাধারণত একাধিক tree হতে পারে। শুধু **full binary tree** হলে (প্রতিটি node-এর 0 বা 2 child) একটিই হয়।
   - শুধু একটি traversal দিয়ে সাধারণ binary tree নিশ্চিত করা যায় না।

   </blockquote>
   </details>

8. **Which traversal will you perform to sort the elements of a binary search tree?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 848]*  
   (a) Preorder  
   (b) Postorder  
   (c) Inorder  
   (d) Level order

   answer: c — Inorder  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Inorder।** BST-কে inorder-এ পড়লেই element-গুলো ছোট থেকে বড় ক্রমে বেরিয়ে আসে, আলাদা করে sort করতে হয় না।

   **আগে বেসিকটা বুঝি**

   **Binary search tree (BST)**-তে মান বসানোর সময়ই একটি নিয়ম মানা হয়: node-এর চেয়ে ছোট মান left-এ, বড় মান right-এ। মানে data আসলে আগে থেকেই অর্ধেক গোছানো থাকে। দরকার শুধু ঠিক ক্রমে পড়া।

   ধরুন 5, 2, 8, 1, 3 পরপর ঢোকানো হলো:

   ```text
           5
          / \
         2   8
        / \
       1   3
   ```

   **এবার প্রশ্নটা সমাধান করি**

   সাজানো তালিকায় একটি মানের আগে থাকে তার চেয়ে ছোটগুলো, পরে থাকে বড়গুলো। BST-তে ছোটরা left-এ, বড়রা right-এ। তাই পড়ার ক্রম হতে হবে **Left, Root, Right**, আর এটাই inorder।

   - ধাপ ১: 5-এর left অংশ: 1, 2, 3
   - ধাপ ২: নিজে: 5
   - ধাপ ৩: right অংশ: 8
   - ফল: 1, 2, 3, 5, 8

   এভাবে BST বানিয়ে inorder পড়ে sort করার নাম **tree sort**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Preorder দেয় 5, 2, 1, 3, 8। Root আগে চলে আসে।
   - (b) Postorder দেয় 1, 3, 2, 8, 5। Root চলে যায় শেষে।
   - (d) Level order দেয় 5, 2, 8, 1, 3। Level ধরে পড়ায় ছোট-বড় মিশে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - BST-এর inorder = ascending; উল্টো inorder (Right, Root, Left) = descending।
   - কোনো binary tree-এর inorder সাজানো না হলে সেটি BST নয়। BST যাচাইয়ের সহজ উপায় এটাই।
   - সবচেয়ে ছোট মান: একটানা left-এ গেলে শেষ node। সবচেয়ে বড় মান: একটানা right-এ গেলে শেষ node।
   - Search, insert, delete-এর সময় tree-এর height-এর সমান: balanced হলে O(log n), এক দিকে হেলে গেলে O(n)।

   </blockquote>
   </details>

9. **A tree with K leaves has at least** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 855]*  
   (a) K  
   (b) K – 1  
   (c) K + 1  
   (d) 2K

   answer: c — K + 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) K + 1।** K টি leaf-কে জোড়া লাগাতে মাঝে অন্তত আরও একটি node লাগে, তাই মোট node কমপক্ষে K + 1।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি অসম্পূর্ণ ছাপা: "at least" কী, তা লেখা নেই। ধরে নেওয়া হয় জানতে চাওয়া হয়েছে কমপক্ষে কতগুলো **node (vertex)** আছে।

   - **Tree:** এমন graph, যেখানে সব node পরস্পর যুক্ত, কিন্তু কোনো চক্র (cycle) নেই।
   - **Leaf:** যে node-এর সাথে মাত্র **একটি** edge লাগানো। এটি একদম কিনারার node।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন K = 4। চারটি leaf আছে: L1, L2, L3, L4।
   - ধাপ ২: এদের সরাসরি একে অন্যের সাথে জোড়া যায় না। L1-কে L2-র সাথে জুড়লে দুজনেরই একমাত্র edge শেষ, আর L3, L4 আলাদা পড়ে থাকে।
   - ধাপ ৩: তাই leaf নয় এমন অন্তত একটি node লাগবে, যার সাথে সবাই জোড়া থাকবে।
   - ধাপ ৪: একটিতেই কাজ হয়ে যায়। এই আকারের নাম **star**।

   ![মাঝে একটি node C, তার চারপাশে চারটি leaf L1 থেকে L4](images/data-structure-star-tree-k-leaves-0060.svg)
   *সবচেয়ে কম node-এর tree: K টি leaf আর মাঝে 1টি node।*

   তাই node অন্তত **K + 1**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) K মানে শুধু leaf-গুলোই আছে, জোড়া লাগানোর কেউ নেই। ব্যতিক্রম শুধু K = 2: একটি edge-এর দুই মাথাই leaf, তখন 2টি node-ই যথেষ্ট।
   - (b) K – 1 মানে leaf-এর চেয়েও কম node, যা অসম্ভব।
   - (d) 2K node-এর tree হতে পারে, তবে সেটা **সবচেয়ে কম** নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - n টি node-এর tree-তে edge ঠিক **n − 1**টি।
   - অন্তত 2টি node থাকলে tree-তে অন্তত **2টি leaf** থাকে।
   - n টি node-এর (n ≥ 3) tree-তে leaf সর্বোচ্চ n − 1টি। Star-এ ঠিক ততগুলোই।
   - Full binary tree-তে (প্রতিটি node-এর 0 বা 2 child) leaf = internal node + 1।

   </blockquote>
   </details>

10. **Which case a suffix tree is useful for?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 855]*  
   (a) Fast string search  
   (b) Minimum out  
   (c) Sorting numbers  
   (d) Graph coloring

   answer: a — Fast string search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Fast string search।** Suffix tree একবার বানানো থাকলে বড় text-এর ভেতর যেকোনো শব্দ খুব দ্রুত খুঁজে পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   **Suffix** মানে কোনো শব্দের শেষ দিকের অংশ। "banana"-র suffix-গুলো: banana, anana, nana, ana, na, a।

   একটি কাজের কথা: text-এর ভেতরের যেকোনো টুকরো কোনো না কোনো suffix-এর **শুরুতে** থাকে। যেমন "nan" আছে "nana"-র শুরুতে।

   **Suffix tree** এমন একটি tree, যেখানে text-এর সব suffix রাখা থাকে। Edge-এ অক্ষর লেখা থাকে, আর root থেকে নিচে নামলে অক্ষরগুলো জুড়ে একেকটি suffix হয়। `$` চিহ্নটি শব্দের শেষ বোঝায়।

   ![banana শব্দের suffix tree; root থেকে a, তারপর na ধরে নামলে ana পাওয়া যায়](images/data-structure-suffix-tree-banana-0061.svg)
   *সবুজ পথ দেখুন: "ana" খুঁজতে মাত্র তিনটি অক্ষর মেলাতে হলো।*

   **এবার প্রশ্নটা সমাধান করি**

   "banana"-র ভেতর "ana" আছে কি না খুঁজি:

   - ধাপ ১: Root থেকে `a` লেখা edge ধরে নামি।
   - ধাপ ২: সেখান থেকে `na` লেখা edge ধরে নামি। "ana" মিলে গেল, তাই আছে।
   - ধাপ ৩: নিচে দুটি leaf আছে (ana, anana)। মানে "ana" দুই জায়গায় আছে।

   খোঁজার শব্দে m টি অক্ষর থাকলে লাগে **O(m)** সময়। Text যত বড়ই হোক, এতে বদলায় না। তাই এটি **fast string search**-এর জন্য।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) "Minimum out" কোনো পরিচিত কাজের নাম নয়। সবচেয়ে ছোট মান দ্রুত বের করতে লাগে min-heap।
   - (c) সংখ্যা sort করতে merge sort, quick sort, heap sort ইত্যাদি আছে।
   - (d) Graph coloring মানে পাশাপাশি node-এ আলাদা রং দেওয়া। এটি graph-এর সমস্যা, string-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Suffix tree-এর ব্যবহার: pattern search, longest repeated substring, longest common substring, longest palindrome।
   - **Ukkonen's algorithm** দিয়ে suffix tree বানানো যায় linear time-এ, মানে O(n)।
   - **Trie (prefix tree)** শব্দের শুরু ধরে খোঁজে: dictionary, autocomplete।
   - String matching-এর অন্য algorithm: KMP, Boyer-Moore, Rabin-Karp।

   </blockquote>
   </details>

11. **Level order traversal of a rooted tree can be done by starting from root and performing-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 902], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 507 (ET: ANZA)]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Breadth first search।** Level order মানে এক level শেষ করে পরের level, আর BFS ঠিক এভাবেই চলে।

   **আগে বেসিকটা বুঝি**

   **Rooted tree** মানে যার একটি নির্দিষ্ট শুরুর node (root) আছে। Root থাকে level 0-তে, তার child-রা level 1-এ, তাদের child-রা level 2-এ।

   **Level order traversal** মানে level 0, তারপর level 1, তারপর level 2, এভাবে দেখা।

   **Breadth** মানে প্রস্থ, **depth** মানে গভীরতা। BFS আগে পাশাপাশি ছড়ায়, DFS আগে নিচে নামে।

   **এবার প্রশ্নটা সমাধান করি**

   BFS-এ একটি **queue** (লাইন: আগে এলে আগে যায়) থাকে। এই tree-তে চালিয়ে দেখি:

   ```text
           A
          / \
         B   C
        / \   \
       D   E   F
   ```

   | ধাপ | বের করে দেখলাম | Child ঢোকানোর পর queue |
   |---|---|---|
   | শুরু | – | A |
   | ১ | A | B, C |
   | ২ | B | C, D, E |
   | ৩ | C | D, E, F |
   | ৪ | D | E, F |
   | ৫ | E | F |
   | ৬ | F | খালি |

   দেখার ক্রম: A, B, C, D, E, F। Child-রা লাইনের পেছনে দাঁড়ায়, তাই এক level শেষ না হলে পরের level-এর পালা আসে না। অর্থাৎ BFS = level order।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "Deep search" নামে কোনো প্রচলিত algorithm নেই। DFS-এর মতো শোনায়, তাই ফাঁদ।
   - (b) "Root search" নামেও কোনো প্রচলিত algorithm নেই।
   - (c) Depth first search এক branch ধরে গভীরে যায়: A, B, D, E, C, F। এতে D চলে আসে C-র আগে, তাই level order নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | BFS | DFS |
   |---|---|---|
   | লাগে | queue | stack বা recursion |
   | Tree-তে দেয় | level order | preorder, inorder, postorder |
   | পরিচিত ব্যবহার | unweighted graph-এ সবচেয়ে কম edge-এর পথ | cycle খোঁজা, topological sort |

   - n টি node-এর tree-তে দুটোই O(n)।

   </blockquote>
   </details>

12. **Suppose the numbers 7, 5, 1, 8, 3, 6, 0, 9, 4, 2 are inserted in that order into an initially empty binary search tree. The binary search tree uses the usual ordering on natural numbers. What is the in-order traversal sequence of the resultant tree?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 NPU PreliAna 123], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 901], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 506 (ET: ANZA)]*  
   (a) 9 8 6 4 2 3 0 1 5 7  
   (b) 0 2 4 3 1 6 5 9 8 7  
   (c) 7 5 1 0 3 2 4 6 8 9  
   (d) 0 1 2 3 4 5 6 7 8 9

   answer: d — 0 1 2 3 4 5 6 7 8 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 0 1 2 3 4 5 6 7 8 9।** BST-এর in-order সবসময় ছোট থেকে বড় সাজানো, সংখ্যাগুলো যে ক্রমেই ঢোকানো হোক।

   **আগে বেসিকটা বুঝি**

   **Binary search tree (BST)**-তে নতুন সংখ্যা বসানোর নিয়ম:

   - Root থেকে শুরু করুন।
   - নতুন সংখ্যা node-এর চেয়ে ছোট হলে left-এ, বড় হলে right-এ যান।
   - খালি জায়গা পেলে সেখানে বসান।

   "Usual ordering on natural numbers" মানে সাধারণ ছোট-বড়র হিসাব: 0, তারপর 1, তারপর 2।

   **In-order traversal** মানে Left, তারপর Root, তারপর Right।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রথম সংখ্যা 7 হয় root।
   - ধাপ ২: 5 ছোট, তাই 7-এর left-এ। 1 আরও ছোট, তাই 5-এর left-এ। 8 বড়, তাই 7-এর right-এ।
   - ধাপ ৩: 3: 7-এর left, 5-এর left, 1-এর right। এভাবে 6, 0, 9, 4, 2-ও বসে।

   ![7, 5, 1, 8, 3, 6, 0, 9, 4, 2 ঢোকানোর পর BST; root 7](images/data-structure-bst-ten-keys-0063.svg)
   *সবুজ 7 root। নীলগুলো তার চেয়ে ছোট, কমলাগুলো বড়।*

   - ধাপ ৪: Left অংশ দেয় 0 1 2 3 4 5 6, তারপর root 7, তারপর right অংশ 8 9।
   - ফল: **0 1 2 3 4 5 6 7 8 9**।

   **Shortcut:** in-order চাইলে tree আঁকারই দরকার নেই। শুধু সংখ্যাগুলো ছোট থেকে বড় সাজান।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 9 8 6 4 2 3 0 1 5 7: এটি (c)-র ঠিক উল্টো তালিকা, মানে pre-order-কে শেষ থেকে পড়া।
   - (b) 0 2 4 3 1 6 5 9 8 7: root 7 সবার শেষে, তাই এটা **post-order**।
   - (c) 7 5 1 0 3 2 4 6 8 9: root 7 সবার আগে, তাই এটা **pre-order**।

   **পরীক্ষার জন্য মনে রাখুন**

   - ঢোকানোর ক্রম বদলালে BST-এর **আকার** বদলায়, in-order বদলায় না।
   - সাজানো সংখ্যা (1, 2, 3, ...) পরপর ঢোকালে tree এক দিকে লম্বা হয়ে যায় (skewed), তখন search O(n)।
   - Pre-order-এ root প্রথমে, post-order-এ root শেষে।

   </blockquote>
   </details>

13. **Suppose you are given a binary tree with 11 nodes, such that each node has exactly either zero or two children. The maximum height of the tree will be-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 902], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 507 (ET: ANZA)], [Combined Bank Officer (IT) 2024 NPU PreliAna 123]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: d — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 5।** প্রতি level-এ একটি করে node-কে নিচে বাড়ালে 11টি node দিয়ে সর্বোচ্চ 5 ধাপ নামা যায়।

   **আগে বেসিকটা বুঝি**

   - "Exactly either zero or two children" মানে প্রতিটি node-এর child হয় 0টি, নয় 2টি। একটি child থাকা চলবে না। এমন tree-এর নাম **full binary tree**।
   - **Internal node:** যার child আছে (এখানে সবসময় 2টি)। **Leaf:** যার child নেই।
   - **Height:** root থেকে সবচেয়ে দূরের leaf পর্যন্ত পথে কতটি **edge** (দাগ) আছে।

   Tree বাড়ে কীভাবে? একটি leaf-এর নিচে একসাথে **2টি** node যোগ হয়। তাই সবচেয়ে লম্বা করতে চাইলে প্রতিবার সবচেয়ে নিচের leaf-টিকেই বাড়াতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: শুরুতে শুধু root: 1টি node, height 0।
   - ধাপ ২: প্রতিবার 2টি node যোগ করলে height বাড়ে 1।
   - ধাপ ৩: 11 − 1 = 10টি node বাকি। 10 ÷ 2 = 5 বার বাড়ানো যায়।
   - ধাপ ৪: তাই সর্বোচ্চ height = **5**।

   ![11টি node-এর সবচেয়ে লম্বা full binary tree; সবুজ 5টি internal node, নীল 6টি leaf](images/data-structure-tall-full-tree-11-nodes-0064.svg)
   *মোটা সবুজ পথটি গুনুন: 5টি edge।*

   হাতে গোনা হিসাবটাই সূত্র:

   $$h_{max} = \frac{n - 1}{2} = \frac{11 - 1}{2} = 5$$

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2 অসম্ভব: height 2-এর tree-তে সর্বোচ্চ 1 + 2 + 4 = 7টি node ধরে।
   - (b) 3 হলো **সবচেয়ে কম** height। যতটা পারা যায় ছড়িয়ে দিলে 11টি node height 3-এ আঁটে।
   - (c) 4-এর পরও 2টি node বাকি থাকে, তা দিয়ে আরেক ধাপ নামা যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Full binary tree-তে leaf = internal node + 1। এখানে 5 + 1 = 6, মোট 11।
   - মোট node n = 2I + 1, তাই n সবসময় **বিজোড়**।
   - সর্বোচ্চ height = (n − 1)/2; সর্বনিম্ন height = ⌊log₂ n⌋।
   - কোনো বই height গোনে level দিয়ে (root = 1)। তখন উত্তর হতো 6, যা option-এ নেই।

   </blockquote>
   </details>

14. **A binary search tree is constructed by inserting the numbers, 60 25 72 15 30 68 13 18 in order. The number of nodes in the left sub tree is-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 902], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 507 (ET: ANZA)], [Combined Bank Officer (IT) 2024 NPU PreliAna 123]*  
   (a) 4  
   (b) 5  
   (c) 6  
   (d) 8

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 5।** প্রথম সংখ্যা 60 root হয়, আর তার চেয়ে ছোট পাঁচটি সংখ্যাই left দিকে যায়।

   **আগে বেসিকটা বুঝি**

   **Binary search tree (BST)**-তে নিয়ম একটাই: ছোট মান left-এ, বড় মান right-এ। প্রথম যে সংখ্যা ঢোকে, সেটাই **root** (সবার উপরের node)।

   **Left subtree** মানে root-এর left child এবং তার নিচের **সবাই**, শুধু একটি node নয়।

   **এবার প্রশ্নটা সমাধান করি**

   60 25 72 15 30 68 13 18 পরপর ঢোকাই:

   | সংখ্যা | পথ | কোথায় বসল |
   |---|---|---|
   | 60 | – | root |
   | 25 | 25 < 60 | 60-এর left |
   | 72 | 72 > 60 | 60-এর right |
   | 15 | < 60, < 25 | 25-এর left |
   | 30 | < 60, > 25 | 25-এর right |
   | 68 | > 60, < 72 | 72-এর left |
   | 13 | < 60, < 25, < 15 | 15-এর left |
   | 18 | < 60, < 25, > 15 | 15-এর right |

   ![Root 60-এর BST; নীল বাক্সে left subtree-এর পাঁচটি node 25, 15, 30, 13, 18](images/data-structure-bst-left-subtree-count-0065.svg)
   *নীল বাক্সের ভেতরের node গুনুন।*

   Left subtree-তে আছে 25, 15, 30, 13, 18, অর্থাৎ **5টি**।

   **Shortcut:** tree না এঁকে শুধু গুনুন, 60-এর চেয়ে ছোট সংখ্যা কয়টি। উত্তর একই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 4 আসে root-এর নিচের একটি ছোট সংখ্যা গুনতে ভুলে গেলে, যেমন শেষের 18।
   - (c) 6 আসে root 60-কেও গুনে ফেললে। Root নিজে left subtree-এর অংশ নয়।
   - (d) 8 হলো পুরো tree-এর মোট node।

   **পরীক্ষার জন্য মনে রাখুন**

   - Root-এর left subtree-এর node সংখ্যা = প্রথম সংখ্যার চেয়ে ছোট সংখ্যা কয়টি। Right subtree-তে বাকিগুলো (এখানে 72, 68)।
   - এই tree-এর inorder: 13, 15, 18, 25, 30, 60, 68, 72।
   - Height 3 (60 → 25 → 15 → 13 পথে 3টি edge)। Leaf চারটি: 13, 18, 30, 68।

   </blockquote>
   </details>

15. **What is the minimum node for binary tree?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** For a binary tree, max node = [2^{\text{h}} + 1] and min node = [2\text{h} + 1].

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: height h হলে সর্বনিম্ন node h + 1, আর সর্বোচ্চ 2^(h+1) − 1।** ছাপা "Ans" লাইনের সূত্র দুটি সাধারণ binary tree-এর জন্য ঠিক নয়, নিচে কারণসহ দেখানো হলো।

   **আগে বেসিকটা বুঝি**

   - **Binary tree:** যার প্রতিটি node-এর সর্বোচ্চ 2টি child। 0, 1 বা 2, সবই চলে।
   - **Height (h):** root থেকে সবচেয়ে দূরের leaf পর্যন্ত পথে edge-এর সংখ্যা। শুধু root থাকলে height 0।
   - Height h হলে level থাকে level 0 থেকে level h পর্যন্ত, মোট **h + 1**টি।

   **এবার প্রশ্নটা সমাধান করি**

   ![Height 2-এর দুটি tree: বামে 3টি node-এর একটানা শিকল, ডানে 7টি node-এর ভরা tree](images/data-structure-min-max-nodes-height-2-0066.svg)
   *দুটিরই height 2, কিন্তু node 3টি আর 7টি।*

   - ধাপ ১ (সবচেয়ে কম): প্রতিটি level-এ অন্তত 1টি node লাগবেই, নইলে নিচে নামা যায় না। Level h + 1টি, তাই সর্বনিম্ন **h + 1**।
   - ধাপ ২ (সবচেয়ে বেশি): প্রতিটি level পুরো ভরে দিলে 1, 2, 4, 8, ... করে দ্বিগুণ হয়।

   $$1 + 2 + 4 + \dots + 2^h = 2^{h+1} - 1$$

   - ধাপ ৩ (h = 2 বসিয়ে দেখি): সর্বনিম্ন 2 + 1 = 3, সর্বোচ্চ 2³ − 1 = 7। ছবির সাথে মেলে।

   **ছাপা সূত্র দুটিতে সমস্যা কোথায়?**

   - "max = 2^h + 1": h = 2 দিলে হয় 5, কিন্তু আসলে 7টি node ধরে। সম্ভবত 2^(h+1) − 1 লিখতে গিয়ে ছাপার ভুল।
   - "min = 2h + 1": এটি **full binary tree**-এর সর্বনিম্ন, যেখানে প্রতিটি node-এর 0 বা 2 child হতেই হবে। সাধারণ binary tree-তে এ শর্ত নেই। h = 2 হলে এটি দেয় 5, অথচ ছবিতে 3টি node-ই যথেষ্ট।

   **পরীক্ষার জন্য মনে রাখুন**

   | Height কীভাবে গোনা | সর্বনিম্ন node | সর্বোচ্চ node |
   |---|---|---|
   | edge দিয়ে (root-এর height 0) | h + 1 | 2^(h+1) − 1 |
   | level দিয়ে (root-এর height 1) | h | 2^h − 1 |

   - Full binary tree-তে সর্বনিম্ন 2h + 1 (edge দিয়ে গুনলে)।
   - Level i-তে সর্বোচ্চ node 2^i (root level 0)।
   - n টি node-এর সর্বনিম্ন height ⌊log₂ n⌋, সর্বোচ্চ n − 1।

   </blockquote>
   </details>

16. **What is the minimum number of nodes in a binary tree of height h?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: h + 1।** প্রতিটি level-এ মাত্র একটি করে node রেখে লম্বা শিকলের মতো tree বানালে সবচেয়ে কম node লাগে।

   **আগে বেসিকটা বুঝি**

   **Binary tree**-তে প্রতিটি node-এর child 0, 1 বা 2টি হতে পারে।

   **Height** মানে root থেকে সবচেয়ে নিচের leaf পর্যন্ত নামতে কয়টি edge পার হতে হয়। বাড়ির সাথে তুলনা করুন: নিচতলা (0) থেকে h তলা উপরে উঠলে মোট তলা হয় h + 1টি। Tree-তেও level 0 থেকে level h পর্যন্ত মোট **h + 1**টি level।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Level h পর্যন্ত পৌঁছাতে হলে মাঝের কোনো level খালি রাখা যাবে না। তাই প্রতি level-এ **অন্তত 1টি** node চাই।
   - ধাপ ২: Binary tree-তে একটি child থাকা বৈধ। তাই প্রতি level-এ ঠিক 1টি রাখলেই চলে।
   - ধাপ ৩: Level h + 1টি, প্রতিটিতে 1টি node। মোট **h + 1**।

   ![Height 2-এর দুটি tree: বামে সবচেয়ে কম 3টি node, ডানে সবচেয়ে বেশি 7টি node](images/data-structure-min-max-nodes-height-2-0066.svg)
   *বামের শিকলটি দেখুন: h = 2, node = 3 = h + 1।*

   যে tree-তে সবার একটি করে child, তার নাম **skewed tree** (এক দিকে হেলে পড়া tree)।

   **খেয়াল করুন:** কিছু বইয়ে height গোনা হয় level দিয়ে, মানে শুধু root থাকলে height 1। সেই হিসাবে উত্তর হয় **h**। প্রশ্নে option থাকলে দেখুন কোন হিসাবটি মেলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Height h (edge দিয়ে) | সর্বনিম্ন | সর্বোচ্চ |
   |---|---|---|
   | সাধারণ binary tree | h + 1 | 2^(h+1) − 1 |
   | Full binary tree (0 বা 2 child) | 2h + 1 | 2^(h+1) − 1 |

   - BST skewed হয়ে গেলে linked list-এর মতো আচরণ করে, search হয় O(n)।
   - n টি node দিয়ে সর্বোচ্চ height n − 1 (skewed), সর্বনিম্ন ⌊log₂ n⌋।

   </blockquote>
   </details>

17. **In a complete k-ary tree, every internal node has exactly k children. The number of leaves in such a tree with n internal nodes is-** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 26 (ET: BIBM)], [NPU PreliAna 128]*  
   (a) (n-1)k+1  
   (b) nk  
   (c) n(k-1)  
   (d) n(k-1)+1

   answer: d — n(k-1)+1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) n(k-1)+1।** সব node গুনে তার থেকে internal node বাদ দিলেই leaf-এর সংখ্যা পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **k-ary tree:** যেখানে একটি node-এর সর্বোচ্চ k টি child। k = 2 হলে সেটাই binary tree।
   - **Internal node:** যার child আছে। প্রশ্ন বলছে, প্রত্যেকের ঠিক **k** টি child।
   - **Leaf:** যার কোনো child নেই।
   - **n:** internal node-এর সংখ্যা। (মোট node নয়, এখানেই ভুল হয়।)

   ছোট উদাহরণ: k = 3, n = 2।

   ![k = 3 ও n = 2 হলে tree; সবুজ 2টি internal node, নীল 5টি leaf](images/data-structure-k-ary-leaves-0068.svg)
   *নীল L গুনুন: 5টি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: n টি internal node-এর প্রত্যেকের k টি child। মোট child = **nk**। ছবিতে 2 × 3 = 6।
   - ধাপ ২: Root ছাড়া প্রত্যেক node কারও না কারও child। তাই মোট node = nk + 1 (root-এর জন্য 1)। ছবিতে 7।
   - ধাপ ৩: Leaf = মোট node − internal node = nk + 1 − n।
   - ধাপ ৪: সাজালে হয়:

   $$nk - n + 1 = n(k-1) + 1$$

   ছবিতে মেলাই: 2 × (3 − 1) + 1 = 5। ঠিক আছে।

   **বাকি অপশনগুলো কেন ভুল**

   ছবির মান n = 2, k = 3 বসালে সঠিক সূত্রে 5 আসতে হবে।

   - (a) (n-1)k+1 = 1 × 3 + 1 = 4। মেলে না।
   - (b) nk = 6। এটি সব child-এর সংখ্যা, যার মধ্যে internal node-ও আছে।
   - (c) n(k-1) = 4। Root যে কারও child নয়, সেই +1 বাদ পড়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - সূত্র ভুলে গেলে ছোট একটি tree এঁকে option-গুলোতে মান বসান।
   - মোট node = nk + 1; leaf = n(k − 1) + 1।
   - k = 2 বসালে leaf = n + 1, অর্থাৎ full binary tree-তে leaf = internal + 1।
   - উল্টো প্রশ্ন: leaf 41, internal 10 হলে 41 = 10(k − 1) + 1, তাই k = 5।

   </blockquote>
   </details>

18. **Access time of the symbolic table will be logarithmic if it is implemented by-** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 28 (ET: BIBM)], [NPU PreliAna 616], [NPU PreliAna 628]*  
   (a) Linear list  
   (b) Search tree  
   (c) Hash table  
   (d) Self organization list

   answer: b — Search tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Search tree।** Search tree-তে প্রতি ধাপে প্রায় অর্ধেক নাম বাদ পড়ে যায়, তাই খোঁজার সময় হয় logarithmic।

   **আগে বেসিকটা বুঝি**

   - **Symbol table** (প্রশ্নে "symbolic table"): compiler-এর একটি তালিকা। Program-এর প্রতিটি variable, function ইত্যাদির নাম, type, scope এখানে লেখা থাকে। Compiler বারবার এখানে নাম খোঁজে।
   - **Access time:** একটি নাম খুঁজে পেতে কত ধাপ লাগে।
   - **Logarithmic, O(log n):** data দ্বিগুণ হলে ধাপ বাড়ে মাত্র 1টি। প্রতি ধাপে বাকি data অর্ধেক হলে এমন হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন table-এ 1000টি নাম আছে।

   - ধাপ ১: **Search tree**-তে প্রতিটি node-এ তুলনা করে হয় left-এ, নয় right-এ যাই। অন্য দিকটা আর দেখতে হয় না।
   - ধাপ ২: তাই বাকি থাকে 1000, 500, 250, 125, ... এভাবে।
   - ধাপ ৩: প্রায় 10 বার অর্ধেক করলেই 1-এ পৌঁছাই, কারণ 2^10 = 1024। এটাই log₂ n।

   তুলনা:

   | কীভাবে বানানো | একটি নাম খুঁজতে | 1000টি নামে আনুমানিক ধাপ |
   |---|---|---|
   | Linear list | O(n) | 1000 পর্যন্ত |
   | Search tree (balanced) | **O(log n)** | প্রায় 10 |
   | Hash table | গড়ে O(1) | প্রায় 1 |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Linear list-এ একটার পর একটা দেখতে হয়, তাই linear, O(n)।
   - (c) Hash table নাম থেকে হিসাব করে সরাসরি জায়গা বের করে। গড়ে O(1), মানে logarithmic-এর চেয়েও দ্রুত। প্রশ্ন "সবচেয়ে দ্রুত" চায়নি, চেয়েছে "logarithmic"।
   - (d) Self-organizing list বেশি ব্যবহৃত নামকে সামনে আনে, তবু এটি list। খারাপ অবস্থায় O(n)।

   **পরীক্ষার জন্য মনে রাখুন**

   - বাস্তব compiler-এ symbol table-এর জন্য **hash table** সবচেয়ে বেশি ব্যবহৃত।
   - O(log n)-এর জন্য tree balanced থাকা চাই। এক দিকে হেলে পড়া BST-তে O(n) হয়ে যায়।
   - Hash table-এ বেশি collision (দুই নাম একই ঘরে পড়া) হলে O(n) পর্যন্ত হতে পারে।

   </blockquote>
   </details>

19. **How many children does a binary tree have?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) 2  
   b) 0  
   c) 0 or 1 or 2  
   d) Any number of children

   answer: c — 0 or 1 or 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 0 or 1 or 2।** Binary tree-তে একটি node-এর child সর্বোচ্চ দুটি, তাই 0, 1, 2 তিনটিই চলে।

   **আগে বেসিকটা বুঝি**

   **Tree**-তে node-গুলো উপরে-নিচে সাজানো থাকে। উপরের node হলো **parent**, তার ঠিক নিচে যুক্ত node হলো **child**।

   "Bi" মানে দুই। **Binary tree** মানে যেখানে প্রতিটি node-এর **সর্বোচ্চ** দুটি child: **left child** আর **right child**। "সর্বোচ্চ দুই" মানে "ঠিক দুই" নয়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি tree-তেই তিন রকম node দেখুন:

   ```text
           A
          / \
         B   C
        /
       D
   ```

   - A-এর child **2টি** (B, C)।
   - B-এর child **1টি** (D)।
   - C ও D-এর child **0টি**, এদের নাম **leaf**।

   তিনটিই বৈধ, তাই উত্তর "0 or 1 or 2"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2: শুধু সর্বোচ্চ সংখ্যাটা বলে। প্রত্যেকের ঠিক 2টি child হলে tree কখনো শেষই হতো না।
   - (b) 0: শুধু leaf-এর বেলায় সত্য।
   - (d) Any number of children: এটা সাধারণ tree (general tree)-এর বৈশিষ্ট্য।

   **পরীক্ষার জন্য মনে রাখুন**

   | Binary tree-এর ধরন | শর্ত |
   |---|---|
   | Full (strict) | প্রতিটি node-এর 0 বা 2 child, 1 চলবে না |
   | Complete | শেষ level ছাড়া সব ভরা, শেষ level বাম থেকে ভরা |
   | Perfect | সব internal node-এর 2 child, সব leaf একই level-এ |
   | Skewed | সবার একটি করে child, দেখতে শিকলের মতো |

   - Level i-তে সর্বোচ্চ node 2^i (root level 0)।

   </blockquote>
   </details>

20. **A B* tree can contain a maximum of 7 pointers in a node. What is the minimum number keys in leaves?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) 6  
   b) 3  
   c) 4  
   d) 7

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 4।** একটি node-এ সর্বোচ্চ 6টি key ধরে, আর B\* tree-র নিয়মে node অন্তত তিন ভাগের দুই ভাগ ভরা থাকতে হয়।

   **আগে বেসিকটা বুঝি**

   - **B-tree** জাতীয় tree-তে একটি node-এ অনেকগুলো **key** (খোঁজার মান) থাকে। Database-এর index বানাতে এগুলো লাগে।
   - **Pointer** মানে নিচের child node-এর ঠিকানা। Key-গুলো দেয়ালের মতো, pointer-গুলো দেয়ালের মাঝের ঘরের মতো। 6টি দেয়াল দিলে ঘর হয় 7টি:

   ```text
    p1 | k1 | p2 | k2 | p3 | k3 | p4 | k4 | p5 | k5 | p6 | k6 | p7
   ```

   তাই **key = pointer − 1**।

   - Node যেন প্রায় খালি না থাকে, তাই ন্যূনতম কতটা ভরা থাকবে তার নিয়ম আছে। সাধারণ B-tree-তে অন্তত **অর্ধেক**। **B\* tree**-তে অন্তত **2/3** (root বাদে)।

   B\* tree এটা পারে কারণ node ভরে গেলেই সে ভাগ করে না। আগে পাশের node-এ কিছু key সরায়। পাশেরটাও ভরা থাকলে তখন 2টি ভরা node ভেঙে 3টি বানায়, প্রতিটি প্রায় 2/3 ভরা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সর্বোচ্চ pointer 7টি, তাই সর্বোচ্চ key = 7 − 1 = 6।
   - ধাপ ২: B\* tree-তে অন্তত 2/3 ভরা চাই।
   - ধাপ ৩: 6 × 2/3 = **4**। তাই leaf-এ অন্তত 4টি key।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 6 হলো **সর্বোচ্চ** key, সর্বনিম্ন নয়।
   - (b) 3 হলো সাধারণ **B-tree**-র সর্বনিম্ন (6-এর অর্ধেক)। প্রশ্নে B\* বলা আছে, তাই এটি ফাঁদ।
   - (d) 7 হলো pointer-এর সংখ্যা। Key সবসময় তার চেয়ে 1 কম।

   **পরীক্ষার জন্য মনে রাখুন**

   | Tree | Root ছাড়া node অন্তত কতটা ভরা | বৈশিষ্ট্য |
   |---|---|---|
   | B-tree | 1/2 | data সব node-এই থাকতে পারে |
   | B+ tree | 1/2 | data শুধু leaf-এ, leaf-গুলো পরপর যুক্ত |
   | B\* tree | 2/3 | ভাগ করার আগে পাশের node-এ key সরায় |

   - সর্বোচ্চ m টি pointer থাকলে সর্বোচ্চ key m − 1।
   - B-tree-তে সর্বনিম্ন key = ⌈m/2⌉ − 1। m = 7 হলে 4 − 1 = 3।

   </blockquote>
   </details>

21. **Which data structure is suitable to represent hierarchical relationship between elements?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 39 (ET: N/A)], [NPCBL 2023 NPU PreliAna 98], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) Stack  
   b) Queue  
   c) List  
   d) Tree

   answer: d — Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Tree।** উপর-নিচের সম্পর্ক, যেমন boss আর তার অধীনের লোক, tree-র parent-child গঠনে সরাসরি বসে যায়।

   **আগে বেসিকটা বুঝি**

   **Hierarchical relationship** মানে ধাপে ধাপে উপর-নিচ সম্পর্ক। একজনের অধীনে কয়েকজন, তাদের প্রত্যেকের অধীনে আবার কয়েকজন। যেমন অফিসে:

   ```text
               MD
             /    \
          GM-1    GM-2
         /    \      \
     Officer Officer Officer
   ```

   **Tree** ঠিক এই আকারের data structure:

   - সবার উপরে একটি node: **root** (এখানে MD)।
   - Root ছাড়া প্রত্যেকের একজনই **parent**।
   - একজনের অনেক **child** থাকতে পারে।
   - যার child নেই, সে **leaf**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Hierarchy বোঝাতে এক element-এর নিচে **একাধিক** element রাখার সুযোগ চাই।
   - ধাপ ২: Stack, queue, list-এ প্রত্যেকের পরে বড়জোর একজন থাকে। শাখা বানানো যায় না।
   - ধাপ ৩: Tree-তে শাখা হয়। তাই উত্তর **Tree**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stack বইয়ের গাদার মতো, শেষে রাখা জিনিস আগে ওঠে (LIFO)।
   - (b) Queue মানুষের লাইনের মতো, আগে এলে আগে যায় (FIFO)।
   - (c) List একটার পর একটা সাজানো element।

   **পরীক্ষার জন্য মনে রাখুন**

   | Data structure | কী বোঝায় |
   |---|---|
   | Array, list, stack, queue | একটানা সারি (linear) |
   | Tree | hierarchy, প্রত্যেকের এক parent (non-linear) |
   | Graph | network, যে কেউ যে কারও সাথে যুক্ত (non-linear) |

   - বাস্তব উদাহরণ: folder-এর ভেতর folder, HTML page-এর DOM, বংশতালিকা, বইয়ের সূচিপত্র।
   - n টি node-এর tree-তে edge n − 1টি, কোনো cycle নেই।

   </blockquote>
   </details>

22. **The Post-order traversal of a binary tree is 8, 9, 6, 7, 4, 5, 2, 3, 1, The In-order traversal of the same tree is 8, 6, 9, 4, 7, 2, 5, 1, 3. What is the height of the above binary tree?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 946]*  
   a. 2  
   b. 3  
   c. 4  
   d. 1

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 4।** Tree-টি আঁকলে root থেকে সবচেয়ে নিচের node পর্যন্ত নামতে 4টি edge পার হতে হয়।

   **আগে বেসিকটা বুঝি**

   দুটি তালিকা দেওয়া আছে, tree নেই। আগে tree বানাতে হবে।

   - **Post-order** (Left, Right, Root): 8, 9, 6, 7, 4, 5, 2, 3, 1। Root সবার **শেষে**। তাই যেকোনো অংশের শেষ মানটি সেই অংশের root।
   - **In-order** (Left, Root, Right): 8, 6, 9, 4, 7, 2, 5, 1, 3। Root-এর বামের সবাই left subtree, ডানের সবাই right subtree।
   - **Height:** root থেকে সবচেয়ে দূরের leaf পর্যন্ত **edge**-এর সংখ্যা।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতি ধাপে একই কাজ: post-order-এর শেষ মান নিন, in-order-এ সেটি খুঁজে দুই ভাগ করুন।

   | ধাপ | Post-order অংশ | Root | In-order ভাগ |
   |---|---|---|---|
   | ১ | 8, 9, 6, 7, 4, 5, 2, 3, **1** | 1 | left: 8 6 9 4 7 2 5; right: 3 |
   | ২ | 8, 9, 6, 7, 4, 5, **2** | 2 | left: 8 6 9 4 7; right: 5 |
   | ৩ | 8, 9, 6, 7, **4** | 4 | left: 8 6 9; right: 7 |
   | ৪ | 8, 9, **6** | 6 | left: 8; right: 9 |

   ![তালিকা দুটি থেকে বানানো tree; সবুজ পথ 1, 2, 4, 6, 8](images/data-structure-post-in-height-4-0073.svg)
   *সবুজ পথের edge গুনুন।*

   - ধাপ ৫: সবচেয়ে লম্বা পথ 1 → 2 → 4 → 6 → 8। Edge 4টি, তাই height = **4**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2 আসে node 4 পর্যন্ত গিয়ে থামলে।
   - (b) 3 আসে node 6 পর্যন্ত গিয়ে থামলে। তার নিচে 8 ও 9 আছে।
   - (d) 1 হতো শুধু root আর তার child থাকলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Post-order: root শেষে। Pre-order: root শুরুতে। In-order: left-right ভাগ দেখায়।
   - In-order-এর সাথে post-order বা pre-order থাকলে tree একটিই হয়।
   - কিছু বই height গোনে level দিয়ে, তখন এই tree-র height 5। এখানে 5 option-এ নেই, তাই edge দিয়ে গোনাই উদ্দেশ্য।

   </blockquote>
   </details>

23. **The pre order traversal of binary tree is 40, 20, 10, 30, 60, 50, 70. Which one of the is the post-order traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 174 (ET: N/A)]*  
   a) 10,20,30,40,50,60,70  
   b) 10,30,20,50,70,60,40  
   c) 40,20,60,10,30,50,70  
   d) 70,50,60,30,10,20,40

   answer: b — 10,30,20,50,70,60,40  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 10,30,20,50,70,60,40।** Post-order-এ root 40 সবার শেষে আসে, আর তার আগে পুরো left অংশ, তারপর পুরো right অংশ।

   **আগে বেসিকটা বুঝি**

   - **Pre-order:** Root, Left, Right। তাই তালিকার প্রথম মান **40** হলো root।
   - **Post-order:** Left, Right, Root।

   একটি সমস্যা আছে: শুধু pre-order দিয়ে সাধারণ binary tree নিশ্চিত করা যায় না। প্রশ্নে "binary tree" লেখা, কিন্তু মানগুলো দেখলে বোঝা যায় এটি **binary search tree (BST)** ধরা হয়েছে: ছোট মান left-এ, বড় মান right-এ। এই নিয়ম জানা থাকলে pre-order একাই যথেষ্ট।

   **এবার প্রশ্নটা সমাধান করি**

   40, 20, 10, 30, 60, 50, 70 থেকে tree বানাই:

   - ধাপ ১: Root = 40।
   - ধাপ ২: 40-এর চেয়ে ছোট 20, 10, 30 যায় left-এ। এই অংশের প্রথম মান 20, তাই 20 এর root; left-এ 10, right-এ 30।
   - ধাপ ৩: 40-এর চেয়ে বড় 60, 50, 70 যায় right-এ। এর root 60; left-এ 50, right-এ 70।

   ![Root 40, left-এ 20 (10, 30), right-এ 60 (50, 70); লাল সংখ্যায় post-order ক্রম](images/data-structure-bst-postorder-seven-0074.svg)
   *লাল সংখ্যা ধরে 1 থেকে 7 পড়ুন।*

   - ধাপ ৪: Left subtree: 10, 30, 20।
   - ধাপ ৫: Right subtree: 50, 70, 60।
   - ধাপ ৬: Root: 40।
   - ফল: **10, 30, 20, 50, 70, 60, 40**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ছোট থেকে বড় সাজানো, তাই এটি **in-order**।
   - (c) 40, তারপর 20 ও 60, তারপর নিচের চারটি: এটি **level order**।
   - (d) শেষে 40 আছে ঠিকই, কিন্তু right অংশ আগে এসেছে। এটি আসলে pre-order তালিকার হুবহু উল্টো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Post-order খুঁজতে হলে আগে দেখুন কোন option-এর **শেষে** root আছে। এখানে (b) ও (d), তারপর left অংশ আগে কি না দেখলেই উত্তর।
   - BST-এর in-order = সাজানো মান, তাই BST-এর শুধু pre-order বা শুধু post-order জানলেই tree আঁকা যায়।

   </blockquote>
   </details>

24. **In which tree structure left to right subtree height differs not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 168 (ET: N/A)]*  
   a) Binary tree  
   b) BST  
   c) AVL tree  
   d) Binary Heap

   answer: c — AVL tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) AVL tree।** AVL tree-র মূল শর্তই হলো প্রতিটি node-এর দুই পাশের height-এর পার্থক্য 1-এর বেশি হতে পারবে না।

   **আগে বেসিকটা বুঝি**

   - **Subtree:** একটি node-এর left বা right দিকের পুরো অংশ।
   - **Height:** সেই অংশে সবচেয়ে নিচ পর্যন্ত কতটা নামা যায়।
   - **BST:** যে tree-তে ছোট মান left-এ, বড় মান right-এ। এতে সমস্যা হলো, 10, 20, 30 পরপর ঢোকালে এক দিকে লম্বা শিকল হয়ে যায়, খোঁজা ধীর হয়।

   **AVL tree** এই সমস্যার সমাধান: এটি নিজে নিজে balance ঠিক রাখা BST। প্রতিটি node-এর জন্য একটি হিসাব রাখে:

   $$\text{balance factor} = \text{left height} - \text{right height}$$

   এর মান হতে হবে **−1, 0 বা +1**।

   ![বামে AVL tree, সব balance factor −1, 0 বা +1; ডানে 30, 20, 10-এর শিকল, যেখানে 30-এর balance factor +2](images/data-structure-avl-vs-unbalanced-0075.svg)
   *ডানের লাল node-টি দেখুন: পার্থক্য 2, তাই এটি AVL নয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের শর্ত: left ও right height-এর পার্থক্য 1-এর বেশি নয়।
   - ধাপ ২: এটাই balance factor −1, 0, +1 হওয়ার শর্ত।
   - ধাপ ৩: তাই উত্তর **AVL tree**। শর্ত ভাঙলে (+2 বা −2) tree নিজেকে ঘুরিয়ে ঠিক করে, এর নাম **rotation**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Binary tree শুধু বলে child সর্বোচ্চ 2টি। Height নিয়ে কোনো শর্ত নেই।
   - (b) BST শুধু ছোট-বড়র ক্রম মানে, balance মানে না।
   - (d) Binary heap-এর সংজ্ঞা হলো complete tree + parent-child মানের ক্রম। এতে balance factor-এর ধারণা নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | গোলমাল কোথায় | সমাধান |
   |---|---|
   | LL | একটি right rotation |
   | RR | একটি left rotation |
   | LR | আগে left, পরে right rotation |
   | RL | আগে right, পরে left rotation |

   - নাম এসেছে আবিষ্কারক **A**delson-**V**elsky ও **L**andis থেকে (1962)।
   - Search, insert, delete সব সময়ই O(log n)।

   </blockquote>
   </details>

25. **Complete Binary tree যার height n, তার মধ্যে node কতটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) n  
   B) 2^n  
   C) 2^{n-1}  
   D) 2^{n+1}-1

   answer: D — 2^{n+1}-1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 2^{n+1}-1।** প্রতিটি level পুরো ভরা থাকলে node দ্বিগুণ হতে হতে নামে, আর সব যোগ করলে এই সংখ্যাটাই হয়।

   **আগে বেসিকটা বুঝি**

   - **Binary tree:** প্রতিটি node-এর সর্বোচ্চ 2টি child। তাই প্রতি level-এ node আগের level-এর সর্বোচ্চ **দ্বিগুণ**।
   - **Height n:** root থেকে সবচেয়ে নিচের node পর্যন্ত n টি edge। Level হয় 0 থেকে n পর্যন্ত, মোট n + 1টি।

   Height 2-এর একটি পুরো ভরা tree:

   ![Height 2-এর ভরা binary tree; level 0-তে 1টি, level 1-এ 2টি, level 2-তে 4টি node](images/data-structure-perfect-tree-level-count-0076.svg)
   *প্রতি level-এর রং আলাদা: 1, 2, 4।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Height 0: 1টি node = 2¹ − 1
   - ধাপ ২: Height 1: 1 + 2 = 3 = 2² − 1
   - ধাপ ৩: Height 2: 1 + 2 + 4 = 7 = 2³ − 1
   - ধাপ ৪: ধরন পরিষ্কার: height-এর সাথে 1 যোগ করে 2-এর power, তারপর 1 বিয়োগ।

   $$1 + 2 + 4 + \dots + 2^n = 2^{n+1} - 1$$

   **একটি সতর্কতা:** আধুনিক সংজ্ঞায় **complete** binary tree-র শেষ level পুরো ভরা না-ও হতে পারে (বাম থেকে ভরলেই চলে)। তখন node হতে পারে 2^n থেকে 2^(n+1) − 1 পর্যন্ত। প্রশ্নে "complete" বলতে **পুরো ভরা** tree বোঝানো হয়েছে, আজকাল যাকে **perfect** binary tree বলে।

   **বাকি অপশনগুলো কেন ভুল**

   n = 2 বসিয়ে দেখুন, সঠিক উত্তর 7।

   - (A) n = 2। অনেক কম।
   - (B) 2^n = 4। এটি শুধু **শেষ level**-এর node।
   - (C) 2^{n-1} = 2। এটি শেষের আগের level-এর node।

   **পরীক্ষার জন্য মনে রাখুন**

   | কী চাওয়া হলো (height h, edge দিয়ে) | সূত্র |
   |---|---|
   | Level i-তে সর্বোচ্চ node | 2^i |
   | পুরো tree-তে সর্বোচ্চ node | 2^(h+1) − 1 |
   | পুরো tree-তে সর্বনিম্ন node | h + 1 |
   | Perfect tree-তে leaf | 2^h |

   - Height যদি level দিয়ে গোনা হয় (root = 1), সর্বোচ্চ node 2^h − 1।

   </blockquote>
   </details>

26. **Complete Binary tree height n তার মধ্যে node কতটি?** *[BPSC Assistant Programmer 2020 NPU PreliAna 114]*  
   (a) n  
   (b) 2ⁿ  
   (c) 2ⁿ⁻¹  
   (d) 2ⁿ⁺¹ − 1

   answer: d — 2ⁿ⁺¹ − 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 2ⁿ⁺¹ − 1।** Level 0 থেকে level n পর্যন্ত সব ঘর ভরা থাকলে মোট node হয় এতগুলো।

   **আগে বেসিকটা বুঝি**

   **Binary tree**-তে একজনের সর্বোচ্চ দুটি child। তাই উপর থেকে নামলে node হয় 1, 2, 4, 8, ... এভাবে দ্বিগুণ।

   **Height n** মানে root থেকে একদম নিচে নামতে n টি edge (দাগ) পার হতে হয়। Root নিজে level 0-তে, তাই level মোট n + 1টি।

   ![Height 2-এর ভরা tree: 1 + 2 + 4 = 7টি node](images/data-structure-perfect-tree-level-count-0076.svg)
   *এখানে n = 2। তিনটি level, মোট 7টি node।*

   প্রশ্নে "complete" দিয়ে সব level ভরা tree বোঝানো হয়েছে, যার এখনকার প্রচলিত নাম **perfect binary tree**। কড়া সংজ্ঞায় complete tree-র শেষ level আংশিক ভরা থাকতে পারে, তখন node একটি নির্দিষ্ট সংখ্যা না হয়ে 2ⁿ থেকে 2ⁿ⁺¹ − 1-এর মধ্যে থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   যোগফলটা সহজে বের করার কৌশল:

   - ধাপ ১: S = 1 + 2 + 4 + ... + 2ⁿ
   - ধাপ ২: দুই পাশে 2 গুণ: 2S = 2 + 4 + ... + 2ⁿ + 2ⁿ⁺¹
   - ধাপ ৩: দ্বিতীয়টি থেকে প্রথমটি বিয়োগ করলে মাঝের সব কাটা যায়: S = 2ⁿ⁺¹ − 1
   - ধাপ ৪: যাচাই: n = 2 হলে 2³ − 1 = 7। ছবিতেও 7টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) n: সবচেয়ে রোগা tree-তেও n + 1টি node লাগে, তাই n কখনোই হয় না।
   - (b) 2ⁿ: শুধু শেষ level-এর node, অর্থাৎ leaf-এর সংখ্যা।
   - (c) 2ⁿ⁻¹: শেষের ঠিক আগের level-এর node।

   **পরীক্ষার জন্য মনে রাখুন**

   - পুরো ভরা tree-তে মোট node = 2 × leaf − 1। n = 2 হলে 2 × 4 − 1 = 7।
   - প্রশ্নে "height" না বলে "N **level**" বললে উত্তর 2ᴺ − 1। এই দুটির পার্থক্যেই বেশি ভুল হয়।
   - N টি node-এর complete tree-র height = ⌊log₂ N⌋।

   </blockquote>
   </details>

27. **In which tree structure do the heights of the left and right subtrees differ by not more than 1?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985]*  
   (a) Binary tree  
   (b) Binary Search Tree  
   (c) AVL tree  
   (d) Binary Heap

   answer: c — AVL tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) AVL tree।** এই tree প্রতিটি node-এ খেয়াল রাখে যেন এক পাশ অন্য পাশের চেয়ে 1-এর বেশি লম্বা না হয়।

   **আগে বেসিকটা বুঝি**

   একটি node-এর দুই পাশ আছে: left subtree ও right subtree। কোন পাশ কত গভীর, সেটাই তার **height**। দাঁড়িপাল্লার মতো ভাবুন: দুই পাশ কাছাকাছি থাকলে tree **balanced**।

   Balanced থাকা দরকার কেন? খোঁজার সময় আমরা উপর থেকে নিচে নামি। Tree যত খাটো, ধাপ তত কম।

   **AVL tree** এমন BST (ছোট বামে, বড় ডানে), যেখানে প্রতিটি node-এ:

   **balance factor** = left height − right height = −1, 0 বা +1

   **এবার প্রশ্নটা সমাধান করি**

   ![বামে balanced AVL tree, ডানে এক দিকে হেলে পড়া tree যার উপরের node-এর balance factor +2](images/data-structure-avl-vs-unbalanced-0075.svg)
   *বাম ও ডানের লাল সংখ্যাগুলো তুলনা করুন।*

   - ধাপ ১: বামের tree-তে 20-এর left height 2, right height 1। পার্থক্য 1, তাই চলবে।
   - ধাপ ২: ডানের tree-তে 30-এর left height 2, right height 0। পার্থক্য 2, তাই চলবে না।
   - ধাপ ৩: "differ by not more than 1" শর্তটি AVL tree-র সংজ্ঞা থেকেই নেওয়া।

   (এখানে height গোনা হয়েছে level দিয়ে: একটি node = 1, খালি পাশ = 0।)

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Binary tree-তে শর্ত একটাই: child সর্বোচ্চ দুটি।
   - (b) Binary Search Tree-তে শর্ত মানের ক্রম নিয়ে। সাজানো data ঢোকালে এটি পুরো হেলে পড়তে পারে।
   - (d) Binary Heap-এ শর্ত হলো parent-এর মান child-এর চেয়ে বড় (বা ছোট), আর level-গুলো বাম থেকে ভরা। এর পরিচয় height-এর পার্থক্য দিয়ে হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Tree | Balance-এর নিয়ম | সবচেয়ে খারাপ search |
   |---|---|---|
   | BST | নেই | O(n) |
   | AVL | প্রতিটি node-এ পার্থক্য ≤ 1 | O(log n) |
   | Red-black | সবচেয়ে লম্বা পথ ≤ সবচেয়ে ছোট পথের 2 গুণ | O(log n) |

   - AVL red-black-এর চেয়ে বেশি কড়া balanced, তাই search একটু দ্রুত; কিন্তু insert ও delete-এ rotation বেশি লাগতে পারে।
   - AVL (1962) হলো প্রথম উদ্ভাবিত self-balancing BST।

   </blockquote>
   </details>

28. **If we represent a binary tree using array, what will be the children of node “n”-** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988]*  
   a) 2n & 2n+1  
   b) 2n & 2-n  
   c) (n+1)2  
   d) 2n & 2n-1

   answer: a — 2n & 2n+1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 2n & 2n+1।** Root-কে 1 নম্বর ঘরে রাখলে n নম্বর node-এর left child পড়ে 2n ঘরে, right child ঠিক তার পরের ঘরে।

   **আগে বেসিকটা বুঝি**

   Tree সাধারণত pointer দিয়ে বানানো হয়। তবে **array** দিয়েও রাখা যায়: উপর থেকে নিচে, প্রতি level-এ বাম থেকে ডানে node-গুলোকে নম্বর দিন, আর সেই নম্বরের ঘরে রাখুন।

   - Root: ঘর 1
   - তার দুই child: ঘর 2, 3
   - পরের level: ঘর 4, 5, 6, 7

   ![সাত node-এর tree আর তার নিচে 1 থেকে 7 index-এর array; B-এর index 2, তার child D ও E-র index 4 ও 5](images/data-structure-tree-in-array-one-based-0079.svg)
   *লাল সংখ্যাগুলো index। সবুজ B আর তার দুই child দেখুন।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ছবি থেকে লিখি, কার child কোথায়:

   | Node-এর index n | Left child | Right child |
   |---|---|---|
   | 1 | 2 | 3 |
   | 2 | 4 | 5 |
   | 3 | 6 | 7 |

   - ধাপ ২: Left child সবসময় n-এর দ্বিগুণ: **2n**।
   - ধাপ ৩: Right child তার পরেরটি: **2n + 1**।

   কারণটা সহজ: n-এর আগের প্রতিটি node আগে নিজের 2টি করে child-এর জায়গা নিয়ে ফেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 2-n: n = 3 হলে −1 হয়, এমন ঘরই নেই।
   - (c) (n+1)2: এটি একটিমাত্র সংখ্যা, অথচ child দুটি। n = 2 হলে 6, যা C-র child।
   - (d) 2n-1: n = 2 হলে 3, যা B-র ভাই C, child নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Index শুরু | Left child | Right child | Parent |
   |---|---|---|---|
   | 1 থেকে | 2n | 2n + 1 | ⌊n/2⌋ |
   | 0 থেকে | 2i + 1 | 2i + 2 | ⌊(i − 1)/2⌋ |

   - প্রশ্নে index কোথা থেকে শুরু তা না বললে option দেখে বুঝুন। এখানে 2n + 2 নেই, তাই 1 থেকে শুরু।
   - Complete tree বা heap-এর জন্য array ভালো। হেলে পড়া tree-তে অনেক ঘর খালি পড়ে থাকে।

   </blockquote>
   </details>

29. **Maximum how many nodes can be placed in a binary Tree of N levels?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 966]*  
   a) 2^N  
   b) 2^N - 1  
   c) 2^{N-1} - 1  
   d) N^2

   answer: b — 2^N - 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2^N - 1।** N টি level-এর সব ঘর ভরে দিলে মোট node হয় এতগুলো।

   **আগে বেসিকটা বুঝি**

   **Binary tree**-তে প্রতিটি node-এর child সর্বোচ্চ 2টি। তাই এক level নিচে নামলেই ঘর দ্বিগুণ হয়।

   **Level** মানে তলা। এখানে "N levels" বলা আছে, মানে মোট N টি তলা। Root-এর তলাটি 1 নম্বর।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতি level-এ সর্বোচ্চ কত node, আর এ পর্যন্ত মোট কত, লিখে ফেলি:

   | Level | এই level-এ সর্বোচ্চ | এ পর্যন্ত মোট | মোটকে 2-এর power দিয়ে |
   |---|---|---|---|
   | 1 (root) | 1 | 1 | 2¹ − 1 |
   | 2 | 2 | 3 | 2² − 1 |
   | 3 | 4 | 7 | 2³ − 1 |
   | 4 | 8 | 15 | 2⁴ − 1 |

   - ধাপ ২: শেষ column-এ দেখুন, level যত, 2-এর power তত, তারপর 1 বিয়োগ।
   - ধাপ ৩: তাই N টি level-এ সর্বোচ্চ **2^N − 1**।

   সব level পুরো ভরা এমন tree-র নাম **perfect binary tree**।

   **বাকি অপশনগুলো কেন ভুল**

   N = 3 বসান, সঠিক উত্তর 7।

   - (a) 2^N = 8, একটি বেশি। যোগফলের শেষের −1 ভুলে গেলে এটা আসে।
   - (c) 2^{N-1} - 1 = 3। এটি এক level কম থাকলে যা হয়।
   - (d) N^2 = 9। এত node ধরেই না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **N টি level** বললে: 2^N − 1। **height h** (edge দিয়ে, root = 0) বললে: 2^(h+1) − 1। কারণ level = height + 1।
   - Level i-তে (root = 1) সর্বোচ্চ node 2^(i−1)।
   - N level-এর perfect tree-তে leaf 2^(N−1)টি।
   - n টি node রাখতে অন্তত ⌈log₂(n + 1)⌉টি level লাগে।

   </blockquote>
   </details>

30. **The preorder traversal of a binary search tree is 40, 20, 10, 30, 60, 50. Which one is the postorder traversal of the tree?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1003]*  
   (a) 30, 50, 60, 70  
   (b) 10, 30, 20, 50, 60, 40  
   (c) 60, 30, 70  
   (d) 70, 50, 30, 10, 20, 40

   answer: b — 10, 30, 20, 50, 60, 40  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 10, 30, 20, 50, 60, 40।** Preorder থেকে BST-টি এঁকে Left, Right, Root ক্রমে পড়লে এটাই পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **Binary search tree (BST):** node-এর চেয়ে ছোট মান left-এ, বড় মান right-এ।
   - **Preorder:** Root, Left, Right। তাই প্রথম মানটিই root।
   - **Postorder:** Left, Right, Root। তাই root থাকবে সবার শেষে।

   BST হওয়ায় শুধু preorder দিয়েই পুরো tree আঁকা যায়, কারণ কোন মান কোন পাশে যাবে তা ছোট-বড় দেখেই বোঝা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   Preorder: 40, 20, 10, 30, 60, 50

   - ধাপ ১: প্রথম মান **40** = root।
   - ধাপ ২: 40-এর চেয়ে ছোট: 20, 10, 30। এদের প্রথমটি 20, তাই 20 হলো 40-এর left child। 10 তার left-এ, 30 তার right-এ।
   - ধাপ ৩: 40-এর চেয়ে বড়: 60, 50। প্রথমটি 60, তাই 60 হলো 40-এর right child। 50 তার left-এ। 60-এর right child নেই।

   ![Root 40; left-এ 20 (10, 30); right-এ 60, যার শুধু left child 50](images/data-structure-bst-postorder-six-0081.svg)
   *লাল সংখ্যা postorder-এর ক্রম।*

   - ধাপ ৪: Left অংশ: 10, 30, 20। Right অংশ: 50, 60। শেষে root 40।
   - ফল: **10, 30, 20, 50, 60, 40**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) মাত্র চারটি মান, আর 70 তো tree-তেই নেই।
   - (c) মাত্র তিনটি মান, এখানেও 70 আছে।
   - (d) 70 আছে, 60 নেই। মানই মেলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - হিসাবের আগে option ছাঁকুন: যে option-এ মান কম, বেশি বা নতুন, সেটি বাদ। এখানে শুধু (b)-তেই ঠিক ছয়টি মান আছে।
   - Traversal বদলালে শুধু ক্রম বদলায়, মানগুলো একই থাকে।
   - এই tree-র inorder: 10, 20, 30, 40, 50, 60।

   </blockquote>
   </details>

31. **Suppose we have a Binary Search Tree where each node has an integer value. Which of the following tree traversal techniques can give us a sorted list (in ascending order) of those integers?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 180 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1007]*  
   a) Pre-order traversal  
   b) In-order traversal  
   c) Post-order traversal  
   d) BFS traversal

   answer: b — In-order traversal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) In-order traversal।** এটি আগে left-এর ছোট সংখ্যা, তারপর node, তারপর right-এর বড় সংখ্যা দেখে, তাই তালিকা নিজে থেকেই সাজানো হয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের tree-তে প্রতিটি node-এ একটি integer (পূর্ণ সংখ্যা) আছে, আর এটি **Binary Search Tree**। মানে প্রতিটি node-এ এই নিয়ম সত্য:

   **left-এর সব সংখ্যা < node < right-এর সব সংখ্যা**

   **Traversal** মানে সব node একবার করে দেখা আর সংখ্যাগুলো লিখে ফেলা। **Sorted ascending** মানে ছোট থেকে বড়।

   **এবার প্রশ্নটা সমাধান করি**

   উপরের নিয়মটি বাম থেকে ডানে পড়ুন: left, node, right। এটাই তো ছোট থেকে বড়! আর Left, Node, Right ক্রমের নামই **in-order**।

   ![একটি BST-র node-গুলো সোজা নিচে নামালে সাজানো তালিকা পাওয়া যায়](images/data-structure-bst-inorder-shadow-0053.svg)
   *নিচের সারিটিই in-order-এর ফল।*

   এই tree-তে চারটি traversal তুলনা করি:

   | Traversal | ফল | সাজানো? |
   |---|---|---|
   | Pre-order | 8, 3, 1, 6, 4, 7, 10, 14, 13 | না |
   | **In-order** | 1, 3, 4, 6, 7, 8, 10, 13, 14 | **হ্যাঁ** |
   | Post-order | 1, 4, 7, 6, 3, 13, 14, 10, 8 | না |
   | BFS | 8, 3, 10, 1, 6, 14, 4, 7, 13 | না |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Pre-order node-কে আগে লেখে, ছোট সংখ্যাগুলো পরে আসে।
   - (c) Post-order node-কে শেষে লেখে, তার আগেই বড় সংখ্যাগুলো এসে যায়।
   - (d) BFS level ধরে লেখে, তাই ছোট-বড় মিশে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - বড় থেকে ছোট চাইলে উল্টো in-order: Right, Node, Left।
   - k-তম ছোট সংখ্যা চাইলে in-order-এ k নম্বর node-এ থামুন।
   - n টি সংখ্যা দিয়ে BST বানিয়ে in-order পড়াকে বলে **tree sort**: গড়ে O(n log n), tree হেলে পড়লে O(n²)।

   </blockquote>
   </details>

32. **Max-Heap data structure এর সবচেয়ে বড় নম্বরটি কোথায় থাকে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 118]*  
   A) Leaf  
   B) Internal node  
   C) Root  
   D) Outside

   answer: C — Root  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Root।** Max-heap-এ parent সবসময় child-এর সমান বা বড়, তাই সবার উপরের node-এই সবচেয়ে বড় সংখ্যা থাকে।

   **আগে বেসিকটা বুঝি**

   **Heap** একটি binary tree, যার দুটি শর্ত:

   - **আকার:** complete binary tree। শেষ level ছাড়া সব level ভরা, আর শেষ level বাম দিক থেকে ভরা।
   - **মানের ক্রম:** **max-heap** হলে parent ≥ child। **min-heap** হলে parent ≤ child।

   Tree-র সবার উপরের node হলো **root**, আর যার নিচে কেউ নেই সে **leaf**।

   ![Max-heap: root 50, তার child 30 ও 40, 30-এর child 10 ও 20](images/data-structure-max-heap-root-0083.svg)
   *প্রতিটি parent তার child-এর চেয়ে বড়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: যেকোনো node থেকে উপরে উঠুন, যেমন 10 → 30 → 50। মান কখনো কমে না।
   - ধাপ ২: সব পথই শেষ হয় root-এ।
   - ধাপ ৩: তাই root কারও চেয়ে ছোট হতে পারে না। সবচেয়ে বড় মান **root**-এ (এখানে 50)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Leaf সবচেয়ে নিচে। Max-heap-এ সেখানে বরং সবচেয়ে **ছোট** মান থাকে (এখানে 10)।
   - (B) Internal node মানে যার child আছে। Root ছাড়া অন্য internal node-এর উপরে আরও বড় বা সমান কেউ থাকেই।
   - (D) Outside: heap-এর সব মান tree-র ভেতরেই থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Max-heap | Min-heap |
   |---|---|---|
   | শর্ত | parent ≥ child | parent ≤ child |
   | Root-এ থাকে | সবচেয়ে বড় | সবচেয়ে ছোট |

   - সবচেয়ে বড় মান **দেখা** O(1), কারণ শুধু root দেখলেই হয়। Insert ও root তুলে নেওয়া O(log n)।
   - Heap পুরো সাজানো নয়: দুই ভাইয়ের (যেমন 30 ও 40) মধ্যে কে বড়, তার নিয়ম নেই।
   - ব্যবহার: priority queue, heap sort।

   </blockquote>
   </details>

33. **Binary Search Tree-এর Time complexity কত?** *[BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)]*  
   A) O(n)  
   B) O(n \log n)  
   C) O(\log n)  
   D) O(n^2)

   answer: C — O(\log n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) O(\log n)।** BST-তে খুঁজতে গেলে প্রতি ধাপে প্রায় অর্ধেক node বাদ পড়ে, তাই খুব কম ধাপেই কাজ শেষ হয়।

   **আগে বেসিকটা বুঝি**

   - **Binary Search Tree (BST):** ছোট মান left-এ, বড় মান right-এ থাকা tree।
   - **Time complexity:** data বাড়লে কাজের ধাপ কীভাবে বাড়ে, তার মাপ। n মানে node-এর সংখ্যা।
   - **log n** (2 ভিত্তিতে): n-কে কতবার অর্ধেক করলে 1 হয়। 8 → 4 → 2 → 1, তাই log₂ 8 = 3।

   প্রশ্নে কোন কাজের সময় তা বলা নেই। ধরে নিতে হয় একটি **search** (insert ও delete-ও একই রকম), আর tree মোটামুটি balanced, মানে দুই পাশ কাছাকাছি।

   **এবার প্রশ্নটা সমাধান করি**

   7টি node-এর tree-তে 6 খুঁজি:

   ```text
             8
           /   \
          4     12
         / \    / \
        2   6  10  14
   ```

   - ধাপ ১: 6 < 8, তাই left-এ যাই। Right-এর 12, 10, 14 আর দেখতেই হলো না।
   - ধাপ ২: 6 > 4, তাই right-এ যাই।
   - ধাপ ৩: 6 পেয়ে গেলাম।

   7টি node, অথচ তুলনা মাত্র 3টি। Node 1000 হলেও লাগে প্রায় 10টি, কারণ 2^10 = 1024। এটাই **O(log n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(n) হয় **সবচেয়ে খারাপ** অবস্থায়: সাজানো data ঢোকালে tree শিকলের মতো হয়ে যায়, তখন সব node দেখতে হতে পারে। প্রশ্নে worst case বলা নেই।
   - (B) O(n log n) হলো গড়ে n টি মান ঢুকিয়ে **পুরো BST বানানোর** সময়, একটি খোঁজার নয়।
   - (D) O(n^2) হলো শিকল হয়ে যাওয়া BST পুরোটা বানানোর সময়।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | গড় | Worst case (skewed) | AVL / red-black |
   |---|---|---|---|
   | Search | O(log n) | O(n) | O(log n) |
   | Insert | O(log n) | O(n) | O(log n) |
   | Delete | O(log n) | O(n) | O(log n) |

   - আসল নিয়ম: সময় = O(height)।
   - "Worst case" লেখা থাকলে সাধারণ BST-র উত্তর **O(n)**।
   - Traversal-এ সব node দেখতে হয়, তাই সবসময় O(n)।

   </blockquote>
   </details>

34. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 232 (ET: N/A)]*  
   A) The left child is always lesser than its parent  
   B) The right child is always greater than its parent  
   C) The left and right subtrees should also be binary search trees  
   D) In order sequence gives decreasing order of elements

   answer: D — In order sequence gives decreasing order of elements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) In order sequence gives decreasing order of elements।** এই কথাটিই মিথ্যা, কারণ BST-র in-order দেয় ছোট থেকে বড় (increasing) ক্রম।

   **আগে বেসিকটা বুঝি**

   খেয়াল করুন, প্রশ্ন চাইছে **false** কথাটি। তিনটি option সত্য, একটি মিথ্যা।

   **Binary Search Tree (BST)**-র নিয়ম:

   - Node-এর left দিকের সব মান তার চেয়ে **ছোট**।
   - Right দিকের সব মান তার চেয়ে **বড়**।
   - Left ও right, দুটি অংশই আবার নিজেরা BST।

   **In-order** মানে Left, তারপর Root, তারপর Right ক্রমে পড়া।

   **এবার প্রশ্নটা সমাধান করি**

   ![Root 8, left-এ 3 (1, 6 ও 6-এর নিচে 4, 7), right-এ 10, 14, 13 নিয়ে একটি BST](images/data-structure-bst-8-3-10-example.png)
   *এই BST-তে চারটি কথা মিলিয়ে দেখি। ছবি: Wikimedia Commons।*

   - ধাপ ১: 8-এর left child 3, আর 3 < 8। (A) সত্য।
   - ধাপ ২: 8-এর right child 10, আর 10 > 8। (B) সত্য।
   - ধাপ ৩: 3-কে root ধরলে নিচের অংশটাও BST, 10-কে ধরলেও তাই। (C) সত্য।
   - ধাপ ৪: In-order: 1, 3, 4, 6, 7, 8, 10, 13, 14। এটি **বাড়ছে**, কমছে না। তাই (D) মিথ্যা, আর সেটাই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   এগুলো সত্য কথা, তাই "false" প্রশ্নের উত্তর নয়।

   - (A) Left child parent-এর চেয়ে ছোট, এটা BST-র নিয়ম।
   - (B) Right child parent-এর চেয়ে বড়, এটাও নিয়ম।
   - (C) দুই subtree-ই BST হতে হবে। নিয়মটি প্রতিটি node-এ চলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - In-order = increasing; উল্টো in-order (Right, Root, Left) = decreasing।
   - সবচেয়ে ছোট মান সবচেয়ে বামের node (1), সবচেয়ে বড় মান সবচেয়ে ডানের node (14)।
   - "false", "not", "incorrect" শব্দগুলো দেখলে দাগ দিয়ে নিন, নইলে প্রথম সত্য কথাতেই টিক পড়ে যায়।

   </blockquote>
   </details>

35. **Which of the following is false about a binary search tree?** *[Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1021]*  
   (a) The left child is always lesser than its parent  
   (b) The right child is always greater than its parent  
   (c) The left and right subtrees should also be binary search trees  
   (d) Either the left or the right subtree should be a binary search tree, but not both

   answer: d — Either the left or the right subtree should be a binary search tree, but not both  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Either the left or the right subtree should be a binary search tree, but not both।** কথাটি মিথ্যা, কারণ BST-তে দুই পাশের subtree-কেই BST হতে হয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্ন চাইছে **false** (মিথ্যা) কথাটি।

   **Binary Search Tree (BST)**-তে প্রতিটি node-এর left দিকে ছোট মান, right দিকে বড় মান। "প্রতিটি node" কথাটাই আসল। Root-এ নিয়ম ঠিক থাকলেই হবে না; তার child, তাদের child, সবার বেলায় ঠিক থাকতে হবে। তাই যেকোনো node-এর নিচের অংশ আলাদা করলেও সেটি একটি BST। এমন সংজ্ঞাকে বলে **recursive** (নিজের ভেতরেই নিজের নিয়ম)।

   **এবার প্রশ্নটা সমাধান করি**

   দুটি tree তুলনা করি:

   ```text
        BST                 BST নয়
         8                    8
        / \                  / \
       3   10               3   10
      / \    \             / \    \
     1   6    14          1   6    9
   ```

   - ধাপ ১: বামেরটিতে left অংশ (3, 1, 6) BST, right অংশ (10, 14)-ও BST। পুরোটা BST।
   - ধাপ ২: ডানেরটিতে left অংশ ঠিক আছে, কিন্তু right অংশে 9 বসেছে 10-এর **ডানে**, অথচ 9 < 10। Right অংশ BST নয়।
   - ধাপ ৩: একটি অংশ নষ্ট হতেই পুরো tree আর BST থাকল না। তাই "একটি হলেই চলবে, দুটি নয়" কথাটি মিথ্যা।

   **বাকি অপশনগুলো কেন ভুল**

   এগুলো সত্য, তাই উত্তর নয়।

   - (a) Left child parent-এর চেয়ে ছোট: BST-র নিয়ম।
   - (b) Right child parent-এর চেয়ে বড়: BST-র নিয়ম।
   - (c) দুই subtree-ই BST: এটাই recursive সংজ্ঞা। (c) আর (d) একে অন্যের উল্টো, তাই একটি মিথ্যা হবেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - শুধু "left child < parent < right child" দেখলে যথেষ্ট নয়। Left দিকের **সব** মান ছোট, right দিকের **সব** মান বড় হতে হবে।
   - যাচাইয়ের সহজ উপায়: in-order পড়ুন। ছোট থেকে বড় সাজানো এলে BST।
   - খালি tree আর এক node-এর tree-ও বৈধ BST।
   - Option-এ দুটি কথা একে অন্যের উল্টো হলে, উত্তর সাধারণত সেই দুটির একটি।

   </blockquote>
   </details>

36. **Using —— order we can delete tree nodes in such a way that a child node is deleted before its parent.** *[49th Special BCS (Computer Science) NPU PreliAna 833]*  
   (a) Pre  
   (b) Post  
   (c) In  
   (d) None

   answer: b — Post  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Post।** Postorder-এ parent-এর পালা আসে দুই child-এর পরে, তাই child আগে মোছা হয়, parent পরে।

   **আগে বেসিকটা বুঝি**

   Tree-তে child-এর ঠিকানা (pointer) লেখা থাকে **parent-এর ভেতরে**। Parent-কে আগে মুছে ফেললে ঠিকানাটাও হারিয়ে যায়। তখন child memory-তে পড়ে থাকে, কিন্তু আর খুঁজে পাওয়া যায় না। একে বলে **memory leak**।

   তাই নিরাপদ নিয়ম: আগে child, তারপর parent। গাছ কাটার মতো: আগে ডাল, শেষে গোড়া।

   তিনটি ক্রম:

   - **Pre**order: Root, Left, Right
   - **In**order: Left, Root, Right
   - **Post**order: Left, Right, Root

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: দুই child-এর পরে root আসে কোন ক্রমে? শুধু **postorder**-এ।
   - ধাপ ২: ছবিতে মিলিয়ে দেখি।

   ![A থেকে G সাতটি node-এর tree; মোছার ক্রম D, E, B, F, G, C, A](images/data-structure-postorder-delete-order-0087.svg)
   *লাল সংখ্যা মোছার ক্রম। B মোছা হয় D ও E-র পরে, A সবার শেষে।*

   - ধাপ ৩: প্রতিটি node-এর বেলায় child-এর নম্বর parent-এর চেয়ে ছোট। শর্ত পূরণ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Pre: root আগে মোছা হয়, child-এর ঠিকানা হারিয়ে যায়।
   - (c) In: left child-এর পর parent, কিন্তু **right child তখনো বাকি**।
   - (d) None: postorder কাজটা করে, তাই এটি ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   | Traversal | পরিচিত ব্যবহার |
   |---|---|
   | Preorder | tree copy করা (parent আগে বানাতে হয়), prefix expression |
   | Inorder | BST থেকে সাজানো তালিকা, infix expression |
   | Postorder | tree মুছে ফেলা, postfix expression, folder-এর মোট size বের করা |
   | Level order | BFS, level ধরে ছাপানো |

   </blockquote>
   </details>

37. **Which one is true for a B + tree?** *[49th Special BCS (Computer Science) NPU PreliAna 845]*  
   (a) Internal nodes store only actual data  
   (b) Leaf nodes store actual data  
   (c) Does not maintain sorted data  
   (d) Retrieval of data is slower

   answer: b — Leaf nodes store actual data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Leaf nodes store actual data।** B+ tree-তে আসল data থাকে শুধু সবচেয়ে নিচের leaf node-এ, উপরের node-গুলো কেবল পথ দেখায়।

   **আগে বেসিকটা বুঝি**

   **B+ tree** একটি balanced tree, যার এক node-এ অনেক key থাকে। Database-এর **index** (দ্রুত খোঁজার তালিকা) বানাতে এটি খুব ব্যবহৃত। এর node দুই রকম:

   - **Internal node:** রাস্তার সাইনবোর্ডের মতো। শুধু key আর নিচের node-এর ঠিকানা থাকে: "30-এর ছোট হলে এদিকে, বড় হলে ওদিকে"।
   - **Leaf node:** গন্তব্য। এখানে key-র সাথে **আসল data** (বা data-র ঠিকানা) থাকে। Leaf-গুলো সাজানো এবং পাশাপাশি একে অন্যের সাথে যুক্ত।

   ![B+ tree: উপরে key 30, 50, 70; নিচে সাজানো চারটি leaf node](images/data-structure-b-plus-tree-sorted-leaves.webp)
   *উপরের node পথ দেখায়, সব key আছে নিচের leaf-এ। ছবি: GeeksforGeeks।*

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন এই tree-তে 51 থেকে 68 পর্যন্ত record চাই:

   - ধাপ ১: উপরের node-এ দেখি, 51 পড়ে 50 আর 70-এর মাঝে। সেই পথে নামি।
   - ধাপ ২: পৌঁছাই leaf-এ। Data এখানেই পাই, উপরের node-এ নয়।
   - ধাপ ৩: পরের মানগুলো পাশাপাশি সাজানো, তাই leaf ধরে এগোলেই চলে।

   তাই সত্য কথা হলো (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) উল্টো কথা। Internal node-এ থাকে শুধু key ও ঠিকানা, আসল data নয়।
   - (c) B+ tree সবসময় key সাজিয়ে রাখে।
   - (d) Data বের করা ধীর নয়, দ্রুত: O(log n)। Internal node-এ data না থাকায় এক node-এ অনেক key ধরে, tree খাটো থাকে, disk কম পড়তে হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | B-tree | B+ tree |
   |---|---|---|
   | Data কোথায় | internal ও leaf, দুটোতেই | শুধু leaf-এ |
   | Leaf পরপর যুক্ত? | না | হ্যাঁ |
   | Range query (যেমন 20 থেকে 60) | তুলনায় ধীর | দ্রুত |
   | Search শেষ হয় | যেকোনো node-এ | সবসময় leaf-এ |

   - দুটোতেই সব leaf একই level-এ থাকে।

   </blockquote>
   </details>

38. **In an array-based implementation of a complete binary tree, what is the index of the left child of a node at index i (assuming zero-based indexing)?** *[49th Special BCS (Computer Science) NPU PreliAna 835]*  
   (a) 2i  
   (b) 2i + 1  
   (c) i + 1  
   (d) i - 1

   answer: b — 2i + 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2i + 1।** Root যদি 0 নম্বর ঘরে থাকে, তবে i নম্বর node-এর left child পড়ে 2i + 1 নম্বর ঘরে।

   **আগে বেসিকটা বুঝি**

   - **Complete binary tree:** শেষ level ছাড়া সব level ভরা, আর শেষ level বাম থেকে ভরা। তাই মাঝে কোনো ফাঁক নেই।
   - **Array-based:** ফাঁক নেই বলে node-গুলো level ধরে, বাম থেকে ডানে, সরাসরি array-তে বসানো যায়। Pointer লাগে না।
   - **Zero-based indexing:** ঘর গোনা শুরু **0** থেকে, যেমন C বা Java-তে। তাই root থাকে index 0-তে।

   ![ছয় node-এর complete tree ও index 0 থেকে 5-এর array; B-র index 1, তার child D ও E-র index 3 ও 4](images/data-structure-tree-in-array-zero-based-0089.svg)
   *লাল সংখ্যা index। সবুজ B আর তার নীল left child D দেখুন।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ছবি থেকে left child-গুলো লিখি:

   | Node | index i | Left child-এর index |
   |---|---|---|
   | A | 0 | 1 |
   | B | 1 | 3 |
   | C | 2 | 5 |

   - ধাপ ২: i বাড়ে 1 করে, left child বাড়ে 2 করে: 1, 3, 5। তাই সূত্রে 2i আছে।
   - ধাপ ৩: i = 0 হলে left child 1। তাই সাথে +1 লাগে: **2i + 1**।
   - ধাপ ৪: Right child ঠিক তার পরের ঘরে: 2i + 2।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 2i সঠিক হয় index **1** থেকে শুরু হলে। এখানে i = 0 বসালে 0 হয়, মানে root নিজেই নিজের child!
   - (c) i + 1 শুধু array-র পরের ঘর। i = 1 বসালে 2, যা B-র ভাই C।
   - (d) i - 1 আগের ঘর। i = 0 হলে −1, এমন ঘর নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | | 0 থেকে গুনলে | 1 থেকে গুনলে |
   |---|---|---|
   | Left child | 2i + 1 | 2i |
   | Right child | 2i + 2 | 2i + 1 |
   | Parent | ⌊(i − 1)/2⌋ | ⌊i/2⌋ |

   - সূত্র নিয়ে সন্দেহ হলে root-এর মান বসান: 0-based হলে child হতে হবে 1 ও 2, 1-based হলে 2 ও 3।
   - **Binary heap** ঠিক এভাবেই array-তে রাখা হয়।

   </blockquote>
   </details>

39. **The numbers 3, 6, 5, 4, 7, 2, 1 are inserted in this order into an empty BST. Which node has the greatest depth?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 1  
   B. 5  
   C. 4  
   D. 7

   answer: C — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 4।** সংখ্যাগুলো পরপর বসালে 4 গিয়ে পড়ে সবার নিচে, root থেকে 3 ধাপ দূরে।

   **আগে বেসিকটা বুঝি**

   - **BST (Binary Search Tree):** ছোট মান left-এ, বড় মান right-এ। নতুন মান root থেকে তুলনা করতে করতে নামে, খালি জায়গা পেলে বসে।
   - **Depth:** root থেকে সেই node পর্যন্ত কতটি edge। Root-এর depth 0। প্রতি ধাপ নিচে নামলে depth 1 বাড়ে।
   - "Greatest depth" মানে কোন node সবচেয়ে নিচে।

   ক্রমটা জরুরি: 3 আগে ঢোকে, তাই 3 root।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | মান | পথ | কোথায় বসল | Depth |
   |---|---|---|---|---|
   | ১ | 3 | – | root | 0 |
   | ২ | 6 | 3-এর right | 3-এর right child | 1 |
   | ৩ | 5 | 3-এর right, 6-এর left | 6-এর left child | 2 |
   | ৪ | 4 | 3-এর right, 6-এর left, 5-এর left | 5-এর left child | **3** |
   | ৫ | 7 | 3-এর right, 6-এর right | 6-এর right child | 2 |
   | ৬ | 2 | 3-এর left | 3-এর left child | 1 |
   | ৭ | 1 | 3-এর left, 2-এর left | 2-এর left child | 2 |

   ![Root 3-এর BST; সবুজ পথ 3, 6, 5, 4 সবচেয়ে গভীর](images/data-structure-bst-deepest-node-0090.svg)
   *সবুজ পথটি সবচেয়ে লম্বা, শেষ মাথায় 4।*

   তাই সবচেয়ে গভীর node **4**, depth 3।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 1 সবচেয়ে ছোট মান, তবু depth 2 (3 → 2 → 1)।
   - (B) 5-এর depth 2। 4 তো 5-এরই নিচে।
   - (D) 7 সবচেয়ে বড় মান, তবু depth 2 (3 → 6 → 7)।

   ফাঁদ: সবচেয়ে ছোট বা বড় মান মানেই সবচেয়ে গভীর নয়। গভীরতা ঠিক করে ঢোকানোর ক্রম।

   **পরীক্ষার জন্য মনে রাখুন**

   - Tree-র **height** = সবচেয়ে বড় depth। এখানে 3।
   - এই tree-র preorder: 3 2 1 6 5 4 7; postorder: 1 2 4 5 7 6 3; level order: 3 2 6 1 5 7 4।
   - Inorder সব BST-তেই সাজানো: 1 2 3 4 5 6 7।
   - দুই child আছে এমন node মুছলে তার জায়গায় বসে inorder successor (right subtree-র সবচেয়ে ছোট) বা inorder predecessor (left subtree-র সবচেয়ে বড়)।
   - কিছু বইয়ে root-এর depth 1 ধরা হয়। তাতে সংখ্যা বদলায়, কিন্তু উত্তর 4-ই থাকে।

   </blockquote>
   </details>

## Data Structure Basics (27)

1. **Which of the following is a non linear data structure?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 26 (ET: BIBM)]*  
   (a) Array  
   (b) Graph  
   (c) Queue  
   (d) Linked list

   answer: b — Graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Graph।** Graph-এ একটি element একসাথে অনেকের সাথে যুক্ত থাকতে পারে, তাই এটি এক সারিতে সাজানো যায় না।

   **আগে বেসিকটা বুঝি**

   **Data structure** মানে data সাজিয়ে রাখার ধরন। ধরন দুই রকম:

   - **Linear:** সবাই এক লাইনে। প্রত্যেকের আগে বড়জোর একজন, পরে বড়জোর একজন। যেমন ট্রেনের বগি।
   - **Non-linear:** লাইন নেই। একজনের সাথে অনেকের যোগ থাকতে পারে। যেমন শহরগুলোর মাঝের রাস্তা।

   **Graph** মানে কিছু **vertex** (node) আর তাদের যুক্ত করা কিছু **edge** (দাগ)।

   ![বামে A, B, C, D এক সারিতে; ডানে একই চারটি node একটি graph-এ, B-র তিনটি প্রতিবেশী](images/data-structure-linear-vs-graph-0091.svg)
   *ডানে B-কে দেখুন: A, C, D তিনজনের সাথে যুক্ত। "B-র পরে কে?" প্রশ্নের একটি উত্তর নেই।*

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি option-এ একটাই প্রশ্ন করুন: "এর পরেরটি কি একটিই?"

   - ধাপ ১: Array: index 2-এর পরে শুধু index 3। একটিই।
   - ধাপ ২: Queue: আমার পেছনে একজনই দাঁড়িয়ে। একটিই।
   - ধাপ ৩: Linked list: প্রতিটি node পরের একটি node-কে দেখায়। একটিই।
   - ধাপ ৪: Graph: একাধিক হতে পারে। তাই **non-linear**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Array-তে element পাশাপাশি ঘরে বসে, তাই linear।
   - (c) Queue একটি লাইন (আগে এলে আগে যায়), তাই linear।
   - (d) Linked list-এর node memory-তে ছড়ানো থাকলেও শিকলের মতো একটার পর একটা যুক্ত, তাই linear।

   **পরীক্ষার জন্য মনে রাখুন**

   | Linear | Non-linear |
   |---|---|
   | array, string, linked list, stack, queue | tree, graph, heap, trie |
   | এক সারি | অনেক স্তর বা জাল |
   | এক loop-এ সব দেখা যায় | দেখতে BFS বা DFS লাগে |

   </blockquote>
   </details>

2. **Which of the data structure is linear type?** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 172 (ET: N/A)]*  
   a) Tree  
   b) Binary Tree  
   c) Queue  
   d) Graph

   answer: c — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Queue।** Queue-তে element-গুলো মানুষের লাইনের মতো একজনের পেছনে একজন থাকে, তাই এটি linear।

   **আগে বেসিকটা বুঝি**

   - **Linear data structure:** element-গুলো এক সারিতে। প্রত্যেকের আগে বড়জোর একটি, পরে বড়জোর একটি element।
   - **Non-linear data structure:** একটি element থেকে একাধিক দিকে যাওয়া যায়, শাখা বা জাল তৈরি হয়।

   **Queue** কেমন? টিকিট কাউন্টারের লাইন:

   ```text
   front                      rear
     |                          |
    [A] -> [B] -> [C] -> [D]
   ```

   নতুন লোক দাঁড়ায় পেছনে (**rear**), কাজ সেরে বের হয় সামনে থেকে (**front**)। যে আগে আসে সে আগে যায়: **FIFO** (First In, First Out)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Queue-তে B-র আগে শুধু A, পরে শুধু C। এক সারি, তাই linear।
   - ধাপ ২: বাকি তিনটিতে একজনের সাথে একাধিক জন যুক্ত হতে পারে, তাই non-linear।
   - ধাপ ৩: উত্তর **Queue**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Tree-তে একজন parent-এর অনেক child হতে পারে, শাখা তৈরি হয়।
   - (b) Binary Tree-ও tree, শুধু child সর্বোচ্চ দুটি। দুই দিকে শাখা হলেই আর এক সারি থাকে না।
   - (d) Graph-এ যেকোনো node যেকোনো node-এর সাথে যুক্ত হতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Linear: array, string, linked list, stack, queue, deque।
   - Non-linear: tree (binary tree, BST, heap, trie) আর graph।
   - সহজ কৌশল: নামে "tree" থাকলে বা graph হলে non-linear।
   - Queue-তে ঢোকানোকে বলে **enqueue** (rear-এ), বের করাকে **dequeue** (front থেকে)।

   </blockquote>
   </details>

3. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) various type data  
   B) Only pointer type data  
   C) Classes data  
   D) Same type many data

   answer: D — Same type many data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Same type many data।** Array মানেই একই ধরনের অনেকগুলো মান পাশাপাশি রাখা।

   **আগে বেসিকটা বুঝি**

   ধরুন 5 জন ছাত্রের নম্বর রাখতে হবে। আলাদা 5টি variable না বানিয়ে একটি **array** নিই:

   ```c
   int marks[5] = {70, 85, 60, 90, 75};
   ```

   - `int`: প্রতিটি ঘরে কী ধরনের data থাকবে। এখানে integer (পূর্ণ সংখ্যা)।
   - `marks`: array-র নাম।
   - `[5]`: কয়টি ঘর।

   Type একবারই লেখা হয়, তাই **সব ঘরের type একই**। এমন সংগ্রহকে বলে **homogeneous**।

   **এবার প্রশ্নটা সমাধান করি**

   Type এক হওয়া দরকার কেন? ধরুন প্রথম ঘরের address 1000, আর একটি `int`-এর size 4 byte:

   | Element | `marks[0]` | `marks[1]` | `marks[2]` | `marks[3]` | `marks[4]` |
   |---|---|---|---|---|---|
   | মান | 70 | 85 | 60 | 90 | 75 |
   | Address | 1000 | 1004 | 1008 | 1012 | 1016 |

   - ধাপ ১: সব ঘরের size সমান, তাই address সমান দূরত্বে বাড়ে।
   - ধাপ ২: `marks[3]`-এর address = 1000 + 3 × 4 = 1012। সরাসরি হিসাব করেই পাওয়া গেল।
   - ধাপ ৩: ঘরগুলোর type আলাদা হলে size আলাদা হতো, এই হিসাব চলত না।

   তাই array-তে থাকে **একই type-এর অনেক data**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) নানা type একসাথে রাখতে হলে লাগে **structure** (`struct`) বা class।
   - (B) Pointer-এর array হয়, তবে array শুধু pointer-এর জন্য নয়।
   - (C) একই class-এর অনেক object নিয়েও array হয়, কিন্তু সেটা array-র পরিচয় নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Array = একই type + পাশাপাশি (contiguous) memory + C-তে নির্দিষ্ট size।
   - Structure = আলাদা আলাদা type একসাথে (heterogeneous)।
   - `A[i]`-এর address = base address + i × একটি element-এর size।
   - Index দিয়ে পড়া O(1); মাঝখানে insert বা delete O(n), কারণ বাকিদের সরাতে হয়।

   </blockquote>
   </details>

4. **Array data structure এ কোন ধরনের data রাখা যায়?** *[BPSC Assistant Programmer 2020 NPU PreliAna 111]*  
   (a) various type data  
   (b) Only pointer type data  
   (c) Same type many data  
   (d) Classes data

   answer: c — Same type many data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Same type many data।** একটি array-র সব ঘরে একই type-এর মান থাকে।

   **আগে বেসিকটা বুঝি**

   **Array**-কে ডিমের ট্রের মতো ভাবুন: সব খোপ একই মাপের, পাশাপাশি, আর সব খোপে একই জিনিস। **Data type** মানে মানটি কোন ধরনের, যেমন `int` (পূর্ণ সংখ্যা), `float` (দশমিক সংখ্যা), `char` (একটি অক্ষর)।

   ```c
   int   roll[4]  = {11, 12, 13, 14};     /* চারটিই int */
   char  grade[3] = {'A', 'B', 'A'};      /* তিনটিই char */
   ```

   প্রতিটি array-র জন্য type **একবারই** লেখা হয়েছে। সেটিই সব ঘরে খাটে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `roll`-এ চারটি মান, মানে **many data**।
   - ধাপ ২: চারটিই `int`, মানে **same type**।
   - ধাপ ৩: দুটো মিলিয়ে "Same type many data"।

   একজন ছাত্রের roll (int), নাম (char array) আর GPA (float) একসাথে রাখতে চাইলে array দিয়ে হবে না। তখন লাগে **structure**:

   ```c
   struct Student { int roll; char name[30]; float gpa; };
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (a) নানা type একসাথে রাখা `struct` বা class-এর কাজ।
   - (b) "Only pointer" ভুল। `int`, `float`, `char` সবকিছুরই array হয়।
   - (d) "Classes data" দিয়ে array-র পরিচয় হয় না। Object-এর array হলেও সব object একই type-এর।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Array | Structure |
   |---|---|---|
   | Type | একই (homogeneous) | আলাদা হতে পারে (heterogeneous) |
   | ধরা হয় | index দিয়ে: `roll[2]` | নাম দিয়ে: `s.roll` |

   - C, C++, Java-তে index শুরু 0 থেকে। n ঘরের array-র শেষ index n − 1।
   - ঘরগুলো memory-তে পাশাপাশি, তাই যেকোনো ঘরে সরাসরি যাওয়া যায়, O(1)।

   </blockquote>
   </details>

5. **LIFO data structure কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 194 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 106], [BPSC Assistant Network Engineer 2019 NPU PreliAna 123], [BPSC Assistant Programmer 2020 NPU PreliAna 123]*  
   A) Queue  
   B) Stack  
   C) File  
   D) কোনটি নয়

   answer: B — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Stack।** Stack-এ যে element সবার শেষে রাখা হয়, সেটিই সবার আগে বের হয়।

   **আগে বেসিকটা বুঝি**

   **LIFO** = **L**ast **I**n, **F**irst **O**ut। মানে "শেষে ঢুকবে, আগে বের হবে"।

   ধোয়া প্লেটের গাদা ভাবুন। নতুন প্লেট রাখেন উপরে, নেওয়ার সময়ও উপরেরটাই নেন। শেষে রাখা প্লেটই আগে হাতে আসে।

   **Stack** ঠিক এমন। এর একটাই মুখ, নাম **top**:

   - **push:** top-এ নতুন element রাখা।
   - **pop:** top থেকে element তুলে নেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   ![A, B, C পরপর push করার পর pop করলে C বের হয়](images/data-structure-stack-push-pop-0004.svg)
   *বাম থেকে ডানে দেখুন। সবুজ ঘরটি top।*

   - ধাপ ১: push A, push B, push C। সবার শেষে ঢুকল C।
   - ধাপ ২: pop করলে বের হয় C, তারপর B, তারপর A।
   - ধাপ ৩: ঢোকার উল্টো ক্রমে বের হলো। এটাই LIFO, তাই উত্তর **Stack**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Queue হলো FIFO: আগে এলে আগে যায়, যেমন টিকিটের লাইন।
   - (C) File হলো disk-এ data জমা রাখার একক। এর LIFO নিয়ম নেই।
   - (D) "কোনটি নয়" খাটে না, কারণ stack-ই LIFO।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Stack | Queue |
   |---|---|---|
   | নিয়ম | LIFO | FIFO |
   | ঢোকানো | push (top-এ) | enqueue (rear-এ) |
   | বের করা | pop (top থেকে) | dequeue (front থেকে) |
   | ব্যবহার | function call, recursion, undo, DFS | CPU scheduling, printer, BFS |

   - খালি stack-এ pop করলে **underflow**, ভরা stack-এ push করলে **overflow**।
   - FILO (First In, Last Out) মানেও stack-এর একই নিয়ম।

   </blockquote>
   </details>

6. **নিচের কোনটি একটি valid postfix expression?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 189 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 107], [BPSC Assistant Programmer 2020 NPU PreliAna 123]*  
   A) a*b(c+d)  
   B) abc*+de-+  
   C) +ab  
   D) a+b-c

   answer: B — abc*+de-+  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) abc\*+de-+।** এখানে প্রতিটি operator তার দুটি operand-এর পরে এসেছে, আর হিসাব শেষে ঠিক একটি ফল থাকে।

   **আগে বেসিকটা বুঝি**

   `a+b` লেখায় `a` ও `b` হলো **operand** (যাদের নিয়ে হিসাব), `+` হলো **operator** (যে কাজটা করে)। Operator কোথায় বসে, তা দিয়ে লেখার তিনটি ধরন:

   | ধরন | Operator কোথায় | উদাহরণ |
   |---|---|---|
   | Infix | মাঝে | `a+b` |
   | Prefix | আগে | `+ab` |
   | **Postfix** | পরে | `ab+` |

   Postfix বৈধ কি না, তা **stack** দিয়ে যাচাই করা যায়। বাম থেকে ডানে পড়ুন:

   - Operand পেলে stack-এ রাখুন (push)।
   - Operator পেলে উপরের **দুটি** তুলে (pop) হিসাব করে ফলটি আবার রাখুন।
   - শেষে ঠিক **একটি** জিনিস থাকলে expression বৈধ।

   **এবার প্রশ্নটা সমাধান করি**

   `abc*+de-+` চালাই:

   | ধাপ | পড়লাম | কী করলাম | Stack (ডানেরটি top) |
   |---|---|---|---|
   | ১ | `a` `b` `c` | push | `a`, `b`, `c` |
   | ২ | `*` | `b*c` | `a`, `b*c` |
   | ৩ | `+` | `a+b*c` | `a+b*c` |
   | ৪ | `d` `e` | push | `a+b*c`, `d`, `e` |
   | ৫ | `-` | `d-e` | `a+b*c`, `d-e` |
   | ৬ | `+` | দুটির যোগ | `(a+b*c)+(d-e)` |

   প্রতিবার দুটি করে operand পাওয়া গেছে, শেষে একটিই ফল আছে। তাই এটি **valid postfix**। Infix-এ লিখলে `a+b*c+(d-e)`।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `a*b(c+d)`: operator মাঝখানে, bracket-ও আছে। Postfix-এ bracket লাগে না।
   - (C) `+ab`: operator আগে, তাই এটি **prefix**।
   - (D) `a+b-c`: operator মাঝে, তাই এটি **infix**।

   **পরীক্ষার জন্য মনে রাখুন**

   - Postfix-এর আরেক নাম **Reverse Polish notation**, prefix-এর **Polish notation**।
   - দ্রুত ছাঁকনি: valid postfix শুরু হয় operand দিয়ে, শেষ হয় operator দিয়ে।
   - সব operator দুই operand-এর হলে operator = operand − 1। এখানে operand 5টি, operator 4টি।
   - Prefix ও postfix-এ bracket বা precedence-এর নিয়ম লাগে না।

   </blockquote>
   </details>

7. **Linked list এ ন্যূনতম দুইটি field থাকে। একটি হচ্ছে data field, তবে অন্যটি কি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 103]*  
   A) Pointer to char  
   B) Node  
   C) Pointer to node  
   D) Null

   answer: C — Pointer to node  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Pointer to node।** প্রতিটি node-কে মনে রাখতে হয় পরের node কোথায়, আর সেই ঠিকানাই থাকে দ্বিতীয় field-এ।

   **আগে বেসিকটা বুঝি**

   **Linked list** হলো **node**-এর শিকল। Array-র মতো এরা memory-তে পাশাপাশি থাকে না, ছড়িয়ে থাকে। তাই প্রতিটি node-এ পরেরটির ঠিকানা লিখে রাখতে হয়। অনেকটা গুপ্তধন খোঁজার খেলার মতো: এক চিরকুটে লেখা থাকে পরের চিরকুট কোথায়।

   - **Field:** node-এর ভেতরের একেকটি অংশ।
   - **Pointer:** এমন মান, যা অন্য কিছুর memory address (ঠিকানা) রাখে।

   ![তিন node-এর linked list: 10, 20, 30; প্রতিটির next ঘরে পরের node-এর address, শেষটিতে NULL](images/data-structure-linked-list-node-0097.svg)
   *প্রথম node-এর next ঘরে 2400, আর পরের node-এর address-ও 2400।*

   **এবার প্রশ্নটা সমাধান করি**

   C-তে node লেখা হয় এভাবে:

   ```c
   struct Node {
       int data;
       struct Node *next;
   };
   ```

   - ধাপ ১: `data` = আসল মান। এটি **data field**।
   - ধাপ ২: `next`-এর type `struct Node *`। `*` মানে pointer, আর সেটি আরেকটি `struct Node`-কে দেখায়।
   - ধাপ ৩: অর্থাৎ অন্য field-টি হলো **pointer to node**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Pointer to char একটি অক্ষরের ঠিকানা রাখে, node-এর নয়।
   - (B) Node: একটি node-এর ভেতরে আস্ত আরেকটি node রাখা যায় না, তাহলে size-এর শেষ থাকত না। রাখা হয় তার **ঠিকানা**।
   - (D) Null কোনো field নয়, একটি **মান**। শেষ node-এর `next`-এ এটি থাকে, বোঝায় "আর কেউ নেই"।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | Node-এ কী থাকে |
   |---|---|
   | Singly linked list | data + next |
   | Doubly linked list | prev + data + next (তিনটি field) |
   | Circular linked list | শেষ node-এর next প্রথম node-কে দেখায়, NULL নয় |

   - শুরুর node-এর ঠিকানা থাকে `head`-এ। এটি হারালে পুরো list হারিয়ে যায়।

   </blockquote>
   </details>

8. **নিচের কোনটি দিয়ে Graph represent করা যায়?** *[BPSC Assistant Network Engineer 2019 CMPCT 195 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Adjacency list  
   D) Pointer

   answer: C — Adjacency list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Adjacency list।** প্রতিটি vertex-এর পাশে তার প্রতিবেশীদের তালিকা লিখে রাখলেই পুরো graph রাখা হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   - **Graph:** কিছু **vertex** (বিন্দু বা node) আর তাদের যুক্ত করা কিছু **edge** (দাগ)। যেমন Facebook-এ মানুষ হলো vertex, বন্ধুত্ব হলো edge।
   - **Represent করা:** এই ছবিটা computer-এর memory-তে এমনভাবে রাখা, যাতে বোঝা যায় কে কার সাথে যুক্ত।
   - **Adjacent:** edge দিয়ে সরাসরি যুক্ত, মানে প্রতিবেশী।

   **এবার প্রশ্নটা সমাধান করি**

   ![চার vertex-এর graph ও তার adjacency list; 1-এর তালিকায় 0, 2, 3](images/data-structure-graph-adjacency-list-0098.svg)
   *নীল ঘর vertex, তার পাশে সবুজ ঘরগুলো তার প্রতিবেশী।*

   - ধাপ ১: Vertex 1 যুক্ত 0, 2, 3-এর সাথে। তাই 1-এর তালিকা: 0, 2, 3।
   - ধাপ ২: Vertex 2 যুক্ত শুধু 1-এর সাথে। তালিকা: 1।
   - ধাপ ৩: সব vertex-এর এমন তালিকা মিলে **adjacency list**।

   আরেকটি উপায় **adjacency matrix**: একটি table, যেখানে edge থাকলে 1, না থাকলে 0।

   | | 0 | 1 | 2 | 3 |
   |---|---|---|---|---|
   | **0** | 0 | 1 | 0 | 1 |
   | **1** | 1 | 0 | 1 | 1 |
   | **2** | 0 | 1 | 0 | 0 |
   | **3** | 1 | 1 | 0 | 0 |

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Queue লাগে graph **ঘুরতে** (BFS), graph রাখতে নয়।
   - (B) Stack-ও লাগে graph ঘুরতে (DFS)।
   - (D) Pointer দিয়ে list বানানো যায়, কিন্তু শুধু "pointer" কোনো graph representation-এর নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   V = vertex-এর সংখ্যা, E = edge-এর সংখ্যা।

   | | Adjacency matrix | Adjacency list |
   |---|---|---|
   | জায়গা | O(V²) | O(V + E) |
   | একটি edge আছে কি না দেখা | O(1) | প্রতিবেশীদের তালিকা দেখতে হয় |
   | ভালো | dense graph (edge অনেক) | sparse graph (edge কম) |

   - Undirected graph-এর adjacency matrix symmetric: উপরের অংশ নিচের অংশের আয়না।

   </blockquote>
   </details>

9. **The maximum number of binary trees that can be formed with three unlabeled nodes is-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 208 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1016]*  
   A) 1  
   B) 3  
   C) 5  
   D) 4

   answer: C — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 5।** তিনটি নামহীন node দিয়ে ঠিক পাঁচটি আলাদা আকারের binary tree আঁকা যায়।

   **আগে বেসিকটা বুঝি**

   - **Binary tree:** প্রতিটি node-এর সর্বোচ্চ 2টি child। **Left** আর **right** আলাদা ধরা হয়। তাই child বামে থাকা আর ডানে থাকা দুটি ভিন্ন tree।
   - **Unlabeled node:** node-এর গায়ে কোনো নাম বা সংখ্যা নেই। তাই শুধু **আকার** আলাদা হলে আলাদা tree ধরব।

   **এবার প্রশ্নটা সমাধান করি**

   একটি node হবে root। বাকি 2টি node left আর right-এ ভাগ করি:

   - ধাপ ১: Left-এ 2টি, right-এ 0টি। 2টি node নিজেদের মধ্যে 2ভাবে সাজে। মোট **2**।
   - ধাপ ২: Left-এ 1টি, right-এ 1টি। সাজানোর উপায় **1**।
   - ধাপ ৩: Left-এ 0টি, right-এ 2টি। আবার **2**।
   - ধাপ ৪: মোট 2 + 1 + 2 = **5**।

   ![তিনটি নামহীন node-এর পাঁচটি আলাদা binary tree](images/data-structure-five-binary-tree-shapes-0099.svg)
   *সবুজ বৃত্ত root। পাঁচটি আকারই আলাদা।*

   সূত্র দিয়েও মেলানো যায়। এই সংখ্যাগুলোর নাম **Catalan number**:

   $$C(n) = \frac{(2n)!}{(n+1)!\,n!} \quad\Rightarrow\quad C(3) = \frac{6!}{4!\,3!} = \frac{720}{24 \times 6} = 5$$

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 1 হতো শুধু একটি node থাকলে।
   - (B) 3 আসে left আর right-কে আলাদা না ধরলে বা আঁকাবাঁকা আকারগুলো (2 ও 4) বাদ দিলে।
   - (D) 4 আসে পাঁচটির একটি বাদ পড়লে, যেমন দুই পাশে একটি করে child থাকা আকারটি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Node n | 1 | 2 | 3 | 4 | 5 |
   |---|---|---|---|---|---|
   | Unlabeled binary tree | 1 | 2 | **5** | 14 | 42 |
   | Labeled binary tree (× n!) | 1 | 4 | 30 | 336 | 5040 |

   - "Labeled" লেখা থাকলে Catalan number-কে n! দিয়ে গুণ করুন: n = 3 হলে 5 × 6 = 30।
   - n টি আলাদা key দিয়ে কয়টি **BST** হয়? সেটাও Catalan number, n = 3 হলে 5।

   </blockquote>
   </details>

10. **Which of the following data structure is non-linear type?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) Strings  
   B) Lists  
   C) Stacks  
   D) None of these

   answer: D — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) None of these।** String, list, stack তিনটিই এক সারিতে সাজানো, তাই এদের কেউই non-linear নয়।

   **আগে বেসিকটা বুঝি**

   - **Linear:** element-গুলো এক সারিতে। একটির পরে বড়জোর একটিই থাকে। এক দিক ধরে হাঁটলে সবাইকে দেখা যায়।
   - **Non-linear:** একটি element থেকে একাধিক দিকে যাওয়া যায়। যেমন **tree** (শাখা) আর **graph** (জাল)।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্ন চাইছে non-linear। একটি একটি করে দেখি:

   | Option | ভেতরে কেমন | ধরন |
   |---|---|---|
   | Strings | `"BANK"` = B, A, N, K পরপর | linear |
   | Lists | 10 → 20 → 30 | linear |
   | Stacks | একটার উপর একটা প্লেট | linear |

   - ধাপ ১: তিনটিই linear।
   - ধাপ ২: তাই non-linear কেউ নেই, উত্তর **None of these**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) String হলো অক্ষরের সারি, সাধারণত char array হিসেবে রাখা হয়।
   - (B) List, array দিয়ে হোক বা linked list, element থাকে একটার পর একটা।
   - (C) Stack-এ ঢোকা-বের হওয়া শুধু এক মাথা দিয়ে (LIFO), তবু element-গুলো এক সারিতেই। "উপর-নিচ" দেখে একে hierarchy ভাববেন না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Non-linear-এর তালিকা ছোট, ওটাই মুখস্থ রাখুন: **tree ও graph** (heap, BST, trie সবই tree-র দলে)। বাকি পরিচিতগুলো linear।
   - প্রশ্নে "linear" না "non-linear" চাওয়া হয়েছে, আগে দাগ দিন। একই option দিয়ে দুভাবেই প্রশ্ন আসে।
   - Linear-এ এক loop-এই সব element দেখা যায়; tree ও graph-এ লাগে BFS বা DFS।

   </blockquote>
   </details>

11. **Which data structure required evaluating a postfix expression is?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 237 (ET: N/A)]*  
   A) Queue  
   B) Stack  
   C) Link List  
   D) Array

   answer: B — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Stack।** Postfix-এ operator এলে সবচেয়ে শেষে পাওয়া দুটি সংখ্যা লাগে, আর শেষেরটা আগে দেওয়াই stack-এর কাজ।

   **আগে বেসিকটা বুঝি**

   - **Postfix expression:** operator বসে সংখ্যার **পরে**। `3 + 4`-কে লেখা হয় `3 4 +`।
   - **Stack:** প্লেটের গাদার মতো। শেষে রাখা জিনিস আগে ওঠে (LIFO)। রাখা = **push**, তোলা = **pop**।

   নিয়ম (বাম থেকে ডানে পড়ুন):

   - সংখ্যা পেলে push।
   - Operator পেলে দুটি pop করে হিসাব, তারপর ফলটি push।
   - শেষে stack-এ যা থাকে, সেটাই উত্তর।

   **এবার প্রশ্নটা সমাধান করি**

   উদাহরণ: `2 3 4 * +`

   | ধাপ | পড়লাম | কাজ | Stack (ডানেরটি top) |
   |---|---|---|---|
   | ১ | 2 | push | 2 |
   | ২ | 3 | push | 2, 3 |
   | ৩ | 4 | push | 2, 3, 4 |
   | ৪ | `*` | 4 ও 3 pop, 3 × 4 = 12 push | 2, 12 |
   | ৫ | `+` | 12 ও 2 pop, 2 + 12 = 14 push | **14** |

   ধাপ ৪ দেখুন: `*`-এর দরকার 3 ও 4, মানে **সবচেয়ে পরে** রাখা দুটি। Stack ঠিক সেগুলোই দেয়। তাই উত্তর stack।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Queue আগে রাখা জিনিস আগে দেয় (FIFO)। ধাপ ৪-এ সে দিত 2 ও 3, হিসাব ভুল হতো।
   - (C) Linked list দিয়ে stack **বানানো** যায়, কিন্তু দরকারি নিয়মটা stack-এর।
   - (D) Array দিয়েও stack বানানো যায়। তবু algorithm-এ যে data structure-এর নাম আসে, তা stack।

   **পরীক্ষার জন্য মনে রাখুন**

   - `-` ও `/`-এ ক্রম জরুরি: পরে pop হওয়াটি **বামে** বসে। `8 2 -` মানে 8 − 2 = 6।
   - Infix → postfix বানাতেও stack লাগে, তবে সেখানে stack-এ থাকে **operator**। হিসাবের সময় থাকে **operand**।
   - Prefix হিসাব করতে **ডান থেকে বামে** পড়তে হয়, stack সেখানেও লাগে।
   - n টি চিহ্নের expression-এ সময় O(n)।

   </blockquote>
   </details>

12. **Which following data structure is linear type?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 238 (ET: N/A)]*  
   A) Strings  
   B) Lists  
   C) Queue  
   D) All of above

   answer: D — All of above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) All of above।** String, list আর queue তিনটিতেই element থাকে এক সারিতে, তাই তিনটিই linear।

   **আগে বেসিকটা বুঝি**

   **Linear data structure** চেনার উপায়: প্রতিটি element-এর ঠিক আগে বড়জোর একটি আর ঠিক পরে বড়জোর একটি element থাকবে। এক লাইনে দাঁড়ানো মানুষের মতো।

   এর উল্টো **non-linear**: একজনের সাথে একাধিক জন যুক্ত, যেমন tree-তে এক parent-এর কয়েকটি child।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **String** `"DHAKA"`: D-এর পরে H, H-এর পরে A, এভাবে এক সারি। Linear।
   - ধাপ ২: **List** 5 → 8 → 12: 8-এর আগে শুধু 5, পরে শুধু 12। Linear।
   - ধাপ ৩: **Queue**: লোক দাঁড়ায় পেছনে, বের হয় সামনে থেকে, কিন্তু সারি একটাই। Linear।
   - ধাপ ৪: তিনটিই সঠিক, তাই **All of above**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Strings linear ঠিকই, কিন্তু শুধু এটিই নয়।
   - (B) Lists-ও linear, কিন্তু একা নয়।
   - (C) Queue-ও linear, কিন্তু একা নয়। তাড়াহুড়ায় অনেকে queue দেখেই এটি দাগান।

   **পরীক্ষার জন্য মনে রাখুন**

   - Linear: array, string, linked list, stack, queue, deque।
   - Non-linear: tree, graph, heap, trie।
   - "All of above" থাকলে অন্তত **দুটি** option সত্য কি না দেখুন। দুটি সত্য হলে (আর একটিই উত্তর হলে) "All of above"-ই উত্তর।
   - "এক সারি" বলতে যুক্তির ক্রম বোঝায়, memory-র জায়গা নয়। Linked list-এর node ছড়ানো থাকে, তবু সেটি linear।

   </blockquote>
   </details>

13. **The operation of processing each element in the list is known as-----** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024]*  
   A) Sorting  
   B) Merging  
   C) Inserting  
   D) Traversal

   answer: D — Traversal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Traversal।** List-এর প্রতিটি element-এর কাছে একবার করে গিয়ে কাজ করাকেই traversal বলে।

   **আগে বেসিকটা বুঝি**

   - **List:** পরপর সাজানো কিছু element।
   - **Processing:** element নিয়ে কিছু করা। যেমন ছাপানো, যোগ করা, গোনা, মান বদলানো।
   - **Traversal:** শুরু থেকে শেষ পর্যন্ত **প্রতিটি element ঠিক একবার** দেখা। শিক্ষক যখন হাজিরা খাতা ধরে একে একে সবার নাম ডাকেন, সেটাই traversal।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের মূল শব্দ "**each** element"। সবার কাছে যেতে হবে।

   ```c
   int A[4] = {5, 8, 2, 9};
   int sum = 0;
   for (int i = 0; i < 4; i++)
       sum = sum + A[i];
   ```

   - ধাপ ১: `i` চলে 0 থেকে 3 পর্যন্ত, তাই চারটি ঘরই একবার করে দেখা হয়।
   - ধাপ ২: প্রতিবার element নিয়ে কাজ হয় (যোগ): 5, 13, 15, 24।
   - ধাপ ৩: এই "সবাইকে একবার দেখা" কাজের নামই **traversal**।

   Linked list হলে `head` থেকে শুরু করে `next` ধরে ধরে `NULL` পর্যন্ত যেতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Sorting মানে element-গুলোকে ছোট-বড় ক্রমে সাজানো।
   - (B) Merging মানে দুটি list মিলিয়ে একটি বানানো।
   - (C) Inserting মানে নতুন একটি element যোগ করা।

   **পরীক্ষার জন্য মনে রাখুন**

   | Operation | কাজ |
   |---|---|
   | Traversing | প্রতিটি element একবার দেখা |
   | Searching | একটি element কোথায় আছে বের করা |
   | Inserting | নতুন element যোগ করা |
   | Deleting | element বাদ দেওয়া |
   | Sorting | ক্রমে সাজানো |
   | Merging | দুটি মিলিয়ে একটি করা |

   - n টি element হলে traversal-এর সময় O(n)।
   - Tree-র traversal: preorder, inorder, postorder, level order। Graph-এর: BFS, DFS।

   </blockquote>
   </details>

14. **Which of the following data structure are index structures?** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024]*  
   A) linear array  
   B) link list  
   C) both a and b  
   D) none

   answer: A — linear array  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) linear array।** Array-র প্রতিটি ঘরের একটি নম্বর (index) আছে, তাই নম্বর বলেই সরাসরি যেকোনো ঘরে যাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **Index:** ঘরের ক্রমিক নম্বর। `A[3]` মানে A-র index 3-এর ঘর।
   - **Index structure** (indexed structure): যে data structure-এ index বলে দিলেই এক ধাপে সেই element পাওয়া যায়।
   - **Linear array:** এক সারির সাধারণ array। ঘরগুলো memory-তে পাশাপাশি।
   - **Link list:** node-এর শিকল। প্রতিটি node শুধু তার পরের node-এর ঠিকানা জানে।

   তুলনা: array হলো রুম নম্বর লেখা হোটেলের করিডোর, linked list হলো এমন পথ যেখানে প্রতিজন শুধু পরের জনের বাড়ি চেনে।

   **এবার প্রশ্নটা সমাধান করি**

   দুটিতেই index 4-এর (পঞ্চম) element চাই।

   - ধাপ ১ (array): শুরুর address 1000, একটি element 4 byte হলে `A[4]`-এর address = 1000 + 4 × 4 = 1016। এক হিসাবেই পৌঁছালাম। একে বলে **random access**।
   - ধাপ ২ (linked list): `head` থেকে প্রথম node, সেখান থেকে দ্বিতীয়, এভাবে **4টি link** পার হয়ে পঞ্চম node। কোনো shortcut নেই। একে বলে **sequential access**।
   - ধাপ ৩: তাই indexed শুধু **linear array**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Link list-এ ঘরের নম্বর দিয়ে সরাসরি যাওয়ার উপায় নেই, link ধরে হাঁটতে হয়।
   - (C) Linked list indexed নয়, তাই "both" হয় না।
   - (D) Array indexed, তাই "none" হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Array | Linked list |
   |---|---|---|
   | Access | random, O(1) | sequential, O(n) |
   | Memory | পাশাপাশি (contiguous) | ছড়ানো, pointer দিয়ে যুক্ত |
   | Size | C-তে সাধারণত নির্দিষ্ট | চলার সময় বাড়ে-কমে |
   | বাড়তি জায়গা | লাগে না | প্রতি node-এ pointer |

   - **Binary search**-এ সরাসরি মাঝের ঘরে যেতে হয়, তাই এটি array-তে ভালো চলে, linked list-এ নয়।

   </blockquote>
   </details>

15. **Which one is less costly for insertion at a particular position?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 237 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1033]*  
   A) Array  
   B) Queue  
   C) Link List  
   D) Stack

   answer: C — Link List  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Link List।** Linked list-এ মাঝখানে নতুন element ঢোকাতে শুধু দুটি link বদলালেই হয়, অন্য কাউকে সরাতে হয় না।

   **আগে বেসিকটা বুঝি**

   - **Insertion at a particular position:** ইচ্ছেমতো কোনো জায়গায়, যেমন 10 আর 20-এর মাঝে, নতুন মান বসানো।
   - **Less costly:** কম কাজ, কম ধাপ।
   - **Array:** ঘরগুলো পাশাপাশি, মাঝে ফাঁক নেই। বেঞ্চে গাদাগাদি বসা লোকের মতো: মাঝে কেউ বসতে চাইলে ডানের সবাইকে সরতে হয়।
   - **Linked list:** প্রতিটি node-এ পরের node-এর ঠিকানা থাকে। হাত ধরে দাঁড়ানো লোকের মতো: মাঝে কেউ ঢুকলে শুধু দুটি হাত বদলায়।

   **এবার প্রশ্নটা সমাধান করি**

   10, 20, 30, 40-এর মধ্যে 10-এর পরে 15 বসাই।

   ![Array-তে 15 ঢোকাতে 20, 30, 40 সরে; linked list-এ শুধু 10 ও 15-এর link বদলায়](images/data-structure-array-vs-list-insert-0105.svg)
   *উপরে লাল ঘরগুলো সরেছে, নিচে কেউ সরেনি।*

   - ধাপ ১ (array): 40, 30, 20 একে একে ডানে সরাতে হলো, তারপর 15 বসল। n টি element থাকলে সর্বোচ্চ n বার সরানো লাগে, তাই **O(n)**।
   - ধাপ ২ (linked list): `p` হলো 10-এর node। কাজ মাত্র দুটি:

   ```c
   newNode->next = p->next;   /* 15 এখন 20-কে দেখায় */
   p->next = newNode;         /* 10 এখন 15-কে দেখায় */
   ```

   - ধাপ ৩: List যত বড়ই হোক, কাজ দুটিই। তাই **O(1)**।

   একটি শর্ত আছে: জায়গাটির ঠিকানা (`p`) আগে জানা থাকতে হবে। না জানলে খুঁজতে O(n) লাগে, তবে element সরানোর ঝামেলা তখনো নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Array-তে পরের সব element সরাতে হয়।
   - (B) Queue-তে নতুন element বসে শুধু পেছনে (rear), ইচ্ছেমতো জায়গায় নয়।
   - (D) Stack-এ বসে শুধু উপরে (top)।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | Array | Linked list |
   |---|---|---|
   | k-তম element পড়া | O(1) | O(n) |
   | শুরুতে insert | O(n) | O(1) |
   | জানা জায়গায় insert বা delete | O(n) | O(1) |

   - বেশি পড়া হলে array, বেশি insert ও delete হলে linked list।
   - উপরের code-এ লাইন দুটির ক্রম উল্টে দিলে বাকি list-এর ঠিকানা হারিয়ে যায়।

   </blockquote>
   </details>

16. **Link List can be implemented by using?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 238 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1037]*  
   A) Array  
   B) Pointer  
   C) Both A and B  
   D) None of above

   answer: C — Both A and B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Both A and B।** Linked list-এর node-গুলো pointer দিয়েও জোড়া যায়, আবার একটি array-র ভেতরে index দিয়েও জোড়া যায়।

   **আগে বেসিকটা বুঝি**

   **Linked list** হলো একের পর এক জোড়া দেওয়া কিছু **node**-এর তালিকা। প্রতিটি node-এ দুটি জিনিস থাকে:

   - **data:** আসল মান
   - **next:** পরের node কোথায় আছে, তার ঠিকানা

   Linked list হতে হলে শুধু একটি শর্ত দরকার: প্রতিটি node যেন পরের node-টি দেখিয়ে দিতে পারে। "ঠিকানা" কীভাবে লেখা হবে, সেটাই দুই পদ্ধতির পার্থক্য।

   ![উপরে pointer দিয়ে তিনটি node: next-এ address 2000, 3500, NULL; নিচে array দিয়ে একই list: next-এ index 2, -1, 1](images/data-structure-list-by-pointer-or-index-0106.svg)
   *নীল ঘরগুলো দেখুন: উপরে address, নিচে index। দুই জায়গাতেই ক্রম A, B, C।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Pointer দিয়ে।** Pointer মানে এমন variable, যাতে memory-র address থাকে। C-তে `malloc` দিয়ে দরকারমতো node বানিয়ে `next`-এ পরের node-এর address রাখা হয়।
   - ধাপ ২: **Array দিয়ে।** আগে থেকে একটি node-এর array নেওয়া হয়। `next`-এ address-এর বদলে থাকে পরের node-এর index। শেষ node-এ `-1` রাখা হয়, কারণ `-1` কোনো বৈধ index নয়।
   - ধাপ ৩: দুটি পদ্ধতিই কাজ করে, তাই উত্তর Both A and B।

   ```c
   struct Node { int data; int next; };  /* next = পরের node-এর index */
   struct Node pool[100];
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Array দিয়ে করা যায় ঠিকই, কিন্তু শুধু এটি বললে সবচেয়ে প্রচলিত pointer পদ্ধতি বাদ পড়ে।
   - (B) Pointer দিয়েও করা যায়, কিন্তু শুধু এটি বললে array পদ্ধতি বাদ পড়ে।
   - (D) দুটি পদ্ধতিই চলে, তাই "None" হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Pointer-এর list-কে **dynamic** বলে: program চলার সময় বাড়ে বা কমে।
   - Array-র list-কে **static** বলে: সর্বোচ্চ size আগেই ঠিক করা থাকে।
   - Singly linked list-এর node = data + next। Doubly linked list-এর node = prev + data + next।
   - Stack আর queue-ও array বা linked list, দুভাবেই বানানো যায়।

   </blockquote>
   </details>

17. **Which data structure is used for indexing?** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024]*  
   A) Binary tree  
   B) B+ tree  
   C) Stack  
   D) Link List

   answer: B — B+ tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) B+ tree।** Database-এর index বানাতে B+ tree ব্যবহার হয়, কারণ লাখ লাখ record থাকলেও অল্প কয়েক ধাপেই এতে খোঁজা শেষ হয়।

   **আগে বেসিকটা বুঝি**

   বইয়ের পেছনে যেমন সূচি থাকে, database-এও তেমন **index** থাকে। পুরো table না পড়ে index দেখেই জানা যায় কোন record কোথায় আছে।

   এই সূচি disk-এ থাকে, আর disk থেকে পড়া ধীর কাজ। Tree-র প্রতিটি স্তর নামতে সাধারণত একবার disk পড়তে হয়। তাই tree যত খাটো, খোঁজা তত দ্রুত।

   **B+ tree** এভাবেই বানানো:

   - একটি node-এ অনেকগুলো **key** (যে মান ধরে খুঁজি) থাকে, তাই tree চওড়া ও খাটো হয়।
   - উপরের node-গুলো শুধু পথ দেখায়। আসল record-এর হদিস থাকে সবচেয়ে নিচের node-এ, যাকে **leaf** বলে।
   - সব leaf একই স্তরে থাকে, আর পাশাপাশি জোড়া থাকে।

   ![Root-এ 30 ও 60, নিচে তিনটি leaf 10-20, 30-45, 60-80; leaf-গুলো ডানদিকে তীর দিয়ে জোড়া](images/data-structure-b-plus-tree-range-search-0107.svg)
   *সবুজ অংশ দেখুন: 30 থেকে 60 খুঁজতে একবার নেমে তারপর পাশের leaf-এ গেলেই হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি node যদি 1000 ভাগে ভাগ হয়, তবে তিন স্তরে 1000 × 1000 × 1000 = 100 কোটি key সামলানো যায়। এত কম স্তর মানে এত কম disk পড়া।
   - ধাপ ২: "salary 20000 থেকে 50000" এমন প্রশ্নকে **range query** বলে। Leaf-গুলো সাজানো ও জোড়া থাকায় এটিও সহজ।
   - ধাপ ৩: অপশনগুলোর মধ্যে এই দুই সুবিধা শুধু B+ tree-তে আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Binary tree-তে একটি node-এর সর্বোচ্চ 2টি child। তাই একই data-তে tree অনেক লম্বা হয়, disk-ও পড়তে হয় বেশি।
   - (C) Stack-এ শুধু উপরের মানটি ধরা যায়, key দিয়ে খোঁজার উপায় নেই।
   - (D) Link List-এ শুরু থেকে একটি একটি করে দেখতে হয়, সময় O(n)।

   **পরীক্ষার জন্য মনে রাখুন**

   - B+ tree-তে search, insert, delete সবই O(log n)।
   - B-tree-তে record-এর হদিস সব node-এ থাকতে পারে, B+ tree-তে শুধু leaf-এ।
   - **Hash index** সমান (`=`) খোঁজায় ভালো, range query-তে নয়।
   - **Clustered index** table-এর row সাজানোর ক্রম ঠিক করে, তাই একটি table-এ একটিই থাকে।
   - MySQL-এর InnoDB-র সাধারণ index-ও B-tree ধরনের, আর তার record থাকে leaf page-এ।

   </blockquote>
   </details>

18. **An array contains the following letters, Color = {E, L, E, C, T, I, O, N}. The value of the variable, E=3, Color[E] points to which value?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 222 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 74], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1029]*  
   A) E  
   B) C  
   C) T  
   D) 1

   answer: B — C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) C।** `E`-এর মান 3, আর array-তে গোনা 0 থেকে শুরু হয়। তাই `Color[3]` মানে চতুর্থ অক্ষর, সেটি C।

   **আগে বেসিকটা বুঝি**

   - **Array** হলো পাশাপাশি রাখা কিছু ঘর। প্রতিটি ঘরে একটি মান থাকে।
   - **Index** হলো ঘরের নম্বর। C, C++, Java-র মতো বেশির ভাগ ভাষায় প্রথম ঘরের নম্বর **0**, 1 নয়।
   - `Color[E]` লেখার মানে: `E` নামের variable-এ যে সংখ্যা আছে, সেই নম্বর ঘরের মান।

   প্রশ্নে একটি ফাঁদ আছে। array-র ভেতরের `E` একটি অক্ষর, আর `E=3`-এর `E` একটি variable-এর নাম। দুটি আলাদা জিনিস।

   **এবার প্রশ্নটা সমাধান করি**

   | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
   |---|---|---|---|---|---|---|---|---|
   | মান | E | L | E | **C** | T | I | O | N |

   - ধাপ ১: `E = 3`, তাই `Color[E]` মানে `Color[3]`।
   - ধাপ ২: 0, 1, 2, 3 গুনে index 3-এর ঘরে যাই। সেখানে আছে **C**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) E আছে index 0 আর 2-এ। কেউ 1 থেকে গুনলে তৃতীয় ঘরে E পাবে, এটাই সাধারণ ভুল।
   - (C) T আছে index 4-এ।
   - (D) 1 কোনো ঘরের মান নয়, array-তে শুধু অক্ষর আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - n টি element থাকলে index চলে 0 থেকে n − 1 পর্যন্ত।
   - `A[i]` হলো (i + 1)-তম element।
   - `A[i]`-এর address = base address + i × একটি element-এর size।
   - n টি element-এর array-তে `A[n]` array-র বাইরে পড়ে।

   </blockquote>
   </details>

19. **The term push and pop related to -** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 124], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) Array  
   B) list  
   C) stack  
   D) all of this

   answer: C — stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) stack।** Stack-এ কিছু রাখাকে push আর তুলে নেওয়াকে pop বলে।

   **আগে বেসিকটা বুঝি**

   **Stack** মানে থাক। একটির উপর একটি রাখা থালার কথা ভাবুন। নতুন থালা রাখেন সবার উপরে, আর নেওয়ার সময়ও উপরেরটি আগে নেন। মাঝখান থেকে টানেন না।

   এই উপরের মুখটির নাম **top**। Stack-এর সব কাজ হয় এই top-এ:

   - **push(x):** x-কে সবার উপরে রাখা
   - **pop():** সবার উপরেরটি তুলে নেওয়া
   - **peek():** উপরেরটি শুধু দেখা, তোলা নয়

   ![A, B, C push করার পর pop করলে C বের হয়; প্রতি ধাপে top দেখানো](images/data-structure-stack-push-pop-0004.svg)
   *শেষ ধাপটি দেখুন: C সবার শেষে ঢুকেছে, কিন্তু সবার আগে বেরিয়েছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: push আর pop শব্দ দুটি একই মুখ দিয়ে ঢোকা আর বের হওয়া বোঝায়।
   - ধাপ ২: তাই যেটি শেষে ঢোকে সেটিই আগে বের হয়। এর নাম **LIFO** (Last In, First Out)।
   - ধাপ ৩: এই নিয়ম stack-এর, তাই উত্তর stack।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Array-তে index দিয়ে যেকোনো ঘরে যাওয়া যায়। Array দিয়ে stack *বানানো* যায়, কিন্তু push/pop array-র নিজের মূল কাজ নয়।
   - (B) List-এ যেকোনো জায়গায় insert ও delete করা যায়, শুধু এক মুখে নয়।
   - (D) প্রথম দুটি মেলে না, তাই "all of this" ঠিক নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stack: push, pop, LIFO। Queue: enqueue, dequeue, FIFO।
   - খালি stack-এ pop করলে **underflow**, ভরা stack-এ push করলে **overflow**।
   - push, pop, peek প্রতিটির সময় O(1)।
   - ব্যবহার: function call ও recursion, undo, bracket মেলানো, infix থেকে postfix, DFS।

   </blockquote>
   </details>

20. **Which of the following data structures is a linear type?** *[ICB Assistant Programmer 2017 NPU PreliAna 1037]*  
   (a) Strings  
   (b) Lists  
   (c) Queues  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) All of the above।** String, list আর queue তিনটিতেই মানগুলো একটার পর একটা এক লাইনে থাকে, তাই তিনটিই linear।

   **আগে বেসিকটা বুঝি**

   **Data structure** মানে memory-তে data গুছিয়ে রাখার ধরন। সাজানোর আকৃতি দেখে একে দুই ভাগ করা হয়:

   - **Linear:** ট্রেনের বগির মতো। প্রতিটি বগির আগে সর্বোচ্চ একটি, পরে সর্বোচ্চ একটি বগি থাকে।
   - **Non-linear:** গাছের ডাল বা রাস্তার map-এর মতো। একটি মান থেকে একাধিক দিকে যাওয়া যায়।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে একটাই প্রশ্ন করুন: "মানগুলো কি এক লাইনে আছে?"

   | অপশন | উদাহরণ | এক লাইনে? |
   |---|---|---|
   | String | `"BANK"`: B-এর পরে A, তারপর N, তারপর K | হ্যাঁ |
   | List | 10, 20, 30 পরপর রাখা | হ্যাঁ |
   | Queue | কাউন্টারের লাইন: পেছনে যোগ হয়, সামনে থেকে বের হয় | হ্যাঁ |

   তিনটিতেই উত্তর হ্যাঁ, তাই "All of the above"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Strings linear ঠিকই, কিন্তু শুধু এটি বাছলে list আর queue বাদ পড়ে।
   - (b) Lists-ও linear, কিন্তু একমাত্র নয়।
   - (c) Queues-ও তাই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Linear: array, string, linked list, stack, queue, deque।
   - Non-linear: tree, binary tree, BST, heap, trie, graph।
   - Linear structure একবার শুরু থেকে শেষ পর্যন্ত হাঁটলেই সব মান দেখা যায়। Tree বা graph-এ BFS, DFS-এর মতো আলাদা নিয়ম লাগে।
   - একাধিক অপশন সঠিক মনে হলে "All of the above" আছে কি না দেখুন।

   </blockquote>
   </details>

21. **The Term push and Pop is related to the** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)]*  
   A) Array  
   B) Lists  
   C) Stacks  
   D) All of the above

   answer: C — Stacks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Stacks।** Push মানে stack-এর উপরে রাখা, pop মানে উপর থেকে তুলে নেওয়া।

   **আগে বেসিকটা বুঝি**

   **Stack**-কে একটি এক-মুখ খোলা বাক্স ভাবুন। বইগুলো একটির উপর একটি রাখা। খোলা মুখটির নাম **top**, আর ঢোকানো ও বের করা দুটোই হয় ওই top দিয়ে। তাই নিচের বই পেতে হলে আগে উপরেরগুলো সরাতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি খালি stack-এ তিনটি সংখ্যা রাখি, তারপর তুলি (ডান দিকেরটি top):

   | কাজ | কাজের পরে stack | কী বের হলো |
   |---|---|---|
   | push 10 | 10 | |
   | push 20 | 10, 20 | |
   | push 30 | 10, 20, 30 | |
   | pop | 10, 20 | 30 |
   | pop | 10 | 20 |
   | pop | খালি | 10 |

   ঢুকেছে 10, 20, 30, আর বেরিয়েছে 30, 20, 10। শেষে আসা মান আগে বের হয়, এই নিয়মের নাম **LIFO** (Last In, First Out)। যে structure এই নিয়মে চলে, সেটাই stack।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Array-তে `A[2]` লিখে সরাসরি যেকোনো ঘরে যাওয়া যায়, উপরের মুখ বলে কিছু নেই।
   - (B) Lists-এ শুরু, মাঝখান, শেষ সব জায়গাতেই যোগ করা ও মোছা যায়।
   - (D) push/pop পরিচয়টা বিশেষভাবে stack-এর, সবগুলোর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Structure | ঢোকানো | বের করা | নিয়ম |
   |---|---|---|---|
   | Stack | push (top-এ) | pop (top থেকে) | LIFO |
   | Queue | enqueue (rear-এ) | dequeue (front থেকে) | FIFO |
   | Deque | দুই মাথায় | দুই মাথায় | দুটোই সম্ভব |

   - খালি stack-এ pop = underflow, ভরা stack-এ push = overflow।
   - push আর pop-এ stack যত বড়ই হোক, সময় একই: O(1)।

   </blockquote>
   </details>

22. **Which of the following data structure is non-linear type?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
   A) String  
   B) Lists  
   C) Stacks  
   D) None

   answer: D — None  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) None।** প্রশ্ন চেয়েছে non-linear, কিন্তু String, Lists, Stacks তিনটিই linear। তাই কোনোটিই নয়।

   **আগে বেসিকটা বুঝি**

   - **Linear** data structure-এ মানগুলো এক লাইনে থাকে। একটি মানের ঠিক পরে সর্বোচ্চ একটিই মান।
   - **Non-linear** data structure-এ একটি মান থেকে একাধিক মানে যাওয়া যায়। যেমন **tree** (বংশলতিকার মতো) আর **graph** (শহর ও রাস্তার মতো)।

   ![বামে linear: A থেকে B, C, D এক লাইনে; ডানে graph: একটি node অনেক node-এর সঙ্গে জোড়া](images/data-structure-linear-vs-graph-0091.svg)
   *বামের ছবিতে পথ একটাই, ডানেরটিতে একজনের অনেক প্রতিবেশী।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: String হলো পরপর রাখা অক্ষর, যেমন `"CAT"`। এক লাইন, তাই linear।
   - ধাপ ২: List-এ একটির পর একটি item। এটিও linear।
   - ধাপ ৩: Stack-এ মানগুলো একটির উপর একটি। লাইনটা খাড়া, কিন্তু লাইন একটাই, তাই linear।
   - ধাপ ৪: non-linear একটিও পাওয়া গেল না, তাই উত্তর None।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) String linear, এটি আসলে character-এর array-র মতো।
   - (B) Lists linear, array list হোক বা linked list।
   - (C) Stacks linear। শুধু top দিয়ে কাজ হয় বলে এটি non-linear হয়ে যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Non-linear বলতে মূলত দুটি পরিবার: **tree** আর **graph**।
   - BST, AVL tree, heap, B-tree, trie সবই tree, তাই non-linear।
   - Tree-তে root ছাড়া প্রতিটি node-এর একটিই parent। Graph-এ এমন বাধা নেই, cycle-ও থাকতে পারে।
   - প্রশ্নে "linear" না "non-linear" চেয়েছে, আগে সেটি দাগিয়ে নিন।

   </blockquote>
   </details>

23. **The operation of processing each element in the list is known as-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
   A) Traversal  
   B) Merging  
   C) Inserting  
   D) Sorting

   answer: A — Traversal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Traversal।** List-এর প্রতিটি element-এর কাছে একবার করে গিয়ে কাজ করাকে traversal বলে।

   **আগে বেসিকটা বুঝি**

   শিক্ষক হাজিরা নিচ্ছেন। খাতার প্রথম নাম থেকে শেষ নাম পর্যন্ত প্রত্যেককে একবার করে ডাকছেন। এটাই **traversal**: শুরু থেকে শেষ, কাউকে বাদ না দিয়ে।

   "Process" মানে element-টি নিয়ে যেকোনো কাজ: print করা, যোগ করা, 2 দিয়ে গুণ করা।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন linked list-এ আছে 5, 8, 2, আর আমরা যোগফল চাই:

   ```c
   int sum = 0;
   struct Node *p = head;      /* প্রথম node থেকে শুরু */
   while (p != NULL) {         /* NULL মানে list শেষ */
       sum = sum + p->data;    /* process */
       p = p->next;            /* পরের node-এ যাও */
   }
   ```

   | ধাপ | `p` যে node-এ | `sum` |
   |---|---|---|
   | 1 | 5 | 5 |
   | 2 | 8 | 13 |
   | 3 | 2 | 15 |
   | 4 | NULL | 15, শেষ |

   তিনটি element, তিনবার কাজ। n টি element হলে n বার, তাই সময় O(n)। প্রশ্নের "processing each element" ঠিক এই কাজটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Merging: দুটি list জুড়ে একটি বানানো।
   - (C) Inserting: নতুন একটি element যোগ করা।
   - (D) Sorting: ছোট থেকে বড় বা বড় থেকে ছোট ক্রমে সাজানো।

   **পরীক্ষার জন্য মনে রাখুন**

   - মূল operation-গুলো: traversal, searching, insertion, deletion, sorting, merging।
   - Array-তে traversal মানে index 0 থেকে n − 1 পর্যন্ত loop। Linked list-এ `head` থেকে `NULL` পর্যন্ত।
   - Tree traversal: preorder, inorder, postorder, level order।
   - Graph traversal: BFS-এ queue লাগে, DFS-এ stack (বা recursion)।

   </blockquote>
   </details>

24. **Which is not linear?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 246 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1046], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 98]*  
   A) Linked list  
   B) array  
   C) graph  
   D) None

   answer: C — graph  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) graph।** Graph-এ একটি মান থেকে অনেক দিকে যাওয়া যায়, এক লাইনে সাজানো থাকে না। তাই এটি linear নয়।

   **আগে বেসিকটা বুঝি**

   **Graph** দুটি জিনিস দিয়ে তৈরি:

   - **Vertex** (বা node): একেকটি বিন্দু, যেমন একেকজন Facebook user
   - **Edge:** দুটি বিন্দুর সংযোগ, যেমন দুজনের বন্ধুত্ব

   একজন user-এর শূন্য, এক বা পাঁচশ বন্ধু থাকতে পারে। "আপনার ঠিক পরের জন কে?" এই প্রশ্নের একটিমাত্র উত্তর নেই। **Linear** structure-এ সেই উত্তর সব সময় একটাই থাকে।

   ![বামে linear: A, B, C, D এক লাইনে; ডানে graph: A, B, C, D একে অপরের সঙ্গে একাধিক edge দিয়ে জোড়া](images/data-structure-linear-vs-graph-0091.svg)
   *ডানের B-কে দেখুন: তার প্রতিবেশী A, C আর D, তিনজন।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: array-তে index 0-র পরে 1, তারপর 2। এক লাইন।
   - ধাপ ২: linked list-এ প্রতিটি node শুধু পরের node-টি চেনে। এক লাইন।
   - ধাপ ৩: graph-এ একটি vertex বহু vertex-এর সঙ্গে জোড়া। এক লাইন নয়, তাই এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Linked list-এর node memory-তে ছড়িয়ে থাকলেও ক্রম একটাই, তাই linear। "ছড়ানো" দেখে ভুল করবেন না।
   - (B) array linear, মানগুলো memory-তেও পাশাপাশি থাকে।
   - (D) graph linear নয়, তাই "None" হওয়ার সুযোগ নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Linear: array, linked list, stack, queue।
   - Non-linear: tree, graph।
   - Tree আসলে বিশেষ এক graph: সব node জোড়া, কোনো cycle নেই, আর n টি node-এ edge n − 1 টি।
   - Graph ঘুরে দেখার দুই উপায়: BFS (queue দিয়ে) ও DFS (stack দিয়ে)।

   </blockquote>
   </details>

25. **To represent hierarchical relationship between element, which data Structure is suitable?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1052]*  
   A) Desuetude  
   B) Priority  
   C) Tree  
   D) Graph

   answer: C — Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Tree।** Tree-তে উপরে একজন আর তার নিচে স্তরে স্তরে অন্যরা থাকে। Hierarchical সম্পর্কও ঠিক এমন।

   **আগে বেসিকটা বুঝি**

   **Hierarchical relationship** মানে উপর-নিচের সম্পর্ক। যেমন ব্যাংকে MD-র নিচে GM, GM-এর নিচে DGM। Computer-এ folder-এর ভেতরে folder-ও তাই।

   **Tree**-তে এই সম্পর্কের নামগুলো হলো:

   - **Root:** সবার উপরের node, যার উপরে কেউ নেই
   - **Parent ও child:** ঠিক উপরের জন parent, ঠিক নিচের জন child
   - **Leaf:** যার নিচে আর কেউ নেই

   ![Documents folder-এর নিচে Job ও Photos, তাদের নিচে CV, Admit, Eid](images/data-structure-folder-tree-0021.svg)
   *উপর থেকে নিচে দেখুন: Documents হলো root, একদম নিচেরগুলো leaf।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: hierarchy-তে দরকার একজন শীর্ষ ব্যক্তি। Tree-তে সেটি root।
   - ধাপ ২: শীর্ষজন ছাড়া প্রত্যেকের ঠিক একজন উপরওয়ালা থাকতে হবে। Tree-তে root ছাড়া প্রতিটি node-এর ঠিক একটি parent।
   - ধাপ ৩: দুটি শর্তই মেলে, তাই উত্তর Tree।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Desuetude একটি ইংরেজি শব্দ, মানে "আর ব্যবহার না থাকা"। এটি কোনো data structure নয়। সম্ভবত "Dequeue" বা এমন কোনো শব্দের ভুল ছাপা।
   - (B) Priority নিজে কোনো data structure নয়। Priority queue আছে, সেটি গুরুত্ব অনুযায়ী মান বের করে, parent-child সম্পর্ক দেখায় না।
   - (D) Graph সাধারণ network দেখায়, যেমন রাস্তা বা বন্ধুত্ব। তাতে শীর্ষ কেউ থাকা জরুরি নয়, ঘুরে একই জায়গায় ফেরাও (cycle) যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hierarchy = Tree, network = Graph, FIFO = Queue, LIFO = Stack।
   - n টি node-এর tree-তে edge ঠিক n − 1 টি।
   - Tree-র height = root থেকে সবচেয়ে দূরের leaf পর্যন্ত edge-এর সংখ্যা।
   - উদাহরণ: file system, HTML page-এর DOM, অফিসের পদক্রম।

   </blockquote>
   </details>

26. **When a new data is inserted into a data structure, but there is no available space; this situation is usually called ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1051]*  
   A) underflow  
   B) overflow  
   C) houseful  
   D) saturated

   answer: B — overflow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) overflow।** জায়গা নেই, তবু নতুন data ঢোকাতে গেলে যে অবস্থা হয় তার নাম overflow।

   **আগে বেসিকটা বুঝি**

   ভরা গ্লাসে আরও পানি ঢাললে উপচে পড়ে। "Overflow" মানেও উপচে পড়া।

   Array দিয়ে stack বা queue বানালে তার size আগেই ঠিক করা থাকে, যেমন 5টি ঘর। 5টি ঘরই ভরে গেলে ষষ্ঠ মান রাখার জায়গা থাকে না।

   ![বামে ভরা stack-এ push(f) করলে overflow, ডানে খালি stack-এ pop() করলে underflow](images/data-structure-stack-overflow-underflow-0034.svg)
   *বামে ঢোকানোর জায়গা নেই, ডানে বের করার কিছু নেই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি সূত্র আছে: "inserted" (ঢোকানো হচ্ছে) আর "no available space" (জায়গা নেই)।
   - ধাপ ২: ভরা অবস্থায় ঢোকানো = **overflow**।
   - ধাপ ৩: উল্টোটা, অর্থাৎ খালি অবস্থায় বের করা = underflow। প্রশ্নে সেটি বলা হয়নি।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) underflow হয় খালি structure থেকে মুছতে বা তুলতে গেলে।
   - (C) houseful সিনেমা হলের কথা, data structure-এর পরিভাষা নয়।
   - (D) saturated মানে "আর নিতে পারে না", তবে এই অবস্থার প্রচলিত নাম এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | অবস্থা | কখন | `MAX` ঘরের stack-এ পরীক্ষা (`top` শুরু -1 থেকে) |
   |---|---|---|
   | Overflow | ভরা অবস্থায় push / enqueue | `top == MAX - 1` |
   | Underflow | খালি অবস্থায় pop / dequeue | `top == -1` |

   - `MAX = 5` হলে শেষ ঘরের index 4, তাই ভরা মানে `top == 4`।
   - Linked list-এ overflow হয় শুধু memory ফুরালে, তখন `malloc` দেয় `NULL`।
   - সাধারণ linear queue-তে সামনে ঘর খালি থেকেও "ভরা" দেখাতে পারে। **Circular queue** এই অপচয় ঠেকায়।

   </blockquote>
   </details>

27. **The memory address of the first element of an array is called?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Offset address  
   B. Base address  
   C. Index pointer  
   D. Virtual address

   answer: B — Base address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Base address।** Array-র প্রথম element memory-র যে ঠিকানায় থাকে, সেটাই base address। বাকি সব element-এর ঠিকানা এখান থেকে হিসাব করা হয়।

   **আগে বেসিকটা বুঝি**

   - **Memory address:** memory-র প্রতিটি byte-এর একটি নম্বর আছে, বাড়ির নম্বরের মতো।
   - **Array:** একই ধরনের মান memory-তে গায়ে গায়ে লাগিয়ে রাখা।

   ঘরগুলো সমান মাপের আর পাশাপাশি। তাই শুধু প্রথম ঘরের ঠিকানা জানলেই চলে, বাকিগুলো গুনে বের করা যায়। এই শুরুর ঠিকানাই **base** (ভিত্তি) address।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন `int A[10]`, base address 1000, আর প্রতিটি `int` 4 byte।

   | Element | `A[0]` | `A[1]` | `A[2]` | `A[3]` |
   |---|---|---|---|---|
   | Address | **1000** | 1004 | 1008 | 1012 |

   - ধাপ ১: প্রথম element `A[0]`, ঠিকানা 1000। এটিই base address।
   - ধাপ ২: `A[3]`-এর আগে 3টি ঘর, প্রতিটি 4 byte। তাই 1000 + 3 × 4 = 1012।
   - ধাপ ৩: একই নিয়মে সাধারণ সূত্র: `A[i]`-এর address = B + W × (i − LB)। B = base address, W = একটি element-এর size, LB = প্রথম index (C-তে 0)।

   LB যদি 0 না হয়? ধরুন `A[1300...1900]`, B = 1020, W = 2। তাহলে `A[1700]` = 1020 + 2 × (1700 − 1300) = 1020 + 800 = **1820**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Offset address হলো শুরু থেকে দূরত্ব। উপরের উদাহরণে `A[3]`-এর offset 12।
   - (C) Index pointer এই অর্থে প্রচলিত শব্দ নয়। Index হলো ঘরের নম্বর, address নয়।
   - (D) Virtual address হলো program যে ঠিকানা দেখে, MMU নামের hardware সেটিকে আসল RAM-এর ঠিকানায় বদলায়। সব variable-এরই এটি থাকে, শুধু প্রথম element-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - C-তে array-র নাম `A` আর `&A[0]` একই ঠিকানা দেয়। তাই `A[i]` মানে `*(A + i)`।
   - `A[LB...UB]`-এ element-এর সংখ্যা = UB − LB + 1।
   - R row ও C column-এর 2D array-তে (index 0 থেকে): row-major-এ `A[i][j]` = B + W × (i × C + j), column-major-এ B + W × (j × R + i)।
   - C ও C++ row-major, Fortran ও MATLAB column-major।
   - সূত্র থাকায় যেকোনো element-এ যেতে সময় O(1)। মাঝখানে insert বা delete করলে O(n), কারণ অন্যদের সরাতে হয়।

   </blockquote>
   </details>

## Linked List (13)

1. **What is the term commonly used for inserting a new node at the beginning of a singly linked list?** *[Officer (IT) 2026 NPU PreliAna 103], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 803], [Officer (IT) 2026 NPU PreliAna 122], [NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) O(1)  
   (b) O(log n)  
   (c) O(n)  
   (d) O($n^2$)

   answer: a — O(1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) O(1)।** Linked list-এর শুরুতে নতুন node বসাতে মাত্র দুটি pointer বদলাতে হয়, list যত বড়ই হোক।

   **আগে বেসিকটা বুঝি**

   - **Singly linked list:** node-এর শিকল। প্রতিটি node-এ থাকে data আর `next`, যা পরের node-কে দেখায়।
   - **head:** প্রথম node-কে দেখানো pointer। List-এ ঢোকার দরজা এটিই।
   - **O(1)** বা constant time: data বাড়লেও কাজের পরিমাণ বাড়ে না।
   - **O(n)** বা linear time: data 10 গুণ হলে কাজও প্রায় 10 গুণ।

   প্রশ্নে "term" লেখা আছে, কিন্তু অপশনগুলো সব time complexity। তাই আসলে জানতে চাওয়া হয়েছে: শুরুতে node বসাতে কত সময় লাগে?

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   newNode->next = head;   /* বদল ১ */
   head = newNode;         /* বদল ২ */
   ```

   ![আগে head 20-কে দেখায়; পরে নতুন node 10-এর next 20-কে দেখায় আর head 10-কে দেখায়](images/data-structure-insert-at-head-two-changes-0118.svg)
   *সবুজ তীর বদল ১, লাল তীর বদল ২। 20, 30, 40-এর মধ্যে কিছুই বদলায়নি।*

   - ধাপ ১: নতুন node 10-এর `next`-এ পুরোনো প্রথম node (20) বসাই।
   - ধাপ ২: `head`-কে 10-এ আনি।
   - ধাপ ৩: list-এ 3টি node থাকুক বা 30 লাখ, কাজ এই দুটিই। তাই O(1)।

   ক্রম উল্টালে বিপদ: আগে `head` সরালে পুরোনো list-এর ঠিকানা হারিয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) O(log n) হয় প্রতি ধাপে data অর্ধেক বাদ গেলে, যেমন binary search-এ।
   - (c) O(n) লাগে **শেষে** বসাতে, যদি `tail` pointer না থাকে। তখন পুরো list হাঁটতে হয়।
   - (d) O($n^2$) হয় সাধারণত loop-এর ভেতরে loop চললে। এখানে একটি loop-ও নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Singly linked list-এ কাজ | সময় |
   |---|---|
   | শুরুতে insert বা delete | O(1) |
   | শেষে insert, tail pointer নেই | O(n) |
   | শেষে insert, tail pointer আছে | O(1) |
   | k-তম node-এ যাওয়া বা মান খোঁজা | O(n) |

   </blockquote>
   </details>

2. **What is the worst case time complexity of inserting n elements into an empty linked list, if the linked list needs to be maintained in sorted order?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) \Theta(n)  
   (b) \Theta(n \log n)  
   (c) \Theta(n^2)  
   (d) \Theta(1)

   answer: c — \Theta(n^2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Θ(n²)।** প্রতিটি নতুন মান ঠিক জায়গায় বসাতে list ধরে হাঁটতে হয়, আর n টি মানের এই হাঁটা যোগ করলে n²-এর মতো বাড়ে।

   **আগে বেসিকটা বুঝি**

   - **Sorted order** মানে ছোট থেকে বড় সাজানো। শর্ত হলো, প্রতিবার insert-এর পরেও list সাজানো থাকতে হবে।
   - Linked list-এ সরাসরি মাঝখানে যাওয়া যায় না। `head` থেকে একটি একটি করে এগোতে হয়।
   - **Worst case** মানে সবচেয়ে বেশি কাজ লাগে এমন input।
   - **Θ** (theta) বলে কাজ ঠিক কোন হারে বাড়ে, তার চেয়ে কমও নয়, বেশিও নয়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন মান আসছে 10, 20, 30, 40 ক্রমে। প্রতিটি নতুন মান সবার চেয়ে বড়, তাই বারবার একদম শেষে যেতে হয়:

   | Insert | আগে থেকে আছে | কতটি node পার হলাম |
   |---|---|---|
   | 10 | খালি | 0 |
   | 20 | 10 | 1 |
   | 30 | 10, 20 | 2 |
   | 40 | 10, 20, 30 | 3 |

   - ধাপ ১: 4টি মানে মোট 0 + 1 + 2 + 3 = 6 ধাপ।
   - ধাপ ২: n টি মানে 0 + 1 + ... + (n − 1) = n(n − 1)/2। মিলিয়ে দেখুন: 4 × 3 / 2 = 6।
   - ধাপ ৩: n(n − 1)/2 ভাঙলে n²/2 − n/2। n বড় হলে n² অংশটাই আসল, তাই **Θ(n²)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Θ(n) হতো যদি ক্রম না মেনে সব মান শুরুতে বসানো যেত।
   - (b) Θ(n log n) হতো যদি আগে সব মান ঢুকিয়ে শেষে একবার merge sort করা যেত। এখানে প্রতি ধাপে সাজানো রাখতে বলা হয়েছে।
   - (d) Θ(1) অসম্ভব, n টি মান শুধু ছুঁতেই অন্তত n ধাপ লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - k টি node-এর sorted list-এ একটি insert: worst case Θ(k)।
   - এমন n টি insert: Θ(n²)। এটি আসলে insertion sort-এর মতোই।
   - List-এ সরাসরি মাঝের node পাওয়া যায় না বলে binary search দিয়ে জায়গা খোঁজা দ্রুত হয় না।
   - 1 + 2 + ... + n = n(n + 1)/2, এই যোগফল দেখলেই n² ভাবুন।

   </blockquote>
   </details>

3. **In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 900], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 506 (ET: ANZA)], [Combined Bank Officer (IT) 2024 NPU PreliAna 122]*  
   (a) \log(2*n)  
   (b) \frac{n}{2}  
   (c) n  
   (d) \log(2*n)-1

   answer: c — n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) n।** Singly linked list-এ প্রথম node থেকে একে একে মেলাতে হয়। কপাল সবচেয়ে খারাপ হলে n টি node-ই মেলাতে হবে।

   **আগে বেসিকটা বুঝি**

   **Comparison** মানে একবার মিলিয়ে দেখা: "এই node-এর মান কি আমার খোঁজা মান?"

   Singly linked list-এ প্রতিটি node শুধু তার পরের node-এর ঠিকানা জানে। তাই 5 নম্বর node-এ যেতে হলে 1, 2, 3, 4 পার হয়েই যেতে হয়। এভাবে একে একে খোঁজাকে **linear search** বলে।

   **Worst case** মানে যে পরিস্থিতিতে সবচেয়ে বেশি মেলাতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   List: 7 → 3 → 9 → 4, অর্থাৎ n = 4।

   | কী খুঁজছি | কোন কোন node মেলালাম | Comparison |
   |---|---|---|
   | 7 | 7 | 1 (best case) |
   | 9 | 7, 3, 9 | 3 |
   | 4 | 7, 3, 9, 4 | **4** |
   | 8 (list-এ নেই) | 7, 3, 9, 4 | **4** |

   মান একদম শেষে থাকলে, বা একেবারেই না থাকলে, 4টি node-এর 4টিই মেলাতে হয়। তাই n টি node-এ worst case = **n**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) log(2n) ধরনের সংখ্যা আসে binary search থেকে। তার জন্য এক লাফে মাঝখানে যেতে হয়, linked list-এ তা সম্ভব নয়।
   - (b) n/2 হলো প্রায় **গড়** comparison, যখন মানটি list-এ আছে। প্রশ্ন গড় নয়, worst case চেয়েছে।
   - (d) log(2n) − 1 = log n (base 2 হলে), এটিও binary search-এর মতো হিসাব।

   **পরীক্ষার জন্য মনে রাখুন**

   - Linear search: best 1, গড়ে (n + 1)/2, worst n।
   - Sorted **array**-তে binary search: worst case প্রায় log₂ n + 1 বার।
   - List sorted হলেও worst case O(n)-ই থাকে, কারণ মাঝের node-এ যেতেই হাঁটতে হয়।

   </blockquote>
   </details>

4. **The time required to search an element in a linked list of length n is-** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 20 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 347 (ET: ANZA)]*  
   (A) O (log n)  
   (B) O (n)  
   (C) O (1)  
   (D) O (n^2)

   answer: B — O (n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) O (n)।** Linked list-এ মান খুঁজতে শুরু থেকে একটি একটি node দেখতে হয়, তাই সময় node-এর সংখ্যার সঙ্গে সমান হারে বাড়ে।

   **আগে বেসিকটা বুঝি**

   Array-কে ভাবুন নম্বর দেওয়া ঘরের সারি হিসেবে: "7 নম্বর ঘর" বললেই সরাসরি যাওয়া যায়। Linked list হলো গুপ্তধন খেলার মতো: প্রতিটি চিরকুটে শুধু পরের চিরকুটের ঠিকানা। মাঝখানে লাফ দেওয়ার উপায় নেই।

   **O(n)** মানে কাজ n-এর সমান হারে বাড়ে। n দ্বিগুণ হলে সময়ও প্রায় দ্বিগুণ।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   struct Node *p = head;
   while (p != NULL && p->data != key)
       p = p->next;        /* না মিললে পরের node */
   ```

   - ধাপ ১: `head` থেকে শুরু। Loop একবার ঘুরলে একটি node পার হয়।
   - ধাপ ২: মানটি শেষে থাকলে বা না থাকলে loop-কে প্রায় n বার ঘুরতে হয়।
   - ধাপ ৩: 1000 node-এ বড়জোর 1000 বার, 2000 node-এ 2000 বার। তাই **O(n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(log n) হলো sorted array-তে binary search-এর সময়।
   - (C) O(1) হয় যখন সরাসরি পৌঁছানো যায়, যেমন array-র index বা hash table (গড়ে)।
   - (D) O(n^2)-এর জন্য প্রতিটি node-এর জন্য আবার পুরো list ঘুরতে হতো। একটি মান খুঁজতে একবার হাঁটাই যথেষ্ট।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | Array | Linked list |
   |---|---|---|
   | k-তম element-এ যাওয়া | O(1) | O(n) |
   | মান খোঁজা | O(n), sorted হলে O(log n) | O(n), sorted হলেও |
   | শুরুতে insert / delete | O(n) | O(1) |
   | Memory | পাশাপাশি | ছড়ানো, দরকারমতো বাড়ে |

   </blockquote>
   </details>

5. **The minimum number of fields with each node of doubly linked list is** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 348 (ET: ANZA)]*  
   (A) 1  
   (B) 2  
   (C) 3  
   (D) 4

   answer: C — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 3।** Doubly linked list-এর প্রতিটি node-এ অন্তত তিনটি জিনিস লাগে: মান, আগের node-এর ঠিকানা আর পরের node-এর ঠিকানা।

   **আগে বেসিকটা বুঝি**

   - **Node:** list-এর একটি টুকরো।
   - **Field:** node-এর ভেতরের একেকটি ঘর।
   - **Doubly linked list:** যে list-এ সামনে-পেছনে দুই দিকেই হাঁটা যায়।

   ট্রেনের একটি বগির কথা ভাবুন। তার সামনে একটি জোড়া, পেছনে একটি জোড়া, আর মাঝে যাত্রী। মোট তিনটি অংশ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: মান রাখতে লাগে `data`, 1টি field।
   - ধাপ ২: সামনে যেতে লাগে `next`, আরও 1টি।
   - ধাপ ৩: পেছনে ফিরতে লাগে `prev`, আরও 1টি। মোট 1 + 1 + 1 = **3**।

   ```c
   struct node {
       struct node *prev;   /* আগের node */
       int data;            /* মান */
       struct node *next;   /* পরের node */
   };
   ```

   প্রথম node-এর আগে কেউ নেই, তাই তার `prev` = `NULL`। শেষ node-এর `next` = `NULL`। মান NULL হলেও field কিন্তু থাকেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 1টি field মানে শুধু মান, কারও সঙ্গে জোড়া নেই। তাতে list হয় না।
   - (B) 2টি field (data, next) থাকে **singly** linked list-এ। সেখানে পেছনে ফেরা যায় না।
   - (D) 4টি field রাখা যায়, যেমন আরও একটি data। কিন্তু প্রশ্নে **minimum** চাওয়া হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Singly: 2 field, pointer 1টি। Doubly: 3 field, pointer 2টি।
   - Singly circular list-এও 2 field, শুধু শেষ node-এর `next` প্রথম node-কে দেখায়।
   - Doubly list-এর সুবিধা: দুই দিকে চলা আর node-এর pointer থাকলে O(1)-এ delete। অসুবিধা: প্রতি node-এ একটি বাড়তি pointer-এর memory।
   - **XOR linked list** নামের কৌশলে `prev` আর `next` এক field-এ মিলিয়ে রাখা হয়।

   </blockquote>
   </details>

6. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node Q from the list?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 20 (ET: BIBM)], [NPU PreliAna 104], [Combined Bank Assistant Programmer 15.02.2024 BTBX 347 (ET: ANZA)]*  
   (A) O(n)  
   (B) O(log2 n)  
   (C) O(logn)  
   (D) O(1)

   answer: D — O(1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) O(1)।** x মাঝখানের node, তাই তার পরে একটি node আছেই। সেই node-এর মান x-এ copy করে পরের node-টি বাদ দিলেই কাজ শেষ, হাঁটার দরকার নেই।

   **আগে বেসিকটা বুঝি**

   Singly linked list-এ একটি node মুছতে হলে সাধারণত তার **আগের** node-এর `next` বদলাতে হয়। কিন্তু আমাদের হাতে আছে শুধু `Q`, যা x-কে দেখায়। এই list-এ পেছনে ফেরা যায় না। আগের node খুঁজতে `head` থেকে হাঁটতে হবে, তাতে সময় O(n)।

   প্রশ্নের তিনটি সূত্র খেয়াল করুন:

   - **intermediate node:** x মাঝখানে, অর্থাৎ শেষ node নয়
   - **best known algorithm:** জানা সবচেয়ে দ্রুত উপায়
   - **worst-case:** সেই উপায়ের সবচেয়ে খারাপ অবস্থা

   **এবার প্রশ্নটা সমাধান করি**

   কৌশল: x-কে না সরিয়ে তার *মান* মুছে ফেলি।

   ![Q 20-কে দেখায়; 30 copy হয়ে Q-এর node-এ আসে, তারপর পরের node বাদ গিয়ে next 40-কে দেখায়](images/data-structure-delete-by-copy-next-0123.svg)
   *শেষ সারি দেখুন: list এখন 10, 30, 40। অর্থাৎ 20 উধাও।*

   ```c
   struct node *temp = Q->next;
   Q->data = temp->data;     /* ধাপ ১: 30 copy */
   Q->next = temp->next;     /* ধাপ ২: 40-কে দেখাও */
   free(temp);               /* ধাপ ৩: বাড়তি node মুছি */
   ```

   List যত লম্বাই হোক, এই কয়টি নির্দিষ্ট কাজই লাগে। তাই **O(1)**।

   এটি GATE 2004-এর প্রশ্ন। কেউ কেউ যুক্তি দেন যে x node-টিকেই খুলে ফেলতে হবে, তাহলে O(n)। কিন্তু "best known algorithm" ও "intermediate" কথা দুটি O(1)-এর দিকেই ইঙ্গিত করে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(n) হলো `head` থেকে আগের node খোঁজার সাধারণ উপায়, সবচেয়ে দ্রুতটি নয়।
   - (B) O(log2 n)-এর জন্য প্রতি ধাপে অর্ধেক বাদ দেওয়া লাগে, linked list-এ তা হয় না।
   - (C) O(logn) একই কথা। B আর C আসলে একই অপশন, এটিও বোঝায় যে দুটির কোনোটিই উত্তর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | কী মুছবেন | Singly | Doubly |
   |---|---|---|
   | Pointer দেওয়া, শেষ node নয় | O(1), copy কৌশলে | O(1) |
   | Pointer দেওয়া, শেষ node | O(n) | O(1) |
   | শুধু মান দেওয়া | O(n) | O(n) |

   - Copy কৌশল শেষ node-এ চলে না, কারণ তার পরে copy করার মতো কেউ নেই।

   </blockquote>
   </details>

7. **In a doubly linked list, the number of pointers affected for an insertion operation will be-** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 20 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 347 (ET: ANZA)]*  
   (A) 5  
   (B) 0  
   (C) 1  
   (D) None of these

   answer: D — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) None of these।** Doubly linked list-এর মাঝখানে node বসাতে 4টি pointer বদলায়, আর 4 অপশনে নেই।

   **আগে বেসিকটা বুঝি**

   **Doubly linked list**-এর প্রতিটি node-এ দুটি pointer থাকে:

   - `prev`: আগের node-কে দেখায়
   - `next`: পরের node-কে দেখায়

   দুজন হাত ধরে দাঁড়িয়ে আছে, A আর B। মাঝখানে N ঢুকবে। N-কে দুই হাত বাড়াতে হবে, আর A ও B-কেও একটি করে হাত ছেড়ে N-কে ধরতে হবে।

   **এবার প্রশ্নটা সমাধান করি**

   ![A ও B-এর মাঝে নতুন node N; 1 ও 2 নম্বর তীর N থেকে বের হয়েছে, 3 নম্বর A থেকে, 4 নম্বর B থেকে](images/data-structure-doubly-insert-four-pointers-0124.svg)
   *চারটি তীর গুনুন। প্রতিটি তীর একটি করে বদলানো pointer।*

   ```c
   N->prev = A;   /* 1 */
   N->next = B;   /* 2 */
   A->next = N;   /* 3: আগে B-কে দেখাত */
   B->prev = N;   /* 4: আগে A-কে দেখাত */
   ```

   - ধাপ ১: নতুন node-এর নিজের 2টি pointer।
   - ধাপ ২: দুই প্রতিবেশীর 1টি করে, মোট 2টি।
   - ধাপ ৩: 2 + 2 = **4**। অপশনে 5, 0, 1 আছে, 4 নেই। তাই None of these।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 5 নয়, কারণ প্রতিবেশী মাত্র দুজন আর নতুন node-এর pointer দুটি। পঞ্চম কোনো pointer নেই।
   - (B) 0 নয়, কারণ কোনো pointer না বদলালে নতুন node list-এ ঢোকেই না।
   - (C) 1 নয়, কারণ একটি বদলালে শুধু এক দিকের পথ তৈরি হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - মাঝখানে insert: singly list-এ 2টি pointer, doubly list-এ 4টি।
   - মাঝখান থেকে delete: singly list-এ 1টি, doubly list-এ 2টি।
   - একদম শুরুতে বা শেষে insert করলে এক পাশে প্রতিবেশী নেই, তাই হিসাব কিছুটা কম। প্রশ্নে জায়গা বলা না থাকলে মাঝখান ধরুন।

   </blockquote>
   </details>

8. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time complexity?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 88 (ET: N/A)]*  
   a. \theta(n)  
   b. \theta(n\log n)  
   c. \theta(1)  
   d. \theta(n^2)

   answer: d — \theta(n^2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) θ(n²)।** List সব সময় সাজানো রাখতে গিয়ে প্রতিটি insert-এ আগের সব node পার হতে হতে পারে। সব মিলিয়ে কাজ n²-এর হারে বাড়ে।

   **আগে বেসিকটা বুঝি**

   খাতা দেখা শেষে নম্বর অনুযায়ী খাতা সাজিয়ে রাখছেন। নতুন একটি খাতা হাতে এলে উপর থেকে একটি একটি দেখে ঠিক জায়গাটি খোঁজেন, তারপর ঢোকান। এই প্রশ্নও তাই।

   - খোঁজার কাজে সময় লাগে, কারণ linked list-এ `head` থেকে একে একে এগোতে হয়।
   - ঢোকানোর কাজ সহজ, মাত্র দুটি pointer বদল।

   তাই মোট সময় মূলত **হাঁটার** সময়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সবচেয়ে খারাপ input হলো 1, 2, 3, 4, 5। প্রতিটি নতুন মান শেষে বসে।
   - ধাপ ২: হাঁটা লাগে 0, 1, 2, 3, 4 টি node। যোগফল 10।
   - ধাপ ৩: সূত্র n(n − 1)/2 দিয়ে মেলাই: 5 × 4 / 2 = 10। ঠিক আছে।
   - ধাপ ৪: n যদি 10 থেকে 100 হয় (10 গুণ), যোগফল 45 থেকে 4950 হয় (110 গুণ)। 10 গুণ data-তে প্রায় 100 গুণ কাজ, এটাই **n²**-এর লক্ষণ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) θ(n) হতে হলে প্রতিটি insert না হেঁটেই করতে হতো। ক্রম না মানলে তবেই তা সম্ভব।
   - (b) θ(n log n) হয় সব মান আগে জমিয়ে শেষে একবার merge sort করলে। এখানে প্রতি insert-এর পরেই সাজানো থাকা চাই।
   - (c) θ(1) মানে n যাই হোক একই সময়, n টি মান ঢোকাতে তা অসম্ভব।

   **পরীক্ষার জন্য মনে রাখুন**

   - Sorted linked list বানানো = linked list-এ insertion sort = worst case θ(n²)।
   - একই পদ্ধতিতে মান বড় থেকে ছোট ক্রমে এলে প্রতিটি শুরুতেই বসে, তখন মোট θ(n)। এটি best case।
   - আগে থেকে থাকা list-কে merge sort দিয়ে সাজাতে θ(n log n)।

   </blockquote>
   </details>

9. **Suppose you want to insert n elements into an empty linked list while maintaining the sorted order. What is the worst-case time?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 945]*  
   (a) O(n)  
   (b) O(n log n)  
   (c) O(1)  
   (d) $O(n^2)$

   answer: d — $O(n^2)$  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) $O(n^2)$।** প্রতিটি মান ঠিক জায়গায় বসাতে বড়জোর পুরো list হাঁটতে হয়, আর এই কাজ হয় n বার।

   **আগে বেসিকটা বুঝি**

   এখানে দুটি কাজ একটির ভেতরে আরেকটি:

   - **বাইরের কাজ:** n টি মান একে একে নেওয়া।
   - **ভেতরের কাজ:** প্রতিটি মানের জন্য `head` থেকে হেঁটে ঠিক জায়গা খোঁজা।

   Linked list-এ index নেই, তাই মাঝখানে লাফ দিয়ে জায়গা খোঁজা যায় না। হাঁটতেই হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   for (i = 0; i < n; i++) {                 /* n বার */
       /* x[i] বসানোর জায়গা খোঁজা */
       p = dummy;        /* head-এর আগের একটি খালি node */
       while (p->next != NULL && p->next->data < x[i])
           p = p->next;                      /* বড়জোর i বার */
       /* এখানে জোড়া দেওয়া: O(1) */
   }
   ```

   - ধাপ ১: `i = 0` হলে হাঁটা 0, `i = 1` হলে বড়জোর 1, `i = 2` হলে 2, এভাবে শেষবার n − 1।
   - ধাপ ২: মোট = 0 + 1 + ... + (n − 1) = n(n − 1)/2।
   - ধাপ ৩: Big-O-তে `/2` আর ছোট অংশ বাদ যায়। থাকে $n^2$। n = 100 হলে 4950 ধাপ, $n^2$-এর প্রায় অর্ধেক।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) O(n) মানে প্রতিটি insert-এ কাজ সব সময় একই, অর্থাৎ না হেঁটে বসানো। Sorted রাখলে worst case-এ তা হয় না।
   - (b) O(n log n)-এর জন্য প্রতি insert-এ O(log n) লাগত। সেটি balanced BST-তে হয়, সাধারণ linked list-এ নয়।
   - (c) O(1) মানে n বাড়লেও সময় একই, তা অসম্ভব।

   **পরীক্ষার জন্য মনে রাখুন**

   - Loop-এর ভেতরে loop আর দুটিই n পর্যন্ত যেতে পারে, এমন হলে সাধারণত $O(n^2)$।
   - একই n টি মান balanced BST-তে বসালে O(n log n)।
   - ক্রমের শর্ত না থাকলে n বার head-এ insert, মোট O(n)।
   - "maintaining sorted order" কথাটি দেখলেই $n^2$ মনে করুন।

   </blockquote>
   </details>

10. **What does following function do for a given Linked List with first node as head?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 88 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 946]*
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
   <blockquote>

   **সঠিক উত্তর: (b) Prints all nodes of linked list in reverse order।** Function আগে পরের node-এ যায়, নিজেরটা print করে ফেরার সময়। তাই শেষ node সবার আগে print হয়।

   **আগে বেসিকটা বুঝি**

   **Recursion** মানে function নিজেই নিজেকে call করা। Code-টি টুকরো টুকরো করে পড়ি:

   - `if (head == NULL) return;` : node শেষ হলে থামো। একে **base case** বলে।
   - `fun1(head->next);` : আগে বাকি list-এর কাজ শেষ করে আসো।
   - `printf("%d",head->data);` : তারপর নিজের মান print করো।

   মূল কথা: ভেতরের call পুরো শেষ না হওয়া পর্যন্ত বাইরের function অপেক্ষা করে। তার `printf` তখনো বাকি।

   **এবার প্রশ্নটা সমাধান করি**

   List ধরি 1 → 2 → 3 → 4। ছবিতে `fun1(1)` মানে যে call-এ `head` আছে 1-এর node-এ।

   ![উপরে fun1(1) থেকে fun1(4) পর্যন্ত call যায়, NULL পেয়ে নিচের সারিতে 4, 3, 2, 1 print করতে করতে ফেরে](images/data-structure-recursion-print-on-return-0127.svg)
   *উপরের সারি যাওয়ার পথ, নিচের সারি ফেরার পথ। Print হয় শুধু ফেরার পথে।*

   - ধাপ ১: `fun1(1)` ডাকে `fun1(2)`-কে, সে `fun1(3)`-কে, সে `fun1(4)`-কে। এখনো কিছু print হয়নি।
   - ধাপ ২: `fun1(4)` ডাকে `fun1(NULL)`-কে, সেটি সঙ্গে সঙ্গে ফিরে আসে।
   - ধাপ ৩: এখন 4 print হয়, তারপর ফিরে 3, তারপর 2, শেষে 1।
   - Output: `4321`। `printf`-এ ফাঁকা জায়গা নেই, তাই অঙ্কগুলো গায়ে গায়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) সোজা ক্রমে print হতো যদি `printf` recursive call-এর **আগে** থাকত।
   - (c) একটি বাদে একটি (alternate) print করতে `head->next->next` লাগত। এখানে এক ঘর করে এগোয়।
   - (d) উল্টো ক্রম ঠিক, কিন্তু কোনো node বাদ যায় না, তাই alternate নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Call-এর আগে print = সোজা ক্রম, call-এর পরে print = উল্টো ক্রম।
   - সময় O(n)। বাড়তি memory-ও O(n), কারণ প্রতিটি অপেক্ষমাণ call **call stack**-এ জায়গা নেয়।
   - Call stack LIFO নিয়মে চলে, উল্টো ক্রম আসে সেখান থেকেই।

   </blockquote>
   </details>

11. **Suppose you want to insert n elements into an empty linked list while maintaining sorted order. What is the worst-case complexity?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 994]*  
   (a) Θ(n)  
   (b) Θ(n log n)  
   (c) Θ(1)  
   (d) Θ(n²)

   answer: d — Θ(n²)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Θ(n²)।** Worst case-এ k-তম মান বসাতে আগের k − 1 টি node-ই পার হতে হয়, আর এসব যোগ করলে n²-এর হারে বাড়ে।

   **আগে বেসিকটা বুঝি**

   কাজটিকে দুই ভাগে দেখুন:

   1টি insert-এর খরচ = জায়গা খোঁজা + জোড়া দেওয়া।

   - **জোড়া দেওয়া:** শুধু দুটি pointer বদল, Θ(1)।
   - **জায়গা খোঁজা:** linked list-এ **sequential access**, মানে শুরু থেকে একে একে দেখা। তাই list যত বড়, খোঁজা তত লম্বা।

   List-টি খালি থেকে শুরু হয়ে বড় হতে থাকে। তাই প্রথম দিকের insert সস্তা, শেষ দিকেরগুলো দামি।

   **এবার প্রশ্নটা সমাধান করি**

   যোগফলটি ছবির মতো ভাবুন, প্রতিটি তারা একটি করে node পার হওয়া (n = 5, মান আসছে ছোট থেকে বড় ক্রমে):

   ```text
   1ম insert :
   2য় insert : *
   3য় insert : * *
   4র্থ insert : * * *
   5ম insert : * * * *
   ```

   - ধাপ ১: তারাগুলো একটি ত্রিভুজ বানিয়েছে। মোট 1 + 2 + 3 + 4 = 10।
   - ধাপ ২: ত্রিভুজটি n × n বর্গের প্রায় অর্ধেক। ঠিক হিসাবে n(n − 1)/2 = 5 × 4 / 2 = 10।
   - ধাপ ৩: "অর্ধেক" একটি ধ্রুবক, Θ-তে তা বাদ যায়। তাই **Θ(n²)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Θ(n) মানে সব insert মিলিয়ে একবার হাঁটার সমান কাজ। এটি কেবল best case-এ হয়, যখন মান বড় থেকে ছোট ক্রমে আসে।
   - (b) Θ(n log n) শেষে একবার sort করলে পাওয়া যায়, প্রতি insert-এ sorted রাখলে নয়।
   - (c) Θ(1) হলো শুধু একটি pointer জোড়া দেওয়ার খরচ, পুরো কাজের নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Θ মানে ঠিক এই হারে, O মানে সর্বোচ্চ এই হারে, Ω মানে কমপক্ষে এই হারে।
   - Sorted array-তে একই কাজও Θ(n²): binary search দ্রুত জায়গা খোঁজে, কিন্তু অন্য element সরাতে হয়।
   - একই প্রশ্ন O বা Θ যেভাবেই আসুক, উত্তর n²।

   </blockquote>
   </details>

12. **Link list can be implement using?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 215 (ET: AUST)]*  
   A) Array  
   B) Pointers  
   C) Both A & B  
   D) None of these

   answer: C — Both A & B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Both A & B।** Linked list-এ শুধু "পরেরটি কোথায়" জানা দরকার। সেটি pointer দিয়েও লেখা যায়, array-র index দিয়েও।

   **আগে বেসিকটা বুঝি**

   - **Linked list**-এর প্রতিটি **node**-এ থাকে মান (data) আর পরের node-এর হদিস (next)।
   - **Pointer** হলো এমন variable, যা memory address ধরে রাখে।
   - **Array** হলো পাশাপাশি নম্বর দেওয়া ঘর। ঘরের নম্বরকে index বলে।

   **এবার প্রশ্নটা সমাধান করি**

   **Pointer দিয়ে:** `malloc` দিয়ে একটি করে node বানিয়ে `next`-এ পরের node-এর address রাখি। এটি সবচেয়ে প্রচলিত উপায়।

   **Array দিয়ে:** নিচের array-টি দেখুন, আর ধরুন `head = 0`:

   | Index | data | next |
   |---|---|---|
   | 0 | 10 | 2 |
   | 1 | 30 | -1 |
   | 2 | 20 | 1 |

   - ধাপ ১: `head` 0, তাই index 0-তে যাই। মান 10, next 2।
   - ধাপ ২: index 2-এ যাই। মান 20, next 1।
   - ধাপ ৩: index 1-এ যাই। মান 30, next `-1`, মানে শেষ।
   - ফল: 10 → 20 → 30। Array-তে ঘরের ক্রম আলাদা, তবু list-এর ক্রম ঠিক আছে।

   দুই উপায়েই list হলো, তাই উত্তর Both A & B।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Array ঠিক, কিন্তু একমাত্র উপায় নয়।
   - (B) Pointers ঠিক, কিন্তু একমাত্র উপায় নয়।
   - (D) দুটিই চলে, তাই "None" ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - Array দিয়ে = static list, সর্বোচ্চ size আগে ঠিক করা। Pointer নেই এমন ভাষাতেও বানানো যায়।
   - Pointer দিয়ে = dynamic list, program চলার সময় বাড়ে-কমে।
   - Array-র list-এ শেষ বোঝাতে `-1`, pointer-এর list-এ `NULL`।
   - Stack ও queue নিয়ে একই প্রশ্ন এলেও উত্তর একই: array আর linked list দুটিই চলে।

   </blockquote>
   </details>

13. **What is the time complexity to count the number of elements in the linked list?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1020]*  
   A) O(1)  
   B) O(n)  
   C) O(\log n)  
   D) O(n \log n)

   answer: B — O(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) O(n)।** Linked list-এর node গুনতে হলে প্রতিটি node-এ একবার করে যেতেই হয়।

   **আগে বেসিকটা বুঝি**

   সাধারণ linked list নিজের size কোথাও লিখে রাখে না। সে শুধু জানে প্রথম node কোথায় (`head`)। কয়টি node আছে জানতে হলে শুরু থেকে শেষ পর্যন্ত গুনতে হবে, অন্ধকারে দড়ির গিঁট ধরে ধরে গোনার মতো।

   **O(n)** মানে n টি node থাকলে কাজ n-এর সমান হারে বাড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   int count = 0;
   struct Node *p = head;
   while (p != NULL) {
       count++;          /* একটি node গুনলাম */
       p = p->next;      /* পরের node */
   }
   ```

   List 5 → 8 → 2 হলে:

   | Loop | `p` যেখানে | `count` |
   |---|---|---|
   | 1 | 5 | 1 |
   | 2 | 8 | 2 |
   | 3 | 2 | 3 |
   | শেষ | NULL | 3 |

   3টি node-এ loop 3 বার, n টি node-এ n বার। তাই **O(n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) O(1) হতো যদি list-এর সঙ্গে আলাদা `size` variable রাখা হতো, আর প্রতি insert-delete-এ সেটি বদলানো হতো। সাধারণ list-এ তা ধরা হয় না।
   - (C) O(log n) হতে হলে প্রতিবার অর্ধেক node না দেখেই বাদ দিতে হয়। না দেখে তো গোনা যায় না।
   - (D) O(n log n) efficient sorting-এর সময়। গুনতে একবার হাঁটাই যথেষ্ট।

   **পরীক্ষার জন্য মনে রাখুন**

   - Loop দিয়ে গুনলে বাড়তি memory O(1), recursion দিয়ে গুনলে O(n), কারণ প্রতিটি call stack-এ জায়গা নেয়।
   - একবার হেঁটে **মাঝের node** বের করা যায়: fast pointer 2 ঘর, slow pointer 1 ঘর করে এগোয়। Fast শেষে পৌঁছালে slow মাঝখানে।
   - Traversal, search, গোনা, শেষ node-এ যাওয়া: singly linked list-এ সবই O(n)।

   </blockquote>
   </details>

## Data Structures & Algorithms (8)

1. **When sorting an array using randomized quicksort (pivot chosen randomly), what are the average-case and worst-case time complexities? [ যখন একটি অ্যারে randomized quicksort ব্যবহার করে sort করা হয় (pivot র‍্যান্ডমভাবে নির্বাচন করা হয়), তখন এর average-case এবং worst-case time complexity কী হবে?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 216]*  
   (a) O(n \\log n), O(n)  
   (b) O(n \\log n), O(n^2)  
   (c) O(n), O(n \\log n)  
   (d) O(n^2), O(n^2)

   answer: b — O(n \\log n), O(n^2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) O(n log n), O(n²)।** Pivot random নিলে গড়ে ভাগগুলো ভালোই হয়। কিন্তু কপাল খুব খারাপ হলে প্রতিবার বাজে pivot উঠতে পারে, তাই worst case আগের মতোই থাকে।

   **আগে বেসিকটা বুঝি**

   **Quicksort** এভাবে সাজায়:

   - একটি মান বেছে নেয়, তার নাম **pivot**।
   - pivot-এর ছোটগুলো বামে, বড়গুলো ডানে সরায়। এই কাজকে **partition** বলে। n টি মানে সময় O(n)।
   - তারপর বাম ও ডান অংশে আবার একই কাজ করে।

   **Randomized** মানে pivot সব সময় প্রথম বা শেষ মান নয়, লটারি করে নেওয়া হয়।

   **এবার প্রশ্নটা সমাধান করি**

   মোট সময় = কয়টি স্তর × প্রতি স্তরের কাজ। প্রতি স্তরে কাজ বড়জোর O(n)। তাই আসল প্রশ্ন: স্তর কয়টি?

   ![বামে 8 ভাগ হয়ে 4-4, 2-2-2-2, 1 হয়; ডানে 8 থেকে 7, 6, 5, 4 করে একটি একটি কমে](images/data-structure-quicksort-good-bad-split-0131.svg)
   *বামে কয়েক স্তরেই শেষ, ডানে প্রতি স্তরে মাত্র একটি মান কমে।*

   - ধাপ ১ (average): ভাগ মোটামুটি মাঝামাঝি হলে size 8, 4, 2, 1 করে কমে, প্রায় log n স্তর। তাই **O(n log n)**।
   - ধাপ ২ (worst): প্রতিবার সবচেয়ে ছোট বা বড় মানটি pivot হলে size 8, 7, 6 করে কমে, প্রায় n স্তর। তাই **O(n²)**।
   - ধাপ ৩: random নেওয়ায় এমন দুর্ভাগ্য খুব বিরল, কিন্তু অসম্ভব নয়। তাই worst case O(n²)-ই লেখা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Worst case কখনো average-এর চেয়ে কম হতে পারে না, তাই O(n) ভুল।
   - (c) শুধু তুলনা করে সাজালে গড়েও O(n)-এ শেষ করা যায় না, অন্তত n log n লাগে।
   - (d) Average O(n²) নয়। এটি worst case-কে দুবার লেখার ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   | Algorithm | Best | Average | Worst | Stable? |
   |---|---|---|---|---|
   | Quick sort | n log n | n log n | n² | না |
   | Merge sort | n log n | n log n | n log n | হ্যাঁ |
   | Heap sort | n log n | n log n | n log n | না |
   | Insertion sort | n | n² | n² | হ্যাঁ |

   - প্রথম বা শেষ মান pivot হলে আগে থেকে **sorted array**-ই worst case। Randomized version-এ কোনো নির্দিষ্ট input সব সময় খারাপ হয় না।
   - **Stable** মানে সমান মানগুলোর আগের ক্রম ঠিক থাকা।

   </blockquote>
   </details>

2. **Which of the following is not a linear data structure? [ নিচের কোনটি linear data structure নয়?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 219]*  
   (a) Queue  
   (b) Stack  
   (c) Tree  
   (d) Linked List

   answer: c — Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Tree।** Tree-তে একটি node-এর নিচে একাধিক node থাকতে পারে, ডালপালা ছড়ায়। তাই এটি এক লাইনের (linear) structure নয়।

   **আগে বেসিকটা বুঝি**

   - **Linear data structure:** মানগুলো এক সারিতে দাঁড়ানো। প্রত্যেকের ঠিক আগে সর্বোচ্চ একজন, ঠিক পরে সর্বোচ্চ একজন।
   - **Tree:** উপরে একটি **root**, তার নিচে একাধিক **child**, তাদের নিচে আবার child। মানগুলো স্তরে স্তরে সাজানো।

   ![Documents root, তার নিচে দুটি child Job ও Photos, তাদের নিচে আরও folder](images/data-structure-folder-tree-0021.svg)
   *Documents-এর "ঠিক পরে" কে? Job আর Photos দুজনই। এক লাইন আর থাকল না।*

   **এবার প্রশ্নটা সমাধান করি**

   একটি পরীক্ষা করুন: "এর ঠিক পরেরটি কে?" উত্তর যদি সব সময় একজন হয়, তাহলে linear।

   | Structure | ঠিক পরেরটি | Linear? |
   |---|---|---|
   | Queue | লাইনের পরের জন | হ্যাঁ |
   | Stack | ঠিক নিচের জন | হ্যাঁ |
   | Linked List | `next` যাকে দেখায় | হ্যাঁ |
   | **Tree** | একাধিক child হতে পারে | **না** |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Queue linear: পেছনে যোগ, সামনে থেকে বের (FIFO)।
   - (b) Stack linear: উপরে যোগ, উপর থেকেই বের (LIFO)।
   - (d) Linked List linear: pointer দিয়ে জোড়া হলেও শিকল একটাই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Non-linear = tree ও graph। Heap, BST, AVL, B-tree, trie সবই tree-র দলে।
   - Linear structure এক দৌড়ে পুরোটা দেখা যায়। Tree-তে inorder, preorder, postorder বা level order নিয়ম লাগে।
   - প্রশ্নে **not** আছে, তাই যেটি দলছুট সেটিই উত্তর।

   </blockquote>
   </details>

3. **BIDS published many Monographs every year. Now write an algorithm to sort them.** *[Bangladesh Institute of Development Studies (BIDS) Programmer 06.07.2024 BTBX 485 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: merge sort দিয়ে সাজানো যায়, title, author বা year-এর মতো একটি key ধরে।** Monograph অনেক হলেও merge sort সব সময় O(n log n) সময়ে শেষ হয়।

   **আগে বেসিকটা বুঝি**

   - **Monograph:** একটি বিষয়ের উপর লেখা গবেষণা-বই। প্রতিটির title, author, year আছে।
   - **Key:** যে তথ্য দেখে সাজাব। যেমন title ধরে A থেকে Z।
   - **Algorithm:** কাজটি করার ধাপে ধাপে নিয়ম।

   প্রশ্নে কোন algorithm লিখতে হবে বলা নেই, তাই যেকোনো সঠিক sorting algorithm চলবে। **Merge sort** ভালো পছন্দ। এর বুদ্ধিটি **divide and conquer**: বড় list-কে বারবার অর্ধেক করো, একটি করে মান হলে থামো, তারপর সাজিয়ে সাজিয়ে জোড়া দাও।

   **এবার প্রশ্নটা সমাধান করি**

   সংখ্যা দিয়ে দেখি (title-এর বেলায়ও একই নিয়ম):

   ![70, 30, 50, 10 ভাগ হয়ে একটি করে, তারপর 30-70 ও 10-50, শেষে 10, 30, 50, 70](images/data-structure-merge-sort-four-items-0133.svg)
   *নীল অংশে শুধু ভাগ, সবুজ অংশে সাজিয়ে জোড়া।*

   ```text
   MERGE-SORT(A, low, high)
       if low < high
           mid = floor((low + high) / 2)
           MERGE-SORT(A, low, mid)          // বাম অর্ধেক
           MERGE-SORT(A, mid + 1, high)     // ডান অর্ধেক
           MERGE(A, low, mid, high)         // জোড়া

   MERGE(A, low, mid, high)
       L = A[low..mid],  R = A[mid+1..high]
       i = 0, j = 0, k = low
       while i < size(L) and j < size(R)
           if L[i].title <= R[j].title
               A[k] = L[i];  i = i + 1
           else
               A[k] = R[j];  j = j + 1
           k = k + 1
       L বা R-এ যা বাকি আছে, A-তে copy করো
   ```

   - ধাপ ১: n টি monograph-এর record array `A`-তে নিই।
   - ধাপ ২: `MERGE-SORT(A, 0, n - 1)` call করি।
   - ধাপ ৩: `A` এখন title অনুযায়ী সাজানো, print করি।

   Merge-এর শেষ ধাপটি দেখুন: {30, 70} আর {10, 50}। দুই দলের প্রথমটি তুলনা করি: 10 ছোট, আগে 10। তারপর 30 বনাম 50, নিই 30। তারপর 70 বনাম 50, নিই 50। শেষে বাকি 70।

   **সময় কেন O(n log n)?** প্রতি স্তরে n টি মান ছুঁই, আর অর্ধেক করতে করতে স্তর হয় প্রায় log n।

   **পরীক্ষার জন্য মনে রাখুন**

   - Merge sort: best, average, worst সবই O(n log n); বাড়তি memory O(n)।
   - এটি **stable**: সমান key-র দুটি বইয়ের আগের ক্রম ঠিক থাকে। `<=` চিহ্নটি তাই জরুরি।
   - Recurrence: T(n) = 2T(n/2) + O(n)।
   - Memory-তে ধরে না এমন বড় data সাজাতেও (external sorting) merge sort ব্যবহার হয়।
   - Quick sort গড়ে O(n log n), কিন্তু worst case O(n²) আর stable নয়।

   </blockquote>
   </details>

4. **a) একটি Stack এ 1, 2, 2, 3, 3, 3 push করা হলো। এরপর পর পর দুইবার pop করা হলো। এর পর আবারো pop করা হলে কোন সংখ্যা বের হবে।** *[Titas Gas Sub-Assistant Engineer 24.05.2024 CMPCT 449 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: 3।** Stack-এ যা শেষে ঢোকে তা আগে বের হয়। শেষ তিনটি মানই 3, তাই তৃতীয়বার pop করলেও 3 আসে।

   **আগে বেসিকটা বুঝি**

   **Stack** হলো একটির উপর একটি রাখা থালার মতো:

   - **push** = সবার উপরে একটি রাখা
   - **pop** = সবার উপরেরটি তুলে নেওয়া

   তাই শেষে রাখা জিনিস আগে বের হয়। এই নিয়মের নাম **LIFO** (Last In, First Out)।

   প্রশ্নে pop মোট কয়বার? প্রথমে "পর পর দুইবার", এরপর "আবারো" একবার। মোট 3 বার, আর চাওয়া হয়েছে তৃতীয়বারের মান।

   **এবার প্রশ্নটা সমাধান করি**

   ডান দিকেরটি stack-এর উপর (top):

   | কাজ | কাজের পরে stack | কী বের হলো |
   |---|---|---|
   | ছয়টি push | 1, 2, 2, 3, 3, 3 | |
   | প্রথম pop | 1, 2, 2, 3, 3 | 3 |
   | দ্বিতীয় pop | 1, 2, 2, 3 | 3 |
   | তৃতীয় pop | 1, 2, 2 | **3** |

   তৃতীয় pop-এ বের হলো **3**। চতুর্থবার pop করলে 2 আসত।

   **পরীক্ষার জন্য মনে রাখুন**

   - দ্রুত উপায়: push-এর তালিকা শেষ দিক থেকে পড়ুন। 3, 3, 3, 2, 2, 1 হলো pop-এর ক্রম।
   - একই মান **queue**-তে রাখলে (FIFO) প্রথম তিনবারে বের হতো 1, 2, 2।
   - খালি stack-এ pop করলে underflow, ভরা stack-এ push করলে overflow।
   - push ও pop দুটিই O(1)।

   </blockquote>
   </details>

5. **b) মনে কর একটি Sorted array রয়েছে। সেখান থেকে একটি সংখ্যা খুঁজে বের করতে হবে যা minimum সময় নিবে তখন তুমি কোন সার্চিং Algorithm ব্যবহার করবে?** *[Titas Gas Sub-Assistant Engineer 24.05.2024 CMPCT 449 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Binary search।** Array সাজানো থাকলে প্রতিবার মাঝখানে দেখে অর্ধেক অংশ বাদ দেওয়া যায়, তাই খুব কম ধাপে মান পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   Dictionary-তে "Mango" খুঁজতে আপনি প্রথম পাতা থেকে শুরু করেন না। মাঝামাঝি খোলেন। সেখানে "P" দেখলে বোঝেন Mango বাম দিকে, ডান দিক পুরো বাদ। **Binary search** ঠিক এই কাজ করে।

   এটি চলতে দুটি শর্ত লাগে:

   - data **sorted** হতে হবে, নইলে কোন অর্ধেক বাদ দেব বোঝা যায় না
   - মাঝের ঘরে সরাসরি যেতে পারতে হবে, যেমন array-তে index দিয়ে

   **এবার প্রশ্নটা সমাধান করি**

   Array: 5, 12, 18, 25, 31, 40, 52 (index 0 থেকে 6)। খুঁজব **40**।

   | ধাপ | low | high | mid | `a[mid]` | সিদ্ধান্ত |
   |---|---|---|---|---|---|
   | 1 | 0 | 6 | 3 | 25 | 40 বড়, বাম দিক বাদ |
   | 2 | 4 | 6 | 5 | 40 | পাওয়া গেছে |

   মাত্র 2 ধাপ। একে একে দেখলে (linear search) 6 ধাপ লাগত।

   ```c
   int binarySearch(int a[], int n, int x) {
       int low = 0, high = n - 1;
       while (low <= high) {
           int mid = low + (high - low) / 2;
           if (a[mid] == x) return mid;
           if (a[mid] < x) low = mid + 1;   /* বাম দিক বাদ */
           else high = mid - 1;             /* ডান দিক বাদ */
       }
       return -1;                           /* নেই */
   }
   ```

   প্রতি ধাপে data অর্ধেক হয়, তাই সময় **O(log n)**। 10 লাখ মানেও বড়জোর 20 ধাপ, কারণ 2²⁰ = 10,48,576।

   **পরীক্ষার জন্য মনে রাখুন**

   | Search | Sorted লাগে? | Best | Worst |
   |---|---|---|---|
   | Linear | না | O(1) | O(n) |
   | Binary | হ্যাঁ | O(1) | O(log n) |

   - Worst case-এ ধাপ = ⌊log₂ n⌋ + 1। n = 7 হলে 3।
   - Recurrence: T(n) = T(n/2) + O(1)।
   - Linked list-এ binary search লাভজনক নয়, কারণ মাঝের node-এ যেতেই হাঁটতে হয়।
   - `low + (high - low) / 2` লিখলে খুব বড় array-তেও integer overflow হয় না।

   </blockquote>
   </details>

6. **How can you multiply two square 16\*16 matrices on a computer processor that can only handle 8\*8 matrix multiplications? Write an algorithm for this problem?** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 BTBX 380 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: প্রতিটি 16×16 matrix-কে চারটি 8×8 block-এ ভাগ করে block matrix multiplication করতে হবে।** তাতে processor-কে 8 বার 8×8 গুণ করতে হয়, আর ফলগুলো যোগ করলেই পুরো উত্তর মেলে।

   **আগে বেসিকটা বুঝি**

   - **Matrix:** row ও column-এ সাজানো সংখ্যা। 16×16 মানে 16 row, 16 column।
   - **Block:** বড় matrix থেকে কাটা ছোট চারকোনা টুকরো।

   16×16-কে মাঝখান দিয়ে আড়াআড়ি আর লম্বালম্বি কাটলে চারটি 8×8 টুকরো হয়। A11 উপরে-বামে, A12 উপরে-ডানে, A21 নিচে-বামে, A22 নিচে-ডানে।

   ছোট 2×2 matrix গুণের নিয়ম মনে করুন: A-র row, B-র column-এর সঙ্গে মিলিয়ে গুণ, তারপর যোগ। Block-এর বেলায়ও **একই নিয়ম**, শুধু প্রতিটি সংখ্যার জায়গায় একটি 8×8 matrix।

   **এবার প্রশ্নটা সমাধান করি**

   ![A-র প্রথম block row (A11, A12) আর B-র প্রথম block column (B11, B21) মিলে C11 তৈরি করে](images/data-structure-block-matrix-16-to-8-0136.svg)
   *হলুদ চারটি block মিলিয়ে সবুজ C11 তৈরি হয়।*

   - ধাপ ১: A ও B-কে চারটি করে 8×8 block-এ ভাগ করি।
   - ধাপ ২: চারটি ফল block বের করি:
     - C11 = A11 × B11 + A12 × B21
     - C12 = A11 × B12 + A12 × B22
     - C21 = A21 × B11 + A22 × B21
     - C22 = A21 × B12 + A22 × B22
   - ধাপ ৩: গুনে দেখি: প্রতি লাইনে 2টি গুণ, 4 লাইনে **8টি** 8×8 গুণ। যোগ 4টি।
   - ধাপ ৪: চারটি C block জায়গামতো বসালে 16×16 ফল পাওয়া যায়।

   ```text
   BLOCK-MULTIPLY(A, B)
       A ও B-কে 8x8 block-এ ভাগ করো
       for i = 1 to 2
           for j = 1 to 2
               C[i][j] = 8x8 zero matrix
               for k = 1 to 2
                   P = MULTIPLY8x8(A[i][k], B[k][j])   // processor করে
                   C[i][j] = C[i][j] + P               // ঘরে ঘরে যোগ
       চারটি block জুড়ে C ফেরত দাও
   ```

   **মিলিয়ে দেখি:** সরাসরি 16×16 গুণে সংখ্যার গুণ লাগে 16 × 16 × 16 = 4096। আমাদের নিয়মে 8 × (8 × 8 × 8) = 8 × 512 = 4096। সমান, অর্থাৎ কিছু বাদ পড়েনি।

   **পরীক্ষার জন্য মনে রাখুন**

   - n×n matrix-এর সাধারণ গুণে n³টি গুণ, সময় O(n³)।
   - Block ভাগে: T(n) = 8T(n/2) + O(n²) = O(n³)। এতে সময় কমে না, কিন্তু ছোট hardware-এ কাজ চলে।
   - **Strassen's algorithm** 8টির বদলে **7টি** গুণে করে: T(n) = 7T(n/2) + O(n²), প্রায় O(n^2.81)।
   - গুণ করা যায় তখনই, যখন প্রথমটির column সংখ্যা = দ্বিতীয়টির row সংখ্যা।

   </blockquote>
   </details>

7. **How can a binary tree be represented using an array, and how are the positions of the left and right children determined based on the index of the parent node?** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 BTBX 381 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: node-গুলো উপর থেকে নিচে, বাম থেকে ডানে array-তে রাখি। Index 1 থেকে শুরু হলে i-এর left child 2i-তে, right child 2i + 1-এ, আর parent ⌊i/2⌋-তে থাকে।** Index 0 থেকে শুরু হলে left child 2i + 1, right child 2i + 2, parent ⌊(i − 1)/2⌋।

   **আগে বেসিকটা বুঝি**

   - **Binary tree:** যে tree-তে একটি node-এর সর্বোচ্চ 2টি child, left ও right।
   - **Parent:** ঠিক উপরের node।
   - **Level order:** আগে root, তারপর তার নিচের স্তর বাম থেকে ডানে, তারপর আরও নিচের স্তর। বই পড়ার মতো।
   - **⌊ ⌋** (floor) মানে দশমিক অংশ ফেলে দেওয়া। যেমন ⌊5/2⌋ = 2।

   সাধারণত node-গুলো pointer দিয়ে জোড়া হয়। কিন্তু level order-এ array-তে রাখলে pointer লাগে না, index দেখেই আত্মীয় চেনা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   ![A থেকে F ছয়টি node-এর tree আর নিচে একই node-গুলো array-তে index 1 থেকে 6; B index 2-তে, তার child D ও E index 4 ও 5-এ](images/data-structure-tree-to-array-one-based-0137.svg)
   *হলুদ B (index 2) আর তার সবুজ দুই child D, E (index 4, 5) দেখুন।*

   - ধাপ ১: A index 1-এ। তার child B ও C আছে 2 ও 3-এ। অর্থাৎ 2 × 1 আর 2 × 1 + 1।
   - ধাপ ২: B index 2-এ। তার child D ও E আছে 4 ও 5-এ। অর্থাৎ 2 × 2 আর 2 × 2 + 1।
   - ধাপ ৩: উল্টো পথে E (5)-এর parent = ⌊5/2⌋ = 2, অর্থাৎ B। ঠিক আছে।
   - ধাপ ৪: সাধারণ নিয়ম:

   | কী চাই | Index 1 থেকে শুরু | Index 0 থেকে শুরু |
   |---|---|---|
   | Left child | 2i | 2i + 1 |
   | Right child | 2i + 1 | 2i + 2 |
   | Parent | ⌊i/2⌋ | ⌊(i − 1)/2⌋ |

   **কেন 2 গুণ?** প্রতিটি node-এর জন্য নিচের স্তরে 2টি করে জায়গা রাখা থাকে, তাই এক স্তর নামলে index প্রায় দ্বিগুণ হয়।

   কোনো child না থাকলে তার ঘরটি খালি রাখতে হয়, নইলে পরের সবার হিসাব গুলিয়ে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Complete binary tree**-তে (শেষ স্তর ছাড়া সব ভরা, শেষ স্তর বাম থেকে ভরা) কোনো ঘর নষ্ট হয় না। তাই **heap** array-তেই রাখা হয়।
   - **Skewed tree**-তে (শুধু এক দিকে নামা) প্রচুর ঘর খালি থাকে। ডান দিকে নামা n টি node-এ 2^n − 1 পর্যন্ত ঘর লাগে।
   - Height h (edge গুনে) হলে সর্বোচ্চ 2^(h+1) − 1 টি ঘর লাগে।
   - প্রশ্নে index 0 না 1 থেকে শুরু, আগে সেটি দেখুন।

   </blockquote>
   </details>

8. **Which data structure follows FIFO (First In First Out) principle? [ কোন ডেটা স্ট্রাকচার FIFO (First In First Out) নীতি মেনে চলে? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 349 (ET: ANZA)]*  
   (A) Stack  
   (B) Queue  
   (C) Tree  
   (D) Graph

   answer: B — Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Queue।** Queue-তে যে আগে ঢোকে সে আগে বের হয়, অর্থাৎ FIFO।

   **আগে বেসিকটা বুঝি**

   **FIFO** = First In, First Out। ব্যাংকের কাউন্টারের লাইনের কথা ভাবুন: যে আগে দাঁড়িয়েছে সে আগে সেবা পায়, নতুন লোক দাঁড়ায় পেছনে।

   Queue-তে এর নামগুলো হলো:

   - **front:** লাইনের সামনে, এখান থেকে বের হয়
   - **rear:** লাইনের পেছনে, এখানে ঢোকে
   - **enqueue:** ঢোকানো, **dequeue:** বের করা

   ![A, B, C, D-এর queue; বামে front দিয়ে dequeue, ডানে rear দিয়ে enqueue](images/data-structure-queue-front-rear-0005.svg)
   *ঢোকা আর বের হওয়া দুই আলাদা মাথায়।*

   **এবার প্রশ্নটা সমাধান করি**

   A, B, C পরপর ঢুকিয়ে এক এক করে বের করি:

   | Structure | বের হওয়ার ক্রম | নিয়ম |
   |---|---|---|
   | Stack | C, B, A | LIFO |
   | **Queue** | A, B, C | **FIFO** |

   যে ক্রমে ঢুকেছে সেই ক্রমেই বের হলো queue-তে। তাই উত্তর Queue।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Stack-এ ঢোকা ও বের হওয়া একই মুখে (top), তাই শেষেরটি আগে বের হয়। এটি LIFO।
   - (C) Tree parent-child সম্পর্ক দেখায়। ঢোকা-বের হওয়ার এমন কোনো ক্রম এর নেই।
   - (D) Graph কে কার সঙ্গে জোড়া তা দেখায়, এরও FIFO নিয়ম নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Queue-র ব্যবহার: FCFS CPU scheduling, printer-এর কাজের তালিকা, keyboard buffer, BFS।
   - Stack-এর ব্যবহার: recursion, undo, DFS।
   - **Priority queue** FIFO মানে না, বেশি priority-র মান আগে বের হয়।
   - **Deque**-এ দুই মাথাতেই ঢোকানো ও বের করা যায়।

   </blockquote>
   </details>

## Graphs & Graph Theory (8)

1. **A tree has exactly three vertices of degree 3, and every other vertex is a leaf (degree 1). The total number of vertices is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 771]*  
   (a) 8  
   (b) 6  
   (c) 7  
   (d) 9

   answer: a — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 8।** Degree 3-এর তিনটি vertex-এর সঙ্গে ঠিক 5টি leaf লাগে, তাই মোট 3 + 5 = 8।

   **আগে বেসিকটা বুঝি**

   - **Vertex:** একটি বিন্দু। **Edge:** দুটি বিন্দুর মাঝের দাগ।
   - **Degree:** একটি vertex থেকে কয়টি edge বেরিয়েছে।
   - **Leaf:** যার degree 1, অর্থাৎ মাত্র একটি দাগে ঝুলে আছে।
   - **Tree:** সব vertex জোড়া, কিন্তু কোথাও ঘুরে একই জায়গায় ফেরা যায় না (cycle নেই)।

   দুটি নিয়ম লাগবে:

   - Tree-তে n টি vertex থাকলে edge ঠিক **n − 1**। প্রথমটির পরে প্রতিটি নতুন vertex জুড়তে একটি করে edge লাগে।
   - সব degree-র যোগফল = **2 × edge**। কারণ প্রতিটি edge-এর দুই মাথা, তাই দুবার গোনা হয়। এর নাম handshaking lemma।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: leaf ধরি x টি। মোট vertex = 3 + x।
   - ধাপ ২: degree-র যোগফল = 3 × 3 + x × 1 = 9 + x।
   - ধাপ ৩: edge = (3 + x) − 1 = 2 + x।
   - ধাপ ৪: নিয়ম অনুযায়ী 9 + x = 2(2 + x) = 4 + 2x। তাই x = 5।
   - ধাপ ৫: মোট = 3 + 5 = **8**।

   ![তিনটি হলুদ vertex degree 3, পাঁচটি সবুজ leaf, মোট 8টি vertex](images/data-structure-tree-three-degree-three-0139.svg)
   *এঁকে মিলিয়ে নিন: প্রতিটি হলুদ বিন্দু থেকে ঠিক 3টি দাগ বেরিয়েছে।*

   যাচাই: যোগফল 9 + 5 = 14, edge 7টি, আর 2 × 7 = 14। মিলেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 6 হলে leaf 3টি, যোগফল 12, edge লাগে 6টি। কিন্তু 6 vertex-এর tree-তে edge 5টি।
   - (c) 7 হলে leaf 4টি, যোগফল 13। এটি বিজোড়, অথচ যোগফল সব সময় জোড় হয়।
   - (d) 9 হলে leaf 6টি, যোগফল 15। এটিও বিজোড়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Shortcut: leaf = 2 + প্রতিটি বড় vertex-এর (degree − 2)-এর যোগফল। এখানে 2 + 1 + 1 + 1 = 5।
   - 2 বা তার বেশি vertex-এর tree-তে অন্তত 2টি leaf থাকে।
   - যেকোনো graph-এ বিজোড় degree-র vertex-এর সংখ্যা জোড়।
   - k টি tree-র forest-এ edge = n − k।

   </blockquote>
   </details>

2. **What is the maximum number of edges in a simple undirected graph with n vertices?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 777]*  
   (a) (n²)  
   (b) (n (n − 1) / 2)  
   (c) (n (n + 1) / 2)  
   (d) (2n)

   answer: b — (n (n − 1) / 2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) n(n − 1)/2।** প্রতি জোড়া vertex-এর মাঝে সর্বোচ্চ একটি edge দেওয়া যায়, আর n টি vertex থেকে এত জোড়াই হয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের শব্দগুলো আলাদা করে দেখি:

   - **Vertex:** বিন্দু। **Edge:** দুই বিন্দুর সংযোগ।
   - **Simple:** একই জোড়ার মাঝে দুটি edge নেই, আর কোনো vertex নিজের সঙ্গে জোড়া নয় (self-loop নেই)।
   - **Undirected:** edge-এর দিক নেই। A-B আর B-A একই edge।

   এটি আসলে হ্যান্ডশেকের হিসাব: একটি ঘরে n জন, প্রত্যেকে প্রত্যেকের সঙ্গে একবার হাত মেলালে মোট কয়টি হ্যান্ডশেক?

   **এবার প্রশ্নটা সমাধান করি**

   4 জন দিয়ে শুরু করি: A, B, C, D।

   - ধাপ ১: প্রত্যেকে বাকি 3 জনের সঙ্গে হাত মেলায়। 4 × 3 = 12।
   - ধাপ ২: কিন্তু A-B আর B-A একই হ্যান্ডশেক, দুবার গোনা হয়েছে। তাই 12 / 2 = 6।
   - ধাপ ৩: নাম ধরে মেলাই: AB, AC, AD, BC, BD, CD। ঠিক 6টি।
   - ধাপ ৪: n জনের জন্য একই কথা: n(n − 1)/2।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) n² নিজের সঙ্গে জোড়াও ধরে, আবার প্রতিটি জোড়া দুবার গোনে। 4 হলে 16 আসে।
   - (c) n(n + 1)/2 নিজের সঙ্গে জোড়া (self-loop) ধরলে আসে। 4 হলে 10, যা 6-এর চেয়ে 4টি বেশি।
   - (d) 2n ছোট graph-এও মেলে না। 4 হলে 8, আবার 6 হলে 12, অথচ আসল সংখ্যা 15।

   **পরীক্ষার জন্য মনে রাখুন**

   | n vertex-এর graph | সর্বোচ্চ edge |
   |---|---|
   | Simple undirected | n(n − 1)/2 |
   | Simple directed | n(n − 1) |
   | Directed, self-loop সহ | n² |
   | Simple planar (n ≥ 3) | 3n − 6 |

   - সর্বোচ্চ edge-ওয়ালা simple graph-এর নাম **complete graph**, লেখা হয় $K_n$।
   - সব vertex জোড়া রাখতে **কমপক্ষে** n − 1 টি edge লাগে।

   </blockquote>
   </details>

3. **The number of edges in a complete bipartite graph, $K_{mn}$ is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 853]*  
   (a) mn  
   (b) m + n  
   (c) $m^2 + n^2$  
   (d) m! n!

   answer: a — mn  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) mn।** এক দলের প্রতিটি vertex অন্য দলের সব vertex-এর সঙ্গে জোড়া, তাই edge হয় m × n টি।

   **আগে বেসিকটা বুঝি**

   - **Bipartite graph:** vertex-গুলো দুই দলে ভাগ করা। Edge যায় শুধু এক দল থেকে অন্য দলে, একই দলের ভেতরে কোনো edge নেই। যেমন এক দলে চাকরিপ্রার্থী, অন্য দলে পদ।
   - **Complete** bipartite: এক দলের **প্রত্যেকে** অন্য দলের **প্রত্যেকের** সঙ্গে জোড়া।
   - **$K_{m,n}$:** প্রথম দলে m টি, দ্বিতীয় দলে n টি vertex।

   **এবার প্রশ্নটা সমাধান করি**

   ![বামে a1, a2, ডানে b1, b2, b3; a1 থেকে তিনটি নীল ও a2 থেকে তিনটি লাল edge](images/data-structure-complete-bipartite-k23-0141.svg)
   *a1-এর নীল দাগ 3টি, a2-এর লাল দাগও 3টি।*

   - ধাপ ১: m = 2, n = 3 ধরি। বাম দলের a1 ডান দলের 3 জনের সঙ্গে জোড়া: 3টি edge।
   - ধাপ ২: a2-ও তাই: আরও 3টি।
   - ধাপ ৩: মোট 2 × 3 = 6।
   - ধাপ ৪: বামে m টি vertex, প্রতিটি থেকে n টি edge। মোট **m × n**।

   এখানে 2 দিয়ে ভাগ করতে হয় না, কারণ শুধু বাম দল থেকে গুনছি। প্রতিটি edge একবারই গোনা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) m + n হলো **vertex**-এর সংখ্যা। উপরের ছবিতে 2 + 3 = 5টি বিন্দু। এখানেই ভুল বেশি হয়।
   - (c) m² + n² আসে দলের ভেতরে জোড়া গুনতে গেলে, অথচ bipartite graph-এ সেটি থাকেই না।
   - (d) m! n! হলো সাজানোর (permutation) উপায় গোনা, edge নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - $K_{m,n}$: vertex m + n, edge mn।
   - $K_{1,n}$-কে **star graph** বলে।
   - $K_{3,3}$ আর $K_5$ হলো দুটি মূল non-planar graph, এগুলো edge না কেটে আঁকা যায় না।
   - Graph bipartite হয় তখনই, যখন তাতে বিজোড় দৈর্ঘ্যের cycle নেই।
   - n টি vertex-এর bipartite graph-এ সর্বোচ্চ edge ⌊n²/4⌋, দুই দল সমান বা প্রায় সমান হলে।

   </blockquote>
   </details>

4. **The characteristic polynomial of adjacency matrix is used to study:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 854]*  
   (a) chromatic number directly  
   (b) Graph spectra  
   (c) connectivity only  
   (d) planarity

   answer: b — Graph spectra  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Graph spectra।** এই polynomial থেকে কিছু বিশেষ সংখ্যা (eigenvalue) পাওয়া যায়, আর সেই সংখ্যাগুলোর তালিকাকেই graph-এর spectrum বলে। Spectra হলো spectrum-এর বহুবচন।

   **আগে বেসিকটা বুঝি**

   ধাপে ধাপে শব্দগুলো চিনি:

   - **Adjacency matrix:** graph-কে 0 আর 1 দিয়ে লেখা table। Vertex i ও j জোড়া থাকলে ঘরে 1, নইলে 0।
   - **Characteristic polynomial:** ওই matrix A থেকে বানানো একটি রাশি, det(xI − A)। এখানে I হলো identity matrix, det মানে determinant।
   - **Eigenvalue:** x-এর যে মান বসালে রাশিটি 0 হয়।
   - **Spectrum:** সব eigenvalue-র তালিকা।

   **এবার প্রশ্নটা সমাধান করি**

   সবচেয়ে ছোট উদাহরণ নিই: দুটি vertex, মাঝে একটি edge।

   $$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$

   - ধাপ ১: xI − A-র কোণাকুণি ঘরে x, বাকি দুই ঘরে −1।
   - ধাপ ২: 2×2 determinant = x × x − (−1)(−1) = x² − 1। এটিই characteristic polynomial।
   - ধাপ ৩: x² − 1 = 0 হলে x = 1 বা −1। এ দুটি eigenvalue।
   - ধাপ ৪: তাই graph-টির spectrum = {1, −1}।

   অর্থাৎ characteristic polynomial-এর সমাধান করলে সরাসরি spectrum পাওয়া যায়। এই নিয়ে পড়াশোনার নাম **spectral graph theory**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Chromatic number (কম রঙে vertex রং করা) সরাসরি এখান থেকে আসে না। তার জন্য আছে আলাদা **chromatic polynomial**। নাম কাছাকাছি, তাই ফাঁদ।
   - (c) "connectivity only"-র "only" কথাটিই ভুল। Spectrum থেকে আরও অনেক কিছু জানা যায়।
   - (d) Planarity (edge না কেটে আঁকা যায় কি না) দেখা হয় Kuratowski-র theorem আর Euler-এর সূত্র দিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Simple undirected graph-এর adjacency matrix symmetric, তাই সব eigenvalue real সংখ্যা।
   - Self-loop না থাকলে eigenvalue-দের যোগফল 0। উপরে 1 + (−1) = 0।
   - একই spectrum-এর দুটি graph-কে **cospectral** বলে। তারা এক রকম (isomorphic) নাও হতে পারে।
   - Vertex-এর নম্বর বদলালেও spectrum বদলায় না।

   </blockquote>
   </details>

5. **A simple connected planar graph with V >= 3 vertices, E edges and F faces satisfies:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 854]*  
   (a) E \<= 3V - 6  
   (b) E >= 3V  
   (c) V + E = F  
   (d) F \<= V − 2

   answer: a — E \<= 3V - 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) E ≤ 3V − 6।** কাগজে edge না কেটে আঁকতে হলে খুব বেশি edge রাখা যায় না, আর এটিই তার সর্বোচ্চ সীমা।

   **আগে বেসিকটা বুঝি**

   - **Planar graph:** যে graph কাগজে এমনভাবে আঁকা যায় যে কোনো দুটি edge একে অপরকে কাটে না।
   - **V** = vertex (বিন্দু), **E** = edge (দাগ)।
   - **F** = face, অর্থাৎ দাগে ঘেরা একেকটি এলাকা। বাইরের খোলা জায়গাটিও একটি face।

   ![চারটি vertex a, b, c, d; ভেতরে তিনটি এলাকা F1, F2, F3, বাইরে F4](images/data-structure-planar-k4-faces-0143.svg)
   *বাইরের F4 গুনতে ভুলবেন না।*

   **Euler's formula** বলে: connected planar graph-এ V − E + F = 2। ছবিতে 4 − 6 + 4 = 2, মিলেছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: simple graph-এ একটি এলাকা ঘিরতে অন্তত 3টি edge লাগে (ত্রিভুজ)।
   - ধাপ ২: একটি edge-এর দুই পাশে বড়জোর 2টি এলাকা। তাই 3F ≤ 2E।
   - ধাপ ৩: Euler থেকে F = 2 − V + E। বসাই: 3(2 − V + E) ≤ 2E।
   - ধাপ ৪: খুলে পাই 6 − 3V + 3E ≤ 2E, অর্থাৎ **E ≤ 3V − 6**।

   ছবিতে মেলাই: 3 × 4 − 6 = 6, আর E = 6। ঠিক সীমায় আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) E ≥ 3V উল্টো কথা। Planar graph-এ edge কম থাকে, বেশি নয়। ছবিতে 6, অথচ 3V = 12।
   - (c) V + E = F নয়। ছবিতে 4 + 6 = 10, কিন্তু F = 4। ঠিক সূত্র V − E + F = 2।
   - (d) F ≤ V − 2 হলে ছবিতে F বড়জোর 2 হতো, কিন্তু আছে 4। ঠিক সীমা F ≤ 2V − 4।

   **পরীক্ষার জন্য মনে রাখুন**

   - $K_5$: V = 5, E = 10, কিন্তু সীমা 3 × 5 − 6 = 9। তাই $K_5$ planar নয়।
   - ত্রিভুজ না থাকলে সীমা আরও কম: E ≤ 2V − 4। $K_{3,3}$-তে E = 9, সীমা 8, তাই এটিও planar নয়।
   - **Kuratowski:** graph planar হয় তখনই, যখন তার ভেতরে $K_5$ বা $K_{3,3}$-এর subdivision নেই।
   - প্রতিটি planar graph 4 রঙে রং করা যায় (Four colour theorem)।

   </blockquote>
   </details>

6. **A complete graph of n vertices has edges.** *[49th Special BCS (Computer Science) NPU PreliAna 842]*  
   (a) n  
   (b) n(n + 1)/2  
   (c) n(n−1)/2  
   (d) n²

   answer: c — n(n−1)/2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) n(n−1)/2।** Complete graph-এ প্রতিটি vertex বাকি সবার সঙ্গে একবার করে জোড়া, তাই edge-এর সংখ্যা মোট জোড়ার সংখ্যার সমান।

   **আগে বেসিকটা বুঝি**

   **Complete graph** ($K_n$) মানে n টি vertex, আর যেকোনো দুটির মাঝে ঠিক একটি edge। একটি whatsapp group-এ সবার কাছে সবার নম্বর থাকার মতো, কেউ বাদ নেই।

   **Degree** মানে একটি vertex থেকে বের হওয়া edge-এর সংখ্যা। Complete graph-এ প্রতিটি vertex বাকি n − 1 জনের সঙ্গে জোড়া, তাই সবার degree n − 1।

   **এবার প্রশ্নটা সমাধান করি**

   এক এক করে vertex বসিয়ে গুনি, যেন নতুন জন এসে আগের সবার সঙ্গে জোড়া লাগছে:

   | নতুন vertex | নতুন edge | মোট edge |
   |---|---|---|
   | 1ম | 0 | 0 |
   | 2য় | 1 | 1 |
   | 3য় | 2 | 3 |
   | 4র্থ | 3 | 6 |
   | 5ম | 4 | 10 |

   - ধাপ ১: মোট = 0 + 1 + 2 + ... + (n − 1)।
   - ধাপ ২: এই যোগফল n(n − 1)/2।
   - ধাপ ৩: n = 5 বসাই: 5 × 4 / 2 = 10। Table-এর সঙ্গে মিলেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) n হলো vertex-এর সংখ্যা। গোল করে জোড়া (cycle) graph-এ edge n টি হয়, complete-এ নয়।
   - (b) n(n + 1)/2 দিলে n = 5-এ 15 আসে। এতে প্রতিটি vertex-এর নিজের সঙ্গে জোড়াও ধরা হয়।
   - (d) n² দিলে 25 আসে। এতে নিজের সঙ্গে জোড়া আছে, আবার প্রতি জোড়া দুবার গোনা।

   **পরীক্ষার জন্য মনে রাখুন**

   - $K_{10}$-এ edge = 10 × 9 / 2 = 45।
   - Directed হলে (দুই দিকে দুটি আলাদা edge) n(n − 1)।
   - $K_n$ রং করতে n টি রং লাগে, কারণ সবাই সবার প্রতিবেশী।
   - $K_n$ planar শুধু n ≤ 4 হলে।
   - $K_n$-এর spanning tree-র সংখ্যা n^(n−2) (Cayley's formula)। যেমন $K_4$-এ 4² = 16।

   </blockquote>
   </details>

7. **For a connected acyclic graph with v vertices and e edges we have:** *[49th Special BCS (Computer Science) NPU PreliAna 846]*  
   (a) v = e  
   (b) v = e + 1  
   (c) v = e + 2  
   (d) v + 1 = e

   answer: b — v = e + 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) v = e + 1।** Connected ও acyclic graph মানেই tree, আর tree-তে vertex সব সময় edge-এর চেয়ে একটি বেশি।

   **আগে বেসিকটা বুঝি**

   - **Connected:** যেকোনো vertex থেকে অন্য যেকোনোটিতে যাওয়ার পথ আছে, কেউ বিচ্ছিন্ন নয়।
   - **Acyclic:** কোনো cycle নেই, অর্থাৎ ঘুরে একই জায়গায় ফেরার গোল পথ নেই।
   - দুটি গুণ একসঙ্গে থাকলে graph-টিকে **tree** বলে।

   প্রশ্নে "tree" শব্দটি বলা নেই, সেটি চিনে নেওয়াই আসল কাজ।

   **এবার প্রশ্নটা সমাধান করি**

   একটি tree শূন্য থেকে বানাই:

   | কাজ | v | e |
   |---|---|---|
   | প্রথম vertex a | 1 | 0 |
   | b জুড়লাম | 2 | 1 |
   | c জুড়লাম | 3 | 2 |
   | d জুড়লাম | 4 | 3 |

   - ধাপ ১: প্রথম vertex-এর জন্য edge লাগে না।
   - ধাপ ২: এরপর প্রতিটি নতুন vertex-এর জন্য ঠিক একটি edge। শূন্যটি দিলে সে বিচ্ছিন্ন থাকে, দুটি দিলে cycle তৈরি হয়।
   - ধাপ ৩: তাই v সব সময় e-র চেয়ে 1 এগিয়ে: **v = e + 1**। একই কথা e = v − 1।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) v = e হলে connected graph-এ ঠিক একটি cycle থাকে। যেমন ত্রিভুজে 3 vertex, 3 edge।
   - (c) v = e + 2 হলে edge একটি কম, graph দুই টুকরো হয়ে যায়।
   - (d) v + 1 = e হলে edge vertex-এর চেয়েও বেশি, তাই cycle থাকবেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Tree-তে যেকোনো দুই vertex-এর মাঝে পথ ঠিক একটি।
   - Tree-তে একটি edge যোগ করলে একটি cycle হয়, একটি বাদ দিলে দুই টুকরো হয়।
   - k টি tree মিলিয়ে **forest**, তাতে e = v − k।
   - v টি vertex-এর connected graph-এর spanning tree-তেও edge v − 1 টি।

   </blockquote>
   </details>

8. **The chromatic index of a bipartite graph with at least one edge is:** *[49th Special BCS (Computer Science) NPU PreliAna 830]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: b — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 2।** তবে প্রশ্নের শব্দে একটি সমস্যা আছে: 2 আসলে bipartite graph-এর **chromatic number** (vertex রং করা)। Chromatic **index** (edge রং করা) সব bipartite graph-এ 2 হয় না।

   **আগে বেসিকটা বুঝি**

   **Bipartite graph**-এ vertex-গুলো দুই দলে ভাগ করা, আর edge যায় শুধু এক দল থেকে অন্য দলে।

   রং করার হিসাব দুই রকম, নাম দুটিও কাছাকাছি:

   - **Chromatic number:** **vertex** রং করতে কমপক্ষে কয়টি রং লাগে। শর্ত, জোড়া লাগা দুই vertex-এর রং আলাদা।
   - **Chromatic index:** **edge** রং করতে কমপক্ষে কয়টি রং লাগে। শর্ত, একই vertex-এ মেলা edge-গুলোর রং আলাদা।

   ![একই graph: বামে vertex রং করতে 2 রং, ডানে edge রং করতে 3 রং](images/data-structure-vertex-vs-edge-colouring-star-0146.svg)
   *একই bipartite graph, কিন্তু দুই হিসাবে দুই উত্তর।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১ (vertex): এক দলকে লাল, অন্য দলকে নীল দিই। একই দলের ভেতরে edge নেই, তাই 2 রংই যথেষ্ট। অন্তত একটি edge আছে বলে 1 রঙে হয় না। তাই chromatic number সব সময় **2**।
   - ধাপ ২ (edge): ছবির মাঝের vertex-এ 3টি edge মিলেছে, তাদের 3টি আলাদা রং চাই। **König-এর theorem** বলে, bipartite graph-এর chromatic index = সবচেয়ে বড় degree (Δ)। এটি graph ভেদে বদলায়।
   - ধাপ ৩: "with at least one edge" কথাটি chromatic number-এর পরিচিত নিয়মেই থাকে, আর অপশনে Δ নেই। তাই প্রশ্নকর্তা সম্ভবত number বোঝাতে গিয়ে index লিখেছেন, আর উত্তর ধরা হয়েছে 2।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1 রং চলে শুধু edge না থাকলে।
   - (c) 3 রং vertex-এর জন্য লাগে না। বিজোড় cycle (যেমন ত্রিভুজ) থাকলে লাগত, bipartite graph-এ তা নেই।
   - (d) 4-ও vertex-এর জন্য লাগে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Graph | Chromatic number | Chromatic index |
   |---|---|---|
   | Bipartite, অন্তত 1 edge | 2 | Δ |
   | জোড় cycle | 2 | 2 |
   | বিজোড় cycle | 3 | 3 |
   | $K_n$ (n ≥ 2) | n | n জোড় হলে n − 1, n বিজোড় হলে n (n ≥ 3) |

   - **Vizing-এর theorem:** simple graph-এর chromatic index হয় Δ অথবা Δ + 1।
   - অপশনে Δ বা "maximum degree" থাকলে chromatic index-এর জন্য সেটিই বাছুন।

   </blockquote>
   </details>

## Priority Queue & Heap (7)

1. **Which data structure is most suitable for implementing a priority queue efficiently?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 777]*  
   (a) Heap  
   (b) Stack  
   (c) Ordinary array only  
   (d) Linked list only

   answer: a — Heap  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Heap।** Heap-এ সবচেয়ে জরুরি মানটি সব সময় একদম উপরে থাকে, আর নতুন মান ঢোকানো বা উপরেরটি তোলা দুটিই দ্রুত হয়।

   **আগে বেসিকটা বুঝি**

   **Priority queue**-তে যে আগে এসেছে সে নয়, যার **priority** (গুরুত্ব) বেশি সে আগে বের হয়। হাসপাতালের emergency-র মতো: সবচেয়ে গুরুতর রোগী আগে।

   তাই এর দুটি কাজ দ্রুত হওয়া চাই: নতুন মান **ঢোকানো**, আর সবচেয়ে বেশি priority-র মান **বের করা**।

   **Heap** হলো একটি binary tree (প্রতি node-এর সর্বোচ্চ 2টি child)। Max-heap-এর নিয়ম: প্রতিটি parent তার child-এর চেয়ে বড় বা সমান।

   ![Root-এ 90, নিচে 70 ও 60, তাদের নিচে 20, 50, 40](images/data-structure-max-heap-priority-root-0147.svg)
   *সবচেয়ে বড় মান 90 একদম উপরে, খুঁজতে হয় না।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সবচেয়ে বড়টি দেখা: root-এ তাকালেই হয়, O(1)।
   - ধাপ ২: 80 ঢোকাই। সেটি আগে শেষ ফাঁকা জায়গায়, 60-এর নিচে বসে। 80 > 60, তাই জায়গা বদল। তারপর 90-এর সঙ্গে তুলনা, 80 ছোট, থামি। শুধু এক পথ ধরে ওঠা, O(log n)।
   - ধাপ ৩: 90 তুললে শেষ মানটি root-এ এনে এক পথ ধরে নামাই, এটিও O(log n)।

   | যা দিয়ে বানাই | ঢোকানো | সবচেয়ে বড়টি বের করা |
   |---|---|---|
   | Unsorted array / list | O(1) | O(n) |
   | Sorted array / list | O(n) | O(1) |
   | **Heap** | O(log n) | O(log n) |

   অন্য দুটিতে একটি কাজ সব সময় ধীর। Heap-এ দুটিই দ্রুত।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Stack শুধু শেষে ঢোকা মানটি দেয়, priority দেখে না।
   - (c) Ordinary array দিয়ে করা যায়, কিন্তু একটি কাজ O(n) হয়ে যায়। "only" কথাটিও খেয়াল করুন।
   - (d) Linked list-এও একই সমস্যা: হয় খোঁজা ধীর, নয় ঠিক জায়গায় বসানো ধীর।

   **পরীক্ষার জন্য মনে রাখুন**

   - n টি মান থেকে heap বানাতে O(n), heap sort-এ O(n log n)।
   - Max-heap-এ root সবচেয়ে বড়, min-heap-এ সবচেয়ে ছোট।
   - Priority queue লাগে: Dijkstra, Prim, Huffman coding, priority CPU scheduling-এ।

   </blockquote>
   </details>

2. **Which data structure is preferred for Priority Queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 884]*  
   (a) Heap Tree  
   (b) Graph  
   (c) Stack  
   (d) Table

   answer: a — Heap Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Heap Tree।** Priority queue-তে বারবার "সবচেয়ে জরুরিটি দাও" বলতে হয়, আর heap সেটিকে সব সময় root-এ প্রস্তুত রাখে।

   **আগে বেসিকটা বুঝি**

   - **Priority Queue:** এমন তালিকা যেখান থেকে সবচেয়ে বেশি priority-র জিনিস আগে বের হয়। কে আগে এসেছে তা বড় কথা নয়।
   - **Heap Tree:** এমন **complete binary tree** যা একটি নিয়ম মানে। Complete মানে শেষ স্তর ছাড়া সব স্তর ভরা, শেষ স্তর বাম থেকে ভরা।
     - **Max-heap:** parent ≥ child, তাই সবচেয়ে বড়টি root-এ।
     - **Min-heap:** parent ≤ child, তাই সবচেয়ে ছোটটি root-এ।

   "Priority 1" যদি সবচেয়ে জরুরি হয়, তাহলে min-heap নিই। বড় সংখ্যা বেশি জরুরি হলে max-heap।

   **এবার প্রশ্নটা সমাধান করি**

   Max-heap-এ আছে 50, 30, 40 (root 50)। দেখি কীভাবে চলে:

   | কাজ | কী হয় | কাজের পরে root |
   |---|---|---|
   | 60 ঢোকাই | শেষ জায়গায় বসে, 30 ও 50-এর সঙ্গে বদল হয়ে উপরে ওঠে | 60 |
   | একটি বের করি | 60 বের হয়, শেষ মান 30 root-এ এসে আবার নিচে নামে | 50 |
   | আরেকটি বের করি | 50 বের হয় | 40 |

   - ধাপ ১: প্রতিবার সবচেয়ে বড়টিই বের হলো, এটিই priority queue-র চাওয়া।
   - ধাপ ২: ওঠা-নামা হয় মাত্র একটি পথে। Tree-র উচ্চতা প্রায় log n, তাই সময় O(log n)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Graph দেখায় কে কার সঙ্গে যুক্ত। "কে সবচেয়ে বড়" তার সাজানো উত্তর এতে নেই।
   - (c) Stack দেয় শেষে রাখা মানটি (LIFO), সেটি জরুরি না-ও হতে পারে।
   - (d) Table-এ সবচেয়ে বড়টি পেতে সাধারণত সব row দেখতে হয়, O(n)।

   **পরীক্ষার জন্য মনে রাখুন**

   - n টি node-এর heap-এর height = ⌊log₂ n⌋।
   - Insert: শেষে বসিয়ে উপরে তোলা (**heapify up**)। Delete: শেষটিকে root-এ এনে নিচে নামানো (**heapify down**)।
   - Heap সাধারণত array-তেই রাখা হয়, pointer লাগে না।
   - Java-র `PriorityQueue` default-এ min-heap, C++-এর `priority_queue` default-এ max-heap।

   </blockquote>
   </details>

3. **What is the best way to implement priority queue?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 886]*  
   (a) Array  
   (b) Linked List  
   (c) Heap  
   (d) Stack

   answer: c — Heap  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Heap।** Array বা linked list দিয়েও priority queue বানানো যায়, কিন্তু তাতে একটি কাজ সব সময় ধীর থাকে। Heap-এ সব কাজই দ্রুত, তাই এটি "best"।

   **আগে বেসিকটা বুঝি**

   **Priority queue** হলো এমন অপেক্ষার তালিকা, যেখানে সবচেয়ে বেশি priority-র জন আগে ডাক পায়।

   প্রশ্নের মূল শব্দ **best**। অর্থাৎ "কোনটি দিয়ে করা সম্ভব" নয়, "কোনটিতে সময় সবচেয়ে কম"। তাই খরচ মাপতে হবে দুটি কাজের:

   - **insert:** নতুন জন যোগ
   - **extract:** সবচেয়ে বেশি priority-র জনকে বের করা

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন তালিকায় 1000 জন আছে। একবার insert আর একবার extract-এ কত ধাপ লাগতে পারে (মোটামুটি)?

   | যা দিয়ে বানাই | Insert | Extract |
   |---|---|---|
   | এলোমেলো array বা list | 1 | 1000 (সবাইকে দেখতে হয়) |
   | সাজানো array বা list | 1000 (জায়গা খুঁজতে বা সরাতে) | 1 |
   | **Heap** | প্রায় 10 | প্রায় 10 |

   - ধাপ ১: heap একটি tree, 1000টি মানে এর height মাত্র 9, কারণ 2⁹ = 512 আর 2¹⁰ = 1024।
   - ধাপ ২: insert বা extract-এ শুধু একটি পথ ধরে উঠতে বা নামতে হয়, তাই প্রায় 10 ধাপ। সাধারণভাবে O(log n)।
   - ধাপ ৩: মোট হিসাবে heap অনেক এগিয়ে, তাই best।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Array দিয়ে সম্ভব, কিন্তু insert বা extract একটি O(n)। (Heap নিজে array-তেই *রাখা* হয়, তবে heap-এর নিয়ম মেনে।)
   - (b) Linked List-এও একটি কাজ O(n) থাকে।
   - (d) Stack-এ শুধু শেষে রাখা মানটি পাওয়া যায়, priority-র হিসাব নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Binary heap: peek O(1), insert O(log n), extract O(log n), build O(n), যেকোনো মান খোঁজা O(n)।
   - Index 0 থেকে শুরু হলে: left 2i + 1, right 2i + 2, parent ⌊(i − 1)/2⌋।
   - Priority queue-র প্রশ্নে অপশনে heap থাকলে প্রায় সব সময় সেটিই উত্তর।

   </blockquote>
   </details>

4. **In the priority queue, insertion and deletion take place at –** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 126 (ET: N/A)]*  
   a) Front and rear end  
   b) Only at the front end  
   c) Only at the rear end  
   d) Any position

   answer: d — Any position  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Any position।** Priority queue-তে মান কোথায় বসবে আর কোনটি বের হবে তা ঠিক করে priority, সামনে বা পেছনের মাথা নয়।

   **আগে বেসিকটা বুঝি**

   - **সাধারণ queue:** লাইনের মতো। ঢোকা শুধু পেছনে (**rear**), বের হওয়া শুধু সামনে (**front**)।
   - **Priority queue:** প্রতিটি মানের সঙ্গে একটি priority থাকে। বেশি priority-র জন পরে এসেও আগে যেতে পারে। যেমন ambulance এলে রাস্তার অন্য গাড়ি তাকে আগে যেতে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন ছোট সংখ্যা মানে বেশি জরুরি, আর তালিকা সাজানো রাখি:

   | কাজ | তালিকা (বাম থেকে আগে বের হবে) | কোথায় বসল |
   |---|---|---|
   | শুরু | 1, 4, 7 | |
   | 5 ঢোকাই | 1, 4, **5**, 7 | মাঝখানে |
   | 9 ঢোকাই | 1, 4, 5, 7, **9** | শেষে |
   | 0 ঢোকাই | **0**, 1, 4, 5, 7, 9 | শুরুতে |

   - ধাপ ১: insertion কখনো মাঝে, কখনো শেষে, কখনো শুরুতে হলো। অর্থাৎ যেকোনো জায়গায়।
   - ধাপ ২: তালিকা না সাজিয়ে রাখলে সবচেয়ে জরুরি মানটি যেকোনো জায়গায় থাকতে পারে। তাই deletion-ও যেকোনো জায়গা থেকে।
   - ধাপ ৩: দুটি মিলিয়ে উত্তর Any position।

   একটি কথা জেনে রাখুন: heap দিয়ে বানালে বের হয় সব সময় root থেকে। প্রশ্নটি সাধারণ ধারণা ধরে করা, বিশেষ কোনো implementation ধরে নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Front and rear end হলো সাধারণ queue বা deque-এর নিয়ম।
   - (b) Only at the front end হলে নতুন মান সব সময় সামনে বসত, priority-র মূল্য থাকত না।
   - (c) Only at the rear end হলে শেষে আসা জন আগে বের হতো, সেটি stack-এর মতো আচরণ।

   **পরীক্ষার জন্য মনে রাখুন**

   | Structure | Insert | Delete |
   |---|---|---|
   | Stack | top | top |
   | Queue | rear | front |
   | Deque | দুই মাথা | দুই মাথা |
   | Priority queue | priority অনুযায়ী | সর্বোচ্চ priority |

   - **Input-restricted deque:** ঢোকে এক মাথায়, বের হয় দুই মাথায়। **Output-restricted deque:** ঢোকে দুই মাথায়, বের হয় এক মাথায়।
   - সমান priority হলে সাধারণত যে আগে এসেছে সে আগে যায় (FIFO)।
   - Ascending priority queue-তে সবচেয়ে ছোটটি আগে বের হয়, descending-এ সবচেয়ে বড়টি।

   </blockquote>
   </details>

5. **For a n-element min-Heap:** *[49th Special BCS (Computer Science) NPU PreliAna 828]*  
   (a) The smallest element can be found anywhere in the heap  
   (b) It is a type of binary search tree  
   (c) Accessing an arbitrary element is an O(n) operation  
   (d) The largest element is always at the root

   answer: c — Accessing an arbitrary element is an O(n) operation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Accessing an arbitrary element is an O(n) operation।** Min-heap শুধু বলে দেয় সবচেয়ে ছোটটি কোথায়। অন্য কোনো মান খুঁজতে হলে সব node দেখতে হতে পারে।

   **আগে বেসিকটা বুঝি**

   **Min-heap** হলো একটি complete binary tree, যার নিয়ম একটাই: **parent ≤ child**।

   - এই নিয়মে উপর থেকে নিচে মান বাড়ে বা সমান থাকে, তাই সবচেয়ে ছোটটি root-এ।
   - কিন্তু **বাম আর ডান দিকের** মধ্যে কে বড়, নিয়মে কিছু বলা নেই।

   **Arbitrary element** মানে ইচ্ছামতো যেকোনো মান, যেমন "12 কি আছে?"

   **এবার প্রশ্নটা সমাধান করি**

   ![Min-heap: root 5, নিচে 30 ও 10, তাদের নিচে 40, 35, 12, 20](images/data-structure-min-heap-no-search-direction-0151.svg)
   *হলুদ দুটি node দেখুন: বামেরটি বড়, ডানেরটি ছোট। Heap-এ এটি পুরো বৈধ।*

   - ধাপ ১: 12 খুঁজছি। Root 5, এটি নয়। বামে যাব না ডানে? নিয়ম কিছু বলে না।
   - ধাপ ২: বামে 30 দেখে তার নিচের অংশ বাদ দেওয়া যায়, কারণ নিচে সব 30 বা তার বেশি। কিন্তু এমন সুবিধা সব সময় মেলে না। বড় একটি মান, যেমন 50, খুঁজলে কিছুই বাদ যায় না।
   - ধাপ ৩: worst case-এ n টি node-ই দেখতে হয়, তাই **O(n)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) সবচেয়ে ছোট মান যেকোনো জায়গায় নয়, সব সময় root-এ।
   - (b) Binary search tree-তে left ছোট, right বড় হতে হয়। ছবিতে left child 30 root 5-এর চেয়ে বড়, তাই এটি BST নয়।
   - (d) Root-এ সবচেয়ে বড়টি থাকে **max**-heap-এ। Min-heap-এ সবচেয়ে বড় মান থাকে কোনো leaf-এ, ছবিতে যেমন 40।

   **পরীক্ষার জন্য মনে রাখুন**

   | Min-heap-এ কাজ | সময় |
   |---|---|
   | সবচেয়ে ছোটটি দেখা | O(1) |
   | Insert, সবচেয়ে ছোটটি delete | O(log n) |
   | যেকোনো মান খোঁজা | O(n) |
   | সবচেয়ে বড়টি খোঁজা | O(n), leaf-গুলো দেখলেই চলে |
   | n টি মান থেকে heap বানানো | O(n) |

   - Leaf-এর index ⌊n/2⌋ থেকে n − 1 (index 0 থেকে গুনলে)। এখানে n = 7, তাই 3 থেকে 6।

   </blockquote>
   </details>

6. **Heap data structure is primarily used to implement which abstract data type?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Stack  
   B. Priority Queue  
   C. Hash Table  
   D. Circular Queue

   answer: B — Priority Queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Priority Queue।** Priority queue-র কাজ সবচেয়ে জরুরি মানটি আগে দেওয়া, আর heap ঠিক সেই মানটিকেই সবার উপরে রাখে।

   **আগে বেসিকটা বুঝি**

   **Abstract data type (ADT)** বলে *কী কী কাজ* করা যাবে, *কীভাবে* হবে তা বলে না। TV remote-এর মতো: volume বাড়ানোর button আছে জানলেই চলে, ভেতরের circuit জানা লাগে না।

   - **Priority queue** একটি ADT। কাজ: insert করা, আর সবচেয়ে বেশি priority-র মানটি বের করা।
   - **Heap** হলো ভেতরের circuit, অর্থাৎ কাজটি করার আসল ব্যবস্থা।

   Heap একটি **complete binary tree** (শেষ স্তর ছাড়া সব ভরা, শেষ স্তর বাম থেকে ভরা)। Max-heap-এ parent ≥ child, min-heap-এ parent ≤ child।

   ![Max-heap: root 90, নিচে 70 ও 60, তাদের নিচে 20, 50, 40](images/data-structure-max-heap-priority-root-0147.svg)
   *Priority 90 সবার উপরে। এটি তুলে নিলে এরপর উপরে আসবে 70।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: heap কোন কাজে সবচেয়ে ভালো? সবচেয়ে বড় (বা ছোট) মান O(1)-এ দেখা, O(log n)-এ বের করা।
   - ধাপ ২: কোন ADT-র ঠিক এই কাজ দরকার? Priority queue।
   - ধাপ ৩: তাই heap মূলত priority queue বানাতেই ব্যবহার হয়।

   উপরের heap-টি array-তে লিখলে 90, 70, 60, 20, 50, 40। Complete tree বলে মাঝে কোনো ফাঁক থাকে না, pointer-ও লাগে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Stack চলে LIFO নিয়মে, array বা linked list দিয়েই সহজে হয়।
   - (C) Hash Table-এ hash function দিয়ে সরাসরি slot বের করা হয়। এর ভিত্তি array, heap নয়।
   - (D) Circular Queue হলো FIFO queue, যার শেষ ঘরের পর আবার প্রথম ঘর। Array আর front, rear দিয়েই হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Index 0 থেকে: left 2i + 1, right 2i + 2, parent ⌊(i − 1)/2⌋। Height ⌊log₂ n⌋।
   - Peek O(1), insert ও extract O(log n), heap বানানো O(n), যেকোনো মান খোঁজা O(n)।
   - **Heap sort:** max-heap বানিয়ে বারবার root তোলা। সময় O(n log n), in-place, কিন্তু stable নয়।
   - ব্যবহার: Dijkstra, Prim, Huffman coding, CPU scheduling, সবচেয়ে বড় k টি মান বের করা।
   - Java `PriorityQueue` ও Python `heapq` default-এ min-heap, C++ `priority_queue` max-heap।
   - Data structure heap আর `malloc`-এর **heap memory** সম্পূর্ণ আলাদা জিনিস।

   </blockquote>
   </details>

7. **A priority queue is best implemented using a:** *[49th Special BCS (Computer Science) (ET: BPSC)]*  
   A) Stack  
   B) Linked list  
   C) Array  
   D) Heap

   answer: D — Heap

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Heap।** Heap-এ নতুন মান ঢোকানো আর সবচেয়ে বেশি priority-র মান বের করা দুটিই O(log n)-এ হয়। বাকিগুলোতে অন্তত একটি কাজ ধীর, বা একেবারেই হয় না।

   **আগে বেসিকটা বুঝি**

   Printer-এ দশটি কাজ জমে আছে, তার মধ্যে একটি "urgent"। সাধারণ queue হলে আগে আসা কাজ আগে ছাপা হতো। **Priority queue** হলে urgent-টি আগে।

   এটি বানানোর তিনটি পথ ভাবা যায়:

   - **না সাজিয়ে রাখা:** ঢোকানো সহজ, কিন্তু বের করার সময় সব ঘেঁটে সবচেয়ে জরুরিটি খুঁজতে হয়।
   - **সব সময় সাজিয়ে রাখা:** বের করা সহজ, কিন্তু ঢোকানোর সময় ঠিক জায়গা খুঁজতে হয়।
   - **আধা-সাজিয়ে রাখা (heap):** শুধু নিশ্চিত করি যে parent সব সময় child-এর চেয়ে বেশি জরুরি। পুরো সাজানো লাগে না, তবু সবচেয়ে জরুরিটি root-এ থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রথম পথে বের করতে O(n), দ্বিতীয় পথে ঢোকাতে O(n)। এ দুটিই array বা linked list-এর পথ।
   - ধাপ ২: heap-এ কিছু বদলালে শুধু এক পথ ধরে ঠিক করতে হয়। Node দ্বিগুণ হলে পথ মাত্র 1 ধাপ বাড়ে, তাই O(log n)।
   - ধাপ ৩: প্রশ্নে **best** চেয়েছে, তাই Heap।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Stack সবচেয়ে নতুনটি দেয়, সবচেয়ে জরুরিটি নয়।
   - (B) Linked list দিয়ে হয়, তবে insert বা extract একটি O(n)।
   - (C) Array-তেও তাই। Heap-কে array-তে রাখা হয় ঠিকই, কিন্তু শুধু "Array" বললে heap-এর নিয়ম বোঝায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | যা দিয়ে | Insert | Extract | Peek |
   |---|---|---|---|
   | Unsorted array / list | O(1) | O(n) | O(n) |
   | Sorted array / list | O(n) | O(1) | O(1) |
   | Binary heap | O(log n) | O(log n) | O(1) |

   - Max-heap দিয়ে max-priority queue, min-heap দিয়ে min-priority queue।
   - **Fibonacci heap**-এ decrease-key গড়ে (amortized) O(1), তাই বড় graph-এ Dijkstra-র তাত্ত্বিক সময় কমে।
   - Heap sort-ও একই heap ব্যবহার করে, সময় O(n log n)।

   </blockquote>
   </details>

## Hashing & Hash Tables (4)

1. **What data structure is often results in a time-space tradeoff by using extra memory to speed up operations?** *[Officer (IT) 2026 NPU PreliAna 122], [NPU PreliAna clouditorg exam], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 865]*  
   (a) Arrays  
   (b) Hash tables  
   (c) Stacks  
   (d) Queues

   answer: b — Hash tables  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Hash tables।** Hash table ইচ্ছা করেই কিছু ঘর ফাঁকা রাখে। বাড়তি memory খরচ হয়, বিনিময়ে খোঁজা খুব দ্রুত হয়।

   **আগে বেসিকটা বুঝি**

   **Time-space tradeoff** মানে সময় আর জায়গার মধ্যে আপস: একটি বাঁচাতে গেলে অন্যটি বেশি লাগে। যেমন রান্নাঘরে প্রতিটি মসলার আলাদা কৌটা রাখলে জায়গা বেশি লাগে, কিন্তু খুঁজে পেতে সময় লাগে না।

   **Hash table** কাজ করে এভাবে:

   - **key:** যা দিয়ে খুঁজব, যেমন roll number
   - **hash function:** একটি সূত্র, যা key থেকে ঘরের নম্বর বের করে
   - **slot:** array-র সেই ঘর

   **এবার প্রশ্নটা সমাধান করি**

   সূত্র ধরি: key % 10 (10 দিয়ে ভাগ করে ভাগশেষ), ঘর 10টি, key 4টি: 23, 47, 51, 88।

   - ধাপ ১: 23 যায় slot 3-এ, 47 slot 7-এ, 51 slot 1-এ, 88 slot 8-এ।
   - ধাপ ২: 47 আছে কি না? 47 % 10 = 7, সরাসরি slot 7 দেখি। এক ধাপেই পাওয়া গেল।
   - ধাপ ৩: দাম কী দিলাম? 4টি মানের জন্য 10টি ঘর, 6টি ফাঁকা। এটাই **extra memory**।
   - ধাপ ৪: ঘর মাত্র 4টি রাখলে (key % 4) 23 আর 47 দুটিই slot 3-এ পড়ত। একে **collision** বলে, তাতে খোঁজা ধীর হয়।

   তাই ফাঁকা জায়গাই দ্রুত হওয়ার দাম।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Arrays-এ যত মান ততটি ঘর রাখলেই চলে। দ্রুত খোঁজার জন্য বাড়তি জায়গা রাখা এর নিয়ম নয়।
   - (c) Stacks শুধু উপরের মুখে কাজ করে, বাড়তি memory দিয়ে গতি কেনে না।
   - (d) Queues-ও তাই, কাজ শুধু সামনে আর পেছনে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hash table-এ search, insert, delete: গড়ে O(1), worst case O(n) (সব key এক slot-এ পড়লে)।
   - **Load factor** = মান ÷ slot। Java-র `HashMap`-এ default সীমা 0.75, পার হলে table বড় করা হয়।
   - Collision সামলানোর উপায়: separate chaining, open addressing (linear probing, quadratic probing, double hashing)।
   - অন্য tradeoff: caching, lookup table, dynamic programming-এর memoization, database index।

   </blockquote>
   </details>

2. **The average search time for a hash table using separate chaining with a load factor α is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) O (1 + α)  
   (b) O (α2)  
   (c) O (log α)  
   (d) O (α)

   answer: a — O (1 + α)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) O (1 + α)।** খোঁজার কাজ দুই ভাগে: ঠিক slot-এ পৌঁছানো (1), তারপর সেই slot-এর ছোট list ধরে হাঁটা (গড়ে α)।

   **আগে বেসিকটা বুঝি**

   - **Hash table:** একটি array। **Hash function** নামের সূত্র key থেকে বলে দেয় কোন slot-এ যেতে হবে।
   - **Collision:** দুটি key একই slot-এ পড়া।
   - **Separate chaining:** collision হলে সেই slot-এ একটি linked list (chain) রেখে সব key তাতে ঝোলানো।
   - **Load factor α** = n/m, এখানে n = মোট key, m = মোট slot। অর্থাৎ একটি slot-এ **গড়ে** কয়টি key।

   ![পাঁচটি slot; slot 2-এ 12, 22, 32 chain হয়ে আছে, slot 0-তে 10, slot 4-এ 24](images/data-structure-separate-chaining-walk-0155.svg)
   *এখানে hash = key % 5। মোট 5টি key, 5টি slot, তাই α = 5/5 = 1।*

   **এবার প্রশ্নটা সমাধান করি**

   ছবিতে 32 খুঁজি:

   - ধাপ ১: 32 % 5 = 2, সরাসরি slot 2-এ যাই। Key যত বেশিই হোক এই কাজ একই, তাই **1**।
   - ধাপ ২: chain ধরে মেলাই: 12, 22, 32। এই অংশ chain-এর দৈর্ঘ্যের উপর নির্ভর করে।
   - ধাপ ৩: key-গুলো সমানভাবে ছড়ালে একটি chain গড়ে **α** লম্বা।
   - ধাপ ৪: মোট গড় সময় = 1 + α, তাই O(1 + α)।

   α-কে ছোট ও স্থির রাখলে (দরকারে table বড় করে) এটি O(1) হয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) O(α2), অর্থাৎ α²: এর জন্য chain-এর প্রতিটি key-কে আবার সবগুলোর সঙ্গে মেলাতে হতো। আমরা একবারই হাঁটি।
   - (c) O(log α) হতো chain-এর জায়গায় balanced tree থাকলে। এখানে সাধারণ linked list।
   - (d) O(α)-তে slot-এ পৌঁছানোর 1 বাদ পড়েছে। α যদি 0.01 হয়, তবু অন্তত hash হিসাবের সময় লাগবেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Chaining-এ α 1-এর বেশি হতে পারে, কারণ chain লম্বা হতে বাধা নেই।
   - Key না পাওয়া গেলে পুরো chain হাঁটতে হয়, প্রায় 1 + α। পাওয়া গেলে গড়ে প্রায় 1 + α/2। দুটিই Θ(1 + α)।
   - Worst case, সব key এক chain-এ: O(n)।
   - Open addressing-এ key না পাওয়া গেলে গড় probe প্রায় 1/(1 − α)। α = 0.5 হলে 2।

   </blockquote>
   </details>

3. **Given a hash table with 25 slots that stores 2000 elements, the load factor for the hash table is-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 901], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 506 (ET: ANZA)]*  
   (a) 0.012506  
   (b) 1.25  
   (c) 80  
   (d) 8000

   answer: c — 80  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 80।** Load factor মানে একটি slot-এ গড়ে কয়টি element। 2000টি element 25টি slot-এ ভাগ করলে প্রতি slot-এ 80টি।

   **আগে বেসিকটা বুঝি**

   - **Hash table:** অনেকগুলো ঘরের একটি table। একটি সূত্র (hash function) ঠিক করে কোন মান কোন ঘরে যাবে।
   - **Slot:** ওই একেকটি ঘর।
   - **Load factor (α):** table কতটা বোঝাই, তার মাপ। 25টি bench-এ 2000 জন ছাত্র বসালে প্রতি bench-এ গড়ে কয়জন, প্রশ্নটি ঠিক তা-ই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: element, n = 2000।
   - ধাপ ২: slot, m = 25।
   - ধাপ ৩: প্রতি slot-এ গড়ে কয়টি, তাই element-কে slot দিয়ে ভাগ:

   $$\alpha = \frac{n}{m} = \frac{2000}{25} = 80$$

   - ধাপ ৪: উল্টো করে যাচাই: 25 × 80 = 2000। মিলেছে।

   একটি slot-এ 80টি মান কীভাবে থাকে? **Separate chaining**-এ প্রতিটি slot-এ একটি linked list থাকে, তাতে যত ইচ্ছা মান জোড়া যায়। তাই α 1-এর বেশি হওয়া সম্ভব।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0.012506 হলো উল্টো ভাগের কাছাকাছি: 25/2000 = 0.0125। Slot-কে element দিয়ে ভাগ করার ভুল।
   - (b) 1.25 এই দুই সংখ্যা থেকে সঠিক কোনো নিয়মে আসে না। সম্ভবত 0.0125-এর দশমিক সরানো ফাঁদ।
   - (d) 8000 হলো 80-এর 100 গুণ। দশমিকের জায়গা ভুল হলে এমন আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - α = element ÷ slot। মনে রাখুন "কয়জন ÷ কয়টি bench"।
   - Chaining-এ গড়ে খোঁজার সময় O(1 + α)। α = 80 মানে খোঁজা বেশ ধীর, এমন table বড় করা উচিত।
   - **Open addressing**-এ প্রতি slot-এ একটিই মান, তাই α সর্বোচ্চ 1।
   - α বাড়লে collision বাড়ে, memory কম লাগে। α কমলে উল্টো।

   </blockquote>
   </details>

4. **Which of the following symbol table implementation is best suited if access time is to be minimum?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 15 (ET: BIBM)], [Combined Bank Officer (IT) 2024 NPU PreliAna 123], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 902], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 507 (ET: ANZA)]*  
   (a) Linear list  
   (b) Linked list  
   (c) Hash table  
   (d) Self-organizing list

   answer: c — Hash table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Hash table।** Hash table নাম দেখে সরাসরি ঠিক ঘরে চলে যায়, তালিকা ধরে একে একে খুঁজতে হয় না। তাই access time সবচেয়ে কম।

   **আগে বেসিকটা বুঝি**

   **Compiler** আপনার লেখা code-কে machine-এর ভাষায় বদলায়। `int total = 5;` পড়ে তাকে মনে রাখতে হয় যে `total` নামে একটি `int` আছে। এই মনে রাখার খাতাই **symbol table**।

   | নাম | Type | Scope |
   |---|---|---|
   | `total` | int | main |
   | `rate` | float | main |
   | `add` | function | global |

   Code-এ যতবার `total` আসে, compiler ততবার এই খাতা দেখে। তাই **access time** (একটি নাম খুঁজে পেতে সময়) কম হওয়া জরুরি।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন খাতায় 1000টি নাম আছে:

   - ধাপ ১: list-এ রাখলে একটি একটি করে মেলাতে হয়। গড়ে প্রায় 500 বার, worst case-এ 1000 বার। সময় O(n)।
   - ধাপ ২: hash table-এ **hash function** নামটি থেকেই ঘরের নম্বর হিসাব করে। যেমন `total` থেকে এল 37, সোজা 37 নম্বর ঘরে যাই। গড় সময় O(1)।
   - ধাপ ৩: নাম 1000 হোক বা 10000, table যথেষ্ট বড় রাখলে সময় প্রায় একই। তাই Hash table।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Linear list বানানো সহজ, কিন্তু খোঁজা O(n)।
   - (b) Linked list-এও `head` থেকে হাঁটতে হয়, O(n)।
   - (d) Self-organizing list বেশি ব্যবহৃত নামকে সামনে এনে রাখে। তাতে কিছুটা লাভ হয়, কিন্তু worst case তবু O(n)।

   **পরীক্ষার জন্য মনে রাখুন**

   | Symbol table যা দিয়ে | নাম খোঁজা |
   |---|---|
   | Linear list, linked list | O(n) |
   | Self-organizing list | worst O(n), সাধারণত কিছুটা ভালো |
   | Balanced search tree | O(log n) |
   | Hash table | গড়ে O(1), worst O(n) |

   - Symbol table-এ থাকে নাম, type, scope, memory-র অবস্থান ইত্যাদি।
   - Compiler-এর প্রায় সব phase এটি ব্যবহার করে।
   - Hash table-এর অসুবিধা: বাড়তি memory লাগে, আর বানানো list-এর চেয়ে জটিল।

   </blockquote>
   </details>
