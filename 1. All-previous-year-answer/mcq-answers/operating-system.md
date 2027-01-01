<!-- TOC START -->
**Table of Contents** — 7 subtopics · 153 questions

- [Process Management & Scheduling (47)](#process-management--scheduling-47)
  - [Process States & Scheduling (43)](#process-states--scheduling-43)
  - [Digital Logic Circuits (1)](#digital-logic-circuits-1)
  - [Virtual Memory & Paging (1)](#virtual-memory--paging-1)
  - [File System Mounting (1)](#file-system-mounting-1)
  - [OS Kernel Concept (1)](#os-kernel-concept-1)
- [OS Concepts & Multiprogramming (29)](#os-concepts--multiprogramming-29)
- [Virtual Memory & Paging (25)](#virtual-memory--paging-25)
- [Linux Commands & Administration (21)](#linux-commands--administration-21)
  - [Linux/UNIX Commands & Administration (18)](#linuxunix-commands--administration-18)
  - [Windows Networking Utilities (2)](#windows-networking-utilities-2)
  - [Database Roles & Privileges (1)](#database-roles--privileges-1)
- [Deadlock (14)](#deadlock-14)
- [File Systems & Disk Management (13)](#file-systems--disk-management-13)
- [Process Synchronization (4)](#process-synchronization-4)

<!-- TOC END -->

---

## Process Management & Scheduling (47)

### Process States & Scheduling (43)

1. **Which technique helps prevent starvation in priority scheduling?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Thrashing  
   B) Spooling  
   C) Aging  
   D) Swapping

   answer: C — Aging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Aging।** যে process যত বেশি সময় অপেক্ষা করে, aging তার priority তত বাড়িয়ে দেয়, তাই শেষ পর্যন্ত সবাই CPU পায়।

   **আগে বেসিকটা বুঝি**

   - **Process** মানে চলমান একটি program। অনেক process একসাথে CPU চায়, কিন্তু CPU একবারে একজনকেই নিতে পারে।
   - **Priority scheduling** হলো এমন নিয়ম, যেখানে যার priority (গুরুত্ব) সবচেয়ে বেশি, CPU তাকেই আগে দেওয়া হয়।
   - **Starvation** মানে "না খেয়ে থাকা"। এখানে খাবার হলো CPU: একটি process তৈরি হয়ে বসে আছে, অথচ বেশি priority-র process একটার পর একটা আসতেই থাকে, আর তার পালা আসে না।

   হাসপাতালের জরুরি বিভাগের কথা ভাবুন। সারাক্ষণ গুরুতর রোগী এলে সাধারণ জ্বরের রোগী সারাদিন বসেই থাকবেন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সমস্যাটি হলো কম priority-র process-এর priority কখনো বাড়ে না, তাই সে পেছনেই থেকে যায়।
   - ধাপ ২: সমাধানও তাই সোজা। অপেক্ষার সময়ের সাথে সাথে তার priority একটু একটু করে বাড়ানো হোক। এই কৌশলের নামই **aging** (বয়স বাড়া)।
   - ধাপ ৩: ধরুন প্রতি 15 মিনিট অপেক্ষায় priority এক ধাপ ভালো হয়। তাহলে priority 5-এর process-ও এক ঘণ্টা পরে priority 1 হয়ে যায়।

   ![priority 5 থেকে শুরু করে প্রতি 15 মিনিটে এক ধাপ উঠে 60 মিনিটে priority 1](images/operating-system-aging-priority-steps-0001.svg)
   *বাম থেকে ডানে দেখুন: অপেক্ষা যত বাড়ছে, process তত ওপরে উঠছে। এখানে ছোট সংখ্যা মানে বেশি priority।*

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Thrashing একটি memory-র সমস্যা: OS আসল কাজের চেয়ে disk আর RAM-এর মধ্যে page আনা-নেওয়াতেই বেশি সময় কাটায়।
   - (B) Spooling মানে ধীর device-এর (যেমন printer) কাজগুলো disk-এ লাইনে জমা রাখা।
   - (D) Swapping মানে RAM খালি করতে একটি process-কে disk-এ সরিয়ে রাখা, পরে আবার ফিরিয়ে আনা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Starvation-এর সমাধান = **aging**।
   - Starvation হতে পারে: Priority, SJF, SRTF। হয় না: FCFS, Round Robin।
   - Convoy effect (একটি লম্বা job-এর পেছনে ছোট job আটকে থাকা) হয় FCFS-এ।
   - Thrashing কমাতে memory-তে process-এর সংখ্যা কমানো হয় বা working-set model ব্যবহার করা হয়।

   </blockquote>
   </details>

2. **Which CPU scheduling algorithm may Cause starvation of low-priority processes?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 766]*  
   (a) First-Come, First-Served (FCFS)  
   (b) Round Robin  
   (c) Shortest Remaining Time First with aging  
   (d) Priority Scheduling

   answer: d — Priority Scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Priority Scheduling।** এখানে সবসময় বেশি priority-র process আগে যায়, তাই কম priority-র process অনির্দিষ্টকাল অপেক্ষায় থাকতে পারে।

   **আগে বেসিকটা বুঝি**

   - **CPU scheduling algorithm** মানে সেই নিয়ম, যা ঠিক করে অপেক্ষায় থাকা process-গুলোর মধ্যে কে এবার CPU পাবে।
   - **Low-priority process** মানে যাকে OS কম গুরুত্বপূর্ণ ধরে, যেমন background-এ চলা কোনো কাজ।
   - **Starvation** মানে process-টি চলার জন্য তৈরি, কিন্তু CPU-র পালা আর আসে না।

   কোনো algorithm-এ starvation হবে কি না বোঝার সহজ প্রশ্ন একটাই: "নতুন কেউ এসে কি বারবার আমাকে টপকে যেতে পারে?" উত্তর হ্যাঁ হলে starvation সম্ভব।

   **এবার প্রশ্নটা সমাধান করি**

   | Algorithm | নতুন কেউ বারবার টপকাতে পারে? | Starvation |
   |---|---|---|
   | FCFS | না, যে আগে এসেছে সে আগে | হয় না |
   | Round Robin | না, সবাই পালা করে সময় পায় | হয় না |
   | SRTF with aging | শুরুতে পারে, কিন্তু aging পরে থামিয়ে দেয় | ঠেকানো আছে |
   | Priority Scheduling | হ্যাঁ, বেশি priority হলেই | **হতে পারে** |

   যেমন priority 10-এর একটি process বসে আছে, আর প্রতি সেকেন্ডে priority 1-এর নতুন process আসছে (ছোট সংখ্যা মানে বেশি priority)। Scheduler প্রতিবার নতুনটিকেই নেবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) FCFS আসার ক্রম মেনে চলে। দেরি হতে পারে, কিন্তু পালা একসময় আসবেই।
   - (b) Round Robin প্রত্যেককে ছোট একটি সময় দেয়, তাই কেউ বাদ পড়ে না।
   - (c) শুধু SRTF হলে লম্বা job-এর starvation হতে পারত। কিন্তু option-এ **with aging** লেখা আছে, আর aging মানেই অপেক্ষমাণ process-এর priority বাড়িয়ে starvation ঠেকানো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Priority scheduling-এ starvation হয় **low-priority** process-এর; SJF ও SRTF-এ হয় **লম্বা** process-এর।
   - প্রতিকার: aging।
   - Priority scheduling preemptive ও non-preemptive, দুভাবেই হতে পারে।
   - Fixed priority-র Multilevel Queue-তে নিচের queue-র process-ও starvation-এ পড়তে পারে।

   </blockquote>
   </details>

3. **Which of the following is private to each thread within a process?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 771]*  
   (a) Heap  
   (b) Global variables  
   (c) Code segment  
   (d) Stack

   answer: d — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Stack।** একই process-এর thread-গুলো প্রায় সবকিছু ভাগ করে নেয়, কিন্তু প্রতিটি thread-এর নিজের আলাদা stack থাকে।

   **আগে বেসিকটা বুঝি**

   **Process** হলো চলমান একটি program। তার ভেতরে কাজের আলাদা আলাদা ধারা থাকতে পারে, প্রতিটি ধারাকে বলে **thread**। যেমন একটি browser-এ এক thread ছবি নামাচ্ছে, আরেক thread আপনার click-এর সাড়া দিচ্ছে।

   Process-এর memory-তে চারটি ভাগ থাকে:

   - **Code segment**: program-এর instruction।
   - **Global variables** (data segment): যে variable সব function থেকে দেখা যায়।
   - **Heap**: চলার সময় `malloc` বা `new` দিয়ে নেওয়া জায়গা।
   - **Stack**: function call-এর হিসাব, অর্থাৎ local variable, parameter আর "কাজ শেষে কোথায় ফিরব" সেই return address।

   ![single-threaded process-এ একটি stack, multi-threaded process-এ code, data, files একটাই কিন্তু প্রতিটি thread-এর আলাদা registers, stack, counter](images/operating-system-single-vs-multi-threaded-process.png)
   *ডান পাশের ছবিতে দেখুন: Code, Data, Files ওপরে একবারই আছে, কিন্তু Stack আছে তিনটি thread-এর তিনটি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: দুটি thread একই সময়ে আলাদা function চালাতে পারে। ধরুন thread 1 আছে `f()`-এ, thread 2 আছে `g()`-তে।
   - ধাপ ২: দুজনের local variable আর return address আলাদা। একই stack-এ রাখলে একজন আরেকজনেরটা মুছে দিত।
   - ধাপ ৩: তাই প্রতিটি thread নিজের **stack** রাখে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Heap পুরো process-এর। এক thread-এর নেওয়া জায়গা আরেক thread pointer দিয়ে ব্যবহার করতে পারে।
   - (b) Global variables সব thread দেখতে ও বদলাতে পারে, এজন্যই race condition হয়।
   - (c) Code segment একটাই, সব thread একই program-এর instruction চালায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Thread-এর নিজস্ব: **stack, registers, program counter, thread ID**।
   - সবার ভাগের: **code, global data, heap, open files**।
   - Program counter বলে পরের instruction কোনটি, তাই এটিও প্রতি thread-এ আলাদা।

   </blockquote>
   </details>

4. **Processes P1, P2 and P3 arrive at time 0 with burst times 6, 8, and 3 ms and run in FCFS order. The average waiting time is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 771]*  
   (a) 14/3 ms  
   (b) 23/3 ms  
   (c) 17/3 ms  
   (d) 20/3 ms

   answer: d — 20/3 ms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 20/3 ms।** তিনটি process-এর অপেক্ষা 0, 6 আর 14 ms, মোট 20 ms, আর process তিনটি।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের শব্দগুলো আগে খুলে দেখি:

   - **Arrival time** 0: তিনটি process-ই শুরুতে হাজির।
   - **Burst time**: একটি process-এর মোট কতটুকু CPU সময় লাগবে। এখানে P1 = 6, P2 = 8, P3 = 3 ms।
   - **FCFS** (First-Come, First-Served): যে আগে লাইনে, সে আগে CPU পায় এবং শেষ না হওয়া পর্যন্ত ছাড়ে না। ক্রম P1, P2, P3।
   - **Waiting time**: CPU পাওয়ার আগে লাইনে কতক্ষণ বসে থাকতে হলো।

   টিকিট কাউন্টারের লাইনের মতো: আপনার অপেক্ষা = আপনার সামনের সবার কাজের মোট সময়।

   **এবার প্রশ্নটা সমাধান করি**

   ![FCFS-এর Gantt chart: P1 0 থেকে 6, P2 6 থেকে 14, P3 14 থেকে 17](images/operating-system-fcfs-gantt-6-8-3-0004.svg)
   *প্রতিটি box-এর বাম মাথার সংখ্যাটিই ওই process-এর অপেক্ষা, কারণ সবাই এসেছে 0-তে।*

   - ধাপ ১: P1 সাথে সাথে শুরু করে, অপেক্ষা **0**।
   - ধাপ ২: P2 শুরু করে P1-এর 6 ms শেষে, অপেক্ষা **6**।
   - ধাপ ৩: P3 শুরু করে 6 + 8 = 14 ms-এ, অপেক্ষা **14**।
   - ধাপ ৪: গড় বের করি।

   $$\frac{0+6+14}{3} = \frac{20}{3} \approx 6.67 \text{ ms}$$

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 14/3 আসে যদি শুধু P3-এর অপেক্ষা ধরেন আর P2-এর 6 ভুলে যান।
   - (b) 23/3 পেতে মোট অপেক্ষা 23 লাগত, এখানে তা 20।
   - (c) 17/3-এর 17 হলো সব কাজ শেষ হওয়ার সময়, মোট অপেক্ষা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Waiting time = turnaround time − burst time। সবাই 0-তে এলে waiting = শুরুর সময়।
   - Turnaround time = completion − arrival। এখানে 6, 14, 17, গড় 37/3 ms।
   - একই process SJF-এ (P3, P1, P2) চালালে অপেক্ষা 0, 3, 9, গড় মাত্র **4 ms**।
   - FCFS-এ লম্বা কাজ সামনে থাকলে পেছনের সবার অপেক্ষা বাড়ে। এর নাম convoy effect।

   </blockquote>
   </details>

5. **Which CPU scheduling algorithm gives each process a fixed time quantum in turn?** *[NPU PreliAna clouditorg exam], [Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 779]*  
   (a) First-Come First-Served  
   (b) Shortest Job First  
   (c) Priority scheduling  
   (d) Round Robin

   answer: d — Round Robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Round Robin।** এখানে প্রতিটি process ঘুরে ঘুরে সমান মাপের একটু করে CPU সময় পায়।

   **আগে বেসিকটা বুঝি**

   - **Time quantum** (বা time slice) মানে একবারে একটানা সর্বোচ্চ কতক্ষণ CPU রাখা যাবে, যেমন 2 ms।
   - **Ready queue** মানে CPU-র জন্য অপেক্ষমাণ process-এর লাইন।
   - Round Robin-এ এই লাইনটি গোল: সামনের জন CPU পায়, quantum শেষ হলে আর কাজ বাকি থাকলে সে লাইনের **শেষে** গিয়ে দাঁড়ায়।

   ক্যারম খেলায় যেমন সবাই পালা করে একবার করে মারে, কেউ একা পুরো খেলা শেষ করে ফেলে না।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন quantum = 2 ms, আর P1, P2, P3-এর লাগবে 5, 3 ও 1 ms।

   ![quantum 2 ms-এ Round Robin: P1, P2, P3, P1, P2, P1 ক্রমে CPU পায়](images/operating-system-round-robin-quantum-2-0005.svg)
   *P1-কে তিনবারে কাজ শেষ করতে হয়েছে, মাঝে অন্যরা পালা পেয়েছে।*

   - ধাপ ১: P1 চলে 0 থেকে 2। তার 3 ms বাকি, তাই সে পেছনে যায়।
   - ধাপ ২: P2 চলে 2 থেকে 4, তার 1 ms বাকি।
   - ধাপ ৩: P3-এর দরকারই 1 ms, তাই quantum পুরো না নিয়েই 5-এ শেষ।
   - ধাপ ৪: এরপর আবার P1, P2, P1।

   প্রশ্নের "fixed time quantum in turn" কথাটি হুবহু এই নিয়মেরই বর্ণনা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) First-Come First-Served একজনের কাজ পুরো শেষ করে তবে পরেরজনকে নেয়, কোনো quantum নেই।
   - (b) Shortest Job First দেখে কার কাজ সবচেয়ে ছোট, পালা দেখে না।
   - (c) Priority scheduling দেখে কার গুরুত্ব বেশি।

   **পরীক্ষার জন্য মনে রাখুন**

   - Round Robin **preemptive** (চলন্ত process-কে থামানো যায়) এবং এতে starvation নেই। Time-sharing system-এর জন্য মানানসই।
   - Quantum খুব বড় হলে এটি FCFS-এর মতো হয়ে যায়।
   - Quantum খুব ছোট হলে context switch (এক process থেকে আরেকটিতে যাওয়া) বেড়ে সময় নষ্ট হয়।
   - n টি process ও quantum q হলে পরের পালার জন্য কারও অপেক্ষা (n − 1) × q-এর বেশি নয়।
   - ভালো quantum এমন, যাতে প্রায় 80% CPU burst তার চেয়ে ছোট হয়।

   </blockquote>
   </details>

6. **Which scheduling algorithm always executes a fixed time slice?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 811]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority Scheduling

   answer: b — Round Robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Round Robin।** এই algorithm-এ প্রতিটি process একবারে একটি নির্দিষ্ট মাপের সময় চলে, তারপর পরেরজনের পালা।

   **আগে বেসিকটা বুঝি**

   **Time slice** মানে CPU-র সময়কে কাটা সমান সমান টুকরো। এর আরেক নাম time quantum। OS একটি timer চালু করে দেয়, আর টুকরোটি শেষ হলে timer থেকে একটি **interrupt** (থামার সংকেত) আসে।

   তখন চলন্ত process থেমে লাইনের শেষে যায়। এভাবে কাজের মাঝখানে CPU কেড়ে নেওয়াকে বলে **preemption**।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি algorithm-কে জিজ্ঞেস করুন: "CPU পেলে একটানা কতক্ষণ চলব?"

   | Algorithm | পরের process বাছে কীভাবে | একটানা কতক্ষণ চলে |
   |---|---|---|
   | FCFS | কে আগে এসেছে | কাজ শেষ হওয়া পর্যন্ত |
   | SJF | কার কাজ সবচেয়ে ছোট | কাজ শেষ হওয়া পর্যন্ত |
   | Priority | কার গুরুত্ব বেশি | শেষ পর্যন্ত, বা আরও গুরুত্বপূর্ণ কেউ আসা পর্যন্ত |
   | **Round Robin** | লাইনের সামনে কে | **সর্বোচ্চ একটি time slice** |

   শুধু Round Robin-এর উত্তরেই সময়ের মাপটি আগে থেকে বাঁধা। প্রশ্নে "always" থাকলেও একটি কথা জেনে রাখুন: কোনো process-এর কাজ slice-এর আগেই ফুরোলে সে আগেই CPU ছেড়ে দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) FCFS-এ কেউ 100 ms-এর কাজ আনলে 100 ms-ই একটানা চলবে।
   - (c) SJF ছোট কাজ আগে বাছে, কিন্তু কাজকে টুকরো করে না।
   - (d) Priority Scheduling-এ CPU ছাড়ার কারণ সময় ফুরানো নয়, গুরুত্বের তুলনা।

   **পরীক্ষার জন্য মনে রাখুন**

   - "time slice", "time quantum", "time sharing" শব্দ দেখলেই Round Robin ভাবুন।
   - Slice অনেক বড় হলে RR = FCFS; অনেক ছোট হলে context switch-এর খরচ বেশি।
   - RR সবসময় preemptive; সাধারণ SJF ও FCFS non-preemptive।

   </blockquote>
   </details>

7. **Which scheduling algorithm may cause starvation?** *[Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 816]*  
   (a) Round Robin  
   (b) FCFS  
   (c) Priority  
   (d) Multilevel Queue

   answer: c — Priority  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Priority।** বেশি priority-র process বারবার আগে চলে গেলে কম priority-র process-এর পালা কখনো না-ও আসতে পারে।

   **আগে বেসিকটা বুঝি**

   **Starvation** মানে একটি process চলার জন্য পুরো তৈরি, কিন্তু scheduler (যে CPU ভাগ করে দেয়) প্রতিবার অন্য কাউকে বেছে নেয়। Deadlock-এর সাথে গুলিয়ে ফেলবেন না: deadlock-এ সবাই একে অন্যের জন্য আটকে থাকে, আর starvation-এ অন্যরা দিব্যি চলে, শুধু একজন বঞ্চিত হয়।

   **Priority scheduling**-এ প্রতিটি process-এর সাথে একটি গুরুত্বের সংখ্যা থাকে, আর CPU যায় সবচেয়ে গুরুত্বপূর্ণটির কাছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন process L-এর priority সবচেয়ে কম, সে লাইনে আছে।
   - ধাপ ২: H1 চলছে, সেটি শেষ হওয়ার আগেই H2 এলো, তারপর H3। সবার priority L-এর চেয়ে বেশি।
   - ধাপ ৩: CPU যতবার খালি হয়, ততবার একটি H ঢুকে যায়। এই স্রোত না থামলে L চিরকাল বসে থাকে। এটাই starvation।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Round Robin সবাইকে পালা করে একটু সময় দেয়, তাই কেউ বাদ যায় না।
   - (b) FCFS-এ সামনের সবাই শেষ হলে আপনার পালা আসবেই, কেউ টপকাতে পারে না।
   - (d) Multilevel Queue-তে process-গুলো কয়েকটি আলাদা queue-তে ভাগ থাকে। queue-গুলোর মধ্যে fixed priority থাকলে নিচের queue-ও starvation-এ পড়তে পারে, তাই option-টি পুরোপুরি ভুল নয়। কিন্তু সেখানেও কারণটা ওই priority-ই, এজন্য প্রত্যাশিত উত্তর **Priority**।

   **পরীক্ষার জন্য মনে রাখুন**

   - Starvation সম্ভব: Priority, SJF, SRTF, fixed-priority Multilevel Queue।
   - Starvation নেই: FCFS, Round Robin।
   - সমাধান **aging**: যত অপেক্ষা, তত বেশি priority।
   - Multilevel **Feedback** Queue-তে process এক queue থেকে আরেকটিতে যেতে পারে, তাই অপেক্ষমাণ process-কে ওপরে তুলে starvation ঠেকানো যায়।

   </blockquote>
   </details>

8. **Which scheduling algorithm gives minimum average waiting time** *[Officer (IT) 2026 NPU PreliAna 551], [Officer (IT) 2026 NPU PreliAna 581], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 869]*  
   (a) FCFS  
   (b) Round Robin  
   (c) SJF  
   (d) Priority

   answer: c — SJF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SJF।** ছোট কাজ আগে সারলে পেছনে দাঁড়ানো সবাইকে কম অপেক্ষা করতে হয়, তাই গড় অপেক্ষা সবচেয়ে কম হয়।

   **আগে বেসিকটা বুঝি**

   - **Waiting time**: CPU পাওয়ার জন্য একটি process লাইনে যতক্ষণ বসে থাকে।
   - **Average waiting time**: সবার waiting time যোগ করে process-এর সংখ্যা দিয়ে ভাগ।
   - **SJF** (Shortest Job First): যার **burst time** (মোট CPU সময়ের দরকার) সবচেয়ে কম, সে আগে।

   ফটোকপির দোকানে একজন 200 পাতা আর আপনি 1 পাতা কপি করবেন। আপনাকে আগে ছেড়ে দিলে তাঁর দেরি হয় সামান্য, কিন্তু আপনার অনেক সময় বাঁচে।

   **এবার প্রশ্নটা সমাধান করি**

   দুটি job নিই, A = 10 ms আর B = 2 ms, দুটোই একসাথে এসেছে।

   | ক্রম | A-র অপেক্ষা | B-র অপেক্ষা | গড় |
   |---|---|---|---|
   | A আগে | 0 | 10 | 5 ms |
   | B আগে (SJF) | 2 | 0 | **1 ms** |

   - ধাপ ১: লম্বাটি আগে গেলে ছোটটি 10 ms বসে থাকে।
   - ধাপ ২: ছোটটি আগে গেলে লম্বাটি মাত্র 2 ms বসে।
   - ধাপ ৩: যত job-ই থাকুক, পাশাপাশি দুটির মধ্যে ছোটটিকে আগে আনলে মোট অপেক্ষা কমে। সব সাজিয়ে ফেললে যা দাঁড়ায়, সেটাই SJF।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) FCFS-এ লম্বা job সামনে পড়লে পেছনের সব ছোট job আটকে যায় (convoy effect)।
   - (b) Round Robin সবাইকে ভাগ করে সময় দেয়, তাই দ্রুত সাড়া মেলে, কিন্তু গড় অপেক্ষা সাধারণত SJF-এর চেয়ে বেশি।
   - (d) Priority দেখে গুরুত্ব, কাজের দৈর্ঘ্য নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - একসাথে আসা job-এর জন্য SJF optimal; আলাদা সময়ে এলে তার preemptive রূপ **SRTF** সেরা।
   - অসুবিধা ১: burst time আগে থেকে জানা যায় না, আগের burst দেখে অনুমান করতে হয় (exponential averaging)।
   - অসুবিধা ২: লম্বা job-এর starvation হতে পারে।
   - দ্রুত response চাইলে Round Robin, সবচেয়ে সরল চাইলে FCFS।

   </blockquote>
   </details>

9. **Which one of these is NOT shared by the same process's threads?** *[Officer (IT) 2026 NPU PreliAna 552], [Officer (IT) 2026 NPU PreliAna 581], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 869]*  
   (a) Address Space  
   (b) Stack  
   (c) Message Queue  
   (d) File Descriptor Table

   answer: b — Stack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Stack।** Address space, message queue আর file descriptor table পুরো process-এর, কিন্তু stack প্রতিটি thread-এর নিজের।

   **আগে বেসিকটা বুঝি**

   একটি process-কে একটি বাসা ভাবুন, আর **thread**-গুলোকে সেই বাসার মানুষ। রান্নাঘর, টিভি, ফ্রিজ সবার; কিন্তু প্রত্যেকের নিজের একটি ডায়েরি আছে, যেখানে সে লেখে "এখন কোন কাজ করছি, এরপর কোথায় ফিরব"। এই ডায়েরিটিই **stack**।

   প্রশ্নের চারটি জিনিস কী:

   - **Address space**: process যতগুলো memory address ব্যবহার করতে পারে তার পুরো এলাকা।
   - **Stack**: function call-এর local variable ও return address রাখার জায়গা।
   - **Message queue**: process-এর মধ্যে বার্তা আদান-প্রদানের একটি লাইন, OS-এর দেওয়া resource।
   - **File descriptor table**: process কোন কোন file খুলে রেখেছে তার তালিকা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে **NOT shared** চাওয়া হয়েছে, অর্থাৎ কোনটি thread-দের মধ্যে ভাগ হয় না।
   - ধাপ ২: ভাবুন, "দুটি thread আলাদা function চালালে কোন জিনিসটা একটাই থাকলে গোলমাল হবে?"
   - ধাপ ৩: একটাই stack হলে এক thread-এর return address-এর ওপর আরেকজন লিখে ফেলত। তাই stack আলাদা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Address Space ভাগ করাই thread-এর মূল বৈশিষ্ট্য। আলাদা address space থাকলে সেটি আলাদা process হয়ে যেত।
   - (c) Message Queue process-এর resource, যেকোনো thread সেটি ব্যবহার করতে পারে।
   - (d) File Descriptor Table-ও process-এর। এক thread file খুললে আরেক thread সেটি পড়তে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Shared নয়: **stack, registers, program counter, thread ID**।
   - Shared: code, data, heap, open files, signal-এর ব্যবস্থা, address space।
   - একই process-এর এক thread থেকে আরেকটিতে যাওয়া সস্তা, কারণ address space বদলাতে হয় না।
   - Thread-কে **lightweight process**-ও বলা হয়।

   </blockquote>
   </details>

10. **Which of the following is an appropriate description of throughput in a computer system?** *[Senior Officer (IT) 2025 NPU PreliAna 582], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 881]*  
   (a) The time required to complete one process.  
   (b) The number of processes completed in a unit of time.  
   (c) The total CPU time spent per process.  
   (d) The ratio of busy to idle CPU time.

   answer: b — The number of processes completed in a unit of time.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) The number of processes completed in a unit of time.** অর্থাৎ throughput বলে, নির্দিষ্ট সময়ে system মোট কতগুলো কাজ শেষ করল।

   **আগে বেসিকটা বুঝি**

   একটি বেকারির কথা ভাবুন। "ঘণ্টায় কতটি রুটি বের হয়" হলো **throughput**। আর "একটি রুটি বানাতে কত সময় লাগে" সম্পূর্ণ আলাদা প্রশ্ন।

   Computer-এও তাই। **Process** মানে চলমান program। একটি system যদি 5 সেকেন্ডে 50টি process শেষ করে, তাহলে:

   $$\text{throughput} = \frac{50}{5} = 10 \text{ processes per second}$$

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: throughput-এর একক দেখুন: "প্রতি সেকেন্ডে কতটি"। তাই উত্তরে একটি **সংখ্যা** এবং একটি **সময়ের একক** দুটোই থাকবে।
   - ধাপ ২: (a) ও (c) কেবল সময়ের কথা বলে, (d) বলে অনুপাতের কথা।
   - ধাপ ৩: শুধু (b)-তে "number of processes" এবং "unit of time" দুটোই আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) একটি process শেষ হতে মোট যে সময় লাগে, সেটি **turnaround time**।
   - (c) একটি process যতটুকু CPU সময় নেয়, সেটি **burst time** বা execution time।
   - (d) CPU কতটা ব্যস্ত, তার মাপ **CPU utilization**-এর কাছাকাছি (utilization = মোট সময়ের কত শতাংশ CPU ব্যস্ত)।

   **পরীক্ষার জন্য মনে রাখুন**

   | মাপ | মানে | কোনটা ভালো |
   |---|---|---|
   | CPU utilization | CPU ব্যস্ত থাকার শতাংশ | যত বেশি |
   | Throughput | একক সময়ে শেষ হওয়া process | যত বেশি |
   | Turnaround time | completion − arrival | যত কম |
   | Waiting time | turnaround − burst | যত কম |
   | Response time | প্রথম সাড়া − arrival | যত কম |

   </blockquote>
   </details>

11. **A real-time OS performs pre-emptive priority scheduling for tasks A and B, with A having higher priority. Which of the following is the action that the OS takes?** *[Senior Officer (IT) 2025 NPU PreliAna 581], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 879]*  
   (a) When A is launched during B's execution, B is put into a ready state and A executes.  
   (b) When A is launched during B's execution, B is put into a waiting state and A executes  
   (c) When B is launched during A's execution, A is put into a ready state and B executes.  
   (d) When B is launched during A's execution, A is put into a waiting state and B executes,

   answer: a — When A is launched during B's execution, B is put into a ready state and A executes.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) When A is launched during B's execution, B is put into a ready state and A executes.** বেশি priority-র A এলে OS সাথে সাথে B-কে থামিয়ে A-কে চালায়, আর B তৈরি অবস্থাতেই লাইনে ফিরে যায়।

   **আগে বেসিকটা বুঝি**

   - **Real-time OS**: যে OS-এ জরুরি কাজের সাড়া নির্দিষ্ট সময়ের মধ্যে দিতেই হয়, যেমন গাড়ির airbag।
   - **Preemptive**: চলন্ত task-এর হাত থেকে OS জোর করে CPU নিয়ে নিতে পারে।
   - **Priority**: গুরুত্ব। এখানে A-র গুরুত্ব B-র চেয়ে বেশি।

   একটি task-এর তিনটি প্রধান state (অবস্থা):

   | State | মানে |
   |---|---|
   | Running | এখন CPU-তে চলছে |
   | Ready | সব তৈরি, শুধু CPU পেলেই চলবে |
   | Waiting | I/O বা কোনো ঘটনার অপেক্ষায়, CPU দিলেও চলতে পারবে না |

   **এবার প্রশ্নটা সমাধান করি**

   ![B চলছিল, A এলে A চলে এবং B ready থাকে, A শেষ হলে B আবার চলে](images/operating-system-preemption-a-over-b-0011.svg)
   *হলুদ অংশটি দেখুন: A চলার সময়টুকু B ready state-এ।*

   - ধাপ ১: B চলছে, এমন সময় A এলো।
   - ধাপ ২: A-র priority বেশি এবং scheduling preemptive, তাই B থামে, A চলে।
   - ধাপ ৩: B কোন state-এ গেল? সে কোনো I/O চায়নি, শুধু CPU হারিয়েছে। CPU পেলেই আবার চলবে। তাই সে **ready**, waiting নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) প্রথম অংশ ঠিক, কিন্তু "waiting state" ভুল। Waiting হয় I/O বা ঘটনার জন্য।
   - (c) B-র priority কম, তাই B এসে A-কে থামাতে পারে না।
   - (d) এখানে দুটো ভুল: B এসে A-কে সরাতে পারে না, আর সরালেও state হতো ready।

   **পরীক্ষার জন্য মনে রাখুন**

   - Running → Ready: preemption বা time quantum শেষ।
   - Running → Waiting: I/O বা event চাওয়া।
   - Waiting → Ready: I/O শেষ। Waiting থেকে সরাসরি Running হয় না।
   - Real-time OS-এ preemptive priority scheduling-ই বেশি ব্যবহৃত হয়।

   </blockquote>
   </details>

12. **In a First-Come-First-Serve (FCFS) scheduling algorithm, which of the following is the correct combination of waiting times (in ms) for four processes P1–P4 having arrival and burst times as given?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 879]*  
   (a) 0, 2, 4, 5  
   (b) 0, 4, 6, 14  
   (c) 0, 6, 8, 9  
   (d) 0, 8, 10, 11

   answer: a — 0, 2, 4, 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 0, 2, 4, 5।** এটি বইয়ের দেওয়া উত্তর; মূল প্রশ্নের arrival ও burst time-এর table এখানে ছাপা হয়নি, তাই সংখ্যাগুলো সরাসরি মিলিয়ে দেখা যায় না। নিয়মটা শিখে রাখলে table পেলেই আপনি নিজে বের করতে পারবেন।

   **আগে বেসিকটা বুঝি**

   - **FCFS**: যে process আগে আসে, সে আগে CPU পায় এবং কাজ শেষ করে তবে ছাড়ে।
   - **Arrival time**: process কখন লাইনে এলো।
   - **Burst time**: তার কতটুকু CPU সময় লাগবে।
   - **Waiting time**: আসার পর থেকে CPU পাওয়া পর্যন্ত বসে থাকার সময়।

   প্রতিটি process-এর জন্য তিনটি ছোট হিসাব:

   - শুরু = নিজের arrival আর আগেরজনের শেষ, এই দুটির মধ্যে যেটি পরে।
   - শেষ = শুরু + burst।
   - Waiting = শুরু − arrival।

   **এবার প্রশ্নটা সমাধান করি**

   নিয়মটি দেখাতে আমি নিজে একটি উদাহরণ ধরলাম (এটি পরীক্ষার আসল table নয়, তবে একই উত্তর দেয়):

   | Process | Arrival | Burst | শুরু | শেষ | Waiting |
   |---|---|---|---|---|---|
   | P1 | 0 | 3 | 0 | 3 | 0 − 0 = **0** |
   | P2 | 1 | 3 | 3 | 6 | 3 − 1 = **2** |
   | P3 | 2 | 2 | 6 | 8 | 6 − 2 = **4** |
   | P4 | 3 | 1 | 8 | 9 | 8 − 3 = **5** |

   - ধাপ ১: P1 আসামাত্র CPU পায়, তাই প্রথম সংখ্যা 0। চারটি option-ই এজন্য 0 দিয়ে শুরু।
   - ধাপ ২: পরের প্রত্যেকে আগেরজনের শেষ থেকে শুরু করে, আর নিজের arrival বাদ দিলে waiting পাওয়া যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 0, 4, 6, 14 অন্য কোনো table-এর জন্য ঠিক হতে পারত; মূল table ছাড়া কোন ভুলে এটি আসে তা বলা যায় না।
   - (c) 0, 6, 8, 9 সম্পর্কেও একই কথা। সাধারণ ভুল হলো arrival বাদ না দিয়ে শুরুর সময়কেই waiting ধরা। ওপরের উদাহরণে তা করলে আসত 0, 3, 6, 8।
   - (d) 0, 8, 10, 11 হতে হলে P2-কে আসার পর 8 ms বসে থাকতে হতো, বইয়ের উত্তরে তা 2 ms।

   **পরীক্ষার জন্য মনে রাখুন**

   - FCFS non-preemptive, আর এতে starvation নেই।
   - Waiting = turnaround − burst; turnaround = completion − arrival।
   - সবাই 0-তে এলে waiting = আগের সবার burst-এর যোগফল।
   - Arrival আলাদা হলে arrival বিয়োগ করতে ভুলবেন না।

   </blockquote>
   </details>

13. **Process control block includes:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 857]*  
   (a) Process ID  
   (b) Process state  
   (c) program counter  
   (d) all of the above

   answer: d — all of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) all of the above।** Process ID, process state আর program counter, তিনটিই process control block-এ লেখা থাকে।

   **আগে বেসিকটা বুঝি**

   **Process Control Block (PCB)** হলো OS-এর রাখা একটি তথ্যের খাতা, প্রতিটি process-এর জন্য একটি করে। রোগীর ফাইলের মতো: নাম, এখনকার অবস্থা, চিকিৎসা কোথায় থেমেছে, সব এক জায়গায়।

   খাতাটি লাগে কেন? CPU একটি process থামিয়ে আরেকটি চালায়। পরে প্রথমটিকে ঠিক আগের জায়গা থেকে চালাতে হলে কোথাও লিখে রাখতে হবে সে কোথায় ছিল। এই থামানো-চালানোর কাজকে বলে **context switch**।

   ![PCB-র ঘরগুলো: process state, process ID, program counter, CPU registers, memory, scheduling ও accounting information](images/operating-system-pcb-fields.webp)
   *প্রথম তিনটি ঘর দেখুন, প্রশ্নের তিনটি option-ই সেখানে আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Process ID** লাগে চেনার জন্য। প্রতিটি process-এর নম্বর আলাদা। তাই (a) থাকে।
   - ধাপ ২: **Process state** লাগে জানতে সে এখন ready, running নাকি waiting। তাই (b) থাকে।
   - ধাপ ৩: **Program counter** বলে পরের কোন instruction চালাতে হবে। এটি না রাখলে process আবার শুরু থেকে চলত। তাই (c)-ও থাকে।
   - ধাপ ৪: তিনটিই ঠিক, কাজেই উত্তর (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Process ID সত্যিই থাকে, কিন্তু একা এটি পুরো উত্তর নয়।
   - (b) Process state-ও শুধু একটি ঘর।
   - (c) Program counter-ও শুধু একটি ঘর।

   **পরীক্ষার জন্য মনে রাখুন**

   - PCB-তে আরও থাকে: CPU registers, priority ও scheduling-এর তথ্য, memory-র তথ্য (যেমন page table), open files, CPU ব্যবহারের হিসাব।
   - PCB-র আরেক নাম **task control block**।
   - সব process-এর হিসাব মিলে তৈরি হয় **process table**।
   - Context switch = পুরোনো process-এর তথ্য তার PCB-তে save, নতুনটির তথ্য তার PCB থেকে load। এ সময় আসল কোনো কাজ হয় না, তাই এটি overhead।

   </blockquote>
   </details>

14. **A zombie process in Unix is:** *[49th Special BCS NPU PreliAna 580], [49th Special BCS NPU PreliAna 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) a process whose parent has not acknowledged its exit status  
   (b) a process waiting for I/O  
   (c) a process stuck in deadlock  
   (d) a process in an infinite loop

   answer: a — a process whose parent has not acknowledged its exit status  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) a process whose parent has not acknowledged its exit status।** Zombie process-এর কাজ শেষ, কিন্তু তার parent এখনো সেই শেষ হওয়ার খবরটি নেয়নি।

   **আগে বেসিকটা বুঝি**

   - Unix-এ একটি process আরেকটি process বানায়। যে বানায় সে **parent**, যাকে বানানো হয় সে **child**।
   - Child শেষ হলে একটি সংখ্যা রেখে যায়, যা বলে কাজ ঠিকমতো হয়েছে কি না। এটিই **exit status**।
   - **Process table** হলো OS-এর তালিকা, যেখানে সব process-এর নাম-নম্বর লেখা।
   - Parent `wait()` ডেকে child-এর exit status বুঝে নেয়।

   পরীক্ষার হলে খাতা জমা দেওয়ার মতো: লেখা শেষ, কিন্তু স্যার খাতা বুঝে না নেওয়া পর্যন্ত আপনার নাম তালিকায় ঝুলে থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   ![child exit করার পর থেকে parent wait ডাকা পর্যন্ত সময়টুকু zombie](images/operating-system-zombie-timeline-0014.svg)
   *লাল অংশটিই zombie অবস্থা।*

   - ধাপ ১: child `exit()` করল। তার memory ছেড়ে দেওয়া হলো।
   - ধাপ ২: কিন্তু PID আর exit status OS রেখে দিল, কারণ parent চাইতে পারে।
   - ধাপ ৩: parent `wait()` না ডাকা পর্যন্ত ওই entry থেকে যায়। মরে গেছে অথচ তালিকায় আছে, তাই নাম zombie।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) I/O-র অপেক্ষায় থাকা process জীবিত, তার state হলো waiting বা blocked।
   - (c) Deadlock-এ আটকানো process-ও জীবিত, শুধু resource পাচ্ছে না।
   - (d) Infinite loop-এর process তো CPU-ই খেয়ে চলেছে, সে মোটেও শেষ হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - Zombie = child শেষ, parent `wait()` ডাকেনি। `ps`-এ state `Z`, লেখা থাকে `<defunct>`।
   - Orphan = parent আগে শেষ, child চলছে। `init` বা `systemd` (PID 1) তাকে দত্তক নেয়।
   - Zombie CPU খায় না, কিন্তু process table-এর জায়গা দখল করে। টেবিল ভরে গেলে নতুন process বানানো যায় না।
   - এড়াতে: `wait()` বা `waitpid()` ডাকা, অথবা `SIGCHLD`-কে `SIG_IGN` করে দেওয়া।

   </blockquote>
   </details>

15. **A process needs I/O operations, it switches to _____** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) Ready  
   (b) Running  
   (c) Waiting (Blocked)  
   (d) Terminated

   answer: c — Waiting (Blocked)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Waiting (Blocked)।** I/O শেষ না হওয়া পর্যন্ত process আর এগোতে পারে না, তাই OS তাকে অপেক্ষার state-এ পাঠিয়ে CPU অন্যকে দেয়।

   **আগে বেসিকটা বুঝি**

   **I/O** মানে input/output: disk থেকে file পড়া, keyboard থেকে লেখা নেওয়া, network-এ কিছু পাঠানো। এগুলো CPU-র তুলনায় ভীষণ ধীর।

   একটি process জীবনে কয়েকটি state পার হয়:

   - **New**: সবে তৈরি হচ্ছে।
   - **Ready**: তৈরি, শুধু CPU পাওয়া বাকি।
   - **Running**: CPU-তে চলছে।
   - **Waiting / Blocked**: অন্য কিছুর জন্য আটকে আছে।
   - **Terminated**: শেষ।

   ![New থেকে Ready, Ready থেকে Running, Running থেকে Blocked, Blocked থেকে Ready, Running থেকে Exit](images/operating-system-five-state-process-model.webp)
   *Running থেকে নিচের Blocked-এ যাওয়া "Event Wait" তীরটিই এই প্রশ্নের উত্তর।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: process চলতে চলতে বলল, "disk থেকে এই file-টা দাও"। তখন সে running।
   - ধাপ ২: file আসার আগে তার করার কিছু নেই। CPU ধরে রাখলে CPU বেকার বসে থাকবে।
   - ধাপ ৩: তাই OS তাকে **waiting** state-এ পাঠিয়ে আরেকটি ready process চালায়।
   - ধাপ ৪: file এসে গেলে device একটি interrupt পাঠায়, আর process যায় **ready**-তে। সেখান থেকে পালা এলে আবার running।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Ready মানে CPU ছাড়া আর কিছুর অভাব নেই। এর তো I/O-র ফল দরকার।
   - (b) Running আগে ছিল, I/O চাওয়ার পর আর থাকতে পারে না।
   - (d) Terminated হয় সব কাজ শেষ হলে। I/O-র পরে এর কাজ বাকি আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Running → Waiting: I/O বা event চাইলে।
   - Waiting → **Ready** (সরাসরি Running নয়): I/O শেষ হলে।
   - Running → Ready: time quantum শেষ বা preemption।
   - Ready → Running: short-term scheduler বাছে, dispatcher CPU দেয়।

   </blockquote>
   </details>

16. **Consider the following processes (all arriving at time 0) with their burst times and priorities. Using non-preemptive priority scheduling (lower number = higher priority), what is the average turnaround time (TAT)?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 887]*
   | Process | Burst Time (BT) | Priority |
   |---|---|---|
   | P1 | 10 | 3 |
   | P2 | 1 | 1 |
   | P3 | 2 | 4 |
   | P4 | 1 | 5 |
   | P5 | 5 | 2 |

   (a) 10  
   (b) 8.6  
   (c) 12  
   (d) 9.2

   answer: c — 12  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 12।** Priority-র ক্রমে চালালে পাঁচটি process শেষ হয় 1, 6, 16, 18 ও 19 সময়ে, আর এদের গড় 12।

   **আগে বেসিকটা বুঝি**

   Table-এর তিনটি তথ্য:

   - **Burst Time**: process-টির কতটুকু CPU সময় লাগবে।
   - **Priority**: গুরুত্ব। প্রশ্নে বলা আছে ছোট সংখ্যা = বেশি গুরুত্ব, তাই 1 সবার আগে।
   - সবার arrival 0, মানে সবাই শুরু থেকেই হাজির।

   **Non-preemptive** মানে একবার CPU পেলে process কাজ শেষ করে তবেই ছাড়ে।

   **Turnaround time (TAT)** মানে আসা থেকে শেষ হওয়া পর্যন্ত মোট সময়, অর্থাৎ completion − arrival। Arrival 0 বলে এখানে TAT = শেষ হওয়ার সময়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: priority অনুযায়ী সাজাই: P2 (1), P5 (2), P1 (3), P3 (4), P4 (5)।
   - ধাপ ২: পরপর বসাই।

   ![Gantt chart: P2 0-1, P5 1-6, P1 6-16, P3 16-18, P4 18-19](images/operating-system-priority-gantt-0016.svg)
   *প্রতিটি box-এর ডান মাথার সংখ্যাটি লিখে নিলেই TAT পেয়ে যাবেন।*

   | Process | Burst | শেষ হয় | TAT |
   |---|---|---|---|
   | P2 | 1 | 0 + 1 = 1 | 1 |
   | P5 | 5 | 1 + 5 = 6 | 6 |
   | P1 | 10 | 6 + 10 = 16 | 16 |
   | P3 | 2 | 16 + 2 = 18 | 18 |
   | P4 | 1 | 18 + 1 = 19 | 19 |

   - ধাপ ৩: গড় করি।

   $$\frac{1+6+16+18+19}{5} = \frac{60}{5} = 12$$

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 10 হতে হলে মোট TAT 50 লাগত, কিন্তু মোট 60।
   - (b) 8.6 হতে মোট 43 লাগত। Waiting time-এর গড়ের (8.2) কাছাকাছি বলে এটি বিভ্রান্ত করতে পারে।
   - (d) 9.2 হতে মোট 46 লাগত, কোনো process বাদ পড়লে বা যোগে ভুল হলে এমন সংখ্যা আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Waiting time = TAT − burst। এখানে 0, 1, 6, 16, 18; গড় 41/5 = **8.2**।
   - শেষ process-এর completion = সব burst-এর যোগফল (19), যদি CPU মাঝে ফাঁকা না থাকে। এটি দিয়ে নিজের Gantt chart মিলিয়ে নিন।
   - প্রশ্নে "lower number = higher priority" নাকি উল্টো, আগে সেটা দেখুন।
   - TAT আর waiting time গুলিয়ে ফেলা এই ধরনের প্রশ্নের সবচেয়ে সাধারণ ভুল।

   </blockquote>
   </details>

17. **c) CPU Scheduling কি? ২টি CPU Scheduling algorithm এর নাম লিখুন।** *[Titas Gas Sub-Assistant Engineer 24.05.2024 CMPCT 449 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: CPU scheduling হলো OS-এর সেই কাজ, যা ঠিক করে অপেক্ষমাণ process-গুলোর মধ্যে কে এবার CPU পাবে। দুটি algorithm: FCFS এবং Round Robin।** এটি লিখিত প্রশ্ন, তাই কোনো option নেই।

   **আগে বেসিকটা বুঝি**

   - **Process** মানে চলমান একটি program।
   - একটি CPU core একবারে একটি process-ই চালাতে পারে, অথচ চলতে চায় অনেকগুলো।
   - যারা চলার জন্য তৈরি, তারা একটি লাইনে দাঁড়ায়। এই লাইনের নাম **ready queue**।
   - **CPU scheduler** (আরেক নাম short-term scheduler) সেই লাইন থেকে একজনকে বেছে নেয়, আর **dispatcher** তার হাতে CPU তুলে দেয়।

   ![P1, P2, P3 ready queue-তে, scheduler একটিকে বেছে CPU-তে পাঠায়](images/operating-system-ready-queue-scheduler-cpu.webp)
   *মাঝের scheduler-ই ঠিক করে কে আগে যাবে।*

   **এবার প্রশ্নটা সমাধান করি**

   পরীক্ষার খাতায় তিন ভাগে লিখুন:

   - ধাপ ১, সংজ্ঞা: ready queue থেকে কোন process-কে CPU দেওয়া হবে, সেই সিদ্ধান্ত নেওয়ার প্রক্রিয়াই CPU scheduling।
   - ধাপ ২, উদ্দেশ্য: CPU-কে ব্যস্ত রাখা, আর process-গুলোর অপেক্ষার সময় কমানো।
   - ধাপ ৩, দুটি algorithm:
     - **FCFS** (First Come First Served): যে আগে আসে সে আগে চলে, শেষ না হওয়া পর্যন্ত ছাড়ে না। সরল, কিন্তু লম্বা কাজের পেছনে ছোট কাজ আটকে যায়।
     - **Round Robin**: প্রত্যেকে ছোট একটি নির্দিষ্ট সময় (time quantum) পায়, কাজ বাকি থাকলে লাইনের শেষে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Algorithm | চলন্ত process থামানো যায়? | মূল কথা |
   |---|---|---|
   | FCFS | না | convoy effect |
   | SJF | না | গড় অপেক্ষা সবচেয়ে কম |
   | SRTF | হ্যাঁ | SJF-এর preemptive রূপ |
   | Priority | দুভাবেই হয় | starvation, সমাধান aging |
   | Round Robin | হ্যাঁ | time quantum, সবাই পালা পায় |

   - Scheduling বিচার করার মাপ: CPU utilization, throughput, turnaround time, waiting time, response time।

   </blockquote>
   </details>

18. **Which scheduling algorithm may cause starvation? [ কোন শিডিউলিং অ্যালগরিদমে স্টারভেশন (Starvation) হতে পারে? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 350 (ET: ANZA)]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Priority Scheduling  
   (d) FIFO

   answer: c — Priority Scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Priority Scheduling।** বেশি priority-র process আসতেই থাকলে কম priority-র process CPU-র পালা না পেয়ে বসে থাকে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের "স্টারভেশন" মানে অনাহার। একটি process চলতে সম্পূর্ণ প্রস্তুত, অথচ CPU বারবার অন্যদের কাছে চলে যায়। এর আরেক নাম **indefinite blocking**, অর্থাৎ কতদিন আটকে থাকবে তার ঠিক নেই।

   রাস্তার মোড়ে ভাবুন, VIP গাড়ি এলেই আপনাকে থামিয়ে তাদের ছেড়ে দেওয়া হয়। VIP গাড়ির স্রোত না থামলে আপনি মোড়েই দাঁড়িয়ে থাকবেন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চারটি option-এ কে কীসের ভিত্তিতে পরের process বাছে দেখুন। FCFS ও FIFO: আসার ক্রম। Round Robin: পালা। Priority: গুরুত্ব।
   - ধাপ ২: আসার ক্রম আর পালা এমন জিনিস, যেখানে সময় গেলে আপনার অবস্থান এগোয়।
   - ধাপ ৩: কিন্তু গুরুত্ব সময়ের সাথে নিজে থেকে বাড়ে না। তাই পরে আসা বেশি গুরুত্বের process আপনাকে টপকাতেই থাকে। Starvation এখানেই।
   - ধাপ ৪: গুরুত্বটাকেই অপেক্ষার সাথে বাড়িয়ে দিলে সমস্যা মেটে। এর নাম **aging**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) FCFS-এ দেরি হয়, এমনকি লম্বা job-এর পেছনে অনেক দেরি হয় (convoy effect), কিন্তু পালা আসে।
   - (b) Round Robin-এ প্রতি চক্করে সবাই একটি time quantum পায়।
   - (d) FIFO (First In First Out) আসলে FCFS-এরই আরেক নাম। একই জিনিস দুই option-এ থাকলে সাধারণত কোনোটিই উত্তর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Starvation-এর তালিকা: Priority, SJF, SRTF, fixed-priority Multilevel Queue।
   - FCFS, FIFO, Round Robin: starvation নেই।
   - Aging = অপেক্ষার সাথে priority বাড়ানো।
   - Starvation আর deadlock এক নয়: deadlock-এ কয়েকজন একে অন্যের resource-এর অপেক্ষায় আটকে থাকে।

   </blockquote>
   </details>

19. **Which of the following scheduling algorithm is non preemptive?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 37 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 552], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   (a) Shortest Job First  
   (b) FCFS  
   (c) Rounf Robin  
   (d) Priority Scheduling

   answer: b — FCFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) FCFS।** FCFS-এ process একবার CPU পেলে তাকে কেউ মাঝপথে সরায় না, আর এর অন্য কোনো রূপও নেই।

   **আগে বেসিকটা বুঝি**

   - **Preemptive** algorithm: OS চলন্ত process-কে মাঝখানে থামিয়ে CPU অন্যকে দিতে পারে। যেমন শিক্ষক বললেন, "সময় শেষ, এবার পরেরজন"।
   - **Non-preemptive** algorithm: process নিজে শেষ না করলে বা I/O-র জন্য না থামলে CPU তারই। যেমন ব্যাংকের কাউন্টারে একজনের কাজ পুরো সেরে তবে পরেরজন।

   **FCFS** (First Come First Served) ঠিক ব্যাংকের লাইন: আগে এলে আগে, এবং পুরোটা।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি option-এর কোন কোন রূপ আছে দেখি:

   | Algorithm | Non-preemptive রূপ | Preemptive রূপ |
   |---|---|---|
   | FCFS | আছে | নেই |
   | Shortest Job First | আছে (সাধারণ SJF) | আছে (SRTF) |
   | Round Robin | নেই | আছে |
   | Priority | আছে | আছে |

   শুধু FCFS-ই সবসময় non-preemptive, তাই এটিই সবচেয়ে নিরাপদ উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Shortest Job First-এর সাধারণ রূপটিও non-preemptive, তাই প্রশ্নটি একটু অস্পষ্ট। কিন্তু এর preemptive রূপ (SRTF) আছে বলে "সবসময় non-preemptive" বলা যায় না।
   - (c) Round Robin সময় ফুরোলেই process থামায়, তাই এটি সবসময় preemptive। (প্রশ্নে বানানটি "Rounf" ছাপা হয়েছে।)
   - (d) Priority Scheduling দুভাবেই হতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - সবসময় non-preemptive: **FCFS**।
   - সবসময় preemptive: **Round Robin, SRTF**।
   - Option-এ FCFS ও SJF দুটোই থাকলে আর একটিই বাছতে হলে FCFS নিন।
   - FCFS-এর দুর্বলতা convoy effect: লম্বা কাজের পেছনে ছোট কাজের ভিড়।

   </blockquote>
   </details>

20. **Time during which a job is processed by the Computer is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 56 (ET: N/A)]*  
   (ক) Delay time  
   (খ) Real time  
   (গ) Execution time  
   (ঘ) Process time

   answer: গ — Execution time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) Execution time।** Computer যতক্ষণ সত্যি সত্যি একটি job-এর কাজ করছে, সেই সময়টুকুর নাম execution time।

   **আগে বেসিকটা বুঝি**

   **Job** মানে computer-কে করতে দেওয়া একটি কাজ। কিন্তু job জমা দিলেই সাথে সাথে কাজ শুরু হয় না। দর্জির দোকানে কাপড় দেওয়ার মতো: কাপড় কিছুদিন তাকে পড়ে থাকে, তারপর সেলাই হয়।

   - তাকে পড়ে থাকার সময় = waiting বা delay।
   - আসল সেলাইয়ের সময় = **execution time**।

   "Execute" মানে চালানো বা সম্পাদন করা, তাই execution time হলো job-টি চলার সময়। CPU scheduling-এ একেই **burst time** বলা হয়।

   **মনে রাখার সহজ উপায়**

   ধরুন একটি job 10:00-এ জমা পড়ল, 10:05-এ চলা শুরু করল, আর 10:08-এ শেষ হলো (মাঝে থামেনি)।

   - 10:00 থেকে 10:05, এই 5 মিনিট অপেক্ষা (delay)।
   - 10:05 থেকে 10:08, এই 3 মিনিট **execution time**। প্রশ্নের "job is processed by the computer" এই অংশকেই বোঝায়।
   - 10:00 থেকে 10:08, পুরো 8 মিনিট turnaround time।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Delay time হলো আটকে বা বসে থাকার সময়, তখন কাজ হচ্ছে না।
   - (খ) Real time দিয়ে বোঝায় ঘড়ির আসল সময়, অথবা এমন system যাকে নির্দিষ্ট সময়ের মধ্যে সাড়া দিতেই হয়।
   - (ঘ) Process time শুনতে ঠিক মনে হয়, কিন্তু এই সংজ্ঞার প্রচলিত নাম execution time।

   **পরীক্ষার জন্য মনে রাখুন**

   - Execution time = run time = burst time (CPU scheduling-এর ভাষায়)।
   - Turnaround time = completion − arrival।
   - Waiting time = turnaround − burst।
   - Response time = জমা দেওয়া থেকে প্রথম সাড়া পর্যন্ত সময়।

   </blockquote>
   </details>

21. **In Unix operating system, which system call is used for creating a new process?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 126 (ET: N/A)]*  
   a) Exec()  
   b) Create Process ()  
   c) Fork ()  
   d) None of them

   answer: c — Fork ()  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Fork ()।** Unix-এ `fork()` ডাকলে চলমান process-এর একটি নকল তৈরি হয়, আর সেটিই নতুন process।

   **আগে বেসিকটা বুঝি**

   - **System call** মানে program-এর তরফ থেকে OS-এর কাছে অনুরোধ, "এই কাজটা আমার হয়ে করে দাও"। নতুন process বানানো এমনই একটি কাজ।
   - যে process `fork()` ডাকে সে **parent**, যেটি জন্ম নেয় সে **child**।
   - **PID** হলো প্রতিটি process-এর আলাদা নম্বর।

   Fork মানে কাঁটাচামচ বা রাস্তার দুই ভাগ হয়ে যাওয়া। এক রাস্তা ধরে এসে এখান থেকে দুটি পথ।

   ![PID 100-এর parent fork() ডাকলে parent পায় 101, child পায় 0](images/operating-system-fork-parent-child-0021.svg)
   *একই `fork()` থেকে দুজন দুটি আলাদা মান পায়।*

   **এবার প্রশ্নটা সমাধান করি**

   ```c
   pid_t pid = fork();
   if (pid == 0)      printf("child\n");
   else if (pid > 0)  printf("parent\n");
   ```

   - ধাপ ১: `fork()`-এর পরের line থেকে parent ও child দুজনেই চলতে থাকে।
   - ধাপ ২: child পায় **0**, তাই সে `child` ছাপে।
   - ধাপ ৩: parent পায় child-এর PID (ধনাত্মক সংখ্যা), তাই সে `parent` ছাপে।
   - ধাপ ৪: process বানানো না গেলে parent পায় **−1**, নতুন কেউ জন্মায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `exec()` নতুন process বানায় না। সে বর্তমান process-এর ভেতরের program বদলে আরেকটি program বসায়, PID একই থাকে।
   - (b) `CreateProcess()` আছে **Windows**-এ, Unix-এ নয়।
   - (d) `fork()` ঠিক উত্তর, তাই "None of them" খাটে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `fork()` ফেরত দেয়: child-এ 0, parent-এ child-এর PID, ব্যর্থ হলে −1।
   - পরপর n বার শর্ত ছাড়া `fork()` ডাকলে মোট process **2^n**, নতুন child 2^n − 1।
   - Shell-এ command চালানোর চেনা ধারা: `fork()` করে child, child-এ `exec()`, parent-এ `wait()`।
   - `getpid()` নিজের PID, `getppid()` parent-এর PID দেয়।

   </blockquote>
   </details>

22. **Which of the following Process scheduling algorithm is highly improbable to be implemented?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 938]*  
   (a) FCFS Scheduling  
   (b) Priority Scheduling  
   (c) Shortest Job First Scheduling  
   (d) None of the above

   answer: c — Shortest Job First Scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Shortest Job First Scheduling।** কোন process কতক্ষণ CPU নেবে তা আগে থেকে জানা যায় না, তাই খাঁটি SJF বাস্তবে বানানো প্রায় অসম্ভব।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের "highly improbable to be implemented" মানে "বাস্তবে তৈরি করার সম্ভাবনা খুব কম"।

   যেকোনো algorithm চালাতে OS-এর কিছু তথ্য লাগে। আসল প্রশ্ন হলো, তথ্যটি OS-এর হাতে আছে কি না।

   **CPU burst** মানে একটি process একবারে একটানা যতক্ষণ CPU ব্যবহার করবে। SJF-কে জানতে হয় কার **পরের** burst সবচেয়ে ছোট। এ যেন ডাক্তারের চেম্বারে রোগী ঢোকার আগেই বলে দেওয়া, কার কত মিনিট লাগবে।

   **এবার প্রশ্নটা সমাধান করি**

   | Algorithm | কোন তথ্য লাগে | OS জানে? |
   |---|---|---|
   | FCFS | কে আগে এসেছে | হ্যাঁ |
   | Priority | প্রতিটি process-এর priority সংখ্যা | হ্যাঁ |
   | SJF | ভবিষ্যতে কতক্ষণ চলবে | **না** |

   তাহলে SJF শেখানো হয় কেন? কারণ এটি গড় অপেক্ষার সময় সবচেয়ে কম দেয়, তাই অন্য algorithm মাপার আদর্শ। বাস্তবে OS আগের burst দেখে পরেরটি **অনুমান** করতে পারে:

   $$\tau_{n+1} = \alpha t_n + (1-\alpha)\tau_n$$

   এখানে $t_n$ হলো শেষবারের আসল burst, $\tau_n$ শেষবারের অনুমান, আর $\alpha$ (0 থেকে 1) বলে কোনটিকে কত গুরুত্ব দেব। যেমন $\alpha = 0.5$, আসল 6, অনুমান 10 হলে নতুন অনুমান = 0.5 × 6 + 0.5 × 10 = 8।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) FCFS বানাতে একটি সাধারণ FIFO queue-ই যথেষ্ট।
   - (b) Priority Scheduling-এ শুধু প্রতিটি process-এর সাথে একটি সংখ্যা রাখলেই চলে।
   - (d) None of the above হয় না, কারণ SJF-ই সেই অবাস্তব algorithm।

   **পরীক্ষার জন্য মনে রাখুন**

   - SJF: optimal গড় waiting time, কিন্তু burst আগে জানা যায় না।
   - অনুমানের পদ্ধতি: **exponential averaging**।
   - SJF-এর preemptive রূপ SRTF; দুটিতেই লম্বা job-এর starvation হতে পারে।
   - Batch system-এ user সময়ের সীমা বলে দিলে SJF-এর কাছাকাছি কিছু করা যায়।

   </blockquote>
   </details>

23. **Which one of the following statements is true with respect to Printer Daemon process?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 930]*  
   (a) The printer daemon of Operating System runs in kernel mode.  
   (b) Jobs in the printer daemon queue cannot be removed once inserted.  
   (c) Printer daemon application runs only when it is printing.  
   (d) Printer daemon runs as a service in Operating System

   answer: d — Printer daemon runs as a service in Operating System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Printer daemon runs as a service in Operating System।** Printer daemon পেছনে চুপচাপ চলতে থাকা একটি service, যে print-এর কাজ এলেই তা সামলায়।

   **আগে বেসিকটা বুঝি**

   - **Daemon** মানে এমন program, যা background-এ চলে। তার কোনো window নেই, কেউ তার সামনে বসে থাকে না। Windows-এ একই জিনিসকে বলে **service**।
   - **Spool** মানে disk-এর একটি জায়গা, যেখানে print-এর কাজগুলো লাইনে জমা থাকে। Printer ধীর, তাই সরাসরি না পাঠিয়ে আগে এখানে রাখা হয়।

   Printer daemon যেন ফটোকপির দোকানের কর্মচারী। কাগজ জমা পড়লে একটির পর একটি ছাপে, আর কাজ না থাকলেও দোকানে বসে থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি Print চাপলেন। কাজটি গেল spool queue-তে।
   - ধাপ ২: Printer daemon (Unix-এ যেমন `lpd`) queue দেখে কাজটি printer-এ পাঠাল।
   - ধাপ ৩: আপনি ততক্ষণে অন্য কাজ করছেন। অর্থাৎ daemon সবাইকে পেছন থেকে সেবা দিচ্ছে, এটাই service।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Daemon সাধারণ process-এর মতো **user mode**-এ চলে। Kernel mode হলো OS-এর মূল অংশের বিশেষ ক্ষমতার অবস্থা, দরকার হলে daemon system call দিয়ে kernel-কে অনুরোধ করে।
   - (b) Queue থেকে কাজ বাদ দেওয়া যায়, যেমন `lprm` command দিয়ে।
   - (c) `lpd` সাধারণত computer চালু হওয়ার সময়ই শুরু হয় এবং নতুন কাজের অপেক্ষায় চলতেই থাকে, ছাপা না হলেও।

   **পরীক্ষার জন্য মনে রাখুন**

   - Daemon = background service process।
   - Unix/Linux-এ daemon-এর নামের শেষে সাধারণত **d** থাকে: `lpd`, `sshd`, `httpd`, `crond`।
   - Spooling-এর সবচেয়ে চেনা উদাহরণ print queue।
   - `lpr` কাজ পাঠায়, `lpq` queue দেখায়, `lprm` কাজ বাদ দেয়।

   </blockquote>
   </details>

24. **A job which is schedule to run periodically at fixed times or intervals is known as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 99 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 924]*  
   (a) Batch Job  
   (b) Cron job  
   (c) Shell Script  
   (d) None of the above

   answer: b — Cron job  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Cron job।** নির্দিষ্ট সময়ে বা নির্দিষ্ট সময় পরপর নিজে নিজে চলার জন্য ঠিক করে রাখা কাজকেই cron job বলে।

   **আগে বেসিকটা বুঝি**

   মোবাইলে যেমন প্রতিদিন ভোর 6টার alarm একবার দিয়ে রাখলেই চলে, Unix/Linux-এ তেমন ব্যবস্থার নাম **cron**। এটি একটি daemon, মানে পেছনে সবসময় চলতে থাকা program। প্রতি মিনিটে সে দেখে, এখন কোনো কাজের সময় হলো কি না।

   কাজের তালিকাটি যে file-এ থাকে তার নাম **crontab** (cron table)। প্রতি line-এ পাঁচটি সময়ের ঘর, তারপর command।

   **এবার প্রশ্নটা সমাধান করি**

   একটি line ভেঙে দেখি:

   ```text
   30 2 * * * /home/user/backup.sh
   ```

   | ঘর | মান | মানে |
   |---|---|---|
   | minute (0-59) | 30 | 30 মিনিটে |
   | hour (0-23) | 2 | রাত 2টায় |
   | day of month (1-31) | * | প্রতিদিন |
   | month (1-12) | * | প্রতি মাসে |
   | day of week (0-7) | * | যেকোনো বারে |

   অর্থাৎ প্রতি রাতে 02:30-এ backup চলবে। প্রশ্নের "run periodically at fixed times or intervals" ঠিক এটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Batch Job মানে একগুচ্ছ কাজ, যা মানুষের হস্তক্ষেপ ছাড়া একসাথে চলে। কিন্তু নির্দিষ্ট সময় পরপর চলতেই হবে এমন কথা নেই।
   - (c) Shell Script হলো command লেখা একটি file। কেউ চালালে তবেই চলে। Cron চাইলে সেটিকে চালাতে পারে।
   - (d) None of the above নয়, কারণ (b) হুবহু মিলে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ঘরের ক্রম: minute, hour, day of month, month, day of week।
   - Day of week-এ 0 আর 7 দুটোই Sunday।
   - `*` মানে "প্রতিটি"; minute-এর ঘরে `*/5` মানে প্রতি 5 মিনিটে।
   - `crontab -e` বদলানো, `-l` দেখা, `-r` মুছে ফেলা।
   - `at` কাজ চালায় **একবার**, cron চালায় **বারবার**। Windows-এর বিকল্প Task Scheduler।

   </blockquote>
   </details>

25. **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)]*  
   a) Share the same address space  
   b) Simultaneous access to multiple application  
   c) Low cost communication  
   d) Difficulty in managing concurrency

   answer: d — Difficulty in managing concurrency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Difficulty in managing concurrency।** অনেক thread একই data নিয়ে একসাথে কাজ করলে তাদের সামলানোই কঠিন হয়ে পড়ে, এটিই multithreading-এর অসুবিধা।

   **আগে বেসিকটা বুঝি**

   - **Thread** হলো একটি program-এর ভেতরে কাজের একটি ধারা।
   - **Multithreading** মানে একই process-এর ভেতর একসাথে কয়েকটি thread চলা।
   - **Concurrency** মানে একই সময়কালে কয়েকটি কাজ এগিয়ে চলা।

   একই রান্নাঘরে চারজন রাঁধলে কাজ দ্রুত হয়। কিন্তু দুজন একই হাঁড়িতে আলাদাভাবে লবণ দিলে তরকারি নষ্ট। Multithreading-এর সুবিধা আর অসুবিধা দুটোই এই গল্পে আছে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন `balance = 100`, দুটি thread একসাথে 50 করে যোগ করবে। ঠিক ফল 200।

   | ধাপ | Thread 1 | Thread 2 | balance |
   |---|---|---|---|
   | ১ | পড়ল 100 | | 100 |
   | ২ | | পড়ল 100 | 100 |
   | ৩ | লিখল 150 | | 150 |
   | ৪ | | লিখল 150 | **150** |

   50 টাকা উধাও! কে আগে চলল তার ওপর ফল বদলে যাওয়াকে বলে **race condition**। ঠেকাতে lock লাগে, আর lock ভুলভাবে ব্যবহার করলে deadlock হয়। এই ঝামেলাই "difficulty in managing concurrency"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Share the same address space: একই memory ভাগ করায় data copy করতে হয় না। এটি সুবিধা (resource sharing)।
   - (b) Simultaneous access to multiple application: একসাথে কয়েকটি কাজ চালানো যায়, program আটকে থাকে না। এটিও সুবিধা।
   - (c) Low cost communication: thread-রা ভাগ করা memory দিয়েই কথা বলে, খরচ কম। সুবিধা।

   **পরীক্ষার জন্য মনে রাখুন**

   - চারটি সুবিধা: **responsiveness, resource sharing, economy, scalability**।
   - অসুবিধা: race condition, deadlock, debug করা কঠিন।
   - Concurrency সামলানোর হাতিয়ার: mutex, semaphore, monitor।
   - একটি thread মারাত্মক ভুল করলে পুরো process বন্ধ হয়ে যেতে পারে।

   </blockquote>
   </details>

26. **What is the disadvantage of multithreading?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 981], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 987]*  
   (a) Share the same address space  
   (b) Low cost communication  
   (c) Simultaneous access to multiple applications  
   (d) Difficulty in managing concurrency

   answer: d — Difficulty in managing concurrency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Difficulty in managing concurrency।** চারটির মধ্যে শুধু এটিই সমস্যা, বাকি তিনটি আসলে multithreading-এর সুবিধা।

   **আগে বেসিকটা বুঝি**

   একটি word processor ভাবুন। আপনি লিখছেন, একই সময়ে সে বানান দেখছে এবং file save করছে। এই তিনটি কাজ তিনটি **thread**, আর সবগুলো আছে একই **process**-এর (চলমান program) ভেতরে।

   Thread-গুলো একই memory ব্যবহার করে। এই একটি বৈশিষ্ট্য থেকেই ভালো আর মন্দ দুটোই আসে:

   - ভালো: data ভাগ করা সহজ ও সস্তা।
   - মন্দ: একজন যে লেখা save করছে, আরেকজন ঠিক তখনই তা বদলে ফেলতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্ন চাইছে **disadvantage**, মানে অসুবিধা। প্রতিটি option-এর পাশে "এটা পেলে আমি খুশি হব কি?" লিখে দেখুন:

   | Option | খুশি হব? | ধরন |
   |---|---|---|
   | Share the same address space | হ্যাঁ, data copy লাগে না | সুবিধা |
   | Low cost communication | হ্যাঁ, খরচ কম | সুবিধা |
   | Simultaneous access to multiple applications | হ্যাঁ, একসাথে অনেক কাজ | সুবিধা |
   | Difficulty in managing concurrency | না, "difficulty" মানেই ঝামেলা | **অসুবিধা** |

   Concurrency সামলানো কঠিন কেন? কোন thread কখন চলবে, তা প্রতিবার আলাদা হতে পারে। তাই ভুল কখনো দেখা দেয়, কখনো দেয় না। এমন ভুল খুঁজে বের করা খুব কঠিন।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) একই address space (process-এর memory এলাকা) ভাগ করা resource sharing-এর সুবিধা দেয়।
   - (b) Thread-দের যোগাযোগে আলাদা process-এর মতো ভারী ব্যবস্থা লাগে না, তাই এটি সুবিধা।
   - (c) একসাথে কয়েকটি কাজ চালানোয় program সাড়া দিতে থাকে, এটি responsiveness।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Race condition**: ফল নির্ভর করে কোন thread আগে চলল তার ওপর।
   - **Deadlock**: দুটি thread একে অন্যের lock-এর জন্য চিরকাল অপেক্ষায়।
   - সমাধানের পথ: synchronization, অর্থাৎ mutex বা semaphore দিয়ে একবারে একজনকে ঢুকতে দেওয়া।
   - Thread বানানো ও বদলানো process-এর চেয়ে সস্তা।

   </blockquote>
   </details>

27. **The time needs from the process arrival to the completion of that process is called** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988]*  
   a) Waiting time  
   b) Response time  
   c) Turnaround time  
   d) Throughput

   answer: c — Turnaround time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Turnaround time।** একটি process আসার মুহূর্ত থেকে তার কাজ পুরো শেষ হওয়া পর্যন্ত মোট সময়কেই turnaround time বলে।

   **আগে বেসিকটা বুঝি**

   রেস্টুরেন্টে ঢোকা থেকে খেয়ে বের হওয়া পর্যন্ত মোট সময়টা ভাবুন। এর মধ্যে টেবিলের অপেক্ষা আছে, খাওয়া আছে, বিলের অপেক্ষাও আছে। সব মিলিয়ে যা, computer-এর ভাষায় সেটাই **turnaround time (TAT)**।

   - **Arrival**: process কখন এলো।
   - **Completion**: কখন তার কাজ শেষ হলো।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন process এলো 2 ms-এ, প্রথম CPU পেল 5 ms-এ, শেষ হলো 15 ms-এ।

   ![2 ms-এ arrival, 5 ms-এ প্রথম CPU, 15 ms-এ completion; turnaround 13 ms, response 3 ms](images/operating-system-turnaround-timeline-0027.svg)
   *লাল দাগটি পুরো পথ জুড়ে, নীল দাগটি শুধু প্রথম CPU পাওয়া পর্যন্ত।*

   - ধাপ ১: প্রশ্নে বলা হয়েছে "from the process arrival to the completion"।
   - ধাপ ২: ছবিতে এই অংশটি লাল দাগ।
   - ধাপ ৩: হিসাব: 15 − 2 = **13 ms**। এর ভেতরে লাইনে অপেক্ষা, CPU আর I/O সব ধরা আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Waiting time শুধু ready queue-তে বসে থাকার অংশ, পুরো পথ নয়।
   - (b) Response time শুরু হয় একই জায়গায়, কিন্তু থামে **প্রথমবার** সাড়া পেলেই। ছবিতে 3 ms।
   - (d) Throughput সময় নয়, একক সময়ে কতটি process শেষ হলো তার সংখ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   - TAT = completion − arrival।
   - Waiting time = TAT − burst time (I/O না থাকলে)।
   - Response time = প্রথম CPU পাওয়া − arrival।
   - Non-preemptive algorithm-এ (যেমন FCFS) response time আর waiting time সমান, কারণ একবার শুরু হলে আর থামে না।

   </blockquote>
   </details>

28. **Which is not the state of a process in an Operating System?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 957], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988]*  
   a) New  
   b) Sleep  
   c) Terminated  
   d) Ready

   answer: b — Sleep  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Sleep।** বইয়ের পাঁচটি process state হলো New, Ready, Running, Waiting ও Terminated; এই তালিকায় Sleep নামটি নেই।

   **আগে বেসিকটা বুঝি**

   **Process state** মানে একটি process এই মুহূর্তে জীবনের কোন ধাপে আছে। চাকরিপ্রার্থীর সাথে মিলিয়ে দেখুন:

   | State | Process-এর অবস্থা | চাকরিপ্রার্থী |
   |---|---|---|
   | New | তৈরি হচ্ছে | আবেদন জমা দিল |
   | Ready | CPU-র অপেক্ষায় লাইনে | বোর্ডের বাইরে বসে আছে |
   | Running | CPU-তে চলছে | ভেতরে ভাইভা দিচ্ছে |
   | Waiting / Blocked | I/O বা ঘটনার অপেক্ষায় | ফেলে আসা সার্টিফিকেট আনতে পাঠিয়েছে |
   | Terminated | শেষ | ভাইভা শেষ |

   ![পাঁচ state-এর ছবি: New, Ready, Running, Blocked, Exit এবং তাদের মধ্যে তীর](images/operating-system-five-state-process-model.webp)
   *পাঁচটি box-এর কোনোটির নাম Sleep নয়। এখানে Blocked মানে Waiting, Exit মানে Terminated।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not** the state" আছে, তাই যেটি তালিকার বাইরে সেটি খুঁজি।
   - ধাপ ২: New, Terminated, Ready তিনটিই ওপরের table-এ আছে।
   - ধাপ ৩: বাকি থাকে Sleep, এটিই উত্তর।

   একটি খটকা থাকতে পারে: Linux-এ `ps` দিলে `S` (sleeping) দেখায়। সেটি Linux-এর দেওয়া নাম, বইয়ের ভাষায় ওই অবস্থাটিই **Waiting**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) New একটি আসল state, process তখন সবে তৈরি হচ্ছে।
   - (c) Terminated আসল state, process-এর কাজ শেষ।
   - (d) Ready আসল state, শুধু CPU পাওয়া বাকি।

   **পরীক্ষার জন্য মনে রাখুন**

   - পাঁচ state: **New, Ready, Running, Waiting, Terminated**।
   - একটি CPU core-এ একসাথে একটি process-ই Running থাকে।
   - Seven-state model-এ আরও দুটি যোগ হয়: Suspend Ready ও Suspend Blocked, যখন process-কে RAM থেকে disk-এ সরানো হয়।
   - Process-এর বর্তমান state লেখা থাকে তার **PCB**-তে।

   </blockquote>
   </details>

29. **A common representation of process scheduling is -** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) Static diagram  
   (b) Scheduling queues  
   (c) Queuing diagram  
   (d) Process control block

   answer: c — Queuing diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Queuing diagram।** Process-গুলো কোন লাইন থেকে কোন লাইনে যায়, তা এই ছবিতে এক নজরে দেখানো হয়, তাই scheduling বোঝাতে এটিই প্রচলিত।

   **আগে বেসিকটা বুঝি**

   - **Process scheduling** মানে কোন process কখন CPU পাবে তা ঠিক করা।
   - **Queue** মানে লাইন। CPU-র জন্য লাইন = ready queue, device-এর জন্য লাইন = I/O queue।
   - **Representation** মানে উপস্থাপন, অর্থাৎ বিষয়টিকে এঁকে দেখানোর উপায়।

   **Queuing diagram** হলো এই লাইনগুলো আর তাদের মধ্যে চলাচলের মানচিত্র।

   ![ready queue থেকে CPU, তারপর I/O queue, time slice শেষ বা child-এর অপেক্ষা হয়ে আবার ready queue](images/operating-system-queueing-diagram-0029.svg)
   *CPU থেকে বের হওয়া তীরগুলো অনুসরণ করুন: শেষ না হলে সব পথই আবার ready queue-তে ফেরে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নতুন process ঢোকে ready queue-তে, পালা এলে CPU পায় (dispatch)।
   - ধাপ ২: এরপর কয়েকটি ঘটনার একটি ঘটে: কাজ শেষ, I/O চাওয়া, time slice ফুরানো, বা child process-এর জন্য অপেক্ষা।
   - ধাপ ৩: এই পুরো আসা-যাওয়া লিখে বোঝানো কঠিন, ছবিতে সহজ। তাই scheduling-এর সাধারণ উপস্থাপন queuing diagram।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Static diagram নামে scheduling-এর কোনো প্রচলিত ছবি নেই। আর scheduling হলো চলাচল, স্থির কিছু নয়।
   - (b) Scheduling queues হলো ছবির ভেতরের **জিনিস** (লাইনগুলো), ছবিটি নয়। এই option-টিই সবচেয়ে বেশি ভুল করায়।
   - (d) Process control block একটি process-এর তথ্যের খাতা, চলাচলের ছবি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Diagram-এ box = queue, গোল = resource (CPU, I/O device), তীর = process-এর চলাচল।
   - **Job queue**: system-এর সব process। **Ready queue**: RAM-এ, CPU-র অপেক্ষায়। **Device queue**: কোনো device-এর অপেক্ষায়।
   - এসব queue সাধারণত PCB-র linked list হিসেবে রাখা হয়।

   </blockquote>
   </details>

30. **The scheduling queue is generally stored as-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 193 (ET: N/A)]*  
   (a) A liner array  
   (b) A stack  
   (c) A linked list  
   (d) A tree

   answer: c — A linked list  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) A linked list।** লাইনে process অনবরত ঢোকে আর বের হয়, linked list-এ এই কাজ শুধু pointer বদলেই করা যায়।

   **আগে বেসিকটা বুঝি**

   - **Scheduling queue** মানে process-দের লাইন, যেমন ready queue (CPU-র জন্য লাইন)।
   - লাইনে process নিজে দাঁড়ায় না, থাকে তার **PCB** (Process Control Block), অর্থাৎ process-টির তথ্যের খাতা।
   - **Linked list** হলো এমন তালিকা, যেখানে প্রতিটি সদস্য জানে তার **পরের জন কে**। এই "পরের জনের ঠিকানা"-কেই বলে pointer।

   ![head থেকে P3, P7, P2-র PCB পরপর next pointer দিয়ে যুক্ত, tail শেষেরটিকে দেখায়](images/operating-system-ready-queue-linked-list-0030.svg)
   *Head দেখায় প্রথম PCB, tail দেখায় শেষ PCB, আর শেষেরটির next হলো NULL (আর কেউ নেই)।*

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন ছবির মাঝের P7-কে লাইন থেকে সরাতে হবে।

   - ধাপ ১: linked list-এ P3-এর next-কে P7-এর বদলে P2-র দিকে ঘুরিয়ে দিলেই হলো। আর কাউকে নড়তে হলো না।
   - ধাপ ২: নতুন process এলে শেষের PCB-র next আর tail বদলালেই সে লাইনে ঢুকে গেল।
   - ধাপ ৩: কতজন আসবে আগে থেকে জানার দরকারও নেই, তালিকা ইচ্ছেমতো লম্বা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Linear array-র (option-এ "liner" ছাপা) মাপ আগে ঠিক করতে হয়, আর মাঝ থেকে একজন সরালে পেছনের সবাইকে এক ঘর করে সরাতে হয়।
   - (b) Stack-এ যে শেষে আসে সে আগে বের হয় (LIFO)। তাহলে পুরোনো process আটকে থাকত।
   - (d) Tree বিশেষ scheduler-এ লাগে, যেমন Linux-এর CFS red-black tree ব্যবহার করে। কিন্তু প্রশ্নে "generally" বলা আছে, সাধারণ উত্তর linked list।

   **পরীক্ষার জন্য মনে রাখুন**

   - Ready queue = **PCB-র linked list**, header-এ প্রথম ও শেষ PCB-র pointer।
   - FCFS-এর ready queue = FIFO queue।
   - Linux CFS: red-black tree, সাজানো হয় virtual runtime দিয়ে।

   </blockquote>
   </details>

31. **To execute a program, an OS creates a number of ________, each one for, running a different program.** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 194 (ET: N/A)]*  
   (a) Processors  
   (b) Threads  
   (c) Virtual processors  
   (d) Kernel

   answer: c — Virtual processors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Virtual processors।** আসল CPU একটি হলেও OS প্রতিটি program-কে নিজের একটি করে "যেন আলাদা" CPU দেয়, তার নাম virtual processor।

   **আগে বেসিকটা বুঝি**

   - **Processor** বা CPU হলো আসল যন্ত্র, যা instruction চালায়।
   - **Virtual** মানে আসলে নেই, কিন্তু আছে বলে মনে হয়।

   একজন দাবাড়ু যদি একসাথে 20 জনের সাথে খেলেন, তিনি এক টেবিলে চাল দিয়ে পরের টেবিলে যান। প্রত্যেক প্রতিপক্ষের মনে হয় তিনি তাঁর সাথেই খেলছেন। CPU-ও তাই করে: খুব দ্রুত এক program থেকে আরেকটিতে যায়, আর প্রতিটি program ভাবে CPU তার একার।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: শূন্যস্থানের পরের অংশ পড়ুন: "each one for running a different program"। অর্থাৎ প্রতিটি program-এর জন্য একটি করে কিছু।
   - ধাপ ২: OS আসল CPU বানাতে পারে না, তাই সে বানায় CPU-র **ভান**, অর্থাৎ virtual processor।
   - ধাপ ৩: প্রতিটি virtual processor-এর হিসাব (register-এর মান, memory, খোলা file) সে লিখে রাখে **process table**-এ।
   - ধাপ ৪: virtual processor-এ চলা সেই program-ই হলো **process**।

   বাক্যটি distributed systems-এর পাঠ্যবইয়ের process অধ্যায়ের পরিচিত বাক্য, এজন্য হুবহু শব্দটি মনে রাখা দরকার।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Processors হলো hardware, OS সেগুলো তৈরি করতে পারে না, শুধু ভাগ করে দেয়।
   - (b) Threads একটি process-এর **ভেতরের** কাজের ধারা। আলাদা program-এর জন্য লাগে আলাদা process।
   - (d) Kernel হলো OS-এর মূল অংশ। এটি একটাই থাকে, program প্রতি একটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Process = একটি virtual processor-এ চলমান program।
   - CPU এক process থেকে আরেকটিতে যাওয়াকে বলে **context switch**।
   - Process বদলানোর খরচ thread বদলানোর চেয়ে বেশি, কারণ memory-র ব্যবস্থাও বদলাতে হয়।
   - এক CPU-কে সময় ভাগ করে সবাইকে দেওয়ার নাম time sharing।

   </blockquote>
   </details>

32. **The maximum number of processes that can be in ready state in computer system with n CPU's is—** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 204 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 583], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1013], [NPU PreliAna clouditorg exam]*  
   A) n  
   B) \text{n}^2  
   C) 2n  
   D) independent of n

   answer: D — independent of n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) independent of n।** Ready মানে CPU-র জন্য অপেক্ষায় থাকা, আর লাইনে কতজন দাঁড়াবে তা CPU-র সংখ্যা দিয়ে ঠিক হয় না।

   **আগে বেসিকটা বুঝি**

   ব্যাংকে n টি কাউন্টার আছে ধরুন।

   - একসাথে সেবা পান সর্বোচ্চ n জন। এঁরা হলেন **running** process।
   - লাইনে দাঁড়ানো মানুষের সংখ্যা 5 হতে পারে, 500-ও হতে পারে। এঁরা হলেন **ready** process।

   কাউন্টার বাড়লে সেবা দ্রুত হবে, কিন্তু "লাইনে সর্বোচ্চ কতজন দাঁড়াতে পারবে" তা কাউন্টারের সংখ্যা ঠিক করে দেয় না।

   ![ready queue-তে ছয়টি বা আরও process, আর দুটি CPU-তে মাত্র দুটি running](images/operating-system-ready-vs-running-n-cpu-0032.svg)
   *ডান পাশের সংখ্যা n-এ বাঁধা, বাম পাশেরটি নয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে **ready state** বলা হয়েছে, running নয়। শব্দটির নিচে দাগ দিন।
   - ধাপ ২: Ready process থাকে ready queue-তে, আর এর দৈর্ঘ্য নির্ভর করে system-এ মোট কতগুলো process আছে তার ওপর।
   - ধাপ ৩: সূত্রে n কোথাও আসে না, তাই উত্তর independent of n। প্রশ্নটি GATE CS 2015 (Set 3)-এও এসেছিল, উত্তর একই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) n হলো সর্বোচ্চ **running** process-এর সংখ্যা। তাড়াহুড়ায় সবাই এটিই দাগান।
   - (B) n²-এর সাথে ready queue-র কোনো সম্পর্ক নেই।
   - (C) 2n-ও মনগড়া, এমন কোনো নিয়ম নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - n CPU-তে running: সর্বোচ্চ **n**, সর্বনিম্ন 0।
   - Ready ও waiting: n-এর ওপর নির্ভর করে না।
   - Memory-তে থাকা process-এর সংখ্যাকে বলে **degree of multiprogramming**, এটি নিয়ন্ত্রণ করে long-term scheduler।

   </blockquote>
   </details>

33. **In UNIX, processes that have finished execution but have not yet had their status collected are known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 583], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1014]*  
   A) Sleeping processes  
   B) Stopped processes  
   C) Zombie processes  
   D) Orphan processes

   answer: C — Zombie processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Zombie processes।** কাজ শেষ হয়েছে, কিন্তু শেষ হওয়ার খবর এখনো কেউ সংগ্রহ করেনি, এমন process-কেই UNIX-এ zombie বলে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের দুটি অংশ:

   - "have finished execution": চলা শেষ, আর কোনো instruction চালাবে না।
   - "not yet had their status collected": **status** মানে exit status, অর্থাৎ শেষ হওয়ার সময় রেখে যাওয়া একটি সংখ্যা, যা বলে কাজ সফল না ব্যর্থ। সংগ্রহ করার কথা **parent**-এর (যে process তাকে বানিয়েছে), `wait()` ডেকে।

   তাই OS মৃত process-টির ছোট একটি তথ্য (PID, exit status) process table-এ রেখে দেয়, যেন parent পরে এসে নিতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   চারটি option-কে দুটি প্রশ্ন করি:

   | ধরন | এখনো বেঁচে আছে? | কীসের অপেক্ষা |
   |---|---|---|
   | Sleeping | হ্যাঁ | I/O বা কোনো ঘটনা |
   | Stopped | হ্যাঁ, থামানো | আবার চালানোর সংকেত |
   | Orphan | হ্যাঁ, চলছে | কিছুর না, শুধু parent নেই |
   | **Zombie** | **না** | parent কখন status নেবে |

   প্রশ্নের প্রথম শর্ত "finished execution" মেলে শুধু zombie-র সাথে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Sleeping process জীবিত, ঘটনা ঘটলেই জেগে উঠে চলবে।
   - (B) Stopped process-কে signal দিয়ে থামানো হয়েছে, যেমন Ctrl+Z। আবার চালানো যায়।
   - (D) Orphan process চলছে, তার **parent** আগে শেষ হয়েছে। `init` (PID 1) তাকে দত্তক নেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Zombie: **child** মৃত, parent খবর নেয়নি। Orphan: **parent** মৃত, child চলছে।
   - `ps`-এ zombie-র চিহ্ন `Z` বা `<defunct>`।
   - Zombie-কে `kill -9` দিয়ে সরানো যায় না, সে তো আগেই মৃত। Parent-কে `wait()` করতে হয়, অথবা parent শেষ হলে `init` তাকে সরায়।
   - Zombie memory বা CPU প্রায় নেয় না, শুধু process table-এর একটি জায়গা নেয়।

   </blockquote>
   </details>

34. **Which of the following process scheduling algorithm may lead to starvation?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1017]*  
   A) FIFO  
   B) Round Robin  
   C) Shortest Job Next  
   D) None of these

   answer: C — Shortest Job Next  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Shortest Job Next।** এটি সবসময় সবচেয়ে ছোট কাজটি আগে নেয়, তাই ছোট কাজ আসতে থাকলে লম্বা কাজের পালা কখনো না-ও আসতে পারে।

   **আগে বেসিকটা বুঝি**

   - **Shortest Job Next (SJN)** আর Shortest Job First (SJF) একই জিনিস, শুধু নাম দুটি।
   - **Burst time**: একটি কাজের কতটুকু CPU সময় লাগবে। SJN এই সংখ্যাটি দেখেই বাছে।
   - **Starvation**: কাজটি তৈরি হয়ে বসে আছে, কিন্তু CPU পাচ্ছেই না।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন লাইনে আছে 50 ms-এর একটি লম্বা job L। আর একটু পরপর আসছে 2 ms-এর নতুন job।

   ![CPU-তে একের পর এক 2 ms-এর S1, S2, S3 চলছে, 50 ms-এর L অপেক্ষা করছে](images/operating-system-sjn-starvation-long-job-0034.svg)
   *ওপরের সারিতে L-এর নাম একবারও নেই।*

   - ধাপ ১: CPU খালি হলো। লাইনে আছে L (50) আর S1 (2)। ছোটটি S1, সে গেল।
   - ধাপ ২: S1 শেষ হওয়ার আগেই S2 হাজির। আবার 50 বনাম 2, S2 গেল।
   - ধাপ ৩: এই স্রোত চলতে থাকলে L প্রতিবারই হারে। এটাই starvation।

   লক্ষ করুন, এখানে priority শব্দটি নেই, কিন্তু "ছোট হওয়া"-ই আসলে priority-র কাজ করছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) FIFO মানে First In First Out, আসার ক্রমে সেবা। L একবার সামনে এলে তাকে আর কেউ টপকাতে পারে না।
   - (B) Round Robin-এ L-ও প্রতি চক্করে একটু করে সময় পায় এবং একসময় শেষ হয়।
   - (D) SJN-এ starvation হয়, তাই None of these নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SJN / SJF / SRTF-এ starvation হয় **লম্বা** job-এর।
   - FIFO-তে starvation নেই, তবে convoy effect আছে।
   - **HRRN** (Highest Response Ratio Next) SJN-এর এই দোষ সারায়: ratio = (waiting + burst) / burst। যত অপেক্ষা, ratio তত বড়।
   - SJN-এর গুণ: গড় waiting time সবচেয়ে কম।

   </blockquote>
   </details>

35. **What is long term scheduling?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1018]*  
   A) It selects which process has to be brought into the ready queue  
   B) It selects which process has to be executed next and allocates CPU  
   C) It selects which process to remove from memory by swapping  
   D) It selects which process needs to be killed next

   answer: A — It selects which process has to be brought into the ready queue  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) It selects which process has to be brought into the ready queue।** Long-term scheduler ঠিক করে কোন job disk থেকে RAM-এ ঢুকে CPU-র লাইনে দাঁড়াতে পারবে।

   **আগে বেসিকটা বুঝি**

   - **Ready queue**: RAM-এ থাকা সেই process-দের লাইন, যারা CPU পেলেই চলবে।
   - **Job pool**: disk-এ জমা থাকা job, যারা এখনো RAM-এ ঢোকেনি।
   - **Scheduler**: যে বেছে দেয়। OS-এ তিন ধরনের scheduler আছে।

   একটি নিয়োগ পরীক্ষা ভাবুন। কে হলে ঢুকবে তা ঠিক করে একজন (long-term)। ভেতরে বসা প্রার্থীদের মধ্যে কে এবার ভাইভা দেবে তা ঠিক করে আরেকজন (short-term)। ভিড় বেশি হলে কাউকে কিছুক্ষণ বাইরে পাঠায় তৃতীয়জন (medium-term)।

   ![Disk থেকে main memory: Long-term, memory থেকে CPU: Short-term, memory থেকে আবার disk: Medium-term](images/operating-system-three-schedulers-flow-0035.svg)
   *সবুজ তীরটিই প্রশ্নের উত্তর: disk থেকে ready queue।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: option (A) বলছে "brought into the ready queue"। ছবিতে এটি সবুজ তীর, অর্থাৎ long-term scheduler।
   - ধাপ ২: option (B) বলছে CPU দেওয়ার কথা, সেটি ডানের তীর।
   - ধাপ ৩: option (C) বলছে swapping-এর কথা, সেটি নিচের তীর।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) পরের কোন process CPU পাবে, তা বাছে **short-term scheduler** (CPU scheduler)।
   - (C) RAM থেকে process সরিয়ে disk-এ রাখা **medium-term scheduler**-এর কাজ।
   - (D) কোন process মারা হবে, তা বাছা কোনো scheduler-এর কাজ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Scheduler | অন্য নাম | কত ঘন ঘন চলে |
   |---|---|---|
   | Long-term | Job scheduler | সবচেয়ে কম |
   | Medium-term | Swapper | মাঝামাঝি |
   | Short-term | CPU scheduler | সবচেয়ে ঘন ঘন |

   - **Degree of multiprogramming** (RAM-এ মোট process) নিয়ন্ত্রণ করে long-term scheduler।
   - ভালো long-term scheduler CPU-bound (হিসাব বেশি) ও I/O-bound (I/O বেশি) job মিশিয়ে নেয়।
   - **Dispatcher** বাছে না, বাছাই করা process-এর হাতে CPU তুলে দেয়।

   </blockquote>
   </details>

36. **Multi-Threaded programs are-** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 230 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1019], [Combined Bank Assistant Programmer 2018 NPU PreliAna 315]*  
   A) Lesser prone to deadlocks  
   B) more prone to deadlocks  
   C) not at all prone to deadlock  
   D) always results in deadlocks

   answer: B — more prone to deadlocks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) more prone to deadlocks।** অনেক thread একই জিনিস ভাগ করে আর lock ব্যবহার করে, তাই একে অন্যের জন্য আটকে যাওয়ার সুযোগও বেশি।

   **আগে বেসিকটা বুঝি**

   - **Thread**: একটি program-এর ভেতরে কাজের আলাদা ধারা। একই process-এর thread-রা data ভাগ করে নেয়।
   - **Lock**: ভাগ করা data-র দরজার তালা। যে lock নেয়, সে কাজ শেষ করে ছাড়ে, ততক্ষণ অন্যরা অপেক্ষা করে।
   - **Deadlock**: দুজন (বা বেশি) এমনভাবে একে অন্যের জন্য অপেক্ষা করছে যে কেউই আর এগোতে পারে না।

   সরু সেতুর দুই দিক থেকে দুটি গাড়ি মাঝখানে মুখোমুখি হলে যেমন হয়: প্রত্যেকে চায় অন্যজন পেছাক।

   **এবার প্রশ্নটা সমাধান করি**

   ![Thread 1 ধরে আছে lock A, চাইছে lock B; Thread 2 ধরে আছে lock B, চাইছে lock A](images/operating-system-two-thread-deadlock-0036.svg)
   *তীরগুলো ধরে ঘুরুন, একটি পুরো চক্র পাবেন। চক্র মানেই deadlock।*

   - ধাপ ১: Thread 1 নিল lock A, Thread 2 নিল lock B।
   - ধাপ ২: Thread 1 এবার চায় B, কিন্তু B তো Thread 2-এর হাতে। সে অপেক্ষায়।
   - ধাপ ৩: Thread 2 চায় A, যা Thread 1-এর হাতে। সেও অপেক্ষায়।
   - ধাপ ৪: Thread আর lock যত বাড়ে, এমন চক্রের সম্ভাবনাও তত বাড়ে। তাই "more prone", মানে বেশি ঝুঁকিপূর্ণ।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) "Lesser prone" উল্টো কথা। একটি মাত্র thread-এর নিজের ভেতরে অপেক্ষা করার মতো দ্বিতীয় কেউ থাকে না, ঝুঁকি বাড়ে thread বাড়লে।
   - (C) "Not at all prone" ভুল, deadlock multithreading-এর পরিচিত সমস্যা।
   - (D) "Always" ভুল। নিয়ম মেনে lock নিলে deadlock হয় না। MCQ-তে always বা never দেখলে সাবধান হোন।

   **পরীক্ষার জন্য মনে রাখুন**

   - Deadlock-এর চার শর্ত, চারটিই একসাথে লাগে: **mutual exclusion, hold and wait, no preemption, circular wait**।
   - সহজ প্রতিরোধ: সব thread একই ক্রমে lock নেবে (আগে A, পরে B)। এতে circular wait ভেঙে যায়।
   - Multithreading-এর অন্য সমস্যা: race condition, starvation।

   </blockquote>
   </details>

37. **Which of the following is not the state of a process in process Control Block (PCB)?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 555], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1051]*  
   A) Old  
   B) New  
   C) waiting  
   D) Running

   answer: A — Old  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Old।** Process-এর state-এর তালিকায় New আছে, কিন্তু Old নামে কিছু নেই।

   **আগে বেসিকটা বুঝি**

   - **PCB** (Process Control Block) হলো OS-এর কাছে রাখা একটি process-এর পরিচয়পত্র ও তথ্যের খাতা।
   - খাতার একটি ঘরের নাম **process state**। সেখানে লেখা থাকে process-টি এখন কোন অবস্থায় আছে।

   অবস্থাগুলো process-এর জীবনের গল্পের মতো: জন্ম (New), লাইনে দাঁড়ানো (Ready), CPU-তে চলা (Running), কিছুর জন্য আটকে থাকা (Waiting), শেষ হওয়া (Terminated)।

   ![পাঁচটি state ও তাদের মধ্যে যাতায়াত: New, Ready, Running, Blocked, Exit](images/operating-system-five-state-process-model.webp)
   *এখানে Blocked = Waiting, আর Exit = Terminated।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not** the state" চাওয়া হয়েছে।
   - ধাপ ২: New, Waiting, Running তিনটিই ছবিতে আছে।
   - ধাপ ৩: "Old" ছবির কোথাও নেই। শেষ হওয়া process-কে বলা হয় Terminated, Old নয়। New-এর উল্টো শব্দ হিসেবে এটি বসিয়ে ফাঁদ পাতা হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) New: process-টি তখন তৈরি হচ্ছে, এখনো লাইনে ঢোকেনি।
   - (C) Waiting: disk বা keyboard-এর মতো কিছুর জন্য অপেক্ষা করছে।
   - (D) Running: এই মুহূর্তে CPU তার instruction চালাচ্ছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - পাঁচ state: New, Ready, Running, Waiting (Blocked), Terminated (Exit)।
   - Waiting থেকে সরাসরি Running-এ যাওয়া যায় না, আগে Ready হতে হয়।
   - Seven-state model-এ বাড়তি দুটি: Ready Suspend ও Blocked Suspend, যখন process disk-এ সরানো থাকে।
   - PCB-তে state ছাড়াও থাকে PID, program counter, registers, priority, memory-র তথ্য, open files।

   </blockquote>
   </details>

38. **The interval from the time of submission of a process to the time of completion is termed is ________.** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1051]*  
   A) Waiting time  
   B) processing time  
   C) turnaround time  
   D) throughput

   answer: C — turnaround time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) turnaround time।** কাজ জমা দেওয়া থেকে কাজ শেষ হওয়া পর্যন্ত পুরো ব্যবধানটাই turnaround time।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের শব্দগুলো আগে মিলিয়ে নিই:

   - **Submission** = জমা দেওয়া। Scheduling-এর অঙ্কে একে arrival-ও বলে।
   - **Completion** = কাজ সম্পূর্ণ শেষ হওয়া।
   - **Interval** = দুই সময়ের মাঝের ব্যবধান।

   লন্ড্রিতে কাপড় দেওয়া থেকে ধোয়া কাপড় হাতে পাওয়া পর্যন্ত যেমন। মাঝে কাপড় কতক্ষণ পড়ে ছিল আর কতক্ষণ ধোয়া হলো, সব এর মধ্যেই পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন একটি process জমা পড়ল 4 ms-এ, শেষ হলো 20 ms-এ, আর তার CPU লেগেছে 7 ms।

   - ধাপ ১: জমা থেকে শেষ: 20 − 4 = **16 ms**। এটিই turnaround time।
   - ধাপ ২: এর মধ্যে সত্যিকারের কাজ 7 ms, এটি processing বা burst time।
   - ধাপ ৩: বাকি 16 − 7 = 9 ms সে বসে ছিল, এটি waiting time (I/O নেই ধরে)।

   একই উদাহরণে তিনটি option-ই পেয়ে গেলেন, আর প্রশ্নের বর্ণনা মেলে শুধু প্রথমটির সাথে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Waiting time শুধু লাইনে বসে থাকার অংশ, উদাহরণে 9 ms।
   - (B) Processing time শুধু CPU ব্যবহারের অংশ, উদাহরণে 7 ms।
   - (D) Throughput কোনো ব্যবধান নয়। এটি বলে একক সময়ে কতগুলো process শেষ হলো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Turnaround = completion − arrival।
   - Waiting = turnaround − burst।
   - Turnaround সবসময় burst-এর সমান বা বেশি।
   - "first response" কথাটি থাকলে উত্তর response time, "completion" থাকলে turnaround time।
   - ভালো algorithm turnaround, waiting ও response কমায়, throughput বাড়ায়।

   </blockquote>
   </details>

39. **------ is a non-preemptive algorithm.** *[49th Special BCS NPU PreliAna 551], [49th Special BCS NPU PreliAna 582], [49th Special BCS (Computer Science) NPU PreliAna 837]*  
   (a) FCFS  
   (b) Round Robin  
   (c) Shortest Remaining Time  
   (d) None of the above

   answer: a — FCFS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) FCFS।** FCFS-এ চলন্ত process-কে কেউ মাঝপথে থামায় না, তাই এটি non-preemptive।

   **আগে বেসিকটা বুঝি**

   **Preempt** মানে কারও হাত থেকে আগেভাগে জিনিস কেড়ে নেওয়া। Scheduling-এ সেই জিনিসটি CPU।

   - **Preemptive**: OS চাইলে চলন্ত process-এর CPU কেড়ে নিতে পারে।
   - **Non-preemptive**: পারে না। Process শেষ হলে বা I/O-র জন্য নিজে থামলে তবেই CPU খালি হয়।

   চেনার উপায় একটাই প্রশ্ন: "নতুন কেউ এলে বা ঘড়ির সময় ফুরোলে কি চলন্ত জনকে থামানো হয়?"

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **FCFS** (First Come First Served)। নতুন কেউ এলে সে লাইনের শেষে দাঁড়ায়। চলন্ত জন চলতেই থাকে। উত্তর "না", তাই non-preemptive।
   - ধাপ ২: **Round Robin**। Time quantum ফুরোলেই থামানো হয়। উত্তর "হ্যাঁ"।
   - ধাপ ৩: **Shortest Remaining Time**। ধরুন চলন্ত process-এর আর 6 ms বাকি, এমন সময় 2 ms-এর একজন এলো। চলন্ত জন থামে, নতুন জন চলে। উত্তর "হ্যাঁ"।

   তাই একমাত্র FCFS টেকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Round Robin ঘড়ি দেখে থামায়, এটি preemptive।
   - (c) Shortest Remaining Time হলো SJF-এর preemptive রূপ। নামের "Remaining" শব্দটিই ইঙ্গিত দেয় যে কাজ মাঝপথে থামতে পারে, নইলে "বাকি সময়" হিসাব করার দরকার হতো না।
   - (d) None of the above নয়, কারণ FCFS শর্ত পূরণ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Non-preemptive: FCFS, SJF, HRRN।
   - Preemptive: Round Robin, SRTF, Multilevel Feedback Queue।
   - দুভাবেই হয়: Priority।
   - Round Robin-এর quantum খুব বড় করলে সেটি কার্যত FCFS হয়ে যায়।

   </blockquote>
   </details>

40. **Hyper-threading:** *[49th Special BCS (Computer Science) NPU PreliAna 831]*  
   (a) creates multiple physical cores  
   (b) Allows a single physical core to execute multiple threads simultaneously  
   (c) reduces cache size  
   (d) Only applied to GPU

   answer: b — Allows a single physical core to execute multiple threads simultaneously  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Allows a single physical core to execute multiple threads simultaneously।** Hyper-Threading একটি আসল core-কে OS-এর চোখে দুটি core-এর মতো দেখায়, যাতে সে একসাথে দুটি thread সামলাতে পারে।

   **আগে বেসিকটা বুঝি**

   - **Physical core**: CPU chip-এর ভেতরে থাকা আসল কাজের যন্ত্র, যা instruction চালায়।
   - **Thread**: একটি কাজের ধারা, অর্থাৎ পরপর চলা একগুচ্ছ instruction।
   - **Logical processor**: OS যেটিকে একটি আলাদা processor বলে দেখে, আসলে আলাদা যন্ত্র হোক বা না হোক।

   একজন রাঁধুনির কথা ভাবুন। এক হাঁড়ির ভাত ফুটছে, তাঁর হাত খালি। এই ফাঁকে তিনি আরেক হাঁড়ির তরকারি কাটলেন। রাঁধুনি একজনই, কিন্তু খালি সময়টা কাজে লাগল।

   **এবার প্রশ্নটা সমাধান করি**

   ![Hyper-Threading ছাড়া core-এ একটি thread, সহ core-এ দুটি thread একই execution unit ও cache ভাগ করছে](images/operating-system-hyper-threading-core-0040.svg)
   *দুই পাশেই physical core একটি। বদলেছে শুধু thread রাখার জায়গা।*

   - ধাপ ১: একটি thread memory থেকে data আসার অপেক্ষায় থাকলে core-এর যন্ত্রাংশ বেকার থাকে।
   - ধাপ ২: Hyper-Threading core-এ দুটি thread-এর registers ও program counter আলাদা রাখে।
   - ধাপ ৩: একজন আটকালে অন্যজন সেই বেকার যন্ত্রাংশ ব্যবহার করে।
   - ধাপ ৪: যেমন 4টি physical core থাকলে OS দেখবে 4 × 2 = **8** logical processor।

   গতি কিন্তু দ্বিগুণ হয় না, কারণ আসল যন্ত্রাংশ ভাগাভাগি হচ্ছে। Intel প্রথম দিকে প্রায় 30% পর্যন্ত লাভের কথা বলেছিল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) নতুন physical core তৈরি হয় না, শুধু logical processor বাড়ে।
   - (c) Cache (CPU-র ভেতরের দ্রুত memory) কমে না, দুই thread সেটি ভাগ করে।
   - (d) এটি CPU-র প্রযুক্তি, শুধু GPU-র নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hyper-Threading হলো Intel-এর দেওয়া নাম; সাধারণ নাম **SMT** (Simultaneous Multithreading), AMD এই নামটিই ব্যবহার করে।
   - Logical processor = physical core × 2।
   - প্রথম আসে 2002 সালে, আগে Xeon, পরে Pentium 4-এ।
   - Multi-core = সত্যিকারের একাধিক core; Hyper-Threading = এক core-এ একাধিক thread।

   </blockquote>
   </details>

41. **Assuming P1, P2, P3 have burst time (ms) 6, 8, 3 respectively, which statement is true about SJF?** *[49th Special BCS (Computer Science) NPU PreliAna 833]*  
   (a) Waiting time of P1 is 3 ms  
   (b) Turnaround time of P3 is 9 ms  
   (c) Waiting time of P2 is 6 ms  
   (d) Turnaround time of P1 is 8 ms

   answer: a — Waiting time of P1 is 3 ms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Waiting time of P1 is 3 ms।** SJF-এ সবচেয়ে ছোট P3 আগে 3 ms চলে, তাই P1-কে ঠিক 3 ms অপেক্ষা করতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Burst time**: কাজটির মোট কতটুকু CPU লাগবে। P1 = 6, P2 = 8, P3 = 3 ms।
   - **SJF** (Shortest Job First): যার burst সবচেয়ে ছোট, সে আগে।
   - **Waiting time**: CPU পাওয়ার আগে বসে থাকার সময়।
   - **Turnaround time**: আসা থেকে শেষ হওয়া পর্যন্ত মোট সময়।

   প্রশ্নে arrival time বলা নেই, তাই ধরে নিই সবাই 0-তে এসেছে। তখন waiting = শুরুর সময়, turnaround = শেষের সময়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ছোট থেকে বড় সাজাই: P3 (3), P1 (6), P2 (8)।
   - ধাপ ২: পরপর বসাই।

   ![SJF Gantt chart: P3 0-3, P1 3-9, P2 9-17](images/operating-system-sjf-gantt-6-8-3-0041.svg)
   *সবুজ box অর্থাৎ P1 শুরু হয়েছে 3-এ, শেষ 9-এ।*

   | Process | শুরু (waiting) | শেষ (turnaround) |
   |---|---|---|
   | P3 | 0 | 0 + 3 = 3 |
   | P1 | **3** | 3 + 6 = 9 |
   | P2 | 9 | 9 + 8 = 17 |

   - ধাপ ৩: এবার চারটি statement table-এর সাথে মেলাই। P1-এর waiting 3, তাই (a) সত্য।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) P3-এর turnaround 3 ms। 9 হলো P1-এর turnaround।
   - (c) P2-এর waiting 9 ms। FCFS-এ চালালে P2 অপেক্ষা করত 6 ms, algorithm গুলিয়ে ফেললে এই ভুল হয়।
   - (d) P1-এর turnaround 9 ms। 8 হলো P2-এর burst।

   **পরীক্ষার জন্য মনে রাখুন**

   - গড় waiting = (0 + 3 + 9) / 3 = **4 ms**; গড় turnaround = (3 + 9 + 17) / 3 ≈ 9.67 ms।
   - একই process FCFS-এ দিলে গড় waiting 20/3 ≈ 6.67 ms। SJF সবসময় কম দেয়।
   - সবাই একসাথে এলে কারও waiting = তার আগে চলা সবার burst-এর যোগফল।
   - Arrival আলাদা হলে waiting = শুরু − arrival।

   </blockquote>
   </details>

42. **What can be done to avoid starvation?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Aging  
   B. Spooling  
   C. Paging  
   D. Thrashing

   answer: A — Aging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Aging।** অপেক্ষা যত লম্বা হয়, aging process-এর priority তত বাড়ায়, তাই কেউ চিরকাল বঞ্চিত থাকে না।

   **আগে বেসিকটা বুঝি**

   **Starvation** মানে একটি process চলতে প্রস্তুত, কিন্তু scheduler (যে CPU ভাগ করে) বারবার অন্যদের বেছে নেয়। এটি হয় সেখানে, যেখানে বাছাইয়ের নিয়মে কেউ স্থায়ীভাবে পিছিয়ে থাকে:

   - Priority scheduling-এ যার গুরুত্ব কম।
   - SJF বা SRTF-এ যার কাজ লম্বা।

   "Aging" মানে বয়স বাড়া। বাসে বয়স্ক মানুষকে যেমন আগে বসতে দেওয়া হয়, লাইনে যার "বয়স" বেশি তাকেও তেমন এগিয়ে দেওয়া হয়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি বড় উদাহরণে হিসাব করে দেখি। ধরুন priority 0 সবচেয়ে বেশি, 127 সবচেয়ে কম, আর প্রতি 15 মিনিট অপেক্ষায় এক ধাপ উন্নতি হয়।

   - ধাপ ১: একটি process আছে 127-এ, সবার নিচে।
   - ধাপ ২: 0-তে পৌঁছাতে লাগবে 127 ধাপ।
   - ধাপ ৩: সময় = 127 × 15 = 1905 মিনিট = 1905 / 60 ≈ **31.75 ঘণ্টা**।

   অর্থাৎ সবচেয়ে অবহেলিত process-ও প্রায় 32 ঘণ্টার মধ্যে সবার ওপরে উঠে আসে। "চিরকাল" অপেক্ষা আর থাকল না, এটাই starvation এড়ানো।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Spooling ধীর device-এর কাজ disk-এর লাইনে রাখে, যেমন print queue।
   - (C) Paging memory ভাগ করার পদ্ধতি: process-কে সমান মাপের page-এ, RAM-কে একই মাপের frame-এ কাটা হয়।
   - (D) Thrashing নিজেই একটি সমস্যা: RAM-এ জায়গার অভাবে system সারাক্ষণ page আনা-নেওয়া করে, আসল কাজ এগোয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | সমস্যা | সমাধান |
   |---|---|
   | Starvation | Aging |
   | Convoy effect | SJF বা Round Robin |
   | Thrashing | process কমানো, working-set model |
   | Priority inversion | Priority inheritance |
   | External fragmentation | Paging |

   - Starvation আর deadlock এক নয়। Starvation-এ process চলতে পারে কিন্তু পালা পায় না; deadlock-এ কেউ চলতেই পারে না।
   - Multilevel Feedback Queue-তে পুরোনো process-কে ওপরের queue-তে তুলে aging করা হয়।

   </blockquote>
   </details>

43. **Which one is a non-preemptive scheduling algorithm?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Round Robin (RR)  
   B. First-Come, First-Served (FCFS)  
   C. Shortest Remaining Time First (SRTF)  
   D. Multilevel Feedback Queue (MLFQ)

   answer: B — First-Come, First-Served (FCFS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) First-Come, First-Served (FCFS)।** FCFS-এ একবার CPU পাওয়া process-কে কেউ সরাতে পারে না, বাকি তিনটিতে সরানো যায়।

   **আগে বেসিকটা বুঝি**

   - **Scheduling algorithm** ঠিক করে CPU এবার কোন process-এর।
   - **Preemptive** হলে OS চলন্ত process-কে মাঝখানে থামাতে পারে, সময় শেষ হলে বা আরও উপযুক্ত কেউ এলে।
   - **Non-preemptive** হলে process নিজে শেষ না করা (বা I/O-র জন্য না থামা) পর্যন্ত CPU তারই।

   একই তিনটি process (P1 = 6, P2 = 2, P3 = 2 ms) দুভাবে চালিয়ে পার্থক্যটা দেখুন:

   ![FCFS-এ P1 একটানা 0 থেকে 6 চলে, Round Robin-এ P1 ভেঙে 0-2, 6-8, 8-10-এ চলে](images/operating-system-fcfs-vs-rr-preemption-0043.svg)
   *ওপরে P1 একটাই টুকরো, নিচে P1 থেমে থেমে চলেছে।*

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি algorithm-এ চলন্ত process থামার কারণ খুঁজি:

   | Algorithm | মাঝপথে থামায় কে |
   |---|---|
   | Round Robin | time quantum শেষ হওয়া |
   | **FCFS** | **কেউ না** |
   | SRTF | কম সময়ের নতুন process |
   | MLFQ | quantum শেষ, বা ওপরের queue-তে নতুন process |

   FCFS-এর ঘরে কেউ নেই, তাই সেটিই non-preemptive।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Round Robin সবাইকে সমান ছোট সময় দেয়, সময় ফুরোলে থামায়।
   - (C) SRTF হলো SJF-এর preemptive রূপ। "বাকি সময়" যার কম, CPU তার দিকে চলে যায়।
   - (D) MLFQ-তে কয়েকটি priority queue থাকে। যে পুরো quantum খরচ করে সে নিচে নামে, আর process এক queue থেকে আরেকটিতে যেতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Non-preemptive: FCFS, সাধারণ SJF, HRRN, non-preemptive Priority।
   - HRRN-এর ratio = (waiting + burst) / burst; যত অপেক্ষা তত বড়, তাই starvation হয় না।
   - FCFS-এর সমস্যা **convoy effect**: লম্বা কাজ সামনে থাকলে সবার দেরি।
   - **Dispatch latency**: একটি process থামিয়ে আরেকটি চালু করতে dispatcher-এর যে সময় লাগে।
   - Multilevel Queue-তে process queue বদলায় না, Multilevel **Feedback** Queue-তে বদলায়।

   </blockquote>
   </details>

### Digital Logic Circuits (1)

1. **A jet Aircraft employs a system for monitoring the rpm, pressure and temperature values of its engines using sensors that operate as follows:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 179 (ET: N/A)]*  
   RPM sensor (R) output = 0 only when \text{speed} < 4800\text{rpm}  
   Pressure sensor (P) output = 0 only when \text{pressure} < 220\text{ psi}  
   Temperature sensor (T) output = 0 only when \text{temperature} < 200^{\circ}\text{F}  
   Following figure shows the logic circuit that controls a cockpit warning light for certain combinations of engine conditions. Assume that a HIGH at the output W activates the warning light. What engine condition will give a warning to the pilot?
   ```
   Temp    T
   sensor -----\
   \  +---\
   --|   \
   Pressure       |    )--- W  *
   sensor -- P     |   /       Warning
   |  +- | --/        light
   RPM    +-)| \
   sensor ---+-)|  )o--
   R   | /
   ```
   a) Temperature (T) is > 200^{\circ}\text{F} and pressure (P) > 220\text{ psi}  
   b) Temperature (T) is > 200^{\circ}\text{F} and speed (R) < 4800\text{ rpm}  
   c) Option (a) and (b)  
   d) d) None of the above

   answer: c — Option  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Option (a) and (b)।** Engine বেশি গরম থাকা অবস্থায় চাপ বেশি হলে, অথবা ঘূর্ণনের গতি কম হলে warning light জ্বলে, তাই দুটি অবস্থাই ঠিক।

   **আগে বেসিকটা বুঝি**

   **Sensor** এখানে একটি যন্ত্র, যা মাপ দেখে শুধু 0 বা 1 পাঠায়। প্রশ্ন বলছে output 0 হয় মান সীমার **নিচে** থাকলে। অর্থাৎ:

   | Sensor | 0 মানে | 1 মানে |
   |---|---|---|
   | T (temperature) | 200°F-এর কম | 200°F বা বেশি, গরম |
   | P (pressure) | 220 psi-এর কম | 220 psi বা বেশি, চাপ বেশি |
   | R (ঘূর্ণন গতি) | 4800 rpm-এর কম, ধীর | 4800 rpm বা বেশি |

   তিনটি gate লাগে:

   - **NOT**: উল্টে দেয়, 0 হলে 1।
   - **OR**: যেকোনো একটি 1 হলেই 1।
   - **AND**: সবগুলো 1 হলে তবেই 1।

   প্রশ্নের চিত্রটি লেখায় বদলাতে গিয়ে এলোমেলো হয়ে গেছে। দেওয়া উত্তরের সাথে মেলে এমন circuit পরিষ্কার করে আঁকলে দাঁড়ায়:

   ![R NOT হয়ে P-র সাথে OR হয়, তার ফল T-র সাথে AND হয়ে W দেয়](images/operating-system-jet-engine-warning-circuit-0044.svg)
   *W = 1 (HIGH) হলে আলো জ্বলে।*

   **এবার প্রশ্নটা সমাধান করি**

   $$W = T \cdot (P + \overline{R})$$

   - ধাপ ১: শেষে AND আছে, তাই W = 1 হতে **T = 1 লাগবেই**, অর্থাৎ temperature > 200°F।
   - ধাপ ২: সাথে OR-এর ফলও 1 হতে হবে। সেটি হয় দুভাবে।
   - ধাপ ৩: P = 1, মানে pressure > 220 psi। এটি option (a)।
   - ধাপ ৪: R = 0, মানে speed < 4800 rpm, NOT একে 1 বানায়। এটি option (b)।
   - ধাপ ৫: দুটিতেই আলো জ্বলে, তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শর্তটি ঠিক, কিন্তু একা এটি দাগালে (b)-র অবস্থাটি বাদ পড়ে।
   - (b) এটিও ঠিক, কিন্তু একা অসম্পূর্ণ।
   - (d) None of the above নয়, কারণ দুটি শর্তই কাজ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - খুলে লিখলে $W = TP + T\overline{R}$। প্রতিটি গুণফল একটি করে warning-এর অবস্থা।
   - T = 0 হলে P ও R যা-ই হোক, আলো জ্বলবে না।
   - "সীমার নিচে গেলে সতর্ক করো" চাইলে signal-টিকে NOT দিয়ে উল্টাতে হয়।
   - এ ধরনের প্রশ্নে আগে output-এর gate দেখুন, তারপর পেছনের দিকে যান।

   </blockquote>
   </details>

### Virtual Memory & Paging (1)

1. **When there is a large logical address space, the best way of paging would be ________.** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1020]*  
   A) Not to page  
   B) a two-level paging algorithm  
   C) not all prone to deadlock  
   D) all of the above

   answer: B — a two-level paging algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) a two-level paging algorithm।** Address space বড় হলে page table নিজেই বিশাল হয়ে যায়, তাই সেটিকেও ছোট ছোট page-এ ভেঙে দুই ধাপে রাখা হয়।

   **আগে বেসিকটা বুঝি**

   - **Logical address space**: একটি process যতগুলো address ব্যবহার করতে পারে তার পুরো এলাকা।
   - **Page**: process-এর memory-র সমান মাপের টুকরো, যেমন 4 KB।
   - **Frame**: RAM-এর একই মাপের টুকরো। একটি page একটি frame-এ বসে।
   - **Page table**: সূচিপত্র, যেখানে লেখা থাকে কোন page কোন frame-এ আছে।

   বইয়ের সূচিপত্র 2 পাতা হলে সমস্যা নেই। কিন্তু সূচিপত্রই যদি 1000 পাতা হয়? তখন সূচিপত্রেরও একটি ছোট সূচিপত্র বানাতে হয়। Two-level paging ঠিক এটাই।

   **এবার প্রশ্নটা সমাধান করি**

   32-bit address আর 4 KB page ধরে দেখি একটি page table কত বড় হয়:

   - ধাপ ১: মোট address = $2^{32}$ byte, একটি page = 4 KB = $2^{12}$ byte।
   - ধাপ ২: page-এর সংখ্যা = $2^{32} / 2^{12} = 2^{20}$, অর্থাৎ প্রায় 10 লাখ।
   - ধাপ ৩: প্রতি page-এর জন্য 4 byte লিখতে হলে table = $2^{20} \times 4$ byte = **4 MB**, তা-ও প্রতিটি process-এর জন্য আলাদা, আর একটানা জায়গায়।
   - ধাপ ৪: তাই table-টিকে টুকরো করি। **Outer page table** বলে দেয় কোন **inner page table** দেখতে হবে, আর inner table বলে frame কোনটি।

   ![32-bit address ভাগ হয়েছে p1, p2 ও offset-এ; p1 outer table-এ, p2 inner table-এ, সেখান থেকে frame](images/operating-system-two-level-paging-0045.svg)
   *নীল থেকে সবুজ, সবুজ থেকে frame: দুই ধাপে খোঁজা হচ্ছে।*

   লাভ কোথায়? process যে এলাকা ব্যবহারই করে না, তার inner table বানাতেই হয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Not to page মানে paging বাদ দেওয়া। তাহলে RAM-এ ফাঁকা জায়গা ছড়িয়ে নষ্ট হওয়ার পুরোনো সমস্যা (external fragmentation) ফিরে আসে।
   - (C) এর লেখাটি deadlock নিয়ে, paging-এর সাথে সম্পর্ক নেই। সম্ভবত অন্য প্রশ্নের option ভুল করে এখানে ছাপা হয়েছে।
   - (D) A আর C ভুল, তাই all of the above হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Page-এর সংখ্যা = logical address space / page size।
   - বড় page table সামলানোর তিন উপায়: **hierarchical (multilevel) paging, hashed page table, inverted page table**।
   - প্রতিটি বাড়তি level-এ একবার বেশি memory পড়তে হয়। **TLB** (সাম্প্রতিক page-frame জোড়া মনে রাখা ছোট cache) এই দেরি কমায়।
   - Inverted page table-এ entry থাকে প্রতি frame-এ একটি, প্রতি page-এ নয়।

   </blockquote>
   </details>

### File System Mounting (1)

1. **What is the mounting of file system?** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 231 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1020]*  
   A) creating of a file system  
   B) deleting a file system  
   C) attaching portion of the file system into a directory structure  
   D) removing portion of the file system into a directory structure

   answer: C — attaching portion of the file system into a directory structure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) attaching portion of the file system into a directory structure।** Mount মানে একটি file system-কে কোনো directory-র সাথে জুড়ে দেওয়া, যাতে ওই directory দিয়ে ঢুকে তার file পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   - **File system**: disk বা USB drive-এ file গুছিয়ে রাখার ব্যবস্থা।
   - **Directory**: folder। Linux-এ সব folder মিলে একটিই গাছ, যার গোড়া `/`।
   - **Mount point**: গাছের যে directory-তে নতুন file system জোড়া হয়।

   আপনি USB drive লাগালেন। তার ভেতরে file আছে, কিন্তু গাছের কোথাও তার ঠিকানা নেই, তাই সেখানে পৌঁছানো যায় না। মূল বাড়ির সাথে নতুন একটি ঘর দরজা দিয়ে জুড়ে দেওয়ার কাজটিই mounting।

   ![USB drive-টি /mnt/usb directory-তে mount হয়েছে, মূল গাছের গোড়া /](images/operating-system-mount-usb-directory-tree-0046.svg)
   *লাল তীরটি mount। হলুদ box হলো mount point।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: command দিলাম `mount /dev/sdb1 /mnt/usb`। প্রথমটি USB-র device, দ্বিতীয়টি mount point।
   - ধাপ ২: এখন USB-র `photo.jpg`-এর ঠিকানা হলো `/mnt/usb/photo.jpg`।
   - ধাপ ৩: নতুন কিছু বানানো হয়নি, মোছাও হয়নি, শুধু **জোড়া** (attach) হয়েছে। এজন্য উত্তর (C)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) নতুন file system বানানোকে বলে formatting, Linux-এ command `mkfs`।
   - (B) File system মুছে ফেললে data হারায়, mount-এ কিছুই হারায় না।
   - (D) গাছ থেকে খুলে নেওয়া হলো mount-এর উল্টো কাজ, নাম **unmount**।

   **পরীক্ষার জন্য মনে রাখুন**

   - জোড়া: `mount`, খোলা: `umount` (বানানে "un" নয়, শুধু "u")।
   - `/etc/fstab` file-এ লেখা থাকে কোন file system সাধারণত কোথায় mount হবে।
   - Mount point-এ আগে কোনো file থাকলে mount থাকা পর্যন্ত সেগুলো লুকিয়ে থাকে, মুছে যায় না।
   - Windows-এ drive সাধারণত `D:` বা `E:`-এর মতো drive letter পায়।

   </blockquote>
   </details>

### OS Kernel Concept (1)

1. **The main program in an operating system is called:** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 232 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1021]*  
   A) kernel  
   B) file manager  
   C) Directory  
   D) NOS

   answer: A — kernel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) kernel।** Operating system-এর একেবারে কেন্দ্রের program হলো kernel, যে hardware আর অন্য সব program-এর মাঝখানে বসে সবকিছু চালায়।

   **আগে বেসিকটা বুঝি**

   **Operating system** একটি মাত্র program নয়, অনেকগুলো program-এর দল: file দেখার program, settings, command লেখার জায়গা ইত্যাদি। এই দলের নেতা হলো **kernel**। ইংরেজিতে kernel মানে বীজের ভেতরের শাঁস, অর্থাৎ আসল অংশ।

   Kernel যা করে:

   - কোন process কখন CPU পাবে ঠিক করে।
   - কাকে কতটুকু memory দেওয়া হবে ঠিক করে।
   - Disk, keyboard, printer-এর মতো device চালায়।

   ![ওপরে applications, মাঝে kernel, নিচে CPU, memory ও devices](images/operating-system-kernel-between-apps-and-hardware.webp)
   *মাঝের স্তরটি দেখুন: application সরাসরি hardware-এ পৌঁছায় না, kernel হয়ে যায়।*

   **মনে রাখার সহজ উপায়**

   ধরুন একটি program disk থেকে file পড়তে চায়।

   - ধাপ ১: সে নিজে disk ছুঁতে পারে না, কারণ সে চলে **user mode**-এ (সীমিত ক্ষমতা)।
   - ধাপ ২: সে kernel-কে অনুরোধ করে। এই অনুরোধের নাম **system call**।
   - ধাপ ৩: kernel চলে **kernel mode**-এ (পুরো ক্ষমতা)। সে file এনে দেয়।

   সবাইকে যার কাছে যেতে হয়, সেই-ই main program। তাই উত্তর kernel।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) File manager শুধু file আর folder দেখায় ও সামলায়, পুরো system চালায় না।
   - (C) Directory হলো folder, এটি কোনো program-ই নয়।
   - (D) NOS মানে Network Operating System। এটি এক ধরনের OS, OS-এর ভেতরের main program নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Kernel-এর ধরন | মূল কথা | উদাহরণ |
   |---|---|---|
   | Monolithic | OS-এর প্রায় সব সেবা kernel-এর ভেতরে | Linux |
   | Microkernel | শুধু জরুরি অংশ ভেতরে, বাকি user space-এ | MINIX 3, QNX |
   | Hybrid | দুটির মিশ্রণ | Windows NT, XNU (macOS) |

   - Computer চালু হলে bootloader-এর পরেই kernel RAM-এ ওঠে, আর বন্ধ হওয়া পর্যন্ত সেখানেই থাকে।
   - **Shell** হলো user আর kernel-এর মাঝের দোভাষী, সে আপনার command নেয়।
   - Program kernel-এর সেবা চায় system call দিয়ে, যেমন `open`, `read`, `fork`।

   </blockquote>
   </details>

## OS Concepts & Multiprogramming (29)

1. **Which Windows Server feature manages users and computers through centralized policies?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Group Policy  
   B) Disk Cleanup  
   C) Windows Defender  
   D) Task Scheduler

   answer: A — Group Policy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Group Policy।** এক জায়গায় নিয়ম বানিয়ে তা একসাথে অনেক user আর computer-এ চালু করার ব্যবস্থাই Group Policy।

   **আগে বেসিকটা বুঝি**

   একটি ব্যাংকে 500টি computer আছে ভাবুন। নিয়ম হলো: password শক্ত হতে হবে, USB drive চলবে না। একটি একটি করে 500টিতে বসালে সপ্তাহ লেগে যাবে।

   - **Windows Server**: এমন Windows, যা অন্য অনেক computer-কে সেবা ও নিয়ন্ত্রণ দেয়।
   - **Active Directory (AD)**: সেই server-এ রাখা তালিকা, যেখানে প্রতিষ্ঠানের সব user ও computer-এর নাম থাকে।
   - **Policy**: নিয়ম বা setting।
   - **Group Policy Object (GPO)**: অনেকগুলো নিয়মের একটি প্যাকেট।

   **মনে রাখার সহজ উপায়**

   - ধাপ ১: admin একটি GPO বানালেন, তাতে লিখলেন "USB বন্ধ"।
   - ধাপ ২: GPO-টি AD-র একটি অংশের সাথে জুড়ে দিলেন। সেটি হতে পারে পুরো domain (এক নিয়ন্ত্রণে থাকা সব computer) বা একটি **OU** (Organizational Unit, যেমন শুধু ক্যাশ শাখা)।
   - ধাপ ৩: ওই অংশের computer-গুলো নিজেরাই নিয়মটি নিয়ে নেয়। সাধারণত প্রায় 90 মিনিট পরপর তারা নতুন নিয়ম আছে কি না দেখে।

   প্রশ্নের "**centralized policies**" শব্দে "policies" আছে, উত্তরেও "Policy"। এই মিলটিই মনে রাখুন।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Disk Cleanup একটি computer-এর অদরকারি file মুছে disk-এ জায়গা খালি করে।
   - (C) Windows Defender virus ও malware ঠেকায়, user সামলায় না।
   - (D) Task Scheduler ঠিক করা সময়ে program চালায়, যেমন প্রতি রাতে backup।

   **পরীক্ষার জন্য মনে রাখুন**

   - নিয়ম চালুর ক্রম: **Local → Site → Domain → OU (LSDOU)**। সাধারণত যেটি শেষে চালু হয় সেটিই জেতে।
   - `gpupdate /force`: এখনই সব policy আবার চালু করো।
   - `gpresult`: কোন policy চালু হয়েছে তা দেখাও।
   - `gpedit.msc`: একটি computer-এর Local Group Policy Editor; Windows Home edition-এ থাকে না।

   </blockquote>
   </details>

2. **Which Windows command scans and repairs corrupted system files using cached copies?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) chkdsk /f  
   B) sfc /scannow  
   C) ipconfig /flushdns  
   D) diskpart

   answer: B — sfc /scannow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) sfc /scannow।** এই command Windows-এর নিজের file-গুলো পরীক্ষা করে, আর নষ্ট file পেলে জমা রাখা ভালো কপি দিয়ে বদলে দেয়।

   **আগে বেসিকটা বুঝি**

   - **System file**: Windows চলার জন্য যে file-গুলো লাগে। এগুলো নষ্ট হলে Windows অদ্ভুত আচরণ করে বা crash করে।
   - **Corrupted**: file আছে, কিন্তু ভেতরের লেখা নষ্ট।
   - **Cached copy**: Windows আগেই আলাদা জায়গায় রেখে দেওয়া একটি ভালো কপি। বাসার চাবির বাড়তি সেটের মতো।

   **মনে রাখার সহজ উপায়**

   Command-টি ভেঙে পড়ুন, নামেই কাজ লেখা আছে:

   | অংশ | মানে |
   |---|---|
   | `sfc` | **S**ystem **F**ile **C**hecker, system file পরীক্ষক |
   | `/scannow` | scan now, এখনই পরীক্ষা করো |

   চালানোর নিয়ম:

   - ধাপ ১: Command Prompt খুলুন **Run as administrator** দিয়ে।
   - ধাপ ২: লিখুন `sfc /scannow`, আর 100% হওয়া পর্যন্ত window বন্ধ করবেন না।
   - ধাপ ৩: ভালো কপিগুলোও নষ্ট থাকলে sfc ব্যর্থ হতে পারে। এজন্য Microsoft আগে `DISM.exe /Online /Cleanup-image /Restorehealth` চালাতে বলে, যা Windows Update থেকে ভালো file এনে দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) `chkdsk /f` পরীক্ষা করে **disk ও তার file system**, অর্থাৎ file রাখার ব্যবস্থায় ভুল আছে কি না। Windows-এর নিজের file ঠিক আছে কি না তা দেখে না। এই দুটিই সবচেয়ে বেশি গুলিয়ে যায়।
   - (C) `ipconfig /flushdns` মোছে DNS cache, মানে website-এর নাম আর IP address-এর মনে রাখা তালিকা। এটি network-এর কাজ।
   - (D) `diskpart` দিয়ে disk ভাগ করা হয়, partition বানানো বা মোছা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - System file ঠিক করা: `sfc /scannow`।
   - sfc যে কপির ওপর ভরসা করে তা ঠিক করা: **DISM**।
   - Disk-এর ভুল ঠিক করা: `chkdsk /f`; bad sector খোঁজা ও পড়া যায় এমন data উদ্ধার: `chkdsk /r`।
   - IP address দেখা: `ipconfig`।

   </blockquote>
   </details>

3. **Which Windows startup mode loads the operating system with minimal drivers and services for troubleshooting?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Hibernate Mode  
   B) Safe Mode  
   C) Sleep Mode  
   D) Audit Mode

   answer: B — Safe Mode  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Safe Mode।** Safe Mode-এ Windows শুধু একেবারে দরকারি জিনিস নিয়ে চালু হয়, তাই সমস্যা কোথায় তা খুঁজে বের করা সহজ হয়।

   **আগে বেসিকটা বুঝি**

   - **Driver**: ছোট program, যা Windows-কে কোনো যন্ত্র (printer, graphics card) চালাতে শেখায়।
   - **Service**: পেছনে চুপচাপ চলতে থাকা program।
   - **Troubleshooting**: সমস্যার কারণ খুঁজে ঠিক করা।

   সাধারণভাবে চালু হলে Windows অনেক driver আর service একসাথে তোলে। এর একটি নষ্ট হলে পুরো Windows আটকে যেতে পারে।

   **মনে রাখার সহজ উপায়**

   ঘরের বিদ্যুৎ বারবার চলে গেলে মিস্ত্রি কী করেন? সব যন্ত্র খুলে শুধু একটি বাতি জ্বালান। বাতি ঠিক থাকলে বোঝা যায়, দোষ খুলে রাখা কোনো যন্ত্রের। Safe Mode হুবহু এই কৌশল।

   - ধাপ ১: Safe Mode-এ চালু করলাম, শুধু basic driver উঠল।
   - ধাপ ২: সমস্যা আর নেই? তাহলে Windows-এর মূল অংশ ও basic driver-এর দোষ নয়।
   - ধাপ ৩: সন্দেহ যায় নতুন বসানো driver বা program-এর দিকে। সেটি সরিয়ে আবার স্বাভাবিকভাবে চালু করি।

   প্রশ্নের "minimal drivers and services" কথাটিই Safe Mode-এর সংজ্ঞা।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Hibernate Mode: RAM-এর সবকিছু disk-এ লিখে computer বন্ধ করে। এটি বিদ্যুৎ বাঁচানোর উপায়।
   - (C) Sleep Mode: RAM চালু রেখে বাকি প্রায় সব বন্ধ, তাই দ্রুত ফেরা যায়। এটিও বিদ্যুৎ বাঁচানোর জন্য।
   - (D) Audit Mode: computer বিক্রির আগে নির্মাতা কোম্পানি এতে Windows সাজায়, নিজের driver ও app বসায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Mode | তথ্য কোথায় থাকে | বিদ্যুৎ |
   |---|---|---|
   | Sleep | RAM-এ | সামান্য লাগে |
   | Hibernate | disk-এর `hiberfil.sys` file-এ | প্রায় লাগে না |

   - Safe Mode-এ যাওয়া: Troubleshoot → Advanced options → **Startup Settings** → Restart।
   - অথবা `msconfig` → Boot tab → **Safe boot**। কাজ শেষে টিক তুলে দিতে হয়, নইলে বারবার Safe Mode-এই চালু হবে।
   - Network লাগলে বাছতে হয় Safe Mode with Networking।

   </blockquote>
   </details>

4. **Which of the following is responsible for managing processes, memory, and hardware resources?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 779]*  
   (a) Web browser  
   (b) Operating system  
   (c) Text editor  
   (d) Compiler only

   answer: b — Operating system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Operating system।** Process, memory আর hardware, তিনটিরই ভাগ-বাটোয়ারা ও দেখাশোনা করে operating system।

   **আগে বেসিকটা বুঝি**

   Computer-এ দুই ধরনের software আছে:

   - **System software**: computer-কেই চালায়। Operating system (OS) এর প্রধান উদাহরণ।
   - **Application software**: আপনার নির্দিষ্ট একটি কাজ করে, যেমন লেখা বা web দেখা।

   OS-কে একটি বাড়ির ম্যানেজার ভাবুন। ভাড়াটিয়ারা (program) সবাই পানি, বিদ্যুৎ, লিফট চায়। ম্যানেজার ঠিক করেন কে কখন কতটুকু পাবে, যেন ঝগড়া না লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের তিনটি শব্দ একটি একটি করে মেলাই:

   | প্রশ্নে যা আছে | সহজ মানে | OS কী করে |
   |---|---|---|
   | processes | চলমান program | চালু করে, থামায়, CPU-র পালা ঠিক করে |
   | memory | RAM | কাকে কতটুকু দেওয়া হলো তার হিসাব রাখে, শেষে ফেরত নেয় |
   | hardware resources | disk, printer, keyboard | driver-এর মাধ্যমে চালায় ও ভাগ করে দেয় |

   তিনটি কাজই একসাথে করে, এমন নাম option-এ একটিই: Operating system।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Web browser একটি application, web page দেখায়। সে নিজেই memory পায় OS-এর কাছ থেকে।
   - (c) Text editor-ও application, লেখা তৈরি ও বদলানোর জন্য।
   - (d) Compiler মানুষের লেখা source code-কে machine code-এ অনুবাদ করে। Computer-এর resource ভাগ করা তার কাজ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - OS-এর আরেক পরিচয়: **resource manager** বা resource allocator।
   - প্রধান কাজ: process, memory, file ও device management, আর security।
   - OS-এর মূল অংশ **kernel**; user-এর command নেয় **shell**।
   - উদাহরণ: Windows, Linux, macOS, Android, iOS।

   </blockquote>
   </details>

5. **Which one is the example of open-source operating system?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Windows 11  
    খ) Mozilla Firefox  
    গ) iOS  
    ঘ) Linux

   answer: ঘ — Linux  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: the fourth option, Linux.** Linux is an open-source operating system: its source code is free for anyone to read, change and share.

   *Open-source* software is released under a licence that lets users see and modify the source code. Linux was started by Linus Torvalds in 1991 and is released under the GNU General Public License (GPL). Many distributions are built on it, such as Ubuntu, Fedora, Debian and Red Hat. Android also uses the Linux kernel.

   Why the other options are wrong:
   - **Windows 11** is a *proprietary* (closed-source) operating system owned by Microsoft.
   - **Mozilla Firefox** is open-source, but it is a **web browser**, not an operating system.
   - **iOS** is Apple's proprietary operating system for iPhones.

   **Remember for the exam**

   | Open-source OS | Proprietary OS |
   |---|---|
   | Linux (Ubuntu, Fedora, Debian) | Windows |
   | FreeBSD, OpenBSD | macOS, iOS |
   | Android (AOSP base) | Solaris (Oracle) |

   - Linux kernel creator: **Linus Torvalds (1991)**; licence: **GPL**.
   - Linux mascot: the penguin **Tux**.
   - Other open-source software: Firefox, LibreOffice, Apache, MySQL.

   </blockquote>
   </details>

6. **A computer operator in an organization has accidentally deleted an important document. How can the document be recovered?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 824]*  
   (a) By formatting the hard disk  
   (b) By restoring from the Recycle Bin or backup copy  
   (c) By installing a new operating system  
   (d) By deleting temporary files

   answer: b — By restoring from the Recycle Bin or backup copy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) By restoring from the Recycle Bin or backup copy.** A file deleted in Windows normally goes to the Recycle Bin first, and it can be put back from there or copied back from a backup.

   When you delete a file from a local hard disk in Windows (with the Delete key), the file is not destroyed. It is moved to the *Recycle Bin*, a special folder that holds deleted items. You open the Recycle Bin, right-click the file and choose **Restore**, and it goes back to its original folder. If the file was deleted with **Shift + Delete**, or the Recycle Bin was emptied, you need a *backup* — a copy stored elsewhere (external disk, server or cloud) — or file-recovery software.

   Why the other options are wrong:
   - **(a) Formatting** erases the whole disk and makes recovery much harder.
   - **(c) Installing a new OS** can overwrite the space where the deleted file still lies.
   - **(d) Deleting temporary files** does nothing to bring the document back.

   **Remember for the exam**
   - **Shift + Delete** deletes permanently, skipping the Recycle Bin.
   - Files deleted from USB drives or network shares usually do not go to the Recycle Bin.
   - macOS calls it **Trash**.
   - Regular backups (3-2-1 rule: 3 copies, 2 media, 1 off-site) are the safest protection.

   </blockquote>
   </details>

7. **If a process fails, most operating system write the error information to a ----** *[Officer (IT) 2026 NPU PreliAna 581], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 867]*  
   (a) new file  
   (b) another running file  
   (c) log file  
   (d) database

   answer: c — log file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) log file.** When a process fails, the operating system writes the error information to a log file so that the problem can be studied later.

   A *log file* is a file where the system keeps a time-stamped record of events, such as errors, warnings and start-ups. If a process ends abnormally, the OS writes an error message to such a log. It may also write a *core dump* (a copy of the process's memory at the moment of failure) for a debugger. Administrators and programmers read these logs to find out why the failure happened.

   Why the other options are wrong:
   - **(a) A new file** — the OS does not create a random new file for each error; it appends to standard log files.
   - **(b) Another running file** — writing into another program's file would damage it.
   - **(d) Database** — not the standard place; logs are plain files.

   **Remember for the exam**
   - Linux logs live in `/var/log` (for example `/var/log/syslog`, `/var/log/messages`); `journalctl` reads systemd logs.
   - Windows uses the **Event Viewer** (`eventvwr.msc`) with Application, System and Security logs.
   - **Core dump** = memory image of a crashed process; **crash dump** = memory image when the whole OS crashes.

   </blockquote>
   </details>

8. **Which OS concept allows multiple processes to run simultaneously? [ কোন OS concept একাধিক process একসাথে চলার অনুমতি দেয়?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 219]*  
   (a) Multithreading  
   (b) Multiprocessing  
   (c) Multilevel Queue  
   (d) Time slicing

   answer: b — Multiprocessing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Multiprocessing.** Multiprocessing uses two or more CPUs (or cores), so several processes really run at the same instant, one on each processor.

   A *process* is a program that is running, with its own memory space. In a *multiprocessing* system the computer has more than one processor. The operating system gives different processes to different processors, so they execute **simultaneously** (true parallelism), not just by taking turns. This raises the amount of work done per second (throughput) and keeps the system working if one processor fails.

   **Why the other options are wrong**
   - **(a) Multithreading:** splits **one** process into several *threads* (light-weight units that share the process's memory). It is about many threads inside one process, not many processes.
   - **(c) Multilevel Queue:** a CPU *scheduling* method that puts processes into separate ready queues (for example system, interactive, batch). It decides order; it does not add processors.
   - **(d) Time slicing:** gives each process a small time slot on one CPU in turn (used by Round Robin). The processes only *appear* to run together; this is concurrency, not simultaneous execution.

   **Remember for the exam**

   | Term | Key idea |
   |---|---|
   | Multiprogramming | Several programs in memory; CPU switches when one waits for I/O |
   | Multitasking | Time sharing; fast switching gives the illusion of parallel work |
   | Multithreading | Many threads in one process, sharing memory |
   | Multiprocessing | Many CPUs; processes run truly in parallel |

   - Symmetric multiprocessing (SMP): every CPU is equal and runs the OS. Asymmetric: one master CPU controls the others.
   - Creating a process is costly; creating a thread is cheap.

   </blockquote>
   </details>

9. **Spooling is generally used for:** *[49th Special BCS NPU PreliAna 580], [49th Special BCS NPU PreliAna 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 848]*  
   (a) CPU scheduling  
   (b) deadlock detection  
   (c) printer management  
   (d) memory allocation

   answer: c — printer management  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) printer management.** Spooling stores print jobs on disk in a queue, and the printer takes them one by one, so programs do not have to wait for the slow printer.

   *SPOOL* stands for **Simultaneous Peripheral Operations On-Line**. The CPU is very fast but devices like printers are slow. With spooling, when a program prints, its output is written quickly to a *spool* — a queue on the disk — and the program carries on with other work. A background program called the *spooler* sends the jobs to the printer in order. So many users can "print" at the same time, while the printer handles one job at a time. Spooling overlaps the I/O of one job with the computation of other jobs.

   ![Spooling versus buffering: in spooling, input and output devices exchange data with the CPU through a spool on secondary storage; in buffering, a small area of RAM is used](images/operating-system-spooling-vs-buffering.png)
   *Figure: Spooling uses the disk as a large buffer; buffering uses a small area of RAM. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) CPU scheduling** is done by the short-term scheduler, not spooling.
   - **(b) Deadlock detection** uses resource-allocation graphs and algorithms.
   - **(d) Memory allocation** is handled by the memory manager.

   **Remember for the exam**

   | Spooling | Buffering |
   |---|---|
   | Uses disk (secondary storage) | Uses a small area of RAM |
   | Overlaps I/O of one job with computation of another | Overlaps I/O and computation of the same job |
   | Many jobs can wait in the queue | Holds data for one job |

   - Classic example: print spooler; another example: batch job input from card readers.

   </blockquote>
   </details>

10. **Multi Programming (Or Multi-tasking) enables more than a single process to apparently execute simultaneously. How is this achieved on a uniprocessor?** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 BTBX 383 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** On a single CPU, multiprogramming is achieved by **time-sharing the CPU with fast context switching**. The OS runs one process for a short time, then saves its state and switches to another, so quickly that all of them appear to run at the same time.

   A uniprocessor can execute only one instruction stream at any instant, so the "simultaneous" running is only apparent (this is called **concurrency**, not true **parallelism**). It works like this:

   - Several processes are kept in memory, waiting in the **ready queue**.
   - The **CPU scheduler** picks one process and the **dispatcher** gives it the CPU.
   - The process runs until its **time slice** (quantum) ends, signalled by a **timer interrupt**, or until it **blocks** for I/O (e.g. waiting for the disk or keyboard).
   - The OS then performs a **context switch**: it saves the current process's registers, program counter and other state in its **PCB** (*Process Control Block*), and loads the saved state of the next process.
   - This repeats every few milliseconds. Since the CPU switches so fast, the user sees all programs making progress together.

   A big gain comes from overlapping CPU work with I/O: while one process waits for slow I/O, another uses the CPU, so the CPU is rarely idle.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Multiprogramming | Several programs in memory; CPU switches when one waits for I/O |
   | Multitasking / time-sharing | CPU switches on a timer too, giving quick response to users |
   | Multiprocessing | More than one CPU; true parallel execution |
   | Context switch | Saving one process's state and loading another's; pure overhead |
   | PCB | Stores process ID, state, program counter, registers |
   | Concurrency vs parallelism | Interleaved on one CPU vs at the same time on many CPUs |

   </blockquote>
   </details>

11. **The ______ system may manage a high degree of interaction between processes and is very useful for high speed and real-time processing.** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 25 (ET: BIBM)]*  
   (a) strongly coupled and loosely cohesive  
   (b) loosely coupled and strongly cohesive  
   (c) loosely coupled and loosely cohesive  
   (d) strongly coupled and strongly cohesive

   answer: d — strongly coupled and strongly cohesive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) strongly coupled and strongly cohesive.** A *strongly (tightly) coupled* multiprocessor system shares memory and a common clock, so its processes can interact a lot and very fast, which suits high-speed and real-time work.

   In a *tightly coupled* (strongly coupled) system, several processors share one main memory and are connected by a high-speed bus. Processes on different processors can exchange data simply by reading and writing shared memory, so the degree of interaction is high and communication is quick. This makes such systems useful for high-speed and real-time processing. In a *loosely coupled* system (a distributed system), each processor has its own memory and they talk by sending messages over a network, which is slower; it suits jobs that need little interaction. "Cohesive" here means the system works as one closely bound unit, which also fits a tightly coupled design.

   ![Multiprocessing: several CPUs, each with registers and cache, connected to one shared memory](images/operating-system-multiprocessing-os.webp)
   *Figure: In a multiprocessor system, all CPUs share one memory. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a)** "loosely cohesive" goes against a system built to act as one tightly integrated unit.
   - **(b)** and **(c)** are "loosely coupled", which is the opposite: low interaction, message passing, slower.

   **Remember for the exam**

   | Tightly coupled | Loosely coupled |
   |---|---|
   | Shared memory | Each node has its own memory |
   | Shared clock, one OS | Separate clocks, often separate OS copies |
   | High interaction, fast | Low interaction, message passing |
   | Multiprocessor | Distributed system / multicomputer |
   | Suits real-time, high-speed tasks | Suits jobs with little interaction |

   </blockquote>
   </details>

12. **Which one is an embedded operating system?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 52 (ET: N/A)]*  
   (ক) UNIX  
   (খ) MS windows XP  
   (গ) Windows CE  
   (ঘ) Windows NET

   answer: গ — Windows CE  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: the third option, Windows CE.** Windows CE is Microsoft's compact operating system built for embedded and handheld devices.

   An *embedded operating system* is a small OS that runs inside a device built for one special job, such as a handheld scanner, car navigation unit, ATM or industrial controller. It must use little memory and often must respond in real time. Windows CE (first released in 1996, later renamed Windows Embedded Compact) was designed for exactly this. It ran on Pocket PCs and Windows Mobile phones, and it is a *real-time operating system* (RTOS) with its own small kernel, separate from the Windows NT kernel.

   Why the other options are wrong:
   - **UNIX** is a general-purpose, multi-user OS for servers and workstations.
   - **MS Windows XP** is a desktop OS for personal computers.
   - **Windows NET** (Windows .NET Server, later Windows Server 2003) is a server OS, not an embedded one.

   **Remember for the exam**
   - Other embedded / real-time OS: **VxWorks, QNX, FreeRTOS, Embedded Linux, Symbian**.
   - Windows CE → Windows Mobile → Windows Phone 7 (CE-based).
   - Hard real-time = deadlines must never be missed (e.g., airbag); soft real-time = an occasional miss is tolerated (e.g., video streaming).

   </blockquote>
   </details>

13. **Which initial program is called at the starting of a computer?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 81 (ET: N/A)]*  
   a. Computer Startup Loader  
   b. Operating System Details  
   c. Bootstrap Loader  
   d. Hardware System Details

   answer: c — Bootstrap Loader  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Bootstrap Loader.** The bootstrap loader is the first small program that runs when a computer is switched on; it loads the operating system into memory.

   When the power comes on, RAM is empty, so the CPU starts executing code stored in non-volatile *firmware* (ROM/flash), such as the BIOS or UEFI. This code first runs the *POST* (Power-On Self-Test) to check the hardware. Then the *bootstrap loader* finds the boot device and loads the boot loader from it (for example from the Master Boot Record), which in turn loads the OS kernel into RAM and hands control to it. The name comes from "pulling yourself up by your bootstraps": a tiny program starts a much bigger one.

   ![Booting process: System startup BIOS, then MBR bootloader, GRUB, kernel init, INIT, run level](images/operating-system-booting-process.png)
   *Figure: The stages of the booting process (Linux example). Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **a. Computer Startup Loader** is not a standard term.
   - **b. Operating System Details** is information, not a program that runs at start-up.
   - **d. Hardware System Details** is also just information; hardware checking is done by POST.

   **Remember for the exam**
   - Boot sequence: **Power on → BIOS/UEFI → POST → bootstrap loader → boot loader (GRUB, Windows Boot Manager) → kernel → init/systemd**.
   - Bootstrap program is stored in **ROM/EEPROM (firmware)**.
   - **Cold boot** = starting from power-off; **warm boot** = restart without cutting power (Ctrl+Alt+Del).
   - MBR is the first sector (512 bytes) of the disk.

   </blockquote>
   </details>

14. **What is the mean of the Booting in the system?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 137 (ET: N/A)]*  
   a. Restarting computer  
   b. Install the program  
   c. To scan  
   d. To turn off

   answer: a — Restarting computer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Restarting computer.** Booting means starting (or restarting) a computer so that the operating system is loaded into memory and made ready to use. Among the given options, only "restarting computer" describes this.

   *Booting* is the start-up process of a computer. When you turn on or restart a machine, firmware runs a self-test, the bootstrap loader finds the operating system on the disk and loads it into RAM, and then the OS takes control. Strictly, starting a computer from power-off is a *cold boot*, and restarting a running computer is a *warm boot* or *reboot*. Both are booting, so "restarting computer" is the best match here.

   Why the other options are wrong:
   - **b. Install the program** is installation, not booting.
   - **c. To scan** means checking for viruses or reading a document; it is not booting.
   - **d. To turn off** is shutting down, the opposite of booting.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Cold boot (hard boot) | Start from power-off |
   | Warm boot (soft boot) | Restart without turning power off (Ctrl+Alt+Del / Restart) |
   | POST | Power-On Self-Test of hardware |
   | Bootstrap loader | First program that loads the OS |
   | Dual boot | Choice of two OS at start-up |

   </blockquote>
   </details>

15. **What is LINUX?** *[BREB Assistant Enforcement Coordinator 2021 CMPCT 140 (ET: N/A)]*  
   ক. Operating System  
   খ. Application Program  
   গ. Antivirus software  
   ঘ. Firewall

   answer: ক — Operating System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: the first option, Operating System.** Linux is an open-source, Unix-like operating system.

   An *operating system* is the main system software that manages the computer's hardware and runs other programs. Strictly, "Linux" is the name of the *kernel* (the core of the OS) written by Linus Torvalds in 1991. Complete systems built around this kernel, with tools and a desktop, are called *Linux distributions* — for example Ubuntu, Fedora, Debian, Linux Mint and Red Hat Enterprise Linux. Linux is free, open-source (GPL licence) and multi-user, and it runs on most web servers, supercomputers and, through Android, on most smartphones.

   Why the other options are wrong:
   - **Application Program** — an application (like MS Word or a browser) runs *on* an OS; Linux is the OS itself.
   - **Antivirus software** — antivirus programs (e.g. ClamAV) can run on Linux, but Linux is not one.
   - **Firewall** — Linux has firewall tools (`iptables`, `nftables`), but Linux itself is an OS.

   **Remember for the exam**
   - Creator: **Linus Torvalds, 1991**; mascot: **Tux** the penguin.
   - Licence: **GNU GPL**; Linux is **Unix-like**, not Unix.
   - Default shell in most distributions: **bash**.
   - Android is based on the Linux kernel.

   </blockquote>
   </details>

16. **In a computer, folder opening is denied by which of the following names?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)]*  
   A) con  
   B) com  
   C) mak  
   D) make

   answer: A — con  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) con.** `CON` is a reserved device name in Windows (it means the *console*: keyboard and screen), so a file or folder cannot be created or opened with that name.

   Since MS-DOS, Windows has kept some names for devices. When a program uses one of these names, Windows treats it as the device, not as a file. So if you try to create or open a folder named `con`, Windows refuses (it says the name is invalid or reserved). Microsoft's file-naming rules list these reserved names: **CON, PRN, AUX, NUL, COM1–COM9 and LPT1–LPT9**. The rule also covers the same names with an extension, such as `con.txt`, and it ignores upper or lower case.

   Why the other options are wrong:
   - **B) com** — only `COM1` to `COM9` (serial ports) are reserved; plain `com` is allowed.
   - **C) mak** — an ordinary name; `.mak` is just a makefile extension.
   - **D) make** — an ordinary name (also a build tool on Linux), allowed as a folder name.

   **Remember for the exam**

   | Reserved name | Device |
   |---|---|
   | CON | Console (keyboard/screen) |
   | PRN | Printer |
   | AUX | Auxiliary device |
   | NUL | Null device (discards data) |
   | COM1–COM9 | Serial ports |
   | LPT1–LPT9 | Parallel (printer) ports |

   - Characters not allowed in Windows file names: `\ / : * ? " < > |`.

   </blockquote>
   </details>

17. **Which of the following contains configuration information of a window?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 163 (ET: N/A)]*  
   A) .exe  
   B) .ini  
   C) .dill  
   D) .chm

   answer: B — .ini  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) .ini.** An `.ini` (initialization) file is a plain-text file that stores configuration settings for Windows and for programs.

   An INI file is organised into *sections* written in square brackets, and each section holds `key = value` pairs. A program reads its INI file when it starts, to learn its settings. Older Windows versions kept system settings in `win.ini` and `system.ini`; today Windows still uses `desktop.ini` to store how a folder looks (its icon, for example). Newer Windows versions keep most settings in the *Registry* instead.

   ```ini
   ; display settings
   [window]
   width = 800
   title = Main Editor
   ```

   Why the other options are wrong:
   - **A) .exe** is an executable program file, not a settings file.
   - **C) .dill** is not a real Windows extension (it is probably a misprint of `.dll`, Dynamic Link Library — a library of shared code, not configuration).
   - **D) .chm** is a Compiled HTML Help file used for help documents.

   **Remember for the exam**
   - `.ini` → configuration; `.sys` → system/driver file; `.dll` → shared library; `.bat` → batch script; `.log` → log file; `.tmp` → temporary file.
   - Comments in INI files start with `;`.
   - Modern Windows stores most configuration in the **Registry** (edited with `regedit`).

   </blockquote>
   </details>

18. **Where is the Boot strapping program stored?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999]*  
   A) ROM  
   B) Hard disk  
   C) CD  
   D) RAM

   answer: A — ROM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) ROM.** The bootstrap program is stored in ROM (firmware), because it must already be there the moment the power is switched on.

   *ROM* (Read-Only Memory) is *non-volatile*: it keeps its contents without power. *RAM* is *volatile*: it is empty when the computer starts. So the first instructions the CPU runs must come from ROM (today usually flash memory/EEPROM holding the BIOS or UEFI firmware). This bootstrap code tests the hardware, finds the boot device and loads the operating system from the disk into RAM.

   Why the other options are wrong:
   - **B) Hard disk** stores the operating system and the second-stage boot loader (in the MBR or EFI partition), but the CPU cannot read the disk until the ROM code has started it.
   - **C) CD** is only an optional boot device; the code that reads it is itself in ROM.
   - **D) RAM** is empty at power-on, so the bootstrap program cannot be stored there.

   **Remember for the exam**
   - Firmware = software stored in ROM/flash (BIOS, UEFI).
   - ROM types: **PROM** (program once), **EPROM** (erase with UV light), **EEPROM** (erase electrically; flash is a kind of EEPROM).
   - After the bootstrap program, the **kernel** is loaded into RAM.
   - **MBR** = first 512-byte sector of the boot disk; holds the boot loader and partition table.

   </blockquote>
   </details>

19. **Which one of the first 64-bit operating system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963]*  
   A) Windows Vista  
   B) Mac  
   C) Linux  
   D) Windows XP

   answer: C — Linux  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Linux.** Of the four options, Linux was the first to run as a 64-bit operating system: it was ported to DEC's 64-bit Alpha processor in the mid-1990s (1994–1995).

   A *64-bit operating system* uses 64-bit registers and memory addresses, so it can address far more than the 4 GB limit of 32-bit systems. Linus Torvalds started porting Linux to the 64-bit DEC Alpha chip in 1994, and it ran there by 1995. Microsoft's first 64-bit desktop Windows came much later. Note that 64-bit Unix systems existed even before Linux (Cray UNICOS in 1985, DEC OSF/1 for Alpha in 1993), but none of them is among the options.

   Why the other options are wrong:
   - **A) Windows Vista** (2007) came with 64-bit editions, but after Windows XP's.
   - **B) Mac** — Mac OS X gained partial 64-bit support in 10.4 Tiger (2005) and became fully 64-bit later.
   - **D) Windows XP** — Windows XP 64-Bit Edition (for Intel Itanium) was released in 2001 and XP Professional x64 Edition in 2005, both well after 64-bit Linux.

   **Remember for the exam**
   - 32-bit OS can address at most $2^{32}$ bytes = 4 GB of RAM.
   - First 64-bit Windows: **Windows XP 64-Bit Edition (2001, Itanium)**.
   - 64-bit x86 architecture is called **x86-64 / AMD64** (designed by AMD, 2003).

   </blockquote>
   </details>

20. **Which one is the first 64-bit operating system?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   (a) Windows Vista  
   (b) Mac  
   (c) Worm  
   (d) Spyware

   answer: b — Mac  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Mac.** Of the four options only Windows Vista and Mac are operating systems, and Apple's Mac OS X added 64-bit support before Windows Vista was released.

   A **64-bit operating system** is an OS that can use a 64-bit processor fully. It can run 64-bit programs and address far more than 4 GB of RAM. Apple's Power Mac G5 (2003) was the first 64-bit personal computer, and Mac OS X Panther and Tiger (2003–2005) added 64-bit support step by step. Windows Vista arrived only in 2007. Note that, strictly speaking, neither option is the very first 64-bit OS: Cray's UNICOS (a 64-bit Unix, mid-1980s) and DEC's OSF/1 for the Alpha chip (1993) came much earlier. Exams that ask this question expect "Mac" from the given list.

   **Why the other options are wrong**
   - (a) Windows Vista — came in 2007, after 64-bit Mac OS X and even after Windows XP x64 (2005).
   - (c) Worm — a self-copying malware program, not an OS.
   - (d) Spyware — malware that secretly collects user data, not an OS.

   **Remember for the exam**

   | OS / system | 64-bit milestone |
   |---|---|
   | Cray UNICOS | about 1985, early 64-bit Unix |
   | DEC OSF/1 (Digital UNIX) | 1993, on 64-bit Alpha |
   | Windows XP Professional x64 | 2005 |
   | Mac OS X Tiger | 2005, 64-bit command-line apps |
   | Windows Vista | 2007, first mainstream desktop Windows sold in 32- and 64-bit |
   | Mac OS X Snow Leopard | 2009, first fully 64-bit Mac OS |

   - A 32-bit OS can address at most $2^{32}$ bytes = 4 GB of memory.
   - Worm, virus, trojan, spyware and ransomware are all types of **malware**.

   </blockquote>
   </details>

21. **Who preside the interface between a process and the OS?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 193 (ET: N/A)]*  
   (a) Kernel  
   (b) System calls  
   (c) Command  
   (d) Graphical user

   answer: b — System calls  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) System calls.** A *system call* is the programming interface through which a running process asks the operating system to do something for it.

   A **process** is a program in execution. It runs in **user mode**, where it cannot touch hardware directly. When it needs a service — read a file, create a new process, get memory, send data over the network — it makes a system call. The CPU then switches to **kernel mode**, the kernel does the job safely, and control returns to the process. So system calls are the gate between a process and the OS. In C programs we usually call library functions such as `printf()` or `fopen()`, and these library functions make the real system calls (`write()`, `open()`) for us.

   **Why the other options are wrong**
   - (a) Kernel — the kernel is the core of the OS itself, the thing being called, not the interface to it.
   - (c) Command — commands are typed by a user into a shell (the user's interface), not used by a process.
   - (d) Graphical user (interface) — a GUI is the interface between a *user* and the OS, not between a *process* and the OS.

   **Remember for the exam**

   | Type of system call | Unix examples |
   |---|---|
   | Process control | `fork()`, `exec()`, `exit()`, `wait()` |
   | File management | `open()`, `read()`, `write()`, `close()` |
   | Device management | `ioctl()`, `read()`, `write()` |
   | Information maintenance | `getpid()`, `alarm()`, `sleep()` |
   | Communication | `pipe()`, `shmget()`, `mmap()` |

   - User ↔ OS interface: **shell / GUI**. Process ↔ OS interface: **system call**.
   - A system call causes a switch from user mode to kernel mode (a *mode switch*).

   </blockquote>
   </details>

22. **Which O/S is recommended for real time system?** *[Combined Bank Maintenance Engineer 2018 CMPCT 227 (ET: N/A)]*  
   A) Windows  
   B) Unix  
   C) Oracle  
   D) None of this

   answer: D — None of this  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) None of this.** A real-time system needs a **real-time operating system (RTOS)**, and none of the printed options is one.

   A **real-time system** is a system where the answer must come within a fixed time limit called a *deadline*. Examples are airbag controllers, pacemakers, robot arms and air-traffic control. An RTOS is built for this: it has *predictable* (deterministic) scheduling, very low interrupt delay and priority-based preemption, so it can promise that a task finishes before its deadline. Ordinary Windows and Unix are **general-purpose, time-sharing** OSs. They try to be fair and fast on average, but they do not promise any deadline, so they are not recommended for real-time work.

   **Why the other options are wrong**
   - A) Windows — a general-purpose desktop/server OS with no timing guarantee.
   - B) Unix — a time-sharing OS; it shares the CPU fairly among users but gives no deadline guarantee. Only special real-time variants (like RTLinux or LynxOS) are real-time, not plain Unix.
   - C) Oracle — a database management system, not an operating system at all.

   **Remember for the exam**

   | Type | Deadline miss means | Example use |
   |---|---|---|
   | Hard real-time | system failure, can be dangerous | airbag, pacemaker, missile control |
   | Firm real-time | result becomes useless | some trading systems |
   | Soft real-time | only lower quality | video streaming, online games |

   - Examples of RTOS: **VxWorks, QNX, FreeRTOS, µC/OS (MicroC/OS), RTLinux, Windows CE**.
   - Key RTOS terms: deadline, determinism, low latency, priority-based preemptive scheduling.

   </blockquote>
   </details>

23. **Which OS is recommended for a real-time system?** *[Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1025], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 583]*  
   (a) Windows  
   (b) Unix  
   (c) Oracle  
   (d) µC/OS

   answer: d — µC/OS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) µC/OS.** µC/OS (MicroC/OS) is a **real-time operating system (RTOS)** kernel made for small embedded devices, so it is the right choice for a real-time system.

   A **real-time system** must give its output within a strict time limit called a *deadline*. An RTOS makes this possible with *deterministic* behaviour: a task with higher priority always preempts a lower one, and the time to react to an interrupt is small and known in advance. µC/OS is a small, priority-based, preemptive kernel written in C. It runs on microcontrollers inside things like medical devices, cars and industrial machines, where missing a deadline is not allowed. Some book answer keys print (a), but that is a mistake — ordinary Windows is a general-purpose OS.

   **Why the other options are wrong**
   - (a) Windows — a general-purpose OS; it gives good average speed but no deadline guarantee. (Only the separate embedded product Windows CE has real-time features.)
   - (b) Unix — a time-sharing OS designed for fairness among users, not for deadlines.
   - (c) Oracle — a database management system, not an OS.

   **Remember for the exam**
   - Common RTOS names: **µC/OS, VxWorks, QNX, FreeRTOS, RTLinux, LynxOS, Windows CE**.
   - Hard real-time: a missed deadline is a failure (airbag, pacemaker). Soft real-time: a missed deadline only lowers quality (video streaming).
   - RTOS scheduling is usually **priority-based and preemptive**; Rate Monotonic and Earliest Deadline First (EDF) are classic real-time scheduling algorithms.
   - General-purpose OS goal = high throughput and fairness; RTOS goal = predictability and meeting deadlines.

   </blockquote>
   </details>

24. **Generally what type of server OS is chosen, where security concern is a great issue?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
   A) Windows XP  
   B) Windows Server 2000  
   C) DOS V  
   D) UNIX

   answer: D — UNIX  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) UNIX.** When security is the main concern, a UNIX (or Unix-like) server OS is generally chosen because security is built into its design.

   UNIX was a **multi-user** system from the start. Every user has a user ID, and every file has an owner, a group and **read / write / execute permissions** for owner, group and others. Normal users cannot change system files; only the **root** (superuser) account can. Server programs usually run under their own limited accounts, so if one is attacked, the damage stays small. Malware that infects an ordinary user account cannot easily reach the whole system. This strong separation, plus decades of use on servers, is why UNIX is the usual answer when security matters.

   **Why the other options are wrong**
   - A) Windows XP — a desktop OS, not a server OS, and long out of support.
   - B) Windows Server 2000 — an old server OS with a weaker security record compared with UNIX.
   - C) DOS — a single-user, single-tasking OS with no file permissions or user accounts at all.

   **Remember for the exam**
   - UNIX file permission string: `rwxr-xr--` = owner (rwx), group (r-x), others (r--).
   - Numeric form: r = 4, w = 2, x = 1, so `chmod 754 file` gives `rwxr-xr--`.
   - `root` has user ID 0 and can override all permissions.
   - Passwords are stored in hashed form in `/etc/shadow`, readable only by root; `/etc/passwd` holds account information.
   - Unix-like server OSs: Linux, FreeBSD, Solaris, AIX, HP-UX.

   </blockquote>
   </details>

25. **The command password issued without an argument with change the password of –** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
   A) Root user  
   B) Current user  
   C) User with lowest user id  
   D) User with lowest group id

   answer: B — Current user  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Current user.** The command (`passwd`) run with no user name changes the password of the user who is logged in and running it.

   In Linux/Unix the `passwd` command changes an account's password. Its user-name argument is optional. If you leave it out, `passwd` works on *your own* account: it asks for your current password, then asks for the new password twice and checks that it is strong enough. Only the **superuser (root)** may give another user's name, as in `passwd alice`, and root does not need to know the old password. So a normal user can only ever change their own password.

   **Why the other options are wrong**
   - A) Root user — root's password changes only if root runs `passwd` (or names root explicitly); an ordinary user cannot change it.
   - C) User with lowest user ID — that is root (UID 0); `passwd` never picks an account by ID number.
   - D) User with lowest group ID — group IDs are not used to choose the account at all.

   **Remember for the exam**

   | Command | Effect |
   |---|---|
   | `passwd` | change your own password |
   | `passwd username` | change another user's password (root only) |
   | `passwd -l username` | lock the account |
   | `passwd -d username` | delete the password |
   | `passwd -e username` | force a change at next login |

   - `/etc/passwd` stores account information; `/etc/shadow` stores the hashed passwords and is readable only by root.
   - Root (superuser) always has UID 0.

   </blockquote>
   </details>

26. **Which one loads first when you boot up your Computer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) BIOS  
   B) Operating System  
   C) Keyboard driver  
   D) None of them

   answer: A — BIOS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) BIOS.** When you switch on a computer, the BIOS is the first program that runs; it checks the hardware and then starts loading the operating system.

   **BIOS** (Basic Input/Output System) is *firmware* — software stored permanently on a chip on the motherboard (ROM or flash), so it is available the moment power comes on. The boot steps are:

   - Step 1: the CPU starts running BIOS (or its modern replacement, UEFI) code.
   - Step 2: BIOS runs **POST** (Power-On Self-Test) to check the CPU, RAM, keyboard and disks. A problem gives an error message or beep codes.
   - Step 3: BIOS finds a bootable device and reads its first sector, the **MBR** (Master Boot Record), which holds the **boot loader** (e.g. GRUB, Windows Boot Manager).
   - Step 4: the boot loader loads the OS **kernel** into RAM, and the kernel starts the rest of the system.

   ![Booting process flow: System startup BIOS, then MBR boot loader, then GRUB, then kernel init, then INIT, then run level](images/operating-system-booting-process.png)
   *Figure: Steps of the booting process, starting with BIOS. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - B) Operating System — loaded later by the boot loader, after BIOS has finished.
   - C) Keyboard driver — a driver is part of the OS, so it loads after the OS kernel.
   - D) None of them — wrong, because BIOS does load first.

   **Remember for the exam**
   - **Bootstrap loader / boot loader**: the small program that loads the OS. GRUB and LILO are Linux boot loaders.
   - **Cold boot**: starting from power-off (full POST). **Warm boot**: restart without power-off (e.g. Ctrl+Alt+Del).
   - BIOS settings are kept in **CMOS** memory, powered by a small battery.
   - MBR is the first sector (512 bytes) of the disk; UEFI systems use **GPT** instead.

   </blockquote>
   </details>

27. **Which OS is recommended for real time systems?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) Windows  
   B) Unix  
   C) Oracle  
   D) None of them

   answer: D — None of them  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) None of them.** A real-time system needs a dedicated **real-time operating system (RTOS)**, and Windows, Unix and Oracle are not RTOSs.

   A **real-time system** must finish each task before a fixed time limit called a *deadline* — for example an airbag controller, a heart pacemaker or a factory robot. An RTOS guarantees this with *deterministic* (predictable) timing: priority-based preemptive scheduling, very small and known interrupt delay, and little background work. General-purpose OSs like Windows and Unix aim for good *average* speed and fairness among many users. They can pause a task for an unknown time (for example during paging or disk activity), so they cannot promise deadlines. That is why none of the printed options is recommended.

   **Why the other options are wrong**
   - A) Windows — a general-purpose desktop OS with no deadline guarantee.
   - B) Unix — a time-sharing OS; only special real-time variants (RTLinux, LynxOS) are suitable, not plain Unix.
   - C) Oracle — a database management system, not an operating system.

   **Remember for the exam**

   | | General-purpose OS | Real-time OS |
   |---|---|---|
   | Main goal | throughput, fairness | meet every deadline |
   | Timing | varies | predictable (deterministic) |
   | Scheduling | time-sharing, fair | priority-based preemptive |
   | Examples | Windows, Linux, macOS | VxWorks, QNX, FreeRTOS, µC/OS, RTLinux |

   - Hard real-time: a missed deadline is a failure. Soft real-time: a missed deadline only lowers quality.

   </blockquote>
   </details>

28. **Multiprogramming systems ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. Are easier to develop than single programming system  
   b. Execute each job faster  
   c. Execute more jobs in the same time  
   d. Are used only on large mainframe computers.

   answer: c — Execute more jobs in the same time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Execute more jobs in the same time.** Multiprogramming keeps the CPU busy by switching to another job whenever the current one waits for I/O, so more jobs finish in a given time.

   In **multiprogramming**, several programs (jobs) are kept in main memory at the same time. When the running job has to wait for input/output — for example reading from a disk — the CPU does not sit idle. The OS switches the CPU to another job that is ready. When the I/O finishes, the first job can continue later. Because the CPU is almost never idle, **CPU utilization** goes up and **throughput** (jobs completed per unit time) goes up. But each single job does not run faster; it may even take a little longer because it shares the CPU.

   ![Multiprogramming: Job 1, Job 2, Job 3 and the operating system each in its own memory partition](images/operating-system-multiprogramming-os.webp)
   *Figure: In multiprogramming several jobs sit in memory partitions together with the OS. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Easier to develop — no; they need scheduling, memory management and protection, so they are harder to build.
   - (b) Execute each job faster — no; a single job does not speed up, only the total work done increases.
   - (d) Used only on large mainframes — no; every modern PC and phone OS uses multiprogramming.

   **Remember for the exam**

   | Term | Main idea |
   |---|---|
   | Multiprogramming | many jobs in memory, CPU switches when a job waits for I/O; goal: CPU utilization |
   | Multitasking / time-sharing | CPU switches by time slice; goal: quick response to users |
   | Multiprocessing | two or more CPUs work in parallel |
   | Multithreading | many threads inside one process |

   - Degree of multiprogramming = number of processes in memory; if it is too high, **thrashing** can occur.

   </blockquote>
   </details>

29. **OS System Calls performs the following basic operations on files:** *[49th Special BCS (Computer Science) NPU PreliAna 835]*  
   (a) Read, Write, Delete  
   (b) Write, Print, Reposition  
   (c) Delete, Truncate, Sort data  
   (d) Modify, update, sort data

   answer: a — Read, Write, Delete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Read, Write, Delete.** Reading, writing and deleting are basic file operations that a program performs through OS system calls.

   A **system call** is a request from a program to the operating system kernel. Programs cannot touch the disk directly, so for every file action they ask the OS. The classic textbook list of basic file operations is: **create, open, read, write, reposition (seek), delete, truncate and close**. Read copies data from a file into memory, write copies data from memory into a file, and delete removes the file and frees its disk space. All three appear in that list, so option (a) is fully correct.

   **Why the other options are wrong**
   - (b) Write, Print, Reposition — write and reposition are file operations, but *print* is a device/application job, not a basic file system call.
   - (c) Delete, Truncate, Sort data — sorting is done by application programs, not by a file system call.
   - (d) Modify, update, sort data — these are application-level actions on data, not OS file operations.

   **Remember for the exam**

   | Operation | What it does | Unix call |
   |---|---|---|
   | Create | make a new empty file | `creat()` / `open()` with `O_CREAT` |
   | Open / Close | start / end use of a file | `open()`, `close()` |
   | Read | copy data from file to memory | `read()` |
   | Write | copy data from memory to file | `write()` |
   | Reposition (seek) | move the file pointer | `lseek()` |
   | Delete | remove the file | `unlink()` |
   | Truncate | erase contents, keep attributes | `truncate()` |

   - The OS keeps an **open-file table** with the file pointer, open count and access rights of every open file.

   </blockquote>
   </details>

## Virtual Memory & Paging (25)

1. **Which memory allocation strategy selects the smallest free block that fits a request?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) First Fit  
   B) Worst Fit  
   C) Best Fit  
   D) Next Fit

   answer: C — Best Fit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Best Fit.** Best Fit searches all free memory blocks and picks the *smallest* block that is still big enough for the request.

   When processes are loaded into memory, the free spaces between them are called **holes**. The OS needs a rule to choose a hole for each new request. In **Best Fit**, the OS checks every hole and chooses the one that leaves the smallest leftover piece. This wastes the least space for that request. The downside is that it must scan the whole list (slower), and it leaves many tiny holes that are too small to use — a form of **external fragmentation**.

   Example: free holes of 100 KB, 500 KB, 200 KB, 300 KB; request = 212 KB.
   - First Fit → 500 KB (the first hole that fits)
   - Best Fit → 300 KB (the smallest hole that fits)
   - Worst Fit → 500 KB (the largest hole)

   **Why the other options are wrong**
   - A) First Fit — takes the *first* hole that is big enough, not the smallest.
   - B) Worst Fit — takes the *largest* hole.
   - D) Next Fit — like First Fit, but starts searching from where the last allocation ended.

   **Remember for the exam**

   | Strategy | Picks | Note |
   |---|---|---|
   | First Fit | first hole that fits | fastest |
   | Next Fit | first fit, starting after the last allocation | spreads allocations |
   | Best Fit | smallest hole that fits | least leftover, but tiny useless holes |
   | Worst Fit | largest hole | leaves big leftover; usually worst |

   - First Fit and Best Fit are generally better than Worst Fit in both speed and memory use.
   - External fragmentation is fixed by **compaction** or avoided by **paging**.

   </blockquote>
   </details>

2. **Which page replacement algorithm can exhibit Belady's anomaly?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 766]*  
   (a) LRU  
   (b) Optimal  
   (c) FIFO  
   (d) LFU

   answer: c — FIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) FIFO.** FIFO page replacement can show Belady's anomaly, where giving a process *more* frames causes *more* page faults.

   A **page fault** happens when a program needs a page that is not in RAM. **Page replacement** decides which page in RAM to throw out when RAM is full. **FIFO** (First In, First Out) always removes the page that came in earliest, even if it is still being used a lot. Normally more frames mean fewer faults, but with FIFO this is not always true. The classic example is the reference string `1 2 3 4 1 2 5 1 2 3 4 5`: FIFO gives **9 faults with 3 frames** but **10 faults with 4 frames**. This strange result is **Belady's anomaly**.

   **Why the other options are wrong**
   - (a) LRU — a *stack algorithm*: the pages kept with n frames are always a subset of those kept with n+1 frames, so more frames never hurt.
   - (b) Optimal — also a stack algorithm, so it never shows the anomaly.
   - (d) LFU — counts how often each page is used; it is also listed among the algorithms free from the anomaly.

   **Remember for the exam**

   | Algorithm | Replaces | Belady's anomaly? |
   |---|---|---|
   | FIFO | oldest page in memory | **Yes** |
   | Second Chance (Clock) | oldest page whose reference bit is 0 | Yes (can show it) |
   | Random | any page | Yes (can show it) |
   | LRU | page unused for the longest time | No |
   | Optimal (OPT) | page not needed for the longest time in future | No |

   - Optimal gives the fewest faults but needs future knowledge, so it is used only as a benchmark.
   - Belady's anomaly happens only for *some* reference strings, not all.

   </blockquote>
   </details>

3. **A computer system uses a 32-bit virtual address and a page size 4 KB. How many bits are required for the page offset?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 766]*  
   (a) 10 bits  
   (b) 12 bits  
   (c) 16 bits  
   (d) 20 bits

   answer: b — 12 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 12 bits.** The page offset must be able to point to every byte inside one page, so offset bits = $\log_2(\text{page size})$ = $\log_2(4096)$ = 12.

   In **paging**, a virtual (logical) address is split into two parts: the **page number** (which page) and the **page offset** (which byte inside that page). The size of the page alone decides how many offset bits are needed.

   - Step 1: page size = 4 KB = 4 × 1024 = 4096 bytes.
   - Step 2: 4096 = $2^{12}$, so 12 bits are needed to number the bytes 0 to 4095.
   - Step 3: page offset = **12 bits**.
   - Step 4 (extra): page number bits = 32 − 12 = 20, so there are $2^{20}$ (about 1 million) pages.

   ![Paging address translation: logical address split into page number p and offset d, page table maps p to frame f, physical address is f plus d](images/operating-system-paging-pages-to-frames.webp)
   *Figure: The page number goes through the page table; the offset d is copied unchanged into the physical address. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) 10 bits — that is for a 1 KB ($2^{10}$) page.
   - (c) 16 bits — that is for a 64 KB ($2^{16}$) page.
   - (d) 20 bits — that is the *page number* part (32 − 12), not the offset.

   **Remember for the exam**
   - Offset bits = $\log_2$(page size); page number bits = address bits − offset bits.
   - Number of pages = $2^{\text{page number bits}}$; page table size = number of pages × size of one entry.
   - Example: 32-bit address, 4 KB page, 4-byte entry → $2^{20}$ × 4 B = 4 MB page table.
   - The frame size always equals the page size, so the offset is the same in the logical and physical address.

   </blockquote>
   </details>

4. **Virtual memory allows:** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 812]*  
   (a) Faster Internet access  
   (b) Execution of programs larger than physical RAM  
   (c) Permanent storage of files  
   (d) Elimination of secondary storage

   answer: b — Execution of programs larger than physical RAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Execution of programs larger than physical RAM.** Virtual memory keeps only the needed parts of a program in RAM and the rest on disk, so a program bigger than RAM can still run.

   **Virtual memory** is a technique that gives each process the illusion of a large, continuous memory, even though the real RAM is smaller. The program's memory is divided into pages. Only the pages being used right now are loaded into RAM; the others stay in a **swap area** on the hard disk or SSD. When the program needs a page that is not in RAM, a **page fault** occurs and the OS brings that page in from disk (this is called **demand paging**). The **MMU** (memory management unit) translates the program's virtual addresses into real physical addresses.

   ![Virtual memory: pages of virtual memory mapped through a memory map to physical memory frames or to the disk](images/operating-system-virtual-memory-overview.webp)
   *Figure: Some virtual pages are mapped to RAM frames, others are kept on disk. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Faster Internet access — virtual memory has nothing to do with networking.
   - (c) Permanent storage of files — that is the job of the file system on disk; virtual memory holds temporary process data.
   - (d) Elimination of secondary storage — the opposite: virtual memory *depends on* the disk.

   **Remember for the exam**
   - Benefits: programs larger than RAM, more programs in memory at once (higher multiprogramming), each process gets its own protected address space.
   - Drawback: disk is far slower than RAM, so too many page faults cause **thrashing**.
   - Implemented by **demand paging** (most common) or **demand segmentation**.
   - Swap space = page file (`pagefile.sys` in Windows, swap partition/file in Linux).

   </blockquote>
   </details>

5. **There are minor and major page faults in an Operating System (OS). Which of the fault following is an appropriate action of the OS when a major page.** *[Senior Officer (IT) 2025 NPU PreliAna 581], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 878]*  
   (a) Asking the user to input the instruction corresponding to the page  
   (b) Looking for a page in CPU cache  
   (c) Looking for a page in virtual memory on the hard disk  
   (d) Looking for the missed block corresponding to the page

   answer: c — Looking for a page in virtual memory on the hard disk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Looking for a page in virtual memory on the hard disk.** A major page fault means the page is not in RAM at all, so the OS must read it from the backing store (swap area) on the disk.

   A **page fault** is a trap (interrupt) raised by the hardware when a program uses a page that is not currently mapped in RAM. There are two kinds:
   - **Minor (soft) page fault** — the page is already somewhere in RAM (for example, another process loaded the same shared library), but it is not yet mapped for this process. The OS only updates the page table; no disk access is needed.
   - **Major (hard) page fault** — the page is not in RAM. The OS finds a free frame (or evicts a page, writing it back first if it was modified), reads the page from the disk, updates the page table and restarts the instruction. Because disk access is slow, major faults are expensive.

   **Why the other options are wrong**
   - (a) Asking the user — page faults are handled fully by the OS; the user never sees them.
   - (b) Looking in the CPU cache — a cache miss is a hardware event handled without the OS, and the page is not in RAM, so it cannot be in the cache either.
   - (d) Looking for the missed block — this describes handling a cache miss, not a page fault.

   **Remember for the exam**

   | Fault type | Page location | OS action |
   |---|---|---|
   | Minor (soft) | already in RAM | just update page table |
   | Major (hard) | on disk | read page from disk into a frame |
   | Invalid | address not in process space | send segmentation fault (SIGSEGV) |

   - The **valid–invalid bit** in the page table tells whether a page is in memory.
   - Effective access time = $(1-p) \times$ memory time + $p \times$ page-fault service time, where p is the page fault rate.

   </blockquote>
   </details>

6. **Which of the following correctly describes thrashing in virtual memory"** *[Senior Officer (IT) 2025 NPU PreliAna 582], [Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 876]*  
   (a) Fragmentation of files on disk  
   (b) Paging activity so frequent that CPU utilization drops  
   (c) Buffer overflow caused by memory leak  
   (d) Cache misses in pipeline execution

   answer: b — Paging activity so frequent that CPU utilization drops  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Paging activity so frequent that CPU utilization drops.** Thrashing is the state where the system spends most of its time moving pages between RAM and disk instead of running programs.

   Each process needs a certain set of pages to run smoothly, called its **working set** (the pages it is using right now). If too many processes are loaded and each gets too few frames, a process faults, the OS steals a frame from another process, that process then faults, and so on. The disk is busy all the time, but the CPU waits, so **CPU utilization falls sharply**. Worse, the OS may see the idle CPU and admit even more processes, which makes the problem bigger.

   ![Graph of CPU utilization versus degree of multiprogramming: rises to an optimal point and then falls in the thrashing region](images/operating-system-thrashing-cpu-utilization.webp)
   *Figure: CPU utilization rises with more processes until a peak, then collapses when thrashing starts. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Fragmentation of files on disk — that is disk fragmentation, not a virtual memory problem.
   - (c) Buffer overflow from a memory leak — a programming bug, unrelated to paging.
   - (d) Cache misses in pipeline execution — a CPU hardware issue, not page swapping.

   **Remember for the exam**
   - Cause: degree of multiprogramming too high / too few frames per process.
   - If total working-set demand D > available frames m → thrashing.
   - Fixes: **working set model**, **page fault frequency (PFF)** control, reduce the degree of multiprogramming (suspend some processes), add more RAM.
   - Thrashing is explained by the **locality of reference** principle.

   </blockquote>
   </details>

7. **Thrashing occurs when:** *[49th Special BCS NPU PreliAna 582], [49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 859]*  
   (a) too many processes wait for I/O  
   (b) CPU is under-utilized  
   (c) processes spend more time swapping pages than executing instructions  
   (d) Memory is fragmented

   answer: c — processes spend more time swapping pages than executing instructions  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) processes spend more time swapping pages than executing instructions.** That is the exact meaning of thrashing.

   In virtual memory, pages move between RAM and disk on demand. Every process has a **working set** — the group of pages it is actively using. If the OS gives a process fewer frames than its working set needs, the process faults again and again: it brings a page in, throws out a page it will need soon, then faults on that page. When many processes do this together, the disk is always busy with paging, and very little real work gets done. This is **thrashing**. It usually happens when the **degree of multiprogramming** (number of processes in memory) is too high.

   **Why the other options are wrong**
   - (a) Too many processes wait for I/O — normal I/O waiting is not thrashing; thrashing is specifically about *page* swapping.
   - (b) CPU is under-utilized — this is a *result* (symptom) of thrashing, not its definition; low CPU use can have many other causes.
   - (d) Memory is fragmented — fragmentation means unusable small holes in memory, a different problem.

   **Remember for the exam**

   | Point | Fact |
   |---|---|
   | Symptom | very high page fault rate, low CPU utilization, busy disk |
   | Cause | too many processes, too few frames each |
   | Condition | sum of working sets D > total frames m |
   | Cures | working set model, page fault frequency (PFF), lower multiprogramming, more RAM |
   | Related principle | locality of reference |

   - Local page replacement (a process replaces only its own pages) limits thrashing to that one process.

   </blockquote>
   </details>

8. **To keep track of how many frames have been allocated, how many are there, and how many are available, operating system maintain a—** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 12 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 894], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 500 (ET: ANZA)]*  
   (a) Memory table  
   (b) Page table  
   (c) mapping table  
   (d) frame table

   answer: d — frame table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) frame table.** The OS keeps a *frame table* to know which physical frames are allocated, which are free, and how many frames there are in total.

   In paging, physical memory (RAM) is cut into fixed-size blocks called **frames**. The OS must always know the state of each frame so it can give free frames to processes and take them back. For this it keeps a **frame table**: it has **one entry per physical frame**, and each entry says whether the frame is free or allocated and, if allocated, which page of which process is in it. Silberschatz's *Operating System Concepts* describes the frame table as exactly this structure. During page replacement the OS updates both the frame table and the page tables of the processes involved.

   **Why the other options are wrong**
   - (a) Memory table — not a standard term for this structure.
   - (b) Page table — there is one page table *per process*; it maps that process's pages to frames, but it does not show which frames are free system-wide.
   - (c) Mapping table — a general name, not the specific structure that tracks frames.

   **Remember for the exam**

   | Structure | One per | Maps / stores |
   |---|---|---|
   | Page table | process | page number → frame number |
   | Frame table | system (one for all RAM) | frame → free or (process, page) |
   | Inverted page table | system | one entry per frame: (process ID, page) |
   | TLB | CPU (hardware cache) | recently used page → frame entries |

   - The OS also keeps a **free-frame list** to find free frames quickly.
   - The page table base is held in the **PTBR** (page-table base register).

   </blockquote>
   </details>

9. **Which of the following page replacement algorithms suffers from Belady’s anomaly?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 8 (ET: BIBM)]*  
   a) FIFO  
   b) LRU  
   c) Optimal Page Replacement  
   d) Both LRU and FIFO

   answer: a — FIFO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) FIFO.** Only FIFO can show Belady's anomaly here; LRU and Optimal are *stack algorithms* and never do.

   **Belady's anomaly** is the surprising case where giving a process more page frames increases its number of page faults. It happens with **FIFO** (First In, First Out), which always evicts the page that has been in memory the longest, whether or not it is still being used. With the reference string `1 2 3 4 1 2 5 1 2 3 4 5`:

   | Frames | FIFO page faults |
   |---|---|
   | 3 | 9 |
   | 4 | 10 |

   More frames gave more faults — that is the anomaly.

   **Why the other options are wrong**
   - b) LRU — a stack algorithm: the pages in memory with n frames are always a subset of the pages with n+1 frames, so adding frames can never add faults. (On the same string LRU gives 10 faults with 3 frames and 8 with 4.)
   - c) Optimal — also a stack algorithm, so it is free from the anomaly.
   - d) Both LRU and FIFO — wrong because LRU does not suffer from it.

   **Remember for the exam**
   - Suffer from Belady's anomaly: **FIFO**, Second Chance (Clock), Random.
   - Never suffer: **LRU, Optimal, LFU** (stack algorithms).
   - Optimal gives the minimum possible faults but needs knowledge of future references.
   - LRU is usually implemented with counters/timestamps or a stack, or approximated with a reference bit.

   </blockquote>
   </details>

10. **A CPU generates 32-bit virtual addresses. The page size is 4 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 128 page table entries and is 4-way set associative. The minimum size of the TLB tag is:** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)]*  
   (a) 11 bits  
   (b) 13 bits  
   (c) 15 bits  
   (d) 20 bits

   answer: c — 15 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 15 bits.** The page number is 20 bits; 5 of them pick the TLB set, so the remaining 15 bits must be stored as the tag. This is GATE CS 2006, and its official answer is 15 bits.

   A **TLB** (Translation Look-aside Buffer) is a small, fast hardware cache that stores recent *page number → frame number* translations, so the CPU does not have to read the page table in RAM every time. A **4-way set-associative** TLB is split into *sets*; each set holds 4 entries. Part of the page number chooses the set (the **index**), and the rest is stored and compared (the **tag**).

   - Step 1: page size = 4 KB = $2^{12}$ bytes → offset = 12 bits.
   - Step 2: virtual page number (VPN) = 32 − 12 = **20 bits**.
   - Step 3: number of sets = 128 entries ÷ 4 ways = 32 = $2^5$ → index = **5 bits**.
   - Step 4: tag = VPN bits − index bits = 20 − 5 = **15 bits**.

   ![Paging with TLB: CPU logical address p and d, TLB lookup gives frame on a hit, page table lookup on a miss](images/operating-system-page-table-with-tlb.webp)
   *Figure: Address translation with a TLB: on a TLB hit the frame number comes straight from the TLB; on a miss the page table is read. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) 11 bits — would need 9 index bits (512 sets), which does not match 128 entries / 4 ways.
   - (b) 13 bits — would need 7 index bits, i.e. a direct-mapped TLB with 128 sets.
   - (d) 20 bits — that is the tag of a *fully associative* TLB, where there is no index.

   **Remember for the exam**
   - Sets = entries ÷ associativity; index bits = $\log_2$(sets); tag = VPN bits − index bits.
   - Fully associative → 0 index bits; direct-mapped → sets = entries.
   - Effective access time with TLB = hit ratio × (TLB time + memory time) + miss ratio × (TLB time + 2 × memory time).

   </blockquote>
   </details>

11. **Logical Memory is broken into blocks of the same size called-** *[NPCBL Executive Trainee (Software) 2023 CMPCT 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) Frames  
   b) Pages  
   c) raids  
   d) Blocks

   answer: b — Pages  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Pages.** In paging, *logical* memory is divided into equal-sized blocks called **pages**, and *physical* memory is divided into blocks of the same size called **frames**.

   **Logical memory** (also called virtual memory) is the memory as the program sees it — addresses from 0 up to the program's size. **Physical memory** is the real RAM. Paging cuts both into blocks of the same size, such as 4 KB. Any page can be placed into any free frame, so a program does not need one continuous piece of RAM. A **page table** records which frame holds each page. Because every block has the same size, there is no *external fragmentation*; the only waste is a little unused space in a process's last page (*internal fragmentation*).

   **Why the other options are wrong**
   - a) Frames — frames are the blocks of *physical* memory, not logical memory.
   - c) raids — RAID is a way of combining several disks for speed or safety; it has nothing to do with memory division.
   - d) Blocks — a general word, mostly used for disk storage units; the specific term for logical memory blocks is pages.

   **Remember for the exam**

   | Logical side | Physical side |
   |---|---|
   | Page | Frame |
   | Page number (p) | Frame number (f) |
   | Page offset (d) | same offset (d) |
   | Page size | = frame size |

   - Page table: one per process, maps page → frame.
   - Paging removes external fragmentation but can cause internal fragmentation.
   - Segmentation divides memory into *variable-size* segments (code, data, stack) and can cause external fragmentation.

   </blockquote>
   </details>

12. **What is the relationship between Paging and Virtual memory?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 570], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) Virtual memory came before Paging  
   (খ) When pages are created in disks, it is called a virtual memory  
   (গ) Virtual memory can never be implemented without paging  
   (ঘ) Both have the same concepts

   answer: খ — When pages are created in disks, it is called a virtual memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) When pages are created in disks, it is called a virtual memory.** Paging is the usual way to *build* virtual memory: pages that do not fit in RAM are kept on the disk, and that disk area together with RAM forms virtual memory.

   **Virtual memory** is the *idea* of giving a program more memory than the real RAM, by using disk space as an extension of RAM. **Paging** is a *technique* that divides memory into fixed-size pages (logical side) and frames (physical side). When paging is combined with a disk-based swap area — pages are loaded into RAM only when needed and the rest stay on disk — we get **demand-paged virtual memory**. So the two are related as *concept* (virtual memory) and *a way to implement it* (paging). The wording of option (খ) is loose, but it is the only statement that matches this relationship.

   **Why the other options are wrong**
   - (ক) Virtual memory came before paging — no; virtual memory was first built *using* paging (the Atlas computer, about 1962), so paging did not come later.
   - (গ) Virtual memory can never be implemented without paging — false; it can also be implemented with **segmentation** (demand segmentation).
   - (ঘ) Both have the same concepts — no; paging can be used without virtual memory (all pages kept in RAM), and virtual memory can use segmentation instead of paging.

   **Remember for the exam**

   | | Paging | Virtual memory |
   |---|---|---|
   | What it is | memory-management technique | concept / illusion of large memory |
   | Unit | fixed-size page and frame | pages or segments |
   | Needs a disk? | no | yes (swap space) |
   | Main benefit | no external fragmentation | programs larger than RAM |

   - Ways to implement virtual memory: **demand paging** (most common) and **demand segmentation**.
   - Swap space / page file lives on secondary storage (hard disk / SSD).

   </blockquote>
   </details>

13. **Consider a virtual memory system with FIFO page replacement policy. For an arbitrary page access pattern, increasing the number of page frames in main memory will–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) Always decrease the number of page faults  
   b) Always increase the number of page faults  
   c) Sometimes increase the number of page faults  
   d) Never affect the number of page faults

   answer: c — Sometimes increase the number of page faults  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Sometimes increase the number of page faults.** Because of *Belady's anomaly*, adding frames under FIFO usually lowers the faults but, for some reference strings, raises them.

   **FIFO** (First In, First Out) page replacement removes the page that entered memory first, without checking whether it is still in use. Normally more frames mean more pages fit in RAM, so faults go down. But FIFO is not a *stack algorithm* — the set of pages it keeps with n+1 frames is not always a superset of the set it keeps with n frames. So for certain reference strings, more frames cause more faults. This is **Belady's anomaly**. Example string `1 2 3 4 1 2 5 1 2 3 4 5`: 3 frames → 9 faults, 4 frames → 10 faults. For most other strings, more frames still help, so the right word is "sometimes".

   ![Graph of FIFO page faults against number of frames, with the fault count rising from 9 at 3 frames to 10 at 4 frames](images/operating-system-beladys-anomaly-fifo-graph.webp)
   *Figure: Belady's anomaly under FIFO: faults go up when frames increase from 3 to 4. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - a) Always decrease — not always; Belady's anomaly is a counter-example.
   - b) Always increase — no; for most strings, more frames reduce faults.
   - d) Never affect — wrong; the number of frames clearly changes the fault count.

   **Remember for the exam**
   - FIFO, Second Chance and Random can show Belady's anomaly.
   - LRU, Optimal and LFU are stack algorithms and never show it.
   - Belady's anomaly depends on the reference string: it shows up only for some strings, never for all.

   </blockquote>
   </details>

14. **Applying the LRU page replacement to the reference string 1 2 4 5 2 1 2 4. The main memory can accommodate pages and it already has pages and 2. Pape I came in before page 2 How many page faults will court?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 128 (ET: N/A)]*  
   a) 3  
   b) 4  
   c) 5  
   d) 6

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) 4.** Tracing LRU with 3 frames that already hold pages 1 and 2 gives page faults on 4, 5, 1 and 4 — four faults.

   **LRU** (Least Recently Used) replaces the page that has not been used for the longest time. A **page fault** occurs when the requested page is not in memory. Memory holds 3 pages; at the start it has 1 and 2, with 1 loaded before 2 (so 1 is the least recently used).

   | Ref | Frames after (oldest use → newest use) | Result | Evicted |
   |---|---|---|---|
   | 1 | 2, 1 | hit | — |
   | 2 | 1, 2 | hit | — |
   | 4 | 1, 2, 4 | **fault** | — (free frame) |
   | 5 | 2, 4, 5 | **fault** | 1 |
   | 2 | 4, 5, 2 | hit | — |
   | 1 | 5, 2, 1 | **fault** | 4 |
   | 2 | 5, 1, 2 | hit | — |
   | 4 | 1, 2, 4 | **fault** | 5 |

   Total page faults = **4** (on 4, 5, 1, 4). The trace was also checked with a small Python simulation.

   **Why the other options are wrong**
   - a) 3 — misses one fault, usually by forgetting that 4 must be loaded again at the end.
   - c) 5 — counts the first 1 or 2 as faults, but they are already in memory.
   - d) 6 — wrongly treats memory as empty at the start.

   **Remember for the exam**
   - LRU looks at the *past* (least recently used); Optimal looks at the *future* (not needed for the longest time); FIFO looks at *arrival time*.
   - LRU and Optimal never suffer from Belady's anomaly; FIFO can.
   - A hit updates the page's "last used" time in LRU but does **not** change its position in FIFO.

   </blockquote>
   </details>

15. **Consider a virtual memory system where three pages are allocated for real memory. If the page replacement algorithm used is FIFO, how many page replacements take place for the access sequence: 1, 3, 2, 1, 4, 5, 2, 3, 4, 5?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 90 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 947]*  
   a. 2  
   b. 3  
   c. 4  
   d. 6

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. 3.** FIFO with 3 frames gives 6 page faults, but the first 3 only fill empty frames; a *replacement* happens only for 4, 5 and 3, so there are 3 page replacements.

   **FIFO** (First In, First Out) evicts the page that entered memory earliest. A **page fault** means the page is not in memory. A **page replacement** means a page fault where memory is already full, so an old page must be thrown out. When memory is still empty, a fault just fills a free frame — it is not a replacement.

   | Ref | Frames after (oldest first) | Result | Replaced |
   |---|---|---|---|
   | 1 | 1 | fault | — |
   | 3 | 1, 3 | fault | — |
   | 2 | 1, 3, 2 | fault | — |
   | 1 | 1, 3, 2 | hit | — |
   | 4 | 3, 2, 4 | fault | **1** |
   | 5 | 2, 4, 5 | fault | **3** |
   | 2 | 2, 4, 5 | hit | — |
   | 3 | 4, 5, 3 | fault | **2** |
   | 4 | 4, 5, 3 | hit | — |
   | 5 | 4, 5, 3 | hit | — |

   Page faults = 6; page replacements = 6 − 3 = **3**. (Checked with a short Python simulation.)

   **Why the other options are wrong**
   - a. 2 — misses one eviction (usually the eviction of page 2 when 3 comes back).
   - c. 4 — no trace of this string gives 4 evictions.
   - d. 6 — that is the number of *page faults*, not replacements; it counts the 3 initial loads too.

   **Remember for the exam**
   - Page replacements = page faults − number of frames (when all frames start empty and every frame gets filled).
   - In FIFO a hit does not change the order; in LRU a hit makes the page "most recent".
   - FIFO can suffer from Belady's anomaly; LRU and Optimal cannot.

   </blockquote>
   </details>

16. **Virtual memory located on:** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 171 (ET: N/A)]*  
   a) RAM  
   b) CPU  
   c) Flash drive  
   d) Hard drive

   answer: d — Hard drive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Hard drive.** Virtual memory uses a reserved area of the hard drive — a *swap file* or *swap partition* — as an extension of RAM.

   **Virtual memory** lets the computer act as if it has more RAM than it really has. The OS keeps the currently used pages of each program in RAM and moves the less-used pages to a special area on secondary storage. In Windows this area is a file called `pagefile.sys`; in Linux it is a **swap partition** or **swap file**. When a moved-out page is needed again, a page fault occurs and the OS copies it back from the disk into RAM. So the "extra" memory physically sits on the hard drive (or SSD).

   **Why the other options are wrong**
   - a) RAM — RAM is the *real* (physical) memory; virtual memory is the extra space beyond it.
   - b) CPU — the CPU holds only registers and caches; it translates addresses (through the MMU) but does not store virtual memory.
   - c) Flash drive — a removable USB drive is not used as normal virtual memory (Windows ReadyBoost only used it as a cache).

   **Remember for the exam**
   - Swap space / page file is on **secondary storage** (hard disk / SSD).
   - Moving pages between RAM and disk is called **paging** (or swapping whole processes: **swapping**).
   - Too much paging → **thrashing**.
   - The MMU (memory management unit) translates virtual addresses into physical addresses.

   </blockquote>
   </details>

17. **Virtually memory হিসেবে RAM এর পাশাপাশি কোনটি ব্যবহার হয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 570]*  
   A) Cache  
   B) CPU Register  
   C) CD-ROM  
   D) Hard disk

   answer: D — Hard disk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Hard disk.** Along with RAM, virtual memory uses space on the hard disk (the *swap area* or *page file*).

   **Virtual memory** is a method that makes the computer behave as if it has more main memory than the real RAM. RAM is limited, so the OS keeps only the pages that programs are using right now in RAM. The other pages are stored in a reserved part of the **hard disk** — called **swap space** in Linux and the **page file** (`pagefile.sys`) in Windows. When a program needs a page that is on the disk, a **page fault** happens and the OS loads that page into RAM, possibly sending another page back to the disk. So virtual memory = RAM + part of the hard disk.

   **Why the other options are wrong**
   - A) Cache — cache is a tiny, very fast memory between the CPU and RAM; it speeds up RAM, it does not extend it.
   - B) CPU Register — registers hold only a few values that the CPU is working on at this moment.
   - C) CD-ROM — read-only optical media; the OS cannot write pages to it.

   **Remember for the exam**
   - Memory hierarchy (fastest → slowest): registers → cache → RAM → hard disk/SSD.
   - Virtual memory uses the slowest level (disk) to make the RAM level look bigger.
   - Linux: swap partition / swap file. Windows: `pagefile.sys`.
   - Too much swapping causes **thrashing**.

   </blockquote>
   </details>

18. **Memory management scheme by which a computer stores and retrieves data from secondary storage for use in main memory is-** *[Combined Bank Senior Officer (IT) 2018 CMPCT 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1030]*  
   A) Paging  
   B) Scheduling  
   C) Batch processing  
   D) Virtual storage

   answer: A — Paging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Paging.** Paging is the memory-management scheme by which a computer stores and retrieves data from secondary storage for use in main memory — the question's wording is the standard definition of paging.

   In **paging**, memory is divided into fixed-size blocks: **pages** on the program (logical) side and **frames** of the same size in RAM. The OS keeps pages that are not needed right now on the disk and brings them into free frames in RAM when the program uses them. A **page table** records where each page is. Because pages are all the same size, any page can go into any free frame, so a program does not need one continuous piece of RAM. This avoids external fragmentation and, combined with disk storage, makes virtual memory possible.

   **Why the other options are wrong**
   - B) Scheduling — decides which process gets the CPU next; it does not move data between disk and RAM.
   - C) Batch processing — a way of running jobs in groups without user interaction, not a memory scheme.
   - D) Virtual storage — another name for *virtual memory*, the overall concept; paging is the specific scheme that moves the data, so paging is the expected answer.

   **Remember for the exam**
   - Paging: fixed-size pages and frames, no external fragmentation, some internal fragmentation.
   - Segmentation: variable-size segments (code, data, stack), can cause external fragmentation.
   - **Demand paging**: a page is loaded only when it is first used (lazy loading).
   - **Swapping** moves a whole process between RAM and disk; paging moves single pages.

   </blockquote>
   </details>

19. **Swap space exists in ---** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 260 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1052]*  
   A) CPU  
   B) random memory  
   C) primary memory  
   D) secondary memory

   answer: D — secondary memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) secondary memory.** Swap space is a reserved area on the hard disk or SSD, which is secondary memory.

   **Swap space** is disk space that the OS uses as an overflow area for RAM. When RAM is full, the OS moves pages (or whole processes) that are not being used right now from RAM into swap space, freeing RAM for active work. When those pages are needed again, they are copied back into RAM. In Linux, swap space can be a dedicated **swap partition** or a **swap file**; in Windows it is the **page file** (`pagefile.sys`). Because it lives on the disk, it is much larger than RAM but also much slower.

   **Why the other options are wrong**
   - A) CPU — the CPU contains only registers and cache, no swap area.
   - B) random memory — "random access memory" (RAM) is the memory that swap space *backs up*, not where it lives.
   - C) primary memory — primary memory is RAM; swap space exists precisely because primary memory is not enough.

   **Remember for the exam**
   - Primary memory: RAM, cache (volatile, fast). Secondary memory: HDD, SSD (non-volatile, slow, large).
   - **Swapping** = moving a whole process between RAM and disk; **paging** = moving single pages.
   - Linux commands: `swapon`, `swapoff`, `free -h` (shows swap use).
   - Heavy swap use with low CPU utilization is a sign of **thrashing**.

   </blockquote>
   </details>

20. **A page fault occurs ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. When the page is not in the memory  
   b. When the page is in the memory  
   c. When the process inters into the blocked state  
   d. When the process is in the ready state

   answer: a — When the page is not in the memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. When the page is not in the memory.** A page fault is raised when a program uses a page that is not currently loaded in main memory (RAM).

   In virtual memory with **demand paging**, a program's pages are loaded into RAM only when they are needed. Each page table entry has a **valid–invalid bit** that tells whether the page is in RAM. When the CPU uses an address whose page is marked invalid (not in memory), the hardware raises a trap called a **page fault**. The OS then:
   - Step 1: checks that the address is legal (otherwise the process is stopped with a segmentation fault);
   - Step 2: finds a free frame, or chooses a victim page with a page replacement algorithm;
   - Step 3: reads the needed page from the disk into that frame;
   - Step 4: updates the page table and restarts the instruction that caused the fault.

   **Why the other options are wrong**
   - b. When the page is in the memory — that is a normal access (a page *hit*), no fault.
   - c. When the process enters the blocked state — blocking is a *result* of a page fault (the process waits for disk I/O), not its cause.
   - d. When the process is in the ready state — a ready process is only waiting for the CPU; it is not even running, so it cannot fault.

   **Remember for the exam**
   - Page fault = page not in memory; page hit = page in memory.
   - Page fault rate p: effective access time = $(1-p) \times$ memory time + $p \times$ page fault service time.
   - Very high page-fault rate → **thrashing**.
   - Minor fault: page already in RAM, just not mapped; major fault: page must be read from disk.

   </blockquote>
   </details>

21. **____ replaces the page that has not been used for the longest time:** *[49th Special BCS NPU PreliAna 572], [49th Special BCS NPU PreliAna 582], [49th Special BCS (Computer Science) NPU PreliAna 846]*  
   (a) MRU  
   (b) LRU  
   (c) FIFO  
   (d) LIFO

   answer: b — LRU  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) LRU.** LRU (Least Recently Used) throws out the page that has gone unused for the longest time.

   **Why it is right:** When a page fault happens and every frame is full, the OS must pick a *victim* page to remove. LRU looks backwards in time. It keeps track of when each page was last used and removes the one whose last use is oldest. The idea is *locality of reference*: a page that has not been touched for a long time is probably not needed soon. LRU usually gives close to the best (Optimal) result, and it never suffers from Belady's anomaly.

   ![LRU page replacement with 4 frames on the reference string 7,0,1,2,0,3,0,4,2,3,0,3,2,3, showing each hit and miss and 6 page faults in total](images/operating-system-lru-page-replacement.jpg)
   *Figure: LRU page replacement with 4 frames. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) MRU** (Most Recently Used) removes the page used *most* recently, the opposite idea.
   - **(c) FIFO** removes the page that was *loaded* first (the oldest arrival), even if it was used a moment ago.
   - **(d) LIFO** removes the page loaded last; it is not a standard page replacement policy.

   **Remember for the exam:**

   | Algorithm | Removes the page that... | Belady's anomaly? |
   |---|---|---|
   | FIFO | came into memory first | Yes, possible |
   | Optimal (OPT) | will not be used for the longest time in the future | No (best, but needs the future, so it is a benchmark only) |
   | LRU | has not been used for the longest time in the past | No |
   | MRU | was used most recently | Possible |
   | LFU | has been used the fewest times | - |

   - LRU can be built with a counter (timestamp) per page or with a stack of page numbers.

   </blockquote>
   </details>

22. **________ uses disk space as an extension of RAM.** *[49th Special BCS NPU PreliAna 569], [49th Special BCS NPU PreliAna 582], [49th Special BCS (Computer Science) NPU PreliAna 831]*  
   (a) Caching  
   (b) Virtual memory  
   (c) Spooling  
   (d) Buffer

   answer: b — Virtual memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Virtual memory.** Virtual memory uses part of the disk as if it were extra RAM.

   **Why it is right:** RAM is small and costly, but programs can be big. With virtual memory, the OS keeps only the needed parts (pages) of a program in RAM. The rest stay in a reserved disk area called *swap space* (Linux) or the *page file* (Windows). When a page that is on disk is needed, the OS brings it into RAM, and may move an unused page out. This moving in and out is called *swapping* or *paging*. So the program can be larger than physical memory, and more programs can stay in memory at once.

   ![Virtual memory pages mapped through a memory map to physical memory frames, with some pages kept on the disk](images/operating-system-virtual-memory-overview.webp)
   *Figure: Virtual memory pages map to RAM frames or to the disk. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Caching** keeps copies of often-used data in a *faster* memory (for example, CPU cache), not on a slower disk.
   - **(c) Spooling** puts jobs for a slow device (like a printer) into a disk queue; it does not extend RAM.
   - **(d) Buffer** is a temporary memory area that holds data while it moves between two devices.

   **Remember for the exam:**
   - Virtual memory is usually built with **demand paging**: a page is loaded only when it is first used.
   - Referring to a page that is not in RAM causes a **page fault**.
   - Too much swapping, with little real work done, is called **thrashing**.
   - The hardware unit that turns a virtual address into a physical address is the **MMU**; the **TLB** caches recent translations.
   - Effective access time with page faults: $EAT = (1-p) \times m + p \times s$, where $p$ is the page fault rate, $m$ the memory access time and $s$ the fault service time.

   </blockquote>
   </details>

23. **A page fault occurs when:** *[49th Special BCS NPU PreliAna 570], [49th Special BCS NPU PreliAna 582], [49th Special BCS (Computer Science) NPU PreliAna 837]*  
   (a) deadlock happens  
   (b) segmentation starts  
   (c) page is found in memory  
   (d) page is not found in memory

   answer: d — page is not found in memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) page is not found in memory.** A page fault happens when a program uses a page that is not in physical memory (RAM) right now.

   **Why it is right:** In virtual memory, each page table entry has a *valid/present bit*. If the bit says the page is not in RAM, the MMU (Memory Management Unit) raises a trap called a page fault. The OS then:
   - checks that the address is legal (if not, the process gets a segmentation fault and is stopped),
   - finds the page on disk,
   - finds a free frame, or removes a victim page using a page replacement algorithm,
   - reads the page into the frame and updates the page table,
   - restarts the instruction that caused the fault.

   **Why the other options are wrong:**
   - **(a) deadlock happens** - deadlock is processes waiting for each other's resources; it has nothing to do with a missing page.
   - **(b) segmentation starts** - segmentation is a memory scheme, not an event that causes a fault.
   - **(c) page is found in memory** - that is a *page hit*; no fault occurs.

   **Remember for the exam:**
   - **Minor (soft) fault**: page is already in RAM but not mapped; fixed quickly.
   - **Major (hard) fault**: page must be read from disk; slow.
   - **Invalid fault**: illegal address; the process is usually terminated.
   - **Page hit** = page found in RAM; **page fault rate** = faults / total references.
   - Many page faults in a short time lead to **thrashing**.
   - With **pure demand paging**, the very first reference to every page is a fault.

   </blockquote>
   </details>

24. **Thrashing in memory management occurs when:** *[49th Special BCS (Computer Science) NPU PreliAna 826]*  
   (a) Page size is too small  
   (b) CPU utilization is very high  
   (c) The system spends more time swapping pages than executing processes  
   (d) Page table is too large

   answer: c — The system spends more time swapping pages than executing processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The system spends more time swapping pages than executing processes.** That is the definition of thrashing.

   **Why it is right:** Each process needs a certain set of pages to run smoothly. If too many processes are in memory, each one gets too few frames. It then keeps causing page faults. The OS keeps moving pages between RAM and disk, the disk is always busy, and the CPU mostly waits. CPU use falls. The OS may think the CPU is idle and admit even more processes, which makes it worse.

   ![Graph of CPU utilization against degree of multiprogramming: utilization rises to an optimal point and then drops sharply in the thrashing region](images/operating-system-thrashing-cpu-utilization.webp)
   *Figure: Thrashing begins when the degree of multiprogramming goes past the optimal point. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Page size is too small** - this changes page table size and fragmentation, but it is not what thrashing means.
   - **(b) CPU utilization is very high** - in thrashing it is the opposite: CPU use becomes very **low**.
   - **(d) Page table is too large** - a large page table wastes memory, but that is not thrashing.

   **Remember for the exam:**
   - **Causes:** high degree of multiprogramming, too few frames per process, global page replacement that steals frames.
   - **Signs:** very high page fault rate, very high disk activity, very low CPU utilization.
   - **Fixes:**
     - **Working Set Model** - give each process the pages it used in the last Δ references; if total demand is larger than the frames, suspend a process.
     - **Page Fault Frequency (PFF)** - if a process faults too often, give it more frames; if too rarely, take frames away.
     - Lower the degree of multiprogramming or add more RAM.
   - Thrashing is explained by the **locality of reference** idea: a process needs its whole current locality in memory.

   </blockquote>
   </details>

25. **In virtual memory, TLB is used to:** *[49th Special BCS (Computer Science) NPU PreliAna 827]*  
   (a) store instructions  
   (b) control data transfers  
   (c) handle cache misses  
   (d) translate virtual address to physical address quickly

   answer: d — translate virtual address to physical address quickly  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) translate virtual address to physical address quickly.** The TLB is a small, fast cache of recent page-to-frame translations.

   **Why it is right:** TLB stands for *Translation Lookaside Buffer*. With paging, every memory access first needs the page table, which lives in main memory. That means two memory accesses for one piece of data. The TLB is a small associative (searched-all-at-once) cache inside the MMU. It keeps the most recently used page table entries (page number -> frame number).
   - **TLB hit:** the frame number is found at once, so only one memory access is needed.
   - **TLB miss:** the CPU reads the page table in memory, gets the frame number, and stores it in the TLB for next time.

   ![Address translation with a TLB: the page number is checked in the TLB; on a hit the frame number is used directly, on a miss the page table in memory is read](images/operating-system-page-table-with-tlb.webp)
   *Figure: Paging with a TLB, showing TLB hit and TLB miss paths. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) store instructions** - instructions are kept in memory and the instruction cache, not in the TLB.
   - **(b) control data transfers** - that is the job of the DMA controller or I/O controller.
   - **(c) handle cache misses** - cache misses are handled by the cache controller; the TLB only caches address translations.

   **Remember for the exam:**
   - Effective memory access time: $EMAT = h(c + m) + (1-h)(c + 2m)$, where $h$ = TLB hit ratio, $c$ = TLB time, $m$ = memory time.
   - A higher hit ratio means faster access.
   - The TLB is part of the **MMU**, and it is usually flushed (or tagged with an ASID) on a context switch.
   - A TLB miss is **not** a page fault: the page may still be in RAM.

   </blockquote>
   </details>

## Linux Commands & Administration (21)

### Linux/UNIX Commands & Administration (18)

1. **Which Linux command displays running processes in real time?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) mkdir  
   B) top  
   C) pwd  
   D) chmod

   answer: B — top  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) top.** `top` shows the running processes and system load in real time, and refreshes the screen every few seconds.

   **Why it is right:** `top` is a live monitor. At the top it shows uptime, load average, number of tasks, CPU use and memory use. Below that it lists processes (PID, user, %CPU, %MEM, command), sorted by CPU use. You can act on processes from inside it, for example press `k` to kill a process or `r` to change its priority (renice). Press `q` to quit.

   **Why the other options are wrong:**
   - **A) mkdir** creates a new directory.
   - **C) pwd** prints the current working directory.
   - **D) chmod** changes file permissions.

   **Remember for the exam:**

   | Command | What it shows |
   |---|---|
   | `top` | live, refreshing view of processes |
   | `htop` | colourful, interactive version of top |
   | `ps` / `ps aux` | one-time snapshot of processes |
   | `kill PID` | sends a signal (default SIGTERM) to stop a process |
   | `nice` / `renice` | starts / changes a process priority |
   | `free -h` | RAM and swap usage |
   | `uptime` | how long the system is up, and load average |

   </blockquote>
   </details>

2. **Which Linux command modifies file permissions?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) chown  
   B) chmod  
   C) passwd  
   D) grep

   answer: B — chmod  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) chmod.** `chmod` (change mode) changes the read, write and execute permissions of a file or directory.

   **Why it is right:** Every Linux file has three permission sets: for the **owner (u)**, the **group (g)** and **others (o)**. Each set has read (r = 4), write (w = 2) and execute (x = 1). `chmod` changes these, either with numbers (`chmod 755 file`) or with symbols (`chmod u+x file`).

   **Why the other options are wrong:**
   - **A) chown** changes the *owner* (and optionally the group) of a file, not its permissions.
   - **C) passwd** changes a user's password.
   - **D) grep** searches text for a pattern.

   **Remember for the exam:**
   - `chmod 755 f` gives `rwxr-xr-x`; `chmod 644 f` gives `rw-r--r--`; `chmod 777 f` gives everyone everything.
   - Symbolic form: `u`, `g`, `o`, `a` (all) with `+` (add), `-` (remove), `=` (set exactly), e.g. `chmod a+x script.sh`.
   - `chmod -R` applies the change to a directory and everything inside it.
   - `chgrp` changes only the group; `umask` sets the default permissions for new files.
   - `ls -l` shows the current permissions.

   </blockquote>
   </details>

3. **Which Linux command displays free and used disk space on mounted filesystems in human-readable format?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) df -h  
   B) du -p  
   C) ls -l  
   D) free -m

   answer: A — df -h  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) df -h.** `df` (disk free) reports total, used and free space of every mounted filesystem, and `-h` prints the sizes in human-readable units such as M and G.

   **Why it is right:** Without options, `df` prints sizes in 1 KB blocks, which are hard to read. The `-h` (human-readable) option turns them into KB, MB, GB. Each line shows the filesystem, its size, used space, available space, use % and where it is mounted.

   **Why the other options are wrong:**
   - **B) du -p** - `du` (disk usage) shows how much space files and *directories* use, not free space of a filesystem; and `-p` is not a normal `du` option.
   - **C) ls -l** lists files with permissions, owner, size and date.
   - **D) free -m** shows **RAM** and swap usage in MB, not disk space.

   **Remember for the exam:**

   | Command | Shows |
   |---|---|
   | `df -h` | free/used space per mounted filesystem |
   | `df -T` / `df -Th` | also the filesystem type |
   | `du -sh dir` | total size of one directory |
   | `free -h` / `free -m` | RAM and swap usage |
   | `lsblk` | block devices and partitions as a tree |
   | `mount` | mounted filesystems |

   </blockquote>
   </details>

4. **Which log file commonly stores authentication-related events on Debian-based Linux systems?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) /etc/passwd  
   B) /var/log/auth.log  
   C) /etc/hostname  
   D) /boot/grub/grub.cfg

   answer: B — /var/log/auth.log  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) /var/log/auth.log.** On Debian and Ubuntu, authentication events such as logins, `sudo` use and SSH attempts are written to `/var/log/auth.log`.

   **Why it is right:** Linux keeps its log files under `/var/log`. The system logger (rsyslog) sends messages of the *auth/authpriv* type to `auth.log` on Debian-based systems. Admins read it to find failed logins, brute-force SSH attacks and `sudo` use, for example with `grep "Failed password" /var/log/auth.log`.

   **Why the other options are wrong:**
   - **A) /etc/passwd** lists user accounts (name, UID, GID, home directory, shell). It is not a log, and it does not hold real password hashes.
   - **C) /etc/hostname** holds only the computer's name.
   - **D) /boot/grub/grub.cfg** is the GRUB bootloader configuration.

   **Remember for the exam:**

   | File | Holds |
   |---|---|
   | `/var/log/auth.log` | authentication logs (Debian/Ubuntu) |
   | `/var/log/secure` | authentication logs (RHEL/CentOS/Fedora) |
   | `/var/log/syslog` | general system messages (Debian) |
   | `/var/log/messages` | general system messages (RHEL) |
   | `/var/log/kern.log` | kernel messages |
   | `/var/log/journal` | systemd journal (binary, read with `journalctl`) |
   | `/etc/shadow` | password hashes |

   </blockquote>
   </details>

5. **Where are system and kernel log files primarily stored in Linux?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) /etc/log  
   B) /var/log  
   C) /usr/bin/log  
   D) /opt/sys

   answer: B — /var/log  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) /var/log.** Linux keeps system, kernel and service log files in the `/var/log` directory.

   **Why it is right:** `/var` means "variable data": files that change while the system runs. Logs grow all the time, so they live in `/var/log`. Examples are `syslog` or `messages` (general messages), `kern.log` (kernel), `auth.log` or `secure` (logins), `dmesg` (boot-time kernel messages). On systemd systems the binary journal is in `/var/log/journal` and is read with `journalctl`. Old logs are rotated by `logrotate` and get names like `syslog.1` or `syslog.2.gz`.

   **Why the other options are wrong:**
   - **A) /etc/log** - `/etc` holds configuration files; there is no standard `/etc/log` directory.
   - **C) /usr/bin/log** - `/usr/bin` holds user programs (binaries), not logs.
   - **D) /opt/sys** - `/opt` holds optional third-party software.

   **Remember for the exam:**

   | Directory | Contains |
   |---|---|
   | `/etc` | system configuration files |
   | `/var` | changing data: logs, mail, spool, cache |
   | `/bin`, `/usr/bin` | user commands |
   | `/sbin` | system admin commands |
   | `/boot` | kernel and bootloader files |
   | `/home` | users' home directories |
   | `/tmp` | temporary files |
   | `/dev` | device files |
   | `/proc` | virtual files with process and kernel info |

   </blockquote>
   </details>

6. **Which Linux command can identify filesystem and block-device information for a partition?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) blkid  
   B) whoami  
   C) hostname  
   D) echo

   answer: A — blkid  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) blkid.** `blkid` prints the attributes of block devices (disks and partitions), such as the filesystem **UUID**, filesystem **TYPE** and **LABEL**.

   **Why it is right:** A *block device* is a storage device read in blocks, like `/dev/sda1`. Running `sudo blkid /dev/sda1` prints a line like `/dev/sda1: UUID="..." TYPE="ext4"`. Admins use the UUID in `/etc/fstab` so that the right partition is mounted even if device names change. `blkid` is part of the util-linux package.

   **Why the other options are wrong:**
   - **B) whoami** prints the name of the current user.
   - **C) hostname** prints or sets the computer's name.
   - **D) echo** just prints text to the screen.

   **Remember for the exam:**
   - `lsblk` lists disks and partitions as a tree; `lsblk -f` also shows filesystem type and UUID.
   - `df -Th` shows the type of *mounted* filesystems.
   - `fdisk -l` lists partition tables.
   - `/etc/fstab` lists which filesystems to mount at boot (often by UUID).
   - `mkfs` creates a filesystem; `fsck` checks and repairs one.

   </blockquote>
   </details>

7. **What permissions does chmod 640 assign?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Owner rwx, group r, others none  
   B) Owner rw, group r, others none  
   C) Owner r, group rw, others r  
   D) Owner rwx, group rw, others rw

   answer: B — Owner rw, group r, others none  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Owner rw, group r, others none.** `chmod 640` sets `rw-r-----`.

   **Why it is right:** Each digit of a chmod number is one permission set, in the order **owner, group, others**. Each digit is a sum of read = 4, write = 2, execute = 1.

   | Digit | Who | Sum | Permission |
   |---|---|---|---|
   | 6 | owner | 4 + 2 | `rw-` |
   | 4 | group | 4 | `r--` |
   | 0 | others | 0 | `---` |

   So the owner can read and write, the group can only read, and others get nothing. This mode is common for private files such as configuration files that hold secrets.

   **Why the other options are wrong:**
   - **A)** Owner `rwx` would need 7, giving 740.
   - **C)** Owner `r`, group `rw`, others `r` would be 464.
   - **D)** Owner `rwx`, group `rw`, others `rw` would be 766.

   **Remember for the exam:**
   - 7 = `rwx`, 6 = `rw-`, 5 = `r-x`, 4 = `r--`, 0 = `---`.
   - 755 = `rwxr-xr-x` (programs, directories); 644 = `rw-r--r--` (normal files); 600 = `rw-------` (private files); 777 = full access for all.
   - A fourth leading digit sets special bits: 4 = setuid, 2 = setgid, 1 = sticky bit (e.g. `chmod 1777 /tmp`).
   - Default permissions come from `umask`: 666 - 022 = 644 for files, 777 - 022 = 755 for directories.

   </blockquote>
   </details>

8. **In Linux system administration, which file contains the local host-to-IP address static mappings?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) /etc/resolv.conf  
   (b) /etc/hosts  
   (c) /etc/network/interfaces  
   (d) /etc/nsswitch.conf

   answer: b — /etc/hosts  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) /etc/hosts.** `/etc/hosts` is a plain text table that maps IP addresses to host names on the local machine.

   **Why it is right:** Each line of `/etc/hosts` has an IP address, a host name and optional aliases, for example `127.0.0.1 localhost` or `192.168.1.10 server1`. Because these entries are typed in by hand, they are *static* mappings. On most systems the resolver checks this file **before** asking a DNS server, so it is handy for small networks and for testing.

   **Why the other options are wrong:**
   - **(a) /etc/resolv.conf** lists the DNS servers to ask (`nameserver 8.8.8.8`) and the search domain. It does not hold host-to-IP pairs.
   - **(c) /etc/network/interfaces** configures network cards (IP address, netmask, gateway) on older Debian systems.
   - **(d) /etc/nsswitch.conf** sets the *order* of lookup sources, e.g. `hosts: files dns` means "check /etc/hosts first, then DNS".

   **Remember for the exam:**

   | File | Purpose |
   |---|---|
   | `/etc/hosts` | static hostname-to-IP table |
   | `/etc/resolv.conf` | DNS server addresses |
   | `/etc/nsswitch.conf` | lookup order (files, dns, ...) |
   | `/etc/hostname` | this machine's name |
   | Windows equivalent | `C:\Windows\System32\drivers\etc\hosts` |

   </blockquote>
   </details>

9. **Which command in Linux is used to change the permissions of a file?** *[Officer (IT) 2026 NPU PreliAna 582], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 863]*  
   (a) chown  
   (b) chmod  
   (c) chgrp  
   (d) umask

   answer: b — chmod  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) chmod.** `chmod` changes the permission bits (read, write, execute) of a file or directory.

   **Why it is right:** Linux permissions are given to three classes: owner, group and others. `chmod` sets them in octal form (`chmod 750 file`) or symbolic form (`chmod g+w file`, `chmod o-r file`). Only the file's owner or root can change its permissions.

   **Why the other options are wrong:**
   - **(a) chown** changes the file's **owner** (and the group too with `user:group`).
   - **(c) chgrp** changes only the file's **group**.
   - **(d) umask** does not touch existing files. It sets which permissions are *removed by default* from new files and directories.

   **Remember for the exam:**

   | Command | Changes |
   |---|---|
   | `chmod` | permissions (mode) |
   | `chown user:group file` | owner and group |
   | `chgrp group file` | group only |
   | `umask 022` | default permissions for new files |
   | `ls -l` | shows permissions, e.g. `-rwxr-xr-x` |

   - r = 4, w = 2, x = 1; so 755 = `rwxr-xr-x`, 644 = `rw-r--r--`.
   - Add `-R` to any of chmod/chown/chgrp to apply it to a whole directory tree.

   </blockquote>
   </details>

10. **(a) Write the Linux/Unix commands.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 235]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **No option answer.** This item is part of a written exam question ("Write the Linux/Unix commands"), not an MCQ. It has no options, and the actual list of tasks that followed the instruction is missing from the question. So only a general guide can be given.

   A *command* is an instruction you type in the terminal (the shell). Linux and Unix use short commands. Each one does one job, and you add *options* (flags such as `-l`) and *arguments* (file or folder names) after it. The table below lists the basic commands that such written questions usually ask for.

   **Remember for the exam**

   | Task | Command |
   |---|---|
   | Show current directory | `pwd` |
   | List files (long, with hidden) | `ls -la` |
   | Change directory | `cd /path` (`cd ..` = go up one level) |
   | Make / remove a directory | `mkdir dir` / `rmdir dir` (`rm -r dir` if not empty) |
   | Copy / move or rename | `cp a b` / `mv a b` |
   | Delete a file | `rm file` |
   | Show file contents | `cat file`, `less file`, `head`, `tail` |
   | Search text in a file | `grep "word" file` |
   | Change permissions | `chmod 755 file` |
   | Change owner | `chown user file` |
   | Running processes / kill | `ps`, `top` / `kill PID` |
   | Disk / memory use | `df -h`, `du -sh`, `free -h` |
   | Help for a command | `man ls` |

   - In `chmod 755`, each digit is read(4) + write(2) + execute(1) for owner, group and others.

   </blockquote>
   </details>

11. **What is the maximum size of a file allowed in Linux with the following data Block Size = 4KB, inode data pointer size = 4 byte?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 106 (ET: N/A)]*  
   (a) 1 TB  
   (b) Less than 4TB  
   (c) 2TB+2GB+2MB+64KB  
   (d) More than 4 TB

   answer: d — More than 4 TB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) More than 4 TB.** With 4 KB blocks and 4-byte pointers, the standard Linux (ext2-style) inode can address about 4 TB + 4 GB + 4 MB + 48 KB.

   **Why it is right:** An *inode* is the record that stores a file's details and the addresses of its data blocks. A Linux ext2 inode has 15 block pointers: 12 direct, 1 single indirect, 1 double indirect and 1 triple indirect. An *indirect block* is a data block filled only with pointers.

   ![Inode structure with attributes, direct block pointers, and single, double and triple indirect pointers leading to data blocks](images/operating-system-inode-structure.webp)
   *Figure: Inode with direct, single, double and triple indirect pointers. Source: GeeksforGeeks.*

   Step 1: Pointers per block = 4 KB / 4 B = 1024.

   Step 2: Add up the data each pointer type reaches.

   | Part | Data blocks | Size |
   |---|---|---|
   | 12 direct | 12 | 48 KB |
   | single indirect | 1024 | 4 MB |
   | double indirect | 1024 × 1024 | 4 GB |
   | triple indirect | 1024 × 1024 × 1024 | 4 TB |

   Step 3: Total = 4 TB + 4 GB + 4 MB + 48 KB, which is a little **more than 4 TB** (4,402,345,721,856 bytes).

   **Why the other options are wrong:**
   - **(a) 1 TB** and **(b) Less than 4 TB** - the triple indirect part alone gives a full 4 TB.
   - **(c) 2TB+2GB+2MB+64KB** - this does not match any correct step; every term is half of the right value.

   **Remember for the exam:**
   - Pointers per block = block size / pointer size.
   - Max file size = (direct + n + n² + n³) × block size, where n = pointers per block.
   - With 1 KB blocks and 4-byte pointers: n = 256, max ≈ 16 GB.
   - In practice, real ext2 with 4 KB blocks is limited to 2 TiB by its 32-bit `i_blocks` counter; exam questions only want the pointer calculation.

   </blockquote>
   </details>

12. **User passwords in Linux are stored as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Senior Officer (IT) 2021 NPU PreliAna 583], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 924]*  
   (a) Direct text data  
   (b) Encrypted using some sort of hashing function  
   (c) Encrypted using mono-alphabetic cipher  
   (d) Encrypted using homophonic substitution cipher

   answer: b — Encrypted using some sort of hashing function  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Encrypted using some sort of hashing function.** Linux stores a salted, one-way hash of each password, not the password itself.

   **Why it is right:** A *hash function* turns a password into a fixed-length string, and it cannot be reversed to get the password back. Before hashing, Linux adds a random *salt*, so two users with the same password get different hashes. These hashes are kept in `/etc/shadow`, which only root can read. When you log in, the system hashes what you typed with the same salt and compares the result with the stored hash. (Strictly speaking hashing is not encryption, but option (b) is the one that describes it.)

   **Why the other options are wrong:**
   - **(a) Direct text data** - storing plain-text passwords would let anyone who reads the file see every password.
   - **(c) Mono-alphabetic cipher** - a simple letter-substitution cipher; it is reversible and very easy to break.
   - **(d) Homophonic substitution cipher** - also a classical reversible cipher, not used for passwords.

   **Remember for the exam:**
   - `/etc/passwd` - user list, readable by all; its password field shows only `x`.
   - `/etc/shadow` - the real hashes plus password-ageing data; root only.
   - Hash prefix tells the algorithm: `$1$` = MD5, `$5$` = SHA-256, `$6$` = SHA-512, `$y$` = yescrypt.
   - `passwd` changes a password; `chage` changes password ageing.
   - Salt defeats precomputed *rainbow table* attacks.

   </blockquote>
   </details>

13. **Which of the following Linux command has incorrect syntax?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 936]*  
   (a) cat sample.txt | grep -v a | sort - r  
   (b) chown:group3 File 1  
   (c) chmoda+rx viewer.sh  
   (d) None of the above

   answer: c — chmoda+rx viewer.sh  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) chmoda+rx viewer.sh.** There is no command called `chmoda`; the command name and the mode must be separated by a space: `chmod a+rx viewer.sh`.

   **Why it is right:** The shell splits a command line at spaces. The first word must be the command. In `chmoda+rx viewer.sh` the first word is `chmoda+rx`, so the shell reports "command not found". The correct form is:

   ```bash
   chmod a+rx viewer.sh
   ```

   This adds read (r) and execute (x) permission for all users (a = user, group and others).

   **Why the other options are wrong:**
   - **(a) `cat sample.txt | grep -v a | sort -r`** - a valid pipeline: show the file, keep lines that do *not* contain "a" (`-v`), then sort in reverse (`-r`). (Printed as `sort - r`, it is still accepted by the shell.)
   - **(b) `chown :group3 file1`** - in the original paper this is valid: a leading colon with no user name changes only the group. As printed here the space is missing, which looks like a typing error in the copy.
   - **(d) None of the above** - wrong, because (c) is incorrect.

   **Remember for the exam:**
   - `chmod [ugoa][+-=][rwx] file` - symbolic form; `chmod 755 file` - octal form.
   - `chown user file`, `chown user:group file`, `chown :group file` - change owner and/or group.
   - `grep -v` = invert match, `grep -i` = ignore case, `grep -c` = count lines.
   - `sort -r` = reverse, `sort -n` = numeric, `sort -u` = unique.
   - `|` (pipe) sends the output of one command into the next.

   </blockquote>
   </details>

14. **Which UNIX/Linux command is used to make all files and sub-directories in the directory "progs" executable by all users?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 938]*  
   (a) chmod -R a+x progs  
   (b) chmod -R 222 progs  
   (c) chmod -X a+x progs  
   (d) chmod -X 222 progs

   answer: a — chmod -R a+x progs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) chmod -R a+x progs.** `-R` makes chmod work recursively, and `a+x` adds execute permission for all users.

   **Why it is right:**
   - `-R` (recursive) - apply the change to `progs` **and** every file and sub-directory inside it, at every level.
   - `a` - all users (owner, group and others).
   - `+x` - add execute permission, and keep the other existing permissions as they are.

   ```bash
   chmod -R a+x progs
   ```

   **Why the other options are wrong:**
   - **(b) chmod -R 222 progs** - 222 means `-w--w--w-` (write only). It sets write, removes read and execute, and so does the opposite of what is asked.
   - **(c) chmod -X a+x progs** - `-X` is not a chmod option. (Capital `X` exists only inside a mode, as in `a+X`, meaning "execute for directories and already-executable files".)
   - **(d) chmod -X 222 progs** - wrong option and wrong mode.

   **Remember for the exam:**
   - `-R` is the recursive option for `chmod`, `chown`, `chgrp`, `cp -r`/`cp -R`, `rm -r`.
   - Symbolic letters: `u` owner, `g` group, `o` others, `a` all; `+` add, `-` remove, `=` set exactly.
   - Octal: r = 4, w = 2, x = 1, so `chmod -R 755 progs` is a common way to make a whole tree executable and readable for everyone while only the owner can write.
   - Execute on a **directory** means permission to enter it (`cd`).

   </blockquote>
   </details>

15. **What command is used to remove files UNIX?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 218 (ET: N/A)]*  
   A) dm  
   B) rm  
   C) delete  
   D) erase

   answer: B — rm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) rm.** `rm` (remove) deletes files in UNIX and Linux.

   **Why it is right:** `rm file.txt` deletes the file at once. There is no recycle bin, so the file cannot be easily recovered. Useful options:
   - `rm -i file` - ask before deleting each file.
   - `rm -f file` - force: delete without asking, even write-protected files.
   - `rm -r dir` - recursive: delete a directory and everything inside it.

   **Why the other options are wrong:**
   - **A) dm**, **C) delete** and **D) erase** are not standard UNIX commands. (`del` and `erase` are Windows/DOS commands.)

   **Remember for the exam:**

   | Command | Job |
   |---|---|
   | `rm` | remove files |
   | `rm -r` / `rm -rf` | remove a directory tree |
   | `rmdir` | remove an **empty** directory only |
   | `mkdir` | make a directory |
   | `cp` | copy |
   | `mv` | move or rename |
   | `touch` | create an empty file / update its time |

   </blockquote>
   </details>

16. **In UNIX, the login prompt can be changed by changing the content of the file-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 583], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1014]*  
   A) gettydefs  
   B) contrab  
   C) inittab  
   D) init

   answer: A — gettydefs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) gettydefs.** In UNIX System V, the login prompt text is stored in `/etc/gettydefs`, so editing that file changes the prompt.

   **Why it is right:** On a terminal line, the `getty` program opens the line, sets its speed and settings, and prints the login prompt. `getty` reads these settings from `/etc/gettydefs`. Each entry there has a label, the initial and final terminal flags, a **login-prompt field** and the label of the next entry. Change the login-prompt field (and restart getty) and the new prompt appears.

   **Why the other options are wrong:**
   - **B) contrab** - a misspelling of `crontab`, which lists scheduled jobs for cron.
   - **C) inittab** - `/etc/inittab` tells `init` which programs (such as getty) to start on which terminal lines and run levels. It points to a gettydefs label but does not hold the prompt text.
   - **D) init** - the first process (PID 1) that starts all other processes; it is a program, not a prompt file.

   **Remember for the exam:**
   - `init` (PID 1) -> reads `/etc/inittab` -> starts `getty` -> getty uses `/etc/gettydefs` and shows the login prompt -> `login` checks the password.
   - `/etc/issue` - the message printed *before* the login prompt on a local terminal.
   - `/etc/motd` - "message of the day", shown *after* a successful login.
   - Modern Linux uses `agetty` started by systemd instead of inittab.

   </blockquote>
   </details>

17. **Which of the following UNIX commands allows scheduling a program to be executed at specifies time?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015], [NPU PreliAna 583]*  
   A) nice  
   B) cron  
   C) date and time  
   D) schedule

   answer: B — cron  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) cron.** `cron` is the UNIX service that runs commands automatically at fixed times or intervals.

   **Why it is right:** The `cron` daemon (a background service) wakes up every minute and checks the crontab files. A *crontab* line has five time fields followed by the command:

   ```bash
   # MIN HOUR DAY-OF-MONTH MONTH DAY-OF-WEEK  command
   30 2 * * 1  /home/user/backup.sh
   ```

   This runs `backup.sh` at 2:30 AM every Monday. Users edit their own list with `crontab -e` and view it with `crontab -l`.

   **Why the other options are wrong:**
   - **A) nice** - starts a program with a changed CPU *priority*; it does not schedule a time.
   - **C) date and time** - `date` only shows or sets the system date and time.
   - **D) schedule** - not a standard UNIX command.

   **Remember for the exam:**

   | Tool | Use |
   |---|---|
   | `cron` / `crontab` | repeating jobs (every day, every hour...) |
   | `at` | run a job **once** at a given time |
   | `batch` | run a job once when system load is low |
   | `nice` / `renice` | set / change priority |
   | `sleep` | pause for some seconds |

   - Field ranges: minute 0-59, hour 0-23, day 1-31, month 1-12, weekday 0-7 (0 and 7 = Sunday).

   </blockquote>
   </details>

18. **Which command gives User: read, write, execute; Group: read; Others: execute?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. chmod 714  
   B. chmod 751  
   C. chmod 147  
   D. chmod 741

   answer: D — chmod 741  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) chmod 741.** User rwx = 4+2+1 = 7, Group r = 4, Others x = 1, so the octal mode is 741 (shown by `ls -l` as `rwxr----x`).

   In Linux/UNIX every file has three sets of permissions, always in this order:
   - **User (u)** – the owner of the file.
   - **Group (g)** – members of the file's group.
   - **Others (o)** – everyone else.

   Each set has three bits: **read (r)**, **write (w)**, **execute (x)**. In **octal (numeric) mode**, each bit has a value: r = 4, w = 2, x = 1, and you add them up for each set. So one octal digit (0–7) describes one set, and three digits describe user, group and others in that order.

   **Working:**
   - User: read + write + execute = 4 + 2 + 1 = **7**
   - Group: read only = **4**
   - Others: execute only = **1**
   - Result: `chmod 741 file` → `-rwxr----x`

   Why the other options are wrong:
   - **A) chmod 714** – user rwx (7), group x only (1), others r only (4). Group and others are swapped.
   - **B) chmod 751** – user rwx (7), group r-x (5 = 4+1), others x (1). Group also gets execute.
   - **C) chmod 147** – user x only (1), group r (4), others rwx (7). The order is reversed: the first digit is always the owner.

   **Remember for the exam**

   | Octal | Binary | Symbolic | Meaning |
   |---|---|---|---|
   | 0 | 000 | `---` | No permission |
   | 1 | 001 | `--x` | Execute |
   | 2 | 010 | `-w-` | Write |
   | 3 | 011 | `-wx` | Write + execute |
   | 4 | 100 | `r--` | Read |
   | 5 | 101 | `r-x` | Read + execute |
   | 6 | 110 | `rw-` | Read + write |
   | 7 | 111 | `rwx` | All |

   - Common modes: 777 = everyone everything (unsafe); 755 = `rwxr-xr-x` (scripts, directories); 644 = `rw-r--r--` (normal files); 700 = owner only; 600 = `rw-------` (private keys like `~/.ssh/id_rsa`).
   - Symbolic mode: `chmod u=rwx,g=r,o=x file` gives the same result as 741. `chmod +x script.sh` adds execute for all; `chmod g-w file` removes group write.
   - `chmod -R` applies recursively. `chown user:group file` changes the owner; `chgrp` changes the group.
   - **umask** removes permissions from defaults: files default 666, directories 777. With umask 022 → files 644, directories 755.
   - On a directory: r = list names, w = create/delete files inside, x = enter (`cd`) it.
   - Special bits (a 4th leading digit): SUID = 4, SGID = 2, sticky = 1. Example: `chmod 1777 /tmp` (sticky bit, `drwxrwxrwt`), `chmod 4755` (SUID, like `/usr/bin/passwd`).

   </blockquote>
   </details>

### Windows Networking Utilities (2)

1. **Which utility command on a Windows operating system displays the current NetBIOS over TCP/IP statistics and table?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) netsh  
   (b) nbtstat  
   (c) pathping  
   (d) route print

   answer: b — nbtstat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) nbtstat.** `nbtstat` shows NetBIOS over TCP/IP (NetBT) protocol statistics and NetBIOS name tables on Windows.

   **Why it is right:** *NetBIOS* is an old naming and session system that lets Windows computers find each other by name on a LAN. NetBT carries it over TCP/IP. `nbtstat` helps troubleshoot NetBIOS name resolution. Common switches:
   - `nbtstat -n` - names registered on the local computer.
   - `nbtstat -a <name>` / `-A <IP>` - name table of a remote computer.
   - `nbtstat -c` - NetBIOS name cache.
   - `nbtstat -r` - names resolved by broadcast and by WINS.
   - `nbtstat -R` - purge and reload the cache; `-S` / `-s` - session table.

   **Why the other options are wrong:**
   - **(a) netsh** - a general tool to view and change network settings (interfaces, firewall, Wi-Fi).
   - **(c) pathping** - combines ping and tracert to show delay and packet loss at each hop.
   - **(d) route print** - shows the IP routing table.

   **Remember for the exam:**

   | Windows command | Purpose |
   |---|---|
   | `ipconfig /all` | IP, mask, gateway, DNS, MAC |
   | `ipconfig /flushdns` | clear DNS cache |
   | `netstat -an` | active TCP/UDP connections and ports |
   | `nbtstat` | NetBIOS over TCP/IP stats and names |
   | `tracert` | path of routers to a host |
   | `nslookup` | query DNS |
   | `arp -a` | ARP cache (IP to MAC) |

   </blockquote>
   </details>

2. **You need to determine whether IP information has been assigned to your Windows NT. Which utility should you use?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) NBTSTAT  
   B) NETSTAT  
   C) IPCONFIG  
   D) WINTPCFG

   answer: C — IPCONFIG  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) IPCONFIG.** On Windows NT (and later Windows), `ipconfig` shows the IP address, subnet mask and default gateway of each network adapter.

   **Why it is right:** Run `ipconfig` at the command prompt to see whether an adapter has an IP address. If DHCP failed, you may see no address, or an *APIPA* address such as 169.254.x.x. `ipconfig /all` also shows the MAC address, DNS servers and DHCP server. `ipconfig /release` and `ipconfig /renew` give up and ask again for a DHCP address.

   **Why the other options are wrong:**
   - **A) NBTSTAT** - shows NetBIOS over TCP/IP statistics and name tables, not the IP configuration.
   - **B) NETSTAT** - shows active network connections, listening ports and protocol statistics.
   - **D) WINTPCFG** - not a real tool. The similar name `winipcfg` was the graphical IP tool of Windows 95/98/Me, not of Windows NT.

   **Remember for the exam:**
   - Windows NT/2000/XP and later: `ipconfig`. Windows 95/98/Me: `winipcfg`.
   - Linux/UNIX: `ifconfig` (older) or `ip addr` (newer).
   - `ping` tests if a host is reachable; `tracert` shows the route; `nslookup` checks DNS.

   </blockquote>
   </details>

### Database Roles & Privileges (1)

1. **USER150, USER153 can do certain tasks and USER151, USER152 can also do certain tasks as depicted in the picture. For this reason, two ________ have been created.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1008]*
   ```
   CREATE                    SELECT                   INSERT
   TABLE                   ON Orders                 ON Orders
   |                         |                         |
   +------------+------------+------------+------------+
   |                         |
   Account MGR              Inventory MGR
   |                         |
   +---------+---------+     +---------+---------+
   |                   |     |                   |
   USER150             USER151 USER152             USER153
   ```
   a) Roles  
   b) Privileges  
   c) Functions  
   d) Stord Procedures

   answer: a — Roles  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Roles.** A *role* is a named group of privileges. Here two roles, *Account MGR* and *Inventory MGR*, each hold some privileges and are granted to two users.

   **Why it is right:** A *privilege* is the right to do one action, such as `CREATE TABLE`, `SELECT ON Orders` or `INSERT ON Orders`. Giving many privileges to many users one by one is slow and error-prone. So the DBA creates a role, grants the privileges to the role, and then grants the role to users. In the picture, USER150 and USER153 get one role, and USER151 and USER152 get the other.

   ```sql
   CREATE ROLE account_mgr;
   GRANT CREATE TABLE, SELECT ON Orders TO account_mgr;
   GRANT account_mgr TO USER150, USER153;
   ```

   To change what all account managers can do, you change only the role.

   **Why the other options are wrong:**
   - **b) Privileges** - the top boxes (CREATE TABLE, SELECT, INSERT) are the privileges; the two middle boxes that group them are roles.
   - **c) Functions** - stored code that returns a value; they do not group permissions.
   - **d) Stored Procedures** - stored blocks of SQL code; they do not group permissions.

   **Remember for the exam:**
   - `GRANT` gives privileges or roles; `REVOKE` takes them back.
   - **System privileges** (e.g. CREATE TABLE) vs **object privileges** (e.g. SELECT ON a table).
   - `WITH GRANT OPTION` lets the receiver pass a privilege on; `WITH ADMIN OPTION` does the same for roles and system privileges.
   - GRANT and REVOKE are **DCL** (Data Control Language) commands.
   - Note: the figure labels say "Stord Procedures" - a typing error in the paper.

   </blockquote>
   </details>

## Deadlock (14)

1. **Which condition is necessary for deadlock?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Preemption  
   B) Resource sharing  
   C) Circular wait  
   D) CPU utilization

   answer: C — Circular wait  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Circular wait.** Circular wait is one of the four conditions that must all hold at the same time for a deadlock to happen.

   **Why it is right:** A *deadlock* is a state where a group of processes wait forever, because each one is waiting for a resource that another one in the group holds. In *circular wait* there is a closed chain: P1 waits for P2, P2 waits for P3, and so on, until the last process waits for P1.

   ![Resource allocation graph with processes P1 to P4 and resources R1 to R4 forming a closed cycle, showing circular wait](images/operating-system-deadlock-circular-wait.png)
   *Figure: Circular wait - each process holds one resource and waits for the next. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **A) Preemption** - being able to take a resource away *prevents* deadlock. The real condition is **No** preemption.
   - **B) Resource sharing** - sharable resources cannot cause deadlock. The real condition is **Mutual exclusion** (non-sharable resources).
   - **D) CPU utilization** - a performance measure, not a deadlock condition.

   **Remember for the exam:**

   | Condition (Coffman) | Meaning | Prevented by |
   |---|---|---|
   | Mutual exclusion | resource used by one process at a time | making resources sharable (rarely possible) |
   | Hold and wait | hold some, wait for more | request all resources at the start, or release before requesting |
   | No preemption | resources cannot be taken away | allow preemption |
   | Circular wait | closed chain of waiting | number resources and request in increasing order |

   - All four must hold together; break any one and deadlock cannot occur.
   - Handling methods: prevention, avoidance (Banker's algorithm), detection and recovery, ignore (Ostrich algorithm).

   </blockquote>
   </details>

2. **Which of the following is NOT one of the four necessary conditions for deadlock?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 766]*  
   (a) Mutual exclusion  
   (b) Hold and wait  
   (c) Circular wait  
   (d) Preemption is allowed

   answer: d — Preemption is allowed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Preemption is allowed.** The correct condition is **No preemption**. If preemption is allowed, that actually helps *prevent* deadlock.

   **Why it is right:** The four necessary (Coffman) conditions for deadlock are:
   - **Mutual exclusion** - at least one resource can be used by only one process at a time.
   - **Hold and wait** - a process holds at least one resource and waits for more.
   - **No preemption** - a resource cannot be forcibly taken from a process; it is released only voluntarily.
   - **Circular wait** - a closed chain of processes, each waiting for a resource held by the next.

   All four must be true at the same time. "Preemption is allowed" is the opposite of the third condition, so it is not a deadlock condition.

   **Why the other options are wrong:**
   - **(a) Mutual exclusion**, **(b) Hold and wait** and **(c) Circular wait** are all among the four necessary conditions, so they cannot be the "NOT" answer.

   **Remember for the exam:**
   - These are **necessary** conditions: without all four, deadlock is impossible.
   - They are sufficient only when each resource has a single instance: then a cycle in the resource allocation graph means deadlock. With several instances, a cycle means *possible* deadlock.
   - Deadlock **prevention** breaks one condition; **avoidance** (Banker's algorithm) keeps the system in a safe state; **detection** finds a deadlock after it happens.
   - Starvation is different from deadlock: in starvation a process waits a very long time, but the others keep running.

   </blockquote>
   </details>

3. **Requiring a process to request execution begins prevents which once before all its resources deadlock condition" -** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) Mutual Exclusion  
   (b) No preemption  
   (c) Hold and wait  
   (d) Circular wait

   answer: c — Hold and wait  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Hold and wait.** If a process must ask for **all** its resources at once, before it starts running, it can never hold some resources while waiting for others.

   **Why it is right:** The question (its words are jumbled in the copy) asks: "Requiring a process to request all its resources at once before execution begins prevents which deadlock condition?" *Hold and wait* means a process keeps the resources it already has and waits for more. Deadlock prevention removes this condition in one of two ways:
   - **Request everything at the start** - the process gets all its resources together, or none, and waits holding nothing.
   - **Release before requesting** - a process must give up everything it holds before asking for new resources.

   Both ways stop the "hold" and "wait" from happening together. The cost is poor resource use (resources sit idle while held) and possible starvation of processes that need many resources.

   **Why the other options are wrong:**
   - **(a) Mutual Exclusion** - removed only by making resources sharable (e.g. read-only files); asking for resources early does not change this.
   - **(b) No preemption** - removed by letting the OS take resources away from a waiting process.
   - **(d) Circular wait** - removed by giving every resource type a number and requesting them only in increasing order.

   **Remember for the exam:**

   | Condition | Prevention technique |
   |---|---|
   | Mutual exclusion | make resources sharable |
   | Hold and wait | request all at once / release before new request |
   | No preemption | preempt resources from waiting processes |
   | Circular wait | total ordering of resource types |

   </blockquote>
   </details>

4. **A deadlock avoidance algorithm dynamically examines ____ to ensure that a circular wait condition can never exist.** *[Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 816]*  
   (a) Operating system  
   (b) Resource allocation  
   (c) System storage state  
   (d) CPU resources

   answer: b — Resource allocation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Resource allocation.** A deadlock avoidance algorithm checks the **resource-allocation state** each time, so that a circular wait can never form.

   **Why it is right:** In *deadlock avoidance*, each process first declares the maximum number of resources it may need. The *resource-allocation state* is made of three things: available resources, resources already allocated, and the maximum demands of the processes. Before granting any request, the OS asks: "If I grant this, will the system still be in a **safe state**?" A *safe state* is one where there is some order (a *safe sequence*) in which every process can get what it needs and finish. If the answer is yes, the request is granted; if no, the process waits. This dynamic check is the standard textbook definition (Silberschatz, *Operating System Concepts*).

   **Why the other options are wrong:**
   - **(a) Operating system** - too general; the algorithm is part of the OS and examines one specific thing, the allocation state.
   - **(c) System storage state** - storage (disk) is not what avoidance checks.
   - **(d) CPU resources** - avoidance covers all resource types, not just the CPU.

   **Remember for the exam:**
   - Safe state -> no deadlock. Unsafe state -> deadlock is *possible*, not certain.
   - Single instance per resource type -> **resource-allocation graph** algorithm (with claim edges).
   - Multiple instances -> **Banker's algorithm**, using Available, Max, Allocation and Need.
   - Need = Max - Allocation.
   - Prevention breaks a Coffman condition; avoidance decides request by request.

   </blockquote>
   </details>

5. **_____ algorithm is the most prominent method to avoid deadlock.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) Banker's  
   (b) Elevator  
   (c) Karin's  
   (d) None of the above

   answer: a — Banker's  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Banker's.** The Banker's algorithm, by Edsger Dijkstra, is the best-known deadlock avoidance algorithm.

   **Why it is right:** It is named after a bank that never lends out its cash in a way that would stop it from serving all its customers. Each process declares its maximum need in advance. When a process asks for resources, the algorithm pretends to grant them and then runs a **safety check**: is there an order in which all processes can still finish? If yes (safe state), the request is granted. If no (unsafe state), the process must wait.

   Data it uses (n processes, m resource types):
   - **Available[m]** - free instances of each resource type.
   - **Max[n][m]** - maximum demand of each process.
   - **Allocation[n][m]** - what each process holds now.
   - **Need[n][m] = Max - Allocation** - what each process may still ask for.

   **Why the other options are wrong:**
   - **(b) Elevator** - the SCAN *disk scheduling* algorithm, which moves the disk head like a lift.
   - **(c) Karin's** - not a known deadlock algorithm.
   - **(d) None of the above** - wrong, because Banker's is correct.

   **Remember for the exam:**
   - Banker's works with **multiple instances** of each resource type; for single instances, the resource-allocation graph is used.
   - Safety algorithm time: about $O(m \times n^2)$.
   - Its weaknesses: processes must know their maximum need in advance, and the number of processes must be fixed.
   - Deadlock **detection** uses a similar algorithm, but with current requests instead of maximum needs.

   </blockquote>
   </details>

6. **A system has 4 processes and 3 resources. To avoid deadlock, the maximum number of processes that can be simultaneously executed is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) 3  
   (b) 2  
   (c) 1  
   (d) 4

   answer: a — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3.** There are only 3 resource units, so at most 3 processes can be running with a resource at the same time; the 4th must wait. (The question does not state each process's need, so it is incomplete; this is the reading behind the given key.)

   **Why it is right:** If each process needs just **one** unit to run, then 3 processes can each take one unit and run. The 4th process simply waits until one finishes and releases its unit. Since nobody holds one unit while waiting for another, *hold and wait* never happens and deadlock is impossible. So the most processes that can run together is 3.

   Be careful: the answer changes if each process needs more units. Use this rule:

   $$n \times (k - 1) + 1 \le m$$

   where $n$ = number of processes running together, $k$ = maximum units each needs, $m$ = total units. If this holds, deadlock cannot occur.

   | Units each needs (k) | Largest n with $n(k-1)+1 \le 3$ |
   |---|---|
   | 1 | any number (no deadlock possible) - but only 3 can hold a unit at once |
   | 2 | 2 |
   | 3 | 1 |

   So with 3 units and each process needing 2, the safe answer would be **2**, not 3: three processes could each grab one unit and then all wait forever.

   **Why the other options are wrong (under the one-unit reading):**
   - **(b) 2** and **(c) 1** - fewer than the system can safely run.
   - **(d) 4** - only 3 units exist, so the 4th process cannot run at the same time.

   **Remember for the exam:**
   - Deadlock-free condition: total units $\ge n(k-1) + 1$.
   - Minimum units to guarantee no deadlock = $n(k-1) + 1$; maximum units that can still deadlock = $n(k-1)$.
   - Example: 3 processes, each needs 2 units, 4 units exist: 3(1)+1 = 4, so no deadlock.

   </blockquote>
   </details>

7. **A system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. Which one of the following values of N could lead to a deadlock?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 12 (ET: BIBM)], [Combined Bank Officer (IT) 2024 NPU PreliAna 583], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 894], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 500 (ET: ANZA)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options.** With 6 resources and at most 2 per process, deadlock becomes possible only when N = 6 or more, so none of 1, 2, 3 or 4 can deadlock.

   A *deadlock* happens when every process holds some resources and waits forever for more. Here each process needs at most 2 resources. The worst case is when every process holds exactly **1** resource and waits for its second one.

   - If N ≤ 5: after giving 1 resource to each process, at least one resource is still free. One process takes it, finishes, and releases both of its resources. The others then finish one by one. So no deadlock.
   - If N = 6: each of the 6 processes holds 1 resource, 0 are free, and all 6 wait forever. Deadlock.

   The standard rule: deadlock is impossible when $R \ge N(k-1) + 1$, where R = resources, N = processes and k = maximum need of each process. Here $6 \ge N(2-1) + 1$ gives $N \le 5$. A brute-force check in Python of every possible allocation confirms it: N = 1 to 5 can never deadlock, and N = 6 can.

   Why each printed option fails:

   - (a) 1, (b) 2, (c) 3, (d) 4 — all are ≤ 5, so at least one process can always finish. None of them leads to deadlock.

   This question is GATE CSE 2015 (Set 2). The official key marked (d) 4, but by the rule above the question is defective as printed; the smallest N that can deadlock is 6.

   **Remember for the exam**

   | Formula | Use |
   |---|---|
   | $R \ge N(k-1) + 1$ | minimum resources that guarantee no deadlock |
   | $N \le (R-1)/(k-1)$ | maximum processes that are always deadlock-free |
   | $k \le (R + N - 1)/N$ | maximum need per process for given R and N |

   - With different maximum needs $S_i$: deadlock-free if $R \ge \sum (S_i - 1) + 1$.

   </blockquote>
   </details>

8. **Which one of the following is the deadlock avoidance algorithm?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   a) banker’s algorithm  
   b) round-robin algorithm  
   c) Elevator algorithm  
   d) karn’s algorithm

   answer: a — banker’s algorithm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Banker's algorithm.** The Banker's algorithm is the classic *deadlock avoidance* algorithm: it grants a request only if the system stays in a *safe state*.

   *Deadlock avoidance* means the operating system checks every resource request before granting it. It keeps four tables for each process: **Available** (free instances), **Max** (the most a process may ever ask for), **Allocation** (what it holds now) and **Need** = Max − Allocation. A state is *safe* if there is at least one order (a *safe sequence*) in which every process can get what it needs, finish and give its resources back. If granting a request would make the state unsafe, the process is made to wait. The name comes from a banker who never lends money in a way that stops him from serving all customers.

   Why the other options are wrong:

   - (b) Round-robin is a CPU scheduling algorithm that gives each process a fixed time slice.
   - (c) The Elevator algorithm (SCAN) is a disk scheduling algorithm.
   - (d) Karn's algorithm estimates the round-trip time in TCP networking.

   **Remember for the exam**

   | Strategy | Idea | Example |
   |---|---|---|
   | Prevention | break one of the 4 Coffman conditions | request all resources at once, order resources |
   | Avoidance | grant a request only if state stays safe | Banker's algorithm, resource-allocation graph |
   | Detection & recovery | let deadlock happen, find it, then fix it | wait-for graph, kill a process, preempt |
   | Ignorance | pretend it never happens | Ostrich algorithm (UNIX, Windows) |

   - Banker's algorithm was designed by Edsger Dijkstra.
   - It needs each process to declare its maximum need in advance.
   - Unsafe state does not always mean deadlock; it only means deadlock *may* happen.

   </blockquote>
   </details>

9. **Which of the following is not a deadlock handling strategy?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 41 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 913]*  
   a) Deadlock prevention  
   b) Timeout  
   c) Deadlock detection and recovery  
   d) Deadlock annihilation

   answer: d — Deadlock annihilation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Deadlock annihilation.** There is no deadlock handling method with this name; prevention, timeout and detection-and-recovery are all real strategies.

   A *deadlock* is a state where a group of processes wait for each other forever, each holding a resource the other needs. Operating systems and databases handle it in a few standard ways:

   - **Prevention** — design the system so one of the four necessary conditions can never hold.
   - **Avoidance** — check each request and grant it only if the state stays safe (Banker's algorithm).
   - **Detection and recovery** — allow deadlock, detect it with a wait-for graph, then recover by killing or rolling back a process.
   - **Timeout** — common in databases: if a transaction waits for a lock longer than a set time, it is assumed to be deadlocked and is rolled back.
   - **Ignorance** — the Ostrich approach: do nothing and reboot if it happens.

   ![Deadlock handling methods: prevention, avoidance, detection and recovery, ignorance](images/operating-system-deadlock-handling-methods.webp)
   *Figure: The main deadlock handling methods. Source: GeeksforGeeks.*

   Why the other options are wrong (they are real strategies):

   - (a) Deadlock prevention is a standard strategy.
   - (b) Timeout is a standard timeout-based scheme, mainly in DBMS lock managers.
   - (c) Detection and recovery is a standard strategy.

   **Remember for the exam**

   - Four necessary (Coffman) conditions: mutual exclusion, hold and wait, no preemption, circular wait. All four must hold together.
   - DBMS prevention schemes: *wait-die* (older waits, younger dies) and *wound-wait* (older wounds younger, younger waits).
   - Most general-purpose OSes (Windows, Linux) use the Ostrich approach.

   </blockquote>
   </details>

10. **A system has 12 magnetic tape drives and 3 processes: PO, PI, and P2. Process PO requires 10 tape drives, P1 requires 4 and P2 requires 9 tape drives. The current allocation tape drives of processes P0, PI and P2 is 5, 2, 2, respectively. Which of the following sequence is a safe sequence?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 126 (ET: N/A)]*  
   a) P0, PI, P2  
   b) P1, P2, P0  
   c) P2, P0, P1  
   d) P1, P0, P2

   answer: d — P1, P0, P2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) P1, P0, P2.** Only this order lets every process get its remaining drives, finish and release them.

   This is a *safe sequence* check from the Banker's algorithm. A safe sequence is an order in which each process can get all the resources it still needs from the free pool, finish, and return everything it holds.

   Step 1: Total drives = 12. Allocated = 5 + 2 + 2 = 9. Free (Available) = 12 − 9 = **3**.

   Step 2: Need = Max − Allocation.

   | Process | Max | Allocated | Need |
   |---|---|---|---|
   | P0 | 10 | 5 | 5 |
   | P1 | 4 | 2 | 2 |
   | P2 | 9 | 2 | 7 |

   Step 3: Try the sequence P1, P0, P2.

   - P1 needs 2 ≤ 3 free → runs, then releases its 4 → free = 3 + 2 = **5**.
   - P0 needs 5 ≤ 5 free → runs, then releases its 10 → free = 5 + 5 = **10**.
   - P2 needs 7 ≤ 10 free → runs → free = **12**. All finish. Safe.

   Why the other options are wrong:

   - (a) P0 first needs 5 drives but only 3 are free.
   - (b) After P1, free = 5, but P2 needs 7.
   - (c) P2 first needs 7 drives but only 3 are free.

   **Remember for the exam**

   - Available = Total − sum of Allocation.
   - When a process finishes, Available increases by that process's **Allocation**, not by its Need.
   - A state is *safe* if at least one safe sequence exists; there may be more than one.
   - This is the classic tape-drive example from Silberschatz's *Operating System Concepts*.

   </blockquote>
   </details>

11. **A computer system has 6 type drives and each process may need 3 type drives. What is the maximum number of processes than is guaranteed to be deadlock free?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 164 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 954], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 980], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 986]*  
   a) 4  
   b) 3  
   c) 2  
   d) None  

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** With 6 drives and 3 per process, at most 2 processes are guaranteed to be deadlock-free.

   The worst case for deadlock is when every process holds one less than it needs and waits for the last one. Here each process needs 3, so the worst case is each holding 2.

   The rule: deadlock is impossible when $R \ge N(k-1) + 1$, where R = number of resources, N = number of processes, k = maximum need of each process.

   Step 1: $6 \ge N(3-1) + 1$ → $6 \ge 2N + 1$ → $2N \le 5$ → $N \le 2.5$.

   Step 2: N must be a whole number, so **N = 2**.

   Check: with 2 processes, the worst case is 2 + 2 = 4 drives held, 2 still free, so one process gets its third drive and finishes. With 3 processes, all 6 drives can be held as 2 + 2 + 2, nothing is free, and all wait forever.

   Why the other options are wrong:

   - (a) 4 and (b) 3 — both can reach a state where every process holds 2 drives and none is free, so deadlock is possible.
   - (d) None — wrong, because N = 2 (and N = 1) is always safe.

   **Remember for the exam**

   | Question asked | Formula |
   |---|---|
   | Minimum resources for no deadlock | $R = N(k-1) + 1$ |
   | Maximum processes, deadlock-free | $N = \lfloor (R-1)/(k-1) \rfloor$ |
   | Maximum need per process | $k = \lfloor (R+N-1)/N \rfloor$ |

   - Example: 3 processes each needing 2 resources → minimum 3(1) + 1 = 4 resources.

   </blockquote>
   </details>

12. **The request and release of resources are-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 194 (ET: N/A)]*  
   (a) Command line  
   (b) Interrupts statements  
   (c) System calls  
   (d) Special program

   answer: c — System calls  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) System calls.** A process asks the operating system for a resource and gives it back through system calls.

   A *system call* is the controlled way a user program asks the operating system *kernel* (the core of the OS) to do something it cannot do by itself. In normal operation a process uses any resource in exactly three steps:

   - **Request** — ask for the resource. If it is not free, the process waits.
   - **Use** — work with it (print, read the file, use the memory).
   - **Release** — give it back.

   The request and release steps are system calls. Examples: `request()` / `release()` for a device, `open()` / `close()` for a file, and `allocate()` / `free()` for memory. For semaphores and locks, the same job is done by `wait()` / `signal()` and `acquire()` / `release()`.

   Why the other options are wrong:

   - (a) A command line is a user interface for typing commands, not the way a process gets resources.
   - (b) An interrupt is a hardware or software signal to the CPU; it is not how a process requests or releases a resource.
   - (d) "Special program" is not a defined mechanism for resource management.

   **Remember for the exam**

   - Resource-use sequence: request → use → release.
   - A system call switches the CPU from *user mode* to *kernel mode*.
   - Types of system calls: process control (`fork`, `exit`), file management (`open`, `read`), device management (`ioctl`), information (`getpid`), communication (`pipe`).
   - The OS keeps a system table showing whether each resource is free or allocated, and to whom.

   </blockquote>
   </details>

13. **Consider 3 processes (P1, P2, P3) and 2 resources (R1, R2). If P1 holds R1 & requests R2, P2 holds R2 & requests R1, what is the minimum number of additional resource units of R1 or R2 needed to avoid deadlock assuming no preemption?** *[49th Special BCS (Computer Science) NPU PreliAna 843]*  
   (a) 0 unit  
   (b) 1 unit of R1 or 1 unit of R2  
   (c) 2 units (1 of R1 & 1 of R2)  
   (d) Not enough information

   answer: b — 1 unit of R1 or 1 unit of R2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1 unit of R1 or 1 unit of R2.** One extra unit of either resource breaks the circular wait, so one process can finish and free the other.

   P1 holds R1 and waits for R2. P2 holds R2 and waits for R1. Each waits for the other, so this is a *circular wait*, one of the four conditions needed for deadlock. P3 is not involved.

   ![Two processes in deadlock: P1 holds R1 and waits for R2, P2 holds R2 and waits for R1](images/operating-system-deadlock-two-processes.webp)
   *Figure: Circular wait between two processes. Source: GeeksforGeeks.*

   How one unit is enough:

   - Add 1 unit of R2 → P1 gets R2, finishes, releases R1 and R2 → P2 gets R1 and finishes.
   - Add 1 unit of R1 → P2 gets R1, finishes, releases R1 and R2 → P1 gets R2 and finishes.

   Either way the cycle is broken, so the minimum is one unit of either resource.

   Why the other options are wrong:

   - (a) 0 units — with no new resource and no preemption, both processes wait forever.
   - (c) 2 units — would work, but it is more than the minimum.
   - (d) The holdings and requests are fully given, so there is enough information.

   **Remember for the exam**

   - Four Coffman conditions: mutual exclusion, hold and wait, no preemption, circular wait.
   - In a resource-allocation graph with single-instance resources, a cycle means deadlock. With multiple instances, a cycle means deadlock is only *possible*.
   - Breaking any one condition prevents deadlock; adding resources removes the shortage that keeps the circular wait alive.

   </blockquote>
   </details>

14. **Which of these is NOT a condition for deadlock?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Race condition  
   B. Circular wait  
   C. Hold and wait  
   D. Mutual exclusion

   answer: A — Race condition  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Race condition.** A race condition is a different concurrency bug; it is not one of the four Coffman conditions (mutual exclusion, hold and wait, no preemption, circular wait) that must all hold for a deadlock.

   A **deadlock** is a situation where a set of processes are stuck forever because each one holds a resource and waits for a resource held by another process in the set. Picture two cars meeting on a one-lane bridge from opposite sides: neither can move forward, and neither will back up. Edward G. Coffman and co-authors listed (1971) four conditions that must **all** be true at the same time for a deadlock to happen:
   - **Mutual exclusion** – at least one resource can be used by only one process at a time (for example a printer).
   - **Hold and wait** – a process holds at least one resource while waiting for more.
   - **No preemption** – the OS cannot forcibly take a resource away; the process must release it itself.
   - **Circular wait** – P1 waits for P2, P2 waits for P3, ..., Pn waits for P1.

   If you break any one of the four, deadlock cannot occur. That is the idea of **deadlock prevention**.

   ![Resource allocation graph with processes P1 to P4 and resources R1 to R4 forming a closed cycle, showing circular wait](images/operating-system-deadlock-circular-wait.png)
   *Each process holds one resource and waits for the next one, closing a circle.*
   *Image: GeeksforGeeks*

   A **race condition** is when two or more processes/threads access shared data at the same time and the final result depends on the timing (who "wins the race"). Example: two threads both do `count++` and one update is lost. It is solved by protecting the **critical section** with a mutex, semaphore or monitor. Ironically, careless locking to fix race conditions can *cause* deadlocks.

   Why the other options are wrong:
   - **B) Circular wait** – one of the four necessary conditions.
   - **C) Hold and wait** – one of the four necessary conditions.
   - **D) Mutual exclusion** – one of the four necessary conditions.

   **Remember for the exam**

   | Condition | How to break it (prevention) |
   |---|---|
   | Mutual exclusion | Make resources sharable (e.g. read-only files, spooling for printers); often not possible |
   | Hold and wait | Request all resources at once before starting, or release all before requesting new |
   | No preemption | Allow the OS to take resources back (preempt) |
   | Circular wait | Number all resources and request them only in increasing order (most practical) |

   - Four ways to handle deadlock: **prevention**, **avoidance** (Banker's algorithm by Dijkstra, safe state), **detection and recovery** (wait-for graph, kill or roll back a process), **ignore it** (Ostrich algorithm, used by Windows and Linux).
   - In a resource allocation graph: a cycle means deadlock *for sure* if each resource has one instance; with multiple instances a cycle means deadlock is only *possible*.
   - Unsafe state ≠ deadlock; it only means deadlock may happen.
   - Livelock: processes keep changing state in response to each other but make no progress. Starvation: one process waits indefinitely while others run.
   - Critical-section solution requirements: mutual exclusion, progress, bounded waiting.

   </blockquote>
   </details>

## File Systems & Disk Management (13)

1. **Which data structure is most suitable for representing a hierarchical file system?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 768]*  
   (a) Stack  
   (b) Queue  
   (c) Tree  
   (d) Hash table

   answer: c — Tree  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Tree.** A hierarchical file system has a root directory with folders inside folders, which is exactly a tree's parent-child shape.

   A *tree* is a data structure with one top node called the *root*, and every other node has exactly one parent and zero or more children. In a file system:

   - The **root directory** (`/` in Linux, `C:\` in Windows) is the root node.
   - **Directories** (folders) are internal nodes; they can contain files and other directories.
   - **Files** are leaf nodes.
   - A **path** such as `/home/user/notes.txt` is the route from the root down to a node.

   ![Tree-structured directory: root directory, user directories, and files and subdirectories below them](images/operating-system-tree-structured-directory.png)
   *Figure: Tree-structured directory. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - (a) A stack is a straight LIFO list; it has no parent-child branching.
   - (b) A queue is a straight FIFO list; it also has no hierarchy.
   - (d) A hash table gives fast lookup by key but keeps no hierarchy between items.

   **Remember for the exam**

   | Directory structure | Key point |
   |---|---|
   | Single-level | all files in one directory; names must be unique |
   | Two-level | a separate directory for each user (MFD + UFD) |
   | Tree-structured | root + subdirectories; most common on PCs |
   | Acyclic graph | allows sharing via links, but no cycles |
   | General graph | allows cycles; needs garbage collection |

   </blockquote>
   </details>

2. **Which type of backup can preserve a point-in-time view of a system or data?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 788]*  
   (a) Differential Backup  
   (b) Snapshot  
   (c) Incremental Backup  
   (d) Full Backup

   answer: b — Snapshot  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Snapshot.** A snapshot freezes the state of a disk, volume, virtual machine or database exactly as it was at one moment in time.

   A *snapshot* is a read-only image of data at a particular point in time, much like a photograph. It is usually created almost instantly. Most systems use *copy-on-write*: when a block is about to change, the old block is first copied aside, so the snapshot can always show the old state. This lets you roll back a system to that exact moment, or take a backup from the snapshot while the live system keeps running. Because a snapshot often stays on the same storage, it is not a full replacement for a separate backup copy.

   Why the other options are wrong:

   - (a) Differential backup copies everything changed since the last full backup; its aim is a recoverable copy, not a frozen view.
   - (c) Incremental backup copies only what changed since the last backup of any kind.
   - (d) Full backup copies all selected data; it takes time, so data can change while it is running.

   **Remember for the exam**

   | Type | What is copied | Restore needs |
   |---|---|---|
   | Full | everything | the one full backup |
   | Incremental | changes since last backup (any type) | full + every incremental |
   | Differential | changes since last full backup | full + latest differential |
   | Snapshot | point-in-time image (often copy-on-write) | the snapshot |

   - Incremental: fastest backup, slowest restore. Differential: grows each day, faster restore.

   </blockquote>
   </details>

3. **Among different types of backup methods, which of the following describes incremental backup? In the first backup, all files are backed up and the information indicating file updates is reset.** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 873]*  
   (a) All files are backed up regardless of update information, and that information is left unchanged  
   (b) All files are backed up regardless of update information, and that information is reset  
   (c) Only files marked as updated are backed up, and the update information is left unchanged  
   (d) Only files marked as updated are backed up, and the update information is reset

   answer: d — Only files marked as updated are backed up, and the update information is reset  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Only files marked as updated are backed up, and the update information is reset.** That is how an incremental backup works.

   Windows and backup tools track changes with the *archive bit* (the "update information" in the question). It is a flag on each file that turns on whenever the file is created or modified. The three common backup types use it differently:

   - **Full backup** copies all files, ignoring the flag, and then **resets** (clears) it.
   - **Incremental backup** copies only files whose flag is on, then **resets** it. So the next incremental picks up only files changed after this one.
   - **Differential backup** copies only files whose flag is on but **leaves** the flag on. So each differential copies everything changed since the last full backup.

   Why the other options are wrong:

   - (a) All files copied and flag left unchanged — this is a *copy* backup, not incremental.
   - (b) All files copied and flag reset — this is a full backup.
   - (c) Only updated files copied and flag left unchanged — this is a differential backup.

   **Remember for the exam**

   | Backup | Files copied | Archive bit after |
   |---|---|---|
   | Full | all | cleared |
   | Incremental | changed since last backup | cleared |
   | Differential | changed since last full | left set |
   | Copy | all | unchanged |

   - Restore from incremental: last full + every incremental in order.
   - Restore from differential: last full + only the latest differential.

   </blockquote>
   </details>

4. **A system has two IDE hard drives that are each divided into primary and extended partitions, which drive letter is assigned to the primary partition of the second drive?** *[Pubali Bank Limited Hardware Engineer 18.03.2023 CMPCT 42 (ET: N/A)]*  
   (a) C  
   (b) D  
   (c) E  
   (d) F

   answer: b — D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) D.** DOS and Windows first give a letter to the primary partition of every hard drive, so drive 1's primary is C and drive 2's primary is D.

   A hard disk using the MBR scheme can have *primary partitions* and one *extended partition*. The extended partition holds one or more *logical drives*. MS-DOS (5.0 and later) and Windows assign drive letters in this order:

   Step 1: A and B are kept for floppy drives.

   Step 2: C goes to the active primary partition on the first hard drive.

   Step 3: The next letters go to the first primary partition of each additional hard drive — so the second drive's primary becomes **D**.

   Step 4: Then the logical drives inside the extended partitions get letters, first drive first — E on drive 1, F on drive 2.

   Step 5: CD/DVD drives and other devices come after that.

   So with two IDE drives: C = drive 1 primary, D = drive 2 primary, E = drive 1 logical, F = drive 2 logical.

   Why the other options are wrong:

   - (a) C is taken by the first drive's primary partition.
   - (c) E goes to the logical drive in the first drive's extended partition.
   - (d) F goes to the logical drive in the second drive's extended partition.

   **Remember for the exam**

   - MBR disk: up to 4 primary partitions, or 3 primary + 1 extended.
   - GPT disk: up to 128 partitions in Windows, no extended partition needed.
   - A and B are reserved for floppy drives; the first hard disk partition is C.

   </blockquote>
   </details>

5. **Which of the following is not a true statement?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)]*  
   a) Deleted files can be found in recycle bin  
   b) Deleted files in recycle bin can be restored  
   c) Disk space can be increased by sending files into recycle bin  
   d) There may have multiple recycle bin

   answer: c — Disk space can be increased by sending files into recycle bin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Disk space can be increased by sending files into recycle bin.** This is false, because a file in the Recycle Bin still takes up the same disk space.

   The *Recycle Bin* is a holding area for deleted files. When you delete a file normally, Windows only moves it into a hidden folder on the same drive. The file is not erased, so its space is still in use. The space is freed only when you **empty** the bin, delete the file from the bin, or the bin reaches its size limit and drops the oldest files.

   Why the other statements are true:

   - (a) A normally deleted file does go to the Recycle Bin and can be found there.
   - (b) A file in the bin can be restored to its original folder and name.
   - (d) Windows keeps a separate hidden recycle folder on each drive (volume), so there can be several recycle bins.

   **Remember for the exam**

   - **Shift + Delete** deletes a file permanently, skipping the Recycle Bin.
   - Files deleted from USB flash drives and network drives usually do not go to the Recycle Bin.
   - The macOS equivalent is the **Trash**.
   - The hidden folder is `$Recycle.Bin` (older Windows: `RECYCLER` or `RECYCLED`).
   - Even after emptying, data can often be recovered with undelete tools until the space is overwritten.

   </blockquote>
   </details>

6. **A Unix-style i-node has 10 direct pointers and one single, one double, and one triple indirect pointer. Disk block size is 1 Kbyte, the disk block address is 32 bits, and 48-bit integers are used. What is the maximum possible file size?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 937]*  
   (a) $2^{24}$ bytes  
   (b) $2^{32}$ bytes  
   (c) $2^{34}$ bytes  
   (d) $2^{48}$ bytes

   answer: c — $2^{34}$ bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) $2^{34}$ bytes.** The triple indirect pointer reaches about $2^{24}$ blocks of $2^{10}$ bytes each, giving $2^{34}$ bytes.

   An *i-node* (index node) is the record a UNIX file system keeps for each file. It holds the file's details and a list of pointers to the file's data blocks. *Direct* pointers point straight to data blocks. An *indirect* pointer points to a block that is full of more pointers.

   ![UNIX i-node with direct blocks and single, double and triple indirect pointers](images/operating-system-inode-structure.webp)
   *Figure: i-node structure with direct, single, double and triple indirect pointers. Source: GeeksforGeeks.*

   Step 1: Block size = 1 KB = $2^{10}$ bytes. A block address = 32 bits = 4 bytes.

   Step 2: Pointers in one block = 1024 / 4 = 256 = $2^8$.

   Step 3: Data blocks reachable:

   - Direct: 10
   - Single indirect: $2^8$ = 256
   - Double indirect: $2^8 \times 2^8 = 2^{16}$
   - Triple indirect: $2^8 \times 2^8 \times 2^8 = 2^{24}$

   Step 4: Total ≈ $2^{24}$ blocks (the other terms are tiny). Size ≈ $2^{24} \times 2^{10} = 2^{34}$ bytes = 16 GB. (Exact: $(10 + 2^8 + 2^{16} + 2^{24}) \times 2^{10}$ ≈ 17.25 × $10^9$ bytes, just above $2^{34}$; the nearest option is $2^{34}$.)

   The "48-bit integers" store file sizes and offsets. $2^{48}$ is far bigger than $2^{34}$, so they do not limit the size.

   Why the other options are wrong:

   - (a) $2^{24}$ is the number of blocks, not bytes.
   - (b) $2^{32}$ would be the limit of a 32-bit size field, which is not the limit here.
   - (d) $2^{48}$ is only the range of the 48-bit integers; the pointers cannot reach that many blocks.

   **Remember for the exam**

   - Pointers per block = block size / address size.
   - Max file size = (direct + p + $p^2$ + $p^3$) × block size, where p = pointers per block.
   - This is GATE CSE 2004; answer $2^{34}$ bytes.

   </blockquote>
   </details>

7. **In Windows, creating a folder with which of the following names is denied?** *[Combined Bank Officer (IT) 2020 NPU PreliAna 963]*  
   (a) con  
   (b) com  
   (c) mak  
   (d) make

   answer: a — con  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) con.** CON is a reserved device name in Windows, so a file or folder cannot be named "con".

   Windows keeps some old MS-DOS *device names* for hardware. When a program uses one of these names, Windows talks to the device instead of a file. So the system refuses to create a file or folder with that name, in any upper/lower case, and even with an extension (for example `con.txt` is also refused). CON means the *console* (keyboard and screen).

   Why the other options are wrong:

   - (b) "com" alone is not reserved; only COM1 to COM9 (serial ports) are.
   - (c) "mak" is an ordinary name.
   - (d) "make" is an ordinary name.

   **Remember for the exam**

   | Reserved name | Device |
   |---|---|
   | CON | console (keyboard/screen) |
   | PRN | default printer |
   | AUX | auxiliary device (serial port) |
   | NUL | null device (throws data away) |
   | COM1–COM9 | serial ports |
   | LPT1–LPT9 | parallel (printer) ports |

   - Characters not allowed in Windows file names: `< > : " / \ | ? *`
   - A name cannot end with a space or a period.

   </blockquote>
   </details>

8. **Which of the following files contains the configuration information of a Windows program?** *[Combined Bank Officer (IT) 2020 NPU PreliAna 964]*  
   (a) .exe  
   (b) .ini  
   (c) .dll  
   (d) .chm

   answer: b — .ini  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) .ini.** An .ini file is a plain-text file that stores the configuration settings of Windows and its programs.

   INI stands for *initialization*. A program reads its .ini file when it starts, to load its settings. The file is ordinary text, so it can be opened in Notepad. It is organised into *sections* in square brackets, and each section has `key=value` lines:

   ```ini
   [Display]
   Width=1024
   Height=768
   ```

   Old Windows versions kept most settings in files such as `win.ini` and `system.ini`. From Windows 95 onward, Microsoft moved most settings into the *Windows Registry*, but many programs still use .ini files.

   Why the other options are wrong:

   - (a) .exe is an executable program file.
   - (c) .dll (Dynamic Link Library) holds code that many programs can share.
   - (d) .chm is a Compiled HTML Help file.

   **Remember for the exam**

   | Extension | Meaning |
   |---|---|
   | .ini | configuration / initialization settings |
   | .sys | system / device driver file |
   | .bat | batch file of commands |
   | .bak | backup copy of a file |
   | .tmp | temporary file |
   | .dll | shared code library |

   </blockquote>
   </details>

9. **In a computer, folder operation is defined by which of the following names?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   (a) can  
   (b) com  
   (c) mark  
   (d) maks

   answer: c — mark  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Book answer: (c) mark.** The question and options are garbled in the source, and no Windows or DOS rule gives "mark" (or any of these names) a special folder meaning, so this key cannot be verified.

   As printed, "folder operation is defined by which name" does not match any real operating system concept. The options (can, com, mark, maks) look like a damaged copy of the question in the same book: *"In Windows, creating a folder with which name is denied?"* with options con, com, mak, make. That question's answer is **con**, because CON is a reserved device name. If this question is that one, the intended answer would be the reserved name (printed here as "can"), not "mark". Use this item only to learn the rule below.

   Why each option is doubtful as printed:

   - (a) "can" — not a reserved name; it may be a misprint of CON.
   - (b) "com" — not reserved by itself; only COM1–COM9 are.
   - (c) "mark" — an ordinary name with no special meaning.
   - (d) "maks" — an ordinary name.

   **Remember for the exam**

   - Reserved Windows names that cannot be used for files or folders: CON, PRN, AUX, NUL, COM1–COM9, LPT1–LPT9.
   - They are reserved even with an extension, such as `nul.txt`.
   - Forbidden characters in names: `< > : " / \ | ? *`

   </blockquote>
   </details>

10. **Which of the following files contains configuration information in Windows?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1002]*  
   (a) .exe  
   (b) .ini  
   (c) .dll  
   (d) .ehn

   answer: b — .ini  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) .ini.** An .ini (initialization) file holds configuration settings for Windows and its programs as plain text.

   When a program starts, it can read its .ini file to load settings such as window size, language or paths. The file is split into *sections* written in square brackets, and each section holds `key=value` lines. Old Windows used `win.ini` and `system.ini` for system settings; since Windows 95, most settings moved to the *Windows Registry*, but .ini files are still used by many programs.

   Why the other options are wrong:

   - (a) .exe is an executable program.
   - (c) .dll is a Dynamic Link Library: code shared by many programs.
   - (d) .ehn is not a standard Windows configuration file type.

   **Remember for the exam**

   - .ini = initialization / configuration.
   - .sys = system file or device driver.
   - .bak = backup copy.
   - .cfg and .conf are also used for configuration, mostly by other programs and Linux.
   - The Registry replaced most .ini files from Windows 95 onward.

   </blockquote>
   </details>

11. **Which of the following file name extension suggests that the file is backup of another file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. TXT  
   b. COM  
   c. BAS  
   d. BAK

   answer: d — BAK  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) BAK.** The .BAK extension marks a backup copy of another file.

   Many programs save a .bak copy of a file just before they overwrite it. If the save fails because of a crash or power cut, you can recover the old version by renaming the .bak file back to its original extension. Users also create .bak copies by hand before editing. Database tools such as SQL Server also use .bak for database backups.

   Why the other options are wrong:

   - (a) TXT is a plain text file.
   - (b) COM is a simple MS-DOS executable program.
   - (c) BAS is a BASIC program source file.

   **Remember for the exam**

   | Extension | Meaning |
   |---|---|
   | .BAK | backup copy |
   | .TMP | temporary file |
   | .COM / .EXE | executable program |
   | .BAT | batch file |
   | .SYS | system / driver file |
   | .INI | configuration file |

   </blockquote>
   </details>

12. **"INI" extension refers usually what kind of file?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 270 (ET: N/A)]*  
   a. Image file  
   b. System file  
   c. Hypertext file  
   d. Image Color Matching Profile file

   answer: b — System file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) System file.** An INI file is an initialization (configuration) file used by Windows and its programs, which is the closest match among the options.

   INI stands for *initialization*. It is a plain-text file holding settings in `[section]` and `key=value` form. Windows itself used `win.ini` and `system.ini` to store system settings, which is why exam books classify INI as a system (configuration) file.

   Why the other options are wrong:

   - (a) Image files use extensions such as .jpg, .png and .bmp.
   - (c) Hypertext files use .htm or .html.
   - (d) Image Color Matching profiles use .icm or .icc.

   **Remember for the exam**

   - .ini — initialization / configuration settings.
   - .sys — system file or device driver.
   - .dll — shared code library.
   - .bak — backup copy.
   - From Windows 95 onward, most settings moved from .ini files to the Windows Registry.

   </blockquote>
   </details>

13. **Which backup type takes less time and needs the least storage space for subsequent backups?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Full backup  
   B. Incremental backup  
   C. Differential backup  
   D. Copy backup

   answer: B — Incremental backup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Incremental backup.** After the first full backup, each incremental backup copies only the data that changed since the *last backup of any kind*, so each run is small and fast and uses the least storage.

   A **backup** is a copy of data kept so you can restore it after deletion, disk failure or ransomware. The main types differ in *what* they copy each time:
   - **Full backup** – copies everything, every time. Simple to restore, but slow and uses the most space.
   - **Incremental backup** – copies only what changed since the previous backup (full or incremental).
   - **Differential backup** – copies everything that changed since the last *full* backup. It grows bigger each day until the next full backup.

   Example with a full backup on Sunday:

   | Day | Incremental copies | Differential copies |
   |---|---|---|
   | Monday | Monday's changes | Monday's changes |
   | Tuesday | Tuesday's changes only | Monday + Tuesday changes |
   | Wednesday | Wednesday's changes only | Monday + Tuesday + Wednesday changes |

   The price of incremental is **restore time**. To restore on Wednesday you need the Sunday full backup plus *every* incremental (Mon, Tue, Wed), applied in order. If one of them is damaged, the chain breaks. With differential you need only two sets: Sunday full + Wednesday differential.

   Why the other options are wrong:
   - **A) Full backup** – copies all data every time, so it takes the longest and needs the most storage. Its plus point: fastest and simplest restore.
   - **C) Differential backup** – faster than full, but each one keeps growing because it repeats all changes since the last full backup. It takes more time and space than incremental.
   - **D) Copy backup** – a full copy taken outside the normal schedule; it does not reset the archive bit, so it does not disturb the incremental/differential chain. It is as big as a full backup.

   **Remember for the exam**

   | Type | Backup speed | Storage | Restore speed | Sets needed to restore |
   |---|---|---|---|---|
   | Full | Slowest | Most | Fastest | 1 |
   | Differential | Medium | Medium (grows daily) | Medium | 2 (last full + last differential) |
   | Incremental | Fastest | Least | Slowest | Last full + all incrementals since |

   - Archive bit (Windows): full and incremental **clear** it; differential and copy **do not**.
   - **3-2-1 rule**: 3 copies of data, on 2 different media, with 1 copy off-site.
   - **RPO** (Recovery Point Objective) = how much data you can afford to lose (time since last backup). **RTO** (Recovery Time Objective) = how fast you must be back online.
   - **Synthetic full backup**: built by merging a full backup with later incrementals, without re-reading the source.
   - **Mirror backup**: an exact copy of the source; deleted files disappear from the mirror too.
   - Hot backup = taken while the system is running; cold backup = taken with the system shut down.
   - RAID and replication are not backups; they do not protect against accidental deletion.

   </blockquote>
   </details>

## Process Synchronization (4)

1. **If a process is executing in its critical section, then no other processes can be executing in their critical section. What is the condition called?** *[Officer (IT) 2026 NPU PreliAna 564], [Officer (IT) 2026 NPU PreliAna 581], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 869]*  
   (a) mutual exclusion  
   (b) race condition  
   (c) critical condition  
   (d) synchronous condition

   answer: a — mutual exclusion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) mutual exclusion.** Allowing only one process at a time inside its critical section is called mutual exclusion.

   A *critical section* is the part of a program that reads or changes shared data, such as a shared variable or file. *Mutual exclusion* means that if one process is in its critical section, every other process must wait outside its own critical section. Without it, two processes may change the shared data at the same time and leave it wrong.

   Why the other options are wrong:

   - (b) A race condition is the *problem* that happens when mutual exclusion is missing: the result depends on which process runs first.
   - (c) "Critical condition" is not a standard OS term.
   - (d) "Synchronous condition" is not the name of this rule.

   **Remember for the exam**

   A correct critical-section solution must satisfy three conditions:

   | Condition | Meaning |
   |---|---|
   | Mutual exclusion | only one process in the critical section at a time |
   | Progress | if the section is free, choosing the next entrant cannot be postponed forever |
   | Bounded waiting | a process waits only a limited number of turns (no starvation) |

   - Tools: mutex locks, semaphores, monitors, Peterson's solution (2 processes), test-and-set.
   - Mutual exclusion is also the first of the four deadlock conditions.

   </blockquote>
   </details>

2. **A critical section is a program segment-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 NPU PreliAna 583], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 895], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 501 (ET: ANZA)]*  
   (a) which should run in a certain specified amount of time  
   (b) which avoids deadlocks  
   (c) where shared resources are accessed  
   (d) which must be enclosed by a pair of semaphore (wait and signal) operations

   answer: c — where shared resources are accessed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) where shared resources are accessed.** A critical section is the part of a program that reads or writes shared data or a shared device.

   When two processes share a variable, a file or a printer, the code that touches that shared thing is the *critical section*. Only one process should run its critical section at a time; otherwise their updates can mix up and give a wrong result (a *race condition*). Each process wraps its critical section with an **entry section** (asks permission) and an **exit section** (gives permission back); the rest of the code is the **remainder section**.

   ![Block diagram of a process: entry section, critical section, exit section and remainder section](images/operating-system-critical-section-entry-exit-block-diagram.webp)
   *Figure: Structure of a process around its critical section. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - (a) A critical section has no fixed time limit; that describes real-time tasks.
   - (b) A critical section does not avoid deadlock by itself; badly used locks around it can even cause deadlock.
   - (d) Semaphores are one way to protect a critical section, but not the only way (mutex, monitors, Peterson's solution also work), so they are not part of the definition.

   **Remember for the exam**

   - Three requirements for a solution: mutual exclusion, progress, bounded waiting.
   - Peterson's solution works for two processes using `flag[]` and `turn`.
   - Hardware support: test-and-set and compare-and-swap instructions.
   - This is GATE CSE 1996; answer (c).

   </blockquote>
   </details>

3. **A counting semaphore was initialized to 10. Then 6 wait operations and 4 signal operations were completed on this semaphore. The resulting value of the semaphore is___** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 13 (ET: BIBM)], [Combined Bank Officer (IT) 2024 NPU PreliAna 583], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 894], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 501 (ET: ANZA)]*  
   (a) 0  
   (b) 10  
   (c) 8  
   (d) 12

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 8.** Each wait subtracts 1 and each signal adds 1, so 10 − 6 + 4 = 8.

   A *semaphore* is an integer variable used to control access to shared resources. A *counting semaphore* can take any non-negative value and is used when there are several copies of a resource. It has two operations:

   - **wait(S)**, also called **P** or down: decreases S by 1. If S becomes negative, the process is blocked.
   - **signal(S)**, also called **V** or up: increases S by 1 and wakes a waiting process, if any.

   Step 1: Start: S = 10.

   Step 2: 6 wait operations: 10 − 6 = 4.

   Step 3: 4 signal operations: 4 + 4 = **8**.

   Why the other options are wrong:

   - (a) 0 would need 10 more waits than signals.
   - (b) 10 would need equal numbers of waits and signals.
   - (d) 12 adds the waits instead of subtracting them.

   **Remember for the exam**

   - Final value = initial − (number of P) + (number of V).
   - A negative value's magnitude = number of blocked processes (in the textbook blocking implementation).
   - Binary semaphore: only 0 or 1, used for mutual exclusion. Counting semaphore: 0 to any number, used for a pool of resources.
   - Semaphores were introduced by Edsger Dijkstra; P and V come from Dutch words.

   </blockquote>
   </details>

4. **Which criterion is not mandatory for a solution of a critical section problem?** *[49th Special BCS (Computer Science) NPU PreliAna 828]*  
   (a) Mutual exclusion  
   (b) Bounded waiting  
   (c) Circular waiting  
   (d) Progress

   answer: c — Circular waiting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Circular waiting.** Circular wait is a condition for deadlock, not a requirement of a critical-section solution.

   The *critical-section problem* is to design a way for processes to share data safely. Any correct solution must meet three requirements:

   - **Mutual exclusion** — only one process can be inside the critical section at a time.
   - **Progress** — if no process is inside and some want to enter, the choice of who enters next cannot be put off forever, and only the waiting processes take part in that choice.
   - **Bounded waiting** — after a process asks to enter, there is a limit on how many times others can enter first, so no process starves.

   *Circular wait* is something different: a chain of processes where each one waits for a resource held by the next, and the last waits for the first. It is one of the four conditions needed for a **deadlock**. A good solution should *avoid* it, not require it.

   Why the other options are wrong:

   - (a) Mutual exclusion is a mandatory requirement.
   - (b) Bounded waiting is a mandatory requirement.
   - (d) Progress is a mandatory requirement.

   **Remember for the exam**

   | Critical-section requirements | Deadlock conditions (Coffman) |
   |---|---|
   | Mutual exclusion | Mutual exclusion |
   | Progress | Hold and wait |
   | Bounded waiting | No preemption |
   | — | Circular wait |

   - Mutual exclusion appears in both lists — a common exam trap.
   - Bounded waiting prevents starvation; progress prevents needless blocking.

   </blockquote>
   </details>
